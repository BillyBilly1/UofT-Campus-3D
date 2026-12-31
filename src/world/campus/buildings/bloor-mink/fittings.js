// Local +X follows the street as seen from the sidewalk. +Y is into the room.
// Only construction details (mullions, entrance hardware, fittings) repeat.
import {
  B, M, X, Y, Z, v, pair, panel, face, quad, rod, glazing, door, inscription, emitter, place,
  brass, ash, zinc, cream, lamp, oak, charcoal, lead, iron, pale, bronze, stone, lights,
} from '../charles/parts.js';
export * from '../charles/parts.js';
export const snow=new M(0xeeeae2,.32), black=new M(0x17191b,.37), cobalt=new M(0x0d3763,.3),
  ruby=new M(0xb21228,.28), glowing=new M(0xfff6e6,1.58), copper=new M(0xc58450,.45),
  buff=new M(0xcfbfb0,.0212), sand=new M(0xb2a492,.0214), smoke=new M(0x58626a,.4);
const paints=[snow,ruby,bronze,cobalt,cream,new M(0x417869,.28),copper,ash];
export function sign(text,x,y,z,w,h,m=glowing,italic=0) {
  inscription(text,x-w*.5,y,z,w,h,m,italic);
}
export function fascia(a,b,z,h,mat,txt='',text=glowing,depth=.22,height=.46,width=1) {
  B(a,-depth,z,b,.19,h,mat);
  if(txt)sign(txt,(a+b)*.5,-depth-.023,(z+h-height)*.5,Math.min((b-a)*.86,txt.length*width*height*.94),height,text);
}
// Projections and small clips extend beyond the face. The ceiling, returns and back wall
// stay behind the glass, leaving room for real islands, counters or hanging garments.
export function vitrine(a,b,h,bays,entry=-1,frame=iron,depth=5.6,wall=buff,floor=.179,off=.14,openCorner=0) {
  const dx=(b-a)/bays, d=off+depth;
  const side=new M(0x9b8977,.0214);
  B(a,off-.13,floor-.087,b,d,floor+.012,pale);
  B(a,off,h-.16,b,d,h,cream);
  for(const x of [a,b]){
    if (!(openCorner & (x===a ? 1 : 2))) face(v(x,off,floor),Y.scale(depth),Z.scale(h-floor),side);
    B(x-.066,off-.18,floor,x+.066,off+.087,h,frame);
  }
  panel(a,b,d,floor,h,wall);
  B(a,d-.14,floor,b,d,floor+.14,lead);
  for(let j=0;j<bays;j++){
    const l=a+j*dx,r=l+dx,x=(l+r)/2;
    if(j===entry||entry?.includes?.(j)){
      const z=Math.min(2.79,h-floor-.16);
      for(const i of [l,r]) {
        B(i-.048,off-.104,floor,i+.048,off+.732,floor+z+.074,frame);
        B(i-.037,off-.127,floor+.089,i+.037,off-.098,floor+z+.048,zinc);
      }
      B(l,off-.052,floor+z,r,off+.789,floor+z+.093,frame);
      door(x,off+.68,floor+.014,Math.min(2.76,dx-.077),z,frame);
      if(dx>2.84)for(const s of pair)panel(x+(s<0?-dx/2:1.38),x+(s<0?-1.38:dx/2),off+.683,floor,floor+z,glazing());
      panel(l,r,off,floor+z+.09,h-.16,glazing());
      B(l+.1,off+.92,floor+.012,r-.1,off+1.69,floor+.027,charcoal);
      for(let i=0;i<3;i++)panel(x+.293,x+.527,off+.618,floor+1.24+.067*i,floor+1.26+.067*i,snow);
    }else{
      panel(l,r,off,floor+.13,h-.16,glazing());
      B(l,off-.14,floor,r,off+.17,floor+.14,frame);
      for(const p of [l+.12,r-.12])for(const z of [floor+.24,h-.36])
        B(p-.028,off-.038,z-.029,p+.028,off+.016,z+.031,zinc);
    }
    if(j)B(l-.033,off-.098,floor,l+.033,off+.109,h,frame);
    B(l+.19,off+.56,h-.218,r-.19,off+.65,h-.153,lamp);
    for(const t of [.33,.74]) {
      const y=off+depth*t;
      B(l+.19,y,h-.222,r-.19,y+.065,h-.154,glowing);
    }
    if((j&3)===0)emitter(v(x,off+1.32,h-.42),Math.min(8,h+2),54,0xffdab3,2);
  }
  B(a,off-.1,h-.161,b,off+.24,h-.041,frame);
}
export function shade(a,b,z,h,d,mat=black){
  face(v(a,-d,z),X.scale(b-a),v(0,d,h),mat);
  B(a,-d-.026,z-.12,b,-d+.035,z,mat);
  for(const x of [a+.18,b-.18]) {
    rod(v(x,-.05,z+h+.54),v(x,-d+.034,z+.026),.02,zinc,5);
    B(x-.043,-.104,z+h+.43,x+.043,.21,z+h+.63,iron);
  }
}
export function subway(x,y,z) {
  // Red winged escutcheon, cream edge, forked pylon.
  B(x-.064,y+.081,z+.2,x+.064,.094,z+.286,iron);
  for(const s of pair)place(v(x,y,z),X.scale(s),()=>{
    const edge=[[0,-.35],[.29,-.19],[.7,-.09],[.87,.165],[.33,.145],[.36,.36],[0,.36]];
    for(const d of pair) for(const k of [1,.88]){
      const pts=edge.map(([u,t])=>v(u*k*d,-.046/k,t*k));
      for(let j=1;j<pts.length;j++){
        quad(v(0,-.046/k,0),pts[j-1],pts[j],pts[j],k===1?snow:ruby);
        if(k===1)quad(pts[j-1],pts[j],pts[j].add(Y.scale(.047)),pts[j-1].add(Y.scale(.047)),iron);
      }
    }
    sign('TTC',0,-.063,-.08,.53,.232,snow);
  });
}
export function blade(x,z,text,width=.81,mat=black,ink=glowing) {
  B(x-.037,-width-.36,z-.5,x+.037,.09,z+.5,mat);
  for(const s of pair) place(v(x,-(width+.36)/2,z),Y.scale(s),()=>sign(text,0,-.052,-.116,width,.244,ink));
}
export function rail(x,y,w,m=brass,base=.19){
  for(const a of [x-w*.48,x+w*.48]){
    B(a-.03,y-.032,base,a+.03,y+.032,base+1.71,m);
    B(a-.06,y-.24,base,a+.06,y+.24,base+.059,m);
  }
  B(x-w*.5,y-.034,base+1.67,x+w*.5,y+.034,base+1.727,m);
  for(let i=0;i<9;i++) {
    const t=x+(i-4)*w*.095, d=y+(i%3)*.024, h=base+1.52;
    rod(v(t,d,h+.19),v(t,d,h),.013,brass,4);
    const fabric=paints[(i+Math.floor(x*17+9))%8],u=h-.72-(i%3)*.125;
    for(const s of pair) {
      quad(v(t,d,h),v(t,d+s*.26,h-.126),v(t+.042,d+s*.28,u),v(t+.042,d,u),fabric);
      quad(v(t,d+s*.26,h-.126),v(t+.078,d+s*.246,h-.143),v(t+.092,d+s*.294,u),v(t+.042,d+s*.28,u),fabric);
    }
  }
}
export function jersey(x,y,z,mat) {
  B(x-.065,y-.051,z,x+.065,y+.053,z+.55,brass);
  B(x-.224,y-.164,z,x+.224,y+.163,z+.048,charcoal);
  for(const s of pair){
    const pt=(u,t,d=0)=>v(x+u*s,y+d,z+t);
    quad(pt(0,.43),pt(.27,.42),pt(.216,1.18),pt(0,1.24),mat);
    quad(pt(.216,1.18),pt(.37,1.03),pt(.3,.871),pt(.177,.915),mat);
    quad(pt(0,1.24),pt(.216,1.18),pt(.216,1.18,.12),pt(0,1.24,.12),mat);
    quad(pt(.27,.42),pt(.216,1.18),pt(.216,1.18,.12),pt(.27,.42,.12),mat);
    rod(pt(0,1.1,-.012),pt(.106,1.21,-.012),.012,snow,4);
  }
}
export function sneakers(x,y,z,mat) {
  for(let i=0;i<2;i++){
    const u=x-.141+i*.232;
    B(u-.081,y-.15,z,u+.081,y+.15,z+.041,snow);
    B(u-.076,y-.131,z+.041,u+.076,y+.137,z+.108,mat);
    B(u-.072,y,z+.108,u+.072,y+.142,z+.171,mat);
    for(let k=0;k<3;k++) B(u-.048,y-.084+k*.029,z+.107,u+.048,y-.075+k*.029,z+.117,cream);
  }
}
export function casework(x,y,w,type='jewel',base=.192){
  const l=x-w/2, r=x+w/2;
  B(l+.07,y+.04,base,r-.07,y+.84,base+.69,type==='food'?oak:bronze);
  B(l,y,base+.69,r,y+.91,base+.768,pale);
  for(let i=0;i<3;i++) {
    const p=x+(i-1)*w*.29, z=base+.768+.117*(i%2);
    if(i%2)B(p-.19,y+.14,base+.768,p+.19,y+.584,z,brass);
    if(type==='jewel'){
      rod(v(p,y+.37,z),v(p,y+.37,z+.26),.08,i===1?snow:charcoal,7,.143);
      for(let j=-2;j<2;j++){
        const at=k=>v(p+k*.052,y+.251,z+.101+k*k*.033);
        rod(at(j),at(j+1),.011,brass,4);
      }
      rod(v(p,y+.231,z+.081),v(p,y+.25,z+.081),.031,glowing,5);
    }else if(type==='shoes') sneakers(p,y+.39,z,paints[i*2+1]);
    else if(type==='bags'){
      B(p-.144,y+.27,z,p+.144,y+.451,z+.237,paints[2+i]);
      B(p-.145,y+.253,z+.154,p+.145,y+.427,z+.225,paints[2+i]);
      B(p-.027,y+.238,z+.127,p+.027,y+.26,z+.172,brass);
      for(const s of pair)rod(v(p+s*.096,y+.34,z+.225),v(p,y+.34,z+.369),.013,bronze,6);
    }else if(type==='tech'){
      B(p-.194,y+.29,z+.11,p+.194,y+.354,z+.344,black);
      B(p-.166,y+.281,z+.138,p+.166,y+.295,z+.318,cobalt);
      B(p-.041,y+.309,z,p+.041,y+.356,z+.16,iron);
    }else for(let t=0;t<4;t++) {
      const a=p-.161+t*.104;
      B(a,y+.22,z,a+.077,y+.33,z+.169+.03*t,paints[i+t]);
      B(a+.014,y+.236,z+.16+.03*t,a+.063,y+.312,z+.201+.03*t,brass);
    }
  }
  if(type==='jewel'){
    panel(l,r,y,base+.76,base+1.33,glazing(-8));
    face(v(l,y,base+1.33),X.scale(w),Y.scale(.91),glazing(-8));
    B(l,y-.01,base+1.31,r,y+.031,base+1.34,brass);
    for(const a of [l,r])B(a-.014,y,base+.75,a+.014,y+.031,base+1.33,brass);
  }
}
export function table(x,y,z=.194) {
  rod(v(x,y,z),v(x,y,z+.743),.043,iron,7);
  rod(v(x,y,z+.743),v(x,y,z+.813),.436,oak,12);
  rod(v(x,y,z+.816),v(x,y,z+.931),.045,snow,8,.061);
  for(const s of pair) {
    const u=x+.69*s;
    B(u-.23,y-.19,z+.412,u+.23,y+.192,z+.462,bronze);
    B(u+s*.19,y-.192,z+.44,u+s*.235,y+.192,z+.884,oak);
    for(const t of pair)B(u-.16,y+.165*t,z,u+.171,y+.165*t+.041,z+.415,iron);
  }
}
// Recessed splayed windows, continuous head, shadowed return and individual panes.
export function ribbon(w,base,top,n,bays,div,mat,frame,sill=1.1,pier=.4,inset=.18,shared=false){
  const dx=w/bays,dy=(top-base)/n;
  for(let k=0;k<n;k++) {
    const z=base+k*dy;
    B(0,0,z,w,inset+.28,z+sill,mat);
    panel(0,w,-.008,z+.08,z+.116,frame);
    for(let j=0;j<bays;j++){
      const a=dx*j+pier*.5,b=dx*(j+1)-pier*.5;
      lights(a,b,z+sill,z+dy,div,frame,inset-.12,.98);
      if((j*13+k*7)%8===1)panel(a,b,inset+.22,z+dy-.89,z+dy-.11,ash);
    }
  }
  for(let j=shared?1:0;j<=bays;j++) {
    const x=dx*j;
    B(x-pier*.5,-.092,base,x+pier*.5,inset+.27,top,mat);
    if(pier>.42)panel(x-.023,x+.023,-.097,base,top,ash);
  }
}
export function condenser(x,y,z,w=2.2) {
  B(x,y,z,x+w,y+w,z+.94,smoke);
  for(let j=0;j<5;j++)B(x-.044,y-.062,z+.14+j*.148,x+w+.044,y+w+.056,z+.18+j*.148,zinc);
  rod(v(x+w/2,y+w/2,z+.94),v(x+w/2,y+w/2,z+1.06),w*.376,iron,12);
  for(let j=0;j<6;j++) {
    const a=j*Math.PI/3;
    rod(v(x+w/2,y+w/2,z+1.065),v(x+w/2+w*.36*Math.cos(a),y+w/2+w*.36*Math.sin(a),z+1.065),.021,zinc,4);
  }
}
