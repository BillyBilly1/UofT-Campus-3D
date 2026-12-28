// Chamber roof. The crest crosses the narrow south pavilion east–west.
// On the far side the stone range gives way to a much lower seam roof,
// visible between the two round flues. Heights are in legislative metres.
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { Z } from '../../../../simulation/campus/coordinates.js';
import { B,quad,pole,rod } from '../../core/geometry.js';
import { sides,slate,copper,lead,iron,stone,brown,cut,trim,panel,elevation,shaft,hip } from './stone.js';

const sky=new M(0x617375,.46),zinc=new M(0x717979,.44),
  ironwork=new M(0x34383b,.47),ridge=new M(0x536361,.42),air=new M(0x252a30,.21),
  sheets=[new M(0x474f59,.22),new M(0x4b545b,.22),new M(0x4c515a,.22),new M(0x454d56,.22)];
const base=33.156,top=53.821,crestX=3.441,front=15.238,back=16.412;
function pitchedRoof(){
  const low=[[-16.979,2.738],[16.979,2.738],[16.979,29.731],[-16.979,29.731]].map(([x,y])=>new V(x,y,base));
  const high=[[-crestX,front],[crestX,front],[crestX,back],[-crestX,back]].map(([x,y])=>new V(x,y,top));
  B(-16.998,2.706,32.958,16.998,29.765,base,lead);
  for(let i=0;i<4;i++){
    const j=(i+1)%4;
    const point=(s,t)=>{
      const p=low[i].add(low[j].sub(low[i]).scale(s)),
        q=high[i].add(high[j].sub(high[i]).scale(s));
      return p.add(q.sub(p).scale(t));
    };
    const normal=low[j].sub(low[i]).cross(high[i].sub(low[i])).unit();
    const n=67;
    for(let k=0;k<n;k++){
      const t=k/n,u=(k+1)/n;
      const a=point(0,t),b=point(1,t),c=point(1,u),d=point(0,u);
      const dr=normal.scale(.019);
      quad(a.add(dr),b.add(dr),c,d,sheets[k%4]);
      quad(a,b,b.add(dr),a.add(dr),ironwork);
      // The lighter dots on the leading edges are clips at the laps.
      if(k%6===4){
        const step=Math.max(2,Math.ceil(a.sub(b).len()/2.786));
        for(let h=0;h<step;h++){
          const x=(h+.493)/step;
          const p=point(x,t).add(normal.scale(.033));
          const u=point(x,t+.006).add(normal.scale(.039));
          rod(p,u,.024,zinc,4,.013);
        }
      }
    }
    rod(low[i],high[i],.124,ridge,8,.073);
    rod(high[i],high[j],.118,lead,8);
    rod(low[i].add(normal.scale(.157)),high[i].add(normal.scale(.063)),.036,zinc,6);
    const line=(u,h)=>point(u,1).add(Z.scale(h));
    rod(line(0,.293),line(1,.293),.041,ironwork,6);
    rod(line(0,.067),line(1,.067),.033,ridge,5);
    const count=i%2?4:22;
    for(let j=1;j<count;j++){
      const u=j/count;
      rod(line(u,.03),line(u,j%2?.413:.552),.044,lead,6,.019);
      for(const s of sides){
        rod(line(u,.128),line(u+s*.423/count,.267),.022,ridge,5,.012);
        rod(line(u,.293),line(u+s*.34/count,.403),.019,lead,5,.009);
      }
    }
  }
  quad(...high,slate);
  for(const p of high){
    pole(p.x,p.y,53.763,54.086,.172,lead,8);
    pole(p.x,p.y,54.061,54.231,.219,zinc,8);
    pole(p.x,p.y,54.231,54.947,.117,lead,8);
    for(const z of [54.433,54.594,54.797])pole(p.x,p.y,z,z+.086,.163,copper,8);
    rod(p.add(Z.scale(1.053)),p.add(Z.scale(55.5-top)),.167,ridge,8,.019);
  }
}
function leadSlope(a,b,y,t,z,h,w){
  const k=Math.ceil((b-a)/w);
  const point=(j,u,r=0)=>new V(a+(b-a)*j/k,y+(t-y)*u,z+(h-z)*u+r);
  for(let j=0;j<k;j++){
    quad(point(j,0),point(j+1,0),point(j+1,1),point(j,1),j%2?sky:ridge);
    rod(point(j,0),point(j,1),.041,zinc,5);
  }
  const n=Math.ceil((t-y)/2.716);
  for(let j=1;j<n;j++){
    const u=j/n;
    quad(point(0,u,.013),point(k,u,.013),point(k,u+.003,.02),point(0,u+.003,.02),lead);
  }
  for(const j of [0,k]){
    const q=[point(j,0),point(j,1),point(j,1,-4.811),point(j,0,-4.811)];
    quad(...(j===0?q:q.reverse()),brown);
  }
}
function backSlope(){
  // Two returns have different roof plans. The eastern roof contains
  // a glazed centre strip. It meets the small chamber chimney.
  B(-16.832,29.344,21.046,16.861,47.954,21.221,brown);
  leadSlope(-16.698,16.915,29.626,41.347,30.284,24.758,.646);
  leadSlope(-8.442,6.134,41.327,52.282,24.761,19.471,.646);
  for(const x of [-10.13,10.27]){
    B(x-.274,29.461,24.137,x+.289,33.191,30.491,brown);
    B(x-.346,29.388,30.351,x+.339,33.367,30.756,cut);
  }
  elevation(0,29.658,2,()=>{
    panel(-10.317,10.317,0,27.931,33.194);
    B(-10.387,-.123,30.176,10.42,.18,30.483,cut);
    for(let i=-13;i<=13;i++){
      B(i*.702-.111,-.177,32.534,i*.702+.112,.047,32.948,trim);
      if(i%2===0)B(i*.702-.106,-.205,32.001,i*.702+.111,.038,32.296,brown);
    }
  });
  hip(-17.119,-6.216,41.115,53.371,25.149,32.497,5.279,5.352);
  hip(5.319,17.077,35.977,53.829,25.179,32.426,5.137,5.871);
  for(const [x,y,u,t] of [[-17.119,41.115,-6.216,53.371],[5.319,35.977,17.077,53.829]]){
    B(x+.227,y+.284,21.054,u-.204,t-.308,25.026,brown);
    for(const a of [x,u])B(a-.068,y+.04,24.886,a+.075,t-.074,25.221,cut);
  }
  const x=11.196;
  B(x-.694,41.447,32.421,x+.694,48.098,32.565,sky);
  for(let j=0;j<9;j++)B(x-.749,41.476+j*.814,32.548,x+.738,41.531+j*.814,32.618,zinc);
  for(const s of sides){
    B(x+.672*s-.033,41.43,32.544,x+.672*s+.034,48.113,32.646,zinc);
  }
}
export function chimney(x,y,west){
  const z=west?45.224:45.368;
  pole(x,y,17.911,25.592,1.621,brown,14);
  shaft(x,y,25.106,z-1.471,1.486,true);
  for(let i=0;i<14;i++){
    const a=i*Math.PI/7;
    const at=(r,t)=>new V(x+r*Math.cos(a),y+r*Math.sin(a),t);
    rod(at(1.473,29.531),at(1.473,z-2.572),.092,brown,6);
    rod(at(1.474,z-2.594),at(1.662,z-2.067),.193,trim,7,.239);
  }
  for(const [t,r,m] of [[-2.213,1.792,cut],[-1.956,1.859,trim],[-1.591,1.927,brown],
    [-1.292,1.831,cut],[-1.016,1.721,stone],[-.781,1.886,trim],[-.498,1.932,cut]]){
    pole(x,y,z+t,z+t+.37,r,m,16);
  }
  pole(x,y,z-.14,z-.048,1.441,air,16);
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4;
    rod(new V(x,y,z-.016),new V(x+1.471*Math.cos(a),y+1.471*Math.sin(a),z-.019),.047,zinc,6);
  }
}
export function chamberRoof(){
  pitchedRoof();
  backSlope();
  chimney(-6.173,50.985,true);
  chimney(7.337,51.253,false);
}
