// McCaw & Lennox, 1881, 526–528 Yonge. See City of Toronto 239495,
// photographs 5 and 6, and the 2024 Historic Yonge statement, page 119.
// The dormers belong to the office bays, independent of the shop divide.
import { B,M,v,X,Y,Z,quad,tri,panel,face,span,plate,rod,group,zinc,lead,iron,
  cream,ash } from '../../axis-north/fabric.js';
import { elevation,roomLight,sash } from './assembly.js';
import { studio,slats } from './suites.js';
import { lowerSash,red,back,shingles,hood } from './st-luke-craft.js';
import { fryMain } from './breadalbane-site.js';
const wall=new M(0x837971,.0231),field=new M(0x8b8176,.0231),bare=new M(0x753d34,.0231);
const stone=new M(0xada397,.0216),lime=new M(0xd3cbbf,.0216),wash=new M(0xd2c8b8,.304);
const weather=new M(0x998f7d,.0214),tin=new M(0x736d69,.354),dark=new M(0x393432,.337);
const narrow=sash([],wash,[.517],[0,.047,.491]),blackSash=sash([],dark,[.517],[0,.047,.491]);
const attic=sash([],weather,[.686],[0,.05,.661]);
const eaves=7.843,roof=10.654,d=1.462;
function trim(x,r,z,t,paint=lime){
  for(const s of [-1,1]){
    const u=x+s*r;
    B(u-.057,-.067,z-.079,u+.057,.187,t+.04,paint);
    B(u-.021,-.118,z-.072,u+.024,.067,t+.048,wash);
  }
  B(x-r-.156,-.099,t-.051,x+r+.155,.149,t+.096,stone);
  B(x-r-.111,-.121,z-.139,x+r+.118,.106,z-.031,paint);
  B(x-r-.109,-.147,z-.061,x+r+.108,.141,z+.021,lime);
}
function corbel(x,z,scale){
  const b=(w,y,b,h,m)=>B(x-w*scale,-y*scale,z+b*scale,x+w*scale,.157,z+h*scale,m);
  b(.123,.179,-.621,-.213,weather);
  b(.061,.215,-.691,-.537,stone);
  b(.152,.228,-.534,-.326,stone);
  b(.097,.31,-.456,-.138,stone);
  b(.121,.365,-.288,-.084,lime);
  b(.184,.387,-.143,-.078,stone);
  b(.196,.463,-.091,.031,wash);
  for(const s of [-1,1]){
    const p=(u,y,t)=>v(x+u*s*scale,y*scale,z+t*scale);
    rod(p(.13,-.296,-.23),p(.174,-.296,-.23),.093*scale,stone,10);
    rod(p(.17,-.296,-.23),p(.191,-.296,-.23),.049*scale,lime,9);
    rod(p(.11,-.202,-.419),p(.134,-.202,-.419),.047*scale,lime,8);
  }
}
function cap(x,z,w,low,high){
  // Split pediment over the central double window with moulded returns.
  const p=(u,k,y)=>v(x+u,y,z+k);
  const l=p(-w,0,-.131),r=p(w,0,-.131),a=p(0,high,-.131);
  tri(l,r,a,wall);
  B(x-w-.079,-.206,z-.089,x+w+.079,.135,z+.023,lime);
  for(const t of [-1,1]){
    const q=(u,s,d)=>p(t*u*w,high*(1-u)+s,d);
    for(const [y,h,m] of [[-.213,.108,stone],[-.271,.163,lime],[-.299,.206,tin]]){
      const b=h-.067;
      const a=q(0,b,y),c=q(1,b,y),e=q(1,h,y),g=q(0,h,y);
      if(t<0)quad(c,a,g,e,m);else quad(a,c,e,g,m);
      const f=q(1,h,.137),k=q(0,h,.137);
      if(t>0)quad(g,e,f,k,m);else quad(e,g,k,f,m);
    }
    B(x+t*w-.112,-.257,z-.172,x+t*w+.108,.134,z+.123,lime);
    B(x+t*w-.156,-.303,z+.082,x+t*w+.16,.161,z+.15,tin);
    rod(p(.891*t,low,-.142),p(.891*t,low,-.226),.068,weather,8);
  }
  rod(p(0,.119,-.125),p(0,.119,-.274),.126,stone,14);
  rod(p(0,.119,-.273),p(0,.119,-.307),.074,lime,12);
}
function facade(w,fit){
  const z=4.156,top=7.704,lights=[[1.457,.387,4.539,6.329],[3.827,.391,4.526,6.338],
    [4.998,.396,4.516,6.331],[7.364,.401,4.531,6.342]];
  let prev=.001;
  for(const [x,r,b,t]of lights){
    panel(prev,x-r,0,z,top,wall);
    panel(x-r,x+r,0,z,b,wall);
    lowerSash(fit,x,r*2,b,t,narrow,stone,x<3.5||x>6?slats:studio);
    trim(x,r,b,t);
    panel(x-r,x+r,0,t,top,wall);
    prev=x+r;
  }
  panel(prev,w,0,z,top,wall);
  B(-.012,-.121,z-.044,w+.024,.152,z+.111,stone);
  B(-.046,-.148,z+.048,w+.064,.179,z+.157,lime);
  B(-.087,-.226,z+.117,w+.114,.211,z+.196,wash);
  B(-.018,-.149,z+.171,w+.032,.211,z+.241,tin);
  for(const x of [.249,2.878,5.994,w-.26]){
    B(x-.159,-.068,z+.23,x+.159,.16,7.516,field);
    B(x-.169,-.087,6.563,x+.181,.176,6.731,wall);
    B(x-.126,-.105,6.762,x+.126,.102,7.316,weather);
    // Short and long overhanging headers, alternating at the pier edge.
    for(let i=0;i<12;i++){
      const y=z+.316+i*.179;
      B(x-.169,-.097,y,x+.169,.049,y+.053,wall);
      B(x+.13,-.096,y-.086,x+.204,.071,y-.036,field);
    }
  }
  // Bare brick is visible along both party-wall edges and underneath
  // two damaged bands on the north half of the front.
  B(.014,-.086,4.416,.252,.101,6.911,bare);
  B(w-.283,-.096,4.435,w-.004,.071,6.848,bare);
  for(const [x,u,z,t]of [[w-.441,w-.177,4.787,5.519],[w-.363,w-.191,5.523,6.284],
    [5.842,6.144,4.512,4.747],[5.989,6.208,5.297,5.619],
    [6.224,6.828,6.929,7.098],[7.729,8.303,6.832,6.993]]){
    B(x,-.119,z,u,.012,t,bare);
  }
  for(const x of [1.479,7.367]){
    const l=x-1.129,r=x+1.108;
    B(l,-.117,6.441,r,.096,6.76,lime);
    B(l+.072,-.143,6.721,r-.08,.072,6.809,stone);
    for(let j=0;j<10;j++){
      const u=l+.091+j*.214;
      B(u,-.185,6.761,u+.117,.028,6.879,field);
      B(u+.052,-.196,6.81,u+.207,.039,6.953,stone);
    }
    B(l+.038,-.149,6.921,r-.071,.097,7.031,field);
    B(l+.012,-.211,7.021,r-.023,.141,7.114,stone);
    for(let j=0;j<8;j++){
      const u=l+.117+j*.267;
      B(u,-.217,7.057,u+.146,.118,7.259,field);
      B(u-.042,-.252,7.211,u+.177,.103,7.314,stone);
    }
  }
  cap(4.41,6.492,1.303,.068,.331);
  B(2.992,-.149,6.979,5.803,.096,7.348,stone);
  B(2.981,-.188,7.014,5.861,.133,7.213,lime);
  for(const [a,b]of [[.137,2.689],[3.141,5.741],[6.147,w-.083]]){
    const n=9,d=(b-a)/n;
    for(let j=0;j<n;j++){
      const x=a+(j+.5)*d;
      B(x-.076,-.232,7.279,x+.069,.13,7.583,stone);
      B(x-.086,-.29,7.436,x+.086,.164,7.561,lime);
    }
  }
  for(const x of [.217,2.867,5.974,w-.232])corbel(x,7.58,1.18);
  for(const [t,u,r,m]of [[7.508,7.581,.314,stone],[7.574,7.658,.389,lime],
    [7.631,7.832,.454,wash],[7.802,7.879,.512,lime],[7.878,7.92,.563,tin]]){
    B(-.016,-r,t,w+.012,.187,u,m);
  }
}
function dormer(w,fit,centre,width,twin){
  const l=centre-width/2,r=centre+width/2;
  const z=7.904,h=twin?10.104:9.869,front=twin?-.091:.069;
  B(l,front,z,r,.371,z+.169,stone);
  for(const x of twin?[l+.11,centre,r-.112]:[l+.11,r-.109]){
    B(x-.114,front,z+.163,x+.116,.521,h+.123,lime);
    const x2=x+(x===centre?0:x<centre?-.079:.079);
    B(x2-.064,front-.054,z+.171,x2+.067,.342,h+.041,wash);
    B(x-.154,front-.104,h-.191,x+.156,.311,h+.018,stone);
    B(x-.178,front-.143,h-.074,x+.181,.318,h+.137,lime);
    corbel(x,h+.047,.533);
  }
  for(const [a,b]of twin?[[l+.211,centre-.11],[centre+.112,r-.196]]:[[l+.199,r-.202]]){
    roomLight(fit,a,b,z+.179,h-.131,{frame:attic,back,depth:2.133,contents:slats,
      set:.133,trim:weather},front);
    B(a-.031,front-.066,h-.156,b+.038,.318,h-.015,stone);
    if(twin)for(let u=a+.071;u<b-.061;u+=.133)B(u-.024,front-.113,h-.173,u+.036,.163,h-.048,tin);
  }
  B(l-.083,front-.113,h-.011,r+.105,1.369,h+.123,stone);
  B(l-.144,front-.181,h+.077,r+.148,1.544,h+.151,wash);
  for(const x of [l,r]){
    const p=v(x,front,z),q=v(x,front,h+.13),s=v(x,1.373,h+.131);
    if(x===l)tri(p,q,s,weather);else tri(q,p,s,weather);
    const t=v(x,1.394,z);
    if(x===l)tri(p,s,t,tin);else tri(s,p,t,tin);
  }
  if(twin){
    // Raised square cap centred over the two neighbouring sashes.
    const corners=(u,y,t,z)=>[v(l+u,y,z),v(r-u,y,z),v(r-u,t,z),v(l+u,t,z)];
    const a=corners(-.081,front-.112,1.514,h+.132);
    const b=corners(.211,front+.211,1.237,h+.728);
    for(let i=0;i<4;i++){
      const j=(i+1)%4;
      quad(a[i],a[j],b[j],b[i],shingles);
      rod(a[i],b[i],.031,tin,5);
    }
    B(l+.177,front+.169,h+.708,r-.19,1.247,h+.772,stone);
    B(l+.129,front+.117,h+.749,r-.121,1.293,h+.838,wash);
    B(l+.071,front+.073,h+.829,r-.082,1.372,h+.891,lead);
    for(const x of [l-.417,r+.413]){
      B(x-.137,-.081,z-.056,x+.134,.318,z+.379,lime);
      B(x-.161,-.099,z+.339,x+.162,.359,z+.421,stone);
      B(x-.214,-.181,z+.419,x+.196,.391,z+.476,tin);
    }
  }else{
    quad(v(l-.182,front-.217,h+.134),v(r+.177,front-.217,h+.134),
      v(r+.089,1.391,roof),v(l-.083,1.391,roof),tin);
    B(l-.183,front-.229,h+.102,r+.177,.089,h+.194,tin);
  }
}
function mansard(w,fit){
  const y=-.179;
  const p=(x,t)=>v(x,y+t*(d-y),eaves+t*(roof-eaves));
  const bays=[[1.437,1.103,false],[4.459,1.964,true],[7.373,1.103,false]];
  let last=.029;
  const sheet=(a,b,l,u)=>quad(p(a,l),p(b,l),p(b,u),p(a,u),shingles);
  for(const [x,r,twin] of bays){
    const l=x-r/2,a=x+r/2;
    sheet(last,l,0,1);
    sheet(l,a,0,twin?.041:.187);
    sheet(l,a,twin?.81:.763,1);
    for(const u of [l,a])rod(p(u,.074),p(u,twin?.869:.748),.036,tin,7);
    dormer(w,fit,x,r,twin);
    last=a;
  }
  sheet(last,w-.018,0,1);
  let left=.071;
  for(const [x,r]of [...bays,[w,0]]){
    const a=x-r/2;
    if(a>left)for(let j=1;j<18;j++){
      const l=j/18;
      rod(p(left,l).add(v(0,-.013,.004)),p(a,l).add(v(0,-.013,.004)),.009,lead,4);
    }
    left=x+r/2;
  }
  for(const s of [-1,1]){
    const x=s<0?.112:w-.111;
    const l=p(x,-.052),r=p(x,1.069);
    rod(l,r,.134,weather,4);
    rod(l.add(v(0,-.064,.081)),r.add(v(0,-.064,.081)),.089,stone,4);
    B(x-.108,1.347,roof-.188,x+.101,1.712,roof+.531,field);
    B(x-.139,1.327,roof+.517,x+.131,1.79,roof+.611,lime);
  }
  B(.023,1.369,roof-.127,w-.029,1.72,roof+.204,lead);
  B(.012,1.374,roof+.157,w-.011,1.78,roof+.293,tin);
}
export function mccaw(){
  group('麦考和伦诺克斯设计的法式坡顶 · McCaw and Lennox, 526 and 528 Yonge Street');
  elevation(fryMain[0],fryMain[1],(w,fit)=>{facade(w,fit);mansard(w,fit)});
}
