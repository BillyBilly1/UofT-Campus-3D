// 564–568 Yonge. One pitched roof, three fire divisions, and a separate
// two-storey gallery at the back. The northern gable and shopfront are
// visible from the March 24 walk at 1098–1128 s. HCD appendix C, 123–125.
import { B,M,v,X,Y,Z,panel,place,span,quad,tri,rod,face,group,ash,cream,iron,zinc,
  lead,brass,oak,emitter,door } from '../../axis-north/fabric.js';
import { fronts } from '../../yonge-mid/plan.js';
import { label,enamel,ivory } from '../../yonge-mid/finishes.js';
import { roomLight,sash,elevation } from './assembly.js';
import { slats,studio } from './suites.js';
import {
  fittedShop,lowerSash,hood,chimney,rainPipe,light,glass,narrow,broad,shingles,tan,coal,
  charcoal,creamBrick,brownstone,back,
} from './st-luke-craft.js';
const milk=new M(0xd3ccc1,.0231),paint=new M(0x9e493e,.0231),yellow=new M(0xb4976a,.0231);
const red=new M(0x713436,.0231),navy=new M(0x152f65,.319),awning=new M(0xa41d31,.343);
const letters=new M(0xeeebdd,1.187),orange=new M(0xce4132,1.14),smoke=new M(0x312e2d,.351);
const gray=new M(0x6b5e54,.0216),walnut=new M(0x423a34,.0218),ink=new M(0x151718,.322);
const dormer=sash([],lead,[.685],[0,.141,.692]),transom=sash([.25,.5,.75],zinc,[.444]);
const sky=new M(0xb8b2a4,.37926),dado=new M(0x553735,.299);
const eave=7.644,ridge=10.923,slope=6.292;
// These awnings turn the corner at the traffic light. The side run has a
// second black Mars end panel above the last shop window.
function marsCanopy(w,side){
  const radius=.563,z=2.946,left=side?1.362:.151,right=side?w-1.656:w-1.081;
  for(const [a,b,mat]of [[0,left,ink],[left,right,awning],[right,w,ink]]){
    const p=(x,i)=>v(x,-.122-radius*Math.sin(i*Math.PI/14),z+radius*Math.cos(i*Math.PI/14));
    for(let j=0;j<7;j++)quad(p(a,j+1),p(b,j+1),p(b,j),p(a,j),mat);
    B(a,-.677,z-.201,b,.024,z+.029,mat);
    B(a,-.686,z-.197,b,-.598,z-.164,smoke);
    for(const x of [a,b]){
      const c=v(x,-.084,z);
      for(let j=0;j<7;j++)tri(c,p(x,j),p(x,j+1),mat);
    }
  }
  for(const x of side?[left*.493,(right+w)/2]:[(right+w)/2]){
    label('MARS',x,-.697,2.939,side?1.077:.962,side?.319:.281,cream,.171);
    label('MARS',x,-.712,2.956,side?1.022:.909,side?.291:.248,orange,.171);
  }
  const c=(left+right)*.5;
  if(side)label('Ultra Convenience',c,-.707,2.961,right-left-.34,.322,letters,.133);
  else{
    label('Ultra',c,-.69,3.134,1.775,.213,letters,.126);
    label('Convenience',c,-.704,2.829,2.984,.248,letters,.126);
  }
  B(.021,-.303,3.489,w,.09,3.996,navy);
  B(0,-.338,3.991,w+.023,.023,4.043,ink);
  if(side)label('UMING PHOTOGRAPHY',w*.493,-.324,3.613,w-.491,.305,letters,.081);
  else{
    const x=.723;
    rod(v(x,-.319,3.749),v(x,-.346,3.749),.172,letters,12);
    rod(v(x,-.331,3.749),v(x,-.361,3.749),.123,navy,12);
    for(const u of [-1,1])B(x+u*.238-.019,-.353,3.59,x+u*.238+.019,-.311,3.922,letters);
    B(x-.114,-.346,3.93,x+.084,-.313,3.958,letters);
    studioSign(1.423,-.333,3.554,.391);
  }
}
export function studioSign(x,y,z,size){
  // The traditional blue light box reads 有名相馆 above the English text.
  const strokes=[
    [[.04,.783,.961,.783],[.486,.982,.081,.449],[.29,.047,.29,.617,.81,.617,.81,.04,.672,.08],
      [.32,.43,.781,.43],[.32,.248,.787,.248]],
    [[.464,.98,.122,.62],[.328,.838,.829,.838,.602,.593,.069,.388],[.302,.69,.487,.548],
      [.313,.055,.313,.428,.843,.428,.843,.057,.313,.057]],
    [[.274,.983,.274,.031],[.063,.714,.472,.714],[.264,.699,.067,.29],[.286,.609,.461,.427],
      [.551,.029,.551,.876,.895,.876,.895,.031],[.558,.625,.875,.625],[.558,.362,.875,.362],[.558,.107,.875,.107]],
    [[.222,.973,.041,.601],[.146,.766,.388,.766,.327,.601],[.186,.51,.186,.082,.36,.218],
      [.561,.97,.672,.858],[.414,.672,.414,.827,.925,.827,.925,.684],[.489,.083,.489,.633,.848,.633,.848,.461,.489,.461],
      [.489,.324,.879,.324,.879,.114,.489,.114]],
  ];
  for(const [i,glyph]of strokes.entries())for(const path of glyph){
    const p=j=>v(x+size*(i*1.548+path[j]),y,z+size*path[j+1]);
    for(let j=2;j<path.length;j+=2)rod(p(j-2),p(j),.029*size,letters,5);
  }
  // The handle below the sign is only on the projecting western blade.
  if(size>.371){
    const gap=1.548*size;
    label('UMING',x+2.467+gap,-.351,3.674,.773,.113,letters);
  }
}
function georgianFront(f,w,fit){
  const id=f.id,m=id===564?creamBrick:id===566?milk:yellow;
  if(id===568){
    fittedShop({...f,openRight:true},w,2.775);
    B(.01,-.063,2.745,w,.41,4.111,dado);
    marsCanopy(w,false);
    B(.226,.087,1.796,1.314,.114,2.422,ink);
    label('BITCOIN',.756,.063,2.128,.945,.149,orange);
    label('ATM',.764,.061,1.911,.493,.154,ivory);
    for(const x of [3.801,4.192])B(x-.137,.14,.891,x+.113,.224,1.165,x<4?enamel.navy:cream);
  }else{
    fittedShop(f,w);
    if(id===564){
      B(.108,-.157,2.72,w-.063,.191,3.909,ink);
      B(.274,.167,1.649,.849,.183,2.357,navy);
      panel(.28,.83,.155,1.646,1.786,awning);
    }
    if(id===566)B(.028,-.139,2.622,w-.026,.135,3.727,smoke);
  }
  const z=id===568?4.073:id===566?3.641:3.824;
  const windows=id===566?[[w*.5,2.73,4.192,6.272]]:id===564?
    [[1.951,1.098,4.109,6.428],[4.144,1.099,4.109,6.428]]:
    [[1.492,.946,4.154,6.598],[3.497,.943,4.154,6.598]];
  let prev=0;
  for(const [x,d,b,t]of windows){
    const l=x-d/2,r=x+d/2;
    panel(prev,l,0,z,eave,m);
    panel(l,r,0,z,b,m);
    panel(l,r,0,t,eave,m);
    lowerSash(fit,x,d,b,t,id===566?broad:narrow,id===568?brownstone:gray,id===566?slats:studio);
    if(id!==566){
      hood(x,d/2+.018,t-.047,.09,m,.051,.184,11);
      for(const u of [l,r])B(u-.044,-.089,t-.23,u+.051,.002,t+.132,m);
    }
    prev=r;
  }
  panel(prev,w,0,z,eave,m);
  if(id===566){
    // Outline of the earlier sign under the surviving whitewash.
    for(const [u,a,t]of [[1.044,.651,.121],[1.833,.86,.094],[2.81,.216,.137],[3.129,.887,.085],[4.11,.147,.14]]){
      panel(u,u+a,-.008,6.511,6.511+t,paint);
      panel(u+.059,u+a*.84,-.005,6.694,6.753,paint);
    }
    for(const x of [1.742,2.706,3.789])rod(v(x,-.019,6.459),v(x-.052,-.028,6.843),.024,paint,5);
  }
  if(id===564){
    for(let z=3.987,i=0;z<7.378;z+=.31,i++)B(-.039,-.064,z,i%2?.369:.203,.099,z+.173,creamBrick);
    for(const z of [4.244,5.874,6.694])rod(v(.162,-.087,z),v(.162,-.226,z),.049,lead,7);
  }
  if(id===568){
    for(let j=0;j<14;j++)B(w-.262,-.043,4.044+.233*j,w+.015,.181,4.171+.233*j,yellow);
  }
  for(const [,j]of [[0,.098],[1,.177],[2,.273]])B(0,-j,eave-.27+j*.73,w,.126,eave-.19+j*.78,m);
  B(.017,-.291,eave-.032,w,.173,eave+.073,walnut);
  B(.031,-.33,eave+.044,w,.239,eave+.102,lead);
  for(let x=.153;x<w-.097;x+=.268)B(x-.09,-.173,eave-.264,x+.088,.067,eave-.159,m);
}
// Five northern windows and the small, central attic light are on the
// historic gable end. Their jambs align with the surviving first-storey
// window reveals, independently of the upper windows facing Yonge.
function northGable(w,fit){
  const y=7.727;
  const strip=(z,t,brick,lights)=>{
    let last=0;
    for(const [x,width,lo,hi,frame,detail]of lights){
      const l=x-width*.5,r=x+width*.5;
      panel(last,l,0,z,t,brick);
      panel(l,r,0,z,lo,brick);
      panel(l,r,0,hi,t,brick);
      lowerSash(fit,x,width,lo,hi,frame,gray,detail);
      last=r;
    }
    panel(last,w,0,z,t,brick);
  };
  strip(.131,3.766,red,[
    [1.014,1.098,.758,2.716,narrow,slats],[4.297,3.163,.672,2.722,broad,groceries],
    [8.141,1.149,.778,2.695,narrow,groceries],[10.724,1.19,.743,2.687,narrow,slats],
  ]);
  B(.016,-.057,.113,w,.164,.424,dado);
  B(.036,-.066,3.596,w,.141,3.778,red);
  B(.02,-.056,3.773,7.344,.297,4.19,smoke);
  marsCanopy(7.077,true);
  const glassAt=[1.683,3.959,6.281,8.573,10.914];
  strip(3.766,y,tan,glassAt.map((x,i)=>[x,.944,4.247,6.518,narrow,i===4?slats:studio]));
  for(const x of glassAt){
    B(x-.537,-.029,6.483,x+.541,.105,6.646,brownstone);
    B(x-.522,-.046,6.645,x+.521,.128,6.691,gray);
    for(const z of [4.82,5.947])B(x+.372,.081,z,x+.424,.19,z+.127,brass);
  }
  const l=w/2-.458,r=w/2+.458,t=9.602;
  const p=u=>v(u,0,y+(ridge-y)*(1-Math.abs(u*2/w-1)));
  for(const u of [l,r]){
    const x=u===l?0:w;
    const gableEnd=(a,b,c)=>u===l?tri(a,b,c,tan):tri(c,b,a,tan);
    gableEnd(v(x,0,y),v(u,0,y),p(u));
    gableEnd(p(u),v(u,0,t),v(w/2,0,ridge));
  }
  panel(l,r,0,y,7.949,tan);
  tri(v(l,0,t),v(r,0,t),v(w/2,0,ridge),tan);
  lowerSash(fit,w/2,.916,7.949,t,narrow,brownstone,slats);
  hood(w/2,.463,t-.021,.119,tan,.089,.246,13);
  B(w/2-.351,-.015,7.022,w/2+.324,.149,7.889,coal);
  B(w/2-.266,-.026,7.081,w/2+.284,.062,7.831,tan);
  for(const x of [0,w]){
    const a=p(x),b=p(w*.5),u=v(0,-.115,0);
    for(const t of [.034,.153]){
      const d=v(0,-.061,t);
      rod(a.add(d),b.add(d),.092,t>.1?ash:tan,5);
    }
    quad(a.add(u),b.add(u),b.add(v(0,.182,.129)),a.add(v(0,.182,.129)),zinc);
    B(x-.097,-.167,7.153,x+.111,.218,7.807,tan);
    B(x-.177,-.191,7.807,x+.138,.279,7.936,ash);
    for(let j=1;j<13;j++){
      const u=x+(w/2-x)*j/13,zz=p(u).z;
      B(u-.094,-.071,zz-.208,u+.096,.087,zz-.083,yellow);
    }
  }
  rainPipe(w-.288,.641,7.346,-.127,0,walnut);
}
function groceries(fine){
  panel(-.939,.633,1.077,.01,1.741,dado);
  B(-.959,.667,1.75,.962,1.138,1.831,ivory);
  for(const [j,ink]of [cream,enamel.navy,enamel.red,enamel.gold].entries()){
    const z=.207+j*.379;
    panel(-.917,.907,.751,z,z+.279,ink);
    panel(-.938,.948,.638,z-.019,z+.045,zinc);
    if(fine)for(let i=0;i<7;i++){
      const x=-.803+i*.271;
      B(x-.098,.663,z+.062,x+.102,.943,z+.279,ink);
      panel(x-.077,x+.055,.649,z+.167,z+.213,cream);
    }
  }
}
function tiledDormer(fit,u,w,flat,shade){
  const z=eave+.174,top=flat?8.963:9.434,a=u-w*.5,b=u+w*.5,thick=.128,y=.421;
  const at=(x,t)=>v(x,y,t);
  for(const x of [a,b]){
    const d=flat?3.186:3.589;
    const p=at(x,z),q=at(x,top),r=v(x,d,top+.072);
    if(x===a)tri(p,q,r,shingles);else tri(p,r,q,shingles);
    B(x-.082,y-.104,z-.111,x+.081,y+.222,top+.067,shade);
    for(let i=1;i<7;i++){
      const dy=i*(d-y)*.127;
      rod(v(x,y+dy,z+dy*.51),v(x,y+dy,top),.019,lead,5);
    }
  }
  roomLight(fit,a+thick,b-thick,z+.126,top-.133,{
    frame:flat?transom:dormer,depth:1.37,set:.115,glass:light,trim:shade,contents:flat?slats:studio,
    back:flat?back:sky,blind:flat?.104:1.291,
  },y);
  B(a-.097,y-.125,z-.094,b+.092,y+.262,z+.13,shade);
  B(a-.168,y-.187,z-.008,b+.165,y+.181,z+.069,lead);
  B(a-.074,y-.101,top-.173,b+.096,y+.118,top+.031,shade);
  if(flat){
    B(a-.177,y-.205,top-.011,b+.18,3.239,top+.117,lead);
    B(a-.122,y-.247,top-.045,b+.122,.579,top+.054,shade);
    return;
  }
  const apex=v(u,y-.006,top+.503);
  tri(at(a,top),at(b,top),apex,shade);
  for(const x of [a,b]){
    const l=v(x+(x<u?-.117:.117),y-.202,top+.057),m=v(u,y-.202,top+.595);
    const p=v(l.x,3.734,top+.102),q=v(m.x,4.711,top+.585);
    if(x===a)quad(l,m,q,p,shingles);else quad(m,l,p,q,shingles);
    rod(l,m,.078,lead,5);
    rod(l.add(v(0,.042,-.106)),m.add(v(0,.042,-.106)),.056,shade,4);
  }
}
function georgianRoof(){
  elevation([1552.514,-14.91],[1552.4,1.98],(w,fit)=>{
    const at=(x,y)=>v(x,y,eave+.083+(ridge-eave-.083)*(1-Math.abs(y-slope)/(slope+.285)));
    // Let each dormer penetrate the pitched slate. Its cheek walls run
    // directly from the milled bottom rail to the rear of the cowl.
    let last=0;
    for(const [u,wide,t]of [[3.143,1.694,3.733],[9.051,2.964,3.215],[14.832,1.616,3.733]]){
      const l=u-wide/2+.013,r=u+wide/2-.013;
      quad(at(last,-.285),at(l,-.285),at(l,slope),at(last,slope),shingles);
      quad(at(l,-.285),at(r,-.285),at(r,.422),at(l,.422),shingles);
      quad(at(l,t),at(r,t),at(r,slope),at(l,slope),shingles);
      const h=v(0,0,.044);
      rod(at(l,t).add(h),at(r,t).add(h),.052,zinc,5);
      for(const x of [l,r])rod(at(x,.287).add(h),at(x,t).add(h),.066,lead,5);
      last=r;
    }
    quad(at(last,-.285),at(w,-.285),at(w,slope),at(last,slope),shingles);
    quad(at(0,slope),at(w,slope),at(w,slope*2+.285),at(0,slope*2+.285),shingles);
    B(.027,slope-.131,ridge-.086,w-.047,slope+.134,ridge+.099,lead);
    for(let x=.097;x<w;x+=.931)B(x-.023,slope-.139,ridge-.049,x+.026,slope+.143,ridge+.123,zinc);
    B(0,slope*2-.014,eave-.107,w,slope*2+.283,eave+.142,smoke);
    const ends=[.133,6.337,11.819];
    for(const [i,x]of ends.entries()){
      const y=i===1?4.303:5.554;
      chimney(x,y,at(x,y).z-.366,.467,1.136,i===1?1.938:1.316,coal,1);
      for(const dir of [-1,1]){
        const a=at(x,slope),b=at(x,slope+(slope+.21)*dir);
        const brick=i===0?milk:i===2?coal:gray;
        rod(a.add(v(0,0,.126)),b.add(v(0,0,.126)),.192,brick,4);
        rod(a.add(v(0,0,.267)),b.add(v(0,0,.267)),.176,ash,4);
        rod(a.add(v(.172,0,.038)),b.add(v(.172,0,.038)),.075,lead,5);
      }
    }
    tiledDormer(fit,3.143,1.694,false,walnut);
    tiledDormer(fit,9.051,2.964,true,smoke);
    tiledDormer(fit,14.832,1.616,false,ink);
    const a=v(0,0,eave),b=v(0,2*slope,eave),p=v(0,slope,ridge);
    tri(a,p,b,creamBrick);
  });
}
export function georgianRow(){
  const list=fronts.filter(f=>f.s===-1&&[564,566,568].includes(f.id));
  for(const f of list){
    group('央街乔治式老店 · '+f.id+' Yonge Street');
    elevation(f.ring[0],f.ring[1],(w,fit)=>georgianFront(f,w,fit));
  }
  group('韦尔斯利西街山墙与屋脊 · Ultra Convenience and Uming Photography');
  elevation([1552.4,1.98],[1539.815,1.98],northGable);
  georgianRoof();
  // The west slope meets the single-storey kitchens. Only the rear upper
  // windows clear this low roof. They overlook the glazing of the annex.
  elevation([1539.815,-3.09],[1539.914,-14.91],(w,fit)=>{
    let x0=0;
    for(const x of [1.09,3.924,6.693,10.006]){
      panel(x0,x-.603,.018,4.439,eave,coal);
      panel(x-.603,x+.603,.018,4.439,5.212,coal);
      lowerSash(fit,x,1.206,5.212,6.931,broad,ash,slats,.018);
      panel(x-.603,x+.603,.018,6.931,eave,coal);
      hood(x,.609,6.929,.079,coal,.041,.132,11);
      x0=x+.603;
    }
    panel(x0,w,.018,4.439,eave,coal);
    rainPipe(5.532,4.739,7.671);
  });
}
