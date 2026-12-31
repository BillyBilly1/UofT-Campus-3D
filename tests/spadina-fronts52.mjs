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
const {Ray,Vector3}=await import('three/webgpu');
const {parcels}=await north('plan'),{edgeLots,madison47Garage}=await north('edge-plan');
const requests=[
 // OID, City wall index, local U, Z, expected material and setback.
 // A negative setback faces the street. No geometry IDs from a render.
 [359898,11,.191,2.736,'Atelier',-.243],
 [357337,2,.62,2.18,'left turn',-1.127],
 [356981,0,6.453,2.749,'leaf',.714],
 [356981,0,8.84,2.611,'oriel',-.594],
 [359828,10,3.774,3.942,'fan',.155],
 [357638,5,10.532,2.612,'63 bay',-.526],
 [357819,3,1.137,2.208,'167 rail',-1.225],
 [357638,5,1.374,4.55,'beam',-1.466],
 [359830,8,5.061,3.484,'arch',.155],
 [359831,7,1.646,6.647,'upper rail',-1.598],
 [357518,0,6.853,3.937,'double fan',.155],
 [359971,4,.674,2.731,'105 glazing',.649],
 [359971,4,4.717,.633,'cellar',.139],
 [359824,0,3.907,3.945,'eaves',-1.578],
 [357675,0,1.926,3.044,'121 shaft',-1.521],
 [357091,10,1.949,2.186,'deck',-2.996],
 [357275,0,1.349,1.262,'closed garage',.251],
 [359853,0,3.797,2.632,'47 plate',-.224],
 [359853,-1,1.08,1.649,'side light',.18],
 [357788,5,6.71,3.103,'95 pointed',.141],
 [357788,5,6.813,3.51,'95 cusp',.141],
 [356967,11,4.445,2.258,'64 porch',-1.224]
];
const fails=[];
for(const id of new Set(requests.map(q=>q[0]))){
  const row=parcels.find(q=>q[0]===id)??edgeLots.find(q=>q[0]===id);
  const [,,name]=row;
  const ext=row.length===5;
  const start=scene.v.length;
  if(ext)annexEdges('Annex return / '+name+' · '+id);
  else spadinaNorth('Annex / '+name+' · '+id);
  const tris=[];
  for(let i=start;i<scene.v.length;i+=3){
    const tri=[0,1,2].map(j=>new Vector3().copy(scene.v.at(i+j).p));
    tris.push({tri,gloss:scene.v.at(i).gloss,rgb:scene.v.at(i).rgb});
  }
  for(const [oid,side,u,z,what,want]of requests)if(oid===id){
    const ring=side===-1?madison47Garage:row.at(-1),edge=side===-1?3:side;
    const a=new Vector3(...ring[edge]),dir=new Vector3(...ring[(edge+1)%ring.length]).sub(a).normalize();
    const normal=new Vector3(-dir.y,dir.x,0),origin=a.clone().addScaledVector(dir,u).setZ(z);
    const ray=new Ray(origin.clone().addScaledVector(normal,-3.5),normal);
    let min=Infinity,first,back=Infinity;
    for(const q of tris){
      const p=ray.intersectTriangle(...q.tri,false,new Vector3());
      if(!p)continue;
      const t=p.sub(origin).dot(normal);
      if(t<min){min=t;first=q;}
      if(q.gloss>=0&&t>want+.056)back=Math.min(back,t);
    }
    const glass=['63 bay','leaf','oriel','fan','arch','double fan','105 glazing','cellar','side light','95 pointed','95 cusp'].includes(what);
    const ok=Math.abs(min-want)<.01&&(!glass||(first.gloss<0&&back>want+.09&&back<want+2.55));
    if(!ok)fails.push(what);
    console.log(ok?'OK':'FAIL',oid,what,min.toFixed(4),want,first?.rgb.toString(16),first?.gloss,back.toFixed(4));
  }
}
assert.deepEqual(fails,[]);
