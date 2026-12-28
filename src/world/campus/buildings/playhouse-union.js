// UC Union. The return is set one full court behind the projection
// carrying the two glazed display windows. The print and latch details
// are interpretive, based on the college photograph of the south court.
import { B, quad, rod } from '../core/geometry.js';
import { M, block } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { glazing, shopPane } from './interiors.js';
import { mounted } from './quad/east/grenville-letters.js';
import { Dice } from './design.js';

const enamel = new M(0xefe9db, -.719), lip = new M(0xc4b8a4, -.719);
const brass = new M(0xba9760, .334), bronze = new M(0x584c42, .294);
const sill = new M(0xb6ada0, .0216), green = new M(0x345557, .391);
const deck = new M(0x797a79, .367), zinc = new M(0xc5c5bd, .391);
const edge = new M(0x656361, .398), gap = new M(0x282723, .391);

export function unionDoors(f) {
  const x = 499.69;
  f.part(x-1.026,x+1.026,-.079,.013,.143,3.081,gap);
  f.frame(x-1.077,x+1.077,-.238,-.051,.143,2.725,.093,enamel);
  for (const sign of [-1,1]) {
    const c=x+sign*.482;
    f.frame(c-.478,c+.478,-.182,-.108,.177,2.619,.125,enamel);
    f.part(c-.37,c+.37,-.185,-.119,1.073,1.309,enamel);
    f.panel(c-.36,c+.36,-.124,.273,2.526,glazing(shopPane));
    f.part(c-.014,c+.014,-.157,-.124,.284,2.51,enamel);
    for (const z of [.746,1.931]) f.part(c-.371,c+.371,-.16,-.123,z,z+.028,enamel);
    const k=x+sign*.095;
    f.part(k-.034,k+.034,-.209,-.182,.945,1.327,brass);
    f.line(k,-.248,1.019,k,-.248,1.25,.017,bronze);
    for(const z of [1.019,1.25]) f.line(k,-.248,z,k,-.189,z,.016,bronze);
    const p=x+sign*1.091;
    f.part(p-.119,p+.119,-.351,-.075,.156,2.92,enamel);
    for(const z of [.159,2.744,2.85]) f.part(p-.167,p+.167,-.383,-.027,z,z+.081,lip);
  }
  f.part(x-1.202,x+1.202,-.293,-.052,2.646,3.156,enamel);
  f.part(x-.997,x+.997,-.313,-.266,2.717,3.067,lip);
  f.part(x-.955,x+.955,-.326,-.3,2.748,3.037,bronze);
  mounted('PLAYHOUSE',x,132.677,2.828,1.355,.129,enamel,.093,.36,.009);
  for(let j=0;j<4;j++){
    const a=1.248+j*.045;
    f.part(x-a,x+a,-.41-j*.068,.01,3.11+j*.067,3.18+j*.067,j===3?sill:enamel);
  }
  // Suspended oval. A separate rim projects past the green panel.
  const z=4.278,rim=t=>f.p(x+1.029*Math.cos(t),-.185,z+.474*Math.sin(t));
  for(let j=0;j<48;j++){
    const u=rim(j*Math.PI/24),v=rim((j+1)*Math.PI/24);
    quad(f.p(x,-.185,z),u,v,f.p(x,-.185,z),green);
    rod(u,v,.024,brass,6);
  }
  for(const s of [-1,1]) f.line(x+s*.561,-.18,z,x+s*.561,0,z,.045,bronze);
  for(const [line,w,h] of [['UNIVERSITY',1.322,.17],['COLLEGE',1.036,-.061],['UNION',.804,-.286]])
    mounted(line,x,132.808,z+h,w,.153,enamel,.086,.384,.012);
  block(498.4,132.681,500.938,133.207);
}

export function playbills(f,c) {
  for(const s of [-1,1]){
    const x=c+.694*s;
    f.frame(x-.552,x+.552,-.179,.028,.879,2.026,.072,enamel);
    f.frame(x-.48,x+.48,-.153,.013,.951,1.954,.027,bronze);
    f.panel(x-.475,x+.475,.009,.945,1.963,gap);
    const lamp=new M(0xffd5a1,2.897);
    for(const side of [-1,1]){
      const a=x+side*.429;
      f.part(a-.012,a+.012,-.083,-.026,1.012,1.901,bronze);
      for(let i=0;i<9;i++) f.line(a,-.082,1.046+i*.101,a,-.094,1.046+i*.101,.016,lamp,7);
      for(let i=0;i<8;i++){
        const b=x-.362+i*.103, h=1.453+side*.448;
        f.line(b,-.082,h,b,-.094,h,.014,lamp,7);
      }
    }
    // Individual handbills sit behind the pane, with a projecting sill.
    for(const dx of (s<0?[-.192,.185]:[0])){
      const a=x+dx;
      f.panel(a-.152,a+.152,-.028,1.292,1.734,dx?enamel:lip);
      f.panel(a-.126,a+.126,-.034,1.461,1.705,dx<0?green:bronze);
      for(const z of [1.343,1.376,1.418]) f.panel(a-.107,a+.101,-.035,z,z+.009,bronze);
    }
    f.panel(x-.447,x+.447,-.111,.977,1.928,glazing(shopPane));
    f.part(x-.564,x+.564,-.235,-.024,.842,.913,sill);
  }
  // The vines follow the edge of the sign, avoiding the two cases.
  const r=new Dice(73359);
  for(const [u,z,lean,n] of [[c-1.393,.297,.18,53],[c+1.429,.462,-.013,57],[c-1.077,2.982,1.273,35],[c+.358,2.914,.66,31]]){
    let tip=f.p(u,-.204,z);
    for(let j=0;j<n;j++){
      const a=u+lean*j/n+.043*Math.sin(j*.53), b=z+.125*j;
      const stem=f.p(a,-.204,b+.125);
      rod(tip,stem,.013,new M(0x484028),4);tip=stem;
      for(let k=0;k<7;k++){
        const width=.243+Math.min(.615,Math.max(0,(b-2.9)*.265));
        const x=a+r.sample(-width,width),h=b+r.sample(-.138,.178),y=r.sample(-.303,-.188);
        if(h<2.861&&Math.abs(x-c)<1.26)continue;
        if(h>5.27&&h<7.916&&Math.abs(x-c)<.702)continue;
        if(x<c-1.655||x>c+1.657) continue;
        const m=new M(r.pick([0x43552b,0x586033,0x2c4823,0x627338,0x6a793b]),.0212);
        const scale=r.sample(.064,.123), slope=r.sample(-.77,.77);
        const leaf=(u,v,d=0)=>f.p(x+scale*(u-v*slope),y+d,h+scale*(v+u*slope));
        const root=leaf(0,.57),tip=leaf(.07,-1.12,-.028),mid=leaf(0,-.18,-.046);
        for(const s of [-1,1]){
          const a=leaf(.62*s,.46,.013),b=leaf(.981*s,-.485),c=leaf(.39*s,-.445,-.024);
          if(s<0){quad(root,a,b,mid,m);quad(mid,b,c,tip,m);}
          else {quad(root,mid,b,a,m);quad(mid,tip,c,b,m);}
        }
      }
    }
  }
  block(502.344,125.85,505.494,133.251);
  block(497.083,133.044,532.839,144.417);
  block(505.442,126.033,532.805,133.18);
}

// 2025 orthophoto and the 2015/19/23 HRDEM show a low fan deck north
// of a narrow auditorium ridge. The three off-white branches turn south
// at different points. Individual fan sizes and saddles are estimates.
export function unionDeck() {
  B(497.093,133.066,7.926,532.822,144.318,8.028,deck);
  B(497.09,133.046,8.028,505.266,144.391,9.534,edge);
  B(497.03,133.007,9.527,505.32,144.433,9.637,deck);
  for(let x=497.797;x<505.271;x+=1.234)
    B(x,133.036,9.636,x+.022,144.417,9.646,edge);
  for(const y of [133.014,144.327]){
    B(497.025,y,9.622,505.325,y+.112,9.813,edge);
    B(497.021,y-.029,9.804,505.332,y+.14,9.859,zinc);
  }
  for(const x of [498.913,502.927]){
    B(x-.447,140.134,9.635,x+.447,141.197,9.805,edge);
    B(x-.489,140.087,9.806,x+.488,141.241,9.873,zinc);
    for(const y of [140.364,140.894]) B(x+.407,y,9.857,x+.463,y+.094,9.899,bronze);
  }
  for(let x=505.85;x<532.77;x+=1.113)B(x,136.419,8.028,x+.019,144.31,8.041,edge);
  const fans=[
    [508.514,138.463,.672],[511.92,139.01,.311],[515.925,138.855,.61],[519.8,138.69,.82],
    [511.717,142.393,.56],[516.462,142.886,.723],[525.254,141.11,.581],
  ];
  for(const [x,y,r] of fans){
    B(x-r-.077,y-r-.078,8.028,x+r+.077,y+r+.078,8.151,edge);
    B(x-r,y-r,8.14,x+r,y+r,8.637,zinc);
    for(let j=0;j<5;j++)B(x-r+.042,y-r-.022,8.21+j*.076,x+r-.042,y-r,8.239+j*.076,gap);
    rod(new V(x,y,8.635),new V(x,y,8.678),r*.779,gap,20);
    for(let j=-5;j<=5;j++){
      const d=j*r*.128,h=Math.sqrt((r*.775)**2-d*d);
      rod(new V(x-h,y+d,8.689),new V(x+h,y+d,8.689),.015,edge,4);
    }
  }
  B(506.252,140.215,8.311,524.188,141.519,9.179,zinc);
  for(let x=506.364;x<524.156;x+=1.082){
    B(x,140.188,8.301,x+.035,141.54,9.192,sill);
    B(x-.064,140.357,8.027,x+.117,141.365,8.316,edge);
  }
  for(const x of [506.916,514.523,523.546]){
    B(x-.627,135.481,8.299,x+.628,140.221,9.176,zinc);
    for(let y=135.728;y<140.2;y+=.944)B(x-.644,y,8.28,x+.647,y+.037,9.195,sill);
    B(x-.547,139.05,8.027,x+.547,139.22,8.38,edge);
    B(x-.67,135.849,8.034,x+.676,137.249,9.195,zinc);
  }
  B(507.847,141.488,8.12,509.028,143.976,8.922,zinc);
  B(508.95,143.246,8.121,513.948,143.991,8.925,zinc);
  B(513.818,142.937,8.024,515.118,144.264,9.403,edge);
}
