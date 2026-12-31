import {yardEdges} from '../spadina-north/annex-yards.js';
import { roti, walmerPair, cafePair, studioPair } from './sales-floor.js';
import { furnish } from '../spadina-north/room-fittings.js';

// Each string follows one row of existing openings. Upper residential
// fittings and recesses are inferred, distinct from the shop below.
function flats(w,z,top,m,width,sill,head,frame,detail,pattern){
  const pitch=w/pattern.length,r=Math.min(.5*width,pitch*.425);
  for(let j=0;j<pattern.length;j++){
    const x=pitch*(j+.5),type=pattern[j];
    const d={T:1.486,L:1.223,R:1.174,H:1.42,S:1.337,V:1.177,N:1.467,B:1.595,C:1.296}[type];
    lightwell(pitch*j,pitch*(j+1),z,top,m,width,sill,head,frame,1,detail,d);
    furnish(type,x-r,x+r,0,sill,head,d);
  }
}
import { dormer } from './details.js';
import { laundry, pastry, mart, salon, coffee, pharmacyFront } from './details-shop.js';
// Origin of each elevation is a surveyed south-facing (or corner return)
// wall segment, never the axis-aligned bounding box of the parcel.
import {
  B,
  M,
  X,
  Y,
  v,
  quad,
  tri,
  place,
  rod,
  group,
  panel,
  plate,
  perimeter,
  room,
  awning,
  plant,
  grille,
  emitter,
  lamp,
  hip,
  label,
  flowers,
  iron,
  ink,
  zinc,
  pewter,
  cream,
  chalk,
  ash,
  slate,
  lead,
  concrete,
  clay,
  red,
  pair,
} from '../buildings/axis-north/fabric.js';
import { lots } from './lots.js';
import {
  strawberry,
  plum,
  ochre,
  sandBrick,
  coal,
  shale,
  olive,
  roof,
  limestone,
  tar,
  stucco,
  lightwell,
  stack,
  rear,
} from './details.js';

const blue = new M(0x1b526f, 0.281),
  ivory = new M(0xeee7cf, 0.16),
  orange = new M(0xdd7021, 0.31),
  creamPink = new M(0xdbada8, 0.29),
  ruby = new M(0xc72e28, 0.34),
  sugar = new M(0xf5b33e, 0.29),
  lime = new M(0x548537, 0.31),
  bordeaux = new M(0x933c3f, 0.36),
  green = new M(0x196441, 0.35);
function building(id, name, material, fn) {
  const [h, ring] = lots[id];
  group('杜邦街 · ' + name);
  perimeter(ring, (w, i) => {
    if (!fn(w, i, h)) rear(w, h, material, h > 9 ? 3 : 2);
    if (w > 1.07) B(-0.025, -0.085, h - 0.105, w + 0.027, 0.132, h + 0.073, lead);
  });
  plate(ring, h, tar);
}
function cap(w, h, m, deep = 0.139) {
  B(-0.07, -deep, h - 0.347, w + 0.07, 0.086, h - 0.145, m);
  B(-0.113, -deep - 0.056, h - 0.169, w + 0.113, 0.125, h - 0.092, limestone);
  for (let x = 0.26; x < w - 0.12; x += 0.527)
    B(x - 0.057, -deep - 0.034, h - 0.438, x + 0.067, -0.036, h - 0.214, m);
}
function licence(x, no, z = 2.36, y = -0.099) {
  B(x - 0.205, y, z, x + 0.205, y + 0.043, z + 0.199, iron);
  label(String(no), x, y - 0.01, z + 0.042, 0.359, 0.108, ivory);
}
function pharmacy() {
  building(357461, '292 Dupont / Shoppers Drug Mart', sandBrick, (w, i, h) => {
    if (i === 3) {
      const stop = w * 0.654;
      room(0, stop, 3.25, '', 'empty', stucco, null, 13, 8);
      pharmacyFront(stop);
      for (let j = 0; j < 10; j++) {
        if (j === 6 || j === 7) continue;
        const l = 0.64 + j * 2.074;
        for (let k = 0; k < 4; k++) {
          const z = 0.405 + k * 0.533;
          B(l, 1.233, z, l + 2.03, 1.952, z + 0.059, pewter);
          for (let p = 0; p < 8; p++)
            B(
              l + 0.058 + p * 0.246,
              1.292,
              z + 0.061,
              l + 0.193 + p * 0.246,
              1.573,
              z + 0.242 + [0.04, 0.151, 0.091][(k + p) % 3],
              [ivory, blue, ruby, ivory, creamPink][(k + p) % 5],
            );
        }
      }
      panel(stop, w, 0, 0.108, h, sandBrick);
      for (let x = stop + 0.34; x < w - 0.08; x += 2.779)
        B(x - 0.072, -0.115, 0.124, x + 0.062, 0.123, h - 0.073, limestone);
      B(0, -0.283, 3.242, stop, 0.241, h + 0.398, ruby);
      B(0.095, -0.315, h + 0.399, stop + 0.087, 0.147, h + 0.539, zinc);
      for (let j = 0; j < 34; j++)
        panel((j * stop) / 34, (j * stop) / 34 + 0.015, -0.291, 3.267, h + 0.383, bordeaux);
      label('SHOPPERS', 9.33, -0.325, 4.399, 11.786, 1.07, ivory);
      label('DRUG MART', 11.71, -0.331, 3.691, 6.965, 0.49, ivory);
      rod(v(17.989, -0.274, 4.713), v(17.989, -0.384, 4.713), 1.208, ivory, 32);
      for (let j = 0; j < 16; j++) {
        const p = (k, r) =>
          v(17.989 + r * Math.cos((k * Math.PI) / 16), -0.396, 4.713 + r * Math.sin((k * Math.PI) / 16));
        tri(v(17.989, -0.396, 4.713), p(j, 1.137), p(j + 1, 1.137), blue);
        tri(v(17.989, -0.396, 4.713), p(j + 16, 1.137), p(j + 17, 1.137), ruby);
      }
      B(17.921, -0.408, 3.66, 18.074, -0.391, 5.79, ivory);
      B(16.89, -0.409, 4.593, 19.089, -0.391, 4.783, ivory);
      B(12.59, -0.938, 2.971, 16.09, 0.176, 3.153, zinc);
      licence(15.943, 292, 2.6, -0.163);
      emitter(v(14.42, -0.571, 2.8), 5.19, 24, 0xffeabc, 2);
    } else if (i === 1) {
      room(0, w, 3.34, '', 'care', limestone, null, 3, 0);
      panel(0, w, 0, 3.34, h, sandBrick);
    } else {
      panel(0, w, 0, 0.108, h, sandBrick);
      for (let x = 0.35; x < w - 0.12; x += 5.364) B(x - 0.103, -0.092, 0.1, x + 0.103, 0.06, h, limestone);
      B(0, -0.085, 0.1, w, 0.025, 0.571, concrete);
      if (i === 6) {
        grille(6.1, 10.77, -0.205, 2.66, 4.375);
        B(14.76, -0.139, 0.11, 19.438, 0.07, 3.68, ash);
        for (let k = 0; k < 13; k++) panel(14.81, 19.374, -0.143, 0.334 + k * 0.245, 0.372 + k * 0.245, zinc);
      }
    }
    return true;
  });
  for (const x of [47.42, 58.54, 69.35])
    for (const y of [1595.9, 1614.44]) plant(x, y, 5.71, 3.33, 2.017, 0.79, pewter);
  for (let y of [1588.38, 1605.3, 1621.13]) B(40.56, y, 5.71, 76.49, y + 0.18, 5.857, ash);
}
function west() {
  building(357515, '282 Dupont / Modern Laundry', plum, (w, i, h) => {
    if (i === 0) {
      room(0, w, 3.89, '', 'empty', plum, null, 5, 1);
      laundry(w, h);
      B(0.053, -0.21, 2.916, w - 0.05, -0.019, 3.951, coal);
      label('MODERN LAUNDRY', w / 2, -0.223, 3.466, w - 0.268, 0.352, sugar);
      label('& DRY CLEANING', w / 2, -0.222, 3.073, w - 1.7, 0.244, ivory, 0.1);
      B(w - 0.278, -0.561, 2.396, w - 0.106, 0.03, 4.236, zinc);
      place(v(w - 0.208, -1.148), Y, () => {
        B(-0.827, -0.078, 3.001, 0.811, 0.059, 4.226, cream);
        for (const s of pair)
          place(v(0, 0.088 * s), X.scale(-s), () => {
            label('2 HR', 0, 0, 3.612, 1.43, 0.332, iron);
            label('CLEANING', 0, 0, 3.236, 1.38, 0.141, blue);
          });
      });
      for (let j = 0; j < 3; j++) {
        const a = 3.263 + j * 0.991;
        B(a, 1.172, 0.302, a + 0.915, 1.987, 1.404, pewter);
        rod(v(a + 0.46, 1.169, 0.876), v(a + 0.46, 1.125, 0.876), 0.338, iron, 14);
        rod(v(a + 0.46, 1.124, 0.876), v(a + 0.46, 1.09, 0.876), 0.251, blue, 14);
      }
      for (let j = 0; j < 3; j++)
        lightwell((j * w) / 3, ((j + 1) * w) / 3, 3.89, h, plum, 1.33, 4.266, 6.188, ivory, 2);
      cap(w, h, plum);
      return true;
    }
    if (i === 1) {
      panel(0, w, 0, 0.1, h, plum);
      for (let j = 0; j < 10; j++) {
        const x = 0.46 + j * 0.937;
        tri(
          v(x, -0.054, 5.142),
          v(x + 0.92, -0.054, 6.387),
          v(x + 1.66, -0.054, 5.394),
          j % 2 ? steelBlue : slate,
        );
        tri(v(x + 0.472, -0.061, 5.493), v(x + 0.92, -0.061, 6.194), v(x + 1.283, -0.061, 5.646), ash);
      }
      return true;
    }
  });
  hip(87.65, 1587.72, 95.21, 1602.62, 6.77, 9.13, 1.841, shale);
  stack(93.233, 1598.81, 9.15, plum);
  building(357921, '284 Dupont / Krispy Kreme', plum, (w, i, h) => {
    if (i !== 3) return;
    room(0, w, 3.94, '', 'coffee', strawberry, null, 5, 0);
    pastry(w);
    B(0.031, -0.18, 3.02, w - 0.031, 0.01, 3.993, red);
    B(1.049, -0.214, 3.136, w - 1.054, -0.173, 3.856, ivory);
    label('KRISPY KREME', w / 2, -0.235, 3.405, w - 2.298, 0.289, ruby, 0.118);
    B(1.404, -0.246, 3.12, w - 1.408, -0.214, 3.345, green);
    label('DOUGHNUTS', w / 2, -0.259, 3.168, 2.34, 0.134, ivory);
    for (let k = 0; k < 2; k++)
      lightwell((k * w) / 2, ((k + 1) * w) / 2, 3.94, h, plum, 1.688, 4.696, 6.803, cream, 2, 2);
    cap(w, h, strawberry);
    return true;
  });
  hip(79.61, 1589.22, 86.93, 1602.13, 7.54, 9.186, 1.937, roof);
  stack(81.103, 1597.05, 9.09, plum);
}
const steelBlue = new M(0x586d78, 0.36);
// Raised stepped gables survive behind the first-floor shop additions.
function pitchedReturn(x, l, r, h, m, skin) {
  const z = h + 2.272;
  for (const s of pair) {
    const a = l + (r - l) * (s + 1) * 0.5;
    quad(v(x, a, h), v(x + 6.97, a, h), v(x + 6.97, (l + r) / 2, z), v(x, (l + r) / 2, z), skin);
    rod(v(x - 0.09, a, h), v(x - 0.09, (l + r) / 2, z), 0.097, cream, 4);
  }
  tri(v(x, l, h), v(x, r, h), v(x, (l + r) / 2, z), m);
  tri(v(x + 6.97, l, h), v(x + 6.97, r, h), v(x + 6.97, (l + r) / 2, z), m);
}
function corner() {
  building(358899, '272–268 Dupont / D&D Express Mart, XC Art Restoration, Subway', clay, (w, i, h) => {
    if (i === 1) {
      mart(w);
      room(0, 5.038, 3.88, 'D&D EXPRESS MART', 'market', strawberry, ruby, 3, 0, chalk, 0, 0.245);
      room(5.038, 10.19, 3.69, 'XC ART RESTORATION', 'art', plum, slate, 3, 2, cream, 0, 0.207);
      room(10.19, w, 3.753, '', 'diner', strawberry, null, 4, 2);
      B(10.304, -0.216, 3.06, w - 0.08, 0.012, 3.804, green);
      label('SUB', 11.775, -0.225, 3.206, 1.889, 0.417, sugar, 0.19);
      label('WAY', 13.764, -0.225, 3.206, 1.962, 0.417, ivory, 0.19);
      for (const [x, no] of [
        [0.173, 272],
        [5.199, 270],
        [10.35, 268],
      ])
        licence(x, no);
      for (let j = 0; j < 6; j++)
        lightwell(
          (j * w) / 6,
          ((j + 1) * w) / 6,
          3.88,
          h,
          clay,
          1.301,
          4.405,
          6.17,
          j < 2 ? ink : cream,
          2,
          (j % 2) + 1,
        );
      panel(5.038, 10.19, 0, 3.69, 3.88, clay);
      panel(10.19, w, 0, 3.753, 3.88, clay);
      cap(w, h, plum);
      return true;
    }
    if (i === 0) {
      panel(0, w, 0, 0.102, 3.884, plum);
      panel(8.646, w, 0, 3.884, h, plum);
      for (let j = 0; j < 3; j++)
        lightwell(j * 2.882, (j + 1) * 2.882, 3.884, h, plum, 1.47, 4.531, 6.237, cream, 1);
      // A low-relief interpretation of the wheel motif on the west wall.
      // No artwork or street photograph is baked into the game.
      B(0.109, -0.072, 0.708, w - 4.25, -0.008, 3.816, blue);
      const mid = 6.025;
      for (let j = 0; j < 32; j++) {
        const p = (k, r) =>
          v(mid + r * Math.cos((k * Math.PI) / 16), -0.093, 2.285 + r * Math.sin((k * Math.PI) / 16));
        tri(v(mid, -0.093, 2.285), p(j, 1.351), p(j + 1, 1.351), [ruby, ivory, ink, sugar][j >> 3]);
      }
      for (const q of pair) {
        tri(v(mid, -0.113, 2.148), v(mid + q * 1.376, -0.113, 2.829), v(mid + q * 0.451, -0.113, 2.222), ink);
        for (let j = 0; j < 7; j++) {
          const x = mid + q * (1.67 + j * 0.367),
            z = 1.944 + 0.437 * Math.sin(j * 1.188);
          rod(v(x, -0.109, z), v(x, -0.126, z), 0.127, j % 2 ? sugar : ivory, 8);
        }
      }
      for (let j = 0; j < 3; j++)
        B(w - 3.536 + j * 1.153, -0.092, 0.587, w - 2.452 + j * 1.153, 0.048, 2.656, zinc);
      cap(w, h, plum);
      return true;
    }
    if (i >= 5 && i <= 8) {
      panel(0, w, 0, 0.1, h, plum);
      return true;
    }
  });
  pitchedReturn(134.462, 1589.44, 1597.31, 6.94, plum, shale);
  hip(141.448, 1589.64, 149.692, 1598.46, 6.94, 9.211, 2.01, roof);
  stack(137.9, 1592.39, 9.432, clay);
  building(358898, '237–237A Spadina Road / Bruno Men’s Hairstyling', plum, (w, i, h) => {
    if (i === 0) {
      panel(0, 3.62, 0, 0.113, 3.644, plum);
      room(3.62, 9.03, 3.644, 'BRUNO', 'desk', ochre, bordeaux, 3, 2);
      for (let j = 0; j < 12; j++) {
        const z = 1.34 + j * 0.087;
        rod(v(8.71, -0.302, z), v(8.71, -0.302, z + 0.087), 0.101, [ivory, blue, ivory, ruby][j % 4], 8);
      }
      licence(8.83, '237A', 2.53);
      room(9.03, 15.041, 3.644, '237', 'desk', plum, null, 4, 0);
      panel(15.041, w, 0, 0.113, 3.644, plum);
      for (let j = 0; j < 6; j++)
        lightwell((w * j) / 6, (w * (j + 1)) / 6, 3.644, h, plum, 1.207, 4.337, 5.968, cream, 1);
      return true;
    }
    if (i >= 1 && i <= 6) {
      panel(0, w, 0, 0.1, h, clay);
      return true;
    }
  });
  B(135.52, 1607.26, 6.82, 138.57, 1611.75, 7.161, ash);
  plant(136.24, 1608.35, 7.16, 1.53, 1.25, 0.95);
}
// Each tenant occupies its recorded part of the mapped row. 262 and
// the eastern houses retain civic numbers where a shopfront is unverified.
function eastern() {
  building(358897, '266–264 Dupont / Polish Me & The Backyard Smokehouse', ochre, (w, i, h) => {
    if (i !== 1) return;
    salon(w);
    room(0, 4.97, 3.818, 'POLISH ME', 'care', stucco, creamPink, 3, 2, bordeaux);
    room(4.97, w, 3.818, 'THE BACKYARD', 'diner', plum, coal, 4, 1, sugar);
    for (let j = 0; j < 4; j++)
      lightwell((w * j) / 4, (w * (j + 1)) / 4, 3.818, h, ochre, 1.409, 4.591, 6.815, ivory, 2, 2);
    awning(5.182, w - 0.127, 0, 2.753, 1.06, coal);
    label('SMOKEHOUSE', 7.555, -1.105, 2.571, 2.56, 0.134, ivory);
    cap(w, h, ochre);
    return true;
  });
  hip(150.906, 1589.515, 160.904, 1597.728, 8.14, 10.038, 1.22, roof);
  building(357028, '262–260 Dupont / Wey Cup', strawberry, (w, i, h) => {
    if (i !== 1) return;
    coffee(w);
    room(0, w * 0.47, 3.754, '262', 'art', sandBrick, lead, 3, 2, ivory);
    room(w * 0.47, w, 3.754, 'WEY CUP', 'coffee', stucco, green, 4, 0, ivory);
    for (let j = 0; j < 3; j++)
      lightwell((w * j) / 3, (w * (j + 1)) / 3, 3.754, h, strawberry, 1.49, 4.464, 6.376, cream, 2);
    cap(w, h, cream);
    return true;
  });
  building(357248, '258–256 Dupont / Euphoria & Bete Suk', plum, (w, i, h) => {
    if (i !== 3) return;
    cafePair(w);
    room(0, w * 0.521, 3.579, 'EUPHORIA', 'coffee', cream, creamPink, 3, 1, bordeaux);
    room(w * 0.521, w, 3.579, 'BETE SUK', 'diner', plum, olive, 3, 0, sugar);
    // Separate coffee and dining rooms. A solid partition is visible
    // through each storefront when looking along Dupont.
    for(const u of [.156,w*.521-.153,w*.521+.155,w-.157])B(u-.041,.214,.163,u+.041,3.886,3.602,cream);
    flats(w,3.579,h,plum,1.161,4.718,6.979,ivory,2,'TLVS');
    // Clear the lower edge of the lettering, including the sloped fabric
    // at the wall. The two side arms remain below the signboard.
    awning(.099,w*.512,0,2.434,.712,bordeaux);
    cap(w, h, plum);
    return true;
  });
  hip(172.09, 1589.28, 182.034, 1598.87, 8.8, 10.96, 1.03, shale);
  building(357336, '252 Dupont / Casa Mezcal', stucco, (w, i, h) => {
    if (i === 9) {
      room(0, w, h, 'CASA MEZCAL', 'diner', ochre, orange, 2, 0, ink);
      awning(0.036, w - 0.038, 0, 2.718, 0.78, bordeaux);
      return true;
    }
    if (i === 5 || i === 7) {
      room(0, w, h, '', 'diner', ochre, null, 2, -1);
      return true;
    }
  });
  for (let j = 0; j < 3; j++) flowers(187.96 + j * 1.164, 1589.96, 1.223, bordeaux);
  building(357166, '248–246 Dupont / pair of brick houses', clay, (w, i, h) => {
    if (i !== 0) return;
    studioPair(w);
    // studioPair supplies both layouts. Keep the common shell, door
    // and lighting without superimposing a second row of kit furniture.
    room(0, w * 0.5, 3.656, '248', 'empty', plum, null, 4, 0);
    room(w * 0.5, w, 3.656, '246', 'empty', sandBrick, null, 4, 3, slate);
    for(const side of [0,1]){
      const step=(w*.5-.35)/4;
      for(let j=0;j<4;j++){
        const x=w*.5*side+.175+j*step;
        B(x+.17,.57,3.503,x+step-.17,.69,3.553,lamp);
      }
      emitter(v(w*.5*side+.175+step*(side?3.5:.5),.71,2.606),5.46,22,0xffdcac,2);
    }
    for (let k = 0; k < 2; k++)
      for(const [j,type] of [...(k?'RSVLHS':'TBLNCV')].entries()){
        const a=w*j/6,b=w*(j+1)/6, x=(a+b)*.5;
        const sill=4.29+3.467*k,head=sill+2.162;
        const d=(k?[1.45,1.61,1.39,1.66,1.53,1.363]:[1.832,2.062,1.615,1.993,1.874,1.546])[j];
        lightwell(a,b,sill-.634,sill+2.833,clay,1.235,sill,head,cream,1,1,d);
        furnish(type,x-.6175,x+.6175,0,sill,head,d);
        if(j<3){
          B(x-.751,-.173,head,x+.744,.068,head+.117,ivory);
          B(x-.073,-.197,head-.029,x+.078,.014,head+.188,sandBrick);
        }else{
          B(x-.733,-.183,sill-.159,x+.724,.038,sill-.083,cream);
          for(const q of [x-.481,x+.484])B(q-.063,-.148,sill-.332,q+.067,.013,sill-.153,sandBrick);
        }
      }
    cap(w, h, clay);
    return true;
  });
  hip(198.26, 1589.68, 213.069, 1602.863, 10.59, 12.591, 2.12, roof);
  building(356966, '244–238 Dupont / Ezra’s Pound', ochre, (w, i, h) => {
    if (i !== 1 && i !== 3 && i !== 5) return;
    if (i === 5) {
      room(0, w, 3.845, "EZRA'S POUND", 'coffee', clay, coal, 4, 1, cream);
      awning(0.12, w - 0.12, 0, 2.923, 0.97, ruby);
    } else room(0, w, 3.845, i === 1 ? '244' : '240', 'desk', ochre, olive, i === 1 ? 5 : 2, 0, cream);
    for (let j = 0; j < 2; j++)
      for (let k = 0; k < 3; k++)
        lightwell(
          (w * k) / 3,
          (w * (k + 1)) / 3,
          3.845 + 3.8875 * j,
          7.7325 + 3.8875 * j,
          ochre,
          1.303,
          4.61 + j * 3.8875,
          6.888 + j * 3.8875,
          iron,
          2,
        );
    cap(w, h, cream);
    return true;
  });
  plant(222.17, 1595.27, 11.62, 4.81, 2.913, 1.021);
}
function walmer() {
  for (const [id, name, m] of [
    [357899, '308–306 Dupont / Roti Cuisine of India', clay],
    [357934, '304–302 Dupont / Walmer pair', ochre],
  ]) {
    building(id, name, m, (w, i, h) => {
      if (i !== 1) return;
      if (id === 357899) roti(w);
      else walmerPair(w);
      if (id === 357899) {
        room(0, w * 0.51, 3.739, 'ROTI', 'diner', m, bordeaux, 3, 0, sugar);
        label('CUISINE OF INDIA', w * 0.26, -0.237, 3.078, w * 0.463, 0.124, ivory);
        // The C9033054 listing describes apartments on each floor.
        // Keep the glazed entry but furnish 306 as a residential threshold.
        room(w*.51,w,3.739,'306','empty',m,coal,3,2);
        emitter(v(w-.175-(w*.49-.35)/6,.71,2.689),5.46,22,0xffdcac,2);
      } else {
        room(0, w * 0.47, 3.739, '304', 'empty', m, null, 3, 0, iron);
        emitter(v(.175+(w*.47-.35)/6,.71,2.689),5.46,22,0xffdcac,2);
        // Side-specific cabinet and full-width workspace in walmerPair.
        // Do not repeat the generic counter in the doorway behind them.
        room(w * 0.47, w, 3.739, '302', 'empty', m, iron, 3, 2);
        emitter(v(w-.175-(w*.53-.35)/6,.71,2.689),5.46,22,0xffdcac,2);
      }
      flats(w,3.739,h,m,1.152,4.569,6.749,ivory,2,id===357899?'VTHL':'RBSN');
      cap(w, h, m);
      return true;
    });
    if(id===357934) yardEdges(id);
    const [h, p] = lots[id],
      x = p[1][0],
      r = p[2][0];
    hip(x, 1591.695, r, 1600.07, h, h + 2.152, 0.844, roof);
    if (id === 357899)
      for (const u of [x + 2.441, x + 7.259]) dormer(u, 1592.147, h + 0.176, 2.113, 1.884, m, ivory, roof, 2.361);
    stack(x + 2.309, 1597.31, h + 2.291, m);
  }
}
export function shops() {
  pharmacy();
  west();
  corner();
  eastern();
  walmer();
}

export { shops as previewSelection };
