import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRoomRayMirror} from '../room-polish.js';

test('support gating returns cleanly when GPU precision/storage are unavailable',()=>{
 assert.equal(createRoomRayMirror(null,[],null,{capabilities:{isWebGL2:false,maxTextureSize:4096}}),null);
 assert.equal(createRoomRayMirror(null,[],null,{capabilities:{isWebGL2:true,maxTextureSize:128}}),null);
});
test('full-length experiment traces real scene hits without re-rendering a second camera',()=>{
 const polish=fs.readFileSync(new URL('../room-polish.js',import.meta.url),'utf8').split('export function createRoomRayMirror')[1];
 assert.match(polish,/reflect\(incoming,n\)/);
 assert.match(polish,/if\(hit<=\.0002\|\|hit>=best\)/);
 assert.doesNotMatch(polish,/WebGLRenderTarget|\.render\(/);
 const app=fs.readFileSync(new URL('../app.js',import.meta.url),'utf8');
 assert.match(app,/if\(!software&&mirrorSetting!=='0'\)/);
 assert.match(app,/const mirrorRoom=.{1,140}\.test\(location\.pathname\)\|\|mirrorSetting==='1'/);
 assert.doesNotMatch(app,/__roomRayMirror|standForProbe/);
});

test('first visible room frame prepares the mirror once before any scene branch renders',()=>{
 const app=fs.readFileSync(new URL('../app.js',import.meta.url),'utf8');
 const frame=app.split('function frame(t){')[1].split('if(mirrorRoom&&!software)installRoomMaterialArt')[0];
 assert.match(frame,/if\(document.hidden\)return;\s+const prepareMirror=prepareRoomMirror;prepareRoomMirror=null;prepareMirror\?\.\(\);/);
 assert.ok(frame.indexOf('prepareMirror?.()')<frame.indexOf('renderer.render(scene,camera)'));
 const setup=app.split("if(!software&&mirrorSetting!=='0')prepareRoomMirror=()=>{")[1].split('// Let the ordinary room render first.')[0];
 assert.doesNotMatch(setup,/setTimeout|requestAnimationFrame/);
 assert.ok(setup.indexOf('if(shaderRejected)throw')<setup.indexOf('surface.visible=false'));
 assert.match(setup,/catch\{if\(reflected\)\{reflected.mesh.removeFromParent\(\);reflected.dispose\(\);\}surface.visible=true;/);
});
