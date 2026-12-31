// Door reveals follow the individual 11713–11779 wall survey. Upstands
// and glazed returns use their true planes including the slight drift
// across the Canadian Tire storefront.
import {M,black,ink,zinc,steel,iron,white,rod,quad,emitter} from '../geometry.js';
import {ceramic,satin,wire,door,clear,vision,light,lettering,led,louvre} from './parts.js';
import {cutCorner,bayWall,bayDoors,dundasDoors,atriumFoot} from './rogers-plan.js';
import {line,pt,box,footprint,paving,concrete,fin,curtainBlack,
  limestone,sand,brushed,ceiling,slate,parapet} from './rogers-site.js';
import {northDisplayPiers,northDisplayCases} from './rogers-plan.js';
import {openDoors,entryZ,doorLeaves} from './rogers-walk.js';

const jet=new M(0x101a20,.447),powder=new M(0x373a3e,.37),
  silver=new M(0xb4b7b4,.514),cold=new M(0x486675,-7.67),
  grey=new M(0x64767a,-7.595),apricot=new M(0xb08a61,.21),
  ochre=new M(0xc89f53,.16),umber=new M(0x6b594b,.216),
  red=new M(0xd1342d,.189),cream=new M(0xe1d4bd,.247),
  fix=new M(0xabaeaa,.53),shade=new M(0x657572,.29);
const g=entryZ,t=3.656;
function rail(f,x,m,z=g,h=t){
 f.rail(x-.032,x+.032,-.075,.113,z,h,m);
 f.rail(x-.015,x+.015,-.087,-.037,z+.019,h-.016,silver);
}
function pane(f,a,b,metal,low=g,high=t){
 if(b-a<.081)return;
 f.wall(a,b,.003,low+.051,high-.037,clear);
 f.rail(a,b,-.063,.144,low,low+.097,metal);
 f.rail(a,b,-.059,.106,high-.092,high,metal);
}
function glass(f,n,metal,kind=0){
 const w=f.width;
 for(let i=0;i<n;i++){
   const a=w*i/n,b=w*(i+1)/n;
   pane(f,a,b,metal);rail(f,a,metal);
   if(kind!==3)f.rail(a,b,-.049,.112,2.408,2.477,metal);
   if(kind===2)f.rail(a,b,-.043,.048,1.044,1.099,metal);
   if(kind===1){
     for(let j=0;j<3;j++)f.wall(a+.037,b-.037,.019,1.21+j*.049,1.241+j*.049,ceramic);
   }
 }
 rail(f,w,metal);
}
function stile(f,a,b,m){
 if(b-a<.52)return pane(f,a,b,m,g,2.438);
 for(const [x,y,handle] of doorLeaves(a,b)){
   rail(f,x,m,g,2.448);
   f.wall(x+.026,y-.026,.008,g+.164,2.359,clear);
   f.rail(x,y,-.053,.103,g,g+.193,m);
   f.rail(x,y,-.058,.103,2.309,2.435,m);
   f.rail(x+.028,y-.028,-.066,.076,1.125,1.226,m);
   for(const z of [.952,1.592])rod(f.p(handle,-.124,z),f.p(handle,.148,z),.014,brushed,6);
   for(const d of [-.125,.148])rod(f.p(handle,d,.886),f.p(handle,d,1.674),.021,satin,8);
   f.rail(x+.093,x+.352,-.075,.021,2.312,2.416,jet);
   for(let i=0;i<5;i++){
     const u=(x+y)/2+(i-2)*.087;
     f.wall(u-.027,u+.027,-.009,1.681,1.736,ceramic);
   }
 }
 rail(f,b,m,g,2.447);
}
function bank(f,l,r,metal){
 const w=f.width;
 stile(f,0,l,metal);stile(f,r,w,metal);
 if(l<.52)rail(f,l,metal,g,2.44);
 if(w-r<.52)rail(f,r,metal,g,2.44);
 f.box(l-.064,-.144,2.343,r+.064,.157,2.511,metal);
 f.box(l+.067,-.159,2.366,r-.067,-.143,2.485,jet);
 const c=(l+r)*.5;
 f.box(c-.112,-.197,2.389,c+.112,-.155,2.464,ink);
 f.box(c-.024,-.201,2.411,c+.024,-.159,2.439,led);
 f.cap(l,r,-.088,.15,g+.009,satin);
 for(let j=0;j<3;j++)f.cap(l+.038,r-.038,-.049+j*.058,-.034+j*.058,g+.013,wire);
 for(const [a,b] of [[0,l],[l,r],[r,w]]){
   if(b-a<.08)continue;
   const n=Math.max(1,Math.round((b-a)/1.49));
   for(let i=0;i<n;i++){
     const x=a+i*(b-a)/n,y=a+(i+1)*(b-a)/n;
     rail(f,x,metal,2.44,t);pane(f,x,y,metal,2.438,t);
   }
 }
 rail(f,w,metal,2.44,t);
 light(f,l+.029,r-.028,-.043,3.362);
 emitter(f.p(c,.845,3.056),4.594,18,0xffe8c2);
}
function bayRear(f,n,style){
 const w=f.width;
 f.rail(0,w,1.681,1.752,.117,3.554,style===1?slate:umber);
 f.cap(0,w,.006,1.698,.222,cream);
 for(let j=0;j<n;j++){
   const x=w*j/n,r=w*(j+1)/n,c=(x+r)/2;
   f.rail(x+.089,r-.081,.414,.921,.223,.542,style===2?ink:apricot);
   if((j+style)%4===0){
     f.box(c-.238,.508,.552,c+.239,.767,1.87,ink);
     f.wall(c-.203,c+.203,.501,.592,1.828,style?shade:red);
     for(let i=0;i<2;i++)f.wall(c-.138,c+.087,.497,1.305+i*.095,1.329+i*.095,ceramic);
   }else{
     for(let k=0;k<4;k++){
       const h=.589+.406*k;
       f.box(x+.067,.559,h,r-.065,1.162,h+.041,silver);
       for(let i=0;i<3;i++){
         const a=x+.143+(r-x-.291)*(i+.5)/3;
         f.box(a-.112,.588,h+.043,a+.11,.883,h+.327-((j+i)%3)*.041,
           [packTone(style),ink,silver,apricot,red,ceramic][(j*5+2*i+3*k)%6]);
       }
     }
   }
   if(j%2===1)light(f,x-.146,r-.061,.477,3.259);
 }
}
const packTone=i=>[cream,shade,ochre][i];
function vestibules(){
 for(const [i,[p,q,l,r]] of openDoors.entries()){
   const f=line(p,q);
   bank(f,l,r,i===0||i===3?jet:silver);
 }
 const back=(a,b)=>{
   const f=line(a,b);
   if(f.width>1.62)glass(f,2,fin,1);
   else if(f.width>.5)glass(f,1,fin);
   else f.rail(0,f.width,-.004,.08,g,t,brushed);
 };
 for(const [i,[a,b,d,e]] of dundasDoors.entries()){
   back([a,d],[a,0]);back([b,0],[b,e]);
   if(i===2||i===4)continue;
   const f=line([b,e],[a,d]),m=i===3?silver:powder;
   stile(f,0,f.width,m);
   for(let k=0;k<3;k++)pane(f,k*f.width/3,(k+1)*f.width/3,m,2.438);
   for(let k=0;k<=3;k++)rail(f,k*f.width/3,m,2.438);
   light(f,.161,f.width-.169,-.78,3.419);
 }
 back(atriumFoot[1],atriumFoot[0]);
}


function dundas(){
  const run=(a,b,n,m,k)=>{const f=line([b,0],[a,0]);glass(f,n,m,k);return f};
  const a=run(4.153,15.164,7,powder,2);
  for(const x of northDisplayPiers)a.rail(x-.203,x+.184,.168,.573,g,3.535,brushed);
  for(const x of northDisplayCases){
    a.box(x-.43,.304,.493,x+.43,.742,2.062,jet);
    a.wall(x-.388,x+.388,.299,.579,1.963,red);
    for(let j=0;j<3;j++)a.wall(x-.299,x+.29-.069*j,.29,1.156+j*.141,1.223+j*.141,ceramic);
    a.rail(x-.445,x+.445,.274,.875,.276,.534,brushed);
  }
  run(19.33,21.261,1,powder,1);
  const wall=run(25.426,51.917,17,powder,2);
  for(const [l,r,n,k] of [[27.92,36.78,6,0],[36.78,46.54,6,2],[46.54,49.98,2,1]]){
    bayRear(line([r,0],[l,0]),n,k);
  }
  for(const x of [3.071,10.861,17.128,23.319])
    wall.rail(x-.238,x+.262,.183,.611,g,t,parapet);
  for(let i=0;i<3;i++){
    const c=5.41+i*7.885;
    wall.rail(c-1.26,c+1.26,.027,.197,2.534,3.39,jet);
    for(let j=0;j<4;j++)wall.rail(c-1.12+j*.517,c-.648+j*.517,.009,.079,2.716,3.22,j%2?ink:shade);
  }
  run(56.336,57.403,1,silver,0);
  const best=run(61.822,70.788,6,silver,1);
  best.rail(2.919,3.289,.101,.838,g,t,brushed);
  // The pale end panels reach the pavement beside the two recesses.
  // Inside views retain the individual mullions and the glass returns.
  const green=new M(0x91bab2,.352);
  for(let j=0;j<2;j++){
    const l=best.width-(j+1)*1.494,r=l+1.494;
    best.rail(l+.039,r-.04,.019,.065,g+.114,2.416,green);
    best.rail(l+.04,r-.041,.016,.066,2.478,3.564,green);
  }
  const end=line([51.917,0],[49.987,0]);
  end.rail(.037,1.909,-.087,.088,g+.015,t-.054,parapet);
  end.rail(.35,1.577,-.109,-.052,g,2.545,wire);
  end.rail(.396,1.527,-.119,-.084,g+.072,2.493,ceramic);
  end.rail(.42,1.512,-.126,-.103,g+.068,g+.282,satin);
  end.rail(1.362,1.446,-.167,-.111,1.004,1.259,steel);
  end.rail(.477,.844,-.129,-.093,1.705,1.742,red);
  end.rail(.477,.916,-.129,-.093,1.76,1.791,wire);
  for(const z of [.411,1.447,2.219])end.box(.378,-.157,z,.417,-.097,z+.113,fix);
  const east=run(82.521,90.394,5,jet,3);
  for(const q of [1.549,4.694])east.rail(q-.167,q+.167,.153,.723,g,3.598,slate);
  const atrium=line(atriumFoot[3],atriumFoot[2]);
  glass(atrium,6,jet,3);
  // The curved arris next to the last steel drum is only 43 cm across.
  const fillet=line(atriumFoot[4],atriumFoot[3]);
  fillet.rail(0,fillet.width,-.018,.183,g,t,powder);
}
function bay(){
  let last=4.343;
  const seq=[5,4,1,11,6,4,1,1];
  for(let j=0;j<=bayDoors.length;j++){
    const [a,b,d]=bayDoors[j]??[66.271];
    const f=line([bayWall(last),last],[bayWall(a),a]);
    if(j>=4){
      const w=f.width;
      f.wall(0,w,.021,g-.092,t,j===4?slate:silver);
      const n=Math.ceil(w/1.322);
      for(let i=0;i<n;i++)f.rail(i*w/n+.011,(i+1)*w/n-.011,-.017,.042,g+.147,t-.041,
        j===4?brushed:fin);
      f.rail(0,w,-.046,.148,g-.038,g+.189,wire);
      if(j===5){
        louvre(f,.224,w-.186,-.039,.691,2.81,.098,slate);
        for(let i=1;i<4;i++)f.rail((i*w)/4-.022,(i*w)/4+.022,-.102,.154,.617,2.862,wire);
      }else if(j===4){
        for(let i=0;i<3;i++){
          const p=(i+.5)*w/3;
          f.rail(p-1.02,p+1.02,-.083,-.044,.805,2.917,jet);
          f.wall(p-.943,p+.943,-.097,.891,2.819,[shade,jet,cream][i]);
          f.rail(p-.989,p+.989,-.135,-.067,2.953,3.034,brushed);
        }
      }
    }else{
      glass(f,seq[j],j===0?jet:silver,j===3?1:2);
      const y=j===0?7.325:last+.017;
      bayRear(line([bayWall(y),y],[bayWall(a-.014),a-.014]),j===0?3:seq[j],j%3);
    }
    if(!d)break;
    const l=[bayWall(a),a],r=[bayWall(b),b];
    const p=[bayWall(a)+d,a-.007],q=[bayWall(b)+d,b-.007];
    const back=line(p,q);
    for(const [u,v] of [[l,p],[q,r]]){
      const face=line(u,v);
      if(j===3)glass(face,1,steel);
      else face.rail(0,face.width,-.002,.089,g-.012,t,j<3?fin:brushed);
    }
    if(j===3){
      for(let k=0;k<2;k++)door(back,.057+k*back.width/2,(k+1)*back.width/2-.046,.003,g,2.251,silver);
      glassHeader(back,2.464);
      back.wall(0,back.width,2.049,g,t,umber);
      back.rail(.822,3.418,.852,1.492,.284,1.238,apricot);
    }else{
      const w=back.width;
      back.rail(.003,w-.003,.017,.096,g-.045,t,ink);
      back.rail(.071,w-.065,-.016,.052,g,2.557,j<3?steel:slate);
      back.box(.206,-.103,1.11,w-.188,-.026,1.213,silver);
      for(const z of [.492,1.771,2.351])back.box(.061,-.069,z,.121,-.004,z+.099,wire);
      back.rail(w-.487,w-.179,-.034,-.009,1.445,1.672,cream);
      for(let i=0;i<4;i++)back.wall(w-.45,w-.21,-.04,1.47+.043*i,1.49+.043*i,i===3?red:wire);
      louvre(back,.058,w-.061,-.036,2.67,3.466,.073,steel);
    }
    back.cap(back.width,0,-d,.017,3.502,soffitTint);
    light(back,.16,back.width-.16,-.468,3.372);
    last=b;
  }
}
const soffitTint=new M(0xbdb5a7,.216);
function glassHeader(f,z){
  for(let j=0;j<3;j++)pane(f,j*f.width/3,(j+1)*f.width/3,silver,z);
  for(let j=0;j<=3;j++)rail(f,j*f.width/3,silver,z,t);
}
export function bayGround(){
  vestibules();
  dundas();
  bay();
}

