// Reproduce the open sightline left of the 501 bed in D50 frames
// focus50-S189-1 and -2. Use the generated faces in the Chinatown
// survey frame and their Float32 Campus copy, not a ground-height API.
import assert from 'node:assert/strict';
import {queenRailReturn} from '../src/world/chinatown/spadina-south/queen-rail-return.js';
import {scene} from '../src/engine/geometry/context.js';
import {east,north} from '../src/simulation/spadina-origin.js';
scene.currentCity={lights:[]};
queenRailReturn();
assert.equal(scene.obstacles.length,0);
for(const [dx,dy] of [[0,0],[east,north]]){
  const at=i=>{
    const {x,y,z}=scene.v.at(i).p;
    return [Math.fround(x+dx),Math.fround(y+dy),Math.fround(z)];
  };
  const support=[], lip=[];
  let area=0;
  for(let i=0;i<scene.v.length;i+=3){
    const t=[at(i),at(i+1),at(i+2)];
    const [[x,y],[a,b],[c,d]]=t;
    if(!t.every(p=>Math.abs(p[2]+.009)<1e-7)){
      if(t.every(p=>p[2]<-.008)&&t.some(p=>p[2]<-.027))lip.push(t);
      continue;
    }
    const cross=(a-x)*(d-y)-(b-y)*(c-x);
    assert.ok(cross>0,'ground must face up');
    area+=cross*.5;
    support.push(t);
  }
  assert.ok(Math.abs(area-235.83*274)<.01,'wrong extent or duplicate cover');
  function count(u,v,faces=support){
    const px=u+dx,py=v+dy;
    return faces.filter(([[x,y],[a,b],[c,d]])=>
      (a-x)*(py-y)>=(b-y)*(px-x)-1e-8&&
      (c-a)*(py-b)>=(d-b)*(px-a)-1e-8&&
      (x-c)*(py-d)>=(y-d)*(px-c)-1e-8).length;
  }
  let grid=0,rays=0,misses=0;
  for(let u=296.013;u<531.83;u+=1.369)
    for(let v=-713.917;v< -440;v+=1.283){
      assert.ok(count(u,v)>0,'uncovered at '+[u,v]);grid++;
    }
  // Sweep downward rays away from the road over both camera positions.
  // Removing the new section must bring back holes even though the
  // pavement and rail geometry are otherwise unchanged.
  for(const [x,y,z]of [[410.981,-1453.548,1.748],[417.685,-1460.223,1.785]])
    for(let i=0;i<70;i++){
      const u=299+i*2.71,v=-471+i*.276;
      const h=z+.009,D=[u+east-x,v+north-y,-h],t=(-.009-z)/D[2];
      const X=x+D[0]*t-east,Y=y+D[1]*t-north;
      assert.ok(count(X,Y)>0);
      if(!count(X,Y,support.filter(q=>q.some(p=>p[0]-dx>344.01))))misses++;
      rays++;
    }
  for(const [x,y] of [[295.991,-478],[531.84,-460],[312,-439.99],[319,-714.01]])
    assert.equal(count(x,y),0,'extends over adjacent tile');
  assert.equal(lip.length,22);
  assert.ok(misses>=30,'negative control failed');
  console.log({frame:dx?'Campus':'Chinatown',area,grid,rays,negative:misses});
}
