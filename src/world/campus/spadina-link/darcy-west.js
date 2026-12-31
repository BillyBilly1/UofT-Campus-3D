import {approach,rampDoor123} from './darcy123.js';
import {main123} from './darcy123-plan.js';
import {apartmentBeds,raisedPlanting} from './garden-beds.js';
import {fitRoom} from './parcel-interiors.js';
// West end of D’Arcy, 109–133. Street widths are measured against the
// same Campus wall and pavement curves as the navigation mesh. 123 is
// a 24-unit apartment building (1985, RentSafe), not ground-floor shops.
// Roof pads and the paved forecourt are also visible in the orthophoto.
// The two doors and side ramp follow the April 2026 north elevation.
// Widths and levels, interiors and exact planting are estimated.
import {
  B,
  M,
  v,
  panel,
  quad,
  rod,
  pipe,
  under,
  meter,
  wall,
  paint,
  cream,
  iron,
  lead,
  slate,
  brass,
  ink,
  ash,
  stone,
  zinc,
  glass,
  lights,
  ledge,
  line,
  casing,
  side,
  glow,
  maple,
} from './detail.js';
import { entryData, darcyLimit } from './glen-plan.js';
const grass = new M(0x82874c, 0.0217),
  mud = new M(0x786044, 0.0217),
  flag = new M(0xbab3a4, 0.0214),
  pave = new M(0x9b907e, 0.0214),
  cement = new M(0xb5a595, 0.0214),
  shrub = new M(0x576237, -0.7);
function bed(l, r, y) {
  under(l, r, y - 0.512, y + 0.486, 0.172, mud);
  const phase=y< -2?2:l>5?3:l<.16?1:0;
  raisedPlanting(l+.051,r-.049,.173,phase,y+.84);
  B(l,y-.538,.152,r,y-.488,.213,flag);
  for(const p of [l,r-.043])B(p,y-.488,.152,p+.043,y+.486,.211,cement);
}
export function darcyWest(id, i, w, h, leaf) {
  const f = entryData.get(id + '/' + i);
  if (!f || id === 140635 || id === 140636) return false;
  const end = (s) => (darcyLimit(f.x + f.dx * s) - f.y - f.dy * s) / f.dx;
  const yard = (l, r, z, m) => {
    quad(v(l, end(l), z), v(r, end(r), z), v(r, 0.038, z), v(l, 0.038, z), m);
  };
  const grassLot = id === 141111 || id === 141094;
  yard(0, w, 0.16, grassLot ? grass : id === 140918 ? cement : pave);
  for (const { x, no, porch, k } of f.entries) {
    if(k===-1)continue;
    const r = no === '123' ? 1.863 : porch ? 0.879 : 0.72;
    const l = Math.max(0.023, x - r),
      b = Math.min(w - 0.025, x + r);
    yard(l, b, 0.166, flag);
    for (let d = -1.366; d > end(l) + 0.213; d -= no === '123' ? 1.391 : 1.217) under(l, b, d, d + 0.021, 0.168, lead);
    if (no === '111' || no === '129' || no === '113')
      for (let d = -1.77; d > end(b) + 0.155; d -= 0.238) under(b - 0.119, b, d, d + 0.216, 0.169, wall.brick);
  }
  if (id === 141018) {
    for (const x of [4.718, 9.404]) {
      B(x - 0.034, -4.691, 0.166, x + 0.036, -1.408, 0.242, wall.red);
      for (let p = -1.564; p > -4.69; p -= 0.244) B(x - 0.035, p - 0.191, 0.238, x + 0.037, p, 0.276, wall.cream);
    }
    bed(0.47, 2.21, -2.717);
    bed(7.316, 9.218, -1.864);
    meter(4.853, -0.062, 1.263);
  } else if (id === 141094) {
    if (i === 5) bed(2.73, 4.838, -1.664);
    if (i === 1) bed(0.363, 2.062, -2.46);
  } else if (id === 141111) {
    under(.363,2.383,-2.706,-1.771,.172,mud);
    under(4.42,6.219,-3.852,-2.864,.172,mud);
    raisedPlanting(.389,2.36,.175,1,-1.356);
    raisedPlanting(4.45,6.189,.175,3,-2.531);
  } else if (id === 141122) {
    if (i === 7) {
      bed(0.138, 1.845, -1.915);
      meter(0.264, -0.028, 1.489);
    }
  } else if (id === 140971 && i === 1) {
    meter(4.495, -0.119, 1.433);
    bed(0.194, 2.143, -1.347);
    bed(6.88, 8.875, -2.936);
  } else if (id === 140918) {
    // Keep two openings around the existing street tree trunks.
    for(const [l,r] of [[.156,2.749],[16.849,18.989]]){
      under(l,r,-4.118,-2.374,.168,grass);
      for(const u of [l,r-.058])B(u,-4.183,.156,u+.058,-2.366,.227,flag);
      under(l+.183,l+1.914,-3.845,-2.545,.171,mud);
    }
    apartment(w, h, leaf);
    approach();
    return true;
  }
  return false;
}
function apartment(w, h, leaf) {
  const x=main123,l=x-1.377,r=x+1.377;
  // The 2025 orthophoto shows a regular square grid over the roof and
  // two opposed projecting cores at its north face.
  for (let y = 0.51; y < 16.115; y += 1.172)
    for (let u = 0.663; u < w - 0.56; u += 1.174) {
      if (y < 5.346 && ((u > 2.941 && u < 7.136) || (u > 17.728 && u < 21.671))) continue;
      under(u - 0.267, u + 0.271, y - 0.267, y + 0.277, h + 0.021, cement);
    }
  for (const [a, b] of [
    [3.271, 6.735],
    [18.009, 21.158],
  ]) {
    B(a, 0.564, h, b, 5.044, h + 0.914, wall.brown);
    B(a - 0.064, 0.514, h + 0.906, b + 0.067, 5.093, h + 1.024, lead);
    panel(a + 0.471, b - 0.476, 0.546, h + 0.194, h + 0.742, iron);
    for (let z = h + 0.24; z < h + 0.742; z += 0.103) panel(a + 0.488, b - 0.481, 0.537, z, z + 0.023, zinc);
  }
  for(const keys of [[0,2.102,l],[r,9.347,12.448,15.511,17.518,19.471,21.854,w]]){
    const a=keys[0];
    for(let j=0;j<keys.length-1;j++){
      const left=keys[j],right=keys[j+1];
      const core=a>0&&j===4;
      for(let n=0;n<3;n++){
        const z=[.112,3.502,6.837][n],t=[3.502,6.837,h][n];
        if(core&&!n){rampDoor123(left,right,z,t,leaf);continue;}
        // Run the continuous band to the jamb with only a mullion
        // where the adjoining room uses the same lintel and sill.
        const u=left+(j===0||core||j===5?.203:.034),
          q=right-(core||j===3||j===keys.length-2?.197:.034),
          s=z+(core?1.238:n?.793:1.179),
          head=core?s+.556:s+1.464;
        panel(left,u,0,z,t,wall.red);
        panel(q,right,0,z,t,wall.red);
        panel(u,q,0,z,s,wall.red);
        panel(u,q,0,head,t,wall.red);
        lights(u, q, s, head, j === 1 ? 3 : 2, paint.charcoal, 0, 1.93);
        fitRoom((a?['DCBL','LSPD','PBDS']:['SLDP','BCDL','DLPS'])[n][j%4],u,q,s,head,1.93,a>0);
        B(u+.047,1.171,s+.034,u+.128,1.897,head-.018,wall.sand);
        casing(u, q, 0.022, s, head, paint.charcoal, 0.087);
        B(u-.03,-.051,s-.061,q+.03,.089,s+.006,iron);
        B(u - 0.026, -0.024, head, q + 0.024, 0.018, head + 0.181, wall.clay);
        for (let p = u + 0.143; p < q; p += 0.139) panel(p, p + 0.01, -0.027, head, head + 0.178, wall.cream);
        if((a&&n===1&&j===1)||(!a&&n===2&&j===3)||(!n&&j===2&&!a)){
          const stack=a?.67:.42;
          for(let c=0;c<6;c++){
            const v=u+.087+c*stack/6;
            panel(v,v+stack/6+.003,.245+.031*(c%2),s+.079,head-.087,c%2?cream:wall.sand);
          }
          B(u+.081,.243,head-.147,q-.082,.341,head-.116,brass);
        }else if ((n === 1 && j === 1) || (n === 2 && j === 3) || (!n && j === 2)) {
          for (let z = s + 0.561; z < head; z += 0.114) panel(u, q, 0.324, z, z + 0.061, cream);
        } else if (j === 3) {
          pipe((u + q) / 2, 0.522, s, s + 0.486, 0.036, brass, 6);
          pipe((u + q) / 2, 0.522, s + 0.483, s + 0.72, 0.14, glow, 7);
        } else {
          B(u + 0.036, 0.478, s, q - 0.037, 0.71, s + 0.124, maple);
          for (let p = u + 0.091; p < q - 0.081; p += 0.118)
            panel(p, p + 0.078, 0.544, s + 0.124, s + 0.394, wall.brown);
        }
      }
    }
  }
  for (const [a, b] of [
    [l+.131, x - 0.649],
    [x + 0.649, r-.131],
  ]) {
    panel(a, b, 0, 0.11, 0.828, wall.red);
    panel(a, b, 0, 2.517, 3.496, wall.red);
    lights(a, b, 0.828, 2.517, 2, iron, 0, 1.561);
    casing(a, b, 0.024, 0.827, 2.517, iron, 0.072);
    B(a + 0.09, 0.481, 1.026, b - 0.095, 0.736, 1.999, zinc);
    for (let i = 0; i < 5; i++)
      for (let j = 0; j < 3; j++) {
        panel(a + 0.139 + j * 0.296, a + 0.417 + j * 0.296, 0.474, 1.069 + i * 0.169, 1.222 + i * 0.169, lead);
        panel(a + 0.242 + j * 0.296, a + 0.316 + j * 0.296, 0.469, 1.159 + i * 0.169, 1.184 + i * 0.169, cream);
      }
  }
  for (const sign of [-1, 1]) B(x + sign * 0.564 - 0.092, -0.047, 0.123, x + sign * 0.564 + 0.092, 0.336, 2.639, iron);
  B(x - 0.627, -0.206, 0.132, x + 0.631, 0.379, 0.319, flag);
  leaf(x, 0.269, 0.319, 2.697, 1.058, iron, true,0,2.481);
  B(x - 0.652, -0.106, 2.644, x + 0.652, 0.294, 3.498, wall.red);
  // A single black folded fascia, suspended from the brick returns.
  B(l-.126,-1.327,2.818,r+.126,.043,2.931,ink);
  B(l-.147,-1.363,2.762,r+.147,-1.265,2.962,iron);
  panel(l-.143,r+.143,-1.366,2.769,2.956,paint.black);
  line('123',x,-1.378,2.859,.457,.151,cream,0);
  for (const s of [-1,1]) {
    const p=x+s*.816;
    B(p-.078,-1.062,2.794,p+.074,-.918,2.819,glow);
    const a=x+s*1.199;
    rod(v(a,-1.138,2.924),v(a,.011,3.424),.018,iron,7);
    B(a-.059,-.059,3.322,a+.059,.017,3.472,iron);
  }
  B(x + 0.689, -0.173, 1.061, x + 0.904, 0.043, 1.646, zinc);
  for (let k = 0; k < 6; k++) panel(x + 0.728, x + 0.852, -0.177, 1.13 + k * 0.063, 1.171 + k * 0.063, ink);
  for (const [z, t] of [
    [3.495, 6.837],
    [6.837, h],
  ]) {
    for (const p of [l, r - 0.644]) B(p, -0.08, z, p + 0.644, 0.079, t, wall.brick);
    panel(l + 0.644, r - 0.644, 0, z, z + 0.506, wall.red);
    panel(l + 0.644, r - 0.644, 0, t - 1.132, t, wall.red);
    lights(l + 0.644, r - 0.644, z + 0.506, t - 1.132, 4, iron, 0, 1.726);
    casing(l + 0.644, r - 0.644, 0.028, z + 0.506, t - 1.132, paint.bottle, 0.089);
    under(l + 0.654, r - 0.648, 0.359, 1.67, z + 0.835, ash);
    panel(l + 0.712, r - 0.752, 0.385, z + 1.033, z + 1.139, iron);
  }
  for (const z of [3.491, 6.824, h - 0.283]) ledge(0, w, 0.094, z, 0.112, wall.brown);
  [.738,22.611].forEach((x,j)=>apartmentBeds(x,-2.684,j));
}
