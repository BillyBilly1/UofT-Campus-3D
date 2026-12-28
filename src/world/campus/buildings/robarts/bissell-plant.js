// North-east plant facade on the Bissell roof, keyed to ERA photo 18.
// The white roof joint ends at the foot of the exposed steel stair.
// Coordinates in the plane of the hexagon, positive depth to Sussex.
import { M, edges, rod, quad, lid, bands, stone, warm, sill, grout, black, bronze, zinc } from './cast.js';
import { boardForm,exposedAggregate } from '../../../../engine/materials/masonry.js';
import { Dice } from '../design.js';

const roof=26.78,cornice=28.979,head=30.41;
const drip=new M(0x746e62,boardForm);
const iron=new M(0x31343a,0.544), steel=new M(0x656566,0.414);
const aluminum=new M(0xc7cccd,0.517);
const rear=new M(0x484848,0.256);
const putty=new M(0xafa9a1,boardForm);
const shadow=new M(0x383534,exposedAggregate);
const white=new M(0xffedc5,1.392);
const sides=[-1,1];

// A broad coping and water marks run across the lintel and turn all
// six corners. Exposed arrises pick up the sky separately from the face.
function coping(w,seed){
  const width=w.width,random=new Dice(seed);
  w.ledge(-0.018,width+0.021,cornice-0.068,head,-0.452,0.133,putty);
  w.ledge(-0.036,width+0.037,cornice-0.084,cornice-0.041,-0.087,0.101,drip);
  w.ledge(-0.028,width+0.034,29.534,29.565,0.108,0.147,drip);
  w.ledge(-0.028,width+0.034,29.573,29.584,0.111,0.146,stone);
  w.ledge(-0.151,width+0.147,head-0.225,head-0.077,-0.072,0.266,sill);
  quad(w.at(width+0.148,head-0.077,0.266),w.at(-0.152,head-0.077,0.266),w.at(-0.051,head+0.107,0.153),w.at(width+0.053,head+0.107,0.153),warm);
  w.ledge(-0.107,width+0.105,head-0.043,head+0.155,-0.262,0.186,zinc);
  const streaks=[0xa09b93,0xa6a099,0x9a958e,0xa9a499,0x8d8a82].map(c=>new M(c,boardForm));
  for(let i=0;i<width*6;i++){
    const x=random.sample(0.012,width-0.056);
    const t=random.sample(0.009,0.054);
    const h=head-0.216;
    const k=h-random.sample(0.16,1.199);
    const d=0.136+(i%5)*0.0007;
    quad(w.at(x+t,k,d),w.at(x,k,d),w.at(x-t*0.53,h,d),w.at(x+2.3*t,h,d),random.pick(streaks));
  }
  const n=Math.round(width/1.616);
  for(let i=1;i<n;i++){
    const x=width*i/n;
    w.panel(x-0.007,x+0.007,cornice-0.062,head-0.222,0.14,drip);
    w.panel(x-0.008,x+0.008,head-0.211,head-0.086,0.269,grout);
    w.ledge(x-0.018,x+0.017,head+0.131,head+0.184,-0.287,0.216,steel);
  }
}

function louver(w,x,z,width,h,n){
  const l=x-width/2,r=x+width/2;
  w.ledge(l-0.054,r+0.055,z-0.048,z+h+0.052,-0.131,0.062,black);
  for(const u of [l,r])w.ledge(u-0.026,u+0.026,z,z+h,0.023,0.164,aluminum);
  for(const y of [z,z+h])w.ledge(l-0.046,r+0.046,y-0.028,y+0.031,0.041,0.164,aluminum);
  for(let j=0;j<n;j++){
    const a=z+j*h/n;
    const b=a+h/n;
    quad(w.at(r,a+0.017,0.163),w.at(l,a+0.017,0.163),w.at(l,b-0.017,0.076),w.at(r,b-0.017,0.076),zinc);
    w.ledge(l,r,a+0.016,a+0.037,0.122,0.173,aluminum);
  }
}

// Recessed return and access platform. Keep the stringer behind the
// nosings and the handrail slightly outside both balcony edges.
function stair(w,x){
  const L=x-1.665,R=x+1.665,v=(u,h,d)=>w.at(x+u,roof+h,d);
  // The two abutments recede into the opening at different angles
  // from the flat face over the large grilles.
  for(const s of sides){
    const at=(d,z)=>w.at(x+s*(1.665+0.988*(d+0.611)),z,d);
    for(const [i,z] of [roof,27.614,28.396].entries()){
      const h=[27.612,28.394,cornice-0.025][i];
      const a=at(0.023,z),b=at(-0.611,z),c=at(-0.611,h),d=at(0.023,h);
      if(s>0)quad(a,b,c,d,stone);
      else quad(d,c,b,a,stone);
      rod(a,b,0.009,grout,4);
    }
    const t=s>0?R:L;
    w.ledge(t-0.046,t+0.048,roof,cornice,-1.472,-0.606,grout);
  }
  w.panel(L,R,roof,cornice,-1.418,shadow);
  w.ledge(L,R,roof,roof+0.043,-1.426,0.09,grout);
  w.ledge(x-2.313,x+2.313,cornice-0.102,cornice-0.042,-1.433,0.131,grout);
  w.ledge(L,R,roof+0.063,roof+0.936,-1.415,-0.405,stone);
  w.ledge(L,R,roof+0.887,roof+1.029,-1.392,-0.371,warm);
  for(const y of [27.141,27.595]){
    w.panel(L+0.018,R-0.018,y,y+0.011,-0.404,grout);
  }
  for(let j=0;j<4;j++){
    const a=x-1.643+0.821*j;
    w.ledge(a,a+0.811,27.813,28.796,-1.31,-0.661,rear);
    for(let k=0;k<13;k++){
      const z=27.83+0.072*k;
      w.ledge(a,a+0.809,z,z+0.027,-0.684,-0.549,black);
    }
  }
  w.ledge(x-0.342,x-0.039,28.555,28.847,-0.597,-0.433,putty);
  w.panel(x-0.304,x-0.062,28.594,28.811,-0.431,new M(0x335249,0.398));
  w.panel(x-0.287,x-0.087,28.727,28.783,-0.43,white);
  const h=0.996,t=0.292,u=0.848;
  w.ledge(x-2.121,x-0.899,roof+h-0.113,roof+h,-0.718,0.386,black);
  for(let i=0;i<6;i++){
    const a=u-t*(i+1),z=roof+(i+1)*h/6;
    w.ledge(x+a,x+a+t+0.022,z-0.041,z,-0.572,0.376,iron);
    w.ledge(x+a+t-0.007,x+a+t+0.029,z-0.072,z,-0.571,0.391,steel);
  }
  for(const d of [0.354,-0.534]){
    const A=v(u,-0.012,d+0.024),B=v(-0.914,h-0.194,d+0.024);
    const C=v(-0.914,h-0.067,d+0.024),D=v(u,0.126,d+0.024),delta=w.n.scale(-0.048);
    quad(A,B,C,D,iron);quad(D.add(delta),C.add(delta),B.add(delta),A.add(delta),iron);
    quad(C,D,D.add(delta),C.add(delta),steel);
    quad(A,A.add(delta),B.add(delta),B,steel);
    for(const [j,k] of [[0,0.147],[3,0.574],[6,h]]){
      const a=u-j*t;
      rod(v(a,k-0.169,d),v(a,k+0.822,d),0.027,iron,6);
    }
    for(const dH of [0.384,0.835]){
      rod(v(u+0.063,dH+0.118,d),v(-0.907,h+dH,d),0.024,iron,6);
      rod(v(-0.907,h+dH,d),v(-2.084,h+dH,d),0.026,iron,6);
    }
    rod(v(-2.046,h-0.127,d),v(-2.046,h+0.861,d),0.029,iron,6);
    const foot=x-2.046;
    // Seat the landing in the angled wall. The steel frame returns
    // beneath the treads to a channel at the foot of the stair.
    w.ledge(foot-0.105,foot+0.092,roof+h-0.177,roof+h-0.109,d-0.056,d+0.052,steel);
    for(const k of [0,1,2,3,4,5]){
      const a=u-t*(k+0.602);
      const b=roof+0.13+k*h/6;
      rod(w.at(a,b,d-0.041),w.at(a,b,d+0.044),0.023,steel,6);
    }
  }
  for(const j of [0,1,2]){
    const a=x-1.957+j*0.432;
    w.ledge(a-0.026,a+0.027,roof+h-0.221,roof+h-0.103,-0.819,0.37,iron);
    rod(w.at(a,roof+h-0.577,-0.411),w.at(a,roof+h-0.152,0.257),0.031,steel,6);
  }
  w.ledge(x+0.641,x+1.159,roof-0.012,roof+0.045,-0.584,0.513,stone);
  for(const d of [0.354,-0.534]){
    w.ledge(x+0.714,x+0.923,roof+0.042,roof+0.075,d-0.069,d+0.069,steel);
    for(const a of [x+0.736,x+0.895])
      rod(w.at(a,roof+0.074,d),w.at(a,roof+0.095,d),0.019,zinc,6);
  }
}

export function plantRoom(pent){
  edges(pent,(w,i)=>{
    const W=w.width,x=W/2;
    coping(w,1673+i);
    const field=(l,r)=>{
      w.ledge(l,r,roof-0.035,cornice-0.058,-0.82,0,stone);
      bands(w,l,r,roof,cornice-0.072,0,0.784);
      w.ledge(l,r,roof-0.02,roof+0.092,-0.118,0.072,grout);
    };
    if(i===1){
      field(0,x-2.291);field(x+2.291,W);
      stair(w,x);
      for(const s of sides)louver(w,x+s*4.531,27.618,2.504,1.136,8);
      louver(w,x-4.103,27.073,0.632,0.288,4);
      for(const s of sides){
        const t=x+s*3.013;
        w.ledge(t-0.056,t+0.054,27.774,27.89,0.021,0.089,steel);
        rod(w.at(t,27.807,0.083),w.at(t,27.807,0.139),0.044,zinc,8);
      }
    }else{
      field(0,W);
      if(i===3)for(const s of sides)louver(w,x+s*2.639,27.417,2.818,1.491,11);
      if(i===5){
        w.ledge(W-2.991,W-1.652,26.849,28.686,0.017,0.087,bronze);
        w.panel(W-2.913,W-1.724,26.939,28.602,0.094,steel);
        w.ledge(W-1.847,W-1.787,27.603,27.931,0.081,0.19,sill);
      }
    }
  });
  lid(pent,head);
}
