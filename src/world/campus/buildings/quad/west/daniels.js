// 665–669 Spadina. Use the measured kink between the low chapel wing,
// three-gabled front and the service court. The paired door approaches
// have a common grade on either side of the centre voussoirs.
import {B,V,M,turn,group,line,red,arch} from '../../robarts/sussex-detail.js';
import {cut,entry,zinc,guard,intake,downlight} from '../../robarts/huron-detail.js';
import {houseWall as wall,drip,pipe,sideGuard,meter,directions} from './fabric.js';
import {danielsBins} from '../../../../../simulation/campus/quad-west.js';
import {drive} from './washington-lane.js';
import {north,south,ash,black,white,sash,base,danielsDoors} from './daniels-arches.js';
import {upperStoreys,muntins} from './daniels-upper.js';
import {danielsCrown} from './daniels-roof.js';
import {danielsStudios} from './daniels-studios.js';

const old=red(0x734234),dark=red(0x683e32),repairs=red(0x875242);
const grey=new M(0x68666a,0.0216),steel=new M(0x5b5e61,0.316),frame=new M(0x444143,0.317);
const bevel=new M(0xbfb8a6,0.0214),cream=new M(0xd5d0c5,0.182);
const cast=new M(0xb1aa9c,0.0214),clad=new M(0x625e5b,0.298),panel=new M(0x888b8c,0.289);
const soil=new M(0x504536,0.0217),stone=new M(0x97836a,0.0216),joint=new M(0x7a6d5b,0.0212);
const h=8.698,d=21.708;
function upperLight(x,w,y,z,t){
  return cut(x,w,y,z,{trim:cream,sill:ash,depth:0.211,count:1,split:t,
    use:'study',room:1.766,rise:0.091,drape:'slat',arch:old});
}
function topTrim(f){
  const a=f.x-f.r,b=f.x+f.r;
  B(a-0.08,-0.137,f.low-0.151,b+0.088,0.192,f.low-0.061,ash);
  arch(f.x,-0.071,f.z,f.r+0.024,0.121,0.204,0.096,repairs,false,15,old);
  for(const u of [a,b])B(u-0.029,0.092,f.low,u+0.028,0.181,f.z,white);
  muntins(f,3,2);
}
function southSide(){
  // A walk-width slot between the south wall and the upper bay of 663.
  turn(south,0,1,()=>{
    const upper=[upperLight(4.853,0.943,5.864,7.699,6.768),
      upperLight(8.443,1.088,5.819,7.694,6.762),upperLight(13.452,1.047,5.721,7.61,6.569),
      upperLight(16.352,1.044,5.721,7.61,6.569),upperLight(19.475,1.113,5.746,7.634,6.609)];
    const lower=[cut(4.888,0.876,1.777,3.313,{trim:sash,split:2.729,depth:0.217,room:1.37,drape:'reed'}),
      cut(8.446,0.966,1.79,3.327,{trim:sash,split:2.713,depth:0.217,room:1.327,drape:'closed'}),
      cut(16.373,0.908,1.851,3.599,{trim:sash,depth:0.197,split:2.711,count:2,room:1.385,drape:'slat',use:'study'})];
    wall(0,d,0.061,h,old,[...lower,...upper],6669);
    for(const f of upper)topTrim(f);
    for(const f of lower){
      B(f.x-f.r-0.124,-0.047,f.z,f.x+f.r+0.123,0.092,f.z+0.228,dark);
      drip(f.x-f.r-0.081,f.x+f.r+0.092,0,f.low-0.101,0.115,0.082,stone);
    }
    for(const x of [2.871,11.314]){
      B(x-0.381,-0.119,0.276,x+0.388,0.026,h,old);
      for(const z of [1.432,4.681,7.834])B(x-0.424,-0.167,z,x+0.428,0.017,z+0.095,dark);
    }
    for(const x of [0.331,14.52,d-0.347])pipe(x,0,0.207,h,frame);
    intake(2.262,0,0.729,0.504,0.416,steel);
    intake(12.453,0,0.779,0.791,0.449,steel);
    B(0,-0.039,0.053,d,0.157,0.421,grey);
    drip(0,d,0,0.38,0.12,0.083,base);
    drip(0,d,0,4.76,0.057,0.106,repairs);
    drip(0,d,0,8.434,0.174,0.084,black);
    drip(0,d,-0.067,8.528,0.127,0.132,clad);
  });
  drive(south,0.087,south+0.631,d,0.136,3);
}
function northSide(){
  turn(north,d,3,()=>{
    const top=[upperLight(1.616,1.127,6.209,7.889,7.052),upperLight(4.17,0.947,6.214,7.903,7.008),
      upperLight(7.148,1.014,6.222,7.911,7.033),upperLight(13.167,1.073,6.297,7.933,7.053),
      upperLight(16.731,1.036,6.198,7.834,6.913)];
    wall(0,d,5.678,h,old,top,6674);
    for(const f of top)topTrim(f);
    drip(0,d,0,5.846,0.193,0.149,frame);
    for(const x of [10.513,18.774]){
      B(x-0.333,-0.169,5.871,x+0.348,0.071,h,old);
      B(x-0.39,-0.197,8.289,x+0.393,0.109,8.389,dark);
    }
    pipe(0.311,0,6.177,h,frame);
    pipe(15.819,0,5.896,h,steel);
    B(0,-0.107,8.516,d,0.162,8.679,black);
  });
}
function rear(){
  turn(south,d,2,()=>{
    const w=south-north,a=south-15.625;
    const high=[upperLight(1.193,1.116,5.709,7.734,6.721),
      upperLight(3.471,1.151,5.751,7.774,6.78),upperLight(5.519,1.14,5.719,7.726,6.694),
      upperLight(8.443,0.986,6.153,7.734,6.868),upperLight(10.951,1.161,6.165,7.729,6.88)];
    const pair=entry(a,2.184,0.199,3.096,{trim:frame,count:2,depth:0.214,wood:true,split:2.621});
    const light=cut(1.242,1.15,1.317,3.471,{trim:steel,count:2,split:2.884,depth:0.207,drape:'reed'});
    wall(0,w,0.06,h,old,[pair,light,...high],6678);
    for(const f of high)topTrim(f);
    B(0,-0.087,0.062,a-1.16,0.013,0.434,grey);
    B(a+1.147,-0.081,0.063,6.862,0.016,0.438,grey);
    B(a-1.512,-0.648,0.061,a+1.511,0.224,0.199,cast);
    B(a-1.393,-1.042,3.354,a+1.388,0.182,3.505,steel);
    B(a-1.412,-1.139,3.469,a+1.411,-0.992,3.574,panel);
    for(const x of [a-1.336,a+1.331])line(x,-0.881,3.526,x,-0.063,4.291,0.026,steel);
    downlight(a,-0.591,3.349,3.268,2.583);
    B(a+1.238,-0.056,1.381,a+1.718,0.023,1.728,steel);
    B(a+1.305,-0.084,1.429,a+1.655,-0.031,1.684,cream);
    intake(5.959,0,3.117,1.366,0.751,steel);
    pipe(6.712,0,0.316,h,frame);
    pipe(0.314,0,0.423,h,frame);
    meter(2.108,-0.068,1.291);
    B(7.16,-0.108,5.876,w,0.016,6.055,steel);
    B(-0.116,-0.146,8.486,w+0.039,0.236,8.664,frame);
  });
}
function bins(){
  // Metal containers occupy the eastern notch on the 2024 ortho.
  for(const [x,y,k] of danielsBins){
    turn(x,y,2,()=>{
      B(-0.443,-0.39,0.317,0.444,0.392,1.23,steel);
      B(-0.482,-0.426,1.217,0.485,0.426,1.274,frame);
      for(const t of [-0.21,0.213])B(t-0.208,-0.409,1.269,t+0.21,0.412,1.34,k?panel:clad);
      for(const u of directions){
        for(const v of directions)line(u*0.276,v*0.292,0.269,u*0.366,v*0.292,0.269,0.107,black,7);
        B(u*0.418-0.039,-0.406,0.339,u*0.418+0.038,-0.376,1.194,frame);
      }
      B(-0.29,-0.419,0.724,0.293,-0.398,1.007,bevel);
      for(let i=0;i<3;i++)B(-0.225,-0.428,0.79+i*0.054,i===2?0.066:0.209,-0.411,0.81+i*0.054,black);
    });
  }
}
function street(){
  // The long 2017 wood ramp disappeared before the 2024 leaf-off image.
  // Film 163, 1582.27 s shows the low rail, paired stairs and tree pits.
  for(const [a,b] of [[north,10.48],[16.403,south]]){
    B(a,-1.409,0.071,b,0.027,0.907,stone);
    B(a+0.071,-1.362,0.879,b-0.094,-0.064,0.997,soil);
    B(a,-1.493,0.909,b,-1.321,1.057,ash);
    for(const u of [a,b])B(u-0.091,-1.49,0.901,u+0.093,0.078,1.043,ash);
    for(const z of [0.328,0.628])B(a,-1.427,z,b,-1.384,z+0.026,joint);
    guard(a+0.044,b-0.046,-1.417,1.052,0.512,black,0.174);
    sideGuard(a+0.037,-1.436,1.426,1.041,black,0.538);
    sideGuard(b-0.038,-1.443,1.433,1.049,black,0.538);
    drive(a,-3.186,b,-1.451,0.148,1);
  }
  for(const x of [16.763,18.188,19.632]){
    const y=-2.028;
    line(x,y,0.128,x,y,1.208,0.051,steel,8);
    line(x,y,1.169,x,y,1.217,0.069,zinc,8);
    const point=i=>new V(x+Math.cos(i*Math.PI/9)*0.188,y,0.819+Math.sin(i*Math.PI/9)*0.247);
    for(let j=0;j<18;++j){
      const p=point(j),q=point(j+1);
      line(p.x,p.y,p.z,q.x,q.y,q.z,0.022,zinc,5);
    }
  }
}
export function daniels(){
  group('史巴丹拿道建筑学院石拱门厅 · Daniels Architecture Commons on Spadina');
  turn(166.983,364.538,3,()=>{
    danielsDoors();upperStoreys();southSide();northSide();rear();street();
  });
  group('建筑学院三座山墙与屋面 · Daniels Architecture Commons roof and gables');
  turn(166.983,364.538,3,danielsCrown);
  group('史巴丹拿道六六九号礼堂与工作室 · 669 Spadina chapel and studios');
  turn(166.983,364.538,3,()=>{danielsStudios();bins();});
}
