// The City footprint does not split independent tenants. Fit-outs are laid out
// in each measured window bay, without changing the door or the collision ring.
// Inferred furniture always stays inside the glazing. The side shelves and rear
// counters deliberately leave a view through the centre of the shop.
import {
  B,
  v,
  quad,
  tri,
  panel,
  paint,
  lit,
  wall,
  iron,
  cream,
  brass,
  ash,
  deep,
  ink,
  lead,
  rod,
  stone,
  satin,
  zinc,
  enamel,
  oak,
  maple,
  fir,
  pipe,
  ellipse,
  ring,
  line,
  arc,
  under,
  side,
  rail,
  stile,
  tube,
  glass,outerGlass,place,
  casing,
} from './detail.js';

function bench(a, b, y, bottom, top, m, cap, width = 0.466) {
  B(a + 0.04, y + 0.017, bottom, b - 0.039, y + width, top - 0.044, m);
  B(a, y, top - 0.044, b, y + width + 0.013, top, cap);
}
function table(a, b, y, h, m) {
  B(a, y, 0.162 + h - 0.06, b, y + 0.612, 0.162 + h, m);
  for (const s of [a + 0.062, b - 0.081])
    B(s - 0.026, y + 0.096, 0.162, s + 0.026, y + 0.528, 0.162 + h - 0.06, iron);
}
function stool(x, y, m) {
  pipe(x, y, 0.168, 0.745, 0.041, iron, 6);
  pipe(x, y, 0.162, 0.193, 0.179, iron, 7);
  pipe(x, y, 0.745, 0.818, 0.161, m, 9);
}
function skirt(l, r, y, z, t, base, edge, n) {
  panel(l, r, y, z, t, base);
  for (let j = 1; j < n; j++) {
    const p = l + ((r - l) * j) / n;
    panel(p - 0.008, p + 0.008, y - 0.006, z, t, edge);
  }
}
function pendant(x, y, t, drop, material, r) {
  const top = t - drop;
  pipe(x, y, top, t, 0.012, iron, 4);
  pipe(x, y, top - 0.057, top, 0.037, brass, 6);
  pipe(x, y, top - 0.194, top - 0.052, r, material, 8);
  pipe(x, y, top - 0.211, top - 0.194, r * 0.79, lit.white, 8);
}
function art(x, y, z, w, h, fr, m, n) {
  B(x - w / 2, y, z - h / 2, x + w / 2, y + 0.03, z + h / 2, fr);
  panel(x - w * 0.459, x + w * 0.459, y - 0.002, z - h * 0.455, z + h * 0.455, cream);
  panel(x - w * 0.394, x + w * 0.394, y - 0.005, z - h * 0.393, z + h * 0.393, m);
  ellipse(x - w * 0.171, y - 0.008, z + h * 0.145, w * 0.316, Math.min(h * 0.329, w * 0.31), n, 13);
  tri(
    v(x - w * 0.367, y - 0.011, z - h * 0.383),
    v(x + w * 0.363, y - 0.011, z - h * 0.383),
    v(x + w * 0.133, y - 0.011, z + h * 0.066),
    fr,
  );
}
function bottle(x, y, z, h, m, cap = cream) {
  const r = h * 0.199;
  panel(x - r, x + r, y, z, z + h * 0.808, m);
  panel(x - r * 0.458, x + r * 0.458, y, z + h * 0.786, z + h, m);
  panel(x - r, x + r, y - 0.003, z + h * 0.145, z + h * 0.441, cap);
}
function stack(x, y, z, s, n, m, edge) {
  for (let j = 0; j < n; j++) {
    const h = z + j * 0.038;
    panel(x - s, x + s, y, h, h + 0.03, m);
    panel(x - s, x + s, y - 0.004, h + 0.03, h + 0.037, edge);
  }
  under(x - s, x + s, y, y + 0.246, z + n * 0.038, m);
}
function crock(x, y, z, r, h, m, edge) {
  // Turned vessels use a shared octagonal section with a flared rim.
  const p = (i, t, k) =>
    v(x + Math.cos((i * Math.PI) / 4) * r * k, y + Math.sin((i * Math.PI) / 4) * r * k, z + h * t);
  for (let i = 0; i < 8; i++) {
    quad(p(i, 0, 0.65), p(i + 1, 0, 0.65), p(i + 1, 0.84, 1), p(i, 0.84, 1), m);
    quad(p(i, 0.84, 1), p(i + 1, 0.84, 1), p(i + 1, 1, 1), p(i, 1, 1), edge);
    tri(p(i, 1, 1), p(i + 1, 1, 1), v(x, y, z + h * 0.901), m);
  }
}
function taskStrip(l, r, y, t, length = 0.167) {
  B(l, y, t - 0.076, r, y + length, t - 0.024, satin);
  under(l + 0.042, r - 0.042, y + 0.015, y + length - 0.015, t - 0.078, lit.white, true);
}
function plant(x, y, z, r, petals) {
  crock(x, y, z, r, r * 1.63, cream, paint.blue);
  for (let j = 0; j < 5; j++) {
    const u = x + (j - 2) * r * 0.541,
      k = z + r * (3.28 + Math.cos(j * 2.114) * 0.429);
    tri(v(x - r * 0.15, y, z + r), v(x + r * 0.15, y, z + r), v(u, y - 0.073, k), paint.leaf);
    ellipse(u, y - 0.081, k, r * 0.74, r * 0.703, petals, 8);
    ellipse(u, y - 0.084, k, r * 0.264, r * 0.21, paint.orange, 6);
  }
}
function retailBag(x, y, z, w, h, m, strap) {
  B(x - w * 0.48, y, z, x + w * 0.48, y + w * 0.455, z + h, m);
  for (const p of [-0.22, 0.22]) {
    panel(x + w * (p - 0.029), x + w * (p + 0.035), y - 0.011, z + 0.027, z + h, strap);
  }
  rail(x - w * 0.499, y - 0.018, z + h * 0.789, x + w * 0.499, y + 0.042, z + h * 0.84, strap);
  arc(x, y + 0.043, z + h, w * 0.22, w * 0.193, 0.012, strap, 8);
}
function condiment(x, y, z, m) {
  bottle(x - 0.047, y, z, 0.186, paint.wine);
  bottle(x + 0.047, y, z, 0.208, m);
  B(x - 0.12, y - 0.025, z, x + 0.13, y + 0.108, z + 0.033, fir);
}
function archDesk(l, r, y, h, m) {
  bench(l, r, y, 0.162, h, m, stone, 0.643);
  B(l + 0.161, y + 0.13, h, l + 0.492, y + 0.342, h + 0.04, lead);
  B(l + 0.204, y + 0.261, h + 0.04, l + 0.441, y + 0.354, h + 0.189, iron);
  B(l + 0.124, y + 0.239, h + 0.189, l + 0.535, y + 0.303, h + 0.422, ink);
  panel(l + 0.15, l + 0.512, y + 0.235, h + 0.21, h + 0.406, paint.blue);
}
function wallScreen(x, y, z, w, h, m, letters) {
  panel(x - w / 2, x + w / 2, y, z - h / 2, z + h / 2, m);
  casing(x - w / 2, x + w / 2, y - 0.008, z - h / 2, z + h / 2, satin, 0.028);
  line(letters, x, y - 0.017, z, w * 0.873, h * 0.411, lit.white);
}
function upperTrack(a, b, y, t, n) {
  rail(a, y, t - 0.073, b, y + 0.052, t - 0.023, iron);
  for (let j = 0; j < n; j++) {
    const p = a + ((b - a) * (j + 0.5)) / n;
    tube(v(p, y, t - 0.068), v(p, y - 0.053, t - 0.177), 0.037, iron, 6);
    ellipse(p, y - 0.09, t - 0.173, 0.053, 0.053, lit.white, 8);
  }
}
function pass(a, b, d, z, t, m) {
  panel(a, b, d - 0.061, z, t, m);
  for (let h = z + 0.376; h < t; h += 0.381) rail(a, d - 0.398, h, b, d - 0.068, h + 0.042, satin);
}
function fanWall(l, r, t, fan) {
  const mid = (l + r) / 2;
  bench(l, r, 0.83, 0.162, 0.688, maple, oak);
  for (let k = 0; k < 3; k++) {
    const z = 0.697 + 0.455 * k;
    rail(l, 1.101, z, r, 1.346, z + 0.037, stone);
    for (let i = 0; i < 9; i++) {
      const u = l + ((i + 0.5) * (r - l)) / 9;
      pipe(
        u,
        1.213,
        z + 0.038,
        z + 0.34,
        0.062,
        [paint.maroon, paint.blue, paint.sky, paint.lime, paint.mango, cream][(i + k) % 6],
        6,
      );
    }
  }
  fan(mid, 0.289, 0.827, Math.min(0.894, (r - l) * 0.468));
  for (let i = 0; i < 6; i++) {
    const u = l + ((i + 0.5) * (r - l)) / 6;
    ellipse(u, 0.242, 0.751, 0.158, 0.133, i % 2 ? paint.rose : paint.yellow, 8);
  }
}

// 376–378 has a single fan at the south end. The long return displays
// porcelain, upright frames and stationery rather than three repeated fans.
function trading(q, panes, t, d, fan) {
  const { start: a, end: b } = q;
  taskStrip(a + 0.241, b - 0.24, 1.136, t);
  fanWall(panes[0].a + 0.072, panes[0].b - 0.072, t, fan);
  for(const [idx,bay]of panes.slice(1,3).entries()){
    const l=bay.a+.089,r=bay.b-.093;
    const back=d-(idx?.591:.143);
    for(const u of [l,r-.061])stile(u,back-.227,.171,u+.061,back,t-.102,oak);
    for(let k=0;k<4;k++){
      const z=.688+.451*k;
      B(l,back-.281,z,r,back+.047,z+.053,oak);
      for(let n=0;n<3+idx;n++){
        const u=l+(n+.5)*(r-l)/(3+idx);
        if((k+idx+n)%3===1)stack(u,back-.091,z+.053,.113,3+k%2,cream,paint.blue);
        else crock(u,back-.097,z+.053,.118,.177+.037*k,cream,n%2?paint.wine:paint.bottle);
      }
    }
    taskStrip(l+.062,r-.071,back-.292,t);
  }
  let p = 0;
  for (const { a: l, b: r } of panes.slice(1)) {
    const y = [1.076, 1.332, 0.887, 1.16][p];
    bench(l + 0.023, r - 0.021, y, 0.162, 0.636, oak, brass);
    for (let j = 0; j < 3; j++) {
      const h = 0.651 + j * 0.463;
      rail(l + 0.037, y - 0.031, h, r - 0.034, y + 0.382, h + 0.035, brass);
      if ((p === 0 && j === 1) || (p === 2 && j === 2)) {
        art((l + r) / 2, y + 0.155, h + 0.212, 0.445, 0.346, brass, paint.sky, paint.gold);
        stack(l + 0.314, y + 0.095, h + 0.038, 0.149, 6, paint.ivory, paint.blue);
      } else if ((p + j) % 2) {
        for (let i = 0; i < 4; i++)
          crock(
            l + ((i + 0.5) * (r - l)) / 4,
            y + 0.149,
            h + 0.035,
            0.122,
            0.167 + (i % 2) * 0.115,
            cream,
            i === 2 ? brass : paint.blue,
          );
      } else {
        for (let k = 0; k < 3; k++)
          stack(
            l + ((k + 0.5) * (r - l)) / 3,
            y + 0.074,
            h + 0.042,
            0.153,
            3 + k,
            paint.ivory,
            j ? brass : paint.wine,
          );
      }
    }
    p++;
  }
  displayCases(panes);
  pass(a + 0.167, b - 0.163, d, 0.272, 2.176, wall.sand);
}
function tapPhong(q, panes, d, t, dish) {
  // Aisles behind both doors, display depth changes at each mullion.
  const { start: a, end: b } = q;
  for (const [j, p] of panes.entries()) {
    const l = p.a + 0.054,
      r = p.b - 0.048,
      x = (l + r) / 2,
      y = [1.261, 1.32, 0.97, 1.761, 1.139, 0.816, 1.253][j];
    // Restaurant equipment at 360. Reserve the first pane for
    // commercial stockpots, the last one for the tiered steamers.
    // Individual products and quantities are inferred, within the glass.
    if(j===0||j===6){
      const steamer=j===6;
      bench(l,r,y,.163,.451,lead,satin,.604);
      const width=r-l;
      for(const u of [l+.02,r-.02])
        stile(u-.019,y,.444,u+.019,y+.45,2.214,iron);
      for(const [i,z] of (steamer?[.464,1.285]:[.464,1.061,1.676]).entries()){
        rail(l,y-.014,z-.027,r,y+.569,z+.009,satin);
        const count=steamer?2:i===0?2:3;
        for(let k=0;k<count;k++){
          const u=l+width*(k+.5)/count, centre=y+.23;
          const radius=Math.min(.204,width/count*.344);
          const bottom=z+.011;
          if(steamer){
            const levels=[3,4,2,3][i*2+k];
            for(let level=0;level<levels;level++){
              const h=bottom+level*.148;
              pipe(u,centre,h,h+.145,radius,k===1?oak:maple,12);
              pipe(u,centre,h+.024,h+.033,radius+.006,brass,12);
              pipe(u,centre,h+.128,h+.143,radius+.008,k===1?maple:oak,12);
              const pos=u+Math.cos(level*3)*.049;
              B(pos-.024,centre-radius-.012,h+.06,pos+.023,centre-radius+.012,h+.101,cream);
            }
            const h=bottom+levels*.148;
            pipe(u,centre,h,h+.048,radius+.006,maple,12,radius*.843);
            arc(u,centre,h+.041,.042,.051,.011,oak,7,0,Math.PI);
          }else{
            const h=bottom+(i===0?.333:i===1?.272:.196)+.028*((k+i)%2);
            pipe(u,centre,bottom,h,radius,i===0?satin:enamel,13);
            pipe(u,centre,h-.024,h+.011,radius+.009,zinc,13);
            for(const sign of [-1,1]){
              const a=u+radius*sign;
              tube(v(a,centre,h-.093),v(a+.042*sign,centre,h-.061),.019,iron,5);
              tube(v(a+.042*sign,centre-.054,h-.061),v(a+.042*sign,centre+.054,h-.061),.017,ink,5);
            }
            pipe(u,centre,h+.012,h+.049,radius+.016,satin,13,radius*.667);
            pipe(u,centre,h+.047,h+.09,.033,ink,8);
            panel(u-.038,u+.038,centre-radius-.006,bottom+.072,bottom+.129,paint.red);
          }
        }
      }
      continue;
    }
    if(j===1){
      // Short raised plate bench; the larger suspended wok occupies
      // the height previously taken up by the two highest shelves.
      bench(l,r,y,.163,.651,maple,brass,.534);
      for(const u of [l+.19,r-.187]){
        stack(u,y+.125,.653,.122,6,cream,paint.blue);
        tube(v(u,y+.234,1.176),v(u,y+.234,2.186),.016,iron,6);
      }
      rail(l,y+.197,2.141,r,y+.277,2.193,brass);
      for(const [i,f]of [.219,.565,.853].entries()){
        const u=l+f*(r-l),k=1.416+.184*(i%2),radius=[.286,.176,.149][i];
        tube(v(u,y+.126,k),v(u,y+.222,2.168),.027,iron,6);
        ellipse(u,y+.069,k,2*radius,1.92*radius,i?satin:ink,16);
        ring(u,y+.06,k,radius,radius*.96,zinc,.016,16);
        ellipse(u,y+.05,k,1.32*radius,1.261*radius,i?lead:ash,12);
      }
      continue;
    }
    const width=r-l,offset=j===3?.19:j===2?.083:-.061;
    const depth=y+offset;
    bench(l,r,depth,.162,.459,lead,satin,.414);
    const shelfHeights=j===2?[.463,.821,1.332]:j===3?[.463,.98,1.696]:
      j===4?[.463,.784,1.098,1.51,1.948]:[.463,.883,1.427,1.769];
    for(const u of [l+.01,r-.01])stile(u-.013,depth,.454,u+.015,depth+.363,2.257,zinc);
    for(const [k,h]of shelfHeights.entries()){
      const front=depth+.037*(k%2);
      rail(l,front-.017,h,r,front+.38,h+.034,satin);
      const z=h+.035;
      if(j===4){
        if(k===1||k===3){
          dish(l+.037,r-.042,front+.195,z,k===1?4:2,k===1?brass:satin);
        }else{
          for(const [f,n] of (k===0?[[.226,4],[.583,5],[.819,2]]:[[.193,3],[.698,5]]))
            stack(l+f*width,front+.061,z,Math.min(width*.115,.142),n,cream,k===2?paint.wine:paint.bottle);
        }
      }else if(j===3){
        // Baskets, stock bins and long bread pans in a deeper bay.
        const qty=k===1?2:k===2?4:3;
        for(let i=0;i<qty;i++){
          const u=l+width*(i+.5)/qty,g=Math.min(.229,width*.427/qty),d=front+.186;
          const high=z+.199+.066*((i+k)%3);
          B(u-g,d-.145,z,u+g,d+.157,high,k===2?enamel:satin);
          B(u-g-.007,d-.156,high,u+g+.007,d+.163,high+.023,iron);
          B(u-g+.011,d-.131,high+.021,u+g-.011,d+.142,high+.028,lead);
          B(u-.064,d-.179,z+.081,u+.064,d-.142,z+.107,brass);
          if(k===1)for(let t=0;t<6;t++)panel(u-g+.056,u+g-.058,d-.152,z+.114+.017*t,z+.122+.017*t,lead);
        }
      }else if(j===5&&k>=2){
        for(const [u,count]of [[l+width*.211,3],[l+width*.752,5]]){
          for(let n=0;n<count;n++){
            const z0=z+n*.042;
            pipe(u,front+.185,z0,z0+.041,.093+n*.009,n%2?brass:iron,12);
            tube(v(u,front+.185,z0+.027),v(u+.251,front+.226,z0+.046),.018,oak,5);
          }
        }
      }else{
        const qty=j===5?2:k===0?4:3;
        for(let n=0;n<qty;n++){
          const u=l+width*(n+(n===1?.579:.468))/qty;
          const radius=Math.min(.154,width*.381/qty);
          crock(u,front+.143+.074*((k+n)%2),z,radius,
            .123+.048*((3*k+2*n)%4),k?paint.bronze:cream,ink);
        }
      }
    }
    if(j===2){
      rail(l,depth+.057,2.213,r,depth+.084,2.25,iron);
      for(const [s,radius,angle,h] of [[.196,.216,-.175,1.826],[.514,.139,.22,1.952],[.794,.178,.121,1.797]]){
        const u=l+width*s,d=depth+.083;
        const c=h+radius+.081;
        tube(v(u+angle*.24,d,c),v(u+angle*.24,d,2.228),.009,brass,5);
        place(v(u,d,0),v(Math.cos(angle),Math.sin(angle),0),()=>{
          tube(v(0,0,h),v(angle*.24,0,c),.024,oak,6);
          ellipse(0,-.041,h,2*radius,2*radius,angle<0?iron:satin,18);
          ring(0,-.049,h,radius*.873,radius*.873,cream,.016,18);
          ellipse(0,-.056,h,1.35*radius,1.35*radius,lead,13);
        });
      }
    }
  }
  for (const cell of q.cells.filter((c) => c.key === 'D')) {
    const u = (cell.a + cell.b) * 0.5;
    taskStrip(u - 0.071, u + 0.072, 0.916, t, 2.164);
    skirt(u - 0.801, u + 0.809, d - 0.047, 0.219, 2.26, wall.sand, deep, 3);
    for (let j = 0; j < 3; j++) {
      const z = 0.518 + j * 0.593;
      for (let k = 0; k < 4; k++) {
        const p = u - 0.601 + k * 0.408;
        B(p - 0.181, d - 0.395, z, p + 0.18, d - 0.082, z + 0.34, k === 1 ? paint.wine : paint.ivory);
        ellipse(p, d - 0.406, z + 0.171, 0.227, 0.221, iron, 8);
      }
      rail(u - 0.806, d - 0.42, z - 0.044, u + 0.81, d - 0.046, z, iron);
    }
  }
}
function market(q, panes, d, t) {
  const { start: a, end: b, store, no } = q,
    first = panes[0],
    last = panes.at(-1),
    x = (a + b) * 0.5;
  switch (store) {
    case 'SAHAR': {
      const l = first.a + 0.065,
        r = first.b - 0.064;
      table(l, r, 1.153, 0.376, ink);
      retailBag(l + 0.41, 1.26, 0.538, 0.641, 0.609, paint.red, ink);
      retailBag(r - 0.428, 1.334, 0.538, 0.537, 0.784, paint.green, ink);
      for (const u of [l + 0.414, r - 0.44]) panel(u - 0.111, u + 0.111, 1.224, 0.662, 0.744, cream);
      skirt(l, r, d - 0.022, 0.166, 2.318, wall.sand, lead, 8);
      for (let i = 0; i < 4; i++)
        retailBag(
          l + ((i + 0.5) * (r - l)) / 4,
          d - 0.359,
          1.269,
          0.372,
          0.492,
          [paint.indigo, paint.wine, paint.bottle, ink][i],
          paint.bronze,
        );
      rail(l,d-.43,1.226,r,d-.071,1.269,oak);
      for(const p of [l+.034,r-.039])stile(p-.018,d-.342,.162,p+.018,d-.311,1.23,brass);
      wallScreen(x + 0.333, d - 0.076, 2.176, 2.061, 0.301, paint.blue, 'BAGS & LUGGAGE');
      break;
    }
    case 'JJ INTERNATIONAL': {
      const l = first.a + 0.082,
        r = first.b - 0.083;
      bench(l, r, 1.438, 0.162, 0.616, wall.sand, brass);
      for (let j = 0; j < 3; j++) {
        const h = 0.621 + 0.47 * j;
        rail(l, 1.442, h, r, 1.817, h + 0.039, enamel);
        for (let i = 0; i <= j + 2; i++)
          crock(
            l + ((r - l) * (i + 0.5)) / (j + 3),
            1.599,
            h + 0.043,
            0.123,
            0.329 - 0.073 * j,
            j === 1 ? paint.sky : cream,
            paint.indigo,
          );
      }
      const u = (last.a + last.b) * 0.5;
      table(u - 0.51, u + 0.498, 0.823, 0.694, oak);
      plant(u, 0.944, 0.857, 0.225, paint.rose);
      for (let j = 0; j < 3; j++)
        art(
          a + 0.78 + j * 1.549,
          d - 0.056,
          1.47,
          0.94,
          1.283,
          brass,
          [paint.red, paint.indigo, paint.bottle][j],
          cream,
        );
      break;
    }
    case 'FURONTO IMPEX': {
      const l = first.a + 0.084,
        r = last.b - 0.102;
      bench(l, r, 1.126, 0.162, 0.733, paint.blue, stone);
      for (let k = 0; k < 4; k++)
        retailBag(
          l + ((k + 0.5) * (r - l)) / 4,
          1.221,
          0.735,
          0.412,
          k === 2 ? 0.57 : 0.321,
          [ink, paint.blue, paint.red, paint.ivory][k],
          brass,
        );
      for (let j = 0; j < 2; j++) {
        const z = 1.022 + j * 0.588;
        rail(l, d - 0.461, z, r, d - 0.072, z + 0.046, enamel);
        for (let i = 0; i < 5; i++)
          stack(
            l + ((i + 0.5) * (r - l)) / 5,
            d - 0.361,
            z + 0.053,
            0.199,
            4 + i,
            [cream, iron, paint.sky, paint.wine, paint.bronze][i],
            enamel,
          );
      }
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    case 'GOLDEN SHINE TRADING': {
      const l = first.a + 0.031,
        r = last.b - 0.042;
      bench(l, r, 1.291, 0.162, 0.692, cream, iron);
      for (let i = 0; i < 3; i++) {
        const u = l + ((i + 0.5) * (r - l)) / 3;
        B(u - 0.034, 1.533, 0.691, u + 0.034, 1.617, 1.89, brass);
        for (let k = 0; k < 3; k++) {
          const h = 1.184 + k * 0.331;
          rail(u - 0.479, 1.461, h, u + 0.479, 1.616, h + 0.032, brass);
          for (let j = 0; j < 5; j++) {
            const p = u - 0.373 + j * 0.182;
            ring(
              p,
              1.469,
              h - 0.1,
              0.054,
              0.117,
              [brass, paint.sky, paint.wine, cream, paint.green][j],
              0.012,
              9,
            );
            ellipse(p, 1.445, h - 0.224, 0.059, 0.076, brass, 8);
          }
        }
      }
      rail(l,d-.531,.901,r,d-.144,.956,oak);
      for (let k = 0; k < 6; k++)
        retailBag(
          l + ((k + 0.5) * (r - l)) / 6,
          d - 0.511,
          0.956,
          0.49,
          0.316,
          [paint.red, ink, paint.gold, paint.gray, paint.indigo, paint.maroon][k],
          iron,
        );
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    case '362': {
      const l = first.a + 0.032,
        r = last.b - 0.07;
      skirt(l, r, d - 0.039, 0.218, 2.349, paint.ivory, ash, 9);
      table(l + 0.096, r - 0.117, 1.281, 0.73, maple);
      // No verified current tenant. Keep the existing number and the
      // recessed craft display. Graduated plinths sit below the wall frames.
      const m=(l+r)*.5;
      bench(l+.084,m-.392,.513,.178,.649,fir,maple,.412);
      bench(m-.361,r-.129,.527,.176,.478,paint.wine,brass,.446);
      const palette=[paint.bottle,paint.sky,paint.red,fir,cream];
      for(const [u,z,h,k] of [[l+.31,.649,.42,2],[l+.66,.649,.619,0],
         [m-.61,.649,.342,1],[m+.048,.478,.536,4],[r-.514,.478,.35,3]]){
        crock(u,.733,z,.137,h,palette[k],brass);
        B(u-.079,.509,z+.009,u+.071,.534,z+.064,cream);
      }
      for(let j=0;j<2;j++){
        const p=j?r-.409:l+.455;
        pendant(p,.892,2.931,j?.438:.677,j?paint.wine:brass,.143);
      }
      for(const [a,b] of [[l+.131,l+.926],[r-1.032,r-.21]]){
        B(a,.435,1.825,b,.831,1.866,maple);
        for(const u of [a+.041,b-.045])pipe(u,.652,1.839,2.936,.012,brass,5);
        for(let j=0;j<3;j++)crock(a+(b-a)*(j+.5)/3,.578,1.866,.077,.171+j*.08,palette[j+1],cream);
      }
      for (let i = 0; i < 3; i++) {
        const u = l + ((i + 0.5) * (r - l)) / 3;
        art(u, d - 0.108, 1.55, 0.656, 0.97, fir, [paint.sky, paint.leaf, paint.red][i], paint.gold);
        crock(u, 1.499, 0.892, 0.148, 0.187 + i * 0.129, cream, i === 0 ? paint.leaf : brass);
      }
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    case '366A': {
      const l = first.a + 0.058,
        r = first.b - 0.055;
      bench(l, r, 1.676, 0.162, 0.67, paint.bottle, brass);
      for (let j = 0; j < 3; j++) {
        const z = 0.677 + j * 0.381;
        rail(l, 1.719, z, r, 2.045, z + 0.037, maple);
        for(let i=0;i<5-j;i++){
          const p=l+.114+.213*i,h=z+.04;
          if((i+j)%2===0) {
            B(p-.082,1.778,h,p+.082,1.991,h+.257,wall.honey);
            panel(p-.037,p+.038,1.771,h+.073,h+.141,cream);
          }else bottle(p,1.777,h,.239+i*.022,[paint.green,paint.wine,paint.bronze][j]);
        }
        if(j>0)B(r-.183,1.761,z+.039,r-.029,1.946,z+.241,paint.indigo);
      }
      const u = (last.a + last.b) / 2;
      bench(u - 0.483, u + 0.487, 0.938, 0.162, 0.574, fir, stone);
      plant(u, 1.17, 0.575, 0.242, paint.yellow);
      archDesk(a + 0.367, x + 0.17, d - 0.953, 1.046, paint.bottle);
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    case 'WAHAW TRADING CO': {
      const l = first.a + 0.063,
        r = last.b - 0.063;
      bench(l, r, 1.058, 0.162, 0.591, paint.maroon, brass);
      for (let i = 0; i < 8; i++) {
        const u = l + ((i + 0.5) * (r - l)) / 8,
          tone = [cream, paint.bronze, paint.red, iron][i % 4];
        stack(u, 1.167, 0.592, 0.166, 4 + i, tone, paint.ivory);
      }
      for (let i = 0; i < 5; i++) {
        const u = l + ((i + 0.5) * (r - l)) / 5;
        B(
          u - 0.279,
          d - 0.176,
          0.478,
          u + 0.279,
          d - 0.039,
          2.153,
          [paint.wine, paint.indigo, paint.cream, paint.bottle, paint.orange][i],
        );
        for (let j = 0; j < 4; j++)
          panel(u - 0.229, u + 0.229, d - 0.182, 1.761 + 0.049 * j, 1.78 + 0.049 * j, brass);
      }
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    case '370': {
      const l = first.a + 0.076,
        r = first.b - 0.081;
      bench(l, r, 1.211, 0.162, 0.984, maple, cream);
      art((l + r) / 2, 1.34, 1.279, 0.529, 0.589, brass, paint.leaf, paint.sky);
      const u = (last.a + last.b) / 2;
      for (const sign of [-1, 1]) {
        const p = u + 0.394 * sign,
          h = sign === 1 ? 1.194 : 0.779;
        bench(p - 0.292, p + 0.29, 1.378 + sign * 0.262, 0.162, h, wall.sand, stone);
        crock(p, 1.598 + sign * 0.262, h, 0.212, 0.289, sign === 1 ? paint.blue : paint.wine, brass);
      }
      art(x, d - 0.065, 1.604, 1.406, 0.983, oak, paint.bronze, paint.yellow);
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    default:
      return false;
  }
  upperTrack(a + 0.167, b - 0.164, 1.105, t, no === '438' ? 3 : 4);
  return true;
}
function foodBooth(a, b, y, m, top, tea = false) {
  const x = (a + b) / 2;
  bench(a, b, y + 0.837, 0.162, 0.581, m, m, 0.415);
  B(a, y + 1.192, 0.562, b, y + 1.32, 1.322, m);
  rail(a, y + 1.18, 1.257, b, y + 1.313, 1.298, brass);
  table(a + 0.061, b - 0.061, y + 0.126, 0.73, top);
  if (tea) {
    pipe(x, y + 0.419, 0.892, 1.098, 0.108, cream, 8);
    arc(x + 0.122, y + 0.422, 0.989, 0.068, 0.076, 0.009, cream, 8, -1.6, 1.6);
  } else {
    for (const f of [0.276, 0.721]) {
      const u = a + f * (b - a);
      crock(u, y + 0.44, 0.892, 0.135, 0.091, cream, paint.blue);
      for (const e of [0.11, 0.136])
        panel(u - 0.141, u + 0.073, y + 0.246, 0.901 + e - 0.115, 0.91 + e - 0.115, fir);
    }
    condiment(x, y + 0.533, 0.892, ink);
  }
}
// Counter fittings inferred from the operations at each restaurant.
// The central aisle and door returns remain free. Nothing is baked into
// the facade or attached to the glass.
function steaming(x,y,z,n){
  for(let i=0;i<n;i++){
    const low=z+i*.094;
    pipe(x,y,low,low+.094,.144,maple,12);
    pipe(x,y,low+.014,low+.026,.147,oak,12);
    pipe(x,y,low+.076,low+.088,.147,oak,12);
  }
  const h=z+n*.094;
  pipe(x,y,h,h+.024,.15,oak,12);
  for(let i=-2;i<=2;i++){
    const k=i*.041, w=Math.sqrt(.016-k*k);
    B(x-w,y+k-.014,h+.023,x+w,y+k+.015,h+.029,maple);
  }
  arc(x,y,h+.026,.042,.029,.007,oak,6);
}
function screenReturn(u,y,z,finish) {
  for(const h of [.165,.85,1.951]) B(u-.049,y,h,u+.049,y+1.18,h+.064,finish);
  for(let i=0;i<=7;i++){
    const r=y+i*.164;
    B(u-.025,r,.171,u+.025,r+.032,2.086,finish);
  }
  B(u-.016,y,.232,u+.016,y+1.173,.853,oak);
  B(u-.012,y,.919,u+.012,y+1.178,1.922,cream);
  for(const p of [y+.042,y+1.135])pipe(u,p,2.01,z,.012,brass,5);
}
function kitchenBowls(u,y,z,glaze) {
  for (let j=0;j<3;j++){
    const x=u+(j-1)*.243;
    for(let i=0;i<=j;i++) crock(x,y,z+.034*i,.104,.083,cream,glaze);
  }
}
function laidTable(x,y,z,m){
  const board=y+.141;
  B(x-.177,board,z,x+.177,board+.228,z+.019,fir);
  crock(x-.064,board+.105,z+.019,.088,.067,cream,m);
  pipe(x-.064,board+.105,z+.08,z+.091,.069,m,8);
  pipe(x+.091,board+.124,z+.019,z+.12,.038,cream,7);
  for(const dy of [-.019,.004])tube(v(x-.181,board+dy,z+.01),v(x+.083,board+dy,z+.038),.005,maple,4);
}
function station(x,y,h,m){
  B(x-.229,y,h,x+.229,y+.245,h+.043,iron);
  B(x-.031,y+.093,h+.036,x+.031,y+.157,h+.289,zinc);
  B(x-.203,y+.071,h+.153,x+.203,y+.142,h+.39,ink);
  panel(x-.18,x+.18,y+.068,h+.177,h+.362,m);
  for(const u of [x-.133,x-.072,x-.011])B(u,y-.006,h+.008,u+.038,y+.022,h+.027,cream);
}
function roomWithService(q, panes, t, d) {
  const { start: a, end: b, no } = q,
    first = panes[0],
    last = panes.at(-1),
    x = (a + b) / 2,
    w = b - a,
    y = d - 0.043;
  const mid = (p) => (p.a + p.b) / 2;
  switch (no) {
    case '8': {
      if(q.store!=='KA CHI')return false;
      // Unit 8, the two window bays flank an open aisle to the kitchen.
      skirt(a+.061,b-.055,y,.183,t-.118,paint.maroon,oak,17);
      for(const [j,p] of panes.entries()){
        const u=mid(p),r=Math.min((p.b-p.a)*.407,.572);
        bench(p.a+.127,p.b-.127,1.981,.161,.638,oak,paint.wine);
        B(p.a+.142,2.294,.588,p.b-.136,2.453,1.349,paint.maroon);
        table(u-r,u+r,1.163,.779,oak);
        stool(u+.122,.804,paint.wine);
        laidTable(u-r*.601,1.308,.942,paint.bottle);
        pipe(u+.112,1.457,.943,.979,.166,iron,10);
        crock(u+.112,1.457,.981,.176,.142,ink,zinc);
        for(const dx of [-.154,.154])pipe(u+dx,1.694,.943,1.007,.088,cream,9);
        pendant(u,1.396,t,.553,j?paint.red:brass,.167);
        if(j)art(u,y-.078,1.96,1.023,.729,ink,paint.red,cream);
        else kitchenBowls(u,2.364,1.352,cream);
      }
      break;
    }
    case '442': {
      // Folding rosewood storefront shared with 444 on the level above.
      const l = first.a + 0.115,
        r = last.b - 0.081;
      skirt(a + 0.08, b - 0.08, y, 0.166, 2.522, wall.ox, fir, 9);
      bench(l, r, 1.897, 0.16, 1.179, oak, maple, 0.549);
      for (let j = 0; j < 3; j++) {
        const z = 1.077 + j * 0.369;
        rail(l+.03,y-.263,z-.027,r-.031,y-.167,z-.008,lit.gold);
        rail(l, y - 0.26, z, r, d - 0.063, z + 0.033, oak);
        for (let k = 0; k < 9; k++)
          bottle(
            l + ((k + 0.5) * (r - l)) / 9,
            y - 0.17,
            z + 0.037,
            0.287,
            [paint.green, paint.red, paint.bronze][(k + j) % 3],
            cream,
          );
      }
      for (let j = 0; j < 3; j++) {
        const u = l + ((j + 0.5) * (r - l)) / 3;
        pendant(u, 1.844, t, 0.475, lit.rose, 0.13);
        stool(u, 1.455, paint.wine);
        if(j===1){
          B(u-.217,1.981,1.184,u+.223,2.236,1.217,paint.charcoal);
          for(let i=0;i<3;i++)crock(u-.142+.141*i,2.107,1.217,.059,.079,cream,wall.ox);
        }else{
          bottle(u,2.033,1.181,j?.398:.306,j?paint.bottle:wall.ox,cream);
          pipe(u+.147,2.071,1.181,1.272,.051,brass,8);
        }
      }
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    case '458': {
      const l = a + 0.19,
        r = b - 0.166;
      skirt(l, r, y, 0.23, t - 0.09, paint.leaf, paint.green, 15);
      bench(l, r, 1.971, 0.162, 1.046, paint.ivory, satin, 0.715);
      // Recessed base, timber flutes and a metal kick strip at the
      // sandwich rail. The aisle in front of the recessed door stays clear.
      skirt(l+.058,r-.057,1.982,.272,.95,paint.ivory,wall.sand,32);
      rail(l+.059,1.978,.179,r-.056,1.991,.244,zinc);
      const leftCase=first.a+.133, rightCase=first.b-.147;
      bench(leftCase,rightCase,.557,.162,.875,paint.leaf,maple,.548);
      for (const u of [leftCase+.028,rightCase-.028])
        stile(u-.021,.561,.876,u+.021,.99,1.36,zinc);
      for (let j=0;j<2;j++){
        const h=.89+j*.219;
        rail(leftCase+.023,.546,h,rightCase-.025,1.067,h+.033,satin);
        for(let i=0;i<4;i++){
          const u=leftCase+(i+.5)*(rightCase-leftCase)*.25;
          if(j){
            tube(v(u-.059,.684,h+.096),v(u+.067,.934,h+.126),.062,wall.gold,9);
            for(const sign of [-1,1]) pipe(u+sign*.062,.811+sign*.125,h+.052,h+.168,.062,wall.gold,8);
            for(let k=-1;k<=1;k++)tube(v(u+k*.029-.044,.82+k*.061,h+.155+k*.01),
              v(u+k*.029+.042,.78+k*.061,h+.158+k*.01),.009,cream,4);
          }else{
            for(let k=0;k<3;k++)pipe(u,.717,h+.033+k*.023,h+.056+k*.023,.103,
              i===2?wall.brown:wall.gold,9);
            for(const [dx,dy]of [[-.042,.03],[.011,-.053],[.041,.016]])
              pipe(u+dx,.717+dy,h+.102,h+.11,.014,i===2?cream:wall.brown,5);
          }
        }
      }
      panel(leftCase+.009,rightCase-.009,.541,.893,1.351,outerGlass);
      rail(leftCase,.535,1.349,rightCase,1.114,1.388,satin);
      line('FRESH BAKED',mid(first),.554,.666,1.124,.117,cream,1,.008);
      B(l, 2.626, 1.044, r, 2.733, 1.498, paint.leaf);
      for (let i = 0; i < 9; i++) {
        const u = l + 0.256 + 0.45 * i;
        rail(u - 0.202, 2.061, 1.063, u + 0.203, 2.338, 1.156, satin);
        under(
          u - 0.174,
          u + 0.172,
          2.073,
          2.297,
          1.163,
          [paint.red, paint.leaf, paint.mango, paint.lime, cream][i % 5],
        );
      }
      panel(l, r - 0.862, 2.005, 1.061, 1.521, outerGlass);
      for (const u of [l, x, r - 0.862]) stile(u - 0.029, 1.988, 1.034, u + 0.029, 2.044, 1.549, zinc);
      rail(l, 1.978, 1.526, r - 0.862, 2.238, 1.57, satin);
      B(r - 0.517, 2.101, 1.049, r - 0.062, 2.313, 1.327, ink);
      // Four separate menu panels, with different silhouettes for the
      // cold subs, toasted sandwiches, bowl and drink pairings. Estimated
      // graphic treatment; no assumed prices or promotions.
      const screens=['SUBS','TOASTED','BOWLS','DRINKS'];
      for (const [k,title] of screens.entries()) {
        const width=(r-l)*.25,u=l+width*(k+.5),s=width*.47;
        const bg=[lit.white,paint.gold,cream,paint.leaf][k];
        const fg=[paint.leaf,ink,paint.bottle,cream][k];
        panel(u-s-.018,u+s+.018,y-.028,1.704,2.405,iron);
        panel(u-s,u+s,y-.036,1.722,2.389,bg);
        line(title,u,y-.061,2.294,s*1.372,.098,fg,1,.008);
        if(k<2){
          const rye=k?wall.honey:paint.gold;
          for(const sign of [-1,1]){
            const a=u+(k?.075*sign:0),z=2.005+.102*sign;
            ellipse(a,y-.048,z,s*1.31,.169,rye,14);
            for(const [d,m]of [[-.031,paint.red],[.008,paint.leaf],[.036,cream]])
              panel(a-s*.571,a+s*.571,y-.052,z+d-.013,z+d+.013,m);
            if(k)for(let j=-2;j<=2;j++)panel(a+.08*j-.009,a+.08*j+.009,y-.053,z+.039,z+.067,wall.brown);
          }
        }else if(k===2){
          ellipse(u,y-.048,1.983,s*1.257,.319,paint.leaf,16);
          for(const [a,b,m] of [[-.176,.034,paint.red],[.082,.014,paint.lime],[.178,.096,wall.honey],[-.04,.107,paint.gold]])
            ellipse(u+a,y-.053,2.016+b,.19,.152,m,10);
          panel(u-s*.619,u+s*.619,y-.056,1.897,1.994,iron);
        }else{
          for(const [a,m,d] of [[-.247,paint.mango,2.127],[0,cream,2.19],[.242,paint.red,2.097]]){
            panel(u+a-.083,u+a+.083,y-.049,1.871,d,m);
            panel(u+a-.095,u+a+.095,y-.052,d,d+.021,paint.white);
            panel(u+a+.012,u+a+.034,y-.054,d+.021,d+.088,cream);
          }
        }
        for(const sign of [-1,1])panel(u+sign*s*.453-.159,u+sign*s*.453+.153,y-.059,1.774,1.808,fg);
      }
      // Sandwich wrapper rack, condiments, paper cups and a lit cooler
      // between the assembly bench and the right display.
      for(let j=0;j<3;j++){
        const u=r-.849-.167*j;
        pipe(u,2.498,1.048,1.322,.062,[paint.red,cream,paint.mango][j],8);
        pipe(u,2.498,1.322,1.381,.032,ink,7);
        pipe(u,2.498,1.174,1.251,.063,paint.ivory,8);
      }
      for(let k=0;k<3;k++){
        const u=l+.231+k*.174;
        for(let j=0;j<5;j++)pipe(u,2.548,1.049+j*.027,1.218+j*.027,.069,j===4?paint.green:cream,9);
      }
      const left=last.a+.206,right=last.b-.163;
      B(left,.743,.167,right,1.238,1.252,paint.leaf);
      for(let i=0;i<6;i++){
        const x=left+.072+(right-left-.144)*i/5;
        stile(x-.016,.692,.19,x+.017,.743,1.218,paint.green);
      }
      // Half-height bottle rack on the right, paper cartons below.
      for(const [j,h] of [.473,.711,.952].entries()){
        rail(left+.051,.448,h,right-.051,.746,h+.038,satin);
        const n=[3,5,2][j];
        for(let i=0;i<n;i++){
          const u=left+.047+(right-left-.094)*(i+.5)/n;
          if(j===0){
            B(u-.085,.494,h+.039,u+.085,.69,h+.162,cream);
            panel(u-.076,u+.077,.49,h+.102,h+.147,[paint.green,paint.mango,paint.blue][i]);
            B(u-.051,.548,h+.161,u+.051,.626,h+.192,lead);
          }else if(j===1){
            pipe(u,.568,h+.039,h+.198,.049,[paint.red,paint.black,paint.orange,paint.blue,paint.bottle][i],9);
            pipe(u,.568,h+.198,h+.207,.05,zinc,9);
            pipe(u,.568,h+.108,h+.139,.051,cream,9);
          }else{
            bottle(u,.583,h+.039,.255,i?paint.leaf:paint.bronze,zinc);
            bottle(u+.106,.627,h+.039,.224,i?paint.mango:paint.bottle,zinc);
          }
        }
      }
      const displayX=(left+right)*.5;
      for(const [j,c]of [wall.honey,cream,paint.bottle].entries())
        stack(displayX+(j-1)*.187,.756,1.343,.074,[4,7,3][j],c,paint.green);
      B(right-.161,.688,1.344,right-.038,.88,1.731,satin);
      B(right-.291,.716,1.682,right-.091,.833,1.757,ink);
      panel(left,right,.41,.41,1.337,outerGlass);
      rail(left,.389,1.296,right,1.213,1.343,zinc);
      taskStrip(l, r, 1.226, t);
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    case '398': {
      const r = last.b - 0.082,
        l = last.a - 0.72;
      panel(a + 0.02, b - 0.02, y, 0.162, t - 0.067, paint.ivory);
      bench(l, r, 1.621, 0.162, 1.146, oak, paint.ivory, 0.67);
      skirt(l + 0.046, r - 0.046, 1.625, 0.171, 1.09, wall.sand, oak, 24);
      B(l + 0.436, 1.87, 1.159, l + 1.2, 2.171, 1.53, satin);
      panel(l + 0.474, l + 1.146, 1.859, 1.17, 1.397, ink);
      for (const u of [l + 0.652, l + 0.929]) {
        pipe(u, 1.773, 1.151, 1.261, 0.061, cream, 9);
        pipe(u, 1.775, 1.336, 1.432, 0.035, brass, 6);
        tube(v(u, 1.75, 1.383), v(u, 1.944, 1.383), 0.032, ink, 5);
      }
      for (let i = 0; i < 5; i++) crock(l + 0.503 + i * 0.136, 1.982, 1.53, 0.061, 0.074, cream, stone);
      pipe(r - 0.296, 1.976, 1.153, 1.437, 0.096, lead, 8);
      crock(r - 0.296, 1.976, 1.438, 0.117, 0.209, paint.bronze, iron);
      // Shared unit directory. Address evidence establishes both units
      // but does not locate a separate second counter or exterior door.
      B(first.a+.107,.191,1.626,first.b-.127,.224,2.045,ink);
      line('1A  COSMO',mid(first),.182,1.932,first.b-first.a-.334,.094,cream,1);
      line('2  CHUNGNEON CUPBAP',mid(first),.182,1.751,first.b-first.a-.322,.079,cream,1);
      // The espresso station at the entrance occupies the former table position.
      stool(mid(first), 1.474, maple);
      // Return the tall cupboard at the back of the service counter.
      // Leave the middle wall open for the common entry passage.
      B(l+.112,d-.193,.167,r-.017,d-.063,2.442,paint.charcoal);
      for(const u of [l+.124,l+.784,r-.719,r-.072])B(u,d-.431,.162,u+.049,d-.146,2.438,oak);
      for (const [j,z] of [1.141,1.541,1.967,2.391].entries()){
        rail(l+.127,d-.442,z-.048,r-.032,d-.143,z,maple);
        if(j>0)taskStrip(l+.201,r-.114,d-.423,z-.031);
        if(j===3)continue;
        const count=[4,7,3][j],start=j===1?l+.219:l+.847;
        for(let i=0;i<count;i++){
          const p=start+i*(r-start-.124)/count;
          if(j===1&&i===2)continue;
          if(j===1){
            pipe(p,d-.301,z,z+.212,.069,i%3?wall.honey:cream,7);
            pipe(p,d-.301,z+.212,z+.245,.073,iron,7);
          }else{
            B(p,d-.39,z,p+.128,d-.215,z+.179+.041*(i%3),j?wall.ox:paint.bottle);
            panel(p+.021,p+.107,d-.394,z+.055,z+.118,cream);
          }
        }
      }
      art(mid(first),d-.112,1.647,.94,1.277,oak,paint.spruce,wall.honey);
      bench(first.a+.1,first.b-.096,d-.671,.162,.914,paint.wine,oak);
      plant(first.a+.424,d-.45,.914,.119,paint.green);
      for (const u of [mid(first), l + 0.484, r - 0.374]) pendant(u, 1.231, t, 0.476, lit.gold, 0.156);
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    case '388': {
      const door=q.cells[1],c=(door.a+door.b)*.5;
      // Glazed stair to Mr. 8 shares the opening but does not run
      // through the restaurant counter. A stepped return closes the top.
      B(c-.039,door.depth+.077,.16,c+.024,d-.041,t-.013,cream);
      B(door.b,door.depth+.073,.16,door.b+.06,d-.044,t-.013,paint.gray);
      for(let i=0;i<9;i++){
        const y=door.depth+.179+i*.276;
        B(c+.026,y,.14,door.b,y+.278,.331+i*.185,stone);
        B(c+.025,y-.011,.314+i*.185,door.b,y+.287,.355+i*.185,cream);
      }
      for(const k of [0,4,8]){
        const y=door.depth+.282+k*.276;
        pipe(c+.111,y,.348+k*.185,1.171+k*.185,.022,iron,7);
      }
      tube(v(c+.111,door.depth+.239,1.149),v(c+.111,door.depth+2.538,2.691),.026,iron,8);
      for(const [p,q]of [[c+.167,door.b-.139],[door.a+.193,c-.116]]){
        B(p,door.depth+.036,1.497,q,door.depth+.071,1.681,ink);
        for(let i=0;i<3;i++)panel(p+.042,q-.044,door.depth+.029,1.531+i*.047,1.544+i*.047,i?cream:paint.gold);
      }
      // The dining room has a grey bench, white cloth and red lanterns.
      // Clearances are estimates; the stair stays isolated to the right.
      for(const [u,count]of [[first.a+.364,3],[first.b-.478,2]]){
        pipe(u,2.412,t-.251,t,.011,brass,5);
        for(let k=0;k<count;k++){
          const h=t-.232-.284*k;
          rod(v(u,2.412,h-.224),v(u,2.412,h-.11),.079,lit.red,11,.129);
          rod(v(u,2.412,h-.11),v(u,2.412,h),.129,paint.scarlet,11,.078);
          pipe(u,2.412,h-.284,h-.213,.029,brass,6);
        }
      }
      panel(c+.029,door.b,d-.056,1.74,t-.021,paint.gray);
      panel(a+.043,c-.046,y,.184,t-.044,paint.gray);
      foodBooth(first.a+.072,first.b-.07,.694,paint.gray,paint.white);
      archDesk(first.b-.803,door.a+.177,1.562,1.117,ink);
      for(let j=0;j<2;j++){
        const z=1.227+j*.443;
        rail(first.a+.173,d-.364,z,first.b-.114,d-.063,z+.046,oak);
        for(let k=0;k<8;k++)
          crock(first.a+.342+k*.349,d-.182,z+.046,.066,.109,cream,paint.blue);
      }
      // 388 Spadina, CBRE cover photograph. The etched band is real.
      // Above it the lit pass and hanging fittings sit behind the grille.
      const lo=first.a+.186,hi=first.b-.163;
      B(lo,.657,1.354,hi,1.241,1.433,satin);
      B(lo,.641,1.371,hi,.672,1.406,lit.white);
      for(let k=0;k<5;k++){
        const at=lo+(k+.5)*(hi-lo)/5;
        crock(at,.864,1.434,.114,.104,k%2?paint.red:cream,brass);
        if(k===1||k===4)crock(at,.864,1.538,.097,.069,cream,iron);
      }
      for(const u of [lo+.014,hi-.048])B(u,.707,1.431,u+.033,.748,2.241,satin);
      B(lo,.688,2.211,hi,1.116,2.317,iron);
      B(lo+.039,.678,2.169,hi-.036,1.068,2.214,lit.gold);
      for(const p of [first.a+.404,mid(first),first.b-.414])
        pendant(p,1.31,t,.424,lit.gold,.136);
      for(const [i,f] of [.26,.66].entries()) steaming(first.a+f*(first.b-first.a),1.093,.892,2+i);
      B(first.a+.186,d-.582,1.912,first.b-.173,d-.078,1.993,satin);
      for(const p of [mid(first)-.368,mid(first)+.368])pipe(p,d-.357,1.989,t,.059,zinc);
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    case '382': {
      skirt(a + 0.075, b - 0.074, y, 0.177, t - 0.105, paint.leaf, paint.bottle, 11);
      foodBooth(first.a + 0.076, first.b - 0.06, 0.438, paint.bronze, maple);
      foodBooth(last.a + 0.075, last.b - 0.076, 0.81, paint.aqua, oak);
      for (const p of [mid(first), mid(last)]) {
        const z = t - 0.505;
        pipe(p, 1.42, z, t, 0.014, iron, 5);
        for (let i = 0; i < 6; i++)
          pipe(p, 1.42, z - 0.027 * i, z - 0.027 * i + 0.016, 0.113 + i * 0.019, paint.gold, 8);
        pipe(p, 1.42, z - 0.143, z, 0.094, lit.gold, 6);
      }
      line('WELCOME', x, y - 0.018, 1.621, 1.572, 0.194, lit.rose, 0);
      ring(x, y - 0.021, 1.646, 0.866, 0.313, lit.blue, 0.026, 22);
      for(const [p,v] of [[first,.438],[last,.81]]) {
        laidTable(mid(p)-.303,v+.126,.892,paint.leaf);
        bottle(mid(p)+.319,v+.581,.892,.208,paint.bronze);
      }
      screenReturn(first.b-.076,1.926,t,paint.bottle);
      archDesk(a+.109,first.b-.136,2.814,1.11,paint.bronze);
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    case '409': {
      // Independent stone cooking stations, open kitchen and a dark tiled back.
      skirt(a + 0.052, b - 0.052, y, 0.208, t - 0.084, paint.charcoal, ash, 24);
      for (let z = 0.398; z < t - 0.148; z += 0.221) panel(a + 0.053, b - 0.059, y - 0.012, z, z + 0.007, ash);
      B(a + 0.359, d - 0.404, 0.173, b - 0.329, d - 0.09, 1.176, satin);
      rail(a + 0.277, d - 0.639, 1.163, b - 0.21, d - 0.075, 1.222, stone);
      B(a + 0.428, d - 0.586, 2.107, b - 0.629, d - 0.081, 2.451, zinc);
      for (const p of panes) {
        const u = mid(p);
        table(p.a + 0.061, p.b - 0.069, 1.098, 0.787, oak);
        pipe(u, 1.388, 0.949, 0.986, 0.254, ink, 10);
        crock(u, 1.388, 0.985, 0.219, 0.139, paint.charcoal, iron);
        pipe(u, 1.388, 1.127, 1.141, 0.173, paint.orange, 8);
        condiment(u + 0.459, 1.51, 0.951, paint.bronze);
        stool(u, 0.819, paint.red);
        pendant(u, 1.399, t, 0.482, paint.black, 0.171);
      }
      for(const [i,p] of panes.entries()) {
        const u=mid(p);
        laidTable(u-.43,1.109,.949,paint.bottle);
        pipe(u,d-.316,2.45,t,.132,zinc,8);
        kitchenBowls(u,d-.431,1.222,i?paint.red:paint.blue);
        for(const s of [-1,1]) B(u+s*.254-.054,1.362,1.071,u+s*.254+.054,1.425,1.118,iron);
      }
      const railY=d-.682;
      B(a+.375,railY,1.81,b-.416,railY+.193,1.864,lead);
      for(let j=0;j<4;j++) {
        const p=a+.536+j*.258;
        pipe(p,railY+.053,1.561,1.814,.012,zinc);
        crock(p,railY+.053,1.513,.069,.071,satin,iron);
      }
      screenReturn(last.b-.117,1.711,t,fir);
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    case '407': {
      panel(a + 0.029, b - 0.029, y, 0.164, t - 0.089, paint.white);
      for (let i = 0; i < 3; i++) {
        const u = x + (i - 1) * 1.313;
        art(u, y - 0.047, 1.622, 0.887, 1.059, ink, [paint.rose, paint.leaf, paint.orange][i], cream);
      }
      for (const p of panes) {
        const l = p.a + 0.081,
          r = p.b - 0.114;
        bench(l, r, 1.427, 0.162, 1.047, wall.pale, cream, 0.77);
        for (let j = 0; j < 2; j++) {
          const u = l + ((j + 0.5) * (r - l)) / 2;
          B(u - 0.212, 1.644, 1.046, u + 0.204, 2.047, 1.071, ink);
          crock(u, 1.872, 1.07, 0.16, 0.118, satin, paint.red);
          B(u - 0.174, 1.573, 1.154, u + 0.174, 1.625, 1.186, paint.black);
          stool(u, 1.027, paint.black);
        }
      }
      taskStrip(a + 0.113, x - 0.273, 1.199, t, 0.202);
      taskStrip(x + 0.273, b - 0.149, 1.199, t, 0.202);
      for(const p of panes) {
        const l=p.a+.081, r=p.b-.114;
        condiment((l+r)*.5,1.564,1.047,paint.bottle);
        for(let j=0;j<2;j++){
          const u=l+(j+.5)*(r-l)*.5;
          pipe(u,1.872,1.18,1.192,.127,j?paint.mango:paint.red,9);
          for(const s of [-1,1]){
            B(u+s*.187-.051,1.844,1.136,u+s*.187+.051,1.916,1.173,ink);
            tube(v(u+s*.156,1.88,1.159),v(u+s*.24,1.854,1.384),.007,oak,4);
          }
          pipe(u,1.887,2.048,t-.025,.062,satin);
          pipe(u,1.887,1.983,2.069,.161,paint.charcoal);
          pipe(u,1.887,1.971,1.986,.168,brass);
        }
      }
      screenReturn(first.b-.036,2.217,t,paint.charcoal);
      bench(first.a+.075,first.b-.095,2.764,.165,1.08,oak,satin);
      kitchenBowls(mid(first),2.921,1.08,paint.red);
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      const pos=mid(last);
      table(last.a+.114,last.b-.113,.248,.716,wall.honey);
      pipe(pos,.551,.878,.928,.223,iron,12);
      crock(pos,.551,.928,.199,.158,satin,brass);
      pipe(pos,.551,1.087,1.091,.151,paint.orange,10);
      for(const s of [-1,1]){
        const u=pos+s*.379;
        crock(u,.514,.878,.082,.075,cream,paint.bottle);
        for(const y of [.726,.759])tube(v(u-.127,y,.891),v(u+.132,y,.891),.008,oak,4);
      }
      taskStrip(last.a+.083,last.b-.097,.561,t);
      break;
    }
    case '405': {
      panel(a + 0.126, b - 0.073, y, 0.163, t - 0.05, wall.honey);
      const l = first.a + 0.038,
        r = last.b - 0.073;
      bench(l, r, 1.866, 0.162, 1.168, paint.bottle, brass, 0.692);
      for (const [i, m] of [paint.red, paint.mango, paint.green].entries())
        panel(l + 0.056, r - 0.058, 1.865, 0.688 + i * 0.062, 0.746 + i * 0.062, m);
      for (let j = 0; j < 3; j++) {
        const u = l + ((j + 0.5) * (r - l)) / 3;
        B(u - 0.435, 1.956, 1.175, u + 0.434, 2.411, 1.26, satin);
        under(u - 0.381, u + 0.382, 2.033, 2.391, 1.267, [paint.orange, paint.mango, paint.green][j]);
        bottle(u - 0.24, 2.146, 1.271, 0.262, paint.red);
      }
      // Service pass and return wall behind the steam table. The contents
      // of the pass, shelf positions and fittings are illustrative.
      const back=y-.13;
      for(const [u,v]of [[l+.041,x-.799],[x+.826,r-.014]]){
        B(u,back-.193,.173,v,back,1.305,satin);
        B(u-.016,back-.213,1.282,v+.013,back,1.347,cream);
        panel(u,v,back+.016,1.353,2.356,wall.cream);
        for(let h=1.433;h<2.31;h+=.115)panel(u,v,back,h,h+.009,ash);
        rail(u,back-.229,1.796,v,back,1.841,iron);
        for(let p=u+.16,j=0;p<v-.094;j++,p+=j%2?.239:.188){
          if(j%3===1)bottle(p,back-.103,1.842,.291,paint.bottle);
          else stack(p,back-.093,1.847,.078,3+j%3,cream,paint.wine);
        }
        B(u,back-.246,2.325,v,back,2.441,zinc);
        B(u+.076,back-.24,2.288,v-.069,back-.159,2.326,lit.gold);
      }
      const hood=last.b-.63;
      for(let k=0;k<7;k++)B(hood-.45+.124*k,back-.277,2.358,hood-.391+.124*k,back-.164,2.462,lead);
      wallScreen(x, y - 0.059, 2.021, w * 0.479, 0.52, ink, 'JERK CHICKEN');
      for (const p of [l + 0.12, r - 0.116]) pendant(p, 1.722, t, 0.379, lit.gold, 0.118);
      station(l+.344,1.676,1.264,paint.bottle);
      B(l+.072,1.659,1.138,l+.638,2.016,1.264,brass);
      for(let j=0;j<3;j++){
        const u=l+(j+.5)*(r-l)/3;
        for(let k=0;k<5;k++){
          const x=u-.106+.087*k,y=2.104+(k%2)*.129;
          pipe(x,y,1.264,1.315+.027*(k%3),.055,[paint.bronze,paint.mango,paint.green][j],6);
        }
        tube(v(u+.106,1.961,1.459),v(u+.011,2.198,1.321),.015,zinc,6);
        crock(u+.061,2.224,1.29,.057,.048,satin,iron);
      }
      for(const s of [l+.097,r-.115])pipe(s,2.031,1.16,1.763,.015,satin);
      B(l+.079,1.99,1.746,r-.096,2.551,1.793,satin);
      B(l+.127,2.054,1.723,r-.139,2.103,1.748,lit.gold);
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    case '361': {
      skirt(a + 0.032, b - 0.043, y, 0.177, t - 0.063, wall.cream, paint.maroon, 12);
      foodBooth(last.a + 0.083, last.b - 0.084, 0.637, paint.wine, cream);
      archDesk(first.a + 0.069, first.b - 0.051, 1.432, 1.118, paint.maroon);
      line('BEEF NOODLE', x, y - 0.036, 2.119, w * 0.674, 0.25, paint.red, 0);
      for (let j = 0; j < 4; j++)
        stack(first.a + 0.124 + 0.247 * j, 1.876, 1.119, 0.106, 5, cream, paint.maroon);
      taskStrip(a + 0.643, b - 0.51, 1.764, t);
      const u=mid(last);
      for(const s of [-1,1]){
        const px=u+s*.309;
        pipe(px,1.221,.892,.912,.159,paint.maroon,12);
        crock(px,1.221,.911,.142,.113,cream,paint.red);
        pipe(px,1.221,1.012,1.021,.123,paint.bronze,10);
        for(let i=-1;i<=1;i++)pipe(px+i*.063,1.209,1.021,1.036,.029,i?paint.leaf:paint.mango,6);
        for(const k of [0,.018])tube(v(px-.13,1.004+k,.899),v(px+.095,1.004+k,.96),.006,oak,4);
      }
      screenReturn(last.a+.084,2.094,t,paint.maroon);
      bench(last.a+.226,last.b-.159,2.748,.173,1.048,oak,cream);
      steaming(last.b-.429,2.965,1.048,3);
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      const px=mid(first);
      bench(first.a+.081,first.b-.091,.461,.164,.933,paint.maroon,satin,.548);
      for(const s of [-1,1]){
        const u=px+s*.246;
        pipe(u,.743,.939,.968,.187,iron,11);
        crock(u,.743,.968,.172,.126,cream,paint.red);
        pipe(u,.743,1.091,1.104,.141,wall.honey,11);
        for(let j=0;j<4;j++)arc(u-.023+j*.017,.615,1.118,.058,.108, .009,cream,8,-.16,3.31);
        for(let i=0;i<2;i++)tube(v(u+.047+i*.024,.711,1.08),v(u+.161+i*.031,.685,1.429),.007,fir,5);
      }
      pendant(px,.624,t,.47,lit.gold,.149);
      break;
    }
    case '359': {
      skirt(a + 0.041, b - 0.051, y, 0.181, t - 0.113, fir, brass, 13);
      const u = (first.a + last.b) / 2;
      pipe(u, 1.67, 0.162, 0.837, 0.198, iron, 10);
      pipe(u, 1.67, 0.823, 0.911, 0.733, maple, 16);
      crock(u, 1.67, 0.914, 0.34, 0.183, satin, brass);
      pipe(u, 1.67, 1.102, 1.127, 0.292, paint.red, 12);
      for (const s of [-1, 1]) {
        stool(u + s * 0.959, 1.619, paint.maroon);
        crock(u + s * 0.526, 1.647, 0.911, 0.084, 0.072, cream, paint.blue);
        pendant(u + s * 0.796, 1.619, t, 0.439, lit.red, 0.149);
      }
      pipe(u, 1.67, 1.821, t, 0.102, brass, 9);
      pipe(u, 1.67, 1.756, 1.87, 0.257, brass, 10);
      for(const s of [-1,1]){
        screenReturn(u+s*1.267,2.069,t,fir);
        laidTable(u+s*.398,1.151,.911,paint.maroon);
        B(u+s*.371-.068,1.591,1.024,u+s*.371+.068,1.718,1.08,iron);
        const p=u+s*.576;
        bench(p-.419,p+.419,2.669,.166,.642,paint.maroon,fir);
        B(p-.419,3.066,.619,p+.419,3.184,1.217,paint.maroon);
      }
      tube(v(u-.296,1.688,1.131),v(u+.296,1.688,1.131),.021,satin,5);
      for(let j=0;j<5;j++)pipe(u-.186+j*.089,1.528,1.127,1.142,.043,j%2?paint.leaf:cream);
      for(let i=0;i<5;i++)pipe(u,1.67,1.963+i*.102,1.993+i*.102,.124,fir,8);
      bench(u-.451,u+.451,2.71,.176,.922,oak,maple);
      kitchenBowls(u,2.934,.922,paint.red);
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    case '309': {
      panel(a + 0.038, b - 0.054, y, 0.177, t - 0.066, cream);
      foodBooth(first.a + 0.052, first.b - 0.049, 0.581, paint.wine, cream);
      foodBooth(last.a + 0.048, last.b - 0.055, 0.822, paint.wine, cream);
      for (let k = 0; k < 4; k++) {
        art(
          a + 0.712 + k * 1.324,
          y - 0.057,
          1.71,
          0.887,
          1.311,
          paint.maroon,
          [paint.leaf, paint.sky, paint.gold, paint.bottle][k],
          paint.gold,
        );
      }
      for (const u of [first.a + 0.391, last.b - 0.347]) pendant(u, 1.418, t, 0.184, lit.gold, 0.132);
      taskStrip(a + 0.58, b - 0.262, 2.267, t);
      steaming(mid(first)-.204,1.171,.892,2);
      laidTable(mid(last)+.187,1.052,.892,paint.leaf);
      screenReturn(first.b-.051,2.175,t,paint.maroon);
      screenReturn(last.a+.046,2.204,t,fir);
      bench(a+.197,first.b-.169,2.735,.166,1.063,oak,brass);
      kitchenBowls(mid(first),2.984,1.063,paint.blue);
      for(const p of [first.a+.294,last.b-.342]){
        pipe(p,1.556,1.997,t,.008,brass);
        for(let j=0;j<6;j++)pipe(p,1.556,1.965+j*.05,2.012+j*.05,.139+.019*Math.sin(j*.61),paint.maroon,9);
        pipe(p,1.556,1.938,1.965,.081,lit.gold);
      }
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    default:
      return false;
  }
  return true;
}
function reception(q, panes, t, d) {
  const { start: a, end: b, no } = q,
    first = panes[0],
    last = panes.at(-1),
    x = (a + b) / 2,
    y = d - 0.064;
  switch (no) {
    case '441': {
      // 441 has registrations for arts organisations. No invented tenant logo.
      panel(a + 0.036, b - 0.031, y, 0.174, t - 0.08, paint.ivory);
      for (const [u, m] of [
        [x - 0.831, paint.maroon],
        [x + 0.686, paint.blue],
      ])
        art(u, y - 0.049, 1.522, 1.063, 1.443, ink, m, paint.mango);
      B(x - 0.436, 1.622, 0.162, x + 0.413, 2.418, 0.962, paint.white);
      for (const sign of [-1, 1]) {
        const p = x + sign * 0.135;
        ring(p, 1.943, 1.34, 0.151, 0.388, sign === 1 ? brass : iron, 0.026, 16);
      }
      upperTrack(a + 0.371, b - 0.368, 1.202, t, 4);
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    case '351': {
      // The old wholesale shop was closed when photographed. Retain the
      // interior shell and illustrate the closed grille behind the glass.
      panel(a+.033,b-.033,y,.159,t-.057,wall.pale);
      const left=first.a+.045,right=q.cells.at(-1).b-.049;
      B(left,.766,2.331,right,1.011,2.549,ash);
      for(const p of [left,right,(left+right)/2])stile(p-.041,.761,.162,p+.038,.904,2.381,lead);
      const dx=(right-left)/19;
      for(let j=0;j<19;j++){
        const u=left+dx*j;
        stile(u-.009,.796,.186,u+.009,.831,2.321,iron);
        for(let k=0;k<5;k++){
          const h=.212+k*.416;
          for (const [u0,u1] of [[u,u+dx],[u+dx,u]])
            quad(v(u0,.781,h),v(u0+.023,.781,h),v(u1+.023,.781,h+.419),v(u1,.781,h+.419),satin);
        }
      }
      rail(left,.723,1.036,right,.847,1.094,lead);
      B(x-.137,.641,1.005,x+.132,.733,1.129,zinc);
      ellipse(x,.636,1.066,.034,.039,ink,7);
      for(const p of [left+.235,right-.214]){
        stile(p-.034,1.798,.163,p+.033,1.852,2.189,ash);
        for(const h of [.417,1.083,1.791])rail(p-.137,1.749,h,p+.126,y-.016,h+.066,iron);
      }
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    case '377': {
      // A lit cable display presents separate property cards; no addresses or
      // prices are invented. Keep the entrance clear through to the rear wall.
      panel(a + 0.026, b - 0.058, y, 0.16, t - 0.042, wall.pale);
      // Part-glass inner return and binder wall, leaving the centre aisle open.
      for(const p of [a+.268,a+1.714]){
        B(p-.037,y-.976,.162,p+.037,y-.867,t-.067,brass);
        B(p-.044,y-.899,1.087,p+.045,y-.41,1.146,oak);
      }
      panel(a+.302,a+1.68,y-.914,1.139,t-.081,glass);
      for(let k=0;k<4;k++){
        const s=.611+k*.459,l=b-1.351;
        B(l,y-.339,s,b-.062,y-.033,s+.051,oak);
        for(let j=0;j<9-k;j++){
          const u=l+.047+j*.122,top=s+.271+.034*((j+k)%4);
          B(u,y-.237,s+.053,u+.107,y-.051,top,[paint.bottle,lead,wall.cream,paint.indigo][(k+j)%4]);
          panel(u+.022,u+.087,y-.24,s+.127,s+.186,cream);
        }
      }
      archDesk(a + 0.447, x + 0.184, d - 1.239, 1.11, oak);
      table(last.a+.148,last.b-.159,1.447,.766,maple);
      const point=(last.a+last.b)*.5;
      station(point,1.788,.928,paint.indigo);
      for(let i=0;i<4;i++)B(point-.469,1.556,.928+i*.028,point-.211,1.845,.954+i*.028,i===3?cream:wall.sand);
      taskStrip(last.a+.092,last.b-.092,1.679,t,.278);
      for (const p of panes) {
        const n = p === first ? 2 : 3;
        for (let i = 0; i < n; i++) {
          const u = p.a + ((i + 0.5) * (p.b - p.a)) / n;
          for (const sign of [-1, 1])
            panel(u + sign * 0.262 - 0.006, u + sign * 0.262 + 0.006, 0.537, 0.237, t - 0.016, satin);
          for (let k = 0; k < 3; k++) {
            if(p===last&&i===Math.floor(n*.5)&&k<2)continue;
            const h = 0.736 + k * 0.493;
            panel(u - 0.286, u + 0.287, 0.517, h, h + 0.389, cream);
            const form=i+3*k+(p===last?2:0);
            // Separate architectural subjects, no invented listing or price.
            panel(u-.247,u+.248,.514,h+.093,h+.346,[paint.sky,wall.grey,wall.sand][form%3]);
            if(form%4===0){
              for(let j=0;j<3;j++){
                const l=u-.172+j*.112,t=h+.241+.05*(j===1);
                panel(l,l+.119,.509,h+.109,t,wall.cream);
                for(let k=0;k<3;k++)panel(l+.019,l+.078,.502,h+.142+k*.035,h+.157+k*.035,lead);
              }
            }else if(form%4===1){
              panel(u-.219,u+.208,.51,h+.116,h+.299,wall.ox);
              for(const d of [-.19,-.071,.085]){
                panel(u+d,u+d+.091,.503,h+.14,h+.251,ink);
                panel(u+d+.003,u+d+.083,.498,h+.162,h+.172,cream);
              }
              panel(u-.136,u+.145,.499,h+.259,h+.276,wall.cream);
            }else if(form%4===2){
              for(const d of [-.14,.064]){
                panel(u+d-.075,u+d+.09,.509,h+.103,h+.22,wall.red);
                tri(v(u+d-.095,.503,h+.215),v(u+d+.118,.503,h+.215),v(u+d,.503,h+.328),ink);
                panel(u+d-.031,u+d+.011,.499,h+.107,h+.18,cream);
              }
            }else{
              panel(u-.189,u+.195,.511,h+.113,h+.232,wall.pale);
              panel(u-.086,u+.017,.506,h+.161,h+.306,paint.bottle);
              for(let j=0;j<2;j++)ellipse(u-.143+j*.301,.499,h+.184,.068,.096,paint.leaf,7);
            }
            panel(u - 0.184, u + 0.181, 0.502, h + 0.035, h + 0.066, paint.leaf);
          }
        }
      }
      taskStrip(a + 0.366, b - 0.413, 0.768, t);
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    case '365': {
      panel(a + 0.019, b - 0.023, y, 0.176, t - 0.058, wall.pale);
      panel(a + 0.253, x + 0.296, y - 0.027, 0.183, t - 0.112, paint.bottle);
      line('EVERGREEN', a + 2.232, y - 0.038, 1.812, 2.719, 0.349, cream);
      archDesk(a + 0.276, x - 0.281, 2.031, 1.148, enamel);
      const l = x + 1.166,
        r = b - 0.292;
      bench(l, r, 1.581, 0.169, 0.637, paint.bronze, paint.leaf, 0.644);
      B(l, 2.117, 0.62, r, 2.263, 1.161, paint.leaf);
      for (let k = 0; k < 4; k++) {
        const p = l + ((r - l) * k) / 3;
        B(p - 0.024, 1.676, 0.628, p + 0.025, 2.113, 0.769, zinc);
      }
      for (const u of [a + 0.786, b - 0.816]) plant(u, 1.398, 0.164, 0.213, paint.leaf);
      taskStrip(l, r, 1.046, t);
      taskStrip(a + 0.223, x - 0.35, 1.754, t);
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    default:
      return false;
  }
  return true;
}
function showroom(q, panes, d, t) {
  const { start: a, end: b, no } = q,
    first = panes[0],
    last = panes.at(-1),
    x = 0.5 * (a + b),
    y = d - 0.056;
  switch (no) {
    case '311':
    case '352': {
      const ruby = no === '311';
      panel(a + 0.058, b - 0.067, y, 0.17, t - 0.03, ruby ? paint.ivory : ink);
      if (ruby) skirt(a + 0.26, b - 0.255, y - 0.051, 0.644, t - 0.115, paint.wine, brass, 9);
      else line('MINH CHAU', x, y - 0.102, 2.028, 2.097, 0.216, lit.gold, 3);
      for (const p of panes) {
        const l = p.a + 0.061,
          r = p.b - 0.069,
          h = ruby ? 0.733 : 0.547;
        bench(l, r, 0.996, 0.162, h, ruby ? paint.maroon : paint.charcoal, brass);
        panel(l, r, 0.967, h, h + 0.65, outerGlass);
        under(l, r, 0.96, 1.496, h + 0.65, outerGlass);
        for (const u of [l, r]) stile(u - 0.017, 0.947, h, u + 0.017, 1.071, h + 0.68, brass);
        rail(l, 0.949, h + 0.633, r, 1.018, h + 0.686, brass);
        for (let j = 0; j < 3; j++) {
          const u = l + ((j + 0.5) * (r - l)) / 3;
          if(!ruby&&(p===last||j===1)){
            // Switch the final bay to watch cushions, not more necklaces.
            const top=h+.104+.052*j;
            B(u-.143,1.104,h,u+.143,1.367,top,paint.maroon);
            B(u-.107,1.155,top,u+.107,1.287,top+.119,cream);
            B(u-.041,1.142,top-.023,u+.041,1.297,top+.133,j===1?brass:iron);
            ellipse(u,1.129,top+.066,.094,.094,lit.white,12);
            ring(u,1.126,top+.066,.051,.051,brass,.01,12);
            tube(v(u-.023,1.119,top+.077),v(u,1.119,top+.066),.004,ink,4);
            tube(v(u+.008,1.119,top+.105),v(u,1.119,top+.066),.004,ink,4);
            continue;
          }
          B(u - 0.114, 1.139, h, u + 0.119, 1.336, h + 0.108, stone);
          const m = ruby ? paint.wine : paint.white;
          ellipse(u, 1.181, h + 0.216, 0.165, 0.324, m, 10);
          ellipse(u, 1.179, h + 0.265, 0.216, 0.155, m, 10);
          arc(u, 1.171, h + 0.343, 0.089, 0.19, 0.009, brass, 9, 3.142, 6.281);
          ellipse(u, 1.168, h + 0.159, 0.044, 0.061, paint.gold, 6);
        }
        if (ruby || p === last) plant(p.b - 0.296, 1.224, h + 0.652, 0.113, ruby ? paint.violet : paint.yellow);
        taskStrip(l, r, 1.074, t, 0.192);
      }
      bench(a + 0.362, b - 0.317, d - 0.901, 0.164, 0.998, ruby ? paint.wine : ink, cream);
      for (let j = 0; j < 6; j++)
        crock(a + 0.644 + (j * (b - a - 1.278)) / 5, d - 0.666, 1.008, 0.128, 0.267, cream, brass);
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    case '334': {
      const l = first.a + 0.089,
        r = last.b - 0.072;
      skirt(l, r, y, 0.19, t - 0.146, wall.cream, ash, 11);
      for (let j = 0; j < 3; j++) {
        const h = 0.672 + j * 0.544;
        rail(l, d - 0.441, h, r, d - 0.09, h + 0.036, oak);
        for (let k = 0; k < 5; k++)
          retailBag(
            l + ((k + 0.5) * (r - l)) / 5,
            d - 0.382,
            h + 0.042,
            0.436,
            0.309,
            [paint.wine, paint.indigo, cream, paint.sky, ink][(j + k) % 5],
            brass,
          );
      }
      table(l + 0.083, r - 0.117, 1.116, 0.643, oak);
      for (let j = 0; j < 4; j++) {
        const u = l + ((j + 0.5) * (r - l)) / 4;
        stack(u, 1.207, 0.806, 0.211, 4 + j, j % 2 ? paint.white : paint.red, paint.maroon);
      }
      upperTrack(l, r, 1.34, t, 4);
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    case '336': {
      for (const [j, p] of panes.entries()) {
        const u = (p.a + p.b) / 2;
        const s = j === 0 ? 1.313 : 1.791;
        bench(p.a + 0.076, p.b - 0.073, s, 0.162, 0.467, paint.gray, stone);
        retailBag(u, s + 0.11, 0.473, 0.636, 0.77, j === 1 ? paint.indigo : paint.wine, ink);
        for (const k of [-1, 1])
          B(u + k * 0.109 - 0.012, s + 0.35, 1.236, u + k * 0.109 + 0.012, s + 0.38, 1.679, zinc);
        B(u - 0.133, s + 0.337, 1.666, u + 0.133, s + 0.401, 1.712, ink);
      }
      const split=first.b-.036;
      for(const [j,[u,v]]of [[first.a+.068,split-.05],[last.a+.068,last.b-.068]].entries()){
        B(u,d-.294,.175,v,d-.11,2.283,paint.charcoal);
        for(const z of [.472,1.287,2.041]){
          rail(u,d-.601,z-.062,v,d-.27,z,fir);
          if(z>1.9)continue;
          retailBag(u+.25,d-.512,z,.427,z<1?.38:.492,j?paint.blue:paint.rose,brass);
          retailBag(v-.201,d-.547,z,.314,.319,j?paint.wine:ink,lead);
        }
      }
      screenReturn(split,2.378,t,paint.wine);
      taskStrip(a + 0.333, b - 0.266, 1.266, t);
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    case '356': {
      const l = first.a + 0.052,
        r = first.b - 0.053;
      bench(l, r, 0.873, 0.163, 0.741, paint.red, cream);
      for (let i = 0; i < 3; i++) {
        const p = l + ((i + 0.5) * (r - l)) / 3;
        pipe(p, 1.127, 0.718, 1.22 + i * 0.212, 0.017, iron, 4);
        const h = 1.173 + i * 0.211;
        ellipse(p, 1.11, h, 0.226, 0.193, i === 1 ? paint.white : paint.red, 11);
        ellipse(p + 0.039, 1.084, h - 0.063, 0.314, 0.057, paint.maroon, 10);
      }
      const u = (last.a + last.b) * 0.5;
      for (const s of [-1, 1])
        stile(u + 0.582 * s - 0.013, 1.469, 0.171, u + 0.582 * s + 0.013, 1.516, 2.226, iron);
      for (let k = 0; k < 4; k++) {
        const h = 0.649 + k * 0.395;
        rail(u - 0.581, 1.486, h, u + 0.58, 1.591, h + 0.027, iron);
        for (let j = 0; j < 5; j++) {
          const x = u - 0.44 + j * 0.222;
          ring(x, 1.491, h - 0.06, 0.051, 0.052, brass, 0.009, 8);
          panel(x - 0.051, x + 0.05, 1.488, h - 0.241, h - 0.112, paint.red);
          ellipse(x, 1.481, h - 0.177, 0.061, 0.061, cream, 7);
        }
      }
      line('CANADA', x, y - 0.016, 1.836, 2.74, 0.473, lit.red, 0);
      taskStrip(a + 0.124, b - 0.188, 1.61, t);
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    case '399': {
      const l = a + 0.056,
        r = b - 0.071;
      panel(l, r, y, 0.165, t - 0.049, paint.rose);
      for (const p of panes) {
        const u = first === p ? 1.008 : 1.697;
        bench(p.a + 0.069, p.b - 0.066, u, 0.166, 0.689, paint.rose, paint.white);
        for (let i = 0; i < 3; i++) {
          const z = 0.691 + 0.286 * i;
          rail(p.a + 0.077, u + 0.039, z, p.b - 0.081, u + 0.353, z + 0.022, paint.white);
          for (let k = 0; k < 8; k++)
            bottle(
              p.a + ((k + 0.5) * (p.b - p.a)) / 8,
              u + 0.113,
              z + 0.026,
              0.163 + 0.027 * i,
              [paint.white, paint.violet, paint.rose][(i + k) % 3],
              paint.gold,
            );
        }
      }
      line('REIWATAKIYA', x, y - 0.019, 1.91, 2.849, 0.321, lit.white);
      taskStrip(l, r, 1.318, t);
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    default:
      return false;
  }
  return true;
}

export function tenant(q, t, d, fan, dish) {
  const panes = q.cells.filter((c) => c.key === 'W' || c.key === 'w');
  if (!panes.length) return false;
  smallCounters(q,panes,t,d);
  if (q.no === '376–378') {
    trading(q, panes, t, d, fan);
    return true;
  }
  if (q.no === '360') {
    tapPhong(q, panes, d, t, dish);
    return true;
  }
  return (
    market(q, panes, d, t) ||
    roomWithService(q, panes, t, d) ||
    reception(q, panes, t, d) ||
    showroom(q, panes, d, t)
  );
}

// B&J Trading. The BIA photograph shows brightly printed small boxes
// below a gold fan, then boxed gifts, blue/white ceramics and upright
// souvenir plates on separate shelves. Designs & objects are illustrative.
function displayCases(panes){
  const blue=paint.indigo,snow=paint.white;
  function plate(x,z,r,rim,pattern=0){
    ellipse(x,.262,z,2*r,2*r,snow,16);
    ring(x,.251,z,r*.891,r*.891,rim,r*.083,14);
    // Upright dishes stand in a two-pronged rack behind the glass.
    for(const side of [-1,1])tube(v(x+side*r*.43,.251,z-r*.96),v(x+side*r*.41,.237,z-r*.704),.009,iron,5);
    if(pattern===1){
      for(let j=0;j<6;j++){
        const a=j*Math.PI/3;
        ellipse(x+Math.cos(a)*r*.427,.245,z+Math.sin(a)*r*.427,r*.264,r*.279,rim,7);
      }
      ellipse(x,.238,z,r*.351,r*.351,brass,8);
      return;
    }
    if(pattern===2){
      for(const [t,h] of [[-.329,.266],[0,.417],[.349,.19]]){
        const l=x+t*r;
        tube(v(l-r*.214,.243,z-r*.227),v(l,.244,z+h*r),.007,rim,4);
        tube(v(l,.244,z+h*r),v(l+r*.239,.243,z-r*.227),.007,rim,4);
      }
      ellipse(x+r*.341,.24,z+r*.433,.026,.026,paint.red,7);
      return;
    }
    arc(x,.246,z,r*.524,r*.482,.009,rim,8,.223,2.92);
    for(let j=-1;j<=1;j++)ellipse(x+j*r*.293,.243,z-r*.153,.034,.038,blue,6);
  }
  function pot(x,z,r,h,trim){
    crock(x,.39,z,r,h,snow,trim);
    pipe(x,.39,z+h,z+h+.033,r*.682,snow,9);
    pipe(x,.39,z+h+.032,z+h+.073,r*.218,trim,7);
    tube(v(x-r*.629,.391,z+.379*h),v(x-r*1.342,.391,z+.853*h),.029,snow,6);
    arc(x+r*.907,.39,z+.539*h,.067,.061,.012,trim,9,-1.23,1.46);
    ellipse(x,.39-r*.958,z+.592*h,.048,.058,trim,7);
  }
  function carton(x,z,w,h,colour){
    B(x-w*.5,.302,z,x+w*.5,.553,z+h,colour);
    panel(x-w*.32,x+w*.32,.296,z+h*.123,z+h*.692,paint.ivory);
    ellipse(x,.291,z+h*.419,w*.398,h*.352,colour,9);
    panel(x-w*.47,x+w*.47,.292,z+h*.827,z+h*.94,brass);
  }
  for(const [i,bay] of panes.entries()){
    const a=bay.a+.068,b=bay.b-.059,w=b-a;
    for(const u of [a,b])stile(u-.012,.211,.661,u+.012,.257,2.435,iron);
    // BIA photo of 376–378: a single fan, a dense cabinet of boxed
    // gifts, then larger pale statuettes behind the dark return mullion.
    // Cabinet hardware, motifs and individual stock are interpretations.
    if(i===3||i===4){
      const oakCase=i===3;
      const shelves=oakCase?[.717,1.146,1.774,2.182]:[.692,1.246,1.819];
      for(const [j,z] of shelves.entries()){
        B(a,.248,z-.034,b,.638,z,oakCase?oak:glass);
        rail(a,.233,z-.042,b,.254,z,oakCase?brass:iron);
        if(oakCase && j===1){
          const x=a+w*.364;
          casing(x-.188,x+.188,.274,z+.019,z+.543,oak,.026);
          panel(x-.162,x+.162,.278,z+.031,z+.525,paint.ivory);
          for(const [o,h] of [[-.09,.33],[-.019,.405],[.091,.29]]){
            tube(v(x+o-.071,.266,z+.093),v(x+o,.266,z+h),.009,paint.bottle,4);
            ellipse(x+o,.251,z+h,.072,.083,paint.wine,7);
          }
          for(const k of [0,1]){
            const l=a+w*(.66+k*.188);
            crock(l,.381,z,.098,.241+k*.063,snow,brass);
            pipe(l,.381,z+.198+k*.063,z+.35+k*.051,.046,snow,9);
          }
        }else if(oakCase){
          const items=j===0?4:j===2?6:3;
          for(let k=0;k<items;k++){
            const x=a+w*(k+.5)/items;
            const mat=[paint.wine,paint.bottle,brass,paint.indigo][(j+3*k)%4];
            if(j!==2&&k%2===0)carton(x,z,w/items*.731,.206+.023*k,mat);
            else{
              const l=x-w*.36/items,r=x+w*.36/items;
              for(let n=0;n<2+(k%3);n++){
                B(l-.008*n,.305,z+n*.049,r,.531,z+.046+n*.049,n===1?brass:mat);
                panel(l+.021,r-.018,.301,z+.014+n*.049,z+.027+n*.049,cream);
              }
            }
          }
        }else{
          const qty=[3,4,2][j];
          for(let k=0;k<qty;k++){
            const x=a+(k+.5)*w/qty,h=.233+.025*((k*2+j)%4);
            B(x-.113,.283,z,x+.116,.504,z+.039,oak);
            pipe(x,.386,z+.039,z+h,.088,snow,9,.061);
            pipe(x,.386,z+h,z+h+.126,.057,snow,9,.031);
            for(const sign of [-1,1]){
              tube(v(x+sign*.054,.39,z+.098),v(x+sign*.103,.36,z+h-.027),.03,snow,6);
            }
            pipe(x,.386,z+h+.118,z+h+.153,.03,brass,6);
          }
        }
      }
      continue;
    }
    for(let j=0;j<5;j++){
      if(i===0&&j<3)continue;
      const z=[.694,1.054,1.428,1.786,2.134][j];
      B(a,.239,z-.025,b,.645,z,glass);
      B(a,.23,z-.028,b,.252,z,iron);
      // Paper labels follow the product breaks instead of a shared grid.
      for(const f of (i===1?[[.112,.642],[.383],[.182,.833],[.513],[.259,.681]]:
        [[.164],[.227,.656],[.511],[.113,.571,.838],[.374,.821]])[j]){
        const x=a+w*f;
        panel(x-.049,x+.038,.221,z-.064,z+.012,snow);
        panel(x-.037,x+.017,.218,z-.043,z-.031,ink);
      }
      if(i===2&&j===0){
        for(const [f,r,h]of [[.124,.148,.227],[.358,.119,.124],[.579,.165,.263],[.869,.122,.185]]){
          const c=a+w*f;
          crock(c,.428,z,r,h,snow,blue);
          pipe(c,.428,z+h,z+h+.029,r*.849,brass,9);
          pipe(c,.428,z+h+.024,z+h+.071,r*.226,blue,8);
        }
      }else if(i===2&&j===2){
        for(const [at,s,h,m]of [[.112,.18,.28,blue],[.297,.114,.197,paint.bottle],[.797,.231,.284,paint.wine]])
          carton(a+at*w,z,s*w,h,m);
        plate(a+.504*w,z+.148,.141,brass,2);
      }else if(i===1&&j===1){
        // A low spouted set beside the taller lidded one. Rotate each
        // around its own base so that the handles clear the glass.
        for(const [u,y,r,h,trim,angle]of [[.132,.423,.102,.179,blue,-.59],
          [.344,.408,.121,.247,paint.bottle,.182],[.718,.482,.079,.133,brass,.98]]){
          place(v(a+w*u+Math.sin(angle)*.39,y-Math.cos(angle)*.39,0),
            v(Math.cos(angle),Math.sin(angle),0),()=>pot(0,z,r,h,trim));
        }
        stack(a+.529*w,.326,z,.081,4,cream,paint.green);
        carton(a+.899*w,z,.157*w,.241,paint.wine);
      }else if(i===2&&j===3){
        carton(a+.142*w,z,.218*w,.228,blue);
        carton(a+.353*w,z,.126*w,.172,paint.bottle);
        for(const [u,r,d,colour]of [[.541,.118,.463,paint.wine],[.794,.093,.409,blue]]){
          const x=a+w*u;
          crock(x,d,z,r,.103,snow,colour);
          crock(x,d,z+.086,r+.006,.113,snow,colour);
          for(const t of [-.034,.017])tube(v(x+t,d-.017,z+.174),v(x+t+.093,d+.041,z+.289),.007,brass,4);
        }
        pot(a+.926*w,z,.067,.133,paint.green);
      }else if((i===1&&j===0)||(i===3&&j===2)||(i===2&&j===1)){
        const list=i===1?[[.139,.107,blue,1],[.418,.157,paint.wine,2],[.72,.127,brass,0]]
          :i===2?[[.127,.132,paint.green,0],[.366,.1,blue,2],[.833,.155,blue,1]]
          :[[.312,.155,brass,2],[.68,.117,blue,1]];
        for(const [p,r,m,pattern] of list){
          const size=Math.min(r,w*.108);
          const angle=i===2?p<.3?.484:-.392:p>.6?.275:-.141;
          const y=i===2?.362+.063*pattern:.321+.028*pattern;
          place(v(a+p*w+.262*Math.sin(angle),y-.262*Math.cos(angle),0),
            v(Math.cos(angle),Math.sin(angle),0),()=>plate(0,z+size,size,m,pattern));
        }
        if(i===1)stack(a+.921*w,.397,z,.081,4,snow,blue);
        if(i===2)pot(a+.566*w,z,.101,.146,paint.wine);
        if(i===3){
          carton(a+.095*w,z,.143*w,.261,paint.rose);
          crock(a+.875*w,.383,z,.103,.134,snow,blue);
        }
      }else if(i===4||i===1&&j===3||i===3&&j===1){
        const count=i===3?5:7;
        for(let k=0;k<count;k++){
          const x=a+(k+.5)*w/count;
          for(let n=0;n<=k%3;n++)
            crock(x,.374,z+n*.046,.083,.091,snow,k%2?blue:paint.wine);
        }
      }else{
        // Separate shelf lists. Only the gift cartons and the slip
        // boxes repeat a design. Long trays, upright vases and paired
        // bowls have different heights and spacing in each opening.
        function box(at,width,height,m){
          carton(a+w*at,z,width*w,height,m);
        }
        function vessel(at,r,h,m){
          const x=a+at*w;
          crock(x,.392,z,r,h*.66,cream,m);
          pipe(x,.392,z+h*.559,z+h*.912,r*.421,snow,8);
          pipe(x,.392,z+h*.895,z+h,r*.594,m,9);
          arc(x,.389-r*.889,z+h*.336,r*.551,.038,.012,m,8,0,3.14);
        }
        if(i===0&&j===3){
          box(.118,.202,.237,paint.wine);box(.288,.123,.288,paint.aqua);
          vessel(.464,.098,.292,blue);
          box(.624,.113,.274,paint.bottle);box(.764,.113,.311,paint.sky);
          box(.912,.112,.223,paint.mango);
        }else if(i===0){
          for(const [u,h,t]of [[.089,.157,brass],[.236,.223,blue],[.576,.182,paint.leaf],[.761,.236,blue]])
            crock(a+u*w,.376,z,.097,h,cream,t);
          box(.408,.146,.274,paint.mango);box(.921,.113,.25,paint.wine);
        }else if(i===1&&j===2){
          box(.107,.17,.216,paint.bottle);
          plate(a+.318*w,z+.142,.14,blue);
          vessel(.56,.129,.279,brass);
          box(.712,.127,.311,paint.wine);box(.888,.194,.174,paint.scarlet);
        }else if(i===1){
          vessel(.134,.116,.271,paint.leaf);
          art(a+.386*w,.33,z+.134,.348,.257,brass,paint.sky,paint.wine);
          box(.594,.164,.213,paint.rose);
          pot(a+.791*w,z,.138,.184,blue);box(.928,.088,.311,paint.wine);
        }else if(i===2&&j===0){
          for(const [u,k]of [[.125,4],[.384,3],[.61,5]])
            stack(a+u*w,.381,z,.118,k,snow,k===3?brass:blue);
          box(.851,.224,.302,paint.aqua);
        }else if(i===2&&j===2){
          for(const [u,m]of [[.121,blue],[.313,paint.wine],[.554,paint.aqua]])
            vessel(u,.114,.309,m);
          plate(a+w*.846,z+.147,.144,paint.green);
        }else if(i===2){
          box(.196,.314,.178,paint.wine);
          B(a+w*.052,.274,z+.17,a+w*.339,.554,z+.225,paint.gold);
          box(.444,.119,.288,paint.sky);
          pot(a+w*.675,z,.137,.214,brass);vessel(.895,.097,.27,blue);
        }else if(j===0||j===4){
          plate(a+w*.21,z+.119,.111,blue);
          box(.541,.237,.214,j===0?paint.rose:paint.mango);
          box(.83,.249,j===0?.297:.23,paint.bottle);
        }else{
          box(.217,.31,.263,paint.red);
          vessel(.537,.079,.301,brass);vessel(.819,.081,.224,blue);
        }
      }
    }
  }
}

// Supplemental cabinets sit wholly in the existing window bays, between
// the glazing and the shop counters. The frontage notes identify the uses.
// Freestanding stock, cabinetry and installation details are inferred.
function smallCounters(q,panes,t,d){
  const first=panes[0],last=panes.at(-1);
  const [l,r]=[first.a+.081,first.b-.082],x=(l+r)*.5;
  const [a,b]=[last.a+.104,last.b-.084],c=(a+b)*.5;
  const hanger=(x,y,z,t,width,m)=>{
    B(x-width*.49,y,z,x+width*.49,y+.121,t,m);
    B(x-width*.443,y-.028,t-.059,x+width*.441,y+.004,t-.029,brass);
    arc(x,y+.059,t,width*.272,width*.192,.014,iron,9);
  };
  const rack=(l,r,y,z,h,m)=>{
    for(const p of [l+.032,r-.037]){
      stile(p-.015,y,z,p+.016,y+.037,h,m);
      B(p-.05,y-.048,z,p+.052,y+.281,z+.034,iron);
    }
    rail(l,y,h-.034,r,y+.036,h,m);
  };
  function press(x,y,z){
    B(x-.069,y,z,x+.061,y+.113,z+.161,lead);
    B(x-.193,y-.049,z+.14,x+.178,y+.047,z+.408,ink);
    panel(x-.159,x+.138,y-.061,z+.181,z+.369,paint.sky);
    for(let i=0;i<3;i++)panel(x-.135,x+.033+.029*i,y-.063,z+.207+.043*i,z+.218+.043*i,cream);
    B(x+.204,y-.063,z,x+.29,y+.071,z+.121,iron);
  }
  // Inferred window fittings. Each sits inside an existing window,
  // keeping the space in front of the recessed entry free.
  switch(q.no){
    case '442': {
      // Paired timber shutters flank a narrow, illuminated display.
      const side=l+(r-l)*.26;
      bench(l,side,.351,.164,.819,fir,maple,.324);
      for(let i=0;i<5;i++){
        const u=l+.038+i*(side-l-.087)/4;
        B(u-.012,.331,.221,u+.012,.373,.797,brass);
      }
      pipe((l+side)*.5,.509,.819,1.108,.129,paint.blue,9,.153);
      plant((l+side)*.5,.509,1.108,.129,paint.rose);
      rack(b-.577,b,.489,.162,1.944,oak);
      for(const z of [.761,1.164,1.535]){
        rail(b-.59,.421,z-.031,b,.766,z,maple);
        for(let j=0;j<3;j++)bottle(b-.461+.157*j,.547,z,.19+j*.027,[paint.red,cream,paint.bottle][j],brass);
      }
      taskStrip(b-.57,b,.396,1.913,.096);
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    case '334': {
      // Stepped plinths and zipped bags below a row of hanging totes.
      for(let j=0;j<3;j++){
        const u=l+.25+.429*j,h=[.796,.948,1.088][j];
        bench(u-.21,u+.21,.38,.162,h,paint.indigo,brass,.318);
        retailBag(u,.458,h,.338,.318-.033*j,[paint.rose,paint.sky,cream][j],brass);
        B(u-.131,.44,h+.126,u+.103,.467,h+.142,brass);
      }
      rack(a,b,.445,.166,2.011,brass);
      for(let j=0;j<2;j++){
        const u=a+(j+.5)*(b-a)/2;
        hanger(u,.472,1.439+j*.081,1.917,.417,j?paint.wine:paint.mango);
      }
      taskStrip(l,l+1.246,.416,t,.179);
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    case '382': {
      // Bamboo-framed drinks case on the deep side of the right booth.
      const p=b-.633;
      bench(p,b,.297,.162,.807,paint.bottle,maple,.349);
      for(const u of [p,b-.027])B(u,.301,.805,u+.024,.633,1.855,brass);
      for(const [i,h] of [.808,1.146,1.489].entries()){
        rail(p,.31,h,b,.638,h+.024,oak);
        for(let j=0;j<3;j++){
          const u=p+.128+j*.18;
          pipe(u,.481,h+.024,h+.243,.069,[paint.mango,paint.leaf,paint.rose][(i+j)%3],9,.081);
          pipe(u,.481,h+.243,h+.256,.087,cream,9);
          pipe(u,.481,h+.254,h+.317,.009,paint.red,5);
        }
      }
      B(p-.016,.285,1.841,b+.019,.656,1.892,maple);
      taskStrip(p,b,.363,1.842,.098);
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    case '409': {
      const p=b-.462;
      bench(p,b,.332,.162,1.062,paint.charcoal,zinc,.824);
      for(let j=0;j<3;j++){
        const y=.48+j*.254;
        crock(p+.237,y,1.062,.108,.114,iron,zinc);
        pipe(p+.237,y,1.175,1.19,.085,[paint.orange,paint.leaf,cream][j],9);
      }
      rack(p,b,.626,1.06,1.891,satin);
      for(let j=0;j<3;j++){
        const u=p+.093+j*.138;
        tube(v(u,.632,1.858),v(u-.015,.583,1.438+j*.059),.014,satin,6);
        ellipse(u-.015,.566,1.42+j*.059,.108,.141,zinc,9);
      }
      taskStrip(p,b,.432,t,.127);
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    case '405': {
      bench(a,b,.384,.162,.958,fir,oak,.396);
      for(const [j,h] of [.119,.202,.156].entries()){
        const u=a+(j+.5)*(b-a)/3;
        for(let k=0;k<j+1;k++){
          const z=.958+k*h;
          B(u-.162,.486,z,u+.162,.709,z+h-.019,cream);
          B(u-.17,.477,z+h-.019,u+.17,.723,z+h,paint.bottle);
          panel(u-.063,u+.078,.481,z+.024,z+h-.026,[paint.mango,paint.red,paint.green][j]);
        }
      }
      const p=l+.346;
      art(p,.477,1.486,.584,.776,oak,ink,paint.mango);
      for(const u of [p-.251,p+.247])B(u,.489,.165,u+.034,.519,1.099,oak);
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    case '359': {
      // Slotted red stand with stacked dishes and a warming ring.
      bench(l,l+.757,.338,.162,.989,paint.maroon,brass,.501);
      for(let i=0;i<6;i++)B(l+.062+i*.116,.329,.268,l+.106+i*.116,.369,.902,fir);
      for(let j=0;j<5;j++)pipe(l+.193,.58,.989+j*.033,1.021+j*.033,.121,cream,10,.135);
      pipe(l+.521,.568,.989,1.048,.186,ink,12);
      crock(l+.521,.568,1.048,.163,.137,brass,satin);
      pipe(l+.521,.568,1.186,1.192,.139,paint.red,12);
      for(const k of [-1,1])B(l+.521+k*.176-.037,.511,1.13,l+.521+k*.176+.037,.636,1.161,iron);
      pendant(l+.455,.524,t,.624,lit.gold,.128);
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    case '311': {
      for(const {a,b} of panes){
        const h=1.982;
        B(a+.065,.538,h,b-.071,.708,h+.088,brass);
        under(a+.083,b-.092,.547,.681,h-.004,lit.white,true);
        for(const u of [a+.093,b-.097])pipe(u,.607,h+.087,t,.011,brass,6);
        const p=(a+b)/2;
        bench(p-.302,p+.302,.351,.164,.887,paint.wine,brass,.319);
        for(const s of [-1,1]){
          const u=p+.132*s;
          B(u-.109,.398,.887,u+.109,.569,.956,ink);
          B(u-.109,.566,.946,u+.109,.598,1.134,paint.maroon);
          ring(u,.551,1.049,.092,.112,brass,.012,12);
          ellipse(u,.536,.997,.031,.039,lit.white,7);
        }
      }
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
  }
  switch(q.store){
    case 'SAHAR':{
      rack(l+.044,x+.19,.512,.164,1.944,iron);
      for(const [h,n,w] of [[.553,3,.273],[1.102,2,.416]]){
        rail(l+.024,.447,h-.052,x+.234,.823,h,oak);
        for(let k=0;k<n;k++)retailBag(l+.118+(k+.5)*(x-l+.045)/n,.477,h,w,.331+.127*k, [wall.brown,cream,paint.wine][k],brass);
      }
      for(let k=0;k<3;k++){
        const u=x+.319+k*.187;
        B(u,.417,.162,u+.154,.721,.66+.165*k,lead);
        pipe(u+.078,.557,.66+.165*k,.912+.147*k,.063,wall.sand,8);
      }
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    case 'JJ INTERNATIONAL':{
      // The front rail and each rigid case have their own clasps.
      for(let k=0;k<3;k++){
        const p=l+.123+k*(r-l-.179)/3,w=(r-l-.285)/3;
        B(p,.458,.162,p+w,.839,.581+.172*k,oak);
        const z=.577+.172*k,m=[wall.ox,paint.bottle,paint.bronze][k];
        B(p+.027,.481,z,p+w-.033,.709,z+.284,m);
        B(p+.012,.452,z+.222,p+w-.017,.747,z+.305,m);
        for(const a of [p+.114,p+w-.109])B(a-.03,.434,z+.177,a+.027,.471,z+.266,brass);
        arc(p+w/2,.58,z+.299,.133,.092,.017,ink,9);
      }
      rack(a,b,.443,.164,2.043,brass);
      for(const p of [a+.172,c,b-.173]){
        tube(v(p,.468,2.032),v(p,.467,1.542),.017,brass,5);
        hanger(p,.398,1.084,1.5,.291,paint.charcoal);
      }
      taskStrip(a,b,.392,t+.023);
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    case 'FURONTO IMPEX':{
      rack(a+.049,b-.032,.616,.164,1.936,zinc);
      for(let j=0;j<3;j++){
        const h=.516+.404*j;
        rail(a,.434,h-.049,b,.839,h,oak);
        const n=[4,2,3][j];
        for(let k=0;k<n;k++){
          const p=a+.039+(b-a-.052)*k/n,w=(b-a-.191)/n;
          if(j===2){
            retailBag(p+w/2,.47,h,w*.86,[.233,.389,.288][k],[paint.wine,cream,paint.indigo][k],brass);
            B(p+.025,.449,h+.107,p+w-.031,.476,h+.127,oak);
          }else if(j===1&&k===0){
            tube(v(p+.192,.479,h+.127),v(p+.192,.737,h+.127),.122,paint.bronze,12);
            ring(p+.192,.467,h+.127,.091,.082,brass,.019,10);
          }else B(p,.473,h,p+w,.791,h+.128+.079*((k+j)%3),[wall.sand,paint.cream,stone][(k+j)%3]);
          if(j===0||j===1&&k)B(p+w*.358,.462,h+.017,p+w*.659,.486,h+.094,paint.maroon);
        }
      }
      for(let j=0;j<4;j++){
        const p=l+.102+j*(r-l-.128)/4;
        pipe(p,.549,.162,.961+.108*j,.075,[wall.gold,lead,wall.ox,cream][j],9);
        pipe(p,.549,.961+.108*j,.99+.108*j,.041,fir,7);
      }
      for(const v of [first,last])taskStrip(v.a+.116,v.b-.112,.785,t);
      break;
    }
    case 'COSMO CAFE BAR':{
      for(const [k,cell] of panes.slice(1).entries()){
        const p=(cell.a+cell.b)*.5;
        pendant(p,.905,t,.406+.068*k,brass,.096);
        B(cell.a+.072,d-.283,1.168,cell.b-.075,d-.081,1.256,oak);
        for(let j=0;j<3;j++){
          const u=cell.a+.189+j*(cell.b-cell.a-.372)/2;
          bottle(u,d-.184,1.256,.286+.051*((j+k)%3),[paint.bottle,paint.wine,brass][j]);
        }
      }
      B(l,.521,.162,r,.994,.964,fir);
      B(l-.031,.449,.959,r+.027,.991,1.016,stone);
      B(l+.082,.576,1.015,r-.139,.908,1.382,zinc);
      B(l+.062,.474,1.309,r-.127,.901,1.458,paint.wine);
      for(let k=0;k<3;k++){
        const p=l+.239+k*.341;
        pipe(p,.517,1.199,1.328,.055,ink);
        tube(v(p,.497,1.227),v(p+.078,.326,1.206),.021,iron,6);
        crock(p,.542,1.022,.075,.115,cream,lead);
      }
      for(let i=0;i<4;i++)pipe(l+.19+i*.187,.657,1.46,1.563,.065,cream,8);
      const m=panes[1];
      for(const [i,p] of [(m.a+m.b)*.5,c].entries()){
        pipe(p,.754,.186,.687,.052,lead,6);
        pipe(p,.754,.679,.736,.348,maple,11);
        crock(p,.676,.742,.073,.103,cream,wall.brown);
        const y=i?.424:.369;
        pipe(p,y,.439,.505,.191,i?paint.maroon:paint.wine,12,.203);
        for(const s of [-1,1]){
          const dx=s*.145;
          tube(v(p+dx*1.17,y+.147,.164),v(p+dx,y+.112,.455),.021,oak,6);
          tube(v(p+dx*1.08,y-.131,.164),v(p+dx,y-.142,i?.734:.872),.021,oak,6);
        }
        if(i){
          for(const h of [.631,.715])B(p-.179,y-.177,h,p+.176,y-.121,h+.05,paint.wine);
        }else{
          for(let j=0;j<6;j++){
            const x=p+(j-2.5)*.051;
            B(x-.011,y-.148,.49,x+.011,y-.116,.845,brass);
          }
          B(p-.189,y-.161,.814,p+.187,y-.111,.872,oak);
        }
      }
      break;
    }
    case 'YOU & ME':{
      rack(l,r,.481,.164,2.092,brass);
      for(let i=0;i<2;i++){
        const p=l+.249+i*(r-l-.49);
        tube(v(p,.505,2.071),v(p,.481,1.687),.012,brass,5);
        retailBag(p,.438,1.169,.35,.473, i?paint.rose:paint.bottle,wall.brown);
      }
      for(const k of [-1,0,1]){
        const u=c+k*.241;
        B(u-.099,.463,.162,u+.097,.783,.693+.12*k,maple);
        hanger(u,.461,.694+.12*k,.882+.154*k,.196,k?wall.ox:ink);
      }
      break;
    }
    case '370':{
      // A historic directory places a textile business at 370. Do
      // not identify the current occupant. Show sample books and bolts.
      bench(a+.044,b-.047,.437,.162,.612,oak,stone,.461);
      for(const [j,m]of [paint.indigo,paint.ivory,wall.brown].entries()){
        const p=a+.181+j*.226,z=[1.432,1.653,1.173][j];
        B(p-.089,.497,.612,p+.093,.838,z,m);
        B(p-.088,.491,z-.23,p+.093,.505,z-.157,wall.sand);
        B(p-.026,.566,z,p+.031,.797,z+.042,fir);
      }
      for(const [j,m]of [paint.wine,wall.gold,cream,paint.spruce].entries()){
        const u=c+.047+.036*j,z=.613+j*.101;
        B(u,.477,z,b-.12,.757,z+.094,m);
        panel(u+.052,u+.095,.471,z+.011,z+.08,brass);
      }
      B(l,.418,.162,r,.672,.852,ink);
      press(x,.524,.852);
      break;
    }
    case '362':{
      // Stagger the two cup groups in front of, not through, the
      // existing pair of plinths. The rear lights and the suspended
      // shelves remain visible from the street between the groups.
      for(const [p,n,h,tone]of [[a+.203,2,.428,paint.rose],[b-.281,3,.362,enamel]]){
        B(p-.135,.169,.178,p+.128,.448,h,oak);
        B(p-.126,.381,h-.002,p+.126,.422,h+n*.298,maple);
        for(let i=0;i<n;i++){
          const z=h+i*.294;
          rail(p-.129,.156,z-.009,p+.133,.413,z+.033,maple);
          crock(p,.262,z+.033,.086,.153+.027*(i%2),tone,brass);
          arc(p+.084,.251,z+.123,.037,.042,.012,brass,7,-1.481,1.481);
        }
      }
      rack(a+.107,b-.106,.995,.17,2.296,brass);
      rail(a+.092,.948,2.046,b-.103,1.11,2.087,paint.rose);
      for(let k=0;k<3;k++){
        const u=a+(b-a)*(.228+.281*k);
        const drop=[.563,.354,.741][k];
        pipe(u,.991,2.041-drop,2.05,.011,brass,6);
        ellipse(u,.984,2.041-drop,.219,.279,[paint.rose,paint.sky,cream][k],11);
        ring(u,.973,2.041-drop,.123,.147,brass,.016,14);
      }
      taskStrip(a+.084,b-.063,1.05,2.289);
      break;
    }
    case '366A':{
      B(l,.477,.162,r,.739,.719,wall.brown);
      B(l-.013,.44,.707,r+.018,.769,.784,stone);
      press(x,.561,.784);
      for (let j=0;j<4;j++){
        const z=.359+.154*j,p=a+.112+j*.266;
        B(p,.447,.162,p+.266,.79,z+.091,oak);
        pipe(p+.128,.603,z+.091,z+.391,.088,[paint.bottle,paint.ivory,wall.gold,wall.ox][j],9);
        pipe(p+.128,.603,z+.391,z+.511,.036,lead,7);
      }
      break;
    }
    case 'CANADA GIFTS':{
      rack(a,b,.483,.164,2.108,lead);
      for(let k=0;k<4;k++){
        const p=a+.169+(b-a-.34)*k/3,z=[1.463,1.725,1.317,1.542][k];
        tube(v(p,.501,z+.133),v(p,.503,2.077),.007,brass,5);
        ring(p,.501,z+.107,.038,.042,brass,.009,10);
        const length=[.172,.284,.156,.341][k],cloth=[paint.red,cream,paint.maroon,paint.wine][k];
        B(p-.104,.438,z-length,p+.103,.529,z+.061,cloth);
        for(const sign of [-1,1])tube(v(p,.497,z+.092),v(p+.103*sign,.476,z+.018),.01,oak,5);
        for(let j=-1;j<2;j++)tube(v(p+j*.047,.439,z-.039),v(p+j*.055,.426,z-length),.009,cloth,5);
        B(p-.111,.427,z-length,p+.109,.512,z-length+.028,k===1?paint.red:cream);
        for(const s of [-1,1])B(p+s*.081-.013,.421,z-length+.026,p+s*.081+.013,.452,z+.041,cream);
      }
      for(const p of [l+.164,x,r-.16]){
        pipe(p,.573,.162,.491,.122,wall.brown,10);
        pipe(p,.573,.492,.744,.097,paint.red,10);
        pipe(p,.573,.741,.812,.116,cream,10);
      }
      break;
    }
    case 'WAHAW TRADING CO':{
      B(l,.449,.164,r,.919,.699,wall.brown);
      for(let j=0;j<2;j++)for(let k=0;k<6-j;k++){
        const p=l+.232+(r-l-.469)*k/5,z=.823+.248*j;
        tube(v(p,.482,z),v(p,.911,z),.124,[paint.red,wall.honey,paint.bottle,cream,paint.sky][(k+j)%5],10);
        ring(p,.473,z,.07,.07,wall.sand,.042,11);
        ellipse(p,.47,z,.031,.031,ink,8);
      }
      // 368. Bolts on the wide side, folded cloth in the narrow case.
      // Fabric colours and stock are illustrative, not a dated inventory.
      for(const u of [l+.046,r-.041])B(u-.036,.368,.699,u+.036,.912,2.272,paint.bronze);
      for(const [j,z]of [1.246,1.582,1.903].entries()){
        B(l,.403,z-.036,r,.915,z,fir);
        const n=[6,5,4][j];
        for(let k=0;k<n;k++){
          const u=l+.117+(r-l-.231)*(k+.5)/n,dx=Math.min(.201,(r-l-.253)/n*.455);
          const m=[paint.rose,paint.ivory,wall.honey,paint.indigo,paint.bottle][(j*2+k)%5];
          for(let i=0;i<2+(j+k)%3;i++){
            const h=z+.062*i,y=.457+.014*i;
            B(u-dx+.007*i,y,h,u+dx,.841,h+.062,i===1?cream:m);
            panel(u-.028,u+.023,y-.005,h+.004,h+.058,paint.gold);
          }
        }
      }
      B(l+.042,.451,2.236,r-.032,.823,2.287,lit.white);
      rack(a,b,.428,.164,1.963,paint.bronze);
      taskStrip(a+.065,b-.072,.524,2.161,.078);
      for(let j=0;j<3;j++){
        const z=.573+j*.439;
        rail(a,.353,z-.046,b,.722,z,oak);
        for(let k=0;k<4;k++)B(a+.121+.022*k,.392+.013*k,z+.064*k,b-.117-.032*j,.718,z+.064+.064*k,[paint.rose,wall.sand,ash,lead,paint.bottle,wall.honey][k+j]);
      }
      break;
    }
    case 'GRANT WHOLESALE':{
      for(const cell of panes){
        const l=cell.a+.033,r=cell.b-.029;
        B(l,.159,.394,r,.279,.451,lead);
        B(l,.144,.456,r,.223,.478,zinc);
        for(const u of [l+.099,r-.097]){
          B(u-.042,.155,.553,u+.046,.239,1.942,ink);
          for(const z of [.661,1.313,1.838])pipe(u,.141,z,z+.085,.027,brass,7);
        }
        taskStrip(l+.102,r-.113,.486,2.196);
      }
      // Dry goods stay *behind* the recessed closed grille (y=.78).
      for(const [p,width,base,n]of [[a+.058,.942,.615,4],[b-.781,.69,.428,6]]){
        B(p,1.153,.163,p+width,1.777,base,fir);
        const colours=[paint.bottle,cream,wall.sand,paint.wine,paint.gray,paint.indigo];
        for(let i=0;i<n;i++){
          const z=base+i*.081,u=p+.041+i*.013,v=p+width-.043-(i%2)*.055;
          B(u,1.178+.019*(i%3),z,v,1.647,z+.08,colours[i]);
          panel(u+.089,u+.132,1.172+.019*(i%3),z+.012,z+.069,brass);
        }
      }
      for(const [i,tone]of [wall.honey,cream,paint.bottle,wall.ox].entries()){
        const p=l+.197+i*.27,z=1.327+.192*(i%3);
        pipe(p,1.31,.163,z,.112,tone,8);
        pipe(p,1.31,z,z+.036,.051,oak,8);
        pipe(p,1.31,.763,.836,.114,wall.pale,8);
      }
      break;
    }
    case 'GOLDEN SHINE TRADING':{
      // Three independent accessory displays, with space between
      // them for sightlines to the necklace hangers in the rear.
      const centre=panes[1];
      bench(l+.047,r-.049,.418,.162,.652,oak,brass,.48);
      for(const [p,tone,h]of [[l+.211,paint.wine,.256],[r-.268,paint.spruce,.317]])
        retailBag(p,.503,.652,.349,h,tone,brass);
      for(const [j,m] of [cream,paint.maroon,ink].entries()){
        const p=centre.a+.323+j*.444, high=j===1?1.217:.882;
        B(p-.174,.452,.164,p+.181,.887,high,maple);
        B(p-.15,.509,high,p+.15,.761,high+.249,m);
        arc(p,.497,high+.22,.127,.148,.014,brass,10,Math.PI,Math.PI*2);
        ellipse(p,.483,high+.057,.061,.065,j===1?cream:paint.indigo,8);
      }
      rack(a+.072,b-.083,.51,.164,1.527,brass);
      for(const [j,u]of [a+.302,c,b-.331].entries()){
        const z=1.184-.213*j;
        tube(v(u,.52,z+.071),v(u,.53,1.521),.013,iron,5);
        hanger(u,.461,z-.246,z,.364,[wall.ox,paint.ivory,paint.bronze][j]);
      }
      break;
    }
    case 'SAIGON LOTUS':{
      for(const [j,p] of [x,c-.534,c+.43].entries()){
        pipe(p,.621,.188,.727,.054,lead,7);
        B(p-.388,.374,.713,p+.392,.946,.783,maple);
        crock(p,.511,.784,.131,.108,cream,paint.bottle);
        if(j===0) {
          condiment(p-.23,.811,.784,wall.ox);
          B(p-.196,.838,.812,p-.05,.878,1.078,maple);
          panel(p-.188,p-.061,.831,.842,1.062,cream);
        }else if(j===1){
          crock(p-.205,.782,.783,.061,.181,wall.sand,cream);
          condiment(p+.139,.802,.784,oak);
        }else{
          B(p-.297,.603,.783,p-.166,.802,.941,oak);
          for(let k=0;k<4;k++)B(p-.287+.029*k,.649,.94,p-.272+.029*k,.763,1.042+.037*(k%3),cream);
        }
        for(let k=0;k<2;k++)tube(v(p+.17+.017*k,.395,.799),v(p+.164+.024*k,.678,.801),.007,fir,5);
        pipe(p,.622,1.742,t,.012,brass,5);
        pipe(p,.622,1.569,1.771,.129,lit.white,9);
      }
      for (const p of [l+.243,b-.242]){
        B(p-.115,d-.456,.168,p+.119,d-.071,.763,paint.bottle);
        plant(p,d-.245,.763,.129,cream);
      }
      art(c,d-.316,1.675,1.211,.825,oak,paint.bottle,wall.honey);
      for(let k=0;k<7;k++){
        const t=k*.897,p=x+.076*Math.sin(t),z=1.376+.061*Math.cos(t);
        ellipse(p,.104,z,.035,.071,paint.ivory,8);
      }
      break;
    }
    case 'TACO BELL':{
      B(l,.371,.162,r,.891,.992,paint.violet);
      B(l-.026,.353,.989,r+.034,.924,1.047,stone);
      press(x,.573,1.047);
      for(let i=0;i<3;i++){
        const p=a+.078+(b-a-.134)*i/3,z=1.673;
        B(p,.543,z,p+.351,.649,z+.477,ink);
        panel(p+.027,p+.322,.529,z+.026,z+.45,lit.white);
        ellipse(p+.151,.513,z+.273,.101,.087,wall.gold,10);
        ellipse(p+.161,.504,z+.281,.064,.041,i===1?paint.green:wall.ox,9);
        for(const h of [.069,.119])panel(p+.067,p+.281,.514,z+h,z+h+.012,lead);
        B(p+.166,.583,z+.457,p+.191,.608,t,iron);
        const tone=[wall.gold,paint.green,wall.ox][i];
        if(i===0) {
          for(const s of [-1,1])ellipse(p+.151+s*.052,.492,z+.217,.116,.044,wall.honey,9);
        }else if(i===1){
          for(const s of [-1,0,1])panel(p+.157+s*.051,p+.179+s*.051,.498,z+.177,z+.332,tone);
        }else{
          B(p+.099,.488,z+.176,p+.202,.505,z+.298,paint.maroon);
          B(p+.085,.48,z+.299,p+.215,.505,z+.316,lead);
        }
      }
      // Soda fountain on the return and a separate tray shelf.
      const span=b-a;
      bench(a,b,.294,.164,.951,paint.indigo,zinc,.513);
      B(a+.049,.639,.949,b-.103,.811,1.516,iron);
      B(a+.032,.372,1.36,b-.076,.823,1.566,ink);
      for(let j=0;j<4;j++){
        const u=a+(j+.5)*span*.235;
        panel(u-.074,u+.074,.368,1.394,1.516,[paint.orange,paint.green,paint.red,paint.sky][j]);
        pipe(u,.481,1.276,1.367,.032,zinc,6);
        B(u-.032,.515,1.133,u+.032,.551,1.301,satin);
      }
      B(a+.05,.339,.945,b-.05,.651,.993,satin);
      for(let j=0;j<7;j++)B(a+.093,.325+j*.039,.991,b-.081,.339+j*.039,.999,ink);
      pipe(c,.475,.997,1.157,.059,paint.violet,9,.078);
      const m=panes[1];
      B(m.a+.078,.457,.178,m.b-.081,.896,.477,paint.wine);
      B(m.a+.091,.811,.462,m.b-.098,.938,1.138,paint.violet);
      break;
    }
  }
}
