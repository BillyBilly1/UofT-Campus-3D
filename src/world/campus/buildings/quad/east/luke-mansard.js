// 538, 540, 542 and 544 Yonge, a surviving Second Empire row. Reference
// views in the HCD pp.121–122 and ERA's photograph, attachment 2 fig.7.
// The four dormers are on a common construction line. The painted copper
// cowl is only on the northern unit, above the orange scar in the brick.
import { B,M,v,X,Y,Z,face,quad,tri,rod,plate,span,panel,place,cream,oak,lead,zinc,
  brass,ash,lamp,iron,group,emitter } from '../../axis-north/fabric.js';
import { ivory,label,enamel } from '../../yonge-mid/finishes.js';
import { fronts } from '../../yonge-mid/plan.js';
import { elevation,sash,roomLight } from './assembly.js';
import { studio,slats } from './suites.js';
import { back,narrow,hood,fittedShop,lowerSash,light,red,glass,shingles,creamBrick } from './st-luke-craft.js';
const black=new M(0x222326,.322),smoke=new M(0x39363a,.0231),tobacco=new M(0x494343,.0231);
const oxide=new M(0xba705e,.0231),patch=new M(0xb4512a,.0231),paint=new M(0x42383a,.366);
const tin=new M(0x8c7e68,.426),patina=new M(0x78aa8e,.445),ivoryTin=new M(0xc9bca8,.378);
const purple=new M(0x896981,.37942),violet=new M(0xf5b8e5,1.248),ruby=new M(0xc52b31,1.231);
const cedar=new M(0x9d7353,.0218),clay=new M(0xa95843,.0215),shale=new M(0x65564c,.0228);
const attic=sash([.483],zinc,[.341]),lowFrame=sash([],black,[.671],[0,.16,.684]);
function crest(x,z,r,frame,leaf){
  hood(x,r,z,r*.941,leaf,.179,.174,17);
  for(const [t,d,m]of [[.139,-.281,frame],[.195,-.265,frame],[.245,-.168,leaf]]){
    const at=i=>v(x+(r+t)*Math.cos(i*Math.PI/16),d,z+(r+t)*Math.sin(i*Math.PI/16));
    for(let j=0;j<16;j++)rod(at(j),at(j+1),.031,m,5);
  }
  for(const a of [-1,1]){
    const u=x+a*(r+.163);
    B(u-.073,-.198,z-.191,u+.08,-.089,z+.041,frame);
    B(u-.133,-.263,z-.057,u+.127,-.114,z+.021,leaf);
    rod(v(u,-.254,z-.114),v(u,-.311,z-.114),.063,frame,9);
    rod(v(u,-.31,z-.117),v(u,-.334,z-.117),.031,lead,8);
  }
  B(x-.084,-.301,z+r+.048,x+.093,-.124,z+r+.311,frame);
  B(x-.147,-.348,z+r+.244,x+.139,-.073,z+r+.341,leaf);
}
function atticWindow(fit,x,w,z,t,profile,frame,skin,m){
  const r=w*.5;
  roomLight(fit,x-r,x+r,z,t,{frame,back,contents:slats,glass:light,set:.107,depth:1.084,trim:skin});
  for(const s of [-1,1]){
    const u=x+s*(r+.097),x0=u+s*.103;
    B(u-.103,-.101,z-.137,u+.104,.171,t+.026,skin);
    B(u-.081,-.177,z-.107,u+.067,-.08,t+.058,m);
    B(u-.127,-.206,z-.073,u+.121,.088,z+.014,skin);
    const a=v(x0,-.062,z-.119),b=v(x0,-.062,t),c=v(x0,1.183,t),d=v(x0,.308,z-.119);
    if(s<0)quad(a,b,c,d,shingles);else quad(d,c,b,a,shingles);
    for(let i=0;i<4;i++){
      const y=.186*i;
      rod(v(x0,y,z+.036+i*.253),v(x0,y,t),.018,m,4);
    }
    B(u-.091,-.167,t-.04,u+.092,1.1,t+.077,skin);
  }
  // Curved caps continue to the plane of the slate, leaving the upper
  // sash and semicircular light free of intersecting roof faces.
  const at=(i,d)=>v(x+(r+.166)*Math.cos(Math.PI*i/16),d,t+(r+.166)*Math.sin(Math.PI*i/16));
  const c=v(x,-.042,t);
  for(let i=0;i<16;i++){
    const a=at(i,-.074),b=at(i+1,-.074);
    tri(c,a,b,profile==='board'?cedar:profile==='mint'?patina:paint);
    quad(b,a,at(i,1.384),at(i+1,1.384),skin);
  }
  if(profile==='mint'){
    for(let j=0;j<15;j++){
      const p=at(j,-.147),q=at(j+1,-.147);
      rod(p,q,.088,patina,7);
    }
    B(x-r-.237,-.17,z-.208,x+r+.238,.199,z-.103,patina);
  }else{
    crest(x,t,r,m,skin);
    if(profile==='board'){
      panel(x-r+.031,x+r-.036,.026,z+.06,t-.102,cedar);
      for(const u of [x-.304,x+.274])rod(v(u,.013,z+.252),v(u,.008,z+.284),.036,iron,6);
    }else if(profile==='louvre')for(let j=0;j<8;j++)panel(x-r,x+r,.063,z+.54+j*.075,z+.583+j*.075,zinc);
  }
  B(x-r-.181,-.213,z-.158,x+r+.184,.148,z-.091,lead);
}
function mansard(w,fit,skin,window){
  const z=7.974,t=11.011,start=-.158,d=1.472;
  const [u,r,b,h,shape,frame,trim,panelMat]=window;
  const l=u-r*.5-.193,a=u+r*.5+.193;
  const point=(x,y)=>v(x,y,z+(t-z)*(y-start)/(d-start));
  const slate=(l,r,p,q)=>quad(point(l,p),point(r,p),point(r,q),point(l,q),skin);
  slate(0,l,start,d);
  slate(a,w,start,d);
  slate(l,a,start,.062);
  slate(l,a,1.136,d);
  for(const i of [-1,1]){
    // A sloping saddle fills each triangular valley beside the curved
    // cowl. Do not let the near glass show sky through the far flashing.
    const x=i<0?l:a;
    const lower=v(x,.152,h-.116),upper=point(x,1.136),mid=point(u,1.136);
    if(i<0)tri(lower,mid,upper,lead);else tri(lower,upper,mid,lead);
    const apex=v(u,.153,h+r/2+.182);
    if(i<0)tri(lower,apex,mid,lead);else tri(apex,lower,mid,lead);
  }
  for(let i=1;i<17;i++){
    const y=start+(d-start)*i/17;
    const p=x=>point(x,y).add(v(0,-.011,.007));
    const q=x=>point(x,y+.012).add(v(0,-.011,.007));
    for(const [j,k]of y>=.012&&y<1.232?[[0,l],[a,w]]:[[0,w]])quad(p(j),p(k),q(k),q(j),lead);
  }
  for(const x of [l,a])rod(point(x,-.104),point(x,1.161),.036,lead,5);
  B(.004,1.387,10.919,w-.011,1.623,11.178,lead);
  B(.011,1.331,11.092,w-.015,1.713,11.164,zinc);
  atticWindow(fit,...[u,r,b,h,shape,frame,trim,panelMat]);
}
function bracket(x,z,m){
  B(x-.117,-.098,z-.657,x+.113,.173,z-.137,m);
  B(x-.164,-.191,z-.503,x+.174,-.051,z-.107,m);
  B(x-.211,-.294,z-.298,x+.207,-.037,z-.053,m);
  for(const s of [-1,1]){
    rod(v(x+s*.17,-.188,z-.328),v(x+s*.212,-.188,z-.328),.095,m,8);
    rod(v(x+s*.196,-.188,z-.328),v(x+s*.228,-.188,z-.328),.054,lead,8);
  }
  B(x-.067,-.098,z-.734,x+.069,.051,z-.631,m);
}
function second(w,fit,m,openings,base,accent,skin,dormer){
  let prev=.002;
  for(const [x,r,z,t,detail]of openings){
    panel(prev,x-r,0,base,7.987,m);
    panel(x-r,x+r,0,base,z,m);
    panel(x-r,x+r,0,t,7.987,m);
    lowerSash(fit,x,r*2,z,t,lowFrame,lead,detail);
    hood(x,r+.061,t-.061,.108,accent,.079,.161,11);
    for(const u of [x-r-.048,x+r+.048])B(u-.059,-.067,t-.301,u+.057,.132,t+.134,accent);
    B(x-.064,-.132,t+.022,x+.069,.124,t+.284,accent);
    prev=x+r;
  }
  panel(prev,w,0,base,7.987,m);
  for(const [z,r,h]of [[7.548,.076,.116],[7.723,.118,.1],[7.844,.249,.138],[7.976,.312,.091]])
    B(-.018,-r,z,w+.031,.193,z+h,paint);
  B(.016,-.349,7.986,w-.007,.166,8.057,lead);
  B(-.021,-.223,base-.166,w+.013,.147,base+.109,paint);
  B(.013,-.246,base+.082,w-.027,.114,base+.151,lead);
  mansard(w,fit,skin,dormer);
}
function sealedShop(f,w){
  // The entrance had already been covered by the 2024 field photograph.
  fittedShop({...f,name:'',display:'empty'},w,2.749);
  B(.093,-.218,2.724,w-.137,.156,4.046,smoke);
  B(.229,-.239,2.819,w-.256,-.196,3.974,cedar);
  for(let i=0;i<6;i++)panel(.239+i*.665,.268+i*.665,-.248,2.831,3.958,clay);
  for(const z of [2.914,3.823])for(const x of [.29,w*.5,w-.381])rod(v(x,-.247,z),v(x,-.27,z),.031,zinc,6);
  for(const x of [.152,w-.219])B(x-.082,-.198,.159,x+.101,.047,2.897,paint);
  B(.197,-.028,.238,1.37,.137,2.781,lead);
  B(w-1.461,-.043,.233,w-.188,.117,2.786,smoke);
  panel(1.392,.2+w*.48,.042,.481,2.629,black);
}
function icWorld(f,w){
  fittedShop(f,w,2.813);
  B(.057,-.042,.138,w*.577,.052,2.753,paint);
  for(let z=.662;z<2.517;z+=.103)panel(.149,w*.533,-.063,z,z+.041,zinc);
  B(.021,-.203,2.769,w-.054,.08,3.996,black);
  B(.149,-.239,3.077,w-.133,-.118,3.859,cream);
  label('IC',.898,-.258,3.312,.544,.28,enamel.red);
  label('WORLD',w*.606,-.263,3.297,2.451,.347,enamel.navy);
  B(1.336,-.271,3.142,w-.923,-.236,3.207,smoke);
  B(w-.321,-.074,.207,w-.028,.639,2.974,paint);
}
function havana(f,w){
  fittedShop(f,w,2.707);
  B(.091,-.434,2.721,w-.05,.145,3.856,black);
  B(.122,-.473,2.764,w-.077,.124,2.838,paint);
  label('HAVANA',w*.413,-.471,3.156,2.584,.443,violet);
  label('LOUNGE',w*.818,-.478,3.098,.996,.152,ivory);
  const x=2.283;
  for(const dx of [-1,1]){
    const axis=v(.32,-dx*.947,0).unit();
    place(v(x+dx*.159,-.278,4.108),axis,()=>{
      B(-.317,-.072,0,.314,.079,3.386,lead);
      panel(-.278,.278,-.081,.039,3.337,black);
      for(const [j,k]of [...'HAVANA'].entries())label(k,0,-.092,2.783-j*.514,.319,.371,ruby);
    });
  }
  for(const z of [4.211,7.251])rod(v(x,-.571,z),v(x,.044,z),.041,iron,7);
  B(.141,.111,.554,w*.418,.143,2.627,purple);
  panel(.29,1.632,.092,.654,2.476,paint);
  for(const [u,t,r]of [[.618,1.227,.228],[1.018,1.997,.293],[1.167,1.343,.097]]){
    rod(v(u,.079,t),v(u,.067,t),r,brass,13);
    rod(v(u,.058,t),v(u,.042,t),r*.61,brown,13);
  }
}
const brown=new M(0x68381f,.312);
function taqueria(f,w){
  fittedShop(f,w,2.891);
  B(.077,-.209,2.829,w-.074,.107,3.992,black);
  label('EL PASTORCITO',w*.534,-.245,3.157,w-.722,.467,ruby);
  label('TAQUERIA',w*.536,-.243,3.727,1.72,.148,brass);
  rod(v(.368,-.246,3.72),v(.368,-.252,3.112),.194,ruby,8,.041);
  B(.131,-.016,1.974,1.23,.066,2.492,black);
  label('LA PARA',.681,-.043,2.128,.946,.134,ivory);
  B(3.016,2.014,1.284,4.137,2.896,1.376,ash);
  rod(v(3.543,2.366,1.348),v(3.543,2.366,2.481),.031,lead,7);
  for(let j=0;j<11;j++){
    const z=1.456+j*.072;
    rod(v(3.543,2.366,z),v(3.543,2.366,z+.067),.077+j*.019,j%3?clay:cedar,10);
  }
  B(3.051,1.981,2.486,4.031,2.941,2.684,zinc);
  B(3.426,2.114,2.677,3.721,2.54,3.151,lead);
}
function ac(x,z){
  B(x-.392,-.341,z,x+.371,.281,z+.403,ash);
  for(let j=0;j<6;j++)panel(x-.342,x+.142,-.356,z+.046+j*.055,z+.067+j*.055,iron);
  B(x+.174,-.36,z+.058,x+.342,-.329,z+.354,creamBrick);
  for(const u of [x-.302,x+.287])rod(v(u,-.233,z),v(u,.016,z-.223),.027,lead,5);
}
export function mansardFronts(){
  const build=(id,draw)=>{
    const f=fronts.find(q=>q.id===id&&q.s===-1);
    group('央街法式老商铺 · '+id+' Yonge Street');
    elevation(f.ring[0],f.ring[1],(w,fit)=>draw(f,w,fit));
  };
  build(538,(f,w,fit)=>{
    sealedShop(f,w);
    second(w,fit,smoke,[[1.256,.466,4.494,6.717,slats],[3.331,.458,4.508,6.738,studio]],
      4.05,ivoryTin,shingles,[2.389,1.202,8.265,9.661,'board',attic,ivoryTin,tin]);
    bracket(.194,7.961,ivoryTin);bracket(2.419,7.961,paint);
    B(.047,-.162,3.93,.306,.224,8.022,smoke);
    B(.023,.484,8.061,.221,2.262,10.841,smoke);
    ac(1.258,4.613);
  });
  build(540,(f,w,fit)=>{
    icWorld(f,w);
    second(w,fit,smoke,[[1.196,.434,4.527,6.71,slats],[3.328,.437,4.538,6.776,slats]],
      3.991,paint,shale,[2.143,1.254,8.22,9.653,'louvre',attic,tin,paint]);
    ac(1.203,6.327);ac(3.31,6.421);ac(3.401,7.739);
    bracket(4.365,7.924,paint);
    B(4.399,.841,7.968,w,1.628,11.351,clay);
    B(4.327,.761,11.342,w+.056,1.711,11.479,ash);
  });
  build(542,(f,w,fit)=>{
    havana(f,w);
    second(w,fit,tobacco,[[1.097,.49,4.648,6.801,slats],[3.426,.483,4.707,6.811,studio]],
      3.94,paint,shale,[2.306,1.189,8.243,9.741,'cowl',narrow,tin,paint]);
    bracket(.213,7.952,paint);bracket(w-.117,7.994,paint);
  });
  build(544,(f,w,fit)=>{
    taqueria(f,w);
    second(w,fit,oxide,[[1.09,.473,4.426,6.543,slats],[3.396,.451,4.51,6.552,slats]],
      4.027,creamBrick,shingles,[2.283,1.014,8.373,9.633,'mint',attic,patina,cream]);
    panel(1.884,2.927,-.013,4.126,7.327,patch);
    B(1.773,-.069,7.289,2.987,.118,7.406,oxide);
    for(const u of [1.069,3.441]){
      B(u-.329,.102,5.003,u+.319,.162,5.983,enamel.navy);
      for(let i=0;i<4;i++)panel(u-.231,u+.245,.083,5.162+i*.129,5.192+i*.129,cream);
    }
    B(w-.211,-.144,.17,w+.012,.331,8.08,red);
    B(w-.211,.721,8.069,w+.012,1.697,11.239,red);
    B(w-.264,.664,11.128,w+.061,1.751,11.303,ash);
  });
}
