// The Birdcage House, ACO 2224. The west portico, coloured light and open
// pediment sit behind the trees in the May 2026 clip. The three leaf-off
// ACO Toronto images at ID 2224 provide the centreline and column detail.
import {B,V,M,X,Y,Z,turn,face,quad,line,stroke,arch} from '../../robarts/sussex-detail.js';
import {cut,entry,sign,iron,zinc,downlight,intake} from '../../robarts/huron-detail.js';
import {roofSlate,exposedAggregate} from '../../../../../engine/materials/masonry.js';
import {westPorches} from '../../../../../simulation/campus/quad-west.js';
import {houseWall as wall,drip,sheet,hip,pipe,vent,tar,meter,directions} from './fabric.js';
import {stack} from './washington-roof.js';
import {attic,trefoil,pediment,red,brick,stone,edge,boss,umber,cream,shadow,sash,ledge} from './spadina-birdstone.js';
import {drive} from './washington-lane.js';

const l=7.167,r=12.038,x=(l+r)*0.5,eave=8.627,depth=14.707;
const stair=westPorches.birdcage;
const block=new M(0x866e5d,0.0216),plinth=new M(0x705d50,0.0216),cap=new M(0x736354,0.0212);
const tread=new M(0xbab2a5,exposedAggregate),light=new M(0xc9beaf,0.0214),brown=new M(0x674431,0.0218);
const leaf=new M(0x46312a,0.0218),interior=new M(0xdeb586,0.0218),paper=new M(0xe4dccd,0.135);
const plum=new M(0x4d3a38,0.193),slate=new M(0x424248,roofSlate),zincRoof=new M(0x676467,0.296);
const sidePaint=new M(0xc4a797,0.0214),char=new M(0x454449,0.267);
function stepPiers(){
  // Six exposed risers between block piers, no added handrail in the
  // middle of the short open flight.
  const {a,b,front,rear,count,top,pad,rise}=stair;
  const [,u,w,run]=stair.flights[0];
  B(a,front,0.046,b,rear,top-0.091,plinth);
  B(a-0.033,front-0.021,top-0.094,b+0.029,rear,top,tread);
  drive(a-0.133,-2.744,b,-1.408,pad,1);
  for(let i=1;i<count;++i){
    const y=front-i*run,z=top-i*rise;
    B(u-w/2,y,0.073,u+w/2,y+run+0.012,z,tread);
    B(u-w/2-0.012,y-0.026,z-0.047,u+w/2+0.012,y+0.089,z,light);
  }
  for(const k of directions){
    const c=u+0.791*k;
    for(let j=0;j<8;j++){
      const z=0.118+j*0.203;
      B(c-0.139,-0.218,z,c+0.138,0.196,z+0.199,j===0||j===3?block:plinth);
    }
    B(c-0.174,-0.254,1.691,c+0.171,0.244,1.758,boss);
    B(c-0.161,-0.212,1.749,c+0.157,0.203,1.917,cap);
    B(c-0.199,-0.263,1.901,c+0.196,0.253,1.992,stone);
    line(c,0.008,1.987,c,0.008,2.087,0.246,boss,8,0.126);
    line(c,0.008,2.08,c,0.008,2.104,0.118,umber,8);
    for(let j=0;j<5;j++){
      const v=0.225+j*0.186;
      B(c-0.141,0.16,v,c+0.133,1.417,v+0.171,block);
    }
  }
}
function porch(){
  const transom=cut(8.969,1.722,1.717,2.889,{trim:cream,count:2,split:0,rise:0.646,
    depth:0.183,drape:'closed',room:1.781,arch:edge});
  const door=entry(11.082,1.247,1.212,2.974,{trim:leaf,wood:true,rise:0.431,
    arch:boss,depth:0.221,split:2.749,room:1.31});
  wall(l,r,0.073,4.037,brick,[transom,door],6711,1.461);
  turn(0,1.461,0,()=>{
    for(const [u,v] of [[8.127,9.815],[10.451,11.725]]){
      B(u-0.064,-0.078,1.679,u+0.024,0.027,2.977,ledge);
      B(v-0.021,-0.084,1.686,v+0.067,0.035,2.979,ledge);
    }
    B(8.145,-0.102,2.844,9.813,0.029,2.933,sash);
    for(let j=0;j<4;j++)B(8.154,-0.167,1.293+j*0.078,9.829,-0.031,1.349+j*0.078,interior);
    B(10.029,-0.052,2.501,10.287,0.039,2.701,paper);
    sign('671',10.161,-0.065,2.542,0.215,0.093,shadow);
    B(10.132,-0.104,2.069,10.234,0.044,2.271,iron);
    line(10.186,-0.113,2.155,10.186,-0.137,2.155,0.029,cream,6);
    B(10.876,0.145,2.049,11.317,0.178,2.627,paper);
    for(let i=0;i<5;++i)B(10.924,0.132,2.195+i*0.056,i===4?11.181:11.28,0.164,2.212+i*0.056,plum);
  });
  for(const u of [l,r]){
    B(u+(u===l?0:-0.147),0.174,0.114,u+(u===r?0:0.147),1.487,4.019,brick);
    for(const h of [0.133,0.437,0.733,1.029,1.327,1.625,1.922,2.217,2.516,2.813,3.108,3.404,3.701])
      B(u===r?r-0.175:l-0.034,0.117,h,u===r?r+0.043:l+0.211,0.432,h+0.288,block);
  }
  B(l,0.084,1.067,10.267,1.485,1.167,block);
  const cellar=cut(9.249,0.953,0.193,0.837,{trim:cream,depth:0.147,count:2,split:0.489,
    drape:'reed',room:0.921,sill:boss});
  wall(l,10.318,0.056,1.164,plinth,[cellar],6712,0.102);
  B(l-0.023,-0.082,1.091,10.296,0.267,1.217,boss);
  B(l-0.047,-0.071,1.208,10.296,0.181,1.296,umber);
  for(const q of [7.541,10.201,11.921]){
    B(q-0.113,0.012,1.133,q+0.106,0.248,3.896,brown);
    B(q-0.128,-0.016,3.617,q+0.121,0.287,3.803,leaf);
    B(q-0.183,-0.057,3.762,q+0.175,0.309,3.936,brown);
  }
  B(l-0.058,-0.276,3.852,r+0.061,1.511,3.975,brown);
  for(let i=0;i<19;i++){
    const q=l+i*(r-l)/18;
    B(q-0.021,-0.104,3.816,q+0.023,1.434,3.875,leaf);
  }
  downlight(11.089,0.893,3.804,2.476,2.208);
  for(const [a,b,z,h,m] of [[-0.317,0.58,3.906,0.081,umber],[-0.324,0.594,3.984,0.188,cream],
    [-0.37,0.52,4.171,0.067,edge],[-0.432,0.551,4.225,0.055,cream],[-0.379,0.507,4.279,0.039,zincRoof]])
    B(l-0.031,a,z,r+0.064,b,z+h,m);
  stepPiers();
}
function upper(){
  const tre=cut(x,2.596,4.717,6.917,{empty:true});
  const round=[x-0.704,x+0.706].map(c=>cut(c,0.72,7.974,9.022,{empty:true}));
  wall(l,r,4.191,7.301,red,[tre],6713,0.157);
  wall(l,x-1.496,7.299,eave,red,[],6728,0.157);
  wall(x+1.496,r,7.299,eave,red,[],6729,0.157);
  B(l-0.027,-0.011,0.127,l+0.044,0.184,8.456,brick);
  // The forward panel stands just clear of the wall below the oculi.
  // A second cut through the return is required across the spring line.
  turn(0,0.157,0,()=>trefoil(x));
  for(const k of directions){
    const u=x+k*1.545;
    B(u-0.073,-0.019,4.326,u+0.072,0.237,7.291,brick);
    B(u-0.082,0.023,7.31,u+0.089,0.421,9.657,brick);
    const a=k>0?u:l,b=k>0?r:u;
    for(const [z,h,y,m] of [[8.249,0.102,-0.068,stone],[8.342,0.148,-0.124,cream],
      [8.481,0.059,-0.186,edge],[8.539,0.071,-0.228,cream],[8.604,0.052,-0.26,zincRoof]])
      B(a-0.063,y,z,b+0.073,0.877,z+h,m);
    turn(u,0,0,()=>{
      for(let i=0;i<4;i++)B(k*0.114-0.056,-0.092-i*0.034,8.224-i*0.054,
        k*0.114+0.053,0.309,8.289-i*0.054,edge);
    });
  }
  wall(x-1.524,x+1.525,7.289,9.787,red,round,6714,0);
  attic(x);
  pediment(x);
  for(const u of [x-1.522,x+1.522])B(u-0.013,0.039,7.297,u+0.013,1.878,9.719,brick);
  pipe(11.891,0.148,4.311,8.552,edge,0.038);
}
function side(){
  B(r-0.112,1.443,0.084,r,2.362,4.279,red);
  B(r-0.119,0.164,3.987,r+0.006,2.364,4.243,brick);
  turn(r,0.171,1,()=>{
    const side=cut(1.299,0.766,6.332,7.517,{rise:0.438,trim:sash,split:7.016,room:1.317,
      depth:0.177,drape:'parted',arch:stone});
    wall(0.027,2.156,4.211,eave,red,[side],6717);
    arch(1.299,-0.103,7.517,0.404,0.451,0.113,0.138,stone,true,16,umber);
    for(const a of [0.884,1.716])B(a-0.038,-0.087,6.277,a+0.038,0.119,7.571,stone);
    B(0.814,-0.155,6.228,1.779,0.137,6.338,boss);
    line(1.298,-0.016,5.958,1.298,-0.016,6.254,0.085,boss,10,0.344);
    B(2.131,-0.046,4.167,2.307,0.087,eave,brick);
    wall(2.164,7.393,0.059,eave,sidePaint,[],6718);
    wall(7.393,depth-0.171,0.062,7.507,brick,[
      cut(10.841,0.804,6.112,7.147,{trim:cream,drape:'slat',split:6.785,depth:0.149}),
      cut(13.218,0.723,6.09,7.17,{trim:edge,drape:'closed',split:6.542,depth:0.167})],6719);
    drip(0.024,7.451,0,eave-0.103,0.095,0.139,leaf);
    drip(7.36,depth-0.15,0,7.416,0.112,0.131,zincRoof);
    pipe(13.987,0,0.317,7.429,zincRoof);
  });
}
function returnWing(){
  // Lower rear addition with a notch near the north party wall.
  turn(r,depth,2,()=>{
    const u=r-l;
    const door=entry(1.963,1.062,0.208,2.557,{trim:leaf,wood:true,split:2.276});
    const low=cut(3.645,0.936,0.931,2.551,{trim:cream,count:1,split:1.709,drape:'reed'});
    const high=[cut(1.179,1.082,4.011,5.824,{trim:cream,split:4.861,rise:0.131,drape:'parted'}),
      cut(3.163,1.203,4.031,5.886,{trim:edge,split:4.861,rise:0.128,drape:'curtain'})];
    wall(0,u,0.059,7.519,brick,[door,low,...high],6721);
    for(const f of high){
      const x=f.x;
      arch(x,-0.077,f.z,f.r+0.017,0.153,0.152,0.112,red,false,12,red);
      B(x-f.r-0.102,-0.119,f.low-0.103,x+f.r+0.106,0.144,f.low,boss);
    }
    B(1.135,-0.479,0.073,2.724,0.137,0.208,light);
    B(1.264,-0.806,2.732,2.694,0.134,2.823,char);
    downlight(1.961,-0.475,2.719,2.296,2.516);
    intake(3.932,0,6.384,0.842,0.469,char);
    pipe(0.229,0,0.238,7.501,zincRoof);
    meter(0.932,-0.063,1.461);
    drip(0,u,0,7.317,0.122,0.117,plinth);
    drip(-0.039,u+0.042,0,7.423,0.177,0.138,char);
  });
  turn(l,depth,3,()=>wall(0,depth,0.124,8.569,brick,[],6722));
  drive(7.048,depth,r,16.346,0.172,1);
  drive(l+0.037,-2.685,10.172,0.091,0.131,3);
  for(const k of [0.04,0.35,0.68,1.01,1.33,1.68,2.04,2.41,2.781])
    B(l+k,-2.761,0.088,l+k+0.032,-2.635,0.171,block);
  B(l-0.027,-2.742,0.089,10.248,-2.622,0.164,tread);
  B(10.123,-2.68,0.074,10.233,-0.054,0.166,tread);
}
function roofs(){
  // Transverse ridge runs parallel to Spadina. The front pediment breaks
  // its western pitch, the long taper behind it reaches the lower wing.
  const p=2.513,z=10.991,end=7.578;
  const C=new V(r+0.081,p,z),D=new V(l-0.057,p,z);
  const E=new V(l-0.057,end,8.724),F=new V(r+0.081,end,8.724);
  // The central pitch begins behind the raised attic. A continuous
  // sheet across the eaves would pass through the two open oculi.
  const foot=1.672,join=eave+(z-eave)*(foot-0.109)/(p-0.109);
  const section=(a,b,y,t,n)=>[new V(a,y,t),new V(b,y,t),new V(a,p,z),new V(b,p,z),n];
  for(const [a,b,u,v,n] of [
    section(l-0.057,x-1.508,0.109,eave,11),section(x+1.508,r+0.081,0.109,eave,11),
    section(x-1.508,x+1.508,foot,join,4),[D,C,E,F,15]]){
    quad(a,b,v,u,slate);
    for(let j=1;j<n;j++){
      const p=a.add(u.sub(a).scale(j/n)).add(Z.scale(0.009));
      face(p,b.sub(a),new V(0,0.038,0.005),char);
    }
  }
  for(const k of directions){
    const q=x+1.508*k;
    const a=new V(q,0.115,eave),c=new V(q,foot,eave);
    const g=new V(q,0.115,10.112),h=new V(q,foot,10.112);
    if(k<0)quad(a,g,h,c,brick);else quad(a,c,h,g,brick);
    line(q,0.12,eave,q,foot,join,0.058,char,6);
  }
  line(l-0.098,p,z,r+0.106,p,z,0.064,char,6);
  for(const [c,heading] of [[r,1],[l,3]]){
    turn(c,heading===1?0.098:end,heading,()=>{
      const t=heading===1?p-0.098:end-p;
      const q=new V(t,0,z);
      quad(new V(0,0,eave-0.017),new V(end-0.098,0,eave-0.017),q,q,slate);
      stroke(0,-0.056,eave,t,z,0.108,char,0.12);
      stroke(t,-0.049,z,end-0.098,eave,0.094,char,0.124);
      for(let j=1;j<10;j++){
        const a=t*j/10,b=end-0.098-(end-0.098-t)*j/10;
        B(a,-0.024,eave+(z-eave)*j/10,b,0.023,eave+(z-eave)*j/10+0.047,zincRoof);
      }
    });
  }
  // Two metal projections on the rear pitch, set apart by a narrow slot.
  for(const u of [8.36,10.731]){
    const a=u-0.665,b=u+0.672;
    B(a,4.48,8.588,b,5.798,9.782,sidePaint);
    B(a,5.781,8.591,a+0.072,7.214,9.799,sidePaint);
    B(b-0.073,5.787,8.588,b,7.214,9.799,sidePaint);
    hip(a-0.037,b+0.037,4.439,7.21,9.814,10.083,a+0.238,b-0.266,4.508,7.096,zincRoof,zincRoof,char);
    turn(u,7.211,2,()=>wall(-0.618,0.618,8.738,9.799,sidePaint,[
      cut(0,0.817,8.932,9.664,{trim:edge,count:2,depth:0.132,drape:'slat'})],6725));
  }
  turn(r,end,2,()=>wall(0,r-l,7.47,8.742,red,[],6726));
  sheet(l-0.057,r+0.089,7.429,depth+0.119,7.518,tar,1.029,zincRoof);
  for(const u of [l+0.069,r-0.105])B(u-0.079,7.473,7.487,u+0.085,depth+0.065,7.671,char);
  for(const y of [10.672,11.741])B(l+0.037,y,7.504,8.125,y+0.114,7.889,red);
  B(8.041,10.683,7.486,8.166,11.839,7.891,brick);
  vent(8.536,12.186,7.505,0.324,0.089,zinc);
  vent(11.221,9.797,7.501,0.38,0.098,zincRoof);
  stack(7.358,2.979,8.372,11.753,brick,0.594,0.718,stone);
  stack(7.493,7.328,7.309,9.833,red,0.671,0.813,boss);
  B(x-1.446,0.22,9.692,x+1.45,1.719,10.164,edge);
  B(x-1.526,0.196,10.07,x+1.521,1.761,10.253,char);
}
export function birdcage(){
  porch();upper();side();returnWing();roofs();
}
