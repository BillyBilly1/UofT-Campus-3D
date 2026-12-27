// Shared stair cuts for the Queen's Park–Bay frontage. Normals point out
// from a closed door. Each tread is below the landing that follows it.
export const parkStairs = {
  wchServiceW: { x:1279.176, y:-304.474, nx:0, ny:-1, half:1.216, depth:1.19, count:3, tread:.315, rise:.158, base:.173 },
  wchServiceE: { x:1281.675, y:-304.474, nx:0, ny:-1, half:1.216, depth:1.19, count:3, tread:.315, rise:.158, base:.173 },
  nurses: { x:1220.52, y:-330.23, nx:-1, ny:0, half:1.32, depth:1.78, count:10, tread:.337, rise:.166, base:.161 },
  zionE:{ x:1190.786,y:-377.329,nx:0,ny:-1,half:1.192,depth:.655,count:5,tread:.306,rise:.1512,base:.54 },
  zionW:{ x:1177.633,y:-377.726,nx:0,ny:-1,half:1.226,depth:.716,count:5,tread:.305,rise:.1512,base:.54 },
  zionT:{ x:1193.376,y:-360.82,nx:0,ny:-1,half:1.042,depth:.535,count:2,tread:.301,rise:.165,base:.535 },
  zionN:{ x:1193.806,y:-343.668,nx:1,ny:0,half:.953,depth:.603,count:4,tread:.29,rise:.173,base:.183 },
  zionR:{ x:1193.806,y:-347.395,nx:1,ny:0,half:1.052,depth:.577,count:3,tread:.293,rise:.157,base:.184 },
  zionCorner:{ x:1194.156,y:-380.122,nx:1,ny:0,half:1.32,depth:.281,count:3,tread:.329,rise:.12,base:.18,pass:true },
  zionPath:{ x:1194.159,y:-362.47,nx:1,ny:0,half:1.107,depth:.221,count:2,tread:.309,rise:.1775,base:.18,pass:true },
  zionFront:{ x:1177.631,y:-384.141,nx:0,ny:-1,half:1.508,depth:.154,count:3,tread:.315,rise:.123,base:.171,pass:true },
  sound: { x:1168.14, y:-330.626, nx:0, ny:1, half:1.086, depth:1.689, count:8, tread:.324, rise:.16, base:.162 },
};
const entries=Object.values(parkStairs);
function step(x,y) {
  if(x<1147 || x>1285 || y< -389 || y> -296) return null;
  for(const p of entries) {
    const dx=x-p.x,dy=y-p.y;
    const d=dx*p.nx+dy*p.ny;
    if(d<-.122 || d>p.depth+p.tread*p.count) continue;
    const u=Math.abs(dx*p.ny-dy*p.nx);
    if(u>p.half+.128) continue;
    if((d<.117 && !p.pass) || u>p.half-.121) return -1;
    return p.base+p.rise*(p.count-Math.max(0,Math.ceil((d-p.depth)/p.tread-1e-7)));
  }
  return null;
}
export function parkLevel(x,y) {
  const h=step(x,y);
  if(h!==null)return h>=0?h:null;
  if(x>=1173.45&&x<=1194.655&&y>=-384.309&&y< -356.312)
    return y< -361.126?.53:.432;
  return null;
}
export function parkPassage(x,y) {
  const h=step(x,y);
  if(h!==null)return h<0;
  if(x>=1193.79&&x<1196.776&&y> -349.278&&y< -337.314)return false;
  if(x>1176.274&&x<1178.991&&y>=-384.177&&y<=-380.038)return false;
  if(x>=1173.415&&x<=1194.689&&y>=-384.331&&y< -356.312) {
    if(x<1173.781&&y< -357.002||x>1194.317&&y< -357.01||y< -383.991)return true;
  }
  return null;
}
