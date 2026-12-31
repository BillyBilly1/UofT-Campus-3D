import {interpolatedMedian,islandStations,rampGrade} from './downtown/avenue.js';
import { tramStreets } from './downtown/track-returns.js';
import {armouryHeight} from './axis-armoury.js';
import {branchIndex} from './axis-joins.js';
import {westArms,westHeight,westPosition} from './axis-west.js';
// Axis stations in the Campus projection. The separated University Avenue
// carriageways do not share a bearing. Last two columns are estimated outer
// curb distances and median half widths, compared to CBCollective B27–B38.
export const stations = [
  [-1540, 970.2, 20.1, 6.85],
  [-1491, 969.0, 20.23, 6.85],
  [-1447.3, 967.99, 20.43, 6.85],
  [-1392.2, 967.05, 20.35, 6.91],
  [-1275.6, 964.74, 20.37, 7.05],
  [-1184.1, 962.64, 20.13, 7.05],
  [-1084, 961.33, 19.78, 6.64],
  [-1008.8, 959.77, 19.42, 6.12],
  [-984.3, 958.98, 19.19, 5.98],
  [-949, 957.84, 19.22, 5.87],
  [-909.7, 957.15, 18.97, 5.75],
  [-808.4, 956.34, 18.82, 5.52],
  [-738.1, 954.8, 18.37, 5.03],
  [-666.4, 953.5, 17.51, 4.49],
  [-587, 951.5, 17.22, 4.52],
  [-532.9, 950.03, 16.98, 4.31],
  [-470.5, 949.13, 16.89, 3.97],
  [-458, 948.45, 16.7, 3.69],
  [703.56, 938.09, 8.62, 0],
  [730.92, 938.32, 8.97, 0],
  [769.51, 938, 9.07, 0],
  [822.27, 936.46, 9.24, 0],
  [895.62, 934.78, 9.11, 0],
  [998.22, 934.1, 8.95, 0],
  [1024.94, 933.6, 8.84, 0],
  [1092.38, 934.89, 8.96, 0],
  [1110.2, 935.18, 9.22, 0],
  [1166.68, 934.71, 9.08, 0],
  [1197.69, 934.82, 9.19, 0],
  [1242.8, 934.1, 9.17, 0],
  [1263.6, 934.55, 8.98, 0],
  [1306, 934.64, 9.41, 0],
  [1323.53, 933.82, 10.25, 0],
  [1335.73, 933.88, 8.85, 0],
  [1418, 934.08, 9.32, 0],
];
export function profile(y) {
  let lo = 0,
    hi = stations.length - 1;
  while (hi - lo > 1) {
    const m = (hi + lo) >> 1;
    if (stations[m][0] < y) lo = m;
    else hi = m;
  }
  const a = stations[lo],
    b = stations[hi],
    f = Math.max(0, Math.min(1, (y - a[0]) / (b[0] - a[0])));
  return [a[1] + f * (b[1] - a[1]), a[2] + f * (b[2] - a[2]), a[3] + f * (b[3] - a[3])];
}
// [station, sign, west and east extent, half width, western and eastern
// approach slopes, signal, rail]. Zero means T junction or median cut.
export const junctions = [
  [1323.53, 'DAVENPORT RD', 110, 110, 7.67, -0.025, 0.009, 1],
  [1242.8, 'BERNARD AVE', 88, 0, 3.17, -0.005, 0],
  [1197.69, 'WEBSTER AVE', 0, 91, 3.02, 0, -0.01],
  [1166.68, 'TRANBY AVE', 89, 0, 3.24, 0.003, 0],
  [1086.49, 'BOSWELL AVE', 91, 0, 3.37, 0.005, 0, 0, 0, profile(1086.49)[0]-909.0256],
  [1024.94, '', 0, 0, 1.75, 0, 0, 1],
  [998.22, 'ELGIN AVE', 95, 0, 3.56, 0.004, 0],
  // EOR 6480, 4887. The former slopes crossed four measured tree wells.
  [895.2, 'LOWTHER AVE', 95, 0, 3.407, .00055, 0],
  [822.59, 'YORKVILLE AVE', 0, 107, 3.68, 0, -.00048, 1],
  [769.51, 'PRINCE ARTHUR AVE', 102, 0, 4.17, -0.009, 0],
  [730.37, 'CUMBERLAND ST', 0, 97, 4.05, 0, -.0032],
  [-470.5, '', 0, 0, 4.04, 0, 0],
  [-532.9, 'ORDE ST', 107, 0, 3.59, 0.016, 0],
  [-587.2, '', 0, 0, 4.45, 0, 0],
  [-666.4, 'GERRARD ST W', 0, 115, 5.57, 0, -0.008, 1],
  [-808.4, 'ELM ST', 106.18, 98.001, 4.87, -0.042, -0.006, 1],
  [-909.72, 'EDWARD ST', 0, 105, 4.26, 0, 0.003, 1],
  [-984.31, 'DUNDAS ST W', 258, 192, 6.47, 0.011, -0.019, 1, 1],
  [-1184.1, 'ARMOURY ST', 0, 111, 6.25, 0, -0.006, 1],
  [-1275.57, '', 0, 0, 4.24, 0, 0],
  [-1447.34, 'QUEEN ST W', 238, 177, 6.79, 0.009, 0.009, 1, 1],
  [-1535.52, 'RICHMOND ST W', 110, 109, 5.51, 0.005, 0.006],
  [1372.54,'LANE N DAVENPORT W AVENUE',14.22,0,1.36,0,0],
];
// The second streetcar bend at St Patrick is visible west of Simcoe.
const dundas = [
  [-258, 15.7],
  [-187, 16.09],
  [-181, 15.14],
  [-174, 12.98],
  [-165, 9.33],
  [-159, 6.73],
  [-154, 5.59],
  [-147, 5.01],
  [-122, 5.18],
  [-73, 5.41],
  [-32, 5.61],
  [-23, 5.19],
  [-18, 4.36],
  [-13, 2.94],
  [13, -3.06],
  [24, -5.26],
  [33, -6.09],
  [42, -6.6],
  [192, -6.22],
];
// Elm bends roughly thirteen metres to the north west of Simcoe.
// Orde runs slightly south after its short jog just behind the crosswalk.
const elm = [
  [-119.19, 14.63],
  [-111.21, 14.45],
  [-89.22, 13.99],
  [-84.06, 13.97],
  [-79.24, 12.8],
  [-72.75, 9.6],
  [-67.01, 7.13],
  [-63.02, 5.33],
  [-58.3, 3.82],
  [-51.53, 1.66],
  [-23.35, 0.81],
  [-12.11, 0.26],
  [12.12, -0.28],
  [22.37, -0.38],
  [92.41, -0.43],
  [195, -0.51],
];
const orde = [
  [-119.79, -1.84],
  [-109.86, -1.58],
  [-26, 0.71],
  [-22.72, 0.32],
  [-9.11, 0.01],
  [0, 0],
];
export const axisTurns=y=>y===-808.4?elm:y===-532.9?orde:null;
export function crossY(j, d) {
  const turns = j[0] === -984.31 ? dundas : j[0] === -808.4 ? elm : j[0] === -532.9 ? orde : null;
  if (!turns) return j[0] + d * j[d < 0 ? 5 : 6];
  let i = 1;
  while (i < turns.length - 1 && d > turns[i][0]) i++;
  const [a, b] = turns[i - 1],
    [c, e] = turns[i];
  return j[0] + b + ((d - a) * (e - b)) / (c - a);
}
// Surveyed returns in Campus metres [station, south kerb, north kerb].
// Keep the outer frontage and the crosswalk at University fixed. The
// final 5.5 m tie into the .105 road and .215 walk of the city decks.
// EOR 5613 and walks 12423 / 11991. The 2025 orthophoto shows a
// separate loading apron north of the narrow west through lane. Keep its
// outline and the measured through edge (4th column) distinct at each end.
// Columns 5 and 6 are the two back edges of the footways.
export const cumberlandRows = [
  [950.68,726.28,734.38,734.38,724.06,737.66],
  [955.849,726.32,734.54,729.974,724.07,737.69],
  [974.532,726.219,734.74,730.163,724.02,737.87],
  [987.333,726.149,734.71,729.958,723.96,738.08],
  [987.925,726.146,734.70,730.166,723.95,738.13],
  [988.133,726.145,734.70,730.293,723.95,738.15],
  [991.59,726.125,734.62,733.199,723.91,738.39],
  [994.187,726.111,734.53,734.53,723.86,738.7],
  [995.104,726.106,733.989,733.989,723.83,738.76],
  [1001.63,726.07,732.631,732.631,723.84,738.968],
  [1002.626,726.065,732.459,732.459,723.85,739.0],
  [1006.45,726.044,732.453,732.453,723.86,739.122],
  [profile(730.37)[0]+97,725.995,732.405,732.405,723.92,740.048],
];
export const surveyedReturns = new Map([
  ...tramStreets,
  [730.37,cumberlandRows],
  [-808.4,[ // Elm, Toronto Edge of Road 55829.
    [979.2,-813.65035,-803.91035],[987.13,-816.076,-803.849],
    [994.595,-816.0405,-803.778],[1015.282,-815.943,-803.6908],
    [1030.34,-815.872,-803.678],[1039.28,-815.842,-803.662],
    [1050.5,-815.848,-803.599],[1050.765,-815.893,-803.598],
    [1054.341,-815.871,-803.568],
  ]],
  [-532.9,[ // Orde, McCaul end of 56091 and the continuous 56261.
    [843.03,-535.851,-529.041],[844.391,-535.657,-529.020],
    [844.865,-535.600,-529.014],[846.95,-535.588,-528.986],
    [890.44,-535.341,-528.826],[895.445,-535.312,-528.774],
    [916.038,-535.194,-528.661],[920.09,-535.172,-528.631],
    [920.649,-535.182,-528.602],[921.431,-535.198,-528.586],
    [922.214,-535.214,-528.6],[922.995,-535.230,-528.644],
    [923.774,-535.244,-528.719],[929.68,-536.223982,-529.043982],
  ]],
]);
export function returnSection(j,x) {
  // West Elm. The old side slabs extended through the McCaul crossing.
  // At x=850.16 the surveyed bend meets the tangent. Ease into the
  // inherited profile before the kink at x=867.12.
  if(j[0]===-808.4&&x>=850.15994&&x<=867.12006){
    const d=1-Math.max(0,Math.min(1,(x-850.16)/16.96));
    const centre=crossY(j,x-profile(j[0])[0]);
    const side=(z,tip)=>z+(tip-z)*d;
    return {lo:side(centre-j[4],-800.172),hi:side(centre+j[4],-789.23),
      south:side(centre-j[4]-3.27,-801.85),north:side(centre+j[4]+3.27,-787.204),
      z:.112-.007*d,walk:.192+.023*d};
  }
  const rows=surveyedReturns.get(j[0]);
  if (!rows || x<rows[0][0]-.00006 || x>rows.at(-1)[0]+.00006) return;
  let i=1;
  while(i<rows.length-1 && x>rows[i][0]) ++i;
  const [a,l,r]=rows[i-1],[b,u,v]=rows[i];
  const t=(x-a)/(b-a), lo=l+(u-l)*t, hi=r+(v-r)*t;
  if(j[8]){
    const mix=k=>rows[i-1][k]+t*(rows[i][k]-rows[i-1][k]);
    return {lo,hi,z:.112,walk:.192,south:mix(3),north:mix(4),divider:mix(5)};
  }
  if(rows===cumberlandRows){
    const between=k=>rows[i-1][k]+t*(rows[i][k]-rows[i-1][k]);
    return {lo,hi,z:.112,walk:.192,through:between(3),south:between(4),north:between(5)};
  }
  const end=j[0]===-808.4 ? rows.at(-1)[0] : rows[0][0];
  const mix=Math.max(0,1-Math.abs(x-end)/5.5);
  return {lo,hi,z:.112-.007*mix,walk:.192+.023*mix};
}
export const avenueReturns=westArms(junctions,profile,crossY);
export const boswell=avenueReturns.find(arm=>arm.id===6406);
export const boswellEnd=boswell.points.at(-1);
export function boswellBack(y){
  const [x,r]=profile(y);
  return x-r-6.14;
}
import { accessSurfaces, accessGrade } from './bedford-aisle.js';
// EOR 6412 is public. Use only the actual returned faces, excluding the
// unpaved yards and the houses behind them. Match the Prince Arthur cut.
const eastLot=accessSurfaces.map(([,z,p])=>({
  z,p,left:Math.min(...p.map(q=>q[0])),right:Math.max(...p.map(q=>q[0])),
  low:Math.min(...p.map(q=>q[1])),high:Math.max(...p.map(q=>q[1])),
}));
function aisleHeight(x,y){
  if(x<819||x>880.25||y<700.79||y>765.94)return;
  for(const q of eastLot){
    if(x<q.left||x>q.right||y<q.low||y>q.high)continue;
    let inside=false;
    for(let j=q.p.length-1,i=0;i<q.p.length;j=i++){
      const [a,b]=q.p[j],[c,d]=q.p[i];
      if((b>y)!==(d>y) && x<a+(c-a)*(y-b)/(d-b))inside=!inside;
    }
    if(inside)return q.z??accessGrade(y);
  }
}
import {cumberlandHeight} from './cumberland-link.js';
// The ordinary arm clearance stops 0.8 m inside a terminal. This arm
// now continues at its last measured section, including both sidewalks.
function cumberlandExit(x,y){
  if(x<cumberlandRows.at(-2)[0]||y<717.94||y>740.402)return;
  if(x>=cumberlandRows.at(-1)[0])return cumberlandHeight(x,y);
  const q=returnSection([730.37],x);
  if(!q||y<q.south||y>q.north)return;
  const edge=Math.max(q.lo-y,y-q.hi);
  return edge<=0?q.z:q.walk+(edge<.28?.004:0);
}
export const westSurface=(x,y)=>cumberlandExit(x,y)??aisleHeight(x,y)??westHeight(avenueReturns,x,y);
// Match side() at its fixed origin. profile(y) can drift along skew
// junctions and the setback at a blind end does not apply to a through arm.
const tiedWest = avenueReturns.flatMap(arm => {
  const j = junctions.find(row => row[1] === arm.name);
  if (!j || arm.north || !j[2]) return [];
  return [{ j, start: arm.end, origin: profile(j[0])[0] }];
});
export function westLink(x,y) {
  for (const {j,start,origin} of tiedWest) {
    if (x < start || x > origin - (j[9] || 0) || Math.abs(y - j[0]) > 24) continue;
    if (Math.abs(y - crossY(j,x-origin)) <= j[4] + 3.22) return true;
  }
  return false;
}
export const islands = [
  ['B', -1528.1, -1456.47],
  ['C', -1440.50, -1282.1],
  ['D', -1268.4, -1195.2],
  ['E', -1173.77, -996.36],
  ['F', -974.51, -918.21],
  ['G', -901.22, -817.41],
  ['H', -799.61, -676.5],
  ['I', -656.33, -594.93],
  ['J', -580.42, -477.15],
  ['K', -463.83, -412.63],
];
export const subway = [
  [933, -954.52, 0, 'ST PATRICK', 1, '480'],
  [932.63, -1019.57, 0, 'ST PATRICK'],
  [1008.21, -1468.37, 0, 'OSGOODE', -1],
  [979.98, -974.61, -1, 'ST PATRICK'],
  [980.88, -1015.55, 1, 'ST PATRICK'],
  [945.02, -1422.9, 1, 'OSGOODE'],
  [943.88, -1463.49, -1, 'OSGOODE'],
  [931.64, -1455.3, 2, 'OSGOODE'],
];
export const stopsTTC = [
  [924.19, 1079.16, -1],
  [926.45, 830.64, -1],
  [950.65, 922.51, 1],
  [929.08, 735.92, -1],
  [946.13, 1069.34, 1],
  [924.03, 1339.5, -1],
  [944.04, 1303.61, 1],
  [931.53, -581.9, -1],
  [977.67, -681.77, 1],
  [937.81, -956.36, -1],
  [979.62, -954.77, 1],
  [945.73, -1431.4, -1],
  [989.22, -1405.92, 1],
];
function islandRadius(y,width){
  const nose=islands.some(([id,a,b])=>y>=a&&y<=b&&
    (((id==='B'||id==='E')&&b-y<8)||((id==='C'||id==='F')&&y-a<8)));
  return nose?width-.57:Math.min(4.28,width);
}
export const islandSpans=(a,b)=>islandStations(a,b,stations,profile,islandRadius);
let medianAt,curbAt;
export function islandWidth(y, width) {
  for (const [id, a, b] of islands)
    if (y >= a && y <= b) {
      const r = islandRadius(y,width),
        t = Math.max(0, r - Math.min(y - a, b - y));
      return width - r + Math.sqrt(Math.max(0, r * r - t * t));
    }
  return 0;
}
export const axisZone = (x, y) =>
  (y >= 703.56 && y <= 1418 && x > 820 && x < 1060) || (y <= -458 && y >= -1540 && x > 810 && x < 1158);
// Short side connections. The Simcoe segments stop at the Ontario Line
// compounds. The stretch below Elm turns sharply past the hospital.
export const branches = [
  [
    'ST PATRICK ST',
    3.48,
    [
      [793.23, -934.99],
      [793.73, -974.98],
      [795.78, -1079.56],
      [798.46, -1242.24],
    ],
  ],
  [
    'SIMCOE ST',
    3.33,
    [
      [883, -819],
      [884.37, -890.28],
      [885.72, -978.9],
      [886.77, -1076.12],
      [887.91, -1145.1],
      [890.29, -1241.06],
      [890.53, -1280.07],
    ],
  ],
  [
    'SIMCOE ST',
    3.33,
    [
      [883, -819],
      [883.45, -816.2],
      [888.74, -811.16],
      [904.81, -806.74],
    ],
  ],
  [
    'SIMCOE ST',
    // TCL 1145323 is a laneway, offset from the pavement. Fit Lane Edge
    // 31594 between the undercroft and Queen West (3.3–3.8 metres).
    1.79,
    [
      [891.38, -1403.65],
      [892.01, -1447.9],
    ],
  ],
  [
    'SIMCOE ST',
    3.74,
    [
      [899.24, -1493.77],
      [900.27, -1536.23],
      [901.52, -1681.71],
    ],
  ],
  [
    'MICHAEL SWEET AVE',
    3.09,
    [
      [798.46, -1242.24],
      [890.29, -1241.06],
    ],
  ],
  [
    'CENTRE AVE',
    4.15,
    [
      [1057.83, -908.53],
      [1057.35, -990.73],
      [1058.63, -1025],
      [1060.77, -1184.1],
    ],
  ],
  [
    'ARMOURY ST',
    6.22,
    [
      [1073, -1183.28],
      [1080.24, -1181.94],
      [1128.04, -1164.43],
      [1153.4, -1158.34],
    ],
  ],
  [
    'AVENUE RD',
    9.32,
    [
      [934.08, 1418],
      // Match the level station normal before turning onto the branch.
      [934.08, 1422.7],
      [933, 1515.8],
    ],
  ],
];
// City Edge of Road 56277 from the downtown terminal to the
// Dundas approach. Distances follow the southbound profile in metres.
// The right side of the terminal is a flush service entrance.
export function patrickEdge(d) {
  const t = Math.max(0, Math.min(19.67, d));
  const left = 789.561 + .406 * t / 19.67;
  const right = t < 4.32 ? 796.428 + .039 * t / 4.32
    : t < 12.39 ? 796.467 + .136 * (t - 4.32) / 8.07
    : 796.603 + .16 * (t - 12.39) / 7.28;
  const f = Math.max(0, 1 - d / 5.454);
  return {left, right, mix: Math.min(1, Math.max(0, (25 - d) / 5.33)),
    floor: .109 - .004 * f, west: .186 + .029 * f, east: .186 - .070 * f};
}
export const branchStreet=branchIndex(branches);
// Parked positions are illustrative, with direction from the adjacent lane.
export const parked = [
  ['BERNARD', -63, 1, 0x394652],
  ['BERNARD', -54, 1, 0xd9d8ce],
  ['BERNARD', -31, 1, 0x35262a],
  ['WEBSTER', 33, -1, 0xb9b9b6],
  ['WEBSTER', 41, -1, 0x474b54],
  ['WEBSTER', 69, -1, 0x355260],
  ['TRANBY', -78, 1, 0x682529],
  ['TRANBY', -51, 1, 0x474b54],
  ['TRANBY', -42, 1, 0xb9b9b6],
  ['BOSWELL', -45, 1, 0xe1e2db],
  ['BOSWELL', -59, 1, 0x355260],
  ['ELGIN', -66, -1, 0x355260],
  ['ELGIN', -38, -1, 0x394652],
  ['LOWTHER', -57, 1, 0xd9d8ce],
  ['LOWTHER', -44, 1, 0x682529],
  ['LOWTHER', -32, 1, 0x474b54],
  ['PRINCE', -76, -1, 0x35262a],
  ['PRINCE', -52, -1, 0xd9d8ce],
  ['CUMBERLAND', 39, 1, 0x474b54],
  ['CUMBERLAND', 76, 1, 0x394652],
  ['CUMBERLAND', 69, 1, 0xb9b9b6],
  ['ELM', -62, 1, 0x474b54],
  ['EDWARD', 41, -1, 0x355260],
  ['EDWARD', 52, -1, 0xd9d8ce],
  ['ARMOURY', 63, 1, 0x474b54],
  ['ARMOURY', 76, 1, 0x394652],
].map(([name, d, s, paint]) => {
  const j = junctions.find((q) => q[1].startsWith(name));
  const x=profile(j[0])[0]+d;
  if(name==='CUMBERLAND'){
    const {hi}=returnSection(j,x);
    return [x,hi-1.19,s,paint,returnSection(j,x+1).hi-hi];
  }
  if(name==='BOSWELL'){
    const [,y,w]=westPosition(boswell,x);
    return [x,y+s*(w-1.19),s,paint,(westPosition(boswell,x+1)[1]-y)];
  }
  return [x, crossY(j, d) + s * (j[4] - 1.19), s, paint, j[d < 0 ? 5 : 6]];
});
// The drive meshes stop at the public right of way. Flare each mouth
// across the sidewalk and lower the outside edge to the bicycle track.
export const hospitalAccess = [
  [-520.87, 2.145, 973.8],
  [-565.97, 2.81, 973.8],
  [-706.55, 2.505, 975.2],
  [-772.76, 2.505, 974.25],
];
export const cutAt = (y) => hospitalAccess.find(([centre, r]) => Math.abs(y - centre) < r + 1.01);
import {setbackGrade} from './setbacks.js';
export function axisHeight(x, y) {
  const armoury=armouryHeight(x,y);
  if(armoury!=null)return armoury;
  if (y >= 703.56) {
    const h=setbackGrade(x,y);
    if(h!=null)return h;
  }
  const [c, w, m] = profile(y),
    d = x - c,
    u = Math.abs(d);
  if (y < 0 && u < m+.02 && u < (medianAt??=interpolatedMedian(islands,stations,profile,islandRadius,islandWidth))(y)) return .228;
  if (u <= w) return 0.105 + 0.064 * Math.max(0, 1 - Math.min(Math.abs(y - 703.56), Math.abs(y + 458)) / 3);
  if(y< -458&&y>= -1540&&u<w+1.38){
    const z=(curbAt??=rampGrade(roadSegments(),profile,nearJunction,crossY,cutAt,returnSection))(d,y,u-w);
    if(z!==undefined)return z;
  }
  const west=westSurface(x,y);
  if(west!=null)return west;
  if(x>=boswell.end && y>=1081 && y<=1090 && x<boswellBack(y)){
    const [,centre,r]=boswellEnd;
    if(Math.abs(y-centre)<=r){
      if(x<boswell.end+.26)return .196;
      return x<boswell.end+1.35?.192:.169;
    }
  }
  for (const j of junctions) {
    if (Math.abs(y - j[0]) >= 24) continue;
    const along = x - profile(j[0])[0],
      span = Math.abs(along);
    if(j[1]===boswell.name)continue;
    const surveyed=returnSection(j,x);
    if(surveyed && (surveyed.north!=null ? y>=surveyed.south && y<=surveyed.north :
        Math.abs(y-crossY(j,along))<=j[4]+3.27)) {
      // Match the two packed Float32 endpoints at the lip. At the
      // common edge the top of the coping wins the vertical ray.
      const edge=Math.max(surveyed.lo-y,y-surveyed.hi)+(j[8]?.00004:0);
      if(j[8]&&edge>0&&branchStreet(x,y))return .109;
      return edge<=0 ? surveyed.z : surveyed.walk + (edge<.28 ? .004 : 0);
    }
    if (surveyed?.north!=null)continue;
    if ((j[1]==='LOWTHER AVE'||j[1]==='YORKVILLE AVE') && span < j[along<0?2:3]){
      const edge=Math.abs(y-crossY(j,along))-j[4];
      if(edge<=0)return .112;
      if(edge<=(j[0]<-455?3.27:3.24)&&span>w+2.12)return edge<.28?.196:.192;
    }
    if (span < j[along < 0 ? 2 : 3] && span >= (j[9] || 0) && Math.abs(y - crossY(j, along)) < j[4]) return 0.112;
  }
  if (y>=0 && d > w && d - w < 1.38 && cutAt(y)) return 0.116 + (0.074 * (d - w)) / 1.38;
  if (x > 787.24 && x < 799.56 && y < -934.9 && y > -960.1) {
    const t = (x - 793.23) * .5 / 39.99;
    const d = -934.99 - y + t;
    if (d >= -.002 && d < 25) {
      const {left, right, mix, floor, west, east} = patrickEdge(Math.max(0, d));
      const c = 793.23 + d * .5 / 39.99;
      if (x >= c - 5.98 && x <= c + 5.98) {
        if (x < (c - 3.48) * (1 - mix) + mix * left) return west;
        if (x > (c + 3.48) * (1 - mix) + mix * right) return east;
        return floor;
      }
    }
  }
  if (y < 0 && branchStreet(x, y)) return 0.109;
  return 0.19;
}

// Matching footprints for the interruptible rows of planters, seats and
// ventilation grilles. The gaps matter to pedestrians crossing an island.
export const beds = [],
  seats = [],
  vents = [
    [-1505, 1.96],
    [-1051, 1.824],
    [-892.1, 2.292],
    [-454.54, 1.47],
  ];
for (const [id, a, b] of islands) {
  const bed = (y, s, r, h, n, skew = 0, offset = 1.289, width = 0.816) => {
    const [x, , m] = profile(y);
    beds.push([id, x + s * (m - offset), y, width, r, h, n, skew]);
  };
  if (id === 'G') {
    beds.push([id, profile(-859.6)[0], -859.6, 0.951, 19.39, 0.598, 2, -0.011]);
    for (let i = 0; i < 4; i++)
      for (const s of [-1, 1]) {
        const y = -878.1 + 12.07 * i;
        beds.push([id, profile(y)[0] + s * 2.69, y, 1.744, 1.297, 0.598, i, 0]);
      }
  }
  if (id === 'J')
    for (let i = 0; i < 4; i++) {
      const y = -569.8 + i * 25.94,
        x = profile(y)[0];
      for (const d of [-1, 1]) bed(y + d * 6.56, -1, 1.06, 0.894, i + 1);
      seats.push([id, x + 2.19, y, -1, false]);
    }
  for (const s of [-1, 1]) {
    if (id === 'B') {
      for (let k = 0; k < 3; k++) bed(-1517 + k * 9.51, s, 3.91, 0.22, k, 0, 2.14, 1.08);
      bed(-1474, s, 9.2, 0.91, 3, 0.026 * s);
    }
    if (id === 'D') for (let k = 0; k < 7; k++) bed(-1257 + k * 8.92, s, 3.45, k % 2 ? 0.45 : 0.65, k, 0, 2.52, 1.06);
    if (id === 'E')
      for (let k = 0; k < 6; k++)
        bed(-1157.41 + k * 18 + s * 1.72, s, 7.28, k % 2 ? 0.6 : 0.9, k, -0.052 * s, 2.55, 1.15);
    if (id === 'F') bed(-944.5 + 8.48 * s, s, 15.32, s < 0 ? 0.6 : 0.9, 4, 0, 2.72, 1.08);
    if (id === 'H')
      for (let k = 0; k < 5; k++) {
        const y = -785.93 + k * 23.47;
        bed(y, s, 9.15, 0.58, k);
        bed(y + 10.45, s, 0.956, 0.88, k + 1);
        if (k % 2 === 0) seats.push([id, profile(y)[0] + s * 2.07, y, -s, false]);
      }
    if (id === 'I') for (let k = 0; k < 3; k++) bed(-639.71 + k * 15.31, s, 5.9, 0.45 + k * 0.22, k + 2, s * 0.055);
    if (id === 'D' || id === 'E' || id === 'I')
      for (let y = a + 16.32; y < b - 8; y += id === 'E' ? 35.44 : 19.27) {
        const [x, , m] = profile(y);
        seats.push([id, x + s * (m - (id === 'I' ? 2.82 : 4.42)), y, -s, id !== 'D']);
      }
  }
}

// Field clip 53, particularly 1200 and 1380 s. Temporary bike-lane
// markings and work-zone drums on the east side of Avenue Road.
export const worksLane = (y) => (y >= 821.7 && y < 880.3) || (y >= 1018.2 && y <= 1061.2);
export const drums = [830.9, 835.19, 839.8, 848.58, 862.1, 872.31].map((y, i) => {
  const [c, w] = profile(y);
  return [c + w + 0.21, y, i === 1];
});

// Geometry and static street furniture share these cut lines.
export function* roadSegments() {
  for (const [a, b, title] of [
    [703.56, 1418, 'Avenue Road'],
    [-1540, -458, 'University Avenue'],
  ]) {
    const ys = [a, b, ...stations.map((q) => q[0]).filter((y) => y > a && y < b)];
    for (const j of junctions)
      if (j[0] > a && j[0] < b)
        for (const s of [-1, 1]) for (const t of [-1, 1]) ys.push(crossY(j, s * profile(j[0])[1]) + t * j[4]);
    ys.sort((x, y) => x - y);
    let index = 0;
    for (let i = 1; i < ys.length; i++) {
      const lo = Math.max(a, ys[i - 1]),
        hi = Math.min(b, ys[i]);
      if (hi - lo < 0.001) continue;
      const n = Math.ceil((hi - lo) / 1.82);
      for (let m = 0; m < n; m++) {
        const start = lo + ((hi - lo) * m) / n;
        yield [start, lo + ((hi - lo) * (m + 1)) / n, index++, title, b];
      }
    }
  }
}
export const nearJunction = (mid) => junctions.find((j) => Math.abs(j[0] - mid) < j[4] + (j[8] ? 9 : 4.6) && !j[9]);

// Clip 184, 480–504 s. An empty eastbound car waiting west of University.
export { queenCar } from './downtown/track-returns.js';
