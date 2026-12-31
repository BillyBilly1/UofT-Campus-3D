// Fine serifs, a hairline return and the curled middle bar visible from
// Queen. Each blade is double-sided. No photographic or decal material.
import {M,B,X,Y,Z,v,beam,rod,place,quad,pi,tau,frame,text,iron,black,onyx,alloy} from './craft.js';
import {cable,glassLight,whiteMetal} from './queen-joinery.js';

const paper=new M(0xf1f4f9,1.606), enamel=new M(0xe2e4e9,.41),
  edge=new M(0x1c1d22,.339),aqua=new M(0x4dd17d,1.648);
function mast(x,y,z,w,h,deep){
  const point=(u,t)=>v(x+(u-1.488)*w/2.982,y,z+(t-.5)*h);
  const back=Y.scale(deep);
  function ribbon(points,closed=false){
    // Width is normal to the local tangent. The curved strokes narrow
    // at the top and base and thicken at the shoulder.
    const bars=points.map(([u,t,d],i)=>{
      const p=point(u,t);
      const [a,b]=points[(i===0?(closed?points.length-1:0):i-1)];
      const [c,f]=points[(i===points.length-1?(closed?0:i):i+1)];
      const axis=point(c,f).sub(point(a,b)).unit(),normal=axis.cross(Y).scale(h*d*.5);
      return [p.sub(normal),p.add(normal)];
    });
    for(let i=0;i<bars.length-(closed?0:1);i++){
      const [a,b]=bars[i],[c,d]=bars[(i+1)%bars.length];
      quad(a,c,d,b,paper);
      quad(a,a.add(back),c.add(back),c,enamel);
      quad(d,d.add(back),b.add(back),b,enamel);
      quad(a.add(back),b.add(back),d.add(back),c.add(back),enamel);
    }
    if(!closed){
      const [a,b]=bars[0],[c,d]=bars.at(-1);
      quad(a,b,b.add(back),a.add(back),enamel);
      quad(d,c,c.add(back),d.add(back),enamel);
    }
  }
  function stem(x,w){
    ribbon([[x-.119,.989,.025],[x+.126,.989,.025]]);
    ribbon([[x,.005,w],[x,.994,w]]);
  }
  stem(.137,.142);
  ribbon([[.012,.012,.029],[.311,.012,.029],[.462,.027,.052],[.536,.097,.065],[.568,.247,.031]]);
  for(let [c,t,r,d,n]of [[1.008,.5,.318,.494,26],[2.587,.5,.306,.491,32]]){
    const open=c<2;
    const loop=[];
    for(let j=0;j<n;j++){
      const a=open?.423+(tau-.826)*j/(n-1):tau*j/n;
      const s=Math.cos(a),k=Math.sin(a);
      loop.push([c+r*s,t+d*k,.019+.126*s*s]);
    }
    ribbon(loop,!open);
  }
  ribbon([[1.292,.711,.035],[1.296,.943,.029]]);
  ribbon([[1.296,.041,.027],[1.306,.306,.035]]);
  stem(1.584,.141);
  ribbon([[1.468,.013,.031],[1.823,.013,.027],[1.927,.031,.066],[2.012,.086,.098],
    [2.049,.167,.141],[2.048,.269,.137],[2.015,.365,.118],[1.953,.441,.087],
    [1.878,.488,.041],[1.768,.534,.026],[1.738,.567,.023],[1.747,.602,.026],
    [1.789,.609,.031],[1.836,.596,.034],[1.879,.552,.044],[1.917,.513,.057],
    [1.958,.544,.099],[1.997,.603,.117],[2.016,.691,.149],[2.007,.809,.135],
    [1.968,.89,.094],[1.916,.943,.062],[1.828,.979,.033],[1.604,.989,.025]]);
}
function blade(x){
  for(let t of [3.063,3.486]){
    B(x-.06,-.452,t-.018,x+.063,.021,t+.018,edge);
    B(x-.073,-.152,t-.061,x+.073,-.087,t+.06,black);
  }
  B(x-.083,-1.512,3.011,x+.083,-.271,3.553,black);
  B(x-.079,-1.537,3.058,x+.079,-1.498,3.51,enamel);
  B(x-.073,-1.546,3.067,x+.073,-1.534,3.505,paper);
  for(let sign of [-1,1])place(v(x+sign*.072,-.898),Y.scale(sign),()=>{
    B(-.602,-.021,3.024,.609,.027,3.538,edge);
    mast(0,-.026,3.277,1.031,.364,.009);
  });
}
function category(z,words,left,space,accent){
  B(left-.022,-.246,z-.124,6.389,-.161,z+.117,edge);
  let cursor=left;
  for(let [j,[word,w]]of words.entries()){
    text(word,cursor+w*.5,-.262,z,w,.168,paper);
    if(j===2&&accent){
      const e=cursor+w*2.44/6;
      beam(v(e-.019,-.266,z+.125),v(e+.011,-.266,z+.099),.013,.013,paper,Y);
    }
    cursor+=w;
    if(j<2){
      rod(v(cursor+space*.5,-.266,z),v(cursor+space*.5,-.249,z),.016,paper,8);
      cursor+=space;
    }
  }
}
export function brand(){
  blade(.204);blade(12.821);
  // Rails below the cornice, not a solid sign replacing the entrance.
  for(let u of [1.447,3.474,5.249,6.188,8.846,10.525]){
    B(u-.023,-.207,3.394,u+.024,.028,3.446,iron);
    B(u-.02,-.214,3.306,u+.023,-.173,3.826,black);
  }
  category(3.48,[['WINE',.753],['SPIRITS',1.335],['BEER',.796]],2.996,.214,false);
  category(3.223,[['VINS',.716],['SPIRITUEUX',1.924],['BIERES',1.129]],2.064,.25,true);
  for(let x of [8.719,9.137,9.754,10.207,10.672]){
    B(x-.012,-.136,3.374,x+.012,-.099,3.711,edge);
    B(x-.026,-.147,3.399,x+.027,-.078,3.553,edge);
  }
  mast(9.683,-.247,3.258,2.101,.739,.116);
}
export function neon(x,y,z,open){
  const w=open?.814:1.097;
  B(x-w/2,y+.018,z-.183,x+w/2,y+.067,z+.185,edge);
  text(open?'OPEN':'COLD BEER',x,y,z+.071,open?.459:.901,.091,aqua);
  text(open?'OUVERT':'BIERE FROIDE',x,y,z-.059,open?.701:1.047,.091,aqua);
  if(!open)beam(v(x-.332,y-.003,z+.019),v(x-.297,y-.003,z-.003),.009,.007,aqua,Y);
  for(let u of [x-w*.389,x+w*.389])B(u-.006,y+.03,z+.116,u+.007,y+.053,3.221,cable);
}
