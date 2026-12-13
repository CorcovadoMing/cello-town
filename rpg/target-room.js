import {sampleRoomTrailing,roomTrailingStart,roomTrailingFinish,trailingCut,trailingMaterial} from './target-exterior-exit-close.js?v=409-outdoor-ring-close-pair';
import {solidPortalReady,roomUsesNativeArch,paintSolidPortal,solidLeafIsInFront,paintSolidRoomLeaf,solidRoomOffset} from './target-solid-portal-runtime.js?v=522-manor-stone';
import {coherentRoomDoorView} from './target-coherent-room-door-view.js';
import {roomNavigationMasks,unpackRoomNavigationMask} from "./target-room-navigation-mask.js";
import {catBrakeMs,catBrakePose} from './target-cat-brake.js';
import {visiblyPaintedCatColor,roomCatOutsideStandingTouch} from './target-room-moving-cat-touch.js?v=438-visible-indoor-ear';
import {createHeroBlink} from './target-hero-blink.js';
import {roomEntryCloseCel} from './target-room-entry-close-pose.js?v=322-indoor-west';
import {arrivalOpeningFor,arrivalDoorHeading,arrivalRoomHeading,arrivalRoomStance,arrivalWoodPoint,sampleRoomArrivalClose} from './target-room-arrival-close.js?v=322-private';
import {advanceRoomExitCat,planRoomExitCat,planRoomExitCatDetour,roomExitCatOwnsRoute} from './target-room-exit-cat.js?v=467-room-cat-sidestep';
import {roomExitReachCel} from './target-room-exit-reach.js?v=314-native-grip';
import {exitReachRoot,exitReachHeading,exitPullTo,exitCrossAt,exitReleaseRoot,exitDetour,roomExitDoorClock,exitPullFootRoot,exitDoorClearance} from './target-room-exit-action.js?v=371-grounded-prism';
import {celloGestureFor,celloTiptoeHeading,celloTiptoeApproach,celloTiptoeCel} from './target-room-cello-tiptoe.js?v=308-approach';
import {celloReachCel,celloFirstContactCel,celloFirstContactMs,celloContactPreviewReady,celloReleaseCel,celloAbortCel} from './target-room-cello-action.js?v=428-cello-visible-contact';
import {attachScorePaper,makeScoreBlank,scoreInspectionCel,scoreInspectionMs,scoreReleaseCel} from './target-room-manuscript.js?v=383-score-return';
import {makeRoomMusicStand,roomMusicStandParts,physicalMusicStandFoot} from './target-room-music-stand.js?v=300-physical-stand-foot';
import {makeRoomBookshelf,roomBookshelfParts} from './target-room-bookshelf.js?v=291-bookshelf-bays';
import {makeManuscriptDesk,manuscriptDeskAt,manuscriptDeskParts} from "./target-room-manuscript-desk.js?v=290-manuscript-desk-members";
import {makeInnerJamb,innerJambParts} from './target-room-inner-jamb.js?v=289-stone-jamb';
import {createRoomDoorSwing,makeRoomDoorMotionArt,makeRoomClosedDoor,roomDoorLeafParts,projectRoomOakPoint} from './target-room-door-leaf.js?v=431-portal-published-art';
import {makeWardrobe,wardrobeAt,wardrobeParts,physicalWardrobeFoot} from './target-room-wardrobe-model.js?v=301-wardrobe-foot';
import {makeWindowChest,windowChestAt,windowChestParts} from './target-room-window-chest.js?v=517-chest-bounds';
import {makeRoomDoorPlanter,roomDoorPlanterAt,roomDoorPlanterParts} from './target-room-door-planter.js?v=540-planter-rows';
import {makeRoomMirrorModel,mirrorPaneDepth,roomMirrorAt,roomMirrorFootprint,roomMirrorParts} from './target-room-mirror-model.js?v=368-mirror-true-skids';
import {makeDeskChair,deskChairAt,deskChairParts} from './target-room-desk-chair.js?v=283-desk-chair-components';
import {makeRoomCello,roomCelloAt,roomCelloParts,physicalCelloFoot} from './target-room-cello.js?v=302-physical-cradle';
import {makeMusicChair,musicChairAt,musicChairFrontAt,musicChairParts} from './target-room-chair.js?v=283-contact-silhouette';
import {createCatRecallPivot} from './target-cat-recall-pivot.js';
import {roomCatTapResponse,roomCatTapFocus,roomCatTapSample,createRoomCatWakeLook,roomCatWakeStep} from './target-room-cat-response.js?v=368-cold-look';
import {makeActorIdlePainter} from './target-actor-idle.js?v=293-bench-dismount';
import {roomLoafVisible,roomOpeningCatRise} from './target-room-cat-loaf.js?v=299-head-doze';
import {createRoomCatRest} from './target-room-cat-rest.js?v=436-wash-paw-release';
import {roomGreetTarget} from './target-room-greet.js';
import {createHeroNotice} from './target-hero-notice.js';
import {catWestGreetPose} from './target-cat-west-greet.js?v=302-shared-glance';
import {createRoomCatEastWash} from './target-room-cat-east-wash.js?v=421-cat-recovery';
import {paintParkedCase,seCarry} from './target-hero-carry.js';
import {catBackPetPose,paintStrokeHand,heroPetStrokePlan} from './target-hero-pet-stroke.js?v=347-early-release';
import {roomPetEastPreparation,roomPetPivotMs} from './target-room-pet-side.js';
import {createHeroPetContact,heroPetRoute,petContacts} from './target-hero-pet-contact.js?v=468-crouch-touch';
import {createHeroStrapIdle} from './target-hero-idle-action.js?v=250-neutral-tap';
import {makeRoomCurtains} from './target-room-curtain.js?v=563-curtain-setup';
import {humanWalkSample,makeHumanWalkPainter,indoorStepDistance,consumeWalkRoute} from './target-human-walk.js?v=259-lazy-walk';
import {advanceHeroLocomotion,advanceAuthoredStride,frameFromStride,stableWalkHeading,catSupportOffset,settleAuthoredSupport} from './target-authored-walk.js?v=212-registered-stride';
import {registeredHeroPose,heroRunLanding,heroRunLandingHold} from './target-hero-pose-registration.js?v=355-door-contact-woodland';
import {createTouchRoute,touchLocomotionSpeed} from './target-touch-route.js?v=494-fold-guard';
import {makeRoomOptics,mirrorProjection,paintRoomPose} from './target-room-optics.js?v=545-alpha-mask';
import {createNavigation} from './navigation.js?v=283-room-raster';
import {createCompanion} from './target-companion.js?v=555-room-recall-space';
import {benchLapCatPixel,benchTurnHeadings,benchTurnStepMs} from './target-bench.js?v=227-planted-turn';
import {headingFor,walkingFrame} from './target-directions.js?v=086';

export const roomSize={width:1672,height:941};
const S=roomSize.width/1080;
const pt=([x,y])=>({x:x*S,y:y*S}),world=a=>a.map(pt);
const inspectionFocus=Object.freeze({mirror:{x:568,y:490},manuscript:{x:975,y:384},stand:{x:1287,y:488},cello:{x:1440,y:750}});
export function roomInspectionHeading(id,actor){
 const focus=inspectionFocus[id];
 return focus?headingFor(focus.x-actor.x,focus.y-actor.y,actor.heading):null;
}
const shape=(points)=>world(points);
const floor=shape([[31,460],[95,414],[268,381],[338,349],[433,329],[565,339],[716,339],
 [793,355],[919,367],[1032,422],[1080,458],[1080,608],[27,608],[31,538]]);
const prop=(id,label,approach,hit,foot,depth,dialog)=>({id,label,approach:pt(approach),hit:shape(hit),
 foot:id==='stand'?physicalMusicStandFoot(shape(foot)):id==='wardrobe'?physicalWardrobeFoot(shape(foot)):id==='cello'?physicalCelloFoot(shape(foot)):id==='mirror'?roomMirrorFootprint:shape(foot??[]),depth:depth*S,dialog});
export const roomObjects=[
 prop('exit','回到小鎮',[67,564],[[24,219],[79,166],[141,217],[143,512],[98,573],[35,565]],[],562),
 prop('wardrobe','衣櫃',[327,408],[[179,114],[319,93],[331,392],[268,443],[204,448],[194,388]],[[188,383],[302,359],[326,394],[270,448],[202,461],[188,424]],445,['衣櫃','柚木把手摸起來微微發亮。旁邊的全身鏡，還留著午後的光。']),
 prop('mirror','全身鏡',[390,388],[[325,188],[368,153],[408,359],[347,373],[329,334]],null,368,['全身鏡','鏡面映著窗格和一角地毯。木框上有幾道手工雕出的花紋。']),
 prop('shelf','書架',[451,360],[[376,103],[561,108],[564,329],[444,349],[403,336]],[[408,313],[550,316],[541,340],[406,345]],345,['書架','書脊上有些字都磨掉了。最常抽出的那幾本，比旁邊薄了一圈。']),
 prop('manuscript','書桌上的舊譜',[657,386],[[483,218],[777,218],[780,334],[645,345],[539,342],[479,330]],[[488,317],[545,319],[552,347],[492,353],[480,340],[483,328]],346,['When the Question Fades','她把那一頁攤開。小節被反覆劃掉，有人把最後兩個音改了好幾次。','「他是在改曲子，還是在試著留住誰？」']),
 prop('desk-chair','書桌椅',[525,378],[[558,256],[593,247],[629,278],[633,352],[560,370],[556,336]],[[561,332],[629,330],[635,363],[559,374]],370,['書桌椅','椅面上有一道被坐久了的凹痕。窗光照過來時，在這裡寫字剛剛好。']),
 prop('music-chair','琴椅',[688,464],[[704,296],[734,290],[766,321],[819,371],[820,458],[737,469],[704,438]],[[706,412],[763,405],[817,431],[824,461],[721,478],[705,449]],470,['琴椅','椅墊上還有淡淡的松香味。她拉開一點距離，給右手留出運弓的位置。']),
 prop('stand','譜架',[853,458],[[807,281],[875,286],[884,327],[867,425],[837,444],[802,431]],[[815,406],[864,405],[877,425],[842,446],[807,431]],440,['譜架','攤開的是一頁練習曲，其中兩小節用鉛筆圈了起來。和書桌上的舊譜不是同一首。']),
 prop('cello','大提琴',[879.75,484.5],[[978,232],[1009,239],[1004,330],[1017,388],[977,449],[878,470],[882,374],[924,292]],[[887,416],[960,408],[990,442],[975,472],[904,484],[880,453]],468,['大提琴','她伸手輕碰琴緣，沒有拿起琴弓。尾針下的小墊子還留在地板上。']),
 prop('chest','窗邊木箱',[899,532],[[919,493],[1003,477],[1079,465],[1080,608],[917,608]],[[919,501],[1003,479],[1079,468],[1080,608],[917,608]],608,['窗邊木箱','一疊書壓著花布，抽屜裡傳來乾木和紙張的氣味。']),
 prop('door-flowers','門邊花盆',[282,466],[[171,344],[230,341],[258,384],[249,448],[195,463],[178,427]],[[182,420],[224,410],[254,432],[246,452],[206,466],[181,447]],462,['門邊花盆','午後的光落在繡球上，背光的花瓣看起來有點紫。']),
];
// The exit click target includes the opening. It is not a wall mask:
// paint/physics use the three individual solids traced from the room plate.
const doorwayPiece=(hit,foot,depth,id)=>({hit:shape(hit),foot:shape(foot),depth:depth*S,id});
const doorwaySolids=[
 doorwayPiece([[0,126],[24,136],[39,177],[40,240],[42,279],[37,321],[37,404],[43,445],[42,475],[47,515],[44,559],[47,585],[36,608],[0,608]],
  [[0,414],[38,413],[43,445],[42,482],[47,515],[44,552],[48,587],[35,608],[0,608]],608),
 doorwayPiece([[145,159],[179,156],[183,206],[185,305],[180,379],[177,447],[172,483],[164,498],[135,500],[135,233],[132,184]],
  [[133,414],[174,404],[177,443],[172,476],[165,494],[145,502],[132,497]],500,'inner-jamb'),
 doorwayPiece([[74,291],[77,252],[91,225],[106,211],[122,210],[132,224],[134,459],[130,499],[114,536],[98,558],[79,561],[75,552]],
  [[74,443],[130,427],[134,470],[127,506],[111,539],[98,558],[78,561],[75,525]],560,'door-leaf'),
];
const roomOccluders=[...doorwaySolids,...roomObjects.filter(o=>o.id!=='exit')];
export const roomDepthShapes=o=>o.id==='stand'?roomMusicStandParts.map(p=>p.outline):o.id==='music-chair'?musicChairParts.map(p=>p.outline):o.id==='cello'?roomCelloParts.map(p=>p.outline):o.id==='desk-chair'?deskChairParts.map(p=>p.outline):o.id==='mirror'?roomMirrorParts.map(p=>p.outline):o.id==='door-flowers'?roomDoorPlanterParts.map(p=>p.outline):o.id==='chest'?windowChestParts.map(p=>p.outline):o.id==='wardrobe'?wardrobeParts.map(p=>p.outline):o.id==='manuscript'?manuscriptDeskParts.map(p=>p.outline):o.id==='shelf'?roomBookshelfParts.map(p=>p.outline):[o.hit];

export const roomSpawn=pt([248,506]);
export const catSpawn=pt([177,502]);
const rightDesk=shape([[663,319],[758,318],[767,333],[757,353],[669,351]]);
// The writing desk is one obstacle despite its leg gap: the heroine with a
// cello case cannot stand beneath the low center apron. Preserve the aisle
// in front and the separate chair/inspection hit targets.
const deskApron=shape([[540,321],[668,320],[672,349],[640,352],[540,349]]);
function contains(list,x,y){
 let hit=false;
 for(let i=0,j=list.length-1;i<list.length;j=i++){
  const a=list[i],b=list[j];
  if((a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)hit=!hit;
 }
 return hit;
}
// The writing chair is a separate object in front of the desk.
const chairInFront=roomObjects.find(o=>o.id==='desk-chair');
const roomExit=roomObjects.find(o=>o.id==='exit');
const outerMasonry=doorwaySolids[0].hit;
// Only the exposed garden-side continuation of the paving. The broader
// inside landing beside the rug remains a normal floor destination. No
// collider or draw-order mask uses this extra touch-only strip.
const exteriorSill=[[64,879],[95,876],[113,868],[145,875],[164,889],[147,916],[135,941],[51,941],[59,916]]
 .map(([x,y])=>({x,y}));
export function roomExitAt(x,y){
 if(contains(outerMasonry,x,y))return false;
 if(contains(exteriorSill,x,y))return true;
 if(!contains(roomExit.hit,x,y))return false;
 // The curved opening and the open leaf remain generous exit targets.
 // The adjacent stone volumes are not actions, including under the arch.
 if(roomDoorLeafParts.some(p=>contains(p.outline,x,y)))return true;
 return !innerJambParts.some(p=>contains(p.outline,x,y));
}
export function roomAt(x,y){
 if(roomExitAt(x,y))return roomExit;
 if(windowChestAt(x,y))return roomObjects.find(o=>o.id==='chest');
 if(roomDoorPlanterAt(x,y))return roomObjects.find(o=>o.id==='door-flowers');
 if(deskChairAt(x,y))return chairInFront;
 if(musicChairAt(x,y))return roomObjects.find(o=>o.id==='music-chair');
 return roomObjects.find(o=>o.id==='exit'?false:o.id==='cello'?roomCelloAt(x,y):o.id==='mirror'?roomMirrorAt(x,y):o.id==='wardrobe'?wardrobeAt(x,y):o.id==='manuscript'?manuscriptDeskAt(x,y):o.id==='stand'?roomMusicStandParts.some(p=>contains(p.outline,x,y)):o.id==='shelf'?roomBookshelfParts.some(p=>contains(p.outline,x,y)):o.id!=='music-chair'&&o.id!=='desk-chair'&&o.id!=='door-flowers'&&o.id!=='chest'&&contains(o.hit,x,y));
}
// Once an object's foreground is split into real depth pieces, its broad
// inspection hull cannot obscure a visible hand in the air beside a leg.
// Other blockers are unchanged, including undescribed backgrounds.
export function roomPetPointCovered(root,point){
 return roomObjects.some(o=>o.id==='music-chair'?
  musicChairFrontAt(point.x,point.y,root.y):root.y<o.depth&&contains(o.hit,point.x,point.y));
}
const roomNavCell=5;
export function roomNavGeometryKey(){
 return JSON.stringify([roomSize.width,roomSize.height,roomNavCell,floor,rightDesk,deskApron,roomOccluders.map(({id,foot})=>[id,foot])]);
}
export function buildRoomNavigationMask(radius=10,{ignoreOldDoorLeaf=false}={}){
 const {width,height}=roomSize,stride=roomNavCell,cols=Math.ceil(width/stride),rows=Math.ceil(height/stride);
 const dots=[[0,0],[radius,0],[0,radius],[-radius,0],[0,-radius],[radius*.71,radius*.71],[-radius*.71,radius*.71],[radius*.71,-radius*.71],[-radius*.71,-radius*.71]];
 const solid=new Uint8Array(cols*rows);
 // Outside an inclusive footprint box the original polygon ray can never
 // hit. Inside it, retain the exact winding predicate and sample order.
 const compile=polygon=>{
  let minX=Infinity,maxX=-Infinity,minY=Infinity,maxY=-Infinity;
  for(const p of polygon){minX=Math.min(minX,p.x);maxX=Math.max(maxX,p.x);minY=Math.min(minY,p.y);maxY=Math.max(maxY,p.y);}
  return (x,y)=>x>=minX&&x<=maxX&&y>=minY&&y<=maxY&&contains(polygon,x,y);
 };
 const roomFloor=compile(floor),deskFoot=compile(rightDesk),apronFoot=compile(deskApron);
 const blockedFeet=roomOccluders.filter(o=>!ignoreOldDoorLeaf||o.id!=='door-leaf').map(o=>compile(o.foot));
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
  const x=(i+.5)*stride,y=(j+.5)*stride;
  if(dots.some(([a,b])=>!roomFloor(x+a,y+b)||deskFoot(x+a,y+b)||apronFoot(x+a,y+b)||blockedFeet.some(block=>block(x+a,y+b))))solid[j*cols+i]=1;
 }
 return solid;
}
export function createRoomNavigation(radius=10,{ignoreOldDoorLeaf=false,forceLive=false}={}){
 const {width,height}=roomSize,stride=roomNavCell,cols=Math.ceil(width/stride),rows=Math.ceil(height/stride);
 const solid=(!forceLive&&radius===10&&roomNavGeometryKey()===roomNavigationMasks.key)?unpackRoomNavigationMask(roomNavigationMasks[ignoreOldDoorLeaf?'withoutLeaf':'standard'],cols*rows):null;
 const cells=solid??buildRoomNavigationMask(radius,{ignoreOldDoorLeaf});
 return createNavigation({width,height,tileSize:30,blockedCellSize:stride,blocked:(x,y)=>cells[Math.floor(y/stride)*cols+Math.floor(x/stride)]===1});
}
const traceSubpath=(g,list)=>{list.forEach(({x,y},i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();};
const trace=(g,list)=>{g.beginPath();traceSubpath(g,list);};
const image=(src)=>{const i=new Image();i.src=src;return i.decode().then(()=>i);};
const buffer=(width,height)=>Object.assign(document.createElement('canvas'),{width,height});

// Protect the approved plate in full. Only after the live cat starts moving
// do we fill its old 80×77 silhouette with the immediate adjacent rug/floor.
// The three donor polygons follow the original stone, board and rug edges.
const catTrace=[[43,67],[52,62],[63,64],[67,74],[76,63],[80,53],[80,31],[88,21],[97,22],[112,28],
 [125,20],[133,28],[135,52],[130,72],[130,106],[117,112],[86,112],[61,108],[51,105],[43,94],[40,78]];
const restoreXs=182,restoreYs=675;
const openingCatShape=catTrace.map(([x,y])=>({x:x+restoreXs,y:y+restoreYs}));
export const roomOpeningCatHit=(x,y)=>contains(openingCatShape,x,y);
// Use the painted right-ear edge where it is in front of the planter.
// The larger floor-cleanup trace includes bare wood just east of the ear;
// those pixels must continue to belong to the planter.
const openingCatFrontEar=[[303,701],[306.5,702],[306.5,710],[305.5,713],[298,713],[298,709],[300,707]]
 .map(([x,y])=>({x,y}));
export const roomOpeningCatOwnsTouch=(x,y,propId)=>roomOpeningCatHit(x,y)&&
 (!propId||(propId==='door-flowers'&&contains(openingCatFrontEar,x,y)));

export function roomCatFloorDonor(x,offset,width){
 // Never sample the original baked cat at the right of the tail. The old
 // x+61 lookup copied the cat's dark forepaws back onto the threshold.
 const cleanFloorStart=139; // original art x=321, clear of paws and shadow
 // Translate and gently compress the left donor area rather than
 // clamping several columns onto one texture sample.
 const donor=x+offset,knee=176;
 return Math.min(width-1,donor>=knee?donor:Math.round(cleanFloorStart+
  Math.max(0,donor-98)*(knee-cleanFloorStart)/(knee-98)));
}
function cleanCat(source){
 const c=buffer(roomSize.width,roomSize.height),g=c.getContext('2d',{alpha:false,willReadFrequently:true});
 g.drawImage(source,0,0);
 const pw=211,ph=137,shot=g.getImageData(restoreXs,restoreYs,pw,ph),a=shot.data,pixels=new Uint8ClampedArray(a);
 const trace=catTrace.map(pt=>({x:pt[0],y:pt[1]}));
 const weight=(v,l,h)=>{const d=Math.max(0,Math.min(1,(v-l)/(h-l)));return d*d*(3-2*d);};
 const limb=(x,y)=>{
  let d=Infinity;
  for(let i=0,j=trace.length-1;i<trace.length;j=i++){
   const u=trace[j],v=trace[i],dx=v.x-u.x,dy=v.y-u.y;
   const t=Math.max(0,Math.min(1,((x-u.x)*dx+(y-u.y)*dy)/(dx*dx+dy*dy)));
   d=Math.min(d,Math.hypot(x-u.x-t*dx,y-u.y-t*dy));
  }
  return contains(trace,x,y)?1:1-weight(d,0,2.4);
 };
 for(let y=17;y<116;y++)for(let x=37;x<140;x++){
  const mix=limb(x,y);if(mix===0)continue;
  const dr=(y*pw+x)*4;
  const startRug=(88-x)*.22+70;
  const rug=weight(y,startRug-4,startRug+6);
  const stone=1-weight(x,76,85);
  const board=(Math.max(3,y-4)*pw+roomCatFloorDonor(x,68,pw))*4;
  const weave=(Math.min(ph-1,y+8)*pw+roomCatFloorDonor(x,61,pw))*4;
  const jamb=(Math.max(3,y-37)*pw+Math.max(31,x-16))*4;
  for(let z=0;z<3;z++){
   const wall=pixels[board+z]*(1-stone)+pixels[jamb+z]*stone;
   const newValue=wall*(1-rug)+pixels[weave+z]*rug;
   a[dr+z]+=mix*(newValue-a[dr+z]);
  }
 }
 g.putImageData(shot,restoreXs,restoreYs);
 return c;
}
const controls={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]};
function overlay(canvas,setScoreRaised){
 const d=document.createElement('dialog');d.setAttribute('aria-labelledby','target-room-dialog-title');
 d.style.cssText='border:1px solid #987d55;background:#272015;color:#fff0d2;border-radius:16px;padding:clamp(18px,4vw,36px);max-width:min(480px,86vw);line-height:1.65;box-shadow:0 15px 80px #0d0805a0';
 const head=document.createElement('h2');head.id='target-room-dialog-title';head.style.cssText='margin:0 40px 10px 0;font-weight:650;color:#f6d89e';
 const copy=document.createElement('div');
 const close=document.createElement('button');close.type='button';close.textContent='×';close.setAttribute('aria-label','關閉');close.style.cssText='position:absolute;right:10px;top:10px;min-width:44px;min-height:44px;padding:0;';
 close.addEventListener('click',()=>d.close());d.append(head,copy,close);canvas.insertAdjacentElement('afterend',d);
 const score=attachScorePaper(d,head,copy,close,canvas);
 d.addEventListener('close',()=>{setScoreRaised(false);score.prepare(false);canvas.focus({preventScroll:true});});
 return {d,show(lines,manuscript){
  head.textContent=lines[0];copy.replaceChildren();head.style.fontFamily=manuscript?'Georgia, serif':'inherit';
  for(const t of lines.slice(1)){const p=document.createElement('p');p.textContent=t;copy.append(p);}
  score.prepare(manuscript);d.showModal();setScoreRaised(manuscript);
  if(manuscript)score.animate();
 }};
}
// Keep the original room walking pace and use the outdoors walk/run ratio.
export const roomLocomotionSpeed=mode=>touchLocomotionSpeed(mode)*219/touchLocomotionSpeed('walk');
export function createTargetRoom({canvas,status,hero,heroRun=null,pet,faceWashCadence,strapFrames=()=>null,petFrames=()=>null,petStrokeFrames=()=>null,catRestFrames=()=>null,carryPreview={},blinkClock=createHeroBlink(),blinkBanks={},petStrokeBlinkBank=null,seStrapBlinkBank=null,greetFrames=()=>null,onExit=()=>{},onFrame=()=>{},transitionLocked=()=>false,canTrailExit=()=>false,art=new URL('./target-room-art.png?v=252-lossless',import.meta.url)}){
 const paintHumanStride=makeHumanWalkPainter(buffer),paintIdle=makeActorIdlePainter(buffer),touchRoute=createTouchRoute();
 const authoredHero=hero.authored?.length===72,canRun=authoredHero&&heroRun?.length===72;
 let catHeadingPivot=null;const roomRecallPivot=createCatRecallPivot();
 let scoreRaised=false,scoreCel=-1,scoreLeanFrames=null,scoreRelease=null,celloCel=-1,celloMoment=null;
 const celloAtlases={};
 let seStrapBlink=-1;
 let heroStride=null,heroLanding=null,catStride=null,catBrake=null,catSupport=null,strapBody=null,strapAtlas=null;
 const strapIdle=createHeroStrapIdle({supportsHeading:heading=>!!strapAtlas?.[heading]});
 const ctx=canvas.getContext('2d',{alpha:false}),media=matchMedia('(prefers-reduced-motion: reduce)');
 let scene,promise,imageJob,inside=false,navigation,companion,actor,cat,oldCat,keys=new Set(),catAwake=false,
  pending=null,inspectionTurn=null,route=[],last=0,raf=0,lastKey='',lastTarget=null,root=null,lightStart=0,reflectionVisible=false;
 const doorSwing=createRoomDoorSwing();let doorProgress=0,exitQueued=false,doorReadyAt=null,arrivalClose=null;
 const arrivalPreview=true;
 let solidRoom=false,solidScaleY=null,trailingRoom=null,trailingRoomFrame=null,trailingRoomAtlas=null,trailingRoomJob=null;
 function warmTrailingRoom(){
  if(!solidRoom||trailingRoomJob)return;
  trailingRoomJob=import('./target-room-trailing-close-art.js?v=409-outdoor-ring-close-pair').then(async m=>{
   const art=m.heroRoomTrailingClose,meta=m.heroRoomTrailingCloseTiming;
   if(meta?.cut!==trailingCut||meta?.initial?.join(',')!==[roomTrailingStart.x,roomTrailingStart.y].join(',')||
      meta?.final?.join(',')!==[roomTrailingFinish.x,roomTrailingFinish.y].join(',')||
      meta?.material?.join(',')!==trailingMaterial.join(',')||art?.frames?.length!==12)return;
   if(!art.frames.every((row,i)=>row?.rect&&Number.isFinite(row.foot)&&
     (i<3||row.stage==='pull'&&row.palm?.length===2&&row.palm.every(Number.isFinite))))return;
   const sheet=new Image();sheet.src=art.source;await sheet.decode();
   trailingRoomAtlas=art.frames.map(row=>({...row,sheet}));
  }).catch(()=>{});
 }
 function advanceTrailingRoom(t){
  if(!trailingRoom)return false;
  const draft=sampleRoomTrailing(t-trailingRoom.at,{reduced:media.matches||document.hidden});
  trailingRoomFrame=draft;
  const travel=Math.hypot(actor.x-draft.x,actor.y-draft.y);
  actor.x=draft.x;actor.y=draft.y;actor.travel+=travel;solidScaleY=draft.y;
  actor.walking=draft.stage==='approach';actor.heading=actor.walking?2:0;
  doorProgress=draft.opening;
  if(draft.stage==='cut'){
   exit({coherent:true,trailing:!media.matches&&!document.hidden,settledTrail:media.matches||document.hidden});
  }
  return true;
 }
 let pressureDoor=null,pressurePrepared=null,pressureReady=false,pressureFrame=null,pressureLoad=null,pressureDirection=null;
 function preparePressureDoor(){
  if(!pressureLoad)pressureLoad=import('./target-coherent-portal-room-art.js?v=431-solid-room-egress').then(m=>m.prepareCoherentRoomDoor()).then(result=>{pressureReady=!!result;pressurePrepared=result;return result;}).catch(()=>null);
  return pressureLoad;
 }
 const canUsePressureDoor=()=>!!pressureDoor&&!carryPreview.parked;
 function startPressureDoor(mode,now){
  if(!canUsePressureDoor()||!pressureDoor.start(mode,now,media.matches,solidRoom))return false;
  pressureDirection=mode;advancePressureDoor(now);return true;
 }
 function advancePressureDoor(now){
  const stage=pressureDoor?.sample(now);
  pressureFrame=stage;
  if(!stage)return false;
  const [ox,oy]=solidRoom&&!stage.finished?solidRoomOffset(pressureDirection,stage.phase,stage.open*.725,stage.f):[0,0];
  const x=stage.root.x+ox,y=stage.root.y+oy,dx=x-actor.x,dy=y-actor.y;
  actor.x=x;actor.y=y;solidScaleY=solidRoom&&!stage.finished?stage.root.y:null;actor.travel+=Math.hypot(dx,dy);
  doorProgress=stage.open*.725;
  actor.walking=!stage.finished&&(stage.phase==='cross'||stage.phase==='approach'||stage.phase==='withdraw');
  if(actor.walking&&Math.hypot(dx,dy)>.0001)actor.heading=headingFor(dx,dy,actor.heading);
  else if(!stage.finished)actor.heading=pressureDirection==='in'?arrivalDoorHeading:exitReachHeading;
  if(stage.finished){
   if(stage.from==='out'){
    lastTarget='exit';
    if(solidRoom&&trailingRoomAtlas&&canTrailExit()){
     if(media.matches||document.hidden)exit({coherent:true,settledTrail:true});
     else {trailingRoom={at:now};pressureFrame=null;advanceTrailingRoom(now);}
    }else exit({coherent:true});
   }
   else {actor.heading=arrivalRoomHeading;doorSwing.closeFrom(0,now);touchRoute.reset();setStatus('門關好了。');}
  }
  return true;
 }
 function inputLocked(){return arrivalPreview&&(pressureDoor?.locked()||!!trailingRoom||!!arrivalClose||!!exitDoorAction&&exitDoorAction.phase!=='approach'||transitionLocked());}
 let arrivalFrames=null,arrivalArtJob=null;
 const arrivalCel=()=>arrivalFrames&&arrivalClose?.renderArt&&!media.matches&&!document.hidden?
  roomEntryCloseCel(arrivalClose.sample.phase,arrivalClose.sample.fraction,doorProgress):-1;
 function warmArrivalClose(){
  if(!arrivalPreview||!authoredHero||media.matches||arrivalFrames||arrivalArtJob)return;
  arrivalArtJob=import('./target-room-entry-close-art.js?v=389-close-profile-extension').then(async ({heroRoomEntryClose})=>{
   if(heroRoomEntryClose.frames.length!==29)return;
   const sheet=await image(heroRoomEntryClose.source);
   arrivalFrames=heroRoomEntryClose.frames.map(frame=>({...frame,sheet}));
  }).catch(()=>{}).finally(()=>{arrivalArtJob=null;});
 }
 function arrivalView(){
  if(pressureFrame&&pressureDirection==='in'&&!pressureFrame.finished){
   const {phase,f,open,root,handTargets}=pressureFrame;
   return {phase,fraction:f,root,palm:handTargets?.[0]??null,opening:open*.725,art:true};
  }
  if(!arrivalClose)return null;
  const {phase,fraction}=arrivalClose.sample;
  const palm=projectRoomOakPoint(arrivalWoodPoint.x,arrivalWoodPoint.y,doorProgress);
  return {phase,fraction,root:{...arrivalRoomStance},palm:{x:palm.x,y:palm.y},opening:arrivalClose.opening,cel:arrivalCel(),art:arrivalClose.renderArt};
 }
 let exitNavigation=null,exitDoorAction=null,exitSafetyOpening=null,exitReachFrames=null,exitReachJob=null,exitCatWait=null;
 const exitCel=()=>exitReachFrames&&exitDoorAction&&!media.matches&&!document.hidden?
  roomExitReachCel(exitDoorAction.phase,exitDoorAction.fraction,doorProgress):-1;
 function warmExitReach(){
  if(!authoredHero||media.matches||exitReachFrames||exitReachJob)return;
  exitReachJob=import('./target-room-exit-reach-art.js?v=compact-pull-toe-roll').then(async ({heroRoomExitReach})=>{
   const sheet=await image(heroRoomExitReach.source);
   exitReachFrames=heroRoomExitReach.frames.map(frame=>({...frame,sheet}));
  }).catch(()=>{}).finally(()=>{exitReachJob=null;});
 }
 let pointerEvents=[];
 const cameraScale=y=>Math.max(.9,Math.min(1.63,1.17+(y-650)*.00123));
 const touchPet=createHeroPetContact({scaleAt:cameraScale});
 let petApproach=false,petPose=null,petAtlas=null,petApproachTurn=null;
 let catReactionAt=null,catReaction=null,catReactionTurn=[],catHitContext=null;
 const openingCatLook=createRoomCatWakeLook();
 let openingCatStep=null;
 const roomGreet=createHeroNotice({quiet:1950});
 let greet=null,greetCat=null,greetArt=null,greetBlink=-1,lastGreetAt=-Infinity;
 const clearGreet=()=>{roomGreet.reset();greet=greetCat=null;greetBlink=-1;};
 const catLoaf=createRoomCatRest({faceWashCadence}),eastWash=createRoomCatEastWash();let catRest=null,catRestAtlas=null,eastWashTap=false,catWakeAt=null,catYieldUntil=0,catYieldSide=null;
 function catRestSafe(root,heading=1){
  if(!root||root.heading!==heading)return false;
  if(heading===1?!roomLoafVisible(root,cameraScale(root.y)):mirrorProjection(root,68,51,cameraScale(root.y)))return false;
  const scale=cameraScale(root.y),clear=14*scale;
  return [[-clear,0],[clear,0],[0,-clear],[0,clear]].every(([dx,dy])=>
   navigation.lineClear(root,{x:root.x+dx,y:root.y+dy}))&&
   !roomOccluders.some(o=>root.y<o.depth&&[root.y-12*scale,root.y-34*scale].some(y=>contains(o.hit,root.x,y)));
 }
 function catStretchClear(root){
  const z=cameraScale(root.y);
  // Extending forepaws travel +33 native pixels from the fixed contact;
  // check the whole floor reach rather than the compact standing body.
  const stop={x:root.x+35*z,y:root.y};
  if(!navigation.lineClear(root,stop))return false;
  if(!roomLoafVisible(root,z)||mirrorProjection(root,66,56,z))return false;
  if(Math.abs(actor.y-root.y)<18*z&&actor.x>root.x-20*z&&actor.x<stop.x+15*z)return false;
  return !roomOccluders.some(o=>root.y<o.depth&&[root.y-8*z,root.y-27*z].some(y=>
   [root.x,root.x+17*z,stop.x].some(x=>contains(o.hit,x,y))));
 }
 function catRestUnoccluded(root){
  if(actor.y<=root.y)return true;
  const standing=hero.authored?.[actor.heading]??hero.idle[actor.heading];
  if(!standing)return false;
  const z=cameraScale(actor.y),catZ=cameraScale(root.y),[,,w,h]=standing.rect;
  if(actor.y-h*z>root.y-8*catZ)return true;
  const left=actor.x-standing.foot*z,right=left+w*z;
  // Room depth sorting paints a foreground player after the cat. Do not
  // choose to settle behind her case merely because the floor is walkable.
  return root.x+10*catZ<left||root.x-10*catZ>right;
 }
 function roomWakeClearance(z){
  const margin=11*z;
  return (c,h)=>navigation.lineClear(c,h)&&
   [[margin,0],[-margin,0],[0,margin],[0,-margin]].every(([dx,dy])=>
    navigation.lineClear(c,{x:c.x+dx,y:c.y+dy}));
 }
 function acknowledgeCat(point,z,now){
  // Petting is tried first, but even a southeast cat may have no clear
  // contact lane. A touch on its visible fur is still an acknowledgment.
  if(actor.walking||cat.walking||catRest||route.length||pending||!pet.authored||
     Math.abs(catSupport?.offset??0)>.12||!catRestUnoccluded(cat))return false;
  const pose=pet.authored[cat.heading];
  if(!pose)return false;
  if(!catPosePixel(point,cat,pose,z))return false;
  if(!media.matches&&!document.hidden&&catReactionAt===null){
   catReactionAt=now;
   const margin=11*z;
   catReactionTurn=roomCatTapFocus(cat,actor,(c,h)=>navigation.lineClear(c,h)&&
    [[margin,0],[-margin,0],[0,margin],[0,-margin]].every(([dx,dy])=>
      navigation.lineClear(c,{x:c.x+dx,y:c.y+dy})));
  }
  setStatus(media.matches?'橘白貓待在原地。':'橘白貓聽見你，歪頭聽了一下。');
  return true;
 }
 let paintedWalkingCat=null,paintedCatExtension=null,walkingCatTouch=null;
 function roomTouchPoint(e){
  const r=canvas.getBoundingClientRect();
  return {x:(e.clientX-r.left)*roomSize.width/r.width,y:(e.clientY-r.top)*roomSize.height/r.height};
 }
 function hitsPaintedWalkingCat(point){
  const stamp=paintedWalkingCat;
  return cat.walking&&paintedCatAt(point,stamp);
 }
 function visibleCatTouch(point){
  if(hitsPaintedWalkingCat(point))return 'walk';
  const stamp=paintedCatExtension;
  return stamp&&roomCatOutsideStandingTouch(point,stamp.root,stamp.z)&&paintedCatAt(point,stamp)?stamp.action:null;
 }
 function paintedCatAt(point,stamp){
  if(!stamp)return false;
  const x=Math.floor(point.x),y=Math.floor(point.y);
  const sample=benchLapCatPixel({x:x+.5,y:y+.5},stamp.root,stamp.pose,stamp.z);
  if(!sample)return false;
  catHitContext??=buffer(1,1).getContext('2d',{willReadFrequently:true});
  const g=catHitContext;g.clearRect(0,0,1,1);g.imageSmoothingEnabled=false;
  g.drawImage(stamp.pose.sheet,sample.x,sample.y,1,1,0,0,1,1);
  const source=g.getImageData(0,0,1,1).data;
  return source[3]>=224&&visiblyPaintedCatColor(source,ctx.getImageData(x,y,1,1).data);
 }
 function catPosePixel(point,root,pose,z){
  const sample=benchLapCatPixel(point,root,pose,z);
  if(!sample)return false;
  catHitContext??=buffer(1,1).getContext('2d',{willReadFrequently:true});
  const g=catHitContext;
  g.clearRect(0,0,1,1);g.imageSmoothingEnabled=false;
  g.drawImage(pose.sheet,sample.x,sample.y,1,1,0,0,1,1);
  return g.getImageData(0,0,1,1).data[3]>=112;
 }
 function hitsLiveCat(point,z){
  if(!catAwake||roomCatOutsideStandingTouch(point,cat,z))return false;
  // Keep the generous moving/warped affordance. A planted pose can use
  // the actually rendered opaque fur and a small local finger margin.
  if(cat.walking||catReaction||catBackPetPose(petPose?.stroke))return true;
  const {pose}=sprite(pet,cat);
  if(!pose)return true;
  const root={x:cat.x+(catSupport?.offset??0),y:cat.y},pad=2.5*z;
  return [[0,0],[-pad,0],[pad,0],[0,-pad],[0,pad]].some(([dx,dy])=>
   catPosePixel({x:point.x+dx,y:point.y+dy},root,pose,z));
 }
 let pendingPetTouch=null;
 function cancelPet(){
  pendingPetTouch=null;
  const wasActive=petApproach||touchPet.active();
  if(petApproach)route=[];
  petApproach=false;petApproachTurn=null;touchPet.cancel();petPose=null;
  return wasActive;
 }
 function visiblePetContact(heroRoot,catRoot,plan=null){
  const marks=plan??petContacts(heroRoot,catRoot,cameraScale);
  if(!marks||!navigation.lineClear(heroRoot,catRoot))return false;
  const covered=roomPetPointCovered;
  // A camera direction for the pet cels does not exist in the mirror yet.
  // Leave the normal reflection and cat behavior alone in that area.
  const reflected=(root,layer)=>{
   const p=layer.idle[root.heading]??layer.idle[1];
   return !!(p&&mirrorProjection(root,p.rect[2],p.rect[3],cameraScale(root.y)));
  };
  const pad=plan?[[0,0],[-9,-6],[-9,0],[-9,6],[0,-6],[0,6],[9,-6],[9,0],[9,6]]:[[0,0]];
  return !reflected(heroRoot,hero)&&!reflected(catRoot,pet)&&
   marks.every(m=>!m||(pad.every(([x,y])=>!covered(heroRoot,{x:m.hand.x+x,y:m.hand.y+y}))&&!covered(catRoot,m.head)));
 }
 function tryPet(now){
  if(!catAwake||!authoredHero||!pet.authored||media.matches||document.hidden||keys.size||route.length||pending||
     Math.abs(catSupport?.offset??0)>.12||companion.behavior().mode!=='follow')return false;
  petAtlas??=petFrames();
  if(!petAtlas)return false;
  const catZ=cameraScale(cat.y),margin=12*catZ;
  const turning=!catRest&&!catReaction&&petStrokeFrames()&&catRestUnoccluded(cat)?
   roomPetEastPreparation(cat,root=>[[margin,0],[-margin,0],[0,margin],[0,-margin]].every(([dx,dy])=>
    navigation.lineClear(root,{x:root.x+dx,y:root.y+dy}))):null;
  const target=turning??cat;
  const plan=heroPetRoute(actor,target,navigation,{scaleAt:cameraScale,maxRange:175,catClearance:30*catZ});
  if(!plan||!visiblePetContact(plan.goal,target))return false;
  if(turning){
   // Do not ask an East-facing cat to turn merely to perform the old
   // blocked-geometry fallback. Approve the entire genuine back stroke.
   const stroke=heroPetStrokePlan(plan.goal,target,cameraScale);
   if(!stroke||!visiblePetContact(plan.goal,target,stroke))return false;
  }
  if(plan.route.length||catRest||turning){
   route=plan.route;petApproach=true;petApproachTurn=turning?{at:now}:null;actor.locomotionMode='walk';
   setStatus('你走到橘白貓旁邊。');
  }else{
   if(!touchPet.begin(now,actor,cat,{clear:visiblePetContact(actor,cat),wholeStroke:!!petStrokeFrames(),strokeVisible:points=>visiblePetContact(actor,cat,points)}))return false;
   setStatus('你輕輕摸了摸橘白貓。');
  }
  return true;
 }
 const setStatus=t=>{if(status)status.textContent=t;};
 const warmImage=()=>imageJob??=image(art).then(original=>{
  if(original.naturalWidth!==1672||original.naturalHeight!==941)throw Error('房間參考圖尺寸不同');
  return original;
 }).catch(error=>{imageJob=null;throw error;});
 let sideCelloBlink=-1,ordinaryBlink=-1,petStrokeBlink=-1;
 function loadCello(kind){
  if(celloAtlases[kind])return celloAtlases[kind];
  const state=celloAtlases[kind]={frames:null,failed:false};
  if(kind==='side'&&!media.matches){
   import('./target-room-cello-blink-art.js').then(async({heroRoomCelloBlink})=>{
    const sheet=await image(heroRoomCelloBlink.source);
    state.blinks=heroRoomCelloBlink.frames.map(frame=>({...frame,sheet}));
   }).catch(()=>{});
  }
  (kind==='rear'?import('./target-room-cello-tiptoe-art.js?v=rear-identity-bent-elbow-2').then(m=>m.heroRoomCelloTiptoe):
   import('./target-room-cello-reach-art.js?v=hero-cello-identity-1').then(m=>m.heroRoomCelloReach))
   .then(async atlas=>{
    const sheet=await image(atlas.source);state.frames=atlas.frames.map(frame=>({...frame,sheet}));
   }).catch(()=>{state.failed=true;});
  return state;
 }
 const routeHeading=(item,root)=>item.celloKind==='rear'?celloTiptoeHeading:roomInspectionHeading(item.id,root);
 let preloadDemanded=false;
 const preload=()=>promise??=(async()=>{
  const original=await warmImage();
  let since=performance.now();
  // Optional background room preparation must yield to outdoor touch and
  // painting between expensive synchronous groups. Real door entry asks
  // the same shared build to complete without further optional pauses.
  const needsTurn=()=>!preloadDemanded&&performance.now()-since>=4;
  const giveTurn=()=>new Promise(resolve=>setTimeout(()=>{since=performance.now();resolve();},0));
  if(authoredHero)loadCello('side');
  const clean=cleanCat(original);
  if(needsTurn())await giveTurn();
  if(authoredHero)import('./target-room-score-lean-art.js?v=294-native-north').then(async ({heroScoreLean})=>{
   const sheet=await image(heroScoreLean.source);scoreLeanFrames=heroScoreLean.frames.map(frame=>({...frame,sheet}));
  }).catch(()=>{});
  const doorClosed=makeRoomClosedDoor(buffer),doorMotion=makeRoomDoorMotionArt(buffer,doorClosed,original,{currentView:()=>pressureDoor?.locked()?coherentRoomDoorView:null});
  if(needsTurn())await giveTurn();
  const jambSource=buffer(291,757),jambContext=jambSource.getContext('2d');jambContext.drawImage(clean,0,0);doorMotion.paintOpen(jambContext);doorMotion.paintStoneJoin(jambContext);
  const model={original,doorClosed,doorMotion,clean};
  model.scoreBlank=makeScoreBlank(original,buffer);
  if(needsTurn())await giveTurn();
  model.musicStand=makeRoomMusicStand(original,buffer);
  if(needsTurn())await giveTurn();
  model.bookshelf=makeRoomBookshelf(original,buffer);
  if(needsTurn())await giveTurn();
  model.manuscriptDesk=makeManuscriptDesk(original,buffer);
  if(needsTurn())await giveTurn();
  model.innerJamb=makeInnerJamb(jambSource,buffer);
  if(needsTurn())await giveTurn();
  model.wardrobe=makeWardrobe(original,buffer);
  if(needsTurn())await giveTurn();
  model.windowChest=makeWindowChest(original,buffer);
  if(needsTurn())await giveTurn();
  model.doorPlanter=makeRoomDoorPlanter(original,buffer);
  if(needsTurn())await giveTurn();
  model.mirrorModel=makeRoomMirrorModel(original,buffer);
  if(needsTurn())await giveTurn();
  model.deskChair=makeDeskChair(original,buffer);
  if(needsTurn())await giveTurn();
  model.celloModel=makeRoomCello(original,buffer);
  if(needsTurn())await giveTurn();
  model.musicChair=makeMusicChair(original,buffer);
  if(needsTurn())await giveTurn();
  model.optics=makeRoomOptics(buffer,roomObjects);
  if(needsTurn())await giveTurn();
  model.curtains=makeRoomCurtains(original,buffer);
  scene=model;
  return scene;
 })().catch(error=>{
  // Preloading is opportunistic. A dropped first response must not poison
  // the door for every later entry attempt in this page.
  promise=null;imageJob=null;throw error;
 });
 function exitView(){
  if(trailingRoomFrame)return {phase:'trailing-'+trailingRoomFrame.stage,fraction:trailingRoomFrame.f,path:0};
  if(pressureDirection==='out'&&pressureFrame&&!pressureFrame.finished)return {phase:pressureFrame.phase,fraction:pressureFrame.f,path:0};
  return exitDoorAction&&{phase:exitDoorAction.phase,fraction:exitDoorAction.fraction,path:exitDoorAction.path.length};
 }
 function view(){return {active:inside,solidDoor:solidRoom,doorProgress,arrivalClose:arrivalView(),doorInputLocked:inputLocked(),exitDoorCel:exitCel(),exitDoorAction:exitView(),player:actor&&{...actor},cat:cat&&{...cat},catAwake,reflectionVisible,scoreRaised,scoreCel,celloCel,celloBlink:inside?sideCelloBlink:-1,eastBlink:inside&&actor?.heading===2?ordinaryBlink:-1,eastBlinkReady:!!blinkBanks[2]?.ready,southBlink:inside&&actor?.heading===0?ordinaryBlink:-1,southBlinkReady:!!blinkBanks[0]?.ready,seBlink:inside&&actor?.heading===1?ordinaryBlink:-1,seBlinkReady:!!blinkBanks[1]?.ready,westBlink:inside&&actor?.heading===6?ordinaryBlink:-1,westBlinkReady:!!blinkBanks[6]?.ready,swBlink:inside&&actor?.heading===7?ordinaryBlink:-1,swBlinkReady:!!blinkBanks[7]?.ready,celloGesture:celloMoment?.kind??pending?.celloKind??null,celloMoment:celloMoment?.phase??null,catRest:catRest?.key??null,greet:{hero:greet?.key??null,cat:greetCat?.cel??null,blink:greetBlink},catHeadingPivot,catBrake:catBrake?.frame??null,catStride:catStride?.frame??null,catReaction:catReaction?.key??null,pending:pending?.id??null,route:route.length,lastTarget,dialog:root?.d.open??false,catBehavior:companion?.behavior()??null,seStrapBlink:inside?seStrapBlink:-1,heroStrapFrame:strapBody?.frame??null,heroStrapRecovery:!!strapBody?.releasing,heroPose:actor?frameFromStride(actor.heading,!actor.walking&&heroLanding?heroLanding:heroStride,(actor.walking||!!heroLanding)&&!media.matches):null,heroLanding:heroLanding?.frame??null,heroRunFrames:canRun?heroRun.length-8:0,petContact:{blink:petStrokeBlink,blinkReady:!!petStrokeBlinkBank?.ready,approaching:petApproach,stroke:petPose?.stroke??null,phase:petPose?.frame??null,error:petPose?.contact?.error??null}};}
 function init(arrivalHeading,exteriorOpening){
  const staged=arrivalPreview&&Number.isFinite(exteriorOpening)&&exteriorOpening>0;
  actor={...(staged?arrivalRoomStance:roomSpawn),heading:Number.isInteger(arrivalHeading)&&arrivalHeading>=0&&arrivalHeading<8?arrivalHeading:1,walking:false,travel:0,locomotionMode:'walk'};
  // Reset old double-tap pairing, not an in-flight canvas contact.
  if(arrivalPreview)touchRoute.reset();else touchRoute.interrupt();strapIdle.reset();catLoaf.reset();eastWash.reset();eastWashTap=false;clearGreet();catRest=null;cancelPet();heroStride=heroLanding=catStride=catBrake=catSupport=strapBody=null;
  navigation??=createRoomNavigation();cat={...catSpawn,heading:1,walking:false,travel:0};oldCat=cat;
  companion=createCompanion({navigation,initial:catSpawn,gap:59,recallGap:44,pace:165,catchUp:365,runPace:354,temperament:{radius:112,idleDelay:6.4}});
  const now=performance.now();
  if(staged&&startPressureDoor('in',now)){arrivalClose=null;doorSwing.closeFrom(0,now);}
  else if(staged){
   const opening=arrivalOpeningFor(exteriorOpening);
   const renderArt=!!arrivalFrames&&!media.matches&&!carryPreview.parked&&!carryPreview.body?.[arrivalDoorHeading];
   // Select one complete presentation at the cut. A delayed atlas must
   // not replace the character halfway through placing her hand.
   arrivalClose={opening,elapsed:0,from:actor.heading,renderArt,sample:sampleRoomArrivalClose(0,opening,!renderArt)};
   doorProgress=opening;doorSwing.closeFrom(0,now);
  }else{arrivalClose=null;doorSwing.enter(now,media.matches);doorProgress=media.matches?0:1;}
  exitQueued=false;doorReadyAt=null;exitDoorAction=exitSafetyOpening=exitCatWait=null;
  roomRecallPivot.reset();openingCatLook.reset();openingCatStep=null;catHeadingPivot=null;scoreRaised=false;scoreRelease=null;scoreCel=celloCel=-1;celloMoment=null;catAwake=false;catWakeAt=null;catYieldUntil=0;catYieldSide=null;catReactionAt=catReaction=null;pending=inspectionTurn=null;lastTarget=null;route=[];keys.clear();lastKey='';last=0;lightStart=performance.now();reflectionVisible=false;
 }
 async function enter({valid=()=>true,arrivalHeading=1,exteriorOpening=null,useCoherentDoor=false,useSolidDoor=false}={}){
  if(inside)return;
  preloadDemanded=true;warmArrivalClose();
  const [,prepared]=await Promise.all([preload(),preparePressureDoor()]);if(inside||!valid())return;
  pressureDoor=useCoherentDoor?prepared:null;
  solidRoom=!!pressureDoor&&useSolidDoor&&solidPortalReady();solidScaleY=null;
  pressureDoor?.sampleShutSill(g=>{g.drawImage(scene.clean,0,0);scene.doorClosed(g);});
  if(!root)root=overlay(canvas,v=>{
   if(!v&&inside&&scoreRaised&&scoreCel===3&&scoreLeanFrames&&actor.heading===4&&!media.matches&&!document.hidden)
    scoreRelease={at:null};
   scoreRaised=v;
  });
  init(arrivalHeading,exteriorOpening);inside=true;warmExitReach();warmTrailingRoom();
  setStatus('你走進琴房。點地板或用方向鍵走動；點物件會走近查看。按 E 可查看附近物件。');
  canvas.focus({preventScroll:true});render();raf=requestAnimationFrame(loop);
 }
 function exit({coherent=false,trailing=false,settledTrail=false}={}){
  if(!inside)return false;
  inside=false;exitQueued=false;doorReadyAt=null;exitDoorAction=exitSafetyOpening=arrivalClose=null;cancelPet();cancelAnimationFrame(raf);keys.clear();touchRoute.interrupt();strapIdle.reset();catLoaf.reset();eastWash.reset();eastWashTap=false;clearGreet();catRest=null;strapBody=null;pending=inspectionTurn=celloMoment=null;
  if(root?.d.open)root.d.close();
  trailingRoom=null;trailingRoomFrame=null;
  onExit({coherent,solid:coherent&&solidRoom,trailing,settledTrail});solidRoom=false;solidScaleY=null;canvas.focus({preventScroll:true});return true;
 }
 function canCallCat(){return inside&&!inputLocked()&&!root?.d.open&&!!companion;}
 function callCat(){
  if(!canCallCat())return false;
  if(companion.behavior().mode==='called')return true;
  touchRoute.interrupt();
  if(touchPet.queue(performance.now(),callCat))return true;
  cancelPet();cancelCelloInspection();cancelExitAction();
  const alreadyCalling=companion.behavior().mode==='called';
  if(!companion.call())return false;
  if(!alreadyCalling)roomRecallPivot.request(catAwake&&!catRest&&!catReaction&&!cat.walking&&!!pet.authored&&
   !actor.walking&&!route.length&&!pending&&!media.matches&&!document.hidden);
  // The opening plate is a seated cat. Recall owns its route immediately,
  // but its paws stay at that root until the existing authored rise ends.
  // A repeated call cannot restart a rise that's already being played.
  if(!catAwake&&pet.authored&&!media.matches&&!document.hidden)catWakeAt=performance.now();
  catYieldUntil=0;catYieldSide=null;catReactionAt=catReaction=null;catAwake=true;touchRoute.interrupt();
  setStatus('你輕聲呼喚，橘白貓朝你走來。');
  return true;
 }
 function goToObject(id,chooseMode=()=>{touchRoute.interrupt();return 'walk';}){
  if(!inside||root?.d.open||inputLocked())return false;
  cancelPet();
  const item=roomObjects.find(o=>o.id===id);
  if(!item)return false;
  if(id==='exit'){
   if(exitDoorAction){const mode=chooseMode('exit');if(exitDoorAction.phase==='approach')actor.locomotionMode=mode;return true;}
   exitNavigation??=createRoomNavigation(10,{ignoreOldDoorLeaf:true});
   const path=exitNavigation.findPath(actor,canUsePressureDoor()?pressureDoor.pullStance:exitReachRoot);
   if(!path)return false;
   cancelCelloInspection();pending=inspectionTurn=null;route=[];keys.clear();exitSafetyOpening=null;
   actor.locomotionMode=chooseMode('exit');
   exitDoorAction={phase:'approach',at:null,fraction:0,path};
   // Accepting the door destination is an actual walk command. The cat
   // gets the ordinary seated-to-stand wake, without delaying the heroine.
   if(!catAwake&&!media.matches&&!document.hidden){
    if(pet.authored)catWakeAt=performance.now();
    catAwake=true;
   }
   setStatus('你走向門環。');return true;
  }
  const kind=item.id==='cello'?(pending?.celloKind??celloGestureFor(actor)):null;
  let celloKind=kind;
  let next=navigation.findPath(actor,kind==='rear'?celloTiptoeApproach:item.approach);
  if(!next&&kind==='rear'){
   celloKind='side';next=navigation.findPath(actor,item.approach);
  }
  if(!next){setStatus('這裡被擋住了，請換個方向。');return false;}
  cancelCelloInspection();cancelExitAction();exitQueued=false;doorReadyAt=null;route=next;pending=celloKind?{...item,celloKind}:item;inspectionTurn=null;
  if(celloKind&&authoredHero&&!media.matches)loadCello(celloKind);keys.clear();actor.locomotionMode=chooseMode(item.id);setStatus(id==='exit'?'你朝門口走去。':'你走向'+item.label+'。');return true;
 }
 function cancelExitAction(){
  if(!exitDoorAction)return;
  exitDoorAction=exitCatWait=null;
  if(doorProgress>0){
   // Don't shut the leaf onto an interrupted actor still on the sill.
   if(actor.x<222&&actor.y<870)exitSafetyOpening=doorProgress;
   else doorSwing.closeFrom(doorProgress,performance.now());
  }
 }
 function waitByExit(dt,t){
  if(document.hidden){exitCatWait=null;return null;}
  const current=companion.view();
  if(!exitCatWait){
   const direct=planRoomExitCat(navigation,current);
   const blocked=direct?.route.length&&!advanceRoomExitCat({current,goal:direct.route[0],hero:actor,opening:doorProgress,navigation,dt,run:actor.locomotionMode==='run'});
   const detour=blocked&&planRoomExitCatDetour(navigation,current,actor,doorProgress,direct.goal);
   exitCatWait={plan:detour||direct,shifted:!!detour};
  }
  const points=exitCatWait.plan?.route;
  if(!points?.length){
   if(exitCatWait.plan?.goal&&pet.authored&&!media.matches){
    const target=headingFor(actor.x-current.x,actor.y-current.y,oldCat.heading);
    exitCatWait.face??={at:t,headings:benchTurnHeadings(oldCat.heading,target)};
    const {headings,at}=exitCatWait.face;
    if(headings.length)catHeadingPivot=headings[Math.min(headings.length-1,Math.floor((t-at)/53))];
   }
   return current;
  }
  const checked=goal=>advanceRoomExitCat({current,goal,hero:actor,opening:doorProgress,navigation,dt,run:actor.locomotionMode==='run'});
  const step=checked(points[0]);
  if(!step){
   exitCatWait.blockedAt??=t;
   if(!exitCatWait.shifted&&t-exitCatWait.blockedAt>=230){
    exitCatWait.shifted=true;
    const next=planRoomExitCatDetour(navigation,current,actor,doorProgress,exitCatWait.plan.goal);
    if(next)exitCatWait.plan=next;
   }
   return current;
  }
  exitCatWait.blockedAt=null;
  if(!companion.rebase(step.to,current.travel+step.step))return current;
  if(step.arrived)points.shift();
  return {...companion.view(),walking:true};
 }
 function advanceExitAction(t,dt){
  const a=exitDoorAction;
  if(!a)return false;
  const next=(phase,path=[])=>{a.phase=phase;a.fraction=0;a.at=t;a.path=path;};
  const walk=(opening,check=true,mode='walk')=>consumeWalkRoute(a.path,roomLocomotionSpeed(mode)*dt,(pt,budget)=>motion(pt,budget,exitNavigation,check?opening:null));
  if(a.phase==='approach'){
   if(walk(0,false,actor.locomotionMode)&&doorProgress<=.001){
    actor.heading=exitReachHeading;actor.walking=false;if(arrivalPreview)touchRoute.reset();
    if(startPressureDoor('out',t))exitDoorAction=null;else next('reach');
   }
   return true;
  }
  const step=roomExitDoorClock(a.phase,t-a.at,media.matches);
  a.fraction=step.fraction;doorProgress=step.progress;
  if(a.phase==='pull'){
   const root=exitPullFootRoot(step.progress);
   if(exitNavigation.lineClear(actor,root)){
    actor.travel+=Math.hypot(root.x-actor.x,root.y-actor.y);
    actor.x=root.x;actor.y=root.y;
   }
  }
  if(a.phase==='reach'&&step.fraction===1)next('pull');
  else if(a.phase==='pull'&&step.fraction===1)next('lower');
  else if(a.phase==='lower'&&step.fraction===1)next('step',[exitReleaseRoot]);
  else if(a.phase==='step'){
   const reached=walk(exitCrossAt);
   actor.heading=exitReachHeading;
   if(reached)next('cross',exitDetour.slice());
  }
  else if(a.phase==='cross'&&walk(exitCrossAt)){
   lastTarget='exit';exit();return true;
  }
  return true;
 }
 function cancelCelloInspection(){
  // A valid new target is accepted by the caller. When the heroine was
  // actually reaching, lower on those same planted toes before consuming
  // that route; newer valid touches replace it even during withdrawal.
  const kind=pending?.celloKind;
  const previewContact=inspectionTurn?.visibleContactAt!=null;
  if(kind&&inspectionTurn?.reachAt!=null&&celloAbortCel(celloCel,0,previewContact)>=0&&!media.matches&&!document.hidden)
   celloMoment={kind,phase:'abort',from:celloCel,previewContact,at:null};
  else if(celloMoment?.phase!=='abort')celloMoment=null;
  celloCel=-1;
  if(kind)pending=inspectionTurn=null;
 }
 function interact(o){
  lastTarget=o.id;
  if(o.id==='exit'){if(media.matches){exit();return;}exitQueued=true;return;}
  const heading=routeHeading(o,actor);if(heading!==null)actor.heading=heading;
  setStatus(o.label+'。');
  root.show(o.dialog,o.id==='manuscript');
 }
 function motion(aim,budget,nav=navigation,opening=null){
  const dx=aim.x-actor.x,dy=aim.y-actor.y,d=Math.hypot(dx,dy);
  if(d<.001)return {arrived:true,spent:0};
  const dist=Math.min(d,budget),q=dist/d;
  const dest={x:actor.x+dx*q,y:actor.y+dy*q};
  if(!nav.lineClear(actor,dest))return {arrived:false,spent:0};
  if(opening!==null){
   const clearance=exitDoorClearance(dest,opening);
   // The authored planted toes are deliberately near the slab at the
   // handle. A valid interrupted step may move away, never into it.
   if(clearance<10&&clearance<=exitDoorClearance(actor,opening))return {arrived:false,spent:0};
  }
  Object.assign(actor,dest);actor.travel+=dist;
  actor.heading=headingFor(dx,dy,actor.heading);actor.walkDirection={x:dx/d,y:dy/d};actor.walking=dist>0;
  return {arrived:dist>=d,spent:dist};
 }
 function sprite(layer,a,heading=a.heading){
  if(layer===hero&&a===actor&&heading===a.heading){
   const pose=trailingRoomFrame?trailingRoomAtlas?.[trailingRoomFrame.cel]:pressureDoor?.pose(pressureFrame);
   if(pose)return {pose,registered:null,gait:null,standingBasis:hero.authored?.[heading]};
  }
  const moving=a.walking&&!media.matches,z=cameraScale(a.y);
  if(!moving&&layer===hero&&heading===arrivalDoorHeading&&!carryPreview.body?.[heading]){
   const p=arrivalFrames?.[arrivalCel()];
   if(p)return {pose:p,registered:null,gait:null,standingBasis:hero.authored?.[heading]};
  }
  if(!moving&&layer===hero&&!carryPreview.body?.[heading]){
   const p=exitReachFrames?.[exitCel()];
   if(p)return {pose:p,registered:null,gait:null,standingBasis:hero.authored?.[heading]};
  }
  if(!moving&&layer===hero&&greet&&heading===greet.heading){
   const pose=heading===2&&Number.isInteger(greet.frame)?
    (greetBlink>=0?greetArt?.blink?.[greet.frame*2+greetBlink]:null)??greetArt?.hero?.[greet.frame]:hero.authored?.[heading];
   if(pose)return {pose,registered:null,gait:null,standingBasis:hero.authored?.[heading]};
  }
  if(!moving&&layer===pet&&heading===6&&greetCat&&greetArt?.cat?.[greetCat.cel])
   return {pose:greetArt.cat[greetCat.cel],registered:null,gait:null,standingBasis:pet.authored?.[heading]};
  if(!moving&&layer===pet&&catRest&&heading===(catRest.atlas==='eastWash'?2:1)&&catRestAtlas?.[catRest.atlas]?.[catRest.cel])
   return {pose:catRestAtlas[catRest.atlas][catRest.cel],registered:null,gait:null,standingBasis:pet.authored?.[heading]};
  if(!moving&&layer===pet&&catBrake&&(heading===2||heading===6)&&!media.matches){
   const pose=pet.authored?.[frameFromStride(heading,catBrake,true)];
   if(pose)return {pose,registered:null,gait:null,standingBasis:pet.authored[heading]};
  }
  if(!moving&&layer===hero&&heading===1&&petPose&&petAtlas?.[petPose.frame]){
   const stroke=petStrokeBlinkBank?.pose(petPose.stroke?.frame,petStrokeBlink)??petStrokeFrames()?.[petPose.stroke?.frame];
   return stroke?{pose:stroke,registered:{x:0,y:stroke.yRise,lower:0},gait:null}:{pose:petAtlas[petPose.frame],registered:null,gait:null};
  }
  const celloKind=celloMoment?.kind??pending?.celloKind;
  const celloPose=celloKind&&heading===(celloKind==='rear'?celloTiptoeHeading:2)?celloAtlases[celloKind]?.frames?.[celloCel]:null;
  if(!moving&&layer===hero&&celloPose)
   return {pose:(celloKind==='side'&&sideCelloBlink>=0?celloAtlases.side.blinks?.[celloCel*2+sideCelloBlink]:null)??celloPose,registered:null,gait:null,standingBasis:hero.authored[heading]};
  if(!moving&&layer===hero&&heading===4&&scoreLeanFrames?.[scoreCel])
   return {pose:scoreLeanFrames[scoreCel],registered:null,gait:null,standingBasis:hero.authored[heading]};
  if(!moving&&layer===hero&&heroLanding&&!media.matches){
   const pose=heroRun[frameFromStride(heading,heroLanding,true)];
   if(pose)return {pose,registered:registeredHeroPose(heroLanding,heading,'run'),gait:null,standingBasis:hero.authored[heading]};
  }
  if(!moving&&layer===hero){
   // Projection selects real art for the displayed facing without changing
   // the action frame or the player's actual heading.
   const display=carryPreview.body?.[heading]??(strapBody?strapAtlas?.[heading]:null);
   const pose=(!carryPreview.body?.[heading]?seStrapBlinkBank?.pose(strapBody,heading,seStrapBlink):null)??display?.[strapBody?.frame??seCarry.standingFrame];
   if(pose)return {pose,registered:null,gait:null,standingBasis:hero.authored[heading]};
  }
  const mode=layer===hero&&canRun&&a.locomotionMode==='run'?'run':'walk';
  const atlas=mode==='run'?heroRun:((layer===hero&&authoredHero)||layer===pet)?layer.authored:null;
  const backing=layer===hero&&moving&&exitDoorAction?.phase==='step'&&heading===exitReachHeading;
  // Use the native NW steps in reverse while she backs away from the ring.
  // Traversal, speed and foot root are untouched.
  const stride=layer===hero?(backing&&heroStride?{...heroStride,frame:(8-heroStride.frame)%8}:heroStride):catStride;
  const gait=!atlas&&moving&&layer===hero?humanWalkSample(a.travel,indoorStepDistance,heading,z,a.walkDirection):null;
  const key=frameFromStride(heading,stride,moving);
  const pose=atlas?.[key]??(moving?
    layer.steps[heading*2+(gait?gait.pose:walkingFrame(a.travel,layer.stride,2))]:layer.idle[heading]);
  const registered=moving&&authoredHero&&layer===hero&&atlas&&pose===atlas[frameFromStride(heading,stride,true)]?
    registeredHeroPose(heroStride,heading,mode):null;
  const blinking=layer===hero&&atlas&&heading===actor.heading?blinkBanks[heading]?.pose(key,mode,moving,ordinaryBlink):null;
  return {pose:blinking??pose,registered,gait,standingBasis:layer===hero&&(heading===2||heading===0)?hero.authored?.[heading]:undefined};
 }
 function painter(layer,a,now){
  const {pose:p,registered,gait,standingBasis}=sprite(layer,a,layer===hero?greet?.heading??a.heading:a.heading);
  if(!p)return;
  const support=layer===pet?(catSupport?.offset??0):0,z=cameraScale(layer===hero&&solidScaleY!==null?solidScaleY:a.y),[,,w,h]=p.rect;
  if(layer===pet&&!gait&&!registered){
   if(a.walking)paintedWalkingCat={root:{x:a.x+support,y:a.y},pose:p,z};
   else if(!catReaction&&(catRest?.atlas==='alert'||catRest?.atlas==='stretch')&&p===catRestAtlas?.[catRest.atlas]?.[catRest.cel])
    paintedCatExtension={root:{x:a.x+support,y:a.y},pose:p,z,action:catRest.atlas};
  }
  ctx.fillStyle='rgba(45,26,13,.19)';ctx.beginPath();
  const shadowWidth=standingBasis?.rect[2]??(layer===hero&&petPose?(hero.authored?.[a.heading]?.rect[2]??w):w);
  ctx.ellipse(a.x+support,a.y,Math.max(8,shadowWidth*.27)*z,4*z,0,0,2*Math.PI);ctx.fill();
  ctx.save();ctx.translate(a.x+support,a.y);ctx.scale(z,z);ctx.imageSmoothingEnabled=false;
  const strokeReaction=layer===pet?catBackPetPose(petPose?.stroke):null;
  if(gait)paintHumanStride(ctx,p,gait,a.heading);
  else if(strokeReaction&&!a.walking)paintIdle(ctx,p,'cat',a.heading,strokeReaction,true);
  else if(layer===pet&&catReaction&&(catReaction.ear||catReaction.look||catReaction.nod||catReaction.tail)&&!a.walking)paintIdle(ctx,p,'cat',a.heading,catReaction,true);
  else paintRoomPose(ctx,p,registered);
  // Legacy warped boots keep their old upper-body tint clip. The authored
  // sprites use exactly the same registration in their color and sun tint.
  if(gait){ctx.save();ctx.beginPath();ctx.rect(-p.foot-2,-h-1,w+4,h-44);ctx.clip();}
  scene.optics.tintSprite(ctx,p,a,z,Math.max(0,now-lightStart),media.matches,registered,standingBasis);
  if(gait)ctx.restore();
  ctx.restore();
 }
 function wantsExitDoor(){
  return exitQueued||pending?.id==='exit'&&Math.hypot(actor.x-pending.approach.x,actor.y-pending.approach.y)<121;
 }
 const backgroundLantern=new Path2D();backgroundLantern.moveTo(19,257);backgroundLantern.lineTo(42,251);backgroundLantern.lineTo(56,238);backgroundLantern.lineTo(67,224);backgroundLantern.lineTo(84,222);backgroundLantern.lineTo(98,225);backgroundLantern.lineTo(102,240);backgroundLantern.lineTo(113,252);backgroundLantern.lineTo(106,263);backgroundLantern.lineTo(101,307);backgroundLantern.lineTo(95,321);backgroundLantern.lineTo(91,329);backgroundLantern.lineTo(80,331);backgroundLantern.lineTo(74,339);backgroundLantern.lineTo(62,337);backgroundLantern.lineTo(54,333);backgroundLantern.lineTo(49,341);backgroundLantern.lineTo(41,342);backgroundLantern.lineTo(29,335);backgroundLantern.lineTo(19,334);backgroundLantern.closePath();
 function render(now=performance.now()){
  paintedWalkingCat=paintedCatExtension=null;
  const bg=catAwake?scene.clean:scene.original,p=doorProgress,nativeArch=solidRoom&&roomUsesNativeArch();
  ctx.drawImage(bg,0,0);
  if(nativeArch)scene.doorMotion.paintOpen(ctx);
  else {
  if(p<=0)scene.doorClosed(ctx);
  else {scene.doorMotion.paintOpen(ctx);if(!pressureDoor){scene.doorMotion.paintSillShadow(ctx,p);scene.doorMotion.paintDoorFootprint(ctx,p);}}
  scene.doorMotion.paintStoneJoin(ctx);
  }
  if(solidRoom)paintSolidPortal(ctx,'room',p);
  else if(pressureDoor){
   pressureDoor.paintRoomFrame(ctx,p);
   scene.doorMotion.paintDoorFootprint(ctx,p);
  }
  scene.windowChest.paintSurface(ctx);
  scene.doorPlanter.paintSurface(ctx);
  if(scoreRaised)scene.scoreBlank(ctx);
  scene.curtains.paint(ctx,now-lightStart,media.matches);
  const actors=catAwake?[{a:actor,l:hero},{a:cat,l:pet}]:[{a:actor,l:hero}];
  actors.sort((u,v)=>u.a.y-v.a.y);
  const reflected=actors.map(({a,l})=>({
   actor:a,layer:l,sprite:heading=>sprite(l,a,heading),
   // The pane sees the other side. Use that native atlas heading and
   // the same listening clock, rather than reflecting the displayed face.
   paintPose:l===pet&&catReaction?.cueTime!=null&&!media.matches?
    (g,pose,heading)=>paintIdle(g,pose,'cat',heading,roomCatTapResponse(heading,catReaction.cueTime)??catReaction,true):null}));
  reflectionVisible=scene.optics.drawMirror(ctx,scene.original,reflected,cameraScale);
  scene.optics.drawLight(ctx,Math.max(0,now-lightStart),media.matches);
  const {parked:casePose}=carryPreview,parked={x:roomSpawn.x+92,y:roomSpawn.y-21,scale:cameraScale(roomSpawn.y-21)};
  let caseDrawn=!casePose;
  const movingDoor=p>0&&p<1;
  let drawDoorAfter=-1;
  if(movingDoor)for(let i=0;i<actors.length;i++){
   const a=actors[i].a;if(solidRoom?solidLeafIsInFront(a.x,a.y,p):scene.doorMotion.blocks(a,p))drawDoorAfter=i;
  }
  if(movingDoor&&drawDoorAfter<0&&!solidRoom)scene.doorMotion.paintLeaf(ctx,p);
  for(let i=0;i<actors.length;i++){
   const {a,l}=actors[i];
   if(!caseDrawn&&a.y>=parked.y){paintParkedCase(ctx,casePose,parked);caseDrawn=true;}
   painter(l,a,now);
   for(const o of roomOccluders){
    if(o.id==='stand'){scene.musicStand.paintOver(ctx,a);continue;}
    if(o.id==='shelf'){scene.bookshelf.paintOver(ctx,a);continue;}
    if(o.id==='manuscript'){scene.manuscriptDesk.paintOver(ctx,a);continue;}
    if(o.id==='desk-chair'){scene.deskChair.paintOver(ctx,a);continue;}
    if(o.id==='inner-jamb'){scene.innerJamb.paintOver(ctx,a);continue;}
    if(o.id==='door-leaf')continue;
    if(o.id==='wardrobe'){scene.wardrobe.paintOver(ctx,a);continue;}
    if(o.id==='chest'){scene.windowChest.paintOver(ctx,a);continue;}
    if(o.id==='door-flowers'){scene.doorPlanter.paintOver(ctx,a);continue;}
    if(o.id==='mirror'){
     scene.mirrorModel.paintOver(ctx,a);
     if(reflectionVisible&&a.y<mirrorPaneDepth&&a.x+100>=519&&a.x-100<=608)scene.optics.drawMirror(ctx,scene.original,reflected,cameraScale);
     continue;
    }
    if(o.id==='cello'){scene.celloModel.paintOver(ctx,a);continue;}
    if(o.id==='music-chair'){scene.musicChair.paintOver(ctx,a);continue;}
    if(a.y>=o.depth)continue;
    const polygons=roomDepthShapes(o);
    let minX=Infinity,maxX=-Infinity;for(const polygon of polygons)for(const q of polygon){minX=Math.min(minX,q.x);maxX=Math.max(maxX,q.x);}
    if(a.x+85<minX||a.x-85>maxX)continue;
    ctx.save();ctx.beginPath();for(const poly of polygons)traceSubpath(ctx,poly);ctx.clip();ctx.drawImage(bg,0,0);
    ctx.restore();
   }
   if(movingDoor&&i===drawDoorAfter){if(solidRoom)paintSolidRoomLeaf(ctx,p);else scene.doorMotion.paintLeaf(ctx,p);}
  }
  if(!caseDrawn)paintParkedCase(ctx,casePose,parked);
  if(nativeArch){ctx.save();ctx.clip(backgroundLantern);ctx.drawImage(bg,0,0);ctx.restore();}
  if(petPose?.stroke){const cel=petPose.stroke.frame;
   paintStrokeHand(ctx,petStrokeFrames()?.[cel],actor,cameraScale(actor.y),cel);
  }
 }
 function advanceArrival(t,dt){
  if(!arrivalClose)return false;
  const a=arrivalClose,q=sampleRoomArrivalClose(a.elapsed+=dt*1000,a.opening,!a.renderArt||media.matches);
  a.sample=q;doorProgress=q.progress;
  if(q.phase==='done'){
   actor.heading=arrivalRoomHeading;arrivalClose=null;
   doorSwing.closeFrom(0,t);touchRoute.reset();
   setStatus('門關好了。');return true;
  }
  if(a.renderArt&&!media.matches){
   if(q.phase==='turn'||q.phase==='faceRoom'){
    const headings=q.phase==='turn'?benchTurnHeadings(a.from,arrivalDoorHeading):benchTurnHeadings(arrivalDoorHeading,arrivalRoomHeading);
    if(headings.length)actor.heading=headings[Math.min(headings.length-1,Math.floor(q.fraction*headings.length))];
   }else if(q.phase!=='arrive')actor.heading=arrivalDoorHeading;
  }
  return true;
 }
 function loop(t){
  if(!inside)return;
  const dt=last?Math.min(.04,(t-last)*.001):0;last=t;
  const prev={x:actor.x,y:actor.y,walking:actor.walking,heading:actor.heading};
  actor.walking=false;scoreCel=scoreRaised&&!media.matches?3:-1;celloCel=-1;
  if(celloMoment){
   if(media.matches||(celloMoment.phase==='abort'&&(document.hidden||inputLocked())))celloMoment=null;
   else if(celloMoment.phase==='abort'){
    celloMoment.at??=t;
    celloCel=celloAbortCel(celloMoment.from,t-celloMoment.at,celloMoment.previewContact);
    if(celloCel<0)celloMoment=null;
   }else if(celloMoment.phase==='hold'&&root?.d.open)celloCel=celloFirstContactCel;
   else{
    if(celloMoment.phase==='hold'){celloMoment.phase='return';celloMoment.at=t;}
    celloCel=celloReleaseCel(celloMoment.kind,t-celloMoment.at);
    if(celloCel<0)celloMoment=null;
   }
  }
  const strapRelease=strapIdle.recover(t,{requested:!!(route.length||keys.size||pending),
   snap:media.matches||document.hidden||!!root?.d.open||touchPet.active()});
  const greetRelease=roomGreet.recover(t,{requested:!!(route.length||keys.size||pending),
   snap:media.matches||document.hidden||inputLocked()||!!root?.d.open||touchPet.active()});
  const arrivalAct=advanceTrailingRoom(t)||advancePressureDoor(t)||advanceArrival(t,dt);
  if(!inside)return;
  const celloAborting=celloMoment?.phase==='abort';
  const exitingAct=!arrivalAct&&!celloAborting&&!root?.d.open&&dt>0&&advanceExitAction(t,dt);
  if(!arrivalAct&&!exitingAct&&!celloAborting&&!strapRelease&&!greetRelease&&!root?.d.open&&dt>0){
   if(keys.size){
    let x=0,y=0;for(const k of keys){x+=controls[k][0];y+=controls[k][1];}
    const d=Math.hypot(x,y);if(d)motion({x:actor.x+20*x/d,y:actor.y+20*y/d},roomLocomotionSpeed('walk')*dt);
   }else if(consumeWalkRoute(route,roomLocomotionSpeed(actor.locomotionMode)*dt,(pt,budget)=>motion(pt,budget,exitSafetyOpening!==null?exitNavigation:navigation,exitSafetyOpening))&&pending){
    const o=pending;actor.walking=false;
    const heading=routeHeading(o,actor);
    if(heading!==null&&authoredHero&&!media.matches){
     inspectionTurn??={at:t,headings:benchTurnHeadings(actor.heading,heading)};
     const step=Math.floor((t-inspectionTurn.at)/benchTurnStepMs);
     if(step<inspectionTurn.headings.length)actor.heading=inspectionTurn.headings[step];
     else if(o.id==='manuscript'&&heading===4&&scoreLeanFrames){
      actor.heading=heading;inspectionTurn.readAt??=t;
      const elapsed=t-inspectionTurn.readAt;
      if(elapsed<scoreInspectionMs)scoreCel=scoreInspectionCel(elapsed);
      else{scoreCel=3;pending=inspectionTurn=null;interact(o);}
     }else if(o.celloKind&&!carryPreview.body[heading]){
      const atlas=loadCello(o.celloKind);
      if(atlas.frames){
       actor.heading=heading;inspectionTurn.reachAt??=t;
       const elapsed=t-inspectionTurn.reachAt,rear=o.celloKind==='rear';
       if(elapsed<celloFirstContactMs[o.celloKind])celloCel=(rear?celloTiptoeCel:celloReachCel)(elapsed);
       else{
        celloCel=celloFirstContactCel;
        inspectionTurn.visibleContactAt??=t;
        if(celloContactPreviewReady(inspectionTurn.visibleContactAt,t)){
         celloMoment={kind:o.celloKind,phase:'hold'};
         pending=inspectionTurn=null;interact(o);
        }
       }
      }else if(atlas.failed||t-inspectionTurn.at>1250){pending=inspectionTurn=null;interact(o);}
     }else{pending=inspectionTurn=null;interact(o);}
    }else{pending=inspectionTurn=null;interact(o);}
   }
  }
  if(!inside)return;
  if(scoreRelease!==null){
   // An accepted target wins without waiting for the cosmetic return.
   if(media.matches||document.hidden||actor.heading!==4||actor.walking||route.length||keys.size||pending||
      inputLocked()||root?.d.open||touchPet.active()||catReaction)scoreRelease=null;
   else{
    scoreRelease.at??=t;scoreCel=scoreReleaseCel(t-scoreRelease.at);
    if(scoreCel<0)scoreRelease=null;
   }
  }
  if(actor.walking){
   const dx=actor.x-prev.x,dy=actor.y-prev.y,d=Math.hypot(dx,dy);
   if(d>1e-5){
    const heading=headingFor(dx,dy,prev.heading);
    actor.heading=exitDoorAction?.phase==='step'?exitReachHeading:
      exitDoorAction?.phase==='clear'&&exitDoorAction.fraction<.20?6:
      prev.walking&&!keys.size?stableWalkHeading(heading,dx,dy,prev.heading):heading;
    actor.walkDirection={x:dx/d,y:dy/d};
   }
   // Leave at once, but give the room cat its planted seated rise before
   // it follows. The already moving heroine never waits for this cat pose.
   if(!exitDoorAction){
    if(!catAwake&&!media.matches&&!document.hidden&&pet.authored)catWakeAt=t;
    catAwake=true;
   }
  }
  if(authoredHero)heroStride=advanceHeroLocomotion(heroStride,actor.travel,actor.heading,cameraScale(actor.y),actor.locomotionMode);
  // Hold the next authored contact only for unreserved floor arrivals.
  // The room root, door/prop turns, and the next input are never held.
  if(route.length||keys.size||pending||petApproach||touchPet.active()||root?.d.open||
     media.matches||actor.walking||(heroLanding&&t-heroLanding.at>=heroRunLandingHold))heroLanding=null;
  if(canRun&&actor.walking&&actor.locomotionMode==='run'&&!route.length&&!keys.size&&!pending&&
     !petApproach&&!touchPet.active()&&!root?.d.open&&!media.matches){
   const contact=heroRunLanding(heroStride);
   if(contact)heroLanding={...contact,at:t};
  }
  // No new action or orientation: use the same optional six-cel outdoor
  // strap adjustment only when the player is quietly facing its authored way.
  const strapEligible=!roomGreet.active()&&!celloMoment&&!heroLanding&&!petApproach&&!touchPet.active()&&authoredHero&&!actor.walking&&!keys.size&&!route.length&&!pending&&!root?.d.open
    &&!media.matches&&!document.hidden;
  if(strapEligible&&!strapAtlas)strapAtlas=strapFrames();
  strapBody=strapRelease??strapIdle.sample(t,{eligible:strapEligible&&!!strapAtlas?.[actor.heading],heading:actor.heading});

  // The approved painted cat stays where it is until an actual walk,
  // explicit recall, or ordinary idle wake. Reduced motion never starts an outing.
  if(!catAwake&&!exitDoorAction&&t-lightStart>6200&&!media.matches&&!document.hidden&&!root?.d.open){
   catAwake=true;
   if(!actor.walking&&!route.length&&!pending&&pet.authored){
    catWakeAt=t;
    // The old seated plate is visible at the door, but the standing
    // footprint can sit behind her boots. Make one natural step after
    // rising, without auto-triggering the input-only greeting.
    if(!inputLocked()&&!catRestUnoccluded(cat)){
     const goal=roomCatWakeStep(cat,actor,roomWakeClearance(cameraScale(cat.y)));
     if(goal)openingCatStep={goal,sawRise:false};
    }
   }
  }
  catHeadingPivot=null;
  if(catAwake){
   if((!catRestAtlas||!catRestAtlas.alert||!catRestAtlas.stretch||!catRestAtlas.eastWash)&&pet.authored){
    const loaded=catRestFrames();
    if(loaded?.loaf?.length>=21&&loaded?.seated?.length>20)catRestAtlas=loaded;
   }
   const catExit=roomExitCatOwnsRoute({approach:exitDoorAction,pressure:pressureFrame,pressureDirection,trailing:trailingRoom});
   const departing=catExit||actor.walking||route.length>0||keys.size>0||!!pending||petApproach||touchPet.active()||
    companion.behavior().mode==='called'||!!root?.d.open;
   if(departing||media.matches||document.hidden||inputLocked())catReactionAt=null;
   catReaction=catReactionAt===null?null:roomCatTapSample(cat.heading,Math.max(0,t-catReactionAt),catReactionTurn);
   if(!catReaction){catReactionAt=null;catReactionTurn=[];}
   const safe=!!catRestAtlas&&catRestSafe(cat);
   const waking=catWakeAt!==null&&catRestAtlas?.seated&&!media.matches&&!document.hidden&&
    roomLoafVisible(cat,cameraScale(cat.y))?roomOpeningCatRise(t-catWakeAt):null;
   if(!waking)catWakeAt=null;
   const openingBlocked=departing||media.matches||document.hidden||inputLocked();
   let openingWalk=null;
   if(openingBlocked)openingCatStep=null;
   if(openingCatStep){
    if(waking)openingCatStep.sawRise=true;
    else{
     const goal=openingCatStep.goal,root=companion.view(),remaining=goal.y-root.y;
     if(openingCatStep.sawRise&&remaining>0){
      const distance=Math.min(remaining,165*dt),next={x:root.x,y:root.y+distance};
      if(distance>0&&navigation.lineClear(root,next)&&companion.rebase(next,root.travel+distance)){
       openingWalk={...companion.view(),walking:true};
       if(distance===remaining)openingCatStep=null;
      }else if(distance>0){openingCatStep=null;openingCatLook.reset();}
     }else openingCatStep=null;
    }
   }
   const openingLook=openingCatLook.sample(t,{rising:!!waking||!!openingWalk,blocked:openingBlocked});
   if(openingLook!==null)catHeadingPivot=openingLook;
   const eastSafe=catRestAtlas?.eastWash?.length===6&&catRestSafe(cat,2);
   const east=eastWash.sample(t,{eligible:eastSafe&&!catReaction&&!openingWalk&&openingLook===null&&catRestUnoccluded(cat)&&
    !cat.walking&&!inputLocked()&&Math.abs(catSupport?.offset??0)<.12&&companion.behavior().mode==='follow',
    departing:departing||eastWashTap,hardReset:!eastSafe||media.matches||document.hidden||inputLocked()});
   if(eastWashTap&&(departing||!eastSafe||media.matches||document.hidden||inputLocked()))eastWashTap=false;
   if(eastWashTap&&!east){
    eastWashTap=false;
    if(catRestUnoccluded(cat)){
     catReactionAt=t;catReactionTurn=roomCatTapFocus(cat,actor,roomWakeClearance(cameraScale(cat.y)));
     catReaction=roomCatTapSample(cat.heading,0,catReactionTurn);
    }
   }
   catRest=waking??east??catLoaf.sample(t,{eligible:safe&&!catReaction&&!openingWalk&&openingLook===null&&catRestUnoccluded(cat)&&!cat.walking&&!departing&&companion.behavior().mode==='follow',
    departing,hasDoze:catRestAtlas?.loaf?.length>=24,groomFrame:catRestAtlas?.groomFrame,alertTiming:catRestAtlas?.alertTiming,stretchTiming:catRestAtlas?.stretchTiming,stretchClear:()=>catStretchClear(cat),hardReset:media.matches||document.hidden||!safe});
   if(openingWalk)cat=openingWalk;
   else if(catRest||catReaction||openingLook!==null||petApproach||touchPet.active())cat=companion.view();
   else if(catExit)cat=waitByExit(dt,t)??companion.view();
   else if(!root?.d.open&&!document.hidden){
    exitCatWait=null;
    const d=actor.walkDirection,n=Math.hypot(d?.x,d?.y);
    const sameLane=catYieldSide&&actor.walking&&n>0&&
     (d.x*catYieldSide.x+d.y*catYieldSide.y)/n>.95;
    if(!sameLane||(oldCat.x-actor.x)*catYieldSide.x+(oldCat.y-actor.y)*catYieldSide.y< -34)catYieldSide=null;
    // Plan early enough to cross the oblique projected lane, and reserve
    // that visible side until the heroine passes or actually retargets.
    const visibleStep=companion.yieldTo(actor,dt,{visibleOnly:true,aheadLimit:150,sideLimit:58,preferSide:catYieldSide?.sign??0});
    const sidestep=visibleStep??(!catYieldSide?companion.yieldTo(actor,dt):null);
    if(!catYieldSide&&visibleStep?.walking&&n>0){
     const dx=visibleStep.x-oldCat.x,dy=visibleStep.y-oldCat.y,side=dy*d.x-dx*d.y;
     if(Math.abs(side)>.01)catYieldSide={x:d.x/n,y:d.y/n,sign:Math.sign(side)};
    }
    const pivotClear=!actor.walking&&!route.length&&!pending&&!keys.size&&!media.matches&&
     companion.behavior().mode==='called'&&!sidestep;
    if(!pivotClear)roomRecallPivot.reset();
    const beforeStep=pivotClear?(root,aim)=>{
     catHeadingPivot=roomRecallPivot.sample(t,oldCat.heading,root,aim);
     return catHeadingPivot===null;
    }:undefined;
    if(sidestep?.walking)catYieldUntil=t+165;
    // A sidestep has cleared the moving heroine. Let its paws settle for
    // a moment before trailing that same path; otherwise follow and yield
    // can undo one another every frame at the exclusion boundary.
    const wasCalled=companion.behavior().mode==='called';
    cat=sidestep??(t<catYieldUntil&&!media.matches?{...companion.view(),walking:false}:
      companion.follow(actor,dt,{roamAllowed:!media.matches&&!pending&&!route.length&&!keys.size,beforeStep}));
    if(wasCalled&&!cat.walking&&companion.behavior().mode==='follow'&&
       status?.textContent==='你輕聲呼喚，橘白貓朝你走來。')
     setStatus('橘白貓到了，在你身旁停下。');
   }
   else cat={...cat,walking:false};
   const dx=cat.x-oldCat.x,dy=cat.y-oldCat.y,heading=headingFor(dx,dy,oldCat.heading);
   const petHeading=petApproachTurn&&!media.matches&&t-petApproachTurn.at>=roomPetPivotMs?1:null;
   cat.heading=cat.walking?(pet.authored&&oldCat.walking?stableWalkHeading(heading,dx,dy,oldCat.heading):heading):
    (petHeading??catReaction?.heading??catHeadingPivot??oldCat.heading);
   if(pet.authored)catStride=advanceAuthoredStride(catStride,cat.travel,cat.heading,'cat',cameraScale(cat.y));
   const clearingBrake=departing||cat.walking||!!catRest||!!catReaction||openingLook!==null||
    inputLocked()||media.matches||document.hidden||companion.behavior().mode!=='follow';
   if(clearingBrake||catBrake&&t-catBrake.at>=catBrakeMs)catBrake=null;
   // Reuse the complete next side-contact frame at the exact room root.
   if(!clearingBrake&&pet.authored&&oldCat.walking){
    const contact=catBrakePose(catStride,cat.heading);
    if(contact)catBrake={...contact,at:t};
   }
   const moving=!!(pet.authored&&cat.walking&&!media.matches);
   catSupport=settleAuthoredSupport(catSupport,{now:t,desired:moving?catSupportOffset(catStride,cat.heading)*cameraScale(cat.y):0,moving,heading:cat.heading,snap:media.matches||!!catRest});
   oldCat=cat;
  }
  if(pendingPetTouch){
   const wait=pendingPetTouch;
   if(t>wait.until||document.hidden||media.matches||inputLocked()||root?.d.open||
      cat.walking||actor.walking||route.length||keys.size||pending||Math.hypot(cat.x-wait.x,cat.y-wait.y)>6){
    pendingPetTouch=null;
    if(t>wait.until&&status?.textContent==='等橘白貓站穩…')setStatus('橘白貓還沒站穩，等一下再點牠。');
   }else if(Math.abs(catSupport?.offset??0)<=.12){
    pendingPetTouch=null;
    if(!tryPet(t)&&!acknowledgeCat(wait.point,cameraScale(cat.y),t))setStatus('橘白貓暫時不方便摸。');
   }
  }
  const petClear=(petApproach||touchPet.active())&&!actor.walking&&!route.length&&!keys.size&&!root?.d.open&&!document.hidden&&visiblePetContact(actor,cat);
  if(petApproach&&!route.length&&!actor.walking&&!catRest&&(!petApproachTurn||cat.heading===1||media.matches)){
   petApproach=false;petApproachTurn=null;
   if(touchPet.begin(t,actor,cat,{clear:petClear,reduced:media.matches,wholeStroke:!!petStrokeFrames(),strokeVisible:points=>visiblePetContact(actor,cat,points)}))setStatus('你輕輕摸了摸橘白貓。');
  }
  petPose=touchPet.sample(t,actor,cat,{clear:petClear,reduced:media.matches});
  if(petPose){strapIdle.reset();strapBody=null;}
  if(exitSafetyOpening!==null&&(actor.x>=222||actor.y>=870)){
   doorSwing.closeFrom(exitSafetyOpening,t);exitSafetyOpening=null;
  }
  if(!pressureDoor?.locked()&&!trailingRoom&&!arrivalClose&&(!exitDoorAction||exitDoorAction.phase==='approach')){
   if(exitSafetyOpening!==null)doorProgress=exitSafetyOpening;
   else doorProgress=doorSwing.advance(t,wantsExitDoor(),media.matches);
  }
  if(exitQueued&&doorProgress===1){
   if(doorReadyAt!==null&&t>doorReadyAt){exit();return;}
   doorReadyAt=t;
  }else doorReadyAt=null;
  const canGreet=catAwake&&authoredHero&&pet.authored&&!actor.walking&&!keys.size&&!route.length&&!pending&&
   !strapBody&&scoreCel<0&&!catRest&&!catReaction&&!celloMoment&&!petPose&&!petApproach&&!inputLocked()&&!root?.d.open&&
   !media.matches&&!document.hidden&&!carryPreview.parked&&!carryPreview.body?.[actor.heading]&&
   companion.behavior().mode==='follow'&&(roomGreet.active()||t-lastGreetAt>=30*60*1000);
  const greetSight=(a,b)=>navigation.lineClear(a,b);
  const target=canGreet?roomGreetTarget(actor,cat,{clear:greetSight,visible:(h,c)=>
   catRestUnoccluded(c)&&!mirrorProjection(h,152,169,cameraScale(h.y))&&!mirrorProjection(c,68,55,cameraScale(c.y))}):null;
  if(target&&(!greetArt?.hero||!greetArt?.cat||!greetArt?.blink))greetArt=greetFrames();
  // A direct touch may hand the cat from the paired gaze to its own
  // listening pose. The heroine can still finish her native lift.
  // Nothing can start here: only the already active gesture sees target loss.
  const handoff=!!catReaction&&roomGreet.active()&&!actor.walking&&!route.length&&!keys.size&&!pending&&
   !celloMoment&&!petPose&&!petApproach&&!inputLocked()&&!root?.d.open&&!media.matches&&!document.hidden;
  greet=greetRelease??roomGreet.sample(t,{enabled:(canGreet||handoff)&&!!greetArt?.hero&&!!greetArt?.cat,
   target,origin:actor.heading,hasEDip:true});
  greetCat=greet&&!catReaction?catWestGreetPose(greet,actor,cat,greetSight):null;
  if(greetCat&&t-lastGreetAt>=30*60*1000)lastGreetAt=t;
  const blink=blinkClock(t,{reduced:media.matches,hidden:document.hidden});
  greetBlink=greet?.heading===2&&Number.isInteger(greet.frame)&&greetArt?.blink?blink:-1;
  if(!media.matches&&strapEligible&&actor.heading===1&&strapAtlas?.[1]&&!carryPreview.body?.[1])seStrapBlinkBank?.warm();
  seStrapBlink=!actor.walking&&celloCel<0&&!inputLocked()&&!carryPreview.body?.[1]&&
   seStrapBlinkBank?.pose(strapBody,actor.heading,blink)?blink:-1;
  if(!media.matches&&(petApproach||petPose?.stroke))petStrokeBlinkBank?.warm();
  petStrokeBlink=petPose?.stroke&&!actor.walking&&!inputLocked()&&petStrokeBlinkBank?.ready?blink:-1;
  const directionBank=blinkBanks[actor.heading];
  if(authoredHero&&!media.matches&&directionBank?.supports(actor.walking)&&!directionBank.ready)directionBank.warm();
  ordinaryBlink=directionBank?.ready&&directionBank.supports(actor.walking)&&celloCel<0&&!inputLocked()&&!heroLanding&&!greet&&
   (actor.walking||!(carryPreview.body?.[actor.heading]||strapBody))?blink:-1;
  sideCelloBlink=!(actor.walking||media.matches)&&blink>=0&&celloCel>=0&&
   (celloMoment?.kind??pending?.celloKind)==='side'&&celloAtlases.side?.blinks?blink:-1;
  const key=[sideCelloBlink,ordinaryBlink,petStrokeBlink,seStrapBlink,greet?.key,greetCat?.key,greetBlink,doorProgress,arrivalClose?.sample.phase,arrivalClose?.sample.fraction,arrivalCel(),exitCel(),scoreRaised,scoreCel,celloCel,petPose?.key,actor.x,actor.y,actor.heading,actor.walking,actor.locomotionMode,heroStride?.frame,heroLanding?.frame,strapBody?.key,cat.x,cat.y,cat.walking,cat.heading,catSupport?.offset,catBrake?.frame,catRest?.key,catReaction?.key,catAwake,media.matches,!!carryPreview.body?.[actor.heading],!!carryPreview.parked,media.matches?0:Math.floor((t-lightStart)/(1000/24))].join(':');
  const drew=key!==lastKey;
  if(drew){lastKey=key;render(t);}
  const pose=actor.walking&&!media.matches?actor.locomotionMode+':'+actor.heading+':'+(authoredHero?frameFromStride(actor.heading,heroStride,true):humanWalkSample(actor.travel,indoorStepDistance,actor.heading,cameraScale(actor.y),actor.walkDirection).pose):null;
  onFrame(t,drew,pose);
  touchPet.takeReady()?.();
  if(inside)raf=requestAnimationFrame(loop);
 }
 function destination(e,touch,queuedMode=null,catAtDown=false,queuedWorldPoint=null){
  if(!inside||root?.d.open||inputLocked())return;
  const p=queuedWorldPoint??roomTouchPoint(e);
  const hit=roomAt(p.x,p.y),z=cameraScale(cat.y);
  const touchedPaintedCat=!hit&&(catAtDown||!touch&&visibleCatTouch(p));
  if(touchedPaintedCat){
   touchRoute.interrupt();e.preventDefault();
   if(touchedPaintedCat==='alert')setStatus('橘白貓正豎起耳朵。');
   if(touchedPaintedCat==='stretch')setStatus('橘白貓正伸展前掌。');
   return;
  }
  // The original opening plate has a visibly seated cat before the
  // companion starts moving. Its exact silhouette is not a floor target.
  if(!catAwake&&roomOpeningCatOwnsTouch(p.x,p.y,hit?.id)){
   touchRoute.interrupt();cancelCelloInspection();cancelExitAction();
   if(!media.matches&&!document.hidden){
    catAwake=true;catWakeAt=performance.now();
    const clear=roomWakeClearance(z);
    const alreadyVisible=catRestUnoccluded(cat);
    const goal=alreadyVisible?null:roomCatWakeStep(cat,actor,clear);
    if(goal)openingCatStep={goal,sawRise:false};
    if(alreadyVisible||goal)openingCatLook.request(goal?{...goal,heading:0}:cat,actor,clear);
    setStatus('橘白貓聽見你，從門邊站起來。');
   }else setStatus('橘白貓坐在門邊。');
   return;
  }
  const onCat=hitsLiveCat(p,z);
  if(touchPet.active()){
   if(!hit&&onCat){touchRoute.interrupt();touchPet.queue(performance.now(),null);return;}
   if(!navigation.findPath(actor,hit?.approach??p)){touchRoute.interrupt();return;}
   const intent=touch?touchRoute.destination(e,hit?.id??null):'walk';
   // Withdrawal can overlap a fold or orientation change. Keep the room
   // target accepted before reflow, but still recheck navigation and lock.
   touchPet.queue(performance.now(),()=>destination(e,touch,intent,false,p));return;
  }
  const cancelledPet=cancelPet();
  const chooseMode=target=>canRun&&(queuedMode??(touch?touchRoute.destination(e,target):'walk'))==='run'?'run':'walk';
  canvas.focus({preventScroll:true});
  if(hit){catReactionAt=catReaction=null;if(!goToObject(hit.id,chooseMode))touchRoute.interrupt();return;}
  if(onCat&&!media.matches&&!actor.walking&&!cat.walking&&!route.length&&!keys.size&&!pending&&Math.abs(catSupport?.offset??0)>.12){
   pendingPetTouch={x:cat.x,y:cat.y,point:{...p},until:performance.now()+240};
   touchRoute.interrupt();setStatus('等橘白貓站穩…');return;
  }
  if(onCat&&(cancelledPet||tryPet(performance.now())||acknowledgeCat(p,z,performance.now()))){touchRoute.interrupt();cancelCelloInspection();cancelExitAction();return;}
  if(!hit&&catRest?.atlas==='eastWash'&&!actor.walking&&!route.length&&!pending&&catRestUnoccluded(cat)&&
     paintedCatAt(p,{root:cat,pose:catRestAtlas.eastWash[catRest.cel],z})){
   eastWashTap=true;touchRoute.interrupt();setStatus('橘白貓整理好毛，抬頭看你。');return;
  }
  catReactionAt=catReaction=null;
  const next=(exitDoorAction||exitSafetyOpening!==null?exitNavigation:navigation).findPath(actor,p);
  if(next){
   route=Math.hypot(actor.x-p.x,actor.y-p.y)>.05?next:[];
   cancelCelloInspection();cancelExitAction();keys.clear();pending=inspectionTurn=null;exitQueued=false;doorReadyAt=null;
   if(!route.length){touchRoute.interrupt();actor.locomotionMode='walk';return;}
   actor.locomotionMode=chooseMode(null);
   setStatus(actor.locomotionMode==='run'?'你朝新地點跑去。':'琴房裡只聽見木地板的腳步。');
  }else{touchRoute.interrupt();setStatus('這裡走不到。試試點空地板。');}
 }
 function click(e){
  if(!inside||root?.d.open||inputLocked())return;
  e.stopImmediatePropagation();
  if(e.pointerType==='touch'||(e.button??0)!==0||e.isPrimary===false)return;
  touchRoute.interrupt();destination(e,false);
 }
 const held=new Set();
 function keydown(e,afterPet=false){
  if(!inside||root?.d.open||inputLocked()||e.target!==canvas)return;
  pendingPetTouch=null;
  const k=e.key;
  if(k in controls&&!afterPet)held.add(k);
  if(!afterPet&&touchPet.active()&&(k in controls||k==='Escape'||k.toLowerCase()==='e')){
   e.preventDefault();e.stopImmediatePropagation();touchRoute.interrupt();
   touchPet.queue(performance.now(),()=>keydown(e,true));return;
  }
  if(k.toLowerCase()==='e'){
   let nearest=null,best=150;
   for(const o of roomObjects){const d=Math.hypot(actor.x-o.approach.x,actor.y-o.approach.y);if(d<best){best=d;nearest=o;}}
   if(nearest)goToObject(nearest.id);
   e.preventDefault();e.stopImmediatePropagation();return;
  }
  if(k==='Escape'){goToObject('exit');e.preventDefault();e.stopImmediatePropagation();return;}
  if(!(k in controls))return;
  cancelPet();cancelCelloInspection();cancelExitAction();route=[];pending=inspectionTurn=null;exitQueued=false;doorReadyAt=null;actor.locomotionMode='walk';touchRoute.interrupt();
  if(!afterPet||held.has(k))keys.add(k);
  else{const [dx,dy]=controls[k];route=navigation.findPath(actor,{x:actor.x+12*dx,y:actor.y+12*dy})??[];}
  e.preventDefault();e.stopImmediatePropagation();
 }
 function keyup(e){if(inside&&e.key in controls){keys.delete(e.key);held.delete(e.key);e.stopImmediatePropagation();}}
 const bind=(a,e,f)=>{a.addEventListener(e,f,true);pointerEvents.push([a,e,f]);};
 bind(window,'pointerdown',e=>{
  if(inside)pendingPetTouch=null;
  if(e.pointerType!=='touch')return;
  const eligible=!inputLocked()&&(!inside||!root?.d.open)&&e.target===canvas&&(e.button??0)===0;
  touchRoute.begin(e,eligible,eligible?canvas.getBoundingClientRect():null);
  if(!inside)return;
  const catAction=eligible&&e.isPrimary!==false&&visibleCatTouch(roomTouchPoint(e));
  walkingCatTouch=catAction?{id:e.pointerId,x:e.clientX,y:e.clientY,catAction}:null;
 });
 bind(window,'pointermove',e=>{if(e.pointerType==='touch')touchRoute.move(e);});
 bind(window,'pointercancel',e=>{if(e.pointerType==='touch'){walkingCatTouch=null;touchRoute.cancel(e);}});
 bind(window,'pointerup',e=>{
  if(e.pointerType!=='touch')return;
  const r=canvas.getBoundingClientRect(),within=e.clientX>=r.left&&e.clientX<r.right&&e.clientY>=r.top&&e.clientY<r.bottom;
  const catAtDown=walkingCatTouch;walkingCatTouch=null;
  if(touchRoute.end(e,inside&&within&&!root?.d.open&&!inputLocked()&&e.isPrimary!==false,r))
   destination(e,true,null,catAtDown?.id===e.pointerId&&Math.hypot(e.clientX-catAtDown.x,e.clientY-catAtDown.y)<=3?catAtDown.catAction:false);
 });
 bind(canvas,'pointerdown',click);bind(canvas,'keydown',keydown);bind(window,'keyup',keyup);
 // Like the outdoor route, browser focus loss may skip the matching keyup.
 const clearInput=()=>{pendingPetTouch=null;keys.clear();held.clear();walkingCatTouch=null;touchRoute.reset();};
 const releaseMoveKeys=()=>{clearInput();cancelPet();};
 bind(canvas,'blur',clearInput);bind(window,'blur',e=>{if(e.target===window)releaseMoveKeys();});
 bind(document,'visibilitychange',()=>{if(document.hidden)releaseMoveKeys();});
 bind(media,'change',()=>{if(media.matches)cancelPet();});
 function destroy(){exit();for(const [a,e,f] of pointerEvents)a.removeEventListener(e,f,true);pointerEvents=[];root?.d.remove();}
 return {enter,exit,inputLocked,active:()=>inside,view,destroy,warmImage,warmArrivalClose,preparePressureDoor,paintCoherentGardenFrame:ctx=>pressurePrepared?.paintGardenFrame(ctx),pressureReady:()=>pressureReady,preload,goToObject,canCallCat,callCat};
}
