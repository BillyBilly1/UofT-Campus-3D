// Harbord west of Spadina, and Sussex Mews. Street axes and service turns
// follow OSM 1183691070, 284623219 and 1346501682. Film 167 (155–203 s)
// shows the bike box, zebra crossings and utility cuts. Paving joints,
// lamp clearances and service manholes interpolate between those views.
import {harbordRows,harbordCorner,harbordAsphalt,harbordPanels} from '../../../simulation/campus/harbord-junction.js';
import {mews,lanes,acrossCourt,eastLeg,elbow} from '../../../simulation/campus/sussex-mews.js';
import {sussexStops} from '../../../simulation/campus/sussex.js';
import {inlays} from './inlays.js';
import { southMast } from './college.js';
import { hydrant } from './curbside.js';
import { trackGauge, trackCentre } from './spadina.js';
import { spadina } from '../../../simulation/campus/plan.js';
import { V } from '../../../engine/geometry/math.js';
import { M, group } from '../../../engine/geometry/context.js';
import { B, face, quad, tile, rod, ring, pole } from '../core/geometry.js';
import { X, Y } from '../../../simulation/campus/coordinates.js';

const grey = new M(0x6c6863, 0.0213),
  iron = new M(0x343632, 0.38),
  joint = new M(0x655e53, 0.0214);
const white = new M(0xd9d6c9, 0.17),
  warm = new M(0xc79940, 0.11),
  black = new M(0x373633, 0.0213);
let concrete, basalt;
const p = (x, y, z) => new V(x, y, z);
function panel(x, y, a, b, z, m) {
  face(p(x, y, z), X.scale(a - x), Y.scale(b - y), m);
}
function apron(x, y, a, b, z, cols, rows) {
  B(x, y, -0.104, a, b, z - 0.008, joint);
  const w = (a - x) / cols,
    h = (b - y) / rows;
  for (let i = 0; i < cols; ++i)
    for (let j = 0; j < rows; ++j) {
      const u = x + w * i,
        v = y + h * j;
      panel(u + 0.007, v + 0.007, u + w - 0.007, v + h - 0.007, z, concrete[(i + 2 * j + i * j) % 5]);
    }
}
function drain(x, y, z, rotated = false) {
  const u = rotated ? Y : X,
    v = rotated ? X.scale(-1) : Y;
  const c = p(x, y, z);
  face(c.add(u.scale(-0.341)).add(v.scale(-0.202)), u.scale(0.682), v.scale(0.404), black);
  for (let i = 0; i < 13; ++i)
    face(
      c
        .add(u.scale(-0.318 + i * 0.05))
        .add(v.scale(-0.185))
        .add(new V(0, 0, 0.006)),
      u.scale(0.024),
      v.scale(0.37),
      iron,
    );
}
function lid(x, y, z) {
  pole(x, y, z - 0.02, z + 0.003, 0.371, iron, 24);
  ring(p(x, y, z + 0.005), X, Y, 0.342, 0.012, new M(0x838578, 0.53), 24);
  for (let j = -5; j <= 5; j++) {
    const v = j * 0.056,
      u = Math.sqrt(0.102 - v * v);
    panel(x - u, y + v - 0.007, x + u, y + v + 0.007, z + 0.009, grey);
  }
}
const centre = [
  [5.3, 207.33],
  [64.47, 206.64],
  [92.79, 206.18],
  [97.49, 206.11],
  [121.89, 205.63],
  [126.7, 205.72],
];

// Lane Edge 43112 and 43095 end at Harbord (23481), with continuous
// sidewalks 12390 and 12394. Fit the surveyed mouth widths to the local
// Harbord normal and taper into each existing court, keeping its setback.
// The crossfall between those known edges is inferred.
function mewsApron({ side, mouth, lane, rear, left, right }, index) {
  // Share every tangent change on the gutter, including the break inside
  // each drive. The rear cross section is the end of the lane mesh.
  const mix = (a, b, t) => a + (b - a) * t;
  function axis(x) {
    const i = centre.findIndex(([u]) => u >= x);
    const [l, a] = centre[i - 1], [r, b] = centre[i];
    return mix(a, b, (x - l) / (r - l));
  }
  const middle = (mouth[0] + mouth[1]) / 2;
  const cuts = [left, ...mouth, middle, ...centre.map(([x]) => x).filter(x => left < x && x < right), right]
    .sort((a, b) => a - b);
  const row = (t, z) => cuts.map(x => {
    const edge = axis(x) + side * 6.21;
    const wing = x === left || x === right;
    const atLane = wing ? x : mix(lane[0], lane[1], (x - mouth[0]) / (mouth[1] - mouth[0]));
    const end = wing ? axis(x) + side * (side > 0 ? 9.61 : 11.08) : rear;
    return p(mix(x, atLane, t), mix(edge, end, t), wing ? (t === 0 ? .207 : .202) : z);
  });
  const slab = (a, b, c, d, m) => side > 0 ? quad(a, b, c, d, m) : quad(a, d, c, b, m);
  const bottom = q => p(q.x, q.y, -.10);
  let prev = row(0, .144);
  for (const [t, z, material] of [[.052, .151, basalt], [.35, .178, concrete[index]],
    [.354, .177, joint], [.59, .177, concrete[index + 1]], [1, .118, concrete[index + 2]]]) {
    const next = row(t, z);
    for (let i = 1; i < cuts.length; i++) {
      slab(prev[i - 1], prev[i], next[i], next[i - 1], material);
      // Close only the flanks. The drive itself stays open at both ends.
      if (i === 1 || i === cuts.length - 1) {
        if (t === .052) slab(bottom(prev[i - 1]), bottom(prev[i]), prev[i], prev[i - 1], basalt);
        if (t === 1) slab(bottom(next[i]), bottom(next[i - 1]), next[i - 1], next[i], basalt);
      }
    }
    prev = next;
  }
}

function harbord() {
  for (let k = 1; k < centre.length; k++) {
    const [x, y] = centre[k - 1],
      [a, b] = centre[k];
    const P = (t, d, z) => p(x + (a - x) * t, y + (b - y) * t + d, z);
    const strip = (l, r, u, v, z, m) => quad(P(l, u, z), P(r, u, z), P(r, v, z), P(l, v, z), m);
    strip(0, 1, -6.21, 6.21, 0.144, tile('road', 4.82, 0xe0dedc));
    strip(0, 1, -0.054, 0.054, 0.15, warm);
    for (const s of [-1, 1]) {
      const edge = 6.21 * s;
      strip(0, 1, 4.373 * s - 0.051, 4.373 * s + 0.051, 0.15, white);
      strip(0, 1, 5.95 * s - 0.084, 5.95 * s + 0.084, 0.151, grey);
      const outer = s > 0 ? 9.61 : 11.08;
      const pedestrian = Math.ceil((a - x) / 1.718);
      const v = s > 0 ? 6.21 : -outer,
        w = s > 0 ? outer : -6.21;
      // Split all four faces of the walk at the same x coordinates.
      // The new driveway owns the opening, including its lowered kerb.
      let parts = [[0, 1]];
      for (const { side, left, right } of mews) {
        if (s !== side || left >= a || right <= x) continue;
        const lo = (left - x) / (a - x), hi = (right - x) / (a - x);
        parts = parts.flatMap(([u, t]) => [[u, Math.min(lo, t)], [Math.max(hi, u), t]])
          .filter(([u, t]) => u < t);
      }
      for (const [u, t] of parts) {
        strip(u, t, v, w, 0.195, joint);
        for (let j = 0; j < pedestrian; j++) {
          const l = Math.max(u, (j + 0.004) / pedestrian);
          const r = Math.min(t, (j + 0.996) / pedestrian);
          if (l >= r) continue;
          for (let i = 0; i < 2; i++) {
            const f = v + ((w - v) * i) / 2;
            strip(l, r, f + 0.007, f + (w - v) / 2 - 0.007, 0.202, concrete[(i * 3 + j) % 5]);
          }
        }
        const [l, r] = s > 0 ? [u, t] : [t, u];
        quad(P(l, edge, 0.117), P(r, edge, 0.117), P(r, edge, 0.203), P(l, edge, 0.203), basalt);
        quad(P(r, s * outer, -0.1), P(l, s * outer, -0.1), P(l, s * outer, 0.201), P(r, s * outer, 0.201), basalt);
        strip(u, t, Math.min(edge, 6.396 * s), Math.max(edge, 6.396 * s), 0.207, basalt);
      }
    }
  }
  // Robert crossing; meet the linework from the southern approach.
  B(-5.61, 197.93, -0.101, 5.3, 216.83, 0.143, tile('road', 4.71, 0x87837e));
  for (const [x, y] of [
    [11.92, 201.54],
    [56.23, 212.25],
    [97.25, 200.49],
    [121.67, 211.34],
  ])
    drain(x, y, 0.155);
  lid(66.4, 207.13, 0.15);
  lid(119.74, 202.63, 0.15);
}
function lane() {
  // One connected surface, with longitudinal gutters only. The former
  // perpendicular rectangular panels left a turf notch across the bend.
  const mix=tile('road',3.16,0x736f6b);
  const point=(x,y,z=.118)=>p(x,y,z);
  const wall=(a,b)=>quad(p(a.x,a.y,-.102),p(b.x,b.y,-.102),b,a,joint);
  for(let j=1;j<acrossCourt.length;j++){
    const [x,s,n]=acrossCourt[j-1],[u,l,r]=acrossCourt[j];
    const a=point(x,s),b=point(u,l),c=point(u,r),d=point(x,n);
    quad(a,b,c,d,mix);
    if(j>1){wall(a,b);wall(c,d);}
  }
  for(let j=1;j<eastLeg.length;j++){
    const section=([y,l,r])=>[l,l+.132,l+.264,r-.286,r-.154,r].map(x=>point(x,y));
    const a=section(eastLeg[j-1]),b=section(eastLeg[j]);
    for(let k=1;k<a.length;k++)quad(a[k-1],a[k],b[k],b[k-1],k===2||k===4?grey:mix);
    wall(b[0],a[0]);
    wall(a.at(-1),b.at(-1));
  }
  const turn=elbow.map(([x,y])=>point(x,y));
  quad(...turn,mix);
  wall(turn[1],turn[2]);wall(turn[2],turn[3]);
  for (const [x, y, a, b] of lanes) {
    B(x, y, -0.147, a, b, 0.118, tile('road', 3.16, 0x736f6b));
    for (let i = 0; i < 2; i++) {
      const v = i ? x + 0.132 : a - 0.286;
      panel(v, y, v + 0.132, b, 0.123, grey);
    }
  }
  mews.forEach(mewsApron);
  for (const [x, y] of [
    [62.928, 172.21],
    [63.08, 224.55],
    [91.861, 236.41],
  ])
    drain(x + 0.274, y, 0.128, true);
  lid(64.64, 234.23, 0.122);
  lid(92.58, 219.33, 0.122);
  for (let j = 0; j < 6; j++) {
    const x = 63.088 + j * 0.048;
    panel(x, 242.14, x + 0.022, 243.47, 0.128, iron);
  }
  // Recovery patches left by linear trench work, the dark lines gently
  // wander into the court. No rail or gate across either cut-through.
  for (let i = 0; i < 5; i++) {
    const x = 64.37 + 0.063 * Math.cos(i * 7.06),
      y = 218 + 6 * i;
    panel(x, y, x + 0.237, y + 6, 0.122, black);
  }
}
// Sample both curbs and the crown together. All paint and rail heads
// inherit the final triangulated road elevation, including the north fall.
function junction() {
  const layer=inlays();
  function ink(l,y,r,t,material=white,lift=.005,order=3){
    layer.add([p(l,y,0),p(r,y,0),p(r,t,0),p(l,t,0)],{material,lift},order);
  }
  function zebra(x,y,w,h,across) {
    const n=Math.round((across?w:h)/1.53);
    for(let i=0;i<n;i++){
      const a=(i+.224)/n,b=(i+.652)/n;
      if(across)ink(x+a*w,y,x+b*w,y+h);
      else ink(x,y+a*h,x+w,y+b*h);
    }
    for(const i of [0,1]){
      if(across)ink(x,y+i*h-.043,x+w,y+i*h+.043);
      else ink(x+i*w-.043,y,x+i*w+.043,y+h);
    }
  }
  for(const y of [195.69,214.42])zebra(132.8,y-1.37,25.62,2.74,true);
  zebra(129.45,199.48,3.16,12.46,false);
  zebra(160,199.24,3.16,13.19,false);
  for(const side of [-1,1])for(const edge of [-1,1]){
    const x=spadina+side*trackCentre+edge*trackGauge/2;
    ink(x-.043,194.19,x+.043,215.896,iron,.008,1);
    ink(x-.022,194.19,x+.022,215.896,new M(0xb5b2a6,.72),.013,0);
  }
  const finish=tile('road',4.69,0xe8e6e4);
  function carriage(a,b,c){
    if(b.sub(a).cross(c.sub(a)).z<1e-7)return;
    quad(a,b,c,c,finish);
    layer.tile([a,b,c],null,(u,v,w,paint)=>{
      if(!paint)return;
      const d=p(0,0,paint.lift),q=w.add(d);
      quad(u.add(d),v.add(d),q,q,paint.material);
    });
  }
  // The old joint material represents the narrow gaps between slabs.
  // Give the walk itself the same stone finish as the surveyed returns.
  const slabs=[0xb5afa3,0xb6b0a4,0xb3aea1].map(tint=>new M(tint,.0224));
  for(const [a,b,c,tint]of harbordPanels){
    const last=p(...c);
    quad(p(...a),p(...b),last,last,slabs[tint]);
  }
  const road=(x,y)=>p(x,y,harbordAsphalt(x,y));
  const walk=(x,y)=>p(x,y,harbordCorner(x,y));
  for(let i=1;i<harbordRows.length;i++){
    const [x,s,n]=harbordRows[i-1],[u,t,h]=harbordRows[i];
    // Grade breaks are transverse to Spadina, including the 30 mm
    // grade change between the rail crossing and the north approach.
    const levels=[194.19,198.4778,199.1778,213.12,215.896];
    const row=y=>[road(x,Math.max(s,Math.min(n,y))),road(u,Math.max(t,Math.min(h,y)))];
    let [a,b]=row(levels[0]);
    for(const y of levels.slice(1)){
      const [c,d]=row(y);
      carriage(a,b,d);carriage(a,d,c);
      a=c;b=d;
    }
    for(const bottom of [true,false]){
      const y=bottom?s:n,v=bottom?t:h,limit=bottom?194.19:215.896;
      if(limit===y&&limit===v)continue;
      const a=walk(x,y),b=walk(u,v);
      if(bottom){
        quad(road(u,v),road(x,y),a,b,basalt);
      }else{
        quad(road(x,y),road(u,v),b,a,basalt);
      }
    }
  }
  // The east waiting area is painted directly on the inherited .129 m
  // lane, clear of the ramp. Its icon is flat road paint, not metal tubing.
  panel(164.09,199.271,169.83,203.61,.132,new M(0x40836d,.0213));
  for(const y of [199.33,203.55])panel(164.09,y-.035,169.83,y+.035,.136,white);
  panel(169.83,199.28,170.12,209.821,.135,white);
  const bike=inlays();
  for(const x of [165.98,167.24]){
    const wheel=i=>p(x+.347*Math.cos(i*Math.PI/12),201.62+.347*Math.sin(i*Math.PI/12),0);
    for(let i=0;i<24;i++)bike.strip(wheel(i),wheel(i+1),.054,white);
  }
  for (const [x, y, u, v] of [
    [165.98, 201.62, 166.39, 202.14],
    [166.39, 202.14, 166.73, 201.62],
    [166.73, 201.62, 165.98, 201.62],
    [166.73, 201.62, 167.09, 202.13],
    [167.09, 202.13, 167.24, 201.62],
    [167.09, 202.13, 166.39, 202.14],
  ])
    bike.strip(p(x,y,0),p(u,v,0),.05,white,1);
  const a=p(165,200.78,.136),b=p(168,200.78,.136),c=p(168,202.75,.136),d=p(165,202.75,.136);
  for(const face of [[a,b,c],[a,c,d]])bike.tile(face,null,(u,v,w,m)=>{if(m)quad(u,v,w,w,m);});
  panel(125.788, 200.099, 126.194, 205.582, 0.153, white);
  for (const x of [133.78, 156.14]) {
    panel(x - 1.89, 193.75, x + 1.89, 194.096, 0.185, white);
    panel(x - 1.89, 216.14, x + 1.89, 216.478, 0.155, white);
  }
  for (let k = 0; k < 7; k++) {
    const x = 127.249 + k * 0.305;
    B(x, 215.915, 0.203, x + 0.262, 216.39, 0.221, basalt);
  }
  lid(127.87, 216.812, 0.209);
  drain(132.06, 216.94, 0.152, true);
  drain(163.67, 199.56, harbordAsphalt(163.67,199.56)+.003, true);
}
function storefronts() {
  // West shopfront, then the wider north-east institutional setback.
  apron(126.428, 215.896, 131.811, 245.84, 0.206, 3, 19);
  const y=215.33-.09*(126.7-126.464)/(126.7-121.89);
  quad(p(126.464,y,.203),p(126.7,215.33,.203),
       p(126.7,215.896,.206),p(126.464,215.896,.206),concrete[1]);
  apron(161.68, 215.896, 168.54, 244.67, 0.205, 4, 18);
  apron(161.68, 244.67, 168.54, 274.18, 0.205, 4, 18);
  apron(168.54, 215.896, 196.32, 219.15, 0.206, 16, 2);
  quad(
    p(168.54, 219.15, 0.21),
    p(196.34, 219.15, 0.21),
    p(196.35, 219.19, 0.21),
    p(168.54, 222.066, 0.21),
    concrete[2],
  );
  panel(128.63, 217.12, 129.02, 245.84, 0.214, black);
  for (let i = 0; i < 12; ++i) {
    const y = 217.22 + i * 2.25;
    panel(128.976, y, 129.027, y + 0.911, 0.217, grey);
  }
  for (let i = 0; i < 4; ++i) {
    const y = 222.64 + 5.915 * i;
    drain(131.547, y, 0.214, true);
  }
  lid(165.08, 217.039, 0.208);
}
// The two carriageways are separate OSM features. The western half
// (126713282, then 30326732) was grass in the old terrain survey.
function southbound() {
  const asphalt = tile('road', 4.33, 0xe1deda);
  const x = 131.811;
  // Both sides of the concrete reservation use the actual rail-bed
  // alignment through the curve and the raised Sussex stops.
  for(const [a,b,l,r]of [[215.896,244,144.33,144.33],
      [244,354,141.596,143.265],[354,382.05,143.265,143.265]])
    quad(p(x,a,.149),p(l,a,.149),p(r,b,.149),p(x,b,.149),asphalt);
  quad(p(x,382.05,.149),p(143.265,382.05,.149),
       p(143.265,382.66,.164),p(x,382.66,.164),asphalt);
  B(144.33, 215.896, 0.071, 148.46, 244, 0.145, new M(0x857e70, 0.0214));
  apron(126.38, 245.84, x, 378.95, 0.204, 3, 79);
  B(x - 0.215, 215.896, 0.095, x, 378.95, 0.217, basalt);
  panel(133.92, 217.7, 134.014, 379.94, 0.154, white);
  // The yellow edge terminates before the tapered platform nose.
  const stop=sussexStops.find(q=>!q.north);
  panel(141.053,216.246,141.156,stop.rows[0][0]-.04,.154,warm);
  for (let y = 219.64; y < 380; y += 9.067) {
    panel(137.17, y, 137.266, y + 2.48, 0.154, white);
    if(y<244)panel(144.41, y, 148.39, y + 0.023, 0.153, joint);
  }
  for (const side of [-1, 1])
    for (const edge of [-1, 1]) {
      const a = spadina + side * trackCentre + (edge * trackGauge) / 2;
      panel(a - 0.068, 215.896, a + 0.068, 244, 0.153, iron);
      panel(a - 0.032, 215.896, a + 0.032, 244, 0.158, new M(0xaba89e, 0.69));
    }
  for (let y = 231.6; y < 377; y += 23.88) drain(132.09, y, 0.157, true);
  for (let y = 251.69; y < 377; y += 51.76) lid(136.33, y, 0.156);
}
export function harbordWest() {
  concrete = [0xb7b1a6, 0xb0ac9f, 0xb4ab9c, 0xb5b1aa, 0xb9b1a5].map((x) => tile('sidewalk', 2.17, x));
  basalt = tile('curb', 2.34, 0x968b7c);

  group('Harbord / Robert to Spadina, road, cycle lanes and walks');
  harbord();
  group('Sussex Mews / rear service court and Harbord cuts');
  lane();
  group('Spadina × Harbord / zebra stripes, bicycle box and frontages');
  junction();
  storefronts();
  group('Spadina / southbound carriageway north of Harbord');
  southbound();
  group('Harbord / signal heads and fire standpipe at the corner');
  southMast(p(128.26, 215.54, 0), Y, 'Spadina Ave');
  southMast(p(163.927, 216.59, 0), X, 'Harbord St');
  southMast(p(163.891, 194.04, 0), Y.scale(-1), 'Spadina Ave');
  southMast(p(127.23, 195.27, 0), X.scale(-1), 'Harbord St');
  hydrant(130.934, 216.789, 1.57);
}
