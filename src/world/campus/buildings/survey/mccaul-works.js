// The front of the 1912 factory retains five unequal tiers. City solids
// 141207 and 141208 overlap 141210. The surveyed eastern door came from
// the older perimeter and retains its station on the coincident new one.
import { M, B, v, rod, pole, letters, metal, ash, bronze, zinc, pale, aluminium, lamp } from '../park-east/common.js';
import { entrances } from '../trail-doors.js';
import { opening, hallDoor, labLight, condenser, duct, porcelain, vent } from './lab-fittings.js';

const tile=new M(0xb05442,0.0215), returnBrick=new M(0x9a4839,0.0215);
const lintel=new M(0x957b65,0.0216), sand=new M(0xc1a781,0.0216);
const sign=new M(0x1c3951,0.19), safety=new M(0xf1b31c,0.32);
const storeys=[
  [3.726,6.564,4.18,6.161],
  [6.564,9.479,7.021,9.068],
  [9.479,12.381,9.916,11.979],
  [12.381,15.67,12.831,14.947],
];

function steelLight(f,l,r,lo,hi,n,air=-1){
  labLight(f,l,r,lo,hi,n,1,aluminium,1.63);
  f.ledge(l,r,lo+0.433,lo+0.486,-0.188,-0.097,pale);
  for(let i=0;i<n;i++){
    const x=l+(i+0.5)*(r-l)/n;
    f.ledge(x-0.026,x+0.026,lo,lo+0.434,-0.165,-0.088,aluminium);
    if(air===i){
      f.ledge(x-0.336,x+0.336,lo+0.005,lo+0.458,-0.21,0.422,pale);
      f.panel(x-0.273,x+0.273,lo+0.058,lo+0.39,0.427,metal);
      for(let j=0;j<13;j++) {
        const a=x-0.239+0.04*j;
        f.ledge(a,a+0.013,lo+0.048,lo+0.408,0.421,0.455,zinc);
      }
      for(const k of [-1,1])rod(f.at(x+k*0.204,lo-0.281,0.026),f.at(x+k*0.204,lo,0.413),0.024,metal,5);
    }
  }
  f.ledge(l-0.071,r+0.071,lo-0.114,lo-0.04,-0.088,0.118,lintel);
  f.ledge(l-0.071,r+0.071,hi,hi+0.132,-0.069,0.068,lintel);
}

function warehouseFront(f,h){
  const w=f.width,station=entrances.find(row=>row[0]===141207)[3], x=w-station;
  // Front runs north to south. 4.55 m from the south return is the old
  // loading entry. The narrower glazed doorway in the centre is independent.
  const bays=[[0,9.72,1.91,8.61,3],[9.72,17.981,10.278,17.291,4],[17.981,w,x-0.897,x+0.897,1]];
  for(const [i,[a,b,l,r,n]] of bays.entries()){
    for(const [j,[base,top,lo,hi]] of storeys.entries()){
      opening(f,a,b,base,top,l,r,lo,hi,tile);
      if(j===0){
        for(let k=0;k<n;k++){
          const p=l+(r-l)*k/n, q=l+(r-l)*(k+1)/n;
          f.panel(p,p+0.183,lo,hi,0.026,sand);
          steelLight(f,p+0.183,q-0.183,lo,hi,1,k===0&&i===2?0:-1);
          f.panel(q-0.183,q,lo,hi,0.026,sand);
        }
      }else steelLight(f,l,r,lo,hi,n,j===3||j===1&&i===1 ? Math.min(n-1,i+1):-1);
    }
    if(i===2){
      opening(f,a,b,-0.12,3.726,x-1.277,x+1.277,0.158,3.164,tile);
      hallDoor(f,x,0.158,3.164,1.277);
      f.ledge(x-1.447,x+1.447,3.164,3.627,-0.186,0.159,sand);
      letters(f,'256',x,3.277,0.508,0.224,0.177,metal);
    }else{
      opening(f,a,b,-0.12,3.726,l,r,0.164,3.037,tile);
      if(i===0)labLight(f,l,r,0.164,3.037,3,1,bronze,2.08);
      else{
        hallDoor(f,l+1.146,0.164,3.037,1.146);
        f.panel(l+2.292,l+2.713,0.164,3.037,0,tile);
        labLight(f,l+2.713,r,0.164,3.037,2,1,metal,2.253);
        f.ledge(l+0.364,l+1.948,2.858,2.922,-1.634,-1.073,lamp);
      }
      f.ledge(l-0.052,r+0.052,3.027,3.371,-0.177,0.096,metal);
      for(let j=0;j<4;j++)f.ledge(l,r,3.039+j*0.083,3.063+j*0.083,0.081,0.144,bronze);
    }
  }
  for(const x of [0.38,w-0.4]){
    f.ledge(x-0.077,x+0.077,0.14,2.912,-0.024,0.137,safety);
    rod(f.at(x,0.13,0.46),f.at(x,1.05,0.46),0.093,safety,9);
  }
  rod(f.at(w-1.14,3.728,0.092),f.at(w-1.14,16.417,0.199),0.052,aluminium,7);
  for(const x of [0.978,1.326])rod(f.at(x,0.183,0.208),f.at(x,1.377,0.208),0.054,zinc,6);
  f.ledge(0.86,1.481,1.075,1.483,-0.023,0.271,zinc);
  f.ledge(1.018,1.394,1.939,2.119,0.002,0.037,sign);
  letters(f,'FDC',1.206,1.972,0.292,0.097,0.044,pale);
}

export function mccaulWorks(f,z,h,points,id){
  if(id===141207 || id===141208)return;
  const w=f.width;
  if(id===141209){
    f.panel(0,w,15.67,h,0,returnBrick);
    if(f.n.x< -0.98)vent(f,0.91,w-0.881,16.97,18.51);
  }else if(f.n.x>0.99&&w>23){
    warehouseFront(f,h);
  }else if(w>24){
    const south=f.n.y<0,n=south?5:6;
    for(let i=0;i<n;i++){
      const a=i*w/n,b=(i+1)*w/n,l=a+0.475,r=b-0.475;
      for(const [j,[base,top,lo,hi]] of storeys.entries()){
        const low=south?lo+0.398:lo;
        opening(f,a,b,base,top,l,r,low,hi,returnBrick);
        steelLight(f,l,r,low,hi,south?4:3,j===2&&i%3===0?1:-1);
        if(south)f.ledge(a,b,base,base+0.171,-0.05,0.083,sand);
      }
      if(i===n-1){
        opening(f,a,b,z,3.726,l,r,0.163,3.165,returnBrick);
        for(let j=0;j<18;j++)f.ledge(l,r,0.163+j*0.167,0.331+j*0.167,-0.21,-0.164,zinc);
      }else{
        opening(f,a,b,z,3.726,l,r,1.669,3.098,returnBrick);
        labLight(f,l,r,1.669,3.098,5,2,metal);
      }
    }
    for(const x of [0.237,w-0.237])rod(f.at(x,0.217,0.13),f.at(x,h,0.13),0.077,zinc,7);
  }else{
    f.panel(0,w,z,h,0,returnBrick);
    if(w>10) {
      for(let j=0;j<5;j++)vent(f,1.068,3.25,1.769+j*2.86,2.867+j*2.86);
      for(const x of [0.316,w-0.382])f.ledge(x-0.089,x+0.091,z,h,-0.031,0.117,lintel);
    }
    if(w>2.39)f.ledge(0,w,0.118,0.338,-0.08,0.089,ash);
  }
  f.ledge(0,w,h-0.197,h-0.057,-0.146,0.09,lintel);
  f.ledge(-0.046,w+0.046,h-0.057,h+0.067,-0.315,0.149,zinc);
}

export function worksPlant(){
  const h=15.67;
  for(let x=646.4;x<683.2;x+=1.317)B(x,-473.44,h+0.006,x+0.024,-459.68,h+0.033,porcelain);
  for(const [x,y,n,m] of [[654.485,-462.964,2,1],[660.45,-461.28,2,1],[664.97,-463.06,1,1],[668.05,-462.81,1,1]])condenser(x,y,h,n,m);
  for(const [x,y,u,b] of [[652.97,-463.74,664.13,-463.74],[661.82,-463.64,661.82,-458.62],[662.29,-458.41,678.51,-458.41],[678.41,-463.09,678.41,-458.41]])duct(x,y,u,b,h+0.26,0.733);
  B(648.38,-463.71,h-0.025,651.383,-460.43,h+1.167,zinc);
  B(648.23,-463.84,h+1.166,651.51,-460.31,h+1.323,pale);
  for(const x of [655.89,656.567,668.044]){
    pole(x,-457.21,h-0.02,h+1.45,0.144,zinc,8);
    pole(x,-457.21,h+1.41,h+1.492,0.209,aluminium,8);
  }
}
