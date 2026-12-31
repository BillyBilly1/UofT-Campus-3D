import assert from 'node:assert/strict';
import {scene} from '../src/engine/geometry/context.js';
import {buildLot} from '../src/world/campus/buildings/bloor-annex/masonry.js';
import {south} from '../src/world/campus/buildings/bloor-annex/fronts.js';

import {bookshop,bookshopLevel} from '../src/simulation/campus/bloor-road.js';
scene.currentCity={lights:[]};
for(const no of [501,503,509]){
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
      triangle.push(no===509?{x:y-p.y,y:p.x-left-.006,z:p.z}:{x:right-.006-p.x,y:y-p.y,z:p.z});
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
  if(no===501){
    assert(Math.abs(door-1.329)<.003);
    for(const u of [1.11,1.332,1.552])cast(u,1.732,1.129,1.136,true,'bakery door');
    for(const u of [2.78,3.674,4.91])cast(u,1.185,.075,.084,true,'pastry display');
    for(const u of [6.78,7.18])cast(u,1.714,.148,.158,true,'upper entrance');
    for(const u of [1.201,1.605,3.53,4.553,6.634,7.068])for(const z of [4.957,5.954])
      cast(u,z,.142,.151,true,'grey sash');
    cast(1.403,5.301,.094,.11,false,'side stile');
    cast(4.096,4.719,.061,.075,false,'centre mullion');
    cast(4.682,8.465,.539,.548,true,'dormer glazing');
    cast(4.07,10.183,.508,.515,false,'gable board lip');
  }
  if(no===503){
    assert(Math.abs(door-3.271)<.003);
    for(const u of [1.778,4.878])cast(u,1.077,.161,.18,true,'fixed leaves');
    for(const u of [2.772,3.818])cast(u,1.073,.068,.077,true,'sliding leaves');
    for(const u of [6.26,8.83,11.047,12.778])cast(u,1.174,.073,.084,true,'bins');
    cast(14.356,1.576,.319,.33,true,'507 stair');
    for(const u of [1.326,2.903,14.057]){
      cast(u,4.933,-.022,-.011,false,'octagonal infill');
      cast(u+.47,4.925,-.12,-.104,false,'octagonal surround');
    }
    for(const u of [6.49,7.92,8.977,10.13,11.414])cast(u,4.644,.14,.152,true,'billiard room');
    cast(7.414,6.321,-.32,-.211,false,'billiard sign');
  }
  if(no===509){
    // The return must not bridge any of the three descending treads onto
    // Seekers Books. Probe the actual mesh, including the lower landing.
    for(const offset of [-.51,.49,1.49,2.49,5.6]){
      const x=bookshop.front-(bookshop.lip-.74);
      const u=bookshop.head+offset*bookshop.tread;
      const t=bookshop.origin-u-left-.006;
      let highest=-Infinity;
      for(const [a,b,c] of tris){
        const d=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
        if(d<1e-8)continue;
        const r=((x-a.x)*(c.y-a.y)-(t-a.y)*(c.x-a.x))/d;
        const q=((b.x-a.x)*(t-a.y)-(b.y-a.y)*(x-a.x))/d;
        if(r<0||q<0||r+q>1)continue;
        const z=a.z+r*(b.z-a.z)+q*(c.z-a.z);
        if(z<1.8)highest=Math.max(highest,z);
      }
      assert(Math.abs(highest-bookshopLevel(u))<.003,'509 step '+u+' height '+highest);
      rays++;
    }
    for(const u of [20.22,21.17,22.163,24.111,25.302,26.388,27.279])
      cast(u,1.594,.134,.144,true,'overhead door');
    cast(23.108,1.493,.165,.175,true,'coffee entrance');
    for(const u of [18.427,20.098,21.188,22.278,24.083,25.293,26.243])
      cast(u,6.873,.142,.155,true,'Borden upper');
    cast(25.163,6.873,.058,.064,false,'Borden lower stile');
    cast(25.323,7.014,.048,.055,false,'Borden high rail');
    cast(20.153,6.644,.048,.056,false,'Borden low rail');
    for(const u of [.617,3.963,8.127,13.18])cast(u,6.488,.004,.009,false,'Borden render');
    for(const u of [2.221,5.672,9.713,11.169,15.192])cast(u,6.488,.213,.219,true,'Borden single sash row');
    cast(24.148,4.718,-.01,.01,false,'cream brick');
    cast(26.971,7.276,-.01,.01,false,'red brick');
  }
  assert.equal(scene.currentCity.lights.length-lights,no===509?2:1);
  for(const lamp of scene.currentCity.lights.slice(lights)){
    const {x,y:t,z}=lamp.bulb;
    assert(x>left&&x<right&&t<y&&z>1&&z<3.7,'lamp outside');
  }
  console.log(no,count,'finite vertices,',rays,'probe rays,',scene.currentCity.lights.length-lights,'lamps');
}
