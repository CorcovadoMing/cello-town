import {makeProjectedRoomParts} from './target-room-chair.js?v=282-projected-members';
import {mirrorGlass} from './target-room-optics.js?v=221-strap-anchor';

// Independently projected members of the tilting dressing mirror. The
// planted skids and lower rail also locate its physical floor footprint.
const specs=[
 ['rear-post-and-pivot',557,[[515,385],[520,380],[527,381],[533,389],[535,401],[533,414],[529,419],[529,436],[528,463],[528,488],[530,516],[528,535],[525,547],[520,549],[517,545],[520,525],[519,491],[520,460],[520,435],[521,418],[515,412],[511,404],[511,396]]],
 ['left-planted-skid',574,[[519,534],[526,538],[531,542],[541,545],[550,550],[556,557],[560,568],[558,573],[551,574],[547,571],[544,563],[536,558],[527,554],[521,550],[516,548],[514,543]]],
 ['right-rear-pivot',549,[[590,379],[598,377],[604,383],[606,396],[605,404],[601,409],[596,402],[594,394]]],
 ['right-planted-skid',554,[[608,524],[615,526],[620,531],[625,536],[630,545],[630,551],[626,554],[620,552],[618,544],[612,539],[607,538],[604,532]]],
 ['silvered-pane',570,mirrorGlass],
 ['carved-crown',570,[[504,288],[504,282],[508,279],[515,276],[517,269],[522,269],[525,266],[526,260],[532,253],[533,247],[540,245],[546,249],[549,253],[554,257],[559,258],[564,260],[568,264],[568,271],[573,273],[577,277],[581,280],[583,286],[583,299],[578,301],[573,294],[562,289],[551,286],[542,288],[534,290],[524,294],[518,301],[513,304],[507,301]]],
 ['left-leaning-frame',570,[[505,288],[515,292],[519,306],[523,322],[526,344],[529,364],[533,387],[537,408],[542,431],[547,453],[552,475],[556,497],[561,517],[563,528],[557,535],[550,532],[546,516],[542,495],[537,474],[532,452],[529,432],[524,410],[520,389],[517,369],[515,350],[509,327],[506,310]]],
 ['right-leaning-frame',570,[[574,292],[582,290],[586,306],[590,325],[593,346],[597,365],[601,386],[604,405],[608,426],[611,445],[615,464],[619,483],[620,499],[623,515],[617,522],[610,519],[607,506],[604,489],[601,470],[598,452],[595,432],[592,411],[588,390],[584,369],[581,349],[578,329],[574,309]]],
 ['lower-sill',573,[[546,521],[552,524],[568,522],[586,519],[604,515],[615,510],[621,510],[624,516],[623,524],[613,529],[598,532],[583,534],[566,538],[552,540],[547,535]]],
 ['front-foot-rail',570,[[532,535],[542,532],[552,534],[565,534],[580,529],[594,527],[610,523],[621,520],[625,523],[627,530],[622,535],[608,537],[593,540],[580,544],[564,548],[550,550],[541,548],[535,545]]],
];
// Native contact contour: the lower rail ties both ends into one solid
// standing volume. Trace the actual ends of the skids instead of extending
// a convex polygon across the bare floor in front of the diagonal rail.
export const roomMirrorFootprint=Object.freeze(
 [[514,526],[610,512],[622,521],[627,529],[631,545],[630,554],[621,554],
  [617,540],[568,551],[558,554],[559,566],[555,573],[550,574],[546,571],
  [542,562],[528,555],[517,550],[514,542]]
 .map(([x,y])=>Object.freeze({x,y})));
export const roomMirrorParts=Object.freeze(specs.map(([id,depth,outline])=>Object.freeze({
 id,depth,outline:Object.freeze(outline.map(([x,y])=>Object.freeze({x,y}))),
})));
const contains=(p,x,y)=>{let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){
 const a=p[i],b=p[j];if((a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)hit=!hit;
 }return hit;};
export const roomMirrorAt=(x,y)=>roomMirrorParts.some(p=>contains(p.outline,x,y));
export const mirrorPaneDepth=roomMirrorParts.find(p=>p.id==='silvered-pane').depth;
export const makeRoomMirrorModel=(plate,buffer)=>makeProjectedRoomParts(roomMirrorParts,plate,buffer);
