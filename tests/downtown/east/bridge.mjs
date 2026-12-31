// Regression for the upper walk versus the street at exactly the same XY.
// The primary comparison heights are the single/multiple-return medians
// from 2023, measured before the interpolating surface was generated.
import assert from 'node:assert/strict';
import {
  bridgeBlocked,bridgeGrade,deck,centreline,hudson,queenDoors,harbour,
  northSill,southSill,expansion,hudsonFloor,tecFloor,postX,liftWall,hbcWidth,
} from '../../../src/world/campus/downtown/east/bridge-plan.js';
const [a,south]=hudson,[b,north]=queenDoors;
const h=[94.09,94.12,94.2,94.26,94.28,94.325,94.365,94.39,94.4,94.4,94.39,
 94.38,94.35,94.32,94.28,94.235,94.19,94.13,94.11,94.045,94.0,93.95,
 93.92,93.855,93.80,93.75,93.7,93.65];
const diffs=h.map((z,i)=>deck(south+i/expansion)+87.865-z);
const peak=Math.max(...diffs.map(Math.abs));
assert(peak<.04);
let opening=0,west=0,rails=0;
let delta=0,W=0,guard=0,walk=0,street=0,maxGrade=0;
for(const sign of [-1,1]){
  for(const offset of [-1.637,-.688,0,.688,1.637]){
    const y0=sign===1?harbour+.56:northSill;
    let last=deck(y0),x0=centreline(y0)+offset;
    for(let i=0;i<=1689;i++){
      const y=y0+sign*i/1689*(northSill-harbour-.56);
      const x=centreline(y)+offset;
      const t=bridgeGrade(x,y,last);
      assert(t!=null,[x,y,last].join(','));
      assert(!bridgeBlocked(x,y,last),[x,y,last].join(','));
      delta=Math.max(delta,Math.abs(t-last));
      const ds=Math.hypot(x-x0,y-(y0+sign*(i-1)/1689*(northSill-harbour-.56)));
      maxGrade=Math.max(maxGrade,Math.abs(t-last)/ds);
      x0=x;last=t;walk++;
      if(y< -1453.431){
        assert(bridgeBlocked(x,y,.218));
        guard++;
      }else{
        assert(!bridgeBlocked(x,y,.218));
        assert.equal(bridgeGrade(x,y,.218),undefined);
        street++;
      }
      for (const d of [-1.955,1.955]){
        // The old west wall now contains the accessible passage only.
        // Its clear width excludes the body radius and wall lining.
        const pass=d<0&&y>=-1465.289+.372&&y<=-1461.693-.372;
        const edge=centreline(y)+d;
        assert.equal(bridgeBlocked(edge,y,last),!pass,[d,y,last].join(','));
        if(pass){
          assert.equal(bridgeGrade(edge,y,last),deck(y));
          assert(bridgeBlocked(edge,y,.215)); // lower store stays closed
          opening++;
        }else W++;
      }
    }
  }
}
for(let i=0;i<30;i++){
  const x=a-1.8+.12*i,y=harbour+.14;
  assert(bridgeBlocked(x,y,hudsonFloor));
  assert(!bridgeBlocked(x,y+.437,hudsonFloor));
}
const sampledWidth=(northSill-harbour-.56)/1689;
assert(Math.abs(opening/10*sampledWidth-(3.596-.744))<sampledWidth);
assert.equal(opening+W,2*walk);
// Continue through the opening to the independently mapped bend and
// elevator lobby. At the same x,y a street user never acquires floor 2.
for(const sign of [-1,1]){
  for(const d of [-.8,0,.8]){
    const xs=Array.from({length:1461},(_,i)=>1517.625+(1479.503+d-1517.625)*i/1460);
    const ys=Array.from({length:1041},(_,i)=>-1463.482+d+(-1489.803+1463.482-d)*i/1040);
    const road=[...xs.map(x=>[x,-1463.482+d]),...ys.map(y=>[postX(y)+d,y])];
    if(sign===1)road.reverse();
    let last=bridgeGrade(...road[0],hudsonFloor);
    for(const [x,y]of road){
      assert(!bridgeBlocked(x,y,last),[x,y,last].join(','));
      const t=bridgeGrade(x,y,last);
      assert(Math.abs(t-last)<.003);
      assert.equal(bridgeGrade(x,y,.215),undefined);
      last=t;west++;
    }
  }
}
for(let i=0;i<=1480;i++){
  const x=1479.503+(1515.389-1479.503)*i/1480;
  assert(bridgeBlocked(x,-1461.805,hudsonFloor));
  if(x>=1480.94)assert(bridgeBlocked(x,-1465.168,hudsonFloor));
  else if(x<=1480.361)assert(!bridgeBlocked(x,-1465.168,hudsonFloor));
  else assert.equal(bridgeBlocked(x,-1465.168,hudsonFloor),x>postX(-1465.168)+hbcWidth-.372);
  assert(bridgeBlocked(x,-1461.804,hudsonFloor-1.1));
  rails+=3;
}
for(let i=0;i<=994;i++){
  const y=-1465.472+(liftWall+.37+1465.472)*i/994;
  for(const s of [-1,1])assert(bridgeBlocked(postX(y)+s*(hbcWidth-.15),y,hudsonFloor));
  rails+=2;
}
for(let i=0;i<=90;i++){
  const x=postX(liftWall)-.9+i*.02;
  assert(bridgeBlocked(x,liftWall+.234,hudsonFloor));
  assert(!bridgeBlocked(x,liftWall+.508,hudsonFloor));
  rails+=2;
}
assert(delta<.003);
assert(Math.abs(deck(northSill)-tecFloor)<1e-5);
assert(Math.abs(deck(southSill)-hudsonFloor)<1e-5);
assert(Math.abs(deck(south)-deck(south-.00001))<2e-6);
assert(Math.abs(deck(north)-deck(north+.00001))<2e-6);
assert(maxGrade<.055);
console.log({walk,opening,west,rails,guard,street,edges:W,peak,p90:diffs.map(Math.abs).sort((a,b)=>a-b)[25],maxGrade,delta});
