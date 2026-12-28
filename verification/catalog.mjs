// Run with: node verification/catalog.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const asset = name => readFileSync(new URL('../assets/' + name, import.meta.url), 'utf8');
const ctx = vm.createContext({});
vm.runInContext(
  asset('i18n.js') + '\n' +
  asset('locales/en.js') + '\n' +
  asset('locales/ja.js') + '\n' +
  asset('compiler.js') + '\n' +
  asset('prompts.js') + '\n' +
  asset('roles.js') + '\n' +
  'this.__out = { prompts, roles: ROLES_LIBRARY, i18n: AIECG_I18N, locales: AIECG_LOCALES, compiler: AIECG_COMPILER };',
  ctx
);

const { prompts, roles, i18n, locales, compiler } = ctx.__out;
const all = [...prompts, ...roles];

// 1. Unique IDs & valid Lucide icons
assert.equal(new Set(all.map(item => item.id)).size, all.length, 'Duplicate IDs found');
const iconsSrc = asset('icons.js');
for (const p of all) {
  assert.match(p.id, /^[a-zA-Z0-9_-]+$/, `Invalid id: ${p.id}`);
  assert.ok(p.title && iconsSrc.includes('"' + p.icon + '":'), `Missing icon ${p.icon} for ${p.title}`);
}

// 2. Validate enriched prompts.js fields
const validSources = new Set(['prompts.chat', 'fabric', 'anthropic-inspired', 'openai-inspired', 'aiecg-curated']);
const validCatIds = new Set(i18n.CATEGORIES.filter(c => c.id !== 'all').map(c => c.id));
for (const p of prompts) {
  assert.ok(['角色扮演', '行业技能'].includes(p.kind), `Invalid kind: ${p.id}`);
  assert.ok(['role', 'skill'].includes(p.kindId), `Invalid kindId: ${p.id}`);
  assert.ok(validCatIds.has(p.categoryId), `Invalid categoryId ${p.categoryId} on ${p.id}`);
  assert.ok(validSources.has(p.source), `Invalid source ${p.source} on ${p.id}`);
  assert.ok(p.category && p.summary && p.task && p.material && p.rules && p.output, `Missing fields on ${p.id}`);
  if (p.votes != null) {
    assert.ok(Number.isInteger(p.votes) && p.votes > 0 && p.author && p.original, `Invalid vote metadata on ${p.id}`);
  }
}

// 3. Validate 100% English & Japanese localization coverage for all prompts and roles
for (const lang of ['en', 'ja']) {
  const pack = locales[lang];
  assert.ok(pack && pack.prompts && pack.roles, `Missing locale pack: ${lang}`);
  for (const p of prompts) {
    const tr = pack.prompts[p.id];
    assert.ok(tr, `Missing ${lang} translation for prompt ${p.id}`);
    assert.ok(tr.title && tr.summary && tr.material && tr.task && tr.rules, `Incomplete ${lang} translation for prompt ${p.id}`);
  }
  for (const r of roles) {
    const tr = pack.roles[r.id];
    assert.ok(tr, `Missing ${lang} translation for role ${r.id}`);
    assert.ok(tr.title && tr.badge && tr.lens && tr.demo && tr.demo.taskGoal, `Incomplete ${lang} translation for role ${r.id}`);
  }
}

// 4. Validate 6-vendor compiler × 3 languages + legacy aliases + XML syntax highlight fix
const sampleSpec = {
  roleTitle: 'Principal Systems Architect',
  roleLens: 'First principles and observability evidence chains',
  contextEnv: 'Production Kubernetes + PostgreSQL 15',
  materialType: 'code_logs',
  inputMaterial: 'ERROR: too many clients already\nactive_tx=480',
  taskGoal: 'Identify root cause and output minimal fix patch',
  selectedConstraints: ['c_evidence_only', 'c_hypothesis_first', 'c_verifiable'],
  customConstraints: 'Keep public API signatures unchanged',
  fewShotInput: 'pool exhausted',
  fewShotOutput: 'Hypothesis 1: missing rollback',
  outputFormat: 'three_stage',
  outputHighlight: 'Ranked causes & verification commands',
  extraNotes: 'List top 3 missing metrics if needed.'
};

for (const lang of ['zh-CN', 'en', 'ja']) {
  for (const profile of i18n.MODEL_PROFILES) {
    const out = compiler.compileContract(sampleSpec, profile.id, lang);
    assert.ok(out.length > 200, `Compiled prompt too short for ${profile.id}/${lang}`);
    assert.ok(out.includes('active_tx=480'), `Input material missing for ${profile.id}/${lang}`);
  }

  // OpenAI: Instructions before Context (prefix caching order)
  const oai = compiler.compileContract(sampleSpec, 'openai', lang);
  assert.ok(oai.indexOf('Instructions') < oai.indexOf('Context'), `OpenAI ordering failed for ${lang}`);

  // Claude: XML tags & context before objective
  const cld = compiler.compileContract(sampleSpec, 'claude', lang);
  assert.ok(cld.includes('<role>') && cld.includes('<input_material type="') && cld.includes('<output_contract>'), `Claude XML failed for ${lang}`);
  assert.ok(cld.indexOf('<context>') < cld.indexOf('<objective>'), `Claude context-top ordering failed for ${lang}`);

  // Gemini: Context first, task at the end
  const gem = compiler.compileContract(sampleSpec, 'gemini', lang);
  assert.ok(gem.indexOf('active_tx=480') < gem.indexOf('Identify root cause'), `Gemini context-first failed for ${lang}`);

  // DeepSeek: strips procedural 'first output framework' into ranked conclusion
  const ds = compiler.compileContract(sampleSpec, 'deepseek', lang);
  assert.ok(ds.includes('active_tx=480') && ds.includes('Identify root cause'), `DeepSeek compilation failed for ${lang}`);
}

// Legacy aliases
assert.equal(i18n.normalizeModelProfile('xml'), 'claude');
assert.equal(i18n.normalizeModelProfile('reasoning'), 'deepseek');

// Syntax highlight fix check: XML tags with quoted attributes MUST be highlighted
const claudeSample = compiler.compileContract(sampleSpec, 'claude', 'en');
const highlighted = compiler.highlightContract(claudeSample);
assert.ok(
  highlighted.includes('<span class="text-blue-400 font-bold">&lt;input_material type=&quot;Error Logs &amp;amp; Code&quot;&gt;</span>'),
  'XML tag with quoted attribute & entity was not highlighted properly'
);

// Token estimation multi-script sanity check
assert.ok(compiler.estimateTokens('こんにちは世界') > 8);
assert.ok(compiler.estimateTokens('你好世界') > 4);
assert.ok(compiler.estimateTokens('Hello world from AIECG') > 4);

console.log(
  `Catalog & Compiler OK: ${all.length} entries (${prompts.length} prompts + ${roles.length} roles), ` +
  `3 languages (zh-CN/en/ja), ${i18n.MODEL_PROFILES.length} vendor profiles verified.`
);
