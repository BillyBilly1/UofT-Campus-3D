// Drive the real mesh path, including the conversion to the vertex
// buffer. Exercise the same ramp planes on each side of a grid seam.
import assert from 'node:assert/strict';
import {cityFloor,cityBarrier} from '../../src/simulation/campus/downtown/streets.js';
import {schoolFloor,schoolStop} from '../../src/world/campus/downtown/blocks/rogers-walk.js';
import {marriottGrade,marriottBlocked} from '../../src/world/campus/downtown/east/marriott-plan.js';
import {degreeGrade} from '../../src/world/campus/downtown/west/degree-plan.js';
import {brownGrade} from '../../src/world/campus/downtown/west/brown-plan.js';
import {readFileSync} from 'node:fs';
import {scene,M} from '../../src/engine/geometry/context.js';
import {supply} from '../../src/engine/geometry/input.js';
import {beginDistrict} from '../../src/world/campus/core/district.js';
import {decks} from '../../src/world/campus/downtown/streets/decks.js';
import {roadPlate} from '../../src/world/campus/downtown/streets/pavement.js';
import {finishZ,streetSurface,fabric} from '../../src/simulation/campus/downtown/surfaces.js';
for(const k of ['type.mesh','Campus/materials.txt','Campus/pbr/layers.tsv'])
  supply(k,readFileSync(new URL('../../assets/'+k,import.meta.url)));
beginDistrict();
const sample=[[1/3,1/3,1/3],[.49,.49,.02],[.02,.49,.49],[.49,.02,.49],[.13,.26,.61],[.21,.68,.11],[.776,.112,.112]];
let error=0,max=0,at,points=0,triangles=0,flat=0;
const mat=new M(0x838486,.0214);
for(const [kind,g] of decks){
  const start=scene.v.length;
  roadPlate(kind,g,mat);
  for(let j=start;j<scene.v.length;j+=3){
    const a=scene.v.at(j).p,b=scene.v.at(j+1).p,c=scene.v.at(j+2).p;
    const area=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
    if(!(area>0))flat++;
    triangles++;
    for(const [u,v,w] of sample){
      const x=u*a.x+v*b.x+w*c.x,y=u*a.y+v*b.y+w*c.y,z=u*a.z+v*b.z+w*c.z;
      const estimate=finishZ(kind,x,y);
      assert(Number.isFinite(estimate+z));
      const d=Math.abs(z-estimate);
      if(d>max){max=d;at={kind,x,y,z,estimate}}
      if(d>.002)error++;
      points++;
    }
  }
}
console.log({triangles,points,flat,max,error,at});
assert(triangles>40000);
assert.equal(flat,0);
assert.equal(error,0);
for(const [x,y,h] of [[419.31,-730.22,.134],[440,-725,.129],[497.32,-700,.07638],
                     [497.32,-698,.105],[491.810316,-909.48158,.011],[589.21,-850.377,.14465]]){
  const z=streetSurface(x,y);
  assert(Math.abs(z-h)<.002,JSON.stringify({x,y,h,z,kind:fabric(x,y)}));
}

// Sample only on the public side. Buildings, drive gates, and the party
// wall of 12 Degrees deliberately close parts of the opposite edges.
const joins=[
 ['525 Bay entrance',1355.98,-1106.34,1355.98,-1097.23,.132],
 ['Marriott south',1355.98,-1140,1355.98,-1106.37,.215],
 ['Marriott north',1355.98,-1097.18,1355.98,-1082.47,.215],
 ['575 Bay service apron',1356.04,-1082.44,1421.54,-1082.44,.217],
 ['Beverley stoops',511.11,-1334.88,510.879,-1303.305,.215],
 ['Stephanie return',512.68,-1302.072,543.816,-1301.842,.215],
 ['Beverley tactile plate',510.89,-1303.284,512.67,-1303.266,.215],
 ['Stephanie tactile plate',512.657,-1303.27,512.659,-1302.1,.215],
 ['Cayley',543.96,-1334.65,543.84,-1301.88,.139],
 ['South joint',511.166,-1334.989,543.898,-1334.68,.139]
];
for(const [name,x,y,u,v,z] of joins)for(let j=0;j<=500;j++){
  const a=x+(u-x)*j/500,b=y+(v-y)*j/500;
  const apron=name==='575 Bay service apron';
  if(name==='South joint'){
    // The entire original survey line is 25-32 mm inside 12 Degrees.
    // It descends from Beverley to the party wall before reaching Cayley.
    // Reference the two finished elevations in campus coordinates,
    // independently of the local-axis interpolation used in degreeGrade.
    const drop=Math.min(1,Math.max(0,(a-511.210)/1.830));
    const expected=.215+(z-.215)*drop;
    const h=cityFloor(a,b,z);
    const closed=j>=43&&j<=486;
    assert.equal(streetSurface(a,b),undefined);
    assert.equal(brownGrade(a,b),undefined);
    assert.equal(degreeGrade(a,b),h);
    assert(Math.abs(h-expected)<.003,name+' '+JSON.stringify({a,b,h,expected}));
    assert.equal(cityBarrier(a,b,h),closed);
    // Cross the shared boundary between the two private pavements.
    const far=b+.068;
    assert.equal(degreeGrade(a,far),undefined);
    const north=brownGrade(a,far);
    assert(Math.abs(north-expected)<.003);
    assert.equal(cityFloor(a,far,h),north);
    assert.equal(cityBarrier(a,far,north),(j>=2&&j<=5)||(j>=22&&j<=486));
    // Retain open cross-seam traversals on both public approaches
    // and just within the two private decks at the east end.
    for(const [x0,y0,x1,y1,top,privateEdge] of [
      [510.372,-1335.45,510.469,-1334.367,.215,false],
      [544.11,-1335.57,544.111,-1334.12,.116,false],
      [543.797,-1335.57,543.831,-1334.12,.139,true]
    ]){
      const px=x0+(x1-x0)*j/500,py=y0+(y1-y0)*j/500;
      const actual=cityFloor(px,py,top);
      assert(Math.abs(actual-top)<.003);
      if(privateEdge){
        assert.equal(streetSurface(px,py),undefined);
        assert.equal(degreeGrade(px,py)??brownGrade(px,py),actual);
      }else assert.equal(streetSurface(px,py),actual);
      assert.equal(cityBarrier(px,py,actual),false);
    }
    continue;
  }
  const h=apron?cityFloor(a,b,.217):streetSurface(a,b);
  if(apron){
    // The new school return terminates the hotel forecourt. Retain
    // the original 501 stations and grade tolerance even behind it.
    assert.equal(streetSurface(a,b),undefined);
    assert.equal(marriottGrade(a,b),undefined);
    assert.equal(schoolFloor(a,b,.217),.215);
    assert.equal(h,.215);
    assert.equal(schoolStop(a,b,h),j>=3);
    assert.equal(cityBarrier(a,b,h),j>=3);
    const near=-1082.48;
    assert.equal(streetSurface(a,near),undefined);
    assert.equal(schoolFloor(a,near,.218),undefined);
    assert.equal(marriottGrade(a,near),.218);
    assert.equal(cityFloor(a,near,.218),.218);
    assert.equal(cityBarrier(a,near,.218),j>=3);
    // Keep the real west approach open all the way to the ramp.
    const px=1356.069+(1384.419-1356.069)*j/500,py=-1084.046;
    assert.equal(marriottGrade(px,py),.218);
    assert.equal(cityFloor(px,py,.218),.218);
    assert.equal(marriottBlocked(px,py),false);
    assert.equal(cityBarrier(px,py,.218),false);
  }
  assert(Math.abs(h-z)<.003,name+' '+JSON.stringify({a,b,h,z,kind:fabric(a,b)}));
}
console.log('street joins',joins.length*501);
