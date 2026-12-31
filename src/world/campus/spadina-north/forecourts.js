// Individual entrances and driveways, based on the 2025 Toronto orthophoto.
// Every doorway is surveyed against the current, interpolated sidewalk width.
import {
  B, M, Y, moss, white, inscription,
  v,
  Z,
  panel,
  rod,
  plate,
  quad,
  place,
  stone,
  concrete,
  ash,
  iron,
  gravel,
  zinc,
  bronze,
  lamp,
  cream,
  soil,
} from './parts.js';
import { connection } from './walks.js';
import { border, species, slabWalk, bowl, shrub } from './gardens-detail.js';
import { block } from '../../../engine/geometry/context.js';
const { Hydrangea, Box, Lily, Hosta, Spirea, Yew, Striped, Sedge, Violet } = species;
function strip(x, a, b, plant, gap, scale) {
  B(x - 0.476, a, 0.13, x + 0.476, b, 0.193, soil);
  for (const dx of [-0.484, 0.484]) B(x + dx - 0.045, a, 0.138, x + dx + 0.045, b, 0.243, stone);
  for (const y of [a, b]) B(x - 0.477, y - 0.042, 0.135, x + 0.477, y + 0.042, 0.233, stone);
  border([x, a + 0.147], [x, b - 0.161], plant, gap, scale, scale, 0.196);
}
function fixture(x, y) {
  B(x - 0.072, y - 0.072, 0.104, x + 0.072, y + 0.072, 0.876, iron);
  B(x - 0.082, y - 0.082, 0.754, x + 0.082, y + 0.082, 0.844, lamp);
  B(x - 0.095, y - 0.095, 0.836, x + 0.095, y + 0.095, 0.892, bronze);
  block(x - 0.099, y - 0.099, x + 0.099, y + 0.099);
}
function bikeHoops(x, y, n) {
  for (let j = 0; j < n; j++) {
    const b = y + 0.873 * j;
    for (const s of [-1, 1]) rod(v(x + 0.312 * s, b, 0.169), v(x + 0.312 * s, b, 0.803), 0.031, zinc, 6);
    for (let k = 0; k < 5; k++) {
      const p = (i) => v(x + 0.312 * Math.cos((i * Math.PI) / 5), b, 0.803 + 0.154 * Math.sin((i * Math.PI) / 5));
      rod(p(k), p(k + 1), 0.031, zinc, 6);
    }
  }
  block(x - 0.337, y - 0.059, x + 0.337, y + 0.873 * (n - 1) + 0.059);
}
function dropoff() {
  // Drives flank a planted island. The edge curbs stop short of the two
  // crossings to keep the pavement continuous at the entrance.
  const drive = [
    [134.17, 1184.26],
    [142.47, 1184.19],
    [148.45, 1188.91],
    [148.46, 1202.27],
    [144.43, 1204.24],
    [134.23, 1204.22],
  ];
  plate(drive, 0.168, ash);
  B(141.43, 1189.43, 0.156, 145.09, 1201.91, 0.186, concrete);
  const p = [
    [134.28, 1189.15],
    [137.15, 1190.41],
    [138.89, 1192.12],
    [139.35, 1195.47],
    [138.16, 1198.19],
    [134.33, 1199.52],
  ];
  plate(p, 0.275, soil);
  for (let j = 1; j < p.length; j++) {
    const a = v(...p[j - 1], 0.136),
      b = v(...p[j], 0.136),
      h = Z.scale(0.176);
    quad(a, b, b.add(h), a.add(h), concrete);
  }
  border([135.48, 1190.8], [135.46, 1198.51], Box, 0.987, 1.21, 1.23, 0.273);
  border([136.86, 1191.71], [136.86, 1197.81], Hydrangea, 0.977, 1.02, 1.09, 0.277);
  for (const y of [1193.63, 1195.4, 1196.52]) shrub(137.92, y, Striped, 1.45, 1.71, 0.277);
  for (const y of [1191.24, 1199.62]) fixture(142.88, y);
}
export function forecourt(id, p, edge) {
  const a = v(...p[edge]),
    b = v(...p[(edge + 1) % p.length]),
    u = b.sub(a).unit(),
    k = Z.cross(u),
    w = b.sub(a).len();
  const schedule = {
    359917: [0.5, 4.58],
    357485: [0.5, 4.17],
    359912: [0.5, 4.85],
    360456: [0.5, 3.87],
    360449: [0.5, 4.62],
    360491: [0.5, 4.27],
    360162: [0.68, 3.74],
    357483: [0.5, 4.52],
    359979: [0.5, 4.11],
    357484: [0.5, 3.84],
    360460: [0.5, 3.47],
    356907: [0.5, 4.51],
    359974: [0.5, 6.71],
  };
  const [center, width] = schedule[id];
  place(a, u, () => {
    connection(id, a, k, w * center, width, id === 360162 ? 1.834 : -0.183, 0.186);
    if (id === 360162) return;
    const x = w * center;
    B(x - width * 0.47, -1.33, 0.145, x + width * 0.47, 0.21, 0.194, stone);
    for (const offset of [-1, 1]) {
      const p = x + offset * (width * 0.46);
      B(p - 0.044, -0.105, 0.188, p + 0.044, 0.016, 2.767, bronze);
      B(p - 0.084, -0.121, 1.056, p + 0.084, -0.078, 1.438, iron);
      for (let j = 0; j < 3; j++)
        panel(p - 0.06, p + 0.06, -0.124, 1.118 + j * 0.065, 1.163 + j * 0.065, j === 0 ? lamp : cream);
    }
    for (const c of [1, 2, 3])
      B(x - width * 0.452, -0.415 * c, 0.19, x + width * 0.452, -0.415 * c + 0.019, 0.198, ash);
  });
  switch (id) {
    case 359917:
      strip(103.59, 772.28, 778.1, Yew, 1.234, 0.889);
      strip(102.79, 783.89, 789.05, Hydrangea, 1.073, 1.186);
      slabWalk(101.99, 776.03, 105.02, 778.83, 'y', 0.171);
      bikeHoops(104.24, 776.51, 3);
      for (const y of [778.22, 783.52]) fixture(108.34, y);
      B(75.01, 791.28, 0.093, 111.31, 795.11, 0.154, gravel);
      break;
    case 357485:
      strip(100.18, 844.02, 851.13, Box, 1.39, 1.472);
      strip(100.14, 857.69, 864.19, Spirea, 1.14, 1.12);
      for (const y of [851.94, 857.17]) bowl(105.72, y, 0.164, 0.533, 0.468, Hydrangea);
      break;
    case 359912:
      // Theatre forecourt at Lowther, including the poster display.
      slabWalk(67.9, 886.15, 83.16, 891.515, 'x', 0.175, 2.167);
      bikeHoops(82.01, 887.04, 4);
      break;
    case 360456:
      // The Vincennes has a broad, offset drive beyond Walmer Circle.
      plate(
        [
          [8.76, 929.67],
          [15.79, 923.57],
          [28.12, 915.21],
          [33.92, 915.33],
          [33.83, 921.78],
          [26.02, 922.11],
          [12.34, 931.31],
        ],
        0.168,
        gravel,
      );
      strip(29.32, 933.52, 949.96, Hydrangea, 1.71, 1.56);
      strip(30.61, 933.54, 943.95, Box, 1.43, 1.37);
      slabWalk(27.23, 926.56, 34.25, 932.08, 'x', 0.174);
      break;
    case 360449:
      strip(110.77, 927.5, 939, Spirea, 1.44, 1.063);
      strip(110.82, 952.95, 963.28, Hosta, 0.92, 0.853);
      break;
    case 360491:
      strip(136.02, 943.64, 947.85, Hydrangea, 1.01, 1.12);
      strip(136.07, 955.54, 959.85, Yew, 1.1, 1.13);
      break;
    case 360162:
      strip(102.26, 989.52, 992.28, Sedge, 0.618, 0.667);
      strip(102.27, 997.24, 999.11, Striped, 0.721, 1.107);
      slabWalk(87.02, 999.39, 112.45, 1004.32, 'x', 0.17);
      bikeHoops(103.73, 1000.22, 4);
      break;
    case 357483:
      signPost(111.351,1030.897,false);
      strip(109.309,1029.041,1032.177,Hydrangea,.691,.816);
      border([111.367,1031.784],[111.369,1034.484],Box,.723,.804,.796,.15);
      strip(110.21,1028.93,1030.63,Yew,.86,1.065);
      strip(110.12,1030.8,1033.11,Spirea,1.11,.837);
      strip(110.33,1033.31,1035.24,Hosta,.832,.727);
      break;
    case 359979:
      slabWalk(90.05, 1059.92, 112.61, 1062.76, 'x', 0.185);
      strip(108.97, 1063.38, 1078.23, Hydrangea, 1.31, 1.34);
      strip(109.04, 1086.92, 1101.73, Box, 1.498, 1.54);
      flowerStand(109.537,1080.717,-1);
      flowerStand(109.528,1084.943,1);
      signPost(111.011,1087.234,true);
      strip(110.712,1088.209,1091.788,Spirea,.711,.908);
      break;
    case 357484:
      strip(108.83, 1107.63, 1115.79, Yew, 1.25, 1.25);
      strip(110.15, 1108.01, 1115.68, Hosta, 0.982, 1.13);
      break;
    case 360460:
      for (const [a, b] of [
        [1141.11, 1152.32],
        [1154.47, 1174.21],
        [1182.02, 1198.92],
        [1200.72, 1211.34],
      ])
        strip(110.79, a, b, Box, 1.397, 1.182);
      for (const y of [1175.82, 1181.16]) fixture(112.34, y);
      break;
    case 356907:
      dropoff();
      strip(137.33, 1216.17, 1220.12, Sedge, 0.624, 0.967);
      break;
    case 359974:
      strip(109.12, 1226.3, 1230.32, Spirea, 1.08, 1.192);
      strip(109.17, 1238.58, 1242.76, Yew, 1.13, 1.073);
      B(70.44, 1249.67, 0.112, 114.14, 1254.61, 0.171, gravel);
      B(68.81, 1221.01, 0.092, 82.21, 1225.24, 0.159, ash);
      break;
  }
}

// Separate front gardens at 66 and 70. The planter axes and post heights
// are estimates relative to the measured entrance and walk. The bronze
// address is independent of the black-and-white sign at the verge.
function signPost(x,y,label){
  const w=label?.716:.573;
  B(x-.112,y-w,.103,x+.107,y+w,.247,stone);
  for(const side of [-1,1]){
    const q=y+side*(w-.091);
    B(x-.037,q-.041,.226,x+.037,q+.041,1.862,iron);
  }
  B(x-.109,y-w,.48,x+.108,y+w,1.808,iron);
  if(label){
    B(x+.103,y-w+.066,1.032,x+.121,y+w-.066,1.742,white);
    place(v(x+.133,y-w,0),Y,()=>inscription('70',.187,0,1.117,1.043,.522,iron));
    B(x+.103,y-w+.071,.599,x+.131,y+w-.071,.637,white);
  }else{
    B(x+.108,y-w+.062,1.172,x+.124,y+w-.062,1.321,cream);
    for(const z of [.703,.872])B(x+.103,y-w+.081,z,x+.118,y+w-.226,z+.039,stone);
  }
  block(x-.112,y-w,x+.129,y+w);
}
function flowerStand(x,y,side){
  const rose=new M(0xe89aa3,.21),gold=new M(0xf0c347,.21);
  B(x-.381,y-.369,.135,x+.36,y+.381,.302,concrete);
  B(x-.338,y-.33,.291,x+.319,y+.326,1.269,stone);
  for(const z of [.432,.747,1.032])B(x+.319,y-.323,z,x+.323,y+.325,z+.014,ash);
  B(x-.384,y-.376,1.254,x+.362,y+.374,1.347,concrete);
  rod(v(x,y,1.344),v(x,y,1.548),.189,iron,12,.48);
  rod(v(x,y,1.541),v(x,y,1.603),.492,iron,12,.469);
  rod(v(x,y,1.601),v(x,y,1.628),.432,soil,12);
  shrub(x,y,species.Striped,.681,.536,1.61,side*.417);
  for(let j=0;j<14;j++){
    const a=side+j*2.401,d=.084+.024*j,h=1.931-.012*j+.048*(j%3);
    const p=v(x+d*Math.cos(a),y+d*Math.sin(a),h);
    rod(v(x+.65*d*Math.cos(a),y+.65*d*Math.sin(a),1.612),p,.014,moss,4);
    rod(p,p.add(Z.scale(.077)),.044,j%3===0?gold:rose,5,.081);
  }
  block(x-.394,y-.391,x+.385,y+.389);
}
