// Interior arrangements are interpretive. Named tenants come from address
// points, OSM business records and the Market HCD photographs, not random
// replacements. s is the existing glass sill and +Y is inside the room.
import {
  B,
  v,
  tri,
  quad,
  rod,
  panel,
  rail,
  stile,
  pipe,
  ellipse,
  arc,
  line,
  wall,
  paint,
  lit,
  maple,
  fir,
  cream,
  brass,
  lead,
  stone,
  iron,
  zinc,
  ink,
  ash,
  slate,
  deep,
  enamel,
  tar,
  glass,
  shadow,
  satin,
  limestone,
  glow,
  lights,
  side,
  casing,
  under,
  shade,
  oriel,
  ring,
} from './detail.js';
function notice(x, y, z, w, h, m, text, col) {
  B(x - w / 2, y, z - h / 2, x + w / 2, y + 0.059, z + h / 2, m);
  line(text, x, y - 0.007, z, w - 0.143, h * 0.463, col, 0);
}
function shelf(a, b, z, m) {
  rail(a, 0.284, z - 0.057, b, 0.715, z, m);
  for (const p of [a + 0.071, b - 0.072]) stile(p - 0.018, 0.571, z - 0.229, p + 0.018, 0.609, z, m);
}
function jars(x, z, items, short = false) {
  items.forEach((m, i) => {
    const p = x + (i - (items.length - 1) * 0.5) * 0.141,
      t = z + (short ? 0.154 : 0.294);
    pipe(p, 0.438, z, t, 0.058, m, 7);
    pipe(p, 0.438, t, t + 0.039, 0.051, short ? brass : cream, 7);
    panel(p - 0.042, p + 0.042, 0.379, z + 0.049, t - 0.029, paint.ivory);
  });
}
function café(x, z, m) {
  pipe(x, 0.745, z, z + 0.39, 0.044, iron, 6);
  pipe(x, 0.745, z + 0.387, z + 0.439, 0.343, m, 10);
  for (const p of [x - 0.119, x + 0.153]) {
    pipe(p, 0.691, z + 0.44, z + 0.45, 0.096, enamel, 9);
    pipe(p, 0.691, z + 0.45, z + 0.548, 0.056, cream, 8);
    pipe(p, 0.691, z + 0.547, z + 0.551, 0.048, wall.brown, 8);
  }
  for (const p of [x - 0.479, x + 0.479]) {
    B(p - 0.139, 0.663, z + 0.043, p + 0.136, 0.96, z + 0.144, m);
    B(p - 0.137, 0.953, z + 0.101, p + 0.132, 1, z + 0.564, m);
  }
}
function crates(a, b, z, colours) {
  const width = (b - a) / colours.length;
  colours.forEach((m, j) => {
    const l = a + width * j,
      r = l + width - 0.027;
    B(l, 0.374, z, r, 0.815, z + 0.184, maple);
    panel(l + 0.024, r - 0.023, 0.367, z + 0.087, z + 0.118, fir);
    for (let k = 0; k < 5; k++) {
      const u = l + (k + 0.5) * (r - l) * 0.2;
      pipe(u, 0.531, z + 0.183, z + 0.291, 0.066, m, 7);
      pipe(u, 0.531, z + 0.289, z + 0.319, 0.022, paint.bottle, 5);
    }
  });
}
function coatRack(l, u, z, clothing) {
  rail(l, 0.775, z, u, 0.814, z + 0.036, brass);
  for (const p of [l, u]) stile(p - 0.027, 0.769, z - 1.093, p + 0.023, 0.818, z, iron);
  clothing.forEach((c, j) => {
    const x = l + ((j + 0.5) * (u - l)) / clothing.length;
    rod(v(x, 0.792, z), v(x, 0.729, z - 0.143), 0.01, brass, 5);
    quad(
      v(x - 0.143, 0.668, z - 0.249),
      v(x + 0.142, 0.668, z - 0.249),
      v(x + 0.062, 0.682, z - 0.113),
      v(x - 0.06, 0.682, z - 0.113),
      c,
    );
    B(x - 0.109, 0.663, z - 0.927, x + 0.106, 0.817, z - 0.236, c);
    panel(x - 0.011, x + 0.009, 0.657, z - 0.912, z - 0.273, ink);
  });
}
function ankle(a, b, z, m) {
  rail(a + 0.021, -0.106, 0.147, b - 0.024, 0.023, z - 0.077, m);
  for (let x = a + 0.087; x < b - 0.09; x += 0.117) panel(x, x + 0.011, -0.109, 0.155, z - 0.086, ink);
}
const citrus = [paint.green, paint.mango, paint.scarlet, paint.lime, paint.orange];
const oils = [paint.bronze, wall.honey, paint.bottle, paint.gold, paint.maroon];
function marketShop(id, i, j, a, b, t, l, u, s, p) {
  const x = (a + b) / 2,
    w = b - a;
  switch (id) {
    case 140516: // House of Moses, p.41
      for (const k of [0, 0.441, 0.851]) {
        shelf(l + 0.084, u - 0.078, s + 0.264 + k, paint.gold);
        jars(x, s + 0.264 + k, k === 0.441 ? citrus : oils, true);
      }
      for (const k of [-0.669, 0.646]) {
        pipe(x + k, 0.336, s + 0.161, s + 1.742, 0.016, iron);
        for (let n = 0; n < 4; n++) ring(x + k, 0.307, s + 0.367 + n * 0.288, 0.098, 0.119, brass, 0.017, 13);
      }
      ankle(a, b, s, paint.yellow);
      break;
    case 140515: // 146 Baldwin, juice counter at the west end
      if (j === 0) {
        notice(x, -0.923, t - 0.641, w - 0.243, 0.238, paint.bottle, "SADIE'S JUICE BAR", cream);
        crates(l + 0.053, u - 0.082, s, [paint.orange, paint.lime, paint.red]);
        shelf(l + 0.096, u - 0.074, s + 0.472, cream);
        jars(x, s + 0.472, citrus);
        // The higher return shelves are set behind the front juicers.
        for(const at of [l+.135,u-.192])B(at,.847,s+.418,at+.054,1.034,p-.356,paint.bottle);
        for(const [h,n] of [[1.339,5],[2.114,3]]){
          B(l+.117,.718,s+h-.063,u-.119,1.153,s+h,maple);
          for(let k=0;k<n;k++){
            const at=x+(k-(n-1)*.5)*.278,q=s+h+.294+(k%2)*.057;
            pipe(at,.899,s+h,q,.094,citrus[(k+n)%5],8);
            pipe(at,.899,q,q+.051,.075,k%2?cream:iron,8);
            panel(at-.042,at+.043,.802,s+h+.079,q-.043,cream);
          }
        }
        for (const p of [x - 0.838, x + 0.834]) {
          B(p - 0.094, 0.392, s + 0.471, p + 0.094, 0.616, s + 0.618, iron);
          pipe(p, 0.498, s + 0.614, s + 0.842, 0.088, paint.mango);
          pipe(p, 0.498, s + 0.839, s + 0.881, 0.094, ink);
        }
      } else if(j===2){
        // Set the service counter behind a smaller table, with an
        // espresso machine and a vertically stacked pair of cup racks.
        café(x-.28,s,maple);
        B(x+.113,.649,s,u-.093,1.144,s+.717,paint.ink);
        B(x+.073,.513,s+.715,u-.062,1.147,s+.79,cream);
        B(x+.233,.67,s+.789,u-.119,1.044,s+1.254,paint.wine);
        B(x+.261,.548,s+1.126,u-.137,.678,s+1.261,brass);
        for(const h of [1.635,2.12]){
          B(l+.104,.619,s+h,u-.115,.974,s+h+.047,fir);
          for(let k=0;k<4;k++){
            const v=l+.302+k*.33;
            pipe(v,.77,s+h+.048,s+h+.206,.079,k%2?paint.sky:cream,9);
            ring(v+.092,.732,s+h+.122,.046,.043,brass,.015,8);
          }
        }
      } else if (j === 4) {
        for(const at of [l+.145,u-.171])B(at,.787,s+1.476,at+.037,.855,s+2.323,brass);
        B(l+.085,.602,s+2.296,u-.102,.972,s+2.355,maple);
        for(let k=0;k<3;k++){
          const at=l+.123+k*.572;
          B(at,.621,s+2.356,at+.456,.942,s+2.608,[paint.wine,paint.bottle,paint.sky][k]);
          B(at-.013,.611,s+2.602,at+.467,.949,s+2.649,cream);
          panel(at+.148,at+.316,.615,s+2.437,s+2.512,cream);
        }
        coatRack(l + 0.166, u - 0.128, s + 1.473, [paint.sky, paint.ivory, paint.rose, wall.ox, paint.blue]);
      }else if(j===6){
        // Neutral cafe fit-out without asserting a tenant at 138.
        B(l+.106,.892,s+.044,u-.109,1.206,s+1.228,paint.bottle);
        B(l+.148,.793,s+.116,u-.124,1.114,s+.411,fir);
        for(const p of [l+.683,u-.711]){
          café(p,s,maple);
          pipe(p,.542,s+.484,s+.772,.044,paint.sky);
          for(const d of [-.075,.01,.058]){
            rod(v(p,.542,s+.731),v(p+d,.536,s+.943+d),.014,paint.green,5);
            pipe(p+d,.536,s+.943+d,s+1.024+d,.043,paint.rose,7);
          }
        }
        for(const y of [.401,1.03])B(x-.054,y,s,x+.051,y+.065,t-.512,brass);
        for(const h of [.48,1.023,1.47]){
          B(x-.552,.376,s+h,x+.551,.742,s+h+.052,maple);
          jars(x,s+h+.052,citrus,true);
        }
        for(const q of [l+.683,u-.711]){
          pipe(q,.643,s+1.602,t-.379,.014,ink);
          pipe(q,.643,s+1.481,s+1.628,.193,brass,12);
          pipe(q,.643,s+1.443,s+1.486,.149,glow,10);
        }
      }else café(x, s, maple);
      break;
    case 140308:
      if (i === 7) {
        coatRack(l + 0.129, u - 0.149, s + 1.438, [paint.red, paint.mango, paint.spruce, cream, paint.ink]);
        ankle(a, b, s, fir);
      } else {
        café(x, s, fir);
        pipe(x, 0.541, p - 0.547, p - 0.031, 0.017, ink, 5);
        pipe(x, 0.541, p - 0.662, p - 0.525, 0.152, glow, 8);
      }
      break;
    case 140148:
      if (j === 0) {
        rail(l + 0.039, 0.316, s + 0.094, u - 0.052, 0.882, s + 0.342, paint.gray);
        for (const q of [l + 0.302, u - 0.304])
          stile(q - 0.143, 0.769, s + 0.318, q + 0.143, 0.856, s + 0.679, paint.indigo);
      } else {
        // 295 College, public side of the medical centre.
        notice(x, 0.271, 1.963, w - 0.435, 0.354, paint.white, 'ROYAL CARE MEDICAL', paint.blue);
        panel(l + 0.091, u - 0.091, 0.246, s + 0.115, 1.551, paint.ivory);
        for (const p of [x - 0.659, x + 0.673]) {
          panel(p - 0.151, p + 0.15, 0.24, 1.073, 1.191, paint.blue);
          panel(p - 0.063, p + 0.063, 0.239, 0.974, 1.291, paint.blue);
        }
      }
      break;
    case 140653:
      if (i === 6) {
        if (j === 2) {
          notice(x, -0.923, t - 0.643, w - 0.176, 0.257, paint.cream, 'MOONBEAN', paint.maroon);
          for (const p of [x - 0.451, x + 0.413]) {
            B(p - 0.093, 0.432, s, p + 0.094, 0.692, s + 0.347, ink);
            pipe(p, 0.541, s + 0.347, s + 0.696, 0.138, wall.brown, 10);
            pipe(p, 0.541, s + 0.694, s + 0.749, 0.153, cream, 10);
          }
          ankle(a, b, s, paint.maroon);
        } else {
          for (const d of [-0.527, 0.527]) {
            ring(x + d, 0.548, s + 0.446, 0.379, 0.379, ink, 0.041, 15);
            for (let k = 0; k < 5; k++)
              rod(
                v(x + d, 0.56, s + 0.446),
                v(x + d + Math.cos(k * 1.257) * 0.366, 0.56, s + 0.446 + Math.sin(k * 1.257) * 0.366),
                0.009,
                iron,
                4,
              );
          }
          for (const [p, q, r, h] of [
            [-0.527, 0.446, -0.222, 0.916],
            [-0.222, 0.916, 0.182, 0.501],
            [0.182, 0.501, 0.527, 0.446],
            [0.527, 0.446, 0.314, 0.958],
            [0.314, 0.958, -0.222, 0.916],
          ])
            rod(v(x + p, 0.536, s + q), v(x + r, 0.536, s + h), 0.026, paint.red, 5);
        }
      } else if (i === 4) {
        // Red/white valance and stacked produce bins on St Andrew (p.198).
        for (let k = 0; k < 16; k += 2)
          panel(a + (k * w) / 16, a + ((k + 1) * w) / 16, -0.919, t - 0.75, t - 0.589, paint.red);
        for (const q of [s, s + 0.366])
          crates(l + 0.064, u - 0.061, q, q === s ? citrus.slice(1) : [paint.red, paint.green, paint.yellow]);
        ankle(a, b, s, paint.spruce);
      } else if (j === 1 || j === 2) {
        if (j === 1) notice(x, -0.923, t - 0.663, w - 0.196, 0.304, paint.sky, "SLEEPY PETE'S", ink);
        café(x, s, paint.cream);
        for (const d of [-0.626, 0.63]) ellipse(x + d, 0.276, s + 1.037, 0.197, 0.201, paint.mango, 12);
      } else if (j === 4 || j === 5) {
        if (j === 5) notice(x, -0.924, t - 0.669, w - 0.222, 0.264, wall.brown, 'KENSINGTON LEATHER', cream);
        coatRack(l + 0.109, u - 0.116, s + 1.732, [wall.ox, paint.charcoal, paint.bronze, paint.black, fir]);
        ankle(a, b, s, fir);
      } else {
        if (j === 8) notice(x, -0.932, t - 0.648, w - 0.197, 0.284, paint.charcoal, 'PASTA BAR', cream);
        for (let k = 0; k < 3; k++)
          panel(l, u, 0.087, 1.482 + k * 0.073, 1.553 + k * 0.073, [paint.red, paint.yellow, paint.green][k]);
        shelf(l + 0.296, u - 0.273, s + 0.411, paint.green);
        jars(x, s + 0.411, citrus);
        for (const q of [x - 0.83, x + 0.833]) pipe(q, 0.529, s + 0.417, s + 0.637, 0.135, iron, 8);
      }
      break;
    case 140110:
      if (i === 0 && j === 5) {
        notice(x, 0.236, 1.839, w - 0.221, 0.367, paint.wine, 'SAN COSME', cream);
        café(x, s, paint.red);
        B(x-.631,.882,s+.581,x+.574,1.061,s+.642,maple);
        for(const dx of [-.294,.127,.421]){
          pipe(x+dx,.96,s+.643,s+.779,.068,dx<0?wall.ox:wall.sand,8);
          pipe(x+dx,.96,s+.779,s+.856,.029,paint.bottle,6);
        }
      } else if (i === 1 && j === 1) {
        notice(x, 0.228, 1.876, w - 0.339, 0.352, paint.ivory, 'HANABUSA', paint.bronze);
        café(x, s, maple);
        for (let k = 0; k < 3; k++) pipe(x, 0.784, s + 0.445 + 0.073 * k, s + 0.516 + 0.073 * k, 0.116, wall.sand, 9);
      } else if(i===1&&j===3){
        // Service counter and a pass to the prep space, inside the glazing.
        B(l+.076,.446,s,u-.068,.936,s+.413,fir);
        B(l+.047,.378,s+.406,u-.058,.941,s+.479,stone);
        for(let i=0;i<3;i++){
          const p=l+.347+i*.34;
          for(let k=0;k<=i+1;k++)pipe(p,.628,s+.48+k*.062,s+.54+k*.062,.13,wall.sand,10);
          pipe(p,.628,s+.54+(i+1)*.062,s+.56+(i+1)*.062,.143,cream,9);
        }
        B(x+.147,.461,s+.474,u-.122,.893,s+1.182,zinc);
        for(const k of [x+.328,u-.311]){
          pipe(k,.684,s+1.173,s+1.384,.091,iron);
          B(k-.041,.319,s+.816,k+.053,.479,s+.943,ink);
        }
        B(l+.126,.719,s+1.677,u-.125,.767,s+1.808,maple);
        B(l+.179,.699,s+1.577,u-.246,.737,s+1.678,glow);
      } else if(i===1&&j===4){
        // Two unwinding samples above the low piles of folded cloth.
        for(const [at,finish,drop] of [[x-.633,paint.wine,.72],[x+.354,paint.ivory,.47]]){
          B(at-.32,.716,p-.713,at+.32,.822,p-.622,brass);
          B(at-.263,.677,p-.703-drop,at+.263,.731,p-.618,finish);
          for(const d of [.083,.132])panel(at-.264,at+.264,.671,p-.703-drop+d,p-.685-drop+d,paint.bronze);
        }
        // Shelf, textile samples and a recessed cabinet.
        B(l+.118,.66,s,u-.157,1.061,s+.465,maple);
        for(const h of [.467,.802,1.14]){
          B(l+.091,.408,s+h,u-.129,.996,s+h+.062,fir);
          const n=h<.6?5:4;
          for(let k=0;k<n;k++){
            const p=l+.163+(u-l-.307)*k/n,q=p+(u-l-.307)/n-.058;
            for(let row=0;row<2+(k%2);row++)
              B(p+.007*row,.434+.031*row,s+h+.063+.072*row,q-.016*row,.804,
                s+h+.132+.072*row,[paint.ivory,paint.wine,paint.bottle,paint.sky][(row+k)%4]);
          }
        }
      } else if(i===1&&j===6){
        // 75 Kensington, fixtures inspired by the hair-care business.
        // Exact fit-out and installation date unknown.
        for(const p of [l+.629,u-.617]){
          B(p-.383,.743,s+.472,p+.384,.919,s+1.791,maple);
          panel(p-.333,p+.332,.732,s+.529,s+1.741,paint.sky);
          for(const side of [-1,1])B(p+side*.36-.016,.694,s+.548,p+side*.36+.017,.737,s+1.699,glow);
          B(p-.457,.423,s+.419,p+.456,.917,s+.474,cream);
          pipe(p,.419,s,s+.311,.062,zinc);
          B(p-.227,.253,s+.31,p+.227,.591,s+.39,ink);
          B(p-.224,.251,s+.387,p+.231,.347,s+.816,wall.brown);
        }
        B(x-.537,.577,s+.033,x+.544,.904,s+1.755,fir);
        for(const h of [.237,.669,1.116,1.499]){
          B(x-.543,.312,s+h,x+.537,.618,s+h+.052,brass);
          jars(x,s+h+.052,oils,h>1.24);
        }
      } else if (i === 3 && j === 0) {
        notice(x, 0.214, 1.994, w - 0.477, 0.322, ink, 'TRIBAL EYE', paint.gold);
        // Tribal Eye's product catalogue lists black soap and shea butter.
        // Display the bars, jars and lids behind the existing glass.
        B(l+.123,.572,s,u-.129,.853,s+.319,fir);
        for(const h of [.319,.658,.938]){
          const z=s+h;
          B(l+.091,.376,z,u-.112,.869,z+.052,maple);
          for(let k=0;k<7;k++){
            const p=l+.262+k*(u-l-.538)/6;
            if(h===.319||k>3){
              B(p-.113,.409,z+.052,p+.106,.616,z+.139,ink);
              B(p-.041,.405,z+.05,p+.047,.619,z+.145,wall.sand);
              if(k<5)B(p-.092,.514,z+.14,p+.086,.742,z+.219,wall.brown);
            }else{
              pipe(p,.564,z+.052,z+.181,.082,cream,9);
              pipe(p,.564,z+.179,z+.209,.088,k===1?paint.bottle:ink,9);
              panel(p-.046,p+.041,.479,z+.087,z+.145,paint.gold);
            }
          }
        }
      } else if (i === 3 && j === 3) {
        // The return at 71 has a dark, vertically split display right of the door.
        B(l+.093,.39,s,u-.102,.792,s+.48,maple);
        for(const q of [l+.126,x,u-.126])B(q-.025,.244,s,q+.025,.292,t-.47,ink);
        for(let k=0;k<3;k++){
          const z=s+.477+k*.351;
          B(l+.049,.296,z,u-.049,.778,z+.048,ink);
          for(let f=0;f<7;f++){
            const p=l+.26+(u-l-.52)*f/6;
            B(p-.118,.421,z+.048,p+.104,.692,z+.163+.045*((f+k)%3),[wall.ox,paint.bottle,cream][(f+k)%3]);
          }
        }
      } else if (i === 0 && j === 3) {
        for (let n = 0; n < 7; n++)
          panel(
            l + ((u - l) * n) / 7,
            l + ((u - l) * (n + 1)) / 7,
            0.274,
            s,
            s + 0.242,
            [paint.red, paint.orange, paint.yellow, paint.green, paint.sky, paint.blue, paint.violet][n],
          );
        café(x, s + 0.233, paint.aqua);
      } else {
        shelf(l + 0.094, u - 0.086, s + 0.342, fir);
        jars(x, s + 0.342, oils);
        ankle(a, b, s, paint.spruce);
      }
      break;
    case 140470: // Nassau return
      if (j === 2) {
        for (let k = 0; k < 3; k++) {
          const t = s + 0.214 + k * 0.402;
          shelf(l + 0.111, u - 0.096, t, iron);
          jars(x, t, oils, true);
        }
      } else café(x, s, zinc);
      break;
    case 140620:
      if (j === 2 || j === 6) {
        for (const t of [s + 0.247, s + 0.683]) {
          shelf(l + 0.075, u - 0.069, t, paint.gray);
          for (const n of [-2, -1, 0, 1, 2]) {
            const p = x + n * 0.39;
            B(p - 0.151, 0.311, t, p + 0.128, 0.681, t + 0.193, n < 0 ? wall.sand : wall.brown);
            panel(p - 0.123, p + 0.089, 0.299, t + 0.075, t + 0.127, cream);
          }
        }
      } else
        coatRack(
          l + 0.136,
          u - 0.119,
          s + 1.446,
          j === 1 ? oils : [paint.maroon, cream, paint.indigo, wall.grey, paint.charcoal],
        );
      break;
    case 140627:
      coatRack(l + 0.114, u - 0.177, s + 1.477, [paint.blue, paint.spruce, paint.charcoal, paint.cream]);
      break;
    case 140918:
      if (j === 5 || j === 6) {
        B(l + 0.178, 0.49, s + 0.083, u - 0.159, 0.865, s + 0.554, fir);
        rail(l + 0.151, 0.415, s + 0.546, u - 0.141, 0.879, s + 0.607, cream);
        B(x - 0.231, 0.518, s + 0.604, x + 0.236, 0.637, s + 0.923, ink);
      } else {
        panel(l + 0.04, u - 0.04, 0.316, 1.099, 1.762, paint.cream);
        for (const p of [x - 0.263, x + 0.269]) B(p - 0.143, 0.339, s, p + 0.154, 0.831, 1.021, paint.bronze);
      }
      break;
  }
}
// Front rooms are not visible from the orthos. Draw furnishings only inside
// existing wells. The layouts here indicate which distinct items can fit the
// shallow return, projecting window, paired sash or larger reception space.
function valance(l, u, t, m) {
  const x = (l + u) / 2;
  for (let k = 0; k < 7; k++) {
    const a = l + ((u - l) * k) / 7,
      b = l + ((u - l) * (k + 1)) / 7;
    tri(v(a, 0.218, t - 0.091), v(b, 0.218, t - 0.091), v((a + b) / 2, 0.224, t - 0.186), m);
  }
  rail(l, 0.207, t - 0.104, u, 0.269, t - 0.026, m);
}
function blind(l, u, t, length, m) {
  const s = t - length;
  panel(l + 0.033, u - 0.033, 0.319, s, t, m);
  for (let z = s; z < t - 0.029; z += 0.104) rail(l + 0.038, 0.288, z, u - 0.036, 0.324, z + 0.018, paint.gray);
}
function drape(l, u, s, t, m) {
  for (const sign of [-1, 1]) {
    const x = sign === 1 ? l + 0.036 : u - 0.036,
      r = (u - l) * 0.162 * sign;
    const y = s + (t - s) * 0.366;
    for (const [b, h, p, q] of [
      [s, y, r * 0.707, r * 0.372],
      [y, t, r * 0.372, r],
    ]) {
      quad(v(x, 0.288, b), v(x + p, 0.314, b), v(x + q, 0.314, h), v(x, 0.288, h), m);
      quad(v(x + p, 0.314, b), v(x + p * 0.841, 0.238, b), v(x + q * 0.841, 0.238, h), v(x + q, 0.314, h), m);
    }
    rod(v(x, 0.233, y), v(x + r * 0.424, 0.241, y), 0.026, brass, 5);
  }
}
function reading(x, s, m) {
  B(x - 0.343, 0.392, s, x + 0.331, 0.738, s + 0.257, fir);
  rail(x - 0.37, 0.374, s + 0.255, x + 0.361, 0.759, s + 0.306, maple);
  const p = x + 0.121;
  pipe(p, 0.548, s + 0.312, s + 0.59, 0.025, brass);
  pipe(p, 0.548, s + 0.565, s + 0.781, 0.126, m, 8);
  for (let j = 0; j < 3; j++)
    B(
      x - 0.321,
      0.411,
      s + 0.306 + j * 0.046,
      x - 0.088,
      0.651,
      s + 0.348 + j * 0.046,
      [paint.bottle, paint.ivory, paint.maroon][j],
    );
}
function houseplant(x, s, m) {
  pipe(x, 0.42, s, s + 0.179, 0.103, m);
  pipe(x, 0.42, s + 0.161, s + 0.191, 0.115, wall.ox);
  for (let j = 0; j < 5; j++) {
    const p = x + (j - 2) * 0.086,
      h = s + 0.542 - Math.abs(j - 2) * 0.077;
    tri(v(x, 0.386, s + 0.17), v(p, 0.407, h), v(p + 0.06, 0.375, h - 0.134), j < 2 ? paint.bottle : paint.green);
  }
}
function shutters(l, u, s, t, m) {
  const q = Math.min(0.217, (u - l) * 0.209);
  for (const x of [l - 0.076 - q, u + 0.076]) {
    stile(x, -0.075, s, x + q, -0.029, t, m);
    for (let h = s + 0.071; h < t - 0.052; h += 0.166)
      rail(x + 0.027, -0.093, h, x + q - 0.029, -0.071, h + 0.019, paint.bronze);
  }
}
function sunburst(l, u, t, m) {
  const mid = (l + u) * 0.5,
    r = (u - l) * 0.5;
  for (let n = 0; n <= 6; n++) {
    const h = (n * Math.PI) / 6;
    rod(v(mid, 0.037, t - 0.025), v(mid + r * Math.cos(h), 0.034, t + r * 0.462 * Math.sin(h)), 0.017, m, 5);
  }
}
function vestibule(id, i, a, b, t, c) {
  const x = (a + b) / 2,
    w = b - a,
    top = Math.min(t - 0.245, (c === 'p' ? 0.711 : 0.309) + 2.426);
  const hood = (m, trim) => {
    const l = x - 0.792,
      u = x + 0.792;
    quad(v(l, -0.64, top + 0.062), v(u, -0.64, top + 0.062), v(u, 0.02, top + 0.456), v(l, 0.02, top + 0.456), m);
    rail(l, -0.677, top - 0.053, u, -0.575, top + 0.073, trim);
    for (let j = 0; j < 7; j++) {
      const p = l + ((u - l) * j) / 6;
      rod(v(p, -0.662, top + 0.064), v(p, 0.016, top + 0.463), 0.022, trim, 5);
    }
    for (const p of [l + 0.093, u - 0.093]) rod(v(p, -0.01, top - 0.524), v(p, -0.562, top - 0.046), 0.041, trim, 5);
  };
  if (c === 'd') {
    if ([141258, 140986, 141164, 140979, 141094, 141122, 140880].includes(id) && w > 1.732)
      hood(lead, id === 140986 ? paint.indigo : cream);
    if ([141044, 141148, 141262, 141238, 140942, 141111, 141239, 141067].includes(id)) {
      const r = Math.min(w * 0.391, 0.558);
      arc(x, -0.138, top + 0.076, r, 0.292, 0.084, wall.brown, 12);
      for (let n = 0; n < 9; n++) {
        const v = (n * Math.PI) / 8;
        ellipse(x + r * Math.cos(v), -0.222, top + 0.076 + 0.288 * Math.sin(v), 0.031, 0.041, limestone, 5);
      }
    }
    if (id===140895 && (i===20 || i===30 || i===36)){
      // A narrow painted casing and a stone lintel, without the alternating
      // rustication on the earlier pair at the south end of the row.
      const r=Math.min(w*.397,.622), wood=i===30?paint.indigo:paint.ivory;
      for(const sign of [-1,1]){
        const a=x+r*sign;
        B(a-.052,-.079,.294,a+.053,.026,top-.277,wood);
        B(a-.076,-.096,.263,a+.075,.021,.446,stone);
      }
      B(x-r-.096,-.089,top-.296,x+r+.096,.027,top-.163,stone);
    } else if ([141118, 140895, 140914, 141042, 140971, 140265, 140246].includes(id)) {
      for (const d of [-1, 1]) {
        const p = x + Math.min(w * 0.397, 0.622) * d;
        for (let n = 0; n < 5; n++)
          B(p - 0.061, -0.077, 0.46 + n * 0.443, p + 0.062, 0.027, 0.695 + n * 0.443, limestone);
      }
    }
  } else if ([141062, 140987, 140945, 140916, 140992, 141264, 141261, 141075, 141113, 140324].includes(id)) {
    const r = Math.min(w * 0.428, 0.841);
    for (const d of [-1, 1]) {
      const p = x + r * d;
      rod(v(p, -0.527, top - 0.78), v(x + r * d * 0.463, -0.524, top - 0.083), 0.038, cream, 5);
      arc(x + r * d * 0.821, -0.543, top - 0.209, 0.137, 0.121, 0.025, cream, 11, 0, Math.PI * 2);
    }
  }
}
export function streetRoom(id, i, j, a, b, t, c) {
  const w = b - a,
    x = (a + b) / 2;
  if ((c==='p'||c==='d')&&[141101,141166,141162,141260].includes(id))return;
  if (c === 'p' || c === 'd') return vestibule(id, i, a, b, t, c);
  if (c === 'i') return;
  // These oriels already have furniture on the projecting sill.
  if(c==='b' && [141059,141111,140153,140175,140246,140880,140914,140916,
      140942,140945,140971,140987,141238,141264].includes(id))return;
  if (c === 'b') {
    const l = x - w * 0.236,
      u = x + w * 0.236;
    // The oriel front is 0.52 m forward of the wall.
    rail(l, -0.302, 0.719, u, -0.035, 0.829, fir);
    for (let k = 0; k < 4; k++) {
      const p = l + 0.109 + k * 0.114;
      B(p, -0.267, 0.832, p + 0.073, -0.076, 1.033 + k * 0.024, [paint.wine, paint.bronze, wall.ox, cream][k]);
    }
    pipe(u - 0.194, -0.183, 0.832, 1.24, 0.022, brass);
    pipe(u - 0.194, -0.183, 1.211, 1.412, 0.123, cream, 8);
    return;
  }
  const g = c === 'g',
    r = Math.min(w * (g ? 0.446 : c === 't' ? 0.379 : 0.291), g ? 2.43 : c === 't' ? 1.118 : c === 'r' ? 1.072 : 0.761);
  const l = x - r,
    u = x + r,
    s = 0.027 + (t - 0.027) * (g ? 0.14 : 0.218),
    p = t - (t - 0.027) * (g ? 0.098 : 0.162) - (c === 'r' ? Math.min(r, (t - 0.027) * 0.248) : 0);
  if (g) return marketShop(id, i, j, a, b, t, l, u, s, p);
  if (c === 'r') sunburst(l, u, p, cream);
  if (p - s < 0.634 || r < 0.363) return;
  // For these windows filledBay already constructs the primary interior.
  // Only add secondary fittings here, in front of the furniture.
  if(id===140298){
    if(j===1){
      for(const [dx,h,finish] of [[.186,.342,wall.ox],[.432,.221,paint.bottle]]){
        const v=l+dx;
        pipe(v,.385,s+.015,s+h,.083,finish,9,.098);
        pipe(v,.385,s+h,s+h+.073,.098,finish,9,.039);
        pipe(v,.385,s+h+.073,s+h+.141,.039,finish,9);
      }
      valance(l,u,p,paint.indigo);
    }else{
      B(l+.033,.383,p-.045,u-.041,.422,p,iron);
      for(const q of [l+.191,u-.243]){
        pipe(q,.401,p-.454,p-.037,.011,brass,5);
        pipe(q,.401,p-.604,p-.449,.109,cream,9);
      }
    }
    return;
  }
  if(id===141122||id===140153||id===141261||id===140175||id===140987||id===141263){
    if(id===141122||id===141263&&i===17)shutters(l,u,s,p,paint.bottle);
    else if(id===140175||id===140153&&i===11)valance(l,u,p,paint.wine);
    else{
      const y=.239,h=p-(id===141261?.293:.178);
      B(l+.04,y,h,u-.04,y+.083,h+.056,brass);
      for(const a of [l+.089,l+.17,u-.107])pipe(a,y+.019,h-.077,h,.027,wall.ox,6);
    }
    return;
  }
  if(id===140637){
    if(j===0)valance(l,u,p,paint.wine);
    else{
      for (const q of [l+.108,u-.107])
        for(let k=0;k<4;k++){
          const d=q+(q<x?1:-1)*.056*k;
          panel(d-.025,d+.028,.243+.019*(k%2),s+.142,p-.054,k%2?paint.cream:wall.sand);
        }
    }
    return;
  }
  if(id===140993){
    if(i===12)valance(l,u,p,paint.spruce);
    else{
      const d=x+.174;
      B(d-.159,.211,s+.028,d+.158,.422,s+.287,maple);
      panel(d-.134,d+.134,.207,s+.071,s+.266,wall.ox);
      ellipse(d,.198,s+.157,.128,.115,cream);
      for(const q of [l+.122,l+.222])B(q,.274,s+.017,q+.073,.49,s+.279,iron);
    }
    return;
  }
  if(id===141166){
    if(j===0)valance(l,u,p,paint.indigo);
    if(j===2||j===3){
      const right=j===3,edge=right?u-.317:l+.049;
      B(edge,.241,s+.063,edge+.255,.461,s+.418,right?stone:wall.ox);
      B(edge+.019,.271,s+.418,edge+.231,.413,s+.464,brass);
      for(const h of [.098,.154,.237])panel(edge+.048,edge+.224,.236,s+h,s+h+.016,cream);
      if(!right)blind(l,u,p,.342,paint.ivory);
    }
    if(c==='r')valance(l,u,p,wall.ox);
    return;
  }
  if(id===141059 || id===141164 || id===141111 || id===141075){
    if(id===141111)shutters(l,u,s,p,paint.bottle);
    if(id===141164&&i===5)valance(l,u,p,paint.green);
    if(id===141075)valance(l,u,p,wall.brown);
    return;
  }
  switch (id) {
    case 140986:
      if (c === 't') {
        drape(l, u, s, p, paint.cream);
        reading(x - 0.248, s, glow);
        houseplant(x + 0.494, s, wall.sand);
        for (let j = -2; j <= 2; j++)
          stile(x + j * 0.341 - 0.012, 0.029, p - 0.36, x + j * 0.341 + 0.012, 0.078, p - 0.034, cream);
        rail(l, 0.034, p - 0.38, u, 0.084, p - 0.347, cream);
      } else {
        blind(l, u, p, 0.61, cream);
        houseplant(x, s, paint.indigo);
      }
      break;
    case 140880:
      if (i === 3 || i === 51 || i === 65) {
        drape(l, u, s, p, cream);
        reading(x, s, paint.rose);
      } else if (i === 55 || i === 59) {
        blind(l, u, p, 0.674, paint.ivory);
        houseplant(x - 0.19, s, wall.rust);
      } else {
        valance(l, u, p, paint.wine);
        reading(x, s, cream);
      }
      break;
    case 140895:
      if(i===18&&j===3){
        const z=s+.287;
        B(l+.086,.447,s,u-.087,.842,z,maple);
        B(l+.058,.397,z,u-.063,.86,z+.038,cream);
        for(let k=0;k<6;k++){
          const d=l+.138+k*.061;
          B(d,.481,z+.039,d+.056,.672,z+.255+.033*(k%3),[paint.wine,paint.indigo,wall.ox][k%3]);
        }
        reading(u-.294,z+.039,glow);
      }else if(i===20||i===34){
        valance(l,u,p,i===20?paint.bottle:paint.indigo);
        B(l+.039,.349,s,u-.04,.744,s+.097,cream);
        houseplant(i===20?x-.193:x+.168,s+.098,wall.sand);
      }else if(i===22||i===32&&j===1){
        B(l+.064,.416,s+.009,u-.059,.863,s+.196,maple);
        for(let n=0;n<5;n++){
          const at=l+.112+n*.084;
          B(at,.447,s+.197,at+.075,.622,s+.449+.038*(n%3),[paint.wine,cream,paint.green][n%3]);
        }
        houseplant(u-.274,s+.197,wall.ox);
      }else if ((i === 18 && j === 0) || i === 32) {
        drape(l, u, s, p, paint.ivory);
        houseplant(x, s, wall.honey);
      } else if (i === 26 || i === 36) {
        reading(x, s, glow);
        shutters(l, u, s, p, paint.spruce);
      } else blind(l, u, p, (p - s) * 0.523, cream);
      break;
    case 141162:
    case 141062:
    case 141238:
      if (c === 't') {
        drape(l, u, s, p, cream);
        reading(x + 0.327, s, glow);
        houseplant(x - 0.486, s, wall.ox);
      } else if (c === 'r') {
        valance(l, u, p, paint.indigo);
        houseplant(x, s, wall.sand);
      } else {
        blind(l, u, p, (p - s) * 0.426, cream);
        reading(x, s, paint.bronze);
      }
      break;
    case 141260:
      if(j===1){
        drape(l,u,s,p,wall.sand);
        B(l+.092,.385,s+.02,u-.103,.876,s+.176,fir);
        for(const [dx,rh] of [[-.321,.257],[-.085,.319],[.124,.283],[.313,.223]]){
          B(x+dx,.419,s+.181,x+dx+.082,.612,s+.18+rh,wall.brown);
          panel(x+dx,.413,s+.24,x+dx+.082,s+.26,brass);
        }
      }else{
        valance(l,u,p,paint.wine);
        houseplant(x-.417,s,wall.rust);
      }
      break;
    case 141042:
    case 141038:
    case 140942:
      if (j === 0 || j === 1) {
        shutters(l, u, s, p, paint.bottle);
        blind(l, u, p, (p - s) * 0.329, cream);
      } else {
        drape(l, u, s, p, paint.cream);
        reading(x, s, glow);
      }
      break;
    case 140918:
    case 141258:
    case 140914:
    case 140971:
    case 141094:
    case 141261:
      if (c === 't') {
        valance(l, u, p, paint.ivory);
        reading(x - 0.161, s, paint.mango);
      } else {
        blind(l, u, p, (p - s) * 0.47, cream);
        houseplant(x, s, wall.ox);
      }
      break;
    case 141264:
    case 140945:
    case 140987:
    case 141262:
    case 140916:
    case 140992:
      if (i === 8 || i === 13 || i === 17) {
        shutters(l, u, s, p, paint.charcoal);
        reading(x, s, cream);
      } else {
        drape(l, u, s, p, paint.cream);
        houseplant(x + 0.112, s, wall.sand);
      }
      break;
    case 140516:
    case 140110:
    case 140653:
    case 140148:
    case 140470:
    case 140620:
      if (c === 's') blind(l, u, p, (p - s) * 0.548, cream);
      else {
        rail(l + 0.019, 0.324, s + 0.037, u - 0.017, 0.733, s + 0.162, maple);
        jars(x, s + 0.162, oils, true);
      }
      break;
    case 141118:
    case 141148:
    case 140265:
    case 140246:
      if (j < 2) {
        blind(l, u, p, (p - s) * 0.677, wall.pale);
        houseplant(x, s, wall.rust);
      } else {
        drape(l, u, s, p, cream);
        reading(x, s, paint.cream);
      }
      break;
    default:
      if (c === 't') {
        reading(x - 0.194, s, paint.ivory);
        houseplant(x + 0.424, s, wall.clay);
      } else if (c === 'r') {
        houseplant(x, s, paint.gray);
      } else {
        drape(l, u, s, p, cream);
        reading(x, s, glow);
      }
  }
}
export function utilityWall(id, i, w, h) {
  const x = w * 0.5;
  if (id === 141158 && i === 6) {
    const u = w - 0.349;
    pipe(u, -0.163, 0.239, h + 0.246, 0.118, zinc, 9);
    B(u - 0.152, -0.317, h - 0.235, u + 0.159, 0.016, h + 0.184, lead);
    for (let y = 0.495; y < h; y += 0.867) rail(u - 0.154, -0.294, y, u + 0.161, 0.012, y + 0.047, iron);
  } else if (id === 141157 && i === 11) {
    rail(0.06, -0.651, 2.87, w - 0.052, 0.019, 2.977, ink);
    for (const u of [0.145, w - 0.141]) rod(v(u, -0.014, 3.344), v(u, -0.649, 2.948), 0.024, zinc, 5);
    for (const u of [0.21, w - 0.227]) rail(u - 0.125, -0.133, 2.51, u + 0.126, -0.045, 2.612, paint.mango);
  } else if (id === 141263 && i === 16) {
    const p = w - 0.424;
    pipe(p, -0.227, 0.142, h + 0.231, 0.085, zinc);
    rail(0.133, -0.106, h - 0.242, w - 0.086, 0.021, h - 0.072, paint.spruce);
    for (const y of [0.462, 1.678, 2.941]) B(p - 0.109, -0.322, y, p + 0.108, 0.017, y + 0.071, iron);
  } else if (id === 140460 && i === 3) {
    rail(0.077, -0.088, 0.117, w - 0.068, 0.027, 0.537, stone);
    B(0.326, -0.082, 1.3, 0.799, 0.013, 1.608, fir);
    line('22', 0.56, -0.089, 1.449, 0.325, 0.172, cream);
  }
}
export function collegeBell(q) {
  const [first, , middle, last] = q.cells;
  // Printed purple stripe stays on the glass, clear of the pair of doors.
  for (const p of [first, middle, last]) {
    const m = (p.a + p.b) / 2;
    panel(p.a + 0.056, p.b - 0.052, 0.077, 0.689, 0.776, paint.violet);
    panel(p.a + 0.056, p.b - 0.052, 0.078, 0.781, 0.825, cream);
    if (p === first) {
      B(m - 0.331, 0.362, 0.404, m + 0.348, 0.697, 1.316, paint.charcoal);
      B(m - 0.309, 0.296, 1.189, m + 0.317, 0.503, 1.902, ink);
      panel(m - 0.283, m + 0.281, 0.282, 1.241, 1.848, paint.ivory);
      line('ORDER', m, 0.271, 1.764, 0.382, 0.104, paint.violet);
      for (let k = 0; k < 3; k++) {
        ellipse(m - 0.161, 0.269, 1.351 + k * 0.127, 0.112, 0.091, [wall.sand, paint.orange, paint.mango][k], 9);
        panel(m - 0.061, m + 0.181, 0.266, 1.329 + k * 0.127, 1.367 + k * 0.127, paint.indigo);
      }
    } else {
      pipe(m, 0.633, 1.763, 2.39, 0.012, iron);
      pipe(m, 0.633, 1.649, 1.765, 0.168, p === middle ? paint.violet : glow, 10);
      pipe(m, 0.633, 1.626, 1.648, 0.145, lit.white, 10);
    }
  }
}
export function cecilWall(a, b, j) {
  const x = (a + b) * 0.5;
  for (const z of [1.073, 2.406, 3.186, 7.38]) B(a - 0.154, -0.208, z, a + 0.169, 0.081, z + 0.126, wall.rust);
  rail(a, -0.118, 0.136, b, 0.021, 0.554, wall.brown);
  if (j === 1 || j === 4) {
    const l = x - 0.762,
      u = x + 0.765;
    B(l, 0.187, 0.967, u, 0.34, 1.962, fir);
    for (const [p, m] of [
      [l + 0.307, paint.ivory],
      [l + 0.759, paint.mango],
      [u - 0.312, paint.sky],
    ]) {
      panel(p - 0.187, p + 0.184, 0.171, 1.126, 1.771, m);
      for (let k = 0; k < 4; k++) panel(p - 0.133, p + 0.141, 0.163, 1.217 + k * 0.096, 1.243 + k * 0.096, ink);
    }
  } else {
    rail(x - 0.866, 0.379, 0.793, x + 0.838, 0.874, 0.881, maple);
    for (const p of [x - 0.626, x - 0.052, x + 0.602]) B(p - 0.124, 0.468, 0.885, p + 0.102, 0.796, 1.033, wall.sand);
  }
}
export function loftRoom(a, b, j) {
  const x = (a + b) / 2,
    r = (b - a) * 0.5 - 0.26;
  if (j === 0 || j === 3 || j === 6) drape(x - r, x + r, 0.491, 3.39, paint.cream);
  else if (j === 1 || j === 4) blind(x - r, x + r, 3.503, 1.23, cream);
  if (j === 2 || j === 4) {
    shelf(x - r + 0.142, x + r - 0.157, 0.954, lead);
    houseplant(x - 0.276, 0.956, wall.ox);
    houseplant(x + 0.219, 0.955, stone);
  } else reading(x, 0.483, j === 0 ? paint.sky : glow);
}
