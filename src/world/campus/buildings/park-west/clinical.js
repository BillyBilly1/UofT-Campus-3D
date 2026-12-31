// The three towers are already modelled in circle-south-concrete. These
// are their exposed stair returns, the University/Gerstein join and the
// low Donnelly link. Keep the blind service faces blind (City, figs 14–18).
import { B, M, rod, v, ash, bronze, metal, light, aluminium, flat, quad } from '../park-east/common.js';
import { glazing } from '../interiors.js';
import { medicalPanels, medicalRelief } from '../circle-south-concrete.js';

const concrete = new M(0xb8b5af, 0.0214),
  warm = new M(0xaaa69f, 0.0214),
  painted = new M(0x616569, 0.32),
  rail = new M(0xb6b5ad, 0.41);
function grilles(f, a, b, z, h) {
  f.panel(a, b, z, h, 0, metal);
  f.ledge(a, a + 0.082, z, h, -0.069, 0.114, painted);
  f.ledge(b - 0.082, b, z, h, -0.069, 0.114, painted);
  for (let t = z + 0.038; t < h - 0.018; t += 0.158)
    f.ledge(a + 0.076, b - 0.069, t, t + 0.049, 0.012, 0.146, painted);
  f.ledge(a - 0.072, b + 0.072, h - 0.037, h + 0.093, -0.048, 0.221, aluminium);
}
function stair(f, z, h, id) {
  const w = f.width;
  if (w < 1.756 || h - z < 0.996) return f.panel(0, w, z, h, 0, concrete);
  if (z < 4.361) {
    medicalPanels(f, 0, w, z, 4.391, Math.ceil(w / 1.66), 2, 0xb2afa9);
    f.ledge(0, w, 0.425, 0.693, -0.03, 0.082, warm);
  }
  const count = Math.max(1, Math.round((h - Math.max(4.391, z)) / 3.845));
  medicalPanels(f, 0, w, Math.max(z, 4.391), h - 1.416, Math.round(w / 1.77), count, 0xbdb7af);
  if (f.n.y < -0.9) {
    medicalRelief(f, 0, w, h - 1.404, h - 0.306, 1.19);
    for (const x of [0.261, w - 0.261])
      f.ledge(x - 0.123, x + 0.123, Math.max(z, 4.391), h - 1.343, -0.057, 0.129, concrete);
  } else {
    medicalPanels(f, 0, w, h - 1.436, h - 0.211, Math.ceil(w / 1.709), 1);
    if (id === 138695 && f.n.x < -0.91) grilles(f, 0.42, w - 0.421, 28.825, 30.029);
  }
  flat(f, h, concrete, 0.094);
}
function laboratory(f, z, h, id) {
  const w = f.width;
  if (id === 138704) {
    // Upper return above the west roof. A continuous ribbed relief at
    // the end and a recessed row of extraction louvres on the long side.
    if (w < 3.067) medicalRelief(f, 0, w, z, h - 0.195, 1.179);
    else {
      medicalPanels(f, 0, w, z, h, 7, 3);
      for (let i = 0; i < 4; i++) grilles(f, 0.436 + (w * i) / 4, (w * (i + 1)) / 4 - 0.453, 28.434, 30.218);
    }
    return flat(f, h, concrete, 0.103);
  }
  medicalPanels(f, 0, w, z, h, Math.ceil(w / 1.796), 7, 0xb8b4aa);
  if (f.n.y < -0.81) {
    f.ledge(0.782, w - 0.615, 0.094, 3.135, -0.016, 0.146, painted);
    f.ledge(0.691, w - 0.52, 3.132, 3.389, -0.107, 0.695, concrete);
    for (let i = 0; i < 3; i++) grilles(f, 1.087 + i * 1.843, 2.772 + i * 1.843, 0.739, 2.773);
  }
  if (f.n.x < -0.9) {
    for (const x of [1.427, w - 1.431]) f.ledge(x - 0.133, x + 0.133, 0.25, h - 0.441, -0.011, 0.151, concrete);
    grilles(f, 2.136, w - 2.135, 20.45, 22.054);
  }
  flat(f, h, concrete, 0.167);
}
function link(f, z, h) {
  const w = f.width;
  if (w < 2.81) return f.panel(0, w, z, h, 0, warm);
  if (f.n.x > 0.271 && f.n.y < -0.421 && w > 7) {
    // Chamfer visible from the east loading court.
    medicalPanels(f, 0, w, z, 2.362, 6, 1);
    f.ledge(0, w, 2.347, 2.663, -0.133, 0.099, concrete);
    f.panel(0, w, 2.644, 5.077, -0.216, metal);
    f.panel(0, w, 2.712, 5.11, -0.13, glazing(-7));
    for (let j = 0; j <= 6; j++) {
      const x = (j * w) / 6;
      f.ledge(x - 0.081, x + 0.081, 2.597, 5.206, -0.227, 0.047, painted);
    }
    medicalPanels(f, 0, w, 5.093, h, 6, 2, 0xaaa89e);
    f.ledge(0, w, 4.976, 5.2, -0.208, 0.165, concrete);
  } else if (f.n.x < -0.9) {
    medicalPanels(f, 0, w, z, h, Math.ceil(w / 1.39), 4);
    grilles(f, 0.776, w - 0.755, 4.546, 6.316);
    f.ledge(0.497, 3.875, 0.103, 3.497, -0.029, 0.187, painted);
    f.ledge(0.391, 4.113, 3.492, 3.738, -0.11, 0.831, rail);
  } else medicalPanels(f, 0, w, z, h, Math.ceil(w / 1.713), 3, 0xaba89e);
  flat(f, h, warm, 0.112);
}
export function clinical(f, z, h, points, id) {
  const w = f.width;
  if (id === 138700) return westPlant(f,z,h);
  if (id === 138710) {
    // Only 1.80 m is exposed at the re-entrant corner of Gerstein.
    // Its remainder is embedded in two surveyed historical wings.
    const limestone = new M(0x978d7b, 0.0216);
    f.panel(0, w, z, h, 0, limestone);
    f.ledge(0, w, 0.324, 0.874, -0.019, 0.13, ash);
    f.ledge(0, w, 3.937, 4.116, -0.018, 0.101, light);
    for (let t = 1.043; t < h - 0.351; t += 0.379) f.panel(0, w, t, t + 0.024, 0.018, ash);
    rod(f.at(0.327, 0.199, 0.173), f.at(0.327, h, 0.173), 0.077, bronze, 7);
    return flat(f, h, limestone, 0.114);
  }
  if (id === 138686) return link(f, z, h);
  if (id === 138709 || id === 138704) return laboratory(f, z, h, id);
  return stair(f, z, h, id);
}
export function clinicalRoof() {
  plantCap();
  // Bubbles above the return gallery. Their irregular distribution follows
  // the diagonal edge instead of extending a full gridded equipment deck.
  for (const [x, y] of [
    [759.018, -275.211],
    [763.918, -275.079],
    [768.699, -274.937],
    [773.611, -274.714],
    [778.58, -274.658],
    [783.454, -274.471],
    [788.33, -274.311],
    [781.075, -278.669],
  ]) {
    rod(v(x, y, 8.864), v(x, y, 9.129), 1.13, painted, 12);
    rod(v(x, y, 9.111), v(x, y, 9.219), 1.215, aluminium, 12);
    rod(v(x, y, 9.221), v(x, y, 9.571), 1.029, rail, 12, 0.677);
    rod(v(x, y, 9.551), v(x, y, 9.693), 0.691, light, 12, 0.291);
  }
  for (let j = 0; j < 7; j++) {
    const a = 756.649 + j * 5.124;
    B(a, -273.135, 8.899, a + 4.913, -269.879, 8.991, painted);
    const pts = [
      v(a, -273.105, 9.037),
      v(a + 4.858, -273.105, 9.037),
      v(a + 4.858, -269.91, 9.366),
      v(a, -269.91, 9.366),
    ];
    quad(...pts, glazing(-7));
    for (let i = 0; i < 4; i++) {
      const u = a + i * 1.619;
      rod(v(u, -273.107, 9.037), v(u, -269.914, 9.366), 0.035, rail, 6);
    }
  }
}

// T138700 is a setback plant enclosure, not another row of classrooms.
// The east side shares the higher mechanical spine. Leave the survey lid.
function westPlant(f,z,h) {
  const w=f.width;
  if(w<6) {
    medicalPanels(f,0,w,z,h,3,2,0xbfb7ad);
  } else {
    const cut = [0,2.62,7.41,10.608,15.487,18.686,23.436,w];
    for(let i=0;i+1<cut.length;i++) {
      const a=cut[i], b=cut[i+1];
      if (!(i%2)) medicalPanels(f,a,b,z,h,2,2,0xbfb9b0);
      else {
        medicalPanels(f,a,b,z,z+1.087,3,1);
        medicalPanels(f,a,b,h-.834,h,3,1);
        for(let j=0;j<3;j++) {
          const l=a+j*(b-a)/3, r=l+(b-a)/3;
          grilles(f,l+.032,r-.032,z+1.087,h-.834);
          f.ledge(l-.035,l+.035,z+1.085,h-.823,-.077,.192,concrete);
        }
      }
    }
  }
  f.ledge(0,w,z,z+.176,-.01,.094,painted);
  flat(f,h,warm,.088);
}
function plantCap() {
  for(let j=0;j<15;j++) {
    const y=-233.924+1.74*j;
    B(674.692,y,19.776,679.168,y+.041,19.821,rail);
  }
  for(const y of [-230.359,-221.14,-215.47]) {
    B(675.707,y,19.776,678.541,y+1.378,20.022,painted);
    B(675.787,y+.069,20.022,678.476,y+1.311,20.691,rail);
    for(let i=0;i<8;i++)B(675.738,y+.103,20.054+i*.077,675.796,y+1.241,20.092+i*.077,metal);
    B(675.647,y-.035,20.688,678.572,y+1.403,20.774,aluminium);
  }
  for(const x of [673.719,673.421]) {
    rod(v(x,-232.46,15.268),v(x,-211.311,15.268),.112,rail,10);
    for(const y of [-232.46,-211.311])rod(v(x,y,15.268),v(674.61,y,15.268),.112,rail,10);
  }
  for(let j=0;j<9;j++){
    const y=-231.5+j*2.362;
    B(673.184,y,14.927,674.081,y+.135,15.171,painted);
  }
}
