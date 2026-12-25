import { study } from './whitney-study.js';
import { tile, quad, PI, rod, face, B, pole } from '../core/geometry.js';
import { M, group } from '../../../engine/geometry/context.js';
import { Z } from '../../../simulation/campus/coordinates.js';
import { duplicate } from '../../../engine/geometry/math.js';
import { glazing, shopPane, upperPane } from './interiors.js';
import { Dice, place, Wall } from './design.js';
import { Course } from './bond.js';
import { lightWell, splashBlock } from './heritage-whitney.js';
import { Front } from './context-skin.js';

export const cornice = 8.912;

export const band = 4.987;

export const courtStone = 0xc7bcab;

export const casing = 0xccc9bf;

export function courtBrick() {
  return tile('wine', 3.1, 0x91d3db);
}

export function courtLintel(w, c, half, z, r) {
  let count = Math.max(9, Math.trunc(Math.round((2 * half + 0.213) / 0.086)) | 1);
  let a = half + 0.067,
    h = z + 0.244;
  let pt = (j, depth, top) => {
    let t = (j / count) * 2 - 1;
    return w.at(c + t * (a + (top ? 0.077 : 0)), top ? h : z, depth);
  };
  w.panel(c - a - 0.054, c + a + 0.054, z + 0.003, h - 0.009, 0.008, new M(0x94847b));
  for (let i = 0; i < count; i++) {
    let key = i == Math.trunc(count / 2);
    let l = i + 0.061,
      q = i + 0.939;
    let thickness = key ? 0.044 : r.sample(0.013, 0.026);
    let clay = key ? new M(courtStone, 0.079) : new M(r.tint(0x855347, 0.104), -0.721);
    let a = pt(l, thickness, false),
      b = pt(q, thickness, false),
      t = pt(q, thickness, true),
      u = pt(l, thickness, true);
    if (key) {
      a = a.sub(Z.scale(0.005));
      b = b.sub(Z.scale(0.005));
      u = u.add(Z.scale(0.011));
      t = t.add(Z.scale(0.011));
    }
    quad(b.clone(), a.clone(), u.clone(), t.clone(), duplicate(clay));
    quad(a.clone(), b.clone(), b.sub(w.n.scale(thickness)), a.sub(w.n.scale(thickness)), duplicate(clay));
    quad(u.clone(), a.clone(), a.sub(w.n.scale(thickness)), u.sub(w.n.scale(thickness)), duplicate(clay));
    quad(b.clone(), t.clone(), t.sub(w.n.scale(thickness)), b.sub(w.n.scale(thickness)), duplicate(clay));
  }
}

export function courtSash(w, c, radius, low, top, d, room, small, relief) {
  let a = c - radius,
    b = c + radius;
  let close = w.at(c, 0).x >= 522 && top < 8,
    basement = small && top < 2;
  let paint = new M(0xd5d3cc, -0.719),
    lead = new M(0x5d5c59, 0.254),
    oak = new M(0x837b70, -0.718);
  let transom = low + (top - low) * (basement ? 0.5 : small ? 0.685 : 0.569);
  let warm = room.sample() < 0.142;
  study(w,a,b,low,top,d,.654);
  w.panel(a, b, low, top, d - 0.654, warm ? new M(0xc69963, -1.214) : new M(0x1c1c20, 0.08));
  if (room.sample() < (basement ? 0.67 : 0.38)) {
    let h = room.sample(low + 0.068, top - 0.174);
    let tint = room.pick([0x635f5a, 0x988d7b, 0x676560, 0x7f766b, 0x6d6a65]);
    w.panel(a, b, h, top, d - 0.286, new M(tint));
    w.ledge(a, b, h, h + 0.022, d - 0.308, d - 0.256, new M(0x534b45));
    if (room.sample() < 0.53) {
      for (let z = top - 0.046; z > h; z -= 0.027) {
        w.panel(a, b, z, z + 0.005, d - 0.273, new M(0x554e48));
      }
      for (let q of [a + 0.133, b - 0.133]) {
        w.panel(q - 0.004, q + 0.004, h, top, d - 0.271, new M(0x8e857b));
      }
    }
  }
  for (let sign of [-1, 1]) {
    let x = c + sign * radius;
    let k = w.at(x, low, d),
      t = w.at(x, top, d);
    quad(k.clone(), t.clone(), t.sub(w.n.scale(0.654)), k.sub(w.n.scale(0.654)), tile('grit', 2.2, 0xab998b));
    w.ledge(x - 0.043, x + 0.043, low - 0.004, top + 0.055, d - 0.148, d + 0.023, paint);
    if (close) {
      let p = x - sign * 0.047;
      w.ledge(p - 0.013, p + 0.013, low + 0.009, top - 0.031, d - 0.133, d + 0.009, new M(0xc4beb6, -0.719));
      w.ledge(p - 0.016, p + 0.016, low + 0.009, top - 0.031, d - 0.142, d - 0.103, new M(0x484549));
      w.ledge(x - 0.025, x + 0.027, low + 0.016, top + 0.012, d + 0.021, d + 0.029, paint);
    }
  }
  w.ledge(a - 0.064, b + 0.064, low - 0.074, low + 0.008, d - 0.654, d + 0.117, new M(0xb3a99b, -0.719));
  w.ledge(a - 0.039, b + 0.039, top - 0.034, top + 0.061, d - 0.654, d + 0.024, paint);
  if (close) {
    w.ledge(a - 0.041, b + 0.041, low - 0.093, low - 0.056, d + 0.012, d + 0.096, new M(0x706a62));
    w.ledge(a + 0.034, b - 0.034, low + 0.004, low + 0.041, d - 0.166, d + 0.014, paint);
    w.ledge(a - 0.038, b + 0.038, top + 0.056, top + 0.086, d - 0.042, d + 0.037, duplicate(lead));
    let x = w.at(a - 0.059, low + 0.021, d - 0.027),
      y = w.at(b + 0.059, low + 0.021, d - 0.027);
    let slope = w.n.scale(0.142).sub(Z.scale(0.012));
    quad(y.clone(), x.clone(), x.add(slope), y.add(slope), new M(0xc1b7a9, -0.719));
  }
  for (let [z, h] of [
    [low, transom],
    [transom, top],
  ]) {
    let plane = d - (z > low ? 0.151 : 0.121);
    w.panel(a, b, z, h, plane, glazing(close && low < 5 ? shopPane : upperPane));
    let divided = !small || (basement && z > low);
    let rows = small ? 1 : 2;
    if (divided) {
      for (let j = 1; j < rows; j++) {
        let p = z + ((h - z) * j) / rows;
        if (close) {
          w.ledge(a + 0.044, b - 0.044, p - 0.011, p + 0.011, plane - 0.003, plane + 0.021, duplicate(oak));
        } else {
          w.panel(a, b, p - 0.009, p + 0.009, plane + 0.015, duplicate(lead));
        }
      }
      for (let side of [-1, 1]) {
        let p = c + side * radius * 0.334;
        if (close) {
          w.ledge(p - 0.011, p + 0.011, z, h, plane - 0.009, plane + 0.024, duplicate(oak));
        } else {
          w.panel(p - 0.008, p + 0.008, z, h, plane + 0.016, duplicate(lead));
        }
      }
    }
  }
  w.ledge(a + 0.024, b - 0.024, transom - 0.023, transom + 0.024, d - 0.177, d - 0.043, paint);
  if (close) {
    w.ledge(a + 0.026, b - 0.026, transom + 0.021, transom + 0.04, d - 0.171, d - 0.063, duplicate(lead));
    w.ledge(c - 0.054, c + 0.054, transom + 0.032, transom + 0.059, d - 0.213, d - 0.122, new M(0x6a594a));
  }
  if (relief) {
    courtLintel(w, c, radius, top + 0.071, room);
  }
}

export function octagon(w, c, z) {
  for (let i = 0; i < 8; i++) {
    let pt = (k, r, d) => {
      let a = ((k + 0.5) * PI) / 4;
      return w.at(c + Math.cos(a) * r, z + Math.sin(a) * r, d);
    };
    let u = pt(i, 0.431, 0.121),
      v = pt(i + 1, 0.431, 0.121);
    quad(u.clone(), v.clone(), pt(i + 1, 0.34, 0.121), pt(i, 0.34, 0.121), new M(courtStone));
    quad(u.clone(), v.clone(), v.sub(w.n.scale(0.126)), u.sub(w.n.scale(0.126)), new M(0x92897b));
    let m = w.at(c, z, 0.051);
    quad(pt(i, 0.357, 0.051), pt(i + 1, 0.357, 0.051), m.clone(), m.clone(), new M(0x334048, 0.32));
  }
  for (let a of [-0.112, 0.112]) {
    w.panel(c + a - 0.015, c + a + 0.015, z - 0.294, z + 0.294, 0.098, new M(casing));
    w.panel(c - 0.318, c + 0.318, z + a - 0.015, z + a + 0.015, 0.094, new M(casing));
  }
}

export function dormer(w, c, r) {
  let plane = -0.177,
    low = 9.273,
    top = 11.081,
    half = 0.714;
  let siding = new M(0x66605c, 0.194),
    paint = new M(casing, -0.719);
  for (let sign of [-1, 1]) {
    let x = c + sign * half;
    let a = w.at(x, low, plane),
      b = w.at(x, top, plane);
    quad(a.clone(), b.clone(), b.sub(w.n.scale(1.74)), a.sub(w.n.scale(1.74)), duplicate(siding));
    w.panel(Math.min(x, x - sign * 0.194), Math.max(x, x - sign * 0.194), low, top, plane, paint);
  }
  w.panel(c - 0.544, c + 0.544, low, low + 0.16, plane, paint);
  w.panel(c - 0.544, c + 0.544, top - 0.186, top, plane, paint);
  w.ledge(c - half - 0.051, c + half + 0.051, top, top + 0.087, -1.851, plane + 0.055, paint);
  w.ledge(c - half - 0.103, c + half + 0.103, top + 0.077, top + 0.146, -1.878, plane + 0.093, new M(0x515451, 0.287));
  courtSash(w, c, 0.526, low + 0.165, top - 0.186, plane, r, true, false);
}

export function courtBelt(w, a, b) {
  if (b - a < 0.022) {
    return;
  }
  let count = Math.max(1, Math.trunc(Math.round((b - a) / 1.439)));
  let d = new Dice((103711 * (a + 18)) >>> 0);
  w.ledge(a, b, band - 0.034, band + 0.237, -0.013, 0.028, new M(0x877d70, 0.134));
  for (let k = 0; k < count; k++) {
    let left = a + ((b - a) * k) / count,
      right = a + ((b - a) * (k + 1)) / count;
    w.ledge(
      left + 0.002,
      right - 0.003,
      band - 0.029,
      band + 0.233,
      0.027,
      d.sample(0.043, 0.052),
      new M(d.tint(0xd0c9bf, 0.031), -0.719),
    );
  }
}

// Between floors a short run of relief brickwork sits over a cornice.
// The three square limestone bosses have carved, recessed flower centres.
export function courtRosette(w, c, z, depth, r) {
  let stone = new M(0xb2a99b, -0.719);
  w.ledge(c - r, c + r, z - r, z + r, 0.063, depth, stone);
  w.ledge(c - 0.827 * r, c + 0.827 * r, z - 0.827 * r, z + 0.827 * r, depth - 0.009, depth + 0.014, new M(0x60584d));
  let root = w.at(c, z, depth + 0.025);
  for (let i = 0; i < 5; i++) {
    let t = (i * 2 * PI) / 5;
    let u = w.u
        .scale(Math.cos(t))
        .add(Z.scale(Math.sin(t)))
        .scale(r),
      v = w.u
        .scale(Math.sin(t))
        .sub(Z.scale(Math.cos(t)))
        .scale(r);
    let edge = root.add(u.scale(0.826)),
      p = root.add(u.scale(0.575)).add(v.scale(0.252)),
      q = root.add(u.scale(0.575)).sub(v.scale(0.252));
    let mid = root.add(u.scale(0.407)).add(w.n.scale(0.027));
    quad(p.clone(), edge.clone(), mid.clone(), root.clone(), stone);
    quad(q.clone(), edge.clone(), mid.clone(), root.clone(), stone);
  }
  rod(root.clone(), root.add(w.n.scale(0.041)), r * 0.259, new M(0xa79e91), 7, r * 0.183);
}

export function stoneHood(w, c) {
  let carved = new M(0x998e7f, -0.719),
    dark = new M(0x665948, -0.719);
  w.ledge(c - 0.878, c + 0.878, band - 0.167, band + 0.277, -0.029, 0.139, duplicate(carved));
  w.ledge(c - 0.936, c + 0.936, band - 0.171, band - 0.088, 0.021, 0.213, duplicate(dark));
  w.ledge(c - 1.014, c + 1.014, band - 0.084, band + 0.04, 0.091, 0.284, duplicate(carved));
  w.ledge(c - 0.997, c + 0.997, band + 0.041, band + 0.086, 0.013, 0.313, new M(0x594d41, 0.29));
  w.ledge(c - 0.817, c + 0.817, band + 0.079, band + 0.647, 0.021, 0.143, new M(0xa59585, -0.721));
  for (let i = 0; i < 7; i++) {
    for (let j = 0; j < 7; j++) {
      let a = c - 0.817 + i * 0.233,
        z = band + 0.079 + j * 0.081;
      w.ledge(a + 0.005, a + 0.229, z + 0.004, z + 0.076, 0.129, 0.154, new M(0x664235, -0.721));
    }
  }
  for (let j = 0; j < 31; j++) {
    let a = c - 0.884 + j * 0.057;
    w.ledge(a, a + 0.028, band - 0.12, band - 0.062, 0.16, 0.237, new M(0xa49177, -0.719));
  }
  for (let side of [-1, 1]) {
    let x = c + side * 0.736;
    w.ledge(x - 0.052, x + 0.052, band - 2.928, band + 0.729, -0.018, 0.053, new M(0x9b857b));
    let d = new Dice(((x + 11) * 8891) >>> 0);
    for (let i = 0; i < 50; i++) {
      let h = band - 2.927 + 0.073 * i;
      w.ledge(
        x - 0.051,
        x + 0.051,
        h,
        h + 0.067,
        0.044,
        d.sample(0.058, 0.063),
        new M(d.tint(0x6a433e, 0.089), -0.721),
      );
    }
    w.ledge(x - 0.081, x + 0.081, band - 0.531, band - 0.162, -0.007, 0.146, duplicate(carved));
    w.ledge(x - 0.127, x + 0.127, band - 0.311, band - 0.19, 0.034, 0.206, duplicate(dark));
    for (let h of [-0.576, -0.444, -0.318]) {
      w.ledge(x - 0.071, x + 0.071, band + h, band + h + 0.061, 0.056, 0.184, duplicate(carved));
    }
    w.ledge(x - 0.073, x + 0.073, band - 2.966, band - 2.844, 0.021, 0.113, duplicate(carved));
  }
  for (let side of [-0.692, 0, 0.692]) {
    courtRosette(w, c + side, band + 0.227, 0.181, 0.128);
  }
  for (let k = 0; k < 18; k++) {
    let x = c - 0.694 + (k * 1.388) / 17;
    let z = band + 0.576 - 0.064 * Math.abs(Math.sin((PI * k) / 8.5));
    courtRosette(w, x, z, 0.174, 0.051);
  }
}

export function frieze(w, detailed) {
  let W = w.width;
  let stonePaint = new M(0xa89684, -0.719);
  w.ledge(-0.036, W + 0.036, cornice - 0.313, cornice - 0.25, -0.061, 0.096, new M(0x80756d));
  if (detailed) {
    for (let x = 0.148; x < W - 0.141; x += 0.283) {
      w.ledge(x - 0.063, x + 0.068, cornice - 0.244, cornice - 0.073, -0.029, 0.237, duplicate(stonePaint));
    }
  }
  w.ledge(-0.26, W + 0.26, cornice - 0.079, cornice + 0.051, -0.143, 0.323, new M(0xb1a290));
  w.ledge(-0.305, W + 0.305, cornice + 0.046, cornice + 0.125, -0.278, 0.341, new M(0x4c4a48, 0.341));
}

export function flight(w, count, r, gable = false, court = false, entry = -1, bay = false) {
  let pitch = w.width / count;
  for (let i = 0; i < count; i++) {
    let a = pitch * i,
      b = a + pitch,
      c = (a + b) * 0.5;
    let fancy = !gable && (i == 1 || i == count - 2);
    let x = 0.559;
    let window = (low, high, little) => {
      courtSash(w, c, x, low, high, 0, r, little, true);
    };
    let base = (left, right, z, h) => {
      let p = w.at(c, 0);
      let near = p.x > 528 && w.n.x > 0.991;
      if (near) {
        new Course(w.o.clone(), w.u.scale(-1), false).lay(-right, -left, z, h);
      } else {
        if (p.x > 515 && Math.abs(w.n.y) > 0.991) {
          w.panel(left, right, z, h, 0, tile('wine', 3.1, 0xb4dbe1));
        } else {
          w.panel(left, right, z, h, 0, courtBrick());
        }
      }
    };
    base(a, c - x, 0.021, cornice);
    base(c + x, b, 0.021, cornice);
    if (i == entry || (bay && i < 2)) {
      base(c - x, c + x, 0.021, 5.727);
    } else {
      base(c - x, c + x, 0.021, 0.389);
      window(0.389, 1.467, true);
      lightWell(w, c);
      base(c - x, c + x, 1.467, 2.314);
      if (court && i == count - 2) {
        base(c - x, c + x, 2.314, 4.462);
        octagon(w, c, 3.204);
      } else {
        window(2.314, 4.462, false);
      }
      base(c - x, c + x, 4.462, 5.727);
    }
    window(5.727, 7.726, false);
    base(c - x, c + x, 7.726, cornice);
    if (fancy && w.o.x > 520) {
      courtBelt(w, a, c - 0.818);
      stoneHood(w, c);
      courtBelt(w, c + 0.818, b);
    } else {
      courtBelt(w, a, b);
    }
    if (!gable && w.o.x > 520) {
      dormer(w, c, r);
    }
  }
  frieze(w, !gable);
  if (gable) {
    let W = w.width;
    quad(w.at(0, cornice), w.at(1.873, 12.351), w.at(W - 1.873, 12.351), w.at(W, cornice), courtBrick());
    w.wedge(1.873, W - 1.873, 12.351, 13.692, 0, courtBrick());
    let x = w.width * 0.5;
    for (let s of [-1, 1]) {
      let a = x + 2.179 * s;
      w.panel(a - 0.65, a + 0.65, 9.54, 11.628, 0.091, new M(casing));
      w.panel(a - 0.586, a + 0.586, 9.61, 11.56, 0.105, new M(0x364251, 0.42));
      w.panel(a - 0.603, a + 0.603, 10.51, 10.589, 0.117, new M(casing));
      let knee = s < 0 ? 1.873 : W - 1.873;
      w.line(s < 0 ? -0.18 : W + 0.18, cornice, knee, 12.371, 0.07, s * 0.181, new M(0x79746d, 0.114));
      w.line(knee, 12.371, x, 13.72, 0.07, s * 0.181, new M(0x79746d, 0.114));
    }
  }
}

export function gableRoof(w, r) {
  let W = w.width;
  for (let side of [-1, 1]) {
    let at = (x, z, d) => {
      return w.at(x, z, side < 0 ? d : -13.64 - d);
    };
    let a = at(-0.144, cornice + 0.103, 0.308),
      b = at(W + 0.144, cornice + 0.103, 0.308);
    let c = at(-0.144, 12.355, -1.873),
      e = at(W + 0.144, 12.355, -1.873);
    let p = w.at(-0.144, 13.692, -6.82),
      q = w.at(W + 0.144, 13.692, -6.82);
    let slate = new M(0x484853, 0.142);
    quad(a.clone(), b.clone(), e.clone(), c.clone(), duplicate(slate));
    quad(c.clone(), e.clone(), q.clone(), p.clone(), duplicate(slate));
    for (let j = 0; j < 17; j++) {
      let x = a.add(c.sub(a).scale((j + 0.481) / 17)),
        y = b.add(e.sub(b).scale((j + 0.481) / 17));
      let v = w.n.scale(side < 0 ? 0.017 : -0.017).add(Z.scale(0.016));
      face(x.add(v), y.sub(x), c.sub(a).scale(0.0055), new M(r.tint(0x37373b, 0.056)));
    }
  }
  for (let x of [W * 0.177, W * 0.746]) {
    let p = w.at(x, 0, -5.41);
    B(p.x - 0.476, p.y - 0.793, 11.82, p.x + 0.476, p.y + 0.793, 14.422, courtBrick());
    B(p.x - 0.518, p.y - 0.835, 14.056, p.x + 0.518, p.y + 0.835, 14.266, courtBrick());
    B(p.x - 0.561, p.y - 0.879, 14.251, p.x + 0.561, p.y + 0.879, 14.532, new M(0x93887c));
    for (let y of [p.y - 0.381, p.y + 0.381]) {
      pole(p.x, y, 14.53, 14.843, 0.211, new M(0x874738), 7);
    }
  }
}

export function rainPipe(w, x) {
  let copper = new M(0x4e453f, 0.314);
  rod(w.at(x, 0.274, 0.128), w.at(x, cornice - 0.349, 0.128), 0.061, duplicate(copper), 9);
  rod(w.at(x, cornice - 0.349, 0.128), w.at(x, cornice, 0.312), 0.063, duplicate(copper), 9);
  splashBlock(w, x, duplicate(copper));
  for (let z = 0.493; z < cornice - 0.41; z += 1.953) {
    w.ledge(x - 0.087, x + 0.087, z, z + 0.043, 0.007, 0.111, duplicate(copper));
    rod(w.at(x, z, 0.128), w.at(x, z + 0.047, 0.128), 0.072, new M(0x61504a, 0.237), 8);
  }
}

export function courtDoor(wall, x, r) {
  let root = wall.at(x, 0, 0.197);
  place(root.clone(), wall.u.scale(-1), () => {
    let f = new Wall(0, 1);
    let trim = new M(0xcac3b4, -0.719),
      oak = new M(0x47352d, -0.718);
    f.part(-1.067, 1.067, -0.093, 0.22, 0.465, 3.518, tile('grit', 2.2, 0xb8a893));
    f.part(-0.883, 0.883, -0.127, 0.038, 0.483, 3.387, new M(0x211f20));
    f.frame(-0.867, 0.867, -0.178, -0.067, 0.483, 3.315, 0.067, trim);
    for (let side of [-1, 1]) {
      let a = side * 0.395;
      f.part(a - 0.383, a + 0.382, -0.151, -0.091, 0.529, 2.714, duplicate(oak));
      f.part(a - 0.304, a + 0.304, -0.168, -0.105, 0.656, 1.184, new M(0x5f4336));
      f.panel(a - 0.291, a + 0.291, -0.182, 1.334, 2.559, glazing(upperPane));
      f.part(a - 0.021, a + 0.021, -0.199, -0.17, 1.304, 2.582, duplicate(oak));
      f.part(a - 0.319, a + 0.319, -0.202, -0.16, 1.841, 1.891, duplicate(oak));
      f.part(side * 0.121 - 0.044, side * 0.121 + 0.044, -0.218, -0.161, 1.327, 1.647, new M(0x9a7952, 0.454));
    }
    f.glass(-0.81, 0.81, -0.148, 2.76, 3.265, 4, 0.052, casing, true);
    f.part(-1.218, 1.218, -0.317, 0.223, 3.489, 3.638, new M(courtStone));
    f.part(-1.319, 1.319, -0.409, 0.285, 3.624, 3.744, new M(0x695e58, 0.186));
    f.part(-0.184, 0.184, -0.368, -0.113, 3.349, 3.511, new M(0xffefd1, 1.695));
    for (let j = 0; j < 3; j++) {
      f.part(-1.163, 1.163, -0.29 - j * 0.293, 0.213, 0.123, 0.531 - j * 0.127, new M(0xb3aa9e));
    }
    for (let side of [-1, 1]) {
      let a = side * 1.128;
      f.line(a, -0.159, 0.481, a, -0.159, 1.348, 0.029, new M(0x2e2927), 7);
      f.line(a, -0.821, 0.249, a, -0.821, 1.092, 0.029, new M(0x2e2927), 7);
      f.line(a, -0.082, 1.381, a, -0.904, 1.064, 0.029, new M(0x2e2927), 7);
    }
  });
  courtLintel(wall, x, 1.211, 3.771, r);
}

export function cantedBay(wall, c, r) {
  let seg = (a, d, b, f, count) => {
    let u = new Front(wall.at(c + a, 0, d), wall.at(c + b, 0, f));
    let pitch = u.width / count;
    new Course(u.o.clone(), u.u.scale(-1), false).lay(-u.width, 0, 0.081, 1.16);
    u.ledge(0, u.width, 1.098, 1.271, -0.093, 0.103, new M(casing));
    u.ledge(0, u.width, 3.911, 4.243, -0.082, 0.079, new M(casing));
    for (let j = 0; j < count; j++) {
      let x = pitch * (j + 0.5);
      courtSash(u, x, pitch * 0.399, 1.279, 3.92, 0, r, false, false);
      u.ledge(pitch * j - 0.093, pitch * j + 0.093, 1.224, 4.094, -0.137, 0.039, new M(casing));
    }
    u.ledge(u.width - 0.09, u.width + 0.071, 1.224, 4.094, -0.137, 0.039, new M(casing));
    u.ledge(-0.021, u.width + 0.018, 4.219, 4.331, -0.05, 0.211, new M(0xbcab94));
    let p = u.at(0, 4.317, 0.232),
      q = u.at(u.width, 4.317, 0.232);
    quad(p.clone(), q.clone(), wall.at(c + b * 0.72, 4.943), wall.at(c + a * 0.72, 4.943), new M(0x464845, 0.267));
  };
  seg(-2.117, 0.01, -1.201, 1.031, 1);
  seg(-1.201, 1.031, 1.201, 1.031, 2);
  seg(1.201, 1.031, 2.117, 0.01, 1);
}

export function courtWings(p) {
  group('Whitney Hall / east quadrangle');
  let v = p.p;
  let north = new Front(v[14].clone(), v[15].clone()),
    south = new Front(v[22].clone(), v[23].clone()),
    returnN = new Front(v[15].clone(), v[16].clone()),
    returnS = new Front(v[21].clone(), v[22].clone());
  let rng = new Dice(4392213);
  flight(north, 8, rng);
  flight(south, 9, rng, false, false, -1, true);
  flight(returnN, 4, rng, true, true, 3);
  flight(returnS, 4, rng, true, false, 2);
  flight(new Front(v[13].clone(), v[14].clone()), 4, rng, true);
  flight(new Front(v[23].clone(), v[1].clone()), 4, rng, true);
  gableRoof(north, rng);
  gableRoof(south, rng);
  cantedBay(south, 3.537, rng);
  for (let wall of [north, south]) {
    let n = wall.o.y > 183 ? 8 : 9;
    let pitch = wall.width / n;
    rainPipe(wall, pitch * 2.064);
    rainPipe(wall, pitch * (n - 2.086));
    for (let offset of [3.119, n - 0.911]) {
      let x = offset * pitch;
      wall.ledge(x - 0.146, x + 0.146, 3.953, 4.146, -0.041, 0.224, new M(0x3c3836, 0.278));
      wall.ledge(x - 0.108, x + 0.108, 3.907, 3.956, 0.066, 0.216, new M(0xffe9c6, 1.309));
      wall.ledge(x - 0.154, x + 0.154, 4.116, 4.166, 0.031, 0.239, new M(0x2f2d2b, 0.324));
    }
  }
  courtDoor(returnN, returnN.width * 0.875, rng);
  courtDoor(returnS, returnS.width * 0.625, rng);
  for (let i = 17; i < 20; i++) {
    let back = new Front(v[i].clone(), v[i + 1].clone());
    flight(back, i == 18 ? 13 : 8, rng, false, false, i == 18 ? 6 : -1);
    if (i == 18) {
      courtDoor(back, back.width * 0.5, rng);
    }
    let a = back.at(0, cornice + 0.068, 0.31),
      b = back.at(back.width, cornice + 0.068, 0.31);
    // The quad cornice is 1.68 m lower than the outer hipped roof.
    // Join the two eaves at the courtyard face, not behind the roofline.
    // The previous deep slope exposed sky under the upper slate roof.
    const rise = Z.scale(1.706).sub(back.n.scale(.364));
    const edge = new M(0x555451,.289);
    // Front.n is Z cross edge, so wind the slate towards the quad.
    quad(b, a, a.add(rise), b.add(rise), new M(0x47484c, 0.158));
    back.ledge(-.101, back.width+.101, 10.583, 10.704, -.161, .186, edge);
    for(let x=.228; x<back.width-.125; x+=.492) {
      const p=back.at(x,cornice+.094,.322);
      rod(p,p.add(rise),.012,edge,5);
    }
  }
}
