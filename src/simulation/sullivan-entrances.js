// South frontage of OID 141451. Properties are projected on a line
// 5 m behind the surveyed foundation. Address records denote lots, not
// thresholds. Portal offsets, planes, rises and widths are estimates.
const len=Math.hypot(27.51,.12),c=27.51/len,s=.12/len;
export function sullivanPoint(u,d){
  return [92.01+c*u-s*d,-233.18+s*u+c*d];
}
function door(u,w,d,count,rise,pad){
  const [x,y]=sullivanPoint(u,d),tread=.297,base=.145;
  return {x,y,c,s,u,d,w,count,rise,tread,base,z:base+count*rise,
    toe:-pad-tread*(count-1),pad};
}
export const sullivanDoors={
  62:door(6.944,1.11,.338,2,.147,.83),
  60:door(11.393,1.024,.46,3,.147,1.079),
  58:door(13.184,1.029,.241,1,.137,.731),
  56:door(17.715,1.088,.844,2,.133,.831),
  54:door(25.071,1.069,.322,2,.137,.794),
};
const list=Object.values(sullivanDoors);
export function sullivanHeight(x,y){
  const u=(x-92.01)*c+(y+233.18)*s,d=(y+233.18)*c-(x-92.01)*s;
  if(u<0||u>len||d< -3.638||d>1)return;
  for(const q of list){
    if(Math.abs(u-q.u)>q.w*.5+.129||d<q.toe||d>q.d+.057)continue;
    return q.base+Math.min(q.count,Math.floor((d-q.toe+.0000001)/q.tread)+1)*q.rise;
  }
  return .145;
}
