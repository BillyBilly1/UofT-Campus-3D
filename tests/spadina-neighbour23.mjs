// Independent checks on the finished Campus packets. Outside the current
// street ends the local wall test remains meaningful even though the
// movement controller rejects the entire area.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {marketEdges,faces,edgeDoor} from '../src/world/campus/spadina-link/market-ends-plan.js';
import {annexWall} from '../src/simulation/campus/annex.js';
import {bodyRadius} from '../src/simulation/barriers.js';
import {load} from './access-audit.mjs';
import {addRanges,campusTriangles} from '../tools/campus-triangles.js';
const read=p=>fs.readFileSync(p,'utf8');
const {meta,pass}=load('Campus');
const groups=JSON.parse(read('.cache/Campus-groups.json'));
const shopGroups=JSON.parse(read('.cache/Campus-market-groups.json'));
const spans=new Map(), stats=new Map();
function group(id,source,fragment){
  const candidates=source.filter(g=>g.name.endsWith(fragment));
  assert.equal(candidates.length,1,'Expected one group for '+fragment);
  addRanges(spans,candidates[0],id);
  const row={id,triangles:0,glass:0,roof:0,walls:0,pulls:[],extrema:[Infinity,-Infinity],fixtures:[]};
  stats.set(id,row);
  return row;
}
for(const [id,height,name,ring] of marketEdges){
  const row=group(id,groups,' · '+name+' / '+id);
  row.height=height;
  row.area=0;
  for(let i=0;i<ring.length;i++){
    const [x,y]=ring[i],[a,b]=ring[(i+1)%ring.length],w=Math.hypot(a-x,b-y);
    const c=(a-x)/w,s=(b-y)/w;
    const at=(u,d)=>[x+c*u-s*d,y+s*u+c*d];
    row.area+=(x*b-a*y)*.5;
    for(let u=.021;u<w;u+=.088){
      const p=at(u,0);
      assert(annexWall(...p)&&!pass(...p),id+' open wall '+i+'/'+u);
      row.walls++;
    }
    for(const [l,r,no] of faces[id][i]||[]){
      if(!edgeDoor(no))continue;
      const t=l+.343;
      // Probe the pull, not the nominal position of the glazing.
      assert(annexWall(...at(t,-.074-bodyRadius)));
      assert(!annexWall(...at(t,-.080-bodyRadius)));
      assert(!pass(...at((l+(r||w))*.5,.521)));
      const available=pass(...at(t,-.93));
      if(available){
        assert(pass(...at(t,-.08-bodyRadius)));
        assert(!pass(...at(t,-.074-bodyRadius)));
      }
      const [u,v]=at(t,0);
      row.pulls.push({no,available,x:u,y:v,c,s,projection:Infinity});
    }
  }
}
assert.equal(stats.size,8);
for(const [id,fragment] of [
  [137087,'349–363 Queen St W / 137087'],[137098,'365 · 137098'],
  [140108,'Augusta Ave / 140108'],[140288,'Augusta Ave / 140288'],[140138,'Augusta Ave / 140138'],
  [140137,'144–148 Augusta / 140137'],[140201,'618–620 Dundas W / 140201'],[140268,'155–159 Augusta / 140256, 140340, 140268'],
])group(id,shopGroups,fragment);
// The reference points belong to the door or fitted furniture well behind
// the display glass. Distances are in the Campus frame, no screen-space test.
function station(id,name,x,y,dx,dy,u,d,z){
  const len=Math.hypot(dx,dy);
  stats.get(id).fixtures.push({name,x:x+(dx*u-dy*d)/len,y:y+(dy*u+dx*d)/len,z,nearest:Infinity});
}
station(137098,'second door',418.059,-1462.102,-13.335,-.019,4.914,2.199,.157);
station(137098,'rear desk',418.059,-1462.102,-13.335,-.019,4.59,3.307,.148);
station(140137,'148 return',-123.15,-934.24,-.03,17.83,Math.hypot(17.83,.03)-1.479+.063,3.861-.117,.153);
station(140201,'620 espresso machine',-171.83,-959.21,13.51,-.15,6.631-1.612-1.287,1.006,1.166);
station(140268,'159 rear door',-101.66,-898.909,.021,-5.646,.201,2.187,.144);
for(const {p,pane,indices,runs,material} of campusTriangles(read,meta,spans)){
  for(const [id,l,r] of runs){
    const q=stats.get(id);
    for(let i=l;i<r;i+=3){
      const tri=[0,1,2].map(k=>[0,1,2].map(j=>p[indices[i+k]*3+j]));
      q.triangles++;
      if(pane)q.glass++;
      // Drainpipe caps meet the roof elevation. Sum the tar roof only.
      if(q.height&&material[indices[i]]===Math.fround(.0213)&&tri.every(t=>Math.abs(t[2]-q.height)<.0001)){
        const [[x,y],[a,b],[u,v]]=tri;
        q.roof+=((a-x)*(v-y)-(b-y)*(u-x))*.5;
      }
      for(const [x,y,z] of tri){
        assert(Number.isFinite(x+y+z));
        q.extrema[0]=Math.min(z,q.extrema[0]);
        q.extrema[1]=Math.max(z,q.extrema[1]);
        if(z>.931&&z<1.396)for(const d of q.pulls){
          const along=(x-d.x)*d.c+(y-d.y)*d.s;
          if(Math.abs(along)>.027)continue;
          d.projection=Math.min(d.projection,(y-d.y)*d.c-(x-d.x)*d.s);
        }
        for(const f of q.fixtures){
          if(Math.abs(f.z-z)>.02)continue;
          f.nearest=Math.min(f.nearest,Math.hypot(x-f.x,y-f.y,z-f.z));
        }
      }
    }
  }
}
const faults=[];
let walls=0,pulls=0,accessible=0,fixtures=0;
for(const q of stats.values()){
  const roof=q.height?'roof '+q.roof.toFixed(4)+' / '+q.area.toFixed(4):'';
  console.log(q.id,q.triangles,'triangles',q.glass,'panes',q.walls,'wall checks',roof);
  if(q.height&&Math.abs(q.roof-q.area)>.01)faults.push([q.id,'roof',q.roof,q.area]);
  if(!(q.triangles>q.glass&&q.glass>0&&q.extrema[0]<.149&&q.extrema[1]>5.8))faults.push([q.id,q.extrema,q.glass]);
  walls+=q.walls;
  for(const p of q.pulls){
    pulls++;
    if(p.available)accessible++;
    if(!(Math.abs(p.projection+.077)<.003))faults.push([q.id,p.no,p.projection]);
  }
  for(const p of q.fixtures){
    fixtures++;
    if(!(p.nearest<.002))faults.push([q.id,p.name,p.nearest]);
  }
}
console.log({walls,pulls,accessible,fixtures});
assert.equal(pulls,35);
assert.equal(fixtures,5);
assert.deepEqual(faults,[]);
