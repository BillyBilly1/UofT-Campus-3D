// 23 Queen's Park faces the park. The south door stands at the
// turning circle and the north door faces 99 Wellesley Street West.
import { whitneyDoors } from '../../../../../simulation/campus/quad-park.js';
import { landing,flightLength } from '../../../../../simulation/campus/civic-stairs.js';
import { quad,tri,rod,v,Z,M,pair,emitter,letters } from '../../park-east/common.js';
import { patchMesh } from '../../../core/shapes.js';
import { shell,bed,pilaster,cap,edge,jamb,soot,groove,lead,black,brass,
  glass,backing,lamp,nickel,band,florets,jambFace,hood,mould,orders,crown } from './whitney-stone.js';
const granite=new M(0x9e9689,.0216),facing=new M(0xb1a696,.0216),
  iron=new M(0x282629,.37),gold=new M(0xad8b51,.57),bright=new M(0xe9dfce,.41),
  opal=new M(0xe6d9be,1.341),oldGlass=new M(0x929d98,-6);
function incline(f,x,p){
  const end=flightLength(p),h=landing(p),r=p.width/2;
  f.ledge(x-r,x+r,.081,h,-.617,p.depth,granite);
  for(let j=0;j<p.count;j++){
    const d=p.depth+j*p.tread,t=h-j*p.rise;
    f.ledge(x-r,x+r,.083,t-.046,d,d+p.tread,granite);
    f.ledge(x-r-.021,x+r+.022,t-.051,t,d-.002,d+p.tread+.025,facing);
    f.panel(x-r,x+r,t-.076,t-.057,d+p.tread+.007,soot);
    for(const s of j%2?[0]:pair){
      const u=x+s*.946;
      quad(f.at(u-.004,t+.003,d),f.at(u+.005,t+.003,d),
        f.at(u+.005,t+.003,d+p.tread),f.at(u-.004,t+.003,d+p.tread),bed);
    }
  }
  for(const s of pair){
    const u=x+s*(r+.211);
    const run=[[.177,h+.955],[p.depth+.131,h+.955],
      [end+.135,p.base+.936],[end+.518,p.base+.936]];
    for(let j=1;j<run.length;j++){
      const [a,z]=run[j-1],[b,t]=run[j];
      const at=(q,k,d)=>f.at(u+q,k,d);
      for(const sign of pair){
        const k=sign*.261;
        const pa=[at(k,.095,a),at(k,.095,b),at(k,t,b),at(k,z,a)];
        quad(...(sign>0?pa:pa.reverse()),pilaster);
      }
      quad(at(-.283,z,a),at(.283,z,a),at(.283,t,b),at(-.283,t,b),cap);
      for(const y of [-.282,.283]){
        const a0=at(y,z-.114,a),b0=at(y,t-.114,b),b1=at(y,t,b),a1=at(y,z,a);
        quad(...(y>0?[a0,b0,b1,a1]:[a0,a1,b1,b0]),bed);
      }
      if(j===3)f.ledge(u-.329,u+.331,.127,t+.023,a,b+.101,pilaster);
      const hand=u-.367*s;
      rod(f.at(hand,z+.117,a),f.at(hand,t+.117,b),.032,nickel,8);
      rod(f.at(hand,t+.117,b),f.at(hand,t-.212,b),.027,nickel,7);
      rod(f.at(hand,t-.206,b),f.at(u,t-.204,b),.024,nickel,6);
    }
  }
  const a=p.depth+.243,b=end-.051;
  rod(f.at(x,h+.976,a),f.at(x,p.base+.967,b),.039,nickel,9);
  for(const t of [0,.5,1]){
    const d=a+(b-a)*t;
    const foot=h-p.rise*Math.floor((d-p.depth)/p.tread);
    rod(f.at(x,foot-.056,d),f.at(x,h+.975+(p.base-h-.006)*t,d),.031,nickel,7);
    rod(f.at(x,foot,d),f.at(x,foot+.037,d),.097,lead,8,.058);
  }
}
// Five carved iron arms below opaline globe fixtures, seen only on the
// south steps. The lanterns by the guns stand apart from the masonry.
function fiveGlobes(f,x,d){
  const pole=(z,h,r,t=r)=>rod(f.at(x,z,d),f.at(x,h,d),r,iron,10,t);
  pole(1.079,1.418,.083,.061);pole(1.409,3.689,.061,.046);
  pole(3.641,4.026,.103,.127);
  for(const [u,k] of [[0,0],[.434,0],[-.434,0],[0,.386],[0,-.386]]){
    const q=f.at(x+u,0,d+k),a=u===0&&k===0?4.274:3.928;
    const up=z=>q.add(Z.scale(z));
    if(u||k){
      rod(f.at(x,3.469,d),up(3.469),.107,iron,4);
      rod(up(3.231),up(3.72),.046,black,7);
    }
    rod(up(a-.326),up(a-.134),.069,iron,8,.117);
    for(const dz of [.257,.164,.104])rod(up(a-dz),up(a-dz+.044),.121,iron,9,.112);
    patchMesh(10,7,opal,(u,t)=>{
      const angle=u*2*Math.PI,k=Math.PI*(t-.5)*.974,r=.211*Math.cos(k);
      return q.add(v(r*Math.cos(angle),r*Math.sin(angle),a+.072+.233*Math.sin(k)));
    },true);
  }
  emitter(f.at(x,3.921,d),4.76,38,0xffdaa1);
}
function portalHood(f,x,z,r,rise,h){
  const profile=[
    [0,-.379],[0,-.227,black],[.064,-.207,brass],[.077,-.173,jamb],
    [.087,-.131,pilaster],[.125,-.077,edge],[.174,-.078,cap],
    [.192,-.118,bed],[.216,-.067,bed],[.269,-.013,cap],[.31,.022,edge],
    [.366,.047,pilaster],[.391,-.022,soot],[.456,-.022,jamb],[.517,.08,edge],
    [.531,.176,pilaster],[.589,.218,cap],[.642,.162,bed],[.711,.209,edge],
    [.725,.269,pilaster],[.778,.262,cap],[.839,.161,bed],[.871,.0,shell],
  ];
  orders(f,x,z,r,rise,profile,.309,12);
  for(const s of pair)for(let j=1;j<profile.length;j++){
    const [a,d]=profile[j-1],[b,k,m]=profile[j];
    const u=x+s*(r+a),q=x+s*(r+b);
    const ps=[f.at(q,h,k),f.at(u,h,d),f.at(u,z,d),f.at(q,z,k)];
    quad(...(s>0?ps:ps.reverse()),m);
  }
  for(const s of pair)for(const v of [.147,.287,.531,.709]){
    const a=x+s*(r+v),d=v*.43-.084;
    for(const [b,t,rad] of [[h,h+.272,.096],[h+.249,h+.34,.107],[z-.116,z+.017,.114]]){
      rod(f.at(a,b,d),f.at(a,t,d),rad,cap,7,rad*.835);
    }
  }
  const R=r+.871;
  const point=(t,k)=>f.at(x+t*R,z+crown(t,rise+.871,.309),k);
  const phase=j=>Math.sign(j)*(1-(1-Math.abs(j)/12)**2);
  for(let j=-12;j<12;j++){
    const l=phase(j),u=phase(j+1);
    quad(point(u,0),point(l,0),f.at(x+l*R,7.716),f.at(x+u*R,7.716),shell);
    const l1=f.at(x+l*r,z+crown(l,rise,.309),-.384),u1=f.at(x+u*r,z+crown(u,rise,.309),-.384);
    const pl=f.at(x+l*r,z,-.384),pu=f.at(x+u*r,z,-.384);
    if(j===-12)tri(pu,pl,u1,oldGlass);
    else if(j===11)tri(pu,pl,l1,oldGlass);
    else quad(pu,pl,l1,u1,oldGlass);
  }
  for(const s of pair){
    const u=x+s*(r+.531);
    florets(f,u-.33,u+.33,z+.882,.196,1,.651);
    florets(f,x+s*.974-.175,x+s*.974+.177,z+1.471,.084,1,.296,true);
  }
  for(const s of [-.63,0,.63]){
    const u=x+r*s,v=z+crown(s,rise,.309)-.119;
    f.ledge(u-.047,u+.047,z,v,-.408,-.321,brass);
    hood(f,u,z+.157,r*.248,v-z-.267,-.298,.043,.063,6);
  }
}
function doors(f,x,h,z,r,place){
  const k=h+2.393;
  f.ledge(x-r-.052,x+r+.052,h-.041,h+.031,-.866,-.005,nickel);
  f.panel(x-r-.219,x+r+.211,h-.116,z+1.822,-3.19,backing);
  f.ledge(x-r-.418,x+r+.414,h-.119,h-.013,-3.201,-.407,bed);
  f.ledge(x-r-.446,x+r+.417,z+1.602,z+1.811,-3.21,-.384,bed);
  for(const s of pair){
    const a=x+s*(r+.051);
    jambFace(f,a,h,z+1.824,-3.271,-.38,backing);
    f.ledge(x+s*.382-.069,x+s*.382+.067,h,z,-2.311,-2.184,brass);
  }
  f.panel(x-r,x+r,h,z,-.396,glass);
  for(const u of [x-r,x,x+r]){
    f.ledge(u-.054,u+.054,h+.004,k,-.446,-.309,brass);
    f.panel(u-.022,u+.021,h+.014,k,-.302,nickel);
  }
  f.ledge(x-r,x+r,k-.065,k+.058,-.426,-.27,brass);
  f.ledge(x-r,x+r,z-.129,z+.035,-.424,-.265,brass);
  for(const s of pair){
    const u=x+s*r*.5;
    f.ledge(u-r*.481,u+r*.484,h+.021,h+.216,-.401,-.276,brass);
    f.panel(u-r*.401,u+r*.396,h+.082,h+.174,-.269,lead);
    const a=x+s*.186;
    rod(f.at(a,h+.829,-.217),f.at(a,h+1.247,-.217),.021,brass,7);
    for(const t of [h+.832,h+1.243])rod(f.at(a,t,-.216),f.at(a,t,-.331),.022,gold,7);
    f.ledge(u-r*.348,u+r*.332,h+.968,h+1.026,-.515,-.425,gold);
    f.ledge(u-.127,u+.126,h+1.176,h+1.232,-.395,-.357,bright);
    f.panel(u-.108,u+.103,h+1.2,h+1.207,-.353,black);
    if(place==='south'){
      // Vertical notices on both leaves. The type cannot be recovered.
      f.panel(u-.126,u+.119,h+1.53,h+1.862,-.354,bright);
      f.panel(u-.108,u+.101,h+1.809,h+1.829,-.349,soot);
      for(const [y,r] of [[1.776,.069],[1.751,.082],[1.716,.067],[1.667,.091],[1.646,.091],[1.626,.077]])
        f.panel(u-r,u+r,h+y,h+y+.006,-.347,lead);
      f.panel(u-.042,u+.043,h+1.562,h+1.592,-.348,soot);
    }
  }
  if(place==='west')letters(f,'23',x-r*.508,h+1.689,.519,.278,-.332,bright);
  rod(f.at(x,z+1.324,-.123),f.at(x,z+.712,-.123),.018,brass,6);
  rod(f.at(x,z+.709,-.123),f.at(x,z+.563,-.123),.062,iron,8,.204);
  rod(f.at(x,z+.561,-.123),f.at(x,z+.294,-.123),.184,lamp,8,.088);
  for(const s of pair)rod(f.at(x+s*.186,z+.56,-.071),f.at(x+s*.101,z+.296,-.071),.011,iron,5);
  emitter(f.at(x,z+.301,.187),4.114,45,0xffd6a1);
}
function westPediment(f,x){
  f.ledge(x-2.495,x+2.495,6.348,7.071,-.053,.503,pilaster);
  band(f,x-2.661,x+2.661,6.501,.567,.192);
  florets(f,x-2.438,x+2.438,6.754,.529,9,.427,true);
  const top=8.131,r=2.664;
  tri(f.at(x+r,7.036,.536),f.at(x-r,7.036,.536),f.at(x,top,.536),shell);
  for(const s of pair){
    const a=x+s*r;
    rod(f.at(a,7.041,.512),f.at(x,top,.512),.111,edge,7);
    rod(f.at(a,6.931,.506),f.at(x,top-.11,.506),.107,bed,7);
    for(const u of [.315,.974,1.567,2.057]){
      const h=top-.134-u*.409,k=x+s*u;
      hood(f,k,7.011,.216,Math.max(.082,h-7.289),.641,.071,.368,5);
    }
    f.ledge(a-.177,a+.181,1.968,7.117,-.011,.551,pilaster);
    for(const z of [2.301,4.787,6.43,7.097])band(f,a-.25,a+.246,z,.651,.133);
  }
}
export function entrance(f,x,width,place){
  const p=whitneyDoors[place],top=landing(p),end=flightLength(p);
  const z=top+2.756,r=place==='south'?1.118:1.055,rise=place==='west'?1.448:1.554;
  incline(f,x,p);
  f.panel(x-width/2,x+width/2,.048,top,0,bed);
  f.panel(x-width/2,x-r-.871,top,7.716,0,shell);
  f.panel(x+r+.871,x+width/2,top,7.716,0,shell);
  portalHood(f,x,z,r,rise,top);
  doors(f,x,top,z,r,place);
  for(const s of pair){
    const u=x+s*(r+1.096);
    f.ledge(u-.201,u+.204,1.614,6.896,-.04,.343,pilaster);
    f.ledge(u-.137,u+.137,2.219,6.574,.328,.432,cap);
    for(const t of [top+.37,top+.536,6.21,6.643])band(f,u-.264,u+.268,t,.496,.167);
    if(place==='south')fiveGlobes(f,x+s*(p.width*.5+.214),end+.317);
  }
  if(place==='west')westPediment(f,x);
  else{
    band(f,x-2.439,x+2.439,6.976,.297,.248);
    florets(f,x-2.178,x+2.178,7.321,.038,8,.453);
  }
}
