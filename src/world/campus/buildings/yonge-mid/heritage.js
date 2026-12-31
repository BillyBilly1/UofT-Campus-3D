// Street-facing joinery and masonry. Local -Y faces the sidewalk. Courses
// run from bottom to top, digits count mullion lights, a and o are the
// half-round sash and canted three-part bay. Profiles follow HCD Appendix C.
import {B,v,face,X,Y,Z,quad,rod,tri,pair,opening,oriel,arch,hip,lights,place,
  panel,glazing,stone,ash,lead,bronze,iron,black,brass,cream,pale,walls,zinc,
  enamel,snow,oak,label,slate,terra,sand,sandstone} from './finishes.js';

import {slateCourses,dress,frontage} from './stonecut.js';
const slateGreen=enamel.pine;
const pitched=new Set(['mansard','twin','shed','hip','green','gable']);
export function spring(f){
  if(!pitched.has(f.style))return f.h;
  const t={mansard:2.55,twin:3.25,shed:2.31,hip:1.92,green:2.71,gable:2.58}[f.style];
  return Math.max(6.33,f.h-t);
}
function finial(x,z,mat){
  B(x-.133,-.271,z,x+.133,-.035,z+.138,mat);
  for(const [low,high,r1,r2] of [[.12,.25,.112,.073],[.25,.46,.10,.154],[.46,.56,.154,.067],[.56,.626,.07,.097]])
    rod(v(x,-.151,z+low),v(x,-.151,z+high),r1,mat,7,r2);
}
function pediment(x,y,z,r,h,m) {
  tri(v(x-r,y,z),v(x+r,y,z),v(x,y,z+h),m);
  for(const s of pair){
    const a=v(x+s*r,y-.087,z),b=v(x,y-.087,z+h);
    rod(a,b,.068,m,4);
    rod(a.add(v(0,-.004,-.117)),b.add(v(0,-.004,-.117)),.026,lead,4);
    quad(a,b,b.add(Y.scale(.15)),a.add(Y.scale(.15)),m);
  }
  B(x-r-.03,y-.121,z-.116,x+r+.03,y+.072,z, m);
}
function lintel(x,z,r,mat) {
  B(x-r-.094,-.193,z+.065,x+r+.094,.032,z+.156,mat);
  for(const s of pair) {
    B(x+s*r-.066,-.109,z-.218,x+s*r+.066,.04,z+.11,mat);
    B(x+s*r-.089,-.163,z-.098,x+s*r+.089,-.04,z+.061,mat);
  }
}
function cornice(w,z,m,deep,decorated) {
  const d=deep?.438:.217;
  B(-.004,-d*.54,z-.286,w+.003,.155,z-.043,m);
  B(-.009,-d*.86,z-.116,w+.01,.187,z-.049,m);
  B(-.01,-d,z-.049,w+.01,.194,z+.019,m);
  B(-.013,-d-.013,z+.019,w+.018,.212,z+.068,lead);
  if(decorated) {
    const n=Math.round(w/.259);
    for(let i=0;i<n;i++) {
      const u=(i+.5)*w/n;
      B(u-.077,-d*.794,z-.239,u+.077,-d*.29,z-.101,m);
      if(i%4===1){
        B(u-.091,-d*.73,z-.391,u+.091,.03,z-.195,m);
        B(u-.045,-d*.43,z-.527,u+.045,.03,z-.359,m);
      }
    }
  }
}
function dormers(f,w,z,mat,shared) {
  const {h,style,id}=f;
  const pitchedGable=style==='gable'||style==='green'||style==='hip';
  const ridge=pitchedGable?Math.min(f.d*.42,5.92):.96;
  const roof=style==='green'?slateGreen:style==='twin'?walls.umber:slate;
  const eave=-.319;
  const p=(x,y)=>v(x,y,z+(y-eave)*(h-z)/(ridge-eave));
  quad(p(0,eave),p(w,eave),p(w,ridge),p(0,ridge),roof);
  slateCourses(f,w,z,ridge,eave,p,roof);
  if(pitchedGable){
    quad(p(0,ridge),p(w,ridge),v(w,ridge*2,z),v(0,ridge*2,z),lead);
    B(0,ridge-.051,h-.06,w,ridge+.049,h+.08,roof);
    for(const a of shared?[w]:[0,w])tri(p(a,eave),p(a,ridge),v(a,ridge*2,z),mat);
  }else{
    for(const a of [0,w])tri(p(a,eave),p(a,ridge),v(a,ridge,z),mat);
    B(.012,ridge-.096,h-.092,w-.012,ridge+.161,h+.038,roof);
  }
  const count=id===586||id===528||id===526||w>7.5?2:1;
  const openingW=id===566?1.981:id===564?1.152:style==='twin'?1.732:style==='shed'?1.673:style==='hip'?1.213:.975;
  const type=style==='green'?slateGreen:style==='twin'||style==='mansard'?cream:lead;
  for(let i=0;i<count;i++){
    const x=(i+.5)*w/count,y=pitchedGable?.597:-.111;
    const lo=z+(pitchedGable?.24:.16),hi=lo+(h-z)*(style==='hip'?.506:style==='shed'?.494:.613);
    const r=openingW*.5;
    for(const s of pair){
      const u=x+s*(r+.065);
      B(u-.088,y-.066,lo-.16,u+.067,ridge+.02,hi+.055,type);
      if(style==='mansard'||style==='twin'){
        B(u-.102,y-.109,lo-.069,u+.11,y+.13,lo+.128,type);
        B(u-.126,y-.173,hi-.116,u+.12,y+.161,hi+.039,type);
      }
    }
    opening(x,y,lo,hi,openingW,hi+.13,type,type,style==='mansard'||id===618,style==='gable'?1:2,i+parseInt(id));
    B(x-r-.161,y-.116,hi+.092,x+r+.169,ridge+.048,hi+.169,type);
    if(style==='hip')hip(x-r-.19,y-.19,x+r+.19,y+.92,hi+.15,hi+.45,.416,lead);
    if(style==='mansard'){
      const a=hi-r;
      arch(x,y-.013,a,r+.08,.118,.123,type,13);
      finial(x,hi+.161,type);
    }
    if(style==='green'||style==='gable'||style==='twin'){
      pediment(x,y-.112,hi+.19,r+.206,.39,type);
      if(style==='twin') {
        for(const u of [x-r*.5,x,x+r*.5])B(u-.028,y-.18,hi+.185,u+.028,y-.1,hi+.365,stone);
      }
    }
    if(style==='twin')B(x-.058,y-.127,lo,x+.058,y+.13,hi+.088,type);
  }
  for(const t of [0,w-.107]){
    const a=v(t,.011,z+.088),b=v(t,ridge,h+.174);
    rod(a,b,.094,mat,4);
    B(t,ridge-.03,h-.092,t+.105,ridge+.137,h+.145,mat);
  }
  cornice(w,z,f.style==='twin'?stone:type,true,true);
}
function bay(f,pattern,l,r,z,h,mat,trim,course) {
  const x=(l+r)/2,dx=r-l,dy=h-z;
  const arc=pattern==='a',or=pattern==='o';
  const broad=pattern>'1'&&pattern<='9';
  const isChecker=f.style==='checker';
  const radius=Math.min(dx*(f.id===564?.194:or?.423:isChecker?.399:broad?.389:.301),arc?dy*.354:or?2.32:1.974);
  const bottom=z+Math.min(dy*.246,.762),top=h-Math.min(dy*.188,.617);
  for(const [a,b] of [[l,x-radius],[x+radius,r]])panel(a,b,0,z,h,mat);
  panel(x-radius,x+radius,0,z,bottom,mat);
  if(or){
    oriel(x,0,bottom-.065,top+.073,radius,.594,trim);
    panel(x-radius,x+radius,0,top,h,mat);
    B(x-radius-.04,-.601,top+.031,x+radius+.04,.19,top+.132,lead);
    if(f.style==='italian'||f.style==='urn')pediment(x,-.123,top+.145,radius+.091,.466,mat);
  }else{
    const bars=arc?1:Math.min(Number(pattern),Math.max(1,Math.round(radius*2/.411)));
    opening(x,0,bottom,top,radius*2,h,mat,trim,arc,bars,parseInt(f.id)+course*6+Math.round(x));
  }
  dress(f,x,bottom,top,radius,pattern,course,mat,trim,l,r);
  if(f.style==='hood'||f.style==='pediment'){
    if((f.style==='hood')===!!course)pediment(x,-.172,top+.242,radius+.23,.302,trim);
    lintel(x,top,radius+.044,trim);
  }
  if(f.style==='coin'||f.style==='step'||f.style==='deco'){
    rod(v(x,-.047,top+.337),v(x,-.136,top+.337),.13,trim,10);
    rod(v(x,-.137,top+.337),v(x,-.162,top+.337),.072,mat,9);
  }
  if(f.style==='roman'||f.style==='italian'||f.style==='odd'||f.style==='barron'){
    if(arc)B(x-.084,-.187,top-.105,x+.084,-.027,top+.282,trim);
    if(f.style==='roman'&&course===1){
      for(let j=0;j<9;j++){
        const u=x-radius+j*radius*.222;
        for(let k=0;k<2;k++)B(u,-.045,bottom-.539+k*.178,u+radius*.193,0,bottom-.39+k*.178,(k+j)%2?mat:trim);
      }
    }
  }
  if(isChecker&&course===1)for(let j=0;j<5;j++)for(let i=0;i<2;i++) {
    const u=l+j*dx*.2,v=z+.04+i*.227;
    B(u,-.108,v,u+dx*.199,.031,v+.221,(i+j)%2?mat:pale);
  }
  if(f.style==='postal'){
    for(const s of pair){
      const b=x+s*(radius+.111);
      B(b-.071,-.139,bottom-.074,b+.071,.134,top+.153,mat);
    }
    lintel(x,top,radius+.121,mat);
  }
  if(f.style==='odd'){
    for(let j=0;j<7;j++){
      const a=bottom+j*(top-bottom)/7;
      B(x-radius-.13,-.058,a,x-radius+.024,.052,a+.119,trim);
      B(x+radius-.024,-.058,a,x+radius+.13,.052,a+.119,trim);
    }
    if(course===2)lintel(x,top,radius,trim);
  }
}
export function elevation(f,w,start,shared=false) {
  if(f.style==='caa')return;
  const {id,style,h}=f,end=spring(f);
  const mat=walls[f.wall],trim=['iron','blind','blade','shed','band'].includes(style)?lead:
    ['italian','urn','checker','twin','mansard','masonic','odd','barron','postal','coin'].includes(style)?cream:stone;
  if(style==='blind'){
    B(0,.021,start,w,.374,h,mat);
    for(let a=0;a<w;a+=.223)B(a,-.018,start,a+.042,.051,h,ash);
    if(id===701) {
      B(.16,-.129,start+.31,w-.16,.02,h-.64,black);
      for(let i=0;i<2;i++) {
        const base=start+1.04+i*1.55;
        label(i===1?'Brass':'Rail',w/2,-.178,base,w*.73,1.13,enamel.gold,.23);
      }
    }
    return;
  }
  frontage(f,w,start,end,mat,trim);
  const rows=f.openings.split('/').filter(Boolean);
  if(!rows.length)panel(0,w,0,start,h,mat);
  const roofInset=style==='attic'?.33:0;
  const roof=end-(style==='barron'?.71:style==='postal'?.72:.328);
  const pitch=(roof-start)/rows.length;
  for(let i=0;i<rows.length;i++){
    const pattern=rows[i],z=start+i*pitch,bays=pattern.length,dx=w/bays;
    const inset=i===2?roofInset:0;
    if(inset)B(0,-.104,z-.086,w,inset+.19,z,trim);
    place(v(0,inset,0),X,()=>{
      for(let j=0;j<bays;j++)bay(f,pattern[j],dx*j,dx*(j+1),z,z+pitch,mat,trim,i);
      if(i>0&&['barron','italian','roman','checker','postal','masonic','odd','edward'].includes(style)){
        B(0,-.113,z-.062,w,.104,z+.073,style==='italian'?mat:trim);
        B(0,-.166,z+.043,w,.07,z+.091,trim);
      }
    });
  }
  if(rows.length)B(0,roofInset,roof,w,roofInset+.34,end,mat);
  if(pitched.has(style))dormers(f,w,end,mat,shared);
  else cornice(w,end,style==='barron'?pale:trim,['italian','postal','odd','barron','urn','roman','checker'].includes(style),
    ['italian','postal','odd','barron','urn','roman','coin','masonic','edward','deco','checker'].includes(style));
  const pilastered=['postal','urn','italian','twin','roman','edward','checker','attic','masonic','step','deco','barron','odd'].includes(style);
  if(pilastered){
    const count=style==='postal'?5:style==='attic'?3:style==='barron'?2:style==='edward'?Math.max(1,Math.round(w/4.83)):1;
    for(let i=0;i<=count;i++){
      const x=i*w/count+(i===0?.078:i===count?-.078:0),r=style==='postal'?.227:.103;
      B(x-r,-.115,start,x+r,.152,end-.216,mat);
      for(const [a,d] of [[-.62,.212],[-.49,.259],[-.36,.3]]){
        B(x-r-.058,-d,end+a,x+r+.066,.171,end+a+.132,style==='postal'||style==='odd'?trim:mat);
      }
      if(style==='postal'){
        if(i===0||i===count)for(let j=0;j<18;j++){
          const bottom=start+j*.47;
          B(x-.287,-.259,bottom,x+.287,.02,bottom+.248,mat);
        }else {
          rod(v(x,-.194,start+.128),v(x,-.194,end-.825),.184,mat,9);
          B(x-.231,-.429,start+.122,x+.231,.061,start+.362,mat);
        }
      }
      if(style==='urn'||style==='postal'||style==='attic')finial(x,h+.069,trim);
    }
  }
  if(style==='step')pediment(w/2,-.082,h+.12,w*.263,.584,mat);
  if(style==='bow'){
    for(let i=0;i<18;i++){
      const a=i*w/18,b=a+w/18;
      const at=t=>v(t,-.104,h+.75*Math.sin(t/w*Math.PI));
      quad(v(a,-.1,h),v(b,-.1,h),at(b),at(a),mat);
      rod(at(a),at(b),.068,trim,5);
    }
  }
  if(style==='lattice'||style==='blade'){
    const paint=style==='lattice'?enamel.red:iron;
    for(let i=0;i<33;i++){
      const z=start+(h-start)*i/33;
      if(style==='lattice'&&i<17)continue;
      B(.035,-.189,z,w-.036,-.068,z+.067,paint);
    }
    for(let i=0;i<=5;i++){
      const x=.056+i*(w-.112)/5;
      B(x-.026,-.226,start,x+.027,-.025,h,paint);
    }
  }
  if(style==='postal') {
    for(const r of [0,w-3.07]){
      B(r,-.372,h+.069,r+3.07,.196,h+.713,mat);
      B(r-.081,-.434,h+.655,r+3.13,.153,h+.782,cream);
      finial(r+.311,h+.726,mat);finial(r+2.75,h+.726,mat);
    }
    for(const x of [3.42,w-3.42]){
      rod(v(x,-.466,13.8),v(x,-1.15,13.8),.033,bronze,5);
      B(x-.38,-.679,8.5,x+.38,-.622,13.81,enamel.wine);
      for(let j=0;j<5;j++)panel(x-.19,x+.19,-.69,12.78-j*.83,12.89-j*.83,cream);
    }
  }
}
