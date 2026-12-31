import {main123,landing123,grade123} from './darcy123-plan.js';
// Campus coordinates. Positive d goes into a room. HCD p.99–100,
// wall lengths from the City's 2025 massing. The arches and apron
// dimensions are estimated within the measured frontages.
import { sites } from './survey.js';
export const oddCentres = [4.24, 12.71, 21.27];
export const evenCentres = [4.21, 12.6, 21.07];
export const oddDepth = 1.18,
  springHalf = 1.461;
export const oddSteps = [
  [-0.648, 0.268],
  [-0.342, 0.418],
  [-0.036, 0.568],
  [0.27, 0.718],
];
export const darcyWalks = [
  [140971, 1],
  [140971, 3],
  [140918, 2],
  [141094, 1],
  [141094, 5],
  [141018, 11],
  [141111, 2],
  [141122, 1],
  [141122, 7],
];
export function glenOutline(id, i, at, ring) {
  if (+id === 140635 && i === 8) {
    for (const c of oddCentres) {
      const l = c - springHalf,
        r = c + springHalf;
      ring.push(at(l, 0), at(l, oddDepth - 0.024), at(r, oddDepth - 0.024), at(r, 0));
    }
  }
  if (+id === 140636 && i === 3) {
    for (const c of evenCentres)
      for (const sign of [-1, 1]) {
        const x = c + sign * 2.609;
        ring.push(at(x - 1.03, 0), at(x - 0.769, -0.464), at(x + 0.769, -0.464), at(x + 1.03, 0));
      }
  }
}
function face(id, i) {
  const r = sites[id][1],
    [x, y] = r[i],
    [a, b] = r[(i + 1) % r.length],
    w = Math.hypot(a - x, b - y),
    dx = (a - x) / w,
    dy = (b - y) / w;
  return { x, y, w, dx, dy };
}
const south = face(140635, 8),
  north = face(140636, 3),
  walks = [];
export const darcyLimit = (x) => -858.05 - ((x - 213.97) * 0.48) / 92.15 + 0.143;
export function glenHeight(x, y) {
  if (x >= 215.43 && x <= 295.81 && y >= -867.28 && y <= darcyLimit(x)) {
    for (const f of walks) {
      const u = (x - f.x) * f.dx + (y - f.y) * f.dy;
      const d = (y - f.y) * f.dx - (x - f.x) * f.dy;
      if (u < -0.012 || u > f.w + 0.012 || d > 0.342) continue;
      if(f.dual123)return grade123(u,d);
      for (const e of f.entries)
        if (Math.abs(e.x - u) < (e.porch ? e.half : 0.619)) {
          if (e.porch) {
            for (let n = westSteps.length - 1; n >= 0; n--) if (d >= westSteps[n][0]) return westSteps[n][1];
          } else if (d >= -0.204) return 0.32;
        }
      return 0.16;
    }
  }
  if (y < -863.71 - oddDepth || y > -849.23 || x < 60.8 || x > 127.66) return;
  if (x >= 65.5 && x <= 91.22 && y < -861.86) {
    const u = (x - south.x) * south.dx + (y - south.y) * south.dy,
      d = (y - south.y) * south.dx - (x - south.x) * south.dy;
    if (d < oddDepth && oddCentres.some((c) => Math.abs(c - u) < springHalf)) {
      for (let j = oddSteps.length - 1; j >= 0; j--) if (d >= oddSteps[j][0]) return oddSteps[j][1];
    }
    if (d <= 0.092) return 0.179;
  }
  if (x >= 65.87 && x <= 91.37 && y > -851.53 && y < -849.32) return 0.179;
  if (x <= 95.92 && y >= -862.15 && y <= -851.26) return 0.149;
  if (x >= 95.75 && y >= -856.39 && y <= -851.43) return 0.151;
}

// Front walk axes and porch profiles stand on the Campus ring itself;
// the context.txt rings on the other side of the seam use a different fit.
const doorNumbers = {
  '141018/11': ['109', '111', '111A'],
  '141111/2': ['113'],
  '141122/1': ['115'],
  '141094/1': ['117'],
  '141094/5': ['119'],
  '140918/2': ['123'],
  '140971/1': ['129', '131'],
  '140971/3': ['133'],
};
export const westSteps = [
  [-1.256, 0.287],
  [-1.058, 0.43],
  [-0.86, 0.573],
  [-0.646, 0.711],
];
export const entryData = new Map();
import { sidePlaces } from './addresses.js';
for (const [id, i] of darcyWalks) {
  const f = face(id, i),
    row = sidePlaces[id][4][i],
    title = doorNumbers[id + '/' + i];
  const units = [];
  if (row) {
    const pitch = f.w / row.length;
    for (let k = 0; k < row.length; k++)
      if ('dp'.includes(row[k])) {
        const porch = row[k] === 'p',
          d = porch ? 0.328 : 0.269,
          x = (k + 0.5) * pitch;
        units.push({ x, d, porch, half: Math.min(0.948, pitch * 0.483), no: title[units.length], k });
      }
  }
  if(id===140918){
    f.dual123=true;
    units[0].x=main123;
    units.push({x:landing123,d:.269,porch:false,half:.51,no:'123',k:-1});
  }
  f.entries = units;
  walks.push(f);
  entryData.set(id + '/' + i, f);
}
for (const [id, i] of [
  [140635, 8],
  [140636, 3],
]) {
  const row = face(id, i),
    odd = id === 140635;
  row.entries = (odd ? oddCentres : evenCentres).flatMap((c, j) =>
    [-1, 1].map((s) => ({
      x: c + s * (odd ? (springHalf - 0.261 + 0.108) * 0.5 : 0.837),
      d: odd ? oddDepth : 0.084,
      no: String(odd ? (s === -1 ? 5 : 7) + 4 * j : (s === -1 ? 12 : 10) - 4 * j),
    })),
  );
  entryData.set(id + '/' + i, row);
}
export function walkOutline(id, i, at, ring) {
  const face = entryData.get(id + '/' + i);
  if (!face || id === 140635 || id === 140636) return;
  const entries = face.entries;
  const row = sidePlaces[id][4][i];
  if (!row) return;
  if(face.dual123){
    for(const e of entries){
      const r=e.k<0?.413:.467;
      ring.push(at(e.x-r,0),at(e.x-r,.237),at(e.x+.309,.237),at(e.x+.309,.132),
        at(e.x+.374,.132),at(e.x+.374,.237),at(e.x+r,.237),at(e.x+r,0));
    }
    return;
  }
  const slot = face.w / row.length;
  for (let k = 0; k < row.length; k++) {
    const x = (k + 0.5) * slot;
    if (row[k] === 'b') {
      const r = Math.min(slot * 0.483, 1.126);
      ring.push(at(x - r, 0), at(x - r * 0.69, -0.52), at(x + r * 0.69, -0.52), at(x + r, 0));
    } else {
      const e = entries.find((v) => v.k === k);
      if (!e) continue;
      const l = x - 0.47,
        r = x + 0.47,
        d = e.d - 0.027;
      ring.push(
        at(l, 0),
        at(l, d),
        at(r - 0.114, d),
        at(r - 0.114, d - 0.098),
        at(r - 0.068, d - 0.098),
        at(r - 0.068, d),
        at(r, d),
        at(r, 0),
      );
    }
  }
}
