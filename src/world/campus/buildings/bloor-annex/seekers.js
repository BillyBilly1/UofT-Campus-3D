// BMV's view of number 469 and the contractor's stair survey for 509.
// Coordinates run east to west. See docs/bloor-seekers.md for the distinct
// limits of the photographs, particularly the grade of the basement walk.
import {B,v,X,Y,Z,place,panel,quad,tri,rod,glazing,lead,zinc,ash,brass,cream} from '../bloor/detail.js';
import {bookshop,bookshopLevel,mezcalero} from '../../../../simulation/campus/bloor-road.js';
import {colour,bar,disc,loop,frame,metal,ebony,bone,glass,maple,walnut,jade,luminous,paints} from './shop-millwork.js';
import {typeLine as type} from './shop-type.js';
import {shopfront} from './counter.js';
import {shell} from './shop-room.js';
import {schedule} from './shop-plans.js';

const stone=colour(0x93887f,.0214),cap=colour(0x746b62,.0213),reveal=colour(0x84796f,.0213),
  pale=colour(0xaba59b,.0213),stucco=colour(0xa69a92,.0214),ivory=colour(0xe2e1d6,.379),
  iron=colour(0x212028,.435),deep=colour(0x27242a,.0218),liner=colour(0x746658,.0218),
  cold=colour(0x53727a,.0219),shade=colour(0xa5a59e,.0218),windowGlass=glazing(-6);
function strip(a,b,y,z,h,m){
  for(const x of [a,b-.022])B(x,y,z,x+.022,y+.044,h,m);
}
function key(x,z){
  const a=v(x-.054,-.117,z+.018),b=v(x+.054,-.117,z+.018),
    c=v(x+.123,-.143,z+.25),d=v(x-.123,-.143,z+.25),axis=Y.scale(.156);
  quad(a,b,c,d,pale);
  for(const [p,q] of [[a,d],[d,c],[c,b],[b,a]])quad(p,q,q.add(axis),p.add(axis),cap);
}
function bedroom(x,z,a,b,top,i){
  const l=x-.705,r=x+.705,t=r-l,s=z+.427,h=top-.467;
  for(const [u,v0,c,d] of [[a,l,z,top],[r,b,z,top],[l,r,z,s],[l,r,h,top]])B(u,0,c,v0,.214,d,stone);
  for(const [u,v0]of [[l-.131,l+.012],[r-.012,r+.131]])B(u,-.068,s,v0,.137,h+.112,stucco);
  B(l-.131,-.069,h,r+.131,.176,h+.113,stucco);
  frame(l-.066,r+.066,-.078,s,h+.066,.036,cap);
  frame(l,r,.087,s,h,.052,ivory,.123);
  key(x,h);
  B(l-.136,-.125,s-.091,r+.136,.279,s+.016,cap);
  B(l-.144,-.146,s-.044,r+.144,.262,s+.002,pale);
  B(l-.084,-.061,s-.152,r+.084,.196,s-.088,reveal);
  const y=.16,cut=s+(h-s)*.354;
  panel(l+.038,r-.038,y,s+.046,h-.044,glass);
  B(l+.05,.081,cut,r-.05,.197,cut+.046,ivory);
  B(x-.024,.095,s+.041,x+.024,.181,cut,ivory);
  // Two opening lights below a single upper sash, with individual blinds.
  const drop=[.177,.381,.678,.196][i];
  B(l+.043,.249,h-drop,r-.036,.277,h-.02,shade);
  for(let j=1;j*.045<drop;j++)panel(l+.048,r-.045,.243,h-j*.045,h-j*.045+.006,cap);
  B(l+.053,.236,h-drop-.025,r-.043,.31,h-drop,metal);
  B(a+.029,.222,z,b-.028,3.831,z+.017,walnut);
  B(a+.025,3.771,z,b-.029,3.902,top,liner);
  B(a+.049,.224,top-.096,b-.034,3.846,top-.057,cream);
  for(const u of [a+.016,b-.096])B(u,.226,z,u+.081,3.792,top,liner);
  B(x-.583,1.219,z+.734,x+.589,1.938,z+.789,maple);
  for(const u of [x-.512,x+.472])for(const d of [1.268,1.811])B(u,d,z,u+.053,d+.058,z+.736,metal);
  if(i%2){
    B(x-.221,1.731,z+.874,x+.319,1.792,z+1.216,ebony);
    B(x+.021,1.74,z+.786,x+.067,1.776,z+.943,metal);
    for(let j=0;j<4;j++)B(x-.491,1.447,z+.796+j*.052,x-.258,1.791,z+.841+j*.052,paints[i+j]);
  }else{
    bar(x-.342,1.435,z+.793,.359,.017,brass);
    bar(x-.342,1.435,z+1.124,.214,.169,i?luminous:bone,10,.128);
    B(x-.533,2.872,z,x+.562,3.439,z+.898,cold);
    for(let j=0;j<2;j++)B(x-.491+j*.496,2.848,z+.314,x-.008+j*.496,3.222,z+.413,shade);
  }
}
export function desire(w,z,h,unit){
  const end=w-1.173,mid=end+.584;
  // The sign, awning, seated dining and cooking line stay with the
  // restaurant. The right street door belongs to a separate upper stair.
  shopfront(0,end,{...unit,door:w*unit.door/end},469,z);
  B(end,-.081,.164,end+.127,.341,z,stone);
  B(w-.126,-.086,.162,w,.331,z,stone);
  B(end,-.093,2.876,w,.349,z,stone);
  B(end,-.177,2.942,w,.371,3.051,cap);
  for(const u of [end+.071,w-.133])B(u,.316,.136,u+.059,3.527,3.009,liner);
  for(let j=0;j<10;j++)B(end+.124,.759+j*.263,.123,w-.126,1.022+j*.263,.285+j*.174,ash);
  B(end+.127,3.412,.163,w-.129,3.586,2.97,cap);
  B(end+.112,-.06,.141,w-.115,.776,.191,ash);
  frame(mid-.467,mid+.467,.19,.172,2.892,.063,metal);
  panel(mid-.415,mid+.414,.256,.211,2.859,windowGlass);
  B(mid-.439,.183,2.259,mid+.435,.278,2.336,zinc);
  B(mid-.461,.176,.185,mid+.445,.277,.384,darkSteel);
  bar(mid+.313,.138,.952,.286,.021,zinc,7);
  type('469',mid,.159,2.486,.438,.148,bone,1,.015);
  const cut=z+(h-z)*.494;
  for(const [i,[base,top]]of [[z,cut],[cut,h]].entries()){
    bedroom(1.461,base,0,w/2,top,2*i);
    bedroom(w-1.477,base,w/2,w,top,2*i+1);
    for(const x of [0,w-.161])B(x,-.064,base,x+.161,.101,top,stucco);
  }
  B(0,-.101,cut-.089,w,.143,cut+.069,cap);
  for(const u of [cut-.076,cut+.023])B(0,-.133,u,w,.168,u+.028,pale);
  B(0,-.132,h-.199,w,.219,h-.084,cap);
  B(0,-.156,h-.11,w,.227,h+.061,stucco);
  B(0,-.207,h+.033,w,.284,h+.102,metal);
  for(const x of [0,w-.251])B(x,-.179,h-.3,x+.251,.205,h-.169,reveal);
}

const darkSteel=colour(0x222328,.417),post=colour(0x33313a,.397),nickel=colour(0x757174,.481),
  blue=colour(0x164471,.469),tile=colour(0x62a1bd,.0215),paint=colour(0x2a5359,.0218),
  trim=colour(0x426a68,.0218),shadow=colour(0x13353b,.0218),
  lightBrick=colour(0xc5c5be,.0215),peach=colour(0xcf9678,.0219),lampBox=colour(0xe6e6db,1.211);
// Fabricated railing: square terminal posts, ball finials, slim turned
// spindles and a low run of interlocked circles. A stair rake is taken
// from its two landing heights rather than assumed to be level.
function finial(x,y,z,h){
  B(x-.042,y-.042,z,x+.042,y+.042,h,iron);
  B(x-.064,y-.066,z,x+.064,y+.066,z+.024,post);
  B(x-.055,y-.053,h-.036,x+.055,y+.053,h+.002,post);
  bar(x,y,h,.024,.048,iron,7,.023);
  bar(x,y,h+.023,.049,.022,post,8,.05);
  bar(x,y,h+.071,.014,.05,iron,8,.048);
  bar(x,y,h+.085,.032,.048,post,8,.013);
}
function rail(p,q,hh,ends=[true,true],ornament=true){
  const axis=v(q.x-p.x,q.y-p.y),d=axis.len(),rise=q.z-p.z;
  if(ends[0])finial(p.x,p.y,p.z-.043,p.z+hh+.022);
  if(ends[1])finial(q.x,q.y,q.z-.043,q.z+hh+.022);
  place(p,axis.unit(),()=>{
    const at=(k,z)=>v(d*k,0,rise*k+z);
    for(const z of [.035,.199,hh]){
      if(!ornament&&z===.199)continue;
      rod(at(0,z),at(1,z),z===hh?.026:.015,iron,z===hh?7:5);
    }
    if(ornament){
      const n=Math.max(3,Math.round(d/.124));
      for(let k=0;k<n;k++){
        const pos=at((k+.5)/n,.117);
        loop(pos.x,-.011,pos.z,.079,.011,post,13);
        loop(pos.x,.011,pos.z,.079,.011,post,13);
      }
    }
    const n=Math.max(2,Math.floor(d/.148));
    for(let i=1;i<n;i++){
      const x=d*i/n,z=rise*i/n;
      bar(x,0,z+(ornament?.198:.036),hh-(ornament?.195:.035),.013,iron,5);
      for(const u of [hh-.131,hh-.431]){
        bar(x,0,z+u-.027,.023,.014,post,6,.025);
        bar(x,0,z+u-.004,.017,.027,post,6,.026);
        bar(x,0,z+u+.013,.022,.024,post,6,.013);
      }
    }
  });
}
// Preserve the public walk solver. Registration of the three compressed
// treads and the curb opening is shared with bloor-road / grade / scene.
function well(w){
  const {front,lip,start,head,tread}=bookshop,edge=front-lip;
  B(start,edge,-.414,head,.113,.178,ash);
  for(let i=0;i<3;i++){
    const a=head+i*tread,b=i===2?w:a+tread,z=bookshopLevel(a+.011);
    B(a,edge,-.414,b,.076,z,ash);
    B(a-.014,edge,z-.03,a+.035,.056,z+.002,nickel);
    if(i===2)continue;
    for(let k=1;k<=9;k++){
      const x=a+.033+k*.031;
      B(x,edge+.071,z-.006,x+.012,.006,z+.001,darkSteel);
    }
    for(let j=0;j<21;j++){
      const y=edge+.094+j*.062;
      B(a+.039,y,z-.007,b,y+.012,z+.002,iron);
    }
  }
  B(head,edge-.024,-.394,w,edge+.085,.193,ash);
  B(w-.102,edge,-.397,w,.062,.191,ash);
  const p=v(head+.032,edge+.03,.192),q=v(w-.069,edge+.03,.192);
  rail(p,q,.918);
  rail(q,v(w-.069,-.048,.192),.918,[false,true]);
  const a=v(head+.024,edge+.136,.179),b=v(head+3*tread,edge+.136,-.302);
  rail(a,b,.872,[false,true],false);
  rail(b,v(w-.147,edge+.136,-.302),.872,[false,false],false);
}
function upstairs(){
  const {axis:x,edge,tread:depth,rise,n}=mezcalero,top=.178+n*rise;
  for(let j=0;j<n;j++){
    const y=edge+j*depth,z=.178+(j+1)*rise;
    B(x-.592,y,z-.049,x+.592,y+depth,z-.009,darkSteel);
    B(x-.58,y-.011,z-.031,x+.58,y+.016,z,nickel);
    for(let k=0;k<7;k++)B(x-.571,y+.024+k*.028,z-.011,x+.571,y+.034+k*.028,z,post);
    for(let k=1;k<23;k++)B(x-.584+k*.051,y+.016,z-.012,x-.578+k*.051,y+.223,z-.002,iron);
  }
  for(const u of [x-.587,x+.587]){
    const p=v(u,edge,.178),q=v(u,edge+n*depth,top);
    rod(p.sub(Z.scale(.006)),q.sub(Z.scale(.013)),.115,iron,4);
    rail(p,q,.916);
  }
  B(x-.647,.192,top-.141,x+.647,1.52,top,ash);
  B(x-.678,.718,top,x+.678,.789,3.914,deep);
  frame(x-.59,x+.59,.541,top,3.656,.068,paint);
  for(const s of [-1,1]){
    const l=x-.533+(s+1)*.266,r=l+.532;
    B(l,.586,top+.018,r,.656,3.654,paint);
    frame(l+.039,r-.042,.574,top+.107,top+.687,.026,trim);
    B(l+.044,.548,top+.75,r-.044,.591,3.554,darkSteel);
    panel(l+.059,r-.064,.536,top+.765,3.532,glass);
    bar(x+s*.087,.49,top+.879,.379,.017,brass,8);
  }
  for(const u of [x-.672,x+.597]){
    B(u,-.094,top-.152,u+.079,.687,3.946,paint);
    for(const z of [top+.113,top+.624,3.779])B(u-.021,-.108,z,u+.104,.681,z+.041,trim);
  }
  B(x-.619,-.019,3.696,x+.627,.687,3.964,paint);
  B(x-.271,.358,3.634,x+.27,.473,3.675,luminous);
}
function shelf(a,b,d,z,rows,focus){
  const alt=[cream,bone,liner,lead,peach,ivory,metal,jade,ash,cream,blue,paints[4],shade];
  const end=z+rows*.342;
  for(const u of [a,b-.034])B(u,d,z,u+.034,d+.297,end+.032,maple);
  B(a,d+.259,z,b,d+.32,end,walnut);
  const n=Math.floor((b-a-.092)/.056),pitch=(b-a-.09)/n;
  for(let j=0;j<=rows;j++){
    const h=z+.342*j;
    B(a,d-.011,h,b,d+.291,h+.031,maple);
    if(j===rows)continue;
    for(let i=0;i<n;i++){
      const x=a+.046+i*pitch,id=(17*j+11*i+i*j)%41;
      if(focus&&j%2===1&&i%5===1&&i+3<n){
        B(x,d+.016,h+.034,x+2.93*pitch,d+.072,h+.323,alt[id%alt.length]);
        disc(x+1.47*pitch,d+.013,h+.178,pitch*.744,paints[id%12],8,1.319);
        panel(x+.014,x+2.93*pitch-.016,d+.009,h+.264,h+.284,bone);
        i+=2;continue;
      }
      const size=.232+(id%6)*.014,y=d+.029+(id%3)*.015;
      B(x,y,h+.032,x+pitch-.003,y+.167,h+size,alt[id%alt.length]);
      for(const q of [.057,size-.048])panel(x+.005,x+pitch-.008,y-.002,h+q,h+q+.012,alt[(id+7)%13]);
    }
  }
}
function lowerShop(w,unit){
  const a=bookshop.start,b=w-.108,gate=a+.63*(w-a);
  const l=gate-.493,r=gate+.493;
  const p=schedule(a,w,unit,509,3.38);
  Object.assign(p,{head:2.638,d:.32,sign:darkSteel,sash:iron,axis:gate,frame:'alloy'});
  shell(p);
  for(const [u,t]of [[a,a+.071],[l-.051,l],[r,r+.037],[b,w]])B(u,-.021,.165,t,.183,2.645,iron);
  frame(l,r,.275,.178,2.626,.051,darkSteel);
  panel(l+.034,r-.033,.32,.216,2.587,windowGlass);
  // A diamond guard over the lower door, with no closed security grille
  // across the open shop windows.
  for(const z of [.251,1.143,2.251])B(l,.243,z,r,.31,z+.071,metal);
  for(const s of [-1,1])for(let j=-26;j<12;j++){
    const low=Math.max(0,-j*.089),high=Math.min(1.976,r-l-.095-j*.089);
    if(high-low<.009)continue;
    const pt=t=>v(s===1?l+.048+j*.089+t:r-.048-j*.089-t,.267,.298+t);
    rod(pt(low),pt(high),.005,iron,4);
  }
  B(gate-.175,.227,1.142,gate+.169,.258,1.221,zinc);
  bar(r-.107,.192,.974,.309,.021,metal);
  for(const u of [1.009,1.235])rod(v(r-.107,.195,u),v(r-.107,.27,u),.015,iron,6);
  const red=colour(0xfe554b,1.64);
  type('OPEN',gate,.238,2.466,.38,.134,red,2,.016);
  const bays=[[a+.07,l-.05],[r+.036,b]];
  for(const [i,[u,t]] of bays.entries()){
    frame(u,t,.033,.189,2.653,.064,iron);
    B(u,.037,.178,t,.164,.432,darkSteel);
    panel(u+.046,t-.039,.096,.429,2.61,windowGlass);
    const mid=i?u+(t-u)*.492:(u+t)/2;
    B(mid-.033,.014,.389,mid+.033,.147,2.637,darkSteel);
    for(const [x,y]of [[u+.044,mid-.031],[mid+.032,t-.041]])shelf(x,y,.208,.422,6,i===1);
    for(const x of [mid,t-.049]){
      for(let k=-1;k<=1;k++)bar(x+.023*k,.009,.422,2.197,.011,metal,5);
      for(let j=0;j<8;j++)B(x-.043,-.015,.538+j*.251,x+.041,.017,.555+j*.251,zinc);
    }
  }
  for(let i=0;i<3;i++)shelf(a+.146+1.441*i,a+1.548+1.441*i,7.922,.196,6,i===0);
  const lavender=colour(0xe2a3fa,1.76);
  B(r+.093,.011,1.441,r+.597,.104,1.776,deep);
  type('BOOKS',r+.341,-.002,1.612,.465,.179,lavender,1,.013,bone,.071);
  B(a-.025,-.023,2.627,w-.046,.238,3.233,lampBox);
  const split=a+3.552;
  frame(a-.032,w-.032,-.048,2.623,3.24,.026,zinc);
  B(split,-.056,2.634,split+.017,.104,3.209,nickel);
  type('SEEKERS BOOKS',(a+split)/2,-.079,2.936,3.317,.294,blue,0,.032);
  for(const [i,s]of ['NEW & USED','BOOKS','BOUGHT & SOLD'].entries())
    type(s,(split+w)/2,-.068,3.092-i*.162,s==='BOOKS'?.47:.972,.115,blue,1,.013);
}
function restaurant(w,z){
  const x=1.484,low=bookshop.start;
  // The east masonry below the restaurant carries blue paint. Keep the
  // lettering separate from the geometric sweep of the colour field.
  B(0,.019,.135,low,.16,1.197,tile);
  for(let j=1;j<13;j++){
    const h=.148+j*.079;
    panel(.007,low,.014,h,h+.006,cold);
    for(let i=0;i<13;i++){
      const u=.221*i+(j%2)*.111;
      panel(u,u+.007,.011,h-.074,h,cold);
    }
  }
  type('Seekers',.452,-.052,.804,.699,.203,peach,4,.027,metal,.079);
  for(let j=0;j<12;j++){
    const at=i=>v(.141+.05*i,-.011,.661-.063*Math.sin(i*.238));
    rod(at(j),at(j+1),.015,blue,5);
  }
  for(const [l,r,h,n] of [[0,x-.657,1.191,1],[x+.661,low,1.191,1],[low,w,2.776,4]]){
    const depth=l>=low?-.178:-.129;
    const bottom=h+(l>=low?.37:.642);
    B(l,depth,h,r,.337,bottom,paint);
    B(l,depth-.023,bottom-.051,r,.371,bottom+.029,trim);
    for(let i=0;i<n;i++){
      const a=l+(r-l)*i/n,b=a+(r-l)/n;
      frame(a+.107,b-.098,depth-.014,h+.077,bottom-.088,.021,shadow,.025);
      strip(a+.139,b-.126,depth-.02,h+.103,bottom-.109,trim);
      frame(a,b,depth+.018,bottom,z-.682,.044,shadow,.179);
      panel(a+.034,b-.034,depth+.107,bottom+.036,z-.702,glass);
      B(a+.032,.326,bottom-.043,b-.047,1.114,bottom+.011,walnut);
      if(l>=low){
        for(let t=0;t<4;t++){
          const x=a+.163+t*.208;
          bar(x,.679,bottom+.014,.201,.047,t%2?jade:liner);
          bar(x,.679,bottom+.214,.081,.022,t%2?jade:liner);
          disc(x,.631,bottom+.106,.036,ivory,7);
        }
      }
    }
    for(const u of [l+.051,r-.042]){
      B(u-.043,depth-.03,h,u+.043,.143,z-.579,paint);
      for(const dx of [-.027,0,.027])bar(u+dx,depth-.036,bottom+.071,z-.765-bottom,.009,trim,5);
      for(const f of [-.134,-.082,-.037,.056,.097])B(u-.063,depth-.059,bottom+f,u+.063,.084,bottom+f+.019,trim);
    }
    B(l,2.196,h,r,2.264,z-.484,liner);
    B(l,.047,z-.639,r,2.258,z-.529,deep);
  }
  B(0,-.187,z-.743,w,.327,z,paint);
  B(.011,-.229,z-.733,w-.012,.351,z-.691,trim);
  B(.007,-.253,z-.121,w-.014,.372,z-.059,shadow);
  type('MEZCALERO',w/2,-.254,z-.427,w*.584,.367,luminous,1,.045);
  // Pair of recessed casings above the restored iron stairs.
  upstairs();
}
export function seekers(w,z,unit){
  well(w);
  place(v(0,0,-3*bookshop.rise),X,()=>lowerShop(w,unit));
  restaurant(w,z);
}

// Borden view looking east, see docs/bloor-seekers.md. The storey above
// the green restaurant front has a pale render, deep central opening and
// a flat dark cap. The strong foreshortening leaves the width uncertain.
const plaster=colour(0xcac7bf,.0214),joint=colour(0xafa99c,.0212),edgeMetal=colour(0x3f4549,.37);
function renderedWall(a,b,s,t){
  B(a,.006,s,b,.219,t,plaster);
  for(let k=1;k<6;k++){
    const z=s+(t-s)*k/6;
    panel(a,b,.005,z,z+.003,joint);
  }
}
function loftLight(a,b,s,t,panes,seed){
  B(a-.059,-.041,s-.054,b+.053,.197,s+.012,edgeMetal);
  B(a-.036,-.025,t,b+.038,.264,t+.037,shadow);
  frame(a,b,.127,s,t,.063,darkSteel,.146);
  for(let j=0;j<panes;j++){
    const x=a+.043+(b-a-.086)*j/panes,y=a+.043+(b-a-.086)*(j+1)/panes;
    panel(x,y,.216,s+.041,t-.031,windowGlass);
    if(j)B(x-.026,.136,s,x+.026,.253,t,edgeMetal);
    const z=t-.37-((j+seed)%4)*.278;
    B(x,.378,z,y,.409,t,(j+seed)%3?shade:liner);
    B(x,.341,z-.021,y,.403,z+.011,nickel);
    B(x,.144,s+.723,y,.234,s+.759,edgeMetal);
  }
  B(a,.256,s-.082,b,3.851,s-.012,liner);
  B(a,.257,t,b,3.799,t+.064,deep);
  for(const u of [a,b-.079])B(u,.249,s-.038,u+.079,3.874,t,deep);
  panel(a,b,3.782,s-.045,t,cold);
}
export function bordenFront(w,z,h){
  const a=1.757,b=w-1.214,s=5.269,t=8.039;
  renderedWall(0,a,z,h);renderedWall(b,w,z,h);
  renderedWall(a,b,z,s);renderedWall(a,b,t,h);
  loftLight(a,b,s,t,4,4);
  B(0,-.07,h-.148,w,.318,h+.027,edgeMetal);
  B(.006,-.103,h-.061,w-.013,.259,h-.012,zinc);
  // Sloping folded-metal hood. The lower face and end closures are
  // independent, so the soffit and fascia remain visible from the walk.
  const l=a-.111,r=b+.101;
  const A=v(l,-.785,t-.192),B1=v(r,-.785,t-.192),C=v(r,.039,t+.135),D=v(l,.039,t+.135);
  const out=Z.scale(.083);
  quad(D,C,B1,A,deep);
  quad(A.add(out),B1.add(out),C.add(out),D.add(out),edgeMetal);
  for(const [p,q]of [[A,B1],[B1,C],[C,D],[D,A]])quad(p,q,q.add(out),p.add(out),edgeMetal);
  for(const x of [l+.149,r-.154])rod(v(x,0,t-.501),v(x,-.744,t-.192),.029,shadow,6);
}
export function bordenSide(end,h){
  const s=5.118,t=7.847;
  let last=0;
  for(const [a,b,n]of [[1.844,3.195,1],[4.994,6.396,1],[8.996,11.821,2],[14.381,15.906,1]]){
    renderedWall(last,a,3.83,h);
    renderedWall(a,b,3.83,s);renderedWall(a,b,t,h);
    loftLight(a,b,s,t,n,Math.round(a));last=b;
  }
  renderedWall(last,end,3.83,h);
  B(.006,-.071,h-.148,end,.271,h+.027,edgeMetal);
  B(0,-.105,h-.061,end,.216,h-.012,zinc);
}
