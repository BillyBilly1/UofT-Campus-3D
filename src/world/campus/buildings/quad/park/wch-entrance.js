// The single lobby enclosure sits between two unequal stone cores. The
// outer glass passes above the inset vestibule. Three hung braces support
// the radiused stainless-steel nosing over the patient drop-off.
import {
  M,B,v,Z,rod,segment,faces,rectangle,letters,aluminium,ash,zinc,
  charcoal,slate,metal,light,lamp,emitter,quad,
} from '../../park-east/common.js';
import { block } from '../../../../../engine/geometry/context.js';
import { curtain,stone,strip,closers,clear,silver,warm,lining,white,ceiling,
  ceramic,lightbox,counter,clinic,limestone,shadow,lacquer } from './wch-shell.js';
import { wordmark } from './wch-letters.js';
const wall=segment([1210.823,-271.878],[1210.823,-255.57]);
const sill=new M(0x6d6963,.0214), fascia=new M(0xb3b4b0,.41),
  ad=new M(0x567891,.37),enamel=new M(0x224572,.34),oak=new M(0x9b6243,.0218),
  silverBlue=new M(0x729aa8,.49),blueGrey=new M(0x68808b,-7),slip=new M(0xc3b8ae,.0214);
function canopy(){
  const f=segment([1210.823,-271.878],[1210.823,-255.57]);
  f.n=f.n.scale(.572);
  f.ledge(-1.374,17.514,4.526,4.91,-.136,8.077,fascia);
  rod(f.at(-1.415,4.717,8.051),f.at(17.598,4.717,8.051),.238,silver,13);
  for(let i=0;i<=12;i++) {
    const x=-1.342+i*1.569;
    f.ledge(x,x+.018,4.513,4.917,-.03,8.115,zinc);
    rod(f.at(x,4.718,8.054),f.at(x+.023,4.718,8.054),.241,zinc,13);
    if(i===0||i===12)continue;
    for(const d of [1.025,2.54,5.697,7.136]) {
      const p=f.at(x-.496,4.486,d);
      rod(p,p.add(Z.scale(.047)),.082,lamp,7);
    }
  }
  for(let j=1;j<=6;j++) {
    const d=j*1.194;
    f.ledge(-1.359,17.502,4.508,4.527,d,d+.018,zinc);
  }
  for(const a of [2.267,8.417]) {
    f.ledge(a,a+5.755,4.483,4.532,3.226,4.912,metal);
    f.ledge(a+.059,a+5.687,4.467,4.483,3.292,4.826,blueGrey);
    for(let j=1;j<4;j++) {
      const x=a+.053+j*1.411;
      f.ledge(x,x+.06,4.459,4.487,3.264,4.891,zinc);
    }
  }
  for(const u of [2.634,8.127,13.649]) {
    const a=f.at(u,7.42,.202),b=f.at(u,4.997,7.321);
    rod(a,b,.061,aluminium,8);
    f.ledge(u-.097,u+.094,6.921,7.641,.023,.249,zinc);
    f.ledge(u-.063,u+.067,4.865,5.16,7.031,7.467,zinc);
    rod(f.at(u-.125,7.421,.231),f.at(u+.128,7.421,.23),.064,silver,8);
    rod(f.at(u-.117,5.008,7.327),f.at(u+.117,5.008,7.327),.066,silver,8);
  }
  const at=(u,d,z)=>f.at(u,z,d);
  for(let i=0;i<8;i++) {
    const a=2.874+1.339*i,b=a+1.338;
    quad(at(a,5.928,5.034),at(b,5.928,5.034),at(b,6.551,5.561),at(a,6.551,5.561),clear);
    rod(at(a,5.928,5.034),at(a,6.551,5.561),.039,zinc,5);
  }
  rod(at(2.866,6.551,5.561),at(13.623,6.551,5.561),.051,metal,6);
  emitter(f.at(5.226,4.398,2.491),8.29,18,0xffe1be);
  emitter(f.at(12.091,4.401,2.493),8.3,19,0xffe1be);
}
function vestibule() {
  const f=wall;
  curtain(f,0,2.287,2,[.154,.778,1.772,2.707,3.674,4.581]);
  curtain(f,12.056,f.width,3,[.147,.778,1.772,2.707,3.674,4.581]);
  curtain(f,2.287,12.056,7,[3.438,4.58]);
  // The stainless portal projects from the glazed wall. Its two pairs
  // of sliding doors and inside air-lock are separate transparent layers.
  f.ledge(2.204,12.133,2.706,3.516,-.244,1.021,fascia);
  for(let i=0;i<5;i++){
    const p=2.243+i*1.973;
    f.panel(p,p+.018,2.747,3.503,1.03,zinc);
  }
  for(const u of [2.292,6.526,10.726,12.053]) {
    f.ledge(u-.083,u+.083,.138,2.792,-.372,.931,aluminium);
    f.ledge(u-.069,u+.069,.211,.434,.929,.951,zinc);
  }
  for(const u of [4.403,8.612]) {
    f.panel(u-2.023,u+2.021,.162,2.718,.841,clear);
    closers(f,u,4.053,.155,2.712,.842);
    f.ledge(u-.323,u+.324,2.706,2.916,.964,1.066,zinc);
    f.panel(u-1.208,u-.02,1.294,1.354,.912,ad);
    f.panel(u+.018,u+1.217,1.294,1.354,.911,ad);
    f.ledge(u-1.971,u+1.964,.168,.19,-2.292,1.41,charcoal);
    f.panel(u-2.037,u+2.017,.192,2.869,-2.191,clear);
    closers(f,u,4.063,.196,2.853,-2.16);
  }
  f.panel(10.794,11.984,.164,2.715,.814,clear);
  f.ledge(10.913,11.951,1.135,1.206,.798,.931,zinc);
  for(const u of [2.264,12.012]) {
    const p=f.at(u,0,.828),q=f.at(u,0,-2.183);
    const g=segment([p.x,p.y],[q.x,q.y]);
    curtain(g,0,g.width,2,[.159,1.171,2.721]);
  }
  for(const u of [.661,11.203,15.115]) {
    const p=f.at(u,.152,2.191);
    rod(p,p.add(Z.scale(.934)),.071,zinc,8);
    rod(p.add(Z.scale(.864)),p.add(Z.scale(.938)),.075,silver,8);
    block(p.x-.083,p.y-.083,p.x+.083,p.y+.083);
  }
  // Warm interior cabinets and recessed reception, visible from the court.
  B(1210.763,-271.861,.085,1227.782,-255.483,.159,slip);
  B(1211.116,-271.816,3.899,1217.905,-255.575,4.514,ceiling);
  B(1217.993,-271.614,.132,1218.132,-255.651,4.889,warm);
  B(1218.094,-269.619,4.134,1220.814,-257.285,8.669,ceiling);
  B(1215.081,-261.863,.147,1216.103,-256.31,1.264,counter);
  B(1214.923,-261.985,1.248,1216.306,-256.257,1.379,white);
  for(const y of [-260.894,-259.118,-257.356])
    B(1215.278,y,1.351,1215.388,y+.68,1.856,ad);
  for(const y of [-268.443,-267.784,-267.127,-266.469,-265.807,-265.155])
    B(1217.844,y,.167,1218.034,y+.151,3.786,oak);
  for(let j=0;j<5;j++) {
    const y=-270.456+j*3.076;
    B(1211.713,y,3.821,1216.878,y+.186,3.926,lamp);
    B(1214.163,y,8.873,1219.453,y+.188,8.982,lightbox);
  }
  emitter(v(1213.759,-264.793,3.644),7.296,24,0xffd38c);
  block(1209.841,-269.642,1211.017,-259.751);
  block(1210.814,-271.861,1224.273,-255.574);
}
function glassReturn() {
  const levels=[4.654,5.733,6.746,7.479,8.384,9.198];
  curtain(wall,0,wall.width,10,levels,[0,1,4]);
  for(const f of [
    segment([1210.831,-255.572],[1221.067,-255.572]),
    segment([1221.378,-271.876],[1210.83,-271.876]),
  ]) {
    curtain(f,0,f.width,7,[.157,.807,1.785,2.714,3.674,4.652],[]);
    curtain(f,0,f.width,7,levels,[0,1,4]);
  }
  B(1210.84,-271.831,4.366,1224.202,-255.57,4.671,ceiling);
  B(1210.74,-271.946,9.193,1224.219,-255.506,9.39,silver);
  B(1210.91,-271.754,9.389,1224.116,-255.709,9.421,slip);
  B(1212.331,-269.688,9.418,1214.227,-257.584,9.567,aluminium);
  B(1212.416,-269.53,9.564,1214.127,-257.697,9.616,slate);
  for(let j=0;j<8;j++)
    B(1212.402,-268.133+1.449*j,9.612,1214.137,-268.081+1.449*j,9.737,zinc);
  for(const y of [-269.72,-264.736,-259.49]) {
    B(1211.133,y,9.411,1219.892,y+.062,9.539,silver);
    rod(v(1213.273,y,9.571),v(1219.593,y,10.966),.043,aluminium,7);
  }
  // No through views into empty space behind the side panels.
  B(1214.733,-270.986,.128,1217.594,-270.457,4.456,clinic);
  B(1213.996,-257.038,.15,1217.688,-256.213,4.412,warm);
  B(1217.622,-269.867,5.038,1221.181,-265.444,8.232,clinic);
  B(1217.341,-261.37,5.021,1223.912,-256.954,8.204,warm);
}
function cores() {
  const stair=rectangle(1221.137,-281.92,1227.998,-272.279);
  faces(stair,(f,i)=>{
    const z=i===2?14.832:0.126;
    stone(f,0,f.width,z,19.206,limestone,1.684,.562);
    f.ledge(-.021,f.width+.043,19.203,19.412,-.126,.064,silver);
    if(i===0||i===3)f.ledge(-.042,f.width+.04,.141,.913,-.107,.044,lining);
  });
  B(1221.11,-281.946,19.347,1228.04,-272.241,19.416,silver);
  B(1221.369,-281.682,19.414,1227.826,-272.517,19.486,slip);
  B(1225.708,-277.181,19.429,1227.438,-274.967,20.067,aluminium);
  B(1225.887,-277.041,20.057,1227.272,-275.108,20.102,zinc);
  B(1227.781,-281.928,12.89,1229.311,-278.607,15.238,lining);
  const middle=segment([1224.17,-272.29],[1224.17,-254.851]);
  curtain(middle,0,middle.width,11,[9.274,10.435,11.662,12.906,14.136,15.527,16.343],[0,3,5]);
  middle.ledge(0,middle.width,16.338,16.52,-.378,.078,silver);
  middle.panel(0,middle.width,9.198,16.465,-5.307,clinic);
  for(const u of [1.61,6.372,11.141,15.907]) {
    middle.ledge(u-.19,u+.21,9.303,16.407,-3.149,-2.794,warm);
    middle.ledge(u-.921,u+1.107,14.801,14.949,-2.466,-2.032,lamp);
  }
  B(1221.051,-272.377,.102,1224.199,-271.865,9.338,lining);
  B(1221.038,-255.681,.087,1224.218,-254.854,9.358,lining);
  block(1221.098,-281.922,1261.011,-271.877);
  block(1224.158,-272.284,1261.179,-254.777);
  block(1221.061,-255.57,1261.166,-253.293);
}
export function entrance() {
  cores();
  glassReturn();
  vestibule();
  canopy();
}
