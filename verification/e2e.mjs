// Comprehensive headless Chrome E2E test for AIECG Gallery & Workbench
// Run with: node verification/e2e.mjs
import assert from 'node:assert/strict';
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { spawn } from 'node:child_process';

const root = resolve(new URL('..', import.meta.url).pathname);
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json; charset=utf-8'
};

const server = http.createServer(async (req, res) => {
  try {
    const cleanPath = decodeURIComponent((req.url || '/').split('?')[0]);
    const filePath = join(root, cleanPath === '/' ? 'index.html' : cleanPath);
    if (!filePath.startsWith(root)) { res.writeHead(403); return res.end(); }
    const data = await readFile(filePath);
    res.writeHead(200, { 'Content-Type': MIME[extname(filePath)] || 'application/octet-stream' });
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end('Not found');
  }
});

await new Promise(r => server.listen(0, '127.0.0.1', r));
const port = server.address().port;
const base = `http://127.0.0.1:${port}`;
const debugPort = 9344;
const chrome = spawn('/usr/bin/google-chrome', [
  '--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage',
  `--remote-debugging-port=${debugPort}`, '--window-size=1440,1000', `${base}/index.html`
], { stdio: 'ignore' });

const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws, msgId = 0;
const pending = new Map();

async function connect() {
  for (let i = 0; i < 60; i++) {
    try {
      const tabs = await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json();
      const target = tabs.find(t => t.type === 'page' && t.url.startsWith(base));
      if (target) {
        ws = new WebSocket(target.webSocketDebuggerUrl);
        await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
        ws.onmessage = e => {
          const d = JSON.parse(e.data);
          if (d.id && pending.has(d.id)) {
            const { res, rej } = pending.get(d.id);
            pending.delete(d.id);
            d.error ? rej(new Error(JSON.stringify(d.error))) : res(d.result);
          }
        };
        return;
      }
    } catch {}
    await sleep(200);
  }
  throw new Error('Failed to attach to headless Chrome');
}

const call = (method, params = {}) => new Promise((res, rej) => {
  const id = ++msgId;
  pending.set(id, { res, rej });
  ws.send(JSON.stringify({ id, method, params }));
});

const ev = async expr => {
  const r = await call('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) {
    throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text || 'Eval error');
  }
  return r.result?.value;
};

let passed = 0;
const check = (name, cond, detail = '') => {
  assert.ok(cond, `FAIL ${name}${detail ? ' | ' + detail : ''}`);
  passed++;
  console.log(`PASS ${name}${detail ? ' | ' + detail : ''}`);
};

try {
  await connect();
  await call('Runtime.enable');
  await call('Page.enable');
  await sleep(600);

  // ==================== GALLERY TESTS ====================
  await ev("window.__errs=[];window.addEventListener('error',e=>window.__errs.push(e.message));localStorage.clear();location.reload();");
  await sleep(800);
  await ev("window.__errs=[];window.addEventListener('error',e=>window.__errs.push(e.message));");

  const introText = await ev("document.getElementById('intro').textContent");
  check('Gallery displays 118 prompts count', introText.includes('118'), introText);
  check('Gallery renders 11 categories (All + 10)', (await ev("document.querySelectorAll('#categories button').length")) === 11);

  // Switch to English
  await ev("document.querySelector('#langSwitch button[data-lang=\"en\"]').click()");
  await sleep(150);
  check('Gallery switches UI to English', (await ev("document.documentElement.lang")) === 'en' && (await ev("document.querySelector('h1').textContent")).includes('Discover'));

  // Switch to Japanese
  await ev("document.querySelector('#langSwitch button[data-lang=\"ja\"]').click()");
  await sleep(150);
  check('Gallery switches UI to Japanese', (await ev("document.documentElement.lang")) === 'ja' && (await ev("document.querySelector('h1').textContent")).includes('AI プロンプト'));

  // Cross-lingual search in Japanese UI using English term
  await ev("const s=document.getElementById('search');s.value='STRIDE';s.dispatchEvent(new Event('input',{bubbles:true}));");
  await sleep(150);
  const strideCount = await ev("document.querySelectorAll('#cards article').length");
  check('Cross-lingual search finds STRIDE in JA UI', strideCount >= 1, `found=${strideCount}`);

  // Open modal and test vendor model switching + prompt output language
  await ev("document.querySelector('#cards article h3 button').click()");
  await sleep(150);
  check('Gallery modal opens', await ev("document.querySelector('dialog').open"));

  await ev("document.querySelector('#modalModelTabs button[data-model=\"claude\"]').click()");
  await sleep(100);
  const claudeTxt = await ev("document.getElementById('content').value");
  check('Modal Claude mode emits XML tags', claudeTxt.includes('<role>') && claudeTxt.includes('<input_material'));

  await ev("document.querySelector('#modalModelTabs button[data-model=\"openai\"]').click()");
  await sleep(100);
  const oaiTxt = await ev("document.getElementById('content').value");
  check('Modal OpenAI mode emits # Identity / # Instructions', oaiTxt.includes('Identity') && oaiTxt.includes('Instructions'));

  await ev("const sel=document.getElementById('modalPromptLang');sel.value='en';sel.dispatchEvent(new Event('change'));");
  await sleep(100);
  const enOut = await ev("document.getElementById('content').value");
  check('Modal independent prompt language outputs English in JA UI', enOut.includes('# Identity') && enOut.includes('STRIDE'));

  const applyHref = await ev("document.getElementById('apply').getAttribute('href')");
  check('Modal Apply link carries prompt, model, and lang params', applyHref.includes('prompt=create_threat_model') && applyHref.includes('model=openai') && applyHref.includes('lang=en'), applyHref);

  check('Gallery zero uncaught errors', (await ev("window.__errs.length")) === 0);

  // ==================== WORKBENCH TESTS ====================
  await call('Page.navigate', { url: `${base}/AI%20Execution%20Contract%20Generator.html?lang=zh-CN` });
  await sleep(900);
  await ev("window.__errs=[];window.addEventListener('error',e=>window.__errs.push(e.message));localStorage.clear();location.reload();");
  await sleep(900);
  await ev("window.__errs=[];window.addEventListener('error',e=>window.__errs.push(e.message));");

  check('Workbench has 11 unified industry tabs (no duplicates)', (await ev("document.querySelectorAll('#industryTabsContainer button').length")) === 11);
  check('Workbench has 6 vendor model buttons', (await ev("document.querySelectorAll('#modelProfileGrid button').length")) === 6);
  check('Workbench outputFormat has zero spurious [data-custom] options', (await ev("document.querySelectorAll('#outputFormatSelect [data-custom]').length")) === 0);

  // Test legacy alias setEngineMode('xml') -> 'claude' & XML attribute syntax highlighting
  await ev("setEngineMode('xml')");
  await sleep(150);
  check('Legacy xml alias maps to claude', (await ev("state.engineMode")) === 'claude');
  check('Workbench highlights XML attributes properly', await ev("Array.from(document.querySelectorAll('#contractPreviewBox .text-blue-400')).some(el => el.textContent.startsWith('<input_material type=\"'))"));

  // Test DeepSeek + Few-Shot smart advisory
  await ev("setEngineMode('deepseek');const f=document.getElementById('fewShotInputText');f.value='sample';f.dispatchEvent(new Event('input'));");
  await sleep(150);
  check('DeepSeek shows Few-Shot advisory banner', await ev("document.getElementById('smartAdvisory').classList.contains('is-warn')"));

  // Test Gemini context-first order
  await ev("setEngineMode('gemini')");
  await sleep(150);
  const gemText = await ev("generateContractText()");
  const gemGoal = await ev("state.taskGoal");
  check('Gemini puts input material before final core task', gemText.indexOf('SyncOrders') > -1 && gemText.indexOf('SyncOrders') < gemText.lastIndexOf(gemGoal));

  // Test Qwen mode
  await ev("setEngineMode('qwen')");
  await sleep(150);
  check('Qwen includes reasoning-focus budget guidance', (await ev("generateContractText()")).includes('推理精力'));

  // Test UI language switch & independent English prompt output
  await ev("document.querySelector('#wbLangSwitch button[data-lang=\"en\"]').click()");
  await sleep(150);
  check('Workbench switches UI to English', (await ev("document.documentElement.lang")) === 'en' && (await ev("generateContractText()")).includes('# Role'));

  await ev("document.querySelector('#wbLangSwitch button[data-lang=\"ja\"]').click()");
  await sleep(150);
  check('Workbench switches UI to Japanese', (await ev("document.documentElement.lang")) === 'ja' && (await ev("generateContractText()")).includes('# 役割定義'));

  // Test draft persistence & reload restoration
  await ev("const t=document.getElementById('taskGoalInput');t.value='E2E_PERSIST_GOAL';t.dispatchEvent(new Event('input',{bubbles:true}));");
  await sleep(600);
  await call('Page.reload', { ignoreCache: false });
  await sleep(900);
  check('Workbench restores saved draft after reload', (await ev("document.getElementById('taskGoalInput').value")) === 'E2E_PERSIST_GOAL');
  check('Workbench restores engineMode after reload', (await ev("state.engineMode")) === 'qwen');

  // Test Vault dedup & import
  check('Starter vault has 3 templates', (await ev("getVaultTemplates().length")) === 3);
  await ev("importVaultBackup(new File([JSON.stringify({templates:[{id:'e2e_tpl',name:'E2E Template',industryLabel:'Coding',data:{roleTitle:'Tester',engineMode:'xml'}}]})],'ok.json',{type:'application/json'}))");
  await sleep(300);
  check('Vault imports new template cleanly', (await ev("getVaultTemplates().length")) === 4);
  await ev("importVaultBackup(new File(['invalid'],'bad.json',{type:'application/json'}))");
  await sleep(200);
  check('Vault ignores invalid JSON safely', (await ev("getVaultTemplates().length")) === 4);
  check('Workbench zero uncaught errors', (await ev("(window.__errs||[]).length")) === 0);

  console.log(`\nALL ${passed} E2E CHECKS PASSED!`);
} catch (err) {
  console.error('E2E FAILED:', err.stack || err.message);
  process.exitCode = 1;
} finally {
  ws?.close();
  chrome.kill('SIGKILL');
  server.close();
}
