// South return of the Queen's Park range in the May 12 survey. Two
// narrow stair stacks, a pair of great lights and a relief tympanum
// replace the banner and blind triplet that belong to the north end.
import { M, B, X, Y, Z, v, rod, tri, quad, face, panel, pair, place, glazing,
  lead, zinc, arch, brass, oak } from './detail.js';
import { masonry, ledge, cut, honey, chalk, shadow, bronze, granite } from './rom-stone.js';
import { boxSection } from '../quad/core/sport.js';

const graphite=new M(0x29302c,.34),inset=new M(0x3c423e,.23),bronzeLeaf=new M(0x776354,.46),
  sand=new M(0xc6ad93,.0212),
  glow=new M(0xffdeb1,1.36);
const pi=Math.PI;
// Tangent +X to the east, +Y into the gallery. The stone reveals turn
// all the way to the bronze frame. Flights are behind the small lights.
function reveal(x,r,z,t,d,g,stair,k){
  const a=x-r,b=x+r,back=d+(stair?1.94:2.847);
  const floor=stair?z-.71:z-.26;
  panel(a-.042,b+.042,back,floor,t+.18,inset);
  face(v(a,.009,z),Y.scale(d-.002),Z.scale(t-z),shadow);
  face(v(b,.009,z),Z.scale(t-z),Y.scale(d-.002),cut);
  face(v(a,-.031,z),X.scale(2*r),Y.scale(d+.042),honey);
  face(v(a,-.031,t),Y.scale(d+.042),X.scale(2*r),shadow);
  for(const s of pair){
    const j=x+s*r;
    B(j-.022,d-.051,z,j+.021,d+.08,t,graphite);
    B(j-.025,d+.068,floor,j+.026,back+.023,t+.161,shadow);
  }
  B(a-.03,d+.018,floor-.064,b+.03,back+.068,floor,granite);
  B(a-.02,d+.01,t+.082,b+.02,back,t+.14,shadow);
  if(stair){
    for(let i=0;i<6;i++){
      const y=d+.224+i*.281,h=floor+.157*(i+1);
      B(a,y,h-.171,b,y+.283,h,granite);
      for(const s of pair)rod(v(x+s*(r-.092),y,h),v(x+s*(r-.092),y,h+.91),.017,bronze,6);
    }
    for(const s of pair){
      const q=x+s*(r-.092);
      rod(v(q,d+.221,floor+1.07),v(q,d+1.681,floor+1.881),.031,brass,7);
    }
  }else{
    // Recessed display ledge, visible through the low group.
    B(a+.079,back-.924,floor,b-.084,back-.115,z+.61,oak);
    B(a+.061,back-.953,z+.607,b-.061,back-.082,z+.666,bronze);
    for(let i=0;i<4;i++){
      const u=a+.142+i*(2*r-.22)/4;
      B(u,back-.957,z-.065,u+.011,back-.936,z+.597,shadow);
    }
    for(const u of [a+.268,b-.268])rod(v(u,back-.455,z+.668),v(u,back-.455,z+.885),.045,brass,7);
    B(a+.163,back-.627,z+.882,b-.163,back-.268,z+.942,honey);
    B(a+.111,back-.743,t-.247,b-.111,back-.626,t-.196,k===0?glow:chalk);
  }
  panel(a,b,d+.031,z,t,g);
  const nx=stair?2:4,nz=stair?4:z>12?4:5;
  if(!stair&&z>8&&z<11){
    for(let j=0;j<22;j++)B(a+.031,d+.146,z+.1+j*.104,b-.038,d+.201,z+.159+j*.104,grey);
    for(const s of pair)B(x+s*r*.693-.014,d+.092,z,x+s*r*.693+.016,d+.156,t,bronzeLeaf);
  }
  for(let h=1;h<nx;h++){
    const u=a+2*r*h/nx;
    B(u-.013,d-.023,z,u+.013,d+.047,t,bronze);
    B(u-.004,d-.03,z,u+.006,d-.019,t,bronzeLeaf);
  }
  for(let j=0;j<=nz;j++){
    const h=z+j*(t-z)/nz,w=j===0||j===nz?.032:.012;
    B(a,d-.042,h-w,b,d+.058,h+w,bronze);
    if(!stair&&j>0&&j<nz)for(let i=1;i<nx;i++){
      const u=a+2*r*i/nx;
      B(u-.016,d-.05,h-.015,u+.017,d-.04,h+.015,bronzeLeaf);
    }
  }
}
function slit(x,z,t,r,round,k){
  reveal(x,r,z,t,.275,glazing(-7),true,k);
  for(const s of pair){
    const u=x+s*(r+.069);
    B(u-.072,-.14,z,u+.071,.208,t,honey);
    B(u-.043,-.168,z,u+.042,-.136,t,cut);
    const count=Math.ceil((t-z)/.51);
    for(let i=1;i<count;i++){
      const h=z+(t-z)*i/count;
      B(u-.072,-.17,h-.008,u+.073,.19,h+.009,shadow);
    }
  }
  B(x-r-.163,-.231,z-.141,x+r+.163,.282,z,cut);
  if(round){
    const p=(j,y)=>v(x+r*Math.cos(j*pi/14),y,t+r*Math.sin(j*pi/14));
    for(let j=0;j<14;j++){
      tri(v(x,.314,t),p(j,.314),p(j+1,.314),graphite);
      quad(p(j,0),p(j+1,0),p(j+1,.32),p(j,.32),honey);
      if(j%2===1)rod(v(x,.287,t),p(j,.287),.014,bronze,5);
    }
    arch(x,.021,t,r,.148,.208,cut,13);
    arch(x,.016,t,r+.149,.049,.149,honey,13);
  }else B(x-r-.137,-.114,t,x+r+.137,.133,t+.143,cut);
}
// Heights and head shapes differ at each landing. The side stair next
// to the curatorial block is one tread higher in the oblique photograph.
function side(l,r,x,west){
  const k=west?148:156;
  const lights=[
    [.763,2.168,.309,false],
    [3.211,5.073,.364,false],
    [7.352,8.668,.291,false],
    [9.71,11.09,.289,false],
    [13.286,14.687,.327,true],
  ];
  let z=-.152;
  for(const [i,[q,e,d,round]] of lights.entries()){
    const b=q+(west&&i===1?.132:0),t=e+(west&&i===1?.132:0);
    const h=t+(round?d+.26:.161);
    masonry(l,r,z,b,k+i,i<=1);
    masonry(l,x-d-.131,b,h,k+2*i,i===0);
    masonry(x+d+.131,r,b,h,k+3*i,i===0);
    panel(x-d-.134,x+d+.134,.356,t,h,shadow);
    slit(x,b,t,d,round,k+i);
    z=h;
  }
  masonry(l,r,z,19.778,k+12);
  ledge(l,r,2.605,.194);
  ledge(l,r,11.958,.181);
  B(l-.018,-.166,19.756,r+.012,1.029,20.237,honey);
  B(l-.044,-.194,20.195,r+.049,1.061,20.366,lead);
  B(l+.039,.514,17.431,r-.037,1.273,19.946,cut);
  for(let i=0;i<6;i++){
    const u=l+(r-l)*i/6;
    B(u+.008,-.198,19.782,u+(r-l)/6-.009,-.149,20.196,cut);
    B(u-.007,-.194,20.366,u+.02,1.057,20.398,zinc);
  }
}
function windowGroup(z,t){
  const g=glazing(-6);
  for(const k of [-1,0,1])reveal(k*1.866,.654,z,t,.501,g,false,k);
  for(const s of pair)for(const [x,r] of [[.933,.283],[2.755,.241]]){
    const m=s*x;
    B(m-r,-.094,z-.02,m+r,.546,t+.017,honey);
    B(m-r+.073,-.143,z+.224,m+r-.074,-.084,t-.239,cut);
    for(const [h,w] of [[z,.185],[t-.181,.181]]){
      B(m-r-.036,-.172,h,m+r+.035,.544,h+w,chalk);
      B(m-r-.073,-.212,h+.063,m+r+.074,.459,h+.125,cut);
    }
    for(const u of [m-r+.072,m+r-.072])rod(v(u,-.121,z+.186),v(u,-.121,t-.187),.049,chalk,7);
    for(let h=z+.937;h<t-.336;h+=.719)
      B(m-r+.092,-.149,h,m+r-.091,-.14,h+.011,shadow);
  }
  for(const h of [z-.153,t])B(-3.022,-.169,h,3.021,.62,h+.153,cut);
  ledge(-3.126,3.126,z-.01,.419);
}
// Oblique 2012 view by Richie Diesterheft. The tympanum contains pale
// veined losanges, repeated at smaller scale between the triplets. Each
// stone field is closed into its own beveled recess. Individual carved
// forms around the archivolt are an interpretation of the worn outline.
const rose=new M(0xaf8d83,.0212),vein=new M(0xc7a798,.0212),
  grey=new M(0xa39789,.0212), pearl=new M(0xd5c4ae,.0212);
function tablet(x,z,a,b,y,m){
  const point=(j,r,d)=>v(x+a*r*Math.cos(j*pi/2),y-d,z+b*r*Math.sin(j*pi/2));
  for(let j=0;j<4;j++){
    const ring=(s,t,d,f,w)=>quad(point(j,s,d),point(j+1,s,d),point(j+1,t,f),point(j,t,f),w);
    ring(1,.936,0,.021,grey);
    ring(.936,.833,.021,.017,j===1||j===2?pearl:vein);
    ring(.833,.781,.017,.006,shadow);
    const p=point(j,.781,.006),q=point(j+1,.781,.006);
    const r=v(x-.094*a,y-.014,z+.11*b);
    tri(p,q,r,j===1?vein:m);
    if(j===0||j===3){
      const t=p.add(q.sub(p).scale(.537));
      tri(p.add(r.sub(p).scale(.55)),t,t.add(q.sub(p).scale(.051)),cut);
    }
  }
}
function tympanumField(t,r){
  const p=(j,a,w=0)=>v(Math.cos(pi*j/42)*a,.051-w,t+Math.sin(pi*j/42)*a);
  for(let j=0;j<42;j++){
    tri(v(0,.051,t),p(j,r),p(j+1,r),pearl);
    quad(p(j,r*.91,.021),p(j,r*.992,.021),p(j+1,r*.992,.021),p(j+1,r*.91,.021),cut);
    quad(p(j+.08,2.588,.017),p(j+.08,2.718,.018),p(j+.912,2.718,.018),p(j+.912,2.588,.017),honey);
  }
  tablet(-.027,t+1.239,1.031,1.136,.025,rose);
  tablet(-.046,t+1.315,.609,.734,-.007,pearl);
  for(const s of pair){
    tablet(s*1.373,t+1.169,.633,.872,.024,s===1?rose:pearl);
    tablet(s*2.057,t+.649,.535,.573,.023,vein);
    tablet(s*.931,t+.398,.437,.368,.024,honey);
    tablet(s*.745,t+2.029,.343,.405,.026,vein);
    for(let k=0;k<3;k++){
      const x=s*(.136+k*.067);
      B(x-.011,-.044,t+1.223,x+.012,-.021,t+1.458-.029*k,grey);
    }
    // Ribbed inner shaft and two leaves under its capital.
    const x=s*3.376;
    for(let j=0;j<53;j++){
      const z=8.63+j*.126;
      rod(v(x-.122,-.292,z),v(x+.114,-.293,z+.116),.025,pearl,5);
    }
    for(const f of pair){
      boxSection(v(x,-.331,15.545),v(x+f*.263,-.439,15.94),.087,.088,honey);
      rod(v(x+f*.238,-.379,15.979),v(x+f*.238,-.516,15.979),.104,chalk,8);
      rod(v(x+f*.238,-.49,15.979),v(x+f*.238,-.529,15.979),.047,grey,8);
    }
  }
}
function archLeaves(t){
  for(let j=0;j<35;j++){
    const a=(j+.5)*pi/35;
    const p=(u,w,d)=>v(Math.cos(a)*w-Math.sin(a)*u,-d,t+Math.sin(a)*w+Math.cos(a)*u);
    const tip=p(0,3.61,.346),groin=p(0,3.404,.456),toe=p(0,3.326,.363);
    for(const s of pair){
      const edge=p(s*.118,3.468,.306),lobe=p(s*.081,3.565,.338);
      tri(...(s===1?[toe,groin,edge]:[toe,edge,groin]),s===1?shadow:honey);
      tri(...(s===1?[edge,groin,lobe]:[groin,edge,lobe]),cut);
      tri(...(s===1?[lobe,groin,tip]:[groin,lobe,tip]),pearl);
      boxSection(p(s*.034,3.375,.356),p(s*.105,3.591,.359),.032,.037,pearl);
    }
    rod(p(0,3.414,.42),p(0,3.414,.477),.044,chalk,7);
  }
  for(let j=0;j<67;j++){
    const a=(j+.5)*pi/67;
    const p=(u,w,d)=>v(Math.cos(a)*w-Math.sin(a)*u,-d,t+Math.sin(a)*w+Math.cos(a)*u);
    quad(p(0,3.163,.204),p(.054,3.224,.205),p(0,3.281,.202),p(-.055,3.224,.205),grey);
    rod(p(0,3.225,.209),p(0,3.225,.24),.024,cut,5);
  }
}
function tympanum(){
  const t=15.771,r=2.998;
  tympanumField(t,r);
  for(const [radius,w,d,m] of [[r,.154,.125,cut],[r+.158,.238,.228,honey],[r+.397,.168,.329,cut],
      [r+.568,.047,.337,shadow],[r+.617,.127,.213,honey]])arch(0,.059,t,radius,w,d,m,37);
  archLeaves(t);
  for(const s of pair){
    const u=s*3.36;
    B(u-.306,-.177,8.276,u+.307,.291,t,honey);
    for(const k of pair)rod(v(u+.151*k,-.156,8.389),v(u+.151*k,-.156,t-.091),.121,cut,9);
    for(const h of [8.19,t-.295,t-.105])B(u-.413,-.344,h,u+.41,.212,h+.221,chalk);
  }
  ledge(-3.381,3.381,15.802,.366);
  B(-2.999,-.166,15.206,2.999,.303,15.685,honey);
  for(let j=0;j<21;j++){
    const x=(j-10)*.271;
    B(x-.121,-.224,15.279,x+.122,-.11,15.589,cut);
    for(const s of pair){
      boxSection(v(x+s*.097,-.262,15.548),v(x+s*.051,-.305,15.323),.048,.059,honey);
      boxSection(v(x+s*.057,-.254,15.268),v(x+s*.023,-.276,15.477),.038,.055,pearl);
    }
    rod(v(x,-.222,15.552),v(x,-.359,15.552),.057,chalk,7);
  }
}
function crown(){
  // The metal ridge meets the raised ashlar gable, with lower flat
  // shoulders on both sides. No second pediment behind the masonry.
  const h=20.528,t=24.854,x=.718,a=-4.384,b=5.812;
  const y=-.019;
  tri(v(a,y,h),v(b,y,h),v(x,y,t),shadow);
  tri(v(a,1.353,h),v(x,1.353,t),v(b,1.353,h),honey);
  for(let j=0;j<17;j++){
    const p=j/17,q=(j+1)/17;
    const l=a+(x-a)*p,r=b+(x-b)*p,u=a+(x-a)*q,w=b+(x-b)*q;
    const z=h+p*(t-h),e=h+q*(t-h);
    const n=Math.max(1,Math.ceil((r-l)/.855));
    for(let i=0;i<n;i++){
      const at=(i,A,B,H,d)=>v(A+(B-A)*i/n,d,H);
      const A=at(i+.014,l,r,z+.009,-.082),B=at(i+.991,l,r,z+.009,-.082);
      const C=at(i+.984,u,w,e-.011,-.082),D=at(i+.015,u,w,e-.011,-.082);
      const m=[honey,sand,cut,chalk,honey,cut][(j%3+i)%6];
      if(j===16)tri(A,B,C,m);else quad(A,B,C,D,m);
      quad(A,at(i+.014,l,r,z+.009,y),at(i+.991,l,r,z+.009,y),B,shadow);
      tri(A,D,at(i+.015,u,w,e-.011,y),honey);
    }
  }
  for(const e of [a,b]){
    const A=v(e,-.084,h),ridge=v(x,-.084,t),d=Y.scale(1.443);
    if(e===a)quad(ridge,A,A.add(d),ridge.add(d),lead);
    else quad(A,ridge,ridge.add(d),A.add(d),lead);
    boxSection(A,ridge,.314,.535,cut);
    boxSection(A.add(Z.scale(.179)),ridge.add(Z.scale(.179)),.069,.608,zinc);
    boxSection(A.sub(Z.scale(.267)),ridge.sub(Z.scale(.267)),.094,.271,honey);
    for(let j=1;j<7;j++){
      const u=A.add(ridge.sub(A).scale(j/7));
      boxSection(u,u.add(ridge.sub(A).unit().scale(.019)),.359,.568,shadow);
    }
    const l=e===a?-5.991:b-.057,r=e===a?a+.058:6.682;
    B(l,-.247,h-.219,r,1.339,h+.117,cut);
    B(l-.023,-.283,h+.114,r+.025,1.361,h+.181,zinc);
  }
  B(a,.073,h-.27,b,1.461,h+.013,honey);
  B(-1.859,-.147,21.091,1.854,-.068,22.452,honey);
  B(-1.798,-.171,21.167,1.789,-.134,22.367,cut);
  for(let j=-2;j<=2;j++)tablet(j*.677,21.771,.39,.501,-.189,j%2?pearl:rose);
  tablet(0,22.944,.378,.419,-.145,grey);
  B(-.063,-.201,22.854,.055,-.115,23.951,vein);
}
function centre(){
  const l=-5.964,r=6.672;
  masonry(l,r,-.131,2.842,165,true);
  for(const [i,[a,b]] of [[l,-2.993],[2.993,r]].entries()){
    masonry(a,b,2.842,15.953,166+i);
    for(const u of [a+.024,b-.026])B(u-.051,-.096,2.749,u+.047,.128,15.958,honey);
  }
  windowGroup(2.85,6.154);
  masonry(-3,3,6.298,8.217,174);
  ledge(-3.286,3.286,8.366,.369);
  windowGroup(8.372,10.811);
  windowGroup(12.218,15.054);
  B(-3.033,-.088,10.965,3.029,.552,12.117,honey);
  for(const j of [-1,0,1]){
    const x=j*1.866;
    B(x-.789,-.122,11.039,x+.791,.063,12.02,cut);
    for(const n of [-1,0,1])tablet(x+n*.461,11.534,.297,.372,-.161,n===0?pearl:rose);
    for(const s of pair)B(x+s*.834-.071,-.182,10.963,x+s*.834+.071,.018,12.091,chalk);
  }
  // Backing above the relief starts at the inside face of its arch.
  // Clip out the semicircle so the lower level does not hide the tile.
  for(let j=0;j<36;j++){
    const point=(i,upper)=>{
      const u=pi*i/36;
      return v(3.04*Math.cos(u),0,upper?19.117:15.76+3.04*Math.sin(u));
    };
    quad(point(j+1,false),point(j,false),point(j,true),point(j+1,true),honey);
  }
  panel(-3.061,3.062,.145,15.202,19.221,shadow);
  for(const [i,[a,b]] of [[l,-3.035],[3.035,r]].entries())masonry(a,b,15.952,19.117,183+i);
  masonry(l,r,19.117,20.533,187);
  for(const u of [l,r]){
    B(u-.119,-.111,-.043,u+.141,.892,20.434,cut);
    B(u-.113,.726,17.37,u+.138,1.518,20.441,honey);
    for(let j=0;j<38;j++){
      const z=.251+j*.533;
      B(u-.121,-.113,z,u+.144,.891,z+.015,shadow);
    }
  }
  tympanum();crown();
}
export function southPavilion(l,r){
  side(l,-5.955,-8.199,true);
  side(6.653,r,8.988,false);
  // Short projecting return beside each three-storey stair tower.
  for(const x of [l,r]){
    const w=x<0?.194:-.176;
    B(x,-.064,17.428,x+w,1.012,20.214,honey);
    for(let j=0;j<9;j++){
      const z=17.59+.291*j;
      B(x-.03,-.082,z,x+.061,1.035,z+.011,shadow);
    }
  }
  place(v(0,-.492),X,centre);
}
