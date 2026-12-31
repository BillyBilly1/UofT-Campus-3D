// Stephanie facade. Kome's older photos establish the clear door widths,
// fascia, timber lining and narrow returns. The later blue blade survives
// on the McCaul side in March 2026. Occupier lettering is unconfirmed.
import {M,X,Y,Z,v,B,div,rod,rodZ,place,group,quad,panel,frame,
        text,emitter,beam} from './craft.js';
import {formAxis,formOrigin,formWidth} from './form-plan.js';
import * as c from './form-materials.js';

const wash=new M(0xc8e2dc,.0219),veneer=new M(0xcb9f74,.0218),
  head=new M(0x272321,.388),linen=new M(0xd4d1bb,.0214),
  accent=new M(0xc2e0d8,.37918),black=new M(0x16161b,.361),
  letter=new M(0xf3f1df,.0219),glow=new M(0xe83c37,1.731),
  blue=new M(0x254bb6,1.463),counter=new M(0xd0dbcb,.0214),
  cooler=new M(0x304147,.3791),deck=new M(0x8c715c,.0218),
  dark=new M(0xb5a598,.37921),walnut=new M(0x976c4c,.0218);
const clearFront=new M(0x466677,-8.352),coolFront=new M(0x587376,-8.358);
const H=3.094,front=8.111;
function door(l,r,east){
  const mid=(l+r)/2,y=-.008;
  // slim stiles and a pair of full-length pull bars
  B(l-.031,-.046,.186,r+.033,.222,.239,c.steel);
  frame(l,r,y,.231,2.551,.066,.143,c.cap);
  for(let i=0;i<2;i++){
    const a=i?mid+.006:l+.069,b=i?r-.069:mid-.006;
    frame(a,b,.027,.244,2.476,.048,.095,c.pearl);
    B(a+.037,.021,.252,b-.044,.116,.364,c.metal);
    panel(a+.045,b-.044,.067,.348,2.431,i?clearFront:coolFront);
    const x=i?a+.088:b-.088;
    rodZ(x,-.085,.496,2.157,.018,c.bright,9);
    for(let z of [.629,1.419,2.057])rod(v(x,-.092,z),v(x,.05,z),.016,c.bead,7);
    for(let z of [.413,1.228,2.233]){
      const u=i?b:a;
      rodZ(u,.025,z,z+.106,.014,c.graphite,6);
    }
    B(a+.127,.116,2.343,a+.361,.203,2.439,c.gasket);
    if(i===0&&east){
      B(a+.103,.076,1.243,a+.414,.087,1.621,c.paper);
      for(let j=0;j<8;j++){
        B(a+.141,.069,1.291+j*.031,a+(j%3?.367:.318),.081,1.301+j*.031,c.dark);
      }
    }
  }
  panel(l+.023,r-.029,.039,2.541,3.04,c.tint);
  // Shadow channel, separate slender visor and a pair of eyebolts.
  for(let x of [l-.234,r+.234]){
    rod(v(x,-.391,2.636),v(x,.011,3.018),.012,c.steel,7);
    rod(v(x,.023,2.634),v(x,.044,3.294),.014,c.bead,7);
  }
  B(l-.622,-.474,2.546,r+.622,.093,2.629,c.bright);
  B(l-.586,-.396,2.532,r+.591,-.352,2.558,c.led);
  B(l-.573,-.413,2.619,r+.568,.012,2.652,c.edge);
  B(l-.583,-.493,2.551,r+.596,-.462,2.607,c.ceramic);
  if(east){
    const x=r+.114;
    B(x,-.001,1.287,x+.137,.012,1.411,c.bead);
    rod(v(x+.07,.003,1.351),v(x+.07,-.018,1.351),.045,c.base,11);
  }
}
function panes(schedule,doorAt=-1,east=false){
  const len=schedule.at(-1);
  B(.006,-.008,.197,len,.101,.294,c.charcoal);
  B(.03,.003,3.007,len,.143,H,c.graphite);
  for(let [i,x]of schedule.entries()){
    if(doorAt===i)door(x,schedule[i+1],east);
    B(x-.016,-.027,.197,x+.017,.127,3.063,black);
    B(x-.007,-.032,.249,x+.009,-.013,3.009,c.base);
    if(i===schedule.length-1||doorAt===i)continue;
    const t=schedule[i+1];
    panel(x+.009,t-.009,.023,.279,3.029,(i+1)%3?clearFront:coolFront);
  }
}
function retailFace(){
  place(v(0,front),X,()=>panes([0,.711,1.892,3.084,4.265,5.461,6.65,7.433,
    8.364,9.387,11.401,12.476,13.591,14.237,15.351,16.411,17.538,18.594,19.664,20.71,formWidth],9));
  place(v(formWidth,front),Y,()=>panes([0,.721,1.216,3.219,3.791,4.623],2,true));
  place(v(0,12.112),v(0,-1),()=>panes([0,1.023,2.298,3.379,4.001]));
  for(let x of [.205,7.098,13.906,20.939]){
    B(Math.max(.057,x-.311),8.202,.218,Math.min(formWidth-.085,x+.302),8.879,H,wash);
    B(Math.max(.056,x-.308),8.19,.231,Math.min(formWidth-.084,x+.296),8.219,.311,c.sill);
  }
  // Square wall lights on both faces of the corner.
  for(let x of [.354,20.761]){
    B(x-.077,7.83,3.358,x+.077,8.07,3.499,c.graphite);
    B(x-.065,7.844,3.349,x+.061,7.97,3.371,c.led);
  }
  B(21.195,11.958,3.296,21.392,12.102,3.439,c.charcoal);
  B(21.236,11.972,3.284,21.349,12.094,3.311,c.led);
  // The two projecting black medallions sit in the same glass bay.
  B(13.066,7.432,2.829,13.176,8.165,2.879,head);
  B(13.037,7.356,2.569,13.193,7.932,3.065,c.paper);
  for(let s of [-1,1]){
    const x=13.113+s*.086;
    rod(v(x-s*.035,7.648,2.813),v(x+s*.012,7.648,2.813),.209,black,22);
    place(v(x+s*.018,7.648),v(0,s),()=>text('7',0,-.004,2.814,.111,.169,c.paper,.094));
  }
  B(21.118,11.607,2.758,21.973,11.707,2.839,c.base);
  B(21.317,11.563,2.512,21.971,11.761,3.116,c.bright);
  B(21.342,11.554,2.53,21.953,11.773,3.092,blue);
  // Blue blade, legibility reserved until a post-relocation photograph.
  for(let i=0;i<6;i++){
    const x=21.417+.072*i,z=2.788+.019*Math.cos(i*1.112);
    B(x,11.546,z,x+.054,11.782,z+.079,letter);
  }
}
function iceCounter(){
  B(14.332,10.219,.216,19.923,11.018,1.071,veneer);
  B(14.266,10.157,1.038,20.006,11.086,1.112,c.cream);
  B(16.348,10.144,.251,19.064,11.029,1.056,counter);
  for(let i=0;i<5;i++){
    const x=16.395+i*.528;
    B(x,10.14,.343,x+.009,10.155,1.043,c.sill);
  }
  for(let i=0;i<24;i++){
    const x=14.406+.079*i;
    B(x,10.207,.267,x+.032,10.236,1.042,walnut);
  }
  B(17.274,10.457,1.092,17.645,10.656,1.149,c.base);
  B(17.422,10.485,1.134,17.489,10.606,1.367,c.edge);
  B(17.239,10.418,1.247,17.669,10.526,1.487,c.graphite);
  B(17.263,10.411,1.277,17.647,10.442,1.463,cooler);
  for(let i=0;i<5;i++)rodZ(16.212+.153*i,10.646,1.088,1.269,.051,linen,8,.069);
  B(14.131,11.725,.227,19.839,12.249,.99,c.paper);
  B(14.084,11.692,.962,19.892,12.316,1.049,deck);
  for(let i=0;i<4;i++){
    const x=14.476+i*1.331;
    B(x,12.149,1.657,x+1.179,12.258,2.423,i===3?walnut:c.soffit);
    for(let j=0;j<6;j++)
      B(x+.103,12.135,1.716+.087*j,x+1.066-(j%3)*.148,12.162,1.739+.087*j,i===3?c.maple:veneer);
  }
  for(let x of [15.001,17.509,19.253]){
    rodZ(x,10.532,2.353,H,.009,head,5);
    rodZ(x,10.532,2.163,2.398,.201,head,11,.048);
    rodZ(x,10.532,2.156,2.185,.134,c.lamp,9);
  }
}
function vendingWall(){
  for(let x of [8.443,9.836,12.479])
    B(x,11.435,.237,x+.864,11.896,2.993,c.paper);
  B(10.847,11.257,.239,12.383,12.025,2.558,black);
  B(10.882,11.203,.296,12.348,11.331,2.531,c.gasket);
  frame(10.964,12.062,11.146,.89,2.457,.057,.109,c.metal);
  B(10.993,11.201,.958,12.009,11.278,2.418,cooler);
  for(let i=0;i<4;i++){
    const z=1.011+i*.344;
    B(10.989,11.143,z,12.021,11.234,z+.036,c.edge);
    B(11.031,11.131,z+.004,11.996,11.158,z+.019,c.led);
    for(let j=0;j<6;j++){
      const x=11.088+j*.167;
      rodZ(x,11.18,z+.029,z+.204,.052,[c.paper,c.amber,c.red][(i+j)%3],7);
    }
  }
  panel(11.015,12.007,11.115,.937,2.416,c.clear);
  B(11.068,11.187,.427,11.953,11.222,.724,black);
  B(12.131,11.171,1.446,12.291,11.214,1.864,c.base);
  B(12.151,11.159,1.683,12.259,11.179,1.793,c.mint);
  rod(v(12.192,11.172,1.573),v(12.192,11.154,1.573),.032,c.led,12);
  rod(v(10.261,11.452,1.837),v(10.261,11.409,1.837),.391,black,24);
  rod(v(10.26,11.414,1.837),v(10.26,11.397,1.837),.113,glow,17);
  emitter(v(11.267,10.847,2.146),1.728,.589,0xffbe9e);
}
function bar(){
  B(.292,11.697,.211,7.961,11.993,3.088,veneer);
  B(.358,9.685,.228,7.273,10.409,1.193,veneer);
  B(.316,9.638,1.139,7.343,10.442,1.232,linen);
  for(let i=0;i<33;i++){
    const x=.483+.205*i;
    B(x,9.672,.309,x+.022,9.715,1.132,deck);
  }
  for(let z of [1.468,2.077]){
    B(.723,11.397,z,7.741,11.765,z+.063,walnut);
    for(let i=0;i<18;i++){
      const height=.182+.069*Math.sin(i*3.73),x=.937+i*.377;
      const m=[c.leaf,c.amber,linen,c.base,c.cap][i%5];
      rodZ(x,11.573,z+.057,z+.074+height,.061,m,6);
      rodZ(x,11.573,z+.051+height,z+.149+height,.029,m,6);
    }
    B(.858,11.424,z-.035,7.572,11.499,z+.012,c.lamp);
  }
  for(let j=0;j<5;j++){
    const x=1.017+1.35*j;
    rodZ(x,9.912,2.291,H,.009,head,5);
    rodZ(x,9.912,2.076,2.323,.172,black,10,.055);
    rodZ(x,9.912,2.07,2.107,.139,c.lamp,9);
  }
}
export function stephanie10(){
  group('FORM · 10 Stephanie / glass doors and vending cabinet');
  place(v(...formOrigin),v(...formAxis),()=>{
    B(.031,8.174,.173,21.116,12.107,.229,c.paver);
    B(1.474,11.967,.193,21.078,12.722,.238,c.walk);
    B(.017,8.158,3.028,21.106,12.114,3.118,linen);
    B(1.475,11.968,3.015,21.095,12.668,3.103,c.paper);
    B(.006,11.962,.212,1.588,12.112,3.068,c.base);
    B(1.474,12.239,.201,18.76,12.697,3.12,dark);
    B(18.241,12.237,.192,21.132,12.718,3.107,c.cut);
    B(7.599,8.257,.222,7.803,12.401,3.057,c.paper);
    for(let x of [1.552,8.947,15.004]){
      B(x,8.882,2.999,x+5.19,8.974,3.089,c.graphite);
      for(let k=0;k<7;k++){
        rodZ(x+.269+.749*k,8.923,2.919,3.023,.041,black,7);
        rodZ(x+.268+.749*k,8.923,2.906,2.941,.035,c.led,7);
      }
    }
    emitter(v(4.189,10.178,2.478),3.479,.896,0xffc894);
    emitter(v(17.374,9.464,2.55),3.048,.738,0xffe7cd);
    retailFace();
    bar(); vendingWall(); iceCounter();
  });
}

