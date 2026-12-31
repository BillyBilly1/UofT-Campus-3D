// Infrastructure Ontario, MAG Tribunal Consolidation, photo 1. View
// south into 25, towards the fin screen on the right. The six-step
// flight, staggered bevels and spacing were fitted to the 5 glass bays.
import { B,M,v,quad,rod,span,group,glazing,panel,zinc,oak,ash,emitter } from '../../axis-north/fabric.js';
import { label } from '../../yonge-mid/finishes.js';
import { drew25 as gate,drewPlanters } from './drew-site.js';
import { casting,stone,granite,shutter,pitch,warm } from './drew-concrete.js';
import { exposedAggregate } from '../../../../../engine/materials/masonry.js';
const steel=new M(0xc4c7c7,.47),chrome=new M(0xe0e0d7,.465),shadow=new M(0x545253,.45);
const seal=new M(0x282824,.412),screen=new M(0xc9cbc7,.46),ink=new M(0x16181a,.4);
const flower=new M(0xad4333,.405),leaf=new M(0x58712f,.41),wood=new M(0xb67b4e,.0218);
const light=new M(0xf9ebc7,1.182),soffit=new M(0xb2ad9e,.0214),glass=glazing(-7);
export const pink=new M(0xb69580,exposedAggregate),edge=new M(0xd1b6a0,exposedAggregate);
const {edge:foot,tread,count,rise,pavement:base,rampWest:west,toe,door,rails}=gate;
const top=base+count*rise,yTop=foot-count*tread;
function approach(){
  const apron=x=>v(x,gate.crossing,gate.gutter);
  quad(v(west,-217.863,base),v(rails[0],-217.863,base),apron(rails[0]),apron(west),granite);
  B(1449.521,-229.05,.116,1462.132,-217.863,base,stone);
  for(let i=0;i<7;i++)B(1449.795+i*1.722,-228.912,base-.002,1449.812+i*1.722,-217.927,base+.005,granite);
  for(const y of [-223.356,-221.592,-219.828,-218.064]){
    B(1450.11,y-.011,base-.002,1462.122,y+.012,base+.005,granite);
  }
  B(west,door-.321,.156,1461.111,yTop,top-.083,granite);
  B(west,door-.321,top-.083,1461.111,door-.086,top,granite);
  B(west,door-.086,top-.083,1461.139,yTop,top,stone);
  for(let i=0;i<count;i++){
    const y=foot-i*tread,h=base+(i+1)*rise;
    B(rails[0],y-tread-.007,.187,1461.091,y,h-.048,granite);
    B(rails[0],i===count-1?yTop:y-tread-.009,h-.052,1461.114,y+.027,h,stone);
    B(rails[0],y+.024,h-.026,1461.114,y+.034,h-.009,shutter);
  }
  for(const x of rails){
    for(const [y,h]of [[foot+.273,base],[foot-.845,base+3*rise],[yTop-.379,top]]){
      rod(v(x,y,h),v(x,y,h+.922),.025,steel,8);
      rod(v(x,y,h),v(x,y,h+.046),.067,chrome,10);
    }
    const run=[v(x,foot+.371,base+.701),v(x,foot+.371,base+.924),
      v(x,foot+.022,base+.924),v(x,yTop+.029,top+.919),v(x,yTop-.452,top+.919)];
    for(let j=1;j<run.length;j++)rod(run[j-1],run[j],.031,chrome,8);
  }
  const ramp=(x,y,d=0)=>v(x,y,base+d+(top-base)*(toe-y)/(toe-yTop));
  quad(ramp(west,yTop),ramp(rails[0],yTop),ramp(rails[0],toe),ramp(west,toe),granite);
  for(const x of [west,rails[0]]){
    const r=x===west?x-.132:x+.132;
    quad(ramp(x,yTop,.14),ramp(x,toe,.14),v(x,toe,.139),v(x,yTop,.139),stone);
    quad(ramp(r,toe,.14),ramp(r,yTop,.14),v(r,yTop,.139),v(r,toe,.139),granite);
    quad(ramp(x,yTop,.14),ramp(r,yTop,.14),ramp(r,toe,.14),ramp(x,toe,.14),edge);
    for(const h of [.704,.923])rod(ramp(x,yTop,h),ramp(x,toe,h),.029,steel,8);
    for(let i=0;i<=6;i++){
      const u=toe+(yTop-toe)*i/6;
      rod(ramp(x,u),ramp(x,u,.938),.028,steel,8);
    }
  }
  for(const [x,y] of drewPlanters){
    B(x-.641,y-.47,.207,x+.641,y+.47,.627,granite);
    B(x-.66,y-.492,.601,x+.66,y+.492,.685,stone);
    B(x-.603,y-.431,.681,x+.603,y+.431,.689,seal);
    for(let i=0;i<7;i++){
      const u=x+.455*Math.cos(1.84*i),t=y+.295*Math.sin(i*1.84);
      rod(v(u,t,.68),v(u,t,.866),.147,leaf,7,.21);
      rod(v(u,t,.847),v(u+.063,t,.973),.086,flower,6,.051);
    }
  }
}
// The stainless fins reverse curvature above their base sockets. Curved
// rails connect their front and rear edges, leaving open sky between them.
function ribbon(){
  function at(t,h){
    const s=t*Math.PI*2.23, f=h/7.84;
    return v(1451.331-1.634*t+.224*Math.sin(s+.9*f),
      -227.924+5.768*t+.394*Math.sin(s+2.87*f),.378+h);
  }
  for(let i=0;i<=32;i++){
    const t=i/32,H=7.184+.558*Math.cos(t*6.791)+.147*Math.sin(t*3.51);
    const a=at(t,0),b=at(t,H);
    rod(a,b,.058,screen,8);
    rod(a,v(a.x,a.y,.199),.073,shadow,8);
    if(!i)continue;
    const f=(i-1)/32,K=7.184+.558*Math.cos(f*6.791)+.147*Math.sin(f*3.51);
    for(const h of [.061,.885])rod(at(t,h),at(f,h),.047,steel,6);
    rod(at(t,H-.541),at(f,K-.541),.062,chrome,8);
  }
}
function vestibule(){
  span([1461.113,door],[1452.841,door],w=>{
    B(-.028,-1.578,top-.18,w+.102,7.713,top,stone);
    B(-.029,.143,top,w,7.722,top+.018,soffit);
    B(-.031,.592,top,.034,7.691,8.119,wood);
    B(w-.021,.518,top,w+.123,7.697,8.119,granite);
    B(0,7.67,top,w,7.909,8.115,wood);
    // paired dark lift doors, oak wall, steel reveals
    for(const x of [1.816,3.979]){
      B(x-.891,7.47,top,x+.891,7.671,3.722,chrome);
      for(const u of [x-.761,x+.009])B(u,7.419,top,u+.751,7.548,3.607,ink);
      B(x-.193,7.397,3.346,x+.193,7.421,3.473,steel);
    }
    for(let i=0;i<16;i++){
      const z=top+i*.173,y=2.689+i*.285;
      B(5.463,y,z,7.739,y+.307,z+.178,pitch);
      B(5.431,y-.023,z+.138,7.742,y+.318,z+.179,stone);
      rod(v(5.37,y,z),v(5.37,y,z+1.072),.019,steel,5);
    }
    B(4.792,7.178,top+2.584,7.907,7.679,top+2.771,stone);
    for(let j=0;j<15;j++){
      const y=6.912-j*.293,z=top+2.766+j*.181;
      B(4.104,y,z,5.316,y+.311,z+.184,ink);
      B(4.093,y-.01,z+.147,5.334,y+.331,z+.185,stone);
      rod(v(5.361,y,z),v(5.361,y,z+.991),.014,shadow,6);
    }
    rod(v(5.36,7.218,top+3.761),v(5.36,2.81,top+6.477),.034,steel,7);
    B(.258,7.143,top+5.375,4.205,7.685,top+5.483,granite);
    B(.237,2.194,top+5.333,5.346,2.833,top+5.478,stone);
    B(.022,7.391,1.592,.713,7.63,3.338,seal);
    for(let i=0;i<4;i++)B(.111,7.362,2.004+i*.221,.574,7.41,2.053+i*.221,steel);
    for(let i=0;i<5;i++)B(.488+i*1.507,1.112,top+.014,.505+i*1.507,7.691,top+.02,granite);
    for(let i=0;i<6;i++)B(.183,1.034+i*1.062,top+.015,7.992,1.059+i*1.062,top+.022,granite);
    rod(v(5.37,2.692,top+1.093),v(5.37,7.105,top+3.774),.036,steel,7);
    rod(v(.073,3.15,7.481),v(8.128,3.15,7.481),.242,steel,12);
    for(let i=0;i<10;i++)rod(v(.263+i*.768,3.15,7.481),v(.29+i*.768,3.15,7.481),.249,shadow,12);
    for(const y of [1.79,4.45,6.439]){
      B(1.276,y,6.163,3.609,y+.073,6.289,steel);
      B(1.291,y-.005,6.146,3.611,y+.078,6.199,light);
      for(const x of [1.521,3.42])rod(v(x,y,6.26),v(x,y,8.025),.014,shadow,5);
    }
    for(let i=0;i<5;i++){
      const l=i*w/5,r=(i+1)*w/5;
      panel(l,r,.038,3.941,8.112,glass);
      B(l-.035,-.036,3.952,l+.038,.091,8.128,ink);
    }
    const cuts=[0,1.39,2.904,4.141,5.378,6.884,w];
    for(let i=1;i<cuts.length;i++){
      const a=cuts[i-1],b=cuts[i];
      panel(a,b,.011,top+.071,3.643,glass);
      B(a-.053,-.087,top,a+.054,.068,3.648,ink);
      for(const z of [top+.04,2.368,3.591])B(a,-.049,z-.043,b,.059,z+.053,seal);
      if(i===3||i===4){
        const x=4.141+(i===3?-.13:.13);
        rod(v(x,-.167,1.844),v(x,-.167,2.764),.022,steel,8);
        for(const z of [1.906,2.694])rod(v(x,-.166,z),v(x,.019,z),.024,steel,8);
      }
    }
    B(-.038,-.167,3.564,w+.04,.218,4.058,ink);
    label('THE GEORGE DREW BUILDING',2.045,-.193,3.721,3.63,.177,chrome);
    label('EDIFICE GEORGE DREW',5.687,-.193,3.721,3.119,.177,chrome);
    rod(v(4.181,-.207,3.934),v(4.239,-.207,3.992),.011,chrome,5);
    label('25',7.875,-.195,3.679,.479,.254,light);
    emitter(v(4.451,3.341,5.169),7.045,42,0xffdfbc,3);
  });
}
export function drewEntrance(){
  group('乔治·德鲁楼二十五号门廊 · George Drew 25 Grosvenor');
  approach();ribbon();vestibule();
  B(1449.637,-231.346,7.975,1461.863,-226.877,8.787,pink);
  B(1451.153,-230.311,7.939,1461.107,-227.006,8.024,soffit);
  for(let j=0;j<17;j++)B(1449.726+j*.711,-226.891,7.979,1449.748+j*.711,-226.856,8.758,granite);
  for(const y of [-229.827,-228.655,-227.481])for(let j=0;j<5;j++){
    const x=1453.421+j*1.65;
    rod(v(x,y,7.896),v(x,y,7.972),.117,pitch,10);
    rod(v(x,y,7.883),v(x,y,7.895),.077,warm,10);
  }
  B(1449.334,-231.094,.108,1451.898,-228.606,8.224,pink);
  B(1451.823,-231.418,.102,1452.851,-230.159,8.015,granite);
  for(const x of [1452.274,1452.706])B(x-.008,-230.171,.179,x+.011,-230.134,7.979,shutter);
  for(const z of [1.801,3.811,5.841,7.719])B(1451.827,-230.166,z,1452.851,-230.13,z+.019,shadow);
  // Return the stair handrail into the concrete pier.
  rod(v(1460.783,-227.212,2.055),v(1462.076,-227.212,2.055),.026,steel,7);
  span([1463.97,-226.51],[1462.06,-227.2],w=>label('25',w*.536,-.084,3.881,.827,.554,shutter));
}
