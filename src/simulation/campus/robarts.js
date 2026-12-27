import { huronSteps } from './robarts-huron.js';
import { georgeLevel } from './robarts-george.js';
import { sussexLevel } from './robarts-sussex.js';

// Stair nosings, glazing sills and walk heights use a common section.
// Plan centre lines: OSM 395458834, 395458836 and 27991232. The three
// entrance terraces are solid. There is no path underneath these flights.
export const terraceZ = 4.73;
function stair(x, y, X, Y, width, landing, count = 28, top = terraceZ) {
  const len = Math.hypot(X - x, Y - y);
  const c = (X - x) / len,
    s = (Y - y) / len,
    half = width / 2,
    rise = (top - 0.166) / count;
  const run = (len - landing) / count;
  const steps = [];
  for (let i = 0; i < count; i++) {
    const a = i * run + (i >= count / 2 ? landing : 0);
    const b = a + run + (i + 1 === count / 2 ? landing : 0);
    steps.push([a, b, 0.166 + (i + 1) * rise]);
  }
  return { x, y, X, Y, c, s, len, half, rise, run, count, top, landing, steps };
}
export const southStair = stair(398.6, 229.2, 398.58, 243.12, 4.44, 2.42);
export const fisherStair = stair(434.83, 256.38, 424.69, 262.45, 4.1, 1.61);
export const northStair = stair(432.06, 331.74, 422.98, 336.94, 3.22, 1.33);
export const wrightStair = stair(401.27, 191.39, 404.06, 191.39, 3.01, 0, 9, 1.6);
export const terraces = [
  [
    [396.36, 242.96],
    [396.36, 260.16],
    [405.01, 255.18],
    [401.02, 243.02],
  ],
  [
    [414.89, 256.1],
    [414.89, 268.37],
    [425.93, 264.14],
    [423.71, 260.54],
    [418.63, 256.23],
  ],
  [
    [415.08, 329.25],
    [415.08, 335.07],
    [419.42, 336.49],
    [423.78, 338.34],
    [422.17, 335.54],
  ],
];
export function onTerrace(p, x, y) {
  let inside = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const a = p[i],
      b = p[j];
    if (a[1] > y !== b[1] > y && x < a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1])) inside = !inside;
  }
  return inside;
}
export function flightGrade(f, x, y) {
  const dx = x - f.x,
    dy = y - f.y;
  const u = dx * f.c + dy * f.s;
  if (u < -0.01 || u > f.len + 0.24 || Math.abs(dx * f.s - dy * f.c) > f.half + 0.02) return null;
  for (const [, end, z] of f.steps) if (u < end) return z;
  return f.top;
}
export function robartsLevel(x, y) {
  if (x < 267 || x > 536 || y < 188 || y > 464) return null;
  if (y > 390) return sussexLevel(x, y);
  if (x < 310) return huronSteps(x, y);
  if (x > 470) return georgeLevel(x, y);
  if (x < 396 || x > 437) return null;
  if (y < 195) {
    if (x >= 404.05 && x <= 405.58 && Math.abs(y - 191.39) <= 1.52) return 1.6;
    return flightGrade(wrightStair, x, y);
  }
  if (y < 229 || y > 339) return null;
  const stair = y > 320 ? northStair : x < 407 ? southStair : fisherStair;
  return flightGrade(stair, x, y) ?? (onTerrace(terraces[y > 320 ? 2 : x < 407 ? 0 : 1], x, y) ? terraceZ : null);
}
