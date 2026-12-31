// Independent doorway planes for The Fashion Building, both frame origins.
// Sample open approaches, actual door hardware and the new street tree bed.
import {pathToFileURL} from 'node:url';
import {load} from './access-audit.mjs';
import {bodyRadius} from '../src/simulation/barriers.js';
import {east,north} from '../src/simulation/spadina-origin.js';
import assert from 'node:assert/strict';
export function checkFashion(pass,dx=0,dy=0) {
  let tracks=0,obstacles=0,failed=0;
  const jobs=[];
  for(const [name,x,y] of [['stone',-23.060509,-625.960472],['art',-23.585616,-616.737971]]){
    const pt=(u,v)=>[x+dx-.009225798*u+.999957441*v,y+dy+.999957441*u+.009225798*v];
    const clear=(u,v)=>pass(...pt(u,v));
    for(let i=-60;i<=60;i++){
      const u=i*.01;
      let l=0,h=1.42;
      for(let k=0;k<22;k++){
        const t=(l+h)/2;
        if(clear(u,t))h=t;
        else l=t;
      }
      // A 51 mm rail spans both leaves. The two seven-sided pulls
      // project farther forward. Their tangent varies with approach.
      let expected=bodyRadius+.051;
      for(const s of [-1,1]){
        for(let j=0;j<7;j++){
          const t=j*2*Math.PI/7;
          const delta=s*.161-.023*Math.cos(t)-u;
          if(Math.abs(delta)<bodyRadius)
            expected=Math.max(expected,.142+.023*Math.sin(t)+Math.sqrt(bodyRadius**2-delta**2));
        }
      }
      if(Math.abs(h-expected)>.0028||clear(u,-.086)||!clear(u,h+.008)||!clear(u,3.56)){
        if(jobs.length<8)jobs.push({name,u,h,expected});
        failed++;
      }
      tracks++;
    }
  }
  for(let i=-7;i<=7;i++){
    const y=dy-624.464+.091*i;
    for(const side of [1,-1]){
      if(pass(dx-17.83+side*.612,y)||!pass(dx-17.83+side*.89,y))failed++;
      obstacles+=2;
    }
  }
  console.log({tracks,obstacles,failed,jobs});
  assert.equal(failed,0);
}
if(import.meta.url===pathToFileURL(process.argv[1]).href)for(const name of ['Chinatown','Campus']){
  const {pass}=load(name);
  checkFashion(pass,...(name==='Campus'?[east,north]:[0,0]));
}
