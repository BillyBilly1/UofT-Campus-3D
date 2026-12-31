// 2025 orthophoto controls the tower position. The open warm-metal frame,
// perforated screen and letters follow the restoration photographed by JRS.
import {
  v,M,B,quad,tri,type,span,group,tube,pole,rod,TAU,brass,aluminium,steel,
  bronze,white,led,concrete,emitter,nickel,slab,strip,
} from './construction.js';
import { cuts } from '../../buildings/bloor-annex/shop-cuts.js';
import { ring as rectangle } from './navigation.js';
import { clockBase,clockXY } from './trinity-plan.js';
import { paving } from './bell-plan.js';
const stone=new M(0x706866,.0212),grain=new M(0x897976,.0212),
  gold=new M(0xc3ab79,.451),inside=new M(0x9a7c4c,.453),black=new M(0x29272b,.433),
  enamel=new M(0xf3eee3,1.341),punch=new M(0x937f63,.444),pale=new M(0xd8c299,.483),
  rose=new M(0xf9639f,1.721),peach=new M(0xff95b3,1.602),lit=new M(0xf5cfa3,1.631);
const center=10.968,r=.616,tower=.962;
const [cx,cy]=clockXY;
const corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>[cx+x*tower,cy+y*tower]);
function dial(x) {
  const y=.161,z=center;
  B(x-.776,y,z-.776,x+.775,y+.153,z+.772,pale);
  rod(v(x,y+.051,z),v(x,y-.026,z),r+.027,black,52);
  rod(v(x,y-.021,z),v(x,y-.04,z),r,enamel,52);
  const p=(t,a,h,d)=>v(x+a*Math.sin(t)+h*Math.cos(t),y-d,z+a*Math.cos(t)-h*Math.sin(t));
  for(let i=0;i<48;i++){
    const a=i*TAU/48,b=(i+1)*TAU/48;
    quad(p(a,.398,0,.049),p(b,.398,0,.049),p(b,.417,0,.049),p(a,.417,0,.049),black);
  }
  const numerals=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'];
  for(let j=0;j<numerals.length;j++){
    const t=j*TAU/12;
    const chars=numerals[j].split('');
    for(let k=0;k<chars.length;k++){
      const u=(k+.5-chars.length*.5)*.043;
      const line=(a,b)=>quad(p(t,.43,a-.009,.051),p(t,.43,a+.009,.051),p(t,.591,b+.01,.051),p(t,.591,b-.01,.051),black);
      if(chars[k]==='I')line(u,u);
      if(chars[k]==='X'){line(u-.019,u+.019);line(u+.019,u-.019)}
      if(chars[k]==='V'){line(u,u-.017);line(u,u+.017)}
    }
  }
  for(const [a,len,d,w]of [[4.528,.376,.077,.027],[2.425,.528,.109,.019]]){
    quad(p(a,-.121,-w,d),p(a,-.121,w,d),p(a,len,w*.78,d),p(a,len,-w*.78,d),black);
  }
  rod(v(x,y-.051,z),v(x,y-.147,z),.034,black,10);
}
// Text hangs on a separate upright, with the glyph baseline descending
// the tower. Reuse the project's local licensed outline data.
function name(x) {
  const font=cuts[2],s='TRINITY SQUARE';
  const chars=[...s].map(c=>font[c]),sum=chars.reduce((v,[a])=>v+a,0);
  const [,xy]=font.H;
  const H=Math.max(...xy[0].filter((p,i)=>i%2));
  const p=(u,h,d)=>v(x+h*.316/H,.016+d,12.334-u*4.223/sum);
  let origin=0;
  for(const [a,...pieces]of chars){
    for(const [values,indices,ends]of pieces){
      const A=[],B=[];
      for(let k=0;k<values.length;k+=2){
        A.push(p(values[k]+origin,values[k+1],-.048));
        B.push(p(values[k]+origin,values[k+1],.028));
      }
      for(let j=0;j<indices.length;j+=3){
        tri(A[indices[j]],A[indices[j+1]],A[indices[j+2]],gold);
        tri(B[indices[j+1]],B[indices[j]],B[indices[j+2]],gold);
      }
      let l=0;
      for(const t of ends){
        for(let k=l;k<t;k++){
          const h=k+1===t?l:k+1;
          quad(A[k],B[k],B[h],A[h],inside);
        }
        l=t;
      }
    }
    origin+=a;
  }
}
function punched(w,j) {
  const z=4.337+j*1.937,h=z+1.817;
  B(.059,.023,z,w-.059,.081,h,punch);
  B(-.05,-.044,z-.093,w+.041,.104,z+.032,gold);
  B(-.048,-.041,h-.042,w+.047,.134,h+.036,pale);
  const pitch=.137,paint=[rose,peach,lit][j];
  const uv=(u,t)=>v(u,.013,t);
  for(let k=0;k<14;k++){
    const y=z+.114+k*.12;
    for(let i=0;i<13-(k%2);i++) {
      const x=w*.5+(i-6+(k%2)*.5)*pitch;
      const p=n=>uv(x+.0623*Math.sin(TAU*n/6),y+.0654*Math.cos(TAU*n/6));
      const m=(i*83+k*47+j*37)%16===0?inside:paint;
      quad(p(0),p(5),p(4),p(3),m);quad(p(3),p(2),p(1),p(0),m);
    }
  }
}
export function trinityClock(){
  group('Trinity Square • restored clock tower and perforated lantern');
  const p=rectangle(clockBase);
  slab(p,paving-.055,paving+.332,grain,stone,null);
  strip(p,.061,-.004,paving+.293,paving+.342,grain,grain,null,true);
  B(cx-.892,cy-.893,paving+.321,cx+.89,cy+.896,1.274,stone);
  B(cx-.251,cy-.246,1.211,cx+.24,cy+.248,12.789,inside);
  for(let i=0;i<4;i++){
    const a=corners[i],b=corners[(i+1)%4];
    span(a,b,w=>{
      B(-.077,-.084,paving+.342,.081,.089,13.298,gold);
      B(-.045,-.099,paving+.357,.049,-.083,13.309,pale);
      B(-.131,-.146,paving+.332,.118,.158,4.223,gold);
      B(0,-.117,3.568,w,.071,3.699,pale);
      B(0,-.136,4.159,w,.062,4.294,gold);
      B(-.043,.024,12.767,w+.038,.153,12.896,gold);
      B(.019,.005,12.046,w-.019,.137,12.175,pale);
      B(.087,.176,12.068,w-.066,.214,12.118,lit);
      B(.437,.764,1.271,.532,.867,4.282,inside);
      B(w-.536,.748,1.271,w-.446,.853,4.282,gold);
      for(const [u,t] of [[.442,.748],[w-.519,.737],[w*.5-.039,.689]]){
        B(u,t,1.274,u+.042,t+.035,4.232,peach);
        B(u-.002,t-.007,2.963,u+.043,t,4.227,rose);
      }
      B(.219,.124,4.119,w-.221,.533,4.167,rose);
      type('TRINITY SQUARE',w*.5,.051,1.053,1.13,.101,black,2,.027,bronze);
      for(let j=0;j<3;j++)punched(w,j);
      dial(w*.5);
      if(i===1)name(w+.072);
      tube(v(.163,.181,12.868),v(w-.16,w-.179,12.885),.031,inside,6);
    });
  }
  for(let i=0;i<7;i++){
    const x=cx+(i-3)*.114,z=13.181-.043*Math.abs(i-3);
    pole(x,cy-.134,12.641,z,.046,inside,7);
    pole(x,cy+.135,12.641,z+.079,.041,pale,7);
  }
  emitter(v(cx+.817,cy,5.227),5.19,3.166,0xff618d,4);
}
