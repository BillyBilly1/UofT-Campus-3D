// The 200 Madison Avenue planning report, p.11, identifies the five-storey
// office and mechanical penthouse. Accessibility and use are supported by
// Canadian Hearing Services' Toronto listing. The precise mullions, desk,
// waiting area, directory and landscaped margins are interpretations.
import {
  B,
  panel,
  v,
  rod,
  room,
  glazing,
  iron,
  cream,
  lead,
  stone,
  brass,
  concrete,
  oak,
  bronze,
  white,
  lamp,
  sill,
  band,
  inscription,
  soil,
  ash,
  timber,
} from '../spadina-north/parts.js';
import { border, shrub, species } from '../spadina-north/gardens-detail.js';
const glass = glazing(-7);
function lobby() {
  // One entrance with two operable leaves and fixed sidelights occupying
  // the previous 2.066 m clear zone, followed by the interior vestibule.
  room(0.022, 3.089, 3.239, 4.489, oak, cream);
  B(0.022, -0.098, 0.112, 3.281, 1.069, 0.201, stone);
  for (const y of [0.258, 2.661]) {
    panel(0.057, 3.118, y + 0.039, 0.211, 3.129, glass);
    for (const x of [0.045, 0.284, 1.2, 2.116, 3.118])
      B(x - 0.036, y - 0.081, 0.182, x + 0.036, y + 0.059, 3.174, iron);
    for (const h of [0.202, 0.986, 2.473, 3.061]) B(0.031, y - 0.043, h, 3.166, y + 0.051, h + 0.065, lead);
    for (const x of [1.059, 1.333]) {
      rod(v(x, y - 0.139, 0.846), v(x, y - 0.139, 1.523), 0.026, brass, 6);
      for (const h of [0.921, 1.447]) B(x - 0.028, y - 0.159, h, x + 0.028, y + 0.052, h + 0.031, brass);
    }
    B(0.283, y - 0.057, 0.224, 2.099, y + 0.011, 0.373, lead);
  }
  B(0.091, 3.812, 0.198, 3.168, 4.113, 2.47, white);
  B(0.376, 3.454, 0.218, 2.364, 3.922, 1.031, timber);
  B(0.339, 3.398, 1.015, 2.458, 3.957, 1.12, stone);
  B(1.327, 3.514, 1.116, 1.978, 3.586, 1.583, iron);
  panel(0.262, 1.728, 3.8, 1.513, 2.316, lead);
  for (let j = 0; j < 3; j++) panel(0.41, 1.637, 3.787, 1.62 + j * 0.197, 1.717 + j * 0.197, cream);
  B(2.467, 0.978, 0.222, 2.929, 1.381, 1.632, oak);
  B(2.481, 0.927, 1.228, 2.916, 1.005, 1.599, ash);
  panel(2.517, 2.88, 0.914, 1.271, 1.538, iron);
  B(0.039, -0.051, 3.137, 3.114, 0.147, 3.59, concrete);
  B(-0.044, -1.778, 2.853, 4.087, 0.129, 3.138, lead);
  B(-0.041, -1.811, 2.976, 4.091, -1.756, 3.071, brass);
  B(0.026, -1.668, 2.831, 3.876, -1.591, 2.881, lamp);
  for (const x of [0.148, 1.229, 2.918]) B(x - 0.095, -1.139, 2.794, x + 0.087, -0.947, 2.863, lamp);
  B(2.538, -0.219, 0.184, 3.127, 0.383, 2.887, lead);
  B(2.608, -0.261, 1.363, 3.052, -0.197, 2.199, iron);
  for (let j = 0; j < 6; j++) panel(2.648, 3.008, -0.268, 1.431 + 0.111 * j, 1.452 + 0.111 * j, sill);
  B(2.557, -0.277, 0.846, 2.801, -0.206, 1.117, ash);
  rod(v(2.681, -0.257, 0.975), v(2.681, -0.304, 0.975), 0.073, brass, 10);
  B(2.353, -1.822, 2.726, 3.979, -1.652, 3.343, iron);
  inscription('271', 2.667, -1.837, 2.788, 1.063, 0.431, white);
  B(3.139, -0.451, 0.137, 3.483, 0.069, 3.517, band);
}
function service(x, y) {
  B(x - 1.586, y, 0.218, x + 1.687, y + 0.734, 0.962, timber);
  B(x - 1.659, y - 0.097, 0.941, x + 1.742, y + 0.801, 1.056, sill);
  for (let j = 0; j < 13; j++) panel(x - 1.51 + j * 0.241, x - 1.478 + j * 0.241, y - 0.009, 0.251, 0.937, oak);
  for (const u of [x - 0.993, x + 0.981]) {
    B(u - 0.26, y + 0.396, 1.17, u + 0.26, y + 0.481, 1.499, iron);
    B(u - 0.046, y + 0.41, 1.023, u + 0.046, y + 0.502, 1.252, lead);
  }
}
function ceiling(x, y, t) {
  for (const u of [x - 0.498, x + 0.498]) rod(v(u, y, t - 0.668), v(u, y, t - 0.098), 0.011, iron, 4);
  B(x - 0.795, y - 0.053, t - 0.718, x + 0.795, y + 0.053, t - 0.651, lead);
  B(x - 0.784, y - 0.046, t - 0.743, x + 0.784, y + 0.046, t - 0.706, lamp);
}
function bench(x, y, w) {
  B(x - w * 0.5, y, 0.52, x + w * 0.5, y + 0.564, 0.663, oak);
  B(x - w * 0.5, y + 0.482, 0.601, x + w * 0.5, y + 0.681, 1.125, timber);
  for (const u of [x - w * 0.425, x + w * 0.425])
    B(u - 0.049, y + 0.036, 0.189, u + 0.049, y + 0.561, 0.561, iron);
  for (const u of [x - w * 0.219, x + w * 0.219])
    B(u - w * 0.209, y + 0.014, 0.657, u + w * 0.209, y + 0.48, 0.758, cream);
}
export function officeGround(w, t) {
  lobby();
  const left = 3.129,
    step = (w - left) / 6;
  // Structural rhythm runs the length of the ground floor. The glazing
  // returns behind this frame to three distinct depths and two room types.
  room(left, w, t - 0.157, 4.689, concrete);
  B(left, -0.103, t - 0.357, w, 0.162, t, stone);
  B(left, -0.164, t - 0.539, w, 0.237, t - 0.318, lead);
  B(left, -0.199, t - 0.412, w, -0.098, t - 0.367, sill);
  for (let j = 0; j < 6; j++) {
    const a = left + j * step,
      b = a + step,
      x = (a + b) / 2;
    const bottom = j < 2 ? 0.239 : 0.713,
      y = j < 2 ? 0.944 : j < 5 ? 0.384 : 0.729;
    B(a, -0.197, 0.136, a + 0.221, y + 0.159, t - 0.39, band);
    B(a + 0.039, -0.237, 0.192, a + 0.18, -0.114, t - 0.48, stone);
    if (j === 5) B(b - 0.21, -0.184, 0.112, b + 0.007, y + 0.087, t - 0.393, stone);
    B(a + 0.177, -0.114, 0.144, b, 0.044 + y, bottom, concrete);
    B(a + 0.157, -0.184, bottom - 0.086, b, y + 0.121, bottom + 0.035, sill);
    B(a + 0.199, -0.104, t - 0.604, b, y + 0.083, t - 0.414, iron);
    panel(a + 0.219, b, y + 0.044, bottom, t - 0.548, glass);
    for (const u of [a + 0.251, x - 0.479, x + 0.555, b - 0.071]) {
      B(u - 0.029, y - 0.055, bottom, u + 0.029, y + 0.079, t - 0.543, iron);
      if (j >= 2) B(u - 0.051, y - 0.126, bottom + 0.008, u + 0.051, y - 0.034, t - 0.566, lead);
    }
    B(a + 0.219, y - 0.06, t - 1.316, b, y + 0.128, t - 1.248, lead);
    for (const b0 of [1.029, 1.122]) panel(a + 0.22, b - 0.047, y + 0.009, b0, b0 + 0.024, sill);
    if (j === 5)
      for (let k = 0; k < 12; k++)
        B(a + 0.268 + k * 0.237, y + 0.181, bottom, a + 0.395 + k * 0.237, y + 0.321, t - 0.577, cream);
    consultation(j, a, b, x, y, t);
    if (j === 1 || j === 4) ceiling(x, y + 1.167, t);
    if (j === 0) service(x + 0.073, y + 0.537);
    if (j === 1 || j === 2) bench(x, y + 0.841, step * 0.829);
    if (j === 3 || j === 4) {
      B(x - 1.366, y + 0.571, 0.922, x + 1.295, y + 1.317, 1.001, oak);
      for (const u of [x - 1.253, x + 1.178]) B(u - 0.056, y + 0.678, 0.197, u + 0.056, y + 1.219, 0.946, lead);
      B(x - 0.291, y + 0.977, 1.072, x + 0.291, y + 1.029, 1.46, iron);
      B(x - 0.033, y + 1.008, 0.997, x + 0.033, y + 1.052, 1.159, ash);
      for (let k = 0; k < 8; k++)
        panel(a + 0.246, b - 0.167, y + 0.146, t - 0.75 - 0.069 * k, t - 0.709 - 0.069 * k, cream);
    }
  }
  // Continuous paving and two connected garden beds retain the clear
  // apron in front of the accessible door and the public walk.
  B(2.251, -2.832, 0.119, w - 0.091, -0.011, 0.184, concrete);
  for (let j = 0; j < 14; j++) B(2.53 + 1.478 * j, -2.822, 0.182, 2.548 + 1.478 * j, -0.033, 0.187, band);
  for (const [a, b, depth] of [
    [8.716, 13.033, 1.189],
    [15.815, w - 0.396, 1.677],
  ]) {
    B(a, -depth, 0.138, b, -0.143, 0.446, band);
    B(a - 0.037, -depth - 0.065, 0.42, b + 0.034, -0.127, 0.491, stone);
    B(a + 0.114, -depth + 0.087, 0.485, b - 0.102, -0.274, 0.512, soil);
  }
  border([135.451, 1835.983], [135.451, 1839.729], species.Hydrangea, 0.949, 1.056, 0.893, 0.503);
  for(const [x,y,k,w,h]of [
    [135.321,1826.212,'Yew',1.29,1.197],[135.62,1827.229,'Sedge',.784,.677],
    [135.273,1828.016,'Hosta',.864,.716],[135.517,1829.158,'Hydrangea',1.294,1.083],
    [135.371,1830.167,'Spirea',.846,.916],[135.572,1831.105,'Box',.961,.839],
    [135.309,1832.071,'Yew',1.152,1.018]
  ])shrub(x,y,species[k],w,h,.503,y);
  for (const u of [4.783, 7.324]) {
    for (const y of [-1.672, -0.967]) rod(v(u, y, 0.134), v(u, y, 0.954), 0.035, iron, 7);
    rod(v(u, -1.674, 0.954), v(u, -0.942, 0.954), 0.035, iron, 7);
  }
}

// Independent bays of the hearing-services office. The lobby sightline
// continues through two sets of glazing to the service directory. Keep the
// approaches clear of seating and place higher furniture by the partitions.
function consultation(j, a, b, x, y, t) {
  const left = a + 0.287,
    right = b - 0.17;
  const cabinet = (l, r, d, h, m) => {
    B(l, d, 0.197, r, d + 0.427, h, m);
    for (let i = 0; i < 3; i++) {
      const z = 0.343 + 0.347 * i;
      panel(l + 0.041, r - 0.046, d - 0.011, z, z + 0.309, oak);
      B((l + r) / 2 - 0.115, d - 0.051, z + 0.198, (l + r) / 2 + 0.113, d + 0.027, z + 0.242, brass);
    }
  };
  if (j === 0) {
    B(left + 0.04, 3.964, 0.218, right, 4.451, 2.717, timber);
    for (const p of [left + 0.271, x - 0.478, x + 0.497]) {
      panel(p, p + 0.84, 3.939, 1.349, 2.443, white);
      for (const h of [1.582, 1.817, 2.055]) panel(p + 0.064, p + 0.67, 3.922, h, h + 0.079, lead);
    }
    B(left + 0.099, 1.518, 0.217, left + 0.778, 2.226, 1.527, oak);
    B(left + 0.153, 1.486, 1.013, left + 0.727, 1.526, 1.461, white);
    B(left + 0.196, 1.467, 1.096, left + 0.688, 1.487, 1.373, iron);
  } else if (j === 1) {
    for (const u of [left + 0.17, right - 0.12]) B(u - 0.031, 2.851, 0.205, u + 0.031, 3.163, 2.591, lead);
    for (const z of [0.538, 1.162, 1.783, 2.405])
      B(left + 0.104, 2.829, z, right - 0.058, 3.248, z + 0.077, oak);
    for (let k = 0; k < 6; k++) {
      const u = left + 0.244 + k * 0.473;
      B(u, 2.901, 1.873, u + 0.389, 3.124, 2.315, k < 2 ? stone : k < 4 ? white : bronze);
      panel(u + 0.086, u + 0.316, 2.891, 2.073, 2.186, iron);
    }
    for (const q of [x - 0.643, x + 0.637]) B(q - 0.294, 2.946, 1.233, q + 0.294, 3.159, 1.666, ash);
  } else if (j === 2) {
    cabinet(left + 0.084, right - 0.053, 2.827, 1.422, timber);
    panel(left + 0.132, right - 0.146, 2.963, 1.514, 2.446, lead);
    panel(left + 0.169, right - 0.181, 2.943, 1.566, 2.391, white);
    for (const u of [left + 0.22, x - 0.538, x + 0.459]) panel(u, u + 0.721, 2.921, 1.67, 2.302, bronze);
  } else if (j === 3) {
    cabinet(left + 0.015, left + 0.852, 2.513, 2.663, oak);
    for (const z of [1.476, 1.932, 2.37]) B(left + 0.064, 2.212, z, left + 0.791, 2.514, z + 0.048, white);
    B(x - 0.317, 1.989, 0.19, x + 0.343, 2.671, 0.624, iron);
    B(x - 0.333, 2.594, 0.594, x + 0.357, 2.711, 1.347, bronze);
    B(right - 0.628, 1.169, 0.21, right - 0.113, 1.854, 1.046, white);
    B(right - 0.677, 1.107, 1.035, right - 0.086, 1.891, 1.312, ash);
    panel(right - 0.559, right - 0.203, 1.098, 1.146, 1.21, iron);
  } else if (j === 4) {
    for (const [l, r] of [
      [left + 0.097, x - 0.037],
      [x + 0.039, right - 0.097],
    ]) {
      B(l, 2.291, 0.213, r, 2.539, 2.663, lead);
      panel(l + 0.034, r - 0.033, 2.278, 1.106, 2.596, stone);
      panel(l + 0.065, r - 0.067, 2.261, 2.353, 2.458, oak);
    }
  } else {
    cabinet(left + 0.222, right - 0.119, 2.271, 2.577, lead);
  }
  if (j !== 1 && j !== 4) B(left + 0.139, y + 0.394, t - 0.637, right - 0.163, y + 0.537, t - 0.567, lamp);
}

// Stratify the long office glazing. Blinds, partition lines and furniture
// are inferred. Each lightwell ends at min(1.26,1.55*r) from the street.
const officeBlinds = [
  [ .28,.82,.12,.14,.59,.6,.12 ],
  [ .04,.15,.46,.52,.34,.25,.26 ],
  [ .48,.15,.22,.25,.63,.59,.039 ],
  [ .17,.29,.04,.05,.056,.56,.22 ],
];
const cornerBlinds = [[.12,.22,.42],[.45,.34,.15]];
export function offices(id,w,f,k,n,z,t){
  const a=w*k/n,b=a+w/n,r=(b-a)*.4,x=(a+b)/2;
  const l=x-r+.064,u=x+r-.064;
  const top=t-(t-z)*.105, low=z+(t-z)*.14;
  const amount=(id===355651?officeBlinds:cornerBlinds)[f-1][k];
  const left=amount>.36, mid=left?x+r*.29:x-r*.24;
  const h=top-(top-low)*amount;
  panel(l,mid,.391,h,top,amount>.55?ash:stone);
  panel(mid+.021,u,.386,Math.max(low+.078,h+(left?.196:-.143)),top,band);
  B(l,.366,h-.031,mid,.412,h+.016,lead);
  B(mid-.018,.793,low,mid+.041,1.204,top,white);
  const office=id===355651;
  if(!office||[0,3,6].includes(k))
    B(l+.09,.654,top-.223,u-.151,.941,top-.176,lamp);
  else if(k===1||k===5){
    const q=k===1?u-.482:l+.384;
    B(q-.24,.437,low,q+.286,1.131,low+.629,oak);
    for(const h of [.617,1.02,1.355])B(q-.242,.519,low+h,q+.311,1.149,low+h+.056,stone);
    for(let i=0;i<4;i++)
      B(q-.211+i*.112,.539+.042*i,low+.673,q-.124+i*.112,.954,low+.974-.046*i,i===1?lead:cream);
    return;
  }
  if(f===1||amount<.3){
    const p=left?x+.204:x-.311;
    B(l+.051,.568,low+.219,u-.034,1.143,low+.281,oak);
    B(p-.042,.836,low+.281,p+.043,.902,low+.461,lead);
    B(p-.337,.753,low+.434,p+.287,.829,low+.813,iron);
    B(l+.073,.691,low+.281,l+.284,.942,low+.633,white);
  }
}

export function cornerRoom(a,b,t,k){
  const x=(a+b)*.5, r=(b-a)*.36, l=x-r+.112,u=x+r-.094;
  if(k===2){
    B(l+.103,.698,1.118,l+.247,.818,1.983,bronze);
    for(let j=0;j<5;j++){
      const p=l+.319+j*.167;
      B(p,.582,1.119,p+.152,.831,1.211+.089*j,j===1?cream:lead);
    }
  }else if(k===1){
    B(l+.039,.597,.618,u-.041,.659,.741,lead);
    B(l+.067,.466,.66,u-.073,.521,.699,brass);
  }
  B(l,.496,.573,u,.85,1.039,k===1?timber:oak);
  B(l-.042,.449,1.034,u+.047,.943,1.119,stone);
  for(const j of [l+.057,u-.049])B(j-.028,.613,1.119,j+.027,.693,t-.563,bronze);
  if(!k){
    for(let j=0;j<4;j++){
      const p=l+.193+j*(u-l-.344)/4;
      B(p,.526,1.121,p+.21,.764,1.422+j*.075,j===2?bronze:band);
      panel(p+.026,p+.174,.52,1.195,1.272,white);
    }
    B(l+.089,.711,1.821,u-.116,.809,2.368,lead);
    for(let j=0;j<4;j++)panel(l+.203,u-.233-j*.079,.698,1.891+j*.104,1.927+j*.104,sill);
  }else if(k===1){
    for(let i=0;i<3;i++){
      const h=1.281+i*.321;
      B(l+.014,.41,h,u-.04,.832,h+.043,oak);
      const bundle=[
        [[.08,.171,.185],[.21,.25,.133],[.49,.19,.26],[.69,.343,.157]],
        [[.11,.22,.249],[.29,.17,.174],[.49,.135,.203],[.71,.24,.213],[.82,.137,.238]],
        [[.055,.31,.151],[.29,.23,.204],[.49,.28,.219],[.79,.208,.193]]
      ][i];
      for(const [j,[f,size,rise]]of bundle.entries()){
        const p=l+f*(u-l),r=Math.min(u-.043,p+size),y=.511+.084*(j%2);
        if(j===i){
          rod(v((p+r)*.5,y+.122,h+.043),v((p+r)*.5,y+.122,h+rise),size*.381,stone,7,size*.243);
        }else{
          B(p,y,h+.043,r,y+.171,h+.043+rise,[white,lead,stone][(i+j)%3]);
          B(p+.013,y-.017,h+.078,r-.017,y+.011,h+.118,bronze);
        }
      }
    }
  }else{
    for(const p of [l+.374,x+.078,u-.274]){
      rod(v(p,.601,1.121),v(p,.601,1.412),.043,brass,7);
      B(p-.123,.493,1.392,p+.121,.713,1.613,cream);
    }
    for(let j=0;j<5;j++)panel(l+.136,u-.139,.507,t-.731-j*.098,t-.666-j*.098,band);
  }
}
