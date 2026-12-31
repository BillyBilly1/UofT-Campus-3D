import {walkWidth} from '../../simulation/spadina-beverley.js';
import {courtPanels,packedTop} from './court-boundaries.js';
import {collegeBays} from '../../simulation/spadina-college-lane.js';
import {westApproaches} from './west-approaches.js';
import {wellRing,cellarRing,pit36} from '../../simulation/kensington-well.js';
// Parcel surfaces under the Oxford, Nassau and Baldwin front gardens.
// Cut a small convex tile at a time against the same linearly interpolated
// carriageway and walk widths used by paving.js. CPU construction only.
import {joinHeight} from '../../simulation/spadina.js';
import {V} from '../../engine/geometry/math.js';
import {emitQuad,M} from '../../engine/geometry/context.js';
import {linkRoads,cecilLane} from '../../simulation/spadina-corridor.js';

const grade = .137;
const concrete = new M(0x978f83,.0214), gravel = new M(0x817a70,.0213);
const edge = (a,b,p) => (b[0]-a[0])*(p[1]-a[1]) - (b[1]-a[1])*(p[0]-a[0]);

// Trapezoids are CCW. The 35 mm lap is under the outer sidewalk edge.
// No rectangular cut crosses either side of a skewed T-junction.
export function roadCuts(roads, extent=(r,w)=>r+w-.035) {
  const strips=[];
  for(const road of roads){
    const sides=road.points.map(([t,c,r,w])=>{
      const d=extent(r,w,road),f=extent(r,walkWidth(road,t,1,w),road);
      return road.north ? [[c-d,t],[c+f,t]] : [[t,c+f],[t,c-d]];
    });
    for(let i=1;i<sides.length;i++){
      const [[a,b],[c,d]]=sides.slice(i-1,i+1);
      const ring=[a,b,d,c],X=ring.map(p=>p[0]),Y=ring.map(p=>p[1]);
      strips.push({ring,l:Math.min(...X),r:Math.max(...X),b:Math.min(...Y),t:Math.max(...Y)});
    }
  }
  return strips;
}
// In standalone builds the Kensington apron remains beyond the old
// boundary. In a joined build the measured downtown lane owns that
// interval; remove the raised lot there, leaving the backing intact.
export const cecilExtension = true;
// A dropped drive has no concealed lip. End the raised court
// at its outer edge so the lap cannot surface across the ramp.
const cuts=roadCuts([...linkRoads,...westApproaches],(r,w,road)=>!w||road.returns?r+w:r+w-.035);
if(cecilExtension) {
  const edges=[[316.5,-552.300,-548.508],[324,-552.252,-548.574],
    [326,-552.23967,-548.5918]];
  for(let i=1;i<edges.length;i++){
    const [l,a,b]=edges[i-1],[r,c,d]=edges[i];
    cuts.push({l,r,b:Math.min(a,c),t:Math.max(b,d),ring:[[l,a],[r,c],[r,d],[l,b]]});
  }
}
import {arcadeCuts} from '../../simulation/spadina-arcade.js';
import {harmonyCut} from '../../simulation/harmony-well.js';
import {cityPosition} from '../../simulation/spadina-origin.js';
const pits=[wellRing,cellarRing,pit36,...arcadeCuts,harmonyCut.map(cityPosition)].map(ring=>{
  const xs=ring.map(p=>p[0]),ys=ring.map(p=>p[1]);
  return {ring,l:Math.min(...xs),r:Math.max(...xs),b:Math.min(...ys),t:Math.max(...ys)};
});
cuts.push(...pits,...collegeBays);
// Clip both tiled lots and any larger continuous backing in either frame.
export function belowWell(l,b,r,t,h,mat,dx=0,dy=0){
  let sheets;
  for(const c of pits){
    if(l+dx>=c.r||r+dx<=c.l||b+dy>=c.t||t+dy<=c.b)continue;
    sheets??=[[[l,b],[r,b],[r,t],[l,t]]];
    const hole=c.ring.map(([x,y])=>[x-dx,y-dy]);
    sheets=sheets.flatMap(poly=>difference(poly,hole));
  }
  if(!sheets)return false;
  for(const poly of sheets){
    for(let i=2;i<poly.length;i++){
      const p=k=>new V(...poly[k],h);
      if(edge(poly[0],poly[i-1],poly[i])>.000001)emitQuad(p(0),p(i-1),p(i),p(i),mat);
    }
  }
  return true;
}
export function difference(poly,clip){
  // Save the outside of each half-plane. Only the inside can still
  // intersect the next clip edge. The resulting fragments stay convex.
  const result=[];
  for(let k=0;k<clip.length;k++){
    const a=clip[k], b=clip[(k+1)%clip.length];
    const signs=poly.map(p=>edge(a,b,p));
    if(signs.every(d=>d<=0)){result.push(poly);break;}
    if(signs.every(d=>d>=0))continue;
    const inside=[],outside=[];
    for(let i=0;i<poly.length;i++){
      const j=(i+1)%poly.length;
      const p=poly[i],q=poly[j],u=signs[i],v=signs[j];
      if(u>=0)inside.push(p);
      if(u<=0)outside.push(p);
      if(u*v<0){
        const s=u/(u-v),r=[p[0]+(q[0]-p[0])*s,p[1]+(q[1]-p[1])*s];
        if(p.length===3)r.push(p[2]+(q[2]-p[2])*s);
        inside.push(r);outside.push(r);
      }
    }
    if(outside.length>=3)result.push(outside);
    if(inside.length<3)break;
    poly=inside;
  }
  return result;
}
// Sloped sidewalk panels use the exact same cuts as the lot and
// underlying ground. Interpolate Z on each original triangle so
// bordering kerb ramps and expansion joints retain their gradients.
export function cutWalk(row,material,dx,dy){
  let clipped;
  for(const c of pits){
    if(row.every(p=>p.x+dx<=c.l)||row.every(p=>p.x+dx>=c.r)||
       row.every(p=>p.y+dy<=c.b)||row.every(p=>p.y+dy>=c.t))continue;
    if(!clipped){
      const [a,b,c,d]=row.map(p=>[p.x,p.y,p.z]);
      clipped=d?[[a,b,c],[a,c,d]]:[[a,b,c]];
    }
    const hole=c.ring.map(([x,y])=>[x-dx,y-dy]);
    clipped=clipped.flatMap(poly=>difference(poly,hole));
  }
  if(!clipped)return false;
  for(const poly of clipped){
    const p=k=>new V(...poly[k]);
    for(let j=2;j<poly.length;j++){
      const a=p(0),b=p(j-1),c=p(j);
      if(b.sub(a).cross(c.sub(a)).len()>.000001)emitQuad(a,b,c,c,material);
    }
  }
  return true;
}
export function courtCells(x,y,u,t){
  const l=Math.max(-50,x), b=Math.max(-883,y), r=Math.min(y>=-812&&y< -690?352:326,u), h=Math.min(-439,t);
  return clippedLot(l,b,r,h);
}
export function clippedLot(l,b,r,h){
  if(l>=r||b>=h)return [];
  let tiles=[[[l,b],[r,b],[r,h],[l,h]]];
  for(const cut of cuts){
    if(cut.l>=r||cut.r<=l||cut.b>=h||cut.t<=b)continue;
    tiles=tiles.flatMap(poly=>difference(poly,cut.ring));
  }
  return tiles;
}
const surfaces = new Map([[0,concrete]]);
const service = new M(0x585a5c,.0223);
const loading = new M(0xb3a99c,.0214);
export function courtGround(x,y,u,t){
  // Flush road at the mouth. Expose the step only along the raised
  // court, and stop exactly where the downtown lane takes ownership.
  const rows=cecilLane.points;
  for(let i=1;i<rows.length;i++){
    const a=rows[i-1],b=rows[i];
    if(a[0]<309.59 || x>a[0] || a[0]>=u || y>a[1] || a[1]>=t) continue;
    const side=([q,c,w],s,h=.004+.183*joinHeight(cecilLane,q))=>new V(q,c+s*w,h);
    emitQuad(side(a,1),side(b,1),side(b,1,grade),side(a,1,grade),gravel);
    emitQuad(side(b,-1),side(a,-1),side(a,-1,grade),side(b,-1,grade),gravel);
  }
  // The upper edge belongs to the campus slab. Each bay below it stays
  // with the one yard tile containing its centre, even at the y=-441 seam.
  for (const {ring,heights,l,r,b,t:top,apron} of collegeBays) {
    if ((l+r)/2 < x || (l+r)/2 >= u || (b+top)/2 < y || (b+top)/2 >= t) continue;
    const [a,c,d,e]=ring.map(([x,y],i)=>new V(x,y,heights[i]));
    emitQuad(a,c,d,e,apron?loading:service);
    if(apron && Math.min(...heights)<grade) {
      // Exposed edge of the court against the dropped concrete apron.
      // The adjoining end at y=-477.06 stays open to the street.
      const up=p=>new V(p.x,p.y,grade);
      emitQuad(a,e,up(e),up(a),gravel);
      emitQuad(d,c,up(c),up(d),gravel);
    }
  }
  // West apron of 12–18 Kensington. Stop on the north end of the
  // Dundas paving at local +64.7 and tuck the eastern edge below the walk.
  if(x<=-20&&u> -20&&y<=-896.31&&t> -896.31)
    emitQuad(new V(-45,-896.31,grade),new V(-9.62,-896.31,grade),
             new V(-9.62,-883,grade),new V(-45,-883,grade),concrete);
  for(const cell of courtCells(x,y,u,t))for(const [ring,tone] of courtPanels(cell,cecilExtension)){
    if(!surfaces.has(tone))surfaces.set(tone,new M(tone,.0214));
    const surface=surfaces.get(tone);
    const pts=ring.map(([a,b])=>new V(a,b,grade));
    for(let j=2;j<pts.length;j++){
      if(edge(ring[0],ring[j-1],ring[j])<1e-7||!packedTop(pts[0],pts[j-1],pts[j]))continue;
      emitQuad(pts[0],pts[j-1],pts[j],pts[j],surface);
    }
    // End of a minor street, where a full-height sidewalk does not
    // cover the lip. Avoid a slit through the back of the parcel.
    for(let i=0;i<pts.length;i++){
      const a=pts[i],b=pts[(i+1)%pts.length];
      if(Math.hypot(a.x-b.x,a.y-b.y)<.01)continue;
      const end=linkRoads.some(road=>{
        const av=road.north?a.y:a.x, bv=road.north?b.y:b.x;
        return Math.abs(av-bv)<.001 && (Math.abs(av-road.start)<.001||Math.abs(av-road.end)<.001);
      });
      if(end)emitQuad(new V(a.x,a.y,-.013),new V(b.x,b.y,-.013),b,a,gravel);
    }
  }
}
