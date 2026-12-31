// Measure The entrance to 43 Madison and both independent entrances on Lowther against the built treads and both handrails.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {readFileSync} from 'node:fs';
const root=process.argv[2]??'.';
const load=name=>import(pathToFileURL(root+'/src/'+name+'.js').href);
const north=name=>load('world/campus/spadina-north/'+name);
const {supply}=await load('engine/geometry/input');
for(const f of ['autos.mesh','type.mesh','Campus/materials.txt','Campus/pbr/layers.tsv'])
  supply(f,readFileSync('assets/'+f));
const {beginDistrict}=await load('world/campus/core/district');
beginDistrict();
const {scene}=await load('engine/geometry/context');
const {annexEdges}=await north('edges');
const {doorPaths}=await north('walks');
const {northGrade}=await load('simulation/spadina');
const {annexWall}=await load('simulation/campus/annex');
const {sweep,collides,indexBarriers}=await load('simulation/barriers');
const {edgeLots}=await north('edge-plan');
for(const id of [356968,359953,359857,359950,360436,357466,359946]){
  const [,,name]=edgeLots.find(q=>q[0]===id);
  annexEdges('Annex return / '+name+' · '+id);
}
const boxes=scene.obstacles;
indexBarriers(boxes,boxes.length);
const hit=p=>annexWall(p.x,p.y)||collides(p.x,p.y,boxes);
const axes=[
  [234.49,865.805,356968,1.28,7,1.17,.182],
  [-90.970,865.405,359953,.7266666666666667,3,.77,.173],
  [-98.04136083572,863.66681439573,357880,.986,5,1.132,.181]
];
let sweeps=0,checks=0,blocked=0,grades=0,missing=0,paint=0,invalid=0;
for(const [x,y,id,top,n,recess,level]of axes){
  const p=doorPaths.find(t=>t.id===id&&Math.hypot(t.entry.x-x,t.entry.y-y)<.00001);
  assert(p&&p.road===(x<80?'Lowther Ave W':'Madison Ave')&&p.d>3.2);
  const at=(out,b=0)=>({x:x-p.k.x*out+p.k.y*b,y:y-p.k.y*out-p.k.x*b});
  // Read real triangles on every landing, tread and foot connection.
  const floor=[];
  for(let i=0;i<scene.v.length;i+=3){
    const {p:q,n}=scene.v.at(i);
    if(n.z<.999||q.z<.155||q.z>top+.006||Math.abs(q.y-y)>18||Math.abs(q.x-x)>23)continue;
    floor.push([q,scene.v.at(i+1).p,scene.v.at(i+2).p]);
  }
  const supports=(out,b,z)=>{
    const a=at(out,b);
    return floor.some(t=>Math.abs(t[0].z-z)<1e-5&&t.every((v,i)=>{
      const q=t[(i+1)%3];
      return (q.x-v.x)*(a.y-v.y)-(q.y-v.y)*(a.x-v.x)>=-1e-6;
    }));
  };
  for(let j=-12;j<=12;j++){
    const b=(.312)*j/12;
    if(sweep(at(.271,b),at(p.d-.071,b),boxes))invalid++;
    if(sweep(at(p.d-.071,b),at(.271,b),boxes))invalid++;
    sweeps+=2;
    for(let t=.271;t<p.d-.07;t+=.0065){
      const u=at(t,b),run=t-recess;
      const k=Math.max(0,Math.ceil(run/.288)-1);
      const z=k<n?top-(top-.16)*k/n:level;
      if(hit(u))blocked++;
      if(Math.abs(northGrade(u.x,u.y)-z)>1e-6)grades++;
      checks++;
    }
    for(let k=-1;k<n+1;k++){
      const t=k<0?.526:k<n?recess+(k+.5)*.288:p.d-.18;
      const z=k<0?top:k<n?top-(top-.16)*k/n:level;
      if(!supports(t,b,z))missing++;
      paint++;
    }
  }
  // Both rails must stop the player and the house must remain closed.
  for(const side of [-1,1])for(const out of [.491,1.371,recess+n*.288-.153]){
    if(!sweep(at(out),at(out,side*1.58),boxes))invalid++;
    sweeps++;
  }
  console.log({id,x,sweeps,checks,paint,blocked,grades,missing,invalid});
  assert(hit(at(.213))&&hit(at(-.091)));
}
console.log({sweeps,checks,paint,blocked,grades,missing,invalid});
assert.equal(blocked+grades+missing+invalid,0);
// The old left doorway must now be a closed, stair-free side return.
assert(hit({x:-86.655,y:864.594}));
assert(northGrade(-86.655,865.292)<.2);
assert(!hit({x:-86.655,y:865.292}));
const path=doorPaths.filter(t=>t.id===359857);
assert.equal(path.length,4);
const world=(u,d)=>({x:235.04166666666666+(.07*u-8.14*d)/Math.hypot(.07,8.14),
  y:964.3033333333333-(8.14*u+.07*d)/Math.hypot(.07,8.14)});
const support=[];
for(let i=0;i<scene.v.length;i+=3){
  const {p,n}=scene.v.at(i);
  if(n.z<.99||p.z<.134||p.z>1.34)continue;
  if((p.x>223&&p.y>955&&p.y<966)||(p.x< -5&&p.y>939&&p.y<951))
    support.push([p,scene.v.at(i+1).p,scene.v.at(i+2).p]);
}
function floorAt(p){
  let z=-1;
  for(const [a,b,c]of support){
    const det=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
    const s=((p.x-a.x)*(c.y-a.y)-(p.y-a.y)*(c.x-a.x))/det;
    const t=((p.y-a.y)*(b.x-a.x)-(p.x-a.x)*(b.y-a.y))/det;
    if(Math.min(s,t,1-s-t)>=-1e-6)z=Math.max(z,a.z+s*(b.z-a.z)+t*(c.z-a.z));
  }
  return z;
}
let checks51=0,checks44=0,stops=0;
for(let i=-12;i<=12;i++){
  const q=i*.026;
  const track=[[q,.343],[q,1.031+q],[2.494+q,1.031+q],[2.494+q,2.956],[2.494+q+1.868*.984,2.956+.984*path[3].d]];
  for(let s=1;s<track.length;s++){
    const a=track[s-1],b=track[s];
    const start=world(...a),stop=world(...b);
    assert(!sweep(start,stop,boxes)&&!sweep(stop,start,boxes));
    for(let j=0;j<=359;j++){
      const f=j/359,u=a[0]+f*(b[0]-a[0]),d=a[1]+f*(b[1]-a[1]);
      const p=world(u,d);
      assert(!hit(p),'51 Madison occupied '+[u,d]);
      // Nominal transverse and longitudinal tread nosings, independent
      // of the route trace and grade module. Allow Float32 at a seam.
      if([1.128,1.416,1.704].some(k=>Math.abs(k-u)<.0001)||
        [2.124,2.412,2.7,2.988].some(k=>Math.abs(k-d)<.0001))continue;
      const z=d>2.988?.182:d>2.7?.32:d>2.412?.48:d>2.124?.64:u>1.704?.8:u>1.416?.96:u>1.128?1.12:1.28;
      const g=northGrade(p.x,p.y),m=floorAt(p);
      assert(Math.abs(g-z)<1e-5&&Math.abs(m-z)<.004,'51 Madison level '+[u,d,g,z,m]);
      checks51++;
    }
  }
}
for(const [a,b]of [[[0,.5],[0,2.2]],[[2.51,1.046],[2.51,.11]],[[2.51,2.35],[1.44,2.35]],
  [[2.51,2.3],[3.552,2.3]],[[2.4,7.217],[2.4,8.52]],[[5.91,7.217],[5.91,8.52]]]){
  assert(sweep(world(...a),world(...b),boxes),'51 bypass '+[a,b]);
  stops++;
}
assert(hit(world(0,.166)));
for(let d=943.507;d<948.94;d+=.187){
  const from={x:-17.34,y:d},to={x:-7.093,y:d};
  assert(!sweep(from,to,boxes)&&!sweep(to,from,boxes));
  for(let x=from.x;x<to.x;x+=.047){
    const p={x,y:d},g=northGrade(x,d),m=floorAt(p);
    assert(!hit(p)&&Math.abs(g-m)<.004,'44 ramp mismatch '+[x,d,g,m]);
    checks44++;
  }
}
for(let x=-17.25;x< -7.15;x+=.51){
  for(const y of [942.978,949.372]){
    assert(sweep({x,y:946.51},{x,y},boxes));stops++;
  }
}
assert(hit({x:-23.449,y:846.867})&&hit({x:-23.944,y:848.816}));
assert(hit({x:-6.659,y:948.531}));
console.log({checks51,checks44,stops});

for (const id of [357466,359946]){
  const p=doorPaths.find(q=>q.id===id);
  const from=(u,t)=>({x:p.entry.x-p.k.x*t+p.k.y*u,y:p.entry.y-p.k.y*t-p.k.x*u});
  for(let j=-9;j<=9;j++){
    const l=from(j*.036,.414),r=from(j*.036,p.d-.074);
    assert(!sweep(l,r,boxes)&&!sweep(r,l,boxes),'Walmer '+[id,j]);
  }
}
assert(hit({x:-1.472,y:985.022}));
