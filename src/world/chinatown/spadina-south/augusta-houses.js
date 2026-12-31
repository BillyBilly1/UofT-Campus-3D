import {shrubLine} from './border-leaves.js';
// Alexandra Park Phase 1. The Paul Lane and Augusta Avenue replacements
// have dark ironspot brick, white panel surrounds, deep yellow jambs and
// light steel entrance canopies (TCHC closeout, street photographs).
// No. 51's two elevations come from the C13815064 listing. The side
// windows and the layout inside these measured footprints are estimates.
import {
  B,
  v,
  panel,
  pole,
  rod,
  roofPanel,
  quad,
  section,
  letters,
  glass,
  windowGlass,
  slate,
  tin,
  cast,
  zinc,
  cream,
  iron,
  oak,
  daylight,
} from './kit.js';
import {
  paint,
  mould,
  surround,
  sill,
  chamber,
  curved,
  rail,
  flutes,
  scupper,
  limestone,
  brass,
  redOak,
  black,
  chalk,
  utility,
} from './joinery.js';
import { inset } from './darcy-court.js';
import { florist } from './fittings.js';
import { paulFront, augustaFront, augustaFlights } from './augusta-plan.js';
const flint = paint(0x56443f, 0.0215),
  blue = paint(0x263331, 0.34),
  rust = paint(0x9e563e, 0.0215),
  terracotta = paint(0x903a31),
  stucco = paint(0xd7d8d5, 0.0214),
  mulch = paint(0x655134, 0.0217),
  mustard = paint(0xdeaa27),
  bronze = paint(0x443831, 0.34),
  porcelain = paint(0xf2ede0, 0.0214),
  cedar = paint(0x997451, 0.0218),
  concrete = paint(0xa59e94, 0.0214),
  cloud = paint(0xe3e2d8, 0.238),
  blueStone = paint(0x444749, 0.144),
  green = paint(0x4e693a, -0.71),
  soil = paint(0x382f27, 0.0217);
const glassTrim = paint(0x272222, 0.371);
const flight = (no) => augustaFlights.find((f) => f.no === no);
function wall(l, r, b, t, m) {
  panel(l, r, 0, b, t, m);
}
function clippedHedge(l, r, y, b, t) {
  shrubLine(l,r,y,b,t-b,true);
}
function stair(f, mode) {
  const { x, run, n, pad, width, base, rise, tread, top } = f;
  const wood = mode === 'wood',
    l = x - width / 2,
    r = x + width / 2,
    finish = wood ? cedar : concrete;
  for (let j = 0; j < n; j++) {
    const a = -run + j * tread,
      b = j === n - 1 ? 0.161 : a + tread,
      h = base + (j + 1) * rise;
    B(l, a, wood ? h - 0.051 : base - 0.038, r, b, h, finish);
    mould(l - 0.006, r + 0.006, a - 0.015, a + 0.026, h - 0.038, h - 0.006, wood ? redOak : chalk);
    if (wood && j === n - 1) for (let q = a + 0.14; q < b; q += 0.128) roofPanel(l, r, q, q + 0.011, h + 0.002, redOak);
  }
  for (const u of [l + 0.058, r - 0.058]) {
    if (wood) rod(v(u, -run + 0.122, base), v(u, -pad + 0.144, top - 0.145), 0.083, redOak, 4);
    const hand = wood ? cedar : black;
    const start = mode === 'villa' ? 2 : 0;
    const y1 = -run + start * tread + 0.061,
      y2 = -pad + 0.041;
    const low = base + (start + 1) * rise + 0.926,
      high = top + 0.926;
    rod(v(u, y1, low), v(u, y2, high), wood ? 0.055 : 0.026, hand, wood ? 4 : 7);
    rod(v(u, y2, high), v(u, 0.013, high), wood ? 0.053 : 0.029, hand, wood ? 4 : 7);
    for (const y of [y1, y2, -0.093]) {
      const b = y === y1 ? base + (start + 1) * rise : top;
      B(u - 0.029, y - 0.029, b - 0.023, u + 0.029, y + 0.029, b + 0.946, hand);
    }
    if (mode === 'villa') {
      B(u - 0.065, -run + 0.531, base, u + 0.065, -pad + 0.009, base + 0.461, concrete);
      rod(v(u, y1, low - 0.657), v(u, y2, high - 0.657), 0.09, concrete, 4);
    }
    const step = wood ? 0.111 : 0.144;
    for (let y = y1 + step; y < y2 - 0.061; y += step) {
      const t = (y - y1) / (y2 - y1),
        p = low + t * (high - low);
      B(u - 0.013, y - 0.014, p - 0.963, u + 0.013, y + 0.014, p, hand);
    }
    for (let y = y2 + step; y < -0.19; y += step) B(u - 0.012, y - 0.013, top, u + 0.012, y + 0.013, high, hand);
    if (wood) B(u - 0.048, -pad + 0.02, base, u + 0.048, -pad + 0.167, top, cedar);
  }
}
function sillLight(l, r, b, head, frame, pane) {
  const x = (l + r) * 0.5;
  chamber(l, r, b, head, 0, 1.936, oak, flint, stucco);
  panel(l, r, 0.134, b, head, windowGlass);
  surround(l + 0.028, r - 0.028, b + 0.022, head - 0.024, 0.061, 0.188, frame, 0.035);
  mould(l, r, 0.033, 0.172, b + 0.316, b + 0.351, frame);
  if (pane === 0) flutes(l + 0.05, r - 0.055, b + 0.049, head - 0.073, 0.499, 8, cream, cast);
  else if (pane === 1) {
    panel(l + 0.038, r - 0.041, 0.432, b + 0.615, head - 0.056, cream);
    for (let z = b + 0.694; z < head - 0.047; z += 0.107) panel(l + 0.042, r - 0.042, 0.428, z, z + 0.015, concrete);
  } else {
    B(l + 0.049, 0.697, b, r - 0.042, 1.291, b + 0.381, redOak);
    pole(x, 0.967, b + 0.375, b + 0.652, 0.012, brass, 6);
    rod(v(x, 0.967, b + 0.647), v(x, 0.967, b + 0.868), 0.142, porcelain, 7, 0.084);
  }
}
function patioDoor(l, r, t, f, finish) {
  const x = f.x,
    a = x - 0.512,
    d = x + 0.512,
    s = f.top + 0.009,
    c = s + 2.173;
  wall(l, a, 0, t, flint);
  wall(d, r, 0, t, flint);
  wall(a, d, 0, s, concrete);
  wall(a, d, c, t, flint);
  chamber(a, d, s, c, 0, 2.431, cedar, bronze, cast);
  panel(a, d, 0.163, s, c, glass);
  surround(a + 0.034, d - 0.034, s + 0.037, c - 0.043, 0.086, 0.192, black, 0.052);
  mould(a + 0.04, d - 0.04, 0.101, 0.192, s + 0.038, s + 0.891, blue);
  mould(a + 0.017, d - 0.021, 0.084, 0.203, s + 1.678, s + 1.734, black);
  flutes(a + 0.081, d - 0.079, s + 0.896, c - 0.047, 0.63, 10, cream, cast);
  B(x - 0.219, 1.071, s, x + 0.246, 1.794, s + 0.218, redOak);
  pole(a + 0.795, 0.028, s + 0.802, s + 1.181, 0.019, zinc, 6);
  for (const z of [s + 0.841, s + 1.146]) rod(v(a + 0.795, 0.017, z), v(a + 0.795, 0.163, z), 0.017, tin, 5);
  const px = f.no === '61' ? x - 0.706 : x + 0.689;
  mould(px - 0.113, px + 0.113, -0.091, 0.022, s + 1.107, s + 1.478, iron);
  panel(px - 0.091, px + 0.094, -0.097, s + 1.357, s + 1.369, tin);
  letters(f.no, px, -0.104, s + 1.239, 0.168, 0.09, cream, 0);
  B(l - 0.037, -1.397, t - 0.247, r + 0.043, 0.112, t - 0.14, blueStone);
  B(l - 0.045, -1.451, t - 0.196, r + 0.051, -1.391, t - 0.109, tin);
  for (const u of [l + 0.087, r - 0.083]) rod(v(u, -1.274, t - 0.173), v(u, -0.021, t + 0.267), 0.017, black, 5);
  pole(x, -0.679, t - 0.307, t - 0.239, 0.093, daylight, 7);
  stair(f, 'walk');
  const apron = f.id === 140761 ? 5.026 : f.no === '61' ? 3.818 : 4.21;
  B(x - 0.898, -apron, 0.097, x + 0.894, -f.run + 0.041, f.base, concrete);
  for (let q = -f.run - 0.317; q > -apron; q -= 0.918)
    roofPanel(x - 0.891, x + 0.887, q, q + 0.018, f.base + 0.004, cast);
}
function brickRelay(l, r, z) {
  // The vertical band over the windows has a projecting header every
  // third course. Flat geometry between the headers is local brick PBR.
  for (let p = l + 0.156; p < r - 0.12; p += 0.359) {
    mould(p - 0.058, p + 0.058, -0.038, 0.014, z, z + 0.166, flint);
    mould(p + 0.021, p + 0.128, -0.032, 0.009, z + 0.194, z + 0.36, flint);
  }
}
function stack(l, r, h, accent, left, privateView) {
  const seam = (l + r) * 0.5;
  const side = accent === 0 ? flint : cloud;
  for (const [j, b, t] of [
    [0, 3.691, 6.719],
    [1, 6.719, h],
  ]) {
    const s = b + 0.591,
      head = t - (j ? 0.633 : 0.457);

    if (accent) {
      const a = l + 0.346,
        d = r - 0.345;
      const band = Math.min(0.53, (d - a) * 0.136),
        spine = accent === 2 ? 0.312 : 0.224;
      const glassWidth = d - a - 2 * band - spine;
      const l0 = a + (left ? band : 0),
        l1 = l0 + glassWidth * (left ? 0.458 : 0.542);
      const r0 = l1 + band + spine,
        r1 = d - (left ? band : 0);
      wall(l, a, b, t, side);
      wall(d, r, b, t, side);
      wall(a, d, b, s, side);
      wall(a, d, head, t, side);
      if (left) {
        wall(a, l0, s, head, mustard);
        wall(l1, l1 + spine, s, head, cloud);
        wall(l1 + spine, r0, s, head, mustard);
        wall(r1, d, s, head, cloud);
      } else {
        wall(l1, l1 + band, s, head, mustard);
        wall(l1 + band, r0, s, head, cloud);
        wall(r1, d, s, head, mustard);
      }
      sillLight(l0, l1, s, head, glassTrim, (privateView + j) % 3);
      sillLight(r0, r1, s, head, glassTrim, (privateView + j + 2) % 3);
      for (const x of [l + 0.028, seam, r - 0.027]) {
        panel(x - 0.01, x + 0.01, -0.003, b, s, cast);
        panel(x - 0.01, x + 0.01, -0.003, head, t, cast);
      }
      for (const z of [s - 0.048, head + 0.043]) panel(l, r, -0.005, z, z + 0.014, concrete);
    } else {
      const m = left ? l + (r - l) * 0.573 : l + (r - l) * 0.426;
      inset(l, m, b, t, s, head, side, black, j ? 'shade' : 'desk', left ? 2 : 1, flint);
      inset(m, r, b, t, s, head, side, black, j ? 'curtain' : 'blind', left ? 1 : 2, flint);
      if (!j) brickRelay(l, r, t - 0.333);
    }
  }
  mould(l, r, -0.114, 0.088, h - 0.121, h + 0.026, blueStone);
  if (accent) mould(l, r, -0.186, 0.132, 3.589, 3.695, blueStone);
}
function replacement(row, h, aug) {
  const [no, l, r, x, side, accent, fit] = row;
  const f = flight(no),
    a = side > 0 ? x + 0.929 : l,
    d = side > 0 ? r : x - 0.927,
    b = aug ? 0.243 : 0.138;
  patioDoor(side > 0 ? l : d, side > 0 ? a : r, 3.691, f, fit);
  inset(a, d, 0, 3.691, f.top + 0.431, 3.114, flint, black, fit, 2, flint);
  const sw = d - a,
    y = aug ? -2.948 : -2.47;
  const u = a + 0.121,
    vv = d - 0.087;
  B(u, y, b - 0.043, vv, -0.714, b + 0.227, concrete);
  B(u + 0.057, y + 0.08, b + 0.225, vv - 0.057, -0.794, b + 0.244, mulch);
  if(aug)clippedHedge(u + 0.204, vv - 0.119, y + 0.486, b + 0.234, b + 0.718);
  else{
    // Low garden details follow the planted strips, with the stoop
    // and its existing collision kept clear at every door.
    const [edge,first,second,height]={
      63:[.66,.219,.478,.341],65:[.38,.571,.217,.416],67:[.51,.291,.484,.256],
      69:[.74,.429,.236,.541],71:[.33,.517,.286,.348],73:[.54,.339,.623,.297],
      75:[.68,.372,.213,.381],77:[.31,.631,.35,.237],79:[.43,.357,.581,.314]
    }[no];
    const split=u+(vv-u)*edge;
    shrubLine(u+.134,split-.074,y+.429,b+.241,first,true);
    shrubLine(split+.096,vv-.137,y+.583,b+.241,second,true);
    const l=side===1?u+.221:vv-1.14;
    shrubLine(l,l+.852,y+1.245,b+.241,height,no==='69'||no==='65');
    B(split-.073,y+.111,b+.239,split+.044,y+1.596,b+.291,no==='65'||no==='71'?concrete:oak);
    for(const p of [u+.052,vv-.089])B(p-.028,y+.003,b+.218,p+.032,-.718,b+.284,tin);
    if(no==='65'||no==='73'||no==='79'){
      const p=side===1?vv-.414:u+.421;
      B(p-.171,-1.407,b+.242,p+.169,-.989,b+.491,redOak);
      B(p-.191,-1.441,b+.484,p+.196,-.952,b+.553,concrete);
      florist(p,-1.212,b+.55,4,true);
    }
  }
  if (fit === 'tea' || fit === 'fern') florist((a + d) * 0.5, -1.243, b + 0.241, 6, true);
  if (aug) B(a, -4.973, 0.07, d, 0.026, b - 0.011, concrete);
  stack(l, r, h, accent, side > 0, fit === 'fern' ? 0 : fit === 'books' ? 2 : 1);
}
function modern(id, k, w, h) {
  if (id === 140759 && k === 5) {
    // The north window must clear the hall running west from the return door.
    wall(0, 2.178, 0, 3.691, flint);
    inset(2.178, 4.92, 0, 3.691, 1.059, 3.029, flint, black, 'curtain', 2, flint);
    wall(0, 1.952, 3.691, h, flint);
    stack(1.952, 4.92, h, 0, true, 1);
    for (const q of paulFront) replacement(q, h, false);
  } else if (id === 140761 && k === 0) {
    for (const q of augustaFront) replacement(q, h, true);
  } else if (id === 140759 && k === 4) {
    inset(0, 3.514, 0, 3.691, 1.006, 3.063, flint, black, 'books', 2, flint);
    inset(3.514,7.09,0,3.691,1.196,3.177,flint,black,'tea',2,flint);
    B(4.196,1.761,1.196,4.269,1.941,3.176,oak);
    panel(4.426,5.914,1.914,1.928,2.984,slate);
    panel(4.531,5.811,1.907,2.018,2.892,cream);
    for(const p of [6.092,6.228,6.364])panel(p,p+.155,.442+(p-6.092)*.152,1.292,3.177,p===6.228?flint:stucco);
    mould(.625,2.981,.381,.424,2.766,3.065,stucco);
    mould(.627,2.985,.366,.451,2.734,2.783,tin);
    B(.692,1.56,1.006,1.122,1.937,3.061,slate);
    for(const z of [1.527,2.118,2.593])mould(.727,1.117,1.396,1.567,z,z+.041,oak);
    patioDoor(7.09, w, 3.691, flight('61'));
    stack(0, 3.632, h, 0, true, 2);
    stack(3.632, 7.106, h, 0, false, 0);
    stack(7.106, w, h, 1, true, 1);
    B(0.204, -1.701, 0.113, 6.945, -0.163, 0.209, concrete);
    B(0.304, -1.364, 0.204, 6.813, -0.229, 0.283, mulch);
    B(0.272, -1.415, 0.209, 6.844, -1.336, 0.301, concrete);
    for (const x of [0.274, 6.789]) B(x, -1.357, 0.209, x + 0.056, -0.227, 0.301, concrete);
    clippedHedge(.462,1.823,-.587,.281,.937);
    clippedHedge(1.916,2.621,-.72,.281,.669);
    clippedHedge(3.382,4.392,-.613,.281,.833);
    clippedHedge(4.451,6.662,-.563,.281,.657);
    shrubLine(.496,1.941,-1.098,.281,.287,true);
    shrubLine(2.183,3.687,-1.062,.281,.614,false);
    shrubLine(4.321,5.217,-1.095,.281,.236,true);
    shrubLine(5.364,6.514,-.982,.281,.527,true);
    for(const p of [1.928,3.956]){
      B(p-.036,-1.345,.272,p+.034,-.228,.342,oak);
      B(p-.057,-1.357,.321,p+.055,-1.249,.387,tin);
    }
  } else if ((id === 140759 && k === 0) || (id === 140761 && (k === 1 || k === 3))) {
    const a = w * 0.427;
    wall(0, a, 0, h, flint);
    inset(a, w, 0, 3.691, 1.057, 2.996, flint, black, 'tea', 3, flint);
    stack(a, w, h, 1, k === 1, 2);
    mould(0, a, -0.11, 0.032, h - 0.112, h + 0.016, slate);
    utility(a - 0.653, -0.179, 0.417);
    scupper(0.116, -0.144, h, bronze);
  } else return false;
  return true;
}
// The older brick house at 51 reads differently from either neighbour.
// Its west face has a pale stone door frame and a shingled polygonal bay.
function houseDoor(l, r, f, t, rear) {
  const x = f.x,
    b = f.top + 0.015,
    c = b + 2.071,
    a = x - 0.498,
    d = x + 0.498;
  wall(l, a, 0, t, rust);
  wall(d, r, 0, t, rust);
  wall(a, d, 0, b, limestone);
  wall(a, d, c, t, rust);
  chamber(a, d, b, c, 0, 1.957, oak, flint);
  panel(a, d, 0.126, b, c, glass);
  const color = rear ? blueStone : terracotta;
  surround(a + 0.041, d - 0.041, b + 0.034, c - 0.044, 0.043, 0.179, bronze, 0.055);
  mould(a + 0.042, d - 0.042, 0.078, 0.187, b + 0.044, b + 1.533, color);
  if (!rear) {
    for (const j of [x - 0.211, x + 0.211])
      for (const z of [0.188, 0.839]) {
        surround(j - 0.145, j + 0.145, b + z, b + z + 0.488, 0.034, 0.114, color, 0.018);
        panel(j - 0.112, j + 0.112, 0.065, b + z + 0.043, b + z + 0.431, paint(0x88342c));
      }
    for (const p of [x - 0.207, x, x + 0.207]) mould(p - 0.012, p + 0.012, 0.039, 0.142, b + 1.522, c - 0.022, color);
    mould(a, d, 0.062, 0.172, b + 1.806, b + 1.835, color);
    for (const p of [x - 0.689, x + 0.689])
      for (let j = 0; j < 9; j++) {
        const z = b + j * 0.245;
        mould(p - 0.168, p + 0.167, -0.118, 0.057, z, z + 0.234, j === 0 || j === 7 ? limestone : concrete);
      }
    curved(x - 0.863, x + 0.863, c + 0.156, 0.327, -0.162, 0.031, 0.194, limestone, concrete, 9);
    const q = v(x, -1.221, c + 0.957),
      s = v(x, 0.084, c + 0.957);
    for (const [u, sgn] of [
      [x - 1.112, -1],
      [x + 1.112, 1],
    ]) {
      const A = v(u, -1.221, c + 0.136),
        D = v(u, 0.084, c + 0.136);
      if (sgn < 0) {
        quad(A, q, s, D, blueStone);
        quad(A, D, s, q, porcelain);
      } else {
        quad(q, A, D, s, blueStone);
        quad(q, s, D, A, porcelain);
      }
      rod(A, q, 0.082, chalk, 5);
      rod(v(u, -1.157, c + 0.203), v(u, -0.032, c + 0.202), 0.074, cream, 5);
      rod(v(x + sgn * 0.759, -0.926, c + 0.202), v(x + sgn * 0.759, -0.061, c - 0.392), 0.068, cream, 5);
    }
    pole(x, -0.728, c + 0.041, c + 0.183, 0.074, daylight, 8);
    letters('51', x - 0.689, -0.141, b + 1.402, 0.229, 0.146, bronze, 0, 0.013);
  } else curved(a - 0.104, d + 0.098, c + 0.006, 0.128, -0.108, 0.028, 0.118, tanBrick, cream, 11);
  pole(d - 0.157, -0.026, b + 0.781, b + 1.162, 0.018, brass, 6);
  for (const z of [b + 0.814, b + 1.143]) rod(v(d - 0.153, -0.033, z), v(d - 0.153, 0.13, z), 0.016, brass, 5);
  stair(f, rear ? 'wood' : 'villa');
}
const tanBrick = paint(0xb37b62, 0.0215);
function bayWindow(w) {
  const a = 3.464,
    d = w - 0.641,
    s = 1.727,
    t = 3.469;
  wall(2.95, a, 0, 4.174, rust);
  wall(d, w, 0, 4.174, rust);
  wall(a, d, 0, s, limestone);
  wall(a, d, t, 4.174, rust);
  chamber(a, d, s, t, 0, 2.088, redOak, cast);
  const ab = [v(a, 0), v(a + 0.382, -0.59), v(d - 0.382, -0.59), v(d, 0)];
  for (let j = 0; j < 3; j++) {
    let p = ab[j],
      q = ab[j + 1];
    section(p, q, (size) => {
      wall(0, size, 0, s, limestone);
      panel(0, size, 0.012, s, t, windowGlass);
      surround(0.059, size - 0.064, s + 0.046, t - 0.046, -0.066, 0.061, cream, 0.066);
      for (let n = 1; n < (j === 1 ? 3 : 1); n++) {
        const x = (size * n) / 3;
        mould(x - 0.034, x + 0.034, -0.064, 0.037, s, t, cream);
      }
      mould(0, size, -0.056, 0.014, t - 0.348, t - 0.309, cream);
      mould(0, size, -0.081, 0.107, t, t + 0.093, porcelain);
      for (let z = s + 0.097; z < t - 0.347; z += 0.079) panel(0.056, size - 0.047, 0.089, z, z + 0.039, cream);
      sill(0.035, size - 0.036, s, limestone);
    });
  }
  const cap = [
    v(a + 0.223, -0.001, t + 0.465),
    v(a + 0.495, -0.224, t + 0.465),
    v(d - 0.495, -0.224, t + 0.465),
    v(d - 0.223, -0.001, t + 0.465),
  ];
  for (let i = 0; i < 3; i++) {
    const p = v(ab[i].x, ab[i].y, t + 0.085),
      q = v(ab[i + 1].x, ab[i + 1].y, t + 0.085);
    quad(p, q, cap[i + 1], cap[i], blueStone);
    rod(p, q, 0.084, bronze, 6);
  }
  quad(...cap, blueStone);
  clippedHedge(a + 0.048, d - 0.097, -1.632, 0.248, 1.891);
  for (const u of [a - 0.122, d + 0.035]) pole(u, -1.587, 0.248, 1.23, 0.048, cedar, 5);
}
function casement(l, r, b, t, low, high, n, fit) {
  const a = l + (r - l) * 0.188,
    d = r - (r - l) * 0.188;
  wall(l, a, b, t, rust);
  wall(d, r, b, t, rust);
  wall(a, d, b, low, rust);
  wall(a, d, high, t, rust);
  chamber(a, d, low, high, 0, 2.217, cedar, bronze, cast);
  panel(a, d, 0.122, low, high, windowGlass);
  surround(a + 0.053, d - 0.052, low + 0.049, high - 0.061, 0.028, 0.179, cream, 0.051);
  for (let j = 1; j < n; j++) {
    const x = a + ((d - a) * j) / n;
    mould(x - 0.031, x + 0.031, 0.024, 0.161, low + 0.012, high, cream);
  }
  mould(a, d, 0.041, 0.136, high - 0.411, high - 0.375, cream);
  if (fit === 'blind') flutes(a + 0.022, d - 0.027, low + 0.053, high - 0.04, 0.539, 13, cream, cast);
  else {
    B(a + 0.075, 0.829, low, d - 0.056, 1.223, low + 0.252, oak);
    for (const x of [a + 0.259, d - 0.206]) pole(x, 1.008, low + 0.259, low + 0.41, 0.092, tin, 7);
  }
  sill(a, d, low, limestone);
  for (let x = a - 0.041; x < d; x += 0.118) mould(x, x + 0.102, -0.033, 0.016, high, high + 0.19, tanBrick);
}
function villa(k, w, h) {
  if (k === 0) {
    const left = flight('51');
    houseDoor(0, 2.95, left, 4.174, false);
    bayWindow(w);
    casement(0, 3.582, 4.174, h, 4.697, 6.424, 3, 'blind');
    casement(3.582, w, 4.174, h, 4.697, 6.424, 3, 'ledge');
    B(-0.011, -3.987, 0.039, w + 0.009, 0.044, 0.246, concrete);
    B(3.243, -3.761, 0.184, w - 0.095, -0.217, 0.261, mulch);
    for (const x of [0.197, 0.447, 0.677]) pole(x, -1.027, 0.248, 2.455, 0.034, black, 6);
    rail(-0.858, 0.722, -1.003, 0.249, 1.989, iron, 0.124);
  } else if (k === 2) {
    casement(0, 2.313, 0, 3.588, 1.287, 3.146, 2, 'ledge');
    casement(2.313, 4.659, 0, 3.588, 1.273, 3.146, 2, 'blind');
    houseDoor(4.659, w, flight('51R'), 3.588, true);
    casement(0, 3.955, 3.588, h, 4.592, 6.28, 2, 'blind');
    casement(3.955, w, 3.588, h, 4.622, 6.28, 2, 'ledge');
    for (const [x, m] of [
      [0.669, black],
      [1.424, green],
      [2.149, blue],
    ]) {
      B(x - 0.288, -1.321, 0.196, x + 0.288, -0.633, 1.02, m);
      B(x - 0.308, -1.351, 1.012, x + 0.308, -0.606, 1.109, m);
      for (const q of [x - 0.216, x + 0.216])
        rod(v(q - 0.041, -0.762, 0.248), v(q + 0.041, -0.762, 0.248), 0.113, iron, 8);
    }
    scupper(w - 0.194, -0.134, h, bronze);
  } else {
    // Two small side openings are visible above the timber garden fence.
    const a = k === 1 ? 10.851 : 2.773;
    wall(0, a, 0, h, rust);
    wall(a + 2.382, w, 0, h, rust);
    casement(a, a + 2.382, 0, 3.713, 1.993, 3.194, 2, 'blind');
    casement(a, a + 2.382, 3.713, h, 4.523, 6.142, 2, 'ledge');
  }
  mould(-0.07, w + 0.072, -0.172, 0.061, h - 0.218, h - 0.075, bronze);
  mould(-0.097, w + 0.096, -0.261, 0.068, h - 0.086, h + 0.036, blueStone);
}
function gardenWing(id, k, w, h) {
  let axes;
  if (id === 140759 && k === 1) axes = [0, 5.924, 11.46, 17.34, 22.743, 28.024, w];
  else if (id === 140759 && k === 3) axes = [0, 5.21, 10.04, 15.453, w];
  else if (id === 140761 && k === 2)
    axes = [0, 4.209, 8.267, 12.377, 16.588, 20.652, 24.886, 29.047, 33.144, 37.186, 41.46, w];
  else return false;
  const fence = id === 140761 ? 5.108 : k === 1 ? 3.416 : 3.588;
  for (let j = 0; j < axes.length - 1; j++) {
    const l = axes[j],
      r = axes[j + 1];
    const u = j % 2 === 0 ? l + 0.922 : r - 0.96;
    const a = u - 0.548,
      d = u + 0.548;
    const c = u < (l + r) / 2 ? d : r,
      b = u < (l + r) / 2 ? l : a;
    wall(b, a, 0, 3.691, flint);
    wall(d, c, 0, 3.691, flint);
    chamber(a, d, 0.174, 2.519, 0, 2.03, oak, flint);
    panel(a, d, 0.141, 0.174, 2.519, glass);
    mould(a, d, 0.038, 0.178, 0.171, 0.778, bronze);
    surround(a + 0.043, d - 0.042, 0.237, 2.452, 0.062, 0.213, black, 0.053);
    wall(a, d, 0, 0.179, limestone);
    wall(a, d, 2.514, 3.691, flint);
    const left = u < (l + r) / 2 ? c : l,
      right = u < (l + r) / 2 ? r : b;
    inset(
      left,
      right,
      0,
      3.691,
      1.102,
      2.924,
      flint,
      black,
      ['books', 'tea', 'desk', 'shade', 'curtain', 'fern'][j % 6],
      2,
      flint,
    );
    stack(l, r, h, j === 2 || j === 5 ? 1 : 0, j % 2 === 1, 1);
    // Enclosed patios, timber gates and the lane behind them.
    B(l + 0.019, -fence, 0.052, r - 0.021, 0.017, 0.152, concrete);
    for (const y of [-fence, -0.559]) pole(l + 0.059, y, 0.149, 1.713, 0.052, bronze, 5);
    B(l + 0.032, -fence, 0.209, l + 0.086, -0.054, 1.693, cedar);
    for (const x of [l + 0.058, u - 0.56, u + 0.548, r - 0.054])
      B(x - 0.037, -fence - 0.055, 0.132, x + 0.036, -fence + 0.055, 1.739, bronze);
    for (let x = l + 0.086; x < r - 0.024; x += 0.174)
      B(x, -fence - 0.024, 0.216, x + 0.146, -fence + 0.022, 1.646, Math.abs(x - u) < 0.587 ? redOak : cedar);
    for (const z of [0.339, 1.511]) mould(l, r, -fence - 0.042, -fence + 0.016, z, z + 0.069, redOak);
    if (j % 3 !== 1) florist((left + right) * 0.5, -1.14, 0.16, 5);
    else utility(r - 0.426, -0.171, 0.736);
  }
  return true;
}
export function augustaHouse(id, k, w, h) {
  if (id === 140760) {
    villa(k, w, h);
    return true;
  }
  if (id !== 140759 && id !== 140761) return false;
  if (modern(id, k, w, h) || gardenWing(id, k, w, h)) return true;
  wall(0, w, 0, h, flint);
  return true;
}
export function villaRoof(h) {
  const a = v(-269.946, -313.671, h),
    b = v(-269.993, -321.487, h),
    c = v(-252.442, -321.559, h),
    d = v(-252.411, -313.749, h);
  const west = v(-266.412, -317.597, h + 1.134),
    east = v(-255.757, -317.654, h + 1.134);
  quad(a, b, west, west, blueStone);
  quad(b, c, east, west, blueStone);
  quad(c, d, east, east, blueStone);
  quad(d, a, west, east, blueStone);
  for (const [p, q] of [
    [a, west],
    [b, west],
    [c, east],
    [d, east],
    [west, east],
  ])
    rod(p, q, 0.049, bronze, 5);
  B(-258.748, -317.988, h, -258.194, -317.31, h + 1.865, rust);
  B(-258.825, -318.051, h + 1.854, -258.126, -317.251, h + 1.984, cast);
}
