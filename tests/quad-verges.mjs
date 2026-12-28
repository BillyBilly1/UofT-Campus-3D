// Check the underside from below at both gables of the Coach House
// and in the space between the perforated boards and the brickwork.
// A positive roof normal alone cannot close the head-on view from the lane.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { addRanges, campusTriangles } from '../tools/campus-triangles.js';
import { cottageFront, cottages } from '../src/world/campus/buildings/quad/east/cottage-site.js';

const read = path => readFileSync(path, 'utf8');
const groups = JSON.parse(read('.cache/Campus-groups.json'));
const catalogue = JSON.parse(read('data/catalogue.js').split(' = ')[1].trim().slice(0, -1)).Campus;
const spans = new Map(), points = [];
function owner(name) {
  const hits = groups.filter(g => g.name.includes(name));
  assert.equal(hits.length, 1, name);
  const checks = [];
  addRanges(spans, hits[0], checks);
  return (x,y,z,thickness) => {
    const t = { name, x, y, z, thickness, top: -Infinity, lining: -Infinity };
    points.push(t);
    checks.push(t);
  };
}
const coach = owner('McLuhan Coach House / outside stair');
for (const [ridgeX,ridgeY,z,ends] of [
  [1139.281,69.724,7.789,[[1134.843,69.636,4.616],[1143.711,69.817,4.636]]],
  [1139.681,55.939,7.791,[[1135.316,55.829,4.607],[1144.023,56.012,4.614]]],
]) {
  const dir = ridgeY > 60 ? -1 : 1;
  for (const [ex,ey,ez] of ends) for (let i=1;i<=11;i++) {
    const f = (i-.42)/12;
    coach(ridgeX + (ex-ridgeX)*f, ridgeY + (ey-ridgeY)*f + dir*.221, z+(ez-z)*f, .112);
  }
}
const row = owner('St Nicholas cottages, Oak to Beech');
const [[x,y],[a,b]] = cottageFront;
const len = Math.hypot(a-x,b-y), c = (a-x)/len, s = (b-y)/len;
for (const {bay} of cottages) for (const side of [-1,1]) {
  for (let i=0;i<10;i++) {
    const f = .075+.087*i, d = -.168, u = bay + side*1.822*f;
    row(x+c*u-s*d,y+s*u+c*d,9.087-2.564*f,.128);
  }
}
for (const {p, indices, runs} of campusTriangles(read,catalogue,spans)) {
  for (const [tests,from,to] of runs) for (let i=from;i<to;i+=3) {
    const a=3*indices[i], b=3*indices[i+1], c=3*indices[i+2];
    if (Math.max(p[a+2],p[b+2],p[c+2]) < 4.4) continue;
    const u=p[b]-p[a],v=p[b+1]-p[a+1],r=p[c]-p[a],s=p[c+1]-p[a+1],det=u*s-v*r;
    if (Math.abs(det)<1e-8) continue;
    for (const t of tests) {
      const x=t.x-p[a],y=t.y-p[a+1], j=(x*s-y*r)/det, k=(u*y-v*x)/det;
      if (j<0 || k<0 || j+k>1) continue;
      const h=(1-j-k)*p[a+2]+j*p[b+2]+k*p[c+2];
      // Skip trim, vents and dormers above the reference roof plane.
      const key=det>0?'top':'lining';
      const target=t.z-(det>0?0:t.thickness);
      if (Math.abs(h-target)<Math.abs(t[key]-target)) t[key]=h;
    }
  }
}
const bad=points.filter(t=>Math.abs(t.top-t.z)>.016 || Math.abs(t.top-t.lining-t.thickness)>.009);
if (bad.length) console.error(bad.slice(0,3));
assert.equal(bad.length,0,'Incomplete verge sections');
console.log(points.length,'roof and underside pairs, 44 on Coach House and 200 across the ten cottages.');
