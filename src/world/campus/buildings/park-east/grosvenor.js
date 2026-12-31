import { junction,rampApron,service,southWest,southEast,northWest,northEast } from '../../../../simulation/campus/grosvenor.js';
import { M,v,quad,plate } from './common.js';

const sand = new M(0xbab4a9,.0214), curb = new M(0x99948e,.0214),
  joints = new M(0x716f69,.0214), stripe = new M(0xe8e5d9,.121);
function face(a,b,c,d,m){
  const area=(b.x-a.x)*(d.y-a.y)-(b.y-a.y)*(d.x-a.x);
  if(area<0)quad(d,c,b,a,m);else quad(a,b,c,d,m);
}
function walk(rows,sign){
  // Common normals on the inside and outside of all corner returns.
  const point=(row,k,z)=>v(row[0]+(row[2]-row[0])*k,row[1]+(row[3]-row[1])*k,z);
  const lerp=(a,b,t)=>a.map((q,i)=>q+t*(b[i]-q));
  for(let i=1;i<rows.length;i++){
    const a=rows[i-1],b=rows[i];
    const n=Math.max(1,Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/1.88));
    const rim=(p,z)=>point(p,.202/Math.hypot(p[2]-p[0],p[3]-p[1]),z);
    const z=p=>p[4]??.142;
    for(let j=0;j<n;j++){
      const l=lerp(a,b,j/n),r=lerp(a,b,(j+1)/n);
      const band=(p,q,m)=>face(p(l),p(r),q(r),q(l),m);
      const wall=[point(l,0,z(l)),point(r,0,z(r)),point(r,0,.181),point(l,0,.181)];
      quad(...(sign>0?wall:wall.reverse()),curb);
      band(p=>point(p,0,.181),p=>rim(p,.181),curb);
      const cut=lerp(l,r,.012);
      face(rim(l,.177),rim(cut,.177),point(cut,1,.177),point(l,1,.177),joints);
      face(rim(cut,.177),rim(r,.177),point(r,1,.177),point(cut,1,.177),sand);
    }
  }
}
function paint(a,b,w){
  const l=Math.hypot(b[0]-a[0],b[1]-a[1]);
  const dx=(a[1]-b[1])*w/(2*l),dy=(b[0]-a[0])*w/(2*l);
  const p=(q,t)=>v(q[0]+t*dx,q[1]+t*dy,.148);
  face(p(a,-1),p(b,-1),p(b,1),p(a,1),stripe);
}
export function grosvenor(asphalt){
  plate(junction,.142,asphalt);
  walk(southWest,-1);walk(southEast,-1);
  walk(northWest,1);walk(northEast,1);
  face(...rampApron.map(([x,y],i)=>v(x,y,i<2?.142:.171)),asphalt);
  for(let i=1;i<service.length;i++){
    const a=service[i-1],b=service[i];
    const p=(row,k)=>v(row[k],k===4?row[7]??row[1]:row[1],row[6]);
    face(p(a,0),p(b,0),p(b,4),p(a,4),asphalt);
    // The Frost loading bay opens directly on the west edge.
    if(a[1]!==-261.732)walk([a,b].map(([x,y,u,t,,,z])=>[x,y,u,t,z]),-1);
    walk([a,b].map(([,y,,,x,u,z,t=y])=>[x,t,u,t,z]),1);
  }
  // The 2025 Toronto orthophoto shows paired transverse lines and a
  // south stop bar, with no crosswalk painted on the parking driveway.
  paint([1060.83,-217.11],[1063.41,-205.56],.154);
  paint([1063.75,-217.02],[1065.73,-207.12],.154);
  paint([1066.31,-212.37],[1067.26,-207.63],.49);
  paint([1148.32,-217.56],[1147.65,-207.63],.15);
  paint([1150.48,-218.65],[1149.93,-207.66],.15);
  paint([1163.19,-219.14],[1162.55,-207.69],.15);
  paint([1166.15,-217.76],[1165.59,-207.68],.15);
  paint([1150.62,-218.19],[1162.29,-218.78],.15);
  paint([1152.64,-221.56],[1162.03,-221.85],.15);
  paint([1157.32,-223.38],[1161.38,-223.61],.45);
}
