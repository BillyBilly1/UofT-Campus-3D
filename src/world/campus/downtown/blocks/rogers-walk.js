// Public doors and two moving stairs at Bay/Dundas. Coordinates are in
// the rotated school frame, not in the North mall frame. © OpenStreetMap
// contributors, ODbL. Ways 353088043–9, 366599232/3/6, 96147011,
// 1449854348, 1449854349 and 1449854350 establish the circulation, not
// the widths of the individual stores. The latter are estimates.
import {inside} from '../../../../simulation/campus/downtown/spatial.js';
import {clippedWalls} from '../../../../simulation/campus/downtown/clipped-walls.js';
import {schoolSections} from './rogers-edges.js';
const [gradeWall,lowerWall]=schoolSections.map(clippedWalls);
import {schoolXY,schoolUV,lowerSchool,cutCorner,bayWall,bayDividers,rampBars,dundasDoors,atriumFoot,columns,innerColumns,schoolEquipment} from './rogers-plan.js';

export const entryZ=.215,walkZ=-4.632,lowerSoffit=-1.15;
export const district=[[1355.91,-1007.52],[1457.72,-1007.52],[1457.72,-1082.49],
  [1421.65,-1082.49],[1421.65,-1082.46],[1355.91,-1082.46]];
const siteUV=district.map(p=>schoolUV(...p));
export const nwRun={a:5.593,b:12.623,p:18.786,w:1.438,n:27},
  midRun={a:74.108,b:62.891,p:6.018,w:1.476,n:27};
export const turn=(run,x,y)=>run===nwRun?[y,x]:[x,y];
export const span=(run,j)=>run.a+(run.b-run.a)*j/run.n;
export const tread=j=>entryZ+(walkZ-entryZ)*j/27;
export const openings=[nwRun,midRun].map(r=>[
  [r.a,r.p-r.w*.5],[r.a,r.p+r.w*1.5],[r.b,r.p+r.w*1.5],[r.b,r.p-r.w*.5]
].map(([x,y])=>turn(r,x,y)));
// Door spans in plan. Storefront and collision generation both consume
// the hinge-to-hinge lengths. Closed leaves are solid, including glass.
const [l1,r1,d1]=dundasDoors[2],[l2,r2,d2]=dundasDoors[4];
export const openDoors=[
  [cutCorner[1],cutCorner[0],3.031,4.943],
  [[r1,d1],[l1,d1],.044,2.021],
  [[r2,d2],[l2,d2],4.009,6.512],
  [atriumFoot[2],atriumFoot[1],3.832,6.202]
];
// Marketplace elbow and ticket-level walk behind the public glazing.
export const lobbies=[
  [[0,0],[27.75,0],[27.75,7.25],[21.53,7.25],[21.53,14.25],[17.587,14.25],[17.587,7.25],[0,7.25]],
  [[50.1,0],[100.58,0],[100.58,11.36],[89.972,11.36],[89.972,4.473],
    [82.884,4.473],[82.884,10.61],[60.368,10.61],[60.368,6.455],[50.1,6.455]]
];
const northJoin=schoolUV(1457.72,-1009.957),southJoin=schoolUV(1457.72,-1014.357);
export const passage=[
  [17.57,4.628],[21.54,4.628],[21.54,10.937],[22.704,10.937],
  [22.704,2.214],[45.32,2.094],[60.267,1.978],[80.236,1.965],
  northJoin,southJoin,[82.89,6.381],[82.89,10.316],[77.726,10.316],[77.726,5.128],
  [75.061,5.128],[75.061,9.045],[60.267,9.045],[60.267,6.387],[26.932,6.501],[26.932,15.387],[17.57,15.387]
];
const dist=([x,y],[a,b])=>Math.hypot(a-x,b-y);
const move=(a,b,t)=>{
  const q=t/dist(a,b);
  return [a[0]+q*(b[0]-a[0]),a[1]+q*(b[1]-a[1])];
};
const at=(a,b)=>dist(a,b)<.0013;
const pieces=[],pulls=[];
export function doorLeaves(l,r){
  if(r-l<.52)return [];
  const n=Math.round((r-l)/1.086)||1;
  return Array.from({length:n},(_,i)=>{
    const a=l+(r-l)*i/n,b=l+(r-l)*(i+1)/n;
    return [a,b,i%2?a+.124:b-.124];
  });
}
function addPulls(p,q,a,b){
  const w=dist(p,q),x=(q[0]-p[0])/w,y=(q[1]-p[1])/w;
  for(const [,,h] of doorLeaves(a,b)){
    // Project both ends of the pull through the 8 mm centre glass.
    const at=d=>[p[0]+x*h+d*y,p[1]+y*h-d*x];
    pulls.push([at(-.125),at(.148)]);
  }
}
for(const [p,q,l,r] of openDoors){
  addPulls(p,q,0,l);
  addPulls(p,q,r,dist(p,q));
}
for(const [i,[a,b,d,e]] of dundasDoors.entries()){
  if(i!==2&&i!==4)addPulls([b,e],[a,d],0,Math.hypot(b-a,d-e));
}
for(let i=0;i<lowerSchool.length;i++){
  const a=lowerSchool[i],b=lowerSchool[(i+1)%lowerSchool.length];
  const door=openDoors.find(([p,q])=>at(q,a)&&at(p,b));
  if(door){
    const [p,q,l,r]=door;
    // Aluminium stile at an open cut is 49 mm deep. Projecting
    // concrete fins between doorways are 83 mm at the base.
    pieces.push([a,move(p,q,r),.294],[move(p,q,l),b,.294]);
  }else pieces.push([a,b]);
}
export const showWalls=[
  [[bayWall(7.25),7.25],[17.587,7.25]],[[21.53,7.25],[27.75,7.25],[27.75,0]],
  [[17.587,7.25],[17.587,14.25],[21.53,14.25],[21.53,7.25]],
  [[50.1,0],[50.1,6.455],[60.368,6.455],[60.368,10.61],[82.884,10.61],
      [82.884,4.473],[89.972,4.473],[89.972,11.36],[100.25,11.36]]
];
function close(x,y,a,b,r=.253){
  const u=b[0]-a[0],v=b[1]-a[1],dx=x-a[0],dy=y-a[1];
  const t=Math.min(1,Math.max(0,(dx*u+dy*v)/(u*u+v*v||1)));
  return (dx-t*u)**2+(dy-t*v)**2<r*r;
}
const walls=[],drums=columns.concat(innerColumns);
for(const q of showWalls)for(let i=1;i<q.length;i++)walls.push([q[i-1],q[i]]);
const tunnel=passage.map((v,i)=>[v,passage[(i+1)%passage.length]]).filter((_,i)=>i!==8);
export function escalator(u,d){
  for(const run of [nwRun,midRun]){
    const [x,y]=turn(run,u,d),s=(x-run.a)/(run.b-run.a),z=(y-run.p)/run.w;
    if(s<0||s>1||z<-.5||z>1.5)continue;
    return tread(Math.max(0,Math.min(27,Math.floor(s*27+.5))));
  }
}
export const westBreaks=[65.887,66.448,73.383,74.031];
const slope=.0065;
export function apronY(x,d){
  const [u,a]=schoolUV(x,0);
  return (a+slope*u-d)/(.9999955537-.002982*slope);
}
export function schoolZ(x,y){
  // Cast-in ground outside the building matches the hotel verge, lane,
  // Bay footway and the Mall's monolithic service slab on the east.
  const [u,d]=schoolUV(x,y);
  const [a,b,c,e]=westBreaks,t=d+slope*u;
  if(x<1377.41&&t>=a&&t<=e){
    const blend=Math.max(0,Math.min(1,(t-a)/(b-a),(e-t)/(e-c)));
    return entryZ-(entryZ-.116)*blend*Math.min(1,(1377.41-x)/.32);
  }
  const east=.198+.017*Math.max(0,Math.min(1,(y+1015)/7.48))+.02*Math.max(0,Math.min(1,(-1076.412-y)/6.078));
  return entryZ+(east-entryZ)*Math.max(0,Math.min(1,(x-1453)/4.72));
}
export function schoolFloor(x,y,previous){
  if(x<1355.91||x>=1457.72||y> -1007.52||y<(x>1421.65?-1082.49:-1082.46))return;
  const [u,d]=schoolUV(x,y),z=escalator(u,d);
  if(z!==undefined)return z;
  if(previous< -2.27&&inside(u,d,passage))return walkZ;
  return schoolZ(x,y);
}
export function schoolStop(x,y,previous){
  if(x>=1457.72&&x<1458.061&&previous< -2.27){
    return Math.min(Math.abs(y+1014.357),Math.abs(y+1009.957))<.313;
  }
  if(x<1355.51||x>=1457.72||y> -1007.72||y< -1084.03)return false;
  const [u,d]=schoolUV(x,y);
  for(const run of [nwRun,midRun]){
    const [a,b]=turn(run,u,d),s=(a-run.a)/(run.b-run.a);
    if(s<0||s>1||b<run.p-run.w||b>run.p+run.w*2){
      if(s>=-.065&&s<=1.065)for(const side of [-.5,.5,1.5]){
        if(Math.hypot(a-(s<0?run.a:run.b),b-run.p-side*run.w)<.325)return true;
      }
      continue;
    }
    for(const side of [-.5,.5,1.5]){
      if(Math.abs(b-run.p-side*run.w)<.325)return true;
    }
  }
  const z=escalator(u,d);
  if(z!==undefined)return previous!==undefined&&Math.abs(z-previous)>.494;
  if(previous< -2.27){
    if(previous>walkZ+.51||!inside(u,d,passage))return true;
    if(lowerWall(x,y))return true;
    for(const [a,b] of tunnel)if(close(u,d,a,b,.31))return true;
    return false;
  }
  if(previous<-.27||gradeWall(x,y))return true;
  for(const [a,b,h] of drums)if(Math.hypot(u-a,d-b)<h+.269)return true;
  if(d<1.23||d>65.7||u>100.29){
    for(const [l,b,r,t] of schoolEquipment){
      if(Math.max(l-u,u-r,b-d,d-t)>.244)continue;
      if(Math.hypot(Math.max(0,l-u,u-r),Math.max(0,b-d,d-t))<.244)return true;
    }
  }
  if(u<21.21&&d>66&&d<74.21){
    if(u>20.035)return true;
    for(const [l,b,r,t] of bayDividers){
      if(Math.hypot(Math.max(0,l-u,u-r),Math.max(0,b-d,d-t))<.257)return true;
    }
    if(Math.abs(u-rampBars[+(d>70.092)])<.307)return true;
    if(u>.42&&(d<66.682||d>73.581))return true;
  }
  if(d<.41&&d>-.411&&u>49.767&&u<52.102){
    if(close(u,d,[50.016,-.118],[51.88,-.118],.253)||
       close(u,d,[50.471,-.167],[50.555,-.167],.245))return true;
  }
  if(u>100.38&&d>11.84&&d<21.51&&u<101.049)return true;
  if(u<-.35||d<-.37)return false;
  if(d<4.82)for(const [a,b] of pulls)if(close(u,d,a,b,.265))return true;
  for(const [a,b,r=.328] of pieces)if(close(u,d,a,b,r))return true;
  if(!inside(u,d,lowerSchool))return false;
  for(const [a,b] of walls)if(close(u,d,a,b,.304))return true;
  return !lobbies.some(q=>inside(u,d,q));
}

