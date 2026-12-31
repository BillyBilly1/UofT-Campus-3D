import {jeanLumb} from '../downtown/lumb.js';
import { eastRoom } from '../spadina-south/dundas-rooms.js';
// Dundas W looking east after the church. Local +X goes right when facing
// each shop. The footage establishes the shop sequence, not cadastral widths.
import { M, block, scene } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X } from '../../../simulation/chinatown/coordinates.js';
import { B, rod, pole } from '../core/geometry.js';
import { brick, concrete, entry, section, vitrine } from './china-blocks.js';
import { Room, upperWindows } from './interiors.js';
import { label } from './letters.js';

const charcoal = new M(0x302f31, 0.36),
  white = new M(0xe8e3db, 0.32);
const blue = new M(0x223953, 0.31),
  copper = new M(0x974521, 0.22);
const crimson = new M(0xa02628, 0.31),
  glow = new M(0xffe6bf, 1.47);
const frame = new M(0xa2a4a1, 0.53);
const north = [
  // Blue glass frontage, timber-framed return, recessed security grille.
  { h: 10.51, door: [2.86, 4.51, 0.46], facing: 0x924434, frame: 0x87898b, openings: 3, ribbon: true },
  { h: 10.12, door: [5.56, 7.21, 0.89], facing: 0xb56343, frame: 0xe6e1d7, openings: 4, ribbon: false },
  { h: 8.78, door: [2.62, 4.51, 0.66], facing: 0x7e3c35, frame: 0x282729, openings: 2, ribbon: true },
];
const south = [
  // The rows across the tracks are seen at an angle. Eave heights are
  // estimates tied to the existing east end wall and party walls.
  { h: 9.96, door: [1.32, 2.86, 0.79], facing: 0x854831, frame: 0x342d2c, openings: 4, ribbon: true },
  { h: 10.27, door: [4.23, 5.91, 0.31], facing: 0x8b4033, frame: 0x413738, openings: 3, ribbon: true },
  { h: 9.91, door: [5.97, 7.71, 0.68], facing: 0xb49970, frame: 0x55514e, openings: 3, ribbon: false },
];

function grille(l, r) {
  for (let x = l; x < r; x += 0.172) B(x, -0.119, 0.191, x + 0.027, -0.073, 2.98, charcoal);
  for (const y of [0.21, 0.87, 1.95, 2.77]) B(l, -0.14, y, r, -0.073, y + 0.043, charcoal);
  B(l, -0.24, 2.89, r, 0.43, 3.07, white);
}
function blade(x, z, text) {
  for (const y of [z - 0.15, z + 0.15]) B(x - 0.042, -1.62, y, x + 0.042, 0.11, y + 0.05, frame);
  B(x - 0.09, -1.72, z - 0.23, x + 0.09, -0.41, z + 0.23, white);
  for (const s of [-1, 1]) label(text, new V(x + s * 0.093, -1.064, z), new V(0, s), 1.16, 0.207, 0.021, blue);
}
function details(index, side) {
  if (side > 0 && index === 0) {
    B(0.09, -0.56, 2.93, 4.79, 0.02, 3.19, blue);
    for (let x = 0.47; x < 4.8; x += 1.1) pole(x, -0.28, 2.897, 2.94, 0.066, glow);
    for (const x of [4.62, 7.72]) B(x, -0.21, 0.14, x + 0.27, 0.41, 3.24, copper);
    B(4.62, -0.24, 2.71, 7.96, 0.04, 3.17, copper);
    for (let i = 0; i < 4; i++) B(4.71, -0.242, 2.76 + i * 0.095, 7.92, -0.232, 2.77 + i * 0.095, charcoal);
    // A circular red blade on a steel arm.
    B(4.64, -1.11, 3.56, 4.73, 0.01, 3.65, charcoal);
    rod(new V(4.6, -0.92, 3.48), new V(4.79, -0.92, 3.48), 0.443, white, 24);
    rod(new V(4.58, -0.92, 3.48), new V(4.81, -0.92, 3.48), 0.401, crimson, 24);
  } else if (side > 0 && index === 1) {
    grille(0.28, 5.45);
    B(5.31, -0.27, 0.12, 5.62, 0.54, 3.186, brick(0x94412b));
    B(0.21, -0.49, 2.99, 7.89, 0.21, 3.18, white);
    blade(7.48, 2.89, 'PHARMACY');
    for (const a of [0.76, 2.38, 4, 5.62]) pole(a, -0.31, 2.956, 3, 0.073, glow);
  } else if (side > 0) {
    for (const a of [0.14, 2.27, 4.57, 7.76]) B(a, -0.179, 0.12, a + 0.28, 0.78, 3.33, crimson);
    B(0.13, -0.524, 2.89, 8.08, 0.11, 3.19, crimson);
    // Internal stair beyond the glazed bay. The public threshold stays flat.
    for (let j = 0; j < 10; j++)
      B(0.46, 0.24 + j * 0.232, 0.14, 2.26, 0.475 + j * 0.232, 0.31 + 0.171 * j, concrete(0x9e8069));
    for (const x of [0.52, 2.17]) {
      rod(new V(x, 0.28, 1.16), new V(x, 2.57, 2.84), 0.032, frame);
      for (let j = 0; j < 10; j += 3) pole(x, 0.32 + j * 0.232, 0.28 + 0.17 * j, 1.18 + 0.17 * j, 0.024, frame);
    }
  } else if (index === 0) {
    B(0.12, -0.36, 2.89, 8.14, 0.07, 3.17, blue);
    for (let i = 0; i < 5; i++) B(3.06 + i * 0.97, -0.086, 0.21, 3.16 + i * 0.97, 0.21, 2.89, frame);
    for (const x of [0.32, 3.02, 7.82]) B(x, -0.172, 4.27, x + 0.147, 0.13, 9.96, concrete(0xb49680));
  } else if (index === 1) {
    B(0.08, -0.43, 2.87, 8.12, 0.13, 3.19, crimson);
    for (const x of [0.17, 3.97, 7.81]) B(x, -0.16, 0.18, x + 0.21, 0.21, 3.14, crimson);
    for (let j = 0; j < 3; j++) {
      const y = 0.73 + 0.5 * j;
      B(0.42, 0.211, y, 3.87, 0.89, y + 0.071, white);
      for (let i = 0; i < 9; i++)
        pole(0.66 + i * 0.37, 0.33, y + 0.071, y + 0.231, 0.125, new M(i % 2 ? 0xe4b46a : 0xb07b44), 8);
      B(0.45, 0.33, y + 0.4, 3.77, 0.52, y + 0.442, glow);
    }
  } else {
    grille(0.3, 2.43);
    B(0.08, -0.25, 2.85, 8.1, 0.24, 3.21, charcoal);
    for (const x of [2.6, 5.11]) B(x, -0.16, 0.19, x + 0.239, 0.24, 2.86, concrete(0xa99785));
  }
}

export function eastShop(p, s) {
  const idx = (p.a - 188.75) / 8.25;
  if(s<0){
    const before=scene.gen.s.slice(),cursor=scene.gen.i;
    jeanLumb(idx);
    scene.gen.s.set(before);
    scene.gen.i=cursor;
    for(let n=4*Math.max(1,Math.round((p.h-4.3)/3.1));n;n--)scene.gen.sample();
    return;
  }
  const {
    h,
    door: [l, r, d],
    facing,
    frame: colour,
    openings,
    ribbon,
  } = (s === 1 ? north : south)[idx];
  const w = p.b - p.a;
  const wall = brick(facing);
  const point = (x) => new V(s > 0 ? p.a + x : p.b - x, p.y);
  const localBlock = (a, b, depth) => block(point(a).x, p.y + s * depth, point(b).x, p.y + 17 * s);
  localBlock(0, l, 0.01);
  localBlock(l, r, d);
  localBlock(r, w, 0.01);
  new Room(p.a, p.b, p.y, s, 0.15).furnish('context');
  // Old random upper storeys consumed one trim and three shade samples.
  // Keep the same stream for parked vehicles, signs and neighbouring sites.
  const next = scene.gen.sample.bind(scene.gen);
  const oldLevels = Math.max(1, Math.round((p.h - 4.3) / 3.1));
  const state = scene.gen.s.slice(),
    cursor = scene.gen.i;
  section(point(0), point(w), () => {
    B(0, 6.56, 0, w, 18, h, wall);
    B(0, 0, 3.18, w, 6.58, 4.51, wall);
    B(0, 1.235, 4.51, w, 6.58, h, wall);
    for (const a of [0, w - 0.24]) B(a, 0, 0.09, a + 0.24, 1.247, h, wall);
    B(0.24, -0.01, 2.877, w - 0.24, 1.28, 3.197, charcoal);
    entry(l, r, d, colour, !(s === 1 && idx === 2));
    for (const [a, b] of [
      [0.24, l],
      [r, w - 0.24],
    ]) {
      const sill = idx === 0 ? 0.31 : idx === 1 ? 0.512 : 0.391;
      B(a, 0.01, 0.09, b, 0.76, sill, concrete(facing));
      vitrine(a, b, 0.091, sill, Math.max(1, Math.round((b - a) / 1.37)), colour);
    }
    details(idx, s);
    eastRoom(idx, s);
    const levels = h > 9 ? 2 : 1,
      pitch = (h - 4.51) / levels;
    for (let j = 0; j < levels; j++) {
      const z = 4.51 + j * pitch;
      B(0.24, 0, z, w - 0.24, 1.24, z + 0.19 * pitch, wall);
      upperWindows(0.24, w - 0.24, 0, z + 0.19 * pitch, 0.63 * pitch, 1, openings, colour, ribbon, wall);
      B(0.24, 0, z + 0.82 * pitch, w - 0.24, 1.24, z + pitch, wall);
      B(0, -0.13, z + 0.19 * pitch - 0.15, w, 0.12, z + 0.19 * pitch, concrete(idx === 2 ? 0x927e72 : 0xc0b7a9));
    }
    B(0, -0.142, h - 0.23, w, 18, h + 0.1, charcoal);
    B(0, -0.234, h - 0.17, w, 0.23, h - 0.083, frame);
  });
  scene.gen.s.set(state);
  scene.gen.i = cursor;
  for (let j = 0; j < 4 * oldLevels; j++) next();
}
