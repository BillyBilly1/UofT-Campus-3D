import { rooftopFittings } from './roofscape.js';
// 494 Bloor at Albany. The old lease photograph fixes wall openings
// and escape flights. Product positions and upstairs fittings are inferred.
import {B,v,X,Y,Z,place,span,perimeter,plate,crown,rod,panel,quad,glazing,cream,zinc,ash,lead,brass,charcoal,oak,door,emitter,pair} from '../charles/parts.js';
import {ink,white,lit,mat} from './counter.js';
import {sash,oriel} from './upper-front.js';
import {typeLine} from './shop-type.js';
const pink=mat(0xc12367,.39), cake=mat(0xe5b675), cacao=mat(0x503028), plum=mat(0x9c345b), strawberry=mat(0xe77d8c),
  pistachio=mat(0xafc77e), lemon=mat(0xefd27b), cherry=mat(0xaf2533),flour=mat(0xfff3e3);
const flavours=[strawberry,pistachio,cacao,lemon,plum,cake,flour];
function pastry(x,y,z,i,kind){
  const colour=flavours[i%7],cyl=(a,b,r,t,m)=>rod(v(x,y,z+a),v(x,y,z+b),r,m,10,t);
  if(kind===0){
    cyl(0,.013,.048,.061,colour);cyl(.013,.019,.062,.062,colour);
    cyl(.019,.032,.058,.058,flour);cyl(.032,.04,.063,.061,colour);
    cyl(.04,.055,.061,.046,colour);
  }else if(kind===1){
    cyl(0,.007,.113,.113,brass);cyl(.007,.082,.097,.092,flour);
    cyl(.082,.099,.094,.089,colour);cyl(.099,.115,.088,.069,colour);
    for(let k=0;k<3;k++)rod(v(x-.028+k*.028,y+(k%2)*.036,z+.114),v(x-.028+k*.028,y+(k%2)*.036,z+.146),.018,cherry,7,.011);
  }else{
    B(x-.088,y-.044,z,x+.088,y+.044,z+.032,cake);
    B(x-.089,y-.046,z+.032,x+.089,y+.046,z+.048,flour);
    B(x-.088,y-.044,z+.048,x+.088,y+.044,z+.066,cacao);
    B(x-.042,y-.016,z+.065,x+.029,y+.019,z+.074,colour);
  }
}
function vitrine(w,kind){
  B(.013,0,.19,w,.77,.69,white);B(.041,-.029,.239,w-.043,.02,.287,ink);
  B(.019,-.012,.682,w-.019,.777,.742,zinc);
  for(const z of [.769,1.111]){
    B(.018,.021,z-.021,w-.021,.737,z,flour);
    const n=Math.floor(w/(kind===0?.336:.438));
    for(let j=0;j<n;j++){
      const x=(j+.5)*w/n;
      B(x-.102,.079,z,x+.09,.109,z+.075,cream);
      panel(x-.082,x+.064,.073,z+.049,z+.065,ink);
      panel(x-.056,x+.041,.073,z+.024,z+.033,plum);
      for(let k=0;k<3;k++){
        if(!kind)for(const s of pair)pastry(x+s*.077,.233+.17*k,z,j,0);
        else pastry(x,.234+.193*k,z,j+k,z>1?kind:2);
      }
    }
    B(.033,-.022,z-.046,w-.033,.07,z-.018,lit);
  }
  panel(0,w,-.011,.744,1.394,glazing(-8));
  for(const x of [.02,w-.02]){
    B(x-.014,-.035,.731,x+.014,.007,1.417,zinc);
    B(x-.016,.711,.731,x+.016,.746,1.417,ink);
  }
  B(0,-.028,1.383,w,.772,1.424,white);
  B(.06,.022,1.357,w-.06,.074,1.388,lit);
}
function escape(x,z,sign){
  const end=x+sign*3.22,up=z+2.794;
  for(const [u,h] of [[end,z],[x,up]]){
    B(u-.663,-1.162,h-.088,u+.661,.013,h,lead);
    for(const a of [-.586,.586])rod(v(u+a,-1.108,h-.08),v(u+a,.007,h-.921),.037,lead,5);
    for(let a=-.603;a<.651;a+=.131)B(u+a,-1.146,h,u+a+.018,-1.122,h+.958,ink);
    B(u-.643,-1.166,h+.951,u+.643,-1.107,h+1.003,lead);
  }
  for(let j=0;j<14;j++){
    const u=end-sign*(.61+(j+.5)*2/14),h=z+(j+1)*2.794/15;
    B(u-.095,-1.026,h-.045,u+.094,-.16,h,lead);
    if(j%2===0)B(u-.014,-1.04,h-.072,u+.018,-1.013,h+1.072,lead);
  }
  for(const y of [-.178,-1.029])for(const a of [-.051,1.016])rod(v(end-sign*.602,y,z+a),v(x+sign*.602,y,up+a),.039,lead,5);
}
function counter(w,angle){
  B(0,-.092,2.58,w,.239,3.527,pink);
  for(const z of [2.539,3.499,3.594])B(-.041,-.158,z,w+.041,.092,z+.067,ink);
  for(const x of [.081,w-.081])B(x-.082,-.129,.124,x+.082,.239,2.579,ink);
  typeLine('NADÈGE',w/2,-.154,3.181,w*(angle?.819:.67),angle?.242:.375,lit,2,.061,white,0,.19);
  typeLine('patisserie-café',w/2,-.131,2.789,w*(angle?.74:.51),.144,white,1,.029,white,0,.024);
  if(angle){
    for(const s of pair){
      const x=w/2+s*(w/2-.158);
      B(x-.048,.042,.146,x+.048,.406,2.61,lead);
    }
    door(w/2,.375,.19,w-.343,2.395,ink);
    B(.019,-.145,.142,w-.019,.415,.19,ash);
    typeLine('494',w/2,.249,2.296,.365,.127,white);
  }else{
    B(.03,-.027,.134,w-.03,.176,.49,ink);
    panel(.089,w-.089,.064,.49,2.56,glazing(-6));
    const n=Math.round(w/1.31);
    for(let i=1;i<n;i++)B(w*i/n-.037,-.037,.49,w*i/n+.037,.136,2.56,ink);
    B(0,-.095,.451,w,.242,.536,zinc);
    B(.04,-.051,2.241,w-.04,.155,2.295,ink);
  }
}
function panels(w,centres,z,h,m,bay=false){
  let a=0;
  for(const [x,b,kind] of centres){
    const l=x-b/2,r=x+b/2,y=z+(kind==='door'?.053:.423),head=h-.571;
    panel(a,l,0,z,h,m);
    panel(l,r,0,z,y,m);
    if(bay){
      oriel(l,r,y,head,lead);
      panel(l,r,0,head,h,m);
    }else sash(l,r,y,head,h,'a',m,ink,m,'blind',Math.round(z*4+x));
    if(kind==='ac'){
      B(l+.18,-.269,y+.027,r-.071,.243,y+.378,cream);
      for(let j=0;j<5;j++)B(l+.211,-.292,y+.064+j*.063,r-.106,-.254,y+.099+j*.063,zinc);
    }
    a=r;
  }
  panel(a,w,0,z,h,m);
}
export function patisserie(w,d,h,m){
  const clip=1.64,ring=[[0,clip],[clip,0],[w,0],[w,d],[0,d]],side=6.054;
  const returnWall=d-clip-side;
  const front=ring.slice(0,3).concat([[w,8.62],[0,8.62]]);
  plate(front,.184,cream);
  plate(front,2.72,white,true);
  plate(ring,3.62,ash);
  crown(ring,h,lead,.074);
  rooftopFittings(w,d,h,494);
  perimeter(ring,(len,i)=>{
    if(i===0||i===1){
      counter(len,i===0);
      if(!i){
        for(const [a,b] of [[3.62,6.493],[6.493,h]])panels(len,[[len*.454,1.062,'ac']],a,b,m);
      }else{
        panels(len,[[len*.48,len*.758]],3.62,6.493,m,true);
        panels(len,[[len*.493,1.037]],6.493,h,m);
      }
      for(let j=0;j<5;j++)B(0,-.046,6.879+j*.414,.391,.047,6.948+j*.414,m);
    }
    if(i===2)panel(0,len,0,.124,h,m);
    if(i===3){
      panel(0,len,0,.131,3.62,m);
      B(.83,-.052,.157,1.936,.114,2.437,lead);
      for(const [a,b] of [[3.62,6.493],[6.493,h]])panels(len,[[1.61,.977],[3.95,1.32]],a,b,m);
    }
    if(i===4){
      place(v(returnWall,0),X,()=>counter(side,false));
      B(0,-.043,.115,returnWall,.124,.564,ash);
      panels(returnWall,[[1.367,1.338],[3.857,1.124,'door'],[6.562,1.053],[11.143,1.236],[13.282,1.187],[17.279,1.284]],.471,3.62,m);
      for(const x of [1.367,11.143,17.279]){
        for(let j=0;j<9;j++)B(x-.54+j*.134,-.117,.919,x-.521+j*.134,-.093,3.091,ink);
        for(const z of [1.05,2.828])B(x-.607,-.139,z,x+.607,.052,z+.041,ink);
      }
      panels(len,[[1.623,1.08],[3.53,1.13],[6.112,1.48],[9.047,.884],[11.551,1.232,'door'],[14.079,1.518],[17.644,.819],[19.76,.843]],3.62,6.493,m);
      panels(len,[[1.623,1.08],[3.53,1.13,'door'],[6.112,1.48],[8.915,.764],[11.551,1.36,'door'],[14.079,1.61,'ac'],[17.533,1.689],[19.76,.843]],6.493,h,m);
      escape(3.53,3.723,-1);escape(11.551,3.723,1);
      // Courses beside the original blocked-in shop opening. The exposed
      // heads, anchor plates and pilaster returns are independent relief.
      const clay=mat(0x974c31,.0215),seam=mat(0x713728,.0215);
      for(const z of [3.677,6.518,h-.236])B(.089,-.029,z,len-.224,.041,z+.048,clay);
      for(const x of [2.08,4.822,7.771,12.957,15.551,20.758,len-.429]){
        for(const z of [3.891,6.678,8.995]){
          B(x-.051,-.047,z,x+.055,.029,z+.086,lead);
          B(x-.017,-.073,z+.022,x+.018,-.036,z+.069,ink);
        }
      }
      B(18.067,-.03,.189,returnWall,.056,.572,ash);
      for(const x of [18.09,returnWall-.249]){
        B(x,-.038,.565,x+.224,.042,3.461,clay);
        for(let j=0;j<27;j++)panel(x,x+.221,-.041,.613+j*.102,.622+j*.102,seam);
      }
      for(let x=18.074;x<returnWall-.076;x+=.107)B(x,-.046,3.467,x+.098,.016,3.678,clay);
      // Drainage and electrical conduit descending on the blind pier.
      B(returnWall-.762,-.178,.928,returnWall-.333,.038,1.431,lead);
      for(const x of [returnWall-.701,returnWall-.47]){
        rod(v(x,-.114,1.421),v(x,-.114,3.521),.024,zinc,6);
        rod(v(x,-.107,.258),v(x,-.107,.931),.037,zinc,6);
      }
      for(const x of [6.2,17.349]){
        rod(v(x,-.154,.211),v(x,-.154,h+.05),.062,lead,8);
        for(let a=.4;a<h;a+=1.28)B(x-.085,-.219,a,x+.085,.086,a+.061,zinc);
      }
      for(let a=0;a<13;a++)B(.309,-1.082,.337+a*.262,.989,-.997,.372+a*.262,lead);
      for(const x of [.308,.989])B(x,-1.091,.217,x+.034,-.974,4.612,lead);
      for(let j=0;j<5;j++)B(len-1.253,-.046,6.879+j*.414,len,.047,6.948+j*.414,m);
    }
    B(.014,-.036,h-.147,len-.014,.063,h-.079,m);
    B(0,-.066,h+.015,len,.096,h+.058,zinc);
  });
  // The two cases face the two different pavements. Trays have labels,
  // individual shells, fillings and fruits. No window image is used.
  place(v(2.807,1.428),X,()=>vitrine(2.94,0));
  place(v(1.545,6.77),Y.scale(-1),()=>vitrine(3.52,1));
  B(.02,7.865,.157,w,7.964,2.74,white);B(w-.225,.034,.14,w,7.967,2.68,white);
  typeLine('NADÈGE',w*.568,7.701,2.083,2.12,.326,pink,2,.064,plum,0,.168);
  for(const z of [.973,1.472]){
    B(.166,7.499,z,w-.355,7.889,z+.063,oak);
    for(let j=0;j<18;j++)B(.29+j*.28,7.634,z+.068,.537+j*.28,7.813,z+.237,[white,pink,flour][j%3]);
  }
  for(const p of [[1.8,3.53],[1.8,6.047],[4.29,1.493]]){
    rod(v(...p,2.252),v(...p,2.73),.019,lead,6);
    rod(v(...p,2.166),v(...p,2.351),.217,white,12,.078);
    rod(v(...p,2.143),v(...p,2.166),.16,lit,12);
  }
  emitter(v(2.6,2.074,2.349),4,11,0xffe1cc,2);
  B(.258,d-2.196,h,.834,d-1.46,h+.861,m);
  for(let i=0;i<2;i++)B(.19,d-2.24,h+.81+i*.085,.912,d-1.409,h+.897+i*.085,i?cream:lead);
}
