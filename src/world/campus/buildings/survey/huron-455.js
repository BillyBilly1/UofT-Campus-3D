// Former Academy of Medicine / Osler Hall, 455 Huron. West Annex
// Heritage Project, p.129. South vestibule is a separate measured ring.
import { osler } from '../../../../simulation/campus/huron-455.js';
import { M, B, metal, ash, zinc, door, letters, rod, v, reveal } from '../park-east/common.js';
import { condenser } from './lab-fittings.js';
const clay=new M(0x844639,.0215),dark=new M(0x643730,.0215);
const white=new M(0xe1e1d9,.356), limestone=new M(0xd1c6b5,.0216);
const notice=new M(0x2f4248,.36);
function returnLight(f,l,r,z,t){
  reveal(f,l,r,z,t,{frame:white,depth:1.754,divisions:3,plane:-.141,transom:.439,tint:0x46454a});
  for(const j of [l,r])f.ledge(j-.075,j+.075,z-.094,t+.104,-.082,.12,limestone);
  f.ledge(l-.132,r+.132,z-.137,z+.025,-.082,.22,ash);
  f.ledge(l-.094,r+.094,t-.033,t+.17,-.083,.121,limestone);
}
export function oslerHall(f,z,h,pts,id){
  const w=f.width,west=f.n.x<-.9;
  const small=id===359875;
  if(west&&small){
    const c=w*.5,l=c-.998,r=c+.998,b=osler.grade+4*osler.step;
    f.panel(0,l,z,h,0,clay);f.panel(r,w,z,h,0,clay);
    f.panel(l,r,z,b,0,ash); f.panel(l,r,3.828,h,0,dark);
    door(f,c,b,3.828,.998,white);
    for(const x of [l+.055,c,r-.055]){
      f.ledge(x-.055,x+.055,b,3.832,-.24,-.087,white);
    }
    for(const x of [c-.482,c+.482])f.ledge(x-.386,x+.386,b+.035,b+.726,-.263,-.106,white);
    letters(f,'455',c-.485,2.153,.416,.218,-.106,white);
    f.ledge(-.161,w+.142,3.854,4.202,-.252,1.508,limestone);
    f.ledge(-.204,w+.193,4.185,4.308,-.254,1.574,metal);
    f.ledge(.124,w-.124,4.301,8.372,-.028,.084,clay);
    f.ledge(-.014,w+.046,b-.796,b,-.075,osler.landing,ash);
    for(let i=0;i<3;i++){
      const d=osler.landing+i*osler.run;
      f.ledge(-.014,w+.046,.025,b-(i+1)*osler.step,d,d+osler.run,limestone);
    }
    for(const x of [.135,w-.135]){
      for(const d of [.183,1.101,1.923]){
        const y=d>1.3?b-3*osler.step:b;
        rod(f.at(x,y,d),f.at(x,y+.879,d),.028,metal,7);
      }
      rod(f.at(x,b+.879,.183),f.at(x,b+.879,1.101),.031,metal,8);
      rod(f.at(x,b+.879,1.101),f.at(x,b+.417,1.923),.031,metal,8);
    }
  } else if(small || f.n.x>.9){
    f.panel(0,w,z,h,0,clay);
  } else {
    const axes=west?[3.499,5.877,8.255,10.633,13.011]:f.n.y>.9?[2.632,5.046,7.46,13.747,16.161,18.575,21.812]:[2.247,5.074,8.063,12.87,15.682];
    for(let i=0;i<2;i++){
      const a=i?4.458:z,b=i?h:4.458,lo=i?5.234:1.425,hi=i?7.738:3.69;
      let prev=0;
      for(const x of axes){
        const l=x-.842,r=x+.842;
        f.panel(prev,l,a,b,0,clay);f.panel(l,r,a,lo,0,clay);f.panel(l,r,hi,b,0,clay);
        returnLight(f,l,r,lo,hi);
        prev=r;
      }
      f.panel(prev,w,a,b,0,clay);
    }
    f.ledge(0,w,z,.628,-.069,.056,ash);
    if(west){
      f.ledge(.342,2.195,1.208,2.429,-.046,.157,notice);
      for(const x of [.369,2.166])f.ledge(x-.036,x+.036,1.207,2.462,.112,.182,white);
      letters(f,'NEW HOPE',1.257,1.916,1.397,.205,.17,white);
      for(let i=0;i<3;i++)f.ledge(.656,1.946,1.687-.129*i,1.709-.129*i,.157,.174,limestone);
    }
  }
  f.ledge(0,w,h-.354,h+.051,-.119,.033,dark);
  f.ledge(-.026,w+.026,h+.051,h+.155,-.212,.127,zinc);
}
export function oslerRoof(){
  condenser(351.61,687.86,9.24,1,1);
  for(const [x,y]of [[335.87,695.43],[348.34,687.78],[353.71,690.15]]){
    B(x-.239,y-.239,9.24,x+.239,y+.239,9.35,zinc);
    rod(v(x,y,9.348),v(x,y,9.881),.132,metal,9);
    rod(v(x,y,9.841),v(x,y,9.94),.192,zinc,9);
  }
}
