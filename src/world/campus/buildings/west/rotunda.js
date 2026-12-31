// #186 at 820–855 s, ES7 and the northward view of the drum. The survey
// follows the brick outside the gallery, not the recessed face at grade.
import { M,V,B,block,group,quad,rod,wall,sub,sign,parapet,rail,reveal,grille,steel,stone,frame,chalk,glazing,shopPane } from './details.js';
import { postLamp } from '../../streets/lights.js';
import { sortingBin } from '../../streets/furnishings/myhal-east.js';
import { granite } from '../residence.js';
import { stair } from './stairs.js';
const oxblood=new M(0x984637,0.0215), red=new M(0x993f31,0.0215),
  honed=new M(0xa9877b,0.0212), joint=new M(0xc9957f,0.0212),
  sash=new M(0x514846,0.351), grilleBlade=new M(0x4a4441,0.29), curb=new M(0xa49a8e,0.0214);
const glass=glazing(shopPane);

function sheltered(f,side){
  const w=f.width;
  f.ledge(0,w,3.715,4.509,-1.787,0.032,honed);
  f.panel(0,w,0,3.823,-1.746,honed);
  if(side){
    f.ledge(0,w,0,3.82,-1.84,0,honed);
    return;
  }
  f.ledge(0,0.541,0,3.81,-1.79,0,honed);
  for(let i=0;i<7;i++)f.panel(0,0.54,0.457+i*0.48,0.472+i*0.48,0.002,sash);
  rail(f,0.48,w+0.03,0.147,0.147,-0.216,sash,5);
  f.ledge(w/2-0.122,w/2+0.122,3.651,3.74,-0.771,-0.531,new M(0xffdda1,1.6));
}
function drumBay(f,z,top,edge){
  const w=f.width;
  if(z<1)sheltered(f,edge);
  f.panel(0,w,Math.max(4.506,z),5.764,0,red);
  for(const h of [5.764,9.876]){
    if(z>h+2.765)continue;
    const lo=Math.max(h,z),a=w*0.162,b=w-a;
    f.panel(0,a,lo,h+2.765,0,red);
    f.panel(b,w,lo,h+2.765,0,red);
    reveal(f,a,b,lo,h+2.765,{frame:sash,divisions:3,depth:1.861,glass,tint:0x304c50});
    f.ledge(a-0.071,b+0.071,lo-0.065,lo+0.037,-0.14,0.091,stone);
    f.ledge(a-0.071,b+0.071,h+2.746,h+2.844,-0.147,0.055,stone);
    f.panel(0,w,h+2.765,h+4.112,0,red);
  }
  f.panel(0,w,Math.max(z,13.988),16.923,0,red);
  for(const h of [4.618,5.345,8.941,9.516,13.285,14.041,16.29]){
    if(h>=z)f.panel(0,w,h,h+0.041,0.012,joint);
  }
  f.panel(0,0.39,16.923,20.11,0,red);
  f.panel(w-0.39,w,16.923,20.11,0,red);
  grille(f,0.39,w-0.39,16.923,20.11,-0.07,grilleBlade,0.171);
  for(const x of [w*0.37,w*0.63])f.ledge(x-0.046,x+0.046,16.93,20.174,-0.109,0.054,steel);
  for(let i=0;i<8;i++){
    const P=(j,h)=>f.at(0.311+(w-0.622)*j/8,20.063+0.136*Math.sin(j*Math.PI/8)+h,0.131);
    quad(P(i,0),P(i+1,0),P(i+1,0.15),P(i,0.15),honed);
  }
  f.ledge(0.351,w-0.351,20.108,20.248,-0.153,0.114,honed);
  f.ledge(0.351,w-0.351,16.834,16.94,-0.146,0.129,honed);
  for(const x of [0.39,w-0.39])f.ledge(x-0.034,x+0.034,16.92,20.1,-0.146,0.006,honed);
  f.panel(0,w,20.11,top,0,red);
  f.ledge(0,w,top-0.113,top+0.027,-0.183,0.072,sash);
}

// The court roof is open to daylight over the central row of skylights.
// Choose stations from the unsimplified perimeter by eccentric angle.
export function rotunda(p){
  const pts=Array.from({length:16},(_,i)=>{
    const angle=-(4.5+i)*Math.PI/8;
    const d=q=>Math.hypot(q.x-277.21-10.94*Math.cos(angle),q.y+119.139-13.46*Math.sin(angle));
    return p.p.reduce((a,b)=>d(a)<d(b)?a:b);
  }),Z=p.height;
  const roof=new M(0xa3998f,0.07),dark=new M(0x49494b,0.16);
  const at=(i,h)=>new V(pts[i%16].x,pts[i%16].y,h);
  const c=new V(277.19,-119.18,Z);
  const inner=k=>c.add(at(k,Z).sub(c).scale(0.828));
  for(let i=0;i<16;i++){
    const f=wall(pts[i].x,pts[i].y,pts[(i+1)%16].x,pts[(i+1)%16].y);
    const l=inner(i),r=inner(i+1);
    wall(l.x,l.y,r.x,r.y).panel(0,r.sub(l).len(),-0.182,4.576,0,honed);
    const lower=i===3||i===4?9.7:i===11?17.5:0;
    drumBay(f,lower,Z,i===2||i===5||i===10||i===12);
    // A flat return stops the innermost face of a pier short of the
    // next facet. Close it from inside, including at oblique angles.
    const h=i<3||i>=13?18.238:Z;
    quad(c,at(i+1,h),at(i,h),at(i,h),i<3||i>=13?dark:roof);
    // The two brick cheeks face each other across the recess.
    if(i===2)quad(c,at(3,Z),at(3,18.238),c,red);
    if(i===12)quad(c,at(13,18.238),at(13,Z),c,red);
  }
  // North chord of the lower recess seen on the 2025 city orthophoto.
  B(275.26,-129.35,19.281,279.045,-121.856,20.122,dark);
  for(const s of [-1,1]){
    const A=(x,y)=>new V(277.153+s*x,y,21.539-x*0.343);
    // Mirroring the geometry also reverses the face winding. Keep
    // both eaves, both gable ends and both glass slopes facing out.
    const panel=(a,b,c,d,m)=>s<0?quad(a,b,c,d,m):quad(d,c,b,a,m);
    const low=(x,y)=>new V(277.153+s*x,y,18.222);
    const near=-129.35,far=-121.856;
    panel(A(0,near),A(1.93,near),low(1.93,near),low(0,near),dark);
    panel(A(1.93,far),A(0,far),low(0,far),low(1.93,far),dark);
    panel(A(1.93,near),A(1.93,far),low(1.93,far),low(1.93,near),dark);
    if(s>0)rod(A(0,-129.35),A(0,-121.856),0.177,steel,5);
    rod(A(0.188,-129.35),A(0.188,-121.856),0.087,dark,4);
    panel(A(0,-129.35),A(0,-121.856),A(1.93,-121.856),A(1.93,-129.35),glass);
    for(let i=0;i<=8;i++)rod(A(0,-129.35+0.936*i),A(1.93,-129.35+0.936*i),0.045,steel,5);
    rod(A(1.93,-129.35),A(1.93,-121.856),0.08,steel,5);
  }
}

function band(f,a,b,h,lo,n,door=false){
  f.panel(a,b,0,lo,0,honed);
  const step=(b-a)/n;
  for(let i=0;i<n;i++){
    const l=a+i*step, r=l+step;
    const gate=door&&i===n-1;
    f.panel(l,l+0.441,lo,h,0,oxblood);
    f.panel(r-0.408,r,lo,h,0,oxblood);
    if(!gate)f.panel(l+0.441,r-0.408,lo,1.334,0,honed);
    reveal(f,l+0.441,r-0.408,gate?lo:1.334,4.476,{frame:steel,divisions:2,transom:0.742,depth:2.47,glass,sill:!gate});
    if(gate){
      for(const x of [l+step/2-0.086,l+step/2+0.086])rod(f.at(x,lo+0.751,-0.016),f.at(x,lo+1.517,-0.016),0.026,frame);
      f.ledge(l+0.417,r-0.36,lo,lo+0.167,-0.12,0.017,steel);
    }
    f.panel(l+0.441,r-0.408,4.476,6.342,0,oxblood);
    f.panel(l+0.441,l+0.764,6.342,7.928,0,oxblood);
    f.panel(r-0.761,r-0.408,6.342,7.928,0,oxblood);
    reveal(f,l+0.764,r-0.761,6.342,7.928,{frame:sash,divisions:2});
    f.ledge(l+0.621,r-0.613,7.92,8.21,-0.112,0.098,honed);
    f.panel(l+0.441,r-0.408,7.928,h,0,oxblood);
  }
  for(const z of [5.026,5.721,8.982])f.panel(a,b,z,z+0.044,0.006,joint);
}

function vestibule(f){
  const w=f.width,m=w/2;
  for(const z of [0.751,4.48,8.497]){
    const top=z>8?12.753:z>4?8.497:4.48;
    for(const [a,b] of z<1?[[0,m-1.333],[m+1.333,w]]:[[0,w]]){
      reveal(f,a,b,z,top,{frame:steel,divisions:z<1?2:6,depth:3.011,glass,blind:false,sill:false,tint:0x787063});
      f.ledge(a,b,z+1.361,z+1.445,-0.165,0.059,steel);
    }
    f.ledge(0,w,top-0.054,top+0.049,-0.247,0.03,steel);
  }
  f.ledge(0,w,12.756,13.394,-0.467,0.022,steel);
  f.panel(0,w,0,0.752,0,curb);
  for(const s of [-1,1]){
    const a=m+s*1.508;
    f.ledge(a-0.174,a+0.174,0.75,4.1,-0.347,0.595,curb);
    f.ledge(a-0.137,a+0.137,0.75,4.1,0.591,0.653,chalk);
    const x=m+s*0.124;
    rod(f.at(x,1.532,-0.16),f.at(x,2.272,-0.16),0.031,steel);
    f.ledge(x-0.061,x+0.061,1.47,2.381,-0.281,-0.219,frame);
  }
  f.ledge(m-1.694,m+1.694,3.746,4.112,-0.36,0.669,chalk);
  f.panel(m-1.339,m+1.339,3.351,3.776,-0.274,curb);
  reveal(f,m-1.339,m+1.339,0.751,3.358,{frame:steel,divisions:2,plane:-0.31,depth:3.62,glass,blind:false,sill:false,tint:0x8b785f});
  f.ledge(m-1.321,m+1.321,0.774,0.99,-0.333,-0.249,steel);
  f.ledge(m-1.32,m+1.32,1.736,1.822,-0.352,-0.214,steel);
  f.panel(m-1.29,m+1.29,2.907,3.029,-2.291,new M(0xffdeb1,1.48));
  block(252.31,-108.63,256.83,-107.071);
}

// Viewed through the Spadina bridge (#93 at 154 s). Short windows
// belong to the brick base. The plant above has pale, seamed siding.
function rearPlant(f,z,h){
  const w=f.width,m=new M(0xc6c4ba,0.297),seam=new M(0x9a9d98,0.354);
  if(z<9.7){
    const n=Math.max(1,Math.round(w/3.18)),u=w/n;
    if(w<1.4||z>5.58)f.panel(0,w,z,9.7,0,red);
    else{
      f.panel(0,w,z,5.61,0,red);
      for(let j=0;j<n;j++){
        const a=u*j,b=a+u,x=a+u*0.5;
        f.panel(a,x-0.461,5.61,7.183,0,red);
        reveal(f,x-0.461,x+0.461,5.61,7.183,{frame:sash,divisions:1,depth:1.28});
        f.panel(x+0.461,b,5.61,7.183,0,red);
        f.ledge(x-0.522,x+0.522,5.522,5.611,-0.218,0.112,honed);
      }
      f.panel(0,w,7.183,9.7,0,red);
    }
  }
  if(h>9.7){
    const b=Math.max(z,9.7);
    f.panel(0,w,b,h,0,m);
    for(let x=0.1;x<w-0.03;x+=0.43)f.ledge(x,x+0.029,b,h,0,0.043,seam);
    f.ledge(0,w,b,b+0.117,-0.154,0.14,seam);
    f.ledge(0,w,h-0.084,h+0.119,-0.179,0.091,seam);
  }
}

export function observatoryLink(f,id,i,z,h){
  if((id===138854&&i===3)||(id===138836&&i===14))return rearPlant(f,z,h);
  const w=f.width;
  if(id===138836 && i>=22){
    if(i===24)vestibule(f);
    else if(i===22||i===26)band(f,0,w,h,0.751,2,i===22);
    else f.panel(0,w,0,12.778,0,steel);
    if(i===22||i===26)parapet(f,h,oxblood);
    return;
  }
  if(id===138836 && i!==12 && i!==14 && i!==13 && i!==15 || w<1.585 || z>h-2.7){
    f.panel(0,w,z,h,0,oxblood);return;
  }
  const n=Math.max(1,Math.round(w/(id===138854?5.847:4.435)));
  const rows=z<1?[1.071,5.612,...(id===138836?[]:[10.417])]:[Math.max(z+0.721,10.417)];
  for(let j=0;j<n;j++){
    const a=w*j/n,b=w*(j+1)/n,r=(b-a)*0.132;
    f.panel(a,a+r,z,h,0,oxblood);
    f.panel(b-r,b,z,h,0,oxblood);
    let u=z;
    for(const t of rows){
      const top=Math.min(h-0.411,t+2.339);
      if(top<t)continue;
      f.panel(a+r,b-r,u,t,0,oxblood);
      reveal(f,a+r,b-r,t,top,{divisions:3,frame:sash,transom:0.724});
      u=top;
    }
    f.panel(a+r,b-r,u,h,0,oxblood);
  }
  parapet(f,h,oxblood,0.055);
}

// ES at 5 Bancroft. The stepped section opens on both sides to a terrace.
export function terrace(){
  group('5 Bancroft / glazed vestibule, stepped terrace and drum garden');
  // The exposed aggregate footpath continues past short planted beds.
  // Leave hard-surface breaks at each building approach.
  for(const [y,ranges] of [[-93.996,[[224.82,232.78],[238.95,248.006],[251.947,264.25],[266.05,268.741],[273.615,278.656]]],
      [-104.37,[[217.962,232.48],[236.618,243.12],[268.738,286.764]]]]){
    const s=y< -100?1:-1;
    for(const [a,b] of ranges){
      B(a,y-0.913,0.136,b,y+0.913,0.191,new M(0x546939,0.0217));
      B(a,y+s*0.903,0.115,b,y+s*1.006,0.227,curb);
      for(const u of [a,b])B(u-0.047,y-0.978,0.144,u+0.046,y+0.988,0.228,curb);
    }
  }
  stair(12);
  block(243.187,-109.179,251.593,-108.921);
  block(251.364,-108.97,257.993,-108.178);
  block(257.917,-109.163,267.119,-108.953);
  block(243.214,-109.068,243.31,-105.36);
  block(266.388,-109.04,266.537,-105.357);
  B(243.219,-109.124,-0.04,266.57,-105.314,0.75,curb);
  const head=wall(251.26,-108.02,257.6,-106.76);
  head.ledge(0,head.width,12.74,13.31,-2.582,0.012,steel);
  sub(head,head.width,0,-2.58).panel(0,head.width,9.68,13.303,0,oxblood);
  for(const x of [0,head.width])head.ledge(x,x+0.074,9.68,13.304,-2.582,0.009,steel);
  const top=wall(243.21,-105.314,266.57,-105.314);
  for(const [a,b] of [[0,9.426],[13.014,14.232],[16.547,23.364]]){
    top.ledge(a,b,0.146,0.693,-0.13,0.118,honed);
    top.ledge(a,b,0.651,0.759,-0.3,0.148,stone);
    block(243.21+a,-105.317,243.21+b,-105.18);
  }
  const y=17.733;
  for(const u of [y-0.717,y+0.717])top.ledge(u-0.038,u+0.038,0.661,2.768,-0.186,-0.108,frame);
  top.ledge(y-0.696,y+0.696,1.059,2.745,-0.192,-0.117,chalk);
  for(const z of [1.356,2.342])top.panel(y-0.696,y+0.696,z,z+0.028,-0.111,sash);
  sign(top,'UNIVERSITY OF TORONTO',y,2.533,1.198,0.091,-0.106,frame);
  sign(top,'EARTH SCIENCES CENTRE',y,1.861,1.209,0.109,-0.106,frame);
  sign(top,'5 BANCROFT AVENUE',y,1.163,1.012,0.079,-0.106,frame);
  postLamp(257.174,-103.728);
  sortingBin(251.667,-103.481);
  for(const [a,b,r] of [[274.56,-104.855,0.646],[269.87,-104.214,0.515],[284.46,-105.046,0.69]]){
    granite(new V(a,b,0.142),new V(r,r*0.782,r*0.687),0x947b6e,7);
    block(a-0.384,b-0.24,a+0.384,b+0.24);
  }
  for(const x of [246.27,249.15]){
    B(x-0.49,-106.56,1.399,x+0.49,-105.921,1.493,curb);
    B(x-0.157,-106.446,0.754,x+0.157,-106.12,1.441,honed);
    for(const t of [-0.83,0.83]){
      B(x+t-0.15,-106.698,1.079,x+t+0.15,-105.786,1.162,curb);
      B(x+t-0.111,-106.47,0.74,x+t+0.111,-106.1,1.08,honed);
    }
    block(x-0.983,-106.711,x+0.989,-105.78);
  }
  const path=wall(259.731,-105.141,266.901,-105.141);
  for(const d of [0,1.282]){
    rail(path,0,path.width,0.75,0.156,d,sash,10);
    block(259.713,-105.161+d,266.89,-105.12+d);
  }
  rail(path,-2.261,0,0.75,0.75,1.282,sash,3);
  B(257.472,-105.438,0.087,259.749,-103.852,0.749,stone);
  quad(path.at(0,0.75),path.at(path.width,0.156),path.at(path.width,0.156,1.282),path.at(0,0.75,1.282),stone);
  for(const d of [0,1.282])quad(path.at(0,0.75,d),path.at(path.width,0.156,d),path.at(path.width,0,d),path.at(0,0,d),curb);
}
