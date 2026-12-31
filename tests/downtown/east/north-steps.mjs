import { salesRuns, salesLevels }from '../../../src/world/campus/downtown/east/north-fit-plan.js';
import {northRuns,food,westCentre,xyz}from '../../../src/world/campus/downtown/east/north-links.js';
import {grade,blocked}from '../../../src/world/campus/downtown/east/plan.js';
import {basement,lower,terrazzo}from '../../../src/world/campus/downtown/east/eaton-plan.js';
import {exteriorDoor,interiorDoor}from '../../../src/world/campus/downtown/east/dundas-entry-plan.js';
import {transferX,stationY,northClosures}from '../../../src/world/campus/downtown/east/north-station-plan.js';
import {fileURLToPath}from 'node:url';
const step=(k,f)=>northRuns[k][f];
const joinEnd=i=>northClosures[i].y-(northClosures[i].active?.672:.024);
const td=[1556.737,-1011.367],l2exit=[[1558.329,-1007.52],[transferX,-1005.338],[transferX,joinEnd(0)]];
const lowerStair=[[1546.63,-1011.642],[1547.61,-1010.317],[1553.991,-1010.351],td];
const hall=[1550.415,-1036.185];
const street=[[1568.254,-1031.21],[1566.865,-1039.427],exteriorDoor,interiorDoor,[1553.686,-1036.055],hall];
const foot=[1546.778,-1037.446];
const town=[1548.14,-1031.815];
const l2start=[[1522.416,-1182.913],[1524.971,-1173.827],[1526.172,-1165.649],[1526.215,-1162.812],
 [1529.453,-1160.129],[1530.233,-1088.212],[1535.394,-1073.931],foot];
const l1start=[[1515.201,-1180.896],[1515.201,-1168.193],[1515.201,-1166.816],[1518.256,-1166.669],
 [1519.461,-1161.982],[1519.784,-1157.086],[1521.783,-1098.939],
 [1519.355,-1097.141],[1520.37,-1092.061],[1521.151,-1082.31],[1521.112,-1076.533],[1521.506,-1073.381],[1523.791,-1073.549],
 [1534.621,-1065.426],[1534.725,-1060.442],[1538.835,-1055.072],[1540.405,-1043.697],town];
// Exterior survey + available circulation drawings. Landing pivots prevent
// the camera cutting the exposed face when entering at a shallow angle.
export const northPaths=[
 ['1 Dundas to Yonge',.215,.19,[[1506.224,-1007.544],[1506.076,-1035.055],[1544.867,-1035.055],[1546.307,-1036.748],
 ...street.slice().reverse()]],
 ['Simons to H&M',terrazzo,.215,[[1532.115,-1169.662],[1531.982,-1163.632],[1532.596,-1156.794],[1535.041,-1146.174],
 [1536.213,-1092.733],[1536.646,-1073.07],[1537.461,-1062.883],[1541.415,-1052.439],hall]],
 ['Simons south to L5 west',terrazzo,salesLevels[2],[[1535.021,-1149.512],[1535.055,-1130.912],[1534.224,-1122.184],[1531.814,-1120.177],salesRuns[1][0],salesRuns[1][1],
 [1531.814,-1104.483],[1530.093,-1104.472],salesRuns[2][0],salesRuns[2][1],[1530.093,-1119.998],[1530.362,-1133.346]]],
 ['Simons north to L5 east',.690438737,salesLevels[2],[[1534.677,-1086.639],[1532.037,-1097.714],[1530.093,-1103.477],salesRuns[0][0],salesRuns[0][1],
 [1530.093,-1119.631],[1531.814,-1119.639],salesRuns[3][0],salesRuns[3][1],[1531.814,-1104.173],[1531.972,-1096.385]]],
 ['Simons L4 perimeter',salesLevels[1],salesLevels[1],[[1535.514,-1138.289],[1535.216,-1106.419],[1537.186,-1105.349],[1537.103,-1102.089],
 [1533.789,-1098.464],[1529.146,-1098.628],[1528.799,-1106.758],[1528.701,-1121.022],[1529.588,-1137.826]]],
 ['Simons L5 perimeter',salesLevels[2],salesLevels[2],[[1531.85,-1135.507],[1531.916,-1128.572],[1534.889,-1123.587],
 [1534.611,-1105.525],[1533.346,-1103.923],[1532.123,-1097.899],[1528.407,-1099.041],[1528.548,-1115.726],[1528.729,-1123.859]]],
 ['Yonge to TMU steps',.19,lower,[...street,step(0,0),...lowerStair,...l2exit]],
 ['Yonge to TMU escalator',.19,lower,[...street.slice(0,-1),step(1,1),step(1,0),[1558.369,-1010.851],[1556.75,-1010.702],td,...l2exit]],
 ['TMU corridor',lower,lower,[[1457.729,westCentre(1457.729)],...lowerStair,...l2exit]],
 ['Dundas L2 to lower centre',lower,lower,[...l2start,[1544.307,-1028.192],
 [1544.38,-1016.937],[1544.238,-1013.529],...lowerStair,...l2exit]],
 ['L1 to L2 stair',basement,lower,[[1547.658,-1033.292],[1546.177,-1032.617],[1546.586,-1030.888],step(2,0),step(2,1),[1551.318,-1010.313],...lowerStair.slice(2),...l2exit]],
 ['L1 to L2 escalator',basement,lower,[town,step(3,1),[1553.113,-1010.403],...lowerStair.slice(2),...l2exit]],
 ['Winners and L1',lower,basement,[...l1start.slice(0,-1),[1548.031,-1033.405],[1549.962,-1032.674],[1550.063,-1031.744],[1556.222,-1025.227],[1558.221,-1023.516],
 [1559.856,-1016.251],[1561.833,joinEnd(1)]]],
 ['L1 returns',basement,basement,[[1521.783,-1098.939],[1484.203,-1099.661],[1484.433,-1096.687]]],
 ['Urban Eatery through',basement,basement,[[1521.749,-1163.244],step(4,1),step(4,0),[1527.931,-1152.312],[1523.035,-1150.144],[1521.291,-1147.926],[1518.968,-1143.88],[1515.719,-1138.712],[1515.749,-1111.697],[1515.936,-1109.591],[1517.93,-1108.597],[1519.979,-1108.5],[1522.177,-1108.23],[1522.133,-1090.473],[1518.744,-1089.502],[1518.67,-1068.31],[1518.684,-1067.838],[1534.91,-1067.049],[1534.91,-1058.144],step(5,0),step(5,1),[1535.791,-1042.35],[1537.43,-1042.226],[1540.405,-1043.697]]],
 ['Urban Eatery east',food,food,[[1515.463,-1068.326],[1532.277,-1067.841],[1541.028,-1066.807],[1541.098,-1061.378]]],
];
export function inspectNorthPaths(spacing=.061,visit=()=>{},g=grade,b=blocked){
 let steps=0,peak=0,hit=[],pass=0;
 for(const [caption,z,h,line]of northPaths)for(const [start,end,run]of [[z,h,line],[h,z,line.slice().reverse()]]){
   let p=start,fail=false;
   for(let j=1;j<run.length&&!fail;j++){
     const [l,t]=run[j-1],[r,v]=run[j],n=Math.ceil(Math.hypot(l-r,t-v)/spacing);
     for(let i=0;i<=n;i++){
       const x=l+(r-l)*i/n,y=t+(v-t)*i/n,w=g(x,y,p),solid=b(x,y,p);
       steps++;
       if(!Number.isFinite(w)||Math.abs(w-p)>.219||solid){
         hit.push([caption,j,i,x,y,p,w,solid?'barrier':Number.isFinite(w)?'jump':'no grade']);fail=true;break;
       }
       peak=Math.max(peak,Math.abs(w-p));
       visit(x,y,w,caption);
       p=w;
     }
   }
   if(!fail){
     if(Math.abs(p-end)>.041)hit.push([caption,'incorrect landing',p,end]);
     else pass++;
   }
 }
 return{steps,peak,pass,hit};
}
export function expectNorthEnds(g=grade,b=blocked){
 const result=[];
 for(const [j,c]of northClosures.entries())if(c.active){
   const x=j===0?transferX:(c.l+c.r)*.5;
   const y=joinEnd(j);
   if(b(x,y,c.floor)||Math.abs(g(x,y,c.floor)-c.floor)>.008)throw Error(c.id+' approach obstructed');
   let count=0;
   for(let u=c.l;u<=c.r;u+=.019)for(let t=c.y-.414;t<c.y+.321;t+=.017){
     if(!b(u,t,c.floor))throw Error(c.id+' end gap '+u+' '+t);
     count++;
   }
   if(b(x,c.y,.215))throw Error(c.id+' blocked overhead street');
   result.push({end:c.id,count});
 }
 return result;
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const r=inspectNorthPaths(Number(process.argv[2]||.0513));
 console.log(JSON.stringify({...r,endBands:expectNorthEnds()},null,1));
 if(r.hit.length)process.exitCode=1;
}

