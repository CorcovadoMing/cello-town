// Author both approaches from existing room points. The rear approach is
// chosen only when a player walks up from directly below the instrument.
export const celloTiptoeHeading=4;
export const celloTiptoeContact=Object.freeze({x:1449,y:636});
export const celloTiptoeApproach=Object.freeze({x:1390.237037037037,y:774.074074074074});
const segments=[[0,58],[1,115],[2,118],[3,174],[4,130],[5,100],[0,55]];
export const celloTiptoeMs=segments.reduce((time,[,hold])=>time+hold,0);
export function celloTiptoeCel(elapsed){
 if(!Number.isFinite(elapsed)||elapsed<0)return -1;
 for(const [i,hold] of segments){if(elapsed<hold)return i;elapsed-=hold;}
 return -1;
}

export function celloGestureFor(root){
 if(!root||!Number.isFinite(root.x)||!Number.isFinite(root.y))return 'side';
 const dx=Math.abs(root.x-celloTiptoeApproach.x),dy=root.y-celloTiptoeApproach.y;
 // In the front aisle, use the straight-ahead stance. The west walk-in
 // and lateral approaches keep the approved side view.
 return root.x<=1404&&dy>=-2&&dy<=135&&dx<=Math.min(57,19+Math.max(0,dy)*.49)?'rear':'side';
}
