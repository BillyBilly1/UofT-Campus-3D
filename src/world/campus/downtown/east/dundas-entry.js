// Measured circular storefront and the independent V-shaped sign support.
// Use only the geometry, wayfinding and permanent lettering from the
// references. No campaign art, licensed characters or music are embedded.
import {
 v,B,M,quad,tri,span,group,tube,bay,pole,plate,strip,slab,sides,curtain,near,between,TAU,
 steel,nickel,aluminium,white,brass,led,warm,gasket,emitter,type,
}from './construction.js';
import {
  axis,arc,radius,pol,entryGlass,lowerRing,wallNorth,wallSouth,vestibulePiers,discs,swing,
}from './dundas-entry-plan.js';
const z=.19;
const silver=new M(0xb7bcb9,.563),paper=new M(0xe8e7dc,.291),
  ash=new M(0xc3c1b8,.022),graphite=new M(0x32373b,.409),
  bright=new M(0xf2fbff,1.621),satin=new M(0xe8e4d6,.461),
  seam=new M(0x5b6469,.476),blue=new M(0x518493,-7.486),
  lightBlue=new M(0x7b9daf,-7.872),clear=new M(0x869fa4,-8.138),
  tint=new M(0x458499,-7.249),cyan=new M(0x839d9d,.487),
  marble=new M(0xe5e1d7,.022),inner=new M(0x667380,.382),
  black=new M(0x202327,.43),frost=new M(0xaed5d1,.419),
  cream=new M(0xffedc1,1.243),rush=new M(0x636866,.483),
  cool=new M(0xfcf5ed,.871),subway=new M(0xffd128,1.28),
  disability=new M(0x279dc3,1.032),red=new M(0xd4273a,.656),
  burgundy=new M(0x8a2638,.412),green=new M(0x487250,.515);
function j(x,y,a,r,h,M){pole(x,y,a,h,r,M,12)}
function returns(f,l,r,Y,b,t,m=clear){
  f.front(l,r,Y,b,t,m);
  f.front(r,l,Y+.014,b,t,m);
}
// December 2025 TMU sign, from TTC's station image. The preceding
// DUNDAS wordmark survives on yellow platform tiles, not this fascia.
export function subwaySign(w,depth,b){
  const k=w/4.425;
  const xs=(l,u,t,h,m,y=0)=>B(l*k,depth-.011-y,b+t*k,u*k,depth+.014,b+h*k,m);
  const stroke=(x,t,u,h,r,m,y=.012)=>tube(v(x*k,depth-.022-y,b+t*k),v(u*k,depth-.022-y,b+h*k),r*k,m,7);
  B(-.021,depth,b-.018,w+.027,depth+.158,b+.528*k,silver);
  xs(.019,4.41,0,.513,black);
  type('TMU',1.669*k,depth-.033,b+.268*k,.782*k,.236*k,bright,0,.022,pearl,0,.144);
  const at=(x,t)=>v(x*k,depth-.044,b+t*k);
  const round=(x,t,r,m,inner=0)=>{
    for(let i=0;i<24;i++){
      const p=(a,s)=>at(x+Math.cos(a*TAU/24)*s,t+Math.sin(a*TAU/24)*s);
      if(inner===0)tri(at(x,t),p(i,r),p(i+1,r),m);
      else quad(p(i,inner),p(i,r),p(i+1,r),p(i+1,inner),m);
    }
  };
  // TTC shield, wheelchair icon, Line 1 roundel and PATH swatches.
  const edge=[[.271,.241],[.393,.239],[.443,.327],[.632,.327],[.692,.24],
    [.811,.24],[.753,.192],[.629,.187],[.56,.142],[.515,.144],[.464,.179],[.321,.183]];
  for(let i=0;i<edge.length;i++){
    const a=edge[i],c=edge[(i+1)%edge.length];
    tri(at(.547,.225),at(...c),at(...a),red);
    stroke(...a,...c,.008,white,.024);
  }
  type('TTC',.54*k,depth-.063,b+.239*k,.248*k,.098*k,bright,1,.013,white);
  xs(2.293,2.623,.103,.421,bright,.007);xs(2.302,2.614,.111,.413,disability,.015);
  round(2.426,.22,.081,bright,.067);
  round(2.419,.363,.028,bright);
  for(const s of [[2.419,.319,2.441,.239],[2.433,.271,2.516,.266],[2.442,.235,2.524,.235],[2.525,.232,2.571,.144]])
    stroke(...s,.012,bright,.033);
  round(2.921,.257,.165,subway);
  type('1',2.921*k,depth-.058,b+.256*k,.082*k,.191*k,black,1,.011,black);
  for(const [i,m]of [red,rush,disability,subway].entries()){
    const x=3.253+i*.223;
    xs(x,x+.199,.148,.35,grey,.006);
    xs(x+.007,x+.192,.156,.34,graphite,.012);
    type('PATH'[i],(x+.099)*k,depth-.052,b+.253*k,.122*k,.147*k,m,1,.018);
  }
}
const pearl=new M(0xe5e1d6,.451),grey=new M(0x71757c,.417);
function rotating(a,x,y){
  const R=1.105,h=2.768;
  pole(x,y,z-.019,z+.015,R+.032,inner,36);
  pole(x,y,z+.009,z+.022,R-.074,rush,36);
  pole(x,y,h-.156,h+.096,R+.042,silver,40);
  pole(x,y,h-.168,h-.148,R+.037,white,40);
  pole(x,y,z+.017,h-.152,.049,satin,12);
  for(const side of [a+Math.PI*.5,a-Math.PI*.5]){
    const line=Array.from({length:9},(_,i)=>{
      const t=side-.759+i*.19;
      return [x+R*Math.cos(t),y+R*Math.sin(t)];
    });
    for(let i=0;i<8;i++){
      const f=bay(line[i],line[i+1]);
      returns(f,0,f.n,0,z+.07,h-.141);
      if(i===0||i===4||i===7)pole(...line[i===7?8:i],z+.026,h-.128,.026,aluminium,6);
    }
    strip(line,.05,-.036,z+.02,z+.103,aluminium);
    strip(line,.034,-.022,1.203,1.222,silver);
  }
  for(let n=0;n<3;n++){
    const b=a+n*TAU/3-.141;
    const f=bay([x,y],[x+(R-.056)*Math.cos(b),y+(R-.056)*Math.sin(b)]);
    returns(f,.025,f.n,0,z+.107,h-.228);
    f.box(0,-.028,z+.026,f.n,.033,z+.109,aluminium);
    f.box(.042,-.042,1.218,f.n,.036,1.263,aluminium);
    f.box(0,-.034,h-.228,f.n,.039,h-.141,aluminium);
    f.box(f.n-.032,-.037,z+.055,f.n+.008,.034,h-.202,satin);
  }
}
function leaves(){
  const q=pol(swing,lowerRing),dir=(a,r,s)=>[q[0]+Math.cos(swing)*r-Math.sin(swing)*s,
    q[1]+Math.sin(swing)*r+Math.cos(swing)*s];
  const wing=s=>{
    const a=dir(swing,.021,s),b=dir(swing,-1.053,s-.019*Math.sign(s));
    const f=bay(a,b);
    returns(f,.031,f.n-.041,.013,z+.231,2.528);
    for(const h of [z+.01,1.18,2.441])f.box(.015,-.029,h,f.n-.007,.051,h+(h<1?.23:h<2?.079:.181),silver);
    for(const u of [.015,f.n-.048])f.box(u-.018,-.046,z+.044,u+.044,.061,2.566,silver);
    f.box(f.n-.214,-.086,.889,f.n-.178,.091,1.237,nickel);
    f.box(f.n-.221,-.122,.887,f.n-.176,-.076,1.227,silver);
  };
  wing(-1.087);wing(1.087);
  const f=bay(dir(swing,0,-1.127),dir(swing,0,1.127));
  f.box(-.138,-.109,2.605,f.n+.146,.083,2.875,silver);
  for(const d of [.049,f.n-.047]){
    f.box(d-.051,-.054,z,d+.054,.091,2.716,silver);
  }
  f.box(.831,-.122,2.765,1.392,-.09,2.827,graphite);
  f.box(0,-.261,z-.023,f.n,1.145,z+.012,iron);
}
const iron=new M(0x495154,.49);
function bayArc(r,a,b,lo,hi,m,joints=1){
  for(let n=0;n<joints;n++){
    const f=bay(pol(a+(b-a)*n/joints,r),pol(a+(b-a)*(n+1)/joints,r));
    returns(f,0,f.n,0,lo,hi,m);
    f.box(-.031,-.047,lo,.032,.083,hi,seam);
  }
}
function doors(){
  group('CF north • three drums, accessible doors and the TMU sign');
  for(const d of discs)rotating(...d);
  leaves();
  for(const [i,[x,y]]of vestibulePiers.entries()){
    const r=i===0||i===3?.412:.204;
    pole(x,y,z-.02,4.361,r,ash,23);
    pole(x,y,z-.007,z+.129,r+.014,seam,24);
  }
  bayArc(lowerRing,-.186,.184,z+.018,4.174,tint,4);
  for(const t of [-.19,.19])pole(...pol(t,lowerRing),z,4.251,.067,grey,9);
  for(const [a,b]of [[-.701,-.586],[-.426,-.397],[-.233,-.193],[.194,.222],[.396,.416],[.585,.699]]){
    bayArc(lowerRing,a,b,z+.021,2.779,clear);
  }
  for(const [a,b]of [[-.698,-.208],[.208,.694]])bayArc(lowerRing,a,b,2.815,4.237,clear,7);
  for(const [a,b]of [[wallSouth,entryGlass[0]],[entryGlass.at(-1),wallNorth]]){
    const f=bay(a,b);
    f.box(0,-.106,z,f.n,.148,.606,black);
    returns(f,.01,f.n,0,.578,4.284);
    f.box(0,-.02,4.061,f.n,.079,4.294,pearl);
  }
  const P=pol(-.171,13.712),Q=pol(.171,13.712);
  span(P,Q,w=>subwaySign(w,-.021,3.396));
  for(let i=-2;i<=2;i++){
    const a=pol(.077*i,13.776);
    B(a[0]-.024,a[1]-.034,3.878,a[0]+.023,a[1]+.032,4.395,seam);
  }
  const s=arc(radius,.692,24);
  strip(s,2.271,-.004,4.243,4.347,steel,pearl);
  strip(s,.081,-.112,4.211,4.382,white,silver);
  for(let j=0;j<=18;j++){
    const a=(j/18-.5)*1.365;
    const f=bay(pol(a,15.102),pol(a,12.872));
    f.box(-.007,-.051,4.147,f.n+.017,.052,4.294,pearl);
    const p=f.p(.557,0,4.115);
    pole(p.x,p.y,p.z,p.z+.049,.067,cream,8);
  }
  strip(arc(lowerRing,.702,22),.229,-.116,4.136,4.311,silver,steel);
}


const curveY=13.984;
function curvedLetters(){
  const label='CF Toronto Eaton Centre';
  const widths=[1.031,.828,.382,.807,.749,.423,.787,.736,.48,.753,.54,.648,.738,.445,.732,.669,.545,.807,.678,.689,.442,.426,.669];
  const units=widths.reduce((u,t)=>u+t),W=16.73;
  let x=-W*.5;
  for(const [i,c]of [...label].entries()){
    const w=W*widths[i]/units,a=(x+w*.5)/(curveY+.229);
    x+=w;
    if(c===' ')continue;
    const fP=pol(a-w*.5/14.31,curveY+.241),fQ=pol(a+w*.5/14.31,curveY+.241);
    const large=i===0||i===1,capital=c===c.toUpperCase();
    const h=large?1.042:capital?.925:c==='t'?.796:.681;
    span(fP,fQ,n=>type(c,n*.5,-.061,12.454+h*.5,w*(large?.98:.824),h,
      bright,large?0:2,.246,nickel,large?.138:0));
  }
}
function curvedWindow(){
  group('Yonge and Dundas • curved glass, inset frits and metal letters');
  const glass=arc(curveY,.681,16);
  for(let k=0;k<16;k++){
    const f=bay(glass[k],glass[k+1]);
    returns(f,.002,f.n-.002,.042,4.273,5.811,lightBlue);
    returns(f,.002,f.n-.002,.04,6.579,10.541,blue);
    f.box(0,.007,5.790,f.n,.182,6.595,frost);
    f.box(-.007,-.027,5.762,f.n+.009,.188,5.824,satin);
    f.box(-.007,-.033,6.560,f.n+.009,.176,6.621,satin);
    f.box(-.027,-.047,4.257,.024,.136,10.557,seam);
    if(k%4===0)f.box(-.072,.154,4.289,.097,.238,10.559,aluminium);
    f.box(-.028,-.046,10.412,f.n,.168,10.559,satin);
  }
  for(let k=0;k<8;k++){
    const a=glass[k*2],b=glass[k*2+2],f=bay(a,b);
    if(k%2===0)tube(f.p(0,.396,4.440),f.p(f.n,1.146,10.307),.126,cooled,8);
    else tube(f.p(f.n,1.147,10.328),f.p(0,.394,4.417),.123,cooled,8);
    tube(f.p(0,1.142,10.298),f.p(f.n,1.142,10.298),.116,aluminium,8);
  }
  for(const [a,b]of [[wallSouth,glass[0]],[glass.at(-1),wallNorth]]){
    const f=bay(a,b);
    returns(f,0,f.n,.031,4.243,10.581,blue);
    f.box(0,-.036,5.794,f.n,.158,6.594,frost);
  }
  // The frosted band is the edge of the occupied mezzanine. Stop
  // through-views into the tower with a real slab and the short
  // return behind the lower edge of the 2023 sign frame.
  const q=[...arc(curveY-.327,.685,18),[1555.828,-1023.218],[1555.838,-1041.096]];
  slab(q,5.869,6.402,satin,seam,plaster);
  slab(q,10.247,10.46,grey,seam,marble);
  const back=bay([1556.319,-1040.991],[1556.321,-1023.248]);
  back.box(.002,.061,6.276,back.n,.39,10.312,smoked);
  back.box(.013,-.071,8.907,back.n,.166,9.616,graphite);
  for(let j=0;j<10;j++){
    const e=back.n*j/10;
    back.box(e,-.073,6.336,e+.057,.102,10.251,satin);
    back.box(e+.093,-.112,9.144,e+1.565,-.013,9.185,j%3?glowOn:lightBlue);
    if(j%2)back.box(e+.41,-.096,6.653,e+1.327,.03,8.658,j%3?cyan:smoked);
  }
  strip(arc(12.954,.682,22),.23,.038,6.409,6.498,grey);
  strip(arc(12.954,.682,22),.162,.093,6.462,7.467,lightBlue);
  strip(arc(12.954,.682,22),.194,.068,7.443,7.521,silver);
  for(const x of [1560.136,1563.084])for(let j=0;j<7;j++){
    const y=-1039.102+2.341*j;
    if(Math.hypot(x-axis[0],y-axis[1])>12.399)continue;
    for(const z of [5.833,10.211]){
      pole(x,y,z-.039,z+.044,.148,seam,10);
      pole(x,y,z-.045,z-.022,.102,cream,10);
    }
  }
  const plates=arc(curveY+.043,.682,32);
  strip(plates,.258,-.013,10.531,11.459,pearl,satin);
  strip(plates,.279,-.037,11.436,14.253,black,black);
  strip(plates,.316,-.028,14.219,15.951,satin,pearl);
  for(const [h,t]of [[10.529,10.601],[11.416,11.497],[14.192,14.271],[15.932,16.063]])
    strip(plates,.331,-.071,h,t,aluminium,satin);
  for(const k of [0,4,8,12,16,20,24,28,32]){
    for(const [h,t]of [[10.644,11.426],[14.238,15.91]])pole(...plates[k],h,t,.044,silver,6);
  }
  curvedLetters();
  slab([...plates,[1557.294,-1023.104],[1557.304,-1041.302]],15.666,15.988,grey,steel,graphite);
}
const cooled=new M(0xd4d4cf,.424),plaster=new M(0xe3dfcf,.354),smoked=new M(0x314450,.436),glowOn=new M(0xffdebc,.978);
const monitor=[[1560.611,-1045.324],[1566.902,-1032.077],[1560.649,-1018.981]];
const night=new M(0x234060,.694),slate=new M(0x486587,.792),
  aura=new M(0x6087a7,.934),pastel=new M(0x90acc0,1.012),greyBlue=new M(0x334c67,.677);
// The V is measured at the upper edge of the display. The abstract
// skyline is original, independent of the changing real-world campaigns.
function display(f,side){
  const l=.063,r=f.n-.051;
  const lo=16.519,hi=42.233;
  f.box(l,-.086,lo,r,.37,hi,graphite);
  f.front(l+.12,r-.12,-.112,lo+.141,hi-.167,night);
  const roofline=side?
    [[.423,.319],[.71,.486],[.526,.381],[.692,.539],[.48,.478],[.689,.307],[.47,.442],[.938,.502],[.368,.426],[.713,.332],[.62,.243],[.662,.259],[.743,.322],[.541,.407],[.47,.286]]:
    [[.61,.274],[.49,.206],[.657,.318],[.414,.375],[.59,.514],[.588,.422],[.736,.316],[.477,.459],[.596,.407],[.551,.473],[.592,.281],[.701,.347],[.687,.394],[.675,.305],[.47,.372]];
  const W=roofline.reduce((s,[w])=>s+w,0);
  let pos=l+.13;
  for(const [i,[w,t]]of roofline.entries()){
    const x=pos+w*(r-l-.26)/W,h=lo+t*(hi-lo);
    f.front(pos,x,-.138,lo+.16,h,i%3===0?slate:i%3===1?aura:pastel);
    f.front(x-(x-pos)*.29,x,-.146,lo+.163,h-.112,i%2?greyBlue:slate);
    if(i%4===0)f.front(pos+.283,x-.244,-.144,h-.071,h+.489,aura);
    if(i%4===2)f.front(x-.344,x-.302,-.152,h-.027,h+1.118,cream);
    pos=x;
  }
  if(side){
    const x=1.932;
    f.front(x-.083,x+.084,-.162,lo+.267,39.474,bright);
    f.front(x-.286,x+.301,-.183,34.481,34.93,bright);
    f.front(x-.396,x+.388,-.19,33.905,34.591,cool);
    f.front(x-.049,x+.036,-.184,39.357,41.074,bright);
  }
  f.box(-.052,-.154,lo-.127,.149,.561,hi+.064,aluminium);
  f.box(f.n-.126,-.128,lo-.102,f.n+.069,.643,hi+.098,silver);
  f.box(.092,-.183,lo-.133,f.n-.14,.193,lo+.086,marble);
  f.box(.144,-.168,hi-.16,f.n-.148,.213,hi+.093,pearl);
  for(let i=0;i<=8;i++){
    const z=lo+i*(hi-lo)/8;
    f.box(.026,.229,z-.071,f.n-.116,1.227,z+.118,seam);
    if(i%2)continue;
    f.box(0,.221,z-.047,f.n,1.871,z+.112,nickel);
    for(let j=0;j<11;j++){
      f.box(j*f.n/11,1.74,z+.103,j*f.n/11+.062,1.812,z+1.012,nickel);
    }
    f.box(0,1.732,z+.926,f.n,1.819,z+1.012,silver);
  }
  for(const n of [.38,4.973,9.732,f.n-.347]){
    f.box(n-.072,.213,lo,n+.084,1.321,hi,seam);
  }
}
function mast(){
  group('CF north • twin-faced display, cross bracing and triangular head');
  const M=[[1562.137,-1040.28],[1562.149,-1023.841],[1555.423,-1028.034],[1555.438,-1036.261]];
  for(const a of M){
    pole(...a,10.256,50.406,.223,pewter,12);
    for(let h=10.712;h<=50.198;h+=3.924)pole(...a,h-.148,h+.119,.271,nickel,10);
  }
  for(const [i,a]of M.entries()){
    const b=M[(i+1)%M.length];
    for(let j=0;j<10;j++){
      const h=10.721+3.927*j;
      tube(v(...a,h),v(...b,h),.112,silver,8);
      for(const [u,w]of [[a,b],[b,a]]){
        const mid=between(u,w,.483);
        tube(v(...u,h),v(...mid,h+3.917),.091,nickel,7);
      }
    }
    if(i===0||i===2)continue;
    tube(v(...a,50.241),v(...b,50.241),.143,silver,8);
    const mid=between(a,b,.457);
    for(const u of [a,b]){
      tube(v(...u,50.221),v(...mid,54.352),.103,pewter,8);
      tube(v(...u,48.137),v(...mid,54.352),.088,aluminium,8);
    }
  }
  for(let j=0;j<2;j++){
    const f=bay(monitor[j],monitor[j+1]);
    display(f,j===1);
    for(const h of [17.891,24.727,32.716,40.012]){
      tube(f.p(1.013,1.021,h),v(...M[j],h),.135,aluminium,8);
      tube(f.p(f.n-.937,1.029,h),v(...M[j],h+1.439),.114,pewter,8);
    }
  }
}
const pewter=new M(0x999e9e,.499);
export function dundasEntry(){
  doors();curvedWindow();mast();
}
