// Canonical Next's pre-render screen. Each increase reflects a completed
// runtime stage, never a timer estimate, byte count, or invented percent.
const stages=Object.freeze({
 engine:['正在讀取小鎮畫面…','已載入遊戲程式'],
 reference:['正在載入場景素材…','已讀取原始場景'],
 assets:['正在拼合場景與角色…','已讀取室外素材'],
 scene:['正在準備操作…','已繪製第一個完整畫面'],
});
export async function startTown({doc=globalThis.document,load=()=>import('./target-motion.js?v=212-registered-purple')}={}){
 const panel=doc.querySelector('#town-startup'),meter=doc.querySelector('#town-startup-progress'),
  label=doc.querySelector('#town-startup-message'),retry=doc.querySelector('#town-startup-retry'),
  canvas=doc.querySelector('canvas');
 if(!panel||!meter||!label||!retry||!canvas)return false;
 const sequence=Object.keys(stages);
 let done=0;
 const estimate=event=>{
  const phase=event.detail;
  if(sequence[done]!==phase)return;
  const [pending,complete]=stages[phase];
  meter.value=++done;
  meter.setAttribute('aria-valuetext',complete+'，第 '+done+' 個階段，共 '+sequence.length+' 個');
  panel.dataset.stage=phase;label.textContent=pending;
 };
 doc.addEventListener('town-startup:stage',estimate);
 try{
  await load();
  if(done!==sequence.length||!globalThis.__townMotion?.().ready)throw Error('Incomplete town startup');
  canvas.inert=false;canvas.removeAttribute('aria-busy');panel.hidden=true;
  return true;
 }catch(error){
  console.error('Town startup failed',error);
  panel.dataset.stage='error';label.textContent='這次沒能載入小鎮。你可以重新整理再試一次。';
  meter.hidden=true;retry.hidden=false;
  retry.addEventListener('click',()=>globalThis.location.reload(),{once:true});
  return false;
 }finally{doc.removeEventListener('town-startup:stage',estimate);}
}
// Treat module/asset errors inside import as a normal, accessible state.
if(typeof document!=='undefined')void startTown();
