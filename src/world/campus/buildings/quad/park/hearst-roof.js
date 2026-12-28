// The 2024 and 2025 roofs show one low southern plant house, an
// independently screened north equipment rack and a ladder to the cap.
import { M,B,v,Z,faces,plate,quad,rod,metal,aluminium } from '../../park-east/common.js';
import { joint,pale,satin,carbon,deep,nickel,roof } from './mac-stone.js';
const felt=new M(0xbdb6ab,.0219),white=new M(0xd8d5cb,.0219),
  fins=new M(0x646764,.41),steel=new M(0x878c8f,.51),seal=new M(0x474944,.33);
export const hearstDeck=43.878;
function motor(x,y,z,flipped=false){
  const mid=v(x,y,z),c=mid.add(Z.scale(.981));
  B(x-.913,y-.445,z,x+.911,y+.454,z+.931,steel);
  B(x-.947,y-.476,z+.922,x+.947,y+.472,z+.986,satin);
  for(const b of [y-.46,y+.455]){
    for(let u=.197;u<.886;u+=.093)B(x-.81,b-.01,z+u,x+.836,b+.019,z+u+.048,fins);
  }
  for(const s of [-1,1]){
    const p=c.add(v(s*.429,0,0));
    rod(p,p.add(Z.scale(.079)),.377,seal,13);
    rod(p.add(Z.scale(.079)),p.add(Z.scale(.127)),.072,steel,8);
    for(let j=0;j<8;j++){
      const t=(j+(flipped ? .5 : 0))*Math.PI/4;
      const at=(r,a,h)=>p.add(v(r*Math.cos(a),r*Math.sin(a),h));
      quad(at(.064,t,.09),at(.348,t+.179,.086),at(.334,t+.508,.117),at(.077,t+.46,.094),fins);
    }
  }
}
function bank(z){
  B(1277.339,-31.49,z,1285.039,-16.908,z+.145,roof);
  for(const x of [1277.689,1279.391,1282.028,1284.561]){
    B(x-.115,-31.143,z+.089,x+.112,-17.128,z+.573,nickel);
    for(const y of [-30.996,-25.776,-21.103,-17.192])B(x-.245,y-.31,z,x+.243,y+.303,z+.211,seal);
  }
  for(let k=0;k<13;k++){
    const y=-30.449+k*1.017;
    B(1277.458,y-.06,z+.466,1284.876,y+.074,z+.587,aluminium);
    if(k>=3&&k<=7)motor(1280.478,y,z+.557,k===4);
    if(k>=9)motor(1280.48,y,z+.557);
  }
  B(1278.746,-22.167,z+.557,1282.446,-19.761,z+1.576,steel);
  for(let y=-21.964;y< -19.819;y+=.173)B(1278.721,y,z+1.573,1282.495,y+.063,z+1.614,satin);
  B(1278.119,-18.946,z+.58,1279.268,-17.275,z+1.468,nickel);
  B(1281.841,-18.947,z+.58,1283.859,-17.261,z+1.557,pale);
  for(const y of [-17.482,-24.174,-30.511]) {
    for(const h of [z+.811,z+1.196]){
      rod(v(1277.691,y,h),v(1279.39,y,h),.047,seal,8);
      rod(v(1281.544,y,h),v(1284.636,y,h),.047,seal,8);
    }
  }
  for(const x of [1277.518,1284.726]){
    for(let y=-30.771;y< -17.053;y+=1.331)rod(v(x,y,z+.512),v(x,y,z+1.537),.028,metal,6);
    for(const h of [z+.948,z+1.512])rod(v(x,-30.931,h),v(x,-17.194,h),.027,metal,7);
  }
}
function house(z){
  const h=46.794;
  const p=[[1275.588,-61.984],[1275.428,-49.312],[1288.145,-49.177],[1288.308,-61.876]];
  plate(p,h,white);
  faces(p,(f,i)=>{
    const w=f.width;
    f.panel(0,w,z,h,-.063,carbon);
    for(let j=0;j<9;j++){
      const x=.099+(w-.222)*j/8;
      f.ledge(x-.043,x+.043,z,h,-.126,.078,nickel);
    }
    for(let b=z+.331;b<h-.36;b+=.144){
      f.panel(0,w,b,b+.089,.011,fins);
      f.panel(0,w,b+.082,b+.103,.017,satin);
    }
    f.ledge(0,w,z-.048,z+.318,-.13,.071,joint);
    f.ledge(0,w,h-.317,h+.136,-.268,.111,steel);
    f.ledge(-.021,w+.026,h+.119,h+.195,-.308,.148,satin);
    if(i!==3)return;
    const x=5.093;
    f.ledge(x-1.24,x+1.24,z,h-.27,-.182,.142,seal);
    for(const u of [x-.512,x+.512]) {
      f.ledge(u-.473,u+.473,z+.062,z+2.331,.117,.183,steel);
      for(let j=0;j<11;j++)f.panel(u-.357,u+.348,z+.186+j*.082,z+.229+j*.082,.197,deep);
      f.ledge(u+.297,u+.349,z+.996,z+1.156,.166,.236,aluminium);
    }
  });
  for(let y=-61.267;y< -49.45;y+=1.21)B(1275.971,y,h-.021,1287.761,y+.021,h+.014,felt);
  B(1283.118,-53.028,h,1284.162,-51.919,h+.162,steel);
  B(1283.131,-53.013,h+.152,1284.139,-51.96,h+.211,satin);
  const y=-63.253;
  B(1282.641,y-1.514,z,1284.664,y+1.216,z+.222,roof);
  for(let i=0;i<6;i++)B(1282.619,y-1.757+i*.471,z+.149,1284.694,y-1.346+i*.471,z+.235,white);
  for(const x of [1283.118,1283.946]){
    rod(v(x,y+1.164,z+.189),v(x,y+1.164,h+.983),.044,satin,7);
    rod(v(x,y+1.164,h+.931),v(x,y+1.68,h+.931),.047,steel,7);
    rod(v(x,y+1.68,h+.947),v(x,y+1.68,h),.036,steel,6);
  }
  for(let t=z+.315;t<h;t+=.31)rod(v(1283.113,y+1.164,t),v(1283.94,y+1.164,t),.031,aluminium,7);
}
export function hearstPlant(plan){
  const z=hearstDeck;
  plate(plan,z,white);
  house(z);
  bank(z);
  faces(plan,(f,i)=>{
    const w=f.width,n=i%2?9:24;
    for(let j=0;j<n;j++){
      const x=3.21+j*(w-6.47)/(n-1);
      const l=j===Math.floor(n/2)||j===Math.floor(n/2)-1;
      f.ledge(x-.182,x+.194,z-.023,z+.099,-3.24,-2.837,felt);
      for(const d of l?[-.534,0,.534]:[0]){
        const b=f.at(x,z,-3.044+d);
        rod(b,b.add(Z.scale(.249)),.078,deep,7);
        rod(b.add(Z.scale(.226)),b.add(Z.scale(.329)),.137,satin,7);
      }
    }
    for(let a=1.071;a<w-.476;a+=1.191)f.ledge(a,a+.026,z-.011,z+.016,-2.801,-.37,felt);
  });
}
