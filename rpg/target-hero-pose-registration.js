// Measured from the tracked hero walk/run PNGs: [opaque crown y, upper
// silhouette centroid x, lowest sole y], in atlas pixels relative to the
// existing draw pivot. Rows use s,se,e,ne,n,nw,w,sw; standing then c0–c7.
const anchors={
walk:[[[-150,-0.93,-1],[-153,-0.64,-3],[-148,-0.56,-2],[-149,-0.76,-3],[-153,-0.39,-3],[-148,-0.15,-3],[-149,-1.1,-2],[-152,-1.99,-3],[-153,-0.17,-2]],[[-149,-0.38,-2],[-151,1.43,-3],[-152,0.98,-3],[-150,0.87,-3],[-151,-0.16,-3],[-151,0.01,-2],[-150,-0.14,-2],[-149,2.26,-3],[-149,0.91,-3]],[[-149,0.15,-2],[-152,-3.8,-3],[-151,-1.9,-2],[-151,-1.93,-3],[-151,-2.79,-2],[-152,-1.92,-3],[-152,-3.96,-2],[-151,-1.62,-3],[-151,-2.92,-2]],[[-150,0.66,-2],[-151,9.95,-2],[-148,7.55,-3],[-148,6.25,-3],[-154,5.58,-3],[-153,4.78,-2],[-148,7.61,-3],[-150,6.52,-3],[-153,6.68,-2]],[[-149,0.89,-2],[-152,3.57,-2],[-151,0.99,-2],[-150,1.09,-2],[-151,2.66,-2],[-152,0.15,-2],[-150,2.81,-2],[-150,0.47,-2],[-150,-0.12,-2]],[[-150,-1.01,-2],[-151,-6.73,-3],[-148,-5.7,-2],[-148,-8.69,-3],[-155,-1.91,-3],[-152,-4.7,-3],[-149,-7.45,-2],[-149,-7.99,-3],[-154,-4.96,-3]],[[-149,1.31,-2],[-154,-0.39,-3],[-153,-2.68,-3],[-149,-1.21,-3],[-147,-1.62,-2],[-150,-3.17,-2],[-149,0.68,-3],[-149,-1.39,-3],[-153,-3.87,-3]],[[-149,-0.68,-2],[-153,3.36,-2],[-151,2.26,-2],[-151,1.56,-2],[-149,2.54,-2],[-154,4.18,-2],[-152,2.95,-2],[-150,2.33,-2],[-145,0.41,-2]]],
run:[[[-150,-0.93,-1],[-156,2.51,-2],[-154,2.82,-2],[-157,1.78,-2],[-137,7.43,-2],[-156,3.33,-2],[-153,2.72,-2],[-157,3.86,-2],[-137,7.42,-2]],[[-149,-0.38,-2],[-156,4.18,-2],[-152,5.19,-2],[-156,1.76,-2],[-141,7.64,-2],[-156,8.4,-2],[-152,4.31,-2],[-156,0.79,-2],[-140,5.45,-2]],[[-149,0.15,-2],[-154,1.88,-2],[-155,0.76,-2],[-155,-0.87,-2],[-139,7.57,-2],[-152,4.71,-2],[-155,-0.22,-2],[-155,1.05,-2],[-143,5.34,-2]],[[-150,0.66,-2],[-156,6.72,-3],[-155,7.07,-3],[-155,6.24,-3],[-136,11.86,-3],[-155,5.7,-3],[-154,8.37,-3],[-155,6.11,-3],[-137,10.85,-3]],[[-149,0.89,-2],[-156,3.19,-2],[-155,3.05,-2],[-157,-0.96,-2],[-136,-0.58,-2],[-158,3.56,-2],[-152,2.25,-2],[-157,-1.91,-2],[-136,0.28,-2]],[[-150,-1.01,-2],[-153,-8.11,-3],[-155,-4.45,-2],[-156,-4.68,-2],[-137,-11.09,-3],[-156,-7.82,-3],[-152,-7.74,-3],[-156,-6.22,-3],[-140,-11.49,-2]],[[-149,1.31,-2],[-152,-2.86,-2],[-152,-1.36,-2],[-156,1.08,-2],[-145,0.66,-2],[-151,-2.2,-2],[-151,-0.7,-2],[-156,3.78,-2],[-146,-0.32,-2]],[[-149,-0.68,-2],[-154,-3.32,-2],[-151,-3.19,-2],[-155,-3.34,-2],[-140,-8.49,-2],[-153,-2.5,-2],[-151,-3.04,-2],[-155,-1.57,-2],[-141,-8.08,-2]]],
};

// Only the actor drawing is registered: the simulation, path, shadow and
// world collision remain fixed. Reposition the original upper drawing;
// correct the waist-down rows separately to keep grounded poses planted.
export function registeredHeroPose(stride,heading,mode='walk'){
 if(!stride)return {x:0,y:0,lower:0,clearance:0};
 const i=Math.max(0,Math.min(7,stride.frame??0)), h=anchors.walk[heading]?heading:1;
 const [headY,bodyX,sole]=anchors[mode==='run'?'run':'walk'][h][i+1];
 const [idleHead,idleBody,idleSole]=anchors.walk[h][0];
 const phase=(i%4+Math.max(0,Math.min(1,stride.fraction??0)))/4;
 const running=mode==='run';
 const pulse=Math.sin(2*Math.PI*phase);
 if(h===0||h===1||h===2){
  // Native east flight sprites already leave seven rows of clearance.
  // Approach either contact with a vertical placement of the whole cel;
  // never scale the heroine's head, torso, legs or separately rigged case.
  const flight=running&&i%4===3;
  const clearance=flight?7*Math.sin(Math.PI*Math.max(0,Math.min(1,stride.fraction??0)))**2:0;
  return {x:0,y:flight?7-clearance:0,lower:0,clearance};
 }
 const y=idleHead-headY-(running?1.8:.8)*pulse;
 const lean=(running?1.6:0)*([0,1,1,1,0,-1,-1,-1][h]);
 const x=idleBody+lean-bodyX;
 // Lower stance leg never bounces. During real run flight c3/c7,
 // clearance rises/falls to zero within that cel. There is no second
 // visual lift channel applied to the entire body.
 const flight=i%4===3?Math.sin(Math.PI*Math.max(0,Math.min(1,stride.fraction??0)))**2:0;
 const clearance=running?7*flight:0;
 return {x,y,lower:idleSole-sole-y-clearance,clearance};
}

export const heroRunLandingHold=64;
export function heroRunLanding(stride){
 if(!stride||![3,7].includes(stride.frame))return null;
 return {frame:(stride.frame+1)%8,fraction:0};
}
