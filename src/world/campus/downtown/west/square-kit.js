// Joinery common to the St Patrick houses. Unit dimensions and window
// cuts, masonry, roof planes, party walls and steps live with each house.
import {B,M,v,div,X,Y,Z,group,place,panel,frame,quad,tri,rod,rodZ,beam,tube,span,
  pi,tau,text,alloy,ash,brass,cream,black,snow,ivory,zinc,lead} from './craft.js';
import {sqOrigin,sqAxis,sqBed,stairRuns} from './square-plan.js';
export const orange=new M(0xb36448,.0215),weathered=new M(0xa4553f,.0215),rust=new M(0x8b483b,.0215),
  pink=new M(0xc98668,.0215),soft=new M(0xdb987f,.0215),creamBrick=new M(0xd1a776,.0215),
  trim=new M(0xb49b6b,.0212),tan=new M(0xd9b477,.0213),umber=new M(0x704a38,.0218),
  clay=new M(0xad5344,.0215),raisin=new M(0x633b32,.0218),red=new M(0x993f34,.0218),
  pale=new M(0xaba49a,.0212),foot=new M(0x77716c,.0213),chert=new M(0x77675c,.0214),
  stem=new M(0x8c6d4c,.0218),rake=new M(0x443c3b,.415),mortar=new M(0x99736a,.0212),
  zincTop=new M(0x807b7e,.491),flash=new M(0x4c484a,.438),charcoal=new M(0x282729,.417),
  bone=new M(0xefeee7,.339),blue=new M(0x233638,.42),sage=new M(0x74936b,.0217),
  moss=new M(0x435b42,.0217),tar=new M(0x423e3b,.0213),gravel=new M(0x988d80,.0213),
  shadow=new M(0x352e2b,.37916),lit=new M(0xb19d82,.37928),opal=new M(0xffdb94,1.617),
  linen=new M(0xdbd1c2,.0218),drape=new M(0x577374,.0218),reed=new M(0xc9b598,.0218),
  greenBin=new M(0x284f3d,.39),navy=new M(0x253451,.37),greyBin=new M(0x3e4144,.39);
export const windows=[0x8d9b9d,0x9eaaad,0x77898e,0x718384,0x89a9aa].map(col=>new M(col,-7.398));
export const shingle=[0xb68e72,0xbd9173,0xb58869,0xb88c6f,0xc59674,0xb78b70,0xbb8e6f,0xaf856c].map(col=>new M(col,.0218));
export function section(label,fn){
  group('St Patricks Square / '+label);
  place(v(...sqOrigin),v(...sqAxis),fn);
}
export function masonry(l,r,t,d,z,h,material,holes=[]){
  // Slice at the actual reveals. Open brickwork runs behind all of
  // the separate frames, including the side windows in arch recesses.
  if(r-l<.004||h-z<.004)return;
  holes=holes.filter(([, ,b,e])=>b<h-.0005&&e>z+.0005);
  const xs=[...new Set([l,r,...holes.flatMap(q=>q.slice(0,2)).filter(x=>x>l&&x<r)])].sort((a,b)=>a-b);
  for(let j=0;j<xs.length-1;j++){
    const x=xs[j],a=xs[j+1];
    if(a-x<.004)continue;
    const mid=(x+a)/2;
    const cuts=holes.filter(([l,r])=>mid>l&&mid<r).sort((x,y)=>x[2]-y[2]);
    let low=z;
    for(const [u,v,k,s]of cuts){
      if(k>low+.004&&low<h-.003)B(x,t,low,a,d,Math.min(k,h),material);
      low=Math.max(low,s);
    }
    if(h>low+.004)B(x,t,low,a,d,h,material);
  }
}
export function sash(a,b,y,z,h,paint=bone,id=0,split=.53,n=1,style='glass',d=1.164){
  const m=id%7<2?lit:shadow,clearance=.038,bar=div(split,1,z,h);
  const left=a+clearance,right=b-clearance,p=y+.12,end=p+d;
  frame(a-.009,b+.009,y-.017,z-.008,h+.007,.052,.129,paint);
  B(a-.074,y-.101,z-.077,b+.073,y+.188,z+.014,id%3?chert:pale);
  B(a-.053,y-.106,z-.019,b+.063,y+.059,z+.013,id%3?foot:pale);
  for(let j=0;j<n;j++){
    const x=div(j,n,left,right),r=div(j+1,n,left,right);
    if(j)B(x-.026,y-.008,z+.018,x+.029,p,h-.013,paint);
    if(split>0){
      B(x,y+.001,bar-.027,r,p,bar+.027,paint);
      panel(x+.009,r-.009,y+.044,z+.022,bar-.008,windows[(id+j)%5]);
    }
    panel(x+.009,r-.009,y+.071,split>0?bar+.007:z+.014,h-.011,windows[(id+j)%5]);
  }
  const l=a+.014,r=b-.014;
  panel(l,r,end,z-.024,h+.016,m);
  B(l-.028,p,z-.043,l+.011,end,h+.041,m);
  B(r-.014,p,z-.037,r+.037,end,h+.038,m);
  B(l,p,z-.037,r,end,z+.002,stem);
  B(l,p,h-.002,r,end,h+.034,foot);
  if(style==='curtain'||style==='teal'){
    const w=(r-l)/10,k=style==='teal'?drape:linen;
    for(let i=0;i<10;i++){
      const t=i===9?.032:i%2?.076:.045;
      quad(v(l+w*i,p+t,z+.007),v(l+w*(i+1),p+.122-t,z+.009),
        v(l+w*(i+1),p+.122-t,h-.007),v(l+w*i,p+t,h-.007),k);
    }
  }else if(style==='blind'){
    const n=Math.floor((h-z)*.61/.05);
    for(let i=0;i<n;i++)panel(l,r,p+.098,h-.049*i-.038,h-.049*i,linen);
  }else if(style==='sheer'){
    const width=(r-l)*.236;
    panel(l,l+width,p+.081,z+.012,h,reed);panel(r-width*.66,r,p+.093,z+.013,h,drape);
    B(l+.117,end-.473,z,r-.106,end-.107,z+.376,umber);
    B(l+.107,end-.484,z+.367,r-.091,end-.094,z+.401,linen);
    rodZ((l+r)/2,end-.292,z+.399,z+.484,.093,pale,8);
    for(let j=0;j<6;j++)rod(v((l+r)/2,end-.292,z+.468),
      v((l+r)/2+.113*Math.cos(j),end-.292+.101*Math.sin(j),z+.621+.071*(j%3)),.017,j%2?sage:moss,5,.006);
  }else if(style==='grid'){
    for(let k=1;k<=4;k++){
      const x=div(k,5,l,r);
      B(x-.009,y+.018,z+.037,x+.012,y+.04,h-.031,paint);
    }
  }
}
export function panelDoor(a,b,t,z,h,coat,frameColor,left,style){
  frame(a-.018,b+.018,t-.017,z-.011,h+.018,.066,.192,frameColor);
  const l=a+.048,r=b-.048,u=left?l+.102:r-.102,y=t+.041;
  const cap=style==='light'?h-.439:h-.151;
  if(style==='screen'||style==='light'){
    const hi=style==='light'?cap:z+.498;
    B(l,y,z+.043,r,t+.144,hi,coat);
    frame(l,r,y,hi,h-.046,.068,.11,coat);
    panel(l+.044,r-.044,y+.068,hi+.021,h-.064,windows[3]);
    if(style==='screen'){
      B(l,y-.016,z+.881,r,t+.105,z+.929,coat);
      B(l-.018,y+.207,z+.383,r+.019,y+.234,h+.011,shadow);
      for(const u of [l,r])B(u-.022,y+.095,z+.432,u+.016,y+.227,h-.012,umber);
      B(l-.016,y+.103,z+.415,r+.019,y+.219,z+.552,stem);
      B(l-.011,y+.109,h-.065,r+.011,y+.227,h+.039,stem);
      B(l+.066,y+.174,z+.59,r-.078,y+.212,z+.693,umber);
      for(let j=0;j<22;j++){
        const x=div(j,22,l+.045,r-.027);
        panel(x,x+.0037,y+.052,z+.531,h-.081,flash);
      }
    }else panel(l+.024,r-.042,t+.194,hi+.026,h-.024,lit);
  }else{
    B(l,y,z+.039,r,t+.146,h-.032,coat);
    if(style==='oak')for(const [i,d]of [[0,.312],[1,.465],[2,.259]]){
      const g=z+[.212,.672,1.456][i];
      if(i!==2)for(let j=0;j<2;j++)frame(div(j,2,l,r)+.051,div(j+1,2,l,r)-.052,y-.023,g,g+d,.012,.032,coat);
      else panel(l+.081,r-.081,y-.025,g,g+d,windows[0]);
    }
    if(style==='black'){
      for(let j=0;j<2;j++){
        const u=div(j,2,l,r)+.059,w=div(j+1,2,l,r)-.058;
        frame(u,w,y-.019,z+.225,z+.85,.019,.031,blue);
        frame(u,w,y-.022,z+1.053,h-.196,.021,.03,blue);
      }
      B(l+.132,y-.061,z+.112,r-.139,y+.017,z+.217,alloy);
    }
  }
  B(a-.033,t-.094,z-.026,b+.022,t+.178,z+.046,ash);
  rod(v(u,t+.046,z+.936),v(u,t-.073,z+.936),.024,alloy,8);
  rod(v(u,t-.063,z+.936),v(u,t-.101,z+.936),.038,brass,10,.029);
  rod(v(u,t+.057,z+1.079),v(u,t-.009,z+1.079),.032,zinc,11);
}
export function lamp(x,y,h,material=charcoal){
  rod(v(x,y+.04,h),v(x,y-.052,h),.084,material,10);
  rod(v(x,y-.046,h),v(x,y-.229,h+.073),.015,material,8);
  rodZ(x,y-.225,h-.026,h+.083,.152,material,11,.037);
  rodZ(x,y-.225,h-.108,h-.018,.052,opal,9,.062);
}
export function drain(u,t,base,h,m){
  rodZ(u,t,base+.026,h,.034,m,9);
  for(let z=base+.219;z<h-.078;z+=1.903){
    B(u-.04,t-.038,z,u+.041,t+.173,z+.037,m);
    B(u-.071,t+.064,z+.006,u+.072,t+.156,z+.026,m);
  }
  rodZ(u,t,base-.014,base+.095,.052,rake,9);
}
export function wheelie(u,t,h,w,m){
  const z=sqBed;
  for(const x of [-.327,.327])rod(v(u+w*x-.024,t+.147,z+.079),v(u+w*x+.024,t+.147,z+.079),.079,black,10);
  B(u-.341*w,t-.149,z+.007,u+.341*w,t+.193,h-.093,m);
  B(u-.45*w,t-.199,z+.233,u+.45*w,t+.226,h-.052,m);
  B(u-.51*w,t-.214,h-.092,u+.51*w,t+.247,h-.047,m);
  B(u-.49*w,t-.201,h-.047,u+.49*w,t+.213,h,m);
  B(u-.103,t-.236,h-.099,u+.107,t-.216,h-.066,bone);
  rod(v(u-.207,t+.231,h-.033),v(u+.199,t+.231,h-.033),.026,black,8);
}
export function steps(i,face,nosing){
  const {l,r,n,rise,toe,tread,end}=stairRuns[i];
  for(let j=0;j<n;j++){
    const a=toe+tread*j,b=j===n-1?end:toe+tread*(j+1),z=sqBed+rise*(j+1);
    B(l,a,.101,r,b,z-.034,face);
    B(l-.002,a-.001,z-.038,r+.002,b+.002,z,nosing);
    if(j===n-1&&i)for(let q=a+.121;q<b-.01;q+=.139)B(l,q,z-.019,r,q+.006,z+.002,stem);
  }
}
export function arm(i,post,rail,h=.861,lastOnly=false){
  const {l,r,n,rise,toe,tread,end}=stairRuns[i];
  for(const u of [l+.031,r-.031]){
    const at=j=>v(u,toe+(j+.29)*tread,sqBed+rise*(j+1)+h);
    for(const j of [0,n-1]){
      const p=at(j);B(u-.036,p.y-.035,p.z-h-.088,u+.036,p.y+.032,p.z+.112,post);
      B(u-.045,p.y-.047,p.z+.088,u+.045,p.y+.047,p.z+.119,rail);
    }
    if(!lastOnly){
      const p=at(0),q=at(n-1);
      beam(p,q,.062,.077,rail,X);
      beam(p.sub(Z.scale(.737)),q.sub(Z.scale(.737)),.037,.039,post,X);
      for(let j=0;j<n-1;j++){
        const p=at(j+.441);B(u-.016,p.y-.017,p.z-.759,u+.016,p.y+.017,p.z,post);
      }
    }
    const q=at(n-1);
    beam(q,v(u,end,q.z),.069,.067,rail,X);
    for(let t=q.y+.11;t<end-.076;t+=.123)B(u-.016,t-.017,q.z-h-.007,u+.016,t+.014,q.z,post);
  }
}
export function units(x,y,h,id,light=false){
  const m=light?bone:blue;
  B(x-.138,y-.029,h-.112,x+.138,y+.031,h+.121,m);
  text(id,x,y-.036,h,.197,.115,light?charcoal:bone);
}

