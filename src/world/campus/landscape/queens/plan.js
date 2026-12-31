// Campus grid. Plate 22 of the 2025 City workshop is the existing park.
// These are the permanent paths, excluding the temporary TTC work compound.
export const plaza = [937.55, 137.36, 15.94, 25.46];
export const fountain = [915.86, 46.14];
export const gateway = [847.45, 224.73];
export const paths = [
  [6.55, [937.65, 158], [938.91, 242.6], [939.51, 264.7], [940, 294]],
  [3.42, [850, 228], [871, 235], [927, 242.1], [938.9, 242.6], [982.1, 237.54], [1023.4, 275.2]],
  [3.33, [852.55, 218.56], [904.53, 175.81], [928.1, 155.61]],
  [3.48, [946.85, 155.61], [982.1, 237.54]],
  [3.87, [853.18, 104.78], [895.8, 124.63], [922.32, 136.91]],
  [4.3, [952.53, 137.54], [1016.96, 140.26], [1039.35, 140.07]],
  [3.64, [882.78, 24.99], [896.12, 61.75], [925.64, 120.82]],
  [3.67, [948.19, 118.08], [984.22, 69.35], [1035.34, 21.26]],
  [2.18, [914.81, 45.79], [901, 42.6], [892.8, 46.54]],
];
// The Veterans' Memorial sits between the two branches of the SW walk.
// On the east the hexagon promenade continues past the previous map cut.
export const southPaths = [
  [3.65, [940.05, -173.8], [941.41, -286.95]],
  [3.42, [872.85, -191.25], [918, -213.98], [940.55, -204.97]],
  [3.35, [884.86, -196.69], [926.1, -223], [934.58, -229.17], [941.05, -231.86]],
  [
    3.72,
    [883.66, -251.18],
    [940.66, -231.64],
    [962.8, -228.22],
    [976, -223.42],
    [999.04, -219.93],
    [1029.8, -219.29],
    [1043.6, -218.24],
  ],
  [2.13, [878.04, -143.15], [939.55, -142.24], [1008.94, -141.48]],
  [3.54, [1010.45, -176.25], [1010.32, -140], [1009.37, -94.9], [1009.32, -45.15], [1025.88, -12]],
  [3.18, [875.2, -139.2], [874.86, -90.2], [873.92, -46.15], [864.23, -10]],
];

const distance = (x, y, a, b) => {
  const u = b[0] - a[0],
    v = b[1] - a[1];
  const s = Math.max(0, Math.min(1, ((x - a[0]) * u + (y - a[1]) * v) / (u * u + v * v)));
  return Math.hypot(x - a[0] - s * u, y - a[1] - s * v);
};
export function clearing(x, y, pad = 0) {
  if (x < 845 || x > 1045 || y > 310 || y < -302) return false;
  if (y > 0) {
    const [cx, cy, rx, ry] = plaza;
    if (
      Math.hypot((x - cx) / (rx + pad), (y - cy) / (ry + pad)) < 1.03 ||
      Math.hypot(x - fountain[0], y - fountain[1]) < 9.5 + pad ||
      Math.hypot(x - gateway[0], y - gateway[1]) < 13.95 + pad ||
      Math.hypot(x - 1035, y - 21) < 7.95 + pad ||
      (y > 4 && y < 115 && Math.abs(x - 937.9) < 10.4 + pad) ||
      (y > 289 && Math.abs(x - 940) < 9.8 + pad)
    )
      return true;
  } else {
    if (
      (x > 895 && x < 920 && y > -139 && y < -109) ||
      (y < -164 && y > -285 && Math.abs(x - 940.7) < 11.2 + pad) ||
      (y < -188 && y > -223 && x > 886 && x < 920) ||
      (y < -137 && y > -183 && Math.abs(x - 940) < 35 + pad) ||
      (y < -282 && Math.abs(x - 941.2) < 15.8 + pad)
    )
      return true;
  }
  for (const [, a, ...rest] of y > 0 ? paths : southPaths) {
    let prev = a;
    for (const b of rest) {
      if (distance(x, y, prev, b) < (a[0] === 937.65 ? 4.8 : 2.24) + pad) return true;
      prev = b;
    }
  }
  return false;
}
// Keep the stock and species but move trunks occupying a monument, path,
// or the actual flower beds. A fixed set of open verges avoids grid rows.
const verges = [
  [878, 46],
  [879, 59],
  [884, 69],
  [891, 78],
  [881, 87],
  [870, 76],
  [902, 97],
  [886, 99],
  [869, 101],
  [877, 130],
  [896, 150],
  [910, 166],
  [864, 147],
  [881, 163],
  [874, 182],
  [895, 194],
  [865, 201],
  [878, 215],
  [889, 219],
  [904, 225],
  [895, 248],
  [916, 256],
  [900, 267],
  [914, 281],
  [921, 293],
  [962, 291],
  [979, 279],
  [997, 264],
  [967, 258],
  [951, 264],
  [956, 278],
  [982, 223],
  [996, 211],
  [1027, 236],
  [982, 182],
  [1014, 184],
  [1006, 159],
  [976, 157],
  [968, 129],
  [982, 113],
  [1003, 128],
  [1026, 119],
  [1023, 91],
  [1007, 82],
  [1014, 66],
  [1025, 50],
  [1028, 36],
  [993, 34],
  [982, 51],
  [964, 67],
  [955, 31],
  [953, 45],
  [902, 33],
  [884, 39],
];
const southVerge = [
  [1004, -202],
  [1010, -209],
  [1021, -199],
  [996, -207],
  [991, -197],
  [985, -214],
  [977, -208],
  [974, -215],
  [999, -230],
  [990, -233],
  [981, -237],
  [972, -235],
  [972, -246],
  [961, -254],
  [969, -265],
  [956, -269],
  [904, -245],
  [895, -238],
  [910, -255],
  [915, -270],
  [922, -275],
  [890, -218],
  [901, -226],
  [885, -206],
  [894, -154],
  [878, -160],
  [881, -169],
  [984, -158],
  [997, -154],
  [996, -144],
];
export function parkPlantings(rows) {
  const occupied = rows.filter(
    ([t, x, y]) => t <= 2 && x > 840 && x < 1050 && y < 319 && y > -320 && !clearing(x, y, 0.75),
  );
  for (const p of rows) {
    const [t, x, y] = p;
    if (t > 7 || !clearing(x, y, 0.75)) continue;
    if (t > 2) {
      // The old shrub strips inside hardscape are replanted beside it.
      const sign = x < 938 ? -1 : 1;
      if (y > 0) p.splice(1, 2, 938 + sign * (y > 164 ? 8 : 21), y);
      else p.splice(1, 2, 941 + sign * 16, y);
      continue;
    }
    const sites = y > 0 ? verges : southVerge;
    let best = null,
      score = Infinity;
    for (const [a, b] of sites) {
      if (clearing(a, b, 1.2) || occupied.some((r) => Math.hypot(a - r[1], b - r[2]) < 2.46)) continue;
      const d = Math.hypot(a - x, b - y);
      if (d < score) {
        score = d;
        best = [a, b];
      }
    }
    if (!best) {
      // Remaining young trees take the spare verge between mature crowns.
      for (const [a, b] of sites)
        for (const [dx, dy] of [
          [-3, 2.8],
          [3.6, -1.8],
          [-0.5, -4.3],
          [5.5, 2.7],
        ]) {
          const u = a + dx,
            v = b + dy;
          if (clearing(u, v, 1.2) || occupied.some((r) => Math.hypot(u - r[1], v - r[2]) < 2.38)) continue;
          const d = Math.hypot(u - x, v - y);
          if (d < score) {
            score = d;
            best = [u, v];
          }
        }
    }
    if (!best) throw Error('No clear verge for park tree ' + [x, y]);
    p.splice(1, 2, ...best);
    occupied.push(p);
  }
  // Keep the College Street landing and the observatory's front walk clear.
  for (const p of rows) {
    const [t, x, y] = p;
    if (t <= 2 && x > 863.72 && x < 871.23 && y < -46 && y > -116) p[1] = 860.17;
    if (t === 1 && y < -165 && y > -303 && Math.abs(x - 940.81) > 10.5 && Math.abs(x - 940.81) < 21 && p[6] > 5.8)
      p[6] = Math.min(21.6, Math.max(p[6], p[6] * 1.23 + 3.1));
    if (Math.hypot(x - 660.448, y + 305.673) < 0.08) p[2] = -301.87;
    if (Math.hypot(x - 707.073, y + 392.67) < 0.08) p[1] = 700.62;
    if (Math.hypot(x - 704.484, y + 382.835) < 0.08) p[1] = 700.96;
    if (Math.hypot(x - 705, y - 56.405) < 0.08) p[2] = 59.66;
    if (Math.hypot(x - 716.49, y - 56.63) < 0.08) p[2] = 60.185;
    if (Math.hypot(x - 718.434, y - 53.832) < 0.08) p.splice(1, 2, 716.08, 57.57);
  }
  // The two groups framing the south view are mature trees in the existing
  // conditions photographs (City, November 2025, pp 82 & 85). Keep the
  // occasional young specimen. Crown heights are estimates, not a new survey.
  for (const p of rows) {
    const [t, x, y] = p;
    if (t !== 1 || y < 8 || y > 287 || x < 858 || x > 1020) continue;
    const d = Math.abs(x - 938);
    const flank = (y < 163 && d > 13 && d < 51) || (y >= 163 && d > 6 && d < 19);
    if (flank && p[6] > 6.7) p[6] = Math.max(p[6], Math.min(22.1, 6.9 + p[6] * 1.13));
  }
  // The older survey located the trunks on a narrower cross section.
  // 2025 City orthophoto: keep the service court and the ten
  // parking bays clear. Move each complete source record, including
  // its root collar, guard, collision box and any retained grate.
  const courtVerges=[
    [173.7394,-323.9144,173.038,-319.366], // University Station
    [211.4001,-311.5209,213.595,-308.059],
    [195.0637,-307.3065,191.286,-309.094],
    [198.5862,-297.9546,191.369,-300.285],
    [349.4709,-319.4855,354.381,-319.462], // 215 Huron east lawn
  ];
  // Move each whole planting record before the grates, pedestrian masks
  // and instances are generated. Keep their order and the crown RNG.
  for (const p of rows) {
    const [kind,x,y]=p;
    if(kind!==1&&kind!==2)continue;
    const verge=courtVerges.find(([u,v])=>Math.abs(x-u)<.01&&Math.abs(y-v)<.01);
    if(verge)p.splice(1,2,verge[2],verge[3]);
    if(x>670&&x<912&&y>-394&&y<-389.45){
      // Stagger the westernmost horse chestnut. A straight shift
      // would put it inside the 2.68 m clearance of the sugar maple.
      if(Math.abs(x-672.3707)<.01&&Math.abs(y+392.8415)<.01)p[1]=675.12;
      const edge=-399.34+(p[1]-947)*.0046+10.12;
      if(y<edge+.72)p[2]=edge+1.14;
    }
    if(y>180&&y<287&&x>1329&&x<1335){
      const west=1342.38-(y-150)*Math.tan(.0237)-8.76/Math.cos(.0237);
      if(x>=west-.68 && x<west+2.2)p[1]=west-1.13;
    }
  }
  return rows;
}
