import {beverleyLane,huronApron} from '../../../simulation/spadina-beverley.js';
import {east,north} from '../../../simulation/spadina-origin.js';
import {cecilExtension} from '../../spadina/corridor-lots.js';
import { surfaceCuts } from './surface-cuts.js';
import { larchTurn, turnFaces } from '../../../simulation/chinatown/service.js';
// Clip 164, 164–166 s at the lane beside 64 m. Rear routes follow the
// clearances in Toronto 2025 massing. Patching, fittings, loading bays
// and parking arrangements out of frame are reconstruction choices.
import { M, block, group, scene } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/chinatown/coordinates.js';
import { B, face, quad, rod, pole, ring } from '../core/geometry.js';
import { Emitter } from '../core/city.js';
import { car } from '../../../modeling/vehicles/chinatown/vehicle.js';
import { spadinaTrack } from './paving.js';
import { section } from '../buildings/china-blocks.js';

const concrete = new M(0xa7a194, 0.0214),
  curb = new M(0xb5afa2, 0.0212);
const dark = new M(0x373536, 0.15),
  iron = new M(0x343332, 0.33),
  steel = new M(0x898984, 0.47);
const asphalt = new M(0x6d6967, 0.0213),
  sealant = new M(0x3b3939, 0.0213);
const amber = new M(0xd1972f, 0.19),
  white = new M(0xcecabd, 0.17),
  black = new M(0x221f21, 0.12);
const road = (x, y, u, v, h, material) => face(new V(x, y, h), X.scale(u - x), Y.scale(v - y), material);
function drain(x, y, z, r = 0.246) {
  pole(x, y, z, z + 0.008, r + 0.043, dark, 18);
  pole(x, y, z + 0.006, z + 0.012, r, iron, 18);
  ring(new V(x, y, z + 0.011), X, Y, r + 0.024, 0.008, steel, 20);
  for (let i = -6; i <= 6; i++) {
    const a = (i * r) / 7,
      b = Math.sqrt(r * r - a * a);
    road(x - b, y + a - 0.009, x + b, y + a + 0.009, z + 0.016, black);
    road(x + a - 0.006, y - b, x + a + 0.006, y + b, z + 0.018, new M(0x5a554d, 0.39));
  }
}
// Closed loops with a damp rim. An independent deterministic sequence
// avoids changing the street's storefront and vegetation random streams.
function patch(x, y, z, a, b, tone, seed, cut) {
  const k = 15;
  const at = (i) => {
    const t = (2 * Math.PI * i) / k;
    const d = 0.85 + 0.12 * Math.sin(i * 3.85 + seed) + 0.095 * Math.cos(i * 5.24 - seed);
    return new V(x + a * d * Math.cos(t), y + b * d * Math.sin(t), z);
  };
  const c = new V(x, y, z);
  for (let i = 0; i < k; i++) {
    const p = at(i),
      n = at((i + 1) % k);
    if (cut) {
      cut([c,p,n], tone);
      continue;
    }
    const m = p.add(n).scale(0.5);
    quad(c, p, m, n, tone);
  }
}
function split(x, y, z, dx, dy, n, cuts) {
  let a = new V(x, y, z);
  const edge = new V(dy, -dx, 0).unit().scale(0.013);
  for (let i = 0; i < n; i++) {
    const b = a.add(new V(dx + 0.067 * Math.sin(i * 4.517), dy + 0.082 * Math.cos(i * 3.12)));
    if (cuts) cuts([a, a.add(edge), b.add(edge), b], sealant);
    else quad(a, a.add(edge), b.add(edge), b, sealant);
    a = b;
  }
}
function post(x, y, z) {
  pole(x, y, z, z + 0.073, 0.132, iron, 10);
  pole(x, y, z + 0.071, z + 0.941, 0.071, amber, 10);
  pole(x, y, z + 0.685, z + 0.768, 0.072, black, 10);
  pole(x, y, z + 0.808, z + 0.871, 0.073, white, 10);
  pole(x, y, z + 0.936, z + 0.965, 0.062, steel, 10);
}
function sloping(l, r, y, v, z, h, m) {
  quad(new V(l, y, z), new V(r, y, z), new V(r, v, h), new V(l, v, h), m);
}
function apron(l, r, y, t, z, h) {
  quad(new V(l, y, z), new V(r, y, h), new V(r, t, h), new V(l, t, z), concrete);
  for (let i = 1; i < 5; i++) {
    const a = l + ((r - l) * i) / 5,
      b = z + ((h - z) * i) / 5;
    road(a, y, a + 0.015, t, b + 0.004, dark);
  }
}
function sideLane() {
  group('Dundas / west side of 64 m corner and service lane');
  road(57.42, 4.65, 64, 25.04, 0.154, new M(0x8f8984, 0.0213));
  sloping(57.42, 64, 25.04, 28.64, 0.154, 0.019, asphalt);
  road(57.42, 28.64, 64, 48.38, 0.019, asphalt);
  for (const x of [57.42, 64]) {
    const a = x === 64 ? 63.82 : x;
    road(a, 4.65, a + 0.18, 25.04, 0.158, new M(0x625f58, 0.0214));
    sloping(a, a + 0.18, 25.04, 28.64, 0.158, 0.024, dark);
    road(a, 28.64, a + 0.18, 48.38, 0.022, dark);
    const p = new V(x, 25.04, 0.154),
      q = new V(x, 28.64, 0.019);
    if (x > 60) quad(p.sub(Z.scale(0.155)), q.sub(Z.scale(0.022)), q, p, concrete);
    else quad(q.sub(Z.scale(0.022)), p.sub(Z.scale(0.155)), p, q, concrete);
  }
  // The repairs interrupt the wheel-track discolouration. Clip their
  // irregular outlines once, before emitting either track underneath.
  const tint = surfaceCuts();
  patch(63.35, 6.44, 0.16, 0.33, 0.625, new M(0x474646, 0.87), 4, tint);
  for (const [x, y, a, b, c] of [
    [62.96, 5.16, 0.82, 0.39, 0x504b47],
    [61.87, 5.09, 0.79, 0.28, 0x6a655f],
    [62.87, 6.21, 0.83, 0.98, 0x46403e],
    [58.223, 5.28, 0.72, 0.52, 0x736d67],
    [59.63, 8.39, 1.84, 1.01, 0x706c68],
    [58.22, 10.33, 0.59, 0.711, 0x494345],
    [62.64, 16.7, 0.98, 2.644, 0x746f6a],
    [58.84, 21.48, 0.81, 1.77, 0x5b5854],
  ])
    patch(x, y, 0.156 + (x % 1) * 0.002, a, b, new M(c, 0.0213), x, tint);
  for (let j = 0; j < 2; j++) {
    const x = 59.52 + 2.16 * j;
    for (let i = 0; i < 12; i++) {
      const y = 7.42 + i * 1.308;
      const u = x + 0.076 * Math.sin(i * 0.7 + 2 * j);
      const at = (x,t) => new V(x,t,0.1572);
      const l = u - 0.154, r = u + 0.179, t = y + 1.307;
      tint([at(l,y), at(r,y), at(r,t), at(l,t)], new M(i % 3 ? 0x746f69 : 0x776f6e, 0.0213));
    }
  }
  drain(61.72, 5.296, 0.157, 0.274);
  drain(59.291, 5.547, 0.158, 0.149);
  drain(60.71, 19.57, 0.156);
  drain(62.54, 34.82, 0.021);
  const cracks = surfaceCuts();
  split(58.18, 5.04, 0.161, 0.203, 0.106, 16, cracks);
  split(60.57, 5.66, 0.161, -0.049, 0.412, 33, cracks);
  split(58.052, 17.88, 0.161, 0.176, -0.028, 29, cracks);
  split(63.293, 32.72, 0.026, -0.111, 0.105, 52);
  road(57.55, 42.45, 63.91, 43.3, 0.024, new M(0x5a5652, 0.0213));
  road(57.56, 42.45, 63.91, 42.477, 0.029, sealant);
  for (const y of [32.58, 38.18, 47.14]) post(63.76, y, 0.019);
}
function rollerShutters() {
  group('Garage / paired roller shutters, electrical raceway and water channel');
  for (const x of [79.58, 85.31]) {
    B(x - 2.559, -30.747, 0.166, x + 2.559, -30.513, 2.255, iron);
    for (let j = 0; j < 28; j++) {
      const z = 0.194 + 0.071 * j;
      B(x - 2.396, -30.518, z, x + 2.396, -30.431, z + 0.067, new M(j % 4 ? 0x5c5a58 : 0x616161, 0.39));
      if (j === 13 || j === 15)
        for (let k = -3; k <= 3; k++)
          B(x + 0.552 * k - 0.219, -30.43, z + 0.019, x + 0.552 * k + 0.219, -30.423, z + 0.048, black);
    }
    for (const s of [-1, 1]) {
      const a = x + s * 2.489;
      B(a - 0.084, -30.536, 0.156, a + 0.084, -30.307, 2.24, steel);
      for (let i = 0; i < 7; i++) B(a - 0.048, -30.298, 0.23 + 0.289 * i, a + 0.048, -30.277, 0.34 + 0.289 * i, black);
    }
    B(x - 0.19, -30.436, 0.694, x + 0.19, -30.407, 0.748, steel);
    for (const s of [-1, 1]) {
      B(x + s * 1.023 - 0.33, -30.429, 1.678, x + s * 1.023 + 0.33, -30.417, 1.892, amber);
      for (let k = 0; k < 3; k++)
        B(x + s * 1.023 - 0.305 + 0.206 * k, -30.414, 1.678, x + s * 1.023 - 0.219 + 0.206 * k, -30.399, 1.892, black);
    }
    road(x - 2.44, -26.34, x + 2.44, -26.156, 0.16, iron);
    for (let j = 0; j < 50; j++) road(x - 2.44 + j * 0.097, -26.324, x - 2.414 + j * 0.097, -26.171, 0.164, steel);
    road(x - 1.89, -25.976, x + 1.89, -25.837, 0.159, new M(0x9b8246, 0.16));
    const d = x > 82 ? 1 : -1;
    for (let j = 0; j < 3; j++) {
      const h = -18.035 - j * 2.863;
      for (let s of [-1, 1]) {
        const p = new V(x + s * 0.62, h - d * 0.259, 0.162),
          q = new V(x, h + d * 0.259, 0.162);
        const edge = Z.cross(q.sub(p)).unit().scale(0.121);
        quad(p, q, q.add(edge), p.add(edge), white);
      }
    }
    const beam = new M(0xf1eee3, 1.91);
    B(x - 0.79, -29.331, 2.23, x + 0.79, -29.182, 2.289, steel);
    B(x - 0.733, -29.315, 2.211, x + 0.733, -29.198, 2.231, beam);
    scene.currentCity.lights.push(new Emitter(new V(x, -29.252, 2.192), 3.91, 6.05, 0xfdf1d2));
  }
  B(82.09, -30.637, 0.152, 82.77, -30.122, 2.32, concrete);
  B(82.25, -30.128, 0.864, 82.611, -30.054, 1.572, iron);
  for (let k = 0; k < 3; k++)
    B(
      82.357,
      -30.049,
      1.397 - 0.157 * k,
      82.498,
      -30.014,
      1.442 - 0.157 * k,
      new M([0x9a4636, 0xeab454, 0x56735f][k], 0.78),
    );
  for (let x of [76.852, 88.047]) {
    rod(new V(x, -28.62, 1.78), new V(x, -18.56, 1.78), 0.033, steel, 7);
    for (let j = 0; j < 9; j++) {
      const y = -28.461 + 1.194 * j;
      rod(new V(x, y - 0.053, 1.78), new V(x, y + 0.053, 1.78), 0.044, iron, 7);
    }
  }
}

export function access() {
  sideLane();
  rollerShutters();
  garageYard();
  spadina();
  yard();
  hub();
  spadinaTrack();
}

// The Huron and Spadina sidewalks already turn at the main corners.
// Continue them along the realigned shop walls and depressed service cuts.
function spadina() {
  group('Spadina / side pavements, service entrances and gutter strips');
  for (const [x, o] of [
    [-21, -25.14],
    [11.8, 15.07],
  ]) {
    const s = Math.sign(o - x);
    const min = Math.min(x, o),
      max = Math.max(x, o);
    for (const [start, end] of [
      [6.3, 93.9],
      [-75, -17.28],
    ]) {
      B(min, start, -0.012, max, end, 0.132, new M(0x625d53, 0.0214));
      const n = Math.ceil((end - start) / 1.694);
      for (let j = 0; j < n; j++) {
        const a = start + ((end - start) * j) / n,
          b = start + ((end - start) * (j + 1)) / n - 0.012;
        const low = (x < 0 && Math.abs((a + b) / 2 - 25.935) < 1.16) || (a > -85 && a < -80);
        B(x, a, 0.101, x + 0.208 * s, b, low ? 0.137 : 0.15, curb);
        for (let k = 0; k < 2; k++) {
          const l = x + 0.221 * s + ((o - x - 0.221 * s) * k) / 2;
          const r = x + 0.221 * s + ((o - x - 0.221 * s) * (k + 1)) / 2 - 0.009 * s;
          const tone = [0xb2ab9e, 0xb6ada1, 0xb0a89c, 0xa79f93, 0xb1a79b][(j * 7 + 3 * k) % 5];
          B(l, a, 0.132, r, b, 0.151, new M(tone, 0.0214));
        }
        road(Math.min(x - 0.21 * s, x), a, Math.max(x - 0.21 * s, x), b, 0.008, new M(0x6e6966, 0.0213));
      }
    }
    for (let y of [-76.77, -42.52, -26.91, 12.55, 42.51, 63.54]) {
      drain(x - 0.542 * s, y, 0.006, 0.224);
      patch(x - 0.511 * s, y + 0.786, 0.008, 0.189, 0.61, new M(0x565453, 0.74), y);
      const p = x + 1.64 * s;
      road(p - 0.34, y - 0.204, p + 0.34, y + 0.238, 0.156, iron);
      for (let k = 0; k < 8; k++)
        road(p - 0.32, y - 0.179 + 0.051 * k, p + 0.32, y - 0.158 + 0.051 * k, 0.162, new M(0x625b54, 0.39));
    }
    for (let y of [-81.4, -58.2, -34.5, 9.5, 32.1, 54.4, 71.7]) {
      for (let j = 0; j < 4; j++) {
        const a = x - 3.497 * s;
        road(a - 0.044, y + 3.89 * j, a + 0.044, y + 3.89 * j + 2.187, 0.009, white);
        const b = x - 6.67 * s;
        road(b - 0.048, y + 3.89 * j, b + 0.048, y + 3.89 * j + 2.187, 0.01, new M(0xc0b9a3, 0.17));
      }
    }
    for (const y of [-51.1, -23.59, 18.31, 46.38, 64.12]) {
      const u = x - 0.29 * s,
        v = x - 2.431 * s;
      const color = new M(0xaaa89f, 0.21);
      road(Math.min(u, v), y, Math.max(u, v), y + 0.069, 0.009, color);
      road(v - 0.035, y - 0.351, v + 0.035, y + 0.391, 0.009, color);
    }
  }
}

function van(x, y, tint, alongX = false, reversed = false, z = .022) {
  const o = new V(x, y, z),
    a = (alongX ? X : Y).scale(reversed ? -1 : 1);
  section(o, o.add(a), () => car(0, 0, tint, true));
  scene.obstacles.pop();
  const w = alongX ? 2.394 : 1.018,
    d = alongX ? 1.018 : 2.394;
  block(x - w, y - d, x + w, y + d);
}
function yard() {
  group('Rear of Dundas / loading court and east–west laneways');
  // Perimeters of the actual municipal parcels define the routes. A dark
  // seam marks where the strip beside 140870 narrows to a foot passage.
  road(51.38, 25.15, 64.05, 86.6, 0.014, new M(0x68635e, 0.0213));
  road(51.5, 48.38, 141.1, 53.22, 0.019, new M(0x74716f, 0.0213));
  road(77.89, 53.22, 133, 86.6, 0.019, new M(0x686764, 0.0213));
  // South ribbons and the loading court share a station at y=-75.
  // Each strip stops at the cross aisle. No second asphalt under parked cars.
  const larch=new M(0x605d58,.0213);
  for(const [a,b,c] of turnFaces){
    const p=new V(...larchTurn[c]);
    quad(new V(...larchTurn[a]),new V(...larchTurn[b]),p,p,larch);
  }
  for (const [l,r,z,end,m] of [[44.641,51.3,.016,-35.947,asphalt],[75.75,88.64,.018,-35.971,larch]]) {
    sloping(l,r,-75,-73.5,.002,z,m);
    road(l,-73.5,r,-50.751,z,m);
    road(l,-46.069,r,end,z,m);
  }
  road(44.641, -50.751, 128.948, -46.069, 0.019, new M(0x726e69, 0.0213));
  road(88.568, -46.068, 128.947, -45.71, 0.021, asphalt);
  road(126.91, -46.013, 138.1, -43.88, 0.019, concrete);
  road(126.91, -48.15, 128.945, -45.998, 0.023, concrete);
  apron(138.1, 141.1, -45.11, -44.01, 0.018, 0.145);
  apron(141.1, 144.25, 48.38, 53.22, 0.019, 0.149);
  // One ownership boundary at x=320.601. The district transfer stops
  // short of the dogleg behind the Gospel Church, so both old inlets
  // remain even when the six east panels are supplied by downtown.
  const lane=new M(0xaaa79f,.0213),spur=new M(0x777473,.0213);
  for(const {ring,heights,index} of beverleyLane){
    if(cecilExtension&&index>=2)continue;
    const [a,b,c]=ring.map(([x,y],i)=>new V(x-east,y-north,heights[i]));
    quad(a,b,c,c,index===0?concrete:index===1?spur:lane);
  }
  for (const y of [48.52, 52.95]) {
    road(64.52, y, 141.05, y + 0.108, 0.023, new M(0x4c4948, 0.0214));
    road(52.29, y, 57.31, y + 0.108, 0.023, new M(0x4c4948, 0.0214));
  }
  for (const x of [79.56, 95.23, 111.14, 127.61]) {
    drain(x, 51.98, 0.022, 0.312);
    road(x - 3, 49.672, x + 3.17, 49.775, 0.024, new M(0x56514d, 0.0213));
    split(x - 1.152, 49.776, 0.026, 0.124, 0.098, 23);
    patch(x + 1.352, 51.02, 0.025, 0.572, 0.387, new M(0x4e4c49, 0.0213), x);
  }
  for (const [x, y] of [
    [46.984, -63.87],
    [81.036, -61.28],
    [81.319, -77.52],
    [70.12, -48.6],
    [115.07, -48.93],
    [184.55, 52.67],
  ])
    drain(x, y, y < -75 ? .006 : .022);
  for (let j = 0; j < 10; j++) {
    const x = 56 + j * 7.21;
    road(x, -50.266, x + 0.139, -46.64, 0.022, new M(0x4b4745, 0.0213));
    split(x + 0.27, -47.18, 0.023, 0.115, -0.092, 23);
  }
  for (let i = 0; i < 8; i++) {
    const y = 29.447 + i * 2.468;
    road(51.59, y, 56.431, y + 0.061, 0.017, new M(0xb2aa8d, 0.19));
    B(52.114, y + 0.426, 0.015, 52.311, y + 1.81, 0.118, concrete);
  }
  for (let i = 0; i < 18; i++) {
    const x = 80.711 + i * 2.747;
    road(x, 54.5, x + 0.075, 59.76, 0.023, white);
    road(x, 66.76, x + 0.075, 71.92, 0.023, white);
    if (i === 17) continue;
    for (let y of [59.141, 71.265]) {
      B(x + 0.497, y, 0.021, x + 2.227, y + 0.194, 0.142, concrete);
      for (let k = 0; k < 3; k++)
        road(x + 0.613 + 0.588 * k, y + 0.012, x + 0.915 + 0.588 * k, y + 0.181, 0.144, amber);
    }
  }
  for (const x of [78.244, 132.5]) {
    for (const y of [54.44, 60.03, 66.51]) post(x, y, 0.02);
  }
  for (const [x, y, tint, along, rev] of [
    [54.38, 33.09, 0x282937, true, false],
    [54.473, 42.958, 0x5a6268, true, true],
    [84.837, 56.673, 0xd9d8ce, false, true],
    [90.267, 56.72, 0x5a6268],
    [106.852, 56.61, 0x343e48, false, true],
    [109.585, 56.737, 0x7a1e24],
    [120.568, 56.704, 0xd9d8ce],
    [98.584, 68.656, 0x394652],
    [128.71, 68.719, 0x5a6268],
    [78.537, -61.66, 0xd9d8ce],
    [78.61, -72.31, 0x5a6268, false, true],
    [84.22, -96.38, 0x343e48],
  ])
    van(x, y, tint, along, rev, y < -75 ? .006 : .022);
  for (const x of [91.13, 119.94]) {
    for (const s of [-1, 1]) {
      const a = new V(x + 0.728 * s, 63.88, 0.027),
        b = new V(x, 64.67, 0.027),
        d = Z.cross(b.sub(a)).unit().scale(0.154);
      quad(a, b, b.add(d), a.add(d), white);
    }
    road(x - 0.107, 61.781, x + 0.107, 64.341, 0.024, white);
  }
}
function hub() {
  group('Huron / drop to laneway, corner grates and access markings');
  sloping(146.18, 160.5, 48.344, 50.44, 0.119, 0.021, asphalt);
  road(146.18, 50.44, 160.5, 91, 0.021, new M(0x5b5957, 0.0213));
  for (const x of [146.89, 159.86]) {
    for (const y of [50.948, 68.42, 82.49]) drain(x, y, 0.023, 0.262);
  }
  for (let j = 0; j < 14; j++) {
    const x = 146.48 + 1.006 * j;
    road(x, 50.93, x + 0.437, 52.781, 0.027, new M(j % 4 ? 0xd3ccc2 : 0xbdb7a7, 0.17));
  }
  for (let i = 0; i < 12; i++) {
    const y = 55.39 + 2.668 * i;
    road(148.4, y, 148.472, y + 1.676, 0.024, white);
    road(158.05, y, 158.122, y + 1.676, 0.024, white);
  }
  road(146.22, 54.06, 160.31, 54.365, 0.025, white);
  van(147.29, 60.869, 0x394652);
  van(157.568, 66.392, 0x343e48, false, true);
  van(147.29, 76.845, 0xd9d8ce);
  // Open corners beside the Spadina back lane. No fence across the gap.
  for (let x of [145.08, 161.34]) {
    for (let y of [48.26, 54.99]) {
      const t=x>160 && y===48.26 ? 48.901 : y;
      post(x,t,x>160?huronApron(x,t):.149);
    }
  }
}

// The garage closes onto the service yard. The rear utility room and
// door hardware are reconstructed, since #164 shows only the street side.
function garageYard() {
  group('Dundas / garage rear, utility access and loading apron');
  const clay = new M(0x825747, 0.0215),
    lintel = new M(0x9f9280, 0.0214);
  const panel = new M(0x625f56, 0.34),
    paint = new M(0x796456, 0.39);
  B(76.64, -31.116, 0.05, 88.77, -30.979, 2.504, clay);
  B(76.59, -31.209, 2.433, 88.81, -30.781, 2.635, lintel);
  B(76.56, -31.225, 2.625, 88.83, -30.78, 2.689, steel);
  B(76.59, -31.178, 0.076, 88.8, -31.106, 0.316, concrete);
  for (const x of [76.62, 79.97, 85.28, 88.47]) {
    B(x, -31.243, 0.148, x + 0.283, -31.103, 2.433, clay);
    B(x - 0.019, -31.258, 0.141, x + 0.304, -31.127, 0.39, concrete);
  }
  B(80.58, -31.252, 0.162, 84.964, -31.108, 2.291, iron);
  for (let i = 0; i < 29; i++) {
    const z = 0.191 + i * 0.071;
    B(80.7, -31.263, z, 84.85, -31.243, z + 0.066, i % 7 === 0 ? panel : paint);
  }
  B(82.4, -31.299, 0.642, 83.243, -31.236, 0.731, steel);
  B(77.393, -31.23, 0.15, 78.641, -31.109, 2.242, iron);
  B(77.49, -31.24, 0.167, 78.551, -31.227, 2.174, panel);
  for (let j = 0; j < 10; j++) B(77.68, -31.263, 0.356 + j * 0.031, 78.368, -31.233, 0.369 + j * 0.031, iron);
  pole(78.357, -31.302, 0.925, 1.152, 0.018, steel, 7);
  B(77.869, -31.255, 1.499, 78.174, -31.236, 1.732, white);
  B(77.878, -31.26, 1.64, 78.166, -31.255, 1.722, new M(0x932e25));
  for (let j = 0; j < 3; j++) B(77.891, -31.258, 1.539 + j * 0.026, 78.141, -31.256, 1.549 + j * 0.026, iron);
  B(85.892, -31.177, 1.19, 88.04, -31.092, 2.176, iron);
  for (let j = 0; j < 14; j++) B(85.934, -31.218, 1.22 + j * 0.065, 87.997, -31.171, 1.251 + j * 0.065, steel);
  for (const x of [79.314, 85.753, 88.1]) {
    pole(x, -31.222, 0.204, 2.642, 0.057, steel, 10);
    for (const z of [0.48, 1.69, 2.31]) pole(x, -31.222, z, z + 0.036, 0.073, iron, 10);
    rod(new V(x, -31.22, 0.225), new V(x, -31.39, 0.155), 0.058, steel, 8);
  }
  for (const x of [78.07, 82.815]) {
    B(x - 0.324, -31.401, 2.252, x + 0.324, -31.109, 2.389, iron);
    B(x - 0.277, -31.355, 2.226, x + 0.277, -31.187, 2.272, new M(0xe6ddc5, 1.69));
    scene.currentCity.lights.push(new Emitter(new V(x, -31.39, 2.18), 4.81, 3.83, 0xffe9bf));
  }
  for (const x of [79.992, 85.46]) post(x, -31.671, 0.157);
  road(76.267, -34.51, 88.72, -30.98, 0.157, concrete);
  sloping(76.267, 88.72, -36, -34.51, 0.021, 0.157, concrete);
  for (let i = 0; i < 7; i++) {
    const x = 76.649 + 1.862 * i;
    road(x, -34.51, x + 0.011, -31.123, 0.161, sealant);
  }
  road(76.338, -36.219, 88.569, -36.015, 0.022, iron);
  for (let i = 0; i < 109; i++) road(76.419 + i * 0.111, -36.204, 76.451 + i * 0.111, -36.033, 0.026, steel);
  drain(84.611, -38.61, 0.02, 0.302);
  patch(80.163, -39.72, 0.022, 0.842, 0.572, sealant, 23);
  patch(78.257, -38.86, 0.023, 0.507, 0.793, new M(0x444345, 0.0213), 11);
  for (let i = 0; i < 6; i++) {
    const y = -43.99 + i * 1.199;
    const a = new V(80.438, y, 0.023),
      b = a.add(new V(-0.917, 0.895));
    const d = new V(0.054, 0.052);
    quad(a, b, b.add(d), a.add(d), new M(0xb5a06b, 0.19));
  }
}
