import {dimensions,hingePoint,oakFloorPolygon} from './target-coherent-portal-assembly.js';
import {roomOakDepth,roomOakRun,roomOakHinge} from './target-room-door-ground.js';
const turn=opening=>dimensions.angle*opening/.725;
/** Same actor sockets, solid leaf and fixed game view, with no extra scaling
 * or angle-specific warping of the source artwork. */
export const coherentRoomDoorView=Object.freeze({
 project(u,sourceY,opening,z=0){
  const run=(1-u)*dimensions.width,depth=z/roomOakDepth*dimensions.leafDepth;
  const sourceFloor=roomOakHinge.y+96*(1-u);
  const p=hingePoint(run,(sourceFloor-(sourceY??242))*1.815/483,depth,turn(opening),'room');
  return {x:p.x,y:p.y,foot:hingePoint(run,0,depth,turn(opening),'room').y,scale:1,base:242-sourceFloor};
 },
 floor(opening){return oakFloorPolygon(turn(opening),'room');},
 hingeBevel(opening){
  const behind=Math.min(1,8/(roomOakRun*Math.max(.00001,Math.sin(turn(opening)))));
  return this.project(1-behind,null,opening).x;
 },
});
