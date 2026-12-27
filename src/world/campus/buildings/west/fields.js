import { M, B, wall, shop, sub, reveal, masonry, parapet, sign, postSign, stone, chalk, steel, frame,
  black, grille, gravel, rod, group, block } from './details.js';

const brick = new M(0x994e3c,0.0215), blockwork=new M(0xb3ac9f,0.0216);
const mullion = new M(0x36423f,0.33);
export function fields(f,id,i,z,h){
  const w=f.width;
  // The public entrance is between the two glazed diagonal corners.
  // South wall 17 stops at a 0.11 m dogleg, not at the west return.
  if(id===138733){
    f.panel(0,w,z,h,0,gravel);
    if(w>2)grille(f,0.51,w-0.51,z+0.25,h-0.32,0.026,steel,0.155);
    return;
  }
  if(id===138734||id===138737){
    // The two triangular end pieces face College. Carry the glazing
    // out to their actual edge, not the buried diagonal party wall.
    if(w>1)reveal(f,0,w,0.34,h-0.24,{frame:mullion,divisions:3,plane:-0.11,depth:1.38,blind:false});
    f.panel(0,w,z,0.34,0,stone);
    for(let t=0.79;t<h-0.16;t+=1.46)f.ledge(0,w,t,t+0.062,-0.22,0.055,mullion);
    parapet(f,h,frame);
    return;
  }
  if(w<1.13||z>h-1.46){
    f.panel(0,w,z,h,0,brick);
    return;
  }
  if(z>0.1){
    f.panel(0,w,z,h,0,brick);
    if(w>2.1&&h-z>3.4)grille(f,w*0.28,w*0.72,z+0.69,h-1.39,0.031,frame);
    return;
  }
  const n=Math.max(1,Math.round(w/3.87));
  if(id===138736 && i===17){
    const x=f.o.x-369.34;
    const side=(a,b)=>{
      if(b-a<1.1){f.panel(a,b,z,4.27,0,blockwork);return}
      f.panel(a,b,z,0.72,0,blockwork);
      f.panel(a,b,3.37,4.27,0,blockwork);
      f.panel(a,a+0.43,0.72,3.37,0,blockwork);
      f.panel(b-0.43,b,0.72,3.37,0,blockwork);
      reveal(f,a+0.43,b-0.43,0.72,3.37,{frame:mullion,transom:0.768,divisions:Math.max(1,Math.round((b-a)/1.58))});
    };
    side(0,x-2.89);side(x+2.89,w);
    for(const k of [-1,1]){
      const a=x+k*1.252;
      shop(sub(f,a-1.032,a+1.032,-0.18),0.278,3.393,[1.032],mullion);
      f.ledge(a-1.265,a-1.032,z,3.48,-0.46,0.14,blockwork);
      f.ledge(a+1.032,a+1.265,z,3.48,-0.46,0.14,blockwork);
      f.ledge(x+k*2.67-0.235,x+k*2.67+0.235,z,3.48,-0.43,0.21,blockwork);
    }
    f.ledge(x-2.91,x+2.91,3.39,4.27,-0.56,0.112,blockwork);
    // Deep steel roof, open rib ends and a central H section.
    f.ledge(x-3.14,x+3.14,4.02,4.16,-0.08,4.62,frame);
    f.ledge(x-3.21,x+3.21,4.16,4.212,-0.13,4.69,steel);
    for(let j=-4;j<=4;j++){
      const u=x+j*0.734;
      f.ledge(u-0.037,u+0.037,3.806,4.02,0,4.61,black);
      f.ledge(u-0.108,u+0.108,3.79,3.83,0,4.62,frame);
    }
    f.ledge(x-0.137,x+0.137,3.53,3.81,-0.05,4.46,frame);
    f.ledge(x-0.066,x+0.066,0.249,3.57,2.95,3.31,black);
    for(const d of [2.94,3.29])f.ledge(x-0.189,x+0.189,0.248,3.56,d,d+0.063,frame);
  }else if(id===138735){
    f.panel(0,w,z,4.31,0,blockwork);
    if(w>2.5)grille(f,0.64,w-0.64,0.91,3.06,0.131,mullion,0.109);
  }else masonry(f,z,4.27,[],blockwork,stone,1,n,0.695,mullion);
  f.ledge(0,w,4.27,4.51,-0.09,0.159,stone);
  masonry(f,4.51,h,[],brick,blockwork,id===138735?2:3,n,0.458,mullion);
  parapet(f,h,frame);
}

export function fieldsSite(){
  group('222 College / Fields entrance and garden walls');
  const f=wall(379.43,-366.79,367.08,-366.68);
  const x=379.43-369.34;
  f.ledge(x-3.78,x+3.79,0.045,0.28,-0.43,4.73,stone);
  f.ledge(x-3.82,x+3.83,0.051,0.218,4.73,5.18,stone);
  for(let j=0;j<5;j++)f.ledge(x-2.649,x+2.65,0.065,0.166,5.18+1.689*j,6.85+1.689*j,stone);
  f.ledge(x+2.71,x+3.17,0.073,0.529,4.67,10.85,blockwork);
  f.ledge(x+2.64,x+3.24,0.528,0.595,4.621,10.92,chalk);
  block(366.12,-377.48,366.63,-371.37);
  block(369.21,-370.02,369.52,-369.62);
  postSign(f,x-3.16,10.8,'FIELDS INSTITUTE','222 COLLEGE STREET');
  block(371.95,-377.63,373.14,-377.43);
}
