// The 2024 orthophoto shows the private UTS connection crossing the 2015
// footprint of 713. The other five Spadina houses remain to its south.
import {B,M,V,quad,group,line} from '../../robarts/sussex-detail.js';
import {segment} from './fabric.js';
import {aspect} from '../../../streets/crossing.js';
import {schoolDrive,schoolPoles} from '../../../../../simulation/campus/quad-west.js';

const pavement=new M(0x56545a,0.0214), curb=new M(0xafaba3,0.0216);
const stripe=new M(0xe2c788,0.0216), stop=new M(0xd8d7cc,0.0214);
export function utsDrive(){
  group('多大附校史巴丹拿道出入口 · UTS drive on Spadina');
  for(let i=1;i<schoolDrive.length;i++){
    const [x,a,b]=schoolDrive[i-1],[u,c,d]=schoolDrive[i];
    quad(new V(x,a,0.16),new V(u,c,0.16),new V(u,d,0.16),new V(x,b,0.16),pavement);
    segment(x,(a+b)/2,u,(c+d)/2,w=>B(0,-0.05,0.159,w,0.05,0.166,stripe));
    if(i<schoolDrive.length-1){
      for(const [y,v,k] of [[a,c,-1],[b,d,1]])
        segment(x,y,u,v,w=>{
          B(0,-0.078,0.079,w,0.079,0.194,curb);
          B(0,k*0.163-0.083,0.093,w,k*0.163+0.083,0.188,slab);
        });
    }
  }
  // The older survey gives the original narrow lane a grassy apron.
  // Extend the new hard surface under the entire raised crossing.
  B(158.384,532.421,0.074,162.517,539.251,0.168,pavement);
  B(162.683,535.763,0.159,163.024,538.986,0.171,stop);
  for(let i=0;i<6;i++)B(158.887,532.768+i*1.073,0.146,161.624,533.21+i*1.073,0.179,stop);
  const steel=new M(0x93918c,0.367);
  // The signal faces and cantilever arms are visible at 1401.00 s.
  // Use the standard campus indication, without changing vehicle routes.
  for(const [i,[x,y]] of schoolPoles.entries()){
    line(x,y,0.076,x,y,6.17,0.122,steel,10,0.063);
    line(x,y,0.117,x,y,0.293,0.212,steel,8,0.142);
    for(const z of [0.341,1.352,1.416,2.771,3.027,5.416,5.942])
      line(x,y,z,x,y,z+0.033,z<1?0.143:0.117,curb,9);
    const u=x-(i===0?4.291:4.049);
    line(x,y,5.579,u-0.213,y,5.819,0.071,steel,9,0.043);
    line(x,y,6.079,u+1.152,y,5.762,0.023,steel,6);
    line(u,y,5.813,u,y,5.557,0.048,steel,7);
    aspect(new V(u,y,5.132),new V(i===0?1:-1,0),false);
    for(const h of [3.946,4.799])line(x,y,h,x,y-0.366,h,0.037,steel,6);
    aspect(new V(x,y-0.353,4.376),new V(0,-1),true);
  }
}
const slab=new M(0x99958e,0.0218);
