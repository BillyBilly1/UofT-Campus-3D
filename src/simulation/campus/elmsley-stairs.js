// Baselines are the municipal outer walls. Stations increase from right
// to left when viewed from the street. Positive depth is towards the
// walk. Porch widths, thresholds and tread counts are photo estimates.
function entrance(ax,ay,bx,by,station,depth,half,count,rise,path){
  const width=Math.hypot(bx-ax,by-ay),c=(bx-ax)/width,s=(by-ay)/width;
  const x=ax+c*station,y=ay+s*station;
  const base=.177,tread=.314;
  return {x,y,c,s,station,depth,half,count,rise,tread,base,path,top:base+rise*count,edge:depth+tread*count};
}
export const elmsley={
  ross:entrance(1207.68,173.33,1207.43,189.38,7.996,1.921,1.269,6,.151,10.96),
  chalcraft:entrance(1206.91,208.14,1207.27,217.36,7.967,1.309,.793,4,.161,9.469),
  dewart:entrance(1219.17,231.13,1203.68,240.76,9.151,2.077,1.196,7,.153,8.613),
  mccorkell:entrance(1174.39,188.09,1174.44,177.45,5.715,1.856,1.057,5,.161,9.642),
  maritain:entrance(1174.19,209.11,1174.29,203.06,2.791,1.947,.834,6,.147,9.726),
  gilson:entrance(1172.37,212.81,1172.19,209.12,1.727,2.217,.873,5,.156,11.538),
};
export const porchPoint=(p,u,d)=>[p.x+p.c*u-p.s*d,p.y+p.s*u+p.c*d];
const entries=Object.values(elmsley);
export function elmsleyEntry(x,y,hit){
  for(const p of entries){
    const a=x-p.x,b=y-p.y,d=b*p.c-a*p.s,u=Math.abs(a*p.c+b*p.s);
    if(d<-.417||d>p.path||u>p.half+.338)continue;
    if(hit){
      // The first two porches are quite open. At the two narrow
      // entrances on the west side, keep the door frame and side posts.
      if(d>p.edge+.164)return null;
      if(d<.156 || (d<.552&&u>.612))return true;
      return u>p.half-.152;
    }
    if(u>p.half+.067)return null;
    if(d>=p.edge)return p.base;
    return p.top-p.rise*Math.max(0,Math.floor((d-p.depth)/p.tread));
  }
  return null;
}
