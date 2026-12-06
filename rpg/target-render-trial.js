const isGPU=value=>value==='webgl2'||value==='webgl2all';
const selectedFrom=url=>{const value=new URL(url).searchParams.get('render');return isGPU(value)?value:'canvas2d';};
export function createRenderTrial(url){
 let selected=selectedFrom(url),active=isGPU(selected)?'pending':'canvas2d',generation=0;
 const listeners=new Set(),tiles=new Map();
 function snapshot(){return {selected,active,generation};}
 function publish(){for(const listener of listeners)listener(snapshot());}
 return {
  read:snapshot,
  coverage:()=>Object.fromEntries(tiles),
  select(value){if(!['webgl2','webgl2all','canvas2d'].includes(value)||value===selected)return;
   tiles.clear();selected=value;active=isGPU(value)?'pending':'canvas2d';generation++;publish();},
  mark(value,id){
   if(!isGPU(selected)||!['webgl2','unavailable','lost'].includes(value))return;
   if(id)tiles.set(id,value);
   if(selected==='webgl2all'&&tiles.size){const states=[...tiles.values()];value=states.every(x=>x==='webgl2')?'webgl2':states.some(x=>x==='webgl2')?'mixed':states.includes('lost')?'lost':'unavailable';}
   if(value===active)return;active=value;publish();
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
  pending:'等待：戶外花草開始動態繪製',
  webgl2:'實際：WebGL 2（戶外粉花圃）',
  unavailable:'實際：Canvas 2D（WebGL 2 無法啟用）',
  lost:'實際：Canvas 2D（WebGL 2 已中斷）'
 };
 townRenderTrial.observe(({selected,active})=>{
  select.value=selected;status.textContent=selected==='webgl2all'&&active==='webgl2'?'實際：WebGL 2（多區花草）':active==='mixed'?'實際：WebGL 2 和 Canvas 2D 混合':labels[active];
 });
 select.addEventListener('change',()=>{
  townRenderTrial.select(select.value);
  const url=new URL(win.location.href);
  if(isGPU(select.value))url.searchParams.set('render',select.value);else url.searchParams.delete('render');
  try{win.history.replaceState(win.history.state,'',url);}catch{}
 });
 win.addEventListener('popstate',()=>townRenderTrial.select(selectedFrom(win.location.href)));
}
