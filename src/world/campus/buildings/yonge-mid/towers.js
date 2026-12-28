import {B,v,rod,quad,X,pair,tri,cream,panel,glazing,bronze,stone,walls,lead,
  ash,slate,group,perimeter} from './finishes.js';

// The clock on Yonge Street is detailed in quad/east/st-charles.js.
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
