// Verify the linked Campus packet, including physical colliders, analytical
// districts, the 1/6 m terrain bands and actual player movement.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { controller } from '../tools/roads/footing.js';
import { addRanges, campusTriangles } from '../tools/campus-triangles.js';
import { inside } from '../src/simulation/campus/axis.js';
import { entries, policeParking } from '../src/world/campus/streets/surveyed-entries.js';
import { engineApron } from '../src/simulation/campus/fire-apron.js';
import { eastLeg } from '../src/simulation/campus/sussex-mews.js';
import { parcels } from '../src/world/campus/spadina-north/plan.js';

const base = process.argv[2] || '.';
const read = key => fs.readFileSync(base+'/'+key,'utf8');
const { sim, load } = await controller(base,read);
const { blocked } = await load('campus/scene');
const { surface } = await load('campus/grade');
const { Spawn } = await load('campus/coordinates');
const { plaza, plazaTop, approach } = await load('campus/park-west');
const floor = (x,y) => surface(x,y,0.17);
const solid = (x,y) => blocked(x,y,sim.sim.boxes,floor(x,y));

// A world-space planter emitted inside a local façade rotation can travel
// over a kilometre. Include the yards in the check, allowing one 32 m tile.
const groups = JSON.parse(read('.cache/Campus-groups.json'));
const plans = new Map(groups.map(g => [g.name,g]));
for (const [id,,label,ring] of parcels) {
  const group = plans.get('Annex / '+label+' · '+id);
  assert(group,'Missing Annex group '+id);
  const [l,b,,r,t] = group.bounds, xs = ring.map(p=>p[0]), ys = ring.map(p=>p[1]);
  const over = Math.max(Math.min(...xs)-l,Math.min(...ys)-b,r-Math.max(...xs),t-Math.max(...ys));
  assert(over<=32,group.name+' exceeds its parcel by '+over+' m at '+[l,b,r,t]);
}

const walls = [
  ['Park Hyatt transverse masonry',917.3074,709.9624],
  ['Park Hyatt retail rear',919.16,707],
  ['Gardiner planter',969.439,527.96],
  ['Eight Wellesley pier',1525.732,20.4165],
  ['Eight Wellesley oriel',1496.79,20.055],
  ['Irwin 08160994',1457.1,233.02],
  ['Paul Hahn west lower',1505.349,1466.263],
  ['Paul Hahn west upper',1506.062,1532.38],
  ['Paul Hahn west sash',1506.092,1523.904],
  ['Roxborough return',1505.117,1535.979],
  ['Paul Hahn east',1508.015,1481.751],
  ['Ramsden west',1505.704,1436.731],
  ['Ramsden east',1508.345,1423.517],
  ['Shaftesbury railing',1702.405,2041.548],
  ['Church corner',1622.44,883.78],
  ['Macpherson 08180825',1497.02,1648.4],
];
for (const [name,x,y] of walls) assert(solid(x,y),'Walk-through at '+name+' '+[x,y]);

let probes = 0;
for (let x=969.418;x<plaza.turnX;x+=0.002)
  for (let y=525.88;y<530.1;y+=0.04) {
    assert(solid(x,y),'Low retaining-wall slit at '+[x,y]);
    probes++;
  }
for (let i=0;i<=28;i++) for (let j=0;j<=16;j++) {
  const u=i/28, v=j/16;
  const x=plaza.turnX+u*(plaza.rampEnd-plaza.turnX);
  const y=plaza.turnStart+v*(plaza.turnEnd-plaza.turnStart);
  const dz=(plazaTop-approach)*(plaza.rampEnd-plaza.turnX)/(plaza.rampEnd-plaza.rampStart);
  const expected=plazaTop-dz*(1-Math.max(u,v));
  assert(Math.abs(floor(x,y)-expected)<0.001,'Ramp mismatch '+[x,y,floor(x,y),expected]);
  probes++;
}

// Police War Horse Lane lies in the visible margin outside the walking
// grid. Check actual static triangles and site boxes there. Keep the
// movement test below on the playable Markham side of the parking court.
// A player can cross a gap between a retaining wall and a panel on a
// coarse raster. Check the actual owner at the former daylight slits too.
const northernGround=new Map([
  ['Prince Arthur Avenue / Huron, St George and Bedford',[
    [608.0834,712.2485,.147],[675.8947,708.0186,.149],[679.788,714.979,.149],
    [675.8949,714.9493,.149],[655.4709,733.2088,.173],[671.375,738.2408,.178],
    [869.9496,762.2682,.171],[873.1611,762.1644,.112],[873.17,762.51,.112],
  ]],
  ['Paul Martel Park / Madison Avenue',[
    [209.5795,712.8582,.153],[210.4078,722.7454,.182055],[212.1937,721.0897,.183565],
  ]],
  ['Campus walks / banks and raised courts',[
    [542.6745,-8.2464,.147],[554.5936,5.3973,.130],[549.0605,-15.1072,.147],
    [542.7657,89.8402,.141],
  ]],
  ['Queen’s Park Crescent East / Frost forecourt and Grosvenor',[
    [1072.9523,-303.0816,.149],[1075.3157,-303.0705,.149],
    [1036.7648,-334.0893,.157],[1071.9292,-300.2493,.149],
  ]],
]);
const seenNorth=new Set();
const selected=new Map();
for(const g of groups){
  if(northernGround.has(g.name))addRanges(selected,g,g.name);
  if(g.name==='横街 · CUMBERLAND ST')addRanges(selected,g,'cumberland');
  if(g.name==='Bloor / Markham / north parking')addRanges(selected,g,'court');
  if(g.name==='Annex / rear access and service yards')addRanges(selected,g,'garage');
  if(g.name.startsWith('Annex / Brunswick Ave at Wells road & walk'))addRanges(selected,g,'wells');
}
const corridor=(l,b,r,t)=>l< -644.84&&r> -648.5&&b<797.1&&t>680.38;
for(const {left,bottom,right,top} of sim.sim.boxes.slice(0,sim.sim.fixed)){
  assert(!corridor(left,bottom,right,top),'EOR 42681 obstacle '+[left,bottom,right,top]);
}
const inPlan=(polys,x,y)=>polys.some(([ring,...holes])=>
  inside(x,y,ring,0)&&!holes.some(h=>inside(x,y,h,0)));
for(let y=680.4;y<=799.35;y+=.347)for(const x of [-648.46,-646.6,-644.92]){
  assert(inPlan(entries.lanes,x,y)&&!inPlan(policeParking,x,y),'Police War Horse / London '+[x,y]);
  probes++;
}
const catalogue=JSON.parse(read('.cache/Campus.json'));
// Surveyed interior of EOR 5613, excluding both approach flares.
// Require the final packet as well as the controller's height. A world
// backing mesh alone can still allow movement through an unrendered link.
const cumberland=[];
for(const x of [1035.334,1047.2551,1059.97,1060.04,1094.52,1123.24,1161.34,1209.31,1232.048,1233.92]){
  for(const y of [728.5309,728.912,730.31])cumberland.push({x,y,count:0});
}
let court=0,wall=0,seam=0;
for(const {p,indices,runs} of campusTriangles(read,catalogue,selected)){
  for(const [role,a,b] of runs)for(let i=a;i<b;i+=3){
    const u=indices[i]*3,v=indices[i+1]*3,w=indices[i+2]*3;
    const l=Math.min(p[u],p[v],p[w]),r=Math.max(p[u],p[v],p[w]);
    const south=Math.min(p[u+1],p[v+1],p[w+1]),north=Math.max(p[u+1],p[v+1],p[w+1]);
    const low=Math.min(p[u+2],p[v+2],p[w+2]),high=Math.max(p[u+2],p[v+2],p[w+2]);
    if(role==='cumberland'&&r>1035.32&&north>728.5&&south<730.32){
      const dx=p[v]-p[u],dy=p[v+1]-p[u+1],ex=p[w]-p[u],ey=p[w+1]-p[u+1];
      const det=dx*ey-dy*ex;
      if(det>1e-7)for(const a of cumberland){
        if(a.x<l||a.x>r||a.y<south||a.y>north)continue;
        const x=a.x-p[u],y=a.y-p[u+1];
        const t=(x*ey-y*ex)/det,k=(y*dx-x*dy)/det;
        if(t<0||k<0||t+k>1)continue;
        const z=p[u+2]+t*(p[v+2]-p[u+2])+k*(p[w+2]-p[u+2]);
        if(Math.abs(z-floor(a.x,a.y))<.0005)a.count++;
      }
    }
    if(northernGround.has(role)&&low<.23&&high>.11&&high<.48){
      const dx=p[v]-p[u],dy=p[v+1]-p[u+1],ex=p[w]-p[u],ey=p[w+1]-p[u+1];
      const det=dx*ey-dy*ex;
      if(det>1e-8)for(const point of northernGround.get(role)){
        const [X,Y,h]=point;
        if(X<l||X>r||Y<south||Y>north)continue;
        const x=X-p[u],y=Y-p[u+1];
        const t=(x*ey-y*ex)/det,k=(y*dx-x*dy)/det;
        if(t<0||k<0||t+k>1)continue;
        const z=p[u+2]+t*(p[v+2]-p[u+2])+k*(p[w+2]-p[u+2]);
        if(Math.abs(z-h)<.0005)seenNorth.add(point);
      }
    }
    if(role==='court'){
      if(high>.131&&low<3.2)
        assert(!corridor(l,south,r,north),'Parking in EOR 42681 '+[l,south,r,north,low,high]);
      court++;
    }
    if(role==='garage'&&l< -197.6&&r> -191.95&&south>1253.3&&north<1253.62&&low<.01&&high>.12)wall++;
    if(role==='wells'&&l< -178.81&&r> -178.81&&south===1147&&high<.01)seam++;
  }
}
for(const {x,y,count} of cumberland){
  assert(count===1&&!solid(x,y),'Cumberland deck ownership at '+[x,y,count]);
  probes++;
}
for(const [role,points]of northernGround)for(const point of points){
  const [x,y,z]=point;
  assert(seenNorth.has(point)&&!solid(x,y),role+' lacks a supported way at '+point);
  assert(Math.abs(floor(x,y)-z)<.024,'Height at '+[role,x,y,z,floor(x,y)]);
  probes++;
}
for(let y=-17.66;y< -15.04;y+=.04)for(const x of [549.028,549.06,549.083]){
  assert(Math.abs(floor(x,y)-.147)<.003,'Prichard first tread extends to '+[x,y]);
  probes++;
}
assert(court&&wall&&seam,'Missing parking, EOR 24456 end face or EOR 7489 seam '+[court,wall,seam]);

// Compare the complete fire apron with the installed surface solver.
// Ignore vertical fascias but include the sloping road and both wings.
engineApron((a,b,c,d)=>{
  for(const [p,q,r] of [[a,b,c],[a,c,d]]){
    const area=(q[0]-p[0])*(r[1]-p[1])-(r[0]-p[0])*(q[1]-p[1]);
    if(Math.abs(area)<1e-7)continue;
    assert(area>0,'Fire apron is back-facing '+p);
    for(const [u,t] of [[.12,.18],[.74,.18],[.15,.76]]){
      const [x,y,z]=p.map((h,k)=>h+(q[k]-h)*u+(r[k]-h)*t);
      assert(Math.abs(floor(x,y)-z)<.0005,'Engine apron height at '+[x,y,z,floor(x,y)]);
      probes++;
    }
  }
});
// Two points in the former grass notch and an interior point on every
// normal of the surveyed east leg. Sampling stops short of Harbord.
for(const [x,y] of [[90.887,254.31],[91.397,253.992],...eastLeg.slice(1).map(([y,l,r])=>[(l+r)/2,y])]){
  assert(Math.abs(floor(x,y)-.118)<.019,'Sussex Mews missing surface at '+[x,y,floor(x,y)]);
  probes++;
}

const paths = [
  ['Cumberland lane',1031,729.138,1242,728.61],
  ['Cumberland south walk',1031,724.87,1226.1,724.34],
  ['Cumberland north walk',1031,733.442,1226.1,733.131],
  // Mature elm at y=233.57. Verify both sides of the tree grate, including
  // the full width of each clearance band, without entering the curb.
  ['Spadina elm west',162.68,230,162.68,235.08],
  ['Spadina elm east',165.1,230,165.1,235.08],
  ['Grosvenor at 314',1490.103,-207.61,1510.51,-207.61],
  ['Apparatus west',1496.77,-207.53,1496.89,-197.12],
  ['Apparatus east',1501.82,-207.53,1501.94,-197.12],
  ['Fire station sidewalk',1493.61,-202.415,1508.34,-202.415],
  ['Sussex east return',92.81,253.481,92.803,212.42],
  ['Eleanor Ross',-639,681.16,-598.26,681.37],
  ['Markham',-598.26,681.37,-598.26,697.016],
  ['Markham lot',-598.26,697.016,-639,697.016],
  ['Ramsden',1507.11,1420.40,1507.11,1443.60],
  ['Paul Hahn S',1506.58,1462.85,1506.58,1487.51],
  ['Paul Hahn N',1506.95,1520.24,1506.95,1536.95],
  ['Sam Tile by Roxborough',1505.60,1568.04,1505.60,1588.04],
  ['Sam Tile by Macpherson',1505.40,1632.02,1505.40,1645.51],
  ['Shaftesbury Place',1701.15,2042.12,1709.15,2042.12],
  ['Shaftesbury entrance',1706.40,2040.52,1706.40,2042.19],
  ['Roxborough entrance',1501.12,1567.56,1501.12,1559.95],
  ['Macpherson steps',1496.81,1644.01,1496.81,1645.56],
  ['Macpherson tree bypass',1496.81,1645.56,1495.81,1647.83],
  ['Macpherson walk',1495.81,1647.83,1495.81,1651.50],
  ['Church',1623.12,879.10,1623.12,884.74],
  ['Bistro Lane',1526.517,19.57,1526.517,30.10],
  ['Hyatt colonnade',924.13,673.98,924.13,750.83],
  ['Gardiner ramp turn',970.245,524.83,970.245,533.45],
  ['Gardiner access',954.17,524.84,970.80,524.84],
];
let walks = 0;
for (const [name,x,y,a,b] of paths) {
  const len=Math.hypot(a-x,b-y), u=(a-x)/len, v=(b-y)/len;
  for (let d=0;d<=len;d+=0.05) {
    const X=x+d*u,Y=y+d*v;
    assert(!solid(X,Y),'Blocked '+name+' at '+[X,Y]);
    probes++;
  }
  for (const sign of [-1,1]) for (const dt of [1/60,1/30,0.1]) {
    const X=sign>0?x:a,Y=sign>0?y:b;
    const spawn=new Spawn(X,Y,Math.atan2(sign*v,sign*u)*180/Math.PI,0);
    sim.player.jump(Object.assign(spawn,{floor:floor(X,Y)}));
    let distance=0;
    for (let step=0;step<Math.ceil(len/(dt*1.68))+32 && distance<len-0.015;step++) {
      sim.step(dt,1,true);
      const p=sim.player.p;
      distance=sign*((p.x-X)*u+(p.y-Y)*v);
    }
    assert(distance>=len-0.015,'Stalled '+name+' at '+[sim.player.p.x,sim.player.p.y,dt]);
    walks++;
  }
}
assert(solid(163.81,233.57)&&solid(163.55,233.57),'Elm no longer blocks its trunk on Spadina');
for (let y=230;y<=235.08;y+=.05)for(const centre of [162.68,165.1]){
  for(let dx=-.30;dx<=.301;dx+=.05){
    const x=centre+dx;
    assert(!solid(x,y)&&Math.abs(floor(x,y)-.205)<=.009,'Spadina sidewalk clearance '+[x,y]);
    probes++;
  }
}
// Through trips, with no respawn at the bend around the utility pole
// and trees. A row of individually clear endpoints can still be severed.
const through=[
  // Keep the measured gap between the transverse wall and end gate.
  ['Bedford parking aisle',[[665.05,714.84],[672.22,714.4],[696,714.4],[713,714.49],
    [731.42,715.38],[756.52,720.02],[783,717.5],[826,715.43],[859,715.18],
    [866.84,713.06],[870.7,713.06],[871.99,716.51],[875.1,721.8],[875.36,757.76],
    [875.22,765.86],[875.22,769.72]]],
  ['Martel north path',[[211.114,689.66],[211.12,711],[211.224,722.11],[211.34,729.31]]],
  ['St George court',[[594.71,755.4],[594.71,728],[598.12,725.32],
    [605.7,723.51],[607,712.1],[606.21,701.3]]],
  ['Spadina east side',[[164.66,209.21],[164.66,221.4],[163.55,224.67],
    [162.68,230],[162.68,235.08],[163.55,236.45],[163.55,240.6],
    [162.78,243.1],[162.78,373.94],[164.31,374.68],[164.31,379.7]]],
  ['Spadina west side',[[129.19,210.17],[129.19,222.92],[129.42,225.88],[129.42,379.8]]],
  ['Sussex south crossing',[[128.96,381.45],[164.49,381.45]]],
  ['Sussex north crossing',[[129.6,393.32],[164.5,393.32]]],
];
for(const [name,coords] of through){
  for(const sign of [-1,1])for(const dt of [1/60,1/30,.05,.1]){
    const path=sign===1?coords:coords.slice().reverse();
    const [x,y]=path[0];
    sim.player.jump(Object.assign(new Spawn(x,y,0,0),{floor:floor(x,y)}));
    for(const [a,b] of path.slice(1)){
      const gap=()=>Math.hypot(a-sim.player.p.x,b-sim.player.p.y);
      const limit=Math.ceil(gap()/(1.68*dt))+32;
      for(let step=0;step<limit&&gap()>.012;step++){
        const {x:u,y:v,floor:h}=sim.player.p;
        sim.player.p.yaw=Math.atan2(b-v,a-u)*180/Math.PI;
        sim.step(Math.min(dt,gap()/1.9),1,true);
        assert(Math.abs(sim.player.p.floor-h)<.063,name+' step at '+[u,v,h,sim.player.p.floor]);
      }
      assert(gap()<=.012,'Stalled '+name+' at '+[sim.player.p.x,sim.player.p.y,dt]);
    }
    walks++;
  }
}
console.log('Northern street access', {parcels:parcels.length, walls:walls.length, probes, walks});

// A doorway override can bypass an otherwise valid collider. Verify the
// installed game packets and the body solver, including two narrow trees.
const {onTrunk}=await load('campus/trail-grade');
for(const [x,y] of [[227.15,289.36],[257.14529,288.99579],[165.61287,285.777],
     [165.85432,218.48418],[174.49997,217.5495],[164.03951,362.01569]]){
  assert(onTrunk(x,y)&&solid(x,y),'passage overrides trunk at '+[x,y]);
}
for(const [x,y] of [[810.031283,160.100113],[656.282987,-198.922666],
     [1640.37,530.82],[1469.86,-102.81],[-30.69,1685.271]]){
  assert(solid(x,y),'leaning trunk missed '+[x,y]);
}
