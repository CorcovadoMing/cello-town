import {neutralIdle} from './target-actor-idle.js?v=259-no-legacy-paw-wash';

export const catRoomTapDuration=525;
export function roomCatTapResponse(heading,elapsed){
 if(!Number.isInteger(heading)||heading<0||heading>7||!(elapsed>=0)||elapsed>=catRoomTapDuration)return null;
 const u=elapsed/catRoomTapDuration;
 // Two soft reflexes with a brief pause, not a head turn or a body shift.
 const pulse=(start,end)=>u<start||u>end?0:Math.sin(Math.PI*(u-start)/(end-start))**2;
 const ear=Math.round((1.82*pulse(.02,.49)+1.12*pulse(.56,.91))*24)/24;
 return {...neutralIdle,key:'room-ear:'+heading+':'+ear,ear,action:'ear'};
}
