// Check the old x=326 and x=370 cuts, the guide raster, both street ramps
// and every north-row path. The shop and north-row frames are in Campus.
import {strict as assert} from 'node:assert';
import {load} from './access-audit.mjs';
import {east,north} from '../src/simulation/spadina-origin.js';
import {sectionAt} from '../src/simulation/spadina.js';
import {linkRoads,southernStreet} from '../src/simulation/spadina-corridor.js';
import {darcyTrees} from '../src/world/spadina/darcy-verge.js';
import {linkEntries} from '../src/world/campus/spadina-link/plan.js';
import {porchAxes} from '../src/simulation/darcy-terrace.js';

const {sim,height,pass}=load('Campus');
const road=linkRoads.find(q=>q.name==="D'Arcy St");
assert(road.end>=east+258);
let samples=0;
for(const d of [-5.231,-4.53,-3.962,0,4.109,4.842,5.513]){
  for(let x=301.37;x<410.04;x+=.021){
    const y=sectionAt(road,x)[0]+d;
    assert(southernStreet(x,y)&&pass(x,y),'road blockage '+[x,y]);
    if(x>318)assert(Math.abs(height(x,y)-(d?.1469:.004))<.012,'curb level '+[x,y,height(x,y)]);
    samples++;
  }
}
const gates=[
  [106,342.421,-840.659],[102,355.01,-840.87],[100,361.269,-841.224],[98,363.246,-841.126],
  [96,368.376,-839.339],[94,373.807,-840.867],[92,377.633,-841.194],[90,383.195,-839.266],
  [88,388.666,-840.656],[86,392.369,-841.205],[84,401.137,-842.91],
];
for(const [n,x,end] of gates)for(const d of [-.177,0,.177]){
  for(let y=sectionAt(road,x)[0]+4.976;y<end-.631;y+=.014){
    assert(pass(x+d,y),'gate obstruction '+[n,x+d,y]);
    // The new veranda at 88 and 86 has six treads on two axes.
    let target=.14;
    if(n===88 || n===86){
      const axis=porchAxes[n===88?0:1];
      const out=(x+d-axis.x)*axis.s-(y-axis.y)*axis.c;
      const level=Math.max(0,6-Math.max(0,Math.ceil((out-.903)/.286)));
      if(level)target=.136+level*.151;
    }
    assert(Math.abs(height(x+d,y)-target)<.025,'unsupported path '+[n,x,y,height(x+d,y),target]);
    for(const [a,b] of darcyTrees)assert(Math.hypot(x+d-a,y-b)>.41,'tree '+n);
    samples++;
  }
}
for(const [x,y] of [[-160.4,-37.8],[250,102],[242,62.6],[174,102.4],[249.1,101.8]])
  assert(southernStreet(x+east,y+north),'Dundas frame boundary '+[x,y]);
const door=linkEntries.find(d=>d.no==='433');
const a=door.yaw*Math.PI/180, nx=Math.cos(a),ny=Math.sin(a);
for(let i=0;i<=116;i++){
  const d=-.193-i*.00025;
  // 0.705 from wall to the approach point. The old full-length stop
  // trapped the player before crossing the window line.
  const x=door.x+nx*1.137+ny*d,y=door.y+ny*1.137-nx*d;
  assert(pass(x,y),'433 premature stop '+d);
}
const pts=[[304.79,-847.83],[401.137,-843.884],[368.376,-840.49],[391.01,-859.28],[314.18,-895.68]];
const [[x,y]]=pts;
assert(sim.land({x,y,floor:height(x,y),yaw:0,pitch:0}));
let total=0;
for(const [a,b] of pts.slice(1)){
  assert(sim.plan(a,b),'no route '+[a,b]);
  total+=sim.routeLength();sim.follow();
  let pos;
  for(let i=0;i<3300;i++){
    pos=sim.step(.05,256,0);
    if(!pos[7])break;
  }
  assert(Math.hypot(pos[0]-a,pos[1]-b)<.48,'stalled '+[pos[0],pos[1],a,b]);
}
console.log('D’Arcy / Huron',samples,'samples',gates.length,'entrances, route',total.toFixed(1),'m');
