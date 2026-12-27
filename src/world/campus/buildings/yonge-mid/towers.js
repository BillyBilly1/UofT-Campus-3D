import {B,v,rod,quad,place,X,Y,Z,arch,pair,tri,cream,brass,panel,glazing,bronze,stone,walls,lead,
  ash,slate,zinc,black,group,opening,iron,span,rect,perimeter,snow,ivory,enamel} from './finishes.js';

// OIDs 137684/5. The four clock faces and the cross-braced belfry are
// narrower than the old hose tower. Its sloping skirt is pierced by dormers.
export function clockTower(){
  group('圣查尔斯旧消防钟楼 · Fire Hall no 3');
  const x=1550.2,y=-252.57;
  B(x-2.39,y-2.39,.17,x+2.398,y+2.39,8.588,walls.russet);
  for(const [z,r,d] of [[6.87,2.487,.188],[8.39,2.56,.132],[8.53,2.666,.195],[8.762,2.68,.092],
    [16.83,1.71,.192],[17.142,1.791,.13],[19.77,1.61,.191],[22.483,1.681,.134],[23.18,1.76,.166],[26.59,1.697,.185]]) {
    B(x-r,y-r,z,x+r,y+r,z+d,cream);
  }
  const stone=walls.cream;
  perimeter(rect(x-2.399,y-2.399,x+2.399,y+2.399),(w,i)=>{
    const u=w/2;
    for(let j=0;j<4;j++){
      const a=(j+.5)*w/4;
      arch(a,-.008,7.759,.455,.101,.17,cream,11);
      rod(v(a,-.046,7.759),v(a,-.058,7.759),.364,lead,12);
    }
    if(i===1) {
      B(1.52,-.166,.203,w-1.52,.142,4.33,lead);
      arch(u,-.172,4.13,.828,.219,.243,cream,17);
      rod(v(u,-.182,4.13),v(u,-.199,4.13),.828,lead,20);
      for(const s of pair) {
        B(u+.84*s-.115,-.23,.18,u+.84*s+.114,.012,4.17,cream);
        B(u+.385*s-.353,-.179,.226,u+.385*s+.353,-.169,3.914,bronze);
      }
    }
    const side=(t,z,d)=>v(u+t*(u-d),d,z);
    for(const [a,b,d,k] of [[8.844,9.85,-.233,.168],[9.85,16.83,.168,.917]]) {
      quad(side(-1,a,d),side(1,a,d),side(1,b,k),side(-1,b,k),slate);
      for(let j=0;j<12;j++) {
        const t=j/6-1;
        rod(side(t,a,d-.019),side(t,b,k-.019),.019,lead,4);
      }
    }
    B(u-.561,.005,11.145,u+.556,1.051,12.734,lead);
    opening(u,-.011,11.26,12.43,.68,12.673,stone,stone,true,1,17);
    for(const s of pair)rod(v(u+s*.676,-.105,12.626),v(u,-.105,13.122),.087,paleCap,5);
  });
  perimeter(rect(x-1.413,y-1.413,x+1.413,y+1.413),(w)=>{
    const u=w/2;
    B(0,0,16.78,w,.36,26.67,lead);
    for(const a of [.158,w-.158]) {
      B(a-.096,-.19,17.08,a+.092,.162,26.74,cream);
      B(a-.173,-.293,19.56,a+.173,.071,19.93,snow);
    }
    for(let j=0;j<3;j++){
      const t=u+(j-1)*.744;
      B(t-.242,-.01,17.31,t+.242,.03,18.849,black);
      arch(t,-.014,18.736,.274,.076,.141,cream,9);
      for(const s of pair)B(t+s*.278-.048,-.123,17.29,t+s*.278+.048,.083,18.771,cream);
      for(let k=0;k<6;k++)panel(t-.254,t+.254,-.026,17.39+k*.205,17.452+k*.205,zinc);
    }
    for(const s of pair)rod(v(u+s*1.15,-.077,20.11),v(u-s*1.15,-.077,22.54),.073,cream,4);
    panel(0,w,-.048,23.39,26.588,snow);
    rod(v(u,-.052,24.95),v(u,-.132,24.95),1.244,black,32);
    rod(v(u,-.135,24.95),v(u,-.168,24.95),1.147,ivory,32);
    const point=(i,r)=>v(u+Math.sin(i*Math.PI/30)*r,-.198,24.95+Math.cos(i*Math.PI/30)*r);
    for(let j=0;j<60;j++)rod(point(j,1.087),point(j,j%5?.986:.852),j%5?.013:.036,black,4);
    for(const [i,r] of [[12,.96],[49,.646]])rod(point(i,0),point(i,r),.049,black,5);
    rod(v(u,-.203,24.95),v(u,-.257,24.95),.09,brass,8);
    tri(v(-.177,-.152,26.73),v(w+.177,-.152,26.73),v(u,w/2,29.31),enamel.pine);
    for(const s of pair)rod(v(u+s*(u+.182),-.15,26.755),v(u,u,29.34),.041,brass,5);
  });
  rod(v(x,y,29.275),v(x,y,30.559),.051,brass,6,.019);
}
const paleCap=walls.cream;

// Caps framing the Yonge elevation of Oddfellows Hall and the bell-cast
// pavilion of the Masonic block. Faces are independent of street glazing.
function drum(x,y,z,r,h,n,pointed) {
  const wall=pointed?walls.oxide:walls.russet;
  const p=Array.from({length:n},(_,j)=>[x+r*Math.cos((j+.5)*2*Math.PI/n),y+r*Math.sin((j+.5)*2*Math.PI/n)]);
  perimeter(p,(w)=>{
    B(0,0,z,w,.238,z+h,wall);
    B(-.03,-.089,z-.021,w+.03,.241,z+.162,cream);
    B(-.094,-.169,z+h-.183,w+.095,.378,z+h,wall);
    for(const s of pair){
      const u=w*(.5+s*.191);
      B(u-.118,-.036,z+.491,u+.118,.047,z+h-.566,stone);
      panel(u-.071,u+.071,-.056,z+.57,z+h-.63,lead);
    }
    for(let a=.086;a<w;a+=.21)B(a-.059,-.128,z+h-.469,a+.06,.11,z+h-.165,wall);
    if(pointed) {
      const a=v(0,-.186,z+h),b=v(w,-.186,z+h),c=v(w*.654,r*.571,z+h+4.44),d=v(w*.346,r*.571,z+h+4.44);
      quad(a,b,c,d,slate);tri(d,c,v(w/2,r*.933,z+h+4.98),lead);
      rod(a,d,.042,lead,5);
    }else {
      B(-.03,-.166,z+h,w+.03,.311,z+h+.156,lead);
      for(let a=.147;a<w;a+=.294)B(a-.04,-.102,z+h+.14,a+.04,.107,z+h+.739,wall);
      B(-.038,-.149,z+h+.71,w+.04,.177,z+h+.793,wall);
    }
  });
  if(!pointed)rod(v(x,y,z+h-.09),v(x,y,z+h+.028),r,ash,n);
}
export function cornerTowers(){
  group('央街旧会堂屋顶 · Historic Yonge corner turrets');
  drum(1554.23,-385.783,15.72,2.82,3.036,8,false);
  drum(1553.8,-372.838,15.72,2.37,3.036,8,false);
  drum(1572.15,212.411,16.93,2.947,3.317,10,true);
  for(let i=0;i<4;i++) {
    const x=1525.81+i*4.46;
    const bottom=v(x,-388.09,13.57),top=v(x,-388.08,18.42);
    tri(bottom.add(X.scale(-1.707)),bottom.add(X.scale(1.707)),top,walls.russet);
    for(const s of pair)rod(bottom.add(X.scale(1.73*s)),top,.086,stone,4);
    B(x-.475,-388.162,14.44,x+.475,-388.05,16.62,bronze);
    panel(x-.303,x+.303,-388.182,14.63,16.11,glazing(-7));
  }
}
