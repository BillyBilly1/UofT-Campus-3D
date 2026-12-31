// St George Street west side, three different houses, retained in the
// municipal coordinates. The camera looks west, local -Y towards the road.
import { B, V, M, group, turn, line, quad, panel, stroke, arch, red } from '../../robarts/sussex-detail.js';
import { ivory, brass, stone, zinc, iron, cut, entry, flue, sill, sign, guard, intake, downlight } from '../../robarts/huron-detail.js';
import { houseWall as wall, sash, pipe, drip, gableRoof, triangle, hip, vent, grey, tar,
  treads, segment, copper, fir } from './fabric.js';
import { westPorches } from '../../../../../simulation/campus/quad-west.js';

const pressed=red(0x884032), warm=red(0x934938), dark=red(0x682d27), cream=new M(0xd0c5af,.0212);
const wenge=new M(0x45302a,.0218), paint=new M(0x373938,.0218), terra=new M(0x9a5742,.0215);
const slate=new M(0x414047,grey.g), green=new M(0x77a591,.378), white=new M(0xe7dfd1,.0218);
const both=[-1,1];

// The outer slate planes face the sky. Return a dark wooden soffit
// beneath both slopes, including across the eave projecting over the street.
export function linedGable(x,y,back,eave,peak,width,tile,barge){
  gableRoof(x,y,back,eave,peak,width,tile,barge);
  const a=new V(x,y,peak-.072),b=new V(x,back,peak-.072);
  for(const k of both){
    const u=x+k*width/2;
    const c=new V(u,y,eave-.072),d=new V(u,back,eave-.072);
    if(k>0)quad(a,b,d,c,barge);
    else quad(a,c,d,b,barge);
  }
}

function dentils(a,b,y,z,pitch,m) {
  const n=Math.ceil((b-a)/pitch);
  for(let j=0;j<n;j++) {
    const x=a+(j+.5)*(b-a)/n;
    B(x-.044,y-.122,z-.127,x+.044,y+.026,z,m);
  }
  drip(a,b,y,z,.18,.059,m);
}
function leadHead(x,y,z,w,h,trim) {
  for(const t of [z,z+h*.33,z+h*.66,z+h]) panel(x-w/2,x+w/2,y,t-.012,t+.012,trim);
  for(let u=x-w/2+.163;u<x+w/2;u+=.163) panel(u-.013,u+.013,y-.005,z,z+h,trim);
}
function window(x,w,z,h,n=1,more={}) {
  return sash(x,w,z,h,n,wenge,{depth:.191,drape:'parted',head:dark,...more});
}

// 152. Bell roof of the projecting south oriel. The patinated
// bell on its roof and the recessed front balcony are distinct from 160.
function copperTurret() {
  const point=(i,r,z)=>new V(-7.221+r*Math.sin(i*Math.PI/10),9.164+r*Math.cos(i*Math.PI/10),z);
  const profile=[[2.072,9.593],[2.126,9.766],[1.901,9.927],[1.832,10.415],[1.628,10.989],
    [1.231,11.406],[.626,11.849],[.277,12.181],[.183,12.29],[.064,12.691]];
  for (let i=0;i<20;i++) {
    for(let j=1;j<profile.length;j++){
      const [r,z]=profile[j-1],[s,h]=profile[j];
      const a=point(i,r,z), b=point(i+1,r,z), c=point(i+1,s,h), d=point(i,s,h);
      quad(b,a,d,c,j<=1?copper:green);
      if(i%2===0) line(a.x,a.y,z,d.x,d.y,h,.028,copper,5);
    }
  }
  for(let i=5;i<10;i++){
    const a=point(i*2,1.958,0),b=point(i*2+2,1.958,0);
    segment(b.x,b.y,a.x,a.y,w=>{
      panel(0,w,0,.073,4.786,pressed);
      wall(0,w,4.786,9.673,pressed,[window(w/2,w-.318,5.73,2.383,1,{grid:3,room:.86})],1521+i);
      for(const z of [4.713,8.286,9.278]) drip(0,w,0,z,.143,.142,cream);
      dentils(0,w,-.052,9.544,.217,wenge);
    });
  }
  line(-7.221,9.164,12.669,-7.221,9.164,12.874,.091,copper,8,.024);
  line(-7.221,9.164,9.504,-7.221,9.164,9.677,2.047,wenge,20);
  B(-7.244,7.195,8.438,-5.116,11.109,9.583,pressed);
}

export function lambda() {
  group('圣乔治街 152 号 · Lambda Chi Alpha / copper bay and attic lights');
  const s=westPorches.lambda;
  turn(s.x,s.y,1,()=>{
    const west=2.86,east=-6.91;
    const front=[entry(0,1.71,s.top,3.984,{rise:.736,trim:wenge,wood:true,depth:.378,grid:4}),
      window(-4.593,1.403,1.446,2.36),window(-2.598,1.045,1.446,2.36),
      window(-5.043,1.34,5.355,2.224),window(1.59,1.181,5.355,2.224),
      cut(-1.602,4.037,4.841,8.049,{empty:true})];
    wall(east,west,.076,8.728,pressed,front,152);
    arch(0,-.119,3.984,.866,.748,.238,.15,terra,false,21,pressed);
    for(const k of both) {
      B(k*1.037-.16,-.17,s.top,k*1.037+.16,.026,4.027,dark);
      B(k*1.037-.225,-.249,3.784,k*1.037+.225,.062,4.014,cream);
      line(k*1.194,-.947,s.top,k*1.194,-.947,3.973,.076,wenge,8);
    }
    treads(s,iron,stone);
    B(-3.702,-.226,4.752,.506,1.362,4.896,cream);
    wall(-3.67,.443,4.887,8.067,dark,[entry(-1.616,1.639,4.896,7.682,{count:2,wood:true,trim:fir,grid:4})],1521,1.262);
    for(const u of [-3.639,.4]) B(u-.048,-.009,4.833,u+.043,1.28,8.05,pressed);
    B(-3.728,-.071,7.996,.483,1.31,8.11,wenge);
    guard(-3.623,.398,-.135,4.893,1.002,wenge,.118);
    for(const x of [-6.784,-3.816,.581,2.684]) {
      B(x-.145,-.214,.18,x+.145,.088,8.324,dark);
      for(const z of [1.045,4.695,7.966]) B(x-.18,-.238,z,x+.18,.1,z+.124,warm);
    }
    // Broad red-shingled gable. Break the plane around five upper sashes.
    const mid=-2.023, half=4.885, e=8.728, h=13.477, top=10.605;
    const r=half*(h-top)/(h-e);
    const corners=[new V(mid-half,0,e),new V(mid+half,0,e),new V(mid+r,0,top),new V(mid-r,0,top)];
    quad(corners[0],new V(mid-r,0,e),corners[3],corners[3],warm);
    quad(new V(mid+r,0,e),corners[1],corners[2],corners[2],warm);
    wall(mid-r,mid+r,e,top,warm,[window(mid,4.49,9.118,1.263,5,{drape:'slat',trim:paint,grid:3})],1523);
    triangle(mid,0,top,r,h-top,warm);
    for(let i=0;i<11;i++) {
      const z=10.833+i*.218,w=(h-z-.128)*half/(h-e);
      drip(mid-w,mid+w,0,z,.04,.031,terra);
    }
    linedGable(mid,-.632,9.294,e,h,10.483,slate,wenge);
    for(const x of [east,west]) B(x-.369,-.061,e-.132,x+.369,9.164,e,wenge);
    for(const k of both) {
      stroke(mid+k*5.266,-.741,e-.147,mid,h-.137,.205,paint,.167);
      for(let j=0;j<14;j++) {
        const x=mid+k*(.217+j*.356);
        const z=h-.33-Math.abs(x-mid)*.902;
        B(x-.046,-.61,z-.14,x+.046,-.018,z+.091,wenge);
      }
    }
    drip(mid-2.422,mid+2.422,0,8.958,.309,.136,wenge);
    turn(east,0,3,()=>{
      wall(-7.21,0,.084,e,pressed,[-5.414,-2.054].flatMap(x=>[window(x,1.182,1.411,2.271),
        window(x,1.192,5.382,2.195)]),1524);
      pipe(-.407,0,.223,e-.051);
    });
    turn(west,0,1,()=>wall(0,9.18,.04,e,pressed,
      [1.86,4.55,7.34].flatMap((x,i)=>[window(x,1.53,1.52,2.237),window(x,1.145,5.191+i*.21,2.04)]),1527));
    turn(-8.357,7.18,3,()=>wall(-9.917,0,.035,8.71,pressed,[
      window(-4.91,3.018,1.731,2.111,3),window(-8.915,1.107,5.182,1.867)],1528));
    turn(4.636,9.017,1,()=>wall(0,11.473,.049,8.737,pressed,
      [1.969,4.469,8.41].flatMap(x=>[window(x,1.264,1.352,2.327),window(x,1.28,5.225,2.16)]),1529));
    for(const [l,r,d] of [[-8.36,-6.91,7.183],[2.853,4.634,9.02]]) wall(l,r,.059,8.717,pressed,[],152,d);
    hip(-8.56,4.88,7.38,20.51,8.718,13.27,-3.323,-.429,13.09,14.542,slate,slate,wenge);
    turn(-5.736,17.071,3,()=>wall(-3.419,0,.086,8.738,dark,[window(-1.917,1.027,4.713,2.182)],1530));
    turn(0,17.071,2,()=>wall(5.733,8.359,.076,8.716,pressed,[window(7.011,1.074,1.495,2.221)],1531));
    turn(0,20.49,2,()=>wall(-4.636,5.736,.056,8.731,pressed,[entry(3.017,1.14,.174,2.553),
      window(-1.418,2.37,1.375,2.247,3),window(-1.412,2.34,5.247,2.149,3),window(2.893,1.21,5.241,2.146)],1532));
    // Low kitchen projection into the service yard.
    turn(-1.563,20.49,3,()=>wall(-3.67,0,.087,4.281,pressed,[window(-1.92,1.51,1.368,1.872)],1533));
    turn(2.047,20.49,1,()=>wall(0,3.67,.087,4.281,pressed,[window(2.26,1.257,1.368,1.798)],1534));
    turn(0,24.16,2,()=>wall(-2.047,1.563,.087,4.281,pressed,[entry(-.124,1.25,.184,2.669)],1535));
    B(-1.693,20.415,4.265,2.13,24.249,4.414,tar);
    copperTurret();
    flue(-5.301,4.709,9.48,12.197,pressed);
    flue(2.524,15.335,9.096,12.872,warm);
    downlight(0,-.413,4.695);
  });
}

// 160. The two-storey rounded bay, deep bargeboards, gable half-timbering,
// round south windows and the separate rear kitchen follow T137767.
export function kirkland() {
  group('圣乔治街 160 号 · Kirkland House / Kappa Alpha bowed windows');
  const s=westPorches.kirkland;
  turn(s.x,s.y,1,()=>{
    const e=8.826, top=13.856, mid=3.37;
    wall(-1.196,7.98,.053,e,warm,[
      entry(0,1.171,s.top,3.61,{depth:.214,wood:true,trim:wenge,grid:4}),
      window(-.087,1.091,5.47,2.251,1,{trim:white,rise:.159}),
      cut(mid,4.374,.054,8.318,{empty:true}),
      window(6.677,1.404,1.551,2.348,2,{trim:white}),window(6.677,1.427,5.533,2.125,2,{trim:white}),
    ],160);
    const pts=[[1.183,0],[1.303,-.58],[1.79,-1.314],[2.46,-1.878],[3.325,-2.14],[4.212,-1.978],[5.134,-1.303],[5.582,-.149],[5.582,0]];
    for(let i=1;i<pts.length;i++) {
      const [a,b]=pts[i-1],[c,d]=pts[i];
      segment(a,b,c,d,w=>{
        const xp=w/2;
        const holes=(i===3||i===4||i===5||i===6)?[cut(xp,w-.221,1.614,3.907,{trim:white,rise:.208,grid:3,arch:dark,room:.96}),
          window(xp,w-.209,5.493,2.267,1,{trim:white,grid:3,room:1.17})]:[];
        wall(0,w,.051,8.369,warm,holes,161+i);
        for(const z of [.75,1.394,4.185,7.939,8.173]) drip(-.031,w+.031,0,z,.076,.129,z===4.185?dark:cream);
        dentils(0,w,-.063,8.285,.154,wenge);
      });
      const p=new V(mid,.02,8.317);
      quad(new V(a,b,8.317),new V(c,d,8.317),p,p,slate);
    }
    B(1.161,-.023,8.275,5.641,.248,8.47,stone);
    treads(s,iron,stone);
    for(const x of [-.962,.949]) {
      B(x-.113,-1.13,s.top,x+.11,-.907,3.911,pressed);
      for(const z of [.917,1.744,3.661]) B(x-.195,-1.225,z,x+.197,-.823,z+.132,cream);
    }
    hip(-1.284,1.129,-1.361,.174,3.872,4.48,-.998,.794,-.118,-.118,slate,slate,iron);
    sign('160',0,-.033,3.707,.498,.184,brass);
    B(-1.233,-.156,e-.189,8.027,.446,e,paint);
    hip(-1.34,8.101,.418,13.839,e,top,3.383,3.383,3.926,9.701,grey,grey,copper);
    const foot=8.552, ridge=13.594, half=3.899;
    const topWindow=11.426, side=half*(ridge-topWindow)/(ridge-foot);
    for(const k of both) {
      const a=new V(mid+k*half,-.19,foot),b=new V(mid+k*side,-.19,foot),c=new V(mid+k*side,-.19,topWindow);
      if(k>0)quad(b,a,c,c,terra);else quad(a,b,c,c,terra);
    }
    wall(mid-side,mid+side,foot,topWindow,terra,[window(mid,2.812,8.951,2.201,4,{trim:white,grid:4})],163,-.19);
    triangle(mid,-.19,topWindow,side,ridge-topWindow,cream);
    linedGable(mid,-.728,5.299,foot,ridge,8.054,grey,paint);
    for(const k of both) {
      stroke(mid+k*4.038,-.853,foot-.247,mid,ridge-.245,.216,wenge,.197);
      stroke(mid+k*3.694,-.559,foot-.03,mid,ridge-.267,.117,white,.119);
      for(let j=1;j<=12;j++){
        const u=mid+k*.302*j,z=ridge-.388-.378*j;
        B(u-.053,-.717,z-.152,u+.053,-.194,z+.055,white);
      }
    }
    for(const k of [-2,-1,0,1,2]) {
      const x=mid+.53*k;
      B(x-.064,-.457,11.423,x+.063,-.158,13.582-.708*Math.abs(k),paint);
    }
    B(mid-2.058,-.493,11.358,mid+2.058,-.185,11.532,paint);
    for(const x of [mid-1.921,mid+1.921]) B(x-.079,-.619,8.418,x+.079,-.132,10.888,paint);
    leadHead(mid,-.037,10.386,2.7,.637,white);
    turn(-1.2,0,3,()=>{
      wall(-13.6,0,.058,e,warm,[cut(-7.38,2.76,1.876,3.71,{rise:.403,count:3,grid:4,trim:ivory}),
        cut(-10.411,1.494,1.867,3.617,{rise:.392,trim:ivory}),cut(-3.174,1.36,1.887,3.688,{rise:.362,trim:ivory}),
        window(-8.683,2.041,5.892,1.794,2,{trim:ivory}),window(-3.813,1.641,5.817,1.941,1,{trim:ivory})],164);
      pipe(-12.65,0,.291,e);
    });
    flue(-1.177,5.421,.148,13.931,warm);
    flue(6.638,6.623,10.004,13.818,warm);
    turn(7.98,0,1,()=>{
      wall(0,24.467,.056,e,warm,[2.19,5.79,9.45,12.3,17.19,21.922].flatMap((x,j)=>[
        window(x,j%2?1.54:1.231,1.211,2.117,2,{trim:white,rise:.263}),window(x,1.312,5.164+(j%3)*.217,1.821,1,{trim:white})]),165);
      dentils(0,24.46,0,e-.134,.215,wenge);
      for(const x of [1.072,13.817,23.839])pipe(x,0,.22,e);
    });
    turn(0,13.6,0,()=>wall(-3.394,-1.2,.064,e,pressed,[window(-2.216,1.129,1.53,1.992)],166));
    turn(-3.394,13.6,3,()=>wall(-5.637,0,.062,e,pressed,
      [-4.166,-1.426].flatMap(x=>[window(x,1.394,1.558,2.166),window(x,1.311,5.278,2.174)]),167));
    turn(0,19.237,2,()=>wall(.513,3.394,.062,e,pressed,[window(1.9,1.32,1.523,2.151)],168));
    turn(-.513,19.237,3,()=>wall(-7.653,0,.051,e,pressed,[entry(-4.392,1.125,.167,2.594),window(-1.649,1.117,1.266,1.941)],169));
    turn(0,24.467,2,()=>wall(-7.98,-5.297,.063,e,pressed,[window(-6.594,1.194,5.084,2.218)],170));
    turn(5.297,24.467,1,()=>wall(0,2.423,.073,e,pressed,[],171));
    turn(0,26.89,2,()=>wall(-5.297,.513,.052,e,pressed,
      [entry(-.962,1.321,.165,2.612),window(-3.583,1.81,1.447,2.016,2),window(-2.768,1.966,5.148,1.912,2)],172));
    hip(-3.532,8.11,13.29,19.346,e,13.624,1.552,3.564,16.412,16.412,grey,grey,copper);
    hip(-.689,8.143,18.74,24.635,e,11.84,1.356,4.462,21.616,21.616,grey,grey,copper);
    hip(-.698,5.439,24.229,27.017,e,10.361,.668,4.171,25.615,25.615,grey,grey,copper);
    downlight(0,-.65,3.869);
  });
}

// 162. The flat-roofed extension at the entrance sits in front of an
// older cross-gabled red-brick house. The canopy meets surveyed door
// 2480697684 at y = 588.4. Leave space to walk up to both leaves.
export function george162() {
  group('圣乔治街 162 号 · 162 St George / canopy and stone gables');
  const h=7.84;
  turn(444.482,575.56,1,()=>{
    const openings=[entry(12.84,2.307,.181,3.019,{count:2,depth:.465,split:2.548,trim:zinc}),
      cut(16.793,2.26,.63,3.342,{trim:zinc,count:3,split:2.593})];
    for(const x of [2.165,6.148,9.23]) {
      openings.push(cut(x,1.706,1.116,3.517,{count:2,trim:ivory,split:2.825,room:1.913}));
    }
    for(const x of [2.165,6.148,9.23,12.84,16.794]) openings.push(cut(x,1.704,4.292,6.909,{count:2,split:6.099,trim:ivory}));
    wall(0,19.21,.071,h,pressed,openings,1620);
    for(const x of [2.165,6.148,9.23,12.84,16.794]) {
      B(x-1.103,-.079,3.52,x+1.103,.087,4.273,cream);
      for(let j=0;j<7;j++) B(x-.88+j*.281,-.125,3.62,x-.844+j*.281,-.046,4.181,ivory);
      drip(x-1.021,x+1.021,0,6.929,.144,.186,stone);
    }
    for(const x of [.276,3.779,7.559,10.619,14.481,18.932]) B(x-.18,-.183,.081,x+.18,.101,h-.294,dark);
    drip(-.109,19.278,0,h-.273,.21,.304,sill);
    B(10.727,-3.716,3.124,18.86,.194,3.397,cream);
    B(10.682,-3.75,3.399,18.919,.144,3.507,zinc);
    for(const x of [10.92,18.713]){
      B(x-.095,-3.518,.151,x+.095,-3.318,3.145,zinc);
      for(const y of [-.911,-2.49])downlight(x+(x<14?1.74:-1.74),y,3.109,2,.81);
    }
    B(11.286,-4.749,.052,14.374,.071,.173,stone);
    sign('162',12.86,-3.764,3.18,.733,.188,iron);
    turn(0,0,3,()=>wall(-12.33,0,.064,h,pressed,
      [-2.661,-6.434,-9.876].flatMap(x=>[window(x,1.627,1.177,2.459,2,{trim:ivory}),
        window(x,1.628,4.614,2.027,2,{trim:ivory})]),1622));
    turn(19.21,0,1,()=>wall(0,5.511,.079,h,pressed,[window(1.726,1.421,5.099,1.897)],1623));
    turn(0,12.33,2,()=>wall(-2.64,0,.077,h,pressed,[],1624));
    B(-.099,-.103,h-.03,19.26,5.56,h+.094,tar);
    B(-.036,5.54,h-.033,2.661,12.33,h+.096,tar);
    for(let j=1;j<8;j++) B(0,j*.661,h+.094,19.16,j*.661+.018,h+.109,zinc);
    // Higher 1920s masonry, side wings and twin gable returns.
    wall(2.64,19.91,h,8.498,pressed,[],1623,5.51);
    turn(19.91,5.51,1,()=>wall(0,13.761,.078,8.498,pressed,
      [2.108,5.2,8.113,11.073].flatMap(x=>[window(x,1.209,1.196,2.168),window(x,1.036,5.24,1.893)]),1625));
    turn(2.64,5.51,3,()=>wall(-13.761,0,.075,8.498,pressed,
      [-10.686,-7.724,-3.176].flatMap(x=>[window(x,1.48,1.217,2.292,2),window(x,1.219,5.371,2.092)]),1626));
    turn(0,19.271,2,()=>wall(-19.91,-12.16,.079,8.498,pressed,[window(-17.566,1.452,1.421,2.061),window(-16.031,1.832,5.211,2.036,2)],1627));
    turn(12.16,19.271,1,()=>wall(0,10.021,.048,7.922,pressed,
      [2.711,6.51].flatMap(x=>[window(x,1.576,1.497,2.127),window(x,1.514,4.714,2.172)]),1628));
    turn(0,29.292,2,()=>wall(-12.16,-2.521,.047,7.92,pressed,
      [entry(-6.977,1.539,.174,2.913,{wood:true}),window(-9.882,1.149,1.218,2.064),window(-4.497,1.181,4.415,2.448)],1629));
    turn(2.521,19.271,3,()=>wall(-10.021,0,.066,7.92,pressed,[window(-4.448,1.209,1.264,2.296)],1631));
    turn(0,19.271,2,()=>panel(-12.16,-2.64,0,7.916,8.498,pressed));
    B(2.512,19.18,.147,2.666,19.317,8.493,pressed);
    B(19.185,5.47,.147,19.919,5.588,7.925,pressed);
    hip(2.374,20.156,5.281,19.504,8.492,12.423,7.915,16.891,9.979,15.617,slate,tar,zinc);
    hip(2.331,12.403,19.046,29.391,7.914,11.446,5.54,9.44,22.881,25.136,slate,tar,zinc);
    for(const x of [6.361,16.594]) {
      const l=3.307, r=1.393;
      const a=new V(x-l,5.194,8.416),b=new V(x+l,5.194,8.416);
      const u=new V(x-r,5.194,10.597),v=new V(x+r,5.194,10.597);
      quad(a,new V(x-r,5.194,8.416),u,u,pressed);
      quad(new V(x+r,5.194,8.416),b,v,v,pressed);
      wall(x-r,x+r,8.416,10.597,pressed,[window(x,1.27,8.991,1.335,2,{trim:ivory})],1632,5.194);
      triangle(x,5.194,10.597,r,1.587,pressed);
      linedGable(x,4.841,10.311,8.416,12.213,6.842,slate,ivory);
      for(const k of both) for(let j=1;j<12;j++){
        const a=x+k*j*.283,z=12.091-j*.313;
        B(a-.043,4.974,z-.159,a+.043,5.161,z,white);
      }
    }
    for(const [x,y] of [[4.323,14.54],[17.573,15.153]])flue(x,y,10.071,13.733,pressed);
    for(const x of [8.47,10.64,12.86])vent(x,12.636,12.426,.613,.215);
    intake(5.436,-.042,.309,1.411,.579);
  });
}
