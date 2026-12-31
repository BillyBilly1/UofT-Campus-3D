// Walton Street Steam Plant. Source 2502@50H_SOUTH_3#57. The separate
// octagon above the roof is only 13 m². See the 2018 Elizabeth Street
// planning review, the west elevation after demolition (2020), and 5-2.
// No window strip. Service fittings and safety hardware are interpretive.
import { v,M,quad,plate,frame,rod,pole,steel,iron,zinc,ink,dark,two } from '../geometry.js';
import { louvre,pipeRoute,light,wire,satin } from './parts.js';
import { building } from './plant-plan.js';
import { waltonFace,enwave } from './walton.js';
const stack=[[1265.494,-750.294],[1265.51,-752.38],[1266.378,-753.236],[1268.464,-753.221],
  [1269.319,-752.352],[1269.304,-750.266],[1268.436,-749.411],[1266.35,-749.426]];
const shell=new M(0xc7b3a3,.0214),form=new M(0xab9989,.0214),stain=new M(0x87796f,.0214),
  orange=new M(0xdf8736,.282),ocean=new M(0x225a9c,.329),
  hot=new M(0x2b2622,.21),flue=new M(0xb2ada2,.256),felt=new M(0x444445,.204),
  band=new M(0xd4cfc1,.161),tar=new M(0x313437,.226),hatch=new M(0x575962,.36),
  roofDeck=new M(0xbeb8ab,.367);
const roofZ=18.079, lip=133.579, cx=1267.4065,cy=-751.3235;
function flueStack(){
  const position=(angle,r,z)=>v(cx+Math.cos(angle)*r,cy+Math.sin(angle)*r,z);
  const ring=(r,z,n=32)=>Array.from({length:n},(_,k)=>{
    const p=position(2*Math.PI*k/n,r,z);
    return [p.x,p.y];
  });
  const circle=ring(1.284,lip);
  // A true throat with a recessed, blackened lining and a rolled steel rim.
  plate([stack,circle],lip,band);
  plate([circle,ring(1.18,lip)],lip+.006,stain);
  plate([circle],lip-6.451,hot);
  for(let i=0;i<32;i++){
    const a=2*i*Math.PI/32,b=2*(i+1)*Math.PI/32;
    quad(position(b,1.18,lip-6.46),position(a,1.18,lip-6.46),
      position(a,1.18,lip+.07),position(b,1.18,lip+.07),hot);
    rod(position(a,1.206,lip+.047),position(b,1.206,lip+.047),.047,wire,6);
  }
  for(let i=0;i<8;i++){
    const f=frame(stack[i],stack[(i+1)%8]),w=f.width;
    f.wall(0,w,0,roofZ,110.778,i===1||i===5?form:flue);
    f.wall(0,w,0,110.778,lip,i===1||i===5?stain:shell);
    f.rail(-.013,w+.013,-.057,.001,roofZ,roofZ+.47,iron);
    f.rail(-.022,w+.022,-.061,.003,lip-.413,lip,band);
    for(const z of [22.06,45.214,71.07,94.75,110.778,130.98]){
      f.rail(-.019,w+.019,-.047,.009,z-.054,z+.054,z===110.778?steel:stain);
    }
    for(let j=1;j<38;j++){
      const h=roofZ+.996+2.951*j;
      f.wall(.002,w-.002,-.009,h,h+.02,stain);
    }
    if(i%2===0){
      // The west photograph and the overhead view from the south show a
      // cruciform lower support. Corner outriggers taper into the octagon.
      const s=i===0||i===4?-.014:.008;
      for(const a of [-.544,w+.201]){
        f.box(a,-1.183+s,roofZ-.04,a+.334,.831,110.791,flue);
      }
      for(const z of [31.655,46.998,62.51,78.018,93.53,109.164])
        f.box(-.222,-1.181,z,w+.207,.03,z+1.446,shell);
      f.box(-.563,-1.203,110.621,w+.555,.863,110.882,form);
    }
    if(i===4){
      // Hardware inside the east recess. Broken flights stop at the collars.
      for(const u of [w*.5-.268,w*.5+.268]){
        rod(f.p(u,-.29,roofZ),f.p(u,-.29,lip-.277),.036,steel,6);
        for(let z=roofZ+.27;z<lip-.34;z+=3.05)f.box(u-.046,-.32,z,u+.046,.025,z+.065,steel);
      }
      for(let z=roofZ+.282;z<lip-.389;z+=.3048)
        rod(f.p(w*.5-.269,-.291,z),f.p(w*.5+.269,-.291,z),.019,zinc,5);
      for(const h of [27.419,56.19,83.88,110.778,130.98]){
        f.box(.031,-1.073,h-.125,w-.031,-.007,h,wire);
        for(const a of [.09,w-.09]){
          rod(f.p(a,-1.025,h-.069),f.p(a,-.066,h-1.064),.053,wire,5);
          rod(f.p(a,-1.037,h),f.p(a,-1.037,h+1.044),.025,steel,6);
        }
        for(const h0 of [.517,1.041])rod(f.p(.09,-1.037,h+h0),f.p(w-.09,-1.037,h+h0),.025,steel,6);
      }
    }
  }
}
function equipment(){
  const g=frame(building[0],building[1]),z=roofZ;
  plate([building,stack],z,felt);
  // Reference 5-2. Expansion seams are interrupted by the chimney throat.
  for(let i=1;i<16;i++){
    const x=1.54*i;
    if(x>3.6&&x<8.22){
      g.cap(x,x+.019,.19,18.85,z+.008,tar);
      g.cap(x,x+.019,23.22,41.65,z+.008,tar);
    }else g.cap(x,x+.019,.19,41.65,z+.008,tar);
  }
  const box=(l,d,r,e,top)=>{
    g.box(l,d,z,r,e,z+top,hatch);
    g.box(l-.071,d-.091,z+top-.121,r+.071,e+.11,z+top,steel);
    g.cap(l+.021,r-.021,d+.012,e-.012,z+top+.011,roofDeck);
    for(let x=l+.448;x<r-.01;x+=.753)g.box(x-.016,d,z+top+.009,x+.016,e,z+top+.041,zinc);
  };
  box(3.053,34.394,16.438,39.687,1.789);
  box(4.087,27.58,10.215,31.06,1.24);
  for(const [l,r] of [[3.481,7.25],[7.619,11.17],[11.536,16.137]])
    louvre(g,l,r,34.266,z+.374,z+1.492,.111,zinc,ink);
  louvre(g,4.431,9.858,27.477,z+.256,z+1.084,.096,wire,tar);
  for(const x of [5.183,5.792,6.4,7.009]){
    pipeRoute([g.p(x,34.67,z+.606),g.p(x,33.583,z+.606),g.p(x,33.158,z+.315),g.p(x,30.66,z+.315)],.133,satin,12);
  }
  g.box(11.164,18.246,z,16.419,23.748,z+.414,stain);
  g.cap(11.348,16.25,18.414,23.593,z+.426,ink);
  for(const x of [11.29,16.27])g.box(x-.063,18.33,z+.394,x+.063,23.643,z+.514,satin);
  for(const y of [18.375,23.612])g.box(11.21,y-.067,z+.397,16.34,y+.067,z+.516,satin);
  for(let k=0;k<24;k++)g.box(11.401,18.509+k*.211,z+.424,16.204,18.552+k*.211,z+.47,tar);
  for(const [x,y] of [[18.37,20.35],[18.37,21.79],[23.057,16.55],[12.307,24.914]]){
    g.box(x-.31,y-.32,z,x+.301,y+.318,z+.493,wire);
    g.box(x-.34,y-.33,z+.44,x+.352,y+.332,z+.53,zinc);
  }
}
export function steamPlant(){
  for(let k=0;k<4;k++){
    const f=frame(building[k],building[(k+1)%4]),w=f.width;
    if(k===2){waltonFace(f,roofZ,zinc);continue;}
    f.wall(0,w,0,.021,roofZ,form);
    f.rail(0,w,-.094,.04,.079,.641,stain);
    const n=k%2?197:116;
    for(let j=0;j<6;j++){
      const z=.64+(roofZ-.64)*j/6,t=.64+(roofZ-.64)*(j+1)/6;
      f.wall(0,w,-.045,z+.029,t-.023,shell);
      for(let a=0;a<n;a++){
        const l=a*w/n;
        if(k===3&&l>17.591&&l<25.44)continue;
        f.rail(l+.027,l+.117,-.089,-.043,z+.033,t-.029,shell);
      }
      f.wall(0,w,-.068,z-.019,z+.024,stain);
    }
    if(k===3){
      // Logo, stair and shear wall, facing the new Elizabeth Street tower.
      f.rail(17.326,25.558,-.11,.063,.188,roofZ+.124,stain);
      f.rail(21.241,24.599,-1.28,-.109,.147,11.635,form);
      for(let j=0;j<7;j++){
        f.wall(21.26,24.585,-1.296,1.817+j*1.481,1.84+j*1.481,stain);
        for(const x of [21.401,22.814,24.327]){
          const p=f.p(x,-1.303,1.713+j*1.475);
          rod(p,f.p(x,-1.315,p.z),.024,wire,6);
        }
      }
      for(let j=0;j<5;j++){
        const h=2.953+j*1.796;
        f.box(17.448,-1.061,h,18.332,-.121,h+.149,form);
        for(let a=0;a<11;a++)f.box(18.3+a*.263,-1.053,h+a*.163,18.587+a*.263,-.127,h+.191+a*.163,form);
        rod(f.p(17.751,-1.063,h+1.11),f.p(21.49,-1.064,h+2.938),.046,band,6);
      }
      enwave(f,3.106,-.221,15.973,5.437);
      for(const a of [3.34,15.47,26.972,38.312])light(f,a,a+.274,-.159,6.541);
    }
    f.box(-.063,-.146,roofZ-.361,w+.061,.235,roofZ+.238,form);
    f.box(-.091,-.174,roofZ+.233,w+.091,.26,roofZ+.321,zinc);
  }
  equipment();
  flueStack();
}
