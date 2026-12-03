import { spawn } from 'node:child_process';
import WebSocket from 'ws';
const url=process.argv[2],port=9336;
const chrome=spawn('/usr/bin/chromium',['--headless=new','--no-sandbox','--disable-gpu','--remote-debugging-port='+port,'--window-size=1440,1000',url],{stdio:'ignore'});
const sleep=m=>new Promise(r=>setTimeout(r,m));
let ws,id=0;
const call=(m,p={})=>new Promise((res,rej)=>{const h=e=>{const d=JSON.parse(e.data);if(d.id===id){ws.removeEventListener('message',h);d.error?rej(new Error(JSON.stringify(d.error))):res(d.result)}};ws.addEventListener('message',h);ws.send(JSON.stringify({id:++id,method:m,params:p}))});
async function connect(){let tabs;for(let i=0;i<60;i++){try{tabs=await(await fetch('http://127.0.0.1:'+port+'/json/list')).json();const t=tabs.find(x=>x.type==='page'&&x.url.startsWith('http:')||x.url.startsWith('file:'));if(t){ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);return}}catch{}await sleep(250)}throw new Error('no page target')}
const ev=async e=>{const r=await call('Runtime.evaluate',{expression:e,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw new Error(JSON.stringify(r.exceptionDetails.exception?.description||r.exceptionDetails.text));return r.result.value};
const results=[];const log=(n,pass,info='')=>{results.push({n,pass});console.log((pass?'PASS':'FAIL')+' '+n+(info?' | '+info:''))};
try{
  await connect();await call('Runtime.enable');await call('Page.enable');await call('Page.addScriptToEvaluateOnNewDocument',{source:'window.lucide={createIcons(){}};'}).catch(()=>{});await call('Network.enable').catch(()=>{});await call('Network.setBlockedURLs',{urls:['*cdn.tailwindcss.com*','*unpkg.com*','*fonts.googleapis.com*','*fonts.gstatic.com*']}).catch(()=>{});await call('Page.reload',{ignoreCache:true}).catch(()=>{});await sleep(2500);
  log('App bootstrapped',await ev("typeof resetToBlank==='function'"),JSON.stringify(await ev('document.readyState')));
  await ev("window.lucide={createIcons(){}};window.__errs=[];window.addEventListener('error',e=>window.__errs.push(e.message));'ok'");
  await ev("resetToBlank();selectIndustry('finance');selectRole('fin_legal');setEngineMode('xml');const t=document.getElementById('taskGoalInput');t.value='测试目标';t.dispatchEvent(new Event('input',{bubbles:true}));");
  await sleep(700);
  log('XML engine contract contains tags',await ev("generateContractText().includes('<role>')&&generateContractText().includes('<output_contract>')"));
  log('Vault JSON backup buttons exist',await ev("!!document.getElementById('exportVaultBtn')&&!!document.getElementById('importVaultBtn')"));
  log('Draft status visible after edit',await ev("document.getElementById('draftStatus').classList.contains('draft-visible')"),JSON.stringify(await ev("document.getElementById('draftStatusText').textContent+'|'+document.getElementById('draftStatus').className")));
  const saved=await ev("JSON.parse(localStorage.getItem('ai_contract_draft_v1')).state.taskGoal");
  log('Draft persisted',saved==='测试目标',JSON.stringify(saved));
  // reload page target via CDP
  await call('Page.reload',{ignoreCache:false});await sleep(1200);console.log('STATUS_1',await ev("document.getElementById('draftStatusText').textContent"));await sleep(1800);
  const restored=await ev("document.getElementById('taskGoalInput').value");
  log('Draft restored after reload',restored==='测试目标',JSON.stringify(restored));
  log('Engine mode restored',await ev("state.engineMode==='xml'"));
  log('Restored status shown',await ev("document.getElementById('draftStatusText').textContent.includes('已恢复')"),JSON.stringify(await ev("document.getElementById('draftStatusText').textContent+'|'+document.getElementById('draftStatus').className")));
  log('Starter vault deduped to 3',await ev("getVaultTemplates().length===3"));
  const backup=await ev("JSON.stringify({format:'aiecg-vault-backup',version:1,templates:getVaultTemplates()})");
  await ev('window.__backup='+JSON.stringify(backup));
  await ev("importVaultBackup(new File([window.__backup],'b.json',{type:'application/json'}))");await sleep(400);
  log('Re-import is deduplicated',await ev('getVaultTemplates().length===3'));
  await ev("importVaultBackup(new File([JSON.stringify({templates:[{id:'imported_test',name:'导入测试模板',industryLabel:'测试',data:{roleTitle:'测试角色'}}]})],'a.json',{type:'application/json'}))");await sleep(400);
  log('Distinct template imported',await ev('getVaultTemplates().length===4'));
  await ev("importVaultBackup(new File(['not-json'],'bad.json',{type:'application/json'}))");await sleep(300);
  log('Invalid import changes nothing',await ev('getVaultTemplates().length===4'));
  log('No uncaught page errors',await ev('(window.__errs||[]).length===0'),JSON.stringify(await ev('window.__errs||[]')));
}catch(e){console.error('TEST_ERROR',e.stack||e.message);process.exitCode=1}finally{ws&&ws.close();chrome.kill('SIGKILL')}
