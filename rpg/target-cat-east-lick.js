export function catEastLickCel(body,heading){
 if(heading!==2||(body?.action!=='lick'&&body?.action!=='lick-release')||!Number.isFinite(body.groom))return -1;
 return Math.min(5,Math.max(0,Math.round(body.groom*5)));
}
// Briefly release the actual last neck angle while the player moves.
// Positional behavior and the next selected destination remain untouched.
export function createCatEastLickRelease(){
 let sequence=null;
 return {reset(){sequence=null;},sample(now,{requested=false,from=-1,snap=false}={}){
  if(snap||!Number.isFinite(now)){sequence=null;return null;}
  if(!sequence&&requested&&from>=3)sequence={from,t:now};
  if(!sequence)return null;
  const i=sequence.from-Math.floor((now-sequence.t)/28);
  if(i<0){sequence=null;return null;}
  return {action:'lick-release',groom:i/5,key:'east-lick-release:'+i};
 }};
}
