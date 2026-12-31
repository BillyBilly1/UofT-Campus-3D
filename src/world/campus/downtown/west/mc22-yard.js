// The height recorded in 2023 is almost constant across the terraces
// while McCaul climbs to the north. Preserve the measured riser run at
// each court relative to its local public walk. The floors overhang
// these two storeys. An unbroken box would erase the garage recess.
import {M,B,v,X,Y,Z,tri,quad,beam,rod,rodZ,group,place,span,frame,div,text,pi,panel,
  ivory,black,zinc,ash,brass,alloy} from './craft.js';
import {masonry,panelDoor} from './square-kit.js';
import * as k from './mc22-kit.js';
import {court22,level22,livingColumns,drive22,apt22Point,apt22Local} from './mc22-plan.js';
import {mc22Cut} from './mc22-cut.js';
const concrete=new M(0xb5aea5,.0213),oak=new M(0x857764,.0218),soil=new M(0x443329,.0213),red=new M(0xc24a31,.436),
  white=new M(0xd8dad8,.451),smoke=new M(0x3e4952,-7.346),gray=new M(0x504c45,.0218);
function hedge(a,b,y,z){
  const n=Math.ceil((b-a)/.094);
  for(let j=0;j<n;j++){
    const x=div(j,n,a,b),t=y+.081*Math.cos(31*j),h=.175+.078*Math.sin(17*j);
    const u=v(x,t,z),m=v(x+.037,t,h+z),cap=v(x,t+.104,h+z+.021);
    for(let c=0;c<5;c++){
      const r=2*pi*c/5,p=m.add(v(.115*Math.cos(r),.122*Math.sin(r),.045*Math.cos(r+j)));
      const v2=m.add(v(.125*Math.cos(r+1.257),.129*Math.sin(r+1.257),.017*Math.sin(r+j)));
      tri(p,v2,cap,c%4?k.fir:k.leaf);tri(u,v2,p,c%2?k.fir:k.leaf);
    }
  }
}
function platform(s,i){
  const {l,r,t,d,a,b,toe,p,h,n}=s,z=level22(s);
  // Form the landing either side of each opening. Match nosing positions
  // to grade22 instead of projecting a proxy slope over the stair.
  for(const [u,q] of [[l,a],[b,r]]){
    B(u,t,.031,q,d+.111,z-.067,k.stone);
    B(u,t,z-.072,q,d+.13,z,concrete);
    if(q-u>.143){
      B(u,t-.066,.092,q,t+.128,z+.429,k.buff);
      B(u-.001,t-.086,z+.415,q+.014,t+.152,z+.496,concrete);
      if(q-u>.6)k.rails(u+.046,t+.009,q-.062,t+.009,z+.465,z+1.126,k.wire);
    }
  }
  B(a,toe-.536,.092,b,toe+.002,.215,concrete);
  B(a,toe+p*n,.044,b,d+.126,z,k.buff);
  for(let j=0;j<n;j++){
    const u=toe+j*p,v=toe+p*(j+1),g=.215+(j+1)*h;
    B(a,u,.072,b,v,g-.026,concrete);
    B(a-.006,u-.002,g-.031,b+.005,v,g,j%2?k.stone:concrete);
    B(a+.022,u+.044,g-.002,b-.021,u+.06,g+.004,k.leadSheet);
  }
  for(const x of [a,b]){
    const u=v(x,toe+.036,.215+h+.862),q=v(x,toe+(n-1)*p+.047,z+.862);
    rod(u,q,.026,k.wire,8);
    rod(q,q.add(Y.scale(.286)),.026,k.wire,8);
    for(const j of [0,n-1]){
      const t=j?toe+j*p+.047:toe+.036,m=.215+(j+1)*h;
      rodZ(x,t,m-.064,m+.874,.024,k.wire,7);
      B(x-.037,t-.043,m-.012,x+.045,t+.043,m+.068,k.wire);
    }
  }
  for(const x of [l,r]){
    B(x-.064,t-.049,.028,x+.047,d,z+.341,k.buff);
    B(x-.081,t-.059,z+.302,x+.066,d+.012,z+.386,concrete);
    if(i===0||x===r)k.rails(x,t+.087,x,d-.054,z+.362,z+1.103,k.dark);
  }
  if(r-b>3){
    B(b+.077,t+.101,z,r-.065,t+.724,z+.399,k.stone);
    B(b+.115,t+.175,z+.39,r-.115,t+.68,z+.417,soil);
    hedge(b+.171,r-.12,t+.297,z+.405);hedge(b+.206,r-.104,t+.574,z+.404);
  }
  for(let x=a+.144;x<r-.042;x+=.746){
    const start=x<b?toe+p*n:t+.727;
    B(x,start,z-.017,x+.006,d-.054,z+.002,k.mineral);
  }
}
function stoop(s,i){
  const {l,r,d,t,a,b,toe,p,n}=s,z=level22(s),x=(a+b)*.5;
  platform(s,i);
  const half=i===3?.587:i===0?.704:.824;
  const u=x-half,q=x+half,top=z+2.202;
  const openings=[[u,q,z-.014,top],[u-.037,q+.006,4.261,5.868]];
  // First red lower lights and the long west gallery behind the columns.
  if(i===0)openings.push([2.643,4.267,z+.736,z+2.14],[2.654,4.252,4.196,5.856]);
  if(i===1)openings.push([14.887,17.618,z+.568,z+2.192],[14.911,17.627,4.291,5.856],[22.18,24.246,z+.718,z+2.193],[22.177,24.25,4.163,5.869]);
  if(i===2)openings.push([27.206,29.714,z+.776,z+2.111],[27.222,29.703,4.337,5.787],[35.213,37.675,z+.707,z+2.073],[35.218,37.667,4.312,5.81]);
  if(i===3)openings.push([41.673,44.023,z+.764,z+2.105],[41.669,44.036,4.371,5.833]);
  masonry(l,r,d,d+.261,.063,k.far,i===0?k.red:k.course,openings);
  B(l,d-.056,3.659,r,d+.101,3.708,k.deep);
  for(const [j,[a,b,z,h]]of openings.entries()){
    if(j===0)continue;
    k.pair(a,b,d,z,h,j+i*3,false,.683,true);
  }
  const c=(u+q)*.5;
  frame(u-.022,q+.019,d+.014,z-.012,top+.017,.071,.179,k.dark);
  panel(u,q,d+.883,z-.027,top+.033,k.room);
  B(u-.018,d+.124,z-.087,q+.019,d+.904,z+.022,k.stone);
  B(u-.033,d+.121,top-.027,q+.044,d+.899,top+.057,k.mineral);
  for(const x of [u,q])B(x-.016,d+.149,z,x+.018,d+.903,top,k.deep);
  B(u+.088,d+.794,z+.936,q-.079,d+.861,z+.974,k.post);
  B(u+.069,d+.523,top-.079,q-.047,d+.687,top-.041,k.glow);
  for(const [l,r]of [[u,c],[c,q]]){
    B(l,d+.05,z+.036,r,d+.164,z+.314,gray);
    frame(l+.033,r-.037,d+.049,z+.249,top-.04,.047,.13,k.wire);
    panel(l+.063,r-.049,d+.121,z+.304,top-.088,smoke);
    const xp=c+(c===l?.117:-.117);
    rodZ(xp,d-.089,z+.99,z+1.536,.018,alloy,7);
    for(const g of [.993,1.498])rod(v(xp,d-.089,z+g),v(xp,d+.091,z+g),.017,alloy,6);
  }
  B(u-.157,d-.166,top+.041,q+.142,d+.107,top+.132,k.dark);
  B(q+.083,d-.036,z+1.03,q+.229,d+.078,z+1.273,k.wire);
  for(let j=0;j<4;j++)B(q+.112,d-.053,z+1.08+j*.038,q+.184,d-.034,z+1.097+j*.038,k.post);
  B(u-.144,d-.218,top+.147,u+.117,d+.062,top+.241,k.wire);
  B(u-.119,d-.19,top+.123,u+.088,d-.064,top+.146,k.glow);
  if(!i){
    // The short-sided gate and infilled timbers are visible from the
    // return at number 14. Keep the end of the staircase open.
    const y=toe+p*n+.197;
    for(const [l,r]of [[u-.026,c-.02],[c+.02,q+.016]]){
      B(l,y,z+.137,r,y+.061,z+.212,gray);
      B(l,y,z+.896,r,y+.081,z+.942,k.wire);
      for(let j=0;j<7;j++){
        const x=div(j,7,l,r),u=div(j+1,7,l,r);
        B(x+.003,y+.041,z+.161,u-.003,y+.079,z+.925,j%3?oak:gray);
      }
      B(l,y-.019,z+.923,r,y+.095,z+.967,k.wire);
    }
    B(c-.178,y-.024,z+.631,c+.232,y+.022,z+.825,k.white);
    B(c-.104,y-.033,z+.712,c+.11,y-.024,z+.771,red);
  }
}
function garage(){
  const [x1,y1,x2,y2]=mc22Cut;
  // Keep the cut rectangle exact at the four corners. The lattice is
  // in world XY, so the game never sees a rotated hairline at this pit.
  const x3=698.134,steps=[x1,692.539,693.477,695.419,696.481,x2,x3];
  const h=(x,y)=>drive22(x,y),p=(x,y,z=h(x,y))=>v(...apt22Local(x,y),z);
  for(let j=1;j<steps.length;j++){
    const a=steps[j-1],b=steps[j];
    quad(p(a,y1),p(b,y1),p(b,y2),p(a,y2),k.mineral);
    for(const y of [y1,y2]){
      const l=p(a,y),r=p(b,y);
      quad(l,r,p(b,y,-.68),p(a,y,-.68),k.mineral);
      for(let z=0;z<3;z++){
        const u=div(z,3,a,b),d=div(z+1,3,a,b);
        const i=y===y1?y+.143:y-.149,m=y===y1?y+.159:y-.165;
        quad(p(u,i,h(u,i)+.005),p(d,i,h(d,i)+.005),p(d,m,h(d,m)+.005),p(u,m,h(u,m)+.005),k.stone);
      }
    }
    if(j<steps.length-1){
      const x=b;
      quad(p(x,y1,h(x,y1)+.004),p(x+.014,y1,h(x+.014,y1)+.004),
        p(x+.014,y2,h(x+.014,y2)+.004),p(x,y2,h(x,y2)+.004),k.stone);
    }
  }
  for(const x of [x1,x2,x3])quad(p(x,y1),p(x,y2),p(x,y2,-.424),p(x,y1,-.424),k.mineral);
  const l=6.841,r=13.132;
  B(l,.835,-.382,r,1.076,3.241,k.dark);
  B(l,.863,3.13,r,1.134,k.far,k.red);
  B(l,.097,3.376,r,1.101,3.749,k.stone);
  B(l,.166,3.748,r,1.151,4.04,k.wire);
  B(l+.167,.018,3.489,r-.215,.137,3.615,k.post);
  for(let j=0;j<28;j++){
    const z=-.041+.1151*j;
    B(l+.119,.794,z,r-.089,.872,z+.101,j%5?k.mid:k.post);
  }
  for(let j=0;j<8;j++){
    const u=div(j,8,l+.364,r-.194);
    B(u,.782,2.071,u+.487,.849,2.358,k.dark);
    panel(u+.013,u+.464,.778,2.094,2.329,k.panes[4]);
  }
  for(const x of [l+.046,r-.042]){
    B(x-.072,.676,-.159,x+.074,.991,3.29,k.wire);
    B(x-.061,.657,.164,x+.061,.695,.75,k.wheatLight);
    B(x-.061,.656,.978,x+.061,.697,1.461,k.wheatLight);
  }
  B(l,.737,4.073,r,1.11,6.65,k.red);
  k.vent(8.603,.726,4.327,2.699,1.577,true);
  k.vent(11.768,.726,4.331,2.374,1.574,true);
  for(const x of [6.789,13.22]){
    B(x-.104,-4.194,-.314,x+.123,.976,1.233,k.buff);
    B(x-.143,-4.213,1.213,x+.16,.855,1.332,k.biscuit);
    k.rails(x,-3.958,x,-.253,1.308,2.308,k.wire);
    for(let i=0;i<5;i++)B(x-.154,-4.229,.317+.18*i,x+.158,-4.204,.395+.18*i,i%2?k.wire:k.wheat);
  }
}
function structure(){
  for(const [x,t,w,d] of livingColumns){
    const m=x>27?k.stone:k.cap;
    B(x-w/2,t-d*.5,.094,x+w/2,t+d*.5,k.far,m);
    B(x-w*.523,t-d*.531,5.784,x+w*.525,t+d*.504,k.far,k.post);
    B(x-w/2-.013,t-d*.5-.012,k.far-.341,x+w/2+.013,t+d*.5+.022,k.far-.271,k.wire);
    B(x-w/2-.027,t-d*.5-.021,1.24,x+w/2+.021,t+d*.5+.014,1.337,k.stone);
  }
  B(25.708,-.626,.12,25.868,.887,k.far,k.red);
  B(38.955,-.647,.119,39.021,-.563,k.far,k.red);
  for(const [a,b,t0,t1]of [[-.361,25.879,-.124,.951],[25.877,56.965,-1.596,-.511]]){
    B(a,t0,6.477,b,t1,k.far+.027,k.buff);
    const n=Math.ceil((b-a)/.418);
    for(let j=1;j<n;j++){
      const u=div(j,n,a,b);
      B(u-.006,t0+.072,6.461,u+.004,t1,6.482,k.leadSheet);
    }
    for(let i=0;i<4;i++){
      const u=div(i+.561,4,a,b),t=div(.57,1,t0,t1);
      rodZ(u,t,6.446,6.48,.136,k.mid,11);
      rodZ(u,t,6.424,6.45,.118,k.glow,11);
    }
  }
}
function lobby(){
  const t=-.635;
  const l=45.942,r=56.871;
  const holes=[[46.46,48.139,.221,2.881],[48.685,50.63,.592,2.884],[51.71,53.962,.693,2.91],[54.512,56.182,.717,2.916]];
  const upper=holes.map(([l,r])=>[l,r,3.851,5.819]);
  masonry(l,r,t,t+.214,.066,k.far,k.red,holes.concat(upper));
  for(const [i,[l,r,z,h]]of holes.concat(upper).entries()){
    if(i)k.pair(l,r,t,z,h,19+i,false,1.114,i>1);
    else{
      frame(l,r,t+.014,z,h,.061,.201,k.wire);
      for(let j=0;j<2;j++){
        const a=div(j,2,l,r),b=div(j+1,2,l,r);
        frame(a+.035,b-.031,t+.073,z+.027,h-.082,.051,.114,k.dark);
        panel(a+.052,b-.051,t+.136,z+.069,h-.091,k.panes[2]);
        B(a+.024,t+.039,z+.079,b-.03,t+.129,z+.257,k.wire);
        B(a+.063,t+.023,1.347,b-.038,t+.129,1.392,k.wire);
      }
      B(l-.026,t+1.441,.116,r+.154,t+1.556,h+.071,k.room);
      for(const x of [l,r])B(x-.033,t+.172,z-.017,x+.029,t+1.54,h+.031,k.deep);
      B(l-.019,t+.126,h-.022,r+.019,t+1.52,h+.066,k.stone);
      B(l+.143,t+.421,h-.133,r-.124,t+.532,h-.071,k.glow);
      B(l-.038,t,.074,r+.044,t+1.461,z+.026,k.stone);
      B(l-.465,-2.385,3.007,r+.604,t+.112,3.221,k.wire);
      B(l-.505,-2.433,3.172,r+.61,-2.34,3.271,k.mid);
      for(const x of [l+.169,r-.186])rodZ(x,-2.02,2.98,3.028,.122,k.glow,12);
      text('22',l+.421,-2.451,3.147,.287,.148,k.white);
    }
  }
  B(l,-1.52,.112,r,t+.262,.215,k.stone);
  B(45.984,-3.508,.085,48.226,-1.508,.215,concrete);
}
function gardenFace(a,b,openings,doors,material){
  span(a,b,w=>{
    const windows=[];
    for(const x of openings){
      const wide=doors.some(u=>Math.abs(x-u)<1.649);
      if(!wide)windows.push([x-.841,x+.836,1.216,2.649]);
      windows.push([x-.844,x+.846,4.128,5.775]);
    }
    for(const u of doors)windows.push([u-.564,u+.567,.178,2.554]);
    masonry(0,w,.011,.25,.041,k.far,material,windows);
    B(0,-.017,3.411,w,.244,3.593,k.deep);
    B(0,-.018,6.439,w,.259,k.far,k.buff);
    for(const [i,[l,r,z,h]]of windows.entries()){
      if(z>.341)k.pair(l,r,.014,z,h,31+i,true,.833);
      else panelDoor(l,r,.063,z,h,k.wire,k.mid,false,'light');
    }
  });
}
function garden(){
  gardenFace([56.872,-.65],[56.871,30.987],[1.737,5.34,8.677,12.233,15.84,18.119,21.34,25.832,29.34],[8.719,25.917],k.red);
  gardenFace([56.871,30.991],[42.979,31.006],[1.854,4.812,7.318,10.206,12.658],[4.844],k.course);
  gardenFace([42.979,31.006],[42.934,21.857],[1.824,5.513,7.87],[5.542],k.red);
  B(43.028,18.743,.072,43.18,21.944,k.far,k.red);
  gardenFace([43.158,18.873],[32.753,18.891],[1.969,5.334,8.552],[5.369],k.course);
  B(32.621,18.811,.071,32.767,20.032,k.far,k.deep);
  gardenFace([32.735,20.015],[26.078,20.014],[1.287,5.011],[],k.ochre);
  B(26.062,18.919,.086,26.22,20.034,k.far,k.deep);
  gardenFace([26.052,18.94],[6.572,19.022],[1.734,4.759,7.943,10.642,14.213,17.866],[1.79,10.866],k.red);
  gardenFace([6.575,19.018],[6.58,10.518],[1.658,4.316,6.72],[6.689],k.course);
  B(-.383,10.398,.074,6.586,10.591,k.far,k.red);
  B(-.383,.887,.074,-.153,10.511,k.far,k.red);
}
export function mc22Yard(){
  k.section('lifted McCaul terraces and six-riser south entrance',()=>court22.forEach(stoop));
  k.section('garage drive, recessed doors and tall return piers',()=>{garage();structure();lobby()});
  k.section('lower garden, service bays and Stephanie doors',garden);
}
