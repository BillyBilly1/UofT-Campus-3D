// Dundas Street West stops 7349 and 8121. Platform plan and shelter
// extents use OpenStreetMap ways 682748615/623 and 682748613/620.
// Film 164, 14, 19 and 22 s: nose, guard tube, catch basin and tapered
// wedge. Glass, hinges and signage outside the view are approximations.
import { M, group, block } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/chinatown/coordinates.js';
import { platforms, islandAt } from '../../../simulation/chinatown/spadina-stop.js';
import { B, quad, pole, rod, face } from '../core/geometry.js';
import { section } from '../buildings/china-blocks.js';
import { inscription } from '../buildings/dundas-inscriptions.js';
import { label } from '../buildings/letters.js';
import { glazing, railPane } from '../buildings/interiors.js';
import { lamp } from './furnishings/lighting.js';
const p = (x, y, z) => new V(x, y, z);
const stone = new M(0xb2aa9d, 0.0214),
  edge = new M(0x9a9386, 0.0214),
  joint = new M(0x685f56, 0.0214);
const amber = new M(0xc99538, 0.0213),
  black = new M(0x332f2b, 0.47),
  dark = new M(0x4c5050, 0.35);
const white = new M(0xe8e6da, 0.22),
  steel = new M(0xa5a7a0, 0.67),
  zinc = new M(0x85867e, 0.42);
const red = new M(0xbd3236, 0.32),
  navy = new M(0x303c44, 0.29);
const light = new M(0xdff2ff, 1.46);

function slab({ north, rows }) {
  for (let i = 1; i < rows.length; i++) {
    const a = rows[i - 1],
      b = rows[i],
      length = b[0] - a[0];
    const pt = (t, f, h = 0) =>
      p(
        a[1] + t * (b[1] - a[1]) + f * (a[2] - a[1] + t * (b[2] - b[1] - a[2] + a[1])),
        a[0] + t * length,
        a[3] + (b[3] - a[3]) * t + h,
      );
    const surface = (l, r, f, g, z, m) => quad(pt(l, f, z), pt(l, g, z), pt(r, g, z), pt(r, f, z), m);
    surface(0, 1, 0, 1, -0.006, joint);
    const count = Math.max(1, Math.round(length / 1.726));
    for (let j = 0; j < count; j++) {
      const l = (j + 0.004) / count,
        r = (j + 0.996) / count;
      surface(l, r, 0, 1, 0, stone);
      for (const sign of [0, 1]) {
        const w = 0.114 / (a[2] - a[1]);
        surface(l, r, sign * (1 - w), sign * (1 - w) + w, 0.004, edge);
      }
      surface(l, r, north ? 0.046 : 0.935, north ? 0.065 : 0.954, 0.006, amber);
    }
    for (const sign of [0, 1]) {
      const l = sign === 0 ? 1 : 0,
        r = 1 - l;
      const u = pt(l, sign),
        v = pt(r, sign);
      quad(p(u.x, u.y, 0), p(v.x, v.y, 0), v, u, edge);
    }
  }
  for (const a of [rows[0], rows.at(-1)]) {
    const [y, l, r, z] = a;
    quad(p(l, y, 0), p(r, y, 0), p(r, y, z), p(l, y, z), edge);
  }
}
function rail(stop) {
  const { north, rows } = stop;
  const a = stop.name ? rows[0][0]+(rows[0][3]<.1?3.62:.26) : north ? 10.91 : -68.32,
    b = stop.name ? rows.at(-1)[0]-(rows.at(-1)[3]<.1?4.17:.22) : north ? 58.61 : -22.93;
  const count = Math.ceil((b - a) / 2.36);
  let last;
  for (let i = 0; i <= count; i++) {
    const y = a + ((b - a) * i) / count,
      [l, r, z] = islandAt(rows, y);
    const x = north ? r - 0.074 : l + 0.074;
    pole(x, y, z - 0.018, z + 1.037, 0.033, zinc, 7);
    pole(x, y, z, z + 0.031, 0.096, dark, 9);
    const q = p(x, y, z);
    if (last) {
      for (const h of [0.12, 0.92, 1.036])
        rod(last.add(Z.scale(h)), q.add(Z.scale(h)), h === 1.036 ? 0.036 : 0.019, zinc, 7);
      // Low expanded-metal panel. The far side is continuous along the
      // carriageway. Both ramps and the tram side remain unobstructed.
      for (let j = 1; j < 9; j++) {
        const v = last.add(q.sub(last).scale(j / 9));
        rod(v.add(Z.scale(0.123)), v.add(Z.scale(0.917)), 0.0081, dark, 4);
      }
      block(Math.min(last.x, x) - 0.032, last.y, Math.max(last.x, x) + 0.032, y);
    }
    last = q;
  }
}
function panel(x, y, w, side, north, stop) {
  const loc = (f, z, d = 0) => p(x + d * side, y + side * f, z);
  const rectangle = (u, v, b, t, d, mat) => face(loc(u, b, d), Y.scale((v - u) * side), Z.scale(t - b), mat);
  rectangle(-w / 2, w / 2, 0.417, 2.328, 0.0, dark);
  rectangle(-w / 2 + 0.04, w / 2 - 0.04, 0.462, 2.292, 0.009, new M(0xdaceb9));
  rectangle(-w / 2 + 0.04, w / 2 - 0.04, 2.039, 2.292, 0.017, red);
  label('510 SPADINA', loc(0, 2.169, 0.02), Y.scale(side), w - 0.182, 0.112, 0.008, white);
  rectangle(-w / 2 + 0.107, w / 2 - 0.107, 1.757, 1.985, 0.019, navy);
  label(north ? 'Northbound' : 'Southbound', loc(0, 1.854, 0.023), Y.scale(side), w - 0.25, 0.086, 0.006, white);
  const names = north
    ? ['Dundas', 'College', 'Willcocks', 'Harbord', 'Sussex', 'Spadina Station']
    : ['Dundas', 'Queen', 'King', 'Queens Quay', 'Union Station'];
  if(stop.name==='Sussex'){
    if(north)names.splice(0,4);
    else names.splice(0,2,'Sussex','Harbord','Willcocks','College','Nassau','Dundas','Queen');
  } else if(stop.name==='Nassau'||stop.name==='College'){
    if(north) names.splice(0,1,'Nassau');
    else names.unshift(...(stop.name==='College'?['College','Nassau']:['Nassau']));
  } else if (stop.name) {
    if (north) names.unshift(...(stop.name==='Queen'?['Queen','Sullivan']:['Sullivan']));
    else if (stop.name==='Queen') names.shift();
    else names[0]='Sullivan';
  }
  const L = -0.311 * w;
  rectangle(L - 0.008, L + 0.008, 0.784, 1.614, 0.025, red);
  for (let i = 0; i < names.length; i++) {
    const z = 1.606 - (i * 0.82) / (names.length - 1);
    const q = loc(L, z, 0.029);
    rod(q, q.add(X.scale(0.009 * side)), 0.024, red, 8);
    rod(q.add(X.scale(0.009 * side)), q.add(X.scale(0.011 * side)), 0.014, white, 7);
    if (names[i]==='Sullivan'||names[i]==='Nassau') {
      const v=loc(.074,z,.035);
      section(v,v.add(Y.scale(side)),()=>inscription(names[i].toUpperCase(),-.134,0,-.025,.268,.05,navy));
    } else label(
      names[i],
      loc(0.074, z, 0.03),
      Y.scale(side),
      Math.min(w - 0.369, 0.034 * names[i].length),
      0.053,
      0.004,
      navy,
    );
  }
  for (let i = 0; i < 5; i++) rectangle(-0.29, 0.29 - i * 0.025, 0.568 + i * 0.022, 0.576 + i * 0.022, 0.024, zinc);
}
function shelter(stop) {
  const {
    north,
    rows,
    shelter: [a, b, count],
  } = stop;
  const s = north ? -1 : 1;
  const at = (t, d, z) => {
    const y = a + t * (b - a),
      [l, r] = islandAt(rows, y);
    return p((north ? r : l) + d * s, y, z);
  };
  // Shallow single-pitch translucent roof on cast post bases.
  for (let i = 0; i <= count; i++) {
    const t = i / count;
    const q = at(t, 0.259, 0.178);
    pole(q.x, q.y, 0.17, 2.721, 0.057, steel, 10);
    pole(q.x, q.y, 0.177, 0.235, 0.156, zinc, 12);
    pole(q.x, q.y, 0.21, 0.322, 0.092, dark, 10);
    rod(at(t, 0.084, 2.642), at(t, 1.409, 2.777), 0.056, steel, 7);
    rod(at(t, 0.259, 2.188), at(t, 0.922, 2.726), 0.033, zinc, 7);
    if (i === count) continue;
    const u = (i + 1) / count;
    quad(at(t, 0.097, 2.699), at(t, 1.402, 2.833), at(u, 1.402, 2.833), at(u, 0.097, 2.699), glazing(railPane));
    for (const [d, z] of [
      [0.087, 2.682],
      [1.394, 2.817],
    ])
      rod(at(t, d, z), at(u, d, z), 0.039, steel, 6);
    quad(at(t, 0.247, 0.418), at(u, 0.247, 0.418), at(u, 0.247, 2.635), at(t, 0.247, 2.635), glazing(railPane));
    for (const z of [0.42, 1.329, 2.642]) rod(at(t, 0.249, z), at(u, 0.249, z), 0.026, zinc, 6);
    for (let j = 0; j < 19; j++) {
      const w = t + ((u - t) * (j + 0.5)) / 19;
      const f = at(w, 0.246, 1.394);
      rod(f.sub(X.scale(0.006)), f.add(X.scale(0.006)), 0.018, white, 5);
    }
    const y = a + (b - a) * (t + u) * 0.5;
    const m = at(0.5 * (t + u), 0.324, 0);
    if (i === 0 || i === count - 1) {
      B(m.x - 0.051, y - 0.509, 0.389, m.x + 0.051, y + 0.509, 2.343, zinc);
      panel(m.x + 0.053 * s, y, 0.986, s, north, stop);
      panel(m.x - 0.053 * s, y, 0.986, -s, north, stop);
    } else {
      const q = at(0.5 * (t + u), 0.508, 0.61);
      B(q.x - 0.218, y - 0.963, 0.588, q.x + 0.218, y + 0.963, 0.653, zinc);
      for (let j = -2; j <= 2; j++)
        B(q.x - 0.182, y + 0.365 * j, 0.649, q.x + 0.182, y + 0.365 * j + 0.034, 0.661, dark);
      for (const d of [-0.672, 0.672]) pole(q.x, y + d, 0.178, 0.593, 0.054, steel, 7);
    }
    const v = at(0.5 * (t + u), 0.609, 2.643);
    B(v.x - 0.051, y - 0.661, 2.611, v.x + 0.051, y + 0.661, 2.665, light);
    lamp(v.x, y, 2.546, 3.84, 0.71, 0xe7f6ff);
  }
}
function sign(stop) {
  const { north, rows } = stop;
  const s = north ? -1 : 1,
    y = stop.signY ?? (north ? 15.2 : -25.99);
  const [l, r] = islandAt(rows, y),
    x = (north ? r : l) + s * 0.218;
  pole(x, y, 0.145, 0.466, 0.209, dark, 10);
  pole(x, y, 0.442, 4.21, 0.132, red, 10);
  for (const h of [0.51, 0.582, 3.835, 4.1]) pole(x, y, h, h + 0.043, 0.155, black, 10);
  pole(x, y, 4.182, 4.268, 0.164, dark, 10);

  B(x - 0.371, y - 0.135, 3.026, x + 0.371, y + 0.135, 3.673, red);
  for (const dir of [-1, 1]) {
    const Yface = y - dir * 0.141;
    label('TTC', p(x, Yface, 3.515), X.scale(dir), 0.523, 0.194, 0.009, white);
    label('510', p(x, Yface, 3.208), X.scale(dir), 0.414, 0.187, 0.009, white);
  }
  B(x - 0.502, y - 0.121, 2.58, x + 0.502, y + 0.121, 2.891, navy);
  for (const d of [-1, 1]) {
    const base = p(x, y - d * 0.124, 2.735);
    if (stop.name) section(base,base.add(X.scale(d)),()=>
      inscription(stop.name==='Queen'?'QUEEN ST W':stop.name==='Sussex'?'SUSSEX AVE':stop.name.toUpperCase()+' ST',-.454,-.008,-.052,.908,.104,white));
    else label('Dundas St W', base, X.scale(d), 0.927, 0.117, 0.005, white);
  }
  B(x - 0.129, y - 0.18, 1.21, x + 0.129, y + 0.18, 1.94, red);
  B(x - 0.139, y - 0.182, 1.284, x + 0.139, y + 0.182, 1.708, white);
  for (const d of [-1, 1]) {
    const front = y - d * 0.185;
    label('510', p(x, front, 1.829), X.scale(d), 0.174, 0.058, 0.003, white);
    label(north ? 'Northbound' : 'Southbound', p(x, front, 1.667), X.scale(d), 0.224, 0.031, 0.003, navy);
    for (let k = 0; k < 8; k++) {
      const z = 1.321 + k * 0.04;
      face(p(x - 0.116 * d, front, z), X.scale(d * 0.051), Z.scale(0.016), red);
      face(p(x - 0.059 * d, front, z), X.scale(d * (0.154 - (k % 4) * 0.018)), Z.scale(0.008), dark);
      face(p(x - 0.059 * d, front, z + 0.012), X.scale(d * 0.091), Z.scale(0.005), zinc);
    }
    for (const dir of [-1, 1])
      for (const h of [1.243, 1.911]) {
        const q = p(x + dir * 0.081, front, h);
        rod(q, q.sub(Y.scale(0.008 * d)), 0.009, zinc, 6);
      }
  }
  B(x - 0.183, y - 0.119, 1.271, x - 0.131, y + 0.119, 1.741, steel);
  B(x + 0.131, y - 0.119, 1.271, x + 0.183, y + 0.119, 1.741, steel);
  for (const d of [-1, 1]) {
    const at = (v, h) => p(x + d * 0.186, y + d * v, h);
    face(at(-0.103, 1.294), Y.scale(0.206 * d), Z.scale(0.418), white);
    label('510', at(0, 1.643), Y.scale(d), 0.156, 0.061, 0.004, red);
    for (let i = 0; i < 10; i++)
      face(
        at(-0.077, 1.323 + i * 0.026).add(X.scale(d * 0.002)),
        Y.scale((0.16 - (i % 3) * 0.019) * d),
        Z.scale(0.007),
        navy,
      );
  }
}
// Secondary signal group at the island nose, opposite the main
// east–west heads. Phase values follow the existing district controller.
function headlamp(stop) {
  const { north } = stop;
  const s = north ? 1 : -1,
    x = north ? -0.057 : -10.021,
    y = north ? 10.238 : -21.693;
  pole(x, y, 0.078, 6.71, 0.083, zinc, 9);
  pole(x, y, 0.114, 0.544, 0.147, dark, 10);
  rod(p(x, y, 5.62), p(x - 5.28 * s, y, 5.62), 0.052, zinc, 7);
  rod(p(x, y, 6.67), p(x - 5.14 * s, y, 5.62), 0.024, steel, 6);
  for (const d of [0.378, 2.225, 4.946]) {
    const a = x - s * d;
    B(a - 0.188, y - 0.149, 4.367, a + 0.188, y + 0.149, 5.579, new M(0xd69b29, 0.28));
    for (let i = 0; i < 3; i++) {
      const v = p(a, y - 0.15 * s, 4.591 + i * 0.371);
      rod(v, v.sub(Y.scale(0.159 * s)), 0.157, black, 10);
      rod(
        v.sub(Y.scale(0.156 * s)),
        v.sub(Y.scale(0.161 * s)),
        0.109,
        new M([0x2ad881, 0xffb323, 0xfb3822][i], -2.1 - i),
        12,
      );
    }
  }
  // High-contrast reflective trim, a cast steel accessible button
  // and sloping rain shield on the crossing side of the pole.
  for (const h of [0.695, 0.817, 1.54]) pole(x, y, h, h + 0.051, 0.089, amber, 10);
  B(x - 0.113, y - 0.121, 1.063, x + 0.113, y + 0.121, 1.444, dark);
  B(x - 0.091, y - 0.132, 1.122, x + 0.091, y + 0.132, 1.399, amber);
  const button = p(x, y - 0.131 * s, 1.201);
  rod(button, button.sub(Y.scale(0.013 * s)), 0.068, black, 12);
  rod(button.sub(Y.scale(0.012 * s)), button.sub(Y.scale(0.022 * s)), 0.043, steel, 12);
  for (const d of [-1, 1]) B(x + d * 0.082, y - 0.116, 1.454, x + d * 0.094, y + 0.116, 1.476, zinc);
  // The east–west faces of this post look along the crossing, not at
  // the streetcar. A red palm and white arrow occupy separate LED rows.
  const stopLamp = new M(0xff4f1c, -4.23);
  const proceedLamp = new M(0xeafffd, -4.22);
  B(x - 0.181, y - 0.204, 2.589, x + 0.181, y + 0.204, 3.226, black);
  for (const d of [-1, 1]) {
    const pixel = (u, v, w, h, m) => face(p(x + d * 0.184, y + d * u, v), Y.scale(w * d), Z.scale(h), m);
    pixel(-0.081, 2.985, 0.146, 0.078, stopLamp);
    pixel(-0.061, 2.946, 0.107, 0.042, stopLamp);
    for (const [i, h] of [0.068, 0.098, 0.114, 0.086].entries()) pixel(-0.078 + 0.036 * i, 3.062, 0.025, h, stopLamp);
    for (let i = 0; i < 5; ++i) pixel(0.049 + 0.01 * i, 2.99 + i * 0.017, 0.034, 0.021, stopLamp);
    pixel(-0.103, 2.741, 0.203, 0.029, proceedLamp);
    for (const side of [-1, 1])
      for (let i = 1; i < 6; i++) pixel(0.073 - i * 0.0126, 2.741 + side * i * 0.013, 0.031, 0.027, proceedLamp);
    B(x + d * 0.177, y - 0.221, 2.882, x + d * 0.303, y + 0.221, 2.898, black);
    B(x + d * 0.177, y - 0.221, 3.224, x + d * 0.303, y + 0.221, 3.25, black);
  }
}
export function streetcarStops() {
  for (const stop of platforms) {
    group(
      stop.north
        ? '510 / Dundas northbound island and glass shelter'
        : '510 / Dundas southbound island and glass shelter',
    );
    slab(stop);
    rail(stop);
    shelter(stop);
    sign(stop);
    headlamp(stop);
  }
}

export function southPlatforms(stops) {
  for (const stop of stops) {
    group('510 / '+stop.name+(stop.north?' northbound':' southbound')+' platform, rail, shelter and stop flag');
    slab(stop);
    rail(stop);
    shelter(stop);
    sign(stop);
  }
}
