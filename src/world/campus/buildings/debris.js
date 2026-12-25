import { V, duplicate } from '../../../engine/geometry/math.js';
import { Z } from '../../../simulation/campus/coordinates.js';
import { M } from '../../../engine/geometry/context.js';
import { quad, face, pole, PI, rod } from '../core/geometry.js';
import { edge as _edge, kerb } from '../../../simulation/campus/paths.js';

export const Leaf = 0;

export const Grit = 1;

export const Paper = 2;

export const Wrap = 3;

export const Cup = 4;

export const Can = 5;

export const Cap = 6;

export function mix(s) {
  s += 0x9e3779b9;
  s = Math.imul((s ^ (s >>> 16)) >>> 0, 0x7feb352d) >>> 0;
  s = Math.imul((s ^ (s >>> 15)) >>> 0, 0x846ca68b) >>> 0;
  return (s ^ (s >>> 16)) >>> 0;
}

export function put(root, key, kind) {
  let seed = mix(key);
  let a = ((seed & 0xffff) >>> 0) * 0.000095873799;
  let u = new V(Math.cos(a), Math.sin(a), 0),
    t = Z.cross(u);
  let p = (x, y, z) => {
    return root.add(u.scale(x)).add(t.scale(y)).add(Z.scale(z));
  };
  let k = (((seed >>> 17) & 255) >>> 0) | 0;
  let cloth = new M([0x883533, 0x335267, 0xb36e29, 0x376157, 0x982326][k % 5], 0.17);
  if (kind == Grit) {
    let r = 0.0034 + 0.000053 * k;
    let stone = new M([0x79736a, 0x665c4d, 0x79604b, 0xa89576, 0x656055, 0x514644][k % 6]);
    let A = root.sub(u.scale(r)),
      B = root.sub(t.scale(r).scale(0.6)),
      C = root.add(u.scale(r)),
      D = root.add(t.scale(r).scale(0.41)),
      E = root.add(Z.scale(r).scale(0.68));
    quad(A.clone(), B.clone(), E.clone(), E.clone(), stone);
    quad(B.clone(), C.clone(), E.clone(), E.clone(), stone);
    quad(C.clone(), D.clone(), E.clone(), E.clone(), stone);
    quad(D.clone(), A.clone(), E.clone(), E.clone(), stone);
    return;
  }
  if (kind == Leaf) {
    let h = 0.016 + 0.00016 * k,
      w = h * (0.38 + 0.078 * (k % 4)),
      lift = 0.001 + h * 0.062;
    let rgb = [0x9f793c, 0x714526, 0x84763f, 0x8e6532, 0x4d482d, 0x78602f, 0x674428, 0x756437][k % 8];
    let foot = p(-h, 0, 0.0004),
      spine = p(-0.13 * h, 0, lift),
      tip = p(h, 0.057 * w, lift * 2.3);
    for (let s of [-1, 1]) {
      let elbow = p(-h * 0.49, s * 0.9 * w, lift * (s == 1 ? 0.37 : 1.79)),
        edge = p(0.18 * h, s * w, 0.0006);
      quad(foot.clone(), spine.clone(), edge.clone(), elbow.clone(), new M(rgb));
      quad(spine.clone(), tip.clone(), edge.clone(), edge.clone(), new M(rgb));
    }
    if (k > 90) {
      face(foot.sub(u.scale(0.021)), u.scale(0.022), t.scale(0.0021), new M(0x513b20));
    }
    return;
  }
  if (kind == Paper || kind == Wrap) {
    let ticket = kind == Paper;
    let w = ticket ? 0.039 : 0.032,
      h = ticket ? 0.064 + 0.00015 * k : 0.063;
    let paper = k % 3 ? 0xd2cbb5 : 0xded9cc;
    let sheet = (x, y) => {
      let fold = ticket
        ? Math.max(0, y - 0.43) * (0.018 + 0.019 * (1 + x)) + 0.006 * (1 - Math.abs(y))
        : Math.max(0, 1 - x * x) * (0.021 + 0.007 * Math.sin(2 * k + 11 * y)) + 0.005 * Math.abs(y);
      return p(x * w, h * y, fold + 0.001);
    };
    for (let y = -2; y < 2; y++) {
      for (let x = -1; x < 1; x++) {
        let q = 0.5 * y;
        quad(
          sheet(x, q),
          sheet(x + 1, q),
          sheet(x + 1, q + 0.5),
          sheet(x, q + 0.5),
          ticket ? new M(paper) : duplicate(cloth),
        );
      }
    }
    for (let j = 0; j < (ticket ? 5 : 2); j++) {
      let y = -0.838 + j * (ticket ? 0.166 : 0.39),
        x = ticket && j == 4 ? 0.22 : 0.793;
      let r = sheet(-0.826, y).add(Z.scale(0.001));
      if (ticket) {
        face(
          r.clone(),
          u.scale((0.82 + x) * w),
          sheet(-0.826, y + (j == 1 ? 0.08 : 0.038)).sub(sheet(-0.826, y)),
          new M(0x777064),
        );
      } else {
        for (let s of [-1, 1]) {
          quad(
            sheet(0, y).add(Z.scale(0.001)),
            sheet(s, y).add(Z.scale(0.001)),
            sheet(s, y + 0.119).add(Z.scale(0.001)),
            sheet(0, y + 0.119).add(Z.scale(0.001)),
            new M(0xe5d4a8),
          );
        }
      }
    }
    return;
  }
  let foil = new M(0xb2b4b0, 0.651),
    ivory = new M(0xd5c9ae, 0.135);
  if (kind == Cap) {
    pole(root.x, root.y, root.z, root.z + 0.009, 0.0155, duplicate(cloth), 10);
    pole(root.x, root.y, root.z + 0.009, root.z + 0.0096, 0.0125, duplicate(k % 2 ? ivory : cloth), 9);
    return;
  }
  let cup = kind == Cup;
  let start = cup ? 0.0285 : 0.031,
    end = cup ? 0.044 : 0.031,
    h = cup ? 0.115 : 0.12;
  let ring = (i, f, r) => {
    let slope = (end - start) / h;
    let angle = (PI * i) / 6,
      sa = Math.sin(angle),
      ca = Math.cos(angle);
    let dent = cup ? 0 : 1 - Math.abs(2 * f - 1);
    let d = r * (1 - dent * 0.43 * Math.max(0, sa + 0.39 * ca));
    return p((f - 0.5) * h - d * sa * slope, d * ca, start + f * (end - start) + d * sa);
  };
  let band = (f, a, g, b, col) => {
    for (let i = 0; i < 12; i++) {
      quad(ring(i, f, a), ring(i + 1, f, a), ring(i + 1, g, b), ring(i, g, b), duplicate(col));
    }
  };
  let bottom = p(-h * 0.5, 0, start),
    top = p(h * 0.5, 0, end);
  for (let i = 0; i < 12; i++) {
    quad(bottom.clone(), ring(i + 1, 0, start), ring(i, 0, start), ring(i, 0, start), duplicate(cup ? ivory : foil));
  }
  if (cup) {
    band(0, start, 0.12, 0.029, duplicate(ivory));
    band(0.12, 0.029, 0.71, 0.0378, duplicate(cloth));
    band(0.71, 0.0378, 0.965, 0.0415, duplicate(ivory));
    band(0.965, 0.0415, 0.976, end, duplicate(ivory));
    band(0.976, end, 1, end - 0.001, duplicate(ivory));
    band(1, end - 0.001, 0.97, end - 0.004, duplicate(ivory));
    band(0.97, end - 0.004, 0, start, new M(0x877768));
  } else {
    band(0, start, 0.076, end, duplicate(foil));
    band(0.076, end, 0.48, end, duplicate(cloth));
    band(0.48, end, 0.55, end, duplicate(ivory));
    band(0.55, end, 0.908, end, duplicate(cloth));
    band(0.908, end, 1, 0.027, duplicate(foil));
    band(1, 0.027, 0.982, 0.0248, duplicate(foil));
    rod(top.sub(u.scale(0.004)), top.sub(u.scale(0.002)), 0.025, duplicate(foil), 12);
    rod(top.sub(u.scale(0.002)).add(t.scale(0.012)), top.add(t.scale(0.012)), 0.0088, new M(0x332e2d), 8);
    rod(top.sub(u.scale(0.002)).sub(t.scale(0.007)), top.sub(t.scale(0.007)), 0.0068, new M(0x797973), 6);
  }
}

export function offcut(root, key) {
  let loading = root.y < -335 && root.y > -340 && root.x > 167 && root.x < 202;
  if (root.y < -35 && root.z >= 0.15 && root.z < 0.166) {
    let e = _edge(root.x, root.y);
    if (e < 3.54) {
      root.z = e < 0 ? 0.0217 : kerb(root.x, root.y, e < 0.175 ? 0.161 : 0.156) + 0.0007;
    }
  }
  let r = mix(key) % 1000;
  let market = root.y > -20 && root.y < 14 && root.x > 10 && root.x < 183;
  let type = r < 532 ? Leaf : Grit;
  if (loading || market) {
    if (r < (loading ? 31 : 4)) {
      type = Cup;
    } else {
      if (r < (loading ? 58 : 8)) {
        type = Can;
      } else {
        if (r < 96) {
          type = Wrap;
        } else {
          if (r < 183) {
            type = Paper;
          } else {
            if (r < 210) {
              type = Cap;
            }
          }
        }
      }
    }
  } else {
    if (r < 38) {
      type = Paper;
    } else {
      if (r < 53) {
        type = Wrap;
      } else {
        if (r < 62) {
          type = Cap;
        }
      }
    }
  }
  put(root.clone(), key, type);
}
