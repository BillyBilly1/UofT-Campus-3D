// Construction details surveyed along the west side of Yonge. Measurements
// in the calling elevations are metres, including the projection of each
// stone, sash opening and separate rooftop equipment pad.
import { B,M,v,X,Y,Z,face,plate,rod,quad,panel,glazing,oak,lead,ash,cream,zinc,iron,
  brass,slate,pair } from '../../axis-north/fabric.js';
import { enamel,ivory } from '../../yonge-mid/finishes.js';
import { shop,head } from '../../yonge-mid/storefronts.js';
import { displays } from '../../yonge-mid/displays.js';
import { fit as divide } from '../../yonge-mid/refits.js';
import { arrange } from '../../yonge-mid/interiors.js';
import { faceBrick,roofSlate } from '../../../../../engine/materials/masonry.js';
import { roomLight,sash } from './assembly.js';
import { studio,slats } from './suites.js';
export const charcoal=new M(0x292729,.322),coal=new M(0x443d38,faceBrick),tan=new M(0xb1936b,faceBrick);
export const red=new M(0x804738,faceBrick),charred=new M(0x302d2c,.374);
export const creamBrick=new M(0xd1bfa7,faceBrick),paving=new M(0x827a70,.0214);
export const brownstone=new M(0x665346,.0216),felt=new M(0x514c49,.0219),shingles=new M(0x3b3737,roofSlate);
export const glass=glazing(-7),light=new M(0xc5d1d2,-8),back=new M(0x473f39,.3791);
export const narrow=sash([],charcoal,[.553],[0,.056,.544]),broad=sash([.5],charcoal,[.664],[1,.093,.644]);
export const hopper=sash([.333,.667],zinc,[.652],[0,.061,.644]);
export const workshop=sash([.25,.5,.75],iron,[.333,.667],[1,.34,.67]);
export const slide=sash([.5],lead,[],[0,.019,.988]);
// Retain the individual low shop windows, doors and stock drawn from
// lease photographs in yonge-mid. Only omit its stock fascia on a shop
// that has its own lettering or a projecting canopy in this survey.
export function fittedShop(f,w,base){
  const h=head(f);
  if(base===undefined)shop(f,w);
  else {
    const d=Math.min(6.86,f.d-.76,4.19+w*.21),n=Number(f.entry[0]),e=Number(f.entry[1]);
    const cut=divide(f,w,h,d,base,f.entry.length>2?[e,Number(f.entry[2])]:e);
    arrange(f,w,cut.ceiling,n,e,enamel[f.paint],d,cut);
  }
  displays(f,w,h);
}
export function hood(x,r,z,rise,mat,depth=.071,course=.191,n=13){
  // A segmental head, individual radiating headers and recessed joints.
  const R=(r*r+rise*rise)/(2*rise),a=Math.atan2(r,R-rise),d=a*2/n;
  const p=(angle,off,y)=>v(x+(R+off)*Math.sin(angle),y,z+rise-R+(R+off)*Math.cos(angle));
  for(let i=0;i<n;i++){
    const l=-a+i*d+.029*d,u=l+.94*d;
    const q=p(l,0,-depth),s=p(u,0,-depth),t=p(u,course,-depth),b=p(l,course,-depth);
    quad(q,s,t,b,mat);
    quad(b,t,p(u,course,.034),p(l,course,.034),mat);
    quad(s,q,p(l,0,.123),p(u,0,.123),mat);
    quad(q,b,p(l,course,0),p(l,0,0),mat);
    quad(t,s,p(u,0,0),p(u,course,0),mat);
  }
}
export function lowerSash(fit,x,width,z,h,frame=narrow,stool=brownstone,contents=studio,y=0){
  const l=x-width*.5,r=x+width*.5;
  roomLight(fit,l,r,z,h,{frame,back,contents,depth:1.83,set:.162,glass,trim:stool},y);
  B(l-.066,y-.107,z-.132,r+.066,y+.217,z,stool);
  B(l-.036,y-.111,z-.114,r+.037,y-.022,z-.082,lead);
}
export function rainPipe(x,base,top,y=-.124,wall=0,skin=zinc) {
  rod(v(x,y,base),v(x,y,top-.227),.057,skin,7);
  rod(v(x,y,top-.227),v(x,wall+.02,top),.056,skin,7);
  rod(v(x,y,base),v(x,y-.172,base-.148),.056,skin,7);
  for(let z=base+.689;z<top-.28;z+=1.734){
    B(x-.09,y+.008,z,x+.09,wall+.023,z+.045,lead);
    rod(v(x,y,z),v(x,y,z+.041),.072,lead,7);
  }
}
export function roofMembrane(p,z,tone=felt,edge=lead) {
  plate(p,z,tone);
  for(let i=0;i<p.length;i++){
    const [x,y]=p[i],[u,w]=p[(i+1)%p.length];
    rod(v(x,y,z+.049),v(u,w,z+.049),.075,edge,4);
  }
}
export function chimney(x,y,z,w,d,h,brick,n){
  B(x-w/2-.104,y-d/2-.11,z-.071,x+w/2+.104,y+d/2+.11,z+.171,lead);
  B(x-w/2,y-d/2,z+.102,x+w/2,y+d/2,z+h,brick);
  for(const [a,k]of [[.414,.031],[.269,.067],[.133,.026]]){
    B(x-w/2-k,y-d/2-k,z+h-a,x+w/2+k,y+d/2+k,z+h-a+.107,brick);
  }
  B(x-w/2-.078,y-d/2-.078,z+h,x+w/2+.078,y+d/2+.078,z+h+.093,ash);
  for(let i=0;i<n;i++){
    const u=x-w*.5+w*(i+.5)/n;
    const r=Math.min(.138,w/n*.361);
    rod(v(u,y,z+h+.085),v(u,y,z+h+.378),r,red,9,r*.89);
    rod(v(u,y,z+h+.349),v(u,y,z+h+.403),r,coal,9);
    rod(v(u,y,z+h+.393),v(u,y,z+h+.411),r*.77,charcoal,9);
  }
}
export function conduit(x,y,u,t,z,size=.111){
  const d=Math.hypot(u-x,t-y),n=Math.max(1,Math.floor(d/1.46));
  rod(v(x,y,z),v(u,t,z),size,zinc,8);
  for(let i=0;i<=n;i++){
    const a=(x*(n-i)+u*i)/n,b=(y*(n-i)+t*i)/n;
    B(a-size-.046,b-size-.046,z-size-.058,a+size+.046,b+size+.046,z-.025,lead);
    rod(v(a,b,z),v(a+.058*(u-x)/d,b+.058*(t-y)/d,z),size+.017,ash,8);
  }
}
export function duct(p,z,width,h) {
  for(let j=1;j<p.length;j++){
    const [x,y]=p[j-1],[u,w]=p[j],r=width*.5;
    B(Math.min(x,u)-r,Math.min(y,w)-r,z,Math.max(x,u)+r,Math.max(y,w)+r,z+h,zinc);
    const n=Math.max(1,Math.round(Math.hypot(x-u,y-w)/1.107)),dx=Math.abs(x-u),dy=Math.abs(y-w);
    for(let i=0;i<n;i++){
      const t=(i+.5)/n,c=x+(u-x)*t,b=y+(w-y)*t;
      const a=dx>dy?.024:r+.028,k=dx>dy?r+.028:.024;
      B(c-a,b-k,z-.015,c+a,b+k,z+h+.021,lead);
    }
  }
}
export function services(x,z,w=.379){
  B(x-w*.613,-.237,z-.44,x+w*.613,.07,z+.38,ash);
  for(const u of [x-w*.34,x+w*.34]){
    rod(v(u,-.108,.177),v(u,-.108,z+.611),.036,zinc,7);
    B(u-.04,-.206,z+.482,u+.041,.013,z+.526,lead);
  }
  rod(v(x,-.219,z+.094),v(x,-.311,z+.094),w*.389,zinc,10);
  rod(v(x,-.297,z+.094),v(x,-.321,z+.094),w*.26,cream,10);
  panel(x-.093,x+.098,-.324,z+.076,z+.12,iron);
  for(const a of [x-.144,x+.144])B(a-.031,-.251,z-.357,a+.031,-.214,z-.257,brass);
}
export function steelDoor(x,w,h,threshold=.253,facing=charcoal,withLight=false){
  const a=x-w/2,b=x+w/2;
  B(a-.074,-.081,threshold-.143,b+.074,.337,h+.11,lead);
  B(a,-.099,threshold,b,.097,h,facing);
  B(a-.084,-.296,threshold-.131,b+.081,.112,threshold,zinc);
  for(const u of [a+.081,b-.083])B(u-.016,-.115,threshold+.036,u+.016,-.087,h-.072,iron);
  if(withLight){
    B(a+.127,-.14,h-1.032,b-.134,-.099,h-.197,zinc);
    panel(a+.169,b-.177,-.146,h-.989,h-.241,back);
    panel(a+.166,b-.173,-.154,h-.993,h-.237,glass);
  }
  B(a+.079,-.141,threshold+.732,a+.174,-.098,threshold+1.223,ash);
  rod(v(a+.124,-.145,threshold+.979),v(a+.124,-.21,threshold+.979),.036,lead,7);
  rod(v(a+.125,-.209,threshold+.979),v(a+.237,-.209,threshold+.979),.019,zinc,6);
  B(x-.147,-.157,h+.166,x+.147,.029,h+.286,iron);
  B(x-.096,-.159,h+.164,x+.096,-.028,h+.248,ivory);
}
