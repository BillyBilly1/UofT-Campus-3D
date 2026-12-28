// 63/65 Charles Street West. Keep the central iron rail and both lateral
// entrances. The survey baseline is the north wall of T137734.
const w=Math.hypot(11.56,.11);
export const charlesPorch={
  x:1240.7,y:444.855,c:11.56/w,s:.11/w,half:1.779,
  sill:.481,landing:.351,edge:1.623,rail:1.494,step:.342
};
export function charlesPoint(u,d){
  const p=charlesPorch;
  return [p.x+p.c*u-p.s*d,p.y+p.s*u+p.c*d];
}
export function charlesEntry(x,y,hit){
  const p=charlesPorch;
  const a=x-p.x,b=y-p.y,u=Math.abs(a*p.c+b*p.s),d=b*p.c-a*p.s;
  if(d<-.41||d>3.163||u>2.749)return null;
  if(hit){
    if(d>p.edge+.161)return null;
    if(d<.147||u>p.half-.132&&d<(u-p.half)*1.085+.181)return true;
    if(Math.abs(d-p.rail)<.168&&u<p.half+.066)return true;
    return false;
  }
  if(d<p.step&&u<p.half)return p.sill;
  if(d<p.edge&&u<p.half+.191)return p.landing;
  if(d>1.684)return .221;
  return u>1.664?.226:null;
}
