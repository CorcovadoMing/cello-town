// The accepted pet sequence only has SE whole-body contact art. A calm
// neighboring E stance can pivot one native direction without changing
// the cat's ground position. Other states keep their normal response.
export function roomPetEastPreparation(cat,clear=()=>false){
 if(!cat||cat.heading!==2||cat.walking||!Number.isFinite(cat.x)||!Number.isFinite(cat.y)||!clear(cat))return null;
 return {...cat,heading:1};
}
export const roomPetPivotMs=86;
