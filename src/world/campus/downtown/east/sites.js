// City inventory points are estimates of canopy centre. Prefer mapped
// trunk positions on the plaza. The inventory supplies measured heights.
import { treePoints, benches, flagPoints } from './osm-civic.js';
import { inventory } from './civic-trees.js';
import { plaza, terrace } from './civic-plan.js';
export const civicPlanting=[];
const seen=new Set();
const sites=Object.values(inventory);
for(const [key,[x,y]] of Object.entries(treePoints)) {
  let d=4.08,hit=-1;
  for(let j=0;j<sites.length;j++){
    const [u,t]=sites[j],r=Math.hypot(u-x,t-y);
    if(r<d&&!seen.has(j)){d=r;hit=j}
  }
  if(hit!==-1)seen.add(hit);
  const young=key.startsWith('144084');
  const h=hit!==-1?sites[hit][2]:young?3.81+(+key%4)*.337:x>1195&&x<1210?6.11+(+key%3):8.16+(+key%4)*.673;
  const w=young?1.43:Math.min(h*.392,x>1311?3.37:y<-1400?5.44:4.91);
  civicPlanting.push([x,y,plaza,h,w]);
}
for(const [j,[x,y,h]] of sites.entries()){
  if(seen.has(j)||civicPlanting.some(([u,t])=>Math.hypot(x-u,y-t)<4.53))continue;
  if(y<-1396.07 && x>1186 && y>-1404.07 || x>1322 && y<-1262)continue;
  civicPlanting.push([x,y,plaza,h,Math.min(4.63,h*.397)]);
}
// The circular seat on the east terrace surrounds a raised multi-stem
// planting not represented by the 2021 ground-level tree survey.
export const crown=[
  [1286.80,-1265.47,terrace+.462,7.14,3.92],
  [1291.99,-1269.11,terrace+.462,5.86,2.86],
  [1290.12,-1264.18,terrace+.462,6.91,3.28],
];
export const lowerSeats=[];
for(const [key,[x,y,back,arms]] of Object.entries(benches)){
  if(key.startsWith('304975'))continue;
  const vertical=(x>1317&&y> -1394 || x>1292&&x<1294||x<1174);
  const a=vertical?-Math.PI/2:y< -1385?Math.PI:0;
  lowerSeats.push([x,y,plaza,a,x<1180?2.08:x>1292?2.103:2.266,!!back,!!arms]);
}
export const flags=Object.entries(flagPoints).map(([key,[x,y,name]])=>[x,y,name,key==='3559283282'?terrace:.104]);
export const bubblers=[[1302.21,-1387.79],[1212.96,-1355.61],[1260.79,-1345.29]];
export const info=[[1312.322,-1424.291],[1312.971,-1423.23]];
// Municipal ring posts and mapped, freestanding bike stands. Keep the
// south bank of the PATH stair clear at both the surface and lower level.
export const bikeRacks=[
  ...Array.from({length:6},(_,i)=>[1210.51+i*1.097,-1429.98,0,1]),
  [1194.7,-1175.69,Math.PI/2,2],[1194.82,-1186.89,Math.PI/2,2],
  [1318.64,-1308.03,Math.PI/2,6],[1318.33,-1324.46,Math.PI/2,10],
  [1155.24,-1313.25,Math.PI/2,2],
];
export const bins=[[1223.11,-1388.46],[1295.72,-1385.37],[1318.17,-1374.68],[1211.64,-1354.98],
  [1197.02,-1327.48],[1170.75,-1276.27],[1274.66,-1386.75]];
