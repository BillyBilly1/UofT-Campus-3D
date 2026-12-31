// Joinery and rooftop plant shared by the College engineering laboratories.
// All coordinates are metres on the clockwise survey Front. No facade instances.
import { M, B, v, rod, pole, quad, reveal, metal, zinc, bronze, pale, ash, lamp, door, aluminium } from '../park-east/common.js';

export const membrane = new M(0x696565, 0.17), porcelain = new M(0xdeddd5, 0.29);
const cabinet = new M(0x757e7d, 0.33), dark = new M(0x2a3435, 0.22);
const oak = new M(0x926646, 0.18), wall = new M(0x565956, 0.13);

// Strip of masonry with an actual through-opening and an enclosed recess.
export function opening(f, a, b, z, h, l, r, low, high, skin) {
  f.panel(a, l, z, h, 0, skin);
  f.panel(r, b, z, h, 0, skin);
  f.panel(l, r, z, low, 0, skin);
  f.panel(l, r, high, h, 0, skin);
}

export function labLight(f, l, r, lo, hi, columns, rows, frame=metal, room=1.74) {
  const w=r-l, h=hi-lo;
  reveal(f,l,r,lo,hi,{ depth:room, divisions:columns, plane:-0.18, frame, tint:0x414d50, sill:false });
  const pitch=w/columns;
  // Steel sash, head and weather seal. Preserve the reveal at the jamb.
  for(let i=0;i<=columns;i++){
    const x=l+pitch*i, e=i===0||i===columns ? 0.034 : 0.019;
    f.ledge(x-e,x+e,lo,hi,-0.189,-0.108,frame);
  }
  for(let j=0;j<=rows;j++) {
    const y=lo+(hi-lo)*j/rows;
    f.ledge(l,r,y-0.023,y+0.023,-0.185,-0.099,frame);
  }
  f.ledge(l-0.04,r+0.04,lo-0.07,lo-0.012,-0.221,0.072,zinc);
  if(room<1.2 || w<0.92 || h<1.1)return;
  const key=Math.floor(f.at(l,lo).x+Math.abs(f.at(r,lo).y)*3+lo*7);
  const c=(l+r)/2;
  // Back wall cabinet, recessed light, laboratory bench and books, behind glass.
  f.ledge(l+0.062,r-0.062,lo+0.014,lo+0.21,-room-0.163,-room+0.36,cabinet);
  f.ledge(l+0.041,r-0.041,lo+0.21,lo+0.257,-room-0.178,-room+0.43,oak);
  if(key%3) {
    const x=c+(key%2 ? -1:1)*w*0.18;
    f.ledge(x-0.044,x+0.044,lo+0.25,lo+0.52,-room+0.131,-room+0.22,metal);
    f.ledge(x-0.28,x+0.28,lo+0.38,lo+0.73,-room+0.214,-room+0.312,wall);
    f.panel(x-0.25,x+0.25,lo+0.409,lo+0.697,-room+0.314,dark);
  } else {
    for(let i=0;i<Math.min(6,Math.floor(w/0.13));i++){
      const x=l+0.14+i*0.105;
      f.ledge(x,x+0.094,lo+0.257,lo+0.52+(i%3)*0.044,-room+0.071,-room+0.27,[ash,bronze,oak,metal][i%4]);
    }
  }
  f.ledge(c-w*0.22,c+w*0.22,hi-0.104,hi-0.036,-room+0.21,-room+0.44,key%5===1 ? lamp : pale);
}

export function hallDoor(f,x,z,t,r) {
  door(f,x,z,t,r,metal);
  for(const k of [-1,1]){
    const u=x+k*r*0.5;
    f.ledge(u-r*0.45,u+r*0.45,0.29,0.393,-0.272,-0.185,aluminium);
    f.ledge(u-r*0.41,u+r*0.41,1.057,1.103,-0.212,-0.143,metal);
  }
  f.ledge(x-r-0.06,x+r+0.06,t-0.098,t+0.018,-0.29,0.096,bronze);
  for(const u of [x-r*0.39,x+r*0.39]){
    f.ledge(u-0.18,u+0.18,t-0.59,t-0.53,-2.22,-1.83,lamp);
  }
}

export function vent(f,a,b,z,h) {
  f.panel(a,b,z,h,0.022,dark);
  const n=Math.max(2,Math.ceil((h-z)/0.139));
  for(let j=0;j<n;j++){
    const y=z+(h-z)*j/n;
    quad(f.at(b,y,0.119),f.at(a,y,0.119),f.at(a,y+0.084,0.032),f.at(b,y+0.084,0.032),zinc);
  }
  for(const x of [a,b])f.ledge(x-0.049,x+0.049,z-0.04,h+0.052,-0.01,0.15,aluminium);
  for(const y of [z,h])f.ledge(a,b,y-0.04,y+0.04,-0.01,0.13,aluminium);
}

export function condenser(x,y,z,n,m) {
  const r=x+n*1.04,t=y+m*1.04;
  B(x-0.094,y-0.094,z-0.025,r+0.094,t+0.094,z+0.168,metal);
  B(x,y,z+0.168,r,t,z+1.13,aluminium);
  for(const yy of [y,t]){
    B(x+0.082,yy-0.025,z+0.28,r-0.082,yy+0.025,z+1.02,dark);
    for(let j=0;j<7;j++){
      const h=z+0.323+j*0.097;
      B(x+0.067,yy-0.049,h,r-0.067,yy+0.049,h+0.036,zinc);
    }
  }
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    const u=x+(i+0.5)*1.04,w=y+(j+0.5)*1.04;
    B(u-0.505,w-0.505,z+1.128,u+0.505,w+0.505,z+1.222,porcelain);
    pole(u,w,z+1.221,z+1.241,0.448,dark,18);
    const point=(a,d,h)=>v(u+Math.cos(a)*d,w+Math.sin(a)*d,z+h);
    for(let k=0;k<7;k++){
      const a=k*Math.PI*2/7;
      quad(point(a,0.061,1.26),point(a+0.08,0.41,1.25),point(a+0.62,0.37,1.32),point(a+0.42,0.08,1.323),zinc);
      rod(point(a,0.08,1.35),point(a,0.43,1.35),0.012,metal,4);
    }
    pole(u,w,z+1.25,z+1.382,0.092,aluminium,8);
  }
}

export function duct(x,y,u,b,z,width=0.52) {
  const w=width/2,along=Math.abs(u-x)>Math.abs(b-y);
  B(x-w,y-w,z,u+w,b+w,z+width,zinc);
  const n=Math.ceil(Math.hypot(u-x,b-y)/1.21);
  for(let k=0;k<=n;k++){
    const i=x+(u-x)*k/n,j=y+(b-y)*k/n,a=along?0.028:w+0.032,c=along?w+0.032:0.028;
    B(i-a,j-c,z-0.029,i+a,j+c,z+width+0.032,porcelain);
    if(k%2===0)B(i-0.105,j-0.105,z-0.301,i+0.105,j+0.105,z,metal);
  }
}
