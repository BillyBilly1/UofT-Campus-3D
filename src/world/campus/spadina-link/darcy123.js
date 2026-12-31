import {main123,landing123,deck123,incline,stepEnd123,ramp123,cycles123,fence123} from './darcy123-plan.js';
import {B,v,M,wall,quad,rod,pipe,paint,zinc,iron,brass,cream,ink,glow,side,panel,lead,stone,arc,ring} from './detail.js';
const oak=new M(0x855638,.0218), rust=new M(0x492e25,.318),claret=new M(0x573932,.0218);
export function rampDoor123(l,r,z,t,leaf){
  const x=landing123,u=x-.507,w=x+.507,h=deck123+2.131;
  panel(l,u,0,z,t,wall.brick);panel(w,r,0,z,t,wall.brick);
  panel(u,w,0,h,t,wall.brick);panel(u,w,0,z,deck123,wall.brick);
  for(const s of [u,w]){
    side(s,0,.288,deck123,h,wall.brown,s===w);
    B(s-.046,-.041,deck123,s+.041,.311,h,ink);
  }
  B(u,-.046,h-.042,w,.312,h+.038,iron);
  B(u,-.011,deck123-.062,w,.376,deck123,stone);
  leaf(x,.269,deck123,h,.932,paint.charcoal);
  B(x-.092,-.102,h+.061,x+.091,.039,h+.249,iron);
  B(x-.058,-.111,h+.078,x+.056,-.097,h+.186,glow);
}
function railRun(a,b,z,t,y,n){
  const k=Math.ceil((b-a)/.139);
  for(const q of [.139,.823,.975])rod(v(a,y,z+q),v(b,y,t+q),q>.9?.028:.018,rust,7);
  for(let j=0;j<=k;j++){
    const x=a+(b-a)*j/k,h=z+(t-z)*j/k;
    const post=!(j%n)||j===k;
    pipe(x,y,h+(post?-.12:.124),h+(post?.98:.834),post?.022:.009,iron,5);
  }
}
function park(x,y,c){
  const z=.508;
  for(const s of [-1,1]){
    const p=x+s*.535;
    ring(p,y,z,.335,.335,ink,.028,20);
    ring(p,y-.004,z,.306,.306,zinc,.013,20);
    for(let j=0;j<8;j++){
      const a=Math.PI*j/8;
      rod(v(p+.306*Math.cos(a),y,z+.306*Math.sin(a)),
        v(p-.306*Math.cos(a),y,z-.306*Math.sin(a)),.004,zinc,4);
    }
  }
  const points=[[-.535,z],[-.135,.824],[.026,.469],[.432,.889],[.535,z]];
  for(const [a,b]of [[0,1],[0,2],[1,2],[1,3],[2,3],[3,4]])
    rod(v(x+points[a][0],y-.025,points[a][1]),v(x+points[b][0],y-.025,points[b][1]),.021,c,6);
  rod(v(x-.135,y,.814),v(x-.193,y,.969),.021,iron,6);
  B(x-.326,y-.083,.941,x-.089,y+.074,.992,ink);
  rod(v(x+.425,y,.826),v(x+.387,y,1.071),.021,iron,6);
  rod(v(x+.387,y-.117,1.07),v(x+.387,y+.114,1.07),.021,ink,6);
  ring(x+.026,y-.052,.469,.094,.094,brass,.012,10);
}
export function approach(){
  const {start:a,top:b,end:c,inner,outer,count,tread,rise,base}=incline,z=deck123;
  const l=v(a,outer,base+.004),r=v(b,outer,z),p=v(b,inner,z),q=v(a,inner,base+.004);
  quad(l,r,p,q,stone);
  for(const y of [outer,inner]){
    const k=y===outer?1:-1;
    for(let i=0;i<7;i++){
      const u=a+(b-a)*i/7,w=a+(b-a)*(i+1)/7;
      const z0=ramp123(u),z1=ramp123(w);
      const v1=v(u,y,.098),v2=v(w,y,.098),v3=v(w,y,z1),v4=v(u,y,z0);
      if(k===1)quad(v1,v2,v3,v4,oak);else quad(v4,v3,v2,v1,oak);
      for(let h=base+.079;h<z1-.012;h+=.128){
        const root=Math.max(u,a+(h-base)/(z-base)*(b-a)+.029);
        if(root<w-.009)panel(root,w,y-.003*k,h-.011,h,claret);
      }
      B(w-.029,y-.028,base-.04,w+.026,y+.023,z1+.032,rust);
    }
    railRun(a,b,base,z,y,8);
    railRun(c,stepEnd123,z,base,y,4);
  }
  B(b,outer,.095,c,.052,z,oak);
  B(b,outer-.014,z-.081,c,.089,z,stone);
  railRun(b,c,z,z,outer,5);
  for(let i=0;i<count;i++){
    const x=c+i*tread,h=z-(i+1)*rise;
    B(x,outer,.096,x+tread,inner,h,oak);
    B(x+.017,outer+.023,h-.003,x+tread-.009,inner-.023,h+.002,stone);
    B(x+tread-.06,outer+.068,h+.001,x+tread-.016,inner-.068,h+.005,lead);
  }
  for(const [l,r,y]of fence123){
    const n=Math.ceil((r-l)/.174);
    for(let j=0;j<n;j++){
      const p=l+j*(r-l)/n,q=l+(j+1)*(r-l)/n;
      B(p,y-.036,.174,q-.004,y+.036,1.392,j%7?claret:wall.brown);
    }
    B(l,y-.048,1.391,r,y+.057,1.454,rust);
    const count=Math.ceil((r-l)/1.947);
    for(let j=0;j<=count;j++){
      const x=l+(r-l)*j/count;
      B(x-.048,y-.061,.128,x+.049,y+.063,1.478,rust);
    }
  }
  for(const [j,[x,y]]of cycles123.entries())park(x,y,[paint.scarlet,iron,paint.green][j]);
  for(const s of [-1,1]){
    const x=main123+s*1.306;
    B(x-.071,-.271,.166,x+.071,.027,2.821,wall.brick);
  }
}
