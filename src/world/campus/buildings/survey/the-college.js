import {block} from '../../../../engine/geometry/context.js';
// 297–301 College, CORE Architects. BGO leasing plan pp. 1,3,5,6 for
// the two separate retail floors, west colour boxes and stepped slab edge.
// Approved floor plans do not specify the south service doors or rooms.
import { M, B, rod, v, letters, door, reveal, metal, zinc, aluminium, ash } from '../park-east/common.js';
import { glazing, upperPane } from '../interiors.js';
import { vent, condenser } from './lab-fittings.js';
const brick=new M(0x494443,.0215),ink=new M(0x272932,.296),carbon=new M(0x383c42,.302);
const grey=new M(0x79716b,.0216),putty=new M(0xbfb4a4,.0216), porcelain=new M(0xe3ded2,.297);
const black=new M(0x23272b,.413), white=new M(0xeee9dd,.36), green=new M(0x007452,.351);
const leaf=new M(0x348537,.274), light=new M(0xffeec6,1.382);
const panel=[0x2286a6,0x7cba34,0xb54928,0xe2a726,0x1f8391,0x993621].map(x=>new M(x,.317));
const glass=glazing(upperPane);
export const collegeCondo=id=>id>=140451&&id<=140459;
function shopping(f,a,b,z,t,n,gate=-1,bank=false){
  for(let i=0;i<n;i++){
    const l=a+i*(b-a)/n,r=a+(i+1)*(b-a)/n,c=(l+r)/2;
    if(i===gate){
      door(f,c,z,3.183,(r-l)/2,aluminium);
      reveal(f,l,r,3.181,t,{frame:black,divisions:2,depth:2.716,plane:-.142,blind:false});
      f.ledge(l,r,3.093,3.201,-.318,.107,black);
    }else{
      reveal(f,l,r,z,t,{frame:black,divisions:2,depth:3.112,plane:-.146,blind:false,tint:0x53564c});
      if(z<1){
        const tone=bank?leaf:ink;
        f.ledge(l+.127,r-.132,z+.192,z+1.046,-1.592,-1.059,tone);
        for(let j=0;j<4;j++){
          const u=l+.364+j*(r-l)*.205;
          f.ledge(u-.113,u+.097,z+1.031,z+1.296+.061*(j%3),-1.31,-1.133,[porcelain,green,zinc,leaf][j]);
        }
      }
      f.ledge(l+.218,r-.218,t-.169,t-.114,-1.83,-1.688,light);
    }
    f.ledge(l-.052,l+.052,z,t,-.234,.098,black);
    f.ledge(l,r,t-.894,t-.833,-.179,.035,metal);
  }
}
function td(f,c,d){
  f.ledge(c-.879,c+.879,3.321,4.929,d-.112,d+.064,leaf);
  letters(f,'TD',c,3.718,1.308,.817,d+.071,white);
}
function shops(f){
  const w=f.width;
  f.panel(0,w,-.14,.162,0,brick);
  // West to east: TD Bank, residential lobby, T&T entrance, service pier.
  const a=9.853,b=14.413,t=25.159;
  shopping(f,0,a,.162,3.032,4,2,true);
  f.ledge(0,a,3.027,3.417,-.168,.224,leaf);
  f.panel(0,a,3.412,6.259,0,carbon);
  for(let j=0;j<7;j++)f.ledge(0,a,3.522+.386*j,3.539+.386*j,0,.034,ink);
  td(f,3.371,.062);
  f.panel(a,a+.37,.162,6.259,0,brick);
  shopping(f,a+.37,b-.291,.162,4.298,2,1);
  f.panel(a+.37,b-.291,4.298,6.259,0,ink);
  f.panel(b-.291,b,.162,6.259,0,brick);
  letters(f,'297',12.145,4.736,1.272,.528,.088,white);
  shopping(f,b,t,.162,4.524,4,1);
  f.panel(b,t,4.524,6.259,0,brick);
  f.ledge(b-.224,t+.276,4.244,4.592,-.091,1.845,black);
  for(let j=0;j<9;j++){
    const x=b+.414+j*1.25;
    f.ledge(x-.275,x+.275,4.208,4.245,.714,.856,light);
  }
  f.ledge(b+.178,t-.178,4.618,6.167,-.061,.242,green);
  letters(f,'T T SUPERMARKET',(b+t)/2,5.028,8.966,.734,.258,white);
  // Hand-set ampersand on the green fascia, in the second letter space.
  const stroke=[[.89,0],[.24,.69],[.25,.88],[.44,1],[.69,.94],[.74,.78],[.16,.37],[.14,.15],[.29,.021],[.56,.042],[.89,.55]];
  let prev;
  for(const [u,v] of stroke){
    const pt=f.at((b+t)/2+4.483-(1.04+.91*u)*8.966/15,5.028+.734*v,.278);
    if(prev)rod(prev,pt,.033,white,6);
    prev=pt;
  }
  f.panel(t,w,.162,6.259,0,brick);
  vent(f,t+.411,w-.34,1.349,4.091);
  shopping(f,0,t,6.259,11.431,10);
  f.panel(t,w,6.259,11.431,0,brick);
  f.ledge(0,w,11.421,12.024,-.239,.198,ink);
  for(const u of [a,a+4.47,t,w-.132])f.ledge(u-.124,u+.12,.162,11.641,-.164,.16,black);
  f.ledge(0,w,6.239,6.398,-.221,.187,metal);
}
export function retailBase(f,z,h){
  const w=f.width;
  if(f.n.y>.98)return shops(f);
  if(f.n.x<-.96){
    const start=w-23.16;
    f.panel(start,w,z,.162,0,brick);
    shopping(f,start,w,.162,3.031,8,-1,true);
    f.ledge(start,w,3.027,3.42,-.174,.209,leaf);
    f.panel(start,w,3.416,6.253,0,carbon);
    for(let i=0;i<7;i++)f.ledge(start,w,3.52+.384*i,3.547+.384*i,-.062,.05,ink);
    td(f,w-3.144,.06);
    letters(f,'CANADA TRUST',w-9.177,3.955,8.72,.783,.083,white);
    shopping(f,start,w,6.253,11.411,9);
    f.panel(start,w,11.411,h,0,ink);
    f.panel(0,start,z,h,0,brick);
    for(const c of [2.573,8.978,17.635,26.943])vent(f,c-1.742,c+1.742,3.247,5.516);
    for(const c of [9.411,20.631,29.721]){
      f.ledge(c-1.844,c+1.844,.146,3.771,-.085,.046,carbon);
      for(let i=0;i<16;i++)f.ledge(c-1.791,c+1.791,.3+.2*i,.349+.2*i,.021,.097,metal);
    }
  }else if(f.n.x>.94&&w>24){
    f.panel(0,w,z,5.897,0,brick);
    shopping(f,2.1,w-1.467,5.897,10.974,8);
    f.panel(0,2.1,5.897,h,0,brick);f.panel(w-1.467,w,5.897,h,0,brick);
    f.panel(2.1,w-1.467,10.974,h,0,brick);
    vent(f,3.141,8.229,2.172,4.639);
  }else{
    // The uninterrupted east return of 140449 lies at the edge of
    // the old walk raster. Its 21.29 m brick face turns 10 mm in X.
    if(f.n.x>.999&&z<.26&&h>2.1){
      const p=f.at(0,z),q=f.at(w,z);
      if(Math.abs(q.x-p.x)<.02)block(p.x,p.y,q.x,q.y);
    }
    f.panel(0,w,z,h,0,brick);
    for(let i=1.174;i<w-2.509;i+=4.67){
      vent(f,i,i+2.422,8.396,10.027);
      f.ledge(i-.477,i-.377,z,h,-.056,.072,zinc);
    }
  }
  f.ledge(0,w,h-.261,h+.069,-.131,.114,carbon);
}
const levels=[12,15.2,18.4,21.6,24.6,27.9,31.2,34.2,37.2,40.2,43.35,46.5,49.65,52.8];
function projectingBox(f,a,b,lo,hi,tint){
  f.ledge(a,b,lo,lo+.197,-.082,1.208,porcelain);
  f.ledge(a,b,hi-.137,hi,-.071,1.208,ash);
  for(const x of [a+.05,b-.05]){
    f.ledge(x-.042,x+.042,lo,hi,.01,1.209,tint);
    f.ledge(x-.067,x+.067,lo,hi,1.172,1.242,zinc);
  }
  f.panel(a,b,lo+.198,lo+1.245,1.104,glass);
  f.ledge(a,b,lo+1.23,lo+1.288,1.064,1.178,aluminium);
  f.ledge(a,b,lo+.198,lo+.366,1.052,1.197,tint);
  f.ledge(a,b,hi-.184,hi-.057,1.073,1.214,tint);
}
export function collegeSlab(f,id,z,h){
  if(!collegeCondo(id))return false;
  const w=f.width;
  z=Math.max(12,z);
  if(z>=h-.036)return true;
  if(id===140459){
    z=Math.max(z,12);
    const top=52.8;
    if(z<top)collegeSlab(f,140458,z,top);
    f.panel(0,w,top,h,0,putty);
    if(w>4.47)vent(f,.646,w-.642,53.634,56.549);
    f.ledge(0,w,h-.129,h+.144,-.22,.176,zinc);
    return true;
  }
  if(w<1.313){
    f.panel(0,w,z,h,0,grey); return true;
  }
  const west=f.n.x<-.93, north=f.n.y>.96;
  const count=Math.max(1,Math.round(w/(north?3.512:west?3.68:3.217)));
  for(let i=0;i<levels.length-1;i++){
    const lo=Math.max(z,levels[i]),hi=Math.min(h,levels[i+1]);
    if(hi-lo<.15)continue;
    const upper=lo>=31.1;
    for(let j=0;j<count;j++){
      const a=w*j/count,b=w*(j+1)/count, p=f.at((a+b)*.5,lo);
      const color=west&&p.y> -451&&lo<31.2&&w>3.8&&((j+i*3)%7!==3);
      const solid=!upper&&!color&&j%3===1;
      const edge=upper?.068:solid?.417:.176;
      const l=a+edge,r=b-edge;
      const base=lo+(upper||color?.197:solid?.941:.514),head=hi-.274;
      const m=upper?carbon:solid?grey:putty;
      f.panel(a,l,lo,hi,0,m); f.panel(r,b,lo,hi,0,m);
      f.panel(l,r,lo,base,0,m); f.panel(l,r,head,hi,0,upper?ink:grey);
      reveal(f,l,r,base,head,{frame:carbon,plane:-.126,divisions:r-l>2.5?3:2,transom:.463,depth:1.537});
      f.ledge(l,r,base-.074,base,-.136,.062,aluminium);
      if(color)projectingBox(f,a+.036,b-.046,lo,hi,panel[(Math.floor((p.y+468)/3.68)*5+Math.floor(i/2)*3)%6]);
      if(north&&!upper&&!solid){
        f.ledge(a+.124,a+.276,lo,hi,-.037,.167,porcelain);
        f.ledge(r-.033,r+.073,lo,hi,-.156,.069,metal);
      }
    }
    if(upper){
      f.ledge(0,w,lo-.145,lo+.091,-.177,1.28,porcelain);
      f.panel(0,w,lo+.091,lo+1.13,1.117,glass);
      f.ledge(0,w,lo+1.109,lo+1.17,1.086,1.173,zinc);
      for(let j=0;j<=count;j++){
        const u=w*j/count;
        f.ledge(u-.021,u+.021,lo+.049,lo+1.12,1.073,1.153,metal);
      }
    }else f.ledge(0,w,hi-.097,hi,-.129,.071,metal);
  }
  f.ledge(0,w,h-.17,h+.149,-.178,h>=40?1.244:.185,porcelain);
  return true;
}
export function collegePlant(){
  condenser(6.242,-413.12,57.3,3,2);
  condenser(10.621,-427.035,57.3,2,3);
  for(const x of [6.16,8.34,10.52,12.7]){
    B(x,-428.07,57.282,x+1.753,-417.638,57.557,ash);
    rod(v(x+.853,-427.374,57.557),v(x+.853,-418.866,57.557),.182,metal,8);
  }
  for(const [x,y,w,d]of [[26.55,-417.676,1.596,14.203],[25.11,-445.41,6.158,3.908],[8.53,-453.247,17.334,1.069]]){
    B(x,y,Math.abs(y)>451?21.592:31.19,x+w,y+d,Math.abs(y)>451?21.824:31.415,ash);
  }
}
