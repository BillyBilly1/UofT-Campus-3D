// Bay 2100-418 looks southwest. The entrance pairs are separate from
// the two glazed drums, and the metal mullions continue above the doors.
// Portraits in the original interior photos are deliberately not used.
import {
 B,v,M,quad,pole,group,strip,slab,bay,span,tube,gasket,nickel,white,
 bronze,aluminium,steel,brass,teak,elm,led,warm,type,TAU,plate,sides,curtain,
}from './construction.js';
import {
 lobby,eastAisle,desk,lifts,entrances,drums,northColumns,northFace as T,floor as z,
}from './dundas-plan.js';
import {lobbyTop as head}from './dundas-tower.js';
const bone=new M(0xdacfb6,.023),crema=new M(0xbaad95,.0217),
  plaster=new M(0xeeeada,.34),column=new M(0xe0dfd5,.36),cooled=new M(0xd2d9d6,.491),
  bronzeS=new M(0x9a7452,.486),anodized=new M(0xacb4b9,.563),ebony=new M(0x333638,.466),
  stone=new M(0xaca695,.0216),shadow=new M(0x71695e,.364),flint=new M(0x4b5155,.437),
  blade=new M(0xd3c5af,.496),green=new M(0x3d5942,.407),glass=new M(0xa3b7bd,-8.165),
  cyan=new M(0x70b8c3,.617),dark=new M(0x172436,.359),pearl=new M(0xdedfd6,.452),
  pepper=new M(0x504a47,.42),ivory=new M(0xe2d6c5,.0215),
  walnut=new M(0xa55d38,.0218),rust=new M(0x8c5239,.0218),
  light=new M(0xfff5cf,1.624),whiteText=new M(0xecf7ff,1.177);
const transom=3.168,frame=5.201;
function glazing(f,l,r,y,b,t){
  f.front(l,r,y,b,t,glass);
  f.front(r,l,y+.012,b,t,glass);
}
function drum(x){
  const y=-1012.872,r=1.218;
  pole(x,y,z-.035,z+.027,r+.056,stone,48);
  pole(x,y,z+.017,z+.038,r+.025,anodized,48);
  pole(x,y,z+.029,z+.043,r-.068,pepper,48);
  pole(x,y,z+.038,transom-.423,.065,cooler,12);
  pole(x,y,transom-.363,transom-.025,r+.036,cooler,48);
  pole(x,y,transom-.455,transom-.352,r+.031,flint,48);
  pole(x,y,transom-.405,transom-.387,r+.041,crema,48);
  pole(x,y,transom-.036,transom+.003,r+.047,white,48);
  const edge=(a,s=r)=>[x+Math.cos(a)*s,y+Math.sin(a)*s];
  for(const offset of [0,Math.PI]){
    const chord=Array.from({length:11},(_,j)=>edge(offset-.856+j*.1712));
    for(let i=0;i<10;i++){
      const f=bay(chord[i],chord[i+1]);
      glazing(f,0,f.n,0,z+.091,transom-.46);
    }
    for(const n of [0,5,10])pole(...chord[n],z+.084,transom-.44,n===5?.021:.034,belt,8);
    strip(chord,.044,-.028,z+.03,z+.134,belt);
    strip(chord,.017,-.017,z+1.143,z+1.169,cooler);
  }
  for(let i=0;i<3;i++){
    const f=bay([x,y],edge(TAU*i/3-.281,r-.044));
    glazing(f,.002,f.n,0,z+.135,transom-.51);
    f.box(f.n-.043,-.022,z+.113,f.n+.006,.034,transom-.444,belt);
    for(const h of [z+.071,transom-.53])f.box(.059,-.036,h,f.n+.018,.044,h+.069,cooler);
    f.box(.105,-.043,z+1.02,f.n-.019,.05,z+1.056,belt);
  }
  span([x+.711,y+1.24],[x-.711,y+1.24],w=>{
    type('1 Dundas',w*.5,-.021,transom-.189,1.178,.156,dark,0,.015);
  });
}
const belt=new M(0xa1aaac,.494),cooler=new M(0xe2e3db,.415);
function vestibule(){
  const L=lobby[0],R=lobby[2],f=bay([R,T],[L,T]);
  const split=[L,drums[0]-1.188,drums[0]+1.188,entrances[0]-.997,entrances[0]+.997,
    entrances[1]-.997,entrances[1]+.997,drums[1]-1.188,drums[1]+1.188,R];
  const panel=(a,b,lo,hi)=>{
    const N=Math.max(1,Math.round((b-a)/.823));
    glazing(f,R-b,R-a,.036,lo,hi);
    for(let j=1;j<N;j++){
      const x=a+j*(b-a)/N;
      B(x-.031,T-.074,lo,x+.024,T+.049,hi,cooled);
    }
  };
  for(let n=0;n<split.length-1;n++){
    const a=split[n],b=split[n+1];
    if(!(n%2)){
      panel(a,b,z+.074,transom);
      B(a,T-.033,z+.002,b,T+.056,z+.105,anodized);
      B(a,T-.035,2.434,b,T+.043,2.488,anodized);
      for(const h of [1.197,1.248])B(a,T+.002,h,b,T+.059,h+.025,cooled);
    }
    B(a-.054,T-.062,z+.005,a+.05,T+.072,transom,aluminium);
  }
  panel(L,R,transom+.077,frame);
  B(L,T-.188,transom-.035,R,T+.086,transom+.092,cooler);
  B(L,T-.077,frame-.102,R,T+.077,frame,anodized);
  for(const x of entrances){
    for(const s of [1,-1]){
      const l=x+s*.996,d=T-1.744;
      const g=bay([l,T],[l,d]);
      glazing(g,.04,g.n-.041,0,z+.169,transom-.079);
      for(const h of [z+.016,transom-.13])g.box(0,-.028,h,g.n,.057,h+(h<1?.169:.126),cooled);
      g.box(g.n-.056,-.037,z+.069,g.n,.043,transom-.052,belt);
      g.box(.172,-.067,z+1.192,g.n-.256,.054,z+1.221,anodized);
      g.box(g.n-.229,-.121,z+.901,g.n-.188,.088,z+1.247,gasket);
      g.box(g.n-.255,-.144,z+.886,g.n-.153,-.104,z+1.262,anodized);
      g.box(.018,-.084,z+.034,.183,.09,z+.169,flint);
      for(const h of [.291,1.49,2.883])pole(l,T,h,h+.149,.046,nickel,10);
    }
    B(x-.973,T-1.866,z-.016,x+.975,T+.477,z+.018,flint);
    B(x-1.122,T-.296,transom-.022,x+1.148,T+.303,transom+.137,aluminium);
    B(x-.097,T+.296,transom+.014,x+.104,T+.33,transom+.105,dark);
  }
  for(const x of drums)drum(x);
  for(const x of northColumns){
    pole(x,-1008.806,z-.035,head+.021,.569,column,30);
    pole(x,-1008.806,z-.002,z+.138,.582,anodized,32);
    pole(x,-1008.806,4.416,4.438,.576,shadow,32);
    pole(x,-1008.806,5.98,6.113,.598,belt,32);
    pole(x,-1008.806,6.092,head,.633,shadow,32);
  }
  B(1487.361,T-.562,4.926,1515.577,-1007.436,5.379,pearl);
  B(1487.314,-1007.57,4.958,1515.614,-1007.387,5.411,column);
  for(let n=0;n<18;n++){
    const x=1487.378+(n+.39)*1.567;
    B(x-.011,T-.487,4.919,x+.009,-1007.512,4.931,shadow);
  }
  for(let i=0;i<3;i++)for(let j=0;j<11;j++){
    const x=1491.913+2.241*j,y=-1007.841-i*1.841;
    if(northColumns.some(c=>Math.hypot(c-x,y+1008.806)<.899))continue;
    pole(x,y,4.886,4.938,.134,flint,12);
    pole(x,y,4.879,4.895,.103,light,12);
  }
  for(const x of [1491.697,1512.405]){
    B(x-.095,T+.052,1.073,x+.105,T+.079,1.397,dark);
    B(x-.064,T+.068,1.295,x+.061,T+.085,1.348,led);
    B(x-.042,T+.075,1.116,x+.037,T+.089,1.182,flint);
  }
}


function bank(a,b,start){
  const f=bay(a,b);
  f.box(0,.081,z,f.n,.331,4.183,ivory);
  f.box(0,.019,z+.031,f.n,.088,z+.119,anodized);
  f.box(0,-.028,3.331,f.n,.102,3.586,plaster);
  f.box(0,-.047,3.552,f.n,.019,3.613,light);
  const pitch=f.n/3;
  for(let j=0;j<3;j++){
    const c=(j+.5)*pitch,l=c-.84,r=c+.84;
    f.box(l,-.046,z+.003,r,.142,z+2.652,flint);
    f.box(l+.006,-.053,z+.003,l+.214,.083,z+2.552,anodized);
    f.box(r-.214,-.052,z+.003,r-.006,.091,z+2.552,anodized);
    for(let k=0;k<2;k++){
      const p=l+.235+k*.607;
      f.front(p,p+.599,-.048,z+.025,z+2.341,k===1?belt:cooled);
    }
    f.box(l,-.061,z+2.343,r,.081,z+2.642,belt);
    f.box(l+.241,-.136,z+2.569,r-.241,-.051,z+2.61,cooled);
    for(const s of [-1,1]){
      const x=c+.731*s;
      f.box(x-.068,-.077,z+1.473,x+.067,-.039,z+1.589,dark);
      f.box(x-.073,-.078,z+2.113,x+.072,-.042,z+2.256,dark);
      span([f.p(x-.116,-.081,0).x,f.p(x-.116,-.081,0).y],
        [f.p(x+.116,-.081,0).x,f.p(x+.116,-.081,0).y],w=>{
          type('G',w/2,-.002,z+1.534,.079,.085,whiteText,0,0);
          type(String(start+j),w/2,-.002,z+2.183,start+j>9?.113:.051,.078,whiteText,0,0);
        });
    }
    const d=c+1.191;
    f.box(d-.059,-.052,z+.857,d+.061,.005,z+1.305,bronzeS);
    f.box(d-.026,-.069,z+1.219,d+.028,-.04,z+1.273,cooler);
    f.box(d-.026,-.069,z+1.121,d+.028,-.04,z+1.177,cooler);
    f.box(d-.24,-.074,z+.881,d-.155,-.028,z+1.086,dark);
    f.box(d-.225,-.082,z+.939,d-.168,-.059,z+.951,led);
    f.box(c-.783,-.083,z+.003,c+.781,.023,z+.014,shadow);
    f.box(c-1.398,.071,z+.121,c-1.384,.087,3.347,crema);
  }
}
function lobbyDesk(){
  const [l,b,r,t]=desk;
  B(l,b,z,r,t,1.17,crema);
  B(l-.15,b-.02,1.104,r+.166,t+.074,1.199,cyan);
  B(l-.046,b+.295,1.168,r+.069,t-.197,1.323,flint);
  B(l-.173,b+.344,1.302,r+.193,t+.066,1.362,cyan);
  B(l+.134,t-.032,z+.192,r-.125,t+.057,1.121,cyan);
  for(const x of [l+.102,r-.113])B(x-.039,t-.038,z+.167,x+.041,t+.064,1.309,nickel);
  for(const [x,h]of [[1501.85,1.544],[1502.976,1.584],[1504.134,1.544]]){
    B(x-.061,b+.143,1.189,x+.073,b+.216,h-.103,pepper);
    B(x-.22,b+.116,h-.296,x+.212,b+.174,h,dark);
    B(x-.148,b+.103,h-.204,x+.138,b+.121,h-.118,whiteText);
  }
  pole(1504.474,t-.218,1.355,1.709,.113,cooler,13);
  for(let i=0;i<14;i++){
    const a=i*TAU/14,c=v(1504.474+.181*Math.cos(a),t-.224+.147*Math.sin(a),1.936+.207*(i%5)/5);
    tube(v(1504.474,t-.22,1.651),c,.011,green,5);
    pole(c.x,c.y,c.z-.017,c.z+.041,.037,i%4?green:light,5);
  }
  B(1500.145,-1019.541,z,1503.927,-1019.074,4.213,walnut);
  for(let j=0;j<6;j++){
    const h=.241+.628*j;
    B(1500.142,-1019.163,h,1503.932,-1019.032,h+.619,j%3?walnut:rust);
  }
  for(const x of [1499.819,1503.686])B(x,-1019.467,z,x+.483,-1019.007,3.791,ivory);
}
function officeCeiling() {
  const L=lobby[0],R=lobby[2];
  B(L,-1037.921,4.264,R,-1012.593,5.721,ivory);
  B(L,-1016.937,4.989,R,-1012.489,5.736,walnut);
  // The timber ceiling stops at the transom; the outer canopy
  // and its three rows of lights have their own soffit outside.
  B(L,-1019.387,4.126,R,-1013.314,4.285,walnut);
  for(let j=0;j<12;j++){
    const x=L+.163+j*2.028;
    B(x-.014,-1019.329,4.118,x+.014,-1013.293,4.144,pepper);
  }
  for(const [l,r]of [[1495.816,1499.841],[1504.158,1508.614]]){
    B(l,-1029.697,3.59,r,-1019.382,4.364,ivory);
    B(l+.524,-1029.719,3.581,r-.513,-1019.383,3.672,teak);
    for(let j=0;j<4;j++){
      const y=-1028.262+2.47*j;
      B(l+.551,y-.027,3.561,r-.561,y+.019,3.59,bronzeS);
      for(const x of [l+.863,r-.853]){
        pole(x,y-.317,3.531,3.593,.113,flint,10);
        pole(x,y-.317,3.522,3.539,.084,light,10);
      }
    }
  }
  for(const y of [-1014.267,-1017.775,-1032.133,-1036.626]){
    const h=y< -1028?4.249:4.113;
    for(let j=0;j<8;j++){
      const x=L+1.287+j*3.124;
      B(x-.477,y-.136,h-.017,x+.482,y+.139,h+.036,cooled);
      B(x-.398,y-.093,h-.03,x+.401,y+.096,h+.001,light);
    }
  }
  for(let j=0;j<10;j++){
    const x=1516.414+2.798*j;
    B(x,-1037.819,3.956,x+2.804,-1033.083,4.515,bone);
    B(x+.017,-1037.874,3.916,x+.072,-1033.158,4.063,anodized);
    B(x+.736,-1035.487,3.924,x+2.183,-1035.322,3.958,light);
  }
}
export function officeEntrance(){
  group('1 Dundas West • twin stainless drums, canopy and three freestanding columns');
  vestibule();
  group('1 Dundas West • cream lift banks and glass concierge desk');
  for(const [l,b,r,t]of lifts){
    B(l,b,z-.148,r,t,4.491,ivory);
    B(l-.027,t-.126,z+.013,r+.033,t+.119,3.593,bone);
    B(l-.01,b-.021,z,r+.015,b+.071,4.111,plaster);
  }
  for(const [a,b,j]of [[1495.831,1499.834,1],[1504.167,1508.602,7]]){
    bank([a,-1029.642],[a,-1019.497],j);
    bank([b,-1019.497],[b,-1029.642],j+3);
  }
  lobbyDesk();
  officeCeiling();
  const L=lobby[0],R=lobby[2];
  B(L-.123,-1038.393,z,L+.214,T,5.39,ivory);
  B(R-.128,eastAisle[3]-.013,z,R+.218,T,5.389,ivory);
  B(L,-1038.421,z,R+.02,-1038.313,5.208,crema);
  B(R-.081,-1038.321,z,eastAisle[2],eastAisle[1],4.768,crema);
  B(R-.023,eastAisle[3],z,eastAisle[2],eastAisle[3]+.146,4.717,crema);
  for(const y of [-1037.739,-1033.118]){
    const s=y< -1035?1:-1;
    B(R-.146,y-.119,.214,eastAisle[2],y+.107,.364,shadow);
    for(let n=0;n<22;n++){
      const x=R+n*1.308;
      B(x-.011,y-.026,z+.161,x+.007,y+.027,3.924,shadow);
    }
    if(s<0)B(R,eastAisle[3]-.072,3.71,eastAisle[2],eastAisle[3]+.02,3.773,warm);
  }
  // Independent lines of joints in the pale marble. The accessible
  // aisles remain continuous past the movable furniture.
  for(let n=0;n<15;n++){
    const y=-1037.52+1.704*n;
    B(L,y,z-.021,R,y+.008,z+.005,crema);
  }
  for(let i=0;i<12;i++){
    const x=L+2.039*i;
    B(x,-1037.93,z-.011,x+.01,T,z+.006,crema);
  }
}
