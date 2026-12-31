// Standalone real input checks. No cache or district output is written.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { inputs } from '../tools/source.js';
import { bloorRoofs } from '../tools/bloor.js';
import { scene } from '../src/engine/geometry/context.js';
import { supply } from '../src/engine/geometry/input.js';
import { beginDistrict } from '../src/world/campus/core/district.js';
import { survey } from '../src/world/campus/buildings/context.js';
import { sidneyNorth } from '../src/world/campus/buildings/portico.js';
import { classicCourt, serviceLots } from '../src/world/campus/buildings/quad/west/college-roofs.js';
import { labsForecourt } from '../src/world/campus/buildings/context-lab.js';
import { gluskin, ernescliff, bpNicholYard } from '../src/world/campus/buildings/quad/west/george-campus.js';
import { lambda, kirkland, george162 } from '../src/world/campus/buildings/quad/west/george-houses.js';
import { westSurveyRoof } from '../src/world/campus/buildings/quad/west/mask.js';
import { contextWall, contextRoof, surveyWall } from '../src/world/campus/buildings/quad/west/index.js';
import { henrySouth, henrySouthLots, henrySouthRoof } from '../src/world/campus/buildings/survey/henry-south.js';
import { eastCollege, eastCollegeRoof } from '../src/world/campus/buildings/survey/east-college.js';
import { henryLot, replacedSouthRoof } from '../src/world/campus/buildings/survey/college-south-mask.js';
import { selectProject, surveyedBuildings } from '../src/world/campus/buildings/survey/buildings.js';
import { frontageIndex } from '../src/world/campus/buildings/trail-frontage.js';
import { westPorches, westLevel, westPassage } from '../src/simulation/campus/quad-west.js';

const north = new Set([137767,137769,137802,138485,138502,138503,138504,138505,138506,138507]);
const south = new Set([141204,140982,140980,141003,141192,140976,141202,141191]);
const inputsOf = name => JSON.parse(readFileSync('assets/Campus/survey/'+name+'.json'));
const roofs = bloorRoofs(westSurveyRoof), exactNorth = bloorRoofs(id=>north.has(id));
const exactSouth = bloorRoofs(id=>south.has(id));
const exactHenry = bloorRoofs(id=>henrySouthLots.has(id));
let stGeorge = 0, henry = 0, beverley=0;
for(const {z,surface,polygons} of inputsOf('surfaces')){
  if(surface!==9)continue;
  for(const [ring] of polygons){
    if(exactNorth(z,ring)){
      assert(roofs(z,ring), 'Unclaimed northern cap at '+ring[0]);
      stGeorge++;
    }
    const expected = exactSouth(z,ring), extension = exactHenry(z,ring);
    if(extension)beverley++;
    const p = ring.map(([x,y])=>({x,y}));
    for(let i=2;i<p.length;i++){
      const args=[p[0],p[i-1],p[i],z];
      assert.equal(henrySouthRoof(...args),extension,'Wrong Beverley roof at '+ring[0]);
      assert.equal(eastCollegeRoof(...args),expected,'Wrong Henry roof at '+ring[0]);
      if(expected)assert(replacedSouthRoof(...args));
    }
    if(expected)henry++;
  }
}
assert.equal(stGeorge,10);
assert.equal(henry,8);
assert.equal(beverley,11);
const facadeRows=inputsOf('facades');
for(const id of [...north,...south]){
  const rows=facadeRows.filter(r=>r[8]===id);
  assert(rows.length,'Missing OID '+id);
  for(const r of rows) {
    if(id===138502)assert(selectProject(r)?.[0].includes('Continuing Studies'));
    else if(north.has(id)){
      assert(!selectProject(r),'Duplicate named elevation '+id);
      assert(surveyWall(null,null,0,0,0,0,id));
    } else assert(henryLot(id));
  }
}
for(const id of [138758,138765,138766,138767,138769,138824,138825,138826,138828,138830,138833]){
  assert(serviceLots.has(id)&&contextWall(null,id)&&contextRoof({id}),'Old wall or roof retained '+id);
}

for(const [key,raw] of inputs('Campus'))supply(key,key.endsWith('.gz')?gunzipSync(raw):raw);
beginDistrict();
survey();
const continuing=()=>{
  const rows=facadeRows.filter(r=>r[8]===138502).map(r=>r.map(Math.fround));
  surveyedBuildings(rows,frontageIndex(rows));
};

// Trace downward through the real triangle buffer, including sloping roofs.
// Probe the lower volumes separately so a returning high flat lid fails.
function check(draw,probes) {
  const start=scene.v.length;
  draw();
  const high=probes.map(()=>-Infinity);
  for(let i=start;i<scene.v.length;i+=3){
    const a=scene.v[i].p,b=scene.v[i+1].p,c=scene.v[i+2].p;
    assert(Number.isFinite(a.x+a.y+a.z+b.x+b.y+b.z+c.x+c.y+c.z),draw.name);
    const bx=b.x-a.x,by=b.y-a.y,cx=c.x-a.x,cy=c.y-a.y;
    const cross=bx*cy-by*cx;
    if(Math.abs(cross)<1e-10)continue;
    for(let j=0;j<probes.length;j++){
      const x=probes[j][0]-a.x,y=probes[j][1]-a.y;
      const u=(x*cy-y*cx)/cross, v=(y*bx-x*by)/cross;
      if(u>=0&&v>=0&&u+v<=1) high[j]=Math.max(high[j],a.z+(b.z-a.z)*u+(c.z-a.z)*v);
    }
  }
  for(const [i,[x,y,lo,hi]] of probes.entries())
    assert(high[i]>=lo&&high[i]<=hi,draw.name+' roof at '+[x,y]+' got '+high[i]+' expected '+[lo,hi]);
  console.log(draw.name, (scene.v.length-start)/3,'triangles, roof heights',high.map(z=>z.toFixed(2)).join(' '));
}
check(gluskin,[[439,459,9,9.19],[434,470,8.21,8.35],[408,488.4,12.7,12.89],[410,470,-Infinity,.34],[440.148,482.163,12.22,12.58],[442.002,481.675,4.62,4.88]]);
check(lambda,[[437.6,500.317,13.29,13.66],[419.1,502.2,4.19,4.49]]);
check(ernescliff,[[414,516,7.77,7.91],[432,528,11.36,11.55]]);
check(continuing,[[444.35,546.51,6.9,7.2],[438,546,13.15,13.3],[418,546,16.31,16.42]]);
check(kirkland,[[437,563.012,13.67,14.0],[418.8,561.7,9.87,10.59]]);
check(george162,[[442,592.24,7.89,8.01],[431,584.32,12.28,12.62]]);
check(bpNicholYard,[[397.37,553.46,3.06,3.21],[394.9,557,3.31,3.55],[396.04,563.33,4.25,4.42]]);
check(classicCourt,[[222.3,81.22,17.3,17.51],[241.27,86.27,16.47,16.72],[298.57,82.54,17.2,17.32]]);
check(labsForecourt,[[411,117,2.93,2.992]]);
check(sidneyNorth,[[360,91,28.21,28.34],[397,96,32.4,32.51],[418,93,28.1,28.27],[391,96,30.59,30.87]]);
check(eastCollege,[[638.24,-417.3,10.68,11.18],[625.22,-417.6,10.9,11.25],
  [611.91,-416.79,10.72,11.1],[581.39,-417,10.1,10.45],[569,-417,10.19,10.52],
  [578,-454.13,10.53,10.95],[578,-460.81,10.62,10.99],[578,-468.17,10.1,10.59]]);
check(henrySouth,[
  [579,-490.47,10.55,10.76],[579,-499.47,10.25,10.54],[579,-512.19,10.03,10.26],
  [610,-449,10.5,10.96],[626,-449,3.991,4.16],[524,-448,7.97,8.16],
  [513,-454,11.71,11.93],[516,-467,10.31,10.45],[516,-481,11.67,11.89],
  [514,-500,10.48,10.79],[516,-520,9.65,9.77],[531,-507,6.87,7.11]]);
for(const name of ['gluskin','crowther','lambda','ernescliff','kirkland','henryPair','henry64','henry60','henry56']){
  const f=westPorches[name], [,u,,run]=f.flights[0];
  for(let j=0;j<f.count;j++){
    const x=f.x-f.front+(j-.5)*run,y=f.y+u;
    assert(!westPassage(x,y));
    assert(Math.abs(westLevel(x,y)-(f.top-j*f.rise))<.001,name+' stair '+j);
  }
  assert(westPassage(f.x-f.rear+.061,f.y+u),name+' closed door');
}
const porch=westPorches.crowther;
for(const u of [5.779,8.998])assert(westPassage(porch.x,porch.y+u),'Crowther porch railing');
for(let j=0;j<=114;j++){
  const x=porch.x-.54+j*.03,y=porch.y+porch.flights[0][1];
  assert.equal(westPassage(x,y),false,'Crowther stair centre obstruction');
}
assert(westPassage(444.526,588.4));
assert(!westPassage(445.43,588.4));
console.log('Verified 29 surveyed roof masks, 11 context claims, 9 stair landings and 162 canopy access.');
