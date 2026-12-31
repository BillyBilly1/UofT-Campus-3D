import fs from 'node:fs';
import {load} from './access-audit.mjs';
const {pass,height}=load('Campus');
const base='qa/spadina-adversary/', src=base+'facades11/', dst=base+'facades12/';
const read=k=>JSON.parse(fs.readFileSync(src+k+'.json','utf8'));
const pre=read('review'),paths=read('paths');
const jobs=[];
function add(key,tag,x,y,z,u,v,h){
 const view=[x,y,z??height(x,y)+1.65,u,v,h].map(v=>+v.toFixed(3));
 if(!view.every(Number.isFinite))throw Error(key);
 jobs.push({id:'r12-'+key+'-'+tag,key,view,free:pass(x,y),street:z==null});
}
// Additional views cover the physical seam of the three holdings and
// the neighbouring courtyard. Keep known obstructed views from #11.
const points=[
 ['a141686','alley',166.8,-446.4,null,194.5,-446.7,1.5],
 ['a141686','entry',196.5,-446.4,null,200.45,-445.7,.69],
 ['a141686','west',200.4,-441.91,null,205.52,-441.91,1.98],
 ['a141686','westgate',201.53,-438.56,null,205.52,-438.56,1.65],
 ['a141686','return',209.8,-447.3,null,213.26,-446.15,1.56],
 ['a141686','southdoor',209.2,-448.7,null,209.2,-443.63,1.67],
 ['a141686','block',198.2,-459.35,29.55,219.97,-446.3,4.5],
 ['a141685','south',241.71,-474.33,null,235,-458.22,2.68],
 ['a141694','east',245.1,-442.03,32.55,235.23,-442.02,8.14],
 ['a141690','door',214.85,-404.9,null,214.81,-410.01,1.34],
 ['a141690','step',216.91,-406.88,null,214.81,-410,1.01],
 ['a139579','front',128.76,-320.3,null,125.965,-320.295,1.44],
 ['a139579','slant',128.32,-321.06,null,125.965,-320.33,1.27],
 ['a139579','column',127.84,-320.45,null,125.969,-320.43,.92],
 ['a358053','turn',85.7,766.96,null,79.21,767.17,1.46],
 ['a358053','slant',77.8,769.68,null,72.877,771.34,1.546],
 ['a358053','cross',116.9,766.93,null,106.48,766.85,1.15],
 ['a139091','nested',84,233,17.92,81.2,242.2,5],
 ['h140694','north',76.34,-1090.1,35.5,74.2,-1127,19],
 ['h140694','south',78,-1252,39,74,-1234,20.1],
 ['h140694','return',97,-1111,60,75,-1185,15.5],
 ['h141452','north',187.44,-1168.83,14.58,187.44,-1173.25,2.7],
 ['h141452','rear',183.66,-1184,14,187.16,-1183,3.71],
 ['h140781','trim',31.08,-1274.44,29,30.31,-1292,15.65],
 ['h140781','south',43.91,-1301,24,33,-1293.6,14],
 ['h140765','roof',43,-1354.2,21.6,37.3,-1361,12.3],
 ['h140764','roof',36.84,-1374,19,40,-1364,9],
 ['h140764','court',51.42,-1364.87,3.28,45.91,-1364.84,4.23],
 ['h136425','north',65.51,-1524,67.2,65.51,-1555.11,29.6],
 ['h136426','roof',95.62,-1585.44,78.86,84.47,-1555,39],
 ['h136425','rear',65.1,-1575.884,null,65.2,-1568.37,2.57],
 ['h136426','rear',80,-1576.23,null,80,-1568.35,2.27],
 ['h141303','court',336.12,-938.8,16.78,336.12,-931.15,3.29],
 ['h141303','trim',347,-920,12.98,337,-920,6.7],
 ['h140677','high',84,-1025,46,82.15,-1032,24.3],
 ['h140677','west',66,-1034,34.2,80,-1034,18.1],
 ['alink140469','high',104.4,-534.1,10.9,104.5,-539.2,2.24],
 ['alink140476','high',99,-552.38,13.6,103.1,-544.8,5.25],
 ['a138813','service',196,231,34,194,226,28],
];
for(const q of points)add(...q);
for(const q of pre.slice(0,312).filter(q=>q.status==='退回')){
 const t=paths.filter(t=>q.key==='a'+t.id);
 for(const [i,p] of t.entries()){
   let best;
   for(const d of [3.45,4.6,5.5,6.2,8.8,11])for(const b of [.25,-.25,0,.58,-.58]){
     const x=p.entry.x-d*p.k.x+b*d*p.k.y,y=p.entry.y-d*p.k.y-b*d*p.k.x;
     if(pass(x,y)&&!best)best=[q.key,'entry'+i,x,y,null,p.entry.x,p.entry.y,height(x,y)+1.96];
   }
   if(best)add(...best);
 }
}
for(const q of pre.slice(320).filter(q=>q.status==='退回'&&q.role==='铺位')){
 const [a,b,,x,y]=q.views[0].pose,d=Math.hypot(x-a,y-b),u=(a-x)/d,v=(b-y)/d;
 for(const r of [3.38,4.5,6.3,7.55])if(pass(x+r*u,y+r*v)){
   add(q.key,'details',x+r*u,y+r*v,null,x,y,1.62);break;
 }
}
const out=Object.fromEntries(jobs.map(q=>[q.id,q.view]));
if(Object.keys(out).length!==jobs.length)throw Error('duplicate');
console.log(jobs.length,'shots',jobs.filter(q=>q.street&&!q.free).map(q=>q.id));
fs.writeFileSync('/tmp/spcity/inspector12.json',JSON.stringify(out)+'\n');
fs.writeFileSync(dst+'additions.json',JSON.stringify(jobs,null,2)+'\n');
