// St Joseph's, looking down from Wellesley. The courtyard is a lower
// roof with six long lights. A second, smaller well divides the north
// block. Bounds traced on City of Toronto 2024/25 imagery, stepped
// heights from 2023 HRDEM. The exact curb sections are estimates.
import { B, M, v, place, rod, pole, segment, faces, quad, tri, rectangle, reveal } from './common.js';

const membrane = new M(0x896963, 0.0219),
  upper = new M(0x985e53, 0.0219),
  well = new M(0x928581, 0.0219),
  zinc = new M(0xadb1ac, 0.455),
  flashing = new M(0xd5d1c6, 0.367),
  louvre = new M(0x555653, 0.421),
  brick = new M(0x80473b, 0.0215),
  spandrel = new M(0xa29381, 0.0214),
  frame = new M(0xa4aaa8, 0.41),
  light = new M(0xc5cbcb, -6),
  dark = new M(0x545855, 0.17);
const main = 15.235, low = 11.728, west = 24.309, east = 24.814, middle = 21.292;

function cap(f, h, t = 0.203) {
  f.ledge(-0.013, f.width + 0.013, h - 0.063, h + t, -0.158, 0.049, spandrel);
  f.ledge(-0.065, f.width + 0.064, h + t - 0.02, h + t + 0.073, -0.242, 0.107, zinc);
  f.panel(0, f.width, h + t + 0.015, h + t + 0.064, 0.116, flashing);
}
function ventilator(x, y, z, w, d, h) {
  B(x - 0.081, y - 0.092, z - 0.063, x + w + 0.072, y + d + 0.087, z + 0.115, louvre);
  B(x, y, z + 0.113, x + w, y + d, z + h, zinc);
  B(x - 0.043, y - 0.047, z + h - 0.047, x + w + 0.034, y + d + 0.046, z + h + 0.019, flashing);
  const n = Math.floor((h - 0.122) / 0.089);
  for (const v of [y, y + d])
    for (let i = 0; i < n; i++) {
      const b = z + 0.145 + i * 0.089;
      B(x + 0.066, v - 0.021, b, x + w - 0.063, v + 0.021, b + 0.052, louvre);
    }
}
// The short bays have dark centres. The two longer rows use a raised
// ridge over a translucent cover with a shadow box inside the curb.
function skylight(x, y, z, w, d, tall = false) {
  const a = x + w, b = y + d, h = z + (tall ? 0.394 : 0.259);
  B(x - 0.043, y - 0.052, z - 0.024, a + 0.054, b + 0.066, z + 0.033, louvre);
  B(x, y, z + 0.031, a, b, h - 0.131, tall ? flashing : dark);
  const mid = x + w / 2, rise = tall ? 0.184 : 0.062;
  for (const u of [x, a]) {
    B(u - 0.043, y, z + 0.018, u + 0.041, b, h + 0.022, zinc);
    const riseTo = v(mid, y, h + rise);
    const run = v(0, d, 0);
    const start = v(u,y,h);
    if (u === x) quad(start, riseTo, riseTo.add(run), start.add(run), light);
    else quad(start, start.add(run), riseTo.add(run), riseTo, light);
    const n = tall ? 5 : 2;
    for (let j = 0; j <= n; j++) {
      const offset = run.scale(j / n);
      rod(start.add(offset), riseTo.add(offset), 0.024, flashing, 5);
    }
  }
  for (const v0 of [y, b]) {
    B(x - 0.042, v0 - 0.036, z + 0.015, a + 0.043, v0 + 0.039, h, flashing);
    const p = v(x, v0, h), q = v(a, v0, h), r = v(mid, v0, h + rise);
    if (v0 === y) tri(p, q, r, light);
    else tri(q, p, r, light);
  }
  rod(v(mid, y, h + rise), v(mid, b, h + rise), 0.034, zinc, 6);
}
function stairTower(x, a, y, b, h) {
  B(x, y, main - 0.062, a, b, h, upper);
  faces(rectangle(x, y, a, b), (f) => {
    f.panel(0, f.width, main - 0.14, h, 0.007, brick);
    cap(f, h, 0.153);
  });
}
function upperRange() {
  // The shadow cast onto the middle well is deepest on its right.
  // Its walls continue through the roof of the lower court.
  const a = 4.442, b = 15.066, c = 25.791, d = 47.25;
  const y = 29.565, n = 41.234;
  for (const [l, r, h] of [[a, b, west], [b, c, middle], [c, d, east]]) {
    B(l, y, h - 0.375, r, n, h, h === middle ? well : upper);
    faces(rectangle(l, y, r, n), (f, j) => {
      if (h === middle && j % 2 === 0) return;
      const inner = j === 2 && l === a || j === 0 && r === d;
      const start = inner ? middle - 0.03 : j === 3 ? low - 0.074 : main - 0.073;
      f.panel(0, f.width, start, h, 0, brick);
      cap(f, h);
      if (inner) {
        for (let k = 0; k < 3; k++) {
          const u = 1.237 + k * 2.649;
          f.ledge(u, u + 1.928, middle + 0.343, middle + 2.366, -0.057, 0.106, dark);
          for (let i = 0; i < 13; i++)
            f.ledge(u + 0.038, u + 1.881, middle + 0.391 + 0.146 * i, middle + 0.449 + 0.146 * i, 0.097, 0.182, zinc);
        }
      }
      if (inner || h === middle) return;
      f.ledge(0, f.width, h - 0.49, h - 0.35, -0.032, 0.087, spandrel);
      const windows = Math.round(f.width / 3.702);
      for (let k = 0; k < windows; k++) {
        const u = k * f.width / windows;
        f.ledge(u, u + 0.248, main - 0.014, h - 0.039, -0.073, 0.114, brick);
        if (j !== 1 && j !== 3) continue;
        const x = u + 0.447, width = f.width / windows - 0.695;
        f.ledge(x, x + width, h - 3.712, h - 1.675, -0.104, 0.047, louvre);
        for (let i = 0; i < 10; i++)
          f.ledge(x, x + width, h - 3.645 + 0.194 * i, h - 3.543 + 0.194 * i, 0.035, 0.114, frame);
      }
    });
  }
  for (const [x, y, h, d] of [[5.39,33.997,west,2.175], [8.708,33.499,west,2.721],
    [38.583,34.003,east,2.139], [42.141,33.224,east,2.945], [44.928,33.931,east,2.162]])
    skylight(x,y,h,0.831,d);
  // Little three-sided raised flue enclosure on the western roof.
  for (const q of [[10.89,31.003,11.441,36.597],[11.438,31.003,15.061,31.528],[11.438,35.856,15.061,36.597]]) {
    const [x,y,u,t]=q;
    B(x,y,west-0.08,u,t,west+0.871,zinc);
    B(x-0.031,y-0.026,west+0.859,u+0.026,t+0.034,west+0.927,flashing);
  }
  ventilator(11.914,35.083,west,1.646,0.618,1.111);
  ventilator(39.621,39.579,east,1.345,1.219,0.597);
  B(37.872,37.518,east-0.041,38.703,40.938,east+0.648,zinc);
  B(38.668,37.519,east+0.112,39.319,38.473,east+0.647,zinc);
  for (const y of [37.667,38.914,40.627]) B(37.823,y,east,38.762,y+0.052,east+0.694,flashing);
  B(b+0.257,y+0.349,middle,c-1.179,n-0.331,middle+0.198,spandrel);
  for (let i=0;i<6;i++) B(b+0.331,y+0.626+i*1.984,middle+0.195,c-1.198,y+0.644+i*1.984,middle+0.204,zinc);
}
function court() {
  const x=11.631,a=40.543,y=11.641,b=29.616;
  B(x-0.132,y-0.135,low-0.32,a+0.127,b+0.009,low,well);
  // Two offsets in the southern roofline in front of the first light.
  for (const [u,w,t] of [[0,x,45.181],[a,52.122,45.181],[x,18.622,y],[18.622,22.459,12.664],
    [22.459,29.692,13.396],[29.692,37.253,14.155],[37.253,a,y]]) {
    B(u,0,main-0.376,w,t,main,membrane);
    if (u===0 || w===52.122) continue;
    const f=segment([u,t],[w,t]);
    f.panel(0,f.width,low-0.046,main,0,brick);
    cap(f,main,0.176);
    if(t>y){
      for(const k of [u,w]){
        const line=segment([k,y],[k,t]);
        line.ledge(0,line.width,low-0.038,main+0.162,-0.087,0.085,brick);
        line.ledge(-0.02,line.width,main+0.152,main+0.241,-0.135,0.136,zinc);
      }
    }
  }
  B(x,b-0.077,main-0.399,a,45.18,main,membrane);
  for (const f of [segment([x,b],[x,y]),segment([a,y],[a,b])]) {
    cap(f,main,0.176);
    for(let j=0;j<3;j++){
      const l=f.width*j/3,r=f.width*(j+1)/3;
      f.panel(l,r,low-0.07,low+0.913,0,brick);
      f.panel(l,r,low+2.728,main,0,brick);
      f.ledge(l,l+0.325,low-0.038,main,-0.215,0.087,spandrel);
      reveal(f,l+0.324,r,low+0.902,low+2.742,{frame,glass:light,plane:-0.154,depth:1.427,divisions:5});
    }
  }
  for(const x of [22.343,29.73,37.119]){
    for(const y of [15.721,22.247])skylight(x-0.568,y,low,1.106,4.641,true);
    for(const y of [15.273,21.624])B(x-1.756,y,low-0.019,x+1.856,y+0.089,low+0.026,dark);
  }
  ventilator(18.729,15.768,low,0.647,0.793,0.722);
  pole(19.344,17.778,low-0.033,low+0.629,0.225,zinc,8);
  pole(19.344,17.778,low+0.614,low+0.714,0.312,dark,9);
  for(const x of [18.797,20.339])rod(v(x,15.772,low+0.356),v(x,20.284,low+0.356),0.114,flashing,6);
}
export function schoolRoofs() {
  place(v(1187.81,23.39,0),v(0.999946,0.01036),()=>{
    court();
    upperRange();
    stairTower(29.682,37.256,2.097,14.157,16.521);
    ventilator(31.814,10.327,16.521,3.193,0.813,0.476);
    ventilator(31.803,12.628,16.521,3.192,0.707,0.455);
    B(32.572,11.136,16.516,34.118,12.628,17.051,zinc);
    ventilator(28.811,7.267,main,0.926,1.081,1.576);
    ventilator(45.026,9.663,main,0.791,1.375,0.472);
    stairTower(42.264,51.836,0.348,7.393,15.796);
    for(const x of [43.114,46.218,49.314])
      for(const y of [0.859,4.063])skylight(x,y,15.796,0.991,2.166);
    for(const [x,y] of [[20.824,1.38],[21.776,2.713],[21.636,4.323],[31.113,24.658]]){
      const z=y>19?low:main;
      pole(x,y,z-0.023,z+0.424,0.176,louvre,8);
      pole(x,y,z+0.413,z+0.594,0.239,zinc,8);
    }
  });
}
