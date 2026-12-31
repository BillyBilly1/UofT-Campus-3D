// Only three independently assembled pieces: pocket park, the Slanted
// Door building and Victory Cafe on the opposite sidewalk.
import assert from 'node:assert/strict';
import {V} from '../src/engine/geometry/math.js';
import {scene} from '../src/engine/geometry/context.js';
import {howlandLevel as floor,howlandDeck} from '../src/simulation/campus/howland-park.js';
import {howlandPark} from '../src/world/campus/buildings/bloor-annex/howland-park.js';
import {north} from '../src/world/campus/buildings/bloor-annex/fronts.js';
import {buildLot} from '../src/world/campus/buildings/bloor-annex/masonry.js';

scene.currentCity={lights:[]};
const dot=(a,b)=>a.x*b.x+a.y*b.y+a.z*b.z;
const wall=north.find(r=>r[0]===442);
const opposite=north.find(r=>r[0]===440);
let rays=0,steps=0;
const triangles=[];
function assemble(fn,name){
  const first=scene.v.length;
  fn();
  const count=(scene.v.length-first)/3;
  assert.ok(count>1000,name);
  let minX=Infinity,maxX=-Infinity;
  for(let j=first;j<scene.v.length;j+=3){
    const a=scene.v[j].p,b=scene.v[j+1].p,c=scene.v[j+2].p;
    const u=b.sub(a),v=c.sub(a),size=u.cross(v).len();
    // Opposite unmodified 440 includes a very thin, nonzero triangle.
    // Require finite positive area in that neighbour, tighter on our work.
    assert.ok(Number.isFinite(size)&&size>(name==='440'?0:1e-8),name+' degenerate '+j+' '+size);
    minX=Math.min(minX,a.x,b.x,c.x);maxX=Math.max(maxX,a.x,b.x,c.x);
    triangles.push([a,u,v,scene.v[j].gloss,name]);
  }
  console.log(name,count,'triangles');
  return {minX,maxX};
}
function hit(from,dir,lo,hi,who='park',gloss){
  const p=new V(...from),d=new V(...dir);
  let nearest=Infinity,mat,group;
  for(const [a,u,v,m,g]of triangles){
    const h=d.cross(v),det=dot(u,h);
    if(det<=1e-9)continue;
    const w=p.sub(a),r=dot(w,h)/det;
    if(r<0||r>1)continue;
    const q=w.cross(u),s=dot(d,q)/det;
    if(s<0||s+r>1)continue;
    const t=dot(v,q)/det;
    if(t>.0001&&t<nearest){nearest=t;mat=m;group=g}
  }
  const msg=from+' along '+dir+' hit '+nearest+' on '+group+' material '+mat;
  assert.ok(nearest>=lo&&nearest<=hi,msg);
  assert.equal(group,who,msg);
  if(gloss!==undefined)assert.equal(mat,gloss,msg);
  rays++;
}
const park=assemble(howlandPark,'park');
assert.ok(park.minX>wall[2]&&park.maxX< -286.05);
for(const [x,y] of [[-286.6,659.03],[-285.13,648.6],[-291.31,648.6],
  [-279.3,650],[-274.35,645],[-287.12,638.91],[-287.86,658.1]])assert.equal(floor(x,y),null);
for(const [x,y]of [[-288.91,640.73],howlandDeck.seat,[-288.421,650.121],[-288.823,646.275]])assert.equal(floor(x,y),-1);
for(let j=0;j<=169;j++){
  const y=640.673+j*.101;
  for(const x of [-290.875,-290.628,-290.211,-289.915,-286.789,-286.557,-286.288]){
    assert.ok(floor(x,y)>=.2,'path '+x+' '+y);
    steps++;
  }
}
for(const y of [642.363,642.691,643.024,657.019,657.647]){
  for(let i=0;i<47;i++){
    const x=-290.934+i*.1;
    assert.equal(floor(x,y),.218);
    steps++;
  }
}
for(const [x,y] of [[-290.97,641.69],[-287.51,640.87],[-287.63,642.077],
    [-290.423,651.32],[-290.172,654.023],[-286.612,649.42],[-286.97,654.04],[-287.12,657.468]]){
  const h=floor(x,y);
  hit([x,y,2],[0,0,-1],2-h-.003,2-h+.012);
}
const [cx,cy]=howlandDeck.seat;
for(const d of [-.61,-.41,.11,.27,.59]){
  hit([cx+d*.143,cy+d*.99,2],[0,0,-1],1.34,1.374);
  hit([cx-.31+d*.143,cy+d*.99,2],[0,0,-1],.834,.993);
}
hit([cx+1.5,cy,.454],[-1,0,0],.95,1.16);
hit([-288.596,650.164,1.7],[0,0,-1],.546,1.474);
assemble(()=>buildLot(wall,1),'442');
const east=assemble(()=>buildLot(opposite,1),'440');
assert.ok(east.minX-park.maxX>10,'both sidewalks and the street remain open');
for(const y of [648.542,653.871])for(const z of [4.74,7.72]){
  hit([-289.877,y,z],[-1,0,0],1.548,1.552,'442',-7);
}
hit([-289.913,654.044,.756],[-1,0,0],1.487,1.491,'442');
hit([-289.913,654.01,2.66],[-1,0,0],1.094,1.112,'442');
hit([-289.913,648.565,4.086],[-1,0,0],1.015,1.034,'442');
hit([-289.913,644.128,2.211],[-1,0,0],1.241,1.255,'442');
hit([-289.913,656.117,6.64],[-1,0,0],1.221,1.232,'442');
console.log(steps,'walkway samples and',rays,'rays');
