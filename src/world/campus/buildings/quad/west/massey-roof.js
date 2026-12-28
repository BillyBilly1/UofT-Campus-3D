// The curved back on the 2024 orthophoto corresponds to the rounded
// OSM end. The municipal roof record includes a lower service return.
import {B,M,V,turn,quad,line,stroke} from '../../robarts/sussex-detail.js';
import {entry,zinc,downlight} from '../../robarts/huron-detail.js';
import {drip,segment,houseWall as wall,vent,sheet,tar} from './fabric.js';
import {slate,grey,rain} from './washington-parts.js';

const dark=new M(0x373635,0.0218),warm=new M(0x9f937e,0.0216),tin=new M(0x55565b,0.316);
export function masseyRoof(w,d,h){
  const c=w/2,top=11.382;
  const l=new V(-0.367,0,h),r=new V(w+0.367,0,h);
  const peak=new V(c,0,top),back=new V(0,d+0.217);
  for(const [a,b] of [[l,peak],[peak,r]]){
    quad(a,b,b.add(back),a.add(back),slate);
    const edge=p=>p.add(back);
    const low=new V(0,0,0.115);
    quad(edge(b),edge(a),edge(a).sub(low),edge(b).sub(low),dark);
    for(let i=1;i<16;i++){
      const p=a.add(b.sub(a).scale(i/16));
      line(p.x,p.y,p.z+0.007,p.x,p.y+d+0.211,p.z+0.007,0.009,tin,4);
    }
  }
  for(const x of [l.x,r.x]){
    line(x,0,h-0.014,x,d+0.216,h-0.014,0.089,dark,7);
    const a=x<0?0:w;
    B(Math.min(a,x),0,h-0.09,Math.max(a,x),d+0.124,h+0.011,dark);
  }
  line(c,0,top,c,d+0.167,top,0.073,tin,7);
  turn(w,d,2,()=>{
    const peak=new V(c,0,top);
    quad(new V(0,0,h),new V(w,0,h),peak,peak,warm);
    B(0,0,0.065,w,0.057,h+0.044,warm);
    for(const x of [0,w])stroke(x,0,h,c,top,0.113,dark,0.161);
  });
  B(0.143,0.122,h-0.068,w-0.143,d-0.031,h+0.009,dark);
}
export function apse(w,d,h,lime){
  const c=w/2,r=4.589,base=h-0.918,cap=9.719;
  const point=i=>[c+r*Math.cos(i*Math.PI/20),d+r*Math.sin(i*Math.PI/20)];
  const peak=new V(c,d,cap);
  for(let i=0;i<20;i++){
    const a=point(i),b=point(i+1);
    segment(...a,...b,t=>{
      wall(0,t,0.071,base,lime,[],4147+i);
      drip(0,t,0,base-0.19,0.095,0.176,dark);
      drip(0,t,0,0.11,0.036,0.161,warm);
    });
    const p=new V(...a,base),q=new V(...b,base);
    quad(p,q,peak,peak,grey);
    line(p.x,p.y,p.z,q.x,q.y,q.z,0.069,tin,6);
    if(i%2===0)line(p.x,p.y,base,c,d,cap,0.031,zinc,6);
  }
  const a=6.762,b=9.917,high=3.969,y=d+5.593;
  turn(b,y,2,()=>{
    const door=entry(1.37,1.226,0.218,2.589,{trim:dark,wood:true});
    wall(0,b-a,0.061,high,lime,[door],4144);
    B(0.589,-0.401,0.061,2.113,0.09,0.218,warm);
    B(0.363,-0.691,2.831,2.383,0.041,2.922,dark);
    downlight(1.4,-0.363,2.818,1.903,1.718);
  });
  for(const x of [a,b])B(x-0.044,d,0.056,x+0.051,y,high,lime);
  sheet(a-0.081,b+0.091,d+0.014,y+0.126,high,tar,0.977,rain);
  vent(b-0.481,y-0.684,high,0.693,0.148,tin);
}
