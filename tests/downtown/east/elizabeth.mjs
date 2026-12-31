// The City shell is normally added by the scene, outside local blocked().
// Include the same .239 margin here so door targets cannot hide in a wall.
import {grade,blocked}from '../../../src/world/campus/downtown/east/plan.js';
import {inside,closeTo}from '../../../src/world/campus/downtown/east/navigation.js';
import {office,elizabethStops}from '../../../src/world/campus/downtown/east/elizabeth-plan.js';
import {lamps,trunk75,urns,plaque}from '../../../src/world/campus/downtown/east/elizabeth-courts.js';
export const contacts=(x,y)=>blocked(x,y,.22)||inside(x,y,office)||closeTo(x,y,office,.239);
export const routes=[
 ['Elizabeth to ramp',[[1229.31,-1121.464],[1229.262,-1123.382],[1229.258,-1126.828],
    [1229.439,-1132.208],[1229.262,-1138.295],[1229.203,-1147.216]]],
 ['Diversity north path',[[1229.979,-1097.77],[1231.046,-1098.971],[1242.576,-1099.879],
    [1253.257,-1101.03],[1255.723,-1111.257],[1255.377,-1121.166]]],
 ['Garden to lane',[[1229.698,-1109.563],[1237.334,-1109.338],[1243.691,-1110.293],[1243.182,-1115.713],[1243.29,-1117.266]]],
 ['Garden back',[[1229.226,-1121.333],[1245.739,-1121.678],[1257.994,-1121.473],
    [1262.841,-1128.386],[1262.754,-1143.378],[1268.125,-1144.051],[1272.646,-1141.346]]],
 ['1 Foster aisle',[[1275.171,-1148.737],[1275.203,-1142.716],[1273.571,-1135.528],
   [1273.822,-1110.088],[1277.803,-1099.761],[1277.656,-1097.838]]],
 ['Hagerman yard',[[1276.106,-1136.74],[1277.35,-1125.376],[1280.616,-1122.297]]],
 ['Sefton west',[[1281.652,-1145.305],[1284.292,-1145.199],[1288.186,-1142.748],[1293.913,-1141.711],
    [1304.537,-1137.086],[1305.681,-1133.135],[1314.29,-1131.63],[1315.319,-1134.211]]],
 ['Sefton west lamp',[[1284.459,-1142.084],[1284.131,-1134.59],[1287.503,-1123.338],[1296.954,-1123.588]]],
 ['Larry Sefton Park',[[1307.348,-1145.433],[1313.962,-1143.232],[1319.54,-1143.395],
   [1320.167,-1140.703],[1323.196,-1139.16],[1324.473,-1136.732],[1326.628,-1131.054],[1328.177,-1126.105]]],
 ['Sefton Bay crossing',[[1328.166,-1130.148],[1321.81,-1128.218],[1312.658,-1129.994],[1305.487,-1129.07],[1303.453,-1128.99]]],
 ['Lumb plaque',[[1229.012,-1114.386],[1229.061,-1111.94],[1229.56,-1110.413],[1233.449,-1110.303]]],
 ['Elizabeth service doors',[[1257.947,-1123.251],[1258.337,-1127.075],[1258.242,-1134.03],[1258.369,-1140.891],[1258.338,-1144.634]]],
];
export const probes=[];
let delta=0,failed=0;
for(const [title,line]of routes)for(const d of [1,-1]){
 const steps=d===1?line:[...line].reverse();
 let prev=grade(...steps[0],.218),errors=0;
 for(let i=1;i<steps.length;i++){
   const [x0,y0]=steps[i-1],[x1,y1]=steps[i],n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)/.0327));
   for(let j=0;j<=n;j++){
     const x=x0+(x1-x0)*j/n,y=y0+(y1-y0)*j/n,z=grade(x,y,prev);
     if(!Number.isFinite(z)||contacts(x,y)||Math.abs(z-prev)>.122){
       if(!errors++)console.error(title,{x,y,z,prev,blocked:contacts(x,y)});
       failed++;
     }
     probes.push({title,x,y,z});
     delta=Math.max(delta,Math.abs(z-prev));prev=z;
   }
 }
}
for(const [cn,en,x,y]of elizabethStops){
 if(contacts(x,y)||!Number.isFinite(grade(x,y,.215)))throw Error('Stop obstructed '+en);
}
for(const [x,y]of [...lamps,...trunk75,...urns,plaque])if(!contacts(x,y))throw Error('Missing barrier '+x+','+y);
console.log({nRoutes:routes.length*2,n:probes.length,failed,delta});
if(failed)process.exitCode=1;
