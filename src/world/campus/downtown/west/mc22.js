import {B,v,Y,Z,rod,rodZ,beam,div,quad,span,plate,group,ivory,zinc,ash} from './craft.js';
import {tallRoof,wingRoof,towerReturn} from './mc22-plan.js';
import * as k from './mc22-kit.js';
import {mc22Upper} from './mc22-wall.js';
import {mc22Yard} from './mc22-yard.js';
function top(p,z,h,m,base){
  plate(p,z,m);
  plate(p,z-.208,k.room,true);
  for(let j=0;j<p.length;j++){
    const a=p[j],b=p[(j+1)%p.length];
    span(a,b,w=>{
      B(-.01,.017,base,w+.009,.213,h,k.buff);
      B(-.013,-.057,base+.043,w+.015,.093,base+.167,k.white);
      B(-.056,-.038,h-.016,w+.045,.231,h+.066,k.pale);
    });
  }
}
function pipe(nodes,z,r,m){
  for(let j=1;j<nodes.length;j++){
    const p=v(...nodes[j-1],z+r/2+.14),q=v(...nodes[j],z+r/2+.14);
    beam(p,q,r,r*1.15,m,Z);
    const n=Math.ceil(q.sub(p).len()/1.799);
    for(let i=0;i<n;i++){
      const c=p.add(q.sub(p).scale(i/n));
      B(c.x-r*.476,c.y-r*.476,z-.031,c.x+r*.476,c.y+r*.476,z+.168,k.mid);
    }
    B(q.x-r*.527,q.y-r*.556,z+.119,q.x+r*.533,q.y+r*.582,z+.148+r,k.white);
  }
}
function machine(x,y,z,w,d,h){
  B(x-.11,y-.099,z-.028,x+w+.1,y+d+.077,z+.16,k.mid);
  B(x,y,z+.116,x+w,y+d,z+h,k.white);
  B(x-.052,y-.054,z+h-.038,x+w+.043,y+d+.032,z+h+.066,ivory);
  const n=Math.min(12,Math.max(3,Math.floor(h/.083)));
  for(let i=0;i<n;i++){
    const q=div(i,n,z+.224,z+h-.056);
    B(x+.115,y-.014,q,x+w-.088,y+.012,q+.034,k.leadSheet);
  }
  const r=Math.min(.341,w*.348,d*.358);
  rodZ(x+w*.5,y+d*.5,z+h+.053,z+h+.119,r,k.dark,14);
  for(let i=-3;i<=3;i++){
    const a=Math.sqrt(1-(i*.26)**2)*r,b=y+d*.5+i*r*.26;
    B(x+w*.5-a,b-.012,z+h+.111,x+w*.5+a,b+.011,z+h+.139,k.post);
  }
}
function roofs(){
  const h=31.294,w=20.438;
  top(tallRoof,h,31.681,k.grey,k.topTall-.048);top(wingRoof,w,21.483,k.tar,k.topWing-.043);top(towerReturn,36.449,36.582,k.grey,36.171);
  const stepped=tallRoof.slice();
  stepped.splice(0,1,[-.411,-.081]);
  plate(stepped,k.far-.017,k.biscuit,true);
  plate(wingRoof,k.far-.013,k.biscuit,true);
  plate(towerReturn,k.far-.011,k.biscuit,true);
  plate(tallRoof,k.topTall-.009,k.white);
  for(const path of [
    [[.684,1.659],[4.811,1.702],[11.992,8.347],[38.91,8.221],[38.99,10.16]],
    [[8.276,18.643],[8.651,15.177],[14.183,9.472],[38.357,9.422],[39.15,10.432]],
    [[20.372,8.47],[20.514,1.122]],
    [[26.42,9.331],[26.511,14.461],[29.177,17.237],[31.44,17.884]],
    [[26.412,14.441],[31.766,14.457],[35.771,14.396],[37.683,16.436]],
    [[32.441,8.326],[32.354,2.188],[43.565,2.114],[46.379,.414]],
  ])pipe(path,h,.323,k.pale);
  pipe([[3.218,6.684],[2.34,6.805],[1.13,7.923],[1.114,10.482]],h,.243,k.post);
  for(const [x,y,w,d,a]of [[.391,6.491,1.81,2.074,.94],[7.461,14.058,1.181,1.032,1.128],
    [8.941,15.982,.976,1.553,.905],[26.927,9.908,1.571,2.391,1.032],
    [29.131,17.648,1.491,1.537,.801],[31.984,6.387,2.134,1.457,1.141],
    [35.736,10.346,1.361,2.133,1.629],[37.227,10.261,1.127,2.335,1.118],
    [45.017,6.711,2.451,1.922,1.051],[46.213,1.127,1.099,1.342,1.161]])machine(x,y,h,w,d,a);
  for(const [a,b]of [[20.118,6.663],[17.989,6.568],[27.117,6.411],[36.122,2.451],[24.432,18.224]]){
    rodZ(a,b,h-.019,h+.43,.133,k.wire,10);
    rodZ(a,b,h+.373,h+.492,.173,k.pale,11);
  }
  machine(39.735,10.232,36.449,1.911,2.004,1.207);
  machine(42.291,12.875,36.449,3.165,2.556,1.621);
  machine(44.473,18.819,36.449,1.732,1.286,.986);
  pipe([[40.74,11.661],[42.254,13.115],[42.355,15.226],[44.924,18.828]],36.449,.362,k.pale);
  for(const [x,y]of [[57.011,11.617],[53.883,19.361],[54.147,22.411],[44.407,26.12]])machine(x-1.027,y,w,1.049,1.524,.722);
  for(const points of [[[43.331,27.521],[45.916,27.516],[45.915,30.399],[52.498,30.28],[54.824,27.99],[54.832,25.184]],
    [[56.736,20.135],[54.662,19.545],[54.744,17.451],[56.246,15.88],[56.4,10.331]]])pipe(points,w,.21,k.leadSheet);
}
export function mc22(){
  mc22Yard();
  mc22Upper();
  k.section('high roof, service house and stepped north parapet',roofs);
}
