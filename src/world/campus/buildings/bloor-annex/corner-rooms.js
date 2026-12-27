// Sidelights open directly into the same shop as the front windows.
// Signs follow Bloor facing the store, so the south sidewalk reverses X.
import {B,v,quad,panel,rod,glazing,lead,ash,zinc,oak,cream,brass,tri} from '../bloor/detail.js';
import {mat,ink,white,lit} from './counter.js';
import {typeLine} from './shop-type.js';
import {pubBoard} from './coyote-pub.js';
import {pizzaOval} from './shop-signs.js';

// side, tenant, length, dado, transom, unequal panes, enamel, lettering
export const sevenCut=2.862;
const corners={
 334:[1,'7-ELEVEN',6.491,.375,3.018,[1,1,.865],0x373734],
 384:[-1,'BLANCO CANTINA',6.491,.78,2.83,[1,1,.59,1],0x4789a4],
 386:[1,'FRESH',6.491,.497,3.072,[1.22,1,.96,.96],0x222128],
 400:[1,'BRASSERIE COTE',6.491,.78,3.08,[1,.84,1,.84],0x115345],
 425:[1,'METRO',9.41,.34,3.39,[1,1,1,1,1,1],0xb09781],
 459:[-1,'SLEEP COUNTRY',6.491,.27,3.16,[1,1,1],0x334479],
 483:[-1,'FUTURE BISTRO',6.491,.64,3.29,[1.25,1,1],0x184065],
 500:[1,'VALUE BUDS',6.491,1.05,3.12,[1,1,1,1],0x282729],
 511:[-1,'CRAFTY COYOTE',6.491,.69,2.76,[1,1,.8,1,.8],0x292629],
 532:[-1,'CIBC',6.491,.42,2.85,[1,1,1,1],0x9c1426],
 558:[1,'PIZZA PIZZA',6.491,.68,2.83,[1,1,1,1,1,1],0xbd5d35],
 580:[-1,'VILLAGE MARKET',6.014,.37,2.97,[1,1,.68,1,1],0x365035]
};
export function openSide(p,side){
  const c=corners[p.no];
  if(!c||c[0]!==side||c[1]!==p.name)return false;
  if(c[2]!==p.deep)throw Error('Return depth mismatch '+p.name);
  return true;
}
function pizzaWrap(r){
  const orange=mat(0xe75a1e),creamOrange=mat(0xff7024,1.043),back=mat(0xbd5d35);
  B(-.264,-.262,2.83,r,.036,5.362,back);
  B(-.336,-.337,5.32,r,.058,5.375,ink);
  B(-.35,-.366,2.802,r,.07,2.87,lead);
  B(-.296,-.443,2.832,r-.18,-.213,3.793,orange);
  B(-.251,-.461,2.88,r-.232,-.43,3.741,creamOrange);
  pizzaOval(1.683,4.341,orange,.725);
  typeLine('967-1111',1.262,-.537,3.31,2.442,.542,lit,0,.082);
  typeLine('pizza pizza',4.562,-.539,3.308,3.021,.523,lit,0,.083,white,0,-.038);
  for(let j=0;j<5;j++){
    const x=j*r/5;
    B(x-.009,-.276,3.794,x+.009,-.245,5.33,mat(0x81362b));
  }
  const n=24,s=r/n;
  for(let j=0;j<n;j++)for(let k=0;k<2;k++){
    const x=(j+.5)*s,z=.306+.24*k;
    quad(v(x-s*.5,-.11,z),v(x,-.11,z-.12),v(x+s*.5,-.11,z),v(x,-.11,z+.12),orange);
  }
  B(.58,.153,1.144,r-.262,.602,1.203,oak);
  for(let j=0;j<5;j++){
    const x=1.265+1.064*j;
    rod(v(x,.792,.173),v(x,.792,.82),.047,zinc,8);
    rod(v(x,.792,.18),v(x,.792,.227),.211,lead,9,.177);
    rod(v(x,.792,.818),v(x,.792,.906),.208,orange,12);
    B(x-.192,.258,.485,x+.192,.327,.515,zinc);
  }
  for(const x of [1.574,2.584]){
    B(x-.367,.219,1.389,x+.367,.247,2.344,cream);
    B(x-.315,.211,2.145,x+.315,.225,2.299,orange);
    for(let i=0;i<12;i++){
      const point=j=>v(x+.254*Math.cos(Math.PI*j/6),.208,1.836+.254*Math.sin(Math.PI*j/6));
      tri(point(i),point(i+1),v(x,.208,1.836),i%3?brass:orange);
    }
    for(let i=0;i<2;i++)panel(x-.272,x+.263,.205,1.44+i*.064,1.467+i*.064,ink);
  }
}
export function cornerWall(d,no,turn,m){
  const c=corners[no];
  if(!c||turn!==c[0])return 0;
  const [,,width,s,h,bays,tone]=c;
  const frame=mat(tone),pizza=no===558,trim=pizza?ink:no===425?zinc:frame;
  const cut=no===334?sevenCut:0;
  const a=turn>0?cut:d-width,b=turn>0?width:d;
  B(a,-.047,.126,b,.191,s,pizza?white:no===400||no===511?trim:m);
  B(a,-.112,s-.055,b,.239,s+.014,lead);
  B(a,-.106,h,b,.193,3.847,frame);
  const step=(width-cut-.4)/bays.reduce((a,b)=>a+b);
  let x=a+.2;
  for(const [i,f]of bays.entries()){
    const t=x+step*f;
    panel(x,t,.084,s,h,glazing(-7));
    B(x-.036,-.024,s,x+.036,.14,h,trim);
    if(no===500)panel(x,t,.117,s,2.29,mat(0xaca599));
    if(!pizza&&no!==459)B(x,-.025,h-.432,t,.172,h-.381,trim);
    if(no===511){
      B(x+.028,.013,s+.104,t-.019,.074,s+.161,ink);
      if(i===3||i===4){
        const u=(x+t)*.5,stock=i===3?mat(0x322a26):white,print=i===3?white:ink;
        panel(u-.274,u+.274,.061,1.077,1.824,stock);
        typeLine(i===3?'BEER':'MENU',u,.05,1.723,.359,.078,print,0,.007);
        for(let j=0;j<9;j++)panel(u-.206,u+.187-(j%3)*.044,.049,1.142+j*.051,1.153+j*.051,print);
      }
    }
    if(no===483||no===400){
      const n=2;
      for(let k=1;k<n;k++)B(x+(t-x)*k/n-.019,.012,s,x+(t-x)*k/n+.019,.134,h,trim);
      B(x,.001,1.95,t,.152,1.991,trim);
      if(i%2)B(x+.047,.156,h-.359,t-.047,.201,h-.125,cream);
    }
    x=t;
  }
  for(const u of [a,b-.206])B(u,-.06,.145,u+.206,.243,h,trim);
  if(no===386){
    B(-.129,-.212,3.072,b,.147,3.818,ink);
    const seal=(i,r)=>v(.535+r*Math.cos(i*Math.PI/14),-.291,3.437+r*Math.sin(i*Math.PI/14));
    for(let i=0;i<28;i++)quad(seal(i,.301),seal(i+1,.301),seal(i+1,.275),seal(i,.275),white);
    typeLine('f',.527,-.313,3.456,.191,.457,white,4,.036,white,.21);
    typeLine('fresh',1.874,-.286,3.449,1.52,.406,white,4,.076);
    typeLine('kitchen + juice bar',4.571,-.266,3.398,3.186,.162,mat(0x62926e),1,.063);
    for(const x of [.916,2.579,4.063,5.519]){
      B(x-.672,-.045,.822,x+.672,.069,.873,ink);
      B(x-.689,-.042,2.322,x+.688,.076,2.377,ink);
      B(x-.029,-.037,2.37,x+.029,.086,3.066,ink);
    }
    B(.011,-.137,.226,.205,.081,3.124,ink);
  }
  if(pizza)pizzaWrap(b);
  if(no===334)for(const [k,t]of [0x087449,0xd84622,0xf8901c].entries())
    B(-.188,-.14,h+.114+k*.144,b,.028,h+.236+k*.144,mat(t));
  if(no===334)B(-.189,-.109,h,b,.062,3.794,white);
  if(no===511)pubBoard(a,b,h,3.864,true);
  if(no===400||no===384){
    const cloth=no===400?frame:cream;
    quad(v(a,-.743,h-.09),v(b,-.743,h-.09),v(b,-.118,h+.54),v(a,-.118,h+.54),cloth);
    B(a,-.766,h-.236,b,-.722,h-.079,cloth);
    for(const x of [a+.145,b-.144])rod(v(x,0,h-.37),v(x,-.722,h-.089),.026,ink,5);
  }
  if(no===532||no===425||no===580)
    typeLine(no===532?'CIBC':no===425?'metro':'Village Market',(a+b)/2,-.195,(3.83+h)/2,width*.49,(3.83-h)*.53,no===425?mat(0xbb1c25):lit,1,.074);
  return width;
}
