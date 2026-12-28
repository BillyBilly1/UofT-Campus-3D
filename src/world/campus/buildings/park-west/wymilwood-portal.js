// Stone doorcase, portico and recessed double leaves. Heritage Planning
// figure 18 is the source for the stepped plinths and half-round pediment.
import { M, B, v, Z, tri, quad, rod, letters, emitter, segment } from '../park-east/common.js';
import { sides, iron, lead, zinc, cutWall } from '../quad/core/joinery.js';
import { boxSection } from '../quad/core/sport.js';
import { falconerStairs as stair, falconerEnds, stairTop } from '../../../../simulation/campus/park-west.js';
import { old, cut, sand, shadow, pale, buff, copper, patina, gold, wood, ebony,
  plaster, grille, pane, lamp, room, oak, block, window84, bond } from './wymilwood-stone.js';

const ink=new M(0x231f1e,.17),tablet=new M(0x736654,.41),patinated=new M(0x5f5740,.42),
  letter=new M(0xd9c59a,.37),leaf=new M(0x908371,.0212),aged=new M(0x40362f,.0212);
const pi=Math.PI, floor=stairTop(stair), spring=3.511;
function approach(){
  const {x,y,rise}=stair;
  let a=x-1.054;
  for(const [i,u] of falconerEnds.entries()){
    const b=x+u,z=floor-rise*i,w=i<5?.941:1.384;
    B(a,y-w,.137,b,y+w,z-.039,sand);
    B(a-.007,y-w-.014,z-.049,b+.027,y+w+.018,z,cut);
    B(b+.019,y-w-.008,z-.039,b+.034,y+w+.007,z-.012,buff);
    if(i===5||!i)for(const s of sides)B(a+.004,y+s*.635,z-.002,b+.014,y+s*.635+.009,z+.003,shadow);
    a=b;
  }
  for(const s of sides){
    B(x-.041,y+s*.977,.122,x+1.942,y+s*1.406,.525,sand);
    B(x+.047,y+s*1.08,.501,x+1.945,y+s*1.351,.588,cut);
  }
  const r=y+.756;
  const p=v(x+.504,r,2.14),q=v(x+1.988,r,1.387);
  rod(p,q,.022,grille,9);
  for(const [u,z] of [[.574,floor],[1.903,.626]]){
    const h=2.14-.753*(u-.504)/1.484;
    rod(v(x+u,r,z),v(x+u,r,h),.021,grille,8);
    rod(v(x+u,r,z-.005),v(x+u,r,z+.039),.059,iron,9,.039);
  }
  rod(q,v(q.x+.175,q.y,q.z),.023,grille,8);
  rod(p,v(p.x-.208,p.y,p.z),.024,grille,8);
}
function column(f,u,d){
  block(f,u-.251,u+.251,.462,.59,d+.273,sand,d-.279);
  block(f,u-.269,u+.269,.586,.651,d+.288,cut,d-.291);
  block(f,u-.231,u+.231,.648,1.283,d+.245,buff,d-.248);
  block(f,u-.256,u+.256,1.284,1.341,d+.276,sand,d-.282);
  block(f,u-.286,u+.286,1.338,1.401,d+.302,pale,d-.298);
  block(f,u-.231,u+.231,1.398,1.459,d+.239,cut,d-.229);
  const profile=[[1.446,.201],[1.479,.204],[1.512,.178],[1.523,.193],[1.557,.192],
    [1.587,.163],[1.614,.16],[1.628,.17],[1.646,.17],[1.671,.153],[2.197,.157],
    [2.971,.151],[4.179,.139],[4.197,.164],[4.236,.168],[4.254,.137],[4.36,.179],
    [4.397,.212],[4.435,.219],[4.45,.211],[4.484,.234],[4.524,.235]];
  for(let i=1;i<profile.length;i++){
    const [z,r]=profile[i-1],[t,w]=profile[i];
    rod(f.at(u,z,d),f.at(u,t,d),r,i===10||i===11?buff:i===14?leaf:cut,20,w);
  }
  for(let j=0;j<20;j++){
    const t=pi*j/10;
    const p=(r,z)=>f.at(u+r*Math.cos(t),z,d+r*Math.sin(t));
    rod(p(.146,4.244),p(.19,4.369),.018,sand,6,.029);
    rod(p(.19,4.369),p(.226,4.412),.028,buff,6,.016);
  }
  block(f,u-.247,u+.247,4.51,4.571,d+.257,cut,d-.254);
  block(f,u-.276,u+.276,4.564,4.631,d+.293,pale,d-.272);
  block(f,u-.312,u+.312,4.629,4.682,d+.32,sand,d-.314);
  for(let j=-2;j<=2;j++)block(f,u+j*.108-.037,u+j*.108+.037,4.674,4.797,d+.331,cut,d+.163);
}
function nameTablet(f,c){
  const x=c+1.126,d=1.51;
  f.ledge(x-.208,x+.21,.939,1.174,d-.066,d,tablet);
  for(const k of [.954,1.156])f.ledge(x-.199,x+.201,k,k+.008,d,d+.006,gold);
  for(const s of sides){
    f.ledge(x+s*.194-.004,x+s*.194+.004,.958,1.158,d,d+.008,gold);
    for(const z of [.975,1.13])rod(f.at(x+.176*s,z,d),f.at(x+.176*s,z,d+.015),.009,letter,7);
  }
  letters(f,'FALCONER',x,1.074,.323,.055,d+.014,letter);
  letters(f,'HALL',x,.988,.187,.054,d+.014,letter);
  const a=c+1.772;
  f.ledge(a-.104,a+.11,1.817,1.961,-.056,.048,tablet);
  letters(f,'84',a,1.84,.163,.094,.064,letter);
}
function lampion(f,c){
  const p=(z)=>f.at(c,z,.479);
  rod(p(4.131),p(4.211),.118,grille,11,.163);
  rod(p(3.887),p(4.163),.015,ink,7);
  rod(p(3.82),p(3.923),.16,iron,8,.029);
  rod(p(3.59),p(3.824),.098,lamp,8,.137);
  rod(p(3.557),p(3.604),.062,grille,8,.114);
  for(let j=0;j<8;j++){
    const t=j*pi/4;
    const u=(r,z)=>f.at(c+Math.cos(t)*r,z,.479+r*Math.sin(t));
    rod(u(.104,3.584),u(.151,3.838),.011,ink,5);
    rod(u(.146,3.832),u(.033,3.915),.012,ink,5);
  }
  emitter(p(3.677),5.27,12.37,0xffd596,2);
}
function leaves(f,c){
  const l=c-.927,r=c+.927,t=3.418,d=-.914;
  // The Hall's tiled landing and panelling remain visible behind the
  // glazed oak leaves. The stone vault encloses the recessed doorway.
  f.ledge(l-.139,r+.132,floor-.063,floor,-4.6,d+.128,sand);
  f.ledge(l-.154,r+.164,3.695,3.901,-4.5,-1.103,plaster);
  f.panel(l-.196,r+.194,floor,3.794,-4.471,room);
  for(const s of sides){
    const u=c+s*.911;
    f.ledge(u-.094,u+.091,floor,3.776,-4.5,-.957,wood);
    f.ledge(u-.089,u+.086,floor,t+.099,d-.164,d+.073,ebony);
    f.ledge(u-.104,u+.107,t-.082,t+.087,d-.13,d+.107,oak);
    const x=c+.409*s;
    f.panel(x-.367,x+.366,floor+.477,t-.051,d-.062,pane);
    for(const k of [-.361,.361]){
      f.ledge(x+k-.047,x+k+.047,floor,t,d-.111,d+.022,ebony);
      f.ledge(x+k-.024,x+k+.023,floor+.201,t-.068,d+.016,d+.052,wood);
    }
    for(const z of [floor+.046,floor+.469,t-.141])f.ledge(x-.374,x+.374,z,z+.123,d-.11,d+.043,ebony);
    f.ledge(x-.358,x+.356,floor+.147,floor+.505,d-.085,d-.021,wood);
    block(f,x-.289,x+.293,floor+.204,floor+.432,d+.012,ebony,d-.037);
    for(const u of [x-.12,x+.12])f.ledge(u-.017,u+.017,floor+.557,t-.091,d-.044,d-.017,wood);
    for(let j=0;j<3;j++)f.ledge(x-.316,x+.315,t-.342-j*.299,t-.313-j*.299,d-.038,d-.011,wood);
    for(const k of [0,1]){
      const w=c+s*.139;
      rod(f.at(w,floor+.858+.332*k,d+.015),f.at(w,floor+.858+.332*k,d+.181),.018,gold,8);
    }
    rod(f.at(c+s*.139,floor+.839,d+.179),f.at(c+s*.139,floor+1.221,d+.179),.022,gold,9);
    for(const z of [floor+.175,floor+.536,t-.373])f.ledge(x-.31,x+.311,z,z+.029,d+.018,d+.051,wood);
  }
  f.ledge(l-.046,r+.049,t-.038,t+.121,d-.101,d+.082,wood);
  f.ledge(c-.039,c+.039,floor,t,d-.056,d+.056,ebony);
  f.ledge(c-.61,c-.539,floor+.776,floor+.991,d+.053,d+.083,gold);
  f.ledge(c+.266,c+.469,2.614,2.847,d-.001,d+.015,plaster);
  for(let i=0;i<4;i++)f.panel(c+.289,c+.446,2.742+i*.023,2.746+i*.023,d+.018,shadow);
  for(let j=0;j<4;j++)f.ledge(l+.031,r-.027,floor+j*.189,floor+(j+1)*.189,-4.138,-3.718+j*.314,oak);
  f.ledge(l+.017,r-.023,floor+.735,floor+.801,-4.31,-2.167,wood);
}
function voussoirs(f,c){
  const r=.916;
  const p=(j,outer,d)=>f.at(c+(r+outer)*Math.cos(j*pi/32),spring+(.754+outer)*Math.sin(j*pi/32),d);
  // Deep soffit of the arch cut out of the principal wall. An inset
  // roundel over the door is separate from the heraldic stone outside.
  for(let i=0;i<32;i++){
    const a=p(i,0,0),b=p(i+1,0,0);
    quad(a,b,f.at(c+r*Math.cos((i+1)*pi/32),5.907),f.at(c+r*Math.cos(i*pi/32),5.907),old);
    quad(p(i,0,1.121),p(i,0,-.957),p(i+1,0,-.957),p(i+1,0,1.121),i%4?buff:cut);
    tri(p(i,0,-.941),f.at(c,spring,-.941),p(i+1,0,-.941),plaster);
    for(const k of [-.737,.062,1.061]) {
      const d=k>.5?1.261:k+.066;
      quad(p(i,.001,d),p(i,.139,d),p(i+1,.139,d),p(i+1,.001,d),k>0?sand:buff);
      rod(p(i,.039,d+.011),p(i+1,.039,d+.011),.023,buff,6);
      rod(p(i,.151,d+.012),p(i+1,.151,d+.012),.036,cut,7);
    }
    for(const branch of [1.112,1.208]){
      const a=p(i,.124,branch),b=p(i+1,.124,branch);
      quad(a,b,f.at(c+1.04*Math.cos((i+1)*pi/32),4.719,branch),f.at(c+1.04*Math.cos(i*pi/32),4.719,branch),cut);
    }
    if(i%2===0)rod(p(i,.061,1.265),p(i,.139,1.265),.003,shadow,5);
  }
  for(const s of sides){
    const u=c+s*.996;
    for(let j=0;j<6;j++){
      const b=floor+.383*j;
      block(f,u-.083,u+.081,b,b+.38,.672,cut,-1.079);
    }
    block(f,u-.17,u+.177,3.375,3.466,1.217,sand,-.94);
    block(f,u-.182,u+.184,3.459,3.54,1.25,buff,-.94);
    f.ledge(u-.108,u+.102,3.521,4.652,-.054,1.169,cut);
  }
  rod(f.at(c,3.821,-.953),f.at(c,3.821,-.897),.216,sand,23);
  rod(f.at(c,3.821,-.89),f.at(c,3.821,-.851),.174,pale,23);
}
function cartouche(f,c){
  const at=(u,z,d=0)=>f.at(c+u,z,1.539+d);
  // Raised shield, acanthus scrolls and palm under a rolled copper cap.
  const escutcheon=[[-.157,4.816],[-.17,4.702],[-.124,4.561],[0,4.473],[.124,4.561],[.17,4.702],[.157,4.816],[0,4.846]];
  for(let j=0;j<escutcheon.length;j++){
    const [u,z]=escutcheon[j],[a,b]=escutcheon[(j+1)%escutcheon.length];
    const p=at(u,z,.024),q=at(a,b,.024);
    tri(p,q,at(0,4.694,.093),aged);
    rod(p,q,.031,buff,7);
    quad(p,q,at(a,b,-.209),at(u,z,-.209),sand);
  }
  for(const s of sides){
    const curve=[[.013,4.432],[.172,4.503],[.24,4.632],[.233,4.752],[.159,4.819],[.086,4.797],[.092,4.749],[.121,4.76]];
    for(let j=1;j<curve.length;j++){
      const p=k=>at(s*curve[k][0],curve[k][1],.064-.011*k);
      rod(p(j-1),p(j),.036,cut,6,.031);
    }
    for(const [z,w,h,d] of [[4.474,.384,.206,-.023],[4.601,.47,.232,-.041],[4.718,.523,.203,-.079],[4.834,.363,.221,-.028],[4.924,.302,.318,-.107]]){
      const a=at(s*.074,z,-.086),b=at(s*w,z+h,d),m=at(s*w*.73,z+h*.454,.034);
      const l=at(s*w*.584,z+h*.778,-.044),r=at(s*w*.842,z+h*.381,-.067);
      for(const [u,t] of [[a,l],[l,b],[b,r],[r,a]])tri(u,t,m,s<0?leaf:cut);
      rod(a,m,.016,buff,6);rod(m,b,.014,sand,6,.007);
    }
    for(let i=0;i<7;i++){
      const p=t=>at(s*(.31*t+.036)*(.41+i*.1),4.858+t*(.487-i*.038),-.113+t*.037);
      rod(p(0),p(.6),.024,leaf,6);rod(p(.6),p(1),.022,buff,6,.006);
    }
  }
  for(const [a,b,d,w] of [[4.702,4.866,1.278,.031],[4.843,5.367,1.462,.027]])rod(f.at(c,a,d),f.at(c,b,d+.02),w,sand,7);
}
function cornice(f,c){
  for(const [z,h,d,m] of [[4.612,4.674,1.467,sand],[4.677,4.789,1.511,cut],[4.784,4.861,1.566,pale],[4.853,4.924,1.61,copper]]){
    for(const s of sides)f.ledge(c+(s>0?.662:-1.571),c+(s>0?1.571:-.662),z,h,-.017,d,m);
  }
  for(const s of sides)for(let i=0;i<6;i++){
    const x=c+s*(.696+i*.147);
    block(f,x-.047,x+.047,4.701,4.806,1.557,cut,1.427);
    block(f,x-.029,x+.029,4.72,4.779,1.572,buff,1.531);
  }
  const p=(j,r,d)=>f.at(c+r*Math.cos(j*pi/34),4.84+r*.798*Math.sin(j*pi/34),d);
  for(let i=0;i<34;i++){
    tri(p(i,.751,1.251),f.at(c,4.84,1.251),p(i+1,.751,1.251),sand);
    quad(p(i,.749,.012),p(i,.749,1.614),p(i+1,.749,1.614),p(i+1,.749,.012),copper);
    quad(p(i,.649,1.614),p(i,.649,1.164),p(i+1,.649,1.164),p(i+1,.649,1.614),buff);
    quad(p(i,.642,1.594),p(i,.753,1.594),p(i+1,.753,1.594),p(i+1,.642,1.594),cut);
    for(const r of [.645,.707,.752])rod(p(i,r,1.607),p(i+1,r,1.607),r>.75?.024:.015,r>.74?copper:buff,7);
    if(i%2===1)rod(p(i,.649,1.611),p(i,.735,1.611),.006,shadow,5);
  }
  f.ledge(c-.73,c+.73,4.627,4.84,.02,1.298,cut);
}
export function eastPortal(f){
  const c=f.width*.5;
  f.panel(0,c-.916,-.141,5.907,0,old);
  f.panel(c+.916,f.width,-.141,5.907,0,old);
  f.panel(c-.916,c+.916,-.141,floor,0,sand);
  const opening=[c-.852,c+.852,6.216,7.517,2,'upper',.571];
  cutWall(f,0,f.width,5.907,8.753,[opening],old);
  window84(f,opening);
  bond(f,.031,f.width-.029,5.684,5.884,.041);
  approach();leaves(f,c);voussoirs(f,c);
  for(const s of sides)column(f,c+s*1.126,1.229);
  cornice(f,c);cartouche(f,c);nameTablet(f,c);lampion(f,c);
}
