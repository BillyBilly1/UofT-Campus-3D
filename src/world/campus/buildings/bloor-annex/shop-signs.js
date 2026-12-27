import {dukeSign} from './duke.js';
import {B,v,X,Y,Z,place,quad,panel,tri,rod,cream,zinc,ash,lead,brass,oak,pair,glazing} from '../bloor/detail.js';
import {typeLine as type} from './shop-type.js';
import {colour,metal,ebony,bone,pot,walnut,maple,lemon,wine,jade,luminous,cool,paints,bar,disc,globe,loop,frame} from './shop-millwork.js';

function blade(x,h,w,t,substrate,ink,label,font,shape='board'){
  for(const z of [h+t*.27,h-t*.27]){
    B(x-.089,-.253,z-.121,x+.089,.014,z+.119,metal);
    B(x-.036,-w-.13,z-.021,x+.036,-.129,z+.021,metal);
  }
  const y=-.177-w*.5;
  if(shape==='disc')rod(v(x-.097,y,h),v(x+.097,y,h),w*.51,substrate,28);
  else B(x-.094,y-.5*w,h-.5*t,x+.094,y+.5*w,h+.5*t,substrate);
  for(const side of pair)place(v(x+side*.103,y,h),Y.scale(side),()=>{
    if(shape==='disc')loop(0,0,0,w*.46,.021,ink,28);
    else frame(-w*.494,w*.494,-.012,-t*.491,t*.491,.022,lead,.025);
    if(shape==='stack'){
      for(const [i,c] of Array.from(label).entries())type(c,0,-.024,t*(.38-.76*i/(label.length-1)),w*.51,t*.087,ink,font,.023);
    }else type(label,0,-.028,0,w*.811,Math.min(t*.551,w/(label.length+.41)),ink,font,.027);
  });
}
function awning(a,b,z,cloth,edge,reach=1.019,legend='',bands=false){
  const y=-reach,drop=.367,t=z-drop;
  const n=bands?Math.ceil((b-a)/.336):Math.ceil((b-a)/1.178);
  for(let j=0;j<n;j++){
    const l=a+(b-a)*j/n,r=l+(b-a)/n,m=bands&&j%2?edge:cloth;
    quad(v(l,y,t),v(r,y,t),v(r,-.073,z),v(l,-.073,z),m);
    B(l,y,t-.181,r,y+.027,t,m);
    if(!bands)B(l,y-.005,t-.183,r,y+.038,t-.161,edge);
    if(j===0||j===n-1){
      const x=j?r:l;
      tri(v(x,y,t),v(x,-.061,t),v(x,-.061,z),m);
    }
    for(const x of j?[r]:[l,r]){
      rod(v(x,y,t-.01),v(x,-.064,z-.084),.013,zinc,5);
      if(!bands||j%4===0)rod(v(x,y,t-.014),v(x,-.064,z-.795),.017,lead,5);
    }
  }
  if(legend)type(legend,(a+b)/2,y-.012,t-.079,Math.min((b-a)*.64,2.39),.105,edge,1,.011);
}
function glamp(x,z,shape){
  B(x-.086,-.196,z-.19,x+.086,-.074,z+.089,lead);
  rod(v(x,-.183,z-.108),v(x,-.653,z+.053),.024,metal,7);
  rod(v(x,-.653,z+.053),v(x,-.854,z-.054),.025,metal,7);
  bar(x,-.854,z-.183,.146,.136,shape,10,.053);
  bar(x,-.854,z-.194,.014,.107,luminous,10);
}
function lantern(x,h,m,shape){
  rod(v(x,.042,h-.02),v(x,-.518,h-.02),.021,metal,6);
  bar(x,-.42,h-.221,.187,.01,ebony,4);
  const r=shape==='box'?.173:.141,n=shape==='box'?4:10;
  bar(x,-.42,h-.623,.399,r,m,n);
  for(const z of [h-.649,h-.244])bar(x,-.42,z,.049,r+.009,ebony,n);
  for(let j=0;j<5;j++)bar(x,-.42,h-.57+j*.063,.007,r+.004,shape==='box'?brass:wine,n);
  bar(x,-.42,h-.743,.102,.021,lemon,4,.033);
}
function panelStock(p,board,front){
  const {a,b,head:s,h,w,frame:finish,detail}=p;
  const wood=detail==='wood'||finish==='timber';
  B(a,-.097,s,b,.455,h,wood?walnut:board);
  B(a,front,s+.014,b,-.074,h-.032,board);
  B(a,front-.043,h-.057,b,.106,h-.008,finish==='brass'?brass:lead);
  B(a,front-.019,s,b,.218,s+.036,p.joinery?p.sash:zinc);
  for(const x of [a+.015,b-.034])B(x,front-.015,s+.027,x+.021,-.066,h-.034,metal);
  if(wood){
    for(let j=0;j<6;j++){
      const z=s+.031+j*(h-s-.082)/6;
      B(a+.027,front-.01,z,b-.027,front+.009,z+.009,walnut);
      if(finish==='timber')panel(a+.031,b-.031,front-.004,z+.009,z+(h-s-.105)/6,[pot,walnut,ash,board,maple,board][j]);
      for(const x of [a+.07,b-.07])disc(x,front-.012,z+.049,.009,lead,6);
    }
  }else if(['ivory','brick','stone','tile','alloy'].includes(finish)){
    const n=Math.max(2,Math.ceil(w/1.89));
    for(let i=1;i<n;i++){
      const x=a+w*i/n;
      B(x-.007,front-.003,s+.032,x+.006,front+.011,h-.051,lead);
    }
  }else if(p.joinery){
    for(const z of [s+.065,h-.096])B(a+.044,front-.042,z,b-.044,-.029,z+.027,board);
  }
}
function chinese(x,y,z,height,m,words){
  // Straight strokes for bilingual fascia panels.
  const paths={
    '越':['.07 .229 .41 .229','.227 .078 .227 .428','.04 .431 .438 .431','.23 .455 .23 .805','.247 .609 .401 .609','.128 .533 .11 .757 .041 .918','.115 .733 .277 .861 .544 .903 .965 .903','.936 .292 .487 .292 .487 .71 .615 .609','.65 .077 .706 .51 .774 .701 .887 .798 .934 .664','.797 .111 .886 .191','.894 .411 .791 .618 .617 .777'],
    '香':['.821 .074 .147 .16','.067 .27 .934 .27','.49 .151 .49 .52','.464 .268 .26 .421 .052 .493','.554 .267 .751 .413 .953 .476','.232 .936 .232 .565 .766 .565 .766 .936','.242 .723 .757 .723','.238 .896 .754 .896'],
    '苑':['.071 .183 .941 .183','.342 .06 .342 .291','.669 .058 .669 .294','.266 .311 .148 .504 .064 .569','.224 .434 .452 .434 .377 .672 .245 .83 .103 .937','.159 .582 .294 .706','.554 .391 .552 .814 .601 .893 .878 .894 .939 .75','.557 .39 .828 .39 .819 .626 .779 .682 .681 .655'],
    '和':['.14 .19 .5 .07','.08 .39 .56 .39','.315 .17 .315 .93','.29 .4 .07 .75','.31 .5 .5 .69','.6 .25 .93 .25 .93 .79 .6 .79 .6 .25'],
    '平':['.14 .14 .86 .14','.22 .247 .34 .459','.78 .247 .66 .459','.06 .58 .94 .58','.5 .14 .5 .95'],
    '饭':['.24 .06 .06 .4','.2 .222 .392 .222 .32 .36','.23 .34 .23 .88 .381 .72','.91 .078 .48 .164 .48 .618 .345 .92','.47 .349 .852 .349 .789 .63 .515 .92','.55 .377 .658 .661 .921 .907'],
    '店':['.47 .062 .569 .175','.94 .205 .169 .205 .169 .66 .076 .919','.55 .23 .55 .576','.55 .395 .907 .395','.32 .594 .844 .594 .844 .907 .32 .907 .32 .594'],
    '真':['.14 .17 .86 .17','.5 .078 .5 .311','.26 .719 .26 .315 .75 .315 .75 .719','.26 .438 .75 .438','.26 .563 .75 .563','.064 .73 .933 .73','.38 .774 .142 .914','.602 .774 .829 .914'],
    '有':['.05 .176 .928 .176','.447 .043 .34 .292 .083 .573','.32 .924 .32 .374 .803 .374 .803 .918 .654 .91','.32 .561 .802 .561','.32 .723 .802 .723'],
    '名':['.382 .07 .29 .213 .1 .36','.29 .211 .785 .211 .59 .446 .36 .567 .086 .659','.249 .317 .424 .462','.326 .59 .86 .59 .86 .91 .326 .91 .326 .59']
  };
  for(const [i,c] of Array.from(words).entries())for(const path of paths[c]){
    const values=path.split(' ').map(Number);
    const at=j=>v(x+height*(i+values[j]),y,z+height*(.5-values[j+1]));
    for(let j=2;j<values.length;j+=2)rod(at(j-2),at(j),height*.026,m,4);
  }
}
function stripes(p,y,z){
  const {a,b,h,w,head:s}=p;
  if(p.name==='7-ELEVEN'){
    for(let j=0;j<3;j++)B(a+.025,y-.01,s+.119+j*.144,b-.025,y+.026,s+.24+j*.144,[jade,wine,paints[1]][j]);
    const x=p.axis;
    B(x-.562,y-.068,z-.471,x+.562,y+.034,z+.471,jade);
    B(x-.462,y-.084,z-.411,x+.462,y-.053,z+.412,bone);
    type('7',x,y-.127,z+.028,.554,.629,wine,0,.042);
    panel(x-.401,x+.401,y-.136,z-.139,z+.016,bone);
    type('ELEVEN',x,y-.142,z-.057,.738,.132,jade,0,.007);
  }else if(p.name==='HERBS AND NUTRITION'){
    B(a+.024,y-.044,z-.224,b-.026,y+.006,z+.042,colour(0x65ac40));
    type(p.label,p.mid,y-.093,z+.176,w*.918,.574,luminous,2,.091,ash);
    awning(a+.052,b-.052,s+.252,wine,bone,.629,'Qi Natural Food');

  }
}
// 558. Same stacked illuminated face on both elevations, narrower on Bathurst.
export function pizzaOval(c,z,orange,factor=1){
  const edge=colour(0x88392a);
  for(const d of [-.897,.896])B(c+d*factor-.088,-.547,z-.267,c+d*factor+.088,-.156,z+.384,lead);
  const oval=(x,y,z,rx,rz,m)=>{
    for(let i=0;i<36;i++){
      const pt=(k,d)=>v(x+rx*Math.cos(k*Math.PI/18),d,z+rz*Math.sin(k*Math.PI/18));
      quad(pt(i,y),pt(i+1,y),pt(i+1,y+.204),pt(i,y+.204),edge);
    }
    disc(x,y,z,rx,m,36,rz/rx);
  };
  oval(c,-.643,z,1.664*factor,.569*factor,edge);
  disc(c,-.649,z,1.589*factor,orange,32,.326);
  oval(c,-.662,z+.474*factor,1.038*factor,.241*factor,jade);
  type('Hot & Fresh',c,-.699,z+.483*factor,1.617*factor,.185*factor,lemon,0,.035);
  type('pizza pizza',c,-.737,z+.026*factor,2.79*factor,.421*factor,luminous,0,.085,edge,0,-.044);
  type('Ontario’s Pizza',c,-.682,z-.346*factor,1.271*factor,.093*factor,bone,3,.032);
}
function pizzaFront(p){
  const {a,b,w,head:s,sign:orange,l,r}=p;
  const light=colour(0xff6822,1.046),back=colour(0xbd5d35),edge=colour(0x88392a);
  // The offset rectangular light box is below a separate projecting
  // oval. Retain the width of the plain orange field on its west side.
  B(a+.014,-.262,s,b-.023,.433,5.366,back);
  for(let j=0;j<=6;j++){
    const u=a+.031+j*(w-.072)/6;
    B(u-.007,-.277,s,u+.007,-.231,5.366,edge);
    for(const h of [s+.044,5.309])disc(u,-.282,h,.014,zinc,6);
  }
  B(a,-.337,5.32,b,.397,5.375,ebony);
  B(a+.032,-.367,s-.038,b-.021,.337,s+.041,metal);
  const u=a+.398*w,x=(u+b)/2;
  B(u,-.447,s+.001,b-.033,-.195,s+.963,orange);
  B(u+.036,-.457,s+.059,b-.061,-.437,s+.914,light);
  type('pizza pizza',x,-.544,s+.498,5.027,.745,luminous,0,.087,bone,0,-.038);
  pizzaOval(a+w*.725,4.398,orange);
  for(const t of [l-.129,r+.122]){
    B(t-.127,-.097,.173,t+.122,.186,s,back);
    B(t-.129,-.118,.236,t+.123,.12,1.226,bone);
    for(let j=0;j<4;j++){
      const z=.361+.241*j;
      quad(v(t-.121,-.123,z),v(t,-.123,z-.117),v(t+.118,-.123,z),v(t,-.123,z+.117),orange);
    }
  }
  const q=a+.398;
  // Printed menu placards and pie are modelled as separate surfaces.
  // No price is assigned using the out-of-date promotion in the photo.
  place(v(0,-.157),X,()=>{
    B(q,.041,1.316,q+2.064,.073,s-.113,wine);
    type('LARGE',q+.502,.015,2.407,.868,.217,bone,0,.027);
    type('PIZZA',q+.502,.015,2.122,.832,.218,bone,0,.027);
    type('HOT',q+.496,.015,1.794,.732,.259,lemon,0,.027);
    const t=q+1.531;
    disc(t,.024,2.067,.509,maple,22);
    disc(t,.019,2.067,.451,lemon,22);
    for(let j=0;j<12;j++){
      const radius=j<8?.368:.171,angle=j*Math.PI/(j<8?4:2);
      disc(t+radius*Math.cos(angle),.012,2.067+radius*Math.sin(angle),.064,wine,8);
    }
    disc(t+.253,.007,1.653,.209,jade,15);
    type('FRESH',t+.253,-.001,1.652,.318,.071,bone,1,.009);
    const lo=q+2.191,hi=l-.226;
    B(lo,.041,2.023,hi,.068,s-.12,bone);
    type('MEDIUM',(lo+hi)/2,.015,2.499,(hi-lo)*.881,.28,wine,0,.026);
    type('PEPPERONI PIZZA',(lo+hi)/2,.016,2.175,(hi-lo)*.838,.18,metal,1,.025);
    for(const u of [q+.046,q+2.011,lo+.15,hi-.103])bar(u,.057,s-.167,.225,.009,metal,4);
  });
}
export function fascia(p){
  const {a,b,head:s,h,w,no,mid:x,name,label,small,detail,font,axis,letter}=p;
  if(no===378){
    const red=colour(0xc6382d,1.248),orange=colour(0xf38342,1.341);
    B(a+.016,-.178,s-.139,b-.024,.109,h+.131,ebony);
    B(a+.041,-.191,s-.14,b-.039,-.168,s-.092,zinc);
    disc(a+.534,-.189,s+.316,.353,orange,24);
    disc(a+.534,-.206,s+.316,.273,luminous,24);
    B(a+.346,-.226,s+.304,a+.716,-.195,s+.316,red);
    type('VIETNAM LOVELY NOODLE',x+.392,-.264,s+.592,w-1.313,.323,orange,0,.067,ebony);
    chinese(x-.073,-.251,s+.184,.287,red,'越香苑');
    return;
  }
  if(no===558)return pizzaFront(p);
  if(no===564){
    // Mounted over the tiled spandrel. The clearance banners in the
    // later photo are not evidence of a May closing sale.
    const carmine=colour(0xaf2224,1.03);
    B(a,-.104,s,b,.146,h,bone);
    B(a,-.137,s,b,.043,s+.08,metal);
    B(x-2.505,-.201,3.973,x+2.505,.147,5.311,metal);
    B(x-2.457,-.226,4.019,x+2.457,-.153,5.257,carmine);
    type('PRICE WAR',x,-.268,4.945,4.526,.483,luminous,1,.034);
    type('ELECTRONICS   HOUSEWARE   LUGGAGE',x,-.251,4.547,4.533,.154,bone,1,.018);
    type('564 BLOOR ST WEST',x-1.023,-.249,4.273,2.404,.143,bone,0,.018);
    for(const k of pair){
      rod(v(x+k*2.43,-.143,5.386),v(x+k*2.627,-.67,5.363),.033,lead,6);
      B(x+k*2.627-.182,-.719,5.282,x+k*2.627+.172,-.56,5.486,ash);
      B(x+k*2.627-.144,-.704,5.254,x+k*2.627+.147,-.603,5.281,bone);
    }
    return;
  }
  if(no===454)return;
  if(no===553){
    const t=a+w*.475,orange=colour(0xee6620,1.109),berry=colour(0xad292a);
    B(a+.044,-.16,s,b-.042,.337,h,bone);
    type('Popeyes',t,-.371,s+.788,4.309,.712,orange,0,.226,walnut);
    const u=s+.223;
    B(t-1.974,-.238,u-.169,t+1.974,-.161,u+.161,berry);
    for(const k of pair)disc(t+k*1.974,-.243,u,.169,berry,16);
    type('LOUISIANA KITCHEN',t,-.302,u,3.684,.224,luminous,2,.069);
    for(let j=0;j<20;j++){
      const q=k=>v(b-.778+.511*Math.cos(k*Math.PI/10),-.387,s+.592+.511*Math.sin(k*Math.PI/10));
      quad(q(j),q(j+1),q(j+1).add(Y.scale(.243)),q(j).add(Y.scale(.243)),berry);
    }
    disc(b-.778,-.389,s+.592,.518,berry,24);
    disc(b-.778,-.395,s+.592,.397,orange,24);
    type('P',b-.778,-.464,s+.597,.416,.601,bone,1,.076);
    return;
  }
  if(no===524){
    const red=colour(0xeb3442,1.318);
    B(a+.012,-.242,s,b-.01,.378,h,ebony);
    B(a,-.264,s,b,-.24,s+.154,red);
    type('LLBO',b-.217,-.294,s+.173,.311,.071,bone,1,.028);
    type('the Fry',x+.53,-.354,s+.577,w*.616,.591,red,5,.107,bone,.166);
    disc(a+.732,-.291,s+.582,.452,red,24);
    disc(a+.732,-.298,s+.582,.417,ebony,24);
    type('the',a+.71,-.355,s+.675,.355,.139,red,5,.066);
    type('Fry',a+.736,-.355,s+.465,.53,.221,red,5,.066);
    return;
  }
  const z=(s+h)/2,span=h-s;
  const front=p.frame==='stone'?-.313:detail==='wood'?-.171:p.joinery?-.218:-.254;
  const y=front-.068;
  let slab=p.sign,ink=letter;
  if(name==='TIM HORTONS'&&no===526){slab=colour(0x865445,.0215);ink=colour(0xe33437,1.35);}
  if(detail==='green')slab=metal;
  if(detail==='drug'||detail==='dollar'||detail==='metro'||detail==='herbs')ink=luminous;
  if(name==='EL FURNITURE WAREHOUSE')slab=ebony;
  if(name==='FRESHII')slab=bone;
  if(name==='JERK KING'){ink=colour(0xa02821);slab=colour(0xf4b935,.025);}
  if(name==='VALUE VILLAGE BOUTIQUE')slab=colour(0xa24141);
  if(detail!=='pub')panelStock(p,slab,front);
  const relief=(word,xx,zz,width,ht,m=ink,index=font,slant=0,tracking=0)=>{
    type(word,xx,y,zz,width,ht,m,index,.069,slab===bone?lead:metal,slant,tracking);
  };
  const neo=(word,xx,zz,width,ht,m=ink,index=font)=>type(word,xx,y-.032,zz,width,ht,m,index,.098,metal);
  const square=(xx,zz,r,m)=>B(xx-r,front-.034,zz-r,xx+r,front+.013,zz+r,m);
  if(name==='DUKE BARBER SHOP')return dukeSign(p,front,z);
  if(name==='ZAAD'){
    const navy=colour(0x252348,.381),teal=colour(0x04766d,.41),c=a+w*.351;
    // Set the tile colours around an open octagon. The food illustrations
    // and garlands on this bay are inferred from the property photograph.
    for(let i=0;i<4;i++)for(let j=0;j<4;j++){
      if(i>0&&i<3&&j>0&&j<3)continue;
      const x=c+(i-1.5)*.186,h=z+(j-1.5)*.186;
      for(let t=0;t<4;t++){
        const q=k=>v(x+.083*Math.cos(k*Math.PI/2),y-.019,h+.083*Math.sin(k*Math.PI/2));
        tri(v(x,y-.019,h),q(t),q(t+1),[navy,teal,bone,teal][(t+i+j)%4]);
      }
    }
    for(const k of pair)rod(v(c+k*.08,y-.021,z+.06),v(c,y-.022,z-.115),.019,navy,4);
    disc(c,y-.03,z+.111,.037,teal,7);
    relief('Zaad',a+w*.552,z+.057,w*.248,.508,navy,4,.019);
    relief('TRADITIONS REINVENTED',a+w*.552,z-.274,1.959,.069,navy,1);
    const [[u,t,n]]=p.windows;
    for(const j of [0,1,3,4]){
      const x=u+(t-u)*(j+.5)/n;
      bar(x,.717,2.294,s-2.277,.009,metal);
      bar(x,.717,2.223,.086,.044,brass,7);
      globe(x,.717,2.139,.092,colour(0xffb74d,1.568),9,1.336);
      const h=j%2?1.144:1.435;
      panel(x-.379,x+.379,.089,h-.493,h+.482,navy);
      type(j%2?'WRAPS':'PLATES',x,.073,h+.354,.602,.099,bone,1,.012);
      disc(x,.077,h-.058,.288,bone,20,.795);
      for(let k=0;k<16;k++){
        const t=k*.889,r=k<9?.178:.083;
        disc(x+r*Math.cos(t),.072-k*.001,h-.071+r*.694*Math.sin(t),.059,[olivePaint,lemon,pot,walnut,jade,wine][k%6],8,.806);
      }
      for(let k=0;k<2;k++)panel(x-.221,x+.21-k*.071,.072,h-.372+k*.032,h-.365+k*.032,cream);
    }
    // The vertical return sign is fixed at the west end of the white fascia.
    for(const h of [4.274,6.489])B(a+.093,-.459,h,a+.171,.045,h+.083,lead);
    B(a+.083,-.713,3.984,a+.179,-.123,6.833,bone);
    for(const dir of pair)place(v(a+.132+dir*.051,-.418),Y.scale(dir),()=>{
      for(let i=0;i<4;i++)type('Zaad'[i],0,-.023,6.237-i*.511,.284,.368,navy,4,.026);
    });
    return;
  }
  if(name==='FREEDOM MOBILE'){
    // The second illuminated face is angled towards Spadina.
    const c=a+w*.35;
    relief('Freedom',c,z-.031,w*.556,.207,bone,1);
    relief('mobile',c+.434,z-.219,.694,.126,metal,1);
    for(let i=-1;i<=1;i++)rod(v(c,y,z+.087),v(c+.122*i,y,z+.34-.072*Math.abs(i)),.061,i===0?paints[10]:paints[0],6,.011);
    place(v(a+w*.683,front-.017),v(.899,-.438),()=>{
      B(0,-.037,s+.011,w*.312,.047,h-.029,slab);
      type('Freedom',w*.156,-.067,z,.899,.112,bone,1,.031);
      type('mobile',w*.173,-.067,z-.156,.469,.067,metal,1,.031);
    });
    return;
  }
  if(no===493){
    B(a+.072,front-.098,s+.201,b-.092,.067,h+.405,slab);
    type('MONKEY SUSHI',x+.264,front-.172,z+.316,w*.776,.432,bone,0,.075,metal,.162);
    disc(a+.57,front-.106,z+.296,.327,lemon);
    type('M',a+.57,front-.141,z+.298,.309,.361,ebony,4,.041);
    B(a+.129,front-.074,s-.134,b-.139,-.117,s+.168,wine);
    B(a+.129,front-.074,s-.386,b-.139,-.117,s-.136,bone);
    type('ALL YOU CAN EAT',x,front-.122,s+.011,w*.708,.198,bone,1,.048);
    for(const t of [a+.107,b-.102])B(t-.027,front-.1,s-.401,t+.027,.162,h+.47,metal);
    loop(x,.094,2.066,.299,.016,colour(0xf34e41,1.433),24,.492);
    type('OPEN',x,.071,2.071,.411,.131,luminous,1,.022);
  }else if(no===495){
    relief('SOUVLAKI',a+w*.351,z+.136,w*.538,.397,colour(0x244575),0,.125);
    B(b-2.132,front-.027,z-.026,b-.394,front+.035,z+.317,colour(0x294b7d));
    relief('PLACE',b-1.256,z+.141,1.229,.216,bone,3);
    relief('Greek Authentic Cuisine',x,z-.267,w*.692,.19,colour(0x215287),1,.115);
    blade(b-.134,h-.539,.589,.59,bone,navyInk,'S',0,'disc');
  }else if(no===499&&name==='420 ZONE'){
    relief('420  Zone',x,z+.01,w*.627,.295,colour(0xdb7779),4);
    B(a+.027,front-.034,s+.014,b-.027,front+.008,s+.146,olivePaint);
    for(const u of [a+.311,b-.316])for(let j=-2;j<=2;j++)
      rod(v(u,y,z-.157),v(u+.089*j,y,z+.146-.046*Math.abs(j)),.039,olivePaint,5,.006);
  }else if(no===480){
    repairSign(p,front,z);
  }else if(no===482){
    sushiSign(p,front,z);
  }else if(name==='7-ELEVEN'||no===572)stripes(p,front,z);
  else if(detail==='metro'){
    // Across the projected sand-coloured precast edge. The lower-case
    // word is deliberately left of the recessed exit. Old 24h sign omitted.
    const m=colour(0xe1222b,1.37),x=a+.426*w;
    for(const zz of [s+.297,h-.385])B(a+.018,front-.015,zz,b-.016,front+.025,zz+.025,ash);
    for(const zz of [z-.221,z+.426])B(x-4.812,front-.121,zz,x+4.939,front+.094,zz+.085,lead);
    type(label,x,front-.347,z+.049,10.25,1.892,m,0,.301,wine,.141,-.041);
    for(const u of [a+.662,b-.68]){
      B(u-.223,front-.021,s-.09,u+.227,front+.161,h-.076,slab);
      B(u-.259,front-.052,s-.13,u+.257,.417,s+.016,zinc);
    }
  }else if(detail==='drug'){
    const c=a+7.89;
    B(a,-.669,s-.214,a+15.37,.1,h+.652,slab);
    B(a,-.688,s-.287,a+15.36,-.287,s-.191,metal);
    B(a,-.682,h+.601,a+15.378,.119,h+.736,zinc);
    type(label,c,-.787,z+.581,5.912,.633,luminous,0,.121);
    type(small,c,-.787,z-.041,5.915,.539,luminous,0,.121);
    const px=a+2.607;
    square(px,z,.35,slab);
    disc(px,-.693,z+.254,.73,bone,26);
    loop(px,-.714,z+.254,.649,.079,slab,24);
    // Mortar and pestle in a roundel.
    rod(v(px+.024,-.754,z+.323),v(px+.276,-.754,z+.696),.069,slab,7);
    for(let j=0;j<15;j++){
      const at=i=>v(px+.425*Math.cos(i*Math.PI/15),-.769,z+.293-.325*Math.sin(i*Math.PI/15));
      tri(v(px,-.769,z+.293),at(j+1),at(j),slab);
    }
    B(px-.452,-.791,z+.292,px+.452,-.773,z+.365,slab);
    B(px-.238,-.786,z-.148,px+.238,-.723,z-.059,slab);
    B(px-.068,-.778,z-.089,px+.068,-.717,z+.039,slab);
    type('PHARMACY',a+28.65,y,z,4.489,.438,luminous,1,.071);
    type('BEAUTY',a+41.18,y,z,4.067,.391,luminous,2,.071,ebony,0,.269);
  }else if(detail==='dollar'){
    const radius=.517;
    disc(x+5.346,y,z,radius,lemon,32);
    disc(x+5.346,y-.009,z,radius-.068,jade,32);
    type('$',x+5.25,y-.039,z-.154,.191,.257,lemon,0,.03);
    type('1',x+5.443,y-.046,z+.074,.238,.604,lemon,0,.042);
    relief('DOLLARAMA',x-.116,z,9.402,.745,colour(0xffdd3a,1.32),0);
    B(a+.018,front-.018,s,b-.018,front+.08,s+.037,jade);
    for(const u of [a+.768,a+3.659,b-3.742,b-.857]){
      rod(v(u,front-.017,h-.078),v(u,front-.416,h-.041),.017,metal,7);
      rod(v(u,front-.416,h-.041),v(u,front-.502,h-.137),.022,metal,7,.072);
      rod(v(u,front-.502,h-.137),v(u,front-.505,h-.149),.055,luminous,7);
    }
  }else if(detail==='bmv'){
    B(x-.489,-.417,3.727,x+.489,.093,10.152,luminous);
    for(const [i,c] of Array.from('BMV BOOKS').entries())if(c!==' ')
      type(c,x,-.483,9.756-i*.692,.587,.531,wine,0,.066,wine);
    for(const u of [x-.534,x+.534])B(u-.046,-.44,3.683,u+.046,.12,10.181,zinc);
    B(x-.568,-.44,3.676,x+.568,.036,3.748,lead);
    for(let i=0;i<5;i++)B(a+w*(i+.5)/5-.24,-.427,h+.02,a+w*(i+.5)/5+.24,.05,h+.164,lead);
    const blue=colour(0x2262a0,.0213),glow=colour(0xc91e15,1.53);
    for(const u of [a+.196,x,b-.197])B(u-.103,-.163,.178,u+.103,.094,3.464,blue);
    for(const [l,r]of [[a+.236,p.l-.016],[p.r+.034,x-.059],[x+.068,b-.223]]){
      B(l,-.142,.166,r,.126,.612,blue);
      B(l,-.173,.601,r,.138,.662,metal);
      B(l,-.159,.179,r,.037,.207,ebony);
      const words=l>x?'WE BUY BOOKS, CDS AND DVDS':r<x&&l<p.axis?'WE BUY':'AND DVDS';
      const mid=l<p.axis?(l+r+.334)*.5:(l+r)*.5;
      type(words,mid,-.165,.416,l>x?r-l-.344:r-l-(l<p.axis?.659:.417),l>x?.136:.152,bone,0,.019);
    }
    // Four downlights on steel arms anchored between the lower windows.
    // Retain the seam caps on the fascia behind the lamps.
    for(const u of [a+2.354,a+4.706,b-4.701,b-2.352]){
      B(u-.126,-.241,3.679,u+.126,.017,3.941,zinc);
      B(u-.049,-.802,3.743,u+.049,-.213,3.834,metal);
      rod(v(u,-.219,3.903),v(u,-.619,3.811),.022,zinc,6);
      B(u-.251,-1.024,3.703,u+.251,-.593,3.814,lead);
      B(u-.222,-.989,3.684,u+.222,-.653,3.703,luminous);
    }
    const alu=colour(0xdde0da,.418),paper=colour(0xf5ebd2,.02);
    for(const dx of [-.899,0,.899]){
      const u=p.axis+dx;
      B(u-.034,.635,.237,u+.034,.674,2.367,alu);
    }
    B(p.axis-.987,.629,2.318,p.axis+.987,.674,2.398,alu);
    for(const [dx,z0,w0,h0,pigment,n]of [[-.61,1.328,.215,.275,paper,6],[.502,1.726,.246,.373,paper,8],[.522,1.289,.214,.178,lemon,4],[.184,1.971,.216,.144,bone,3]]){
      const u=p.axis+dx;
      B(u-w0/2,.608,z0-h0/2,u+w0/2,.625,z0+h0/2,pigment);
      for(let i=0;i<n;i++){
        const t=z0+h0*.345-i*h0*.697/(n-1);
        B(u-w0*.409,.601,t-.006,u+w0*(i===n-1?.194:.396),.61,t+.006,i?ebony:wine);
      }
    }
    for(const [j,label]of ['BOOKS','MUSIC','VIDEOS'].entries()){
      const z=2.119-j*.284;
      B(b-1.501,.013,z-.142,b-.479,.066,z+.142,ebony);
      type(label,b-.99,-.023,z,.897,.187,glow,0,.018,glow);
    }
    panel(p.axis-.884,p.axis-.139,.64,1.674,1.963,ebony);
    type('OPEN',p.axis-.509,.623,1.814,.661,.186,glow,1,.009,glow);
    B(a+.057,-.312,.173,a+.524,-.128,.989,zinc);
    B(a+.093,-.331,.229,a+.487,-.299,.921,metal);
    disc(a+.289,-.358,.756,.115,wine,14);
  }else if(detail==='green'){
    for(const [word,u,z0] of [['slanted',b-1.771,z+.122],['door',b-1.612,z-.204]]){
      [...word].forEach((c,j)=>{
        const d=j-(word.length-1)/2;
        relief(c,u+.156*d,z0+d*.078,.142,.191,bone,1,.074);
      });
    }
    rod(v(b-1.456,y,z+.472),v(b-.994,y,z-.427),.018,bone,5);
  }else if(detail==='zigzag'){
    for(const d of pair)for(let j=0;j<3;j++){
      const u=x+d*(w*.49-j*.169),q=x+d*(w*.411-j*.169);
      for(const e of pair)rod(v(q,y,z),v(u,y,z+.371*e),.079,[lemon,paints[8],paints[10]][j],4);
    }
    relief(label,x,z+.046,w*.522,.286,ebony,1,.08);
    relief(small,x+.521,z-.176,1.243,.119,ebony,0);
  }else if(detail==='seekers'){
    relief(label,x,z,w*.91,.535,colour(0x2169ab),0);
  }else if(name==='THUNDERSTRUCK BOOKS'){
    const c=x-.129,bolt=colour(0xf04399,1.39);
    tri(v(c+.848,y+.007,z+.491),v(c-.29,y+.007,z+.489),v(c-.623,y+.007,z-.036),bolt);
    tri(v(c-.622,y+.007,z+.084),v(c+.453,y+.007,z+.101),v(c-.569,y+.007,z-.522),bolt);
    neo('THUNDER',c-.449,z+.292,2.133,.26,luminous,0);
    neo('STRUCK',c+.455,z-.026,1.864,.263,luminous,0);
    neo('BOOKS',c+.67,z-.326,1.209,.205,luminous,0);
    blade(a+.229,h+.216,1.17,.765,p.sign,luminous,'BOOKS',0);
  }else if(no===400){
    const gold=colour(0xf5dc9e,1.33);
    B(a+.67,front-.083,z-.26,b-.67,.029,z+.265,gold);
    frame(a+.68,b-.68,front-.119,z-.251,z+.253,.021,metal);
    type(label,x,front-.134,z,w*.558,.235,ebony,1,.05,ebony,0,.141);
    for(const d of pair){
      const u=x+d*w*.337;
      for(const j of pair)loop(u+j*.084,front-.14,z+.026*j,.084,.012,metal,10);
    }
    for(const u of [a+.712,x,b-.712])glamp(u,h+.061,ebony);
  }else if(no===410){
    relief(label,x,z+.084,w*.898,.488,luminous,1,.106,.151);
    for(const [i,text] of ['THE ANNEX','EAT + DRINK'].entries())
      relief(text,a+w*(.291+.418*i),z-.331,1.376,.143,bone,1,.135);
    for(let j=0;j<57;j++){
      const u=a+.51+j*(w-1.02)/56;
      disc(u,y-.013,z+.307,.026,luminous,7);
    }
    blade(a+.19,h+.374,1.417,.571,ebony,bone,'WAREHOUSE',1);
  }else if(no===424){
    relief('CÔNG',a+1.31,z+.033,2.023,.528,luminous,0);
    disc(a+1.115,y,z-.288,.039,luminous,8);
    relief('CÀPHÊ',x+.67,z-.042,1.415,.3,luminous,1);
    relief('424 BLOOR',b-.567,z-.277,.942,.114,luminous,1);
  }else if(no===412){
    const u=x+1.261;
    for(const [i,label]of ['CURBSIDE','CYCLE'].entries())relief(label,u+(i?1.005:-1.315),z,i?1.18:1.793,.308,luminous,1);
    for(const z0 of [s+.018,h-.041])B(a+.022,front-.027,z0,b-.022,.101,z0+.024,bone);
    B(a+.029,front-.093,s-.169,b-.029,.198,s,ebony);
    type('412 BLOOR ST W',a+.943,front-.023,z+.013,1.243,.132,bone,1,.023,metal);
    disc(u,y,z,.263,luminous);disc(u,y-.007,z,.248,jade);
    for(const d of pair)loop(u+d*.086,y-.022,z-.018,.058,.012,bone,12);
    for(const [x1,z1,x2,z2] of [[-.086,-.018,.004,-.034],[.004,-.034,-.035,.061],[-.035,.061,-.086,-.018],[-.035,.061,.052,.061],[.052,.061,.004,-.034],[.086,-.018,.029,.126],[-.014,-.096,-.014,-.162]])
      rod(v(u+x1,y-.033,z+z1),v(u+x2,y-.033,z+z2),.009,bone,5);
    tri(v(u-.06,y-.033,z-.148),v(u-.014,y-.033,z-.208),v(u+.032,y-.033,z-.148),bone);
  }else if(no===463){
    // The neighbouring restaurant photograph shows the western end
    // of this light box. The width of the unseen lettering is estimated.
    const face=colour(0x365992,1.058),year=colour(0xb2c9e6,1.28);
    B(a+.042,front-.041,s+.067,b-.044,front-.003,h-.043,face);
    for(const t of [s+.047,h-.052])B(a+.021,front-.061,t,b-.022,front+.047,t+.03,zinc);
    for(const t of [a+.051,b-1.19,b-.069])B(t-.017,front-.05,s+.052,t+.017,front+.036,h-.036,lead);
    for(const [word,at]of [['SINCE',.166],['1954',-.168]])
      type(word,b-.627,y-.041,z+at,.759,.211,year,3,.035,metal);
    type('KNOB HILL',x-.532,y-.047,z+.126,3.663,.363,bone,1,.059,metal);
    type('CLEANERS',x-.532,y-.048,z-.219,2.675,.189,bone,1,.059,metal);
  }else if(no===522){
    // Jerk King at Loretto Lane. The 522 photo shows two lines and
    // a different fascia from the other Bloor branch at Dufferin.
    relief(label,a+w*.501,z+.104,w*.859,.499,ink,1);
    relief(small,a+w*.303,z-.265,2.645,.134,ebony,1);
    relief('647-352-0300',b-1.045,z-.267,1.659,.161,ebony,1);
    for(const t of [s+.017,h-.041])B(a+.006,front-.037,t,b-.009,front+.066,t+.026,metal);
  }else if(no===515){
    panel(a+.111,x+.139,front-.012,s+.133,h-.131,cream);
    chinese(a+.33,y,z,.482,wine,'和平饭店');
    relief(label,x+1.341,z+.131,1.815,.218,bone,4);
    relief(small,x+1.341,z-.128,1.938,.194,bone,3);
    blade(b-.113,h+.083,.841,.612,wine,cream,'PEACEFUL',1);
  }else if(no===513){
    for(const [i,t]of [label,small].entries())relief(t,x,z+.183-.386*i,1.226,.325,luminous,0);
    blade(a+.19,h+.123,.812,.741,walnut,luminous,'BKK',0);
  }else if(detail==='scotty'){
    relief('scotty',a+.288*w,z+.062,w*.413,.397,colour(0xff912d,1.36),1);
    relief('bons',a+.687*w,z+.087,w*.367,.349,luminous,1);
    relief(small,x,z-.239,w*.677,.113,luminous,1,0,.121);
  }else if(no===384){
    const u=a+3.137;
    B(u-2.211,y+.029,z-.422,u+2.211,.068,z+.413,ebony);
    relief(label,u,z+.091,3.654,.456,luminous,0,0,.071);
    relief(small,u,z-.267,1.731,.211,bone,5);
    blade(b-.326,h+.437,1.191,1.04,ebony,paints[5],'Tacos',5);
  }else if(no===374){
    for(const [u,t]of [[a+.281,p.l-.186],[p.r+.184,b-.247]]){
      for(const [i,word]of ['The','RUNNERS','SHOP'].entries())
        type(word,(u+t)/2-(i?0:.31),.105,2.113-.241*i,(t-u)*[.237,.774,.534][i],[.151,.164,.177][i],bone,i===0?5:1,.008);
    }
    relief(label,x,z,w*.39,.202,bone,2);
  }else if(no===519){
    const m=lead;
    disc(a+.602,y+.011,z,.331,bone,26);loop(a+.602,y-.019,z,.308,.024,m,26);
    neo('M',a+.602,z,.296,.279,m,2);
    relief(label,x+.357,z+.063,w*.608,.253,m,1);
    relief(small,x+.366,z-.183,1.673,.123,m,2,0,.4);
    blade(b-.141,h-.39,.747,.75,bone,m,'M',2,'disc');
  }else if(no===551){
    const orange=colour(0xeb6a25,1.345),u=a+.765;
    relief(label,x+.239,z+.119,w*.613,.42,luminous,1);
    relief(small,x+.218,z-.226,2.344,.146,orange,1);
    for(let j=0;j<3;j++)B(u-.249+j*.071,y,z+.259-j*.17,u+.281-j*.048,front,z+.337-j*.17,orange);
    rod(v(u-.283,y,z+.292),v(u-.062,y,z-.21),.049,orange,4);
  }else if(no===563){
    const u=a+w*.285;
    disc(u,y+.017,z,.428,brass,27);
    disc(u,y+.012,z,.275,lead,27);
    for(let j=0;j<14;j++){
      const t=j*.4488;
      rod(v(u+.286*Math.cos(t),y+.011,z+.287*Math.sin(t)),v(u+.412*Math.cos(t+.097),y+.011,z+.409*Math.sin(t+.097)),.012,lemon,4);
    }
    neo(label,a+w*.394,z,w*.69,.487,ink,5);
  }else if(no===580){
    relief('VILLAGE MARKET',x,z,7.945,.544,lemon,1,0,.071);
    awning(a+.177,b-.183,s+.04,jade,cream,1.217);
    for(const u of [a+.302,p.l-.111,p.r+.106,b-.321]){
      bar(u,-1.054,.184,s-.588,.029,jade,6);
      rod(v(u,-1.051,s-.61),v(u,-.061,s-.34),.016,metal,6);
    }
    for(let i=0;i<8;i++)glamp(a+(i+.5)*w/8,h+.137,jade);
  }else if(no===535||no===532||no===574||name==='BMO'){
    const u=x+(no===574?1.493:-1.162);
    if(no===574){
      square(u,z,.423,colour(0x36a344));relief('TD',u,z,.598,.482,luminous,0);
    }else if(no===532){
      relief('CIBC',x-.604,z,2.402,.548,luminous,1);
      for(const d of pair)for(const e of pair)
        rod(v(x+1.579+.336*d,y,z),v(x+1.579,y,z+.329*e),.099,luminous,4);
    }else if(name==='BMO'){
      relief('BMO',x-.513,z,2.291,.583,luminous,4);
      disc(x+1.456,y,z,.415,wine,22);
      type('M',x+1.456,y-.033,z,.544,.307,luminous,1,.031);
    }else relief(label,x,z,w*.68,.484,luminous,0);
  }else if(detail==='pub'){
    B(a+.051,-.236,s,b-.056,.281,h,colour(0xb68b6c,.0212));
    for(const u of [a+.72,b-.721]){
      B(u-.377,-.167,.234,u+.377,.124,5.031,colour(0xbb8b70,.0216));
      for(let j=0;j<11;j++)B(u-.381,-.221,.314+j*.427,u+.381,.014,.334+j*.427,colour(0x976b55));
      globe(u,-.41,3.691,.142,luminous,10);
      bar(u,-.39,3.36,.219,.034,ebony);
    }
  }else if(no===481){
    relief(label,x-.946,z,6.401,.518,bone,1);
    relief('boutique',x+3.716,z-.053,2.471,.441,bone,5);
    for(const u of [a+1.217,b-1.227])glamp(u,h+.094,lead);
  }else if(no===555){
    relief(label,a+w*.293,z,2.605,.409,colour(0x1486ad,1.21),2);
    relief(small,a+w*.692,z,3.591,.249,bone,2);
  }else if(detail==='bulk'){
    relief(label,x,z,6.038,.618,lemon,0,.046,-.046);

  }else if(detail==='oval'){
    for(const [j,m] of [ebony,lemon,bone].entries())
      disc(x,y+.041-.011*j,z,1.126-j*.064,m,24,.416);
    neo(label,x,z,1.518,.382,walnut,0);
  }else if(no===366){
    relief(label,x-.624,z,w*.475,.343,luminous,0);
    chinese(b-1.693,y,z,.432,bone,'真有名');
  }else if(no===415){
    const c=b-1.821;
    B(a+.44,-.314,s-.011,p.l-.096,.052,h-.014,bone);
    const gloss=colour(0xca8b21);
    type('glossix',a+1.626,-.419,z+.089,1.935,.438,metal,4,.104);
    type('glossix',a+1.608,-.439,z+.095,1.935,.438,gloss,4,.027);
    type('nail spa',a+2.113,-.386,z-.206,1.085,.136,metal,3,.072);
    B(a+.653,-.419,z-.252,a+1.456,-.319,z-.192,gloss);
    for(const [i,t] of [label,small].entries())
      relief(t,c,z+.139-i*.264,1.941,.209,bone,3);
    disc(axis,-.342,s+.177,.271,woodGrey,16);type('415',axis,-.372,s+.177,.319,.151,bone,3,.03);
  }else if(p.fit==='unfinished'){
    // Vacant or unresolved tenant. Retain a civic number, not a made-up name.
    relief(label,axis,z,Math.min(1.139,w*.47),.251,p.frame==='alloy'?ebony:bone,3,0,.16);
  }else{
    const attention=['KIBO SUSHI','COBS BREAD','M CHA BAR','INDIAN DESIRE','FANCY BURGER','EASYFINANCIAL','THE FRY'].includes(name);
    const cap=font===5?.439:font===2?.32:font===1?.395:.455;
    const width=Math.min(w*(attention?.61:.806),Math.max(1.37,label.length*cap*(h>4?1.27:1)));
    const ht=Math.min(span*(small?.369:font===5?.59:.509),width*(font===5?1.79:1.234)/label.length);
    const center=x+(attention?w*.076:0),slant=detail==='script'||name==='MONKEY SUSHI'?.118:0;
    const facing=no===450?bone:ink;
    relief(label,center,z+(small?.084:0),width,ht,facing,font,slant,font===2?.109:0);
    if(small)relief(small,center,z-span*.252,Math.min(w*.644,small.length*.203),Math.min(span*.163,.176),
      name==='INDIAN DESIRE'?olivePaint:name==='NANG SAIGON'?lemon:ink,font===4?3:1,0,.046);
    if(attention){
      const u=a+w*.126;
      const r=Math.min(span*.333,w*.072);
      disc(u,y+.033,z,r,name==='FANCY BURGER'?olivePaint:name==='INDIAN DESIRE'?paints[1]:ink,20);
      loop(u,y+.011,z,r*.843,r*.052,slab,19);
      neo(name==='M CHA BAR'?'M':label[0],u,z,r*.885,r*.968,slab,4);
    }
  }
  if(detail==='bulk'||no===515||no===561){
    if(no!==515)type(detail==='bulk'?'ANNEX BILLIARDS':'NOMAS HOTEL',x,-.158,h+.514,Math.min(6.24,w*.812),.271,bone,1,.132,lead,0,.12);
  }
  if((detail==='blade'||detail==='logo')&&!['THUNDERSTRUCK BOOKS','THE FRY','BLANCO CANTINA'].includes(name))
    blade(a+.227,h+.218,Math.min(1.316,.73+label.length*.046),font===5?.713:.636,slab,ink,label,font);
  if(detail==='lantern')for(const u of [a+.312,b-.311])lantern(u,s,p.light==='bamboo'?luminous:colour(0xd84933,1.39),p.light);
  if(['awning','terrace','canopy'].includes(detail)){
    const cloth=name==='ANNEX PHOTO'?ebony:slab;
    awning(a+.051,b-.051,s+.095,cloth,ink,name==='ANNEX PHOTO'?.965:detail==='terrace'?1.317:1.043,
      detail==='terrace'?label:'',name==='COBS BREAD'||name==='FUWA FUWA');
  }
}
const navyInk=colour(0x23466b);
const woodGrey=colour(0x473c32);
const olivePaint=colour(0x78a63f);

export function pavementFittings(p){
  let inscription;
  switch(p.no){
    case 495: inscription='GREEK';break;
    case 430: inscription='GIFTS';break;
    case 424: inscription='CÔNG';break;
    case 480: inscription='SAME DAY';break;
    case 491: inscription='TEA';break;
    case 563: inscription='BRUNCH';break;
    case 400: inscription='MENU';break;
    case 483: inscription='BISTRO';break;
    case 511: inscription='BEER';break;
    default: return;
  }
  const [a,b]=p.windows[0];
  const x=p.no===430?a+.817:p.no===480?a+.411:b-.428;
  const paint=p.no===430?lemon:p.no===480?colour(0x86513b):maple;
  place(v(x,-.539),v(.945519,.325567),()=>{
    frame(-.328,.332,-.22,.266,1.159,.038,paint);
    B(-.292,-.201,.312,.296,-.173,1.128,ebony);
    type(inscription,0,-.225,.988,.457,.099,bone,3,.017);
    if(p.no===480){
      for(const u of [-.104,.104])loop(u,-.23,.842,.067,.009,bone,14);
      for(const [x,h,u,z] of [[-.104,.842,-.04,.908],[-.04,.908,.077,.895],[.077,.895,.007,.843],[.007,.843,-.104,.842],[.007,.843,-.048,.922],[.104,.842,.074,.926]])
        rod(v(x,-.234,h),v(u,-.234,z),.006,bone,4);
      type('REPAIRS',0,-.226,.699,.445,.088,bone,3,0);
      type('ON THE SPOT',0,-.226,.589,.386,.042,cream,1,0);
      type('FLATS',0,-.226,.491,.211,.046,cream,3,0);
      type('BRAKES',0,-.226,.417,.263,.053,bone,3,0);
    }else for(let j=0;j<5;j++)panel(-.194,.181-(j%3)*.041,-.221,.403+j*.064,.411+j*.064,j%2?lemon:cream);
    if(p.no===430)disc(0,-.216,.794,.089,paints[8],7);
    for(const d of pair){
      const u=d*.298;
      B(u-.021,-.213,.178,u+.018,-.158,.402,paint);
      rod(v(u,-.169,1.102),v(u,.21,.181),.027,paint,5);
      disc(u,-.225,1.093,.009,zinc,6);
    }
  });
}

// The Queen St branch has its entrance at the opposite end. Here, both
// recesses are next to the party wall as seen on the Bloor store page.
function repairSign(p,y,z){
  const {a,b,l,r,d,head:s,sill,w}=p;
  const cherry=colour(0xe31542,1.21),navy=colour(0x182653,.35);
  const q=a+.187,t=b-.209;
  type(p.label,p.mid,y-.102,z+.109,w*.896,.383,bone,1,.104,luminous,0,-.036);
  B(q+.072,y-.078,s+.079,t-.092,y+.019,s+.252,cherry);
  for(const [x,tip] of [[q+.072,q],[t-.092,t]]){
    tri(v(x,y-.078,s+.079),v(tip,y-.079,s+.079),v(x,y-.078,s+.252),cherry);
  }
  type(p.small,p.mid,y-.099,s+.162,w*.811,.115,bone,1,.021);
  // Silver window rebate and stamped aluminium kick plate.
  const [[u,vv]]=p.windows;
  B(u,-.031,sill-.019,vv,.119,sill+.045,zinc);
  for(const x of [u,vv])B(x-.029,-.022,sill,x+.029,.123,s,zinc);
  panel(u,vv,-.053,.176,sill-.036,zinc);
  for(let j=0;j<3;j++)for(let i=0;i<53;i++){
    const x=u+.031+(i+j%2*.5)*(vv-u-.062)/53,h=.212+j*.042;
    quad(v(x-.014,-.058,h),v(x,-.058,h-.009),v(x+.014,-.058,h),v(x,-.058,h+.009),lead);
  }
  B(l+.022,.033,.178,l+.055,d-.056,s-.048,navy);
  B(l+.061,.061,.823,l+.079,.174,1.357,zinc);
  rod(v(l+.079,.123,1.219),v(l+.095,.123,1.219),.053,lemon,12);
  // Framed cycle poster on the left reveal.
  place(v(l+.062,.711),Y,()=>{
    B(-.398,-.029,.913,.398,.024,2.135,lead);
    panel(-.369,.369,-.032,.946,2.104,ebony);
    panel(-.363,.363,-.037,.956,1.173,cherry);
    type('SERVICE',0,-.044,1.06,.548,.088,bone,1,0);
    for(const x of [-.198,.198])loop(x,-.044,1.466,.145,.012,zinc,19);
    for(const [x,h,u,vv] of [[-.198,1.466,-.09,1.763],[-.09,1.763,.162,1.732],[.162,1.732,-.014,1.469],[-.014,1.469,-.198,1.466],[-.014,1.469,-.104,1.814],[.198,1.466,.146,1.826]])
      rod(v(x,-.045,h),v(u,-.045,vv),.008,lemon,5);
  });
  B(r-.042,.033,s-.165,r+.044,d-.074,s-.074,zinc);
  B(l+.023,d-.081,2.43,r-.024,d-.041,s-.034,navy);
}
function sushiSign(p,y,z){
  const {a,b,l,r,d,head:s,sill,w}=p;
  const board=colour(0x996a4d,.0218),cedar=colour(0x76503a,.0218),print=colour(0x523320);
  frame(a+.013,b-.016,y-.035,s+.029,p.h-.034,.023,zinc);
  // Slanted dark lettering with a white keyline and the number on the
  // lower right of the fascia as seen in the adjacent 480 exterior photo.
  type('Japan Sushi',p.mid,y-.028,z+.071,w*.829,.477,bone,4,.029,bone,.186);
  type('Japan Sushi',p.mid,y-.034,z+.074,w*.821,.447,print,4,.007,print,.186);
  type('416-531-5426',b-.929,y-.036,s+.149,1.531,.123,bone,1,.015,bone,.123);
  const [[u,t]]=p.windows;
  B(u,-.121,.173,t,-.089,sill-.049,cedar);
  for(let j=0;j<6;j++){
    const z=.209+.124*j;
    B(u,-.131,z,t,-.117,z+.118,j%2===0?board:maple);
  }
  for(let j=0;j<4;j++){
    const x=u+(t-u)*j/3;
    B(x-.037,-.174,.192,x+.037,-.121,sill-.064,cedar);
    B(x-.031,-.065,sill-.07,x+.031,.108,s,bone);
  }
  B(u-.038,-.167,sill-.068,t+.029,.126,sill+.011,bone);
  B(l-.091,.132,.207,l+.037,d-.078,sill,cedar);
  B(r-.038,.026,.195,r+.023,d-.081,s-.027,cedar);

  const menu=t-.364;
  const neon=colour(0xea2939,1.64);
  loop(menu,.074,2.661,.303,.011,neon,22,.381);
  type('OPEN',menu,.064,2.665,.396,.093,neon,1,.008);
  const x0=l+.052;
  B(x0,.108,.191,x0+.009,d-.157,sill-.036,board);
  for(let k=0;k<6;k++){
    const h=.224+.129*k;
    B(x0+.011,.126,h,x0+.019,d-.171,h+.118,cedar);
  }
  B(menu-.284,.081,1.267,menu+.286,.104,2.462,bone);
  type('MENU',menu,.064,2.373,.339,.087,print,1,.014);
  for(let j=0;j<5;j++)for(let i=0;i<3;i++){
    const x=menu+(i-1)*.171,h=2.194-j*.199;
    disc(x,.071,h,.066,print,10,.741);
    disc(x,.066,h,.046,cream,9,.716);
    disc(x,.061,h,.036,[wine,lemon,jade,paints[1]][(i+j)%4],8,.542);
    panel(x-.054,x+.048,.07,h-.084,h-.071,metal);
  }
  const x=t-.397;
  for(const e of [-.281,.281]){
    rod(v(x+e,-.484,.184),v(x+e,-.107,1.318),.028,board,4);
    rod(v(x+e,-.021,.184),v(x+e,-.107,1.318),.024,cedar,4);
  }
  const at=(x,z)=>v(x,-.484+.332*(z-.184),z);
  quad(at(x-.273,.32),at(x+.273,.32),at(x+.273,1.304),at(x-.273,1.304),cream);
  for(let i=0;i<10;i++){
    const h=.438+i*.078,c=i%3===0?wine:print;
    rod(at(x-.196,h),at(x+.127+i%3*.026,h),.009,c,4);
  }
}
