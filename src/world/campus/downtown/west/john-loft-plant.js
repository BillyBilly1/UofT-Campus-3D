// Plant, low roofs and the south roof access of 172/180 John. Model
// the separated condenser housings in the north passage at measured
// heights above its own paving, not the low end of the city block.
import {M,B,v,X,Y,Z,frame,beam,quad,tri,rodZ,rod,place,group,div,flasher,tube,tau,slab} from './craft.js';
import {joint,loftOrigin,loftAxis,back,end,underRoof,condensers180} from './john-loft-plan.js';
import * as c from './john-loft-fabric.js';

const cool=new M(0xacaeab,.423),snow=new M(0xd2cec4,.365),silver=new M(0x939590,.474);
const vent=new M(0x464748,.478),mesh=new M(0x65605b,.473);
function fan(u,t,z,r){
  rodZ(u,t,z-.036,z+.034,r+.019,c.zinc,18);
  rodZ(u,t,z+.033,z+.047,r,c.black,18);
  for(let i=0;i<7;i++){
    const base=tau*i/7;
    const point=(a,s,h)=>v(u+r*s*Math.cos(a+base),t+r*s*Math.sin(a+base),z+h);
    quad(point(.083,.158,.056),point(.043,.834,.051),
      point(.391,.893,.069),point(.791,.224,.073),mesh);
  }
  rodZ(u,t,z+.044,z+.104,.185*r,vent,11);
  for(let i=-2;i<=2;i++){
    const dt=r*i*.318,h=Math.sqrt(r*r-dt*dt)+.004;
    rod(v(u-h,t+dt,z+.088),v(u+h,t+dt,z+.088),.008,silver,5);
  }
  for(let i of [-1,1])rod(v(u+.22*r*i,t-r,z+.097),v(u+.22*r*i,t+r,z+.097),.008,silver,5);
}

function northSlot(){
  // The LiDAR return over this part is continuous at +4.34 to +4.46.
  // The underside is unconfirmed. Leave the space between posts open.
  B(end-.209,1.222,4.268,35.724,16.694,4.563,c.cap);
  B(end-.104,1.253,4.556,35.711,16.671,4.594,c.tar);
  B(35.671,1.201,4.281,35.757,16.723,4.615,c.pewter);
  for(let t of [1.219,16.663])B(end-.095,t,4.191,35.799,t+.083,4.624,c.gun);
  for(let t of underRoof){
    B(35.517,t-.073,.065,35.669,t+.073,4.34,c.jointMetal);
    B(35.491,t-.102,.06,35.695,t+.102,.347,c.cap);
    B(33.319,t-.082,4.001,35.713,t+.082,4.29,c.jointMetal);
    for(let z of [3.982,4.218])B(33.332,t-.11,z,35.729,t+.11,z+.031,c.steel);
    beam(v(35.57,t,3.413),v(34.967,t,4.098),.08,.11,c.jointMetal,Y);
  }
  for(let i=0;i<13;i++){
    const t=1.841+i*1.158;
    B(end-.018,t,4.587,35.674,t+.037,4.608,c.flint);
    if(!(i%4)){
      B(34.353,t-.232,4.203,34.536,t+.287,4.294,c.iron);
      B(34.366,t-.219,4.192,34.524,t+.265,4.216,c.chalk);
    }
  }
  for(let [i,[u,w,l,r,centres]]of condensers180.entries()){
    const a=u-w/2,b=u+w/2;
    const h=i<2?1.935:i<4?1.873:1.879,mat=i%3?cool:c.pewter;
    for(let f of [l+.213,r-.214]){
      B(a+.029,f-.087,.044,b-.025,f+.079,.308,c.cap);
      B(a+.066,f-.055,.306,b-.065,f+.051,.428,vent);
    }
    B(a+.019,l+.019,.411,b-.019,r-.019,h-.087,mat);
    B(a,l,.37,b,r,.466,vent);B(a,l,h-.107,b,r,h,c.zinc);
    for(let face of [a+.017,b-.026]){
      B(face-.012,l+.091,.538,face+.016,r-.085,h-.193,vent);
      for(let y of [l+.174,r-.159])B(face-.019,y-.021,.48,face+.023,y+.021,h-.116,c.alloy);
      for(let j=0;j<12;j++){
        const z=.587+.084*j;
        B(face-.018,l+.106,z,face+.025,r-.102,z+.018,mat);
      }
    }
    for(let t of centres){
      B(a+.031,t-.391,h-.003,b-.03,t+.391,h+.042,mat);
      fan(u,t,h+.034,(b-a)*.396);
      B(a+.033,t-.464,.736,b-.028,t-.431,h+.016,c.zinc);
    }
    for(let [dx,s] of [[-.109,.816],[.109,1.004]]){
      tube([v(u+dx,l+.105,s),v(u+dx,l-.012,s),v(u+dx,l-.019,.298),
        v(u+dx,l+.079,.077)],.028,c.steel,7);
    }
  }
}

function lowAir(x,a,y,r,h,panelled){
  const base=16.472;
  for(let t of [y+.234,r-.231]){
    B(x+.191,t-.069,base-.014,a-.186,t+.066,base+.208,c.steel);
    B(x+.156,t-.123,base+.185,a-.169,t+.124,base+.257,c.gun);
  }
  B(x,y,base+.253,a,r,h-.126,snow);
  B(x-.028,y-.019,h-.137,a+.032,r+.021,h-.036,c.zinc);
  B(x+.021,y+.027,h-.041,a-.024,r-.033,h,snow);
  for(let t of [x-.025,a+.004]){
    B(t,y+.147,base+.386,t+.021,r-.144,h-.241,c.jointMetal);
    for(let i=0;i<12;i++){
      const z=base+.447+.098*i;
      B(t-.006,y+.177,z,t+.036,r-.168,z+.036,c.pewter);
    }
  }
  if(panelled){
    const dx=panelled===1?.671:.995;
    for(let u of [a-dx,a-dx-.739]){
      B(u-.346,y+.073,h-.003,u+.346,r-.072,h+.029,c.alloy);
      for(let i=0;i<3;i++)fan(u,div(i+.5,3,y+.103,r-.122),h+.029,.299);
    }
    B(x+.086,y+.076,h-.009,a-dx-1.168,r-.081,h+.047,c.chalk);
  }
  for(let u of [x+.529,x+1.579,a-.71]){
    B(u-.321,y-.027,base+.376,u+.33,y+.017,h-.256,c.zinc);
    B(u-.297,y-.039,base+.398,u+.306,y-.016,h-.285,c.chalk);
    B(u+.202,y-.073,base+.967,u+.222,y-.037,base+1.112,c.gun);
  }
}
function lowRoof(){
  const h=16.481;
  B(.256,.435,h-.276,joint+.153,back-.158,h,c.tar);
  B(.428,.491,h-.008,joint-.121,back-.359,h+.009,c.flint);
  for(let i=0;i<9;i++){
    const x=.939+i*1.131;
    B(x,.642,h+.006,x+.027,32.986,h+.015,c.tar);
  }
  B(3.312,30.134,h-.007,8.271,33.371,18.548,c.wall);
  B(3.268,30.072,18.543,8.315,33.428,18.721,c.gun);
  B(3.293,30.104,18.718,8.293,33.401,18.748,c.tar);
  B(6.673,30.031,h,7.749,30.162,18.472,c.iron);
  B(6.741,30.018,h+.067,7.686,30.038,18.403,c.jointMetal);
  B(6.811,29.976,h+.923,6.984,30.03,h+.958,c.alloy);
  frame(4.089,5.846,30.045,17.251,18.268,.067,.124,c.iron);
  B(4.119,30.102,17.311,5.818,30.146,18.242,vent);
  for(let i=0;i<12;i++)B(4.128,30.079,17.329+i*.074,5.801,30.132,17.352+i*.074,mesh);
  lowAir(.476,4.107,24.621,27.493,18.577,1);
  lowAir(4.379,7.984,24.737,27.434,18.984,2);
  // Unequal duct turns behind the units terminate at a common plenum.
  for(let [x,y,k,a]of [[1.059,27.38,17.239,2.98],[5.673,27.349,17.652,4.768]]){
    const b=v(x,28.415,k),q=v(a,29.189,k);
    for(let [p,f]of [[v(x,y,k),b],[b,q],[q,v(a,30.218,k)]]){
      beam(p,f,.842,.726,silver,Z);
      for(let s of [.12,.82])beam(p.add(f.sub(p).scale(s)),p.add(f.sub(p).scale(s+.044)),.864,.769,c.alloy,Z);
    }
  }
  B(2.784,29.689,16.679,6.131,30.223,18.219,c.zinc);
  for(let x of [1.041,5.641])B(x-.066,28.513,h-.009,x+.066,28.614,17.341,c.gun);
  for(let [u,t,g]of [[3.983,15.804,17.091],[4.847,15.541,17.115],[5.696,15.173,17.109]]){
    B(u-.182,t-.452,h,u+.19,t+.411,g,c.pewter);
    B(u-.218,t-.496,g-.083,u+.231,t+.435,g+.037,c.chalk);
  }
  for(let [x,y,r]of [[2.114,19.441,.193],[.719,4.242,.197],[7.963,4.033,.128],
    [9.64,9.96,.091],[1.233,10.232,.104],[10.125,21.106,.084]]){
    flasher(x,y,h+.007,h+.287,r);
  }
  // Paired pipes run diagonally on sleepers from the low eastern
  // parapet to the rear riser. Positions follow the oblique roof strip.
  const path=[v(.41,3.686,h+.108),v(5.152,3.686,h+.108),v(8.764,19.239,h+.108),v(10.238,26.46,h+.108),v(10.223,32.809,h+.108)];
  for(let j=1;j<path.length;j++){
    const a=path[j-1],b=path[j],d=b.sub(a),q=d.unit().cross(Z);
    const width=j===1?1.049:1.316;
    beam(a,b,.117,width,c.pewter,Z);
    const n=Math.ceil(d.len()/.481);
    for(let i=0;i<n;i++){
      const p=a.add(d.scale((i+.5)/n)),h2=p.add(v(0,0,.058));
      beam(h2.sub(q.scale(width*.486)),h2.add(q.scale(width*.486)),.038,.043,c.alloy,Z);
      if(i%3===0){
        const l=p.add(q.scale(.417));
        rod(l,l.add(v(0,0,.429)),.037,c.iron,6);
        beam(p.sub(q.scale(.63)).sub(v(0,0,.074)),p.add(q.scale(.63)).sub(v(0,0,.074)),.146,.169,c.cap,Z);
      }
    }
    for(let [e,h]of [[.421,.437],[-.354,.091]]){
      let off=q.scale(e).add(v(0,0,h));
      rod(a.add(off),b.add(off),.047,e>0?c.gun:c.steel,8);
    }
  }
}
function laneRoof(){
  const z=18.369;
  B(joint+.102,28.859,z-.329,29.456,33.287,z,c.flint);
  B(29.073,29.039,z-.339,33.338,33.275,21.594,c.wall);
  B(29.106,29.061,21.572,33.331,33.247,21.639,c.tar);
  B(29.047,29.151,21.559,29.252,33.317,21.86,c.gun);
  B(11.875,29.127,18.336,29.069,29.183,19.155,c.kiln);
  // Lightweight awning in the southwest corner. Returns at 21.0m
  // (datum) span only the first 6m of the service roof.
  B(12.553,29.132,21.103,18.543,31.641,21.206,c.gun);
  B(12.611,29.172,21.202,18.507,31.602,21.235,c.zinc);
  for(let u of [12.653,15.27,18.449]){
    B(u-.064,31.474,z-.008,u+.072,31.594,21.174,c.gun);
    beam(v(u,31.491,20.164),v(u,30.75,21.132),.083,.112,c.jointMetal,X);
    B(u-.047,29.074,21.204,u+.052,31.676,21.268,c.jointMetal);
  }
  B(14.641,30.933,z-.012,17.204,32.286,20.619,c.steel);
  B(14.59,30.904,20.613,17.262,32.333,20.809,silver);
  for(let i=0;i<14;i++)B(14.739,32.257,z+.187+i*.131,17.094,32.319,z+.243+i*.131,vent);
}
export function loftPlant(){
  group('180 John · open passage and paired condenser racks');
  place(v(...loftOrigin),v(...loftAxis),northSlot);
  group('172 John · service roof, condensers and pipe bridge');
  place(v(...loftOrigin),v(...loftAxis),()=>{lowRoof();laneRoof()});
}

