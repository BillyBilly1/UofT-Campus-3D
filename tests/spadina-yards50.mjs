// Read generated vertices and placements in the same run. An optional
// site root allows replay of the previous model without touching its code.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
const site=process.argv[2]??'.',m=name=>import(pathToFileURL(site+'/src/'+name+'.js').href);
const {supply}=await m('engine/geometry/input');
for(const f of ['autos.mesh','type.mesh','Campus/materials.txt','Campus/pbr/layers.tsv'])supply(f,fs.readFileSync('assets/'+f));
const {beginDistrict}=await m('world/campus/core/district');beginDistrict();
const {scene}=await m('engine/geometry/context');
const {macpherson}=await m('world/campus/dupont/macpherson');
const {dupontEdges}=await m('world/campus/dupont/extension');
const {yardEdges,yardTrees}=await m('world/campus/spadina-north/annex-yards');
const {doorPaths}=await m('world/campus/spadina-north/walks');
const {planting}=await m('world/campus/landscape/house-flora');
const {annexWall}=await m('simulation/campus/annex');
const {collides}=await m('simulation/barriers');
const side=(p,b,x,y)=>(b.x-p.x)*(y-p.y)-(b.y-p.y)*(x-p.x);
function inside(p,b,c,x,y){
 return side(p,b,x,y)>=-1e-7&&side(b,c,x,y)>=-1e-7&&side(c,p,x,y)>=-1e-7;
}
yardEdges(359946);
const road=[];
let folded=0;
for(let i=0;i<scene.v.length;i+=3){
 const {p,rgb,n}=scene.v.at(i);
 if(p.z<.1639||p.z>.1671||rgb!==0x878280)continue;
 if(n.z<.99)folded++;
 road.push([p,scene.v.at(i+1).p,scene.v.at(i+2).p]);
}
let missed=0,samples=0;
function drive(x,y){
 if(!road.some(([a,b,c])=>inside(a,b,c,x,y)))missed++;
 samples++;
}
for(let k=-940;k<=940;k+=3)for(let l=0;l<=10;l++){
 const t=k/1000;
 drive(-6.643-10.211*Math.cos(t)-.121-.316*l,790.568+13.41*Math.sin(t));
}
for(let x=-12.77;x<=-7.4;x+=.027)for(let y=802.111;y<805.075;y+=.151)drive(x,y);
for(let x=-67.9;x<-13;x+=.137)for(let y=806.693;y<809.671;y+=.161)drive(x,y);
for(let x=-14.948;x<-12.413;x+=.085)for(let y=801.983;y<807.264;y+=.052)drive(x,y);
const rear=yardTrees.filter(([id,x])=>id===359946&&x< -75);
for(const [,x,y]of rear)assert(!annexWall(x,y)&&collides(x,y,scene.obstacles));
console.log({samples,missed,folded,rear:rear.length});
const start=scene.v.length;
dupontEdges();macpherson();
const plots=planting.map(a=>a.at).filter(({x,y,z})=>z<.25&&((x>99&&x<118&&y>1733&&y<1823)||(x>31&&x<43.22&&y>1770.51&&y<1789.24)));
const high=plots.map(()=>({z:0,color:0}));
for(let i=start;i<scene.v.length;i+=3){
 const {p,n,rgb}=scene.v.at(i);
 if(p.z>.248||p.z<.10||p.y<1690||p.x<15||p.x>130||n.z<.99)continue;
 const b=scene.v.at(i+1).p,c=scene.v.at(i+2).p;
 for(let idx=0;idx<plots.length;idx++){
   const t=plots[idx];
   if(high[idx].z<=p.z&&inside(p,b,c,t.x,t.y))high[idx]={z:p.z,color:rgb};
 }
}
let missing=0,inWalk=0,soil=0;
const routes=doorPaths.filter(p=>/^(226–232 Spadina|234–240 Spadina|242–246 Spadina|248–254 Spadina|256–262 Spadina|229–235 Walmer)$/.test(p.id));
for(const [i,t]of plots.entries()){
 const {z,color}=high[i];if(color===0x5d4537&&Math.abs(t.z-z)<.006)soil++;else missing++;
 for(const {entry,k,width,yStart,d}of routes){
   const dx=t.x-entry.x,dy=t.y-entry.y,depth=-dx*k.x-dy*k.y;
   if(depth<yStart||depth>d)continue;
   if(Math.abs(dx*k.y-dy*k.x)<width/2)inWalk++;
 }
}
console.log({plots:plots.length,soil,missing,inWalk,routes:routes.length});
assert.equal(plots.length,288);
assert.equal(routes.length,23);
assert.equal(missed+folded+missing+inWalk,0);
assert.equal(rear.length,3);
