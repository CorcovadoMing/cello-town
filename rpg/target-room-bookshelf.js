import {makeProjectedRoomParts} from './target-room-chair.js?v=282-projected-members';

// Native (570,130) crop of the built-in bookshelf. Its backboard, posts,
// shelves, and plinth stop at the actual foreground desk / mirror contour.
const members=[
 ['crown and dark reveal',495,[[14,36],[34,29],[80,27],[129,24],[232,23],[289,24],[305,29],[310,35],[304,50],[295,52],[16,54],[10,48]]],
 ['left upper bays',494,[[14,50],[93,48],[93,242],[45,246],[32,230],[27,207],[21,183],[15,151],[10,119]]],
 ['middle upper bays',496,[[86,47],[178,47],[181,247],[89,248]]],
 ['right upper bays',495,[[177,50],[290,48],[293,228],[233,229],[214,239],[176,246]]],
 ['right casing',498,[[291,48],[305,45],[305,172],[301,181],[301,221],[296,222],[292,217]]],
 ['sill across lower bays',517,[[41,246],[185,244],[176,257],[176,264],[46,264]]],
 ['lower left closed bay',514,[[41,262],[101,263],[100,358],[51,362],[48,349]]],
 ['lower middle closed bay',520,[[99,261],[173,260],[178,269],[178,357],[168,369],[99,367]]],
 ['lower plinth',522,[[50,359],[168,361],[178,353],[179,384],[172,390],[58,390],[55,377]]],
];
export const roomBookshelfParts=Object.freeze(members.map(([id,depth,outline])=>Object.freeze({
 id,depth,outline:Object.freeze(outline.map(([x,y])=>Object.freeze({x:x+570,y:y+130}))),
})));
export const makeRoomBookshelf=(plate,buffer)=>makeProjectedRoomParts(roomBookshelfParts,plate,buffer);
