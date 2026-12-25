import { V } from '../../../engine/geometry/math.js';
import { Z } from '../../../simulation/campus/coordinates.js';
import { group, block, M } from '../../../engine/geometry/context.js';
import { B, quad, rod, pole } from '../core/geometry.js';
import { Dice, emitter } from '../buildings/design.js';
import { polar, tri, chips, sedge } from '../buildings/botany.js';

// #200, 856–883 s. Low rounded granite kerb, several plant heights, small
// trees, dark full-cutoff lamps beside the glazed lift. Position the island
// around the existing survey tree, outside the clear route to the west.
const crown = new V(701.27, -178.292, 0);
function hosta(base, d, scale) {
  const paint = d.pick([0x53723c, 0x566b2b, 0x55743c, 0x537036, 0x506539]);
  const phase = d.sample(0, Math.PI * 2);
  for (let j = 0; j < 11; j++) {
    const side = polar(phase + j * 2.39996);
    const normal = Z.cross(side);
    const reach = (0.32 - 0.012 * j) * scale;
    const height = scale * (0.186 + 0.016 * j);
    const width = d.sample(0.054, 0.085) * scale;
    const origin = base.add(side.scale(0.026));
    const vein = (t) =>
      origin.add(side.scale(reach * t)).add(Z.scale(height * (1 - (1 - t) ** 2) - Math.pow(t, 4) * reach * 0.48));
    const point = (t, s) =>
      vein(t)
        .add(normal.scale(s * Math.sin(t * Math.PI) * width))
        .add(Z.scale(0.23 * width * Math.sin(t * 5.6) * s * s));
    const colour = d.tint(paint, 0.133);
    for (let i = 0; i < 4; i++) {
      const a = i / 4,
        b = (i + 1) / 4;
      for (const s of [-1, 1]) {
        const k = new M(d.tint(colour, 0.047), -0.76);
        let l = point(a, 0),
          r = point(a, s),
          p = point(b, s),
          q = point(b, 0);
        if (s === 1) [l, r, p, q] = [r, l, q, p];
        if (i === 0) tri(l, p, q, k);
        else if (i === 3) tri(l, r, p, k);
        else quad(l, r, p, q, k);
      }
    }
    rod(vein(0), vein(0.5), 0.0045, new M(0x86a34e, -0.76), 4, 0.002);
    if (j > 8 && d.sample(0, 1) < 0.16) {
      const tip = base.add(side.scale(0.084)).add(Z.scale(0.423 * scale));
      rod(base, tip, 0.0032, new M(0x6f7e39, -0.76), 4);
      for (let m = 0; m < 7; ++m) {
        const root = tip.sub(Z.scale(m * 0.014));
        const u = polar(m * 2.4).scale(0.024);
        rod(root, root.add(u).add(Z.scale(0.013)), 0.004, new M(m % 2 ? 0xc6b6d1 : 0xefe2ec), 5, 0.01);
      }
    }
  }
}

export function temertyPlanting() {
  group('Temerty Plaza / curved planting island, bollard light and perennials');
  const d = new Dice(1093013);
  const ring = (a, z, r = 1) =>
    crown.add(new V((3.35 * Math.cos(a) - 0.332) * r, (0.924 * Math.sin(a) - 0.192 * Math.cos(a)) * r, z));
  const dim = new M(0x5e574c, 0.0212);
  for (let k = 0; k < 48; k++) {
    const a = (k * Math.PI) / 24,
      b = ((k + 1) * Math.PI) / 24;
    const stone = new M(d.tint(0xa3998a, 0.049), 0.0212);
    quad(ring(a, 0.112), ring(b, 0.112), ring(b, 0.255), ring(a, 0.255), dim);
    quad(ring(a, 0.255), ring(b, 0.255), ring(b, 0.26, 0.994), ring(a, 0.26, 0.994), stone);
    quad(ring(a, 0.26, 0.994), ring(b, 0.26, 0.994), ring(b, 0.26, 0.929), ring(a, 0.26, 0.929), stone);
    quad(ring(a, 0.26, 0.929), ring(b, 0.26, 0.929), ring(b, 0.212, 0.929), ring(a, 0.212, 0.929), dim);
    tri(crown.add(Z.scale(0.223)), ring(a, 0.223, 0.93), ring(b, 0.223, 0.93), new M(d.tint(0x544233, 0.103), 0.0217));
    if (k % 3 === 0) rod(ring(a, 0.259), ring(a, 0.259, 0.93), 0.0035, dim, 4);
  }
  const lamp = ring(0, 0, 0.551);
  const black = new M(0x323231, 0.4);
  const steel = new M(0x4c5152, 0.482);
  const x = lamp.x,
    y = lamp.y;
  pole(x, y, 0.161, 0.368, 0.149, black, 10);
  rod(new V(x, y, 0.298), new V(x, y, 4.57), 0.082, black, 12, 0.055);
  for (const z of [0.376, 0.434, 3.989, 4.39]) pole(x, y, z, z + 0.031, z < 1 ? 0.109 : 0.072, steel, 10);
  B(x - 0.167, y - 0.187, 4.446, x + 0.168, y + 0.352, 4.562, black);
  B(x - 0.136, y + 0.052, 4.414, x + 0.134, y + 0.327, 4.45, new M(0xffebbf, 1.936));
  emitter(new V(x, y + 0.193, 4.392), 13.68, 56, 0xffdaa3, 1);
  block(x - 0.119, y - 0.119, x + 0.119, y + 0.119);
  for (let j = 0; j < 740; ++j) {
    const t = d.sample(0, Math.PI * 2),
      r = 0.892 * Math.sqrt(d.sample(0, 1));
    const p = ring(t, 0.224, r);
    if (p.sub(crown).len() < 0.31 || p.sub(lamp).len() < 0.28) continue;
    if (j < 45) hosta(p, d, d.sample(0.57, 1.13));
    else if (j < 141) sedge(p, d, d.sample(0.09, 0.202), d.sample(0.099, 0.305), (d.next() % 12) + 9, true);
    else chips(p, d, d.sample(0.43, 1.18));
  }
}
