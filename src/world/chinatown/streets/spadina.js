import {herbRear,herbStair,herbBicycle} from '../downtown/herbs.js';
import { glazing, Room, upperPane } from '../buildings/interiors.js';
import { B, front as _front, iron, face, rod, steel, tile, pole, xf, black, silver, cream } from '../core/geometry.js';
import { M, group, block } from '../../../engine/geometry/context.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { Y, Z, X as _X } from '../../../simulation/chinatown/coordinates.js';
import { bankJambs, collegeCorner } from '../buildings/college-corner.js';
import { blade } from '../buildings/blade.js';

// Southwest view from Rexall, reconstructed from #164 01:11–01:26 and 02:18–02:28.
// On the south sidewalk the visible front runs from high X to low X.
export function spadinaSouth() {
  let slate = 0x23344a,
    porcelain = 0xc0b7aa,
    ink = 0x252429;
  let bank = glazing();
  let windowsAt = (a, b, y, z, h, n, pane, rim) => {
    if (pane.g > -5) {
      B(a, y - 0.28, z, b, y - 0.13, z + h, new M(rim));
    }
    for (let j = 0; j < n; j++) {
      let step = (b - a) / n,
        x = a + step * j;
      _front(x + step / 2, y - 0.06, z + 0.05, step - 0.046, h - 0.1, duplicate(pane), -1);
      B(x, y - 0.15, z, x + 0.047, y, z + h, new M(rim));
    }
    B(a, y - 0.18, z, b, y, z + 0.053, new M(rim));
    B(a, y - 0.18, z + h - 0.06, b, y, z + h, new M(rim));
  };
  group('S / 501 National Bank - corner entrance');
  new Room(15.45, 28, -15.63, -1, 0.15).furnish('national');
  collegeCorner();
  B(18.1, -22.06, 3.28, 28, -16.4, 7.22, new M(0x982432));

  B(18.19, -19, 6.08, 27.91, -16.02, 6.37, new M(0xa72534));
  B(26.8, -19.2, 0.15, 28, -15.5, 6.64, new M(0xad2d38));
  B(27.22, -19.4, 6.6, 27.97, -16.04, 9.67, new M(0xbd2334));
  windowsAt(18.12, 26.8, -15.65, 0.17, 3.24, 8, duplicate(bank), ink);
  windowsAt(18.44, 26.58, -15.58, 4.5, 1.57, 7, new M(0x43454b, 0.87), iron);
  for (let j = 0; j < 5; j++) {
    face(new V(15.439, -18.309 - j * 1.29, 0.25), Y.scale(-1.242), Z.scale(3.08), new M(0x668488, -6.24));
  }
  let p = new V(18.12, -15.677, 0.158),
    u = new V(-1, -1, 0).unit(),
    normal = new V(-1, 1, 0).unit();
  let span = 3.77;
  bankJambs(p, u);
  for (let k of [0, 1.88, 3.73]) {
    rod(p.add(u.scale(k)), p.add(u.scale(k)).add(Z.scale(3.25)), 0.041, new M(ink));
  }
  face(p.clone(), u.scale(span), Z.scale(3.28), duplicate(bank));
  for (let k of [1.72, 2.04]) {
    rod(
      p.add(u.scale(k)).add(normal.scale(0.071)).add(Z.scale(0.8)),
      p.add(u.scale(k)).add(normal.scale(0.071)).add(Z.scale(1.28)),
      0.023,
      new M(steel),
    );
  }
  face(
    p.add(Z.scale(2.052)).add(u.scale(0.654)).add(normal.scale(0.053)),
    u.scale(2.45),
    Z.scale(1.16),
    tile('nbDoor'),
  );
  rod(p.add(Z.scale(2.04)), p.add(u.scale(span)).add(Z.scale(2.04)), 0.038, new M(ink));
  for (let h of [0.25, 0.997, 2.05]) {
    B(18.108, -15.69, h, 26.796, -15.643, h + 0.039, new M(ink));
  }
  for (let i = 0; i < 5; i++) {
    B(15.401, -19.59 - 1.29 * i, 0.17, 15.461, -19.542 - 1.29 * i, 3.383, new M(iron));
    B(15.392, -19.58 - 1.29 * i, 0.174, 15.445, -18.284 - 1.29 * i, 0.256, new M(iron));
  }
  B(15.22, -24.41, 3.39, 27.95, -15.25, 4.46, new M(slate));
  B(15.28, -24.41, 3.349, 27.88, -15.32, 3.39, new M(porcelain));
  for (let x of [16.31, 17.29, 18.31]) {
    pole(x, -15.877, 3.339, 3.35, 0.079, new M(0xffefcf, 1.24));
  }
  _front(19.25, -15.24, 3.42, 4.16, 1.01, tile('matNationHan'), -1);
  _front(24.156, -15.24, 3.42, 3.69, 1.01, tile('national'), -1);
  xf(15.21, -17.342, 3.42, 3.69, 1.01, 'national', -1);
  xf(15.21, -21.94, 3.42, 4.16, 1.01, 'matNationHan', -1);
  blade(26.983, -15.51, 2.917, 0.752, 1.46, 'nbFlag', slate, -1, 0.456);
  block(15.45, -32, 28, -18.25);
  block(18.08, -18.28, 28, -15.59);
  for (let i = 0; i < 12; i++) {
    block(15.45 + i * 0.222, -18.44, 15.69 + i * 0.222, -18.1 + i * 0.222);
  }
  group('S / west arcade and raised landing');
  herbRear();
  new Room(28.166, 44.482, -17.49, -1, 1.55).furnish('trade');
  // Behind the continuous upper ribbon, keep an unassigned, shaded
  // room. Its depth and blinds are inferred, not a tenancy attribution.
  B(28, -21, 4.861, 44.487, -18.782, 8.73, new M(0x716b65));
  B(28,-18.798,4.852,44.485,-16.613,5.037,new M(steel));
  B(28,-18.801,7.183,44.485,-16.625,8.731,new M(0x81796d));
  for(let j=0;j<5;j++){
    const x=28+j*4.16375;
    B(Math.max(28,x-.111),-18.819,5.012,Math.min(44.487,x+.116),-16.614,7.218,new M(j===0||j===4?ink:0x776f68));
  }
  B(28, -19, 8.731, 44.489, -16.81, 8.85, new M(iron));
  for (let i = 0; i < 4; i++) {
    let a = 28 + i * 4.16375;
    windowsAt(a + 0.11, a + 4.059, -16.61, 5.02, 2.17, 4, glazing(upperPane), ink);
    const stops=[[5.52,5.52,6.66,6.66],[6.853,6.853,6.256,5.927],[5.147,5.147,5.147,5.147],[6.032,6.122,6.765,6.765]][i];
    for(const [j,z] of stops.entries()){
      const x=a+.604+.98725*j;
      _front(x,-17.172,z,.955,7.189-z,new M(i===2?0x575453:0x90877c),-1);
      _front(x,-17.158,z-.008,.96,.041,new M(steel),-1);
    }
    if(i===1||i===3){
      _front(a+2.024,-18.286,7.082,1.283,.109,new M(0xffe7bf,1.44),-1);
      _front(a+2.124,-18.029,5.025,2.957,.696,new M(i===1?0x624c38:0x354347),-1);
      face(new V(a+.645,-18.521,5.718),_X.scale(2.958),Y.scale(.493),new M(0x988670));
    }
    B(a + 0.08, -17.02, 7.27, a + 4.086, -16.592, 8.59, new M(0x9a928b));
  }
  B(28, -20.955, 3.74, 44.481, -15.65, 4.851, new M(ink));
  for (let z of [3.737, 4.823]) {
    B(28, -15.74, z, 44.48, -15.586, z + 0.06, new M(steel));
  }
  for (let x of [28, 30.876, 33.228, 35.815]) {
    B(x, -21, 0.15, x + 0.16, -16.242, 3.79, new M(ink));
    B(x-.016, -17.99, 0.14, x + 0.176, -16.212, 1.56, tile('matFieldstone', 1.31));
  }
  for (let [l, r] of [
    [28.16, 30.876],
    [31.036, 33.228],
    [33.388, 35.815],
  ]) {
    // The low lights beneath the raised frontage are not entrances.
    // Follow their existing jambs to a continuous wall behind the glass.
    // The depth and simple furnishings are inferred. Keep the steps,
    // basement signs and public landing outside this range untouched.
    const field=tile('matFieldstone',1.17,0xb6a899),dark=new M(0x313136);
    const a=l+.17,b=r-.16,x=(a+b)*.5;
    B(l,-21,.12,r,-18.118,1.53,duplicate(field));
    B(l,-18.118,.12,a,-16.55,1.53,duplicate(field));
    B(b,-18.118,.12,r,-16.55,1.53,duplicate(field));
    B(a,-18.118,.12,b,-16.55,.376,dark);
    B(a,-18.118,1.37,b,-16.55,1.53,duplicate(field));
    B(a,-18.115,.376,b,-18.079,1.37,new M(l>33?0x714d37:l<30?0x474e51:0x60746b));
    if(l<30){
      // Stepped display of ceramic jars in the western light.
      for(const [lo,hi,y,z]of [[a+.156,x-.047,-17.11,.683],[x+.055,b-.148,-17.526,.852]]){
        B(lo,-18.053,.378,hi,y,z-.054,new M(0x593b32));
        B(lo-.033,-18.017,z-.055,hi+.037,y+.059,z,new M(0xb58856));
        for(const [i,u]of [lo+.32,hi-.319].entries()){
          const d=y-.226,h=i?.219:.291,c=new M(i?0xd3b272:0x954f3b);
          pole(u,d,z,z+h,.142,c,9);
          pole(u,d,z+h,z+h+.039,.156,dark,10);
          pole(u,d,z+h+.037,z+h+.068,.053,c,8);
          B(u-.082,d+.123,z+.068,u+.079,d+.139,z+.168,new M(0xe7d4af));
        }
      }
      B(x+.104,-16.952,1.308,b-.083,-16.804,1.37,new M(0xf9dba9,1.427));
    }else if(l<33){
      for(const [u,v,h] of [[a+.03,x-.013,.162],[x+.021,b-.04,.396]]){
        B(u,-16.882,1.364-h,v,-16.834,1.369,new M(0xb1a690));
        B(u,-16.868,1.343-h,v,-16.811,1.38-h,dark);
      }
      B(a+.087,-18.081,.377,b-.092,-17.499,.621,new M(0x907154));
      B(a+.122,-17.44,.378,b-.107,-17.189,.447,new M(0x393738));
      for(let j=0;j<6;j++){
        const u=a+.107+j*.233;
        B(u,-17.911,.623,u+.177,-17.577,j%2?.777:.834,new M(j%2?0xcfc3a6:0x5b774d));
        B(u+.034,-17.578,.683,u+.142,-17.566,.733,dark);
      }
      for(const d of [a+.263,x-.131])rod(new V(d,-17.379,.435),new V(d,-17.484,.861),.014,new M(steel),6);
    }else{
      B(a+.071,-18.092,.382,x-.218,-17.667,1.187,new M(0x302927));
      for(const z of [.489,.839]){
        B(a+.132,-17.671,z,x-.273,-17.387,z+.057,new M(0xc6ac84));
        for(const p of [a+.262,a+.509,x-.286])
          B(p-.114,-17.68,z+.055,p+.117,-17.496,z+(z>.79?.199:.266),new M(p>x-.76?0x996c42:0x6e875d));
      }
      B(x+.056,-18.022,.378,b-.082,-17.467,.671,new M(0x664430));
      B(x+.038,-18.069,.656,b-.064,-17.392,.718,new M(0xba956a));
    }
    windowsAt(l, r, -17.39, 1.54, 2.22, 3, glazing(), ink);
    B(a-.063,-16.578,.358,a+.017,-16.324,1.397,dark);
    B(b-.018,-16.579,.358,b+.061,-16.324,1.397,dark);
    B(a,-16.579,.333,b,-16.342,.388,dark);
    B(a,-16.579,1.354,b,-16.342,1.409,dark);
    windowsAt(a,b,-16.31,.36,1.025,3,glazing(),ink);
    B(l + 0.17, -16.83, 1.38, r - 0.16, -16.16, 1.68, new M(ink));
    for (let z of [1.39, 1.67]) {
      B(l + 0.16, -16.21, z, r - 0.15, -16.13, z + 0.032, new M(steel));
    }
    B(l + 0.057, -15.65, 4.01, r - 0.052, -15.617, 4.612, new M(0x36373b));
  }
  for(const x of [30.95,33.298,35.871,40.287]){
    B(x-.048,-15.609,3.802,x+.046,-15.588,4.792,new M(steel));
  }
  for(const [l,r,wood] of [[28.244,30.78,true],[31.133,33.147,false],[33.48,35.707,true]]){
    const x=(l+r)*.5;
    B(l,-19.772,1.532,r,-17.409,1.56,new M(0x65584c));
    B(l,-19.574,1.556,r,-19.448,3.741,new M(wood?0x6a4c34:0x344c48));
    B(l+.183,-19.211,3.434,r-.194,-18.952,3.739,new M(0xffe7b8,1.3));
    if(l<30){
      // The raised shop has one public stair, east of the lower lights.
      // The drawers and scales here describe its interior only.
      const oak=new M(0x7e432a),label=new M(0xdcb889);
      for(const p of [l+.152,l+1.335]){
        B(p,-19.434,1.579,p+.971,-18.714,3.256,oak);
        for(let j=0;j<4;j++)for(let k=0;k<(j===0?2:3);k++){
          const span=j===0?.447:.298,u=p+.044+k*span,z=1.641+j*.387;
          B(u,-18.741,z,u+span-.019,-18.642,z+.337,new M(j%2?0xa36a44:0x945532));
          B(u+.084,-18.65,z+.184,u+span-.089,-18.625,z+.276,label);
          B(u+span*.5-.058,-18.629,z+.083,u+span*.5+.048,-18.592,z+.122,new M(0xb59052,.41));
        }
      }
      B(x-.66,-18.009,1.562,x+.933,-17.648,2.149,oak);
      B(x-.696,-18.026,2.146,x+.966,-17.621,2.212,label);
      pole(x+.359,-17.818,2.211,2.79,.041,new M(steel),7);
      rod(new V(x+.022,-17.809,2.761),new V(x+.709,-17.809,2.761),.024,new M(steel),6);
      for(const p of [x+.057,x+.67]){
        pole(p,-17.808,2.439,2.743,.014,new M(steel),5);
        pole(p,-17.808,2.405,2.444,.127,new M(0xb59052,.41),8);
      }
    }else if(wood){
      for(const z of [1.981,2.449,2.907]){
        B(l+.159,-19.489,z,r-.164,-19.036,z+.049,new M(0x926842));
        for(const u of [l+.371,l+.777,x+.23,r-.412]){
          pole(u,-19.257,z+.05,z+(u<x?.26:.331),.13,new M(z>2.8?0xe6d8aa:0x804029),7);
        }
      }
    }else{
      B(l+.179,-18.77,1.556,r-.22,-17.991,2.376,new M(0xad8155));
      B(l+.124,-18.795,2.342,r-.194,-17.962,2.423,new M(0xefe1ce));
      B(x-.286,-18.599,2.422,x+.232,-18.422,2.804,new M(0x303738));
    }
  }
  block(28, -31.9, 35.975, -16.16);
  block(35.975, -31.9, 40.325, -16.18);
  block(40.325, -31.9, 44.495, -19.31);
  block(44.495, -31.9, 44.655, -16.21);
  group('S / 493 South China Herbs and lower royaltea');
  // Leave a true pocket in the middle lower light of the arcade.
  const teaWall=new M(0x252024);
  B(35.975,-21,0,37.459,-16.42,1.61,teaWall);
  B(38.812,-21,0,40.298,-16.42,1.61,teaWall);
  B(37.459,-21,0,38.812,-17.651,1.61,teaWall);
  B(37.459,-17.651,0,38.812,-16.42,.191,teaWall);
  B(37.459,-17.651,1.233,38.812,-16.42,1.61,teaWall);
  windowsAt(35.985, 40.265, -16.176, 0.156, 1.139, 3, glazing(), black);
  B(35.975, -16.81, 1.258, 40.303, -15.884, 1.91, new M(steel));
  _front(38.126, -15.876, 1.306, 3.68, 0.57, tile('royal'), -1);
  windowsAt(35.975, 40.275, -17.12, 1.676, 2.06, 4, glazing(), ink);
  B(40.275, -21, 0, 44.52, -18.46, 1.71, tile('grit', 1.34));
  windowsAt(40.295, 44.505, -19.31, 1.708, 2.054, 4, glazing(), ink);
  for (let j = 0; j < 10; j++) {
    let edge = -15.68 - 0.28 * j,
      z = 0.304 + 0.156 * j;
    B(40.325, -18.5, 0.145, 44.495, edge, z, new M(0x756c64, 0.0214));
    B(40.335, edge - 0.049, z, 44.483, edge + 0.009, z + 0.014, new M(steel));
  }
  for (let x of [40.315, 44.475]) {
    for (let j = 0; j < 6; j++) {
      pole(x, -15.74 - j * 0.55, 0.31 + 0.305 * j, 1.19 + 0.305 * j, 0.031, new M(steel));
    }
    rod(new V(x, -15.74, 1.19), new V(x, -18.49, 2.715), 0.042, new M(silver));
    for (let s of [-1, 1]) {
      face(
        new V(x + 0.036 * s, s > 0 ? -18.49 : -15.74, s > 0 ? 1.92 : 0.395),
        new V(0, 2.75 * s, -1.525 * s),
        Z.scale(0.63),
        new M(0x184338),
      );
    }
  }
  for (let x of [40.371, 44.442]) {
    for (let z of [0.15, 0.256]) {
      B(x - 0.068, -18.52, z, x + 0.069, -15.695, z + 0.083, new M(iron));
    }
  }
  for (let x of [28.285, 30.95, 33.298, 35.817, 38.496, 40.23]) {
    B(x - 0.049, -17.49, 1.55, x + 0.049, -16.21, 3.721, new M(ink));
    B(x - 0.121, -16.24, 1.54, x + 0.121, -16.134, 3.763, new M(0x463c36));
  }
  for (let x = 28.41; x < 35.725; x += 0.852) {
    pole(x, -16.17, 1.56, 2.307, 0.019, new M(ink));
  }
  for (let z of [1.793, 2.064, 2.302]) {
    rod(new V(28.16, -16.17, z), new V(35.815, -16.17, z), 0.023, new M(iron));
  }
  herbStair();
  B(39.245, -15.648, 4.025, 44.54, -15.567, 4.666, new M(steel));
  _front(41.888, -15.558, 4.095, 4.34, 0.49, tile('southChina'), -1);
  for (let j=0;j<2;j++){
    const x=44.183-.46*j;
    _front(x,-19.462,2.386,.393,.718,tile(j?'matHerbsB':'matHerbsA'),-1);
  }
  herbBicycle();
}
