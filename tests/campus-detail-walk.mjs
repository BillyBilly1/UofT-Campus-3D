// Check the real movement controller, with the actual static colliders and
// navigation graph. Don't teleport across a wall to test a door landing.
import assert from 'node:assert/strict';
import { Controller } from '../src/simulation/controller.js';
import { collegeBase } from '../src/simulation/campus/locations.js';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { hallSteps, wilsonDoors, northLevel } from '../src/simulation/campus/north-walk.js';
import { robartsLevel, labStair, lectureStair } from '../src/simulation/campus/robarts.js';
const unpack = k => gunzipSync(Buffer.from(readFileSync('data/Campus/'+k+'.js','ascii').split('"')[1],'base64'));
const b=unpack('sites');
const w=new Controller('Campus');
w.colliders(new Float32Array(b.buffer,b.byteOffset+4,b.readUInt32LE()*4));
w.install(unpack('paths'),1);
w.install(unpack('guide'),0);
const only=process.argv[2] ?? '.';
let steps=0,landings=0,trips=0;
const failed=[];
const gate=[496.93,43.8];
function route(name,start,points){
  if(!new RegExp(only,'i').test(name))return;
  const ok=typeof start==='number'?w.jump(start-1):w.land({x:start[0],y:start[1],yaw:0,pitch:0},1.635);
  if(!ok){failed.push(name+' failed to land');return;}
  const origin=Array.from(w.step(0,0,0).slice(0,2));
  const track=points.concat(points.slice(0,-1).reverse(),[origin]);
  let furthest=0;
  for(const [x,y,level] of track){
    for(let i=0;i<=230;i++){
      const [u,v,h,yaw]=w.step(0,0,0);
      assert([u,v,h].every(Number.isFinite));
      const d=Math.hypot(x-u,y-v);
      if(d<0.06){
        if(level!==undefined){
          const ground = robartsLevel(u,v) ?? northLevel(u,v,false);
          if(Math.abs(ground-level)>0.004) failed.push(name+" wrong level at "+[u,v,ground]);
          landings++;
        }
        furthest=Math.max(h,furthest);
        break;
      }
      if(i===230){
        failed.push(name+' stopped at '+[u,v,h].map(j=>j.toFixed(3))+' toward '+[x,y]);
        return;
      }
      w.look(Math.atan2(y-v,x-u)*180/Math.PI-yaw,0);
      w.step(Math.min(0.057,d/1.68),1,0);
      steps++;
    }
  }
  trips++;
  console.log(name,'return to',origin.map(x=>x.toFixed(2)).join(','),'max eye',furthest.toFixed(3));
}
route('Wright St George lecture doors',345,[[428.779,159.417],[422.766,159.338],[419.526,159.338,lectureStair.top]]);
route('Wright north entrance',346,[[359.63,165.114],[359.361,162.979],[359.337,157.503,labStair.top]]);
route('Wright Harbord ramp',[377.814,165.109],[[377.858,158.942],[371.388,158.942],[364.373,158.942],[359.75,158.942,labStair.top],[359.4,157.502,labStair.top]]);
route('Wright auditorium return',[392.117,165.164],[[401.466,165.27],[403.494,166.297]]);
route('Wilson street arch',32,[[477.547,43.806],[488.1,43.8],gate]);
for (const [i,c] of wilsonDoors.entries()) {
  const mid=[496.93,c];
  const pts=[gate];
  if(Math.abs(c-43.8)>20)pts.push([496.93,(c+43.8)/2]);
  route('Wilson west court '+(i+1),33,[...pts,mid,[493.79,c],[492.476,c,1.37]]);
}
route('Wilson south court',33,[gate,[496.93,26],[496.93,14.302],[509.658,14.302],[509.658,10.966,1.37]]);
route('Wilson north court',33,[gate,[496.93,59],[496.93,73.659],[502.704,73.659],[502.704,77.121,1.37]]);
route('Ferguson lawn',33,[gate,[496.93,59],[496.93,73.659],[510.06,73.659],[510.06,77.39]]);
route('Ferguson east',collegeBase+4,[[547.8,hallSteps.y],[544.041,hallSteps.y],[hallSteps.x+0.811,hallSteps.y,hallSteps.top]]);
route('Ferguson south windows',collegeBase+5,[[514.241,73.671],[521.638,73.572],[521.638,76.982]]);
route('Warren Harbord entrance',collegeBase+1,[[195.374,191.159],[195.564,187.761],[195.539,185.427]]);
route('Warren Spadina entrance',collegeBase+2,[[170.541,137.761],[172.714,138.665],[173.481,139.164]]);
// Walk around the surveyed concrete pier. The return at y=117.54
// separates the western fan of glazing from the doors on the east.
route('Warren west to east around south pier',collegeBase+3,[
  [233.539,114.841],[233.455,118.721],[233.916,119.573],[237.841,120.461],
  [240.253,121.437],[243.465,120.722],[245.114,119.331],[245.357,117.648],[246.43,114.377],
]);
route('Morrison St George',35,[[471.767,106.258],[477.124,106.258],[481.38,106.258]]);
route('Morrison rear',[550.398,99.873],[[542.613,99.913],[529.868,99.913],[516.712,99.913],[508.243,99.913]]);
route('Morrison north walk',[551.173,120.591],[[550.47,121.953],[547.417,121.973],[537.889,120.614],[521.974,120.623],[504.617,120.571],[487.797,120.698],[478.178,120.661]]);
for (const x of [709.853,721.831]) {
  // Turn from the cross-walk onto both raised lawns and back.
  route('Trinity bank '+x,[x,261.916],[[x,260.813],[x,258.972],[x,257.377]]);
}
// Walk the west service lane, round its projection and approach both
// loading bays. The north end joins the existing west garden path.
route('Trinity west lane',[660.91,302.012],[
  [660.91,313.191],[660.91,325.483],[658.013,326.941],[654.512,326.941],
  [654.512,333.126],[654.511,338.144],[661.936,338.811],[661.931,348.633]
]);
route('Trinity loading south',[660.86,322.11],[[659.47,325.231],[659.469,327.945]]);
route('Trinity loading north',[660.821,342.634],[[662.63,339.55],[662.63,337.393]]);
route('Trinity Hoskin',122,[[715.948,252.531],[715.92,262.961],[715.9,274.497],[715.9,287.587],[715.89,300.071]]);
route('Robarts Common',121,[[331.4,283],[331.542,287.072],[331.559,287.547],[331.54,293.7],[331.474,304.161],[331.65,312.48]]);
console.log(trips,'round trips',steps,'controller steps',landings,'stair landings');
assert(trips>0,failed.join(' '));
assert.deepEqual(failed,[]);
