import { v,M,steel,zinc,ink,dark,iron,white,two,rod,quad } from '../geometry.js';
import { curtain,curtainUnit,railSpan,room,masonryCourse,coping,revealAt } from './glazier.js';
import { clear,vision,safety,joint,satin,ivory,ceramic,led,door,lettering,louvre,light } from './parts.js';

const neutral=new M(0x667780,.306),intern=new M(0x4d565c,.236),
  lab=new M(0x628193,.363),atrium=new M(0x74a9b4,.32),night=new M(0x35424e,.369),
  glassBlue=new M(0x526c80,.41),frit=new M(0xc5ccca,.329),recess=new M(0x534e48,.223);
const near=(h,k,t=.016)=>Math.abs(h-k)<t;
export function detailedPanels(id,p,f,z,t,j){
  const w=f.width,h=t-z,x=f.p(w*.5,0,0).x,y=f.p(w*.5,0,0).y;
  const order=(cx,cy)=>(x-cx)*f.back.x+(y-cy)*f.back.y<0;
  function screen(a,metal,colour,inside){
    curtainUnit(f,z,t,metal,p.metal,colour,a);
    return true;
  }
  if(id===2444){
    const bay=x>1322.8;
    if(near(h,1.99,.04)||near(h,2.21,.03)){
      return screen(order(1303,-620),p.metal,bay?lab:glassBlue);
    }
    if(near(h,2.1,.034)){
      f.wall(0,w,0,z,t,w<1.09?ivory:p.wall);
      if(w>1.09)f.rail(0,w,-.081,.047,t-.151,t-.053,p.stone);
      return true;
    }
    if(w<.981||h<.477){
      f.wall(0,w,0,z,t,w<.127?zinc:h<.224?joint:p.wall);
      return true;
    }
    if(bay&&y> -630.1&&y< -611.734){
      curtain(f,0,w,z,t,1.506,steel,neutral,.141,2.4);
      return true;
    }
  }
  if(id===2471||id===2424||id===2691||id===2907||id===2676||id===2638){
    const rail=near(h,1,.023)||near(h,1.1,.009);
    if(rail && w>.268 && z>2.23){
      if(w>.84)railSpan(f,0,w,z,id===2638?white:p.metal);
      else f.wall(0,w,0,z,t,p.metal);
      return true;
    }
    if(h<.506 || w<.427){
      const red=id===2638 && ((z>24.691&&z<37.31)||(z>55.28&&z<67.58)||(z>88.368&&z<102.21)||(z>120.334));
      f.wall(0,w,0,z,t,red?p.stone:id===2691?ivory:h<.123?zinc:p.wall);
      return true;
    }
    if(z>.314 && w>.55 && h>2.11&&h<3.286){
      const glass=id===2676 ? near(h,2.24,.08)||near(h,2.64,.04)
        :id===2638?near(h,2.3,.04)||near(h,2.98,.03)
        :id===2471?near(h,2.45,.01)||near(h,2.75,.09)
        :id===2424?near(h,2.44,.04)||near(h,2.74,.07)||near(h,2.6,.02)
        :true;
      if(glass){
        if(w<1.085)curtainUnit(f,z,t,p.metal,p.metal,night,true);
        else curtain(f,0,w,z,t,p.bays,p.metal,id===2691?ivory:p.wall,id===2676?.29:id===2424?.24:.161,1.477,0,j%5);
        return true;
      }
    }
  }
  if(id===2448){
    if(near(h,2.29,.021)&&w>.55){
      return screen(order(1199,-872),z>14.63?steel:joint,z>14.63?lab:glassBlue);
    }
    if(h<.526||w<.623){f.wall(0,w,0,z,t,z>14.63?p.metal:p.wall);return true;}
  }
  if(id===2501 && h<.71){
    f.wall(0,w,0,z,t,h<.17?p.metal:p.stone);
    return true;
  }
  return false;
}
function display(f,p,z,t,n,side,depth,returnDepth=.04){
  const w=f.width,post=Math.min(.392,w*.059),top=t-.381;
  const plinth=Math.min(.482,.118*(t-z));
  if(w<2.06||t-z<2.211){f.wall(0,w,0,z,t,p.wall);return;}
  const nDoor=Math.min(2.026,w*.378),a=side?post+.139:w-post-nDoor-.139,b=a+nDoor;
  for(const v of [0,w-post])f.box(v,-.137,z,v+post,.163,t,p.stone);
  const cap=top-.126;
  f.rail(post,w-post,-.048,.125,top,t,p.metal);
  f.rail(post-.057,w-post+.058,-.165,returnDepth,top-.139,top,p.stone);
  for(const [l,r] of [[post,a],[b,w-post]]){
    if(r-l<.48){f.wall(l,r,.026,z,top,p.wall);continue;}
    f.rail(l,r,-.061,.151,z,z+plinth,p.stone);
    f.wall(l,r,.087,z+plinth,cap,clear);
    room(f,l,r,.099,z+plinth,cap,depth,2);
    const n=Math.max(1,Math.round((r-l)/1.353));
    for(let j=0;j<=n;j++){
      const u=l+j*(r-l)/n;
      f.box(u-.029,-.042,z+plinth,u+.029,.173,cap,p.metal);
    }
    f.box(l,-.017,cap-.458,r,.145,cap-.413,p.metal);
    if(w>4.24){
      for(let j=0;j<n;j++){
        const c=l+(j+.5)*(r-l)/n;
        if(f.available&&f.available(c-.38,c+.41,z)<1.011)continue;
        f.box(c-.38,.312,z+plinth,c+.41,.972,z+plinth+.159,ivory);
        f.box(c-.218,.346,z+plinth+.166,c+.186,.669,z+plinth+.307,recess);
      }
    }
  }
  const doorhead=Math.min(cap-.01,z+2.563);
  revealAt(f,a,b,.001,.206,z,cap,p.stone);
  door(f,a,b,.174,Math.max(z,.17),doorhead-Math.max(z,.17),p.metal);
  f.wall(a,b,.146,doorhead,cap,clear);
  if(f.sections&&f.available(a,b,z)<depth+.1){
    for(const [u,v,l,r] of f.sections(a,b,.212,depth)){
      quad(f.p(u,.124,z+.028),f.p(v,.124,z+.028),f.p(v,r,z+.028),f.p(u,l,z+.028),p.stone);
      quad(f.p(u,l,z),f.p(v,r,z),f.p(v,r,cap),f.p(u,l,cap),intern);
    }
  }else{
    f.cap(a,b,.124,depth+.1,z+.028,p.stone);
    f.wall(a,b,depth,z,cap,intern);
  }
  f.rail(a-.046,b+.046,-.13,.073,doorhead,doorhead+.076,p.metal);
  if(w>4&&(!f.available||f.available(a,b,z)>.35))light(f,a+.099,b-.111,.273,cap-.064);
}
function studio(f,p,a,b,n,sloping){
  const w=f.width,bay=w/n;
  f.wall(0,w,0,a,b,p.wall);
  for(let i=0;i<n;i++){
    const x=i*bay;
    f.rail(x,x+.21,-.21,.008,a,b,p.stone);
  }
}
export function elevations(id,p,f,z,t,j){
  const {width:w,back}=f,h=t-z;
  if(h<.686||w<.863){
    f.wall(0,w,0,z,t,h<.39?p.stone:p.wall);
    return;
  }
  const side=Math.abs(back.x)>Math.abs(back.y)?back.x>0?'W':'E':back.y>0?'S':'N';
  const street=p.shop.includes(side);
  const label=p.profile;
  const n=Math.max(1,Math.round(w/p.bays));
  if(label==='transformer'){
    if(w>2.481&&h>3.901){
      const base=z+h*.288;
      const m=w/n;
      for(let i=0;i<n;i++){
        const a=i*m;
        f.wall(a,a+m,0,z,base,p.wall);
        f.wall(a,a+m,0,t-.62,t,p.wall);
        f.wall(a,a+.43,0,base,t-.62,p.wall);
        f.wall(a+m-.35,a+m,0,base,t-.62,p.wall);
        louvre(f,a+.43,a+m-.35,.067,base,t-.62,.112,dark,ink);
        f.rail(a+.107,a+.321,-.218,.071,z,t,p.stone);
      }
    }else f.wall(0,w,0,z,t,p.wall);
    return;
  }
  const planes=[z,...p.breaks.filter(x=>x>z+.107&&x<t-.107),t];
  const isGlass=['ribbon','gallery','picasso','folds','motion','ninety-six','laboratory'].includes(label);
  const strip=['factory','studio','union','institute','recessed-band','cinema'].includes(label);
  const classic=['sash','pilaster','jack-arch','transom','tower','court','club'].includes(label);
  for(let k=1;k<planes.length;k++){
    const a=planes[k-1],b=planes[k],dif=b-a;
    if(dif<1.45||a>p.breaks.at(-1)-.116){
      f.wall(0,w,0,a,b,dif<.4?p.stone:p.wall);
      if(w>4.374&&dif>2.054&&a>23)louvre(f,1.15,w-.916,-.069,a+.413,b-.312,.178,steel);
    }else if(a<.432 && street && w>2.271 && dif>2.49 && !['court','sash','jack-arch','club','institute','union'].includes(label)){
      // At the market entrance the stone lintel turns across the full
      // transom reveal. Finish behind the glass at +87 mm, up to the
      // shop ceiling at +99 mm. Keep the recessed glazing in place.
      display(f,p,a,b,n,side==='N'||side==='W',Math.min(3.917,1.678+w*.16),
        id===3010&&j===74?.103:undefined);
    }else if(isGlass){
      curtain(f,0,w,a,b,p.bays,p.metal,p.wall,.209*dif,Math.min(2.76,.773+w*.23),0,k);
    }else if(strip){
      const m=w/n;
      const lower=a+(label==='institute'?.312:label==='factory'?.178:.208)*dif;
      const upper=b-(label==='studio'?.153:.171)*dif;
      if(label==='cinema'&&a>12){f.wall(0,w,0,a,b,p.wall);continue;}
      f.wall(0,w,0,a,lower,p.wall);
      f.wall(0,w,0,upper,b,p.wall);
      const spare=Math.max(.096,(m-p.vision)/2);
      for(let i=0;i<n;i++){
        const l=m*i,r=l+m;
        f.wall(l,l+spare,0,lower,upper,p.wall);
        f.wall(r-spare,r,0,lower,upper,p.wall);
        revealAt(f,l+spare,r-spare,0,.186,lower,upper,p.stone);
        curtain(f,l+spare,r-spare,lower,upper,label==='factory'?.714:label==='institute'?.947:1.423,p.metal,p.wall,0,1.499,.137,(i+k)%6);
        if(i>0)f.rail(l-.112,l+.112,-.196,.021,a,b,label==='institute'?p.stone:p.wall);
      }
      f.rail(0,w,-.159,.021,lower-.091,lower,p.stone);
    }else{
      if(w<1.57||(w<2.25&&!street)||dif>6.71){f.wall(0,w,0,a,b,p.wall);continue;}
      const profile=label==='jack-arch'?1:label==='pilaster'||label==='tower'?3:label==='transom'?4:classic?0:2;
      masonryCourse(f,0,w,a,b,n,p.wall,p.stone,p.metal,p.vision,classic?.203:.158,label==='court'?.318:classic?.246:.213,profile);
      if((label==='pilaster'||label==='tower'||label==='village') && w>3.11){
        const pitch=w/n;
        for(let i=1;i<n;i++){
          const x=i*pitch,d=label==='tower'?.195:.121;
          f.rail(x-d,x+d,-.181,.021,a,b,label==='tower'?p.stone:p.wall);
          if(label!=='tower')f.rail(x-d-.043,x+d+.043,-.219,.024,b-.24,b-.153,p.stone);
        }
      }
    }
  }
  if(w>1.56&&t>4&&h>2.997)coping(f,t,w,p.stone);
}
