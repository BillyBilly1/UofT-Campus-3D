// Additional inferred carpentry on the west side, read in conjunction with
// the survey-ordered bays in edge-homes. The code selects a porch treatment,
// glazing head and planting strip. Heights and depth follow each wall.
import {
  v, M, redbrick, glazing, tri, quad,
  B,
  panel,
  rod,
  inscription,
  archCourse,
  gable,
  timber,
  bronze,
  iron,
  brass,
  stone,
  band,
  cream,
  white,
  sill,
  lead,
  soil,
  shingles,
} from './parts.js';
import { bracket, hood, coursedPlinth, pairDoors, fanlight } from './joinery.js';
import { shrub, species } from './gardens-detail.js';
import { reach } from './walks.js';
import { railing } from './verandah.js';
// Door: c curved pediment, g pitched pediment, s dressed jamb, l lantern.
// Window: a segmental head, t leaded top lights, b paired console sill,
// k flat keystone. Garden: f fence, w raised wall, p planted crescent.
const finish = {
  // Lowther
  359952: 'saf',
  359953: 'lkw',
  357761: 'cbp',
  357108: 'gtw',
  359855: 'sbf',
  357364: 'ctp',
  357449: 'lap',
  359852: 'gbw',
  // West Walmer
  357563: 'ctw',
  357725: 'sbf',
  357986: 'lap',
  357973: 'skw',
  357523: 'gbp',
  357728: 'saf',
  359960: 'ctf',
  357616: 'gkw',
  357525: 'sbf',
  357513: 'gaw',
  357534: 'cbp',
  359959: 'stf',
  357561: 'gkw',
  357560: 'ctp',
  357798: 'gbp',
  357855: 'laf',
  357762: 'ln',
  357741: 'gtf',
  357595: 'ckw',
  357564: 'sbf',
  359985: 'gap',
  357896: 'ctw',
  359988: 'saf',
  359986: 'gbw',
  359992: 'cap',
  359993: 'stf',
  357786: 'lkw',
  357791: 'gbf',
  357711: 'law',
  357806: 'gkp',
  // Kendal
  357712: 'gap',
  358034: 'stf',
  357708: 'cbw',
  357879: 'gap',
  357597: 'lbp',
  357680: 'gkw',
  357623: 'ctf',
  359967: 'sbf',
  357609: 'law',
  357540: 'cbp',
  359966: 'saf',
  357575: 'gtp',
  359961: 'gkw',
  359990: 'laf',
  357936: 'gbp',
  359984: 'ctw',
  359991: 'stf',
  357506: 'gaf',
  357965: 'lbw',
  357596: 'cap',
  357615: 'skp',
  357957: 'cbw',
  358004: 'gtf',
  357982: 'cap',
  357987: 'sbf',
  357765: 'gtf',
  357763: 'gkw',
  357788: 'caw',
  358022: 'gaf',
  357620: 'ctw',
  357601: 'sbp',
  359811: 'gtf',
};
export function surround(id, x, d, w, h, z, trim, number, porch) {
  const style = finish[id]?.[0];
  const a = Math.min(w * 0.35, 0.635),
    r = Math.min(w * 0.496, 1.073),
    s = w * 0.5 - a;
  const hd = Math.min(2.39, h - 0.21);
  if (style === 's' && w > 2.17 && hd > 2.027) {
    pairDoors(x, 2 * a, z, hd, 0.211, timber, trim);
    if (number) inscription(number, x - 0.183, 0.113, z + 0.865 * hd, 0.366, 0.121, white);
    for (const u of [x - a - 0.11, x + a + 0.11]) {
      B(u - 0.092, -0.115, z, u + 0.092, 0.078, z + hd, sill);
      const n = Math.max(1, Math.round(hd / 0.33));
      for (let i = 0; i < n; i++)
        B(u - 0.102, -0.144, z + (hd * i) / n, u + 0.102, -0.098, z + (hd * (i + 1)) / n - 0.016, stone);
    }
    B(x - a - 0.231, -0.177, z + hd, x + a + 0.231, 0.089, z + hd + 0.114, cream);
  } else {
    if (s > 0.238) {
      const u = x + (a + 0.154);
      B(u - 0.068, -0.082, z + 1.369, u + 0.068, 0.043, z + 1.621, bronze);
      B(u - 0.044, -0.139, z + 1.445, u + 0.044, -0.073, z + 1.573, brass);
      if (style === 'l' || style === 'c') {
        B(u - 0.081, -0.247, z + 1.638, u + 0.081, -0.091, z + 1.933, cream);
        for (const lo of [1.609, 1.925]) B(u - 0.113, -0.282, z + lo, u + 0.113, 0.021, z + lo + 0.057, iron);
      }
    }
    if (!porch && s > 0.198) {
      for (const u of [x - a - 0.076, x + a + 0.076]) bracket(u, -0.011, z + hd + 0.036, 0.134, 0.322, trim);
      B(x - a - 0.172, -0.373, z + hd + 0.042, x + a + 0.172, 0.046, z + hd + 0.109, trim);
      B(x - a - 0.198, -0.395, z + hd + 0.109, x + a + 0.198, 0.081, z + hd + 0.154, lead);
    }
  }
  if (porch) {
    const top = z + Math.min(h - 0.16, 2.53);
    if (style === 'g' && h > 2.882 && w > 1.891)
      gable(x, -d - 0.211, top + 0.19, r * 2.13, 0.479, d + 0.337, trim, shingles, cream, false);
    if (style === 'c' && h > 2.744)
      hood(
        x,
        -d - 0.193,
        top - 0.101,
        r * 0.72,
        0.226,
        [
          [0, 0.013],
          [0.093, 0.072, cream],
          [0.154, 0.126, trim],
          [0.189, 0.089, lead],
        ],
        11,
      );
    for (const u of [x - r * 0.731, x + r * 0.731]) bracket(u, -d + 0.164, top, 0.114, 0.317, trim);
  }
  return style === 's' && w > 2.17 && hd > 2.027;
}
export function cutHead(id, x, r, lo, hi, top, m, t, j) {
  const f = finish[id]?.[1];
  if (id===357788 && r>.47) {
    // Two intersecting circular arcs rising to a cusp. Share their
    // endpoints with the upper glazing and return the reveal to a
    // solid back so an upward view cannot look through the attic.
    const lift=top-hi-.273;
    const p=(i,y,inset=0)=>{
      const side=i<=8?-1:1, phi=Math.min(i,16-i)*Math.PI/24;
      // Two centres, each at the opposite jamb, spring tangent to
      // the jambs and meet each other at a nonzero angle.
      return v(x+side*(r-inset)*(2*Math.cos(phi)-1),y,
        hi+(lift-inset)*Math.sin(phi)/Math.sin(Math.PI/3));
    };
    const mid=v(x,.141,hi-.014);
    for(let i=0;i<16;i++){
      const a=p(i,0),b=p(i+1,0);
      quad(a,b,v(b.x,0,top),v(a.x,0,top),m);
      quad(a,p(i,.468),p(i+1,.468),b,sill);
      quad(p(i,-.088,-.076),p(i,-.088),p(i+1,-.088),p(i+1,-.088,-.076),white);
      quad(p(i,-.088,-.076),p(i+1,-.088,-.076),p(i+1,0,-.076),p(i,0,-.076),cream);
      quad(p(i,-.088),p(i,.124),p(i+1,.124),p(i+1,-.088),white);
      tri(mid,p(i+1,.141),p(i,.141),glazing(-6));
    }
    panel(x-r,x+r,.466,hi-.024,hi+lift+.012,timber);
    B(x-r,-.044,hi-.036,x+r,.465,hi+.051,white);
    B(x-.026,.069,hi+.02,x+.026,.123,hi+lift+.019,white);
    for(const sign of [-1,1])
      rod(v(x,.081,hi+lift*.836),v(x+sign*r*.542,.079,hi+.032),.021,white,4);
    return;
  }
  if (f === 'a' && r > 0.47) {
    fanlight(x, r, hi, 0.192, top, m, t, 0.128, 3);
    archCourse(x, -0.061, hi, r + 0.017, 0.207, 0.125, j ? band : sill, 9);
    return;
  }
  panel(x - r, x + r, 0, hi, top, m);
  if (f === 't') {
    const z = hi - Math.min((hi - lo) * 0.273, 0.497);
    panel(x - r, x + r, 0.034, z - 0.019, z + 0.029, t);
    const count = r > 0.699 ? 4 : 2;
    for (let i = 1; i < count; i++) {
      const u = x - r + (2 * i * r) / count;
      panel(u - 0.018, u + 0.018, 0.028, z, hi, t);
    }
    B(x - r - 0.12, -0.128, hi + 0.082, x + r + 0.12, 0.043, hi + 0.157, sill);
  } else if (f === 'k') {
    B(x - r - 0.112, -0.09, hi + 0.074, x + r + 0.112, 0.074, hi + 0.217, sill);
    B(x - 0.119, -0.146, hi + 0.04, x + 0.119, 0.056, hi + 0.286, band);
  } else if (f === 'b') {
    for (const u of [x - r * 0.861, x + r * 0.861]) bracket(u, -0.013, lo - 0.095, 0.125, 0.172, stone);
    B(x - r - 0.142, -0.203, lo - 0.122, x + r + 0.142, 0.146, lo - 0.043, sill);
    if (!j) archCourse(x, -0.02, hi + 0.107, r + 0.038, 0.137, 0.104, band, 7);
  }
  if (j) B(x - r - 0.093, -0.141, lo - 0.091, x + r + 0.093, 0.031, lo, sill);
}
export function westBed(r, x, step, bay) {
  const style = finish[r.id]?.[2];
  if (!style || step < 1.644) return;
  const here = r.a.add(r.u.scale(x)),
    d = reach(here, r.k, 17)?.d;
  if (!d || d < 3.45) return;
  const beds={
    359953:'lsrw',357761:'wrslw',357449:'lws',357525:'swlr',359959:'rsw',357896:'wlr',357965:'srl',
    357973:'ls',357523:'slwrl',357561:'wsslrr',357560:'rwl',357253:'lrw',
    357855:'wrl',357620:'rwllss',357595:'lws',357564:'rls',357786:'slr',
    357597:'rsl',357601:'swrlsl',357189:'lsr',359990:'wls',359991:'rlw',357506:'rlwsrr',
    357765:'srw',357711:'wsl',357788:'rls',357725:'rsl',357986:'wlr',
  }[r.id];
  const index=Math.max(0,Math.floor(x/step)+(r.ordinal??0));
  if(r.id===359953){
    // Clip two low hedge sections to the entrance and the tree well.
    if(index===2)return;
    const lo=x-step*.39,hi=x+step*(index===3?.076:.39);
    const y=d-.707;
    B(lo,-y-.261,.14,hi,-y+.266,.205,soil);
    for(let j=0;j<4;j++){
      const u=r.a.add(r.u.scale(lo+(hi-lo)*(j+.5)/4)).sub(r.k.scale(y));
      shrub(u.x,u.y,species.Box,Math.min(.769,(hi-lo)*.444),.75+.136*(j%2),.205,j*.517);
    }
    return;
  }
  const kind=beds&&beds[index%beds.length];
  const y = Math.min(d - (kind==='r'?1.381:kind==='s'?1.272:.95), 10.61),
    a = x - step * (kind==='l'?.241:.39),
    b = x + step * (kind==='w'?.276:.39);
  const raised = style === 'w',
    strip = style === 'f' && !(r.id===357525 && index===1) && !(r.id===357506 && [2,4,6,7,8].includes(index));
  const z = raised ? 0.32 : 0.191;
  B(a, -y - 0.399, 0.116, b, -y + 0.412, z, soil);
  if (raised) {
    B(a - 0.067, -y - 0.504, 0.124, b + 0.067, -y - 0.321, 0.417, band);
    B(a - 0.08, -y - 0.53, 0.399, b + 0.08, -y - 0.302, 0.469, sill);
    for (const p of [a, b]) B(p - 0.095, -y - 0.493, 0.11, p + 0.095, -y + 0.433, 0.411, stone);
  } else if (strip) railing(a, b, -y - 0.437, 0.143, iron);
  if(strip && [359960,357525,357506].includes(r.id)){
    // Turn both ends of the planted strips back. Never fence across
    // the break at an actual entrance or project into the sidewalk.
    for(const q of [a,b]){
      for(const h of [.257,.943])B(q-.031,-y-.433,h,q+.033,-y+.421,h+.043,iron);
      for(let i=0;i<5;i++)B(q-.013,-y-.289+i*.175,.211,q+.014,-y-.261+i*.175,.981,iron);
    }
  }
  if([357560,357615,357595,357806,357506].includes(r.id)){
    B(a,-y+.346,.144,b,-y+.426,raised?.383:.263,stone);
    for(const u of [a+.051,b-.059])B(u,-y-.327,.168,u+.042,-y+.341,raised?.431:.277,band);
  }
  if(kind){
    const rows={
      s:[[.263,.161,'Hydrangea',.981],[.722,-.14,'Violet',.603]],
      w:[[.139,-.107,'Sedge',.685],[.426,.117,'Spirea',.893],[.757,-.114,'Lily',.715]],
      l:[[.347,-.09,'Hosta',.893],[.755,.151,'Striped',.691]],
      r:[[.214,.112,'Lily',.595],[.56,-.136,'Box',.929],[.832,.071,'Violet',.618]]
    };
    for(const [f,h,n,s] of rows[kind]){
      const u=r.a.add(r.u.scale(a+(b-a)*f)).sub(r.k.scale(y+h));
      shrub(u.x,u.y,species[n],Math.min((b-a)*.4,s),s,z,index+f);
    }
    if(!raised&&!strip){
      const len=(b-a)/(kind==='s'?3:2);
      for(let i=a;i<b-.01;i+=len) B(i,-y-.417,.135,i+len-.014,-y-.327,.269,stone);
    }
    return;
  }
  const n = Math.min(6, Math.max(1, Math.round((b - a) / 0.936)));
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n,
      u = r.a.add(r.u.scale(a + (b - a) * t)).sub(r.k.scale(y + 0.107 * Math.sin(t * 6.28)));
    const stem = raised
      ? i === 1
        ? species.Lily
        : species.Hosta
      : strip
        ? species.Box
        : bay
          ? species.Spirea
          : species.Hydrangea;
    shrub(u.x,u.y,stem,Math.min(1.12,(b-a)/n),strip?1.237:.962,z,.412+i*1.745);
  }
}

// Green treads, solid brick bases and square white woodwork at 95 Kendal.
// The two rails are separate collision strips, without a solid stair box.
export function kendalFlight(x,d,w,n,z,h){
  const green=new M(0x41654e),step=(z-.16)/n;
  B(x-w/2,-d,.102,x+w/2,.014,z-.056,stone);
  B(x-w/2,-d,z-.061,x+w/2,.006,z,green);
  for(let i=0;i<n;i++){
    const y=-d-i*.288,b=z-step*i;
    B(x-w/2,y-.288,.13,x+w/2,y,b-.051,green);
    B(x-w/2-.018,y-.288,b-.051,x+w/2+.018,y,b,green);
  }
  const top=z+Math.min(h-.16,2.53);
  B(x-1.133,-d-.157,top,x+1.133,.015,top+.164,white);
  B(x-1.183,-d-.211,top+.164,x+1.183,.035,top+.241,lead);
  for(const s of [-1,1]){
    const u=x+s*(w/2-.08);
    B(u-.153,-d-.027,z,u+.153,-d+.247,z+.743,redbrick);
    B(u-.174,-d-.058,z+.713,u+.174,-d+.298,z+.846,stone);
    B(u-.089,-d+.012,z+.836,u+.089,-d+.19,top,white);
    B(u-.139,-d-.02,top-.143,u+.139,-d+.236,top,white);
    B(u-.056,-d+.146,z+.798,u+.056,.014,z+.872,white);
    for(let j=0;j<6;j++)B(u-.021,-.094-.144*j,z,u+.021,-.049-.144*j,z+.809,white);
    for(let j=0;j<2*n;j++){
      const y=-d-(j+.5)*.144,b=z-step*Math.floor(j/2);
      B(u-.024,y-.023,b-.016,u+.024,y+.023,z+.847-step*(n-1)*(j+.5)/(2*n),white);
    }
    rod(v(u,-d,z+.849),v(u,-d-n*.288-.051,1.009+step),.048,white,5);
  }
}
