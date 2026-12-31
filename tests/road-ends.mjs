import assert from 'node:assert/strict';
import { caps } from '../tools/roads/checks.js';
import { fans } from '../tools/roads/registration.js';

// Projected and turned in a distant cell. Deviation in sample spacing
// must not hide the same end behind a change of tessellation.
const x=1345.16,y=-929.74;
let cases=0;
for (const n of [4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,24,25,26,27,28,30,31,32,33,36,40,48,60,64,80,96,128]) {
  for(const strength of [0,.07,.14]){
    const point=(d)=>{
      const a=d+strength*Math.sin(2*d),u=3*Math.cos(a),v=4.5*Math.sin(a);
      return [Math.fround(x+.8*u+.6*v),Math.fround(y-.6*u+.8*v)];
    };
    const half=Array.from({length:n+1},(_,i)=>point(i*Math.PI/n));
    const full=Array.from({length:n},(_,i)=>point(i*2*Math.PI/n));
    const desc=n+' at '+strength;
    function atCentre(rows) {
      return rows.some(q=>Math.hypot(q.x-x,q.y-y)<.01);
    }
    function mesh(ring,closed,ear=false) {
      const set=fans(),hits=[];
      if (!ear) {
        for(let i=ring.length-2+Number(closed);i>=0;i--)
          set.edge('surface',x,y,...ring[i],...ring[(i+1)%ring.length]);
      } else {
        for(let i=1;i<ring.length-1;i++) {
          const face=[ring[0],ring[i],ring[i+1]];
          for(let k=0;k<3;k++)set.edge('surface',...face[k],...face[(k+1)%3],...face[(k+2)%3]);
        }
      }
      set.audit((type,x,y)=>hits.push({type,x,y}));
      return atCentre(hits);
    }
    function shared(level){
      const set=fans(),hits=[];
      function face(id,z,a,b,c){
        for(const [u,v,w] of [[a,b,c],[b,c,a],[c,a,b]])set.edge(id,...u,...v,...w,z,z);
      }
      for(let i=0;i<n;i++) {
        const first=i<n/2;
        face(first?'east':'west',first?0:level,[x,y],half[i],half[i+1]);
      }
      // One approach edge along a diameter, two spokes on its other side.
      const offset=([u,v])=>[u-10.2,v-13.6];
      face('east',0,half[n],offset(half[n]),offset(half[0]));
      face('east',0,half[n],offset(half[0]),half[0]);
      set.audit((type,x,y,id,details)=>hits.push({x,y,...details}));
      return atCentre(hits);
    }
    assert(mesh(half,false),'open fan '+desc);
    if(n>=5) {
      assert(shared(0),'split-owner end '+desc);
      assert(!shared(3.75),'separate decks '+desc);
      assert(atCentre([...caps(half,true)]),'open boundary '+desc);
      assert(atCentre([...caps(full)]),'disc '+desc);
      assert(mesh(full,true),'closed fan '+desc);
      assert(mesh(full,true,true),'ear clipped '+desc);
      assert(!atCentre([...caps(full.toReversed())]),'island '+desc);
      assert(!atCentre([...caps(full.map(([x,y],i)=>[x+(i%2?.47:0),y]))]),'irregular lot '+desc);
    }
    const middle=Math.floor(n/2);
    const broken=half.slice(middle).concat(half.slice(0,middle));
    assert(!atCentre([...caps(broken,true)]),'disconnected '+desc);
    assert(!atCentre([...caps(half.toReversed(),true)]),'concavity '+desc);
    cases++;
  }
}
// A genuine rounded corner is a 90 degree turn without a diameter.
const quarter=Array.from({length:18},(_,i)=>[x+6*Math.cos(i*Math.PI/34),y+6*Math.sin(i*Math.PI/34)]);
assert.equal([...caps(quarter,true)].length,0);
console.log({endTessellations:cases});

// A second roadway may pass above a rim. Check both directions of
// the error: suppressing the lower layer and joining two quarter-turns
// across a gap in Z. Include a 24 mm step between finishes at a curb.
let layers=0;
for (const n of [4,6,8,10,12,16,20,24,32,40]) {
  for (const next of [.14,.164,.64,4.24]) for (const split of [false,true]) {
    for (const frame of [false,true]) {
      const set=fans(), hits=[];
      const node=(i,z,outer=false)=>{
        const t=i*Math.PI/(2*n), c=Math.cos(t), s=Math.sin(t);
        const k=outer?1.7/Math.max(Math.abs(c),Math.abs(s)):1;
        return [834+4*k*c,6+3*k*s,z].map(Math.fround);
      };
      const face=(id,a,b,c)=>{
        for(const [p,q,r] of [[a,b,c],[b,c,a],[c,a,b]])
          set.edge(id,p[0],p[1],q[0],q[1],r[0],r[1],q[2],r[2],p[2]);
      };
      for(let i=0;i<(frame?4:2)*n;i++){
        const z=frame||i<n?.14:next;
        face(split&&!frame&&i>=n?'B':'A',[834,6,z],node(i,z),node(i+1,z));
        if(frame){
          const id=split?'B':'A', a=node(i,next),b=node(i+1,next);
          face(id,a,node(i,next,true),node(i+1,next,true));
          face(id,a,node(i+1,next,true),b);
        }
      }
      set.audit((kind,x,y,id,d)=>{
        if(Math.hypot(x-834,y-6)<.1 && Math.abs(d.r+d.s-7)<.2)hits.push(d);
      });
      assert.equal(hits.length>0,frame?next!==.14:next===.14,JSON.stringify({n,next,split,frame,hits}));
      ++layers;
    }
  }
}
console.log('Grade-separated corner and road-frame mutations',layers);
