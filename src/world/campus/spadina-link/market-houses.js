// Toronto Kensington Market HCD Plan Vol.2, Appendix D. Local x runs along
// the municipal edge. The photographs constrain roof silhouettes, bay counts
// and signage; room fixtures and the hidden roof junctions are estimates.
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
} from './detail.js';

// A through opening under a pair of bargeboards. The rear cross-gable dies
// into the slope instead of finishing as a triangular billboard.
export function gable(x, z, r, rise, d, y, m, trim, slates, opening = 0.38, arched = false) {
  const l = x - r,
    u = x + r,
    h = z + rise,
    apex = v(x, y, h);
  const s = z + rise * 0.063,
    t = z + rise * (0.93 - opening),
    a = x - r * opening,
    b = x + r * opening;
  const left = v(l, y, z),
    right = v(u, y, z),
    j = v(a, y, z + rise * (1 - opening)),
    k = v(b, y, j.z);
  tri(left, v(a, y, z), j, m);
  tri(v(b, y, z), right, k, m);
  panel(a, b, y, z, s, m);
  panel(a, b, y, t, j.z, m);
  tri(j, k, apex, m);
  lights(a, b, s, t, r > 2.35 ? 2 : 1, trim, y, 0.79);
  casing(a, b, y - 0.047, s, t, trim, 0.054);
  rail(a - 0.076, y - 0.119, s - 0.075, b + 0.076, y + 0.09, s + 0.017, trim);
  if (arched) {
    arc(x, y - 0.087, t - 0.099, r * opening + 0.057, 0.229, 0.052, trim, 11);
    for (let i = -2; i <= 2; i++)
      rod(v(x, y - 0.02, t - 0.302), v(x + r * opening * i * 0.38, y - 0.022, t - 0.03), 0.018, trim, 5);
  }
  for (const sign of [-1, 1]) {
    const u = x + sign * r;
    const a = v(u + sign * 0.077, y - 0.135, z - 0.07),
      b = v(x, y - 0.135, h + 0.055);
    const ridge=v(x,d,h+.055), eave=v(u+sign*.077,d,z-.07);
    if(sign<0)quad(a,b,ridge,eave,slates);else quad(a,eave,ridge,b,slates);
    const peak=v(x,y-.135,h-.097),foot=v(u+sign*.077,y-.135,z-.222);
    if(sign>0)quad(a,b,peak,foot,trim);else quad(a,foot,peak,b,trim);
    rod(a, b, 0.039, lead, 5);
    rod(v(u, y - 0.115, z - 0.122), v(x, y - 0.115, h - 0.122), 0.029, trim, 5);
    side(u, y, d, z - 0.07, z + 0.018, slates, sign < 0);
  }
  tri(v(x + r, d, z), v(x - r, d, z), v(x, d, h), slates);
}

// The City address points in the local St Andrew frame put No.8 at 3.5,
// No.6 at 7.3. The photo on p.193 identifies Ka Chi on the left.
export function stAndrewRoof(q, z, h) {
  const ka = q.no === '8',
    a = q.start,
    b = q.end,
    w = b - a;
  const x = ka ? a + 1.856 : b - 1.878,
    top = h - 1.79,
    r = 1.73;
  const pane = (l, u) => {
    const down = z + 0.242,
      up = top - 0.219;
    lights(l, u, down, up, 1, enamel, 0, 1.04);
    rail(l - 0.064, -0.094, down - 0.106, u + 0.061, 0.067, down + 0.015, limestone);
    casing(l, u, -0.018, down, up, cream, 0.058);
    rail(l, 0.054, up - 0.443, u, 0.124, up - 0.387, cream);
    for (let i = 0; i < 7; i++)
      panel(
        l + 0.019 + (i * (u - l - 0.04)) / 7,
        l + 0.089 + (i * (u - l - 0.04)) / 7,
        0.622,
        down,
        up,
        ka ? paint.cream : paint.gray,
      );
  };
  const spans = ka
    ? [
        [a + 0.692, a + 1.51],
        [a + 1.89, a + 2.74],
        [b - 1.27, b - 0.35],
      ]
    : [
        [a + 0.183, a + 1.135],
        [b - 2.97, b - 2.063],
        [b - 1.684, b - 0.79],
      ];
  let l = a;
  for (const [f, t] of spans) {
    panel(l, f, 0, z, top, wall.rust);
    panel(f, t, 0, z, z + 0.242, wall.rust);
    panel(f, t, 0, top - 0.219, top, wall.rust);
    pane(f, t);
    l = t;
  }
  panel(l, b, 0, z, top, wall.rust);
  // low eaves, descending clay tiles. Roof meets the flat plate at the back.
  const d = 3.47;
  quad(v(a, -0.117, top), v(b, -0.117, top), v(b, d, h + 0.021), v(a, d, h + 0.021), wall.ox);
  const end = ka ? a : b;
  tri(v(end, 0, top), v(end, 0, h), v(end, d, h), wall.brick);
  for (let j = 0; j < 13; j++) {
    const y = -0.122 + ((d + 0.118) * j) / 13,
      t = top + 0.017 + ((h - top + 0.02) * j) / 13;
    rail(a, y - 0.027, t - 0.026, b, y + 0.02, t + 0.018, wall.rust);
  }
  gable(x, top - 0.041, r, 2.409, 2.929, -0.162, paint.cream, enamel, wall.ox, 0.239);
  for (const side of [-1, 1]) {
    const p = x + side * (r - 0.033);
    B(p - 0.084, -0.081, top - 0.394, p + 0.084, 0.312, top + 0.771, wall.brown);
    B(p - 0.12, -0.099, top + 0.723, p + 0.12, 0.345, top + 0.79, limestone);
    pipe(p, 0.077, top + 0.79, top + 0.964, 0.05, lead, 5);
  }
  const board = ka ? paint.white : paint.violet;
  B(x - r + 0.018, -0.327, top - 0.487, x + r - 0.019, -0.121, top + 0.54, board);
  casing(x - r + 0.018, x + r - 0.019, -0.35, top - 0.487, top + 0.54, ka ? ink : enamel, 0.048);
  line(
    ka ? 'Ka Chi' : 'SAIGON lotus',
    x + (ka ? 0.165 : 0),
    -0.363,
    top + 0.127,
    ka ? 2.143 : 3.123,
    0.429,
    ka ? ink : cream,
    0,
    0.009,
  );
  line(
    ka ? 'KOREAN RESTAURANT' : 'AUTHENTIC VIET & VEGAN',
    x,
    -0.366,
    top - 0.263,
    2.816,
    0.132,
    ka ? paint.maroon : cream,
  );
  if (ka) {
    ellipse(x - 1.293, -0.36, top + 0.072, 0.45, 0.41, paint.red);
    ringFlower(x - 1.293, -0.371, top + 0.087, paint.white);
  }
}
function ringFlower(x, y, z, m) {
  for (let j = 0; j < 5; j++) {
    const a = j * Math.PI * 0.4;
    ellipse(x + 0.097 * Math.cos(a), y, z + 0.092 * Math.sin(a), 0.108, 0.09, m, 7);
  }
  ellipse(x, y - 0.005, z, 0.079, 0.079, paint.gold, 8);
}
export function stAndrewShop(q, z, t) {
  const ka = q.no === '8',
    a = q.start,
    b = q.end,
    x = (a + b) / 2;
  B(a, -0.128, z, b, 0.045, t, ka ? paint.white : wall.brick);
  // Semi-cylindrical rolls of the shared tile skirt.
  quad(v(a, -0.579, t - 0.089), v(b, -0.579, t - 0.089), v(b, 0.017, t + 0.352), v(a, 0.017, t + 0.352), wall.rust);
  for (let i = 0; i < 28; i++) {
    const p = a + ((i + 0.5) * (b - a)) / 28;
    rod(v(p, -0.596, t - 0.091), v(p, 0.013, t + 0.352), 0.067, wall.warm, 6);
  }
  rail(a, -0.637, t - 0.16, b, -0.035, t - 0.093, wall.brown);
  const last = q.cells.at(-1),
    mid = (last.a + last.b) / 2;
  if (ka) {
    line('Ka Chi', x + 0.27, -0.198, z + 0.372, 2.697, 0.429, ink, 3, 0.013);
    ringFlower(x - 1.383, -0.185, z + 0.331, paint.red);
    rail(a, -0.168, z, b, 0.039, z + 0.071, paint.maroon);
    // HCD vol. 2 p.193. Eight pictures in two rows at the far left.
    // Food and utensils are illustrated, not taken from an image.
    const pane=q.cells[0],left=pane.a+.088,right=pane.b-.104;
    rail(left,.188,.616,right,.247,1.514,iron);
    const tiles=[
      [paint.red,paint.orange,cream],[wall.rust,paint.green,paint.mango],
      [wall.brown,paint.red,cream],[ink,wall.honey,paint.orange],
      [paint.leaf,wall.red,paint.gold],[wall.ox,paint.mango,cream],
      [wall.plum,paint.orange,paint.leaf],[paint.wine,wall.sand,paint.scarlet],
    ];
    for(const [i,[bg,food,accent]]of tiles.entries()){
      const p=left+(i%4+.5)*(right-left)/4,h=i<4?.858:1.298;
      panel(p-.313,p+.313,.172,h-.201,h+.196,bg);
      if(i===3||i===7){
        B(p-.244,.148,h-.093,p+.238,.166,h+.124,iron);
        for(let j=0;j<3;j++)ellipse(p-.156+j*.151,.135,h+.024,.121,.165,j===1?accent:food,8);
      }else{
        const d=i===1?.332:i===2?.383:.453;
        ellipse(p,.156,h+.022,d+.052,.287,i%3?enamel:ink,12);
        ellipse(p,.149,h+.024,d,.224,food,11);
        for(let j=0;j<3+(i%3);j++){
          const t=(i*.727+j)*1.466;
          ellipse(p+d*.31*Math.cos(t),.139,h+.021+.054*Math.sin(t),.065,.053,j%2?accent:cream,6);
        }
      }
      panel(p-.171,p+.177,.138,h-.168,h-.147,cream);
    }
    // Dark-red parasol, above the window rather than the door.
    const cx=(left+right)*.5;
    for(let k=0;k<8;k++){
      const at=j=>v(cx+1.287*Math.cos(j*Math.PI/8),-.097-1.098*Math.sin(j*Math.PI/8),2.51);
      const p=at(k),q=at(k+1),c=v(cx,-.107,2.81);
      tri(c,q,p,k%2?paint.wine:paint.maroon);
      rod(c,p,.016,iron,5);
      quad(p,v(p.x,p.y,2.428),v(q.x,q.y,2.428),q,paint.wine);
    }
    for(const p of [left+.106,right-.102])rod(v(p,.016,2.164),v(cx,-.986,2.491),.022,lead,5);
  } else {
    const left = a - .694,
      right = a + 3.093;
    // Rounded hood over the shared landing. Keep the crown below the tile skirt.
    const centre=(left+right)*.5,r=(right-left)*.5;
    for(let j=0;j<12;j++){
      const at=(k,y)=>v(centre-r*Math.cos(k*Math.PI/12),y,z-.041+.681*Math.sin(k*Math.PI/12));
      const u=at(j,-1.193),p=at(j+1,-1.193);
      quad(u,p,at(j+1,.013),at(j,.013),paint.bottle);
      tri(v(centre,-1.193,z-.041),p,u,paint.bottle);
      rod(u,p,.022,paint.spruce,5);
    }
    rail(left,-1.205,z-.171,right,-1.095,z-.036,paint.bottle);
    line('SAIGON  LOTUS', (left + right) * 0.5, -1.223, z + 0.192, 2.52, 0.231, cream, 0, 0.008);
    // White half-transom above the green, raised-planter window.
    for (const p of [last.a, last.b, mid]) stile(p - 0.044, -0.082, 0.347, p + 0.045, 0.093, z, cream);
    rail(last.a, -0.09, 1.046, last.b, 0.13, 1.158, cream);
    B(last.a + 0.049, 0.176, 0.436, last.b - 0.047, 0.482, 0.718, fir);
    for (let k = 0; k < 6; k++) {
      const p = last.a + ((last.b - last.a) * (0.5 + k)) / 6;
      for (const s of [-1, 0, 1])
        tri(
          v(p, 0.304, 0.691),
          v(p + 0.136 * s, 0.286, 0.927 + s * 0.081),
          v(p + 0.104, 0.281, 0.701),
          s ? paint.leaf : paint.green,
        );
    }
    panel(last.a + 0.151, last.a + 0.589, 0.157, 1.694, 1.901, paint.black);
    line('OPEN', last.a + 0.372, 0.146, 1.804, 0.374, 0.132, lit.red);
  }
}
