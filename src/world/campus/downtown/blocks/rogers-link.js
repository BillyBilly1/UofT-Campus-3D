// TMU entrance. Survey F11735 / F12119 is a long skew wall, not the
// plane of the upper sign. F4420 has an extra 659 mm of return on the
// eastern end. The missing circulation structure behind the IGUs is
// estimated from the TMU facilities photos and landings at floors 7–9.
import {M,rod,quad,pole,plate,emitter,ink,white,steel,iron,black,zinc} from '../geometry.js';
import {raised} from '../architecture/sign.js';
import {lettering,wire,light,satin,led,vision,clear,ceramic,safety,louvre} from './parts.js';
import {schoolXY,columns,innerColumns,atriumFoot,roofLine} from './rogers-plan.js';
import {pt,line,slab,box,paving,footprint,slate,brushed,fin,grey,ceiling,parapet,soffit,
  curtainBlack,limestone,concrete,acid,opal,g7,g8,g9,roof} from './rogers-site.js';

const forest=new M(0x1e3a36,.439),midnight=new M(0x192826,.414),beam=new M(0x28343a,.318),
  yellow=new M(0xffcb15,.195),ochre=new M(0xe4ac1e,.223),warm=new M(0xf9f0d9,1.19),
  charcoal=new M(0x233039,.468),cobalt=new M(0x124189,.302),navy=new M(0x112537,.283),
  pitch=new M(0x171e26,.5),teal=new M(0x53838c,-7.513),cool=new M(0x405862,-7.573),
  opaque=new M(0x334447,.319),tread=new M(0x505657,.382),cloud=new M(0xdad1bf,.0212),
  bright=new M(0xf4f7ee,1.05),drum=new M(0xada698,.0214),rubber=new M(0x191716,.256),
  dull=new M(0x807b73,.462);
const high=22.502;
const goldPanel=new M(0xdbc52e,.26),cyanLetter=new M(0x218496,.234);
function eastGrille(){
  // The triangular vent steps down under the glazed flight on the lane.
  const f=line([100.607,21.284],[100.607,12.063]);
  const run=f.width,highAt=x=>6.207-5.782*x/run;
  const p=(x,z,d)=>f.p(x,d,z);
  quad(p(0,.134,-.039),p(run,.134,-.039),p(run,highAt(run),-.039),p(0,highAt(0),-.039),midnight);
  for(let i=0;i<46;i++){
    const z=.27+i*.128,r=(6.157-z)/5.782*run;
    if(r<=.096)continue;
    const fin=(a,b)=>quad(p(a,z,-.154),p(b,z,-.154),p(b,z+.061,-.041),p(a,z+.061,-.041),dull);
    if(z<2.484){fin(.012,2.316);fin(3.73,Math.min(r,run));}
    else fin(.012,Math.min(run,r));
  }
  for(const d of [-.142,-.197])rod(p(0,6.186,d),p(run,.41,d),.071,forest,8);
  f.box(2.322,-.177,.171,3.722,.024,2.533,forest);
  f.rail(2.443,3.597,-.189,-.153,.203,2.412,dull);
  for(const z of [1.211,1.337])f.rail(3.352,3.472,-.219,-.17,z,z+.066,brushed);
  f.box(2.485,-.205,2.04,3.547,-.164,2.349,beam);
  for(const z of [6.232,10.164,14.11]){
    for(let i=0;i<12;i++){
      const x=i*run/12;
      f.rail(x+.013,x+run/12-.009,.314,.437,z,z+.782,opal);
    }
    f.rail(.011,run-.023,.268,.633,z-.047,z+.042,brushed);
  }
}
function shaft(f,pitch,count,base,h,turn){
  const w=f.width,cols=Array.from({length:count+1},(_,i)=>w*i/count);
  for(let j=0;j<=count;j++){
    const x=cols[j];
    f.rail(x-.032,x+.032,-.113,.132,base,h,forest);
    f.rail(x-.016,x+.016,-.135,-.079,base,h,midnight);
    if(j%3===0){
      f.box(x-.061,.136,base,x+.061,.301,h,beam);
      for(let u=base+.328;u<h;u+=2.841){
        f.box(x-.107,.091,u,x+.107,.312,u+.102,brushed);
      }
    }
    if(j===count)continue;
    const points=pitch.filter(z=>z>base&&z<h);
    let z=base;
    for(const t of [...points,h]){
      const r=cols[j+1];
      f.wall(x+.007,r-.007,.003,z+.017,t-.014,
        t-z<.704?teal:(j===0||j===count-1)&&turn?cool:vision);
      f.rail(x-.019,r+.019,-.107,.133,z-.034,z+.033,forest);
      if(t-z<.704){
        f.wall(x+.02,r-.018,.049,z+.016,t-.023,opaque);
        for(let i=0;i<4;i++)f.rail(x+.047,r-.047,-.014,.041,z+.055+i*.096,z+.077+i*.096,steel);
      }
      z=t;
    }
    if(j%2===1)f.box(x-.117,.128,h-.409,x+.103,.816,h-.027,slate);
  }
  f.rail(-.04,w+.04,-.144,.225,h-.144,h+.027,midnight);
}
function cylinders(){
  for(const [u,d,r] of columns){
    const p=schoolXY(u,d);
    pole(...p,.154,high,r,drum,32);
    pole(...p,.17,.492,r+.026,steel,32);
    for(const h of [3.417,7.506,10.714,13.832,16.732,20.177]){
      pole(...p,h,h+.134,r+.015,slate,32);
      pole(...p,h+.133,h+.194,r+.027,satin,32);
    }
    for(const h of [1.164,1.277])pole(...p,h,h+.023,r+.006,brushed,32);
  }
  for(const [u,d,r] of innerColumns){
    const q=schoolXY(u,d);
    pole(...q,.215,roof,r,drum,24);
    for(const h of [g7,g8,g9])pole(...q,h-.26,h+.051,.419,parapet,24);
  }
}
function eastWalkway(){
  // Transparent bridge to the link floors. The long inner bank is visible
  // behind the diagonal wall, even from the Dundas pavement.
  for(let k=0;k<4;k++){
    const z=[3.612,7.721,12.194,g7][k],t=[7.721,12.194,g7,g8][k];
    const a=k%2?18.06:6.07,b=k%2?6.07:18.06;
    const left=k%2?94.562:96.048;
    const f=line([left,a],[left,b]),w=f.width;
    const pos=(x,d,h)=>f.p(w*x,d,z+(t-z)*x+h);
    quad(pos(0,-.716,-.398),pos(0,.719,-.398),pos(1,.719,-.398),pos(1,-.716,-.398),fin);
    const n=Math.round((t-z)/.164);
    for(let j=0;j<n;j++){
      const x=w*j/n,u=w*(j+1)/n,h=z+(t-z)*j/n;
      f.box(x,-.625,h-.181,u,.625,h,tread);
      f.cap(x,x+.026,-.603,.604,h+.004,brushed);
      for(const e of [-.632,.59])f.cap(x,u,e,e+.042,h+.006,yellow);
    }
    for(const d of [-.684,.684]){
      for(let j=0;j<7;j++){
        const x=j/7,u=(j+.992)/7;
        quad(pos(x,d,.035),pos(u,d,.035),pos(u,d,.943),pos(x,d,.943),safety);
      }
      quad(pos(0,d,-.394),pos(1,d,-.394),pos(1,d,.103),pos(0,d,.103),brushed);
      rod(pos(0,d,.955),pos(1,d,.955),.054,rubber,9);
    }
    for(const [x,h,sign] of [[a,z,k%2?1:-1],[b,t,k%2?-1:1]]){
      const d=Math.min(x,x+sign*1.746),l=Math.max(x,x+sign*1.746);
      box(left-.897,d,h-.146,left+.891,l,h,grey);
      box(left-.863,l-.175,h-.164,left+.864,l-.048,h-.123,warm);
    }
  }
  for(const [z,t] of [[3.674,7.721],[7.721,12.194],[12.194,g7],[g7,g8],[g8,g9]]){
    box(89.705,3.362,z-.192,91.243,20.847,z,concrete);
    for(let j=0;j<7;j++)box(89.762,3.514+2.438*j,t-.286,90.751,3.643+2.438*j,t-.247,led);
    if(z>16){
      box(91.309,3.286,z-.297,99.801,5.142,z,concrete);
      box(91.281,18.211,z-.309,100.362,20.984,z,concrete);
      const edge=line([99.63,5.15],[92.44,5.15]);
      for(let q=0;q<6;q++){
        const x=q*edge.width/6;
        edge.wall(x+.005,x+edge.width/6-.005,0,z+.096,z+1.016,safety);
        edge.box(x-.017,-.034,z-.065,x+.019,.038,z+1.076,steel);
      }
      edge.box(0,-.039,z+1.022,edge.width,.039,z+1.076,brushed);
    }
  }
  const edge=line([89.49,20.825],[89.49,3.106]);
  edge.wall(0,edge.width,0,3.542,roof-.149,drum);
  for(let j=0;j<3;j++){
    const z=[g7,g8,g9][j];
    for(const x of [1.11,4.17,7.221,10.592,13.474]){
      edge.rail(x,x+2.571,-.061,.018,z+.229,z+3.524,fin);
      edge.rail(x+.073,x+2.507,-.089,-.03,z+.302,z+3.463,cool);
      edge.rail(x+1.251,x+1.309,-.107,-.01,z+.267,z+3.478,steel);
    }
  }
  box(86.551,20.922,2.711,100.583,21.191,roof-.168,ceiling);
  for(const u of [93.679,96.192,98.831])for(const z of [13.662,17.461])
    rod(pt(u,4.81,z),pt(u,16.183,z),.083,fin,8);
  for(const d of [4.81,16.18])for(const z of [13.663,17.455])
    box(90.035,d-.096,z-.101,100.394,d+.096,z+.107,brushed);
}
function projectingLight(){
  // Four returns on a taper. The southern one is flush to the skew glass.
  const ring=[[91.081,-.469],[95.551,-.469],[95.551,1.522],[91.081,.863]];
  for(const z of [7.721,13.267])slab(ring,z,z+.144,fin,brushed);
  for(const i of [0,1,3]){
    const f=line(ring[(i+1)%4],ring[i]);
    shaft(f,[8.193,9.858,11.616,12.907],i===0?3:1,7.827,13.321,false);
  }
  const f=line([95.551,-.469],[91.081,-.469]);
  f.rail(-.06,f.width+.04,-.176,.245,12.809,13.668,parapet);
  for(let j=0;j<3;j++){
    const a=f.width*j/3,b=f.width*(j+1)/3;
    f.rail(a+.072,b-.07,.29,.332,8.002,12.711,cool);
    f.box(a+.135,.517,11.826,b-.093,.686,11.901,led);
    f.box(a+.611,.472,7.84,a+.719,.634,12.266,brushed);
  }
  f.rail(-.082,f.width+.025,-.135,.108,7.31,7.782,midnight);
  for(let z=5.027;z<7.166;z+=.142)f.rail(0,f.width,-.029,.094,z,z+.076,beam);
  f.rail(-.079,f.width+.046,-.136,.138,4.618,4.979,forest);
}
function canopy(){
 const f=line(atriumFoot[2],atriumFoot[1]),w=f.width;
 f.rail(-.117,w+.172,-1.865,.148,3.433,3.812,midnight);
 f.rail(-.139,w+.186,-1.927,-1.792,3.503,3.801,charcoal);
 for(let j=0;j<11;j++){
   const a=j*w/11;
   f.box(a+.053,-1.78,3.412,a+w/11-.021,.135,3.449,steel);
   f.box(a+.217,-1.421,3.401,a+.462,-1.112,3.425,led);
 }
 for(const x of [.113,2.351,4.658,7.142,w-.086]){
   rod(f.p(x,-1.664,3.84),f.p(x,.048,5.284),.024,satin,8);
   f.box(x-.092,-.193,5.196,x+.091,.16,5.381,steel);
 }
 const beam=line([100.59,2.366],[90.381,.861]);
 // TMU exterior, autumn 2023. The yellow band turns the corner
 // above the canopy. The white message is on the lower transom.
 beam.rail(.022,7.338,.027,.099,7.764,9.987,yellow);
 const side=line([100.611,21.318],[100.591,2.366]);
 side.rail(side.width-4.383,side.width-.019,.029,.092,7.763,9.987,yellow);
 for(const [plane,offset] of [[beam,0],[side,side.width-4.383]]){
   for(let j=0;j<(offset===0?5:3);j++){
     const u=offset+1.462*j;
     // Use plain yellow inserts in place of changing photographic artwork.
     plane.rail(u+.097,u+1.374,.009,.023,7.917,9.93,j%2?yellow:goldPanel);
   }
 }
 f.rail(.661,8.06,-.17,-.118,2.494,3.398,midnight);
 raised(f,'DRIVING INNOVATION',3.591,-.194,2.989,5.365,.342,cyanLetter,'bold',.019);
 raised(f,'AND SOCIAL CHANGE',4.612,-.194,2.556,6.147,.38,bright,'bold',.021);
 f.rail(5.785,6.396,-.211,-.113,2.287,2.532,midnight);
 raised(f,'55',6.074,-.243,2.339,.224,.136,white,'black',.032);
 emitter(f.p(2.893,-.796,3.181),4.347,21,0xfff0cd);
}
export function schoolLink(){
  const arris=[100.591,2.366];
  const section=[4.413,6.047,7.721,8.26,10.023,11.648,13.411,13.944,15.502,17.046,17.634,19.442,21.617,22.148];
  shaft(line(arris,[90.381,.861]),section,7,3.657,high,false);
  shaft(line([90.381,.861],[90.394,0]),section,1,3.657,high,true);
  shaft(line([100.611,21.318],arris),section,13,3.657,high,true);
  const f=line([100.604,21.318],[100.604,11.803]);
  shaft(f,[2.476],6,.2,3.657,false);
  const glass=[[90.394,0],[101.141,0],[101.141,21.318],[100.611,21.318],arris,[90.381,.861]];
  slab(glass,high-.094,high+.134,brushed,soffit);
  for(let i=0;i<3;i++){
    const a=23.81+i*2.976;
    box(90.468,.281,a-.123,100.501,3.41,a,ceiling);
  }
  cylinders();
  canopy();
  eastWalkway();
  projectingLight();
  eastGrille();
}

