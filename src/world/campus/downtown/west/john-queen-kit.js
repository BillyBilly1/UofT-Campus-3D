import {M,B,v,X,Y,Z,span,place,group,frame,rod,rodZ,beam,quad,panel,div,text,zinc,ivory,ash,alloy,black,brass,pi} from './craft.js';
import {jqOrigin,jqAxis,jqPads} from './john-queen-plan.js';
export const scarlet=new M(0xa23d38,.0215),red=new M(0x984536,.0215),umber=new M(0x7b4030,.0215),
 wine=new M(0x76332c,.0215),pink=new M(0xb06551,.0215),buff=new M(0xbd9b75,.0213),burnt=new M(0xac5c3a,.0215),
 brick=new M(0x92513d,.0215),flag=new M(0xce2127,.399),tile=new M(0xb59e88,.0212),coal=new M(0x1c1c1e,.362),
 charcoal=new M(0x28262a,.391),dark=new M(0x36383a,.428),silver=new M(0xb8b6ac,.461),
 zincTop=new M(0x767578,.479),sheet=new M(0x7f7a72,.0213),grit=new M(0x938e87,.0214),lead=new M(0x4e5155,.482),
 shadow=new M(0x362c28,.37913),cream=new M(0xdad5c9,.0213),frameWhite=new M(0xd6d4c5,.348),
 wood=new M(0xa47145,.0218),aged=new M(0x696058,.0218),
 light=new M(0xfff2d9,1.624),gold=new M(0xffcf47,1.595),paper=new M(0xe9e0cd,.0218),
 blue=new M(0x30516c,.0218),green=new M(0x2a6363,.0218),maroon=new M(0x822f31,.321),
 glow=new M(0xffebca,1.772),glass=[0x808f93,0x708188,0x53616d,0x859b9d,0x83908a,0x798287].map(c=>new M(c,-8.302));
export function section(label,fn){
 group('Queen W at John / '+label);
 place(v(...jqOrigin),v(...jqAxis),fn);
}
export function apron(i,top=tile){
 const [a,b,c,d,z]=jqPads[i];
 B(a,b,.057,c,d,z-.032,lead);B(a,b,z-.033,c,d,z,top);
}
export function room(a,b,y,d,z,h,m=shadow){
 B(a-.023,y,z-.107,b+.014,d,z,aged);
 B(a-.019,y,h,b+.075,d,h+.081,cream);
 B(a,d-.077,z,b,d,h,m);
 for(const x of [a,b])B(x-.034,y,z,x+.034,d,h,m);
}
export function sill(l,r,y,z,h,paint,divs=2,casement=0,id=0){
 const f=paint;
 frame(l-.014,r+.013,y,z-.015,h+.013,.068,.119,f);
 B(l-.077,y-.124,z-.111,r+.086,y+.142,z+.017,tile);
 B(l-.029,y-.127,z-.039,r+.048,y-.049,z+.007,buff);
 room(l+.014,r-.014,y+.112,y+.898,z+.018,h-.024,id%3?shadow:aged);
 for(let j=0;j<divs;j++){
  const a=div(j,divs,l+.041,r-.042),b=div(j+1,divs,l+.041,r-.042);
  panel(a+.012,b-.016,y+.081,z+.024,h-.037,glass[(id+j)%6]);
  if(j)B(a-.022,y+.003,z+.028,a+.026,y+.137,h-.029,f);
  if(casement)B(a,y+.024,casement-.026,b,y+.137,casement+.023,f);
 }
 if(id%4===2){
  const n=Math.floor((h-z)/.122);
  for(let j=0;j<n;j++)panel(l+.039,r-.04,y+.213,h-.086-.121*j,h-.01-.121*j,paper);
 }else if(id%4===3)panel(l+.04,r-.049,y+.252,z+.048,h-.079,frameWhite);
 else if(id%5===0)B(l+.112,y+.478,h-.089,r-.114,y+.688,h-.06,glow);
}
export function hvac(x,y,z,w,d,h){
 B(x-.093,y-.082,z-.105,x+w+.101,y+d+.077,z+.145,lead);
 B(x,y,z+.113,x+w,y+d,z+h,silver);
 B(x-.021,y-.033,z+h-.047,x+w+.033,y+d+.026,z+h+.039,cream);
 B(x+.082,y-.03,z+.243,x+w-.107,y+.041,z+h-.105,coal);
 for(let j=1;j<9;j++){
  const a=div(j,9,z+.235,z+h-.089);
  B(x+.083,y-.049,a,x+w-.104,y-.012,a+.022,zincTop);
 }
 const u=x+w*.5,t=y+d*.5,r=Math.min(.32,d*.388,w*.399);
 rodZ(u,t,z+h+.021,z+h+.071,r,dark,13);
 for(let i=-3;i<=3;i++){
  const m=Math.sqrt(1-i*i*.065)*r;
  B(u-m,t+i*.244*r-.009,z+h+.067,u+m,t+i*.244*r+.009,z+h+.083,zincTop);
 }
}
export function service(x,d,z,h){
 B(x-.081,d-.089,z,x+.074,d+.081,h,lead);
 B(x-.113,d-.116,z+.064,x+.121,d+.114,z+.308,dark);
 for(let i=z+.465;i<h-.09;i+=1.825)B(x-.086,d-.109,i,x+.081,d+.109,i+.03,silver);
}
export function signBoard(x,y,w,h,colour,letter,lines){
 for(const t of [-1,1]){
  const a=y+.266*t,b=y+.023*t;
  for(const u of [x-w/2,x+w/2])beam(v(u,a,.198),v(u,b,h+.031),.047,.049,colour,X);
  const p=v(x-w/2+.013,a-.024*t,.302),q=p.add(X.scale(w-.024)),u=v(p.x,b,h),r=v(q.x,b,h);
  if(t<0)quad(p,q,r,u,letter);else quad(u,r,q,p,letter);
 }
 rod(v(x-w*.57,y,h),v(x+w*.57,y,h),.023,alloy,7);
 for(const [str,z,l,m] of lines){
  const f=(z-.302)/(h-.302);
  text(str,x,y-(.242-.219*f)-.025,z,l,m,colour);
 }
}
export function head(x,y,z,r,material){
 rod(v(x,y+.013,z),v(x,y-.116,z),r,material,17);
 rod(v(x,y-.116,z),v(x,y-.131,z),r*.85,coal,17);
 rod(v(x,y-.131,z),v(x,y-.143,z),r*.644,silver,16);
}
export function marquee(a,b,y,z,h,c){
 B(a,y,z,b,y+.183,h,c);
 B(a-.018,y-.071,h-.047,b+.024,y+.206,h+.032,lead);
 for(let x=a+.23;x<b-.081;x+=.743){
  B(x-.062,y-.105,z-.06,x+.043,y+.178,z+.029,coal);
  rodZ(x,y-.023,z-.076,z-.051,.057,glow,8);
 }
}
