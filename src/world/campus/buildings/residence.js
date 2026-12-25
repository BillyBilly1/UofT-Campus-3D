import { Dice, hedge, Wall, slabs, label, place } from './design.js';
import { PI, quad, tile, B, rod, pole, cream, iron2, face } from '../core/geometry.js';
import { V } from '../../../engine/geometry/math.js';
import { Z, X, Y } from '../../../simulation/campus/coordinates.js';
import { M, block, group } from '../../../engine/geometry/context.js';
import { anodized, soffit } from './college.js';
import { entryStairs, lobby as _lobby, signs } from './entry.js';
import { glazing } from './interiors.js';

export function granite(p, size, c, n = 9) {
  let r = new Dice(Math.abs(Math.trunc(p.x * 72611 + p.y * 3467)) >>> 0);
  let slope = r.sample(-0.28, 0.39);
  let a0 = r.sample(0, 6.28);
  let foot = [],
    waist = [],
    rim = [];
  for (let k = 0; k < n; k++) {
    let a = (2 * PI * (k + r.sample(-0.18, 0.19))) / n + a0;
    let d = new V(size.x * Math.cos(a), size.y * Math.sin(a), 0);
    let q = p.add(d.scale(r.sample(0.88, 1.15)));
    foot.push(p.add(d.scale(r.sample(0.73, 1))).sub(Z.scale(0.025)));
    waist.push(q.add(Z.scale(size.z * r.sample(0.166, 0.46))));
    rim.push(p.add(d.scale(r.sample(0.38, 0.75))).add(Z.scale(size.z * (r.sample(0.661, 0.92) + slope * Math.cos(a)))));
  }
  for (let k = 0; k < n; k++) {
    let j = (k + 1) % n;
    quad(foot[k].clone(), foot[j].clone(), waist[j].clone(), waist[k].clone(), tile('grit', 0.64, r.tint(c, 0.236)));
    quad(waist[k].clone(), waist[j].clone(), rim[j].clone(), rim[k].clone(), tile('grit', 0.72, r.tint(c, 0.186)));
    quad(
      rim[k].clone(),
      rim[j].clone(),
      p.add(Z.scale(size.z)),
      p.add(Z.scale(size.z)),
      tile('grit', 0.66, r.tint(c, 0.147)),
    );
  }
}

export function campusGarden(x0, x1, y0, y1, rows, hue) {
  B(x0, y0, 0.12, x1, y1, 0.213, new M(0x342b22, -0.693));
  for (let x of [x0, x1]) {
    B(x - 0.055, y0 - 0.066, 0.114, x + 0.055, y1 + 0.066, 0.269, tile('grit', 1.24, 0xadaaa2));
  }
  for (let y of [y0, y1]) {
    B(x0 + 0.05, y - 0.055, 0.114, x1 - 0.05, y + 0.055, 0.269, tile('grit', 1.24, 0xa99e92));
  }
  for (let i = 0; i < rows; i++) {
    let stride = (y1 - y0) / rows;
    let y = y0 + (i + 0.5) * stride;
    hedge(new V(x0 + 0.225, y, 0.207), new V(x1 - 0.211, y, 0.207), stride * 0.92, 0.41 + (i % 3) * 0.081, hue, 117);
  }
  block(x0 - 0.05, y0 - 0.05, x1 + 0.05, y1 + 0.05);
}

export function stair(p, width, run, rise, n, tint, rail = true) {
  let step = run / n,
    dh = rise / n;
  for (let j = 0; j < n; j++) {
    let z = p.z + (j + 1) * dh,
      y = p.y - j * step;
    B(p.x - width / 2, y - step, p.z - 0.023, p.x + width / 2, y, z, tile('grit', 2.14, tint));
    B(p.x - width / 2, y - 0.047, z - 0.017, p.x + width / 2, y + 0.014, z + 0.002, new M(0x95897d, 0.36));
    B(p.x - width / 2, y - 0.001, z - 0.057, p.x + width / 2, y + 0.001, z - 0.043, new M(0x77695c));
  }
  if (!rail) {
    return;
  }
  for (let offset of [-0.39, 0, 0.39]) {
    let bottom = p.add(X.scale(offset * width)).add(Z.scale(0.987));
    let top = bottom.add(new V(0, -run, rise));
    let paint = new M(0xa7a59d, 0.624);
    for (let i = 0; i < 4; i++) {
      let t = 0.03 + i * 0.317;
      let joint = bottom.add(top.sub(bottom).scale(t));
      rod(joint.sub(Z.scale(0.966)), joint.clone(), 0.018, paint, 9);
      rod(joint.sub(Z.scale(0.717)), joint.sub(Z.scale(0.666)), 0.029, new M(0x625952), 10);
    }
    for (let dz of [0, -0.234]) {
      let a = bottom.add(Z.scale(dz)),
        b = top.add(Z.scale(dz));
      rod(a.clone(), b.clone(), 0.022, paint, 12);
      rod(a.clone(), a.add(Y.scale(0.278)), 0.022, paint);
      rod(b.clone(), b.sub(Y.scale(0.265)), 0.022, paint);
      if (dz == 0) {
        rod(a.add(Y.scale(0.278)), a.add(Y.scale(0.278)).sub(Z.scale(0.234)), 0.022, paint);
        rod(b.sub(Y.scale(0.265)), b.sub(Y.scale(0.265)).sub(Z.scale(0.234)), 0.022, paint);
      }
    }
  }
}

export function residence() {
  group('New College / 45 Willcocks forecourt');
  let f = new Wall(-18.751, -1);
  slabs(160.73, 190.51, -23.42, -8.414, 0.138, 1.336, 1.305, 0xbeb5af);
  slabs(166.46, 173.64, -18.89, -13.96, 0.15, 0.553, 0.302, 0x8c8d90, 0.006, true);
  slabs(173.64, 189.17, -19.2, -9.235, 0.15, 2.824, 3.287, 0xeee4d8, 0.012);
  slabs(166.3, 173.641, -12.311, -8.411, 0.151, 3.17, 1.95, 0xded1c1);
  campusGarden(167.04, 172.766, -13.819, -10.59, 5, 0x699247);
  campusGarden(184.206, 189.78, -14.99, -10.085, 6, 0x548338);
  for (let x of [167.27, 173.56, 184.2]) {
    let y = -10.25;
    pole(x, y, 0.14, 0.732, 0.068, new M(0x606461, 0.444), 16);
    pole(x, y, 0.732, 0.793, 0.065, new M(0xd2d0c2, 1.9), 16);
    pole(x, y, 0.793, 0.823, 0.072, new M(0x464844, 0.48), 16);
    block(x - 0.071, y - 0.071, x + 0.071, y + 0.071);
  }
  for (let i = 0; i < 2; i++) {
    let x = i ? 171.17 : 166.53;
    let y0 = i ? -19.22 : -16.02;
    let count = i ? 2 : 7;
    for (let j = 0; j < count; j++) {
      for (let k = 0; k < 4; k++) {
        let y = y0 - j * 1.412,
          z = 0.14 + k * 1.087;
        B(x, y - 1.404, z, x + 0.384, y, z + 1.078, tile('grit', 2.48, 0xb6b5b1));
        for (let u of [0.225, 1.166]) {
          for (let a of [0.23, 0.84]) {
            rod(new V(x - 0.003, y - u, z + a), new V(x + 0.386, y - u, z + a), 0.016, new M(0x5d5752), 9);
          }
        }
      }
    }
  }
  B(166.539, -25.89, 0.116, 171.557, -19.433, 0.156, tile('bed', 1.673, 0x86807f));
  B(166.542, -27.295, 0.137, 171.557, -25.77, 4.549, tile('grit', 2.134, 0xbeb6ac));
  let court = new Wall(-20.817, -1);
  court.glass(166.964, 171.406, 0.017, 2.567, 4.494, 3, 0.058, anodized);
  court.glass(166.979, 168.065, 0.024, 0.153, 2.568, 1, 0.052, anodized);
  court.glass(169.991, 171.433, 0.018, 0.154, 2.569, 1, 0.052, anodized);
  court.doors(169.037, 0.011, 0.156, 0.928, 2.337, anodized);
  court.text('45 WILLCOCKS STREET', 169.042, -0.036, 3.193, 1.23, 0.091, 0.008, new M(cream));
  court.part(167.101, 171.046, 4.622, 4.989, 0.217, 3.652, new M(0x635444));
  for (let x of [167.152, 169.801]) {
    soffit(court.p(x, 1.78, 4.233), 0.716, 0.166, 0xffdfaa, 2.13);
  }
  for (let i = 0; i < 7; i++) {
    let d = 1.137 + 0.516 * i;
    court.part(166.871, 171.33, d, d + 0.086, 4.128, 4.312, new M(0x7e5335));
  }
  court.part(166.647, 171.598, 0, 5.363, 4.32, 4.49, new M(0x716354));
  B(166.5, -16.46, 0.139, 168.86, -15.978, 4.473, tile('grit', 2.2, 0xbdb9b4));
  B(169.194, -16.46, 0.139, 169.741, -15.978, 4.473, tile('grit', 2.2, 0xbdb9b4));
  B(166.502, -23.48, 4.393, 173.274, -15.93, 4.657, tile('grit', 2.24, 0x918e8d));
  block(166.5, -16.46, 169.75, -15.966);
  block(166.5, -24.78, 171.53, -20.692);
  block(166.51, -20.852, 166.894, -16.273);
  group('New College / lobby and luminous number');
  f.part(171.5, 174.45, -0.407, 8.963, 0.11, 0.166, new M(0x4b4542));
  f.part(171.55, 171.781, 0.108, 8.954, 0.139, 4.66, tile('grit', 2.4, 0xb0afab));
  f.part(171.57, 174.389, 5.95, 6.12, 0.148, 4.652, new M(0x7c6851));
  f.glass(171.54, 174.289, 0.006, 2.547, 4.571, 1, 0.072, anodized);
  f.doors(172.938, 0.002, 0.151, 0.886, 2.318, anodized);
  f.glass(171.535, 171.99, 0, 0.15, 2.567, 1, 0.045, anodized);
  f.glass(173.888, 174.32, 0, 0.15, 2.567, 1, 0.051, anodized);
  f.text('45', 172.939, -0.014, 3.692, 0.22, 0.135, 0.002, new M(0xd8deda, 0.108));
  f.text('WILLCOCKS', 172.939, -0.014, 3.521, 0.738, 0.102, 0.002, new M(0xe7e4de));
  f.text('WILLCOCKS STREET', 172.939, -0.014, 3.347, 0.703, 0.067, 0.002, new M(0xb2b6b6));
  f.part(174.297, 174.545, -0.372, 4.919, 0.143, 4.656, new M(0x262121, 0.23));
  label('45', new V(174.553, -19.404, 3.679), Y.clone(), 0.965, 0.563, 0.051, new M(0xf9dba3, 3.95));
  f.part(174.51, 188.783, 2.15, 10.32, 0.127, 1.391, tile('grit', 2.43, 0xb1aea5));
  f.part(174.496, 188.81, 9.51, 10.95, 1.389, 5.012, new M(0x584637));
  f.part(184.566, 185.314, -0.012, 9.99, 0.14, 4.68, new M(0x3a3028));
  f.part(185.254, 190.082, 4.348, 9.99, 0.14, 4.632, tile('grit', 2.47, 0xb7aea9));
  f.part(185.254, 190.083, -2.789, 4.45, 4.266, 4.651, new M(0x827f78, 0.12));
  f.col(187.378, -2.58, 0.138, 4.37, 0.481, 0.608, tile('grit', 2.471, 0xc7bfb9), 4);
  f.col(189.776, 3.84, 0.138, 4.37, 0.498, 0.608, tile('grit', 2.471, 0xb5b2b1), 4);
  f.part(185.252, 185.447, -0.11, 4.65, 0.112, 4.32, tile('terracotta', 3.1, 0xb99b92));
  for (let d of [-1.213, 2.254]) {
    soffit(f.p(187.625, d, 4.202), 0.35, 0.25, 0xffe1ae, 2.69);
    f.part(186.254, 189.668, d, d + 0.483, 0.312, 0.519, new M(0x775843));
    for (let x of [186.62, 189.42]) {
      f.part(x, x + 0.083, d, d + 0.483, 0.145, 0.312, new M(iron2));
    }
  }
  f.part(185.482, 190.149, -2.826, -2.777, 4.483, 4.831, new M(0xb1b0a7, 0.434));
  entryStairs();
  _lobby(f);
  for (let l = 0; l < 8; l++) {
    let x = 174.93 + 1.29 * l;
    let p = new V(x, -17.714 + 0.29 * (l % 2), 4.543);
    for (let j = 0; j < 3; j++) {
      let q = p.add(new V(j == 1 ? (l % 3 == 0 ? 0.577 : -0.656) : 0.037, j == 1 ? -1.36 : -2.349, 0));
      rod(p.clone(), q.clone(), 0.033, new M(0xffdfa9, 3.2), 6);
      p = q;
    }
  }
  for (let x of [174.662, 178.843, 184.341]) {
    f.col(x, -1.555, 0.147, 4.63, 0.467, 0.49, tile('grit', 2.18, 0xa49f9a), 4);
  }
  signs(f);
  f.part(171.6, 186.03, -1.606, 6.48, 4.598, 4.834, new M(0x999490));
  for (let x = 172.04; x < 185.8; x += 1.387) {
    f.part(x, x + 0.021, -1.614, 2.206, 4.558, 4.605, new M(0x494848));
  }
  for (let d of [-1.634, -0.19, 1.25]) {
    f.part(171.617, 186, d, d + 0.038, 4.522, 4.62, new M(0x58575a));
  }
  f.part(174.38, 184.99, -1.601, -1.54, 4.323, 4.583, new M(0xb1aa9d, 0.213));
  f.text('NEW COLLEGE III', 179.476, -1.645, 4.441, 4.146, 0.192, 0.035, new M(0x221f1e));
  for (let x of [176.6, 180.2, 183.5]) {
    soffit(new V(x, -17.6, 4.556), 0.44, 0.275, 0xffdea2, 2.968);
  }
  block(187.138, -16.779, 187.618, -16.171);
  block(171.17, -19.95, 171.533, -19.22);
  block(171.52, -24, 174.597, -18.215);
  block(184.527, -24, 185.58, -18.215);
  block(174.436, -17.69, 174.902, -17.169);
  block(178.61, -17.685, 179.07, -17.189);
  block(184.09, -17.68, 190.186, -17.11);
  group('New College / suspended volumes and north curtain wall');
  B(166.484, -79.572, 0.123, 190.151, -29.888, 24.675, tile('wine', 3.1, 0xc29e9d));
  f.part(166.51, 171.717, -2.821, 9.99, 4.462, 24.834, tile('wine', 3.1, 0xb2aea6));
  for (let floor = 0; floor < 7; floor++) {
    let z = 1.1 + 3.319 * floor;
    for (let j = 0; j < 16; j++) {
      let y = -24.026 - 3.469 * j;
      let h = 1.529;
      B(166.384, y - 2.07, z - 0.076, 166.529, y + 0.126, z + h + 0.074, new M(0x473d3c));
      if (j < 2) {
        B(166.49, y - 3.494, z - 1.009, 173.5, y + 0.133, z + h + 0.89, tile('wine', 2.4, 0xaca29c));
      }
      face(new V(166.149, y, z), Y.scale(-1.917), Z.scale(h), glazing(-7));
      B(166.09, y - 2.06, z - 0.075, 166.484, y + 0.146, z, new M(0x999190, 0.416));
      B(166.066, y - 0.655, z, 166.174, y - 0.598, z + h, new M(0x6e7171));
      B(166.056, y - 0.024, z, 166.163, y + 0.062, z + h, new M(0x8b8987));
      B(166.082, y - 1.945, z, 166.193, y - 1.894, z + h, new M(0x78797a));
    }
  }
  f.part(185.49, 190.155, -2.826, 9.975, 7.867, 24.781, new M(0x807c75, 0.24));
  f.part(185.49, 190.155, 1.44, 9.975, 4.469, 7.896, new M(0x645d53));
  for (let k = 0; k < 4; k++) {
    f.part(185.643 + 1.107 * k, 185.699 + 1.107 * k, -2.61, 1.417, 4.523, 7.942, new M(0x5c5b55));
    f.part(185.529 + 1.11 * k, 186.582 + 1.11 * k, -1.441, 0.68, 4.645, 5.094, new M(0x918682, 0.17));
  }
  f.part(185.485, 190.155, -2.859, -2.813, 7.834, 7.949, new M(0xc6beb3, 0.438));
  for (let k = 0; k < 7; k++) {
    let x = 185.51 + k * 0.663;
    f.part(x, x + 0.647, -2.847, -2.817, 7.961, 24.785, new M(k & 1 ? 0x767c82 : 0x828990, 0.286));
  }
  f.part(171.711, 185.498, 5.463, 10.678, 4.575, 24.4, new M(0x383234));
  let rng = new Dice(4711);
  for (let k = 0; k < 6; k++) {
    let z = 4.657 + k * 3.284;
    f.part(171.633, 185.5, -0.442, 5.479, z, z + 0.218, new M(0x7d736e));
    f.glass(171.725, 185.51, -0.563, z, z + 3.285, 11, 0.053, 0x786f66, true);
    for (let i = 0; i < 11; i++) {
      let x = 171.724 + i * 1.253;
      f.part(x, x + 0.051, -0.687, -0.464, z, z + 3.281, new M(0x71777e, 0.456));
      if (i % 3 == 0) {
        f.part(x + 0.046, x + 1.259, -0.616, -0.541, z + 1.07, z + 1.107, new M(0x788188, 0.44));
      }
      if (i % 4 != 0) {
        f.panel(
          x + 0.048,
          x + 1.235,
          0.328,
          z + 0.296,
          z + rng.sample(2.54, 3.178),
          new M(rng.pick([0x83939b, 0x76808a, 0x7f8788, 0x4a4b50, 0x6e7476])),
        );
      }
    }
    if (k == 0) {
      f.glass(185.508, 190.149, -2.858, z + 0.16, z + 3.191, 4, 0.052, 0x434548, true);
      f.part(185.501, 190.158, -2.892, -2.811, z + 0.139, z + 0.231, new M(0xb4b5b2, 0.417));
    }
    f.part(166.48, 171.715, -2.836, -2.823, z + 0.006, z + 0.042, new M(0x56393a));
  }
  place(new V(185.468, -15.929, 0), Y.scale(-1), () => {
    let w = new Wall(0, 1);
    w.glass(0.041, 4.479, -0.041, 4.81, 7.841, 4, 0.048, 0x4f5251, true);
    for (let j = 0; j < 5; j++) {
      w.part(0.032 + j * 1.114, 0.072 + j * 1.114, -0.119, 0.078, 4.816, 7.872, new M(0x6b6d6a, 0.414));
    }
    w.part(0, 4.448, -0.065, 0.107, 4.476, 4.809, new M(0x767a7e));
  });
  f.part(185.491, 190.106, -2.753, 2.484, 4.562, 4.814, tile('grit', 1.726, 0xada399));
  f.part(185.537, 190.134, -2.755, 1.508, 7.697, 7.864, new M(0x969897, 0.287));
  for (let x of [186.5, 188.76]) {
    f.part(x - 0.712, x + 0.746, -1.392, -0.781, 5.433, 5.516, new M(0x997356));
    f.part(x - 0.612, x - 0.576, -1.232, -0.818, 4.808, 5.441, new M(0x48494a));
    f.part(x + 0.579, x + 0.637, -1.232, -0.818, 4.807, 5.436, new M(0x48494a));
    soffit(f.p(x, -0.532, 7.621), 0.961, 0.152, 0xffebb4, 1.938);
  }
  B(190.151, -20.96, 4.427, 190.252, -15.96, 8.542, new M(0xc8c1b4, 0.21));
  label('NEW COLLEGE 2003', new V(190.26, -18.331, 5.058), Y.clone(), 2.99, 0.153, 0.021, new M(0x332e2b));
  for (let i = 0; i < 8; i++) {
    B(190.21, -20.96 + i * 0.619, 8.56, 190.241, -20.947 + i * 0.619, 24.742, new M(0x584d49, 0.432));
  }
  for (let i = 0; i < 10; i++) {
    let d = 22.651 + i * 4.843;
    for (let j = 0; j < 6; j++) {
      let z = 5.72 + j * 3.066;
      B(190.159, -d - 2.7, z, 190.18, -d, z + 1.91, new M(0x353136, 0.22));
      B(190.18, -d - 1.42, z, 190.226, -d - 1.38, z + 1.91, new M(0xb3a89b));
      B(190.17, -d - 2.744, z - 0.171, 190.331, -d + 0.03, z, new M(0x8f837a));
    }
  }
  B(166.391, -79.61, 24.769, 190.299, -15.884, 24.953, new M(0x716561, 0.394));
}
