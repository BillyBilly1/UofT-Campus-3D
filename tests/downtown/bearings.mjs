// Reproject the three R6 below-eave failures onto each building's own
// opaque, front-facing triangles after packetization. Road, sky, glass and
// neighbouring mesh cannot satisfy a ray. Coordinates are measured in metres.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {campusTriangles,addRanges} from '../../tools/campus-triangles.js';
const read=p=>readFileSync(new URL('../../'+p,import.meta.url),'utf8');
const json=p=>JSON.parse(read(p));
const catalogue=JSON.parse(read('data/catalogue.js').split(' = ')[1].trim().slice(0,-1)).Campus;
const names=json('docs/world.json'),groups=json('.cache/Campus-groups.json');
const sites=[
 [2950,[514.0707,-1462.3839,1.769,32.76602217,73.85875225],3.811,
  [[138,38,207,38,32,44],[169,93,227,93,39,51],[219,140,270,140,22,32],
   [253,182,313,182,17,22],[264,195,314,195,18,25]]],
 [3010,[651.2142,-1440.2348,1.845,32.76602217,73.85875225],3.559,
  [[42,62,99,62,21,26],[51,96,136,96,40,45],[104,118,155,118,5,10],[33,17,39,89,8,10]]],
 [2471,[1324.9803,-1053.6994,1.746,-30.51346889,70.84965798],4.734,
  [[74,133,147,133,26,40],[98,42,104,189,91,94],[204,101,204,204,78,86]]]
];
const spans=new Map(),rays=new Map();
for(const [id,[x,y,z,yaw,pitch],ceiling,lines]of sites){
 const index=names.findIndex(q=>q.name.endsWith('TO'+id));
 assert(index>=0&&index<groups.length);
 addRanges(spans,groups[index],id);
 const a=yaw*Math.PI/180,b=pitch*Math.PI/180,linesOfSight=[];
 for(const [l,h,r,t,low,high]of lines)for(let j=low;j<=high;j++){
   const k=j/Math.ceil(Math.hypot(r-l,t-h));
   const u=(((l+(r-l)*k+.5)/270)-1)*1694/935/1.49;
   const v=(1-(h+(t-h)*k+.5)/(270*935/1694))/1.49;
   const f=Math.cos(b)-Math.sin(b)*v,d=Math.sin(b)+Math.cos(b)*v;
   const s=(ceiling-z)/d;
   linesOfSight.push([x+s*(Math.cos(a)*f+Math.sin(a)*u),y+s*(Math.sin(a)*f-Math.cos(a)*u),ceiling]);
 }
 rays.set(id,linesOfSight);
}
let tested=0;
for(const {p,indices,runs,pane} of campusTriangles(read,catalogue,spans)){
 if(pane)continue;
 for(const [id,lo,hi]of runs){
   const lines=rays.get(id),level=lines[0][2];
   for(let i=lo;i<hi;i+=3){
     const a=indices[i]*3,b=indices[i+1]*3,c=indices[i+2]*3;
     if(Math.max(...[a,b,c].map(k=>Math.abs(p[k+2]-level)))>.00012)continue;
     const x=p[a],y=p[a+1],u=p[b]-x,v=p[b+1]-y,w=p[c]-x,t=p[c+1]-y;
     const det=u*t-w*v;
     if(det>=-1e-8)continue;
     for(const q of lines){
       const [r,s]=q,l=((r-x)*t-(s-y)*w)/det,h=(u*(s-y)-v*(r-x))/det;
       if(l>=0&&h>=0&&l+h<=1)q[3]=true;
     }
   }
 }
}
for(const [id,list]of rays){
 const failed=list.filter(q=>!q[3]);
 tested+=list.length;
 console.log(id,'ceiling projection',list.length,'open',failed.length,failed.slice(0,1));
 assert.equal(failed.length,0);
}
assert.equal(tested,100);
