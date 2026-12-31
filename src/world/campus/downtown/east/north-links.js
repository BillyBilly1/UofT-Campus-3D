// Paths are in Campus coordinates. Only one support may own a given Z.
// Preserve the street, public vestibule, TMU concourse and Urban Eatery
// as four different spaces. Negative floor numbers here follow OSM,
// corresponding to L2, L1 and the food court on CF's leasing drawings.
import {within,inside,along,closeTo,beside,tread}from './navigation.js';
import {atStation,atClosedEnd}from './north-station-plan.js';
import {basement,lower}from './eaton-plan.js';
export const food=-15.55;
export const northRuns=[
  // w1449854345, w1449854346
  [[1546.66,-1016.001],[1550.162,-1034.807],1.808,30,lower,.215,.438],
  [[1558.02,-1012.271],[1553.266,-1031.484],1.568,30,lower,.190,.443],
  // w1449854337 and w1449854339 are parallel, not a double-width ramp.
  [[1547.119,-1029.078],[1551.082,-1011.522],1.384,34,basement,lower,.428],
  [[1548.14,-1031.815],[1552.892,-1011.479],1.388,34,basement,lower,.457],
  // w96149580 and w353124204, public ends of the Urban Eatery.
  [[1527.264,-1153.484],[1522.306,-1162.215],2.112,33,food,basement,.403],
  [[1535.05,-1056.64],[1535.731,-1043.569],2.318,33,food,basement,.418],
];
export const xyz=(a,b,u,d=0)=>{
 const x=b[0]-a[0],y=b[1]-a[1],n=Math.hypot(x,y);
 return [a[0]+x*u-y*d/n,a[1]+y*u+x*d/n];
};
export const northVoids=northRuns.map(([a,b,w,n,lo,hi,t])=>{
 const r=w*.5+.121;
 return [xyz(a,b,t,-r),xyz(a,b,1,-r),xyz(a,b,1,r),xyz(a,b,t,r)];
});
export const westCentre=x=>-1012.157+(x-1457.72)*.005801;
export const transferL2=[[1555.082,-1007.52],[1561.576,-1007.52]];
export const transferL1=[[1560.295,-1007.52],[1563.371,-1007.52]];
export const junctionL2=[
  [1457.72,westCentre(1457.72)-2.2],[1541.508,westCentre(1541.508)-2.2],
  [1541.553,-1036.083],[1533.402,-1060.103],[1528.149,-1072.469],
  [1524.923,-1075.747],[1524.923,-1092.264],[1527.986,-1095.192],[1527.986,-1101.171],
  [1525.331,-1101.171],[1525.331,-1116.208],[1524.277,-1116.208],
  [1524.277,-1136.651],[1523.75,-1138.131],[1523.75,-1141.169],[1524.277,-1142.641],
  [1524.277,-1157.132],[1518.659,-1163.881],[1518.659,-1165.36],[1528.71,-1165.36],
  [1528.71,-1174.293],[1536.862,-1167.21],[1536.862,-1163.52],
  [1534.512,-1163.52],[1534.512,-1089.831],[1536.484,-1089.831],[1536.484,-1084.247],
  [1545.932,-1063.517],[1551.503,-1052.08],[1551.503,-1047.703],[1554.559,-1047.703],
  [1560.401,-1039.321],[1560.401,-1032.567],[1566.313,-1031.458],[1566.313,-1024.659],
  [1562.404,-1024.119],[1560.973,-1014.116],[1561.576,-1009.612],
  transferL2[1],transferL2[0],[1555.082,-1009.124],[1543.074,-1009.124],
  [1542.601,westCentre(1542.601)+2.2],[1457.72,westCentre(1457.72)+2.2],
];
export const junctionL1=[
 [1516.648,-1165.36],[1526.287,-1165.36],[1526.287,-1157.818],
 [1529.617,-1157.818],[1529.617,-1151.181],[1526.287,-1151.181],
 [1526.287,-1100.915],[1535.722,-1091.225],[1535.722,-1061.401],
 [1544.138,-1053.412],[1544.138,-1043.781],[1549.398,-1036.893],
 [1557.251,-1030.211],[1566.209,-1029.987],[1566.209,-1025.27],[1560.187,-1023.146],
 [1563.371,-1010.235],transferL1[1],transferL1[0],[1556.04,-1022.329],
 [1553.018,-1022.681],[1555.711,-1010.16],[1549.741,-1009.91],[1545.103,-1026.027],[1544.2,-1026.128],
 [1531.968,-1040.52],[1531.822,-1056.478],[1518.362,-1072.691],[1518.892,-1095.898],
 [1481.348,-1095.46],[1481.438,-1102.281],[1516.648,-1102.765],
];
import {foodHall,isFurniture}from './urban-plan.js';
export {foodHall};
// A floor slab must cover the public route, plus the uprights, cold backs
// and separate stores sitting behind each side of the lease boundary.
export const lowerEnvelope=[
 [1508.82,-1165.36],[1528.71,-1165.36],[1528.71,-1176.85],[1543.2,-1176.85],
 [1543.2,-1163.52],[1567.2,-1163.52],[1567.2,-1008.74],
 [1563.58,-1008.74],[1563.58,-1007.52],[1554.33,-1007.52],[1554.33,-1008.74],
 [1457.72,-1008.74],[1457.72,-1082.49],[1464,-1082.49],[1464,-1105.14],
 [1504.85,-1105.14],[1504.85,-1163.52],[1508.82,-1163.52],
];
export const foodOculus=[[1522.687,-1088.139],[1529.242,-1088.139],
 [1530.442,-1087.318],[1530.642,-1076.128],[1529.117,-1074.715],[1524.624,-1074.715],
 [1522.714,-1076.823]];
export function linkGrade(x,y,previous){
 if(atStation(x,y,previous)!==undefined)return lower;
 if(!within(x,y,1457.72,-1176.85,1567.2,-1007.52))return;
 const u=previous??.19;
 for(const run of northRuns){
   if(u<run[4]-.47||u>run[5]+.47)continue;
   const k=tread(x,y,run,.018);
   if(k&&k[1]<k[2]-.065&&Math.abs(u-k[0])<.522)return k[0];
 }
 if(u>lower+.521||!inside(x,y,lowerEnvelope))return;
 return u<food+.525?food:u<basement+.525?basement:lower;
}
function nearSteps(x,y,z){
 for(const [i,r]of northRuns.entries()){
   const [a,b,w,n,lo,hi,s]=r;
   if(z>hi+.517||z<lo-.517||!within(x,y,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1]),2.02))continue;
   const [d,u,L]=along(x,y,a,b);
   const q=Math.abs(u),half=w*.5;
   if(d<-.692||d>L+.692)continue;
   const h=lo+(hi-lo)*Math.max(0,Math.min(1,Math.ceil(n*d/L)/n));
   if(Math.abs(z-h)<.492){
     if(q<half-.358)return false;
     if(q<half+.478)return true;
   }
   if(z<lo+.51){
     if(d<=L*2.758/(hi-lo)&&d>-.404&&q<half+.419)return true;
     continue;
   }
   if(z>hi-.513){
     if(q<half+.468&&d>=L*s-.429&&d<=L+.42)return true;
     continue;
   }
   if(q<half+.366&&d>-.302&&d<L+.29)return true;
 }
}
// Leave openings only at the western joint, two TMU doors and the two
// south transfers. No extrapolation of plaza height into the tunnel.
export function linkBlocked(x,y,z){
 if(atClosedEnd(x,y,z))return true;
 const station=atStation(x,y,z);
 if(station!==undefined)return station;
 if(!within(x,y,1457.72,-1176.85,1567.2,-1007.52))return;
 const u=z??.215;
 const blocked=nearSteps(x,y,u);
 if(blocked!==undefined)return blocked;
 if(u>lower+.518||!inside(x,y,lowerEnvelope))return;
 if(u<food+.506)return !inside(x,y,foodHall)||closeTo(x,y,foodHall,.557)||isFurniture(x,y);
 const low=u<basement+.522;
 const p=low?junctionL1:junctionL2;
 if(!inside(x,y,p))return true;
 if(low&&(inside(x,y,foodOculus)||closeTo(x,y,foodOculus,.431)))return true;
 for(let i=0;i<p.length;i++){
   if(low?(i===0||i===17):(i===18||i===19||i===38||i===43))continue;
   if(beside(x,y,p[i],p[(i+1)%p.length],.517,.505))return true;
 }
 return false;
}

