// Madison inventory MM160011 54, 55, 56, 58, 61 and 2024–26 frontage
// checks. All stem depths, carved relief and stair runs are interpreted
// inside the measured street facets. The retained side door of 6A has
// no separate address assignment.
import {B,rod,quad,v,tri,panel,stone,cream,sill,iron,bronze,timber,ash,oak,lead,band,redbrick,
  glazing,inscription,white} from './parts.js';
import {connection} from './walks.js';
import {bracket,quoin} from './joinery.js';
import {railing} from './verandah.js';
import {shrub,species} from './gardens-detail.js';

export function stonePath(id,x,width,landing,n,rise,obstacle,a,into){
  const first=id===359830?3:n,extra=first===n?0:.843,inc=(rise-.16)/n;
  const l=x-width*.5,b=x+width*.5,last=landing+.288*n+extra;
  B(l,-landing,.093,b,.012,rise,stone);
  for(let j=0;j<n;j++){
    const near=landing+.288*j+(j>first?extra:0),far=near+.288+(j===first?extra:0);
    const high=rise-inc*j;
    B(l,-far,.108,b,-near,high,id===356968?redbrick:stone);
    if(id===356968){
      panel(l,b,-far-.003,high-.084,high-.077,band);
      for(let i=1;i<11;i++){
        const u=l+width*i/11;
        panel(u-.004,u+.004,-far-.004,high-.077,high,band);
        quad(v(u-.004,-far,high+.002),v(u+.004,-far,high+.002),
          v(u+.004,-near,high+.002),v(u-.004,-near,high+.002),band);
      }
    }else panel(l,b,-far-.003,high-.053,high-.007,sill);
  }
  for(const q of [l+.073,b-.073]){
    if(id===359971){
      // 105 Walmer. Splayed stone caps follow the measured stair rise,
      // with the same outside cheeks blocked to grade at both returns.
      B(q-.068,-landing,.124,q+.068,.019,rise+.796,band);
      B(q-.075,-landing-.037,rise+.761,q+.075,.026,rise+.862,stone);
      const h=rise+.796, low=.959;
      for(const x of [q-.068,q+.068]) {
        quad(v(x,-landing,.123),v(x,-last,.123),v(x,-last,low),v(x,-landing,h),band);
      }
      for(const d of [0,.095])quad(v(q-.076,-landing,h+d),v(q-.076,-last,low+d),
        v(q+.076,-last,low+d),v(q+.076,-landing,h+d),sill);
      for(const x of [q-.076,q+.076])quad(v(x,-landing,h),v(x,-last,low),v(x,-last,low+.095),v(x,-landing,h+.095),stone);
      B(q-.075,-last-.021,.111,q+.075,-last+.087,low+.096,stone);
      obstacle(q-.074,-last-.022,q+.074,-.029);
      continue;
    }
    const post=(d,z)=>{
      B(q-.027,-d-.026,z-.049,q+.027,-d+.026,z+.886,iron);
      B(q-.051,-d-.051,z-.017,q+.051,-d+.051,z+.033,bronze);
    };
    const rail=(s,h,e,t)=>rod(v(q,-s,h+.883),v(q,-e,t+.883),.031,iron,6);
    post(.164,rise);post(landing,rise);post(last,.16+inc);
    rail(.164,rise,landing,rise);
    if(extra){
      const d=landing+.288*first,z=rise-first*inc;
      post(d-.039,z+inc);post(d+extra,z);
      rail(landing,rise,d-.039,z+inc);
      rail(d-.039,z+inc,d+extra,z);
      rail(d+extra,z,last,.16+inc);
    }else rail(landing,rise,last,.16+inc);
    obstacle(q-.033,-last-.032,q+.033,-.097);
  }
  connection(id,a,into,x,width*.942,last-.035,.182);
}
export function roundLight(w,z,top,m,t){
  const x=w/2,h=z+(top-z)*.53,r=.484;
  // Square outside the ring, circular inside. The outer faces close
  // against the masonry, leaving an actual opening and deep reveal.
  const p=(i,d,q=r)=>v(x+q*Math.cos(i*Math.PI/12),d,h+q*Math.sin(i*Math.PI/12));
  const rim=i=>{
    const c=Math.cos(i*Math.PI/12),s=Math.sin(i*Math.PI/12);
    const m=1/Math.max(Math.abs(c),Math.abs(s));
    return v(x+c*m*w*.5,0,h+s*m*.817);
  };
  panel(0,w,0,z,h-.817,m);panel(0,w,0,h+.817,top,m);
  for(let i=0;i<24;i++){
    quad(p(i,0),rim(i),rim(i+1),p(i+1,0),m);
    quad(p(i,0),p(i+1,0),p(i+1,.649),p(i,.649),stone);
    quad(p(i,-.12),p(i,-.12,r+.127),p(i+1,-.12,r+.127),p(i+1,-.12),i%2?sill:stone);
    for(const q of [r,r+.127])quad(p(i,-.12,q),p(i+1,-.12,q),p(i+1,0,q),p(i,0,q),sill);
    tri(v(x,.17,h),p(i,.17),p(i+1,.17),glazing(-7));
  }
  panel(x-r,x+r,.649,h-r,h+r,ash);
  B(x-.026,.093,h-r,x+.026,.146,h+r,t);
  B(x-r,.096,h-.022,x+r,.152,h+.022,t);
}
export function carvedHouse(id,x,w,h){
  if(id===357337){
    const r=w*.173;
    for(let j=0;j<18;j++){
      const z=.033+j*.162,k=w*.5-(z+.162)/1.242;
      if(k<.043)break;
      const intervals=z<w*.36?[[-k,-r],[r,k]]:[[-k,k]];
      for(const [l,b]of intervals)if(b-l>.021)B(x+l,-.111,h+z,x+b,-.042,h+z+.134,iron);
    }
  }
  if(id===357996){
    for(const q of [-1,1]){
      const u=x+q*w*.267;
      B(u-.046,-.163,h-.041,u+.046,-.033,h+.262*w,bronze);
      rod(v(u,-.134,h+.032),v(x+q*w*.372,-.134,h+.106*w),.047,bronze,4);
    }
    B(x-.5*w,-.137,h-.1,x+.5*w,.013,h+.026,bronze);
  }
}
export function annexPorch(id,r,z,d,h,extent,obstacle){
  const w=r.w,x=w/2,p=r.ordinal,t=z+d;
  if(id===357996&&p===0){
    const head=z+2.539,depth=Math.min(1.17,extent*.333),face=-depth+.099;
    for(const sign of [-1,1]){
      const u=x+sign*.957;
      B(u-.116,face-.11,z,u+.116,face+.11,z+.319,band);
      B(u-.078,face-.074,z+.282,u+.078,face+.074,head,cream);
      for(const side of [-1,1]){
        const end=u+side*.477;
        rod(v(u,face,head-.618),v(end,face,head-.073),.061,cream,4);
        rod(v(u,face,head-.412),v(end,face,head-.051),.031,oak,4);
      }
      rod(v(u,face,head-.631),v(u,-.052,head-.079),.058,cream,4);
      obstacle(u-.11,face-.11,u+.11,face+.11);
    }
    B(.029,face-.094,head-.116,w-.029,.041,head+.032,cream);
    B(.006,face-.152,head+.021,w+.047,.041,head+.132,bronze);
    B(x-.151,face-.137,head-.234,x+.152,face-.082,head+.022,bronze);
    inscription('6',x-.069,face-.152,head-.202,.139,.192,white);
    for(let j=0;j<8;j++){
      const u=.187+j*.384;
      B(u-.036,-.111,t+.091,u+.036,.015,t+.417,oak);
    }
  }
  if(id===359909&&p===2){
    const x=w*.25,head=z+Math.min(d-.28,2.54);
    for(const u of [x-.932,x+.93]){
      B(u-.064,-1.142,z-.074,u+.064,-1.017,head+.073,cream);
      B(u-.098,-1.183,z-.101,u+.098,-.975,z+.174,stone);
      obstacle(u-.098,-1.183,u+.098,-.975);
    }
    B(x-.641,.026,head-.334,x+.641,.153,head-.286,iron);
    for(const s of [-1,1])B(x+.233*s-.016,.032,head-.319,x+.233*s+.016,.173,head,iron);
  }
  if(id===359898){
    if(p===1){
      for(const sign of [-1,1]){
        const u=x+sign*1.776,pt=r.a.add(r.d.unit().scale(u));
        const at=pt.add(v(1.71,.011));
        rod(v(u,-1.71,.183),v(u,-1.71,.57),.198,band,9,.288);
        rod(v(u,-1.71,.553),v(u,-1.71,.633),.308,stone,9,.301);
        rod(v(u,-1.71,.623),v(u,-1.71,.637),.258,ash,9);
        shrub(at.x,at.y,species.Box,.588,.795,.633,u);
        B(u-.346,-2.054,.112,u+.346,-1.367,.183,stone);
        obstacle(u-.309,-2.021,u+.309,-1.402);
      }
      for(let j=0;j<15;j++){
        const t=.03+j*(w-.047)/15;
        B(t,-extent+.049,.117,t+w/15-.013,-.079,.167,stone);
      }
    }
    if(p===2){
      const left=.388,b=w-.39;
      B(left,-1.344,t-.168,b,.074,t+.034,cream);
      for(const u of [left+.128,b-.123]){
        bracket(u,-.948,t-.149,.129,.361,stone);
        rod(v(u,-.36,t-.626),v(u,-1.154,t-.146),.071,cream,4);
        B(u-.044,-1.284,t+.787,u+.044,-.762,t+.859,iron);
      }
      railing(left+.114,b-.112,-1.281,t+.03,iron);
    }
  }
  if(id===357337&&p===0){
    const q=x*.5;
    for(const s of [-1,1]){
      const u=q+s*.978;
      for(let i=0;i<7;i++)B(u-.014,-1.114+i*.139,z,u+.014,-1.09+i*.139,z+.871,iron);
      rod(v(u,-1.221,t-.19),v(u,-.069,t+.28),.022,iron,5);
    }
  }
  if(id===356981&&p===2){
    const q=w*.625,top=z+2.54;
    for(const s of [-1,1]){
      const u=q+s*.93;
      quoin(u-.155,u+.155,-.052,z,top+.064,stone,7,.249);
      B(u-.194,-.349,top-.343,u+.194,.026,top+.083,band);
      for(let i=0;i<6;i++){
        const a=i*Math.PI/3;
        rod(v(u,-.353,top-.128),v(u+.131*Math.cos(a),-.407,top-.128+.128*Math.sin(a)),.038,sill,5,.051);
      }
    }
    const c=w*.875,b=z+.868*d;
    B(c-1.192,-.177,b+.012,c+1.192,.017,b+.136,cream);
    quad(v(c-.112,-.192,b-.047),v(c+.112,-.192,b-.047),v(c+.168,-.192,b+.174),v(c-.168,-.192,b+.174),stone);
    B(.228,-.203,t+.023,.402,.011,t+.336,lead);
    rod(v(.319,-.193,t+.198),v(.319,-1.778,t+2.049),.027,lead,6);
  }
  if(id===357638){
    const end=w*.577;
    B(.111,-1.466,t-.074,end,.039,t+.066,stone);
    B(.087,-1.492,t+.053,end+.019,.07,t+.121,lead);
    railing(.233,end-.112,-1.427,t+.114,cream);
    for(const [l,b]of [[.109,.3*w-1.059],[.3*w+1.063,end]])obstacle(l,-1.302,b,.003);
    const stations=[.249,.3*w+1.096,end-.147];
    for(const u of stations){
      const feet=u<.51;
      if(feet)B(u-.126,-1.326,.118,u+.126,-1.071,z+.214,redbrick);
      const lower=feet?z+.21:.141;
      B(u-.07,-1.293,lower,u+.07,-1.149,t,cream);
      B(u-.097,-1.324,t-.326,u+.097,-1.111,t-.182,band);
      obstacle(u-.119,-1.329,u+.119,-1.07);
    }
  }
}
