import {block} from '../../../engine/geometry/context.js';
// The 562 counter, the north patio at 2A, and the retail neighbours
// have independent street elevations. See the reference ledger for the
// distinction between photographed details and a tenant/address match.
import {
  B,
  v,
  quad,
  pole,
  rod,
  panel,
  roofPanel,
  letters,
  section,
  roundel,
  windowGlass,
  cream,
  iron,
  cast,
  slate,
  tin,
  zinc,
  oak,
  bronze,
  daylight,
} from './kit.js';
import {
  chamber,
  paint,
  mould,
  brass,
  chalk,
  redOak,
  milk,
  black,
  gunmetal,
  limestone,
  scupper,
  flutes,
  curved,
  rail,
  coping,
  surround,
  litCase,
} from './joinery.js';
import { rowDoors, mezcalNorth } from './market-row-site.js';
import { rhythmDisplay } from './rhythm-display.js';
import { florist } from './fittings.js';
import { stool } from './lofts.js';
import { bottles, bevel, orange, lemon, pink, grape, sage, prussian, ruby, kiwi, sea } from './display.js';
import {
  warm,
  clay,
  soot,
  green,
  white,
  velvet,
  night,
  trim,
  stucco,
  pass,
  light,
  display,
} from './market-row-detail.js';

const celadon = paint(0x2e9482),
  checker = paint(0x326650, 0.255),
  shutter = paint(0x364a42, 0.0218),
  turquoise = paint(0x559bad),
  melon = paint(0xe58a79),
  melonRed = paint(0xb22f25, 0.0215),
  ink = paint(0x241f23, 0.227),
  tangerine = paint(0xc64b32),
  pale = paint(0xe5d9c9, 0.0212),
  russet = paint(0x874f3b, 0.0215),
  blossom = paint(0xd866af),
  vinyl = paint(0x111119, 0.394);

function creamery(w, h) {
  // Win's, no. 564. A stepped arrangement of bouquets, wrapping
  // counter, glazed walk-in cooler and a shallow slatted shop canopy.
  display(0, 3.848, 2.787, 0.373, shutter, shutter, 2, 2.22, 2.873, cream);
  pass(3.848, 5.661, 0.001, 2.787, '564', shutter, shutter);
  B(0.24, 1.964, 0.382, 2.513, 2.66, 2.349, tin);
  panel(0.325, 2.435, 1.949, 0.461, 2.231, green);
  for (const x of [0.31, 1.36, 2.42]) B(x - 0.046, 1.908, 0.461, x + 0.023, 1.976, 2.284, milk);
  for (const z of [0.614, 1.137, 1.705]) {
    B(0.323, 1.877, z, 2.398, 2.04, z + 0.057, milk);
    for (let j = 0; j < 8; j++)
      bevel(0.454 + j * 0.253, 1.832, z + 0.049, 0.103, 0.34, [cream, kiwi, ruby, melon][j % 4], 6);
  }
  B(0.243, 0.486, 0.365, 3.54, 1.234, 0.554, redOak);
  B(0.578, 1.007, 0.542, 3.239, 1.604, 0.971, oak);
  florist(.62,.734,.554,6);
  florist(1.43,.744,.554,4);
  florist(1.07,1.323,.971,7);
  // Two asymmetric arrangements under the second light. Tulip heads
  // and folded paper sleeves sit in tapered pails on the two risers.
  for (const [x,y,z,h,count] of [[2.243,.762,.554,.226,4],[3.068,.755,.554,.393,6],
    [1.838,1.329,.971,.473,5],[2.799,1.285,.971,.29,3]]){
    rod(v(x,y,z),v(x,y,z+h),.116,tin,9,.168);
    pole(x,y,z+h-.027,z+h,.177,zinc,9);
    for(let j=0;j<count;j++){
      const a=j*2.376+x,dx=Math.sin(a),dy=Math.cos(a);
      const head=v(x+dx*.194,y+dy*.174,z+h+.344+.052*(j%3));
      const base=v(x+.066*dx,y+.058*dy,z+h-.009);
      rod(base,head,.011,sage,4);
      const q=base.add(head.sub(base).scale(.34));
      quad(base,q.add(v(.065,.01,.03)),head.add(v(dx*.127,dy*.086,-.015)),q.add(v(-.067,.007,.027)),kiwi);
      const m=[milk,blossom,grape,melonRed][(j+count)%4];
      rod(head,head.add(v(.025*dx,.027*dy,.129)),.042,m,7,.068);
    }
  }
  B(3.096, 1.52, 0.378, 3.653, 2.637, 0.891, oak);
  for (let j = 0; j < 4; j++)
    rod(
      v(3.186 + 0.106 * j, 2.056, 0.891),
      v(3.186 + 0.106 * j, 2.056, 1.383 + 0.076 * j),
      0.059,
      [cream, blossom, melon, grape][j],
      7,
    );
  B(0, -0.182, 2.736, 5.663, 0.077, 3.478, shutter);
  B(0.035, -0.198, 2.795, 5.621, -0.177, 3.431, green);
  letters('WIN’S FLOWERS', 1.933, -0.233, 3.119, 3.391, 0.283, trim, 1, 0.029);
  letters('榮業花店', 4.655, -0.228, 3.123, 1.626, 0.324, cream, 0, 0.027);
  for (let i = 0; i < 19; i++) {
    const x = 0.029 + i * 0.294;
    quad(
      v(x, -0.698, 2.537),
      v(x + 0.294, -0.698, 2.537),
      v(x + 0.294, -0.16, 2.818),
      v(x, -0.16, 2.818),
      i % 2 ? green : checker,
    );
    quad(v(x, -0.16, 2.811), v(x + 0.294, -0.16, 2.811), v(x + 0.294, -0.698, 2.531), v(x, -0.698, 2.531), shutter);
    B(x, -0.695, 2.441, x + 0.294, -0.639, 2.553, i % 2 ? green : checker);
  }
  for (const x of [0.152, 5.437]) rod(v(x, -0.016, 2.341), v(x, -0.639, 2.543), 0.024, iron, 5);
  // Separate access to 562A between the shops.
  pass(5.661, 7.024, 0, 3.477, '562A', clay, cream);
  B(5.685, -0.159, 2.835, 7.024, 0.027, 3.023, cast);
  // Super Serve. DobbernationLOVES counter photograph shows matte
  // white tile, open oak shelving and a green-and-white chequered floor.
  display(7.024, 9.916, 2.914, 0.213, trim, cream, 1, 2.37, 3.632, stucco);
  pass(9.916, w, 0, 2.913, '562', white, checker);
  for (let i = 0; i < 8; i++)
    for (let j = 0; j < 5; j++)
      roofPanel(
        7.151 + i * 0.326,
        7.474 + i * 0.326,
        0.123 + j * 0.306,
        0.425 + j * 0.306,
        0.216,
        (i + j) % 2 ? checker : white,
      );
  B(7.196, 1.574, 0.212, 9.692, 2.272, 1.086, white);
  for (let i = 0; i < 13; i++) panel(7.25 + i * 0.193, 7.257 + i * 0.193, 1.566, 0.215, 1.054, cast);
  for (let j = 1; j <= 4; j++) panel(7.196, 9.692, 1.563, 0.206 + j * 0.2, 0.213 + j * 0.2, cast);
  B(7.174, 1.503, 1.059, 9.726, 2.282, 1.135, cream);
  for (const z of [1.487, 1.882, 2.284]) B(7.245, 2.9, z, 8.49, 3.35, z + 0.054, oak);
  for (const [x, m] of [
    [7.47, white],
    [7.79, celadon],
    [8.18, orange],
  ])
    for (const z of [1.541, 1.936]) pole(x, 3.066, z, z + 0.221, 0.062, m, 7);
  for (const x of [7.513, 7.753, 7.995]) {
    rod(v(x, 1.782, 1.131), v(x, 1.782, 1.357), 0.061, celadon, 8, 0.085);
    for (let j = 0; j < 3; j++) pole(x, 1.782, 1.318 + j * 0.021, 1.329 + j * 0.021, 0.091, cream, 8);
  }
  B(8.628, 2.729, 0.218, 9.542, 3.315, 2.064, tin);
  for (const q of [8.756, 9.029, 9.316]) {
    B(q - 0.107, 2.601, 1.609, q + 0.117, 2.754, 1.839, black);
    pole(q, 2.619, 1.499, 1.634, 0.041, tin, 6);
    rod(v(q, 2.588, 1.753), v(q, 2.473, 1.963), 0.023, iron, 6);
  }
  B(9.201, 1.759, 1.132, 9.571, 1.955, 1.384, ruby);
  roundel(8.43, 0.081, 1.833, 0.466, cream, 24);
  letters('SUPER', 8.43, 0.066, 1.956, 0.783, 0.154, checker, 1);
  letters('SERVE', 8.43, 0.066, 1.738, 0.812, 0.17, checker, 1);
  B(7.026, -0.071, 2.902, w, 0.107, 3.477, white);
  letters('SUPER SERVE', 9.521, -0.127, 3.19, 3.767, 0.291, celadon, 1, 0.048);
  for (const x of [7.442, 9.514, 11.554]) {
    rod(v(x, -0.088, 3.453), v(x, -0.422, 3.539), 0.019, green, 5);
    rod(v(x, -0.422, 3.374), v(x, -0.422, 3.546), 0.119, green, 8, 0.025);
    pole(x, -0.422, 3.346, 3.391, 0.059, daylight, 6);
  }
  // The low, continuous parapet turns onto Kensington.
  for (const [a, b, n, fit] of [
    [0, 4.822, 2, 'shade'],
    [4.822, 7.091, 1, 'office'],
    [7.091, w, 2, 'warm'],
  ])
    light(a, b, 3.477, h, 4.232, 6.751, warm, cream, fit, 0.121, n, 0.173);
  for (const z of [3.478, 3.626, 6.974, 7.32]) mould(0, w, -0.116, 0.051, z, z + 0.079, z > 7 ? clay : cast);
  coping(0, w, h, warm, soot);
  scupper(5.619, -0.18, h, zinc);
}
function optical(w, h) {
  // 570, the optician. Frame boards carry individual sample spectacles.
  pass(0, 1.774, 0, 2.787, '570', navy, bronze);
  display(1.774, 5.914, 2.787, 0.542, bronze, navy, 2, 2.314, 2.936, cream);
  B(1.974, 0.565, 0.541, 5.751, 1.173, 0.976, oak);
  B(1.933, 0.524, 0.975, 5.777, 1.223, 1.032, milk);
  B(2.216, 1.441, 0.574, 5.552, 1.616, 2.273, stucco);
  B(3.526,.706,1.032,4.348,1.129,1.093,bronze);
  B(3.878,.891,1.092,3.986,.984,1.764,bronze);
  B(3.588,.858,1.286,4.262,.936,2.112,bronze);
  panel(3.631,4.216,.85,1.332,2.066,tin);
  for(const x of [2.998,3.317,4.556]) {
    B(x-.139,.585,1.032,x+.139,1.012,1.074,redOak);
    for(const y of [.637,.793,.947]) {
      B(x-.119,y-.047,1.074,x+.119,y+.047,1.092,cream);
      B(x-.057,y-.012,1.092,x+.057,y+.012,1.119,bronze);
    }
  }
  for (let i = 0; i < 4; i++) {
    const z = 1.191 + i * 0.253;
    B(2.261, 1.272, z - 0.057, 5.512, 1.468, z - 0.027, tin);
    for (let j = 0; j < 7; j++) {
      if(j===3||j===4)continue;
      const x = 2.441 + j * 0.476,
        m = [black, redOak, bronze, inky][(i + j) % 4];
      for (const s of [-1, 1]) {
        const r=[.033,.048,.041][(j+2*i)%3];
        roundel(x+.054*s,1.312,z-.027+r,r,m,j%2?12:8,.051);
        roundel(x+.054*s,1.304,z-.027+r,r-.009,zinc,j%2?12:8,.042);
      }
      panel(x - 0.046, x + 0.046, 1.302, z + 0.013, z + 0.024, m);
    }
  }
  for (const x of [2.594, 4.984]) {
    pole(x, 0.913, 1.019, 1.263, 0.021, brass, 5);
    roundel(x, 0.921, 1.379, 0.168, brass, 18);
    roundel(x, 0.914, 1.379, 0.142, tin, 18);
  }
  B(0.013, -0.173, 2.78, 5.914, 0.113, 3.56, navy);
  for (const x of [0.434, 1.019]) {
    roundel(x, -0.214, 3.19, 0.189, cream, 16, 0.247);
    roundel(x, -0.229, 3.19, 0.152, navy, 16, 0.208);
  }
  B(0.617, -0.236, 3.176, 0.843, -0.197, 3.216, cream);
  letters('BRIGHT EYES', 3.632, -0.229, 3.288, 3.951, 0.242, trim, 1, 0.048);
  letters('OPTICAL', 3.62, -0.217, 2.984, 2.43, 0.136, milk);
  // Association vestibule between a notice case and trophy display.
  display(5.914, 7.563, 2.847, 0.691, burgundy, black, 1, 2.438, 1.74, redOak);
  pass(7.563, 9.981, 0, 2.847, '568', marble, burgundy);
  display(9.981, w, 2.847, 0.691, burgundy, black, 1, 2.438, 1.821, redOak);
  for (let i = 0; i < 3; i++) {
    const x = 6.203 + 0.511 * i;
    B(x - 0.168, 0.676, 0.706, x + 0.168, 0.992, 0.837, black);
    panel(x-.096,x+.096,.669,.741,.802,brass);
    if(i===0){
      pole(x,.842,.837,.966,.086,bronze,8);
      rod(v(x,.842,.945),v(x,.842,1.127),.078,tin,9,.151);
      pole(x,.842,1.116,1.143,.155,brass,9);
    }else if(i===1){
      B(x-.126,.761,.837,x+.124,.916,1.491,redOak);
      roundel(x,.754,1.343,.109,golden,12);
      roundel(x,.749,1.343,.075,bronze,9);
      panel(x-.083,x+.083,.753,.911,1.047,marble);
    }else{
      pole(x,.842,.837,1.173,.052,brass,7);
      rod(v(x,.842,1.136),v(x,.842,1.585),.077,brass,10,.156);
      pole(x,.842,1.567,1.612,.162,brass,10);
      for(const d of [-1,1]){
        const a=v(x+d*.206,.842,1.537);
        rod(v(x+d*.124,.842,1.555),a,.016,brass,5);
        rod(a,v(x+d*.106,.842,1.304),.016,brass,5);
      }
    }
  }
  B(10.287, 0.559, 0.698, 11.386, 0.63, 2.432, burgundy);
  for (let j = 0; j < 2; j++)
    for (let k = 0; k < 3; k++) {
      const x = 10.358 + 0.509 * j,
        z = 0.862 + k * 0.461;
      panel(x, x + 0.441, 0.551, z, z + 0.377, j ? cream : ochrePaper);
      for (let m = 0; m < 4; m++)
        panel(x + 0.046, x + 0.344, 0.542, z + 0.091 + m * 0.053, z + 0.101 + m * 0.053, soot);
    }
  B(5.918, -0.184, 2.815, w, 0.14, 3.568, burgundy);
  letters('安省潮州會館', 8.798, -0.232, 3.293, 4.541, 0.344, golden, 0, 0.032);
  letters('CHAO CHOW ASSOCIATION OF ONTARIO', 8.81, -0.221, 2.969, 5.219, 0.124, cream);
  for (const a of [5.979, w - 0.155]) {
    B(a, -0.105, 0.124, a + 0.095, 0.031, 3.529, brass);
    B(a - 0.043, -0.141, 0.166, a + 0.136, 0.097, 0.394, cast);
  }
  for (const [a, b, n, mode] of [
    [0, 3.073, 2, 'box'],
    [3.073, 5.914, 2, 'shade'],
    [5.914, w, 4, 'office'],
  ])
    light(a, b, 3.563, h, 4.168, 6.083, russet, a === 5.914 ? bronze : cream, mode, 0, n, 0.129);
  for (let q = 0.194; q < w - 0.077; q += 0.301) mould(q - 0.065, q + 0.066, -0.148, 0.061, h - 0.391, h - 0.209, clay);
  coping(0, w, h, russet, marble);
}
const navy = paint(0x273854),
  inky = paint(0x56687c),
  marble = paint(0xb8afa2, 0.0214),
  burgundy = paint(0x70211c, 0.0218),
  golden = paint(0xe5c270, 0.455),
  ochrePaper = paint(0xe6c795);

function beauty(w, h) {
  // The 580 storefront is 1.12 m behind its east neighbours.
  display(0, 3.831, 2.83, 0.397, ink, milk, 2, 2.387, 3.294, warm);
  pass(3.831, w, 0, 2.833, '580', stucco, ink);
  for (const x of [0.976, 2.717]) {
    B(x - 0.576, 2.641, 0.508, x + 0.593, 2.746, 2.39, redOak);
    B(x - 0.509, 2.618, 0.692, x + 0.497, 2.641, 2.287, tin);
    B(x - 0.452, 2.612, 1.884, x + 0.422, 2.618, 2.129, cream);
    B(x - 0.607, 2.244, 0.941, x + 0.597, 2.75, 1.032, oak);
    bottles(x - 0.434, x + 0.496, 2.51, 1.039, 5, [sea, milk, pink]);
    pole(x, 1.33, 0.397, 0.929, 0.072, tin, 6);
    pole(x, 1.33, 0.397, 0.46, 0.284, iron, 8);
    B(x - 0.286, 1.046, 0.793, x + 0.295, 1.628, 0.946, burgundy);
    B(x - 0.265, 1.046, 0.936, x + 0.272, 1.175, 1.436, burgundy);
    for (const d of [-0.32, 0.32]) B(x + d - 0.027, 1.115, 1.108, x + d + 0.027, 1.592, 1.157, iron);
    for (let j = 0; j < 4; j++) roundel(x - 0.416 + 0.271 * j, 2.447, 2.153, 0.057, daylight, 8);
  }
  // Towel trolley between the stations, right hand chair under a
  // standing dryer. Keep its head and pivot wholly behind the glass.
  for (const x of [1.677,2.081]) {
    for (const d of [1.148,1.732]) pole(x,d,.397,1.328,.019,tin,5);
    rod(v(x,1.148,1.311),v(x,1.732,1.311),.021,tin,5);
  }
  for (const z of [.463,.757,1.048]){
    B(1.65,1.122,z,2.101,1.755,z+.039,slate);
    for(const x of [1.752,1.967])rod(v(x,1.159,z+.136),v(x,1.571,z+.136),.096,z<1?cream:turquoise,9);
  }
  pole(3.379,1.532,.397,.461,.226,iron,9);
  pole(3.379,1.532,.459,2.061,.037,zinc,8);
  rod(v(3.38,1.532,2.04),v(2.741,1.427,2.196),.035,tin,6);
  rod(v(2.741,1.427,2.215),v(2.721,1.39,1.957),.146,milk,11,.299);
  pole(2.721,1.39,1.93,1.957,.299,slate,11);
  B(0, -0.147, 2.822, w, 0.094, 3.686, marble);
  letters('漂亮發廊', 2.876, -0.222, 3.447, 3.753, 0.339, burgundy, 0, 0.065);
  letters('HENG BEAUTY SALON', 2.891, -0.192, 3.036, 4.357, 0.201, ink, 1, 0.04);
  light(0, 2.319, 3.681, h, 4.441, 6.688, stucco, iron, 'shade', 0);
  light(2.319, w, 3.681, h, 4.431, 6.712, stucco, iron, 'warm', 0, 2, 0.121);
  B(-0.016, -0.369, h - 0.289, w + 0.053, 0.021, h, velvet);
  for (let x = 0.107; x < w - 0.057; x += 0.441) B(x - 0.056, -0.288, h - 0.472, x + 0.059, -0.016, h - 0.28, redOak);
}
function rhythm(w, h) {
  // CHI Real Estate, 578 Dundas W, February 2025, Layer 1 and 2.
  // The dark door beside the display is distinct from the shop entry.
  // The yellow piers rest on a tile plinth. No street number is legible
  // on the dark door, so leave it unnumbered.
  const yellow=paint(0xebb524), shell=paint(0xe5a56d);
  panel(0,.156,0,0,2.974,yellow);
  panel(1.012,1.18,0,0,2.974,yellow);
  chamber(.156,1.012,.156,2.969,-.016,.273,slate,soot,ink);
  B(.164,.145,.155,1.005,.265,2.357,vinyl);
  for(const x of [.222,.611])for(const [z,t]of [[.249,.842],[1.16,1.774],[1.864,2.254]]){
    mould(x,x+.331,.096,.159,z,t,black);
    panel(x+.028,x+.303,.092,z+.032,t-.036,ink);
  }
  B(.381,.063,.945,.814,.153,1.012,tin);
  B(.912,.063,1.037,.975,.146,1.198,bronze);
  panel(.166,.992,.168,2.357,2.969,windowGlass);
  surround(.178,.987,2.372,2.937,.089,.193,ink,.031);
  display(1.18,3.746,2.969,.584,yellow,yellow,2,0,2.837,stucco);
  pass(3.746,5.297,.002,2.971,'578',blossom,ink);
  B(3.684,-.058,.137,3.819,.041,2.967,yellow);
  B(.001,-.147,2.944,5.297,.023,3.749,shell);
  for(let x=.076;x<5.281;x+=.107)panel(x,x+.009,-.151,2.953,3.734,redOak);
  letters('Vintage',3.878,-.213,3.384,2.18,.346,cream,1,.041);
  rhythmDisplay();
  const tile=paint(0xd7ddd0),azul=paint(0x275372);
  for(let i=0;i<13;i++)for(let j=0;j<2;j++){
    const x=1.273+.193*i,z=.231+.176*j;
    panel(x-.094,x+.094,-.042,z-.086,z+.086,tile);
    const a=(j*3+i)%4;
    if(a===0)roundel(x,-.048,z,.064,redOak,10);
    else {
      const l=v(x-.083,-.049,z),r=v(x+.083,-.049,z);
      quad(l,v(x,-.049,z-.081),r,v(x,-.049,z+.081),a===1?ochrePaper:azul);
      if(a===2)roundel(x,-.053,z,.037,cream,8);
    }
  }
  for(const x of [2.055,2.262]){
    pole(x,-.182,.144,.421,.026,zinc,7);
    rod(v(x,-.182,.397),v(x,-.009,.397),.031,tin,7);
  }
  B(2.486,-.441,.142,3.416,-.121,.373,redOak);
  B(2.509,-.41,.373,3.388,-.142,.391,soot);
  for(const z of [.212,.314,.387])B(2.477,-.452,z,3.42,-.112,z+.023,oak);
  // 576. The shared parcel ends at u=8.07. CHI's adjacent shop photo
  // shows a narrow left display before the dark entry. Keep the right
  // window for the actual till and merchandise shelving.
  display(5.297,6.597,2.766,.559,gunmetal,black,1,2.316,2.654,night);
  pass(6.597,8.114,0,2.765,'576',ink,iron);
  display(8.114,10.263,2.766,.764,gunmetal,black,1,2.316,2.654,night);
  // Local cutaway instead of a graphic on the front pane. The samples
  // are unbranded. Stand heights, contents and lighting are estimates.
  // The dark city silhouette runs along the original left-window
  // sill, below the samples rather than at head height.
  B(5.473,.367,.56,6.433,.552,.646,prussian);
  for(const [i,[d,w,h]] of [[.009,.078,.061],[.088,.113,.113],[.204,.046,.051],
    [.251,.08,.189],[.332,.143,.103],[.478,.057,.161],[.537,.103,.064],
    [.644,.048,.151],[.694,.118,.104],[.814,.112,.037]].entries()){
    const x=5.473+d;
    B(x,.364,.639,x+w,.544,.645+h,i%2?navy:slate);
    if(h>.1)panel(x+.012,x+w-.012,.359,.682,.691,celadon);
  }
  B(5.492,.552,.559,6.408,1.241,.832,prussian);
  B(5.478,.486,.826,6.425,1.247,.867,tin);
  for(const [x,y,h,m] of [[5.611,.743,1.146,navy],[5.948,.938,1.312,slate],[6.237,.686,1.072,navy]]){
    B(x-.123,y-.122,.864,x+.123,y+.121,h,m);
    B(x-.131,y-.129,h-.038,x+.131,y+.129,h+.019,celadon);
    pole(x,y,h+.017,h+.047,.087,zinc,9);
    pole(x,y,h+.047,h+.184,.055,milk,8);
    pole(x,y,h+.184,h+.227,.029,ink,7);
    panel(x-.036,x+.037,y-.056,h+.091,h+.138,m);
  }
  for(const x of [5.471,6.372])B(x,1.67,.559,x+.063,2.328,2.303,gunmetal);
  for(const [j,h] of [.809,1.267,1.837,2.244].entries()){
    B(5.472,1.688,h,6.406,2.274,h+.033,slate);
    B(5.518,1.754,h-.022,6.357,1.806,h,daylight);
    if(j===3)break;
    for(const [i,[x,w,z,m]] of [
      [[5.626,.227,.271,milk],[5.941,.326,.153,navy]],
      [[5.563,.141,.27,grape],[5.733,.128,.213,cream],[6.087,.197,.358,prussian]],
      [[5.766,.208,.239,navy],[6.02,.156,.267,celadon]]][j].entries()){
      const y=1.805+(j+i)%2*.117;
      B(x,y,h+.033,x+w,y+.178,h+.033+z,m);
      panel(x+.023,x+w-.02,y-.006,h+.081,h+.143,i%2?ink:golden);
    }
  }
  B(8.286,.912,.763,10.094,1.508,1.138,iron);
  flutes(8.294,8.691,.81,1.062,.911,5,oak,redOak);
  flutes(9.579,10.074,.81,1.062,.911,5,oak,redOak);
  for(const z of [.812,.946]){
    B(8.702,.874,z,9.563,.921,z+.122,slate);
    B(9.011,.844,z+.064,9.286,.89,z+.093,tin);
  }
  B(9.569,1.063,1.138,10.041,1.441,1.237,ink);
  B(9.737,1.201,1.237,9.86,1.323,1.461,slate);
  B(9.576,1.183,1.347,10.028,1.237,1.611,ink);
  panel(9.598,10.007,1.177,1.371,1.591,celadon);
  for(const x of [8.302,9.304,10.072])B(x-.022,1.881,.764,x+.023,2.291,2.162,gunmetal);
  for(const [k,z]of [.918,1.182,1.532,1.846,2.143].entries()){
    B(8.281,1.842,z,10.094,2.298,z+.037,tin);
    if(k===4)break;
    const h=z+.037;
    for(const [x,a,m]of [[8.352,.126,navy],[8.499,.163,milk],[8.692,.096,orange],[8.801,.207,slate],[9.033,.117,grape],[9.158,.103,cream]]){
      const u=k%2?17.615-x-a:x;
      B(u,1.942,h,u+a,2.106,h+.197+.026*(k%3),m);
      panel(u+.014,u+a-.014,1.936,h+.064,h+.108,k===2?golden:celadon);
    }
    if(k===1||k===2){
      // Vary the capped glass outlines and leave clearance under the
      // next shelf. Each shoulder fits inside the corresponding body.
      const n=k===1?4:5,step=.623/n;
      for(let j=0;j<n;j++){
        const x=9.389+step*(j+.5),t=h+.141+(j%3)*.022;
        const radius=step*(j%2?.388:.341),m=[inky,ink,celadon][(k+j)%3];
        pole(x,2.042,h,t,radius,m,7);
        rod(v(x,2.042,t-.004),v(x,2.042,t+.057),radius*.967,m,7,.021);
        pole(x,2.042,t+.056,t+.087,.026,milk,6);
        panel(x-radius*.77,x+radius*.7,2.04-radius,h+.047,t-.017,cream);
      }
    }
    else for(const x of [9.377,9.732]){
      B(x,1.951,h,x+.304,2.185,h+.147,k?navy:slate);
      panel(x+.031,x+.263,1.947,h+.048,h+.078,milk);
    }
  }
  B(5.297,-.172,2.745,10.263,.035,3.762,vinyl);
  letters('vape4change',7.788,-.244,3.251,4.38,.45,milk,1,.052);
  // 574. Recessed opaque panels under a narrow clerestory.
  const rose = paint(0xe381b3, 0.23);
  // Retain the dark privacy screen. Its construction is inferred, as
  // the business directory confirms the address but not the fixtures.
  // Glass, clerestory, tracks and overlapping vanes are separate.
  display(10.263,13.187,2.888,.404,vinyl,ink,2,2.167,2.511,slate);
  for(const x of [10.481,11.719,12.968]){
    B(x-.027,.271,.404,x+.026,.443,2.204,iron);
    B(x-.021,.384,2.192,x+.022,.433,2.838,tin);
  }
  for(const z of [.438,2.085]) B(10.457,.251,z,12.992,.447,z+.087,slate);
  for(let j=0;j<22;j++){
    const x=10.477+j*.111;
    const a=v(x,.278,.508),b=v(x+.142,.391,.508);
    const d=v(0,0,1.583);
    quad(a,b,b.add(d),a.add(d),ink);
    const e=v(0,.009,0),c=b.add(e),f=a.add(e);
    quad(c,f,f.add(d),c.add(d),vinyl);
    quad(b,c,c.add(d),b.add(d),iron);
    B(x-.006,.269,.496,x+.008,.282,2.107,iron);
  }
  B(10.483,1.378,.404,12.896,1.932,1.188,redOak);
  B(10.457,1.345,1.182,12.922,1.973,1.249,iron);
  B(12.051,1.514,1.249,12.139,1.623,1.449,zinc);
  B(11.919,1.523,1.433,12.31,1.588,1.708,vinyl);
  for(const u of [10.68,11.738])B(u,2.457,1.334,u+.887,2.509,2.347,ink);
  pass(13.187, w, 0, 2.888, '574', vinyl, rose);
  B(10.263, -0.181, 2.866, w, 0.042, 3.766, ink);
  B(10.335, -0.186, 2.914, w - 0.066, -0.181, 2.947, rose);
  B(10.335, -0.186, 3.681, w - 0.066, -0.181, 3.713, rose);
  letters('PINK HOUSE', 13.115, -0.244, 3.339, 4.493, 0.379, rose, 1, 0.057);
  for (const [a, b, m, fit, n] of [
    [0, 2.31, clay, 'warm', 1],
    [2.31, 5.297, clay, 'box', 1],
    [5.297, 10.263, russet, 'shade', 3],
    [10.263, 12.444, warm, 'office', 1],
    [12.444, w, warm, 'shade', 2],
  ]) {
    light(a, b, 3.751, h, 4.264, 6.761, m, trim, fit, a < 5.297 ? 0.19 : 0, n, n === 3 ? 0.124 : 0.187);
  }
  scupper(5.229, -0.215, h, tin);
  coping(0, w, h, marble, clay);
}

// Toronto Life, 2016–17: long bar, green stools, pendant lights,
// clay cups and hanging plants. The allocation behind each closed
// pane, bottle profiles and serving equipment are interpretive.
function mezcalRoom(l,r,bay){
  const x=(l+r)*.5;
  function copita(x,y,z,m){
    rod(v(x,y,z),v(x,y,z+.095),.039,m,9,.074);
    pole(x,y,z+.093,z+.097,.063,rustWall,9);
    pole(x,y,z+.097,z+.098,.047,bronze,9);
  }
  function flask(x,y,z,h,r,m,c){
    const k=z+h*.614,b=z+h*.774,t=z+h*.947;
    pole(x,y,z,k,r,m,8);
    rod(v(x,y,k),v(x,y,b),r,m,8,r*.419);
    pole(x,y,b,t,r*.419,m,8);
    pole(x,y,t,z+h,r*.51,c,8);
    panel(x-r*.62,x+r*.59,y-r-.002,z+h*.138,z+h*.466,c);
  }
  if(bay===0||bay===3){
    const left=bay===0;
    for(let i=0;i<(left?3:2);i++){
      const h=left?1.258+i*.524:1.385+i*.606;
      const a=l+.189,b=r-.193;
      B(a,2.495,h,b,3.025,h+.053,redOak);
      B(a+.043,2.848,h-.185,a+.113,2.991,h,slate);
      B(b-.113,2.848,h-.185,b-.043,2.991,h,slate);
      const count=left?[4,6,3][i]:[8,5][i];
      for(let j=0;j<count;j++){
        const q=3.612*j+i*1.89,k=(j+i+bay)%5;
        flask(a+.123+(b-a-.251)*j/(count-1),2.634+.041*Math.sin(q),h+.053,
          .231+.167*(1+Math.sin(q+.313))*.5,.051+.029*Math.abs(Math.sin(q)),
          [prussian,green,bronze,soot,celadon][k],[cream,lemon,milk,oak,brass][(j*3+i)%5]);
      }
    }
    if(left){
      for(let i=0;i<3;i++)copita(l+.41+i*.181,.371,1.207,i%2?milk:oak);
    }else{
      B(l+.34,.802,1.074,r-.561,1.478,1.442,redOak);
      B(l+.266,.731,1.438,r-.49,1.59,1.512,oak);
      for(let i=0;i<4;i++)copita(l+.65+i*.207,1.061,1.512,i===2?milk:clay);
      flask(r-.876,1.311,1.512,.446,.086,sea,cream);
    }
  }else{
    const depth=bay===4?1.627:1.091;
    B(l+.215,depth,1.074,r-.226,depth+.484,1.515,bay===2?redOak:ink);
    B(l+.156,depth-.111,1.515,r-.165,depth+.589,1.584,oak);
    if(bay===1){
      // Green stool and a brass tap column at the west end.
      stool(x+.371,1.989,1.074,celadon);
      pole(x-.287,depth+.277,1.584,2.092,.044,brass,8);
      for(const h of [1.873,2.071]){
        rod(v(x-.287,depth+.277,h),v(x-.287,depth-.019,h),.032,tin,6);
        pole(x-.287,depth-.019,h-.064,h+.026,.028,bronze,6);
      }
      copita(x+.067,depth+.02,1.584,clay);
    }else if(bay===2){
      B(l+.184,2.81,1.719,r-.183,2.916,2.53,redOak);
      panel(l+.222,r-.222,2.795,1.773,2.481,velvet);
      roundel(x,2.778,2.134,.226,bronze,12);
      for(let j=0;j<3;j++)flask(x-.338+j*.183,depth+.368,1.584,.254+j*.062,.062,[green,brass,sea][j],cream);
      copita(x+.264,depth+.127,1.584,clay);
    }else{
      for(const u of [l+.544,x+.127,r-.492])stool(u,depth-.563,1.074,celadon);
      for(const u of [x-.256,x+.084])copita(u,depth+.076,1.584,oak);
      for(let i=0;i<3;i++)flask(l+.367+i*.164,depth+.384,1.584,.446-.072*i,.057,[cream,green,bronze][i],milk);
      const c=r-.567;
      for(const u of [c-.155,c+.155])rod(v(c,.762,3.161),v(u,.762,2.259),.009,oak,4);
      rod(v(c,.762,2.071),v(c,.762,2.293),.119,clay,8,.191);
      for(let i=0;i<11;i++){
        const a=i*2.41,m=Math.cos(a),n=Math.sin(a),d=v(n*.054,-m*.054,.016);
        const p=v(c,.762,2.293),q=p.add(v(m*.218,n*.217,.149));
        quad(p,q.add(d),p.add(v(m*.318,n*.318,-.154+.137*Math.sin(i*.847))),q.sub(d),i%2?green:sage);
      }
    }
  }
}

// The two plants at the arch stand well outside the 209 mm door reveal.
// A projected point at each rigid leaf tip is needed even when a grazing
// approach misses the pot. Trace the actual creases instead of blocking
// a rectangle around the foliage. The 16 mm chord has <0.14 mm sagitta
// at the player's 240 mm radius. Body thickness is applied by the solver.
function archPlants(visit){
  const {u}=rowDoors['2A'];
  for (const x of [u-1.067,u+.948])for (let j=0;j<10;j++){
    const c=2.4*j,p=v(x,-.384,.599);
    const m=v(x+.186*Math.cos(c),-.384+.191*Math.sin(c),1.144+j*.024);
    const b=v(m.x+.116*Math.cos(c),m.y+.126*Math.sin(c),m.z+.251);
    visit(p,m.add(v(.044,-.056,.014)),b,m.add(v(-.044,.056,-.014)));
  }
}
export function archBarriers(){
  archPlants((p,a,b,c)=>archLeaf(a,b,c));
}
function archLeaf(a,b,c){
  const {ax,ay,u,s,c:dx}=rowDoors['2A'];
  for(const p of [a,c]){
    const n=Math.ceil(Math.hypot(p.x-b.x,p.y-b.y)/.016);
    for(let i=p===a?0:1;i<=n;i++){
      const q=b.x+(p.x-b.x)*i/n-u,t=b.y+(p.y-b.y)*i/n;
      const x=ax+dx*q-s*t,y=ay+s*q+dx*t;
      block(x,y,x,y);
    }
  }
}

function mezcal(w, h, k) {
  // Toronto Life and NOW show the long striped fascia wrapping the
  // wall, a wood arch, multilight windows, picnic tables and umbrellas.
  // Toronto Life's 2016 patio photo shows the principal timber arch
  // and a separate dark doorway farther north. Keep the public entrance
  // on the access break in the 2025 orthophoto, rather than translating
  // the whole frontage to the point registered inside the north room.
  const south = k === 3, u=rowDoors['2A'].u;
  const a=south?u+1.083:3.207;
  if (south) {
    pass(u-1.272, a, 0, 3.168, '2A', melonRed, oak, 2.76);
    curved(u-.763, u+.763, 2.234, .572, -.121, -.012, .144, oak, redOak, 15);
    B(u-1.223,-.178,2.986,u+1.062,.096,3.299,oak);
    // The three inscriptions are visible above the arch in Toronto Life, June 2016.
    letters('EL REY  EL REY  EL REY',u-.089,-.206,3.152,2.156,.128,milk);
    for (const x of [u-1.067,u+.948])
      rod(v(x, -0.384, 0.166), v(x, -0.384, 0.671), 0.143, slate, 7, 0.221);
    archPlants((p,a,b,cusp)=>{
      quad(p,a,b,cusp,sage);
      quad(cusp,b,a,p,kiwi);
    });
  } else {
    // Project OAR 14209316 onto the northern wall. The 3.943 m inset
    // of the point does not specify the depth of the entrance itself.
    // The door and shutter are real, the recess depth is an estimate.
    const {u:x,w:width,d}=mezcalNorth,l=x-width/2,r=x+width/2;
    panel(0,l,0,0,3.168,melonRed);
    panel(r,a,0,0,3.168,melonRed);
    panel(l,r,0,2.723,3.168,melonRed);
    chamber(l,r,.153,2.723,-.009,.439,slate,vinyl,redOak);
    mould(l+.057,r-.063,d,.372,.158,2.669,ink);
    B(r-.257,.221,1.044,r-.191,.317,1.263,zinc);
    rod(v(r-.221,.218,1.115),v(r-.42,.218,1.115),.019,tin,6);
    mould(l-.048,r+.042,-.082,.073,2.701,2.833,redOak);
    pole(x,-.251,2.919,3.089,.037,slate,6);
    rod(v(x,-.251,3.038),v(x,.033,3.038),.032,slate,6);
    rod(v(x,-.251,2.818),v(x,-.251,2.948),.161,checker,9,.045);
    pole(x,-.251,2.809,2.822,.147,daylight,9);
    for(let j=0;j<11;j++){
      const h=1.101+j*.151;
      B(.116,-.048,h,1.374,.051,h+.128,oak);
    }
  }
  const bays=south?[[0,1.893],[1.893,u-1.272],[a,8.161],[8.161,w]]:[[a,w]];
  for (const [i,[l,r]]of bays.entries()) {
    display(l, r, 3.163, 1.074, oak, melonRed, 2, 2.583, 3.047, rustWall);
    B(l + 0.086, 0.171, 1.139, r - 0.098, 0.497, 1.207, oak);
    mezcalRoom(l,r,south?i:4);
    pole((l + r) / 2, 0.877, 2.668, 3.15, 0.013, black, 5);
    rod(v((l + r) / 2, 0.877, 2.502), v((l + r) / 2, 0.877, 2.716), 0.131, tangerine, 7, 0.061);
    roundel((l + r) / 2, 0.806, 2.485, 0.078, daylight, 9);
    if (i === 1)
      for (let j = 0; j < 5; j++) B(l + 0.178, 0.191, 2.279 + j * 0.057, r - 0.162, 0.226, 2.301 + j * 0.057, oak);
  }
  B(0, -0.027, 3.142, w, 0.223, 3.972, clay);
  const stripes = [melon, tangerine, burgundy, melonRed, ochrePaper, melonRed, grape];
  const count = Math.ceil(w / 0.137);
  for (let i = 0; i < count; i++)
    mould((w * i) / count, (w * (i + 1)) / count, -0.094, 0.066, 3.345, 3.964, stripes[i % 7]);
  for (const z of [3.298, 3.961]) B(0, -0.128, z, w, 0.072, z + 0.055, redOak);
  if (k === 3) {
    light(0, 4.866, 3.982, h, 4.784, 6.226, warm, ink, 'office', 0, 3, 0.108);
    panel(4.866, 7.069, 0, 3.982, h, warm);
    light(7.069, w, 3.982, h, 4.691, 6.347, warm, ink, 'shade', 0, 2, 0.123);
  } else {
    light(0, 3.761, 3.982, h, 4.648, 6.36, warm, iron, 'box', 0, 2, 0.143);
    panel(3.761, w, 0, 3.982, h, warm);
    scupper(w - 0.113, -0.148, h, tin);
  }
  // Keep a through aisle next to the wall and at the arch.
  if(south)patio(.097,u-1.351,2);
  patio(a+.103,w,south?2:1);
}
function patio(start,w,sets){
  // Outside these three enclosures the two door approaches are straight.

  B(start, -3.49, 0.103, w - 0.118, -0.064, 0.193, redOak);
  for (let j = 1; j < 19; j++) roofPanel(start, w - 0.118, -3.501 + j * 0.18, -3.491 + j * 0.18, 0.196, oak);
  rail(start, w - 0.103, -3.384, 0.181, 0.879, redOak, 0.148);
  for (const q of [start + 0.057, w - 0.166]) {
    B(q - 0.048, -3.474, 0.163, q + 0.047, -3.308, 1.175, oak);
    B(q - 0.061, -3.477, 1.153, q + 0.058, -3.294, 1.199, oak);
    B(q - 0.021, -3.364, 0.978, q + 0.026, -0.118, 1.047, oak);
    for (let y = -3.27; y < -0.15; y += 0.147) B(q - 0.019, y, 0.183, q + 0.021, y + 0.026, 0.979, redOak);
  }
  const c=Math.min(1,(w-start-.193)/sets/2.614);
  for (let i = 0; i < sets; i++) {
    const x = start + 0.035 + ((w - start - 0.176) * (i + 0.5)) / sets;
    for (const y of [-2.941, -2.214, -1.425]) {
      const z = y === -2.214 ? 0.958 : 0.617;
      for (const d of [-0.713*c, 0.713*c]) B(x + d - 0.036, y - 0.057, 0.161, x + d + 0.036, y + 0.047, z, ink);
      const dd = y === -2.214 ? 0.37 : 0.172;
      B(x - 0.939*c, y - dd, z - 0.069, x + 0.938*c, y + dd, z, oak);
      for (let x0 = x - 0.893*c; x0 < x + 0.891*c; x0 += 0.187)
        roofPanel(x0, x0 + 0.011, y - dd, y + dd, z + 0.002, redOak);
    }
    pole(x, -2.222, 0.173, 2.79, 0.032, iron, 7);
    const p = (j) => v(x + 1.287*c * Math.cos((j * Math.PI) / 4), -2.222 + 1.058 * Math.sin((j * Math.PI) / 4), 2.339);
    const hi = v(x, -2.222, 2.792);
    for (let j = 0; j < 8; j++) {
      const f = p(j),
        q = p(j + 1);
      quad(f, q, hi, hi, checker);
      quad(hi, q, f, f, green);
      quad(f.sub(v(0, 0, 0.141)), q.sub(v(0, 0, 0.141)), q, f, green);
      rod(f, hi, 0.012, iron, 4);
    }
  }
}
const rustWall = paint(0x794430, 0.0215);
function returnWall(w, h) {
  // Separate access and the long ventilated side of the corner block.
  panel(0, 3.124, 0, 0, h, warm);
  for (let i = 0; i < 3; i++) {
    const a = 3.124 + ((w - 3.124) * i) / 3,
      b = 3.124 + ((w - 3.124) * (i + 1)) / 3;
    light(a, b, 3.342, h, 4.781, 6.308, warm, iron, i === 1 ? 'box' : 'shade', 0, 2, 0.168);
    if (i === 1) {
      display(a, b, 2.773, 0.776, iron, melonRed, 3, 2.276, 1.747, clay);
      bottles(a + 0.298, b - 0.289, 0.838, 0.794, 8, [green, velvet, bronze]);
      panel(a, b, 0, 2.773, 3.342, clay);
    } else panel(a, b, 0, 0, 3.342, clay);
  }
  for (const z of [3.238, 3.374, h - 0.186]) B(0.021, -0.106, z, w, 0.027, z + 0.094, cast);
  B(1.279, -0.204, 1.066, 2.269, 0.049, 2.009, checker);
  roundel(1.77, -0.229, 1.719, 0.251, cream, 20);
  letters('SUPER SERVE', 1.77, -0.241, 1.291, 0.87, 0.111, milk);
  for (let j = 0; j < 10; j++) B(3.759, -0.105, 1.215 + j * 0.084, 5.584, -0.057, 1.268 + j * 0.084, iron);
  scupper(3.123, -0.154, h, slate);
}
export function eastShops(id, k, w, h) {
  if (id === 140157) {
    if (k === 1) return creamery(w, h);
    if (k === 2) return returnWall(w, h);
    if (k === 3 || k === 4) return mezcal(w, h, k);
  }
  if (id === 140165 && k === 1) return optical(w, h);
  if (id === 140142) {
    if (k === 1) return beauty(w, h);
    if (k === 3) return rhythm(w, h);
  }
  return false;
}
