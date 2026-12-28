// On the May walk there are circular pads and temporary planters in
// place of the former 44–56 Harbord row. The lane remains open.
import { B, M, group, turn, line, red } from '../../robarts/sussex-detail.js';
import { iron, zinc, bed, concrete, ivory, wall, cut, entry, intake } from '../../robarts/huron-detail.js';
import { sheet, tar, pipe, vent, segment } from './fabric.js';
import { benches, planters } from '../../../../../simulation/campus/harbord-west.js';
export function harbordSite(){
  group('哈博德街44至56号 · Harbord / circular pads and temporary garden');
  const grit=new M(0x91887f,0.0217), pad=new M(0xdcd9d0,0.0216);
  B(217.52,214.86,0.073,258.49,242.31,0.165,grit);
  for(const [x,y,r] of [[223.2,221.19,4.42],[233.81,221.31,4.92],[244.21,220.98,4.51],[253.32,221.33,3.63],
    [228.41,230.03,4.57],[239.53,230.01,4.83],[249.23,230.39,4.49],[222.32,237.63,3.02],[234.22,238.03,3.56],[254.39,237.49,3.51]])
    line(x,y,0.163,x,y,0.177,r,pad,44);
  for(const x of planters){
    B(x-0.482,215.24,0.144,x+0.482,216.262,0.988,iron);
    B(x-0.5,215.22,0.966,x+0.5,216.282,1.012,zinc);
    bed(x-0.446,215.296,x+0.446,216.203,1.014,0.627,200+x);
  }
  for(const [x,y,u,v] of [[217.64,214.88,217.64,242.19],[217.64,242.19,258.39,242.19],[258.39,242.19,258.39,214.88]]){
    segment(x,y,u,v,w=>{
      for(const z of [0.318,1.936])line(0,0,z,w,0,z,0.026,zinc);
      for(let a=0;a<w;a+=2.94){
        B(a-0.27,-0.128,0.168,a+0.273,0.13,0.288,concrete);
        line(a,0,0.272,a,0,2.03,0.037,zinc);
      }
      for(let a=0.127;a<w;a+=0.154)B(a,-0.008,0.347,a+0.012,0.008,1.92,zinc);
      for(let z=0.5;z<1.93;z+=0.246)B(0,-0.012,z,w,0.012,z+0.013,zinc);
    });
  }
  B(165.23,213.51,0.067,210.28,221.98,0.174,concrete);
  B(165.23,245.84,0.067,178.04,256.81,0.181,concrete);
  B(210.27,218.24,0.041,211.79,281.44,0.167,concrete);
  for(const x of benches){
    for(const u of [x-0.92,x+0.92]){
      B(u-0.054,215.886,0.16,u+0.055,216.499,0.592,iron);
      line(u,216.419,0.509,u,216.671,1.095,0.046,iron);
    }
    for(let i=0;i<8;i++){
      B(x-1.246,215.88+i*0.072,0.59,x+1.246,215.931+i*0.072,0.64,iron);
      B(x-1.246,216.41+i*0.032,0.66+i*0.064,x+1.246,216.471+i*0.032,0.701+i*0.064,iron);
    }
  }
  group('格伦莫里斯街后巷 · Glen Morris / lane outbuilding');
  const siding=red(0x825848),grey=new M(0x63676b,0.31);
  turn(219.1,261.26,3,()=>{
    wall(0,6.72,0.063,3.35,siding,[entry(5.669,0.998,0.18,2.419,{wood:true,trim:grey})],713);
    B(0.364,-0.086,0.145,4.583,0,2.69,grey);
    for(let i=0;i<13;i++)B(0.378,-0.112,0.192+i*0.192,4.554,-0.083,0.232+i*0.192,zinc);
    for(let i=0;i<5;i++)B(0.61+i*0.77,-0.118,2.17,1.241+i*0.77,-0.1,2.496,iron);
    pipe(0.16,0,0.181,3.326,zinc);
  });
  turn(219.1,254.54,0,()=>wall(0,8.13,0.053,3.35,siding,[cut(3.26,3.6,1.922,2.724,{trim:ivory,count:4})],714));
  turn(227.23,254.54,1,()=>{
    wall(0,6.72,0.064,3.35,siding);
    intake(2.73,0,2.166,1.345,0.671);
  });
  turn(227.23,261.26,2,()=>wall(0,8.13,0.043,3.35,siding,[entry(2.18,1.2,0.18,2.476,{wood:true,trim:grey})],715));
  sheet(218.938,227.34,254.412,261.373,3.446,tar,0.779);
  vent(225.72,258.932,3.445,0.551);
}
