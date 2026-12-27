// Physics Laboratory (Darling & Pearson). The base has a rock-faced
// basement under a banded ashlar storey. Brick and buff trim above.
import { M } from '../../../../engine/geometry/context.js';
import { rod } from '../../core/geometry.js';
import { reveal } from '../reveals.js';
import { glazing, shopPane } from '../interiors.js';
import { emitter } from '../design.js';

export const mortar = new M(0x796e60, 0.0213),
  brown = new M(0xb09871, 0.0215),
  smooth = new M(0xbaa786, 0.0212),
  block = new M(0xc2b299, 0.0212),
  trim = new M(0xd0c4ae, 0.0212),
  chalk = new M(0xded7c6, 0.0212),
  white = new M(0xcecbc0, 0.2),
  metal = new M(0x61635b, 0.4),
  drip = new M(0x766856, 0.0212),
  oak = new M(0x573625, 0.0218),
  leaf = new M(0x44291f, 0.0218);
const brass = new M(0xa08759, 0.486),
  patina = new M(0x725b3c, 0.412);
export const quarry = [0x938472, 0x867866, 0xa39582, 0x958c7f, 0xa08d76].map((t) => new M(t, 0.0216));

export function rustication(f, l, r, z, h) {
  if (h <= z || r - l < 0.01) return;
  f.panel(l, r, z, h, -0.019, mortar);
  const stop = Math.min(2.407, h);
  for (let i = 0; i < 6; i++) {
    const a = Math.max(z, -0.117 + i * 0.42),
      b = Math.min(stop, 0.289 + i * 0.42);
    if (b - a < 0.012) continue;
    const n = Math.max(1, Math.ceil((r - l) / 1.19));
    let x = l;
    for (let k = 0; k < n; k++) {
      const t = k + 1 === n ? r : l + ((r - l) * (k + 1 + (i % 2 ? 0.217 : -0.153))) / n;
      const hash = (i * 17 + k * 3 + Math.abs(Math.round(f.o.y * 3 + l * 17))) % 11;
      f.ledge(x + 0.008, t - 0.008, a, b, -0.038, 0.052 + hash * 0.004, quarry[hash % 5]);
      x = t;
    }
  }
  if (h > 2.385 && z < 2.576) f.ledge(l, r, Math.max(2.385, z), Math.min(h, 2.576), -0.064, 0.213, trim);
  for (let i = 0; i < 7; i++) {
    const u = 2.574 + i * 0.524;
    f.ledge(l, r, Math.max(u, z), Math.min(h, u + 0.503), -0.032, 0.061, i % 3 === 1 ? smooth : block);
  }
}

// Windows are cut out of each individual course. The raised sash
// bars remain in front of the glass even at grazing incidence.
export function sash(f, c, r, z, h, tall = false, plain = false) {
  const a = c - r,
    b = c + r;
  reveal(f, a, b, z, h, {
    divisions: 2,
    depth: tall ? 2.31 : 1.37,
    frame: white,
    plane: -0.203,
    transom: 0,
    blind: false,
  });
  const cols = tall ? 6 : 4,
    rows = tall ? 9 : h - z > 1.8 ? 5 : 3;
  for (let i = 1; i < cols; i++) {
    const x = a + (2 * r * i) / cols,
      s = i === cols / 2 ? 0.034 : 0.012;
    f.ledge(x - s, x + s, z, h, -0.19, -0.119, white);
  }
  for (let j = 1; j < rows; j++) {
    const t = z + ((h - z) * j) / rows;
    const s = j === Math.floor(rows * 0.5) || j === rows - 2 ? 0.033 : 0.011;
    f.ledge(a, b, t - s, t + s, -0.186, -0.114, white);
  }
  for (const x of [a - 0.049, b - 0.017]) f.ledge(x, x + 0.066, z - 0.017, h + 0.018, -0.211, -0.011, white);
  // Interior stool, radiator, ceiling and light fixture.
  const rear = tall ? -2.42 : -1.505;
  f.ledge(a + 0.13, b - 0.13, z + 0.085, z + 0.44, rear, rear + 0.157, block);
  f.ledge(a + 0.107, b - 0.107, z + 0.441, z + 0.481, rear, rear + 0.216, white);
  f.ledge(a + 0.129, b - 0.129, h - 0.174, h - 0.112, rear + 0.329, rear + 0.534, new M(0xdab785, -1.29));
  f.ledge(a - 0.19, b + 0.19, z - 0.158, z + 0.017, -0.239, 0.285, trim);
  f.ledge(a - 0.214, b + 0.214, z - 0.046, z + 0.048, 0.12, 0.347, chalk);
  for (const x of [a - 0.146, b]) {
    f.ledge(x, x + 0.146, z + 0.039, h + 0.113, -0.088, 0.125, block);
    if (!plain) f.ledge(x + 0.03, x + 0.124, z + 0.034, h + 0.127, 0.116, 0.161, trim);
  }
  f.ledge(a - 0.151, b + 0.151, h - 0.002, h + 0.159, -0.164, 0.144, block);
  if (plain) return;
  f.ledge(a - 0.203, b + 0.203, h + 0.139, h + 0.203, -0.068, 0.231, chalk);
  if (tall) {
    f.ledge(a - 0.223, b + 0.223, h + 0.191, h + 0.499, -0.109, 0.214, trim);
    f.ledge(a - 0.283, b + 0.283, h + 0.492, h + 0.574, 0.07, 0.362, smooth);
    f.ledge(a - 0.322, b + 0.322, h + 0.57, h + 0.684, -0.03, 0.479, chalk);
    for (const x of [a - 0.041, b - 0.164]) {
      f.ledge(x, x + 0.226, z - 0.481, z - 0.133, -0.031, 0.238, block);
      f.ledge(x - 0.058, x + 0.275, z - 0.275, z - 0.146, 0.146, 0.334, trim);
    }
  }
}

export function oakDoor(f, c, r, z, h, glazed) {
  const a = c - r,
    b = c + r;
  // Recess is continuous through the projecting stone doorcase.
  for (const x of [a - 0.19, b]) {
    f.ledge(x, x + 0.19, z, h + 0.061, -0.494, 0.194, block);
    f.ledge(x + 0.03, x + 0.148, z, h + 0.061, 0.186, 0.242, trim);
  }
  f.ledge(a - 0.215, b + 0.215, h, h + 0.362, -0.511, 0.237, trim);
  f.ledge(a - 0.268, b + 0.268, h + 0.341, h + 0.479, -0.128, 0.341, chalk);
  f.ledge(a - 0.06, b + 0.06, z - 0.079, z + 0.01, -0.5, 0.26, smooth);
  const panelTop = glazed ? z + 0.827 : h - 0.48;
  const small = glazed ? z + 0.812 : h - 0.441;
  reveal(f, a, b, small, h, {
    plane: -0.381,
    glass: glazing(shopPane),
    frame: oak,
    depth: 2.238,
    divisions: 2,
    blind: false,
    sill: false,
  });
  f.ledge(a, b, z, panelTop, -0.507, -0.342, oak);
  for (const x of [a, c - 0.041, b - 0.076]) f.ledge(x, x + 0.08, z, h, -0.403, -0.263, leaf);
  for (const x of [a, c]) {
    const rows = glazed ? 1 : 3;
    for (let j = 0; j < rows; j++) {
      const k = (panelTop - z) / rows;
      f.ledge(x + 0.103, x + r - 0.108, z + j * k + 0.085, z + (j + 1) * k - 0.081, -0.36, -0.302, leaf);
      f.ledge(x + 0.155, x + r - 0.163, z + j * k + 0.147, z + (j + 1) * k - 0.143, -0.308, -0.275, oak);
    }
    if (glazed)
      for (let k = 1; k < 4; k++)
        f.ledge(
          x,
          x + r,
          small + (k * (h - small)) / 4 - 0.024,
          small + (k * (h - small)) / 4 + 0.024,
          -0.381,
          -0.302,
          oak,
        );
  }
  for (const x of [c - 0.137, c + 0.137]) {
    for (const t of [z + 0.942, z + 1.363]) rod(f.at(x, t, -0.355), f.at(x, t, -0.149), 0.022, brass, 7);
    rod(f.at(x, z + 0.906, -0.149), f.at(x, z + 1.392, -0.149), 0.031, brass, 8);
  }
  f.ledge(a, b, h - 0.084, h, -0.421, -0.288, oak);
  f.ledge(a, b, small - 0.046, small + 0.046, -0.457, -0.271, leaf);
  if (!glazed) {
    // The original entrances are still closed against the lawn. A short
    // stone threshold is visible under each leaf in the ACO street view.
    f.ledge(a - 0.24, b + 0.24, 0.047, 0.126, -0.12, 0.667, block);
    for (const x of [a, c]) {
      f.ledge(x + 0.045, x + r - 0.045, z + 0.011, z + 0.137, -0.337, -0.287, brass);
      for (const t of [0.054, 0.921]) {
        const bar = x + r * t;
        f.ledge(bar - 0.014, bar + 0.014, small, small + 0.36, -0.382, -0.321, leaf);
      }
    }
    for (const x of [c - 0.137, c + 0.137]) {
      f.ledge(x - 0.058, x + 0.058, z + 0.798, z + 1.428, -0.341, -0.253, patina);
      for (const t of [z + 0.942, z + 1.363]) rod(f.at(x, t, -0.26), f.at(x, t, -0.233), 0.043, brass, 10);
      for (const d of [-0.038, 0.038])
        for (const t of [z + 0.822, z + 1.403]) rod(f.at(x + d, t, -0.256), f.at(x + d, t, -0.246), 0.008, brass, 6);
    }
    for (const x of [a + 0.047, b - 0.047])
      for (const t of [z + 0.387, z + 1.619, z + 2.597])
        rod(f.at(x, t, -0.254), f.at(x, t + 0.171, -0.254), 0.024, patina, 7);
    emitter(f.at(c, h - 0.119, -0.05), 3.5, 3.2, 0xffdcab, 1);
  }
  if (glazed) emitter(f.at(c, h - 0.2, 0.656), 4.7, 7.4, 0xffdea6, 1);
}
