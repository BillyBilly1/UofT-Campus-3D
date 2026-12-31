import {southWindows,coffee} from './jcc-east.js';
import {origin,end as farCorner,sidewalk,rise} from '../../../../simulation/campus/jcc.js';
// Strong change in street grid at Spadina. The east curtain wall is on
// the measured diagonal rather than aligned to the rest of the shops.
import { upper } from './masonry.js';
import {
  X,
  Y,
  Z,
  v,
  B,
  place,
  group,
  panel,
  quad,
  tri,
  face,
  rod,
  glazing,
  lead,
  ash,
  zinc,
  cream,
  brass,
  emitter,
  curtain,
  span,
  pair,
} from '../bloor/detail.js';
import { mat, lit, white, ink, title, roundel, wine } from './counter.js';
import {
  room,
  screen,
  table,
  till,
  menu,
  pendant,
  rail,
  door,
  oak,
  red,
  green,
  porcelain,
  black,
  maple,
  boxGarden,
  lightGold,
  lamp,
} from '../bloor-central/fittings.js';
import { lights } from '../charles/parts.js';
const metal = mat(0x98a3a7, 0.45),
  stone = mat(0xcec3b5, 0.0216),
  facing = mat(0xcabeb3, 0.0212),
  teal = mat(0x244041, 0.398),
  patina = mat(0x2f4d56, 0.34),
  trafficBlue = mat(0x234970, 0.343);
function cladding(a, b, z, h, cols, rows) {
  panel(a, b, -0.019, z, h, zinc);
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++) {
      const x = a + ((b - a) * i) / cols,
        s = z + ((h - z) * j) / rows;
      B(
        x + 0.006,
        -0.053,
        s + 0.006,
        x + (b - a) / cols - 0.006,
        0.076,
        s + (h - z) / rows - 0.005,
        (i + 3 * j) % 7 ? facing : stone,
      );
    }
}
function shade(a, b, z, d) {
  B(a, 0.021 - d, z, b, 0.092, z + 0.058, glazing(-7));
  const n = Math.ceil((b - a) / 1.161);
  for (let i = 0; i <= n; i++) {
    const x = a + ((b - a) * i) / n;
    B(x - 0.041, -d, z - 0.087, x + 0.042, 0.091, z + 0.042, metal);
    if (i % 3 === 0) rod(v(x, -d + 0.144, z + 0.036), v(x, 0.031, z + 0.714), 0.021, zinc, 6);
  }
  B(a, -d - 0.033, z - 0.101, b, -d + 0.026, z + 0.074, metal);
}
function teaching(a, b, z, h, deep) {
  const n = Math.max(3, Math.round((b - a) / 1.601));
  lights(a, b, z, h, n, zinc, 0.027, deep);
  B(a, 0.428, z + 0.146, b, 0.726, z + 0.411, porcelain);
  for (let i = 0; i < n; i++) {
    const x = a + ((i + 0.51) * (b - a)) / n;
    B(x - 0.543, 0.417, z + 0.208, x + 0.541, 0.493, z + 0.341, zinc);
    B(x - 0.25, 1.087, z + 0.417, x + 0.252, 1.526, z + 0.471, ink);
    B(x - 0.251, 1.06, z + 0.445, x + 0.253, 1.12, z + 0.819, patina);
    for (const t of pair) B(x + 0.195 * t, 1.127, z, x + 0.195 * t + 0.034, 1.494, z + 0.422, lead);
    if (i % 3 === 1) {
      B(x - 0.819, 1.61, z + 0.714, x + 0.811, 2.31, z + 0.766, maple);
      for (const t of pair) B(x + t * 0.642, 1.79, z, x + t * 0.642 + 0.057, 2.114, z + 0.725, lead);
    }
    B(x - 0.527, 1.371, h - 0.12, x + 0.539, 1.667, h - 0.074, lamp);
    B(x - 0.036, -0.053, z, x + 0.031, 0.071, h, metal);
  }
  for (let u = z + 0.593; u < h - 0.135; u += 0.688) B(a, -0.093, u, b, 0.183, u + 0.047, metal);
}
// Al Green Theatre venue guide, p. 5. The paving continues to the
// glazing, with a parallel ramp to the south of the low steps. Joint
// spacing and the grade of the accessible route are estimated.
function approach(w){
  const span=1.87,concrete=mat(0xaba59b,.021),nosings=mat(0x4c5152,.237);
  for(let i=0;i<28;i++){
    const a=i*w/28,b=(i+1)*w/28;
    const at=(u,t,z)=>v(u,-sidewalk(u)*t,z);
    quad(at(a,1,.211),at(b,1,.211),at(b,0,.211),at(a,0,.211),concrete);
    quad(at(a,1,.094),at(b,1,.094),at(b,1,.211),at(a,1,.211),ash);
    B(a,-sidewalk(a),.209,a+.012,.001,.213,ash);
    for(const t of [.333,.667])
      quad(at(a,t+.003,.213),at(b,t+.003,.213),at(b,t,.213),at(a,t,.213),ash);
  }
  // Landing and two exposed risers with darker anti-slip edges.
  B(31.65,-span,.145,38.37,1.24,.58,ash);
  for(const [d,z] of [[2.71,.322],[2.415,.451],[2.12,.58]]){
    B(32.568,-d,.138,38.37,-d+.31,z,ash);
    B(32.568,-d-.004,z-.023,38.37,-d+.041,z+.003,nosings);
  }
  for(const x of [32.568,38.264]){
    rod(v(x,-2.755,1.231),v(x,-1.847,1.539),.036,metal,8);
    if(x>38)rod(v(x,-1.847,1.539),v(x,-.437,1.539),.036,metal,8);
    for(const [d,z] of [[.47,1.54],[1.847,1.54],[2.619,1.274]])
      if(x>38||d>1)rod(v(x,-d,.269),v(x,-d,z),.03,zinc,7);
  }
  const p=(u,d,h=0)=>v(u,-d,rise(u)+h);
  for(const [a,b] of [[22.6,31.65],[31.65,32.568]]){
    quad(p(a,span),p(b,span),p(b,.141),p(a,.141),facing);
    quad(v(a,-span,.205),v(b,-span,.205),p(b,span),p(a,span),stone);
    for(const h of [.092,.686,.966])rod(p(a,span,h),p(b,span,h),h<.1?.054:.034,metal,8);
    if(a===22.6)rod(p(a,.222,.966),p(b,.222,.966),.034,metal,8);
  }
  for(let j=0;j<=8;j++){
    const u=22.6+j*9.05/8;
    for(const d of [span,.222])rod(p(u,d),p(u,d,.97),.026,zinc,7);
  }
  // Stone plinth, engraved donor plaque and window-mounted directory.
  B(42.72,-.201,.191,42.811,.044,1.196,zinc);
  B(42.264,-.253,1.056,43.31,-.178,1.478,metal);
  B(42.294,-.27,1.078,43.281,-.251,1.453,nosings);
  for(let k=0;k<5;k++)B(42.42,-.276,1.136+k*.058,43.18,-.268,1.146+k*.058,cream);
}
function east(w) {
  // Project photographs by ARK: tall vertical stone fins to the south,
  // entrance glass canopy, stacked reading rooms and horizontal rails.
  const cut=w*.546;
  southWindows(cut);
  cladding(cut, cut + 1.691, 0.149, 8.752, 2, 10);
  lights(cut, cut + 1.68, 8.744, 10.403, 2, zinc);
  const end = cut + 8.622;
  room(cut + 1.691, end, 4.342, 6.178, patina);
  screen(cut + 1.714, end - 0.233, 4.237, 3, 1, metal, 0.912, 0.329, 0.541);
  approach(w);
  title('750',cut+4.93,-.129,3.39,1.368,.678,lit);
  for(const x of [cut+3.8,cut+6.04,cut+8.13]){
    B(x-.032,-.064,.56,x+.033,.031,4.17,metal);
  }
  for(const z of [2.72,3.988])B(cut+1.691,-.059,z,end-.237,.051,z+.064,metal);
  for(const x of [cut+3.87,cut+5.968]){
    B(x-.096,-.119,1.163,x+.09,-.061,1.39,zinc);
    B(x-.072,-.14,1.196,x+.071,-.117,1.356,trafficBlue);
  }
  for (let i = 0; i < 4; i++) {
    const x = cut + 2.044 + 1.495 * i;
    B(x, 5.742, 0.518, x + 1.469, 6.228, 3.52, metal);
    for (let j = 0; j < 10; j++) panel(x + 0.258, x + 1.143, 5.724, 1.693 + j * 0.124, 1.712 + j * 0.124, white);
    rod(v(x, 5.489, 1.334), v(x + 1.496, 5.489, 1.334), 0.034, brass, 7);
    rod(v(x, 5.489, 1.33), v(x, 5.489, 0.178), 0.037, brass, 6);
  }
  shade(cut + 1.24, end + 0.211, 3.966, 2.322);
  for (const x of [cut + 2.346, end - 0.57]) B(x - 0.063, -0.812, 4.723, x + 0.055, 0.307, 6.376, zinc);
  for (const z of [5.117, 5.971]) B(cut + 1.423, -0.777, z - 0.107, end + 0.232, 0.074, z + 0.108, lead);
  title('MILES NADAL', cut + 4.931, -0.816, 5.979, 5.573, 0.491, lit);
  title('JEWISH COMMUNITY CENTRE', cut + 4.939, -0.821, 5.116, 6.981, 0.27, lit);
  teaching(cut + 1.702, w, 4.378, 7.179, 3.822);
  teaching(cut + 1.702, w, 7.277, 10.416, 2.711);
  shade(end - 0.19, w, 7.122, 1.195);
  shade(w - 8.226, w, 10.231, 1.287);
  B(end - 0.293, -0.194, 0.123, end + 0.232, 1.432, 4.471, stone);
  lights(end + 0.204, w, 0.286, 0.862, 8, metal, 0.047);
  cladding(end + 0.219, w, 0.847, 1.396, 8, 1);
  lights(end + 0.232, w - 5.704, 1.384, 4.251, 6, metal, 0.053, 3.619);
  panel(w - 5.706, w, 0.19, 1.38, 4.253, glazing(-7));
  for (let j = 0; j <= 3; j++) {
    const x = w - j * 1.901;
    B(x - 0.046, -0.026, 1.33, x + 0.044, 0.22, 4.219, metal);
  }
  for (const z of [1.987, 2.753, 3.406]) B(end + 0.162, -0.097, z, w, 0.251, z + 0.059, metal);
  for (const z of [4.187, 7.117, 10.272]) B(end, -0.191, z, w, 0.391, z + 0.245, zinc);
  coffee(w,end);
  for (let j = 2; j < 4; j++) {
    const x = end + 1.066 + j * 2.481;
    B(x - 0.463, 1.491, 1.427, x + 0.477, 2.449, 1.562, maple);
    B(x - 0.027, 1.856, 0.11, x + 0.057, 2.163, 1.519, zinc);
    B(x - 0.472, 2.087, 3.772, x + 0.482, 2.326, 3.813, lamp);
  }
  emitter(v(cut + 4.793, -0.266, 3.322), 5, 44, 0xffdaae, 2);
}
// Fit-out of each 750 Spadina unit. The entrance and service-counter spans
// differ even where the stone modules of the host building line up.
function terraceShop(l, r, i) {
  const w = r - l,
    c = (l + r) / 2;
  const types = [patina, black, wine, green],
    m = types[i];
  room(l, r, 3.923, 5.23, i === 0 ? white : i === 1 ? oak : stone);
  screen(
    l + 0.209,
    r - 0.197,
    3.145,
    i === 0 || i === 3 ? 5 : 4,
    [3, 1, 3, 1][i],
    i === 1 ? lead : metal,
    0.18,
    0.231,
  );
  B(l, -0.079, 0.173, l + 0.181, 0.45, 3.918, stone);
  B(r - 0.178, -0.092, 0.156, r, 0.459, 3.918, stone);
  B(l + 0.143, -0.347, 3.247, r - 0.149, 0.483, 3.922, i === 1 ? patina : metal);
  title(
    ['NICE CLEANERS', 'MILES NADAL JCC', 'MAJESTIC SHAWARMA', 'DAILY DUMPLING'][i],
    c,
    -0.392,
    3.602,
    w * (i === 1 ? 0.731 : 0.781),
    0.354,
    i === 0 ? ink : i === 1 ? lit : wine,
  );
  if (i === 0) {
    till(l + 4.225, r - 1.679, 2.533, porcelain);
    for (let k = 0; k < 2; k++) {
      const x = l + 0.376 + k * 3.749,
        y = k ? 4.594 : 1.078;
      rod(v(x, y, 2.287), v(x + 3.647, y, 2.287), 0.031, zinc, 6);
      for (let j = 0; j < 14; j++) {
        const u = x + 0.122 + j * 0.243,
          shade = [porcelain, ink, white, patina, stone][j % 5];
        rod(v(u, y, 2.291), v(u, y, 2.124), 0.016, zinc, 5);
        B(u - 0.089, y - 0.086, 0.682 + 0.104 * (j % 3), u + 0.094, y + 0.193, 1.876, shade);
        rod(v(u, y, 1.871), v(u, y, 2.124), 0.153, shade, 6, 0.048);
      }
    }
    B(r - 1.722, 0.078, 1.511, r - 0.411, 0.201, 1.922, trafficBlue);
    title('ALTERATIONS', r - 1.067, 0.053, 1.717, 1.114, 0.132, white);
  } else if (i === 1) {
    // After Duke moved across Bloor. JCares is documented here later
    // in 2026. Keep the May room unbranded apart from the JCC itself.
    B(l + 0.154, -0.147, 3.124, r - 0.154, 0.421, 3.257, zinc);
    for (let j = 0; j < 4; j++) {
      const u = l + 0.354 + 1.534 * j;
      B(u, 4.691, 0.196, u + 1.481, 5.106, 2.394, patina);
      for (let k = 0; k < 5; k++) {
        const z = 0.332 + 0.424 * k;
        B(u, 4.252, z, u + 1.46, 4.744, z + 0.038, maple);
        for (let t = 0; t < 3; t++) {
          if ((j * 3 + k + t) % 5 === 0) continue;
          const x = u + 0.058 + t * 0.471;
          B(x, 4.317, z + 0.038, x + 0.391, 4.681, z + 0.337, (t + j) % 3 ? stone : teal);
          panel(x + 0.119, x + 0.277, 4.309, z + 0.157, z + 0.239, white);
        }
      }
    }
    for (const x of [l + 0.913, c + 1.635]) {
      pendant(x, 2.649, 3.899);
      B(x - 0.687, 2.141, 0.937, x + 0.687, 2.971, 1.012, maple);
      for (const t of pair) {
        B(x + t * 0.559 - 0.027, 2.198, 0.183, x + t * 0.559 + 0.027, 2.897, 0.948, metal);
        B(x + 0.328 * t - 0.197, 2.42, 1.016, x + 0.328 * t + 0.197, 2.879, 1.347, stone);
        B(x + 0.328 * t - 0.027, 2.417, 1.298, x + 0.328 * t + 0.027, 2.887, 1.351, white);
      }
    }
    B(c + 0.441, 0.611, 0.198, r - 0.814, 1.238, 1.022, patina);
    B(c + 0.388, 0.526, 1.015, r - 0.767, 1.273, 1.103, maple);
    for (let i = 0; i < 5; i++) {
      const x = c + 0.618 + 0.239 * i;
      B(x, 0.729, 1.103, x + 0.199, 0.882, 1.172, metal);
      B(x + 0.014, 0.806, 1.171, x + 0.182, 0.848, 1.414, [wine, white, green, trafficBlue, stone][i]);
    }
    const board = l + 0.998;
    B(board - 0.584, 0.618, 1.231, board + 0.584, 0.702, 2.392, patina);
    for (const t of pair) rod(v(board + t * 0.442, 0.642, 2.377), v(board + t * 0.442, 0.642, 3.916), 0.009, zinc, 5);
    title('COMMUNITY', board, 0.591, 2.211, 0.938, 0.12, white);
    for (let i = 0; i < 6; i++) {
      const x = board - 0.443 + (i % 3) * 0.319, z = 1.299 + Math.floor(i / 3) * 0.391;
      panel(x, x + 0.249, 0.593, z, z + 0.326, i % 2 ? cream : stone);
      panel(x + 0.023, x + 0.23, 0.581, z + 0.18, z + 0.286, [trafficBlue, wine, green][i % 3]);
      for (let j = 0; j < 3; j++) panel(x + 0.041, x + 0.184, 0.577, z + 0.053 + j * 0.037, z + 0.064 + j * 0.037, ink);
      roundel(x + 0.136, 0.578, z + 0.301, 0.009, wine, 6);
    }
    boxGarden(l + 3.832, r - 0.494, -0.913, ink);
  } else if (i === 2) {
    till(l + 0.452, r - 1.232, 2.534, metal);
    for (let j = 0; j < 5; j++) {
      const x = l + 0.238 + j * 1.279;
      B(x, 0.019, 2.193, x + 1.224, 0.157, 3.101, lead);
      roundel(x + 0.62, -0.017, 2.695, 0.355, white, 12, 0.79);
      for (let k = 0; k < 7; k++)
        roundel(
          x + 0.632 + 0.199 * Math.cos(2 * k),
          -0.026 - 0.002 * k,
          2.687 + 0.116 * Math.sin(2 * k),
          0.093,
          [green, wine, maple, lightGold][k % 4],
          8,
        );
      B(x, -0.044, 2.134, x + 1.237, 0.126, 2.267, lightGold);
    }
    for (const x of [l + 1.441, l + 2.713]) {
      rod(v(x, 3.571, 0.38), v(x, 3.571, 2.494), 0.034, zinc, 7);
      for (let i = 0; i < 9; i++)
        rod(
          v(x, 3.571, 1.214 + i * 0.111),
          v(x, 3.571, 1.317 + i * 0.111),
          0.231 + i * 0.012,
          i % 2 ? oak : maple,
          8,
        );
      B(x - 0.428, 3.86, 1.229, x + 0.421, 4.196, 2.469, red);
    }
    menu(r - 2.669, 4.936, 1.781, 2.175, 1.182);
    rail(l + 0.288, c + 0.843, -1.113, 0.161, 1.019, ink);
  } else {
    till(c - 1.691, r - 0.621, 3.137, green);
    for (let k = 0; k < 4; k++) {
      const x = l + 0.541 + k * 2.272;
      menu(x, 5.021, 1.787, 2.156, 1.184);
      pendant(x, 1.131, 3.916);
      if (k > 1) table(x + 0.698, 1.278);
    }
    for (let j = 0; j < 4; j++)
      for (let k = 0; k < 3 - (j % 2); k++) {
        const x = c - 1.181 + 0.561 * j;
        rod(v(x, 3.342, 1.174 + 0.129 * k), v(x, 3.342, 1.291 + 0.129 * k), 0.227, maple, 12);
        rod(v(x, 3.342, 1.285 + 0.129 * k), v(x, 3.342, 1.302 + 0.129 * k), 0.244, cream, 12);
      }
    B(l + 0.414, 0.016, 0.573, l + 1.657, 0.096, 1.733, wine);
    roundel(l + 1.049, -0.013, 1.133, 0.437, cream, 17, 0.63);
  }
}
// The narrow roof penthouse is City 3D Massing 2025, OID 138448.
// Different footprint from the large west plant room. Colours,
// ventilation details and duct heights inferred from the city ortho.
function roofCourt(){
  const wall=[[100.748,599.111],[103.729,599.062],[103.733,603.905],[100.846,604]];
  const blue=mat(0x5588ac,.23), border=mat(0x86b9d2,.23), green=mat(0x728565,.23);
  for(let i=0;i<4;i++){
    span(wall[i],wall[(i+1)%4],w=>{
      B(0,-.006,10.438,w,.148,14.346,stone);
      B(-.041,-.086,14.319,w+.039,.181,14.412,zinc);
      if(i===1||i===2){
        B(.39,-.041,11.228,w-.39,.047,13.442,lead);
        for(let n=0;n<14;n++)B(.434,-.126,11.338+n*.144,w-.424,-.033,11.381+n*.144,metal);
        B(w*.5-.037,-.143,11.286,w*.5+.044,-.097,13.411,metal);
      }
    });
  }
  quad(...wall.map(([x,y])=>v(x,y,14.347)),cream);
  // Two-tone area on the southern wing. The edge follows the diagonal
  // street grid. School confirms a playground (djds.ca/school-facility/).
  // The fence height and game markings are estimates, not surveyed.
  // Pale roof between the Bloor parapet and the equipment bank.
  const deck=[[100.66,604.06],[103.85,604.06],[103.85,599.595],[112.153,600.936],[109.714,612.223],[100.66,612.28]];
  for(const i of [5,0,1,2])tri(v(...deck[4],10.474),v(...deck[i],10.474),v(...deck[(i+1)%6],10.474),cream);
  for(const [x,y] of [[100.914,606.22],[100.914,610.51],[104.417,611.32],[106.638,611.32]]){
    B(x,y,10.44,x+.928,y+.636,10.733,metal);
    B(x-.041,y-.042,10.71,x+.968,y+.673,10.819,zinc);
  }
  span(origin,farCorner,()=>{
    const floor=(a,l,b,r,z,m)=>B(a,l,10.442,b,r,z,m);
    floor(6.621,1.079,32.484,13.367,10.49,blue);
    floor(32.481,9.094,41.689,12.24,10.493,blue);
    for(const [a,b] of [[11.958,26.85],[27.713,31.918]]){
      floor(a,1.709,b,9.329,10.513,border);
      floor(a+.243,1.941,b-.237,9.068,10.529,green);
    }
    // Light grid onto the blue rubber strip, visible from the west.
    for(let row=0;row<2;row++)for(let i=0;i<=5;i++){
      const x=23.937+i*.573,y=10.395+.795*row;
      B(x,y,10.49,x+.036,y+.598,10.502,border);
      if(i===5)continue;
      for(const d of [y,y+.56])B(x,d,10.49,x+.59,d+.038,10.501,border);
    }
    // Low curb under a two-rail screen, with a break for the service return.
    for(const [u,y,d,h]of [[6.677,1.211,25.751,0],[6.677,13.237,25.751,0],[6.677,1.211,0,12.026],[32.428,1.211,0,7.939],[32.428,12.216,0,1.021]]){
      const n=Math.ceil((d+h)/2.405);
      // The rails turn onto one shared post at each corner. Leave the
      // two free posts either side of the service opening.
      const low=!d&&y<2, high=!d&&y+h>13;
      B(u-.074,y+(low?.072:-.073),10.479,u+d+.072,y+h+(high?-.073:.072),d?10.734:10.732,metal);
      for(let i=low?1:0;i<=(high?n-1:n);i++){
        const x=u+d*i/n,b=y+h*i/n;
        B(x-.034,b-.034,10.729,x+.034,b+.034,12.408,zinc);
      }
      for(let i=0;i<=11;i++){
        const z=10.766+i*.146,t=i===11?.028:.009;
        B(u-t,y+(low?.034:-t),z,u+d+t,y+h+(high?-.034:t),z+t*2,zinc);
      }
    }
    // Two roof assemblies immediately north of the green zones.
    for(const [x,y,w,d,h]of [[33.458,2.724,2.011,4.557,1.14],[37.976,3.889,3.453,2.527,1.379],[34.805,7.592,4.614,1.429,.862]]){
      const t=10.54+h;
      B(x-.143,y-.092,10.431,x+w+.123,y+d+.113,10.671,lead);
      B(x,y,10.67,x+w,y+d,t,metal);
      B(x-.058,y-.065,t-.018,x+w+.062,y+d+.066,t+.043,cream);
      for(let j=0;j<6;j++)B(x+.121,y-.083,10.753+j*.09,x+w-.112,y+.062,10.791+j*.09,zinc);
      const a=x+w*.5,b=y+d*.5;
      rod(v(a,b,t+.032),v(a,b,t+.14),.621,lead,18);
      for(let i=0;i<8;i++){
        const p=i*Math.PI/8,u=.559*Math.cos(p),v0=.559*Math.sin(p);
        rod(v(a-u,b-v0,t+.15),v(a+u,b+v0,t+.15),.016,metal,4);
      }
    }
    for(const [a,b,y]of [[35.447,37.995,4.743],[37.517,39.218,6.917]]){
      B(a,y,10.761,b,y+.719,11.187,metal);
      for(let x=a+.078;x<b;x+=.697)B(x,y-.021,10.74,x+.035,y+.748,11.212,zinc);
    }
    B(37.57,6.314,10.719,38.259,7.861,11.186,metal);
  });
  // Returns on the older plant block at the west, not part of 138448.
  for(const y of [590.019,594.804,598.106]){
    B(99.103,y,11.195,99.162,y+2.833,13.328,lead);
    for(let k=0;k<12;k++)B(99.143,y+.064,11.304+k*.16,99.246,y+2.769,11.363+k*.16,metal);
  }
  B(99.063,600.762,11.959,100.899,601.578,12.622,metal);
  for(const x of [99.269,100.04,100.667])B(x,600.728,11.915,x+.046,601.617,12.663,zinc);
}
export function jcc() {
  group('Bloor Annex / 750 Spadina Avenue · Miles Nadal JCC');
  roofCourt();
  B(68.14, 614.805, 0.04, 100.752, 619.631, 0.174, ash);
  B(100.759, 612.736, 0.04, 110.734, 619.634, 0.174, ash);
  for (let x = 69.849; x < 110.71; x += 1.914)
    B(x, x < 100.752 ? 614.828 : 612.747, 0.17, x + 0.012, 619.621, 0.178, lead);
  for (const y of [615.77, 617.658, 619.461]) B(68.145, y, 0.174, 110.728, y + 0.011, 0.178, lead);
  span(origin, farCorner, east);
  const front = [
    [109.73, 612.75],
    [100.72, 612.782],
    [100.69, 614.76],
    [68.27, 614.85],
    [68.06, 553.329],
    [90.76, 553.08],
    [90.71, 556.42],
    [105.24, 556.31],
    [120.57, 559.17],
  ];
  for (let j = 0; j < front.length - 1; j++) {
    const a = front[j],
      b = front[j + 1];
    tri(v(87, 588, 10.451), v(...a, 10.451), v(...b, 10.451), lead);
    if (j === 0)
      span(a, b, (w) => {
        // Through-glass corner lobby. Stop the side wall at the rear return,
        // clear of the Spadina corner panes.
        B(0.041, 0.125, 0.136, w - 0.112, 5.667, 0.217, ash);
        B(0.046, 0.131, 4.108, w - 0.082, 5.699, 4.148, white);
        B(0.063, 5.514, 0.187, w - 0.107, 5.674, 4.174, mat(0xb99a79, 0.0218));
        B(w - 0.271, 0.13, 0.161, w - 0.012, 5.621, 4.236, stone);
        for (let j = 0; j < 12; j++) {
          const x = 1.342 + 0.526 * j;
          B(x, 5.312, 0.599, x + 0.084, 5.581, 4.052, oak);
          B(x + 0.136, 5.371, 2.169, x + 0.423, 5.411, 2.897, j % 4 ? porcelain : wine);
        }
        B(2.066, 5.009, 2.051, 4.353, 5.381, 3.051, patina);
        title('AL GREEN', 3.223, 4.963, 2.703, 1.877, 0.268, white);
        title('THEATRE', 3.221, 4.969, 2.314, 1.471, 0.233, lit);
        screen(0.161, w - 2.416, 4.174, 4, 3, metal, 0.189, 0.797, 0.743);
        cladding(0.038, w - 2.454, 0.181, 0.741, 6, 1);
        B(0.011, -0.329, 3.582, w, 0.211, 4.166, metal);
        teaching(0.097, w - 2.357, 4.191, 7.131, 4.108);
        teaching(0.092, w - 2.377, 7.158, 10.427, 3.196);
        shade(0.032, w - 2.379, 10.089, 1.227);
        cladding(w - 2.418, w - 0.061, 0.118, 14.419, 2, 17);
        B(w - 4.129, -0.574, 4.349, w - 0.023, 0.043, 5.287, zinc);
        title('MILES NADAL', w - 2.116, -0.622, 5.021, 3.468, 0.364, white);
        title('JEWISH COMMUNITY CENTRE', w - 2.118, -0.623, 4.593, 3.681, 0.197, lit);
        B(w - 2.521, -0.661, 5.33, w - 2.354, 0.157, 14.89, zinc);
        const p = (a, b, d) =>
          v(w - 2.462 - a * 2.117 + b * 1.846, -0.657 + a * 0.819 + d, 5.311 + a * 5.731 + b * 4.047);
        for (let i = 0; i < 7; i++)
          for (let j = 0; j < 6; j++) {
            const l = i / 7,
              r = (i + 1) / 7,
              u = j / 6,
              t = (j + 1) / 6;
            quad(p(l, u, 0), p(l, t, 0), p(r, t, 0), p(r, u, 0), glazing(-7));
            rod(p(l, u, -0.055), p(l, t, -0.055), 0.044, metal, 5);
            rod(p(l, u, -0.055), p(r, u, -0.055), 0.043, metal, 5);
          }
        for (const d of [0, 1]) {
          rod(p(0, d, 0), p(1, d, 0), 0.081, white, 6);
          rod(p(d, 0, 0), p(d, 1, 0), 0.081, white, 6);
        }
        for (const [i, c] of [...'AL GREEN THEATRE'].entries())
          if (c !== ' ') title(c, w - 2.744, -0.781, 14.331 - i * 0.406, 0.249, 0.298, lit);
        till(0.986, 3.659, 3.613, oak);
        for (let k = 0; k < 3; k++) pendant(1.017 + k * 1.398, 1.497, 4.331);
        emitter(v(3.9, -0.24, 3.66), 5, 11, 0xffdaa2, 2);
      });
    else if (j === 2)
      span(a, b, (w) => {
        const widths = [0, 9.08, 15.99, 22.91, w];
        for (let i = 0; i < 4; i++) terraceShop(widths[i] + 0.017, widths[i + 1] - 0.017, i);
        shade(0.133, w - 1.231, 3.896, 0.859);
        teaching(0.067, w - 2.381, 4.033, 6.766, 3.551);
        cladding(w - 2.389, w, 4, 6.79, 2, 3);
        cladding(0, w, 6.782, 10.457, 18, 6);
        for (let j = 0; j < 9; j++) {
          const x = (w * j) / 9;
          B(x, -0.153, 6.811, x + 0.036, 0.074, 10.411, metal);
          for (let k = 0; k < 3; k++)
            B(x - 0.019, -0.174, 7.106 + k * 1.243, x + 0.059, -0.123, 7.161 + k * 1.243, lead);
        }
        B(0, -0.228, 10.44, w, 0.121, 10.583, lead);
        B(0, -0.231, 6.611, w, 0.08, 6.782, zinc);
        B(0.02, -0.44, 3.912, w, 0.325, 4.021, metal);
      });
    else
      span(a, b, (w) => {
        if (w > 10) {
          panel(0, w, 0, 0.131, 3.88, stone);
          upper(w, 'd'.repeat(Math.ceil(w / 3.76)), 3.88, 10.47, 2, stone, '=', 92);
        } else panel(0, w, 0, 0.167, 10.457, stone);
      });
  }
  tri(v(87, 588, 10.451), v(...front.at(-1), 10.451), v(...front[0], 10.451), lead);
  B(70.6, 557.43, 10.42, 89.671, 588.4, 11.819, ash);
  B(84.1, 589.34, 10.441, 99.11, 601.88, 13.892, metal);
  B(85.47, 590.18, 13.89, 97.56, 600.77, 13.969, lead);
  for (let i = 0; i < 11; i++) B(85.33, 601.87, 10.77 + i * 0.21, 98.03, 601.938, 10.88 + i * 0.21, zinc);
  B(75.77, 596.23, 10.412, 81.677, 602.16, 11.707, stone);
  for (const x of [77.042, 79.95]) {
    rod(v(x, 599.168, 11.67), v(x, 599.168, 11.92), 1.074, lead, 14);
    for (let j = 0; j < 9; j++) {
      const a = (j * Math.PI) / 9;
      rod(
        v(x + Math.sin(a), 599.168 + Math.cos(a), 11.932),
        v(x - Math.sin(a), 599.168 - Math.cos(a), 11.932),
        0.014,
        metal,
        4,
      );
    }
  }
}
