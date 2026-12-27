import {westRoom} from './westWindows.js';
import {teaRoom} from './teahouse.js';
import {B,v,panel,rod,face,X,Y,Z,brass,bronze,lead,zinc,glazing,snow,cream,oak,iron,black,pale,
  casework,table,rail,jersey,enamel,ivory,warm,cooler,label,glowing} from './finishes.js';

function shelves(x,y,w,type,id) {
  B(x,y+.24,.22,x+w,y+.36,2.22,bronze);
  for(const a of [x,x+w])B(a-.026,y,.2,a+.026,y+.36,2.21,zinc);
  const bottles=type==='bar'||id===547, books=type==='books';
  const count=books?11:bottles?8:7;
  const finishes=[enamel.cream,enamel.navy,enamel.pine,enamel.red,brass,pale,enamel.pink];
  for(let i=0;i<4;i++){
    const h=.34+i*.447;
    B(x-.025,y-.03,h,x+w+.026,y+.29,h+.052,books?oak:snow);
    for(let j=0;j<count;j++){
      const l=x+w*j/count,t=l+w/count;
      const mat=finishes[(i*5+j*3+id)%7],top=h+.21+((id+j*2)%5)*.048;
      if(bottles){
        const u=(l+t)/2;
        rod(v(u,y+.091,h+.052),v(u,y+.091,top),.057,mat,5);
        rod(v(u,y+.091,top),v(u,y+.091,top+.061),.041,brass,5,.019);
      }else{
        B(l+.007,y+.01,h+.052,t-.009,y+.203,top,mat);
        panel(l+.016,t-.013,y+.003,h+.128,h+.157,snow);
      }
    }
  }
}
function counter(x,y,w,mat){
  B(x,y,.21,x+w,y+.51,1.08,mat);
  for(let u=x+.07;u<x+w;u+=.124)panel(u,u+.024,y-.006,.27,1,bronze);
  B(x-.08,y-.055,1.025,x+w+.08,y+.58,1.104,cream);
  const c=x+w*.68;
  B(c-.07,y+.21,1.102,c+.07,y+.31,1.387,iron);
  B(c-.206,y+.132,1.331,c+.192,y+.237,1.579,black);
  panel(c-.179,c+.171,y+.124,1.368,1.541,ivory);
}
function menu(x,y,z,w,h,bg,ink){
  B(x-.02,y,z,x+w+.02,y+.089,z+h,bg);
  panel(x+.06,x+w*.63,y-.013,z+h*.81,z+h*.89,ink);
  for(let i=0;i<6;i++){
    const v=z+h*(.12+i*.097);
    panel(x+.061,x+w*(.44+i%3*.09),y-.008,v,v+.019,snow);
    panel(x+w*.77,x+w*.9,y-.008,v,v+.022,ink);
  }
}
function salon(x,y){
  rod(v(x,y,.19),v(x,y,.26),.36,iron,10);
  rod(v(x,y,.26),v(x,y,.61),.067,zinc,8);
  B(x-.293,y-.29,.59,x+.293,y+.26,.75,black);
  B(x-.293,y+.23,.63,x+.293,y+.34,1.165,black);
  for(const t of [-1,1])B(x+t*.28-.058,y-.23,.73,x+t*.28+.058,y+.21,.92,bronze);
  B(x-.44,y+1.1,.82,x+.44,y+1.21,2.14,brass);
  panel(x-.38,x+.38,y+1.08,.88,2.08,glazing(-8));
}
function baking(x,y,w) {
  B(x,y,.2,x+w,y+.72,.76,pale);
  for(let j=0;j<2;j++) {
    const z=.76+j*.32;
    B(x,y,z,x+w,y+.77,z+.046,bronze);
    for(let k=0;k<4;k++){
      const m=x+(k+.5)*w*.25;
      rod(v(m,y+.32,z+.046),v(m,y+.32,z+.179),w*.076,k%2?enamel.pink:enamel.amber,7);
      rod(v(m,y+.32,z+.179),v(m,y+.32,z+.22),w*.074,snow,7,w*.056);
    }
  }
  panel(x,x+w,y-.012,.77,1.45,glazing(-8));
  face(v(x,y,1.45),X.scale(w),Y.scale(.73),glazing());
  B(x,y+.04,1.45,x+w,y+.067,1.49,ivory);
}
import {fitted} from './merchandise.js';
export function arrange(f,w,h,n,e,mat,depth,cut) {
  if(f.style==='tea')return teaRoom(f,w,h,depth,cut,{counter,menu,table,shelves});
  if(cut&&westRoom(f,w,h,depth,cut,{counter,shelves,table,menu}))return;
  if(cut&&fitted(f,w,h,depth,cut,{counter,shelves,salon,table,menu,baking}))return;
  const id=parseInt(f.id),kind=f.display,bay=w/n,desk=cut?Math.max(.847,Math.min(w-.847,cut.sections[e]?.m<w*.5?w*.714:w*.29)):e===0?w*.69:w*.32;
  const door=cut?.sections[e]?.m??(e+.5)*bay,light=['salon','tech','office','shelf'].includes(kind)?cooler:
    ['bar','cake'].includes(kind)?ivory:warm;
  if(kind==='empty'){
    // Without current tenancy evidence, keep the glazing and return opaque.
    const cover=id===601?enamel.coal:f.mode==='shutter'?lead:f.mode==='grille'?bronze:pale;
    panel(.09,w-.09,1.01,.216,h-.134,cover);
    if(cut)for(const {l,r,m,entry} of cut.sections) {
      if(entry)continue;
      if(id===601||id===687||id===756){
        for(let k=0;k<3;k++)panel(l+.042+k*(r-l)*.317,l+(k+1)*(r-l)*.317,.321,.314,h-.389,id===601?enamel.pine:cream);
      }else if(f.mode!=='shutter'&&f.mode!=='grille'){
        const z=1.028+cut.spec.reveal;
        B(l+.061,.249,z,r-.061,.318,z+.046,iron);
        for(let t=z+.053;t<h-.333;t+=.086)panel(l+.061,r-.061,.253,t,t+.059,cut.metal);
      }
    }
    if(f.mode==='shutter')for(let t=.4;t<h-.37;t+=.143)panel(.08,w-.08,.983,t,t+.022,iron);
    return;
  }
  if(kind==='theatre')return;
  const food=['bar','coffee','cake','lounge','dining'].includes(kind);
  if([646,648,650,542,544,546,548,550,552].includes(id)){
    const bar=id===648||id===546||id===552;
    if(bar){
      counter(w*.133,depth-2.14,w*.691,id===546?oak:mat);
      const panels=id===552?5:id===546?2:3;
      for(let k=0;k<panels;k++){
        const u=w*(.12+k*.77/panels),r=w*.69/panels;
        panel(u,u+r,depth-1.03,1.86,2.78,id===546?enamel.pine:ivory);
        rod(v(u+r*.34,depth-1.04,2.29),v(u+r*.34,depth-1.068,2.29),.191,id===552?enamel.gold:mat,9);
        for(let j=0;j<4;j++)panel(u+.59*r,u+.87*r,depth-1.072,2.14+j*.113,2.18+j*.113,id===546?ivory:iron);
      }
      if(id===648)baking(.231,1.18,1.79);
      if(id===546)shelves(w-1.87,1.31,1.55,'bar',id);
      if(id===552)for(let i=0;i<3;i++)table(w*.54+i*1.65,1.64);
    }else{
      const colour=id===548?enamel.wine:id===650?enamel.navy:id===544?enamel.pine:bronze;
      const side=e===0?w-.54:.54;
      B(side-.291,.576,.21,side+.285,depth-.26,.648,oak);
      B(side-.238,.562,.648,side+.217,depth-.22,1.123,colour);
      for(let i=0;i<2;i++)table(side+(e===0?-1:1)*.549,1.52+i*2.13);
      if(id===542)shelves(1.06,depth-.58,w*.58,'bar',id);
      else for(let j=0;j<3;j++){
        const x=w*(.23+j*.27),z=2.11+(j%2)*.16;
        rod(v(x,2.76,z),v(x,2.76,h-.11),.015,iron,4);
        rod(v(x,2.76,z-.32),v(x,2.76,z),.188,id===548?enamel.red:warm,9,.135);
      }
    }
    return;
  }
  if(food) {
    const barW=Math.min(w*.53,4.32),left=(w-barW)*(e<1?.8:.19);
    counter(left,depth-1.75,barW,kind==='dining'?bronze:oak);
    if(kind==='cake') baking(desk-Math.min(.9,w*.236),1.3,Math.min(1.8,w*.47));
    else if(kind==='coffee'||kind==='dining') {
      table(desk,1.63);
      if(w>6.3)table(w-desk,2.59);
    }else if(kind==='lounge'){
      shelves(w*.23,depth-.57,Math.min(2,w*.51),'bar',id);
      for(const x of [desk-.36,desk+.36]){
        rod(v(x,2,.19),v(x,2,.783),.054,zinc,5);
        rod(v(x,2,.783),v(x,2,.89),.276,bronze,8);
      }
    }else{
      const x=desk-Math.min(.8,w*.16);
      B(x,.91,.21,x+1.26,1.3,1.27,mat);
      B(x-.031,.88,1.265,x+1.29,1.34,1.329,pale);
      for(let j=0;j<5;j++){
        const u=x+.157+j*.21;
        rod(v(u,1.08,1.33),v(u,1.08,1.513),.058,j%2?mat:cream,6,.078);
        rod(v(u,1.08,1.513),v(u+.027,1.08,1.64),.009,black,4);
      }
    }
    for(let j=0;j<Math.min(4,n-1);j++) {
      const left=(j+.215)*bay;
      menu(left,depth-.41,1.83,Math.min(1.05,bay*.76),.76,iron,light);
    }
  }
  if(kind==='books'||kind==='shelf') {
    for(let i=0;i<n;i++)if(i!==e&&!cut?.sections[i].entry&&(i%2===0||n<4)) {
      const a=cut?.sections[i],y=.348+(cut?.spec.reveal||.63)*(.69+i*.19);
      shelves(a?a.l+.071:(i+.08)*bay,y,Math.min(a?a.r-a.l-.15:bay*.83,1.87),kind,id+i);
    }
    counter(w*.22,depth-1.23,w*.5,bronze);
  }
  if(kind==='salon'){
    salon(desk,1.79); if(w>5.1)salon(w-desk,2.46);
  }
  if(kind==='office'||kind==='tech'||kind==='shoes') {
    if(kind==='office'){
      counter(w*.21,depth-2,w*.52,mat);
      B(desk-.4,1.29,.19,desk+.4,1.81,2.07,mat);
      panel(desk-.3,desk+.3,1.255,.95,1.72,black);
      panel(desk-.26,desk+.26,1.234,1.32,1.64,cooler);
      B(desk-.23,1.18,1.09,desk+.23,1.32,1.16,zinc);
      for(let j=-1;j<2;j++)for(let k=0;k<3;k++)panel(desk+j*.06-.02,desk+j*.06+.02,1.177,1.176+k*.033,1.192+k*.033,pale);
    } else{
      casework(desk,1.21,Math.min(1.72,bay*1.1),kind);
      if(w>5.2)casework(w-desk,2.66,1.48,kind);
    }
  }
  if(kind==='shirts'){rail(w*.25,1.48,w*.37);jersey(w*.71,2.5,.196,enamel.red)}
  if(kind==='lobby'){
    counter(.38,depth-1.17,w*.43,oak);
    for(let i=0;i<4;i++)B(.12+i*.174,2.02,.2,.19+i*.174,2.13,h-.24,brass);
  }
  if(food||kind==='salon'||kind==='lobby')for(let i=0;i<n;i++)if(i!==e&&i%2===id%2){
    const x=bay*(i+.5),z=h-.86-((i+id)%3)*.12;
    rod(v(x,1.52,z),v(x,1.52,h-.162),.013,iron,4);
    rod(v(x,1.52,z-.08),v(x,1.52,z+.086),.16,mat,8,.066);
    rod(v(x,1.52,z-.105),v(x,1.52,z-.064),.148,light,8);
  }
  if(food&&n>2&&f.mode!=='arch') {
    const edge=door<w*.5?w-.565:.113;
    menu(edge,.258,1.142,.423,.64,mat,light);
  }
}
