// West walk, viewed from the lawn towards the original residence.
// ERA courtyard photographs 0480 and 0483 show paired columns, hanging
// bargeboard, folded roof pans and small stepped heads at the dormers.
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { B, quad, pole, rod } from '../core/geometry.js';
import { tri } from './botany.js';
import { lead, stone, shadow, salt, honey, cream, iron } from './circle-north-stone.js';
import { emitter } from './design.js';

const p = (x, y, z) => new V(x, y, z),
  pair = [-1, 1];
const ivory = new M(0xe1d6af, 0.0219),
  wheat = new M(0xc5ae83, 0.0219),
  zinc = new M(0x626268, 0.344);
const pewter = new M(0x827b6d, 0.0212),
  warm = new M(0xffde9e, 1.62);

export function sashHood(x, z, top, r, upper = false) {
  const edge = r + 0.165;
  for (const s of pair) {
    B(x + s * (r + 0.035), -0.186, z + 0.026, x + s * (edge + 0.077), -0.021, top - 0.361, pewter);
    B(x + s * (r + 0.021), -0.222, top - 0.357, x + s * (edge + 0.157), -0.021, top - 0.151, stone);
    B(x + s * (r - 0.015), -0.265, top - 0.143, x + s * (edge + 0.098), -0.027, top + 0.034, pewter);
    B(x + s * (edge - 0.134), -0.269, z - 0.264, x + s * (edge + 0.047), -0.053, z - 0.109, stone);
  }
  if (!upper) return;
  // Lower pitched, clipped housings, set into the slate at their back.
  B(x - edge - 0.133, -0.232, top + 0.147, x + edge + 0.133, 0.326, 14.264, pewter);
  B(x - edge - 0.093, -0.319, top + 0.126, x + edge + 0.093, -0.217, top + 0.227, stone);
  for (const s of pair) {
    const a = p(x + s * (edge + 0.231), -0.422, 14.198),
      b = p(x + s * (edge - 0.134), -0.422, 14.643);
    const c = p(b.x, 1.416, b.z - 0.08),
      d = p(a.x, 1.416, a.z - 0.08);
    if (s === 1) quad(a, d, c, b, zinc);
    else quad(a, b, c, d, zinc);
    tri(a, b, p(b.x, a.y, a.z), pewter);
    rod(a, b, 0.051, lead, 5);
  }
  B(x - edge + 0.134, -0.412, 14.176, x + edge - 0.134, 1.063, 14.571, pewter);
  B(x - edge + 0.088, -0.497, 14.567, x + edge - 0.088, 1.09, 14.676, lead);
  B(x - edge + 0.152, -0.423, 14.31, x + edge - 0.152, -0.251, 14.41, salt);
}

function twin(x) {
  const v = -2.588;
  B(x - 0.169, v - 0.174, 0.171, x + 0.169, v + 0.176, 1.232, pewter);
  for (const [z, r, t] of [
    [0.22, 0.228, 0.112],
    [1.009, 0.205, 0.113],
    [1.155, 0.197, 0.124],
    [2.73, 0.232, 0.117],
    [2.845, 0.268, 0.081],
  ]) {
    B(x - r, v - r, z, x + r, v + r, z + t, ivory);
  }
  pole(x, v, 1.253, 1.426, 0.164, wheat, 12);
  rod(p(x, v, 1.368), p(x, v, 2.58), 0.138, ivory, 12, 0.115);
  for (const z of [1.419, 2.492, 2.553]) pole(x, v, z, z + 0.048, 0.161, ivory, 12);
  rod(p(x, v, 2.58), p(x, v, 2.77), 0.154, wheat, 10, 0.216);
  for (let i = 0; i < 9; i++) {
    const a = (i * Math.PI * 2) / 9;
    const petal = (r, z) => p(x + r * Math.cos(a), v + r * Math.sin(a), z);
    rod(petal(0.151, 2.589), petal(0.216, 2.747), 0.021, ivory, 5, 0.053);
  }
  B(x - 0.108, v - 0.112, 2.889, x + 0.108, v + 0.114, 3.636, ivory);
  for (const s of pair) rod(p(x, v, 2.947), p(x + s * 0.555, v, 3.605), 0.083, ivory, 5);
}

export function coveredWalk(length, c) {
  const l = -0.184,
    r = length + 0.176;
  // The exterior crown of the west opening formerly showed sky through
  // a back-facing spandrel above the barrel. Close both sides to the wall.
  for (let i = 0; i < 18; i++) {
    const at = (j) => p(c + 1.651 * Math.cos((j * Math.PI) / 18), 0.913, 2.884 + 1.587 * Math.sin((j * Math.PI) / 18));
    const a = at(i),
      b = at(i + 1);
    quad(b, p(b.x, 0.913, 4.635), p(a.x, 0.913, 4.635), a, stone);
  }
  // Close the wedge between the 4.47 m crown and 3.63 m soffit.
  B(c - 1.672, -0.043, 3.618, c + 1.672, 1.079, 4.49, pewter);
  B(c - 1.71, -0.122, 3.557, c + 1.71, 0.187, 3.67, wheat);
  // Pitched lead pans. The gable intersects the lean-to along two valleys.
  const roof = (x, v) => p(x, v, 3.829 + (v + 3.035) * 0.416);
  for (let j = 0; j < 65; j++) {
    const a = l + ((r - l) * j) / 65,
      b = l + ((r - l) * (j + 1)) / 65;
    quad(roof(a, -3.035), roof(b, -3.035), roof(b, 0.065), roof(a, 0.065), j % 4 === 0 ? lead : zinc);
    rod(roof(a, -3.042), roof(a, 0.065), 0.026, shadow, 5);
  }
  for (const x of [l, r]) tri(roof(x, -3.035), roof(x, 0.065), p(x, 0.065, 3.63), wheat);
  B(l, -3.033, 3.497, r, -2.689, 3.793, wheat);
  B(l, -3.065, 3.476, r, -2.704, 3.553, ivory);
  B(l, -3.092, 3.749, r, -2.965, 3.847, lead);
  for (let j = 0; j < 98; j++) {
    const x = l + ((j + 0.5) * (r - l)) / 98;
    B(x - 0.075, -3.023, 3.392, x + 0.075, -2.633, 3.551, ivory);
    B(x - 0.052, -2.74, 3.568, x + 0.052, 0.022, 3.653, wheat);
  }
  for (const x of [c - 2.486, c + 2.485]) twin(x);
  // Trussed portal. The outer ends sit on both pairs of posts.
  B(c - 2.81, -3.224, 3.381, c + 2.81, -2.472, 3.677, ivory);
  B(c - 2.862, -3.298, 3.618, c + 2.862, -3.161, 3.751, wheat);
  const peak = p(c, -3.362, 4.989);
  for (const s of pair) {
    const foot = p(c + s * 2.965, -3.362, 3.711);
    const back = p(c, 0, 4.989);
    if (s === 1) quad(foot, p(foot.x, 0, foot.z), back, peak, zinc);
    else quad(foot, peak, back, p(foot.x, 0, foot.z), zinc);
    const low = p(c, -3.239, 3.68);
    const outer = p(foot.x, -3.239, 3.68),
      crown = p(c, -3.239, 4.951);
    if (s > 0) tri(low, outer, crown, ivory);
    else tri(outer, low, crown, ivory);
    rod(foot, peak, 0.112, wheat, 5);
    rod(foot.add(p(0, -0.028, 0.093)), peak.add(p(0, -0.028, 0.093)), 0.064, lead, 6);
    rod(p(c + s * 2.336, -3.303, 3.738), p(c, -3.303, 4.735), 0.061, ivory, 5);
    for (let i = 0; i < 9; i++) {
      const x = c + s * (0.151 + i * 0.309),
        z = 4.814 - Math.abs(x - c) * 0.431;
      B(x - 0.066, -3.413, z - 0.139, x + 0.066, -3.169, z, ivory);
    }
    rod(p(c + s * 0.134, -3.375, 3.814), p(c + s * 0.858, -3.375, 4.373), 0.051, wheat, 5);
  }
  B(c - 0.072, -3.434, 3.676, c + 0.072, -3.157, 4.836, wheat);
  rod(peak, p(c, 0.048, 4.991), 0.073, lead, 7);
  for (const k of [3.69, 3.23]) pole(c, -1.72, k - 0.041, k + 0.021, 0.158, iron, 8);
  pole(c, -1.72, 3.237, 3.615, 0.113, warm, 8);
  emitter(p(c, -1.72, 3.121), 4.5, 8.7, 0xffda98, 4);
}

export function conductor(x, h, y = -0.363) {
  pole(x, y, 0.49, h - 0.486, 0.068, lead, 8);
  rod(p(x, y, h - 0.502), p(x, y + 0.185, h - 0.17), 0.069, lead, 8, 0.1);
  pole(x, y + 0.185, h - 0.207, h, 0.144, zinc, 8);
  rod(p(x, y, 0.51), p(x, y - 0.251, 0.183), 0.069, lead, 8);
  for (let z = 0.652; z < h - 0.686; z += 2.851) {
    pole(x, y, z, z + 0.077, 0.086, zinc, 8);
    B(x - 0.114, y - 0.076, z + 0.011, x + 0.115, 0.031, z + 0.052, iron);
  }
}

export function courtLight(x, y, z) {
  pole(x, y, z, z + 0.157, 0.133, lead, 8);
  pole(x, y, z + 0.149, z + 3.154, 0.072, iron, 8);
  pole(x, y, z + 3.138, z + 3.557, 0.086, warm, 10);
  pole(x, y, z + 3.556, z + 3.676, 0.108, lead, 10);
  emitter(p(x, y, z + 3.33), 7.18, 17.25, 0xffdeac, 4);
}
