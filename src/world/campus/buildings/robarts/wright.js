import { westDeck, labFelt } from './wright-roof.js';
import { faceBrick } from '../../../../engine/materials/masonry.js';
import {
  westEntry,
  spandrels,
  workroom,
  sash,
  controlJoint,
  intake,
  labRoofs,
  timingRoof,
  lectureRoof,
} from './wright-detail.js';
import {
  foyer,
  group,
  B,
  wall,
  edges,
  closed,
  rect,
  lid,
  quad,
  v,
  M,
  stone,
  pebbles,
  shade,
  zinc,
  charcoal,
  sill,
  bronze,
  entry,
  curtain,
  reveal,
  rod,
} from './cast.js';
import { eastConnector } from './wright-doors.js';
import { harbordFront } from './wright-harbord.js';
import { eastSteps, westSteps } from './wright-steps.js';
import { stairwell, labsWing, labsEntrance, labsForecourt } from '../context-lab.js';

const brick = () => new M(0x9d7d64, faceBrick);
const dark = new M(0x676460, 0.0212),
  aluminium = new M(0xc1c4c0, 0.44);
const coping = new M(0x829989, 0.35),
  blue = new M(0x93bbc7, 0.38);

function westLaboratories(f) {
  const W = f.width;
  f.ledge(0, W, -0.07, 0.92, -0.35, 0.204, stone);
  // Two projecting teaching floors, charcoal tile spandrels and narrow
  // corner lights. The research floors above have individual punched sashes.
  for (let i = 0; i < 7; i++) {
    const a = (i * W) / 7,
      b = a + W / 7;
    f.ledge(a, a + 0.35, 0.9, 8.12, -0.16, 0.351, stone);
    for (let z of [0.92, 4.58]) {
      f.ledge(a + 0.35, b, z, z + 1.29, -0.26, 0.238, dark);
      spandrels(f, a + 0.35, b, z, z + 1.29, 0.238);
      workroom(f, a + 0.35, b, z + 1.29, z + 3.66, 0.139, 2.48, i + Math.round(z));
      curtain(f, a + 0.35, b, z + 1.29, z + 3.66, 4, 0.139, 2.48, {
        split: 0.23,
        frame: aluminium,
        light: i % 4 !== 0,
      });
    }
  }
  f.ledge(0, W, 8.18, 8.47, -0.21, 0.43, sill);
  for (let j = 0; j < 4; j++) {
    const z = 8.47 + j * 3.63;
    f.panel(0, W, z, z + 0.99, 0, brick());
    f.panel(0, W, z + 2.88, z + 3.63, 0, brick());
    for (let i = 0; i < 15; i++) {
      const l = (W * i) / 15,
        r = (W * (i + 1)) / 15;
      f.panel(l, l + 0.51, z + 0.99, z + 2.88, 0, brick());
      f.panel(r - 0.51, r, z + 0.99, z + 2.88, 0, brick());
      reveal(f, l + 0.51, r - 0.51, z + 0.99, z + 2.88, { frame: zinc, plane: -0.21, depth: 1.29, blind: false });
      sash(f, l + 0.51, r - 0.51, z + 0.99, z + 2.88, i, j);
    }
  }
  f.panel(0, W, 22.98, 25.55, 0, brick());
  f.ledge(0, W, 23.078, 23.271, -0.12, 0.072, sill);
  for (let x = 1.167; x < W - 0.721; x += 2.534) {
    f.ledge(x - 0.006, x + 0.006, 23.271, 25.541, -0.021, 0.01, pebbles);
    f.ledge(x - 0.056, x + 0.056, 25.37, 25.523, -0.083, 0.161, bronze);
  }
  f.ledge(0, W, 25.49, 25.72, -0.33, 0.18, bronze);
}

function longWing(f, n, zTop, service) {
  const W = f.width;
  f.ledge(0, W, -0.161, 0.123, -0.43, 0.149, stone);
  for (let i = 0; i < n; i++) {
    const l = (i * W) / n,
      r = ((i + 1) * W) / n;
    const count = Math.floor((zTop - 0.74) / 3.61);
    const entrance = service && i === 2;
    f.ledge(l, entrance ? l + 0.38 : r, 0.123, 0.74, -0.43, 0.149, stone);
    for (let k = 0; k < count; k++) {
      const z = 0.74 + 3.61 * k;
      f.ledge(l, l + 0.381, z, z + 3.61, -0.26, 0.132, sill);
      f.ledge(l + 0.016, l + 0.365, z + 0.034, z + 3.59, 0.127, 0.158, aluminium);
      if (!k && entrance) {
        entry(f, (l + r + 0.38) / 2, 0.151, r - l - 0.38, 3.69);
        foyer(f, l + 0.38, r, 0.151, 3.69, -0.15, 3.41);
        f.ledge(l + 0.38, r, 3.68, z + 3.61, -0.21, 0.67, stone);
        continue;
      }
      f.ledge(l + 0.38, r, z, z + 0.69, -0.24, 0.04, dark);
      f.ledge(l + 0.38, r, z + 2.65, z + 3.61, -0.16, 0.049, brick());
      spandrels(f, l + 0.38, r, z, z + 0.69, 0.04);
      if (k < 2 || (2 * i + k) % 3 === 0) workroom(f, l + 0.38, r, z + 0.69, z + 2.65, -0.097, 2.16, i + k);
      if (k >= 1 && (i + 3 * k) % 5 === 0) {
        const w = (r - l - 0.38) * 0.644;
        const c = (l + r + 0.38) / 2;
        intake(f, c - w / 2, c + w / 2, z + 2.882, z + 3.387, 0.078, 4);
      }
      curtain(f, l + 0.38, r, z + 0.69, z + 2.65, 4, -0.097, 2.16, {
        frame: zinc,
        light: (i + 3 * k) % 5 === 2,
        split: 0.75,
      });
      f.ledge(l + 0.38, r, z + 0.587, z + 0.73, -0.13, 0.16, sill);
      if (i % 3 === k % 3) f.panel(l + 0.92, r - 0.93, z + 1.95, z + 2.61, -0.33, pebbles);
    }
    const tail = 0.74 + count * 3.61;
    f.panel(l, r, tail, zTop, 0, brick());
    if (zTop - tail > 1.15) {
      f.ledge(l, l + 0.38, tail, zTop, -0.28, 0.157, sill);
      f.ledge(l + 0.38, r, tail, tail + 0.319, -0.076, 0.054, dark);
      intake(f, l + 0.641, r - 0.216, tail + 0.482, zTop - 0.277, 0.003, 6);
    }
  }
  f.ledge(0, W, zTop - 0.19, zTop + 0.16, -0.28, 0.235, stone);
}

function timingCentre() {
  const p = [
    [333.79, 111.97],
    [333.69, 122.97],
    [334.08, 127.76],
    [378.59, 128.62],
    [378.74, 112.22],
  ];
  edges(p, (f, k) => {
    const W = f.width;
    if (k === 0) {
      f.ledge(0, W, 3.24, 3.65, -2.1, 0.09, shade);
      f.panel(0, W, -0.083, 3.25, -1.88, shade);
      f.ledge(0, 0.35, -0.083, 3.56, -1.93, 0.071, pebbles);
      f.ledge(W - 0.35, W, -0.083, 3.56, -1.93, 0.071, pebbles);
      for (let j = 0; j < 4; j++) {
        const z = 3.62 + j * 3.43;
        f.ledge(0, W, z, z + 1.53, -0.35, 0.159, blue);
        curtain(f, 0, W, z + 1.53, z + 2.58, 6, 0.047, 1.48, { frame: zinc, split: 0.43, light: j % 3 === 0 });
        f.ledge(0, W, z + 2.58, z + 3.43, -0.31, 0.159, blue);
      }
      for (let i = 0; i <= 6; i++)
        f.ledge((i * W) / 6 - 0.028, (i * W) / 6 + 0.028, 3.63, 17.32, 0.16, 0.214, zinc);
    } else if (k === 4 || k === 3) longWing(f, k === 3 ? 3 : 8, 17.32, true);
    else f.panel(0, W, -0.12, 17.32, 0, k === 1 ? blue : brick());
    f.ledge(0, W, 17.28, 17.55, -0.24, 0.146, zinc);
  });
  lid(p, 17.32);
  timingRoof(p);
}

export function wrightLabs() {
  group('Ramsay Wright Laboratories / teaching wing and Biological Timing centre');
  const p = [
    [332.21, 128.13],
    [331.91, 165.76],
    [340.11, 165.85],
    [340.09, 168.66],
    [343.7, 168.69],
    [343.6, 165.89],
    [351.99, 165.93],
    [352.09, 154.24],
    [352.12, 128.18],
  ];
  edges(p, (f, i) => {
    if (!i) westLaboratories(f);
    else if (i === 1 || i === 5 || i === 6) longWing(f, i === 6 ? 2 : 1, 25.55, false);
    else if (i === 3) {
      const w = f.width;
      f.panel(0, w, -0.11, 25.55, -2.406, brick());
      for (let j = 0; j < 6; j++) {
        const z = 0.78 + j * 3.81;
        f.ledge(0, w, z - 0.91, z + 0.21, -1.33, 0.09, brick());
        curtain(f, 0, w, z + 0.21, z + 2.91, 2, -0.38, 1.9, { split: 0.47 });
        for (let k = 0; k < 14; k++) {
          const x = 0.271 + ((w - 0.542) * k) / 14;
          const h = z + 0.129 + (k + 1) * 0.188;
          f.ledge(x, x + (w - 0.542) / 14, h - 0.211, h, -1.924, -0.712, stone);
          if (k % 3 === 0) rod(f.at(x, h, -0.763), f.at(x, h + 0.774, -0.763), 0.019, zinc, 5);
        }
        rod(f.at(0.271, z + 1.091, -0.763), f.at(w - 0.271, z + 3.723, -0.763), 0.042, aluminium, 6);
      }
      f.ledge(0, w, 22.71, 25.55, -1.36, 0.12, brick());
    } else f.panel(0, f.width, -0.11, 25.55, 0, brick());
    f.ledge(0, f.width, 25.5, 25.7, -0.19, 0.144, zinc);
  });
  westDeck(p);
  const east = [
    [352.09, 154.24],
    [440.08, 154.74],
    [441.57, 154.75],
    [441.64, 146.5],
    [444.75, 146.52],
    [444.78, 142.48],
    [441.71, 142.46],
    [441.78, 134.15],
    [440.11, 134.13],
    [352.08, 133.41],
  ];
  edges(east, (f, i) => {
    if (i === 0) harbordFront(f);
    else if (i === 8) longWing(f, 15, 22.43, true);
    else if (i === 4) stairwell(f);
    else if (i === 2 || i === 6) longWing(f, 2, 23.73, false);
    else f.panel(0, f.width, -0.176, i === 9 ? 22.43 : 23.73, 0, brick());
  });
  lid(east, 22.43, labFelt);
  const head = [[440.08, 154.74], ...east.slice(2, 9)];
  lid(head, 23.73);
  wall(head.at(-1), head[0]).panel(0, 20.61, 22.43, 23.73, 0, brick());
  const plant = rect(352.34, 134.38, 371.08, 146.2);
  closed(plant, 22.41, 35.24, brick());
  edges(plant, (f) => {
    f.ledge(0, f.width, 35.09, 35.4, -0.23, 0.149, sill);
    for (let x = 0.61; x < f.width - 2; x += 3.39) {
      intake(f, x, x + 1.79, 28.39, 31.78, 0.049, 18);
      f.ledge(x - 0.21, x + 2.006, 28.124, 28.309, -0.053, 0.226, stone);
      f.ledge(x - 0.13, x - 0.102, 22.623, 35.069, -0.021, 0.059, pebbles);
    }
  });
  timingCentre();
  labsWing();
  labRoofs(p, east, head, plant);
  labsForecourt();
  labsEntrance();
  // Glacial boulders along the west teaching wing, on the lab forecourt.
  for (const [x, y, s] of [
    [330.2, 175.7, 0.87],
    [330, 183.37, 1.16],
    [331.7, 186.23, 0.74],
    [333.6, 187.44, 0.79],
    [342.18, 193.1, 1.09],
    [337.94, 190.11, 0.64],
  ]) {
    const a = Array.from({ length: 7 }, (_, i) => {
      const theta = (i * -2 * Math.PI) / 7,
        r = s * (0.78 + 0.23 * Math.sin(8.3 * x + i * 7));
      return [x + r * Math.cos(theta), y + r * 0.72 * Math.sin(theta)];
    });
    const b = a.map(([u, w]) => [x + (u - x) * 0.73 + 0.16, y + (w - y) * 0.71]);
    closed(b, 0.1, 0.63 * s, pebbles);
    for (let i = 0; i < 7; i++) {
      const k = (i + 1) % 7;
      quad(
        v(...a[k], 0.072),
        v(...a[i], 0.072),
        v(...b[i], s * 0.64),
        v(...b[k], s * 0.64),
        new M(i % 2 ? 0x928d8a : 0x796e66, 0.0213),
      );
    }
  }
}

// The long blank north wall, copper coping and fan-shaped east wall belong
// to the low lecture theatre. The six-storey laboratory stops 38 m earlier.
export function wrightTheatre() {
  group('Ramsay Wright / Harbord lecture theatre and raised west entrance');
  const p = [
    [405.3, 164.76],
    [404.09, 164.75],
    [403.89, 189.87],
    [405.46, 189.88],
    [405.43, 193.19],
    [422.25, 193.33],
    [422.26, 191.96],
    [426.93, 191.46],
    [432.23, 189.97],
    [437.47, 187.64],
    [436.54, 176.22],
    [437.65, 167.71],
    [434.18, 166.15],
    [430.26, 164.74],
    [424.62, 163.61],
    [418.88, 162.98],
    [418.95, 154.57],
    [410.45, 154.52],
    [410.39, 161.56],
    [405.33, 161.52],
  ];
  edges(p, (f, i) => {
    const W = f.width;
    if (i === 1 || i === 3 || i === 15 || i === 17 || i === 19) {
      const sideDoor = i === 1 ? W / 7 : 0;
      f.ledge(sideDoor, W, -0.167, i === 15 ? 1.6 : 1.58, -0.301, 0.15, stone);
      if (i === 15) {
        eastConnector(f);
      } else if (i === 3) {
        westEntry(f);
      } else {
        const n = i === 1 ? 7 : Math.ceil(W / 3.42);
        for (let j = 0; j < n; j++) {
          const a = (W * j) / n,
            b = a + W / n;
          if (i === 1 && j === 0) {
            // OSM entrance 807336387, where the north lawn walk meets the west elevation.
            f.ledge(a, a + 0.232, -0.084, 5.369, -0.271, 0.221, stone);
            f.ledge(b - 0.227, b, -0.084, 5.369, -0.27, 0.205, stone);
            entry(f, b * 0.5, 0.166, b - 0.454, 3.53);
            foyer(f, 0.23, b - 0.226, 0.166, 3.53, -0.15, 3.41);
            f.ledge(0.226, b - 0.228, 3.526, 3.808, -0.241, 1.12, aluminium);
            curtain(f, 0.227, b - 0.226, 3.806, 5.364, 3, -0.137, 2.468, { split: 0, frame: aluminium });
            B(400.139, 164.116, 0.039, 404.329, 168.108, 0.166, pebbles);
            continue;
          }
          f.ledge(a, a + 0.234, 1.58, 5.37, -0.137, 0.16, stone);
          f.ledge(a + 0.234, b, 1.58, 2.68, -0.27, -0.026, dark);
          spandrels(f, a + 0.234, b, 1.58, 2.68, -0.026);
          foyer(f, a + 0.234, b, 2.68, 5.36, -0.128, 2.55, true);
          curtain(f, a + 0.234, b, 2.68, 5.36, 2, -0.128, 2.55, {
            frame: aluminium,
            split: 0.26,
            light: j % 2 === 1,
          });
        }
      }
      if (i !== 15) f.ledge(0, W, 5.36, 5.93, -0.31, 0.17, stone);
    } else {
      f.ledge(0, W, -0.155, 1.58, -0.286, 0.149, stone);
      f.panel(0, W, 1.58, 5.93, 0, brick());
      controlJoint(f, W, 1.672, 5.855);
      f.ledge(0, W, 1.57, 1.66, -0.231, 0.22, sill);
    }
    f.ledge(0, W, 5.87, 6.22, -0.252, 0.18, coping);
    f.ledge(0, W, 6.19, 6.27, -0.34, 0.263, zinc);
  });
  lid(p, 6.09, new M(0xc4c2bb, 0.0214));
  eastSteps();
  westSteps();
  lectureRoof(p);
  B(396.03, 189.72, 0.033, 401.32, 193.01, 0.166, stone);
  for (let x = 396.11; x < 401; x += 1.13) B(x, 189.75, 0.166, x + 0.022, 192.87, 0.169, pebbles);
}
