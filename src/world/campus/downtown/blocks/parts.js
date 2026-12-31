import {M,frame,basis,v,rod,quad,pole,two,glazing,upperPane,shopPane,railPane,emitter,ink,zinc,steel,dark,iron,white} from '../geometry.js';
import { place } from '../../buildings/design.js';
import { inscription } from '../../../chinatown/buildings/dundas-inscriptions.js';

export const vision=glazing(upperPane),clear=glazing(shopPane),safety=glazing(railPane);
export const charcoal=new M(0x31363b,.39),ivory=new M(0xd8d8ce,.281),reveal=new M(0x62686b,.347),
  studio=new M(0x706d60,.0216),led=new M(0xfff0d8,1.62),joint=new M(0x2c2c2b,.21),
  wire=new M(0x555656,.416),satin=new M(0xcacbc5,.515),ceramic=new M(0xeee9dd,.37);
export function lettering(f,text,u,d,z,w,h,m=white,italic=0){
  // Remaining non-Latin marks receive separate path work in their own shops.
  const q=text.replace(/[’]/g,"'").toUpperCase().replace(/[^ A-Z0-9.']/g,' ').trim();
  if(q)place(f.p(u,d,z),f.along,()=>inscription(q,-w/2,0,0,w,h,m,italic));
}
export function louvre(f,l,r,d,z,t,step,tone,back=ink){
  const n=Math.max(2,Math.round((t-z)/step));
  f.wall(l,r,d+.065,z,t,back);
  for(let i=0;i<n;i++){
    const y=z+(t-z)*(i+.37)/n;
    quad(f.p(l,d-.027,y-.024),f.p(r,d-.027,y-.024),f.p(r,d+.045,y+.023),f.p(l,d+.045,y+.023),tone);
  }
  for(const a of [l,r])f.box(a-.021,d-.027,z,a+.021,d+.064,t,tone);
  for(let a=l+1.41;a<r-.2;a+=1.41)f.box(a-.019,d-.031,z,a+.019,d+.063,t,tone);
}
export function fan(x,y,z,r,n=11){
  const axis=v(0,0,1),delta=(a,l,h)=>v(x+l*Math.cos(a),y+l*Math.sin(a),z+h);
  pole(x,y,z,z+.149,r,wire,24);
  pole(x,y,z+.149,z+.166,r*.941,ink,24);
  for(let i=0;i<6;i++){
    const a=i*2*Math.PI/6;
    quad(delta(a-.13,r*.14,.172),delta(a+.38,r*.83,.184),delta(a+.69,r*.87,.265),delta(a+.64,r*.17,.23),steel);
  }
  pole(x,y,z+.16,z+.245,r*.165,steel,14);
  for(let i=0;i<24;i++){
    const a=Math.PI*i/12,b=Math.PI*(i+1)/12;
    rod(delta(a,.973*r,.261),delta(b,.973*r,.261),.033,satin,5);
  }
  for(let i=-n;i<=n;i++){
    const d=i*r/(n+.85),q=Math.sqrt(r*r-d*d);
    rod(v(x+d,y-q,z+.269),v(x+d,y+q,z+.269),.0124,satin,4);
  }
  for(const s of [-.43,0,.43]){
    const q=r*Math.sqrt(1-s*s);
    rod(v(x-q,y+r*s,z+.277),v(x+q,y+r*s,z+.277),.019,zinc,5);
  }
}
export function door(f,l,r,d,z,h,metal=satin,style='pull'){
  const split=(l+r)/2,eye=z+1.36;
  for(const c of [l,split,r])f.box(c-.030,d-.067,z,c+.03,d+.065,z+h,metal);
  for(const c of [z,z+h-.094])f.box(l,d-.052,c,r,d+.057,c+.094,metal);
  for(const s of two){
    const p=s===-1?l:split,q=s===-1?split:r;
    f.wall(p+.026,q-.026,d,z+.081,z+h-.078,clear);
    const a=split+s*.139;
    if(style==='pull'){
      for(const b of [.52,1.67])rod(f.p(a,d-.152,z+b),f.p(a,d+.168,z+b),.013,satin,6);
      for(const b of [d-.152,d+.168])rod(f.p(a,b,z+.26),f.p(a,b,z+2.061),.019,satin,8);
    }else f.box(p+.018,d-.086,z+.884,q-.019,d-.048,z+1.028,metal);
    for(let b=p+.091;b<q-.071;b+=.093)for(const t of [0,.07])
      f.wall(b,b+.039,d-.01,eye+t,eye+t+.035,ceramic);
    f.box(p+.022,d-.049,z+h-.15,p+.32,d-.015,z+h-.073,metal);
  }
}
export function light(f,a,b,d,h,m=led) {
  f.box(a,d-.066,h,b,d+.064,h+.058,iron);
  f.box(a+.021,d-.056,h-.022,b-.028,d+.053,h+.007,m);
}
export function pipeRoute(points,r,m=steel,n=10){
  for(let i=1;i<points.length;i++){
    const a=points[i-1],b=points[i];
    rod(a,b,r,m,n);
    const t=b.sub(a).unit().scale(.056);
    rod(a.sub(t),a.add(t),r+.021,zinc,n);
  }
}
