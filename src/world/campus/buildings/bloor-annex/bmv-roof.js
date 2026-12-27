// BMV Books across from Loretto. The stepped blue gables are independent
// parapets, not dormers. The flat roof and vents continue behind them.
import {B,v,Y,quad,tri,rod,lead} from '../bloor/detail.js';
import {colour,bone,luminous} from './shop-millwork.js';

const blue=colour(0x357ea8,.0215),sky=colour(0x538fb8,.0213),
  facing=colour(0x92acc1,.0213),slate=colour(0x42586b,.32),
  paint=colour(0x438bb7,.0214),stone=colour(0xdddcd2,.0212);
function gable(x,h){
  const s=h+.388;
  B(x-1.261,-.105,h-.12,x+1.261,.434,s,blue);
  for(let j=0;j<11;j++){
    const u=x-1.199+j*.219;
    B(u,-.139,h+.013,u+.169,.035,h+.354,paint);
    B(u+.022,-.166,h+.066,u+.148,-.091,h+.304,sky);
    B(u+.052,-.171,h+.097,u+.116,-.153,h+.273,blue);
  }
  // A shallow double scroll lies in front of the brick backing.
  B(x-1.221,-.182,h+.043,x+1.221,-.145,h+.361,blue);
  for(const side of [-1,1]){
    let q=v(x,-.203,h+.197);
    for(let j=0;j<=29;j++){
      const t=j/29,r=1-.79*t;
      const next=v(x+side*(.584-.573*Math.cos(t*7.733)*r),-.212,h+.202+.123*Math.sin(t*7.733)*r);
      rod(q,next,.021,sky,5);q=next;
    }
  }
  const peak=v(x,-.113,s+.863),left=v(x-1.397,-.113,s),right=v(x+1.397,-.113,s);
  const back=Y.scale(.571);
  tri(left,right,peak,paint);
  tri(right.add(back),left.add(back),peak.add(back),blue);
  for(const [p,q]of [[left,peak],[peak,right]]){
    quad(p,q,q.add(back),p.add(back),slate);
    for(const [z,y,r,m]of [[-.097,-.038,.061,sky],[0,-.062,.069,facing],[.068,-.088,.033,stone]]){
      const a=p.add(v(0,y,z)),b=q.add(v(0,y,z));
      rod(a,b,r,m,4);
      quad(a,b,b.add(back),a.add(back),m);
    }
  }
  B(x-1.389,-.164,s-.045,x+1.389,.428,s+.044,facing);
  B(x-1.436,-.222,s-.017,x+1.436,.507,s+.025,stone);
  // A small round relief in the recessed blue tympanum.
  const c=v(x,-.176,s+.319);
  for(let j=0;j<16;j++){
    const at=i=>c.add(v(.151*Math.cos(i*Math.PI/8),0,.151*Math.sin(i*Math.PI/8)));
    tri(c,at(j),at(j+1),blue);
    rod(at(j),at(j+1),.012,sky,5);
  }
}
export function bookshopParapet(w,h){
  const mid=w/2;
  for(const x of [w*.25,w*.75])gable(x,h);
  B(.012,-.161,h-.089,w-.012,.131,h+.017,sky);
  B(.007,-.196,h-.013,w-.007,.172,h+.036,facing);
  for(const [w0,y,z,top,m]of [[.269,-.114,10.216,h+.67,paint],[.332,-.153,h+.323,h+.417,sky],
    [.376,-.201,h+.616,h+.741,stone],[.244,-.106,h+.741,h+.826,slate]]){
    B(mid-w0,y,z,mid+w0,.396,top,m);
  }
  B(mid-.181,-.139,h+.087,mid+.181,.097,h+.296,sky);
  for(const j of [0,1]){
    const a=v(mid-.398,-.145,h+.716),b=v(mid+.398,-.145,h+.716);
    const p=j?b:a,q=v(mid,-.145,h+.918);
    quad(p,q,q.add(Y.scale(.529)),p.add(Y.scale(.529)),slate);
    rod(p,q,.037,facing,4);
  }
  tri(v(mid-.398,-.145,h+.716),v(mid+.398,-.145,h+.716),v(mid,-.145,h+.918),sky);
  B(.045,-.143,7.141,w-.045,.117,7.423,stone);
  B(.039,-.194,7.379,w-.039,.146,7.46,bone);
  B(.031,-.161,10.822,w-.031,.078,10.928,blue);
  for(let i=0;i<=6;i++){
    const x=.146+(w-.292)*i/6;
    B(x-.117,-.109,9.831,x+.117,.076,10.847,paint);
    B(x-.141,-.151,10.442,x+.141,.09,10.818,sky);
    B(x-.156,-.191,10.744,x+.156,.086,10.811,blue);
    if(i===6)continue;
    const c=(i+.5)*w/6;
    // A low-key blue arch around each white fanlight with a
    // pale keystone. Matching sill and frame levels on both floors.
    for(const z of [4.293,8.018])B(c-.766,-.176,z-.083,c+.766,.119,z+.007,stone);
    const p=(j,r,y)=>v(c-r*Math.cos(j*Math.PI/18),y,9.733+r*Math.sin(j*Math.PI/18));
    for(let j=0;j<18;j++){
      const a=p(j,.746,-.132),b=p(j+1,.746,-.132);
      quad(a,b,p(j+1,.891,-.132),p(j,.891,-.132),j===8||j===9?stone:paint);
      rod(a,b,.021,facing,5);
    }
    B(c-.105,-.173,10.427,c+.105,.023,10.68,stone);
    B(c-.144,-.187,10.62,c+.144,.026,10.682,bone);
    for(const sign of [-1,1])B(c+sign*.762-.049,-.079,8.008,c+sign*.762+.049,.153,9.796,sky);
    rod(v(c,-.077,4.154),v(c,-.781,4.087),.047,slate,6);
    B(c-.258,-.843,4.015,c+.264,-.517,4.108,lead);
    B(c-.215,-.82,3.986,c+.214,-.542,4.015,luminous);
  }
}
