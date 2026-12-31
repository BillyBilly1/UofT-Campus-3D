import {
 v,B,M,tube,pole,span,group,near,bay,slab,sides,plate,strip,quad,curtain,emitter,type,TAU,nickel,led,white,gasket,aluminium,
}from './construction.js';
import {stationY as Y,east,west,north,south,transferX as centre,belowStation,northClosures,doorPairs,openDoor}from './north-station-plan.js';
import {lower as z}from './eaton-plan.js';
import {subwaySign}from './dundas-entry.js';
const grout=new M(0x877463,.0214),face=new M(0xd5c2aa,.0215),plaster=new M(0xe5ddce,.0214),
 black=new M(0x2f2b29,.456),satin=new M(0xa1968e,.52),dark=new M(0x554f4a,.381),
 stone=new M(0xd8cab9,.0214),glass=new M(0xabafb0,-7.942),edge=new M(0x777475,.513),
 slit=new M(0x5c5147,.416),cool=new M(0x524940,.0215),grey=new M(0x888586,.483),
 blue=new M(0x0c4775,.437),red=new M(0xaa251c,.613),hot=new M(0xffedcb,1.361),
 darkGlass=new M(0x171719,.623),head=z+2.197;
function wing(a,b,dir=1,notice=false,special=false){
 const f=bay(a,b),w=f.n,c=dir===1?w-.204:.204;
 const dims=special?[.049,.188,w-.057,1.012,1.215,2.103]:[.145,.225,w-.137,.909,1.123,1.985];
 const [l,h,r,k,t,H]=dims;
 f.box(0,-.042,z+.022,l,.036,head-.052,satin);
 f.box(r,-.042,z+.022,w,.036,head-.052,satin);
 for(const [x,y]of [[.022,h],[k,t],[H,2.145]])f.box(l,-.041,z+x,r,.036,z+y,satin);
 for(const [x,y]of [[h,k],[t,H]]){
   f.front(l,r,-.019,z+x,z+y,glass);
   f.front(r,l,.006,z+x,z+y,glass);
   for(const u of [l-.014,r-.008])f.box(u,-.047,z+x,u+.021,.029,z+y,edge);
   for(const u of [x-.008,y-.008])f.box(l,-.047,z+u,r,.032,z+u+.016,edge);
 }
 for(const a of [-1,1]){
   const d=a*.105;
   if(!special){
     const side=c+dir*.085,foot=z+.971,peak=z+1.326;
     tube(f.p(c,d,foot+.053),f.p(c,d,peak-.058),.014,satin,9);
     for(const [y,h,k]of [[foot+.049,foot,-1],[peak-.049,peak,1]]){
       const arc=t=>f.p(c+dir*(.052-.052*Math.cos(t)),d,y+k*.052*Math.sin(t));
       for(let j=0;j<6;j++)tube(arc(j*Math.PI/12),arc((j+1)*Math.PI/12),.014,satin,8);
       tube(f.p(c+dir*.048,d,h),f.p(side,d,h),.015,satin,8);
       tube(f.p(side,a*.017,h),f.p(side,d,h),.016,edge,9);
     }
   }else if(a===-1){
     f.box(.159,-.076,z+1.066,.276,-.037,z+1.169,black);
   }
 }
 if(notice){
   const p=w*.514;
   f.front(p-.125,p+.121,-.026,z+1.291,z+1.636,special?blue:plaster);
   f.front(p-.108,p+.093,-.029,z+1.553,z+1.596,special?white:dark);
   for(let j=0;j<5;j++){
     const y=z+1.481-j*.031;
     f.front(p-.097,p+[.047,.108,.085,.027,.069][j],-.032,y,y+.008,special?plaster:black);
   }
   if(!special)f.front(p-.088,p+.104,-.032,z+1.502,z+1.511,red);
 }
}
function opening(l,r,i,open){
 const m=(l+r)*.5;
 const aux=i===4;
 if(open){
   wing([l+.027,Y],[l+.051,Y+.884],1);
   wing([r-.05,Y+.882],[r-.028,Y],-1);
 }else{
   wing([l+.026,Y],[m-.004,Y],1,i===0||aux,aux);
   wing([m+.004,Y],[r-.026,Y],-1,i===3||aux,aux);
 }
 for(const x of [l+.012,r-.012])B(x-.014,Y-.063,z,x+.014,Y+.066,head,edge);
 B(l,Y-.061,head-.054,r,Y+.061,head,grey);
 B(l,Y-.068,z-.009,r,Y+.082,z+.009,edge);
 for(const x of [l+.059,r-.101]){
   B(x,Y-.014,z+2.059,x+.116,Y+.079,z+2.144,dark);
   tube(v(x+.081,Y+.049,z+2.084),v(x+.027,Y+(open?.346:.073),z+2.115),.013,satin,7);
 }
}
function pier(x,l=.384){
 // Narrow convex returns with individual biscuit-coloured tiles.
 const pieces=11;
 const axis=Array.from({length:pieces+1},(_,i)=>[x-l*.5+l*i/pieces,Y-.101-.076*Math.sin(Math.PI*i/pieces)]);
 B(x-l*.51,Y-.107,z,x+l*.509,Y+.184,head,grout);
 strip(axis,.069,-.008,z,z+.122,black);
 strip(axis,.069,.001,z+.118,head,grout);
 for(let i=0;i<pieces;i++){
   const f=bay(axis[i],axis[i+1]);
   for(let j=0;j<9;j++){
     const b=z+.121+(head-z-.121)*j/9,t=z+.121+(head-z-.121)*(j+1)/9;
     f.box(.0011,-.008,b+.0014,f.n-.001,.002,t-.0015,face);
   }
 }
}
function guides(){
 B(west,Y-.096,head,east,Y+.214,-1.14,plaster);
 B(west,Y-.071,z,doorPairs[0][0],Y+.066,head,grout);
 const h=doorPairs[3][1];
 for(const [i,[l,r]]of doorPairs.entries()){
   opening(l,r,i,i===2);
   pier(r+.2015,.403);
 }
 opening(h+.403,east-.132,4,false);
 B(east-.138,Y-.067,z,east+.007,Y+.074,head,edge);
 const start=doorPairs[0][1]-.859,end=h+.262;
 const mid=(start+end)*.5;
 for(const [a,b]of [[start,mid-.187],[mid+.203,end]]){
   span([a,Y-.107],[b,Y-.107],w=>subwaySign(w,-.074,head+.034));
 }
 B(mid-.202,Y-.185,head+.013,mid+.223,Y-.087,head+.462,black);
 B(mid-.146,Y-.193,head+.056,mid+.193,Y-.159,head+.426,darkGlass);
 for(const x of [start+1.886,end-.198]){
    tube(v(x,Y-.067,head+.824),v(x,Y-.179,head+.797),.077,plaster,14);
    tube(v(x,Y-.181,head+.805),v(x,Y-.21,head+.792),.046,darkGlass,13);
 }
}
function tiles(){
 const b=belowStation;
 slab(b,z-.406,z,stone,grout,face);
 slab(b,-1.15,-1,plaster,face,plaster);
 sides(b,(a,c,j)=>{
   if(j===0||j===3)return;
   curtain(c,a,z-.001,-1.143,face);
   strip([a,c],.063,-.032,z-.002,z+.122,black);
 });
 // Oblique joints and the single inlaid black arc. Clip their starts
 // at the short splayed jambs of the station passage.
 const ys=[-1007.47,-1006.69,-1005.964,-1005.189,-1004.42,-1003.664,-1002.881,-1002.508];
 for(let k=0;k<ys.length-1;k++){
   const y=ys[k],t=ys[k+1];
   const l=[1555.126,1554.293,1554.234,1554.223,1554.229,1554.231,1554.277][k];
   const r=[1561.66,1564.673,1565.501,1565.509,1565.518,1565.514,1565.506][k];
   B(l,y,z-.007,r,y+.007,z+.004,grout);
   for(let j=0;j<15;j++){
     const x=centre+.724*(j-7);
     if(x<=l||x>=r)continue;
     B(x,y+.006,z-.008,x+.005,t,z+.004,grout);
   }
 }
 const a=Array.from({length:23},(_,j)=>{
   const u=(j/22-.5);
   return [1559.89+10.928*u,Y-1.983+u*u*1.857];
 });
 strip(a,.072,-.069,z-.003,z+.006,cool);
 for(const x of [1554.69,1556.746,1559.071,1561.155,1563.416,1565.04]){
   const y=-1005.538;
   pole(x,y,-1.168,-1.135,.13,grey,16);
   pole(x,y,-1.178,-1.162,.105,hot,16);
   emitter(v(x,y,-1.431),3.14,.662,0xffddaf,3);
 }
 for(const x of [1555.861,1562.123]){
   const y=-1005.808;
   pole(x,y,-1.167,-1.145,.212,grey,18);
   pole(x,y,-1.172,-1.165,.189,black,18);
   for(const [j,r]of [.167,.122,.076,.041].entries())pole(x,y,-1.179-j*.009,-1.171-j*.009,r,j%2?dark:plaster,20);
 }
}
function closeAtPlatform({floor,ceiling,l,r,y,modules,id}){
 // Quiet frosted glazing instead of an open view out of the world.
 // The dark backing closes the gap even if a grazing ray misses glass.
 group('CF north boundary • '+id);
 const translucent=new M(0xaecccd,-7.868),porcelain=new M(0x678287,.427);
 const L=r-l,f=bay([l,y],[r,y]);
 const head=floor+2.674;
 f.box(-.026,-.018,floor-.032,L+.025,-.003,ceiling+.027,darkGlass);
 f.box(-.017,-.134,floor-.027,L+.018,-.012,floor+.161,black);
 f.box(-.016,-.113,head,L+.013,-.012,ceiling+.04,plaster);
 for(let j=0;j<modules;j++){
    const a=L*j/modules,b=L*(j+1)/modules;
    f.front(a+.008,b-.009,-.034,floor+.124,head+.04,porcelain);
    f.front(a+.014,b-.009,-.077,floor+.156,head-.036,translucent);
    f.box(a+.006,-.093,floor+1.063,b-.005,-.07,floor+1.102,face);
    f.box(a+.004,-.097,floor+1.169,b-.006,-.067,floor+1.189,face);
    f.box(a+.018,-.123,head-.144,b-.022,-.025,head-.103,hot);
    if(j%3===1)emitter(f.p((a+b)*.5,-.338,head-.199),3.27,.966,0xe9f2ed,3);
 }
 for(let j=0;j<=modules;j++){
    const a=L*j/modules;
    f.box(a-.032,-.142,floor+.135,a+.032,-.016,head+.067,edge);
    f.box(a-.023,-.15,floor+.163,a+.023,-.132,head+.014,aluminium);
 }
 f.box(-.021,-.149,head-.078,L+.023,-.079,head+.153,satin);
 f.box(-.017,-.163,head-.066,L+.019,-.14,head-.018,nickel);
}
export function northStation(){
 group('TMU station • Dundas doors, tiled piers and paired Line 1 overhead signs');
 tiles();
 guides();
 for(const end of northClosures)if(end.active)closeAtPlatform(end);
}

