// Lamp positions follow the local models. Keep small emitters just below
// the lens. A single light represents a close run of shop soffit spots.
import { group, scene, M, block } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { Z } from '../../../../simulation/chinatown/coordinates.js';
import { section } from '../../buildings/china-blocks.js';
import { B, pole, rod } from '../../core/geometry.js';
import { Emitter } from '../../core/city.js';

export function lamp(x,y,z,radius,power,colour,type=2) {
  scene.currentCity.lights.push(new Emitter(new V(x,y,z),radius,power,colour,type));
}

// Use the same transform for local emitters as for the section mesh.
// Nested sections first place their lights in the parent frame.
export function litSection(a,b,draw) {
  const lights=scene.currentCity.lights;
  const first=lights.length;
  section(a,b,draw);
  if(lights.length===first)return;
  const u=b.sub(a).unit(),v=Z.cross(u);
  for(let i=first;i<lights.length;i++) {
    const p=lights[i].bulb;
    lights[i].bulb=a.add(u.scale(p.x)).add(v.scale(p.y)).add(Z.scale(p.z));
  }
}

// context.js sets the actual mast, arm and canopy positions. The northern
// Huron fixtures already have lenses in dundas-finish.js.
function optics() {
  group('Huron and Spadina / double-arm luminaires and trim');
  const clamp=new M(0x716f6b,.48), iron=new M(0x4b4d4c,.341);
  const glass=new M(0xffe9bd,1.697);
  for(const [x,dir] of [[-21,1],[11.8,-1],[146,1],[160.5,-1]]) {
    for(const y of [-73,-51,-29,18,40,62]) {
      if(x!==160.5 || y>0)block(x-.156,y-.156,x+.156,y+.156);
      if(x>100&&y>0)continue;
      pole(x,y,.135,.24,.242,iron,12);
      for(const h of [.65,1.425,2.95,7.449])
        pole(x,y,h,h+.032,h<.68?.219:.118,clamp,10);
      B(x-.063,y-.169,.815,x+.063,y-.073,1.27,iron);
      B(x-.051,y-.173,.835,x+.051,y-.169,1.249,clamp);
      for(const side of [-1,1]){
        const a=x+side*1.69;
        rod(new V(x,y,7.897),new V(x+side*1.389,y,7.895),.017,clamp,6);
        pole(a,y,7.824,7.914,.178,iron,10);
        rod(new V(a,y,7.737),new V(a,y,7.831),.087,glass,12,.153);
      }
      // One shadow cone per column pair of bulbs. Centre on the inner
      // bulb facing the roadway, retaining the outside lens's own glow.
      lamp(x+dir*1.69,y,7.69,16.92,55.15,0xffdfb5,1);
    }
  }
}

export function streetLighting() {
  optics();
  // Mirrored arms in buildings/light.js. The 35 cm drop is measured
  // from the top of the arm. Allow clearance beneath the glass shade.
  const lip=6.12+1.2*Math.sin(1.91)-.35;
  for(const x of [26.7,44.6,68.8,86.4,118.6,140.5,170,198]) {
    for(const y of [1.54-2.41,-12.54+2.41])lamp(x,y,lip-.051,16,54,0xffdcab,1);
  }
  // Inward facing arms of the paired standards in dundas-finish.js.
  for(const x of [146+1.69,160.5-1.69]){
    for(const y of [18,40,62])lamp(x,y,7.722,15.74,57,0xffe4b4,1);
  }

  // Spadina corner, drugstore vestibule, lit pharmacy shelves and bank.
  for(const x of [-33.768,-25.621]) {
    lamp(x,4.602,2.867,5.77,5.5,0xffd19b);
  }
  lamp(-26.01,-19.307,3.003,5.77,6.87,0xffdeab);
  lamp(-36.672,-18.132,4.08,7.72,11.82,0xffe8c9);
  for(let j=0;j<4;j++)lamp(-24.211,-30.492-j*7.895,4.11,7.42,10.54,0xffedcb);
  lamp(17.18,4.528,2.97,6.11,7.48,0xffe7bf);
  lamp(17.29,-15.877,3.28,6.42,9.7,0xffecd7);
  for(const y of [12.3,18.5,24.7])lamp(15.484,y,2.583,4.24,3.51,0xffefd8);
  // Above the landing to the south. The open west end has no spots.
  for(const x of [40.483,46.894])lamp(x,-16.533,3.635,6.47,11.41,0xffddaf);

  // North run of shops. The telephone kiosk, gift display and hanging
  // signs have different offsets and beam heights from the door lights.
  for(const [x,y,z] of [
    [50.125,4.947,3.125], [55.1,4.947,3.125], [68.72,5.207,3.125],
    [73.652,4.927,3.081], [80.165,4.787,3.059], [87.28,4.797,3.125],
    [92.789,5.147,3.125], [99.238,4.674,2.76], [106.09,3.17,3.175],
    [112.34,3.17,3.175], [119.355,4.917,3.125], [124.77,4.23,3.087],
    [131.151,4.016,3.076], [138.4,4.637,3.125],
  ]) lamp(x,y,z-.084,5.22,6.9,0xffdeae);
  for(const x of [117.021,121.625])lamp(x,3.489,1.948,3.29,1.74,0xff7b49);
  // South row of recessed soffit lamps from the bookshop to Huron.
  for(const [x,y] of [
    [90.89,-16.201], [97.89,-14.951], [105.811,-14.751],
    [118.39,-14.581], [124.911,-14.581], [131.02,-14.581],
    [137.82,-14.781], [144.15,-14.811],
  ])lamp(x,y,4.116,7.8,12.85,0xffd59e);

  // 450 / 444 Dundas. Recessed door and the raised landing around the
  // corner are separate pools of light, with a cooler luminous sign.
  lamp(173.858,6.014,3.271,6.38,7.2,0xffdb9f);
  lamp(177.727,5.822,3.012,5.58,6.5,0xffdb9f);
  lamp(178.543,5.023,3.618,4.91,3.24,0xffeee4);
  lamp(183.936,5.07,2.488,5.26,4.55,0xffc082);
  for(const x of [166.237,174.366,187.216])lamp(x,-17.82,2.751,5.46,5.85,0xffe5c8);
  for(const x of [190.497,196.99,205.24]) {
    lamp(x,4.767,2.77,5.744,5.42,0xffcb97);
    lamp(x+.019,-16.368,2.77,5.744,5.42,0xffd8a1);
  }
}
