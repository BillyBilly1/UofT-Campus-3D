// North side of Bloor. Sources and observation dates in docs/bloor-last-evidence.md.
import {B,v,rod,panel,zinc,tri,brass,cream} from '../bloor/detail.js';
import {millwork,colour,metal,ebony,bone,walnut,maple,wine,luminous,glass,leaf,olive,cool,bar,disc,globe,frame} from './shop-millwork.js';
import {typeLine as type} from './shop-type.js';
import {shell,counter,register,bottle} from './shop-room.js';
import {retail} from './shop-displays.js';

const enamel=colour(0x1f5956,.0218),deep=colour(0x133f3f,.0218),edge=colour(0x38706c,.0218);
const steel=colour(0xb0a99c,.395),pewter=colour(0x635f57,.415);
function signLight(x,y,z,m){
  const nose=v(x,y-.39,z+.054),end=v(x,y-.344,z-.066);
  B(x-.066,y-.033,z-.066,x+.066,y+.023,z+.078,m);
  rod(v(x,y,z),nose,.017,m,6);
  rod(nose,end,.044,m,9,.088);
  rod(end,end.add(v(0,.006,-.009)),.077,luminous,9);
}
// Suspended folded-paper roses and a navy one-piece hung on a wire hanger.
// No mannequin or figure geometry.
const rose=colour(0xd58c88),butter=colour(0xf4d881),silk=colour(0x1a2c47,.29);
function rosette(x,z,r,face){
  rod(v(x,.346,z),v(x,.346,3.066),.003,pewter,4);
  const at=(a,d,y)=>v(x+d*Math.cos(a)*r,.323+y*r,z+d*Math.sin(a)*r);
  for(let ring=0;ring<3;ring++){
    const n=ring===0?8:ring===1?6:4;
    for(let j=0;j<n;j++){
      const a=j*2*Math.PI/n+ring*.37,d=1-ring*.289;
      const centre=at(a,.05,.021),mid=at(a,d,-.114-ring*.118),ridge=at(a,.74*d,-.218-ring*.111);
      const l=at(a-2.88/n,d*.8,-.066-ring*.11),t=at(a+2.88/n,d*.81,-.066-ring*.11);
      tri(centre,l,ridge,face);tri(l,mid,ridge,face);
      tri(centre,ridge,t,face);tri(ridge,mid,t,face);
    }
  }
  globe(x,.216,z,r*.117,butter,7);
}
function swimmingSuit(x,z,m){
  bar(x,.652,.219,z-.211,.016,brass);
  rod(v(x,.652,z),v(x,.405,z),.014,brass,6);
  for(const t of [-1,1]){
    const u=x+t*.191;
    rod(v(x,.435,z),v(u,.437,z-.096),.007,steel,5);
    rod(v(u,.437,z-.096),v(u,.423,z-.239),.013,m,5);
    const shape=[[0,.316],[.192,.208],[.247,.308],[.183,.509],[.226,.697],[.065,.848],[0,.843]];
    const at=i=>v(x+t*shape[i][0],.421,z-shape[i][1]);
    for(let i=0;i<6;i++){
      const c=v(x+t*.024,.368,z-.562);
      if(t>0)tri(c,at(i+1),at(i),m);
      else tri(c,at(i),at(i+1),m);
    }
    rod(v(x,.369,z-.548),v(x+t*.177,.414,z-.513),.007,brass,5);
  }
}
function sisters(p){
  const {a,b,w,h,head,mid,trim,l,r,d}=p;
  // The small shadow box is below a taller, blank painted band.
  B(a,-.117,head,b,.303,h+.037,deep);
  B(a+.017,-.173,head+.613,b-.017,.031,4.676,enamel);
  for(const z of [4.611,3.719,3.641,head+.041])B(a,-.257,z,b,-.099,z+.041,edge);
  B(a+.025,-.208,head+.083,b-.025,-.102,3.633,enamel);
  frame(a+.018,b-.018,-.249,head+.047,3.688,.032,deep);
  type('secrets from your sister',mid,-.323,3.405,w*.808,.239,steel,3,.118,pewter,0,.071);
  for(const t of [.18,.505,.814])signLight(a+w*t,-.214,3.885,steel);
  for(const x of [a+.093,l-.031,r+.031,b-.093]){
    B(x-.069,-.149,.186,x+.069,.104,head,enamel);
    for(const z of [.238,.519,head-.162,head-.093])B(x-.089,-.18,z,x+.089,.106,z+.058,edge);
    for(const offset of [-.052,.041])B(x+offset,-.163,.575,x+offset+.012,-.116,head-.163,edge);
    frame(x-.048,x+.048,-.153,.692,head-.269,.013,deep);
  }
  for(const [u,t] of [[a+trim,l-.094],[r+.094,b-trim]]){
    B(u,-.139,.169,t,.147,.532,enamel);
    frame(u+.03,t-.03,-.162,.217,.484,.023,edge);
    B(u,-.172,.507,t,.129,.553,edge);
  }
  B(l,d-.117,2.376,r,d+.055,2.473,deep);
  B(mid-.19,d-.121,2.38,mid+.19,d-.119,2.458,steel);
  disc(mid,d-.128,2.422,.019,ebony,9);
  for(const x of [l+.309,r-.307])B(x-.099,d-.075,1.233,x+.099,d-.062,1.536,bone);
  retail({...p,windows:[]});
  swimmingSuit(l-.439,2.54,silk);
  rosette(a+.647,2.082,.252,rose);
  rosette(a+.652,1.066,.219,butter);
  rosette(b-.557,1.933,.223,butter);
  rosette(b-.734,1.464,.129,rose);
  swimmingSuit(r+.389,2.277,deep);
  for(const [x,c] of [[a+.386,deep],[b-.614,rose]]){
    B(x,.384,.492,x+.388,.809,.848,walnut);
    for(let i=0;i<4;i++)B(x+.027,.405,.848+i*.061,x+.357,.783,.904+i*.061,i%2?bone:c);
  }
}
const crust=colour(0xcf833c),mozzarella=colour(0xf6cf81),baked=colour(0xe8a051),tomato=colour(0xbb4025),pepper=colour(0x922b21);
function slices(){
  // Rectangular Roman pizza. A slightly raked counter makes the cut surfaces visible.
  for(let row=0;row<2;row++){
    const y=.265+row*.318,z=1.099+.093*row;
    B(.181,y-.016,z-.031,2.442,y+.305,z,metal);
    for(let i=0;i<7;i++){
      if(row&&i===3)continue;
      const x=.214+.316*i,style=i<2?0:i<4?1:i===4?2:3;
      B(x,y,z,x+.298,y+.282,z+.048,crust);
      B(x+.006,y+.008,z+.047,x+.291,y+.269,z+.059,style===1?tomato:baked);
      B(x+.011,y+.014,z+.058,x+.285,y+.253,z+.066,style===1?baked:mozzarella);
      rod(v(x,y+.255,z+.057),v(x+.295,y+.255,z+.057),.025,baked,6);
      for(let j=0;j<5;j++){
        const u=x+.059+.089*(j%3),s=y+.063+(j>2?.111:.007)+.012*((i+j)%3);
        if(style===2)B(u-.026,s-.022,z+.066,u+.033,s+.019,z+.082,walnut);
        else bar(u,s,z+.066,.009,style===3?.028:.041,[pepper,mozzarella,walnut,olive][style],7);
        if(style===1||style===3)B(u-.043,s+.017,z+.072,u-.006,s+.043,z+.08,leaf);
      }
      for(let k=0;k<3;k++)disc(x+.047+.084*k,y-.002,z+.024,.009,walnut,6,.61);
    }
  }
}
function fornace(p){
  const {a,b,w,mid,head,l,r,d,trim,deep:depth}=p;
  B(a,-.135,head,b,.386,3.942,steel);
  B(a+.018,-.162,head+.041,b-.018,-.098,3.919,bone);
  frame(a+.016,b-.016,-.185,head+.018,3.934,.023,pewter);
  type('PIZZERIA FORNACE',mid,-.218,3.318,w*.914,.356,colour(0xb44931),3,.059,colour(0x86331c),.169,-.021);
  type('ITALIAN PIZZA',b-.519,-.195,3.617,.843,.105,metal,1,.038);
  for(const t of [.19,.5,.801])signLight(a+w*t,-.117,3.983,ebony);
  B(a,-.109,.176,a+trim,.393,head,cream);
  B(r,-.107,.176,b,d+.082,head,cream);
  B(l,.157,head-.12,r,d+.099,head,metal);
  const u=(a+trim+l)/2;
  // The left window has a horizontal sliding sash, unlike the fixed display at right.
  for(const x of [a+trim,u,l])B(x-.029,-.036,.172,x+.029,.134,head,ebony);
  B(a+trim,-.042,.17,l,.122,.649,ebony);
  for(const x of [a+trim,u])frame(x+.035,x+u-a-trim-.036,-.068,.202,.613,.017,metal);
  B(a+trim,-.083,1.136,u,.209,1.172,steel);
  B(a+trim,-.061,2.103,u,.154,2.181,ebony);
  frame(a+trim+.062,u-.061,-.022,1.172,2.114,.044,ebony);
  for(const x of [a+trim+.102,u-.105])B(x-.014,-.049,1.194,x+.014,-.022,2.091,pewter);
  B(.621,-.082,1.198,.961,-.031,1.228,metal);
  // White front of the slice case, glass shield, and a wood point of sale behind.
  B(.111,.184,.184,l-.031,.941,1.035,steel);
  B(.164,.163,.668,l-.063,.185,.995,bone);
  B(.123,.144,1.012,l-.031,.958,1.067,ebony);
  B(.143,.188,1.067,2.46,.931,1.084,zinc);
  panel(.171,2.46,.213,1.082,1.429,glass);
  for(const x of [.181,1.33,2.451])B(x-.011,.19,1.036,x+.011,.219,1.457,steel);
  B(.153,.184,1.43,2.47,.237,1.451,steel);
  slices();
  counter(.328,2.452,3.367,1.095,maple,steel);
  register(2.043,3.51,1.095);
  for(const x of [1.961,2.211]){
    panel(x,x+.18,.081,1.317,1.717,bone);
    for(let j=0;j<6;j++)panel(x+.017,x+(j%3===1?.117:.162),.074,1.338+j*.054,1.346+j*.054,pewter);
  }
  type('open',l-.318,.036,1.419,.437,.161,luminous,0,.016,luminous,.133);
  // Maple leaf in the display, reconstructed from its silhouette.
  const fx=l-.799;
  panel(fx-.386,fx+.386,.072,.7,1.051,bone);
  for(const x of [fx-.386,fx+.213])panel(x,x+.173,.062,.7,1.051,wine);
  for(const s of [-1,1])for(const [x,z,t,h] of [[.043,.896,.034,.087],[.098,.86,.036,.054],[0,.911,.028,.103],[0,.814,.008,.093]]){
    rod(v(fx,.051,.826),v(fx+x*s,.051,z+h),t,wine,5,.002);
  }
  panel(fx-.386,fx+.386,.066,1.053,1.15,bone);
  type('PROUDLY CANADIAN',fx,.049,1.104,.728,.068,wine,1,.016);
  disc(l-.118,.031,1.192,.079,leaf,14);
  for(const s of [1.178,1.209])panel(l-.159,l-.08,.027,s,s+.008,bone);
  // Brown wainscot down the east wall. Light strips follow the suspended grid.
  B(b-.139,d,.18,b-.088,depth,1.132,walnut);
  for(let y=d+.062;y<depth;y+=.132)B(b-.164,y,.192,b-.116,y+.029,1.13,maple);
  for(let y=d+.233;y<depth;y+=.711)B(a+.098,y,head-.006,b-.114,y+.019,head+.027,steel);
  for(let x=a+.263;x<b-.123;x+=.71)B(x,.179,head-.009,x+.011,depth,head+.022,steel);
  for(const x of [1.627,3.883])for(const y of [2.371,4.51])B(x-.236,y-.221,head-.017,x+.237,y+.21,head+.021,luminous);
  B(2.632,depth-.913,.174,4.317,depth-.023,1.894,steel);
  for(const z of [.93,1.405]){
    B(2.713,depth-.924,z,4.239,depth-.91,z+.401,metal);
    panel(2.773,3.99,depth-.931,z+.062,z+.297,ebony);
    B(2.869,depth-1.014,z+.324,3.91,depth-.923,z+.366,pewter);
    for(const u of [.079,.191,.295])disc(4.127,depth-.94,z+u,.032,steel,8);
  }
  // Three-door cooler against the back wall.
  B(.101,depth-.562,.185,2.247,depth-.048,2.447,metal);
  B(.133,depth-.735,2.106,2.197,depth-.696,2.362,cool);
  for(let i=0;i<3;i++){
    const x=.158+i*.68;
    frame(x,x+.673,depth-.781,.316,2.098,.036,ebony);
    panel(x+.03,x+.641,depth-.753,.364,2.06,glass);
    for(let j=0;j<4;j++){
      const z=.411+j*.391;
      B(x+.036,depth-.721,z,x+.641,depth-.642,z+.021,steel);
      for(let k=0;k<4;k++)bottle(x+.109+k*.143,depth-.631,z+.023,.29,[wine,olive,walnut][i]);
    }
  }
  for(const x of [1.13,2.615]){
    bar(x,1.012,2.316,.547,.009,metal);
    globe(x,1.012,2.279,.127,luminous,9);
  }
}
export function bathurstPair(p){
  millwork(p);
  shell(p);
  if(p.no===560)sisters(p);
  else fornace(p);
}
