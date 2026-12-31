import { rise } from '../../../../simulation/campus/yonge-profile.js';
// Trim the context asphalt, its raised backing, the old kerbs, planting
// and markings with a single set of convex ownership polygons.
import { v, quad } from '../../buildings/bloor/detail.js';
import { mask } from '../axis/joins.js';
import { seamProfiles, edgePoint, returnDrives } from '../../../../simulation/campus/yonge-seams.js';
const point=(row,k,d=0,z=row.z)=>v(...edgePoint(row,k,d),z);
const face=(a,b,offset)=>[point(a,-1,offset(a)),point(b,-1,offset(b)),
  point(b,1,offset(b)),point(a,1,offset(a))];
const bands=seamProfiles.flatMap(([, ,rows])=>rows.slice(1).map((b,i)=>[rows[i],b]));
const driveFaces=returnDrives.map(row=>row.map(([x,y,z])=>v(x,y,z)));
export const driveCuts=driveFaces.map(mask);
// Clip the vertical kerb at the lip as well. Its foot lies exactly on
// the outer edge, so the clipping half-plane must straddle that line.
export const driveWalls=driveFaces.map((f,i)=>mask(f.map((p,k)=>
  v(p.x,p.y+(i===2?(k>1?.05:0):(k<2?-.05:0)),p.z))));
export const seamCuts=[...bands.map(([a,b])=>mask(face(a,b,row=>row.walk))),...driveCuts];
// The return survey starts west of the 1353 m section. Its first
// slanted trapezoid lies inside the final College track slab. Give the
// complete width to that slab, including the four rails and their grooves.
seamCuts.push(mask([v(1351,-409.60),v(1353,-409.60),v(1353,-393.03),v(1351,-392.98231)]));
// The ramp's two long sides are cut into the outer walk. Follow the
// exact lip slope and slab stations from approach(), then meet the
// 293 mm surveyed kerb and its cap without a second coplanar wall.
function driveSides(kerb) {
  function side(lip,next,far,width,endY,west) {
    const edge=far.sub(lip), across=next.sub(lip);
    const depth=Math.abs(edge.y-edge.x*across.y/across.x);
    const start=Math.max(0,(endY-lip.y)/edge.y);
    const point=t=>lip.add(edge.scale(t));
    const slope=(across.z-rise(next.y)+rise(lip.y))/across.x;
    function wall(l,r,low,top,inward=true) {
      if (r-l<1e-7) return;
      const at=(t,z)=>{const p=point(t);return v(p.x,p.y,z(p));};
      const q=[at(l,low),at(r,low),at(r,top),at(l,top)];
      quad(...(west===inward?q:q.reverse()),kerb);
    }
    const drive=p=>p.z, stem=p=>rise(p.y)+.293;
    for (const [a,b,h] of [[0,.18,.131],[.18,width,.129]]) {
      const slab=p=>rise(p.y)+lip.z-rise(lip.y)+slope*(p.x-lip.x)+h;
      wall(a/depth,Math.min(start,b/depth),drive,slab);
      wall(Math.max(start,a/depth),b/depth,stem,slab);
    }
    // The west side of Baxter has a short setback before the old walk.
    wall(width/depth,start,p=>rise(p.y)+.18,drive,false);
    wall(Math.max(start,width/depth),1,stem,p=>rise(p.y)+.308);
  }
  const [w,e,q]=driveFaces;
  side(w[0],w[1],w[3],1.97,1221.79,true);
  side(e[1],e[0],e[2],1.96,1218.89,false);
  side(q[3],q[2],q[0],2.91,-1452.54,false);
  side(q[2],q[3],q[1],2.91,-1452.51,true);
}
export function makeSeams(road,walk,kerb) {
  for (const piece of driveFaces) quad(...piece,road);
  driveSides(kerb);
  for (const [a,b] of bands) {
    quad(...face(a,b,()=>0),road);
    for (const k of [-1,1]) {
      const surface=(row,d,h)=>point(row,k,d,row.h+h);
      const strip=(l,r)=>quad(...(k>0?[l(a),l(b),r(b),r(a)]:[r(a),r(b),l(b),l(a)]),kerb);
      strip(row=>point(row,k),row=>surface(row,0,.002));
      strip(row=>surface(row,0,.002),row=>surface(row,.18,.002));
      const q=[surface(a,.18,0),surface(b,.18,0),surface(b,b.walk,0),surface(a,a.walk,0)];
      quad(...(k>0?q:q.reverse()),walk);
      // The seam cut also removes the underlying bed and subgrade.
      // Tie each outside edge to the adjacent foundation, including
      // the oblique Victoria kerb. Face outwards towards the lots.
      const side=row=>surface(row,row.walk,0);
      const foot=p=>v(p.x,p.y,rise(p.y)-.072);
      const left=side(a),right=side(b);
      const wall=[foot(left),foot(right),right,left];
      quad(...(k<0?wall:wall.reverse()),walk);
    }
  }
}
