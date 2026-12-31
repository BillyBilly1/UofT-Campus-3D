// Visible joinery on the Spadina and Walmer frontages. Madison uses its
// inventory notes instead. The stone cutting, metalwork and glass pattern
// are interpretations; the stepped plan defines the widths of the openings.
import {
  B,
  v,
  panel,
  rod,
  inscription,
  archCourse,
  iron,
  cream,
  white,
  brass,
  bronze,
  stone,
  sill,
  timber,
  moss,
  band,
  ash,
  lead,
  glazing,
} from './parts.js';
import { bracket, pairDoors } from './joinery.js';
const pair = new Set([
  359905, 357487, 359911, 359907, 357380, 357407, 359846, 357328, 357807, 357758, 357045, 357482, 357333, 357470,
  357474, 357819, 357145, 357467, 359909, 357641, 357638, 357640, 359964,
]);
const arts = new Set([
  357605, 357374, 357224, 357021, 356980, 357260, 357873, 357246, 357289, 357926, 357367, 357918, 357914, 357518,
  357675, 357512, 357610,
]);
const segment = new Set([
  359905, 359907, 359906, 356952, 357345, 356991, 357043, 356986, 357404, 357676, 357807, 357751, 357209, 357255,
  357894, 357482, 357922, 357030, 357802, 357145, 357467, 358027, 359964, 359971, 357497, 357665,
]);

export function pairedEntry(id, x, z, door, h, w, trim, no, note) {
  if (door < 1.172 || w < 2.087 || !(pair.has(id) || note.includes('walkup') || note.includes('paired bays')))
    return false;
  const m = trim === white || trim === cream ? timber : trim;
  pairDoors(x, door, z, h, 0.241, m, trim);
  if(id===359964 && no==='77'){
    B(x-door*.437,.136,z+1.493,x+door*.437,.247,z+1.542,trim);
    B(x-door*.41,1.844,z+.888,x+door*.41,1.952,z+1.897,timber);
    panel(x-door*.36,x+door*.36,1.834,z+.934,z+1.852,sill);
    for (const u of [x-door*.248,x+door*.248]) B(u-.019,.165,z+.882,u+.019,.222,z+1.489,m);
  }
  if (no) {
    B(x - 0.224, 0.108, z + h * 0.843, x + 0.224, 0.194, z + h * 0.843 + 0.171, iron);
    inscription(no, x - 0.191, 0.102, z + h * 0.843 + 0.022, 0.382, 0.124, cream);
  }
  for (const s of [-1, 1]) {
    const a = x + s * (door * 0.5 + 0.108);
    B(a - 0.077, -0.096, z, a + 0.077, 0.061, z + h, trim);
    for (const t of [z + 0.003, z + h - 0.168]) B(a - 0.105, -0.143, t, a + 0.105, 0.117, t + 0.168, sill);
    B(a - 0.061, -0.109, z + 0.193, a + 0.061, -0.056, z + h - 0.187, m);
  }
  return true;
}
export function lintel(id, x, r, z, head, j, c, t, note) {
  const a = x - r,
    b = x + r;
  if (c === 'h') return;
  if (arts.has(id) || note.includes('timber gable') || note.includes('stucco')) {
    const base = head - Math.min(0.474, (head - z) * 0.281);
    panel(a, b, 0.028, base - 0.021, base + 0.03, t);
    const n = r > 0.91 ? 6 : r > 0.659 ? 4 : 3;
    for (let i = 1; i < n; i++) {
      const p = a + ((b - a) * i) / n;
      panel(p - 0.014, p + 0.014, 0.031, base, head, t);
    }
    if (!j) {
      B(a - 0.094, -0.115, head + 0.076, b + 0.094, 0.046, head + 0.157, sill);
      for (const p of [a + 0.052, b - 0.052]) bracket(p, -0.017, z - 0.112, 0.129, 0.147, band);
    }
  } else if (segment.has(id) || note.includes('brick arch') || note.includes('brick heads')) {
    const lift = r > 0.814 ? 0.192 : 0.126;
    archCourse(x, -0.014, head + 0.095, r + 0.014, lift, 0.117, note.includes('brick') ? band : sill, 7);
    B(x - 0.073, -0.172, head + 0.083 + lift, x + 0.073, 0.027, head + 0.231 + lift, stone);
  } else if (!j && (note.includes('stone base') || pair.has(id))) {
    B(a - 0.125, -0.126, head + 0.084, b + 0.125, 0.083, head + 0.206, sill);
    for (const p of [a, b]) B(p - 0.117, -0.142, head - 0.015, p + 0.117, 0.076, head + 0.231, band);
  }
}
export function carvedPanel(id, x, r, depth, z, h, trim, note) {
  if (
    h - z < 0.461 ||
    r < 0.642 ||
    !(arts.has(id) || note.includes('timber gable') || note.includes('white bay') || note.includes('stone base'))
  )
    return;
  const y = -depth - 0.058;
  const a = x - r * 0.53,
    b = x + r * 0.53;
  if(id===357189){
    // Short green timber bay at 135. Keep the face inside the apron.
    const mid=(a+b)*.5;
    B(a,y-.053,z+.096,b,y+.063,z+.168,trim);
    B(a,y-.044,h-.143,b,y+.043,h-.079,trim);
    for(const u of [a,mid-.153,mid+.153,b])
      B(u-.026,y-.062,z+.123,u+.027,y+.051,h-.112,trim);
    for(const z0 of [z+.197,h-.225])
      B(mid-.141,y-.027,z0,mid+.141,y+.011,z0+.025,sill);
    return;
  }
  const n = r > 1.09 ? 3 : 2;
  for (let i = 0; i < n; i++) {
    const l = a + ((b - a) * i) / n + 0.037,
      u = a + ((b - a) * (i + 1)) / n - 0.037;
    panel(l, u, y, z + 0.151, h - 0.152, trim);
    panel(l + 0.043, u - 0.043, y - 0.005, z + 0.184, h - 0.192, trim === white ? cream : timber);
  }
}
