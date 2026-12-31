import {cottonSign} from './cotton.js';
import { addressLettering } from './marquees.js';
import { fittedType } from './lettering.js';
import {
  B,
  wall,
  tube,
  quad,
  rod,
  v,
  panel,
  place,
  shade,
  pair,
  ring,
  line,
  chinese,
  ellipse,
  casing,
  iron,
  ink,
  cream,
  fir,
  zinc,
  brass,
  paint,
  lit,
  tri,
  emitter,
  flood,
} from './detail.js';

// The two faces of the blade are read from opposite directions of travel.
function blade(x, z, width, h, m, fn) {
  B(x - 0.067, -width - 0.154, z - h / 2, x + 0.067, -0.216, z + h / 2, m);
  for (const f of [-1, 1]) {
    B(
      x - 0.039,
      -width - 0.188,
      z + f * (h * 0.5 - 0.116) - 0.031,
      x + 0.039,
      0.052,
      z + f * (h * 0.5 - 0.116) + 0.037,
      iron,
    );
    place(v(x + f * 0.074, -width / 2 - 0.185, z), v(0, f, 0), () => fn(width - 0.061, h));
  }
}
function projection(q, z) {
  const { no, paint: body, ink: letter, han, store, end: r, start: l } = q;
  const s = r - l,
    m = paint[body],
    face = paint[letter],
    x = l + s * 0.191;
  const title =
    {
      452: 'GAMES',
      388: 'ROL SAN',
      410: 'NEW HO KING',
      350: 'PHO HUNG',
      352: 'MINH CHAU',
      354: 'BEEF',
      338: 'CHINA',
      411: 'RECORDS',
      431: 'GRILL',
      347: 'CLINIC',
      327: 'ANIME',
      '421–423': 'Mother’s Dumplings',
      353: 'NEW SKY',
      309: 'SWATOW',
      359: 'HOTPOT',
    }[no] || store.split(' ')[0];
  const tall = no === '352' || no === '421–423' || no === '410' || no === '350' || no === '414';
  if (tall) {
    const h = no === '352' ? 3.42 : 2.63,
      w = no === '421–423' ? 0.869 : 1.03;
    blade(x, z + h * 0.5 + 0.232, w, h, m, (w, t) => {
      const b = -t * 0.5,
        top = t * 0.5;
      casing(
        -w * 0.5 + 0.014,
        w * 0.5 - 0.014,
        -0.002,
        b + 0.064,
        top - 0.064,
        no === '421–423' ? paint.leaf : face,
        0.042,
      );
      if (han) chinese(no === '421–423' ? '媽媽餃子館' : han, -0.047, -0.006, 0.177, w * 0.677, t - 0.644, face, true);
      line(title, 0, -0.015, b + 0.286, w * 0.77, 0.124, face, 1);
      if (no === '352') chinese('珠寶', 0.267, -0.011, 0.471, 0.113, 1.03, face, true);
    });
  } else
    blade(x, z + 0.428, 1.176, 0.822, m, (w, h) => {
      casing(-w * 0.5, w * 0.5, -0.003, -0.374, 0.374, face, 0.027);
      if (han && hanRun(han)) chinese(han, 0, -0.012, 0.159, w * 0.881, 0.295, face);
      line(title, 0, -0.016, han ? -0.172 : 0, w * 0.895, 0.198, face, 1, 0.01);
    });
}
function neon(p, r, m) {
  for (let i = 1; i < p.length; i++) tube(v(...p[i - 1]), v(...p[i]), r, m, 6);
}
// 464 Spadina. The palm tree has separate sheet-metal leaves, ribs and
// luminous tubes, perpendicular to the readerboard and the fluted case.
export function mocambo(a, b, z, top) {
  const x = (a + b) * 0.5,
    w = b - a;
  const enamel = paint.leaf;
  B(a, -0.338, z, b, 0.046, top, enamel);
  B(a + 0.154, -0.412, z + 0.153, b - 0.143, -0.324, top - 0.109, ink);
  panel(a + 0.226, b - 0.219, -0.418, z + 0.182, top - 0.174, lit.white);
  for (let j = 1; j < 4; j++)
    panel(
      a + 0.236,
      b - 0.233,
      -0.422,
      z + 0.182 + (j * (top - z - 0.34)) / 4,
      z + 0.196 + (j * (top - z - 0.34)) / 4,
      cream,
    );
  line('KEEP     LIVE     ALIVE', x, -0.426, (z + top) / 2, w * 0.356, 0.147, ink, 1, 0.004);
  for (const d of pair) {
    B(x + d * 1.518 - 0.104, -0.295, 0.174, x + d * 1.518 + 0.105, 0.04, z, enamel);
    for (const h of [0.18, 0.265, 0.541, 2.339, 2.416])
      B(x + d * 1.518 - 0.151, -0.337, h, x + d * 1.518 + 0.15, -0.08, h + 0.059, enamel);
  }
  B(x - 0.989, -0.465, 2.431, x + 0.992, -0.017, 2.919, ink);
  shade(x - 0.996, x + 0.993, -0.43, 2.64, 0.257, 0.088, ink, paint.gold, 0.122);
  line('El Mocambo', x, -0.469, 2.791, 1.312, 0.187, lit.gold, 4, 0.012, 0.061);
  for (let i = 0; i < 12; i++) ellipse(x - 0.882 + 0.16 * i, -0.694, 2.49, 0.041, 0.041, lit.gold, 7);
  for (const z of [top + 0.44, 6.49, 9.31]) {
    B(x - 0.119, -1.323, z, x + 0.119, 0.062, z + 0.105, iron);
    B(x - 0.183, -0.142, z - 0.226, x + 0.182, 0.013, z + 0.222, iron);
  }
  B(x - 0.117, -1.469, top + 0.12, x + 0.116, -1.172, 9.666, enamel);
  for (let i = 0; i < 11; i++) {
    const s = i / 11;
    B(x - 0.127, -1.488, top + 0.16 + s * 5.33, x + 0.128, -1.155, top + 0.222 + s * 5.33, paint.gold);
  }
  for (const sign of pair)
    place(v(x + sign * 0.13, -1.304, 0), v(0, sign, 0), () => {
      const tube = (p, r, c) =>
        neon(
          p.map(([u, h]) => [u, -0.068, h]),
          r,
          c,
        );
      for (const [direction, len, raise, sag] of [
        [1, 1.19, 0.33, 0.53],
        [1, 0.871, 0.99, 0.484],
        [1, 1.065, -0.027, 0.781],
        [-1, 1.28, 0.422, 0.579],
        [-1, 0.923, 1.06, 0.508],
        [-1, 1.25, -0.037, 0.921],
        [1, 0.323, 1.392, 0.211],
      ]) {
        const path = Array.from({ length: 9 }, (_, j) => {
          const t = j / 8;
          return [direction * len * t, 9.666 + (raise + sag) * t - sag * t * t + 0.24 * Math.sin(t * Math.PI)];
        });
        for (let i = 0; i < 8; i++) {
          const [p, h] = path[i],
            [q, k] = path[i + 1];
          tri(v(p, 0, h), v(q, 0, k), v(p + direction * 0.155, 0, h - 0.2), enamel);
          if (i > 1)
            tube(
              [
                [p, h],
                [p + direction * 0.148, h - 0.157],
              ],
              0.019,
              lit.mint,
            );
        }
        tube(path, 0.032, lit.mint);
      }
      B(-0.536, -0.034, 4.38, 0.538, 0.115, 9.21, enamel);
      casing(-0.526, 0.526, -0.041, 4.42, 9.165, lit.gold, 0.034);
      const text = 'MOCAMBO';
      for (let i = 0; i < text.length; i++)
        line(text[i], 0, -0.066, 8.53 - i * 0.536, 0.536, 0.432, lit.rose, 1, 0.019, -0.08);
      line('EL', 0, -0.064, 8.946, 0.597, 0.224, lit.gold, 4, 0.013, 0.08);
      line('TAVERN', 0, -0.063, 4.766, 0.861, 0.151, lit.gold, 1, 0.013);
      for (const u of [-0.425, 0.425])
        for (let i = 0; i < 11; i++) ellipse(u, -0.061, 4.769 + i * 0.396, 0.04, 0.04, lit.gold, 6);
    });
  emitter(v(x, -1, 5.28), 4.52, 13.7, 0x61f1a3, 2);
}
function canopy(a, b, z, q) {
  const span = b - a,
    x = (a + b) * 0.5,
    m = paint[q.paint];
  if(q.no==='356'){
    // April 2026. Shallow red canvas and a white bound valance above
    // a rolled-down shutter. Neither bracket enters the recessed door.
    const y=-.771,hem=z-.148;
    quad(v(a,-.061,z),v(a,y,hem),v(b,y,hem),v(b,-.061,z),paint.red);
    B(a,y-.017,hem-.137,b,y+.032,hem,paint.red);
    B(a,y-.026,hem-.149,b,y+.039,hem-.12,cream);
    for(const u of [a+.032,b-.032]){
      rod(v(u,-.046,z-.291),v(u,y,hem-.068),.014,iron,6);
      rod(v(u,-.054,z),v(u,y,hem),.019,zinc,6);
    }
    line('CANADA SOUVENIRS',x,y-.031,hem-.064,span*.713,.092,cream,1,.005);
    return;
  }
  if (q.no === '360') {
    // Split the three fabrics on glass mullions, not on the two doors.
    // Their pivots sit above the leaf heads, clear of the whole threshold.
    const cuts = [
      a,
      ...q.cells.flatMap((c, j) => {
        if (!c.depth) return [];
        const next = q.cells[j + 1];
        return [(next.a + next.b) / 2];
      }),
      b,
    ];
    for (let j = 0; j < 3; j++) {
      const l = cuts[j] + 0.019,
        r = cuts[j + 1] - 0.02;
      const back = -0.071,
        front = -1.003,
        hem = z - 0.222;
      quad(v(l, back, z), v(l, front, hem), v(r, front, hem), v(r, back, z), paint.wine);
      panel(l, r, front, hem - 0.222, hem, paint.wine);
      panel(l, r, front - 0.003, hem - 0.222, hem - 0.203, cream);
      for (const u of [l, r]) {
        tri(v(u, back, z), v(u, front, hem), v(u, back, hem), paint.wine);
        rod(v(u, back - 0.015, z - 0.435), v(u, front + 0.031, hem - 0.029), 0.017, iron, 5);
      }
      line(
        ['360 SPADINA AVE.', 'TAP PHONG TRADING CO.', 'WHOLESALE & RETAIL'][j],
        (l + r) / 2,
        -1.011,
        z - 0.333,
        r - l - 0.32,
        0.131,
        paint.white,
        0,
      );
    }
  } else {
    const fabric = q.no === '376–378' ? paint.wine : m;
    shade(a + 0.056, b - 0.048, -0.086, z, 0.83, 0.283, fabric, cream);
    if (q.no === '376–378') {
      for (let u = a + 0.155; u < b - 0.103; u += 0.211) ellipse(u, -0.919, z - 0.437, 0.213, 0.11, paint.wine, 8);
    } else line(q.store, x, -0.921, z - 0.364, span * 0.73, q.no === '397' ? 0.119 : 0.104, paint.white, 1);
  }
}
function taps(a, b, z, t, q) {
  const w = b - a,
    k = (z + t) / 2;
  B(a, -0.31, z, b, 0.04, t, paint.yellow);
  casing(a, b, -0.317, z, t, paint.red, 0.048);
  panel(a + 0.047, a + 2.28, -0.321, z + 0.053, t - 0.052, paint.red);
  // BIA photograph of 360 Spadina: underlined monogram and a third
  // English line below HOUSEWARE. Keep the sign within its casing.
  line('TP', a + 1.15, -0.342, k+.043, 1.34, 0.775, paint.white, 3, 0.012, 0.205);
  panel(a+.632,a+1.676,-.347,k-.409,k-.374,paint.white);
  chinese('集豐五金行', a + w * 0.386, -0.338, k + 0.124, 4.765, 0.753, paint.red);
  chinese('五金 瓷器 電器 禮品 餐館用具'.replaceAll(' ', ''), a + w * 0.386, -0.342, z + 0.178, 4.61, 0.181, ink);
  line('Tap Phong Trading Co.', a + w * 0.774, -0.341, k + 0.312, w * 0.386, 0.419, paint.red, 3, 0.016);
  line('WHOLESALE & RETAIL', a + w * 0.774, -0.334, k - 0.078, w * 0.33, 0.154, ink);
  line('HOUSEWARE  HARDWARE  &  GIFTS', a + w * 0.774, -0.333, k - 0.271, w * 0.357, 0.123, ink);
  line('RESTAURANT EQUIPMENT SUPPLIER',a+w*.774,-.336,k-.451,w*.369,.128,ink);
  canopy(a, b, z, q);
}
function brand(q, x, z, w, h, m) {
  const { store, no, style } = q;
  if (addressLettering(q, x, z, w, h) || fittedType(q, x, z, w, h)) return;
  switch (no) {
    case '474':
      line('Rexall', x - w * 0.082, -0.33, z + 0.026, w * 0.625, h * 0.561, lit.white, 3, 0.031, -0.054);
      ellipse(x + w * 0.163, -0.307, z + 0.173, 0.283, 0.283, lit.white, 14);
      line('PHARMACY', x + w * 0.279, -0.309, z - 0.043, w * 0.19, h * 0.192, lit.white);
      break;
    case '267':
      if (store === 'BURGER KING') {
        const y = -0.344;
        ellipse(x - w * 0.278, y, z, h * 0.863, h * 0.863, paint.white, 20);
        ellipse(x - w * 0.278, y - 0.008, z, h * 0.682, h * 0.698, paint.mango, 18);
        panel(x - w * 0.278 - h * 0.328, x - w * 0.278 + h * 0.328, y - 0.011, z - 0.173, z + 0.177, paint.cream);
        line('BURGER', x - w * 0.278, y - 0.017, z + 0.089, h * 0.598, 0.14, paint.red, 0);
        line('KING', x - w * 0.278, y - 0.017, z - 0.089, h * 0.502, 0.14, paint.red, 0);
        line(store, x + w * 0.107, y, z, w * 0.549, h * 0.447, m, 0, 0.034);
      } else line(store, x, -0.331, z, w * 0.806, h * 0.525, m, 0, 0.032);
      break;
    case '400':
      if (style === 'crest') {
        line('Krispy Kreme', x - w * 0.061, -0.337, z + 0.047, w * 0.664, 0.539, lit.white, 4, 0.022, 0.14);
        line('CAFE', x + w * 0.34, -0.334, z - 0.024, w * 0.177, 0.195, cream, 1, 0.012);
        break;
      }
      ellipse(x, -0.322, z, w * 0.762, h * 0.735, paint.green, 18);
      panel(x - w * 0.427, x + w * 0.427, -0.324, z - 0.28, z + 0.28, paint.white);
      line(store, x, -0.337, z + 0.054, w * 0.742, 0.381, paint.red, 4, 0.01, 0.153);
      line('DOUGHNUTS', x, -0.332, z - 0.345, w * 0.46, 0.123, lit.white);
      break;
    case '376–378':
      // The blue board ends at two exposed brick shoulders. The BIA
      // photo shows a white outlined word mark over the ivory oval,
      // with the short secondary plaques tucked below opposite ends.
      for(const s of [-1,1]){
        const p=x+s*w*.382;
        B(p-w*.115,-.317,z-h*.497,p+w*.115,-.271,z+h*.496,wall.rust);
      }
      B(x-w*.281,-.333,z-h*.476,x+w*.281,-.301,z+h*.478,paint.blue);
      casing(x-w*.282,x+w*.282,-.341,z-h*.478,z+h*.481,zinc,.021);
      ellipse(x,-.348,z+.021,w*.532,h*.805,cream,46);
      ring(x,-.353,z+.021,w*.263,h*.387,brass,.013,42);
      line('B&J TRADING',x+.008,-.366,z+.054,w*.434,h*.383,paint.indigo,3,.007);
      line('B&J TRADING',x-.012,-.374,z+.073,w*.434,h*.383,paint.white,3,.009);
      for(const [t,s,f] of [['376-8 SPADINA AVE.',-1,.168],['416 586 9655',1,.146]]){
        const p=x+s*w*(.261-f*.5),l=p-w*f*.5,r=p+w*f*.5;
        panel(l,r,-.378,z-h*.419,z-h*.244,paint.white);
        line(t,p,-.382,z-h*.329,w*f-.075,h*.118,ink,1);
      }
      break;
    case '448':
      line('GWARTZMAN’S', x, -0.331, z + 0.059, w * 0.831, h * 0.343, lit.white, 1, 0.029);
      line('ART SUPPLIES     SINCE 1950', x, -0.317, z - 0.304, w * 0.813, h * 0.151, cream, 1);
      break;
    case '379':
      line(store, x, -0.322, z + 0.141, w * 0.91, h * 0.303, lit.white, 0);
      line('TORONTO’S HOME OF THE BLUES', x, -0.325, z - 0.172, w * 0.94, h * 0.157, lit.white, 0);
      line('OPEN 7 DAYS A WEEK', x, -0.323, z - 0.361, w * 0.883, h * 0.124, lit.white, 0);
      break;
    case '421–423':
      casing(
        x - w * 0.5 + 0.033,
        x + w * 0.5 - 0.033,
        -0.321,
        z - h * 0.5 + 0.01,
        z + h * 0.5 - 0.011,
        paint.leaf,
        0.082,
      );
      casing(
        x - w * 0.5 + 0.13,
        x + w * 0.5 - 0.13,
        -0.324,
        z - h * 0.5 + 0.088,
        z + h * 0.5 - 0.097,
        lit.white,
        0.051,
      );
      for (const s of pair)
        for (let k = 0; k < 5; k++)
          ellipse(x + s * (w * 0.5 - 0.287), -0.329, z - 0.418 + k * 0.204, 0.144, 0.121, paint.gold, 8);
      line(store, x, -0.343, z + 0.226, w * 0.811, 0.411, lit.gold, 3, 0.011);
      chinese(q.han, x, -0.334, z - 0.205, w * 0.71, 0.343, lit.gold);
      break;
    default: {
      const cjk = q.han && hanRun(q.han),
        hLatin = h * (cjk ? 0.361 : 0.492);
      if (style === 'crest') ring(x - w * 0.32, -0.335, z, 0.337, 0.343, m, 0.055, 17);
      line(
        store,
        x + (style === 'crest' ? w * 0.091 : 0),
        -0.342,
        z + (cjk ? h * 0.164 : 0),
        w * (style === 'crest' ? 0.68 : 0.853),
        Math.min(hLatin, (w * 1.62) / store.length),
        m,
        style === 'wood' ? 3 : style === 'metal' ? 2 : 1,
        style === 'metal' ? 0.028 : 0,
      );
      if (cjk) chinese(q.han, x, -0.338, z - h * 0.191, w * 0.835, h * 0.293, m);
    }
  }
}
const hanRun = (s) => /^[\u3400-\u9fff]+$/.test(s);
export function signs(q, z, t) {
  const { start: a, end: b, no, style, paint: colour, ink: face } = q;
  const x = (a + b) / 2,
    w = b - a,
    m = paint[colour],
    letter = paint[face];
  if(no==='366–366A'){
    // Surviving storefront sign, not a claim that this location is open.
    B(a+.018,-.324,z,b-.016,.098,t,paint.green);
    line('THE HERB DEPOT',x,-.347,z+(t-z)*.742,w*.889,(t-z)*.283,cream,3,.013);
    line('HERBS  MEDICINES  HEALTH PRODUCTS',x,-.342,z+(t-z)*.185,w*.877,(t-z)*.111,cream,1);
    for(const h of [z+.033,t-.042])B(a+.015,-.351,h,b-.012,-.316,h+.025,iron);
    return;
  }
  if(no==='362'){
    // The April 2026 blade is blank. The legal unit division behind
    // the shutter cannot be established from a painted street number.
    B(a+.024,-.296,z,b-.025,.052,t,paint.gray);
    for(let i=0;i<7;i++){
      const p=a+w*(i+.5)/7;
      B(p-.009,-.312,z,p+.009,-.29,t,iron);
    }
    B(a+.019,-.327,t-.036,b-.017,.063,t+.043,zinc);
    blade(b-.276,t+.326,.831,.713,iron,(w,h)=>{
      panel(-w*.47,w*.47,-.009,-h*.423,h*.427,paint.gray);
    });
    return;
  }
  if(no==='426')return cottonSign(a,b,z,t);
  if(no==='309')blade(x+.27,t+1.107,.842,2.291,paint.yellow,s=>{
    casing(-s*.484,s*.484,-.004,-1.012,1.021,paint.red,.027);
    chinese('汕頭小食家',0,-.013,0,.429,1.837,paint.red,true);
  });
  if(no==='359'){
    const p=a+.222;
    B(p-.046,-.683,t-.094,p+.047,.094,t-.024,iron);
    for(const f of pair)place(v(p+f*.051,-.62,t-.066),v(0,f,0),()=>{
      ellipse(0,0,0,.753,.753,paint.red,21);
      ring(0,-.006,0,.334,.334,cream,.023,22);
      line('FK',0,-.013,0,.392,.167,cream,3);
    });
    blade(p,t+1.024,.624,1.279,paint.red,s=>{
      chinese('砂鍋',0,-.017,0,s*.634,.795,cream,true);
    });
  }
  if(no==='390'){
    B(a+.025,-.416,z,b-.023,.049,t,paint.red);
    casing(a+.088,b-.09,-.426,z+.055,t-.066,lit.white,.026);
    for(const u of [a+.208,b-.208]){
      for(const k of [z+.153,t-.176])
        casing(u-.097,u+.094,-.434,k-.077,k+.084,lit.white,.017);
    }
    chinese('龍笙棧',x,-.439,z+.609,w*.571,.454,lit.gold);
    line('ROL SAN RESTAURANT',x,-.446,z+.193,w*.587,.147,lit.white,2,.012);
    blade(a+w*.267,t+.969,1.262,.724,paint.yellow,(w,h)=>{
      for(const [s,v]of [['ALL DAY',.188],['DIMSUM',-.039],['416-977-1128',-.231]])
        line(s,0,-.017,v,w-.147,v<-.1?.103:.191,paint.red,2,.011);
    });
    return;
  }
  if(no==='388'){
    // Unboxed illuminated letters stand on the masonry lintel.
    blade(a+.223,t+.535,.593,.817,paint.red,w=>{
      chinese('龍笙棧',0,-.006,.135,w-.038,.246,lit.gold);
      line('ROL SAN',0,-.013,-.097,w-.036,.086,lit.gold);
    });
    const cx=x-.213;
    chinese('龍笙棧',cx,-.117,z+.668,2.807,.633,cream);
    chinese('龍笙棧',cx+.019,-.148,z+.674,2.777,.61,lit.red);
    B(cx-1.462,-.157,z+.056,cx+1.462,-.037,z+.284,paint.red);
    line('ROL SAN RESTAURANT',cx,-.172,z+.17,2.684,.153,lit.white,3,.011);
    blade(b-.234,z-.227,.399,.479,paint.blue,w=>{
      ring(0,-.009,.058,.121,.118,lit.blue,.012);
      line('8',0,-.016,.062,.099,.115,lit.white);
      line('MR. 8',0,-.013,-.122,w-.038,.062,lit.white);
    });
    return;
  }
  if (no === '360') {
    taps(a, b, z, t, q);
    return;
  }
  if (no === '462–464') {
    mocambo(a, b, z, t);
    return;
  }
  B(a + 0.021, -0.291, z, b - 0.021, 0.05, t, m);
  if (style === 'wood') {
    for (let j = 0; j < 8; j++)
      panel(a + 0.033, b - 0.019, -0.294, z + (j * (t - z)) / 8, z + 0.019 + (j * (t - z)) / 8, fir);
  } else if (style === 'board' || style === 'edge' || style === 'frame' || style === 'blade') {
    casing(a + 0.04, b - 0.04, -0.306, z + 0.023, t - 0.036, style === 'frame' ? brass : iron, 0.047);
    if (style === 'frame') casing(a + 0.127, b - 0.127, -0.311, z + 0.104, t - 0.106, letter, 0.015);
  }
  B(a + 0.004, -0.365, t - 0.021, b - 0.006, 0.071, t + 0.062, style === 'metal' ? iron : zinc);
  brand(q, x, (z + t) * 0.5, w, t - z, letter);
  if (!['345', '415', '387', '381', '396', '398'].includes(no) && ['apron', 'canopy', 'awning', 'oval'].includes(style))
    canopy(a, b, z, q);
  if ((['blade', 'mother'].includes(style) && no !== '411') || ['466', '402', '383', '412'].includes(no))
    projection(q, t);
  if (['wood', 'awning', 'edge', 'oval', 'metal', 'mother'].includes(style))
    for (const s of pair) flood(x + w * 0.289 * s, -0.192, t + 0.131, 0.101);
}
