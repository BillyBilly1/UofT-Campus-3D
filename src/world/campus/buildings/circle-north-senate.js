// East lawn and entrance. See the 2018 northeast photograph and clip
// 171 around 659 s. Use the exact same contour as free walking and routes.
import { M, block } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X } from '../../../simulation/campus/coordinates.js';
import { B, quad, rod, pole } from '../core/geometry.js';
import {
  northBase,
  senateAxis as y,
  senateHalf as w,
  senateToe as toe,
  senateCount as count,
  senateRise as rise,
  senateRun as run,
  senateLanding as deck,
  senateEdge as edge,
  senateGrade,
  octAxis,
  octHalf,
  octToe,
  octRun,
  octRise,
  octCount,
  octLanding,
  octEdge,
} from '../../../simulation/campus/circle-north.js';
import { salt, shadow, lead, iron } from './circle-north-stone.js';
import { inscription } from '../../chinatown/buildings/dundas-inscriptions.js';
import { place, emitter } from './design.js';

const green = new M(0x4a612b, -0.693),
  grey = new M(0x67625c, 0.0212);
const white = new M(0xd9d1b6, 0.122),
  black = new M(0x2e2a25, 0.127);
function bank() {
  // Split at both sides of the flight and slope back to the original
  // grade before the east path. Keep a narrow hidden lap under the cheek.
  const ys = [
    16.94,
    octAxis - octHalf - 0.005,
    octAxis + octHalf + 0.005,
    29.34,
    46,
    y - w - 0.006,
    y + w + 0.006,
    60,
    76.01,
    80.14,
  ];
  const left = 681.514,
    right = 693.6;
  const point = (a, b) => {
    const down = a >= 684.54 && a <= 687.424 && b >= 18.914 && b < octAxis - octHalf ? 0.067 : 0;
    return new V(a, b, (senateGrade(a, b) ?? 0.096) - down);
  };
  function fill(x0, x1, y0, y1) {
    const nx = Math.ceil((x1 - x0) / 0.538),
      ny = Math.ceil((y1 - y0) / 0.714);
    for (let i = 0; i < nx; i++) {
      const a = x0 + ((x1 - x0) * i) / nx,
        b = x0 + ((x1 - x0) * (i + 1)) / nx;
      for (let j = 0; j < ny; j++) {
        const c = y0 + ((y1 - y0) * j) / ny,
          d = y0 + ((y1 - y0) * (j + 1)) / ny;
        quad(point(a, c), point(b, c), point(b, d), point(a, d), green);
      }
    }
  }
  for (let i = 0; i < ys.length - 1; i++) {
    if (i === 1) continue;
    fill(i === 5 ? toe + 0.001 : left, i < 3 ? octToe : right, ys[i], ys[i + 1]);
  }
}
function octagonStair() {
  const y = octAxis,
    w = octHalf;
  const z = octLanding;
  const pale = new M(0xaaa59b, 0.0212);
  const apron = (left, right, start, end) => {
    B(left, start, 0.065, right, end, z - 0.055, grey);
    const cols = Math.ceil((right - left) / 0.704);
    for (let j = 0; j < cols; j++) {
      const a = left + ((right - left) * j) / cols,
        b = left + ((right - left) * (j + 1)) / cols;
      for (let k = 0; k < 3; k++) {
        B(
          a + 0.003,
          start + ((end - start) * k) / 3 + 0.003,
          z - 0.056,
          b - 0.003,
          start + ((end - start) * (k + 1)) / 3 - 0.003,
          z,
          k === 1 ? salt : pale,
        );
      }
    }
  };
  apron(684.677, octEdge, y - w, y + w);
  apron(684.676, 687.424, 18.908, y - w);
  // Closed door at the back of the landing. The OSM entrance lies on
  // the north face, about 1 m north of the surveyed masonry line.
  for (let j = 0; j < octCount; j++) {
    const a = octToe - (j + 1) * octRun,
      h = northBase + (j + 1) * octRise;
    B(a, y - w, 0.067, a + octRun, y + w, h - 0.056, grey);
    B(a, y - w, h - 0.057, a + octRun + 0.022, y + w, h, pale);
  }
  for (const s of [-1, 1]) {
    const v = y + s * (w + 0.118);
    const low = new V(octToe, v, northBase + 0.193),
      high = new V(octEdge, v, z + 0.193);
    const width = new V(0, 0.133, 0);
    quad(low.sub(width), low.add(width), high.add(width), high.sub(width), salt);
    for (const sign of [-1, 1]) {
      const a = low.add(width.scale(sign)),
        b = high.add(width.scale(sign));
      quad(a, b, new V(b.x, b.y, 0.084), new V(a.x, a.y, 0.084), grey);
    }
    B(octToe - 0.023, v - 0.132, 0.086, octToe + 0.018, v + 0.133, northBase + 0.188, grey);
    B(octEdge - 0.216, v - 0.135, 0.089, octEdge + 0.012, v + 0.133, z + 0.196, grey);
    block(octEdge - 0.212, v - 0.141, octToe + 0.013, v + 0.139);
  }
  B(687.374, 19.317, 0.065, 687.679, y - w, z + 0.109, grey);
  block(687.379, 19.342, 687.663, y - w);
}
// A single forged centre handrail with curved returns and paired leaves
// at each post, visible in the close frame of clip 171 at 686 s.
function centreRail() {
  const pt = (t, h) => new V(toe - run * t, y, northBase + (t + 0.5) * rise + h);
  for (const t of [0.5, 2.5, 5.5]) {
    const p = pt(t, 0);
    pole(p.x, y, p.z - 0.028, p.z + 0.883, 0.022, iron, 8);
    pole(p.x, y, p.z - 0.016, p.z + 0.074, 0.049, lead, 8);
    for (const s of [-1, 1]) {
      const a = pt(t, 0.38),
        b = pt(t + 0.364 * s, 0.762);
      const arc = (u) => a.add(b.sub(a).scale(u)).add(X.scale(s * 0.042 * Math.sin(u * Math.PI)));
      for (let i = 0; i < 6; i++) rod(arc(i / 6), arc((i + 1) / 6), 0.014, iron, 5);
      const scroll = (u) => a.add(new V(s * (0.068 - 0.068 * Math.cos(u)) * (1 - u * 0.117), 0, 0.064 * Math.sin(u)));
      for (let i = 0; i < 9; i++) rod(scroll(0.51 * i), scroll(0.51 * (i + 1)), 0.012, iron, 4);
      rod(b, pt(t + 0.364 * s, 0.875), 0.016, iron, 5);
    }
  }
  rod(pt(-0.19, 0.875), pt(6.17, 0.875), 0.026, iron, 8);
  for (const s of [-1, 1]) {
    const a = pt(s > 0 ? -0.19 : 6.17, 0.875);
    const scroll = (u) => a.add(new V(s * 0.079 * Math.sin(u), 0, 0.071 * (Math.cos(u) - 1)));
    for (let i = 0; i < 10; i++) rod(scroll(0.414 * i), scroll(0.414 * (i + 1)), 0.024, iron, 6);
  }
  block(edge - 0.15, y - 0.031, toe + 0.157, y + 0.031);
}

export function senateGarden() {
  bank();
  octagonStair();
  centreRail();
  const start = 684.061;
  B(start, y - w, 0.065, edge + 0.014, y + w, deck - 0.042, grey);
  for (let j = 0; j < 5; j++) {
    const a = start + ((edge - start) * j) / 5;
    for (let k = 0; k < 4; k++) {
      const b = y - w + (w * k) / 2;
      B(a + 0.003, b + 0.003, deck - 0.043, a + (edge - start) / 5 - 0.003, b + w / 2 - 0.002, deck, salt);
    }
  }
  for (let i = 0; i < count; i++) {
    const a = toe - (i + 1) * run,
      top = northBase + (i + 1) * rise;
    B(a, y - w, 0.069, a + run, y + w, top - 0.035, grey);
    B(a, y - w, top - 0.036, a + run + 0.023, y + w, top, salt);
    B(a + run - 0.011, y - w, top, a + run + 0.013, y + w, top + 0.002, lead);
  }
  for (const s of [-1, 1]) {
    const v = y + s * (w + 0.129);
    B(start, v - 0.178, 0.091, edge + 0.184, v + 0.178, deck + 0.151, shadow);
    B(start, v - 0.193, deck + 0.12, edge + 0.183, v + 0.194, deck + 0.208, grey);
    const at = (x, dz) => new V(x, v, deck + 0.177 + dz - (Math.max(0, x - edge) * rise) / run);
    for (let j = 0; j < count; j++) {
      const x = edge + j * run;
      B(x, v - 0.171, 0.054, x + run + 0.027, v + 0.167, at(x + run, 0).z, shadow);
      rod(at(x, 0), at(x + run, 0.001), 0.161, grey, 7);
    }
    block(start, v - 0.167, toe + 0.081, v + 0.165);
  }
  // Stone address marker by the northeast turn. The smaller text
  // on the face is an interpretation of the film, not an exact plaque.
  place(new V(685.096, 78.489, 0.217), X.scale(-1), () => {
    B(-1.151, -0.18, 0, 1.151, 0.19, 0.819, grey);
    B(-1.181, -0.189, 0.818, 1.181, 0.2, 0.851, salt);
    inscription('15 KINGS COLLEGE CIRCLE', -0.92, -0.194, 0.426, 1.861, 0.099, white);
    inscription('UNIVERSITY COLLEGE', -0.735, -0.195, 0.238, 1.472, 0.079, white);
  });
  block(683.96, 78.317, 686.231, 78.611);
  for (const [x, b] of [
    [688.631, 43.649],
    [686.128, 66.857],
  ]) {
    const z = senateGrade(x, b);
    pole(x, b, z - 0.176, z + 0.406, 0.111, iron, 8);
    pole(x, b, z + 0.312, z + 3.253, 0.045, iron, 7);
    rod(new V(x, b, z + 3.162), new V(x, b, z + 3.355), 0.068, black, 6, 0.216);
    pole(x, b, z + 3.344, z + 3.782, 0.176, new M(0xffecbc, 1.847), 6);
    for (let j = 0; j < 6; j++) {
      const a = (Math.PI * j) / 3;
      pole(x + Math.cos(a) * 0.181, b + Math.sin(a) * 0.181, z + 3.335, z + 3.796, 0.016, iron, 5);
    }
    rod(new V(x, b, z + 3.758), new V(x, b, z + 4.051), 0.235, black, 6, 0.025);
    emitter(new V(x, b, z + 3.56), 8.342, 12.633, 0xffdbad, 4);
    block(x - 0.091, b - 0.091, x + 0.091, b + 0.091);
  }
}
