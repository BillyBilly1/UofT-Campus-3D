// The older playable boundary stopped before some of these steps.
// Run in a combined staging tree with the baked Campus colliders.
import assert from 'node:assert/strict';
import {load} from '../access-audit.mjs';
import {blocked} from '../../src/simulation/campus/scene.js';
import {facades} from '../../src/simulation/campus/wall-sections.js';
import {bodyRadius} from '../../src/simulation/barriers.js';
import {civicFlights,porticoHeight,porticoRail} from '../../src/simulation/campus/downtown/porticos.js';
import {fabric,streetSurface} from '../../src/simulation/campus/downtown/surfaces.js';
const {height,sim}=load('Campus');
const solid=(x,y,h)=>blocked(x,y,sim.sim.boxes,h);
let stops=0,open=0,pairs=0;
const bad=new Map();
function fault(i,what,...args){
  if(!bad.has(i+what))bad.set(i+what,args);
}
for(const [i,[dir,face,c,width,landing,top,n,run]] of civicFlights.entries()){
  const at=(d,u)=>dir?[face+dir*d,c+u]:[c+u,face-d];
  const end=landing+n*run;
  for(let j=0;j<n;j++){
    const d=landing+(j+.5)*run,p=at(d,0);
    assert(Math.abs(porticoHeight(...p)-(top-(top-.19)*j/n))<1e-6,'Source flight '+i);
  }
  for(const s of [-1,1]){
    for(let j=0;j<=250;j++){
      const p=at(landing+n*run*j/250,s*(width*.5-.16));
      assert(porticoRail(...p)&&solid(...p,porticoHeight(...p)??.19),'Handrail '+[i,...p]);
      stops++;
    }
  }
  const offsets=i===4?[-3.5,0,3.5]:[0];
  for(const offset of offsets)for(const side of [-.164,0,.164])for(const direction of [1,-1]){
    let h;
    const lo=i===4?.42:Math.max(.29,landing+.03);
    const hi=end+.313;
    for(let k=0;k<=560;k++){
      const t=direction>0?k:560-k;
      const d=lo+(hi-lo)*t/560,p=at(d,offset+side);
      const z=height(...p,h);
      if(solid(...p,h??z))fault(i,'stop',...p,h,z,offset,side);
      if(h!==undefined&&Math.abs(h-z)>.221)fault(i,'step',...p,h,z);
      if(d>=landing&&d<end+.02099){
        const j=Math.max(0,Math.floor((d-landing-.021)/run));
        if(Math.abs(top-(top-.19)*j/n-z)>.002)fault(i,'grade',...p,h,z,j);
      }
      h=z;
      open++;
    }
    pairs++;
  }
}
// TR23. Accepted feet do not imply head clearance. Check both the previous
// street-level input and the new support under the centre of the body.
const mixedLandings=[
  [935.408997,-1337.687429,0.139,0.7796,1],
  [935.408997,-1338.205615,0.139,0.7796,1],
  [935.408997,-1334.865688,0.139,0.7796,1],
  [936.140015,-1198.822633,0.215,1.36,0],
  [935.820007,-1198.822388,0.215,1.36,0],
  [936.140015,-1200.088377,0.215,1.36,0],
  [935.820007,-1200.080643,0.215,1.36,0],
  [936.140015,-1201.005845,0.215,1.36,0],
  [935.820007,-1201.000013,0.215,1.36,0],
  [936.140015,-1200.999984,0.215,1.36,0],
  [936.140015,-1201.45581,0.215,1.36,0],
  [935.820007,-1201.443152,0.215,1.36,0],
  [935.789978,-1201.441964,0.215,1.36,0],
  [936.140015,-1202.36744,0.215,1.36,0],
  [935.820007,-1202.36583,0.215,1.36,0],
  [935.789978,-1202.365691,0.215,1.36,0],
  [936.140015,-1202.823287,0.215,1.36,0],
  [935.820007,-1202.822543,0.215,1.36,0],
  [935.789978,-1202.822473,0.215,1.36,0],
  [936.140015,-1205.102274,0.215,1.36,0],
  [935.820007,-1205.095827,0.215,1.36,0],
  [936.140015,-1206.013925,0.215,1.36,0],
  [935.820007,-1206.004126,0.215,1.36,0],
  [936.140015,-1206.925703,0.215,1.36,0],
  [935.820007,-1206.912547,0.215,1.36,0],
  [935.789978,-1206.911324,0.215,1.36,0],
  [936.140015,-1207.381515,0.215,1.36,0],
  [935.820007,-1207.379282,0.215,1.36,0],
  [935.789978,-1207.379073,0.215,1.36,0],
  [936.140015,-1208.293098,0.215,1.36,0],
  [935.820007,-1208.292604,0.215,1.36,0],
  [935.789978,-1208.292569,0.215,1.36,0],
  [936.140015,-1208.748898,0.215,1.36,0],
  [935.820007,-1208.744296,0.215,1.36,0],
  [936.140015,-1209.660538,0.215,1.36,0],
  [935.820007,-1209.6526,0.215,1.36,0],
  [936.140015,-1210.116368,0.215,1.36,0],
  [935.820007,-1210.109298,0.215,1.36,0],
  [935.820007,-1200.99403,0.215,1.36,0],
  [921.887842,-674.134688,0.139,0.683,1],
  [921.885281,-673.929165,0.139,0.683,1],
  [921.775842,-665.161671,0.139,0.683,1],
  [921.688354,-661.232068,0.139,0.683,1],
  [922.021766,-661.167447,0.139,0.683,1],
  [921.866905,-658.871033,0.139,0.683,1],
  [921.63501,-652.309319,0.139,0.683,1],
  [922.478238,-651.84591,0.139,0.683,1],
  [922.431165,-650.322319,0.139,0.683,1],
  [921.728062,-649.950223,0.139,0.683,1],
  [921.439844,-638.242683,0.139,0.683,1],
  [923.139509,-563.070062,0.139,0.905,1],
  [923.130646,-557.388262,0.139,0.905,1],
  [923.130755,-557.459591,0.139,0.905,1],
];
let curbContacts=0;
for(const [x,y,from,z,blocked] of mixedLandings){
  const h=height(x,y,from);
  assert(Math.abs(z-h)<.001,'Tread '+[x,y,z,h]);
  // At 360 University the plinth is a vertical wall at 934.60 + 1.22.
  // Its .60 and 1.23 m sections stop a body at street height. Neither
  // section intersects someone standing on the 1.36 m landing.
  if(y> -1211 && y< -1198){
    const low=Math.abs(x-935.82)<bodyRadius;
    assert.equal(facades.hit(x,y,from),low,'Consulate plinth '+[x,y,from]);
    assert.equal(!!solid(x,y,from),low,'Low crossing '+[x,y,from]);
    assert.equal(facades.hit(x,y,h),false);
    assert.equal(!!solid(x,y,undefined),false,'Guide on upper step '+[x,y]);
    if(low)curbContacts++;
  }else assert.equal(+!!solid(x,y,from),blocked,'Lower contact '+[x,y,from]);
  assert.equal(+!!solid(x,y,h),blocked,'Pillar or clear step '+[x,y,h]);
}
assert.equal(curbContacts,21);
if(!process.argv.includes('--before')){
  for(let j=0;j<750;j++){
    const y=-1236.35+j*20.7/750;
    for(const x of [1010.051,1012.577,1014.929,1016.53]){
      assert.equal(fabric(x,y),'courtSlope','Court '+[x,y]);
      assert(Math.abs(streetSurface(x,y)-(.217-.027*(x-1010.04)/6.51))<.0001);
    }
  }
  for(const y of [-1235.46,-1216.83])assert.equal(fabric(1008.1,y),'lawn','Retain tree well '+y);
}
console.log(JSON.stringify({stops,open,pairs,failures:Object.fromEntries(bad)}));
assert.equal(bad.size,0);
