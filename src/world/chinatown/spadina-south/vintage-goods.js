import {tailored} from './vintage-tailoring.js';
// Temporary stock is not a survey. Display density, profiles and support
// frames come from the HCD 113 and 116 street photographs.
import {M,B,v,quad,pole,rod,iron,tin,slate,cream,oak,roundel} from './kit.js';
const denim=new M(0x334361,.15), lilac=new M(0x874883,.11), coral=new M(0xee99ae,.17),
  tan=new M(0xb39368,.16), rust=new M(0xa1362c,.16), green=new M(0x287754,.18),
  ink=new M(0x242327,.107), chalk=new M(0xede6e2,.14), camel=new M(0xd2b185,.12);
function garment(x,y,z,width,len,m,shape){
  const h=width/2;
  // Hollow neckline, tucked side seams, folded shoulders and cuffs.
  const board=(q,j,w,d)=>{
    const a=v(x-w,y-d,z-q),b=v(x+w,y-d,z-q);
    return [a,b,v(x+w,y+d,z-q),v(x-w,y+d,z-q)];
  };
  const rows=[board(.093,0,h*.34,.046),board(.166,1,h,.081),
    board(len*.614,2,h*(shape===1?.886:.95),.064),board(len,3,h*(shape===2?1.104:.991),.082)];
  for(let i=1;i<rows.length;i++)for(let j=0;j<4;j++)quad(rows[i][j],rows[i][(j+1)%4],rows[i-1][(j+1)%4],rows[i-1][j],m);
  quad(...rows[0],m);quad(...rows[3].reverse(),m);
  for(const s of [-1,1]){
    rod(v(x,y,z-.044),v(x+s*h*.9,y,z-.156),.011,oak,5);
    const b=shape===1?len*.473:len*.917;
    rod(v(x+s*h*.886,y,z-.176),v(x+s*(h+.039),y-.041,z-b),h*.219,m,6,h*.179);
    rod(v(x+s*(h+.039),y-.041,z-b),v(x+s*(h+.041),y-.041,z-b-.024),h*.183,shape===1?cream:m,6);
  }
  pole(x,y,z-.12,z+.016,.01,tin,5);
  if(shape===1){
    B(x-h*.377,y-.093,z-len*.544,x+h*.378,y-.068,z-len*.433,m===chalk?rust:chalk);
    return;
  }
  for(const s of [-1,1]){
    quad(v(x,y-.086,z-.402),v(x+s*h*.637,y-.091,z-.241),
      v(x+s*h*.343,y-.089,z-.107),v(x,y-.086,z-.255),shape===2?tan:iron);
  }
  for(let i=0;i<3;i++)roundel(x+.012,y-.092,z-.447-i*.102,.014,tin,6);
  B(x-h*.844,y-.091,z-len*.747,x-h*.332,y-.063,z-len*.707,m===camel?tan:slate);
}
export function clothes(l,r,y,z,base,stock,depth=.49,cut=garment){
  for(const x of [l,r]){
    pole(x,y,base+.021,z+.05,.022,iron,7);
    B(x-.048,y-depth/2,base,x+.049,y+depth/2,base+.041,iron);
  }
  rod(v(l-.031,y,z),v(r+.032,y,z),.02,tin,6);
  for(const [x,w,len,m,shape]of stock)cut(l+x,y,z,w,len,m,shape);
}
export function displayGoods(no,l,r,z){
  const w=r-l;
  if(no===33){
    // Dark shoulder-out jackets on a return rail, then two front pieces.
    const x=l+.219,y=.91;
    clothes(x-.108,r-.126,y,z+1.739,z,[
      [.27,.286,1.19,ink,0],[.734,.303,1.026,denim,0],
      [1.232,.309,1.318,rust,2],[1.744,.345,1.224,slate,0],
      [2.25,.374,1.112,ink,0],[2.654,.312,1.053,denim,2],
      [3.105,.263,.915,ink,0]
    ]);
    B(l+.153,1.614,z+.019,r-.112,1.918,z+1.791,oak);
    for(let i=0;i<16;i++){
      const p=l+.241+i*(w-.458)/16;
      B(p,1.49,z+.731-(i%5)*.083,p+.139,1.644,z+1.711,[denim,slate,ink,rust,ink,ink][i%6]);
    }
  }else if(no===35){
    clothes(r-1.002,r-.106,-.595,z+1.961,z,[[.46,.484,1.176,camel,2]],.49,tailored);
    clothes(l+.14,l+1.453,-.554,z+1.77,z,[[.361,.386,.904,green,1],[.925,.409,.948,rust,3]],.49,tailored);
    clothes(l+.285,l+1.569,1.339,z+1.873,z,[[.571,.364,1.22,slate,0]]);
    B(l+.206,.481,z+.036,l+1.863,.941,z+.523,oak);
    for(const [i,m]of [denim,green,rust,ink].entries()){
      B(l+.245+i*.392,.514,z+.523,l+.611+i*.392,.891,z+.61+i*.04,m);
    }
  }else if(no===37){
    clothes(l+.161,r-.102,-1.476,1.744,.145,[[.414,.368,.817,coral,1],[.99,.391,1.225,denim,0],[1.628,.413,.887,lilac,3]],.49,tailored);
    clothes(l+.225,r-.143,-.49,2.116,.145,[[.447,.415,.809,green,1],[1.056,.46,1.296,tan,2],[1.789,.348,1.159,coral,0]],.49,tailored);
    clothes(l+.256,r-.165,-.308,5.387,3.607,[[.434,.377,.837,chalk,1],[1.028,.344,.714,coral,3],[1.634,.345,.889,lilac,1]],.354,tailored);
  }else if(no===29){
    clothes(l+.247,r-.154,1.317,z+1.73,z,[[.455,.374,1.232,denim,0],[1.048,.409,1.335,ink,0],[1.644,.399,1.243,camel,2]],.49,tailored);
    B(l+.186,.511,z+.044,r-.153,.998,z+.514,ink);
    for(let i=0;i<3;i++)for(let j=0;j<=i;j++){
      const x=l+.226+i*.718;
      B(x,.558,z+.514+j*.071,x+.613,.938,z+.583+j*.071,[green,slate,denim][i]);
    }
  }else if(no===27){
    B(l+.209,1.529,z+.016,r-.131,1.829,z+1.972,oak);
    for(let j=0;j<2;j++){
      const a=l+.094+j*1.641;
      clothes(a,a+1.575,.97,z+(j?1.764:1.592),z,[
        [.316,.297,j?.921:1.127,j?chalk:denim,j?1:0],
        [.832,.301,j?1.293:.853,j?rust:coral,j?2:1],
        [1.329,.317,j?1.168:1.005,j?green:tan,0]
      ]);
    }
  }
}
