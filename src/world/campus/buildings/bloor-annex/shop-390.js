// 390 Bloor West. Front-Entrance-02 in the original Jiva Spa Toronto
// site (mail.jivaspa.ca) shows the two runs of pharmacy cabinets flanking
// a gift table, stone reception wall and a blue-lit ceiling recess.
// The old interior photo doesn't date the outdoor sign or the stock.
import {B,v,Y,place,quad,rod,panel,emitter,pair,zinc,lead,cream} from '../bloor/detail.js';
import {typeLine as type} from './shop-type.js';
import {colour,bar,disc,globe,frame,metal,bone,ebony,cool,luminous} from './shop-millwork.js';
import {register,plant,card} from './shop-room.js';

const teal=colour(0x05bdd6,1.31),sky=colour(0x7ed8e9,.34),turquoise=colour(0x2b98aa,.42);
const white=colour(0xf4f2e9,.406),stone=colour(0xd3be9d,.0212),tile=colour(0xe9e5d9,.423);
const orange=colour(0xdc6025),blue=colour(0x24476d),earth=colour(0x875138),green=colour(0x32665a);
function mark(x,y,z,s,ink){
  type('Jiva',x,y,z,1.096*s,.43*s,ink,2,.029*s);
  for(let j=0;j<2;j++){
    const p=(t,u)=>v(x+(-.396+t*.411+j*.037)*s,y-.008,z+(.25-j*.047+.026*Math.sin(t*6.28+2.94)+u*.041*Math.sin(t*Math.PI))*s);
    for(let i=0;i<10;i++)quad(p(i/10,0),p((i+1)/10,0),p((i+1)/10,1),p(i/10,1),j?sky:teal);
  }
}
function signs({a,b,axis,head,h,sign}){
  // Both street surveys identify this business but describe its fascia
  // as unnamed. Keep the mark on the reception desk, inside the glazing.
  B(a,-.126,head,b,.268,h,sign);
  for(const z of [head,h-.029])B(a,-.183,z,b,-.117,z+.03,lead);
  B(a,-.179,head+.046,b,-.122,head+.086,zinc);
  const inset=colour(0x49403b,.396);
  for(const [l,r] of [[a+.074,axis-.677],[axis-.653,b-.068]]){
    if(r-l<.11)continue;
    B(l,-.145,head+.135,r,-.119,h-.078,inset);
    frame(l+.022,r-.022,-.157,head+.172,h-.103,.013,metal,.017);
    for(const x of [l+.073,r-.069])for(const z of [head+.236,h-.166])disc(x,-.166,z,.013,zinc,7);
  }
}
function care(x,z,row,m,jar,y=.157){
  const r=jar?.071:.047,h=jar?.166:row%2?.232:.278;
  if(!jar&&row===2){
    B(x-r,.088,z,x+r,.262,z+.235,m);
    panel(x-r+.009,x+r-.009,.081,z+.074,z+.141,white);
    return;
  }
  bar(x,y,z,h*.794,r,m,7);
  bar(x,y,z+h*.794,h*.063,r,m,7,jar?r:r*.463);
  bar(x,y,z+h*.857,h*.143,jar?r:r*.471,jar?ebony:zinc,7);
  panel(x-r*.71,x+r*.71,y-r,z+h*.346,z+h*.598,jar||m!==bone?white:sky);
}
function cabinet(right){
  B(0,.05,.183,3.991,.445,.772,white);
  B(0,.017,.732,3.993,.464,.797,white);
  for(let i=0;i<8;i++){
    const x=.016+.496*i;
    B(x,.028,.24,x+.491,.054,.717,bone);
    disc(x+(i%2?.063:.427),.015,.664,.014,zinc,6);
  }
  for(let i=0;i<=4;i++)B(i*.987,.063,.782,i*.987+.044,.446,2.704,white);
  const stock=right?[orange,blue,green,earth,orange,white]:[bone,blue,sky,white,bone,earth];
  for(let i=0;i<4;i++){
    const x=i*.987+.047;
    panel(x,x+.939,.435,.798,2.706,right?cool:cream);
    for(let j=0;j<5;j++){
      const z=.797+j*.361,jar=right&&j!==2;
      if(j)B(x,.055,z-.019,x+.942,.445,z,turquoise);
      for(let k=0;k<5;k++)care(x+.112+k*.177,z,j,stock[(i+j+(k>2?1:0))%6],jar);
    }
  }
  B(0,.031,2.596,3.993,.458,2.746,white);
  type(right?'vitamins & supplements':'body care',2,.018,2.669,right?1.49:.711,.079,turquoise,2,0);
}
function gifts(x,y){
  // Chrome salver with splayed, folded feet and gathered blue bags.
  for(let j=0;j<3;j++){
    const t=j*Math.PI*2/3,p=(r,z)=>v(x+Math.sin(t)*r,y+Math.cos(t)*r,z);
    rod(p(0,.509),p(.183,.373),.037,zinc,7);
    rod(p(.183,.373),p(.271,.206),.027,zinc,7);
    globe(x+.271*Math.sin(t),y+.271*Math.cos(t),.21,.029,zinc);
  }
  bar(x,y,.417,.536,.043,zinc,11);
  globe(x,y,.521,.098,zinc,10);
  bar(x,y,.91,.052,.146,zinc,20,.439);
  bar(x,y,.957,.022,.451,zinc,28);
  for(let i=0;i<10;i++){
    const a=i*2.4,r=.107*Math.sqrt(i),u=x+r*Math.cos(a),t=y+r*Math.sin(a),h=1.347-.44*r;
    bar(u,t,.979,h-.979,.089,i%2?sky:turquoise,6,.063);
    bar(u,t,h,.014,.061,zinc,7);
    panel(u-.033,u+.033,t-.083,1.073,1.134,white);
    disc(u,t-.086,1.102,.019,turquoise,8);
    bar(u,t,h+.014,.102,.039,i%2?cool:sky,6,.093);
    for(const d of pair)rod(v(u,t,h),v(u+d*.043,t-.072,h-.126),.007,bone,4);
  }
}
export function jiva(p){
  signs(p);
  const {a,b,head:h,axis}=p;
  B(a,.084,.121,b,6.489,.182,tile);
  for(let x=a+.476;x<b;x+=.598)B(x,.329,.18,x+.005,6.481,.184,cream);
  for(let y=.343;y<6.48;y+=.598)B(a,y,.18,b,y+.006,.184,cream);
  B(axis-.431,.964,.182,axis+.436,3.329,.193,ebony);
  B(a,.189,h,b,6.491,h+.141,white);
  B(a,6.437,.18,b,6.493,h,white);
  for(const x of [a+.017,b-.078])B(x,.174,.182,x+.056,6.448,h,white);
  const cx=a+2.496;
  B(cx-1.145,.721,h-.087,cx+1.145,3.629,h,teal);
  for(const d of pair){
    const x=cx+1.106*d;
    B(x-.087,.672,h-.156,x+.087,3.729,h,white);
    const y=2.204+1.443*d;
    B(cx-1.022,y-.089,h-.156,cx+1.022,y+.087,h,white);
  }
  for(const x of [a+.876,a+3.986,b-1.069])for(let j=0;j<4;j++){
    const y=1.148+j*1.48;
    bar(x,y,h-.027,.03,.097,zinc,10);
    bar(x,y,h-.034,.014,.071,luminous,10);
  }
  place(v(a+.532,.716,0),Y,()=>cabinet(false));
  place(v(b-.535,5.068,0),Y.scale(-1),()=>cabinet(true));
  B(a+.863,5.997,.181,a+4.025,6.4,h,stone);
  for(let j=0;j<15;j++){
    const z=.196+j*.181;
    for(let x=a+.873-(j%2)*.351;x<a+4.002;x+=.702)
      B(Math.max(a+.863,x),5.962-.012*(j%3),z,Math.min(a+4.019,x+.695),6.02,z+.176,j%3?stone:cream);
  }
  B(a+.827,4.291,.187,a+4.159,4.979,1.284,white);
  B(a+.782,4.213,1.269,a+4.213,5.028,1.343,tile);
  panel(a+1.149,a+3.837,4.274,.414,1.126,luminous);
  mark(cx,4.256,.751,.767,turquoise);
  register(a+3.446,4.418,1.343);
  plant(a+1.117,4.512,1.343,.819,earth);
  plant(a+4.512,5.377,.182,1.573,white);
  for(const u of [a+4.977,b-.693]){
    frame(u-.431,u+.439,6.29,1.096,2.562,.047,white);
    panel(u-.39,u+.393,6.332,1.137,2.514,zinc);
    B(u-.426,6.001,.986,u+.442,6.392,1.092,bone);
    for(const d of pair)B(u+d*.397-.016,6.268,1.146,u+d*.397+.017,6.326,2.521,luminous);
  }
  // The open-frame display and round stand step around the window stile.
  const x=a+3.283;
  for(const d of pair){
    const u=x+d*.543;
    for(const y of [2.167,3.244])B(u-.022,y,.181,u+.022,y+.047,1.083,zinc);
    B(u-.022,2.166,.183,u+.022,3.288,.227,zinc);
  }
  B(x-.599,2.116,1.037,x+.598,3.329,1.103,white);
  plant(x-.108,2.976,1.103,.843,zinc);
  card(x-.248,2.213,1.103,.183,.335);
  for(let j=0;j<4;j++)care(x+.021+j*.138,1.103,1,j%2?sky:bone,false,2.331);
  gifts(a+1.608,1.126);
  emitter(v(cx,1.764,2.339),4.889,9.016,0xfff6ee,2);
}
