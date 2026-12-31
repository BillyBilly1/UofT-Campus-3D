// Toronto EOR 2014, 2028, 35972 and 2025 ortho at Bloor / Bathurst.
// A right-turn pocket opens on the kerb side of the cycle lane in each
// direction. Interior lane offsets and ramp grades are reconstructed
// within the existing street section. s=+1 north side, s=-1 south side.
const centre=-495.7, half=7.05;
export const throat=31, lip=37;
export const station=(x,s)=>s*(x-centre)-half;
export const atStation=(d,s)=>centre+s*(half+d);
const clamp=t=>Math.max(0,Math.min(1,t));
const blend=t=>t*t*(3-2*t);
export function bikeBand(d){
  const f=d<0?clamp(-d/(2*half)):clamp((d-14.6)/(throat-14.6));
  // [offset from crown, half width] in metres.
  return [3.005+(5.145-3.005)*f,.595+.23*f];
}
export function throughOffset(x,s){
  if(x< -540||x> -450)return 1.631;
  const d=station(x,s);
  const f=d<0?clamp(-d/(2*half)):clamp((d-12)/(throat-12));
  return 1.265+.366*blend(f);
}
export function turnHeight(x,s,q,separator=q<4.48){
  const d=station(x,s);
  if(d< -2*half-1e-7||d>lip+1e-7)return;
  const z=.133-.011*q;
  if(d<=throat||q<4.098)return z;
  return z+clamp((d-throat)/(lip-throat))*((separator?.143:.14)-z);
}
