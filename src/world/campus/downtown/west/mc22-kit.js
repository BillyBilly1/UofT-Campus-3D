import {M,B,X,Y,Z,v,group,place,span,frame,quad,panel,div,rod,rodZ,ash,lead,zinc,ivory,plate} from './craft.js';
import {mc22Axis,mc22Origin} from './mc22-plan.js';
// The east faces at 22 McCaul have paired lights and a black intake
// directly below them. Pale streaks separate floors, not the windows.
export const wheat=new M(0xc3a46c,.0215),sand=new M(0xb99661,.0215),
 wheatLight=new M(0xcba96e,.0215),ochre=new M(0xad7d54,.0215),
 deep=new M(0x9d664c,.0215),biscuit=new M(0xcbb18c,.0213),
 red=new M(0xa25d4a,.0215),course=new M(0xae7053,.0215),wire=new M(0x484241,.46),
 mineral=new M(0x7e746d,.0213),buff=new M(0xc4b394,.0213),
 stone=new M(0xaa9d87,.0214),cap=new M(0xe2dcc3,.0213),
 post=new M(0xb9b9b5,.421),dark=new M(0x2a2929,.395),
 pale=new M(0xd1cfbf,.43),mid=new M(0x797878,.482),
 room=new M(0x463d34,.37913),sheer=new M(0xd4d3c7,.0218),
 timber=new M(0x927059,.0218),leadSheet=new M(0x605851,.435),
 tar=new M(0x72716c,.0213),grey=new M(0x8f8982,.0213),white=new M(0xe0ddd6,.0213),
 glow=new M(0xffecb8,1.528),leaf=new M(0x34583e,.0217),fir=new M(0x7e8944,.0217);
export const panes=[0x819498,0x7a8083,0x6d8186,0x8d9d9e,0x718790,0x879294,0x9eaeaa].map(h=>new M(h,-7.36));
export const skins=[wheat,wheatLight,sand,wheat,wheatLight,sand,wheatLight];
export const far=6.647,storey=2.661,sill=.764,head=2.196;
export const topTall=far+9*storey,topWing=far+5*storey;
export function section(title,fn){
  group('22 McCaul / '+title);
  place(v(...mc22Origin),v(...mc22Axis),fn);
}
export function vent(x,y,z,w=.766,h=.251,detail=false){
  B(x-w*.52,y-.029,z-.006,x+w*.52,y+.121,z+h+.021,stone);
  panel(x-w*.492,x+w*.492,y-.034,z+.018,z+h-.004,dark);
  if(detail){
    const n=Math.max(3,Math.floor(w/.087));
    for(let j=1;j<n;j++){
      const a=x+w*(j/n-.5);
      B(a-.007,y-.051,z+.011,a+.005,y-.029,z+h+.001,wire);
    }
    panel(x-w*.486,x+w*.486,y-.044,z+h*.522,z+h*.522+.017,mid);
  }else for(let i=0;i<2;i++){
    const a=x+(i-.512)*w*.319;
    panel(a-.008,a+.008,y-.039,z+.013,z+h-.008,mid);
  }
}
function curtain(l,r,z,h,t,id){
  const m=id%11<4?buff:sheer;
  const k=l+(r-l)*(.218+.071*(id%5));
  const b=t-.072;
  quad(v(l,b,z),v(k,b+.108,z),v(k,b+.108,h),v(l,b,h),m);
  quad(v(k,b+.108,z),v(k+.071,b+.017,z),v(k+.071,b+.017,h),v(k,b+.108,h),m);
  if(id%4===0)panel(k+.063,r,b+.113,z,h,m);
}
export function pair(l,r,y,z,h,id,vented=true,depth=.768,corner=false){
  const x=(l+r)/2,p=y+.076,a=l+.038,b=r-.038;
  const warm=id%11===1||id%13===6;
  const roomMat=warm?new M(0xcda877,.37949):room;
  const g=panes[(id*3+Math.floor(id/8))%7],jamb=corner?ivory:post;
  // Separate flashed return for each reveal; a front-only material
  // carries the actual tint rather than an opaque plug in the opening.
  frame(l-.003,r+.003,p-.018,z-.007,h+.006,.042,.079,jamb);
  B(x-.018,p-.023,z+.038,x+.022,p+.062,h-.022,jamb);
  const s=z+(h-z)*(corner?.317:.454);
  for(const [u,e]of [[a,x-.013],[x+.013,b]]){
    panel(u,e,p+.011,z+.019,h-.014,g);
    if(!corner||id%3)B(u,p-.016,s-.014,e,p+.041,s+.015,jamb);
  }
  B(l-.021,y-.036,z-.041,r+.023,y+.219,z+.009,buff);
  const t=y+depth;
  panel(l-.026,r+.014,t,z-.029,h+.034,roomMat);
  const d=Y.scale(t-p-.048);
  const u=v(l,p+.05,z),e=v(r,p+.05,z),f=v(r,p+.05,h),b0=v(l,p+.05,h);
  quad(u.sub(X.scale(.009)),e,e.add(d),u.add(d),timber);
  quad(f,b0,b0.add(d),f.add(d),stone);
  quad(u,u.add(d),b0.add(d),b0,room);
  quad(f,f.add(d),e.add(d),e,room);
  if(id%5!==1)curtain(l+.028,r-.026,z,h,p+.204,id);
  if(warm){
    const d=(r-l)*.21;
    B(x-d,t-.198,h-.123,x+d,t-.08,h-.082,glow);
  }
  if(vented)vent(x,y,z-.422,Math.min(.756,(r-l)*.61),.243,id%7===0);
}
export function rails(x,y,u,t,z,h,m=wire,steps=false){
  span([x,y],[u,t],w=>{
    const n=Math.max(1,Math.ceil(w/1.123));
    for(let i=0;i<=n;i++){
      const a=div(i,n,0,w);
      B(a-.022,-.024,z-.049,a+.023,.024,h+.016,m);
    }
    B(-.028,-.031,h-.024,w+.024,.031,h+.031,m);
    B(.003,-.021,z+.166,w-.003,.021,z+.205,m);
    for(let i=1;i<n*8;i++)if(i%8){
      const a=div(i,n*8,0,w);
      B(a-.009,-.012,z+.158,a+.009,.012,h-.017,m);
    }
  });
}
