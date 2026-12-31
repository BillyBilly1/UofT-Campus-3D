import { grosvenor } from './grosvenor.js';
import {
  M,
  group,
  v,
  B,
  pole,
  rod,
  plate,
  quad,
  segment,
  ash,
  shadow,
  pair,
  metal,
  lamp,
  emitter,
  letters,
  place,
} from './common.js';

import { Dice, hedge } from '../design.js';
import { surreyCut as opening } from '../../../../simulation/campus/quad-park.js';
import { surreyWalk } from '../quad/park/surrey-walk.js';
import { waste, bikeRing } from '../../streets/equipment.js';
import { lamp as lantern } from '../legislature/porch.js';

// Survey lines 21674620 and 1119086047. The north section ties into the
// existing Wellesley intersection. Offsets run to the right going north.
const road = [
  [976.55, -295.5],
  [995.91, -281.44],
  [1005.88, -273.25],
  [1013.61, -266.17],
  [1020.13, -259.46],
  [1026.45, -252.19],
  [1033.09, -243.78],
  [1039.28, -235.05],
  [1040.85, -232.53],
  [1043.24, -228.73],
  [1046.9, -222.09],
  [1053.02, -206.13],
  [1054.95, -188.87],
  [1054.86, -176.81],
  [1054.48, -153.94],
  [1053.5, -94.86],
  [1053.07, -68.84],
];
const asphalt = new M(0x656466, 0.0222),
  grass = new M(0x64763e, 0.0217),
  stripe = new M(0xcfcfc5, 0.0214);
const sand = new M(0xbab4a9, 0.0214),
  curb = new M(0x99948e, 0.0214),
  joint = new M(0x716f69, 0.0214);
function ribbon(points) {
  const line = points.map(([x, y]) => v(x, y));
  const offsets = line.map((p, i) => {
    const u = i ? p.sub(line[i - 1]).unit() : line[1].sub(p).unit(),
      w = i + 1 < line.length ? line[i + 1].sub(p).unit() : u;
    return v(u.y + w.y, -u.x - w.x).scale(1 / (1 + u.x * w.x + u.y * w.y));
  });
  for (let i = 1; i < line.length; i++) {
    const a = line[i - 1],
      b = line[i],
      axis = b.sub(a),
      length = axis.len();
    const p = (s, t, z) =>
      a
        .add(axis.scale(t))
        .add(offsets[i - 1].scale((1 - t) * s))
        .add(offsets[i].scale(t * s))
        .add(v(0, 0, z));
    const strip = (l, r, z, m, u = 0, t = 1) => quad(p(l, u, z), p(r, u, z), p(r, t, z), p(l, t, z), m);
    strip(-6.44, 6.44, 0.135, asphalt);
    for (const s of pair) {
      const range = (l, r, z, m, u = 0, t = 1) => strip(s > 0 ? l : -r, s > 0 ? r : -l, z, m, u, t);
      // Right-hand normals at the Grosvenor throat belong to the two
      // measured returns, including the sidewalk, the lip and the gutter.
      if(s>0 && (a.y===-222.09||a.y===-206.13)){
        range(6.01,6.102,.141,stripe,0,.28);
        range(6.01,6.102,.141,stripe,.45,.66);
        range(6.01,6.102,.141,stripe,.81,1);
        continue;
      }
      range(6.44, 6.68, 0.207, curb);
      const lo = s * 6.44;
      quad(
        p(lo, s > 0 ? 1 : 0, 0.113),
        p(lo, s > 0 ? 0 : 1, 0.113),
        p(lo, s > 0 ? 0 : 1, 0.207),
        p(lo, s > 0 ? 1 : 0, 0.207),
        curb,
      );
      range(6.68, 9.9, 0.172, joint);
      range(6.01, 6.102, 0.141, stripe);
      const count = Math.max(1, Math.round(length / 1.78));
      for (let k = 0; k < count; k++) {
        const u = (k + 0.006) / count,
          t = (k + 0.994) / count;
        range(6.68, 8.15, 0.181, sand, u, t);
        range(8.16, 9.9, 0.181, sand, u, t);
        if (k % 4 < 2) range(2.08, 2.188, 0.141, stripe, k / count, (k + 1) / count);
      }
    }
  }
}
function pavers(a, b, c, d, z, step = 1.82) {
  const p = segment([a, b], [c, d]);
  const count = Math.ceil(p.width / step);
  p.ledge(0, p.width, 0.05, z - 0.007, -1.55, 1.55, joint);
  for (let i = 0; i < count; i++) {
    const l = (p.width * i) / count + 0.008,
      r = (p.width * (i + 1)) / count - 0.008;
    for (let k = 0; k < 2; k++) p.ledge(l, r, z - 0.009, z, -1.55 + k * 1.55, 0.0 + k * 1.55 - 0.009, sand);
  }
}
function lightPost(x, y, sign) {
  const m = new M(0x777a78, 0.31);
  pole(x, y, 0.076, 0.36, 0.183, ash);
  pole(x, y, 0.33, 7.47, 0.086, m, 8);
  const end = v(x + 2.38 * sign, y, 7.69);
  rod(v(x, y, 7.19), end, 0.058, m, 6);
  rod(v(x, y, 6.46), v(x + sign * 1.52, y, 7.5), 0.031, m, 6);
  B(end.x - 0.4, y - 0.182, 7.53, end.x + 0.4, y + 0.182, 7.69, m);
  B(end.x - 0.31, y - 0.135, 7.51, end.x + 0.31, y + 0.135, 7.54, lamp);
  emitter(end, 11.32, 295, 0xffe5bf);
}
function granite(x, y, w, d) {
  const r = new Dice(Math.round(x * 37 + y));
  B(x, y, 0.07, x + w, y + d, 0.172, joint);
  for (let j = 0; j < 3; j++)
    for (let k = 0; k < Math.floor(w / 0.27); k++) {
      const l = x + k * 0.27;
      B(
        l + 0.005,
        y + (j * d) / 3,
        0.169,
        l + 0.265,
        y + ((j + 1) * d) / 3 - 0.008,
        0.189,
        new M(r.pick([0x978e82, 0xb2a598, 0xc5b8ac, 0x998982]), 0.0214),
      );
    }
}
function streetSign(x, y, name) {
  pole(x, y, 0.092, 3.45, 0.059, metal, 9);
  for (const sign of pair) {
    const f = segment([x - sign * 1.04, y + sign * 0.067], [x + sign * 1.04, y + sign * 0.067]);
    f.ledge(0, 2.08, 2.61, 3.06, -0.064, 0.052, new M(0x1d3744, 0.26));
    letters(f, name, 1.04, 2.728, 1.82, 0.213, 0.061, stripe);
  }
}
function crossing(x, y, dx) {
  for (let j = -6; j <= 6; j++) {
    if (dx) B(x + j * 0.97 - 0.27, y - 1.8, 0.138, x + j * 0.97 + 0.27, y + 1.8, 0.153, stripe);
    else B(x - 1.71, y + j * 0.87 - 0.24, 0.147, x + 1.71, y + j * 0.87 + 0.24, 0.157, stripe);
  }
}
// City of Toronto Parking Lots 12496 and 12497, clipped to the Frost
// service wing, the diagonal verge and the Surrey and SRIC retaining faces.
// The service drive does not extend through the outdoor play yard in the
// 2025 Toronto orthophoto. Inner surfacing and sill heights are inferred.
function rearCourt() {
  const frostAsphalt=new M(0x605e58,.0222),surreyAsphalt=new M(0x5e5b5b,.0222);
  const curb=new M(0xa19e90,.0214),terrace=new M(0x796b5c,.0216),concrete=new M(0x938e83,.0214);
  plate([
    [1057.37928,-307.44233],[1057.74,-307.12],[1061.39,-310.57],[1072.800691,-298.10479],
    [1076.1,-301.287],[1081.01,-302.052],[1085.274,-294.566848],[1085.274,-301.423341],
    [1084.51993,-302.51903],[1078.71309,-309.9622],[1073.95672,-315.45178],[1065.03391,-324.39132],
    [1060.89545,-328.00839],[1051.01812,-317.24885],[1057.13522,-311.63321],[1055.370082,-309.478317],
  ],.149,frostAsphalt);
  plate([
    [1072.232344,-297.556615],[1069.336094,-295.326091],[1069.620713,-295.037677],
  ],.149,frostAsphalt);
  plate([
    [1068.52,-329.4372],[1062.91726,-329.4107],[1068.08597,-325.02236],[1068.52,-324.555331],
  ],.151,surreyAsphalt);
  plate([
    [1085.274,-322.389],[1070.533265,-322.389],[1075.81711,-316.70343],[1079.72979,-312.22259],
    [1084.87596,-305.62469],[1085.274,-305.061744],
  ],.151,surreyAsphalt);
  plate([
    [1060.89545,-328.00839],[1065.03391,-324.39132],[1073.95672,-315.45178],[1078.71309,-309.9622],
    [1084.51993,-302.51903],[1085.274,-301.423341],[1085.274,-305.061744],[1084.87596,-305.62469],
    [1079.72979,-312.22259],[1075.81711,-316.70343],[1070.533265,-322.389],[1068.52,-322.389],
    [1068.52,-324.555331],[1068.08597,-325.02236],[1062.91726,-329.4107],
  ],.154,curb);
  plate([
    [1050.38154,-314.533372],[1052.06087,-316.291581],[1051.01812,-317.24885],[1057.852874,-324.694061],
    [1053.183,-329.624],[1051.772,-331.792],[1046.274,-331.977],[1034.32,-332.094],
    [1033.213654,-331.930164],
  ],.149,terrace);
  plate([
    [1031.082237,-334.09],[1033.213654,-331.930164],
    [1034.32,-332.094],[1040.0,-332.038407],[1040.0,-334.09],
  ],.157,concrete);
  plate([
    [1057.13522,-311.63321],[1052.06087,-316.291581],[1050.38154,-314.533372],
    [1055.370082,-309.478317],
  ],.157,concrete);
  plate([
    [1060.89545,-328.00839],[1062.91726,-329.4107],[1068.52,-329.4372],[1068.52,-334.09],
    [1040.0,-334.09],[1040.0,-332.038407],[1046.274,-331.977],[1051.772,-331.792],
    [1053.183,-329.624],[1057.852874,-324.694061],[1051.01812,-317.24885],
  ],.157,concrete);
}
export function crescent() {
  group('Queen’s Park Crescent East / Frost forecourt and Grosvenor');
  // Reconnect the city edge east of the legislative precinct. The public
  // walks have their own surfacing; the low distant skirt cannot be walked.
  plate(
    [
      [978.4, -314.1],
      [981.3, -189.6],
      [1021.8, -189.6],
      [1021.8, -63.7],
      [1146, -63.7],
      [1146, -275.4],
      [1089, -275.4],
      [1029, -336.2],
      [1007, -332.5],
    ],
    0.094,
    grass,
  );
  plate(
    [
      [968.1, -294.1],
      [985, -269.4],
      [1003, -274.4],
      [980, -302.5],
    ],
    0.088,
    grass,
  );
  ribbon(road);
  pavers(987.6, -304.8, 1011.8, -286.72, 0.165);
  pavers(1011.8, -286.72, 1035.2, -264.42, 0.168);
  pavers(1035.2, -264.42, 1053.4, -239.4, 0.169);
  pavers(1053.4, -239.4, 1066.58, -222.48, 0.164);
  // Frost forecourt runs up to the shallow curve and its recessed portal.
  plate(
    [
      [1010.2, -287.6],
      [1033.6, -264.1],
      [1040.6, -253.6],
      [1059.34, -275.5],
      [1038.69, -305.2],
    ],
    0.155,
    sand,
  );
  for (const p of [
    [1015.2, -292.87],
    [1042.4, -265.3],
    [1045, -269.66],
  ]) {
    const [x, y] = p;
    lantern(x, y, 0.17);
  }
  rearCourt();
  plate(
    [
      [1141, -195.63],
      [1141, -56.19],
      [1143.44, -24],
      [1149.763, -23.511],
      [1150.11, -46.615],
      [1161.013, -46.486],
      [1160.607, -22.665],
      [1221, -18],
      [1221, 4.65],
      [1305, 6.99],
      [1322, -137.26],
      [1301, -145.23],
      [1292, -145.52],
      [1286, -203.31],
      [opening.east,-196.478],
      [opening.east,opening.back],
      [opening.west,opening.back],
      [opening.west,-196.112],
    ],
    0.091,
    grass,
  );
  B(1056, -240.12, 0.061, 1152, opening.mouth, 0.101, grass);
  B(1056, opening.mouth, 0.061, opening.west, -184.6, 0.101, grass);
  B(1072, -220.05, 0.098, 1289, opening.mouth, 0.115, grass);
  B(1072, opening.mouth, 0.098, opening.west, -181.07, 0.115, grass);
  B(opening.east,opening.mouth,.098,1289,-181.07,.115,grass);
  grosvenor(asphalt);
  B(1146.27, -259, 0.083, 1153.2, -220.02, 0.105, grass);
  B(1140, -266, 0.04, 1151, -221, 0.094, grass);
  B(1065.25, -230.91, 0.092, 1143.91, -224.05, 0.141, grass);
  pavers(1109.7, -223.52, 1109.7, -230.31, 0.193);
  for (const [l, r] of [
    [1063, 1106],
    [1112, 1141],
  ])
    granite(l, -221.38, r - l, 0.73);
  crossing(1053.72, -131.8, true);
  for (const x of [1088.6, 1124, 1146.26, 1181.61, 1228.15]) lightPost(x, -206.76, -1);
  for (const y of [-187, -145, -118, -74]) lightPost(1061 + (y < -150 ? 1 : 0), y, -1);
  streetSign(1148.67, -223.35, 'SURREY PL');
  streetSign(1066.49, -205.73, 'GROSVENOR ST');
  waste(1146.96, -224.15, 0.134, 0);
  pavers(986.1, -200.17, 1036, -200.17, 0.151);
  pavers(1035.93, -200.17, 1048.14, -203.1, 0.161);
  B(1061.58, -192.13, 0.05, 1066.22, -65.04, 0.153, sand);
  for (const [x, y] of [
    [1069, -114],
    [1070, -111.58],
    [1068.2, -87.71],
    [1074.5, -45.3],
  ])
    lantern(x, y, 0.119);
  for (const y of [-118.24, -86.73, -52.31, -18.64]) pavers(1062.26, y, 1080.24, y, 0.166);
  pavers(1062.1, -131.74, 1072.26, -134.88, 0.167);
  for (const x of [1124, 1136]) bikeRing(x, -136.99, 0.107, 0.21, true);
  // Grosvenor planting now follows the stair and ramp in frost-court.
  for (const y of [-126.28, -92.85, -59.5, -26.16]) {
    hedge(v(1073.61, y, 0.12), v(1073.61, y + 5.26, 0.12), 0.95, 0.73, 0x576533, 12);
    hedge(v(1073.58, y + 11, 0.12), v(1073.58, y + 15.61, 0.12), 0.95, 0.74, 0x576533, 12);
  }
}
export function gardens() {
  group('Queen’s Park East / government gardens and raised planters');
  B(1161.449, -48.25, 0.058, 1311.27, 1.52, 0.102, grass);
  B(1220.57, -4.54, 0.037, 1302.46, 16.02, 0.098, grass);
  // The continuous Wellesley survey now owns the east approach to Bay.
  pavers(1192.1, -2.34, 1301.43, -0.69, 0.186);
  pavers(1203.86, -25.7, 1203.56, -2, 0.173);
  pavers(1148.32, -49.82, 1147.81, -15.43, 0.179);
  pavers(1150.92, -148.94, 1244.65, -148.15, 0.18);
  pavers(1244.65, -148.15, 1321.01, -146, 0.185);
  pavers(1324.82, -146.55, 1324.18, -82.7, 0.161);
  plate(
    [
      [1229.43, -145.72],
      [1316, -144.98],
      [1327.3, -139.27],
      [1327.07, -86],
      [1284, -84.25],
      [1284, -14],
      [1242, -12],
    ],
    0.113,
    grass,
  );
  B(1303.92, -149.26, 0.064, 1330.13, -78.46, 0.123, sand);
  // Complete each approach to the two-storey lobby. The landscape under
  // construction in the aerial does not establish the final joint spacing.
  pavers(1227.9, -148.53, 1226.9, -204.74, 0.178);
  // The 2025 south court has a single through gate. The old second
  // path cut straight through the temporary Grosvenor works buildings.
  pavers(1231.61,-158.81,1227.61,-159.27,.184);
  pavers(1163.18, -76.68, 1177.61, -77.92, 0.174);
  pavers(1171.69, -58.96, 1171.72, -92.12, 0.17);
  B(1171.39,-84.01,.081,1177.29,-72.91,.189,sand);
  for(let k=0;k<6;k++){
    const y=-83.37+k*1.927;
    B(1171.41,y,.187,1177.11,y+.021,.193,joint);
  }
  B(1199.48,-196.18,.063,1205.15,-143.18,.157,sand);
  pavers(1202.41,-193.17,1186.72,-195.28,.172);
  // The northern garden meets the new continuous glazed connector.
  // Paving in mac-gardens.js now stops at its actual first storey.
  pavers(1186.14, -204.695, 1186.57, -191.1, 0.174);
  pavers(1162.91, -153.31, 1176.06, -153, 0.167);
  // The original square planters on Wellesley are now replaced by
  // surveyed beds, rails and the entrance of the Ferguson building.
  surreyWalk();
}

export function precinct() {
  group('Queen’s Park East / wing approaches and carriage court');
  // Open the centre aisle of both eastern courts. Paving leads back to
  // Surrey Place below the bridge, and to the Grosvenor crossing south.
  for (const y of [-102, -69, -36]) pavers(1117.28, y, y===-36?1147.97:1149.62, y + 0.29, 0.176);
  for (const [x, y] of [
    [1136, -102],
    [1137, -69],
    [1132, -35],
  ]) {
    for (const dy of [-5.49, 5.07]) {
      B(x - 3.64, y + dy - 1.42, 0.068, x + 2.16, y + dy + 0.18, 0.264, ash);
      B(x - 3.35, y + dy - 1.29, 0.254, x + 1.88, y + dy, 0.285, grass);
      hedge(v(x - 3.16, y + dy - 0.61, 0.282), v(x + 1.69, y + dy - 0.61, 0.282), 0.69, 0.76, 0x4d5b3d, 5);
    }
  }
  pavers(1107.94, -11.16, 1108.05, -3.84, 0.178);
  pavers(1061.28, -48.26, 1061.67, -12, 0.173);
  pavers(1062.08, -135.41, 1063.26, -185.71, 0.177);
  pavers(1065.57, -196.62, 1148.021, -196.09, 0.146);
  pavers(1071.46, -136.13, 1071.34, -196.54, 0.153);
  pavers(1159.014, -195.97, 1186.63, -195.98, 0.159);
  // Whitney's turning circle, diagonal memorial path and southern
  // entrance meet the actual steps in quad/park/whitney-lawns.js.
  // Charles Street has paved approaches on both sides. Keep the seams
  // below the tops of the raised doors and clear of the public sidewalks.
  for (const [x, y, n, rows, step] of [
    [1015.68, 444.47, 15, 2, 1.462],
    [1024.11, 465.493, 17, 7, 1.394],
    [1190.98, 469.12, 4, 6, 1.376],
    [1207.01, 477.99, 4, 9, 1.524],
    [1299, 138.87, 12, 6, 1.627],
  ]) {
    const grid = segment([x, y], [x + step * n, y]);
    grid.ledge(0, grid.width, 0.031, 0.168, 0, rows * step, joint);
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < n; i++)
        grid.ledge(
          i * step + 0.007,
          (i + 1) * step - 0.007,
          0.167,
          0.174,
          j * step + 0.007,
          (j + 1) * step - 0.007,
          sand,
        );
  }
  for (const [x, y] of [
    [1031.65, 447.47],
    [1024.87, 471.69],
    [1045.2, 472.09],
    [1192.88, 481.72],
    [1209.14, 479.63],
    [1303.88, 141.87],
    [1315.14, 141.937],
  ]) {
    B(x - 1.027, y - 0.49, 0.164, x + 1.027, y + 0.49, 0.687, ash);
    B(x - 0.984, y - 0.45, 0.687, x + 0.984, y + 0.45, 0.732, shadow);
    hedge(v(x - 0.779, y, 0.73), v(x + 0.779, y, 0.73), 0.802, 0.568, 0x546937, 13);
  }
  pavers(1230.66, 357.26, 1311.36, 357.76, 0.157);
  for (let i = 0; i < 10; i++) {
    const x = 1232.07 + (i + 0.5) * 7.884 + (i % 2 === 0 ? -1 : 1) * 1.744;
    pavers(x, 356.03, x, 360.146, 0.165, 1.433);
  }
  // Bridge the grass verges on Charles at the actual lobby thresholds.
  for (const [a, b, c, d] of [
    [1035.97, 462.8, 1035.88, 474.85],
    [974.1, 387.1, 963.93, 387.26],
    [994.77, 387.44, 1005.77, 386.81],
    [1232.34, 382.91, 1232.62, 373.61],
    [1310.31, 139.67, 1310.31, 150.03],
    [1191.63, 476.46, 1196.17, 476.46],
    [1207.11, 484.28, 1213.22, 484.1],
  ])
    pavers(a, b, c, d, 0.16);
  // Keep the estate paths on the public side of each threshold.
  for (const [a, b, c, d] of [
    [1063.69, 40.72, 1076.93, 40.72],
    [1066.51, 69.17, 1080.24, 69.92],
    [1065, 109.31, 1076.061, 109.49],
    [1063.29, 128.76, 1072.11, 129.04],
    [1117.29, 71.85, 1138.62, 71.78],
    [1112.64, 165.86, 1117.84, 156.2],
    [1113.21, 188.25, 1112.7, 181.56],
  ])
    pavers(a, b, c, d, 0.176, 1.37);
  // Four short paths across the verge. The municipal path remains in
  // place where it already reaches the main lane.
  for (const [x, y, u, t] of [
    [1144.25, 325.04, 1150.33, 324.61],
    [1194.56, 180.39, 1207.75, 178.55],
    [1194.7, 212.38, 1207.24, 215.41],
    [1192.71, 208.23, 1174.17, 207.79],
    [1192.38, 218.48, 1173.36, 219.36],
    [1191.8, 185.53, 1174.36, 182.65],
  ])
    pavers(x, y, u, t, 0.179, 1.24);
  for (const x of [1167.74, 1183.92, 1209.39, 1241.4]) lightPost(x, -2.24, -1);
  pavers(1244.24, 14.81, 1333.67, 16.09, 0.166);
  pavers(1316.69, 15.85, 1316.64, 22.41, 0.178);
  pavers(1289.99, 16.11, 1289.97, 23.52, 0.175);
  pavers(1171.17, 452.39, 1194.255, 453.23, 0.16);
}

export {clover} from './clover.js';
