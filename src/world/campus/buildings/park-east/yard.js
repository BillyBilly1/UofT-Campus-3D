// The 2024 orthophoto shows one basketball key south of the boiler plant.
import { B, M, v, rod, pole, quad, tri, slate, metal, ash, zinc, place } from './common.js';
import { hip } from './heritage.js';
import {stableLot,churchApron} from './lane-yards.js';
const chalk = new M(0xe4dfd0, 0.0214);
function basket(x, y) {
  // Post and bracing are inferred. The ring is 3.05 m above the paving.
  const h = 3.222,
    paint = new M(0xa4432b, 0.38),
    board = new M(0xd6d6c9, 0.33),
    black = new M(0x242a2b, 0.33);
  pole(x, y, 0.13, 3.627, 0.089, black, 12);
  pole(x, y, 0.172, 0.269, 0.226, zinc, 10);
  for (const s of [-1, 1]) {
    rod(v(x, y, 3.45), v(x + 1.763, y + 0.514 * s, h + 0.59), 0.052, metal, 6);
    rod(v(x, y, 2.048), v(x + 1.763, y + 0.514 * s, h + 0.059), 0.056, metal, 6);
  }
  const a = x + 1.807;
  B(a - 0.086, y - 0.908, h - 0.151, a, y + 0.908, h + 0.923, board);
  for (const z of [h + 0.008, h + 0.422]) B(a, y - 0.31, z, a + 0.013, y + 0.31, z + 0.043, black);
  for (const t of [-0.309, 0.267]) B(a, y + t, h + 0.009, a + 0.013, y + t + 0.044, h + 0.464, black);
  B(a, y - 0.095, h - 0.092, a + 0.169, y + 0.095, h + 0.018, paint);
  const net = (i, j) => {
    const angle = (i * Math.PI) / 6,
      r = 0.229 - 0.115 * Math.min(j / 3, 1);
    return v(a + 0.378 + r * Math.cos(angle), y + r * Math.sin(angle) + j * j * 0.00065, h - j * 0.072);
  };
  for (let i = 0; i < 36; i++) rod(net(i / 3, 0), net((i + 1) / 3, 0), 0.011, paint, 6);
  for (let j = 0; j < 6; j++)
    for (let i = 0; i < 12; i++) {
      const u = i + (j % 2) * 0.5;
      for (const delta of [-0.5, 0.5]) rod(net(u, j), net(u + delta, j + 1), 0.0041, board, 4);
    }
}

export function serviceCourt() {
  const baseline = 1143.21,
    y = 253.119,
    foul = baseline + 4.625;
  const asphalt = new M(0x756f6e, 0.0222);
  B(1140.13, 246.763, 0.067, 1162.33, 261.23, 0.172, asphalt);
  B(1162.31, 248.56, 0.077, 1166.11, 260.426, 0.167, asphalt);
  B(baseline - 0.052, y - 4.107, 0.172, baseline + 0.052, y + 4.107, 0.178, chalk);
  B(foul - 0.041, y - 1.864, 0.172, foul + 0.041, y + 1.864, 0.178, chalk);
  for (const sign of [-1, 1]) {
    const b = y + sign * 1.812;
    B(baseline + 0.052, b - 0.047, 0.172, foul - 0.043, b + 0.047, 0.178, chalk);
    for (const dx of [0.918, 1.19, 2.86]) {
      B(baseline + dx, b - 0.242, 0.173, baseline + dx + 0.083, b + 0.242, 0.179, chalk);
    }
  }
  const p = (i, r) => v(foul + r * Math.cos((i * Math.PI) / 24), y + r * Math.sin((i * Math.PI) / 24), 0.18);
  for (let i = 0; i < 48; i++) quad(p(i, 1.578), p(i + 1, 1.578), p(i + 1, 1.471), p(i, 1.471), chalk);
  basket(baseline - 1.34, y);
  // Plant stacks and service roof. Only the outlines and positions are measured.
  B(1150.51, 262.36, 7.272, 1161.414, 278.81, 7.391, ash);
  for (const [x, y, r] of [
    [1157.75, 267.19, 0.356],
    [1158.61, 268.09, 0.378],
    [1158.74, 272.31, 0.724],
    [1153.24, 267.55, 0.271],
  ]) {
    pole(x, y, 7.18, 7.85, r, zinc, 10);
    pole(x, y, 7.79, 7.921, r * 1.156, metal, 10);
    pole(x, y, 7.923, 7.977, r * 0.81, ash, 10);
  }
  B(1162.37, 275.77, 11.126, 1165.77, 279.28, 11.267, slate);
  for (let j = 0; j < 12; j++) B(1162.572 + j * 0.251, 276.044, 11.26, 1162.694 + j * 0.251, 278.994, 11.361, zinc);
}

export function northRoof() {
  const stone = new M(0x675e60, 0.0217);
  place(v(1138.52, 84.11, 0), v(0.99959, 0.02871, 0).unit(), () => {
    hip(0, 0, 15.137, 15.117, 5.857, 9.819, 6.931, stone);
    // Four short roofs meet the small square cap.
    for (const s of [-1, 1]) {
      hip(4.574 * s, 0, 6.684, 6.063, 5.93, 8.681, 2.863, slate);
      hip(0, 4.574 * s, 6.063, 6.63, 5.922, 8.524, 2.819, slate);
      for (const t of [-1, 1]) rod(v(s * 7.521, t * 7.498, 5.938), v(s * 0.652, t * 0.65, 9.718), 0.057, zinc, 6);
    }
    B(-0.806, -0.795, 9.304, 0.818, 0.798, 9.896, metal);
    B(-0.923, -0.932, 9.887, 0.935, 0.931, 10.036, zinc);
    // Cross-shaped ridges end at the square cap visible from above.
    B(-.819,-.831,10.029,.813,.826,10.092,stone);
    for(const s of [-1,1]){
      for(let i=0;i<4;i++){
        const t=i*.184;
        if(s===1)B(-.772,-.774+t*2,10.091,.786,-.751+t*2,10.106,zinc);
        rod(v(.81*s,.82,9.879-t),v(.81*s,-.79,9.879-t),.019,zinc,6);
      }
      for(const t of [-1,1]){
        const x=s>0&&t<0?4.398:s*6.38,y=t*7.32;
        rod(v(x,y,.272),v(x,y,5.992),.071,zinc,7);
        rod(v(x,y,.311),v(x,y+t*.319,.188),.064,zinc,7);
        for(let i=0;i<3;i++)B(x-.094,y-.093,.517+i*2.379,x+.096,y+.093,.592+i*2.379,metal);
      }
    }
  });
  stableLot();
}

export function basilRoof() {
  churchApron();
  const roof = new M(0x585155, 0.0217);
  const c = v(1237.686, 252.549, 0);
  place(c, v(0.961, -0.276, 0).unit(), () => {
    for (const s of [-1, 1]) {
      quad(
        v(0, -4.166 * s, 3.999),
        v(s * 2.493, -4.166 * s, 2.946),
        v(s * 2.493, 4.166 * s, 2.946),
        v(0, 4.166 * s, 3.999),
        roof,
      );
      tri(v(2.377 * s, s * 3.946, 2.891), v(-2.377 * s, s * 3.946, 2.891), v(0, s * 3.946, 3.927), ash);
      B(s * 2.399 - 0.082, -4.121, 2.889, s * 2.399 + 0.082, 4.162, 2.984, zinc);
    }
    rod(v(0, -4.166, 3.999), v(0, 4.166, 3.999), 0.073, metal, 7);
  });
}
