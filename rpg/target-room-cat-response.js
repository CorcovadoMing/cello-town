import {neutralIdle} from './target-actor-idle.js?v=259-no-legacy-paw-wash';

export const catRoomTapDuration=525;
export function roomCatTapResponse(heading,elapsed){
 if(!Number.isInteger(heading)||heading<0||heading>7||!(elapsed>=0)||elapsed>=catRoomTapDuration)return null;
 const u=elapsed/catRoomTapDuration;
 // An ear catches the sound, the head tips toward it, and the opposite
 // ear and clear tail counterbalance the return. Feet stay planted.
 const pulse=(start,end)=>u<start||u>end?0:Math.sin(Math.PI*(u-start)/(end-start))**2;
 const quant=(v,n=24)=>Math.round(v*n)/n||0,side=heading<=3?-1:1;
 const ear=quant(side*(3.3*pulse(.015,.47)-2.25*pulse(.50,.91)));
 const look=quant(side*(-.105*pulse(0,.24)+.255*pulse(.12,.63)-.13*pulse(.58,.95)),96);
 const nod=quant(.8*pulse(.09,.48)-.4*pulse(.56,.87));
 const tail=quant(-side*1.55*pulse(.26,.83));
 return {...neutralIdle,key:['room-ear',heading,ear,look,nod,tail].join(':'),ear,look,lookCos:Math.cos(look),lookSin:Math.sin(look),nod,tail,action:'ear'};
}
