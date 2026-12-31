// Attachment 2, Toronto Heritage Planning, backgroundfile-284212, pp.9–10.
// Four-storey apartment A wraps the Huron bay windows. B spans the stepped
// massing record at the rear. The red former stable C fronts Glasgow.
import {
  B,M,
  v,
  tri,
  quad,
  rod,
  panel,
  rail,
  stile,
  pipe,
  ellipse,
  arc,
  line,
  wall,
  paint,
  lit,
  maple,
  fir,
  cream,
  brass,
  lead,
  stone,
  iron,
  zinc,
  ink,
  ash,
  slate,
  deep,
  enamel,
  tar,
  glass,
  shadow,
  satin,
  limestone,
  glow,
  lights,
  side,
  casing,
  under,
  shade,
  oriel,
  ledge,
} from './detail.js';
import {sites} from './survey.js';
import { gable } from './market-houses.js';
const buff=new M(0xb9895e,.0215),ochre=new M(0x9e6844,.0215);
const baseRock=new M(0x866350,.0214),darkRock=new M(0x755244,.0214);
function sash(a, b, z, t, r, m, blind, trim = ink, bay=null) {
  const x = (a + b) / 2,
    l = x - r,
    u = x + r,
    s = z + 0.594,
    p = t - 0.411;
  panel(a, l, 0, z, t, m);
  panel(u, b, 0, z, t, m);
  panel(l, u, 0, z, s, m);
  panel(l, u, 0, p, t, m);
  lights(l, u, s, p, r > 0.762 ? 2 : 1, trim, 0, 0.95);
  casing(l, u, 0.027, s, p, trim, 0.049);
  rail(l, 0.016, s + (p - s) * 0.522, u, 0.113, s + (p - s) * 0.522 + 0.056, trim);
  rail(l - 0.079, -0.097, s - 0.1, u + 0.079, 0.076, s + 0.009, limestone);
  if(bay){
    // Huron Street elevation, Heritage Planning 2025. Flat stone
    // lintels follow the projections and return onto the oblique cheeks.
    B(l-.096,-.103,p-.023,u+.098,.023,p+.154,stone);
    rail(l-.092,-.118,p+.102,u+.095,.018,p+.159,limestone);
    room160(l,u,s,p,bay);
  }else{
    // Brick voussoirs above the recessed sash.
    for (let j = -4; j <= 4; j++) {
      const k = x + (2 * j * r) / 9,
        h = p + 0.077 * (1 - (j * j) / 16);
      panel(k - r * 0.106, k + r * 0.106, -0.024, h, h + 0.179, wall.sand);
    }
  }
  if (blind) {
    const down = p - blind;
    panel(l + 0.021, u - 0.025, 0.417, down, p, paint.cream);
    rail(l + 0.027, 0.396, down, u - 0.019, 0.438, down + 0.027, brass);
  }
}
function balcony(x, z, w) {
  const a = x - w / 2,
    b = x + w / 2;
  rail(a, -1.178, z - 0.124, b, 0.032, z, paint.charcoal);
  for (const p of [a + 0.147, b - 0.147]) rod(v(p, -0.044, z - 0.712), v(p, -1.079, z - 0.107), 0.047, ink, 5);
  for (const d of [0.06, 0.994]) rail(a, -1.171, z + d, b, -1.117, z + d + 0.046, iron);
  for (const p of [a, b]) {
    rail(p - 0.022, -1.169, z + 0.994, p + 0.023, 0, z + 1.042, iron);
    for (let n = 0; n < 8; n++) stile(p - 0.015, -1.163 + n * 0.141, z, p + 0.014, -1.132 + n * 0.141, z + 1.013, iron);
  }
  const count = Math.ceil(w / 0.133);
  for (let j = 0; j <= count; j++) {
    const p = a + (w * j) / count;
    stile(p - 0.013, -1.16, z + 0.087, p + 0.014, -1.133, z + 1.017, iron);
  }
}
// The photograph shows a low rusticated base with recessed basement
// lights. Block joints and room arrangements behind glazing are inferred.
function basement(w,light){
  const l=w*.5-.414,r=w*.5+.414;
  const courses=[.022,.231,.443,.669,.914];
  const stonework=(a,b,k)=>{
    const z=courses[k],t=courses[k+1];
    panel(a,b,-.106,z,t,baseRock);
    const n=Math.max(1,Math.round((b-a)/.554));
    for(let j=0;j<n;j++){
      const x=a+(b-a)*j/n,y=a+(b-a)*(j+1)/n;
      const inset=.123+.007*((k+j)%3);
      B(x+.009,-inset,z+.008,y-.008,-.103,t-.008,(k+j)%3?baseRock:darkRock);
    }
  };
  for(let k=0;k<4;k++){
    if(light&&(k===1||k===2)){stonework(0,l,k);stonework(r,w,k)}
    else stonework(0,w,k);
  }
  if(light){
    lights(l,r,.231,.669,2,iron,-.108,.687);
    casing(l,r,-.097,.231,.669,iron,.038);
    rail(l-.069,-.144,.669,r+.067,.017,.739,baseRock);
  }
  rail(0,-.152,.915,w,.063,1.14,lead);
  rail(0,-.157,1.087,w,.007,1.14,iron);
}
function room160(l,r,s,p,{i,k}){
  // Shelves and curtain tracks inside the 0.95 m corner returns.
  const x=(l+r)*.5,w=r-l;
  if(!k&&(i===4||i===8)){
    B(l+.069,.354,s+.073,r-.065,.834,s+.157,maple);
    if(i===4){
      for(let j=0;j<5;j++){
        const a=l+.104+.089*j,h=s+.369+.047*(j%3);
        B(a,.401,s+.158,a+.081,.617,h,[lead,wall.ox,cream][j%3]);
        panel(a+.007,a+.068,.396,h-.074,h-.051,brass);
      }
      pipe(x+.266,.514,s+.157,s+.608,.024,brass,6);
      rod(v(x+.266,.514,s+.548),v(x+.266,.514,s+.771),.152,glow,9,.094);
    }else{
      B(l+.101,.485,s+.156,r-.112,.847,s+.281,paint.cream);
      for(const d of [-.172,.206]){
        const u=x+d;
        B(u-.165,.619,s+.281,u+.167,.738,s+(d<0?.584:.529),d<0?paint.green:wall.ox);
      }
      for(let j=0;j<4;j++){
        const a=r-.246+j*.047;
        panel(a,a+.046,.292+.017*(j%2),s+.308,p-.047,j%2?wall.sand:cream);
      }
    }
  }else if(i!==6&&k<2){
    if((i===5||i===9)&&!k){
      pipe(x,.441,s+.018,s+.197,.091,wall.ox,8);
      for(const d of [-1,0,1])rod(v(x,.445,s+.194),v(x+d*w*.199,.443,s+.629-.126*d*d),.015,paint.bottle,5,.048);
    }else{
      const side=i===3||i===8?1:-1;
      for(let j=0;j<3;j++){
        const u=x+side*(w*.417-j*.061);
        panel(u-.029,u+.03,.314+.021*(j%2),s+.084,p-.029,j%2?stone:cream);
      }
    }
  }
}
// At projecting corners the offset plinth and cornice stop short of
// the next wall. Join the two exposed end faces in the current span.
function stoneReturn(i,w,h){
  const r=sites[141167][1],a=r[i],b=r[i+1],c=r[i+2];
  const dx=b[0]-a[0],dy=b[1]-a[1],ex=c[0]-b[0],ey=c[1]-b[1];
  const norm=Math.hypot(dx,dy)*Math.hypot(ex,ey);
  const sin=(dx*ey-dy*ex)/norm,cos=(dx*ex+dy*ey)/norm;
  if(sin<=0)return;
  for(const [z,t,d,m] of [[.022,.915,.106,baseRock],[.915,1.14,.152,lead],[h-.247,h-.129,.249,ink],[h-.129,h+.06,.294,paint.charcoal]]){
    const corner=h=>v(w,0,h),p=h=>v(w,-d,h),q=h=>v(w+d*sin,-d*cos,h);
    quad(p(z),q(z),q(t),p(t),m);
    tri(corner(t),p(t),q(t),m);
    tri(corner(z),q(z),p(z),m);
  }
}
// September 2023, main door of 160 Huron. Keep the two planters
// within the returns of the projecting windows. The freestanding blue
// directory faces the footway, clear of both the gate and sidewalk.
function huron160Entry(x){
  const leaf=new M(0x4d6742,.0217), rose=new M(0xb93942,.26);
  B(x-.846,-.263,2.913,x+.847,-.209,3.238,iron);
  panel(x-.79,x+.79,-.267,2.947,3.199,ink);
  line('160',x,-.279,3.063,.445,.156,cream,0);
  for(const side of [-1,1]){
    const u=x+side*.89;
    B(u-.196,-.643,.129,u+.196,-.213,.494,baseRock);
    B(u-.215,-.65,.48,u+.214,-.201,.543,stone);
    pipe(u,-.417,.532,.595,.146,satin,10);
    pipe(u,-.417,.591,.794,.134,stone,10);
    pipe(u,-.417,.776,.879,.166,limestone,10);
    pipe(u,-.417,.863,.924,.181,stone,10);
    pipe(u,-.417,.916,.93,.15,deep,10);
    for(let j=0;j<11;j++){
      const a=j*2.4+side,r=.111+j*.008;
      const p=u+Math.cos(a)*r,d=-.417+Math.sin(a)*r,t=1.063+.054*(j%4);
      rod(v(u,-.417,.915),v(p,d,t),.009,leaf,5);
      for(const k of [-1,1])ellipse((u+p)*.5+k*.046,d,.965+j*.009,.076,.031,leaf,6);
      for(let k=0;k<4;k++)ellipse(p+.031*Math.cos(k*1.57),d-.019,t+.029*Math.sin(k*1.57),.031,.028,rose,6);
    }
  }
  const l=x+1.221,r=x+2.357;
  for(const u of [l,r])pipe(u,-2.537,.143,1.341,.024,zinc,7);
  B(l,-2.569,.364,r,-2.505,1.34,iron);
  panel(l+.03,r-.03,-2.574,1.123,1.312,paint.blue);
  line('160 Huron Street',x+1.789,-2.579,1.214,.912,.092,cream,1);
  for(let k=0;k<4;k++){
    const z=.419+k*.173;
    panel(l+.055,r-.054,-2.572,z,z+.131,deep);
    panel(l+.119,r-.165-.127*(k%3),-2.579,z+.068,z+.081,stone);
  }
}
export function h160(id, i, w, h, entrance) {
  if (id === 141167 && i >= 2 && i <= 11) {
    const m = buff;
    const edge = i === 2 || i === 11,
      front = i === 4 || i === 8;
    const base = 1.14,
      step = (h - base - 0.223) / 4;
    if ([3,4,7,8].includes(i)) stoneReturn(i,w,h);
    if(i!==6)basement(w,front);
    for (let k = 0; k < 4; k++) {
      const s = base + step * k,
        t = s + step;
      if (i === 6 && k === 0) {
        // Large stone plinth returns to the original opening. Keep the existing
        // threshold depth and the City bay's central door axis.
        entrance(0, w, 0.027, t, m, ink, '', 'd');
        B(0.291, -0.094, 0.207, w * 0.5 - 0.583, 0.014, 2.911, stone);
        B(w * 0.5 + 0.588, -0.094, 0.207, w - 0.276, 0.014, 2.911, stone);
        rail(0.238, -0.189, 2.937, w - 0.241, 0.056, 3.129, limestone);
        huron160Entry(w*.5);
        const u=w*.5;
        B(u-.71,-.092,3.333,u+.71,.021,3.941,limestone);
        B(u-.634,-.113,3.411,u+.634,-.077,3.865,iron);
        for(const sign of [-1,1]){
          const c=u+.393*sign;
          arc(c,-.127,3.631,.174,.108,.022,stone,10);
          pipe(c,-.112,3.501,3.642,.016,brass,6);
        }
      } else if (edge) panel(0, w, 0, s, t, m);
      else {
        const r = i === 6 ? 0.494 : Math.min(front ? 0.689 : 0.401, w * 0.339);
        const drop=front?(i===4?[.217,.631,.358,.776]:[.379,.22,.851,.406])
          :[.236,.457,.182,.59];
        sash(0,w,s,t,r,m,drop[(k+(front?0:i))%4],ink,{i,k});
      }
      if (k === 1 || k === 2) rail(0, -0.064, t + 0.036, w, 0.031, t + 0.155, wall.pale);
    }
    for(let k=0;k<5;k++){
      const u=w*(k+.5)/5;
      B(u-.042,-.196,h-.327,u+.044,.018,h-.167,ochre);
    }
    rail(0,-.249,h-.247,w,.097,h-.129,ink);
    rail(0,-.294,h-.131,w,.065,h+.06,paint.charcoal);
    return true;
  }
  if (id === 141167 && i === 12) {
    // Four runs of north windows with two stacks of projecting galleries.
    const base = 1.138,
      step = (h - 0.224 - base) / 4;
    panel(0, w, 0, 0.028, base, stone);
    for (let k = 0; k < 4; k++) {
      const s = base + step * k;
      for (let j = 0; j < 6; j++) {
        const a = (j * w) / 6,
          b = a + w / 6;
        sash(a, b, s, s + step, j === 0 || j === 3 ? 0.381 : 0.544, wall.sand, j === k ? 0.877 : 0.326, ink);
      }
      if (k) {
        balcony(3.067, s + 0.231, 2.831);
        balcony(9.417, s + 0.231, 2.534);
      }
    }
    rail(0, -0.17, h - 0.226, w, 0.027, h + 0.066, paint.charcoal);
    return true;
  }
  if (id === 141165 && i === 9) {
    const top = h - 1.877;
    for (let j = 0; j < 7; j++) {
      const a = (w * j) / 7,
        b = (w * (j + 1)) / 7;
      if (j === 2 || j === 6) entrance(a, b, 0.024, top * 0.5, wall.scarlet, paint.wine, '', 'd');
      else sash(a, b, 0.022, top * 0.5, 0.522, wall.scarlet, j === 3 ? 0.662 : 1.1, paint.wine);
      sash(a, b, top * 0.5, top, 0.517, wall.scarlet, j === 1 ? 0.373 : 0.082, paint.wine);
    }
    rail(0, -0.133, top * 0.5 - 0.124, w, 0, top * 0.5 + 0.068, wall.brown);
    rail(0, -0.172, top - 0.188, w, 0.084, top, wall.brown);
    quad(v(0, -0.226, top), v(w, -0.226, top), v(w, 2.98, h + 0.028), v(0, 2.98, h + 0.028), slate);
    for (const p of [0, w]) tri(v(p, 0, top), v(p, 2.98, h), v(p, 0, h), wall.scarlet);
    gable(w * 0.689, top - 0.108, 2.233, 2.473, 2.965, -0.204, wall.brown, paint.charcoal, slate, 0.218, true);
    return true;
  }
  return false;
}
export function coachHouse(id, i, w, h) {
  if (id !== 141166 || i !== 0) return;
  gable(3.486, h - 0.594, 3.336, 2.746, 2.466, -0.105, wall.brown, cream, slate, 0.174);
  rail(0.02, -0.216, h - 0.346, w - 0.014, 0.077, h - 0.208, wall.brown);
  for (let u = 0.169; u < w - 0.124; u += 0.346) B(u - 0.051, -0.197, h - 0.49, u + 0.051, 0.019, h - 0.311, wall.ox);
}
