import {teaMark} from './teahouse.js';
import {kitchen} from './kitchens.js';
import {B,v,panel,rod,face,X,Y,Z,place,brass,bronze,zinc,glazing,snow,cream,oak,iron,
  black,ash,pale,smoke,ivory,saffron,cooler,enamel,glowing,cherry,ruby,stone,walls,
  vitrine,shade,label,blade,arch,door,sign,pair,emitter,quad} from './finishes.js';
import {drawing,fit,mounting} from './refits.js';
import {arrange} from './interiors.js';

export function head(f) {
  const heights={postal:6.02,barron:4.73,odd:4.01,caa:4.27,bank:5.14,tea:5.28,yc:5.04,hotel:5.41,
    carlton:5.35,lcbo:4.81,eight:4.36,clover:4.52,international:4.38,grid:4.23,
    halo:5.63,clock:5.63,promenade:5.69,checker:4.28,masonic:4.81,attic:4.11};
  if(heights[f.style])return heights[f.style];
  if(f.h<6)return 4.18;
  if(f.h<7.4)return 3.44;
  if(f.style==='hip')return 3.56;
  if(f.h<9)return 3.84;
  return f.style==='mansard'||f.style==='twin'?3.93:4.09;
}
// The shopheads on these two runs sit at different levels in front of
// the structural lintels. Lower boards leave the old cornice exposed.
// Approximate bottom, height, projection, window dado, transom, inscription height.
const joinery={
  646:[3.24,.78,.144,.66,2.52,.389],648:[2.87,1.38,.323,.29,0,.58],
  650:[3.14,.69,.201,.81,2.32,.302],652:[3.49,.57,.117,.42,0,.239],
  654:[2.83,.94,.281,.91,2.49,.39],656:[3.28,.72,.118,.41,2.63,.362],
  658:[3.12,.66,.184,.27,0,.38],660:[2.69,.69,.18,.48,2.28,.341],
  542:[3.39,.43,.101,.85,2.47,.261],544:[2.81,.88,.288,.47,0,.42],
  546:[3.22,1.13,.19,.73,2.58,.51],548:[2.93,.88,.235,.63,2.32,.37],
  550:[3.58,.46,.092,.29,0,.31],552:[3.03,1.38,.326,.36,2.74,.68],
  556:[3.14,.74,.131,.63,2.49,.39]
};
function cabinet(f,w,n,e,h,board,frame,ink,profile){
  const [base,rise,d,sill,rail,size]=profile;
  const cap=base+rise,dx=(w-.112)/n;
  const trim=[646,548,542,650].includes(f.id)?bronze:f.id===546?oak:frame;
  if(cap<h)B(.028,.018,cap,w-.028,.367,h,trim);
  B(.046,-d,base,w-.046,.33,cap,board);
  B(0,-d-.042,cap-.044,w,.17,cap+.035,trim);
  const x=w/2,y=-d-.024,z=base+(rise-size)/2;
  if(f.id===648){
    // Four drawn open rings, independent stagger and lower counters.
    for(let i=0;i<4;i++){
      const r=i%2?.247:.379,c=x+(i-1.5)*.758;
      const pt=t=>v(c+r*Math.cos(t),y-.026,z+.33+r*Math.sin(t)-(i%2)*.106);
      const angle=i%2?0:.69;
      for(let k=0;k<20;k++){
        const a=angle+k*(Math.PI-angle)/10;
        rod(pt(a),pt(a+(Math.PI-angle)/10),.059,ivory,6);
      }
    }

  }else if(f.id===548||f.id===650){
    rod(v(.516,y,z+.187),v(.516,y-.047,z+.187),.259,ruby,16);
    label(f.id===548?'MR':'S',.516,y-.061,z+.069,.36,.21,snow);
    label(f.id===548?'TONKATSU':'SANSOTEI',x+.354,y,z+.059,w-.99,size,ink);
    if(f.id===650)label('RAMEN',x+.344,y,base+.066,.916,.116,ivory);
    for(let k=0;k<4;k++){
      const t=.164+(.25*k)*(w-.29);
      B(t,-.314,base-.448,t+(w-.35)*.25,-.249,base-.029,f.id===548?enamel.wine:enamel.navy);
      panel(t+.048,t+(w-.35)*.25-.048,-.325,base-.396,base-.376,cream);
    }
  }else if(f.id===546){
    label('CHARLIES',x-.481,y,z+.046,w*.574,.441,enamel.pine,.158);
    label('TEA',w-.889,y,z+.079,1.028,.273,enamel.pine);
    B(.082,-.226,base,w-.081,-.009,base+.082,oak);
    for(let i=0;i<7;i++)B(.12+i*.098,-.113,.21,.173+i*.098,.071,base,oak);
  }else if(f.id===646||f.id===556||f.id===656||f.id===544){
    label(f.name,x,y,z,w*.73,size,ink,.227);
    label(f.name,x+.022,y-.007,z+.018,w*.73,size,ink,.227);

    if(f.id===544)shade(.084,w-.079,2.43,.41,.87,enamel.pine);
  }else if(f.id===552){
    wordmark(f,f.name,.872,y,z,2.371,.616,ink);
    label('McDonalds',x+.597,y,z,w*.658,size,ivory);
    B(.004,-.743,base-.173,w-.006,.025,base+.027,ruby);
    for(let i=0;i<5;i++)B((i+.5)*w/5-.16,-.612,base-.193,(i+.5)*w/5+.16,-.503,base-.167,ivory);
  }else wordmark(f,f.name,x,y,z,w*.691,size,ink);
}
function wordmark(f,text,x,y,z,w,h,ink){
  if(f.name==='McDonalds'){
    for(const s of pair){
      for(let i=0;i<14;i++){
        const p=t=>v(x+s*(w*.107+Math.cos(Math.PI*t)*w*.107),y-.012,z+Math.sin(Math.PI*t)*h*1.225);
        rod(p(i/14),p((i+1)/14),.047,saffron,5);
      }
    }
    return;
  }
  if(f.name==='Monga'){
    for(let i=0;i<2;i++)
      label('MONGA',x,y-i*.006,z+i*.026,w*.65,h,cherry,.31);
    return;
  }
  if(f.name==='Shoppers Drug Mart'){
    rod(v(x-w*.459,y,z+h*.5),v(x-w*.459,y-.037,z+h*.5),h*.49,ruby,16);
    rod(v(x-w*.459,y-.04,z+h*.5),v(x-w*.459,y-.058,z+h*.5),h*.358,snow,16);
    rod(v(x-w*.459-h*.19,y-.074,z+h*.31),v(x-w*.459+h*.19,y-.074,z+h*.69),h*.094,ruby,5);
    label('SHOPPERS',x-w*.181,y,z,w*.441,h,ink);
    label('DRUG MART',x+w*.244,y,z+h*.21,w*.39,.64*h,ink);
    return;
  }
  if(f.name==='Marugame Udon'){
    B(x-w*.39,y-.03,z-.11,x-w*.39+h*1.3,y+.046,z+h+.2,ruby);
    for(const s of pair)for(const t of pair) {
      const u=x-w*.39+h*(.65+s*.249),d=z+h*(.5+t*.271);
      B(u-.089,y-.061,d-.02,u+.089,y-.03,d+.02,snow);
      B(u-.015,y-.054,d-.09,u+.015,y-.03,d+.09,snow);
    }
    label(text,x+.67,y,z,w*.62,h,ink);
    label('Japanese Noodles',x+.67,y,z-.285,w*.48,.2,ink);
    return;
  }
  const italic=['The Fry','Dominos','Tim Hortons','Twilight Cafe','Vava'].includes(f.name);
  const heavy=['redBand','box','block'].includes(f.mode)||f.name==='ABC Books';
  label(text,x,y,z,w,h,ink,italic?.165:0);
  if(heavy)label(text,x+.013,y-.008,z+.019,w,h,ink,italic?.165:0);
}
function playhouse(w) {
  // 651 Yonge. Mirvish poster cabinets flank the recessed two pairs of doors.
  const blue=enamel.navy;
  for(const s of pair){
    const p=w*.5+s*w*.318;
    B(p-1.71,-.18,.29,p+1.71,.064,2.86,iron);
    for(let i=0;i<2;i++){
      const u=p+(i-.5)*1.65;
      panel(u-.77,u+.77,-.192,.44,2.77,i===0?blue:enamel.wine);
      for(let j=0;j<8;j++){
        const h=.76+j*.168;
        panel(u-.68+j*.08,u+.669-j*.05,-.206,h,h+.07,j<4?brass:enamel.silver);
      }
      label('Mirvish',u,-.211,2.23,1.21,.237,ivory);
      panel(u-.8,u+.8,-.225,.44,2.77,glazing(-8));
    }
  }
  B(0,-1.4,3.21,w,.28,3.89,enamel.wine);
  B(0,-1.53,3.89,w,.347,4.14,snow);
  B(0,-1.68,4.12,w,.329,5.09,blue);
  for(let j=0;j<4;j++)label('MIRVISH.COM',(j+.5)*w*.25,-1.425,3.4,w*.209,.23,ivory);
  label('CAA  Theatre',w*.5,-1.711,4.267,5.74,.645,glowing);
  for(let i=0;i<36;i++){
    const p=t=>v(w*.5-1.916+.878*Math.sin(t*Math.PI/18),-1.75,4.597+.464*Math.cos(t*Math.PI/18));
    rod(p(i),p(i+1),.035,glowing,5);
    B((i+.5)*w/36-.041,-1.36,3.162,(i+.5)*w/36+.041,-1.28,3.222,saffron);
  }
  // The physical poster changes. Keep an original geometric red panel.
  B(0,0,4.09,w,.4,12.36,stone);
  B(.07,-.136,5.83,w-.07,.03,11.81,enamel.red);
  for(let j=0;j<5;j++) {
    const u=1.37+j*(w-2.74)/4;
    B(u-.043,-.158,5.85,u+.03,-.14,11.76,ruby);
    rod(v(u,-.23,5.17),v(u,-.76,5.62),.033,iron,5);
    B(u-.158,-.867,5.57,u+.19,-.726,5.739,black);
  }
  for(let j=0;j<9;j++){
    const u=w*.5+(j-4)*.34;
    panel(u-.138,u+.137,-.184,7.61+Math.abs(j-4)*.14,9.67+Math.abs(j-4)*.14,j%2?enamel.wine:saffron);
  }
  label('CAA',w*.5,-.211,8.11,2.11,.693,snow);
}
function stoneArcade(w) {
  const dx=w/5;
  for(let j=0;j<5;j++){
    const x=dx*(j+.5),r=dx*.326;
    arch(x,-.116,3.11,r,.34,.24,stone,15);
    for(let i=0;i<16;i++){
      const pt=t=>v(x+r*Math.cos(t*Math.PI/16),-.103,3.11+r*Math.sin(t*Math.PI/16));
      const a=pt(i),b=pt(i+1);
      quad(b,a,v(a.x,-.103,6.04),v(b.x,-.103,6.04),stone);
    }
    if(j===2||j===4){
      label(j===2?'M':'Toro Toro',x,-.17,2.992,r*1.83,j===2?.59:.244,j===2?saffron:glowing);
      door(x,-.019,.197,1.66,2.67,black);
    }else{
      B(x-r,-.23,.15,x+r,.15,.797,stone);
      B(x-r-.04,-.36,.776,x+r+.04,.13,.899,cream);
      B(x-.06,-.098,.83,x+.06,.042,3.147,bronze);
    }
    for(const s of pair) {
      const a=x+s*dx*.411;
      for(let i=0;i<13;i++)B(a-dx*.092,-.27-(i%3)*.023,.19+i*.396,a+dx*.092,.258,.566+i*.396,stone);
      B(a-dx*.099,-.354,3.041,a+dx*.099,.231,3.208,pale);
    }
  }
  for(let p=0;p<w;p+=.382)B(p,-.42,5.285,p+.102,-.207,5.83,cream);
  B(0,-.51,5.17,w,.43,5.34,pale);
  B(0,-.53,5.78,w,.39,6.061,stone);
}
export function shop(f,w) {
  const h=head(f),n=Number(f.entry[0]),e=Number(f.entry[1]);
  if(kitchen(f,w,h))return;
  const board=enamel[f.paint],light=['white','cream','pink','gold','silver','amber'].includes(f.paint);
  const frame=f.mode==='gold'?brass:['yc','tea','carlton','hotel','clover'].includes(f.style)?iron:light?zinc:black;
  const ink=f.mode==='gold'?saffron:f.name==='ABC Books'||f.name==='Liberty Tax'?ruby:
    light?black:f.display==='tech'||f.display==='office'?cooler:f.display==='cake'?ivory:glowing;
  const room=Math.min(6.86,f.d-.76,4.19+w*.21);
  const entries=f.style==='postal'?[2,4]:f.entry.length>2?[e,Number(f.entry[2])]:e;
  if(f.style==='postal'||f.style==='caa'){
    vitrine(.056,w-.056,h,n,entries,frame,room,light?pale:stone,.187,.165);
    arrange(f,w,h,n,e,board,room);
    if(f.style==='caa')playhouse(w);
    else stoneArcade(w);
    return;
  }
  const spec=drawing(f),profile=joinery[f.id];
  const base=profile?.[0]??Math.min(h-.425,spec.level);
  const depth=profile?.[2]??({lip:.115,awning:.187,letters:.087,box:.266,gold:.217,flag:.182,grille:.119,
    redBand:.3,block:.218,arch:.15,shutter:.076}[f.mode]);
  const cut=fit(f,w,h,room,base,entries);
  arrange(f,w,cut.ceiling,n,e,board,room,cut);
  if(f.style==='tea'){teaMark(f,w,h,cut);return}
  if(profile)cabinet(f,w,n,e,h,board,frame,ink,profile);
  else if(f.name!=='Invictus'&&f.id!==559&&![644,662,641,645,655,692].includes(f.id)){
    const height=h-base;
    B(.014,-depth,base,w-.014,.4,h,board);
    B(.009,-depth-.056,h-.066,w-.012,.312,h+.027,cut.metal);
    B(.016,-depth-.036,base-.03,w-.018,.21,base+.03,f.mode==='redBand'?ruby:cut.metal);
    const glyphH=Math.min(height*.619,.899,w*.974/Math.max(1,f.name.length)*1.394);
    const x=w*.5,y=-depth-.035,z=base+(height-glyphH)*.5+(f.id===529?.105:0);
    if(f.id===608){
      B(.339,y,base+.088,1.113,-.025,h-.109,enamel.gold);
      panel(.36,1.09,y-.012,base+.112,h-.133,enamel.navy);
      label('RBC',.723,y-.022,base+.169,.622,.212,snow);
      label('Royal Bank',x+.548,y,z,w-.266*8,glyphH*.847,ivory);
    }else if(f.id===676){
      label('ADELE',x,y,z+.116,w*.742,.344,bronze);
      label('HAIR AND BEAUTY',x,y,base+.083,w*.591,.143,bronze);
    }else if(f.id===636) {
      label('SHISHA',x-.41,y,z,w*.599,glyphH,ivory,.12);
      label('CO',w-.615,y,z+.032,.579,glyphH*.8,ivory,.12);
    }else if(f.id===661){
      label('LEVELUP',x,y,base+.333,1.774,.298,cooler);
      label('REALITY',x,y,base+.091,1.068,.158,ivory);
    }else if(f.id===609) {
      for(const a of [.34,w-.324])rod(v(a,y,base+.456),v(a,y-.044,base+.456),.121,brass,12);
    }else if(f.id===529||f.id===588){
      label('CASH',x-w*.222,y,z,w*.317,glyphH,enamel.navy);
      label('4',x,y,z-.084,w*.108,glyphH+.153,ruby,.186);
      label('YOU',x+w*.227,y,z,w*.306,glyphH,enamel.navy);
    }else if(f.name)wordmark(f,f.name,x,y,z,w*.856,glyphH,ink);
    mounting(w,base,h,depth,board,cut);
  }else if(f.id===559){
    // Film 25 shows an uninterrupted painted fascia and separate raised signs.
    B(.011,.007,base,w-.011,.221,h,f.name==='Good Earth'?pale:snow);
  }else{
    B(.012,.015,base,w-.012,.379,h,board);
  }
  if(f.mode==='flag') {
    const x=e===0?w-.311:.314;
    B(x-.056,-1.26,h-.051,x+.056,.104,h+.041,frame);
    blade(x,h-.646,String(f.id),.653,board,ink);
  }
  if(f.mode==='block')B(w*.093,-depth-.082,base+.223,w*.159,-depth-.053,h-.268,enamel.green);
  if(f.mode==='awning') {
    const edge=base-.386,cloth=f.id===646?enamel.wine:board;
    const reach=Math.min(1.64,.657+spec.reveal);
    shade(.02,w-.02,edge,.372,reach,cloth);
    for(const {l,r,m} of cut.sections){
      rod(v(l,-.048,base),v(l,-reach,edge),.021,cut.metal,5);
      B(l,-reach-.044,edge-.134,r,-reach+.013,edge-.112,cut.brushed);
      if(f.id===624||f.id===508||f.id===647||f.id===707)
        face(v(m-.061,-reach-.009,edge),X.scale(.122),v(0,reach,.372),cream);
    }
    for(let i=0;i<n;i++){
      const u=cut.sections[i].m;
      B(u-.012,-reach-.035,base-.477,u+.012,-reach+.015,base-.401,zinc);
    }
  }
  if(f.mode==='grille') {
    const dx=.273;
    for(let i=0;i<w-.25;i+=dx){
      const top=base-.091;
      for(const s of pair)for(let j=0;j<4;j++) {
        const a=i+(s<0?dx:0),b=a+dx*s;
        rod(v(a,.088,(top-.31)*j/4+.31),v(b,.088,(top-.31)*(j+1)/4+.31),.013,zinc,4);
      }
    }
  }
  if(f.above) {
    const u=f.id===577?w*.5:w*.317,bw=Math.min(w*.611,4.21);
    const z=(['Canada Post','Fido'].includes(f.above))?h+.21:h+.16;
    B(u-bw*.5,-.13,z,u+bw*.5,.1,z+.519,frame);
    label(f.above,u,-.156,z+.116,bw*.91,.273,glowing);
  }
  if(f.id===494)for(let i=0;i<4;i++){
    const x=(i+.5)*w/n;
    if(i===e)continue;
    B(x-.59,.031,1.26,x+.59,.082,2.75,ruby);
    label('Marugame',x,.018,2.19,.93,.186,snow);
    for(let k=0;k<5;k++)panel(x-.36,x+.36-k*.071,.019,1.48+.09*k,1.5+.09*k,snow);
  }
  if(f.name==='McDonalds'||f.name==='Marugame Udon'||f.name==='H Mart')
    emitter(v(w/2,-.51,3.13),5.8,33,0xffb089,2);
}
