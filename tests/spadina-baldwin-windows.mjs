// Independent checks against the real local coordinates of the storefronts.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {supply} from '../src/engine/geometry/input.js';
import {beginDistrict} from '../src/world/campus/core/district.js';
import {scene} from '../src/engine/geometry/context.js';
import {counters} from '../src/world/campus/spadina-link/market-limits.js';
import {marketLots} from '../src/world/campus/spadina-link/market-perimeter.js';
import {baldwin} from '../src/world/campus/spadina-link/baldwin-row.js';
import {kensington} from '../src/world/campus/spadina-link/kensington-west.js';
import {woofTable,woofBar,woofGrill,woofPass,woofDrinks,curry,fruit,taqueria} from '../src/world/campus/spadina-link/baldwin-kitchen.js';
import {cheeseCase,blackbird,goldenPatty} from '../src/world/campus/spadina-link/baldwin-bakery.js';
import {freshMeat,chef,locker,grocer} from '../src/world/campus/spadina-link/baldwin-displays.js';
for(const path of ['Campus/materials.txt','Campus/pbr/layers.tsv'])supply(path,readFileSync('assets/'+path));
beginDistrict();
const failed=[];
let sum=0,count=0;
const point=({p,rgb})=>[p.x,p.y,p.z,rgb].join(',');
for(const [id,edges]of [[140105,[4,6,8,10,12,17]],[140602,[17,21]]]){
  const [h,shape]=marketLots[id];
  for(const i of edges){
    const [x,y]=shape[i],[u,v]=shape[i+1];
    for(const e of counters(id,i,Math.hypot(x-u,y-v))){
      const {no,l,r,a,b}=e;
      const start=scene.v.length;
      (id===140105?baldwin:kensington)(e,h);
      const outer=new Set();
      for(let j=start;j<scene.v.length;j++)outer.add(point(scene.v.at(j)));
      function check(fn,start,end,z,t,depth=2.68){
        const k=scene.v.length;
        fn(start,end,z,t);
        const n=scene.v.length;
        const min=[1e3,1e3,1e3],max=[-1e3,-1e3,-1e3];
        const cols=new Set();
        let flat=0,missing=0,unlit=0,tall=0;
        for(let j=k;j<n;j+=3){
          const tri=[0,1,2].map(m=>scene.v.at(j+m));
          const [p,q,v]=tri.map(f=>f.p);
          const norm=q.sub(p).cross(v.sub(p));
          if(norm.len()<1e-9)flat++;
          if(Math.max(p.z,q.z,v.z)>1.5)tall++;
          if(norm.x*tri[0].n.x+norm.y*tri[0].n.y+norm.z*tri[0].n.z<0)unlit++;
          for(const v of tri){
            const {x,y,z}=v.p;
            if(!outer.has(point(v)))missing++;
            cols.add(v.rgb);
            [x,y,z].forEach((a,k)=>{min[k]=Math.min(min[k],a);max[k]=Math.max(max[k],a)});
          }
        }
        const lo=[start,.119,z],hi=[end,depth,t];
        const valid=!flat&&!missing&&!unlit&&cols.size>=7&&tall>36&&min.every((p,i)=>p>=lo[i]-.0001&&max[i]<=hi[i]+.0001)&&max[1]-min[1]>.93;
        sum+=(n-k)/3;count++;
        const label=no+' '+fn.name+' '+(start<a?'L':'R');
        console.log(label,(n-k)/3,'triangles',cols.size,'colours',min[1],max[1],max[2],valid?'OK':'FAIL');
        if(!valid)failed.push({label,flat,missing,unlit,min,max,lo,hi});
      }
      if(no==='182')check(cheeseCase,l+.192,a-.092,.767,3.047,2.637);
      else if(no==='180')check(curry,l+.312,a-.045,.618,2.91,2.637);
      else if(no==='178'){check(fruit,l+.134,a,.376,2.919,2.637);check(taqueria,b,r-.172,.661,2.919,2.637)}
      else if(no==='185'){
        check(woofTable,l+2.081,l+4.336-.134,.827,2.934);
        check(woofBar,l+4.336+.184,l+8.155-.134,.805,2.934);
        check(woofGrill,l+8.155+.163,a-.134,.472,2.934);
        check(woofPass,b+.109,r-4.112-.134,.967,2.934);
        check(woofDrinks,r-4.112+.171,r-.134,.456,2.934);
      }else{
        const [fn,z,t]={184:[grocer,.394,2.893],176:[freshMeat,.594,2.837],174:[locker,.594,2.837],172:[blackbird,.266,2.912],170:[chef,.446,2.841],187:[goldenPatty,.514,2.844]}[no];
        check(fn,l+.173,a-.173,z,t);
        if(no!=='187')check(fn,b+.173,r-.173,z,t);
      }
    }
  }
}
console.log(count,'windows',sum,'triangles');
assert.equal(count,20);
assert.deepEqual(failed,[]);
