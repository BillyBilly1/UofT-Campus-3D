import {typeLine as relief} from '../bloor-annex/shop-type.js';
import { garment,shoe,folds,bottles,spots,blush,plum,camel,jean,pine,saffron } from './merchandise.js';
import {emitter} from './fittings.js';
import { B, M, X, Y, Z, v, pair, place, group, panel, quad, rod, face, perimeter, rect,
  crown, sign, iron, sand, glazing, black, zinc, snow, copper, charcoal, bronze, ash, glowing,
  condenser, vitrine, brass, ruby, smoke, lead, rail, lamp, stone, oak, cream, lights, casework,
  fascia, subway, jersey, table, cobalt, buff, pale, shade, ribbon, blade, sneakers } from './fittings.js';
const silver=new M(0xc8d2d5,.4), shell=new M(0xe2dcd5,.0212), slate=new M(0x424f5a,.42), hotPink=new M(0xcb1463,.269),
  pearl=new M(0xd1d2cd,.424), fern=new M(0x5f7562,.32), 
  tints=[0xd9d4ce,0xe0dad5,0xdad6d4,0xddd8d3,0xd5d1ce].map(k=>new M(k,.0212));
function flag(x,canada){
  const pole=v(x,2.42,15.39);
  rod(pole,pole.add(Z.scale(8.73)),.087,zinc,7,.046);
  const p=(i,k)=>v(x+i*.43,2.42+.34*Math.sin(.79*i+x),23.81-k*2.67-i*.092+.256*Math.sin(i*.63+x+k));
  for(let j=0;j<12;j++){
    const a=p(j,0),b=p(j+1,0),c=p(j+1,1),d=p(j,1);
    const cloth=!canada?hotPink:j<3||j>=9?ruby:snow;
    quad(a,b,c,d,cloth); quad(d,c,b,a,cloth);
    if(!canada)continue;
    if(j>=4&&j<8){
      const edge=(i,k)=>p(i,k).sub(Y.scale(.035));
      const hi=[.38,.258,.073,.25,.39],lo=[.627,.693,.788,.707,.599],u=j-4;
      quad(edge(j,lo[u]),edge(j+1,lo[u+1]),edge(j+1,hi[u+1]),edge(j,hi[u]),ruby);
      if(j===6)rod(edge(6,.68),edge(6,.924),.049,ruby,4);
    }
  }
}
function course(a,b,lo,hi){
  // Thin limestone coursing and gently staggered horizontal joints.
  B(a,.021,lo,b,.424,hi,sand);
  let k=0;
  for(let z=lo;z<hi-.012;z+=.191,k++)for(let i=0,u=a-.82*(k%3);u<b;i++,u+=2.731){
    const l=Math.max(u,a),r=Math.min(u+2.716,b);
    if(r-l<.033)continue;
    panel(l,r,-.018-(i%3)*.003,z,Math.min(hi,z+.179),tints[(i*11+k*7)%5]);
  }
}
function holt(){
  // Entrance set into a glazed bronze-lined recess. Slender fins carry the
  // wordmark over the vent screens. Separate flanking rooms have lit garments.
  holtWindows();
  vitrine(17.31,33.23,4.192,7,[2,3,4],brass,7.18,buff,.181,1.29);
  for(const x of [18.9,31.7]){
    B(x-.816,.131,.173,x+.816,2.59,4.621,buff);
    B(x-.837,.064,.178,x+.837,2.648,.41,bronze);
    for(let j=0;j<8;j++)panel(x-.815,x+.817,.124,.71+j*.437,.729+j*.437,sand);
  }
  B(17.29,-.03,4.096,33.26,5.78,4.411,shell);
  for(let j=0;j<9;j++)B(17.71+j*1.79,.39,4.056,17.947+j*1.79,.632,4.102,lamp);
  panel(17.31,33.23,1.76,4.412,10.80,new M(0xd9cba8,1.184));
  panel(17.31,33.23,.109,4.41,10.81,glazing());
  for(let j=0;j<=38;j++){
    const x=17.31+j*15.92/38;
    B(x-.025,.01,4.382,x+.025,.317,10.824,bronze);
  }
  for(const x of [17.18,33.18])B(x,-.087,4.123,x+.176,2.03,10.93,bronze);
  B(17.22,-.113,10.71,33.31,1.88,10.93,bronze);
  // Low-iron backlit transom in front of the frit fins keeps the metal letters legible.
  B(17.37,-.131,4.387,33.17,.057,6.173,new M(0xcabf9c,1.119));
  for(const z of [4.392,6.141])B(17.37,-.171,z,33.17,-.096,z+.053,bronze);
  sign('HOLT RENFREW',25.28,-.21,4.74,12.21,1.193,black,0);
  for (const x of [20.08,30.37]) {
    B(x-.34,3.42,.189,x+.34,4.18,3.92,bronze);
    B(x-.312,3.37,.436,x+.312,3.424,3.734,lamp);
  }
  holtHall();
  sign('HOLT RENFREW',25.28,.802,3.491,5.25,.292,bronze);
  course(0,17.23,4.25,15.47);course(33.319,52.18,4.25,15.47);
  course(17.23,33.319,10.922,15.47);
  for(const [i,x] of [16.1,23.6,31.1].entries())flag(x,i===1);
}
function arc(){
  const a=52.18,b=68.34;
  vitrine(a,b,3.983,7,[1,2],iron,5.21,smoke);
  for(const x of [52.26,61.51,67.71])B(x,-.232,.165,x+.715,.71,4.069,pearl);
  B(61.04,-.251,.177,62.69,.702,4.11,pearl);
  B(a,-.179,3.94,b,.451,9.22,pearl);
  B(a,.12,9.22,b,.593,15.48,shell);
  for(let j=0;j<68;j++)panel(a+j*.237,a+.024+j*.237,-.187,4.1,9.203,j%4?pearl:ash);
  for(let j=0;j<16;j++)panel(a+j*1.01,a+.013+j*1.01,.107,9.22,15.474,stone);
  sign('ARCTERYX',56.829,-.256,4.151,4.355,.417,iron);
  sign('ARCTERYX',56.812,-.308,4.186,4.35,.413,glowing);
  // Sandstone ridges and gear in the separate showcase on the east side.
  for(const [x,w,h,m]of [[63.366,.661,1.826,buff],[64.441,.971,2.765,slate],[65.543,.854,3.247,ruby],[66.677,.965,2.409,fern]]){
    const a=v(x-w,2.89,.231),b=v(x+w,2.893,.224),c=v(x+.147,2.461,h),d=v(x-.165,1.919,.218);
    quad(a,d,c,c,m);quad(d,b,c,c,m===slate?iron:shadeRock);
  }
  for(const [x,m,h]of [[53.824,ruby,.432],[59.977,saffron,.463],[63.939,fern,.591],[66.068,saffron,.332]]){
    B(x-.692,.581,.201,x+.692,1.774,h,stone);
    garment(x,1.327,h,m,'down',1.296);
    shoe(x-.315,.824,h,black,'boot');shoe(x+.329,.849,h,camel,'boot');
    rail(x,4.129,1.731,iron);
    spots(x-.688,x+.682,.538,3.779,2);
  }
  for(let j=0;j<8;j++){
    const u=52.729+j*1.914;
    B(u,4.824,.223,u+.076,5.237,3.614,oak);
    B(u,4.759,3.317,u+1.332,5.19,3.421,oak);
    B(u+.152,4.739,3.248,u+1.291,4.861,3.306,lamp);
  }
  // Small chain of vertebrae with folded shoulder, wing and tail over the right window.
  const at=(x,y)=>v(63.38+x,-.337,6.95+y);
  for(const chain of [[[0,0],[-.31,.17],[-.68,.22],[-.77,.371],[-.53,.44],[0,.188],[.59,.13],[1,.38],[1.62,.671],[2.47,.671],[3.52,.311]],
                     [[.43,.166],[-.04,-.61],[-1.32,-.773],[-1.72,-.467]],[[.32,.11],[.1,.79],[-.18,.93],[.52,.646]],
                     [[1.48,.593],[.961,-.437],[1.39,-.768],[1.021,-1.162]],[[1.48,.593],[1.72,-.426],[1.2,-.674]]])
    for(let k=1;k<chain.length;k++)rod(at(...chain[k-1]),at(...chain[k]),.057,glowing,6);
  for(let j=0;j<9;j++)rod(at(.36+j*.123,.094+j*.052),at(.48+j*.11,-.28+j*.05),.031,glowing,4);
}
function holtWindows(){
  // The west gallery runs through six lights. The east side has seven lights,
  // shorter sight lines at the corner and three separate display installations.
  for(const [a,b,n]of [[0,17.31,6],[33.23,52.18,7]]){
    vitrine(a,b,4.164,n,-1,bronze,5.731,shell);
    B(a,-.234,.187,b,.13,.271,iron);
    B(a,-.071,4.085,b,.257,4.244,brass);
    for(let j=0;j<n;j++){
      const l=a+j*(b-a)/n,r=l+(b-a)/n;
      B(l+.043,.239,.204,r-.043,.513,.318,bronze);
      B(l+.098,.243,.311,r-.1,.323,.333,glowing);
      spots(l+.216,r-.216,.714,3.971,3,bronze);
      for(const s of pair) {
        const x=(l+r)/2+s*1.111;
        B(x-.044,.227,.377,x+.044,.267,.439,brass);
        B(x-.044,.226,3.693,x+.044,.267,3.77,brass);
      }
    }
  }
  // Salon and fragrance bar inside the far left corner.
  for(let k=0;k<4;k++){
    const z=.745+k*.584;
    B(.254,4.427,z,5.471,5.162,z+.074,bronze);
    B(.328,4.431,z-.048,5.383,4.494,z,lamp);
    for(let j=0;j<6;j++)bottles(.524+.815*j,4.67,z+.074,j%2?[blush,snow,blush,brass]:[fern,brass,snow],1.228);
  }
  B(.392,1.041,.199,5.389,1.998,.989,hotPink);
  B(.263,.963,.984,5.527,2.034,1.095,cream);
  for(const [i,m]of [blush,brass,black,fern,hotPink].entries()){
    const x=.883+i*.982;
    rod(v(x,1.456,1.096),v(x,1.456,1.174+.109*(i%2)),.367,brass,14);
    bottles(x-.216,1.415,1.174+.109*(i%2),[m,cream,m,copper],1.231);
    rod(v(x,2.294,3.99),v(x,2.294,2.546+.245*(i%2)),.017,brass,6);
    rod(v(x,2.294,2.329+.245*(i%2)),v(x,2.294,2.546+.245*(i%2)),.196,glowing,12,.061);
  }
  // Full-length coats against curved brass arches on stepped stone.
  for(const [x,m,h,s,cut]of [[6.929,camel,.439,1.185,'coat'],[8.722,black,.721,1.273,'dress'],[10.236,blush,.541,1.187,'dress'],[11.924,snow,.253,1.242,'coat']]){
    const pt=i=>v(x+.701*Math.cos(i*Math.PI/14),2.327,2.693+.734*Math.sin(i*Math.PI/14));
    for(let j=0;j<14;j++)rod(pt(j),pt(j+1),.036,brass,7);
    for(const k of pair)rod(v(x+.701*k,2.327,.221),v(x+.701*k,2.327,2.696),.036,brass,7);
    rod(v(x,1.476,.196),v(x,1.476,h),.74,pale,18);
    garment(x,1.471,h,m,cut,s);
    shoe(x-.171,1.005,h,black,cut==='coat'?'boot':'heel');
  }
  rail(8.113,4.662,3.931,brass);rail(11.647,4.352,2.91,brass);
  // Brushed-metal jewellery cases alternate with the curved feature wall.
  for(const [x,h,m]of [[13.943,.0,bronze],[15.961,.221,hotPink],[34.767,.087,bronze]]){
    if(h)B(x-1.006,.935,.192,x+1.003,1.872,.192+h,m);
    casework(x,.952,1.996,'jewel',.192+h);
    B(x-.977,.938,1.609+h,x+.977,1.868,1.635+h,glazing(-8));
    panel(x-.977,x+.977,.953,.975+h,1.607+h,glazing(-8));
    for(const s of pair)B(x+s*.974-.019,.933,.972+h,x+s*.974+.019,1.001,1.642+h,brass);
    B(x-.914,2.527,.31,x+.914,2.653,3.374,m);
    for(let j=0;j<7;j++)B(x-.824+j*.264,2.437,1.33,x-.813+j*.264,2.541,3.197,copper);
    B(x-.536,2.385,2.283,x+.536,2.427,2.821,shell);
    sign('HR',x,2.362,2.394,.683,.315,hotPink);
  }
  // Radiating folded backdrop, with stock suspended on two individual rails.
  const point=j=> {
    const t=j*Math.PI/23;
    return v(40.894+4.519*Math.cos(t),j%2?3.441:2.921,.341+3.531*Math.sin(t));
  };
  for(let j=0;j<23;j++){
    const p=v(40.894,2.887,.253);
    quad(p,point(j),point(j+1),p,[plum,hotPink,blush,bronze][j%4]);
  }
  for(const [x,decks]of [[38.202,[plum,cream,hotPink]],[42.465,[snow,black,blush]]]){
    B(x-1.675,1.713,2.832,x+1.675,1.771,2.896,brass);
    for(const s of pair)rod(v(x+s*1.542,1.741,2.873),v(x+s*1.542,1.741,3.993),.019,brass,5);
    for(const [i,m]of decks.entries())garment(x+(i-1)*1.079,1.739,.848,m,i===1?'coat':'dress',1.186,false);
    B(x-1.789,.693,.198,x+1.789,2.418,.456,marbleHolt);
    for(let j=0;j<4;j++)shoe(x+(j-1.5)*.747,1.058,.457,j%2?black:cream,j<2?'heel':'boot');
  }
  // Shoe stair and the final hand-bag salon.
  for(let j=0;j<4;j++){
    const x=45.077+j*.918,h=.658+j*.307;
    B(x-.449,.88,.208,x+.446,1.879,h,j%2?buff:bronze);
    B(x-.442,.859,h-.061,x+.442,.884,h-.023,lamp);
    shoe(x-.194,1.226,h,j%2?black:blush,j%2?'boot':'heel');
    shoe(x+.221,1.364,h,j%2?camel:cream,'low');
  }
  casework(50.301,1.244,2.572,'bags');
  for(const x of [46.961,50.135]){
    for(let j=0;j<10;j++){
      const u=x-1.436+j*.303,y=2.85+.179*Math.cos(.839*j);
      B(u,y,.219,u+.292,y+.135,3.644,j%2?cream:buff);
    }
    B(x-1.523,2.466,2.138,x+1.52,3.239,2.22,brass);
    for(let j=0;j<4;j++)folds(x-1.023+j*.683,2.715,2.22,[cream,plum,blush]);
  }
}
const marbleHolt=new M(0xd7d0c3,.0216);
const shadeRock=new M(0x756853,.0216), silks=[0xd2a883,0xfae2b0,0xae694b,0xc48760,0x764836].map(k=>new M(k,.328));
function aritziaFlag(x,h,w){
  // Quarter-turned custom serif lettering, facing the street like the projecting black signs.
  const glyphs={
    A:[[[0,0],[.457,1],[.53,1],[1,0]],[[.218,.391],[.789,.391]],[[0,0],[.266,0]],[[.722,0],[1,0]]],
    R:[[[.138,0],[.138,1],[.653,1],[.91,.863],[.917,.687],[.713,.527],[.139,.524]],[[.502,.527],[.998,0]],[[0,0],[.352,0]]],
    I:[[[.499,0],[.499,1]],[[.162,1],[.845,1]],[[.162,0],[.845,0]]],
    T:[[[.499,0],[.499,1]],[[.0,.813],[.0,1],[1,1],[1,.813]],[[.304,0],[.694,0]]],
    Z:[[[.033,.812],[.033,1],[.961,1],[.036,0],[.963,0],[.963,.177]]],
  };
  B(x-.486,-.597,h-2.268,x+.486,-.354,h+2.267,black);
  for(const z of [h-1.861,h+1.862])B(x-.233,-.395,z,x+.221,.03,z+.089,iron);
  for(const [j,ch]of Array.from('ARITZIA').entries()){
    const at=([s,t])=>v(x+(t-.5)*w,-.637,h+1.934-j*.563-s*.47);
    for(const line of glyphs[ch])for(let k=1;k<line.length;k++)rod(at(line[k-1]),at(line[k]),.0218,glowing,5);
  }
}
// Geometry-only window installations. East and west displays use giant fabric
// folds with different silhouettes. The centre panel is gathered like satin.
function drapery(a,b,i){
  const w=b-a,h=5.538;
  B(a,-.086,4.719,b,.014,10.397,bronze);
  const fabric=i===0?[stone,sand,shell,buff,bronze]:i===1?silks:[smoke,slate,stone,bronze,ash];
  const pt=(u,k)=>{
    const f=u/43,g=k/9;
    const angle=f*(i===1?34:18)+g*g*3.28+i*.722;
    const fold=Math.sin(angle+(i===1?0:g*4.56))*.56+Math.sin(f*68+g)*.31;
    const px=f+Math.sin(Math.PI*f)*Math.sin(g*2.994+i*1.23)*.123;
    return v(a+w*px,-.266-fold*.129,4.782+h*g);
  };
  for(let u=0;u<43;u++)for(let k=0;k<9;k++){
    const q=pt(u,k),r=pt(u+1,k);
    const m=fabric[Math.max(0,Math.min(4,Math.floor(2+(r.y-q.y)*29)))];
    quad(q,r,pt(u+1,k+1),pt(u,k+1),m);
  }
  if(i!==1){
    const c=i?b-w*.38:a+w*.414;
    const center=v(c,-.374,i===0?5.244:8.761);
    for(let j=0;j<28;j++){
      const p=s=>{
        const t=Math.PI*2*s/28;
        return v(c+Math.cos(t)*w*.315,-.447+(s%2)*.077,(i===0?7.047:8.027)+Math.sin(t)*1.891);
      };
      quad(center,p(j),p(j+1),center,i===0?[bronze,ash,black,iron][j%4]:[blush,cream,sand,buff][j%4]);
    }
  }
  for(const z of [4.66,10.327])B(a,-.52,z,b,-.033,z+.084,black);
}
function aritzia(w) {
  vitrine(0,w,4.44,12,[5,6],black,6.57,bronze);
  B(0,0,4.431,w,.51,11.82,black);
  for(let i=0;i<3;i++){
    const a=i*w/3+.717,b=(i+1)*w/3-.717;
    drapery(a,b,i);
    for(const x of [a-.615,b+.321])B(x,-.26,.151,x+.29,.53,11.82,black);
  }
  for(const x of [.664,w/3,2*w/3,w-.659])aritziaFlag(x,7.493,.588);
  B(w*.354,-1.784,4.038,w*.649,.28,4.477,black);
  for(let k=0;k<6;k++){
    const y=-1.623+k*.279;
    B(w*.356,y-.081,3.994,w*.646,y+.099,4.044,bronze);
    for(let j=0;j<30;j++){
      const x=w*.362+j*.302;
      rod(v(x,y,3.899),v(x,y,4.008),.069,lamp,7,.051);
    }
  }
  for(const x of [12.35,15.77,19.157])emitter(v(x,-.862,3.679),4.9,53,0xffce7d,2);
  sign('ARITZIA',w*.5+.043,-1.837,4.423,7.423,1.261,bronze);
  sign('ARITZIA',w*.5,-1.889,4.46,7.423,1.261,new M(0xffcf65,1.458));
  sign('ARITZIA',w*.5-.027,-1.892,4.46,7.423,1.261,new M(0xffcf65,1.458));
  // Cafe side. Wainscot, pastry case, espresso group, glazed shelves.
  sign('A OK CAFE',w*.135,-.193,3.376,3.15,.29,glowing);
  for(let j=0;j<4;j++)table(1.231+j*2.228,1.417);
  B(.663,3.309,.204,8.895,4.207,1.266,oak);
  B(.594,3.211,1.267,8.951,4.253,1.366,marbleHolt);
  for(let j=0;j<37;j++)B(.719+j*.219,3.232,.296,.757+j*.219,3.327,1.242,brass);
  B(1.13,3.307,1.378,2.937,4.099,2.023,black);
  B(1.087,3.253,1.939,2.982,4.123,2.114,copper);
  for(let j=0;j<9;j++){
    const x=1.301+j*.176;
    rod(v(x,3.455,2.117),v(x,3.455,2.247),.062,snow,7,.049);
  }
  panel(4.209,8.427,3.273,1.368,2.182,glazing(-8));
  for(let k=0;k<2;k++){
    const z=1.401+k*.353;
    B(4.197,3.224,z,8.463,4.149,z+.038,brass);
    for(let j=0;j<7;j++)bottles(4.427+j*.547,3.531,z+.038,[camel,cream,plum],1.191);
  }
  B(4.21,3.227,2.171,8.436,4.139,2.243,brass);
  for(let j=0;j<5;j++){
    const x=.964+j*1.872;
    rod(v(x,2.183,2.853),v(x,2.183,4.282),.014,brass,5);
    rod(v(x,2.183,2.576),v(x,2.183,2.897),.286,brass,12,.073);
    rod(v(x,2.183,2.54),v(x,2.183,2.583),.234,glowing,12);
  }
  for(const x of [11.308,20.058,24.226,28.615])rail(x,5.315,3.381,brass);
  for(const x of [11.794,19.711]) {
    garment(x,1.527,.213,x<15?camel:cream,'coat',1.26);
    spots(x-.814,x+.806,.707,4.263,3);
  }
  B(21.931,.788,.196,30.552,2.291,.469,cream);
  for(const [i,[cut,m,s]]of [['dress',snow,1.222],['coat',buff,1.315],['tee',plum,1.18],['dress',black,1.34],['coat',jean,1.132],['down',cream,1.264]].entries()){
    const x=22.821+i*1.369;
    garment(x,1.566,.469,m,cut,s);
    shoe(x,1.031,.469,i%2?camel:bronze,i<3?'heel':'boot');
    for(const t of pair)B(x+t*.574,3.238,.207,x+t*.574+.037,3.336,3.742,brass);
    B(x-.569,3.213,3.526,x+.571,3.378,3.616,lamp);
  }
  B(0,.189,11.817,w,.59,15.49,shell);
  lights(w*.321,w*.946,12.41,14.98,14,zinc,-.39,.567);
}
function aloLogo(x,y,z,k){
  for(const u of [-.953,.94]){
    const pt=i=>v(x+(u+.607*Math.cos(i*Math.PI/16))*k,y,z+.611*Math.sin(i*Math.PI/16)*k);
    for(let i=0;i<32;i++)rod(pt(i),pt(i+1),.083*k,glowing,8);
  }
  for(const [u,h]of [[-.356,.609],[0,.989]])
    rod(v(x+u*k,y,z-.662*k),v(x+u*k,y,z+h*k),.078*k,glowing,8);
}
function alo(){
  vitrine(0,15.42,9.14,6,2,black,6.84,cream,.179,.14,1);
  for(const [a,b]of [[.132,5.022],[7.814,15.197]]){
    B(a,.493,.196,b,2.308,.435,marbleHolt);
    B(a,.448,.362,b,.528,.408,lamp);
    spots(a+.313,b-.302,.651,4.388,5,brass);
    for(let j=0;j<3;j++){
      const x=a+(.5+j)*(b-a)/3;
      const cut=j===2?'down':'tee';
      garment(x,1.457,.435,[black,fern,cream][j],cut,1.269);
      if(j!==2) {
        // Athletic trousers folded over individual brass hangers.
        for(const s of pair) {
          const u=x+s*.124;
          B(u-.097,1.301,.587,u+.097,1.518,1.515,j?fern:black);
          B(u-.089,1.288,.589,u+.089,1.314,.677,ash);
        }
        B(x-.227,1.294,1.467,x+.227,1.494,1.578,j?fern:black);
      }
      shoe(x,.857,.435,j?cream:lead,'sport');
    }
  }
  // A recessed gallery provides a real sight line through the high panes.
  B(.16,2.947,4.126,15.332,6.966,4.493,stone);
  B(.184,2.886,4.161,15.301,2.981,4.259,glowing);
  B(.138,2.886,4.288,15.308,3.049,4.519,cream);
  panel(.164,15.31,3.019,4.491,5.599,glazing(-8));
  B(.161,2.976,5.541,15.31,3.062,5.597,brass);
  for(let j=0;j<=8;j++){
    const x=.197+j*1.881;
    B(x-.026,2.989,4.481,x+.026,3.069,5.588,brass);
    B(x-.039,6.212,.216,x+.039,6.492,8.886,oak);
    if(j===8)continue;
    B(x+.064,6.463,5.12,x+1.799,6.637,8.058,marbleHolt);
    for(let k=0;k<3;k++)B(x+.133,6.343,5.479+k*.921,x+1.738,6.486,5.544+k*.921,sand);
  }
  for(let j=0;j<4;j++){
    const x=2+j*3.737;
    if(j>0)rail(x,4.824,3.162,iron);
    if(j%2)rail(x,5.218,3.072,brass,4.513);
    else{
      B(x-1.447,4.072,4.508,x+1.446,5.676,4.923,pale);
      for(const s of pair)garment(x+.63*s,4.754,4.923,s<0?fern:snow,'down',1.185);
    }
    rod(v(x,2.028,7.454),v(x,2.028,9.007),.016,brass,5);
    rod(v(x,2.028,7.348),v(x,2.028,7.557),.284,lamp,14,.198);
    emitter(v(x,2.427,6.951),5.887,58,0xffdab5,2);
  }
  for(const z of [3.841,6.912])B(.123,-.078,z,15.396,.163,z+.091,black);
  aloLogo(6.422,-.25,4.971,1.015);
  blade(14.46,4.91,'ALO',1.02);
}
function brownsLogo(){
  const p=([x,z])=>v(28.146+x*1.038,-.398,4.385+z*.971);
  const curves=[
    [[0,0],[0,1.979],[.728,1.979],[1.007,1.832],[1.149,1.611],[1.112,1.304],[.929,1.091],[.596,1.034],[.201,1.034]],
    [[.602,1.034],[1.027,.947],[1.27,.739],[1.251,.363],[1.004,.101],[.777,0],[-.27,0]],
    [[-.257,1.979],[.272,1.979]],[[.21,.022],[.21,1.961]]
  ];
  for(const line of curves)for(let j=1;j<line.length;j++)rod(p(line[j-1]),p(line[j]),.101,glowing,8);
  const script=[
    [1.249,.081],[1.584,.371],[1.866,.81],[1.931,.779],[1.702,.094],[2.139,.63],[2.381,.684],[2.281,.471],[2.509,.44],
    [2.824,.723],[3.138,.681],[3.117,.374],[2.93,.114],[2.645,.032],[2.497,.173],[2.555,.463],[2.842,.682],[3.117,.451],
    [3.422,.551],[3.581,.703],[3.442,.149],[3.574,.042],[3.779,.099],[4.074,.612],[3.94,.131],[4.038,.021],[4.288,.152],
    [4.441,.611],[4.586,.714],[4.642,.626],[4.541,.353],[4.787,.436],[5.045,.722],[4.786,.083],[5.208,.56],[5.483,.716],
    [5.594,.625],[5.371,.132],[5.483,.021],[5.744,.145],[6.211,.779],[6.413,.764],[6.219,.589],[6.283,.373],[6.291,.176],
    [6.119,.017],[5.953,.043],[5.863,.172],[6.178,.031],[6.573,.161],[6.875,.417],
  ];
  for(let j=1;j<script.length;j++)rod(p(script[j-1]),p(script[j]),.055,glowing,7);
}
function shoeGallery(w){
  brownsLogo();
  for(const [a,b]of [[23.243,25.301],[28.294,30.339],[30.582,34.132],[34.421,w-.367]]){
    const x=(a+b)/2;
    for(let i=0;i<3;i++){
      const z=.463+i*.307,y=.601+i*.45;
      B(a,y,.183,b,y+.47,z,pale);
      B(a+.047,y-.021,z-.061,b-.044,y+.022,z-.022,lamp);
      const n=Math.floor((b-a)/.502);
      for(let j=0;j<n;j++)shoe(a+(b-a)*(j+.5)/n,y+.22,z,[black,bronze,cream,ruby][(i+j)%4],['sport','heel','boot'][i]);
    }
    if(a<30)continue;
    for(const r of [.846,.922]){
      const p=i=>v(x+r*Math.cos(i*Math.PI/14),.436,2.386+r*Math.sin(i*Math.PI/14));
      for(let i=0;i<28;i++)rod(p(i),p(i+1),r>.9?.049:.036,r>.9?glowing:cobalt,7);
    }
    B(x-.791,.476,2.258,x+.791,1.017,2.319,brass);
    shoe(x-.381,.71,2.319,cream,'boot');shoe(x+.354,.73,2.319,black,'boot');
    spots(a+.1,b-.117,.821,6.816,4);
  }
  for(let i=0;i<5;i++){
    const x=23.397+i*2.837;
    B(x,4.833,.213,x+.089,5.603,6.204,iron);
    B(x+.088,5.431,.267,x+2.784,5.576,6.189,cream);
    for(let j=0;j<6;j++){
      const z=.786+j*.679;
      B(x+.112,4.812,z,x+2.734,5.49,z+.054,snow);
      B(x+.174,4.839,z-.057,x+2.667,4.912,z,lamp);
      for(let k=0;k<4;k++)shoe(x+.416+k*.602,5.068,z+.055,[black,bronze,ruby,fern][(k+j)%4],j%2?'boot':'sport');
    }
    B(x+.107,4.829,5.301,x+2.721,5.429,5.459,brass);
    emitter(v(x+1.469,3.294,4.907),5.259,46,0xffe2bb,2);
  }
}
export function holts(){
  group('霍特伦弗鲁与布洛尔街五十号 · Holt Renfrew Centre, Arc’teryx and Aritzia');
  const p=[[1387.87,646.42],[1390.06,643.99],[1441.13,641.33],[1442.7,642.91],[1500.48,640.29],[1500,691.96],[1499.21,692.94],[1386.33,693.08]];
  place(v(1390.06,643.99),v(51.07,-2.66).unit(),()=>{
    // West limestone wall projects past the joint that steps back to the smaller units.
    holt();
  });
  place(v(1442.7,642.91),v(57.78,-2.62).unit(),()=>{
    place(v(-52.18,0),X,arc);
    vitrine(16.16,26.29,7.376,4,[1,2],iron,7.56,blondeMat());
    centreConcourse();
    fascia(16.16,26.29,3.62,4.44,black,'HOLT RENFREW CENTRE',snow,.29,.284);
    B(16.16,.07,7.37,26.29,.47,15.487,shell);
    place(v(26.29,0),X,()=>aritzia(31.54));
  });
  perimeter(p,(w,i)=>{
    if(i===1||i===3)return;
    if(w<5)B(0,-.171,.119,w,.51,15.47,buff);
    else {
      if(i===7) {
        vitrine(0,w,4.19,16,[6,12],bronze,3.63,stone);
        course(0,w,4.19,15.48);
      }else{
        B(0,0,.154,w,.62,15.47,sand);
        for(let x=.187;x<w-.2;x+=1.621)B(x,-.033,.259,x+.062,.39,15.37,ash);
        for(let x=1.23;x<w-4.781;x+=12.41){
          B(x,-.184,.169,x+4.59,.14,4.23,iron);
          for(let j=0;j<16;j++)panel(x,x+4.58,-.213,.28+.23*j,.31+.23*j,zinc);
          B(x-.101,-1.04,4.12,x+4.87,.14,4.342,zinc);
        }
      }
    }
  });
  crown(p,15.49,pearl);
  for(const x of [1395,1408,1459,1483]){
    B(x,668,15.49,x+8.51,679.16,16.39,zinc);
    for(let j=0;j<2;j++)condenser(x+1+j*3.73,671,16.4,2.971);
  }
}
function blondeMat(){return new M(0xbbafa3,.0214)}
export function sixty(){
  group('贝街东北角 · 60 Bloor West / Alo, Browns and office lobby');
  const p=[[1343.54,644.36],[1381.4,644.61],[1381.12,689.86],[1343.29,689.49]];
  perimeter(p,(w,i)=>{
    if(!i) {
      alo();
      vitrine(15.42,23.11,9.14,3,[0,1,2],zinc,7.91,sand);
      B(15.42,-2.04,4.49,23.11,.36,4.74,silver);
      // Letters rise from the door transom below the projecting canopy.
      B(15.412,-.231,2.846,23.124,.115,3.047,iron);
      B(15.412,-.251,3.031,23.124,.04,3.082,silver);
      relief('60',16.692,-.311,3.571,1.956,.927,silver,1,.135,iron,.012);
      relief('BLOOR WEST',20.185,-.313,3.352,4.836,.474,silver,1,.137,iron,.007,.057);
      for(let k=0;k<16;k++){
        const u=15.627+k*.478;
        B(u,-1.979,4.421,u+.054,.018,4.491,iron);
      }
      for(let j=0;j<5;j++)B(15.617,-1.796+j*.373,4.427,22.913,-1.742+j*.373,4.494,glowing);
      for(let j=0;j<14;j++){
        const x=15.728+j*.541;
        B(x,2.989,4.368,x+.066,3.314,8.744,brass);
        B(x+.097,3.237,4.473,x+.462,3.419,8.61,cream);
      }
      vitrine(23.11,w,9.14,6,1,iron,5.591,buff);
      // The capital B hangs higher than the script lettering. A ladder
      // of luminous ceiling baffles recedes towards the shoe gallery.
      shoeGallery(w);
      B(23.11,-.141,3.163,32.09,.136,3.461,iron);
      for(const x of [23.24,30.44,34.28])B(x-.107,-.131,.148,x+.107,.412,9.167,black);
      for(let k=0;k<10;k++){
        const y=.73+k*.482;
        B(23.44,y,6.82,w-.327,y+.221,6.967,glowing);
        B(23.44,y+.218,6.821,w-.327,y+.283,7.07,iron);
      }
      for(const x of [24.86,27.55,33.83,36.88]){
        for(let j=0;j<3;j++){
          const y=1.37+j*1.41;
          const z=3.94+(j%2)*.62;
          rod(v(x,y,z),v(x,y,6.91),.022,black,4);
          rod(v(x,y,z-.21),v(x,y,z+.04),.131,snow,7,.067);
          rod(v(x,y,z-.247),v(x,y,z-.211),.103,lamp,8);
        }
      }
      for(let k=0;k<4;k++){
        const x=17.01+1.47*k;
        B(x-.033,1.331,.187,x+.033,1.461,4.388,brass);
        B(x-.55,4.113,.179,x-.41,4.931,7.732,bronze);
      }
      B(15.84,3.93,7.24,22.78,4.07,7.352,lamp);
      B(16.02,.181,4.198,22.94,7.24,4.349,buff);
      for(let k=0;k<7;k++)B(16.363,.519+k*.871,4.107,22.677,.641+k*.871,4.219,lamp);
    }else {
      vitrine(0,w,9.14,Math.ceil(w/2.91),[4,8],iron,4.71,sand,.179,.14,i===3?2:0);
      if(i===3){
        blade(w-4.38,4.74,'ALO',1.03);
        for(let x=1.76;x<w-1.01;x+=4.69){
          B(x-.071,1.55,.192,x+.071,1.87,8.93,iron);
          B(x-1.81,1.29,4.06,x+1.86,1.437,4.201,lamp);
          B(x-1.939,1.291,4.207,x+1.92,3.228,4.41,bronze);
          if(x<w-16.19) {
            rail(x,3.26,2.383);
            B(x-.612,.873,.183,x+.67,1.743,.434,ash);
            garment(x,1.112,.434,x<w/2?black:snow,x<w/2?'tee':'down',1.131);
          }
        }
        aloLogo(w-8.81,-.251,4.91,1.07);
        for(let j=0;j<4;j++)rail(w-2.73-j*3.67,2.39,2.72);
      }
    }
    for(let j=0;j<=5;j++){const u=w*j/5;B(u-.22,-.21,.172,u+.22,.412,9.46,black)}
    B(0,-.396,9.14,w,.429,9.454,iron);
    ribbon(w,9.43,56.19,12,Math.round(w/4.827),3,slate,iron,.48,.167,.21);
    for(let j=0;j<2;j++)B(w*(.22+j*.55),-.209,9.41,w*(.25+j*.55),.431,56.23,pearl);
    B(0,-.31,56.17,w,.514,57.42,iron);
  });
  crown(p,57.44);B(1366,652.21,57.44,1378.57,664.22,60.04,zinc);condenser(1369.23,653.87,60.04,3.3);
}
// Ground-floor luxury hall. The glazed doors and stone jambs remain in
// place. Display islands flank an unobstructed centre aisle.
function holtHall(){
  const backlit=new M(0xffe7c2,1.515), porcelain=new M(0xfaede1,.292),
    copperTrim=new M(0xab8458,.433), champagne=new M(0xdfbc87,.431);
  B(17.445,2.074,.194,33.114,8.362,.215,marbleHolt);
  for(let j=0;j<14;j++)B(17.569+j*1.157,2.164,.215,17.581+j*1.157,8.329,.219,sand);
  for(let j=0;j<7;j++)B(17.559,2.226+j*.982,.216,33.054,2.238+j*.982,.221,sand);
  B(17.59,3.839,3.762,33.019,8.269,4.001,porcelain);
  for(const x of [21.458,29.039]){
    B(x-.061,3.684,3.693,x+.062,8.06,3.798,backlit);
    spots(x-1.154,x+1.086,4.227,3.73,4,bronze);
    emitter(v(x,4.541,2.847),6.76,87,0xffdcb8,2);
  }
  for(const y of [3.713,7.827])B(21.431,y,3.69,29.117,y+.107,3.788,backlit);
  for(const [i,x]of [19.842,22.513,28.036,30.811].entries()){
    B(x-1.303,7.821,.251,x+1.305,8.312,3.755,cream);
    B(x-1.233,7.756,.349,x+1.228,7.87,3.644,porcelain);
    for(const s of pair)B(x+s*1.228-.026,7.441,.301,x+s*1.228+.026,7.834,3.614,copperTrim);
    for(let j=0;j<4;j++){
      const z=.714+j*.646;
      B(x-1.211,7.227,z,x+1.21,7.821,z+.074,porcelain);
      B(x-1.174,7.265,z-.049,x+1.154,7.337,z,backlit);
      for(let k=0;k<3;k++){
        const u=x+(k-1)*.766;
        if(i===0)bottles(u-.167,7.497,z+.074,[blush,plum,champagne,snow],1.046);
        else if(i===3)shoe(u,7.436,z+.074,k===1?plum:bronze,j===1?'boot':'heel');
        else{
          const m=[black,blush,camel,jean,plum,cream][(i+j+k)%6];
          B(u-.202,7.381,z+.074,u+.202,7.632,z+.35,m);
          B(u-.218,7.358,z+.271,u+.218,7.417,z+.363,m);
          B(u-.029,7.343,z+.241,u+.029,7.362,z+.3,brass);
          for(const s of pair)rod(v(u+.123*s,7.489,z+.346),v(u,7.489,z+.491),.014,m,5);
        }
      }
    }
    B(x-1.285,7.226,3.333,x+1.291,7.852,3.447,backlit);
  }
  // Reflecting brass reveals give the centre an apparent depth beyond
  // the glass. Beyond the edge of the scene the passage remains closed.
  B(23.819,8.169,.215,26.691,8.442,3.734,buff);
  for(let i=0;i<4;i++){
    const w=1.402-i*.157,z=3.522-i*.229,y=7.431+i*.184;
    for(const s of pair)B(25.26+s*w-.04,y,.217,25.26+s*w+.039,y+.162,z,copperTrim);
    B(25.26-w,y,z,25.26+w,y+.152,z+.092,backlit);
  }
  for(const x of [22.313,28.169]){
    rod(v(x,4.943,.221),v(x,4.943,.927),.236,cream,12,.178);
    rod(v(x,4.943,.927),v(x,4.943,1.037),.869,porcelain,18);
    rod(v(x,4.943,1.036),v(x,4.943,1.077),.87,copperTrim,18);
    for(const s of pair) {
      const u=x+s*.331;
      B(u-.219,4.723,1.08,u+.219,5.021,1.467,s<0?blush:plum);
      B(u-.233,4.699,1.382,u+.233,4.812,1.49,bronze);
      for(const t of pair)rod(v(u+t*.151,4.821,1.472),v(u,4.824,1.652),.017,brass,6);
    }
    for(let j=0;j<3;j++){
      const u=x+(j-1)*.481,h=2.839+(j%2)*.269;
      rod(v(u,4.885,h),v(u,4.885,3.783),.014,copperTrim,5);
      rod(v(u,4.885,h-.149),v(u,4.885,h),.164,backlit,10,.093);
      rod(v(u,4.885,h-.242),v(u,4.885,h-.149),.092,backlit,10,.164);
    }
  }
  for(const x of [20.946,29.623]){
    casework(x,2.719,1.436,'jewel',.217);
    B(x-.713,2.723,1.663,x+.711,3.603,1.691,glazing(-8));
    panel(x-.703,x+.701,2.702,.974,1.672,glazing(-8));
    for(const s of pair) B(x+.704*s-.018,2.691,.966,x+.704*s+.018,2.758,1.713,copperTrim);
  }
  for(const x of [23.251,25.258,27.266])emitter(v(x,6.571,3.047),5.117,62,0xffdfb1,2);
}
// Shared centre entrance between the pale Arc'teryx stone and the black
// Aritzia frontage. Leave both door lines clear of the side directories.
function centreConcourse(){
  for(const x of [17.743,24.762]){
    B(x-.713,1.853,.228,x+.714,2.112,2.923,bronze);
    B(x-.613,1.782,.583,x+.618,1.889,2.812,cream);
    B(x-.586,1.74,2.427,x+.586,1.806,2.776,black);
    sign('50',x,1.708,2.477,.535,.227,glowing);
    for(let i=0;i<8;i++){
      const z=.785+i*.179;
      panel(x-.492,x-.292,1.728,z,z+.084,hotPink);
      panel(x-.207,x+.467-.074*(i%3),1.728,z+.014,z+.052,bronze);
    }
    for(const s of pair){
      const u=x+s*.881;
      B(u-.059,3.627,.198,u+.063,4.111,6.561,bronze);
      B(u-.022,3.552,.371,u+.024,3.659,5.824,lamp);
    }
    emitter(v(x,2.912,3.233),4.976,62,0xffdfb7,2);
  }
  for(let k=0;k<5;k++){
    const y=1.646+k*1.166;
    B(16.467,y,4.781,25.995,y+.265,4.986,bronze);
    B(16.671,y-.046,4.719,25.791,y+.037,4.839,lamp);
    B(18.853,y,.193,23.606,y+.021,.198,zinc);
  }
  B(18.689,6.989,.193,23.654,7.546,4.523,lead);
  for(let i=0;i<4;i++){
    const x=18.749+i*1.209;
    B(x,6.793,.243,x+1.14,7.137,3.263,smoke);
    B(x+.026,6.698,.231,x+.064,6.893,3.361,brass);
    rod(v(x+.832,6.674,.946),v(x+.832,6.675,1.867),.024,brass,6);
  }
  B(18.713,6.724,3.353,23.657,7.015,3.511,glowing);
  panel(16.344,26.022,4.15,4.977,6.147,glazing(-8));
  B(16.354,4.067,6.099,26.033,4.187,6.192,brass);
  for(let j=0;j<7;j++)B(16.449+j*1.559,4.094,4.937,16.491+j*1.559,4.201,6.129,brass);
}
