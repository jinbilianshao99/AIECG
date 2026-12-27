// Run with node verification/catalog.mjs
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const asset = name => readFileSync(new URL('../assets/' + name, import.meta.url), 'utf8');
const {prompts, roles} = vm.runInNewContext(
  asset('prompts.js') + asset('roles.js') + '({prompts,roles:ROLES_LIBRARY})'
);
const all = [...prompts, ...roles];
assert.equal(new Set(all.map(item => item.id)).size, all.length);
const icons = asset('icons.js');
for (const p of all) {
  assert.match(p.id, /^[a-zA-Z0-9_-]+$/);
  assert.ok(p.title && icons.includes('"' + p.icon + '":'), p.title);
}
for (const p of prompts) {
  assert.ok(['角色扮演', '行业技能'].includes(p.kind));
  assert.ok(p.category && p.summary && p.task && p.material, p.title);
  if (p.votes != null) {
    assert.ok(Number.isInteger(p.votes) && p.votes > 0 && p.author && p.original);
  } else {
    assert.match(p.id, /^(create|extract|summarize)_/);
  }
}
console.log('Catalog OK:', all.length, 'entries,', prompts.filter(p => p.votes).length, 'with votes');
