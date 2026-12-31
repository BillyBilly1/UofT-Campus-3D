import {west,east} from '../../simulation/spadina-beds.js';
// Existing rail profile and gauge continue south. At Queen the diverging
// pairs follow the eight surveyed switch centre lines, including both
// outside curves. End normals are shared between adjacent track sections.
import { tram } from '../../modeling/vehicles/chinatown/streetcar.js';
import { noseX, centreY, length, halfWidth } from '../../simulation/chinatown/traffic.js';
import { section } from '../chinatown/buildings/china-blocks.js';
import { M, group, block, scene } from '../../engine/geometry/context.js';
import { V } from '../../engine/geometry/math.js';
import { southRoads, sectionAt, queenLimit } from '../../simulation/spadina.js';
import { islands, queenIsland } from '../../simulation/chinatown/queen-stops.js';
import { islandAt } from '../../simulation/chinatown/spadina-stop.js';
import { bounds } from './road-ribbons.js';
import { rail, railFootprints } from '../chinatown/streets/spadina-rail.js';
import { gaugeHalf } from '../chinatown/streets/paving.js';
import { southPlatforms } from '../chinatown/streets/platforms.js';
import { rod, quad, B, pole } from '../chinatown/core/geometry.js';
import { glazing, railPane } from '../chinatown/buildings/interiors.js';
import { switches } from './switches.js';
const wire = new M(0x382f2a, 0.48),
  zinc = new M(0x747676, 0.46),
  black = new M(0x393938, 0.32);
const top = new M(0xb5a895, 0.0214),
  edge = new M(0xaba297, 0.0214),
  pitch = new M(0x5b5248, 0.0214);
const enamel = new M(0xc02730, 0.34),
  stripe = new M(0xc39448, 0.19);
const p = (x, y, z) => new V(x, y, z);
function trackSections(points, visit) {
  const path = [p(...points[0], 0)];
  for (const [x, y] of points.slice(1)) {
    const a = path.at(-1),
      d = p(x, y, 0).sub(a),
      n = Math.ceil(d.len() / 22);
    for (let i = 1; i <= n; i++) path.push(a.add(d.scale(i / n)));
  }
  const tangent = path.map((q, i) => (path[i + 1] || q).sub(path[i - 1] || q).unit());
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1],
      b = path[i],
      d = b.sub(a);
    const point = (t, r, z) => {
      const along = tangent[i - 1]
        .scale(1 - t)
        .add(tangent[i].scale(t))
        .unit();
      return a.add(d.scale(t)).add(p(-along.y * r, along.x * r, z));
    };
    visit(point);
  }
}
export function track(points, layer) {
  trackSections(points,point=>{
    rail(quad, point, gaugeHalf, 1, layer);
    rod(point(0, 0, 5.74), point(1, 0, 5.74), 0.015, wire, 6);
  });
}
export function trackMasks(points,masks) {
  trackSections(points,point=>{
    // The turnout may end within a zebra stripe. Include the end cap
    // and the same 0.2 mm packing margin as the profile sides.
    const along=point(1,0,0).sub(point(0,0,0)).unit();
    const cap=(t,r,z)=>point(t,r,z).add(along.scale(t ? .0002 : -.0002));
    railFootprints(masks,cap,gaugeHalf,1);
  });
}
// Preserve the 501/510 slab margin at Queen. On the City of Toronto
// 2025 ortho the east zebra ends at the slab. A streetcar hides much of
// the west end, where the same setback is inferred. Use the actual turnout
// normals outside the slabs and the raised platform noses at Sullivan.
const queenHalf = 3.26, railOffset = 1.58;
export function southPaintMasks(j) {
  const masks = [];
  if (j.name==='Queen St W') {
    const queen=southRoads.find(r=>r.name==='Queen St W');
    for (let x=-283; x<267; x+=2) {
      if (x< -34 || x>26) continue;
      const at=(u,s)=>[u,sectionAt(queen,u)[0]+s*queenHalf];
      masks.push(bounds([at(x,-1),at(x+2,-1),at(x+2,1),at(x,1)]));
    }
    for (const pts of Object.values(switches)) trackMasks(pts,masks);
  }
  for (let y=-714; y< -106; y+=2) {
    if (y<j.t-18 || y>j.t+18) continue;
    const edge=(t,side)=>[sectionAt({points:side<0?west:east},t)[0]+side*(railOffset+.006),t];
    masks.push(bounds([edge(y,-1),edge(y,1),edge(y+2,1),edge(y+2,-1)]));
  }
  for (const {rows} of islands) for(let i=1; i<rows.length; i++) {
    const [a,l,r]=rows[i-1], [b,u,t]=rows[i];
    if (a<=j.t+18 && b>=j.t-18) masks.push(bounds([[l,a],[r,a],[t,b],[u,b]]));
  }
  return masks;
}
function railSlabs() {
  const coord = (rows, y) => sectionAt({ points: rows }, y)[0];
  for (let y = -714; y < -106; y += 2) {
    if ((y + 566) % 48 === 0) group('Spadina South / 510 rail bed ' + y);
    for (const [i, rows] of [west, east].entries()) {
      const e = i === 0 ? -1 : 1;
      const pt = (t, f, h) => {
        const v = y + t;
        const c = (coord(west, v) + coord(east, v)) / 2;
        return p(c + e * (0.006 + f * (Math.abs(c - coord(rows, v)) + railOffset)), v, h);
      };
      function band(a, b, l, r, h, m) {
        const ring = [pt(a, l, h), pt(a, r, h), pt(b, r, h), pt(b, l, h)];
        if (e < 0) ring.reverse();
        quad(...ring, m);
      }
      band(0, 2, 0, 1, 0.007, pitch);
      band(0.007, 1.993, 0, 1, 0.0098, (y + 566) % 14 ? top : edge);
      if ((y > -608 && y < -584) || (y > -512 && y < -470) || (y > -252 && y < -234)) continue;
      const station = islands.some((s) => s.north === (i === 1) && islandAt(s.rows, y + 1));
      if (station) continue;
      const margin = y > -430 && y < -290 && i === 0 ? 0.23 : 0.56;
      const u = pt(0, 1, 0.13),
        v = pt(2, 1, 0.13),
        w = v.add(p(e * margin, 0, 0)),
        q = u.add(p(e * margin, 0, 0));
      quad(...(i ? [u, q, w, v] : [u, v, w, q]), edge);
      for (const [a, b] of [
        [u, v],
        [w, q],
      ]) {
        const strip = [a, b, p(b.x, b.y, 0.004), p(a.x, a.y, 0.004)];
        if (i) strip.reverse();
        quad(...strip, edge);
      }
    }
  }
}
function grandUnion() {
  group('Queen & Spadina / 501 track slabs and diamond crossings');
  const queen = southRoads.find(r => r.name === 'Queen St W');
  for (let x = -283; x < 267; x += 2) {
    const at = (d, v, z) => p(d, sectionAt(queen,d)[0] + v, z);
    const slab = (w, z, m) => quad(at(x, -w, z), at(x + 1.983, -w, z), at(x + 1.983, w, z), at(x, w, z), m);
    slab(queenHalf, 0.0107, (x + 139) % 8 ? edge : top);
  }
  track(
    [
      [-283, -493.027],
      [-215, -493.196],
      [-178, -493.031],
      [-139, -492.617],
      [-91.06, -492.25],
      [-37.84, -492.23],
      [-30.22, -492.3],
      [-19.92, -492.41],
      [-6.01, -492.48],
      [15.9, -492.47],
      [23.53, -492.42],
      [133, -491.92],
      [244, -491.22],
      [267, -491.097],
    ],
    1,
  );
  track(
    [
      [267, -488.047],
      [244, -488.17],
      [133, -488.84],
      [23.66, -489.35],
      [10.87, -489.37],
      [-2.79, -489.33],
      [-25.16, -489.24],
      [-43.31, -489.15],
      [-91.06, -489.15],
      [-139, -489.517],
      [-178, -489.931],
      [-215, -490.096],
      [-283, -489.927],
    ],
    1,
  );
  for (const [i, [id, pts]] of Object.entries(switches).entries()) {
    group('Queen & Spadina / TTC turnout ' + id);
    track(pts, i + 2);
    const [x, y] = pts[Math.floor(pts.length / 2)];
    const anchor = p(x < -4 ? -20 : 11, y < -491 ? -500 : -482, 7.21);
    for (let j = 2; j < pts.length - 1; j += 3) {
      const q = p(...pts[j], 5.74),
        diff = anchor.sub(q);
      rod(q, anchor, 0.009, wire, 5);
      rod(q.add(diff.scale(0.45)), q.add(diff.scale(0.45 + 0.14 / diff.len())), 0.048, black, 7);
    }
  }
  for (const [i, pts] of [west, east].entries()) {
    group('Spadina South / ' + (i ? 'northbound' : 'southbound') + ' 510 grooved rail and trolley wire');
    track(
      pts.map(([y, x]) => [x, y]),
      0,
    );
    rod(p(pts.at(-1)[1], -106, 5.74), p(pts.at(-1)[1], -105, 5.74), 0.015, wire, 6);
  }
}
export function span(a, b, points) {
  const middle = a.add(b).scale(0.5);
  middle.z = 6.08;
  for (const q of [a, b]) {
    rod(q, middle, 0.013, wire, 5);
    const axis = middle.sub(q);
    for (const f of [0.15, 0.69]) {
      const u = q.add(axis.scale(f));
      rod(u, u.add(axis.unit().scale(0.168)), 0.044, black, 7);
      rod(u.add(axis.unit().scale(0.066)), u.add(axis.unit().scale(0.109)), 0.053, zinc, 8);
    }
  }
  for (const q of points) {
    const t = Math.hypot(q.x - a.x, q.y - a.y) / Math.hypot(b.x - a.x, b.y - a.y);
    const top = a.add(b.sub(a).scale(t));
    top.z = 6.08 + Math.abs(t - 0.5) * 1.81;
    rod(q, top, 0.016, zinc, 5);
    const foot = b.sub(a).unit().scale(0.141);
    rod(q.sub(foot), q.add(foot), 0.025, black, 6);
  }
}
export function stay(y, l, r) {
  const wires = [west, east].map((rows) => p(sectionAt({ points: rows }, y)[0], y, 5.74));
  span(p(l, y, 7), p(r, y, 7), wires);
}
function queenPlatform() {
  group('Queen St W / 501 westbound Spadina stop');
  for (let i = 1; i < queenIsland.length; i++) {
    const [a, l, r, h] = queenIsland[i - 1],
      [b, u, v, z] = queenIsland[i];
    quad(p(a, l, h), p(b, u, z), p(b, v, z), p(a, r, h), edge);
    quad(p(a, l, 0), p(b, u, 0), p(b, u, z), p(a, l, h), top);
    quad(p(b, v, 0), p(a, r, 0), p(a, r, h), p(b, v, z), top);
    quad(
      p(a, l + 0.12, h + 0.004),
      p(b, u + 0.12, z + 0.004),
      p(b, u + 0.21, z + 0.004),
      p(a, l + 0.21, h + 0.004),
      stripe,
    );
  }
  for (let x = 23.3; x < 53; x += 2.3) {
    const v = islandAt(queenIsland, x)[1];
    pole(x, v - 0.075, 0.14, 1.24, 0.041, zinc, 7);
    if (x > 24) {
      const u = islandAt(queenIsland, x - 2.3)[1];
      for (const h of [0.38, 1.13, 1.24]) rod(p(x - 2.3, u - 0.075, h), p(x, v - 0.075, h), 0.026, zinc, 7);
    }
  }
  for (const x of [25.77, 28.24, 30.7, 36.2, 39.04, 41.89, 44.74, 47.58]) {
    pole(x, -485.91, 0.16, 2.89, 0.054, zinc, 8);
    pole(x, -485.91, 0.16, 0.26, 0.113, black, 9);
  }
  for (const [a, b] of [
    [25.77, 30.7],
    [36.2, 47.58],
  ]) {
    B(a, -487.27, 2.809, b, -485.61, 2.89, zinc);
    B(a, -485.92, 0.42, b, -485.9, 2.81, glazing(railPane));
    B(a + 0.27, -486.55, 0.571, b - 0.27, -486.14, 0.637, edge);
    for (let x = a + 0.44; x < b - 0.2; x += 1.55) pole(x, -486.3, 0.16, 0.59, 0.039, black, 7);
  }
  pole(24.04, -485.86, 0.158, 4.19, 0.118, enamel);
  const queen = southRoads.find(r => r.name === 'Queen St W');
  // Edge of Road 47397: leave the Cameron Street mouth and its
  // dropped curb clear. Both poles and the support wire share a station.
  // Keep the two spans clear of the Vanauley and Mc Dougall returns.
  for (const x of [-268, -239, -209, -184.32, -144.72, -119, -82.35, -60, -35, 26, 58, 88, 119, 150, 181, 209, 235, 263]) {
    const [y,r] = sectionAt(queen,x), post = r + .7;
    for (const s of [-1, 1]) {
      const base=y+post*s;
      pole(x, base, 0.105, 7.56, 0.105, zinc, 9);
      block(x-.086,base-.086,x+.086,base+.086);
    }
    span(p(x, y - post, 7), p(x, y + post, 7), [p(x, y - 1.56, 5.74), p(x, y + 1.54, 5.74)]);
  }
}
// Mark the end of the walkable route past the last surveyed storefront.
// Temporary work barriers are a game boundary, not a permanent street feature.
function temporaryClosure(){
  const orange=new M(0xd46122,.164),white=new M(0xf5f0d9,.428);
  // The track, asphalt and both kerbs continue beyond the temporary
  // works so the visual limit and the edge of free walk coincide.
  const x=queenLimit-.26;
  for (const [a,b,z] of [[-502.64,-497.6,.147],[-497.6,-485.4,.016],[-485.4,-480.54,.147]]) {
    const n=Math.ceil((b-a)/2.72);
    for(let i=0;i<n;i++){
      const l=a+(b-a)*i/n,r=a+(b-a)*(i+1)/n;
      for(const k of [l+.183,r-.183]){
        B(x-.281,k-.079,z-.029,x+.238,k+.079,z+.061,black);
        B(x-.044,k-.043,z,x+.047,k+.043,z+1.079,zinc);
        pole(x,k,z+1.052,z+1.182,.063,orange,7);
      }
      for(const h of [z+.322,z+.727]){
        B(x-.037,l+.004,h,x+.056,r-.007,h+.177,white);
        for(let d=l+.071;d<r-.31;d+=.452){
          const at=(u,v)=>p(x+.058,d+u,h+v);
          quad(at(0,0),at(.18,0),at(.31,.176),at(.13,.176),orange);
        }
      }
    }
  }
  const y=-698;
  for(let i=0;i<14;i++){
    const l=-22.33+i*2.911,r=l+2.901;
    const z=i<2||i>=12?.151:i===7?.134:.016;
    for(const x of [l+.314,r-.314]){
      B(x-.147,y-.33,z-.062,x+.147,y+.31,z+.059,black);
      B(x-.042,y-.057,z,x+.042,y+.052,z+1.103,zinc);
      B(x-.071,y-.071,z+1.045,x+.071,y+.074,z+1.117,orange);
    }
    for(const h of [z+.38,z+.743]){
      B(l,y-.05,h,r,y+.078,h+.223,white);
      for(let k=0;k<6;k++){
        const x=l+.045+k*.453;
        const pt=(a,b)=>p(x+a,y+.081,h+b);
        quad(pt(.401,0),pt(.186,0),pt(0,.221),pt(.215,.221),orange);
      }
    }
  }
}
export function southRails() {
  temporaryClosure();
  railSlabs();
  grandUnion();
  southPlatforms(islands);
  queenPlatform();
  // A stationary northbound car aligned with the *east* island. Use a
  // local frame for the existing five-section Flexity and its destination.
  const x = -3.46,
    y = -198.5;
  const datum = p(x - centreY, y + noseX, 0.003);
  section(datum, datum.add(p(0, -1, 0)), () => tram(true));
  scene.obstacles.pop();
  block(x - halfWidth, y - length, x + halfWidth, y);
}
