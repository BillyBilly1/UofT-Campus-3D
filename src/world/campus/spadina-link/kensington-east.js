// Toronto, Kensington Market HCD vol. 2, pp. 118 and 121. Each of the
// six houses has its own brickwork, roof and conversion history. The
// two southernmost bays follow the setback of the city survey. Heights
// within each volume are proportional estimates from the public plates.
import {shopEntry} from './kensington-parlours.js';
import {eastBays} from './kensington-east-plan.js';
import {hall} from './oxford-terrace.js';
import {v,M,B,rod,pipe,span,quad,tri,panel,side,sash,under,door,display,blade,shade,line,
  cream,brass,zinc,iron,ash,limestone,lead,maple,fir,wall,paint,glass,lit,tar,
  gable,arc,ellipse,ledge,streetShop,casing} from './market-joinery.js';

const pink=new M(0xce8278,.0215), terracotta=new M(0xa94c41,.0214),
  lath=new M(0x9a7653,.262), lime=new M(0xced2be,.0215),
  oxblood=new M(0x742f30,.0215), chocolate=new M(0x5a4134,.256),
  straw=new M(0xbc9558,.234);

function gallery(e,z,d,m,balcony,sidewalk=true){
  const {l,r}=e;
  for(const u of [l+.133,r-.133]){
    B(u-.062,-d-.062,.126,u+.062,-d+.062,z,m);
    for(const h of [.151,.664,z-.389,z-.218])
      B(u-.083,-d-.089,h,u+.083,-d+.091,h+.087,m);
    rod(v(u,-d,z-.463),v(u,-d+.491,z-.122),.047,m,4);
  }
  B(l+.008,-d-.131,z-.153,r-.008,.023,z-.066,m);
  B(l+.004,-d-.143,z-.066,r-.004,.038,z,sidewalk?maple:lead);
  for(let x=l+.1;x<r-.014;x+=.199)
    B(x-.022,-d-.152,z-.191,x+.022,-d+.047,z-.087,chocolate);
  if(balcony){
    for(const h of [z+.089,z+.993])B(l+.042,-d-.018,h,r-.042,-d+.051,h+.059,m);
    for(let u=l+.082;u<r-.087;u+=.118)B(u-.021,-d,z+.031,u+.021,-d+.033,z+1.027,m);
    for(const x of [l+.099,r-.099]){
      B(x-.043,-d-.027,z,x+.043,-d+.074,z+1.104,m);
      B(x-.026,-d,z+.996,x+.026,.002,z+1.048,m);
      for(let y=-d+.131;y<0;y+=.127)B(x-.017,y,z,x+.017,y+.038,z+1.006,m);
    }
  }
}
function bay39(e,z){
  const {b,r}=e,p=[[b+.29,0],[b+.862,-.612],[r-.748,-.612],[r-.193,0]];
  for(let j=0;j<3;j++)span(p[j],p[j+1],w=>{
    panel(0,w,0,.117,1.119,lime);
    panel(0,w,0,2.988,z,cream);
    panel(0,w,.789,1.114,3.05,paint.charcoal);
    panel(0,w,.069,1.119,2.988,glass);
    under(0,w,-.056,.808,1.119,maple);
    under(0,w,-.056,.807,2.988,cream,true);
    for(const h of [1.119,2.071,2.636,2.957])B(0,-.043,h,w,.117,h+.047,cream);
    for(const x of [0,w-.052])B(x,-.061,1.098,x+.052,.14,3.016,cream);
    if(j===1){
      const x=w*.42;
      B(.047,.216,1.122,w-.039,.658,1.231,maple);
      // Break the dark lower light with a seat cushion and a reading lamp.
      B(.121,.283,1.234,w*.672,.588,1.351,paint.ivory);
      for(const [dx,h] of [[-.232,.258],[.148,.194]]){
        const p=x+dx;
        B(p-.171,.443,1.351,p+.172,.583,1.351+h,dx<0?paint.bottle:chocolate);
      }
      const u=w*.821;
      pipe(u,.394,1.232,1.774,.023,brass,6);
      rod(v(u,.394,1.643),v(u,.394,1.871),.164,lit.gold,9,.103);
    }
    for(let x=.133;x<w-.093;x+=.17)B(x-.01,.024,2.669,x+.015,.103,2.992,cream);
    ledge(0,w,.138,1.026,.1,lead);
    casing(.08,w-.08,-.048,.39,.948,cream,.047);
  });
  under(b+.285,r-.188,-.616,.18,z,lead);
}
// Paired small round heads set below larger coloured brick surrounds.
function lunette(x,y,z,r,m){
  ellipse(x,y,z,2*r,1.18*r,glass,18);
  panel(x-r,x+r,y-.017,z-r*.603,z,m);
  arc(x,y-.043,z,r,r*.597,.053,m,18);
  for(let i=1;i<6;i++){
    const a=Math.PI*i/6;
    rod(v(x,y-.06,z),v(x+.989*r*Math.cos(a),y-.06,z+.592*r*Math.sin(a)),.014,m,4);
  }
}
function timberGable(l,r,z,h,m,trim){
  const c=(l+r)*.5;
  gable(l,r,z,h,m,trim,'loft',5.693);
  for(const s of [-1,1]){
    for(let i=0;i<6;i++){
      const t=.092+i*.061,u=c+(r-l)*s*(.5-t);
      B(u-.06,-.226,z+2*t*h-.278,u+.059,-.071,z+2*t*h-.12,trim);
    }
  }
  B(c-.026,-.18,z+h-.246,c+.026,-.047,z+h+.196,iron);
}
function homes(e,h){
  const {l,r,x,a,b,no}=e;
  if(no==='39'){
    hall({...e,r:b+.295},3.565,lime,cream,paint.ink,false);
    panel(r-.196,r,0,0,3.565,lime);
    bay39(e,3.565);
    gallery(e,3.511,1.497,cream,false,false);
    // Green house. The cast-iron return crosses the bay, clear of the steps.
    const post=r-.194, start=x+.614;
    for(const u of [start,.5*(start+post),post]) {
      pipe(u,-1.452,.148,1.593,.032,iron,7);
      pipe(u,-1.452,1.544,1.602,.051,lead,7);
    }
    for(const z of [.309,.426,1.364,1.516])B(start,-1.477,z,post,-1.434,z+.033,iron);
    for(let u=start+.113;u<post-.05;u+=.122){
      B(u-.009,-1.463,.331,u+.011,-1.442,1.503,iron);
      B(u-.02,-1.478,1.274,u+.021,-1.435,1.322,iron);
    }
    for(const u of [l+.126,r-.124])B(u-.158,-1.53,3.364,u+.158,-1.204,3.539,cream);
    B(l-.074,-1.678,3.499,r+.024,-1.566,3.571,lead);
    for(const [u,v]of [[l,l+1.811],[l+1.811,r]])sash(u,v,3.565,h,lime,'w',cream,limestone);
    for(let k=0;k<12;k++)ledge(l,r,.021,h-.767+k*.051,.012,lime);
    ledge(l,r,.231,h-.154,.137,cream);
    timberGable(l-.079,r-.019,h,2.091,lime,cream);
  }else if(no==='41'){
    hall(e,3.691,pink,paint.cream,cream,true);
    const end=a-.577;
    const u=(l+a)*.5;
    B(u-.634,.321,.872,u+.631,.745,.959,maple);
    for(const dx of [-.439,.388])B(u+dx-.022,.443,.196,u+dx+.027,.717,.876,chocolate);
    for(const [dx,z,r] of [[-.372,1.103,.116],[.066,1.207,.084]]){
      pipe(u+dx,.48,.963,z,r,terracotta,9);
      for(const j of [-1,0,1])
        rod(v(u+dx,.487,z),v(u+dx+j*.129,.51,z+.287-.064*j*j),.018,paint.spruce,6,.049);
    }
    pipe(u+.447,.533,.956,1.681,.021,brass,7);
    rod(v(u+.447,.533,1.523),v(u+.447,.533,1.749),.157,lit.gold,9,.112);
    B(a-.156,-.307,2.638,a-.039,-.031,2.756,iron);
    pipe(a-.094,-.236,2.469,2.641,.093,lit.gold,7);
    B(end,-1.517,3.188,r-.022,.021,3.384,paint.charcoal);
    B(end-.075,-1.573,3.373,r+.003,.073,3.466,lead);
    B(end-.018,-1.538,3.144,r-.017,-1.48,3.238,chocolate);
    for(const u of [a-.261,r-.126]){
      B(u-.066,-1.391,.141,u+.066,-1.243,3.236,paint.maroon);
      for(const h of [.202,.421,2.927,3.072])B(u-.114,-1.432,h,u+.114,-1.197,h+.113,chocolate);
      rod(v(u,-1.319,2.735),v(u,-.579,3.173),.044,paint.wine,5);
    }
    under(end+.1,r-.1,-1.363,-.113,3.183,wall.brown,true);
    sash(l,l+2.876,3.691,h,pink,'a',cream,wall.red);
    sash(l+2.876,r,3.691,h,pink,'w',cream,wall.red);
    // Plate 118, second from the right. The brick over the sash
    // changes course at the flat band below the shared pink gable.
    const sill=3.691+.218*(h-3.691),top=h-.162*(h-3.691);
    const west=l+1.438,east=(l+2.876+r)*.5;
    for(const [x,w]of [[west,1.696],[east,1.14]]){
      B(x-w/2,-.151,sill-.152,x+w/2,-.038,sill-.093,terracotta);
      for(let j=0;j<7;j++){
        const u=x+(j-3)*w/7, z=top+.054-(x===west?.136*Math.pow((j-3)/3,2):0);
        B(u-w/15,-.139,z,u+w/15,-.045,z+.179,wall.red);
      }
    }
    // The rain leader follows the outer pier, well clear of the leaf.
    pipe(r-.073,-.143,3.451,h,.028,zinc,7);
    for(const z of [3.574,h-.417])B(r-.118,-.18,z,r-.03,.018,z+.033,iron);
    B(l+.037,-.123,h-.164,r-.044,.083,h-.084,pink);
    const c=l+.149;
    for(let z=.286;z<h-.043;z+=.204)B(c-.129,-.076,z,c+.129,.014,z+.084,terracotta);
    // The pink gable is shared with the eastern half of 43.
    gable(l-2.042,l+2.987,h,2.487,pink,cream,'plain',5.488);
    lunette(l+.523,-.125,h+.364,1.026,cream);
    ledge(l-2.047,l+3.015,.169,h+.052,.093,cream);
  }else if(no==='43'){
    hall(e,3.722,oxblood,chocolate,paint.maroon);
    gallery({...e,r:l+2.114},3.651,2.109,lath,true);
    // The timber guard terminates before the pink bay. Expose a narrow
    // fascia and the diagonal sill connection under the set-back dormer.
    B(l+1.919,-.228,3.489,l+2.093,.028,h,oxblood);
    B(l+.067,-2.31,3.442,l+2.094,-2.193,3.541,chocolate);
    rod(v(l+2.016,-2.078,3.424),v(l+2.016,-1.366,3.143),.058,lath,5);
    B(l+.187,-.318,h-.071,l+1.907,.182,h+.055,chocolate);
    sash(l,l+2.114,3.722,h,oxblood,'g',chocolate,wall.warm);
    sash(l+2.114,r,3.722,h,pink,'a',cream,terracotta);
    gable(l+.222,l+1.864,h,.763,wall.grey,cream,'loft',3.691);
    for(const u of [l+.3,l+1.763])side(u,.17,1.92,h,h+.568,lead,u>l+1);
  }else if(no==='45'){
    hall(e,3.722,wall.brown,cream,chocolate,true);
    gallery(e,3.651,2.109,lath,true);
    sash(l,l+2.974,3.722,h,wall.brown,'a',chocolate,limestone);
    for(const u of [l+.137,r-.145]){
      B(u-.103,-2.214,3.217,u+.106,-1.938,3.448,lath);
      B(u-.121,-2.241,3.392,u+.129,-1.917,3.471,chocolate);
      rod(v(u,-2.041,2.797),v(u,-1.366,3.431),.069,lath,6);
    }
    arc(l+1.483,-.106,h-.733,.738,.217,.052,cream,12);
    B(l+.064,-2.307,3.445,r-.028,-2.217,3.538,chocolate);
    sash(l+2.974,r,3.722,h,oxblood,'g',chocolate,wall.warm);
    timberGable(l+.026,l+3.379,h,2.356,wall.ox,cream);
    for(const u of [l+.354,l+2.525])B(u-.077,-.183,6.895,u+.078,.11,7.399,chocolate);
  }
}
function twin(e,h){
  const {l,r,no,x}=e,corner=no==='49',m=corner?wall.ox:terracotta;
  if(corner){
    streetShop(e,wall.honey,chocolate,'usato',2.937,.24,2);
    blade(l+.067,r-.061,2.636,3.101,paint.bottle,paint.gold,'USATO');
  }else{
    hall(e,3.192,wall.ox,chocolate,paint.maroon,true);
    // The canopy of 47 is rounded along both shoulders (HCD p.121).
    // The existing poles, fascia limits and entry clearance are unchanged.
    const {a,b}=e,front=-3.642,end=-.155,heel=2.27;
    const p=(i,y,d=0)=>v(x+1.218*Math.cos(i*Math.PI/10),y,heel+(.766+d)*Math.sin(i*Math.PI/10));
    for(let j=0;j<10;j++){
      const m=j===0||j===9?paint.ivory:paint.cream;
      quad(p(j,front),p(j,end),p(j+1,end),p(j+1,front),m);
      quad(p(j,front,-.015),p(j+1,front,-.015),p(j+1,end,-.015),p(j,end,-.015),cream);
      for(const y of [front,-2.639,-1.402,end])rod(p(j,y,-.018),p(j+1,y,-.018),.022,zinc,5);
    }
    for(const j of [2,5,8])rod(p(j,front,-.025),p(j,end,-.025),.019,zinc,6);
    for(const s of [-1,1]){
      const k=x+s*1.218;
      rod(v(k,front,2.263),v(k,end,2.263),.026,zinc,6);
      pipe(k,front,.137,2.281,.029,zinc,6);
      B(k-.023,front,2.126,k+.023,end,2.282,paint.cream);
      B(k-.048,front-.03,.14,k+.048,front+.674,1.011,paint.aqua);
      B(k-.051,front-.04,1.011,k+.051,front+.69,1.051,cream);
      B(k-.051,front-.035,.137,k+.051,front+.688,.236,iron);
      for(let j=0;j<4;j++){
        const y=front+.066+j*.177;
        B(k-.051,y,.226,k+.051,y+.018,1.003,paint.sky);
      }
      // Paving margins and inset nosing surround the existing threshold.
      B(x+s*.805-.052,front+.012,.144,x+s*.805+.052,.002,.151,wall.ox);
      B(x+s*.833-.049,-.042,.146,x+s*.833+.048,.009,.491,wall.rust);
    }
    for(let j=0;j<7;j++) {
      const y=front+.046+j*.509;
      B(x-.749,y,.143,x+.748,y+.015,.152,wall.grey);
      const u=x+(j%2?.213:-.298);
      B(u-.008,y+.016,.143,u+.008,y+.502,.152,wall.grey);
    }
    B(a-.071,-.159,.146,b+.078,-.06,.164,limestone);
    B(a+.044,-.916,.145,b-.044,-.223,.158,tar);
    for(let j=0;j<6;j++)B(a+.062,-.881+j*.111,.156,b-.072,-.857+j*.111,.16,lead);
    for(const p of [a-.102,b+.102]){
      B(p-.044,-.098,1.762,p+.047,.012,2.126,paint.charcoal);
      B(p-.038,-.103,1.82,p+.041,-.097,2.041,lit.gold);
    }
  }
  if(corner)panel(l,r,0,2.937,3.192,m);
  gallery(e,3.322,2.791,lath,true);
  const u=corner?l+.157:r-3.218,k=corner?l+3.093:r-.134;
  const a=corner?k:l,b=corner?r:u;
  sash(a,b,3.192,h,m,corner?'g':'a',cream,wall.red);
  if(corner)panel(l,u,0,3.192,h,m);else panel(k,r,0,3.192,h,m);
  sash(u,k,3.192,h,m,'a',cream,terracotta);
  timberGable(u-.098,k+.07,h,corner?2.662:2.969,m,cream);
  for(const v of [u+.153,k-.117])B(v-.079,-.142,3.263,v+.082,.029,h+.136,wall.red);
}
function trade(e){
  const {no,l,r,x,a,b}=e;
  if(no==='51'){
    streetShop(e,wall.rust,paint.maroon,'tibet',2.598,.521,2);
    panel(l,r,0,2.598,3.15,wall.ox);
    blade(l+.048,r-.079,2.627,3.128,paint.wine,paint.yellow,'TIBET CAFE & BAR');
    for(let i=0;i<13;i++){
      const u=l+.219+i*.286;
      const z=2.442-.216*Math.sin(i*Math.PI/12);
      const m=[paint.blue,cream,paint.red,paint.green,paint.gold][i%5];
      panel(u,u+.219,-.081,z-.233,z,m);
    }
  }else if(no==='53'){
    streetShop(e,wall.grey,paint.ink,'atelier',2.711,.652);
    shopEntry(e,2.711);
    panel(l,r,0,2.711,3.15,wall.grey);
    B(l,-.087,3.139,r,.213,3.395,wall.grey);
    B(l-.012,-.127,3.379,r+.012,.238,3.433,lead);
    shade(l+.178,r-.149,-.115,3.011,.716,.34,cream,paint.bottle,.23);
    for(const [j,dx] of [.466,.745,2.317].entries()){
      const u=l+dx,d=j===0?.316:.474,h=[.831,.768,.968][j];
      rod(v(u,d,.653),v(u,d,h),.071,j===0?wall.ox:wall.warm,8,.112);
      pipe(u,d,h-.029,h,.117,cream,8);
      for(let n=0;n<5;n++){
        const k=n*1.257+.6*j;
        rod(v(u,d,h),v(u+.121*Math.cos(k),d+.124*Math.sin(k),h+.134+.062*(n%3)),.044,n%2?paint.green:paint.spruce,5,.006);
      }
    }
  }else{
    streetShop(e,wall.brown,paint.ink,'lostGen',2.601,.194,3);
    panel(l,r,0,2.601,3.15,wall.brown);
    blade(l+.097,r-.076,2.685,3.127,paint.ink,paint.cream,'LOST GEN VINTAGE');
    for(const u of [l+.483,l+2.238,r-.515]){
      B(u-.062,-.181,3.097,u+.061,.042,3.157,lead);
      B(u-.103,-.227,3.05,u+.098,-.089,3.097,lit.gold);
    }
  }
}
export function eastFront(id,i,w,h){
  if(id===140620&&i===2){
    panel(0,w,0,0,3.15,wall.brown);
    const parts=[0,2.221,4.799,6.58,w];
    for(let k=0;k<4;k++)sash(parts[k],parts[k+1],3.15,h,k<2?wall.ox:wall.brown,k===2?'a':'w',cream,limestone);
    ledge(0,w,.184,h-.118,.148,wall.red);
    return true;
  }
  const rows=eastBays(id,i,w);
  if(!rows)return false;
  if(id===140620)panel(0,rows[0].l,0,0,h,wall.ox);
  for(const e of rows){
    if(id===140625)trade(e);
    else if(+e.no>=47)twin(e,h);
    else homes(e,h);
  }
  return true;
}
