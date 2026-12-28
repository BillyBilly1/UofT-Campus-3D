// The original Darling & Pearson building faces Philosopher's Walk.
// Compare the 1922 south-west view with the ROM's current west closeup.
// The arcades above the big windows have infilled backs. Only the heads
// of the three projecting stairs contain lights. Local +Y faces indoors.
import { faceBrick,splitFace } from '../../../../engine/materials/masonry.js';
import {
  B, M, v, X, Y, Z, span, panel, face, rod, quad, tri, opening, arch, lip,
  pair, glazing, cream, lead, lamp,
} from './detail.js';

const field = new M(0xb79964, faceBrick),
  course = new M(0x997c52, faceBrick),
  sand = new M(0xafa183, 0.0212),
  dark = new M(0x534a3e, 0.0212),
  foundation = new M(0xaa936f, faceBrick),
  terra = new M(0xc0b298, 0.0212),
  casement = new M(0x4a4138, 0.393),
  shade = new M(0x625b52, 0.28);
const cornice = 25.48, basementStone=new M(0xaa9177,splitFace);

function lozenge(x, y, z, w, h) {
  const ring = (r, d, i) =>
    v(x + w * r * Math.cos(i * Math.PI / 2), y - d, z + h * r * Math.sin(i * Math.PI / 2));
  for (let i = 0; i < 4; i++) {
    quad(ring(1, 0, i), ring(1, 0, i + 1), ring(0.79, 0.063, i + 1), ring(0.79, 0.063, i), dark);
    quad(ring(0.79, 0.063, i), ring(0.79, 0.063, i + 1), ring(0.5, 0.011, i + 1), ring(0.5, 0.011, i), sand);
    tri(ring(0.41, 0.012, i), ring(0.41, 0.012, i + 1), v(x, y - 0.085, z), cream);
  }
}

function stripedPier(l, r, z, h) {
  panel(l, r, 0, z, h, field);
  for (let k = z + 0.091; k < h - 0.084; k += 0.364)
    panel(l, r, -0.014, k, k + 0.085, course);
}

function gallery(x, pitch, index) {
  const half = pitch / 2, r = pitch * 0.327;
  const l = x - r, b = x + r, z = 4.654, spring = 14.968;
  const depth = 0.679, rear = 3.671;
  const arc = (i, radius, y) =>
    v(x + radius * Math.cos(i * Math.PI / 24), y, spring + radius * Math.sin(i * Math.PI / 24));
  for (const [a, c] of [[x - half, l], [b, x + half]]) stripedPier(a, c, z, 18.408);
  // Four successive brick orders, a voussoir course and fan glazing.
  for (let i = 0; i < 24; i++) {
    const p = arc(i, r, 0), q = arc(i + 1, r, 0);
    quad(q, p, v(p.x, 0, 18.408), v(q.x, 0, 18.408), field);
    quad(p, q, arc(i + 1, r, depth), arc(i, r, depth), dark);
    tri(v(x, depth, spring), arc(i, r, depth), arc(i + 1, r, depth), glazing(-7));
    for (const s of [0.318, 0.68, 0.994])
      rod(arc(i, r * s, depth - 0.066), arc(i + 1, r * s, depth - 0.066), 0.029, casement, 4);
    if (i % 4 === 0 && i !== 0) rod(arc(i, r * 0.318, depth - 0.066), arc(i, r, depth - 0.066), 0.028, casement, 5);
  }
  for (let j = 0; j < 4; j++) {
    const width = r + 0.151 * j, d = 0.36 - j * 0.087;
    arch(x, 0, spring, width, 0.151, d, j === 1 ? course : field, 24);
    for (const s of pair) {
      const u = x + s * (width + 0.075);
      B(u - 0.075, -d, z, u + 0.075, 0.036, spring, j === 1 ? course : field);
    }
  }
  for (let i = 0; i < 24; i += 2) {
    const p = arc(i + 1, r + 0.214, -0.264);
    rod(p, p.sub(Y.scale(0.068)), 0.045, sand, 5);
  }
  panel(l, b, depth, z, spring, glazing(-7));
  panel(l, b, rear, z, spring + r, index % 2 ? shade : dark);
  face(v(l, 0, z), Y.scale(rear), Z.scale(spring + r - z), dark);
  face(v(b, 0, z), Z.scale(spring + r - z), Y.scale(rear), dark);
  face(v(l, 0, z), X.scale(2 * r), Y.scale(rear), sand);
  face(v(l, depth, spring + r), Y.scale(rear - depth), X.scale(2 * r), dark);
  for (let i = 0; i <= 6; i++) {
    const u = l + i * r / 3;
    B(u - 0.026, depth - 0.091, z, u + 0.026, depth + 0.037, spring, casement);
  }
  for (let i = 1; i <= 9; i++) {
    const h = z + (spring - z) * i / 9, t = i % 3 ? 0.024 : 0.057;
    B(l, depth - 0.107, h - t, b, depth + 0.031, h + t, casement);
  }
  // The floor edge is inside the opening, behind the continuous glazing.
  for (const h of [z + 0.06, 9.79, 15.62]) {
    B(l, 1.621, h, b, rear, h + 0.206, shade);
    B(l + 0.32, 1.808, h - 0.049, b - 0.32, 1.948, h, lamp);
  }
  for (const u of [x - 0.714, x + 0.714]) {
    B(u - 0.478, 2.128, z, u + 0.478, 2.924, z + 1.1, dark);
    B(u - 0.394, 2.19, z + 1.11, u + 0.394, 2.78, z + 2.219, glazing(-6));
  }
  B(l - 0.623, -0.47, z - 0.168, b + 0.623, 0.794, z + 0.063, terra);
}

// A blind upper arcade, except for the smaller paired lights on each bay.
function head(w, count, lit = false) {
  const p = w / count;
  for (let j = 0; j < count; j++) {
    const x = (j + 0.5) * p, r = Math.min(0.562, p * 0.357);
    const dressed = j % 5 === 2;
    if (lit) {
      for (const [l, u] of [[x - p/2, x - r], [x + r, x + p/2]]) panel(l, u, 0, 18.41, 21.64, field);
      opening(x, 0, 18.41, 21.24, 2 * r, 21.64, field, terra, true, 2, j);
    } else {
      panel(x - p/2, x + p/2, 0, 18.41, 21.64, field);
      arch(x, -0.036, 20.695, r, 0.14, dressed ? 0.222 : 0.138, dressed ? terra : sand, 8);
      panel(x - r, x + r, -0.056, 20.314, 20.695, sand);
    }
    for (const s of pair) {
      const t = x + s * (r + 0.071);
      B(t - 0.072, -0.183, 18.368, t + 0.072, 0.026, 20.707, dressed ? cream : terra);
      B(t - 0.108, -0.211, 20.437, t + 0.108, -0.044, 20.655, sand);
    }
  }
  panel(0, w, 0, 21.634, cornice, field);
  for (const z of [18.41, 21.61, 22.363, 24.274, 24.911, cornice]) lip(0, w, 0, z, z > 24 ? 0.357 : 0.239, sand);
  const n = Math.max(3, Math.round(w / 0.74));
  for (let j = 0; j < n; j++) {
    const x = (j + 0.5) * w / n;
    B(x - 0.161, -0.151, 22.937, x + 0.161, 0.034, 24.217, course);
    B(x - 0.156, -0.269, 23.433, x + 0.156, -0.088, 24.201, terra);
    B(x - 0.193, -0.33, 23.971, x + 0.193, -0.098, 24.162, cream);
    lozenge(x, -0.172, 23.073, 0.136, 0.114);
    if (j % 2) lozenge(x, -0.014, 24.483, 0.169, 0.159);
    B(x - 0.231, -0.164, 18.065, x + 0.231, -0.019, 18.258, sand);
  }
  B(0, -0.097, cornice - 0.718, w, 0.486, cornice - 0.104, field);
  B(0, -0.197, cornice - 0.036, w, 0.561, cornice + 0.096, lead);
}

function lower(w, count, vents=false) {
  for (let j = 0; j < count; j++) {
    const x = (j + 0.5) * w / count, r = vents ? .651 : .394;
    panel(x - w / count / 2, x - r, 0, 0.36, 4.65, foundation);
    panel(x + r, x + w / count / 2, 0, 0.36, 4.65, foundation);
    panel(x - r, x + r, 0, 0.36, 1.073, foundation);
    if(vents&&(j===4||j===5)){
      panel(x-r,x+r,0,3.159,4.653,foundation);
      panel(x-r,x+r,.246,1.076,3.167,dark);
      for(const s of pair)B(x+s*r-.047,-.018,1.065,x+s*r+.047,.262,3.202,sand);
      for(let k=0;k<16;k++){
        const z=1.101+k*.127;
        const d=v(0,.136,.071);
        const a=v(x-r,.018,z),b=v(x+r,.018,z);
        quad(a,b,b.add(d),a.add(d),rail);
        B(x-r,-.007,z-.03,x+r,.036,z+.012,shade);
      }
    }else{
      opening(x, 0, 1.073, 3.039, 2 * r, 4.65, foundation, sand, false, 2, j);
      for (const z of [1.453, 2.712]) B(x - r, 0.083, z, x + r, 0.132, z + 0.036, casement);
    }
    B(x-r-.073,-.131,.941,x+r+.075,.282,1.103,terra);
  }
  B(0,-.071,-.14,w,.172,.879,dark);
  for(let j=0;j<3;j++){
    const z=-.122+j*.345;
    for(let x=j===1?-.566:0;x<w-.014;x+=1.432)
      B(Math.max(0,x),-.189,z,Math.min(w,x+1.421),.015,z+.329,basementStone);
  }
  B(0,-.144,3.78,w,.074,4.27,basementStone);
  B(0,-.238,4.265,w,.092,4.403,terra);
  lip(0, w, 0, 4.654, 0.316, terra);
}

function stair(w) {
  const n = w > 4 ? 2 : 1;
  lower(w, n);
  for (const [z, h, top] of [[4.654, 10.377, 11.714], [11.714, 15.817, 18.41]]) {
    const r = Math.min(0.763, w / n * 0.319);
    for (let j = 0; j < n; j++) {
      const x = (j + 0.5) * w / n;
      panel(x - w / n / 2, x - r, 0, z, top, course);
      panel(x + r, x + w / n / 2, 0, z, top, course);
      opening(x, 0, z, h, r * 2, top, course, terra, false, 3, j);
      for (let i = 1; i < 6; i++) panel(x - r, x + r, 0.061, z + i * (h-z)/6, z + i * (h-z)/6 + 0.031, casement);
      B(x - r - 0.091, -0.186, h - 1.1, x + r + 0.091, 0.207, h - 0.926, sand);
      lozenge(x, -0.033, h + 0.63, r * 0.67, 0.423);
    }
  }
  for (const z of [16.955, 17.834]) lip(0, w, 0, z, 0.194, sand);
  for (let i = 0; i < n * 3; i++) lozenge(w * (i + 0.5) / (3 * n), -0.033, 17.349, 0.226, 0.21);
  head(w, n + 1, true);
}

export function walkFacade(i, w) {
  const count = {1: 2, 5: 4, 9: 4, 13: 3}[i];
  if (!count) stair(w);
  else {
    lower(w, 2 * count,i===13);
    for (let j = 0; j < count; j++) gallery((j + 0.5) * w / count, w / count, j);
    head(w, count * 5);
  }
  B(0, 0.024, 24.851, w, 3.23, 25.083, lead);
}

export function bloorReturn() {
  span([833.51, 580.06], [812.04, 579.7], w => {
    lower(w, 6);
    // Three paired balcony windows, one partly masked by the Crystal.
    for (let j = 0; j < 3; j++) {
      const x = w * (j + 0.5) / 3;
      for (const [a, b] of [[x - w / 6, x - 1.247], [x + 1.247, x + w / 6]]) stripedPier(a, b, 4.654, 18.41);
      panel(x - 1.247, x + 1.247, 0, 4.654, 10.7, field);
      for (const s of pair) {
        const u = x + s * 0.625;
        panel(u - 0.625, u - 0.545, 0, 10.7, 18.41, field);
        panel(u + 0.545, u + 0.625, 0, 10.7, 18.41, field);
        opening(u, 0, 10.7, 14.443, 1.09, 18.41, field, cream, true, 2, j);
        rod(v(x + s * 1.273, -0.127, 10.548), v(x + s * 1.273, -0.127, 13.906), 0.106, cream, 7);
      }
      arch(x, -0.046, 13.901, 1.251, 0.19, 0.183, terra, 16);
      rod(v(x, -0.091, 14.55), v(x, -0.014, 14.55), 0.241, dark, 14);
      B(x - 1.472, -0.618, 10.427, x + 1.472, 0.192, 10.655, terra);
      B(x - 1.462, -0.623, 11.379, x + 1.462, -0.456, 11.499, cream);
      for (let i = -6; i <= 6; i++) B(x + i * 0.226 - 0.046, -0.586, 10.621, x + i * 0.226 + 0.046, -0.51, 11.387, cream);
      for (const s of pair) B(x + s * 0.966 - 0.171, -0.412, 10.062, x + s * 0.966 + 0.171, 0.041, 10.466, sand);
    }
    head(w, 16);
  });
}

// 1980s curatorial centre. Five recessed bands visible around the
// severed link. The northeast-facing photo shows a deep black slip
// joint just above each raised sill. The lower court is a blind plinth.
const casementBlack=new M(0x2b3232,.411), shadowJoint=new M(0x363631,.34),
    skin=new M(0xb2a186,.0216), grain=new M(0xbba88c,.0216),
    ivory=new M(0xd0c0ac,.0212), reveal=new M(0x695d4f,.0214),
    inner=new M(0x33423f,.28), olive=new M(0x6c8784,.3), rail=new M(0x797770,.417);
export function curatorial(w){
  const n=16,p=w/n;
  B(0,.078,-.144,w,1.833,9.284,shadowJoint);
  for(let i=0;i<n;i++){
    const a=i*p,b=a+p;
    for(const [z,t,m] of [[-.173,.738,foundation],[.755,4.441,grain],[4.473,8.377,skin],[8.392,9.237,skin]]){
      B(a+.014,-.024,z,b-.014,.168,t,m);
      B(a+.016,-.035,t-.021,b-.016,-.002,t,reveal);
    }
    if(i<12){
      B(a+.017,-.051,4.342,b-.012,.093,4.455,sand);
      B(a+.006,-.059,.157,b-.009,.123,.281,shade);
      for(const x of [a+.186,b-.19]){
        for(const z of [.937,4.138,4.817,8.053])rod(v(x,-.019,z),v(x,-.039,z),.023,reveal,6);
      }
    }
  }
  for(const x of [4.067,10.38,18.949,29.806]){
    B(x-.263,-.106,3.822,x+.261,.093,4.064,rail);
    B(x-.229,-.18,3.775,x+.222,-.089,3.969,lead);
    B(x-.212,-.166,3.75,x+.207,-.069,3.793,ivory);
    B(x-.01,-.063,.339,x+.012,-.027,3.851,rail);
  }
  const darkRolls=[[0,1,4,5,6,7,10],[1,2,3,4,12,13,14],[2,5,11,13],[2,3,6,7,8,15],[0,4,5,6,14,15]];
  for(let j=0;j<5;j++){
    const z=9.22+j*4.16,a=z+.248,b=z+2.124;
    B(0,-.239,z,w,1.904,a,skin);
    B(0,-.134,b,w,1.926,z+3.165,skin);
    B(0,.027,z+3.151,w,1.918,z+3.451,shadowJoint);
    B(0,-.138,z+3.432,w,1.918,z+4.17,skin);
    B(0,-.154,z+3.112,w,.012,z+3.176,reveal);
    B(0,-.071,a-.004,w,.201,a+.115,casementBlack);
    B(0,-.071,b-.159,w,.198,b+.006,casementBlack);
    panel(0,w,.147,a+.069,b-.083,glazing(-7));
    panel(0,w,2.941,a,b,inner);
    B(0,.126,b-.067,w,2.95,b+.021,lead);
    B(0,.05,a-.079,w,2.95,a+.027,lead);
    for(let i=0;i<n;i++){
      const x=i*p;
      for(const u of [x,x+p/2]){
        B(u-.038,-.057,a,u+.042,.199,b,casementBlack);
        B(u-.015,-.073,a+.091,u+.015,.024,b-.12,rail);
        B(u-.021,.18,b-.22,u+.022,2.976,b-.107,inner);
      }
      for(const [s,t] of [[b,z+3.112],[z+3.461,z+4.064]])B(x-.01,-.145,s,x+.009,-.109,t,reveal);
      if(darkRolls[j].includes(i)){
        B(x+.031,.326,a+.476,x+p-.052,.354,b,olive);
        B(x+.021,.317,a+.452,x+p-.042,.382,a+.497,shadowJoint);
      }else{
        B(x+.22,1.336,b-.194,x+p-.239,1.576,b-.064,lamp);
        B(x+.226,1.594,a-.022,x+p-.153,2.426,a+.397,rail);
        for(const s of [.402,1.054,1.724]){
          B(x+s,1.714,a+.401,x+s+.512,2.119,a+.708,shade);
          B(x+s+.093,1.694,a+.532,x+s+.331,1.716,a+.632,ivory);
        }
      }
    }
  }
  B(-.146,-.19,9.168,.146,3.04,30.082,skin);
  B(w-.146,-.19,9.168,w+.146,3.04,14.932,skin);
  B(w-.122,-.068,14.899,w+.055,.201,29.987,casementBlack);
  lip(0,w,0,30.067,.244,rail);
}

// The 1933 range turns its brick side into the light well. The ends
// at the Crystal and the south skylight are differently proportioned.
// Keep the rear openings and glazing even under the later roof links.
export function innerGallery(w,south){
  const centres=south?[2.91,8.88,14.926,20.763,26.71,32.641,38.672,44.711,50.764,56.811]:
    [3.146,9.227,15.219,21.251,27.151,33.101,39.081,45.047,51.071,57.188];
  let left=0;
  for(let i=0;i<centres.length;i++){
    const x=centres[i],r=i===0||i===9?1.487:1.724;
    const l=x-r,b=x+r,t=11.498;
    panel(left,l,0,-.15,17.515,field);
    panel(l,b,0,-.15,4.324,field);
    for(const y of [l,b]){
      B(y-.146,-.119,4.133,y+.148,.026,t,course);
      B(y-.208,-.19,t-.218,y+.204,.033,t+.056,terra);
    }
    const pt=(j,d)=>v(x+r*Math.cos(pi*j/16),d,t+r*Math.sin(pi*j/16));
    for(let j=0;j<16;j++){
      const a=pt(j,0),b=pt(j+1,0);
      quad(b,a,v(a.x,0,17.516),v(b.x,0,17.516),field);
      quad(a,b,pt(j+1,.363),pt(j,.363),dark);
      tri(v(x,.364,t),pt(j,.364),pt(j+1,.364),glazing(-7));
      if(j>0&&j%2===0)rod(v(x,.323,t),pt(j,.322),.026,casement,5);
    }
    arch(x,.012,t,r,.158,.151,course,18);
    arch(x,.021,t,r+.161,.122,.083,field,18);
    panel(l,b,.364,4.323,t,glazing(-7));
    panel(l,b,2.22,4.319,t+r+.182,inner);
    face(v(l,0,4.303),Y.scale(2.251),Z.scale(t+r-4.295),shade);
    face(v(b,0,4.303),Z.scale(t+r-4.295),Y.scale(2.251),shade);
    face(v(l,.021,4.319),X.scale(r*2),Y.scale(2.267),terra);
    face(v(l,.366,t+r),Y.scale(1.938),X.scale(2*r),shade);
    for(let j=0;j<=4;j++){
      const y=l+j*r/2;
      B(y-.023,.288,4.277,y+.022,.411,t,casement);
    }
    for(let j=0;j<=10;j++){
      const z=4.324+j*(t-4.324)/10;
      B(l,.274,z-.027,b,.398,z+.028,bronzeRear);
    }
    for(const z of [4.293,8.182,11.89]){
      B(l,1.088,z,b,2.26,z+.184,shade);
      B(l+.122,1.368,z-.032,b-.17,1.519,z,lamp);
    }
    B(l-.183,-.24,4.105,b+.197,.492,4.342,terra);
    left=b;
  }
  panel(left,w,0,-.152,17.52,field);
  for(const z of [1.053,3.956,14.672,16.819,17.49])lip(0,w,0,z,.196,sand);
}
const bronzeRear=new M(0x393633,.421),pi=Math.PI;
// The tall blank faces above the two strips of rooflights are the side
// walls of the collection store. Panel joints line up with skylight
// sections. Continuous gutter and flashing turn down into two leaders.
export function lightWell(){
  for(const [x,y,u,t,z,depth] of [[884.544,467.491,884.03,511.94,17.513,.764],
    [839.55,511.51,840.06,466.77,21.341,.629]]){
    const n=16;
    span([x,y],[u,t],w=>{
      // Offset the cast wall at its foot to match the east-west piers.
      B(-.01,-.133,z,w+.01,depth,z+.447,shade);
      B(.01,-.161,z+.365,w-.012,.086,z+.515,rail);
      for(let i=0;i<n;i++){
        const l=i*w/n+.012,r=(i+1)*w/n-.014;
        for(const [bottom,cap] of [[z+.474,23.884],[23.91,27.312],[27.337,30.001]]){
          B(l,-.067,bottom,r,depth,cap,skin);
          B(l,-.083,bottom,r,-.012,bottom+.026,reveal);
          B(l,-.087,bottom,l+.024,-.038,cap,grain);
          B(r-.036,-.103,bottom,r+.006,-.043,cap,rail);
        }
        for(const h of [z+.623,23.731,27.171,29.764]){
          for(const a of [l+.236,r-.202])rod(v(a,-.056,h),v(a,-.082,h),.028,reveal,6);
        }
        B(l-.024,-.195,29.966,r+.037,.411,30.133,rail);
        B(l-.031,-.199,30.117,l+.014,.428,30.179,lead);
      }
      for(const a of [.32,w-.714]){
        rod(v(a,-.27,z+.511),v(a,-.27,30.077),.102,lead,10);
        rod(v(a,-.27,29.764),v(a,-.27,29.978),.121,rail,10,.154);
        for(let i=0;i<5;i++)B(a-.169,-.373,z+.732+i*1.981,a+.19,-.053,z+.809+i*1.981,rail);
      }
    });
  }
}
