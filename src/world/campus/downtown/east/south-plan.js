// Public levels 1–3 of the south CF gallery. The ordinal levels follow
// the mall directory (OSM -2,-1,0); their vertical origin is not the
// ordinal label used on either side of the Queen bridge.
import {roundBlock,approachBlocked} from './rotunda-plan.js';
import {jamesWalk,patioSurface} from './patio-grade.js';
import {patioBlock} from './patio-plan.js';
import {inside,within,closeTo,along,tread,beside,ring} from './navigation.js';
import {axis,parts,survey} from './south-survey.js';
import {terrazzo,lower,basement,cellar} from './eaton-plan.js';
import {queenDoors,northSill,queenFloor,tecFloor,bridgeSpan,deck} from './bridge-plan.js';
const clamp=x=>Math.max(0,Math.min(1,x));
export const north=-1237.4,crossTop=-1296.61,queenEnd=-1423.516;
export const linkY=-1302.679,westDoor=1488.687;
export const eastDoor=1568.27,outerDoor=1573.847;
export const northStep=-1237.23,threshold=-1302.083;
export const pavement=.218,street=.215;
export const floorX=[1508.82,1532.82],floorY=[queenEnd,north],
  central=[1508.82,queenEnd,1532.82,north],
  cross=[1488.687,-1306.624,1568.27,-1297.38],
  crossArm=[1490.202,-1359.229,1508.82,-1355.126],
  queenArm=[1505.878,-1413.072,1508.82,-1409.672];
export const gradeCut=[-10.176,-4.632,.818];
export const base=[basement,lower,terrazzo];
export const finish=[-4.975,queenFloor,tecFloor];
export const longitudinal=y=>clamp((north-y)/(north-crossTop));
export const deckAt=(i,y)=>base[i]+(finish[i]-base[i])*longitudinal(y);
export const doorAt=x=>x<1508.82?jamesWalk(x):queenFloor+(street-queenFloor)*clamp((x-1556.7)/11.57);
export const westApron=x=>patioSurface(x,threshold);
export const entryQueen=-1423.304,centreQueen=1523.077;
export const arrival=[1513.041,-1427,1532.747,queenEnd];
export const queenApron=y=>street+(queenFloor-street)*clamp((y+1427)/3.484);
const run=(key,i,w,n)=>{
  const [a,b]=axis[key];return [a,b,w,n,deckAt(i,a[1]),deckAt(i+1,b[1])];
};
// 1449893778 and 1449893788 describe the pedestrian graph through
// transfer landings. The leasing drawing shows two banks and a broad
// stair offset from those lines. Keep the OSM paths as separate evidence.
const runAt=(x,a,b,i,w,n)=>[[x,a],[x,b],w,n,deckAt(i,a),deckAt(i+1,b)];
const highStair=x=>runAt(x,-1284.364,-1272.977,1,1.723,24);
const lowerStair=x=>runAt(x,-1286.631,-1272.977,0,1.757,27);
export const flights=[
 highStair(1513.594),lowerStair(1526.366),
 run(1449893776,1,1.953,29),run(1449893782,0,1.896,33),
 highStair(1515.565),lowerStair(1528.387),
 runAt(1517.776,-1284.364,-1272.977,1,2.151,25),
];
export const fixedFlight=6;
// Offset one of the recorded diagonal edges by a few centimetres to
// avoid packing the handrail through the long side of the oval.
const arch=([l,b,r,t],R=1.341)=>{
  const a=[];
  for(let i=0;i<4;i++){
    const radius=Array.isArray(R)?R[i]:R;
    const x=i===0||i===3?r-radius:l+radius,y=i<2?t-radius:b+radius;
    for(let j=0;j<=6;j++){
      const u=(i+j/6)*Math.PI*.5;
      a.push([x+radius*Math.cos(u),y+radius*Math.sin(u)]);
    }
  }
  return a;
};
function diagonal([a,b,w]){
  const L=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/L,dy=(b[1]-a[1])/L;
  return arch([-1.837,-1.62,L,1.62],.369).map(([x,y])=>[a[0]+x*dx-y*dy,a[1]+x*dy+y*dx]);
}
const well=(k,i,cut,facing,extra=[])=>({k,i,cut,facing,extra});
export const wells=[
 well(0,2,arch([1512.42,-1310.117,1529.825,-1272.977],[.448,.171,3.831,2.345]),6,[4,6]),
 well(1,1,arch([1518.96,-1294.779,1529.673,-1272.977],[.223,.533,5.847,.392]),6,[5]),
 well(2,2,arch([1519.043,-1402.637,1527.37,-1391.494],1.112),6),
 well(3,1,diagonal(flights[3]),27),
 // The southern route on L2 is continuous. The narrower upper necks
 // cross it between the three genuinely open cuts seen from below.
 well(-1,2,arch([1517.189,-1336.485,1525.748,-1315.362],.29)),
 well(-1,2,arch([1517.686,-1368.171,1526.032,-1341.159],.276)),
 well(-1,2,arch([1517.692,-1388.498,1526.552,-1373.482],.267)),
];
// One source of truth for the edges for both the mesh and controller.
export const guards=[];
for(const {k,i,cut,facing,extra}of wells){
  for(let j=0;j<cut.length;j++){
    const a=cut[j],b=cut[(j+1)%cut.length];
    if(j!==facing)guards.push([i,a,b]);else{
      const l=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/l,dy=(b[1]-a[1])/l;
      const mouths=[k,...extra].map(m=>{
        const [,q,w]=flights[m],s=(q[0]-a[0])*dx+(q[1]-a[1])*dy;
        return [s-w*.5-.017,s+w*.5+.017];
      }).sort((p,q)=>p[0]-q[0]);
      let end=a;
      for(const [m,n]of mouths){
        guards.push([i,end,[a[0]+dx*m,a[1]+dy*m]]);
        end=[a[0]+dx*n,a[1]+dy*n];
      }
      guards.push([i,end,b]);
    }
  }
}
export const breakpoints=[north,-1247.414,-1254.561,-1267.953,-1278.595,-1289.058,crossTop,
 -1306.624,-1318.771,-1334.873,-1349.902,-1355.126,-1359.229,-1371.491,-1382.997,-1391.494,
 -1401.177,-1409.672,-1413.072,queenEnd];
export const wcDoors=[threshold,linkY,linkY]; 
export const publicStops=[
 ['伊顿中心 · James 街','Eaton Centre · James Street',1482.035,-1302.149,-90,15],
 ['伊顿中心 · 皇后街','Eaton Centre · Queen entrance',1522.983,-1426.517,0,14],
];
function role(x,y,z){
  if(z==null)return y> -1268.4?2:1;
  const l=deckAt(1,y);
  return z<(l+deckAt(0,y))*.5?0:z>(l+deckAt(2,y))*.5?2:1;
}
export const halfGate=1.575;
const doorTest=(x,y,t,u)=>{
  const dn=Math.abs(x-t),d=Math.abs(y-u);
  return dn<.443&&d>halfGate-.361||dn<1.697&&d>.976&&d<2.043;
};
const wingTest=(x,y,a,b)=>Math.abs(y-b)<1.077&&x>=a;
function crossDoor(x,y){
  if(y<-1306.216||y>-1297.793)return true;
  if(x>1566&&(doorTest(x,y,eastDoor,linkY)||doorTest(x,y,outerDoor,linkY)))return true;
  if(approachBlocked(x,y))return true;
  if(x<1491.161&&patioBlock(x,y,.325))return true;
  return false;
}
function flightAt(x,y,z){
  if(z==null)return;
  for(const stair of flights){
    const q=tread(x,y,stair,.008);
    if(q&&Math.abs(q[0]-z)<.435&&q[1]<q[2]-.024)return q[0];
  }
}
function rampBlock(x,y,z){
  for(const step of flights){
    const [a,b,w,n,s,t]=step;
    if(z<s-1.866||z>t+1.736)continue;
    const [d,u,L]=along(x,y,a,b),h=Math.abs(u);
    if(d<-.728||d>L+.731||h>w*.5+.481)continue;
    const low=s+(t-s)*clamp((d-.289)/L);
    if(z+1.805<low-.636)continue;
    if(h>w*.5-(step===flights[fixedFlight] ? .446:.387))return true;
    if(d<0&&Math.abs(z-s)<.532||d>L&&Math.abs(z-t)<.536)return false;
    const v=tread(x,y,step,.002);
    if(v&&Math.abs(z-v[0])<.442)return false;
    if(d>=-.239&&d<=L+.239)return true;
  }
}
function lowerTransit(x,y,previous){
  return previous!=null&&previous< -2.26&&x<=1509.539&&y< -1297.69&&y> -1300.766;
}
export function southDeckGrade(x,y,previous){
  if(y>north+.178||y< -1427.24||x<1483.723||x>1574.216)return;
  if(y<=queenEnd&&within(x,y,...arrival))return previous!=null&&previous>3.54?undefined:queenApron(y);
  if(y>north&&x>=1508.82&&x<=1528.71&&y<=northStep&&previous< -2.26)return deckAt(role(x,y,previous),north);
  if(y<queenEnd||y>north)return;
  if(x<floorX[0]||x>floorX[1]){
    if(within(x,y,...cross)&&!lowerTransit(x,y,previous))return doorAt(x);
    if(y<=-1297.38&&y>=-1306.624&&x>=1483.812&&x<westDoor)return patioSurface(x,y);
    if(within(x,y,...crossArm)&&previous>3.47)return tecFloor;
    if(within(x,y,...queenArm))return queenFloor;
    return;
  }
  const stair=flightAt(x,y,previous);
  if(stair!=null)return stair;
  return deckAt(role(x,y,previous),y);
}
export function southDeckBlocked(x,y,previous){
  if(y>north+.096||y< -1427.617||x<1483.017||x>1574.38)return false;
  // The legacy suspended panes start at 3.714 m. Ground-level glass
  // belongs to the two portals, including the fixed outer side lights
  // beyond the ends of the narrower cross-aisle and the old outer jamb.
  if(x>=1568.018&&x<=1574.45&&y>=-1310.56&&y<=-1290.32){
    const outside=1574.12-(y+1310.56)*.43/20.24;
    if((y< -1307.616||y> -1293.273)&&x<=outside+.381)return true;
    if(y< -1306.216||y> -1297.793)return x<=outerDoor+.323;
    // The two folded leaves, each 1.371 m, point *into* the vestibule.
    // Keep the sidewalk beside the outside face fully walkable.
    if(x>outerDoor+.442)return false;
    if(x>outerDoor-.48)return Math.abs(y-linkY)>1.106;
  }
  if(x>=1533.08&&x<=1568.018&&y>=-1308.31&&y<=-1296.61&&(y< -1306.216||y> -1297.793))return true;
  if(y<=queenEnd){
    if(x<=1512.563||x>1533.08)return false;
    if(previous>3.49)return false;
    if(y< -1427.35)return false;
    if(x<1513.521||x>1530.519)return true;
    if(Math.abs(y-entryQueen)<.473&&Math.abs(x-centreQueen)>1.328)return true;
    return false;
  }
  if(y>north)return false;
  const z=previous??(y> -1268?terrazzo:queenFloor);
  if(x<floorX[0]||x>floorX[1]){
    if(y>=-1306.624&&y<=-1297.38&&x>=westDoor-.57){
      if(x>outerDoor+.442)return false;
      if(lowerTransit(x,y,previous))return false;
      return crossDoor(x,y);
    }
    if(within(x,y,...crossArm,.341)&&z>3.47)return !within(x,y,1490.672,-1358.832,1509.482,-1355.546);
    if(within(x,y,...queenArm,.342)&&z>.029&&z<1.187)return !within(x,y,1506.387,-1412.654,1509.3,-1410.137);
    return false;
  }
  if(roundBlock(x,y,role(x,y,z)))return true;
  const airborne=rampBlock(x,y,z);
  if(airborne!=null)return airborne;
  const i=role(x,y,z);
  if(x<1510.066||x>1531.568){
    const west=x<1510.066;
    if(i===1&&y> -1306.109&&y< -1297.888)return false;
    if(west&&i===1&&y> -1412.643&&y< -1410.174)return false;
    if(west&&i===2&&y> -1422.802&&y< -1419.216)return false;
    if(west&&i===2&&y> -1358.802&&y< -1355.546)return false;
    if(west&&i===0&&y> -1300.436&&y< -1297.933)return false;
    return true;
  }
  if(y> -1238.304&&x>=1527.102)return true;
  // The lower doorway has a deep projecting hinge cover at either end.
  if(i===1&&y< -1422.734&&Math.abs(x-centreQueen)>1.254)return true;
  if(i===1&&y< -1421.687&&Math.abs(x-centreQueen)>1.254&&Math.abs(x-centreQueen)<2.149)return true;
  if(y< -1423.007){
    if(i===0)return true;
    if(i===1)return Math.abs(x-centreQueen)>1.254;
    if(i===2)return bridgeSpan(x,y)>1.731;
  }
  if(i===2&&y<=northSill+.337){
    const span=bridgeSpan(x,y);
    if(span>1.743&&span<2.566&&y<=northSill+.307)return true;
  }
  return wells.some(w=>i===w.i&&(inside(x,y,w.cut)||closeTo(x,y,w.cut,.377)));
}

