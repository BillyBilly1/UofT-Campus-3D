// Four new cooling towers hoisted in June 2021. The survey still
// describes one opaque penthouse. The open steel trusses, the lowered
// well and the pairs of towers are visible in two later overheads.
import { M,B,v,Z,rod,quad,segment,aluminium,metal,group } from '../../park-east/common.js';
import { carbon,flank,limestone,nickel,satin,joint } from './mac-stone.js';
import { fit } from './manufactured.js';

const frame=new M(0xd4d1ca,.42),iron=new M(0x727476,.42),steel=new M(0x8e9595,.51),
  concrete=new M(0x918a84,.0214),teeth=new M(0x414544,.31),zinc=new M(0xabadad,.5),
  deck=new M(0xc4c1b8,.0219),grit=new M(0xb2b0a5,.0219),spindle=new M(0x595a5a,.42),
  membrane=new M(0xd4d1c7,.0219),seam=new M(0xb5b3b0,.0219),gasket=new M(0x303231,.38);
export const plantDeck=60.361;
const h=plantDeck,basin=54.907;
const f=segment([1165.66,-26.57],[1245.36,-25.79]);
const centres=[-30.795,-34.838,-40.933,-44.955];
const fans=1212.944;

function turbine(fine){
  const blades=8,k=fine?24:11;
  const at=(r,a,z)=>v(r*Math.cos(a),r*Math.sin(a),z);
  rod(v(0,0,0),v(0,0,.254),1.904,zinc,k);
  rod(v(0,0,.245),v(0,0,.275),1.784,gasket,k);
  for(let i=0;i<k;i++){
    const a=i*Math.PI*2/k,b=(i+1)*Math.PI*2/k;
    quad(at(1.874,a,.239),at(1.874,b,.239),at(1.874,b,.519),at(1.874,a,.519),steel);
    quad(at(1.763,a,.202),at(1.763,a,.534),at(1.763,b,.534),at(1.763,b,.202),iron);
    quad(at(1.89,a,.536),at(1.89,b,.536),at(1.744,b,.536),at(1.744,a,.536),frame);
  }
  rod(v(0,0,.266),v(0,0,.493),.323,iron,fine?12:6);
  for(let j=0;j<blades;j++){
    const a=j*Math.PI*2/blades;
    quad(at(.275,a,.348),at(1.64,a+.041,.294),
      at(1.676,a+.429,.422),at(.331,a+.476,.438),frame);
    if(fine)rod(at(.167,a,.37),at(1.631,a+.203,.401),.032,steel,6);
  }
  if(fine)for(let j=-7;j<=7;j++){
    const y=j*.231,x=Math.sqrt(3.142-y*y);
    rod(v(-x,y,.558),v(x,y,.558),.014,iron,4);
    rod(v(y,-x,.569),v(y,x,.569),.014,iron,4);
  }
}
export function fergusonOrders(){
  for(let i=0;i<4;i++)fit(turbine,v(fans,centres[i],61.537),i%2*.172,1,1,104);
}
function exchanger(y) {
  const x=fans;
  B(x-2.567,y-1.973,basin+.384,x+2.641,y+1.974,55.739,steel);
  B(x-2.509,y-1.946,55.715,x+2.562,y+1.946,61.462,iron);
  B(x-2.574,y-1.992,61.411,x+2.641,y+1.99,61.558,zinc);
  for(const side of [-1,1]){
    const u=x+side*2.547;
    B(u-.069,y-1.833,56.104,u+.097,y+1.833,59.718,teeth);
    for(let i=0;i<18;i++){
      const h=56.116+.197*i;
      B(u-.123,y-1.787,h,u+.138,y+1.784,h+.065,steel);
    }
    for(const d of [-1.861,0,1.854])B(u-.145,y+d-.059,55.744,u+.136,y+d+.058,61.453,zinc);
    B(u-.163,y-1.945,59.681,u+.171,y+1.935,59.793,iron);
  }
  for(const t of [y-1.934,y+1.935]){
    B(x-2.331,t-.141,55.81,x+2.372,t+.136,61.397,nickel);
    for(let j=-2;j<3;j++)B(x+j-.037,t-.148,56.21,x+j+.038,t+.146,61.337,steel);
  }
}
function pipe(points,radius,m=steel){
  for(let i=1;i<points.length;i++){
    const a=v(...points[i-1]),b=v(...points[i]);
    rod(a,b,radius,m,9);
    if(i<points.length-1){
      const q=b.sub(a).unit().scale(.056);
      rod(b.sub(q),b.add(q),radius*1.147,zinc,9);
    }
  }
}
function supply(){
  const ret=1218.702;
  for(const y of centres){
    exchanger(y);
    for(const z of [57.019,59.909])
      pipe([[1215.472,y,z],[1217.54,y,z],[1217.994,y,z+.414],
        [1218.041,y,z+.882],[ret,y,z+1.235]],.176);
  }
  for(const [z,r] of [[58.264,.231],[61.149,.264]]){
    pipe([[1223.473,-34.631,z],[ret,-34.631,z],[ret,-45.671,z]],r);
    pipe([[1223.331,-38.128,z],[ret+.862,-38.128,z],[ret+.428,-37.823,z],
      [ret,-37.413,z],[ret,-29.433,z]],r);
    for(const y of [-33.573,-36.129,-39.443,-41.823]){
      rod(v(ret,y-.049,z),v(ret,y+.068,z),r*1.301,iron,9);
    }
  }
  pipe([[1211.124,-29.031,61.254],[1211.124,-28.338,61.763],
    [1211.686,-27.883,61.801],[1217.964,-27.883,61.801],
    [1218.702,-28.292,61.727],[1218.702,-30.17,61.149]],.173,frame);
  // Service walk across and around both pairs of cells.
  const walk=(a,b,y,t)=>{
    B(a,y,57.644,b,t,57.763,iron);
    for(let j=y+.07;j<t;j+=.184)B(a,j,57.749,b,j+.042,57.796,zinc);
  };
  for(const [x,u] of [[1208.552,1209.967],[1216.026,1217.436]]) {
    walk(x,u,-46.987,-28.684);
    const p=x===1208.552?x:u;
    for(let y=-46.937;y< -28.64;y+=2.247)rod(v(p,y,57.791),v(p,y,58.942),.037,steel,6);
    for(const z of [58.43,58.934])rod(v(p,-46.977,z),v(p,-28.748,z),.029,zinc,5);
  }
  walk(1209.827,1216.178,-38.573,-37.142);
}
function truss(y){
  const x=1184.637,t=1221.309,w=(t-x)/15;
  for(const h of [54.999,57.437,60.214]) {
    B(x-.368,y-.187,h-.119,t+.298,y+.176,h+.083,frame);
    B(x-.368,y-.223,h+.076,t+.298,y+.216,h+.139,steel);
  }
  for(let i=0;i<=15;i++){
    const a=x+w*i;
    B(a-.087,y-.171,basin,a+.091,y+.169,60.311,frame);
    if(i===15)break;
    const b=a+w*.5;
    for(const z of [55.073,57.553]){
      const top=z<56?57.43:60.103;
      rod(v(a,y,z),v(b,y,top),.103,frame,5);
      rod(v(b,y,top),v(a+w,y,z),.103,frame,5);
    }
    B(b-.061,y-.303,60.162,b+.057,y+.296,60.424,steel);
  }
}

function penthouse(){
  const x=1184.531,u=1197.291,y=-44.972,t=-32.168;
  B(x,y,basin,u,t,60.722,limestone);
  B(x-.098,y-.082,60.718,u+.093,t+.082,60.982,membrane);
  for(let j=0;j<=11;j++){
    const d=y+.121+j*1.124;
    B(x-.114,d,56.109,u+.112,d+.027,60.782,nickel);
    B(x+.081,d,60.975,u-.082,d+.032,60.989,seam);
  }
  for(const a of [x+.103,u-.186])B(a,y+.043,60.969,a+.098,t-.061,61.112,frame);
  for(const d of [y+.171,t-.247])B(x,d,60.967,u,d+.107,61.119,frame);
  for(const d of [y,t]) {
    B(x+.504,d-.087,56.124,u-.523,d+.084,59.717,carbon);
    for(let j=0;j<24;j++){
      const z=56.149+.141*j;
      B(x+.515,d-.123,z,u-.538,d+.12,z+.071,steel);
    }
    for(let j=0;j<=6;j++)B(x+.514+j*1.944,d-.133,56.087,x+.581+j*1.944,d+.13,59.75,nickel);
  }
  B(x+1.275,y+1.117,60.96,u-1.268,t-1.121,61.043,seam);
  B(x+1.418,y+1.274,61.031,u-1.421,t-1.241,61.082,membrane);
  for(const a of [1197.36,1209.604]){
    B(a-.112,-50.132,60.057,a+.114,-27.164,60.433,frame);
    for(const d of [-48.171,-43.726,-38.228,-32.96,-28.171]){
      B(a-.228,d-.133,basin+.023,a+.231,d+.134,60.243,frame);
      B(a-.362,d-.437,basin+.005,a+.374,d+.414,basin+.286,iron);
    }
  }
  for(const sign of [-1,1]){
    const v0=-38.315+sign*2.137,v1=-38.315+sign*3.838;
    rod(v(1197.359,v1,60.379),v(1209.713,v0,60.379),.204,frame,6);
    rod(v(1197.36,v1,59.914),v(1209.704,v0,59.911),.092,iron,5);
  }
  // Vertical ladder beside the eastern curb, offset roof access hatch.
  for(const y of [-32.877,-32.236])rod(v(1221.128,y,55.083),v(1221.128,y,61.382),.035,iron,6);
  for(let j=0;j<18;j++)rod(v(1221.128,-32.907,55.224+j*.318),v(1221.128,-32.209,55.224+j*.318),.023,steel,6);
  B(1223.069,-38.851,60.325,1225.784,-35.539,60.723,iron);
  B(1223.011,-38.907,60.712,1225.863,-35.471,60.854,deck);
}
function roofEnd(a,b){
  f.ledge(a,b,h-.367,h,-25.047,-.227,deck);
  const at=(x,y,z)=>f.at(x,z,-y);
  const x=a<1?1.621:57.591,u=a<1?16.063:69.277;
  f.ledge(x-1.052,u+.916,h-.017,h+.033,-22.479,-2.7,grit);
  f.ledge(x-.916,u+.791,h+.017,h+.047,-22.342,-2.824,membrane);
  for(let j=a+.682;j<b-.429;j+=1.172){
    f.ledge(j,j+.027,h-.014,h+.012,-24.824,-.428,seam);
    if(j>x-.86&&j<u+.746)f.ledge(j,j+.027,h+.034,h+.054,-22.338,-2.828,seam);
  }
  for(const d of [3.071,22.16]){
    for(let k=0;k<7;k++){
      const q=x+(u-x)*k/6;
      rod(at(q,d,h+.051),at(q,d,h+.235),.169,nickel,9);
      rod(at(q,d,h+.23),at(q,d,h+.292),.198,iron,9);
    }
    for(const q of [x-.158,u+.226])for(const t of [-.441,0,.441]){
      const y=d+t;
      f.ledge(q-.168,q+.167,h+.046,h+.139,-y-.151,-y+.152,concrete);
      rod(at(q,y,h+.103),at(q,y,h+.381),.064,gasket,8);
    }
  }
  if(a>1){
    f.ledge(65.936,67.68,h+.029,h+.272,-9.041,-8.527,zinc);
    for(const x of [66.318,66.851,67.439]){
      rod(at(x,8.742,h+.25),at(x,8.731,h+.638),.144,iron,9);
      rod(at(x,8.741,h+.638),at(x,8.741,h+.696),.183,frame,8);
    }
    return;
  }
  for(const d of [6.343,8.398,10.494,12.558,14.648]){
    for(const q of [3.309,6.711]){
      const b=q<4?.204:.124;
      rod(at(q,d,h+.049),at(q,d,h+.732),b,iron,9);
      rod(at(q,d,h+.718),at(q+.537,d,h+.794),b,zinc,8);
      rod(at(q+.531,d,h+.795),at(q+.75,d,h+.582),b,steel,8);
    }
  }
}
export function fergusonPlant(){
  group('弗格森楼中部钢桁架与四台冷却塔 · Ferguson open truss and cooling tower well');
  roofEnd(0,19.311);roofEnd(55.853,f.width);
  f.ledge(19.298,55.873,h-.49,h,-1.227,.023,membrane);
  f.ledge(19.298,55.873,h-.49,h,-25.303,-24.069,membrane);
  f.ledge(19.014,56.23,basin-.532,basin,-25.281,-.121,concrete);
  f.ledge(19.073,55.941,basin-.006,basin+.085,-23.138,-2.116,grit);
  for(const a of [19.184,55.839])f.ledge(a-.124,a+.109,basin-.147,h-.067,-24.177,-1.165,flank);
  for(let j=0;j<22;j++)f.ledge(19.472,55.788,basin+.068,basin+.089,-2.555-j*.937,-2.517-j*.937,joint);
  truss(-27.566);truss(-49.763);
  penthouse();
  supply();
}
