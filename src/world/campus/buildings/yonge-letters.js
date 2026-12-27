// Original channel-letter centre lines. Each command starts at a coordinate
// in a ten-unit cap square. Eight-segment bends replace square light-box
// corners. The face, return, and mounting depth are separate geometry.
// These are interpretations of the lettering, not vector logos.
import { v, quad, iron, bronze, zinc } from './axis-north/fabric.js';
const outlines = {
  A: '00 59 90/23 73',
  B: '00 09 69 88 87 76 55 05/55 84 93 92 81 60 00',
  C: '97 88 69 39 18 06 03 11 30 60 81 92',
  D: '00 09 59 78 87 96 93 82 71 50 00',
  E: '99 09 00 90/05 75',
  F: '00 09 99/05 75',
  G: '97 88 69 39 18 06 03 11 30 60 81 92 94 54',
  H: '00 09/05 95/99 90',
  I: '00 09',
  J: '29 99 92 81 60 30 11 02',
  K: '00 09/02 99/45 90',
  L: '09 00 90',
  M: '00 09 54 99 90',
  N: '00 09 90 99',
  O: '60 30 11 02 07 18 39 69 88 97 92 81 60',
  P: '00 09 69 88 97 96 85 64 04',
  Q: '60 30 11 02 07 18 39 69 88 97 92 81 60/53 90',
  R: '00 09 69 88 97 96 85 64 04/54 90',
  S: '97 88 69 39 18 07 06 15 74 93 92 81 60 30 11 02',
  T: '09 99/59 50',
  U: '09 03 11 30 60 81 93 99',
  V: '09 50 99',
  W: '09 20 55 70 99',
  X: '09 90/00 99',
  Y: '09 54 99/54 50',
  Z: '09 99 00 90',
  '&': '90 17 18 39 59 78 77 15 03 02 11 30 50 72 95',
  "'": '09 06',
  '-': '05 95',
  0: '60 30 11 02 07 18 39 69 88 97 92 81 60',
  1: '07 59 50/00 90',
  2: '07 18 39 69 88 97 96 85 00 90',
  3: '09 99 55 75 94 92 81 60 20 01',
  4: '70 79 03 93',
  5: '99 09 05 75 94 92 81 60 30 01',
  6: '88 69 39 18 06 02 11 30 60 81 92 93 84 65 35 04',
  7: '09 99 20',
  8: '54 16 07 18 39 69 88 97 86 54 24 03 02 11 30 60 81 92 93 74 54',
  9: '11 30 60 81 93 97 88 69 39 18 07 06 15 34 64 95',
};
const paths = new Map(
  Object.entries(outlines).map(([key, path]) => [
    key,
    path.split('/').map((p) => p.split(' ').map((s) => [Number(s[0]) / 9, Number(s[1]) / 9])),
  ]),
);
// Ink traps stay angular. The longer continuous bowls get a curved
// shoulder instead of a sequence of straight diagonal corners.
for (const c of ['O', 'Q', '0', 'C', 'G', 'D', 'U', 'P', 'R', 'B', 'S', '6', '9']) {
  const runs = paths.get(c);
  for (let k = 0; k < runs.length; k++) {
    const p = runs[k];
    if (p.length < 4) continue;
    const out = [p[0]];
    for (let j = 1; j < p.length - 1; j++) {
      const [x, z] = p[j],
        a = p[j - 1],
        b = p[j + 1];
      const turn = (a[0] - x) * (b[0] - x) + (a[1] - z) * (b[1] - z);
      if (turn > -0.001) out.push(p[j]);
      else for (const q of [a, b]) out.push([0.71 * x + 0.29 * q[0], 0.71 * z + 0.29 * q[1]]);
    }
    out.push(p.at(-1));
    runs[k] = out;
  }
}
const types = [
  // width, tracking, stem thickness, face relief, serif, side metal
  [
    /^(AURA|SHOPS AT AURA|SMYTHE|QUANTO BASTA|THE LATEST SCOOP|TERRONI|LATHER & STEEL|MINERAL|JAMES PERSE|CIVELLO|PAMPER VALLEY|ELLIE MAE|LE TIGRE|THE LOBBY|COLOUR LAB|ADELE HAIR AND BEAUTY|JONGRO|NADEGE|INDIAN STUDIO KITCHEN|SILVER4U|KHAZANA|NARWHAL|FARROW & BALL|MAGIC TAILOR|MIRVISH)$/,
    0.71,
    0.31,
    0.082,
    0.044,
    0,
    bronze,
  ],
  [
    /^(CROWN & DRAGON|CLEMENTINES|HOUSE OF TEA|PUTTI|HUNNY POT|WYLIE'S|EL TENEDOR|PARTERRE FLOWERS|SORREL|PETITE THUET|PAUL HAHN & CO|OXFORD COLLEGE|AVANT GOUT|OLLIFFE|HARVEST WAGON|THE REBEL HOUSE|ROSEDALE GENERAL STORE|THE QUAIL & FIRKIN|PISCES GOURMET|LEE CHEN ASIAN BISTRO|THE DINERS CORNER|THE THREE BREWERS|HOCKRIDGE CHINA|THE CARLU|ELGIN|WINTER GARDEN)$/,
    0.69,
    0.26,
    0.115,
    0.048,
    1,
    bronze,
  ],
  [
    /^(FIVE GUYS|BURGER KING|MONEY MART|HAPPY BURGER|TIRE BITER|MCDONALDS|POPEYES|JACK ASTOR'S|BURRITO BOYZ|SHAKE SHACK|BMV|401|EB|GAMES|NEW BALANCE|BLUENOTES|PIZZA HUT|CHIPOTLE|WAXON|MAMMA'S PIZZA|SUPER EATER|CASH MONEY|PIZZA PIZZA|HERO DUMPLING|TACO MANIA|TIGER SUGAR|MONGA|ROGERS|CIBC|TD|BMO|WINNERS|MARSHALLS|IKEA|FOOT LOCKER|MAC|GAP|ROOTS|CANNA CABANA|SUBWAY)$/,
    0.72,
    0.105,
    0.192,
    0.089,
    0,
    iron,
  ],
  [
    /^(RBC ROYAL BANK|RBC|CIMT|SHAIR DENTAL|CAA|CAA  THEATRE|SHOPPERS|DRUG MART|SHOPPERS DRUG MART|CUMBERLAND TERRACE|UNIQLO|ABC BOOKS|BANH MI BOYS|HEALTHY PLANET|POST CITY MAGAZINES|BELL|LCBO|PARIS GROCERY|PITA AND HUMMUS|RADIANT PHARMACY|RUNNING ROOM|URBAN OUTFITTERS|EB GAMES|HAIDILAO|FREEDOM MOBILE|FIT4LESS|TIM HORTONS|FOOD COURT|STARBUCKS|HARVEYS|REAL FRUIT BUBBLE TEA|DOLLARAMA|3 BREWERS|401 GAMES|ALFORAT|SCOTIABANK|BOXCAR|FITNESS|FIDO)$/,
    0.583,
    0.148,
    0.137,
    0.065,
    0,
    zinc,
  ],
];
const narrow = (c) => (c === 'I' || c === "'" ? 0 : 'JFTL1'.includes(c) ? 0.83 : 'MW'.includes(c) ? 1.29 : 1);
export function channel(word, x, y, z, width, height, m, slant = 0) {
  if (typeof word !== 'string' || height < 0.157 || width <= 0 || !m) return false;
  const name = word.toUpperCase().replaceAll('’', "'"),
    spec = types.find(([p]) => p.test(name));
  if (!spec || [...name].some((c) => c !== ' ' && !paths.has(c))) return false;
  const [, aspect, tracking, stem, depth, serif, edge] = spec;
  const advance = (c) => (c === ' ' ? 0.36 : aspect * narrow(c) + stem + tracking);
  const total = [...name].reduce((a, c) => a + advance(c), -tracking) + Math.abs(slant) + 0.06;
  const sx = Math.min(height, width / total),
    line = Math.min(sx * 1.18, height) * stem;
  const fy = y - Math.min(0.046, depth * height),
    back = y + 0.009;
  let cursor = x - total * sx * 0.5 + 0.5 * line + 0.03 * sx + Math.max(0, -slant * sx);
  for (const c of name) {
    if (c !== ' ') {
      const w = aspect * narrow(c) * sx;
      const pt = ([u, t]) => [cursor + u * w + slant * t * sx, z + line * 0.5 + (height - line) * t];
      const trace = (p, q, stroke) => {
        const dx = q[0] - p[0],
          dz = q[1] - p[1],
          d = Math.hypot(dx, dz);
        if (d < 0.0001) return;
        const a = (dz / d) * stroke * 0.5,
          b = (-dx / d) * stroke * 0.5;
        const at = (s, k, r, t) => v(s[0] + a * k - b * r, t, s[1] + b * k + a * r);
        const L = at(p, 1, -0.58, fy),
          R = at(p, -1, -0.58, fy),
          U = at(q, -1, 0.58, fy),
          V = at(q, 1, 0.58, fy);
        const l = at(p, 1, -0.58, back),
          r = at(p, -1, -0.58, back),
          u = at(q, -1, 0.58, back),
          w = at(q, 1, 0.58, back);
        quad(L, V, U, R, m);
        quad(l, w, V, L, edge);
        quad(r, R, U, u, edge);
        quad(L, R, r, l, edge);
        quad(V, w, u, U, edge);
      };
      for (const path of paths.get(c)) {
        for (let k = 1; k < path.length; k++) {
          const a = pt(path[k - 1]),
            b = pt(path[k]);
          trace(a, b, serif && Math.abs(a[1] - b[1]) < 0.01 ? line * 0.61 : line);
        }
        if (serif)
          for (const [i, j] of [
            [0, 1],
            [path.length - 1, path.length - 2],
          ]) {
            const [u, t] = path[i];
            if ((t !== 0 && t !== 1) || path[j][1] === t) continue;
            const [a, b] = pt([u, t]);
            trace([a - 0.081 * sx, b], [a + 0.081 * sx, b], line * 0.55);
          }
      }
    }
    cursor += sx * advance(c);
  }
  return true;
}

export function lettering(fallback, midline = false) {
  return (word, x, y, z, w, h, m, slant = 0) => {
    if (!channel(word, x, y, z - (midline ? h / 2 : 0), w, h, m, slant)) fallback(word, x, y, z, w, h, m, slant);
  };
}
