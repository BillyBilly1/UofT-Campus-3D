// Gallery Towers. Coordinates from Toronto Planning 476 at the ground
// plane and through the upper floors. The outer ring above includes seven
// major balcony returns and an eighth recessed column of balconies.
import {placed} from './park-plan.js';
import {galleryRamp as ramp50} from '../streets/shafts.js';
export {ramp50};
export const centre50=[519.5,-1241.703],east50=[.999990086,.004453];
export const pin50=([x,y])=>[centre50[0]+x*east50[0]-y*east50[1],centre50[1]+x*east50[1]+y*east50[0]];
export const tower50Bottom=[
 [.407,-3.13],[2.642,-3.13],[2.642,0],[5.941,0],[5.941,-1.345],[19.098,-1.345],
 [19.098,0],[22.703,0],[22.703,2.021],[26.048,2.021],[26.048,-1.992],
 [33.007,-1.992],[33.007,-4.989],[40.181,-4.989],[40.181,-8.5],[46.631,-8.5],
 [46.631,-7.777],[50.236,-7.777],[50.236,-10.073],[53.182,-10.073],[53.182,-21.102],
 [50.236,-21.102],[50.236,-23.092],[46.631,-23.092],[46.631,-22.367],[36.597,-22.367],
 [36.597,-26.071],[33.006,-26.071],[33.006,-22.465],[26.047,-22.465],[26.047,-16.945],
 [23.039,-16.945],[23.039,-19.066],[19.098,-19.066],[19.098,-15.575],
 [5.943,-15.575],[5.943,-16.941],[2.644,-16.941],[2.644,-13.805],[.407,-13.805]
];
export const tower50Top=[
 [0,0],[0,-3.13],[.407,-3.13],[.407,-13.804],[0,-13.804],[0,-16.941],
 [5.943,-16.941],[5.943,-15.575],[15.759,-15.575],[15.759,-16.945],
 [19.099,-16.945],[19.099,-19.065],[26.048,-19.065],[26.048,-22.465],
 [33.006,-22.465],[33.006,-26.071],[40.181,-26.071],[40.181,-22.367],
 [46.631,-22.367],[46.631,-23.092],[50.237,-23.092],[50.237,-23.842],
 [53.182,-23.842],[53.182,-10.609],[53.588,-10.609],[53.588,-7.333],
 [50.236,-7.333],[50.236,-7.777],[46.631,-7.777],[46.631,-8.5],
 [40.182,-8.5],[40.182,-4.989],[33.008,-4.989],[33.008,-1.992],
 [26.048,-1.992],[26.048,2.021],[19.098,2.021],[19.098,0],
 [15.756,0],[15.756,-1.346],[5.941,-1.346],[5.941,0]
];
export const portal50=[[26.377,-25.157],[32.679,-25.158],[26.377,-24.043],[32.679,-24.043]];
export const screen50=Array.from({length:11},(_,i)=>[19.485+1.286*i,-33.373]);
export const tower50Solids=[
  tower50Bottom.map(pin50),
  ...portal50.map(p=>placed(...pin50(p),.004453,.367,.362)),
  ...screen50.map(p=>placed(...pin50(p),.004453,.237,.397)),
];


export const stepTreads=[
  [-1290.372,-1289.369,.347],[-1289.369,-1288.377,.483],
  [-1288.377,-1286.819,.619],[-1286.819,-1284.029,.619],
];
export const stepCentre=y=>553.346-(y+1291.411)*.00373;
// The lawn rises continuously beside the risers. Within the stone
// channel only the foot-height solver retains the individual steps.
export function shoulder50(r,y){
  let edge=.211;
  for(const [a,b,z] of stepTreads){
    if(y<a)break;
    if(y<b){edge+=(z-edge)*(y-a)/(b-a);break;}
    edge=z;
  }
  if(y>=-1284.029)edge=.211+.408*Math.max(0,(-1275.354-y)/8.675);
  return .211+(edge-.211)*Math.max(0,Math.min(1,(2.771-r)/1.812));
}
export const ramp50Floor=x=>.211-.224*Math.min(12.719,Math.max(0,x-ramp50[0]));
export const tower50Grade=(x,y)=>{
  if(x<509.251||x>574||y> -1210||y< -1292.452)return;
  const west=westRise(x,y);
  if(west!==undefined)return west;
  if(y> -1272.036&&y< -1267.207&&x>=509.53+(y+978.45)*3.45/(-313.37)-.018&&x<518)return .132+.079*Math.max(0,Math.min(1,(x-512.766)/3.453));
  if(x>=ramp50[0]&&x<ramp50[2]&&y<ramp50[3]&&y>ramp50[1])return ramp50Floor(x);
  if(y>=-1290.372&&y<=-1275.354&&Math.abs(x-stepCentre(y))<=2.771){
    const z=stepTreads.find(([a,b])=>y>=a&&y<b)?.[2]??
      .211+.408*(-1275.354-y)/8.675;
    const r=Math.abs(x-stepCentre(y));
    return r<=.959?z:shoulder50(r,y);
  }
};
export const parkadeSolids=[
  placed(525.735,-1272.417,0,16.271,.646),placed(525.735,-1266.692,0,16.271,.637),
  placed(532.342,-1269.553,0,3.306,6.305),
  ...[[539.108,-1276.719],[550.602,-1276.736]].map(([x,y])=>placed(x,y,0,.956,.954)),
  placed(575.98,-1273.627,.007,5.173,1.92),
  placed(539.374,-1283.221,.007,16.976,1.361),
  placed(549.711,-1284.279,-.593,4.949,1.219),
  placed(559.404,-1277.848,.021,4.772,1.373),
];


// 2023 Ministry LiDAR, strips along the exposed edges of MP476. Measured
// heights relative to local terrain distinguish the low plinth, white
// piers at roughly 6.1 m centres and the open parts of the railing.
const west=y=>[511.795-.01038*(y+1238),y];
const east=y=>[579.064-.00958*(y+1238),y];
const north=x=>[x,-1198.42+.0117*(x-542)];
export const boundary50=[
  // W: leave the stair, parking ramp and the narrow pedestrian exit open.
  [west(-1198.777),west(-1238.613),1,7,[6.916,13.186,19.332,25.337,31.441,37.521]],
  [west(-1240.619),west(-1266.819),1,4,[8.202,14.338,20.559]],
  [west(-1272.561),west(-1279.337),1,2,[2.107]],
  [west(-1281.639),west(-1286.438),1,1],
  [east(-1289.497),east(-1205.139),0,14],
  [east(-1201.376),east(-1197.991),0,1],
  [east(-1197.991),north(511.388),2,11],
];
export const gates50=[[east(-1205.139),east(-1201.376)]];
export const screens50=[
  [[556.538,-1237.042],[556.759,-1234.138]],
  [[556.759,-1234.138],[566.558,-1233.597]],
  [[566.558,-1233.597],[573.717,-1234.539]],
  [[573.717,-1234.539],[576.842,-1237.074]],
  [[576.842,-1237.074],[576.837,-1240.443]],
  [[578.831,-1289.623],[578.743,-1281.689]],
  [[572.316,-1289.691],[578.831,-1289.623]],
];
export const boxes50=[
  [549.512,-1241.018,1.585,1.921,1.218,1.683,0],
  [551.516,-1241.826,3.113,1.653,1.219,1.537,0],
  [553.819,-1242.735,3.121,1.578,.647,2.216,3],
  [561.107,-1235.409,.017,3.362,1.923,2.338,1],
  [574.374,-1237.593,1.521,2.621,1.197,1.684,1],
  [576.142,-1238.831,1.582,1.408,.889,1.443,2],
  [573.661,-1277.311,-1.553,1.847,1.39,1.666,1],
  [575.751,-1277.131,-1.57,1.617,1.327,1.725,1],
  [577.535,-1277.192,-1.542,1.529,1.207,1.657,2],
  [574.895,-1285.622,-1.556,3.083,4.997,1.956,1],
];
export const trellis50=[
  [573.62,-1280.788,578.427,-1274.806,2.81],
  [572.354,-1287.533,578.152,-1282.517,2.546],
];
export const westStairs=[
  [510.879,511.337,.353],[511.337,511.783,.507],[511.783,512.237,.661],
];
export const westCentre=x=>-1239.608+.0785*(x-511.2);
export const westLanding=[
  [[512.237,westCentre(512.237)+.872],[512.237,westCentre(512.237)-.872],.661],
  [[513.341,-1238.921],[512.396,-1240.561],.661],
  [[513.986,-1239.833],[512.497,-1241.017],.581],
  [[514.179,-1242.341],[512.424,-1242.622],.412],
  [[514.713,-1243.528],[513.062,-1244.514],.328],
  [[515.317,-1243.883],[514.633,-1245.576],.269],
  [[517.723,-1244.367],[517.591,-1246.154],.231],
  [[519.757,-1244.417],[519.658,-1246.133],.228],
];
const wing=(a,b,w=.177)=>{
  const [x,y]=a,[u,t]=b;
  return placed((x+u)*.5,(y+t)*.5,Math.atan2(t-y,u-x),Math.hypot(u-x,t-y),w);
};
function interp(a,b,c){
  const [x,y,z]=a;
  const u=b[0]-x,v=b[1]-y,l=c[0]-x,t=c[1]-y,d=u*t-v*l;
  return [x,y,z,t/d,-l/d,-v/d,u/d,b[2]-z,c[2]-z];
}
// Raised ground beside the stairs falls away toward the lawn. The
// pavement, shoulders and side returns share these exact edge points.
const shoulders50=[
  [[511.936,-1237.119,.231],[514.431,-1236.781,.224],[516.095,-1238.626,.221],
   [516.327,-1241.801,.221],[516.411,-1242.578,.221],[516.803,-1243.406,.221],[517.854,-1244.163,.221]],
  [[511.919,-1240.664,.604],[511.949,-1240.923,.589],[511.988,-1241.199,.531],
   [511.994,-1242.695,.366],[512.136,-1245.282,.228],[514.519,-1246.626,.222],[517.584,-1246.606,.222]],
];
export const shoulderTriangles=shoulders50.flatMap((side,s)=>side.slice(1).flatMap((v,j)=>{
  const p=westLanding[j],q=westLanding[j+1],u=side[j];
  const a=[...p[s],p[2]],b=[...q[s],q[2]];
  return s?[[a,u,v],[a,v,b]]:[[a,b,v],[a,v,u]];
}));
const slope50=westLanding.slice(1).flatMap(([p,q,h],j)=>{
  const [a,b,z]=westLanding[j];
  return [interp([...a,z],[...b,z],[...q,h]),interp([...a,z],[...q,h],[...p,h])];
});
slope50.push(...shoulderTriangles.map(t=>interp(...t)));
export function westRise(x,y){
  if(x<510.878||x>519.789||y< -1246.662||y> -1236.753)return;
  if(x<=512.237){
    if(Math.abs(y-westCentre(x))<.88)return westStairs.find(([a,b])=>x<=b)[2];
  }
  for(const [u,t,z,a,b,c,d,l,r]of slope50){
    const p=(x-u)*a+(y-t)*b,q=(x-u)*c+(y-t)*d;
    if(p>=-.001&&q>=-.001&&p+q<=1.001)return z+p*l+q*r;
  }
}
// The diagonal braces start below head height at the low end. Each
// upright gets a pair of short inward arms. The centre stays open.
export const brace50=trellis50.flatMap(([x,y,u,t,h])=>
  [x,u].flatMap(a=>[y,t].map(b=>{
    const r=h<2.7?.638:.357,d=.104;
    const p=[[-d,-d],[r,-d],[r,d],[d,d],[d,r],[-d,r]];
    return p.map(([l,m])=>[a+l*(a===x?1:-1),b+m*(b===y?1:-1)]);
  })));
export const perennialRows50=[
  [[556.618,-1279.541],[561.187,-1279.384],21,3],
  [[556.791,-1279.121],[561.122,-1278.984],19,2],
  [[537.532,-1277.887],[541.736,-1278.022],17,1],
  [[541.267,-1278.007],[545.045,-1279.387],15,3]
];
// Only the clustered stems carry collision. Loose leaves overhang by a
// few centimetres and never intrude on a paved way.
export const roots50=perennialRows50.map(([a,b,n])=>{
  const v=[a[0]+(b[0]-a[0])*(n-1)/n,a[1]+(b[1]-a[1])*(n-1)/n];
  return placed((a[0]+v[0])*.5,(a[1]+v[1])*.5,
    Math.atan2(v[1]-a[1],v[0]-a[0]),Math.hypot(v[0]-a[0],v[1]-a[1])+.532,.586);
});
tower50Solids.push(
  ...boundary50.map(([a,b])=>wing(a,b,.276)),
  ...gates50.map(([a,b])=>wing(a,b,.116)),
  ...screens50.map(([a,b])=>wing(a,b,.121)),
  ...boxes50.map(([x,y,a,w,d])=>placed(x,y,a,w+.042,d+.041)),
  ...brace50,...roots50,
  placed(517.867,-1248.488,0,3.627,2.495),
  placed(519.671,-1245.35,0,.097,1.438),
);

