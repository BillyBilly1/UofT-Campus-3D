import {brickedArches} from './baldwin-corner.js';
import { stAndrewRoof } from './market-houses.js';
import { customBays, tapPhongAbove } from './upper-bays.js';
import { streetAbove } from './arcades.js';
import { pharmacyWall } from './feature-walls.js';
import {
  B,
  stile,
  rail,
  v,
  quad,
  panel,
  wall,
  paint,
  ring,
  ellipse,
  pipe,
  ledge,
  iron,
  ink,
  stone,
  cream,
  ash,
  lights,
  glazing,
  enamel,
  shadow,
  limestone,
  deep,
  zinc,
  lead,
  line,
  pair,
} from './detail.js';

function masonryArch(l, r, z, rise, cap, wallM, m, k, returns = 0.149) {
  const x = 0.5 * (l + r),
    w = (r - l) * 0.5;
  const p = (i, d = 0, y = 0) =>
    v(x - (w + d) * Math.cos((i * Math.PI) / k), y, z + (rise + d) * Math.sin((i * Math.PI) / k));
  for (let i = 0; i < k; i++) {
    const a = p(i),
      b = p(i + 1),
      u = p(i, 0, -returns),
      t = p(i + 1, 0, -returns);
    quad(a, b, v(b.x, 0, cap), v(a.x, 0, cap), wallM);
    quad(u, t, p(i + 1, 0.172, -returns), p(i, 0.172, -returns), i === Math.floor(k / 2) ? limestone : m);
    // Intrados faces the opening. The outer band still faces the sky.
    quad(t, u, p(i, 0, 0.188), p(i + 1, 0, 0.188), m);
    quad(p(i, 0.172, -returns), p(i + 1, 0.172, -returns), p(i + 1, 0.172, 0.04), p(i, 0.172, 0.04), m);
    if (i)
      quad(
        p(i, 0, -returns - 0.004),
        p(i, 0.164, -returns - 0.004),
        p(i + 0.045, 0.164, -returns - 0.004),
        p(i + 0.045, 0, -returns - 0.004),
        stone,
      );
  }
  // Clip the glazing to the arched head and carry the same opening into
  // the two returns. Rectangular glass used to protrude past both shoulders.
  for(let i=0;i<k;i++){
    const a=p(i,0,.163), b=p(i+1,0,.163);
    quad(v(a.x,.163,z-.012),v(b.x,.163,z-.012),b,a,glazing(-7));
  }
  // Close the curved recess across its full depth; the glass still
  // reveals the soffit and side walls when viewed obliquely from below.
  for (let i = 0; i < k; i++) quad(p(i+1,0,.188),p(i,0,.188),p(i,0,.549),p(i+1,0,.549),deep);
  quad(v(l,.157,z-.017),v(r,.157,z-.017),v(r,.549,z-.017),v(l,.549,z-.017),ink);
  panel(l, r, 0.548, z - 0.034, z + rise + 0.071, deep);
  B(l, -0.023, z - 0.064, r, 0.112, z + 0.042, ink);
}
export function sash(a, b, z, t, m, form = 'w', frame = cream, course = stone, loose = false) {
  const w = b - a,
    x = (a + b) * 0.5,
    h = t - z;
  const arched = form === 'r' || form === 'a';
  const r = Math.min(
    w * (form === 'g' ? 0.446 : form === 't' ? 0.379 : 0.291),
    form === 'g' ? 2.43 : form === 't' ? 1.118 : form === 'r' ? 1.072 : 0.761,
  );
  const l = x - r,
    u = x + r;
  if (form === 'i' || form === 'o') {
    panel(a, b, 0, z, t, m);
    if (form === 'o') {
      const radius = Math.min(r * 0.86, h * 0.27);
      ellipse(x, -0.016, z + h * 0.58, 2 * radius, 2 * radius, ink);
      ring(x, -0.035, z + h * 0.58, radius + 0.071, radius + 0.071, course, 0.144);
      ring(x, -0.039, z + h * 0.58, radius - 0.075, radius - 0.075, frame, 0.036);
    }
    return;
  }
  const sill = z + h * (form === 'g' ? 0.14 : 0.218),
    head = t - h * (form === 'g' ? 0.098 : 0.162);
  const rise = form === 'r' ? Math.min(r, h * 0.248) : form === 'a' ? 0.216 : 0;
  const k = head - rise;
  panel(a, l, 0, z, t, m);
  panel(u, b, 0, z, t, m);
  panel(l, u, 0, z, sill, m);
  if (arched) masonryArch(l, u, k, rise, t, m, m, form === 'r' ? 13 : 7);
  else panel(l, u, 0, k, t, m);
  const panes = form === 'g' ? Math.max(3, Math.floor((2 * r) / 0.794)) : form === 't' ? 3 : r > 0.77 ? 2 : 1;
  lights(l, u, sill, k, panes, frame, 0, Math.min(1.33, r * 1.51));
  for (const pos of [l, u]) stile(pos - 0.039, 0.062, sill, pos + 0.039, 0.151, k, frame);
  for (const y of [sill + 0.041, k - 0.053, sill + (k - sill) * (form === 'g' ? 0.763 : 0.501)])
    rail(l, 0.049, y - 0.036, u, 0.149, y + 0.035, frame);
  if (loose) return;
  ledge(l - 0.071, u + 0.071, 0.153, sill - 0.099, 0.114, course);
  if (!arched) {
    rail(l - 0.1, -0.073, k, u + 0.1, 0.042, k + 0.145, course);
    if (form === 'w' || form === 't') panel(l - 0.086, u + 0.083, -0.076, k + 0.087, k + 0.118, limestone);
  }
  if (form === 't')
    for (const sign of pair) {
      const q = x + (r / 3) * sign;
      stile(q - 0.048, 0.021, sill, q + 0.049, 0.112, k, frame);
    }
  if (form === 'g' && w > 3.1) {
    panel(l + 0.042, u - 0.042, 0.384, head - 0.683, head - 0.054, ash);
    for (let i = 0; i < 5; i++)
      panel(l + 0.085, u - 0.088, 0.379, head - 0.114 - i * 0.105, head - 0.083 - i * 0.105, cream);
  }
}
function cornice(a, b, z, m, mode) {
  ledge(a, b, 0.158, z - 0.292, 0.104, m);
  ledge(a - 0.019, b + 0.019, 0.231, z - 0.126, 0.156, mode === 'mocambo' ? lead : stone);
  ledge(a - 0.027, b + 0.027, 0.284, z + 0.02, 0.074, mode === 'mocambo' ? ink : ash);
  const n = Math.max(2, Math.round((b - a) / (mode === 'mocambo' ? 0.292 : 0.418)));
  for (let i = 0; i < n; i++) {
    const x = a + ((b - a) * (i + 0.5)) / n;
    B(x - 0.067, -0.184, z - 0.209, x + 0.074, 0.047, z - 0.116, m);
  }
}
function palmBlock(a, b, z, t) {
  const w = b - a;
  for (let k = 0; k < 2; k++)
    for (let j = 0; j < 4; j++) {
      const p = a + (j * w) / 4,
        q = p + w / 4;
      const bottom = z + (t - z) * k * 0.5;
      sash(p, q, bottom, bottom + (t - z) * 0.5, wall.honey, k ? 'a' : 'w', paint.ink, k ? stone : limestone);
      if (k && j) {
        B(p - 0.111, -0.121, 6.268, p + 0.11, 0.057, t - 0.244, wall.honey);
        for (const h of [6.29, 6.442, 8.916, 9.06, t - 0.52])
          B(p - 0.152, -0.166, h, p + 0.156, 0.012, h + 0.077, wall.honey);
      }
    }
  const frieze = t - 0.472;
  B(a, -0.083, frieze, b, 0.02, t - 0.28, limestone);
  for (let j = 0; j < 15; j++) {
    const p = a + ((j + 0.5) * w) / 15;
    B(p - 0.042, -0.123, frieze, p + 0.042, 0.009, t - 0.272, wall.honey);
  }
  cornice(a, b, t, wall.honey, 'mocambo');
}
function airConditioner(x, z) {
  B(x - 0.321, -0.316, z, x + 0.321, 0.084, z + 0.327, enamel);
  panel(x - 0.303, x + 0.306, -0.321, z + 0.041, z + 0.282, shadow);
  for (let j = 0; j < 6; j++) panel(x - 0.31, x + 0.31, -0.324, z + 0.066 + j * 0.036, z + 0.083 + j * 0.036, enamel);
}
export function shopUpper(id, q, h, z) {
  const { start: a, end: b, wall: colour, levels, no, style } = q,
    w = b - a;
  if (id === 140466) return;
  if (id === 140656) return brickedArches(q,z,h);
  if (id === 140657 && (no === '8' || no === '6')) return stAndrewRoof(q, z, h);
  if (no === '360') return tapPhongAbove(q, z, h);
  if (no === '474') return pharmacyWall(q, z, h);
  if (no === '462–464') {
    palmBlock(a, b, z, h);
    return;
  }
  if (customBays(id, q, z, h, masonryArch)) return;
  if (!levels.length) return;
  if (streetAbove(q, z, h, sash)) return;
  const frame = [141135, 140462, 140473, 140509, 140657].includes(id) ? paint.charcoal : cream;
  const m = wall[colour];
  const band = levels.length;
  for (let i = 0; i < band; i++) {
    const y = z + (i * (h - z)) / band,
      t = z + ((i + 1) * (h - z)) / band;
    const s = levels[i],
      pitch = w / s.length;
    for (let j = 0; j < s.length; j++)
      sash(
        a + j * pitch,
        a + (j + 1) * pitch,
        y,
        t,
        m,
        s[j],
        frame,
        ['ox', 'red', 'scarlet'].includes(colour) ? stone : limestone,
      );
    if (i) ledge(a, b, 0.058, y - 0.088, 0.107, m);
  }
  if (
    [
      '448',
      '346',
      '454–456',
      '452',
      '441',
      '328',
      '322',
      '410',
      '345',
      '343',
      '404',
      '387',
      '381',
      '367',
      '430',
      '426',
      '466',
    ].includes(no)
  )
    airConditioner(b - w * 0.231, z + ((h - z) / band) * 0.224);
  if (['ox', 'red', 'rust', 'plum', 'honey', 'clay'].includes(colour)) cornice(a, b, h, m);
  else ledge(a, b, 0.139, h - 0.113, 0.174, limestone);
  if (style === 'wood' || style === 'frame' || style === 'edge') {
    const x = a + 0.062;
    pipe(x, -0.132, z + 0.098, h, 0.044, zinc, 6);
    for (let u = z + 0.438; u < h; u += 2.361) B(x - 0.057, -0.19, u, x + 0.064, 0.03, u + 0.056, iron);
  }
  if (no === '403' || no === '352' || no === '363' || no === '328' || no === '303') {
    B(a + 0.215, -0.11, z + 0.019, b - 0.215, 0.07, z + 0.431, ink);
    line(
      no === '403'
        ? 'NAIL DIARY'
        : no === '328'
          ? 'CATHERINE HAIR SALON'
          : no === '303'
            ? 'HONG KONG HAIR DESIGN'
            : no === '352'
              ? 'NULAND REALTY INC.'
              : '363A',
      a + w * 0.5,
      -0.116,
      z + 0.213,
      w - 0.73,
      0.194,
      cream,
    );
  }
}
