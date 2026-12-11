// One authored full-body gesture follows a windblown oak leaf. The cat's
// registration does not move; only the released leaf reacts to contact.
export const tabletopPlayMs=8400;
export const firstTabletopPawMs=2925;
const clamp=x=>Math.max(0,Math.min(1,x));
const ease=x=>{const u=clamp(x);return u*u*(3-2*u);};
export function patioPlayAt(at){
 const t=Math.max(0,Math.min(tabletopPlayMs,Number(at)||0));
 const land=ease(t/1150),tap=ease((t-firstTabletopPawMs)/640),again=ease((t-5310)/710),escape=ease((t-7030)/1370);
 const settle=clamp((t-1150)/420);
 const pivot=Math.sin(settle*2*Math.PI)*(1-settle)*.26;
 const leaf={x:684-24*land+17*tap-12*again+35*escape,y:345+land-1.5*tap+1.5*again,
  lift:12*(1-land)+5*Math.sin(Math.PI*tap)+4*Math.sin(Math.PI*again)+15*escape,
  angle:-.85+.7*land+pivot+.9*tap-.65*again+escape,alpha:Math.min(1,t/300)*(1-escape)};
 // Stance -> full-body crouch -> paws extend, then return to standing.
 const j=t<2240?0:t<2590?1:t<firstTabletopPawMs?3:t<3420?5:t<4650?7:t<4980?2:t<5310?4:t<5700?6:t<6950?8:t<7500?10:t<7790?15:19;
 return {cel:j,leaf,pawContact:j===5||j===6};
}
