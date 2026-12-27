// Retail stock, built in metres. Clothes sit on projecting hangers or T-stands.
// The cloth is a closed shell around successive cuts, with separate lapels,
// cuffs and seams. No bodies or heads are placed behind the glass.
import { B,M,v,quad,rod,pair,brass,black,lead,zinc,cream,snow,copper,glowing,iron,oak } from './fittings.js';
export const camel = new M(0xc99057,.24), pine = new M(0x315446,.24), blush = new M(0xe1a193,.24),
  jean = new M(0x486280,.27), plum = new M(0x611f3c,.25), saffron = new M(0xf79921,.26);
export function garment(x,y,z,m,cut='coat',scale=1,stand=true) {
  const p=(u,d,h)=>v(x+u*scale,y+d*scale,z+h*scale);
  const quilt=cut==='down',dress=cut==='dress',short=cut==='tee',shorter=short||cut==='shirt'||quilt;
  const hem=dress?.18:shorter?.84:.43;
  const trim=m===black||m===plum?zinc:lead;
  if(stand){
    rod(p(0,0,0),p(0,0,1.68),.018*scale,brass,6);
    rod(p(0,0,0),p(0,0,.044),.19*scale,black,10);
  }
  for(const i of pair) rod(p(0,0,1.68),p(.238*i,0,1.558),.016*scale,brass,5);
  const sections=[[hem,dress?.405:quilt?.254:.239],[1.036,quilt?.235:.182],[1.385,.244],[1.523,.231],[1.59,.097]];
  const point=([h,r],j)=>{
    const angle=Math.PI*j/5;
    const k=Math.max(0,1.04-h);
    return p(Math.cos(angle)*r,Math.sin(angle)*(.107+k*.1)+(j%2)*k*.053,h+k*(j%3)*.021);
  };
  for(let i=1;i<sections.length;i++){
    const a=sections[i-1],b=sections[i];
    for(let j=0;j<10;j++)quad(point(a,j),point(a,j+1),point(b,j+1),point(b,j),m);
  }
  rod(p(0,0,1.56),p(0,0,quilt?1.664:1.62),.107*scale,m,9,.097*scale);
  for(const s of pair){
    if(!dress){
      const tip=short?p(.354*s,0,1.301):p(.322*s,-.049,.88);
      rod(p(.183*s,0,1.491),tip,(quilt?.112:.084)*scale,m,7,.068*scale);
      rod(tip,tip.add(v(0,0,-.043*scale)),.064*scale,m,6);
    }
    if(!dress&&!quilt&&!short)quad(p(0,-.127,1.24),p(.122*s,-.122,1.423),p(.083*s,-.069,1.604),p(.018*s,-.14,1.492),cut==='shirt'?snow:trim);
    if(!shorter&&!dress)rod(p(.081*s,-.116,.87),p(.178*s,-.079,.922),.009*scale,trim,4);
  }
  if(quilt)for(let i=0;i<6;i++){
    const h=.928+i*.11;
    for(let j=5;j<10;j++)rod(point([h,.246],j),point([h,.246],j+1),.008*scale,trim,4);
  }
  if(!dress&&!short){
    rod(p(0,-.124,hem),p(0,-.121,quilt?1.611:1.231),.007*scale,quilt?zinc:trim,4);
    if(!quilt)for(let i=0;i<4;i++)rod(p(.018,-.127,1.19-i*.111),p(.018,-.142,1.19-i*.111),.015*scale,brass,6);
  }else rod(p(0,-.054,1.451),p(0,-.066,1.576),.063*scale,trim,8,.089*scale);
}
export function folds(x,y,z,stock) {
  for(const [i,m] of stock.entries()){
    const h=z+i*.073, u=x+(i%2)*.015;
    B(u-.177,y-.126,h,u+.177,y+.134,h+.07,m);
    rod(v(u-.173,y-.122,h+.036),v(u+.173,y-.122,h+.036),.036,m,7);
    B(u+.091,y-.161,h+.012,u+.144,y-.14,h+.048,cream);
  }
}
export function shoe(x,y,z,m,cut='low'){
  const boot=cut==='boot',heel=cut==='heel', sport=cut==='sport';
  const p=(u,d,h)=>v(x+u,y+d,z+h);
  const profile=heel?[[-.165,.048],[-.061,.051],[.084,.158],[.138,.184]]:[[-.163,.052],[-.068,.073],[.043,.142],[.141,.12]];
  for(const s of pair){
    for(let j=1;j<profile.length;j++){
      const [a,t]=profile[j-1],[b,h]=profile[j],f=heel&&j>1?t-.033:.027,g=heel&&j>1?h-.033:.027;
      quad(p(a,.061*s,f),p(b,.061*s,g),p(b,.053*s,h),p(a,.053*s,t),m);
      quad(p(a,.053*s,t),p(b,.053*s,h),p(b,0,h+.012),p(a,0,t+.012),m);
      quad(p(a,.063*s,f-.025),p(b,.063*s,g-.025),p(b,.063*s,g),p(a,.063*s,f),sport?snow:lead);
    }
  }
  rod(p(-.154,0,.008),p(-.154,0,.052),.059,sport?snow:m,9,.047);
  if(boot) {
    rod(p(.084,0,.092),p(.099,0,.353),.077,m,8,.09);
    rod(p(.099,0,.347),p(.099,0,.37),.092,lead,8);
    rod(p(.058,-.072,.115),p(.063,-.083,.35),.005,brass,4);
  }else if(heel)rod(p(.122,0,.014),p(.107,0,.154),.007,black,6,.017);
  else for(let k=0;k<4;k++)rod(p(k*.022-.049,-.057,.089+k*.014),p(k*.022-.036,.051,.093+k*.014),.006,sport?snow:brass,4);
}
export function bottles(x,y,z,stock,scale=1){
  for(const [j,m]of stock.entries()){
    const h=scale*[.181,.223,.178,.198][j%4],u=x+scale*j*.107,r=scale*.039;
    const p=t=>v(u,y,z+h*t);
    rod(p(0),p(.69),r,m,8);
    rod(p(.69),p(.788),r,m,8,r*.49);
    rod(p(.788),p(1),r*.49,j%2?copper:iron,6);
    B(u-r*.69,y-r*.998,z+h*.19,u+r*.69,y-r*.764,z+h*.49,j%3?cream:snow);
  }
}
export function spots(a,b,y,h,n,m=iron){
  B(a,y-.027,h-.052,b,y+.027,h,m);
  for(let i=0;i<n;i++){
    const x=a+(i+.5)*(b-a)/n;
    rod(v(x,y,h-.026),v(x,y,h-.177),.021,m,6);
    rod(v(x,y+.04,h-.133),v(x,y-.031,h-.274),.071,m,8);
    rod(v(x,y-.03,h-.273),v(x,y-.041,h-.29),.059,glowing,8);
  }
}
