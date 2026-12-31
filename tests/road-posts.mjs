import assert from 'node:assert/strict';
import {postRings,postSites} from '../tools/roads/posts.js';

const orders=[[0,3,6],[3,0,6],[6,3,0],[3,6,0],[0,6,3],[6,0,3]];
const x=1604.116,y=-973.549;
function shaft({n=8,order=0,h=0,r=.095,close=true,cut=false,taper=.071,twist=false}={}){
  const scan=postRings(()=>h);
  function point(i,top){
    const a=.176+2*Math.PI*i/n,R=top?taper:r;
    return [x+R*Math.cos(a),y+R*Math.sin(a)+(twist&&i===1?.024:0),h+(top?7.42:.14)];
  }
  for(let i=0;i<n-Number(!close);i++){
    const p=Float32Array.from([...point(i,false),...point((i+1)%n,false),...point(i,true)]);
    const id=cut&&i%2?2:1;
    scan.add(id,p,...orders[order]);scan.add(id,p,...orders[5-order]);
  }
  return scan.finish();
}
const ways=[{kind:'service',x:x-9,y:y+.55,length:30,dx:1,dy:0,id:'lane-1',name:'Service lane'}];
const top={surface:true,exposed:true,z:.02,road:'R',city:false,lane:false};
function replay(rows,sample=()=>top,anchors=[],h=0,network=ways){
  const out=[];
  const stats=postSites(rows,network,sample,()=>h,(owner,u,v,detail,severity)=>{
    out.push({owner,u,v,...detail,severity});
  },anchors);
  assert.equal(out.length,stats.errors+stats.review);
  return {stats,out};
}
let variants=0;
for(const order of orders.keys())for(const n of [5,7,8,10,12,24])for(const h of [-1.75,0,4.44,20.25]){
  const rows=shaft({order,n,h});
  assert.equal(rows.length,1);
  const {out,stats}=replay(rows,()=>({...top,z:h+.02}),[],h);
  assert.equal(stats.errors,1);assert.equal(out[0].axis,'lane-1');assert.equal(out[0].sides,n);
  assert.ok(Math.hypot(out[0].u-x,out[0].v-y)<.0003);variants++;
}
for(const bad of [{n:4},{close:false},{cut:true},{twist:true},{r:.025},{r:.42}])assert.equal(shaft(bad).length,0);
const rows=shaft(),anchor={x,y,id:1234};
for(const sample of [
  ()=>({...top,surface:false}),()=>({...top,exposed:false}),
  (u,v)=>({...top,green:Math.hypot(u-x,v-y)<.18}),
  u=>({...top,exposed:u>x+.012}),
])assert.equal(replay(rows,sample).out.length,0);
assert.equal(replay(rows,()=>top,[],0,ways.map(w=>({...w,kind:'footway'}))).out.length,0);
assert.equal(replay(rows,()=>top,[],0,ways.map(w=>({...w,x:x+15}))).out.length,0);
// A solid pedestal can cover the inner ring with the roadway still visible outside.
const pedestal=replay(rows,(u,v)=>({...top,exposed:Math.hypot(u-x,v-y)>.71}));
assert.equal(pedestal.stats.errors,1);
const measured=replay(rows,()=>top,[anchor]);assert.equal(measured.stats.matched,1);
assert.equal(measured.stats.errors,0);assert.equal(measured.stats.review,1);
assert.equal(measured.out[0].pole,1234);
assert.equal(replay([],()=>top,[anchor]).stats.errors,1);
assert.equal(replay(rows,()=>({...top,surface:false}),[anchor]).stats.matched,1);
console.log('Road post variants',variants,'including reversed winding, elevated decks and offsets');

// A real leaning lamp has inclined end rings on both lengths. Permit
// rotation, winding and VBO reordering. Reject disjoint and incomplete
// castings even when the declared site is exactly at the foot.
const {jointedPosts}=await import('../tools/roads/posts.js');
function joint({angle=.01,slope=.0326,n=12,order=0,move=0,gap=0,trim=0,tear=0,twist=0,other=false,skip=0}={}){
  const site={x:x+move,y,id:1234},scan=jointedPosts([site],()=>.162);
  const c=Math.cos(angle),s=Math.sin(angle),length=Math.hypot(1,slope);
  const point=(h,r,i)=>{
    const u=Math.cos(2*Math.PI*i/n+.251)*r/length,v=Math.sin(2*Math.PI*i/n+.251)*r;
    return [x+(h*slope+u)*c-s*v,y+(h*slope+u)*s+c*v,h-slope*u];
  };
  for(const [owner,a,b,r,t] of [[1,.146,1.977,.181,.164],[other?2:1,1.976+gap,7.938,.164,.09]]){
    if(skip && (a<1?1:2)===skip)continue;
    for(let i=0;i<n-trim;i++){
      const p=point(a,r,i),q=point(a,r,i+1),u=point(b,t,i+twist),v=point(b,t,i+1+twist);
      scan.add(owner,Float32Array.from([...p,...q,u[0]+tear,u[1],u[2]]),...orders[order]);
      scan.add(owner,Float32Array.from([...q,...v,...u]),...orders[order]);
    }
  }
  return scan.finish([]);
}
let slants=0;
for(let order=0;order<6;order++)for(const n of [8,12,18])
  for(const slope of [.018,.03258,.042])for(const angle of [-1.67,.22,2.93]){
    const rows=joint({order,n,slope,angle});
    assert.equal(rows.length,1,JSON.stringify({n,order,angle,slope}));
    assert.equal(rows[0].segments,2);
    assert.equal(replay(rows,()=>top,[anchor]).stats.matched,1);
    slants++;
  }
for(const bad of [{other:true},{gap:.24},{move:.21},{trim:1},{skip:1},{skip:2},
                  {gap:.012},{gap:.024},{tear:.017},{tear:.08},{twist:3},{twist:6}])
  assert.deepEqual(joint(bad),[]);
console.log('Jointed post cases',slants,'+ 12 negative controls');
