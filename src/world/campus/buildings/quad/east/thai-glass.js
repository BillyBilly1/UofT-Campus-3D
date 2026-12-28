// 496 Yonge / 2 Grosvenor. The tall arches are cut through the
// masonry; smaller ones in the dormers have an applied stone hood.
// Dingy green-grey paint, exposed brick at the corner, white imposts,
// dark brown pilasters. See Dillan Payne, 10 Oct 2025, and CBRE p.2.
import { M,B,v,X,Y,Z,quad,tri,rod,panel,face,glazing,group,lead,zinc,iron,ash,cream } from '../../axis-north/fabric.js';
import { elevation,roomLight,sash } from './assembly.js';
import { studio,dining,slats } from './suites.js';
import { thaiSouth,thaiEast } from './thai-site.js';
import { rainPipe } from './st-luke-craft.js';
const grey=new M(0x837f75,.0231),putty=new M(0x898474,.0231),shadow=new M(0x6c685d,.0231);
const brown=new M(0x4b3b39,.0231),brownBand=new M(0x493833,.0216),red=new M(0x854536,.0231);
const plaster=new M(0xb1a694,.0216),old=new M(0x958d7e,.0216),creamStone=new M(0xcabca4,.0216);
const edge=new M(0xa99e88,.0216),white=new M(0xddd9cf,.0216),charcoal=new M(0x382e2d,.319);
const glass=glazing(-7),dim=new M(0x413c37,.3792),opal=new M(0xd0cac1,.393);
const upper=sash([],opal,[.579]),lower=sash([],white,[.508]);
const sill=4.909,top=9.393;
export const brownBrick=brown,stoneCream=creamStone,stoneEdge=edge,stoneOld=old;
const upperSill=9.471;
function hood(x,z,r,course,depth,y,m,n){
  const end=t=>v(x+Math.cos(t)*r,y-depth,z+Math.sin(t)*r);
  const outer=t=>v(x+Math.cos(t)*(r+course),y-depth,z+Math.sin(t)*(r+course));
  const reach=Y.scale(depth+.042);
  for(let i=1;i<=n;i++){
    const a=Math.PI*(i-1)/n,b=Math.PI*i/n;
    const A=end(a),B=end(b),C=outer(b),D=outer(a);
    quad(A,D,C,B,m);
    quad(A,B,B.add(reach),A.add(reach),m);
    quad(D,D.add(reach),C.add(reach),C,m);
  }
}
function arch(x,r,base,z,max,fit,y,material,small,contents){
  const count=small?10:14;
  const inset=small?.187:.294,frame=small?upper:lower;
  const neck=small?.061:.098;
  const depth=small?1.12:1.93;
  const a=x-r,b=x+r;
  roomLight(fit,a,b,base,z,{frame,set:inset,depth,trim:old,contents,glass,back:dim},y);
  const pt=(i,start)=>v(x+Math.cos(i*Math.PI/count)*r,y+start,z+Math.sin(i*Math.PI/count)*r);
  const cap=v(x,y+inset,z),infill=v(x,y+inset+.069,z);
  for(let i=1;i<=count;i++){
    const u=pt(i,0),w=pt(i-1,0);
    const p=pt(i,inset),q=pt(i-1,inset);
    quad(u,w,v(w.x,y,max),v(u.x,y,max),material);
    quad(u,p,q,w,small?edge:shadow);
    tri(cap,q,p,glass);
    tri(infill,pt(i-1,inset+.072),pt(i,inset+.071),dim);
  }
  B(a-.019,y+inset-.063,z-.024,b+.021,y+inset+.019,z+.048,white);
  hood(x,z,r-.037,.043,.049,y+inset,opal,count);
  if(small){
    hood(x,z,r+.006,.079,.113,y,creamStone,count);
    hood(x,z,r+.072,.043,.149,y,white,count);
    hood(x,z,r+.113,.042,.114,y,edge,count);
    for(const u of [a,b]){
      B(u-.047,y-.062,base-.011,u+.044,y+.042,z,plaster);
      B(u-.086,y-.174,z-.143,u+.075,y+.049,z-.017,old);
      B(u-.093,y-.194,z-.077,u+.089,y+.049,z+.017,white);
    }
  }else{
    hood(x,z,r+.022,.062,.036,y+.121,old,count);
    for(const s of [-1,1]){
      const u=x+s*(r+neck);
      B(u-neck-.06,y-.069,z-.199,u+neck+.094,y+.177,z+.017,creamStone);
      B(u-neck-.044,y-.102,z-.174,u+neck+.067,y+.198,z-.119,white);
      B(u-neck-.081,y-.117,z-.077,u+neck+.099,y+.203,z-.012,white);
    }
  }
  B(a-.093,y-.129,base-.109,b+.096,y+.281,base-.015,plaster);
  B(a-.118,y-.158,base-.064,b+.113,y+.302,base-.009,creamStone);
}
export function dormerPair(fit,x,y,z,w,wall){
  let start=x-w;
  const r=.303;
  for(const u of [x-.404,x+.404]){
    panel(start,u-r,y,upperSill-.037,z,wall);
    arch(u,r,upperSill,10.916,z,fit,y,wall,true,u<x?slats:studio);
    start=u+r;
  }
  panel(start,x+w,y,upperSill-.037,z,wall);
}
function pilaster(x,h,coat,band,r){
  B(x-r,-.104,sill-.137,x+r,.187,h,coat);
  B(x-r-.03,-.131,h-.284,x+r+.034,.173,h-.103,band);
  B(x-r-.06,-.178,h-.131,x+r+.067,.21,h+.036,band);
  B(x-r-.073,-.203,h-.011,x+r+.073,.233,h+.068,coat);
  B(x-r-.071,-.188,h+.056,x+r+.069,.234,h+.119,edge);
  B(x-r-.094,-.211,h+.107,x+r+.092,.252,h+.197,old);
}
function bay(w,fit,south){
  const outer=south?w-2.719:2.715;
  const runs=south?
    [[3.816,.456,studio],[5.099,.448,dining],[9.874,.49,slats],[11.132,.482,studio],[16.924,.629,dining]]:
    [[1.361,.604,studio],[3.728,.506,dining],[5.386,.512,studio],[7.757,.544,slats],[9.32,.517,studio]];
  let done=0;
  for(const [x,r,contents]of runs){
    panel(done,x-r,.005,sill-.095,top,grey);
    arch(x,r,sill,south&&x>16?7.083:7.002,top,fit,.005,putty,false,contents);
    done=x+r;
  }
  panel(done,w,.005,sill-.095,top,grey);
  const brownEnds=south?[w-2.485,w-.183]:[.187,2.455];
  const greys=south?[.207,2.815,6.074,8.914,12.196]:[6.557,w-.268];
  for(const x of greys)pilaster(x,8.224,grey,old,south&&x<.3?.124:.199);
  for(const x of brownEnds){
    pilaster(x,8.217,brown,brownBand,.214);
    B(x-.231,-.12,6.799,x+.229,.158,7.034,white);
    B(x-.214,-.136,6.881,x+.211,-.114,6.932,creamStone);
    B(x-.261,-.148,7.957,x+.25,.076,8.066,brownBand);
  }
  const x=south?w-.162:.164;
  B(x-.133,-.118,7.38,x+.159,-.102,7.604,red);
  for(const [a,h,k]of [[-.174,7.449,.077],[.131,7.498,.128],[-.082,7.342,.054]])
    B(x+a,-.126,h,x+a+.114,-.107,h+k,red);
  B(.021,-.046,7.938,w-.011,.069,8.034,shadow);
  B(.017,-.069,8.043,w-.019,.102,8.157,old);
  B(-.087,-.153,8.392,w+.071,.164,8.541,grey);
  B(-.063,-.208,8.522,w+.091,.217,8.612,old);
  B(-.108,-.251,8.604,w+.106,.261,8.787,plaster);
  B(-.126,-.281,8.766,w+.137,.28,8.996,old);
  B(-.162,-.297,8.987,w+.173,.29,9.094,creamStone);
  B(-.197,-.344,9.081,w+.174,.342,9.207,plaster);
  B(-.233,-.416,9.199,w+.211,.36,9.352,old);
  B(-.263,-.456,9.326,w+.242,.383,9.443,creamStone);
  for(const [a,b]of south?[[.088,6.317],[8.721,12.492],[outer,w]]:[[0,outer],[2.614,6.812],[6.951,w]]){
    B(a-.114,-.351,8.996,b+.113,.22,9.106,old);
    B(a-.169,-.459,9.157,b+.159,.321,9.288,plaster);
    B(a-.212,-.531,9.296,b+.212,.344,9.411,creamStone);
  }
  B(-.104,-.141,3.927,w+.108,.232,4.183,edge);
  B(-.156,-.198,4.112,w+.152,.29,4.257,plaster);
  B(-.128,-.123,4.236,w+.126,.192,4.769,old);
  B(-.183,-.219,4.695,w+.172,.211,4.806,plaster);
  B(-.229,-.273,4.786,w+.268,.279,4.913,creamStone);
  B(-.236,-.313,4.857,w+.277,.345,4.927,old);
  if(south){
    rainPipe(2.788,.443,9.372,-.278);
    rainPipe(12.696,5.497,9.393,-.193);
    B(4.677,-.081,7.555,5.218,.085,7.801,brownBand);
    for(const x of [4.737,4.836,4.951,5.07,5.162])B(x-.023,-.091,7.577,x+.019,-.039,7.773,shadow);
    B(14.154,-.069,7.419,14.395,.04,7.682,brownBand);
    B(.213,-.115,5.203,.551,.031,5.472,red);
    for(const x of [1.297,4.121,12.482,14.773])B(x,-.234,4.564,x+.224,-.127,4.608,brownBand);
  }else{
    B(6.624,-.077,6.286,6.864,.029,7.684,grey);
    B(7.174,-.181,4.336,8.884,.032,4.569,plaster);
    B(7.207,-.209,4.359,8.832,-.153,4.468,edge);
    B(6.863,-.135,7.727,7.401,.009,7.867,shadow);
    B(6.906,-.154,7.741,7.319,.031,7.816,grey);
  }
}
export function heritageGlass(){
  group('格罗夫纳街口圆拱与双层檐线 · 496 Yonge bank arches and string courses');
  elevation(...thaiSouth,(w,fit)=>bay(w,fit,true));
  elevation(...thaiEast,(w,fit)=>bay(w,fit,false));
}
