// Castle Hill. Refer to qa/spadina-adversary/north10 for linked photographs.
// Each door belongs to a THREE-dimensional cut in the rusticated face. The
// pair at 234 has dark mailboxes on the side returns. A broad white
// sidelight wraps the single outside door at 262. The stone soffits have
// recessed lights, not wall-mounted brass lanterns.
import {
  B,
  v,
  face,
  X,
  Y,
  Z,
  rod,
  quad,
  panel,
  glazing,
  iron,
  lead,
  cream,
  brass,
  stone,
  sill,
  bronze,
  oak,
  lamp,
  M,
} from '../spadina-north/parts.js';
const bronzePipe = new M(0x55372c, 0.389),
  sandstone = new M(0xded5c1, 0.0216),
  walkway = new M(0xc6bdb1, 0.0214),
  rose = new M(0xa48974, 0.0214);

export function reveal(x, rad, depth, z, number, righthand) {
  const top = 2.939;
  const d = Math.min(0.531, rad - 0.068);
  const left = x - rad,
    right = x + rad;
  const wall = depth + 0.131;
  // Continuous vestibule behind the sidelights and the transom. Separate
  // patches sized to the panes left an open sightline at oblique angles.
  const inner={
    207:[1.799,-1],209:[1.484,1],211:[1.944,-1],213:[1.658,1],
    215:[1.45,-1],217:[1.908,1],219:[1.495,1],221:[1.829,-1],
    226:[1.527,-1],228:[1.846,1],230:[1.655,1],232:[1.915,-1],
    242:[1.746,1],244:[1.938,-1],246:[1.496,-1],
    256:[1.964,1],258:[1.509,1],260:[1.719,-1],262:[1.568,-1],
    223:[1.781,1],225:[1.596,-1],237:[1.892,1],
    229:[1.62,1],231:[1.86,-1],233:[1.503,-1],235:[1.973,1],
    234:[1.778,-1],236:[1.591,1],238:[1.904,1],240:[1.644,-1],
    248:[1.837,1],250:[1.673,-1],252:[1.922,1],254:[1.552,-1]
  }[number];
  const back = depth + (inner?.[0]??1.71);
  const roomDepth = Y.scale(back - wall);
  panel(left, right, back, z, top, lead);
  face(v(left, wall, z), X.scale(2 * rad), roomDepth, stone);
  face(v(left, wall, top), roomDepth, X.scale(2 * rad), cream);
  face(v(left, wall, z), roomDepth, Z.scale(top - z), sandstone);
  face(v(right, wall, z), Z.scale(top - z), roomDepth, sandstone);
  if(inner){
    const hand=inner[1],post=x+hand*(rad-.09);
    B(post-.051,wall+.061,z,post+.058,back,z+.133,oak);
    if(hand>0){
      B(right-.236,back-.798,z,right-.034,back-.058,z+1.531,oak);
      for(const p of [.289,.962,1.285])
        B(right-.259,back-.816,z+p,right-.027,back-.768,z+p+.038,cream);
    }else{
      B(left+.024,back-.188,z+.446,left+.456,back-.018,z+1.815,cream);
      panel(left+.044,left+.43,back-.196,z+.532,z+1.732,bronze);
    }
    B(post-.071,wall+.198,top-.058,post+.073,wall+.369,top,lamp);
  }
  B(left, -0.154, 0.121, right, wall, z, sill);
  B(left, -0.144, top, right, wall, top + 0.089, sandstone);
  for (const s of [-1, 1]) {
    const u = x + rad * s,
      edge = x + d * s;
    // The cream surround is continuous from the top light to the side
    // light. The black painted door is a separate leaf within the jamb.
    if (s < 0) face(v(u, -0.143, z), Y.scale(wall + 0.143), Z.scale(top - z), stone);
    else face(v(u, -0.143, z), Z.scale(top - z), Y.scale(wall + 0.143), stone);
    for (let level = z + 0.109; level < top; level += 0.362) {
      const high = Math.min(top, level + 0.336);
      B(u - 0.016, -0.148, level, u + 0.016, wall, high, sandstone);
    }
    const a = Math.min(u, edge),
      b = Math.max(u, edge);
    if (b - a > 0.052) {
      panel(a, b, depth + 0.071, z, top, glazing(-7));
      B(a, depth - 0.011, z, b, wall, z + 0.169, cream);
      B(a, depth - 0.021, 2.491, b, wall, 2.549, cream);
      for (const q of [a, b]) B(q - 0.029, depth - 0.018, z, q + 0.029, wall, top, cream);
    }
    const lampX = x + s * rad * 0.611;
    rod(v(lampX, depth * 0.46, top - 0.034), v(lampX, depth * 0.46, top), 0.063, iron, 7);
    rod(v(lampX, depth * 0.46, top - 0.043), v(lampX, depth * 0.46, top - 0.029), 0.045, lamp, 7);
  }
  const s = righthand ? 1 : -1;
  const u = x + s * (rad - 0.086),
    h = z + 1.099;
  B(u - 0.069, 0.039, h - 0.154, u + 0.069, 0.361, h + 0.125, iron);
  B(u - 0.087, 0.013, h + 0.115, u + 0.087, 0.397, h + 0.169, lead);
  B(u - 0.048, 0.013, h - 0.027, u + 0.048, 0.044, h + 0.067, brass);
  if ([211, 213, 234, 236, 250, 252, 260, 262].includes(number)) {
    B(x - 0.449, depth + 0.071, z + 0.039, x + 0.452, depth + 0.166, z + 0.208, brass);
    B(x - 0.431, depth + 0.064, z + 0.048, x + 0.436, depth + 0.089, z + 0.181, brass);
  }
  const p = x - s * 0.338;
  B(p - 0.031, depth + 0.023, z + 0.838, p + 0.031, depth + 0.182, z + 1.07, brass);
  rod(v(p, depth + 0.041, z + 0.96), v(p, depth - 0.019, z + 0.96), 0.047, brass, 7);
}
// Door wings: a continuous inclined stone cheek, with the narrow black
// guard returning to the garden fence. Only decorate the pre-existing
// stair. Path anchors and collision envelopes remain untouched.
export function stoneSteps(x, z, slab, dw, steps, depth, right, number, isSpadina) {
  const end = slab + steps * 0.288;
  const step = (z - 0.16) / steps;
  for (const s of [-1, 1]) {
    const a = x + s * (dw * 0.5 + 0.054);
    B(a - 0.079, -slab, 0.129, a + 0.079, 0.023, z + 0.15, sandstone);
    B(a - 0.103, -slab, z + 0.149, a + 0.103, 0.089, z + 0.225, sill);
    const p = v(a, -end, 0.306 + step),
      q = v(a, -slab, z + 0.152);
    for (const dx of [-0.079, 0.079]) {
      const f = X.scale(dx);
      quad(p.add(f), q.add(f), v(a + dx, -slab, 0.134), v(a + dx, -end, 0.134), stone);
    }
    B(a - 0.08, -end, 0.158, a + 0.08, -end + 0.034, 0.306 + step, sandstone);
    const l = X.scale(0.105),
      h = Z.scale(0.071);
    quad(p.sub(l).add(h), p.add(l).add(h), q.add(l).add(h), q.sub(l).add(h), sill);
    for (const off of [-1, 1]) {
      const r = p.add(l.scale(off)),
        e = q.add(l.scale(off));
      quad(r, e, e.add(h), r.add(h), sandstone);
    }
    if ((s === -1) === right) {
      const u = x + s * (dw * 0.5 - 0.082);
      for (let k = 0; k < steps; k++) {
        const y = -slab - (k + 0.5) * 0.288;
        const low = z - k * step;
        B(u - 0.016, y - 0.015, low, u + 0.016, y + 0.015, low + 0.824, iron);
      }
      B(u - 0.042, -end - 0.026, 0.201, u + 0.042, -end + 0.061, 1.136 + step, iron);
      rod(v(u, -end + 0.019, 1.124 + step), v(u, -end + 0.019, 1.239 + step), 0.061, iron, 6, 0.014);
    }
  }
  if (!isSpadina || depth < end + 0.221) return;
  const upper = Math.min(depth - 0.023, end + 1.224);
  const dl = dw * 0.522;
  // Shallow pavers transverse to the run, rather than the older strips
  // following the direction of travel. Detail visible at 250 and 262.
  for (const y of [-upper, -end - 0.216]) {
    for (let i = 0; i < 9; i++) {
      const u = x - dl + (2 * dl * i) / 9;
      face(v(u, y, 0.192), X.scale((2 * dl) / 9 - 0.009), Y.scale(0.193), rose);
    }
  }
  if ([232, 234, 236, 250, 252, 260, 262].includes(number)) {
    for (let i = 0; i < steps; i++) {
      const lo = z - i * step;
      panel(
        x - dw / 2 + 0.119,
        x + dw / 2 - 0.119,
        -slab - 0.288 * (i + 1) - 0.006,
        lo - 0.112,
        lo - 0.052,
        walkway,
      );
    }
  }
  if ([234, 250].includes(number)) {
    const u = x + (right ? 1 : -1) * dl,
      y = -end + 0.19;
    B(u - 0.173, y - 0.174, 0.161, u + 0.173, y + 0.174, 0.477, sandstone);
    B(u - 0.194, y - 0.194, 0.475, u + 0.194, y + 0.194, 0.529, sill);
    rod(v(u, y, 0.529), v(u, y, 0.612), 0.146, iron, 8, 0.113);
    rod(v(u, y, 0.61), v(u, y, 0.916), 0.093, iron, 10, 0.197);
    rod(v(u, y, 0.915), v(u, y, 0.972), 0.212, iron, 10);
  }
}
export function castDrain(x, h) {
  const a = v(x, -0.201, 0.357),
    b = v(x, -0.201, 3.001),
    c = v(x, -0.071, 3.523);
  for (const [p, q] of [
    [a, b],
    [b, c],
    [c, v(x, -0.071, h - 0.215)],
    [a, v(x, -0.361, 0.251)],
  ])
    rod(p, q, 0.054, bronzePipe, 6);
  for (const z of [0.701, 2.623, 3.788, 6.317, 8.961]) {
    const y = z < 3 ? -0.201 : -0.071;
    B(x - 0.084, y - 0.059, z, x + 0.084, 0.023, z + 0.043, bronzePipe);
  }
}
