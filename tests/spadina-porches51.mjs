// Run with node tests/spadina-porches51.mjs. An optional source root
// permits D50 negative controls using the same measurements and camera.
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
const {annexEdges}=await north('edges'),{spadinaNorth}=await north('index');
const {doorPaths}=await north('walks');
const {northGrade}=await load('simulation/spadina');
const {annexWall}=await load('simulation/campus/annex');
const {sweep,collides,indexBarriers}=await load('simulation/barriers');
const {parcels}=await north('plan');
for(const id of [359898,359830,357996,359909,357337,356981,359828,357638,357819,357367,357291,356967,357641,357749,357918]){
  const [,,name]=parcels.find(q=>q[0]===id);
  spadinaNorth('Annex / '+name+' · '+id);
}
const boxes=scene.obstacles;
indexBarriers(boxes,boxes.length);
const hit=p=>annexWall(p.x,p.y)||collides(p.x,p.y,boxes);
const axes=[
  [42.5125,884.5225,357819,1.28,7,1.17,0.182],
  [39.6,885.195,357819,1.28,7,1.17,0.182],
  [167.025,904.925,357367,1.1378903579855568,6,1.17,0.182],
  [209.08,984.73,357291,1.28,7,1.17,0.182],
  [209.415,1003.1975,356967,1.28,7,1.17,0.182],
  [207.5025,1006.4275,356967,1.28,7,1.17,0.182],
  [39.7,1073.79375,357641,1.1322350000000005,6,1.17,0.182],
  [39.515,1080.398333333334,357749,1.28,7,1.17,0.182],
  [39.715,1108.206666666667,357918,1.263185,7,1.17,0.182],
  [39.705,1105.7,357918,1.263185,7,1.17,0.182],
  [207.255,846.92,359898,1.28,6,1.17,.182],
  [207.37333333333333,1101.1,359830,1.28,7,1.17,.182],
  [68.85,1040.515,357996,.75,4,1.17,.182],
  [206.0525,921.755,357337,1.28,7,1.17,.182],
  [206.5425,944.0125,356981,1.24333333333333,7,1.17,.182],
  [204.5325,933.795,356981,1.24333333333333,7,1.17,.182],
  [55.94,1038.5775,359909,1.28,7,1.17,.182],
  [53.0475,1041.0725,359909,.91361022964725,5,1.0779506072721574,.182],
  [206.425,1033.385,359828,1.28,7,1.17,.182],
  [207.04166666666666,1035.445,359828,1.28,7,1.17,.182],
  [39.652,1096.593,357638,1.28,7,1.17,.182],
  [39.628,1091.757,357638,1.28,7,1.17,.182]
];
assert.equal(doorPaths.length,22);
let sweeps=0,checks=0,blocked=0,grades=0,missing=0,paint=0,invalid=0;
for(const [x,y,id,top,n,recess,level]of axes){
  const p=doorPaths.find(t=>t.id===id&&Math.hypot(t.entry.x-x,t.entry.y-y)<.00001);
  assert(p&&p.road===(y<907&&y>880?'Lowther Ave':x<41?'Walmer Rd':x<80?'Kendal Ave':'Madison Ave')&&p.d>3.2);
  const at=(out,b=0)=>({x:x-p.k.x*out+p.k.y*b,y:y-p.k.y*out-p.k.x*b});
  // Read real triangles on every landing, tread and foot connection.
  const floor=[];
  for(let i=0;i<scene.v.length;i+=3){
    const {p:q,n}=scene.v.at(i);
    if(n.z<.999||q.z<.155||q.z>top+.006||Math.abs(q.y-y)>9||Math.abs(q.x-x)>12)continue;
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
    sweeps++;
    for(let t=.271;t<p.d-.07;t+=.0065){
      const u=at(t,b),run=t-recess;
      const k=id===359830&&run>.864?Math.max(3,Math.ceil((run-.843)/.288)-1):Math.max(0,Math.ceil(run/.288)-1);
      const z=k<n?top-(top-.16)*k/n:level;
      if(hit(u))blocked++;
      if(Math.abs(northGrade(u.x,u.y)-z)>1e-6)grades++;
      checks++;
    }
    for(let k=-1;k<n+1;k++){
      const t=k<0?.526:k<n?recess+(k+.5)*.288+(id===359830&&k>3?.843:0):p.d-.18;
      const z=k<0?top:k<n?top-(top-.16)*k/n:level;
      if(!supports(t,b,z))missing++;
      paint++;
    }
  }
  // Both rails must stop the player and the house must remain closed.
  for(const side of [-1,1])for(const out of [.491,1.371,2.22]){
    if(!sweep(at(out),at(out,side*1.58),boxes))invalid++;
    sweeps++;
  }
  console.log({id,x,sweeps,checks,paint,blocked,grades,missing,invalid});
  assert(hit(at(.213))&&hit(at(-.091)));
}
console.log({sweeps,checks,paint,blocked,grades,missing,invalid});
assert.equal(blocked+grades+missing+invalid,0);

// Walk the clear corridors that were visible down the two drives.
// Do not let the municipal returns consume either drive or add a
// front wall at the end of a service apron.
const {excludedSurvey}=await load('engine/renderer/horizon-data');
const {Ray,Vector3}=await import('three/webgpu');
const {edgeLots}=await north('edge-plan');
const ends=[];
for(const [id,x,y,entry]of [
  [357923,-80,785.96,-87.56],[359938,-80,802.421,-88.92],
  [357902,-80,812.451,-87.859],[357932,-80,824.1,-88.32],
  [357305,280,1109.208,289.02],[357002,280,1131.876,284.91],
  [357041,280,1141.496,285.79]
]){
  const row=edgeLots.find(r=>r[0]===id);
  assert(row&&excludedSurvey('Campus',id),'missing ownership '+id);
  const name='Annex return / '+row[2]+' · '+id;
  const start=scene.v.length;
  annexEdges(name);
  assert.equal(scene.groups.at(-1)[0],name);
  const sign=x>0?1:-1,normal=new Vector3(sign,0,0);
  const origin=new Vector3(x,y,1.86);
  const ray=new Ray(origin,normal);
  const skins=new Set();
  let near=Infinity;
  for(let j=start;j<scene.v.length;j+=3){
    const tri=[0,1,2].map(k=>new Vector3().copy(scene.v.at(j+k).p));
    assert(tri.every(q=>Number.isFinite(q.x+q.y+q.z)),name);
    const key=tri.map(q=>q.toArray()).sort().toString();
    assert(!skins.has(key),'duplicate face '+name);
    skins.add(key);
    const a=ray.intersectTriangle(...tri,false,new Vector3());
    if(a)near=Math.min(near,origin.distanceTo(a));
  }
  const d=(entry-x)*sign;
  assert(Math.abs(d-near)<.44,name+' first surface '+near+' vs '+d);
  for(let s=0;s<=d-.35;s+=.015)assert(!annexWall(x+sign*s,y),name+' obstruction '+s);
  assert(annexWall(entry+sign*.21,y)&&annexWall(entry+sign*.78,y),name+' wall');
  ends.push([id,x,y,entry,x+sign*near,skins.size]);
}
console.table(ends);
