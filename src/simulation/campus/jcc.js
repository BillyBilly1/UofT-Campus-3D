// Building coordinates. u increases north along the angled Spadina face,
// d points out toward the curb. The approach and rails share the deck.
export const origin=[120.573,559.161], end=[109.728,612.746];
const width=Math.hypot(10.845,53.585),c=53.585/width,s=10.845/width;
export const jccPoint=(u,d)=>[origin[0]-s*u+c*d,origin[1]+c*u+s*d];
export const sidewalk=u=>3.02+.064*u;
export const rise=u=>.211+.369*Math.min(1,Math.max(0,(u-22.6)/9.05));
export function jccSurface(x,y,collision=false){
  if(y<559||y>614.2||x<109||x>125.1)return;
  x-=origin[0];y-=origin[1];
  const u=y*c-x*s,d=x*c+y*s;
  if(u<0||u>width||d>sidewalk(u)||d< -1.54)return;
  if(u<22.32||u>38.63||d>2.99){
    if(!collision&&d>=0)return .211;
    return;
  }
  const entry=u>33.08&&u<36.42;
  // Glass at -0.912 with the double doors a further 0.329 in.
  if(d<(u<31.65?.28:entry?-.81:-.505))return -1;
  if(u<31.65&&d<.51)return -1;
  if(u>=22.32&&u<=32.85&&d>=1.596&&d<=2.146)return -1;
  if((Math.abs(u-32.568)<.272&&d>1.596||Math.abs(u-38.264)<.272&&d>.21)&&d<2.969)return -1;
  if(u<22.6||u>38.37)return .211;
  if(d<=1.87)return rise(u);
  if(u<32.568)return .211;
  return d<=2.12?.58:d<=2.415?.451:d<=2.71?.322:.211;
}
