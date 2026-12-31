// Robert Brown row and semi-detached houses. Recesses are true holes
// closed by separate sash boxes. Projecting moulds, voussoirs, leaded
// fanlights and the stone seats are authored at the scale of the openings.
import {M,v,X,Y,Z,B,pi,tau,rod,rodZ,beam,div,text,quad,tri,frame,panel,mix} from './craft.js';
export const stone=new M(0x968471,.0212),ochre=new M(0xa58a6f,.0212),
  buff=new M(0xb49f88,.0216),gun=new M(0x373436,.457),
  chalk=new M(0xd7d3c3,.0219),linen=new M(0xc2b8a6,.0219),
  auburn=new M(0x673e33,.0218),teak=new M(0x83543e,.0218),
  lead=new M(0x494544,.438),iron=new M(0x302c2e,.336),
  rain=new M(0x544145,.456),pitch=new M(0x343134,.0213),
  sky=new M(0x647981,-7.467),glass=new M(0x6c827c,-8.321),
  clear=new M(0x869694,-8.35),amber=new M(0x956c4d,-7.407),
  bone=new M(0xd3cabc,.0213),brick=new M(0x904933,.0215),
  rose=new M(0x874c3e,.0215),dark=new M(0x683420,.0215),
  fire=new M(0x9a4931,.0215),coal=new M(0x28242a,.0219),
  earth=new M(0x695344,.0213),green=new M(0x36584d,.0218),
  ivy=new M(0x476648,.242),grey=new M(0x858078,.0214),
  red=new M(0x783c36,.0218),wood=new M(0x804a2c,.0218),
  plum=new M(0x63312a,.0218),ink=new M(0x292a30,.0218),
  dusk=new M(0x433530,.37919),honey=new M(0x8c6640,.37924),
  warm=new M(0x816550,.3792),neutral=new M(0x685954,.37918),
  light=new M(0xffe2a8,1.682),steel=new M(0x867c6d,.521),
  slate=new M(0x5c5856,.0213),aluminum=new M(0x888582,.425);
const shades=[neutral,dusk,warm,honey,new M(0x605b56,.37921),new M(0x4a4844,.37914)];
const curtains=[0xb5ada3,0x89786b,0x876a58,0xb8a693,0x948c82,0x7f6f69].map(k=>new M(k,.0219));
const cathedral=[0x733b33,0x34604b,0x647277,0xad772b,0x355f61,0x99aa81,0x987a45].map(k=>new M(k,-7.396));
const stonePieces=[0x988671,0x8f7b67,0xa99983,0xa49478,0x827369,0xa9998d,0x9a8973].map(k=>new M(k,.0212));
const mortar=new M(0x897661,.0214),solder=new M(0x413b38,.419);
const courses=[0x91442e,0x7c402e,0x854131,0x974a33,0x8a3b27,0x884532,0x7f3b29].map(k=>new M(k,.0213));
// Below the brick soldier band, uneven ashlar with staggered joints.
export function masonry(a,b,y,z,h,m=stone,seed=0){
  if(b<=a+.012||h<=z+.008)return;
  B(a,y+.018,z,b,y+.24,h,mortar);
  const n=Math.max(1,Math.round((h-z)/.336));
  for(let i=0;i<n;i++){
    const lo=div(i,n,z,h),hi=div(i+1,n,z,h);
    let x=a;
    for(let j=0;x<b-.019;j++){
      const k=i*13+j*7+seed;
      let r=Math.min(b,x+.644+.135*Math.sin(k*1.538)-(j===0&&i%2?.235:0));
      if(b-r<.186)r=b;
      B(x+.005,y-.017-.011*Math.cos(1.714*k),lo+.006,r-.006,y+.037,hi-.006,(j+i)%4?stonePieces[(k+2*j)%7]:m);
      x=r;
    }
  }
}
function coursesOfBrick(a,b,z,h,m,y){
  if(b<=a+.001||h<=z+.001)return;
  B(a,y,z,b,y+.254,h,m);
}
function head(w){
  const {x,width,z1,rise,y,paint,bricks,seed}=w;
  const d=width/2,h=z1;
  if(rise<.012){
    const n=Math.max(4,Math.round(width/.092));
    for(let j=0;j<n;j++){
      const u=div(j,n,x-d-.039,x+d+.039),v=div(j+1,n,x-d-.039,x+d+.039);
      B(u,y-.037,z1,v-.005,y+.012,z1+.126,courses[(seed+j)%7]);
    }
    return;
  }
  const n=Math.ceil((d+rise)*14)|1;
  const point=(i,r,t,R=rise)=>v(x-(d+r)*Math.cos(i*pi/n),t,h+(R+r)*Math.sin(i*pi/n));
  // Under the header the brick sides reveal to a fitted semicircular
  // sash. The second course on the hood projects past the joints.
  for(let j=0;j<n;j++){
    const a=point(j,0,y),b=point(j+1,0,y);
    const p=v(a.x,y,h+rise+.026),q=v(b.x,y,h+rise+.026);
    quad(a,b,q,p,bricks);
    quad(a,a.add(Y.scale(.261)),b.add(Y.scale(.261)),b,bricks);
    const r=j===Math.floor(n/2)?.203:.159;
    const lift=j===Math.floor(n/2)?.034:0;
    function brick(a0,a1,d0,d1,y0,y1,m){
      const u=point(a0,d0,y0),v0=point(a1,d0,y0),v1=point(a1,d1,y0),t=point(a0,d1,y0);
      const gap=Y.scale(y1-y0);
      quad(u,v0,v1,t,m);
      for(let [q,e]of [[v0,u],[u,t],[t,v1],[v1,v0]])quad(q,e,e.add(gap),q.add(gap),m);
    }
    brick(j+.018,j+.982,-.009,r,y-.045-lift,y+.008,courses[(j+seed)%7]);
    if(rise>.3)brick(j,j+1,.154,.207,y-.07-lift,y+.004,w.hood||bricks);
    const u=point(j,-.057,y+.133),t=point(j+1,-.057,y+.133);
    brick(j,j+1,-.057,.012,y+.11,y+.203,paint);
    if(rise>.072)tri(v(x,y+.147,h),point(j+1,-.044,y+.147),point(j,-.044,y+.147),
      w.stained?cathedral[(j*3+seed)%7]:w.glass);
    if(w.stained&&j%3===0)rod(v(x,y+.131,h),u,.006,solder,5);
    if(w.stained&&rise>.24){
      const l=mix(v(x,y+.131,h),u,.617),p=mix(v(x,y+.131,h),t,.617);
      beam(l,p,.014,.009,solder,Y);
    }
  }
  if(w.stained){
    rod(v(x,y+.156,h+.089),v(x,y+.119,h+.089),.07,amber,9);
    rod(v(x,y+.12,h+.089),v(x,y+.116,h+.089),.047,cathedral[4],9);
  }
}
function jambs(w){
  const {x,width,z,z1,rise,y,paint,glass,seed}=w;
  const a=x-width/2,b=x+width/2;
  // Detail is behind the exterior plane. The casement parts and the
  // blind have different depths even at the joint between two units.
  const back=w.back||shades[seed%6],lining=seed%2?linen:stone;
  B(a+.007,y+.716,z+.006,b-.009,y+.795,z1+rise+.021,back);
  B(a-.003,y+.19,z,a+.042,y+.769,z1+.017,lining);
  B(b-.041,y+.178,z,b+.006,y+.749,z1+.013,lining);
  B(a+.001,y+.107,z,b-.002,y+.738,z+.046,lining);
  B(a+.006,y+.244,z1+rise-.039,b-.009,y+.749,z1+rise+.008,lining);
  if(w.blind){
    const r=w.blind===1?.021:w.blind===2?.46:.618;
    for(let j=0;j<15;j++){
      const u=div(j,15,a+.034,b-.024),t=div(j+1,15,a+.034,b-.024);
      if(w.blind===3&&j>3&&j<11)continue;
      B(u,y+.471+.036*(j%2),z+r,t+.003,y+.587,z1-.017,curtains[(seed+j%2)%6]);
    }
    B(a+.057,y+.282,z1-.144,b-.043,y+.487,z1+.016,linen);
  }
  const line=w.bars||[0,1];
  for(let [i,f]of line.entries()){
    if(i+1===line.length)break;
    const l=div(f,1,a,b),r=div(line[i+1],1,a,b);
    const h=w.sash?z+(z1-z)*w.sash:0;
    const open=(aa,bb,y0)=>{
      frame(l+.055,r-.051,y0,aa,bb,.026,.061,paint);
      panel(l+.071,r-.067,y0+.024,aa+.021,bb-.014,glass);
    };
    if(h>z+.086 && h<z1-.084){
      open(z+.044,h+.011,y+.121);open(h-.022,z1-.033,y+.157);
      B(l+.037,y+.109,h-.019,r-.044,y+.216,h+.036,paint);
    } else open(z+.043,z1-.037,y+.136);
    if(i)B(l-.054,y+.098,z+.036,l+.054,y+.203,z1-.021,paint);
  }
  frame(a-.001,b+.001,y+.089,z,z1,.054,.143,paint);
  B(a-.072,y-.089,z-.101,b+.067,y+.268,z-.004,w.sill||buff);
  B(a-.087,y-.103,z-.029,b+.079,y+.241,z+.009,w.sill||ochre);
}
function entrance(w){
  const {x,z,z1,y,width,paint}=w;
  const a=x-width*.5,b=x+width*.5,j=w.double?2:1;
  B(a-.044,y-.127,z-.094,b+.046,y+.479,z+.029,lead);
  frame(a,b,y+.075,z,z1,.069,.128,paint);
  for(let i=0;i<j;i++){
    const l=div(i,j,a+.058,b-.047),r=div(i+1,j,a+.04,b-.049);
    const y0=y+.113;
    B(l,y0,z+.021,r,y+.219,z1-.043,paint);
    const glassTop=z1-.181,glassSill=z+.931;
    frame(l+.121,r-.119,y0-.026,glassSill,glassTop,.035,.042,w.trim||paint);
    B(l+.154,y0-.009,glassSill+.035,r-.152,y0+.011,glassTop-.035,w.shade||dusk);
    panel(l+.139,r-.147,y0-.013,glassSill+.026,glassTop-.029,w.glass);
    for(let j=0;j<2;j++){
      const lo=div(j,2,l+.096,r-.072),hi=div(j+1,2,l+.096,r-.072);
      frame(lo,hi-.022,y0-.029,z+.167,glassSill-.073,.028,.045,paint);
    }
    const knob=w.left||i===1?l+.079:r-.078;
    B(knob-.038,y0-.043,z+.89,knob+.038,y0-.011,z+1.111,lead);
    rod(v(knob,y0-.033,z+1.036),v(knob,y0-.117,z+1.036),.021,steel,7);
    rod(v(knob,y0-.092,z+1.036),v(knob,y0-.142,z+1.036),.037,steel,8);
  }
}
export function pane(x,width,z,z1,rise,paint,opt={}){
  return {x,width,z,z1,rise,paint,seed:3,glass:sky,...opt};
}
export function wall(l,r,y,z,h,m,list,foot=0){
  // Sweep across a wall in courses. Co-incident joints between openings
  // are merged, disconnected transom and sill bands remain separate.
  const holes=list.map(a=>({...a,y,bricks:m}));
  const levels=[z,h,...holes.flatMap(w=>[w.z,w.z1+w.rise+(w.rise>.01?.026:0)])];
  if(foot>z)levels.push(foot);
  const sorted=[...new Set(levels)].sort((a,b)=>a-b);
  for(let i=1;i<sorted.length;i++){
    const a=sorted[i-1],b=sorted[i],mid=(a+b)/2;
    const cuts=holes.filter(w=>w.z<mid&&mid<w.z1+w.rise+.026)
      .sort((a,b)=>a.x-b.x);
    let u=l;
    for(let w of [...cuts,{x:r,width:0}]){
      const to=w.x-w.width*.5;
      if(to-u>.003){
        if(b<foot+.001)masonry(u,to,y,a,b,stone,i);
        else coursesOfBrick(u,to,a,b,m,y);
      }
      u=w.x+w.width*.5;
    }
  }
  for(let w of holes){
    if(w.door)entrance(w);
    else jambs(w);
    head(w);
  }
}

