// Vertical probes from above the surface in the actual offline mesh.
// A collision check alone cannot detect an older sheet over the new rails.
import {jccPoint,rise} from '../src/simulation/campus/jcc.js';
import {east,north} from '../src/simulation/spadina-origin.js';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {addRanges,campusTriangles} from '../tools/campus-triangles.js';
const read=f=>readFileSync(f,'utf8');
const meta=JSON.parse(read('.cache/Campus.json'));
const spans=new Map(), probes=[];
function probe(x,y,z,tol,group){
  probes.push({x,y,z,tol,group,top:-Infinity});
}
for (let y=395.54;y<491.35;y+=.65)
  for (const x of [143.06,146.49,149.47]) probe(x,y,.164-.0637*(y-395),.014,'Sussex ramp');
for (let y=62.07;y<194;y+=1.27)
  for(const x of [135.17,144.7,151.43])probe(x,y,x===144.7?.012:.002,.015,'Harbord');
for(let y=-444.26;y>=-479;y-=.85)
  for(const x of [137.2,146.72,151.64,157.12])probe(x,y,0,.037,'College');
for (const [x,y] of [[189.97,-128.87],[106.77,-125.67],[140.37,-60.07],[157.57,-60.07],[197.57,-237.27]])
  probe(x,y,.002,.017,'Crescent and Willcocks');
probe(151.17,-355.27,.189,.017,'College northbound');
probe(140.37,-418.87,.021,.017,'College southbound');
probe(121.17,622.73,.185,.015,'Bloor');
// Both diagonal approaches plus the old southern limit, in the compiled
// world frame. Sample inside the sidewalk rather than on its curb.
for(let i=0;i<41;i++){
  const u=22.64+i*.287;
  probe(...jccPoint(u,1.132),rise(u),.009,'750 access ramp');
}
for(const [d,z] of [[4,.211],[2.5,.322],[2.24,.451],[1.95,.58],[1,.58],[0,.58]])
  probe(...jccPoint(34.84,d),z,.009,'750 stairs');
for(let i=0;i<40;i++){
  const y=north-676.37-i*.508;
  for(const x of [-19.44,14.24])probe(x+east,y,.145,.012,'final sidewalks');
  for(const x of [-12,6])probe(x+east,y,.002,.014,'last crossing');
}
const cells=new Set(probes.map(q=>Math.floor(q.x/meta.width)+'_'+Math.floor(q.y/meta.width)));
for (const g of [...JSON.parse(read('.cache/Campus-groups.json')),...JSON.parse(read('.cache/Campus-market-groups.json'))]){
  const [x,y,z,r,t]=g.bounds;
  if(z>.5||!probes.some(p=>p.x>=x&&p.x<=r&&p.y>=y&&p.y<=t))continue;
  addRanges(spans,g,g.name);
}
for(const k of spans.keys())if(!cells.has(k)&&!k.startsWith('shared'))spans.delete(k);
for (const {p,indices,runs} of campusTriangles(read,meta,spans)) {
  for(const [owner,start,end] of runs)for(let i=start;i<end;i+=3){
    const a=indices[i]*3,b=indices[i+1]*3,c=indices[i+2]*3;
    if(p[a+2]>.635&&p[b+2]>.635&&p[c+2]>.635)continue;
    const x=p[a],y=p[a+1],u=p[b]-x,v=p[b+1]-y,l=p[c]-x,m=p[c+1]-y,det=u*m-v*l;
    if(!det)continue;
    const minX=Math.min(x,p[b],p[c]),maxX=Math.max(x,p[b],p[c]);
    const minY=Math.min(y,p[b+1],p[c+1]),maxY=Math.max(y,p[b+1],p[c+1]);
    for(const q of probes){
      if(q.x<minX||q.x>maxX||q.y<minY||q.y>maxY)continue;
      const r=((q.x-x)*m-(q.y-y)*l)/det,s=((q.y-y)*u-(q.x-x)*v)/det;
      if(r<0||s<0||r+s>1)continue;
      const z=p[a+2]+r*(p[b+2]-p[a+2])+s*(p[c+2]-p[a+2]);
      if(z>q.top&&z<(q.group.startsWith('750')?.635:.48))Object.assign(q,{top:z,owner});
    }
  }
}
const failed=probes.filter(q=>Math.abs(q.top-q.z)>q.tol);
console.log(probes.length,'profiles,',failed.length,'unexpected hits');
assert.equal(failed.length,0,JSON.stringify(failed.slice(0,5)));
