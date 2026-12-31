// Joinery and coursing used by the two historic Trinity Square houses.
// Window rectangles are cut from real walls. The external sill, reveal,
// two sash depths and return to the back of the room are all independent.
import {
  M,B,v,quad,rod,tube,span,steel,brass,concrete,led,warm,aluminium,bronze,
} from './construction.js';
import { panel,bed,end,sloped } from './holy-work.js';
export { panel,bed,end,sloped };
export const cladding=new M(0xa99d80,.0231),washed=new M(0xada78e,.0231),
  char=new M(0x6d5e4e,.0231),soot=new M(0x645951,.0231),
  faded=new M(0x77664e,.0231),brick=new M(0x8e7457,.0231),
  reveal=new M(0x716357,.0216),dressed=new M(0xb2a18a,.0212),
  label=new M(0xbbaa91,.0212),darken=new M(0x726655,.0212),
  overcast=new M(0x7c7976,.0216),slate=new M(0x535963,.0228),
  lead=new M(0x5a5c60,.45),ink=new M(0x262627,.422),
  putty=new M(0xc1b699,.0218),wood=new M(0xa79a80,.0218),
  shadow=new M(0x3c3732,.34),shut=new M(0x6b7982,.0218),
  trim=new M(0x82919b,.0218),cream=new M(0xd7ccbb,.0218),
  ebon=new M(0x3e3d3d,.423),tile=new M(0x32373a,.0214),
  blue=new M(0x4f5e6d,.0218),sky=new M(0x869da8,-7.47),
  glass=new M(0x9aadb0,-7.47),fog=new M(0xbcbfc1,-7.47),
  mica=new M(0xd2d1be,.0214),drip=new M(0x67747d,.445);
const bricks=[0xa98f71,0x74604d,0x504338,0x584940,0x736455,0x4b4033,
  0x756452,0xb6a481,0xb19a77,0xac9271,0xc5b491,0xa69274,0xc0ab87,
  0xaf9f83,0xb69d79].map(c=>new M(c,.0214));
const shades=[0x332f2a,0x292724,0x292426,0x2d3034,0x3c3930,
  0x4f534a,0x595044,0x373733,0x414343].map(c=>new M(c,.36));
const blinds=[0x888170,0x999589,0x7a746a,0xa0998c,0x67605f].map(c=>new M(c,.0218));
// z and h clip this section exactly to the gaps in the wall.
function bond(a,b,z,h,seed) {
  const dx=.218,dz=.0765;
  for(let j=Math.floor(z/dz);j<=Math.floor(h/dz);j++){
    const lo=Math.max(j*dz+.003,z),hi=Math.min((j+1)*dz-.003,h);
    if(hi-lo<.011)continue;
    const shift=-(j%2)*.5;
    for(let i=Math.floor(a/dx-shift);(i+shift)*dx<b;i++){
      const l=Math.max(a,(i+shift)*dx+.004),r=Math.min(b,(i+1+shift)*dx-.004);
      if(r-l<.017)continue;
      const c=((j+seed)*6173^(i+19)*7211^(i+j)*2017)>>>0;
      const k=c%101<17?1+(c%6):7+(c%8);
      const y=-.0034-.0004*(c%14);
      panel(l,r,y,lo,hi,bricks[k]);
      if((c%101)<23){
        bed(l,r,y,.001,hi,bricks[(c>>>4)%7]);
        end(l,.001,y,lo,hi,bricks[3]);
      }
    }
  }
}
export function wall(w,panels,cuts,seed=0) {
  // A single sweep cuts openings across masonry and contrasting courses.
  for(const [z,h,m,decor] of panels){
    const active=cuts.filter(([,b,,t])=>b<h&&t>z);
    const levels=[...new Set([z,h,...active.flatMap(([,b,,t])=>[Math.max(b,z),Math.min(t,h)])])].sort((a,b)=>a-b);
    for(let j=1;j<levels.length;j++){
      const u=levels[j-1],t=levels[j];
      const holes=active.filter(([,b,,e])=>b<t&&e>u).sort((a,b)=>a[0]-b[0]);
      const fill=(l,r)=>{
        if(r-l<.002)return;
        panel(l,r,0,u,t,m);
        panel(r,l,.322,u,t,reveal);
        if(decor==='patch')bond(l,r,u,t,seed);
      };
      let x=0;
      for(const [l,,r]of holes) {
        fill(x,l);
        x=Math.max(x,r);
      }
      fill(x,w);
    }
  }
}
export function jambs([l,z,r,h],depth=1.051,frame=reveal,back=shadow,floor=darken) {
  end(l,0,depth,z,h,frame);
  end(r,depth,0,z,h,frame);
  bed(l,r,0,depth,z,floor);
  bed(l,r,depth,0,h,darken);
  panel(l,r,depth,z,h,back);
}
export const hole=(x,z,w,h)=>[x-w*.5,z,x+w*.5,h];
// Splayed voussoir joints over a flat opening. The height of alternating
// headers changes on the exposed west wall relative to the south lintels.
export function archBrick([l,z,r,h],a=.187,b=.006,mat=char,flair=.123,rise=.027) {
  const w=r-l,n=Math.round(w*5.64)*2+1;
  for(let i=0;i<n;i++) {
    const pos=(k,height)=>{
      const x=l+(i+k)*w/n,s=(x-l)/w;
      return v(x+(s*2-1)*flair*height,-b-(i*71%13)*.00038,h+a*height+rise*4*s*(1-s));
    };
    quad(pos(.039,0),pos(.967,0),pos(.967,1),pos(.039,1),Array.isArray(mat)?mat[i%mat.length]:mat);
  }
}
export function hood([l,z,r,h],scale=1,s=dressed) {
  const h1=h+.129*scale,a=h-.309*scale;
  for(const [x,d] of [[l,-1],[r,1]]) {
    B(x-.053,-.081*scale,a,x+.052,.058,h1,s);
    B(x-.049,-.111*scale,a-.026,x+.044,.005,a+.048,label);
    B(x-.057,-.135*scale,a-.053,x+.051,.007,a-.016,darken);
    B(x,-.112,a-.032,x+d*.25*scale,.061,a+.046,s);
    B(x,-.134,a-.068,x+d*.234*scale,.003,a-.017,darken);
    for(let j=0;j<4;j++) {
      const t=j*.023;
      B(x+d*(.098+t),-.181+t,h-.036-t,x+d*(.023+t),.013,h+.008-t,darken);
    }
  }
  B(l-.068,-.12,h-.021,r+.068,.043,h+.074*scale,s);
  B(l-.082,-.172,h+.062*scale,r+.082,.051,h1,label);
  sloped(l-.083,r+.083,-.177,.02,h1,h1+.026,lead);
}
export function sill([l,z,r],depth=.146,flared=true,m=dressed) {
  B(l-.069,-depth+.027,z-.133,r+.068,.178,z-.011,m);
  if(flared)B(l-.088,-depth,z-.065,r+.087,.145,z-.028,label);
  sloped(l-.083,r+.082,-depth,.171,z-.032,z+.029,m);
  bed(l-.069,r+.068,-depth+.022,.058,z-.136,darken);
}
export function sash(rect,options={}) {
  const [l,z,r,h]=rect,{split=false,cols=2,rows=2,transom=.5,shadowLevel=5,
    blind=0,depth=1.219,frame=putty,glassTint=glass,sashDepth=.154,glow=false}=options;
  const d=sashDepth,x=.5*(l+r),g=z+(h-z)*transom,s=shadowLevel;
  jambs(rect,depth,wood,shades[s%shades.length]);
  if(blind>0) {
    const bot=h-(h-z)*blind;
    panel(l,r,d+.193,bot,h,blinds[s%blinds.length]);
    B(l,d+.159,bot-.016,r,d+.196,bot+.024,wood);
    for(let j=1;j<=4;j++)panel(l,r,d+.188,bot+(h-bot)*j/5,bot+.012+(h-bot)*j/5,wood);
  }
  if(glow){
    B(l+.113,depth-.582,h-.199,r-.083,depth-.132,h-.144,putty);
    bed(l+.168,r-.143,depth-.149,depth-.562,h-.201,warm);
  }
  for(const u of [l+.033,r-.033])B(u-.034,d-.084,z,u+.034,d+.033,h,frame);
  for(const b of [z+.027,h-.03])B(l,d-.086,b-.03,r,d+.034,b+.03,frame);
  if(split)B(x-.055,d-.093,z,x+.055,d+.025,h,frame);
  const parts=split?[[l+.062,x-.052],[x+.052,r-.062]]:[[l+.062,r-.062]];
  for(const [a,b]of parts){
    for(const [Z,H,D]of (transom>0?[[z+.048,g,d+.021],[g,h-.054,d]]:[[z+.048,h-.054,d]])) {
      panel(a,b,D+.019,Z,H,glassTint);
      for(const q of [a+.014,b-.014])B(q-.014,D-.036,Z,q+.014,D+.027,H,frame);
      for(const q of [Z+.015,H-.015])B(a,D-.039,q-.015,b,D+.028,q+.015,frame);
      for(let i=1;i<cols;i++){
        const t=a+(b-a)*i/cols;
        B(t-.011,D-.018,Z+.02,t+.011,D+.023,H-.02,frame);
      }
      for(let i=1;i<rows;i++){
        const t=Z+(H-Z)*i/rows;
        B(a+.025,D-.019,t-.011,b-.027,D+.025,t+.011,frame);
      }
    }
    if(transom>0)B(a,d-.052,g-.028,b,d+.027,g+.028,wood);
  }
}
export function louvres(x,y,z,w,h,boards=true,palette=shut,rails=trim) {
  const l=x-w/2,r=x+w/2,n=Math.max(4,Math.round(h/.061));
  panel(l,r,y+.019,z,z+h,ink);
  const step=(h-.058)/n;
  for(let j=0;j<n;j++){
    const a=z+.028+j*step;
    sloped(l,r,y-.024,y+.014,a,a+step*.354,palette);
    panel(l,r,y-.024,a-.009,a,rails);
  }
  for(const u of [l+.018,r-.018])B(u-.018,y-.044,z,u+.018,y+.048,z+h,rails);
  B(l,y-.042,z,r,y+.049,z+.047,rails);
  B(l,y-.042,z+h-.042,r,y+.049,z+h,rails);
  if(boards)B(x-.009,y-.043,z,x+.009,y-.018,z+h,palette);
}
export function shutters([l,z,r,h],height,width,tone=shut) {
  for(const [x,s]of [[l,-1],[r,1]]) {
    const a=x+s*.038;
    louvres(x+s*(width/2+.043),-.063,z+.018,width,height,true,tone);
    for(const t of [z+.116,z+height-.087]){
      B(a-.032,-.094,t-.021,a+.032,.018,t+.024,lead);
      rod(v(a,-.098,t-.045),v(a,-.098,t+.044),.015,drip,6);
    }
    const y=x+s*width*.641;
    rod(v(y,-.101,z-.054),v(y,.014,z-.054),.012,lead,6);
    tube(v(y,-.101,z-.054),v(y-.015,-.123,z+.067),.012,drip,5);
  }
}
export function downpipe(x,y,z,h,d=.042,joints=5,m=drip) {
  rod(v(x,y,z),v(x,y,h),d,m,9);
  for(let i=0;i<joints;i++){
    const Z=z+.286+(h-z-.563)*i/(joints-1);
    rod(v(x,y,Z-.024),v(x,y,Z+.028),d+.012,lead,8);
    B(x-.021,y,Z-.043,x+.021,.048,Z+.043,lead);
  }
}
// Compact window air unit behind a separate rolled-steel grille.
export function windowAC(l,y,z,w,h,depth=.342) {
  B(l,y-depth,z,l+w,y+.119,z+h,concrete);
  B(l+.027,y-depth-.013,z+.029,l+w-.022,y-depth+.002,z+h-.031,lead);
  for(let j=1;j<10;j++){
    const x=l+.017+(w-.038)*j/10;
    B(x-.008,y-depth-.021,z+.036,x+.008,y-depth-.009,z+h-.028,aluminium);
  }
  for(let j=1;j<7;j++){
    const u=z+.026+j*(h-.049)/7;
    panel(l+.022,l+w-.021,y-depth-.023,u,u+.01,steel);
  }
  for(const x of [l+.04,l+w-.04]){
    B(x-.015,y-depth-.035,z-.048,x+.014,y+.058,z,drip);
    tube(v(x,y-depth,z-.047),v(x,.04,z-depth*.677),.017,lead,5);
  }
}
