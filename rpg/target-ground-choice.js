// Once per page; the old mode remains available for direct comparison.
export function groundTreatment(query=new URLSearchParams(globalThis.location?.search)){
 const value=query.get('groundPaint');
 return value==='legacy'||value==='base'?value:'redraw';
}
export const sceneGround=groundTreatment();
