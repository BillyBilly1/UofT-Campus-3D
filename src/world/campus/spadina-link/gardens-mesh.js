import {B,M,quad,v,rod,cream,lead,iron,ash,paint,limestone,stone} from './detail.js';
import {gardenRails,beds,walks} from './gardens.js';
const soil=new M(0x5a4536,.0213), turf=new M(0x657345,.0217), hedge=new M(0x4a653f,.0217);
function paved(x,y,u,t,h,m){
  quad(v(x,y,h),v(u,y,h),v(u,t,h),v(x,t,h),m);
}
function fence(x,u,y,t,type){
  const pale=type==='pale',wire=type==='wire',m=pale?cream:iron;
  const posts=Math.ceil((u-x)/1.629),pitch=(u-x)/posts;
  for(let k=0;k<=posts;k++){
    const p=x+pitch*k;
    B(p-.049,y-.049,.127,p+.049,y+.049,t+.081,m);
    if(wire)continue;
    for(const h of [.21,t+.055])B(p-.063,y-.063,h,p+.063,y+.063,h+.059,pale?limestone:lead);
    B(p-.041,y-.041,t+.11,p+.041,y+.041,t+.146,m);
  }
  for(const h of [.26,t-.032])B(x,y-.03,h,u,y+.031,h+.038,m);
  const n=Math.ceil((u-x)/(wire?.181:pale?.131:.155));
  for(let j=1;j<n;j++){
    const p=x+(u-x)*j/n;
    if(wire){
      const b=x+(u-x)*(j-1)/n;
      for(const s of [-1,1])for(let k=0;k<3;k++){
        const a=.279+(t-.299)*k/3,top=.279+(t-.299)*(k+1)/3;
        const r=s<0?b:p,l=s<0?p:b;
        quad(v(r,y,a),v(r+.012,y,a),v(l+.012,y,top),v(l,y,top),lead);
      }
    }else{
      const r=pale?.026:.012;
      B(p-r,y-r,.254,p+r,y+r,t+.027,m);
      if(!pale)B(p-.02,y-.02,t-.142,p+.02,y+.02,t-.087,lead);
    }
  }
}
export function oxfordCourt(id){
  const owns=(x)=>id===140460?x<52:id===140196?x>=52&&x<65:false;
  const here=(x,y)=>y< -530?id===140124:owns(x);
  for(const [x,y,u,t] of beds){
    if(!here(x,y))continue;
    paved(x,y,u,t,.149,soil);
    paved(x+.124,y+.157,u-.081,t-.119,.154,turf);
    const a=y< -530?t-.239:y+.217;
    for(let p=x+.224;p<u-.15;p+=.382){
      const tip=v(p,a,.445);
      rod(v(p,a,.159),tip,.041,soil,5);
      for(const d of [-1,1]){
        rod(v(p,a,.223),v(p+.079*d,a+.048,.431),.126,hedge,6,.056);
        rod(v(p,a,.239),v(p,a+.105*d,.382),.081,turf,6,.041);
      }
    }
  }
  for(const [x,y,t,w] of walks){
    if(!here(x,y))continue;
    const n=Math.ceil((t-y)/.718),cols=Math.ceil(w/1.47);
    paved(x-w*.5,y,x+w*.5,t,.148,ash);
    for(let j=0;j<n;j++)for(let k=0;k<cols;k++){
      const a=x-w*.5+k*w/cols,b=a+w/cols;
      paved(a+(k===0?.058:.009),y+(t-y)*j/n+.013,b-(k===cols-1?.058:.008),y+(t-y)*(j+1)/n,.155,stone);
    }
  }
  for(const [x,u,y,t,m] of gardenRails)if(here(x,y))fence(x,u,y,t,m);
}
