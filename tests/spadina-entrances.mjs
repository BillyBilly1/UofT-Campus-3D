// Tests that the visible steps, curb and end of the playable street agree
// with the guide. Do not substitute a jump for an intersection crossing.
import {strict as assert} from 'node:assert';
import {load} from './access-audit.mjs';
import {jccPoint,rise} from '../src/simulation/campus/jcc.js';
import {east,north} from '../src/simulation/spadina-origin.js';
import {garmentEnd} from '../src/simulation/spadina.js';
const {sim:w,height,pass}=load('Campus');
function point(p,z){
  assert(pass(...p),'obstructed '+p);
  assert(Math.abs(height(...p)-z)<.008,'grade '+[...p,height(...p),z]);
}
function walk(points,label){
  const [[x,y]]=points;
  assert(w.land({x,y,floor:height(x,y),yaw:0,pitch:0}),label+' landing');
  let distance=0;
  for(const [a,b] of points.slice(1)){
    assert(w.plan(a,b),label+' plan '+[a,b]);
    distance+=w.routeLength();
    w.follow();
    let pos;
    for(let j=0;j<1200;j++){
      pos=w.step(.05,256,0);
      if(!pos[7])break;
    }
    const error=Math.hypot(pos[0]-a,pos[1]-b);
    assert(error<.39,label+' missed '+[a,b]+' by '+error);
  }
  console.log(label,distance.toFixed(2),'m');
}
for(const [d,z] of [[4,.211],[2.5,.322],[2.24,.451],[2,.58],[1,.58],[0,.58]])
  point(jccPoint(34.84,d),z);
for(let i=0;i<119;i++){
  const u=22.5+.1*i;
  for(const d of [.74,1,1.36])point(jccPoint(u,d),rise(u));
}
for(const u of [32.568,38.264])assert(!pass(...jccPoint(u,2.47)),'stair handrail');
assert(!pass(...jccPoint(34.84,-.89)),'closed JCC door');
assert(!pass(...jccPoint(26,1.87)),'access rail');
const entry=jccPoint(34.84,.17);
walk([jccPoint(34.84,6),entry,jccPoint(34.84,6)],'750 Spadina stairs');
walk([jccPoint(21,1),jccPoint(34.84,1),entry,jccPoint(34.84,1),jccPoint(21,1)],'750 Spadina ramp');
const local=(x,y)=>[east+x,north+y];
for(const x of [-19.44,-12,6,14.24]){
  for(let i=0;i<=90;i++)assert(pass(...local(x,-674-i*.25)),'south edge '+[x,-674-i*.25]);
  assert(!pass(...local(x,garmentEnd-.88)),'crossed closure');
}
const mini=[130.64,-1645.62];
assert(pass(...mini),'MINI BAR door apron');
walk([local(-19.44,-672),mini,local(-19.44,-695),local(-19.44,-672)],'southernmost shop and return');
// Measured centres of the door leaves. The old exterior bounds used
// to cut across the vestibules by up to 32 cm.
for (const [x,y,reach] of [[96.421,1824.119,.383],[129.2274,-1645.619,.365]]) {
  assert(pass(x+reach+.025,y),'early door collision '+x);
  assert(!pass(x+reach-.025,y),'closed door '+x);
}
assert(pass(...jccPoint(34.84,-.784)));
assert(!pass(...jccPoint(34.84,-.849)));
