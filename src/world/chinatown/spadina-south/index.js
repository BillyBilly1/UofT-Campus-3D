import {peterEast} from './peter20.js';
import {peterWalk} from './peter-walk.js';
import { communityRoof } from './grange-court.js';
import { squareRoof } from './square.js';
import { equipment } from './roofs.js';
import { cameron } from './cameron.js';
import { yards } from './yards.js';
import { grounds } from './forecourts.js';
import { Vector2, ShapeUtils } from 'three';
import { group } from '../../../engine/geometry/context.js';
import { M, v, B, quad, section, panel, pole, iron, zinc, cast, slate, tin } from './kit.js';
import { lots } from './plan.js';
import { fronts } from './frontages.js';
import { elevation } from './elevations.js';
import { plaza, roofWork } from './landmark.js';
import { works } from './projects.js';

function contains(ring, x, y) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [ax, ay] = ring[i],
      [bx, by] = ring[j];
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside;
  }
  return inside;
}
const detailRoof = new Set([140869, 140689, 141419, 140854]);
function roof(id, ring, h, base) {
  const p = ring.map((a) => new Vector2(...a)),
    t = ShapeUtils.triangulateShape(p, []);
  const mat = new M(
    [140695, 140696, 140689, 141419, 140882, 141455, 141458, 140939, 140838, 140854, 140391].includes(id)
      ? 0xb4aea3
      : base
        ? 0x827f75
        : 0x665f59,
    0.137,
  );
  let best = 0,
    cx,
    cy;
  for (const [i, j, k] of t) {
    const a = v(...ring[i], h),
      b = v(...ring[j], h),
      c = v(...ring[k], h);
    quad(a, b, c, c, mat);
    const u = b.sub(c).len(),
      s = c.sub(a).len(),
      r = a.sub(b).len();
    const radius = b.sub(a).cross(c.sub(a)).z / (u + s + r);
    if (radius > best) {
      best = radius;
      cx = (a.x * u + b.x * s + c.x * r) / (u + s + r);
      cy = (a.y * u + b.y * s + c.y * r) / (u + s + r);
    }
  }
  if (squareRoof(id, h) || communityRoof(id, h)) return;
  if (!base && equipment(id, h)) return;
  if (detailRoof.has(id)) return roofWork(id, h);
  if (base || best < 1.38) return;
  const w = Math.min(best * 0.603, 2.03),
    l = cx - w,
    r = cx + w;
  if (h < 10.91 && w < 1.71) {
    const brick = new M(0x8d513f, 0.0215);
    B(cx - 0.341, cy - 0.226, h - 0.027, cx + 0.306, cy + 0.235, h + 1.364, brick);
    B(cx - 0.384, cy - 0.273, h + 1.355, cx + 0.368, cy + 0.269, h + 1.456, cast);
    for (let u of [-0.16, 0.16]) pole(cx + u, cy, h + 1.447, h + 1.766, 0.099, iron, 7);
  } else {
    B(l - 0.126, cy - 0.944, h - 0.021, r + 0.126, cy + 0.942, h + 0.137, iron);
    B(l, cy - 0.835, h + 0.125, r, cy + 0.83, h + 0.927, zinc);
    for (let j = 0; j < 6; j++)
      panel(l + 0.094, r - 0.076, cy - 0.841, h + 0.24 + j * 0.088, h + 0.284 + j * 0.088, slate);
    for (let x of [cx - w * 0.456, cx + w * 0.456]) {
      pole(x, cy, h + 0.917, h + 0.987, Math.min(0.53, w * 0.417), tin, 10);
      pole(x, cy, h + 0.983, h + 0.998, Math.min(0.45, w * 0.372), iron, 10);
    }
  }
}
function streetSide(x, y, north, east) {
  if ((Math.abs(east) > 0.73 && x > -114 && x < -57) || (Math.abs(east) > 0.73 && x > 45 && x < 84)) return true;
  return Math.abs(north) > 0.73 && [-128, -242, -339, -413, -490].some((p) => Math.abs(y - p) < 18);
}
function parcel([id, h, base, ring, title]) {
  group(
    title ||
      '士巴丹拿南段 ' +
        (base ? '屋顶构件 ' : '侧翼与街巷 ') +
        id +
        ' · South Spadina ' +
        (base ? 'roof plant ' : 'return ') +
        id,
  );
  roof(id, ring, h, base);
  for (let k = 0; k < ring.length; k++) {
    const a = v(...ring[k]),
      b = v(...ring[(k + 1) % ring.length]);
    const north = (a.x - b.x) / b.sub(a).len(),
      east = (b.y - a.y) / b.sub(a).len();
    const x = 0.5 * (a.x + b.x),
      y = 0.5 * (a.y + b.y);
    const exposure = (f) => {
      let height = 0;
      const qx = a.x + f * (b.x - a.x) + east * 0.235,
        qy = a.y + f * (b.y - a.y) + north * 0.235;
      for (const [j, z, top, g] of lots) if (j !== id && !top && z > height && contains(g, qx, qy)) height = z;
      return height;
    };
    section(a, b, (w) =>
      elevation(id, k, w, h, base, fronts[id + '/' + k], exposure, north, east, streetSide(x, y, north, east)),
    );
  }
}
export function spadinaSouth() {
  for (const lot of lots) parcel(lot);
  plaza();
  works();
  yards();
  peterWalk();
  peterEast();
  grounds();
  cameron();
}
