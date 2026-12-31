// Huron east side. West-facing edges 141343/14 and 141677/3 in the
// Dundas survey. Separate door offsets, clear widths, stairs, landings
// and thresholds are estimates. u increases south, d increases east.
function opening(x0,y0,x1,y1,u,d,w,n,rise,pad,tread){
  const span=Math.hypot(x1-x0,y1-y0),c=(x1-x0)/span,s=(y1-y0)/span;
  const base=y0>0?.136:.145;
  return {base,x0,y0,c,s,span,u,d,w,n,rise,pad,tread,z:base+n*rise,
    x:x0+c*u-s*d,y:y0+s*u+c*d};
}
export const huronDoors={
 // South pair. Opposing entries sit on the two inner porch returns.
 // The short approach to 12 is partly hidden in the street reference.
 10:opening(146.978,-299.494,144.678,-299.494,.717,.218,1.068,4,.154,.667,.273),
 12:opening(144.678,-295.013,146.978,-295.013,1.583,.194,1.049,4,.156,.723,.278),
 53:opening(167.01,-70.63,167.09,-80.92,5.191,.286,1.116,4,.154,1.022,.272),
 51:opening(167.01,-70.63,167.09,-80.92,7.077,.292,1.123,4,.154,1.022,.272),
 87:opening(170.05,69.03,170.03,62.74,4.919,.531,1.138,5,.16,1.274,.287),
};
const steps=Object.values(huronDoors);
export function huronLevel(x,y){
  if(!((x>=160.595&&x<=170.9&&((y> -81&&y< -70.5)||(y>55.36&&y<69.12)))||
       (x>145.5&&x<147.02&&y> -300.01&&y< -294.495)))return;
  for(const a of steps){
    const p=x-a.x,q=y-a.y;
    if(Math.abs(p*a.c+q*a.s)>a.w*.5+.139)continue;
    const depth=p*a.s-q*a.c-a.d;
    if(depth>a.pad+(a.n-1)*a.tread+.000001||depth< -a.d-.19)continue;
    return a.base+(a.n-Math.max(0,Math.ceil((depth-a.pad-.000001)/a.tread)))*a.rise;
  }
  // Shared 85/87 Huron court. The regional terrain on its own drops
  // to 19 mm before the tread, despite the 136 mm paved approach.
  if(x>=160.6&&x<=170.11&&y>=55.37&&y<=69.1)return .136;
}
