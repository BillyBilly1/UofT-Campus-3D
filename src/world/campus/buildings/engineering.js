import { wallberg } from '../../../simulation/campus/college-steps.js';
import { wallbergCourt } from './survey/wallberg-labs.js';
import { pressBuilding } from './survey/press-annex.js';
import { M, group, block } from '../../../engine/geometry/context.js';
import { face, B, rod, pole, PI, quad } from '../core/geometry.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { X, Z, Y } from '../../../simulation/campus/coordinates.js';
import { glazing, upperPane } from './interiors.js';
import { place, label, Dice } from './design.js';
import { foyer, curtain } from './portals.js';

export const masonry = new M(0x956956, 0.0215);

export const wbAshlar = new M(0xc4b49b, 0.0214);

export const wbSill = new M(0xa29a87, 0.0216);

export const wbCoping = new M(0x6b675e, 0.42);

export const wbSash = new M(0x393730, 0.33);

export const stainless = new M(0x969491, 0.55);

export function wbBand(a, b, z, top, front, back, m) {
  face(new V(a, front, z), X.scale(b - a), Z.scale(top - z), m);
  face(new V(a, front, top), X.scale(b - a), Y.scale(back - front), m);
  face(new V(a, back, z), X.scale(b - a), Y.scale(front - back), m);
}

// Refitted paired casements, dark central meeting stiles and a low hopper.
export function wbCasement(x, w, z, t, d, seed, broad = false) {
  let a = x - w * 0.5,
    b = x + w * 0.5,
    mid = z + (t - z) * (broad ? 0.41 : 0.56);
  face(new V(a, d + 1.27, z), X.scale(w), Z.scale(t - z), new M(0x383a37, -1.42));
  if (seed % 4) {
    let drop = (t - z) * (0.18 + (seed % 6) * 0.097);
    face(new V(a, d + 0.187, t - drop), X.scale(w), Z.scale(drop), new M(seed % 3 ? 0x81796a : 0x9b9383, -1.42));
    B(a, d + 0.167, t - drop, b, d + 0.2, t - drop + 0.038, new M(0x79736a));
  }
  face(new V(a, d, z), X.scale(w), Z.scale(t - z), glazing(upperPane));
  for (let e of [a, b]) {
    B(e - 0.042, d - 0.083, z, e + 0.042, d + 0.046, t, duplicate(wbSash));
  }
  B(x - 0.116, d - 0.087, z, x + 0.116, d + 0.062, t, duplicate(wbSash));
  B(a, d - 0.069, mid - 0.037, b, d + 0.022, mid + 0.038, duplicate(wbSash));
  for (let e of [z, t - 0.061]) {
    B(a, d - 0.072, e, b, d + 0.023, e + 0.061, duplicate(wbSash));
  }
  if (t - z > 1.9) {
    B(a, d - 0.058, z + 0.354, b, d + 0.007, z + 0.419, duplicate(wbSash));
  }
  B(a - 0.09, d - 0.343, z - 0.091, b + 0.09, d + 0.08, z, duplicate(wbSill));
  B(a - 0.096, d - 0.363, z - 0.047, b + 0.096, d - 0.323, z - 0.009, duplicate(wbCoping));
}

export function roofline(a, b, h) {
  wbBand(a, b, h - 0.532, h - 0.318, -0.126, 0.1, duplicate(wbAshlar));
  wbBand(a, b, h - 0.31, h - 0.193, -0.206, 0.1, duplicate(wbCoping));
  B(a - 0.047, -0.285, h - 0.194, b + 0.047, 0.45, h + 0.026, duplicate(wbSill));
  B(a - 0.054, -0.307, h + 0.026, b + 0.054, 0.53, h + 0.099, duplicate(wbCoping));
}

export function run(begin, end, count, h) {
  let w = end.sub(begin).len(),
    pitch = (w - 1.12) / count;
  place(begin.clone(), end.sub(begin).unit(), () => {
    B(-0.01, -0.086, -0.1, w + 0.01, 0.89, 0.473, duplicate(wbSill));
    wbBand(0, w, 0.474, 0.555, -0.111, 0.121, duplicate(wbAshlar));
    face(new V(0, 1.83, 0.472), X.scale(w), Z.scale(h - 0.47), new M(0x3c3e38));
    B(0, 0, 0.472, 0.564, 0.47, h, duplicate(masonry));
    B(w - 0.564, 0, 0.472, w, 0.47, h, duplicate(masonry));
    for (let i = 0; i < count; i++) {
      let a = 0.56 + pitch * i,
        x = a + pitch * 0.5,
        b = a + pitch,
        r = Math.min(1.22, pitch * 0.33);
      B(a, -0.001, 0.472, x - r, 0.47, h, duplicate(masonry));
      B(x + r, -0.001, 0.472, b, 0.47, h, duplicate(masonry));
      let low = 0.472;
      for (let j = 0; j < 4; j++) {
        let z = [0.71, 2.968, 7.19, 11.39][j];
        let t = [2.014, 5.97, 9.874, 14.078][j];
        B(x - r, 0, low, x + r, 0.47, z, duplicate(j == 0 ? wbSill : wbAshlar));
        if (j > 0) {
          for (let side of [-1, 1]) {
            let c = x + r * side;
            B(c - 0.081, -0.061, low, c + 0.081, 0.241, t, duplicate(wbAshlar));
          }
        }
        wbCasement(x, 2 * r, z, t, 0.218, i * 47 + j * 9 + Math.trunc(w), j == 1);
        low = t;
      }
      B(x - r, 0, low, x + r, 0.47, h, duplicate(masonry));
      B(x - r - 0.123, -0.112, low, x + r + 0.123, 0.13, low + 0.108, duplicate(wbSill));
      B(x - r - 0.153, -0.139, low + 0.107, x + r + 0.153, 0.135, low + 0.146, duplicate(wbCoping));
    }
    roofline(0, w, h);
  });
}

export function balustrade(x, z) {
  B(x - 1.477, -0.108, z, x + 1.477, 0.233, z + 0.134, duplicate(wbSill));
  B(x - 1.469, -0.092, z + 0.134, x + 1.469, 0.205, z + 0.196, duplicate(wbAshlar));
  for (let i = -4; i <= 4; i++) {
    let c = x + i * 0.317;
    rod(new V(c, 0.046, z + 0.196), new V(c, 0.046, z + 0.443), 0.076, duplicate(wbAshlar), 6, 0.137);
    rod(new V(c, 0.046, z + 0.443), new V(c, 0.046, z + 0.798), 0.137, duplicate(wbAshlar), 6, 0.071);
    B(c - 0.071, -0.025, z + 0.798, c + 0.071, 0.117, z + 0.988, duplicate(wbAshlar));
  }
  B(x - 1.467, -0.061, z + 0.988, x + 1.467, 0.184, z + 1.057, duplicate(wbSill));
  B(x - 1.49, -0.117, z + 1.057, x + 1.49, 0.213, z + 1.139, duplicate(wbAshlar));
  B(x - 1.497, -0.132, z + 1.139, x + 1.497, 0.231, z + 1.166, duplicate(wbCoping));
}

export function wbEntrance(x, y, w, h, east) {
  group(east ? 'Wallberg Memorial / 184, east hall' : 'Wallberg Memorial / Chemical Engineering, west hall');
  // The stair and its top landing are floors. Only the grab rail,
  // flanking masonry and recessed glass entrance obstruct pedestrians.
  block(x - 0.035, y - 5.136, x + 0.035, y - 1.713);
  block(x - w, y - 0.104, x - 1.25, y + 0.746);
  block(x + 1.25, y - 0.104, x + w, y + 0.746);
  block(x - 1.25, y + 0.561, x + 1.25, y + 0.75);
  place(new V(x, y, 0), new V(1, 0.00109, 0).unit(), () => {
    let level = 1.829;
    let stair = new M(0xafa89d, 0.0214),
      ink = new M(0x877965, 0.041),
      frame = new M(0x575753, 0.41);
    B(-w, -1.9, -0.114, w, 0.75, level - .132, duplicate(stair));
    B(-7.482, -8.09, -0.132, 7.476, -4.903, 0.156, new M(0xaea69b, 0.0214));
    for (let k of [0, 4, 9]) {
      let z = 0.326 + 0.167 * k,
        d = -5.136 + 0.328 * k;
      pole(0, d, z, z + 0.91, 0.035, duplicate(stainless));
      pole(0, d, z, z + 0.036, 0.073, duplicate(wbCoping));
    }
    rod(new V(0, -5.136, 1.236), new V(0, -2.184, 2.739), 0.036, duplicate(stainless));
    rod(new V(0, -2.184, 2.739), new V(0, -1.713, 2.739), 0.036, duplicate(stainless));
    pole(0, -1.713, level, 2.739, 0.035, duplicate(stainless));
    B(-w - 0.074, -2.023, level - 0.132, w + 0.074, 0.831, level, duplicate(wbAshlar));
    for (let i = 0; i < 10; i++) {
      let z = 0.159 + 0.167 * (i + 1),
        a = -5.241 + i * 0.328;
      B(-7.412, a, -0.123, 7.412, i===9?-2.023:a+.328, z, duplicate(stair));
      B(-7.434, a - 0.021, z - 0.049, 7.434, a + 0.05, z + 0.002, duplicate(wbAshlar));
      face(new V(-7.4, a + 0.051, z + 0.003), X.scale(14.8), Y.scale(0.027), duplicate(wbCoping));
      for (let k = -2; k <= 2; k++) {
        face(
          new V(k * 2.97 + (i % 2 ? 0.615 : -0.615), a + 0.052, z + 0.003),
          X.scale(0.012),
          Y.scale(i===9?.214:.27),
          new M(0x706d67),
        );
      }
    }
    for (let s of [-1, 1]) {
      B(w * s, -0.013, 0.027, (w - 0.212) * s, 2.008, h, duplicate(masonry));
      B(5.787 * s, -0.003, level, w * s, 0.753, h, duplicate(masonry));
      B(1.53 * s, -0.003, level, 2.744 * s, 0.753, h, duplicate(masonry));
      B(5.7 * s, -0.101, level, 7.412 * s, 0.901, level + 0.162, duplicate(wbSill));
      B(1.529 * s, -0.108, level, 2.764 * s, 0.62, level + 0.117, duplicate(wbSill));
    }
    for (let i = -1; i <= 1; i++) {
      let c = i * 4.269;
      for (let s of [-1, 1]) {
        B(c + 1.069 * s, 0.387, level, c + 1.38 * s, 0.718, 14.4, duplicate(wbAshlar));
        B(c + 1.32 * s, -0.042, level, c + 1.536 * s, 0.745, 14.4, duplicate(wbAshlar));
        B(c + 1.496 * s, -0.102, level, c + 1.571 * s, 0.171, 14.529, duplicate(wbSill));
        for (let k = 1; k < 9; k++) {
          B(c + 1.321 * s, -0.047, level + k * 1.417, c + 1.49 * s, -0.04, level + k * 1.417 + 0.011, new M(0x978e7e));
        }
      }
      B(c - 1.573, -0.182, 14.38, c + 1.573, 0.82, 14.528, duplicate(wbSill));
      B(c - 1.612, -0.201, 14.52, c + 1.612, 0.186, 14.578, duplicate(wbCoping));
      B(c - 1.565, 0, 14.578, c + 1.565, 1.04, h, duplicate(masonry));
      for (let z of [7.19, 11.39]) {
        wbCasement(c, 2.143, z, z + 2.684, 0.51, 6 + i);
      }
      B(c - 1.321, 0.386, 9.874, c + 1.321, 0.692, 11.39, duplicate(wbAshlar));
      B(c - 1.321, 0.386, 14.074, c + 1.321, 0.692, 14.39, duplicate(wbAshlar));
      B(c - 1.321, 0.362, 5.913, c + 1.321, 0.759, 7.19, duplicate(wbAshlar));
      if (i) {
        B(c - 1.321, 0.373, level, c + 1.321, 0.772, 2.47, duplicate(wbAshlar));
        wbCasement(c, 2.143, 2.47, 5.913, 0.507, 2 + i, true);
        balustrade(c, level);
      }
    }
    roofline(-w, w, h);
    foyer(1.254, level, 5.935, 3.931);
    for (let s of [-1, 1]) {
      curtain(s < 0 ? -0.859 : 0, 0.859, 0.672, level, 5.916, duplicate(stainless), true, s < 0);
      curtain(s < 0 ? -1.202 : 0.859, 0.343, 0.672, level, 5.915, duplicate(frame), false, false);
      B(s * 0.865 - 0.022, 0.559, level, s * 0.865 + 0.022, 0.719, 5.913, duplicate(frame));
      let c = s * 0.43;
      for (let f of [1, -1]) {
        let a = c + f * 0.123;
        rod(new V(a, 0.566, 4.795), new V(a, 0.566, 5.193), 0.015, duplicate(stainless), 6);
        rod(new V(a, 0.566, 5.193), new V(c + f * 0.366, 0.566, 5.528), 0.014, duplicate(stainless), 6);
        rod(new V(a, 0.566, 4.795), new V(c + f * 0.366, 0.566, 4.466), 0.014, duplicate(stainless), 6);
      }
      for (let t of [4.795, 5.193]) {
        B(c - 0.123, 0.551, t - 0.012, c + 0.123, 0.587, t + 0.012, duplicate(stainless));
      }
    }
    B(-1.202, 0.561, 4.366, 1.202, 0.682, 4.433, duplicate(frame));
    B(-1.202, 0.566, 5.544, 1.202, 0.683, 5.601, duplicate(frame));
    if (east) {
      label('184', new V(0, 0.545, 4.27), X.clone(), 0.334, 0.145, 0.016, new M(0xe5cea6));
    }
    label('WALLBERG', new V(0, 0.351, 6.894), X.clone(), 1.67, 0.231, 0.014, ink);
    label('MEMORIAL', new V(0, 0.351, 6.567), X.clone(), 1.706, 0.232, 0.014, ink);
    label('BUILDING', new V(0, 0.351, 6.245), X.clone(), 1.51, 0.232, 0.014, ink);
    label('UNIVERSITY', new V(-4.791, 0.351, 6.56), X.clone(), 0.89, 0.112, 0.013, ink);
    label('TORONTO', new V(-3.671, 0.351, 6.56), X.clone(), 0.803, 0.112, 0.013, ink);
    if (!east) {
      label('CHEMICAL ENGINEERING', new V(4.269, 0.351, 6.56), X.clone(), 1.987, 0.112, 0.013, ink);
    }
    for (let t of [1.573, 2.426, 3.28]) {
      B(-0.477, t, 5.757, 0.477, t + 0.14, 5.862, new M(0xfff8cf, 1.8));
    }
  });
}

export const miningBrick = new M(0x944d3d, 0.0215);

export const miningStone = new M(0x966e55, 0.0216);

export const miningTrim = new M(0xbf8e6f, 0.0216);

export const miningSash = new M(0x244840, 0.32);

export const miningSlate = new M(0x49525b, 0.22);

export const miningGlass = new M(0x40575a, 0.34);

export function miningArch(c, y, z, r, w, m) {
  let pt = (t, radius) => {
    return new V(c + radius * Math.cos(t), y, z + radius * Math.sin(t));
  };
  for (let j = 0; j < 14; j++) {
    let a = (j * PI) / 14,
      b = ((j + 1) * PI) / 14;
    quad(pt(a, r), pt(a, r + w), pt(b, r + w), pt(b, r), m);
    quad(pt(a, r), pt(b, r), pt(b, r).add(Y.scale(0.227)), pt(a, r).add(Y.scale(0.227)), m);
    quad(
      new V(c, y + 0.196, z),
      pt(a, r).add(Y.scale(0.196)),
      pt(b, r).add(Y.scale(0.196)),
      pt(b, r).add(Y.scale(0.196)),
      duplicate(miningGlass),
    );
  }
}

export function openings(c, z, w, h, rounded = false) {
  let a = c - w * 0.5,
    b = c + w * 0.5,
    t = z + h;
  B(a - 0.093, -0.25, z - 0.123, b + 0.093, 0.14, z, duplicate(miningTrim));
  B(a, -0.171, z, b, 0.15, t, duplicate(miningSash));
  face(new V(a + 0.076, -0.178, z + 0.066), X.scale(w - 0.152), Z.scale(h - 0.124), duplicate(miningGlass));
  face(new V(a, -0.193, z + h * 0.486), X.scale(w), Z.scale(0.087), duplicate(miningSash));
  if (w > 2.21) {
    B(c - 0.077, -0.236, z, c + 0.077, -0.157, t, duplicate(miningSash));
  }
  if (rounded) {
    miningArch(c, -0.38, t, w * 0.5, 0.192, duplicate(miningTrim));
    B(c - 0.042, -0.232, t, c + 0.042, -0.156, t + w * 0.5, duplicate(miningSash));
  } else {
    B(a - 0.119, -0.218, t, b + 0.119, 0.026, t + 0.191, duplicate(miningStone));
    B(c - 0.153, -0.276, t, c + 0.153, 0.019, t + 0.298, duplicate(miningTrim));
  }
}

export function miningWing(start, end, kind) {
  let r = end.sub(start).len() * 0.5;
  place(start.add(end).scale(0.5), end.sub(start).unit(), () => {
    B(-r, -0.115, -0.24, r, 0.62, 3.118, new M(0x6e594a, 0.0216));
    B(-r, 0, 3.118, r, 0.618, 17.253, duplicate(miningBrick));
    B(-r, -0.029, 3.122, r, 0.037, 7.659, duplicate(miningStone));
    for (let z of [3.05, 7.686, 8.079, 16.598]) {
      B(-r - 0.035, -0.306, z, r + 0.035, 0.382, z + 0.193, duplicate(miningTrim));
    }
    B(-r - 0.163, -0.538, 16.887, r + 0.163, 0.43, 17.302, duplicate(miningSash));
    B(-r - 0.236, -0.642, 17.293, r + 0.236, 0.424, 17.418, duplicate(miningSlate));
    for (let k = -r + 0.28; k < r - 0.08; k += 0.67) {
      B(k - 0.079, -0.525, 16.644, k + 0.079, -0.127, 16.956, duplicate(miningStone));
    }
    face(new V(-r, -0.19, 17.377), X.scale(2 * r), new V(0, 4.019, 5.043), duplicate(miningSlate));
    for (let s of [-1, 1]) {
      let p = new V(s * r, 0.014, 17.368);
      quad(
        p.clone(),
        p.add(Y.scale(3.818)),
        p.add(Y.scale(3.818)).add(Z.scale(5.052)),
        p.add(Y.scale(3.818)).add(Z.scale(5.052)),
        duplicate(miningSlate),
      );
    }
    if (kind == 0) {
      return;
    }
    if (kind == 1 || kind == 2) {
      for (let j = -1; j <= 1; j++) {
        let c = j * r * 0.64;
        for (let s of [-1, 1]) {
          openings(c + s * 0.777, 0.82, 1.093, 1.733);
          openings(c + s * 0.777, 4.029, 1.191, 2.863);
          openings(c + s * 0.777, 9.001, 1.129, 2.714);
          if (kind == 1) {
            openings(c + s * 0.727, 12.948, 1.077, 2.738);
          }
        }
        if (kind == 2) {
          openings(c, 13.15, 2.789, 1.587, true);
        }
      }
      if (kind == 2) {
        B(-r, -0.283, 12.208, r, 0.287, 12.363, duplicate(miningTrim));
      }
      return;
    }
    for (let c of [-5.74, -1.023, 1.023, 5.74]) {
      if (Math.abs(c) > 2 || kind != 3) {
        openings(c, 0.85, 1.415, 1.83);
        openings(c, 3.911, 1.684, 2.936);
      }
      openings(c, 8.882, 1.637, 2.805);
      openings(c, 12.806, 1.637, 2.913);
    }
    if (kind == 3) {
      for (let c of [-7.533, -3.569, 3.569, 7.533]) {
        B(c - 0.557, -0.743, 8.262, c + 0.557, 0.071, 8.602, duplicate(miningStone));
        rod(new V(c, -0.261, 8.604), new V(c, -0.261, 16.103), 0.457, duplicate(miningStone), 10, 0.37);
        B(c - 0.559, -0.754, 16.103, c + 0.559, 0.034, 16.632, duplicate(miningTrim));
      }
      B(-2.301, -0.188, 3.034, 2.301, 0.075, 7.663, duplicate(miningStone));
      B(-1.441, -0.302, 3.065, 1.441, -0.139, 5.541, new M(0x522b21));
      B(-0.065, -0.353, 3.065, 0.065, -0.231, 5.561, new M(0x291b14));
      for(const side of [-1,1]) {
        const x=.737*side;
        B(x-.586,-.332,3.155,x+.586,-.298,3.325,new M(0x967853,.49));
        for(const z of [3.361,3.947,4.58]){
          B(x-.55,-.336,z,x+.55,-.301,z+.48,new M(0x39211a,.0218));
          B(x-.498,-.347,z+.047,x+.498,-.329,z+.433,new M(0x68402c,.0218));
        }
        B(x-.546,-.351,5.116,x+.546,-.302,5.416,duplicate(miningGlass));
        B(.216*side-.05,-.364,3.863,.216*side+.05,-.346,4.621,new M(0xb09357,.63));
        rod(new V(.216*side,-.433,3.941),new V(.216*side,-.433,4.552),.021,new M(0xc9ae78,.61),8);
        for(const z of [3.941,4.552])rod(new V(.216*side,-.441,z),new V(.216*side,-.351,z),.017,new M(0xb69f6b,.61),8);
      }
      miningArch(0, -0.538, 5.532, 1.439, 0.423, duplicate(miningTrim));
      for (let i = 0; i < 17; i++) {
        const point = (u, r) => new V(r*Math.cos(u), -.57, 5.532+r*Math.sin(u));
        const a=(i+.061)*PI/17, b=(i+.939)*PI/17, r=i===8?2.117:1.941;
        quad(point(a,1.481),point(a,r),point(b,r),point(b,1.481),duplicate(miningStone));
        quad(point(a,r),point(a,r).add(Y.scale(.4)),point(b,r).add(Y.scale(.4)),point(b,r),duplicate(miningTrim));
      }
      for (let s of [-1, 1]) {
        const x = s * 2.119;
        for (let i=0;i<6;i++)B(x-.236,-.313,3.179+i*.402,x+.236,-.109,3.55+i*.402,duplicate(miningStone));
        rod(new V(x,-.321,4.942),new V(x,-.743,5.329),.047,duplicate(miningSash),6);
        B(x-.136,-.867,5.234,x+.136,-.594,5.646,new M(0xffe9b4,1.43));
        for(const z of [5.18,5.64])B(x-.167,-.902,z,x+.167,-.551,z+.072,duplicate(miningSash));
        for(let k=0;k<5;k++){
          const t=-5.614+1.074*k;
          B(s*3.019,t,.05,s*3.736,t+1.043,1.657+k*.505,duplicate(miningStone));
          B(s*2.997,t-.05,1.605+k*.505,s*3.793,t+1.045,1.784+k*.505,duplicate(miningTrim));
        }
        B(s * 1.44, -0.531, 3.05, s * 1.879, -0.12, 5.542, duplicate(miningTrim));
        B(s * 3.111, -5.649, 0.011, s * 3.613, 0.133, 1.51, duplicate(miningStone));
        B(s * 2.986, -1.252, 3.683, s * 3.767, 0.045, 3.849, duplicate(miningTrim));
        B(s * 2.926, -5.924, 0.038, s * 3.801, -5.121, 1.897, duplicate(miningStone));
        rod(new V(s * 2.818, -5.713, 1.149), new V(s * 2.818, -0.549, 4.038), 0.048, duplicate(miningSash));
      }
      for (let k = 0; k < 17; k++) {
        B(-3.113, -5.89 + 0.307 * k, -0.142, 3.113, 0.029, 0.125 + 0.173 * (k + 1), duplicate(wbSill));
      }
      B(-2.689, -0.324, 11.753, 2.689, -0.017, 11.989, duplicate(miningTrim));
      miningArch(0, -0.413, 11.429, 0.445, 0.314, duplicate(miningStone));
      let o = new V(0, -0.675, 20.391);
      quad(new V(-r, -0.664, 17.416), new V(r, -0.664, 17.416), o.clone(), o.clone(), duplicate(miningBrick));
      for (let s of [1, -1]) {
        let e = new V(s * r, -0.664, 17.416);
        rod(e.clone(), o.clone(), 0.145, duplicate(miningSash), 6);
        quad(o.clone(), e.clone(), e.add(Y.scale(3.688)), o.add(Y.scale(3.688)), duplicate(miningSlate));
      }
      rod(new V(0, -0.746, 18.584), new V(0, -0.864, 18.584), 0.691, duplicate(miningStone), 14);
      rod(new V(0, -0.866, 18.584), new V(0, -0.926, 18.584), 0.453, duplicate(miningGlass), 14);
      B(-5.628, -6.179, 0.14, -4.23, -6.076, 2.143, new M(0xcfc6b9));
      for (let a of [-5.609, -4.237]) {
        pole(a, -6.167, 0.045, 2.215, 0.056, duplicate(wbCoping));
      }
      label('Lassonde', new V(-4.931, -6.196, 1.402), X.clone(), 0.65, 0.109, 0.022, new M(0x4f4740));
      label('Mining Building', new V(-4.931, -6.196, 1.222), X.clone(), 0.973, 0.114, 0.022, new M(0x4f4740));
      label('170 College Street', new V(-4.931, -6.196, 0.411), X.clone(), 1.022, 0.106, 0.022, new M(0x4f4740));
    } else {
      B(-2.697, -0.309, 11.791, 2.697, 0.12, 12.029, duplicate(miningTrim));
      for (let c of [-2.196, 2.196]) {
        B(c - 0.071, -0.307, 10.788, c + 0.071, 0.013, 11.894, duplicate(miningTrim));
      }
      B(-0.788, 0.586, 18.073, 0.788, 2.11, 20.481, duplicate(miningBrick));
      B(-0.861, 0.428, 20.433, 0.861, 2.242, 20.786, duplicate(miningStone));
    }
  });
}

export function lassonde() {
  group('Lassonde Mining / distant College elevation, 170');
  miningWing(new V(665.81, -340.62, 0), new V(665.91, -360.31, 0), 1);
  miningWing(new V(664.73, -360.32, 0), new V(664.8, -374.95, 0), 1);
  miningWing(new V(666.01, -374.94, 0), new V(666.04, -380.76, 0), 0);
  miningWing(new V(666.04, -380.76, 0), new V(683.3, -380.67, 0), 4);
  miningWing(new V(683.28, -376.18, 0), new V(697.79, -376.11, 0), 2);
  miningWing(new V(697.8, -379.31, 0), new V(715.01, -379.23, 0), 3);
  miningWing(new V(715, -376.45, 0), new V(728.65, -376.38, 0), 2);
  miningWing(new V(728.67, -380.49, 0), new V(746.7, -380.4, 0), 4);
  B(663.96, -388.164, -0.25, 747.38, -372.31, 0.052, new M(0x647045, 0.0217));
  B(701.997, -388.237, 0.018, 710.618, -383.807, 0.083, new M(0x9d9487, 0.0214));
}

export function wbForecourt(a, b, y) {
  let grass = new M(0x707d44, 0.0217),
    grey = new M(0x888378, 0.0214),
    iron = new M(0x504e47, 0.49);
  let front = -385.25;
  B(a, front, -0.138, b, y + 0.078, 0.177, duplicate(grass));
  B(a - 0.055, front - 0.113, -0.148, b + 0.052, front, 0.184, duplicate(grey));
  for (let x of [a, b]) {
    B(x - 0.045, front, -0.062, x + 0.045, y, 0.199, duplicate(grey));
  }
  let run = b - a - 0.311;
  let sections = Math.trunc(Math.ceil(run / 2.53));
  for (let i = 0; i <= sections; i++) {
    let x = a + 0.155 + (i * run) / sections;
    pole(x, y - 0.63, 0.147, 1.84, 0.033, duplicate(iron), 6);
    if (i == sections) {
      break;
    }
    let x1 = x + run / sections;
    for (let z of [0.326, 1.752, 1.817]) {
      B(x, y - 0.663, z, x1, y - 0.601, z + 0.035, duplicate(iron));
    }
    for (let k = 1; k < 14; k++) {
      let t = x + ((x1 - x) * k) / 14;
      B(t - 0.012, y - 0.643, 0.326, t + 0.012, y - 0.616, 1.752, duplicate(iron));
    }
  }
  let dice = new Dice((866 * a) >>> 0);
  for (let k = 0; k < Math.trunc(run * 19); k++) {
    let x = dice.sample(a + 0.081, b - 0.081),
      d = dice.sample(front + 0.08, y - 0.138),
      h = dice.sample(0.044, 0.132);
    let root = new V(x, d, 0.172);
    let blade = new M(dice.pick([0x555f2b, 0x67793c, 0x969753]), -0.76);
    for (let j = 0; j < 4; j++) {
      let p = root.add(new V(dice.sample(-0.087, 0.087), dice.sample(-0.079, 0.079), 0));
      let high = p.add(new V(dice.sample(-0.08, 0.08), dice.sample(-0.069, 0.069), h));
      quad(p.clone(), p.add(new V(0.024, 0.017, 0)), high.clone(), high.clone(), duplicate(blade));
    }
  }
}

export function engineeringEntrances() {
  lassonde();
  group('Wallberg Memorial / guard rails and sunken basement lights');
  wbForecourt(486.874, 514.408, -378.69);
  wbForecourt(532.954, 580.966, -378.2);
  wbForecourt(599.42, 631.39, -377.93);
  place(new V(513.18, -372.73, 16.85), X.clone(), () => {
    B(-7.48, -1.654, -0.017, 3.172, 2.44, 1.934, duplicate(wbCoping));
    for (let j = 0; j < 10; j++) {
      B(-7.515, -1.806, 0.123 + 0.164 * j, 3.167, -1.571, 0.199 + 0.164 * j, duplicate(stainless));
    }
    for (let x of [-4.73, -3.427, 10.56]) {
      pole(x, 0.11, 0, 2.496, 0.282, duplicate(stainless));
      pole(x, 0.11, 2.491, 2.726, 0.419, duplicate(wbCoping));
      pole(x, 0.11, 2.736, 2.816, 0.462, duplicate(stainless));
    }
  });
  group('Wallberg Memorial / College Street, St George return');
  run(new V(486.32, -344.9, 0), new V(486.35, -378.68, 0), 8, 16.85);
  run(new V(486.35, -378.68, 0), new V(514.52, -378.65, 0), 7, 16.85);
  run(new V(532.87, -378.18, 0), new V(537.82, -378.18, 0), 1, 16.85);
  run(new V(537.82, -378.18, 0), new V(566.62, -378.15, 0), 7, 18.03);
  run(new V(566.62, -378.15, 0), new V(581.11, -378.14, 0), 3, 15.16);
  run(new V(599.33, -377.88, 0), new V(631.76, -377.86, 0), 8, 15.16);
  for(const entry of wallberg) wbEntrance(...entry);
  wallbergCourt();
  pressBuilding();
}
