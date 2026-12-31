// OID 140302, edge 2. A land point is not a measured threshold.
// Three narrow risers estimated from the view down Willison Square.
const span=Math.hypot(4.14,.11),c=4.14/span,s=.11/span;
export const willisonPoint=(u,d)=>[-92.66+c*u-s*d,-78.43+s*u+c*d];
const u=3.078,d=.281,w=1.086,base=.145,count=3,rise=.151,tread=.273,pad=.679;
const [x,y]=willisonPoint(u,d);
export const willisonDoor={x,y,c,s,u,d,w,base,count,rise,tread,pad,
  z:base+count*rise,toe:-pad-tread*(count-1)};
export function willisonLevel(x,y){
  const du=(x+92.66)*c+(y+78.43)*s,depth=(y+78.43)*c-(x+92.66)*s;
  if(du<-.007||du>span+.014||depth< -1.986||depth>.411)return;
  if(Math.abs(du-u)>w*.5+.158||depth<willisonDoor.toe||depth>d+.043)return base;
  return base+rise*Math.min(count,1+Math.floor((depth-willisonDoor.toe+.0000001)/tread));
}

// The podium takes the address on 140674. The western roll-up belongs
// to 140678 and is closed, behind the recessed CAR SHARE columns.
function contact(x0,y0,dx,dy,u,d,w){
  const c=dx/Math.hypot(dx,dy),s=dy/Math.hypot(dx,dy);
  return {x:x0+c*u-s*d,y:y0+s*u+c*d,c,s,u,d,w,z:.145};
}
const width=Math.hypot(12.46,.07)*.509;
export const willisonLobby=contact(-61.31,-76.65,22.32,.11,10.615,.188,2.132);
export const willisonGarage=contact(-73.77,-77.67,12.46,.07,width*.5,1.371,width-.753);
