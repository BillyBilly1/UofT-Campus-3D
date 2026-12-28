// 315 Bloor W. Based on the close-up of the former Dominion
// Meteorological Building in the restoration architect's project file.
// The local origin is the middle of the door. -Y points at Bloor.
import { scene } from '../../../../engine/geometry/context.js';
import { B,M,v,quad,tri,rod,inscription,emitter,glazing,brass,pair,iron,lead } from './fittings.js';
import { boxSection } from '../quad/core/sport.js';

const ochre=new M(0xb69c76,.0212),light=new M(0xc7b48e,.0212),
  cut=new M(0xad8d64,.0212),brown=new M(0x735537,.0212),shade=new M(0x60472e,.0212),
  filet=new M(0xceae81,.0212),warm=new M(0xa88c69,.0212),edge=new M(0x514635,.31),
  metal=new M(0x423d37,.46),oak=new M(0x89442b,.0218),rail=new M(0x9f5839,.0218),
  heart=new M(0x652f1e,.0218),red=new M(0x7d4430,.0218),steel=new M(0x777573,.45),
  marble=new M(0xd1c7aa,.0212),lamp=new M(0xf6c274,1.55),
  mat=new M(0x6d4b33,.0218),glass=glazing(-6);
const spring=3.912;
const P=(t,r,y)=>v(r*Math.sin(t),y,spring+r*Math.cos(t));
const line=(a,b,d,m,bottom=d)=>rod(a,b,d,m,6,bottom);

// Wedge in a concentric archivolt, including the underrun and the
// extrados. The little bead and the great voussoirs have different joints.
function span(r,R,y,b,m,n=37,gap=.0019){
  for(let i=0;i<n;i++){
    const a=Math.PI*(i/n-.5)+gap,t=Math.PI*((i+1)/n-.5)-gap;
    const p=P(a,r,y),q=P(t,r,y),s=P(t,R,y),w=P(a,R,y);
    quad(p,q,s,w,m);
    quad(q,p,P(a,r,b),P(t,r,b),brown);
    quad(w,s,P(t,R,b),P(a,R,b),m);
    if(gap>.001){
      quad(p,w,P(a,R,b),P(a,r,b),warm);
      quad(s,q,P(t,r,b),P(t,R,b),cut);
    }
  }
}
function bead(r,y,w,m,n=52){
  for(let i=0;i<n;i++)line(P(Math.PI*(i/n-.5),r,y),P(Math.PI*((i+1)/n-.5),r,y),w,m);
}
function schoolName(){
  const start=scene.v.length;
  inscription('MUNK SCHOOL OF GLOBAL AFFAIRS',-2.974,-.896,0,5.948,.149,metal);
  for(let k=start;k<scene.v.length;k++){
    const vert=scene.v[k],p=vert.p,n=vert.n;
    const t=p.x/2.069,a=Math.cos(t),b=Math.sin(t);
    vert.p=P(t,1.981+p.z,p.y);
    vert.n=v(a*n.x+b*n.z,n.y,a*n.z-b*n.x);
  }
}
// Two crossing foliated ribbons form lozenges above the inner carved
// order. Each crossing has a recessed middle and a twisted roll behind.
function lace(){
  const n=19,step=Math.PI/n;
  for(let i=0;i<n;i++){
    const t=step*(i+.5)-Math.PI*.5;
    const a=t-step*.5,b=t+step*.5;
    for(const side of pair){
      const p=P(t+step*.48*side,1.521,-.71);
      const q=P(t,1.68,-.811);
      const r=P(t-step*.469*side,1.852,-.84);
      line(p,q,.021,ochre,.041);line(q,r,.041,light,.024);
      const x=P(t+step*.43*side,1.839,-.805);
      line(P(t,1.688,-.84),x,.011,filet,.037);
      for(let j=0;j<3;j++){
        const A=P(t+step*.015*side,1.744+j*.043,-.837),B0=P(t+step*(.113+.119*j)*side,1.797+j*.023,-.851);
        const C=P(t+step*.01*side,1.802+j*.026,-.818);
        if(side>0)tri(A,B0,C,filet);else tri(B0,A,C,filet);
      }
    }
    const m=P(t,1.726,-.753);
    tri(P(a,1.846,-.79),m,P(b,1.846,-.79),cut);
    for(let j=0;j<6;j++){
      const u=a+step*j/6,k=u+step/6;
      const A=P(u,2.215,-.944),B0=P(k,2.215,-.944),C=P((u+k)/2,2.261,-.925);
      const D=P((u+k)/2,2.228,-.991);
      tri(A,B0,D,light);tri(B0,C,D,brown);tri(C,A,D,ochre);
    }
  }
}
// Small modeled bosses have a broad base bedded in the stone, a raised
// brow and a tapered face. Use the same carved relief in the lion's mane.
function boss(a,x,z,d,m,h=8){
  const P0=(i,t,w)=>a.add(v(x*t*Math.cos(2*Math.PI*i/h),-w,z*t*Math.sin(2*Math.PI*i/h)));
  const end=a.add(v(0,-d,0));
  for(let i=0;i<h;i++){
    quad(P0(i,1,0),P0(i+1,1,0),P0(i+1,.64,d*.786),P0(i,.64,d*.786),m);
    tri(P0(i,.64,d*.786),P0(i+1,.64,d*.786),end,m);
  }
}
function head(p,r,k){
  const at=(x,z,y)=>p.add(v(x*r,-y*r,r*z));
  boss(p,.92*r,1.13*r,.75*r,ochre);
  for(const t of pair){
    line(at(.08*t,.163,.734),at(.643*t,.267,.541),r*.138,filet,.086*r);
    boss(at(.331*t,.042,.674),r*.146,r*.105,r*.068,shade,6);
    line(at(.29*t,-.202,.646),at(.498*t,-.517,.516),r*.141,cut,.04*r);
    if(k!==0)boss(at(.848*t,.19,.117),.215*r,.376*r,.225*r,warm,6);
  }
  line(at(0,.214,.771),at(0,-.296,.892),.083*r,light,.181*r);
  line(at(-.223,-.563,.59),at(.216,-.543,.622),.055*r,brown);
  if(k===0)boss(at(.019,-.813,.282),.336*r,.503*r,.404*r,light,6);
}
function foliation(){
  for(let i=0;i<17;i++){
    const t=Math.PI*((i+.5)/17-.5);
    if(!(i%2))head(P(t,1.313,-.544),.106,i===8?0:i);
    else{
      const p=P(t,1.311,-.536);
      for(let k=0;k<6;k++){
        const a=t+k*Math.PI/3;
        const q=p.add(v(.097*Math.sin(a),-.032,.097*Math.cos(a)));
        const b=p.add(v(.048*Math.sin(a+.499),-.083,.048*Math.cos(a+.499)));
        tri(p,q,b,light);tri(b,q,p,ochre);
        line(q,b,.011,filet);
      }
      boss(p.add(v(0,-.066,0)),.031,.029,.023,cut,6);
    }
    if(i>0){
      const a=t-Math.PI/34;
      line(P(a,1.176,-.549),P(a,1.472,-.595),.014,light);
    }
  }
}
// The royal arms on the tympanum: a crowned, quartered escutcheon,
// lion and unicorn supporters, curling tails and a folded motto ribbon.
// Scrolls and animals are hand traced in relief at the portal scale.
function arms(){
  const Q=(x,z,d=0)=>v(x,-.388-d,spring+z);
  const cord=(a,b,w,m=light,q=w)=>line(Q(...a),Q(...b),w,m,q);
  for(const t of pair){
    const mane=t<0;
    const sh=(x,z,d)=>Q(x*t,z,d);
    const R=(a,b,w,m=ochre,e=w)=>line(sh(...a),sh(...b),w,m,e);
    R([.343,.359,.018],[.616,.234,.01],.081,ochre,.093);
    R([.607,.228,.007],[.732,.119,.012],.058,cut,.026);
    R([.72,.128,.018],[.79,.099,.031],.031,light,.017);
    R([.607,.254,.029],[.531,.126,.032],.053,ochre,.024);
    R([.531,.126,.032],[.484,.124,.027],.02);
    R([.405,.332,.022],[.335,.483,.01],.102,ochre,.069);
    R([.35,.463,.038],[.24,.438,.039],.047,light,.031);
    R([.361,.36,.042],[.174,.371,.058],.03,filet,.018);
    R([.392,.285,.04],[.17,.216,.049],.036,light,.021);
    R([.632,.251,.006],[.709,.314,.012],.021,light,.014);
    R([.709,.314,.012],[.688,.36,.015],.014);
    R([.686,.36,.015],[.642,.347,.015],.014,light,.024);
    boss(sh(.334,.484,.044),.064,.055,.038,light,7);
    boss(sh(.304,.492,.079),.009,.009,.006,shade,6);
    R([.36,.505,.032],[.381,.568,.051],.026,filet,.003);
    if(mane)for(let j=0;j<6;j++){
      const p=.037*j;
      R([.373+p*.43,.525-p,.06],[.423+p*.49,.499-p,.021],.023,cut,.012);
    }
    else R([.308,.514,.036],[.184,.626,.06],.016,filet,.0019);
    for(let k=0;k<3;k++){
      const a=k*.189,b=a+.191;
      const H=x=>.069+(.021*Math.cos(x*15));
      quad(sh(a,H(a)-.027,.067),sh(b,H(b)-.027,.074),sh(b,H(b)+.04,.074),sh(a,H(a)+.04,.067),light);
      quad(sh(a,H(a)+.04,.067),sh(b,H(b)+.04,.074),sh(b,H(b)-.027,.074),sh(a,H(a)-.027,.067),light);
      R([b,H(b)-.042,.092],[b,H(b)+.038,.066],.008,cut);
    }
    for(const x of [.19,.266,.443]){
      R([x,.088,.073],[x+.068,.168,.068],.021,filet,.008);
      R([x+.03,.122,.071],[x+.112,.145,.053],.017,ochre,.009);
    }
  }
  inscription('DIEU ET MON DROIT',-.516,-.482,spring+.047,1.011,.043,brown);
  boss(Q(0,.307,.003),.237,.226,.086,light,16);
  const rim=[[-.147,.449],[.147,.449],[.138,.261],[.088,.19],[0,.158],[-.088,.19],[-.138,.261],[-.147,.449]];
  for(let j=0;j<7;j++){
    const a=[...rim[j],.122],b=[...rim[j+1],.122];
    tri(Q(0,.307,.128),Q(...b),Q(...a),cut);
    cord(a,b,.011,light);
  }
  cord([0,.169,.134],[0,.453,.134],.008);cord([-.144,.309,.136],[.145,.309,.136],.008);
  for(const t of pair)for(const h of [.232,.356]){
    cord([t*.046,h,.131],[t*.109,h+.025,.134],.013,filet,.007);
    cord([t*.108,h+.024,.131],[t*.081,h+.048,.133],.006);
  }
  for(const x of [-.102,0,.102]){
    cord([x,.484,.074],[x*1.29,.579,.047],.036,ochre,.017);
    boss(Q(x*1.29,.573,.067),.028,.022,.022,light,7);
  }
  cord([-.139,.504,.084],[.139,.504,.084],.024,filet);
  cord([0,.568,.061],[0,.665,.062],.011);cord([-.034,.628,.064],[.034,.628,.064],.011);
}
function orders(){
  for(let j=0;j<48;j++){
    const a=Math.PI*(j/48-.5),b=a+Math.PI/48;
    tri(v(0,-.377,spring),P(b,.963,-.377),P(a,.963,-.377),warm);
    quad(P(a,.918,-.399),P(b,.918,-.399),P(b,2.319,-.399),P(a,2.319,-.399),brown);
  }
  for(const [a,b,y,m,n] of [[.826,.914,-.407,ochre,17],[.914,1.057,-.452,light,19],
      [1.056,1.182,-.513,cut,19],[1.182,1.452,-.542,warm,17],
      [1.453,1.57,-.641,ochre,23],[1.57,1.837,-.681,shade,19],
      [1.837,1.918,-.861,filet,27],[1.918,2.188,-.887,ochre,15],
      [2.189,2.265,-.921,cut,35],[2.266,2.31,-.951,metal,31]]){
    span(a,b,y,-.308,m,n);
  }
  for(const [r,y,w,m] of [[.934,-.445,.019,light],[1.079,-.521,.029,light],
      [1.163,-.538,.041,ochre],[1.485,-.644,.051,light],[1.874,-.856,.032,ochre],
      [2.185,-.907,.018,light],[2.279,-.944,.026,metal]])bead(r,y,w,m);
  lace();foliation();schoolName();arms();
}
function column(x,y,r){
  const p=z=>v(x,y,z);
  for(const [a,b,n,m,u] of [[1.659,1.76,1.526,1.463,light],[1.759,1.813,1.167,1.144,cut],
      [1.806,1.861,1.353,1.301,marble],[1.851,1.91,1.051,1.041,warm],
      [1.909,3.518,1.007,.922,ochre],[3.507,3.544,1.12,1.123,filet],
      [3.535,3.747,1.019,1.592,cut],[3.746,3.79,1.644,1.601,light]]){
    rod(p(a),p(b),r*n,u,13,r*m);
  }
  for(let j=-3;j<=3;j++){
    const a=j*.57;
    const at=(h,m,t=0)=>v(x+Math.sin(a+t)*r*m,y-Math.cos(a+t)*r*m,h);
    line(at(3.556,1.12),at(3.689,1.523,.213),.018,light,.028);
    line(at(3.689,1.523,.213),at(3.726,1.726,.307),.028,ochre,.009);
    line(at(3.716,1.69,.299),at(3.687,1.721,.376),.01,warm,.019);
  }
  head(v(x,y-r*1.438,3.675),r*.529,3);
  for(const [z,u,h,m] of [[1.566,1.581,.107,light],[3.778,1.631,.034,brown],
    [3.812,1.784,.041,ochre],[3.853,1.62,.022,brown],[3.875,1.821,.048,light]])
    B(x-r*u,y-r*u,z,x+r*u,y+r*u,z+h,m);
}
function door(){
  // Two arched panes and four lower panels per leaf. Continuous room
  // behind the four holes, visible between the paired brass handles.
  B(-1.16,2.56,1.565,1.162,2.704,3.967,mat);
  B(-1.11,-.062,1.555,1.118,2.577,1.586,oak);
  B(-1.11,-.148,3.703,1.118,2.584,3.78,oak);
  B(-1.241,-.514,3.727,1.24,.026,3.925,ochre);
  B(-1.256,-.545,3.876,1.255,-.411,3.922,light);
  for(const t of pair){
    const x=.514*t;
    B(.99*t,-.194,1.581,1.154*t,2.581,3.74,heart);
    B(1.046*t,-.361,1.58,1.225*t,.042,3.741,warm);
    B(x-.512,-.036,1.573,x+.512,.07,2.817,oak);
    B(x-.509,-.063,1.58,x+.512,-.029,1.748,steel);
    for(const u of [x-.452,x,x+.452])B(u-.053,-.086,2.788,u+.053,.081,3.716,rail);
    for(const u of [x-.207,x+.207]){
      for(const z of [1.831,2.241]){
        B(u-.181,-.066,z,u+.181,-.028,z+.323,rail);
        B(u-.147,-.083,z+.029,u+.147,-.053,z+.294,red);
        B(u-.124,-.104,z+.062,u+.124,-.078,z+.272,oak);
      }
      const Q=(j,r,y)=>v(u+r*Math.cos(Math.PI*j/14),y,3.382+r*Math.sin(Math.PI*j/14));
      quad(v(u-.175,.017,2.883),v(u+.175,.017,2.883),v(u+.175,.017,3.382),v(u-.175,.017,3.382),glass);
      for(let j=0;j<14;j++){
        const a=Q(j,.169,-.084),b=Q(j+1,.169,-.084),c=Q(j,.212,-.084),d=Q(j+1,.212,-.084);
        quad(a,c,d,b,rail);line(c,d,.012,heart);
        quad(a,b,Q(j+1,.169,.064),Q(j,.169,.064),heart);
        quad(c,v(c.x,c.y,3.714),v(d.x,d.y,3.714),d,oak);
        tri(v(u,.017,3.382),Q(j,.17,.017),Q(j+1,.17,.017),glass);
      }
      for(const dir of pair){
        const a=u+.176*dir;
        B(a-.015,-.101,2.872,a+.016,.031,3.386,heart);
        B(a-.01,-.111,2.872,a+.01,-.093,3.386,rail);
      }
    }
    for(const h of [1.76,2.147,2.559,2.78,3.64])B(x-.49,-.099,h,x+.487,.04,h+.101,rail);
    B(x-.478,-.071,2.81,x+.473,.027,2.899,red);
    B(x-.155,-.121,2.623,x+.157,-.093,2.729,brass);
    B(x-.14,-.13,2.64,x+.135,-.119,2.716,metal);
    for(const z of [2.414,3.487])line(v(t*.108,.017,z),v(t*.108,-.274,z),.024,brass);
    line(v(t*.108,-.254,2.311),v(t*.108,-.254,3.563),.024,brass);
    B(.001*t,-.098,1.756,.052*t,-.057,3.647,heart);
    B(1.101*t,-.446,2.683,1.199*t,-.362,2.833,iron);
    B(1.116*t,-.45,2.735,1.187*t,-.441,2.812,lamp);
    emitter(v(.481*t,.826,3.125),3.1,17,0xffd297);
    B(x-.142,.548,3.224,x+.142,.856,3.326,lamp);
    for(const z of [1.723,2.653,3.546])B(.987*t,-.202,z,1.047*t,-.13,z+.094,metal);
  }
}
export function portal(){
  door();orders();
  for(const t of pair){
    for(const [x,y,b] of [[1.319,-.582,.124],[1.662,-.776,.141]]){
      B(t*(x-.186),y+.076,1.539,t*(x+.201),.04,spring,cut);
      column(t*x,y,b);
    }
    B(1.808*t,-.809,1.441,2.314*t,-.176,3.937,ochre);
    for(let j=0;j<4;j++)B(1.827*t,-.823,1.532+j*.529,2.326*t,-.226,2.052+j*.529,j%2?ochre:warm);
    for(const [z,w,h,m] of [[1.514,.092,.242,cut],[3.638,.027,.091,light],[3.717,.061,.155,ochre],
      [3.869,.072,.039,brown],[3.908,.086,.044,edge]])B(1.826*t,-.856-w,z,(2.311+w)*t,-.284,z+h,m);
    for(let j=0;j<8;j++){
      const x=(1.827+j*.064)*t;
      const A=v(x,-.925,3.849),B0=v(x+.061*t,-.925,3.849),C=v(x+.031*t,-.935,3.755);
      const F=v(x+.03*t,-.975,3.822);
      tri(A,B0,F,light);tri(B0,C,F,cut);tri(C,A,F,warm);
      tri(B0,A,F,light);tri(C,B0,F,cut);tri(A,C,F,warm);
    }
  }
  emitter(v(0,-1.101,3.617),5.417,29,0xffdbac,2);
}
