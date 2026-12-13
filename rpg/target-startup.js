// Canonical start: count only finished stages, decodes, and browser-reported
// same-directory transfers. No probe requests, guessed bytes or time-based %.
const stages=Object.freeze({
 engine:['正在載入場景底圖與素材…','已載入遊戲程式'],
 reference:['正在解碼場景、角色與物件…','已準備場景底圖'],
 assets:['正在組合戶外場景與第一幀…','已準備戶外素材'],
 scene:['戶外場景已就緒','已繪製第一個完整畫面'],
});
export const formatTransferred=(n)=>((n/1e6).toFixed(n>=1e7?1:2))+' MB';
export function startupTransferSummary(entries,baseUrl, cutoff=Infinity){
 if(!baseUrl)return {network:0,bytes:0,reused:0};
 const base=new URL('.',baseUrl);let network=0,bytes=0,reused=0;
 for(const e of entries){
  if(e.responseEnd>cutoff||!e.name?.startsWith(base.href))continue;
  if(!/^(?:target-.*\.js|navigation\.js|visual-target\.html)$/.test(new URL(e.name).pathname.slice(base.pathname.length)))continue;
  if(e.transferSize>0){network++;bytes+=e.transferSize;}
  // Zero transfer is observable. Treat it as reuse only when there is a
  // non-empty body and the browser explicitly gives a cache delivery type.
  else if(e.encodedBodySize>0&&e.deliveryType==='cache')reused++;
 }
 return {network,bytes,reused};
}
function showLoadDetails(doc,{elapsed,transfer}){
 const open=doc.querySelector('#town-load-info'),dialog=doc.querySelector('#town-load-dialog'),
  ready=doc.querySelector('#town-load-ready'),result=doc.querySelector('#town-load-result');
 if(!open||!dialog?.showModal||!ready||!result)return;
 ready.textContent='戶外第一個可玩的畫面：'+(elapsed/1000).toFixed(1)+' 秒';
 const received=transfer.network?'網路傳輸 '+formatTransferred(transfer.bytes)+'（'+transfer.network+' 項回應）':'未觀測到可量測的素材傳輸';
 const cache=transfer.reused?'；瀏覽器確認重用 '+transfer.reused+' 項':'；瀏覽器未回報可確認的快取重用';
 result.textContent='就緒前可量測的小鎮程式與素材：'+received+cache+'。';
 open.addEventListener('click',()=>{
  if(dialog.open)return;
  dialog.showModal();
  const content=dialog.querySelector('.town-load-content');
  if(content)content.scrollTop=0;
 });
 dialog.addEventListener('close',()=>open.focus({preventScroll:true}));
 open.hidden=false;
}
export async function startTown({
 doc=globalThis.document,load=()=>import('./target-motion.js?v=563-curtain-setup'),
 timing=globalThis.performance,place=globalThis.location,stallMs=8000,
}={}){
 const panel=doc.querySelector('#town-startup'),meter=doc.querySelector('#town-startup-progress'),
  label=doc.querySelector('#town-startup-message'),retry=doc.querySelector('#town-startup-retry'),
  canvas=doc.querySelector('canvas'),count=doc.querySelector('#town-startup-count'),
  images=doc.querySelector('#town-startup-images'),transfer=doc.querySelector('#town-startup-transfer'),
  elapsed=doc.querySelector('#town-startup-elapsed'),note=doc.querySelector('#town-startup-note');
 if(!panel||!meter||!label||!retry||!canvas||!count||!images||!transfer||!elapsed||!note)return false;
 const sequence=Object.keys(stages),now=()=>timing?.now()??Date.now();
 panel.dataset.managed="true";
 const start=timing?.now?0:now();let changed=now(),done=0,started=0,decoded=0,failed=0,transferKey='',terminal=false;
 const text=(el,str)=>{if(el.textContent!==str)el.textContent=str;};
 const sceneCount=()=>text(count,'階段 '+done+' / 4 · 可遊玩的戶外場景 '+Number(done===4)+' / 1');
 const imageCount=()=>{
  if(!started)return;
  const pending=started-decoded-failed;
  // Final denominator exists only after required boot assets settle.
  text(images,done>=3?'圖片解碼 '+decoded+' / '+started+(failed?' · '+failed+' 張失敗':''):
   '已解碼 '+decoded+' 張 · 處理中 '+pending+' 張'+(failed?' · '+failed+' 張失敗':''));
 };
 const stage=event=>{
  const phase=event.detail;
  if(sequence[done]!==phase)return;
  const [pending,complete]=stages[phase];
  meter.value=++done;changed=now();
  meter.setAttribute('aria-valuetext',complete+'，第 '+done+' 個階段，共 '+sequence.length+' 個');
  panel.dataset.stage=phase;text(label,pending);sceneCount();imageCount();
 };
 const image=event=>{
  if (event.detail==='start')started++;
  else if(event.detail==='complete')decoded++;
  else if(event.detail==='error')failed++;
  else return;
  changed=now();
 };
 const update=()=>{
  const t=now(),record=startupTransferSummary(timing?.getEntriesByType?.('resource')??[],place?.href,t);
  const k=record.network+' '+record.bytes+' '+record.reused;
  if(k!==transferKey){if(transferKey)changed=t;transferKey=k;}
  if(record.network)text(transfer,'已傳輸 '+formatTransferred(record.bytes)+' · '+record.network+' 項網路回應'+(record.reused?' · '+record.reused+' 項快取':'')+'（總量未知）');
  else if(record.reused)text(transfer,'已確認快取 '+record.reused+' 項 · 無可量測的新傳輸');
  else text(transfer,'目前沒有可量測的已完成傳輸');
  imageCount();text(elapsed,'已等候 '+Math.floor((t-start)/1000)+' 秒');
  if(terminal)return;
  const quiet=t-changed>=stallMs;
  if(quiet)text(note,'一段時間沒有新的完成回報，仍在等待；可重新載入。');
  note.hidden=!quiet;retry.hidden=!quiet;
 };
 function reload(){place?.reload();}
 retry.addEventListener('click',reload);
 doc.addEventListener('town-startup:stage',stage);
 doc.addEventListener('town-startup:image',image);
 // Pace detail rendering; no per-image bursts of screen-reader announcements.
 update();const timer=setInterval(update,250);
 try{
  await load();
  if(done!==sequence.length||!globalThis.__townMotion?.().ready)throw Error('Incomplete town startup');
  canvas.inert=false;canvas.removeAttribute('aria-busy');panel.hidden=true;retry.removeEventListener('click',reload);
  const readyAt=now();
  showLoadDetails(doc,{elapsed:readyAt-start,transfer:startupTransferSummary(timing?.getEntriesByType?.('resource')??[],place?.href,readyAt)});
  return true;
 }catch(error){
  console.error('Town startup failed',error);terminal=true;update();
  panel.dataset.stage='error';text(label,'載入中斷。請點「重新載入」再試一次。');
  meter.hidden=true;note.hidden=true;retry.hidden=false;
  return false;
 }finally{
  clearInterval(timer);
  doc.removeEventListener('town-startup:stage',stage);doc.removeEventListener('town-startup:image',image);
 }
}
if(typeof document!=='undefined')void startTown();
