import {joinStrips} from '../tools/outline-strips.js';
import assert from 'node:assert/strict';
const rect=([a,b,c,d],m=32777,origin=3)=>[...a,...b,...c,m,origin,...a,...c,...d,m,origin];
const page=(...panels)=>[-32768,2,...panels.flat()];
const r=(p,i)=>[...p.slice(i),...p.slice(0,i)];
const add=(l,u)=>l.map((v,k)=>v+u[k]);
const verify=(p,q,n)=>{
 const a=page(rect(p),rect(q));
 assert.equal(joinStrips(a),2);
 assert.deepEqual(a,page(rect(n)));
};
const stop=(...panels)=>{
 const a=page(...panels),copy=a.slice();
 assert.equal(joinStrips(a),0);
 assert.deepEqual(a,copy);
};
for(const v of [[5,4,0],[3,-5,4],[0,0,7],[-5,0,3]]){
 const p=[-3006,180,721],u=[-13,2,7];
 const a=p,b=add(a,u),c=add(b,v),d=add(a,v);
 const e=add(b,u.map(z=>z*3)),f=add(e,v);
 const x=[a,b,c,d],y=[b,e,f,c],merged=[a,e,f,d];
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){
   verify(r(x,i),r(y,j),r(merged,i));
   verify(r(x.toReversed(),i),r(y.toReversed(),j),r(merged.toReversed(),i));
   stop(rect(r(x,i)),rect(r(y.toReversed(),j)));
 }
 for(const [m,o] of [[9,3],[32777,4],[65535,3]])stop(rect(x),rect(y,m,o));
 stop(rect(x),rect([b,add(e,[0,1,0]),add(f,[0,1,0]),c]));
 stop(rect(x),rect([b,e,add(f,[0,0,1]),c]));
 stop(rect(x),rect([b,a,d,c]));
 stop(rect(x),rect([b,add(e,u.map(z=>z*100)),add(f,u.map(z=>z*100)),c]));
 stop(rect(x),rect(x));
}
console.log('All 128 oriented strip pairs and folded, partial, reversed, overlapping, length and flag controls passed');
