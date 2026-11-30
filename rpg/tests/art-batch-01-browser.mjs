import {createRequire} from 'node:module';
import {createServer} from 'node:http';
import {readFile,mkdir} from 'node:fs/promises';
import {join,extname} from 'node:path';
import assert from 'node:assert/strict';

const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const [root,out='/tmp/town-art-batch-01-browser']=process.argv.slice(2);
assert.ok(root,'Pass the packaged Next directory');
await mkdir(out,{recursive:true});
const server=createServer(async(req,res)=>{
 try{
  const path=new URL(req.url,'http://localhost').pathname;
  if(!/^\/(?:[a-z0-9-]+\.(?:js|png|html|css))?$/.test(path))throw Error('outside preview');
  const f=path==='/'?'index.html':path.slice(1);
  const bytes=await readFile(join(root,f));
  res.writeHead(200,{'Content-Type':({'.html':'text/html','.js':'text/javascript','.png':'image/png','.css':'text/css'})[extname(f)]});
  res.end(bytes);
 }catch{if(!res.headersSent)res.writeHead(404);res.end();}
});
await new Promise(done=>server.listen(0,'127.0.0.1',done));
const url='http://127.0.0.1:'+server.address().port+'/';
let browser;
try{
 browser=await chromium.launch(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:undefined);
 for(const width of [390,1180]){
  const page=await browser.newPage({viewport:{width,height:800},hasTouch:width===390});
  const errors=[],requests=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>requests.push(r.url()));
  const read=()=>page.evaluate(()=>window.__townMotion());
  const ready=()=>page.waitForFunction(()=>window.__townMotion?.().ready);
  await page.goto(url);await ready();
  assert.equal(page.url(),url,'Next root must load the new scene without redirects');
  assert.equal((await read()).artBatch,'01');
  assert.equal((await page.locator('#version').innerText()).trim(),'Next 165');
  assert.equal(await page.getByRole('link').count(),0,'The public entry shows only game and version');
  assert.ok(requests.some(p=>p.includes('target-batch-01-plate.js'))&&requests.some(p=>p.includes('target-batch-01-hosta-registered.js')));
  for(const stem of ['oak-fork-west-large','right-oak-native-canopy','garden-gold-rim','garden-cosmos','fence-ivy','patio-table-rustic','patio-seat-rustic','garden-single-cosmos','edge-left-thicket-redrawn','garden-lower-right-broadleaf-native','oak-trunk-native-visible','oak-fork-native','fence-main-wood-aligned','cottage-barrel-aligned','cottage-window-aligned','cottage-wall-vine-native','right-oak-native-bark','blue-hydrangea-aligned','lupin-aligned','white-aligned','pad-veined','petal-star'])assert.ok(requests.some(p=>p.includes('target-batch-01-'+stem+'.js')),stem);
  const canvas=page.locator('canvas'),b=await canvas.boundingBox();
  const tap=async(x,y)=>await (width===390?page.touchscreen.tap.bind(page.touchscreen):page.mouse.click.bind(page.mouse))(b.x+b.width*x/1672,b.y+b.height*y/941);
  const pixels=(box)=>page.evaluate(b=>Array.from(document.querySelector('canvas').getContext('2d').getImageData(...b).data).reduce((sum,v,i)=>Math.imul(sum^v,16777619)+i|0,0),box);
  // Compare the hosta crown only. The independent pink bed begins at y=617.
  const region=()=>pixels([1430,553,102,50]);
  if(width===1180){
   await page.emulateMedia({reducedMotion:'reduce'});
   await page.waitForTimeout(220);
   const aligned=await page.evaluate(async()=>{
    const {source}=await import('/target-batch-01-blue-hydrangea-aligned.js'),img=new Image();
    img.src=source;await img.decode();
    if(img.width!==193||img.height!==139)return [0,0];
    const c=document.createElement('canvas');c.width=193;c.height=139;
    const g=c.getContext('2d');g.drawImage(img,0,0);
    const a=g.getImageData(0,0,193,139).data;
    const game=document.querySelector('canvas').getContext('2d').getImageData(972,302,193,139).data;
    let exact=0,n=0;
    for(let i=0;i<193*94*4;i+=4){
     if(a[i+3]!==255||a[i+2]<=a[i+1]+12)continue;
     n++;if(a[i]===game[i]&&a[i+1]===game[i+1]&&a[i+2]===game[i+2])exact++;
    }
    return [exact,n];
   });
   assert.ok(aligned[1]>3500&&aligned[0]/aligned[1]>.995,'The traced flower crowns are displayed at original world pixels without scaling');
   await page.emulateMedia({reducedMotion:'no-preference'});
  }
  const canopy=()=>pixels([60,20,410,130]);
  // The timber registration is fixed. Native art is 251–252/255 alpha
  // here, so stronger moving shade beneath can change a rounded channel.
  const trunk=()=>page.evaluate(()=>Array.from(document.querySelector('canvas').getContext('2d').getImageData(263,319,7,29).data));
  const shore=()=>pixels([391,645,92,98]);
  const lily=()=>pixels([31,760,128,84]);
  const pond=(await read()).pondPlants;
  const outside=(await read()).outdoorPlants;
  assert.ok(outside.garden.patches===5&&outside.garden.kinds===4&&outside.cottage.groups>=8&&outside.edge.casters>=3);
  const garden=()=>pixels([1130,698,184,106]),corner=()=>pixels([1545,216,118,152]),leftBrush=()=>pixels([0,274,92,154]),rightCover=()=>pixels([1556,793,109,147]),cottage=()=>pixels([963,306,149,130]);
  assert.ok(pond.pads>=12&&pond.blossoms===1&&pond.shore>=6);
  const lighting=(await read()).lighting;
  assert.ok(lighting.casters>=8&&lighting.position.x<0&&lighting.position.z>0&&lighting.position.y<0);
  await page.waitForFunction(()=>window.__townMotion().lighting.samples>2&&window.__townMotion().lighting.particles>0);
  await canvas.screenshot({path:join(out,'sun-live-'+width+'.png')});
  const rig=(await read()).windRig;
  assert.ok(rig.oakLeaves>=48&&rig.oakSprays>=10&&rig.hostaLeaves>=12);
  const wait=(fn)=>page.waitForFunction(fn,null,{timeout:14000});
  const dapple=()=>pixels([296,405,165,71]),echo=()=>pixels([62,660,111,48]);
  const firstDapple=await dapple(),firstEcho=await echo();
  const first=await region(),firstTree=await canopy(),firstTrunk=await trunk(),firstShore=await shore(),firstLily=await lily();
  const plantsBefore=await Promise.all([garden(),corner(),cottage(),leftBrush(),rightCover()]);
  await page.waitForTimeout(700);assert.notEqual(await region(),first);
  const plantsAfter=await Promise.all([garden(),corner(),cottage(),leftBrush(),rightCover()]);
  for(let i=0;i<plantsBefore.length;i++)assert.notEqual(plantsAfter[i],plantsBefore[i]);
  assert.notEqual(await canopy(),firstTree);
  assert.notEqual(await dapple(),firstDapple,'real grass must receive moving shade');
  assert.notEqual(await echo(),firstEcho,'water reflection must move away from pond floats');
  assert.ok((await trunk()).every((v,i)=>Math.abs(v-firstTrunk[i])<=2),'Bark must stay anchored; only faint underlying shade may vary');
  assert.notEqual(await shore(),firstShore);assert.notEqual(await lily(),firstLily);
  // Right-click and a non-primary finger do not take a walk command.
  if(width===390)await canvas.evaluate(c=>{
   const r=c.getBoundingClientRect();
   c.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,isPrimary:false,pointerType:'touch',
    pointerId:2,button:0,clientX:r.x+r.width*817/1672,clientY:r.y+r.height*607/941}));
  });
  else await page.mouse.click(b.x+b.width*817/1672,b.y+b.height*607/941,{button:'right'});
  await page.waitForTimeout(120);
  const inactive=(await read()).player;assert.deepEqual([inactive.x,inactive.y,inactive.walking],[643,569,false]);
  await tap(817,607);
  await wait(()=>{
   const {player,gait}=window.__townMotion(),d=player.walkDirection;
   return player.walking&&d&&gait.hero&&Math.abs(d.x)>.8&&Math.abs(d.y)>.08&&Math.abs(d.y)<.5&&
    Math.abs(gait.hero.dx-d.x)<1e-4&&Math.abs(gait.hero.dy-d.y)<1e-4;
  });
  await canvas.press('Home');
  await wait(()=>{const {player}=window.__townMotion();return !player.walking&&player.x===643&&player.y===569;});

  // A browser/window may lose the arrow-key release without blurring canvas.
  await canvas.focus();
  await page.keyboard.down('ArrowRight');
  await wait(()=>window.__townMotion().player.x>675);
  await page.evaluate(()=>window.dispatchEvent(new Event('blur')));
  const released=(await read()).player.x;
  await wait(()=>!window.__townMotion().player.walking);
  await page.waitForTimeout(180);
  assert.ok(Math.abs((await read()).player.x-released)<5,'window blur must release held movement without keyup');
  await page.keyboard.up('ArrowRight');
  await canvas.press('Home');
  await wait(()=>{const {player}=window.__townMotion();return !player.walking&&player.x===643&&player.y===569;});

  assert.equal((await read()).waves.frames,0,'preview must not paint decorative floating strokes');
  await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(150);
  const still=await region(),stillTree=await canopy(),stillDapple=await dapple(),stillEcho=await echo();await page.waitForTimeout(450);
  assert.equal(await region(),still);assert.equal(await canopy(),stillTree);
  assert.equal(await dapple(),stillDapple);assert.equal(await echo(),stillEcho);
  await canvas.screenshot({path:join(out,'outdoors-'+width+'.png')});
  await tap(328,325);
  await wait(()=>{const {x,y}=window.__townMotion().player;return Math.hypot(328-x,325-y)<8;});
  await canvas.screenshot({path:join(out,'behind-oak-'+width+'.png')});
  await tap(427,477);await wait(()=>window.__townMotion().player.x<455);
  await wait(()=>window.__townMotion().cat.x<510);
  await tap(177,755);assert.equal((await read()).ripples,0);
  await tap(1301,120);await wait(()=>window.__townMotion().room.active);
  await canvas.screenshot({path:join(out,'room-'+width+'.png')});
  const beforeSecondary=(await read()).room.player;
  await page.mouse.click(b.x+b.width*135/1672,b.y+b.height*576/941,{button:'right'});
  await page.waitForTimeout(140);
  const afterSecondary=(await read()).room.player;
  assert.deepEqual([afterSecondary.x,afterSecondary.y,afterSecondary.walking],[beforeSecondary.x,beforeSecondary.y,false]);
  // Indoor movement owns a separate held-key set from the outdoor map.
  const insideStart=(await read()).room.player.x;
  await canvas.focus();
  await page.keyboard.down('ArrowRight');
  await page.waitForFunction(x=>window.__townMotion().room.player.x>x+24,insideStart);
  await page.evaluate(()=>window.dispatchEvent(new Event('blur')));
  const insideReleased=(await read()).room.player.x;
  await wait(()=>!window.__townMotion().room.player.walking);
  await page.waitForTimeout(180);
  assert.ok(Math.abs((await read()).room.player.x-insideReleased)<5,'room holds no keyboard movement on window blur');
  await page.keyboard.up('ArrowRight');

  await tap(135,576);await wait(()=>!window.__townMotion().room.active);
  assert.equal((await read()).generatedFurniture,true);
  await tap(820,509);
  await wait(()=>{const {x,y}=window.__townMotion().player;return Math.hypot(820-x,509-y)<8;});
  assert.equal((await read()).patio,null);
  for(const [x,y] of [[535,404],[795,404]]){
   await tap(x,y);await wait(()=>window.__townMotion().patio==='seated');
   await canvas.screenshot({path:join(out,'chair-'+x+'-'+width+'.png')});
   await tap(x,y);await wait(()=>window.__townMotion().patio===null);
  }
  await tap(1485,417);await wait(()=>window.__townMotion().bench==='seated');
  assert.equal((await read()).artVariant,'ref-pass');
  await page.goto(url+'visual-batch-01.html?plant=still');await ready();
  assert.equal((await read()).artVariant,'still');
  assert.equal(await region(),still,'the rig keeps the exact same Ref pass at rest');
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.waitForTimeout(280);
  assert.equal(await region(),still,'the reference tab must not animate the hosta');
  await canvas.screenshot({path:join(out,'ref-pass-'+width+'.png')});
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.waitForTimeout(140);
  const farRegion=()=>pixels([626,15,340,132]),foreground=()=>pixels([530,663,80,45]),roof=()=>pixels([1219,74,72,65]);
  const forestOn=await farRegion(),groundOn=await foreground(),roofOn=await roof();
  assert.equal((await read()).farArt.understory,3);
  assert.ok((await read()).farArt.count>=18&&(await read()).farArt.visible);
  assert.ok((await read()).farArt.shapes.filter(p=>p.count>0).length>=5);
  await page.getByRole('link',{name:'關閉遠樹'}).click();await ready();
  assert.equal((await read()).farArt.visible,false);
  assert.notEqual(await farRegion(),forestOn);assert.equal(await foreground(),groundOn);assert.equal(await roof(),roofOn);
  await canvas.screenshot({path:join(out,'tree-layer-off-'+width+'.png')});
  const reflection=()=>pixels([60,660,194,198]),shadow=()=>pixels([326,448,240,116]);
  const waterWithSun=await reflection(),landWithSun=await shadow(),roofWithSun=await roof();
  await page.goto(url+'visual-batch-01.html?plant=still&woods=off&sun=off');await ready();
  assert.equal((await read()).lighting,null);
  assert.notEqual(await reflection(),waterWithSun,'the water should contain a reflected ray pass');
  assert.notEqual(await shadow(),landWithSun,'ground shadows should depend on the shared sun');
  assert.equal(await roof(),roofWithSun,'lighting must not repaint the roof');
  await canvas.screenshot({path:join(out,'lighting-off-'+width+'.png')});
  await page.getByRole('link',{name:'舊版對照'}).click();await ready();
  assert.equal((await read()).artBatch,null);
  assert.match(await page.locator('#version').innerText(),/Next 102/);
  assert.deepEqual(errors,[]);
  console.log(width+': separate assets, motion/reduced motion, walk and cat follow, inert water, doors, new separate table and chairs, original route OK');
  await page.close();
 }
}finally{await browser?.close();server.close();}
