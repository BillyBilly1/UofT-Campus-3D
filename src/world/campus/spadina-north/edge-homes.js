import { walmerCaps, northEntry, northEntryPath } from './walmer-caps.js';
import { carriageLeaf } from './coach-house.js';
import { openingStyle, livingBay, houseHardware, returnDepth, parlour } from './room-fittings.js';
import { shortRun, courtGarden, lowtherRear } from './court-entries.js';
import { corner70, westYards, walmerPorch, kendalBands, angledKendal, walmerSash } from './west-walmer.js';
import { edgeDeck } from './streetside.js';
import { kendalFlight, surround, cutHead, westBed } from './edge-carpentry.js';
import { madison } from './madison.js';
import { pitched } from './roofs.js';
import { side, residence } from './houses.js';
import { connection, reach } from './walks.js';
import { apron } from './joinery.js';
import {
  B,
  X,
  Y,
  Z,
  v,
  panel,
  perimeter,
  plate,
  oriel,
  gable,
  sash,
  entrance,
  stoop,
  archCourse,
  clay,
  redbrick, white,
  russet,
  plum,
  ochre,
  buff,
  salmon,
  soil,
  stone,
  cream,
  lead,
  moss,
  timber,
  band,iron,
  sill,
  shingles,
  roofBrown,
} from './parts.js';
import { block } from '../../../engine/geometry/context.js';

// One string per Massing ID, in survey order. These are interpreted elevations,
// not a survey of individual window openings. Each slash changes wall plane.
// b oriel, t paired sash, s single, p columned entry, d plain door, g carriage
// opening. Uppercase marks a front gable over that bay.
const elevations = {
  357366: 'bt ggsdgg',
  357396: 'bt ggg/gg/d',
  359953: 'rt s/BDs',
  357761: 'km Ts/d/t/Bs',
  357108: 'rc ssBtsp/t',
  359855: 'km Bsp/t',
  357364: 'sc st/p',
  357449: 'rt s/d/B',
  359852: 'bm spT',
  357563: 'rm B/p/t',
  357725: 'ot TB/d',
  357986: 'bt dsB',
  357973: 'sc ts/d',
  357712: 'km Bsp/pT/s',
  358034: 'bc sBp',
  357523: 'rt tsbpt',
  357708: 'ot T/pp/B',
  357728: 'rm d/Bst',
  357879: 'sc pBs',
  359960: 'rc Bsp/ptB',
  357597: 'bc std/pT/s',
  357616: 'ct ssBpdsB',
  357680: 'rt BppT',
  357525: 'rc s/Bpsd/B',
  357623: 'om Tp/s/pTs/s',
  357513: 'pt t/p/Bt/Tp/s',
  359967: 'rc TdpB',
  357609: 'sc sd/T/pBs',
  357534: 'rm tpdbt',
  359959: 'bm p/Ts',
  357540: 'km BsdpsT',
  357561: 'rc TspptB',
  359966: 'pt Bd/s/pB',
  357575: 'ot Bp/t/dT',
  357560: 'sc s/B/pp/T/s',
  359961: 'rm BptpdB',
  357798: 'rc Bt/ps',
  357855: 'bt T/pB',
  357762: 'rc ptt',
  358022: 'kc pTs',
  357620: 'rc TBppBT',
  357601: 'bm BTdpstB',
  357741: 'ct Bptt',
  359811: 'km s/tBpTst/s',
  359990: 'rb Bt/s/d',
  357595: 'rt s/Bp/pT/st',
  357936: 'cc Bps',
  359984: 'rm Bsp',
  357564: 'rt Bp/Tsd/t',
  359991: 'ot B/t/p/dT',
  359985: 'bc sBt/pT',
  357506: 'rt t/p/sttdts/s/t',
  357896: 'rc pTt',
  359988: 'bc Bsp/ps/T',
  357965: 'om Tps',
  357596: 'rc Bs/d/pBT',
  359986: 'km p/Bs',
  359992: 'st sT/pB',
  357615: 'bt Bp/pT/t/s',
  357957: 'rc pTs',
  359993: 'pm Bt/d/s',
  358004: 'sc t/p',
  357786: 'bt p/Ts',
  357982: 'rc p/B',
  357791: 'rt T/p/B',
  357987: 'om d/sB',
  357765: 'rm Bs/p',
  357711: 'ct s/d/B/t',
  357763: 'pc Tps',
  357806: 'rc s/p/Ts',
  357788: 'rc pBT',
};
const brick = { r: redbrick, b: buff, c: clay, p: plum, k: russet, o: ochre, s: salmon };
const wood = { m: moss, t: timber, c: cream, b: band };
const dot = (a, b) => a.x * b.x + a.y * b.y;
const axes = { W: Y.scale(-1), E: Y, S: X, N: X.scale(-1) };
function survey([id, h, name, d, p]) {
  const u = axes[d],
    k = Z.cross(u),
    near = Math.min(...p.map((a) => dot(v(...a), k)));
  const runs = [];
  for (const [j, q] of p.entries()) {
    const a = v(...q),
      e = v(...p[(j + 1) % p.length]).sub(a);
    if (e.len() > 1.2 && dot(e.unit(), u) > 0.75 && dot(a, k) < near + 5)
      runs.push({ id, j, a, u: e.unit(), k: Z.cross(e.unit()), x: dot(a, u) });
  }
  runs.sort((a, b) => a.x - b.x);
  const [m, bays] = elevations[id].split(' '),
    parts = bays.split('/');
  if (parts.length !== runs.length) throw Error('Check frontage ' + id + ' ' + name);
  runs.forEach((r, i) => {r.cells=parts[i];r.ordinal=i;});
  return { runs, m: brick[m[0]], t: wood[m[1]], roof: m[1] === 't' ? roofBrown : shingles };
}
function entry(r, x, w, z, h, c, t, name) {
  const a = r.a.add(r.u.scale(x)),
    width = Math.min(w - 0.08, 1.85);
  const d = c === 'p' ? 1.21 : 0.77,
    n = Math.max(2, Math.round((z - 0.16) / 0.18));
  if (r.id===357762) {
    entrance(x,0,z,1.27,Math.min(2.39,h-.21),white,name,114);
  } else if (
    !shortRun(r, x, w, z, h, name) &&
    !walmerPorch(r.id, x, w, z, h, name) &&
    !surround(r.id, x, d, w, h, z, t, name, c === 'p')
  )
    entrance(x, 0, z, Math.min(w * 0.7, 1.27), Math.min(2.39, h - 0.21), t, name,
      [357708,357540,357762,357595,358022,357724].includes(r.id)?parseInt(name,10):0);
  houseHardware(r.id,x,Math.min(w*.35,.635),z,z+Math.min(2.39,h-.21),name);
  if(r.id===357788)kendalFlight(x,d,width,n,z,h);
  else stoop(x, -d, width, d, n, z, stone);
  if (c === 'p' && ![357788, 357762, 357560, 359960, 357680, 359967, 359961, 357615, 357896, 357806].includes(r.id)) {
    const e = z + Math.min(h - 0.16, 2.53);
    B(x - width * 0.56, -d - 0.154, e, x + width * 0.56, 0.03, e + 0.147, t);
    B(x - width * 0.61, -d - 0.189, e + 0.147, x + width * 0.61, 0.07, e + 0.223, lead);
    for (const j of [-1, 1]) {
      const ax = x + j * (width * 0.5 - 0.086);
      B(ax - 0.067, -d, z, ax + 0.067, -d + 0.145, e, t);
      for (const b of [z, e - 0.161]) B(ax - 0.115, -d - 0.046, b, ax + 0.115, -d + 0.19, b + 0.162, cream);
    }
  }
  const p = a.sub(r.u.scale(width * 0.48)).sub(r.k.scale(d + n * 0.287)),
    q = a.add(r.u.scale(width * 0.48));
  if ([357366,359990,357788,357762,357560,359953].includes(r.id)) {
    if (r.id===357560) {
      // 100/102 Walmer share an overhang, with one short divider and
      // two side piers. The two walks either side stay independent.
      const south=x<w;
      const pier=(u,l,h,radius)=>{
        const p=rLocal(u,l),q=rLocal(u,h);
        block(Math.min(p.x,q.x)-radius,Math.min(p.y,q.y)-radius,Math.max(p.x,q.x)+radius,Math.max(p.y,q.y)+radius);
      };
      const rLocal=(u,l)=>a.add(r.u.scale(u)).sub(r.k.scale(l));
      pier((south?-1:1)*(w*.5-.17),1.06,1.204,.148);
      if(south){
        pier(w*.5,.024,1.121,.07);
        pier(w*.5,1.148,1.196,.13);
      }
    }
    // The carriage entrance, paired steps and Kendal stoops. Keep
    // both railings solid without covering the central stair with a box.
    for(const sign of [-1,1]){
      const u=r.u.scale(sign*(width*.5-.08)),
        top=a.add(u),foot=top.sub(r.k.scale(d+n*.288+.055));
      if(r.id===357788){
        const base=top.sub(r.k.scale(d-.113));
        block(base.x-.156,base.y-.155,base.x+.156,base.y+.155);
      }
      block(Math.min(foot.x,top.x)-.031,Math.min(foot.y,top.y)-.031,
        Math.max(foot.x,top.x)+.031,Math.max(foot.y,top.y)+.031);
    }
  }else block(p.x, p.y, q.x, q.y);
  const start = d + n * 0.288;
  connection(r.id, r.a, r.k, x, Math.min(width * 0.86, 1.52), start - 0.042, 0.173);
}
function facade(r, w, h, n, m, t, roof, numbers) {
  if (r.id===357534) gable(w*.5,-.163,h,4.814,3.217,4.734,m,roof,t);
  const pitch = (h - 0.64) / n,
    step = w / r.cells.length,
    base = r.id===357788?.88:r.id === 357506 || r.id === 357523 ? 0.98 : Math.max(0.45, Math.min(0.98, 0.64 + pitch - 3.14));
  for (let i = 0; i < r.cells.length; i++) {
    const symbol = r.cells[i],
      c = symbol.toLowerCase(),
      x = step * (i + 0.5);
    if (!'dpg'.includes(c)) westBed(r, x, step, c === 'b');
    if (symbol !== c && step > 1.6 && h > 5.5) {
      const paired = [r.cells[i - 1], r.cells[i + 1]].some((s) => s && s === s.toUpperCase());
      const g = Math.min(step * (paired ? 0.904 : 0.963), 5.2);
      gable(x, -0.137, h, g, Math.min(g * 0.71, 2.88), 4.61, m, roof, t);
    }
    for (let j = 0; j < n; j++) {
      const door = j === 0 && 'dp'.includes(c),
        garage = !j && c === 'g';
      const z = j ? 0.64 + pitch * j : 0.085,
        top = 0.64 + pitch * (j + 1);
      const square=r.id===359953&&r.ordinal===1&&c==='s'&&!j;
      const lo = door ? base : garage ? 0.17 : square ? top-1.747:top - pitch * 0.752,
        hi = door ? lo + Math.min(2.39, top - lo - 0.21) : top - (square?.849:r.id===357788&&c!=='b'?1.138:.441);
      const radius = door
        ? Math.min(step * 0.35, 0.635)
        : j && r.id === 357615 && r.j === 3 && i === 0
          ? 0.443
          : j && r.id === 357615 && r.j === 5
            ? 1.197
            : garage
              ? step * 0.44
              : square?.449:Math.min(step * 0.355, c === 's' ? 0.523 : 1.03);
      const a = x - radius,
        b = x + radius;
      panel(x - step / 2, a, 0, z, top, m);
      panel(b, x + step / 2, 0, z, top, m);
      panel(a, b, 0, z, lo, m);
      if (door || garage || (c === 'b' && radius > 0.54)) panel(a, b, 0, hi, top, m);
      else cutHead(r.id, x, radius, lo, hi, top, m, t, j);
      if (door) entry(r, x, step, base, top - lo, c, t, numbers.shift() || '');
      else if(garage && r.id===357366)carriageLeaf(a,b,lo,hi,i);
      else if (garage) {
        panel(a, b, 0.015, lo, hi, timber);
        for (let u = lo + 0.15; u < hi; u += 0.35) panel(a, b, -0.018, u, u + 0.044, t);
      } else if (c === 'b' && radius > 0.54) {
        const style=openingStyle(r.id,r.ordinal,i,j);
        const room=style?(returnDepth(r.id,style,j)??(j?1.524:1.919)):0;
        oriel(x, 0.001, lo, hi, radius, 0.53, t,room,r.id===357560||r.id===359953);
        livingBay(style,x,.001,lo,hi,radius,.53,t,room);
        if(!j&&[357725,359966,357525,357561,359960,359953].includes(r.id)){
          const y=-.529;
          for(const q of [-.26,.26])B(x+q*radius-.024,y-.049,.26,x+q*radius+.024,y+.013,lo-.087,t);
          B(x-.688*radius,y-.061,.2,x+.688*radius,y+.009,.265,sill);
        }
        apron(x, radius, 0.529, j ? z - 0.441 : 0.166, lo, j ? m : band, t);
        if (j === n - 1) apron(x, radius, 0.529, hi, top, m, t);
      } else {
        const style=openingStyle(r.id,r.ordinal,i,j);
        const d=returnDepth(r.id,style,j)??(j?.72:1.24);
        sash(a, b, 0, lo, hi, j && r.id === 357615 && r.j === 5 ? 3 : radius > 0.72 ? 2 : 1, t, !j,d);
        parlour(r.id,style,a,b,lo,hi,d);
        if(r.id===357601||r.id===357506)cornerApartments(r,i,j,a,b,lo,hi);
        if(square){
          const p=r.a.add(r.u.scale(w-.136)),q=p.sub(r.k.scale(.845));
          block(q.x-.11,q.y-.11,q.x+.11,q.y+.11);
        }
        if (!j) walmerSash(r.id, r.j, x, radius, lo, hi);
      }
    }
  }
  if(r.id===359953&&r.ordinal===1){
    // The glazed entry and the small right-hand light sit on the
    // projecting brick facet. Keep the left oriel and paired gables.
    const a=step+.061,z=.64+pitch-.316;
    B(a,-1.074,z-.237,w+.061,.037,z-.092,iron);
    B(a-.027,-1.138,z-.103,w+.088,.08,z-.024,lead);
    B(a-.043,-1.162,z-.166,w+.096,-1.077,z-.114,iron);
    for(const y of [-.839,-.141]){
      B(w-.228,y-.111,.166,w-.044,y+.113,z-.217,iron);
      B(w-.269,y-.137,.122,w-.012,y+.128,.384,stone);
      B(w-.263,y-.147,z-.348,w-.026,y+.144,z-.227,lead);
    }
    const q=step*.5;
    for(const dx of [-.383,-.186,.186,.383])B(q+dx-.008,-.474,1.67,q+dx+.008,-.441,3.187,iron);
    for(const h of [1.951,2.314,2.681,3.035])B(q-.501,-.477,h,q+.501,-.443,h+.018,iron);
  }
  if(r.id!==357762&&r.id!==357788)edgeDeck(r, w, h, n, t, m);
  B(-0.032, -0.149, h - 0.21, w + 0.031, 0.09, h - 0.061, t);
  B(-0.078, -0.233, h - 0.069, w + 0.069, 0.12, h + 0.056, sill);
}
export function edgeHome(row) {
  const [id, H, name, d, p] = row;
  if (madison[id]) return residence([id, H, name, p]);
  const { runs, m, t, roof } = survey(row);
  // 63–65 Kendal is the three-storey flat-roof apartment in the
  // 1913 view published by the City (backgroundfile-222526, p.31).
  const n = id === 357506 || id === 357523 ? 3 : H < 5 ? 1 : H < 10.65 ? 2 : 3;
  const h = id===357762 ? H : id === 357506 || id === 357523 ? H : Math.max(0.74 + 2.83 * n, H - (H > 8.3 ? 1.02 : 0.16));
  const numbers = name.match(/[0-9]+[A-Z]?/g) || [];
  if(id===357534) numbers[1]='92';
  if (d === 'W') numbers.reverse();
  if (numbers.length === 2 && (id === 358052 || id === 356922))
    numbers.splice(1, 0, String(+numbers[0] - 2), String(+numbers[0] - 4));
  perimeter(p, (w, i) => {
    const r = runs.find((a) => a.j === i);
    if (id === 357506) {
      if (i === 1 || i === 3 || i === 5 || i === 13) return angledKendal(w, h, m);
      kendalBands(i, w, h);
    }
    if (id===357534 && i===13) return northEntry(w,h,m,t);
    if (id === 359953 && i === 1) return lowtherRear(w, h, n, m, t);
    if (id === 357523 && i >= 12 && i <= 14) return corner70(w, h);
    if (id === 359993 && i >= 12 && i <= 19) {
      // Existing curved footprint. Glaze the alternating facets themselves,
      // not a second approximate cylindrical projection in front of them.
      if (i === 13 || i === 15 || i === 17 || i === 19) {
        const pitch = (h - 0.683) / n;
        panel(0, w, 0, 0.08, 0.683, band);
        for (let j = 0; j < n; j++) {
          const z = 0.683 + j * pitch,
            b = z + pitch;
          panel(0, w, 0, z, z + 0.493, m);
          panel(0, w, 0, b - 0.466, b, m);
          sash(0, w, 0, z + 0.493, b - 0.466, 1, t, true);
        }
      } else panel(0, w, 0, 0.09, h, m);
      for (let j = 0; j <= n; j++) {
        const z = 0.685 + ((h - 0.685) * j) / n;
        B(-0.069, -0.111, z - 0.124, w + 0.065, 0.03, z + 0.023, cream);
      }
      return;
    }
    if (r) return facade(r, w, h, n, m, t, roof, numbers);
    const a = v(...p[i]),
      delta = v(...p[(i + 1) % p.length]).sub(a);
    const front = reach(a.add(delta.scale(0.5)), Z.cross(delta.unit()), 16);
    side(w, h, n, m, false, !!front, t);
  });
  plate(p, h, id===357762?stone:roof);
  if(id===357762)perimeter(p,w=>{
    B(0,-.029,h-.089,w,.202,h+.176,m);
    B(-.014,-.078,h+.17,w+.013,.239,h+.251,sill);
  });
  westYards(id, h);
  courtGarden(id);
  if (id === 357506) {
    perimeter(p, (w, i) => {
      B(-0.011, -0.069, h - 0.031, w + 0.009, 0.167, h + 0.295, m);
      B(-0.091, -0.127, h + 0.267, w + 0.117, 0.193, h + 0.359, sill);
      if (i === 2 || i === 6 || i === 12) {
        B(0.014, -0.113, 3.463, w - 0.014, 0.017, 3.566, band);
        B(0.014, -0.141, 3.533, w - 0.014, 0.071, 3.584, sill);
      }
      if (i === 0 || i === 4) {
        for (const x of [0.062, w - 0.062]) B(x - 0.115, -0.167, h - 0.599, x + 0.115, 0.142, h + 0.421, m);
        B(-0.112, -0.179, h + 0.398, w + 0.112, 0.167, h + 0.553, stone);
      }
    });
  } else if (n > 1 && id!==357762) pitched(id, p, h, Math.min(2.61, H * 0.264), roof, m, t);
  if (id===357534) {
    walmerCaps(h);
    northEntryPath();
  }
}

// Separate the two Bernard houses and the curved wings of the Kendal
// building. Drapes, desks and books are inferred, inside the original
// sash (glass +.139, room depth .72 upstairs and 1.24 on the ground).
function cornerApartments(r,i,f,l,u,z,t){
  const kendal=r.id===357506, x=(l+u)*.5, w=u-l;
  const end=kendal?[[1,3,5,7],[0,4,6],[2,3,7]][f].includes(i):[[0,4,5],[1,3,4,7],[0,5,6]][f].includes(i);
  const amount=kendal?[[.18,.09,.45,.32,.56,.31],[.34,.21,.13,.14,.09,.36],[.11,.59,.23,.33,.18,.5]]
                     :[[.09,.13,0,0,.74,.27,.15],[.72,.61,.18,.23,.27,.32,.23],[.29,.076,.07,.21,.47,.53,.4]];
  const drop=amount[f][i]??[.18,.61,.32][f];
  if(f&&end&&drop<.43){
    const a=i%2?x:l+.052;
    B(a,.433,z+.19,a+w*.326,.681,z+.478,timber);
    for(let j=0;j<4;j++){
      const p=a+.019+w*j*.068;
      B(p,.412,z+.478,p+w*.047,.604,z+.604+.042*(j%3),j%2?stone:timber);
    }
  }
  if(end){
    const low=t-(t-z)*drop;
    if(drop>.08){
      panel(l+.043,u-.033,.381,low,t-.043,band);
      for(let h=t-.083;h>low+.046;h-=.09)panel(l+.048,u-.039,.368,h-.041,h+.034,cream);
    }
  }else{
    for(const s of [-1,1]){
      const p=x+s*(w*.5-.053), d=(.083+.162*drop)*w;
      for(let k=0;k<5;k++){
        const a=p-s*d*k/5,b=p-s*d*(k+1)/5;
        panel(Math.min(a,b),Math.max(a,b),.304+.038*(k%2),z+.026,t-.022,k%2?stone:cream);
      }
    }
  }
  if(f){
    if(drop<.32)B(l+.043,.48,z+.078,u-.043,.691,z+.192,stone);
    return;
  }
  B(l+.051,.536,z+.171,u-.039,1.045,z+.234,timber);
  if(end){
    for(let k=0;k<4;k++){
      const p=l+.119+(w-.262)*k/4;
      B(p,.571,z+.233,p+.112,.821,z+.443+.07*(k%3),[moss,redbrick,band,sill][k]);
    }
  }else{
    B(x-.089,.771,z+.228,x+.089,.921,z+.592,lead);
    B(x-.19,.645,z+.582,x+.203,.947,z+.799,cream);
  }
}
