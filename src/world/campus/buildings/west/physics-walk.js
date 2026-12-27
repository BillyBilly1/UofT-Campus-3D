import { M,V,B,block,group,quad,rod,pole,frame,steel,black,wall,sign,grille,stone,chalk,rail } from './details.js';
import { emitter } from '../design.js';
import { serviceGrade,walkGrade,cutting } from '../../../../simulation/campus/west.js';

const iron=new M(0x29282a,0.378), granite=new M(0x847f73,0.0212),
  kerb=new M(0xb1a99d,0.0214),dark=new M(0x676360,0.0213),
  pavers=new M(0xa19787,0.0224),yellow=new M(0xe1b226,0.26),
  beam=new M(0x4a4641,0.42), white=new M(0xdadad6,0.29), glow=new M(0xffe4c1,1.61);

export function barrier(x,y,u,v,base,high,colour=iron){
  const a=new V(x,y,base),edge=new V(u-x,v-y,high-base),n=Math.ceil(edge.len()/0.139);
  for(const z of [0.133,1.124]){
    const p=a.add(new V(0,0,z));
    rod(p,p.add(edge),0.039,colour,7);
  }
  for(let i=0;i<=n;i++){
    const p=a.add(edge.scale(i/n)),r=i%11===0||i===n?0.029:0.011;
    rod(p.add(new V(0,0,r===0.029?-0.041:0.134)),p.add(new V(0,0,1.127)),r,colour,4);
  }
  block(Math.min(x,u)-0.037,Math.min(y,v)-0.037,Math.max(x,u)+0.037,Math.max(y,v)+0.037);
}

// The ramp is open to the air at the side of the little bridge. Its
// surface falls below the ground mesh on the approach to the shutter.
function sunkenDrive(){
  const {west:x,east:u,north:b,south:a}=cutting;
  const p=(x,y,z=0)=>new V(x,y,serviceGrade(y)+z);
  for(const [v,w] of [[a,-149.366],[-149.366,b]]){
    quad(p(x,v),p(u,v),p(u,w),p(x,w),dark);
    for(const l of [x+0.096,u-0.287]){
      quad(p(l,v,0.011),p(l+0.192,v,0.011),p(l+0.192,w,0.011),p(l,w,0.011),yellow);
    }
    if(v===a)for(let j=0;j<34;j++){
      const r=a+0.461+j*0.886;
      quad(p(u-1.022,r,0.017),p(u-0.922,r,0.017),p(u-0.278,r+0.544,0.017),p(u-0.378,r+0.544,0.017),yellow);
    }
  }
  const low=serviceGrade(b),end=wall(u,b,x,b);
  B(x-0.216,a,low-0.031,x+0.021,b,0.467,kerb);
  B(u-0.045,a,low-0.027,u+0.256,b,0.411,kerb);
  B(u-0.017,a,0.407,u+0.295,b,0.486,granite);
  B(x-0.024,b-0.174,low-0.004,u+0.026,b+0.434,0.438,granite);
  end.ledge(0.462,5.129,low+0.009,0.114,0.171,0.245,iron);
  for(let i=0;i<18;i++)end.panel(0.534,5.057,low+0.053+i*0.141,low+0.175+i*0.141,0.259,beam);
  end.ledge(0.32,5.267,0.097,0.338,0.021,0.894,kerb);
  // Suspended warning stripe above the garage threshold, clear of the walk.
  for(let j=0;j<19;j++)end.ledge(0.611+j*0.23,0.84+j*0.23,-0.584,-0.375,1.732,1.872,j%2?iron:yellow);
  for(const x of [0.827,4.762])rod(end.at(x,-0.379,1.812),end.at(x,0.17,0.363),0.025,steel);
  for(let i=0;i<6;i++){
    const y=-148.68+i*0.082;
    B(391.404,y,low+0.001,396.308,y+0.061,low+0.018,iron);
  }
  for(const y of [-147.86,-153.421,-158.987,-164.553]){
    const z=serviceGrade(y);
    B(396.448,y-0.145,z+0.718,396.704,y+0.145,z+1.027,beam);
    B(396.44,y-0.104,z+0.827,396.478,y+0.106,z+0.946,glow);
    emitter(new V(396.263,y,z+0.844),4.79,2.223,0xffdaac,2);
  }
  for(const x of [391.137,396.612])block(x-0.091,a,x+0.084,b);
  block(391.049,b-0.32,396.764,b+0.144);
  barrier(u-0.073,-178.211,u-0.073,b,0.475,0.475);
  barrier(x,b,u,b,0.425,0.425);
  for(const x of [391.821,396.116]){
    pole(x,-180.211,0.124,1.019,0.178,steel);
    for(const h of [0.379,0.836])pole(x,-180.211,h,h+0.046,0.183,iron);
    block(x-0.178,-180.382,x+0.178,-180.021);
  }
  // North door and the cantilevered steel landing of Astronomy.
  const f=wall(396.653,-146.696,396.653,-145.106);
  f.ledge(0,1.59,2.554,5.192,-0.341,0.113,kerb);
  f.ledge(0.146,1.447,2.635,5.09,0.076,0.138,white);
  f.ledge(0.326,0.431,3.57,3.745,0.136,0.212,iron);
  B(395.026,-147.191,2.436,396.813,-144.981,2.647,iron);
  const fence=wall(395.067,-147.148,395.067,-145.036);
  rail(fence,0,2.111,2.635,2.635,0,iron,4);
  for(const y of [-147.139,-145.034]){
    rail(wall(395.051,y,396.718,y),0,1.664,2.642,2.642,0,iron,3);
    rod(new V(395.11,y,2.487),new V(396.831,y,1.458),0.062,iron,6);
  }
}

export function physicsWalk(){
  group('14 Ursula Franklin / brick footbridge and sunken access');
  sunkenDrive();
  B(391.083,-183.77,0.099,396.778,-179.683,0.173,dark);
  B(389.005,-183.467,0.102,391.087,-180.759,0.174,stone);
  const a=389.017,b=391.142;
  for(const [y,end] of [[-179.282,-178.957],[-178.957,-140.497],[-140.497,-140.168]]){
    const z=walkGrade((y+end)/2);
    B(a,y,0.083,b,end,z,pavers);
    for(const x of [a,b-0.113])B(x,y,z-0.077,x+0.113,end,z+0.006,granite);
  }
  for(const x of [389.062,391.051]){
    barrier(x,-179.132,x,-142.326,0.449,0.449);
    barrier(x,-142.326,x,-140.146,0.449,0.32);
  }
  B(387.89,-179.588,0.048,389.026,-139.893,0.182,new M(0x656d41,0.0217));
  B(389.011,-180.783,0.039,391.144,-179.276,0.171,stone);
  B(389.022,-140.17,0.038,391.16,-138.646,0.169,stone);
  for(let j=0;j<4;j++){
    const y=-168.789+j*7.877;
    B(387.787,y-0.134,5.081,388.252,y+0.132,5.211,iron);
    B(388.168,y-0.113,4.981,388.278,y+0.117,5.098,glow);
    emitter(new V(388.431,y,4.938),7.588,6.929,0xffeee2,2);
  }
  // #186 684–688 s. Matching receiving signs mounted on the two
  // short iron returns either side of the entrance to the ramp.
  for(const x of [389.044,398.722]){
    barrier(x-2.039,-179.674,x,-179.674,0.179,0.179);
    const south=wall(x,-179.674,x-2.039,-179.674);
    south.ledge(0.016,1.569,0.498,1.619,0.032,0.119,new M(0x142138,0.0219));
    for(const [label,z,w,h] of [['14',1.358,0.176,0.162],['URSULA FRANKLIN',1.229,0.707,0.058],['STREET',1.149,0.276,0.054],
      ['UNIVERSITY OF TORONTO',0.977,1.352,0.077],['RECEIVING',0.846,0.614,0.092],
      ['MCLENNAN LABS  PHYSICS',0.679,1.007,0.058],['LASH MILLER  CHEMISTRY',0.557,0.989,0.058]])
      sign(south,label,1.477-w/2,z,w,h,0.143,chalk);
  }
}
