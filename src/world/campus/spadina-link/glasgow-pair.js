// Street-side observations, October 2020. The returns follow the City
// outline. Frame profiles, room fittings and porch depth are estimates.
import {B,M,panel,casing,side,under,lead,glass,cream,iron,ink,brass,glow,stone,
  shadow,satin,oak,maple,pipe,paint,line} from './detail.js';
import {glasgowDoors} from './glasgow-plan.js';
const wood=new M(0x4c3027,.0218), siding=new M(0xe4e1da,.32),
  render=new M(0xe5c363,.0217),screen=new M(0xbfc3be,.37),
  edge=new M(0xbfbcb4,.32), linen=new M(0xbab5ac,.36), ochre=new M(0x995f3e,.0218);
function skin(l,r,z,t,white){
  if(r<=l||t<=z)return;
  panel(l,r,0,z,t,white?siding:render);
  if(white)for(let i=Math.ceil(z/.121);i*.121+.01<t;i++)
    panel(l,r,-.006,i*.121,i*.121+.009,edge);
}
function room(l,r,z,t,upper,white){
  const x=(l+r)/2,w=r-l, d=upper?1.715:2.211;
  for(const a of [l,r]){
    side(a,0,.146,z,t,wood,a===r);
    side(a,.146,d,z,t,cream,a===r);
    B(a-.039,-.062,z-.037,a+.039,.139,t+.046,wood);
  }
  under(l,r,0,d,z,stone);under(l,r,0,d,t,cream,true);
  panel(l,r,d,z,t,upper?shadow:oak);
  B(l-.089,-.164,z-.081,r+.086,.181,z+.026,white?wood:stone);
  B(l-.074,-.093,t-.012,r+.074,.161,t+.071,wood);
  B(l-.091,-.111,t+.066,r+.093,.037,t+.089,lead);
  const count=white&&!upper?2:(!white&&!upper?3:1);
  for(let k=0;k<count;k++){
    const a=l+k*w/count,b=l+(k+1)*w/count;
    const y=.112,h=z+(t-z)*(white?.519:.711);
    panel(a,b,y+.016,z,h,glass);panel(a,b,y+.04,h,t,glass);
    casing(a,b,y-.012,z,h,white?wood:screen,.041);
    casing(a,b,y+.011,h,t,white?wood:screen,.043);
    B(a+.006,y-.049,h-.034,b-.007,y+.017,h+.027,white?wood:screen);
    if(k)B(a-.044,-.035,z,a+.046,.187,t,wood);
    if(upper||!white){
      const drop=upper?.345+.067*k:.23;
      for(let j=0;j<6;j++){
        const u=t-.076-j*drop/6;
        B(a+.041,.229,u-.027,b-.043,.292,u,linen);
      }
    }
  }
  if(upper){
    B(l+.053,.6,z+.08,r-.047,.844,z+.31,maple);
    for(let j=0;j<5;j++)B(l+.087+j*.058,.613,z+.31,l+.135+j*.058,.735,z+.523+.03*(j%3),[ochre,paint.wine,cream][j%3]);
    B(x-.12,1.045,t-.119,x+.117,1.313,t-.046,glow);
  }else{
    B(l+.071,.506,z+.108,r-.052,.931,z+.162,maple);
    for(const u of [l+.107,r-.107])B(u-.031,.537,z,u+.031,.854,z+.11,wood);
    pipe(x,.721,z+.162,z+.344,.116,ochre,10);
    for(let j=-2;j<=2;j++){
      const a=x+j*.031;
      pipe(a,.731,z+.331,z+.62-Math.abs(j)*.047,.026,paint.bottle,6);
    }
    B(l+.029,1.46,t-.096,r-.046,1.674,t-.043,glow);
  }
}
export function glasgowPair(i,w,h,leaf){
  const {x,depth,no}=glasgowDoors[i],white=i===20;
  const l=x-.498,r=x+.498,y=-depth,z=.178,t=2.642,mid=3.061;
  const a=white?r+.348:.298,b=white?w-.231:l-.611;
  const sill=white?.731:.862,head=white?2.516:2.413;
  // Openings separated by a real post, no backing wall across glass.
  skin(0,white?l:a,.022,mid,white);skin(white?r:b,white?a:l,.022,mid,white);
  skin(white?b:r,w,.022,mid,white);
  skin(a,b,.022,sill,white);skin(a,b,head,mid,white);
  skin(l,r,t,mid,white);skin(l,r,.022,z,white);
  room(a,b,sill,head,false,white);
  const finish=white?wood:screen;
  if(!white){
    // A shallow, square porch extends from the more deeply set house.
    B(l-.153,y,.082,l,.018,2.742,siding);B(r,y,.082,r+.414,.019,2.742,siding);
    for(let j=0;j<20;j++){
      const u=.219+j*.122;
      for(const a of [l-.153,r+.414])
        side(a+(a<l?-.004:.004),y,.008,u,u+.009,edge,a>r);
    }
    B(l-.188,y-.096,2.739,r+.456,.016,2.857,siding);
    B(l-.221,y-.154,2.849,r+.482,.041,2.918,lead);
    B(l-.213,y-.159,2.771,r+.469,y-.094,2.854,wood);
    B(l,y,.041,r,.037,z,stone);
    under(l,r,y,0,t,siding,true);
    for(const a of [l,r])side(a,y,.01,z,t,cream,a===r);
    B(r+.041,y-.108,1.107,r+.368,y+.02,1.318,iron);
    B(r+.03,y-.127,1.312,r+.38,y+.025,1.354,satin);
    B(r+.088,y-.016,1.475,r+.332,y+.007,1.623,paint.indigo);
    line(no,r+.193,y-.035,1.862,.274,.179,ink,0,.011);
    panel(l,r,y+.03,t,2.742,siding);
  }else{
    B(l-.15,-.178,t+.072,r+.15,.074,t+.113,wood);
    line(no,x,-.086,t+.231,.183,.142,ink,0,.01);
    B(l-.21,-.128,1.432,l-.095,.008,1.734,wood);
    B(l-.196,-.142,1.455,l-.111,-.117,1.687,glow);
  }
  for(const a of [l,r]){
    B(a-.049,y-.043,z,a+.049,.189,t+.074,finish);
    side(a,y,.186,z,t,finish,a===r);
  }
  B(l-.06,y-.058,t-.02,r+.059,.187,t+.079,finish);
  B(l-.059,y-.112,.086,r+.061,.22,z,stone);
  leaf(x,y+.124,z,t,.93,finish);
  const top=h-.412, bottom=mid+.601;
  for(let j=0;j<2;j++){
    const a=w*j*.5,b=w*(j+1)*.5;
    const c=a+(b-a)*(white?.54:.493),d=white?.429:.544;
    skin(a,c-d,mid,h,white);skin(c+d,b,mid,h,white);
    skin(c-d,c+d,mid,bottom,white);skin(c-d,c+d,top,h,white);
    room(c-d,c+d,bottom,top,true,white);
  }
  for(const u of [.034,w-.055])B(u-.035,-.064,.17,u+.034,.016,h,white?edge:wood);
  B(0,-.097,h-.242,w,.035,h-.092,wood);
  B(0,-.208,h-.095,w,.062,h-.028,lead);
  pipe(w-.113,-.117,.176,h-.07,.051,white?edge:wood,8);
}
