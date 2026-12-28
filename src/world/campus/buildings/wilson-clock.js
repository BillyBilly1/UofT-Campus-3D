// West pediment, four blue clock faces and standing-seam copper drum.
// Clock and wreath proportions from Sir Daniel Wilson Residence.JPG.
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X,Y,Z } from '../../../simulation/campus/coordinates.js';
import { quad, rod, B, pole } from '../core/geometry.js';
import { oval } from '../core/shapes.js';
import { place } from './design.js';
import { buffWall } from './wilson-roof.js';

const pi=Math.PI;
const cut=new M(0xb5a58c,0.0212),cream=new M(0xd2c5a9,0.0212);
const dark=new M(0x44403b,0.29), bronze=new M(0x977d57,0.487), gold=new M(0xc3ad77,0.468);
const face=new M(0x8e9da7,0.248), slate=new M(0x515958,0.372), iron=new M(0x28282b,0.392);
const copper=new M(0x65998d,0.418), patina=new M(0x41665d,0.346), seam=new M(0x507e76,0.413);
const v=(x,y,z)=>new V(x,y,z);

function wreath(x,y,z,r) {
  const p=(t,a=0.94,d=0)=>v(x+r*a*Math.sin(t),y+d,z+r*a*Math.cos(t));
  for(let k=0;k<2;k++){
    const side=k===0?1:-1;
    for(let j=0;j<15;j++){
      const t=side*(j*0.194+0.146);
      const a=p(t),b=p(t+side*0.2);
      rod(a,b,0.046,cut,6);
      for(const d of [-1,1]){
        rod(a,p(t-side*0.286,0.938+d*0.171,-0.036),0.044,j%3===1?cut:cream,6,0.013);
      }
    }
    rod(p(pi,0.842),p(pi+side*0.307,1.206,-0.042),0.033,cream,6);
    rod(p(pi,0.963),p(pi+side*0.184,0.739,-0.051),0.047,cream,7);
  }
  oval(p(pi,0.906,-0.055),v(0.081,0.063,0.067),cut,7,3);
}

function dial(){
  const z=14.718;
  const centre=v(0,-1.754,z);
  const out=Y.scale(-1);
  const point=(a,r,d,t=0)=>v(r*Math.sin(a)+t*Math.cos(a),-1.754-d,z+r*Math.cos(a)-t*Math.sin(a));
  const disc=(r,d,h,m,n=48)=>rod(centre.add(out.scale(d)),centre.add(out.scale(h)),r,m,n);
  disc(1.137,-0.014,0.053,cut);
  disc(1.069,0.05,0.086,bronze);
  disc(1.049,0.083,0.115,face);
  for(const radius of [0.711,0.774,1.016])for(let i=0;i<48;i++){
    rod(point(i*pi/24,radius,0.12),point((i+1)*pi/24,radius,0.12),0.011,bronze,4);
  }
  // A separate, radially aligned stroke for each Roman numeral.
  const numerals=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'];
  for(let i=0;i<12;i++){
    const a=i*pi/6,text=numerals[i];
    const pitch=Math.min(0.124,0.367/text.length);
    for(let j=0;j<text.length;j++){
      const x=(j-(text.length-1)/2)*pitch;
      const pen=(l,r)=>rod(point(a,0.812,0.138,x+l),point(a,0.981,0.138,x+r),0.014,gold,5);
      if(text[j]==='I'){
        pen(0,0);
        for(let h of [0.813,0.981])rod(point(a,h,0.134,x-0.024),point(a,h,0.134,x+0.024),0.009,bronze,4);
      }
      if(text[j]==='X'){pen(-0.047,0.047);pen(0.047,-0.047);}
      if(text[j]==='V'){pen(0,0.046);pen(0,-0.046);}
    }
    for(let k=0;k<5;k++){
      const t=a+k*pi/30;
      rod(point(t,0.737,0.122),point(t,k===0?0.662:0.711,0.122),0.008,bronze,4);
    }
  }
  for(const [a,r,d] of [[pi*0.553,0.824,0.17],[pi*1.043,0.596,0.217]]){
    rod(point(a,-0.177,d),point(a,r,d),0.032,iron,6,0.018);
    rod(point(a,r*0.748,d),point(a,r,d),0.063,iron,6,0.007);
    rod(point(a,-0.21,d),point(a,-0.139,d),0.068,iron,8,0.029);
  }
  disc(0.105,0.135,0.254,iron,16);
  disc(0.063,0.248,0.281,gold,14);
}
export function clockTower(c){
  const y=-5.173;
  const trim=(r,z,h,m)=>B(c-r,y-r,z,c+r,y+r,h,m);
  trim(2.035,10.619,13.331,buffWall);
  trim(2.161,13.263,13.408,cut);
  trim(2.204,13.402,13.502,patina);
  trim(1.748,13.494,16.187,buffWall);
  for(let j=0;j<4;j++){
    const a=j*pi/2;
    place(v(c,y,0),v(Math.cos(a),Math.sin(a),0),()=>{
      dial();
      for(const k of [-1,1]){
        const l=k*1.526;
        B(l-0.167,-1.797,13.461,l+0.167,-1.512,16.216,cut);
        for(let i=0;i<7;i++){
          const h=13.516+i*0.357;
          B(l-0.179,-1.831,h,l+0.176,-1.648,h+0.345,i%2?cut:cream);
        }
        for(const h of [13.473,15.908,16.117])B(l-0.244,-1.884,h,l+0.244,-1.669,h+0.088,cream);
      }
      for(let i=-6;i<=6;i++)B(i*0.243-0.038,-1.842,16.061,i*0.243+0.044,-1.699,16.228,cut);
    });
  }
  trim(1.921,16.151,16.228,cream);
  trim(1.994,16.227,16.356,cut);
  trim(2.067,16.337,16.453,slate);
  trim(2.139,16.447,16.522,patina);
  const profile=[
    [1.768,16.492],[1.786,16.647],[1.714,16.724],[1.68,17.567],
    [1.743,17.615],[1.754,17.731],[1.579,17.837],[1.488,18.027],
    [1.378,18.212],[1.167,18.426],[0.862,18.619],[0.507,18.755],[0.147,18.806]
  ];
  const p=(j,i,d=0)=>{
    const [r,z]=profile[i],a=(j+0.5)*pi/4;
    return v(c+Math.cos(a)*(r+d),y+Math.sin(a)*(r+d),z);
  };
  for(let j=0;j<8;j++){
    for(let i=1;i<profile.length;i++){
      const a=p(j,i-1),b=p(j+1,i-1),q=p(j+1,i),u=p(j,i);
      quad(a,b,q,u,[1,4,5].includes(i)?patina:copper);
      rod(a,u,0.031,seam,6);
      if(i>=7 && i%2===1){
        const centre=q.add(u).scale(0.5);
        rod(a,centre,0.017,patina,4);rod(b,centre,0.017,patina,4);
      }
    }
  }
  pole(c,y,18.756,19.851,0.031,patina,8);
  pole(c,y,18.761,18.907,0.166,seam,10);
  oval(v(c,y,19.153),v(0.235,0.235,0.257),patina,14,8);
}

export function westGable(f,c,light,rng) {
  const a=c-5.77,b=c+5.77;
  const bottom=4.948,belt=7.086,head=9.512;
  // Centre window above the arch, then three windows under the eaves.
  for(const [low,high,offsets,z,h] of [[bottom,belt,[0],5.043,6.782],[belt,head,[-3.479,0,3.479],7.398,9.133]]){
    let end=a;
    for(let u of offsets){
      const x=c+u;
      const r=0.637;
      f.part(end,x-r,-0.168,1.861,low,high,buffWall);
      f.part(x-r,x+r,-0.168,1.861,low,z,buffWall);
      f.part(x-r,x+r,-0.168,1.861,h,high,buffWall);
      light(x,z,h,2*r,-0.181,rng);
      f.part(x-r,x+r,1.621,1.86,z,h,new M(0x695d53,u===0?0.37926:0.192));
      f.part(x-0.085,x+0.085,-0.217,0.012,h,h+0.27,cream);
      end=x+r;
    }
    f.part(end,b,-0.168,1.866,low,high,buffWall);
  }
  for(let z of [6.986,7.167,9.414,9.569,9.681]){
    f.part(a-0.082,b+0.082,-0.313,1.892,z,z+0.101,z===7.167||z===9.681?cut:cream);
  }
  const peak=f.p(c,-0.219,11.924);
  for(const s of [-1,1]){
    const p=f.p(c+5.958*s,-0.219,9.772),q=f.p(c,-0.219,9.772);
    if(s<0)quad(p,peak,q,q,buffWall);else quad(q,peak,p,p,buffWall);
    const u=p.add(Y.scale(-3.672)),w=peak.add(Y.scale(-3.672));
    if(s>0)quad(p,peak,w,u,sheetCopper);else quad(u,w,peak,p,sheetCopper);
    for(let j=1;j<11;j++){
      const a=p.add(peak.sub(p).scale(j/11));
      rod(a,a.add(Y.scale(-3.672)),0.016,patina,5);
    }
    const bottom=v(c,w.y,9.72);
    if(s>0)quad(u,w,bottom,bottom,buffWall);
    else quad(w,u,bottom,bottom,buffWall);
    for(const [y,z,t,m] of [[0.168,0.044,0.121,cream],[0.237,0.179,0.055,patina],[0.092,-0.141,0.062,cut]]){
      const d=v(0,y,z);rod(p.add(d),peak.add(d),t,m,6);
    }
    const e=f.p(c+5.66*s,-0.156,9.722);
    for(let i=0;i<22;i++){
      const t=i/22, j=e.add(peak.sub(e).scale(t));
      B(j.x-0.046,0.197,j.z-0.133,j.x+0.048,0.319,j.z+0.031,cut);
    }
    f.part(c+5.524*s-0.183,c+5.524*s+0.179,-0.267,0.224,4.936,9.467,buffWall);
  }
  wreath(c,0.291,10.694,0.624);
  achievement(c,10.694);
  f.part(a,b,1.879,3.148,4.965,9.717,buffWall);
  // Standing seams run across the two shallow returns to the clock.
  B(a,-11.967,11.296,b,-3.118,11.417,sheetCopper);
  for(let i=-9;i<=9;i++){
    const x=c+i*0.607;
    B(x-0.014,-11.964,11.394,x+0.014,-3.148,11.466,patina);
  }
  for(const s of [-1,1]){
    B(c+s*5.719-0.057,-11.95,11.392,c+s*5.719+0.057,-3.129,11.511,patina);
    const p=v(c+s*5.702,-3.113,11.381),r=v(c,-3.113,11.381),q=v(c+s*5.702,-3.113,9.751);
    if(s>0)quad(p,q,r,r,cut);else quad(q,p,r,r,cut);
  }
}
const sheetCopper=new M(0x70958b,0.384);

// The two doors on St George have their own small temple front. The
// horizontal return breaks for the attic light, with swags below it.
export function frontispiece(f,c) {
  const p=(x,z,d=0.314)=>f.p(c+x,-d,z);
  const line=(x,z,X,Z,d,r,m)=>rod(p(x,z,d),p(X,Z,d),r,m,6);
  const block=(x,r,z,h,a,b,m)=>f.part(c+x-r,c+x+r,-b,-a,z,h,m);
  block(0,1.289,3.348,4.428,0,0.215,buffWall);
  block(0,1.378,3.345,3.466,0.061,0.387,cut);
  block(0,1.291,3.474,3.531,0.142,0.345,cream);
  block(0,1.315,4.399,4.541,0.043,0.364,cut);
  block(0,1.297,6.991,7.579,0.043,0.285,buffWall);
  for(const s of [-1,1]){
    const x=s*1.092;
    block(x,0.209,0.407,7.782,-0.025,0.231,buffWall);
    block(0.777*s,0.104,4.531,6.991,0,0.197,cut);
    block(0.742*s,0.081,4.511,7.096,0.048,0.266,cream);
    block(0.721*s,0.099,0.502,3.345,0,0.236,cream);
    for(const h of [0.372,0.516,3.268,4.356,7.374,7.617]){
      block(x,0.244,h,h+0.079,0.018,0.304,cut);
    }
    // Broken pediment and front-facing pier on each side of the dormer.
    block(s*1.054,0.48,7.676,7.839,0.046,0.377,cream);
    block(s*1.073,0.49,7.826,7.921,0.038,0.423,cut);
    const a=p(s*1.529,7.94,0.269),b=p(s*0.569,8.632,0.269),d=p(s*0.569,7.94,0.269);
    if(s>0)quad(a,d,b,b,buffWall);else quad(a,b,d,d,buffWall);
    line(s*1.574,7.907,s*0.579,8.628,0.352,0.084,cream);
    line(s*1.597,7.98,s*0.613,8.701,0.363,0.04,patina);
    block(0.588*s,0.132,8.116,10.433,-0.116,0.224,buffWall);
    block(0.588*s,0.145,10.298,10.411,-0.058,0.286,cream);
    block(0.589*s,0.149,8.419,8.582,0.037,0.305,cut);
    const e=p(s*0.887,10.57,0.336),t=p(0,11.092,0.336),g=p(0,10.57,0.336);
    if(s>0)quad(e,g,t,t,cut);else quad(e,t,g,g,cut);
    const back=Y.scale(-1.755);
    if(s>0)quad(e,t,t.add(back),e.add(back),copper);else quad(t,e,e.add(back),t.add(back),copper);
    line(s*0.936,10.556,0,11.117,0.345,0.061,cream);
    line(s*0.967,10.614,0,11.173,0.349,0.025,patina);
    const arc=u=>p(s*(0.036+u*0.991),7.409-0.224*Math.sin(pi*u),0.336);
    for(let i=0;i<11;i++) {
      rod(arc(i/11),arc((i+1)/11),0.053,cream,6);
      rod(arc(i/11),arc((i+1)/11).add(v(-0.04*s,0,-0.104)),0.029,cut,5,0.011);
    }
    for(const h of [3.895,7.423]) oval(p(s*0.989,h,0.302),v(0.086,0.061,0.104),cream,8,4);
  }
  wreath(c,0.302,3.976,0.299);
  block(0,0.146,7.012,7.271,0.152,0.357,cream);
}

// Shallow relief at the heart of the wreath. The little shield and
// open leaves are a silhouette at pediment scale.
function achievement(c,z){
  const p=(x,h,d)=>v(c+x,d,z+h);
  const border=[[-0.254,0.255],[-0.236,-0.104],[-0.174,-0.194],[0,-0.318],[0.174,-0.194],[0.236,-0.104],[0.254,0.255]];
  for(let i=0;i<border.length;i++){
    const a=p(...border[i],0.347),b=p(...border[(i+1)%border.length],0.347),t=p(0,0,0.405);
    quad(b,a,t,t,cut);rod(a,b,0.021,cream,6);
  }
  for(const s of [-1,1]){
    const a=p(0,0.081,0.448),b=p(0.177*s,0.111,0.401),d=Z.scale(0.105);
    if(s>0)quad(b,a,a.add(d),b.add(d),cream);
    else quad(a,b,b.add(d),a.add(d),cream);
    for(let k=0;k<3;k++){
      rod(p(0.058*s,-0.026-k*0.056,0.419),p((0.174-k*0.041)*s,-0.012-k*0.064,0.395),0.017,cream,6);
    }
  }
  rod(p(0,0.122,0.409),p(0,-0.214,0.409),0.017,cream,6);
}
