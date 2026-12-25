// North side of the Front Campus lawn (clip 171, 12:32–13:36).
// Drive the beds from the outside edge of the measured granite polygon.
// Bed widths, plant count and flower forms are estimates from the footage.
import { M, group } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { Z } from '../../../simulation/campus/coordinates.js';
import { rod, quad } from '../core/geometry.js';
import { Dice } from '../buildings/design.js';
import { polar, sedge, chips } from '../buildings/botany.js';

const beds = [
  [
    [602.63, -16.736],
    [610.96, -14.01],
    [630.52, -9.99],
    [635.97, -9.62],
  ],
  [
    [647.06, -9.44],
    [651.05, -9.6],
    [660.78, -11.18],
    [669.19, -13.576],
  ],
  // The paved walk to the east wing interrupts the planting bed here.
  [
    [672.62, -14.548],
    [680.02, -16.48],
  ],
];
const crown = new M(0xd6a338, -0.692);
const stem = new M(0x586a36, -0.692);
function narcissus(p, d) {
  const u = polar(d.sample(0, Math.PI * 2)),
    side = Z.cross(u);
  const a = p.add(Z.scale(d.sample(0.238, 0.399))).add(u.scale(d.sample(0.014, 0.134)));
  const c = a.add(u.scale(0.037)).add(Z.scale(0.008));
  rod(p, a, 0.003, stem, 4, 0.002);
  rod(a, c, 0.0023, stem, 4);
  const n = u.add(Z.scale(d.sample(0.16, 1.06))).unit(),
    v = n.cross(side);
  const paint = new M(d.pick([0xe6e6cc, 0xfaf5de, 0xf4f1d9, 0xefead3]), -0.692);
  const off = d.sample(-0.4, 0.4);
  for (let j = 0; j < 6; j++) {
    const t = off + (j * Math.PI) / 3,
      dx = side.scale(Math.cos(t)).add(v.scale(Math.sin(t)));
    const dy = n.cross(dx),
      mid = c.add(dx.scale(0.021)).add(n.scale(j % 2 ? 0.004 : 0.002));
    const tip = c.add(dx.scale(d.sample(0.034, 0.047))).sub(n.scale(0.007));
    quad(c, mid.sub(dy.scale(0.014)), tip, mid.add(dy.scale(0.014)), paint);
  }
  rod(c, c.add(n.scale(0.019)), 0.008, crown, 6, 0.013);
}

function dormant(p, d) {
  for (let j = 0; j < 6; j++) {
    const u = polar(j * 2.4),
      paint = new M(d.tint(0x947458, 0.22));
    const a = p.add(u.scale(0.033)),
      b = p.add(u.scale(d.sample(0.11, 0.21))).add(Z.scale(d.sample(0.24, 0.364)));
    const tip = b.add(u.scale(d.sample(-0.094, 0.145))).add(Z.scale(d.sample(0.132, 0.29)));
    rod(a, b, 0.008, paint, 4, 0.005);
    rod(b, tip, 0.005, paint, 4, 0.0023);
    const side = Z.cross(u).scale(d.sample(-0.162, 0.176));
    rod(b, b.add(side).add(Z.scale(d.sample(0.15, 0.265))), 0.004, paint, 4, 0.0021);
  }
}

export function collegeGarden() {
  group('Front Campus / north walk, spring bulbs, upland grasses and mulch');
  const d = new Dice(171789);
  for (const verge of beds)
    for (let j = 1; j < verge.length; j++) {
      const a = new V(...verge[j - 1], 0.095),
        b = new V(...verge[j], 0.095);
      const u = b.sub(a).unit(),
        v = Z.cross(u),
        length = b.sub(a).len();
      const bed = (s, t, h = 0) => a.add(u.scale(s)).add(v.scale(t)).add(Z.scale(h));
      let prev = 0,
        l = bed(0, 0.1, 0.008),
        r = bed(0, 1.23, 0.006);
      const n = Math.ceil(length / 0.47);
      for (let k = 1; k <= n; k++) {
        let end = (k * length) / n,
          spread = 1.31 + 0.23 * Math.sin(k * 0.628) + d.sample(-0.08, 0.08);
        const m = bed(end, 0.095, 0.008),
          o = bed(end, spread, 0.006);
        const silt = new M(d.tint(0x514033, 0.056), 0.0212);
        quad(l, m, o, r, silt);
        const mid = (prev + end) * 0.5;
        for (let q = 0; q < 7; q++)
          chips(bed(d.sample(prev, end), d.sample(0.129, 0.974), 0.01), d, d.sample(0.39, 1.05));
        for (let q = 0; q < 5; q++) {
          let t = d.sample(0.242, spread),
            high = d.sample(0.132, 0.384);
          sedge(bed(d.sample(prev, end), t, 0.006), d, 0.187, high, 12, q !== 4);
        }
        const bulb = bed(mid, d.sample(0.347, 0.764), 0.009);
        if (Math.cos(bulb.x * 1.89) + d.sample(-0.52, 0.87) > 0.03) {
          sedge(bulb, d, 0.15, 0.32, 17, true);
          for (let q = 0, num = 2 + (d.next() % 3); q < num; q++)
            narcissus(bulb.add(u.scale(d.sample(-0.102, 0.106))), d);
        }
        if (k % 16 === 4 || k % 16 === 5) dormant(bed(mid, 1.011, 0.009), d);
        prev = end;
        l = m;
        r = o;
      }
    }
}
