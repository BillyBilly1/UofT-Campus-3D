import { M } from '../../../engine/geometry/context.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { quad, rod, PI, B, face, pole, box } from '../core/geometry.js';
import { tri, polar } from '../buildings/botany.js';
import { Z, Y, X } from '../../../simulation/campus/coordinates.js';
import { label, Dice, place } from '../buildings/design.js';

export const ravineBronze = new M(0x88693d, 0.321);

export const ravineIron = new M(0x272827, 0.304);

export const ravineBlack = new M(0x1e2021, 0.286);

export const ravineRust = new M(0x5c5548, 0.198);

export const calcite = new M(0xb2a492, 0.0216);

export const ravineSlab = new M(0x9f998f, 0.0214);

export const dry = new M(0x655444, 0.0217);

export const alabaster = new M(0xc1b8ad, 0.0216);

export const seam = new M(0x655d55, 0.0216);

export const sandstone = new M(0xa38573, 0.0216);

// Dressed ashlar. Both the corner arris and the taper of the cap are
// geometry. Width is measured out from the axis, with optional entasis.
export function course(z, h, r, t, m, bevel = 0.024) {
  let corner = (k, r, b, z) => {
    let x = r - b;
    return [
      new V(-x, -r, z),
      new V(x, -r, z),
      new V(r, -x, z),
      new V(r, x, z),
      new V(x, r, z),
      new V(-x, r, z),
      new V(-r, x, z),
      new V(-r, -x, z),
    ][k % 8].clone();
  };
  for (let i = 0; i < 8; i++) {
    let a = corner(i, r, bevel, z),
      b = corner(i + 1, r, bevel, z);
    let c = corner(i + 1, t, bevel, h),
      e = corner(i, t, bevel, h);
    quad(a.clone(), b.clone(), c.clone(), e.clone(), m);
    tri(e.clone(), c.clone(), Z.scale(h), m);
    tri(b.clone(), a.clone(), Z.scale(z), m);
  }
}

// Turn a series of ring profiles, sharing a single local axis.
export function lathe(z, s, q, stone, sides = 14) {
  for (let j = 1; j < q.length; j++) {
    let a = q[j - 1],
      it = q[j];
    let start = Z.scale(z + s * a[0]),
      end = Z.scale(z + s * it[0]);
    if (Math.abs(end.sub(start).z) > 0.0001) {
      rod(start.clone(), end.clone(), a[1] * s, stone, sides, it[1] * s);
    }
  }
}

export function acorn(z, s) {
  lathe(
    z,
    s,
    [
      [0, 0.167],
      [0.063, 0.179],
      [0.119, 0.117],
      [0.187, 0.183],
      [0.319, 0.228],
      [0.387, 0.213],
      [0.408, 0.236],
      [0.447, 0.225],
      [0.526, 0.195],
      [0.606, 0.145],
      [0.662, 0.072],
      [0.684, 0.016],
    ],
    duplicate(calcite),
    16,
  );
  for (let j = 0; j < 4; j++) {
    for (let i = 0; i < 11; i++) {
      let u = polar(((i + 0.5 * j) * 2 * PI) / 11),
        w = Z.cross(u);
      let h = 0.442 + j * 0.053,
        r = 0.228 - 0.021 * j - 0.004 * j * j;
      let base = u.scale(r * s).add(Z.scale(z + h * s)),
        end = base.add(Z.scale(0.091 * s)).sub(u.scale(s * (0.026 + 0.012 * j)));
      let mid = base.add(Z.scale(0.051 * s)).sub(u.scale(0.014 * s)),
        rib = mid.add(u.scale(0.026 * s));
      let side = w.scale((0.059 - j * 0.009) * s);
      for (let k of [-1, 1]) {
        tri(base.clone(), mid.add(side.scale(k)), rib.clone(), duplicate(alabaster));
        tri(mid.add(side.scale(k)), end.clone(), rib.clone(), duplicate(calcite));
      }
    }
  }
  for (let i = 0; i < 12; i++) {
    let u = polar((i * PI) / 6),
      side = Z.cross(u).scale(0.035 * s);
    let toe = Z.scale(z + 0.121 * s).add(u.scale(0.106 * s)),
      tip = Z.scale(z + 0.377 * s).add(u.scale(0.222 * s));
    let mid = Z.scale(z + 0.252 * s).add(u.scale(0.219 * s));
    quad(toe.clone(), mid.sub(side), tip.clone(), mid.add(side), duplicate(calcite));
  }
}

export function tablet(z, y, w, h, name, top = false) {
  let s = y > 0 ? 1 : -1;
  B(-w / 2, y, z - h / 2, w / 2, y + s * 0.014, z + h / 2, duplicate(ravineBronze));
  B(-w * 0.478, y + s * 0.014, z - h * 0.463, w * 0.478, y + s * 0.018, z + h * 0.463, new M(0x95774d, 0.369));
  for (let a of [-1, 1]) {
    for (let b of [-1, 1]) {
      let p = new V(w * 0.446 * a, y + s * 0.017, z + h * 0.417 * b);
      rod(p.clone(), p.add(Y.scale(s * 0.005)), 0.0065, duplicate(ravineRust), 6);
    }
  }
  label(
    name,
    new V(0, y + s * 0.0185, z + (top ? 0.064 : 0)),
    X.scale(-s),
    w * 0.829,
    Math.min(0.066, h * 0.238),
    0.0036,
    new M(0x493c2b, 0.27),
  );
  if (top) {
    label('1901', new V(0, y + s * 0.0185, z - 0.068), X.scale(-s), w * 0.281, h * 0.19, 0.0032, new M(0x453727, 0.26));
  }
}

export function bennettPier(s, end) {
  let scale = end ? 0.723 : 1;
  let high = end ? 2.991 : 3.936,
    r = 0.354 * scale;
  let base = 0.877 * scale + 0.121;
  let d = new Dice((((534131 + ((s + 1) >>> 0)) >>> 0) + (Math.imul(924, end >>> 0) >>> 0)) >>> 0);
  course(0.046, 0.417, 0.465 * scale, 0.465 * scale, new M(0x91867c, 0.0216));
  course(0.417, base - 0.131, 0.447 * scale, 0.447 * scale, new M(0xa79680, 0.0216));
  course(base - 0.131, base - 0.051, 0.447 * scale, r + 0.022, duplicate(calcite));
  course(base - 0.051, base, r + 0.024, r + 0.024, duplicate(alabaster));
  B(-r + 0.019, -r + 0.019, base, r - 0.019, r - 0.019, high, duplicate(seam));
  let n = end ? 5 : 6;
  let step = (high - base) / n;
  for (let i = 0; i < n; i++) {
    let z = base + i * step;
    let tint = new M(d.tint(i == 0 ? 0xac9781 : 0xb1a08e, 0.034), 0.0216);
    course(z + 0.007, z + step - 0.004, r, r, tint, 0.012);
  }
  course(high, high + 0.052, r + 0.027, r + 0.031, duplicate(calcite));
  course(high + 0.052, high + 0.128, r + 0.031, r + 0.092, duplicate(calcite));
  course(high + 0.128, high + 0.226, r + 0.104, r + 0.107, duplicate(alabaster));
  course(high + 0.226, high + 0.286, r + 0.072, r - 0.016, duplicate(calcite));
  course(high + 0.286, high + 0.332, r - 0.021, r - 0.021, duplicate(alabaster));
  acorn(high + 0.332, scale);
  if (!end) {
    if (s < 0) {
      tablet(base + 0.227, r + 0.001, 0.496, 0.276, 'Bennett Gates');
    }
    if (s > 0) {
      tablet(base + 0.227, -r - 0.001, 0.493, 0.273, 'Bennett Gates');
    }
    for (let i = 0; i < 4; i++) {
      let u = polar(i * PI * 0.5),
        w = Z.cross(u);
      for (let j = 0; j < 19; j++) {
        let p = u
          .scale(0.466)
          .add(w.scale(d.sample(-0.418, 0.418)))
          .add(Z.scale(d.sample(0.158, 0.347)));
        let a = p.sub(w.scale(d.sample(0.021, 0.052))),
          b = p.add(w.scale(d.sample(0.011, 0.067)));
        let tip = p
          .add(Z.scale(d.sample(0.019, 0.069)))
          .add(u.scale(0.001))
          .add(w.scale(d.sample(-0.023, 0.029)));
        tri(a.clone(), b.clone(), tip.clone(), new M(d.tint(d.sample() < 0.61 ? 0xb9b5ad : 0x70665e, 0.094), 0.0216));
      }
    }
  }
}

// The small direction blade stands on the lawn shoulder at the fork,
// where the walk divides from the wide garden steps (#171, 434–442 s).
export function directory() {
  let pewter = new M(0xb4b7b1, 0.304),
    ink = new M(0x41484a, 0.267);
  B(-0.126, -0.066, 0.072, 0.126, 0.067, 0.16, new M(0x858986, 0.31));
  B(-0.088, -0.037, 0.155, 0.088, 0.038, 1.366, duplicate(pewter));
  B(-0.188, -0.049, 0.887, 0.188, 0.04, 1.485, duplicate(pewter));
  face(new V(-0.174, 0.041, 0.907), X.scale(0.348), Z.scale(0.558), new M(0xd6d5ca, 0.273));
  label("PHILOSOPHER'S WALK", new V(0, 0.042, 1.387), X.scale(-1), 0.312, 0.038, 0.002, ink);
  for (let i = 0; i < 2; i++) {
    let z = 1.205 - i * 0.138,
      s = i ? 1 : -1;
    label(i ? 'BLOOR STREET' : 'HOSKIN AVENUE', new V(0.025, 0.043, z), X.scale(-1), 0.212, 0.031, 0.002, ink);
    let a = new V(-0.12, 0.044, z);
    tri(a.add(Z.scale(s * 0.025)), a.sub(X.scale(0.016)), a.add(X.scale(0.016)), ink);
    face(a.sub(X.scale(0.004)), X.scale(0.008), Z.scale(-s * 0.024), ink);
  }
}

export function bennett() {
  let x = new V(0.972, 0.229, 0).unit();
  place(new V(793.914, 258.376, 0), x.clone(), () => {
    for (let s of [-1, 1]) {
      place(new V(2.036 * s, 0, 0), X.clone(), () => {
        bennettPier(s, false);
      });
      place(new V(6.537 * s, 1.318, 0), X.clone(), () => {
        bennettPier(s, true);
      });
    }
    let q = 0.486;
    pole(q, 1.097, 0.165, 0.198, 0.101, duplicate(ravineIron), 10);
    pole(q, 1.097, 0.193, 1.109, 0.055, duplicate(ravineIron), 12);
    for (let z of [0.837, 0.956]) {
      pole(q, 1.097, z, z + 0.076, 0.057, new M(0xd4d6d0, 0.247), 12);
    }
    pole(q, 1.097, 1.102, 1.118, 0.064, duplicate(ravineBlack), 12);
  });
  place(new V(793.294, 268.57, 0), new V(0.759, 0.652, 0).unit(), directory);
}

export function bent(side, path, m, start, end, paint) {
  let p = path(0),
    q = path(1 / m);
  let corners = (at, tangent, r) => {
    let w = side.scale(r),
      v = tangent.cross(side).unit().scale(r);
    return [at.sub(w).sub(v), at.add(w).sub(v), at.add(w).add(v), at.sub(w).add(v)];
  };
  let previous = corners(p.clone(), q.sub(p), start);
  for (let j = 1; j <= m; j++) {
    let t = j / m;
    let next = j == m ? q.clone() : path((j + 1) / m);
    let now = corners(q.clone(), next.sub(p), start + (end - start) * t);
    for (let i = 0; i < 4; i++) {
      quad(previous[i].clone(), previous[(i + 1) % 4].clone(), now[(i + 1) % 4].clone(), now[i].clone(), paint);
    }
    previous = now.slice();
    p = q;
    q = next;
  }
}

export function ravineCurve(side, a, b, c, e, r, t, count = 8) {
  bent(
    side.clone(),
    (v) => {
      let u = 1 - v;
      return a
        .scale(u * u * u)
        .add(b.scale(3 * u * u * v))
        .add(c.scale(3 * u * v * v))
        .add(e.scale(v * v * v));
    },
    count,
    r,
    t,
    duplicate(ravineIron),
  );
}

// A six-sided milk-glass lantern with flared frame, pitched sheet-metal
// crown and pointed drop. All four side lights hang from separate arms.
export function ravineLantern(p, s) {
  let at = (i, r, h) => {
    return p.add(
      polar(((i + 0.5) * PI) / 3)
        .scale(r)
        .add(Z.scale(h))
        .scale(s),
    );
  };
  for (let j = 0; j < 6; j++) {
    let a = at(j, 0.122, 0.09),
      b = at(j + 1, 0.122, 0.09);
    let c = at(j + 1, 0.189, 0.448),
      e = at(j, 0.189, 0.448);
    quad(a.clone(), b.clone(), c.clone(), e.clone(), new M(j % 2 ? 0xe0dbc8 : 0xd8d5c6, 1.675));
    rod(a.clone(), e.clone(), 0.013 * s, duplicate(ravineBlack), 4);
    quad(
      at(j, 0.219, 0.458),
      at(j + 1, 0.219, 0.458),
      at(j + 1, 0.044, 0.576),
      at(j, 0.044, 0.576),
      duplicate(ravineIron),
    );
    tri(a.clone(), p.sub(Z.scale(0.008 * s)), b.clone(), duplicate(ravineBlack));
  }
  rod(p.add(Z.scale(s * 0.076)), p.add(Z.scale(s * 0.102)), s * 0.139, duplicate(ravineBlack), 6);
  rod(p.add(Z.scale(s * 0.432)), p.add(Z.scale(s * 0.466)), s * 0.215, duplicate(ravineBlack), 6);
  rod(p.sub(Z.scale(s * 0.054)), p.add(Z.scale(s * 0.032)), s * 0.012, duplicate(ravineBlack), 6, s * 0.045);
  rod(p.add(Z.scale(s * 0.564)), p.add(Z.scale(s * 0.621)), s * 0.056, duplicate(ravineIron), 6, s * 0.023);
}

export function wroughtCrown(z) {
  lathe(
    z,
    1,
    [
      [0, 0.331],
      [0.061, 0.313],
      [0.074, 0.264],
      [0.112, 0.263],
      [0.189, 0.192],
      [0.294, 0.176],
      [0.433, 0.091],
      [1.568, 0.064],
      [1.636, 0.112],
      [1.711, 0.087],
    ],
    duplicate(ravineIron),
    10,
  );
  for (let h of [0.487, 0.551, 0.796, 1.147, 1.392, 1.537]) {
    pole(0, 0, z + h, z + h + 0.041, h < 0.56 ? 0.139 : 0.095, duplicate(ravineBlack), 10);
  }
  ravineLantern(Z.scale(z + 1.668), 1.127);
  pole(0, 0, z + 2.354, z + 2.467, 0.022, duplicate(ravineIron), 8);
  for (let i = 0; i < 4; i++) {
    let u = polar(i * PI * 0.5),
      w = Z.cross(u);
    let p = (r, h) => {
      return Z.scale(z + h).add(u.scale(r));
    };
    ravineCurve(w.clone(), p(0.128, 0.223), p(0.247, 0.393), p(0.476, 0.097), p(0.383, 0.071), 0.023, 0.019);
    ravineCurve(w.clone(), p(0.383, 0.071), p(0.198, 0.036), p(0.324, 0.254), p(0.353, 0.157), 0.021, 0.012, 7);
    ravineCurve(w.clone(), p(0.374, 0.277), p(0.254, 0.466), p(0.113, 0.861), p(0.061, 0.737), 0.023, 0.021);
    ravineCurve(w.clone(), p(0.092, 0.494), p(0.29, 0.331), p(0.383, 0.645), p(0.213, 0.574), 0.019, 0.014);
    ravineCurve(w.clone(), p(0.046, 1.071), p(0.381, 1.663), p(0.718, 1.621), p(0.718, 1.397), 0.047, 0.023, 12);
    ravineCurve(w.clone(), p(0.083, 0.793), p(0.171, 0.836), p(0.334, 1.383), p(0.581, 1.435), 0.022, 0.025);
    ravineCurve(w.clone(), p(0.474, 1.482), p(0.601, 1.473), p(0.617, 1.339), p(0.539, 1.388), 0.018, 0.013);
    for (let j = 0; j < 9; j++) {
      let a = (j + 1) / 10;
      let base = p(0.124 + a * 0.541, 1.22 + 0.286 * Math.sin(a * 2.13));
      for (let s of [-1, 1]) {
        let mid = base
          .add(w.scale(s * 0.071))
          .add(u.scale(0.079))
          .sub(Z.scale(0.057 - 0.031 * a));
        let tip = mid
          .add(u.scale(0.089 - 0.032 * a))
          .add(w.scale(s * 0.033))
          .sub(Z.scale(0.09 - 0.037 * a));
        quad(base.clone(), mid.add(Z.scale(0.027)), tip.clone(), mid.sub(Z.scale(0.021)), duplicate(ravineIron));
      }
    }
    place(p(0.718, 0), u.clone(), () => {
      pole(0, 0, 1.301, 1.412, 0.023, duplicate(ravineBlack), 6);
      ravineLantern(Z.scale(0.712), 1);
    });
  }
}

// Rough sandstone courses have a flat back and a centre with chipped
// facets. Colour changes at the masonry joints, not across the whole pier.
export function alexandraPier(s) {
  let d = new Dice((77134 + (Math.imul((s + 1) >>> 0, 8857) >>> 0)) >>> 0);
  course(0.026, 0.316, 0.612, 0.612, new M(0x84685c, 0.0216));
  course(0.316, 0.445, 0.613, 0.529, new M(0xa78870, 0.0216));
  let h = 0.445;
  for (let j = 0; j < 7; j++) {
    let z = h;
    h += 0.367 + 0.017 * Math.cos(j * 1.697);
    let tint = d.pick([0x986e55, 0xa1846d, 0x936f56, 0x97735c, 0xb29475, 0xa67c63]);
    course(z + 0.002, h - 0.003, 0.519, 0.519, new M(tint, 0.0216), 0.013);
    for (let side = 0; side < 4; side++) {
      let u = polar(side * PI * 0.5),
        w = Z.cross(u);
      if (side == 1 && ((s < 0 && j == 2) || (s > 0 && j >= 2 && j <= 3))) {
        continue;
      }
      let point = (i, k) => {
        let edge = Math.min(1, Math.min(i, 6 - i) * 0.872) * (k == 0 || k == 3 ? 0 : 1);
        let depth = 0.5186 + edge * (0.017 + 0.035 * Math.abs(Math.sin(2.183 * i + 1.931 * k + j * 0.729 + side)));
        let x = (i / 3 - 1) * 0.507 + 0.019 * edge * Math.cos(13 * i + 3.37 * k + j);
        return u
          .scale(depth)
          .add(w.scale(x))
          .add(Z.scale(z + 0.006 + (h - z - 0.012) * (k / 3) + edge * 0.023 * Math.sin(1.7 * i + 6 * k + j)));
      };
      for (let i = 0; i < 6; i++) {
        for (let k = 0; k < 3; k++) {
          let a = point(i, k),
            b = point(i + 1, k),
            c = point(i + 1, k + 1),
            e = point(i, k + 1);
          tri(a.clone(), b.clone(), c.clone(), new M(d.tint(tint, 0.057), 0.0216));
          tri(c.clone(), e.clone(), a.clone(), new M(d.tint(tint, 0.061), 0.0216));
        }
      }
    }
  }
  if (s > 0) {
    tablet(1.53, 0.521, 0.682, 0.517, 'QUEEN ALEXANDRA', true);
  } else {
    tablet(1.368, 0.521, 0.671, 0.298, "PHILOSOPHER'S WALK");
  }
  course(h, h + 0.049, 0.554, 0.555, duplicate(sandstone));
  course(h + 0.049, h + 0.097, 0.546, 0.604, new M(0xb89170, 0.0216));
  course(h + 0.097, h + 0.185, 0.625, 0.625, duplicate(sandstone));
  course(h + 0.185, h + 0.276, 0.625, 0.434, new M(0xbb9a7a, 0.0216));
  wroughtCrown(h + 0.276);
}

export function railRun(points, parapet = false) {
  // The path widens into a round landing just inside Alexandra Gates.
  // At the neck the high curved retaining wall becomes a low curb.
  const height = y => parapet ? 0.32 + 0.38 * Math.max(0, Math.min(1, (y - 604.2) / 1.8)) : 0.121;
  let it = points[0];
  let a = new V(it[0], it[1], height(it[1]));
  let post = (q) => {
    box(q.sub(new V(0.048, 0.048, 0.027)), q.add(new V(0.048, 0.048, 0.071)), duplicate(ravineIron));
    box(q.sub(new V(0.023, 0.023, 0)), q.add(new V(0.023, 0.023, 0.964)), duplicate(ravineBlack));
  };
  post(a.clone());
  for (let it of points.slice(1)) {
    let b = new V(it[0], it[1], height(it[1]));
    if (parapet) {
      const axis = b.sub(a);
      const side = new V(-axis.y, axis.x, 0).unit();
      const length = Math.hypot(axis.x,axis.y);
      const courses = Math.min(a.y,b.y) < 604.4 ? 1 : 4;
      for (let row = 0; row <= courses; row++) {
        const cap = row === courses, half = cap ? 0.197 : 0.164;
        const at = (t, s, top) => {
          const p = a.add(axis.scale(t)).add(side.scale(s * half));
          p.z = cap ? p.z - (top ? 0 : 0.064) :
            0.056 + (p.z - 0.12) * (row + top) / courses - (top ? 0.004 : 0);
          return p;
        };
        const n = Math.max(1, Math.round(length / (cap ? 1.06 : 0.68)));
        for (let i=0; i<n; i++) {
          const start = i/n, end = (i+0.994)/n;
          const paint = new M(cap ? 0xbab2a1 : [0xa3947b,0x948771,0x9e8f75][(i+row)%3],0.0214);
          for (const s of [-1,1]) {
            const u=s>0?end:start, v=s>0?start:end;
            quad(at(u,s,0),at(v,s,0),at(v,s,1),at(u,s,1),paint);
            quad(at(u,-s,0),at(u,s,0),at(u,s,1),at(u,-s,1),paint);
          }
          if (cap) quad(at(start,-1,1),at(end,-1,1),at(end,1,1),at(start,1,1),paint);
        }
      }
    }
    let count = Math.max(1, Math.trunc(Math.round(b.sub(a).len() / 1.104)));
    for (let j = 1; j <= count; j++) {
      post(a.add(b.sub(a).scale(j / count)));
    }
    for (let z of [0.104, 0.311, 0.514, 0.721, 0.934]) {
      rod(a.add(Z.scale(z)), b.add(Z.scale(z)), z > 0.9 ? 0.033 : z < 0.11 ? 0.023 : 0.012, duplicate(ravineIron), 6);
    }
    a = b;
  }
}

export function alexandra() {
  for (let s of [-1, 1]) {
    place(new V(797.07 + s * 2.232, 611.85, 0), X.clone(), () => {
      alexandraPier(s);
    });
  }
  railRun([
    [794.33, 611.97],
    [793.47, 612.39],
    [792.94, 613.07],
    [792.5, 613.89],
    [792.46, 614.74],
    [786.99, 614.69],
    [786.62, 609.07],
  ]);
  railRun([
    [799.83, 611.87],
    [800.61, 612.11],
    [801.19, 612.56],
    [801.74, 613.18],
    [802.11, 614.55],
    [807.03, 614.49],
    [808.13, 610.05],
    [807.91, 602.6],
  ]);
  railRun([
    [795.223, 611.39],
    [795.228, 609.87],
    [794.61, 609.19],
    [794.064, 608.27],
    [793.99, 607.34],
    [794.46, 605.82],
    [795.24, 605.05],
    [796.24, 604.63],
    [796.71, 604.325],
    [799.71, 596.42],
  ], true);
  railRun([
    [798.82, 611.49],
    [798.87, 609.96],
    [799.63, 609.24],
    [800.91, 608.54],
    [801.58, 607.48],
    [801.75, 605.97],
    [801.37, 604.65],
    [803.66, 597.96],
  ], true);
}
