// Snapshot the precise world draw origin of a native ground stretch, only
// when that pose actually won the renderer's competing cat pose choices.
export function paintedStandingStretch(actor,pose,stretchPoses,support,zoom){
 if(!pose||actor.placeAboveBench||actor.standingStretchCel<0||
    pose!==stretchPoses?.[actor.standingStretchCel]||!(zoom>0))return null;
 return {
  pose,zoom,
  root:{x:actor.x+support,y:actor.y+(pose.yRise??0)*zoom},
 };
}

// The outdoor alert uses the same established compact box as other
// ordinary cat taps. Claim only the newly visible extension outside it.
export function outdoorAlertOutsideStandingTouch(point,root){
 return Math.abs(point.x-root.x)>=25||point.y>root.y+7||point.y<root.y-48;
}
export function paintedStandingAlert(actor,pose,alertPoses,support,zoom){
 if(!pose||actor.walking||actor.placeAboveBench||actor.alertCel<0||
    pose!==alertPoses?.[actor.alertCel]||!(zoom>0))return null;
 return {pose,zoom,root:{x:actor.x+support,y:actor.y+(pose.yRise??0)*zoom}};
}
