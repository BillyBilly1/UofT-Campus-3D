// Desk, books and a fabric shade recessed behind the sash. Independent
// seeds keep the roof, flowers and facade choices stable across rebuilds.
// Furnishings are a reconstruction, not a room-by-room survey.
import { Dice } from './design.js';
import { M } from '../../../engine/geometry/context.js';
import { Z } from '../../../simulation/campus/coordinates.js';
import { rod } from '../core/geometry.js';

const wood = new M(0x85644d, 0.0218),
  paper = new M(0xcebfa6, 0.091);
const iron = new M(0x544a3d, 0.39);
const books = [0x62534c, 0x514c51, 0x60534d, 0x396064, 0x755240, 0x61564b, 0x7e754f];

export function study(w, a, b, z, top, plane, depth) {
  const p = w.at(a, z, plane);
  const r = new Dice(Math.trunc(12571 * p.x + 37419 * p.y + 13771 * z) >>> 0);
  if (top - z < 0.462 || r.sample() < 0.266) return;
  const back = plane - depth;
  const h = z + Math.min(0.198, (top - z) * 0.172);
  w.ledge(a + 0.042, b - 0.046, h - 0.047, h, back + 0.014, plane - 0.375, wood);
  const count = r.next() % 6;
  const left = r.sample() < 0.5;
  const first = left ? a + 0.074 : b - 0.077 - count * 0.054;
  for (let i = 0; i < count; i++) {
    const x = first + i * 0.054;
    const peak = h + r.sample(0.158, 0.271);
    const color = new M(r.pick(books));
    w.ledge(x, x + 0.049, h, peak, back + 0.058, back + 0.238, color);
    w.panel(x + 0.013, x + 0.037, h + 0.067, h + 0.082, back + 0.241, paper);
  }
  if (top - z > 0.786 && r.sample() < 0.483) {
    const t = left ? b - 0.221 : a + 0.227;
    const v = w.at(t, h, back + 0.189);
    rod(v, v.add(Z.scale(0.021)), 0.076, iron, 8);
    rod(v, v.add(Z.scale(0.262)), 0.012, iron, 6);
    rod(
      v.add(Z.scale(0.211)),
      v.add(Z.scale(0.337)),
      0.118,
      new M(0xe8cc97, r.sample() < 0.35 ? 1.393 : 0.161),
      8,
      0.083,
    );
  }
}
