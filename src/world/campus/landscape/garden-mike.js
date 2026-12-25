import { basil } from '../buildings/st-basil.js';
import { odette } from '../buildings/odette.js';
import { M, group } from '../../../engine/geometry/context.js';
import { box, B, face, PI, quad, rod, pole } from '../core/geometry.js';
import { V, duplicate, clamp } from '../../../engine/geometry/math.js';
import { Z, X, Y } from '../../../simulation/campus/coordinates.js';
import { tri, polar } from '../buildings/botany.js';
import { quarryBand, quarryWindow, quarryGable, finial } from '../buildings/trail-stone.js';
import { label, place, Dice } from '../buildings/design.js';
import { glazing, upperPane } from '../buildings/interiors.js';
import { objects, ObjectValue } from '../../../simulation/campus/trail-grade.js';

export const michaelBuff = new M(0xb19871, 0.0215);

export const michaelStone = new M(0xb9aa92, 0.0216);

export const michaelTrim = new M(0xc9ba9f, 0.0216);

export const rough = new M(0x756b5b, 0.0216);

export const ash = new M(0x9f9178, 0.0216);

export const copper = new M(0x537f70, 0.265);

export const michaelEdge = new M(0x435752, 0.247);

export const michaelBronze = new M(0x574434, 0.252);

export const michaelSash = new M(0x333330, 0.241);

export const dusk = new M(0x353a41, 0.338);

export const michaelLintel = new M(0x967455, 0.0215);

export function cross(p, h, m) {
  box(p.sub(new V(0.043, 0.062, 0)), p.add(new V(0.043, 0.062, h)), m);
  let q = p.add(Z.scale(h * 0.663));
  box(q.sub(new V(0.327 * h, 0.059, 0.04)), q.add(new V(0.327 * h, 0.059, 0.04)), m);
}

export function buttress(x, h, w = 0.343) {
  let depth = 0.765;
  for (let j = 0; j < 3; j++) {
    let a = (j * h) / 3 - 0.026,
      b = ((j + 1) * h) / 3;
    B(x - w, -depth, a, x + w, -0.008, b - 0.134, duplicate(michaelBuff));
    let p = new V(x - w - 0.043, -depth - 0.047, b - 0.117);
    let span = X.scale(2 * w + 0.086);
    let top = Y.scale(depth + 0.041).add(Z.scale(0.225));
    face(p.clone(), span.clone(), top.clone(), duplicate(michaelTrim));
    face(p.sub(Z.scale(0.14)), span.clone(), Z.scale(0.14), duplicate(ash));
    for (let s of [0, 1]) {
      tri(
        p.add(span.scale(s)),
        p.add(span.scale(s)).add(top),
        p.add(span.scale(s)).add(Y.scale(depth)),
        duplicate(michaelStone),
      );
    }
    depth -= 0.164;
    w -= 0.041;
  }
}

export function rose(p, r, lobes, lead) {
  let point = (a, radius, offset) => {
    return p.add(new V(Math.cos(a) * r * radius, offset, Math.sin(a) * r * radius));
  };
  let n = lobes * 4;
  for (let j = 0; j < n; j++) {
    let a = (j * 2 * PI) / n,
      b = ((j + 1) * 2 * PI) / n;
    let col = [0x473639, 0x556266, 0x73543a, 0x3c475a, 0x4e3938, 0x455252][(j * 5 + Math.trunc(j / 4)) % 6];
    tri(p.clone(), point(a, 1, 0), point(b, 1, 0), new M(col, 0.251));
    quad(
      point(a, 1.02, -0.168),
      point(b, 1.02, -0.168),
      point(b, 1.118, -0.168),
      point(a, 1.118, -0.168),
      duplicate(j % 3 ? michaelStone : michaelTrim),
    );
    quad(
      point(a, 0.97, -0.136),
      point(b, 0.97, -0.136),
      point(b, 1.03, -0.168),
      point(a, 1.03, -0.168),
      duplicate(michaelTrim),
    );
    quad(point(a, 0.97, -0.136), point(b, 0.97, -0.136), point(b, 0.978, 0), point(a, 0.978, 0), duplicate(rough));
    quad(
      point(a, 1.118, -0.168),
      point(b, 1.118, -0.168),
      point(b, 1.119, 0.076),
      point(a, 1.119, 0.076),
      duplicate(ash),
    );
  }
  let rib = (radius, paint) => {
    for (let i = 0; i < n; i++) {
      let a = (2 * PI * i) / n,
        b = (2 * PI * (i + 1)) / n;
      quad(
        point(a, radius, -0.077),
        point(b, radius, -0.077),
        point(b, radius + 0.033, -0.077),
        point(a, radius + 0.033, -0.077),
        paint,
      );
    }
  };
  rib(0.209, duplicate(michaelTrim));
  rib(0.339, duplicate(ash));
  rib(0.851, duplicate(michaelTrim));
  for (let j = 0; j < lobes; j++) {
    let a = j * ((2 * PI) / lobes),
      da = PI / lobes;
    let base = point(a, 0.216, -0.077);
    rod(base.clone(), point(a, 0.979, -0.067), r * 0.019, duplicate(lead ? ash : michaelTrim), 5);
    for (let s of [-1, 1]) {
      let q = a + da;
      let root = point(q, 0.356, -0.069),
        tip = point(q, 0.839, -0.069);
      let leaf = (t) => {
        return root
          .add(tip.sub(root).scale(t))
          .add(new V(-Math.sin(q), 0, Math.cos(q)).scale(r * 0.128 * s * Math.sin(t * PI)));
      };
      for (let m = 0; m < 5; m++) {
        let t = m * 0.2;
        quad(
          leaf(t),
          leaf(t + 0.2),
          leaf(t + 0.2).add(Z.scale(r * 0.029)),
          leaf(t).add(Z.scale(r * 0.029)),
          duplicate(michaelTrim),
        );
      }
    }
  }
}

export function lancet(x, base, top, r, spring) {
  let bay = Math.trunc(x * 13.2);
  let pane = -0.289;
  let arch = (t, y) => {
    let u = Math.cos(PI * t);
    return new V(x + u * r, y, top + spring * Math.sqrt(Math.max(0, 1 - Math.abs(u))) * (1 + 0.233 * Math.abs(u)));
  };
  let glazing = new M(0x88a0a1, -8.42),
    jamb = new M(0x695b4b, 0.0216);
  for (let k = 0; k < 24; k++) {
    let p = arch(k / 24, pane),
      q = arch((k + 1) / 24, pane);
    tri(new V(x, pane, top), p.clone(), q.clone(), duplicate(glazing));
    quad(p.clone(), q.clone(), q.add(Y.scale(0.252)), p.add(Y.scale(0.252)), duplicate(jamb));
    tri(new V(x, -0.035, top), p.add(Y.scale(0.254)), q.add(Y.scale(0.254)), new M(0x675648, 0.37928));
  }
  face(new V(x - r, pane, base), X.scale(2 * r), Z.scale(top - base), duplicate(glazing));
  for (let j = 0; j < 8; j++) {
    for (let k = 0; k < 6; k++) {
      let code = (j * 23 + k * 13 + bay) % 11;
      let u = x - r + (k * r) / 3,
        z = base + ((top - base) * j) / 8;
      let hue = code < 2 ? 0x584339 : code < 4 ? 0x714e38 : code < 7 ? 0x947849 : 0x706c60;
      let panel = new M(hue, 0.37911 + 0.000043 * code);
      face(new V(u, -0.035, z), X.scale(r / 3), Z.scale((top - base) / 8), duplicate(panel));
      if (k == 1 || k == 4) {
        B(u - 0.035, -0.152, z, u + 0.035, -0.026, z + (top - base) / 8, duplicate(michaelBronze));
      }
    }
  }
  for (let s of [-1, 1]) {
    let a = x + r * s;
    B(a, -0.422, base - 0.062, a + s * 0.166, 0.016, top + 0.021, duplicate(michaelStone));
    B(a, -0.24, base, a - 0.072 * s, -0.068, top, duplicate(rough));
  }
  quarryBand(x, -0.403, top, r, spring, 0.177, 0.425, duplicate(michaelTrim), true, 24);
  quarryBand(x, -0.347, top, r - 0.04, spring - 0.042, 0.056, 0.152, duplicate(ash), true, 24);
  B(x - r - 0.243, -0.498, base - 0.167, x + r + 0.243, 0.03, base + 0.014, duplicate(michaelTrim));
  B(x - 0.037, -0.384, base, x + 0.037, -0.262, top + spring - 0.06, duplicate(michaelSash));
  for (let s of [-1, 1]) {
    let u = x + s * r * 0.476;
    quarryBand(u, -0.371, top - 0.163, r * 0.403, spring * 0.621, 0.061, 0.084, duplicate(ash), true, 10);
    for (let i = 1; i <= 6; i++) {
      let z = base + ((top - base) * i) / 7;
      B(u - r * 0.432, -0.339, z - 0.022, u + r * 0.432, -0.278, z + 0.018, duplicate(michaelSash));
    }
    for (let i = -1; i <= 1; i++) {
      let a = u + i * r * 0.174;
      B(a - 0.014, -0.328, base, a + 0.014, -0.263, top - 0.088, duplicate(michaelSash));
    }
  }
  B(x - 0.052, -0.402, base, x + 0.052, -0.287, top + 0.551 * spring, duplicate(michaelStone));
}

export function michaelEntry(x, y, base, width, spring, carved) {
  let r = width * 0.5;
  quarryWindow(x, y, base, spring, r, r * 0.944, 0.176, true, 2);
  for (let i = 0; i < (carved ? 3 : 2); i++) {
    let rad = r + 0.168 + i * 0.114,
      py = y - 0.392 - i * 0.033;
    quarryBand(
      x,
      py,
      spring,
      rad,
      r * 0.944 + 0.155 + i * 0.114,
      0.107,
      0.222,
      duplicate(i % 2 ? ash : michaelTrim),
      true,
      16,
    );
    for (let s of [-1, 1]) {
      B(x + s * rad, py, base, x + s * (rad + 0.107), y - 0.179, spring, duplicate(i % 2 ? ash : michaelTrim));
      B(
        x + s * (rad - 0.022),
        py - 0.043,
        spring - 0.141,
        x + s * (rad + 0.142),
        y - 0.263,
        spring + 0.026,
        duplicate(michaelStone),
      );
    }
  }
  for (let s of [-1, 1]) {
    let a = x + s * 0.029,
      b = x + s * (r - 0.097);
    B(a, y - 0.199, base, b, y - 0.129, spring - 0.091, new M(0x5f3923, 0.193));
    for (let i = 0; i < 5; i++) {
      let c = a + (b - a) * (0.1 + i * 0.2);
      B(c - 0.012, y - 0.221, base, c + 0.012, y - 0.199, spring - 0.071, duplicate(michaelBronze));
    }
    for (let z of [base + 0.166, spring - 0.231, spring - 0.914]) {
      B(a, y - 0.251, z, b, y - 0.197, z + 0.094, duplicate(michaelBronze));
    }
    pole(x + s * 0.167, y - 0.284, base + 0.908, base + 1.315, 0.021, new M(0x99824e, 0.37), 7);
  }
  B(x - r - 0.252, y - 0.531, base - 0.071, x + r + 0.252, y, base, duplicate(michaelStone));
}

export function churchFront(width) {
  let x = width * 0.5;
  buttress(0.419, 11.676, 0.398);
  buttress(width - 0.411, 11.676, 0.388);
  for (let s of [-1, 1]) {
    lancet(x + s * 3.834, 2.083, 5.286, 0.483, 1.163);
    buttress(x + s * 2.591, 6.117, 0.253);
  }
  michaelEntry(x, 0, 0.409, 2.806, 3.514, true);
  quarryGable(x, -0.72, 5.061, 0.816, 4.808, 6.481, duplicate(michaelBuff));
  cross(new V(x, -0.631, 6.382), 0.612, duplicate(michaelEdge));
  rose(new V(x, -0.157, 9.453), 2.181, 12, false);
  B(0.037, -0.286, 12.061, width - 0.037, -0.026, 12.214, duplicate(michaelTrim));
  B(x - 2.073, -0.794, 5.108, x + 2.073, -0.698, 5.478, duplicate(michaelBronze));
  label("St. Basil's Church", new V(x, -0.805, 5.288), X.clone(), 3.581, 0.231, 0.015, duplicate(michaelTrim));
  for (let i = 0; i < 3; i++) {
    let h = 0.421 - 0.091 * i;
    B(x - 2.479, -0.511 - i * 0.356 - 0.36, 0.062, x + 2.479, -0.454 - i * 0.356, h, duplicate(michaelStone));
  }
  B(x - 2.55, -3.247, 0.069, x + 2.55, -1.363, 0.171, new M(0xad9f8b, 0.0221));
}

export function towerWall(w, z) {
  if (z < 0.24) {
    lancet(w * 0.5, 5.447, 8.742, 0.756, 1.364);
    for (let x of [0.343, w - 0.343]) {
      buttress(x, 13.971, 0.326);
    }
  }
  for (let h of [13.292, 13.628, 19.331, 20.932, 21.167]) {
    B(-0.162, -0.242, h, w + 0.162, 0.011, h + 0.166, duplicate(michaelTrim));
  }
  for (let x of [0.36, w - 0.36]) {
    B(x - 0.226, -0.225, 13.584, x + 0.226, -0.048, 21.057, duplicate(ash));
  }
  for (let s of [-1, 1]) {
    let x = w * 0.5 + s * 0.832;
    quarryWindow(x, 0, 14.773, 17.646, 0.596, 1.139, 0.129, true);
    for (let k = 0; k < 12; k++) {
      let h = 14.872 + k * 0.223;
      let q = new V(x - 0.512, -0.271, h);
      face(q.clone(), X.scale(1.022), new V(0, 0.119, 0.071), new M(0x3e3931, 0.234));
      face(q.clone(), X.scale(1.022), Z.scale(0.033), new M(0x272727, 0.167));
    }
  }
}

export function collegiate(width, z, levels) {
  let count = Math.max(1, Math.trunc(Math.round(width / 3.224)));
  let step = width / count;
  for (let i = 0; i < count; i++) {
    let x = step * (i + 0.5),
      r = Math.min(1.036, step * 0.37);
    if (r < 0.328) {
      continue;
    }
    for (let j = 0; j < levels; j++) {
      let low = 1.283 + 5.205 * j,
        high = low + 3.138;
      if (low < z) {
        continue;
      }
      B(x - r - 0.122, -0.084, low - 0.125, x + r + 0.122, -0.008, high + 0.174, duplicate(ash));
      for (let s of [-1, 1]) {
        let c = x + s * 0.481 * r;
        let a = c - r * 0.406,
          b = c + r * 0.406;
        B(a, -0.121, low, b, -0.083, high, duplicate(dusk));
        for (let k = 0; k < 4; k++) {
          let y = low + (k * (high - low)) / 3;
          B(a, -0.173, y - 0.032, b, -0.091, y + 0.032, duplicate(michaelTrim));
        }
        for (let k = -1; k <= 1; k++) {
          let xx = c + k * r * 0.393;
          B(xx - 0.026, -0.155, low, xx + 0.026, -0.082, high, duplicate(michaelStone));
        }
      }
      for (let k = -4; k <= 4; k++) {
        let t = x + (k * (2 * r + 0.29)) / 9;
        B(
          t - 0.104,
          -0.192,
          high + 0.034,
          t + 0.104,
          -0.061,
          high + 0.274,
          duplicate(k % 2 ? michaelLintel : michaelBuff),
        );
      }
      B(x - r - 0.151, -0.239, low - 0.181, x + r + 0.151, -0.045, low, duplicate(michaelTrim));
    }
  }
}

export function michaelOriel(w, west) {
  let x = w * 0.5;
  for (let q of [0.317, w - 0.317]) {
    buttress(q, 12.038, 0.333);
  }
  if (west) {
    michaelEntry(x, 0, 0.244, 1.873, 3.336, true);
    B(x - 1.592, -1.081, 0.062, x + 1.592, -0.153, 0.195, duplicate(michaelStone));
    // The lower sign crossed the arch and both flanking buttresses.
    // Mount a shorter bronze plate in their 2.142 m clear interval.
    const plate = new M(0x493931, 0.318);
    for (const sign of [-1, 1]) {
      const px = x + sign * .858;
      B(px-.056,-.479,4.939,px+.056,-.009,5.102,duplicate(michaelBronze));
    }
    B(x-.995,-.512,4.782,x+.995,-.453,5.234,plate);
    B(x-1.012,-.557,5.196,x+1.012,-.417,5.262,duplicate(michaelBronze));
    B(x-1.006,-.523,4.773,x+1.006,-.437,4.808,duplicate(michaelBronze));
    label('Odette Hall', new V(x, -.521, 5.012), X, 1.795, .221, .016, new M(0xe6d7b8,.192));
    for (const sign of [-1, 1]) {
      const px = x + sign * .935;
      for(const z of [4.867,5.152]){
        rod(new V(px,-.512,z),new V(px,-.531,z),.016,new M(0xb29963,.393),8);
      }
    }
  } else {
    lancet(x, 1.837, 4.147, 0.83, 1.011);
  }
  // The projecting oriel has a common chamber behind the three lights.
  B(x-1.283,-.996,6.113,x+1.283,-.032,6.793,duplicate(michaelStone));
  B(x-1.283,-.996,9.443,x+1.283,-.032,9.951,duplicate(michaelStone));
  B(x-1.279,-.072,6.767,x+1.279,-.017,9.464,new M(0x5e5143,.097));
  for(const sign of [-1,1]) {
    const u=x+sign*1.181;
    B(u-.104,-.996,6.776,u+.104,-.057,9.456,duplicate(michaelStone));
    const j=x+sign*.384;
    B(j-.073,-.994,6.779,j+.073,-.054,9.457,duplicate(michaelTrim));
  }
  B(x-.824,-.631,6.823,x+.838,-.146,6.999,new M(0x78543d,.0218));
  B(x-.871,-.671,6.989,x+.875,-.141,7.041,new M(0x997456,.0218));
  B(x-.541,-.522,9.302,x+.507,-.373,9.374,duplicate(michaelBronze));
  B(x-.494,-.509,9.28,x+.465,-.388,9.319,new M(0xffe8b5,1.534));
  for (let h of [6.068, 6.622, 9.465, 9.876]) {
    B(x - 1.357, -1.065, h, x + 1.357, 0.031, h + 0.128, duplicate(michaelTrim));
  }
  for (let j = -1; j <= 1; j++) {
    let c = x + j * 0.768;
    face(new V(c-.313,-1.017,6.785),X.scale(.626),Z.scale(2.663),glazing(upperPane));
    for(const side of [-1,1]) {
      const post=c+side*.312;
      B(post-.019,-1.052,6.781,post+.019,-.979,9.463,duplicate(michaelBronze));
    }
    if(j) {
      const stop=west && j>0?7.966:8.518;
      B(c-.305,-.786,stop,c+.311,-.745,9.446,new M(0x8f8071,.0218));
      B(c-.312,-.804,stop-.018,c+.314,-.737,stop+.024,duplicate(michaelBronze));
    }
    for (let k = 0; k < 7; k++) {
      let h = 6.834 + k * 0.403;
      B(c - 0.309, -1.067, h, c + 0.309, -1.021, h + 0.033, duplicate(michaelBronze));
      if (west) {
        for (let s of [-1, 1]) {
          rod(
            new V(c - 0.231 * s, -1.072, h),
            new V(c + 0.231 * s, -1.072, h + 0.341),
            0.011,
            duplicate(michaelSash),
            4,
          );
        }
      }
    }
  }
  for (let s of [-1, 1]) {
    B(x + 1.284 * s, -0.872, 6.766, x + 1.306 * s, -0.159, 9.41, duplicate(dusk));
  }
  for (let s of [-1, 1]) {
    buttress(x + 1.176 * s, 6.111, 0.187);
  }
}

export function michaelMasonry(a, b, z, h, oid) {
  let w = b.sub(a).len();
  face(new V(0, -0.013, z), X.scale(w), Z.scale(h - z + 0.026), duplicate(michaelBuff));
  B(-0.015, -0.16, h - 0.211, w + 0.013, 0.023, h - 0.026, duplicate(michaelStone));
  if (z < 0.02) {
    B(0, -0.094, 0.061, w, 0.01, 0.812, duplicate(rough));
    B(-0.019, -0.206, 0.812, w + 0.014, 0.032, 0.986, duplicate(michaelStone));
  }
  if (oid == 139198) {
    towerWall(w, z);
    return;
  }
  if (oid == 139197) {
    if (w > 4.1) {
      for (let x = 1.32; x < w - 0.809; x += 2.688) {
        lancet(x, 1.104, 2.581, 0.523, 0.647);
      }
    }
    return;
  }
  if (Math.abs(a.x - 1240.95) < 0.05) {
    churchFront(w);
    return;
  }
  if (w > 48 || Math.abs(a.x - 1257.86) < 0.04 || Math.abs(a.x - 1266.48) < 0.04) {
    let count = Math.max(2, Math.trunc(Math.round(w / 5.101)));
    for (let j = 0; j < count; j++) {
      lancet(((j + 0.5) * w) / count, 2.412, 8.591, 1.145, 2.127);
    }
    for (let j = 0; j <= count; j++) {
      let x = clamp((j * w) / count, 0.341, w - 0.341);
      buttress(x, 11.363);
      if (j < count) {
        B(x + 0.473, -0.182, 1.99, x + w / count - 0.511, -0.039, 2.173, duplicate(ash));
      }
    }
    return;
  }
  if (Math.min(a.y, b.y) > 285) {
    for (let k = -1; k <= 1; k++) {
      lancet(w * 0.5 + 2.847 * k, 3.304, k ? 7.589 : 8.716, 1.043, 1.902);
    }
    for (let x of [0.54, 3.68, w - 3.68, w - 0.54]) {
      buttress(x, 11.737);
    }
    return;
  }
  if (Math.abs(a.x - 1271.07) < 0.045 || Math.abs(a.x - 1286.27) < 0.045) {
    michaelOriel(w, a.x < 1280);
    return;
  }
  if (w > 3.317) {
    collegiate(w, z, 2);
  }
}

export function michaelDormer() {
  B(-0.844, -0.034, 12.346, 0.844, 1.493, 13.578, duplicate(michaelBuff));
  quarryGable(0, -0.118, 1.855, 2.938, 13.474, 14.798, duplicate(michaelBuff));
  quarryWindow(0, -0.047, 12.501, 13.345, 0.384, 0.748, 0.057, true);
}

export function steeple() {
  B(-2.941, -3.03, 21.323, 2.941, 3.029, 21.641, duplicate(ash));
  B(-2.915, -3.001, 21.615, 2.915, 3.004, 21.831, duplicate(michaelStone));
  for (let x of [-2.561, 2.561]) {
    for (let y of [-2.647, 2.647]) {
      B(x - 0.312, y - 0.311, 21.062, x + 0.312, y + 0.311, 22.664, duplicate(michaelBuff));
      B(x - 0.394, y - 0.394, 22.424, x + 0.394, y + 0.394, 22.668, duplicate(michaelTrim));
      rod(new V(x, y, 22.684), new V(x, y, 24.393), 0.467, duplicate(copper), 4, 0.041);
      finial(x, y, 24.275, 0.291);
    }
  }
  for (let j = 0; j < 8; j++) {
    let pt = (k, r, z) => {
      return polar((k + 0.5) * PI * 0.25)
        .scale(r)
        .add(Z.scale(z));
    };
    let a = pt(j, 3.204, 21.716),
      b = pt(j + 1, 3.204, 21.716);
    let c = pt(j + 1, 2.124, 24.188),
      e = pt(j, 2.124, 24.188);
    let f = pt(j, 0.143, 37.441),
      g = pt(j + 1, 0.143, 37.441);
    quad(a.clone(), b.clone(), c.clone(), e.clone(), new M(0x405c55, 0.271));
    quad(e.clone(), c.clone(), g.clone(), f.clone(), new M(j % 2 ? 0x55816f : 0x527d72, 0.272));
    rod(a.clone(), e.clone(), 0.072, duplicate(michaelEdge), 5);
    rod(e.clone(), f.clone(), 0.043, duplicate(michaelEdge), 5);
    for (let z of [24.163, 24.34, 28.641, 32.854]) {
      let r = 2.159 - (z - 24.189) * 0.149;
      rod(pt(j, r, z), pt(j + 1, r, z), 0.026, duplicate(michaelEdge), 5);
    }
    if (j % 2 == 0) {
      let middle = a.add(b).scale(0.5);
      place(middle.clone(), b.sub(a).unit(), () => {
        B(-0.412, -0.033, 0, 0.412, 0.843, 1.242, duplicate(michaelBuff));
        quarryGable(0, -0.068, 0.919, 1.153, 1.221, 2.164, duplicate(michaelStone));
        quarryWindow(0, -0.061, 0.14, 1.027, 0.233, 0.48, 0.054, true);
      });
    }
  }
  rod(Z.scale(37.084), Z.scale(37.877), 0.213, duplicate(copper), 8, 0.061);
  pole(0, 0, 37.624, 37.812, 0.133, duplicate(michaelBronze), 10);
  cross(Z.scale(37.706), 1.616, duplicate(michaelBronze));
}

export function roofs() {
  group("St Michael's College / shaded court and raised gardens");
  let wood = new M(0x514235, 0.192);
  for (let x of [1197.4, 1200.7, 1204, 1207.3]) {
    for (let y of [254.1, 256.7]) {
      B(x - 0.107, y - 0.107, 0.091, x + 0.107, y + 0.107, 2.819, duplicate(wood));
      B(x - 0.163, y - 0.163, 0.094, x + 0.163, y + 0.163, 0.362, duplicate(ash));
    }
  }
  for (let y of [254.1, 256.7]) {
    B(1197.1, y - 0.113, 2.738, 1207.61, y + 0.113, 2.914, duplicate(wood));
  }
  for (let j = 0; j < 24; j++) {
    let x = 1197.24 + j * 0.445;
    B(x - 0.052, 253.789, 2.91, x + 0.052, 257.037, 3.069, duplicate(wood));
  }
  for (let k = 0; k < 3; k++) {
    let x = 1197.56 + k * 3.3;
    B(x, 255.69, 0.067, x + 2.97, 256.67, 0.492, duplicate(ash));
    B(x - 0.057, 255.628, 0.476, x + 3.025, 256.731, 0.563, duplicate(michaelStone));
    B(x + 0.053, 255.793, 0.563, x + 2.913, 256.583, 0.577, new M(0x503b2c, 0.0217));
    for (let j = 0; j < 8; j++) {
      objects.push(new ObjectValue(6, x + 0.132 + j * 0.341, 255.813, 0.577, 0, 0.296, 0.512));
    }
  }
  B(1197.62, 253.927, 0.092, 1200.45, 254.134, 1.027, duplicate(rough));
  label(
    "St. Michael's College",
    new V(1199.035, 253.902, 0.702),
    X.clone(),
    2.546,
    0.196,
    0.013,
    duplicate(michaelTrim),
  );
  basil();
  odette();
}
export const michaelFrame = new M(0x535354, 0.347);

export const michaelCream = new M(0xbcb6a5, 0.0216);

export const michaelRail = new M(0x65625b, 0.27);

export function clockFace(p) {
  box(p.sub(new V(1.438, 0.041, 1.438)), p.add(new V(1.438, 0.051, 1.438)), duplicate(michaelRail));
  box(p.sub(new V(1.361, 0.066, 1.361)), p.add(new V(1.361, 0.031, 1.361)), new M(0xcecdbd, 0.18));
  for (let i = 0; i < 12; i++) {
    let a = (i * PI) / 6;
    let u = new V(Math.cos(a), 0, Math.sin(a)),
      w = Y.cross(u).scale(i % 3 ? 0.025 : 0.043);
    face(
      p
        .add(u.scale(i % 3 ? 1 : 0.917))
        .sub(w)
        .sub(Y.scale(0.076)),
      w.scale(2),
      u.scale(i % 3 ? 0.177 : 0.259),
      duplicate(michaelSash),
    );
  }
  let o = p.sub(Y.scale(0.091));
  for (let end of [new V(0.392, 0, 0.514), new V(-0.924, 0, 0.402)]) {
    let side = end.cross(Y).unit().scale(0.033);
    quad(
      o.sub(side),
      o.add(side),
      o.add(end).add(side.scale(0.437)),
      o.add(end).sub(side.scale(0.437)),
      duplicate(michaelSash),
    );
  }
  rod(o.add(Y.scale(0.032)), o.sub(Y.scale(0.031)), 0.099, duplicate(michaelBronze), 10);
}

export function honeycomb(offset, width, z, h) {
  B(offset, -0.163, z, offset + width, -0.122, h, duplicate(michaelFrame));
  let n = Math.max(3, Math.trunc(Math.floor(width / 0.625)));
  let pitch = width / n;
  for (let j = 0; z + (j + 1) * 0.563 < h; j++) {
    let x0 = offset + pitch * (j % 2 ? 1 : 0.5);
    for (let x = x0; x < offset + width - 0.07; x += pitch) {
      let p = new V(x, -0.237, z + 0.365 + j * 0.563);
      let rim = (k, r) => {
        let a = ((k + 0.5) * PI) / 3;
        return p.add(new V(Math.cos(a), 0, Math.sin(a)).scale(r));
      };
      for (let i = 0; i < 6; i++) {
        quad(rim(i, 0.346), rim(i + 1, 0.346), rim(i + 1, 0.274), rim(i, 0.274), duplicate(michaelCream));
      }
    }
  }
}

export function brennan(a, b, z, h, oid) {
  let w = b.sub(a).len();
  let door = Math.abs(a.x - 1185.68) < 0.03 && Math.abs(a.y - 257.29) < 0.03 && w > 7;
  let tower = Math.abs(a.x - 1213.68) < 0.03 && Math.abs(a.y - 254.43) < 0.03 && w > 7;
  let wall = new M(oid == 139206 ? 0xb8ada1 : 0xc2b8a5, 0.0216);
  face(new V(0, -0.018, z), X.scale(w), Z.scale(h - z + 0.023), duplicate(wall));
  B(-0.058, -0.192, h - 0.168, w + 0.058, 0.023, h + 0.127, duplicate(michaelCream));
  B(-0.083, -0.234, h + 0.127, w + 0.083, 0.036, h + 0.187, duplicate(michaelFrame));
  if (z < 0.1) {
    B(0, -0.16, 0.083, w, -0.018, 0.519, duplicate(ash));
  }
  if (w < 1.041) {
    return;
  }
  let d = new Dice((((a.x * 1087 + a.y * 1259) >>> 0) | 1) >>> 0);
  for (let u = Math.max(0.581, z + 0.291); u < h - 0.443; u += 0.887) {
    let x = 0.043;
    while (x < w - 0.228) {
      let r = Math.min(w, x + d.sample(0.513, 2.151));
      let tone = d.sample() < 0.18 ? 0x877f73 : 0xb1a998;
      face(new V(x, -0.021, u), X.scale(r - x - 0.005), Z.scale(d.sample(0.091, 0.145)), new M(tone, 0.0216));
      x = r;
    }
  }
  if (tower) {
    clockFace(new V(w * 0.5, -0.094, h - 2.334));
    for (let x of [1.397, w - 1.397]) {
      B(x - 0.116, -0.194, 1.236, x + 0.116, -0.071, h - 4.73, duplicate(michaelFrame));
      for (let j = 0; j < 8; j++) {
        B(x - 0.162, -0.231, 1.354 + j * 0.85, x + 0.162, -0.051, 1.394 + j * 0.85, duplicate(michaelCream));
      }
    }
    return;
  }
  let rows = h > 12 ? 3 : h > 8 ? 2 : 2;
  let step = h / rows;
  let count = Math.max(1, Math.trunc(Math.round(w / 2.646)));
  let pitch = w / count;
  for (let j = 0; j < rows; j++) {
    let low = 0.849 + j * step,
      top = (j + 1) * step - 0.421;
    if (low < z + 0.04 || low > top - 0.311) {
      continue;
    }
    if (door && j == 0) {
      continue;
    }
    if ((oid == 139202 || door) && j == rows - 1) {
      honeycomb(0.269, w - 0.538, low, top);
      continue;
    }
    for (let i = 0; i < count; i++) {
      let x = (i + 0.5) * pitch,
        r = Math.min(pitch * 0.361, 1.2);
      let l = x - r,
        q = x + r;
      let tint = d.pick([0x3e4746, 0x474646, 0x3b4143, 0x494845]);
      B(l, -0.109, low, q, -0.056, top, new M(tint, 0.38));
      for (let xx of [l, x, q]) {
        B(xx - 0.038, -0.249, low - 0.03, xx + 0.038, -0.099, top + 0.03, duplicate(michaelFrame));
      }
      for (let u of [low, top - 0.72, top]) {
        B(l - 0.042, -0.229, u - 0.04, q + 0.042, -0.087, u + 0.04, duplicate(michaelRail));
      }
      if (d.sample() < 0.4) {
        B(l + 0.039, -0.121, top - 0.365, q - 0.038, -0.106, top - 0.061, new M(0xb8ac92, 0.18));
      }
      B(l - 0.083, -0.315, low - 0.166, q + 0.083, -0.031, low - 0.027, duplicate(michaelCream));
    }
  }
  if (door) {
    let mid = w * 0.5;
    B(0.437, -0.115, 0.16, w - 0.437, -0.039, 3.669, new M(0x424448, 0.304));
    for (let j = -3; j <= 3; j++) {
      let x = mid + j * 1.174;
      B(x - 0.041, -0.249, 0.131, x + 0.041, -0.099, 3.661, duplicate(michaelFrame));
    }
    B(0.322, -0.257, 2.529, w - 0.322, -0.045, 2.635, duplicate(michaelFrame));
    B(0.206, -1.679, 3.249, w - 0.206, 0.013, 3.411, duplicate(michaelFrame));
    B(0.22, -1.693, 3.411, w - 0.22, 0.041, 3.572, duplicate(michaelCream));
    for (let s of [-1, 1]) {
      let x = mid + s * 3.638;
      B(x - 0.076, -1.532, 0.148, x + 0.076, -1.369, 3.271, duplicate(michaelFrame));
      let xx = mid + s * 0.162;
      pole(xx, -0.319, 0.916, 1.427, 0.021, duplicate(michaelBronze), 7);
      for (let h of [0.926, 1.417]) {
        rod(new V(xx, -0.318, h), new V(xx, -0.114, h), 0.018, duplicate(michaelBronze), 6);
      }
      B(x - 0.051, -1.132, 3.226, x + 0.032, -0.364, 3.25, new M(0xebdbac, 1.316));
    }
    B(mid - 2.238, -0.181, 3.661, mid + 2.238, -0.039, 4.149, duplicate(michaelFrame));
    label('Brennan Hall', new V(mid, -0.193, 3.897), X.clone(), 3.754, 0.339, 0.024, duplicate(michaelTrim));
    B(0.138, -2.073, 0.063, w - 0.138, -0.056, 0.171, new M(0xc1b8a6, 0.0221));
  }
}

export function replace(a, b, z, h, oid) {
  place(a.clone(), b.sub(a).unit(), () => {
    if (oid <= 139199) {
      michaelMasonry(a.clone(), b.clone(), z, h, oid);
    } else {
      brennan(a.clone(), b.clone(), z, h, oid);
    }
  });
}
