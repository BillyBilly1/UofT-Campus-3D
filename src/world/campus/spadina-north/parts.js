// Street details in a wall-local frame. +X runs to the viewer's right, +Y into the building.
import {
  M,
  lamp,
  oak,
  span,
  oriel as threeSidedBay,
  B,
  X,
  Y,
  Z,
  v,
  quad,
  tri,
  face,
  panel,
  plate,
  rod,
  lights,
  glazing,
  inscription,
  ash,
  iron,
  brass,
  stone,
  cream,
  charcoal,
  white,
  bronze,
} from '../buildings/bloor-central/fittings.js';
export * from '../buildings/bloor-central/fittings.js';

// The Charles kit supplies a starting post for each of three sides.
// The final, oblique light ends 40 mm before the wall. Its last stile
// is required at Bernard and Madison, above and below the belt course.
export function oriel(x, y, z, h, r, depth, trim = cream, room = 0, ownFloor = false) {
  if(!room) threeSidedBay(x, y, z, h, r, depth, trim);
  else {
    // One room across all three lights. Independent rectangular wells
    // previously cut through one another in the two front corners.
    const a=x-r,b=x+r,back=y-depth+room;
    const p=[[a,y],[x-r*.69,y-depth],[x+r*.69,y-depth],[b,y]];
    const floor=ownFloor?p:[...p,[b,back],[a,back]];
    plate(floor,z,trim,true);
    plate(floor,h,trim);
    plate(p,z+.19,timber);
    plate(p,h-.16,ash,true);
    B(a,y,z,a+.032,back,h,timber);
    B(b-.032,y,z,b,back,h,timber);
    B(a,back-.022,z,b,back,h,ash);
    B(a,y,z,b,back,z+.19,timber);
    B(a,y,h-.16,b,back,h,ash);
    for(let i=0;i<3;i++)span(p[i],p[i+1],w=>{
      B(0,-.05,z,w,.15,z+.19,trim);
      B(0,-.05,h-.16,w,.15,h,trim);
      const l=.04,u=w-.04;
      panel(l,u,.139,z+.19,h-.16,glazing(-7));
      if(i===1)for(const n of [1,2]){
        const q=l+n*(u-l)/3;
        panel(q-.037,q+.037,.1,z+.19,h-.16,bronze);
      }
      if(h-z>2.15)panel(l,u,.097,h-.72,h-.655,bronze);
      B(-.05,-.018,z,.064,.23,h,bronze);
      for(const q of [0,w]) B(q-.058,.13,z+.185,q+.058,.204,h-.156,trim);
    });
  }
  span([x + r * 0.69, y - depth], [x + r, y], (w) => {
    B(w - 0.064, -0.018, z, w + 0.05, 0.23, h, bronze);
  });
}
export const clay = new M(0xa65033, 0.0215),
  russet = new M(0x813e2e, 0.0215),
  bark = new M(0x754838, 0.0215),
  redbrick = new M(0x933f2a, 0.0215),
  plum = new M(0x613939, 0.0215),
  ochre = new M(0xb07c58, 0.0215),
  buff = new M(0xb39977, 0.0215),
  soot = new M(0x584140, 0.0215),
  chalk = new M(0xdad1bb, 0.0212),
  salmon = new M(0xb45e43, 0.0215),
  timber = new M(0x603d30, 0.0218),
  moss = new M(0x435546, 0.42),
  gravel = new M(0x878280, 0.0214),
  soil = new M(0x5d4537, 0.0214),
  lawn = new M(0x768d48, 0.0214),
  concrete = new M(0xb4ab9b, 0.0214),
  roofBrown = new M(0x60463f, 0.29),
  shingles = new M(0x3f4349, 0.29),
  copper = new M(0x547366, 0.39),
  band = new M(0x9b8573, 0.0216),
  sill = new M(0xccc2ad, 0.0216),
  darkglass = glazing(-7),
  paleglass = glazing(-8);
export function chimney(x, y, z, h, w, m) {
  B(x - w * 0.5, y - 0.34, z, x + w * 0.5, y + 0.34, h, m);
  for (const offset of [0.41, 0.16])
    B(x - w * 0.5 - 0.063, y - 0.41, h - offset, x + w * 0.5 + 0.063, y + 0.41, h - offset + 0.092, m);
  B(x - w * 0.5 - 0.09, y - 0.43, h - 0.06, x + w * 0.5 + 0.09, y + 0.43, h + 0.069, stone);
  for (const dx of [-w * 0.23, w * 0.23]) {
    B(x + dx - 0.132, y - 0.14, h + 0.065, x + dx + 0.132, y + 0.14, h + 0.34, clay);
    B(x + dx - 0.102, y - 0.11, h + 0.34, x + dx + 0.102, y + 0.11, h + 0.35, charcoal);
  }
}
export function stoop(x, base, w, d, n, rise, trim = stone, rail = iron) {
  const landing = base + d;
  B(x - w / 2, base, 0.1, x + w / 2, landing, rise, trim);
  const step = (rise - 0.16) / n;
  for (let j = 0; j < n; j++) {
    const y = base - 0.288 * (j + 1),
      z = rise - step * j;
    B(x - w / 2, y, 0.12, x + w / 2, y + 0.29, z, concrete);
    panel(x - w / 2, x + w / 2, y - 0.002, z - 0.043, z, sill);
  }
  for (const s of [-1, 1]) {
    const u = x + s * (w / 2 - 0.08);
    for (const [y, z] of [
      [base - 0.288 * n, 0.16 + step],
      [base, rise],
      [landing - 0.09, rise],
    ])
      B(u - 0.025, y, z - 0.04, u + 0.025, y + 0.047, z + 0.887, rail);
    rod(v(u, base - 0.288 * n - 0.05, 1.043 + step), v(u, base, rise + 0.89), 0.031, rail, 5);
    B(u - 0.028, base, rise + 0.854, u + 0.028, landing, rise + 0.917, rail);
  }
}
// Segmental brick or stone arch. Both returns carry back into the glazing recess.
export function archCourse(x, y, z, r, rise, band, m, n = 12) {
  const p = (i, e, d) =>
    v(x + (r + e) * Math.cos((Math.PI * i) / n), y - d, z + (rise + e) * Math.sin((Math.PI * i) / n));
  for (let i = 0; i < n; i++) {
    const a = i + 0.018,
      b = i + 0.982,
      dp = i === Math.floor(n / 2) ? 0.135 : 0.09;
    quad(p(a, 0, dp), p(a, band, dp), p(b, band, dp), p(b, 0, dp), m);
    quad(p(a, 0, -0.17), p(a, 0, dp), p(b, 0, dp), p(b, 0, -0.17), stone);
    quad(p(a, band, dp), p(a, band, 0), p(b, band, 0), p(b, band, dp), m);
  }
}
// The ends of these jambs die into both lintel and sill. Keep all
// four exposed faces, avoiding two buried caps at each of the mullions.
function jamb(l, y, z, r, d, h, m, buried = 0) {
  quad(v(l, y, z), v(r, y, z), v(r, y, h), v(l, y, h), m);
  quad(v(r, d, z), v(l, d, z), v(l, d, h), v(r, d, h), m);
  if (buried !== 1) quad(v(r, y, z), v(r, d, z), v(r, d, h), v(r, y, h), m);
  if (buried !== -1) quad(v(l, d, z), v(l, y, z), v(l, y, h), v(l, d, h), m);
}
// The sill below and the lintel above the opening terminate in solid
// masonry. Draw each exposed face and both end returns, omitting only
// the back embedded in the wall. The glass and room depth stay intact.
function embeddedRail(l, y, z, r, d, h, m) {
  const q = v(l, y, z),
    width = X.scale(r - l),
    depth = Y.scale(d - y),
    rise = Z.scale(h - z);
  face(q, width, rise, m);
  face(q.add(width), depth, rise, m);
  face(q.add(depth), depth.scale(-1), rise, m);
  face(q.add(rise), width, depth, m);
  face(q, depth, width, m);
}
// Cut through the facing and turn four reveals back to a separate room plane.
export function sash(l, r, y, z, h, cols, trim = cream, detail = false, d = detail ? 1.24 : 0.72) {
  lights(l, r, z, h, cols, trim, y, d);
  panel(l, r, y + 0.075, z + (h - z) * 0.55, z + (h - z) * 0.55 + 0.054, trim);
  if (!detail) return;
  // A drip lip and a back-set inner sash sit in front of the glass skin.
  panel(l - 0.061, r + 0.061, y - 0.17, z - 0.053, z - 0.022, cream);
  for (const x of [l + 0.059, r - 0.059]) panel(x - 0.014, x + 0.014, y + 0.084, z, h, trim);
  for (const a of [z + 0.04, h - 0.06]) panel(l, r, y + 0.087, a, a + 0.041, trim);
  for (const x of [l, r]) jamb(x - 0.046, y + 0.02, z, x + 0.046, y + 0.17, h, trim, x === l ? -1 : 1);
  embeddedRail(l - 0.09, y - 0.163, z - 0.12, r + 0.09, y + 0.17, z, sill);
  embeddedRail(l - 0.069, y - 0.05, h, r + 0.069, y + 0.067, h + 0.1, band);
  if (r - l > 1.55) {
    for (let j = 1; j < cols; j++)
      jamb(
        l + ((r - l) * j) / cols - 0.036,
        y + 0.031,
        z,
        l + ((r - l) * j) / cols + 0.036,
        y + 0.12,
        h,
        trim,
      );
    // Return drapery to the room side of the glass. The street side
    // remains a cut-through opening. A folded curtain has no back decal.
    const folded = (u, k, s) =>
      v(
        (s === 1 ? l : r) + s * (0.041 + u * 0.235 * (1 - k * 0.24)),
        y + 0.427 + 0.068 * Math.cos(11 * u),
        z + 0.07 + k * (h - z - 0.073),
      );
    for (const s of [-1, 1])
      for (let j = 0; j < 4; j++)
        quad(
          folded(j / 4, 0, s),
          folded((j + 1) / 4, 0, s),
          folded((j + 1) / 4, 1, s),
          folded(j / 4, 1, s),
          trim === cream ? stone : cream,
        );
  }
}
export function entrance(x, y, z, w, h, trim, number = '', semi = 0) {
  const l = x - w / 2,
    r = x + w / 2;
  face(v(l, y, z), X.scale(w), Y.scale(2.04), stone);
  face(v(l, y, z + h), Y.scale(2.04), X.scale(w), ash);
  face(v(l, y, z), Y.scale(2.04), Z.scale(h), timber);
  face(v(r, y, z), Z.scale(h), Y.scale(2.04), timber);
  panel(l, r, y + 2, z, z + h, iron);
  panel(l, r, y + 0.204, z, z + h, glazing());
  B(l, y + 0.147, z, r, y + 0.19, z + h * 0.42, trim);
  for (const q of [l, r]) B(q - 0.073, y - 0.03, z, q + 0.073, y + 0.17, z + h, trim);
  for (const q of [z + h * 0.42, z + h * 0.82, z + h - 0.033])
    B(l, y + 0.078, q - 0.034, r, y + 0.194, q + 0.034, trim);
  const kick = Math.min(0.743, h * 0.337);
  // Door leaves differ without moving a registered sill or adding
  // another address. Panelling and indoor furnishings are inferred.
  if([5,33,114,120,171,179,225,170].includes(semi)){
    const split=[5,114,171,225].includes(semi)?3:1;
    for(let i=0;i<split;i++){
      const a=l+w*.129+w*.742*i/split, b=a+w*.742/split-.021;
      B(a,y+.099,z+.151,b,y+.159,z+kick-.029,bronze);
      panel(a+.037,b-.037,y+.091,z+.204,z+kick-.084,timber);
    }
  }else for (const s of [-1, 1]) {
    const u = x + w * s * 0.197,
      b = w * 0.163;
    panel(u - b, u + b, y + 0.121, z + 0.141, z + kick, bronze);
    B(u - b + 0.022, y + 0.107, z + 0.167, u + b - 0.022, y + 0.127, z + kick - 0.027, timber);
  }
  B(x - 0.036, y + 0.036, z + h * 0.414, x + 0.036, y + 0.184, z + h * 0.819, trim);
  panel(l + 0.071, r - 0.071, y + 0.082, z + 0.043, z + 0.095, brass);
  B(x - 0.118, y + 0.074, z + kick + 0.066, x + 0.118, y + 0.155, z + kick + 0.126, brass);
  panel(x - 0.088, x + 0.088, y + 0.069, z + kick + 0.082, z + kick + 0.104, charcoal);
  const hand=[5,35,113,120,169,170,179].includes(semi)?r-.21:l+.14;
  B(hand, y + 0.027, z + 0.783, hand+.07, y + 0.147, z + 1.095, brass);
  if([5,33,113,118,171,179].includes(semi)){
    // Read through divided lights to an inner timber screen and bench.
    const sign=[33,118,179].includes(semi)?-1:1;
    for (const u of [x-w*.226,x+w*.226])
      B(u-.018,y+.085,z+h*.425,u+.017,y+.199,z+h*.809,trim);
    B(l+.083,y+1.873,z,r-.061,y+1.975,z+h-.064,oak);
    const u=x+sign*w*.148;
    B(u-.283,y+1.821,z+.729,u+.283,y+1.89,z+1.973,brass);
    panel(u-.251,u+.251,y+1.819,z+.759,z+1.942,glazing(-7));
    panel(u-.246,u+.246,y+1.854,z+.761,z+1.932,iron);
    B(x-w*.394,y+1.327,z+.428,x+w*.376,y+1.868,z+.517,trim);
    for(const q of [x-w*.353,x+w*.324])B(q-.022,y+1.348,z,q+.022,y+1.824,z+.44,timber);
  }else if([7,35,114,120,169,181].includes(semi)){
    B(l+.074,y+.074,z+h*.698,r-.077,y+.2,z+h*.72,trim);
    B(l+.029,y+1.885,z,r-.033,y+1.965,z+h-.051,cream);
    for(const q of [l+.088,x-.118])B(q,y+1.757,z+.937,q+.057,y+1.891,z+1.954,timber);
    for(const q of [1.191,1.517,1.847]){
      B(l+.061,y+1.543,z+q,x-.062,y+1.89,z+q+.047,timber);
      B(l+.108,y+1.585,z+q+.047,l+.208,y+1.791,z+q+.174,iron);
    }
    const u=r-.218;
    B(u-.117,y+1.812,z+1.382,u+.111,y+1.902,z+1.795,bronze);
    panel(u-.083,u+.076,y+1.804,z+1.421,z+1.749,lamp);
  }else if(semi===225){
    for(const s of [-1,1]){
      const u=x+s*w*.292;
      B(u-.021,y+.071,z+h*.419,u+.021,y+.198,z+h*.817,trim);
    }
    B(l+.078,y+1.922,z,r-.031,y+1.999,z+h-.057,cream);
    B(l+.191,y+1.812,z+.849,r-.184,y+1.914,z+1.697,timber);
    panel(l+.224,r-.217,y+1.79,z+.89,z+1.647,stone);
  }else if(semi===227){
    B(l+.072,y+.075,z+h*.659,r-.073,y+.162,z+h*.696,trim);
    for(const u of [.65,1.17,1.65])B(r-.31,y+.537,z+u,r-.015,y+1.904,z+u+.045,timber);
    B(x-.46,y+1.61,z,x+.44,y+1.988,z+.697,timber);
    for(const u of [x-.331,x+.329])B(u-.048,y+1.573,z+.593,u+.048,y+1.655,z+.633,brass);
  }else if(semi===168){
    // Inferred panelled inner door and threshold.
    B(l+.105,y+1.77,z,r-.109,y+1.941,z+h-.115,trim);
    for(const u of [l+.179,r-.179]) B(u-.043,y+1.737,z,u+.043,y+1.773,z+h-.122,cream);
    panel(l+.261,r-.261,y+1.733,z+.918,z+h-.249,charcoal);
    B(l+.2,y+1.681,z+.925,l+.29,y+1.778,z+.995,brass);
  }else if(semi===170){
    B(l+.075,y+.255,z+h*.623,r-.075,y+.298,z+h*.641,trim);
    B(l+.057,y+1.921,z,r-.058,y+1.981,z+h-.039,stone);
    for(const u of [.88,1.302,1.76]) B(l+.028,y+.811,z+u,l+.345,y+1.761,z+u+.049,trim);
    for(const [p,q] of [[.993,.179],[1.203,.287],[1.433,.215]]) B(l+.162,y+p,z+1.351,l+.302,y+p+.149,z+1.351+q,bronze);
  }
  if (number) inscription(number, x - 0.175, y + 0.061, z + h * 0.86, 0.35, 0.14, white);
}
export function gable(x, y, z, w, h, d, m, roof = shingles, trim = cream, attic = true, atticLights=0) {
  const a = v(x - w * 0.5, y, z),
    b = v(x + w * 0.5, y, z),
    ridge = v(x, y, z + h),
    back = Y.scale(d);
  // The roof used to stop 21 cm before the back wall, leaving sky visible
  // on both sides of every gable. Construct its two returns on the same
  // slope as the wall and close the rakes with real soffit and fascia.
  tri(b.add(back), a.add(back), ridge.add(back), m);
  if (attic && w > 2.35 && h > 1.39) {
    const r = Math.min(w * 0.17, 1.096),
      lo = z + 0.118,
      hi = z + h * 0.571;
    const l = v(x - r, y, z),
      u = v(x + r, y, z);
    const tl = v(x - r, y, hi),
      tr = v(x + r, y, hi);
    tri(a, l, tl, m);
    tri(u, b, tr, m);
    tri(a, tl, ridge, m);
    tri(ridge, tl, tr, m);
    tri(tr, b, ridge, m);
    panel(x - r, x + r, y, z, lo, m);
    sash(x - r, x + r, y, lo, hi, atticLights||(r > 0.54 ? 2 : 1), trim, true);
    for (const s of [-1, 1]) {
      const ax = x + s * (r + 0.059);
      B(ax - 0.058, y - 0.076, lo, ax + 0.058, y + 0.076, hi, trim);
      rod(v(x, y - 0.099, z + h * 0.927), v(x + s * w * 0.402, y - 0.099, z + h * 0.126), 0.04, trim, 4);
    }
    B(x - 0.043, y - 0.067, hi, x + 0.043, y + 0.012, z + h - 0.05, trim);
  } else tri(a, b, ridge, m);
  quad(a, a.add(back), b.add(back), b, m);
  for (const sign of [-1, 1]) {
    const rake = v(sign * (w * 0.5 + 0.128), 0, -h * (1 + 0.256 / w));
    const peak = ridge.sub(Y.scale(0.231)),
      eave = peak.add(rake),
      run = Y.scale(d + 0.329),
      lift = Z.scale(0.094);
    const [p, r] = sign === 1 ? [eave, peak] : [peak, eave];
    quad(p, r, r.add(run), p.add(run), trim);
    quad(p.add(lift), p.add(run).add(lift), r.add(run).add(lift), r.add(lift), roof);
    // The front rake runs from right to left. Its 94 mm fascia faces
    // the street (-Y). The rear and side end caps face away from it.
    quad(p, p.add(lift), r.add(lift), r, trim);
    quad(p.add(run), r.add(run), r.add(run).add(lift), p.add(run).add(lift), trim);
    if (sign === 1) quad(eave, eave.add(run), eave.add(lift).add(run), eave.add(lift), trim);
    else quad(eave, eave.add(lift), eave.add(lift).add(run), eave.add(run), trim);
    const lower = Y.scale(0.039).sub(Z.scale(0.064));
    // The bevel under the flashing faces the street and the ground.
    // West-facing dormers expose its lower edge in the cross-street view.
    quad(p.add(lower), p, r, r.add(lower), timber);
  }
  const cap = ridge.add(v(0, -0.245, 0.074));
  rod(cap, cap.add(Y.scale(d + 0.36)), 0.061, roof, 5);
}
export function gardenPlaque(x, y, z, w, name, m = iron) {
  for (const u of [x - w * 0.419, x + w * 0.419]) B(u - 0.048, y, 0.13, u + 0.048, y + 0.073, z + 0.42, iron);
  B(x - w / 2, y - 0.081, z, x + w / 2, y + 0.02, z + 0.51, m);
  inscription(name, x - w * 0.445, y - 0.092, z + 0.156, w * 0.89, 0.182, white);
}
