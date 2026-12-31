// SW corner. Campus coordinates from the 2021 pole survey and local
// OSM snapshots. Detail study Queen's Park 020. The collection box is
// offset from the traffic pole by the survey. Graphics are interpretive.
import {v,rod,pole,basis,M,steel,zinc,iron,white,dark,two} from '../geometry.js';
import {lettering,satin,ceramic,wire} from './parts.js';
const postRed=new M(0xb41937,.212),darkRed=new M(0x961628,.281),flash=new M(0xe84650,.263),
  blue=new M(0x215993,.219),pumpRed=new M(0xbc3b30,.281),gum=new M(0x24242b,.28);
const spin=(f,x,d,z,r,lo,hi,gauge,mat,n=16)=>{
  const at=k=>f.p(x+r*Math.cos(k),d,z+r*Math.sin(k));
  for(let j=0;j<n;j++)rod(at(lo+(hi-lo)*j/n),at(lo+(hi-lo)*(j+1)/n),gauge,mat,7);
};
function box(){
  const f=basis(928.936,-413.141,.016,Math.sqrt(1-.016**2)),z=.187;
  f.box(-.527,-.271,z-.034,.527,.27,z+.444,iron);
  for(const side of two)for(let j=-14;j<=14;j++){
    const d=side*.274,u=j*.0358;
    f.box(u-.006,d-.012,z+.017,u+.006,d+.011,z+.427,wire);
  }
  f.box(-.518,-.284,z+.434,.518,.284,z+1.186,postRed);
  f.box(-.537,-.303,z+1.178,.536,.294,z+1.224,darkRed);
  for(const s of two){
    for(let j=-4;j<=4;j++){
      const u=.106*j;
      const h=z+.568+.116*((j+12)%4);
      rod(f.p(u-.039,.286*s,h-.064),f.p(u+.047,.286*s,h+.112),.012,j%3?flash:darkRed,5);
      rod(f.p(u-.032,.287*s,h-.034),f.p(u+.059,.287*s,h+.152),.0049,ceramic,5);
    }
    f.box(-.46,.288*s,z+.678,.461,.307*s,z+1.009,white);
    f.box(-.348,.295*s,z+1.042,.351,.309*s,z+1.129,iron);
    f.box(-.383,.297*s,z+1.116,.386,.335*s,z+1.146,satin);
    const q=s<0?f:basis(928.936,-413.141,-.016,-Math.sqrt(1-.016**2));
    lettering(q,'CANADA POST',0,-.313,z+.845,.719,.082,darkRed);
    lettering(q,'POSTES CANADA',0,-.313,z+.722,.719,.066,blue);
  }
  for(const s of two){
    const f=basis(928.936+.004*s,-413.141+.518*s,-s,0);
    f.wall(-.228,.228,-.004,.807,1.158,ceramic);
    for(let i=0;i<3;i++)f.wall(-.186,.144-.037*i,-.009,.892+.06*i,.904+.06*i,blue);
  }
}
// A ring and post by the tapered light standard.
function bike(){
  const x=929.279,y=-418.331,z=.187,f=basis(x,y,.9984,.05655);
  pole(x,y,z-.028,z+.941,.029,zinc,12);
  pole(x,y,z-.005,z+.061,.083,steel,12);
  pole(x,y,z+.904,z+.968,.042,dark,12);
  spin(f,0,0,z+.592,.231,0,Math.PI*2,.017,iron,32);
  for(const s of two)pole(x,y,z+.577+s*.226,z+.617+s*.226,.051,satin,9);
}
function service(){
  const z=.184,f=basis(921.301,-410.535,-1,0);
  f.box(-.274,-.193,z-.026,.271,.201,z+.038,iron);
  f.box(-.112,-.072,z+.028,.112,.092,z+1.236,pumpRed);
  for(const x of [-.147,.147]){
    rod(f.p(x,.044,z+1.183),f.p(x,-.378,z+1.217),.023,steel,10);
    rod(f.p(x,-.381,z+1.217),f.p(x,-.209,z+1.198),.036,gum,10);
  }
  f.box(-.185,-.098,z+1.178,.186,.137,z+1.289,pumpRed);
  f.wall(-.084,.084,-.074,z+.646,z+1.045,white);
  for(let j=0;j<4;j++){
    const x=-.079+.052*j,h=z+.339+j*.086;
    const p=u=>f.p(x+.037*Math.sin(u*4),-.114-.029*Math.sin(Math.PI*u),h+(z+1.157-h)*u);
    for(let i=0;i<6;i++)rod(p(i/6),p((i+1)/6),.004,steel,4);
    rod(p(0),p(0).add(v(.014,0,-.086)),.012,wire,7);
  }
  const p=f.p(-.24,.055,z);
  pole(p.x,p.y,z,z+.74,.038,zinc,12);
  pole(p.x,p.y,z+.735,z+.857,.016,iron,8);
  rod(f.p(-.326,.055,z+.851),f.p(-.151,.055,z+.851),.018,gum,9);
}
// Small blue wayfinding plaque. The station's listed accessible entrances
// are across the intersection. Do not mark the escalators as a lift.
function plaque(){
  const f=basis(923.363,-415.161,0,1);
  f.box(-.195,-.111,.215,.182,.071,3.396,new M(0xb7ad9e,.0214));
  for(const z of [.49,1.589,2.914])f.wall(-.194,.181,-.113,z,z+.009,wire);
  f.box(-.17,-.139,1.68,.156,-.108,2.146,white);
  f.wall(-.154,.143,-.141,1.702,2.128,blue);
  const at=(x,z)=>f.p(x,-.148,z);
  const draw=(a,b,h,t,w=.011)=>rod(at(a,b),at(h,t),w,white,7);
  spin(f,-.045,-.149,1.885,.064,Math.PI*.69,Math.PI*1.967,.008,white,16);
  draw(-.06,2.025,-.044,1.923);
  draw(-.056,1.979,.018,1.978);
  draw(-.044,1.925,.028,1.925);
  draw(.028,1.925,.069,1.853);
  draw(.069,1.853,.104,1.865);
  rod(at(-.062,2.062),f.p(-.062,-.161,2.062),.026,white,14);
  draw(-.093,1.764,.063,1.764,.007);
  for(const s of two)draw(.061,1.764,.018,1.764+s*.028,.008);
}
export function corner(){box();bike();service();plaque();}

