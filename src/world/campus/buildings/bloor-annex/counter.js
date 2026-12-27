import {rental} from './shop-475.js';
import {hardware} from './wieners.js';
import {brownLobby} from './brown-house.js';
import {pubEntrance} from './coyote-pub.js';
import {gully} from './shop-gully.js';
import {nomasShop} from './nomas.js';
import {southPair} from './shop-551-513.js';
import {optician} from './shop-optics.js';
import {bathurstPair} from './shop-560-562.js';
import {albanyShop} from './albany-profile.js';
import {westProfile} from './west-profile.js';
import {southShop} from './south-profile.js';
import {formerBakery} from './former-bakery.js';
import {originalChimneys} from './shop-counterwork.js';
import {lippincott,lowerLevel} from './shop-lippincott.js';
import {bistro,danceEntrance,blaze,block497} from './shop-corners.js';
import {schedule} from './shop-plans.js';
import {jiva} from './shop-390.js';
import {xbowBarbers} from './shop-468.js';
import {millwork} from './shop-millwork.js';
import {shell} from './shop-room.js';
import {fascia,pavementFittings} from './shop-signs.js';
import {dining} from './shop-dining.js';
import {retail} from './shop-displays.js';
// All shop work uses local +Y into the room. Clear optical panels are
// bounded by a separate sill, jambs and soffit. Positive Z is absolute.
import {
  M, B, X,Y,Z, v, place, inscription, emitter, panel, face, rod, quad, glazing,
  zinc, brass, ash, lamp, cream, oak, lead, charcoal, pair
} from '../bloor/detail.js';
import { Wall } from '../design.js';
export const ink=new M(0x212628,.39),white=new M(0xe1e0d7,.0219),wine=new M(0xa02729,.0219);
export const lit=new M(0xfff3d2,1.8);
export const mat=(colour,finish=.0219)=>new M(colour,finish);
export function title(s,x,y,z,w,h,m,slant=0){
  if(!s)return;
  const pitch=w/s.length;
  if(!/[&'-]/.test(s))return inscription(s,x-w/2,y,z-h/2,w,h,m,slant);
  [...s].forEach((c,i)=>{
    const a=x-w/2+i*pitch;
    if(c==="'") B(a+.13*pitch,y-.01,z+h*.27,a+.33*pitch,y+.006,z+h*.51,m);
    else if(c==='-') B(a+.09*pitch,y-.01,z-h*.055,a+.92*pitch,y+.005,z+h*.055,m);
    else if(c==='&'){
      const pts=[[.89,.06],[.23,.62],[.29,.89],[.61,.92],[.72,.74],[.13,.32],[.18,.12],[.48,.08],[.89,.54]];
      for(let k=1;k<pts.length;k++){
        const p=j=>v(a+pts[j][0]*pitch,y,z+(pts[j][1]-.5)*h);
        rod(p(k-1),p(k),Math.min(h*.047,pitch*.065),m,4);
      }
    }else inscription(c,a,y,z-h/2,pitch,h,m,slant);
  });
}
export function roundel(x,y,z,r,paint,n=24,squash=1){
  for(let i=0;i<n;i++){
    const p=j=>v(x+Math.cos(2*Math.PI*j/n)*r,y,z+Math.sin(2*Math.PI*j/n)*r*squash);
    quad(v(x,y,z),p(i),p(i+1),p(i+1),paint);
  }
}
export function blade(text,x,y,z,w,h,body,letters,stack=false){
  B(x-.072,y-w,z-h/2,x+.072,y,z+h/2,body);
  for(const side of pair){
    place(v(x+side*.077,y-w/2,z),Y.scale(side),()=>{
      B(-w/2,-.012,-h/2,w/2,.005,-h/2+.036,letters);
      B(-w/2,-.012,h/2-.036,w/2,.005,h/2,letters);
      if(stack){
        const t=(h-.2)/text.length;
        [...text].forEach((c,i)=>title(c,0,-.014,h/2-.1-(i+.5)*t,Math.min(w*.82,t*.91),t*.78,letters));
      }else title(text,0,-.014,0,w*.87,Math.min(h*.58,w*1.03/text.length),letters);
    });
  }
}
const items=[0x42788b,0xa43032,0xdcaa5b,0x505540,0xecd9a7,0xd47745,0x594059,0x9fa590].map(c=>mat(c));
const table=mat(0xbf8a55,.0218),darkWood=mat(0x69432e,.0218),paper=mat(0xf1eadd,.3);
function stool(x,y,z,back,m=darkWood){
  B(x-.194,y-.19,z+.42,x+.194,y+.19,z+.49,m);
  for(const s of pair)for(const t of pair)
    B(x+s*.146-.02,y+t*.133-.02,z,x+s*.146+.02,y+t*.133+.02,z+(s===back?.83:.42),ink);
  B(x+back*.14-.028,y-.18,z+.64,x+back*.14+.028,y+.18,z+.85,m);
}
export function cafe(x,y,z,booth=false){
  B(x-.36,y-.346,z+.711,x+.36,y+.346,z+.765,table);
  B(x-.054,y-.054,z,x+.054,y+.054,z+.71,ink);
  B(x-.24,y-.24,z,x+.24,y+.24,z+.043,ink);
  B(x-.09,y+.196,z+.769,x+.09,y+.234,z+1.04,paper);
  for(const s of pair){
    stool(x+s*.59,y,z,s,booth?wine:darkWood);
    if(booth)rod(v(x+s*.196,y,z+.77),v(x+s*.196,y,z+.781),.117,paper,9);
  }
}
// Only the two performance venues share this shell. Their front ranges
// contain ticket kiosks and concessions, not the ordinary retail fixtures.
export function room(a,b,kind,ceiling,entry,accent,deep=6.22){
  const grill=kind==='grill',w=b-a;
  B(a,.06,.09,b,deep,.181,grill?cream:lead);
  B(a,.16,ceiling,b,deep,ceiling+.141,cream);
  B(a,deep,.168,b,deep+.113,ceiling,grill?darkWood:ink);
  for(const u of [a,b])B(u-.026,.133,.18,u+.028,deep,ceiling,grill?cream:lead);
  for(let j=0;j<3;j++){
    const x=a+(j+.5)*w/3;
    B(x-.291,3.9,ceiling-.055,x+.291,4.17,ceiling,lit);
  }
  for(let z=.39;z<ceiling-.16;z+=.52)B(a,deep-.017,z,b,deep,z+.022,accent);
  emitter(v((a+b)*.5,1.741,ceiling-.494),4.75,6.1,0xffe4cd,2);
  if(kind==='gallery')return;
  if(grill){
    B(a+.071,1.143,.186,entry-.679,1.85,1.177,darkWood);
    B(a+.031,1.09,1.116,entry-.664,1.88,1.191,zinc);
    for(let i=0;i<6;i++){
      const u=a+.281+.608*i;
      for(let k=0;k<2;k++){
        const z=1.194+k*.114;
        rod(v(u,1.441,z),v(u,1.441,z+.099),.132,k===0?oak:white,9,.111);
      }
    }
    for(let j=0;j<3;j++){
      const u=a+.9+j*1.628;
      B(u-.68,deep-.132,1.957,u+.68,deep,2.843,wine);
      for(let k=0;k<6;k++)panel(u-.541,u+.349-.084*(k%3),deep-.139,2.021+k*.117,2.043+k*.117,white);
    }
  }else{
    for(const x of [a+.31,b-.31]){
      B(x-.092,deep-.107,.175,x+.092,deep,ceiling,zinc);
      for(let j=0;j<4;j++)B(x-.106,deep-.139,.614+j*.564,x+.106,deep,.779+j*.564,lit);
    }
    B(a+.293,3.331,.182,b-.278,4.029,.991,oak);
    B(a+.221,3.31,.998,b-.237,4.098,1.088,cream);
  }
}

export function shopfront(a,b,store,no,h=3.87){
  if(no===537)return lippincott(b-a,h);
  if(no===568)return lowerLevel(b-a,h);
  const bay=no===527?schedule(a+1.446,b-2.213,{...store,door:.469},no,h):schedule(a,b,store,no,h);
  if(westProfile(bay)||albanyShop(bay)||southShop(bay))return;
  if(no===560||no===562)return bathurstPair(bay);
  if(southPair(bay)||nomasShop(bay))return;
  if(no===475){rental(bay);shell(bay);return;}
  if(no===432){hardware(bay);shell(bay);retail(bay);return;}
  if(no===344&&bay.name==='344'){brownLobby(bay);shell(bay);return;}
  if(no===511){pubEntrance(bay);shell(bay);dining(bay);return;}
  if(no===519)return optician(bay);
  if(no===521)return gully(bay);
  if(no===468)return xbowBarbers(bay);
  if(no===497){blaze(bay);shell(bay);return;}
  if(no===454)originalChimneys(bay);
  else if(no===483)bistro(bay);
  else millwork(bay);
  if(no===390)return jiva(bay);
  shell(bay);
  if(bay.name==='460')return formerBakery(bay);
  if(no===527)danceEntrance(bay,a,b);
  else if(no!==483)fascia(bay);
  if(no===495||no===499)block497(bay);
  pavementFittings(bay);
  if(no===404)return optician(bay);
  if(!dining(bay))retail(bay);
}
