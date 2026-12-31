import {officeAxis,officeSteps} from './office377-plan.js';
import {postedFront} from './baldwin-corner.js';
import {shopGuards} from './security-grilles.js';
import {bakery} from './puuffy.js';
import {formerShop} from './spadina-433.js';
import { collegeBell } from './market-rooms.js';
import { stoneFoot, pierBand, wideBand, stileEdge, bellBox, hasBell, leafPull, pullBase } from './plan.js';
import { stAndrewShop } from './market-houses.js';
import { shopObjects } from './windows.js';
import { lcboFace } from './feature-walls.js';
import {
  B,
  stile,
  rail,
  v,
  X,
  place,
  panel,
  quad,
  side,
  under,
  line,
  ellipse,
  casing,
  pull,
  paint,
  wall,
  stone,
  cream,
  glow,
  glass,
  lit,
  iron,
  brass,
  shadow,
  ink,
  satin,
  maple,
  fir,
  pipe,
} from './detail.js';
import { shopRoom } from './rooms.js';
import { signs } from './signs.js';

function frame(l, r, y, z, t, m, s = 0.046) {
  for (const p of [l, r]) stile(p - s * 0.51, y, z, p + s * 0.51, y + 0.087, t, m);
  for (const h of [z, t - s]) rail(l, y - 0.004, h, r, y + 0.074, h + s, m);
}
function transom(a, b, y, z, t, metal) {
  if (t - z < 0.111) {
    panel(a, b, y, z, t, metal);
    return;
  }
  panel(a, b, y + 0.045, z, t, glass);
  rail(a, y - 0.023, z, b, y + 0.064, z + 0.054, metal);
  for (const x of [a, b]) stile(x - 0.022, y, z, x + 0.022, y + 0.072, t, metal);
  rail(a, y - 0.015, t - 0.051, b, y + 0.08, t, metal);
}
// Keep the recess open to the visual and walking profiles. No stacked
// floor plate crosses the ascending treads. ADA access is unconfirmed.
function tiledRecess({a,b,depth:y,key},h,trim){
  const x=(a+b)*.5,z=officeSteps.at(-1)[1],head=Math.min(h-.107,z+2.149);
  if(Math.abs(x-officeAxis)>.001)throw Error('377 door and stair axes disagree');
  for(const [i,[u,height]]of officeSteps.entries()){
    const end=officeSteps[i+1]?.[0]??y+.057;
    B(a,u,.094,b,end,height,stone);
    B(a+.005,u,height-.039,b-.004,u+.048,height+.001,i===2?maple:satin);
  }
  B(a+.071,.744,z,b-.069,y-.098,z+.002,fir);
  for(const sideX of [a,b]){
    side(sideX,.016,y+.029,.147,h,wall.pale,sideX===b);
    for(let k=0;k<8;k++){
      const d=.142+.301*k;
      side(sideX+(sideX===a?.002:-.002),.006,y,d,d+.012,cream,sideX===b);
    }
    stile(sideX-stileEdge.left,stileEdge.start,.141,sideX+stileEdge.right,stileEdge.end,h,trim);
    stile(sideX-.039,y-.047,z,sideX+.041,y+.037,h,trim);
  }
  under(a,b,.004,y+.025,h-.016,stone,true);
  under(x-.183,x+.183,.619,.815,h-.023,glow,true);
  for(let j=0;j<2;j++){
    const l=a+.068+j*(b-a-.127)/2,r=a+.058+(j+1)*(b-a-.127)/2;
    frame(l,r,y-.058,z+.005,head,satin,.061);
    panel(l+.024,r-.025,y-.026,z+.057,head-.056,glass);
    B(l+.021,y-.069,z+.017,r-.016,y+.018,z+.157,satin);
    const at=j?r:l;
    for(const t of [z+.334,z+1.766])pipe(at,y-.091,t-.063,t+.079,.018,iron,6);
    const handle=leafPull(a,b,key,j);
    pull(handle,y-pullBase,z+.873,satin,.611);
    ellipse(handle,y-.09,z+.744,.041,.041,iron,8);
    B(l+.055,y-.071,z+.923,r-.052,y-.032,z+.97,satin);
  }
  transom(a,b,y-.062,head,h,trim);
}
function vestibule(cell, q, h, trim) {
  if(q.no==='377')return tiledRecess(cell,h,trim);
  const { a, b, depth, key } = cell,
    split = key === 'D',
    leaves = split ? 2 : 1;
  const head = Math.min(h - 0.12, split ? 2.456 : 2.371),
    no = q.no;
  const y = depth,
    tread = 0.161;
  B(a, -0.068, 0.094, b, y + 0.173, tread, stone);
  B(a, -0.081, 0.139, b, -0.023, 0.162, iron);
  for (const u of [a, b]) {
    const s = u === a ? 1 : -1;
    if (key === 'v' || key === 'D') {
      side(u, 0.03, y, 0.148, 0.651, wall[q.wall], s < 0);
      side(u, 0.03, y, 0.651, head, glass, s < 0);
      B(u - 0.024, 0, 0.632, u + 0.023, y, 0.698, trim);
      side(u, 0.03, y, head, h, shadow, s < 0);
    } else {
      side(u, 0.033, y + 0.016, tread, h, wall[q.wall], s < 0);
      for (const z of [0.27, 0.423, 0.579, 0.73, 0.885]) side(u + s * 0.002, 0.052, y, z, z + 0.014, stone, s < 0);
    }
    stile(u - stileEdge.left, stileEdge.start, tread, u + stileEdge.right, stileEdge.end, h, trim);
    stile(u - 0.039, y - 0.047, tread, u + 0.041, y + 0.037, h, trim);
  }
  const center = (a + b) / 2;
  under(a, b, no==='388'?-.039:.014, y + 0.032, h - 0.015, stone, true);
  if(no==='388')B(a-.036,-.045,h-.023,b+.032,.099,h+.053,trim);
  under(center - 0.101, center + 0.101, y * 0.41, y * 0.59, h - 0.022, glow, true);
  for (let j = 0; j < leaves; j++) {
    const l = a + 0.068 + j * ((b - a - 0.127) / leaves),
      r = a + 0.058 + (j + 1) * ((b - a - 0.127) / leaves),
      x = (l + r) / 2;
    const m = no==='349'&&cell===q.cells.at(-1)?ink:q.style === 'wood' ? maple : no === '462–464' ? fir : trim;
    frame(l, r, y - 0.058, tread + 0.02, head, m, 0.062);
    panel(l + 0.024, r - 0.026, y - 0.026, tread + 0.057, head - 0.056, glass);
    B(l + 0.031, y - 0.076, 0.196, r - 0.016, y + 0.021, no === '462–464' ? 0.914 : 0.378, m);
    B(l + 0.063, y - 0.079, 0.203, r - 0.057, y - 0.047, 0.29, satin);
    for (const z of [0.583, 1.923]) {
      const k = split && j === 1 ? r : l;
      pipe(k, y - 0.091, z - 0.063, z + 0.079, 0.018, brass, 5);
    }
    const handle = leafPull(a, b, key, j);
    pull(handle, y - pullBase, 0.955, q.style === 'wood' || no === '462–464' ? brass : satin, split ? 0.611 : 0.445);
    ellipse(handle, y - 0.09, 0.842, 0.051, 0.051, satin, 9);
    panel(handle - 0.005, handle + 0.005, y - 0.092, 0.83, 0.851, shadow);
    if (no === '328') {
      B(l, y - 0.082, 0.209, r, y - 0.025, 0.916, paint.leaf);
      line('DUMPLING HOUSE', x, y - 0.088, 0.644, r - l - 0.108, 0.104, cream);
    }
    if (!j && q.style !== 'metal') {
      const m = q.style === 'apron' ? paint.cream : paint.blue;
      panel(x - 0.103, x + 0.122, y - 0.039, 1.31, 1.57, m);
      for (let k = 0; k < 4; k++) panel(x - 0.087, x + 0.092, y - 0.041, 1.364 + k * 0.048, 1.374 + k * 0.048, cream);
      panel(x - 0.078, x + 0.092, y - 0.039, 1.594, 1.65, paint.red);
    }
  }
  transom(a, b, y - 0.062, head, h, trim);
  if(no!=='388' && no!=='377'){
    const plaque = Math.min(0.564, (b - a) * 0.63);
    B(center - plaque * 0.52, y - 0.101, head + 0.027, center + plaque * 0.52, y - 0.066, head + 0.214, ink);
    line(no, center, y - 0.105, head + 0.117, plaque * 0.88, 0.112, lit.white, 0);
  }
  if (hasBell(q.style)) {
    B(a - bellBox.left, bellBox.start, 1.247, a + bellBox.right, bellBox.end, 1.433, iron);
    ellipse(a - 0.011, -0.045, 1.32, 0.043, 0.043, satin, 8);
    panel(a - 0.04, a + 0.017, -0.046, 1.387, 1.401, lit.mint);
  }
}
function grille(l, r, head) {
  const n = Math.max(3, Math.round((r - l) / 0.16)),
    dx = (r - l) / n;
  for (let j = 0; j < n; j++) {
    const p = l + j * dx;
    for (let k = 0; k < 4; k++) {
      const z = 0.356 + ((head - 0.356) * k) / 4,
        t = 0.356 + ((head - 0.356) * (k + 1)) / 4;
      const a = v(p, -0.013, z),
        b = v(p + dx, -0.013, t);
      quad(a, b, b.add(X.scale(0.013)), a.add(X.scale(0.013)), satin);
      quad(v(p, -0.014, t), v(p + dx, -0.014, z), v(p + dx + 0.012, -0.014, z), v(p + 0.012, -0.014, t), satin);
    }
  }
}
function display(cell, q, h, trim) {
  const { a, b, key } = cell,
    w = b - a;
  const z =
    q.no==='377' ? .937 : q.no === '376–378'
      ? 0.628
      : q.use === 'bike'
        ? 0.201
        : q.use === 'clinic'
          ? 0.773
          : q.use === 'art'
            ? 0.444
            : 0.356;
  const head = Math.min(h - 0.089, q.style === 'wood' ? 2.229 : 2.413);
  if (key === 'p' || key === 's') {
    B(a, -0.044, 0.106, b, 0.157, h, wall[q.wall]);
    if (key === 's') {
      panel(a + 0.026, b - 0.026, -0.052, 0.224, h - 0.047, paint[q.paint]);
      casing(a + 0.067, b - 0.067, -0.061, 0.326, h - 0.223, trim);
      if(q.no==='444'&&w>.436){
        // Solid flanks between the glazed leaves. Keep the original
        // opening and add joinery instead of introducing another door.
        const p=(a+b)*.5;
        for(const z of [.414,.677,2.21,2.46])
          B(a+.081,-.088,z,b-.081,-.058,z+.043,fir);
        if(cell===q.cells[0]){
          const r=Math.min(.29,w*.328);
          B(p-r,-.119,1.086,p+r,-.062,1.944,paint.bronze);
          panel(p-r+.028,p+r-.028,-.122,1.119,1.915,paint.ivory);
          for(const [k,m] of [wall.ox,paint.bottle,wall.sand].entries()){
            const z=1.157+k*.239;
            ellipse(p-r*.471,-.131,z+.099,r*.608,.168,m,12);
            for(let i=0;i<3;i++)
              panel(p-.032,p+r*(i===2?.489:.703),-.132,z+.037+i*.043,z+.052+i*.043,ink);
          }
          B(p-r-.023,-.166,1.939,p+r+.024,-.037,2.008,iron);
          B(p-r+.029,-.15,1.922,p+r-.025,-.115,1.943,lit.gold);
        }else{
          for(let j=0;j<5;j++){
            const u=a+.101+(w-.212)*j/4;
            B(u-.018,-.108,.723,u+.019,-.037,2.208,fir);
          }
        }
      }
    }
    return;
  }
  B(a, 0.013, 0.086, b, 0.21, z, wall[q.wall]);
  B(a, -0.054, z - 0.061, b, 0.244, z + 0.021, trim);
  if (z > 0.441)
    for (let i = 0; i < 6; i++) panel(a + (i * w) / 6, a + (i * w) / 6 + 0.008, 0.007, z - 0.146, z - 0.063, stone);
  const panes = key === 'W' && q.no!=='376–378' && q.no!=='388' ? 2 : 1;
  for (let j = 0; j < panes; j++) {
    const l = a + (w * j) / panes,
      r = a + (w * (j + 1)) / panes;
    panel(l + 0.014, r - 0.014, 0.087, z, head, glass);
    frame(l + 0.018, r - 0.018, 0.009, z, head, trim);
  }
  transom(a, b, 0.014, head, h, trim);
  // A continuous underside returns above the clerestory. Do not seal
  // the window itself. Keep the view through to the display room.
  under(a,b,.036,.683,h-.023,trim,true);
  if(cell===q.cells[0])side(a,.053,.698,head,h-.018,trim);
  if(cell===q.cells.at(-1))side(b,.053,.698,head,h-.018,trim,true);
  if (q.no === '360' || q.no === '417') grille(a + 0.04, b - 0.04, head - 0.061);
  if (q.no === '376–378')
    for (let j = 0; j < Math.floor(w / 0.112); j++)
      panel(a + j * 0.112, a + j * 0.112 + 0.009, -0.041, 0.193, 0.569, cream);
  if (
    (q.no === '410' || q.no === '421–423' || q.no === '309' || q.no === '328') &&
    cell === q.cells.find((c) => c.key === 'W')
  ) {
    const x = (a + b) / 2;
    ellipse(x, 0.068, 2.092, 0.699, 0.274, paint.black);
    line('OPEN', x, 0.06, 2.086, 0.466, 0.142, lit.red, 1, 0.006);
  }
}
export function storefront(id, q, height) {
  const { start: a, end: b, style, no, paint: colour } = q;
  if (no === '335–337') {
    lcboFace(q, height, vestibule);
    return height;
  }
  const ground = {
    301: 3.687,
    303: 3.743,
    305: 3.618,
    307: 4.121,
    309: 3.86,
    311: 3.517,
    318: 3.796,
    322: 4.239,
    324: 4.583,
    326: 3.808,
    328: 4.257,
    332: 4.334,
    334: 3.842,
    336: 3.771,
    338: 4.246,
    340: 4.377,
    346: 4.423,
    343: 3.856,
    345: 3.719,
    347: 3.791,
    357: 4.589,
    359: 4.023,
    361: 3.901,
    363: 3.758,
    365: 4.465,
    367: 3.67,
    369: 3.876,
    386: 3.602,
    388: 4.081,
    390: 3.973,
    392: 3.753,
    396: 3.645,
    398: 3.832,
    440: 3.889,
    444: 4.026,
    448: 4.213,
    452: 4.316,
    466: 4.007,
  };
  const high =
    ground[no] ??
    Math.min(
      height,
      id === 140466
        ? 4.165
        : !q.levels.length
          ? Math.min(4.813, height)
          : q.levels.length === 1
            ? Math.min(4.092, height - 2.351)
            : q.levels.length === 3
              ? 4.029
              : Math.min(4.213, height - 5.26),
    );
  if(no==='441'){
    bakery(q,high);
    return high;
  }
  if(no==='433'){
    formerShop(q,high);
    return high;
  }
  const signTop = high - 0.117;
  const fascia = {
    301: 0.673,
    303: 0.798,
    305: 0.738,
    307: 1.237,
    309: 0.948,
    311: 0.745,
    322: 1.362,
    324: 1.152,
    326: 0.91,
    328: 1.361,
    334: 0.79,
    336: 0.839,
    338: 1.279,
    340: 1.023,
    346: 0.807,
    345: 0.722,
    365: 0.731,
    386: 0.78,
    388: 1.062,
    390: 1.017,
    440: 0.952,
  };
  const signHeight =
    fascia[no] ??
    (style === 'mother' || style === 'canopy'
      ? 1.277
      : style === 'marquee'
        ? 0.871
        : style === 'crest' || style === 'oval'
          ? 1.106
          : style === 'board' || style === 'blade'
            ? 1.025
            : 0.914);
  const h = Math.max(2.655, signTop - signHeight);
  const trim =
    ['396','352','359','361','365','311','309','438'].includes(no) ? satin : no === '388' ? paint.black : no === '462–464'
      ? paint.leaf
      : style === 'wood'
        ? fir
        : style === 'crest' || style === 'board'
          ? satin
          : style === 'frame'
            ? brass
            : iron;
  // Rexall's north and east display rooms meet at right angles.
  // Keep each return behind the other opening, including the back panel.
  const depth = id === 140462 && no === '474' ? 2.358 : id === 141135 ? 2.984 : 3.658;
  if(no==='377')place(v(0,0,.464),v(1,0,0),()=>shopRoom(q,h-.464,depth));
  else shopRoom(q, h, depth);
  for (const [l, r] of [
    [a, a + q.pier],
    [b - q.pier, b],
  ]) {
    B(l, -0.023, 0.073, r, 0.183, h, wall[q.wall]);
    B(l - stoneFoot.left, stoneFoot.front, 0.094, r + stoneFoot.right, 0.178, 0.43, stone);
    B(l - 0.014, -0.098, h - 0.131, r + 0.013, 0.114, h, trim);
    if (wideBand(style)) {
      B(l + 0.024, -0.078, 0.391, r - 0.028, 0.05, h - 0.141, paint[colour]);
      for (const z of [0.526, h - 0.263]) B(l - pierBand.left, pierBand.front, z, r + pierBand.right, 0.015, z + 0.047, trim);
    }
  }
  for (const cell of q.cells) {
    if (cell.depth) vestibule(cell, q, h, trim);
    else display(cell, q, h, trim);
  }
  if (no === '400') {
    for (const p of [a + 0.098, b - 0.101]) {
      B(p - 0.111, -0.11, 0.122, p + 0.112, 0.036, h, wall.ink);
      for (let z = 2.231; z < h; z += 0.326) B(p - 0.145, -0.144, z, p + 0.147, 0.02, z + 0.298, wall.ox);
    }
    if (style === 'crest') B(a, -0.112, 0.083, b, 0.106, 0.629, wall.ink);
  }
  const wallM = wall[q.wall];
  panel(a, b, 0, h, high, wallM);
  if (id === 140656 || id === 140651) {
    postedFront(q,h,high);
    return high;
  }
  if (id === 140657 && (no === '8' || no === '6')) stAndrewShop(q, h, signTop);
  else if (no==='377') {
    // April 2026. No projecting agency sign. The cream tile grid continues
    // up to the coping. Terminate the joints at the recessed door lintel.
    const top = q.levels.length ? high : height-.219;
    const split = Math.ceil((b-a)/.304);
    const n=Math.ceil((top-h)/.297);
    for(let k=0;k<n;k++){
      const z=h+k*(top-h)/n;
      panel(a,b,-.009,z,z+.012,cream);
    }
    for(let k=1;k<split;k++){
      const x=a+k*(b-a)/split;
      panel(x-.005,x+.005,-.01,h,top,cream);
    }
    const centre=q.cells.find(c=>c.depth);
    const x=centre?(centre.a+centre.b)*.5:(a+b)*.5;
    line('377',x,-.032,h+.114,.451,.148,iron,0,.018);
  } else signs(q, h, signTop);
  if (id === 141138 && no === '257') collegeBell(q);
  shopObjects(q, h, signTop);
  shopGuards(q,h);
  if (high < height && !q.levels.length && id !== 140466) {
    panel(a, b, 0, high, height, wallM);
    B(a, -0.132, height - 0.226, b, 0.134, height - 0.054, stone);
  }
  return high;
}
