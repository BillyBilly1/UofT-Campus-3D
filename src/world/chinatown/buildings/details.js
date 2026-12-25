import { V, duplicate, clamp } from '../../../engine/geometry/math.js';
import { box, iron, cream, steel, rod, yellow, PI, quad, ring } from '../core/geometry.js';
import { M, scene, group, rnd, choose, block } from '../../../engine/geometry/context.js';
import { sx, sy, Random, triangle } from '../streets/paving.js';
import { castZ } from '../core/craft.js';
import { curbPosts } from '../streets/dundas-masts.js';
import { Z } from '../../../simulation/chinatown/coordinates.js';
import { patchMesh, oval } from '../core/shapes.js';

// Secondary street fabric in metres. North and south storefronts use the same
// local axes with the depth coordinate measured inward from the brickwork.
export function facadeDetails(a, b, y, s, h, key, door, level) {
  let w = b - a;
  let at = (x, d, z) => {
    return new V(x, y - d * s, z);
  };
  let part = (x, dx, d, depth, z, dz, m) => {
    box(at(x, d, z), at(x + dx, d + depth, z + dz), m);
  };
  let pat = Math.trunc(a * 57) % 9;
  let finish = pat % 2 == 0 ? 0x413934 : 0x595455;
  let zinc = new M(0x888681, 0.43),
    enamel = new M(0xf0e7d2, 0.25),
    rim = new M(0x292933, 0.37);
  part(door - 0.041, 0.082, -0.78, 0.058, level, 2.36, duplicate(rim));
  for (let dx of [-0.088, 0.088]) {
    part(door + dx - 0.032, 0.064, -0.777, 0.035, level + 0.64, 0.62, duplicate(zinc));
    part(door + dx - 0.024, 0.048, -0.735, 0.023, level + 0.65, 0.57, duplicate(rim));
  }
  if (w > 3.3) {
    let x = door + (s > 0 ? -0.41 : 0.41);
    part(x - 0.126, 0.252, -0.776, 0.012, level + 1.38, 0.296, duplicate(pat % 3 == 1 ? enamel : rim));
    for (let j = 0; j < 7; j++) {
      part(
        x - 0.096,
        0.185 - (j % 3) * 0.014,
        -0.761,
        0.005,
        level + 1.411 + 0.033 * j,
        j == 6 ? 0.023 : 0.009,
        new M(pat % 3 == 1 ? iron : cream),
      );
    }
    part(x - 0.21, 0.42, -0.768, 0.017, level + 0.047, 0.093, duplicate(zinc));
  }
  for (let i = 0; i < 3; i++) {
    part(door - 0.37, 0.74, -0.186 + i * 0.046, 0.017, level + 0.004, 0.006, new M(steel));
  }
  for (let x = a + 0.56; x < b - 0.4; x += 1.33) {
    if (!(key === 'cibc') && !(key === 'ankang') && !(key === 'tim')) {
      part(x - 0.104, 0.208, 0.59, 0.098, 4.195, 0.019, new M(0xffdaa2, 2.8));
    }
    if (pat % 2) {
      part(x - 0.107, 0.214, 0.135, 0.106, 3.161, 0.03, duplicate(rim));
      part(x - 0.088, 0.176, 0.143, 0.09, 3.153, 0.012, new M(0xffdfb3, 3.5));
    }
  }
  part(a, w, 0.07, 0.15, h - 0.12, 0.087, new M(finish));
  part(a, w, 0.19, 0.072, h - 0.066, 0.051, duplicate(zinc));
  if (pat % 3 != 1 && w < 10.3) {
    for (let x = a + 0.18; x < b - 0.14; x += 0.385) {
      part(x, 0.118, 0.012, 0.137, h - 0.368, 0.119, new M(finish));
    }
    part(a, w, 0, 0.082, h - 0.407, 0.064, new M(finish));
  }
  if (key === 'bank' || key === 'cibc') {
    return;
  }
  let x = pat % 2 ? a + 0.105 : b - 0.105;
  let r = pat % 2 ? 1 : -1;
  let k = pat % 3 ? 0.053 : 0.078;
  let pipe = pat % 2 ? 0x53504d : 0x786962;
  for (let interval of [
    [0.288, 3.19],
    [4.15, h - 0.26],
  ]) {
    let [lo, hi] = interval;
    rod(at(x, 0.103, lo), at(x, 0.103, hi), k, new M(pipe, 0.29), 10);
    for (let z = lo + 0.12; z < hi - 0.04; z += 1.23) {
      rod(at(x, 0.103, z), at(x, 0.103, z + 0.037), k + 0.014, duplicate(zinc), 10);
      part(x - 0.063, 0.126, 0.0, 0.08, z, 0.033, new M(steel));
    }
  }
  rod(at(x, 0.103, 0.288), at(x, 0.22, 0.195), k, new M(pipe, 0.27), 10);
  rod(at(x, 0.22, 0.195), at(x, 0.247, 0.19), k + 0.008, duplicate(rim), 10);
  if (pat % 3 != 1) {
    let z = 1.18 + 0.175 * (pat % 4);
    part(x - 0.103, 0.206, 0.026, 0.164, z - 0.24, 0.407, duplicate(zinc));
    part(x - 0.111, 0.222, 0.186, 0.023, z - 0.24, 0.407, duplicate(rim));
    part(x - 0.1, 0.2, 0.209, 0.015, z - 0.228, 0.382, duplicate(zinc));
    rod(at(x, 0.215, z), at(x, 0.269, z), 0.088, duplicate(rim), 16);
    rod(at(x, 0.263, z), at(x, 0.278, z), 0.069, duplicate(enamel), 16);
    part(x - 0.04, 0.08, 0.278, 0.005, z - 0.009, 0.022, new M(iron));
    part(x - 0.07, 0.14, 0.225, 0.006, z - 0.191, 0.045, new M(pat % 2 ? yellow : cream));
    for (let t of [-0.082, 0.082]) {
      rod(at(x + t, 0.224, z + 0.139), at(x + t, 0.234, z + 0.139), 0.008, duplicate(rim), 6);
    }
  }
  if (pat % 4 == 2 || pat % 4 == 3) {
    let cx = x + r * 0.53,
      z = 4.67;
    part(cx - 0.396, 0.792, 0.012, 0.312, z, 0.476, new M(0xb6b3a9));
    part(cx - 0.377, 0.545, 0.325, 0.011, z + 0.026, 0.416, new M(iron));
    for (let j = 0; j < 12; j++) {
      part(cx - 0.376, 0.548, 0.337, 0.012, z + 0.032 + j * 0.034, 0.014, new M(0xaaa79d));
    }
    for (let t of [-0.29, 0.29]) {
      part(cx + t, 0.045, 0.013, 0.35, z - 0.06, 0.063, new M(iron));
      rod(at(cx + t, 0.32, z - 0.046), at(cx + t, 0.01, z - 0.29), 0.017, new M(iron));
    }
    for (let i = 0; i < 2; i++) {
      rod(at(cx, 0.083, z + 0.093 + i * 0.067), at(x, 0.083, z + 0.093 + i * 0.067), 0.017, duplicate(zinc));
    }
  }
}

// Short-lived contact index for the curls of the paper and leaf edges.
// Retain only the triangles within reach of the two gutter lines.
export class GutterSurface {
  constructor() {
    this.strips = Array.from({ length: 1120 }, () => []);
    {
      for (let i = 0; i + 2 < scene.v.length; i += 3) {
        let a = scene.v[i].p.clone(),
          b = scene.v[i + 1].p.clone(),
          c = scene.v[i + 2].p.clone();
        if (Math.min(a.z, b.z, c.z) > 0.168 || Math.max(a.z, b.z, c.z) < -0.018) {
          continue;
        }
        let lo = Math.min(a.y, b.y, c.y),
          hi = Math.max(a.y, b.y, c.y);
        if (hi < -13.32 || lo > 2.29 || (hi < 0.62 && lo > -11.64)) {
          continue;
        }
        if (Math.abs(b.sub(a).cross(c.sub(a)).z) < 1e-9) {
          continue;
        }
        let start = GutterSurface.cell(Math.min(a.x, b.x, c.x)),
          end = GutterSurface.cell(Math.max(a.x, b.x, c.x));
        for (let k = start; k <= end; k++) {
          this.strips[k].push(i);
        }
      }
    }
  }
  static cell(x) {
    return clamp(Math.trunc((x - 10) * 8), 0, 1119);
  }
  height(p) {
    let z = -0.036;
    for (let i of this.strips[GutterSurface.cell(p.x)]) {
      let a = scene.v[i].p.clone(),
        u = scene.v[i + 1].p.sub(a),
        w = scene.v[i + 2].p.sub(a),
        q = p.sub(a);
      let den = u.cross(w).z;
      let r = q.cross(w).z / den,
        s = u.cross(q).z / den;
      if (Math.min(r, s, 1 - r - s) < -0.00001) {
        continue;
      }
      let top = a.z + r * u.z + s * w.z;
      if (top < 0.169) {
        z = Math.max(z, top);
      }
    }
    for (let panel of scene.currentCity.places) {
      let q = p.sub(panel.origin.clone());
      let w = sx,
        h = sy,
        r = scene.currentCity.detail.bevel;
      if (q.x < 0 || q.x > w || q.y < 0 || q.y > h) {
        continue;
      }
      let dx = (w - 2 * r) / scene.currentCity.detail.nearN,
        dy = (h - 2 * r) / scene.currentCity.detail.nearN;
      if (Math.min(q.x, w - q.x, q.y, h - q.y) < r) {
        return Math.max(z, panel.origin.z + castZ(q.x, q.y, 0));
      }
      let x = (q.x - r) / dx,
        y = (q.y - r) / dy,
        i = Math.floor(x),
        j = Math.floor(y);
      let a = r + i * dx,
        b = r + j * dy,
        t = x - i,
        s = y - j;
      let d = castZ(a, b, 0) * (1 - Math.max(s, t)) + castZ(a + dx, b + dy, 0) * Math.min(s, t);
      d += s > t ? (s - t) * castZ(a, b + dy, 0) : (t - s) * castZ(a + dx, b, 0);
      return Math.max(z, panel.origin.z + d);
    }
    return z;
  }
}

export function details() {
  let ground = new GutterSurface();
  let curl = new Random((scene.currentCity.detail.seed + 7767) >>> 0);
  group('Street / drainage and curb wear');
  for (let side of [1, -1]) {
    let edge = side > 0 ? 1.02 : -12;
    for (let i = 0; i < 78; i++) {
      let x = rnd(12.7, 144);
      let n = Math.trunc(rnd(2, 10));
      for (let j = 0; j < n; j++) {
        let d = rnd(-0.25, 0.37),
          a = rnd(-PI, PI);
        let p = new V(x + rnd(-0.46, 0.46), edge + side * d, d > 0 ? 0.149 : 0.004);
        if (j == 0 && i % 7 == 0) {
          p.y += side * 0.74;
          p.z = 0.149;
        }
        let r = rnd(0.012, 0.048);
        let u = new V(r * Math.cos(a), r * Math.sin(a), 0),
          v = new V(-u.y, u.x, 0);
        let m = new M(choose([0x685332, 0x5d4935, 0x705d40, 0x857443, 0xb38b52, 0x76703d]));
        let paper = !(j % 7) && i % 3 == 2;
        if (paper) {
          m = new M(choose([0xaba59c, 0x928571, 0xb7afa1]));
        }
        let h = ground.height(p.clone());
        if (h < -0.006 || h > 0.157) {
          continue;
        }
        let step = false;
        let rest = (at, lift) => {
          let z = ground.height(at.clone());
          if (Math.abs(z - h) > 0.013) {
            step = true;
          }
          at.z = z + lift;
          return at;
        };
        if (paper) {
          let left = Array.from({ length: 6 }, () => new V()),
            right = Array.from({ length: 6 }, () => new V());
          for (let k = 0; k <= 5; k++) {
            let t = (k - 2.5) * 0.4;
            let curl = r * (0.068 * t * t + 0.022 * t) - 0.00028;
            let l = rest(p.add(u.scale(t)).sub(v.scale(k == 5 ? 0.19 : 0.39)), curl);
            let q = rest(p.add(u.scale(t)).add(v.scale(k == 0 ? 0.261 : 0.4)), curl + (k == 5 ? 0.107 * r : 0));
            left[k] = l;
            right[k] = q;
          }
          if (!step) {
            for (let k = 1; k <= 5; k++) {
              quad(left[k - 1].clone(), left[k].clone(), right[k].clone(), right[k - 1].clone(), m);
            }
          }
        } else {
          let c = rest(p.add(u.scale(0.076)), 0.116 * r);
          let rim = [
            p.sub(u.scale(0.51)),
            p.sub(u.scale(0.56)).sub(v.scale(0.53)),
            p.sub(v.scale(0.45)),
            p.add(u.scale(0.57)).sub(v.scale(0.85)),
            p.add(u.scale(0.47)).sub(v.scale(0.37)),
            p.add(u.scale(1.21)),
            p.add(u.scale(0.49)).add(v.scale(0.28)),
            p.add(u.scale(0.52)).add(v.scale(0.84)),
            p.add(v.scale(0.41)),
            p.sub(u.scale(0.53)).add(v.scale(0.52)),
          ];
          for (let q = 0; q < 10; q++) {
            let rise = q == 1 || q == 8 ? -0.00039 : r * curl.range(0.011, 0.105);
            rim[q] = rest(p.add(rim[q].sub(p).scale(curl.range(0.81, 1.13))), rise);
          }
          if (step) {
            continue;
          }
          for (let q = 0; q < 10; q++) {
            triangle(c.clone(), rim[q].clone(), rim[(q + 1) % 10].clone(), m);
          }
          let stem = rest(p.sub(u.scale(0.89)), r * 0.039);
          if (!step) {
            triangle(stem.clone(), rim[0].clone(), rim[0].add(v.scale(0.037)), new M(0x6e5c39));
          }
        }
      }
    }
  }
  curbPosts(ground);
}

export function scooter() {
  group('Street / parked motor scooter');
  let base = new V(76.68, 1.56, 0.145);
  let u = new V(0.976, 0.218, 0),
    v = Z.cross(u);
  let p = (a, b, c) => {
    return base.add(u.scale(a)).add(v.scale(b)).add(Z.scale(c));
  };
  let enamel = new M(0x282137, 0.54),
    chrome = new M(0xb9b9b5, 0.78),
    rubber = new M(0x221f22, 0.08);
  for (let t of [-0.6, 0.62]) {
    let hub = p(t, 0, 0.234);
    ring(hub.clone(), u.clone(), Z.clone(), 0.187, 0.047, duplicate(rubber), 24);
    ring(hub.clone(), u.clone(), Z.clone(), 0.141, 0.014, duplicate(chrome), 23);
    rod(hub.sub(v.scale(0.04)), hub.add(v.scale(0.04)), 0.092, new M(iron), 16);
    for (let i = 0; i < 9; i++) {
      let a = (i * PI) / 4.5;
      rod(hub.clone(), hub.add(u.scale(0.15 * Math.cos(a))).add(Z.scale(0.15 * Math.sin(a))), 0.013, new M(steel), 6);
    }
    for (let s of [-1, 1]) {
      rod(
        hub.add(v.scale(s * 0.079)),
        hub
          .add(v.scale(s * 0.124))
          .sub(u.scale(0.05))
          .add(Z.scale(0.28)),
        0.026,
        duplicate(chrome),
      );
    }
    patchMesh(20, 9, duplicate(enamel), (x, y) => {
      let a = PI * (0.056 + 0.9 * x),
        b = PI * y,
        r = 0.259 + 0.024 * Math.sin(b);
      return hub
        .add(
          u
            .scale(Math.cos(a))
            .add(Z.scale(Math.sin(a)))
            .scale(r),
        )
        .add(v.scale(0.092 * Math.cos(b)));
    });
  }
  oval(p(0, 0, 0.184), new V(0.569, 0.193, 0.056), new M(iron), 18, 7, 0.41);
  oval(p(-0.444, 0, 0.473), new V(0.37, 0.212, 0.253), duplicate(enamel), 18, 10, 0.68);
  oval(p(-0.395, 0, 0.697), new V(0.404, 0.215, 0.071), duplicate(rubber), 20, 9, 0.58);
  oval(p(-0.732, 0, 0.941), new V(0.254, 0.266, 0.166), new M(0x1d1823, 0.57), 18, 9, 0.7);
  oval(p(-0.752, 0, 0.943), new V(0.253, 0.268, 0.023), new M(0x8b1426, 0.46), 18, 6, 0.82);
  rod(p(-0.699, -0.078, 0.69), p(-0.721, -0.09, 0.851), 0.026, duplicate(chrome));
  rod(p(-0.699, 0.078, 0.69), p(-0.721, 0.09, 0.851), 0.026, duplicate(chrome));
  oval(p(-0.803, 0, 0.598), new V(0.065, 0.147, 0.041), new M(0xb0191d, 0.55));
  rod(p(-0.407, -0.197, 0.234), p(-0.809, -0.203, 0.273), 0.058, duplicate(chrome), 12);
  rod(p(0.412, 0, 0.181), p(0.502, 0, 0.792), 0.16, duplicate(enamel), 18, 0.117);
  oval(p(0.5, 0, 0.533), new V(0.114, 0.21, 0.316), duplicate(enamel), 16, 9, 0.68);
  rod(p(0.519, 0, 0.614), p(0.384, 0, 1.02), 0.038, duplicate(chrome));
  oval(p(0.413, 0, 0.969), new V(0.139, 0.201, 0.082), duplicate(enamel), 18, 9);
  rod(p(0.516, 0, 0.965), p(0.558, 0, 0.965), 0.072, duplicate(chrome), 16);
  rod(p(0.552, 0, 0.965), p(0.563, 0, 0.965), 0.061, new M(0xd9ddda, 0.82), 16);
  for (let s of [-1, 1]) {
    rod(p(0.415, 0, 0.979), p(0.326, 0.374 * s, 0.997), 0.018, duplicate(chrome));
    rod(p(0.359, 0.249 * s, 0.99), p(0.32, 0.384 * s, 0.995), 0.026, duplicate(rubber));
    rod(p(0.397, 0.167 * s, 0.986), p(0.434, 0.276 * s, 1.221), 0.009, duplicate(chrome));
    oval(p(0.432, 0.288 * s, 1.229), new V(0.022, 0.061, 0.064), duplicate(rubber));
    oval(p(0.414, 0.288 * s, 1.229), new V(0.009, 0.056, 0.058), new M(0x9eacb4, 0.94));
    rod(p(-0.217, 0, 0.193), p(-0.304, 0.139 * s, 0.012), 0.014, new M(steel));
  }
  block(75.64, 1.126, 77.04, 1.85);
  block(76.86, 1.31, 77.59, 2.026);
}
