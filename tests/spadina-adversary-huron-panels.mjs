// Verify that the split-level shops have physically separate transparent
// panes and inward depth. Probe only the occupied shop assembly. Ordinary
// terrain, neighbouring buildings and back-facing room walls cannot pass.
import fs from 'node:fs';
import {addRanges,campusTriangles} from '../tools/campus-triangles.js';
const dir=process.env.EVIDENCE??'qa/spadina-adversary/facades16',read=p=>fs.readFileSync(p,'utf8');
const spans=new Map(),gg=JSON.parse(read('.cache/Campus-market-groups.json')),j=gg.findIndex(t=>t.name.includes('75–81 Huron'));
if(j<0)throw Error('Huron street group unavailable');
addRanges(spans,gg[j],j);
const meta=JSON.parse(read('data/catalogue.js').trim().split(' = ')[1].slice(0,-1)).Campus;
const X=316.26,Y=-912.04,f=x=>+x.toFixed(4),d=.021;
const table=[];
for(const [no,l,m,r] of [[81,.115,2.706,4.938],[79,4.938,7.123,9.804],[77,9.804,12.369,14.567],[75,14.567,17.318,19.29]]){
 const fp=[
  ['upper',l+.138,l+1.348,1.304,3.804],
  ['lower',m+.106,r-.11,-1.083,1.112],
  ['shop',l+1.347,r-.062,no===81?1.657:no===79?1.764:1.889,4.114],
  ['flat',l+.414,r-.384,4.837,6.704]
 ];
 for(const [tag,a,b,z,h] of fp){
  const cols=Math.floor((b-a)/d),rows=Math.floor((h-z)/d),size=cols*rows;
  const make=()=>new Float32Array(size).fill(Infinity);
  table.push({no,tag,a,b,z,h,cols,rows,size,glass:make(),solid:make(),back:make()});
 }
}
for(const {p,indices,runs,pane} of campusTriangles(read,meta,spans)){
 for(const [,a,b] of runs)for(let k=a;k<b;k+=3){
  const i=3*indices[k],j=3*indices[k+1],m=3*indices[k+2],x=p[i]-X,y=Y-p[i+1],z=p[i+2];
  const ax=p[j]-p[i],ay=p[i+1]-p[j+1],az=p[j+2]-z,bx=p[m]-p[i],by=p[i+1]-p[m+1],bz=p[m+2]-z;
  const det=ay*bz-az*by;if(Math.abs(det)<1e-11)continue;
  const left=y+Math.min(0,ay,by),right=y+Math.max(0,ay,by),bot=z+Math.min(0,az,bz),top=z+Math.max(0,az,bz);
  for(const c of table){
   if(left>c.b||right<c.a||bot>c.h||top<c.z)continue;
   const l=Math.max(0,Math.ceil((left-c.a)/d-.5)),r=Math.min(c.cols-1,Math.floor((right-c.a)/d-.5));
   const h=Math.max(0,Math.ceil((bot-c.z)/d-.5)),t=Math.min(c.rows-1,Math.floor((top-c.z)/d-.5));
   const field=pane?c.glass:det>0?c.solid:c.back;
   for(let v=h;v<=t;v++)for(let u=l;u<=r;u++){
    const e=c.a+(u+.5)*d-y,g=c.z+(v+.5)*d-z,s=(e*bz-g*by)/det,q=(ay*g-az*e)/det;
    if(s<0||q<0||s+q>1)continue;
    const idx=v*c.cols+u;
    field[idx]=Math.min(field[idx],x+s*ax+q*bx);
   }
  }
 }
}
const probes=table.map(c=>{
 const lengths=[],holes=[],backSide=[];
 let visible=0,flat=0;
 for(let i=0;i<c.size;i++){
  if(!Number.isFinite(c.glass[i])||c.glass[i]>c.solid[i]+.001)continue;
  visible++;
  const pos=[f(X+c.glass[i]),f(Y-c.a-(i%c.cols+.5)*d),f(c.z+(Math.floor(i/c.cols)+.5)*d)];
  if(!Number.isFinite(c.solid[i])){holes.push(pos);if(isFinite(c.back[i]))backSide.push(pos);continue;}
  const depth=c.solid[i]-c.glass[i];lengths.push(depth);if(depth<.08)flat++;
 }
 lengths.sort((a,b)=>a-b);
 return {no:c.no,part:c.tag,total:c.size,visible,through:holes.length,throughBack:backSide.length,examples:holes.slice(0,4),shallow:flat,p10:f(lengths[Math.floor(lengths.length*.1)]??NaN),median:f(lengths[Math.floor(lengths.length*.5)]??NaN)};
});
fs.writeFileSync(dir+'/huron-panes.json',JSON.stringify({group:'H'+(j+1)+' '+gg[j].name,d,probes},null,2)+'\n');
console.log(probes.map(t=>[t.no,t.part,t.visible,t.through,t.throughBack,t.shallow,t.median]));
