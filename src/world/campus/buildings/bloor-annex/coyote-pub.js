// 511 Bloor W. Joinery and lettering from the door-number photograph.
// Both boards wrap one post. Recess and glazing measured in photo ratios.
import {B,v,quad,rod,tri,panel,glazing,zinc,ash,lead,brass} from '../bloor/detail.js';
import {typeLine} from './shop-type.js';
import {colour,ebony,metal,bone,bar,luminous} from './shop-millwork.js';
const timber=[0x695140,0x7a604a,0x82674d,0x665846,0x534537,0x7a6959,0x564539].map(t=>colour(t,.0218));
const paper=colour(0xeee7da,.0219),frost=colour(0xdae2de,.398),glass=glazing(-7);
// Hand-cut outline of the pale profile to the left of the raised letters.
// Measurements are in fractions of one line, relative to the separator.
function crest(x,y,z,k,m,depth){
  const point=([u,t],d=0)=>v(x+k*u,y+d,z+k*t);
  const line=[[.078,-.098],[.012,.006],[-.115,.082],[-.185,.166],[-.23,.314],[-.186,.367],[-.055,.447],[.071,.516],[.018,.431],[.161,.401],[.146,.374],[.045,.334],[-.019,.333],[-.064,.25],[-.012,.138]];
  const mid=point([-.088,.236]);
  for(let j=0;j<line.length;j++){
    const a=line[j],b=line[(j+1)%line.length],p=point(a),q=point(b);
    if(q.sub(p).cross(mid.sub(p)).y<0)tri(p,q,mid,m);
    else tri(q,p,mid,m);
    if(depth)quad(p,q,point(b,depth),point(a,depth),ebony);
  }
  const s=point([.08,-.098]);
  rod(s,point([.23,.362]),.015*k,m,5);
  rod(point([-.024,.153]),s,.016*k,m,5);
}
function mark(x,y,z,k,film=false){
  const m=film?frost:paper,d=film?0:.087;
  const line=(s,u,t,w,h)=>typeLine(s,x+k*u,y,z+k*t,w*k,h*k,m,0,d,ebony,.028,.005,.134);
  line('CRAFTY',.168,.193,1.432,.247);
  line('COYOTE',.057,-.167,1.689,.302);
  const p=v(x-.771*k,y,z-.129*k),q=v(x+.901*k,y,z+.095*k);
  rod(p,q,.021*k,m,6);
  crest(x-.918*k,y,z-.123*k,k,m,d);
}
export function pubBoard(a,b,z,h,side=false){
  const center=(a+b)*.5,unit=(h-z)/5;
  B(a,-.171,z,b,.089,h,ebony);
  // Staggered, weathered boards and black fasteners. Courses return at
  // the same height on the flank while the butt joints are independent.
  for(let j=0;j<5;j++){
    const u=z+unit*j,t=u+unit-.007;
    const split=a+(b-a)*[.56,.32,.79,.41,.68][side?4-j:j];
    for(const [l,r,i]of [[a,split,0],[split+.009,b,1]]){
      const y=-.223-.004*((j+i)%3);
      B(l,y,u,r,-.159,t,timber[(j*3+2*i+(side?4:1))%7]);
      for(const s of [l+.053,r-.056])for(const v of [u+.034,t-.035])B(s-.009,y-.006,v-.009,s+.009,y+.003,v+.009,ebony);
      for(let n=0;n<5;n++){
        const d=(r-l)*(.107+((n*7+j*11)%13)*.046);
        const v=u+.023+n*.035;
        B(l+d,y-.002,v,l+d+(r-l)*(.076+n*.019),y+.001,v+.004,timber[(n+j+i)%7]);
      }
    }
  }
  B(a,-.246,h-.021,b,-.165,h+.022,metal);
  B(a,-.239,z-.031,b,.156,z,ebony);
  mark(center+.058,-.303,(z+h)/2,1.04);
}
export function pubEntrance(p){
  const {a,b,h,head}=p;
  const jamb=.441,u=.935,t=2.061,r=2.566,back=1.127;
  Object.assign(p,{joinery:true,sash:metal,sign:ebony,letter:paper,sill:.439,axis:(u+t)*.5,l:u,r:t,d:back,windows:[[r,b-.123,3]]});
  pubBoard(a-.221,b,head,h);
  const tan=colour(0xac927a,.0218);
  B(-.073,-.063,.122,jamb,.44,head,ebony);
  for(const [lo,hi]of [[.239,.747],[.984,1.549],[1.794,2.34],[2.59,head]])
    B(-.079,-.071,lo,jamb+.008,.453,hi,tan);
  typeLine('511',.185,-.087,1.675,.201,.088,bone,3,.013);
  B(jamb,0,.121,r,back+.053,.239,ash);
  B(jamb,.012,head-.054,r,back+.187,head,metal);
  for(const q of [.796,2.102])bar(q,.443,head-.074,.024,.054,luminous,10);
  for(const x of [jamb,r]){
    const i=x===jamb?-1:1;
    quad(v(x,0,.243),v(x,back,.243),v(x,back,head),v(x,0,head),glass);
    B(x-.034,.014,.211,x+.035,back+.106,.343,ebony);
    B(x-.029,.014,2.357,x+.026,back+.059,2.418,ebony);
    B(x-.041,-.044,.212,x+.041,.069,head,ebony);
    B(x-.017+i*.029,.112,.213,x+.021+i*.029,.169,head,ebony);
  }
  panel(jamb,r,back,.299,head-.044,glass);
  for(const x of [jamb,u,t,r])B(x-.043,back-.072,.237,x+.044,back+.064,head,ebony);
  for(const z of [.248,2.346,head-.074])B(jamb,back-.054,z,r,back+.045,z+.087,ebony);
  B(u+.044,back-.042,.306,t-.042,back+.031,.442,metal);
  for(const z of [.836,1.219])rod(v(t-.128,back,z),v(t-.128,back-.146,z),.023,zinc,6);
  rod(v(t-.128,back-.143,.802),v(t-.128,back-.143,1.245),.024,ebony,7);
  B(t-.173,back-.067,1.299,t-.083,back-.041,1.372,brass);
  mark(1.512,back-.013,1.601,.317,true);
  const end=b-.124;
  B(r,-.073,.113,b,.159,.443,metal);
  B(r,-.116,.429,b,.152,.476,ebony);
  B(end,-.055,.445,b,.163,head,ebony);
  for(let j=0;j<3;j++){
    const x=r+j*(end-r)/3,s=x+(end-r)/3;
    panel(x,s,.033,.473,head-.04,glass);
    B(x-.043,-.045,.459,x+.043,.122,head,ebony);
    B(x,-.044,2.027,s,.117,2.102,ebony);
    B(x,-.052,head-.076,s,.113,head,ebony);
    mark((x+s)*.5,.02,1.782,.235,true);
  }
  for(const i of [0,1,2])B(.78+i*.479,.597,head-.084,.796+i*.479,back,head-.067,lead);
}
