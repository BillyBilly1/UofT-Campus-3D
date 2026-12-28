import { sedum } from './robarts/sedum.js';
import { inscription } from '../../chinatown/buildings/dundas-inscriptions.js';
import { faceBrick } from '../../../engine/materials/masonry.js';
import { headers,openPot } from './flues.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { Y, X, Z } from '../../../simulation/campus/coordinates.js';
import {
  heritageLimestone,
  heritageBrick,
  lightStone,
  upright,
  heritageIronwork,
  heritageSlate,
  heritagePitch,
  tin,
  brasswork,
  heritageTuft,
} from './heritage.js';
import { quad, B, face, PI, rod, pole } from '../core/geometry.js';
import { M, block, group } from '../../../engine/geometry/context.js';
import { glazing, upperPane, shopPane } from './interiors.js';
import { place, label, Dice } from './design.js';

// Gothic masonry in local coordinates. Positive depth is always into the room.
// The wall is cut at the true pointed head, and each voussoir has a soffit,
// a weathered outer edge and a separate vertical return towards the sash.
export const cx = 145.49;

export class Arch {
  constructor(x = 0, y = 0, z = 0, r = 0, rise = 0) {
    this.x = x;
    this.y = y;
    this.z = z;
    this.r = r;
    this.rise = rise;
  }
  pt(side, t, extra = 0, d = 0) {
    let a = 1.236;
    let lateral = (Math.cos(a * t) - Math.cos(a)) / (1 - Math.cos(a)),
      h = Math.sin(a * t) / Math.sin(a);
    return new V(this.x + side * (this.r + extra) * lateral, this.y + d, this.z + (this.rise + extra) * h);
  }
  surround(band, depth, paint, count = 7) {
    for (let s of [-1, 1]) {
      const surface=s>0?(a,b,c,d,m)=>quad(d,c,b,a,m):quad;
      for (let i = 0; i < count; i++) {
        let t = i / count,
          b = (i + 1) / count;
        let a = this.pt(s, t),
          e = this.pt(s, b),
          c = this.pt(s, b, band),
          d = this.pt(s, t, band);
        let l = Y.scale(depth);
        let stone = duplicate(i % 4 == 2 ? heritageLimestone : paint);
        surface(a.clone(), e.clone(), e.sub(l), a.sub(l), stone);
        surface(d.sub(l), c.sub(l), c.clone(), d.clone(), stone);
        surface(a.sub(l), e.sub(l), c.sub(l), d.sub(l), stone);
        if (i) {
          surface(
            a.sub(l).sub(Y.scale(0.002)),
            d.sub(l).sub(Y.scale(0.002)),
            this.pt(s, t + 0.009, band)
              .sub(l)
              .sub(Y.scale(0.002)),
            this.pt(s, t + 0.009)
              .sub(l)
              .sub(Y.scale(0.002)),
            new M(0x80705f),
          );
        }
      }
    }
  }
  fill(mat) {
    for (let s of [-1, 1]) {
      for (let i = 0; i < 7; i++) {
        let a = this.pt(s, i / 7),
          b = this.pt(s, (i + 1) / 7),
          mid = new V(this.x, this.y, this.z);
        if(s<0)quad(mid,b,a,a,mat);
        else quad(mid,a,b,b,mat);
      }
    }
  }
}

export function heritageSash(x, y, w, base, top, louver = false) {
  let r = w * 0.5;
  let rise = louver ? 1.91 * r : 1.239 * r;
  let shoulder = top - rise;
  let arch = new Arch(x, y, shoulder, r, rise);
  let wood = new M(0x312c28, 0.28),
    shadow = new M(0x524d48, 0.139);
  let reveal = 0.263;
  for (let s of [-1, 1]) {
    for (let i = 0; i < 7; i++) {
      let p = arch.pt(s, i / 7),
        q = arch.pt(s, (i + 1) / 7);
      if(s>0)[p,q]=[q,p];
      quad(p,q,new V(q.x,y,top),new V(p.x,y,top),heritageBrick);
      quad(p,p.add(Y.scale(reveal)),q.add(Y.scale(reveal)),q,heritageLimestone);
    }
    let a = x + s * r;
    B(a, y - 0.038, base, a + s * 0.086, y + 0.31, shoulder, duplicate(heritageLimestone));
    B(a, y + 0.169, base, a - s * 0.069, y + 0.324, shoulder, duplicate(wood));
  }
  arch.surround(0.109, 0.091, duplicate(lightStone));
  let cap = arch;
  cap.y += reveal;
  cap.r -= 0.055;
  cap.rise -= 0.071;
  cap.fill(louver ? new M(0x333236) : glazing(upperPane));
  cap.surround(0.067, 0.086, duplicate(wood), 7);
  if (!louver) {
    face(new V(x - r, y + reveal, base), X.scale(w), Z.scale(shoulder - base), glazing(upperPane));
    let shade = Math.sin(x * 62 + base * 44) < -0.416 ? new M(0x937658,0.37959) : duplicate(shadow);
    B(x - r - 0.031, y + 1.26, base - 0.031, x + r + 0.034, y + 1.36, top + 0.12, duplicate(shade));
    for (let s of [-1, 1]) {
      let p = x + r * s;
      face(new V(p, y + (s>0 ? 1.275 : 0.26), base), Y.scale(-s*1.015), Z.scale(top-base),shadow);
    }
    // Worked architrave and glazing beads in front of the glass.
    for(const s of [-1,1]){
      const a=x+s*(r-0.074);
      B(a-0.014,y+0.132,base,a+0.015,y+0.209,shoulder,brasswork);
      for(const h of [base+0.057,shoulder-0.108])
        B(a-0.051,y+0.113,h,a+0.051,y+0.189,h+0.063,wood);
      if(w>0.96)rod(new V(a,y+0.221,shoulder-0.051),new V(x,y+0.221,shoulder+rise*0.691),0.015,wood,4);
    }
    B(x-r-0.143,y-0.207,base-0.127,x+r+0.143,y-0.096,base-0.099,new M(0x696158,0.0212));
    B(x - r, y + 0.224, top, x + r, y + 1.29, top + 0.096, duplicate(heritageLimestone));
    B(x - r, y + 0.177, base, x + r, y + 1.27, base + 0.063, duplicate(heritageLimestone));
    let split = base + (shoulder - base) * 0.46;
    B(x - r, y + 0.164, split, x + r, y + 0.288, split + 0.057, duplicate(wood));
    B(x - r, y + 0.166, shoulder - 0.031, x + r, y + 0.298, shoulder + 0.041, duplicate(wood));
    if (w > 1.031) {
      B(x - 0.018, y + 0.193, base, x + 0.018, y + 0.269, top - 0.062, duplicate(wood));
    }
    if (Math.sin(x * 26 + base * 17) > 0.08) {
      B(x - r + 0.069, y + 0.431, split + 0.106, x + r - 0.068, y + 0.481, shoulder - 0.021, new M(0x877a64, 0.12));
    }
    if (base < 10) {
      B(x - r - 0.032, y + 0.571, base + 0.021, x + r + 0.016, y + 1.222, base + 0.111, new M(0x946344));
      B(x - 0.193, y + 0.752, base + 0.117, x + 0.196, y + 1.071, base + 0.197, new M(0x93744a));
    }
  } else {
    B(x - r, y + 0.543, base, x + r, y + 0.683, shoulder + 0.018, new M(0x211f1f));
    let blades = Math.max(5, Math.trunc((shoulder - base) / 0.323));
    for (let i = 0; i < blades; i++) {
      let h = base + ((shoulder - base) * (i + 0.33)) / blades;
      face(new V(x - r + 0.031, y + 0.087, h), X.scale(w - 0.062), Y.scale(0.256).add(Z.scale(0.117)), new M(0x554d45));
      B(x - r + 0.031, y + 0.066, h - 0.046, x + r - 0.031, y + 0.117, h + 0.028, new M(0x413b36));
    }
  }
  B(x - r - 0.143, y - 0.196, base - 0.116, x + r + 0.143, y + 0.065, base, duplicate(lightStone));
  B(x - r - 0.103, y - 0.104, base - 0.193, x + r + 0.103, y + 0.038, base - 0.112, duplicate(heritageLimestone));
}

// A module fills one bay of a masonry elevation, including its solid piers.
// Paired sashes remain separated by masonry, not a drawn centre bar.
export function heritageBay(x, y, width, bottom, head, sill, tip, clear, count, eyebrow = false, louver = false) {
  let r = width * 0.5,
    post = 0.193,
    half = (clear * count + post * (count - 1)) * 0.5;
  B(x - r, y, bottom, x + r, y + 1.439, sill, duplicate(heritageBrick));
  B(x - r, y, tip, x + r, y + 1.439, head, duplicate(heritageBrick));
  for (let side of [-1, 1]) {
    B(x + side * half, y, sill, x + side * r, y + 1.438, tip, duplicate(heritageBrick));
  }
  for (let k = 0; k < count; k++) {
    let p = x - half + (post + clear) * k;
    if (k > 0) {
      B(p - post, y, sill, p, y + 1.43, tip, duplicate(heritageLimestone));
    }
    heritageSash(p + 0.5 * clear, y, clear, sill, tip, louver);
  }
  if (eyebrow) {
    let spring = tip - 0.826 * half;
    let hood = new Arch(x, y - 0.045, spring, half + 0.169, half * 0.872 + 0.191);
    hood.surround(0.139, 0.142, duplicate(lightStone));
    for (let side of [-1, 1]) {
      let p = x + side * (half + 0.234);
      B(p - 0.077, y - 0.172, sill, p + 0.077, y + 0.01, spring, duplicate(heritageLimestone));
      B(p - 0.127, y - 0.221, spring - 0.038, p + 0.127, y + 0.037, spring + 0.104, duplicate(lightStone));
    }
    B(x - half - 0.347, y - 0.247, sill - 0.147, x + half + 0.347, y + 0.014, sill - 0.046, duplicate(lightStone));
  }
}

export function dial(x, y, z, r, open = false) {
  for (let i = 0; i < 20; i++) {
    let a = (PI * i) / 10,
      b = a + PI / 10;
    let q = (t, k, depth) => {
      return new V(x + r * k * Math.cos(t), y - depth, z + r * k * Math.sin(t));
    };
    quad(
      q(a, 1, 0.153),
      q(b, 1, 0.153),
      q(b, 0.807, 0.153),
      q(a, 0.807, 0.153),
      duplicate(i % 4 ? heritageLimestone : lightStone),
    );
    quad(q(a, 0.807, 0.153), q(b, 0.807, 0.153), q(b, 0.807, 0.009), q(a, 0.807, 0.009), new M(0x534a41));
    quad(q(a, 1, -0.023), q(b, 1, -0.023), q(b, 1, 0.153), q(a, 1, 0.153), duplicate(heritageBrick));
    if (!open && i % 5 == 1) {
      let p = q(a, 0.384, 0.13),
        o = new V(x, y - 0.13, z);
      upright(o.clone(), p.clone(), r * 0.241, 0.099, duplicate(heritageLimestone));
    }
  }
  rod(new V(x, y - 0.003, z), new V(x, y - 0.038, z), r * 0.826, open ? new M(0x292c30, 0.41) : new M(0x615447), 20);
  if (open) {
    rod(new V(x, y - 0.036, z), new V(x, y - 0.057, z), r * 0.534, new M(0x56616e, 0.597), 20);
    for (let i = 0; i < 20; i++) {
      let a = PI * i * 0.1,
        b = PI * (i + 1) * 0.1;
      let u = new V(Math.cos(a), 0, Math.sin(a)),
        v = new V(Math.cos(b), 0, Math.sin(b)),
        p = new V(x, y - 0.093, z);
      rod(p.add(u.scale(r * 0.56)), p.add(v.scale(r * 0.56)), 0.027, duplicate(heritageIronwork), 5);
      rod(p.add(u.scale(r * 0.769)), p.add(v.scale(r * 0.769)), 0.034, duplicate(heritageIronwork), 5);
      if (i % 2 == 0) {
        rod(p.add(u.scale(r * 0.561)), p.add(u.scale(r * 0.799)), 0.022, duplicate(heritageIronwork), 5);
      }
    }
  }
}

// Hip roofs use square courses and raised metal corner seams, including the
// vented lantern under the tall central spire.
export function hip(x, y, z, a, b, h, seam = true) {
  for (let side of [-1, 1]) {
    for (let u of [X.clone(), Y.clone()]) {
      let t = Z.cross(u),
        p = new V(x, y, z),
        q = p.add(Z.scale(h));
      let e = p.add(u.scale(a * side)),
        f = q.add(u.scale(b * side));
      heritagePitch(e.sub(t.scale(a)), e.add(t.scale(a)), f.add(t.scale(b)), f.sub(t.scale(b)));
      rod(e.add(t.scale(a)), f.add(t.scale(b)), 0.041, duplicate(tin), 5);
      if (seam) {
        for (let i = -2; i <= 2; i++) {
          let v = i * 0.324;
          rod(e.add(t.scale(a * v)), f.add(t.scale(b * v)), 0.022, duplicate(tin), 4);
        }
      }
    }
  }
}

export function pinnacle(x, y, edge, length) {
  B(x - 0.181, y - 0.179, edge - 0.198, x + 0.181, y + 0.179, edge + length * 0.423, duplicate(lightStone));
  B(
    x - 0.235,
    y - 0.227,
    edge + length * 0.36,
    x + 0.23,
    y + 0.22,
    edge + length * 0.429,
    duplicate(heritageLimestone),
  );
  hip(x, y, edge + length * 0.425, 0.265, 0.034, length * 0.575, false);
  pole(x, y, edge + length - 0.067, edge + length + 0.19, 0.024, duplicate(tin), 6);
}

export function gable(m, y, z, r, h, back) {
  let a = new V(m - r, y, z),
    b = new V(m + r, y, z),
    c = new V(m, y, z + h);
  quad(a.clone(), b.clone(), c.clone(), c.clone(), duplicate(heritageBrick));
  const t=Y.scale(back);
  quad(b.add(t),a.add(t),c.add(t),c.add(t),heritageBrick);
  for (let p of [a.clone(), b.clone()]) {
    heritagePitch(p,c,c.add(Y.scale(back)),p.add(Y.scale(back)));
    upright(p.sub(Y.scale(0.068)), c.sub(Y.scale(0.068)), 0.157, 0.249, duplicate(lightStone));
    upright(
      p.sub(Y.scale(0.022)).add(Z.scale(0.12)),
      c.sub(Y.scale(0.022)).add(Z.scale(0.12)),
      0.074,
      0.27,
      duplicate(tin),
    );
    B(p.x - 0.193, y - 0.249, z - 0.17, p.x + 0.194, y + 0.246, z + 0.142, duplicate(heritageLimestone));
  }
  rod(c.clone(), c.add(Y.scale(back)), 0.085, duplicate(tin), 6);
}

export function heritageDrain(x, y, z) {
  let zinc = new M(0x757776, 0.39);
  pole(x, y, 0.348, z - 0.309, 0.058, duplicate(zinc), 9);
  rod(new V(x, y, 0.354), new V(x, y - 0.211, 0.17), 0.059, duplicate(zinc), 9);
  rod(new V(x, y, z - 0.323), new V(x, y - 0.249, z), 0.063, duplicate(zinc), 9);
  for (let h = 0.836; h < z - 0.428; h += 2.3) {
    B(x - 0.069, y - 0.081, h, x + 0.069, y + 0.282, h + 0.046, duplicate(zinc));
    pole(x, y, h - 0.085, h + 0.06, 0.069, duplicate(zinc), 9);
  }
}

export function pier(x, y, w, z) {
  B(x - w, y - 0.089, 0.021, x + w, y + 0.49, z, duplicate(heritageLimestone));
  for (let i = 0; i < 4; i++) {
    let r = w + 0.216 - i * 0.044,
      a = (z - 0.111) * i * 0.25,
      b = (z - 0.111) * (i + 1) * 0.25;
    let d = 0.384 - i * 0.059;
    B(x - r, y - d, a, x + r, y + 0.288, b, duplicate(heritageBrick));
    B(x - r - 0.043, y - d - 0.057, b - 0.053, x + r + 0.043, y + 0.309, b + 0.078, duplicate(lightStone));
    for (let j = 1; j < 5; j++) {
      let h = a + (b - a) * j * 0.2;
      B(
        x - r - 0.012,
        y - d - 0.022,
        h,
        x + r + 0.012,
        y - d + 0.044,
        h + 0.131,
        duplicate(j % 2 ? heritageLimestone : lightStone),
      );
    }
  }
  B(x - w - 0.227, y - 0.478, 0.029, x + w + 0.227, y + 0.381, 0.784, duplicate(heritageLimestone));
}

export function heritageVestibule() {
  let y = -224.145;
  let oak = new M(0x392e28, 0.0218),
    rim = new M(0x604b3a, 0.0218),
    bronze = new M(0xa68654, 0.5);
  for (let s of [-1, 1]) {
    B(cx + 1.203 * s, y - 0.867, 0.104, cx + 2.13 * s, y + 0.148, 5.176, duplicate(heritageLimestone));
    B(cx + 1.192 * s, y - 0.923, 0.594, cx + 1.309 * s, y + 1.467, 3.437, duplicate(rim));
  }
  B(cx - 1.312, y - 0.981, 0.546, cx + 1.312, y + 1.459, 0.596, duplicate(heritageLimestone));
  B(cx - 1.291, y + 0.981, 0.596, cx + 1.296, y + 1.431, 4.262, new M(0xaa885e, -1.42));
  B(cx - 1.291, y - 0.218, 4.261, cx + 1.291, y + 0.986, 4.36, duplicate(heritageLimestone));
  B(cx - 0.876, y - 0.032, 4.195, cx + 0.878, y + 0.444, 4.267, new M(0xffe8bd, 1.79));
  for (let t of [-1, 1]) {
    let u = cx + t * 0.601;
    B(u - 0.607, y + 0.891, 0.592, u + 0.582, y + 1.037, 3.306, duplicate(oak));
    B(u - 0.501, y + 0.872, 1.18, u + 0.487, y + 0.941, 2.981, new M(0xb69464, -1.327));
    B(u - 0.024, y + 0.847, 1.183, u + 0.026, y + 0.889, 2.986, duplicate(rim));
    B(u - 0.498, y + 0.856, 2.675, u + 0.492, y + 0.889, 2.724, duplicate(rim));
  }
  gable(cx, y - 0.927, 5.16, 2.175, 1.874, 1.052);
  for (let side of [-1, 1]) {
    B(cx + side * 1.215, y - 1.121, 0.154, cx + side * 2.067, y - 0.595, 3.52, duplicate(lightStone));
    for (let i = 0; i < 3; i++) {
      let x = cx + side * (1.293 + i * 0.177),
        d = y - 1.183 + i * 0.061;
      pole(x, d, 0.603, 3.513, 0.112, duplicate(lightStone), 10);
      for (let h of [0.708, 0.841, 3.368, 3.526]) {
        pole(x, d, h, h + 0.092, 0.156, duplicate(h < 1 ? heritageLimestone : lightStone), 10);
      }
    }
  }
  let head = new Arch(cx, y - 0.959, 3.499, 1.202, 1.668);
  for (let s of [-1, 1]) {
    for (let i = 0; i < 8; i++) {
      let a = head.pt(s, i / 8),
        b = head.pt(s, (i + 1) / 8);
      let cap = new V(0, 0, 5.172);
      quad(a.clone(), b.clone(), new V(b.x, b.y, cap.z), new V(a.x, a.y, cap.z), duplicate(heritageBrick));
      quad(a.clone(), a.add(Y.scale(0.914)), b.add(Y.scale(0.914)), b.clone(), duplicate(heritageLimestone));
    }
  }
  B(cx - 1.223, y - 0.052, 4.311, cx + 1.223, y + 0.012, 5.175, duplicate(oak));
  head.fill(glazing(shopPane));
  let inner = head;
  inner.y -= 0.07;
  inner.r -= 0.092;
  inner.rise -= 0.12;
  inner.surround(0.105, 0.089, duplicate(rim));
  for (let k = 0; k < 3; k++) {
    let ring = head;
    ring.r += 0.191 * k;
    ring.rise += 0.186 * k;
    ring.surround(0.189, 0.25 + 0.054 * k, duplicate(k == 0 ? heritageLimestone : lightStone), 9);
  }
  for (let s of [-1, 1]) {
    let small = new Arch(cx + s * 0.532, y - 1.108, 3.509, 0.48, 0.581);
    small.surround(0.062, 0.059, duplicate(lightStone), 6);
  }
  let centre = new Arch(cx, y - 1.097, 4.085, 0.562, 0.694);
  centre.surround(0.052, 0.083, duplicate(lightStone), 6);
  B(cx - 1.289, y - 1.224, 3.397, cx + 1.289, y - 0.876, 3.521, duplicate(rim));
  B(cx - 0.013, y - 1.022, 0.596, cx + 0.013, y - 0.831, 3.42, duplicate(oak));
  for (let s of [-1, 1]) {
    let x = cx + s * 0.594;
    B(x - 0.586, y - 0.978, 0.592, x + 0.586, y - 0.887, 1.523, duplicate(oak));
    B(x - 0.586, y - 0.978, 2.956, x + 0.586, y - 0.887, 3.412, duplicate(oak));
    for (let i of [-1, 1]) {
      B(x + i * 0.256, y - 0.978, 1.521, x + i * 0.586, y - 0.887, 2.961, duplicate(oak));
    }
    for (let dx of [-0.509, 0.509]) {
      B(x + dx - 0.068, y - 1.026, 0.597, x + dx + 0.068, y - 0.971, 3.405, duplicate(rim));
    }
    for (let h of [0.64, 1.409, 2.965, 3.265]) {
      B(x - 0.471, y - 1.029, h, x + 0.471, y - 0.966, h + 0.117, duplicate(rim));
    }
    for (let t of [-0.22, 0.22]) {
      B(x + t - 0.174, y - 0.993, 0.818, x + t + 0.174, y - 0.979, 1.369, new M(0x4b372d, 0.0218));
      B(x + t - 0.184, y - 1.008, 0.816, x + t + 0.184, y - 0.984, 0.852, duplicate(rim));
    }
    for (let dx of [-0.293, 0.293]) {
      B(x + dx - 0.042, y - 1.057, 1.53, x + dx + 0.042, y - 0.973, 2.96, duplicate(rim));
    }
    for (let sign of [-1, 1]) {
      B(x + sign * 0.251, y - 1.043, 1.518, x + sign * 0.266, y - 0.953, 2.962, duplicate(heritageIronwork));
    }
    face(new V(x - 0.259, y - 1.021, 1.518), X.scale(0.518), Z.scale(1.446), glazing(shopPane));
    for (let h of [1.516, 2.944]) {
      B(x - 0.26, y - 1.048, h, x + 0.259, y - 0.967, h + 0.025, duplicate(oak));
    }
    for (let t of [-0.219, 0.219]) {
      for (let k of [-1, 1]) {
        let u = x + t + k * 0.174;
        B(u - 0.019, y - 1.01, 0.819, u + 0.012, y - 0.984, 1.368, duplicate(rim));
      }
    }
    B(x - 0.492, y - 1.051, 0.593, x + 0.492, y - 1.024, 0.719, duplicate(bronze));
    for (let h of [0.902, 2.907]) {
      B(x + s * 0.581, y - 1.05, h, x + s * 0.121, y - 1.031, h + 0.061, duplicate(heritageIronwork));
      for (let i = 0; i < 3; i++) {
        let a = x + s * (0.186 + 0.132 * i);
        rod(new V(a, y - 1.064, h + 0.029), new V(a, y - 1.047, h + 0.029), 0.017, duplicate(brasswork), 6);
      }
    }
    let a = x - 0.422 * s;
    pole(a, y - 1.139, 1.412, 1.974, 0.021, duplicate(brasswork), 8);
    for (let z of [1.429, 1.965]) {
      rod(new V(a, y - 1.144, z), new V(a, y - 1.017, z), 0.029, duplicate(brasswork));
    }
    let q = cx + 2.343 * s;
    B(q - 0.124, y - 0.316, 2.781, q + 0.124, y + 0.016, 3.189, duplicate(heritageIronwork));
    B(q - 0.095, y - 0.354, 2.829, q + 0.095, y - 0.302, 3.122, new M(0xffdda3, 1.514));
  }
  for (let k = 0; k < 3; k++) {
    let edge = -226.799 + k * 0.377,
      h = 0.286 + k * 0.151;
    B(143.403, edge, 0.078, 147.569, -224.96, h, duplicate(heritageLimestone));
    B(143.361, edge - 0.028, h - 0.043, 147.598, edge + 0.079, h + 0.008, duplicate(lightStone));
  }
  for (let x of [143.54, 147.425]) {
    B(x - 0.147, -226.778, 0.131, x + 0.148, -225.49, 0.32, duplicate(heritageLimestone));
    B(x - 0.147, -226.38, 0.311, x + 0.148, -225.481, 0.48, duplicate(lightStone));
    B(x - 0.147, -226.013, 0.473, x + 0.148, -225.29, 0.642, duplicate(heritageLimestone));
  }
  block(143.23, -225.431, 147.741, -224.118);
}

// The three return faces of the belfry start above the valleys of
// the south roof. Their two recessed louvres share the front sill datum.
function bellChamber(x,y) {
  const dark=new M(0x343336,0.41), ash=new M(0xbcb3a0,0.0212);
  const faceY=-2.969;
  for(let i=0;i<4;i++){
    const u=new V(Math.cos(PI*i*0.5),Math.sin(PI*i*0.5),0);
    place(new V(x,y+2.969,0),u,()=>{
      if(i!==0) {
        heritageBay(0,faceY,5.931,15.699,26.288,16.874,23.601,1.336,2,false,true);
        for(let t=-1;t<=1;t++)dial(1.58*t,faceY,24.097,0.236);
        for(let k=-5;k<=5;k++){
          const a=k*0.506;
          new Arch(a,faceY-0.218,25.693,0.174,0.178).surround(0.071,0.038,lightStone,4);
          B(a-0.072,faceY-0.206,24.944,a+0.072,faceY+0.071,25.712,heritageLimestone);
          B(a-0.137,faceY-0.225,25.855,a+0.137,faceY+0.046,26.184,ash);
        }
        gable(0,faceY,26.522,0.747,0.928,0.861);
        const hatch=new Arch(0,faceY-0.074,26.664,0.272,0.463);
        hatch.fill(dark);hatch.surround(0.086,0.081,tin,6);
      }
      for(let k=-6;k<=6;k++){
        const t=k*0.433;
        B(t-0.085,-3.181,15.865,t+0.085,-2.934,16.287,ash);
        B(t-0.135,-3.174,16.277,t+0.135,-2.922,16.394,lightStone);
        B(t-0.096,-3.269,26.052,t+0.096,-3.071,26.196,dark);
      }
      for(const [z,w,h,m] of [
        [16.432,2.964,0.102,heritageLimestone],[16.581,2.113,0.179,ash],
        [16.718,2.243,0.163,lightStone],[21.943,2.938,0.125,ash],
        [22.088,3.087,0.161,lightStone],[22.266,3.091,0.056,heritageLimestone],
        [26.283,3.247,0.118,dark]
      ]) B(-w,-3.225,z,w,-2.949,z+h,m);
      for(const s of [-1,1]){
        const c=s*0.765;
        const hood=new Arch(c,-3.124,22.335,0.708,1.42);
        hood.surround(0.139,0.074,ash,9);
        const niche=new Arch(c,-3.013,22.224,0.627,1.271);
        niche.fill(heritageBrick);
        niche.surround(0.064,0.103,heritageLimestone,9);
        for(const off of [-0.178,0.178]){
          const lancet=new Arch(c+off,-3.047,22.562,0.167,0.361);
          lancet.surround(0.055,0.03,ash,6);
          for(const t of [-1,1])B(c+off+t*0.166-0.018,-3.078,22.248,c+off+t*0.166+0.018,-3.016,22.583,ash);
        }
        for(let j=0;j<13;j++){
          const z=16.922+j*0.381;
          B(1.661*s-0.096,-3.113,z,1.661*s+0.096,-2.964,z+0.367,j%3?heritageLimestone:lightStone);
        }
      }
      for(const t of [-1.612,0,1.612]){
        pole(t,-3.124,16.857,21.962,0.086,ash,8);
        for(const z of [16.892,17.018,21.836,21.938])pole(t,-3.124,z,z+0.079,0.136,lightStone,8);
      }
      // Delicate iron bars protect the louvred openings of the lantern.
      for(let k=-1;k<=1;k++){
        for(let j=0;j<7;j++){
          const a=k*0.839,h=29.18+j*0.126;
          B(a-0.249,-1.532,h,a+0.247,-1.486,h+0.044,dark);
        }
        for(const s of [-1,1]){
          const a=k*0.839+s*0.302;
          pole(a,-1.596,29.141,30.074,0.047,new M(0x72948d,0.417),7);
          for(const z of [29.132,29.986,30.063])pole(a,-1.596,z,z+0.062,0.078,new M(0x83a299,0.384),7);
        }
      }
    });
  }
}

// Worked label stops and colonnettes at the paired lights of the
// lower story. The shafts meet the spring line of the outer hood.
function colonnettes(c,y,z,head,r) {
  for(const t of [-r,0,r]){
    const a=c+t,d=y-(t?0.185:0.153),radius=t?0.061:0.073;
    pole(a,d,z+0.061,head,radius,heritageLimestone,9);
    for(const [h,s,w] of [[z-0.027,0.157,1.74],[z+0.121,0.091,1.318],[head-0.118,0.068,1.478],[head-0.047,0.119,1.822]]){
      rod(new V(a,d,h),new V(a,d,h+s),radius*w,lightStone,8,radius*(h<head-0.2?1.16:2.021));
    }
    B(a-0.157,d-0.152,head+0.052,a+0.157,y+0.062,head+0.136,heritageLimestone);
    for(let j=-1;j<=1;j++){
      rod(new V(a+j*0.037,d-0.053,head-0.093),new V(a+j*0.08,d-0.137,head+0.063),0.022,lightStone,6,0.044);
    }
  }
}

function spadinaStack(x,y,ridge,peak){
  // Stepped cover flashing follows the south roof fall. The two
  // square liners are visible independently from above the cap.
  const brick=new M(0x9d886e,faceBrick);
  B(x-0.326,y-0.473,ridge-2.436,x+0.326,y+0.473,peak-0.381,brick);
  for(const s of [-1,1]){
    for(let j=0;j<5;j++){
      const u=x+s*0.324, l=y-0.586+j*0.229, h=ridge-0.618+0.206*j;
      B(u-0.053,l,h,u+0.048,l+0.25,h+0.409,tin);
      B(u-0.069,l,h+0.399,u+0.061,l+0.25,h+0.439,brasswork);
    }
    B(x-0.386,y+0.477*s-0.037,ridge-0.617,x+0.386,y+0.477*s+0.037,ridge+0.547+0.5*s,tin);
  }
  for(const [z,r,h,m] of [[ridge+0.727,0.375,0.123,heritageLimestone],
      [peak-0.783,0.381,0.312,brick],[peak-0.493,0.459,0.138,lightStone],
      [peak-0.361,0.429,0.093,heritageLimestone]]){
    B(x-r,y-r-0.141,z,x+r,y+r+0.141,z+h,m);
  }
  headers(x,y,peak-0.892,0.339,0.473,brick);
  for(const side of [-1,1])openPot(x,y+side*0.258,peak-0.287,0.304,0.253,0.211,brick,heritageLimestone);
}

export function belfry() {
  let y = -224.143,
    x = cx,
    z = 26.291;
  B(x-2.939,y+1.456,0.045,x+2.94,y+5.936,15.711,heritageBrick);
  bellChamber(x,y);
  inscription('DANIELS BUILDING',x-2.742,y-0.166,9.968,5.484,0.385,new M(0x393433,0.359));
  for (let s of [-1, 1]) {
    B(x + s * 1.312, y, 0.041, x + s * 2.967, y + 1.461, 5.667, duplicate(heritageBrick));
  }
  B(x - 1.32, y, 4.36, x + 1.32, y + 1.462, 5.667, duplicate(heritageBrick));
  heritageBay(x, y, 5.938, 5.598, 10.89, 6.102, 9.728, 1.936, 1, true);
  heritageBay(x, y, 5.938, 10.89, 15.699, 11.306, 14.221, 0.773, 3, false);
  const frame=new M(0x3c3330,0.273);
  const z0=6.113;
  // Leaded glazing above the principal entrance follows the pointed
  // outline. A small cusped rose sits above two shorter lancets.
  for(let i=-4;i<=4;i++){
    const peak=9.527-Math.abs(i)*0.163;
    B(x+i*0.192-0.013,y+0.116,z0,x+i*0.192+0.013,y+0.17,peak,frame);
  }
  for(let j=1;j<9;j++){
    const h=z0+j*0.239;
    B(x-0.936,y+0.119,h,x+0.936,y+0.176,h+0.024,frame);
  }
  for(let s of [-1,1]){
    const c=x+s*0.427;
    new Arch(c,y+0.096,7.823,0.409,0.678).surround(0.067,0.078,frame,9);
    for(let t of [-1,1])pole(c+t*0.404,y+0.073,z0,7.825,0.036,frame,6);
  }
  const centre=(j,r)=>new V(x+r*Math.cos(j),y+0.077,8.781+r*Math.sin(j));
  for(let i=0;i<36;i++){
    const p=2*PI*i/36,q=2*PI*(i+1)/36;
    rod(centre(p,0.329),centre(q,0.329),0.031,frame,5);
    if(i%6===0)rod(centre(p,0.064),centre(p,0.326),0.023,frame,5);
  }
  heritageBay(x, y, 5.938, 15.699, 24.388, 16.871, 23.601, 1.336, 2, false, true);
  B(x - 2.969, y, 24.388, x + 2.969, y + 1.492, z, duplicate(heritageBrick));
  for (let s of [-1, 1]) {
    let t = x + s * 0.765;
    let hood = new Arch(t, y - 0.112, 22.335, 0.702, 1.46);
    hood.surround(0.176, 0.121, duplicate(lightStone));
    B(t - 0.769, y - 0.253, 21.998, t + 0.769, y + 0.017, 22.224, duplicate(lightStone));
    B(x + s * 1.811 - 0.201, y - 0.113, 15.753, x + s * 1.811 + 0.201, y + 0.263, 22.256, duplicate(heritageLimestone));
    B(x + s * 2.747 - 0.29, y - 0.293, 0.069, x + s * 2.747 + 0.29, y + 0.495, 15.17, duplicate(heritageBrick));
    for (let h of [0.281, 5.336, 10.548, 14.688]) {
      let t = x + s * 2.756;
      B(t - 0.369, y - 0.43, h, t + 0.369, y + 0.469, h + 0.227, duplicate(lightStone));
    }
  }
  for (let i = -1; i <= 1; i++) {
    dial(x + i * 1.58, y, 24.097, 0.236, false);
  }
  for (let h of [10.53, 15.581, 16.385, 26.128]) {
    B(x - 3.037, y - 0.23, h, x + 3.037, y + 6.122, h + 0.172, duplicate(lightStone));
  }
  for (let i = -5; i <= 5; i++) {
    let q = x + i * 0.506;
    for (let h of [10.33, 15.339, 16.132, 25.898]) {
      B(q - 0.133, y - 0.184, h, q + 0.133, y + 0.152, h + 0.291, duplicate(heritageLimestone));
    }
    let arc = new Arch(q, y - 0.218, 25.695, 0.174, 0.178);
    arc.surround(0.071, 0.038, duplicate(lightStone), 4);
    B(q - 0.072, y - 0.211, 24.942, q + 0.072, y + 0.081, 25.717, duplicate(heritageLimestone));
  }
  let h = -221.167;
  B(x - 3.191, h - 3.176, z - 0.155, x + 3.191, h + 3.176, z + 0.275, duplicate(heritageSlate));
  B(x - 3.298, h - 3.265, z + 0.179, x + 3.298, h + 3.265, z + 0.301, duplicate(tin));
  hip(x, h, z + 0.262, 2.977, 1.468, 2.424);
  B(x - 1.499, h - 1.499, 28.87, x + 1.499, h + 1.499, 30.977, new M(0x587674, 0.4));
  for (let i = 0; i < 4; i++) {
    let u = new V(Math.cos(PI * i * 0.5), Math.sin(PI * i * 0.5), 0);
    place(new V(x, h, 0), u.clone(), () => {
      for (let j = -1; j <= 1; j++) {
        let x = j * 0.839;
        B(x - 0.276, -1.517, 29.16, x + 0.276, -1.489, 30.091, new M(0x22282c));
        let opening = new Arch(x, -1.518, 30.091, 0.273, 0.38);
        opening.fill(new M(0x21262a));
        opening.surround(0.073, 0.064, new M(0x79a198, 0.29));
        for (let s of [-1, 1]) {
          B(x + s * 0.307 - 0.042, -1.579, 29.136, x + s * 0.307 + 0.042, -1.471, 30.114, new M(0x79a198));
        }
      }
      for (let z of [28.816, 30.581, 30.863]) {
        B(-1.616, -1.631, z, 1.618, -1.397, z + 0.145, new M(0x4a6762));
      }
    });
  }
  hip(x, h, 30.935, 1.628, 0.064, 6.464);
  pole(x, h, 37.301, 37.706, 0.081, duplicate(tin), 7);
  for (let s of [-1, 1]) {
    for (let t of [-1, 1]) {
      pinnacle(x + s * 2.767, h + 2.779 * t, 26.463, 2.336);
    }
  }
  gable(x, -224.113, 26.529, 0.754, 0.994, 0.979);
  let hatch = new Arch(x, -224.209, 26.626, 0.27, 0.461);
  hatch.fill(new M(0x332f2c));
  hatch.surround(0.092, 0.067, duplicate(tin), 5);
  heritageVestibule();
}

// Dormers on the long faces interrupt the first two metres of slate.
// The slope starts behind both sash rebates, leaving the glass clear.
export function knoxAttic(x, y, pitch, kind, rise=0.887) {
  const tall=kind==='tall', single=kind==='single';
  const r=tall?1.592:single?1.069:1.379;
  const z=tall?14.777:12.473, h=tall?2.786:single?1.764:2.297;
  const sill=tall?10.914:10.26, head=z-0.358;
  const eave=10.869;
  for(const s of [-1,1]){
    const a=x+s*r,b=x+s*pitch*0.5;
    B(a,y,9.284,b,y+1.458,eave,heritageBrick);
    for(const [d,k,m] of [[0.214,10.673,heritageLimestone],[0.318,10.817,tin]]){
      B(a,y-d,k,b,y+0.059,k+0.115,m);
    }
    const n=Math.max(2, Math.round(Math.abs(b-a)/0.274));
    for(let j=0;j<n;j++){
      const u=a+(b-a)*(j+0.5)/n;
      B(u-0.056,y-0.179,10.461,u+0.053,y+0.031,10.707,lightStone);
    }
    // Close the joint where the cheeks run into the pitched roof.
    const d=(z-eave)/rise;
    const p=new V(a,y,eave),q=new V(a,y,z),w=new V(a,y+d,z);
    if(s>0)quad(p,w,q,q,heritageBrick);
    else quad(p,q,w,w,heritageBrick);
    rod(p,w,0.055,tin,6);
    const step=new V(a,y-0.071,z);
    const peak=new V(x,y-0.071,z+h);
    const rear=new V(x,y+d+h/rise,z+h);
    heritagePitch(step,w,rear,peak);
    rod(step,peak,0.129,lightStone,5);
    rod(step.add(Z.scale(0.131)),peak.add(Z.scale(0.131)),0.061,tin,5);
    rod(step.add(Z.scale(-0.169)),peak.add(Z.scale(-0.169)),0.047,heritageLimestone,5);
    rod(w,rear,0.057,tin,5);
    B(a-0.169,y-0.192,z-0.167,a+0.164,y+0.312,z+0.145,lightStone);
  }
  heritageBay(x,y,2*r,9.284,z,sill,head,tall?0.917:single?0.928:0.758,single?1:2);
  const peak=new V(x,y,z+h);
  quad(new V(x-r,y,z),new V(x+r,y,z),peak,peak,heritageBrick);
  rod(peak,peak.add(Y.scale((z+h-eave)/rise)),0.074,tin,6);
  const arc=new Arch(x,y-0.036,z+0.068,single?0.301:0.476,single?0.384:0.564);
  arc.surround(0.057,0.064,heritageLimestone,8);
  if(tall){
    B(x-1.604,y-0.207,10.76,x+1.609,y+0.039,10.876,lightStone);
    for(const s of [-1,1])pole(x+s*1.168,y-0.088,10.884,14.712,0.057,heritageLimestone,7);
  }
}

function longSlope(){
  const front=-222.015, eave=10.869, ridge=-214.138, height=17.856;
  const half=24.869, span=half*2;
  const slateStart=front+1.456;
  const at=(y,z)=>new V(cx-half,y,z);
  const up=at(ridge,height),pitch=(height-eave)/(ridge-front);
  for(const base of [at(slateStart,eave+(slateStart-front)*pitch),at(-207.396,13.88)]){
    const far=base.add(X.scale(span));
    heritagePitch(base,far,up.add(X.scale(span)),up);
    for(let j=1;j<32;j++){
      const p=base.add(up.sub(base).scale(j/32)).add(Z.scale(0.013));
      const shift=up.sub(base).scale(0.0024);
      heritagePitch(p,p.add(X.scale(span)),p.add(X.scale(span)).add(shift),p.add(shift),tin);
    }
    for(let j=1;j<22;j++){
      const off=X.scale(span*j/22).add(Z.scale(0.003));
      rod(base.add(off),up.add(off),0.016,tin,4);
    }
  }
  rod(up,up.add(X.scale(span)),0.119,tin,8);
  // The inner return is capped in zinc and pale gravel, with two
  // planted setbacks below the steep rear slope of the old college.
  const west=cx-20.626,east=cx+20.626;
  B(west,-207.445,13.813,east,-202.794,13.918,new M(0xaca69d,0.0213));
  for(const side of [-1,1]){
    const x=cx+side*20.583;
    const a=cx+side*6.913;
    const l=Math.min(x,a),r=Math.max(x,a);
    B(l,-205.886,13.916,r,-202.765,14.113,tin);
    sedum([[l,-205.838],[l,-202.784],[r,-202.784],[r,-205.838]],14.114,0.253);
    for(let j=0;j<12;j++){
      const p=l+(r-l)*j/12;
      B(p,-207.381,13.921,p+(r-l)/12-0.018,-205.892,13.989,new M(0xbab6ae,0.0214));
    }
    // Roof service hatch and screen back to the court.
    const m=cx+side*4.128;
    B(m-2.23,-205.658,13.89,m+2.24,-202.793,14.991,heritageLimestone);
    for(let j=0;j<12;j++){
      const y=-205.514+0.211*j;
      B(m-2.167,y,14.989,m+2.16,y+0.174,15.026,tin);
    }
    B(m-1.074,-204.889,15.028,m+0.937,-203.627,15.271,lightStone);
    B(m-1.117,-204.948,15.245,m+0.993,-203.573,15.334,tin);
  }
}

function frontWings(){
  const y=-222.015;
  const pitch=4.441;
  for(const side of [-1,1]){
    const x=cx+side*24.869;
    const g=y-0.334;
    for(let j=-1;j<=1;j++){
      const m=x+j*2.737;
      heritageBay(m,g,2.739,0,4.855,0.911,4.252,1.478,1);
      heritageBay(m,g,2.739,4.855,10.869,5.687,8.828,1.421,1);
      const hood=new Arch(m,g-0.066,7.948,0.858,1.078);
      hood.surround(0.093,0.078,heritageLimestone,8);
    }
    for(let z of [0.684,4.819,10.543])B(x-4.162,g-0.125,z,x+4.162,g+0.24,z+0.164,lightStone);
    // Two genuine punched lancets inside the great end gable.
    const bottom=10.869,r=4.126,h=8.418,high=14.151,t=1.589;
    const apex=new V(x,g,bottom+h);
    const w=r*(bottom+h-high)/h;
    for(const k of [-1,1]){
      const a=new V(x+k*r,g,bottom);
      const f=new V(x+k*w,g,high);
      const l=new V(x+k*t,g,bottom),m=new V(x+k*t,g,high);
      if(k>0)quad(l,a,f,m,heritageBrick);
      else quad(a,l,m,f,heritageBrick);
      rod(a.sub(Y.scale(0.103)),apex.sub(Y.scale(0.103)),0.129,lightStone,5);
      const bit=Y.scale(0.612);
      heritagePitch(a,apex,apex.add(bit),a.add(bit));
    }
    const p=new V(x-w,g,high),q=new V(x+w,g,high);
    quad(p,q,apex,apex,heritageBrick);
    heritageBay(x,g,2*t,bottom,high,11.104,13.716,1.129,2,true);
    new Arch(x,g-0.06,15.141,0.914,1.094).surround(0.103,0.047,heritageLimestone,9);
    B(x-1.021,g-0.13,15.003,x+1.02,g+0.019,15.143,lightStone);
    for(let j=0;j<4;j++){
      const q=cx+side*(2.971+pitch*(j+0.5));
      heritageBay(q,y,pitch+0.006,0,4.854,0.935,4.212,1.105,2,true);
      heritageBay(q,y,pitch+0.006,4.854,9.288,5.406,8.517,1.115,2,false);
      colonnettes(q,y,0.944,3.23,1.442);
      for(let k of [-1,1]){
        const t=q+k*0.656;
        new Arch(t,y-0.063,7.812,0.673,0.849).surround(0.091,0.109,heritageLimestone,8);
      }
      if(j===0) {
        B(q-1.941,y-0.146,9.184,q+1.941,y+0.161,9.361,lightStone);
        for(let k=-4;k<=4;k++) {
          const a=q+k*0.341;
          B(a-0.061,y-0.127,9.401,a+0.069,y+0.134,10.506,heritageLimestone);
        }
      }
      knoxAttic(q,y,pitch,j===0?'tall':'light');
      // Slate runs into the cheeks below their first raking joint.
      for(const k of [-1,1]){
        const a=q+k*(j?1.376:1.588),t=q+k*pitch/2;
        const o=new V(a,y,10.872),z=new V(t,y,10.872);
        const d=new V(0,1.471,1.305);
        heritagePitch(o,z,z.add(d),o.add(d));
      }
    }
    for(const off of [7.412,11.853,16.294,20.735,28.928]){
      const a=cx+side*off;
      pier(a,y-0.233,0.138,off<8?14.421:10.716);
      if(off<8)pinnacle(a,y-0.283,14.418,3.618);
      if(off>16)heritageDrain(a-side*0.523,y-0.286,10.793);
    }
    spadinaStack(cx+side*7.586,-215.326,16.803,19.437);
    spadinaStack(cx+side*16.219,-215.321,16.803,18.958);
  }
}

export function southWall() {
  group('One Spadina / Knox College 1875, southern front and lantern');
  B(117.908,-220.508,0.092,173.05,-202.818,11.873,heritageBrick);
  B(117.911,-217.998,11.861,173.049,-202.816,13.856,heritageBrick);
  B(137.762,-216.432,13.741,153.206,-209.579,15.163,heritageBrick);
  block(116.367, -222.13, 174.583, -202.809);
  block(142.511, -224.39, 148.478, -221.97);
  for (let z of [0.613, 4.855, 9.296]) {
    B(116.328, -222.163, z - 0.119, 174.634, -221.681, z, duplicate(lightStone));
  }
  longSlope();
  frontWings();
  belfry();
  B(143.822, -250.47, 0.096, 147.156, -226.69, 0.154, new M(0x9f998b, 0.0214));
  for (let i = 0; i < 15; i++) {
    B(143.827, -249.48 + i * 1.517, 0.153, 147.148, -249.466 + i * 1.517, 0.156, new M(0x837a6e));
  }
  B(149.59, -232.703, 0.117, 152.719, -232.432, 0.963, new M(0x393c3a));
  B(149.578, -232.722, 0.947, 152.742, -232.393, 1.006, duplicate(tin));
  label('1 SPADINA CRESCENT', new V(151.146, -232.719, 0.589), X.clone(), 2.668, 0.168, 0.026, new M(0xd7d5cb));
  block(149.562, -232.71, 152.75, -232.39);
  let d = new Dice(64917412);
  for (let s of [-1, 1]) {
    for (let k = 0; k < 709; k++) {
      let t = d.sample(2.67, 22.661),
        a = d.sample(-2.41, 2.41);
      let y = -230.319 + 2.081 * Math.sin(t * 0.418) + a;
      if (s > 0 && t < 7.72 && y < -231.641) {
        continue;
      }
      heritageTuft(new V(cx + t * s, y, 0.105), d, d.sample(0.162, 0.542), d.sample() < 0.576);
    }
  }
}
