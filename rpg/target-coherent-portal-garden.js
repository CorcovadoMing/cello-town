import {dimensions,hingePoint,view} from './target-coherent-portal-assembly.js';
import {doorSection,exteriorLeafDepth} from './target-door-projection.js';
import {exteriorEntryGrips} from './target-exterior-entry-reach.js';
const start=doorSection.left,height=doorSection.bottom-doorSection.top;
const phase=opening=>opening*dimensions.angle/.695;
export function coherentExteriorOakColumn(u,p,through=0){
 const a=phase(p),x=u*dimensions.width,d=through/exteriorLeafDepth*dimensions.leafDepth;
 const lo=hingePoint(x,0,d,a,'garden'),hi=hingePoint(x,-height/view.garden.h,d,a,'garden');
 return {x:lo.x,top:hi.y,bottom:lo.y};
}
export function coherentExteriorOakPoint(u,v,p,d=0){
 const c=coherentExteriorOakColumn(u,p,d);
 return {x:c.x,y:c.top+(c.bottom-c.top)*v};
}
/** The approved two full palms each have their own converting material
 * coordinate. This is a small sliding contact along rigid wood; the closed
 * start and the existing rooted body/palm pixels do not move. */
export function exteriorPressureContacts(p){
 const a=phase(p),co=Math.cos(a),si=Math.sin(a),projection=view.garden.a.x*co+view.garden.b.x*si;
 return exteriorEntryGrips(p).map(contact=>{
  const u=(contact.x-start)/projection,height=(contact.y-hingePoint(u,0,0,a,'garden').y)/view.garden.h;
  const screen=hingePoint(u,height,0,a,'garden');
  return {surface:{u,height},screen};
 });
}
export const coherentExteriorCaseCenter=1283.4922762296756;
export function coherentExteriorCrossClear(point,p,footprint){
 const left=Math.max(coherentExteriorOakColumn(1,p).x,coherentExteriorOakColumn(1,p,exteriorLeafDepth).x);
 return point.x+footprint.left>=left&&point.x+footprint.right<=1323;
}
