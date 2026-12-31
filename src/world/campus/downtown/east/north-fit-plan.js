// The L3 lease runs *through* Simons at Trinity. Two opposing escalators
// share a central opening. L4 and L5 have separate sales floors. They
// never override a route or the surveyed stair on L2 underneath.
import {within,tread}from './navigation.js';
import {terrazzo}from './eaton-plan.js';
export const salesLevels=[terrazzo,6.417,11.904];
export const wellY=[-1117.527,-1106.157];
export const landings=[1530.093,1531.814];
export const salesWidth=1.579;
export const salesCourses=34;
export const upperFloor=[1520.816,-1143.682,1547.267,-1090.669];
export const shopFront=[1524.936,-1140.256,1543.199,-1093.918];
export const salesRuns=salesLevels.slice(0,2).flatMap((z,i)=>[
   [[landings[0],wellY[1]],[landings[0],wellY[0]],salesWidth,salesCourses,z,salesLevels[i+1]],
   [[landings[1],wellY[0]],[landings[1],wellY[1]],salesWidth,salesCourses,z,salesLevels[i+1]],
]);
export const wellWidth=[landings[0]-.879,landings[1]+.879];
export const showColumns=[
 [1527.298,-1127.342,.382],[1539.673,-1127.369,.383],[1539.673,-1118.189,.381],[1539.673,-1109.079,.382],
 [1527.288,-1100.11,.396],[1539.671,-1100.079,.378],
];
export const boutiqueColumns=[[1538.963,-1135.583,.357],[1539.091,-1144.739,.356],[1539.084,-1100.531,.377]];
// Case rails and floor displays all have their own blocking outline. 
export const upperCases=[
  [[1526.619,-1138.699,1528.192,-1134.434],[1537.812,-1134.227,1540.208,-1133.179],
   [1536.953,-1114.477,1538.86,-1112.456],[1526.719,-1115.381,1527.828,-1109.274],
   [1533.361,-1104.241,1536.161,-1103.322],[1538.283,-1097.183,1541.027,-1096.337]],
  [[1527.747,-1138.43,1528.819,-1135.047],[1533.437,-1130.972,1537.211,-1129.586],
   [1535.854,-1117.976,1537.548,-1113.572],[1526.502,-1118.752,1527.615,-1116.338],
   [1533.87,-1101.423,1536.013,-1100.262],[1539.113,-1099.005,1541.047,-1095.723]],
];
export const floorCases=[
 [1531.759,-1140.558,1533.73,-1139.218],[1538.381,-1141.514,1540.235,-1137.437],
 [1536.856,-1128.774,1540.025,-1127.428],[1527.197,-1111.606,1528.361,-1109.225],
 [1538.917,-1111.919,1540.431,-1108.229],[1538.589,-1098.34,1539.627,-1095.608],
 [1526.343,-1095.667,1529.856,-1094.638],
];
const inScope=(x,y,z)=>z>-.04&&within(x,y,1519.825,-1158.028,1548.749,-1089.744);
const side=(z)=>z>salesLevels[2]-.45?2:z>salesLevels[1]-.45?1:0;
function flight(x,y,z){
 if(!within(x,y,wellWidth[0],wellY[0],wellWidth[1],wellY[1],.04))return;
 for(const run of salesRuns){
   const q=tread(x,y,run,.025);
   if(q&&Math.abs(z-q[0])<.483&&q[1]<.714)return q;
 }
}
export function fitGrade(x,y,previous){
 const z=previous??terrazzo;
 if(!inScope(x,y,z))return;
 const f=flight(x,y,z);
 if(f)return f[0];
 if(z>salesLevels[1]-.451)return salesLevels[side(z)];
}
export function fitBlocked(x,y,previous){
 const z=previous??terrazzo;
 if(!inScope(x,y,z))return;
 const f=flight(x,y,z);
 if(f)return f[1]>=.432;
 const k=side(z);
 if(within(x,y,wellWidth[0],wellY[0],wellWidth[1],wellY[1],.674)){
   const bottom=y<=wellY[0]+.003,top=y>=wellY[1]-.003;
   if(within(x,y,wellWidth[0],wellY[0],wellWidth[1],wellY[1],.304)&&!bottom&&!top)return true;
   if(y<=wellY[1]+.672&&y>=wellY[0]-.672){
     for(const [j,u]of landings.entries()){
       const d=Math.abs(x-u);
       if(d>.435&&d<1.195)return true;
       if(d<.572&&((!k&&(j===0?bottom:top))||(k===2&&(j===0?top:bottom)))){
          if(y<wellY[1]+.314&&y>wellY[0]-.315)return true;
       }
     }
   }
 }
 const posts=k?showColumns:boutiqueColumns;
 if(posts.some(([u,t,r])=>Math.hypot(u-x,t-y)<r+.303))return true;
 if((k?upperCases[k-1]:floorCases).some(b=>within(x,y,...b,.344)))return true;
 if(k)return !within(x,y,...shopFront,-.444);
}

