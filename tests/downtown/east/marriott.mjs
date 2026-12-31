// Isolated logical support and round-trip tests. Unbaked public roads
// and neighbouring parcels are verified in the combined controller.
import {grade,blocked} from '../../../src/world/campus/downtown/east/plan.js';
import {portalRoute,hotelMarks,rampHeight,entranceX,piers,yardTrees,standards,gates} from '../../../src/world/campus/downtown/east/marriott-plan.js';
const bottom=[entranceX+.967,portalRoute[0][1]];
const descent=[...portalRoute.slice(1).reverse(),bottom];
export const routes=[
 ['525 Bay to lobby',[[1356.01,-1102.83],[1374.947,-1102.173],[1378.062,-1102.307],[1383.971,-1104.387],[1383.872,-1120.763]]],
 ['525 Bay to ramp',[[1356.01,-1100.36],[1393.127,-1100.332],[1402.69,-1103.667],[1409.756,-1100.371],...descent]],
 ['525 Bay to cart shelter',[[1356.036,-1098.01],[1376.093,-1098.011],[1383.092,-1095.097],[1383.177,-1091.159],[1404.615,-1091.278]]],
 ['525 Bay to n5352711827',[[1356.29,-1141.489],[1408.563,-1141.405],[1408.563,-1141.116]]],
 ['525 Bay promenade',[[1358.684,-1140.539],[1357.942,-1115.642],[1358.056,-1110.642],[1358.82,-1107.321],[1394.3,-1105.891],[1403.065,-1103.916],[1409.581,-1103.394]]],
 ['525 Bay forecourt east',[[1383.695,-1106.42],[1396.192,-1106.342],[1396.192,-1109.655],[1401.62,-1110.057],[1401.743,-1114.129],[1400.072,-1116.75]]],
 ['525 Bay north edge',[[1356.069,-1082.718],[1385.614,-1082.749],[1418.971,-1082.803],[1419.07,-1102.829]]],
];
export const probes=[];
let delta=0,failed=0;
for(const [title,line]of routes)for(const d of [1,-1]){
 const steps=d===1?line:[...line].reverse();
 let prev=grade(...steps[0],.218),errors=0;
 for(let i=1;i<steps.length;i++){
   const [x0,y0]=steps[i-1],[x1,y1]=steps[i],n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)/.0382));
   for(let j=0;j<=n;j++){
     const x=x0+(x1-x0)*j/n,y=y0+(y1-y0)*j/n,z=grade(x,y,prev);
     if(!Number.isFinite(z)||blocked(x,y,z)||Math.abs(z-prev)>.174){
       if(!errors++)console.error(title,{x,y,z,prev,blocked:blocked(x,y,z)});
       failed++;
     }
     probes.push({title,x,y,z});
     delta=Math.max(delta,Math.abs(z-prev));prev=z;
   }
 }
}
for(const [cn,en,x,y]of hotelMarks){
 if(blocked(x,y,.132)||Math.abs(grade(x,y,.132)-.132)>.005)throw Error('Hotel stop obstructed: '+en);
}
for(const [x,y]of [...gates,...piers,...standards,...yardTrees])if(!blocked(x,y,.218))throw Error('Missing barrier '+x+','+y);
console.log({nRoutes:routes.length*2,n:probes.length,failed,delta,terminal:rampHeight(...bottom)});
if(failed)process.exitCode=1;

