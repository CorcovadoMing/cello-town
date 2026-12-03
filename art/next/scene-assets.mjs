#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {pngInfo,decodePng,cropPng} from './scene-png.mjs';

const next='art/next/', full=p=>path.join(root,p);
const root=fileURLToPath(new URL('../../',import.meta.url));
const sha=b=>createHash('sha256').update(b).digest('hex');
const read=p=>fs.readFileSync(full(p)), json=p=>JSON.parse(read(p));
const files=(dir,test)=>fs.readdirSync(full(dir),{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(dir+'/'+e.name,test):e.isFile()&&test.test(e.name)?[dir+'/'+e.name]:[]);
const scope='outdoor-play';
const basePlates=[next+'source/preview-01/outdoor-backplate.png',next+'source/far-woodland-01/outdoor-no-far-trees.png'];
// Advisory search windows only. This is not a sprite or an occlusion mask.
const composite=[
 ['outdoor-terrain','草地與地表', [0,235,1672,706],'Static grass, soils and terrain still share the outdoor plates.'],
 ['outdoor-trails','小徑與庭院地面',[215,380,1200,561],'The base trail is composite; several local fringe and lighting files are separate.'],
 ['cottage-shell','木屋本體與石牆',[1015,110,626,367],'The wall and roof remain on the base; the door, portions of ivy and some fixture/surrounding layers are separate.'],
 ['pond-basin','池底與岸線',[0,440,505,501],'The static basin is composite; lilies, fish, selected rocks, and reflections are separate.'],
 ['fence-backbone','柵欄與近地面',[0,187,1672,83],'The underlying fence remains on the plates; separately registered rails, vines and backing are indexed independently.'],
];
const atlasSpecs=[
 {prefix:'pond-lilies',dir:'registered-lilies-01',name:'pond-lilies-native',select:v=>v},
 {prefix:'oak-fork',dir:'registered-oak-fork-01',name:'oak-fork-native',select:v=>v.parts},
 ...['hero','cat'].map(actor=>({prefix:actor+'-walk',dir:'actors',name:actor+'-walk-authored',select:frames=>frames.map(({rect:[sx,sy,w,h],foot},i)=>({
  id:['s','se','e','ne','n','nw','w','sw'][i%8]+'-'+(i<8?'idle':'step-'+Math.floor(i/8)),sx,sy,w,h,foot
 }))}))
];
const matches=(s,words)=>words.every(w=>s.includes(w));
const metadataFor=(m,p)=>[...m.draftSources,...m.previewBatches.flatMap(b=>b.sources)].filter(x=>x.path===p);
const remotePath=p=>p.split('/').map(encodeURIComponent).join('/');
const assetLink=p=>'https://github.com/CorcovadoMing/cello-town/blob/next/'+remotePath(p);

export function buildCatalog(){
 const m=json(next+'manifest.json'), scoped=files(next+'source',/\.png$/).concat(files(next+'export',/\.png$/)).sort();
 const registry=new Map(), records=[], imageByHash=new Map(), modules=[];
 const direct=m.assets.map(a=>[a.path,a]);
 for(const p of [...new Set([...scoped,...direct.map(([p])=>p)])]){
  const manifest=direct.find(([ref])=>ref===p)?.[1], related=metadataFor(m,p),exists=fs.existsSync(full(p));
  const id=manifest?.id??p.slice(next.length), bytes=exists?read(p):null;
  const rec={id,title:manifest?.title??related[0]?.part??path.basename(p,'.png'),kind:exists?'source-png':'not-yet-authored',
   scene:manifest?.sceneId??m.assets.find(a=>a.id===related[0]?.asset)?.sceneId??null,
   path:p,github:exists?assetLink(p):null,hash:bytes?sha(bytes):null,dimensions:bytes?pngInfo(bytes):null,
   status:manifest?.status??related[0]?.status??'undocumented',placement:manifest?.placement??null,
   design:manifest??null,related,runtime:[],replaceable:false};
  if(bytes){
   if(!imageByHash.has(rec.hash))imageByHash.set(rec.hash,[]);
   imageByHash.get(rec.hash).push(rec);
  }
  records.push(rec);registry.set(id,{record:rec});
 }
 const scriptFiles=fs.readdirSync(full('rpg')).filter(p=>p.endsWith('.js')).sort();
 const references=new Map();
 for(const name of scriptFiles){
  const text=fs.readFileSync(full('rpg/'+name),'utf8');
  for(const [,target] of text.matchAll(/['"]\.\/([-\w]+\.js)(?:\?[^'"]*)?['"]/g)){
   if(!references.has(target))references.set(target,new Set());
   references.get(target).add('rpg/'+name);
  }
  // Network packs mirror editable originals byte-for-byte. They are derived
  // delivery artifacts, not an extra semantic binding or replacement target.
  if(/^target-outdoor-pack-\d+\.js$/.test(name))continue;
  const blobs=Array.from(text.matchAll(/data:image\/png;base64,([a-zA-Z0-9+/=]+)/g),m=>Buffer.from(m[1],'base64'));
  if(blobs.length)modules.push({name,blobs});
 }
 for(const {name,blobs} of modules){
  for(let i=0;i<blobs.length;i++){
   const bytes=blobs[i],hash=sha(bytes);
   const binding={module:'rpg/'+name,embeddedIndex:i,consumers:[...(references.get(name)??[])].sort()};
   if(imageByHash.has(hash)){for(const rec of imageByHash.get(hash))rec.runtime.push(binding);continue;}
   const id='runtime:rpg/'+name+':'+i;
   const rec={id,title:path.basename(name,'.js')+' #'+i,kind:'embedded-png',scene:null,path:'rpg/'+name,github:assetLink('rpg/'+name),
    hash,dimensions:pngInfo(bytes),status:'runtime-only',runtime:[binding],replaceable:false};
   records.push(rec);registry.set(id,{record:rec,bytes});
  }
 }
 for(const [name,title,consumers] of [
  ['rpg/target-room-art.png','琴房合成底圖',['rpg/target-room.js']],
  ['3D/rural-window.webp','琴房 3D 窗景',['3D/app.js']],
 ]){
  const bytes=read(name),id='runtime:'+name;
  const rec={id,title,kind:name.endsWith('.png')?'served-png':'served-webp',scene:'cottage-room',path:name,github:assetLink(name),
   hash:sha(bytes),dimensions:name.endsWith('.png')?pngInfo(bytes):null,status:'runtime-only',
   runtime:[{module:name,consumers}],replaceable:false};
  records.push(rec);registry.set(id,{record:rec,bytes});
 }
 for(const [id,title,implementation] of [
  ['wind','枝葉風動','rpg/target-batch-oak.js'],
  ['edge-wind','近景樹與地被風動','rpg/target-batch-edge-grove.js'],
  ['ground-light-water','地面光影與水面倒影','rpg/target-reference-light.js'],
  ['terrain-shadow-layout','地面光影基準','rpg/target-reference-ground.js'],
  ['fish-motion','池魚動作','rpg/target-pond-fish.js'],
  ['furniture-depth','桌椅遮擋','rpg/target-patio.js'],
 ]){
  const rec={id:'procedural:'+id,title,kind:'procedural-layer',scene:scope,path:implementation,github:assetLink(implementation),
   status:'runtime-only',note:'Managed as rendering code; not a flat PNG.',runtime:[{module:implementation}],replaceable:false};
  records.push(rec);registry.set(rec.id,{record:rec});
 }
 for(const p of basePlates){const rec=records.find(r=>r.path===p);rec.kind='composite-plate';}
 for(const {prefix,dir,name,select} of atlasSpecs){
  const png=next+'source/'+dir+'/'+name+'.png', meta=next+'source/'+dir+'/'+name+'.json', parent=records.find(r=>r.path===png);
  parent.kind='atlas-sheet';
  for(const frame of select(json(meta))){
   const id='atlas:'+prefix+':'+(frame.id??frame.name);
   const {sx=0,sy=0,w,h}=frame;
   const rec={id,title:frame.id??frame.name,kind:'atlas-cell',scene:scope,path:png,github:assetLink(png),registrationFile:meta,rectangle:{sx,sy,w,h},
    placement:frame,dimensions:{width:w,height:h},status:'registered',runtime:parent.runtime,replaceable:false};
   records.push(rec);registry.set(id,{record:rec});
  }
 }
 for(const [id,title,bounds,note] of composite){
  const rec={id:'composite:'+id,title,kind:'baked-region',scene:scope,bounds,paths:basePlates,github:basePlates.map(assetLink),note,runtime:[],replaceable:false};
  records.push(rec);registry.set(rec.id,{record:rec});
 }
 for(const [dir,module] of [['registered-hosta-01','hosta'],['registered-fence-01','fence'],['registered-shore-01','shore']]){
  const f=next+'source/'+dir+'/manifest.json';
  for(const item of json(f)){
   const rec=records.find(r=>r.path===next+'source/'+dir+'/'+item.name+'.png');
   if(rec){rec.placement=item;rec.scene=scope;rec.registrationFile=f;}
  }
  const shore=records.find(r=>r.path===next+'source/'+dir+'/shore-rock-upper-occlusion.png');
  if(module==='shore'&&shore){shore.placement={x:0,y:445,w:166,h:141,role:'bank occluder'};shore.scene=scope;shore.registrationFile=next+'package-preview-01.mjs';}
 }
 // Replacing a shared image would implicitly modify other consumers/source files.
 // Approved standalone source art either has explicit manifest geometry or a named registered part.
 for(const r of records)if(r.kind==='source-png'){
  r.replaceable=Boolean((r.design?.status==='ready'||r.registrationFile)&&r.runtime.length
   &&imageByHash.get(r.hash)?.length===1&&!r.design?.sha256&&!r.related.some(x=>x.sha256)
   &&r.dimensions.color===6&&r.dimensions.depth===8&&!r.dimensions.interlace
   &&r.runtime.every(x=>x.module.startsWith('rpg/target-batch-01-')));
 }
 return {records,registry};
}

function exportImage(item){
 const {record:r,bytes}=item;
 if(bytes)return bytes;
 if(!r.dimensions)throw Error('No independent image for '+r.id+'; use its source plate or await a separated asset');
 const source=read(r.path);
 return r.rectangle?cropPng(source,r.rectangle):source;
}
export function replacementPlan(r,input){
 if(!r.replaceable)throw Error('Not independently replaceable: '+r.id);
 const art=decodePng(input);
 if(art.width!==r.dimensions.width||art.height!==r.dimensions.height)
  throw Error('Expected exact source size '+r.dimensions.width+' × '+r.dimensions.height+' px');
 if(art.bpp!==4||!art.transparent||!art.visible)throw Error('Expected RGBA PNG with visible artwork and a transparent margin');
 if(r.design?.targetPng?.basis==='per-frame')throw Error('Use the registered character packer for frame sheets');
 return {asset:r.id,path:r.path,oldSha:r.hash,newSha:sha(input),modules:[...new Set(r.runtime.map(x=>x.module))],placement:r.placement};
}

function replace(r,input,write){
 const plan=replacementPlan(r,input);
 if(!write)return plan;
 const pkg=full(next+'package-preview-01.mjs');
 const runCheck=()=>spawnSync(process.execPath,[pkg,'--check'],{cwd:root,encoding:'utf8'});
 const packer=full('rpg/scripts/pack-outdoor-art.mjs');
 const pack=(...args)=>fs.existsSync(packer)?spawnSync(process.execPath,[packer,...args],{cwd:root,encoding:'utf8'}):{status:0};
 const packBefore=pack('--check');
 if(packBefore.status!==0)throw Error('Outdoor pack preflight failed; no files changed: '+packBefore.stderr);
 const before=runCheck();
 if(before.status!==0)throw Error('Runtime packer preflight failed; no files changed: '+before.stderr);
 const old=read(r.path),next64=input.toString('base64'),old64=old.toString('base64');
 if(sha(old)!==plan.oldSha)throw Error('Source changed after lookup; no files changed');
 const mods=plan.modules.map(p=>[p,read(p)]);
 try{
  fs.writeFileSync(full(r.path),input);
  for(const [p,orig] of mods){
   const text=orig.toString('utf8'),next=text.replaceAll('data:image/png;base64,'+old64,'data:image/png;base64,'+next64);
   if(next===text&&plan.oldSha!==plan.newSha)throw Error('Expected live bytes no longer match: '+p);
   fs.writeFileSync(full(p),next);
  }
  const after=runCheck();
  if(after.status!==0)throw Error('Runtime package validation failed: '+after.stderr);
  const packed=pack();
  if(packed.status!==0)throw Error('Outdoor pack regeneration failed: '+packed.stderr);
 }catch(error){
  fs.writeFileSync(full(r.path),old);
  for(const [p,b] of mods)fs.writeFileSync(full(p),b);
  const rolledBack=pack();
  if(rolledBack.status!==0)throw new AggregateError([error,new Error(rolledBack.stderr)],'Original assets restored, but outdoor pack needs regeneration');
  throw error;
 }
 return plan;
}
export function githubIndex(records){
 const groups=[
  ['可獨立替換的素材','以同尺寸透明 PNG 替換；原定位及錨點保留。',r=>r.replaceable],
  ['已登記圖集部件','可抽出獨立畫格，整張索引圖不當作單件替換。',r=>r.kind==='atlas-cell'],
  ['合成與程式圖層','查下方來源或程式接線；不可誤當獨立物件。',r=>['baked-region','composite-plate','procedural-layer','atlas-sheet'].includes(r.kind)],
  ['其他已有來源／執行素材','含候選、共用來源與尚未接線的圖；都不由工具單獨替換。',r=>!r.replaceable&&['source-png','embedded-png','served-png','served-webp'].includes(r.kind)],
  ['待製作規格','有 ID 與尺寸規格但尚無原檔；並不表示對應輪廓未出現在合成底圖。',r=>r.kind==='not-yet-authored'],
 ];
 const local=p=>p.startsWith(next)?p.slice(next.length):'../../'+p;
 return `# Next｜場景素材索引

由 [scene-assets.mjs](scene-assets.mjs) 掃描產生。使用 GitHub 搜尋元件、地名或 ID；要讀座標、遮罩、使用模組及校驗碼請見 [使用說明](README.md#按物件查詢與抽換)。
`
  +groups.map(([title,description,pick])=>{
   const lines=records.filter(pick).sort((a,b)=>a.id.localeCompare(b.id,'en')).map(r=>{
    const ref=r.path&&r.kind!=='not-yet-authored'?`[檔案](${local(r.path)})`:r.paths?.map((p,i)=>`[底圖 ${i+1}](${local(p)})`).join('、')??'無原檔';
    const size=r.dimensions?` · ${r.dimensions.width}×${r.dimensions.height}`:'';
    return `- \`${r.id}\` · ${r.title}${size} · ${ref}`;
   });
   return `
## ${title}

${description}

${lines.join('\n')}
`;
  }).join('');
}
const usage='Usage: scene-assets.mjs list [WORDS...] [--json] | show ID | export ID OUT.png | replace ID IN.png [--write] | write-index';
export function cli(args){
 const [cmd,...rest]=args;
 if(!cmd||cmd==='--help'){console.log(usage);return;}
 const {records,registry}=buildCatalog(), print=data=>console.log(JSON.stringify(data,null,2));
 if(cmd==='write-index'&&rest.length===0){fs.writeFileSync(full(next+'scene-index.md'),githubIndex(records));return;}
 if(cmd==='list'){
  const words=rest.filter(x=>x!=='--json').map(x=>x.toLowerCase());
  const rows=records.filter(r=>matches(JSON.stringify(r).toLowerCase(),words)).sort((a,b)=>a.id.localeCompare(b.id));
  if(rest.includes('--json'))print(rows);else for(const r of rows)console.log([r.id,r.kind,r.title,r.runtime?.map(x=>x.module).join(',')??''].join('\t'));
  return;
 }
 const [id,p,flag]=rest,item=registry.get(id);
 if(!item)throw Error('Unknown ID: '+id);
 if(cmd==='show'&&rest.length===1){print(item.record);return;}
 if(cmd==='export'&&rest.length===2&&p.toLowerCase().endsWith(item.record.kind==='served-webp'?'.webp':'.png')){
  const bytes=exportImage(item);
  // Refuse accidental source replacement via export; replacement has its own checks.
  if([p,p+'.json'].some(f=>fs.existsSync(f)))throw Error('Export destination must not exist');
  fs.writeFileSync(p,bytes,{flag:'wx'});
  fs.writeFileSync(p+'.json',JSON.stringify({...item.record,exportedSha256:sha(bytes)},null,2)+'\n',{flag:'wx'});
  return;
 }
 if(cmd==='replace'&&(rest.length===2||rest.length===3&&flag==='--write')){print({...replace(item.record,fs.readFileSync(p),flag==='--write'),written:flag==='--write'});return;}
 throw Error(usage);
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{cli(process.argv.slice(2));}catch(error){console.error(error.message);process.exitCode=1;}
}
