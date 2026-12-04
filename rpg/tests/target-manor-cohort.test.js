import test from 'node:test';
import assert from 'node:assert/strict';
import room from '../target-manor-room-assets.js';

function mockBitmap(failed=null){
 const old=globalThis.Image;
 globalThis.Image=class{
  async decode(){if(this.src===failed)throw new Error('fixture room decode failure');}
 };
 return ()=>{if(old)globalThis.Image=old;else delete globalThis.Image;};
}

test('manor facade becomes visible only after both timber perspectives and the stencil load',async()=>{
 const restore=mockBitmap();try{
  const m=await import('../target-solid-portal-runtime.js?fixture=complete-manor');
  const frame=[],ctx={drawImage(...args){frame.push(args)}};
  assert.equal(m.paintManorFacade(ctx),false);
  await m.warmSolidSealedPortal();
  assert.equal(m.solidPortalReady(),true);
  assert.equal(m.paintManorFacade(ctx),true);
  assert.equal(m.paintSolidPortal(ctx,'garden',.34),true);
  assert.equal(m.paintSolidPortal(ctx,'room',.34),true);
  m.paintSolidRoomLeaf(ctx,.34);
  assert.equal(frame.length,6);
 }finally{restore();}
});

test('failed manor room decoding leaves the original matched sealed garden and no manor facade',async()=>{
 const restore=mockBitmap(room.base.source);try{
  const m=await import('../target-solid-portal-runtime.js?fixture=missing-new-room');
  const frame=[],ctx={drawImage(...args){frame.push(args)}};
  await m.warmSolidSealedPortal();
  assert.equal(m.solidPortalReady(),false);
  assert.equal(m.paintManorFacade(ctx),false);
  assert.equal(m.paintSealedSolidGarden(ctx),true);
  assert.equal(frame.length,2);
 }finally{restore();}
});
