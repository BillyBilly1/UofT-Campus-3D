import { furnish,livingBay,returnDepth,parlour } from '../spadina-north/room-fittings.js';
import { walmerBay, returnLight, bayInterior } from './north-infill.js';
import { studioLight } from '../spadina-north/court-entries.js';
import { roomLight } from './perimeter-detail.js';
// Interpreted street-facing joinery on the Walmer and Kendal returns. Each
// projection is mounted on its own mapped facet, including the two separate
// additions at the south end of Walmer. No change to the threshold axes.
import {
  v,
  Z,
  B,
  panel,
  archCourse,
  sash,
  oriel,
  gable,
  cream,
  bronze,
  timber,
  stone,
  band,
  sill,
  iron,
  moss,
  white,
  shingles,
  lead,
  rod,
} from '../spadina-north/parts.js';
import { apron, bracket, fanlight, coursedPlinth } from '../spadina-north/joinery.js';
import { frontBed } from '../spadina-north/verandah.js';
import { reach } from '../spadina-north/walks.js';

// trim, front gable position and width, sash head, bay depth, apron finish
const profiles = {
  357500: [cream, 0.25, 3.61, 'bow', 0.75, timber],
  357672: [bronze, 0.17, 3.53, 'segment', 0.51, band],
  357900: [moss, 0.5, 3.63, 'pair', 0.77, cream],
  357818: [white, 0.747, 3.04, 'lancet', 0.57, moss],
  357590: [sill, 0.25, 3.16, 'pair', 0.69, timber],
  357804: [timber, 0.233, 3.46, 'segment', 0.746, band],
  357808: [cream, 0.721, 3.552, 'lancet', 0, band],
  358469: [iron, 0, 0, 'factory', 0, stone],
  357649: [timber, 0.29, 2.81, 'segment', 0.588, cream],
  359989: [cream, 0.826, 2.24, 'pair', 0.44, bronze],
  357633: [moss, 0.21, 3.62, 'segment', 0.419, sill],
  357953: [bronze, 0, 0, 'factory', 0, stone],
  357562: [white, 0.231, 3.04, 'pair', 0, stone],
  357971: [cream, 0.816, 3.14, 'lancet', 0.712, timber],
  357787: [moss, 0.284, 3.41, 'pair', 0.384, cream],
  357998: [bronze, 0.5, 3.25, 'segment', 0.749, band],
  357980: [sill, 0.777, 2.97, 'pair', 0, stone],
  357976: [timber, 0.24, 3.662, 'bow', 0.802, stone],
  357731: [cream, 0.255, 3.961, 'segment', 0, stone],
  359987: [moss, 0, 0, 'pair', 0.489, cream],
  357949: [cream, 0, 0, 'factory', 0, stone],
  357993: [timber, 0.5, 3.68, 'bow', 0.361, stone],
  357835: [iron, 0, 0, 'factory', 0, stone],
  357789: [white, 0.614, 2.671, 'segment', 0.341, band],
  357849: [timber, 0, 0, 'pair', 0.511, stone],
  356021: [bronze, 0, 0, 'pair', 0.71, stone],
  356049: [cream, 0, 0, 'segment', 0, band],
  356047: [sill, 0, 0, 'pair', 0, stone],
};

export function outerWall(id, ring, i, main, w, h, wall) {
  const [t, frac, span, form] = profiles[id];
  const a = v(...ring[i]),
    u = v(...ring[(i + 1) % ring.length])
      .sub(a)
      .unit(),
    k = Z.cross(u);
  if (id === 357849 && main) {
    // Opaque attic cheeks close around the sloping north roof.
    gable(w * 0.24, -0.126, h - 0.127, w * 0.471, 1.91, 5.11, wall, shingles, iron);
    gable(w * 0.753, -0.134, h - 0.139, w * 0.459, 1.822, 5.031, wall, shingles, cream);
  }
  if (span && w > 2.24 && (main || id === 357731 || id === 357590)) {
    const width = Math.min(span, w * 0.954);
    const x = Math.max(width * 0.5, Math.min(w - width * 0.5, w * frac));
    gable(x, -0.113, h - 0.046, width, width * (form === 'lancet' ? 0.732 : 0.592), 3.19, wall, shingles, t);
  }
  B(-0.043, -0.188, h - 0.204, w + 0.043, 0.09, h - 0.077, t);
  B(-0.075, -0.216, h - 0.071, w + 0.075, 0.109, h + 0.026, lead);
  if (form !== 'factory') {
    for (let x = 0.173; x < w - 0.09; x += form === 'segment' ? 0.395 : 0.574)
      bracket(x, -0.018, h - 0.221, 0.091, 0.197, t);
    if(id===357993&&main){
      const x=w-.143;
      rod(v(x,-.198,.349),v(x,-.198,h-.116),.059,white,8);
      rod(v(x,-.197,.364),v(x,-.467,.159),.061,white,8);
      for(let z=.637;z<h-.233;z+=1.54){
        B(x-.027,-.191,z,x+.027,.051,z+.057,band);
        rod(v(x,-.197,z),v(x,-.197,z+.049),.068,sill,8);
      }
    }else rod(v(w - 0.073, -0.108, 0.246), v(w - 0.073, -0.108, h - 0.137), 0.043, bronze, 5);
    B(0.01, -0.099, 0.098, w - 0.01, 0.025, 0.231, band);
  }
  return { a, u, k, id, edge:i };
}
export function outerLight(id, frame, a, b, lo, hi, c, m, j, last) {
  const [trim, , , form, depth, fill] = profiles[id];
  const order={
    357804:{0:['B','VS'],2:['T','L']},
    357818:{2:['TN','HR'],4:['','V']},
    357900:{5:['N','V'],7:['-T','LR']},
    357993:{5:['-B','VRS']},
    357998:{2:['BT','HLV']},
    359989:{0:['-NT','RSV']},
    357590:{1:['T-','VS'],15:['-B','LR'],17:['NR','SV']},
    357649:{0:['-N','SL'],2:['TB','VR'],4:['R-','HV']},
    357672:{9:['B','L'],11:['TR-','SVR'],13:['N','H']},
    357949:{1:['B-T','VRS'],2:['TRNL','HSLV']},
    357953:{3:['-T','BV']},
    358469:{0:['-------','VLSRTHV','RSVLSRH']},
  }[id]?.[frame.edge]?.[j]?.[Math.round(a/(b-a))];
  const t = id===357993 && a<2.6 ? white : id === 357849 ? (a < 5 ? iron : cream) : trim;
  const x = (a + b) * 0.5,
    width = b - a,
    gap = hi - lo;
  const projecting = c === 'b' && !(id === 357849 && j === 2) && depth > 0.1 && width > 1.81;
  const factory = form === 'factory';
  const r = Math.min(
    width * (projecting ? 0.415 : 0.363),
    projecting ? 1.557 : factory ? 1.443 : form === 'lancet' ? 0.79 : j ? 0.872 : 1.104,
  );
  const l = x - r,
    u = x + r;
  const base = lo + gap * (factory ? 0.127 : j ? 0.239 : 0.271);
  const head = hi - Math.min(0.692, gap * (form === 'segment' || form === 'lancet' ? 0.22 : 0.166));
  const arch = (form === 'segment' || form === 'lancet') && gap > 2.61;
  if(id===357993&&frame.edge===5&&j===1){
    // Three cells below. Two pairs of real upstairs openings, with
    // independent light wells and a narrow brick mullion between each.
    if(a!==0)return;
    const w=width*3;
    let cursor=0;
    for(const [k,centre]of [.251,.742].entries()){
      const t=k?timber:white;
      for(const [n,offset]of [-.609,.609].entries()){
        const a=w*centre+offset-.51,b=a+1.02;
        panel(cursor,a,0,lo,hi,m);
        panel(a,b,0,lo,base,m);panel(a,b,0,head,hi,m);
        sash(a,b,0,base,head,1,t,true,1.433);
        furnish((k?'BR':'VS')[n],a,b,0,base,head,1.433);
        cursor=b;
      }
      B(w*centre-1.232,-.179,base-.167,w*centre+1.243,.024,base-.062,sill);
      B(w*centre-1.197,-.106,head+.052,w*centre+1.199,.077,head+.158,k?band:cream);
    }
    panel(cursor,w,0,lo,hi,m);
    return;
  }
  const row = width > 3.717 && factory ? 3 : r > 0.69 ? 2 : 1;
  panel(a, l, 0, lo, hi, m);
  panel(u, b, 0, lo, hi, m);
  panel(l, u, 0, lo, base, m);
  if (!j) {
    const mid = frame.a.add(frame.u.scale(x));
    const d = reach(mid, frame.k, 14)?.d;
    if (d && !factory && id !== 357787)
      frontBed(frame, a, b, d, t, frame.k, frame.u, fill === stone ? 'stone' : '');
    if (base > 0.541 && !projecting) {
      coursedPlinth(a + 0.021, b - 0.021, -0.022, 0.156, Math.min(0.548, base - 0.118), band, 2);
      B(a, -0.126, 0.476, b, 0.041, 0.544, sill);
    }
  }
  if (!j && !projecting && id !== 357787 && id !== 357835) studioLight(id, x, l, u, base, head);
  if (j || !(id === 357835 || id === 358469 || id === 357787))
    roomLight(id, l, u, base, head, t, j, projecting, depth);
  if (projecting) {
    panel(l, u, 0, head, hi, m);
    if (!j && (id === 357976 || id === 359987 || id === 357849)) walmerBay(id, x, base, head, r, depth, t);
    else {
      const room=returnDepth(id,order,j)??0;
      oriel(x, 0, base, head, r, depth, t,room);
      if(!room)bayInterior(x, r, base, head);
      livingBay(order,x,0,base,head,r,depth,t,room);
    }
    apron(x, r, depth, j ? lo : 0.173, base, j ? fill : band, t);
    apron(x, r, depth, head, hi, fill, t);
    if (last || (id === 357849 && j === 1))
      B(x - r * 0.724, -depth - 0.075, hi - 0.097, x + r * 0.724, 0.061, hi + 0.031, t);
    return;
  }
  if (arch) fanlight(x, r, head, 0.224, hi, m, t, 0.186, form === 'lancet' ? 5 : 3);
  else panel(l, u, 0, head, hi, m);
  if (id === 358469 && j > 0) {
    // Three addresses share the same long footprint. Stop the trim at
    // each party line instead of carrying a single mullion grid across it.
    const m = x < 8 ? band : x < 15 ? timber : iron;
    for (const q of [l, u]) B(q - 0.037, -0.104, base - 0.072, q + 0.041, 0.028, head + 0.106, m);
    B(l - 0.08, -0.142, head + 0.069, u + 0.085, 0.022, head + 0.185, m);
    if (x > 8 && x < 15) {
      B(l - 0.089, -0.312, base - 0.076, u + 0.091, 0.021, base + 0.01, sill);
      B(l - 0.047, -0.302, base + 0.602, u + 0.047, -0.237, base + 0.651, iron);
      for (let q = l; q < u + 0.054; q += 0.171) panel(q - 0.012, q + 0.013, -0.277, base, base + 0.614, iron);
    } else {
      const blinds = x < 8 ? (j === 1 ? 0.214 : 0.545) : j === 2 ? 0.177 : 0.377;
      panel(l + 0.085, u - 0.087, 0.348, head - blinds, head - 0.079, cream);
    }
  }
  if (id === 357835 && j) {
    const centre = x > 7.2 && x < 11.1;
    const material = centre ? timber : x < 7.2 ? cream : iron;
    const l2 = centre ? l + 0.686 : l + 0.055,
      r2 = centre ? u - 0.69 : u - 0.051;
    panel(l, l2, 0, base, head, m);
    panel(r2, u, 0, base, head, m);
    panel(l2, r2, 0, base, base + (centre ? 0.324 : 0.212), m);
    sash(
      l2,
      r2,
      0,
      base + (centre ? 0.324 : 0.212),
      head,
      centre ? 1 : x < 4 || x > 14 ? 3 : 2,
      material,
      true,
    );
    furnish(x<4?'N':x<7.2?'S':x<11.1?'R':x<14?'H':'L',l2,r2,0,base+(centre?.324:.212),head,1.24);
    if (x < 4 || (x > 11.1 && x < 14)) {
      B(l2 + 0.086, 0.354, head - (x < 4 ? 0.404 : 0.826), r2 - 0.052, 0.412, head - 0.032, sill);
      B(
        l2 + 0.059,
        0.302,
        head - (x < 4 ? 0.444 : 0.856),
        r2 - 0.043,
        0.441,
        head - (x < 4 ? 0.398 : 0.812),
        timber,
      );
    } else if (centre) archCourse(x, -0.04, head + 0.083, (r2 - l2) * 0.54, 0.143, 0.093, cream, 9);
    return;
  }
  if (j || !returnLight(id, l, u, base, head, t, frame)) {
    const d=returnDepth(id,order,j)??1.24;
    sash(l, u, 0, base, head, row, t, true,d);
    parlour(id,order,l,u,base,head,d);
  } else if(order&&order!=='-')furnish(order,l,u,0,base,head,1.24);
  if(id===357949&&!j){
    B(l+.093,.782,base+.014,l+.148,1.21,head,stone);
    B(l-.084,-.16,base-.092,u+.081,.024,base-.021,sill);
  }
  if(id===357953) {
    B(x-.042,.021,base,x+.038,.102,head,bronze);
    B(l-.098,-.171,base-.13,u+.082,.079,base-.051,sill);
  }
  if (arch) archCourse(x, -0.042, head, r + 0.016, 0.229, 0.145, form === 'lancet' ? sill : band, 9);
  else if (!factory) {
    B(l - 0.091, -0.083, head + 0.078, u + 0.091, 0.076, head + 0.207, sill);
    for (const p of [l, u]) B(p - 0.081, -0.097, head + 0.059, p + 0.081, 0.02, head + 0.235, band);
  } else if (j || id !== 358469)
    for (const f of [0.293, 0.781])
      panel(l, u, 0.054, base + f * (head - base), base + f * (head - base) + 0.043, t);
}
