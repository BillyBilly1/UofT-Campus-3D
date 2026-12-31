// Two independently generated south lots. Check actual outward faces on
// both oblique returns of the oriel, not just the shared front plane.
import assert from 'node:assert/strict';
import {scene} from '../src/engine/geometry/context.js';
import {buildLot} from '../src/world/campus/buildings/bloor-annex/masonry.js';
import {south} from '../src/world/campus/buildings/bloor-annex/fronts.js';

scene.currentCity={lights:[]};
for(const no of [461,475]){
  const row=south.find(site=>site[0]===no);
  const [,left,right,y,,,floors]=row;
  assert.equal(floors,2);
  const start=scene.v.length,lights=scene.currentCity.lights.length;
  buildLot(row,-1);
  const count=scene.v.length-start,tris=[];
  let rays=0;
  for(let i=start;i<scene.v.length;i+=3){
    const triangle=[];
    for(let j=0;j<3;j++){
      const {p,n}=scene.v[i+j];
      assert(Number.isFinite(p.x+p.y+p.z+n.x+n.y+n.z),'nonfinite vertex '+no+' '+(i+j));
      triangle.push({x:right-.006-p.x,y:y-p.y,z:p.z});
    }
    tris.push([...triangle,scene.v[i].gloss<0]);
  }
  // Probe in local station, perpendicular depth, and world elevation.
  function cast(u,z,lo,hi,glass,description){
    let nearest=Infinity,finish=false;
    for(const [a,b,c,transparent]of tris){
      if(u<Math.min(a.x,b.x,c.x)||u>Math.max(a.x,b.x,c.x))continue;
      const d=(b.x-a.x)*(c.z-a.z)-(b.z-a.z)*(c.x-a.x);
      if(d<1e-8)continue;
      const s=((u-a.x)*(c.z-a.z)-(z-a.z)*(c.x-a.x))/d;
      const t=((b.x-a.x)*(z-a.z)-(b.z-a.z)*(u-a.x))/d;
      if(s<0||t<0||s+t>1)continue;
      const distance=a.y+s*(b.y-a.y)+t*(c.y-a.y);
      if(distance<nearest){nearest=distance;finish=transparent}
    }
    assert(nearest>lo&&nearest<hi&&finish===glass,
      no+' '+description+' u='+u+' z='+z+' depth='+nearest+' glass='+finish);
    rays++;
  }
  const door=row[10][0].door*(right-left-.012);
  if(no===461){
    assert(Math.abs(door-4.657)<.004);
    cast(.766,1.54,.305,.318,false,'461A solid leaf');
    cast(.765,1.882,.253,.306,false,'461A plate');
    for(const u of [1.561,2.704,3.873])cast(u,1.369,.063,.068,true,'privacy display');
    for(const u of [4.394,4.66,4.883])cast(u,1.743,.286,.294,true,'461 entrance');
    cast(4.654,2.631,-.006,.034,false,'shop number');
    for(const u of [1.389,4.234])for(const z of [4.808,5.587])
      cast(u,z,-.358,-.135,true,'splayed oriel side');
    for(const u of [2.119,2.643,3.013,3.424])for(const z of [4.811,5.811])
      cast(u,z,-.509,-.497,true,'forward oriel');
    cast(2.795,5.117,-.655,-.502,false,'centre stile');
    cast(2.513,4.361,-.667,-.551,false,'folded sill');
    cast(3.152,6.907,-.686,-.518,false,'coping');
    assert.equal(scene.currentCity.lights.length-lights,1);
  }else{
    assert(Math.abs(door-2.2045)<.004);
    cast(1.024,1.33,.45,.46,true,'upstairs entrance');
    cast(2.243,1.33,.367,.38,true,'empty unit');
    for(const u of [3.464,4.756,5.738])cast(u,1.426,.068,.076,true,'shop glazing');
    for(const u of [2.129,3.244,4.491])for(const z of [4.872,5.437])
      cast(u,z,.143,.153,true,'upper sash');
    cast(3.352,4.584,-.286,-.218,false,'window AC');
    cast(4.517,6.047,.047,.104,false,'segmental head');
    for(const u of [1.986,3.346,4.523])cast(u,7.018,-.094,.014,false,'blind upper brick');
  }
  for(const lamp of scene.currentCity.lights.slice(lights)){
    const {x,z}=lamp.bulb;
    assert(x>left&&x<right&&lamp.bulb.y<y&&z>1&&z<3.66,'light outside shop');
  }
  console.log(no,count,'finite vertices,',rays,'outward rays,',scene.currentCity.lights.length-lights,'lamps');
}
