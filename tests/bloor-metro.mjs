// Register both perpendicular façades and the parkette against a single
// south-facing build. No city meshes or browser required.
import assert from 'node:assert/strict';
import {scene} from '../src/engine/geometry/context.js';
import {south} from '../src/world/campus/buildings/bloor-annex/fronts.js';
import {buildLot} from '../src/world/campus/buildings/bloor-annex/masonry.js';

const row=south.find(a=>a[0]===425),[,l,r,y,d,h,n]=row;
assert.equal(n,1);
const w=r-l-.012,u=w*row[10][0].door;
assert(Math.abs(u-30.2315)<.004);
scene.currentCity={lights:[]};
const first=scene.v.length;
buildLot(row,-1);
const verts=scene.v.slice(first),a=[],b=[],plan=[];
for(let i=0;i<verts.length;i+=3){
  const points=[verts[i],verts[i+1],verts[i+2]];
  for(const {p,n}of points)assert(Number.isFinite(p.x+p.y+p.z+n.x+n.y+n.z));
  const clear=points[0].gloss<0;
  a.push([...points.map(({p})=>[r-.006-p.x,p.z,y-p.y]),clear]);
  b.push([...points.map(({p})=>[y-p.y,p.z,p.x-l-.006]),clear]);
  plan.push([...points.map(({p})=>[p.x,p.y,-p.z]),clear]);
}
let count=0;
function ray(mesh,x,z,lo,hi,glass,label,min=-Infinity){
  let y=Infinity,finish;
  for(const [a,b,c,m]of mesh){
    if(x<Math.min(a[0],b[0],c[0])||x>Math.max(a[0],b[0],c[0]))continue;
    const dx=b[0]-a[0],dz=b[1]-a[1],ex=c[0]-a[0],ez=c[1]-a[1],d=dx*ez-dz*ex;
    if(d<1e-8)continue;
    const s=((x-a[0])*ez-(z-a[1])*ex)/d,t=(dx*(z-a[1])-dz*(x-a[0]))/d;
    if(s<0||t<0||s+t>1)continue;
    const hit=a[2]+(b[2]-a[2])*s+(c[2]-a[2])*t;
    if(hit>min&&hit<y){y=hit;finish=m;}
  }
  assert(y>lo&&y<hi&&finish===glass,label+' at '+x+', '+z+' depth '+y+' clear '+finish);
  count++;
}
for(const x of [.918,5.07,8.895,13.351,18.209,20.74])for(const z of [1.214,2.431,4.227])
  ray(a,x,z,.851,.924,false,'blank Bloor wall');
for(const x of [22.702,25.466,26.105])ray(a,x,2.186,.021,.061,false,'north return');
for(const x of [21.901,32.478])ray(a,x,5.797,-1.324,-1.284,false,'projecting cornice');
for(const [plane,axis]of [[a,u],[b,35.135]]){
  for(const dx of [-.73,.74])ray(plane,axis+dx,1.226,.49,.51,true,'sliding leaf');
  for(const dx of [-1.564,1.564])ray(plane,axis+dx,1.732,.597,.619,true,'fixed screen');
}
for(const x of [1.171,4.551,8.018,9.925,12.672,15.132,18.577,20.224,23.872,26.665,29.045,31.451])
  ray(b,x,2.343,.089,.111,true,'Robert storefront');
for(const x of [26.578,27.56,28.729,30.212,31.404])
  ray(b,x,1.328,.21,.473,x>26.99&&x<31.06,'drinks behind glass',.183);
for(const [x,t]of [[6.056,598.084],[5.756,590.132],[6.552,594.313]])
  ray(plan,x,t,-1.328,-.53,false,'fixed parkette seat');
for(let i=0;i<14;i++)ray(plan,4.307,587.876+i*.908,-.206,-.182,false,'boardwalk beside seats');
// Check the outside face of both jambs above the low ground cover.
for(const x of [32.887,37.376])for(const z of [.493,1.144,1.864])
  ray(b,x,z,-.071,-.062,false,'side entrance jamb',-1.87);
for(const side of [-1,1])for(let k=0;k<3;k++){
  const x=35.135+side*(2.032-.248*k);
  ray(b,x,.667,.081,.097,false,'steel posts parallel to the door',-1.87);
}
assert.equal(scene.currentCity.lights.length,4);
for(const {bulb:p}of scene.currentCity.lights){
  assert(p.x>l&&p.x<r&&p.y<y&&p.y>y-d&&p.z<h&&p.z>1.97);
}
console.log('425',verts.length,'finite vertices,',count,'rays, four interior lamps');

// Check the same walking path against generated sites when available.
import {existsSync} from 'node:fs';
import {load} from './access-audit.mjs';
if(existsSync('data/Campus/sites.js')){
  const {pass}=load('Campus');
  for(const [x,y]of [[6,598.4],[5.54,590],[6.6,594]])assert(!pass(x,y),'parkette obstacle '+[x,y]);
  for(const x of [3.325,3.68,4.37,7.49,8.01,8.369])for(let i=0;i<160;i++)
    assert(pass(x,581+i*.25),'clear parkette approach '+[x,i]);
  for(const [x,y,ok]of [[12.052,620.59,true],[12.052,619.44,false],[8.34,584.805,true],[9.544,584.805,false]])
    assert.equal(pass(x,y),ok,'closed entry '+[x,y]);
  for(const y of [584.384,583.173,581.962,580.751])assert(!pass(2.085,y),'425 inverted U');
  for(const [x,y]of [[4.91,602.97],[5.06,593.011],[6.178,587.132]])
    assert(!pass(x,y),'425 planted deck '+[x,y]);
  for(const y of [582.54,587.02]){
    assert(!pass(9.122,y),'425 solid side jamb '+y);
    for(let i=0;i<13;i++)assert(pass(8.015+i*.052,y),'425 clearance '+[y,i]);
  }
  console.log('425 door and parkette samples passed');
}
