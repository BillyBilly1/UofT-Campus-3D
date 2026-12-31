// Grange Road swimming hall. Five full folded plates, two partial
// returns, clerestory windows and plant-room openings. Compare the
// 2019 north elevation published by Vik Pahwa with the 2023 ridge fit.
import {Vector2,ShapeUtils} from 'three';
import {
  M,B,X,Y,Z,v,tau,div,group,place,span,quad,panel,tri,beam,rod,rodZ,tube,
  frame,rainpipe,emitter,text,lead,brass,zinc,alloy,onyx,ash,
} from './craft.js';
import {
  settlementOrigin,settlementAxis,poolWall,poolWest,poolCorner,local23,
  stair23,poolFloor,stairLevel,drainBottom,gymFront,
} from './settlement-plan.js';
import {poolCut} from './beverley-cut.js';
import * as c from './settlement-palette.js';

const keel=4.544,peak=6.241,start=36.29884,dx=5.63934;
const gable=i=>start+i*dx;
const west=gable(-.5),east=gable(4.5),toe=poolWall;
const run=25.256,aft=3.575,edgeWest=32.156,edgeEast=62.555;
const crown=.263;
export const section23=[
  [edgeWest,keel+(west-edgeWest)*(peak-keel)*2/dx],
  ...Array.from({length:11},(_,i)=>[gable((i-1)/2),i%2?peak:keel]),
  [edgeEast,keel+(edgeEast-east)*(peak-keel)*2/dx],
];
const lining=new M(0xb1beb5,.0214),white=new M(0xe1dcd2,.347),
  clearBlue=new M(0x436875,-7.47),teal=new M(0x20404c,.37913),
  plaster=new M(0x99b6bb,.37924),glint=new M(0xf2d48d,1.653),
  shadow=new M(0x273237,.33),smoke=new M(0x424846,.392),
  deck=new M(0xb3af9f,.0212),lightBlue=new M(0x3798b1,.394);
function foldedPlates(){
  for(let i=1;i<section23.length;i++){
    const [a,h]=section23[i-1],[b,k]=section23[i];
    const z=x=>h+(x-a)*(k-h)/(b-a);
    const pt=(x,t,d=0)=>v(x,t,z(x)+d);
    quad(pt(a,aft),pt(b,aft),pt(b,run),pt(a,run),c.membrane);
    quad(pt(b,aft,-crown),pt(a,aft,-crown),pt(a,run,-crown),pt(b,run,-crown),lining);
    for(let [j,m] of [[0,c.oxidized],[1,c.edge],[2,c.oxidized],[3,c.edge]]){
      const h=-[.263,.216,.18,.031][j],k=[-.216,-.18,-.031,.026][j];
      const t=run+[.011,.018,.008,.022][j];
      quad(pt(b,t,h),pt(a,t,h),pt(a,t,k),pt(b,t,k),m);
    }
    quad(pt(a,aft,-crown),pt(b,aft,-crown),pt(b,aft),pt(a,aft),c.edge);
    for(let x of [a,b]){
      if(x===edgeWest||x===edgeEast){
        B(x-.026,aft,z(x)-.278,x+.027,run,z(x)+.029,c.oxidized);
      }
    }
    // Standing seams break at each valley. The wide returning apron
    // and gutter parallel to Grange are separate pieces of metal.
    let n=Math.ceil((b-a)/1.19);
    for(let j=0;j<n;j++){
      const x=div(j,n,a,b),s=j===0?.031:.016;
      beam(pt(x,aft,.008),pt(x,run,.008),s,.027,j===0?c.sill:c.chalk,X);
    }
    beam(pt(a,21.481),pt(b,21.481),.032,.087,c.rim,Z);
    beam(pt(a,run,-.253),pt(b,run,-.253),.056,.115,c.oxidized,Y);
    for(let t of [aft+.164,6.163,12.721,18.783,23.714]){
      beam(pt(a,t,-crown),pt(b,t,-crown),.104,.092,c.sill,Y);
    }
    const z0=3.526;
    const u=i===1?poolWest:i===section23.length-1?poolCorner:a;
    const r=i===1?b:i===section23.length-1?poolCorner:b;
    if(i===1||i===section23.length-1){
      const x0=i===1?poolWest:east,x1=i===1?west:poolCorner;
      quad(v(x1,toe,z0),v(x0,toe,z0),pt(x0,toe,-.224),pt(x1,toe,-.224),c.liver);
      quad(v(x0,4.127,z0),v(x1,4.127,z0),pt(x1,4.127,-.232),pt(x0,4.127,-.232),c.earth);
    }else{
      // The triangular clerestory sits over a recessed band of operable lights.
      const y=toe-.144,e=4.205;
      quad(v(r,y,e),v(u,y,e),pt(u,y,-.192),pt(r,y,-.192),c.poolGlass);
      beam(pt(u,y,-.259),pt(r,y,-.259),.087,.113,c.edge,Y);
      for(let t of [6.228,4.085]){
        quad(v(u,t,e-.643),v(r,t,e-.643),pt(r,t,-.193),pt(u,t,-.193),t>5?plaster:c.clay);
      }
      const j=i-2,x=j%2===0?r:u;
      const lower=(left,right,m)=>{
        quad(v(right,y,z0),v(left,y,z0),v(left,y,e),v(right,y,e),m);
      };
      if(j%2===0){
        lower(a,b-1.329,clearBlue);lower(b-1.329,b,clearBlue);
        B(b-1.362,y-.068,z0,b-1.294,y+.064,e,c.rim);
        frameAt(b-1.288,b-.038,y+.055,3.569,4.153,c.metal);
        B(a-.041,y-.082,z0,a+.041,y+.071,keel-.173,c.rim);
      }else{
        lower(a,b,clearBlue);
        B(x-.034,y-.078,z0,x+.032,y+.054,peak-.195,c.rim);
        B(b-.037,y-.066,z0,b+.038,y+.051,keel-.139,c.rim);
      }
      B(a,y-.072,e-.027,b,y+.063,e+.034,c.rim);
      B(a,y-.099,z0-.037,b,y+.107,z0+.037,c.rim);
    }
  }
  for(let [x,h]of [[poolWest+.014,4.935],[poolCorner-.03,4.402]]){
    B(x-.104,3.651,.019,x+.114,toe+.018,h,c.liver);
    B(x-.121,3.771,h-.207,x+.128,toe+.062,h-.066,c.lintel);
    B(x-.137,3.861,.024,x+.144,toe+.046,.447,c.toe);
  }
  // Southern edge stops at the high gymnasium, leaving a narrow reveal.
  B(poolWest+.088,gymFront-.032,.047,poolCorner-.056,4.134,4.268,c.earth);
}
function frameAt(a,b,t,z,h,m){
  place(v(b,t),X.scale(-1),()=>frame(0,b-a,0,z,h,.045,.083,m));
}
function wallLight(u,z,on){
  B(u-.118,toe+.019,z-.093,u+.114,toe+.135,z+.092,c.charcoal);
  B(u-.096,toe+.107,z-.064,u+.087,toe+.162,z+.053,on?glint:c.ivory);
  if(on)emitter(v(u,toe+.333,z-.047),2.943,.537,0xffca72);
}
function basementPane(x){
  // The two pairs of ground windows are frosted, with a narrow metal
  // meeting stile. The eastern pair glows from a lamp further inside.
  const lit=x>54;
  B(x-.795,toe-.453,.396,x+.797,toe-.376,1.438,lit?new M(0xcf9c72,1.136):c.cold);
  frameAt(x-.759,x+.759,toe+.027,.419,1.407,c.metal);
  B(x-.027,toe-.162,.453,x+.028,toe+.008,1.374,c.rim);
  for(let [u,r]of [[x-.723,x-.024],[x+.022,x+.718]]){
    B(u,toe-.216,.454,r,toe-.154,1.368,lit?new M(0xe9b882,1.207):new M(0x858c91,.318));
    panel(u,r,toe-.071,.461,1.365,new M(0x69777d,-8.246));
  }
  B(x-.781,toe-.337,.389,x+.788,toe+.068,.466,c.lintel);
  for(let a of [x-.786,x+.705])B(a,toe-.367,.432,a+.081,toe+.013,1.425,c.steel);
  if(lit)emitter(v(x-.296,toe-.051,1.069),1.684,.428,0xffbe7d);
}
function notices(){
  // Spacing comes from the camera-facing brick piers. Fine print is
  // intentionally left out where the still cannot support a reading.
  for(let x of [32.931,39.813,42.731,46.129,51.687,58.544]){
    const z=x<33?2.151:2.312;
    B(x-.118,toe+.009,z-.136,x+.123,toe+.023,z+.144,c.ivory);
    B(x-.106,toe+.022,z-.069,x+.116,toe+.033,z-.005,c.warning);
    B(x-.096,toe+.024,z+.016,x+.112,toe+.036,z+.109,c.yellow);
  }
  // The photo reads from east to west. Its 11, 6 and 5 distinguish
  // the black bay numbers from the white permit notices beside them.
  for(let [x,label]of [[55.764,'11'],[51.374,'9'],[48.283,'8'],[43.633,'6'],[40.121,'5'],[37.62,'4']])
    place(v(x,toe+.029),X.scale(-1),()=>text(label,0,0,2.161,label==='11'?.163:.087,.144,c.black));
  // Utility frame with metal mesh and the small white notice mounted to
  // its western post, just left of the capped pipe from the street.
  for(let x of [42.286,43.698]){
    rodZ(x,toe+.265,.215,2.024,.028,c.metal,8);
    rodZ(x,toe+.265,.211,.379,.046,c.steel,8);
    B(x-.033,toe-.01,1.881,x+.036,toe+.272,1.937,c.steel);
  }
  for(let i=1;i<24;i++){
    const x=div(i,24,42.286,43.698);
    B(x-.005,toe+.221,.319,x+.006,toe+.237,1.918,c.steel);
  }
  for(let j=0;j<=21;j++){
    const z=div(j,21,.312,1.927);
    B(42.277,toe+.222,z,43.707,toe+.251,z+(j%7?.011:.038),j%7?c.metal:c.steel);
  }
  rodZ(43.236,toe+.135,.231,1.113,.056,c.charcoal,10);
  rod(v(43.236,toe+.129,1.085),v(42.964,toe+.133,1.084),.056,c.steel,8);
  for(let x of [42.998,43.205])rod(v(x,toe+.047,1.082),v(x,toe+.237,1.082),.095,c.charcoal,12);
  B(42.169,toe+.199,1.968,42.452,toe+.278,2.442,c.rim);
  B(42.178,toe+.271,1.978,42.446,toe+.286,2.433,c.ivory);
  for(let j=0;j<4;j++){
    const z=2.393-.068*j;
    B(42.206,toe+.283,z,42.403-j*.023,toe+.298,z+.017,c.steel);
  }
  const at=(x,h)=>v(51.093+x,toe+.046,h);
  quad(at(.15,2.511),at(-.149,2.511),at(-.298,2.926),at(.318,2.926),c.ivory);
  tri(at(.318,2.926),at(-.298,2.926),at(0,3.061),c.ivory);
  for(let i=0;i<4;i++){
    B(50.963,toe+.043,2.817-i*.047,51.219-i*.019,toe+.057,2.833-i*.048,c.charcoal);
  }
}
function meters(){
  const x=36.613;
  tube([v(33.087,toe+.271,3.912),v(33.087,toe+.271,3.056),
    v(36.716,toe+.271,3.056),v(36.716,toe+.271,1.693)],.046,c.yellow,8);
  for(let a of [33.59,34.62,35.86,36.68]){
    rod(v(a,toe-.013,3.047),v(a,toe+.334,3.047),.021,c.steel,6);
    B(a-.035,toe+.29,2.99,a+.04,toe+.327,3.087,c.charcoal);
  }
  B(32.692,toe+.066,3.317,33.339,toe+.388,3.817,c.steel);
  B(32.737,toe+.255,3.382,33.263,toe+.431,3.783,c.charcoal);
  for(let j=0;j<5;j++)B(32.751,toe+.429,3.407+j*.067,33.25,toe+.449,3.429+j*.067,c.tin);
  // Black conduit sweeps down from the box and returns into the wall.
  tube([v(32.777,toe+.338,3.743),v(32.704,toe+.37,3.79),
    v(32.573,toe+.365,3.734),v(32.538,toe+.334,3.579),
    v(32.566,toe+.327,3.117),v(32.673,toe+.292,2.929),
    v(32.761,toe+.201,2.854),v(32.761,toe-.023,2.853)],.028,c.charcoal,9);
  B(32.512,toe+.301,3.318,32.583,toe+.372,3.357,c.metal);
  B(36.183,toe+.299,1.734,36.452,toe+.433,2.123,c.steel);
  B(36.207,toe+.41,1.751,36.435,toe+.452,2.108,c.sill);
  B(36.224,toe+.433,1.984,36.395,toe+.467,2.069,c.metal);
  rodZ(36.313,toe+.368,1.374,1.766,.034,c.steel,8);
  for(let y of [.921,1.306]){
    rod(v(x-.498,toe+.457,y),v(x+.519,toe+.457,y),.048,c.metal,8);
    rod(v(x-.005,toe+.405,y),v(x-.005,toe+.635,y),.124,c.rim,10);
    for(let dx of [-.319,.268]){
      rod(v(x+dx,toe+.358,y),v(x+dx,toe+.546,y),.106,c.steel,8);
      B(x+dx-.023,toe+.511,y+.041,x+dx+.025,toe+.549,y+.14,c.warning);
    }
  }
  for(let dx of [-.465,.091,.483])rodZ(x+dx,toe+.457,.211,1.713,.04,c.metal,8);
  for(let u of [35.903,37.368]){
    for(let t of [toe+.831,toe+.137])
      B(u-.034,t-.035,.201,u+.035,t+.035,1.495,c.charcoal);
    for(let z of [.633,1.428])B(u-.027,toe+.115,z,u+.029,toe+.893,z+.05,c.charcoal);
  }
  for(let z of [.796,1.219]){
    for(let i=1;i<15;i++){
      const x=div(i,15,35.91,37.362);
      B(x-.007,toe+.817,z-.132,x+.008,toe+.838,z+.224,c.steel);
    }
    for(let j=0;j<5;j++){
      const h=z-.124+.086*j;
      B(35.9,toe+.818,h,37.353,toe+.841,h+.011,c.steel);
    }
  }
  for(let z of [.632,1.431])B(35.886,toe+.813,z,37.387,toe+.869,z+.047,c.charcoal);
  rod(v(40.923,toe+.005,.607),v(40.923,toe+.271,.607),.112,c.metal,10);
  rod(v(40.923,toe+.262,.607),v(40.923,toe+.298,.607),.091,c.sill,10);
  rodZ(40.923,toe+.194,.213,.606,.034,c.steel,8);
  // An exposed restrained waste pipe and branch on the centre bay.
  B(46.7,toe-.038,1.212,46.902,toe+.198,3.39,c.lintel);
  B(46.654,toe+.138,3.312,46.946,toe+.317,3.571,c.charcoal);
  for(let z of [1.21,1.442,2.967])B(46.689,toe+.164,z,46.911,toe+.227,z+.057,c.steel);
}
function plantFront(){
  const x0=poolWest,x1=poolCorner;
  let start=x0;
  for(let [u,r]of [[47.464,50.232],[51.526,53.085],[54.982,56.551]]){
    B(start,toe-.338,-.874,u,toe,3.303,c.liver);
    B(start-.018,toe-.386,.049,u+.011,toe+.028,.433,c.toe);
    const bottom=u>50?.416:-.868;
    if(u>50)B(u,toe-.311,.086,r,toe,bottom,c.toe);
    B(u-.01,toe-.365,1.391,r+.023,toe,3.255,c.liver);
    if(u>50)basementPane((u+r)/2);
    start=r;
  }
  B(start,toe-.346,-.863,x1,toe,3.282,c.liver);
  B(start-.009,toe-.37,.112,x1,toe+.028,.437,c.toe);
  B(x0-.087,toe-.343,3.164,x1+.033,toe+.152,3.544,c.lintel);
  B(x0-.068,toe-.212,3.518,x1+.021,toe+.17,3.571,c.sill);
  B(west-.132,toe-.221,3.551,west+.071,toe+.082,4.309,c.lintel);
  B(east-.057,toe-.213,3.548,east+.085,toe+.068,4.319,c.lintel);
  for(let x of [35.123,39.551,42.152,46.671,51.42,56.136,59.119]){
    const bottom=x===56.136?1.415:.454;
    B(x-.011,toe-.011,bottom,x+.011,toe+.006,3.162,c.umber);
  }
  wallLight(38.36,3.017,true);wallLight(49.387,2.986,true);wallLight(58.666,3.01,false);
  notices();meters();
}

function pad(){
  // Clip the subgrade hatch from the area below the footprint, keeping a
  // flush connection to the pre-existing Grange paving all the way round.
  const [u,t,r,z]=poolCut;
  const corners=[[u,t],[r,t],[r,z],[u,z]].map(p=>local23(...p));
  const {a,b,t:y,n,d,h}=stair23;
  const hole=[[47.502,23.861],[47.502,24.445],[a,24.445],[a,y+n*d],
    [b,y+n*d],[b,23.861]];
  const ring=arr=>arr.map(p=>new Vector2(...p));
  const pts=[...corners,...hole].map(p=>v(...p,poolFloor));
  for(let [i,j,k]of ShapeUtils.triangulateShape(ring(corners),[ring(hole)]))
    tri(pts[i],pts[j],pts[k],c.slab);
  B(a-.013,toe-.094,drainBottom-.14,b+.011,y+.03,drainBottom,c.toe);
  for(let j=0;j<n;j++){
    const t=y+j*d,h=stairLevel(t+.01);
    B(a-.011,t,drainBottom-.083,b+.013,t+d+.002,h,c.toe);
    B(a+.006,t-.011,h-.029,b-.016,t+.038,h+.003,c.rim);
    for(let u of [.052,.071,.093])
      B(a+.034,t+u,h-.002,b-.043,t+u+.008,h+.003,c.metal);
  }
  for(let u of [a,b]){
    const l=u===a?u-.117:u,r=l+.117;
    B(l,toe-.042,-.891,r,y+n*d+.028,.226,c.lintel);
    B(l-.01,toe+.019,.218,r+.011,y+.409,.293,c.toe);
    const x=(l+r)/2;
    for(let t of [y-.254,y+1.143]){
      const z=t===y-.254?.625:1.207;
      rodZ(x,t,.213,z,.025,c.charcoal,7);
      rodZ(x,t,.228,.289,.051,c.metal,8);
    }
    rod(v(x,y-.454,.51),v(x,y+1.405,1.332),.032,c.charcoal,8);
  }
  B(47.509,toe-.076,-.884,a-.056,24.487,-.712,c.stained);
  B(47.483,toe-.034,-.843,47.586,24.485,.298,c.toe);
  B(47.543,24.395,-.848,a-.082,24.501,.303,c.lintel);
  for(let u of [47.59,48.646])rodZ(u,24.421,.224,.977,.025,c.steel,7);
  for(let j=0;j<15;j++){
    const x=47.587+.074*j;
    rodZ(x,24.429,.27,.933,.012,c.steel,5);
  }
  rod(v(47.532,24.424,.922),v(48.715,24.424,.922),.022,c.steel,7);
  for(let k=0;k<6;k++){
    const z=.342+k*.089;
    B(47.599,24.409,z,48.654,24.432,z+.014,c.metal);
  }
  for(let [x,r]of [[47.496,48.658],[48.792,50.157]]){
    const u=(x+r)*.5;
    frameAt(x,r,toe-.037,drainBottom,1.484,c.black);
    B(x+.041,toe-.144,drainBottom+.056,r-.041,toe-.058,1.436,c.blue);
    B(x+.094,toe-.066,drainBottom+.165,r-.074,toe-.047,1.329,c.blueLight);
    B(x+.121,toe-.055,drainBottom+.181,r-.091,toe-.037,1.305,c.blue);
    for(let z of [.167,.796]){
      B(u-.175,toe-.052,z,u+.178,toe-.014,z+.348,c.ivory);
      B(u-.123,toe-.021,z+.176,u+.129,toe-.008,z+.294,c.warning);
      for(let y of [.038,.083,.121])B(u-.129,toe-.023,z+y,u+.122,toe-.004,z+y+.015,c.steel);
    }
    B(x+.108,toe-.031,.018,x+.18,toe+.053,.328,c.steel);
    rodZ(x+.165,toe+.087,.028,.308,.026,c.black,7);
  }
  for(let [x,r]of [[47.391,47.534],[48.618,48.814],[50.12,50.26]])
    B(x,toe-.305,-.864,r,toe+.008,1.463,c.liver);
  B(47.466,toe-.227,1.365,50.245,toe+.038,1.475,c.toe);
  B(50.477,toe+.067,.224,51.206,toe+.791,1.463,c.metal);
  for(let j=0;j<17;j++){
    const z=.338+j*.061;
    B(50.52,toe+.769,z,51.166,toe+.833,z+.024,c.tin);
  }
  B(50.448,toe+.056,1.403,51.248,toe+.815,1.467,c.rim);
}
function bins(){
  for(let j=0;j<4;j++){
    const x=59.31+.604*j;
    place(v(x,24.167),X,()=>{
      const m=j%2?c.blue:c.leaf;
      for(let r of [.065,.474])
        rod(v(r-.052,.263,.337),v(r+.055,.263,.337),.131,c.charcoal,9);
      B(.016,.046,.32,.566,.762,1.183,m);
      B(0,.007,1.136,.587,.789,1.233,c.charcoal);
      B(-.009,-.008,1.218,.586,.783,1.279,j===1?c.black:m);
      for(let y of [.134,.257,.389,.51])B(y,.118,1.26,y+.037,.681,1.302,c.steel);
      B(.154,.73,.907,.393,.778,1.088,c.sill);
      rod(v(.04,.774,1.238),v(.534,.774,1.238),.038,c.steel,7);
    });
  }
}
function lanes(){
  // Only visible through the clerestory. Below the street ground mesh
  // the tank is closed to play. Lane dividers and wall finishes follow
  // the recreation centre's interior photographs.
  // Operator's 2016, 2020 and 2021 annual reports all give 25 yards.
  const a=35.74,b=a+25*.9144,t=6.74,r=20.771;
  B(a-1.243,4.1,.022,b+1.77,23.52,.246,deck);
  B(a-.156,t-.161,.242,b+.161,r+.176,.313,white);
  B(a,t,.302,b,r,.318,lightBlue);
  for(let i=0;i<=6;i++){
    const y=div(i,6,t,r);
    if(i>0&&i<6){
      rod(v(a,y,.389),v(b,y,.389),.048,c.blue,7);
      for(let j=0;j<39;j++){
        const x=div(j,39,a,b);
        rod(v(x,y,.394),v(x+.309,y,.394),.062,c.yellow,7);
      }
    }
  }
  for(let x of [a+.987,b-1.173])for(let y of [t,r])for(let d of [-.26,.26]){
    tube([v(x+d,y-.373,.252),v(x+d,y-.361,.979),v(x+d,y-.221,1.133),v(x+d,y+.114,1.126),v(x+d,y+.271,.991),v(x+d,y+.29,.325)],.032,alloy,8);
  }
  for(let y of [10.01,15.74,20.776])for(let j=0;j<5;j++){
    const x=gable(j);
    rodZ(x,y,5.227,6.016,.026,c.metal,7);
    rodZ(x,y,5.174,5.291,.159,white,10,.112);
    rodZ(x,y,5.156,5.193,.125,c.whiteLight,11);
  }
  for(let j=0;j<6;j++){
    const t=7.461+j*2.261;
    B(poolCorner-.181,t,.214,poolCorner-.049,t+2.246,3.914,plaster);
    B(poolCorner-.201,t,1.993,poolCorner-.119,t+2.256,2.068,c.blueLight);
  }
}
export function natatorium(){
  group('University Settlement · 15/23 Grange Road / folded plate pool roof');
  place(v(...settlementOrigin),v(...settlementAxis),foldedPlates);
  group('University Settlement · pool clerestory and sunken plant entrance');
  place(v(...settlementOrigin),v(...settlementAxis),()=>{plantFront();pad();bins();lanes()});
}
