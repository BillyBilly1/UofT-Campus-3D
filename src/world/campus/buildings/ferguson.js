// Howard Ferguson Hall. The City's 73 St George designation, attachment
// 13B, separates the five gallery windows from the round entrance and
// the oculus on the east gable. Set the eaves within the campus plan,
// preserving the arcaded path at Wilson and the service way to Morrison.
import { M, block } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { faceBrick } from '../../../engine/materials/masonry.js';
import { X,Y,Z } from '../../../simulation/campus/coordinates.js';
import { hallSteps,stairEdge,stairZ,stairRun } from '../../../simulation/campus/north-walk.js';
import { B, quad, rod, ring, pole, front } from '../core/geometry.js';
import { inscription } from '../../chinatown/buildings/dundas-inscriptions.js';
import { glazing, shopPane, upperPane } from './interiors.js';
import { Dice, place } from './design.js';
import { diningAnnex } from './ferguson-court.js';
import { greatRoom } from './ferguson-room.js';

export const hallStart=507.451;
const { x:east, y:axis, top, steps }=hallSteps;
const south=77.914, north=axis*2-south, eaves=7.683, peak=10.57;
const half=axis-south;
const v=(x,y,z)=>new V(x,y,z);
const pair=[-1,1], pi=Math.PI;
const oak=new M(0x423126,0.0218), black=new M(0x272723,0.156);
const buff=new M(0xb8a17e,faceBrick), brick=new M(0xac9270,faceBrick);
const limestone=new M(0xcabca2,0.0212), warm=new M(0xa79679,0.0212);
const sill=new M(0x98866d,0.0212),rustication=new M(0x9f886b,0.0216);
const sash=new M(0xdbd3bd,0.0218),shadow=new M(0x4f514f,0.214);
const brass=new M(0xb59354,0.574);
const oxide=new M(0x62877e,0.408),roll=new M(0x466962,0.367);
const deck=new M(0x848383,0.0213);
const glass=glazing(shopPane), pane=glazing(upperPane);
const g=0.223;
const level=1.393;
const head=6.499;

function tallLight(x,r,z,h,rows){
  B(x-r-0.137,-0.191,z-0.205,x+r+0.137,0.477,z+0.011,limestone);
  B(x-r-0.178,-0.253,z-0.162,x+r+0.178,0.452,z-0.119,sill);
  B(x-r-0.027,0.037,z,x+r+0.027,0.284,z+0.039,shadow);
  front(x,g,z,2*r,h-z,glass);
  for (let j=-3;j<=3;j++){
    const u=x+j*r/3, rib=Math.abs(j)%3===0;
    const w=rib?0.047:0.014;
    if(rib)B(u-w-0.016,0.116,z,u+w+0.016,0.31,h,shadow);
    B(u-w,rib?0.062:0.18,z,u+w,0.245,h,sash);
    if(rib)B(u-0.014,0.05,z,u+0.014,0.118,h,limestone);
  }
  for(let j=0;j<=rows;j++){
    const a=z+(h-z)*j/rows;
    const rail=j===0||j===rows||j===Math.round(rows/2);
    const w=rail?0.049:0.016;
    B(x-r,rail?0.105:0.174,a-w,x+r,0.263,a+w,sash);
    if(rail) B(x-r,0.103,a-w-0.022,x+r,0.211,a-w,shadow);
  }
  // Recessed oiled-oak lining on the dining room side of the opening.
  for(const s of pair){
    const a=x+s*r;
    B(a-0.061,0.286,z-0.026,a+0.061,0.511,h+0.032,sill);
  }
  B(x-r,0.356,z-0.065,x+r,0.616,z+0.036,warm);
}

function gate(x,r,h){
  for (const s of pair) {
    const mid=x+s*r/2;
    const l=mid-r/2, b=mid+r/2;
    B(l,0.186,top,b,0.28,h,oak);
    B(l+0.075,0.277,top+0.09,b-0.075,0.316,h-0.104,black);
    for (const [lo,hi] of [[top+0.157,top+0.654],[top+0.756,top+1.129],[top+1.27,h-0.143]]){
      for (const t of pair){
        const c=mid+t*r*0.205;
        const w=r*0.179;
        B(c-w,0.149,lo,c+w,0.2,hi,black);
        B(c-w+0.016,0.113,lo+0.023,c+w-0.016,0.189,hi-0.023,oak);
        for(const u of [c-w,c+w]) B(u-0.017,0.087,lo,u+0.017,0.186,hi,sill);
      }
    }
    const a=x+s*0.092;
    B(a-0.042,0.086,top+0.88,a+0.042,0.157,top+1.271,brass);
    pole(a,0.047,top+0.916,top+1.212,0.019,brass,8);
    for (const z of [top+0.922,top+1.206])rod(v(a,0.044,z),v(a,0.127,z),0.019,brass,8);
    B(x+s*r-0.068,0.016,top,x+s*r+0.068,0.289,h,limestone);
  }
  B(x-r-0.096,0.007,h-0.061,x+r+0.096,0.315,h+0.067,limestone);
}

// True masonry spandrels. At the jambs the arch turns back to the
// inner oak casing, leaving a clear sector of glass above the door.
function archedLight(x,r,h,door=false){
  const spring=door?top:level;
  B(x-r,0,0.071,x+r,0.433,spring,rustication);
  if(door)gate(x,r,h);
  else tallLight(x,r,spring,h,7);
  const rng=new Dice(38131+Math.round(633*x));
  const pt=(t,R,d)=>v(x+Math.cos(t)*R,d,h+Math.sin(t)*R);
  const centre=v(x,g,h);
  for(let i=0;i<25;i++){
    const a=i*pi/25,b=(i+1)*pi/25;
    const p=pt(a,r,0),q=pt(b,r,0);
    const u=v(p.x,0,eaves),w=v(q.x,0,eaves),back=Y.scale(0.433);
    quad(q,p,u,w,buff);
    quad(p.add(back),q.add(back),w.add(back),u.add(back),warm);
    quad(p,q,q.add(back),p.add(back),limestone);
    quad(centre,pt(a,r,g),pt(b,r,g),pt(b,r,g),door?pane:glass);
    const outer=r+(i===12?0.462:0.287), d=i===12?-0.173:-0.064;
    const m=i===12?limestone:new M(rng.tint(0xb09270,0.106),0.0212);
    const s=a+0.003,t=b-0.003;
    quad(pt(s,r,d),pt(s,outer,d),pt(t,outer,d),pt(t,r,d),m);
    quad(pt(s,r,d),pt(t,r,d),pt(t,r,0),pt(s,r,0),sill);
    quad(pt(s,outer,0),pt(t,outer,0),pt(t,outer,d),pt(s,outer,d),warm);
    if(i===12){
      for(const [A,C] of [[s,r],[t,outer]]) {
        const R=C===r?outer:r;
        quad(pt(A,C,d),pt(A,C,0),pt(A,R,0),pt(A,R,d),warm);
      }
    }
    for(const [R,d,w] of [[r-0.045,0.127,0.048],[r*0.388,0.145,0.019]])
      rod(pt(a,R,d),pt(b,R,d),w,sash,5);
  }
  for(let j=1;j<=9;j++)rod(pt(j*pi/10,r*0.383,0.152),pt(j*pi/10,r-0.042,0.152),0.018,sash,5);
  for(const s of pair){
    const u=x+s*(r+0.127);
    B(u-0.127,-0.08,top,u+0.127,0.071,h,door?limestone:brick);
    B(u-0.185,-0.113,h-0.118,u+0.185,0.288,h+0.013,limestone);
  }
}

function cornice(w,y=0){
  for(const [z,h,d,m] of [[7.063,0.1,0.129,sill],[7.181,0.188,0.163,limestone],[7.437,0.081,0.277,sill],[7.514,0.137,0.378,limestone],[7.64,0.076,0.411,roll]]){
    B(-d,y-d,z,w+d,y+0.21,z+h,m);
  }
  for(let i=0;i<Math.floor(w/0.256);i++){
    const x=(i+0.5)*w/Math.floor(w/0.256);
    B(x-0.057,y-0.213,7.352,x+0.057,y+0.018,7.457,warm);
  }
}

function courtyard(length){
  const left=0, door=2.582, r=1.146;
  const edge=5.681;
  B(left,0,0.061,door-r,0.433,eaves,buff);
  B(door+r,0,0.061,edge,0.433,eaves,buff);
  archedLight(door,r,3.596,true);
  B(0.729,-0.254,5.061,4.435,0.029,5.72,limestone);
  B(0.811,-0.272,5.119,4.353,-0.248,5.621,sill);
  inscription('HOWARD FERGUSON HALL',0.979,-0.297,5.251,3.206,0.216,oak);
  const apex=v(door,-0.213,6.659);
  for(const s of pair) {
    const u=door+s*1.719;
    B(u-0.143,-0.21,top,u+0.143,0.112,5.237,limestone);
    B(u-0.205,-0.263,top,u+0.205,0.014,top+0.288,sill);
    const p=v(door+s*2.041,-0.213,5.763);
    rod(p,apex,0.124,limestone,6);
    rod(p.add(Z.scale(0.093)),apex.add(Z.scale(0.093)),0.048,oxide,6);
  }
  const a=v(door-2.017,-0.203,5.741),b=v(door+2.017,-0.203,5.741);
  quad(a,b,apex,apex,buff);
  B(door-2.099,-0.284,5.68,door+2.099,0.107,5.793,warm);
  B(door-1.529,-0.729,0.479,door+1.529,0.233,top,limestone);
  const pitch=(length-edge)/5, halfGlass=1.239;
  const rng=new Dice(18226);
  for(let i=0;i<5;i++){
    const x=edge+pitch*(i+0.5);
    const l=x-halfGlass,b=x+halfGlass;
    B(edge+i*pitch,0,0.071,l,0.433,eaves,buff);
    B(b,0,0.071,edge+(i+1)*pitch,0.433,eaves,buff);
    B(l,0,0.071,b,0.433,level,buff);
    B(l,0,head,b,0.433,eaves,buff);
    tallLight(x,halfGlass,level,head,10);
    for(let j=-10;j<=10;j++){
      const u=x+j*0.138;
      B(u-0.064,-0.051,head+0.074,u+0.064,0.012,head+0.366,new M(rng.tint(0xae9271,0.128),0.0212));
    }
    B(x-0.123,-0.093,head-0.012,x+0.123,0.059,head+0.481,limestone);
    B(l-0.234,-0.105,head-0.013,b+0.234,0.074,head+0.095,limestone);
  }
  for (const [a,b] of [[0,door-r],[door+r,length]]){
    B(a,-0.078,0.129,b,0.025,1.004,rustication);
    B(a,-0.163,0.965,b,0.122,1.087,warm);
  }
  for(let i=0;i<=5;i++){
    const u=i<5?edge+i*pitch:length-0.519;
    B(u-0.486,-0.152,0.244,u+0.486,0.078,7.076,brick);
    for(const z of [1.037,6.653,6.948]){
      B(u-0.554,-0.198,z,u+0.554,-0.027,z+0.139,limestone);
    }
    if(i===0||i===5){
      const x=u+(i===0?-0.541:0.515);
      pole(x,-0.22,0.814,7.619,0.059,roll,7);
      for(let z=1;z<7.6;z+=1.287)pole(x,-0.22,z,z+0.053,0.082,oxide,8);
      rod(v(x,-0.22,0.86),v(x,-0.516,0.761),0.058,oxide,7);
    }
  }
  cornice(length);
}

// East wall. A round opening passes through the pediment. The outer
// edge of each sector meets a square to keep every corner masonry.
function oculus(){
  const z=8.963,r=0.626,u=0.885;
  const c=v(half,0,z);
  const at=(a,r,d)=>c.add(v(Math.cos(a)*r,d,Math.sin(a)*r));
  const outer=a=>at(a,u/Math.max(Math.abs(Math.sin(a)),Math.abs(Math.cos(a))),0);
  for(let i=0;i<40;i++){
    const a=i*pi/20,b=(i+1)*pi/20;
    const p=at(a,r,0),q=at(b,r,0),A=outer(a),B=outer(b);
    quad(p,A,B,q,buff);
    quad(p,q,at(b,r,0.254),at(a,r,0.254),sill);
    quad(c.add(Y.scale(0.248)),at(a,r,0.248),at(b,r,0.248),at(b,r,0.248),pane);
    quad(at(a+0.006,r,-0.116),at(a+0.006,r+0.176,-0.116),at(b-0.006,r+0.176,-0.116),at(b-0.006,r,-0.116),i%3?limestone:warm);
    if(i%5===0)rod(at(a,0.181,0.19),at(a,r,0.19),0.021,sash,6);
  }
  for (const [R,d,thickness,m] of [[r+0.19,-0.078,0.041,limestone],[r,-0.094,0.053,warm],[r-0.047,0.142,0.048,sash],[0.177,0.178,0.023,sash]])
    ring(c.add(Y.scale(d)),X,Z,R,thickness,m,36);
  const top=x=>v(x,0,eaves+(peak-eaves)*(1-Math.abs(x-half)/half));
  const a=half-u,b=half+u;
  for(const [l,t] of [[0,a],[b,half*2]]){
    quad(v(l,0,eaves),v(t,0,eaves),top(t),top(l),buff);
  }
  front(half,0,eaves,u*2,z-u-eaves,buff);
  for(const [l,t] of [[a,half],[half,b]])quad(v(l,0,z+u),v(t,0,z+u),top(t),top(l),buff);
  front(half,0.723,z-0.825,1.79,1.66,new M(0x4a4134,0.167));
  for(const s of pair) {
    const p=top(half+s*(half+0.43)),q=top(half);
    for(const [d,h,r,m] of [[-0.184,-0.117,0.146,limestone],[-0.326,-0.052,0.099,warm],[-0.416,0.074,0.064,oxide]]){
      const step=v(0,d,h);
      rod(p.add(step),q.add(step),r,m,6);
    }
    for(let i=0;i<23;i++){
      const u=(i+0.75)/23,x=half+s*half*u,h=top(x).z;
      B(x-0.057,-0.191,h-0.302,x+0.057,0.078,h-0.145,sill);
    }
  }
}

function eastFront(){
  let left=0;
  for(const [c,r] of [[2.158,0.973],[half,1.298],[half*2-2.158,0.973]]){
    B(left,0,0.064,c-r,0.433,eaves,buff);
    archedLight(c,r,c===half?3.838:5.142,c===half);
    left=c+r;
  }
  B(left,0,0.064,half*2,0.433,eaves,buff);
  for (const s of pair) {
    for(const u of [1.974,half-0.417]){
      const x=half+s*u;
      B(x-0.313,-0.194,0.106,x+0.313,0.074,7.089,brick);
      B(x-0.356,-0.237,0.148,x+0.356,-0.076,0.742,rustication);
      for (const z of [0.691,1.043,6.593,6.858]){
        B(x-0.391,-0.254,z,x+0.391,0.174,z+0.146,limestone);
      }
    }
    const x=half+s*3.662;
    B(x-2.291,-0.081,0.08,x+2.291,0.14,1.027,rustication);
    B(x-2.291,-0.181,0.991,x+2.291,0.21,1.102,limestone);
    const h=half+s*1.667;
    B(h-0.126,-0.286,2.831,h+0.126,0.014,3.354,shadow);
    B(h-0.097,-0.315,2.869,h+0.097,-0.297,3.289,new M(0xf4d69a,1.364));
    for(let k=-1;k<=1;k++)B(h+k*0.093-0.009,-0.326,2.83,h+k*0.093+0.009,-0.246,3.316,black);
  }
  for(let i=0;i<steps;i++){
    const j=steps-i-1;
    const a=-stairEdge(hallSteps,j);
    const z=stairZ(hallSteps,j);
    B(half-1.764,a,0.111,half+1.764,0.246,z,warm);
    B(half-1.777,a-0.029,z-0.041,half+1.777,a+0.161,z+0.007,limestone);
    if(i===steps-1||!i)for(const s of pair)pole(half+s*1.572,a+0.144,z,z+0.863,0.026,black,8);
  }
  for(const s of pair){
    const x=half+s*1.572;
    const a=v(x,-stairRun(hallSteps)+0.144,stairZ(hallSteps,steps-1)+0.863);
    const b=v(x,-hallSteps.landing+0.144,top+0.863);
    rod(a,b,0.031,black,8);
    rod(b,v(x,-0.171,b.z),0.031,black,8);
  }
  cornice(half*2);
  oculus();
}

function copperRoof(rng){
  const a=hallStart-0.146,b=east+0.509;
  const run=half+0.429;
  const low=eaves-0.429*(peak-eaves)/half+0.099;
  for(const side of pair){
    const y=axis+side*run;
    const pitch=(x,t,h=0)=>v(x,y+(axis-y)*t,low+(peak+0.107-low)*t+h);
    const n=61;
    for(let i=0;i<n;i++){
      const l=a+(b-a)*i/n,r=a+(b-a)*(i+1)/n;
      const m=new M(rng.tint(side<0?0x79a499:0x739a93,0.054),0.392);
      const [x,u]=side<0?[l,r]:[r,l];
      quad(pitch(x,0),pitch(u,0),pitch(u,1),pitch(x,1),m);
      quad(pitch(u,0),pitch(x,0),pitch(x,0,-0.107),pitch(u,0,-0.107),roll);
      for(const k of [0.287,0.658]){
        quad(pitch(x,k,0.007),pitch(u,k,0.007),pitch(u,k+0.003,0.005),pitch(x,k+0.003,0.005),oxide);
      }
      rod(pitch(l,0,0.023),pitch(l,1,0.023),i===0?0.06:0.027,oxide,5);
    }
    rod(pitch(b,0),pitch(b,1),0.073,roll,6);
    rod(pitch(a,0,-0.043),pitch(b,0,-0.043),0.087,oxide,8);
    const [x,u]=side<0?[a,b]:[b,a];
    quad(pitch(x,0,-0.065),pitch(x,1,-0.065),pitch(u,1,-0.065),pitch(u,0,-0.065),sill);
  }
  rod(v(a,axis,peak+0.141),v(b,axis,peak+0.141),0.112,oxide,8);
  for(let i=0;i<14;i++){
    const x=a+(i+0.3)*2.461;
    rod(v(x,axis,peak+0.14),v(x+0.061,axis,peak+0.14),0.131,roll,8);
  }
}

export function ferguson(){
  const width=east-hallStart;
  // The adjacent dormitory has the taller roof. Its return is visible
  // along the west end of the copper ridge.
  B(hallStart-0.149,south,0.084,hallStart+0.027,north,7.961,buff);
  const A=v(hallStart,south-0.217,8.049),C=v(hallStart,south+1.492,11.417);
  const D=v(hallStart,north-1.497,11.417),E=v(hallStart,north+0.216,8.049);
  quad(E,D,C,A,brick);
  B(hallStart-0.143,south,7.907,hallStart+0.021,north,8.071,warm);
  rod(C,D,0.089,oxide,6);
  for(const [a,b] of [[A,C],[D,E]])rod(a,b,0.069,oxide,6);
  place(v(hallStart,south,0),X,()=>courtyard(width));
  place(v(east,south,0),Y,eastFront);
  B(hallStart,south,0.018,east,north,top,sill);
  copperRoof(new Dice(8305));
  diningAnnex(hallStart,north,eaves);
  greatRoom(hallStart,east,south,north,top,eaves);
  block(hallStart-0.023,south,east,north+0.71);
  for(const s of pair)block(east,axis+1.572*s-0.035,east+stairRun(hallSteps),axis+1.572*s+0.035);
}
