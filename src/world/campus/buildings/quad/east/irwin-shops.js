// T137719, a five-house row with a paired opening at either end. The
// basement hair and pet services have their own ground-level entrances.
import { B,M,v,rod,span,plate,panel,tri,quad,group,oak,zinc,brass } from '../../axis-north/fabric.js';
import { label } from '../../yonge-mid/finishes.js';
import { arch,upperBay,palette,rose,clay,brown,milk,soot,coal,pale,granite,lime,navy,seal,street,glass,warm } from './irwin-arch.js';
import { irwinShops,irwinShopFront,irwinShopYard,shopSteps,shopPlanters } from './irwin-shops-site.js';
import { steelDoor,rainPipe } from './st-luke-craft.js';
import { cooler,exhaust } from './assembly.js';
const steel=new M(0x595e61,.449),shade=new M(0x726657,.37939);
const mirror=new M(0xbfc3bd,-7),leaf=new M(0x4c6439,.442),rosewood=new M(0x744c39,.0218),salon=new M(0xa26d69,.0216);
const grass=new M(0x60773e,.421);
const paint=new M(0x56777a,.47),felt=new M(0x484644,.19),marble=new M(0xd9d6ce,.0214);
const glassHeight=3.098,head=4.398,top=1.471;
function walk(steps,i){
  const {x,radius:r,base,count,rise,toe,going}=steps;
  const t=base+rise*count,edge=toe+count*going;
  const {left:a,right:b}=steps;
  for(let j=0;j<count;j++){
    const z=base+(j+1)*rise,d=toe+j*going;
    B(x-r,d,z-.071,x+r,j===count-1?edge:d+going+.011,z,i<2?steel:rosewood);
    if(i===1||i===3)B(x-r,d+.041,.123,x+r,d+going+.017,z-.054,granite);
    B(x-r,d-.024,z-.035,x+r,d+.029,z+.011,granite);
  }
  B(a,edge,t-.154,b,1.232,t,granite);
  for(const s of [-1,1]){
    const u=x+s*r,w=s<0?a:b;
    const line=[v(u,toe,base+.987),v(u,edge,t+.987),v(w,edge,t+.987),v(w,-.064,t+.987)];
    for(let j=1;j<line.length;j++)if(line[j].sub(line[j-1]).len()>.034)rod(line[j-1],line[j],.033,coal,8);
    for(let j=0;j<5;j++){
      const h=base+rise*count*j/4,d=toe+going*count*j/4;
      rod(v(u,d,h+.013),v(u,d,h+.991),.021,coal,6);
      rod(v(w,edge+(0-edge)*j/4,t),v(w,edge+(0-edge)*j/4,t+.997),.018,coal,6);
    }
    rod(v(u,toe+.041,base),v(u,edge+.063,t-.086),.067,seal,6);
    B(w-.053,edge-.061,.219,w+.054,edge+.068,t+.983,steel);
    if(i===0){
      rod(v(u,toe,base),v(u,toe,base+1.489),.051,coal,8);
      rod(v(u,toe,base+1.421),v(u,toe,base+1.602),.116,pale,11,.168);
      rod(v(u,toe,base+1.602),v(u,toe,base+1.746),.168,warm,11,.07);
    }
  }
}
function recess(x,r,t,g,m){
  B(x-r,.013,t-.084,x+r,3.683,t,granite);
  B(x-r,.534,g,x+r,3.641,g+.14,m);
  for(const s of [-1,1])B(x+s*r-.031,.503,t,x+s*r+.034,3.63,g,m);
  panel(x-r,x+r,3.604,t,g,shade);
  for(const s of [-1,1])B(x+s*.501-.037,.891,t,x+s*.501+.047,1.068,t+2.11,soot);
  B(x-.537,.907,t,x+.541,1.067,t+.727,m);
  panel(x-.483,x+.481,.973,t+.731,t+2.051,street);
  B(x-.549,.897,t+2.051,x+.544,1.072,t+2.166,m);
  B(x-r,.934,t+2.169,x+r,1.117,g,m);
  B(x-r,.914,t,x-.528,1.087,g,m);
  B(x+.532,.914,t,x+r,1.087,g,m);
  for(const h of [t+.846,t+1.012])rod(v(x+.382,.901,h),v(x+.38,.838,h),.019,brass,6);
  rod(v(x+.38,.839,t+.823),v(x+.38,.838,t+1.029),.023,brass,6);
  B(x-.281,1.611,g-.066,x+.274,1.848,g+.039,warm);
}
function salonBay(e){
  const {p:x,no}=e,[brick,trim]=palette(no),r=.947,z=1.991;
  B(x-r,.012,1.339,x+r,.366,z,brick);
  roomBack(x,r,z,4.061,no,shade);
  B(x-r-.118,-.125,z-.131,x+r+.113,.226,z+.013,granite);
  panel(x-r,x+r,.167,z,glassHeight,glass);
  for(const u of [x-r,x+r])B(u-.027,.116,z,u+.032,.208,glassHeight+.022,trim);
  if(no===10)B(x-r,.088,glassHeight-.039,x+r,.221,glassHeight+.043,trim);
  arch(x,r,glassHeight,.973,head,brick,brick,.167,no);
  if(no===8)for(let i=0;i<5;i++){
    const u=x-.749+i*.373;
    rod(v(u,.087,z+.028),v(u,.087,glassHeight),.012,soot,5);
  }
  if(no===12){
    // White vinyl on the real arched glass, without a projecting sign.
    label('COATE',x,.091,2.711,1.276,.177,lime);
    rod(v(x+.377,.067,2.914),v(x+.441,.067,2.988),.012,lime,7);
    label('MANICURE PEDICURE',x,.081,2.349,1.125,.071,lime);
    for(let j=0;j<18;j++){
      const p=i=>v(x-.413*Math.cos(i*Math.PI/18),.085,2.983+.263*Math.sin(i*Math.PI/18));
      tri(v(x,.085,2.982),p(j),p(j+1),lime);
    }
    for(let i=0;i<7;i++){
      const a=(i-3)*.243;
      label('NAILBAR'[i],x+.557*Math.sin(a),.083,2.999+.358*Math.cos(a),.089,.083,lime);
    }
    rod(v(x,1.058,3.826),v(x,1.058,3.592),.014,brass,7);
    rod(v(x,1.058,3.591),v(x,1.058,3.396),.098,brass,13,.219);
    rod(v(x,1.058,3.399),v(x,1.058,3.372),.217,warm,13);
  }else if(no===14){
    label('RAPUNZEL',x,.061,2.572,1.339,.143,lime);
    label('HAIR',x,.059,2.412,.378,.078,lime);
  }
}
function roomBack(x,r,z,h,n,finish){
  panel(x-r,x+r,2.721,z,h,finish);
  for(const u of [x-r,x+r])B(u-.053,.236,z,u+.047,2.789,h,granite);
  B(x-r,.182,h-.049,x+r,2.781,h+.119,pale);
  B(x-r,.177,z-.151,x+r,2.771,z+.025,oak);
  if(n!==12)B(x-.529,1.531,h-.077,x+.523,1.738,h-.009,warm);
  if(n===14){
    B(x-.599,2.513,z+.381,x+.604,2.706,h-.14,brass);
    B(x-.555,2.486,z+.422,x+.566,2.561,h-.189,mirror);
    B(x-.719,1.863,z+.441,x+.713,2.631,z+.588,oak);
    rod(v(x,1.189,z+.054),v(x,1.189,z+.27),.137,zinc,9);
    B(x-.289,.976,z+.212,x+.306,1.542,z+.372,coal);
    B(x-.272,.849,z+.272,x+.296,1.091,z+.742,soot);
  }else if(n===12){
    B(x-.652,1.531,z+.052,x+.641,2.226,z+.625,marble);
    B(x-.719,1.466,z+.612,x+.699,2.347,z+.692,salon);
    for(let j=0;j<6;j++){
      const u=x-.439+j*.183;
      rod(v(u,1.78,z+.704),v(u,1.78,z+.825),.048,[milk,navy,salon][j%3],6);
      rod(v(u,1.78,z+.812),v(u,1.78,z+.89),.027,coal,6);
    }
  }else{
    for(let j=0;j<8;j++){
      const u=x-.804+j*.199;
      B(u,.731,z+.046,u+.093,.843,h-.118,n===10?lime:pale);
    }
  }
}
function ground(e){
  const {l,r,no,p,x}=e,[brick]=palette(no),east=no===6||no===12;
  const a=east?l:p+.947,b=east?p-.947:r;
  if(east)B(p+.947,.014,.115,r,.391,head,brick);
  else B(l,.013,.115,p-.947,.391,head,brick);
  const left=east?l+.276:b-2.317,right=east?l+2.368:b-.256;
  B(a,.014,.121,left,.363,head,brick);
  B(right,.014,.121,b,.389,head,brick);
  if(no===10){
    arch((left+right)*.5,(right-left)*.5,glassHeight+.017,1.014,head,brick,brick,.464);
    recess((left+right)*.5,(right-left)*.5,top,4.112,paint);
  }else{
    const centre=no>=12?5.759:22.391;
    const spanL=no>=12?3.442:20.074,spanR=no>=12?8.127:24.759;
    if(!east){
      const mate=palette(no-2)[0];
      arch((spanL+spanR)*.5,(spanR-spanL)*.5,glassHeight+.022,.921,head,brick,brick,.479,false,mate);
      B(spanL,.492,3.972,spanR,1.015,head,brick);
    }
    recess(x,.994,top,4.156,no===12?navy:no===6?pale:soot);
    if(!east)B(centre-.137,.096,top,centre+.152,1.012,3.976,brick);
    for(const u of [left,right]){
      B(u-.044,.036,top,u+.044,.844,3.148,brick);
      B(u-.095,-.102,3.005,u+.091,.428,3.131,brick);
      B(u-.123,-.124,3.085,u+.132,.445,3.147,brick);
    }
  }
  // The granite threshold in the actual arched recess owns the top
  // 84 mm. Keep full-height stone wherever it projects past that opening.
  const lo=no===10?left:x-.994,hi=no===10?right:x+.994;
  const base=(l,y,z,r,d,m)=>{
    const a=Math.max(l,lo),b=Math.min(r,hi);
    if(a>=b){B(l,y,z,r,d,top,m);return;}
    if(l<a)B(l,y,z,a,d,top,m);
    B(a,y,z,b,d,top-.084,m);
    if(b<r)B(b,y,z,r,d,top,m);
  };
  if(no===14||no===12){
    const c=no===14?4.175:7.643;
    const a=c-.482,b=c+.481;
    base(left,.015,.064,a,.342,stone);
    if(right-b>.005)base(b,.015,.064,right,.342,stone);
    base(a,.026,1.279,b,.491,steel);
    B(a,.031,.037,b,.51,.369,navy);
    B(a,.389,-.182,b,2.41,.187,granite);
    panel(a,b,.308,.241,1.312,glass);
    panel(a,b,2.137,.225,1.346,shade);
    B(a,.314,1.259,b,2.138,1.348,granite);
    for(const s of [-1,1])B(c+s*.474-.021,.426,.147,c+s*.474+.036,2.181,1.267,shade);
    for(const u of [a,b])B(u-.047,.039,.06,u+.041,.543,1.428,navy);
    B(c+.301,.198,.626,c+.343,.328,.918,brass);
    B(c-.223,1.213,1.178,c+.233,1.609,1.261,warm);
  }else base(left,.015,.064,right,.341,stone);
  if(no===14||no===12){
    B(p-.959,.014,.091,p+.956,.298,.362,granite);
    B(p-.946,.025,.362,p-.733,.294,1.431,stone);
    B(p+.723,.025,.362,p+.955,.294,1.431,stone);
    roomBack(p,.739,.361,1.481,no,shade);
    panel(p-.719,p+.723,.099,.349,1.473,street);
    B(p-.884,-.146,.969,p+.886,.018,1.359,soot);
    label(no===14?'THE CUTTING ROOM':'TAILSPIN DOG SPA',p,-.188,1.076,1.59,.12,lime);
  }else{
    B(p-.957,.021,.074,p+.955,.362,1.463,granite);
    B(p-.644,-.035,.424,p+.645,.107,1.212,steel);
    panel(p-.592,p+.589,-.046,.476,1.152,shade);
    for(let j=0;j<5;j++)B(p-.591+j*.289,-.079,.471,p-.564+j*.289,-.009,1.146,soot);
  }
  // The raised drip course links each arch at its springing line.
  for(const [start,end] of [[l,Math.min(p-.947,left)],[Math.min(p+.947,right),Math.max(p-.947,left)],[Math.max(p+.947,right),r]]){
    if(end-start<.031)continue;
    B(start,-.094,3.049,end,.112,3.127,brick);
    B(start,-.128,3.116,end,.104,3.162,brick);
  }
  salonBay(e);
  label(String(no),east?right+.131:left-.147,-.054,no>10?2.401:2.76,.226,.112,coal);
}
const stone=new M(0xb49983,.0216);
export function irwinShopsRow(){
  group('欧文大道六至十四号 · 6–14 Irwin, five arched storefronts');
  shopBack();
  span(...irwinShopFront,w=>{
    for(const e of irwinShops){
      ground(e);upperBay(e);
    }
    shopSteps.forEach(walk);
    garden();
    B(-.076,-4.496,.113,w+.023,.152,.212,granite);
  });
}
function rearLight(x,z,w,h,trim){
  const l=x-w*.5,r=x+w*.5;
  B(l-.099,-.123,z-.107,r+.099,.357,z+.011,granite);
  panel(l,r,.149,z,z+h,glass);
  roomBack(x,w*.5,z,z+h,10,shade);
  for(const u of [l,r])B(u-.044,.041,z,u+.046,.194,z+h,trim);
  for(const t of [z+.023,z+.041+h*.482,z+h-.015])B(l,.053,t-.041,r,.201,t+.035,trim);
  B(l-.069,-.041,z+h,r+.065,.233,z+h+.136,stone);
}
function rearFace(w,i){
  const west=i===11,brick=i===0?milk:i===2?brown:rose;
  const n=west?2:w>7.9?4:w>3.6?2:w>2.526?1:0;
  B(0,0,.062,w,.366,.236,granite);
  const short=west||i===0;
  const finish=west?w-4.108:w,start=i===0?4.119:0;
  B(start,-.046,9.202,finish,.393,9.362,granite);
  if(short){
    if(!west)B(0,.003,.219,start,.352,7.422,clay);
    if(!west){
      B(start,.003,.231,w,.322,9.228,clay);return;
    }
  }
  if(!n){
    B(0,.003,.231,w,.322,9.228,brick);return;
  }
  for(let j=0;j<n;j++){
    const l=finish*j/n,r=finish*(j+1)/n,x=(l+r)*.5,width=west&&j===n-1?1.914:Math.min(1.27,(r-l)*.586);
    const door=i%2===1&&j===0;
    B(l,.001,.227,x-width*.5,.335,9.222,brick);
    B(x+width*.5,.003,.223,r,.347,9.228,brick);
    let z=.231;
    for(const t of [.459,3.553,6.641]){
      if(t<1&&door){
        steelDoor(x,width,2.305,.226,navy,true);z=2.475;
      }else{
        const h=t<1?1.755:1.819;
        B(x-width*.5,.004,z,x+width*.5,.351,t,brick);
        rearLight(x,t,width,h,west?navy:soot);
        z=t+h;
      }
    }
    B(x-width*.5,.002,z,x+width*.5,.332,9.242,brick);
  }
  rainPipe(.173,.212,9.198);
}
function shopBack(){
  const [a,b]=irwinShopFront,back=[b,...irwinShopYard,a];
  const vert=([x,y])=>[x-.053,y+3.984];
  plate([vert(a),vert(b),...irwinShopYard],9.22,felt);
  for(let i=0;i<back.length-1;i++)span(back[i],back[i+1],w=>rearFace(w,i===back.length-2?11:i));
  span(a,b,w=>{
    for(const {l,r,no} of irwinShops){
      const [brick,trim,m]=palette(no);
      quad(v(l,-.148,7.419),v(r,-.148,7.419),v(r,4.178,9.297),v(l,4.178,9.297),m);
      B(l,-.116,7.284,r,.431,7.462,trim);
      B(l,3.979,7.372,r,4.227,9.296,brick);
    }
    // The west return has two broad windows and a dressed stone base.
    span([0,4.093],[0,0],w=>{
      B(0,.002,1.308,w,.378,1.711,rose);
      B(0,.002,3.61,w,.378,4.62,rose);
      B(0,.002,6.527,w,.378,7.461,rose);
      for(const t of [1.694,4.603]){
        B(0,.002,t,.567,.373,t+1.931,rose);
        B(3.543,.002,t,w,.373,t+1.931,rose);
        roomBack(2.051,1.455,t+.121,t+1.761,8,shade);
        B(.457,-.032,t,3.645,.115,t+.184,stone);
        B(.457,-.032,t+1.736,3.645,.115,t+1.944,stone);
        for(const x of [.583,3.528])B(x-.075,-.092,t,x+.073,.133,t+1.813,navy);
        panel(.617,3.489,-.084,t+.166,t+1.735,glass);
        B(.612,-.112,t+.861,3.516,-.053,t+.921,navy);
        B(.489,-.144,t-.038,3.646,.097,t+.066,granite);
      }
      B(.018,-.097,.137,w,.153,1.291,granite);
      B(.034,-.14,1.242,w,.176,1.383,stone);
      label('THE CUTTING ROOM',2.059,-.178,.748,2.389,.131,navy);
      rainPipe(.169,.112,7.244);
    });
    for(const u of [.294,11.197,16.772,27.391])rainPipe(u,.244,7.356);
    for(const u of [0,w])tri(v(u,.011,7.321),v(u,4.116,7.321),v(u,4.116,9.248),rose);
    B(.004,.322,4.277,w-.011,4.29,4.423,granite);
    B(.013,.391,7.282,w,4.329,7.427,granite);
    B(11.284,3.588,8.853,11.883,4.356,9.716,rose);
    B(11.211,3.498,9.657,11.976,4.473,9.828,granite);
    for(const [x,y]of [[1.789,6.466],[7.818,6.214],[7.231,7.672],[7.829,12.039],[8.923,12.058],[18.271,7.669]])cooler(x,y,9.223,.842,.741,.527,1);
    for(const [x,y]of [[3.043,10.811],[8.579,10.251],[19.191,10.528],[20.319,15.547]])exhaust(x,y,9.223,.124,.531);
    for(const [x,y]of [[2.538,6.496],[9.466,6.832],[18.433,8.719]]){
      B(x-.851,y-.739,9.21,x+.861,y+.774,9.428,steel);
      B(x-.798,y-.697,9.421,x+.786,y+.714,9.468,mirror);
      B(x-.029,y-.713,9.419,x+.032,y+.753,9.512,zinc);
    }
  });
}

function garden(){
  // The western pair has globe lamps and low containers. Taller
  // foliage is concentrated at the eastern corner of no. 6.
  for(const [x,y,r] of shopPlanters){
    const z=.216+r*.932;
    rod(v(x,y,.201),v(x,y,z),r*.661,x<11?navy:stone,10,r*.913);
    rod(v(x,y,z-.048),v(x,y,z+.026),r*.977,x<11?navy:stone,10);
    rod(v(x,y,z+.026),v(x,y,z+.032),r*.85,shade,10);
    for(let i=0;i<16;i++){
      const a=i*2.39996,t=z+r*(.55+Math.cos(i*1.19)*.226+(x>24?1.59:.421));
      const u=x+r*.622*Math.sin(a),d=y+r*.622*Math.cos(a);
      rod(v(x,y,z),v(u,d,t),.019,leaf,5);
      const tone=i%3===0?leaf:grass;
      for(let j=0;j<4;j++){
        const h=t-.117*j;
        const p=v(u,d,h),left=v(u+.166*Math.sin(j+a),d+.166*Math.cos(j+a),h+.127);
        const cx=(left.x+u)*.5,cy=(left.y+d)*.5;
        quad(p,v(cx+.043,cy-.032,h+.081),left,v(cx-.044,cy+.032,h+.063),tone);
      }
    }
  }
  // The meter box and shallow mail slots sit outside the door swing.
  for(const [x,y]of [[10.617,-.061],[16.569,-.078],[19.742,-.069],[24.937,-.063]]){
    B(x-.114,y-.139,2.183,x+.119,.023,2.382,seal);
    B(x-.152,y-.172,2.368,x+.154,-.028,2.439,zinc);
  }
  for(const u of [3.178,8.241]){
    rod(v(u,-.015,2.697),v(u,-.366,2.697),.038,soot,6);
    rod(v(u,-.323,2.597),v(u,-.323,2.686),.061,soot,7,.133);
    rod(v(u,-.323,2.686),v(u,-.323,2.854),.133,warm,10,.116);
    rod(v(u,-.323,2.854),v(u,-.323,2.917),.116,warm,10,.053);
  }
}
