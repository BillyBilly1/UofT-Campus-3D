// 18 Grenville. WFCU's summer 2026 photograph shows a bowed window
// above the recessed doors, two vertical banners and a blue box sign.
import { B,M,v,X,Y,Z,face,rod,quad,panel,plate,glazing,group,grille,span,ash,zinc,cream,lead,oak } from '../../axis-north/fabric.js';
import { faceBrick } from '../../../../../engine/materials/masonry.js';
import { elevation,roomLight,sash,study } from './assembly.js';
import { studio,slats } from './suites.js';
import { trace,mounted,upward } from './grenville-letters.js';
import { steel,shadow,sand,creamBrick } from './peregrine.js';
import { branch,portal,side,bankDoor,coopDoor,laneDoor,roundLow,terraces,podium } from './peregrine-site.js';
const base=new M(0x836b5c,faceBrick),bone=new M(0xc8b59c,.0216),belt=new M(0x756257,.0214);
const navy=new M(0x093668,.418),sky=new M(0x24a8e9,.41),white=new M(0xf2f5f6,1.219);
const fog=new M(0x93b2ae,.412),lamp=new M(0xffe7c6,1.367),glass=glazing(-8);
const upper=sash([.33,.676],steel,[.24,.738]),shop=sash([.233,.534,.772],shadow,[.772]);
const strokes=['063054 467096','3038497998 0666','956626150402','06021130608192 9690'];
const lowerC='0211306081';
function sign(c){
  B(c-2.744,-.256,3.036,c+2.744,.041,4.561,navy);
  for(let i=0;i<4;i++){
    const x=c+[-1.659,-.542,.139,1.012][i],w=[.937,.583,.652,.653][i];
    trace(x,-.314,3.246,w,1.038,strokes[i],i===2?sky:white,.15,.063,zinc);
    if(i===2)trace(x,-.321,3.246,w,1.038,lowerC,white,.15,.067,zinc);
  }
  for(const x of [c-3.514,c+3.522]){
    for(const z of [4.242,7.931])rod(v(x,.018,z),v(x,-.792,z),.035,steel,9);
    B(x-.027,-.734,4.306,x+.027,-.138,7.879,navy);
    for(const s of [-1,1])span([x+s*.028,-.438-s*.301],[x+s*.028,-.438+s*.301],w=>{
      for(let i=0;i<4;i++){
        const rotate=path=>path.replace(/(\d)(\d)/g,(_,a,b)=>String(9-Number(b))+a);
        trace(.093,-.017,4.472+.419*i,.418,.316,rotate(strokes[i]),i===2?sky:white,.057,.017);
        if(i===2)trace(.093,-.021,4.472+.419*i,.418,.316,rotate(lowerC),white,.057,.021);
      }
      upward('BANKING CENTRE',w*.5,-.016,6.196,.144,1.524,white);
    });
  }
}
function bow(c){
  const p=i=>[c-2.729+i*.5458,.051-.71*(1-((i-5)/5)**2)];
  for(let i=0;i<10;i++){
    const a=p(i),b=p(i+1);
    const A=(pt,z)=>v(...pt,z),q=(pt,z)=>v(pt[0],.354,z);
    quad(A(a,4.522),A(b,4.522),q(b,4.522),q(a,4.522),steel);
    quad(q(a,8.225),q(b,8.225),A(b,8.225),A(a,8.225),steel);
    span(a,b,w=>{
      panel(-.01,w+.01,.034,4.736,7.48,glass);
      panel(-.015,w+.015,.023,6.916,7.48,fog);
      B(-.037,-.026,4.576,.034,.083,7.538,steel);
      for(const [z,h] of [[4.519,.222],[5.331,.04],[5.933,.042],[6.89,.039],[7.482,.754]]){
        B(-.017,-.033,z,w+.017,.087,z+h,steel);
      }
      B(-.009,-.051,7.871,w+.021,.011,7.886,shadow);
    });
  }
  B(c-2.736,2.619,4.462,c+2.743,2.745,8.316,study);
  B(c-2.764,.267,4.392,c+2.749,2.766,4.59,bone);
  for(let i=-2;i<=2;i++)B(c+i-.386,1.527,4.595,c+i+.344,1.959,5.309,oak);
}
function lobby([l,r,d],bank){
  const c=(l+r)/2;
  B(l,-.061,.025,r,d+5.478,.201,bone);
  B(l,-.049,3.033,r,d+5.389,3.256,steel);
  for(const x of [l+.107,r-.107]){
    B(x-.097,d-.194,1.141,x+.094,d-.038,1.456,shadow);
    B(x-.063,d-.217,1.322,x+.068,d-.166,1.419,sky);
    for(let i=0;i<3;i++)for(let j=0;j<3;j++)
      B(x-.046+i*.035,d-.212,1.186+j*.037,x-.024+i*.035,d-.177,1.21+j*.037,steel);
  }
  for(const x of [c-.949,c+.953]){
    B(x-.144,d-.158,1.468,x+.141,d-.014,1.872,bank?navy:bone);
    for(const h of [1.561,1.606,1.664,1.717,1.775])B(x-.085,d-.173,h,x+.08,d-.138,h+.014,white);
  }
  for(const x of [l-.324,r+.324]){
    B(x-.332,-.028,.013,x+.335,d+.156,podium,base);
    for(const [h,f] of [[4.192,.184],[5.611,.181],[6.721,.596],[7.923,.245]]){
      B(x-.344,-.062,h,x+.346,.114,h+f,creamBrick);
    }
  }
  for(const x of [c-.953,c+.953])B(x-.425,.561,2.986,x+.434,.904,3.051,lamp);
  panel(l,r,d,.201,3.034,glass);
  for(const x of [l,c-1.164,c,c+1.164,r])B(x-.053,d-.097,.201,x+.052,d+.078,3.034,steel);
  for(const h of [.208,1.188,2.522,2.961])B(l,d-.107,h,r,d+.061,h+.083,steel);
  for(const x of [c-.124,c+.124]){
    rod(v(x,d-.211,.812),v(x,d-.211,1.554),.024,zinc,9);
    for(const z of [.869,1.493])rod(v(x,d-.221,z),v(x,d,z),.023,zinc,8);
  }
  // The teller counter and mail wall remain separated from the outer vestibules.
  panel(l,r,d+5.371,.174,3.114,study);
  for(const x of [l,r])B(x-.076,d,.182,x+.077,d+5.492,3.051,base);
  for(const x of [c-1.211,c+1.167])B(x-.612,d+2.759,2.946,x+.608,d+3.041,3.053,lamp);
  if(bank){
    B(l+.149,d+3.234,.201,r-.126,d+4.132,1.157,oak);
    B(l+.108,d+3.152,1.149,r-.073,d+4.147,1.231,cream);
    for(const x of [c-1.266,c,c+1.272]){
      B(x-.251,d+3.541,1.312,x+.263,d+3.625,1.694,shadow);
      B(x-.044,d+3.525,1.227,x+.043,d+3.673,1.382,zinc);
    }
    bow(c);sign(c);
  }else{
    for(let j=0;j<6;j++)for(let i=0;i<8;i++){
      const x=l+.263+i*.371,z=.528+.218*j;
      B(x,d+4.861,z,x+.36,d+5.159,z+.208,steel);
      B(x+.073,d+4.842,z+.082,x+.238,d+4.891,z+.107,shadow);
    }
    B(l,-.46,3.072,r,.074,3.911,belt);
    mounted('18',c,-.512,3.254,.653,.424,white,.125,.461);
  }
}
function windowBay(fit,l,r,bottom=true){
  if(bottom){
    B(l,-.009,.073,r,.617,.562,base);
    B(l-.012,-.087,.498,r+.011,.256,.584,bone);
    roomLight(fit,l,r,.567,3.412,{frame:shop,set:.228,contents:studio,depth:2.831,glass});
  }
  roomLight(fit,l,r,4.498,7.366,{frame:upper,set:.172,contents:slats,depth:2.586,glass});
  B(l-.033,-.132,4.373,r+.025,.314,4.506,bone);
}
function frontage(line,door,stops,bank){
  elevation(...line,(w,fit)=>{
    const [l,r]=door;
    B(-.033,-.043,7.354,w+.043,.518,podium,base);
    B(-.061,-.113,8.105,w+.064,.602,podium,sand);
    for(const [a,b] of [[0,l],[r,w],...bank?[]:[[l,r]]]){
      B(a,-.087,3.397,b,.612,4.398,base);
      B(a,-.106,4.142,b,.215,4.309,creamBrick);
    }
    for(let i=1;i<stops.length;i++){
      const a=stops[i-1],b=stops[i];
      if(a===l)continue;
      windowBay(fit,a+.358,b-.363);
      for(const x of [a+.175,b-.172]){
        B(x-.197,.003,.026,x+.199,.593,7.571,base);
        for(const h of [4.145,6.773])B(x-.202,-.067,h,x+.204,.246,h+.316,creamBrick);
      }
    }
    if(!bank)windowBay(fit,l+.077,r-.066,false);
    lobby(door,bank);
  });
}
function service(){
  elevation(...side,(w,fit)=>{
    const [l,r,d]=laneDoor;
    B(-.031,.035,.028,l,.716,podium,base);
    B(r,.032,.033,w+.046,.635,podium,base);
    B(l,-.046,3.766,r,d+.254,podium,belt);
    B(l,.007,.042,r,d+.341,.201,ash);
    B(l,d,.191,r,d+.187,3.774,lead);
    for(let i=0;i<17;i++)B(l,d-.024,.235+i*.203,r,d+.037,.261+i*.203,zinc);
    for(const z of [3.869,4.321,7.656])B(-.038,-.093,z,w+.034,.216,z+.218,creamBrick);
    for(const x of [1.186,5.872,11.179,18.967,22.322]){
      grille(x,x+2.157,-.081,1.039,2.354);
      for(const u of [x,x+2.144])B(u-.073,-.138,.917,u+.074,.093,2.392,bone);
    }
  });
  for(let i=1;i<roundLow.length;i++)span(roundLow[i-1],roundLow[i],w=>{
    B(-.036,.054,3.438,w+.038,.294,4.476,base);
    B(-.024,.022,7.633,w+.026,.288,podium,base);
    for(const [z,t] of [[.208,3.456],[4.467,7.641]]){
      panel(-.012,w+.016,.158,z,t,glass);
      B(-.023,.088,z,.044,.226,t,steel);
      B(-.037,.097,t-.649,w+.038,.224,t-.604,steel);
      panel(-.236,w+.232,1.176,z,t,study);
    }
    for(const z of [.084,3.942,7.857])B(-.027,-.051,z,w+.023,.244,z+.198,creamBrick);
  });
  for(const p of [roundLow[0],roundLow[6],roundLow.at(-1)]){
    rod(v(...p,.147),v(...p,3.519),.324,bone,14);
  }
  for(let i=terraces.indexOf(side[1]);i<terraces.length;i++)span(terraces[i],terraces[(i+1)%terraces.length],w=>{
    B(-.038,.013,.041,w+.061,.648,podium,base);
    for(const h of [3.91,7.344])B(-.044,-.092,h,w+.026,.283,h+.207,bone);
  });
  plate(terraces,podium,ash);
}
export function peregrineBank(){
  group('格伦维尔街十八号银行 · WFCU Banking Centre');
  frontage(branch,bankDoor,[0,...bankDoor.slice(0,2),15.427,19.285,22.574],true);
  group('格伦维尔街十八号门厅 · Peregrine Co-operative entrance');
  frontage(portal,coopDoor,[0,...coopDoor.slice(0,2),15.348,20.161],false);
  service();
}
