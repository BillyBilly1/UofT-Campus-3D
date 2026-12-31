// Use the triangles that the renderer receives, including the new
// lane-mouth ink. An inlaid colour owns its portion of the asphalt.
import assert from 'node:assert/strict';
import {scene, M} from '../src/engine/geometry/context.js';
import {baySurvey} from '../src/simulation/campus/bay-survey.js';
import {bayJunction,bayLevel,bayJunctionZ} from '../src/simulation/campus/bay-junctions.js';
import {bayJunctions} from '../src/world/campus/streets/bay-junctions.js';
import {armFrame} from '../src/world/campus/streets/yonge/ownership.js';
import {intersections,armContains} from '../src/simulation/campus/yonge-profile.js';
import {waltonCourt} from '../src/world/campus/streets/yonge/walton.js';
import {inWalton,waltonBed} from '../src/simulation/campus/walton.js';
import {waltonGrade} from '../src/world/campus/streets/yonge/dundas.js';
import {yongeBlocked,yongeSurface} from '../src/simulation/campus/yonge.js';
import {roadFace,clipToTriangle} from '../tools/roads/contacts.js';
import {paving,edges} from '../src/world/campus/buildings/yonge-returns/surface-plan.js';
const point=p=>[p.x,p.y,p.z].map(Math.fround);
const area=p=>Math.abs(p.reduce((s,[x,y],i)=>{
  const [u,t]=p[(i+1)%p.length];return s+x*t-y*u;
},0))/2;
const count={};
const stone=new M(0xb2afa4,.0214),stripe=new M(0xe5e1d5,.0214);
const sum=faces=>faces.reduce((s,f)=>s+f.area,0);
function collect(start) {
  const list=[];
  for(let i=start;i<scene.v.length;i+=3) {
    const v=scene.v[i];
    const a=point(v.p),b=point(scene.v[i+1].p),c=point(scene.v[i+2].p);
    const face=roadFace(i,Math.round(v.gloss*1e4),v.rgb&0xffffff,a,b,c);
    if(face)list.push(face);
  }
  return list;
}
function overlaps(faces) {
  let total=0;
  const sorted=faces.toSorted((a,b)=>a.l-b.l);
  for(let i=0;i<sorted.length;i++) {
    const a=sorted[i];
    for(let j=i+1;j<sorted.length&&sorted[j].l<a.r;j++){
      const b=sorted[j];
      if(a.d>=b.t||a.t<=b.d)continue;
      total+=area(clipToTriangle(a.p,b.p)??[]);
    }
  }
  return total;
}
const a=scene.v.length;
bayJunctions(stone,new M(0x606164,.0222),stripe);
const all=collect(a);
const bed=all.filter(f=>[0x464649,0xe5e1d5,0xe0b260].includes(f.col));
const ink=bed.filter(f=>f.col===0xe5e1d5);
count.asphalt=sum(bed);count.inlaid=sum(ink);count.double=overlaps(all);
assert(Math.abs(count.asphalt-baySurvey.squareMetres)<.06,'Bay coverage '+JSON.stringify(count));
assert(count.double<.0005&&count.inlaid>125,'Bay finishes '+JSON.stringify(count));
for(const f of bed)for(const [x,y,z] of f.p){
  assert(Math.abs(z-bayLevel('road',x,y))<.00002,'Bay grade '+[x,y,z]);
}
for(const [x,y] of baySurvey.signals) {
  assert.equal(bayJunction(x,y),'walk');
  for(let i=0;i<48;i++){
    const t=i*Math.PI/24;
    assert.equal(bayJunction(x+.36*Math.sin(t),y+.36*Math.cos(t)),'walk');
  }
}
for(const [x,y,z] of [[1288.4201,-214,.142],[1299.6401,-315,.126],
    [1367.9999,-212,.201],[1367.9999,-318,.201],[1346,-265,.134],
    [1339,-382.609,.134],[1347,-160.001,.134]]) {
  assert(Math.abs(bayJunctionZ(x,y)-z)<.000002,'Bay seam '+[x,y]);
}
for(const [name,ends] of [['Grosvenor St',baySurvey.mouths[0].slice(1)],
    ['Grenville St',baySurvey.mouths[1].slice(1)],['Breadalbane St',baySurvey.mouths[2].slice(1)],['Wellesley St W',baySurvey.mouths[3].slice(1)],
    ['St Mary St',baySurvey.mouths[4].slice(1)],['Charles St W',baySurvey.mouths[5].slice(1)],
    ['Walton St',[1542,-719.8886,-711.9149]]]) {
  const j=intersections.find(o=>o.arms.some(a=>a.name===name)),arm=j.arms.find(a=>a.name===name);
  const {plan,length,taper}=armFrame(j,arm);
  for(let i=0;i<=120;i++){
    const t=i/120,p=plan(length+taper,(t*2-1)*arm.r);
    assert(Math.abs(p.x-ends[0])<.00001&&Math.abs(p.y-(ends[1]*(1-t)+ends[2]*t))<.00001,name);
    assert(armContains(j,arm,p.x,p.y,.00001),name);
  }
}
// A pre-rounding change can invert a long sliver. Check every
// interior sample against the analytic grade and the material owner.
count.sharedGrade=0;
for(const f of all){
  if(f.area<.001)continue;
  const [x,y,z]=[0,1,2].map(i=>(f.p[0][i]+f.p[1][i]+f.p[2][i])/3);
  const h=bayJunctionZ(x,y);
  assert(h!=null&&Math.abs(h-z)<.00002,'Bay controller '+[x,y,z,h]);
  count.sharedGrade++;
}
for(const [x,y]of [[1350.643,-392.569],[1324.39,-388.116],[1325.56,-386.618]])
  for(let i=0;i<48;++i)
    assert.equal(bayJunction(x+.345*Math.cos(i*Math.PI/24),y+.345*Math.sin(i*Math.PI/24)),'walk','Bay pole '+[x,y]);
for(let y=-199.5;y<-141.79;y+=.137){
  assert.equal(bayJunction(1332.19,y),undefined,'stockyard fence '+y);
  assert(['stock','joint'].includes(bayJunction(1334.17,y)),'yard walk '+y);
}
for(let y=-382.1;y<-11.5;y+=.137)if(y< -327.9||y> -304.2&&y< -222.11||y> -195.9&&y< -123.5||y> -94){
  const centre=y< -327?1335.18+.0345*(y+380):y< -222.11?1347.04:1345.1-.0101*(y+112);
  for(const d of [-6.27,-2.28,0,2.28,6.27]){
    assert.equal(bayJunction(centre+d,y),'road','Bay through-carriageway '+[centre+d,y]);
  }
}
const p=scene.v.length;
waltonCourt(waltonGrade(),new M(0x464648,.0213),stone,new M(0x676767,.0214));
const court=collect(p);
count.court=sum(court);
assert(Math.abs(count.court-area(waltonBed))<.004&&overlaps(court)<.002,'Walton area '+count.court);
let probes=0;
for(let x=1523.1;x<1542;x+=.241)for(let y=-726.81;y<-711;y+=.207){
  if(!inWalton(x,y))continue;
  assert(!yongeBlocked(x,y),'Walton blocked '+[x,y]);
  assert(Math.abs(yongeSurface(x,y)-waltonGrade())<.00001,'Walton grade '+[x,y]);
  probes++;
}
count.courtProbes=probes;
function inside(x,y,q){
  let hit=false,a=q.at(-1);
  for(const b of q){
    if((a[1]>y)!==(b[1]>y)&&x<a[0]+(y-a[1])*(b[0]-a[0])/(b[1]-a[1]))hit=!hit;
    a=b;
  }
  return hit;
}
const rows=paving.filter(([k,q])=>q.some(([x,y])=>x>1350&&x<1530&&y> -350&&y<480));
function test(x,y){
  const layers=rows.filter(([k,p])=>inside(x,y,p));
  assert(layers.length===1&&!layers[0][0],'duplicated or missing Bay surface '+[x,y,layers.length]);
}
probes=0;
for(let x=1368.01;x<1519.5;x+=.119)for(const dy of [-4,-2,0,2,4]){
  test(x,-210.689+.0023*(x-1368)+dy);
  test(x,-314.725+.0012*(x-1368)+dy);
  probes+=2;
}
for(let x=1368.01;x<1475.75;x+=.1181)for(const dy of [-3.46,-1.79,0,1.79,3.46]){
  test(x,-108.35+.0022*(x-1368)+dy);
  probes++;
}
// Independently sampled Toronto EOR sections. Check both kerbs and
// five interior tracks even at the cuts used to divide a long road.
const eastLinks=[
  [[1368,0.5119,14.8792],[1371,0.5132,14.9107],[1383,0.9958,15.0368],[1394,2.1189,15.1452],[1400,2.7298,15.1835],[1411,3.0165,15.2537],[1420,3.1612,15.3191],[1430.7,3.258,15.429],[1440,3.3238,15.5204],[1446,3.3723,15.5794],[1452,3.4352,15.6384],[1458,3.498,15.6974],[1458.245,3.5006,15.6998]], // wellesley
  [[1368,151.1353,162.231],[1371,151.1537,162.2539],[1383,151.2724,162.3767],[1394,151.3188,162.4805],[1400,151.2916,162.4171],[1411,150.684,161.8908],[1420,149.6806,160.7895],[1430.7,147.8726,159.078],[1440,145.7539,157.0731],[1446,144.3551,155.6971],[1452,142.9706,154.3204],[1458,141.5922,152.9345],[1463.068784,140.4252,151.7709]], // joseph
  [[1368,290.7172,295.1813],[1371,290.6913,295.1554],[1383,290.5877,295.0519],[1394,290.4927,294.9735],[1400,290.4408,294.9653],[1411,290.3458,294.9505],[1420,290.2656,294.8263],[1430.7,290.1702,294.5765],[1440,290.0873,294.3594],[1446,290.0338,294.2194],[1452,289.9834,294.0793],[1458,289.9588,294.0426],[1471.8,289.9022,294.0363]], // inkerman
  [[1368,362.0172,371.8787],[1371,362.0187,371.8598],[1383,362.0454,371.8621],[1394,361.9893,371.6972],[1400,361.9843,369.9093],[1411,361.9681,369.3346],[1420,361.9368,369.3123],[1430.7,361.8979,369.273],[1440,361.8788,369.2308],[1446,361.8705,369.2256],[1452,361.8685,369.2433],[1458,361.8531,369.2418],[1470.495,361.8376,369.2647]], // st mary
  [[1368,446.2338,457.11],[1396,446.1665,457.11],[1414,446.15,457.11],[1430,446.15,457.11],[1439,446.15,457.0934],[1443,446.8814,457.0052],[1447,447.6129,456.9005],[1450,448.1614,456.8219],[1454,449.071,456.7171],[1458,450.1518,456.6124],[1462.505,450.1559,455.7839]], // charles
];
for(const link of eastLinks)for(let i=1;i<link.length;i++){
  const [a,l,r]=link[i-1],[b,s,t]=link[i];
  const n=Math.ceil((b-a)/.132);
  for(let j=0;j<n;j++){
    const f=(j+.113)/n, x=a+(b-a)*f,lo=l+(s-l)*f,hi=r+(t-r)*f;
    for(const d of [.14,.26,.39,.5,.62,.75,.86]){
      test(x,lo+d*(hi-lo));probes++;
    }
  }
}
for(let y=-314;y<-210;y+=.117)for(const dx of [-1.95,-1,0,1,1.95]){
  test(1400.24-(314+y)*.0083+dx,y);
  probes++;
}
for(const [mark,run] of edges){
  for(let i=1;i<run.length;i++){
    const a=run[i-1],b=run[i];
    if(Math.max(a[0],b[0])<1396||Math.min(a[0],b[0])>1404)continue;
    const n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/.15);
    for(let k=0;k<=n;k++){
      const x=a[0]+(b[0]-a[0])*k/n,y=a[1]+(b[1]-a[1])*k/n;
      if(y>-315&&y<-210)assert(Math.abs(x-(1400.24-(314+y)*.0083))>1.91,'St Vincent kerb/line '+[x,y,mark]);
    }
  }
}
count.roadProbes=probes;
console.log('Bay and Walton',count);

// Verify 800 Bay against the *other* generator that formerly extended
// its rectangular apron, lamps and bicycle stands across the new street.
import {collegeGround} from '../src/world/campus/buildings/quad/park/college-ground.js';
{
  const first=scene.v.length;
  collegeGround();
  const beds=bed.filter(p=>p.l<1337&&p.r>1321&&p.t> -390&&p.d< -318);
  let overlap=0,fixtures=0;
  for(const f of collect(first)){
    if(f.r<1321||f.l>1337||f.t< -390||f.d> -318)continue;
    if(f.lo>.158&&f.hi<.23){
      for(const g of beds){
        if(f.l>=g.r||f.r<=g.l||f.d>=g.t||f.t<=g.d)continue;
        const q=clipToTriangle(f.p,g.p);if(q)overlap+=area(q);
      }
    }
  }
  for(const [y,x] of baySurvey.bank){
    const level=bayJunction(x-.84,y);
    assert.equal(level,'walk','Bay bank street furniture '+[x,y]);
    assert.equal(bayJunction(x+.43,y),'road','Bay gutter '+[x,y]);
    fixtures++;
  }
  assert(fixtures>=30&&overlap<.003,'800 Bay apron crosses the roadway '+overlap);
  console.log('Bay west furniture transects',fixtures,'residual',overlap);
}
