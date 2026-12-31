import assert from 'node:assert/strict';
import {prepare} from '../tools/source.js';
import {scene} from '../src/engine/geometry/context.js';
import {beginDistrict} from '../src/world/chinatown/core/district.js';
import {westCourtyards} from '../src/world/chinatown/spadina-south/vanauley-walk.js';
import {grounds} from '../src/world/chinatown/spadina-south/forecourts.js';
import {cameron} from '../src/world/chinatown/spadina-south/cameron.js';
import {surface} from '../src/simulation/chinatown/scene.js';
import {east,north} from '../src/simulation/spadina-origin.js';
import {linkFloor} from '../src/simulation/spadina-corridor.js';

prepare('Chinatown');
beginDistrict();
const side=(a,b,x,y)=>(b.x-a.x)*(y-a.y)-(b.y-a.y)*(x-a.x);
let count=0,peak=0;
function verify(build,areas){
  const first=scene.v.length;
  build();
  const top=[];
  for(let i=first;i<scene.v.length;i+=3){
    const a=scene.v.at(i).p;
    if(a.z<.07||a.z>.275)continue;
    const b=scene.v.at(i+1).p,c=scene.v.at(i+2).p;
    if(Math.abs(a.z-b.z)>.00001||Math.abs(a.z-c.z)>.00001||side(a,b,c.x,c.y)<.2)continue;
    top.push([a,b,c]);
  }
  for(const [l,b,r,t] of areas)for(let x=l+.137;x<r;x+=.46)for(let y=b+.117;y<t;y+=.39){
    let z=-Infinity;
    for(const [a,b,c] of top)
      if(side(a,b,x,y)>=-1e-7&&side(b,c,x,y)>=-1e-7&&side(c,a,x,y)>=-1e-7)z=Math.max(z,a.z);
    const h=surface(x,y),k=linkFloor(x+east,y+north);
    const gap=Math.max(Math.abs(z-h),Math.abs(z-k));
    assert(gap<.023,'yard surface '+[x,y,z,h,k]);
    count++;
    peak=Math.max(peak,gap);
  }
}
verify(grounds,[[53.2,-380.5,151,-347.42]]);
verify(cameron,[[-272.8,-294.91,-225.23,-293.27],[-272.8,-292.8,-225.23,-286.25],[-272.8,-285.9,-225.23,-284.31]]);
verify(westCourtyards,[
  [-193,-35,-175,-25],[-238,-25,-227,-22],[-230,-64,-225,-30],
  [-247,-76,-217,-72],[-219,-58,-187,-46],
  [-102,50.75,-92,61],[-107,65,-89,69],[-102,72,-91,91],
]);
assert(count>20000);
console.log('Market courts and Paul Lane walking levels',{count,peak});
