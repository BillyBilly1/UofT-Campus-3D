// Common joinery for the six Elmsley elevations. A bay occupies an
// opening in the wall, with the room continuing behind the angled panes.
import { M, v, rod, tri, quad, segment, metal, bronze, ash, light, reveal, pole, lamp } from './common.js';
import { archBand } from './heritage.js';
import { block } from '../../../../engine/geometry/context.js';

export const ivory=new M(0xd7ceba,.0214), oak=new M(0x5e3828,.0217), mortar=new M(0x96847b,.0216),
  plum=new M(0x753932,.0215), red=new M(0x884737,.0215), clay=new M(0x985547,.0215),
  lead=new M(0x4a4846,.43), slate=new M(0x534f4d,.28), ridge=new M(0x77716a,.452),
  bronzeWood=new M(0x49322d,.0217), gold=new M(0xc6a76b,.48), goldBrick=new M(0xb79060,.0215),
  pane=new M(0x748186,-6), shadow=new M(0x433530,.18), revealClay=new M(0x673b35,.0215);
export function stoneBand(f,z,wall=plum){
  f.ledge(0,f.width,z-.139,z-.052,-.084,.079,wall);
  f.ledge(0,f.width,z-.056,z+.023,-.098,.108,mortar);
  f.ledge(0,f.width,z+.015,z+.094,-.126,.154,ash);
}
export function frieze(f,a,b,z,d,m,n=Math.max(2,Math.round((b-a)/.392))){
  f.ledge(a,b,z-.282,z-.193,-.043,d*.52,m);
  f.ledge(a-.031,b+.026,z-.084,z+.028,-.031,d,m);
  f.ledge(a-.062,b+.057,z+.024,z+.078,-.024,d+.044,lead);
  for(let j=0;j<n;j++){
    const x=a+(b-a)*(j+.5)/n;
    f.ledge(x-.069,x+.07,z-.193,z-.071,-.024,d-.033,m);
    if(j%2===0)f.ledge(x-.048,x+.049,z-.313,z-.159,-.023,d*.692,m);
  }
}
// Each callback owns its entire vertical strip, including both sill
// and lintel. No solid wall is placed behind the glass of an opening.
export function course(f,z,h,wall,openings){
  let begin=0;
  for(const [x,w,make] of openings){
    const a=x-w/2,b=x+w/2;
    if(a<begin-.012||b>f.width+.021)throw Error('Overlapping Elmsley bays '+[f.o.x,f.o.y,begin,a,b]);
    f.panel(begin,a,z,h,0,wall);
    make(a,b,z,h,wall);
    begin=b;
  }
  f.panel(begin,f.width,z,h,0,wall);
}
export function casement(f,l,r,z,h,n=1,frame=ivory,grid=false,depth=1.684){
  reveal(f,l,r,z,h,{frame,glass:pane,depth,divisions:n,plane:-.167,sill:false,transom:.485});
  const pitch=(r-l)/n;
  for(let i=0;i<=n;i++){
    const u=l+pitch*i;
    f.ledge(u-.034,u+.035,z-.006,h+.012,-.196,-.034,frame);
    if(i===n||!grid)continue;
    for(let k=1;k<=3;k++)f.ledge(u+pitch*k/4-.009,u+pitch*k/4+.009,z,h,-.158,-.121,frame);
  }
  if(grid)for(let k=1;k<=5;k++){
    const y=z+(h-z)*k/6;
    f.ledge(l,r,y-.012,y+.011,-.15,-.111,frame);
  }
  f.ledge(l,r,z+(h-z)*.485-.037,z+(h-z)*.485+.032,-.189,-.072,frame);
  for(const u of [z,h])f.ledge(l-.028,r+.03,u-.039,u+.039,-.223,-.044,frame);
}
export function windowAt(f,x,w,lo,hi,n=1,grid=false,frame=ivory){
  return [x,w,(a,b,z,h,m)=>{
    f.panel(a,b,z,lo,0,m);
    f.panel(a,b,hi,h,0,m);
    casement(f,a,b,lo,hi,n,frame,grid);
    f.ledge(a-.113,b+.101,lo-.134,lo+.027,-.194,.14,mortar);
    f.ledge(a-.123,b+.122,lo-.038,lo+.013,-.167,.156,light);
    f.ledge(a-.112,b+.106,hi-.018,hi+.188,-.166,.074,m);
    for(let k=0;k<=8;k++){
      const u=a-.091+(w+.158)*k/8;
      f.panel(u,u+.011,hi+.009,hi+.174,.081,mortar);
    }
  }];
}
export function arched(f,x,w,sill,spring,n=3){
  return [x,w,(a,b,z,h,m)=>{
    const r=w*.5;
    f.panel(a,b,z,sill,0,m);
    casement(f,a,b,sill,spring,n,ivory);
    f.ledge(a-.131,b+.133,sill-.143,sill+.022,-.176,.178,mortar);
    const p=(j,d,top)=>f.at(x-r*Math.cos(Math.PI*j/24),top??spring+r*Math.sin(Math.PI*j/24),d);
    for(let i=0;i<24;i++){
      quad(p(i+1,0),p(i,0),p(i,0,h),p(i+1,0,h),m);
      quad(p(i,-.167),p(i+1,-.167),p(i+1,0),p(i,0),revealClay);
      tri(f.at(x,spring,-.167),p(i,-.167),p(i+1,-.167),pane);
      tri(f.at(x,spring,-1.851),p(i,-1.851),p(i+1,-1.851),shadow);
      quad(p(i,-1.851),p(i+1,-1.851),p(i+1,-.167),p(i,-.167),shadow);
      rod(p(i,-.093),p(i+1,-.093),.052,ivory,6);
    }
    for(let j=1;j<n;j++){
      const u=a+w*j/n;
      const y=spring+Math.sqrt(r*r-(u-x)**2);
      f.ledge(u-.033,u+.033,spring,y,-.188,-.066,ivory);
    }
    for(let i=1;i<6;i++)rod(f.at(x,spring,-.118),p(i*4,-.118),.013,ivory,5);
    for(const [radius,t,d] of [[r,.186,.084],[r+.198,.075,.112]])
      archBand(f,x,spring,radius,t,d,m);
    for(const u of [a,b])f.ledge(u-.061,u+.061,sill,spring,-.12,.013,mortar);
    f.ledge(a-.218,b+.218,spring-.091,spring+.035,-.136,.029,ivory);
  }];
}
export function oval(f,x,w,y,h,frame=mortar){
  return [x,w,(l,r,z,t,m)=>{
    const p=(k,d)=>f.at(x-w*.5*Math.cos(k*Math.PI/12),y+h*.5*Math.sin(k*Math.PI/12),d);
    for(let j=0;j<24;j++){
      const high=j<12?t:z;
      const edge=k=>f.at(x-w*.5*Math.cos(k*Math.PI/12),high,0);
      quad(p(j+1,0),p(j,0),edge(j),edge(j+1),m);
      quad(p(j,-.192),p(j+1,-.192),p(j+1,0),p(j,0),revealClay);
      tri(f.at(x,y,-.194),p(j,-.194),p(j+1,-.194),pane);
      rod(p(j,.023),p(j+1,.023),.065,frame,6);
    }
    f.panel(l,r,y-h*.502,y+h*.502,-.846,shadow);
    f.ledge(x-.021,x+.021,y-h*.498,y+h*.498,-.202,-.115,ivory);
    f.ledge(l,r,y-.018,y+.018,-.192,-.121,ivory);
  }];
}
export function projecting(f,x,w,z0,z1,depth,frame,wall,curved=false,grid=false){
  return [x,w,(l,r,z,h,m)=>{
    f.panel(l,r,z,z0,0,m);
    f.panel(l,r,z1,h,0,m);
    const n=curved?5:3;
    const point=i=>{
      const q=i/n;
      return curved?[l+w*q,depth*Math.sin(Math.PI*q)]:[l+w*[0,.219,.781,1][i],i===0||i===n?0:depth];
    };
    f.panel(l,r,z0,z1,-1.651,shadow);
    const origin=f.at(x,0,-.022);
    for(let i=0;i<n;i++){
      const [a,u]=point(i),[b,v0]=point(i+1);
      const p=f.at(a,0,u),q=f.at(b,0,v0),s=segment([p.x,p.y],[q.x,q.y]),len=s.width;
      s.ledge(0,len,z0,z0+.347,-.184,.025,wall);
      s.ledge(-.044,len+.038,z0-.059,z0+.057,-.184,.113,frame);
      s.ledge(0,len,z1-.238,z1,-.169,.028,wall);
      s.ledge(-.037,len+.041,z1-.083,z1+.114,-.197,.116,frame);
      s.ledge(-.021,len+.035,z1+.096,z1+.143,-.129,.145,lead);
      s.panel(.023,len-.023,z0+.327,z1-.216,-.09,pane);
      for(const k of [.035,len-.035])s.ledge(k-.045,k+.045,z0+.327,z1-.208,-.17,.018,frame);
      const mid=(z0+z1)/2+.056;
      for(const t of [z0+.354,mid,z1-.274])s.ledge(0,len,t-.033,t+.033,-.133,-.014,frame);
      if(grid){
        for(let k=1;k<4;k++)s.ledge(len*k/4-.012,len*k/4+.012,z0+.355,z1-.281,-.091,-.055,frame);
        for(let k=1;k<6;k++){
          const t=z0+.354+(z1-z0-.628)*k/6;
          s.ledge(0,len,t-.011,t+.011,-.104,-.054,frame);
        }
      }
      tri(origin.add(v(0,0,z1+.152)),p.add(v(0,0,z1+.124)),q.add(v(0,0,z1+.124)),lead);
      tri(origin.add(v(0,0,z0)),q.add(v(0,0,z0)),p.add(v(0,0,z0)),wall);
    }
    f.ledge(l,r,z0-.081,z0+.073,-1.675,.048,wall);
    f.ledge(l,r,z1-.089,z1+.088,-1.669,.032,wall);
    for(const u of [l,r])f.ledge(u-.039,u+.039,z0,z1,-1.669,.029,m);
  }];
}
export function doorAt(f,p,w,mat=oak,win=true){
  const x=p.station;
  return [x,w,(a,b,z,h,m)=>{
    const t=p.top,upper=t+2.216;
    f.panel(a,b,z,t,0,m);
    f.panel(a,b,upper+.469,h,0,m);
    reveal(f,a,b,t,upper+.472,{frame:mat,glass:pane,depth:2.426,divisions:1,plane:-.219,sill:false,blind:false});
    for(const u of [a,x-.559,x+.559,b]){
      f.ledge(u-.051,u+.05,t,upper+.477,-.25,.024,mat);
      f.ledge(u-.036,u+.035,t+.031,upper-.012,.019,.047,bronzeWood);
    }
    for(const y of [t,upper,upper+.465])f.ledge(a-.039,b+.039,y-.036,y+.048,-.302,.055,mat);
    f.ledge(x-.531,x+.531,t+.027,win?t+1.069:upper,-.223,-.093,oak);
    for(const u of [x-.509,x+.507])f.ledge(u-.031,u+.036,t,upper,-.168,-.085,oak);
    for(const y of [t+.053,t+.548,t+1.041,upper-.06])
      f.ledge(x-.527,x+.528,y-.033,y+.035,-.173,-.066,bronzeWood);
    for(const y of [t+.124,t+.61])for(const u of [x-.245,x+.245]){
      f.ledge(u-.194,u+.187,y,y+.327,-.105,-.071,bronzeWood);
      f.ledge(u-.169,u+.158,y+.028,y+.304,-.088,-.051,oak);
    }
    for(const u of [x-.433,x+.433])for(let k=0;k<3;k++){
      const y=t+1.133+.356*k;
      f.ledge(u-.037,u+.039,y,y+.35,-.147,-.072,mat);
    }
    for(const y of [t+.188,t+.609,t+1.062,t+1.536,t+1.906])
      for(const [l,r] of [[a,x-.594],[x+.594,b]])f.ledge(l,r,y,y+.037,-.184,-.067,mat);
    for(let i=1;i<6;i++){
      const u=a+w*i/6;
      f.ledge(u-.015,u+.016,upper,upper+.45,-.198,-.121,mat);
    }
    f.ledge(x+.344,x+.421,t+.934,t+1.164,-.102,-.026,gold);
    rod(f.at(x+.381,t+.994,-.032),f.at(x+.381,t+1.119,.052),.034,gold,8);
    f.ledge(a-.113,a-.019,t+1.206,t+1.423,.019,.074,metal);
    f.ledge(a-.104,a-.032,t+1.268,t+1.317,.071,.089,lamp);
  }];
}
export function approach(f,p,deck=ash){
  const x=p.station,r=p.half,d=p.depth;
  f.ledge(x-r-.064,x+r+.064,.031,p.base,p.edge-.063,p.path,ash);
  for(let k=0;k<4;k++){
    const u=p.edge+(p.path-p.edge)*(k+.5)/4;
    f.ledge(x-r-.061,x+r+.056,p.base-.023,p.base+.005,u,u+.019,lead);
  }
  f.ledge(x-r,x+r,-.072,p.top,-.417,d+.021,deck);
  for(let i=0;i<p.count;i++){
    const a=d+i*p.tread,z=p.top-i*p.rise;
    f.ledge(x-r,x+r,-.059,z-.033,a,a+p.tread,deck);
    f.ledge(x-r-.03,x+r+.031,z-.038,z,a-.002,a+p.tread+.026,deck===ash?light:oak);
    f.panel(x-r,x+r,z-.038,z-.027,a+p.tread+.029,mortar);
  }
  for(const side of [-1,1]){
    const u=x+side*(r-.064);
    for(let k=0;k<=p.count;k++){
      const a=d+k*p.tread,z=p.top-k*p.rise;
      const s=k===0||k===p.count?.029:.014;
      rod(f.at(u,z-.019,a),f.at(u,z+.944,a),s,metal,6);
      if(k<p.count)rod(f.at(u,z-.018,a+.126),f.at(u,z+.881,a+.126),.012,metal,5);
    }
    rod(f.at(u,p.top+.936,d),f.at(u,p.base+.936,p.edge),.032,metal,7);
    rod(f.at(u,p.top+.165,d),f.at(u,p.base+.165,p.edge),.019,metal,6);
  }
}
export function column(f,x,d,z,h,mat=ivory,r=.101){
  const p=f.at(x,0,d);
  pole(p.x,p.y,z,h,r,mat,10);
  for(const [a,b,breadth] of [[z,z+.115,1.59],[z+.141,z+.199,1.27],[h-.291,h-.233,1.126],[h-.143,h-.067,1.371]]){
    pole(p.x,p.y,a,b,breadth*r,mat,10);
  }
  f.ledge(x-r*1.57,x+r*1.57,h-.084,h,d-r*1.56,d+r*1.56,mat);
  block(p.x-r,p.y-r,p.x+r,p.y+r);
}
export function mouldings(f,x,w,z,depth,m=ivory){
  f.ledge(x-w/2,x+w/2,z,z+.277,-.096,depth,m);
  f.ledge(x-w/2-.077,x+w/2+.077,z+.211,z+.291,-.108,depth+.097,mortar);
  f.ledge(x-w/2-.109,x+w/2+.109,z+.286,z+.343,-.119,depth+.151,lead);
  const at=f.at(x,0,depth*.49);
  pole(at.x,at.y,z-.162,z,.107,bronze,7);
  pole(at.x,at.y,z-.327,z-.161,.124,lamp,8);
}
