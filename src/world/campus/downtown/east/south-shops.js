// Ground-level L2 approach to Queen. Shop extents follow the CF
// 12.08.2026 plate. Tenancy here records the 2 May walk where the
// plate differs: RW&CO, Bailey Nelson, and the temporary PINK wall.
// No image, font or client artwork was extracted for the game.
import {
 B,M,v,tri,quad,strip,span,bay,pole,tube,type,TAU,elm,teak,white,steel,
 aluminium,brass,nickel,gasket,led,emitter,z,roof,warm,ivory,linen,chalk,
 whiteLight,lamp,wall,shell,clear,film,red,paper,plum,sky,blue,sapphire,
 dark,coal,stone,brassDark,gold,silver,oak,walnut,taupe,peach,olive,
 violet,face,pane,word,track,cube,stack,hanging,railRack,litShelf,
} from './display.js';
import {group,slab,ccw,plate,disk} from './construction.js';
import {eastLine,westLine,wBreak,eBreak,westEnd,eastEnd} from './rotunda-plan.js';
const pink=new M(0xe7d7df,.341),seam=new M(0xd6c4cc,.364),
  ink=new M(0x342836,.361),serif=new M(0x221a22,.351),
  porcelain=new M(0xe8e6dd,.369),ash=new M(0x595157,.343),marble=new M(0xbbb4a9,.0214),
  royal=new M(0x221f8d,.368),cyan=new M(0xb3d5f8,1.143),flame=new M(0xf6985c,.974),
  butter=new M(0xf6d7b7,.445),beechnut=new M(0xac8767,.0217),cedar=new M(0x71563b,.0217),
  copper=new M(0xa36939,.479),onyx=new M(0x28272a,.402),chalkboard=new M(0x323137,.382),
  iris=new M(0xaba4b9,.361),wool=new M(0x858484,.362),sandal=new M(0xcfad89,.376),
  ebony=new M(0x1e1517,.366),navy=new M(0x191457,.364),dune=new M(0xe5b186,.451),
  pewter=new M(0x706d67,.493),bark=new M(0x4c3b32,.0218),dull=new M(0x8a7462,.0217);
function collegiate(f,u,h){
  // Each stroke has a hollow centre and a chamfered corner. The block
  // letters are visible on the temporary enclosure in 184:1495/1499.
  const strokes=[
    [[0,0],[.201,0],[.201,.804],[0,.804]],[[.019,.804],[.514,.804],[.611,.711],[.611,.501],[.514,.423],[.201,.423]],
    [[.201,0],[.361,0]],[[.845,0],[1.241,0]],[[1.041,0],[1.041,.804]],[[.845,.804],[1.241,.804]],
    [[1.484,0],[1.726,0]],[[1.613,0],[1.613,.804],[1.478,.804]],[[1.631,.804],[2.101,0]],[[2.106,0],[2.106,.804]],[[2.007,.804],[2.249,.804]],
    [[2.461,.804],[2.61,.804],[2.61,0]],[[2.609,0],[2.464,0]],[[2.624,.376],[3.059,.804]],[[2.943,.804],[3.166,.804]],
    [[2.74,.518],[3.118,0]],[[2.969,0],[3.236,0]]];
  for(const [W,d,tint]of [[.149,-.019,serif],[.071,-.033,pink]]){
    for(const stroke of strokes){
      for(let j=1;j<stroke.length;j++){
        const [a,b]=stroke[j-1],[c,v]=stroke[j],l=Math.hypot(c-a,v-b),x=.5*W*(c-a)/l,y=.5*W*(v-b)/l;
        const P=(p,q)=>f.p(u+p-1.615,d,h+q-.402);
        quad(P(a-x+y,b-y-x),P(c+x+y,v+y-x),P(c+x-y,v+y+x),P(a-x-y,b-y+x),tint);
      }
    }
  }
}
function crest(f,x,h){
  // The small monochrome animal motif sits inside two bowed stems.
  const ring=[[-.42,.082],[-.365,.099],[-.339,.205],[-.222,.139],[-.174,.068],[.144,.042],[.254,.066],[.361,.199],[.328,.057],[.278,.015],[.283,-.07],[.343,-.224],[.287,-.251],[.179,-.115],[-.085,-.091],[-.121,-.189],[-.112,-.257],[-.183,-.243],[-.206,-.116],[-.283,-.044],[-.357,.008],[-.433,.009]];
  const p=([u,v])=>f.p(x+u,-.031,h+v);
  for(let k=0;k<ring.length;k++){
    const a=p([0,-.024]),b=p(ring[k]),c=p(ring[(k+1)%ring.length]);
    tri(a,b,c,serif);tri(a,c,b,serif);
  }
  for(const s of [-1,1])for(let k=0;k<7;k++){
    const p=(j,u=0)=>f.p(x+s*(.673*Math.sin(.112+j*.275)+u),-.024,h-.67+.183*j);
    tube(p(k),p(k+1),.012,serif,5);
    for(const t of [-1,1]){
      const A=p(k),B=p(k+.71,t*.121),C=p(k+1.043,t*.167),D=p(k+.405,t*.109);
      quad(A,B,C,D,serif);quad(A,D,C,B,serif);
    }
  }
}
function hoarding(){
  const [a,b]=face(true,-1343.372,-1312.751),f=bay(a,b),w=f.n;
  // Individually sized returns at the temporary entrance and the
  // recessed service opening. All text is separate raised geometry.
  const A=18.236,T=19.237;
  for(const [l,r]of [[0,A],[T,w]]){
    f.box(l,0,z-.053,r,.083,roof+.037,pink);
    f.box(l,-.041,z-.017,r,.041,z+.096,serif);
    const n=Math.round((r-l)/1.24);
    for(let k=1;k<n;k++){
      const x=l+k*(r-l)/n;
      f.box(x-.002,-.006,z+.096,x+.004,.01,roof,seam);
    }
    f.box(l,.03,roof-.049,r,.21,roof+.101,stone);
  }
  f.box(A,.02,z,T,.141,roof,pink);
  f.box(A+.029,-.013,z+.018,T-.032,.044,z+2.385,pink);
  for(const x of [A,T-.03]){
    f.box(x,-.038,z+.002,x+.031,.074,z+2.414,paper);
    f.box(x,-.025,z+.007,x+.031,.031,z+.103,ink);
  }
  f.box(A,-.044,z+2.387,T,.056,z+2.422,paper);
  f.box(T-.197,-.042,z+.932,T-.079,.01,z+1.011,pewter);
  f.box(T-.136,-.064,z+.872,T-.103,.007,z+.964,steel);
  collegiate(f,8.256,z+2.259);
  word(a,b,'COME SEE WHAT’S NEW',8.257,-.038,z+1.59,1.642,.139,ink,2,.031);
  crest(f,3.167,z+1.893);
  for(const c of [14.243,28.924]){
    word(a,b,'V',c-.183,-.034,z+1.991,.744,1.266,ink,1,.034);
    word(a,b,'S',c+.161,-.051,z+1.917,.53,1.108,ink,1,.027);
    word(a,b,'VICTORIA’S SECRET',c,-.029,z+1.098,1.165,.118,ink,1,.021);
  }
  word(a,b,'VICTORIA’S',22.944,-.022,z+2.413,2.751,.516,ink,1,.027);
  word(a,b,'SECRET',22.944,-.022,z+1.822,1.904,.462,ink,1,.027);
  // Fine body copy in the photograph is unresolved. Restrict the
  // relief to typographic colour and paragraph lengths.
  for(const [u,h]of [[8.254,1.311],[22.947,1.239]]){
    for(let i=0;i<5;i++){
      const x=u-.987+(i===4?.239:0);
      const y=z+h-.079*i;
      for(let k=0;k<(i===4?9:12);k++){
        const c=x+k*.172,j=((i*17+k*3)%5);
        f.box(c,-.017,y,c+.138-.011*j,.011,y+.009,ash);
        if(j!==3)f.box(c+.019,-.018,y+.007,c+.089,.009,y+.014+(j%2)*.006,ash);
      }
    }
  }
}
function rw(){
  const [a,b]=face(false,-1335.813,-1321.418),f=bay(a,b),w=f.n;
  // Dark blue faceted header, two bays to the north, stone end
  // panel to the south and a bright central entry at RW&CO.
  const depth=6.167,l=4.81,r=9.244;
  f.box(0,0,z-.041,w,depth,z+.055,marble);
  f.box(0,depth-.134,z,w,depth,roof,linen);
  f.box(0,.019,3.69,w,depth,roof,navy);
  f.box(.081,.233,3.638,w-.122,depth-.073,3.707,chalk);
  f.box(.782,-.124,3.291,w,.367,4.266,royal);
  f.box(1.039,-.163,3.294,w,.281,3.334,dark);
  f.box(.753,-.122,4.224,w,.578,roof,steel);
  word(a,b,'RW&CO.',w*.549,-.187,3.789,3.378,.639,whiteLight,1,.082,silver);
  for(const x of [0,w-.077])f.box(x,0,z,x+.089,depth,roof,stone);
  f.box(0,-.052,z,1.178,1.288,roof,wall);
  for(let j=0;j<12;j++){
    const u=z+.009+j*.355;
    const widths=j%2?[0,.383,1.18]:[0,.827,1.18];
    for(let k=0;k<2;k++)f.box(widths[k]+.005,-.079,u,widths[k+1]-.004,-.017,u+.344,
       (j+k)%3===0?stone:shell);
  }
  for(const [start,end,n]of [[1.194,l,2],[r,w,3]]){
    for(let j=0;j<n;j++){
      const x=start+j*(end-start)/n,t=x+(end-start)/n;
      f.box(x-.021,-.073,z+.07,x+.021,.131,3.337,dark);
      pane(f,x+.012,t-.013,0,z+.084,3.33);
    }
    f.box(start,-.057,z,end,.127,z+.131,black);
    f.box(start+.22,.063,z+.134,end-.133,1.48,z+.234,oak);
    f.box(start+.074,.081,3.199,end-.146,1.342,3.27,wall);
    track(f,start+.13,end-.12,.683,3.111,n*2);
  }
  for(const x of [1.263,l-.099,r,w-.094])f.box(x,-.08,z,x+.089,.116,3.348,coal);
  word(a,b,'RW',2.143,-.024,2.627,1.412,.746,royal,0,.009);
  word(a,b,'&CO',2.217,-.026,1.883,1.737,.738,royal,0,.01);
  word(a,b,'POLO',2.261,-.025,1.171,1.872,.501,royal,0,.009);
  for(const [x,m,s]of [[3.609,olive,'tee'],[10.016,peach,'jacket'],[11.089,sky,'tee'],[12.16,linen,'jacket'],[13.246,plum,'dress']]){
    hanging(f,x,1.021,2.584,.568,s==='dress'?1.414:.891,m,s);
    tube(f.p(x,1.019,2.717),f.p(x,1.019,3.243),.008,steel,5);
    stack(f,x-.227,.33,z+.267,3,.399,[linen,ivory,m]);
  }
  for(const [x,T]of [[1.42,4.918],[7.311,9.539],[10.607,13.727]]){
    railRack(f,x,4.91,T-x,2.429,[iris,wool,plum,linen,olive,dune],'jacket',8);
    f.box(x,4.568,2.53,T,5.31,2.663,walnut);
    f.box(x+.08,4.566,2.509,T-.046,4.627,2.533,warm);
  }
  for(let j=0;j<3;j++){
    const x=5.474+j*.91;
    f.box(x,2.635,z+.012,x+.884,3.456,z+.812,chalk);
    f.box(x-.016,2.593,z+.771,x+.903,3.519,z+.86,oak);
    for(let i=0;i<2;i++)stack(f,x+.067+i*.4,2.861,z+.86,3+j%2,.357,[linen,plum,sky,wool]);
  }
  track(f,.211,w-.385,2.433,3.511,12);
  emitter(f.p(w*.584,2.293,3.387),7.23,5.019,0xffdfbd,4);
}
const black=dark;
function pairOfFrames(f,u,d,h,m){
  // Two oval rims, bridge and folded temples for the optician.
  const P=(x,t,y=d)=>f.p(x,y,h+t);
  for(const k of [-1,1]){
    const c=u+k*.059;
    const p=t=>P(c+.051*Math.cos(t),.036*Math.sin(t));
    for(let j=0;j<8;j++)tube(p(TAU*j/8),p(TAU*(j+1)/8),.005,m,4);
    tube(P(c+k*.045,.006),P(c-.018,.011,d+.146),.005,m,4);
  }
  tube(P(u-.017,.013),P(u+.013,.009),.006,m,4);
}
function optical(){
  const [a,b]=face(false,-1343.634,-1335.813),f=bay(a,b),w=f.n;
  const depth=5.79;
  f.box(0,0,z-.012,w,depth,z+.066,stone);
  f.box(0,.033,3.649,w,depth,roof,chalk);
  f.box(.05,-.114,3.319,w-.046,.671,4.116,white);
  for(let i=0;i<12;i++){
    const c=.992+.531*i;
    const txt='BAILEYNELSON'[i],x=c+(i>5?.116:0);
    word(a,b,txt,x,-.199,3.746,.29,.31,onyx,2,.054);
    word(a,b,txt,x,-.138,3.738,.291,.328,lamp,2,.036);
  }
  for(let k=0;k<2;k++){
    const x=k?w-.364:0;
    f.box(x,.024,z+.038,x+.365,depth,4.201,k?wall:stone);
    f.box(x,-.066,z,x+.363,.552,3.383,ivory);
    f.box(x-.011,-.126,z,x+.368,.079,1.273,coal);
    f.box(x+.007,-.141,1.199,x+.351,.03,1.249,brass);
    if(k===1)word(a,b,'BN',x+.168,-.149,1.048,.248,.116,paper,1,.026);
  }
  f.box(.24,depth-.172,z+.022,w-.108,depth,3.888,butter);
  for(const x of [.673,w-2.164]){
    pane(f,x,x+1.501,.084,z+.068,3.307,film);
    f.box(x-.063,.018,z+.066,x-.017,.171,3.384,silver);
    f.box(x+1.505,.018,z+.066,x+1.536,.179,3.333,silver);
    f.box(x+.075,.291,z+.071,x+1.389,.963,1.165,x<1?stone:olive);
    f.box(x+.026,.236,1.129,x+1.405,.996,1.238,oak);
    for(let i=0;i<4;i++){
      const u=x+.253+i*.301;
      const h=1.249+(3-i)*.061;
      f.box(u-.129,.451,1.237,u+.126,.734,h,paper);
      pairOfFrames(f,u,.457,h+.036,[gasket,walnut,brass,olive][i]);
    }
    for(let j=0;j<3;j++){
      const u=x+.253+j*.417;
      const h=3.015+j*.093;
      f.box(u-.017,.497,h,u+.019,.536,3.65,copper);
      f.box(u-.117,.358,h-.163,u+.114,.691,h,brass);
      f.box(u-.109,.376,h-.18,u+.104,.657,h-.148,warm);
    }
  }
  for(const x of [.519,2.206,4.997]){
    f.box(x,depth-.509,z+.082,x+1.487,depth-.167,2.841,resin);
    for(let i=0;i<5;i++){
      const h=.926+i*.345;
      f.box(x+.071,depth-.701,h,x+1.411,depth-.344,h+.038,wall);
      f.box(x+.073,depth-.697,h-.013,x+1.387,depth-.628,h+.009,warm);
      if(i%2===0)for(let j=0;j<4;j++)pairOfFrames(f,x+.274+j*.324,depth-.668,h+.082,[coal,brass,walnut,sky][(i+j)%4]);
    }
  }
  track(f,.611,w-.426,1.814,3.513,8,warm,.047);
  track(f,.719,w-.597,3.81,3.514,7,warm,.047);
  emitter(f.p(w*.5,1.357,3.479),5.661,5.519,0xffbc86,4);
}
const resin=new M(0x775943,.0218);
function fruit(f,u,h){
  // Offset leaf and casting. The profile is a fresh silhouette, not
  // a textured logo. The device wall has a cut edge, not glazing.
  const ring=[[-.02,.306],[.117,.389],[.236,.387],[.336,.345],[.397,.282],
    [.309,.196],[.282,.115],[.293,.014],[.338,-.059],[.429,-.117],[.367,-.237],
    [.28,-.366],[.204,-.416],[.104,-.415],[0,-.382],[-.176,-.431],[-.308,-.381],
    [-.408,-.229],[-.458,-.069],[-.459,.113],[-.414,.267],[-.309,.357],[-.179,.386]];
  for(let i=0;i<ring.length;i++){
    const [a,b]=ring[i],[x,y]=ring[(i+1)%ring.length];
    const p=f.p(u+a,-.064,h+b),q=f.p(u+x,-.064,h+y);
    tri(f.p(u,-.064,h),q,p,whiteLight);
    quad(p,q,f.p(u+x,-.017,h+y),f.p(u+a,-.017,h+b),lamp);
  }
  const m=f.p(u+.046,-.073,h+.546);
  const leaf=[[.008,.404],[.133,.434],[.208,.526],[.247,.664],[.104,.627],[.009,.551],[-.034,.432]];
  for(let i=0;i<leaf.length;i++){
    const [a,b]=leaf[i],[x,y]=leaf[(i+1)%leaf.length];
    tri(m,f.p(u+a,-.074,h+b),f.p(u+x,-.074,h+y),whiteLight);
  }
}
function deviceRoom(){
  const [a,b]=face(false,wBreak,-1343.634),f=bay(a,b),w=f.n;
  const d=7.928;
  // A broad flush luminant end wall precedes black-framed pivoting
  // doors and two rows of tables; no mirrored array of shop signs.
  f.box(-.113,.018,z-.054,w,d,z+.061,porcelain);
  f.box(0,d-.126,z,w,d+.088,roof,stone);
  f.box(0,0,4.041,w,d,roof+.051,porcelain);
  f.box(0,-.029,3.921,w,.171,4.14,wall);
  for(const [l,r]of [[0,1.449],[w-8.167,w]]){
    f.box(l,0,z+.037,r,d,4.068,porcelain);
    f.box(l,-.026,z+.022,r,.136,z+.086,stone);
  }
  fruit(f,w-3.502,z+2.149);
  const N=8,l=1.467,r=w-8.167;
  for(let i=0;i<N;i++){
    const u=l+i*(r-l)/N,t=l+(i+1)*(r-l)/N;
    const d=i%2===0?-.543:.543;
    const A=f.p(u,.599,z),B=f.p(t-.117,.599+d,z);
    const g=bay([A.x,A.y],[B.x,B.y]);
    pane(g,0,g.n,0,z+.086,3.912,clear);
    for(const x of [0,g.n-.032])g.box(x,-.032,z+.046,x+.039,.036,3.941,black);
    g.box(0,-.032,z+.036,g.n,.039,z+.081,black);
    g.box(0,-.032,3.921,g.n,.039,3.963,black);
    g.box(.281,-.087,z+.846,.316,.072,z+1.661,gasket);
    f.box(t-.023,.532,3.953,t+.028,.671,4.159,steel);
  }
  const displays=[coal,blue,flame,sky,ink,sapphire,led];
  for(let j=0;j<5;j++){
    const l=1.956+j*3.976;
    for(let i=0;i<2;i++){
      const y=2.191+i*3.048;
      f.box(l,y,z+.871,l+2.631,y+1.193,z+.989,beechnut);
      for(const a of [l+.076,l+2.439])f.box(a,y,z+.034,a+.104,y+1.19,z+.914,oak);
      for(let k=0;k<(j===1||j===3?7:4);k++){
        const small=j===1||j===3,x=l+.273+k*(small?.346:.631);
        const M=displays[(i+j*3+k)%displays.length];
        if(small){
          f.box(x-.031,y+.377,z+.989,x+.036,y+.487,z+1.078,nickel);
          f.box(x-.048,y+.386,z+1.012,x+.047,y+.411,z+1.194,coal);
          f.front(x-.044,x+.043,y+.383,z+1.022,z+1.173,M);
        }else{
          f.box(x-.117,y+.611,z+.988,x+.096,y+.797,z+1.014,silver);
          f.box(x-.034,y+.633,z+1.014,x+.035,y+.761,z+1.292,aluminium);
          f.box(x-.255,y+.617,z+1.141,x+.257,y+.668,z+1.478,coal);
          f.front(x-.239,x+.24,y+.614,z+1.18,z+1.462,M);
          f.box(x-.173,y+.216,z+.992,x+.161,y+.356,z+1.031,white);
        }
      }
    }
  }
  for(let i=0;i<6;i++){
    const e=1.217+i*1.086;
    f.box(.417,e,3.948,w-.477,e+.927,4.06,paper);
    f.box(1.549,e+.051,3.926,r-.075,e+.851,3.97,i%2?shell:whiteLight);
  }
  for(const l of [5.212,16.249])emitter(f.p(l,2.617,3.821),6.357,6.114,0xffe2d1,4);
  const edge=[westLine(wBreak),wBreak];
  const g=bay(westEnd,edge);
  g.box(0,.018,z-.027,g.n,1.187,roof+.082,porcelain);
  g.box(0,-.07,z,g.n,.083,z+.114,stone);
  for(let j=0;j<Math.floor(g.n/.893);j++){
    const u=j*.891+.167;
    g.box(u,-.013,z+.084,u+.011,.033,roof,marble);
  }
}
export function westShops(){
  group('CF • RW&CO blue room and Bailey Nelson eyewear cases');
  rw();optical();
  group('CF • west pivot glass, device tables and south corner');
  deviceRoom();
  group('CF • May 2026 lease works in front of Victoria’s Secret');
  hoarding();
}

