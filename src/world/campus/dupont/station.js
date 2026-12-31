// A half barrel meets a quarter sphere at the end of each glazed headhouse.
// Meridians, horizontal rails and seals follow the actual glass, so the
// rounded end remains transparent when seen end-on from Spadina.
import {
  B,
  M,
  X,
  Y,
  Z,
  v,
  quad,
  tri,
  span,
  place,
  rod,
  group,
  panel,
  plate,
  perimeter,
  glazing,
  door,
  ink,
  iron,
  zinc,
  pewter,
  chalk,
  concrete,
  cream,
  lamp,
  red,
  label,
  emitter,
  ash,
  lead,
  pair,
  fern,
  slate,
} from '../buildings/axis-north/fabric.js';
import { portals, lift, yard } from './plan.js';
import { lots } from './lots.js';

const rib = new M(0xea9d20, 0.36),
  gold = new M(0xffbf3e, 0.31),
  rubber = new M(0x272425, 0.31),
  basalt = new M(0x817769, 0.0214),
  raised = new M(0xb4a795, 0.0214),
  darkGlass = new M(0xb4c7ce, -6),
  gate = new M(0x464654, 0.42),
  faceSteel = new M(0x65616a, 0.41),
  sun = new M(0x997327, 0.39),
  seafoam = new M(0x8fc1c3, -8);
const spring = 2.76,
  R = 2.23,
  end = 5.96,
  π = Math.PI;
function barrel(left) {
  const n = left < -6 ? 10 : 9;
  const at = (x, i, r = R) => v(x, -r * Math.cos((π * i) / 16), spring + r * Math.sin((π * i) / 16));
  const bond = (x, i, t, r, m) =>
    quad(at(x - t, i, r), at(x + t, i, r), at(x + t, i + 1, r), at(x - t, i + 1, r), m);
  for (let i = 0; i < 16; i++) {
    // The black gaskets are wider than the enamel straps.
    quad(at(left, i), at(end, i), at(end, i + 1), at(left, i + 1), darkGlass);
    for (let k = 0; k <= n; k++) {
      const x = left + ((end - left) * k) / n;
      bond(x, i, 0.064, R + 0.018, rubber);
      bond(x, i, 0.045, R + 0.041, rib);
      quad(
        at(x + 0.045, i, R + 0.041),
        at(x + 0.045, i, R - 0.085),
        at(x + 0.045, i + 1, R - 0.085),
        at(x + 0.045, i + 1, R + 0.041),
        sun,
      );
      quad(
        at(x - 0.045, i, R - 0.085),
        at(x - 0.045, i, R + 0.041),
        at(x - 0.045, i + 1, R + 0.041),
        at(x - 0.045, i + 1, R - 0.085),
        sun,
      );
    }
    if (i === 3 || i === 8 || i === 13) {
      quad(
        at(left, i - 0.085, R + 0.045),
        at(end, i - 0.085, R + 0.045),
        at(end, i + 0.085, R + 0.045),
        at(left, i + 0.085, R + 0.045),
        rib,
      );
    }
  }
  for (const s of pair) {
    const y = s * R;
    for (let k = 0; k <= n; k++) {
      const x = left + ((end - left) * k) / n;
      if (s === -1 && (k === 1 || k === 2)) continue;
      B(x - 0.041, y - 0.047, 0.41, x + 0.041, y + 0.047, spring, rib);
      for (const h of [0.58, 2.53]) B(x - 0.021, y - 0.057, h, x + 0.021, y + 0.057, h + 0.043, lead);
    }
    const start = s === 1 ? left : left + (3 * (end - left)) / n;
    B(start, y - 0.132, 0.1, end, y + 0.132, 0.47, basalt);
    B(start, y - 0.056, 0.45, end, y + 0.056, 0.535, rib);
    B(left, y - 0.06, spring - 0.064, end, y + 0.06, spring + 0.048, rib);
    if (s === 1) quad(v(end, y, 0.47), v(start, y, 0.47), v(start, y, spring), v(end, y, spring), darkGlass);
    else {
      panel(start, end, y, 0.47, spring, darkGlass);
      const w = start - left;
      for (const c of [left + w * 0.25, left + w * 0.75])
        door(c, y + 0.055, 0.19, w * 0.5 - 0.055, 2.15, pewter);
      B(left - 0.06, y - 0.123, 2.345, start + 0.06, y + 0.068, 2.75, ink);
      B(left - 0.06, y - 0.14, 2.731, start + 0.06, y + 0.09, 2.793, pewter);
      label('DUPONT', left + w * 0.5, y - 0.141, 2.428, 1.35, 0.193, chalk);
      for (const x of [left + 0.34, start - 0.34])
        rod(v(x, y - 0.145, 2.535), v(x, y - 0.154, 2.535), 0.091, gold, 10);
      B(left, y - 0.218, 0.13, start, y + 0.21, 0.188, ash);
    }
  }
}
function endCap(x, s) {
  const at = (i, j, r = R) =>
    v(
      x + s * r * Math.cos((π * j) / 16) * Math.cos(π * (i / 18 - 0.5)),
      s * r * Math.cos((π * j) / 16) * Math.sin(π * (i / 18 - 0.5)),
      spring + r * Math.sin((π * j) / 16),
    );
  const base = (i, h, r = R) => at(i, 0, r).add(Z.scale(h - spring));
  for (let i = 0; i < 18; i++) {
    quad(
      base(i, 0.11, R + 0.17),
      base(i + 1, 0.11, R + 0.17),
      base(i + 1, 0.47, R + 0.06),
      base(i, 0.47, R + 0.06),
      basalt,
    );
    quad(
      base(i, 0.47, R + 0.06),
      base(i + 1, 0.47, R + 0.06),
      base(i + 1, 0.47, R - 0.15),
      base(i, 0.47, R - 0.15),
      raised,
    );
    quad(base(i, 0.47), base(i + 1, 0.47), at(i + 1, 0), at(i, 0), darkGlass);
    for (const h of [0.495, spring - 0.037])
      quad(
        base(i, h - 0.04, R + 0.04),
        base(i + 1, h - 0.04, R + 0.04),
        base(i + 1, h + 0.055, R + 0.04),
        base(i, h + 0.055, R + 0.04),
        rib,
      );
    if (i % 3 === 0) {
      quad(
        base(i - 0.12, 0.5, R + 0.04),
        base(i + 0.12, 0.5, R + 0.04),
        at(i + 0.12, 0, R + 0.04),
        at(i - 0.12, 0, R + 0.04),
        rib,
      );
      for (const h of [0.58, 2.67]) rod(base(i, h, R + 0.038), base(i, h, R + 0.052), 0.022, lead, 5);
    }
    for (let j = 0; j < 8; j++) {
      quad(at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1), darkGlass);
      if (i % 3 === 0 && i > 0) {
        const a = 0.12 / Math.cos((π * j) / 16),
          b = Math.min(1, 0.12 / Math.cos((π * (j + 1)) / 16));
        quad(
          at(i - a, j, R + 0.036),
          at(i + a, j, R + 0.036),
          at(i + b, j + 1, R + 0.036),
          at(i - b, j + 1, R + 0.036),
          rib,
        );
      }
      if (j === 4)
        quad(
          at(i, j - 0.086, R + 0.036),
          at(i + 1, j - 0.086, R + 0.036),
          at(i + 1, j + 0.086, R + 0.036),
          at(i, j + 0.086, R + 0.036),
          gold,
        );
    }
  }
}
function headhouse({ x, y, sign, left }) {
  const nw = sign === 1;
  group(nw ? '杜邦站西北玻璃穹廊 · Dupont Station NW' : '杜邦站东南玻璃穹廊 · Dupont Station SE');
  place(v(x, y), X.scale(sign), () => {
    barrel(left);
    endCap(end, 1);
    if (nw)
      place(v(left, 0), Y, () => {
        panel(-R, R, 0, 0.16, spring, raised);
        for (let i = 0; i < 16; i++) {
          const p = (j) => v(R * Math.cos((j * π) / 16), 0, spring + R * Math.sin((j * π) / 16));
          tri(v(0, 0, spring), p(i), p(i + 1), raised);
        }
        B(-1.02, -0.054, 0.32, 1.57, 0.041, 2.16, ink);
        panel(-0.96, 1.51, -0.06, 0.37, 2.1, cream);
        for (let i = 0; i < 7; i++)
          panel(-0.87, 0.51 + i * 0.12, -0.065, 1.74 - i * 0.176, 1.8 - i * 0.176, i === 0 ? red : iron);
      });
    else endCap(left, -1);
    // The moving stairs disappear below the closed street-level model.
    B(left + 0.07, -2.2, 0.11, 5.97, 2.2, 0.175, raised);
    B(-2.73, -1.93, 0.175, 6.19, 1.93, 0.208, lead);
    for (let j = 0; j < 14; j++) B(-2.71 + j * 0.279, -1.69, 0.207, -2.48 + j * 0.279, 1.69, 0.221, zinc);
    for (const l of [-1.85, -0.61, 0.61, 1.85]) {
      B(-2.66, l - 0.079, 0.18, -0.796, l + 0.079, 1.185, pewter);
      B(-2.64, l - 0.08, 1.184, -0.796, l + 0.08, 1.256, rubber);
      rod(v(-2.6, l, 1.087), v(-2.7, l, 1.087), 0.166, ink, 9);
      quad(v(-0.8, l, 0.21), v(1.14, l, 0.21), v(-0.8, l, 1.19), v(-0.8, l, 1.19), pewter);
      rod(v(-0.8, l, 1.215), v(1.22, l, 0.21), 0.051, rubber, 6);
    }
    for (const k of [-3.65, 0, 3.65]) {
      rod(v(k, 0, 4.42), v(k, 0, 4.95), 0.026, iron, 5);
      rod(v(k, 0, 4.33), v(k, 0, 4.53), 0.179, lead, 10);
      rod(v(k, 0, 4.27), v(k, 0, 4.33), 0.137, lamp, 10);
    }
    emitter(v(-1.88, 0, 3.28), 6.6, 35, 0xffcd89, 2);
    // Enamel winged marker and independent transit information upright.
    const a = 2.11;
    B(a - 0.045, -2.64, 2.92, a + 0.045, -2.02, 3.038, zinc);
    B(a - 0.46, -2.68, 2.98, a + 0.46, -2.59, 3.41, red);
    for (const t of pair)
      for (let j = 0; j < 3; j++) {
        const span = 0.88 - 0.091 * j;
        B(a + span * t, -2.68, 3.36 - 0.093 * j, a + 0.439 * t, -2.611, 3.401 - 0.093 * j, red);
      }
    label('TTC', a, -2.69, 3.082, 0.806, 0.228, chalk);
    B(left + 0.38, -3.51, 0.138, left + 1.11, -3.308, 2.726, pewter);
    panel(left + 0.435, left + 1.05, -3.52, 0.428, 2.23, slate);
    rod(v(left + 0.746, -3.514, 2.487), v(left + 0.746, -3.54, 2.487), 0.172, gold, 14);
    label('I', left + 0.746, -3.555, 2.386, 0.063, 0.181, iron);
    for (let j = 0; j < 5; j++) {
      panel(left + 0.518, left + 0.983, -3.523, 2.038 - j * 0.295, 2.069 - j * 0.295, j === 1 ? red : chalk);
      panel(left + 0.518, left + 0.863, -3.523, 1.974 - j * 0.295, 1.985 - j * 0.295, pewter);
    }
    for (let j = 0; j < 4; j++) {
      const x = 1.22 + 1.25 * j;
      rod(v(x, -3.23, 0.158), v(x, -3.23, 0.97), 0.039, zinc, 6);
      const p = (k) => v(x + 0.39 * Math.cos((π * k) / 5), -3.23, 0.64 + 0.39 * Math.sin((π * k) / 5));
      for (let k = 0; k < 10; k++) rod(p(k), p(k + 1), 0.029, iron, 4);
    }
  });
}
function elevator() {
  group('杜邦站东侧无障碍电梯 · Spadina east lift');
  const [a, b, c, d] = lift;
  perimeter(lift, (w, i) => {
    if (i === 1) {
      door(w / 2, 0.122, 0.19, 1.67, 2.24, pewter);
      for (const s of pair) {
        const mid = w * 0.5 + s * 0.419;
        B(mid - 0.415, 0.15, 0.19, mid + 0.415, 0.226, 2.48, zinc);
        panel(mid - 0.16, mid + 0.16, 0.139, 0.76, 1.94, slate);
      }
      B(0.89, -0.06, 2.421, w - 0.89, 0.13, 2.869, ink);
      label('DUPONT', w / 2, -0.072, 2.525, 1.08, 0.18);
      B(0.64, -0.08, 1.03, 0.813, 0.03, 1.33, ink);
    }
    panel(0, w, 0.05, 0.138, 3.05, glazing(-8));
    for (let k = 0; k < 4; k++)
      B((w * k) / 4 - 0.054, -0.059, 0.132, (w * k) / 4 + 0.054, 0.114, 3.14, pewter);
    for (const z of [0.17, 2.52, 3.02]) B(0, -0.07, z, w, 0.093, z + 0.112, zinc);
    for (let j = 0; j < 4; j++) {
      const p = (k) => v((w * k) / 4, -0.02, 3.14),
        peak = v(w / 2, w / 2, 4.22);
      tri(p(j), p(j + 1), peak, seafoam);
      if (!j || j === 2) rod(p(j), peak, 0.052, pewter, 5);
    }
  });
  B(134.02, 1554.32, 0.17, 136.68, 1557.28, 3.02, ash);
  for (let j = 0; j < 9; j++) B(134.87, 1554.82 + j * 0.247, 3.025, 135.67, 1554.958 + j * 0.247, 3.16, iron);
  emitter(v(136.88, 1555.8, 2.7), 3.5, 13, 0xffddba, 2);
}
function plantGate() {
  group('杜邦站配电院门 · Dupont transformer court');
  for (const id of [358893, 358895]) {
    const [h, ring] = lots[id];
    plate(ring, h, lead);
    perimeter(ring, (w) => {
      panel(0, w, 0, 0.124, h, concrete);
      B(0, -0.069, h - 0.19, w, 0.21, h + 0.085, zinc);
    });
  }
  plate(yard, 0.17, ash);
  perimeter(yard, (w, i) => {
    const height = i === 1 ? 5.13 : 4.97;
    B(0, 0, 0.11, w, 0.47, height, raised);
    for (let x = 0.284; x < w; x += 1.21) {
      B(x - 0.007, -0.019, 0.26, x + 0.007, 0.008, height - 0.018, ash);
      for (const z of [0.84, 2.14, 3.63, 4.62])
        panel(x + 0.09, Math.min(x + 0.125, w), -0.025, z, z + 0.044, lead);
    }
    if (i !== 1) return;
    const c = w * 0.5;
    B(0.98, -0.1, 0.17, w - 0.98, 0.22, 5.43, gate);
    for (let i = 0; i < 18; i++) {
      const x = 1.096 + (i * (w - 2.192)) / 17;
      B(x - 0.044, -0.222, 0.19, x + 0.044, -0.105, 5.39 + (i < 3 || i >= 15 ? 0.45 : 0), faceSteel);
    }
    rod(v(c, -0.234, 2.452), v(c, -0.36, 2.452), 2.317, ink, 40);
    rod(v(c, -0.35, 2.452), v(c, -0.43, 2.452), 2.247, faceSteel, 40);
    for (let i = 0; i < 25; i++) {
      const p = (j) => v(c + 0.375 * Math.sin(π * j * 0.167), -0.455, 0.21 + (j * 4.484) / 25);
      rod(p(i), p(i + 1), 0.064, ink, 5);
    }
    for (const s of pair) {
      const x = c + s * 3.445;
      rod(v(x, 0.02, 2.42), v(x, -0.21, 2.42), 0.51, iron, 14);
      rod(v(x, -0.22, 2.42), v(x, -0.27, 2.42), 0.275, lamp, 14);
      B(x - 0.297, -0.081, 1.42, x + 0.29, 0.01, 1.63, chalk);
      B(x - 0.277, -0.096, 1.54, x + 0.27, -0.08, 1.61, red);
      emitter(v(x, -0.46, 2.428), 3.6, 12, 0xffd09f, 2);
    }
  });
  for (let x = 96.42; x < 102.9; x += 1.15) {
    B(x, 1597.98, 0.18, x + 0.068, 1598.05, 2.383, iron);
    B(x, 1600.47, 0.18, x + 0.068, 1600.56, 2.383, iron);
    B(x, 1597.95, 2.35, x + 0.068, 1600.6, 2.42, zinc);
    B(x + 0.31, 1598.65, 0.17, x + 0.35, 1599.51, 0.73, iron);
  }
  B(96.17, 1597.82, 2.42, 102.52, 1600.72, 2.51, pewter);
}
function shelter() {
  group('杜邦换乘站 · Dupont bus shelter');
  place(v(111.36, 1594.72), Y.scale(-1), () => {
    panel(0, 4.18, 0.076, 0.318, 2.326, glazing(-8));
    for (let x of [0, 1.927, 4.18]) {
      B(x - 0.048, -0.047, 0.145, x + 0.048, 0.104, 2.43, iron);
      B(x - 0.048, 1.41, 0.145, x + 0.048, 1.51, 2.43, iron);
    }
    B(0, -0.083, 2.13, 4.18, 0.043, 2.348, iron);
    label('DUPONT ST', 2.17, -0.094, 2.164, 1.41, 0.121);
    for (let i = 0; i < 6; i++) {
      const a = (j) => v(-0.21, -0.38 + 0.37 * j, 2.341 + 0.306 * Math.sin((π * j) / 6));
      const p = a(i),
        q = a(i + 1);
      quad(p, p.add(X.scale(4.56)), q.add(X.scale(4.56)), q, seafoam);
      for (const x of [0, 2.06, 4.16]) rod(p.add(X.scale(x)), q.add(X.scale(x)), 0.039, zinc, 5);
    }
    for (const x of [1.19, 2.47]) B(x, 0.31, 0.158, x + 0.097, 0.668, 0.584, iron);
    B(0.89, 0.237, 0.584, 2.84, 0.74, 0.655, pewter);
    B(2.947, -0.165, 0.296, 4.15, 0.096, 2.131, slate);
    panel(3.04, 4.08, -0.17, 0.399, 2.04, chalk);
    for (let i = 0; i < 6; i++)
      panel(3.12, 3.96, -0.174, 1.842 - i * 0.213, 1.881 - i * 0.213, [iron, gold, red, fern, iron, slate][i]);
  });
}
export function station() {
  for (const p of portals) headhouse(p);
  elevator();
  plantGate();
  shelter();
}

export { station as previewSelection };
