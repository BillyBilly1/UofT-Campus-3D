// Independent of generated data. Both directions use the combined
// controller, including inherited street and parcel obstructions.
import assert from 'node:assert/strict';
import {degreePt,degreeUV,timberDoors,lobbyDoor,degreeLot,degreeGrade,patioBounds,pierLimits} from '../../../src/world/campus/downtown/west/degree-plan.js';
import {cityBarrier,cityFloor} from '../../../src/simulation/campus/downtown/streets.js';
let traces=0,samples=0,rejections=0,jump=0;
function route(name,path){
  for(let line of [path,path.toReversed()]){
    let h=cityFloor(...degreePt(...line[0]),.215);
    for(let i=1;i<line.length;i++){
      const [u,v]=line[i-1],[a,b]=line[i],n=Math.ceil(Math.hypot(u-a,v-b)/.0187);
      for(let j=0;j<=n;j++){
        const x=u+(a-u)*j/n,y=v+(b-v)*j/n;
        const p=degreePt(x,y),[s,t]=degreeUV(...p);
        assert.ok(Math.hypot(s-x,t-y)<1e-8);
        const g=cityFloor(...p,h);
        const key=name+' at '+[x,y,...p,h,g].map(x=>x?.toFixed(4)).join(' ');
        assert.ok(!cityBarrier(...p,g),key+' obstruction');
        assert.ok(Math.abs(g-h)<.181,key+' gap');
        jump=Math.max(jump,Math.abs(g-h));h=g;samples++;
      }
    }
    traces++;
  }
}
function hit(x,y){
  const p=degreePt(x,y);
  assert.ok(cityBarrier(...p,cityFloor(...p,.215)),'walk through '+[x,y]);
  rejections++;
}
for(const [i,[a,b]]of timberDoors.entries()){
  const e=[.523,6.451,8.59,17.813,19.661,28.923][i];
  const u=.5*(a+b);
  for(const d of [-.081,0,.081]){
    route('townhome '+i,[[e+d,-1.978],[e+d,.867],[u+d,.877],[u+d,1.042]]);
    hit(u+d,1.161);
  }
}
for(const [l,r]of pierLimits)for(const z of [.103,.551,1.173]) hit((l+r)/2,z);
for(const [l,r]of patioBounds)for(let k=0;k<=16;k++)hit(l+(r-l)*k/16,.316);
for(const d of [-.224,0,.224]){
  const m=.5*(lobbyDoor[0]+lobbyDoor[1])+d;
  route('south entrance',[[37.917,-1.103],[36.621,1.711],[36.073,m],[35.359,m]]);
  hit(35.107,m);
  for(const y of [20.034+d,26.357+d]){
    route('garage',[[38.286,y],[33.347,y]]);hit(33.136,y);
  }
}
route('west side',[[.459,-1.049],[36.812,-1.049]]);
route('south lane',[[37.782,-1.936],[37.782,31.827]]);
route('east lane',[[37.782,31.884],[.367,31.884]]);
route('north return',[[.736,31.845],[1.523,30.491],[1.829,28.917]]);
hit(1.815,28.655);
for(const [x,y]of degreeLot)assert.ok(Number.isFinite(x+y));
console.log({traces,samples,rejections,jump});
