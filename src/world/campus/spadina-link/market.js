import {columns,ramp,parkingCount,parkingOpening} from './parking-plan.js';
import {insideParking,southPortal} from './parking-interior.js';
import { lobby, nassauSchool } from './nassau-school.js';
import {
  M,
  B,
  v,
  quad,
  tri,
  place,
  group,
  perimeter,
  roofPlate,
  pipe,
  arc,
  ellipse,
  rod,
  lights,
  ledge,
  under,
  panel,
  pair,
  paint,
  lit,
  iron,
  zinc,
  lead,
  brass,
  cream,
  glow,
  stone,
  satin,
  ash,
  limestone,
  tar,
  ink,
  bronze,
  casing,
  line,
  concrete,
  shade,
  outerGlass,
} from './detail.js';
import { doorLeaf, entrance } from './blocks.js';

import { marketMarkers } from './addresses.js';
const cotton = new M(0xc2baad, 0.0214),
  tan = new M(0xb9936c, 0.0215),
  tileRed = new M(0x914232, 0.0215),
  tileOrange = new M(0xb16145, 0.0215),
  sun = new M(0xf7c135, 0.39);

function industrialBay(a, b, z, t, red, lowWindow = false) {
  const post = Math.min(0.239, (b - a) * 0.115),
    l = a + post,
    r = b - post,
    s = z + (t - z) * (lowWindow ? 0.115 : 0.284),
    top = t - (t - z) * 0.127;
  const material = red ? tileRed : tan,
    metal = red ? iron : paint.bottle;
  panel(a, l, 0, z, t, material);
  panel(r, b, 0, z, t, material);
  panel(l, r, 0, z, s, material);
  panel(l, r, 0, top, t, material);
  lights(l, r, s, top, 4, metal, 0, 1.12);
  casing(l, r, 0.052, s, top, metal, 0.063);
  for (let i = 1; i < 4; i++) {
    const x = l + (i * (r - l)) / 4;
    panel(x - 0.025, x + 0.024, 0.048, s, top, metal);
  }
  panel(l, r, 0.044, s + (top - s) * 0.542, s + (top - s) * 0.572, metal);
  if (!lowWindow) {
    B(l - 0.068, -0.092, s - 0.128, r + 0.068, 0.079, s + 0.027, red ? limestone : stone);
    B(a - 0.147, -0.108, z, a + 0.148, 0.059, t, red ? tileOrange : cotton);
  }
}
function loftLobby(a, b, t, no) {
  const x = (a + b) / 2;
  for (const [l, r] of [
    [a, x - 0.989],
    [x + 0.989, b],
  ])
    industrialBay(l, r, 0.01, t, true, true);
  for (const p of pair) doorLeaf(x + p * 0.481, 0.391, 0.189, 2.722, 0.943, iron, true);
  for (const p of [x - 0.988, x + 0.988]) {
    B(p - 0.068, -0.096, 0.126, p + 0.069, 0.464, t - 0.771, iron);
    B(p - 0.193, -0.189, t - 0.841, p + 0.193, 0.173, t - 0.692, stone);
  }
  B(x - 1.054, -0.212, 0.063, x + 1.046, 0.597, 0.191, stone);
  B(x-.953,-.021,2.639,x+.957,.878,2.694,iron);
  lights(x - 0.953, x + 0.957, 2.692, t - 0.542, 3, iron, 0, 0.87);
  B(a - 0.026, -0.886, t - 0.738, b + 0.024, 0.104, t - 0.144, iron);
  line('KENSINGTON MARKET LOFTS', x, -0.893, t - 0.436, b - a - 0.377, 0.211, cream);
  B(b - 0.639, -0.123, 1.129, b - 0.193, 0.013, 1.871, satin);
  line(no, b - 0.423, -0.132, 1.662, 0.384, 0.173, ink);
  for (let j = 0; j < 4; j++) panel(b - 0.61, b - 0.238, -0.139, 1.216 + j * 0.085, 1.243 + j * 0.085, lead);
  panel(a, b, 0, t - 0.144, t, tileRed);
}
export function lofts(id, r, h) {
  const red = id === 140535,
    no = red ? '21' : '160';
  group(
    (red ? '21 Nassau · former school rooms' : '160 Baldwin · market frontage') + ' / Kensington Market Lofts / ' + id,
  );
  roofPlate(r, h, ash);
  if(red)lobby();
  perimeter(r, (w, i) => {
    if(red&&nassauSchool(i,w,h,entrance))return;
    const main = i===1&&!red;
    const levels = red ? 4 : 6;
    const pitch = (h - 4.109) / (levels - 1);
    const count = !red && i === 1 ? 15 : Math.max(1, Math.round(w / (red ? 4.131 : 4.739)));
    if (w < 2.534) {
      panel(0, w, 0, 0.02, h, red ? tileRed : tan);
      ledge(0, w, 0.098, h - 0.148, 0.192, lead);
      return;
    }
    for (let j = 0; j < count; j++) {
      const a = (j * w) / count,
        b = ((j + 1) * w) / count;
      if (main&&j===7) loftLobby(a, b, 4.109, no);
      else if (main) {
        const k = a + (b - a) * 0.646;
        industrialBay(a, k, 0.036, 4.109, false, true);
        entrance(k, b, 0.033, 4.109, tan, iron, no, 'd');
        B(a + 0.051, -0.151, 3.021, b - 0.055, 0.013, 3.831, iron);
        if (j < 5 || j > 9)
          shade(a + 0.087, b - 0.086, -0.176, 3.187, 0.887, 0.277, j < 5 ? paint.leaf : paint.bottle, cream);
      } else industrialBay(a, b, 0.037, 4.109, red);
      for (let f = 1; f < levels; f++) {
        const z = 4.109 + (f - 1) * pitch;
        industrialBay(a, b, z, z + pitch, red);
        if ((!red && i === 5 && j > 1 && j < 12 && f > 1) || (red && i === 0 && f > 1)) {
          B(a, -1.116, z - 0.041, b, 0.056, z + 0.161, concrete);
          panel(a, b, -1.021, z + 0.164, z + 1.148, outerGlass);
          for (const u of [a, (a + b) / 2, b]) B(u - 0.026, -1.067, z + 0.132, u + 0.026, -0.985, z + 1.183, zinc);
          panel(a, b, -1.079, z + 1.148, z + 1.189, zinc);
        }
      }
    }
    for (let a = 0; a < w; a += 20) {
      const b = Math.min(w, a + 20);
      ledge(a, b, 0.131, 4.021, 0.184, cotton);
      ledge(a, b, 0.179, h - 0.241, 0.191, cotton);
      ledge(a, b, 0.229, h - 0.054, 0.151, iron);
    }
  });
}

function greenP(x, z, w) {
  B(x - w * 0.513, -0.158, z - w * 0.517, x + w * 0.513, 0.029, z + w * 0.512, paint.green);
  ellipse(x, -0.168, z, w * 0.838, w * 0.838, cream, 26);
  ellipse(x, -0.176, z, w * 0.681, w * 0.681, paint.green, 26);
  line('P', x, -0.19, z, w * 0.435, w * 0.521, lit.white, 0);
}
// 161 Baldwin / 20 St Andrew, City parking facility. The open decks have
// a continuous interior ceiling and floor, handrails and a recessed core.
export function garage(id, r, h) {
  group('161 Baldwin to 20 St Andrew · Green P garage, ramps and stair / ' + id);
  const d = h / 4;
  insideParking(h);
  const [l,s,rgt,n]=ramp;
  const opening=[[l,s],[l,n],[rgt,n],[rgt,s]];
  for (let j = 1; j <= 4; j++) {
    roofPlate(r, j * d - 0.164, ash, true, opening);
    roofPlate(r, j * d, concrete, false, opening);
    // Reveal of the slab around the inclined drive. The upper landing
    // joins the south side, the lower landing the north side.
    for(const x of [l,rgt]){
      B(x-.121,s,j*d-.166,x+.119,n,j*d+.116,ash);
      for(let u=s+.21;u<n;u+=2.42)pipe(x,u,j*d+.091,j*d+.973,.028,zinc,6);
      B(x-.041,s,j*d+.932,x+.045,n,j*d+.998,iron);
    }
    if(j===4)B(l,n,h-.161,rgt,n+.136,h+.913,concrete);
  }
  perimeter(r, (w, i) => {
    const c = parkingCount(w);
    if (w < 2.737) {
      panel(0, w, 0, 0, h, ash);
      return;
    }
    for (let j = 0; j < c; j++) {
      const a = (j * w) / c,
        b = ((j + 1) * w) / c,
        x = (a + b) / 2;
      const open = parkingOpening(i,j);
      B(a - 0.236, -0.049, 0.059, a + 0.234, 0.419, h + 0.993, concrete);
      for (let k = 0; k < 4; k++) {
        const z = d * k;
        B(a, -0.044, z + d - 0.526, b, 0.131, z + d, stone);
        B(a, -0.011, z + d - 0.169, b, 0.136, z + d - 0.109, cotton);
        under(a, b, 0.115, 1.471, z + d - 0.527, ash, true);
        if (!open || k) {
          B(a, 0.033, z + 0.044, b, 0.191, z + 0.896, concrete);
          panel(a, b, 0.019, z + 0.113, z + 0.667, ash);
          for (const p of [z + 0.932, z + 1.061]) B(a, 0.028, p, b, 0.062, p + 0.029, zinc);
          for (let u = a + 0.53; u < b; u += 0.91) B(u - 0.026, 0.018, z + 0.885, u + 0.024, 0.07, z + 1.096, iron);
          if (k === 0 && i === 1)
            for (let u = a + 0.22; u < b - 0.083; u += 0.177)
              panel(u, u + 0.024, 0.175, z + 0.877, z + d - 0.481, iron);
        } else {
          for (const u of [a + 0.544, b - 0.544]) pipe(u, -0.301, 0.109, 0.886, 0.072, sun, 7);
          if(i===9)southPortal(a,b,d);
          else {
            B(a,-.177,z+d-.57,b,.051,z+d-.088,paint.green);
            line('PARKING',x,-.182,z+d-.334,b-a-1.221,.261,lit.white,1);
          }
          if(i!==9)greenP(b + 0.041, z + d + 0.964, 1.516);
        }
        if (w > 6.224) under(x - 0.841, x + 0.841, 1.387, 1.469, z + d - 0.226, glow, true);
      }
      B(a, 0.028, h, b, 0.258, h + 0.89, cotton);
      B(a, -0.027, h + 0.853, b, 0.282, h + 0.951, lead);
    }
  });
  for(const [x,y] of columns) B(x-.241,y-.229,.026,x+.238,y+.246,h,ash);
  for (const [x, y, u, t] of [
    [37.11, -724.414, 86.317, -719.269],
    [37.21, -733.017, 85.849, -728.328],
    [37.22, -751.204, 85.925, -746.561],
  ]) {
    for (let p = x; p < u; p += 2.508) under(p, p + 0.086, y, t, h + 0.016, cream);
    for (let p = x; p < u; p += 16) under(p, Math.min(u, p + 16), t - 0.076, t, h + 0.015, cream);
  }
  for (const [x, u] of [
    [31.52, 36.466],
    [44.237, 49.195],
    [59.972, 64.981],
  ]) {
    for (let y = -782.581; y < -754.147; y += 2.621) under(x, u, y, y + 0.084, h + 0.021, cream);
  }
  for (let k = 0; k < 4; k++) {
    const low = k ? k*d : .146, high = (k+1)*d;
    quad(v(l,n,low),v(l,s,high),v(rgt,s,high),v(rgt,n,low),concrete);
    quad(v(rgt,n,low-.164),v(rgt,s,high-.164),v(l,s,high-.164),v(l,n,low-.164),ash);
    for(const x of [l,rgt]){
      const side = [v(x,s,high-.164),v(x,n,low-.164),v(x,n,low),v(x,s,high)];
      if(x===l)side.reverse();
      quad(...side,stone);
      rod(v(x,n,low+.131),v(x,s,high+.131),.145,stone,6);
    }
  }
}
function surface(x, y, z, a, b, c, m, n = 12) {
  const p = (i, j) => {
    const t = (Math.PI * 2 * i) / n,
      d = Math.PI * (j / 8 - 0.5);
    return v(x + a * Math.cos(t) * Math.cos(d), y + b * Math.sin(t) * Math.cos(d), z + c * Math.sin(d));
  };
  for (let i = 0; i < n; i++) for (let j = 0; j < 8; j++) quad(p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1), m);
}
function chair() {
  const cat = new M(0x504438, 0.427);
  B(-0.403, -0.363, 6.581, 0.41, 0.372, 6.703, sun);
  for (const s of pair) {
    for (const t of pair) {
      rod(v(s * 0.391, t * 0.363, 5.846), v(s * 0.319, t * 0.282, 6.642), 0.037, sun, 7);
    }
    rod(v(s * 0.391, 0.363, 6.588), v(s * 0.422, 0.537, 7.651), 0.039, sun, 7);
    rod(v(s * 0.369, -0.337, 6.128), v(s * 0.367, 0.356, 6.128), 0.026, sun, 6);
  }
  for (let i = -2; i <= 2; i++) rod(v(0.124 * i, 0.34, 6.695), v(0.124 * i, 0.486, 7.514), 0.021, sun, 6);
  B(-0.438, 0.459, 7.412, 0.438, 0.531, 7.648, sun);
  // A seated bronze cat. The tail turns over the seat edge and down the pole.
  surface(-0.007, -0.026, 6.921, 0.281, 0.207, 0.226, cat);
  surface(0.103, -0.116, 7.119, 0.198, 0.167, 0.286, cat);
  surface(0.178, -0.165, 7.448, 0.179, 0.169, 0.149, cat);
  for (const s of pair) {
    rod(v(0.16 + s * 0.114, -0.124, 7.499), v(0.148 + s * 0.168, -0.136, 7.687), 0.081, cat, 5, 0.008);
    surface(0.17 + 0.052 * s, -0.311, 7.461, 0.014, 0.02, 0.013, brass, 7);
    rod(v(0.123 + s * 0.083, -0.116, 7.112), v(0.168 + s * 0.083, -0.201, 6.736), 0.047, cat, 7);
    surface(0.16 + s * 0.088, -0.231, 6.734, 0.041, 0.098, 0.039, cat, 8);
  }
  const tail = [
    [-0.166, -0.169, 6.852],
    [-0.343, -0.244, 6.789],
    [-0.461, -0.282, 6.694],
    [-0.489, -0.288, 6.509],
    [-0.442, -0.294, 6.386],
    [-0.369, -0.304, 6.389],
  ];
  for (let i = 1; i < tail.length; i++) rod(v(...tail[i - 1]), v(...tail[i]), 0.033, cat, 7);
}
function globe() {
  const world = new M(0x367f9e, 0.434);
  surface(0.012, 0, 6.522, 0.598, 0.598, 0.598, world, 20);
  const p = (a, b, r) =>
    v(0.012 + r * Math.cos(a) * Math.cos(b), r * Math.sin(a) * Math.cos(b), 6.522 + r * Math.sin(b));
  for (let k = 0; k < 12; k++)
    for (let j = 0; j < 12; j++) {
      const b = Math.PI * (j / 12 - 0.5);
      rod(p((k * Math.PI) / 6, b, 0.609), p((k * Math.PI) / 6, b + Math.PI / 12, 0.609), 0.013, satin, 4);
    }
  for (let k = -2; k <= 2; k++)
    for (let j = 0; j < 24; j++) {
      const b = (k * Math.PI) / 6;
      rod(p((j * Math.PI) / 12, b, 0.609), p(((j + 1) * Math.PI) / 12, b, 0.609), 0.013, satin, 4);
    }
  const orbit = (t) => v(0.928 * Math.cos(t), 0.786 * Math.sin(t), 6.527 + 0.298 * Math.cos(t));
  for (let j = 0; j < 24; j++) rod(orbit((j * Math.PI) / 12), orbit(((j + 1) * Math.PI) / 12), 0.026, sun, 6);
  for (const [a, m] of [
    [0.23, paint.red],
    [1.89, sun],
    [3.842, paint.green],
    [5.117, paint.orange],
  ]) {
    const q = orbit(a);
    rod(q, q.add(v(0, 0, -0.253)), 0.012, brass, 5);
    surface(q.x, q.y, q.z - 0.353, 0.12, 0.122, 0.116, m, 8);
    rod(q.add(v(0, 0, -0.262)), q.add(v(0.086, 0, -0.21)), 0.019, paint.leaf, 4);
  }
}
export function markers() {
  marketMarkers.forEach(([x, y], i) => {
    group(
      i
        ? 'St Andrew • Kensington Market / Home Again, Home Again'
        : 'Baldwin • Kensington Market / To Market, To Market',
    );
    place(v(x, y, 0), v(0, 1, 0), () => {
      const skin = i ? paint.red : paint.blue;
      pipe(0, 0, 0.056, 0.282, 0.23, lead, 12);
      pipe(0, 0, 0.277, 5.893, 0.102, skin, 12);
      for (const z of [0.297, 0.527, 3.604, 4.001, 5.733]) pipe(0, 0, z, z + 0.107, 0.134, iron, 12);
      pipe(0, 0, 5.831, 5.908, 0.338, lead, 12);
      for (let j = 0; j < 4; j++) {
        const a = Math.PI * 0.5 * (j + 0.5);
        pipe(0.163 * Math.cos(a), 0.163 * Math.sin(a), 0.263, 0.327, 0.023, zinc, 6);
      }
      for (const s of pair) {
        arc(0, -0.103 * s, 4.397, 1.313, 0.407, 0.027, iron, 16);
        B(-1.355, -0.105, 4.088, 1.355, 0.105, 4.466, iron);
        B(-0.763, -0.095, 3.766, 0.768, 0.095, 4.099, iron);
        place(v(0, -0.113 * s, 0), v(s, 0, 0), () => {
          line('Kensington', 0, -0.003, 4.279, 2.379, 0.287, cream, 3);
          line('market', 0, -0.004, 3.934, 1.261, 0.202, sun, 3);
        });
      }
      if (i) chair();
      else globe();
    });
  });
}
