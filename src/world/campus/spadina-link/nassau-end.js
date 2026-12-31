// West end of Nassau. City HCD vol. 2 identifies 59/61 as mirrored
// brick gable houses, and 62/64 as side entries of 257 Augusta.
// The remaining finishes, lights, fixtures and stoop rises are inferred.
import {nassauEnds} from './nassau-end-plan.js';
import {B,v,tri,quad,panel,pipe,rod,door,glass,sash,ledge,shade,line,side,
  stack,gable,wall,paint,cream,limestone,ash,tar,brass,iron,zinc,lead,
  maple,fir,glow,under,group,perimeter,roofPlate} from './market-joinery.js';

function alcove(l,r,no,t,m,frame,h=.261){
  const a=l+.108,b=r-.103,d=no==='60A'?.448:no==='61'?.312:.371;
  panel(l,a,0,.043,t,m);panel(b,r,0,.043,t,m);
  panel(a,b,0,2.628,t,m);
  door({a,b,d,no},2.628,frame,no!=='64'&&no!=='62');
  ledge(l-.045,r+.044,.134,2.738,.137,limestone);
  const x=(l+r)/2;
  B(x-.389,d+1.318,.113,x+.392,d+1.58,2.243,maple);
  panel(x-.303,x+.304,d+1.308,1.083,2.151,fir);
  for(const u of [x-.326,x+.329])B(u-.035,d+1.257,.136,u+.038,d+1.386,2.276,frame);
  B(x-.366,d+1.233,2.174,x+.366,d+1.421,2.28,frame);
  B(x-.169,d+.461,2.534,x+.179,d+.721,2.632,glow);
  B(l,-h,.106,r,0,.161,limestone);
}
function lamp(x,z,finish){
  pipe(x,.631,z,z+.468,.021,finish,6);
  pipe(x,.631,z,z+.048,.159,finish,8);
  rod(v(x,.631,z+.372),v(x,.631,z+.621),.174,glow,9,.092);
}
function bench(l,r,z,m){
  B(l,.493,z,r,.867,z+.103,m);
  for(const q of [l+.146,r-.142])B(q-.058,.529,z-.49,q+.063,.841,z,iron);
}
function southPair(i,w,h){
  if(i===16){
    const c=w*.482;
    alcove(0,c,'59',3.409,wall.ox,paint.spruce);
    alcove(c,w,'61',3.409,wall.ox,paint.wine);
    sash(0,c,3.409,h,wall.ox,'a',cream,limestone);
    sash(c,w,3.409,h,wall.ox,'a',cream,limestone);
    for(const x of [.143,c,w-.144]){
      B(x-.058,-.264,.134,x+.06,.017,3.147,wall.ox);
      B(x-.097,-.322,2.778,x+.096,-.163,2.893,cream);
    }
    B(.009,-1.38,3.049,w-.009,.085,3.177,lead);
    for(const q of [.166,w-.17])rod(v(q,-.147,2.623),v(q,-1.312,3.111),.03,iron,7);
    return true;
  }
  if(i!==14&&i!==18)return false;
  const west=i===18,frame=west?paint.ivory:cream;
  sash(0,w,0,3.409,wall.ox,'r',frame,wall.honey);
  sash(0,w,3.409,h,wall.ox,'t',frame,wall.honey);
  ledge(.01,w-.012,.142,3.381,.104,limestone);
  ledge(-.073,w+.057,.211,h-.193,.153,frame);
  for(const u of [.227,w-.226]){
    B(u-.112,-.118,.156,u+.115,.031,h-.129,wall.ox);
    for(const t of [2.507,3.574,5.816])B(u-.13,-.151,t,u+.139,.035,t+.089,wall.honey);
  }
  const x=w*.5;
  bench(x-.528,x+.514,.903,maple);
  if(west){
    lamp(x+.313,1.006,brass);
    for(let k=0;k<4;k++)B(x-.438,.507,1.006+k*.058,x-.117,.763,1.059+k*.058,k%2?wall.cream:wall.rust);
  }else{
    B(x-.281,.599,1.006,x+.241,.755,1.496,fir);
    panel(x-.216,x+.187,.589,1.057,1.445,cream);
  }
  gable(-.079,w+.093,h,1.917,wall.ox,frame,'round',5.683);
  for(const s of [-1,1]){
    const u=x+s*(w*.5-.224);
    rod(v(u,-.137,h-.057),v(u-s*.638,-.148,h+.506),.049,cream,6);
    for(let k=0;k<3;k++)B(u-.049-s*.17*k,-.189,h-.145,u+.049-s*.17*k,.01,h+.128+k*.173,maple);
  }
  return true;
}
function house(id,i,w,h,m,frame){
  const north=id===140479;
  if(north?i!==4:i!==1)return false;
  const z=north?3.082:3.274;
  if(north){
    alcove(.069,1.486,'60A',z,m,frame,.433);
    panel(0,.069,0,0,z,m);
    sash(1.486,w,0,z,m,'t',frame);
    sash(0,2.389,z,h,m,'w',frame);
    sash(2.389,w,z,h,m,'t',frame);
    B(.009,-.91,2.811,1.771,.013,2.878,frame);
    for(const x of [.104,1.676])pipe(x,-.771,.122,2.814,.042,frame,7);
    bench(3.124,4.243,.788,wall.brown);
    lamp(3.479,.891,iron);
    gable(-.057,w+.053,h,1.46,wall.warm,frame,'round',9.752);
  }else{
    const c=w*.489;
    alcove(c-1.518,c,'55',z,m,paint.indigo,.647);
    alcove(c,c+1.46,'57',z,m,frame,.564);
    for(const [a,b,k]of [[0,c-1.518,0],[c+1.46,w,1]]){
      sash(a,b,0,z,m,'t',k?frame:paint.indigo);
      const u=(a+b)/2;
      bench(u-.629,u+.616,.842,k?fir:maple);
      if(k)lamp(u-.311,.945,brass);
      else for(let j=0;j<3;j++){
        const x=u-.345+j*.31;
        rod(v(x,.632,.945),v(x,.632,1.13+j*.042),.067,wall.clay,7,.113);
        for(const s of [-1,1])rod(v(x,.632,1.114),v(x+s*.107,.646,1.37+j*.057),.051,paint.green,6,.023);
      }
    }
    for(const [a,b,k] of [[0,3.713,'t'],[3.713,c,'w'],[c,c+1.953,'w'],[c+1.953,w,'t']])sash(a,b,z,h,m,k,frame);
    B(c-1.765,-.928,2.938,c+1.652,.029,3.024,lead);
    for(const x of [c-1.653,c,c+1.542]){
      B(x-.064,-.899,.144,x+.066,-.739,2.964,frame);
      B(x-.112,-.936,.143,x+.119,-.704,.552,m);
    }
    // Pitched planes retire into one common hip as seen on the orthophoto.
    const p=v(0,0,h),q=v(w,0,h),a=v(w,19.598,h),b=v(0,19.598,h);
    const l=v(c,4.95,h+1.574),r=v(c,14.206,h+1.574);
    tri(p,q,l,ash);quad(q,a,r,l,tar);tri(a,b,r,ash);quad(b,p,l,r,tar);
    rod(l,r,.076,lead,6);
  }
  ledge(0,w,.166,h-.124,.151,frame);
  return true;
}
function corner(i,w,h){
  if(i!==4&&i!==5)return false;
  const f=paint.bottle;
  if(i===4){
    // OAR structure entrances projected onto edge 4 of the low addition.
    for(const [s,n] of [[2.385,'64'],[5.812,'62']])alcove(s-.673,s+.673,n,h,wall.cream,n==='62'?fir:f);
    panel(0,1.712,0,0,h,wall.cream);panel(6.485,w,0,0,h,wall.cream);
  }
  const a=i===4?3.058:.071,b=i===4?5.139:w-.081;
  if(i===5){panel(0,a,0,0,h,wall.honey);panel(b,w,0,0,h,wall.honey);}
  panel(a,b,0,0,.658,f);panel(a,b,0,2.716,h,f);
  for(const x of [a,b])side(x,0,2.436,.658,2.716,cream,x===b);
  panel(a,b,2.436,.658,2.716,wall.sand);
  under(a,b,0,2.436,.658,ash);under(a,b,0,2.436,2.716,cream,true);
  panel(a,b,.126,.658,2.716,glass);
  for(const x of [a,(a+b)*.5,b])B(x-.029,-.008,.648,x+.029,.164,2.742,f);
  B(a+.044,.433,.658,b-.049,1.137,.946,maple);
  if(i===4)lamp(a+.415,.946,brass);
  else for(const q of [a+.713,b-.732]){
    B(q-.394,.534,.946,q+.393,1.047,1.013,cream);
    for(let k=0;k<3;k++)pipe(q-.251+.249*k,.782,1.013,1.267+k*.073,.089,k===1?wall.rust:cream,9);
  }
  B(a+.115,1.287,2.613,b-.119,1.452,2.719,glow);
  shade(.083,w-.086,-.081,3.098,1.141,.371,f,cream,.177);
  return true;
}
export function nassauEnd(only){
  for(const [id,height,name,r]of nassauEnds){
    if(only&&only!==id)continue;
    group('市场西缘 · '+name+' / '+id);
    const pair=id===140235,cafe=id===140485;
    const skin=pair?wall.ox:cafe?wall.cream:id===140479?wall.warm:wall.brown;
    const frame=id===140479?paint.spruce:cream;
    const h=pair?height-.933:height;
    roofPlate(r,h,tar);
    perimeter(r,(w,i)=>{
      if(pair?southPair(i,w,h):cafe?corner(i,w,h):house(id,i,w,h,skin,frame))return;
      const lane=pair?[1,5,10,19].includes(i):cafe?i===9:id===140479?[1,7,14].includes(i):i!==1;
      if(lane&&w>3.06){
        const n=Math.max(1,Math.floor(w/3.525));
        for(let j=0;j<n;j++){
          const a=j*w/n,b=(j+1)*w/n,t=Math.min(3.16,h);
          if(j===n-1||j%3===1)panel(a,b,0,-.041,t,skin);
          else sash(a,b,0,t,skin,'w',frame);
          if(h>3.8)sash(a,b,t,h,skin,j%2?'w':'a',frame);
        }
      }else panel(0,w,0,-.047,h,skin);
      if(w>2.491){
        ledge(.02,w-.019,.117,h-.151,.14,lead);
        pipe(.173,-.059,.196,h,.043,zinc,6);
        B(.017,-.047,.012,w-.016,.024,.342,limestone);
      }
    });
    if(pair)stack(-72.541,-646.128,h,1.461);
    if(id===140240)stack(-59.861,-650.726,h,2.071,wall.rust);
    if(id===140479)stack(-73.823,-608.818,h,.96);
    if(cafe){
      B(-87.399,-614.221,h,-86.011,-612.922,h+.497,zinc);
      for(let k=0;k<7;k++)B(-87.25,-614.29,h+.021+k*.063,-86.203,-614.169,h+.048+k*.063,iron);
    }
  }
}
