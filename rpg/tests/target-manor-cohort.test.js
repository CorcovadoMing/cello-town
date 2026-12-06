import test from 'node:test';
import assert from 'node:assert/strict';
import room from '../target-manor-room-assets.js';
import garden from '../target-manor-garden-assets.js';
import seal from '../target-manor-seal-assets.js';

function mockBitmap(failed=null, operations=[]){
 const old=globalThis.Image,oldDoc=globalThis.document;
 globalThis.Image=class{
  width=16;height=16;
  async decode(){if(this.src===failed)throw new Error('fixture room decode failure');}
 };
 globalThis.document={createElement(){return {width:0,height:0,getContext(){
  return {drawImage(){},save(){},restore(){},translate(){},beginPath(){},
    moveTo(x,y){operations.push(['start',x,y]);},lineTo(x,y){operations.push(['edge',x,y]);},
    closePath(){},fill(){operations.push(['fill',this.globalCompositeOperation]);}};
 }}}};
 return ()=>{if(old)globalThis.Image=old;else delete globalThis.Image;if(oldDoc)globalThis.document=oldDoc;else delete globalThis.document;};
}

test('exact closed facade can render before moving frames are fetched',async()=>{
 const restore=mockBitmap();try{
  const m=await import('../target-solid-portal-runtime.js?fixture=complete-manor');
  const frame=[],ctx={drawImage(...args){frame.push(args)}};
  assert.equal(m.paintManorFacade(ctx),false);
  await m.warmSolidSealedPortal();
  assert.equal(m.solidPortalReady(),false);
  assert.deepEqual(seal,{base:garden.base,closed:garden.moving[0]});
  await m.warmSolidPortal();
  assert.equal(m.solidPortalReady(),true);
  assert.equal(m.paintManorFacade(ctx),true);
  assert.equal(m.paintSolidPortal(ctx,'garden',.34),true);
  assert.equal(m.roomUsesNativeArch(),true);
  const beforeRoom=frame.length;
  assert.equal(m.paintSolidPortal(ctx,'room',.34),true);
  assert.equal(frame.length-beforeRoom,1,'room background owns its arch; paint a single moving leaf');
  assert.ok(room.moving.some(m=>m.source===frame.at(-1)[0].src),'base is not a moving leaf');
  m.paintSolidRoomLeaf(ctx,.34);
  assert.equal(frame.length-beforeRoom,2,'leaf-only occlusion may redraw it over actors');
 }finally{restore();}
});

test('failed manor room decoding leaves the original matched sealed garden and no manor facade',async()=>{
 const restore=mockBitmap(room.base.source);try{
  const m=await import('../target-solid-portal-runtime.js?fixture=missing-new-room');
  const frame=[],ctx={drawImage(...args){frame.push(args)}};
  await m.warmSolidSealedPortal();
  assert.equal(m.solidPortalReady(),false);
  assert.equal(m.paintManorFacade(ctx),true);
  assert.equal(m.paintSolidPortal(ctx,'garden',.34),false);
  await m.warmSolidPortal();
  assert.equal(m.paintManorFacade(ctx),false);
  assert.equal(m.paintSealedSolidGarden(ctx),true);
  assert.equal(frame.length,3);
  assert.equal(m.roomUsesNativeArch(),false);
  const begin=frame.length;
  assert.equal(m.paintSolidPortal(ctx,'room',.34),true);
  assert.ok(frame.length-begin>=2,'old matching fallback retains its own matching base and leaf');
 }finally{restore();}
});

test('the duplicate barrel silhouette is cleared from the new facade only once',async()=>{
 const operations=[],restore=mockBitmap(null,operations);try{
  const m=await import('../target-solid-portal-runtime.js?fixture=remove-one-duplicate-barrel');
  await m.warmSolidSealedPortal();
  const frames=[],ctx={drawImage(...args){frames.push(args);}};
  assert.equal(m.paintManorFacade(ctx),true);
  assert.equal(m.paintManorFacade(ctx),true);
  assert.equal(frames.length,2);
  assert.equal(frames[0][0],frames[1][0],'reuse the transparent masked facade');
  assert.deepEqual(operations,[['start',1350,387],['edge',1408,387],['edge',1409,427],
   ['edge',1350,437],['fill','destination-out']]);
 }finally{restore();}
});
