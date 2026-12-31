import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
const site=process.argv[2]??'.',m=name=>import(pathToFileURL(site+'/src/'+name+'.js').href);
const {supply}=await m('engine/geometry/input');
for(const f of ['autos.mesh','type.mesh','Campus/materials.txt','Campus/pbr/layers.tsv'])supply(f,fs.readFileSync('assets/'+f));
const {beginDistrict}=await m('world/campus/core/district');beginDistrict();
const {scene}=await m('engine/geometry/context');
const {macpherson}=await m('world/campus/dupont/macpherson');
const {doorPaths}=await m('world/campus/spadina-north/walks');
const {annexWall}=await m('simulation/campus/annex');
const {collides,sweep,indexBarriers}=await m('simulation/barriers');
macpherson();
const counts=[];
for(const [i,[name,start]]of scene.groups.entries()){
 if(!name.includes('Madison View'))continue;
 const end=scene.groups[i+1]?.[1]??scene.v.length;
 const seen=new Set();
 let dup=0;
 for(let j=start;j<end;j+=3){
  const tri=[j,j+1,j+2].map(i=>scene.v.at(i).p);
  assert(tri.every(p=>Number.isFinite(p.x+p.y+p.z)));
  const key=tri.map(p=>[p.x,p.y,p.z]).sort().toString();
  if(seen.has(key)){dup++;if(dup<4)console.log(name,key)};
  seen.add(key);
 }
 counts.push([name,(end-start)/3,dup]);
}
console.table(counts);
const paths=doorPaths.filter(p=>p.id===360369);
assert.equal(paths.length,1);
const {entry}=paths[0];
console.log(paths[0]);
assert(Math.abs(entry.x-213.915)<.004&&Math.abs(entry.y-1747.906667)<.004);
const boxes=scene.obstacles;indexBarriers(boxes,boxes.length);
const hit=(x,y)=>annexWall(x,y)||collides(x,y,boxes);
let tests=0;
function clear(name,x,y,r,t,half=.01){
 const len=Math.hypot(r-x,t-y),n=Math.ceil(len/.016),m=(t-y)/len,k=(r-x)/len;
 for(let j=-6;j<=6;j++)assert(!sweep({x:x+m*half*j/6,y:y-k*half*j/6},{x:r+m*half*j/6,y:t-k*half*j/6},boxes),name+' '+j);
 let bad=0,all=0,first;
 for(let i=0;i<=n;i++)for(let j=-6;j<=6;j++){
  const a=x+(r-x)*i/n+m*half*j/6,b=y+(t-y)*i/n-k*half*j/6;
  if(hit(a,b)){bad++;first??=[a,b]}
  all++;
 }
 tests+=all;
 console.log(name,{all,bad,first});assert(!bad);
}
clear('courtyard spine',194.16,1702.52,194.16,1742.146,.62);
clear('uncovered return',194.154,1741.487,190.813,1741.487,.78);
clear('public 200',214.199,1747.9067,218.61,1747.883,.82);
clear('north paved forecourt',215.493,1752.162,218.51,1752.162,1.382);
let missing=0;
for(const [x,y]of [[195.741,1747.127],[193.18,1747.492],[196.885,1748.851],[191.931,1705.658],[197.803,1726.142],[194.972,1745.152],[214.812,1751.614],[217.321,1754.43],[215.725,1743.514],[215.018,1749.633]]){
 if(!hit(x,y)){console.log('missing obstacle',x,y);missing++;}
}
const points=[[193.877,1736.412],[194.044,1706.868],[194.075,1708.243],[194.682,1737.198],[217.336,1752.122]];
let count=0;
for(let i=0;i<scene.v.length;i+=3){
 const {p,n}=scene.v.at(i),q=scene.v.at(i+1).p,r=scene.v.at(i+2).p;
 if(n.z<.98||p.z<.222||p.z>2.32)continue;
 const tri=[p,q,r],dx=Math.min(...tri.map(a=>a.x)),dy=Math.min(...tri.map(a=>a.y)),tx=Math.max(...tri.map(a=>a.x)),ty=Math.max(...tri.map(a=>a.y));
 if(dx>218||dy>1755||tx<193||ty<1706)continue;
 for(const [x,y]of points){
  if(tri.every((v,j)=>{const b=tri[(j+1)%3];return (b.x-v.x)*(y-v.y)-(b.y-v.y)*(x-v.x)>=-1e-6})){
    console.log('intercepts walk:',x,y,p.z);count++;
  }
 }
}
console.log({tests,intercepts:count,missing});assert.equal(count+missing,0);
