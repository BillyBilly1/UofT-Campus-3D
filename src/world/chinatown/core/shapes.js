import { copySign, V, nearest } from '../../../engine/geometry/math.js';
import { scene } from '../../../engine/geometry/context.js';
import { Vertex } from '../../../engine/geometry/buffer.js';
import { PI } from './geometry.js';

// Lathed body profiles with smooth vertex normals, and cubic cross sections.
export function sqsign(v, e) {
  return copySign(Math.pow(Math.abs(v), e), v);
}

export function patchMesh(cols, rows, mat, sample, wrap) {
  let stride = cols + 1;
  let points = Array.from({ length: stride * (rows + 1) }, () => new V()),
    normals = Array.from({ length: points.length }, () => new V());
  for (let i = 0; i <= rows; i++) {
    for (let j = 0; j <= cols; j++) {
      points[stride * i + j] = sample(j / cols, i / rows);
    }
  }
  for (let i = 0; i <= rows; i++) {
    for (let j = 0; j <= cols; j++) {
      let k = stride * i + j;
      let prev = j == 0 ? (wrap ? cols - 1 : 0) : j - 1,
        next = j == cols ? (wrap ? 1 : cols) : j + 1;
      let u = points[stride * i + next].sub(points[stride * i + prev].clone());
      let t = points[Math.min(i + 1, rows) * stride + j].sub(points[Math.max(0, i - 1) * stride + j].clone());
      normals[k] = u.cross(t).unit();
    }
  }
  let push = (k) => {
    scene.v.push(
      new Vertex(
        points[k].clone(),
        normals[k].clone(),
        (k % stride) / cols,
        Math.trunc(k / stride) / rows,
        mat.col,
        mat.tex,
        mat.g,
        scene.joint,
      ),
    );
  };
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      let k = stride * i + j;
      push(k);
      push(k + 1);
      push(k + stride + 1);
      push(k);
      push(k + stride + 1);
      push(k + stride);
    }
  }
}

export function oval(a, rad, m, seg = 12, rows = 8, e = 1) {
  patchMesh(
    seg,
    rows,
    m,
    (u, v) => {
      let s = u * 2 * PI,
        t = (v - 0.5) * 3.139,
        b = Math.pow(Math.cos(t), e);
      return a.add(
        new V(rad.x * sqsign(Math.cos(s), e) * b, rad.y * sqsign(Math.sin(s), e) * b, rad.z * sqsign(Math.sin(t), e)),
      );
    },
    true,
  );
}

export class Slice {
  constructor(z = 0, x = 0, y = 0, rx = 0, ry = 0) {
    this.z = z;
    this.x = x;
    this.y = y;
    this.rx = rx;
    this.ry = ry;
  }
}

export function loft(p, facing, m, rings, steps = 12, exp = 1) {
  let count = rings.length - 1;
  patchMesh(
    steps,
    count,
    m,
    (u, v) => {
      let a = rings[nearest(v * count)];
      let t = u * PI * 2;
      return p.add(
        new V(facing * (a.x + a.rx * sqsign(Math.cos(t), exp)), facing * (a.y + a.ry * sqsign(Math.sin(t), exp)), a.z),
      );
    },
    true,
  );
}
