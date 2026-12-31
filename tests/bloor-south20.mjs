// Local, back-face-aware checks for both façades and the stepped entrance.
// This test builds two lots separately. No survey cache or browser is required.
import assert from 'node:assert/strict';
import {scene} from '../src/engine/geometry/context.js';
import {lighting} from '../tools/light-field.js';
import {gridWords,tile,samples,bottom,height} from '../src/engine/geometry/light-grid.js';
import {junctions,armX} from '../src/simulation/campus/bloor-road.js';
import {south} from '../src/world/campus/buildings/bloor-annex/fronts.js';
import {buildLot} from '../src/world/campus/buildings/bloor-annex/masonry.js';

const lot=south.find(row=>row[0]===565);
const [,l,r,y]=lot;
assert.deepEqual(lot[10].map(shop=>shop.name),['VAPE WORLD','565','FANCY BURGER']);
assert.equal(lot[6],2);
scene.currentCity={lights:[]};
buildLot(lot,-1);
const mesh=scene.v;
const rows=[];
for(let i=0;i<mesh.length;i+=3){
  const a=mesh[i],b=mesh[i+1],c=mesh[i+2];
  for(const v of [a,b,c]){
    const p=v.p,n=v.n;
    assert(Number.isFinite(p.x+p.y+p.z+n.x+n.y+n.z),'invalid vertex at '+i);
  }
  rows.push([a.p.clone(),b.p.clone(),c.p.clone(),a.gloss]);
}
let checks=2;
function pane(bathurst,u,z,expected){
  let front=Infinity,opaque=Infinity;
  // Project to the wall's (right, up) axes and find the interpolated
  // depth of each triangle covering the test point.
  const target=bathurst?u-y:u-r+.006;
  for(const [a,b,c,material] of rows){
    const x0=bathurst?-a.y:-a.x,x1=bathurst?-b.y:-b.x,x2=bathurst?-c.y:-c.x;
    if(target<Math.min(x0,x1,x2)||target>Math.max(x0,x1,x2))continue;
    const det=(x1-x0)*(c.z-a.z)-(x2-x0)*(b.z-a.z);
    if(det<1e-8)continue;
    const s=((target-x0)*(c.z-a.z)-(z-a.z)*(x2-x0))/det;
    const t=((x1-x0)*(z-a.z)-(target-x0)*(b.z-a.z))/det;
    if(s<0||t<0||s+t>1)continue;
    const depth=bathurst?a.x+s*(b.x-a.x)+t*(c.x-a.x)-l-.006:y-a.y-s*(b.y-a.y)-t*(c.y-a.y);
    if(material<0)front=Math.min(front,depth);
    else opaque=Math.min(opaque,depth);
  }
  const at=(bathurst?'Bathurst':'Bloor')+' u='+u+' z='+z+' glass='+front+' opaque='+opaque;
  assert(Math.abs(front-expected)<.006,at);
  assert(opaque-front>.067,at);
  checks+=2;
}
for(const [u,depth] of [[1.216,1.813],[3.38,1.27],[7.038,.907],[10.043,.122],[12.495,.3],[13.185,.3]])
  pane(false,u,1.471,depth);
for(const u of [2.507,6.865,10.373,13.51])pane(false,u,5.691,u<5?1.266:.146);
for(const u of [1.745,4.624,7.725,11.225,12.131,13.057])pane(true,u,5.695,.146);
for(const u of [1.212,4.683,8.231])pane(true,u,1.743,.122);
for(const u of [15.973,18.561,21.922,24.463,27.399,29.909]){
  pane(true,u,5.24,.146);
  pane(true,u,7.728,.146);
}
pane(true,16.247,1.351,.131);
pane(true,18.534,1.571,.876);
console.log('565 Bloor / 795–791 Bathurst',checks,'checks,',mesh.length,'finite vertices');

// Exercise the actual occlusion baker on 565 alone, excluding district lamps.
// Values are irradiance probes, not screenshots, pixel luminance or lux.
const meta={lights:scene.currentCity.lights.map(({bulb,radius,power,color,kind})=>
  [bulb.x,bulb.y,bulb.z,radius,power,color,kind])};
assert(meta.lights.every(p=>p[6]!==3),'unexpected daytime spot at 565');
const atlas=lighting({core:{raw:mesh}},meta,'565');
const [gx,gy,w,h,side,,columns]=new Int32Array(atlas.buffer,atlas.byteOffset,gridWords);
const field=atlas.subarray(4*(gridWords+w*h));
function energy(x,y,z){
  const i=Math.floor(x/tile),j=Math.floor(y/tile);
  const slot=4*(gridWords+i-gx+(j-gy)*w);
  const page=atlas[slot]+columns*atlas[slot+1];
  const u=(page%columns)*samples+x-i*tile;
  const v=Math.floor(page/columns)*samples+y-j*tile;
  const k=Math.round((z-bottom)/height);
  const at=4*(u+side*(v+side*k));
  const [red,green,blue]=field.subarray(at,at+3);
  return (.3*red**2+.59*green**2+.11*blue**2)/116**2;
}
const probes=[
  [-473,619,2.98,'Vape fascia'],[-473,619,1.74,'Vape display'],
  [-477,620,1.74,'common door'],[-478,620,2.98,'Bloor wall light'],
  [-483,620,1.74,'diner door'],[-484,620,2.98,'corner'],
  [-486,619,2.98,'Bathurst menu'],[-486,614,2.98,'middle bay'],
  [-486,609,2.98,'24 HRS disc'],[-480,617,1.74,'counter'],[-484,611,1.74,'dining room']
];
for(const [x,y,z,label] of probes){
  const value=energy(x,y,z);
  assert(value>.24&&value<2.45,label+' light probe out of range '+value);
}
assert(energy(-480,620,6.7)<.085,'wall lights reached the upper office');
console.log('565 local light field',probes.length,'ground-level probes plus office limit');

// The side tables must remain inside their own footprint. Probe the
// through footway east of the hydrant and the Bloor approach to 539.
const pub=south.find(row=>row[0]===539);
const junction=junctions.find(j=>j.south==='Lippincott St');
const first=mesh.length,blocks=scene.obstacles.length;
buildLot(pub,-1);
const patio=scene.obstacles.slice(blocks).find(o=>o.right>pub[2]+1);
assert(patio,'missing patio collision');
const within=(x,y,offset)=>x>=patio.left-offset&&x<=patio.right+offset&&y>=patio.bottom-offset&&y<=patio.top+offset;
assert(patio.top<pub[3]-.48,'north railing moved into Bloor');
let exterior=0,walk=0,min=Infinity;
for(let i=first;i<mesh.length;i++){
  const {p,n}=mesh[i];
  assert(Number.isFinite(p.x+p.y+p.z+n.x+n.y+n.z),'invalid 539 vertex '+i);
  if(p.x>pub[2]+.416&&p.z<2.32){
    assert(within(p.x,p.y,.001),'patio extends beyond collider');
    exterior++;
  }
}
assert(exterior>250,'no patio furniture');
for(let y=patio.bottom-.5;y<=patio.top+1;y+=.2){
  const curb=armX(junction,-1,y)-junction.r;
  min=Math.min(min,curb-patio.right);
  assert(!within(curb-1.61,y,.35),'Lippincott footway obstructed');
  walk++;
}
for(let x=-411.6;x<=-396.6;x+=.2){
  assert(!within(x,pub[3]+.86,.35),'Bloor frontage obstructed');
  walk++;
}
assert(min>3.9);
console.log('539 Bloor',mesh.length-first,'finite vertices,',walk,'patio clearances,',min.toFixed(3),'m rail to kerb');
