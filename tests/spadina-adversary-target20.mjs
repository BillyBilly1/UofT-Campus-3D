// Register witness cameras for the address points that cannot be
// resolved to an individual door, and second readings of R19's corners.
// The first additional pass is deliberately during daytime.
import fs from 'node:fs';
import {join} from 'node:path';
import {load} from './access-audit.mjs';
const dir='qa/spadina-adversary/facades20';
const {pass,height}=load('Campus');
const requested={},plan=[];
function frame(owner,kind,a,b,x,y,z,opt={}){
 const name='r20-'+owner+'-'+kind;
 const poses=[];
 for(const t of [1,.9,.79,1.13,1.27,.66,.53]){
  for(const w of [0,.041,-.041,.093,-.093,.188,-.188]){
   const u=x+(a-x)*t-(b-y)*w,v=y+(b-y)*t+(a-x)*w;
   poses.push({u,v,ok:pass(u,v)});
  }
 }
 const {u,v,ok}=poses.find(t=>t.ok&&!opt.free)||poses[0];
 const h=opt.h??(1.638+height(u,v));
 const view=[u,v,h,x,y,z,...(opt.sun?[opt.sun]:[])].map(q=>+q.toFixed(4));
 if(requested[name]||!view.every(Number.isFinite))throw Error(name);
 requested[name]=view;
 plan.push({name,view,canStand:pass(u,v),flight:h>=9,ground:height(u,v)});
}
for(const [n,y]of [[149,-933.6],[151,-930],[153,-926.37]]){
 frame('h140667','augusta-'+n,-111.67,y,-105.37,y,2.611,{h:1.774,free:true});
}
frame('h140667','augusta-triplet',-113.45,-937.61,-105.37,-930.14,3.61,{h:1.773,free:true});
frame('h140667','augusta-ridge',-115.81,-927.76,-95.71,-937.06,1.97,{h:18.38,free:true});
for(const [n,x,y] of [[141,-100.17,-955.26],[143,-101.25,-947.62],[145,-100.98,-945.81],[147,-101.09,-936.63],[594,-100.82,-959.71]]){
 const corner=n===594;
 frame('h140667','west-'+n,x-(corner?5.149:6.926),y-(corner?6.89:.12),x,y,2.783,{free:true,h:1.773});
}
frame('alink140516','chef-counter',12.221,-706.974,12.41,-703.46,1.229);
frame('alink140516','chef-window',16.476,-707.631,12.32,-704.92,1.486);
frame('alink140516','chef-evening',15.717,-710.941,13.597,-705.28,2.158,{sun:2});
frame('alink140637','fika-porch',-8.021,-852.34,-13.314,-849.18,1.391);
frame('alink140637','fika-window',-9.606,-845.451,-14.411,-848.66,4.711);
frame('alink140621','54-painted',-15.428,-790.235,-15.03,-785.412,2.18);
frame('alink140621','54-angled',-7.841,-791.813,-16.423,-785.447,3.176);
frame('alink140621','arcade-south',-5.081,-773.467,-9.701,-768.763,3.391);
frame('alink140620','arched41',1.679,-845.271,6.515,-844.721,4.849);
frame('alink140625','north-corner',-4.632,-802.315,.241,-811.21,2.612);
frame('h137502s3u0','375-queen-wide',352.114,-1449.371,351.774,-1462.811,3.471);
frame('h137502s3u0','375-queen-sunset',354.143,-1456.618,354.267,-1462.137,1.963,{sun:1});
frame('h137502s3u0','381-queen-night',343.708,-1458.153,343.421,-1462.713,1.823,{sun:2});
frame('h137502s3u0','queen-peter',366.621,-1457.593,360.723,-1465.56,4.023);
frame('h141267','school-east',487.251,-847.183,482.112,-841.433,3.674);
frame('h141267','school-grounds',472.181,-866.261,470.152,-823.251,5.264,{free:true,h:22.813});
fs.mkdirSync(dir,{recursive:true});
fs.writeFileSync(join(dir,'additions.json'),JSON.stringify(plan.map(({name,view})=>({id:name,key:name.split('-')[1],view})),null,2)+'\n');
fs.writeFileSync(join(dir,'capture-notes.json'),JSON.stringify(plan,null,2)+'\n');
fs.writeFileSync('/tmp/spcity/inspector20.json',JSON.stringify(requested,null,2)+'\n');
console.log(plan.length,plan.filter(q=>!q.canStand&&!q.flight).map(q=>q.name));
