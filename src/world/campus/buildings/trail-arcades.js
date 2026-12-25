import { M, group } from '../../../engine/geometry/context.js';
import { place, label, emitter } from './design.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { Y, Z } from '../../../simulation/campus/coordinates.js';
import { B, pole, rod } from '../core/geometry.js';
import { cutPanel, labBay } from './lab-bays.js';
import { soft } from './trail-stone.js';

// Portals through three masses that the city describes by their roof lines.
// The open edges and walking clearances are checked after building the mesh.
export function arcades() {
  let cement = new M(0xafa89c, 0.0214),
    light = new M(0xcac2b6, 0.0214),
    metal = new M(0x767776, 0.277),
    iron = new M(0x383635, 0.256);
  let masonry = new M(0xab987b, 0.0216),
    copper = new M(0x4d665b, 0.283),
    refl = new M(0x364644, 0.362),
    ruby = new M(0x884637, 0.0215);
  group('Forestry / fluted supports and recessed lights on the covered walk');
  let pavilion = (x, y, a, b, bays, key) => {
    let run = b - a;
    place(new V(x, y + a, 0), Y.clone(), () => {
      B(0, -2.522, 3.944, run, 2.913, 4.217, duplicate(cement));
      B(0, 2.638, 3.746, run, 2.95, 4.137, duplicate(light));
      const cuts=[];
      for (let v of [-0.611, 1.829]) {
        B(0.033, v, 3.893, run - 0.041, v + 0.069, 3.958, metal);
      }
      for (let j = 0; j < bays; j++) {
        let r = run / bays,
          l = j * r;
        B(l + 0.072, 2.158, 0.071, l + 0.48, 2.678, 3.905, duplicate(cement));
        B(l + 0.023, 2.125, 0.016, l + 0.533, 2.713, 0.551, duplicate(soft));
        B(l - 0.016, 2.052, 3.522, l + 0.57, 2.741, 4.038, duplicate(light));
        for (let h = 0; h < 5; h++) {
          B(l + 0.118 + h * 0.074, 2.137, 0.561, l + 0.147 + h * 0.074, 2.168, 3.517, duplicate(soft));
        }
        B(l + 0.115, -2.316, 3.712, l + 0.349, 2.714, 4.035, duplicate(cement));
        const entry=(j+key)%4===0;
        const left=l+.659,right=l+r-.324;
        const displayStart=entry?l+2.801:left;
        const seed=j*127+key*73;
        if(entry){
          const door=[left,l+2.764,.168,3.237];
          cuts.push(door);
          labBay(door[0],door[1],-2.069,door[2],door[3],1.63,seed,'entry',true);
          for(let k=0;k<=2;k++) {
            const x=left+k*1.048;
            B(x-.035,-2.143,.169,x+.038,-1.993,3.26,iron);
            if(k===2)break;
            const t=k?x+.151:x+.902;
            B(t-.031,-2.021,.889,t+.029,-1.91,1.531,metal);
            B(x,-2.114,.179,x+.992,-2.015,.356,metal);
          }
          B(left,-2.153,2.477,l+2.767,-1.994,2.565,iron);
        }
        const opening=[displayStart,right,.781,3.237];
        cuts.push(opening);
        labBay(displayStart,right,-2.075,.781,3.237,1.254,seed+1,j%3===1?'display':j%3===2?'shelf':'desk',true);
        for(let k=1;k<(entry?2:4);k++) {
          const x=displayStart+(right-displayStart)*k/(entry?2:4);
          B(x-.024,-2.17,.742,x+.031,-2.013,3.251,metal);
        }
        B(displayStart-.023,-2.182,.717,right+.052,-2.026,.799,copper);
        B(displayStart-.023,-2.139,2.601,right+.052,-2.029,2.657,metal);
        for(const t of [left,right]) B(t-.051,-2.253,.164,t+.051,-2.001,3.263,copper);
        B(left-.053,-2.203,3.228,right+.049,-2.033,3.31,copper);
        if(entry || j%4===1)emitter(new V(l+r*.5,-.045,3.612),5.018,6.29,0xffe1bb,2);
        B(l + r * 0.36, -0.13, 3.812, l + r * 0.69, 0.219, 3.97, metal);
        B(l + r * 0.393, -0.096, 3.789, l + r * 0.667, 0.185, 3.819, new M(0xffe8bf, 1.643));
      }
      cutPanel(0,run,-2.876,.061,4.128,masonry,cuts,.699);
      cutPanel(0,run,-2.413,.151,.542,soft,cuts,.259);
    });
  };
  pavilion(290, 0, -89.489, -35.129, 10, 2);
  pavilion(293.072, 0, -168.947, -108.492, 11, 1);
  B(284.454, -35.291, 4.011, 291.309, -22.614, 4.445, duplicate(light));
  B(283.677, -35.473, -0.033, 284.615, -22.84, 4.153, duplicate(masonry));
  for (let k of [-1, 1]) {
    B(285.14, -29.721 + k * 3.915, 0.122, 285.646, -29.211 + k * 3.915, 4.12, duplicate(cement));
  }
  for (let k = 0; k < 4; k++) {
    pole(287.678, -24.71 - k * 2.624, 3.955, 4.052, 0.227, metal, 9);
    pole(287.678, -24.71 - k * 2.624, 3.932, 3.961, 0.171, new M(0xffe8bd, 1.553), 9);
  }
  group('Lash Miller to St George / north link with glazed display cabinets');
  B(407.343, -49.262, 3.787, 443.416, -42.486, 4.14, duplicate(cement));
  const northCases=[];
  const brick=new M(0x71574a,.0215);
  B(407.351,-42.231,.161,443.372,-35.432,4.263,brick);
  for(const x of [407.355,443.298]) B(x,-43.492,.163,x+.086,-42.218,4.213,brick);
  for (let i = 0; i < 9; i++) {
    let x = 407.671 + i * 3.947;
    B(x, -43.628, 0.171, x + 0.377, -43.271, 3.974, duplicate(cement));
    B(x, -49.227, 3.538, x + 0.388, -43.323, 3.971, duplicate(light));
    B(x - 0.074, -43.721, 0.159, x + 0.45, -43.266, 0.581, duplicate(soft));
    const item=[x+.791,x+3.466,.814,2.951];
    northCases.push(item);
    cutPanel(x+.716,x+3.554,-43.682,.72,3.034,metal,[item],.351);
    labBay(item[0],item[1],-43.719,item[2],item[3],1.117,i*51+29,i%3===1?'shelf':'display');
    if(i%3===1) emitter(new V(x+2.021,-45.997,3.535),5.193,7.927,0xffebbe,2);
    for (let j = 1; j < 3; j++) {
      B(x + 0.798 + j * 0.893, -43.776, 0.764, x + 0.857 + j * 0.893, -43.637, 2.995, duplicate(iron));
    }
    B(x + 1.079, -46.139, 3.702, x + 3.1, -45.804, 3.967, metal);
    B(x + 1.108, -46.1, 3.685, x + 3.05, -45.865, 3.706, new M(0xffe3be, 1.741));
    if (i > 5) {
      continue;
    }
    const other=[x+.356,x+3.591,.996,3.11];
    cutPanel(x,x+3.947,-49.237,.068,3.931,masonry,[other],.125);
    cutPanel(x+.305,x+3.666,-49.115,.931,3.181,iron,[other],.054);
    labBay(other[0],other[1],-49.042,other[2],other[3],.996,i*257+398,i%2?'desk':'display',true);
    B(x + 1.923, -49.13, 0.977, x + 1.994, -48.962, 3.164, metal);
  }
  cutPanel(407.351,443.372,-43.486,.161,4.263,brick,northCases,.278);
  for (let x of [407.569, 443.347]) {
    let s = x > 420 ? 1 : -1;
    B(x - 0.196, -49.363, 3.395, x + 0.196, -43.21, 4.147, new M(0x334746, 0.317));
    label('LASH MILLER', new V(x + s * 0.221, -46.26, 3.732), Y.scale(s), 3.494, 0.277, 0.022, new M(0xdee1dc));
  }
  B(357.875, -137.139, 3.516, 374.262, -124.655, 3.881, duplicate(cement));
  for (let y of [-135.661, -126.386]) {
    B(357.968, y, 0.079, 373.866, y + 0.391, 3.699, new M(0x594139, 0.0215));
    for (let k = 0; k < 4; k++) {
      B(358.045 + k * 4.866, y - 0.14, 0.072, 358.614 + k * 4.866, y + 0.497, 3.658, duplicate(cement));
    }
  }
  for (let k = 0; k < 4; k++) {
    B(359.118 + k * 3.686, -131, 3.463, 360.69 + k * 3.686, -130.712, 3.608, new M(0xe9dfc1, 1.368));
  }
  group('Sidney Smith / three steps to basement cafe side landing');
  for (let j = 0; j < 3; j++) {
    let y = 19.212 + 0.352 * j,
      z = -0.662 + 0.142 * (j + 1);
    B(411.709, y, -0.677, 413.704, y + (j == 2 ? 0.893 : 0.352), z, duplicate(cement));
    B(411.694, y - 0.011, z - 0.039, 413.712, y + 0.037, z + 0.009, duplicate(light));
  }
  B(411.71, 15.533, -0.711, 413.706, 19.22, -0.658, duplicate(cement));
  for (let j = 0; j < 5; j++) {
    B(411.72, 15.782 + j * 0.694, -0.658, 413.692, 15.805 + j * 0.694, -0.656, duplicate(soft));
  }
  group('Myhal / paired covered entrances off Ursula Franklin');
  for (let x of [496.24, 513.97]) {
    B(x - 1.973, -189.877, 3.662, x + 1.856, -184.85, 4.855, duplicate(cement));
    B(x - 0.997, -188.001, 3.554, x + 1.208, -187.65, 3.81, new M(0xffebca, 1.648));
    emitter(new V(x,-187.78,3.468),4.55,4.85,0xffe1bd,2);
  }
  group('Daniels / east return stair, stacked landings and paired steel rails');
  let flight = 0;
  for (let y of [-144.43, -147.36, -150.5]) {
    let x = 153.46 - 0.51 * flight;
    for (let j = 0; j < 3; j++) {
      let z = 1.211 - 0.329 * flight - 0.10967 * j,
        a = y - 0.34333 * j;
      B(x - 0.812, a - 0.328, z - 0.178, x + 0.799, a + 0.011, z, duplicate(light));
      B(x - 0.809, a - 0.337, z - 0.018, x + 0.786, a - 0.309, z + 0.008, metal);
    }
    for (let s of [-1, 1]) {
      let a = new V(x + s * 0.729, y + 0.15, 2.117 - 0.329 * flight),
        b = a.sub(Y.scale(1.294)).sub(Z.scale(0.329));
      for (let p of [a.clone(), b.clone()]) {
        rod(p.sub(Z.scale(0.962)), p.clone(), 0.022, duplicate(iron), 7);
      }
      rod(a.clone(), b.clone(), 0.028, metal, 9);
    }
    flight++;
  }
  group('Galbraith Quad / simulated vestibule, display cases and planted seats');
  B(525.413, -255.78, 3.562, 529.781, -235.273, 4.012, duplicate(cement));
  for (let i = 0; i < 5; i++) {
    let y = -255.45 + 4.02 * i;
    B(525.533, y, 3.449, 529.576, y + 0.158, 3.787, metal);
    B(527.295, y + 0.781, 3.477, 527.817, y + 3.196, 3.67, duplicate(iron));
    B(527.382, y + 0.854, 3.446, 527.731, y + 3.121, 3.513, new M(0xffe6ba, 1.52));
    for (let s of [-1, 1]) {
      let x = 527.58 + 1.927 * s;
      B(x - 0.17, y, 0.121, x + 0.17, y + 3.927, 3.608, duplicate(masonry));
      B(x - 0.206, y, 0.098, x + 0.206, y + 3.965, 0.498, duplicate(soft));
      B(x - 0.199, y + 0.412, 0.892, x + 0.199, y + 3.49, 2.77, duplicate(iron));
      B(x - 0.211, y + 0.486, 0.954, x + 0.211, y + 3.417, 2.699, duplicate(refl));
      for (let k = 0; k < 3; k++) {
        B(x - 0.227, y + 1.159 + k * 0.758, 0.971, x + 0.227, y + 1.203 + k * 0.758, 2.694, metal);
      }
      B(x - 0.282, y + 0.397, 0.843, x + 0.282, y + 3.5, 0.948, duplicate(light));
    }
  }
  for (let x of [521.39, 532.172]) {
    for (let y of [-268.373, -261.597]) {
      for (let i = 0; i < 6; i++) {
        B(x, y + 0.092 * i, 0.543, x + 2.067, y + 0.075 + 0.092 * i, 0.605, new M(i % 2 ? 0x805840 : 0x93694a, 0.127));
      }
      for (let i = 0; i < 2; i++) {
        B(x + 0.168 + 1.564 * i, y, 0.061, x + 0.304 + 1.564 * i, y + 0.503, 0.548, duplicate(iron));
      }
    }
  }
}
