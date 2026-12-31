// EOR 43561. The cadastral line crosses the Gospel Church annex.
// Follow the actual space between the two walls and preserve both.
import assert from 'node:assert/strict';
import {load} from './access-audit.mjs';
import {playable,blocked} from '../src/simulation/campus/scene.js';
import {beverleyLane,beverleyLaneZ} from '../src/simulation/spadina-beverley.js';
import {cecilExtension} from '../src/world/spadina/corridor-lots.js';
import {east,north} from '../src/simulation/spadina-origin.js';

const {sim,height}=load('Campus');
let samples=0,deckChecks=0,area=0,maxStep=0;
for(const q of beverleyLane){
  const [[x,y],[u,v],[a,b]]=q.ring;
  const z=beverleyLaneZ((x+u+a)/3,(y+v+b)/3);
  assert(Math.abs(z-q.heights.reduce((a,b)=>a+b)/3)<1e-7,'lane plane near '+[x,y]);
  for(const rounded of [false,true]){
    const [[x,y],[u,v],[a,b]]=q.ring.map(([x,y])=>rounded?
      [Math.fround(Math.fround(x-east)+east),Math.fround(Math.fround(y-north)+north)]:[x,y]);
    const size=((u-x)*(b-y)-(v-y)*(a-x))/2;
    assert(size>1e-7,'lane triangle '+[x,y]);
    if(!rounded)area+=size;
  }
}
assert(area>1133&&area<1134,'EOR 43561 including the loading return');
if(cecilExtension){
  // Only the assembled district imports the downtown ground survey.
  const {decks}=await import('../src/world/campus/downtown/streets/decks.js');
  // The city mesh splits long edges at T junctions and snaps to a 3 mm
  // grid. Compare polygon coverage, not the three vertex identities. The
  // 2.2 mm bound is the same as downtown/streets/lane-profile.js.
  const {ShapeUtils,Vector2}=await import('three');
  const {difference}=await import('../src/world/spadina/corridor-lots.js');
  const survey=beverleyLane.filter(q=>q.index>=2).map(q=>q.ring);
  const side=([a,b],[x,y],[u,v])=>(x-a)*(v-b)-(y-b)*(u-a);
  const size=poly=>Math.abs(poly.slice(2).reduce((s,p,i)=>s+side(poly[0],poly[i+1],p),0))*.5;
  const bounds=poly=>{
    const x=poly.map(p=>p[0]),y=poly.map(p=>p[1]);
    return [Math.min(...x),Math.min(...y),Math.max(...x),Math.max(...y)];
  };
  const near=([a,b,c,d],[l,q,r,t])=>l<c+.0022&&r>a-.0022&&q<d+.0022&&t>b-.0022;
  const region=bounds(survey.flat());
  // A convex hull of inscribed 16-gons cannot admit any point farther
  // than 2.2 mm, even at a sharp vertex. Its inradius covers sqrt(2)*1.5 mm.
  const circle=Array.from({length:16},(_,i)=>[.0022*Math.cos(i*Math.PI/8),.0022*Math.sin(i*Math.PI/8)]);
  function expanded(points){
    const ring=points.flatMap(([x,y])=>circle.map(([u,v])=>[x+u,y+v]));
    ring.sort(([x,y],[u,v])=>x-u||y-v);
    const arc=path=>{
      const out=[];
      for(const p of path){
        while(out.length>1&&side(out.at(-2),out.at(-1),p)<=0)out.pop();
        out.push(p);
      }
      out.pop();
      return out;
    };
    return [...arc(ring),...arc(ring.reverse())];
  }
  const lanes=[],adjacent=[];
  for(const [kind,paths] of decks){
    if(!near(region,bounds(paths[0])))continue;
    const rings=paths.map(r=>r.map(([x,y])=>new Vector2(x,y)));
    const indices=ShapeUtils.triangulateShape(rings[0],rings.slice(1));
    const verts=rings.flat().map(p=>p.toArray());
    for(const ids of indices){
      const tri=ids.map(i=>verts[i]);
      if(side(...tri)<0)tri.reverse();
      if(size(tri)<1e-12)continue;
      (kind==='lane'?lanes:adjacent).push({tri,box:bounds(tri)});
    }
  }
  function subtract(parts,masks,pad=false){
    for(const mask of masks){
      parts=parts.flatMap(poly=>{
        if(!near(bounds(poly),mask.box))return [poly];
        const cut=pad?(mask.pad??=expanded(mask.tri)):mask.tri;
        return difference(poly,cut).filter(p=>size(p)>1e-10);
      });
      if(!parts.length)break;
    }
    return parts;
  }
  // The outermost vertex also meets the west side of the existing
  // Beverley sidewalk. Require all residuals to be physically backed
  // by another surveyed deck or the same quantised public edge.
  const {linkRoads}=await import('../src/simulation/spadina-corridor.js');
  const {sectionAt}=await import('../src/simulation/spadina.js');
  const road=linkRoads.find(r=>r.name==='Beverley St');
  let snapped=0,apron=0;
  for(const ring of survey){
    const rest=subtract([ring],lanes);
    snapped+=rest.reduce((s,r)=>s+size(r),0);
    const left=subtract(rest,lanes,true);
    assert(!left.length,'EOR 43561 outside lane near '+left[0]?.[0]);
    for(const part of subtract(rest,adjacent)){
      for(const [x,y] of part){
        const [c,r,w]=sectionAt(road,y);
        assert(Math.abs(x-(c-r-w))<=.0022,'EOR 43561 uncovered at '+[x,y]);
      }
      apron+=size(part);
    }
  }
  console.log('EOR 43561 downtown coverage',{facets:survey.length,snapped,apron});
}
for(const [route,path] of [
  ['Huron mouth',[[308.27,-910.21],[342.843,-909.787],[491.78,-909.456]]],
  ['church',[[342.843,-909.787],[342.99,-931.91],[337.3,-931.91],[333.04,-931.852]]],
  ['Beverley',cecilExtension?[[468,-909.58],[498,-909.456]]:
    [[410,-909.456],[432,-909.06],[440,-908.641],[487.92,-908.615],
      [490,-907.61],[493,-907.51],[497,-907.11]]]
]){
  for(const side of [-.22,0,.22]){
    let prev;
    for(let i=1;i<path.length;i++){
      const [a,b]=path[i-1],[c,d]=path[i],l=Math.hypot(c-a,d-b),count=Math.ceil(l/.05);
      for(let j=0;j<=count;j++){
        const x=a+(c-a)*j/count-(d-b)*side/l,y=b+(d-b)*j/count+(c-a)*side/l;
        const z=height(x,y,prev),deck=beverleyLaneZ(x,y);
        const at=route+' near '+[x,y,z];
        assert(playable(x,y)&&!blocked(x,y,sim.sim.boxes,prev??z),at);
        if(deck!==undefined){assert(Math.abs(z-deck)<.014,at+' surface '+deck);deckChecks++;}
        if(prev!==undefined)maxStep=Math.max(maxStep,Math.abs(z-prev));
        assert(prev===undefined||Math.abs(z-prev)<.035,at+' after '+prev);
        prev=z;
        samples++;
      }
    }
  }
}
console.log({samples,deckChecks,area,maxStep});
