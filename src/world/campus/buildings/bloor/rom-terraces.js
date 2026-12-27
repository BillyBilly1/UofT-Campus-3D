// 2024 Toronto ortho and OIDs 139765/6/9. The blue triangles in Liza's
// Garden are beds of recycled glass, not holes through the galleries.
import { B, M, X, Y, Z, v, rod, quad, tri, pair, glazing, zinc, cream, lead, mix } from './detail.js';
import { Dice } from '../design.js';

const copper = new M(0x756663, 0.34),
  joint = new M(0x4d4544, 0.32),
  flashing = new M(0x8b807a, 0.37),
  kerb = new M(0xb7ada0, 0.0214),
  felt = new M(0x898580, 0.0214),
  trim = new M(0xb4b3ad, 0.431);

function slopes(x, y, u, end, z, h) {
  const c = (x + u) / 2;
  for (const s of pair) {
    const t = s === 1 ? u : x;
    const p = v(t, y, z), q = v(c, y, h), d = Y.scale(end - y);
    const pts = [p, p.add(d), q.add(d), q];
    quad(...(s > 0 ? pts : pts.reverse()), copper);
    const n = Math.ceil((end - y) / 0.578);
    for (let j = 0; j <= n; j++) {
      const a = d.scale(j / n);
      rod(p.add(a), q.add(a), 0.026, joint, 4);
    }
    B(t - 0.122, y, z - 0.096, t + 0.122, end, z + 0.115, flashing);
  }
  B(c - 0.166, y - 0.051, h - 0.193, c + 0.166, end + 0.052, h + 0.06, flashing);
  tri(v(x, y, z), v(u, y, z), v(c, y, h), kerb);
  tri(v(u, end, z), v(x, end, z), v(c, end, h), kerb);
}

export function eastRoof(y, end, south) {
  const x = south ? 895.916 : 894.918;
  const z = south ? 20.343 : 19.08;
  const h = south ? 24.718 : 22.419;
  // The true standing-seam roofs are narrower than the masonry walls.
  const w = south ? 9.98 : 9.68;
  const left = 889.079, right = south ? 910.02 : 909.518;
  B(left, y + 0.751, 17.532, right, end - 0.741, z - 0.107, kerb);
  B(left, y + 0.719, z - 0.109, right, end - 0.726, z + 0.031, felt);
  slopes(x, y + 0.793, x + w, end - 0.779, z, h);
  // Low crosswalls visible in the paired edge gutters.
  for (let j = 0; j <= 9; j++) {
    const t = y + 0.817 + j * (end - y - 1.637) / 9;
    for (const [a, b] of [[left, x], [x + w, right]]) {
      B(a, t - 0.096, z - 0.093, b, t + 0.096, z + 0.458, kerb);
      B(a - 0.032, t - 0.116, z + 0.414, b + 0.034, t + 0.116, z + 0.496, lead);
      if (j < 9) B(a + 0.033, t + 0.142, z + 0.021, b - 0.033, t + (end - y - 1.637) / 9 - 0.146, z + 0.076, felt);
    }
  }
  for (const t of [left, right]) {
    B(t - 0.104, y + 0.686, 17.529, t + 0.108, end - 0.688, z + 0.346, kerb);
    B(t - 0.135, y + 0.678, z + 0.339, t + 0.144, end - 0.678, z + 0.43, flashing);
  }
}

function rotunda() {
  const h = 25.436, r = 6.939;
  const p = (i, radius, z) => v(900.22 + radius * Math.cos((i + 0.5) * Math.PI / 4),
    531.427 + radius * Math.sin((i + 0.5) * Math.PI / 4), z);
  B(890.551, 521.782, 22.17, 909.939, 541.447, 23.344, kerb);
  B(890.537, 521.776, 23.328, 909.96, 541.472, 23.455, felt);
  for (let i = 0; i < 8; i++) {
    const j = i + 1;
    for (const [lo, hi, rad, m] of [[23.38,24.16,8.399,kerb], [24.16,24.399,8.478,cream], [24.399,h,7.44,kerb], [h, h + 0.135,7.61,lead]]) {
      quad(p(i,rad,lo), p(j,rad,lo), p(j,rad,hi), p(i,rad,hi), m);
      tri(v(900.22,531.427,hi), p(i,rad,hi), p(j,rad,hi), m);
    }
    const a = p(i, r, h + 0.129), b = p(j, r, h + 0.129);
    const c = p(j, 1.623, 27.943), d = p(i, 1.623, 27.943);
    quad(a,b,c,d,copper);
    for (let k = 0; k < 7; k++)
      rod(mix(a,b,k/7), mix(d,c,k/7), k ? 0.027 : 0.077, k ? joint : flashing, 5);
    rod(a, b, 0.079, flashing, 5);
    quad(d, c, p(j,1.623,28.354), p(i,1.623,28.354), glazing(-7));
    rod(d, p(i,1.623,28.379), 0.067, trim, 6);
    tri(p(i,1.796,28.36), p(j,1.796,28.36), v(900.22,531.427,28.74), copper);
  }
  // At the west end of the rotunda the cover changes to a linear lantern.
  B(885.41, 520.411, 21.052, 890.68, 541.31, 23.131, kerb);
  for (const s of pair) {
    const x = 888.07;
    const p = (y, t) => v(x + s * t * 2.17, y, 24.16 - t * 0.904);
    for (let j = 0; j < 14; j++) {
      const y = 521.001 + 1.399 * j, u = y + 1.399;
      const pts = [p(y,0), p(y,1), p(u,1), p(u,0)];
      quad(...(s > 0 ? pts : pts.reverse()), glazing(-7));
      rod(p(y,0), p(y,1), 0.066, zinc, 5);
    }
    for (const t of [0.014,0.49,1]) rod(p(521.001,t),p(540.59,t),0.062,trim,5);
  }
}

function liza() {
  // Based on the CSLA roof studies and the 2024 ortho. The beds slope
  // slightly towards triangular channels filled with blue glass aggregate.
  const soil = new M(0x575941, 0.0217), aqua = new M(0x92becf, 0.44);
  const dice = new Dice(139765);
  const herbs = [0x657442,0x586539,0x768252,0x8f7896,0x94718b,0x797646,0x5d7543].map(c => new M(c,0.0217));
  B(813.746,482.084,25.043,833.436,523.762,25.312,soil);
  const beds = [
    [[816.8,482.5],[825.63,491.11],[816.6,495.35]],
    [[832.87,482.5],[832.89,497.15],[826.928,491.97]],
    [[822.256,499.014],[832.889,511.16],[832.884,505.17]],
    [[816.361,507.837],[816.401,511.822],[825.754,509.816]],
    [[822.85,514.206],[832.841,517.19],[832.801,521.34]],
  ];
  for (const corners of beds) {
    const points = corners.map(([x,y]) => v(x,y,25.541));
    const [p,q,r] = points;
    if (q.sub(p).cross(r.sub(p)).z < 0) points.reverse();
    tri(...points,aqua);
    for (let k=0;k<3;k++) {
      const a=points[k], b=points[(k+1)%3], dz = Z.scale(0.251);
      quad(a.sub(dz),b.sub(dz),b,a,trim);
      rod(a,b,0.066,zinc,5);
    }
    for (let j = 0; j < 156; j++) {
      const u = dice.sample(0.065,0.964), t = dice.sample(0.063,0.94);
      const a = mix(mix(p,q,t),r,u), b = a.add(X.scale(0.094));
      tri(a,b,a.add(v(0,0.084,0.047)),j%2 ? cream : zinc);
    }
  }
  for (let j = 0; j < 1880; j++) {
    const x = dice.sample(814.021,833.219), y = dice.sample(482.32,522.906);
    const t = dice.sample(0.183,0.348), p = v(x,y,25.306), m=dice.pick(herbs);
    if (beds.some(points => {
      const sides = points.map(([u,v],k) => {
        const [a,b] = points[(k+1)%3];
        return (a-u)*(y-v)-(b-v)*(x-u);
      });
      return sides.every(i=>i>0) || sides.every(i=>i<0);
    })) continue;
    const q = p.add(v(0,t,t)), u = p.add(v(t,t*0.292,0));
    tri(p,u,q,m); tri(q,p.sub(X.scale(t)),p,m);
    tri(p.sub(Y.scale(t)),u,q,m);
  }
  const bark = new M(0x695139,0.27);
  for (const [x,y,h] of [[814.56,485.23,1.92],[829.78,499.16,1.71],[823.7,506.98,2.24],[831.37,514.18,1.94]]) {
    const p = v(x,y,25.289), q = p.add(v(0.057,-0.086,h));
    rod(p,q,0.058,bark,6,0.024);
    for (let i=0;i<9;i++) {
      const a=i*2.39996, r=(1-i/12)*0.678;
      const t = mix(p,q,0.64+i*0.049).add(v(r*Math.cos(a),r*Math.sin(a),0.076));
      rod(mix(p,q,0.39+i*0.046),t,0.029,bark,5,0.014);
      for (let k=0;k<24;k++) {
        const s=t.add(v(dice.sample(-0.25,0.25),dice.sample(-0.26,0.27),dice.sample(-0.16,0.181)));
        const d=v(Math.sin(k*2.4)*0.21,Math.cos(k*2.4)*0.21,dice.sample(-0.091,0.092));
        tri(s.sub(d),s.add(d),s.add(Z.cross(d)).add(Z.scale(0.168)),herbs[k%3]);
      }
    }
  }
  for (const x of [825.97,826.49]) {
    rod(v(x,502.91,25.313),v(x,502.91,26.913),0.198,trim,9);
    rod(v(x,502.91,26.89),v(x,502.91,26.943),0.218,zinc,9);
  }
}

export function oldTerraces() {
  rotunda();
  // The long central gallery is a pitched roof, perpendicular to the
  // shorter eastern ridges. North and south are capped with sheet metal.
  B(833.25,511.44,21.363,885.517,541.931,23.338,kerb);
  for (const s of pair) {
    const p = (x,t) => v(x,530.91 + s * t * 10.15,26.122 - t * 2.819);
    const points = [p(835,0),p(885.5,0),p(885.5,1),p(835,1)];
    quad(...(s > 0 ? points : points.reverse()), flashing);
    for (let i = 0; i < 80; i++) rod(p(835+i*0.63,0),p(835+i*0.63,1),0.021,joint,4);
    for (const x of [835,885.5]) tri(p(x,0),p(x,1),v(x,530.91,23.301),kerb);
  }
  B(834.978,530.774,26.011,885.51,531.037,26.187,lead);
  B(834.977,540.98,23.131,885.5,541.241,23.505,lead);
  B(834.977,520.549,23.131,885.5,520.86,23.499,lead);
  for (let j=0;j<3;j++) {
    const x=842.928+j*12.87;
    B(x,514.973,23.274,x+11.6,518.71,24.698,kerb);
    B(x-0.021,514.959,24.646,x+11.621,518.74,24.813,trim);
    for (let i=0;i<16;i++) B(x+0.4+i*0.7,514.923,23.846,x+0.79+i*0.7,514.977,24.239,lead);
  }
  // The upper walk is flat. Leave the three stepped returns attached to
  // their own copings so the folded metal prow still clears the masonry.
  B(812.675,476.11,24.579,834.112,579.54,25.098,felt);
  B(813.003,476.122,21.172,834.112,579.43,24.821,kerb);
  for (const x of [812.886,833.708]) B(x,477.11,24.94,x+0.212,579.421,25.648,lead);
  for (const x of [815.557,825.398]) {
    for (const u of [x, x+6.928]) B(u,540.251,25.076,u+0.179,576.82,25.366,lead);
    for (const y of [540.13,551.319,576.752]) B(x,y,25.094,x+7.103,y+0.151,25.364,lead);
    for (const y of [545.418,557.131,571.17]) {
      B(x+2.351,y,25.056,x+3.146,y+0.728,25.764,trim);
      B(x+2.329,y-0.067,25.736,x+3.181,y+0.792,25.823,lead);
    }
  }
  liza();
}
