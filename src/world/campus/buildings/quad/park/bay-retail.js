// Bay & Wellesley. The southern terrace and the two northern street
// shops do not share a sill. The corner restaurant turns the glass
// around the southeast pier and looks down both stairs.
import { M,B,v,segment,rod,pole,letters,quad,emitter } from '../../park-east/common.js';
import { flightTop as terrace,lobbyPlane as front,shopPlane as east,courtEnd } from '../../../../../simulation/campus/quad-wellesley.js';
import { dark,precast,grain,aluminium,rubber,soffit } from './bay-office.js';
const clear=new M(0x9aa6a9,-6),darkGlass=new M(0x838884,-7),
  black=new M(0x1d2024,.32),gold=new M(0xe0b966,.54),leaf=new M(0x38783a,.0218),
  mint=new M(0x99b544,.35),oak=new M(0x986441,.0218),walnut=new M(0x693e29,.0218),
  chalk=new M(0xe1dfce,.34),wall=new M(0x625447,.37922),
  glow=new M(0xffd499,1.33),letter=new M(0xece7d8,1.14),
  mat=new M(0x504f51,.0218),roll=new M(0x56816d,.0218),
  ceiling=new M(0xb6ab9c,.0214),shade=new M(0x6f7875,.0218),
  coffee=new M(0x822631,.0218),tea=new M(0x335a52,.0218);
const west=.83,north=50.898,bay=27.887;
const street=(l,r)=>segment([r,front],[l,front]);
const side=(l,r,x=east)=>segment([x,r],[x,l]);
function glazing(f,ground,n,opening,upper=true){
  const w=f.width,t=ground+2.74,pitch=w/n;
  f.panel(0,w,ground+.03,t,-.081,clear);
  f.ledge(0,w,t-.031,t+.932,-.274,.039,dark);
  f.ledge(0,w,ground-.073,ground+.103,-.134,.09,aluminium);
  if(upper)f.panel(0,w,t+.924,soffit,-.078,darkGlass);
  else f.panel(0,w,t+.908,soffit,-.083,clear);
  f.ledge(0,w,soffit-.123,soffit+.01,-.267,.068,dark);
  for(let j=0;j<=n;j++){
    const x=j*pitch;
    f.ledge(x-.039,x+.039,ground,soffit,-.147,.058,dark);
    f.panel(x-.033,x+.033,ground+.119,soffit-.093,.062,aluminium);
    if(j===n)break;
    if(!opening.includes(j)){
      f.ledge(x+.029,x+pitch-.029,ground+.094,ground+.262,-.217,.006,dark);
      continue;
    }
    f.ledge(x+.032,x+pitch-.033,ground+2.206,ground+2.323,-.132,.087,dark);
    f.ledge(x+.031,x+pitch-.034,ground+.104,ground+.176,-.174,.06,aluminium);
    const a=x+(opening.includes(j-1)?.145:pitch-.145);
    rod(f.at(a,ground+.706,.126),f.at(a,ground+1.547,.126),.022,aluminium,8);
    for(const z of [.773,1.479])rod(f.at(a,ground+z,-.092),f.at(a,ground+z,.144),.021,aluminium,6);
    f.panel(x+.081,x+pitch-.089,ground+1.315,ground+1.339,-.063,shade);
  }
  return t;
}
function pendant(x,y,z){
  pole(x,y,z,6.391,.013,rubber,5);
  pole(x,y,z-.077,z+.053,.083,walnut,7,.053);
  pole(x,y,z-.226,z-.047,.143,gold,9,.08);
  pole(x,y,z-.259,z-.223,.111,glow,9);
}
function evviva(f){
  const w=f.width,k=w/8.901;
  const depth=.234;
  const p=(x,z,d=0)=>f.at(w-k*x,4.501+k*z,depth+d);
  f.ledge(.998*k,w-.997*k,4.502,4.501+1.074*k,-.068,.208,black);
  f.ledge(1.447*k,2.699*k,4.681,5.387,.206,.248,rubber);
  letters(f,'BREAKFAST',2.083*k,4.501+.619*k,1.071*k,.165*k,.261,gold);
  letters(f,'LUNCH',2.084*k,4.501+.327*k,.78*k,.171*k,.261,gold);
  for(let i=0;i<4;i++){
    const r=.143+.072*i;
    const at=j=>{
      const t=(j/22)*Math.PI*2-.445*i;
      const s=r*(1+.061*Math.sin(5*t+.69*i));
      return p(1.874+s*Math.cos(t),.55+s*Math.sin(t),.006*i);
    };
    for(let j=0;j<22;j++)rod(at(j),at(j+1),.014*k,gold,5);
  }
  const path=['2.92 .224 2.74 .224 2.74 .901 2.92 .901','2.74 .506 2.894 .506',
    '3.004 .914 3.256 .231 3.537 .916','3.546 .914 3.812 .228 4.093 .914','4.22 .922 4.22 .212',
    '4.338 .917 4.585 .219 4.872 .914','4.817 .215 5.089 .895 5.351 .213','4.925 .47 5.247 .47'];
  for(const s of path){
    const a=s.split(' ').map(Number);
    for(let i=2;i<a.length;i+=2)rod(p(a[i-2],a[i-1]),p(a[i],a[i+1]),.033*k,gold,6);
  }
  for(const side of [0,1]){
    const at=(x,y,z)=>p(side?8.901-x:x,side?1.072-y:y,z);
    for(let j=0;j<7;j++){
      const u=.021+j*.113,l=1.023-.102*j;
      const a=at(u,l,0),b=at(u+.079,l-.221,.013),c=at(u+.124,.274-.037*j,.016);
      const d=at(u+.045,l-.221,.029);
      quad(a,b,c,d,leaf);quad(d,c,b,a,leaf);
      rod(a,c,.012,mint,5);
    }
    rod(at(.024,1.023,.024),at(.923,.117,.024),.022,mint,6);
  }
}
function breakfast(){
  const f=street(west,9.913);
  glazing(f,terrace,6,[]);
  evviva(f);
  f.panel(f.width/2,f.width*5/6,2.596,4.516,-.317,shade);
  f.ledge(f.width/2,f.width*5/6,2.578,2.619,-.353,-.256,dark);
  B(.827,2.615,1.757,10.03,12.459,terrace+.012,mat);
  B(.842,12.375,1.796,10.083,12.496,7.5,wall);
  B(9.916,2.556,1.778,10.03,12.423,7.5,walnut);
  B(.826,2.572,6.379,10.04,12.407,6.486,ceiling);
  for(const x of [1.441,9.469])B(x,2.908,6.29,x+.058,11.756,6.377,glow);
  for(const y of [3.43,7.243,11.073])B(1.443,y,6.302,9.493,y+.061,6.389,glow);
  for(const x of [2.841,5.707,8.113]){
    for(const y of [4.135,6.391,9.397]){
      pendant(x,y,4.111+.177*(x-4));
      pole(x,y,1.79,2.543,.057,dark,6);
      pole(x,y,1.82,1.871,.238,aluminium,8);
      pole(x,y,2.521,2.609,.524,oak,12);
      for(const s of [-1,1]){
        const a=x+s*.673;
        B(a-.206,y-.244,2.215,a+.23,y+.247,2.312,roll);
        B(a+s*.166-.04,y-.248,2.26,a+s*.166+.042,y+.24,2.723,roll);
        for(const d of [-.177,.177])B(a-.172,y+d-.026,1.818,a+.173,y+d+.026,2.222,walnut);
      }
    }
  }
  emitter(v(7.693,4.173,4.056),4.39,11,0xffd68b);
}
function atrium(){
  const f=street(9.913,18.922);
  glazing(f,terrace,8,[3,4],false);
  const m=f.width*.5;
  letters(f,'56',m,4.771,1.068,.522,.104,letter);
  f.ledge(m-1.443,m+1.448,4.133,4.25,-2.372,.384,aluminium);
  for(const s of [-1,1]){
    const a=m+s*1.316;
    f.ledge(a-.048,a+.048,terrace,4.221,-2.321,-.139,dark);
    f.ledge(a-.018,a+.018,terrace,4.121,-2.479,-.153,clear);
  }
  f.panel(m-1.328,m+1.328,terrace,4.169,-2.368,clear);
  for(const x of [m,m+1.291,m-1.293])f.ledge(x-.04,x+.041,terrace,4.161,-2.44,-2.289,dark);
  B(9.91,2.615,1.689,18.922,16.513,1.815,mat);
  B(10.021,16.452,1.793,18.929,16.596,7.481,walnut);
  B(10.013,2.577,7.267,18.928,16.547,7.481,ceiling);
  for(let i=0;i<9;i++){
    const x=10.041+i*.986;
    B(x,16.395,1.817,x+.973,16.481,7.299,oak);
    B(x+.294,7.37,7.235,x+.482,7.426,7.297,glow);
  }
  for(let i=0;i<24;i++)B(17.311,5.303+i*.174,1.817,17.347,5.331+i*.174,5.477,chalk);
  B(15.518,6.32,1.811,16.908,8.431,2.673,walnut);
  B(15.322,6.186,1.943,16.916,6.434,2.841,chalk);
  B(15.32,6.308,2.613,15.534,8.478,2.841,chalk);
  B(18.708,2.597,1.812,18.93,16.523,7.463,oak);
  for(let j=0;j<6;j++){
    const x=17.322-(j%2)*.649,y=4.62+j*1.844;
    B(x,y,5.463,18.819,y+1.871,6.031,oak);
    pole(x+.349,y+.731,5.394,5.472,.121,glow,8);
  }
  const inner=segment([17.196,16.332],[13.367,16.332]);
  inner.ledge(0,inner.width,3.977,4.568,-.077,.076,coffee);
  letters(inner,'TIM HORTONS',1.909,4.122,2.902,.294,.085,chalk);
  inner.panel(0,inner.width,1.922,3.979,.017,darkGlass);
  emitter(v(15.274,7.534,5.087),5.314,15,0xffdaab);
}
function coffeeShop(){
  const a=street(18.922,east);
  glazing(a,terrace,5,[1,2]);
  const corner=side(front,8.281);
  glazing(corner,terrace,4,[]);
  B(18.887,2.556,1.751,east,8.354,1.821,mat);
  B(18.923,8.211,1.81,east,8.382,7.48,wall);
  B(19.116,5.1,1.826,20.017,7.956,2.775,oak);
  for(let i=0;i<3;i++){
    const x=21.237+i*1.147;
    B(x,6.826,1.817,x+.871,7.869,2.705,oak);
    B(x-.019,6.741,2.698,x+.886,7.903,2.794,aluminium);
    B(x,8.082,3.053,x+.968,8.209,3.688,chalk);
    B(x+.023,8.071,3.163,x+.941,8.101,3.616,coffee);
    pole(x+.399,6.323,4.087,7.497,.017,black,5);
    pole(x+.399,6.323,3.72,4.133,.235,coffee,8,.053);
  }
}
function bayCounters(){
  // The back half of each counter is estimated from the street. The
  // black sign and tea emblem share one doorway on the northern bay.
  const coffeeFront=side(8.281,courtEnd);
  glazing(coffeeFront,terrace,12,[2,3]);
  coffeeFront.ledge(.325,5.968,4.5,5.464,.012,.194,coffee);
  letters(coffeeFront,'TIM HORTONS',3.142,4.675,4.674,.522,.204,letter);
  B(18.837,8.34,1.758,east,courtEnd,1.86,mat);
  B(18.719,8.366,1.775,18.895,courtEnd,7.496,walnut);
  B(18.881,13.217,2.041,24.742,13.968,2.768,oak);
  B(18.821,13.178,2.756,24.698,13.981,2.834,chalk);
  for(const x of [21.55,22.724,23.878]){
    B(x,13.414,2.83,x+.539,13.671,3.185,rubber);
    B(x-.044,13.469,3.142,x+.556,13.602,3.281,black);
  }
  const stops=[courtEnd,32.827,41.748,north];
  B(east-.12,courtEnd-.079,.109,bay,courtEnd+.103,soffit,precast);
  B(21.337,courtEnd,.036,bay,north,.185,mat);
  B(21.301,courtEnd,.168,21.393,north,7.464,wall);
  for(let k=0;k<3;k++){
    const f=side(stops[k],stops[k+1],bay);
    glazing(f,.182,8,k===2?[1]:k===1?[3,4]:[]);
    f.ledge(.011,f.width-.013,4.264,4.742,-6.539,-.117,ceiling);
    f.ledge(.191,f.width-.211,6.923,7.124,-6.528,-.097,dark);
    for(let j=0;j<5;j++){
      const u=.677+j*1.581;
      f.ledge(u,u+.086,6.839,6.942,-3.913,-.481,letter);
      f.ledge(u,u+.092,4.213,4.285,-5.723,-1.617,glow);
      f.ledge(u,u+1.394,.193,.985,-4.884,-4.114,k===2?oak:aluminium);
      f.ledge(u-.026,u+1.431,.962,1.052,-4.988,-4.043,chalk);
    }
    if(k===2){
      const m=f.width*.5;
      f.ledge(.393,f.width-.411,2.867,3.798,-.102,.216,black);
      letters(f,'ROLLTATION',m,3.223,3.733,.457,.231,letter);
      letters(f,'ASIAN INSPIRED KITCHEN',m,2.984,3.621,.109,.231,gold);
      f.ledge(.541,1.075,1.622,2.21,-.068,.015,tea);
      letters(f,'CHA',.811,1.984,.425,.121,.029,chalk);
      letters(f,'CHENG',.811,1.741,.452,.108,.029,chalk);
      for(const x of [2.999,5.269,6.421]){
        f.panel(x-.441,x+.439,.606,1.282,-.053,chalk);
        for(let j=0;j<5;j++)f.panel(x-.316,x+.201,.687+j*.075,.709+j*.075,-.046,oak);
        f.panel(x-.371,x+.333,1.041,1.198,-.045,roll);
      }
      for(const y of [44.277,46.637,48.543])pendant(25.61,y,3.659);
    }
    for(const d of [0,f.width])f.ledge(d-.056,d+.056,.183,6.961,-6.598,-.116,walnut);
  }
}
function back(){
  const p=segment([west,north],[bay,north]);
  const f=segment([west,front],[west,north]);
  for(const [line,n] of [[p,3],[f,6]]){
    for(let j=0;j<n;j++){
      const a=j*line.width/n,b=(j+1)*line.width/n;
      line.ledge(a,b,-.082,soffit,-.782,.012,grain);
      for(let i=0;i<5;i++){
        const x=a+(b-a)*i/5;
        line.ledge(x+.013,x+(b-a)/5-.013,.228,soffit-.07,-.02,.063,precast);
      }
      if(line===f&&j<3){
        // Follow the break between the raised dining room and the
        // ground-level service court. This lane side is an estimate.
        line.ledge(a+.024,b-.029,.063,terrace+.248,-.092,.153,grain);
        line.ledge(a+.023,b-.03,terrace+.226,terrace+.312,.016,.21,precast);
        for(let i=0;i<4;i++){
          const x=a+.327+i*1.903;
          line.ledge(x,x+1.679,terrace+.457,3.697,.036,.203,dark);
          for(let k=0;k<7;k++){
            const t=terrace+.582+k*.174;
            line.ledge(x+.044,x+1.635,t,t+.061,.199,.244,aluminium);
          }
        }
      }
      if(line===f&&(j===3||j===5)){
        const c=a+2.951;
        line.ledge(c-1.317,c+1.317,.134,3.048,-.049,.137,dark);
        line.ledge(c-1.561,c+1.563,3.024,3.204,.042,.806,aluminium);
        for(const side of [-1,1]){
          const u=c+side*.614,p=c+side*.123;
          line.ledge(u-.603,u+.603,.208,2.891,.119,.159,shade);
          line.ledge(u-.568,u+.567,.195,.397,.159,.174,aluminium);
          line.ledge(u-.231,u+.236,1.462,2.622,.146,.19,black);
          for(let n=0;n<6;n++)line.ledge(u-.18,u+.18,1.539+n*.168,1.573+n*.168,.181,.219,aluminium);
          rod(line.at(p,1.037,.271),line.at(p,1.596,.271),.026,aluminium,6);
          for(const z of [1.086,1.528])rod(line.at(p,z,.119),line.at(p,z,.29),.024,aluminium,6);
        }
        line.ledge(c-.399,c+.389,2.936,3.072,.426,.652,glow);
      }
      if(line===f&&j===0)continue;
      if(line===p&&j===1){
        line.ledge(a+.928,b-.934,.113,3.879,.007,.161,dark);
        for(let i=0;i<34;i++)line.ledge(a+1.01,b-1.016,.197+i*.102,.259+i*.102,.13,.194,aluminium);
        line.ledge(a+.727,b-.731,3.863,4.062,.015,.849,aluminium);
      }else{
        line.ledge(a+.958,b-.952,4.142,6.697,-.017,.135,dark);
        for(let i=0;i<12;i++)line.ledge(a+1.04,b-1.043,4.221+i*.194,4.301+i*.194,.126,.223,grain);
      }
    }
  }
}
export function shopfronts(){
  breakfast();atrium();coffeeShop();bayCounters();back();
}
