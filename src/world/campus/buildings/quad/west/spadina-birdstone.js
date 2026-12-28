// 671 Spadina, the Birdcage House. The field photographs by Bob
// Krawczyk show a trefoil over a coloured light, raised bands around
// the oval windows and an urn between two half-pediments. Work from
// actual voids. The mouldings return around to the recessed glazing.
import {B,V,M,X,Y,Z,face,quad,line,stroke} from '../../robarts/sussex-detail.js';
import {zinc} from '../../robarts/huron-detail.js';
import {faceBrick} from '../../../../../engine/materials/masonry.js';
import {wedge,directions} from './fabric.js';
export const red=new M(0x923f32,faceBrick),brick=new M(0x8b433a,faceBrick);
export const stone=new M(0xac9985,0.0212),boss=new M(0x91806e,0.0212);
export const umber=new M(0x6a584c,0.0216),shell=new M(0xbb9e8c,0.0216);
export const ledge=new M(0xdebfa1,0.0212),cream=new M(0xe2d9c5,0.0218);
export const edge=new M(0xc8bdad,0.0218),bead=new M(0xd4c4aa,0.299);
export const shadow=new M(0x4a3731,0.213),sash=new M(0xd4bc9a,0.261);
const deep=new M(0x342522,0.16),glass=new M(0x778c98,-8.365),lead=new M(0x5b5347,0.351);
const tile=new M(0x66544a,0.0214),amber=new M(0xae803b,0.193),reed=new M(0x486b44,0.186);
const violet=new M(0x8d3a43,0.179),sky=new M(0x4f6679,0.197),gold=new M(0xc1a26d,0.183);

function strap(x,z,path,rx,rz,s,t,a,b,m,soffit){
  const p=([u,v],scale,y)=>new V(x+rx*u*scale,y,z+rz*v*scale);
  for(let i=1;i<path.length;i++){
    const q=p(path[i-1],s,a),r=p(path[i-1],t,b),u=p(path[i],s,a),v=p(path[i],t,b);
    quad(q,r,v,u,m);
    if(soffit){
      const dy=Y.scale(0.257-a);
      quad(q,u,u.add(dy),q.add(dy),soffit);
    }
  }
}
function cavity(x,z,a,b){
  // Tapered light well. The room behind the two attic oculi is shared.
  B(x-a,1.376,z-b,x+a,1.563,z+b,deep);
  B(x-a,0.155,z-b-0.113,x+a,1.449,z-b,tile);
  B(x-a,0.159,z+b,x+a,1.439,z+b+0.108,shadow);
  for(const k of directions){
    const u=x+k*a;
    B(u-0.035,0.179,z-b,u+0.038,1.458,z+b,shadow);
  }
}
function oculus(x,z){
  const a=0.256,b=0.451;
  const outline=[];
  for(let i=0;i<=24;i++)outline.push([Math.cos(i*Math.PI/12),Math.sin(i*Math.PI/12)]);
  const pt=(i,y)=>new V(x+a*outline[i][0],y,z+b*outline[i][1]);
  const corner=(i)=>{
    const [u,v]=outline[i],k=1/Math.max(Math.abs(u),Math.abs(v));
    return new V(x+0.36*u*k,0,z+0.524*v*k);
  };
  for(let i=0;i<24;i++)quad(pt(i,0),corner(i),corner(i+1),pt(i+1,0),red);
  strap(x,z,outline,a,b,1,1.143,-0.178,-0.19,edge,boss);
  strap(x,z,outline,a,b,1.14,1.261,-0.19,-0.119,stone);
  strap(x,z,outline,a,b,1.26,1.333,-0.119,-0.185,umber);
  strap(x,z,outline,a,b,1.332,1.509,-0.185,-0.107,boss);
  strap(x,z,outline,a,b,1.509,1.589,-0.108,0.021,shell);
  strap(x,z,outline,a,b,0.89,1.015,0.178,0.136,sash);
  face(new V(x-0.289,0.201,z-0.484),X.scale(0.578),Z.scale(0.968),glass);
  for(const k of directions){
    const u=x+k*0.377;
    wedge(u,-0.193,z-0.105,0.059,0.079,0.195,stone,0.217);
    line(u,-0.197,z,u,-0.254,z,0.061,boss,8,0.037);
    stroke(x,-0.089,z+0.99,x+k*0.433,z+0.334,0.048,umber,0.146);
    stroke(x,-0.126,z+0.865,x+k*0.298,z+0.498,0.041,boss,0.1);
    wedge(x,-0.231,z+(k===1?0.586:-0.751),k>0?0.137:0.058,k>0?0.059:0.151,
      0.175,stone,0.176);
  }
  line(x,-0.205,z+0.64,x,-0.281,z+0.64,0.068,boss,9,0.028);
  line(x,-0.213,z-0.653,x,-0.259,z-0.653,0.053,umber,8);
}
export function attic(x){
  cavity(x,8.478,1.317,0.761);
  oculus(x-0.704,8.498);
  oculus(x+0.706,8.498);
  for(const u of [x-0.704,x+0.706]){
    B(u-0.021,0.148,8.041,u+0.02,0.209,8.948,edge);
    B(u-0.248,0.155,8.475,u+0.251,0.211,8.505,edge);
  }
}
function corbel(x,z,k){
  for(const [b,a,w,d,m] of [
    [0.001,0.116,0.177,0.166,umber],[0.103,0.213,0.23,0.196,boss],
    [0.202,0.334,0.232,0.261,stone],[0.324,0.438,0.275,0.319,boss],
    [0.432,0.503,0.319,0.357,umber]]){
    B(x-w/2,-d,z+b,x+w/2,0.086,z+a,m);
  }
  for(const y of [-0.131,-0.245]){
    line(x-0.139,y,z+0.339,x+0.139,y,z+0.339,0.124,stone,9);
    line(x+0.138*k,y,z+0.339,x+0.169*k,y,z+0.339,0.073,boss,9);
  }
  line(x,-0.189,z+0.134,x,-0.248,z+0.134,0.082,stone,8,0.06);
}
function colouredLight(x,z){
  // Clear outer glazing, warm border and a separate leaded inner sash.
  const a=x-0.969,b=x+0.969;
  face(new V(a,0.206,z),X.scale(b-a),Z.scale(0.923),glass);
  for(const [l,r,c] of [[a+0.036,x-0.589,amber],[x-0.592,x+0.59,sky],[x+0.593,b-0.031,gold]])
    face(new V(l,0.327,z+0.039),X.scale(r-l),Z.scale(0.864),c);
  for(const q of [a,x-0.598,x+0.589,b])
    B(q-0.018,0.264,z,q+0.018,0.342,z+0.911,lead);
  for(const q of [z+0.041,z+0.897])B(a,0.267,q-0.013,b,0.361,q+0.013,lead);
  for(let j=0;j<3;j++)for(let i=-2;i<=2;i++){
    const u=x+i*0.22,v=z+0.19+0.277*j;
    const a=new V(u,0.293,v-0.124),b=new V(u+0.093,0.293,v);
    const c=new V(u,0.293,v+0.124),d=new V(u-0.093,0.293,v);
    quad(a,b,c,d,j===1&&i===0?violet:(i+j)%2===0?reed:gold);
    for(const [p,q] of [[a,b],[b,c],[c,d],[d,a]])
      stroke(p.x,0.275,p.z,q.x,q.z,0.009,lead);
  }
  for(const k of directions)for(const j of [0.187,0.744]){
    const u=x+k*0.811;
    line(u,0.291,z+j,u,0.275,z+j,0.068,j>0.5?reed:violet,8);
  }
}
export function trefoil(x){
  // The middle lobe extends well above the two semicircular shoulders.
  // Cut a rectangular surround, then close only the spandrel above the
  // scalloped head. The profile is traced from its right to its left.
  const z=5.692,outline=[],outside=[];
  const add=(u,v,q,h)=>{outline.push([u,v]);outside.push([q,h]);};
  for(let i=0;i<=10;i++){
    const t=i/10,a=t*2.544;
    add(0.638+0.389*Math.cos(a),0.433*Math.sin(a),
      1.297-0.864*t,0.23+0.839*Math.sin(t*1.212));
  }
  for(let i=1;i<18;i++){
    const t=i/18,a=-0.616+t*(Math.PI+1.232);
    add(0.386*Math.cos(a),0.464+0.38*Math.sin(a),
      0.433-0.866*t,1.016+0.061*Math.sin(Math.PI*t));
  }
  for(let i=10;i>=0;i--)add(-outline[i][0],outline[i][1],-outside[i][0],outside[i][1]);
  for(let i=1;i<outline.length;i++){
    const p=j=>new V(x+outline[j][0],0,z+outline[j][1]);
    const q=j=>new V(x+outside[j][0],0,z+outside[j][1]);
    const s=j=>new V(x+outside[j][0],0,z+1.225);
    quad(p(i-1),q(i-1),q(i),p(i),shell);
    quad(q(i-1),s(i-1),s(i),q(i),red);
  }
  for(const k of directions){
    const u=x+k*1.028;
    B(u-0.027,-0.046,4.727,u+0.027,0.209,z,sash);
    const p=x+k*1.298;
    const a=new V(u,0,z),b=new V(p,0,z+0.23),c=new V(p,0,z);
    if(k>0)quad(a,c,b,b,shell);else quad(a,b,c,c,shell);
    B(Math.min(u,p),-0.012,4.717,Math.max(u,p),0.053,z,shell);
    B(x+k*0.929-0.027,0.105,4.754,x+k*0.929+0.029,0.223,z,edge);
    corbel(x+k*1.053,4.148,k);
    corbel(x+k*1.611,6.725,k);
  }
  strap(x,z,outline,1,1,1,1.046,-0.108,-0.094,ledge,stone);
  strap(x,z,outline,1,1,1.046,1.111,-0.094,-0.026,stone);
  strap(x,z,outline,1,1,0.958,1.011,0.109,0.073,sash);
  cavity(x,5.57,1.195,1.136);
  face(new V(x-1.067,0.214,z-0.017),X.scale(2.134),Z.scale(0.916),glass);
  colouredLight(x,4.732);
  B(x-1.047,0.071,5.641,x+1.033,0.24,5.718,sash);
  for(const k of directions)B(x+0.552*k-0.017,0.129,z,x+0.552*k+0.018,0.245,z+0.413,bead);
  // Stone radiating joints follow the small indentations in the arch.
  for(const [a,b,u,v] of [[-1.164,0.565,-0.941,0.351],[-0.924,0.761,-0.806,0.497],
    [-0.61,0.949,-0.398,0.602],[-0.223,1.049,-0.13,0.921],
    [0.223,1.049,0.13,0.921],[0.61,0.949,0.398,0.602],[0.924,0.761,0.806,0.497],
    [1.164,0.565,0.941,0.351]])stroke(x+a,-0.023,z+b,x+u,z+v,0.017,boss,0.035);
  B(x-1.372,-0.362,4.621,x+1.367,0.232,4.739,boss);
  B(x-1.317,-0.284,4.571,x+1.317,0.034,4.634,umber);
  B(x-1.789,-0.373,7.223,x+1.793,0.183,7.331,umber);
  B(x-1.735,-0.267,7.153,x+1.736,0.046,7.231,boss);
  B(x-1.422,-0.281,7.062,x+1.422,0.092,7.164,stone);
  for(const k of directions)wedge(x+k*0.961,-0.323,6.978,0.119,0.162,0.169,umber,0.34);
}
function urn(x,z){
  const y=-0.618;
  B(x-0.299,-0.846,z,x+0.303,-0.364,z+0.139,boss);
  B(x-0.247,-0.807,z+0.138,x+0.249,-0.416,z+0.241,stone);
  for(const [v,q,r,R,m] of [[0.235,0.318,0.204,0.148,umber],[0.318,0.391,0.149,0.191,stone],
    [0.391,0.592,0.184,0.297,boss],[0.591,0.656,0.306,0.291,stone],
    [0.656,0.784,0.286,0.171,stone],[0.784,0.829,0.194,0.20,umber],[0.821,0.912,0.203,0.065,stone]])
    line(x,y,z+v,x,y,z+q,r,m,12,R);
  for(let i=0;i<12;i++){
    const t=i*Math.PI/6;
    line(x+Math.cos(t)*0.163,y+Math.sin(t)*0.163,z+0.374,
      x+Math.cos(t)*0.293,y+Math.sin(t)*0.293,z+0.573,0.038,stone,6);
  }
  for(const k of directions){
    line(x+k*0.237,y,z+0.477,x+k*0.353,y,z+0.613,0.042,boss,6);
    line(x+k*0.353,y,z+0.613,x+k*0.217,y,z+0.714,0.044,boss,7);
  }
}
export function pediment(x){
  const h=10.109;
  B(x-1.524,-0.156,9.623,x+1.524,1.421,9.829,cream);
  B(x-1.621,-0.29,9.774,x+1.626,1.488,9.846,edge);
  B(x-1.748,-0.552,9.827,x+1.763,1.502,h-0.074,umber);
  for(let i=-5;i<=5;i++){
    const u=x+i*0.311;
    B(u-0.069,-0.728,9.873,u+0.069,-0.159,10.057,stone);
    B(u-0.08,-0.684,9.834,u+0.081,-0.149,9.879,edge);
  }
  B(x-1.839,-0.815,h-0.094,x+1.836,1.565,h+0.044,edge);
  B(x-1.884,-0.889,h+0.036,x+1.879,1.591,h+0.106,cream);
  B(x-1.792,-0.757,h+0.097,x+1.793,1.436,h+0.145,stone);
  for(const k of directions){
    const a=x+k*1.866,b=x+k*0.383,z=h+0.946;
    const p=new V(a,-0.668,h+0.11),q=new V(b,-0.668,z);
    const t=new V(b,-0.668,h+0.113),f=Y.scale(1.839);
    if(k<0)quad(p,t,q,q,edge);else quad(t,p,q,q,edge);
    quad(q,q.add(f),t.add(f),t,edge);
    quad(t,t.add(f),q.add(f),q,edge);
    stroke(a,-0.86,h+0.119,b,z+0.025,0.129,stone,2.044);
    stroke(a,-0.941,h+0.197,b,z+0.097,0.101,cream,2.093);
    stroke(a,-0.897,h+0.262,b,z+0.17,0.063,zinc,2.058);
    stroke(a,-0.772,h+0.053,b,z-0.081,0.085,bead,0.166);
    B(x+k*1.73-0.051,-0.653,10.161,x+k*1.73+0.053,1.433,10.253,stone);
  }
  urn(x,h+0.129);
}
