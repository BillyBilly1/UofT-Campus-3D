// Porte-cochères. Local depth runs from the outside pier to the wing.
// The west entrance is reached up a pair of side stairs behind the curb.
// The east entrance threshold is retained at lane level pending a closer view.
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B,pole,rod } from '../../core/geometry.js';
import { vestibule } from './porch.js';
import { arch,mould,balustrade,bay,cornice,elevation,panel,rough,shaft,sides,
  stone,iron,lead,cut,brown,trim,shadow,warm,bronze } from './stone.js';
const shingle=new M(0x747778,.0219),ride=new M(0x898080,.0222),pavers=new M(0x958676,.0216);
function sideFlight(s){
  const z=.182;
  for(let j=0;j<6;j++){
    const x=s*(4.986-j*.355);
    const low=Math.min(x,x-s*.356),high=Math.max(x,x-s*.356);
    const top=z+(j+1)*.166;
    B(low,4.827,.119,high,6.866,top,brown);
    B(low-.019,4.818,top-.049,high+.02,6.873,top,cut);
    B(low,4.101,.132,high,4.837,top+.561,stone);
    B(low-.052,4.063,top+.521,high+.047,4.869,top+.675,trim);
    if(j===0||j===5)pole(x,4.468,.129,top+.773,.402,brown,12);
  }
  rod(new V(s*5.047,4.468,.979),new V(s*2.823,4.468,1.975),.246,cut,10);
  rod(new V(s*4.839,6.712,1.234),new V(s*2.709,6.712,2.219),.033,iron,7);
  for(const j of [0,2,4]){
    const a=new V(s*(4.839-j*.426),6.712,1.234+j*.197);
    rod(a,a.add(new V(0,.204,-.102)),.024,iron,6);
  }
  B(s*4.823-.369,4.093,.179,s*4.823+.369,4.838,.926,stone);
  for(let j=0;j<14;j++){
    const a=j*Math.PI/7;
    const p=new V(s*4.823+.217*Math.cos(a),4.468+.217*Math.sin(a),1.004);
    rod(p,p.add(new V(.139*Math.cos(a),.139*Math.sin(a),-.107)),.065,trim,5,.043);
  }
}
function pendant(x,y){
  pole(x,y,6.682,8.124,.038,iron,6);
  pole(x,y,6.534,6.737,.287,iron,8,.044);
  pole(x,y,6.007,6.539,.168,warm,6,.274);
  for(let i=0;i<6;i++){
    const t=i*Math.PI/3;
    const p=(r,z)=>new V(x+r*Math.cos(t),y+r*Math.sin(t),z);
    rod(p(.172,6.001),p(.279,6.541),.021,iron,5);
  }
  pole(x,y,5.928,6.049,.073,lead,8,.208);
  pole(x,y,5.818,5.963,.026,bronze,6,.082);
}
function entrance(east,depth){
  const y=east?5.697:6.872,z=east?.182:1.178;
  const d=east?5.988:7.166;
  vestibule(2.126,d,z,z+5.184);
  B(-2.389,y-.246,z-.177,2.389,d+.398,z,trim);
  for(const s of sides){
    const u=s*2.257;
    B(u-.168,y-.173,z,u+.168,d+.097,z+5.271,trim);
    shaft(u,y-.214,z+.068,z+3.208,.141,true);
    B(u-.316,y-.264,z+3.188,u+.316,y+.102,z+3.382,cut);
    panel(s<0?-5.081:2.187,s<0?-2.187:5.081,y,.019,8.117,stone);
    rough(s<0?-5.073:2.493,s<0?-2.493:5.073,y,1.484,7.811);
    if(!east)sideFlight(s);
    elevation(s*5.082,0,s>0?1:3,()=>{
      const l=s>0?y:-depth,r=s>0?depth:-y;
      bay(l,r,0,.073,8.533,1.278,4.513,6.647,false,stone);
      rough(l,r,0,.647,4.401);
      rough(l,r,0,6.863,8.271);
      cornice(l-.053,r+.046,0,8.474,.227);
    });
  }
  panel(-2.254,2.254,y,z+5.141,8.15,stone);
  B(-2.599,y-.23,z+5.102,2.599,d+.013,z+5.342,trim);
  B(-2.81,y-.321,z+5.328,2.81,d+.051,z+5.528,cut);
  if(!east){
    B(-2.889,4.102,.093,2.889,y+.147,z-.092,stone);
    B(-2.933,4.021,z-.132,2.933,y+.22,z,pavers);
    B(-3.078,4.042,z,3.078,4.806,z+.571,brown);
    B(-3.104,3.977,z+.559,3.104,4.854,z+.726,cut);
  }
}
function outerPier(s){
  const x=s*4.407;
  B(x-.737,-.467,.061,x+.737,.722,8.484,stone);
  B(x-.801,-.575,.177,x+.801,.788,1.138,brown);
  B(x-.781,-.624,1.124,x+.781,.841,1.372,cut);
  shaft(s*3.958,-.345,1.369,4.024,.318,true);
  shaft(s*4.958,.652,1.369,4.177,.278);
  pole(s*4.995,-.288,.154,1.391,.579,brown,10);
  for(let j=0;j<22;j++)pole(s*4.995,-.288,1.357+j*.342,1.707+j*.342,j%3===0?.471:.451,stone,10);
  for(const z of [1.346,8.627,9.067,9.827])pole(s*4.995,-.288,z,z+.122,.534,trim,10);
  pole(s*4.995,-.288,8.697,9.798,.392,brown,10);
  B(x-.847,-.617,3.839,x+.836,.839,4.032,cut);
}
function overhead(depth,east){
  B(-5.089,-.481,8.034,5.089,depth,8.448,stone);
  for(let i=0;i<7;i++){
    const x=(i-3)*1.199;
    B(x-.092,.212,7.837,x+.094,6.878,8.066,brown);
    B(x-.049,.209,7.809,x+.048,6.879,7.883,cut);
  }
  for(let i=0;i<5;i++){
    const y=.347+i*1.33;
    B(-4.489,y-.063,7.894,4.487,y+.066,8.061,trim);
  }
  for(const s of sides){
    pendant(s*3.334,2.717);
    for(const y of [1.034,4.971]){
      pole(s*1.746,y,7.903,8.028,.17,lead,10);
      pole(s*1.746,y,7.887,7.918,.135,warm,10);
    }
  }
  B(-5.137,-.533,8.445,5.139,depth,8.612,lead);
  B(-4.879,-.051,8.576,4.876,depth,8.685,shingle);
  for(let j=0;j<10;j++){
    const x=(j-4.5)*.928;
    B(x-.018,-.034,8.678,x+.018,depth,8.716,iron);
  }
  for(const x of (east?[-2.09,1.944]:[-2.578,0,2.581])){
    B(x-.673,3.687,8.667,x+.652,5.226,8.813,lead);
    B(x-.574,3.808,8.813,x+.571,5.111,8.883,trim);
    B(x-.459,3.921,8.883,x+.469,4.971,8.908,iron);
    for(let j=0;j<6;j++){
      const u=x-.406+j*.164;
      B(u-.026,3.937,8.903,u+.025,4.96,8.947,lead);
    }
  }
}
export function carriage(east){
  const x=east?75.19:-73;
  elevation(x,36.79,east?1:3,()=>{
    const depth=east?8.65:9.037;
    B(-5.743,-.818,.113,5.743,depth,.182,ride);
    for(let i=0;i<15;i++){
      const u=(i-7)*.708;
      B(u-.013,-.68,.179,u+.013,4.26,.188,pavers);
    }
    entrance(east,depth);
    arch(0,-.47,3.987,3.676,8.328,.732);
    mould(0,-.479,3.987,3.676,.138,.117,false,23,[cut]);
    mould(0,-.481,3.987,3.816,.464,.126,false,25,[stone,trim]);
    cornice(-5.156,5.156,-.451,8.433,.295);
    balustrade(-4.979,4.979,-.31,8.615);
    for(const s of sides){
      outerPier(s);
      elevation(s*5.057,0,s>0?1:3,()=>{
        const mid=s*(east?2.58:2.281),r=east?1.878:1.581;
        arch(mid,0,4.162,r,8.345,.699);
        mould(mid,-.026,4.162,r,.137,.167,false,17,[cut]);
        mould(mid,-.021,4.162,r+.142,.492,.147,false,17,[trim,stone]);
        rough(mid-r,mid+r,0,4.165,8.152,(l,h,z)=>{
          const x=l>mid?l-mid:Math.max(0,mid-h);
          return x*x+(z-4.16)**2>(r+.642)**2;
        });
        const back=east?5.643:6.821;
        rough(s>0?mid+r:-back,s>0?back:mid-r,-.017,4.241,8.199);
        rough(s>0?-.414:mid+r,s>0?mid-r:.413,0,1.452,8.131);
        for(let i=0;i<14;i++){
          const u=s*(.541+i*.471);
          B(u-.212,-.174,8.003,u+.213,.037,8.117,trim);
        }
        cornice(s>0?-.398:-depth,s>0?depth:.398,0,8.43,.296);
        balustrade(s>0?.029:-depth,s>0?depth:-.029,0,8.613);
      });
      const t=east?4.998:4.24;
      for(let i=0;i<21;i++){
        const h=1.392+i*.348;
        pole(s*4.993,-.307,h,h+.329,.491,brown,12);
        pole(s*4.993,-.307,h+.303,h+.319,.505,trim,12);
      }
      for(let i=0;i<18;i++){
        const u=s*(4.69+i*.011);
        B(u-.481,-.692,1.412+i*.377,u+.468,-.442,1.724+i*.377,stone);
      }
      B(s*4.629-.453,t-.398,east?.134:1.038,s*4.629+.453,t+.409,8.39,stone);
      shaft(s*4.996,t-.021,1.116,4.237,.312);
      if(east)B(s*4.617-.468,4.435,.108,s*4.617+.467,5.819,8.468,stone);
      else B(s*4.638-.453,4.401,4.138,s*4.638+.45,6.882,8.431,stone);
    }
    overhead(depth,east);
  });
}
