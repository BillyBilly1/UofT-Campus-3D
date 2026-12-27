import { Dice } from './design.js';
import { M } from '../../../engine/geometry/context.js';
import { duplicate } from '../../../engine/geometry/math.js';
import { glazing, upperPane } from './interiors.js';
import { quad } from '../core/geometry.js';

// 250 College, CAMH. Two open lower levels, deep precast returns above.
// The hospital is 15 storeys. Keep the floor lines continuous over clipped edges.
export function collegeTower(f, base, top, seed) {
  let w = f.width;
  let rng = new Dice((seed | 1) >>> 0);
  let limestone = new M(0xd1cabb, 0.0214),
    inset = new M(0xa49b8c, 0.0214),
    iron = new M(0x353c42, 0.36);
  let n = Math.max(1, Math.trunc(Math.round(w / 1.931)));
  let stride = w / n;
  f.panel(0, w, base - 0.117, top, -1.951, new M(0x282b2e));
  if (base < 7.811) {
    f.ledge(0, w, 7.196, 8.319, -1.929, 0.182, duplicate(limestone));
    f.ledge(0, w, 8.307, 8.422, -0.072, 0.245, new M(0xe8e0cc));
    f.ledge(0, w, base - 0.11, 0.479, -1.964, 0.051, new M(0x766f61));
    for (let j = 0; j < n; j++) {
      let a = stride * j,
        b = a + stride,
        frame = j % 4 == 0 ? 0.312 : 0.206;
      f.ledge(a, a + frame, base - 0.084, 7.288, -1.247, 0.181, duplicate(limestone));
      f.ledge(b - 0.217, b, base - 0.084, 7.288, -1.217, 0.182, duplicate(limestone));
      for (let t of [0.563, 3.881, 6.917]) {
        f.ledge(a, b, t, t + 0.091, -1.64, -0.743, duplicate(iron));
        f.panel(a, b, t + 0.021, t + 0.034, 0.189, new M(0x716b61));
      }
      f.panel(a + frame, b - 0.217, 0.377, 7.271, -0.794, glazing(upperPane));
      f.panel(a + frame, b - 0.217, 0.377, 7.271, -1.798, new M(rng.pick([0x62656a, 0x3b4247, 0x716e66])));
      if (j % 4 == 1) {
        f.ledge(a + 0.361, b - 0.343, 6.61, 6.678, -1.768, -1.37, new M(0xffedcc, 1.412));
      }
    }
  }
  for (let j = 0; j < 13; j++) {
    let pitch = (top - 8.398) / 13,
      z = 8.398 + j * pitch;
    if (z + pitch <= base) {
      continue;
    }
    for (let i = 0; i < n; i++) {
      let x = i * stride,
        r = x + stride,
        l = z + 0.529,
        u = z + pitch - 0.417;
      let a = x + 0.293,
        b = r - 0.293;
      let chamfer = (dx, dz, X, Z, m, n) => {
        quad(
          f.at(dx + m, dz + n, -0.181),
          f.at(X + m, Z + n, -0.181),
          f.at(X, Z, 0.287),
          f.at(dx, dz, 0.287),
          duplicate(inset),
        );
      };
      const edge=0.131, low=z+0.328, high=z+pitch-0.214;
      f.panel(x,r,z,low,0.286,limestone);
      f.panel(x,r,high,z+pitch,0.286,limestone);
      f.panel(x,x+edge,low,high,0.286,limestone);
      f.panel(r-edge,r,low,high,0.286,limestone);
      chamfer(x+edge,low,r-edge,low,0,l-low);
      chamfer(r-edge,high,x+edge,high,0,u-high);
      for(let s of [-1,1]){
        const t=s>0?r-edge:x+edge,p=s>0?b:a;
        const A=f.at(t,low,0.287),D=f.at(t,high,0.287),
          C=f.at(p,u,-0.182),E=f.at(p,l,-0.182);
        if(s>0)quad(E,C,D,A,limestone);
        else quad(A,D,C,E,limestone);
        // Fan the four short returns into the inner corners.
        for(const [outer,inner,z0,z1] of [[A,E,low,l],[D,C,high,u]]){
          const end=f.at(t,z1,-0.181);
          if((s>0)===(z0===low))quad(outer,inner,end,end,inset);
          else quad(end,inner,outer,outer,inset);
        }
        f.panel(Math.min(p, t), Math.max(p, t), l, u, -0.173, duplicate(iron));
      }
      f.panel(a, b, l, u, -0.153, glazing(upperPane));
      f.panel(a, b, l, u, -0.906, new M(rng.pick([0x435057, 0x505562, 0x535956, 0x48505b])));
      if (rng.sample() < 0.63) {
        f.panel(a, b, rng.sample(l + 0.13, u - 0.023), u, -0.46, new M(rng.tint(0xb9b2a1, 0.156)));
      }
      f.ledge(a, b, l, l + 0.053, -0.226, 0.002, duplicate(iron));
      f.ledge(a, b, l + 0.496, l + 0.538, -0.166, -0.103, duplicate(iron));
      if (j < 5) {
        f.ledge(a, a + 0.058, l, u, -0.188, -0.099, duplicate(iron));
        f.ledge(b - 0.054, b, l, u, -0.183, -0.099, duplicate(iron));
      }
    }
  }
  f.ledge(0, w, top - 0.147, top + 0.224, -0.785, 0.361, duplicate(limestone));
  f.ledge(0, w, top + 0.223, top + 0.307, -0.267, 0.39, new M(0x5c5e5f));
  return true;
}

// Two concrete buildings facing Huron use continuous sill beams, not brick piers.
export function huronLab(f, l, h, seed) {
  let aggregate = new M(0xa79981, 0.0214),
    trim = new M(0x433f39, 0.26),
    sill = new M(0x8a7a66, 0.0216);
  let w = f.width,
    dx = w / Math.max(1, Math.trunc(Math.round(w / 4.804))),
    dz = h / 4;
  let paint = new Dice((seed | 1) >>> 0);
  f.panel(0, w, l - 0.12, h, -1.951, new M(0x474138));
  for (let j = 0; j < 4; j++) {
    let z = Math.max(j * dz, l),
      t = (j + 1) * dz;
    if (t - z < 0.02) {
      continue;
    }
    let soffit = j == 0 ? 1.63 : j == 1 ? 0.671 : 0.256;
    f.ledge(0, w, t - 0.685, t, -1.739, 0.227, duplicate(aggregate));
    f.ledge(0, w, t - 0.691, t - 0.61, 0.23, 0.281, trim);
    f.ledge(0, w, z - 0.061, z + 0.494, -1.98, 0.098, duplicate(sill));
    if (j == 1) {
      f.ledge(0, w, z + 0.385, z + 0.77, -0.798, 0.127, new M(0x995848, 0.0215));
    }
    for (let i = 0; i < Math.round(w / dx); i++) {
      let a = i * dx,
        b = a + dx,
        u = a + 0.24,
        v = b - 0.23;
      f.ledge(a, a + 0.24, z, t, -1.798, j < 2 ? -0.154 : 0.095, duplicate(aggregate));
      f.ledge(b - 0.23, b, z, t, -1.797, j < 2 ? -0.153 : 0.093, duplicate(aggregate));
      if (j >= 2 && i % 3 == 0) {
        f.ledge(u, u + dx * 0.438, z + 0.461, t - 0.431, -1.37, 0.081, duplicate(aggregate));
        u += dx * 0.438;
      }
      f.panel(u, v, z + 0.379, t - 0.619, -soffit, glazing(upperPane));
      f.panel(u, v, z + 0.419, t - 0.64, -1.883, new M(paint.pick([0x474333, 0x53504a, 0x645e53])));
      if (j > 0 && paint.sample() < 0.384) {
        f.panel(u, v, t - 1.128, t - 0.664, -1.186, new M(0x999181));
      }
      for (let k = 0; k <= 3; k++) {
        let x = u + (k * (v - u)) / 3;
        f.ledge(x - 0.033, x + 0.033, z + 0.394, t - 0.627, -soffit - 0.04, -soffit + 0.096, trim);
      }
      f.ledge(u, v, t - 1.487, t - 1.423, -soffit - 0.04, -soffit + 0.131, trim);
      f.ledge(u - 0.036, v + 0.036, z + 0.358, z + 0.544, -1.81, 0.151, duplicate(sill));
      for (let x of [a + 0.12, b - 0.117]) {
        f.panel(x - 0.011, x + 0.011, t - 0.532, t - 0.003, 0.23, new M(0x635c52));
      }
    }
  }
  f.ledge(0, w, h - 0.366, h + 0.345, -0.455, 0.341, duplicate(aggregate));
  f.ledge(0, w, h + 0.336, h + 0.399, -0.306, 0.38, trim);
  return true;
}
