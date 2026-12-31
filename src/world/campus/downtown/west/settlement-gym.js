// University Settlement, the tall hall set back against the church yard.
// The southern return is the only uninterrupted row of clerestory lights
// in the public gym photographs. The eastern end wall remains unpierced.
import {B,M,X,Y,Z,v,div,tau,group,place,panel,quad,rod,rodZ,flasher,
  airUnit,beam,tube,frame,rainpipe,slab,rim,text,alloy,zinc,lead,onyx,ivory} from './craft.js';
import {gymBack,gymFront,gymLeft,gymRight,settlementOrigin,settlementAxis} from './settlement-plan.js';
import * as c from './settlement-palette.js';
import {shopLight} from './queen-joinery.js';
const roofZ=9.514,l=gymLeft,r=gymRight,s=gymBack,n=gymFront;
const tile=new M(0xccc4ad,.0213),white=new M(0xe5e2d7,.37925),
  hallWall=new M(0xc7c4ad,.37927),bar=new M(0x945f35,.0218),
  line=new M(0x9f6042,.0219),green=new M(0x22654b,.0219),
  varnish=new M(0xc39665,.0218),frost=new M(0x567279,-7.47),
  sash=new M(0x8c8982,.471),olivine=new M(0x75694c,.0219);

function overhead(x,t,d,w=1.84,h=2.103){
  const a=x-w/2,b=x+w/2,z=d+.077;
  frame(a,b,t,d,d+h,.079,.227,c.charcoal);
  B(a+.052,t+.028,z,b-.052,t+.222,d+h-.073,green);
  B(x-.029,t+.013,z,x+.021,t+.057,d+h-.063,c.steel);
  for(let k of [-1,1]){
    const u=x+k*w*.222;
    B(u-.173,t+.017,d+1.312,u+.176,t+.078,d+1.726,c.steel);
    B(u-.149,t+.008,d+1.338,u+.154,t+.034,d+1.701,frost);
    B(u-.378,t+.013,d+.031,u+.387,t+.041,d+.191,c.rim);
    rodZ(x+k*.149,t-.071,d+.854,d+1.113,.018,c.metal,7);
    for(let q of [.877,1.096])
      rod(v(x+k*.149,t-.082,d+q),v(x+k*.149,t+.082,d+q),.017,alloy,7);
    for(let z of [.336,.962,1.804]){
      rodZ(u+k*w*.213,t-.034,d+z,d+z+.123,.015,c.metal,6);
    }
  }
  B(a-.027,t-.018,d+h,b+.026,t+.254,d+h+.131,c.lintel);
  B(a+.236,t-.114,d+h+.074,a+.487,t+.016,d+h+.256,c.steel);
  B(a+.264,t-.13,d+h+.087,a+.459,t-.104,d+h+.188,c.whiteLight);
}
function gymWindows(){
  const y=s+.126,z=6.491,h=8.977;
  const divide=i=>div(i,8,l+.14,r-.136);
  B(l+.121,s-.042,z-.162,r-.092,s+.396,z+.014,c.lintel);
  B(l+.134,s-.101,z-.036,r-.114,s+.397,z+.023,c.sill);
  B(l+.049,s-.018,h,r-.046,s+.432,h+.254,c.lintel);
  for(let j=0;j<8;j++){
    const a=divide(j),b=divide(j+1),u=a+.149,x=b-.148;
    B(a-.158,s-.032,z-.063,u,s+.324,h+.151,c.post);
    if(j===7)B(x,s-.029,z-.056,b+.138,s+.365,h+.163,c.post);
    frame(u,x,y-.026,z+.011,h+.017,.066,.119,sash);
    panel(u+.039,x-.039,y+.019,z+.053,h-.036,c.window);
    B(u+.057,y-.024,7.462,x-.052,y+.082,7.524,sash);
    B(u+.057,y-.019,7.984,x-.052,y+.083,8.058,c.metal);
    for(let k=0;k<6;k++){
      const p=div(k,6,u+.055,x-.051),q=div(k+1,6,u+.055,x-.051);
      if(k)B(p-.022,y-.016,z+.056,p+.023,y+.084,h-.034,sash);
      if(k===1||k===4){
        frame(p+.041,q-.037,y-.069,7.511,8.017,.061,.093,c.rim);
        B(p+.08,y-.054,7.545,q-.076,y+.009,7.984,frost);
        B(p+.216,y-.093,7.571,p+.413,y-.023,7.602,c.charcoal);
      }
    }
  }
}
function gymWalls(){
  B(l,s,.074,r,s+.291,6.361,c.clay);
  B(l-.01,s-.032,.07,r+.014,s+.315,.53,c.toe);
  B(l,s,9.065,r,s+.325,9.379,c.earth);
  B(r-.298,s+.224,.087,r,n,9.33,c.clay);
  B(l+.097,n-.321,.031,r-.095,n+.036,9.4,c.liver);
  B(l-.032,s+.141,.03,l+.279,n+.029,9.338,c.earth);
  B(r-.312,s+.107,.024,r+.048,n+.051,.469,c.toe);
  gymWindows();
  // The eastern wall is continuous in all six height bands of the 2023
  // returns. Retain the construction joints, end piers and water course.
  for(let k=0;k<=4;k++){
    const t=div(k,4,s+.123,n-.141);
    B(r-.083,t-.069,.424,r+.028,t+.061,9.164,c.brown);
    B(r+.021,t-.012,.43,r+.038,t+.014,9.071,c.umber);
  }
  B(r-.193,s-.081,8.961,r+.087,n+.044,9.144,c.lintel);
  B(l-.096,s-.086,9.076,r+.087,s+.191,9.246,c.post);
  for(let x of [34.821,40.118,45.472,50.807,60.143]){
    B(x-.021,s-.021,.487,x+.027,s+.062,6.34,c.brown);
    B(x-.006,s-.033,.512,x+.008,s-.017,6.329,c.umber);
  }
  for(let x of [34.413,48.64,60.991]){
    rainpipe(x,s-.082,.292,6.414,.052,c.rim,c.steel);
    B(x-.084,s-.178,6.04,x+.087,s+.019,6.351,c.rim);
    B(x-.086,s-.164,.366,x+.077,s,.938,c.metal);
  }
  for(let [a,b,n]of [[34.101,39.631,4],[46.161,48.309,2]]){
    B(a,s-.041,1.027,b,s+.062,1.743,c.steel);
    for(let j=0;j<10;j++){
      B(a+.04,s-.092,1.074+j*.064,b-.04,s-.025,1.097+j*.064,c.rim);
    }
    for(let k=0;k<n;k++){
      const x=div(k,n,a+.013,b-.032);
      B(x-.022,s-.107,1.03,x+.027,s-.001,1.731,c.metal);
    }
  }
  // Redrawn joint lines around a raised platform on the south elevation.
  // Its outline and height are measured, access, door and rails inferred.
  B(52.774,-18.404,.151,58.253,s+.011,1.799,c.toe);
  B(52.7,-18.45,1.763,58.327,s+.017,1.841,c.lintel);
  overhead(56.048,s-.218,1.84);
  B(52.951,s-.238,2.073,54.275,s+.082,2.939,c.metal);
  for(let j=0;j<11;j++){
    const h=2.113+.071*j;
    B(52.998,s-.254,h,54.233,s-.223,h+.028,c.rim);
  }
  for(let x of [52.826,54.851,56.776,58.179]){
    rodZ(x,-18.391,1.817,2.915,.036,c.charcoal,7);
    B(x-.082,-18.449,1.834,x+.081,-18.319,1.892,c.steel);
  }
  for(let z of [2.361,2.915]){
    rod(v(52.814,-18.389,z),v(58.217,-18.389,z),.035,c.charcoal,8);
    rod(v(52.813,-18.42,z),v(52.813,s,z),.036,c.charcoal,8);
  }
  for(let j=0;j<9;j++){
    const x=58.245+.191*j,h=1.84-(j+1)*.178;
    B(x,-18.309,.149,x+.202,-16.243,h,c.toe);
    B(x,-18.311,h-.027,x+.223,-16.249,h+.014,c.rim);
  }
  for(let t of [-18.293,-16.303]){
    const a=v(58.18,t,2.901),b=v(59.86,t,1.355);
    rod(a,b,.033,c.steel,8);
    for(let k of [0,.5,1]){
      const p=a.scale(1-k).add(b.scale(k));
      rod(p,p.add(Z.scale(-1.076)),.032,c.steel,8);
    }
  }
}
function hall(){
  const a=l+1.681,b=r-.473;
  B(a,s+.291,.118,b,n-.322,.281,varnish);
  B(a-.261,s+.289,.201,a,n-.281,9.13,white);
  B(a,n-.416,.243,b,n-.217,9.2,hallWall);
  B(a,s+.287,.217,b,s+.377,6.366,white);
  B(b,s+.251,.24,b+.196,n-.287,9.269,white);
  for(let x of [a+.252,b-.137]){
    B(x-.095,-11.046,.192,x+.087,-1.851,2.357,green);
    for(let t of [-8.72,-4.15]){
      rod(v(x,t,2.897),v(x,t+.473,8.953),.045,c.charcoal,7);
    }
    const u=x<40?x+1.179:x-1.179;
    for(let t of [-7.134,-5.81]){
      rod(v(x,t,4.351),v(u,t,3.673),.076,c.metal,7);
    }
    B(u-.05,-7.411,3.233,u+.041,-5.42,4.472,c.sill);
    const dx=x<40?.283:-.283;
    for(let i=0;i<13;i++){
      const rim=k=>v(u+dx+.213*Math.cos(tau*k/13),-6.417+.213*Math.sin(tau*k/13),3.322);
      rod(rim(i),rim(i+1),.017,line,5);
    }
  }
  for(let x of [a+3.831,(a+b)/2,b-3.837])B(x,s+.639,.28,x+.074,n-.68,.288,white);
  for(let j=0;j<9;j++){
    const x=div(j,8,a+.207,b-.204);
    B(x-.089,s+.302,8.731,x+.089,n-.264,9.34,tile);
    B(x-.052,s+.296,8.033,x+.053,n-.276,8.103,bar);
    for(let k=0;k<18;k++){
      const t=div(k,18,s+.317,n-.347),u=t+1.056;
      beam(v(x,t,8.092),v(x,u,8.764),.045,.047,c.rim,X);
      beam(v(x,t,8.77),v(x,u,8.095),.042,.045,sash,X);
    }
    if(j<8)for(let t of [-11.889,-5.941,.061]){
      B(x+.514,t-.067,8.274,x+3.14,t+.067,8.392,c.rim);
      B(x+.558,t-.051,8.255,x+3.105,t+.053,8.282,c.whiteLight);
      for(let k of [.66,2.953])rodZ(x+k,t,8.389,9.402,.011,lead,5);
    }
  }
  for(let t of [-12.148,-.549]){
    rod(v(a+.017,t,7.99),v(b-.108,t,7.99),.226,alloy,14);
    for(let j=0;j<22;j++){
      const x=div(j,22,a+.161,b-.352);
      rod(v(x,t,7.99),v(x+.053,t,7.99),.237,c.steel,14);
      rodZ(x,t,8.11,8.751,.019,c.metal,5);
    }
  }
}
function southwest(){
  const a=21.796,t=-17.948,b=33.787,h=6.056;
  B(a,t,.164,b,s+.135,h,c.earth);
  B(a,s-.034,.092,l+.128,-1.257,h,c.liver);
  B(a-.046,t-.062,.124,b+.024,t+.003,.476,c.toe);
  B(a-.052,t-.024,.066,a+.052,-1.241,.469,c.toe);
  B(a-.061,t-.03,5.672,b+.054,t+.129,5.92,c.lintel);
  B(a-.068,t-.113,5.657,a+.093,-1.078,5.886,c.lintel);
  for(let t of [-16.454,-13.224,-9.846,-6.522,-3.249]){
    B(a-.03,t-.047,.456,a+.017,t+.058,5.786,c.brown);
  }
  place(v(a,-3.448),Y.scale(-1),()=>overhead(.242,-.16,.221,1.639,2.238));
  B(a-.16,-14.933,2.869,a+.021,-9.521,4.102,c.steel);
  for(let j=0;j<14;j++)B(a-.184,-14.884,2.886+j*.081,a-.137,-9.566,2.918+j*.081,sash);
  B(a-.027,t-.018,h-.041,b+.036,s+.024,h+.056,c.membrane);
  B(a-.051,s-.018,h-.035,l-.084,-1.197,h+.067,c.membrane);
  for(let u of [a,b])B(u-.081,t-.065,h-.113,u+.103,s+.081,h+.173,c.tin);
  for(let k of [-6.497,-12.691])rainpipe(a-.218,k,.356,h-.013,.047,c.rim);
  B(a-.114,t-.104,h-.131,b+.093,t+.117,h+.192,c.rim);
  B(a-.124,t+.093,h-.106,a+.078,-1.116,h+.193,c.rim);
  B(a-.027,-1.342,h-.107,l+.034,-1.103,h+.193,c.rim);
}
const hv=[
  [25.361,-9.621,2.198,4.417,1.136,2],
  [30.65,-10.299,2.486,2.837,1.366,1],
  [32.535,-6.421,2.047,2.424,1,1],
  [29.694,-13.448,2.081,2.48,1.082,1],
  [40.94,-1.989,2.167,2.732,1.28,1],
  [52.321,-1.992,2.16,2.813,1.484,1],
];
function highLid(){
  B(l-.112,s-.098,9.299,r+.164,n+.061,roofZ,c.membrane);
  for(let x of [l-.024,r+.098]){
    B(x-.083,s-.134,9.223,x+.091,n+.117,9.824,c.lintel);
    B(x-.112,s-.138,9.769,x+.117,n+.139,9.871,c.rim);
  }
  for(let t of [s-.052,n+.028]){
    B(l-.109,t-.089,9.244,r+.157,t+.088,9.826,c.lintel);
    B(l-.118,t-.097,9.803,r+.164,t+.102,9.863,c.rim);
  }
  for(let j=1;j<29;j++){
    const x=l+.071+j*1.302;
    B(x,s+.052,roofZ-.013,x+.018,n-.091,roofZ+.009,c.streak);
  }
  for(let t of [-5.28,1.261]){
    rod(v(l+.219,t,roofZ+.179),v(54.499,t,roofZ+.179),.037,c.steel,7);
    for(let x=l+.536;x<54.499;x+=2.611){
      B(x-.066,t-.158,roofZ-.022,x+.068,t+.171,roofZ+.173,c.toe);
      B(x-.027,t-.074,roofZ+.119,x+.029,t+.087,roofZ+.242,c.metal);
    }
  }
  for(let [i,[x,t,w,d,h,k]]of hv.entries()){
    if(i===0)place(v(x+w,t),Y,()=>airUnit(0,0,roofZ,d,w,h,k,c.ivory));
    else airUnit(x,t,roofZ,w,d,h,k,c.ivory);
    for(let b of [t+.27,t+d-.496])
      B(x+.413,b,roofZ-.021,x+w+.184,b+.079,roofZ+.113,c.metal);
    if(i>=4)tube([v(x+.613,1.254,roofZ+.169),v(x+.613,t+d+.147,roofZ+.169),
      v(x+.613,t+d+.134,roofZ+.562),v(x+.613,t+d-.055,roofZ+.576)],.037,c.metal,7);
  }
  B(27.146,-9.69,roofZ+.069,28.397,-8.993,roofZ+.771,c.chalk);
  B(25.017,-1.719,roofZ+.067,25.426,-.866,roofZ+.945,c.steel);
  B(23.3,-1.612,roofZ+.411,25.304,-.952,roofZ+.942,c.rim);
  for(let [x,t,z]of [[27.689,-11.91,10.17],[24.736,-1.097,10.939],[33.621,-9.677,10.529]]){
    flasher(x,t,roofZ,z,.094,c.rim);
  }
}
export function gym23(){
  group('University Settlement · gym and service balcony');
  place(v(...settlementOrigin),v(...settlementAxis),()=>{gymWalls();southwest();hall()});
  group('University Settlement · high roof and stepped southwest wing');
  place(v(...settlementOrigin),v(...settlementAxis),highLid);
}
