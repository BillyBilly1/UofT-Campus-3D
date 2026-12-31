// Street-facing additions documented in the Madison inventory. Frontage
// dimensions come from the CURRENT facet, not the house bounding rectangle.
import { B, v, panel, rod, gable, glazing, iron, lead, cream, stone, sill, white, band, soil } from './parts.js';
import { bracket, hood } from './joinery.js';
import { species, shrub } from './gardens-detail.js';
export function railing(l, r, y, z, trim) {
  if (r - l < 0.084) return;
  for (const u of [z + 0.117, z + 0.814]) B(l, y - 0.039, u, r, y + 0.039, u + 0.071, trim);
  const n = Math.ceil((r - l) / 0.156);
  for (let j = 1; j < n; j++) {
    const u = l + (j * (r - l)) / n;
    panel(u - 0.027, u + 0.027, y - 0.023, z + 0.18, z + 0.823, trim);
    panel(u - 0.041, u + 0.041, y - 0.026, z + 0.337, z + 0.49, trim);
  }
  for (const u of [l, r]) {
    B(u - 0.056, y - 0.054, z, u + 0.056, y + 0.054, z + 0.896, trim);
    B(u - 0.084, y - 0.087, z + 0.891, u + 0.084, y + 0.087, z + 0.959, trim);
  }
}
export function verandah(x, left, right, z, d, step, trim, roof, note) {
  const l = Math.max(left + 0.044, x - 3.94),
    r = Math.min(right - 0.044, x + 3.94);
  const double = note.includes('double'),
    column = note.includes('Tuscan');
  const top = z + step - 0.168,
    deep = -d + 0.089;
  if (r - l < 1.21) return;
  B(l, -d, z - 0.116, r, 0.037, z, stone);
  B(l, deep - 0.059, top - 0.156, r, 0.069, top, trim);
  for (const u of [l + 0.125, r - 0.125]) {
    B(u - 0.145, deep - 0.097, 0.13, u + 0.145, deep + 0.145, z + 0.32, band);
    B(u - 0.163, deep - 0.115, z + 0.311, u + 0.163, deep + 0.156, z + 0.41, sill);
    if (column) rod(v(u, deep, z + 0.369), v(u, deep, top - 0.127), 0.118, trim, 8, 0.092);
    else B(u - 0.082, deep - 0.09, z + 0.386, u + 0.082, deep + 0.086, top - 0.097, trim);
    for (const q of [z + 0.393, top - 0.358, top - 0.252])
      B(u - 0.127, deep - 0.12, q, u + 0.127, deep + 0.12, q + 0.089, trim);
    if (double) B(u - 0.056, deep - 0.06, top, u + 0.056, deep + 0.062, top + step - 0.164, trim);
    bracket(u, deep + 0.19, top - 0.123, 0.154, 0.394, trim);
  }
  if (double) {
    B(l, deep - 0.16, top - 0.068, r, 0.014, top + 0.061, trim);
    railing(l + 0.122, r - 0.122, deep, top + 0.059, trim);
    B(l, deep - 0.139, top + step - 0.241, r, 0, top + step - 0.113, trim);
  }
  railing(l + 0.118, x - 0.912, deep, z, trim);
  railing(x + 0.912, r - 0.118, deep, z, trim);
  if (note.includes('curved')) {
    hood(
      x,
      deep - 0.09,
      top - 0.342,
      Math.min(1.13, (r - l) * 0.421),
      0.393,
      [
        [0, 0.023],
        [0.11, 0.048, trim],
        [0.173, 0.11, cream],
        [0.227, 0.088, lead],
      ],
      17,
    );
  } else if (note.includes('pedimented')) {
    gable(x, deep - 0.235, top - 0.077, Math.min(3.84, r - l + 0.117), 0.829, d + 0.322, trim, roof, trim, false);
  } else if (!double) {
    B(l - 0.047, deep - 0.176, top - 0.031, r + 0.047, 0.045, top + 0.059, lead);
    for (let u = l + 0.103; u < r - 0.07; u += 0.249)
      panel(u, u + 0.051, deep - 0.087, top - 0.191, top - 0.053, cream);
  }
}
export function balconies(w, h, n, step, trim) {
  for (let i = 1; i < n; i++) {
    const z = h - (n - i) * step;
    B(0.08, -1.157, z - 0.14, w - 0.08, 0.053, z, band);
    for (const u of [0.093, w - 0.093]) {
      B(u - 0.046, -1.123, z, u + 0.046, 0.023, z + 1.05, iron);
      B(u - 0.046, -1.151, z + 1.051, u + 0.046, 0.024, z + 1.113, trim);
    }
    for (const u of [z + 0.133, z + 1.057]) B(0.071, -1.178, u, w - 0.071, -1.104, u + 0.064, trim);
    panel(0.087, w - 0.087, -1.123, z + 0.143, z + 1.076, glazing(-8));
    for (let x = 0.122; x < w; x += 1.44) B(x - 0.032, -1.145, z + 0.059, x + 0.032, -1.073, z + 1.059, trim);
  }
}
export function steppedParapet(w, h, m, t) {
  const centre = w * 0.5;
  for (let i = 0; i < 5; i++) {
    const half = w * (0.493 - 0.084 * i);
    const z = h - 0.103 + 0.349 * i;
    B(centre - half, -0.063, z, centre + half, 0.286, z + 0.371, m);
    B(centre - half - 0.032, -0.109, z + 0.32, centre + half + 0.032, 0.323, z + 0.409, sill);
  }
  for (const s of [-1, 1]) {
    const x = centre + s * w * 0.112,
      dx = w * 0.094;
    B(x - dx, -0.139, h + 0.109, x + dx, -0.016, h + 1.088, t);
    panel(x - dx + 0.058, x + dx - 0.058, -0.154, h + 0.174, h + 1.017, glazing(-7));
    panel(x - dx, x + dx, -0.167, h + 0.622, h + 0.682, t);
  }
}
// Low beds are open on the approach side. Every stem is registered as a
// shared instance with the landscape worker, in world coordinates.
export function frontBed(r, l, b, deep, trim, into, dir, note = '') {
  if (deep < 3.36 || deep > 14.1 || b - l < 1.67 || Math.abs(dir.y) < 0.978) return;
  // Local non-paved area at individual wall runs. One long bed never
  // continues through the intervening front steps. Keep its outside
  // edge inside the original planting strip.
  if([356992,357333,359820].includes(r.id))return;
  const strips={
    357758:['s--r','-m','br'],357154:['mb','-r-','s'],357320:['r-b'],359828:['m-s','r'],
    357751:['ms'],357072:{3:'r'},357407:['-sm'],
    359817:{2:'--rb'},357641:['s-mb'],357892:['-mb'],357393:['-rs'],359970:['-br'],
    359857:['-b-'],357257:['-b'],356992:{1:'msb'},357088:{1:'srm'},
    357086:['r---s-'],357104:['m-s-b'],357207:{1:'bm'},357783:{1:'s',3:'b'},
    356981:['-','s','b-m'],359830:['s-','mb'],359826:['m','s','b'],
    359854:['bs','r'],357253:['smr'],357620:['mb-srr'],357786:['m','br'],
    357590:{1:'s',15:'-r',17:'-b'},357649:{0:'-b',2:'mr',4:'-'},
    359831:['b-r'],357168:{1:'bm'},357398:['sr'],359853:['s-br','m'],
    359848:['brs'],357172:['-r','mb'],357973:['sr'],357597:['mb','-r','s'],
    357010:['r','bms','s'],357189:['-rb'],359990:['bm','s'],359991:['s','m','r','-b'],
    357718:{6:'mrs',7:'b',11:'s'},357665:['-s-b-'],357497:['m','-','s','r-b'],
    357914:['-bm'],357926:['-sr'],357512:['s','mb'],357523:['brs-m'],
    357561:['mb--rs'],357675:['-sbm-r'],359964:['mb--sr'],357610:['-bms--'],
    357602:['sr---m'],357518:['s-bm','-r'],359971:['rb','--mss'],357788:['-br'],
  }[r.id];
  const order=strips?.[r.edge??r.i??r.ordinal]?.[Math.round(l/(b-l))];
  const width = b - l,
    y = deep - (order==='b'?1.46:order==='m'?1.27:1.042);
  const a = l + (order==='m'?.513:.296),
    c = b - (order==='r'?.566:.292);
  if (c - a < 0.64) return;
  // A deliberate gap only on the surveyed frontages edited here.
  if(order==='-'&&[356981,359830,357590,357649,357758,357154,357320,359828,357086,359857,357665,357407].includes(r.id))return;
  if(r.id===357649&&order){
    // 115–117 Kendal. A continuous lawn under the central crown on the
    // summer ortho. Planting detail inferred; keep both outer paths clear.
    const plant=(frac,offset,type,reach,height,z)=>{
      const p=r.a.add(dir.scale(a+(c-a)*frac)).sub(into.scale(y+offset));
      shrub(p.x,p.y,species[type],reach,height,z,frac*4.92+l);
    };
    if(order==='b'){
      B(a,-y-.492,.139,c,-y+.472,.202,soil);
      B(a+.21,-y-.548,.153,c+.041,-y-.446,.269,stone);
      B(c-.038,-y-.465,.152,c+.041,-y+.487,.241,band);
      B(a-.019,-y+.421,.147,c-.042,-y+.487,.231,stone);
      B(a-.058,-y-.462,.148,a+.042,-y+.432,.232,band);
      plant(.261,-.051,'Hydrangea',1.118,1.174,.202);
      plant(.59,.241,'Hosta',.732,.659,.202);
      plant(.819,-.154,'Box',.65,.912,.202);
      plant(.117,.342,'Lily',.461,.724,.202);
    }else if(order==='m'){
      B(a-.061,-y-.308,.146,c,-y+.451,.191,soil);
      B(a+.22,-y+.439,.144,c-.147,-y+.693,.189,soil);
      plant(.248,.04,'Spirea',.813,.886,.191);
      plant(.613,-.147,'Sedge',.636,.616,.191);
      plant(.781,.255,'Violet',.583,.781,.191);
    }else{
      B(a,-y-.448,.139,c,-y+.486,.327,soil);
      B(a-.073,-y-.525,.136,c+.064,-y-.419,.371,band);
      for(const q of [a,c])B(q-.059,-y-.432,.134,q+.058,-y+.52,.359,stone);
      B(a-.018,-y+.44,.144,c+.017,-y+.524,.339,band);
      for (const x of [a,c])
        B(x-.077,-y-.551,.357,x+.077,-y-.408,.411,sill);
      plant(.224,-.064,'Yew',.722,1.23,.327);
      plant(.55,.181,'Striped',.743,.638,.327);
      plant(.791,-.214,'Hosta',.623,.681,.327);
      plant(.173,.251,'Violet',.395,.47,.327);
    }
    return;
  }
  if(order&&order!=='-'){
    const broad=order==='b'||order==='s';
    const d=order==='b'?.602:order==='m'?.306:.393;
    const top=order==='r'?.342:.199;
    const z=.139;
    B(a,-y-d,z,c,-y+d,top,soil);
    if(order==='r'||order==='b'){
      B(a-.047,-y-d-.037,.145,c+.047,-y-d+.038,top+.035,stone);
      for(const q of [a,c])B(q-.043,-y-d,.144,q+.043,-y+d,top+.049,band);
      B(a,-y+d-.039,.145,c,-y+d+.037,top+.011,stone);
    }else{
      const count=order==='m'?2:4;
      for(let j=0;j<count;j++){
        const u=a+(c-a)*j/count;
        B(u,-y-d-.047,.155,u+(c-a)/count-.01,-y-d+.068,.236,j===0?sill:band);
      }
    }
    const stems={
      b:[[.233,.242,'Sedge',.77],[.615,-.153,'Hydrangea',1.082],[.816,.236,'Hosta',.614]],
      m:[[.285,.089,'Violet',.533],[.618,-.067,'Hosta',.832]],
      s:[[.186,-.162,'Spirea',.973],[.514,.147,'Striped',.794],[.782,-.112,'Lily',.583]],
      r:[[.31,-.139,'Box',.911],[.769,.056,'Violet',.69]],
    }[order];
    for(const [f,h,k,s] of stems){
      const p=r.a.add(dir.scale(a+(c-a)*f)).sub(into.scale(y+h));
      shrub(p.x,p.y,species[k],Math.min(s,(c-a)*(broad?.418:.534)),s,top,.93+l+f);
    }
    return;
  }
  B(a, -y - 0.396, 0.139, c, -y + 0.401, 0.182, soil);
  const kind = note.includes('stone')
    ? species.Hosta
    : trim === white
      ? species.Hydrangea
      : trim === cream
        ? species.Spirea
        : species.Yew;
  // Use the surveyed planting strip, keep the paved walks at each
  // end free. Frontage offsets are local to each individual window.
  const rows={
    357590:[[.23,-.07,species.Spirea,.88,.704],[.72,.12,species.Hosta,.82,.641]],
    357649:[[.2,.083,species.Hosta,.7,.621],[.51,-.07,species.Lily,.61,.878],[.811,.091,species.Box,.66,.737]],
    359820:[[.26,.049,species.Hydrangea,.929,.735],[.699,-.127,species.Sedge,.878,.784]],
    357253:[[.194,-.1,species.Box,.86,.778],[.61,.114,species.Spirea,1.03,.863]],
    359830:[[.263,.026,species.Hosta,.716,.768],[.713,-.131,species.Box,1.025,.951]],
    356981:[[.194,.069,species.Lily,.61,.654],[.627,-.057,species.Hydrangea,.96,.917]],
    357088:[[.213,-.094,species.Spirea,.872,.832],[.704,.084,species.Hosta,.651,.589]],
    357675:[[.318,-.029,species.Sedge,.854,.623],[.78,.071,species.Spirea,.727,.519]],
    357502:[[.232,.114,species.Box,.711,.669],[.619,-.09,species.Hosta,.914,.552]],
  }[r.id];
  if(rows){
    const flipped=(r.edge===2||r.i===14||r.ordinal===2||l>2.7);
    const pad=flipped?.116:.052;
    for(const q of [a,c]) B(q-.028,-y-.417,.146,q+.028,-y+.413,.197+pad,stone);
    B(a,-y-.446,.136,c,-y-.391,.217+pad,band);
    for(const [frac,d,k,width,height] of rows){
      const p=r.a.add(dir.scale(a+(flipped?1-frac:frac)*(c-a))).sub(into.scale(y+d));
      shrub(p.x,p.y,k,Math.min(width,(c-a)*.581),height*(flipped?.832:1),.183,frac*3.2+l);
    }
    return;
  }
  const n = Math.max(1, Math.round((c - a) / 1.034));
  for (let i = 0; i < n; i++) {
    const p = r.a.add(dir.scale(a + ((i + 0.5) * (c - a)) / n)).sub(into.scale(y));
    shrub(p.x, p.y, kind, Math.min(1.04, (c - a) / n), kind === species.Yew ? 0.926 : 0.831);
  }
  if (width > 3.2 && note.includes('stone')) {
    B(a - 0.086, -y - 0.546, 0.127, c + 0.086, -y - 0.399, 0.371, stone);
    B(a - 0.099, -y - 0.57, 0.344, c + 0.099, -y - 0.372, 0.417, sill);
    for (const u of [a, c]) B(u - 0.117, -y - 0.59, 0.111, u + 0.117, -y - 0.31, 0.624, band);
  }
}
