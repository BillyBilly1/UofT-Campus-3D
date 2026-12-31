// Ontario 2023 returns MP2953, 2024 and 2025 air photos. Roof levels
// refer to the membrane. The outer strut on the road side is in front
// of a recessed band of 4F glazing and is not the office wall.
import {M,B,X,Y,Z,v,pi,tau,div,quad,tri,rod,rodZ,place,span,beam,rim,slab,frame,panel,
  edges,airUnit,flasher,zinc,ash,snow,alloy,iron,lead,cream,ivory,onyx} from './craft.js';
import {curtain,hall,view,slate,reflect,black} from './queen-260-walls.js';
import {silver,lightAlloy} from './queen-260-signs.js';
import {shopLight,whiteMetal,glassLight,paleLight,linen,smoked,tin} from './queen-joinery.js';

const membrane=new M(0x928983,.0213),surface=new M(0x958d86,.0213),
  border=new M(0x847d77,.0213),housed=new M(0x5e5d65,.0214),
  charcoal=new M(0x4e4d56,.397),rust=new M(0x784c32,.473),
  metal=new M(0x7c7d83,.445),tinSheet=new M(0xb2afb1,.438),
  grey=new M(0x929190,.0214),aggregate=new M(0xb3aea5,.0213),
  coping=new M(0xbdb6af,.0212),dust=new M(0xbdbbb4,.0213),
  pale=new M(0xbfc0bb,.419),felt=new M(0x4d4c4f,.0213),
  office=new M(0x78726b,.37917),chair=new M(0x57534b,.238);
const lower=12.316,roof=15.806,plant=18.565;
const eaves=[[3.012,9.505],[9.48,3.061],[35.684,3.078],
  [35.428,21.395],[12.718,21.368],[12.694,31.159],[2.998,31.127]];
const w4=[[3.903,9.886],[9.844,3.966],[35.672,3.982],
  [35.409,21.23],[12.622,21.207],[12.607,31.027],[3.879,31.008]];
const casing=[[11.977,14.699],[20.142,14.695],[20.117,21.251],[17.832,21.254],
  [17.81,22.981],[11.97,22.968]];
function clerestory(w,edge){
  const corner=edge===0,west=edge===6;
  const a=corner?1.362:west?1.093:.532,b=w-(corner?1.316:west?.596:1.658);
  const z=corner?12.971:12.858,h=corner?14.914:14.922;
  B(0,0,12.262,w,.463,z,housed);
  B(0,0,h,w,.467,15.613,charcoal);
  B(-.041,-.008,z,a,.463,h,housed);
  B(b,-.005,z,w+.035,.461,h,housed);
  if(corner){
    const c=a+.472,d=b-.478;
    curtain(c,d,.089,z,h,2,[],view);
    for(const [l,r]of [[a,c],[d,b]])curtain(l,r,.061,z,h,1,[],reflect,lightAlloy);
    B(c,.336,z,d,.42,h,new M(0x958d80,.248));
  }else{
    const banks=west?5:6;
    for(let j=0;j<banks;j++){
      const x=div(j,banks,a,b),u=div(j+1,banks,a,b);
      B(x-.055,.016,z,x+.089,.198,h,metal);
      curtain(x+.063,u-.025,.061,z,h,2,[],(j+edge)%3?view:reflect,metal);
      const l=x+.411,r=u-.493;
      B(l,.955,12.946,r,1.643,13.028,ivory);
      for(let y of [l+.056,r-.053])B(y-.036,1.028,lower,y+.036,1.617,12.968,iron);
      B(l+.683,1.248,13.038,l+.736,1.334,13.194,slate);
      B(l+.409,1.241,13.183,l+.982,1.318,13.591,black);
      B(l+.427,1.827,12.7,l+.948,2.272,12.784,chair);
      B(l+.422,2.193,12.709,l+.952,2.276,13.297,chair);
      rodZ(l+.695,2.024,lower,12.732,.022,iron,6);
      if(j%2===0)B(x+.114,.362,14.471-.212*(j%3),u-.103,.409,14.959,linen);
      shopLight((x+u)*.5,1.88,15.584,1.827,.098);
    }
  }
  B(a-.09,-.084,z-.088,b+.072,.298,z+.021,alloy);
  B(a-.148,-.077,h-.011,b+.125,.177,h+.078,metal);
  for(let j=0,n=Math.max(4,Math.round(w/1.189));j<=n;j++){
    const x=div(j,n,.062,w-.061);
    B(x-.015,-.013,h+.084,x+.015,.047,15.542,slate);
    if(!corner)B(x-.015,-.013,12.351,x+.016,.047,z-.092,slate);
  }
}
function fourthFloor(){
  edges(w4,(a,b,i)=>span(a,b,w=>{
    if(i===6||i<2)clerestory(w,i);
    else if(i===3||i===5){
      B(-.018,0,12.266,w+.024,.344,12.913,housed);
      B(-.018,0,14.87,w+.024,.344,15.691,charcoal);
      const n=i===3?6:2;
      for(let j=0;j<n;j++){
        const x=div(j,n,0,w),r=div(j+1,n,0,w);
        B(x-.038,.011,12.629,x+.236,.451,15.083,housed);
        if(i===3&&j>=4)B(x+.221,.028,12.844,r,.388,14.93,housed);
        else{
          curtain(x+.212,r-.091,.087,12.911,14.878,2,[],reflect,zinc);
          B(x+.257,.718,13.026,r-.166,.79,14.92,j%3?office:shade);
        }
        B(r-.105,.002,12.836,r+.03,.29,14.974,housed);
      }
    }else{
      B(-.037,-.016,12.301,w+.041,.463,15.693,housed);
      for(let j=0,n=Math.ceil(w/1.242);j<n;j++){
        const x=div(j,n,.022,w-.015),u=div(j+1,n,.022,w-.015);
        B(x+.009,-.017,12.337,u-.007,.046,15.576,j%5?charcoal:slate);
      }
    }
  }));
  B(8.347,8.272,12.311,32.876,18.305,15.67,office);
  B(7.11,10.997,12.328,12.411,30.061,15.622,hall);
  B(13.127,6.908,12.343,34.923,10.147,15.633,office);
  B(15.234,18.118,12.289,34.532,21.023,15.65,hall);
  // Carry the ceiling over the glazed wall and expose its sloping
  // diagonal edge on both sides. Corner uprights meet the overhang.
  slab(eaves,15.542,roof,metal,membrane,charcoal);
  rim(eaves,roof-.114,roof+.062,.105,alloy);
  for(let i of [0,1,6])span(eaves[i],eaves[(i+1)%7],w=>{
    B(-.033,-.032,15.529,w+.044,.132,15.713,slate);
    B(-.041,-.037,15.697,w+.051,.134,15.818,silver);
    for(let j=0,n=Math.ceil(w/1.819);j<=n;j++){
      const x=div(j,n,.127,w-.133);
      B(x-.018,-.042,15.554,x+.02,.954,15.776,metal);
    }
  });
}
const shade=new M(0x807978,.0218);
function parapetDeck(){
  for(let i of [0,1,6]){
    const p=w4[i],q=w4[(i+1)%7];
    span(p,q,w=>{
      const n=Math.ceil(w/.806),b=3.22;
      const m=4;
      for(let j=0;j<n;j++)for(let k=0;k<m;k++){
        const a=div(j,n,.043,w-.051),u=div(j+1,n,.043,w-.051),t=b*k/4;
        B(a+.007,-b+t+.007,lower-.043,u-.006,-b+t+.749,lower+.014,(j*3+k*13)%7?coping:dust);
      }
    });
  }
  B(13.395,.73,lower,15.358,1.613,lower+.379,silver);
  for(let i=0;i<5;i++)B(13.452,.751+i*.194,lower+.363,15.27,.849+i*.194,lower+.467,slate);
  B(1.643,28.696,lower,3.359,30.987,14.087,pale);
  B(1.612,28.663,14.057,3.396,31.024,14.239,tinSheet);
  for(let i=0;i<9;i++)B(1.614,29.032,12.622+i*.132,1.691,30.732,12.69+i*.132,metal);
}
function steppedDeck(){
  // Low mechanical terrace north of 4F. The three square enclosures
  // face the long parapet, not the office terrace below.
  B(12.581,21.308,lower,12.886,26.536,13.354,charcoal);
  B(12.643,26.334,lower,35.578,26.581,13.411,charcoal);
  B(35.21,21.165,lower,35.453,26.527,13.427,charcoal);
  for(const [a,b]of [[[12.741,21.243],[12.741,26.471]],[[12.741,26.471],[35.361,26.494]],[[35.361,26.494],[35.362,21.128]]]){
    beam(v(...a,13.421),v(...b,13.421),.075,.337,tinSheet,Z);
  }
  B(12.881,21.322,lower-.026,35.248,26.337,lower+.011,dust);
  for(let i=0;i<23;i++){
    const x=12.893+i*.974;
    B(x,21.398,lower+.004,x+.026,26.305,lower+.018,grey);
  }
  for(let [l,r,t]of [[18.084,19.928,13.184],[22.061,24.016,13.209],[26.089,27.909,13.192]]){
    for(let x of [l+.171,r-.183])B(x-.071,23.564,lower+.008,x+.074,24.876,lower+.216,iron);
    B(l,23.801,lower+.148,r,24.823,t,pale);
    B(l-.048,23.751,t-.069,r+.041,24.856,t+.093,metal);
    for(let i=0;i<8;i++)B(l+.061,23.778,lower+.234+i*.064,r-.492,23.814,lower+.258+i*.064,slate);
    rod(v(r-.108,23.73,lower+.512),v(r+.224,23.712,lower+.512),.051,zinc,8);
    rodZ(r+.211,23.713,lower+.006,lower+.549,.059,zinc,8);
  }
  for(const [x,y]of [[29.978,24.718],[30.48,24.065],[30.27,23.49],[31.455,24.969],[33.611,24.747]]){
    flasher(x,y,lower+.016,12.943,.067,pale);
  }
}
function penthouse(){
  slab(casing,roof-.041,plant,housed,surface);
  rim(casing,plant-.112,plant+.117,.113,alloy);
  for(const [i,a]of casing.entries())span(a,casing[(i+1)%casing.length],w=>{
    const n=Math.ceil(w/1.044);
    for(let j=0;j<n;j++){
      const u=div(j,n,.021,w-.034),r=div(j+1,n,.021,w-.034);
      B(u+.008,-.019,roof+.083,r-.008,.041,plant-.061,j%4?charcoal:metal);
      if(i===0||i===5)for(let t=0;t<7;t++)
        B(u+.017,-.083,17.357+.114*t,r-.018,-.009,17.426+.114*t,slate);
    }
    if(i===0){
      frame(5.371,6.469,-.091,roof+.003,18.04,.081,.129,metal);
      B(5.414,-.077,roof+.058,6.403,.013,17.981,slate);
      B(6.147,-.113,16.816,6.367,-.044,16.877,alloy);
    }
  });
  for(let [x,y,z,r]of [[13.199,16.443,20.167,.245],[14.913,16.457,20.229,.23],
       [19.512,20.958,19.322,.438],[19.485,17.072,19.057,.196]]){
    rodZ(x,y,plant-.022,z-.099,r,metal,13);
    rodZ(x,y,plant-.011,plant+.208,r*1.348,dust,13,r*1.114);
    rodZ(x,y,z-.118,z+.026,r+.036,pale,14);
    rodZ(x,y,z+.019,z+.034,r-.009,slate,14);
  }
  B(13.508,15.971,plant+.013,14.427,16.899,plant+.154,metal);
  for(let j=0;j<4;j++)B(13.562,16.036+j*.216,plant+.129,14.401,16.134+j*.216,plant+.183,felt);
  // The east extension is a stepped, bright-roofed mechanical room.
  B(20.292,13.633,roof,23.542,15.637,18.016,housed);
  B(20.233,13.592,17.964,23.582,15.684,18.113,pale);
  B(20.586,15.486,roof,23.315,18.501,19.696,tinSheet);
  B(20.526,15.417,19.678,23.353,18.568,19.879,pale);
  for(let i=1;i<5;i++)B(20.553,15.536+i*.573,19.858,23.337,15.579+i*.573,19.906,tinSheet);
  for(let j=0;j<7;j++)B(23.305,16.353,18.234+.167*j,23.376,18.317,18.319+.167*j,metal);
  for(let x of [20.489,21.877,23.36])B(x-.048,13.585,roof,x+.047,13.689,18.017,metal);
  for(let i=0;i<3;i++)B(20.011,15.689+i*1.042,16.321,20.691,16.506+i*1.042,18.251,slate);
  B(20.686,18.477,roof+.018,21.871,19.118,18.066,grey);
}
function packageUnit(x,y,w,d,t,fanAt=1){
  for(let u of [x+.183,x+w-.171])B(u-.057,y-.077,roof-.014,u+.046,y+d+.082,roof+.186,slate);
  B(x,y,roof+.129,x+w,y+d,t-.062,tinSheet);
  B(x-.039,y-.044,t-.104,x+w+.042,y+d+.04,t,aggregate);
  const r=.303,u=x+(w>d?(fanAt===1?w-.472:.472):w/2),v0=y+(w>d?d/2:(fanAt===1?d-.451:.45));
  rodZ(u,v0,t-.047,t+.067,r+.037,zinc,14);
  rodZ(u,v0,t+.059,t+.079,r,black,16);
  for(let k=0;k<5;k++){
    const a=k*tau/5;
    const pt=(s,l)=>v(u+l*Math.cos(a+s),v0+l*Math.sin(a+s),t+.087);
    quad(pt(.035,.061),pt(.12,.27),pt(.663,.277),pt(.558,.089),metal);
  }
  for(let j=0;j<4;j++){
    const l=(j-1.5)*.119,q=Math.sqrt(r*r-l*l);
    B(u-q,v0+l-.007,t+.081,u+q,v0+l+.008,t+.099,pale);
  }
  for(let j=0;j<6;j++)B(x+.121,y-.027,roof+.254+j*.091,x+w-.122,y+.03,roof+.291+j*.091,charcoal);
  B(x+w-.024,y+d*.577,roof+.184,x+w+.083,y+d*.859,t-.144,metal);
}
function mechanical(){
  packageUnit(6.331,12.348,2.389,1.321,16.821,-1);
  packageUnit(9.057,24.618,1.409,2.367,16.822,-1);
  packageUnit(19.482,10.231,1.544,2.68,16.815,1);
  for(let [a,b,t]of [[28.083,28.977,16.431],[30.217,31.319,16.694],[32.373,33.873,17.029]]){
    B(a-.027,15.627,roof+.029,b+.028,16.79,t,aggregate);
    B(a-.049,15.609,t-.027,b+.078,16.827,t+.04,lightAlloy);
    B(a+.137,16.667,roof+.038,b-.11,17.284,t-.233,tinSheet);
    for(let j=0;j<5;j++)B(a+.086,15.594,roof+.126+j*.063,b-.076,15.671,roof+.154+j*.063,charcoal);
    rodZ(b+.146,16.741,roof,t-.177,.034,rust,6);
    rod(v(b+.146,16.741,t-.179),v(b-.009,16.741,t-.179),.034,rust,6);
  }
  for(let i=0;i<2;i++){
    const x=28.067+i*1.427;
    flasher(x,12.848,roof,17.191,.128,alloy);
    B(x-.263,12.064,roof+.008,x+.224,13.67,roof+.112,grey);
  }
  B(28.046,12.662,16.422,29.612,12.973,16.614,tinSheet);
  B(31.846,5.262,roof,35.567,8.687,16.261,metal);
  B(31.972,5.397,16.251,35.434,8.541,16.296,border);
  rim([[31.913,5.257],[35.589,5.277],[35.541,8.663],[31.923,8.652]],16.239,16.403,.181,lightAlloy);
  flasher(31.244,8.152,roof,16.526,.168,pale);
  // The two pale runs are visible in the 2025 ortho only. Model the
  // lapped caps and sleepers but do not infer a particular system.
  for(let j=0;j<2;j++){
    const a=15.797-.013*j,y=5.494+2.026*j;
    for(let u of [y+.181,y+1.039])B(a-.289,u,roof+.006,a+6.554,u+.081,roof+.095,zinc);
    for(let i=0;i<9;i++){
      const x=a+i*.738,s=y+.072*Math.sin(1.33*i+2.6*j);
      if(j&&i===1)continue;
      B(x,s,roof+.089,x+.697,s+1.176,roof+.126,dust);
      B(x+.009,s+.034,roof+.115,x+.681,s+.087,roof+.153,tinSheet);
    }
  }
  for(const p of [[[7.573,13.658],[7.571,25.493]],[[8.678,13.424],[19.635,13.391]],
    [[16.242,13.413],[16.253,10.832]],[[16.253,10.832],[19.619,10.843]],[[19.979,13.359],[20.027,14.829]],
    [[12.48,16.508],[12.613,14.551]]]){
    const [a,b]=p;
    rod(v(...a,roof+.119),v(...b,roof+.119),.043,alloy,7);
    span(a,b,w=>{
      for(let i=0,n=Math.max(1,Math.ceil(w/1.93));i<n;i++){
        const x=div(i+.5,n,0,w);
        B(x-.069,-.159,roof-.007,x+.07,.161,roof+.099,ash);
      }
    });
  }
}
export function plant260(){
  parapetDeck();fourthFloor();steppedDeck();penthouse();mechanical();
}
