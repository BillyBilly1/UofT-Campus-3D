// 256 Queen. The BIA doorway photo gives the black side wall, white
// spiral, glazed leaf and projecting banner. The street video, rather
// than the older photo, supplies the dark A-board and clothing rail.
// The shop lists a downstairs location. The dimensions of the run
// behind that opening are an interpretation, not an interior survey.
import {M,B,X,Y,Z,v,pi,tau,div,mix,group,place,span,swept,frame,rod,rodZ,
  beam,tube,quad,tri,panel,text,emitter,alloy,ivory,snow,ash,zinc,lead,iron,onyx,oak} from './craft.js';
import {manorOrigin,manorAxis,basement,basementZ,basementHole,marketRack} from './manor-plan.js';
import {contour} from './queen-type.js';
import {inscription} from './letter.js';
import {shopLight,paleLight,whiteMetal,cork} from './queen-joinery.js';
import {pale,coarse,glazing,step,silver,tin,red,brown,sand,slate,grey} from './manor-homes.js';

const chalk=new M(0xf2eee6,.236),black=new M(0x18191e,.0219),
  ink=new M(0x222324,.0219),deep=new M(0x24242a,.37918),silverLeaf=new M(0x8b8e8b,.461),
  sanded=new M(0x706b63,.0213),tile=new M(0x535355,.0212),glow=new M(0xffddb6,1.471),
  caution=new M(0xe1bf49,.23),shelf=new M(0x715442,.0218),sign=new M(0x2e3034,.356),
  prints=[0x912a36,0x4d6189,0x9b815c,0x346559,0x333440,0x8da4b8,0x5f7594,0x55545d].map(x=>new M(x,.246));
const {l,r,first,count,tread,rise,top,end}=basement;
const bottom=basementZ(end),last=first+(count-1)*tread;
function stair(){
  const a=l-.076,b=r+.076,c=first-.158;
  // Retaining walls go below the entire cut. The floor at the landing
  // and the door do not extend as far as the neighbouring property.
  B(a,c-.011,bottom-.312,l,end+.238,3.579,ink);
  B(r,c-.011,bottom-.312,b,end+.238,3.579,ink);
  B(l,end+.126,bottom-.281,r,end+.239,3.579,deep);
  B(l,c-.013,bottom-.259,r,first,top,step);
  B(l-.049,last-.013,bottom-.316,r+.05,end+.227,bottom,tile);
  for(let i=0;i<count;i++){
    const t=first+i*tread,h=top-(i+1)*rise;
    B(l,t,bottom-.191,r,t+tread+.004,h,sanded);
    B(l+.009,t+.006,h-.012,r-.011,t+tread-.018,h+.003,tile);
    B(l,t-.017,h+rise-.038,r,t+.043,h+rise+.005,i===0||i===count-1?caution:tin);
    for(let k=0;k<3;k++)B(l+.063,t+.089+k*.041,h,r-.061,t+.099+k*.041,h+.009,ink);
  }
  for(let x of [l+.075,r-.072]){
    const path=[v(x,c,1.136),v(x,first,1.136),v(x,last,bottom+.973),v(x,end-.271,bottom+.973)];
    tube(path,.036,alloy,9);
    for(let j=0;j<6;j++){
      const t=.04+.18*j,k=mix(path[1],path[2],t);
      rod(k.sub(Z.scale(.134)),k,.026,lead,7);
      rod(k.sub(Z.scale(.134)),k.sub(Z.scale(.134)).add(X.scale(x<2?-.092:.093)),.026,lead,7);
    }
  }
  B(l,c,3.412,r,end+.228,3.542,ink);
  B(l,first+.237,2.346,r,end+.218,3.439,ink);
  for(let i=0;i<4;i++){
    const d=first+.999+1.217*i,h=2.117-i*.489;
    B(l,d,h,r,d+1.214,2.371,ink);
    shopLight(2.367,d+.242,h,.88,.177);
    emitter(v(2.452,d+.242,h-.215),2.481,.647,0xffe0b4);
  }
  B(l,last+.061,.163,r,end+.212,2.671,black);
  B(l,last+.387,bottom,r-.052,last+.577,bottom+.042,step);
  B(l,end-.093,bottom,r,end+.028,.249,deep);
  for(let x of [l+.069,l+1.344]){
    frame(x,x+1.232,end-.203,bottom+.041,bottom+2.354,.051,.135,silverLeaf);
    panel(x+.051,x+1.173,end-.161,bottom+.104,bottom+2.302,glazing);
    B(x+.069,end-.21,bottom+.056,x+1.171,end-.114,bottom+.227,black);
    const u=x<2?x+1.101:x+.112;
    rodZ(u,end-.27,bottom+.926,bottom+1.411,.021,alloy,7);
    for(let z of [bottom+.983,bottom+1.346])B(u-.018,end-.263,z-.021,u+.017,end-.116,z+.024,lead);
  }
  B(l,end-.277,bottom+2.335,r,end-.101,.205,black);
  text('BLACK MARKET',2.413,end-.294,bottom+2.533,1.883,.219,glow);
  shopLight(2.377,end-.549,.139,1.231,.308);
  emitter(v(2.336,end-.719,-.213),2.822,.52,0xffddb9);
  // Distinct printing blocks mounted along the stair. No images,
  // protected artwork or human figures are embedded.
  for(let [i,t]of [2.887,4.218,5.639,6.792].entries()){
    for(let k of [-1,1])place(v(k<0?l+.009:r-.009,t,basementZ(t)),Y.scale(k<0?1:-1),()=>{
      B(-.365,-.033,1.116,.374,.008,1.921,sign);
      panel(-.331,.339,-.048,1.155,1.882,prints[(i+3+k)%8]);
      text(i%2?'VINTAGE':'MARKET',0,-.063,1.721,.512,.077,chalk);
      for(let j=0;j<3;j++)B(-.224,-.057,1.27+j*.072,.196-j*.038,-.047,1.297+j*.072,chalk);
    });
  }
}
function wall(){
  B(.981,1.534,.157,l+.007,first,3.679,ink);
  B(r-.007,1.541,.17,4.064,first,3.676,brown);
  B(l,1.558,2.87,r,first+.036,3.533,black);
  B(l-.042,1.53,.201,r+.025,first+.016,top,step);
  frame(l,r,1.552,top,2.893,.087,.161,black);
  B(1.206,1.586,top,1.852,1.693,2.801,ink);
  B(3.401,1.604,top,3.676,1.723,2.807,black);
  sidePoster(1.544,1.577,1.567,.541);
  // Fixed pane and a narrow return behind the propped-open glass door.
  frame(3.38,r,1.562,top,2.816,.051,.105,grey);
  panel(3.39,r-.021,1.616,.263,2.783,glazing);
  place(v(3.389,1.558),v(.161,.987),()=>{
    frame(-1.126,.024,0,.251,2.798,.069,.092,black);
    panel(-1.038,-.05,.039,.326,2.764,glazing);
    B(-1.063,-.024,.276,.001,.114,.491,ink);
    B(-1.046,.018,2.345,.001,.116,2.572,slate);
    rodZ(-.976,-.076,1.196,1.661,.016,alloy,8);
    for(let z of [1.218,1.636])rod(v(-.973,-.076,z),v(-.973,.087,z),.012,tin,6);
    panel(-.99,-.503,-.017,1.734,2.023,caution);
    text('OPEN',-.743,-.033,1.874,.345,.085,black);
  });
  place(v(1.129,-.212),Y,()=>{
    B(0,-.014,.215,1.733,.093,3.319,ink);
    const t=[];
    for(let j=0;j<=94;j++){
      const a=.289*j,r=.011+.00744*j;
      t.push(v(.866+r*Math.cos(a),-.032,1.483+1.268*r*Math.sin(a)));
    }
    swept(t,.013,.079,chalk,Y);
    B(.049,-.044,1.491,1.724,-.032,2.207,ink);
    text('BLACK',.846,-.058,2.009,1.402,.323,chalk);
    text('MARKET',.862,-.059,1.665,1.587,.298,chalk);
    B(.051,-.121,2.961,1.571,-.038,3.039,lead);
  });
  // Queen 184 at 181–183 s. The grey cladding crosses the exposed
  // expansion joint. Small scuffs abstract the individual stickers.
  B(.596,-.319,.093,.914,.179,3.567,silverLeaf);
  B(.593,-.357,.10,.931,-.301,.419,sanded);
  B(.927,-.341,.071,1.057,-.169,3.451,lead);
  B(.633,-.371,.409,.692,-.323,3.455,grey);
  for(let j=0;j<9;j++){
    const c=.726+.11*Math.sin(j*4.162),h=.661+.093*j;
    B(c,-.329,h,c+.073+.016*(j%3),-.316,h+.054+.023*(j%2),prints[(j*5)%8]);
  }
  B(.911,-.251,.153,1.122,-.154,3.41,coarse);
  B(.936,-.314,3.173,1.034,1.152,3.237,lead);
  rodZ(.943,-.245,.584,3.198,.023,lead,6);
  B(.921,-.726,2.618,.963,-.246,2.672,black);
  B(.927,-.72,.579,.961,-.222,2.689,black);
  for(let i=0;i<2;i++){
    const k=i?-1:1;
    place(v(.944,-.211),Y.scale(k),()=>{
      B(k===1?-.493:-.013,-.034,.587,k===1?.011:.495,-.011,2.679,black);
      inscription('BLACK MARKET',v(-k*.241,-.043,1.643),Z.scale(-1),X,1.801,.204,chalk);
    });
  }
}
function sidePoster(x,y,z,w){
  B(x-w/2,y-.034,z-.333,x+w/2,y+.017,z+.328,black);
  for(let i=0;i<5;i++){
    B(x-w*.396,y-.05,z-.262+.049*i,x+.174-.017*i,y-.037,z-.245+.049*i,chalk);
  }
  text('OPEN',x,y-.057,z+.112,w*.788,.146,chalk);
}
function rail(){
  const [a,b,c,d]=marketRack;
  const x=(a+c)*.5;
  for(let y of [b,d]){
    for(let u of [a,c])rod(v(u-.026,y,.279),v(u+.036,y,.279),.059,ink,8);
    rod(v(a,y,.321),v(c,y,.321),.029,alloy,8);
    rodZ(x,y,.315,1.753,.023,alloy,8);
  }
  rod(v(x,b-.04,1.746),v(x,d+.049,1.746),.025,silverLeaf,8);
  for(let i=0;i<9;i++){
    const t=div(i,9,b+.051,d-.034),h=.481+.236*Math.sin(.854*i);
    rod(v(x,t,1.752),v(x,t,1.622),.009,lead,5);
    for(let u of [-1,1]){
      const a=x+u*.188,m=prints[[1,5,6,4,6,1,5,6,4][i]];
      rod(v(x,t,1.66),v(a,t,1.528),.009,tin,5);
      const k=x+.038*u;
      B(k,t-.021,h+.151,a,t+.024,1.467,m);
      B(k-.001,t-.029,h+.135,a+.001,t+.03,h+.185,prints[i%2?1:5]);
      B(a,t-.024,h+.151,a+.014*u,t+.027,1.469,prints[5]);
    }
    B(x-.192,t-.032,1.32,x+.197,t+.036,1.549,prints[(i+4)%8]);
    B(x-.119,t-.043,1.467,x-.059,t-.023,1.53,shelf);
  }
}
export function market168(){
  group('Black Market · basement stair, glass return and street rail');
  place(v(...manorOrigin),v(...manorAxis),()=>{stair();wall();rail()});
}
