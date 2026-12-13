import { spawn, execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const root=process.cwd(),port=44323,debugPort=9240,base=`http://127.0.0.1:${port}`;
const chromeExe=[process.env.CHROME_PATH,'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe','C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe','/usr/bin/google-chrome','/usr/bin/chromium'].filter(Boolean).find(fs.existsSync);
if(!chromeExe)throw new Error('Chrome executable not found.');
const server=spawn(process.platform==='win32'?'npm.cmd':'npm',['run','dev','--','--port',String(port),'--host','127.0.0.1'],{cwd:root,env:{...process.env,ASTRO_TELEMETRY_DISABLED:'1'},stdio:'ignore',shell:process.platform==='win32'});
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'story-test-chrome-'));
const chrome=spawn(chromeExe,['--headless=new',`--remote-debugging-port=${debugPort}`,`--user-data-dir=${temp}`,'--no-sandbox','--disable-gpu-sandbox','about:blank'],{stdio:'ignore'});
let socket;const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
try{
  const until=Date.now()+30000;while(Date.now()<until){try{if((await fetch(base)).ok)break}catch{}await pause(250);}
  let tab;for(let i=0;i<50;i++){try{tab=(await(await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json()).find(x=>x.type==='page');if(tab)break}catch{}await pause(200);}
  socket=new WebSocket(tab.webSocketDebuggerUrl);await new Promise((resolve,reject)=>{socket.onopen=resolve;socket.onerror=reject});let id=0;const pending=new Map();
  socket.onmessage=event=>{const message=JSON.parse(event.data),waiter=pending.get(message.id);if(waiter){pending.delete(message.id);waiter(message)}};
  const call=(method,params={})=>new Promise(resolve=>{const requestId=++id;pending.set(requestId,resolve);socket.send(JSON.stringify({id:requestId,method,params}))});
  const evaluate=async expression=>{const response=await call('Runtime.evaluate',{returnByValue:true,awaitPromise:true,expression});return response.result?.result?.value??response.result?.value};
  const load=async(width,mobile=false)=>{await call('Emulation.setDeviceMetricsOverride',{width,height:mobile?780:900,deviceScaleFactor:1,mobile});await call('Page.navigate',{url:base});for(let i=0;i<80;i++){if(await evaluate("document.readyState==='complete'&&!!document.querySelector('#how-it-works')"))return;await pause(100);}throw new Error('Story section did not load.');};
  await call('Page.enable');await call('Runtime.enable');await load(1280);
  const desktop=await evaluate(`(async()=>{const s=document.querySelector('#how-it-works'),pin=s.querySelector('[class*=pin]'),frame=s.querySelector('[class*=sticky]'),visuals=[...s.querySelectorAll('[class*=visuals] > div')],top=pin.getBoundingClientRect().top+scrollY,steps=[];for(const p of [.02,.38,.72,.99]){scrollTo(0,top+p*(pin.offsetHeight-innerHeight));await new Promise(r=>setTimeout(r,250));steps.push({step:s.dataset.step,active:[...s.querySelectorAll('[class*=step]')].filter(x=>getComputedStyle(x).opacity==='1').length,visual:visuals.findIndex(x=>getComputedStyle(x).opacity==='1'),line:getComputedStyle(s.querySelector('[class*=trackFill]')).transform});}scrollTo(0,top+pin.offsetHeight-innerHeight+100);await new Promise(r=>setTimeout(r,120));return{steps,sticky:getComputedStyle(frame).position,pin:pin.offsetHeight,released:frame.getBoundingClientRect().top<0,overflow:document.documentElement.scrollWidth>innerWidth}})()`);
  await load(360,true);const mobile=await evaluate(`(()=>{const s=document.querySelector('#how-it-works');return{pin:getComputedStyle(s.querySelector('[class*=pin]')).display,list:getComputedStyle(s.querySelector('[class*=mobileList]')).display,steps:s.querySelectorAll('[class*=mobileList] > li').length,overflow:document.documentElement.scrollWidth>innerWidth}})()`);
  console.log(JSON.stringify({desktop,mobile},null,2));
  if(desktop?.steps?.some((step,index)=>step.step!==String(index+1)||step.active!==1||step.visual!==index)||new Set(desktop?.steps?.map(step=>step.line)).size<2||desktop?.sticky!=='sticky'||desktop?.pin<2699||desktop?.pin>2701||!desktop?.released||desktop?.overflow||mobile?.pin!=='none'||!mobile?.list?.includes('grid')||mobile?.steps!==3||mobile?.overflow)process.exitCode=1;
}finally{socket?.close();try{execSync(`taskkill /PID ${chrome.pid} /T /F`,{stdio:'ignore'})}catch{}try{execSync(`taskkill /PID ${server.pid} /T /F`,{stdio:'ignore'})}catch{}try{fs.rmSync(temp,{recursive:true,force:true})}catch{}}
