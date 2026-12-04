const selectedFrom=url=>new URL(url).searchParams.get('render')==='webgl2'?'webgl2':'canvas2d';
export function createRenderTrial(url){
 let selected=selectedFrom(url),active=selected==='webgl2'?'pending':'canvas2d',generation=0;
 const listeners=new Set();
 function snapshot(){return {selected,active,generation};}
 function publish(){for(const listener of listeners)listener(snapshot());}
 return {
  read:snapshot,
  select(value){if(!['webgl2','canvas2d'].includes(value)||value===selected)return;
   selected=value;active=value==='webgl2'?'pending':'canvas2d';generation++;publish();},
  mark(value){
   if(selected!=='webgl2'||!['webgl2','unavailable','lost'].includes(value)||value===active)return;
   active=value;publish();
  },
  observe(listener){listeners.add(listener);listener(snapshot());return ()=>listeners.delete(listener);}
 };
}
export const townRenderTrial=createRenderTrial(globalThis.location?.href??'https://example.invalid/');
export function bindRenderTrial(doc=globalThis.document,win=globalThis.window){
 const select=doc?.querySelector('#town-render-mode'),status=doc?.querySelector('#town-render-status');
 if(!select||!status)return;
 const labels={
  canvas2d:'實際：Canvas 2D（基準）',
  pending:'等待：戶外粉花圃開始繪製',
  webgl2:'實際：WebGL 2（戶外粉花圃）',
  unavailable:'實際：Canvas 2D（WebGL 2 無法啟用）',
  lost:'實際：Canvas 2D（WebGL 2 已中斷）'
 };
 townRenderTrial.observe(({selected,active})=>{
  select.value=selected;status.textContent=labels[active];
 });
 select.addEventListener('change',()=>{
  townRenderTrial.select(select.value);
  const url=new URL(win.location.href);
  if(select.value==='webgl2')url.searchParams.set('render','webgl2');else url.searchParams.delete('render');
  try{win.history.replaceState(win.history.state,'',url);}catch{}
 });
 win.addEventListener('popstate',()=>townRenderTrial.select(selectedFrom(win.location.href)));
}
