// Direct collision test against the rebuilt Campus package. Coordinates
// in metres on the exterior plane, independently of the door schedule.
import assert from 'node:assert/strict';
import {load} from './access-audit.mjs';
import {bodyRadius} from '../src/simulation/barriers.js';

const {pass,height,sim}=load('Campus');
const errors=[];
const rows=[
 ['El Rey arch',-13.998479,-941.754329,.999936664,.011254698,.494,.064],
 ['El Rey north',-14.030275,-933.171777,.99984111,-.01782537,.281,0],
 ['578',-50.00826,-960.491748,.01076568,-.99994205,.637,.064],
 ['576',-47.136426,-960.460829,.01076568,-.99994205,.423,.064]
];
for(const [name,x,y,nx,ny,d,bar]of rows){
  const pt=(u,v)=>[x-u*ny+nx*(v-d),y+u*nx+ny*(v-d)];
  const clear=(u,v)=>pass(...pt(u,v));
  // The northern timber door has a six-sided lever parallel to the
  // leaf at height 1.115. Its end stations are 0.613 − 0.420 and
  // 0.613 − 0.221. The 19 mm hexagon points along the wall normal.
  // Tangency at its end precedes the leaf itself near the right jamb.
  const expected=u=>{
    const face=bodyRadius+bar;
    if(name!=='El Rey north')return face;
    const gap=Math.max(0,.193-u,u-.392);
    if(gap>=bodyRadius)return face;
    return Math.max(face,.281-.218+.019+Math.sqrt(bodyRadius**2-gap**2));
  };
  const from=name.startsWith('El Rey')?4.19:2.22;
  const samples=[];
  for(let j=-6;j<=6;j++){
    const u=j*.017,contact=expected(u);
    let v=d+from;
    for(;v>-.132&&clear(u,v);v-=.0025);
    samples.push(+v.toFixed(4));
    if(!clear(u,contact+.003)||clear(u,contact-.003)||Math.abs(v-contact)>.005)
      errors.push({name,u,v,contact});
    if(clear(u,-.061))errors.push({name,u,inside:true});
  }
  if(name==='El Rey north'){
    for(const u of [-.267,-.166,.007,.013,.149,.186,.193,.206,.267,.307]){
      const hit=expected(u);
      if(!clear(u,hit+.003)||clear(u,hit-.003))errors.push({name,u,hit});
    }
  }
  const [a,b]=pt(0,d+from);
  if(!sim.land({x:a,y:b,floor:height(a,b),yaw:90,pitch:0})||
    !sim.plan(...pt(0,d+.624)))errors.push({name,route:false});
  console.log(name,samples);
}
// The two banks of seating flanking the arch and the smaller north
// enclosure must still stop the player at the rail, not at the shop.
for(const [x,y] of [[-13,-945],[-13,-939],[-13,-931]]) {
  if(pass(x+2.39,y))errors.push({x,y,rail:true});
}
assert.deepEqual(errors,[]);
