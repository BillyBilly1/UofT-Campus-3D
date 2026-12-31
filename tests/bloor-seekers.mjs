import assert from 'node:assert/strict';
import {scene} from '../src/engine/geometry/context.js';
import {buildLot} from '../src/world/campus/buildings/bloor-annex/masonry.js';
import {south} from '../src/world/campus/buildings/bloor-annex/fronts.js';

import {bookshop,bookshopLevel} from '../src/simulation/campus/bloor-road.js';
scene.currentCity={lights:[]};
for(const no of [469,509]){
  const row=south.find(site=>site[0]===no);
  const [,left,right,y,,,floors]=row;
  assert.equal(floors,no===509?2:3);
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
  if(no===469){
    for(const x of [1.024,1.543,4.163,4.794]){
      for(const z of [4.653,5.734,7.241,8.573])cast(x,z,.154,.167,true,'rectangular window');
    }
    for(const x of [1.461,4.401]){
      cast(x,4.671,.09,.11,false,'paired lower lights');
      cast(x,6.207,-.16,-.114,false,'trapezoidal key');
      cast(x,8.912,-.16,-.114,false,'upper key');
    }
    cast(2.733,6.486,-.16,-.082,false,'double string');
    for(const x of [5.13,5.363])cast(x,1.466,.251,.259,true,'independent right entry');
    cast(1.011,1.462,.454,.642,true,'restaurant');
  }else{
    for(const x of [2.171,3.375,4.49,5.89]){
      for(const z of [5.832,6.313,7.625])cast(x,z,.212,.219,true,'509 upper glass');
      cast(x,7.888,-.8,-.57,false,'509 angled hood');
    }
    for(const x of [.883,7.192]){
      cast(x,6.334,.002,.009,false,'509 pale return');
      cast(x,9.372,-.079,-.064,false,'509 dark cap');
    }
    const {front,lip,head,tread}=bookshop;
    assert.equal(front,y);
    assert(Math.abs(right-.006-bookshop.origin)<1e-7);
    for(let j=0;j<7;j++){
      cast(1.468,.173+(j+1)*.163,-1.399+j*.226,-1.361+j*.226,false,'metal restaurant tread');
    }
    cast(1.029,.798,-1.416,-.613,false,'stair');
    cast(1.253,2.74,.521,.54,true,'restaurant entrance');
    for(const x of [3.321,4.337,6.198,7.115])cast(x,3.567,-.08,-.052,true,'upper teal casing');
    cast(3.517,2.951,-.218,-.167,false,'panelled apron');
    cast(3.423,1.295,.082,.106,true,'spines');
    cast(5.293,1.616,.08,.106,true,'spines near door');
    cast(5.93,.69,.222,.266,false,'black letter flap');
    cast(3.343,2.361,-.143,-.018,false,'white fascia');
    for(const x of [head+.032,bookshop.end-.069])cast(x,1.046,-1.48,-1.34,false,'railing post');
    for(const u of [head-.462,head+tread*.46,head+tread*1.43,head+tread*2.43,5.937,7.11]){
      const h=bookshopLevel(u),at=front-lip+.675;
      let floor=-Infinity,soffit=Infinity;
      for(const [a,b,c]of tris){
        const d=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
        if(Math.abs(d)<1e-9)continue;
        const r=((u-a.x)*(c.y-a.y)-(at-a.y)*(c.x-a.x))/d;
        const t=((b.x-a.x)*(at-a.y)-(b.y-a.y)*(u-a.x))/d;
        if(r<0||t<0||r+t>1)continue;
        const z=a.z+r*(b.z-a.z)+t*(c.z-a.z);
        if(z<h+.008)floor=Math.max(floor,z);
        else soffit=Math.min(soffit,z);
      }
      assert(Math.abs(floor-h)<.003&&soffit-h>2.03,no+' blocked at '+u);
      rays++;
    }
  }
  assert.equal(scene.currentCity.lights.length-lights,no===509?2:1);
  for(const {bulb} of scene.currentCity.lights.slice(lights)){
    assert(bulb.x>left&&bulb.x<right&&bulb.y<y&&bulb.z>1&&bulb.z<3.5);
  }
  console.log(no,count,'finite vertices,',rays,'rays,',scene.currentCity.lights.length-lights,'lights');
}
