import test from'node:test';import assert from'node:assert/strict';import fs from'node:fs';import crypto from'node:crypto';
const fixture=JSON.parse(fs.readFileSync(new URL('./main-parity-reset.json',import.meta.url),'utf8'));
function normalized(s){
 const previousStool="cylinder(2.15,.38,1.55,.4,.4,.12,'#b78b61');for(const dx of [-.23,.23])for(const dz of [-.2,.2])rod([2.15+dx,.35,1.55+dz],[2.15+dx*1.2,.01,1.55+dz*1.2],.035,'#a27d57');box(2.15,.48,1.55,.48,.08,.3,'#d6a29a');box(2.12,.54,1.55,.43,.05,.3,'#eee4c9');";
 const intact=s.replace(/\n\/\/ BEGIN SIDE TABLE MANUSCRIPT[\s\S]*?\/\/ END SIDE TABLE MANUSCRIPT\n/,previousStool)
  .replace('destination=clearPoint(destination,SCORE_TABLE_FOOTPRINT);const tableRoute=segmentBlocked(pos,destination,SCORE_TABLE_FOOTPRINT)?routeAroundStool(pos,destination,SCORE_TABLE_FOOTPRINT):null;const next=stoolRouteStep(pos,tableRoute?.[0]||destination,dt);','const next=stoolRouteStep(pos,destination,dt);')
  .replace('pos=guardedMove(pos,guardedMove(pos,move(pos,wx,wz,dt),SCORE_TABLE_FOOTPRINT),STOOL_COLLIDER);','pos=guardedMove(pos,move(pos,wx,wz,dt),STOOL_COLLIDER);')
  .replace(/\n\/\* BEGIN SIDE TABLE MANUSCRIPT \*\/[\s\S]*?\/\* END SIDE TABLE MANUSCRIPT \*\/\n$/,'')
  .replace("positionManuscript();if(reading&&reading.phase!=='walking'){if(!software||t-lastDraw>100){renderer.render(scene,camera);lastDraw=t;}return;}", 'positionManuscript();')
  .replace(/  \/\/ BEGIN INTERIOR MATERIAL SWATCHES[\s\S]*?  \/\/ END INTERIOR MATERIAL SWATCHES\n/,'')
  .replace(/\/\/ BEGIN INTERIOR SURFACE FINISH[\s\S]*? \/\/ END INTERIOR SURFACE FINISH\n/,'')
  .replace("roomFinish(rug,'rug-medallion');","roomFinish(rug,'woven',5,5);")
  .replace('tickRoomCamera(t,dt);positionManuscript();roomCat.animateCat','tickRoomCamera(t,dt);roomCat.animateCat');
 return intact.replace(/\.js\?v=[^'"\s]+/g,'.js').replace(/KEY=\/[^;]+;/g,m=>m.includes('3d-avatar')?"KEY='cello-town-3d-avatar-v1';":"KEY='cello-town-rpg-v1';");}
// Preserve the main parity fixture: allow only the exact tested experimental
// outdoor drawing revision and its accompanying module, not future drift.
const reviewedExperimentalHashes={
 // Next room opts in to exact 5 px solids; unconfigured outdoor routing stays identical.
 'rpg/navigation.js':'866e3f0001bbf7ca1e2b1bf85971e9e970e4ab5124f452079743dd259453628c',
 'rpg/art-slice.js':'7f1d6c0890bbf3af304d34a7e1f8eccc81f242d35869b1f79b02672069181296',
 'rpg/town-verge.js':'75f6e63e7ceee48cdf0214203005e3f9568f6927eb6b6c34eca62838e1777986',
 '3D/index.html':'a192f199f7fc36252dad80783d3b29c3bf260f9ac9b3d45fc74715d8259b5fff',
 '3D/window-landscape.js':'fa6ac99b13edca08a0ff6f8121e7a12f7b9eda27d3bfb877e345bf4d2bbe1a43',
 'rpg/garden.js':'76dd6cd336f756937afc76d96244f7aa7a53c6e55c8827e3397987b96ba56a74',
 'rpg/terrain-art.js':'cb888c07b122a91a6bbd969c0dfe159a5e13e21928d30bf6bb417c7033608716',
 '3D/state.js':'244819d909390bc33bf0f0c15b6356e0f8517612319af33210035e7618bcbf0b',
 '3D/room-polish.js':'1d1dbf246acda738cffe6ea9a916e3db910e9671d31fd81d54423d401d4c8714',
 '3D/app.js':'a11c77bac1351729bd436cc0f7c959cff22c92fd8d9bed6d682d97c970466a65',
 'rpg/ambience.js':'afbc6f8d4daed30ab700169e3aa1d5d753df589eb9feea81bea8c9cb6d2a0a61',
 'rpg/town-countryside.js':'6b5a173f032ed724067b1d65dd295f7ea02a5f1a59390afac0186af0154a3b88',
 'rpg/town-shore.js':'3f5ff1ffabea1acb2ac985d8bf36d11c9c1c71125a1dccbb6e8d3725f80952a2',
 'rpg/town-breeze.js':'5ee13d0757bf03906ace68a9398b1807cb38f3937b0073b3dc60eae6a5f69fe3',
 'rpg/style.css':'ba64ee132a71933d470ad80f58f3f3efda156dc2f1beb9c10367e14824177005',
 'rpg/app.js':'1bd6f9455ce4cbebb77d3fba9ddde435978c96b29d06240825ec2840de7225fc',
 'rpg/index.html':'846f8ab63a020aeb47984ee7ab78cc5446529d2fac1aa1505b608ac5edc0d91b',
 'rpg/town-depth.js':'3b082ca07119d517e0b747dd8ba8433c3aed0aa14bd18d07b2df6451c8efc7af',
 'rpg/music-room-art.js':'4ea5058b2437d11d22b2e444b8733210f029cb68b31f3e2d121ca92ecdb170eb',
 'rpg/town-webgl.js':'36838fa710eebe84bad8a3b8e35bf58b36fdb998d16fdf3e4212b8093a82507e',
 'rpg/town-orchard.js':'5de8e9e6658b5f345b83060222c214dd27f294eed90b8a0c6ec058bad346f868',
 'rpg/town-craft.js':'68d1f1cfc80eb714f275ab2236c4cc990271ea5b1d8e09caf258862b7fb033ab',
 'rpg/rain-system.js':'7c06e4903209151f74401f093f22bd7e830435d1c434e20fd23ed655e49e6e4a',
 'rpg/lounge-art.js':'0c9a0633f46f80e991a157ab36d8a677d04a13a2742d09fca16f6aadc195623f',
 'rpg/avatar.js':'8f831f25d96a68db6d9cd731c49039d6e0caea90f8e9c8e0852bb2054f26da51',
 'rpg/teacher.js':'fe836e8871369fe1795df386125f8fa296e7618de1064e7fb49a8d9e6db1fe37'
};
// Only the two explicit Next key prefixes and the three entry cache tokens
// are allowed to differ from the pinned Experimental snapshots.
function stripNextStorage(file,source){
 const tokens={'3D/index.html':['app.js?v=561-cat-motion-setting','app.js?v=20261129-072-experimental-cat-visits'],
  '3D/app.js':['state.js?v=next-storage-102-room','state.js?v=wardrobe-colors-041'],
  'rpg/index.html':['app.js?v=next-storage-102','app.js?v=20261129-095-experimental-central-table']};
 if(tokens[file])return source.replace(...tokens[file]);
 if(file==='3D/state.js'||file==='rpg/app.js'){
  const area=file==='3D/state.js'?'3d-avatar':'classic';
  return source.replace("KEY=/\\/next(?:\\/|$)/.test(globalThis.location?.pathname||'')?'cello-town-next-"+area+"-v1':","KEY=");
 }
 return source;
}
const sha256=text=>crypto.createHash('sha256').update(text).digest('hex');
test('experimental matches exact main snapshot except the scoped storage, manuscript and scoped visual updates',()=>{
 for(const [path,sha] of Object.entries(fixture.files)){
  if(Object.hasOwn(reviewedExperimentalHashes,path))continue;
  const text=fs.readFileSync(new URL('../../'+path,import.meta.url),'utf8');
  assert.equal(sha256(normalized(text)),sha,path+' matches '+fixture.main);
 }
 for(const [path,sha] of Object.entries(reviewedExperimentalHashes)){
  const text=fs.readFileSync(new URL('../../'+path,import.meta.url),'utf8');
  assert.equal(sha256(stripNextStorage(path,text)),sha,path+' matches reviewed experimental outdoor art');
 }
});
