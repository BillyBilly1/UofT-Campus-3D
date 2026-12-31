import {baySurvey} from './bay-survey.js';
// Toronto Centreline and © OpenStreetMap contributors (ODbL). Values are in
// the rotated Campus frame. Station y, centre x, estimated kerb, through lanes
// plus turn pockets. Keep the existing Bloor stop bars and scramble intact.
export const axis = [
  [-1528, 1587.1, 6.28, 4],
  [-1443.39, 1586.05, 6.35, 4],
  [-1309.6, 1584.5, 6.26, 4],
  [-1251.46, 1583.33, 6.31, 4],
  [-1169.22, 1581.96, 6.31, 4],
  [-1060.3, 1580.5, 6.29, 4],
  [-988.73, 1579.09, 6.32, 4],
  [-909.9, 1577.7, 6.3, 4],
  [-864.42, 1577.4, 6.3, 4],
  [-806.7, 1575.7, 6.22, 4],
  [-715.6, 1574, 6.28, 4],
  [-667.38, 1572.68, 6.35, 4],
  [-592.5, 1570.2, 6.31, 4],
  [-402.48, 1566.38, 6.37, 4],
  [-326.26, 1565.45, 6.31, 4],
  [-217.4, 1564.5, 6.36, 4],
  [-112.03, 1563.44, 6.39, 4],
  [11.04, 1561.86, 6.46, 4],
  [116.4, 1561, 6.24, 4],
  [215.5, 1560, 6.18, 4],
  [316.1, 1559.2, 6.28, 4],
  [366.1, 1559.1, 6.23, 4],
  [447.47, 1557.53, 6.41, 4],
  [479.2, 1557.2, 6.32, 4],
  [527.6, 1557.3, 6.27, 4],
  [607.75, 1555.91, 6.05, 2],
  [645.75, 1555.91, 6.05, 2],
  [729.1, 1554.7, 6.15, 2],
  [748.1, 1554.5, 6.26, 2],
  [822.28, 1555.36, 6.36, 2],
  [875.8, 1555.2, 6.54, 3],
  [910.3, 1554.3, 6.59, 3],
  [931.23, 1554.04, 6.73, 3],
  [974.9, 1553.6, 6.52, 2],
  [1164.5, 1551.8, 6.47, 2],
  [1214.2, 1551.4, 7.32, 3],
  [1246.63, 1551.15, 7.45, 3],
  [1326, 1550.6, 6.69, 2],
  [1405.46, 1549.65, 7.24, 3],
  [1454, 1549.4, 6.59, 2],
  [1507.9, 1548.9, 6.53, 2],
  [1517.6, 1548.8, 6.63, 3],
  [1550.32, 1548.39, 6.96, 2],
  [1656.91, 1548.01, 6.64, 2],
  [1743.88, 1547.92, 6.63, 2],
  [1818.64, 1549.11, 7.04, 3],
  [1861.4, 1549.8, 7.13, 3],
  [1903.5, 1548.9, 7.07, 3],
  [1924, 1548.7, 7.11, 3],
  [1986.37, 1546.92, 6.94, 3],
  [2047.2, 1545.9, 6.46, 2],
  [2114.46, 1545.28, 6.45, 2],
  [2164, 1544.96, 6.41, 2],
];
// Building survey surface medians near Yonge, smoothed over driveways.
// Tie grade into the existing Bloor datum. The underpass sag is inferred.
export const heights = [
  [800, 0],
  [865, 0.28],
  [1030, -0.71],
  [1160, -0.43],
  [1250, -1.92],
  [1345, -2.64],
  [1406, -2.39],
  [1480, -1.11],
  [1550, 1.37],
  [1657, 4.78],
  [1744, 6.02],
  [1819, 6.87],
  [1855, 6.56],
  [1885, 6.22],
  [1924, 6.88],
  [1986, 9.21],
  [2047, 10.42],
  [2115, 11.45],
  [2164, 12.84],
];
function interval(rows, y) {
  let a = 0,
    b = rows.length - 1;
  while (b - a > 1) {
    const i = (a + b) >>> 1;
    if (rows[i][0] <= y) a = i;
    else b = i;
  }
  return a;
}
function interpolate(a, b, y, k) {
  const t = Math.max(0, Math.min(1, (y - a[0]) / (b[0] - a[0])));
  return a[k] + t * (b[k] - a[k]);
}
export function rise(y) {
  if (y <= 800) return 0;
  const i = interval(heights, y);
  return interpolate(heights[i], heights[i + 1], y, 1);
}
export function profile(y) {
  const i = interval(axis, y),
    a = axis[i],
    b = axis[i + 1];
  return [interpolate(a, b, y, 1), interpolate(a, b, y, 2), a[3]];
}
// Station, west/east arms, respective half-widths, tangent slopes, signals,
// reach in metres. At offsets and bends each arm has its own centreline.
const raw = [
  [2114.46, '', 'Summerhill Ave', 0, 3.48, 0, -0.004, 0, 0, 95],
  [2086, 'Walker Ave', '', 3.44, 0, -0.009, 0, 0, 79, 0],
  [2004.46, 'Alcorn Ave', '', 3.3, 0, 0.005, 0, 1, 78, 0],
  [1986.37, '', 'Shaftesbury Ave', 0, 3.63, 0, -0.006, 1, 0, 110],
  [1933, '', '', 0, 3.03, 0, -0.043, 0, 0, 71],
  [1924, 'Birch Ave', '', 3.33, 0, -0.01, 0, 0, 89, 0],
  [1818.64, '', 'Scrivener Sq', 0, 3.86, 0, 0.073, 1, 0, 86],
  [1743.88, 'Marlborough Ave', 'Price St', 3.34, 3.63, -0.017, -0.018, 1, 89, 95],
  [1656.91, 'Macpherson Ave', 'Rowanwood Ave', 2.91, 3.21, 0.001, 0.065, 1, 93, 70],
  [1593.4, '', '', 0, 2.84, 0, -0.002, 0, 0, 49],
  [1550.32, 'Roxborough St W', '', 3.54, 0, -0.007, 0, 1, 97, 0],
  [1507.9, '', 'Roxborough St E', 0, 3.26, 0, 0.026, 0, 0, 84],
  [1454, 'Gibson Ave', '', 3.12, 0, -0.008, 0, 0, 81, 0],
  [1416.9, 'Ramsden Park Lane', '', 2.35, 0, 0.001, 0, 0, 88, 0],
  [1405.46, '', 'Crescent Rd', 0, 4.01, 0, 0.003, 1, 0, 103],
  [1326, 'Basil Johnston Ter', '', 2.86, 0, 0, 0, 0, 67, 0],
  [1280.7, '', '', 2.88, 0, -0.005, 0, 0, 76, 0],
  [1246.63, 'Belmont St', 'Aylmer Ave', 4.87, 3.72, 0.034, 0.066, 1, 89, 92],
  [1214.2, '', 'Baxter St', 0, 3.05, 0, 0.036, 0, 0, 50],
  [1164.5, 'Frichot Ave', '', 2.82, 0, 0.003, 0, 0, 89, 0],
  [1053.5, '', '', 0, 2.63, 0, 0.014, 0, 0, 66],
  [988.3, '', '', 0, 4.12, 0, 0.016, 0, 0, 31],
  [931.23, 'Davenport Rd', 'Church St', 8.43, 8.06, -0.282, -0.28, 1, 106, 96],
  [910.3, 'Scollard St', '', 2.98, 0, -0.009, 0, 0, 94, 0],
  [849.7, '', 'Collier St', 0, 2.89, 0, 0.013, 0, 0, 88],
  [822.28, 'Yorkville Ave', '', 3.56, 0, -0.004, 0, 1, 100, 0],
  [748.1, '', 'Asquith Ave', 0, 3.35, 0, -0.009, 0, 0, 91],
  [729.1, 'Cumberland St', '', 3.32, 0, -0.002, 0, 0, 95, 0],
  [527.6, '', 'Hayden St', 0, 3.19, 0, -0.002, 0, 0, 65],
  [447.47, 'Charles St W', 'Charles St E', 3.01, 5.17, -0.089, -0.545, 1, 93, 94],
  [366.1, 'St Mary St', '', 2.87, 0, -0.005, 0, 0, 87, 0],
  [316.1, '', 'Isabella St', 0, 3.13, 0, 0.004, 0, 0, 96],
  [215.5, 'Irwin Ave', '', 2.79, 0, -0.002, 0, 1, 77, 0],
  [201.4, '', 'Gloucester St', 0, 2.99, 0, 0.008, 1, 0, 79],
  [140.8, 'St Joseph St', '', 3.28, 0, -0.021, 0, 0, 96, 0],
  [116.4, '', 'Dundonald St', 0, 2.89, 0, 0.039, 0, 0, 85],
  [11.04, 'Wellesley St W', 'Wellesley St E', 5.32, 5.47, -0.007, -0.013, 1, 102, 109],
  [-112.03, 'Breadalbane St', 'Maitland St', 3.38, 2.85, -0.021, -0.051, 1, 86, 89],
  // The two pairs of side streets do not meet on a common axis.
  // EOR 6020, 6022, 6765 and 6747, including the Wood taper.
  [-210.27, 'Grosvenor St', '', 5.185, 0, .00159, 0, 1, 43, 0],
  [-224.84, '', 'Alexander St', 0, 4.153, 0, .004, 1, 0, 90],
  [-315.05, 'Grenville St', '', 6.24, 0, -.01084, 0, 1, 44, 0],
  [-326.7, '', 'Wood St', 0, 7.308, 0, .0059, 1, 0, 91],
  [-402.48, 'College St', 'Carlton St', 6.78, 6.66, -0.008, -0.29, 1, 113, 108],
  [-667.38, 'Gerrard St W', 'Gerrard St E', 5.32, 5.03, -0.018, 0.006, 1, 110, 102],
  [-715.6, 'Walton St', '', 3.04, 0, -0.005, 0, 0, 30, 0],
  [-806.7, 'Elm St', '', 3.66, 0, -0.013, 0, 0, 95, 0],
  [-864.42, '', 'Gould St', 0, 4.54, 0, 0.004, 1, 0, 92],
  [-909.9, 'Edward St', '', 3.77, 0, -0.002, 0, 0, 97, 0],
  [-988.73, 'Dundas St W', 'Dundas St E', 6.31, 6.31, 0.004, 0.009, 1, 111, 103],
  [-1060.3, '', 'Dundas Sq', 0, 3.3, 0, 0.026, 0, 0, 76],
  [-1169.22, '', '', 0, 0, 0, 0, 1, 0, 0],
  [-1251.46, '', 'Shuter St', 0, 4.7, 0, 0.009, 1, 0, 98],
  [-1443.39, 'Queen St W', 'Queen St E', 6.7, 6.7, 0.011, 0.004, 1, 114, 105],
];
export const intersections = raw.map(([y, west, east, l, r, sl, sr, lights, a, b]) => {
  const [x, w] = profile(y);
  return {
    x,
    y,
    w,
    lights,
    arms: [
      [-1, west, l, sl, a],
      [1, east, r, sr, b],
    ]
      .filter((t) => t[2])
      .map(([s, name, r, k, length]) => ({ s, name, r, k, length })),
  };
});
// St Joseph changes direction and widens for parking. Fit both sides
// of EOR 18787. The last normal is shared with the return survey.
const joseph = [
  [1498,138.837829465,145.397829465], [1489,136.1919,146.9987],
  [1480,136.986,148.2549], [1475,137.8289,149.053],
  [1467,139.5201,150.8705], [1463.068784,140.4252,151.7709],
];
function josephEdge(x,k) {
  let i=1;
  while (i<joseph.length-1 && x<joseph[i][0]) i++;
  const a=joseph[i-1], b=joseph[i];
  return a[k]+(b[k]-a[k])*(x-a[0])/(b[0]-a[0]);
}
import { waltonRadius, waltonCentre } from './walton.js';
function courtBlend(d) {
  // Ease between complete two-metre sections. Reuse the same knots
  // on both sides of the return and in the continuous collision query.
  const step=Math.max(0,Math.min(10,(-d-12)/2));
  const k=Math.floor(step), t=step-k;
  const f=n=>n*n*(30-2*n)/1000;
  return (1-t)*f(k)+t*f(k+1);
}
const transfer=new Map([
  ['Wellesley St W',baySurvey.mouths[3]],['St Mary St',baySurvey.mouths[4]],['Charles St W',baySurvey.mouths[5]],
  ['Breadalbane St',baySurvey.mouths[2]],['Grosvenor St',baySurvey.mouths[0]],['Grenville St',baySurvey.mouths[1]]
]);
export function pairedJunction(j) {
  return j.y===-210.27||j.y===-224.84||j.y===-315.05||j.y===-326.7;
}
export function armRadius(j,a,d) {
  const end=transfer.get(a.name);
  if(end)return a.r+((end[3]-end[2])/2-a.r)*Math.min(1,Math.max(0,(-d-12)/(j.x-end[1]-12)));
  if(a.name==='Wood St'&&d>64)return a.r-(a.r-4.215)*Math.min(1,(d-64)/29);
  if(a.name==='Alexander St'&&d>82)return a.r-(a.r-3.53)*Math.min(1,(d-82)/10);
  if (j.y===-715.6 && d< -12) return a.r+(waltonRadius-a.r)*courtBlend(d);
  const x=j.x+d;
  if (j.y===140.8 && d<0 && x<1498)
    return (josephEdge(x,2)-josephEdge(x,1))/2;
  return a.r;
}
export function armY(j, arm, d) {
  const end=transfer.get(arm.name);
  if(end)return j.y+((end[2]+end[3])/2-j.y)*d/(end[1]-j.x);
  if (j.y===-715.6 && d< -12) return j.y+d*arm.k+(waltonCentre-j.y+32*arm.k)*courtBlend(d);
  if (j.y===140.8 && d<0 && j.x+d<1498)
    return (josephEdge(j.x+d,2)+josephEdge(j.x+d,1))/2;
  if (d > 0) {
    // At the ravine Aylmer swings to the south. Baxter ends at the
    // service drive, on the west side of the subway cutting.
    if (j.y === 1246.63 && d > 53) return j.y + 3.498 - .122 * (d - 53) - .0049 * Math.max(0, d - 80) ** 2;
    if (j.y === 931.23 && d > 24) return j.y - 6.72 - Math.min(15, d - 24) * 0.51 - Math.max(0, d - 39) * 0.853;
    if (j.y === 447.47 && d > 8) return j.y - 4.36 - Math.min(6, d - 8) * 0.215;
    if (j.y === -402.48 && d > 9) return j.y - 2.61 - (d - 9) * 0.312;
    if (j.y === -988.73 && d > 40)
      return j.y + 0.36 - 0.0151 * Math.min(21, d - 40) ** 2 - 0.666 * Math.max(0, d - 61);
  }
  if (d < -44 && j.y === 931.23) return j.y + 12.41 - (d + 44) * 0.38256;
  return j.y + d * arm.k;
}
// Length is the end of the last measured bay. The rendered arm owns
// the short normal transition beyond it as well. Use the same endpoint
// for geometry, collision, height queries and the inspection routes.
export function armTaper(j,a) {
  const end=transfer.get(a.name);
  if(end)return j.x-end[1]-a.length;
  if(a.name==='Alexander St'||a.name==='Wood St')return 2;
  if (j.y===-715.6 && a.s<0) return 2;
  if (j.y===140.8 && a.s<0) return 1.685;
  if ((j.y===-988.73 && a.s>0)||j.y===-1443.39||a.name==='Gould St') return 0;
  const d=a.s*a.length;
  return Math.min(8,1.58+1.25*Math.abs(armY(j,a,d)-armY(j,a,d-4*a.s)));
}
export function armContains(j,a,x,y,extra=0) {
  const d=x-j.x,s=d*a.s;
  if (s<0||s>a.length+8)return false;
  if (s>a.length && s>a.length+armTaper(j,a)+.0002)return false;
  return Math.abs(y-armY(j,a,d))<=armRadius(j,a,d)+extra;
}
export const bloorGap = (y) => y >= 607.75 && y <= 645.75;
export function branch(x, y, extra = 0) {
  for (const j of intersections) {
    if (Math.abs(y - j.y) > 67) continue;
    for (const arm of j.arms) if (armContains(j,arm,x,y,extra)) return true;
  }
  return false;
}
export function roadHeight(y) {
  return rise(y) + 0.065 + 0.068 * Math.max(0, Math.min(1, (23 - Math.abs(y - 626.75)) / 4));
}
const labels = {
  'Walker Ave': '沃克大道',
  'Alcorn Ave': '奥尔康大道',
  'Shaftesbury Ave': '沙夫茨伯里大道',
  'Birch Ave': '白桦大道',
  'Scrivener Sq': '斯克里夫纳广场',
  'Marlborough Ave': '马尔伯勒大道',
  'Price St': '普赖斯街',
  'Macpherson Ave': '麦克弗森大道',
  'Rowanwood Ave': '罗恩伍德大道',
  'Roxborough St W': '罗克斯伯勒西街',
  'Roxborough St E': '罗克斯伯勒东街',
  'Gibson Ave': '吉布森大道',
  'Ramsden Park Lane': '拉姆斯登公园巷',
  'Crescent Rd': '新月路',
  'Basil Johnston Ter': '巴西尔约翰斯顿台',
  'Belmont St': '贝尔蒙特街',
  'Aylmer Ave': '艾尔默大道',
  'Baxter St': '巴克斯特街',
  'Frichot Ave': '弗里肖大道',
  'Scollard St': '斯科拉德街',
  'Collier St': '科利尔街',
  'Yorkville Ave': '约克维尔大道',
  'Asquith Ave': '阿斯奎斯大道',
  'Cumberland St': '坎伯兰街',
  'Hayden St': '海登街',
  'St Mary St': '圣玛丽街',
  'Isabella St': '伊莎贝拉街',
  'Irwin Ave': '欧文大道',
  'Gloucester St': '格洛斯特街',
  'St Joseph St': '圣约瑟夫街',
  'Dundonald St': '邓唐纳德街',
  'Breadalbane St': '布雷达尔班街',
  'Maitland St': '梅特兰街',
  'Grosvenor St': '格罗夫纳街',
  'Alexander St': '亚历山大街',
  'Grenville St': '格伦维尔街',
  'Wood St': '伍德街',
  'Walton St': '沃尔顿街',
  'Elm St': '榆树街',
  'Gould St': '古尔德街',
  'Edward St': '爱德华街',
  'Dundas Sq': '登打士广场街',
  'Shuter St': '舒特街',
  'Summerhill Ave': '夏山大道',
  'Davenport Rd': '达文波特路',
  'Church St': '教堂街',
  'Charles St E': '查尔斯东街',
  'Charles St W': '查尔斯西街',
  'Wellesley St E': '韦尔斯利东街',
  'Wellesley St W': '韦尔斯利西街',
  'College St': '学院街',
  'Carlton St': '卡尔顿街',
  'Gerrard St E': '杰勒德东街',
  'Gerrard St W': '杰勒德西街',
  'Dundas St E': '登打士东街',
  'Dundas St W': '登打士西街',
  'Queen St E': '皇后东街',
  'Queen St W': '皇后西街',
};
export { labels as yongeLabels };
export function yongeStreets() {
  const roads = [['央街 · Yonge Street', 10, axis.map(([y, x]) => [x, y])]];
  for (const j of intersections)
    for (const a of j.arms) {
      if (!a.name) continue;
      const points = [];
      for (let d = 0; d <= a.length; d += 3)
        points.push([+(j.x + a.s * d).toFixed(2), +armY(j, a, a.s * d).toFixed(2)]);
      roads.push([labels[a.name] ? labels[a.name] + ' · ' + a.name : a.name, a.r + 3.25, points]);
    }
  return roads;
}

// Through-road equipment and markings stop before the *entire* skew
// crossing, not the centre station of a stripe. The .11 m allowance
// is measured beyond the 4.51 m stop bar or 2.96 m crosswalk edge.
export function clearApproach(a,b) {
  const mid=(a+b)/2;
  for (const j of intersections) {
    if (Math.abs(j.y-mid)>32) continue;
    if (Math.abs(j.y-mid)<Math.max(2,...j.arms.map(q=>q.r))+5.38) return [a,a];
    if (!j.lights) continue;
    const s=mid>j.y?1:-1;
    for (const side of [-1,1]) {
      const arm=j.arms.find(q=>q.s===side);
      const radius=arm?.r??j.arms[0]?.r??0;
      for(const d of [0,.5*j.w,j.w]) {
        const centre=arm?armY(j,arm,d*side):j.y;
        const edge=centre+s*(radius+(side===-s?4.62:3.07));
        if(s>0) a=Math.max(a,edge);
        else b=Math.min(b,edge);
      }
    }
  }
  return [a,Math.max(a,b)];
}
