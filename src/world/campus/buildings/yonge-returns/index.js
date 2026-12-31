import { samPorches } from './sam-tile.js';
import { laneWalls } from '../yonge-north/lane-walls.js';
import { casaThree } from './casa-three.js';
import { price, priceName } from './price.js';
import { walker, walkerWall, walkerRoof } from './walker.js';
import { club } from './club.js';
import { finish, slopeRoof } from './pitch.js';
import { kerr } from './kerr.js';
import { ponds } from './pond.js';
import { weathering } from './roof.js';
import { instituteWall, instituteRoof } from './institutes.js';
import { park } from './wellesley.js';
import { rise } from '../../../../simulation/campus/yonge-profile.js';
import {
  v,
  B,
  X,
  M,
  panel,
  plate,
  perimeter,
  place,
  group,
  quad,
  rod,
  plant,
  grille,
  zinc,
  ash,
  slate,
  lead,
  cream,
  linen,
  stone,
  clay,
  brown,
  claret,
  concrete,
  ironstone,
  iron,
  sand,
  brick,
  glazing,
} from '../axis-north/fabric.js';
import { lots, surveyKey } from './lots.js';
import { hasEastBuilding } from '../quad/east/claims.js';
import { backStreets } from './road.js';
import { high } from './high.js';
import { low } from './low.js';
const gravel = new M(0x78746a, 0.0214),
  tar = new M(0x474647, 0.0219),
  verdigris = new M(0x54746e, 0.43);
const buff = new M(0xcbaf81, 0.0215),
  soot = new M(0x5c4138, 0.0215);
function wallFor(oid, kind, mat, name) {
  if (name.includes('Kerr Hall')) return buff;
  if (name.includes('Fire Station') || name.includes('Public Library')) return brick;
  if (mat === 'stone') return stone;
  if (mat === 'brick') return [clay, brick, claret, brown][oid % 4];
  if (mat === 'plaster') return linen;
  if (name.includes('George Drew')) return sand;
  if (kind === 'flats') return [sand, stone, ironstone, concrete, linen, clay][oid % 6];
  if (kind === 'works' || kind === 'service') return [concrete, brown, ironstone, ash][oid % 4];
  return [claret, brick, buff, brown, sand, clay, soot, linen][oid % 8];
}
function roofscape(q, p) {
  const {
    h,
    kind,
    roof: [x, y, r],
    oid,
    name,
    wall,
  } = q;
  if (walker(oid)) {
    plate(p, h, tar);
    walkerRoof(q);
    return;
  }
  if (slopeRoof(q, p)) return;
  const house = kind === 'bay';
  const material = house ? slate : h > 48 ? gravel : oid % 2 ? ash : tar;
  plate(p, h, q.cover || material);
  if (instituteRoof(q)) return;
  weathering(q, p);
  // The clearance circle is from the clipped, non-convex roof, after
  // removing penthouses that are already in the municipal height surface.
  // The major axis follows the longest edge of the measured roof.
  const long = p
    .map(([a, b], i) => [p[(i + 1) % p.length][0] - a, p[(i + 1) % p.length][1] - b])
    .sort((a, b) => Math.hypot(...b) - Math.hypot(...a))[0];
  const axis = v(long[0], long[1]).scale(1 / Math.hypot(...long));
  place(v(x, y, h), axis, () => {
    const key = name.includes('Public Library');
    if (house || key) {
      const d = Math.min(3.38, r * 0.81);
      if (key) {
        const a = verdigris;
        for (const s of [-1, 1]) {
          quad(
            v(-0.65 * d, d * s, 0),
            v(0.65 * d, d * s, 0),
            v(0.65 * d, 0, 0.44 * d),
            v(-0.65 * d, 0, 0.44 * d),
            a,
          );
          quad(
            v(0.65 * d * s, -d, 0),
            v(0.65 * d * s, d, 0),
            v(0.65 * d * s, 0, 0.44 * d),
            v(0.65 * d * s, 0, 0.44 * d),
            wall,
          );
        }
        rod(v(-0.68 * d, 0, 0.44 * d), v(0.68 * d, 0, 0.44 * d), 0.082, lead, 6);
      }
      const z = key ? 0.45 * d + 0.27 : 0.72;
      B(-0.296, 0.23 * d, 0, 0.296, 0.23 * d + 0.37, z, wall);
      B(-0.349, 0.23 * d - 0.043, z, 0.349, 0.23 * d + 0.419, z + 0.09, stone);
      for (const x of [-0.17, 0.17])
        rod(v(x, 0.23 * d + 0.16, z + 0.06), v(x, 0.23 * d + 0.16, z + 0.32), 0.103, clay, 8);
      return;
    }
    const u = Math.min(6.7, r * 0.72);
    if (r > 5.32) {
      const t = Math.min(u * 0.74, 2.86);
      B(-u * 0.91, -u * 0.57, 0, u * 0.23, u * 0.58, t, concrete);
      B(-u * 0.94, -u * 0.61, t, u * 0.26, u * 0.61, t + 0.134, zinc);
      grille(-u * 0.83, 0.14 * u, -u * 0.591, 0.19, t - 0.23);
      for (let i = -2; i <= 2; i++) B(i * u * 0.267, -u, 0.008, i * u * 0.267 + 0.04, -u * 0.65, 0.04, lead);
      if (h > 63) {
        const m = 1.16 + u * 0.49;
        rod(v(-0.58 * u, 0, t), v(-0.58 * u, 0, t + m), 0.052, iron, 7);
        B(-0.61 * u, -0.16, t + m - 0.89, -0.55 * u, 0.16, t + m, cream);
      }
    }
    if (r > 3.48) {
      const start = r > 5.32 ? u * 0.31 : -u * 0.72;
      plant(
        start,
        -0.58 * u,
        0.014,
        Math.min(0.636 * u, 2.61),
        u * 0.91,
        0.48 + 0.078 * u,
        oid % 3 ? linen : ash,
      );
      const w = r > 5.32 ? -0.92 * u : 0.24 * u;
      B(w, 0.67 * u, 0, 0.88 * u, 0.95 * u, 0.174, zinc);
      for (let t = w + 0.13; t < 0.85 * u; t += 0.662)
        B(t, 0.649 * u, 0.17, t + 0.03, 0.964 * u, 0.207, lead);
    } else {
      B(-0.63 * u, -0.41 * u, 0, 0.63 * u, 0.31 * u, 0.18, iron);
      for (const s of [-1, 1]) {
        const t = s * 0.313 * u;
        B(t - 0.278 * u, -0.36 * u, 0.18, t + 0.278 * u, 0.26 * u, 0.236, glazing());
      }
    }
    if (oid % 4 !== 0 || r < 5)
      for (const x of [-0.19, 0.19]) {
        rod(v(x, -u * 0.83, 0.004), v(x, -u * 0.83, 0.51), 0.096, zinc, 8);
        rod(v(x, -u * 0.83, 0.49), v(x, -u * 0.83, 0.59), 0.144, iron, 8);
      }
  });
}
export function yongeReturns(selection = '') {
  if (!selection || selection.startsWith('Yonge St / ')) backStreets();
  if (!selection || selection.includes('McGregor')) park();
  if (!selection || selection === priceName) price();
  ponds(selection);
  kerr(selection);
  for (const [row, [oid, p, h, levels, kind, main, exposure, roof, street, name, mat]] of lots.entries()) {
    if ([141795,141970,142186,142187,142188,142189,142190,142192,142193,142194,142195,142198,142199,142200,142201,142202,142203,142204,142205,142206,142429,142436,142441,142447,142448,142449,142452,142455,142456,142457,142458,142460,142464,142471,142472,142474,142478,142480,142481,142482,142483,142484,142486,142491,142496,142502,142503,142504,142508,142510,142512,142513,142514,142515,142516].includes(oid) || hasEastBuilding(oid)) continue; // Bell Trinity, Holy Trinity and CF
    const key = surveyKey(row);
    const tag = 'Yonge / ' + street + ' / ' + (name || kind) + ' • ' + oid + '-' + (key + 1);
    if (selection && tag !== selection) continue;
    group(tag);
    const evidence = finish(key, oid, mat);
    const wall = evidence.paint || wallFor(oid, kind, mat, name),
      q = { oid, h, levels, kind, roof, name, mat, wall, ...evidence };
    const porch = samPorches.get(oid);
    const tall = ['flats', 'tower', 'office', 'wrap'].includes(kind);
    place(v(0, 0, porch?.base ?? rise(roof[1])), X, () => {
      if (oid === 170118) return casaThree(p);
      perimeter(p, (w, i) => {
        const exposed = exposure[i];
        if (walker(oid)) walkerWall(oid, w, i, h, exposed);
        else if (exposed < 0 || w < 1.29) panel(0, w, 0, -2, h, wall);
        else if (!instituteWall(w, q, exposed, i)) {
          if (tall && h > 6) high(w, q, exposed, i === main, i);
          else low(w, q, exposed, i === main, i);
        }
        if (w > 0.27) {
          B(-0.017, -0.065, h - 0.029, w + 0.017, 0.109, h + 0.118, tall ? iron : stone);
          if (w > 2.3) B(-0.018, -0.09, h + 0.11, w + 0.018, 0.13, h + 0.172, zinc);
        }
      });
      roofscape(q, p);
      if (oid === 171479) club();
    });
    laneWalls(oid, p);
  }
}
export function previewSelection(name) {
  yongeReturns(name);
}
