import {patioPlayAt,tabletopPlayMs} from './target-patio-play.js?v=495-leaf-settle';
import {createPatioCat,patioCatTakeoffCel} from './target-patio-cat.js?v=536-patio-contact';
import {sceneGround} from './target-ground-choice.js?v=477-ground-base';
import {companionSegmentClear} from './target-companion-clearance.js?v=253-pet-visual-arc';
import {createCatExtendedRest} from './target-cat-rest-extended.js?v=459-cat-rest-preview';
import {createDoorWaitHint} from './target-door-wait-hint.js?v=524-door-layout';
import {bindRenderTrial,townRenderTrial} from './target-render-trial.js?v=485-static-gpu';
import {sampleExteriorExitClose,exteriorExitFoot,trailingCut,trailingMaterial} from './target-exterior-exit-close.js?v=409-outdoor-ring-close-pair';
import {paintManorFacade,warmSolidPortal,warmSolidSealedPortal,paintSealedSolidGarden,solidPortalReady,paintSolidPortal,solidGardenOffset} from './target-solid-portal-runtime.js?v=522-manor-stone';
import {coherentExteriorOakColumn,coherentExteriorOakPoint,coherentExteriorCaseCenter,coherentExteriorCrossClear,exteriorPressureContacts} from './target-coherent-portal-garden.js';
import {createDirectionalBlinkBank,createEastBlinkBank,createHeroBlink} from './target-hero-blink.js?v=374-bench-se-gaze';
import {createLapAffection,wholePairCatFacePixel} from './target-lap-affection.js?v=560-tap-lap';
import {catBrakePose,catBrakeMs} from './target-cat-brake.js?v=303-side-contact';
import {catWestGreetPose} from './target-cat-west-greet.js?v=302-shared-glance';
import {catEastLickCel,createCatEastLickRelease} from './target-cat-east-lick.js?v=301-chest-contact';
import {createCatPetResponse} from './target-cat-pet-response.js?v=278';
import {createCatRoamReturnTurn} from './target-cat-roam-turn.js?v=274';
import {createCatRecallPivot} from './target-cat-recall-pivot.js';
import {createHeroNotice,heroNoticeTarget} from './target-hero-notice.js?v=470-watch-cat';
import {createCatLoafIdle} from './target-cat-loaf-idle.js?v=450-outdoor-rest-timing';
import {visiblyPaintedCatColor} from './target-room-moving-cat-touch.js?v=438-visible-indoor-ear';
import {paintedStandingAlert,paintedStandingStretch,outdoorAlertOutsideStandingTouch} from './target-cat-stretch-hit.js?v=444-outdoor-cat-ear';
import {catStretchTiming,createCatStretchIdle,createCatStandChoice,createCatStretchReturn,createCatAlertReturn,manualCatStretchPose,readableStandingStretch} from './target-cat-stretch-idle.js?v=265-visible-stretch';
import {createCatGroomIdle,createCatFaceWashCadence} from './target-cat-groom-idle.js?v=436-wash-paw-release';
import {paintParkedCase,previewCarryMode,seCarry} from './target-hero-carry.js';
import {createHeroStrapIdle} from './target-hero-idle-action.js?v=250-neutral-tap';
import {catBackPetPose,paintStrokeHand} from './target-hero-pet-stroke.js?v=347-early-release';
import {createHeroPetContact,heroPetRoute} from './target-hero-pet-contact.js?v=504-crouch-hold';
import {registeredHeroPose,heroRunLanding,heroRunLandingHold} from './target-hero-pose-registration.js?v=355-door-contact-woodland';
import {createTouchRoute,touchLocomotionSpeed} from './target-touch-route.js?v=494-fold-guard';
import {makeTownFps} from './target-fps.js?v=454-render-epoch';
import {advanceAuthoredStride,frameFromStride,heroSupportOffset,catSupportOffset,outdoorActorScale,stableWalkHeading,settleAuthoredSupport,advanceHeroLocomotion} from './target-authored-walk.js?v=212-registered-stride';
import {humanWalkSample,humanPoseBlend,consumeWalkRoute,makeHumanWalkPainter,outdoorStepDistance} from './target-human-walk.js?v=259-lazy-walk';
import {heroIdle,catIdle,heroSteps,catSteps,catStretch} from './target-direction-assets.js?v=079';
import {headingFor,stretchFrame,walkingFrame,walkingGait} from './target-directions.js?v=086';
import {createCompanion} from './target-companion.js?v=555-room-recall-space';
import {createActorIdle,createCatLap,catLapLoafCel,makeActorIdlePainter,neutralIdle} from './target-actor-idle.js?v=357-lap-land-load';
import {createTargetRoom} from "./target-room.js?v=555-room-recall-space";
import {canFinishAutonomousPondWatch,createCatPondWatch,inPondWatchArea,pondCatHitDiameter,pondCatOpaqueTouch} from './target-cat-pond-watch.js?v=539-visible-pond-watch';
import {createPondFish} from './target-pond-fish.js?v=362-visible-center';
import {makeFishDisplacement} from './target-fish-displacement.js';
import {makeFishSurfaceWake} from './target-fish-surface-wake.js?v=556-bank-fade';
import {createPondWaves,pondWaveBounds} from './target-pond-waves.js?v=099';
import {makeClearPondPlate} from './target-pond-clarity.js?v=100';
import {pondFishArt} from './target-pond-fish-art.js?v=088';
import {createSurfaceLife} from './target-surface-life.js?v=094';
import {createPondPixelLayer} from './target-pond-layer.js?v=099';
import {makeAfternoonAir,airBounds} from './target-afternoon-air.js?v=088';
import {bindPatioArtwork,createPatioSeat,generatedPatioParts,nearestPatioSeat,patioAt,previewPatioLayout} from './target-patio.js?v=536-patio-contact';
import {createTargetNavigation, inPond, objectAt, targetObjects, targetSize} from './target-ground.js?v=536-patio-contact';
import {canRiseWhileLapSettles} from './target-cat-lap-whole.js?v=435-lap-grounded-rise';
import {townBench,benchApproach,benchFeet,benchLapSupport,benchSitDuration,benchSitProgressMs,benchPose,benchTapHit,benchLapCatPixel,benchTurnHeadings,benchTurnStepMs} from './target-bench.js?v=309-thigh-contact';
import {makeTreeWind,crownPatch,shadePatch,treeBreeze} from './target-tree-wind.js?v=100';
import {makeRoadDapple,roadDappleBounds} from './target-road-dapple.js?v=100';
import {makeAuthoredHosta,hostaBounds} from './target-authored-hosta.js?v=101';
import {makeRightTreeWind,rightCrownPatch,rightShadePatch} from './target-right-tree-wind.js?v=100';
import {createPlantLayer} from './target-plant-layer.js?v=100';
import {heroSeating} from './target-bench-art.js?v=080';
import {cottageStep,cottageNear,cottageDoorHit,solidFrontDoorTouchHit,createCottageDoor,createCottageDoorArt} from './target-cottage-door.js?v=460-front-door-touch';
import {exteriorEntryCel,exteriorEntryGrip} from './target-exterior-entry-reach.js?v=353-nw-two-palms';
import {behindOutdoorSilhouette,outdoorActorOutsidePath,outsideWithDoorway} from './target-outdoor-actor-occlusion.js';
import {cottageEntryStance,cottageEntryHeading,cottageDoorWatchHeading,cottageEntryHeadingFor,cottagePass,cottagePassOpen,cottageEntryGap,cottageEntryCrossClear,cottageEntryCamera,sampleCottageEntry,unprojectCottageEntry} from './target-cottage-entry-action.js?v=460-front-door-touch';
const {width:W,height:H}=targetSize,canvas=document.querySelector('canvas'),cx=canvas.getContext('2d',{alpha:false}),status=document.querySelector('#status');
const canonicalStartup=!!document.querySelector('#town-startup'),legacyPreview=!canonicalStartup;
if(canonicalStartup)bindRenderTrial();
const fpsStatus=document.querySelector('#town-fps'),catCallButton=document.querySelector('#town-cat-call');
const fps=makeTownFps({onSample(value){
 if(!fpsStatus)return;
 const rounded=n=>Math.round(n);
 fpsStatus.textContent='重繪 '+rounded(value.canvas)+'/s · 回呼 '+rounded(value.fps)+'/s · P95 '+rounded(value.slowMs)+' ms';
 fpsStatus.title='重繪：畫布每秒實際重畫；回呼：瀏覽器每秒請遊戲更新；P95：95% 回呼間隔不超過此值。不是螢幕呈現 FPS。行走姿勢：'+(value.steps===null?'未量測':rounded(value.steps)+' 格/秒');
}});
let fpsRenderEpoch=null;
if(fpsStatus)townRenderTrial.observe(({generation,active})=>{
 const epoch=generation+':'+active;
 if(epoch===fpsRenderEpoch)return;
 fpsRenderEpoch=epoch;
 fps.reset();
 if(!document.hidden)fpsStatus.textContent=document.getElementById('town-render-dialog')?.open?'繪圖量測暫停（選單開啟）':'繪圖量測中…';
});
const rendererMeterDialog=document.querySelector('#town-render-dialog');
let fpsDialogPaused=false,fpsOutdoorWalking=false,fpsLocation=null;
function sampleFps(t,drew,pose,where,walking=false){
 if(!fpsStatus||document.hidden)return;
 const paused=!!rendererMeterDialog?.open;
 if(paused!==fpsDialogPaused){
  fpsDialogPaused=paused;
  fps.reset();
  fpsStatus.textContent=paused?'繪圖量測暫停（選單開啟）':'繪圖量測中…';
 }
 if(where!==fpsLocation){
  fpsLocation=where;fpsOutdoorWalking=where==='outdoor'&&walking;
  if(!paused){fps.reset();fpsStatus.textContent='繪圖量測中…';}
 }
 if(where==='outdoor'&&walking!==fpsOutdoorWalking){
  fpsOutdoorWalking=walking;
  if(!paused){
   fps.reset();
   fpsStatus.textContent=walking?'繪圖量測中（行走）…':'繪圖量測中（停步）…';
  }
 }
 if(!paused)fps.mark(t,drew,pose,where,fpsRenderEpoch);
}
if(fpsStatus)document.addEventListener('visibilitychange',()=>{
 fps.reset();fpsStatus.textContent=document.hidden?'繪圖量測暫停（頁面不在前景）':rendererMeterDialog?.open?'繪圖量測暫停（選單開啟）':'繪圖量測中…';
});
const startupStage=detail=>{
 if(canonicalStartup)document.dispatchEvent(new CustomEvent('town-startup:stage',{detail}));
};
let startupFinished=false;
const imageStartup=detail=>{
 if(canonicalStartup&&!startupFinished)document.dispatchEvent(new CustomEvent('town-startup:image',{detail}));
};
startupStage('engine');
const initial={x:643,y:569},catHome={x:737,y:555};
const image=async src=>{
 const tracked=canonicalStartup&&!startupFinished;
 if(tracked)imageStartup('start');
 try{const i=new Image();i.src=src;await i.decode();if(tracked)imageStartup('complete');return i;}
 catch(error){if(tracked)imageStartup('error');throw error;}
};
// One published copy of the exact reference, shared by the still and motion previews.
const loadReference=()=>fetch('visual-target.html?v=076').then(r=>{if(!r.ok)throw Error('參考圖無法載入');return r.text();}).then(html=>{
const reference=html.match(/id="target"[^>]*src="(data:image\/png;base64,[^"]+)"/)?.[1];
if(!reference)throw Error('找不到原圖');
return image(reference);
});
const wantsBatch=document.body.dataset.townArt==='batch-01';
const referenceJob=legacyPreview||!wantsBatch?loadReference().then(value=>{startupStage('reference');return value;}):null;
const actorStart=referenceJob??Promise.resolve();
const previewQuery=new URLSearchParams(location.search);
const requestedVariant=previewQuery.get('plant'),showWoodland=previewQuery.get('woods')!=='off',useSun=previewQuery.get('sun')!=='off';
const variant=['still','low'].includes(requestedVariant)?requestedVariant:'ref-pass';
const batchJob=wantsBatch?import('./target-batch-01.js?v=538-rooted-leaf').then(m=>m.loadArtBatch(image,variant,showWoodland,referenceJob?undefined:()=>startupStage('reference'),{sun:useSun})).catch(e=>{
 // The canonical game must not report successful preparation then flash
 // the diagnostic renderer. Keep that fallback for older preview pages.
 if(canonicalStartup)throw e;
 console.warn('First art batch unavailable',e);
 document.querySelector('#version').prepend('新素材未能載入，目前顯示原版 · ');
 return null;
}):Promise.resolve(null);
// On a legacy preview, let the first reference decode before the
// authored atlases; the canonical scene does not wait on the old plate.
async function prepareAtlas(asset){
 const sheet=await image(asset.source);return asset.frames.map(frame=>({...frame,sheet}));
}
const chairTurnJob=wantsBatch?import('./target-authored-patio-east-turn.js?v=290-east-chair-art')
 .then(m=>prepareAtlas(m.heroPatioEastTurn)).catch(()=>null):Promise.resolve(null);
let eastChairCels=null;chairTurnJob.then(cels=>{eastChairCels=cels;});
const quietFaceMasks=new WeakMap();
function attachQuietFaceMasks(poses,set){
 for(const a of set?.frames??[]){
  const pose=poses[a.i];
  if(!pose||pose.foot!==a.foot||!pose.rect.every((v,i)=>v===a.rect[i]))continue;
  try{
   const mask=atob(a.mask);
   if(mask.length===Math.ceil(pose.rect[2]*pose.rect[3]/8))quietFaceMasks.set(pose,mask);
  }catch{} // A missing/unsupported mask keeps the original alpha probe.
 }
}
const loadAuthored=()=>import('./target-authored-actor-assets.js?v=448-northwest-flower').then(async m=>{
 const poses=await Promise.all([prepareAtlas(m.heroAuthored),prepareAtlas(m.catAuthored)]);
 attachQuietFaceMasks(poses[0],m.quietFaceAlpha?.hero);attachQuietFaceMasks(poses[1],m.quietFaceAlpha?.cat);
 return poses;
}).catch(e=>{
 console.warn('Authored actors unavailable; using the previous sprites',e);return [null,null];
});
const authoredJob=wantsBatch?actorStart.then(loadAuthored,()=>[null,null]):Promise.resolve([null,null]);
const loadRun=()=>import('./target-authored-hero-run.js?v=448-northwest-flower').then(m=>prepareAtlas(m.heroRunAuthored)).catch(()=>{
 console.warn('Run sprites unavailable; walking remains available');
 return null;
});
const runJob=wantsBatch?actorStart.then(loadRun,()=>null):Promise.resolve(null);
const carryMode=previewCarryMode(location.search);
const earlyCottageSeal=wantsBatch&&carryMode==='attached'?warmSolidSealedPortal():null;
const carryPreview={body:{},parked:null};
const heroStrapAtlases={};
const outdoorCaseAnchor={x:670,y:596,scale:1};
let strapJob=null;
function warmHeroStrap(){
 if(!strapJob){
  strapJob=import('./target-authored-hero-strap.js?v=273-se-strap-pull')
   .then(async m=>{
    await Promise.all(Object.entries(m.heroStrapByFacing).map(async ([heading,asset])=>{
     const frames=await prepareAtlas(asset);if(frames.length===seCarry.frameCount)heroStrapAtlases[heading]=frames;
    }));
    if(carryMode!=='attached'){
     const demo=await import('./target-hero-carry-preview-art.js?v=273-se-strap-pull');
     await Promise.all(Object.entries(demo.heroCleanBodyByFacing).map(async ([heading,asset])=>{carryPreview.body[heading]=await prepareAtlas(asset);}));
     if(carryMode==='parked')carryPreview.parked=(await prepareAtlas(demo.heroCaseDetachedSE))[0];
    }
   })
   .catch(()=>{});
 }
}
let heroPetAtlas=null,heroPetJob=null,heroPetStrokeAtlas=null,heroPetStrokeJob=null,heroNoticeAtlas=null,heroNoticeJob=null;
let heroNoticeNWAtlas=null,heroNoticeNWJob=null,heroNoticeEAtlas=null,heroNoticeEJob=null;
let seStrapBlink=-1,seStrapBlinkJob=null,seStrapBlinkAtlas=null;
const seStrapBlinkBank={
 warm(){return seStrapBlinkJob??=import('./target-hero-se-strap-blink-art.js').then(m=>prepareAtlas(m.heroSEStrapBlink))
  .then(frames=>{if(frames.length===12)seStrapBlinkAtlas=frames;}).catch(()=>null);},
 pose(body,heading,phase){return heading===1&&body?.action==='strap'&&Number.isInteger(body.frame)&&phase>=0?
  seStrapBlinkAtlas?.[body.frame*2+phase]:null;},
};
let seGazeBlink=-1,seGazeBlinkJob=null,seGazeBlinkAtlas=null;
function warmSEGazeBlink(){
 return seGazeBlinkJob??=import('./target-hero-se-gaze-blink-art.js').then(m=>prepareAtlas(m.heroSEGazeBlink))
  .then(frames=>{if(frames.length===44)seGazeBlinkAtlas=frames;}).catch(()=>null);
}
let eastGazeBlink=-1,eastGazeBlinkJob=null,eastGazeBlinkAtlas=null;
function warmEastGazeBlink(){
 return eastGazeBlinkJob??=import('./target-hero-east-gaze-blink-art.js').then(m=>prepareAtlas(m.heroEastGazeBlink))
  .then(frames=>eastGazeBlinkAtlas=frames).catch(()=>null);
}
function warmHeroNoticeE(){
 if(!heroNoticeEJob)heroNoticeEJob=import('./target-authored-hero-notice-e.js?v=297-rooted-profile')
  .then(m=>prepareAtlas(m.heroNoticeE)).then(frames=>{if(frames.length===11)heroNoticeEAtlas=frames;}).catch(()=>{});
}
function warmHeroNoticeNW(){
 if(!heroNoticeNWJob)heroNoticeNWJob=import('./target-authored-hero-notice-nw.js?v=271-expressive-bow')
  .then(m=>prepareAtlas(m.heroNoticeNW)).then(frames=>{if(frames.length===11)heroNoticeNWAtlas=frames;}).catch(()=>{});
}
function warmHeroNotice(){
 if(!heroNoticeJob)heroNoticeJob=import('./target-authored-hero-notice.js?v=271-expressive-bow')
  .then(m=>prepareAtlas(m.heroNoticeAsset)).then(frames=>{if(frames.length===22)heroNoticeAtlas=frames;}).catch(()=>{});
}
function warmHeroPet(){
 if(!heroPetStrokeJob)heroPetStrokeJob=import('./target-authored-hero-pet-stroke.js?v=280')
  .then(m=>prepareAtlas(m.heroPetStroke)).then(frames=>{if(frames.length===10)heroPetStrokeAtlas=frames;}).catch(()=>{});
 if(!heroPetJob)heroPetJob=import('./target-authored-hero-pet.js?v=217')
  .then(m=>prepareAtlas(m.heroPetAuthored)).then(frames=>{if(frames.length===6)heroPetAtlas=frames;}).catch(()=>{});
}
function importLegacyBitmaps(){
 return Promise.all([
  import('./target-pond-stones-art.js?v=094'),
  import('./target-patio-art.js?v=096'),
  import('./target-motion-assets.js?v=077'),
 ]);
}
// Explicit legacy previews know immediately that they need these modules.
// Keep that transfer parallel without putting the modules on native boot.
// The native batch supplies its own scene and hinged leaf. Fetch the
// legacy reference only for a legacy renderer or an absent approved leaf.
const bootFishImage=image(pondFishArt);
// Attach a handler now, preserving the later required-image rejection.
void bootFishImage.catch(()=>{});
const [legacyOriginal,batch,prefetchedLegacyBitmaps]=await Promise.all([
 referenceJob,batchJob,
 legacyPreview?importLegacyBitmaps():null
]);
const original=legacyOriginal??(batch?.doorAjar?null:await loadReference());
startupStage('reference');
if(batch){
 const artCurrent=document.querySelector('#art-current');
 if(artCurrent)artCurrent.textContent=({still:'Ref pass 原稿',low:'低矮版','ref-pass':'Ref pass 分葉'})[variant];
 const farToggle=document.querySelector('#far-toggle');
 if(farToggle){
  const params=new URLSearchParams(location.search);params.delete('v');
  if(showWoodland)params.set('woods','off');else params.delete('woods');
  farToggle.href=params.size?'?'+params.toString():'visual-batch-01.html';
  farToggle.textContent=showWoodland?'關閉遠樹':'開啟遠樹';
 }
}
const excludedBatchFootprints=batch?new Set([...(!batch.hasFurniture?['patio-chair-west','patio-table','patio-chair-east']:[])]):undefined;
const activePatio=batch?previewPatioLayout.objects:undefined;
const nav=createTargetNavigation(13,excludedBatchFootprints,activePatio);
const buffer=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
const batchPlant=batch?.makePlant(buffer,hostaBounds),batchFurniture=batch?.makeFurniture(buffer),batchOak=batch?.makeOak(buffer),batchPondPlants=batch?.makePondPlants(buffer),batchPlate=batch?.makePlate(buffer),batchOutdoors=batch?.makeOutdoorPlants(buffer);
// The canonical batch already supplies its own ground, plants and pond.
// Only prepare the older compositing buffers on pages that can show them.
const wantsLegacy=!batch||legacyPreview;
async function loadLegacyBitmaps(){
 const [stone,patio,patch]=prefetchedLegacyBitmaps??await importLegacyBitmaps();
 return Promise.all([stone.pondStoneArt,patio.patioArt,patch.patch].map(image));
}
const [fishImage,doorImage,legacyBitmaps]=await Promise.all([
 bootFishImage,wantsLegacy?import('./target-cottage-retouch-art.js?v=091').then(m=>image(m.cottageRetouchArtSrc)):null,wantsLegacy?loadLegacyBitmaps():null
]);
const wakeMode=previewQuery.get('fishwake');
const fish=createPondFish(fishImage,buffer,{surface:!!batch,contactMark:!batch||wakeMode==='legacy'});
const patioCat=createPatioCat();
let patioLeaf=null,patioLeafFrame=null,patioPawContact=false,patioAfterLap=null,patioCatFrame=null,patioCatApproachFailed=false,patioCatRoute=null,patioCatTapCancel=false;
const patioCatTrial=new URLSearchParams(location.search).get('patioCat')!=='0';
if(patioCatTrial&&batch)import('./target-patio-leaf-art.js?v=484-tiny-leaf')
 .then(m=>image(m.patioLeafSource)).then(src=>{
  // Preserve the original leaf silhouette. Bake a lighter canopy-facing
  // tone once so the few pixels stay legible against the dark wood grain.
  const visible=buffer(src.width,src.height),tone=visible.getContext('2d');
  tone.filter='brightness(1.30) saturate(1.18)';tone.drawImage(src,0,0);patioLeaf=visible;
 }).catch(()=>{});
const patioLeafBoard=new Path2D();
patioLeafBoard.moveTo(575,342);patioLeafBoard.lineTo(609,315);
patioLeafBoard.lineTo(764,331);patioLeafBoard.lineTo(734,357);patioLeafBoard.closePath();
const patioLeafShadow=new Path2D();
patioLeafShadow.ellipse(0,0,1,1,0,0,Math.PI*2);
function paintPatioLeaf(){
   if(!patioLeafFrame||!patioLeaf||patioLeafFrame.alpha<=0)return;
   const {x,y,lift,angle,alpha}=patioLeafFrame;
   cx.save();cx.clip(patioLeafBoard);
   const contact=Math.max(0,1-lift/15);
   // The shadow separates down-right as the leaf rises, but remains on
   // the tabletop plane. The registered board clips it at the rim.
   cx.globalAlpha=alpha*(.09+.22*contact);cx.fillStyle='#302416';
   cx.translate(x+lift*.32,y+.8+lift*.17);cx.scale(6+lift*.20,1.7+lift*.12);
   cx.fill(patioLeafShadow);cx.restore();
   cx.save();cx.globalAlpha=alpha;cx.translate(x,y-lift);cx.rotate(angle);
   cx.drawImage(patioLeaf,-15,-13,30,26);cx.restore();
}
function patioCatTargets(seat,now){
 if(!patioCatTrial||!seat||!batchFurniture||!catAuthored||!benchCoilEast||!benchDismountWest)return [];
 const unused=previewPatioLayout.objects.find(o=>o.kind==='patio-chair'&&o.id!==seat.id);
 const table=previewPatioLayout.objects.find(o=>o.kind==='patio-table');
 const options=[];
 const occupied=previewPatioLayout.objects.find(o=>o.id===seat.id);
 // Lap: keep the fully seated figure at its own root. The cat
 // lands slightly forward on the thighs and never changes hero scale.
 if(loafArt&&occupied){
  const towards=seat.heading===2?1:-1;
  options.push({kind:'lap',pose:'rest',heading:1,surfaceId:occupied.id,
   launch:occupied.catLaunch,land:{x:seat.x+towards*9,y:seat.y-19},
   drawDepth:seat.depth+.5,rank:-1});
 }
 // North-side launches keep the arc above, not through, the legs/front
 // fascia. These roots are registered to the current preview arrangement.
 if(unused&&loafArt){
  options.push({kind:'bench',pose:'rest',heading:1,launch:unused.catLaunch,land:unused.catPerch,surfaceId:unused.id,drawDepth:unused.depth+.1,rank:0});
 }
 if(table&&catGroomAssets?.poses.length&&catGroomAssets.activeMs>=15000&&faceWashCadence.ready(now))
  options.push({kind:'table',pose:'groom',heading:1,launch:{x:587,y:365},land:{x:631,y:348},surfaceId:table.id,durationMs:catGroomAssets.duration,drawDepth:Math.max(...previewPatioLayout.objects.map(o=>o.depth))+.1,rank:1});
 // Walk around the foot of the actual manor bench before hopping up
 // from its open left end. The distant perch never teleports with the player.
 if(loafArt)options.push({kind:'long-bench',pose:'rest',heading:1,
  launch:{x:1390,y:460},land:{x:1444,y:422},surfaceId:townBench.id,
  drawDepth:townBench.depth+.1,rank:3,approachMs:16000});
 if(table&&outdoorRestArt?.length&&patioLeaf)
  options.push({kind:'table-play',pose:'play',heading:1,launch:{x:587,y:365},
   land:{x:631,y:348},surfaceId:table.id,drawDepth:Math.max(...previewPatioLayout.objects.map(o=>o.depth))+.1,rank:-.5});
 return options;
}
const patioSeat=createPatioSeat({eastAnticipation:()=>!!eastChairCels});let activeChairAnticipation=null;
const door=createCottageDoor(),doorArt=createCottageDoorArt(original,buffer,null,doorImage,batch?.doorAjar);
let lastDoor=0,pondWind=0;
function prepareLegacy([stoneImage,patioImage,cleanPatch]){
 const hosta=makeAuthoredHosta(original,buffer);hosta.advance(0);
 const shorePlate=makeClearPondPlate(original,stoneImage,buffer);
 const lilies=createSurfaceLife(original,buffer),pondPixels=createPondPixelLayer(shorePlate,original,buffer);
 const pondWaves=createPondWaves(),patio=bindPatioArtwork(patioImage,{artParts:generatedPatioParts});
 const furnished=buffer(W,H),furniture=furnished.getContext('2d',{alpha:false});
 furniture.drawImage(shorePlate,0,0);patio.paint(furniture);
 const roadRest=makeRoadDapple(furnished,buffer);roadRest.render(0,null);
 cx.drawImage(furnished,0,0);roadRest.paint(cx);hosta.advance(0);hosta.paint(cx);
 fish.reset();fish.paint(cx);lilies.paint(cx);doorArt.paint(cx,0);
 const backdrop=buffer(W,H),bg=backdrop.getContext('2d',{alpha:false});
 bg.drawImage(shorePlate,0,0);
 // The old preview uses the reference with the actor area inpainted.
 const patch=[562,403,223,181];bg.drawImage(cleanPatch,patch[0],patch[1]);patio.paint(bg);
 const roadWalk=makeRoadDapple(backdrop,buffer);roadWalk.render(0,null);
 return {hosta,lilies,pondWaves,pondPixels,patio,furnished,roadRest,backdrop,roadWalk};
}
const {hosta,lilies,pondWaves,pondPixels,patio,furnished,roadRest,backdrop,roadWalk}=
 wantsLegacy?prepareLegacy(legacyBitmaps):{};
const [heroPoses,petPoses,heroMotion,petMotion,petStretch,seatFrames,[heroAuthored,catAuthored],heroRunAuthored]=await Promise.all(
 [...[heroIdle,catIdle,heroSteps,catSteps,catStretch,heroSeating].map(prepareAtlas),batch?authoredJob:Promise.resolve([null,null]),batch?runJob:Promise.resolve(null)]
);
startupStage('assets');
const paintHumanStride=makeHumanWalkPainter(buffer);
const hero={idle:heroPoses,steps:heroMotion,stride:23,authored:heroAuthored};
const canRun=heroAuthored?.length===72&&heroRunAuthored?.length===72;
const pet={idle:petPoses,steps:petMotion,stride:15,authored:catAuthored};
const faceWashCadence=createCatFaceWashCadence();
const catGroomIdle=createCatGroomIdle(undefined,faceWashCadence);
const catStretchReturn=createCatStretchReturn();
const catStretchIdle=createCatStretchIdle();
const catAlertIdle=createCatStretchIdle(1280,24000),catAlertReturn=createCatAlertReturn();
let benchCoilEast=null;
if(batch&&catAuthored)import('./target-cat-bench-coil-art.js?v=292-native-east').then(async ({catBenchCoilEast})=>{
 benchCoilEast=await prepareAtlas(catBenchCoilEast);
}).catch(()=>{});
let wholeLapArt=null,lapAffectionArt=null,lapAffectionFrame=null,lapActingBlink=-1,lapActingBlinkAtlas=null,lapActingBlinkJob=null,lapRedrawIntrinsicEyes=false,lapPairedFace=null;
function warmLapActingBlink(){
 return lapActingBlinkJob??=import('./target-lap-affection-blink-art.js').then(m=>prepareAtlas(m.lapAffectionBlink))
  .then(frames=>lapActingBlinkAtlas=new Map(frames.map(frame=>[frame.key,frame]))).catch(()=>null);
}
const lapAffection=createLapAffection();
if(batch&&catAuthored)import('./target-lap-affection-whole-redraw-art.js?v=358-registered-pair').then(async ({wholeLapRedrawAsset})=>{
 const frames=await prepareAtlas(wholeLapRedrawAsset);
 if(frames.length!==16)throw Error('Incomplete whole lap redraw');
 lapAffectionArt=frames;
 lapRedrawIntrinsicEyes=true;
}).catch(()=>import('./target-lap-affection-art.js?v=311-complete-acting').then(async ({lapAffectionAsset})=>{
 lapAffectionArt=await prepareAtlas(lapAffectionAsset);
}).catch(()=>{}));
if(batch&&catAuthored&&!matchMedia("(prefers-reduced-motion: reduce)").matches)import('./target-cat-lap-whole-art.js?v=357-lap-west-touch').then(async ({catWholeLap})=>{
 wholeLapArt=await prepareAtlas(catWholeLap);
}).catch(()=>{});
let benchDismountWest=null;
if(batch&&catAuthored)import('./target-cat-bench-dismount-art.js?v=293-native-west').then(async ({catBenchDismountWest})=>{
 benchDismountWest=await prepareAtlas(catBenchDismountWest);
}).catch(()=>{});
const catStandChoice=createCatStandChoice();
const catPondWatch=createCatPondWatch();let catWatchingPond=null;
const useExtendedRest=new URLSearchParams(location.search).get('catRest')==='extended';
const eastLickRelease=createCatEastLickRelease();
let catLoafIdle=createCatLoafIdle(),pendingExtendedRestArt=null;
let eastCatLickPoses=null,westCatGreetPoses=null,westCatGreetJob=null;
function warmWestCatGreet(){
 if(!westCatGreetJob)westCatGreetJob=import('./target-cat-west-greet-art.js?v=302-shared-glance').then(async ({catWestGreet})=>{
  westCatGreetPoses=await prepareAtlas(catWestGreet);
 }).catch(()=>{});
}
if(batch)import('./target-cat-east-chest-lick-art.js?v=301-chest-contact').then(async ({catEastLick})=>{
 eastCatLickPoses=await prepareAtlas(catEastLick);
}).catch(()=>{});
let standingStretch=null,standingAlert=null,loafArt=null,outdoorRestArt=null;
let catGroomAssets=null;
const primeGroom=()=>import('./target-authored-cat-groom.js?v=209-fur-join')
 .then(async m=>{catGroomAssets={poses:await prepareAtlas(m.catFaceGroom),frame:m.catFaceGroomFrame,duration:m.catFaceGroomDuration,activeMs:m.catFaceGroomActiveMs};})
 .catch(()=>{/* Keep the previous idle sprites if optional art fails to load. */});
// Give usable controls a head start, but don't let a busy Canvas idle queue
// postpone the optional atlas past the cat's natural settling period.
if(batch&&catAuthored)requestAnimationFrame(()=>setTimeout(()=>{
 primeGroom();
 const loadOriginalRestArt=()=>import('./target-authored-cat-outdoor-forepaws.js?v=449-full-cat-rest')
  .then(async m=>{outdoorRestArt=await prepareAtlas(m.catOutdoorForepawsAsset);})
  .catch(()=>{/* The original native loaf remains the last fallback. */});
 if(useExtendedRest)import('./target-cat-rest-extended-art.js?v=459-cat-rest-preview')
  .then(async m=>{pendingExtendedRestArt=await prepareAtlas(m.catExtendedRestAsset);})
  .catch(loadOriginalRestArt);
 else loadOriginalRestArt();
 import('./target-authored-cat-stretch.js').then(async ({catStandingStretch})=>{
  standingStretch={poses:await prepareAtlas(catStandingStretch),timing:catStretchTiming(catStandingStretch.frames)};
 }).catch(()=>{/* The optional idle must never stop gameplay. */});
 import('./target-authored-cat-alert.js').then(async ({catAlert})=>{
  standingAlert={poses:await prepareAtlas(catAlert),timing:catStretchTiming(catAlert.frames)};
 }).catch(()=>{/* Existing standing actions remain available. */});
 import('./target-authored-cat-loaf.js?v=299-head-doze').then(async ({catLoafAsset})=>{
  loafArt=await prepareAtlas(catLoafAsset);
 }).catch(()=>{/* The scene can still play every other idle without it. */});
},450));
const touchRoute=createTouchRoute();
const heroPet=createHeroPetContact(),catPetResponse=createCatPetResponse();
let heroPetRouteActive=false,heroPetPose=null,petLead=null,autoPetStudy=0,autoPetTurn=null;
let companion,player,path=[],last,wake=false,catHeading=1,lastCat,stretch=null,bench=null,catArrival=0;
let authoredHeroStride=null,authoredCatStride=null,heroDrawSupport=null,catDrawSupport=null,heroLanding=null,catBrake=null;
const heroNotice=createHeroNotice({lookHold:2650}),catRecallPivot=createCatRecallPivot(),catRoamReturn=createCatRoamReturnTurn();
let lastPaintedGroundStretch=null,lastPaintedGroundAlert=null,lastPaintedWalkingCat=null,paintedCatTouch=null;
let quietHeroStamp=null,quietCatStamp=null;
let stretchReadKey='',stretchReadValue=true;
const heroStrapIdle=createHeroStrapIdle({supportsHeading:heading=>!!heroStrapAtlases[heading]});let heroStrapReleasing=false,heroStrapNeutral=false;
const heroIdleMotion=createActorIdle('hero',0x53da11),catIdleMotion=createActorIdle('cat',0xc4a628,{ambientLoaf:!(batch&&catAuthored),ambientWash:!catAuthored});
const catLap=createCatLap({navigation:nav}),paintIdle=makeActorIdlePainter(buffer);
const lapLaunch={x:benchApproach.x-48,y:benchApproach.y+1};
let roomEpoch=0,roomIntent=null,doorFacing=null;
const usePresentedCottageEntry=!!batch;
const arrivalClosePreview=true;
let exitSettledUntil=0,exitSettlementDrawn=true,exitClose=null,exitCloseFrame=null;
let exteriorExitArt=null,exteriorExitArtJob=null;
function warmExteriorExitClose(){
 if(!exteriorExitArtJob&&usePresentedCottageEntry&&carryMode==='attached'){
  exteriorExitArtJob=import('./target-exterior-trailing-close-art.js?v=409-outdoor-ring-close-pair')
    .then(async ({heroExteriorTrailingClose,heroExteriorTrailingCloseTiming:timing})=>{
     if(!timing||timing.root?.[0]!==exteriorExitFoot.settled||timing.root?.[1]!==exteriorExitFoot.y||
       timing.cut!==trailingCut||timing.material?.join(',')!==trailingMaterial.join(',')||
       heroExteriorTrailingClose?.frames?.length!==14)return;
     const complete=heroExteriorTrailingClose.frames;
     if(!complete.every((p,i)=>p?.rect&&Number.isFinite(p.foot)&&
       (i>8||p.stage==='pull'&&p.palm?.length===2&&p.palm.every(Number.isFinite)&&Math.abs(p.progress-i/8)<1e-9)))return;
     exteriorExitArt=await prepareAtlas(heroExteriorTrailingClose);
    }).catch(()=>{});
 }
}
let exteriorCoherent=false,exteriorSolid=false,solidVisit=false,entryCohortWait=null;
const doorWaitHint=createDoorWaitHint(document.getElementById('town-door-wait'));
const coherentPorch={point:coherentExteriorOakPoint,column:coherentExteriorOakColumn};
let entryAction=null,entryView=null,entryRewind=null,entryReturn=null,entryCamera=null,entrySurface=null,entryArt=null,entryArtJob=null,entryDoorCel=-1;
function warmCottageEntry(){
 warmExteriorExitClose();
 const portal=solidVisit?warmSolidPortal():null;
 const pressure=room.preparePressureDoor();
 if(!usePresentedCottageEntry||!heroAuthored||entryArt||entryArtJob)return Promise.all([portal,pressure,entryArtJob]);

 entryArtJob=import('./target-exterior-entry-art.js?v=357-nw-soft-press').then(async ({heroExteriorEntry})=>{
  entryArt=await prepareAtlas(heroExteriorEntry);
 }).catch(()=>{}).finally(()=>{entryArtJob=null;});
 return Promise.all([portal,pressure,entryArtJob]);
}
function cancelRoom(){
 doorWaitHint.hide();
 const now=performance.now();
 entryCohortWait=null;
 if(entryAction&&entryView){
  if(player.y<cottagePass.stepY-.01)entryReturn={at:now,y:player.y,x:player.x,door:entryView.door,wide:entryAction.wide,from:entryView.fraction};
  if(entryView.camera.progress>0)entryRewind={at:now,progress:entryView.camera.progress};
  door.closeFrom(entryView.door,now);
 }else if(!entryReturn)door.leave(now,still.matches);
 entryAction=entryView=null;doorFacing=null;roomIntent=null;roomEpoch++;
}
function composeEntryCamera(camera){
 if(!camera||camera.zoom===1)return;
 entrySurface??=buffer(W,H);
 const g=entrySurface.getContext('2d',{alpha:false});
 g.drawImage(canvas,0,0);
 cx.save();cx.setTransform(camera.zoom,0,0,camera.zoom,camera.tx,camera.ty);
 cx.imageSmoothingEnabled=true;cx.drawImage(entrySurface,0,0);cx.restore();
}
function entryNavigationRoot(){
 return entryReturn||entryAction&&player.y<cottagePass.stepY-.01?{x:entryReturn?.x??entryView?.x??cottagePass.x,y:cottagePass.stepY}:player;
}
function cottageAperturePath(opening){
 const {left,right}=cottageEntryGap(opening);
 const aperture=new Path2D();
 aperture.moveTo(left,394);aperture.lineTo(left,235);
 aperture.quadraticCurveTo(1278,219,right,271);
 aperture.lineTo(right,394);aperture.closePath();
 return aperture;
}
function paintOutdoorDepthActor(layer,actor,t,at,doorFrame){
 let clipped=false;
 for(const o of batchActorSilhouettes)if(behindOutdoorSilhouette(actor,o)){
  if(!clipped){cx.save();clipped=true;}
  const visible=o.id==='cottage'&&actor.entryCross
   ? outsideWithDoorway(o.actorOutside,cottageAperturePath(doorFrame)):o.actorOutside;
  cx.clip(visible,'evenodd');
 }
 paintLocalDepthActor(layer,actor,t,at);
 if(clipped)cx.restore();
}
const blinkClock=createHeroBlink();
const eastBlinkBank=createEastBlinkBank(()=>import('./target-room-east-blink-art.js').then(m=>prepareAtlas(m.heroRoomEastBlink)));
const southBlinkBank=createDirectionalBlinkBank(0,()=>import('./target-room-south-blink-art.js').then(m=>prepareAtlas(m.heroRoomSouthBlink)));
const seMotionBlinkBank=createDirectionalBlinkBank(1,()=>import('./target-se-motion-blink-art.js').then(m=>prepareAtlas(m.heroSEMotionBlink)));
const westMotionBlinkBank=createDirectionalBlinkBank(6,()=>import('./target-west-motion-blink-art.js').then(m=>prepareAtlas(m.heroWestMotionBlink)));
const swMotionBlinkBank=createDirectionalBlinkBank(7,()=>import('./target-sw-motion-blink-art.js').then(m=>prepareAtlas(m.heroSWMotionBlink)));
const blinkBanks=Object.freeze({0:southBlinkBank,1:seMotionBlinkBank,2:eastBlinkBank,6:westMotionBlinkBank,7:swMotionBlinkBank});
let petStrokeBlink=-1,petBlinkJob=null,petBlinkFrames=null;
const petStrokeBlinkBank={
 get ready(){return !!petBlinkFrames;},
 warm(){
  return petBlinkJob??=import('./target-pet-stroke-blink-art.js')
   .then(m=>prepareAtlas(m.heroPetStrokeBlink)).then(frames=>petBlinkFrames=frames).catch(()=>null);
 },
 pose(key,phase){
  return Number.isInteger(key)&&key>=0&&key<10&&(phase===0||phase===1)?petBlinkFrames?.[key*2+phase]:null;
 },
};
let outsideBlink=-1,benchBlink=-1,benchBlinkJob=null,benchBlinkFrames=null;
function warmBenchBlink(){
 return benchBlinkJob??=import('./target-hero-bench-blink-art.js').then(m=>prepareAtlas(m.heroBenchBlink))
  .then(frames=>benchBlinkFrames=frames).catch(()=>null);
}
const room=createTargetRoom({canvas,status,hero,faceWashCadence,blinkClock,blinkBanks,petStrokeBlinkBank,seStrapBlinkBank,greetFrames:()=>{
 if(!heroNoticeEJob)warmHeroNoticeE();if(!westCatGreetJob)warmWestCatGreet();warmEastGazeBlink();
 return {hero:heroNoticeEAtlas,cat:westCatGreetPoses,blink:eastGazeBlinkAtlas};
},heroRun:heroRunAuthored,pet,strapFrames:()=>{warmHeroStrap();return heroStrapAtlases;},petFrames:()=>{warmHeroPet();return heroPetAtlas;},petStrokeFrames:()=>heroPetStrokeAtlas,catRestFrames:()=>({eastWash:eastCatLickPoses,loaf:loafArt,seated:catGroomAssets?.poses,groomFrame:catGroomAssets?.frame,alert:standingAlert?.poses,alertTiming:standingAlert?.timing,stretch:standingStretch?.poses,stretchTiming:standingStretch?.timing}),carryPreview,transitionLocked:()=>!!entryAction||!!exitClose||!exitSettlementDrawn||performance.now()<exitSettledUntil,onFrame(t,drew,pose){if(room.active())sampleFps(t,drew,pose,'room');},canTrailExit:()=>!!exteriorExitArt&&nav.isWalkable(exteriorExitFoot.settled,exteriorExitFoot.y)&&nav.lineClear({x:exteriorExitFoot.settled,y:exteriorExitFoot.y},{x:1240,y:451}),onExit({coherent=false,solid=false,trailing=false,settledTrail=false}={}){
 fps.reset();fpsLocation=null;fpsOutdoorWalking=false;
 if(fpsStatus&&!document.hidden&&!rendererMeterDialog?.open)fpsStatus.textContent='繪圖量測中…';
 last=undefined;lastDraw='';path=[];if(arrivalClosePreview){exitSettledUntil=performance.now()+140;exitSettlementDrawn=false;touchRoute.reset();}else touchRoute.interrupt();catGroomIdle.reset();keys.clear();cancelRoom();heroDrawSupport=null;catDrawSupport=null;
 exteriorCoherent=coherent;exteriorSolid=solid;
 const now=performance.now();
 exitClose=solid&&trailing&&exteriorExitArt&&!still.matches?{at:now}:null;exitCloseFrame=null;
 if(coherent)door.closeFrom(exitClose||still.matches?0:cottagePassOpen,now);
 Object.assign(player,cottageStep,{walking:false,heading:exitClose?4:0},exitClose||settledTrail?{x:exteriorExitFoot.settled,y:exteriorExitFoot.y}:null);
 status.textContent='你回到石屋門外。';
}});
const prepareRoomWhenStill=()=>{
 // Decode early but avoid room construction while walking elsewhere.
 if(roomIntent===null&&(player?.walking||path.length||keys.size)){
  setTimeout(prepareRoomWhenStill,360);return;
 }
 room.preload().catch(()=>{});
};
const primeRoom=()=>room.warmImage().then(prepareRoomWhenStill).catch(()=>{});
if('requestIdleCallback' in window)requestIdleCallback(primeRoom,{timeout:2300});else setTimeout(primeRoom,1700);
// The small seal is the only new portal asset awaited at startup. If it is
// unavailable, one visit stays on the old portal rather than swapping later.
if(earlyCottageSeal){
 let timer;
 const prepared=await Promise.race([earlyCottageSeal,new Promise(resolve=>{timer=setTimeout(()=>resolve(null),620);})]);
 clearTimeout(timer);solidVisit=!!prepared&&!!heroAuthored;
}
let keys=new Set(),ready=true,lastDraw='',heroGait=null,petGait=null;
// Startup is unlocked after the fixed facade and closed door. Fetch animation
// banks only after the first few visible frames, or immediately on approach.
if(solidVisit)setTimeout(()=>{if(!document.hidden)void warmSolidPortal();},1500);
const plantWind=wantsLegacy?createPlantLayer(original,buffer):null,air=wantsLegacy?makeAfternoonAir():null;
const atmosphereBounds=[...airBounds,pondWaveBounds,roadDappleBounds];
let roadCast=null;
let rightTree=null,rightTreeFrames=0,treeWind=null,treeStart=null,treeFrameAt=-Infinity,treeVisible=false,treePaints=0,treeCost=0;
const clipPoints=(points)=>{const p=new Path2D();points.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));p.closePath();return p;};
const groundCleanLab=sceneGround!=='legacy';
const pondShore=targetObjects.find(o=>o.id==='pond').water;
const waterClip=clipPoints(pondShore);
const fishDisplacement=batch&&useSun&&wakeMode==='legacy'?makeFishDisplacement(buffer,waterClip):null;
const fishSurfaceWake=batch&&useSun&&wakeMode!=='0'&&wakeMode!=='legacy'?makeFishSurfaceWake(buffer,waterClip):null;
const batchSun=batch&&useSun?batch.makeSun(buffer,waterClip,batchOak,batchPlant,batchPondPlants.shore,batchPlate,batchOutdoors,pondShore):null;
const silhouettes=targetObjects.filter(o=>o.silhouette).map(o=>({id:o.id,depth:o.depth,clip:clipPoints(o.silhouette),minX:Math.min(...o.silhouette.map(p=>p[0])),maxX:Math.max(...o.silhouette.map(p=>p[0]))}));
// The native batch occludes actors with only these two authored silhouettes.
const batchActorSilhouettes=silhouettes.filter(o=>o.id==='cottage'||o.id==='planter')
 .map(o=>({...o,actorOutside:outdoorActorOutsidePath(o.clip,W,H)}));
const cottageSilhouette=silhouettes.find(o=>o.id==='cottage').clip;
const still=matchMedia('(prefers-reduced-motion: reduce)');
let treeMotionReduced=still.matches;

function makeGroundRedraw(){
 const S=.5,w=Math.ceil(W*S),h=Math.ceil(H*S);
 const canvas=()=>buffer(w,h), mask=canvas(),raw=canvas(),blur=canvas(),penumbra=canvas(),direct=canvas(),litter=buffer(370,120);
 const G=mask.getContext('2d'),R=raw.getContext('2d'),B=blur.getContext('2d'),P=penumbra.getContext('2d'),D=direct.getContext('2d'),Jp=litter.getContext('2d');
 function feather(g,x,y,rx,ry){
  g.save();g.translate(x,y);g.scale(rx,ry);
  const brush=g.createRadialGradient(0,0,.18,0,0,1);
  brush.addColorStop(0,'#fff');brush.addColorStop(.56,'rgba(255,255,255,.88)');brush.addColorStop(1,'transparent');
  g.fillStyle=brush;g.fillRect(-1,-1,2,2);g.restore();
 }
 const receiver=new Path2D(); receiver.rect(0,269,W,H-269);
 // Only land receives this pass. Keep the open water, stone wall, furniture
 // drawn later, and the projected house facade out of the receiver.
 G.save();G.scale(S,S);G.fillStyle='#fff';G.fill(receiver);
 G.globalCompositeOperation='destination-out';G.fill(waterClip);G.fill(cottageSilhouette);G.restore();
 const clip=(g)=>{g.globalCompositeOperation='destination-in';g.drawImage(mask,0,0);g.globalCompositeOperation='source-over';};
 const clear=g=>g.clearRect(0,0,w,h);
 const oakDepth=batchOak.root.y, east=batchOutdoors.edge.casters;
 const sun={x:-.58,y:-.188,z:1},project=depth=>[1,0,sun.x/.8,sun.y/.8,-depth*(sun.x/.8),depth*(1-sun.y/.8)];
 const stroke=canvas(),T=stroke.getContext('2d'),cottage=canvas(),C=cottage.getContext('2d'),geometry=canvas(),J=geometry.getContext('2d'),staticInk=canvas(),I=staticInk.getContext('2d'),mixed=canvas(),M=mixed.getContext('2d');
 const depth=428;
 C.save();C.scale(S,S);C.transform(...project(depth));
 // Solid roof profile fixes the primary house cast. Keep the left porch
 // clear when the same sunlight falls forward-right across the lawn.
 C.fillStyle='rgba(52,63,53,.245)';const roof=new Path2D();roof.moveTo(1045,179);roof.lineTo(1250,18);roof.lineTo(1628,176);roof.lineTo(1627,425);roof.lineTo(1080,427);roof.closePath();C.fill(roof);C.restore();clip(C);
 // Keep the shadow strongest along the real foundation lip. The eaves
  // farther from the receiver have a softer penumbra and less contrast.
  P.filter='blur(5px)';P.drawImage(cottage,0,0);P.filter='none';
  P.save();P.scale(S,S);P.globalCompositeOperation='destination-in';
  const fade=P.createLinearGradient(0,431,0,566);
  fade.addColorStop(0,'rgba(255,255,255,1)');fade.addColorStop(.27,'rgba(255,255,255,.87)');
  fade.addColorStop(.66,'rgba(255,255,255,.38)');fade.addColorStop(1,'transparent');
  P.fillStyle=fade;P.fillRect(0,0,W,H);P.restore();clip(P);
  P.save();P.scale(S,S);
  const contactPath=new Path2D();contactPath.moveTo(1172,425);contactPath.bezierCurveTo(1204,427,1271,426,1344,424);
  P.strokeStyle='rgba(53,67,48,.20)';P.lineCap='round';P.lineWidth=4;
  P.filter='blur(1.4px)';P.stroke(contactPath);P.restore();clip(P);
 J.save();J.scale(S,S);J.transform(...project(oakDepth));batchOak.paintTrunk(J,false);J.restore();
  T.filter='blur(2.5px)';T.drawImage(geometry,0,0);T.filter='none';
  // Distance-dependent feather: a small opaque base carries the wood contact,
  // while higher branches are diffuse, not a second crisp tree silhouette.
  const contact=canvas(),X=contact.getContext('2d');
  X.drawImage(geometry,0,0);X.globalCompositeOperation='destination-in';
  feather(X,batchOak.root.x*S,batchOak.root.y*S,94*S,32*S);
  T.globalAlpha=.62;T.drawImage(contact,0,0);T.globalAlpha=1;
 T.globalCompositeOperation='source-in';T.fillStyle='rgba(48,65,49,.29)';T.fillRect(0,0,w,h);T.globalCompositeOperation='source-over';clip(T);
 I.fillStyle='#fff';I.fillRect(0,0,w,h);I.globalCompositeOperation='multiply';I.drawImage(stroke,0,0);I.drawImage(penumbra,0,0);// These neutral spots are the actual feet of the three movable-looking
  // patio objects. They do not shift when a player or companion spawns.
  I.globalCompositeOperation='multiply';I.save();I.scale(S,S);
  for(const [x,y,rx,ry] of [[591,402,12,4],[716,420,13,5],[741,395,9,4],[512,417,9,4],[560,424,10,4],[778,419,8,4],[817,424,8,4],[1417,452,10,4],[1518,467,11,4]]){
   I.save();I.translate(x,y);I.scale(rx,ry);
   const ink=I.createRadialGradient(0,0,.06,0,0,1);ink.addColorStop(0,'rgba(61,70,51,.49)');ink.addColorStop(.48,'rgba(61,70,51,.27)');ink.addColorStop(1,'transparent');
   I.fillStyle=ink;I.fillRect(-1,-1,2,2);I.restore();
  }I.restore();I.globalCompositeOperation='source-over';

 let lastOak=-1,lastEast=-1;
 function draw(ms){
  const phase=batchOak.casterRevision(ms), eastPhase=Math.floor(ms/44);
  if(phase===lastOak&&eastPhase===lastEast)return;
  lastOak=phase;lastEast=eastPhase;
  clear(R);clear(B);clear(D);
  R.save();R.scale(S,S);R.transform(...project(oakDepth));batchOak.paintCanopy(R,ms,false);R.restore();
  for(const c of east){
   if(!c.raster||!Number.isFinite(c.depth))continue;
   R.save();R.globalAlpha=.78;R.scale(S,S);R.transform(...project(c.depth));R.drawImage(c.raster(ms),c.x,c.y,c.w,c.h);R.restore();
  }
  B.filter='blur(2.0px)';B.drawImage(raw,0,0);B.filter='none';
  B.globalCompositeOperation='source-in';B.fillStyle='rgba(41,62,48,.37)';B.fillRect(0,0,w,h);B.globalCompositeOperation='source-over';clip(B);
  // Warm ground windows are the inverse of the *same* leaf silhouette.
  // They never use the actor pose or a collection of random painted dots.
  D.save();D.scale(S,S);feather(D,426,473,238,64);D.restore();
  D.globalCompositeOperation='destination-out';D.filter='blur(1.2px)';D.drawImage(raw,0,0);
  D.filter='none';D.drawImage(stroke,0,0);D.globalCompositeOperation='source-in';
  D.fillStyle='rgba(255,226,160,.029)';D.fillRect(0,0,w,h);D.globalCompositeOperation='source-over';clip(D);
  // Optical openings: soft leaf-shadow envelope minus sharp leaf coverage.
  // Work only in the left grove tile; there is no CPU readback or random dot.
  const lx=38,ly=191;Jp.clearRect(0,0,litter.width,litter.height);
  Jp.filter='blur(4px)';Jp.drawImage(raw,-lx,-ly);Jp.filter='none';
  Jp.globalCompositeOperation='destination-out';Jp.filter='blur(.85px)';Jp.drawImage(raw,-lx,-ly);Jp.filter='none';
  Jp.globalCompositeOperation='destination-in';
  Jp.save();Jp.translate(-lx,-ly);Jp.scale(S,S);feather(Jp,433,493,321,91);Jp.restore();
  Jp.globalCompositeOperation='source-in';Jp.fillStyle='rgba(255,224,157,.72)';Jp.fillRect(0,0,litter.width,litter.height);
  Jp.globalCompositeOperation='destination-in';Jp.drawImage(mask,-lx,-ly);
  Jp.globalCompositeOperation='source-over';
  D.drawImage(litter,lx,ly);
  M.globalCompositeOperation='copy';M.drawImage(staticInk,0,0);M.globalCompositeOperation='multiply';M.drawImage(blur,0,0);M.globalCompositeOperation='source-over';
 }
 return {paint(g,ms){draw(ms);g.save();g.globalCompositeOperation='multiply';
  g.drawImage(mixed,0,0,W,H);
  g.globalCompositeOperation='screen';g.drawImage(direct,0,0,W,H);g.restore();}};
}
const enableGroundRedraw=sceneGround==='redraw';
let groundRedraw;

const passageGlowBox=[1148,411,222,111];
let passageGlow=null;
function paintPassageGlow(q,p){
 if(!exteriorSolid||!exitCloseFrame||p<=0)return;
 const [x,y,w,h]=passageGlowBox;
 if(!passageGlow){
  const working=buffer(w,h),g=working.getContext('2d');g.translate(-x,-y);
  g.clip(new Path2D('M1232 421L1302 424L1286 449Q1265 467 1191 499L1159 497L1195 468Z'));
  const light=g.createLinearGradient(1254,425,1182,497);
  light.addColorStop(0,'rgba(255,217,145,.39)');light.addColorStop(.50,'rgba(255,212,126,.24)');light.addColorStop(1,'rgba(255,201,108,0)');
  g.fillStyle=light;g.fillRect(x,y,w,h);
  const pixels=g.getImageData(0,0,w,h),a=pixels.data;let l=w,t=h,r=-1,b=-1;
  for(let j=0;j<h;j++){
   const row=j*w*4+3;let first=0,last=w-1;
   while(first<w&&!a[row+4*first])first++;
   if(first===w)continue;
   while(last>first&&!a[row+4*last])last--;
   l=Math.min(l,first);r=Math.max(r,last);t=Math.min(t,j);b=j;
  }
  if(r<l)return;
  const tile=buffer(r-l+1,b-t+1);tile.getContext('2d').putImageData(pixels,-l,-t,l,t,tile.width,tile.height);
  passageGlow={tile,x:x+l,y:y+t};
 }
 // The final thin gap casts less light, without a harsh fade endpoint.
 const opening=Math.max(0,Math.min(1,p/.23));
 q.save();q.globalAlpha=opening*opening*(3-2*opening);q.drawImage(passageGlow.tile,passageGlow.x,passageGlow.y);q.restore();
}
function paintBatchGround(ms=0,doorFrame=0,ground=cx,omitReflection=false){
 batchOutdoors.edge.sample(ms);
 batchPlate.paint(ground,ms);
 batch.paintFarGap(ground);
 batch.paintCottageFarShoot(ground,ms);
 batch.paintRoofWestFoliage(ground,ms);
 batch.paintGroundFringe(ground);
 batch.paintFenceTimber(ground);
 if(groundCleanLab&&enableGroundRedraw&&batchSun)(groundRedraw??=makeGroundRedraw()).paint(ground,treeMotionReduced?0:ms);
 if(batchSun){if(!groundCleanLab){batchSun.paintGround(ground,ms);batch.paintPathShadeSeam(ground);}if(!omitReflection)batchSun.paintWater(ground,ms);batch.paintPadLocalWater(ground,ms,waterClip);fishDisplacement?.paint(ground,ms);batch.paintUpperWaterline(ground,ms,waterClip);batch.paintBendRipples(ground,ms,waterClip);}
 else if(!groundCleanLab)batchOak.paintShadow(ground,ms);
 batch.paintOakRootContact(ground);
 batchOutdoors.garden.paintSoil(ground);
 batch.paintGardenWestStoneGrass(ground);
 batch.paintGardenHeartLow(ground,ms);
 batch.paintCottageStone(ground);
 batch.paintCottagePorch(ground);
 batch.paintChimneyMasonry(ground);
 batch.paintWindowMortar(ground);batch.paintEaveRim(ground);batch.paintCottageDoorRecess(ground,doorFrame);
 const complete=(exteriorSolid&&paintSolidPortal(ground,'garden',doorFrame))
  ||(solidVisit&&!exteriorSolid&&doorFrame<=0&&paintSealedSolidGarden(ground));
 if(!complete&&exteriorCoherent)room.paintCoherentGardenFrame(ground);
 batch.paintCottageLantern(ground);
 if(!complete)doorArt.paint(ground,doorFrame,false,exteriorCoherent?coherentPorch:null);
 if(solidVisit)paintManorFacade(ground);
 batch.paintCooperedBarrel(ground);
 paintPassageGlow(ground,doorFrame);
 batchFurniture?.paint(ground);
 batchPlant.paint(ground,ms,!batchSun);
 batchOutdoors.garden.paintBehind(ground,ms,batchOak.root.y);
 batchOutdoors.fenceVines.paint(ground,ms);
 batch.paintFrontRailSprig(ground,ms);
 batchOak.paintTrunk(ground);
 batch.paintOakRootLeaves(ground,ms);
 batchPondPlants.shore.paint(ground,ms);
 batchOutdoors.garden.paintFront(ground,ms,batchOak.root.y);
 batch.paintWestDaisyPair(ground,ms);
 batch.paintCottageRearLeaves(ground,ms);
 batchOutdoors.cottage.paint(ground,ms);
 batch.paintCottageBench(ground);
 batch.paintRearOakShrub(ground,ms);
 batch.paintRightRootLawn(ground);
 batchOutdoors.edge.paintTrunk(ground);
 batch.paintRightRootLeaf(ground,ms);
 batchOutdoors.edge.paintPlants(ground,ms);
 batchPondPlants.shore.paintUpperFanTip(ground,ms);
}
// The outdoor environment is already quantized to about 60 poses, while
// player and companion positions can still change on a faster display.
let batchGroundCanvas=null,batchGroundContext=null,fastTickScore=0;
let storedGroundTime=NaN,storedDoorFrame=NaN,seenGroundTime=NaN,seenDoorFrame=NaN;
let storedReflectionCut=false,seenReflectionCut=false;
function paintRunningBatchGround(at,doorFrame,dt){
 // Avoid a second full-size blit in the original <=60fps or stalled path.
 const omitReflection=!!(entryCamera&&entryCamera.zoom>1&&batchSun?.reflectionIsLeftOf?.(-entryCamera.tx/entryCamera.zoom));
 const repeat=at===seenGroundTime&&doorFrame===seenDoorFrame&&omitReflection===seenReflectionCut;
 seenGroundTime=at;seenDoorFrame=doorFrame;seenReflectionCut=omitReflection;
 fastTickScore=Math.max(0,Math.min(8,fastTickScore+(repeat&&dt>0&&dt<.012?4:-1)));
 if(fastTickScore<3){
  storedGroundTime=NaN;
  paintBatchGround(at,doorFrame,cx,omitReflection);
  return;
 }
 if(!batchGroundCanvas){
  const image=buffer(W,H),context=image.getContext('2d',{alpha:false});
  if(!context){paintBatchGround(at,doorFrame,cx,omitReflection);return;}
  batchGroundCanvas=image;batchGroundContext=context;
 }
 if(at!==storedGroundTime||doorFrame!==storedDoorFrame||omitReflection!==storedReflectionCut){
  paintBatchGround(at,doorFrame,batchGroundContext,omitReflection);
  storedGroundTime=at;storedDoorFrame=doorFrame;storedReflectionCut=omitReflection;
 }
 cx.drawImage(batchGroundCanvas,0,0);
}

let batchLast=-Infinity,batchMotionOrigin=null;
function reset(paint=true){
 entryCohortWait=null;doorWaitHint.hide();
 heroPet.cancel();catPetResponse.reset();heroPetRouteActive=false;heroPetPose=null;autoPetStudy=0;autoPetTurn=null;
 touchRoute.reset();
 if(room.active())room.exit();
 catRecallPivot.reset();doorFacing=null;roomEpoch++;roomIntent=null;heroLanding=catBrake=null;authoredHeroStride=null;authoredCatStride=null;heroDrawSupport=null;catDrawSupport=null;patioSeat.reset();patioCat.reset(performance.now());patioAfterLap=null;patioCatFrame=null;patioCatApproachFailed=false;heroIdleMotion.reset();heroStrapIdle.reset();heroNotice.reset();heroStrapReleasing=heroStrapNeutral=false;catIdleMotion.reset();catGroomIdle.reset();catLap.reset();lapAffection.reset();lapAffectionFrame=null;lapPairedFace=null;
 door.leave(performance.now(),true);lastDoor=0;plantWind?.clear();pondPixels?.clear();air?.clear();lilies?.clear();
 eastLickRelease.reset();catLoafIdle.reset();catStretchIdle.reset();catStretchReturn.reset();catAlertIdle.reset();catAlertReturn.reset();catStandChoice.reset();catPondWatch.reset();catWatchingPond=null;player={...initial,locomotionMode:'walk',walking:false,facing:1,heading:1,travel:0};catHeading=1;lastCat={...catHome};stretch=null;bench=null;lastPaintedGroundStretch=lastPaintedGroundAlert=lastPaintedWalkingCat=paintedCatTouch=null;companion=createCompanion({navigation:nav,initial:catHome,gap:62,pace:230,catchUp:315,runPace:315,temperament:true,idleClearance:true});catArrival=0;path=[];keys.clear();wake=false;heroGait=null;petGait=null;lastDraw='';treeStart=null;treeVisible=false;treeFrameAt=-Infinity;fish.reset();
 if(wantsLegacy){roadRest.render(0,null);cx.drawImage(furnished,0,0);roadRest.paint(cx);hosta.advance(0);hosta.paint(cx);fish.paint(cx);lilies.paint(cx);doorArt.paint(cx,0);}
 if(batch){batchLast=-Infinity;storedGroundTime=seenGroundTime=NaN;fastTickScore=0;if(paint){paintBatchGround();batchOak.paintCanopy(cx,0);batchOutdoors.edge.paintCanopy(cx,0);cx.save();cx.clip(waterClip);batchPondPlants.lilies.paint(cx,0);cx.restore();}}
 status.textContent=canRun?'點一下走，同地連點維持跑。途中點新位置即可改路。':'草地和小徑都可以走，點地面讓橘白貓跟上。';
}
reset(!(canonicalStartup&&batch));
function marker(x,y,scale,g=cx){g.fillStyle='rgba(74,50,30,.24)';g.beginPath();g.ellipse(x,y+1,18*scale,5*scale,0,0,Math.PI*2);g.fill();}
function paint(layer,actor,now,g=cx){
 const stride=layer.stride,span=actor.heading??1,isPet=layer===pet;
 const quietStamp=isPet?quietCatStamp:quietHeroStamp;
 if(isPet)quietCatStamp=null;else quietHeroStamp=null;
 if(!isPet&&actor.entryArtPose){
  const z=actor.entryScale??outdoorActorScale(actor.y),p=actor.entryArtPose,[,,w,h]=p.rect;
  marker(actor.x,actor.y,z,g);
  g.save();g.translate(actor.x,actor.y);g.scale(z,z);g.imageSmoothingEnabled=false;
  g.drawImage(p.sheet,...p.rect,-p.foot,-h,w,h);g.restore();return;
 }
 if(!isPet&&actor.affectionPose){
  const zoom=outdoorActorScale(actor.groundY??actor.y),p=actor.affectionPose,[,,w,h]=p.rect;
  marker(actor.x,actor.y+(actor.bootContact??0),zoom,g);
  g.save();g.translate(actor.x,actor.y);g.scale(zoom,zoom);g.imageSmoothingEnabled=false;
  g.drawImage(p.sheet,...p.rect,-p.foot,-h,w,h);g.restore();return;
 }
 const nativeStretch=isPet&&actor.patioPlayCel>=0?outdoorRestArt?.[actor.patioPlayCel]:isPet&&actor.standingStretchCel>=0?standingStretch?.poses[actor.standingStretchCel]:
  isPet&&actor.alertCel>=0?standingAlert?.poses[actor.alertCel]:
  isPet&&actor.loafCel>=0?(catLoafIdle.fullBody()&&!actor.placeAboveBench?outdoorRestArt?.[actor.loafCel]:null)??loafArt?.[actor.loafCel]:null;
 const step=isPet&&!nativeStretch&&stretch&&!stretch.native?stretchFrame(Math.max(0,now-stretch.at),petStretch.length):-1;
 const seat=actor.seat,chairAnticipation=eastChairCels?.[actor.chairAnticipation];
 const groom=isPet&&actor.groomCel>=0?catGroomAssets?.poses[actor.groomCel]:null;
 const zoom=!isPet&&actor.entryScale!=null?actor.entryScale:outdoorActorScale(actor.groundY??actor.y);
 const landing=!isPet&&seat==null?actor.landing:null;
 const braking=isPet&&actor.brake&&!actor.walking&&!still.matches?layer.authored?.[frameFromStride(span,actor.brake,true)]:null;
 const catContact=isPet&&actor.phase==='land'&&!!layer.authored&&!still.matches;
 const wholeLap=isPet&&actor.wholeLapCel>=0?wholeLapArt?.[actor.wholeLapCel]:null;
 const launchArt=isPet&&actor.takeoff?.cel>=0?benchCoilEast?.[actor.takeoff.cel]:null;
 const dismountArt=isPet&&actor.dismount?.cel>=0?benchDismountWest?.[actor.dismount.cel]:null;
 const groundedCatArt=catContact?layer.authored[frameFromStride(span,actor.landingStride,!!actor.landingStride)]:null;
 const gait=!landing&&seat==null&&step<0&&!nativeStretch&&actor.walking&&!still.matches?
  (isPet?walkingGait(actor.travel,stride,span,true):humanWalkSample(actor.travel,outdoorStepDistance,span,zoom,actor.walkDirection)):null;
 const blend=gait&&!isPet?humanPoseBlend(actor.travel,outdoorStepDistance,span,zoom,actor.walkDirection):null;
 const run=!isPet&&!!gait&&canRun&&actor.locomotionMode==='run';
 const authored=run?heroRunAuthored:layer.authored;
 const strideKey=frameFromStride(span,isPet?authoredCatStride:authoredHeroStride,!!gait);
 const blinkArt=!isPet&&actor.blink>=0?blinkBanks[span]?.pose(strideKey,run?'run':'walk',!!gait,actor.blink):null;
 const direct=landing?heroRunAuthored?.[frameFromStride(span,landing,true)]:
  seat==null&&step<0&&(blinkArt??authored?.[strideKey]);
 const registered=landing&&direct?registeredHeroPose(landing,span,'run'):
  !isPet&&gait&&direct&&heroAuthored.length===72?registeredHeroPose(authoredHeroStride,span,run?'run':'walk'):null;
 const desired=gait&&direct?(isPet?catSupportOffset(authoredCatStride,span):heroAuthored.length===72?0:heroSupportOffset(authoredHeroStride,actor.walkDirection))*zoom:0;
 const corrected=settleAuthoredSupport(isPet?catDrawSupport:heroDrawSupport,{
  now,desired,moving:!!(gait&&direct),heading:span+(run?8:0),snap:!!groom||!!nativeStretch||!direct||still.matches||!!actor.placeAboveBench,
 });
 if(isPet)catDrawSupport=corrected;else heroDrawSupport=corrected;
 const support=corrected.offset;
 if(isPet)petGait=gait?{...gait,drawSupport:support}:null;else heroGait=gait?{...gait,transition:blend?.mix??null,drawSupport:support}:null;
 const frame=actor.body?.action==='strap'?actor.body.frame:null;
 const strap=!isPet&&!gait&&!actor.walking&&seat==null&&(
  carryPreview.body[actor.heading]?carryPreview.body[actor.heading][frame??seCarry.standingFrame]:
  frame!=null?(actor.seStrapBlinkPose??heroStrapAtlases[actor.body.heading]?.[frame]):null);
 const noticing=!isPet&&!gait&&seat==null&&actor.body?.action==='notice'&&
  (actor.seGazeBlinkPose??actor.eastGazeBlinkPose??(span===5?heroNoticeNWAtlas:span===1?heroNoticeAtlas:span===2?heroNoticeEAtlas:null)?.[actor.body.frame]??heroStrapAtlases[span]?.[0]??direct);
 const petting=!isPet&&!gait&&seat==null&&actor.body?.key?.startsWith('pet:')&&(petStrokeBlinkBank.pose(actor.body.stroke?.frame,actor.petStrokeBlink)??heroPetStrokeAtlas?.[actor.body.stroke?.frame]??heroPetAtlas?.[actor.body.frame]);
 const greeted=isPet&&!gait&&!actor.walking&&!still.matches&&actor.body?.action==='look-up'?westCatGreetPoses?.[actor.body.cel]:null;
 const licked=isPet&&!gait&&!actor.walking&&!still.matches&&!groom&&!nativeStretch&&step<0?
  eastCatLickPoses?.[catEastLickCel(actor.body,span)]:null;
 const pose=wholeLap||dismountArt||launchArt||groundedCatArt||braking||licked||greeted||chairAnticipation||petting||noticing||strap||(seat!=null?(actor.benchBlinkPose??seatFrames[seat]):step>=0?petStretch[step]:groom??nativeStretch??direct??(gait
   ? layer.steps[span*2+gait.pose]
   : layer.idle[span]));
 if(!pose)return;
 if(!actor.walking&&!gait&&seat==null&&!actor.placeAboveBench&&!actor.body?.action&&
    (actor.body?.key??'0')==='0'&&pose===direct&&!support&&!pose.yRise){
  const stamp=quietStamp?.pose===pose&&quietStamp.x===actor.x&&quietStamp.y===actor.y?quietStamp:
   {x:actor.x,y:actor.y,pose,zoom};
  if(isPet)quietCatStamp=stamp;else quietHeroStamp=stamp;
 }
 if(isPet){
  lastPaintedGroundStretch=paintedStandingStretch(actor,pose,standingStretch?.poses,support,zoom);
  lastPaintedGroundAlert=paintedStandingAlert(actor,pose,standingAlert?.poses,support,zoom);
  lastPaintedWalkingCat=actor.walking&&!actor.placeAboveBench&&gait&&pose===direct?
   {root:{x:actor.x+support,y:actor.y},pose,zoom}:null;
 }
 const lift=isPet&&actor.placeAboveBench;
 const bootContact=!isPet&&seat===2&&!chairAnticipation?(actor.bootContact??0):0;
 if(!lift)marker(actor.x+support,actor.y+bootContact,zoom*(isPet?.48:1),g);
 g.save();g.translate(actor.x+support,actor.y);g.scale(zoom,zoom);
 if((step>=0&&stretch.direction<0)||actor.seatId==='patio-chair-east'&&!chairAnticipation)g.scale(-1,1);
 g.imageSmoothingEnabled=false;
 const lit=batchSun?.actorExposure(actor.x,actor.groundY??actor.y)??0;
 if(lit>.015&&'filter' in g)g.filter='brightness('+(1+.34*lit)+') saturate('+(1+.09*lit)+')';
 const [,,w,h]=pose.rect, rearBias=step>=0?Math.round(w*.20):0;
 if(registered){
  const [sx,sy]=pose.rect, lower=Math.min(h-1,70), top=h-lower;
  const x=registered.x-pose.foot,y=registered.y-h;
  g.drawImage(pose.sheet,sx,sy,w,top,x,y,w,top);
  g.drawImage(pose.sheet,sx,sy+top,w,lower,x,y+top,w,lower+registered.lower);
 }
 else if(bootContact>0){
  const [sx,sy]=pose.rect,lower=Math.min(46,h-1),upper=h-lower,y=-h+(pose.yRise??0);
  g.drawImage(pose.sheet,sx,sy,w,upper,-pose.foot,y,w,upper);
  g.drawImage(pose.sheet,sx,sy+upper,w,lower,-pose.foot,y+upper,w,lower+bootContact/zoom);
 }
 else if(gait&&direct)g.drawImage(pose.sheet,...pose.rect,-pose.foot,-h,w,h);
 else if(gait){if(isPet)paintStride(g,pose,gait,true,span);else paintHumanStride(g,pose,gait,span,blend,hero.steps);}
 else if(!wholeLap&&!dismountArt&&!launchArt&&!groundedCatArt&&!braking&&!licked&&!greeted&&!strap&&!petting&&!noticing&&seat==null&&step<0&&!groom&&!nativeStretch&&actor.body&&actor.body.key!=='0'){
  paintIdle(g,pose,isPet?'cat':'hero',span,actor.body,isPet&&!!direct);
 }else g.drawImage(pose.sheet,...pose.rect,-pose.foot-rearBias,-h+(pose.yRise??0),w,h);
 g.restore();
}
let cottageActorStamp=null;
function paintLocalDepthActor(layer,actor,now,windTime){
 // Use an alpha stamp only where a registered foliage member can touch the actor.
 const x=Math.floor(actor.x)-116,y=Math.floor(actor.y)-206,w=232,h=224;
 const bounds={x,y,w,h},depth=actor.drawDepth??actor.groundY??actor.y;
 const occluders=batchOutdoors.cottage.actorOccluders(actor.y,bounds);
 const fanRadius=layer===pet?46:74;
 const local={x:actor.x-fanRadius,y,w:2*fanRadius,h};
 const fan=batchPondPlants.shore.actorOccluder(depth,local),leaves=batchOutdoors.garden.actorOccluder(depth,local);
 if(!occluders.length&&!fan&&!leaves){paint(layer,actor,now);return;}
 if(!cottageActorStamp){
  const sprite=buffer(w,h),plants=buffer(w,h);
  cottageActorStamp={sprite,plants,sg:sprite.getContext('2d'),pg:plants.getContext('2d')};
 }
 const {sprite,plants,sg,pg}=cottageActorStamp;
 sg.clearRect(0,0,w,h);pg.clearRect(0,0,w,h);
 sg.save();sg.translate(-x,-y);paint(layer,actor,now,sg);sg.restore();
 pg.save();pg.translate(-x,-y);pg.imageSmoothingEnabled=true;
 for(const patch of occluders)patch.paint(pg,windTime);
 fan?.paint(pg,windTime);
 leaves?.paint(pg,windTime);
 pg.restore();pg.globalCompositeOperation='destination-in';pg.drawImage(sprite,0,0);pg.globalCompositeOperation='source-over';
 cx.drawImage(sprite,x,y);cx.drawImage(plants,x,y);
}
function paintStride(g,pose,cycle,isPet,heading){
 const [sx,sy,w,h]=pose.rect;
 const cutY=Math.round(h*(isPet?.76:.82)),lo=h-cutY;
 const split=Math.max(2,Math.min(w-2,pose.foot));
 const planted=(cycle.pose+(heading>=5?1:0))%2;
 g.drawImage(pose.sheet,sx,sy,w,cutY,-pose.foot,-h+cycle.bob,w,cutY);
 // Two independent foot regions; the affine joint is attached at its top
 // edge. A support foot resists forward movement while the other rises.
 for(const side of [1-planted,planted]){
  const start=side?split:0,wide=side?w-split:split,support=side===planted;
  const distance=support?cycle.support:cycle.swing;
  const x=cycle.dx*distance,y=cycle.dy*distance+(support?0:cycle.swingLift);
  g.save();g.translate(start-pose.foot,-lo+cycle.bob);
  g.transform(1,0,x/lo,1+(y-cycle.bob)/lo,0,0);
  g.drawImage(pose.sheet,sx+start,sy+cutY,wide,lo,0,0,wide,lo);
  g.restore();
 }
}
function cancelHeroPet(){
 const wasActive=heroPetRouteActive||heroPet.active()||!!petLead||!!autoPetTurn;
 if(heroPetRouteActive)path=[];
 heroPetRouteActive=false;heroPet.cancel();heroPetPose=null;petLead=null;autoPetStudy=0;autoPetTurn=null;
 return wasActive;
}
function tryHeroPet(now,{autonomous=false}={}){
 if(!heroPetAtlas||!heroAuthored||!catAuthored||still.matches||document.hidden||catLap.view()||stretch||
    player.walking||path.length||keys.size||roomIntent||bench||patioSeat.phase()||lastCat.body?.loaf||lastCat.body?.groom||
    companion.behavior().mode!=='follow')return false;

 const find=(c)=>heroPetRoute(player,c,nav,{catClearance:30*outdoorActorScale(c.y),preferBehindCat:true});
 const plan=find(autonomous?{...lastCat,heading:1}:lastCat);
 if(!autonomous&&!plan&&lastCat.heading===1&&!lastCat.walking&&!petLead&&Math.hypot(lastCat.x-player.x,lastCat.y-player.y)<=135){
  for(const delta of [16,20,24,28,32,36]){
   const goal={...lastCat,x:lastCat.x+delta,y:lastCat.y+delta};
   if(!nav.isWalkable(goal.x,goal.y)||!nav.lineClear(lastCat,goal)||!companionSegmentClear(lastCat,goal,player,30)||!find(goal))continue;
   petLead={goal};wake=true;return true;
  }
 }

 if(!plan)return false;
 if(autonomous){
  // Never pull the cat away from an ongoing activity or detour across
  // the scene on the player's behalf for an idle gesture.
  if(lastCat.body?.action==='pond-watch'||lastCat.body?.action==='pond-lift'||lastCat.alertCel>=0||lastCat.standingStretchCel>=0||
     !heroPetStrokeAtlas||Math.hypot(plan.goal.x-player.x,plan.goal.y-player.y)>64)return false;
  let last=player,distance=0;
  for(const pt of plan.route){distance+=Math.hypot(pt.x-last.x,pt.y-last.y);last=pt;}
  if(distance>95)return false;
  if(lastCat.heading!==1){
   const headings=benchTurnHeadings(lastCat.heading,1);
   if(!headings.length)return false;
   autoPetTurn={at:now,headings,cat:{x:lastCat.x,y:lastCat.y}};
   return true;
  }
 }
 const studyHold=autonomous?1800:0;
 // A strongly turned head needs its own planted return before we
 // can use the neutral forehead socket, even if we're already in reach.
 const alertNeedsReturn=lastCat.alertCel>=7&&lastCat.alertCel<=11;
 if(!plan.route.length&&!catGroomIdle.active()&&!catLoafIdle.active()&&!alertNeedsReturn){
  if(!heroPet.begin(now,player,lastCat,{studyHold,clear:nav.lineClear(player,lastCat),wholeStroke:!!heroPetStrokeAtlas,strokeVisible:points=>points.every(p=>!objectAt(p.hand.x,p.hand.y,excludedBatchFootprints,activePatio)&&!objectAt(p.head.x,p.head.y,excludedBatchFootprints,activePatio))}))return false;
  status.textContent=autonomous?'你蹲下來看橘白貓。':'你輕輕摸了摸橘白貓。';
 }else{
  autoPetStudy=studyHold;
  path=plan.route;heroPetRouteActive=true;player.locomotionMode='walk';wake=true;
  status.textContent=path.length?'你走到橘白貓旁邊。':'你等橘白貓站穩。';
 }
 return true;
}
function outdoorStretchReadable(cat){
 if(player.y<=cat.y||player.y-cat.y>174||Math.abs(player.x-cat.x)>130)return true;
 const pose=carryPreview.body[player.heading]?.[seCarry.standingFrame]??hero.authored?.[player.heading]??hero.idle[player.heading];
 if(!pose)return true;
 const key=[player.x,player.y,player.heading,cat.x,cat.y,!!carryPreview.body[player.heading]].join(':');
 if(key!==stretchReadKey){
  stretchReadKey=key;
  stretchReadValue=readableStandingStretch(cat,outdoorActorScale(cat.y),
   p=>visibleCatPixel(p,player,pose,outdoorActorScale(player.y)));
 }
 return stretchReadValue;
}
function tryStretch(now){
 const p=lastCat,left=catHeading>=5,direction=left?-1:1;
 if(!wake||stretch||catStretchIdle.active()||catAlertIdle.active()||catLoafIdle.active()||catGroomIdle.active()||catLap.view()||p.walking||player.walking||path.length||keys.size||still.matches)return false;
 const native=!!standingStretch&&!!catAuthored;
 if(!nav.lineClear(p,{x:p.x+(native?35:direction*26),y:p.y}))return false;
 stretch={at:now,direction,native,heading:catHeading};status.textContent='橘白貓伸了個懶腰。';return true;
}
function leavePatio(now){
 if(patioSeat.leave(now)){status.textContent='你從木椅站起來。';return true;}
 return false;
}
// A zero-distance interaction also waits for the strap hand to release.
function holdStrapArrival(){if(!path.length&&(patioSeat.phase()==='standing'||heroStrapIdle.active()&&!still.matches))path=[{x:player.x,y:player.y}];}
function usePatio(object,now,mode=()=> 'walk'){
 if(patioSeat.phase()==='seated'&&(!object||patioSeat.seatedOn(object.id))){leavePatio(now);return true;}
 const route=patioSeat.go(object,player,nav,now);
 if(!route)return false;
 cancelRoom();stopBench(now);keys.clear();path=route;player.locomotionMode=mode();wake=true;holdStrapArrival();
 if(!path.length&&patioSeat.arrive(now,player,still.matches))status.textContent='你在庭院木椅上坐了一會。';
 else status.textContent=player.locomotionMode==='run'?'你跑向庭院木椅。':'你走向庭院木椅。';
 return true;
}
function useBench(now,mode=()=> 'walk'){
 leavePatio(now);
 if(bench?.state==='turning')return true;
 if(bench?.state==='seated'&&!bench.exit){
  stopBench(now);return true;
 }
 const way=nav.findPath(player,benchApproach);if(!way)return false;
 keys.clear();path=way;player.locomotionMode=mode();holdStrapArrival();
 if(bench?.state==='standing'||bench?.exit){bench.reseat=true;return true;}
 if(!path.length){seatBench(now);return true;}
 bench={state:'approach'};status.textContent=player.locomotionMode==='run'?'跑向長椅。':'走到長椅坐一會。';return true;
}
function seatBench(now,aligned=false){
 player.walking=false;
 const turn=aligned||still.matches||!hero.authored?[]:benchTurnHeadings(player.heading);
 if(turn.length){
  bench={state:'turning',at:now,turn};
  return;
 }
 bench={state:'seated',at:now};player.heading=1;
 status.textContent='坐一下，橘白貓在旁邊陪你。';
}
function stopBench(now){
 if(bench?.state==='seated'){
  if(catLap.view()){
   bench.exit=true;bench.reseat=false;status.textContent='等橘白貓跳回地面。';
  }else{
   const from=benchSitProgressMs(now-bench.at,still.matches);
   bench={state:'standing',at:now,from};status.textContent='你從長椅站起來。';
  }
 }
 else if(bench?.state==='standing')bench.reseat=false;
 else if(bench?.state==='approach'||bench?.state==='turning')bench=null;
}
function benchFigure(t){
 if(bench?.state!=='seated'&&bench?.state!=='standing')return player;
 const t0=still.matches?benchSitDuration:Math.max(0,t-bench.at);
 const elapsed=bench.state==='seated'?t0:Math.max(0,(bench.from??benchSitDuration)-t0);
 const u=Math.min(1,Math.max(0,elapsed/benchSitDuration)),ease=u*u*(3-2*u);
 return {...player,y:player.y+(benchFeet.y-player.y)*ease,groundY:player.y,seat:benchPose(elapsed,still.matches)};
}
function move(q,budget){
 const dx=q.x-player.x, dy=q.y-player.y, dn=Math.hypot(dx,dy);
 if(dn<1e-5)return true;
 const move=Math.min(budget,dn),s=move/dn,p={x:player.x+dx*s,y:player.y+dy*s};
 if(!nav.isWalkable(p.x,p.y)||!nav.lineClear(player,p))return false;
 Object.assign(player,p); player.heading=headingFor(dx,dy,player.heading); if(Math.abs(dx)>Math.abs(dy)*.7)player.facing=dx<0?-1:1;
 player.walking=move>0;player.walkDirection={x:dx/dn,y:dy/dn};player.travel+=move;wake=true;
 return move>=dn-1e-5;
}
function arriveCottage(now,attempted=false){
 if(usePresentedCottageEntry&&door.state()==='approach'){
  if(solidVisit&&!attempted&&!(solidPortalReady()&&room.pressureReady()&&entryArt?.[21]?.span)){
   if(entryCohortWait)return;
   const ticket=roomEpoch;
   player.walking=false;wake=true;
   status.textContent='正在準備開門，你也可以先去別處。';
   const check=warmCottageEntry();entryCohortWait=check;
   doorWaitHint.showWhile(()=>entryCohortWait===check&&ticket===roomEpoch&&door.state()==='approach');
   check.then(()=>{
    if(entryCohortWait!==check||ticket!==roomEpoch||door.state()!=='approach')return;
    entryCohortWait=null;doorWaitHint.hide();
    if(!(solidPortalReady()&&room.pressureReady()&&entryArt?.[21]?.span))solidVisit=false;
    arriveCottage(performance.now(),true);
   });
   return;
  }
  warmCottageEntry();
  door.leave(now,true);if(arrivalClosePreview)touchRoute.reset();player.walking=false;player.heading=cottageEntryHeading;
  exteriorCoherent=room.pressureReady()&&!!entryArt?.[21]?.span&&!carryPreview.parked&&!Object.keys(carryPreview.body).length;
  exteriorSolid=solidVisit&&exteriorCoherent&&solidPortalReady();
  entryAction={elapsed:0,ticket:++roomEpoch,coherent:exteriorCoherent,solid:exteriorSolid};entryView=sampleCottageEntry(0,still.matches);
  entryRewind=entryReturn=null;entryCamera=entryView.camera;
  status.textContent='你在石屋門前伸手。';return;
 }
 if(!door.arrive(now,still.matches))return;
 player.walking=false;
 const turn=!still.matches&&hero.authored?benchTurnHeadings(player.heading,4):[];
 if(turn.length)doorFacing={at:now,turn};
 else{player.heading=4;doorFacing=null;}
 roomIntent=++roomEpoch;
 status.textContent='你來到石屋門前，門緩緩打開。';
}
function useCottage(now,mode=()=> 'walk'){
 if(entryAction){mode();return true;}
 warmCottageEntry();
 const next=nav.findPath(player,usePresentedCottageEntry?cottageEntryStance:cottageStep);
 if(!next)return false;
 doorWaitHint.hide();leavePatio(now);stopBench(now);keys.clear();path=next;player.locomotionMode=mode();door.approach();room.warmArrivalClose();
 holdStrapArrival();
 if(!path.length)arriveCottage(now);
 else status.textContent=player.locomotionMode==='run'?'跑向石屋門前。':'走到石屋門前。';
 return true;
}
const arrows={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
function loop(t){
 if(window.__districtOnscreen)return;
 qaHandleDistrict();
 window.__setTownMarkers?.(ready&&!room.active()&&(!canonicalStartup||document.querySelector("#town-startup").hidden));
 if(room.active()){
  entryAction=entryView=entryRewind=entryReturn=entryCamera=null;
  catGroomIdle.reset();heroNotice.reset();catStretchReturn.reset();catAlertReturn.reset();
  const blocked=!room.canCallCat();
  if(catCallButton&&catCallButton.disabled!==blocked)catCallButton.disabled=blocked;
  requestAnimationFrame(loop);return;
 }
 const dt=last==null?0:Math.min(.05,(t-last)*.001);last=t;
 if(!catArrival)catArrival=t;
 if(!wake&&t-catArrival>6200&&!still.matches&&!bench&&!roomIntent)wake=true;
 const callBlocked=!ready||!!exitClose||!!catLap.view()||!!stretch&&!stretch.native;
 if(catCallButton&&catCallButton.disabled!==callBlocked)catCallButton.disabled=callBlocked;
 const prevPlayer={x:player.x,y:player.y,heading:player.heading,walking:player.walking};
 player.walking=false;
 if(exitClose){
  exitCloseFrame=sampleExteriorExitClose(Math.max(0,t-exitClose.at),{reduced:still.matches||document.hidden});
  const {x,y,heading,stage}=exitCloseFrame;
  if(stage==='recovery-step')player.travel+=Math.hypot(x-player.x,y-player.y);
  const settleAtCurrentFoot=stage==='done'&&(still.matches||document.hidden);
  const settledHeading=stage==='done'?prevPlayer.heading:heading;
  Object.assign(player,{...(settleAtCurrentFoot?{}:{x,y}),heading:settledHeading,walking:stage==='recovery-step'});wake=true;
  if(stage==='done'){door.closeFrom(0,t);exitClose=null;exitCloseFrame=null;}
 }
 const strapRelease=heroStrapIdle.recover(t,{requested:!!(path.length||keys.size),
  snap:still.matches||document.hidden||!!heroPet.active()});
 heroStrapReleasing=!!strapRelease;
 const noticeRelease=heroNotice.recover(t,{requested:!!(path.length||keys.size),snap:still.matches||document.hidden||!!heroPet.active()});
 if(bench?.state==='standing'&&(still.matches||t-bench.at>=(bench.from??benchSitDuration))){
  const reseat=bench.reseat;bench=null;
  if(reseat){if(path.length)bench={state:'approach'};else seatBench(t);}
 }
 if(bench?.state==='turning'){
  const i=Math.max(0,Math.floor((t-bench.at)/benchTurnStepMs));
  if(still.matches||i>=bench.turn.length)seatBench(t,true);
  else player.heading=bench.turn[i];
 }
 patioSeat.figure(t,player,still.matches);
 if(bench?.state==='turning'||bench?.state==='seated'||bench?.state==='standing'||['turning','seated','standing'].includes(patioSeat.phase())){
  // Ground pose stays at the reachable spot; the actor visually settles on
  // the seat without violating the collider or moving the companion anchor.
 }else if(entryReturn){
  const f=Math.min(1,(t-entryReturn.at)/350),y=entryReturn.y+(cottagePass.stepY-entryReturn.y)*f;
  player.travel+=Math.abs(y-player.y);player.y=y;player.walking=f<1;player.heading=entryReturn.wide?0:cottageDoorWatchHeading;player.walkDirection={x:0,y:1};
  if(f===1){entryReturn=null;door.closeFrom(lastDoor,t);}
 }else if(entryAction){
  entryAction.elapsed+=dt*1000;
  let point=sampleCottageEntry(entryAction.elapsed,still.matches,entryAction.wide,entryAction.solid);
  if(entryAction.wide==null&&['align','twist','cross'].includes(point.phase)){
   entryAction.wide=!entryArt?.[21]?.span||Object.keys(carryPreview.body).length>0;
   if(entryAction.wide)point=sampleCottageEntry(entryAction.elapsed,still.matches,true,entryAction.solid);
  }
  if(entryAction.coherent){
   const from=cottagePass.x,offset=coherentExteriorCaseCenter-from;
   if(point.phase==='align'){
    const f=point.fraction;point={...point,x:point.x+offset*f*f*(3-2*f)};
   }else if(['twist','cross','arrived'].includes(point.phase))point={...point,x:coherentExteriorCaseCenter};
  }
  if(entryAction.solid){
   const [x,y]=solidGardenOffset(point.phase,point.door,point.fraction);
   if(x||y)point={...point,x:point.x+x,y:point.y+y};
  }
  const sideKey=exteriorEntryCel('sidestep',point.fraction,point.door);
  const extent=entryArt?.[sideKey]?.span,z=point.camera.heroScale;
  const sideFootprint=!entryAction.wide&&extent?{left:extent[0]*z,right:extent[1]*z}:{left:-34,right:34};
  const old=prevPlayer;
  if((point.phase!=='cross'&&point.phase!=='arrived')||(entryAction.coherent?coherentExteriorCrossClear:cottageEntryCrossClear)(point,point.door,sideFootprint)){
   const dx=point.x-old.x,dy=point.y-old.y,d=Math.hypot(dx,dy);
   Object.assign(player,{x:point.x,y:point.y,walking:d>1e-6,heading:cottageEntryHeadingFor(point.phase,entryAction.wide)});
   if(d>1e-6){player.travel+=d;player.walkDirection={x:dx/d,y:dy/d};}
   entryView=point;entryCamera=point.camera;
   if(point.phase==='arrived'&&!entryAction.entering){
    const ticket=entryAction.ticket;entryAction.entering=true;
    room.enter({valid:()=>ticket===roomEpoch,arrivalHeading:arrivalClosePreview?cottageDoorWatchHeading:entryAction.wide?1:cottageDoorWatchHeading,exteriorOpening:point.door,useCoherentDoor:entryAction.coherent,useSolidDoor:entryAction.solid}).catch(()=>{if(ticket===roomEpoch){cancelRoom();status.textContent=entryReturn||entryRewind?'琴房載入失敗，正退回門外。':'暫時無法開啟琴房。請重新點一次門。';doorWaitHint.show(status.textContent);}});
   }
  }
 }else if(!strapRelease&&!noticeRelease&&keys.size){
  let dx=0,dy=0;for(const k of keys){dx+=arrows[k][0];dy+=arrows[k][1];}
  const l=Math.hypot(dx,dy);if(l){
   const x=player.x,y=player.y;move({x:x+dx*22/l,y:y+dy*22/l},185*dt);
   if(dx&&dy&&player.x===x&&player.y===y){move({x:x+dx*22/l,y},185*dt);if(player.x===x)move({x,y:y+dy*22/l},185*dt);}
  }
 }else if(!strapRelease&&!noticeRelease&&path.length&&consumeWalkRoute(path,touchLocomotionSpeed(player.locomotionMode)*dt,(q,budget)=>{
  const before=player.travel,arrived=move(q,budget);
  return {arrived,spent:player.travel-before};
 })){
  if(!path.length&&door.state()==='approach')arriveCottage(t);
  if(!path.length&&patioSeat.arrive(t,player,still.matches)){player.walking=false;status.textContent='你在庭院木椅上坐了一會。';}
  if(!path.length&&bench?.state==='approach')seatBench(t);
 }
 if(entryRewind&&!entryAction){
  const f=Math.max(0,1-(t-entryRewind.at)/450);
  // Inverse smoothstep gives a continuous starting pose even when a
  // touch happens partway through the prep push-in.
  const q=.5-Math.sin(Math.asin(1-2*entryRewind.progress)/3);
  entryCamera=f>0?cottageEntryCamera(q*f,still.matches):null;
  if(f===0)entryRewind=null;
 }
 if(doorFacing){
  const i=Math.max(0,Math.floor((t-doorFacing.at)/56));
  if(still.matches||i>=doorFacing.turn.length){player.heading=4;doorFacing=null;}
  else player.heading=doorFacing.turn[i];
 }
 if(!player.walking&&!path.length)player.locomotionMode='walk';
 if(player.walking&&hero.authored){
  const dx=player.x-prevPlayer.x,dy=player.y-prevPlayer.y;
  if(Math.hypot(dx,dy)>1e-5){
   const heading=headingFor(dx,dy,prevPlayer.heading);
   if(!entryAction&&!entryReturn)player.heading=prevPlayer.walking&&keys.size===0?stableWalkHeading(heading,dx,dy,prevPlayer.heading):heading;
   const magnitude=Math.hypot(dx,dy);player.walkDirection={x:dx/magnitude,y:dy/magnitude};
  }
 }
 if(hero.authored)authoredHeroStride=heroAuthored.length===72?advanceHeroLocomotion(authoredHeroStride,player.travel,player.heading,outdoorActorScale(player.y),player.locomotionMode):advanceAuthoredStride(authoredHeroStride,player.travel,player.heading,'hero',outdoorActorScale(player.y));
 // Resolving a run destination on an airborne cel must show its next
 // authored contact at that root, without reserving another world step.
 if(path.length||keys.size||roomIntent!==null||bench||patioSeat.phase()||still.matches||player.walking||
    (heroLanding&&t-heroLanding.at>=heroRunLandingHold))heroLanding=null;
 if(canRun&&!still.matches&&player.walking&&player.locomotionMode==='run'&&!path.length&&!keys.size&&
    roomIntent===null&&!bench&&!patioSeat.phase()){
  const contact=heroRunLanding(authoredHeroStride);
  if(contact)heroLanding={...contact,at:t};
 }
 const seatReady=bench?.state==='seated'&&t-bench.at>=benchSitDuration;
 const fullLapReady=!!wholeLapArt&&!still.matches;
 const lap=catLap.sample(t,{cat:lastCat,benchSeated:seatReady&&!catGroomIdle.active()&&!catLoafIdle.active(),exitRequested:bench?.exit,
  reduced:still.matches,launch:lapLaunch,nativeEastLaunch:!!benchCoilEast,nativeWestDismount:!!benchDismountWest,fullArt:fullLapReady,wholeLandingReady:wholeLapArt?.length>=20,lap:benchLapSupport(player.x,fullLapReady)});
 let c;
 const seatedView=!path.length&&!keys.size&&!player.walking&&!roomIntent&&patioSeat.settledView(t);
 // The actual chair art is drawn at this seated root, not at the wider
 // approach coordinate. Do not start a new stop if the cat is already beside
 // or in front of the chair, even if the patio stays open for a long time.
 const catSeatView=seatedView?{...seatedView,hidden:seatedPatioHidesCat(seatedView,lastCat)}:null;
 const previousPatioCat=patioCatFrame,patioGround=patioCatTrial?companion.view():null;
 if(patioCatTrial){
  patioCatFrame=patioCat.sample(t,{seat:seatedView,cat:patioGround,options:()=>patioCatTargets(seatedView,t),
   walkable:p=>nav.isWalkable(p.x,p.y),
   blocked:patioCatTapCancel||!!lap||!!stretch||!!petLead||heroPetRouteActive||heroPet.active()||companion.behavior().mode==='called',
   hardReset:document.hidden||!!entryAction||!!exitClose,reduceMotion:still.matches,approachFailed:patioCatApproachFailed});
  patioCatApproachFailed=false;patioCatTapCancel=false;
 }
 if(patioAfterLap&&previousPatioCat?.holdHero&&!patioCatFrame?.holdHero){
  const resume=patioAfterLap;patioAfterLap=null;queueMicrotask(resume);
 }
 const onPatio=patioCatFrame&&patioCatFrame.phase!=='approach';
 if(patioCatFrame?.phase!=='approach')patioCatRoute=null;
 if(onPatio){
  c={...patioGround,...patioCatFrame,walking:false,placeAboveBench:true,seatId:patioCatFrame.surfaceId};
  const u=patioCatFrame.poseProgress;
  if(patioCatFrame.phase==='up')c.takeoff={heading:2,cel:patioCatTakeoffCel(u)};
  if(patioCatFrame.phase==='down')c.dismount={heading:u<.10?0:u<.20?7:6,cel:u<.10?0:u<.20?1:u<.30?2:u<.70?3:4};
 }else if(patioCatFrame?.phase==='approach'){
  patioCatRoute??=nav.findPath(patioGround,patioCatFrame.goal);
  if(!patioCatRoute)patioCatApproachFailed=true;
  else{
   const step=companion.stepToward(patioCatRoute[0]??patioCatFrame.goal,dt);
   patioCatApproachFailed=step.blocked;
   if(step.finished)patioCatRoute.shift();
   c=step.cat;
  }
 }
 if(lap?.phase==='release'){
  if(companion.rebase(lap.release,lap.travel)){
   c=companion.view();
   if(Number.isInteger(lap.cancelHeading))catHeading=lap.cancelHeading;
  }
 }else if(lap)c=lap;
 if(bench?.exit&&(lap?.phase==='release'||canRiseWhileLapSettles(lastCat,lap))){
  bench={state:'standing',at:t,reseat:bench.reseat};status.textContent='你從長椅站起來。';
 }
 let manual=null,manualExit=-1;
 if(stretch?.native){
  if(player.walking||path.length||keys.size||roomIntent||companion.behavior().mode==='called'||still.matches||document.hidden){
   manualExit=lastCat.standingStretchCel;
   stretch=null;
  }else{
   manual=manualCatStretchPose(t,stretch.at,stretch.heading,standingStretch.timing);
   if(manual.finished){manual=null;stretch=null;}
  }
 }
 const pettingCat=heroPetRouteActive||heroPet.active()||!!autoPetTurn;
 const catDeparting=!!petLead||player.walking||path.length>0||keys.size>0||!!stretch||!!lap||
  !!bench||roomIntent!==null||!!patioSeat.phase()||companion.behavior().mode==='called'||pettingCat;
 // Swap the timeline and its artwork together, without changing a pose
 // already on screen if a slow connection delivers the extension late.
 if(pendingExtendedRestArt&&!catLoafIdle.active()){
  outdoorRestArt=pendingExtendedRestArt;
  pendingExtendedRestArt=null;
  catLoafIdle=createCatExtendedRest();
 }
 const restCel=catLoafIdle.sample(t,{
  seated:!!loafArt&&catGroomIdle.seated(),
  fullBodySequence:!!outdoorRestArt,
  departing:catDeparting||catHeading!==1,
  hardReset:still.matches||document.hidden,
 });
 if(restCel>=0)catGroomIdle.handOffSeated(t);
 const pauseForGroom=catGroomIdle.active();
 let groomCel=-1;
 if(pauseForGroom)
  groomCel=catGroomIdle.sample(t,{heading:catHeading,departure:catDeparting,hardReset:still.matches||document.hidden},catGroomAssets?.frame);
 // Keep the existing pursuit state; only hold its integration until the
 // planted recovery reaches standing. No rebase, reset or replan here.
 const stretchRecovery=catStretchReturn.sample(t,{
  from:manualExit>=0?manualExit:catStretchIdle.active()?lastCat.standingStretchCel:-1,requested:catDeparting||manualExit>=0,
  snap:still.matches||document.hidden||!!lap||pettingCat,
 });
 const alertRecovery=catAlertReturn.sample(t,{
  from:catAlertIdle.active()?lastCat.alertCel:-1,requested:catDeparting,
  snap:still.matches||document.hidden||!!lap||!!heroPet.active(),
 });
 const stretchStill=(catStretchIdle.active()||catAlertIdle.active())&&!catDeparting&&!still.matches&&!document.hidden;
 let pondLift=catPondWatch.recover(t,{
  requested:player.walking||path.length>0||keys.size>0||companion.behavior().mode==='called',
  // Do not defer safety sidesteps, capture at the bench, door, or the
  // direct pet interaction. The watch and its lift never own input.
  snap:still.matches||document.hidden||pettingCat||!!lap||!!bench||!!patioSeat.phase()||
   roomIntent!==null||Math.hypot(player.x-lastCat.x,player.y-lastCat.y)<40&&
   !(companion.behavior().mode==='return'&&!catDeparting&&!lastCat.walking&&lastCat.body?.action==='pond-lift'),
 });
 const eastLickBody=eastLickRelease.sample(t,{
  requested:!!(player.walking||path.length||keys.size||companion.behavior().mode==='called'),from:catEastLickCel(lastCat.body?.action==='lick'?lastCat.body:null,catHeading),
  snap:!eastCatLickPoses||still.matches||document.hidden||pettingCat||!!lap||!!bench||!!patioSeat.phase()||
   roomIntent!==null||Math.hypot(player.x-lastCat.x,player.y-lastCat.y)<40,
 });
 const patioPhase=patioSeat.phase();
 const benchPhase=bench?.state;
 const catMayYield=!stretch&&!roomIntent&&(!benchPhase||benchPhase==='approach')&&(!patioPhase||patioPhase==='approach');
 const catWalkingFree=catMayYield&&!benchPhase&&!patioPhase;
 const recallCanTurn=!player.walking&&!path.length&&!keys.size&&!roomIntent&&!still.matches&&!document.hidden&&companion.behavior().mode==='called';
 if(!recallCanTurn)catRecallPivot.reset();
 const beforeRecallStep=recallCanTurn?(root,aim)=>{
  const heading=catRecallPivot.sample(t,catHeading,root,aim);
  if(heading===null)return true;
  catHeading=heading;
  return false;
 }:undefined;
 const roamAllowed=!window.__townDistrictLoading?.()&&catWalkingFree&&!path.length&&!keys.size&&!still.matches;
 const canRoamTurn=roamAllowed&&!catDeparting&&!document.hidden&&!!catAuthored;
 if(!canRoamTurn||companion.behavior().mode!=='return')catRoamReturn.reset();
 const pondReturnFree=canFinishAutonomousPondWatch({
  departing:catDeparting,walking:player.walking,route:path.length,input:keys.size,
  sceneChange:roomIntent!==null,reduced:still.matches,hidden:document.hidden
 });
 const beforeOutingReturn=canRoamTurn?(root,aim)=>{
  if(catPondWatch.holding()){
   // Let a genuine gaze finish before this autonomous return. Yielding
   // and fresh player input already execute before this autonomous step.
   if(pondReturnFree)return false;
   pondLift=catPondWatch.recover(t,{requested:true});
   if(pondLift)return false;
  }
  const heading=catRoamReturn.sample(t,catHeading,root,aim);
  if(heading===null)return true;
  catHeading=heading;
  return false;
 }:undefined;
 if(c==null&&petLead){
  const step=companion.stepToward(petLead.goal,dt);
  c=step.cat;
  if(step.finished||step.blocked)petLead={...petLead,finished:step.finished,blocked:step.blocked};
 }
 if(c==null){
  if(groomCel>=0||restCel>=0||pettingCat||stretchStill||stretchRecovery>=0||alertRecovery>=0||manual||pondLift||eastLickBody||!wake)c=companion.view();
  // Prefer the original foreground yield; if blocked, safety is more important than a visible pose.
  else c=(catMayYield?(companion.yieldTo(player,dt,{visibleOnly:true})??companion.yieldTo(player,dt,{aheadLimit:115,sideLimit:38})):null)??
   companion.follow(player,dt,{roamAllowed,preferRest:useExtendedRest&&!!outdoorRestArt&&!catDeparting,restFacing:catHeading===1,beforeStep:beforeRecallStep,beforeOutingReturn,seatedView:catSeatView,
    standingFaceHidden:roamAllowed&&!catDeparting&&companion.behavior().mode==='follow'&&
     carryMode==='attached'&&fullyCoveredSideFace(lastCat,player)});
 }
 let autoPetTurnDone=false;
 if(autoPetTurn){
  if(c.walking||player.walking||path.length||keys.size||roomIntent||still.matches||document.hidden||
     Math.hypot(c.x-autoPetTurn.cat.x,c.y-autoPetTurn.cat.y)>1||!nav.lineClear(player,c))autoPetTurn=null;
  else{
   const i=Math.floor((t-autoPetTurn.at)/75);
   catHeading=autoPetTurn.headings[Math.min(i,autoPetTurn.headings.length-1)];
   if(i>=autoPetTurn.headings.length){autoPetTurn=null;autoPetTurnDone=true;}
  }
 }
 if(c.walking){
  const dx=c.x-(previousPatioCat?.groundY!=null?patioGround.x:lastCat.x),dy=c.y-(previousPatioCat?.groundY!=null?patioGround.y:lastCat.y),heading=headingFor(dx,dy,catHeading);
  catHeading=catAuthored&&lastCat.walking?stableWalkHeading(heading,dx,dy,catHeading):heading;
 }
 if(manual)catHeading=manual.heading;
 if(catAuthored)authoredCatStride=advanceAuthoredStride(authoredCatStride,c.travel,catHeading,'cat',outdoorActorScale(c.y));
 // Keep the final settled cat root. A lifted side-profile passing paw
 // should show its next authored contact after a walk as well as a run.
 // Any newer input wins before this purely visual settling pose.
 const clearingBrake=c.walking||player.walking||path.length||keys.size||pettingCat||lap||bench||patioCatFrame||
  patioSeat.phase()||roomIntent!==null||still.matches||document.hidden||companion.behavior().mode!=='follow';
 if(clearingBrake||catBrake&&t-catBrake.at>=catBrakeMs)catBrake=null;
 if(!clearingBrake&&catAuthored&&lastCat.walking){
  const contact=catBrakePose(authoredCatStride,catHeading);
  if(contact)catBrake={...contact,at:t};
 }
 c.followedRun=c.walking&&(player.locomotionMode==='run'||!player.walking&&lastCat.followedRun);
 if(catBrake)c.brake=catBrake;
 lastCat=c;c.heading=c.dismount?.heading??c.takeoff?.heading??(onPatio?patioCatFrame.heading:null)??(c.placeAboveBench?1:catHeading);
 if(autoPetTurnDone)tryHeroPet(t,{autonomous:true});
 if(petLead?.finished||petLead?.blocked){
  const ready=petLead.finished;petLead=null;
  if(ready){catHeading=1;c.heading=1;tryHeroPet(t);}
 }
 const groomingAllowed=wake&&!c.walking&&!catDeparting&&!still.matches&&!document.hidden&&companion.behavior().mode==='follow';
 const frontRoom=!!standingStretch&&c.heading===1&&nav.lineClear(c,{x:c.x+25,y:c.y})&&
  (c.walking||!groomingAllowed||outdoorStretchReadable(c));
 c.loafCel=lap?(lap.loafCel??-1):restCel;
 const standingAllowed=!catPondWatch.holding()&&stretchRecovery<0&&alertRecovery<0&&restCel<0&&groomingAllowed&&!pauseForGroom&&c.heading===1;
 const standAction=catStandChoice.sample(standingAllowed,frontRoom,!!standingAlert,t);
 const wasStandingIdle=catStretchIdle.active()||catAlertIdle.active();
 const scheduledStretch=catStretchIdle.sample(t,standAction==='stretch'&&frontRoom,standingStretch?.timing);
 c.standingStretchCel=stretchRecovery>=0?stretchRecovery:manual?manual.cel:scheduledStretch;
 const scheduledAlert=catAlertIdle.sample(t,standAction==='alert',standingAlert?.timing);
 c.alertCel=alertRecovery>=0?alertRecovery:scheduledAlert;
 if(c.standingStretchCel>=0||c.alertCel>=0)catStandChoice.begin();
 else if(standingAllowed&&wasStandingIdle)catStandChoice.finish(t);
 if(!pauseForGroom)
  groomCel=catGroomIdle.sample(t,{eligible:!catPondWatch.holding()&&restCel<0&&groomingAllowed&&c.standingStretchCel<0&&c.alertCel<0,heading:c.heading,departure:catDeparting,hardReset:still.matches||document.hidden},catGroomAssets?.frame);
 c.groomCel=lap?-1:groomCel;patioLeafFrame=null;patioPawContact=false;
 if(eastLickBody){c.body=eastLickBody;catIdleMotion.sample(t,false);}
 c.body??=catIdleMotion.sample(t,wake&&!c.walking&&!stretch&&!lap&&!still.matches&&!pettingCat&&c.groomCel<0&&c.standingStretchCel<0&&c.alertCel<0&&c.loafCel<0);
 if(catGroomAssets&&c.heading===1&&c.body.action==='wash')c.body=null;
 if(onPatio){
  c.body=null;c.alertCel=-1;c.standingStretchCel=-1;c.loafCel=-1;c.groomCel=-1;
  if(patioCatFrame.pose==='rest'){
   const elapsed=patioCatFrame.poseProgress*patioCatFrame.maxHold;
   c.loafCel=elapsed<780?catLapLoafCel('settle',elapsed):catLapLoafCel('lap',elapsed-780);
  }
  if(patioCatFrame.pose==='play'){
   const play=patioPlayAt(patioCatFrame.poseProgress*tabletopPlayMs);
   c.patioPlayCel=play.cel;patioLeafFrame=play.leaf;patioPawContact=play.pawContact;
  }
  if(patioCatFrame.pose==='groom'){
   const elapsed=patioCatFrame.poseProgress*patioCatFrame.maxHold;
   const frame=catGroomAssets.frame(elapsed);
   c.groomCel=frame>=0?frame:14;
   if([7,9,10,21,22,28,29].includes(c.groomCel))faceWashCadence.sawContact(t);
  }
 }
 const outingWatch=companion.behavior();
 const restingAtOuting=outingWatch.mode==='explore'&&outingWatch.outing&&!c.walking&&
  Math.hypot(c.x-outingWatch.outing.x,c.y-outingWatch.outing.y)<=1;
 const canFinishPondWatch=catPondWatch.holding()&&outingWatch.mode==='return'&&!c.walking&&
  pondReturnFree;
 const mayWatch=batch&&!!catAuthored&&(groomingAllowed||canFinishPondWatch||
  (wake&&restingAtOuting&&!catDeparting&&!still.matches&&!document.hidden))&&inPondWatchArea(c)&&
  (catPondWatch.holding()||c.body?.action!=='lick')&&c.groomCel<0&&c.standingStretchCel<0&&c.alertCel<0&&c.loafCel<0;
 const fishAt=batchMotionOrigin===null?0:Math.floor((t-batchMotionOrigin)*0.06)/0.06;
 const watch=catPondWatch.sample(t,{eligible:mayWatch&&!pondLift,cat:c,fish:mayWatch?fish.visibleCenters(fishAt):[]});
 catWatchingPond=watch?.target??null;
 if(watch||pondLift){const pose=watch??pondLift;c.heading=catHeading=pose.heading;c.body=pose.body;}
 if(stretch&&!stretch.native&&(c.walking||player.walking||stretchFrame(Math.max(0,t-stretch.at),petStretch.length)<0))stretch=null;
 const stretchPose=stretch&&!stretch.native?stretchFrame(Math.max(0,t-stretch.at),petStretch.length):-1;
 const figure=patioSeat.figure(t,benchFigure(t),still.matches);
 if(batch&&!heroPetJob&&!player.walking&&!path.length)warmHeroPet();
 const petClear=(heroPetRouteActive||heroPet.active())&&!player.walking&&!path.length&&!keys.size&&!lap&&!stretch&&!bench&&!patioSeat.phase()&&nav.lineClear(figure,c);
 if(heroPetRouteActive&&!path.length&&!player.walking&&!catGroomIdle.active()&&!catLoafIdle.active()&&alertRecovery<0){
  heroPetRouteActive=false;
  const studyHold=autoPetStudy;autoPetStudy=0;
  if(petClear&&heroPet.begin(t,figure,c,{studyHold,clear:true,reduced:still.matches,wholeStroke:!!heroPetStrokeAtlas,strokeVisible:points=>points.every(p=>!objectAt(p.hand.x,p.hand.y,excludedBatchFootprints,activePatio)&&!objectAt(p.head.x,p.head.y,excludedBatchFootprints,activePatio))}))status.textContent=studyHold?'你蹲下來看橘白貓。':'你輕輕摸了摸橘白貓。';
 }
 const wasStudying=heroPetPose?.studying;
 heroPetPose=heroPet.sample(t,figure,c,{clear:petClear,reduced:still.matches||document.hidden});
 if(wasStudying&&heroPetPose?.contact)status.textContent='你輕輕摸了摸橘白貓。';
 const petLean=catPetResponse.sample(t,{
  enabled:!!catAuthored&&c.heading===1&&!c.walking&&!still.matches&&!document.hidden,
  touching:!!heroPetPose?.contact&&!heroPetPose.stroke,withdrawing:heroPetPose?.frame===4,
 });
 if(petLean)c.body=petLean;
 const backStroke=catBackPetPose(heroPetPose?.stroke);if(backStroke)c.body=backStroke;
 const idleEligible=!entryAction&&!exitClose&&!heroLanding&&roomIntent===null&&bench?.state!=='turning'&&patioSeat.phase()!=='turning'&&!heroPet.active()&&!heroPetRouteActive&&!autoPetTurn&&wake&&!player.walking&&!path.length&&figure.seat==null&&!still.matches;
 if(idleEligible&&batch&&heroAuthored?.length===72)warmHeroStrap();
 if(heroPetPose){heroStrapIdle.reset();heroStrapReleasing=false;}
 // Looking for a sightline has no consumer while an actor is moving,
 // seated, or using the alternate detached-case preview.
 const noticeAvailable=idleEligible&&batch&&carryMode==='attached';
 const nearbyCat=noticeAvailable?heroNoticeTarget(figure,c):null;
 const target=nearbyCat&&nav.lineClear(figure,c)?nearbyCat:null;
 if(noticeAvailable){
  if(target?.heading===1){
   if(!heroNoticeJob)warmHeroNotice();
   warmSEGazeBlink();
  }
  if(target?.heading===5&&!heroNoticeNWJob)warmHeroNoticeNW();
  if(target?.heading===2){
   if(!still.matches)warmEastGazeBlink();
   if(!heroNoticeEJob)warmHeroNoticeE();
   if(c.heading===6&&!westCatGreetJob)warmWestCatGreet();
  }
 }
 const noticeBody=noticeRelease??heroNotice.sample(t,{enabled:noticeAvailable&&!!heroAuthored&&!heroStrapIdle.active()&&!document.hidden&&!bench&&!roomIntent,target,origin:figure.heading,hasDip:!!heroNoticeAtlas,hasNWDip:!!heroNoticeNWAtlas,hasEDip:!!heroNoticeEAtlas});
 // A full downward look can flow straight into the crouch while the
 // same cat is still safely reachable. If not, keep the normal recovery.
 const lookHeld=heroNotice.takeFullDwell(),lookFinished=heroNotice.takeCompletedLook();
 if((lookHeld||lookFinished)&&target&&!keys.size&&!catGroomIdle.active()&&!catLoafIdle.active()&&tryHeroPet(t,{autonomous:true}))
  heroNotice.recover(t,{snap:true});
 if(westCatGreetPoses&&!still.matches&&!document.hidden&&!pettingCat&&!lap&&!bench&&!roomIntent){
  const greet=catWestGreetPose(noticeBody,figure,c,(a,b)=>nav.lineClear(a,b));
  if(greet)c.body=greet;
 }
 const strapBody=strapRelease??heroStrapIdle.sample(t,{eligible:!noticeBody&&idleEligible&&!!heroStrapAtlases[figure.heading]&&document.visibilityState!=='hidden',heading:figure.heading});
 const breath=heroIdleMotion.sample(t,idleEligible&&!strapBody&&!noticeBody);
 const idleWeight=heroStrapAtlases[figure.heading]?heroStrapIdle.proceduralWeight(t):1;
 heroStrapNeutral=idleEligible&&!strapBody&&idleWeight===0;
 const groundedBreath=idleWeight===1?breath:idleWeight===0?neutralIdle:
  {...breath,key:breath.key+'@'+idleWeight,x:breath.x*idleWeight,y:breath.y*idleWeight};
 const heroBody=heroPetPose??strapBody??noticeBody??groundedBreath;
 activeChairAnticipation=figure.chairAnticipation??null;
 lapAffectionFrame=lapAffection.sample(t,{
  phase:lap?.phase,poseStyle:lap?.wholeLapStyle,
  enabled:!!lapAffectionArt&&!!lap?.wholeLapStyle&&bench?.state==='seated'&&!still.matches&&!document.hidden,
 });
 const openAffectionPose=lapAffectionFrame?lapAffectionArt[lapAffectionFrame.index]:null;
 const narrowSide=['cross','arrived'].includes(entryView?.phase)&&!entryAction?.wide;
 const backingSide=entryReturn&&!entryReturn.wide&&entryArt;
 entryDoorCel=entryArt&&!document.hidden&&!carryPreview.body[figure.heading]?
  backingSide?(still.matches?21:exteriorEntryCel('sidestep',entryReturn.from*(1-Math.min(1,(t-entryReturn.at)/350)),entryReturn.door)):
  narrowSide?(still.matches?21:exteriorEntryCel('sidestep',entryView.fraction,entryView.door)):
  entryView&&!still.matches?exteriorEntryCel(entryView.phase,entryView.fraction,entryView.door):-1:-1;
 const entryArtPose=exitCloseFrame?exteriorExitArt?.[exitCloseFrame.cel]:entryArt?.[entryDoorCel];
 const blink=blinkClock(t,{reduced:still.matches,hidden:document.hidden});
 if(idleEligible&&figure.heading===1&&heroStrapAtlases[1]&&carryMode==='attached')seStrapBlinkBank.warm();
 const seStrapBlinkPose=!figure.walking&&!entryArtPose&&!carryPreview.body[figure.heading]?
  seStrapBlinkBank.pose(heroBody,figure.heading,blink):null;
 seStrapBlink=seStrapBlinkPose?blink:-1;
 const eastGazeBlinkPose=blink>=0&&heroBody?.action==='notice'&&heroBody.heading===2&&
  Number.isInteger(heroBody.frame)&&heroNoticeEAtlas&&!figure.walking&&figure.seat==null?eastGazeBlinkAtlas?.[heroBody.frame*2+blink]:null;
 eastGazeBlink=eastGazeBlinkPose?blink:-1;
 const seGazeBlinkPose=blink>=0&&heroBody?.action==='notice'&&heroBody.heading===1&&
  Number.isInteger(heroBody.frame)&&heroNoticeAtlas&&!figure.walking&&figure.seat==null?seGazeBlinkAtlas?.[heroBody.frame*2+blink]:null;
 seGazeBlink=seGazeBlinkPose?blink:-1;
 // The complete new cels include their own lid and gaze phases. Keep legacy blink only with its matching fallback body.
 if(lapAffectionArt&&!lapRedrawIntrinsicEyes&&!still.matches&&lap?.wholeLapStyle&&lap.phase==='lap')warmLapActingBlink();
 const lapActingBlinkPose=!lapRedrawIntrinsicEyes&&blink>=0&&lapAffectionFrame&&lapAffectionFrame.action!=='interrupt'?
  lapActingBlinkAtlas?.get(lapAffectionFrame.index*2+blink):null;
 lapActingBlink=lapActingBlinkPose?blink:-1;
 const affectionPose=lapActingBlinkPose??openAffectionPose;
 lapPairedFace=lapRedrawIntrinsicEyes&&affectionPose&&lap?.phase==='lap'?
  {pose:affectionPose,root:{x:figure.x,y:figure.y},zoom:outdoorActorScale(figure.groundY??figure.y),style:lap.wholeLapStyle}:null;
 if(!still.matches&&(heroPetRouteActive||heroPetPose?.stroke))petStrokeBlinkBank.warm();
 petStrokeBlink=heroPetPose?.stroke&&figure.seat==null&&!figure.walking&&petStrokeBlinkBank.ready?blink:-1;
 const directionBank=blinkBanks[figure.heading];
 const ordinaryBlink=directionBank?.supports(player.walking)&&figure.seat==null&&activeChairAnticipation==null&&!heroLanding&&
  !roomIntent&&!entryView&&!entryReturn&&!entryArtPose&&!affectionPose&&
  !carryPreview.body[figure.heading]&&!['notice','strap','pet'].includes(heroBody?.action)&&!heroBody?.key?.startsWith('pet:');
 if(!still.matches&&ordinaryBlink&&(figure.heading!==1||wake)&&heroAuthored?.length===72)directionBank.warm();
 outsideBlink=ordinaryBlink&&directionBank.ready?blink:-1;
 // Complete neutral bench cel only. The separate paired cat/person acting
 // scene still owns its whole figure during the affectionate stroke.
 const poisedBench=bench?.state==='seated'&&figure.seat===2&&!path.length&&!roomIntent&&
  !entryView&&!affectionPose&&(!lap||lap.phase==='lap');
 if(!still.matches&&bench?.state)warmBenchBlink();
 benchBlink=poisedBench&&benchBlinkFrames?blink:-1;
 const benchBlinkPose=benchBlinkFrames?.[benchBlink];
 const heroDraw={...figure,affectionPose,entryArtPose,eastGazeBlinkPose,seGazeBlinkPose,seStrapBlinkPose,petStrokeBlink,benchBlinkPose,blink:outsideBlink,entryScale:entryCamera?.progress>0?entryCamera.heroScale+(entryRewind?outdoorActorScale(figure.y)-outdoorActorScale(cottageStep.y):0):null,entryCross:!!entryReturn||entryAction&&['cross','arrived'].includes(entryView?.phase),heading:heroBody?.action==='notice'?heroBody.heading:figure.heading,body:heroBody,landing:heroLanding};
 const heroPoseKey=hero.authored?frameFromStride(player.heading,authoredHeroStride,player.walking):walkingFrame(player.travel,hero.stride,2);
 const fpsPose=player.walking&&!still.matches?player.locomotionMode+':'+player.heading+':'+heroPoseKey:null;
 const key=[outsideBlink,benchBlink,petStrokeBlink,lapActingBlink,eastGazeBlink,seGazeBlink,seStrapBlink,player.x,figure.x,figure.y,figure.seat,figure.seatId,figure.chairAnticipation,player.heading,player.walking,player.locomotionMode,heroPoseKey,heroLanding?.frame,c.x,c.y,c.heading,c.walking,(pet.authored?frameFromStride(c.heading,authoredCatStride,c.walking):walkingFrame(c.travel,pet.stride,2)),stretchPose,c.brake?.frame,c.landingStride?.frame,c.takeoff?.cel,c.dismount?.cel,c.wholeLapCel,c.groomCel,c.standingStretchCel,c.alertCel,c.loafCel,still.matches,c.placeAboveBench,c.body?.key??'0',!!carryPreview.body[figure.heading],!!carryPreview.parked,heroBody?.key??'0',lapAffectionFrame?.index,entryView?.phase,entryDoorCel,entryView?.fraction,entryCamera?.zoom,exitCloseFrame?.cel].join('|');
 if(batch){
  // The browser timestamp also includes loading time. Start wind from
  // the parked pose instead of jumping to a late gust on the first frame.
  if(still.matches)batchMotionOrigin=null;
  else batchMotionOrigin??=t;
  const at=batchMotionOrigin===null?0:Math.floor((t-batchMotionOrigin)*0.06)/0.06;
  const doorFrame=exitCloseFrame?.opening??entryView?.door??entryReturn?.door??door.advance(t,still.matches);
  const frame=at-batchLast>16.6||key!==lastDraw||doorFrame!==lastDoor;lastDoor=doorFrame;
  if(roomIntent!==null&&doorFrame===1){
   const ticket=roomIntent;roomIntent=null;
   room.enter({valid:()=>ticket===roomEpoch}).catch(()=>{if(ticket===roomEpoch)status.textContent='暫時無法開啟琴房。你可以再點一次屋門。';});
  }
  if(!entryReturn&&!entryRewind&&status.textContent==='琴房載入失敗，正退回門外。'){
   status.textContent='暫時無法開啟琴房。請重新點一次門。';doorWaitHint.show(status.textContent);
  }
  if(frame){
   batchLast=at;lastDraw=key;
   paintRunningBatchGround(at,doorFrame,dt);
   if(!exteriorSolid&&entryArtPose?.palm&&(entryView?.phase==='contact'||entryView?.phase==='push')){
    const pressure=entryView.phase==='contact'?Math.min(1,entryView.fraction*5):1;
    const contact=exteriorCoherent?exteriorPressureContacts(doorFrame)[0].screen:exteriorEntryGrip(doorFrame);
    doorArt.paintPalmContact(cx,doorFrame,entryArtPose,contact,entryCamera.heroScale,pressure,exteriorCoherent?coherentExteriorOakColumn:undefined);
   }
   // Keep the same 980 ms fish pose for fresh and toggled reduced motion.
   fish.advance(at);
   fish.paint(cx);
   fishSurfaceWake?.paint(cx,at);
   cx.save();cx.clip(waterClip);batchPondPlants.lilies.paint(cx,at);cx.restore();
   paintGroundTouchGoal(cx,activeGroundTouchGoal());
   // Match the character depth order without giving the case any actor behavior.
   let caseDrawn=!carryPreview.parked;
   // Room actions, movement, follow and seating use the original game state.
   // Only two actors: keep the stable hero-first tie without allocating a sort list each frame.
   const catFirst=(Number(!!heroDraw.placeAboveBench)-Number(!!c.placeAboveBench)||
    (heroDraw.drawDepth??heroDraw.groundY??heroDraw.y)-(c.drawDepth??c.groundY??c.y))>0;
   for(let actorSlot=0;actorSlot<2;actorSlot++){
    const drawsCat=catFirst===(actorSlot===0),actor=drawsCat?c:heroDraw,layer=drawsCat?pet:hero;
    if(!caseDrawn&&(actor.drawDepth??actor.groundY??actor.y)>=outdoorCaseAnchor.y){
     paintParkedCase(cx,carryPreview.parked,outdoorCaseAnchor);caseDrawn=true;
    }
    if(drawsCat)paintPatioLeaf();
    if(drawsCat&&affectionPose)continue;
    paintOutdoorDepthActor(layer,actor,t,at,doorFrame);batchFurniture?.occlude(cx,actor);
    if(drawsCat&&actor.body?.action==='pond-watch')catPondWatch.markBendPainted(t);
    if(actor.y<batchOak.root.y-24&&actor.x<445&&actor.x>100){batchOak.paintTrunk(cx);batch.paintOakRootLeaves(cx,at);}
    if(actor.x>1550&&actor.y<batchOutdoors.edge.roots.tree.y-20)batchOutdoors.edge.paintTrunk(cx);
    batch.occludeCottageBench(cx,actor);
   }
   if(!caseDrawn)paintParkedCase(cx,carryPreview.parked,outdoorCaseAnchor);
   if(heroPetPose?.stroke){const cel=heroPetPose.stroke.frame;
    paintStrokeHand(cx,heroPetStrokeAtlas[cel],heroDraw,outdoorActorScale(heroDraw.y),cel);
   }
   // Leaves above the path are one foreground pass; never let a depth
   // correction for the bare trunk obscure a leaf again.
   batchOak.paintCanopy(cx,at);batchOutdoors.edge.paintCanopy(cx,at);
   batchSun?.paintDust(cx,at);
   composeEntryCamera(entryCamera);
   if(patioPawContact&&patioLeaf&&(patioLeafFrame?.alpha??0)>.01&&
      !affectionPose&&outdoorRestArt?.[c.patioPlayCel])patioCat.markPawVisible();
  }
  if(frame)exitSettlementDrawn=true;
  sampleFps(t,frame,fpsPose,"outdoor",player.walking);
  heroPet.takeReady()?.();
  requestAnimationFrame(loop);return;
 }
 // Rejoining after reduced motion begins from the original pixels, not
 // a stale gust phase accumulated while the animation was invisible.
 if(still.matches!==treeMotionReduced){
  treeMotionReduced=still.matches;fish.reset();plantWind.clear();pondPixels.clear();air.clear();lilies.clear();
  treeStart=treeMotionReduced?null:t;
  treeFrameAt=-Infinity;
 }
 if(!treeMotionReduced)treeStart??=t+420;
 let treeChanged=false;
 const movingTree=!treeMotionReduced&&t>treeStart;
 if(movingTree&&t-treeFrameAt>=1000/24){
  treeWind??=makeTreeWind(original,buffer);
  const start=performance.now(),elapsed=t-treeStart,wind=treeWind.advance(elapsed);treeCost=performance.now()-start;
  const {bough}=wind??treeBreeze(elapsed);pondWind=bough;roadCast=wind?.roadCast??null;pondPixels.advance(elapsed,wind);
  rightTree??=makeRightTreeWind(original,buffer);rightTree.advance(elapsed,bough);rightTreeFrames++;hosta.advance(elapsed);
  fish.advance(elapsed);
  lilies.advance(elapsed,bough);
  plantWind.advance(elapsed,bough);air.advance(elapsed,bough);
  treeFrameAt=t;treeChanged=true;treePaints++;
 }else if(treeVisible&&!movingTree)treeChanged=true;
 treeVisible=movingTree&&treeWind!==null;
 if(treeVisible){ const waterUpdated=pondPixels.consume(),plantUpdated=plantWind.consume();if(waterUpdated||plantUpdated)treeChanged=true;}
 const doorFrame=door.advance(t,still.matches),doorChanged=doorFrame!==lastDoor;
 lastDoor=doorFrame;
 if(roomIntent!==null&&doorFrame===1){
  const ticket=roomIntent;roomIntent=null;
  room.enter({valid:()=>ticket===roomEpoch}).catch(()=>{if(ticket===roomEpoch)status.textContent='暫時無法開啟琴房。你可以再點一次屋門。';});
 }
 const drawRoad=()=>{const pass=wake?roadWalk:roadRest;pass.render(treeVisible?treeFrameAt:0,treeVisible?roadCast:null);pass.paint(cx);};
 const waves=()=>pondWaves.paint(cx,{elapsed:Math.max(0,treeFrameAt-treeStart),wind:pondWind,clip:waterClip,ambient:treeVisible});
 const touchesWind=a=>[crownPatch,shadePatch,rightCrownPatch,rightShadePatch,hostaBounds,...plantWind.dirty,...atmosphereBounds].some(p=>a.x+115>=p.x&&a.x-115<=p.x+p.width&&
   a.y+10>=p.y&&a.y-165<=p.y+p.height);
 let painted=false;
 if(!doorChanged&&treeChanged&&treeVisible&&(!wake||(key===lastDraw&&!touchesWind(figure)&&!touchesWind(c)))){
  painted=true;
  const ground=wake?backdrop:furnished;
  for(const {x,y,width:w,height:h} of [...atmosphereBounds,...plantWind.dirty.filter(p=>p.depthLayer||p.restoreLayer)])cx.drawImage(ground,x,y,w,h,x,y,w,h);
  pondPixels.paint(cx);fish.paint(cx);waves();lilies.paint(cx);treeWind.paint(cx);rightTree?.paint(cx);hosta.paint(cx);plantWind.paint(cx);drawRoad();patio.paintProps(cx);air.paint(cx); // Only restore and repaint owned regions.
 }else if((wake&&key!==lastDraw)||treeChanged||doorChanged){
  painted=true;lastDraw=key;
  cx.drawImage(wake?backdrop:furnished,0,0);doorArt.paint(cx,doorFrame);
  if(treeVisible){pondPixels.paint(cx);}
  fish.paint(cx);
  if(!still.matches&&treeVisible)waves();
  lilies.paint(cx);
  if(treeVisible){treeWind.paint(cx);rightTree?.paint(cx);}else hosta.advance(0);
  hosta.paint(cx);if(treeVisible)plantWind.paint(cx);
  drawRoad();
  if(treeVisible){patio.paintProps(cx);air.paint(cx);}

  if(wake){
  const order=[{actor:heroDraw,layer:hero},{actor:c,layer:pet}].sort((a,b)=>
   Number(!!a.actor.placeAboveBench)-Number(!!b.actor.placeAboveBench)||
   (a.actor.drawDepth??a.actor.groundY??a.actor.y)-(b.actor.drawDepth??b.actor.groundY??b.actor.y));
  let caseDrawn=!carryPreview.parked;
  for(const v of order){
   if(v.layer===pet&&affectionPose)continue;
   if(!caseDrawn&&(v.actor.drawDepth??v.actor.groundY??v.actor.y)>=outdoorCaseAnchor.y){paintParkedCase(cx,carryPreview.parked,outdoorCaseAnchor);caseDrawn=true;}
   paint(v.layer,v.actor,t);patio.occlude(cx,v.actor);
    if(v.layer===pet&&v.actor.body?.action==='pond-watch')catPondWatch.markBendPainted(t);
   // Reveal only the object in front of this actor. The same silhouette is
   // independent of the walkable ground and does not restrict the canopy.
   for(const o of silhouettes)if(!((v.actor.seat!=null||v.actor.placeAboveBench)&&o.id===townBench.id)&&v.actor.y<o.depth&&v.actor.x+65>=o.minX&&v.actor.x-65<=o.maxX){
    cx.save();cx.clip(o.clip);cx.drawImage(backdrop,0,0);if(o.id==='cottage')doorArt.paint(cx,doorFrame);cx.restore();
   }
  }
  if(!caseDrawn)paintParkedCase(cx,carryPreview.parked,outdoorCaseAnchor);
  }
 }
 if(painted)exitSettlementDrawn=true;
 sampleFps(t,painted,fpsPose,"outdoor",player.walking);
 heroPet.takeReady()?.();
 requestAnimationFrame(loop);
}
let catHitContext=null;
function visibleCatPixel(point,root,pose,zoom){
 const sample=benchLapCatPixel(point,root,pose,zoom);
 if(!sample)return false;
 catHitContext??=buffer(1,1).getContext('2d',{willReadFrequently:true});
 const g=catHitContext;
 g.clearRect(0,0,1,1);g.imageSmoothingEnabled=false;
 g.drawImage(pose.sheet,sample.x,sample.y,1,1,0,0,1,1);
 return g.getImageData(0,0,1,1).data[3]>=112;
}
function quietFacePixel(point,root){
 const {pose,zoom}=root,mask=quietFaceMasks.get(pose);
 if(!mask)return visibleCatPixel(point,root,pose,zoom);
 const cell=benchLapCatPixel(point,root,pose,zoom);
 if(!cell)return false;
 const [sx,sy,w]=pose.rect,bit=(cell.y-sy)*w+cell.x-sx;
 return !!(mask.charCodeAt(bit>>3)&(1<<(bit&7)));
}
let standingFaceMemo=null;
function fullyCoveredSideFace(cat,player){
 // This side profile has a known head silhouette. Only act on a quiet
 // rear-left companion that the ordinary spacing had already accepted.
 if(cat.walking||player.walking||cat.heading!==2||cat.y>player.y-9||
    player.x-cat.x<54||Math.hypot(cat.x-player.x,cat.y-player.y)>100)return false;
 const kit=quietCatStamp,body=quietHeroStamp;
 if(!body||!kit||body.x!==player.x||body.y!==player.y||kit.x!==cat.x||kit.y!==cat.y)return false;
 // Offer at most one route for this settled bearing. A blocked foreground
 // or a blink must not run the alpha and navigation probes again.
 const key=[cat.x,cat.y,player.x,player.y,player.heading].join(':');
 if(standingFaceMemo===key)return false;
 standingFaceMemo=key;
 let face=0,covered=0;
 for(const x of [16,22,27])for(const y of [-39,-33,-27]){
  const point={x:kit.x+x*kit.zoom,y:kit.y+y*kit.zoom};
  if(!quietFacePixel(point,kit))continue;
  face++;if(quietFacePixel(point,body))covered++;
 }
 return face>=4&&covered>=face*.75;
}
let patioCatOcclusionMemo=null;
function seatedPatioHidesCat(seat,cat){
 if(cat.walking||cat.y>=seat.depth||seat.y-cat.y>=95||Math.abs(cat.x-seat.x)>=54)return false;
 const heading=cat.heading??catHeading,catPose=pet.authored?.[heading],seated=seatFrames[2];
 if(!catPose||!seated)return false;
 const signature=[seat.id,cat.x,cat.y,heading].join(':');
 if(patioCatOcclusionMemo?.signature===signature)return patioCatOcclusionMemo.hidden;
 const z=outdoorActorScale(cat.y),heroZ=outdoorActorScale(player.y),[,,w,h]=catPose.rect;
 let opaque=0,covered=0;
 for(const x of [.21,.38,.55,.72,.86])for(const y of [.26,.43,.60,.77,.88]){
  const p={x:cat.x+(w*x-catPose.foot)*z,y:cat.y+(h*y-h)*z};
  if(!visibleCatPixel(p,cat,catPose,z))continue;
  opaque++;
  // The east stool uses the same authored seated cel mirrored.
  if(seat.id==='patio-chair-east')p.x=2*seat.x-p.x;
  if(visibleCatPixel(p,seat,seated,heroZ))covered++;
 }
 const hidden=opaque>2&&covered>=opaque*.59;
 patioCatOcclusionMemo={signature,hidden};return hidden;
}
function hitsRestingLapCat(point){
 if(bench?.state!=='seated'||catLap.view()?.phase!=='lap')return false;
 if(lapPairedFace){
  const {pose,root,zoom,style}=lapPairedFace,sample=benchLapCatPixel(point,root,pose,zoom);
  const reg=pose.benchRegistration;
  const px=sample&&sample.x-pose.rect[0],py=sample&&sample.y-pose.rect[1];
  const hx=reg?(px-reg.foot)/reg.ax+reg.foot:px,hy=reg?(py-reg.height-reg.by)/reg.ay+reg.height:py;
  // The lap pair replaced the separate cat in this rendered frame.
  // A miss belongs to the bench/ground, never to an invisible old cel.
  return !!(sample&&wholePairCatFacePixel(hx,hy,style)&&
    visibleCatPixel(point,root,pose,zoom));
 }
 const root=lastCat,pose=wholeLapArt?.[root.wholeLapCel]??loafArt?.[root.loafCel];
 return visibleCatPixel(point,root,pose,outdoorActorScale(root.groundY??root.y));
}
let warpedCatHitContext=null;
function hitsWarpedGroundCat(point,actor){
 const heading=actor.heading??catHeading,support=catDrawSupport?.offset??0;
 const pose=pet.authored?.[frameFromStride(heading,null,false)];
 if(!pose)return false;
 const zoom=outdoorActorScale(actor.groundY??actor.y),n=pondCatHitDiameter;
 // Use the same native warped sprite the scene paints. Do not sample
 // foliage, water or the cat's separately painted floor shadow.
 const [,,w,h]=pose.rect,margin=14*zoom+4;
 const x=actor.x+support-point.x,y=actor.y-point.y;
 if(x-pose.foot*zoom>margin||x+(w-pose.foot)*zoom< -margin||y-h*zoom>margin||y< -margin)return false;
 warpedCatHitContext??=buffer(n,n).getContext('2d',{willReadFrequently:true});
 const g=warpedCatHitContext;
 g.clearRect(0,0,n,n);
 g.save();g.translate(x+n/2,y+n/2);g.scale(zoom,zoom);g.imageSmoothingEnabled=false;
 paintIdle(g,pose,'cat',heading,actor.body??neutralIdle,true);g.restore();
 return pondCatOpaqueTouch(g.getImageData(0,0,n,n).data);
}
function nearVisibleStretch(point,visible){
 if(visible(point))return true;
 let support=0;
 for(const [dx,dy] of [[-2,0],[2,0],[0,-2],[0,2]])
  if(visible({x:point.x+dx,y:point.y+dy})&&++support===2)return true;
 return false;
}
function hitsGroundCat(point,authoredStretch){
 // A visible authored stretch can project past the old standing box.
 // A transparent hole inside that box is still ordinary ground.
 if(authoredStretch){const {root,pose,zoom}=authoredStretch;return nearVisibleStretch(point,p=>visibleCatPixel(p,root,pose,zoom));}
 const root=lastCat;
 if(!root.placeAboveBench&&catLoafIdle.fullBody()&&root.loafCel>=0&&outdoorRestArt?.[root.loafCel]){
  const pose=outdoorRestArt[root.loafCel],zoom=outdoorActorScale(root.groundY??root.y);
  return [[0,0],[-2,0],[2,0],[0,-2],[0,2]].some(([dx,dy])=>visibleCatPixel({x:point.x+dx,y:point.y+dy},root,pose,zoom));
 }
 // An exact fur tap may end petting; transparent grass must remain a
 // navigable target after the heroine's existing planted recovery.
 if(heroPet.active()&&!root.walking&&!root.placeAboveBench)
  return hitsWarpedGroundCat(point,root);
 if(!root.walking&&!root.brake&&!stretch&&(root.body?.action==='pond-watch'||root.body?.action==='pond-lift'))
  return hitsWarpedGroundCat(point,root);
 if(Math.abs(point.x-root.x)>=25||point.y>root.y+7||point.y<root.y-48)return false;
 // For a planted neutral cat, only the painted animal (with a small touch
 // margin) owns the tap. Transparent atlas corners are ordinary ground.
 // Moving and articulated cels retain their established generous affordance.
 if(root.walking||root.placeAboveBench||stretch||[root.standingStretchCel,root.alertCel,root.groomCel,root.loafCel].some(i=>i>=0)||
    (root.body?.key&&root.body.key!=='0')||Math.abs(catDrawSupport?.offset??0)>.12)return true;
 const pose=pet.authored?.[frameFromStride(root.heading??catHeading,null,false)];
 if(!pose)return true;
 const zoom=outdoorActorScale(root.y);
 return [[0,0],[-3,0],[3,0],[0,-3],[0,3]].some(([dx,dy])=>visibleCatPixel({x:point.x+dx,y:point.y+dy},root,pose,zoom));
}
function outdoorTouchPoint(e){
 const r=canvas.getBoundingClientRect();
 return unprojectCottageEntry({x:(e.clientX-r.x)*W/r.width,y:(e.clientY-r.y)*H/r.height},entryCamera);
}
function hitsPaintedWalkingCat(point){
 const stamp=lastPaintedWalkingCat;
 return !!stamp&&lastCat.walking&&!lastCat.placeAboveBench&&!catLap.view()&&
  visibleCatPixel(point,stamp.root,stamp.pose,stamp.zoom);
}
function hitsPaintedGroundAlert(point){
 const stamp=lastPaintedGroundAlert;
 if(!stamp||lastCat.walking||catLap.view()||entryCamera&&entryCamera.zoom!==1||
    !outdoorAlertOutsideStandingTouch(point,lastCat))return false;
 const x=Math.floor(point.x),y=Math.floor(point.y);
 const sample=benchLapCatPixel({x:x+.5,y:y+.5},stamp.root,stamp.pose,stamp.zoom);
 if(!sample)return false;
 // The outline must actually be visible: garden and furniture are
 // composed after this sprite and may cover its source alpha.
 catHitContext??=buffer(1,1).getContext('2d',{willReadFrequently:true});
 const g=catHitContext;
 g.clearRect(0,0,1,1);g.imageSmoothingEnabled=false;
 g.drawImage(stamp.pose.sheet,sample.x,sample.y,1,1,0,0,1,1);
 return visiblyPaintedCatColor(g.getImageData(0,0,1,1).data,cx.getImageData(x,y,1,1).data);
}
function visiblePatioPerchCat(point){
 const q=patioCatFrame;
 if(!q||q.phase==='approach'||q.holdHero)return false;
 const air=q.phase==='up'?benchCoilEast?.[lastCat.takeoff?.cel]:q.phase==='down'?benchDismountWest?.[lastCat.dismount?.cel]:null;
 if(air)return visibleCatPixel(point,lastCat,air,outdoorActorScale(lastCat.groundY));
 if(q.phase!=='perch')return false;
 const pose=q.pose==='play'?outdoorRestArt?.[lastCat.patioPlayCel]:q.pose==='rest'?loafArt?.[lastCat.loafCel]:catGroomAssets?.poses[lastCat.groomCel];
 return !!pose&&visibleCatPixel(point,lastCat,pose,outdoorActorScale(lastCat.groundY));
}
function respondToLapCat(){
 touchRoute.interrupt();
 const requested=!still.matches&&!document.hidden&&lapAffection.request(performance.now());
 status.textContent=requested?'你伸手準備摸腿上的橘白貓。':'橘白貓蜷在你腿上休息。';
}
function dismissPatioPerch(e){
 touchRoute.interrupt();patioCatTapCancel=true;status.textContent='橘白貓準備跳回地面。';e.preventDefault();
}
// A walkable ground choice owns a small visual confirmation. Hook it to
// the path's actual terminal point, not a tap discarded by navigation.
let groundTouchGoal=null;
const groundTouchLand=new Path2D();
groundTouchLand.rect(0,0,W,H);groundTouchLand.addPath(waterClip);
function activeGroundTouchGoal(){
 return groundTouchGoal&&path.at(-1)===groundTouchGoal?groundTouchGoal:null;
}
function paintGroundTouchGoal(g,goal){
 if(!goal)return;
 g.save();
 // Even a valid point beside the bank must not paint a marker on water.
 if(goal.x<417&&goal.y>685)g.clip(groundTouchLand,'evenodd');
 g.beginPath();g.ellipse(goal.x,goal.y,20,10,0,0,2*Math.PI);
 g.lineWidth=7;g.strokeStyle='rgba(42,35,22,.78)';g.stroke();
 g.lineWidth=3.5;g.strokeStyle='#f5e5a8';g.stroke();g.restore();
}
function routeOutdoor(e,touch,queuedMode=null,paintedCatAtDown=false,queuedWorldPoint=null){
 if(room.active()||!ready||room.inputLocked())return;
 const p=queuedWorldPoint??outdoorTouchPoint(e);
 // The pond is not a destination. Disarm tap pairing without cancelling
 // a character action that was already accepted on land.
 if(inPond(p.x,p.y)){touchRoute.interrupt();e.preventDefault();return;}
 if(patioCatFrame?.holdHero){
  // A tap on the lap cat is a cat interaction; a newer destination
  // overrides a previous destination but cannot stand through the cat.
  const art=patioCatFrame.phase==='perch'&&loafArt?.[lastCat.loafCel];
  if(!art||!visibleCatPixel(p,lastCat,art,outdoorActorScale(lastCat.groundY))){
   patioAfterLap=()=>routeOutdoor(e,touch,queuedMode,false,p);
  }else{
   patioAfterLap=null;touchRoute.interrupt();
  }
  patioCatTapCancel=true;e.preventDefault();return;
 }
 if(visiblePatioPerchCat(p)){dismissPatioPerch(e);return;}
 if(hitsRestingLapCat(p)){
  // A tap on the cat itself is not a second tap on the seat underneath.
  respondToLapCat();return;
 }
 const authoredStretch=lastPaintedGroundStretch,onCat=hitsGroundCat(p,authoredStretch);
 const furnitureHit=batch&&!batchFurniture?null:patioAt(p.x,p.y,activePatio);
 const object=objectAt(p.x,p.y,excludedBatchFootprints,activePatio);
 const benchHit=benchTapHit(p)||object?.id===townBench.id;
 const solidTouch=touch&&solidVisit&&!furnitureHit&&!benchHit&&!onCat&&
  (!object||object.id==='cottage'||object.id==='fence')&&solidFrontDoorTouchHit(p,canvas.getBoundingClientRect().width);
 const doorHit=!onCat&&(cottageDoorHit(p)||solidTouch||object?.id==='cottage'||(!object||object.id==='fence')&&cx.isPointInPath(cottageSilhouette,p.x,p.y));
 const goal=furnitureHit?.id??(benchHit?townBench.id:doorHit?'cottage':null);
 // A contact that began on the painted walking, stretching or alert cat cannot
 // turn into a ground destination just because the pose changed before up.
 if(!goal&&!object&&(paintedCatAtDown||!touch&&(hitsPaintedWalkingCat(p)||hitsPaintedGroundAlert(p)))){
  touchRoute.interrupt();e.preventDefault();return;
 }
 if(heroPet.active()){
  if(onCat&&!goal){touchRoute.interrupt();heroPet.queue(performance.now(),null);return;}
  const approach=furnitureHit?.approach??(benchHit?benchApproach:doorHit?(usePresentedCottageEntry?cottageEntryStance:cottageStep):p);
  if(!nav.findPath(player,approach)){touchRoute.interrupt();return;}
  const mode=touch?touchRoute.destination(e,goal):'walk';
  // The action can outlast a screen fold or rotation. Preserve the land
  // destination accepted now, not the old CSS pixel after she stands.
  heroPet.queue(performance.now(),()=>routeOutdoor(e,touch,mode,false,p));return;
 }
 heroNotice.recover(performance.now(),{requested:true});
 const cancelledPet=cancelHeroPet();
 const interrupt=()=>touchRoute.interrupt();
 const chooseMode=target=>{
  const requested=queuedMode??(touch?touchRoute.destination(e,target):'walk');
  return canRun&&requested==='run'?'run':'walk';
 };
 canvas.focus({preventScroll:true});
 if(furnitureHit?.action==='patio-sit'){
  let routed=false;
  if(usePatio(furnitureHit,performance.now(),()=>{routed=true;return chooseMode(furnitureHit.id);})){if(!routed)interrupt();return;}
 }
 if(furnitureHit?.kind==='patio-table'){
  const next=nav.findPath(entryNavigationRoot(),furnitureHit.approach);
  if(!next){interrupt();return;}
  cancelRoom();leavePatio(performance.now());stopBench(performance.now());keys.clear();path=next;
  player.locomotionMode=chooseMode(furnitureHit.id);status.textContent='木桌下的草，有一點午後陽光。';return;
 }
 if(benchHit){
  let routed=false;
  if(useBench(performance.now(),()=>{routed=true;return chooseMode(townBench.id);})){if(!routed)interrupt();cancelRoom();return;}
 }
 if(doorHit&&useCottage(performance.now(),()=>chooseMode('cottage')))return;
 if(onCat){
  if(authoredStretch){
   // Already stretching: consume a touch on the visible cat without
   // starting over, petting mid-pose, or queuing a walk through it.
   interrupt();e.preventDefault();return;
  }
  const now=performance.now();
  if(cancelledPet||tryHeroPet(now)||tryStretch(now)){cancelRoom();interrupt();return;}
  interrupt();status.textContent='橘白貓就在這裡，現在不方便摸。';e.preventDefault();return;
 }
 const next=nav.findPath(entryNavigationRoot(),p);
 if(!next){interrupt();status.textContent=(object?.label??'前方有東西')+'擋住了。請點旁邊的空地。';return;}
 window.__townCancelDistrictForRoute?.();
 cancelRoom();leavePatio(performance.now());stopBench(performance.now());keys.clear();
 path=Math.hypot(player.x-p.x,player.y-p.y)>.05?next:[];
 groundTouchGoal=e.target===canvas?path.at(-1)??null:null;
 if(!path.length){interrupt();player.locomotionMode='walk';return;}
 player.locomotionMode=chooseMode(null);
 status.textContent=player.locomotionMode==='run'?'你朝新地點跑去。':'你朝新地點走去。';
}
let qaUseDistrict=null;
window.__routeTownMarker=(e,id)=>{
 if(id!=='south'||!ready||room.active()||room.inputLocked()||canvas.inert)return;
 const p={x:593,y:901};
 routeOutdoor(e,false,'walk',false,p);
 const dst=path.at(-1);
 if((dst&&Math.hypot(dst.x-p.x,dst.y-p.y)<5)||(!path.length&&Math.hypot(player.x-p.x,player.y-p.y)<.1))qaUseDistrict={id,p};
};
function qaResumeDistrict(){last=performance.now();requestAnimationFrame(loop);}
window.__townDistrictDraw=on=>{if(!on)qaResumeDistrict();};
function qaHandleDistrict(){
 const q=qaUseDistrict;if(!q)return;
 const dst=path.at(-1);
 if((dst&&Math.hypot(dst.x-q.p.x,dst.y-q.p.y)>5)||room.active()||keys.size){qaUseDistrict=null;return;}
 if(player.walking||path.length)return;
 qaUseDistrict=null;
 if(Math.hypot(player.x-q.p.x,player.y-q.p.y)>5)return;
 window.dispatchEvent(new CustomEvent('town-district-arrival',{detail:{id:q.id,hero:{x:player.x,y:player.y,heading:player.heading},cat:{x:lastCat.x,y:lastCat.y,heading:lastCat.heading}}}));
}
function callTownCat(){
 if(!ready||room.inputLocked())return;
 if(room.active()){room.callCat();return;}
 touchRoute.interrupt();
 if(heroPet.queue(performance.now(),callTownCat))return;
 heroNotice.recover(performance.now(),{requested:true});
 cancelHeroPet();
 // Repeated presses acknowledge the same approach. Restarting the route
 // would also restart the already planted turn before its first step.
 if(catLap.view()||stretch&&!stretch.native||companion.behavior().mode==='called'||!companion.call())return;
 catRecallPivot.request(!lastCat.walking&&!player.walking&&!path.length&&!keys.size&&!still.matches&&!document.hidden);
 wake=true;status.textContent='你輕聲呼喚，橘白貓朝你走來。';
}
catCallButton?.addEventListener('click',callTownCat);
// Both renderers observe an in-flight canvas touch; only the scene at
// release can route it. A door transition does not invalidate that contact.
window.addEventListener('pointerdown',e=>{
 if(e.pointerType!=='touch')return;
 const eligible=!room.inputLocked()&&e.target===canvas&&ready&&(e.button??0)===0;
 touchRoute.begin(e,eligible,eligible?canvas.getBoundingClientRect():null);
 paintedCatTouch=null;
 if(eligible&&e.isPrimary!==false&&!room.active()){
  const point=outdoorTouchPoint(e),stretch=lastPaintedGroundStretch;
  if(hitsRestingLapCat(point)){
   paintedCatTouch={id:e.pointerId,x:e.clientX,y:e.clientY,lap:true};return;
  }
  if(visiblePatioPerchCat(point)){
   paintedCatTouch={id:e.pointerId,x:e.clientX,y:e.clientY,perch:patioCatFrame.kind,surface:patioCatFrame.surfaceId};return;
  }
  const walkingOrAlert=!stretch&&(hitsPaintedWalkingCat(point)||hitsPaintedGroundAlert(point));
  const watch=!stretch&&!walkingOrAlert&&!lastCat.walking&&!lastCat.brake&&
   (lastCat.body?.action==='pond-watch'||lastCat.body?.action==='pond-lift')&&hitsWarpedGroundCat(point,lastCat);
  if(stretch?hitsGroundCat(point,stretch):walkingOrAlert||watch)
   paintedCatTouch={id:e.pointerId,x:e.clientX,y:e.clientY,stretch:!!stretch,watch};
 }
},true);
window.addEventListener('pointermove',e=>{if(e.pointerType==='touch')touchRoute.move(e);},true);
window.addEventListener('pointercancel',e=>{if(e.pointerType==='touch'){paintedCatTouch=null;touchRoute.cancel(e);}},true);
window.addEventListener('pointerup',e=>{
 if(e.pointerType!=='touch')return;
 const r=canvas.getBoundingClientRect(),inside=e.clientX>=r.left&&e.clientX<r.right&&e.clientY>=r.top&&e.clientY<r.bottom;
 const catAtDown=paintedCatTouch;
 paintedCatTouch=null;
 if(!touchRoute.end(e,inside&&!room.active()&&!room.inputLocked()&&e.isPrimary!==false,r))return;
 if(catAtDown?.lap&&catAtDown.id===e.pointerId&&Math.hypot(e.clientX-catAtDown.x,e.clientY-catAtDown.y)<=3&&
    bench?.state==='seated'&&catLap.view()?.phase==='lap'){
  respondToLapCat();e.preventDefault();return;
 }
 if(catAtDown?.perch&&catAtDown.id===e.pointerId&&Math.hypot(e.clientX-catAtDown.x,e.clientY-catAtDown.y)<=3){
  if(patioCatFrame&&patioCatFrame.phase!=='approach'&&patioCatFrame.kind===catAtDown.perch&&patioCatFrame.surfaceId===catAtDown.surface)dismissPatioPerch(e);
  else{touchRoute.interrupt();e.preventDefault();}
  return;
 }
  routeOutdoor(e,true,null,!catAtDown?.lap&&catAtDown?.id===e.pointerId&&(
   catAtDown.stretch||Math.hypot(e.clientX-catAtDown.x,e.clientY-catAtDown.y)<=3&&(
    !catAtDown.watch||!hitsGroundCat(outdoorTouchPoint(e),lastPaintedGroundStretch))));
},true);
canvas.addEventListener('pointerdown',e=>{
 if(e.pointerType==='touch'||(e.button??0)!==0||e.isPrimary===false)return;
 touchRoute.interrupt();routeOutdoor(e,false);
});
const outdoorHeld=new Set();
function outdoorKey(e,afterPet=false){if(room.inputLocked())return;if(e.key==='Home'){e.preventDefault();if(!afterPet&&heroPet.queue(performance.now(),()=>outdoorKey(e,true))){touchRoute.interrupt();return;}reset();return;}if(arrows[e.key]||['c','e'].includes(e.key.toLowerCase())){
 if(arrows[e.key]&&!afterPet)outdoorHeld.add(e.key);
 if(!afterPet&&heroPet.active()){
  e.preventDefault();touchRoute.interrupt();
  heroPet.queue(performance.now(),()=>outdoorKey(e,true));return;
 }
 cancelHeroPet();
}if(e.key.toLowerCase()==='c'&&tryStretch(performance.now())){e.preventDefault();return;}if(e.key.toLowerCase()==='e'&&cottageNear(player)&&useCottage(performance.now())){e.preventDefault();return;}if(e.key.toLowerCase()==='e'&&(!batch||batchFurniture)&&bench?.state!=='seated'&&(patioSeat.phase()==='seated'||nearestPatioSeat(player,76,activePatio))&&usePatio(nearestPatioSeat(player,76,activePatio),performance.now())){e.preventDefault();return;}if(e.key.toLowerCase()==='e'&&(bench?.state==='seated'||Math.hypot(player.x-benchApproach.x,player.y-benchApproach.y)<130)&&useBench(performance.now())){cancelRoom();e.preventDefault();return;}if(!arrows[e.key])return;e.preventDefault();cancelRoom();leavePatio(performance.now());stopBench(performance.now());path=[];touchRoute.interrupt();player.locomotionMode='walk';
if(!afterPet||outdoorHeld.has(e.key))keys.add(e.key);
else{const [dx,dy]=arrows[e.key];path=nav.findPath(player,{x:player.x+12*dx,y:player.y+12*dy})??[];}
}
canvas.addEventListener('keydown',outdoorKey);
window.addEventListener('keyup',e=>{keys.delete(e.key);outdoorHeld.delete(e.key);});
// A tab switch can keep canvas focus while dropping the matching keyup.
const releaseMoveKeys=()=>{keys.clear();outdoorHeld.clear();};
window.addEventListener('blur',()=>{touchRoute.reset();cancelHeroPet();});
still.addEventListener?.('change',()=>{if(still.matches)cancelHeroPet();});

canvas.addEventListener('blur',releaseMoveKeys);
window.addEventListener('blur',releaseMoveKeys);
document.addEventListener('visibilitychange',()=>{if(document.hidden){releaseMoveKeys();touchRoute.reset();cancelHeroPet();}});
window.__townMotion=()=>({ready,renderTrial:townRenderTrial.read(),renderCoverage:townRenderTrial.coverage(),wake,benchBlink:!room.active()?benchBlink:-1,benchBlinkReady:!!benchBlinkFrames,eastBlink:!room.active()&&player.heading===2?outsideBlink:-1,eastBlinkReady:eastBlinkBank.ready,southBlink:!room.active()&&player.heading===0?outsideBlink:-1,southBlinkReady:southBlinkBank.ready,seBlink:!room.active()&&player.heading===1?outsideBlink:-1,seBlinkReady:seMotionBlinkBank.ready,westBlink:!room.active()&&player.heading===6?outsideBlink:-1,westBlinkReady:westMotionBlinkBank.ready,swBlink:!room.active()&&player.heading===7?outsideBlink:-1,swBlinkReady:swMotionBlinkBank.ready,locomotionMode:player?.locomotionMode,heroLanding:heroLanding?.frame??null,catLanding:catBrake,heroRunFrames:canRun?heroRunAuthored.length-8:0,fps:fps.view(),artBatch:batch?'01':null,artVariant:batch?.plantVariant??null,generatedFurniture:!!batchFurniture,lighting:batchSun?{...batchSun.stats(),position:batchSun.source.position}:null,farArt:batch?{count:batchPlate.count,visible:batchPlate.visible,...batchPlate.stats()}:null,outdoorPlants:batch?{garden:batchOutdoors.garden.stats(),cottage:batchOutdoors.cottage.stats(),edge:batchOutdoors.edge.stats()}:null,pondPlants:batch?{...batchPondPlants.lilies.stats(),shore:batchPondPlants.shore.count}:null,windRig:batch?{oakSprays:batchOak.sprayCount,oakLeaves:batchOak.leafCount,hostaLeaves:batchPlant.count??null}:null,ripples:0,player:{...player},cat:{...lastCat},catBehavior:companion.behavior(),pondWatch:catWatchingPond,petContact:{blink:room.active()?-1:petStrokeBlink,blinkReady:petStrokeBlinkBank.ready,ready:!!heroPetAtlas,strokeReady:!!heroPetStrokeAtlas,stroke:heroPetPose?.stroke??null,approaching:heroPetRouteActive,turning:!!autoPetTurn,studying:!!heroPetPose?.studying,phase:heroPetPose?.frame??null,error:heroPetPose?.contact?.error??null},room:room.view(),solidPortal:{ready:solidPortalReady(),outside:exteriorSolid,exitArtReady:!!exteriorExitArt,exitClose:exitCloseFrame},entryDoorCel,entryDoorAction:entryView&&{cel:entryArt?.[entryDoorCel]?entryDoorCel:-1,phase:entryView.phase,fraction:entryView.fraction,door:entryView.door,camera:entryView.camera},idle:{seGazeBlink:!room.active()?seGazeBlink:-1,seStrapBlink:!room.active()?seStrapBlink:-1,notice:heroNotice.active(),eastGazeBlink:!room.active()?eastGazeBlink:-1,eastGazeBlinkReady:!!eastGazeBlinkAtlas,noticeCel:lastDraw.includes('|notice:')?lastDraw.split('|notice:').at(-1):null,strapRecovery:heroStrapReleasing,strapNeutral:heroStrapNeutral,hero:!player.walking&&lastDraw.includes('|h'),strap:!player.walking&&lastDraw.includes('|strap:')?+lastDraw.split('|strap:').at(-1).split('|')[0]:null,cat:lastCat.groomCel>=0?'wash-authored':lastCat.standingStretchCel>=0?'stretch-authored':lastCat.alertCel>=0?'alert-authored':lastCat.loafCel>=0?'loaf-authored':lastCat.body?.action??null},lap:catLap.view()?.phase??null,lapAffection:lapAffectionFrame,lapActingBlink:!room.active()?lapActingBlink:-1,lapActingBlinkReady:!!lapActingBlinkAtlas,path:path.length,catHeading,stretch:!!stretch,bench:bench?.state??null,patio:patioSeat.phase(),patioCat:patioCatFrame,patioPose:activeChairAnticipation,treeVisible,treePaints,treeCost,rightTreeFrames,authoredHosta:hosta?.count??0,reflection:pondPixels?.stats().reflection??{frames:0},waves:pondWaves?.stats()??{frames:0,cost:0,maxCost:0},flow:pondPixels?.stats().flow??{frames:0},pondWorker:pondPixels?.stats().worker??false,fish:fish.stats(),fishDisplacement:(fishSurfaceWake??fishDisplacement)?.stats()??null,lilies:lilies?.pads??[],plants:plantWind?.stats()??{paints:0,cost:0,stems:0,depthPatches:0,worker:false},door:door.state(),doorFrame:lastDoor,gait:{hero:heroGait,pet:petGait,heroAuthored:authoredHeroStride,catAuthored:authoredCatStride,heroOffset:heroDrawSupport?.offset??0,catOffset:catDrawSupport?.offset??0},petFrames:catAuthored?32:petMotion.length,heroFrames:heroAuthored?heroAuthored.length-8:heroMotion.length,petPoses:petPoses.length,heroPoses:heroPoses.length});
// Startup is ready after the complete actor and foreground frame.
if(canonicalStartup&&batch)loop(performance.now());else requestAnimationFrame(loop);

startupFinished=true;startupStage('scene');

