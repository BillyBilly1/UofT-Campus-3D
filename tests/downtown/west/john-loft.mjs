// Independent of generated data. Both directions use the combined
// controller, including inherited street and parcel obstructions.
import assert from 'node:assert/strict';
import {loftPoint,toLoft,threshold180,underRoof,condensers180} from '../../../src/world/campus/downtown/west/john-loft-plan.js';
import {cityBarrier,cityFloor} from '../../../src/simulation/campus/downtown/streets.js';
let traces=0,samples=0,rejections=0,jump=0;
function route(name,path){
  for(let line of [path,path.toReversed()]){
    let h=cityFloor(...loftPoint(...line[0]),.215);
    for(let i=1;i<line.length;i++){
      const [u,v]=line[i-1],[a,b]=line[i],n=Math.ceil(Math.hypot(u-a,v-b)/.0187);
      for(let j=0;j<=n;j++){
        const x=u+(a-u)*j/n,y=v+(b-v)*j/n;
        const p=loftPoint(x,y),[s,t]=toLoft(...p);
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
  const p=loftPoint(x,y);
  assert.ok(cityBarrier(...p,cityFloor(...p,.215)),'walk through '+[x,y]);
  rejections++;
}
for(const [i,[l,r,a,b]]of threshold180.entries())for(const d of [-.391,0,.391]){
  const u=(l+r)/2+d;
  route('portal '+i,[[u,-1.293],[u,a],[u,b-.269]]);
  assert.ok(Math.abs(cityFloor(...loftPoint(u,b-.268),.215)-.224)<.001);
  hit(u,b-.133);hit(u,b+.324);
}
for(const [u,w,l,r]of condensers180){
  for(let t of [l+.091,(l+r)/2,r-.175])for(let du of [-.23,0,.23])hit(u+du,t);
}
for(let t of underRoof)hit(35.591,t);
for(let u of [34.396,34.422,34.46]){
  route('north alley',[[u,-.925],[u,34.663]]);
}
for(let t of [35.239,35.612])route('Cayley Lane',[[-4.451,t],[37.61,t]]);
for(let x of [-2.581,-3.116])route('back lane',[[x,-.735],[x,35.606]]);
for(let y of [-1.196,-1.544])route('John St',[[.084,y],[34.632,y]]);
console.log({traces,samples,rejections,jump});

