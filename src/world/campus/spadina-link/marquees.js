// Address work from the Chinatown BIA directory signs, the record shop's
// Destination Toronto photo, Crimson Teas' cedar fascia and the Golden Iron
// security-shutter installation photo. Drawn in the local sign face, not decals.
import {
  B,
  panel,
  ellipse,
  paint,
  lit,
  wall,
  cream,
  ink,
  iron, lead, zinc, satin,
  brass,
  maple,
  oak,
  stile,
  rail,
  casing,
  ring,
  v,
  quad,
  tri,
  line,
  chinese,
} from './detail.js';

function lily(p, z, w, h, m) {
  ellipse(p, -0.327, z, w, h, m, 12);
  tri(v(p, -0.329, z), v(p + w * 0.113, -0.329, z + h * 0.53), v(p + w * 0.431, -0.329, z + h * 0.292), ink);
}
function lilies(x, z, w, h, withTitle) {
  const spots = [
    [-0.398, 0.037, 0.76, 0.336],
    [-0.27, 0.23, 0.67, 0.28],
    [-0.188, -0.236, 0.89, 0.338],
    [-0.082, 0.052, 0.591, 0.264],
    [0.103, 0.206, 0.817, 0.308],
    [0.221, -0.214, 0.76, 0.314],
    [0.316, 0.149, 0.697, 0.327],
    [0.397, -0.139, 0.557, 0.278],
  ];
  // The two panels share the water-lily motif. Carry the stems
  // through the joint instead of duplicating the whole pattern.
  const pads=withTitle?[[-.412,-.143,.421,.223],[-.331,.169,.937,.357],
    [-.147,.113,.422,.181],[.128,.202,.691,.211],[.313,.097,.937,.336],[.415,-.204,.371,.191]]:spots;
  for(const [a,b,d,u]of pads)
    lily(x+a*w,z+b*h,d,u,Math.abs(a)>.23?paint.spruce:paint.leaf);
  for (const [a,b,s]of withTitle?[[-.352,.149,.243],[.279,.074,.161]]:[
    [-0.299, -0.082, 0.239],
    [0.302, 0.103, 0.166],
    [-0.035, 0.082, 0.199],
  ]) {
    const p = x + a * w,
      k = z + b * h;
    for (let i = 0; i < 7; i++) {
      const f = (i * Math.PI * 2) / 7;
      ellipse(p + s * 0.49 * Math.cos(f), -0.333, k + s * 0.343 * Math.sin(f), s * 0.761, s * 0.552, cream, 8);
    }
    ellipse(p, -0.339, k, 0.072, 0.073, paint.yellow, 9);
  }
  if (withTitle) line('RED LOUNGE', x, -0.346, z - 0.214, w * 0.556, 0.18, lit.white, 3);
}
function record(x, z, s) {
  const p = (f, r) =>
    v(x + s * r * Math.cos(f), -0.337, z + s * r * (Math.cos(f) * 0.24 + Math.sin(f) * 0.407));
  for (let j = 0; j < 28; j++) {
    const a = (Math.PI * j) / 14,
      b = a + Math.PI / 14;
    tri(v(x, -0.337, z), p(a, 1), p(b, 1), ink);
    quad(p(a, 0.991), p(b, 0.991), p(b, 1.026), p(a, 1.026), cream);
  }
  for (const [word, u, k, h] of [
    ['PLAY', -0.105, 0.209, 0.153],
    ['DE', 0.02, 0.027, 0.119],
    ['RECORD', 0.103, -0.188, 0.146],
  ]) {
    line(word, x + u, -0.341, z + k, s * 1.21, h, lit.white, 0, 0, 0.174);
  }
}
function bladeLogo(x, z, width, m, stroke) {
  const y = -0.334;
  panel(x - width * 0.381, x + width * 0.381, y - 0.004, z - 0.104, z - 0.082, stroke);
  for (const d of [-1, 1]) {
    quad(
      v(x + d * width * 0.29, y, z - 0.031),
      v(x + d * width * 0.371, y, z + 0.168),
      v(x + d * width * 0.429, y, z + 0.168),
      v(x + d * width * 0.367, y, z - 0.031),
      m,
    );
  }
}
export function addressLettering(q, x, z, w, h) {
  const { no, store, han } = q,
    l = x - w * 0.5,
    r = x + w * 0.5;
  switch (no) {
    case '428':{
      const c=l+.131*w;
      panel(l+.009,r-.009,-.319,z-.44*h,z+.437*h,paint.red);
      ellipse(c,-.339,z+.012,.513,.51,cream,24);
      ring(c,-.352,z+.012,.237,.236,paint.blue,.028,24);
      ellipse(c,-.355,z+.012,.189,.218,paint.red,12);
      line('FURONTO IMPEX',x+w*.103,-.351,z+.079,w*.743,.313,lit.gold,1,.018);
      line('SOUVENIRS',x+w*.084,-.343,z-.195,w*.507,.121,paint.blue,1,.012);
      for(const u of [l+.073,x+.143,r-.076]){
        B(u-.029,-.56,z+.47*h,u+.028,-.056,z+.529*h,iron);
        B(u-.106,-.641,z+.394*h,u+.109,-.476,z+.507*h,zinc);
      }
      break;
    }
    case '437':
      panel(l+.037,r-.041,-.318,z-h*.434,z+h*.425,maple);
      for(const d of [-.291,-.143,.106,.251])
        panel(l+.054,r-.056,-.322,z+h*d,z+h*d+.009,brass);
      line('COZY GROTTO',x,-.358,z+.118,w*.683,.321,paint.ink,2,.036);
      line('437',x,-.357,z-.163,.421,.144,paint.ink,2,.025);
      break;
    case '438':
      if (store === 'SAHAR') {
        panel(l+.071,r-.072,-.321,z-h*.421,z+h*.421,paint.white);
        casing(l+.084,r-.085,-.324,z-h*.393,z+h*.393,paint.red,.024);
        line('SAHAR INTERNATIONAL',x,-.343,z+.139,w*.841,.179,paint.red,3,.008);
        panel(l+.116,r-.108,-.327,z-.144,z+.008,paint.red);
        line('LUGGAGE   SOUVENIRS',x,-.332,z-.065,w*.683,.094,paint.white);
        line('CANADA',x,-.332,z-.247,w*.347,.103,ink);
      } else if (store === 'JJ INTERNATIONAL') {
        panel(l+.127,r-.124,-.321,z-h*.372,z+h*.384,paint.yellow);
        line('JJ INTERNATIONAL',x,-.348,z+.105,w*.815,.29,paint.scarlet,3,.012);
        line('GIFTS  AND  ACCESSORIES',x,-.345,z-.176,w*.678,.128,paint.ink,1);
      } else return false;
      break;
    case '365':
      panel(l+.022,r-.023,-.318,z-h*.449,z+h*.444,paint.ink);
      line('Y',l+.417,-.347,z+.04,.311,.33,paint.red,0,.015);
      line('S',l+.735,-.347,z+.04,.315,.33,paint.red,0,.015);
      line('M',l+1.121,-.347,z+.04,.39,.33,lit.white,0,.015);
      line('EVERGREEN CENTRE',x-.094,-.353,z+.01,w*.578,.323,lit.white,0,.018);
      panel(r-1.634,r-1.61,-.348,z-.313,z+.313,iron);
      line('365 Spadina Ave.',r-.816,-.339,z-.084,1.415,.147,cream,3);
      break;
    case '409':
      line('A1', x - 0.923, -0.348, z, 0.91, 0.456, lit.gold, 0, 0.009);
      line('STONE POT', x + 0.427, -0.342, z - 0.028, w * 0.493, 0.273, lit.white, 1);
      break;
    case '405':
      line('Tasty’s', x - 0.398, -0.354, z + 0.083, w * 0.548, 0.413, paint.maroon, 4, 0.018, 0.127);
      line('CARIBBEAN CUISINE', x - 0.388, -0.338, z - 0.227, w * 0.603, 0.154, ink, 1);
      ellipse(r - 0.723, -0.336, z, 0.696, 0.68, paint.leaf, 18);
      for (let j = 0; j < 3; j++)
        panel(
          r - 0.962,
          r - 0.487,
          -0.343,
          z - 0.112 + j * 0.093,
          z - 0.053 + j * 0.093,
          j === 1 ? paint.gold : cream,
        );
      break;
    case '382':
      panel(l + 0.051, r - 0.053, -0.314, z - h * 0.432, z + h * 0.421, paint.aqua);
      line('Yeah Yeah Thai', x - 0.354, -0.348, z + 0.117, w * 0.571, 0.299, lit.white, 0, 0.021);
      line('THAI FUSION HK CAFE', x - 0.353, -0.345, z - 0.171, w * 0.642, 0.128, cream);
      chinese(han, r - 0.692, -0.341, z, 0.866, 0.236, cream);
      break;
    // Surviving signs, not evidence of occupancy. Toronto Journey 416,
    // 2026-05-24 (closed) and 2025-08-09 (lightbox still present).
    case '351': {
      panel(l+.044,r-.046,-.318,z-h*.441,z+h*.442,paint.ivory);
      casing(l+.063,r-.062,-.324,z-h*.43,z+h*.43,paint.maroon,.025);
      line('GRANT WHOLESALE',x,-.357,z+.119,w*.81,h*.366,lead,3,.01);
      line('MENS  BOYS',x-.229,-.348,z-.209,w*.454,.128,iron,1);
      for(let i=1;i<29;i++){
        const u=l+.127+((i*7)%29)*(w-.289)/29;
        const t=z-.189+Math.sin(3.2*i)*.183;
        panel(u-.022,u+.042,-.361,t,t+.028,cream);
      }
      for(const y of [z-h*.29,z+h*.322])
        for(const p of [l+.161,x,r-.161])ellipse(p,-.335,y,.028,.03,iron,7);
      break;
    }
    case '368': {
      B(l+.106,-.409,z-h*.443,r-.092,-.271,z+h*.436,iron);
      panel(l+.171,r-.158,-.413,z-h*.389,z+h*.391,cream);
      line('WAHAW',x-w*.183,-.435,z,w*.481,h*.437,paint.red,3,.013);
      line('TRADING CO',x+w*.233,-.438,z-.064,w*.312,h*.193,ink,1);
      for(const p of [l+.261,r-.246]) {
        B(p-.046,-.362,z+h*.42,p+.046,.015,z+h*.61,iron);
        ellipse(p,-.418,z+h*.367,.034,.033,brass,7);
      }
      break;
    }
    case '441':
    case '362':
    case '366–366A':
    case '370':
    case '372': {
      // City numbers only where the tenant could not be verified. Avoid
      // speculative business names on what may also be upper-level entrances.
      const p = {
        441: 0.134,
        362: -0.219,
        '366–366A': 0.041,
        370: -0.204,
        372: 0.134,
      }[no];
      if (no === '441' || no === '362') {
        for (let i = 0; i < 19; i++) {
          const u = l + 0.043 + ((w - 0.089) * i) / 19;
          panel(
            u,
            u + 0.008,
            -0.313,
            z - h * 0.429,
            z + h * 0.417,
            no === '441' ? paint.gray : paint.bronze,
          );
        }
      }
      const fg = paint[q.ink];
      if (no === '366–366A') {
        for (const [label, c, span] of [['366', x-.733, .574], ['366A', x+.693, .663]]) {
          B(c-span,-.384,z-.219,c+span,-.298,z+.214,iron);
          panel(c-span+.021,c+span-.021,-.386,z-.196,z+.193,ink);
          line(label,c,-.407,z,span*1.68,.292,cream,3);
          for(const u of [c-span+.057,c+span-.057])
            ellipse(u,-.395,z+.123,.016,.016,brass,7);
        }
      } else if (no==='362'||no==='370') {
        const c=x+w*p, metal=no==='370'?brass:cream;
        casing(c-w*.188,c+w*.188,-.346,z-h*.39,z+h*.392,metal,.024);
        line(no,c,-.368,z,w*.295,h*.511,fg,no==='370'?0:3,.027);
        for (const u of (no==='370'?[x+w*.251]:[x+w*.116,x+w*.327])) {
          B(u-.028,-.54,z+h*.392,u+.028,-.238,z+h*.468,iron);
          B(u-.069,-.602,z+h*.252,u+.069,-.474,z+h*.451,metal);
          B(u-.049,-.58,z+h*.205,u+.049,-.492,z+h*.253,lit.gold);
        }
      } else {
        line(no, x + w * p, -0.365, z, w * 0.32, 0.339, fg, no === '370' ? 0 : 3, 0.036);
        const u = x + (p < 0 ? 0.196 : -0.215) * w;
        for (const off of [-0.062, 0.061])
          panel(u - w * 0.128, u + w * 0.128, -0.336, z + off, z + off + 0.017, no === '362' ? cream : brass);
      }
      break;
    }
    case '311':
      panel(l+.012,r-.013,-.323,z-h*.465,z+h*.483,wall.cream);
      line('KC',l+.986,-.416,z+.012,1.459,.662,brass,0,.082,.111);
      line('Jeweler',x+.846,-.411,z-.136,w*.485,.337,brass,3,.08);
      break;
    case '361':
      chinese('美國加州牛肉麵大王',x,-.345,z+.19,w*.897,.361,cream);
      panel(l+.053,r-.053,-.322,z-.441,z-.029,paint.white);
      line('CALIFORNIA BEEF NOODLE KING U.S.A.',x,-.343,z-.228,w*.912,.198,ink,1);
      break;
    case '359':
      ring(l+.559,-.339,z,.331,.332,cream,.021,18);
      line('FK',l+.559,-.349,z,.438,.162,cream,3);
      chinese('來福砂鍋',x+.163,-.351,z+.104,w*.52,.348,cream);
      line('FORTUNE KING',x+.159,-.349,z-.198,w*.531,.151,cream,3);
      break;
    case '442':
    case '444':
      lilies(x, z, w, h, no === '444');
      break;
    case '446':
      line('TECHSOURCE', x, -0.342, z + 0.163, w * 0.729, 0.301, lit.white, 0, 0, 0.072);
      line('COMPUTER LIQUIDATORS', x, -0.344, z - 0.113, w * 0.716, 0.157, cream, 1);
      panel(l + 0.111, r - 0.107, -0.328, z - 0.423, z - 0.26, paint.yellow);
      line('ELECTRONICS   COMPUTERS   ACCESSORIES', x, -0.337, z - 0.342, w * 0.812, 0.104, ink, 0);
      break;
    case '454–456':
      ellipse(l + 0.806, -0.331, z, 0.676, 0.676, paint.maroon, 19);
      ring(l + 0.806, -0.333, z, 0.291, 0.291, brass, 0.027, 17);
      chinese(han, l + 0.798, -0.341, z, 0.579, 0.183, lit.gold);
      line('Simmer Huang', x + 0.31, -0.341, z + 0.019, w * 0.613, 0.398, lit.gold, 3, 0.012, 0.094);
      break;
    case '458':
      line('SUB', x - 0.659, -0.337, z, 1.221, 0.417, lit.white, 0, 0, 0.104);
      line('WAY', x + 0.692, -0.337, z, 1.354, 0.417, lit.yellow, 0, 0, 0.104);
      for (const d of [-1, 1]) {
        const u = x + d * 1.43,
          t = z + d * 0.135;
        tri(
          v(u + d * 0.109, -0.341, t),
          v(u - d * 0.072, -0.341, t - 0.091),
          v(u - d * 0.072, -0.341, t + 0.092),
          d === 1 ? lit.yellow : lit.white,
        );
      }
      break;
    case '460':
      ellipse(l + 0.631, -0.332, z, 0.671, 0.658, paint.red, 18);
      chinese(han, l + 0.632, -0.337, z, 0.552, 0.163, cream);
      line('Honeymoon', x + 0.386, -0.344, z + 0.086, w * 0.581, 0.315, cream, 3);
      line('D E S S E R T', x + 0.393, -0.341, z - 0.203, w * 0.475, 0.136, paint.wine, 0);
      break;
    case '466':
      casing(l + 0.042, r - 0.048, -0.316, z - h * 0.458, z + h * 0.444, paint.red, 0.027);
      line('SMOKE & VARIETY', x, -0.341, z - 0.012, w * 0.864, 0.512, paint.red, 3, 0.012);
      break;
    case '468':
      line('AUM', x - 0.41, -0.348, z + 0.027, w * 0.408, 0.461, paint.ivory, 3, 0.02);
      line('CENTRE', x + 1.018, -0.342, z - 0.028, w * 0.291, 0.19, cream, 2);
      break;
    case '281':
      line('Mac', x - 0.646, -0.348, z, w * 0.298, 0.402, lit.white, 3, 0.016);
      line('+', x + 0.099, -0.341, z, 0.271, 0.241, paint.sky, 0);
      line('PC', x + 0.728, -0.348, z, w * 0.269, 0.401, lit.white, 0, 0.016);
      break;
    case '275':
      line('Jump', x, -0.362, z, 1.908, 0.523, lit.white, 1, 0.045);
      for (const [w, h] of [
        [0.291, 0.054],
        [0.053, 0.289],
      ])
        B(
          x + 1.091 - w * 0.5,
          -0.367,
          z + 0.138 - h * 0.5,
          x + 1.091 + w * 0.5,
          -0.284,
          z + 0.138 + h * 0.5,
          lit.white,
        );
      break;
    case '415':
      for (let i = 0; i < 23; i++)
        panel(
          l + (w * i) / 23 + 0.009,
          l + (w * (i + 1)) / 23 - 0.011,
          -0.321,
          z - h * 0.492,
          z + h * 0.489,
          [maple, oak, wall.brown, wall.sand][i % 4],
        );
      B(l + 0.306, -0.338, z - 0.319, r - 0.955, -0.318, z + 0.327, wall.sand);
      ellipse(l + 0.638, -0.341, z, 0.503, 0.5, paint.wine, 19);
      chinese(han, l + 0.642, -0.347, z, 0.413, 0.144, lit.white);
      line('Crimson Teas', x - 0.041, -0.358, z, w * 0.549, 0.31, lit.white, 3, 0.009);
      break;
    case '413':
      chinese(han, x - 0.778, -0.342, z, w * 0.406, 0.318, ink);
      line('JIAN BING', x + 0.837, -0.344, z + 0.107, w * 0.406, 0.251, ink, 0);
      line('CLUB', x + 0.84, -0.345, z - 0.148, w * 0.387, 0.173, paint.red, 1);
      break;
    case '411':
      record(x - w * 0.206, z, 0.922);
      line('www.playderecord.com', x + w * 0.238, -0.344, z - 0.219, w * 0.394, 0.142, cream, 0, 0, 0.094);
      break;
    case '401':
      line('GOLDEN IRON', x - 0.174, -0.34, z + 0.107, w * 0.671, 0.342, lit.gold, 0);
      line('T A T T O O    S T U D I O', x - 0.202, -0.342, z - 0.186, w * 0.637, 0.127, paint.gold, 0);
      line('401 SPADINA', r - 0.719, -0.342, z - 0.197, 0.958, 0.108, brass, 2);
      break;
    case '399':
      ellipse(l + 0.651, -0.33, z, 0.755, 0.755, paint.red, 17);
      ellipse(l + 0.657, -0.332, z + 0.038, 0.443, 0.246, cream, 14);
      ellipse(l + 0.658, -0.334, z + 0.108, 0.479, 0.238, paint.red, 14);
      line('REIWATAKIYA', x + 0.383, -0.348, z + 0.02, w * 0.698, 0.353, lit.white, 0, 0.017);
      break;
    case '395':
      line('IN FASHION', x, -0.346, z + 0.138, w * 0.737, 0.319, paint.red, 0, 0.012);
      line('Hat   Scarf   Bead   Accessories', x, -0.339, z - 0.183, w * 0.804, 0.141, paint.red, 1);
      break;
    case '393':
      line('X', x - 0.774, -0.352, z, 0.338, 0.42, cream, 1);
      ellipse(x - 0.351, -0.348, z, 0.372, 0.365, lit.white, 19);
      line('X', x + 0.067, -0.35, z, 0.338, 0.42, cream, 1);
      ring(x + 0.491, -0.347, z, 0.163, 0.162, cream, 0.023, 18);
      line('Tea', x + 1.04, -0.344, z - 0.031, 0.591, 0.17, ink, 3);
      break;
    case '389–391':
      line('TORONTO', x, -0.342, z + 0.183, w * 0.456, 0.148, cream, 1);
      line('COLLECTIVE', x, -0.341, z - 0.087, w * 0.613, 0.344, lit.gold, 0);
      break;
    case '387':
      panel(l + 0.018, r - 0.016, -0.328, z - h * 0.491, z + h * 0.47, paint.ink);
      line('Spice & Aroma', x, -0.349, z + 0.058, w * 0.697, 0.358, lit.gold, 3, 0.012, 0.147);
      break;
    case '381':
      line('SIZZLER KABAB', x - 0.267, -0.345, z + 0.117, w * 0.653, 0.314, lit.white, 3);
      line('INDIAN   PAKISTANI CUISINE', x - 0.248, -0.342, z - 0.187, w * 0.702, 0.128, cream);
      for (const [i, s] of ['TAKE OUT', 'CATERING', 'DELIVERY'].entries())
        line(s, r - 0.553, -0.342, z + 0.136 - i * 0.169, 0.793, 0.112, cream);
      break;
    case '425–427':
      panel(l + 0.032, r - 0.038, -0.317, z - 0.426, z + 0.43, paint.wine);
      line('LUCKY’S', x - 1.176, -0.343, z + 0.091, w * 0.469, 0.463, paint.gold, 3);
      line('TRADING CO.', x + 1.564, -0.346, z + 0.029, w * 0.303, 0.24, paint.gold, 3);
      line(
        '425-427 SPADINA AVE.    IMPORTER & WHOLESALER',
        x,
        -0.336,
        z - 0.256,
        w * 0.744,
        0.148,
        lit.white,
        0,
      );
      break;
    case '435':
      ellipse(l + 0.517, -0.34, z, 0.701, 0.706, cream, 20);
      chinese(han, l + 0.517, -0.348, z, 0.583, 0.187, ink);
      line(store, x + 0.301, -0.346, z + 0.095, w * 0.641, 0.321, cream, 3, 0.009);
      panel(x - 0.993, x + 1.632, -0.335, z - 0.346, z - 0.116, cream);
      line('Juicy Bun   Wonton   Dumpling   Noodle', x + 0.312, -0.342, z - 0.233, 2.559, 0.106, ink);
      break;
    case '412':
      line('THAI COUNTRY KITCHEN', x, -0.346, z + 0.159, w * 0.873, 0.254, paint.gold, 3, 0, 0.125);
      line('Authentic Thai Cuisine', x - 0.14, -0.343, z - 0.129, w * 0.621, 0.128, paint.gold);
      line('L.L.B.O.', r - 0.706, -0.343, z - 0.144, 0.809, 0.104, cream);
      break;
    case '418':
      ring(l + 0.646, -0.335, z, 0.346, 0.34, cream, 0.055, 20);
      chinese(han, l + 0.642, -0.341, z, 0.553, 0.164, lit.gold);
      line('CANTON CHILLI', x + 0.411, -0.344, z + 0.123, w * 0.658, 0.323, cream, 3);
      panel(x - 0.836, x + 1.656, -0.327, z - 0.301, z - 0.087, cream);
      line('R E S T A U R A N T', x + 0.411, -0.337, z - 0.194, 2.061, 0.138, paint.wine, 3);
      break;
    case '416':
      chinese(han, x, -0.342, z + 0.116, w * 0.687, 0.321, lit.red);
      line('grandmakitchens.ca', x, -0.345, z - 0.186, w * 0.681, 0.173, lit.white, 0);
      break;
    case '345':
      chinese(han, x - w * 0.234, -0.345, z + 0.018, w * 0.382, 0.269, lit.gold);
      line('Mashion Bakery', x + w * 0.189, -0.349, z - 0.027, w * 0.488, 0.239, cream, 2, 0.018);
      break;
    case '349':
      line('GOLDEN SHINE TRADING',x+.35,-.344,z+.189,w*.782,.311,paint.wine,3);
      const cx=l+.478;
      for(let k=0;k<3;k++){
        const u=cx+(k-1)*.223,t=z+.207+(k%2)*.068;
        tri(v(cx-.207,-.33,z-.04),v(cx+.201,-.33,z-.04),v(u,-.331,t),paint.gold);
        ellipse(u,-.336,t,.067,.064,brass,7);
      }
      ellipse(cx,-.338,z-.153,.447,.14,paint.gold,13);
      line('GS',cx,-.343,z-.152,.264,.091,ink);
      line('IMPORTERS  WHOLESALERS  RETAIL', x, -0.342, z - 0.046, w * 0.78, 0.114, ink, 2);
      line('FASHION ACCESSORIES',x,-.348,z-.18,w*.517,.112,paint.blue);
      line('349 SPADINA AVE.',x,-.338,z-.318,w*.38,.097,paint.leaf);
      break;
    case '350':
      bladeLogo(x - 0.756, z + 0.146, 2.384, paint.red, paint.red);
      line('PHO HUNG', x - 0.737, -0.343, z + 0.157, 1.431, 0.253, paint.red, 0);
      chinese(han, x - 0.738, -0.342, z - 0.098, 2.348, 0.196, paint.bottle);
      line('350 SPADINA AVE.', x - 0.714, -0.337, z - 0.341, 2.783, 0.116, paint.red, 0);
      line('VIETNAMESE', x + 1.316, -0.343, z + 0.132, 1.592, 0.191, paint.red, 0);
      line('RESTAURANT', x + 1.314, -0.34, z - 0.113, 1.667, 0.208, paint.red, 0);
      break;
    case '352':
      panel(l + 0.038, r - 0.037, -0.324, z - h * 0.446, z + h * 0.433, satin);
      for(let k=1;k<10;k++){
        const p=l+w*k/10;
        panel(p,p+.007,-.328,z-h*.441,z+h*.426,iron);
      }
      line('JEWELLERY & WATCHES',x,-.359,z+h*.242,w*.792,h*.189,brass,3,.014);
      chinese(han,x,-.339,z-h*.142,w*.917,h*.393,paint.bronze);
      chinese(han,x-.009,-.355,z-h*.134,w*.917,h*.393,brass);
      for(const p of [l+.168,r-.156])B(p-.036,-.361,z-h*.404,p+.032,-.31,z-h*.261,brass);
      break;
    case '354':
      chinese(han, x - 0.621, -0.343, z + 0.024, w * 0.549, 0.463, lit.gold);
      line('CHAOSHAN', x + 1.533, -0.343, z + 0.124, w * 0.296, 0.177, cream, 0);
      line('BEEF HOTPOT', x + 1.535, -0.344, z - 0.127, w * 0.298, 0.145, cream, 0);
      break;
    case '356':
      line('CANADA GIFTS', x, -0.339, z + 0.107, w * 0.772, 0.328, paint.red, 3);
      line('SOUVENIRS   T-SHIRTS   CAPS', x, -0.342, z - 0.187, w * 0.752, 0.136, paint.blue, 0);
      break;
    case '358':
      chinese(han, x, -0.342, z + 0.106, w * 0.748, 0.404, lit.gold);
      line('FUDAO NOODLE HOUSE', x, -0.345, z - 0.224, w * 0.711, 0.164, lit.white, 1);
      break;
    case '334':
      line('YOU & ME', x, -0.341, z + 0.101, w * 0.458, 0.299, lit.white, 3);
      line('CANADA GIFTS', x, -0.338, z - 0.169, w * 0.584, 0.135, cream);
      break;
    case '398':
      line('COSMO',x-w*.138,-.343,z+.018,w*.443,.39,lit.white,1,.017);
      line('Cafe / Bar',x+w*.241,-.347,z+.012,w*.329,.317,lit.white,1,.014);
      B(l+.276,-.629,z+.181,l+.351,-.266,z+.245,iron);
      ellipse(l+.317,-.656,z+.022,.489,.489,lit.white,20);
      ring(l+.317,-.667,z+.022,.248,.248,lead,.016,20);
      break;
    case '6':
      line('Saigon Lotus', x, -0.349, z + 0.117, w * 0.671, 0.349, cream, 3, 0.014, 0.163);
      line('VIETNAMESE VEGAN RESTAURANT', x, -0.338, z - 0.172, w * 0.758, 0.126, cream);
      break;
    case '8':
      line('KA CHI', x, -0.344, z + 0.121, w * 0.568, 0.338, lit.white, 0, 0.014);
      line('KOREAN RESTAURANT', x, -0.34, z - 0.201, w * 0.589, 0.149, lit.white, 1);
      break;
    default:
      return false;
  }
  return true;
}
