import { spawn } from 'node:child_process';
import fs from 'node:fs';
const url = process.argv[2];
const prefix = process.argv[3];
const port = 9333;
const chrome = spawn('/usr/bin/chromium', ['--headless=new','--no-sandbox','--disable-gpu','--disable-dev-shm-usage',`--remote-debugging-port=${port}`,'--window-size=1440,1000',url], {stdio:'ignore'});
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function getJson(path){ const r = await fetch(`http://127.0.0.1:${port}${path}`); return r.json(); }
async function cdp(ws, id, method, params={}){ return new Promise((resolve,reject)=>{ const onMsg=(ev)=>{ const m=JSON.parse(ev.data); if(m.id===id){ ws.removeEventListener('message',onMsg); m.error?reject(new Error(JSON.stringify(m.error))):resolve(m.result); } }; ws.addEventListener('message',onMsg); ws.send(JSON.stringify({id,method,params})); }); }
try {
  let tabs; for(let i=0;i<40;i++){try{ tabs=await getJson('/json/list'); break;}catch(e){await sleep(250);} }
  const WebSocket = (await import('ws')).default;
  const pageTab = tabs.find(t=>t.type==='page'&&(t.url.startsWith('http:')||t.url.startsWith('file:')))||tabs.find(t=>t.type==='page');if(!pageTab)throw new Error('no page');const ws = new WebSocket(pageTab.webSocketDebuggerUrl); await new Promise(r=>ws.onopen=r);
  let id=0; const call=(m,p)=>cdp(ws,++id,m,p);
  await call('Page.enable'); await call('Runtime.enable'); await call('Network.enable'); await call('Network.setBlockedURLs',{urls:['*cdn.tailwindcss.com*','*unpkg.com*','*fonts.googleapis.com*','*fonts.gstatic.com*']}); await call('Page.addScriptToEvaluateOnNewDocument',{source:'window.lucide={createIcons(){}};'});
  await call('Page.reload',{ignoreCache:true}); await sleep(3000);
  const evalJs = async expr => (await call('Runtime.evaluate',{expression:expr,returnByValue:true,awaitPromise:true})).result.value;
  // Fixed scenario: choose finance legal role, fill fields, select XML engine
  await evalJs(`(()=>{selectIndustry('finance');selectRole('fin_legal');loadCurrentRoleDemo();setEngineMode('xml');})()`);
  await sleep(800);
  await evalJs(`(()=>{document.getElementById('saveModal').classList.remove('hidden');document.getElementById('saveModal').classList.add('flex');})()`);
  await sleep(400);
  let shot = await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
  fs.writeFileSync(`${prefix}-workspace.png`, Buffer.from(shot.data,'base64'));
  await evalJs(`closeSaveModal();openDrawer();`);
  await sleep(500);
  shot = await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
  fs.writeFileSync(`${prefix}-vault.png`, Buffer.from(shot.data,'base64'));
  console.log('CAPTURED', prefix);
  ws.close();
} catch(e){ console.error('CAPTURE_FAIL', e.message); process.exitCode=1; }
finally { chrome.kill('SIGKILL'); }
