import { laps, rim } from './roofscape.js';
import { fluting } from './aggregate.js';
import { stairCheeks } from './fisher-stone.js';
import {
  group,
  foyer,
  libraryVestibule,
  wall,
  edges,
  lid,
  closed,
  v,
  M,
  stone,
  warm,
  sill,
  pebbles,
  grout,
  black,
  charcoal,
  zinc,
  bronze,
  bands,
  sign,
  rod,
  curtain,
  entry,
} from './cast.js';
import { southStair, fisherStair, northStair, terraces, terraceZ } from '../../../../simulation/campus/robarts.js';

const finish = new M(0xaca395, 0.0224),
  cap = new M(0xb7bcbb, 0.41);
export function flight(f, sides = true, centre = false, rails = true) {
  const { x, y, c, s, half, steps } = f;
  const pt = (u, t, z) => v(x + c * u - s * t, y + s * u + c * t, z);
  // The treads include the intermediate level section. Use one continuous
  // rail over each run, then a horizontal return at the rest.
  const front = wall([x + s * half, y - c * half], [x - s * half, y + c * half]);

  for (const [i, [a, b, h]] of steps.entries()) {
    front.ledge(0, 2 * half, -0.062, h, -b, -a, i % 2 ? stone : finish);
    front.ledge(0, 2 * half, h - 0.047, h + 0.006, -a - 0.054, -a + 0.018, cap);
    for (const t of [-half, half]) {
      const u = t < 0 ? 0 : 2 * half - 0.179;
      front.ledge(u, u + 0.179, -0.06, h + (sides ? 0.42 : 0), -b - 0.001, -a, pebbles);
    }
  }
  if (f === southStair) stairCheeks(f, pt);
  if (!rails) return;
  for (const t of centre ? [-half + 0.225, 0, half - 0.225] : [-half + 0.225, half - 0.225]) {
    const balustrade = sides && t !== 0;
    const d = balustrade ? 0.072 : 0.029;
    for (const [i, [a, b, h]] of steps.entries()) {
      if (i % 4 === 0 || b - a > 1 || i === steps.length - 1)
        rod(pt(a, t, h - 0.138), pt(a, t, h + 0.937), 0.031, balustrade ? zinc : charcoal, 6);
      if (balustrade && f !== southStair) {
        const p = t > 0 ? 2 * half - 0.155 : 0.018;
        front.ledge(p, p + 0.132, h + 0.331, h + 1, -b, -a, cap);
      }
      if (i === 0 || a > steps[i - 1][0] + 1) {
        const run = steps.length % 2 ? steps.length : steps.length / 2;
        const end = a + run * f.run,
          rise = h + (run - 1) * f.rise;
        const mat = balustrade ? cap : charcoal;
        rod(pt(a, t, h + 0.936), pt(end, t, rise + 0.936), d, mat, 7);
        if (!balustrade) rod(pt(a, t, h + 0.49), pt(end, t, rise + 0.49), 0.018, mat, 5);
        if (i === 0 && f.landing)
          rod(pt(end, t, rise + 0.936), pt(end + f.landing, t, rise + f.rise + 0.936), d, mat, 7);
        if (i === 0) rod(pt(-0.29, t, h + 0.936), pt(0, t, h + 0.936), d, mat, 7);
        if (f === southStair) {
          // Both rails turn back at their ends. The low central rail
          // had a visible gap in the middle of the landing.
          if (i === 0 && !balustrade)
            rod(pt(end, t, rise + 0.49), pt(end + f.landing, t, rise + f.rise + 0.49), 0.018, mat, 6);
          const tip = i === 0 ? -0.29 : end + 0.25;
          const top = i === 0 ? h : rise;
          const base = i === 0 ? 0 : end;
          if (i !== 0) rod(pt(end, t, top + 0.936), pt(tip, t, top + 0.936), d, mat, 7);
          rod(pt(tip, t, top + 0.936), pt(tip, t, top + 0.49), d, mat, 7);
          rod(pt(tip, t, top + 0.49), pt(base, t, top + 0.49), d, mat, 7);
          if (i !== 0) rod(pt(base, t, top), pt(base, t, top + 0.936), 0.031, mat, 7);
          if (balustrade)
            for (let j = 0; j < run; j += 3) {
              const u = a + j * f.run;
              rod(
                pt(u, t, h + j * f.rise + 0.782),
                pt(u, Math.sign(t) * (half - 0.122), h + j * f.rise + 0.782),
                0.034,
                zinc,
                6,
              );
            }
        }
      }
    }
  }
}

// At each pointed end the recess behind the windows is deeper than
// the masonry returns. Terminate it on the adjacent wall, otherwise a
// strip of the inner ceiling emerges through the opposite elevation.
function endReturn(ring,index) {
  const n=ring.length;
  const vertex=v(...ring[index]);
  const a=v(...ring[(index+n-1)%n]).sub(vertex);
  const b=v(...ring[(index+1)%n]).sub(vertex);
  return Math.max(0.298,2.811*(a.x*b.x+a.y*b.y)/Math.abs(a.x*b.y-b.x*a.y)+0.063);
}

function gallery(ring, north) {
  const t = terraceZ;
  edges(ring, (w, i) => {
    const W = w.width;
    const first=endReturn(ring,i), last=W-endReturn(ring,(i+1)%ring.length);
    for (const [a,b] of [[0,first],[last,W]]){
      w.ledge(a,b,t,14.047,-0.265,0.102,stone);
      bands(w,a,b,t,9.153,0.102);
      bands(w,a,b,10.71,13.958,0.102);
    }
    // The returns at the two buildings go just inside the enclosing wall.
    w.ledge(0, W, -0.166, t, -0.19, 0.026, stone);
    bands(w, 0, W, 0.11, t, 0.026);
    if (north ? i === 2 : i === 1 || i === 3) {
      const cx = north ? 2.74 : i === 1 ? W * 0.545 : W * 0.497;
      const l = cx - 1.94,
        r = cx + 1.94;
      curtain(w, first, l, t, 9.17, Math.max(1, Math.round((l-first) / 1.29)), -0.238, 2.52);
      entry(w, cx, t, r - l, 8.52, north ? 'BISSELL BUILDING' : 'ROBARTS LIBRARY');
      libraryVestibule(w, l, r, t, 8.52, -0.15);
      foyer(w, first, l, t, 9.17, -0.238, 2.52, true);
      foyer(w, r, last, t, 9.17, -0.238, 2.52, true);
      curtain(w, r, last, t, 9.17, Math.max(2, Math.round((last - r) / 1.29)), -0.238, 2.52);
    } else curtain(w, first, last, t, 9.17, Math.max(2, Math.round((last-first) / 1.24)), -0.25, 2.52);
    w.ledge(0, W, 9.17, 10.64, -0.38, 0.68, pebbles);
    fluting(w,0,W,9.217,10.553,0.685,0.157);
    w.ledge(0, W, 9.13, 9.27, -0.39, 0.781, warm);
    w.ledge(0, W, 10.59, 10.71, -0.2, 0.735, stone);
    // Triangular ribs along the underside of the former open terrace.
    const n = Math.max(1, Math.round(W / 1.007));
    for (let j = 0; j < n; j++) {
      const a = (j * W) / n,
        b = a + W / n;
      const mid = w.at((a + b) / 2, 9.029, -0.18);
      w.ledge(a + 0.04, b - 0.04, 9.081, 9.15, -0.228, 0.655, grout);
      w.ledge(a, a + 0.06, 8.966, 9.172, -0.178, 0.71, stone);
      for (const x of [a, b]) rod(mid, w.at(x, 9.014, 0.676), 0.066, stone, 4);
      if (j % 3 === 1) rod(w.at(a + 0.5, 9.09, -0.025), w.at(a + 0.5, 8.926, -0.025), 0.102, black, 8);
    }
    curtain(w, first, last, 10.7, 13.97, Math.max(1, Math.round((last-first) / 1.53)), -0.04, 2.07, { split: 0.79, frame: black });
    w.ledge(0, W, 13.96, 15.27, -0.15, 0.389, pebbles);
    fluting(w,0,W,14.021,15.231,0.391,0.153);
    for (let u=first+0.549;u<last-0.414;u+=1.46) {
      w.ledge(u-0.304,u+0.304,13.527,13.583,-1.615,-1.054,new M(0xffebc6,1.42));
      w.ledge(u-0.33,u+0.33,13.576,13.688,-1.652,-1.011,zinc);
      for (const t of [u-0.242,u+0.242]) rod(w.at(t,13.64,-1.298),w.at(t,13.987,-1.298),0.013,black,4);
    }
    w.ledge(0, W, 15.22, 15.41, -0.21, 0.438, sill);
    if (W > 8) for (const x of [0, W - 0.31]) w.ledge(x, x + 0.31, t, 14.02, -0.267, 0.36, stone);
  });
  lid(ring, 15.27);
  rim(ring,15.27,0.151);
  laps(ring,15.27,0,1,0.948);
}

function terrace(p, open, caption) {
  closed(p, -0.15, terraceZ, pebbles, finish);
  edges(p, (w, i) => {
    const W = w.width;
    bands(w, 0, W, 0.135, terraceZ, 0, 1.12);
    w.ledge(0, W, terraceZ - 0.179, terraceZ, -0.16, 0.107, stone);
    if (open.includes(i)) {
      if (p === terraces[0] && i === 3) {
        w.ledge(0, W - 4.46, terraceZ, terraceZ + 0.928, -0.126, 0.024, pebbles);
      }
      return;
    }
    w.ledge(0, W, terraceZ, terraceZ + 0.911, -0.167, 0.078, pebbles);
    w.ledge(0, W, terraceZ + 0.911, terraceZ + 0.991, -0.18, 0.11, sill);
    if (W > 6) {
      rod(w.at(0, terraceZ + 1.13), w.at(W, terraceZ + 1.13), 0.027, bronze, 6);
      for (let k = 0.16; k < W; k += 1.36) rod(w.at(k, terraceZ + 0.96), w.at(k, terraceZ + 1.13), 0.022, bronze, 5);
    }
    if (caption === i) sign(w, 'ROBARTS LIBRARY', W * 0.49, 4.292, Math.min(4.3, W * 0.67), 0.241, 0.031);
  });
}

export function libraryLinks() {
  group('Robarts Library / glazed galleries and three entrance terraces');
  // OSM 20253475 and 20253476. The civic model had a 35.7 m prism over
  // the southern crossing and a completely empty gap on the north.
  gallery(
    [
      [391.31, 262.12],
      [415.57, 276.32],
      [415.57, 255.78],
      [408.63, 252.79],
    ],
    false,
  );
  gallery(
    [
      [390.44, 329.45],
      [408.93, 339.83],
      [415.48, 335.91],
      [415.48, 314.54],
    ],
    true,
  );
  terrace(terraces[0], [1, 3], 0);
  terrace(terraces[1], [0, 2], 1);
  terrace(terraces[2], [0, 3], 1);
  flight(southStair, true, true);
  flight(fisherStair, false);
  flight(northStair, false);
  // A pair of linear seams following the landing on the Harbord side.
  for (const x of [397.87, 399.46]) rod(v(x, 243.18, terraceZ), v(x, 257.67, terraceZ), 0.015, grout, 4);
}
