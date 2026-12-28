// ACO TOBuilt 2802 and Toronto HCD Plan, May 2024, pages 108–110.
// Clearer City photographs identify the gabled roof and dark frames at 6.
// 12/14 retain rectangular timber shingles. 6/8 have fish-scale ends.
// The arch brickwork and the flared porch surround
// share the same voussoir stations. The inner glass is a second surface.
import { gableFace,pitchedSkin } from './pitched-skin.js';
import { B,M,v,Z,quad,panel,tri,rod,span,glazing,ash,zinc,brass,oak,cream } from '../../axis-north/fabric.js';
import { faceBrick,roofSlate } from '../../../../../engine/materials/masonry.js';
export const soot=new M(0x3d3535,.448),coal=new M(0x252126,.385),navy=new M(0x36566b,.413);
export const rose=new M(0xb66045,faceBrick),clay=new M(0xaa513c,faceBrick),brown=new M(0x75514a,.0215);
export const milk=new M(0xdad6cc,faceBrick),fog=new M(0xb8cbc6,faceBrick);
export const pale=new M(0xd0cbbb,.0231),granite=new M(0xb3a48f,.0217),lime=new M(0xe6dfd6,.0214);
export const roof=new M(0x534c48,roofSlate),felt=new M(0x64524d,.19),seal=new M(0x363638,.43);
export const glass=glazing(-7),street=glazing(-8),warm=new M(0xffdfb1,1.35);
const plank=new M(0x85725e,.369),cedar=new M(0x756451,.374),deep=new M(0x392d27,.449);
const shade=new M(0x61504a,.37931),office=new M(0x60585b,.37944),blue=new M(0x596f80,.0216);
export const palette=n=>({
  14:[rose,navy,felt],12:[clay,navy,felt],10:[fog,pale,roof],8:[rose,soot,roof],6:[clay,soot,roof],
}[n]);
export function arch(x,r,base,rise,head,m,edge,depth,glaze=false,other=m){
  const n=Math.ceil(15*r),pitch=(r*r+rise*rise)/(2*rise),a=Math.atan2(r,pitch-rise);
  const pt=(i,dr,y)=>v(x+(pitch+dr)*Math.sin((2*i/n-1)*a),y,base+rise-pitch+(pitch+dr)*Math.cos((2*i/n-1)*a));
  for(let i=0;i<n;i++){
    const p=pt(i,0,-.009),q=pt(i+1,0,-.009),stone=i<n/2?m:other;
    quad(p,q,v(q.x,-.009,head),v(p.x,-.009,head),stone);
    quad(q,p,pt(i,0,depth),pt(i+1,0,depth),stone);
    const p0=pt(i+.018,.021,-.082),p1=pt(i+.982,.021,-.082);
    const q0=pt(i+.018,.219,-.082),q1=pt(i+.982,.219,-.082);
    quad(p0,p1,q1,q0,stone);
    quad(q0,q1,pt(i+.982,.219,.028),pt(i+.018,.219,.028),stone);
    quad(p1,p0,pt(i+.018,.021,.026),pt(i+.982,.021,.026),stone);
    quad(pt(i,.22,-.117),pt(i+1,.22,-.117),pt(i+1,.261,-.117),pt(i,.261,-.117),stone);
    if(glaze){
      const u=pt(i,0,depth),t=pt(i+1,0,depth);
      tri(v(x,depth,base-.024),t,u,street);
      rod(u,t,.041,soot,6);
      if(i>0&&i%4===0&&glaze===10)rod(v(x,depth-.047,base),pt(i,0,depth-.047),.018,edge,5);
    }
  }
}
function shingle(l,r,y,z,t,m){
  const rows=Math.ceil((t-z)/.152),w=(r-l)/12;
  for(let j=0;j<rows;j++){
    const h=z+(t-z)*j/rows;
    for(let i=0;i<12;i++){
      const x=l+i*w,shift=j%2?w*.431:0,u=x+shift,top=h+.161;
      if(u+w>r+.052)continue;
      const bottom=v(u+w*.5,y-.012,h-.036);
      quad(v(u,y-.002,h+.016),v(u+w,y-.002,h+.016),v(u+w,y+.02,top),v(u,y+.02,top),m);
      tri(v(u,y-.002,h+.016),bottom,v(u+w,y-.002,h+.016),m);
    }
  }
}
function trimLight(l,r,y,z,t,m,palette,bar=true){
  B(l,y+.413,z-.041,r,y+2.118,z+.062,pale);
  B(l,y+.168,t-.049,r,y+2.171,t+.071,granite);
  for(const u of [l,r])B(u-.043,y+.117,z,u+.049,y+2.162,t,granite);
  panel(l,r,y+2.057,z,t,palette);
  B(l+.083,y+1.183,z+.036,r-.097,y+1.831,z+.635,oak);
  B(l+.047,y+1.112,z+.595,r-.069,y+1.928,z+.687,pale);
  panel(l,r,y+.137,z,t,glass);
  for(const u of [l,r])B(u-.037,y+.037,z,u+.043,y+.182,t,m);
  for(const h of bar?[z+.027,z+(t-z)*.568,t-.026]:[z+.027,t-.026])B(l,y+.029,h-.035,r,y+.168,h+.034,m);
}
function boxedFan(x,y,z){
  B(x-.329,y-.337,z,x+.339,y+.133,z+.395,pale);
  for(let i=1;i<6;i++)B(x-.291,y-.354,z+.054*i,x+.291,y-.303,z+.054*i+.034,steel);
  for(const s of [-1,1])B(x+s*.249-.021,y-.37,z-.054,x+s*.249+.021,y+.192,z,zinc);
}
const steel=new M(0x74716c,.439);
export function upperBay(entry){
  const {l,r,bay:x,no,crown}=entry,[m,frame,cover]=palette(no);
  const a=x-1.241,b=x+1.241;
  B(l,.016,4.376,a,.42,7.501,m);
  B(b,.016,4.376,r,.413,7.501,m);
  B(a,-.13,4.319,b,.433,4.897,m);
  B(a,.003,6.982,b,.422,7.518,m);
  panel(a,b,1.973,4.832,7.147,no===8?shade:office);
  B(a,-.018,4.762,b,2.089,4.947,oak);
  B(a,-.028,6.978,b,2.059,7.072,granite);
  const edges=[[a,.034],[x-.627,-.831],[x+.627,-.831],[b,.034]];
  for(let k=0;k<3;k++)span(edges[k],edges[k+1],w=>{
    const seal=frame;
    B(-.029,.008,4.436,w+.028,.217,5.038,seal);
    B(-.043,-.072,4.398,w+.041,.273,4.542,frame);
    B(-.048,-.067,4.966,w+.057,.25,5.066,frame);
    if(no!==10){
      B(.092,-.046,4.566,w-.085,.084,4.921,frame);
      B(.163,-.061,4.604,w-.138,-.038,4.884,no===8?coal:seal);
      B(.202,-.077,4.628,w-.187,-.049,4.868,frame);
    }
    B(-.037,.016,6.975,w+.041,.257,7.374,frame);
    for(const t of [7.144,7.306])B(-.041,-.071,t,w+.077,.277,t+.119,frame);
    B(-.077,.025,4.982,.08,.231,7.105,frame);
    panel(.034,w,.114,5.052,7.031,glass);
    if(no===6&&k===1){
      for(const z of [5.577,6.069,6.565])B(-.012,.044,z-.023,w+.035,.163,z+.025,frame);
      B(w*.5-.027,.038,5.027,w*.5+.029,.161,7.074,frame);
    }
    if(no===10)B(-.041,.027,6.384,w+.048,.144,6.443,frame);
    quad(v(0,.019,4.433),v(w,.019,4.433),v(w,.932,4.433),v(0,.932,4.433),seal);
    quad(v(0,.934,5.031),v(w,.934,5.031),v(w,.018,5.031),v(0,.018,5.031),oak);
    if(no===8&&k===0)boxedFan(w*.48,.034,5.058);
  });
  if(no>=12)for(const side of [-1,1]){
    // Carved braces below each return clear both the arch and the landing.
    const u=x+.373*side;
    B(u-.081,-.519,4.338,u+.082,.074,4.448,frame);
    rod(v(u,-.066,4.048),v(u,-.478,4.37),.074,frame,7);
    rod(v(u,-.304,4.253),v(u,-.304,4.419),.052,seal,7);
  }
  const d=-.798,w=no===10?1.122:1.238,t=crown-1.23;
  const timber=no>=12,h=timber?.879:.531;
  const skin=timber?cedar:frame;
  B(x-w,d,7.352,x-h,d+.281,t,skin);B(x+h,d,7.352,x+w,d+.281,t,skin);
  B(x-h-.025,d,7.322,x+h+.024,d+.294,7.853,skin);
  B(x-h-.023,d,9.103,x+h+.021,d+.227,t,skin);
  if(timber){
    trimLight(x-h,x+h,d,7.784,9.112,deep,office,false);
    for(const u of [x-.458,x+.458])B(u-.044,d-.037,7.78,u+.046,d+.15,9.137,deep);
    B(x-h-.096,d-.106,7.784,x+h+.103,d+.142,7.882,deep);
    B(x-h-.071,d-.092,9.086,x+h+.026,d+.178,9.196,deep);
  }else trimLight(x-.526,x+.532,d,7.815,9.112,no===6?soot:frame,office);
  if(no===8)boxedFan(x+.166,d+.041,7.833);
  if(timber){
    for(let i=0;i<16;i++){
      const a=7.417+i*.192,b=a+.191;
      const half=a<t?w-.025:Math.max(.041,w*(crown-b)/(crown-t));
      const sides=b<7.775||a>9.17?[[-half,half]]:[[-half,-h],[h,half]];
      for(const [l,r]of sides){
        const n=Math.max(1,Math.round((r-l)/.142));
        for(let j=0;j<n;j++){
          const u=x+l+(r-l)*(j+.016)/n,o=x+l+(r-l)*(j+.985)/n;
          quad(v(u,d-.056,a),v(o,d-.056,a),v(o,d-.016,b),v(u,d-.016,b),(j*j+i*7+j*3)%11<4?plank:cedar);
        }
      }
    }
  }else for(const [u,vv] of [[x-w,x-.542],[x+.54,x+w]])shingle(u,vv,d-.021,7.412,t,frame);
  tri(v(x+w,4.47,t),v(x-w,4.47,t),v(x,4.47,crown),frame);
  B(x-w,4.323,9.02,x+w,4.47,t+.015,frame);
  tri(v(x-w,d,t),v(x+w,d,t),v(x,d,crown),skin);
  for(const s of [-1,1]){
    const u=x+s*w;
    gableFace(s,v(u,d,7.336),v(u,4.417,7.406),v(u,4.417,t),v(u,d,t),frame);
    pitchedSkin(v(x,d-.133,crown),v(u,d-.149,t),v(u,4.481,t),v(x,4.476,crown),cover,frame);
    rod(v(x,d-.178,crown+.037),v(x+s*(w+.054),d-.194,t-.041),.082,frame,6);
    rod(v(x,d-.156,crown-.123),v(x+s*(w-.043),d-.153,t-.125),.056,deep,6);
  }
}
