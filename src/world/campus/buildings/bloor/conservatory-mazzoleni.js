// Castle Memorial Hall. The paired upper arches, blind red-brick panels
// and drum on Bloor are distinct from the long recital windows to the east.
import {
  B,
  M,
  X,
  Y,
  v,
  place,
  quad,
  tri,
  rod,
  panel,
  span,
  arch,
  row,
  lip,
  cream,
  basalt,
  brick,
  lead,
  slate,
  brass,
} from './detail.js';

const stone = new M(0x896961, 0.0216),
  lintel = new M(0xbea288, 0.0216);
const earthy = [0x8c685e, 0x966f62, 0x805e56, 0x957565, 0x987361].map((c) => new M(c, 0.0216));
const oxidised = new M(0x7c9c8b, 0.39);
function drum() {
  const centre = v(5.12, 0.01, 0);
  const point = (i, r, z) => centre.add(v(Math.sin((i * Math.PI) / 12) * r, -Math.cos((i * Math.PI) / 12) * r, z));
  for (let i = -6; i < 6; ++i) {
    const a = point(i, 2.16, 0),
      b = point(i + 1, 2.16, 0);
    const w = b.sub(a).len();
    place(a, b.sub(a).unit(), () => {
      if (i !== -2) panel(0, w, 0, 0.01, 2.795, basalt);
      panel(0, w, 0, 2.795, 5.389, stone);
      panel(0, w, 0, 6.752, 8.57, stone);
      if ([-6, -3, 0, 3].includes(i)) {
        row(0, w, 0, 5.389, 6.752, 1, 0.401, 5.459, 6.506, brick, lintel, false, 1);
        B(-0.053, -0.085, 6.484, w + 0.053, 0.082, 6.68, cream);
        B(-0.066, -0.111, 5.364, w + 0.066, 0.091, 5.497, lintel);
      } else panel(0, w, 0, 5.389, 6.752, stone);
      if (i === -2) row(0, w, 0, 0.01, 2.795, 1, 0.386, 0.591, 2.269, basalt, cream);
      for (let j = 0; j < 21; j++) {
        const h = j * 0.394 + 0.201;
        if (h > 5.05 && h < 6.9) continue;
        if (j < 6 && i === -2) continue;
        const t = (j * 7 + i + 26) % 5;
        const m = j < 6 ? basalt : earthy[t];
        const p = 0.006 + t * 0.004;
        panel(0.002, w - 0.002, -p, h, h + 0.377, m);
      }
      B(-0.022, -0.088, 8.126, w + 0.019, 0.037, 8.28, brick);
      B(-0.041, -0.144, 8.289, w + 0.045, 0.055, 8.471, lead);
    });
  }
  rod(v(5.12, 0.01, 8.451), v(5.12, 0.01, 10.975), 2.34, oxidised, 24, 0.09);
  for (let i = -6; i <= 6; i++) rod(point(i, 2.333, 8.469), point(i, 0.082, 10.984), 0.023, lead, 4);
  rod(v(5.12, 0.01, 10.925), v(5.12, 0.01, 11.353), 0.052, brass, 7, 0.018);
}
function northGable() {
  const l = -7.33,
    r = 3.12,
    axis = (l + r) / 2;
  row(l, r, 0, -0.141, 2.851, 5, 1.046, 0.519, 2.412, basalt, lintel, false, 2);
  panel(l, r, 0, 2.851, 5.636, stone);
  // Former blocked windows are clearly visible at street level in both
  // the 2005 pre-restoration photograph and KPMB's finished project.
  for (let i = 0; i < 5; i++) {
    const x = axis + (i - 2) * 1.219;
    B(x - 0.484, -0.033, 3.627, x + 0.484, 0.003, 4.848, new M(0x763826, 0.0215));
    for (const p of [-0.534, 0.534]) B(x + p - 0.081, -0.068, 3.563, x + p + 0.081, 0.06, 4.924, brick);
  }
  for (const h of [3.642, 4.893]) lip(axis - 3.22, axis + 3.22, 0, h, 0.128, lintel);
  lip(l, r, 0, 2.922, 0.175, lintel);
  panel(l, -3.245, 0, 5.636, 10.591, stone);
  panel(0.929, r, 0, 5.636, 10.591, stone);
  row(-3.245, 0.929, 0, 5.636, 10.591, 2, 1.695, 6.221, 10.217, stone, brick, true, 1);
  lip(-3.548, 1.216, 0, 6.218, 0.168, lintel);
  for (const p of [-2.201, -0.115]) arch(p, 0, 9.37, 0.969, 0.183, 0.162, brick, 18);
  // Close the shoulders of the stair tower behind its curved front.
  panel(r, 7.59, 0.06, 8.41, 10.591, stone);
  panel(7.19, 7.59, 0.01, -0.06, 8.46, stone);
  B(7.191, -0.05, -0.042, 7.591, 0.18, 8.474, stone);
  const center = 0.13;
  const peak = v(center, 0, 14.215),
    back = peak.add(Y.scale(23.333));
  tri(v(-7.33, 0, 10.591), v(7.59, 0, 10.591), peak, stone);
  tri(v(7.59, 23.333, 10.591), v(-7.33, 23.333, 10.591), back, stone);
  for (const side of [-1, 1]) {
    const a = v(center + side * 7.506, 0, 10.563);
    const b = a.add(Y.scale(23.333));
    if (side < 0) quad(a, peak, back, b, slate);
    else quad(a, b, back, peak, slate);
    rod(a, peak, 0.106, lintel, 6);
    rod(b, back, 0.083, lead, 5);
    for (let i = 0; i < 33; i++) {
      const n = v(0, ((i + 0.5) * 23.333) / 33, 0.016);
      rod(a.add(n), peak.add(n), 0.017, lead, 4);
    }
    const p = v(center + side * 7.28, -0.038, 10.422);
    rod(p, v(center, -0.038, 13.978), 0.089, stone, 5);
  }
  rod(peak, back, 0.078, lead, 6);
  // Brick oculus in the gable.
  for (let i = 0; i < 20; i++) {
    const p = (j, r, d) => v(center + r * Math.cos((j * Math.PI) / 10), -d, 11.827 + r * Math.sin((j * Math.PI) / 10));
    tri(v(center, -0.032, 11.827), p(i, 0.525, 0.032), p(i + 1, 0.525, 0.032), new M(0x6a3026, 0.0215));
    quad(p(i, 0.521, 0.04), p(i, 0.733, 0.138), p(i + 1, 0.733, 0.138), p(i + 1, 0.521, 0.04), brick);
    rod(p(i, 0.736, 0.123), p(i + 1, 0.736, 0.123), 0.041, brick, 4);
  }
  // The entrance end has a short timber ventilator on the roof ridge.
  B(-0.674, 1.505, 13.647, 0.924, 3.206, 14.87, lintel);
  for (let i = 0; i < 6; i++) B(-0.632, 1.467, 14.262 + i * 0.086, 0.881, 1.532, 14.308 + i * 0.086, lead);
  rod(v(0.13, 2.35, 14.861), v(0.13, 2.35, 16.54), 1.286, slate, 4, 0.043);
  rod(v(0.13, 2.35, 16.501), v(0.13, 2.35, 16.956), 0.054, brass, 6, 0.011);
}
function flank(w, link) {
  // The north end of the west wall meets the stone link. The ground
  // floor clears it before the upper gallery does.
  const first = link ? 2 : 0,
    firstHigh = link ? 3 : 0;
  if (link) {
    panel(0, (w * first) / 6, 0, -0.089, 2.913, basalt);
    panel(0, (w * firstHigh) / 6, 0, 2.913, 10.595, stone);
  }
  row((w * first) / 6, w, 0, -0.089, 2.913, 6 - first, 1.158, 0.447, 2.517, basalt, lintel, false, 2);
  row((w * firstHigh) / 6, w, 0, 2.913, 10.595, 6 - firstHigh, 1.703, 3.369, 8.837, stone, brick, true, 1);
  for (let i = 0; i < 6; i++) {
    const x = (w * (i + 0.5)) / 6;
    if (i >= firstHigh) B(x - 0.931, -0.112, 7.927, x + 0.931, 0.116, 8.046, lintel);
    const t = (i * w) / 6;
    B(t - 0.101, -0.097, 2.871, t + 0.101, 0.067, 10.551, stone);
    for (let j = 0; j < 17; j++) {
      const y = 3.014 + j * 0.408;
      for (const side of [-1, 1]) {
        const k = (i * 23 + j * 5 + side * j + 44) % 5;
        const a = x + side * 1.399;
        panel(a - 0.361, a + 0.361, -0.012 - k * 0.005, y, y + 0.397, earthy[k]);
      }
    }
  }
  lip(0, w, 0, 2.944, 0.152, lintel);
  lip(0, w, 0, 10.409, 0.218, brick);
  B(-0.127, -0.294, 10.515, w + 0.127, 0.089, 10.62, lead);
  for (const a of [0.148, w - 0.148]) rod(v(a, -0.155, 0.231), v(a, -0.155, 10.46), 0.061, lead, 7);
}
// The game keeps its through route between the two buildings. The
// recessed stone arch follows the photograph, but has a clear soffit
// in place of the historic closed door and front stair.
function returnArch() {
  const r = 1.344,
    spring = 2.741,
    eave = 8.347;
  const at = (j, y) => v(r * Math.cos((j * Math.PI) / 16), y, spring + r * Math.sin((j * Math.PI) / 16));
  // Flush stone paving in the passage, at the level of the existing walk.
  B(-1.318, -0.457, 0.048, 1.318, 4.719, 0.104, basalt);
  for (let j = 0; j < 7; j++)
    for (let i = 0; i < 3; i++) {
      const x = -1.31 + 0.873 * i,
        y = -0.452 + 0.738 * j;
      B(x, y, 0.098, x + 0.862, y + 0.727, 0.111, earthy[(j * 2 + i) % 5]);
    }
  for (let j = 0; j < 16; j++) {
    const a = at(j, 0),
      b = at(j + 1, 0);
    quad(b, a, v(a.x, 0, 4.628), v(b.x, 0, 4.628), stone);
    quad(a, b, at(j + 1, 4.465), at(j, 4.465), basalt);
    quad(at(j, 4.465), at(j + 1, 4.465), v(b.x, 4.465, 4.63), v(a.x, 4.465, 4.63), stone);
  }
  for (let i = 0; i < 3; i++) arch(0, 0, spring, r + i * 0.115, 0.121, 0.264 - 0.066 * i, i === 1 ? brick : stone, 18);
  for (const x of [-1.569, 1.569]) {
    B(x - 0.231, -0.024, 0.04, x + 0.231, 4.499, eave, stone);
    B(x - 0.284, -0.137, 0.083, x + 0.284, 4.574, 0.442, basalt);
    B(x - 0.249, -0.169, 2.414, x + 0.249, 4.522, 2.683, lintel);
    for (let j = 0; j < 13; j++)
      B(x - 0.224, -0.081, 0.577 + j * 0.293, x + 0.223, 0.008, 0.856 + j * 0.293, earthy[j % 5]);
  }
  B(-1.351, 0.012, 4.613, 1.351, 4.473, 6.017, stone);
  B(-1.351, 0.012, 6.003, 1.351, 4.473, eave, stone);
  B(-1.886, -0.157, eave - 0.051, 1.887, 4.567, eave + 0.163, lead);
  // Return to the old wing at the back of the small link.
  B(-1.788, 4.42, 4.523, 1.724, 9.769, eave, stone);
  B(-1.836, 4.439, eave, 1.86, 9.799, eave + 0.17, slate);
  for (const s of [-1, 1]) rod(v(1.135 * s, -0.092, 4.381), v(0, -0.141, 5.133), 0.074, lintel, 5);
  B(-0.288, 2.166, 4.034, 0.288, 2.291, 4.105, cream);
}
export function recitalHall() {
  place(v(769.65, 606.95), X.scale(-1), returnArch);
  place(v(778.99, 608.49), X.scale(-1), () => {
    northGable();
    drum();
    for (const s of [-1, 1]) place(v(s > 0 ? 7.59 : -7.33, s > 0 ? 0 : 23.33), Y.scale(s), () => flank(23.33, s > 0));
    span([7.59, 23.33], [-7.33, 23.33], (w) => {
      row(0, w, 0, -0.1, 2.922, 5, 1.021, 0.609, 2.329, basalt, lintel);
      panel(0, w, 0, 2.922, 10.595, stone);
      for (let i = 0; i < 3; i++)
        for (let j = -1; j <= 1; j++) {
          const x = (w * (i + 0.5)) / 3 + j * 0.728;
          B(x - 0.266, -0.025, 8.582, x + 0.266, 0.053, 9.399, brick);
          arch(x, 0, 9.399, 0.266, 0.122, 0.047, brick, 9);
        }
      lip(0, w, 0, 2.935, 0.143, lintel);
    });
  });
}
