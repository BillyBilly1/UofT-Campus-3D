// 172 St George. The measured outer ring is the eaves, the upper survey
// is the service court between the dormers. The chamfered oriel and the
// projecting gable of the vestibule are visible across from the TTC loop.
import {
  M,
  B,
  v,
  rod,
  pair,
  quad,
  tri,
  segment,
  faces,
  plate,
  reveal,
  ash,
  metal,
  light,
  pale,
  letters,
  door,
  emitter,
} from '../park-east/common.js';
import { shrubs } from './music-yard.js';
const wall = new M(0xa44832, 0.0215),
  lintel = new M(0x964130, 0.0215),
  rose = new M(0xb2765f, 0.0216),
  copper = new M(0x5a887f, 0.356),
  flash = new M(0x85a59b, 0.338),
  rib = new M(0x749392, 0.364),
  slate = new M(0x45434a, 0.0219),
  soffit = new M(0x807c74, 0.0214),
  steel = new M(0x848984, 0.382),
  dark = new M(0x464341, 0.25),
  pavers = new M(0x997465, 0.0222),
  eave = 10.863,
  top = 15.2;
function office(f, a, b, z, h, l, u, trim, oriel = false) {
  const inset = oriel ? 0.066 : Math.min(0.614, (b - a) * 0.126);
  const x = a + inset,
    t = b - inset;
  f.panel(a, x, z, h, 0, trim);
  f.panel(t, b, z, h, 0, trim);
  f.panel(x, t, z, l, 0, trim);
  f.panel(x, t, u, h, 0, trim);
  reveal(f, x, t, l, u, { divisions: oriel ? 1 : 3, frame: rib, plane: -0.09, depth: 1.652, transom: 0, sill: false });
  f.ledge(x - 0.024, t + 0.024, l - 0.082, l + 0.019, -0.117, 0.084, oriel ? flash : rose);
  if (!oriel) f.ledge(x - 0.116, t + 0.116, u, u + 0.141, -0.082, 0.069, lintel);
}
function entrance(f) {
  const w = f.width,
    c = w * 0.5,
    l = c - 2.006,
    u = c + 2.006;
  for (const [a, b] of [
    [0, l],
    [u, w],
  ])
    f.ledge(a, b, -0.147, 3.823, -1.838, 0.016, wall);
  f.ledge(l - 0.376, u + 0.376, 3.173, 3.812, -1.893, 0.016, wall);
  f.ledge(l - 0.314, u + 0.314, 3.145, 3.331, -2.018, 0.216, rose);
  const inner = segment([439.127, 708.57], [439.133, 704.549]);
  door(inner, 2.011, 0.662, 3.183, 1.12, metal);
  for (const [a, b] of [
    [0, 0.891],
    [3.131, inner.width],
  ])
    reveal(inner, a, b, 0.663, 3.187, { divisions: 1, plane: -0.287, frame: metal, depth: 1.922, blind: false });
  emitter(f.at(c, 3.006, -0.86), 6.16, 13.22, 0xffd196, 3);
  f.ledge(l - 0.408, u + 0.41, 0.13, 0.664, -2.045, 1.243, rose);
  for (let i = 0; i < 3; i++)
    f.ledge(l - 0.381, u + 0.368, 0.146, 0.664 - i * 0.162, 1.241 + i * 0.408, 1.656 + i * 0.408, pale);
  for (const [a, b] of [
    [0, w / 2],
    [w / 2, w],
  ]) {
    office(f, a, b, 3.808, 7.177, 4.298, 6.383, wall);
    office(f, a, b, 7.177, eave, 7.681, 9.881, wall);
  }
  f.ledge(0, w, 6.706, 6.803, -0.089, 0.047, lintel);
  f.ledge(0, w, 10.482, eave, -0.186, 0.197, wall);
  // The small seal belongs to the projecting bay over the street door.
  for (const [r, d, m] of [
    [0.253, 0.091, rose],
    [0.189, 0.116, lintel],
    [0.104, 0.137, rose],
  ])
    rod(f.at(c, 7.018, d - 0.048), f.at(c, 7.018, d), r, m, 8);
  // The upper pair of lights sits in a green standing-seam gable.
  const a = c - 1.385,
    b = c + 1.385;
  f.ledge(-0.227, w + 0.227, 10.817, 11.017, -0.279, 0.287, flash);
  tri(f.at(a, 10.969, 0.061), f.at(-0.161, 10.969, 0.061), f.at(a, 13.412, 0.061), copper);
  tri(f.at(w + 0.161, 10.969, 0.061), f.at(b, 10.969, 0.061), f.at(b, 13.412, 0.061), copper);
  const q = segment([441.355, 707.988], [441.36, 705.166]);
  reveal(q, 0, q.width, 11.056, 13.495, { frame: flash, plane: -0.055, depth: 2.273, divisions: 2, transom: 0.609 });
  q.wedge(-0.016, q.width + 0.016, 13.489, 14.528, 0, copper);
  q.wedge(0.494, q.width - 0.494, 13.635, 14.273, 0.014, dark);
  for (const x of [a, b]) f.ledge(x - 0.059, x + 0.059, 10.921, 13.535, -0.342, 0.393, flash);
  for (const d of pair) {
    const p = f.at(c, 14.693, 0.407),
      r = f.at(c + d * (w * 0.5 + 0.192), 11.029, 0.407);
    const t = f.at(c + d * (w * 0.5 + 0.192), 11.029, -2.947),
      s = f.at(c, 14.693, -4.401);
    if (d > 0) quad(r, p, s, t, slate);
    else quad(p, r, t, s, slate);
    rod(r, p, 0.121, flash, 6);
  }
}
export function enrolment(f, z, h, p, id) {
  if (id === 360521) return;
  const x = f.o.x,
    y = f.o.y,
    w = f.width;
  if (w > 6 && x > 440 && f.n.x > 0.931) return entrance(f);
  if ((y < 700.02 && x > 438) || (f.n.y < -0.93 && x > 435 && w < 7 && y < 698) || (w < 1.29 && x < 438 && y < 700))
    return;
  if (w < 1.236) return f.panel(0, w, z, eave, 0, wall);
  const n = Math.max(1, Math.round(w / 3.883));
  for (let i = 0; i < n; i++) {
    const a = (w * i) / n,
      b = (w * (i + 1)) / n;
    office(f, a, b, z, 3.706, 1.046, 3.031, wall);
    office(f, a, b, 3.706, 7.182, 4.298, 6.383, wall);
    office(f, a, b, 7.182, eave, 7.681, 9.881, wall);
  }
  f.ledge(0, w, 0.099, 0.727, -0.136, 0.079, rose);
  f.ledge(0, w, 6.701, 6.817, -0.041, 0.071, lintel);
  f.ledge(0, w, 10.679, eave, -0.119, 0.181, copper);
}
function turret() {
  const ring = [
    [436.319, 695.856],
    [437.66, 695.326],
    [439.697, 695.342],
    [441.162, 696.67],
    [441.15, 698.926],
    [439.901, 699.978],
    [437.186, 699.893],
  ];
  // Counterclockwise chain on the south-east. Reverse it so its lit side
  // faces the street. The faceted spire has its own separate copper eaves.
  const apex = v(438.927, 697.762, 15.113);
  faces(ring.reverse(), (f, i) => {
    if (i === 6) return;
    const w = f.width;
    office(f, 0, w, -0.146, 3.702, 1.03, 3.006, wall, true);
    office(f, 0, w, 3.701, 7.174, 4.294, 6.356, wall, true);
    office(f, 0, w, 7.174, eave, 7.694, 9.872, wall, true);
    office(f, 0, w, eave, 13.347, 11.14, 13.116, copper, true);
    for (const z of [10.702, 13.151]) f.ledge(0, w, z, z + 0.221, -0.147, 0.146, flash);
    const a = f.at(0, 13.34),
      b = f.at(w, 13.34);
    tri(b, a, apex, slate);
    rod(a, apex, 0.047, copper, 5);
  });
}
export function enrolmentRoof() {
  turret();
  const outer = [
    [417.666, 709.611],
    [417.63, 713.58],
    [439.78, 713.72],
    [439.81, 710.16],
    [439.881, 704.96],
    [439.96, 699.87],
    [437.661, 696.79],
    [436.32, 696.79],
    [436.32, 695.86],
    [417.75, 695.75],
    [417.724, 699.437],
    [417.709, 704.707],
  ];
  const crest = [
    [420.42, 708.27],
    [420.52, 711.01],
    [437.19, 711.05],
    [437.41, 708.44],
    [435.47, 704.89],
    [437.13, 700.54],
    [437.08, 699.4],
    [433.47, 699.51],
    [433.38, 698.51],
    [420.45, 698.4],
    [420.42, 701.1],
    [422.13, 704.79],
  ];
  for (let i = 0; i < outer.length; i++) {
    const j = (i + 1) % outer.length;
    const a = v(...outer[i], eave),
      b = v(...outer[j], eave),
      c = v(...crest[j], top),
      d = v(...crest[i], top);
    quad(b, a, d, c, slate);
    rod(d, c, 0.086, flash, 5);
    rod(a, d, 0.043, rib, 5);
  }
  plate(crest, 14.573, soffit);
  faces(crest, (f) => f.panel(0, f.width, 14.52, top, -0.003, steel));
  for (const y of [699.626, 708.432]) {
    for (const x of [422.819, 426.018, 431.769, 433.383]) B(x, y, 14.571, x + 0.808, y + 1.212, 14.893, steel);
    for (const x of [423.412, 426.836, 430.472, 434.196])
      B(x, y > 703 ? 706.045 : 702.189, 14.573, x + 0.754, y > 703 ? 707.15 : 703.237, 14.676, light);
  }
  for (const [x, y, d] of [
    [421.561, 713.343, 1],
    [426.042, 713.371, 1],
    [430.703, 713.42, 1],
    [429.506, 696.04, -1],
    [424.871, 696.001, -1],
  ]) {
    const f = segment([x, y], [x + d * 3.177, y + 0.019 * d]);
    reveal(f, 0, f.width, 11.247, 13.142, { frame: rib, plane: -0.108, depth: 1.171, divisions: 3 });
    for (const a of [0, f.width]) f.ledge(a - 0.081, a + 0.081, 11.117, 13.258, -1.596, 0.139, copper);
    f.ledge(-0.099, f.width + 0.099, 13.138, 13.298, -1.701, 0.149, flash);
  }
  B(417.665, 714.051, 0.051, 447.644, 718.171, 0.159, pavers);
  B(417.691, 691.807, 0.043, 438.519, 695.961, 0.164, pavers);
  plate(
    [
      [439.699, 695.761],
      [446.147, 696.283],
      [451.267, 702.928],
      [451.164, 715.975],
      [446.942, 722.365],
      [441.051, 722.379],
      [438.821, 715.281],
      [438.676, 698.211],
    ],
    0.174,
    pavers,
  );
  B(448.17, 704.661, 0.057, 452.509, 708.193, 0.173, ash);
  for (const y of [703.335, 709.492]) {
    B(448.638, y - 0.458, 0.094, 449.419, y + 0.458, 1.283, wall);
    B(448.584, y - 0.484, 1.264, 449.496, y + 0.485, 1.405, pale);
    B(449.407, y - 0.306, 0.473, 449.44, y + 0.318, 1.105, rib);
    const face = segment([449.462, y + 0.277], [449.465, y - 0.274]);
    letters(face, '172', 0.279, 0.75, 0.418, 0.183, 0.033, pale);
  }
  for (const y of [700.383, 712.327]) shrubs(446.021, 449.881, y, 0.113, 0.485);
  for (const x of [441.724, 442.973]) {
    const a = v(x, 697.651, 0.181),
      b = v(x, 704.215, 0.667);
    const r = v(0, 0, 0.874);
    rod(a.add(r), b.add(r), 0.034, steel, 7);
    for (let i = 0; i <= 5; i++) {
      const p = a.add(b.sub(a).scale(i / 5));
      rod(p, p.add(r), 0.024, steel, 7);
    }
  }
  quad(
    v(441.674, 697.651, 0.181),
    v(443.021, 697.651, 0.181),
    v(443.021, 704.215, 0.669),
    v(441.674, 704.215, 0.669),
    ash,
  );
}
