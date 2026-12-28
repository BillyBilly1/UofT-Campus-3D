import { bayRoom,rearGrounds } from './rear-grounds.js';
import { aisle } from './aisles.js';
import { carriage } from './carriage.js';
import { northernEnd } from './north-returns.js';
import { southEnd } from './end-pavilions.js';
import { westCentre } from './end-carving.js';
import { eastRoof,westRoof } from './hall-roofs.js';
import { libraryLink } from './library-link.js';
import { westHall } from './west-court.js';
// West hall has a ridge lantern and a row of gabled dormers. The older
// east hall has a shorter, pyramidal skylight and a narrower end pavilion.
import { V } from '../../../../engine/geometry/math.js';
import { Z } from '../../../../simulation/campus/coordinates.js';
import { B, pole, quad, rod } from '../../core/geometry.js';
import { place } from '../design.js';

import {
  arch,
  mould,
  wood,
  iron,
  rough,
  elevation,
  sides,
  stone,
  brown,
  cut,
  shadow,
  trim,
  lead,
  panel,
  bay,
  row,
  shaft,
  cornice,
  hip,
  gable,
} from './stone.js';

function stack(x, y, z, h, w = 1.36) {
  B(x - w / 2, y - 1.08, z, x + w / 2, y + 1.08, h, brown);
  for (const s of sides) {
    B(x - w / 2 - 0.095, y + s * 0.855 - 0.145, z, x + w / 2 + 0.095, y + s * 0.855 + 0.145, h, trim);
    B(x + s * w * 0.5 - 0.081, y - 0.093, z, x + s * w * 0.5 + 0.081, y + 0.093, h, trim);
  }
  B(x - w * 0.5 - 0.16, y - 1.19, h - 0.69, x + w * 0.5 + 0.16, y + 1.19, h - 0.53, shadow);
  B(x - w * 0.5 - 0.2, y - 1.28, h - 0.53, x + w * 0.5 + 0.2, y + 1.28, h, cut);
  // Closed metal crown over the heavy sandstone cap. Keep its
  // standing seams separate from the open clay pots across the park.
  B(x - w * 0.44, y - 0.97, h, x + w * 0.44, y + 0.97, h + 0.085, lead);
  for (const s of sides) {
    const end = x + s * w * 0.44;
    for (let k = -2; k <= 2; k++) {
      const a = y + k * 0.464;
      rod(new V(x, a, h + 0.167), new V(end, a, h + 0.089), 0.025, iron, 5);
    }
    const a = new V(x, y - 0.97, h + 0.162), b = new V(end, y - 0.97, h + 0.084);
    const c = new V(end, y + 0.97, h + 0.084), d = new V(x, y + 0.97, h + 0.162);
    if (s === 1) quad(a, b, c, d, lead);
    else quad(b, a, d, c, lead);
  }
}

function hall(a, b, y, h, count, west = false) {
  const w = Math.min(((b - a) / count) * 0.616, 2.28);
  row(a, b, y, -0.14, 2.48, count, w * 0.83, 0.66, 1.82, false, brown, 2);
  row(a, b, y, 2.48, 8.22, count, w, 3.02, 6.96, false, stone, 2);
  row(a, b, y, 8.22, 16.45, count, w, 9.15, 14.47, true, stone, 2);
  row(a, b, y, 16.45, h > 25 ? 21.64 : h, count * 2, w * 0.612, 17.81, Math.min(h - 0.94, 20.59), false, stone);
  if (h > 25) row(a, b, y, 21.64, h, count, w * 0.87, 22.42, h - 0.91, west, stone, 2);
  for (const z of [2.38, 8.22, 16.52, h - 0.17]) cornice(a, b, y, z, z > 18 ? 0.52 : 0.246);
  if (h > 25) cornice(a, b, y, 21.48, 0.27);
}

// The corner pavilion has different paired arches and attic lights at
// either end of the building. Both have a deep projecting gable.
function frontEnd(x, y, r, west, h) {
  const centre=west?westCentre:x;
  elevation(centre,y,0,()=>{
    const w = 4.12;
    for (const s of sides) {
      const a=s<0?x-centre-r:w,
        b=s<0?-w:x-centre+r;
      panel(a, b, 1.26, -0.14, h);
      rough(a, b, 1.26, 0.21, h - 0.33);
      B(s * w - 0.151, 0, -0.14, s * w + 0.151, 1.34, h + 0.265, stone);
      shaft(s * w, -0.065, 8.36, h + 2.2, 0.388, true);
      for (const z of [2.27, 8.28, west ? 19.26 : 18.44, h - 0.14]) cornice(a, b, 1.26, z);
    }
    row(-w, w, 0, -0.14, 2.38, 2, 1.72, 0.46, 1.71, false, brown, 2);
    row(-w, w, 0, 2.38, 8.3, 2, 2.02, 3.13, 7.25, false, stone, 2);
    southEnd(west,h);
  });
}

export function mouldPanel(x, z, w) {
  B(x - w / 2, -0.102, z - 0.433, x + w / 2, 0.014, z + 0.433, trim);
  panel(x - w * 0.452, x + w * 0.452, -0.115, z - 0.349, z + 0.349, shadow);
  for (let j = -1; j <= 1; j++) {
    const a = new V(x + j * w * 0.277, -0.117, z);
    rod(a, a.add(new V(0, -0.106, 0)), 0.275, cut, 6, 0.098);
  }
}

export function wings() {
  for (const west of [true, false]) {
    const s = west ? -1 : 1,
      x = west ? -51.5 : 54.3,
      r = west ? 8 : 6,
      y = west ? 6.82 : 8;
    const a = west ? -43.5 : 16.77,
      b = west ? -16.77 : 41.53,
      h = west ? 24.172 : 20.724;
    // Recessed south courts, the glazed hall roofs and the return walls.
    if(west)westHall(a,b,21.034,h);
    else hall(a,b,22.18,h,6);
    elevation(0, 48.52, 2, () => hall(west ? 16.76 : -37.88, west ? 42.16 : -16.76, 0, h, 5, west));
    if(west)westRoof();
    else eastRoof();
    if (west) {
      for(const sign of sides){
        const u=x+sign*(r-.73);
        B(u-.731,y+.964,.117,u+.7,y+1.631,2.829,brown);
        B(u-.832,y+.524,.096,u+.815,y+1.559,.438,trim);
        B(u-.746,y+.721,2.634,u+.731,y+1.592,2.916,cut);
      }
      // Iron balcony above the basement windows, carried by stone consoles.
      for(let j=0;j<7;j++){
        const t=westCentre-3.675+j*1.225;
        B(t-.142,y-.827,2.307,t+.142,y+.137,2.792,trim);
        B(t-.178,y-.943,2.622,t+.183,y-.071,2.852,cut);
      }
      B(westCentre-4.106,y-1.066,2.837,westCentre+4.106,y+.041,3.014,cut);
      for(let j=0;j<33;j++){
        const u=westCentre-4.02+j*.251;
        pole(u,y-.965,2.993,4.11,j%8===0?.064:.028,iron,5);
        if(j%8===0)pole(u,y-.965,4.097,4.272,.085,iron,6);
      }
      for(const z of [3.3,3.909,4.104])rod(new V(westCentre-4.1,y-.964,z),new V(westCentre+4.099,y-.964,z),.036,iron,5);
    }
    const e = west ? 27.87 : 26.62;
    frontEnd(x, y, r, west, e);
    for (const t of sides) {
      const start = y + 1.26,
        end = s === t ? 33.55 : west ? 21.034 : 22.18;
      elevation(x + t * r, t === 1 ? start : end, t === 1 ? 1 : 3, () =>
        hall(0, end - start, 0, e, Math.round((end - start) / 4.34), west),
      );
    }
    // Close the two short joins above the lower transverse hall.
    elevation(x - s * r, s > 0 ? 33.56 : 21.034, s > 0 ? 3 : 1, () => panel(0, west?12.521:11.38, 0, h, e));
    elevation(x, 33.55, 2, () => panel(-r, r, 0, 24.42, e));
    hip(x-r-.395,x+r+.395,y+.885,west?33.86:33.963,e+.31,west?39.64:38.15,r+.174,west?7.05:6.892);
    for (const k of [y+.885+(west?7.05:6.892),west?26.81:27.071]) pole(x, k, west ? 39.61 : 38.12, west ? 40.5 : 39.02, 0.127, lead);
    if (!west) {
      // The lower east volume returns into the tall pavilion.
      elevation(60.3, 8 + 1.26, 1, () => panel(0, 2.04, -0.021, -0.14, 22));
      hall(41.53, 48.3, 15.82, 21.95, 2);
      elevation(41.53, 22.18, 3, () => hall(0, 6.36, 0, 21.95, 2));
      hip(41.16, 48.54, 15.48, 23, 22.35, 24.96, 2.46, 2.4);
      hall(60.3, 65.29, 11.3, 21.95, 1);
      elevation(65.29, 11.3, 1, () => hall(0, 7.5, 0, 21.95, 2));
      elevation(65.29, 18.8, 2, () => hall(0, 4.99, 0, 21.95, 1));
      hip(60.17, 65.7, 10.9, 19.21, 22.34, 24.95, 2.29, 2.4);
    }
    aisle(west,stack);
    carriage(!west);
    northernEnd(west,stack);
    bayRoom(west);
  }
  // Stair hall behind the chamber. Both side courts remain open up
  // to the narrow centre link, as in the civic footprint.
  for (const s of sides) {

    elevation(16.76*s,s<0?52.57:32.487,s>0?1:3,()=>hall(0,20.083,0,24.869,5));
    elevation(0,52.57,2,()=>hall(s<0?-16.76:6.208,s<0?-5.307:16.76,0,24.739,3));
    elevation(0,51.98,2,()=>hall(s<0?-5.307:3.614,s<0?-3.614:6.208,0,19.644,1));
  }
  elevation(0,51.98,2,()=>{
    panel(-3.682,3.682,0,14.061,19.683);
    cornice(-3.724,3.724,0,19.127);
  });
  libraryLink();
  rearGrounds();
}
