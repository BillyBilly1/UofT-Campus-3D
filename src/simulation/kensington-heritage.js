// Dundas frame. Endpoints follow the counterclockwise 140130 and 140624
// contexts. Step count, sill depth and stations estimated from HCD 113/116.
const segment=(x0,y0,x1,y1)=>{
 const span=Math.hypot(x1-x0,y1-y0);
 return {x0,y0,span,c:(x1-x0)/span,s:(y1-y0)/span};
};
const pair=segment(-146.65,108.75,-146.48,99.8);
function door(a,u,d,w,n,rise,pad,tread=.278){
 const {x0,y0,c,s}=a;
 return {...a,u,d,w,n,rise,pad,tread,z:.145+n*rise,x:x0+c*u-s*d,y:y0+s*u+c*d};
}
export const vintageDoors={
 37:door(pair,3.328,.656,1.118,4,.148,.885),
 35:door(pair,pair.span-1.076,.531,1.115,0,0,0),
 33:door(segment(-146.78,97.5,-146.68,91.39),4.775,1.573,1.228,3,.147,.23),
 31:door(segment(-144.34,91.32,-144.22,86.19),4.168,.285,1.061,4,.154,.928),
 29:door(segment(-144.22,86.19,-144.13,82.1),.853,.531,1.069,4,.162,.844),
 27:door(segment(-144.13,82.1,-144,76.1),1.864,.531,1.142,3,.167,1.011)
};
const steps=Object.values(vintageDoors).filter(r=>r.n);
export function vintageLevel(x,y){
 if(x< -152.45||x> -142.1||y<76||y>108.8)return;
 for(const a of steps){
   const {c,s,n,rise,pad,tread,d,w}=a;
   const p=x-a.x,q=y-a.y;
   if(Math.abs(p*c+q*s)>w/2+.102)continue;
   const depth=p*s-q*c-d;
   if(depth>pad+(n-1)*tread||depth< -d-.19)continue;
   return .145+(n-Math.max(0,Math.ceil((depth-pad-.00001)/tread)))*rise;
 }
 return .145;
}
