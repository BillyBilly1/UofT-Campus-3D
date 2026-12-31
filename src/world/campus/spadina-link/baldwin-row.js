import {freshMeat} from './baldwin-displays.js';
import {bag,lamps,scale} from './baldwin-stock.js';
import {blackbird} from './baldwin-bakery.js';
import {cheeseMagic,coalCurry,frutaLibre} from './baldwin-fronts.js';
// The City HCD record (vol. 2, pp. 43–44) shows the two openings at
// Blackbird and three separate bargeboards above 178/180/182. Businesses
// have changed since that survey. Ground trades are dated separately.
// Pitches and the back of the shops are interpretations of the orthophoto.
import {B,v,M,rod,quad,tri,pipe,under,side,paint,lit,wall,cream,iron,
  brass,lead,zinc,ash,limestone,shadow,satin,glass,maple,fir,tar,glow,ink,
  ellipse,ring,line,ledge,arc,shade,blade,streetShop,casing,panel,sash,
  gable,stack} from './market-joinery.js';
const ochre=new M(0xe4be43,.0215), wash=new M(0xe1dfcd,.0215),
      soot=new M(0x53504a,.0215), tile=new M(0xd2cbb1,.0216);
function twin(a,b,z,t,skin,form,trim,split=.5){
  const m=a+(b-a)*split;
  sash(a,m,z,t,skin,form,trim,limestone);
  sash(m,b,z,t,skin,form,trim,limestone);
}
function striped(l,r,y,z,d,fall,n){
  for(let j=0;j<n;j++){
    const a=l+j*(r-l)/n,b=l+(j+1)*(r-l)/n,c=j%2?paint.white:paint.red;
    const p=v(a,y-d,z-fall),q=v(b,y-d,z-fall);
    quad(v(a,y,z),p,q,v(b,y,z),c);
    quad(v(b,y,z-.015),v(b,y-d,z-fall-.015),v(a,y-d,z-fall-.015),v(a,y,z-.015),c);
    panel(a,b,y-d,z-fall-.19,z-fall,c);
    ellipse((a+b)/2,y-d-.002,z-fall-.181,b-a,.123,c,10);
  }
  for(let x=l+.06;x<r;x+=2.683)
    rod(v(x,y,z-fall-.338),v(x,y-d,z-fall-.023),.017,iron,5);
}
function bird(x,y,z,s){
  ellipse(x,y,z,.52*s,.276*s,cream);
  ellipse(x+.174*s,y,z+.124*s,.225*s,.21*s,cream);
  tri(v(x+.248*s,y,z+.143*s),v(x+.249*s,y,z+.083*s),v(x+.418*s,y,z+.124*s),cream);
  tri(v(x-.107*s,y,z+.054*s),v(x-.427*s,y,z+.104*s),v(x-.169*s,y,z-.084*s),cream);
  ellipse(x+.201*s,y-.005,z+.143*s,.039*s,.039*s,ink,8);
}
// One room per service counter. Keep the surveyed glass, sill and
// entrance. Only the display plinth, not its side wall, reaches 2.67 m.
// Back rooms and equipment positions are illustrative.
function shopRoom({l,r,a,b,d,no},t,z){
  const x=(a+b)/2,bakery=no==='172',whole=no==='176';
  const end=bakery?4.104:whole?4.431:3.872,m=bakery?wall.rust:tile;
  const left=l+.021,right=r-.028;
  panel(left,right,end,.143,t,m);
  side(left,.008,end,.143,t,limestone);
  side(right,.008,end,.143,t,limestone,true);
  under(left,right,.008,end,.143,bakery?fir:ash);
  under(left,right,.008,end,t,cream,true);
  for(const [p,q] of [[left,a],[b,right]]){
    B(p,.016,.141,q,2.67,z,whole?wash:limestone);
    const edge=p===b?p:q-.17;
    B(edge,.009,z,edge+.17,d+.059,t,whole?satin:cream);
    if(bakery)B(p,2.656,.147,q,2.817,t,wall.ox);
  }
  // The door sightline turns behind the existing counters. Preserve a
  // clear approach for the first 2.7 m and carry the lamps from the soffit.
  B(a+.077,d+.119,.142,b-.076,d+.756,.154,soot);
  const rear=end-.077;
  if(bakery){
    lamps([x-.452,x+.418],1.878,t,2.161,paint.ink);
    B(a-.391,3.098,.143,b+.068,3.792,1.024,cream);
    B(a-.412,3.06,1.023,b+.094,3.836,1.101,maple);
    for(let j=0;j<9;j++)B(a-.317+.22*j,3.085,.237,a-.291+.22*j,3.103,.945,limestone);
    scale(x-.416,3.469,1.101);
    for(const [dx,h] of [[.192,.312],[.541,.397],[.809,.22]])
      bag(x+dx,3.418,1.101,.23,h,wall.sand,paint.ink);
    for(const h of [1.766,2.271]){
      B(a-.104,rear-.202,h,b+.053,end,h+.048,cream);
      under(a+.167,b-.145,rear-.192,rear-.14,h-.005,lit.gold,true);
    }
    for(const [dx,h] of [[-.715,.221],[-.391,.295],[.301,.256],[.564,.31]])
      bag(x+dx,rear-.011,1.814,.236,h,wall.honey,paint.ink);
  }else if(whole){
    B(a+.115,rear-.095,.145,b-.149,end,2.416,satin);
    for(const p of [a+.158,x+.018]){
      B(p,rear-.133,.201,p+.713,rear-.064,2.358,lead);
      B(p+.065,rear-.155,1.174,p+.643,rear-.115,2.137,iron);
      B(p+.092,rear-.177,1.212,p+.614,rear-.15,2.108,paint.bottle);
      pipe(p+.64,rear-.213,.78,1.159,.019,iron,6);
      for(const h of [.811,1.131])B(p+.62,rear-.226,h,p+.66,rear-.122,h+.032,satin);
    }
    for(const u of [a+.229,b-.233])B(u-.057,.899,t-.062,u+.058,3.864,t,lit.white);
    B(a-.741,2.968,.147,a+.171,3.622,1.087,iron);
    B(a-.76,2.922,1.076,a+.213,3.663,1.139,cream);
    scale(a-.264,3.297,1.139);
  }else{
    // Two legs and a low brace at each end of the maple block.
    for(const u of [a-.37,b+.532]){
      for(const y of [2.945,3.554])B(u-.041,y,.14,u+.042,y+.086,1.011,satin);
      B(u-.032,2.95,.312,u+.036,3.594,.397,iron);
    }
    B(a-.449,2.881,.997,b+.621,3.686,1.099,maple);
    B(a+.059,3.062,1.098,x+.311,3.525,1.143,cream);
    for(const p of [b+.142,b+.296,b+.451]){
      pipe(p,3.23,1.098,1.509,.066,satin,8);
      pipe(p,3.23,1.507,1.518,.049,cream,8);
    }
    B(a-.143,rear-.098,1.828,b+.27,end,1.913,fir);
    for(const [offset,h] of [[-.401,.208],[-.175,.271],[.172,.317],[.425,.23]]){
      pipe(x+offset,rear-.023,1.913,1.913+h,.092,paint.bottle,8);
      pipe(x+offset,rear-.023,1.909+h,1.962+h,.061,satin,8);
    }
    lamps([x],2.117,t,2.097,paint.wine);
  }
}
function butcher(e,h){
  const {l,r,no}=e, whole=no==='176', m=(l+r)/2;
  streetShop(e,wash,iron,whole?freshMeat:'locker',2.837,.594,whole?4:3,shopRoom);
  panel(l,r,0,2.837,h,wash);
  for(let z=2.85;z<h;z+=.218)
    panel(l,r,-.004,z,z+.013,tile);
  for(let k=0;k<5;k++)B(l,-.141,3.512+k*.257,r,-.013,3.759+k*.257,k%2?fir:maple);
  for(const a of [l+.113,r-.116])for(const z of [3.632,4.647])ellipse(a,-.151,z,.044,.044,satin,7);
  line(whole?"SANAGAN'S":'MEAT LOCKER',m,-.166,4.134,r-l-.465,whole?.739:.538,cream,2,.028);
  striped(l+.052,r-.063,-.063,3.462,1.194,.397,whole?33:23);
  const count=whole?4:3;
  for(let j=0;j<count;j++){
    const x=l+(r-l)*(j+.5)/count;
    B(x-.449,-.067,5.322,x+.439,.026,5.964,zinc);
    for(let k=0;k<9;k++)panel(x-.384,x+.386,-.081,5.369+.063*k,5.395+.063*k,iron);
    rod(v(x,-.109,4.923),v(x,-.656,5.049),.021,iron,6);
    rod(v(x,-.661,4.87),v(x,-.661,5.044),.153,iron,9,.032);
    B(x-.083,-.711,4.844,x+.08,-.614,4.871,glow);
  }
  ledge(l,r,.183,h-.217,.234,iron);
}
export function baldwin(e,h){
  const {l,r,no,a,b}=e, m=(l+r)/2,w=r-l;
  switch(no){
    case '184':
      streetShop(e,wash,paint.bottle,'grocer',2.893,.394,3);
      panel(l,r,0,2.893,3.719,wash);
      shade(l+.096,r-.063,-.08,3.513,1.149,.551,paint.bottle,cream,.392);
      line('6X8 MARKET',m,-1.238,2.774,w-.972,.271,cream,1,.006);
      twin(l,r,3.719,h,wash,'t',paint.bottle,.57);
      ledge(l,r,.089,6.623,.226,wash);
      for(let x=l+.118;x<r-.104;x+=.292)B(x,-.132,6.678,x+.116,-.071,6.914,cream);
      ledge(l,r,.173,h-.074,.119,lead);
      break;
    case '182':return cheeseMagic(e,h);
    case '180':return coalCurry(e,h);
    case '178':return frutaLibre(e,h);
    case '176': case '174': return butcher(e,h);
    case '172':
      streetShop(e,soot,satin,blackbird,2.912,.266,1,shopRoom);
      panel(l,r,0,2.912,3.774,soot);
      B(l+.089,-.246,3.054,r-.104,.025,3.694,paint.charcoal);
      for(let x=l+.114;x<r-.133;x+=.111)B(x,-.274,3.06,x+.046,-.241,3.697,iron);
      B(l+.128,-.349,2.74,r-.146,-.164,3.084,paint.ink);
      bird(l+.536,-.358,2.875,.546);
      line('BLACKBIRD BAKING CO.',m+.193,-.369,2.917,w-1.376,.172,cream,1,.009);
      twin(l,r,3.774,h,soot,'a',iron,.498);
      ledge(l,r,.145,h-.186,.183,soot);
      break;
    case '170':
      streetShop(e,wall.ox,paint.black,'chef',2.841,.446,2);
      panel(l,r,0,2.841,3.746,wall.ox);
      B(l,-.18,2.88,r,.032,3.707,paint.red);
      ellipse(l+.577,-.205,3.269,.995,1.022,cream);
      ring(l+.577,-.213,3.269,.471,.477,paint.ink,.043,28);
      for(const k of [-.132,0,.132])ellipse(l+.577+k,-.219,3.436-Math.abs(k)*.518,.244,.211,paint.ink,12);
      line('HBC',l+.578,-.226,3.149,.613,.132,paint.red,2);
      line('THE HEARTBREAK CHEF',m+.476,-.217,3.297,w-1.566,.279,cream,2,.012);
      for(const [a,b] of [[0,.259],[.259,.684],[.684,1]])
        sash(l+w*a,l+w*b,3.746,h,wall.ox,'w',paint.ink,limestone);
      ledge(l,r,.213,h-.19,.226,iron);
  }
}
export function baldwinRoof(h){
  // Two long roofing bays separated by the stepped service court. The
  // seams end short of each party wall and the three gabled front rooms.
  for(const [a,b,y,t] of [[-32,-21.19,-703.68,-680.17],[-20.17,-11.54,-698.41,-694.68],[-10.54,2.68,-700.19,-679.84],[5,15.89,-704.78,-679.02]]){
    for(let k=a+.221;k<b;k+=1.136)B(k,y,h,k+.033,t,h+.034,tar);
    for(let k=y+2.11;k<t-2;k+=6.422){
      B(a+.593,k,h,a+1.387,k+.913,h+.198,lead);
      B(a+.552,k-.042,h+.187,a+1.421,k+.971,h+.278,zinc);
      for(let i=0;i<4;i++)B(a+.584,k+.22*i,h+.273,a+1.372,k+.142+.22*i,h+.309,iron);
    }
  }
  for(const [x,y,r] of [[-26.91,-695,.284],[-19.238,-699,.146],[-11.394,-695,.221],[.864,-692,.42],[9.115,-693,.324],[13.916,-699,.217]]){
    pipe(x,y,h,h+.651,r,zinc,12);
    pipe(x,y,h+.622,h+.757,r+.038,shadow,12);
    pipe(x,y,h+.753,h+.808,r+.091,lead,12);
  }
  stack(-29.378,-701,h,1.315);stack(-17.173,-701.63,h,1.48);stack(5.294,-688,h,1.107,soot);
}
