import { furnish } from './room-fittings.js';
// West Annex returns. Keep the small wall offsets of the survey: 68A
// sits behind its south neighbour, 74 and 76 differ by 1.39 m, and
// 100/102 share a narrow slot between a pair of brick wings. The
// woodwork and individual grounds are interpretations of these footprints.
import {
  B,
  v,
  Z,
  quad,
  tri,
  rod,
  sash,
  panel,
  oak,
  timber,
  sill,
  white,
  stone,
  iron,
  moss,
  brass,
  band,
  cream,
  redbrick,
  soil,
  lead,
  bronze,
  lamp,
  shingles,
  inscription,
  archCourse,
} from './parts.js';
import { pairDoors, quoin, hood } from './joinery.js';
import { border, shrub, species } from './gardens-detail.js';
import { westLeaf } from './paired-vestibules.js';
function bell(x, y, r, h, top) {
  const at = (j, s, z) =>
    v(x + r * s * Math.cos((j * Math.PI) / 6), y + r * s * Math.sin((j * Math.PI) / 6), z);
  const apex = v(x, y, top);
  for (let j = 0; j < 12; j++) {
    const a = at(j, 1, h),
      b = at(j + 1, 1, h),
      p = at(j, 0.79, h + 0.323),
      q = at(j + 1, 0.79, h + 0.323);
    quad(a, b, q, p, shingles);
    tri(p, q, apex, shingles);
    tri(a, b, v(x, y, h), lead);
    rod(p, apex, 0.028, lead, 4);
    rod(a, b, 0.075, timber, 4);
  }
  rod(apex, v(x, y, top + 0.416), 0.067, lead, 6, 0.011);
}
export function westYards(id, h) {
  switch (id) {
    case 359990:
      bell(-55.713, 1281.443, 2.147, h + 0.063, h + 2.952);
      B(-51.582, 1279.082, h - 0.131, -50.634, 1279.738, h + 3.038, redbrick);
      B(-51.681, 1278.977, h + 2.744, -50.561, 1279.821, h + 2.903, band);
      shrub(-59.786,1279.408,species.Yew,1.08,1.207,.152);
      shrub(-60.727,1279.57,species.Lily,.766,.818,.151);
      shrub(-61.509,1279.237,species.Hosta,.762,.708,.15);
      shrub(-62.84,1279.618,species.Hydrangea,1.273,1.087,.153);
      break;
    case 357523:
      bell(4.328, 1063.473, 2.722, h + 0.079, h + 2.804);
      border([8.621,1062.072],[8.783,1064.135],species.Yew,1.086,1.011,1.197);
      border([8.647,1064.543],[8.798,1066.236],species.Hosta,.769,.92,.708);
      border([8.869,1067.175],[8.558,1069.352],species.Hydrangea,.986,1.134,.87);
      border([9.784,1062.236],[9.915,1064.539],species.Spirea,.871,1.087,.841);
      border([9.683,1066.713],[9.742,1068.331],species.Box,.926,.953,.723);
      break;
    case 357786:
      B(12.248,1414.069,.134,13.241,1417.977,.228,band);
      B(12.341,1414.173,.218,13.156,1417.878,.239,stone);
      border([12.71,1414.399],[12.711,1415.904],species.Hosta,.782,.836,.583,.239);
      border([12.754,1416.108],[12.748,1417.79],species.Spirea,.843,.994,.927,.239);
      break;
    case 357806:
      B(15.681,1449.199,.107,15.812,1453.076,.261,band);
      B(15.664,1449.199,.258,15.834,1453.076,.306,sill);
      border([15.391,1449.352],[15.292,1450.612],species.Sedge,.607,.711,.759);
      break;
    case 357728:
      border([12.163, 1078.417], [12.163, 1084.841], species.Hydrangea, 1.122, 1.193, 1.238);
      break;
    case 357986:
      border([-24.832, 1029.748], [-24.832, 1032.917], species.Spirea, 0.856, 1.121, 0.981);
      break;
    case 357973:
      B(-27.765, 1034.982, 0.171, -26.913, 1038.481, 0.352, band);
      B(-27.689,1035.079,.346,-26.991,1038.39,.404,soil);
      for(const [x,y,k,s]of [[-27.337,1035.45,'Lily',.927],[-27.494,1036.095,'Sedge',.591],
        [-27.228,1036.816,'Spirea',1.113],[-27.425,1037.526,'Violet',.677],[-27.28,1038.106,'Lily',.714]])
        shrub(x,y,species[k],s,s,.404,x+y);
      break;
    case 359960:
      border([13.81, 1089.027], [13.81, 1092.636], species.Hydrangea, 0.929, 0.942, 1.139);
      shrub(12.891,1098.804,species.Yew,1.111,1.293,.157);
      shrub(12.819,1099.831,species.Hosta,.897,.637,.155);
      shrub(13.054,1100.668,species.Spirea,1.111,.838,.159);
      shrub(12.871,1101.51,species.Box,.917,.89,.151);
      break;
    case 359959:
      B(12.277, 1170.422, 0.096, 13.753, 1174.982, 0.34, band);
      B(12.366,1170.543,.325,13.67,1174.871,.393,soil);
      for(const [x,y,k,w,h] of [
        [12.901,1171.029,'Hydrangea',1.137,1.009],[13.358,1171.855,'Hosta',.677,.51],
        [12.77,1172.431,'Spirea',.964,.875],[13.341,1173.193,'Violet',.619,.439],
        [12.964,1174.136,'Box',1.183,1.055],
      ])shrub(x,y,species[k],w,h,.393,y*.441);
      break;
    case 357561:
      border([12.82, 1180.444], [12.82, 1183.849], species.Box, 1.02, 1.017, 1.114);
      break;
    case 357560:
      B(12.302,1205.081,.103,13.346,1208.257,.207,soil);
      for(const [x,y,k,w,h]of [[12.701,1205.456,'Sedge',.659,.701],[13.014,1206.076,'Spirea',.974,.928],
        [12.581,1206.783,'Violet',.647,.476],[12.963,1207.692,'Hosta',1.069,.739]])
        shrub(x,y,species[k],w,h,.207,y);
      break;
    case 357506:
      B(-56.907, 1342.271, 0.11, -55.145, 1348.228, 0.191, band);
      border([-56.071, 1342.542], [-56.071, 1348.025], species.Yew, 1.028, 1.161, 1.207);
      border([-56.272, 1334.032], [-56.272, 1338.978], species.Spirea, 1.128, 1.035, 1.087);
      break;
  }
}
export function corner70(w, h) {
  const x = w * 0.5,
    r = x - 0.128;
  B(-0.016, -0.077, 0.121, w + 0.012, 0.026, 0.978, stone);
  for (let i = 0; i < 3; i++) {
    const z = 0.922 + ((h - 0.922) * i) / 3,
      t = 0.922 + ((h - 0.922) * (i + 1)) / 3;
    panel(0, x - r, 0, z, t, redbrick);
    panel(x + r, w, 0, z, t, redbrick);
    panel(x - r, x + r, 0, z, z + 0.471, redbrick);
    panel(x - r, x + r, 0, t - 0.468, t, redbrick);
    sash(x - r, x + r, 0, z + 0.471, t - 0.468, r > 0.752 ? 2 : 1, timber);
    furnish((w<1.7?'HLS':'TRV')[i],x-r,x+r,0,z+.471,t-.468);
    B(-0.039, -0.161, z - 0.081, w + 0.071, 0.093, z + 0.087, band);
    B(x - r - 0.061, -0.096, z + 0.359, x + r + 0.064, 0.084, z + 0.471, sill);
  }
  B(-0.094, -0.244, h - 0.176, w + 0.093, 0.109, h + 0.024, timber);
}
function beam(x, left, right, z, d, t) {
  B(left, -d - 0.116, z - 0.135, right, 0.086, z, t);
  B(left - 0.053, -d - 0.159, z, right + 0.06, 0.074, z + 0.079, lead);
  for (const a of [left + 0.098, right - 0.098])
    rod(v(a, 0.05, z - 0.723), v(a, -d + 0.048, z - 0.139), 0.048, t, 4);
  B(x - 0.156, -d * 0.692, z - 0.183, x + 0.156, -d * 0.514, z - 0.129, lamp);
}
export function walmerPorch(id, x, w, z, h, number) {
  const r = Math.min(w * 0.35, 0.635),
    t = z + Math.min(h - 0.21, 2.39);
  if (id === 357986) {
    pairDoors(x, r * 2, z, t - z, 0.391, timber, cream);
    for (const a of [x - r - 0.099, x + r + 0.099])
      quoin(a - 0.094, a + 0.094, 0, z, t + 0.185, band, 6, 0.139);
    beam(x, x - r - 0.222, x + r + 0.222, t + 0.168, 0.564, timber);
    inscription('68', x - 0.14, 0.086, t - 0.297, 0.28, 0.158, brass);
  } else if (id === 357973) {
    westLeaf(x, r, z, t, '68A', 0.588, oak, 0.241);
    // 68A occupies a much deeper slot than 68. Give its recessed
    // fanlight a copper brow, with a turned lip and wall returns.
    hood(
      x,
      -0.318,
      t - 0.124,
      r + 0.198,
      0.395,
      [
        [0, 0.261],
        [0.103, 0.277, lead],
        [0.168, 0.196, band],
      ],
      15,
    );
    B(x - r - 0.19, -0.344, t - 0.22, x + r + 0.19, 0.137, t - 0.097, timber);
    for (const a of [x - 0.714, x + 0.711]) {
      B(a - 0.084, -0.396, z + 1.297, a + 0.084, -0.271, z + 1.724, iron);
      B(a - 0.074, -0.437, z + 1.358, a + 0.079, -0.327, z + 1.644, lamp);
      for (const b of [z + 1.329, z + 1.632]) B(a - 0.105, -0.449, b, a + 0.104, -0.31, b + 0.057, brass);
    }
    B(x - r + 0.109, 0.116, z + 0.428, x + r - 0.108, 0.427, z + 0.525, oak);
    B(x - 0.187, 0.291, z + 0.665, x + 0.224, 0.477, z + 0.759, brass);
    panel(x - 0.145, x + 0.184, 0.287, z + 0.691, z + 0.719, iron);
    for (const a of [x - 0.092, x + 0.264]) B(a - 0.019, 0.331, z + 1.072, a + 0.019, 0.447, t - 0.392, oak);
    B(x - r + 0.223, 0.234, z + 0.798, x - r + 0.427, 0.478, z + 1.277, bronze);
    for (const q of [z + 0.862, z + 1.195])
      B(x - r + 0.301, 0.154, q, x - r + 0.347, 0.386, q + 0.047, brass);
    B(x - r + 0.291, 0.116, z + 0.849, x - r + 0.359, 0.167, z + 1.241, brass);
    for (const u of [x - r - 0.134, x + r + 0.134]) {
      B(u - 0.086, -0.333, z, u + 0.086, 0.226, t + 0.036, sill);
      B(u - 0.105, -0.378, z, u + 0.105, 0.064, z + 0.507, band);
    }
  } else if (id === 357728) {
    westLeaf(x, r, z, t, '72', 0.291, moss, -0.246);
    hood(
      x,
      -0.079,
      t - 0.393,
      r - 0.051,
      0.426,
      [
        [0, 0.017],
        [0.072, 0.173, cream],
        [0.157, 0.139, band],
        [0.189, 0.041, stone],
      ],
      14,
    );
    for (const u of [x - r - 0.019, x + r + 0.019])
      B(u - 0.061, -0.178, z, u + 0.061, 0.141, t - 0.331, sill);
  } else if (id === 359990) {
    pairDoors(x, r * 2, z, t - z, 0.316, timber, oak);
    for (const u of [x - r - 0.151, x + r + 0.151])
      quoin(u - 0.139, u + 0.139, 0, z, t + 0.166, band, 6, 0.203);
    beam(x, x - r - 0.304, x + r + 0.304, t + 0.153, 0.831, stone);
    inscription('51', x - 0.144, 0.087, t - 0.278, 0.288, 0.122, brass);
  } else if (id === 359959) {
    westLeaf(x, r, z, t, '94', 0.311, moss, 0.221);
    B(x - 0.992, -1.503, t - 0.126, x + 0.992, -1.249, t + 0.134, moss);
    B(x - 0.994, -1.552, t + 0.076, x + 0.994, -1.352, t + 0.139, cream);
    for (let j = 0; j < 8; j++)
      panel(x - 0.862 + j * 0.226, x - 0.756 + j * 0.226, -1.505, t - 0.104, t + 0.054, oak);
    for (const a of [x - 0.831, x + 0.831]) {
      B(a - 0.129, -1.318, z - 0.053, a + 0.129, -0.996, z + 0.658, band);
      B(a - 0.162, -1.357, z + 0.637, a + 0.162, -0.974, z + 0.734, stone);
      rod(v(a, -1.153, t - 0.611), v(x + (a - x) * 0.497, -1.153, t - 0.122), 0.058, moss, 4);
    }
  } else if (id === 359960) {
    // 74 projects 1.395 m beyond 76. Two independent porches work here,
    // in contrast with the single 2.59 m slot at 100–102.
    const south = number === '74',
      top = t + 0.177;
    if (south) westLeaf(x, r, z, t, '74', 0.344, moss, -0.191);
    else {
      pairDoors(x, 2 * r, z, t - z, 0.441, timber, oak);
      inscription('76', x - 0.143, 0.093, t - 0.297, 0.286, 0.147, cream);
    }
    for (const u of [x - r - 0.117, x + r + 0.117]) {
      B(u - 0.066, -0.223, z, u + 0.066, 0.079, t + 0.028, timber);
      B(u - 0.093, -0.263, t - 0.133, u + 0.093, 0.089, t + 0.019, oak);
    }
    B(x - 0.965, -1.283, top - 0.151, x + 0.965, 0.042, top, oak);
    B(x - 1.021, -1.374, top, x + 1.021, 0.092, top + 0.067, lead);
    for (const s of [-1, 1]) {
      const u = x + s * 0.802;
      B(u - 0.118, -1.21, z, u + 0.118, -0.976, z + 0.596, redbrick);
      B(u - 0.144, -1.242, z + 0.575, u + 0.144, -0.953, z + 0.675, stone);
      rod(v(u, -1.092, z + 0.656), v(u, -1.092, top - 0.161), 0.079, cream, 8, 0.062);
      B(u - 0.097, -1.205, top - 0.259, u + 0.098, -0.977, top - 0.135, cream);
      for (let j = 0; j < 5; j++) {
        const y = -0.913 + j * 0.166;
        B(u - 0.024, y, z + 0.233, u + 0.024, y + 0.044, z + 0.839, south ? moss : oak);
      }
      for (const q of [0.188, 0.821]) B(u - 0.051, -1.056, z + q, u + 0.051, 0.045, z + q + 0.063, timber);
    }
    B(x - 0.105, -0.816, top - 0.206, x + 0.115, -0.582, top - 0.131, lamp);
    for (const u of [x - 0.661, x - 0.211, x + 0.213, x + 0.653])
      B(u - 0.039, -1.317, top - 0.183, u + 0.04, -1.22, top + 0.012, timber);
  } else if (id === 357561) {
    if (number === '96') westLeaf(x, r, z, t, number, 0.197, timber, -0.241);
    else {
      pairDoors(x, 2 * r, z, t - z, 0.364, iron, cream);
      inscription(number, x - 0.124, 0.078, t - 0.281, 0.248, 0.126, cream);
      for (const a of [x - r - 0.122, x + r + 0.122])
        quoin(a - 0.093, a + 0.093, 0, z, t + 0.068, sill, 6, 0.128);
    }
    if (number === '96') {
      const c = x + w * 0.5;
      B(x - 1.11, -1.501, t + 0.197, x + w + 1.11, -1.137, t + 0.397, oak);
      B(x - 1.154, -1.571, t + 0.391, x + w + 1.178, 0.122, t + 0.491, shingles);
      for (const u of [x - 0.878, c, x + w + 0.878])
        B(u - 0.065, -1.291, z - 0.056, u + 0.065, -1.093, t + 0.278, timber);
      for (const side of [-1, 1])
        rod(v(c, -1.269, t - 0.336), v(c + 0.541 * side, -1.269, t + 0.184), 0.052, timber, 4);
    }
  } else if (id === 357560) {
    const south = number === '100',
      top = t + 0.103;
    westLeaf(x, r, z, t, number, 0.312, south ? timber : iron, south ? -0.124 : 0.124);
    // The slot shares one lintel, soffit and stair partition. The
    // nosings and rise remain tied to the two separate access paths.
    for (const u of [x - r - 0.062, x + r + 0.062]) B(u - 0.053, -0.14, z, u + 0.053, 0.144, t + 0.019, lead);
    if (south) {
      const c = x + w * 0.5,
        l = c - w + 0.019,
        b = c + w - 0.019;
      B(l, -1.187, top - 0.082, b, 0.076, top + 0.039, timber);
      B(l - 0.046, -1.21, top + 0.021, b + 0.057, 0.099, top + 0.113, lead);
      for (const p of [l + 0.051, b - 0.051]) {
        B(p - 0.047, -1.159, z, p + 0.05, -1.056, top, iron);
        rod(v(p, -1.108, top - 0.424), v(p, -0.58, top - 0.097), 0.037, iron, 5);
      }
      B(c - 0.044, -1.161, z, c + 0.044, 0.043, z + 0.881, redbrick);
      B(c - 0.068, -1.179, z + 0.872, c + 0.068, 0.063, z + 0.942, sill);
      B(c - 0.05, -0.086, z + 0.94, c + 0.052, 0.18, t + 0.001, lead);
      B(c - 0.027, -1.165, z + 0.934, c + 0.024, -1.073, top, iron);
      for (const u of [c - 0.651, c + 0.651])
        B(u - 0.264, -0.864, top - 0.108, u + 0.262, -0.751, top - 0.073, lamp);
    }
  } else if (id === 357506 && number === '65') {
    pairDoors(x, r * 2, z, t - z, 0.422, oak, timber);
    B(x - 0.766, -0.291, t - 0.068, x + 0.769, 0.049, t + 0.155, timber);
    inscription('65', x - 0.155, -0.306, t - 0.031, 0.31, 0.132, sill);
    for (const u of [x - 0.683, x + 0.685]) B(u - 0.064, -0.248, z, u + 0.064, 0.091, t, sill);
  } else if (id === 357506 && number === '63') {
    westLeaf(x, r, z, t, '', 0.371, iron, -0.194);
    for (const u of [x - r - 0.194, x + r + 0.194])
      quoin(u - 0.122, u + 0.122, 0, z, t + 0.022, stone, 6, 0.198);
    B(x - r - 0.373, -0.321, t + 0.052, x + r + 0.373, 0.128, t + 0.184, sill);
    for (const u of [x - 0.899, x + 0.899]) {
      B(u - 0.101, -0.456, z - 0.837, u + 0.101, 0.082, t + 0.069, redbrick);
      B(u - 0.128, -0.488, z - 0.562, u + 0.128, 0.106, z + 0.093, sill);
      B(u - 0.126, -0.502, t - 0.253, u + 0.126, 0.058, t + 0.029, band);
      B(u - 0.089, -0.521, t - 0.583, u + 0.089, -0.422, t - 0.309, lamp);
    }
    B(x - 1.11, -0.589, t - 0.031, x + 1.112, 0.062, t + 0.166, stone);
    B(x - 1.19, -0.665, t + 0.141, x + 1.196, 0.072, t + 0.278, sill);
    B(x - 0.343, -0.638, t - 0.104, x + 0.343, -0.287, t + 0.234, bronze);
    inscription('63', x - 0.174, -0.647, t - 0.066, 0.348, 0.237, cream);
  } else return false;
  return true;
}

// Toronto's 2022 report, backgroundfile-222526 p.17: the simpler 1912
// apartment across from Audley Court has two three-sided bays and corner
// quoins. Use the footprint's four angled returns, not cylinders in front.
export function angledKendal(w, h, m) {
  const dy = (h - 0.64) / 3;
  panel(0, w, 0, 0.082, 0.635, band);
  for (let i = 0; i < 3; i++) {
    const z = 0.64 + dy * i,
      t = z + dy,
      a = z + 0.572,
      b = t - 0.394;
    panel(0, 0.127, 0, z, t, m);
    panel(w - 0.127, w, 0, z, t, m);
    panel(0.127, w - 0.127, 0, z, a, m);
    panel(0.127, w - 0.127, 0, b, t, m);
    sash(0.127, w - 0.127, 0, a, b, 1, timber, !i);
    B(-0.017, -0.147, a - 0.121, w + 0.014, 0.056, a, stone);
    B(0.034, -0.123, b, w - 0.028, 0.061, b + 0.122, band);
    for (const u of [0.074, w - 0.074]) B(u - 0.062, -0.063, a, u + 0.062, 0.098, b, timber);
  }
  B(-0.047, -0.177, h - 0.215, w + 0.045, 0.098, h + 0.221, redbrick);
  B(-0.096, -0.243, h + 0.196, w + 0.077, 0.056, h + 0.331, sill);
}
export function kendalBands(i, w, h) {
  if (i === 6 || i === 12) {
    const u = i === 6 ? w - 0.18 : 0.18;
    quoin(u - 0.232, u + 0.226, 0, 0.151, h - 0.224, sill, 22, 0.106);
  }
  if (i === 2) {
    for (const q of [1.198, 4.185, 7.149]) {
      const a = w / 6;
      B(-0.078, -0.246, q - 0.089, a - 0.137, 0.053, q + 0.045, stone);
      B(w - a + 0.134, -0.246, q - 0.089, w + 0.078, 0.053, q + 0.045, stone);
    }
    for (const u of [w * 0.248, w * 0.418, w * 0.749]) {
      B(u - 0.601, 0.347, 1.274, u + 0.628, 0.932, 1.537, timber);
      B(u - 0.648, 0.289, 1.517, u + 0.676, 0.949, 1.594, sill);
      for (let j = 0; j < 10; j++)
        panel(u - 0.612, u + 0.611, 0.253, 2.892 - j * 0.101, 2.965 - j * 0.101, cream);
    }
  }
}
// 94's south window of the two in the recessed section. The stone
// backplate must stop at the brick return to the raised porch. At 68A
// the corner sash faces the shorter garden rather than the main stairs.
export function walmerSash(id, i, x, r, l, t) {
  if (id === 359959 && i === 13) {
    if (x < 3) {
      for (const a of [x - r - 0.085, x + r + 0.085]) {
        B(a - 0.059, -0.27, l - 0.131, a + 0.064, 0.077, t + 0.137, moss);
        B(a - 0.096, -0.299, l - 0.152, a + 0.095, 0.043, l + 0.029, stone);
        B(a - 0.092, -0.312, t - 0.107, a + 0.094, 0.052, t + 0.06, band);
      }
      B(x - r - 0.219, -0.34, t + 0.041, x + r + 0.22, 0.059, t + 0.188, sill);
      B(x - r - 0.173, -0.47, l - 0.206, x + r + 0.168, -0.11, l - 0.119, band);
      B(x - r - 0.132, -0.433, l - 0.124, x + r + 0.117, -0.312, l + 0.044, oak);
      for (let j = 0; j < 6; j++)
        panel(x - r + 0.057, x + r - 0.053, 0.284, t - 0.135 - j * 0.12, t - 0.05 - j * 0.12, cream);
      B(x - 0.616, 0.558, l + 0.112, x + 0.64, 0.849, l + 0.18, oak);
      for (const q of [x - 0.384, x + 0.116]) B(q, 0.552, l + 0.186, q + 0.243, 0.732, l + 0.419, sill);
    } else {
      archCourse(x, -0.076, t + 0.034, r + 0.023, 0.166, 0.111, stone, 9);
      B(x - r - 0.138, -0.221, l - 0.114, x + r + 0.139, 0.091, l + 0.008, oak);
      for (const u of [x - r - 0.083, x + r + 0.083]) {
        B(u - 0.046, -0.148, l, u + 0.046, 0.067, t, moss);
        for (let j = 0; j < 10; j++)
          panel(u - 0.067, u + 0.067, -0.151, l + 0.141 * j, l + 0.141 * j + 0.099, oak);
      }
    }
  } else if (id === 357973 && i === 0) {
    if (x < 2) {
      B(x - r - 0.116, -0.261, l - 0.143, x + r + 0.119, 0.043, l + 0.027, timber);
      for (const a of [x - r - 0.094, x + r + 0.094])
        B(a - 0.071, -0.193, l, a + 0.073, 0.087, t + 0.087, oak);
      for (let j = 0; j < 8; j++) {
        const u = x - r + 0.08 + (j * (r * 2 - 0.16)) / 8;
        B(u, 0.22, l + 0.027, u + 0.052, 0.242, t - 0.071, band);
      }
      B(x - r - 0.103, -0.218, t + 0.064, x + r + 0.103, 0.047, t + 0.213, lead);
    } else {
      const z = l + (t - l) * 0.561;
      for (const u of [x - 0.229, x + 0.226]) B(u - 0.017, -0.073, z, u + 0.018, 0.112, t, brass);
      B(x - r - 0.106, -0.17, z - 0.031, x + r + 0.116, 0.105, z + 0.037, timber);
    }
  }
}
