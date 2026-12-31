import {cheeseCase} from './baldwin-bakery.js';
import {curry,fruit,taqueria} from './baldwin-kitchen.js';
// Toronto HCD vol 2 p.44. Coal and Curry occupies the former Leaf Doner
// unit; the black fascia, pendant pair and printed glass are from the
// later exterior photo. Rear depths, sticker graphics and counter stock
// are interpretations. The doorway notch comes from market-limits.
import {B,v,M,rod,quad,tri,pipe,under,side,paint,wall,cream,iron,brass,
  lead,zinc,ash,limestone,shadow,satin,glass,maple,fir,tar,glow,ink,
  ellipse,ring,line,ledge,arc,door,casing,panel,sash,gable} from './market-joinery.js';
const sun=new M(0xf0c521,.256), buff=new M(0xd0a63d,.0215),
  canary=new M(0xdfaf26,.0215), stone=new M(0xbaa79b,.0215),
  mint=new M(0x65c6bb,.217), white=paint.white;
function casework(l,r,z,t,m,n,finish){
  const d=2.637;
  panel(l,r,d,z,t,finish);
  side(l,-.025,d,z,t,limestone);
  side(r,-.025,d,z,t,limestone,true);
  under(l,r,0,d,z,ash);
  under(l,r,0,d,t,cream,true);
  panel(l,r,.087,z,t,glass);
  casing(l,r,-.042,z,t,m,.059);
  for(let i=1;i<n;i++){
    const x=l+i*(r-l)/n;
    B(x-.026,-.041,z,x+.026,.105,t,m);
  }
  B(l,-.077,z-.048,r,.202,z+.015,m);
  B(l,-.03,t-.418,r,.092,t-.367,m);
  under(l+.098,r-.097,.446,.523,t-.094,glow,true);
}
// Wide bargeboards, with cutout gingerbread belonging only to 180/178.
function peak(l,r,h,rise,m,lace){
  const x=(l+r)/2;
  gable(l,r,h,rise,m,white,'plain',5.451);
  for(const s of [-1,1]){
    const u=x+s*(r-l)/2, a=v(u,-.193,h-.177), b=v(x,-.193,h+rise-.177);
    rod(a,b,.097,white,5);
    rod(v(u,-.192,h+.018),v(x,-.192,h+rise+.018),.044,lead,5);
    rod(v(u,-.174,h-.27),v(u,-.174,h+.047),.074,white,5);
    if(lace){
      for(let j=1;j<=8;j++){
        const k=j*.106, px=x+(u-x)*k, z=h+rise*(1-k)-.283;
        ring(px,-.196,z,.098,.105,white,.033,9);
      }
      rod(v(x,-.152,h+.36),v(x+s*(r-l)*.197,-.152,h+rise*.538),.039,white,5);
    }
  }
  if(lace){
    B(x-.658,-.158,h+.188,x+.661,-.063,h+.299,white);
    for(let i=-5;i<=5;i++){
      const dz=rise*(1-2*Math.abs(i*.115)/(r-l))-.331;
      pipe(x+i*.115,-.134,h+.286,h+dz,.021,cream,5);
    }
  }else{
    B(x-.396,-.14,h+.033,x+.396,-.084,h+.943,ash);
    casing(x-.406,x+.406,-.17,h+.026,h+.956,white,.054);
    panel(x-.341,x+.341,-.147,h+.084,h+.465,glass);
    for(const k of [-1,0,1])B(x+k*.171-.012,-.164,h+.074,x+k*.171+.012,-.144,h+.476,white);
    for(let j=0;j<6;j++)B(x-.341,-.187,h+.468+j*.07,x+.341,-.139,h+.513+j*.07,cream);
  }
}
export function cheeseMagic(e,h){
  const {l,r,a,b,d}=e,w=r-l,m=(l+r)/2,z=.767,t=3.047;
  const p=l+.192,q=a-.092;
  door(e,t,sun,false,sun);
  panel(l,p,0,0,t,sun);panel(q,a,0,0,t,sun);panel(b,r,0,0,t,sun);
  panel(p,q,0,0,z,sun);
  casework(p,q,z,t,paint.scarlet,2,fir);
  B(p,-.063,t-.375,q,.023,t-.049,cream);
  for(let x=p+.042;x<q;x+=.079)panel(x,x+.013,-.067,t-.368,t-.056,paint.gray);
  cheeseCase(p,q,z);
  const c=(p+q)/2;
  // HCD p.44. Preserve the staggered left montage and the upper part
  // of the right sheet. Below it the display case is visible from the street.
  for(const [j,[dx,k,sw,sh,col]] of [
    [.084,1.611,.281,.255,paint.bronze],
    [.428,2.104,.327,.228,paint.cream],
    [.101,1.921,.288,.472,paint.ink]].entries()){
    const x=p+dx;
    panel(x,x+sw,.047,k,k+sh,col);
    const pt=(f,g,y=.033)=>v(x+sw*f,y,k+sh*g);
    if(j===0||j===3){
      ellipse(x+sw*.51,.034,k+.564*sh,sw*.823,sh*.558,cream,12);
      ellipse(x+sw*.458,.03,k+.536*sh,sw*.457,sh*.348,j?paint.mango:paint.wine,9);
    }else if(j===1||j===4){
      quad(pt(.12,.28),pt(.88,.28),pt(.88,.47),pt(.12,.47),paint.wine);
      tri(pt(.12,.47),pt(.88,.47),pt(.32,.866),sun);
      for(const f of [.265,.417,.558])ellipse(x+sw*f,.029,k+sh*(f===.417?.679:.559),.025,.017,paint.bronze,7);
    }else{
      for(let s=0;s<3;s++){
        const h=.266+s*.173,o=.086*s;
        quad(pt(.124+o,h),pt(.654+o,h+.09),pt(.629+o,h+.248),pt(.099+o,h+.158),s===1?sun:cream);
      }
    }
    panel(x+.031,x+sw-.038,.031,k+.037,k+.061,white);
  }
  // Plate 44 has a large sheet to the right and photo collages to
  // the left. Keep the lower central view open, not a blank full sheet.
  panel(c+.26,c+.676,.04,1.984,2.394,white);
  for(let i=0;i<5;i++){
    const y=2.034+i*.067;
    panel(c+.291,c+.456+.023*(i%4),.035,y,y+.013,paint.bronze);
    panel(c+.583,c+.641,.035,y,y+.014,paint.wine);
  }
  for(const [x,k,s,col] of [[q-.193,1.693,.109,sun],[q-.151,1.865,.121,paint.sky],
    [q-.183,2.072,.134,paint.red]]){
    ellipse(x,.031,k,s,s,col,10);ring(x,.026,k,s*.56,s*.56,white,.017,10);
  }
  line('Cheese Magic',p+.683,-.023,.451,1.226,.153,paint.wine,2,0,.189);
  casing(a,b,-.035,.174,t,paint.wine,.053);
  for(const x of [a+.083,b-.131])B(x,d-.11,.223,x+.047,d-.074,2.368,sun);
  casing(b+.02,r-.021,-.028,.217,2.384,paint.wine,.034);
  for(const k of [.364,1.013,1.677])casing(b+.075,r-.077,-.046,k,k+.546,paint.bronze,.026);
  panel(l,r,0,t,4.167,canary);
  B(l,-.241,t,r,-.018,4.154,sun);
  for(const [u,k,s] of [[.075,3.981,.177],[.206,3.156,.108],[.402,3.992,.114],[.567,3.197,.153],[.811,3.963,.192],[.948,3.246,.226]])
    ellipse(l+w*u,-.249,k,s,s*.844,paint.ivory,11);
  line('Cheese Magic',m,-.259,3.613,w-.422,.591,paint.wine,2,.027,.239);
  B(l,-.258,t-.034,r,-.016,t+.131,paint.red);
  for(const x of [l+.535,r-.489]){
    rod(v(x,-.059,4.236),v(x,-.728,4.427),.019,iron,5);
    B(x-.128,-.805,4.343,x+.128,-.623,4.451,lead);
    under(x-.101,x+.101,-.789,-.65,4.338,glow,true);
  }
  const k=l+w*.691;
  sash(l,k,4.167,h,canary,'a',white,white);
  sash(k,r,4.167,h,buff,'w',ash,cream);
  arc((l+k)/2,-.144,h-.729,.913,.446,.131,white,13);
  ledge(k,r,.213,h-.188,.162,cream);
  peak(l+.108,k+.112,h,2.268,cream,false);
}
// Single-line enamel script on the Coal and Curry fascia.
function lettering(origin,y,z,w){
  const strokes={
    c:[0,.21,.54,.85,.21,.95,.02,.66,0,.28,.18,.063,.57,.117,.84,.414],
    o:[0,.415,.17,.834,.403,.843,.506,.695,.472,.281,.26,.063,.06,.134,.031,.379,.18,.752,.392,.821,.463,.514,.618,.361,.84,.411],
    a:[0,.413,.144,.762,.404,.881,.563,.768,.431,.25,.211,.083,.033,.191,.013,.421,.127,.72,.359,.88,.563,.723,.496,.302,.571,.098,.84,.411],
    l:[0,.414,.282,.975,.416,1.672,.366,1.991,.187,1.886,.102,1.298,.13,.527,.333,.106,.573,.072,.84,.411],
    n:[0,.411,.155,.892,.134,.192,.389,.709,.555,.82,.656,.732,.66,.211,.737,.111,.921,.403],
    d:[0,.415,.189,.808,.364,.841,.561,.68,.304,.156,.123,.067,.024,.206,.036,.459,.179,.739,.367,.852,.559,.642,.796,1.633,.789,1.923,.622,1.786,.51,1.23,.483,.645,.623,.162,.799,.069,.981,.414],
    u:[0,.406,.142,.788,.081,.251,.206,.094,.398,.182,.624,.831,.544,.222,.649,.106,.844,.419],
    r:[0,.404,.234,.796,.229,.97,.114,.875,.208,.694,.496,.679,.417,.259,.507,.076,.653,.19,.84,.417],
    y:[0,.406,.091,.746,.034,.293,.146,.081,.373,.268,.55,.826,.437,-.728,.301,-1.044,.186,-.941,.213,-.493,.622,.217,.984,.738],
  };
  let u=0;
  for(const letter of 'coal and curry'){
    if(letter===' '){u+=.697;continue}
    const a=strokes[letter],at=i=>v(origin+(u+a[i])*w/11.749,y,z+a[i+1]*.134);
    for(let i=2;i<a.length;i+=2)rod(at(i-2),at(i),.0093,white,4);
    u+=a[a.length-2];
  }
}
export function coalCurry(e,h){
  const {l,r,a,b}=e,w=r-l,t=2.91,p=l+.312,q=a-.045,k=l+w*.547;
  const black=new M(0x26272a,.0215);
  panel(l,p,0,0,t,black);panel(q,a,0,0,t,ink);panel(b,r,0,0,t,black);
  panel(p,q,0,0,.618,ink);
  for(let j=0;j<6;j++)B(p,-.051,.123+j*.081,q,.008,.162+j*.081,paint.charcoal);
  door(e,t,ink);
  for(let j=0;j<21;j++)B(b-.014,.035,.223+j*.117,b+.031,e.d-.093,.278+j*.117,paint.charcoal);
  casework(p,q,.618,t,ink,2,shadow);
  const u=(p+q)/2;
  for(const x of [(p+u)/2,(u+q)/2]){
    pipe(x,.475,t-.516,t,.009,ink,5);
    pipe(x,.475,t-.582,t-.496,.041,lead,6);
    rod(v(x,.475,t-.65),v(x,.475,t-.557),.164,zinc,10,.046);
    pipe(x,.475,t-.664,t-.646,.151,glow,9);
  }
  curry(p,q,.618,t);
  for(const [i,j] of [[p+.054,u-.058],[u+.051,q-.044]]){
    panel(i,j,.043,.685,1.381,ink);
    casing(i,j,.041,.685,1.381,paint.ivory,.011);
    const left=i<u;
    for(const [q,w,h]of (left?[[.19,.217,.105],[.491,.293,.13],[.79,.221,.071]]:[[.318,.298,.132],[.701,.377,.099]])){
      const x=i+(j-i)*q;
      ellipse(x,.031,.897,w,h,white,11);
      ellipse(x,.029,.913,w*.84,h*.86,wall.warm,10);
      for(const dx of [-.17,.143])ellipse(x+w*dx,.021,.928,w*.329,h*.493,paint.orange,6);
    }
    panel(i+.016,j-.016,.035,1.125,1.354,wall.ox);
    for(const [q,z,d]of [[.408,1.202,.083],[.502,1.247,.107],[.639,1.263,.121],[.747,1.207,.109],[.871,1.242,.068]]){
      const x=i+(j-i)*q;
      ellipse(x,.023,z,d,d*.88,paint.orange,7);
      ellipse(x+.012,.019,z+.009,d*.821,d*.634,wall.rust,7);
    }
  }
  line('TANDOORI CHICKEN TIKKA',(p+u)/2,.013,1.022,u-p-.171,.067,paint.ivory,2);
  for(const [j,s] of ['SPICE','SMOKE','FLAME'].entries())line(s,u+.217,.011,1.147+j*.068,.216,.055,white,2);
  panel(l,r,0,t,3.972,black);
  B(l+.018,-.177,t,r-.019,-.013,3.944,paint.ink);
  B(l,-.232,3.938,r,.041,4.012,wall.warm);
  const c=l+w*.247;
  ellipse(c,-.21,3.421,.693,.693,ink,26);
  ring(c,-.213,3.421,.326,.326,white,.008,26);
  arc(c,-.221,3.408,.237,.222,.012,white,13,.396,2.718);
  arc(c,-.221,3.429,.238,.217,.012,white,12,3.661,5.557);
  ellipse(c+.161,-.225,3.275,.098,.078,white,11);
  line('coal and curry',c,-.23,3.414,.587,.053,white,1,0,.11);
  line('BAR & GRILLS',c,-.23,3.344,.358,.033,white);
  lettering(l+w*.393,-.192,3.379,w*.472);
  sash(l,k,3.972,h,buff,'a',white,white);
  const mid=(l+k)/2;
  B(mid-.059,-.061,4.544,mid+.059,.166,h-.647,white);
  arc(mid,-.127,h-.729,.681,.357,.111,white,14);
  for(const [i,j] of [[k,k+(r-k)*.449],[k+(r-k)*.449,r]]){
    sash(i,j,3.972,h,buff,'w',cream,white);
    B(i+.084,-.096,h-.486,j-.084,.047,h-.31,white);
  }
  ledge(k,r,.166,h-.131,.136,white);
  peak(l+.025,k+.043,h,2.171,buff,true);
}
export function frutaLibre(e,h){
  const {l,r,a,b}=e,w=r-l,t=2.919,p=l+.134,q=r-.172,u=l+w*.571;
  panel(l,p,0,0,t,mint);panel(q,r,0,0,t,mint);
  door(e,t,paint.aqua,false,ink);
  panel(p,a,0,0,.376,white);
  panel(b,q,0,0,.661,paint.yellow);
  casework(p,a,.376,t,mint,1,paint.bottle);
  casework(b,q,.661,t,paint.aqua,2,stone);
  for(const [x,z,s,m] of [[p+.22,.736,.193,paint.orange],[p+.612,1.11,.223,paint.lime],[p+.337,1.494,.263,paint.rose]]){
    ellipse(x,.024,z,s*2,s*2,m,13);
    ring(x,.018,z,s,s,cream,.025,14);
    for(let j=0;j<6;j++){
      const th=j*Math.PI/3;
      rod(v(x,.011,z),v(x+.844*s*Math.cos(th),.011,z+.844*s*Math.sin(th)),.007,cream,4);
    }
  }
  fruit(p,a,.376,t);
  taqueria(b,q,.661,t);
  panel(l,r,0,t,3.74,stone);
  B(l,-.123,t,u,-.011,3.726,mint);
  B(u,-.146,t,r,-.014,3.712,paint.yellow);
  casing(l+.048,u-.042,-.136,t+.038,3.678,white,.039);
  line('Fruta Libre',(l+u)/2,-.148,3.321,u-l-.257,.352,paint.leaf,2,.02,.161);
  line('TACOS 101',(u+r)/2,-.159,3.313,r-u-.269,.412,ink,2,.023);
  for(const x of [l+.069,a-.062,q+.057])B(x-.044,-.102,.149,x+.046,.007,3.706,mint);
  line('TACOS 101',(b+q)/2,-.016,.324,q-b-.57,.208,paint.maroon,2);
  const k=l+w*.494;
  sash(l,k,3.74,h,stone,'a',white,white);
  sash(k,k+w*.277,3.74,h,stone,'w',white,limestone);
  sash(k+w*.277,r,3.74,h,stone,'a',cream,limestone);
  ledge(l,r,.138,h-.091,.12,white);
  peak(l+.045,k,h,2.189,stone,true);
}
