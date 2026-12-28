// Track-side aerial views, the north face in film #170 and the 2023
// laser survey put the screen beside the brick wall, on two round posts.
import { M, B, v, X, Y, Z, pair, quad, rod, tri, place, inscription, group } from './bloor/detail.js';
import { beam, zinc, white, silver, alloy, stainless, guard, bronze, night, black,
  navy, paint, red, tube, varsityMark } from './varsity-materials.js';
import { fit } from './quad/core/fittings.js';
import { label } from './design.js';
// Heavy sign lettering: the raised face and the two relief edges follow
// the same engraved strokes along their full length.
function stadiumType(word,x,y,z,w,h,m,slant=0) {
  const r=.032*h;
  inscription(word,x-r,y+r*.22,z,w,h,m,slant);
  inscription(word,x+r,y+r*.42,z,w,h,m,slant);
  inscription(word,x,y,z,w,h,m,slant);
}
const deck=new M(0x19243a,.39),steel=new M(0x454c59,.417),lid=new M(0x656b74,.469),
  screen=new M(0x101829,-1.234),lit=new M(0xeaf5ff,-1.531),spot=new M(0xece6d8,-1.731),
  plate=new M(0x932334,.363);
function flood(fine) {
  // The optical axis points toward the infield. There is a separate
  // bracket and a pitched back with a row of cooling fins.
  const a=v(-.082,0,-.063),b=v(-.284,0,.398);
  beam(a,b,.269,.615,bronze);
  beam(a.add(v(-.126,0,-.068)),b.add(v(-.118,0,-.064)),.043,.579,silver);
  beam(a.add(v(-.159,0,-.052)),b.add(v(-.134,0,-.113)),.027,.537,spot);
  if(!fine)return;
  for(const d of pair) {
    B(-.242,d*.322-.022,.122,.247,d*.322+.022,.206,zinc);
    rod(v(-.202,d*.271,.153),v(-.202,d*.36,.153),.043,black,6);
    B(-.196,d*.305-.029,.353,.041,d*.305+.028,.417,alloy);
  }
  B(.179,-.351,.132,.259,.353,.211,zinc);
  B(.163,-.066,.169,.284,.066,.491,guard);
  for(let j=0;j<10;j++){
    const u=v(.137,-.251+j*.056,.081);
    beam(u,u.add(v(-.179,0,.387)),.143,.018,zinc);
  }
  beam(v(-.371,-.326,.346),v(-.371,.326,.346),.032,.23,bronze);
}
function horn(fine){
  B(-.265,-.193,.008,.131,.212,.411,steel);
  B(-.319,-.212,-.009,-.256,.231,.393,black);
  if(!fine)return;
  for(let k=0;k<10;k++)B(-.326,-.192,.001+k*.041,-.309,.215,.01+k*.041,guard);
  for(const s of pair)B(-.177,s*.22-.017,.057,.189,s*.22+.017,.143,zinc);
  rod(v(-.107,-.246,.101),v(-.107,.246,.101),.026,alloy,6);
}
function eastRail(y0,y1,h,sites,publicAddress) {
  const x=709.372;
  for(const y of sites){
    rod(v(x,y,.108),v(x,y,h+.87),.189,zinc,11,.087);
    for(const z of [.365,9.697,13.89,19.583,h-.164]){
      rod(v(x,y,z),v(x,y,z+.142),z<1?.297:.161,alloy,10);
      if(z>12)rod(v(x,y,z+.048),v(x+.994,y,z+.048),.037,zinc,6);
    }
    B(x-.352,y-.266,.118,x+.338,y+.298,.342,steel);
    for(const s of pair)for(const d of pair)
      rod(v(x+s*.24,y+d*.21,.318),v(x+s*.24,y+d*.21,.445),.027,stainless,6);
    for(let i=0;i<24;i++){
      const z=10.818+i*.559;
      const p=v(x,y,z);
      rod(p,p.add(Y.scale(i%2?.286:-.286)),.018,zinc,5);
    }
    B(x-.258,y-.128,h-.077,x+.652,y+.129,h+.038,guard);
    beam(v(x,y,h-.782),v(x+.587,y,h-.049),.061,.069,alloy);
  }
  for(const u of [x-.214,x+.635]){
    B(u-.047,y0,h-.171,u+.047,y1,h+.042,zinc);
    for(const k of [.551,.984])B(u-.016,y0,h+k,u+.016,y1,h+k+.044,silver);
  }
  B(x-.214,y0,h-.078,x+.643,y1,h-.043,steel);
  const n=19;
  for(let j=0;j<=n;j++){
    const y=y0+j*(y1-y0)/n;
    for(const u of [x-.214,x+.635])B(u-.024,y-.025,h,u+.024,y+.025,h+1.033,zinc);
    B(x-.241,y-.021,h+.017,x+.671,y+.019,h+.048,lid);
    if(j===n)break;
    const q=y+(y1-y0)/(2*n);
    const theta=(q-publicAddress)*.009;
    fit(flood,v(x-.462,q,h+.463),theta,1.326,1.226,58);
    B(x-.581,q-.072,h+.898,x-.137,q+.073,h+.979,guard);
    beam(v(x-.523,q,h+.913),v(x-.217,q,h+.451),.063,.067,zinc);
  }
  const t=publicAddress;
  for(let k=0;k<4;k++)for(const s of pair){
    fit(horn,v(x-.467,t+.302*s,14.975+k*.716),0,1.227,1.388,44);
    B(x-.337,t+.321*s-.035,15.061+k*.716,x+.168,t+.321*s+.047,15.157+k*.716,silver);
  }
  B(x-.347,t-.462,14.732,x-.281,t+.45,17.821,zinc);
  B(x-.384,t-.556,17.773,x+.089,t+.563,17.859,alloy);
}
function westTower(x,y,h) {
  rod(v(x,y,.061),v(x,y,h+.413),.304,zinc,14,.128);
  rod(v(x,y,.091),v(x,y,.448),.477,alloy,14);
  B(x-.258,y-.228,1.26,x+.271,y+.224,2.215,bronze);
  for(const z of [h-2.337,h-.388]) {
    B(x-.268,y-2.901,z,x+.301,y+2.917,z+.108,guard);
    for(const s of pair)beam(v(x,y,z-1.184),v(x+.204,y+2.541*s,z),.092,.089,zinc);
  }
  for(let j=-3;j<=3;j++){
    const q=y+j*.861;
    B(x-.013,q-.046,h-2.372,x+.105,q+.046,h+.311,alloy);
    for(let k=0;k<3;k++){
      const z=h-2.188+k*.927;
      fit(flood,v(x+.444,q,z),Math.PI+j*.09,1.181,1.317,59);
      B(x+.014,q-.052,z+.21,x+.287,q+.052,z+.294,guard);
    }
  }
  for(let j=0;j<9;j++)B(x-.619,y-2.199+j*.551,h-2.877,x+.278,y-2.14+j*.551,h-2.791,silver);
  B(x-.601,y-2.211,h-2.911,x+.103,y+2.314,h-2.888,bronze);
  B(x-.621,y-2.216,h-1.772,x-.581,y+2.312,h-1.723,alloy);
  for(let j=0;j<=4;j++)B(x-.621,y-2.207+j*1.11,h-2.917,x-.573,y-2.161+j*1.11,h-1.735,zinc);
}
function leaf(x,y,z,h,angle){
  // Irregular line of raised red metal leaves, visible at second 884.
  const half=[[0,-.315],[.227,-.362],[.202,-.311],[.49,-.117],[.406,-.077],[.478,.084],
    [.309,.061],[.272,.135],[.146,.024],[.229,.347],[.116,.277],[0,.512]];
  const path=half.concat(half.slice(1,-1).reverse().map(([u,t])=>[-u,t]));
  const p=([u,w],offset=.046)=>v(x+(u*Math.cos(angle)-w*Math.sin(angle))*h,y-offset,z+(w*Math.cos(angle)+u*Math.sin(angle))*h);
  for(let j=0;j<path.length;j++){
    const a=path[j],b=path[(j+1)%path.length];
    tri(p([0,-.148]),p(a),p(b),red);
    quad(p(a),p(b),p(b,.011),p(a,.011),plate);
  }
  rod(p([0,-.473]),p([0,-.292]),.019*h,red,5);
  for(const t of [[0,.399],[.327,.01],[-.327,.01]])rod(p([0,-.281],.049),p(t,.049),h*.009,plate,4);
}
function display(){
  const m=642.997,left=635.142,right=650.852,y=614.504,z=3.353,h=11.486;
  for(const x of [638.194,647.813]){
    rod(v(x,y+.46,.106),v(x,y+.46,10.773),.371,navy,16);
    rod(v(x,y+.46,.171),v(x,y+.46,.297),.524,paint,14);
    for(let j=0;j<10;j++){
      const a=Math.PI*j*.2;
      const p=v(x+Math.sin(a)*.451,y+.456+Math.cos(a)*.451,.279);
      rod(p,p.add(v(0,0,.115)),.029,stainless,6);
    }
    for(const s of pair)beam(v(x,y+.546,3.376),v(x+s*1.254,y+.531,4.533),.117,.111,zinc);
  }
  B(left,y,z,right,y+.416,h,night);
  B(left+.039,y-.028,z+.127,right-.047,y+.012,h-.121,screen);
  for(const u of [left,right])B(u-.087,y-.115,z-.064,u+.067,y+1.166,h+.067,steel);
  for(const j of [z,h])B(left-.077,y-.115,j-.061,right+.066,y+1.199,j+.063,steel);
  for(let i=1;i<14;i++){
    const u=left+(right-left)*i/14;
    B(u-.006,y-.034,z+.082,u+.006,y-.023,h-.078,deck);
  }
  for(let j=1;j<7;j++)B(left+.08,y-.034,z+(h-z)*j/7,right-.079,y-.027,z+(h-z)*j/7+.01,deck);
  // A still from the university's welcome message, with no live score.
  stadiumType('WELCOME BACK',m-4.921,y-.058,8.267,9.652,1.102,lit);
  B(m+4.971,y-.069,8.511,m+5.086,y-.053,9.359,lit);
  B(m+4.965,y-.069,8.286,m+5.094,y-.053,8.429,lit);
  varsityMark(v(m,y-.091,5.623),X,1.413);
  label('TORONTO',v(m,y-.067,5.301),X,2.633,.35,.027,lit);
  inscription('VARSITY BLUES',m-1.067,y-.062,4.884,2.133,.178,lit);
  // Street side. The light steel K bracing is inside the ventilated
  // cabinet. The masonry boundary and the three flags belong to Bloor.
  const back=y+1.134;
  for(let i=0;i<8;i++){
    const x=left+.086+i*1.956;
    B(x-.037,y+.72,z,x+.038,y+.827,h,zinc);
    for(let k=0;k<3;k++){
      const a=v(x,y+.802,z+k*2.672+.031),b=a.add(v(1.956,0,0));
      beam(a,b,.086,.087,alloy);
      beam(a,b.add(Z.scale(2.571)),.064,.072,bronze);
    }
  }
  B(left+.033,back-.108,z+.03,right-.063,back,h-.028,black);
  for(let i=0;i<7;i++)for(let j=0;j<7;j++){
    const x=left+.081+i*(right-left-.142)/7,q=z+.076+j*(h-z-.137)/7;
    B(x,back-.018,q,x+(right-left-.142)/7-.017,back+.047,q+(h-z-.137)/7-.015,deck);
  }
  place(v(m,back+.064,z),X.scale(-1),()=>{
    stadiumType('UNIVERSITY OF TORONTO',-3.718,0,6.171,10.432,.748,white,-.081);
    stadiumType('VARSITY BLUES',-3.781,0,4.383,10.578,1.331,white,-.079);
    B(-6.615,-.053,6.251,-4.271,.028,6.987,white);
    B(-5.705,-.049,4.489,-5.182,.034,6.453,white);
    B(-5.963,-.059,4.153,-4.917,.021,4.595,white);
    leaf(-5.446,-.087,5.478,1.947,-.612);
    for(const [u,vv,r,t] of [[-1.74,.775,.479,-.249],[-1.116,.568,.72,.43],[-.159,.715,.318,.447],
      [.348,.621,.756,-.819],[1.039,1.087,.441,.701],[1.705,.662,.37,.34],[2.212,1.323,.415,-.512],
      [2.572,.605,.862,.81],[3.351,.811,.592,-.745],[4.022,.626,.441,.979],
      [4.693,1.326,.667,-.841],[5.316,.843,1.128,-.421],[6.019,.448,.436,.371],
      [6.788,.907,1.214,.738]])leaf(u,0,vv,r,t);
  });
  for(const s of pair){
    const u=m+s*7.876;
    for(let j=0;j<7;j++){
      const t=z+.433+j*1.129;
      B(u-.029,y+.19,t,u+.039,y+.979,t+.663,black);
      for(let i=0;i<8;i++)B(u-.053,y+.231,t+.038+i*.071,u+.049,y+.917,t+.067+i*.071,lid);
    }
  }
}
export function stadiumLight(){
  group('Varsity / video scoreboard and field lighting');
  display();
  westTower(594.615,496.487,24.376);
  westTower(594.221,557.402,25.011);
  eastRail(464.135,501.788,24.57,[464.753,477.143,489.37,501.17],501.17);
  eastRail(548.193,586.398,25.736,[548.791,561.053,573.614,585.784],548.791);
}
