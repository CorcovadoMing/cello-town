const unwrapDistrictPayload=body=>{
 const prefix='export default ',suffix=';\n';
 if(!body.startsWith(prefix)||!body.endsWith(suffix))throw Error('district package format');
 return body.slice(prefix.length,-suffix.length);
};
// Local visual/navigation integration. Asset/network failure leaves the town visible and playable.
Object.assign(window,{__townSigns:true,__districtSplit:true,__districtContinuity:true,__districtOnlyActive:true,__districtRetry:true,__districtCancelNotice:true,__wideMeadow:true,__wideActors:true,__southSign:true,__meadowView:true});
(()=>{const c=document.querySelector('canvas');
let pending=null,active=null,keyboardDistrict=null;let catStory={},weather=null,warm=new Map(),noticeTimer=null,westPhase=null;
// Two small recent package texts at most; never retain decoded textures or frames.
const cacheLimit=20*1024*1024;
let cacheRevision=0, losslessSupport=null, skipLosslessMeadow=false;
const meadowWebPProbe="data:image/webp;base64,UklGRh4AAABXRUJQVlA4TBEAAAAvAAAAAAdQro41p/+BiOh/AAA=";
function canDecodeLossless(){
 return losslessSupport??=(async()=>{
  const i=new Image();if(typeof i.decode!=='function')return false;
  let timer;try{
   i.src=meadowWebPProbe;
   return await Promise.race([i.decode().then(()=>i.naturalWidth===1&&i.naturalHeight===1,()=>false),new Promise(resolve=>{timer=setTimeout(()=>resolve(false),500);})]);
  }catch{return false;}finally{clearTimeout(timer);}
 })();
}
window.__districtWarm=true;
const cacheFooter=document.createElement('footer');
const cacheClear=document.createElement('button');cacheClear.type='button';cacheClear.id='town-clear-district-cache';cacheClear.textContent='清除小鎮素材快取';
const cacheStatus=document.createElement('span');cacheStatus.setAttribute('role','status');cacheStatus.id='town-cache-clear-status';
cacheFooter.append(cacheClear,cacheStatus);
Object.assign(cacheFooter.style,{position:'absolute',insetInline:'0',top:'calc(100% + 12px)',boxSizing:'border-box',padding:'0 10px 12px',display:'grid',gap:'4px',justifyItems:'center',textAlign:'center',overflowWrap:'anywhere',fontSize:'.875rem'});
Object.assign(cacheClear.style,{minHeight:'44px',font:'inherit',maxWidth:'100%',whiteSpace:'normal'});
document.querySelector('main').append(cacheFooter);
const cacheExplanation=[...document.querySelectorAll('#town-load-dialog p')].find(p=>p.textContent.startsWith('小鎮沒有自管的素材快取'));
if(cacheExplanation)cacheExplanation.textContent='草甸等地區可重用本頁暫存的素材。頁尾可清除這份素材快取；瀏覽器快取、存檔及其他網站資料不受影響。';
cacheClear.addEventListener('click',()=>{
 cacheRevision++;warm.clear();cacheStatus.textContent='已清除本頁的小鎮素材快取，不會刪除存檔，也不會清除瀏覽器的快取。';
});
function rememberPackage(key,body){
 warm.delete(key);if(typeof body==='string'&&body.length<=cacheLimit)warm.set(key,body);
 let size=[...warm.values()].reduce((n,v)=>n+v.length,0);
 while(warm.size>2||size>cacheLimit){const k=warm.keys().next().value;size-=warm.get(k).length;warm.delete(k);}
}
window.__districtProof=[];
const recordDistrict=event=>{const list=window.__districtProof;if(list.length>=96)list.shift();list.push(event);};
const status=document.querySelector("#status");
const note=document.createElement("div");note.id="district-toast";note.setAttribute("aria-hidden","true");note.hidden=true;
Object.assign(note.style,{position:"absolute",left:"12px",bottom:"12px",maxWidth:"calc(100% - 24px)",borderRadius:"8px",padding:"7px 10px",background:"rgba(24,33,27,.90)",color:"#fff8e8",font:"600 13px/1.45 sans-serif",pointerEvents:"none",zIndex:13});
if(window.__districtCancelNotice){note.style.position="fixed";note.style.bottom="auto";document.body.append(note);}else c.parentElement.append(note);
let noticeRAF=0,noticePlaces=0; const restoreFooterGap=()=>{if(note.hidden)cacheFooter.style.top='calc(100% + 12px)';}; new MutationObserver(restoreFooterGap).observe(note,{attributes:true,attributeFilter:['hidden']});
const placeNotice=()=>{
 noticePlaces++;
 const b=c.getBoundingClientRect(),w=Math.max(24,b.width-24);
 note.style.left=Math.max(6,b.left+12)+'px';
 note.style.maxWidth=Math.floor(w)+'px';note.style.boxSizing='border-box';
 const h=note.offsetHeight,hud=document.querySelector('.town-hud'),below=Math.max(b.bottom,hud?.getBoundingClientRect().bottom??b.bottom)+8;
 note.style.top=(below+h+6<=innerHeight?below:b.top-h-8>=6?b.top-h-8:Math.max(0,Math.min(innerHeight-h-6,b.top+8)))+'px';
 const edge=parseFloat(note.style.top)+h; cacheFooter.style.top='calc(100% + '+Math.max(12,Math.ceil(edge-below+20))+'px)';
};
let retryEntry=null;
const retry=document.createElement('button');retry.type='button';retry.id='district-retry-now';retry.textContent='重試進區';retry.hidden=true;
Object.assign(retry.style,{minHeight:'44px',padding:'0 10px',marginLeft:'8px',borderRadius:'6px',border:'1px solid #ead9a2',background:'#f4e4bd',color:'#302317',font:'inherit',pointerEvents:'auto'});
const stop=retry.cloneNode();stop.id='district-stay-now';stop.textContent='留在小鎮';
stop.style.background='#e9ddbc';
const phrase=document.createElement('span');
const waiting=document.createElement('span');waiting.hidden=true;waiting.textContent='人和貓會先留在小鎮。';
Object.assign(waiting.style,{display:'block',color:'#ead9b1',fontSize:'12px',marginTop:'2px'});
waiting.style.display='none';
note.append(phrase,retry,stop,waiting);
function stayInTown(){
 const entry=pending;if(!entry||!cancel('stay'))return;
 const marker=markers.find(m=>m.dataset.districtId===entry.id&&!m.hidden);
 (marker??c).focus({preventScroll:true});
}
stop.addEventListener('click',stayInTown);
const say=(text,failed=null,loading=false)=>{
 clearTimeout(noticeTimer);retryEntry=failed;if(status)status.textContent=text;phrase.textContent=text;note.hidden=!text;
 retry.hidden=!failed;stop.hidden=!loading;waiting.hidden=!loading;waiting.style.display=loading?'block':'none';
 if(failed||loading)note.removeAttribute('aria-hidden');else note.setAttribute('aria-hidden','true');
 if(window.__districtCancelNotice&&text)placeNotice();
};
if(window.__districtCancelNotice){
 const moved=()=>{
  if(note.hidden||noticeRAF)return;
  noticeRAF=requestAnimationFrame(()=>{noticeRAF=0;if(!note.hidden)placeNotice();});
 };
 window.addEventListener('resize',moved,{passive:true});window.addEventListener('scroll',moved,{passive:true});
 if(typeof ResizeObserver==='function'){const o=new ResizeObserver(moved);o.observe(c);}
}

const names={west:'苔橋溪谷',south:'蘆岸草甸'};
const districtMotion=matchMedia('(prefers-reduced-motion: reduce)');
let veil=null,veiling=null;
function clearVeil(){
 const a=veiling;veiling=null;a?.cancel();veil?.remove();
}
districtMotion.addEventListener('change',()=>{if(districtMotion.matches)clearVeil();});
function revealDistrict(holder,id,back){
 clearVeil();
 if(districtMotion.matches||typeof holder.animate!=='function')return;
 if(!veil){
  veil=document.createElement('div');veil.id='district-reveal';
  veil.setAttribute('aria-hidden','true');
  Object.assign(veil.style,{position:'absolute',inset:'0',zIndex:'13',pointerEvents:'none',contain:'strict'});
 }
 // A brief edge wash on the new view only. Do not blend two character
 // silhouettes or take a screenshot of the outgoing canvas.
 const edge=id==='west'?(back?'0% 56%':'100% 56%'):(back?'38% 100%':'38% 0%');
 veil.style.background='radial-gradient(ellipse at '+edge+',#23372ff2 0%,#26392cb0 36%,#27382c72 72%,#2937253d 100%)';
 holder.append(veil);
 const a=veil.animate([{opacity:.80},{opacity:0}],{duration:185,easing:'cubic-bezier(.24,.48,.54,1)'});
 veiling=a;
 a.finished.then(()=>{if(veiling===a){veiling=null;veil.remove();}},()=>{});
}
retry.addEventListener('click',e=>{
 const failed=retryEntry;if(!failed||pending||active)return;const q=window.__townMotion?.();
 // Do not re-enter from an outdated anchor. Reuse the ordinary route,
 // including a real walk if the player is no longer exactly at the sign.
 if(!q?.room.active){keyboardDistrict=e.detail===0?failed.id:null;say('');window.__routeTownMarker?.(e,failed.id);}
});
const markers=[];
let positionTownMarkers=()=>{}, refreshTownMarkerDock=()=>{};
const markerBoxes=new WeakMap();let markerWrites=0;
window.__districtMarkerWrites=()=>markerWrites;
if(window.__townSigns){
 const holder=c.parentElement;if(getComputedStyle(holder).position==='static')holder.style.position='relative';
 const dock=document.createElement('div');dock.id='town-route-controls';dock.hidden=true;
 Object.assign(dock.style,{padding:'4px 8px',boxSizing:'border-box',textAlign:'center'});
 const hud=holder.querySelector('.town-hud'); if(hud)holder.insertBefore(dock,hud);else holder.append(dock);
 const setDockVisible=()=>{dock.hidden=!markers.some(b=>b.parentElement===dock&&!b.hidden);};
 refreshTownMarkerDock=setDockVisible;
 for(const [id,x,y] of [['south',593,901]]){
  const b=document.createElement('button');b.type='button';b.className='town-district-sign';b.id='town-sign-'+id;
  b.textContent=id==='west'?'← '+names[id]:names[id]+' ↓';b.setAttribute('aria-label','走向'+names[id]);b.hidden=true;
  Object.assign(b.style,{position:'absolute',left:(100*x/1672)+'%',top:(100*y/941)+'%',transform:id==='south'?'translate(-50%,-100%)':'translate(-50%,-60%)',minHeight:'38px',whiteSpace:'nowrap',color:'#fff8e8',background:'#493a29e8',border:'1px solid #e4c793',borderRadius:'7px',padding:'5px 9px',font:'600 12px/1.2 sans-serif',zIndex:10});
  b.dataset.districtId=id;
  b.addEventListener('click',e=>{if(pending?.id!==id){if(pending)cancel('new input');keyboardDistrict=e.detail===0?id:null;window.__routeTownMarker?.(e,id);}});
  b.dataset.mapX=x;b.dataset.mapY=y;markers.push(b);holder.append(b);
 }
 positionTownMarkers=()=>{
  const a=c.getBoundingClientRect(),h=holder.getBoundingClientRect();
  for(const b of markers){
   if(b.hidden)continue;
   const docked=b.dataset.districtId==='south'&&a.width<480;
   const parent=docked?dock:holder;
   if(b.parentElement!==parent){
    const focused=document.activeElement===b;parent.append(b);setDockVisible();
    if(focused)b.focus({preventScroll:true});
   }
   if(docked){
    const dims=['dock'],prev=markerBoxes.get(b);
    if(prev?.[0]!=='dock'){
     Object.assign(b.style,{position:'relative',left:'auto',top:'auto',transform:'none',minHeight:'44px',
      maxWidth:'100%',whiteSpace:'normal',overflowWrap:'anywhere',zIndex:'auto'});
     markerBoxes.set(b,dims);markerWrites+=3;
    }
    continue;
   }
   const width=b.offsetWidth;
   const min=Math.min(a.width/2,width/2+8);
   const target=a.width*Number(b.dataset.mapX)/1672;
   const x=Math.min(a.width-min,Math.max(min,target));
   const left=(a.left-h.left-holder.clientLeft+holder.scrollLeft+x)+'px';
   const transform=b.dataset.mapX==='593'?'translate(-50%,-100%)':
     x>target+.5?'translate(-50%,-255%)':'translate(-50%,-220%)';
   const top=(a.top-h.top-holder.clientTop+holder.scrollTop+a.height*Number(b.dataset.mapY)/941)+'px';
   const dims=[left,top,transform],prev=markerBoxes.get(b);
   if(!prev||dims.some((v,i)=>v!==prev[i])){Object.assign(b.style,{position:'absolute',left,top,transform,minHeight:'38px',maxWidth:'none',whiteSpace:'nowrap',overflowWrap:'normal',zIndex:10});markerBoxes.set(b,dims);markerWrites+=3;}

  }
 };
 if(typeof ResizeObserver==='function'){
  const resize=new ResizeObserver(positionTownMarkers);resize.observe(c);resize.observe(holder);
  for(const marker of markers)resize.observe(marker);
 }else window.addEventListener('resize',positionTownMarkers);
 positionTownMarkers();
}
window.__districtResolveMarkerLayout=()=>positionTownMarkers();
let markersOn=false;
window.__setTownMarkers=on=>{
 const visible=!!on&&!active;
 if(markersOn===visible)return;markersOn=visible;
 for(const b of markers)b.hidden=!visible;
 refreshTownMarkerDock();
 if(visible)positionTownMarkers();
};

const markPending=(id,busy)=>{
 const marker=markers.find(b=>b.dataset.districtId===id);
 if(!marker)return;
 marker.style.background=busy?'#355341f2':'#493a29e8';
 marker.style.outline=busy?'2px solid #e7d6a0':'';
 marker.style.outlineOffset=busy?'2px':'';
 if(busy)marker.setAttribute('aria-busy','true');else marker.removeAttribute('aria-busy');
 if(!marker.hidden)positionTownMarkers();
};
const cancel=reason=>{
 if(!pending)return false;
 clearTimeout(pending.timeout);clearTimeout(pending.hardTimeout);pending.abort?.abort();pending.frame.remove();const {id,kbd}=pending;pending=null;markPending(id,false);
 recordDistrict({type:'cancel',id,reason});
 if(window.__districtRetry&&(reason==='assets unavailable'||reason==='load timeout')){
  const restore=kbd&&(document.activeElement===stop||document.activeElement===c||document.activeElement===markers.find(m=>m.dataset.districtId===id));
  say(names[id]+'暫時開不起來。',{id});
  if(restore)retry.focus({preventScroll:true});
 }
 if(reason==='stay'){say('已留在小鎮。');noticeTimer=setTimeout(()=>{note.hidden=true;},1450);}
 if(window.__districtCancelNotice&&reason==='arrival changed'){say('留在小鎮｜路線已改變。要進'+names[id]+'，再點原路牌。');noticeTimer=setTimeout(()=>{note.hidden=true;},2600);}
 if(window.__districtCancelNotice&&reason==='new input'){say('已取消進區');noticeTimer=setTimeout(()=>{note.hidden=true;},1300);}
 return true;
};
window.__townDistrictLoading=()=>!!pending;
window.__townCancelDistrictForRoute=()=>{if(pending)cancel('new input');else if(retryEntry)say('');};
for(const key of ['pointerdown','keydown'])window.addEventListener(key,e=>{
 // Touch-down can become a scroll, drag, pinch, or an invalid route.
 // Cancel only when town input has accepted the new destination.
 if(pending&&e.type==='keydown'&&e.key==='Escape'&&window.__districtCancelNotice){
  e.preventDefault();e.stopImmediatePropagation();stayInTown();return;
 }
 // Pending routes cancel at the accepted movement/interaction handler,
 // not on pointerdown, an unrelated key, or focus in another control.
 if(pending||retryEntry)return;
 if(e.target!==retry&&e.target!==stop)note.hidden=true;
},true);
window.__townDistrictMounted=true;
window.addEventListener('town-district-arrival',e=>{
 const detail=e.detail;if(active||!['west','south'].includes(detail.id))return;
 cancel('superseded');
 const frame=document.createElement('iframe');frame.src='./district.html?v=535-south-key-intent'+(window.__districtSplit?'&split':'');frame.title=detail.id==='west'?'苔橋溪谷':'蘆岸草甸';
 Object.assign(frame.style,{position:'absolute',inset:'0',width:'100%',height:'100%',border:'0',visibility:'hidden',zIndex:12,display:'block',background:'#111827'});
 const holder=c.parentElement;
 if(getComputedStyle(holder).position==='static')holder.style.position='relative';
 const readArrival=()=>{
  if(pending!==entry)return null;
  const q=window.__townMotion?.();
  if(!q||q.room.active||q.player.walking||Math.hypot(q.player.x-detail.hero.x,q.player.y-detail.hero.y)>3)return null;
  const c=q.cat;if(!Number.isFinite(c?.x)||!Number.isFinite(c?.y))return null;
  return {hero:{x:q.player.x,y:q.player.y,heading:q.player.heading},cat:{x:c.x,y:c.y,heading:c.heading}};
 };
 const kbd=keyboardDistrict===detail.id||document.activeElement===markers.find(m=>m.dataset.districtId===detail.id)&&keyboardDistrict!==null;keyboardDistrict=null;
 const entry={id:detail.id,frame,kbd,at:performance.now(),abort:window.__districtCancelNotice?new AbortController():null};pending=entry;markPending(detail.id,true);
 if(window.__districtRetry)say('正在載入'+names[detail.id]+'…',null,!!window.__districtCancelNotice);
 const armIdle=()=>{clearTimeout(entry.timeout);entry.timeout=setTimeout(()=>{if(pending===entry)cancel('load timeout');},12000);};
 armIdle();
 entry.hardTimeout=setTimeout(()=>{if(pending===entry)cancel('load timeout');},45000);
 const readDistrictText=async r=>{
   if(!r.body||typeof TextDecoder!=='function')return r.text();
   const reader=r.body.getReader(),decoder=new TextDecoder();let text='',nextReset=0;
   try{for(;;){const {value,done}=await reader.read();if(done)break;if(!value?.byteLength)continue;
      const now=performance.now();
      if(pending===entry&&now>=nextReset){armIdle();nextReset=now+250;}
      text+=decoder.decode(value,{stream:true});
   }return text+decoder.decode();}finally{reader.releaseLock();}
 };
 const cacheKey=frame.src+'#'+detail.id, requestCacheRevision=cacheRevision;
 const cached=window.__districtWarm?warm.get(cacheKey):null,hit=typeof cached==='string';
 // The hidden frame and its selected package are independent reads.
 // Never fetch another district, or fetch again on a hit.
 const loadPackage=async (lossless=false)=>{
  if(pending!==entry)throw Error('district request ended');
  const name=lossless?'district-south-lossless.js?v=527-meadow-plate':'district-'+detail.id+'.js';
  const r=await fetch('./'+name,{signal:entry.abort.signal});if(!r.ok)throw Error('district assets');
  return unwrapDistrictPayload(await readDistrictText(r));
 };
 const choosePackage=async()=>{
  if(detail.id==='south'&&!skipLosslessMeadow&&await canDecodeLossless()){
   try{return await loadPackage(true);}catch(err){if(pending!==entry||entry.abort.signal.aborted)throw err;}
  }
  return loadPackage();
 };
 const packet=!hit&&window.__districtSplit&&entry.abort?choosePackage().then(body=>({body}),error=>({error})):null;
 frame.addEventListener('load',async()=>{
  try {
   const win=frame.contentWindow;
   if(!win.__districtInit)throw Error('missing renderer');
   const incoming=packet?await packet:null;
   if(pending!==entry)return;
   if(incoming?.error)throw incoming.error;
   const req=window.__districtContinuity?{...detail,readArrival,catStory,observationDock:true,onlyActiveScene:true,deferCropAudit:!!window.__districtOnlyActive,westLookout:!!window.__townWestLookout,southMidFork:!!window.__southMidFork,southFlutter:!!window.__southFlutter,flutterRest:!!window.__flutterRest,southSign:!!window.__southSign,creekAudio:!!window.__creekAudio,creekLeaf:!!window.__creekLeaf,benchSupport:!!window.__benchSupport,benchSpace:!!window.__benchSpace,entryLook:!!window.__townSigns,lazyBase:!!window.__townLazyBase,meadowView:!!window.__meadowView,sharedWeather:!!window.__sharedDistrictWeather,wideMeadow:!!window.__wideMeadow,wideActors:!!window.__wideActors,shoreRest:!!window.__shoreRest,shoreGPU:!!window.__shoreGPU,districtWeather:weather,westPhase:detail.id==='west'?westPhase:null,westExitSign:!!window.__westExitSign,deckShade:!!window.__deckShade,oakWalk:!!window.__oakWalk,oakActorLight:!!window.__oakActorLight,oakSunGPU:!!window.__oakSunGPU,creekWeather:!!window.__creekWeather}:detail;
   let raw;try{raw=await win.__districtInit(req,incoming?.body??cached,entry.abort?.signal);}
   catch(err){
    // Only the photo's decode can fail before the district creates its DOM
    // or registers listeners. Do not re-run arbitrary renderer failures.
    if(err?.name!=='DistrictMeadowCodecError'||pending!==entry||detail.id!=='south'||!entry.abort||entry.abort.signal.aborted)throw err;
    skipLosslessMeadow=true;warm.delete(cacheKey);
    raw=await win.__districtInit(req,await loadPackage(),entry.abort.signal);
   }
   if(pending!==entry)return;
   if(window.__districtContinuity&&!readArrival()){cancel('arrival changed');return;}
   if(window.__districtWarm&&cacheRevision===requestCacheRevision)rememberPackage(cacheKey,raw);
   const hud=holder.querySelector('.town-hud'),dock=win.document.querySelector('#observation-dock');
   const hudHeight=hud?.style.height??'',hudInert=hud?.inert??false;
   let dockObserver=null,applied=0;
   const originalBottomMargin=holder.style.marginBottom;
   const baselineDock=hud?.getBoundingClientRect().height??44;
   const fitDock=()=>{
    if(active!==entry||!hud||!dock||dock.hidden)return;
    const px=Math.max(44,Math.ceil(dock.getBoundingClientRect().height));
    if(px===applied)return;
    applied=px;hud.style.height=px+'px';
    // A centered game must not jump when the dock gains a status line.
    // Preserve its baseline layout box while allowing the iframe to grow.
    holder.style.marginBottom=(-Math.max(0,px-baselineDock))+'px';
    window.__districtDockWrites=(window.__districtDockWrites??0)+1;
   };
   win.__districtBack=(id,arrival)=>{
    if(active!==entry||id!==entry.id)return;
    if(window.__districtContinuity)catStory=win.__districtCatStory?.()??catStory;
    if(window.__sharedDistrictWeather)weather=win.__districtWeatherState?.()??weather;
    if(window.__districtContinuity&&id==='west'){const v=win.__districtWestPhase?.();if(Number.isFinite(v)&&v>=0)westPhase=v;}
    const gpu=win.__disposeShoreGpu?.();
    recordDistrict({type:'return',id,arrival,catStory:{...catStory},gpu});
    dockObserver?.disconnect();holder.style.marginBottom=originalBottomMargin;if(hud){hud.inert=hudInert;hud.style.height=hudHeight;}
    window.__districtOnscreen=false;active=null;c.inert=false;window.__setTownMarkers(true);window.__townDistrictDraw?.(false);frame.remove();revealDistrict(holder,id,true);
    const start=entry.kbd&&markers.find(m=>m.dataset.districtId===id&&!m.hidden);
    (start||c).focus({preventScroll:true});
    if(window.__districtRetry&&status)status.textContent='已回到小鎮。可以繼續散步。';
   };
   window.__districtOnscreen=true;active=entry;window.__setTownMarkers(false);window.__townDistrictDraw?.(true);pending=null;markPending(detail.id,false);clearTimeout(entry.timeout);clearTimeout(entry.hardTimeout);c.inert=true;frame.style.visibility='visible';note.hidden=true;revealDistrict(holder,detail.id,false);
   if(dock&&!dock.hidden&&hud){
    // Allow the nested viewport to cover the last fractional CSS pixel.
    // Otherwise WebKit can reserve a scrollbar and narrow the entire map.
    if(detail.id==='south')frame.style.height='calc(100% + 1px)';
    hud.inert=true;fitDock();
    if(typeof ResizeObserver==='function'){dockObserver=new ResizeObserver(fitDock);dockObserver.observe(dock);}
   }
   if(entry.kbd)win.document.querySelector(entry.id==='south'?'#south-exit-sign':'#west-exit-marker')?.focus({preventScroll:true});
   recordDistrict({type:'mounted',id:entry.id,ms:performance.now()-entry.at,spawn:win.__districtSpawn,cache:hit?'session':'fetch'});
  }catch(err){if(pending===entry){if(err?.name==='DistrictArrivalChanged'){cancel('arrival changed');return;}warm.delete(frame.src+'#'+detail.id);cancel('assets unavailable');}}
 },{once:true});
 holder.append(frame);
});
})();
