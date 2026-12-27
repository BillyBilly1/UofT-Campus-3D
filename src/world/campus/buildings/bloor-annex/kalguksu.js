// No.467. The BIA image shows a deep glass entry on the left. Local
// dimensions from the width of the lot. Menu artwork and seats estimated.
import {B,v,pair,Y,place,quad,rod,panel,glazing,zinc,lead,ash,oak,brass} from '../bloor/detail.js';
import {Wall} from '../design.js';
import {colour,metal,ebony,bone,bar,disc,loop,cool,lemon,maple,paints} from './shop-millwork.js';
import {typeLine as type} from './shop-type.js';
import {shell,counter,register} from './shop-room.js';
const indigo=colour(0x10192a,.39),letter=colour(0xd8eeff,1.88),coral=colour(0xd35a48,1.33);
const frame=new Wall(0,1);

// 명동교자 칼국수. Round-ended strokes are real rods on the face.
function syllables(x,y,z,scale){
  const line=(...p)=>{
    for(let i=2;i<p.length;i+=2)rod(v(x+p[i-2]*scale,y,z+p[i-1]*scale),v(x+p[i]*scale,y,z+p[i+1]*scale),.054*scale,letter,7);
  };
  const ring=()=>loop(x+.416*scale,y-.016,z+.186*scale,.215*scale,.092*scale,letter,20,.664);
  line(.071,.902,.418,.902,.418,.503,.071,.503,.071,.935);
  for(const a of [.774,.613])line(.452,a,.694,a);
  line(.702,.984,.702,.4);ring();x+=scale*.873;
  line(.675,.936,.136,.936,.136,.678,.681,.678);
  line(.41,.668,.41,.485);line(.023,.483,.794,.483);ring();x+=scale*.875;
  line(.107,.872,.704,.872,.674,.386);
  for(const u of [.252,.483])line(u,.538,u,.172);
  line(.024,.162,.803,.162);x+=scale*.865;
  line(.05,.829,.479,.829);line(.292,.813,.212,.528,.021,.241);line(.205,.546,.478,.267);
  line(.628,.98,.628,.058);line(.632,.528,.831,.528);x+=scale*1.085;
  line(.05,.915,.412,.915,.412,.536);line(.051,.707,.413,.707);
  line(.614,.994,.614,.467);line(.616,.729,.804,.729);
  line(.154,.397,.674,.397,.674,.237,.154,.237,.154,.061,.702,.061);x+=scale*.886;
  line(.137,.94,.675,.94,.661,.697);line(.029,.594,.782,.594);line(.407,.594,.407,.392);
  line(.135,.323,.664,.323,.664,.034);x+=scale*.868;
  line(.398,.94,.312,.733,.049,.537);line(.33,.76,.745,.538);
  line(.031,.355,.764,.355);line(.402,.35,.402,.046);
}
function mark(x,y,z,r){
  const p=(i)=>v(x+r*Math.cos(i*Math.PI/20),y,z+r*Math.sin(i*Math.PI/20)*.736);
  for(let i=20;i<40;i++)quad(v(x,y,z),p(i),p(i+1),v(x,y,z),i<26?coral:i<34?letter:cool);
  B(x-r*.273,y-.026,z-r*.846,x+r*.273,y+.019,z-r*.716,bone);
}
export function kalguksu(p){
  const {w,head:h,axis,d}=p;
  Object.assign(p,{sign:indigo,sash:lead,sashTint:0x464445,windows:[[1.643,w-.199,3]]});
  shell(p);
  for(const x of [.025,w-.137]){
    B(x,-.043,.138,x+.126,.282,h,ebony);
    for(let j=0;j<4;j++)B(x+.034*j,-.056,.194,x+.034*j+.021,.114,h,oak);
  }
  B(.134,.021,.178,.612,d+.072,h,oak);
  B(.614,.198,.227,.638,d,2.706,lead);
  B(.168,-.296,.134,1.643,d+.134,.248,ash);
  B(.166,-.319,.185,1.643,-.277,.247,metal);
  frame.doors(axis,d,.242,.978,2.317,0x51483c,1);
  frame.glass(.599,1.718,d,2.574,h,1,.041,0x62615d);
  B(1.693,.069,.222,1.736,d,h,zinc);
  quad(v(1.711,.072,.224),v(1.711,d,.224),v(1.711,d,h),v(1.711,.072,h),glazing(-7));
  frame.glass(1.704,w-.136,.094,.24,h,3,.024,0x888583);
  B(1.663,-.017,.133,w-.081,.343,.252,oak);
  // Main sign, independent side lightbox and bilingual subline.
  B(.012,-.219,h,w-.021,.107,p.h,indigo);
  syllables(1.214,-.269,h+.231,.418);
  mark(.623,-.276,h+.583,.417);
  type('MYEONGDONG',4.944,-.267,3.571,1.133,.108,letter,0,.049);
  type('GYOZA KALGUKSU',4.944,-.267,3.414,1.133,.114,letter,0,.049);
  type('KOREAN CUISINE',4.944,-.267,3.236,1.128,.086,coral,1,.049);
  B(.018,-.924,h+.052,.165,-.138,p.h-.017,indigo);
  for(const k of pair)place(v(.091+.084*k,-.569,3.594),Y.scale(k),()=>{
    loop(0,0,-.104,.263,.018,cool,18);
    mark(0,-.026,.009,.202);
    type('467',0,-.033,-.239,.276,.083,bone,1,.021);
  });
  const center=w-.836;
  B(center-.578,.195,.904,center+.578,.224,2.588,bone);
  const burgundy=colour(0x872b2b),ink=colour(0x3b2521);
  B(center-.548,.173,2.383,center+.547,.207,2.566,burgundy);
  type('MYEONGDONG',center,.149,2.474,.919,.093,bone,1,.018);
  for(let i=0;i<3;i++){
    const z=2.132-i*.413;
    B(center-.485,.151,z+.128,center+.493,.179,z+.191,burgundy);
    for(let j=0;j<3;j++){
      const x=center+(j-1)*.328;
      disc(x,.148,z+.019,.127,ink,15,.663);
      disc(x,.141,z+.029,.113,j===0?burgundy:j===1?lemon:bone,15,.593);
      for(let k=0;k<4;k++)disc(x+.052*Math.cos(k*1.571),.134,z+.033+.033*Math.sin(k*1.571),.023,paints[(k+i+j)%7],7);
      for(let k=0;k<2;k++)B(x-.116,.147,z-.146+k*.037,x+.076+k*.04,.178,z-.131+k*.037,ink);
    }
  }
  type('GYOZA  KALGUKSU',center,.161,1.016,.909,.07,burgundy,1,.02);
  B(w-.62,.652,.226,w-.091,5.618,.647,maple);
  B(w-.213,.652,.596,w-.074,5.713,1.296,oak);
  for(let j=0;j<4;j++){
    const y=1.025+j*1.178;
    B(w-1.348,y-.363,.934,w-.582,y+.362,1.012,bone);
    bar(w-.969,y,.191,.743,.044,metal);
    bar(w-1.774,y,.587,.105,.204,oak,12);
    for(const k of pair)rod(v(w-1.775+k*.207,y,.183),v(w-1.773+k*.139,y,.594),.017,lead,6);
    bar(w-.964,y,1.02,.096,.118,bone,9,.162);
    for(let t=0;t<4;t++)bar(w-1.025+(t%2)*.122,y+(t>=2?.067:-.067),1.11,.053,.059,paints[2],7,.017);
  }
  for(const x of [1.066,2.986,4.897])for(let j=0;j<6;j++)bar(x,.428+.9*j,h-.054,.076,.061,cool,9);
  counter(.32,2.52,3.816,1.013,maple,bone,'slat');register(.97,4.097,1.013);
  for(let j=0;j<3;j++){
    const x=.578+j*.834;
    B(x,5.972,1.416,x+.712,6.048,2.272,metal);
    panel(x+.062,x+.653,5.954,1.517,2.142,bone);
    disc(x+.36,5.917,1.916,.185,lemon,11);
    rod(v(x+.22,5.938,1.682),v(x+.504,5.938,1.682),.021,brass,5);
  }
}

// Two separate sliding sashes in the BIA photograph. Only the lower
// storey and a short pier are visible. The upper pair is inferred.
export function kalguksuWindows(w,z,h,m){
  const warm=colour(0xc9b2a1,.0218),paint=colour(0x826251,.0218),bronze=colour(0x59473e,.39),
    shade=colour(0x645256,.35),wall=colour(0x513d38,.37921);
  const a=.951,b=2.386,c=3.231,r=4.676;
  for(const [l,u]of [[0,a],[b,c],[r,w]])B(l,.001,z,u,.217,h,m);
  for(const [l,u]of [[a,b],[c,r]]){
    for(const [k,s,t]of [[0,z+.168,5.978],[1,6.887,h-.508]]){
      B(l,0,k?6.347:z,u,.246,s,m);
      B(l,0,t,u,.246,k?h:6.347,m);
      B(l-.127,-.132,s-.106,u+.118,.221,s+.017,bronze);
      B(l-.046,-.064,t,u+.048,.111,t+.103,paint);
      const mid=(l+u)/2;
      panel(l,u,.144,s,t,glazing(-7));
      for(const x of [l,u-.047])B(x,.016,s,x+.047,.188,t,paint);
      for(const x of [l+.055,u-.102])B(x,.057,s,x+.047,.165,t,warm);
      for(const q of [s,s+.625,t-.083])B(l+.037,.063,q,u-.031,.188,q+.057,warm);
      B(mid-.018,.093,s,mid+.018,.177,s+.631,warm);
      panel(l,u,1.432,s,t,wall);
      B(l,.182,s-.02,u,1.46,s,oak);
      B(l,.171,t,u,1.483,t+.065,ash);
      for(const x of [l,u-.027])B(x,.164,s,x+.027,1.467,t,bronze);
      for(let j=0;j<14;j++){
        const x=l+(u-l)*j/14,y=.313+j%2*.068;
        quad(v(x,y,s),v(x+(u-l)/14,.694-y,s),v(x+(u-l)/14,.694-y,t),v(x,y,t),j%2?shade:bronze);
      }
    }
  }
  for(const x of [.572,w-.309]){
    bar(x,-.067,z,h-z,.028,metal);
    for(let j=0;j<6;j++)B(x-.055,-.114,z+.23+j*.945,x+.047,.012,z+.26+j*.945,lead);
  }
  for(let i=0;i<7;i++)B(2.494,-.019,z+.237+i*.158,2.72,.014,z+.301+i*.158,i%2?paint:m);
  B(0,-.094,h-.119,w,.177,h+.038,bronze);
  B(0,-.149,h+.024,w,.249,h+.093,lead);
}
