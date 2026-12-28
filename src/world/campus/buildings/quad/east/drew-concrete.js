// The garage has continuous concrete spandrels, rebates and closely
// spaced vertical fins. They turn into the cylindrical air intake on
// St Vincent Lane. Vik Pahwa's July 2020 detail shows the profile and
// the two yellow pipes. Form-tie and fin spacing estimated from it.
import { B,M,v,X,Y,Z,face,quad,panel,plate,rod,group,grille,iron } from '../../axis-north/fabric.js';
import { exposedAggregate } from '../../../../../engine/materials/masonry.js';
import { elevation } from './assembly.js';
import { laneEdge,laneRiser } from './drew-site.js';
import { label } from '../../yonge-mid/finishes.js';
export const casting=new M(0xa19c91,exposedAggregate),stone=new M(0xb2ada2,exposedAggregate);
export const granite=new M(0x8d8981,exposedAggregate),shutter=new M(0x393b3d,.428);
export const deck=new M(0x8f8b85,.0214),bevel=new M(0x797570,.0214),gasket=new M(0x413f39,.422);
export const warm=new M(0xffeaba,1.273),pitch=new M(0x282828,.419),zebra=new M(0xe4e0cc,.0214);
export const safety=new M(0xe8b83e,.421),cap=new M(0x9f9a8a,.439),yellow=new M(0xf5c522,.435);
const etched=new M(0x646565,.43),stain=new M(0x66635e,exposedAggregate);
const seam=new M(0x585651,.0214);
function recess(fine){
  // Anchor depressions are a small sub-mesh, shared by the concrete pours.
  if(fine){
    rod(v(0,0,0),v(0,-.004,0),.027,bevel,8,.034);
    rod(v(0,-.004,0),v(0,-.007,0),.019,gasket,7);
  }else panel(-.026,.026,0,-.025,.025,seam);
}
function louvre(fine){
  for(let j=0;j<8;j++){
    const x=.061+.126*j;
    panel(x-.022,x+.022,0,0,1,shutter);
    if(fine){
      face(v(x-.022,0,0),Z,Y.scale(.143),pitch);
      face(v(x+.022,0,0),Y.scale(.143),Z,etched);
      panel(x-.026,x-.018,-.004,0,1,etched);
    }
  }
}
export function slot(fit,l,r,y,z,t){
  const n=Math.max(1,Math.round((r-l)/1.008));
  for(let i=0;i<n;i++)fit(louvre,l+i*(r-l)/n,y,z,(r-l)/(n*1.008),t-z,35);
  for(const h of [z-.021,t-.043]){
    B(l-.012,y+.023,h,r+.011,y+.212,h+.061,pitch);
    B(l-.009,y-.037,h+.024,r+.011,y+.142,h+.055,shutter);
  }
}
function tieRow(fit,l,r,z){
  const n=Math.max(1,Math.ceil((r-l)/1.21));
  for(let j=0;j<n;j++)fit(recess,l+(j+.5)*(r-l)/n,-.027,z,1,1,19);
}
export function poured(fit,l,r,z,t,tall=false){
  B(l,-.018,z,r,.212,t,casting);
  const rise=t-z,seamH=t-(tall?.252:.181);
  if(rise>.367){
    panel(l,r,-.021,seamH-.011,seamH+.008,seam);
    face(v(l,-.021,seamH+.007),X.scale(r-l),v(0,-.01,.019),stone);
    tieRow(fit,l,r,z+.239);
    if(rise>.836)tieRow(fit,l,r,seamH-.184);
  }
  if(rise>.66)for(let j=l+3.631;j<r-.25;j+=3.641)panel(j-.008,j+.008,-.021,z,t,bevel);
  // Round the exposed drip below each of the horizontal slots.
  if(z>.44){
    B(l,-.029,z+.036,r,.213,z+.094,granite);
    face(v(l,.068,z-.073),X.scale(r-l),v(0,-.094,.113),bevel);
    B(l,.077,z-.086,r,.294,z+.171,bevel);
    panel(l,r,.066,z-.063,z-.028,pitch);
  }
  B(l,-.023,t-.037,r,.268,t+.019,stone);
}
export function screen(fit,x,u,north,base=.087,front=false){
  const first=north?1.327:1.095;
  const head=north?2.459:1.942;
  const upper=north?3.876:3.359;
  const top=north?4.963:4.318;
  const roof=north?6.646:6.004;
  if(base<first)poured(fit,x,u,base,first);
  if(base<head)slot(fit,x,u,.006,Math.max(first,base),head-.018);
  if(base<upper)poured(fit,x,u,Math.max(head,base),upper,true);
  slot(fit,x,u,.003,upper,top-.019);
  poured(fit,x,u,top,roof,true);
  B(x,-.022,roof-.14,u,.284,roof+.084,granite);
  B(x,-.04,roof+.043,u,.268,roof+.123,cap);
  if(front)for(let j=x+2.472;j<u-.891;j+=5.813){
    B(j-.13,-.088,4.845,j+.186,.013,5.091,shutter);
    B(j-.089,-.111,4.911,j+.149,-.061,5.036,warm);
    B(j-.206,-.138,5.062,j+.231,.113,5.129,cap);
  }
}
function sign(x,z){
  B(x-.133,-.112,z-.192,x+.149,.019,z+.204,zebra);
  label('NO',x,-.122,z+.079,.224,.077,shutter);
  label('PARKING',x,-.121,z+.031,.237,.035,shutter);
  B(x-.058,-.121,z-.063,x+.059,-.104,z-.029,gasket);
  panel(x-.108,x+.101,-.119,z-.136,z-.122,stain);
}
function twinPipe(u){
  const x=1.004;
  B(x-.184,-.198,2.149,x+.193,.068,5.503,safety);
  B(x-.223,-.236,1.985,u+.201,.009,2.328,yellow);
  panel(x-.203,u+.112,-.239,2.016,2.039,safety);
  B(x-.201,-.229,2.325,x+.197,.062,2.376,pitch);
  for(const a of [x-.084,x+.087]){
    rod(v(a,-.106,5.186),v(a,-.106,6.701),.029,yellow,7);
    rod(v(a,-.105,6.691),v(a,.278,6.762),.03,yellow,7);
    rod(v(a,.278,6.762),v(a,1.074,6.762),.03,yellow,7);
  }
  rod(v(.119,-.054,6.301),v(3.078,-.054,6.301),.021,shutter,6);
  B(2.316,-.147,6.125,2.653,.022,6.382,shutter);
  B(2.355,-.161,6.146,2.571,-.14,6.33,etched);
  rod(v(2.7,-.139,6.318),v(2.97,-.132,6.077),.028,shutter,6);
}
function curvedBay(cx,r){
  const stop=Math.asin(1.001/r);
  const at=(a,z,d=r)=>v(cx+d*Math.sin(a),-d*Math.cos(a),z);
  const panelArc=(a,b,z,h,d,colour)=>{
    const n=Math.ceil((b-a)*12);
    for(let i=1;i<=n;i++){
      const j=a+(i-1)*(b-a)/n,k=a+i*(b-a)/n;
      quad(at(j,z,d),at(k,z,d),at(k,h,d),at(j,h,d),colour);
    }
  };
  panelArc(-Math.PI/2,Math.PI/2,.193,1.023,r,casting);
  for(const [a,b] of [[-Math.PI/2,-stop],[stop,Math.PI/2]])panelArc(a,b,1.018,3.74,r,casting);
  for(const s of [-1,1]){
    const x=cx+s*1.001;
    B(x-.084,-1.628,1.012,x+.084,.113,3.836,casting);
    B(x-.129,-1.628,.93,x+.124,-1.517,3.701,granite);
  }
  panelArc(-Math.PI/2,Math.PI/2,3.648,4.168,r,granite);
  panelArc(-Math.PI/2,Math.PI/2,4.113,4.273,r+.029,cap);
  grille(cx-1.014,cx+1.011,-1.617,.947,3.704,shutter);
  for(let j=0;j<13;j++){
    const z=1.107+j*.195;
    face(v(cx-.979,-1.703,z),X.scale(1.949),v(0,.111,.132),etched);
    panel(cx-.968,cx+.981,-1.705,z-.034,z+.019,shutter);
  }
  B(cx-.154,-1.945,.399,cx+.161,-1.878,.789,shutter);
  for(let j=0;j<5;j++)panel(cx-.111,cx+.112,-1.947,.461+j*.048,.478+j*.048,etched);
  const top=6.992;
  for(let j=0;j<=32;j++){
    const a=-Math.PI/2+Math.PI*j/32;
    const p=at(a,4.168,r-.06),u=at(a,top,r-.06);
    const side=v(.035*Math.cos(a),.035*Math.sin(a),0),back=v(-.194*Math.sin(a),.194*Math.cos(a),0);
    quad(p.sub(side),p.add(side),u.add(side),u.sub(side),shutter);
    quad(p.add(side),p.add(side).add(back),u.add(side).add(back),u.add(side),pitch);
    quad(p.sub(side),u.sub(side),u.sub(side).add(back),p.sub(side).add(back),etched);
  }
  for(const z of [4.473,5.954,6.879])panelArc(-Math.PI/2,Math.PI/2,z,z+.067,r-.256,shutter);
  const main=v(cx,-.384,3.983);
  rod(main,v(cx,-.384,5.626),.889,pitch,24);
  for(let j=0;j<10;j++)rod(v(cx,-.384,4.377+j*.123),v(cx,-.384,4.398+j*.122),.968,shutter,18);
  rod(v(cx,-.384,5.624),v(cx,-.384,6.958),.622,etched,18,.566);
  rod(v(cx,-.384,6.906),v(cx,-.384,7.262),1.006,shutter,24);
  rod(v(cx,-.384,7.221),v(cx,-.384,7.303),1.081,pitch,24);
  rod(v(cx,-.384,7.293),v(cx,-.384,7.321),.976,iron,24);
  for(let i=0;i<=5;i++){
    const x=(i-2.5)*.305,h=Math.sqrt(1-x*x);
    B(cx+x-.025,-.384-h,7.306,cx+x+.026,-.384+h,7.364,shutter);
  }
}
export function intake(){
  group('圣文森特巷停车楼圆形风井 · St Vincent Lane garage ventilation drum');
  elevation(...laneEdge,(w,fit)=>{
    const [cx,r]=laneRiser;
    // The 6.2 m survey measures the kerbed island. Only its central
    // 3.8 m is occupied by the intake, which is cut back for the grille.
    const pad=[];
    for(let j=0;j<=20;j++){
      const a=-Math.PI/2+j*Math.PI/20;
      pad.push([cx+3.055*Math.sin(a),-2.214*Math.cos(a)]);
    }
    plate(pad,.281,stone);
    for(let j=1;j<pad.length;j++){
      const [x,y]=pad[j-1],[u,t]=pad[j];
      quad(v(x,y,.08),v(u,t,.08),v(u,t,.281),v(x,y,.281),granite);
      rod(v(x,y,.255),v(u,t,.255),.033,cap,5);
    }
    screen(fit,.033,cx-r+.018,true);
    screen(fit,cx+r-.016,w-.291,true);
    B(cx-r,.008,.094,cx+r,.436,6.683,granite);
    curvedBay(cx,r);
    twinPipe(cx-r);
    sign(4.214,1.582);
    B(w-.306,.043,.137,w+.04,.342,6.623,casting);
    // The exposed corner at the change of level has a rounded nose.
    for(const [z,h]of [[.107,1.332],[2.428,3.897],[4.973,6.676]]){
      rod(v(w-.258,.257,z),v(w-.258,.257,h),.274,casting,16);
      rod(v(w-.258,.257,h-.266),v(w-.258,.257,h-.242),.278,bevel,16);
    }
    B(-.039,.171,5.583,w,1.957,5.762,deck);
    B(-.022,1.514,5.738,w,1.638,6.277,granite);
    B(-.075,.122,.16,.065,1.97,6.647,casting);
    B(w-.029,.11,.143,w+.031,1.947,6.633,casting);
    B(-.1,.161,6.588,w,1.955,6.683,cap);
  });
}
