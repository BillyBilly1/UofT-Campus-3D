// Rear gables flanking the library, set out from surveyed corners.
// The four-by-three groups of stone cross windows continue below the
// relieving arch. Their lower and upper lights are separate openings.
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { Z } from '../../../../simulation/campus/coordinates.js';
import { B,quad,rod,pole } from '../../core/geometry.js';
import { place } from '../design.js';
import { bay,cornice,elevation,gable,hip,mould,panel,rough,row,shaft,sides,
  brown,cut,iron,lead,shadow,stone,trim,slate } from './stone.js';
const flashing=new M(0x788382,.43),light=new M(0x7d929b,-7);
function capitals(x,z,r){
  pole(x,-.118,z,z+.134,r,trim,8,r*1.287);
  for(let k=0;k<=5;k++){
    const t=k*Math.PI/5;
    const p=(w,h)=>new V(x+w*Math.cos(t),-.118-w*Math.sin(t),z+h);
    rod(p(r,.135),p(r*1.617,.298),r*.337,cut,5,r*.216);
  }
  pole(x,-.118,z+.293,z+.374,r*1.62,trim,8);
}
function segmental(z){
  // Shallow, two-course arch over the highest group of four.
  const p=(k,r,d)=>{
    const t=.782*(2*k/22-1);
    return new V(r*Math.sin(t),d,z+r*Math.cos(t)-4.831);
  };
  for(let i=0;i<22;i++){
    const a=p(i,4.827,-.204),b=p(i+.962,4.827,-.204),
      c=p(i+.962,5.178,-.196),d=p(i,5.178,-.196);
    quad(a,b,c,d,trim);
    quad(a,a.add(new V(0,.216)),b.add(new V(0,.216)),b,shadow);
    quad(d,c,c.add(new V(0,.211)),d.add(new V(0,.211)),cut);
    for(const r of [4.746,5.209])rod(p(i,r,-.217),p(i+1,r,-.217),.057,cut,6);
  }
}
function mullioned(z,h,upper){
  const a=-3.047,b=3.047;
  const split=z+(upper?2.173:2.534);
  row(a,b,0,z,split,4,1.071,z+.214,split-.216);
  row(a,b,0,split,h,4,1.071,split+.151,h-.179);
  for(let i=0;i<=4;i++){
    const x=a+i*(b-a)/4;
    B(x-.139,-.127,z,x+.139,.061,h,trim);
    if(i===0||i===4){
      shaft(x,-.128,z+.236,h-.427,.151);
      capitals(x,h-.419,.159);
    }
  }
  B(a-.171,-.195,split-.142,b+.161,.087,split+.123,cut);
  for(const t of [z-.056,h+.024]){
    B(a-.294,-.132,t-.134,b+.287,.047,t+.049,shadow);
    B(a-.357,-.256,t+.048,b+.338,.111,t+.15,trim);
  }
}
function gableFront(r,eave,h,run,west){
  const span=4.813,base=eave-.242,high=base+(1-span/r)*(h-base);
  gable(0,0,high,span,h,run);
  for(const s of sides){
    const p=new V(s*r,0,base),q=new V(s*span,0,high),
      k=new V(q.x,0,base),d=new V(0,run);
    quad(...(s>0?[k,p,q,q]:[p,k,q,q]),stone);
    quad(...(s>0?[p,p.add(d),q.add(d),q]:[q,q.add(d),p.add(d),p]),slate);
    for(const [y,w] of [[-.027,.152],[-.129,.089]]){
      const offset=new V(0,y);
      rod(p.add(offset),q.add(offset),w,cut,7);
    }
    const a=s>0?3.046:-r,b=s>0?r:-3.046;
    for(const [z,t,low,top] of [
      [-.132,2.263,.55,1.739],
      [2.263,8.249,3.355,7.124],
      [8.249,14.316,9.192,13.277],
      [14.316,20.117,15.292,19.213],
      [20.117,base,20.931,22.619],
    ]){
      bay(a,b,0,z,t,t<22?1.782:1.147,low,top,t<20.16&&t>14&&west,t<2.41?brown:stone,t<22?2:1);
      for(const [l,u] of [[a,a+.951],[b-.972,b]]){
        rough(l,u,0,z+.214,t-.287);
      }
    }
    for(const t of [2.239,8.236,14.297,20.267,base-.121])cornice(a,b,0,t,.229);
    const x=s*3.382;
    shaft(x,-.121,8.269,19.877,.211,true);
    capitals(x,19.861,.207);
    shaft(x,-.107,20.246,24.823,.132);
    capitals(x,24.816,.139);
    const edge=s*(r-.182);
    B(edge-.183,-.112,.178,edge+.182,.079,base+.18,trim);
  }
  row(-3.046,3.046,0,-.144,2.268,3,1.219,.588,1.64,false,brown,2);
  cornice(-3.091,3.091,0,2.246,.326);
  let prev=2.268;
  for(const [z,t] of [[3.272,7.349],[9.039,13.261],[15.228,19.211]]){
    panel(-3.046,3.046,0,prev,z);
    rough(-3.041,3.041,0,prev+.162,z-.211);
    mullioned(z,t,z>14);
    prev=t;
  }
  panel(-3.046,3.046,0,prev,base);
  rough(-3.037,3.037,0,19.536,base-.087);
  segmental(20.927);
  const a=west?1.924:2.171;
  row(-a,a,0,base,high,3,west?.971:1.121,base+.353,high-.327,true);
  for(const s of sides){
    panel(s>0?a:-span,s>0?span:-a,0,base,high);
    rough(s>0?a+.088:-span,s>0?span:-a-.088,0,base+.047,high-.05);
    mould(s*(a+.552),-.062,high-1.242,.414,.181,.148,false,13,[trim,cut]);
  }
  B(-a-.359,-.22,base+.111,a+.35,.164,base+.258,cut);
  rod(new V(0,0,h-.121),new V(0,0,h+.633),.176,trim,8,.073);
  B(-.324,-.116,h-.166,.316,.261,h+.074,cut);
}
function roundWall(x,y,r,h,dir){
  // A low, shallow cap over the curved projecting bay, not a tall cone.
  const n=7,step=Math.PI/n,half=r*Math.tan(step/2);
  for(let i=0;i<n;i++){
    const a=(i-3)*step;
    const u=new V(dir*Math.cos(a),dir*Math.sin(a));
    const o=new V(x,y).add(u.scale(r));
    place(o,Z.cross(u),()=>{
      const pier=i%2!==1;
      for(const [z,top,lo,hi] of [
        [-.15,2.414,.596,1.76],[2.414,8.31,3.368,7.313],
        [8.31,14.819,9.046,13.577],[14.819,20.278,15.611,19.773],
        [20.278,h,20.937,h-.872],
      ]){
        if(pier){
          panel(-half,half,0,z,top);
          rough(-half,half,0,z+.186,top-.247);
        }else bay(-half,half,0,z,top,1.066,lo,hi,z>20);
        if(top>20.19||top<8.61)cornice(-half-.027,half+.028,0,top-.172,.185);
      }
      for(const s of sides){
        const p=s*(half-.139);
        shaft(p,-.076,8.382,h-1.064,.136);
        capitals(p,h-1.083,.133);
      }
      if(!pier){
        B(-.717,-.189,14.124,.714,.037,15.117,trim);
        B(-.603,-.224,14.25,.612,-.178,15.012,shadow);
        for(let j=0;j<8;j++){
          const k=j*Math.PI/4;
          rod(new V(0,-.234,14.627),new V(.459*Math.cos(k),-.266,14.619+.283*Math.sin(k)),.111,trim,6,.063);
        }
      }
    });
    const a1=o.add(Z.cross(u).scale(-half)),b1=o.add(Z.cross(u).scale(half));
    const p=new V(a1.x,a1.y,h+.033),q=new V(b1.x,b1.y,h+.033),k=new V(x,y,h+.433);
    quad(p,q,k,k,lead);
    rod(p,k,.043,flashing,5);
  }
}
function atticBand(a,b,h,n,west){
  for(const [z,t,lo,hi] of [[-.15,2.392,.58,1.636],[2.392,8.367,3.338,7.218],
    [8.367,14.321,9.313,13.403],[14.321,20.019,15.275,19.144],[20.019,h,20.915,h-.883]]){
    row(a,b,0,z,t,n,t>22?1.128:1.861,lo,hi,t<20.211&&t>14.336&&west,z<0?brown:stone,t>22?1:2);
    if(t>8.433||t<3.126)cornice(a,b,0,t-.161,t>22?.371:.231);
    rough(a,b,0,z+.071,lo-.197);
  }
}
function ridgeLight(){
  // Raised, two-sided strip straddling the east ridge.
  for(const s of sides){
    const point=(x,r)=>new V(x,74.992+s*1.939*r,32.716-1.451*r);
    const a=point(50.389,1),b=point(58.393,1),c=point(58.393,0),d=point(50.389,0);
    quad(...(s<0?[a,b,c,d]:[b,a,d,c]),light);
    for(let j=0;j<=18;j++){
      const x=50.389+j*8.004/18;
      rod(point(x,0),point(x,1),j%3===0?.066:.042,flashing,5);
    }
    for(const d of [0,.533,1])rod(point(50.389,d),point(58.393,d),.084,lead,6);
    for(const x of [50.389,58.393]){
      const a=point(x,1),b=point(x,0),c=new V(x,b.y,a.z);
      quad(a,b,c,c,lead);
      quad(b,a,c,c,lead);
    }
  }
}
export function northernEnd(west,stack){
  const s=west?-1:1;
  const inner=west?-40.92:41.16,outer=west?-64.64:65.49,breakX=west?-56.19:57.02,
    y=west?85.88:86.37,short=west?83.69:84.56,
    e=west?23.729:23.836,h=west?32.117:32.104;
  const centre=(inner+breakX)*.5,span=Math.abs(inner-breakX)*.5;
  elevation(centre,y,2,()=>gableFront(span,e,h,y-74.673,west));
  const width=Math.abs(breakX-outer);
  elevation(outer,short,2,()=>atticBand(west?-width:0,west?0:width,e,2,west));
  elevation(breakX,west?y:short,west?3:1,()=>{
    panel(0,y-short,0,-.148,e);
    rough(0,y-short,0,.164,e-.518);
    for(const z of [2.238,14.129,19.903,e-.147])cornice(0,y-short,0,z,.231);
  });
  const y0=west?64.561:65.055;
  const run=west?-42.16:44.47;
  const front=west?-62.65:62.82;
  for(const [l,r] of [[outer,front],[inner,run]]){
    const a=Math.min(l,r),b=Math.max(l,r);
    elevation(a,y0,0,()=>atticBand(0,b-a,e,1,west));
  }
  panel(Math.min(run,front),Math.max(run,front),y0,west?23.582:20.553,e);
  if(west){
    // Two steps at the outer end of the earlier wing.
    elevation(-64.64,67.62,3,()=>atticBand(0,67.62-y0,e,1,true));
    elevation(-64.64,short,3,()=>atticBand(0,short-78.88,e,1,true));
    elevation(-65.86,78.88,3,()=>atticBand(0,78.88-67.62,e,3,true));
    for(const sign of sides){
      elevation(sign>0?-65.86:-64.64,sign>0?67.62:78.88,sign>0?0:2,()=>{
        panel(0,1.22,0,.016,e);rough(0,1.22,0,.222,e-.274);
        for(const z of [2.261,14.202,19.833,e-.147])cornice(0,1.22,0,z,.231);
      });
    }
    elevation(-65.86,73.25,3,()=>gable(0,-.021,e-.09,5.672,28.287,9.433));
    B(-66.249,67.342,e-.128,-64.121,79.154,e+.115,lead);
  }else elevation(outer,y0,1,()=>atticBand(0,short-y0,e,5,false));
  const y1=west?69.75:70.37,y2=west?78.11:78.48;
  elevation(inner,west?y0:y1,west?1:3,()=>atticBand(0,y1-y0,e,1,west));
  elevation(inner,west?y2:y,west?1:3,()=>atticBand(0,y-y2,e,2,west));
  roundWall(inner,(y1+y2)*.5,(y2-y1)*.491,west?25.213:23.32,-s);
  hip(Math.min(inner,outer)-.361,Math.max(inner,outer)+.354,y0-.338,short+.373,e+.188,h-.341,7.724,(short-y0)*.495);
  if(!west)ridgeLight();
  if(west){
    // A gable rises directly behind the west projecting bay. This
    // carries the ridge almost to the parapet instead of a second hip.
    elevation(-40.939,74.179,1,()=>{
      gable(0,.039,e+.128,9.318,31.926,8.884);
      B(-9.38,-.031,e+.005,9.391,.447,e+.169,lead);
      for(const s of sides)rod(new V(s*9.157,-.073,e+.179),new V(0,-.073,31.834),.121,cut,6);
    });
    stack(-47.339,85.242,28.173,32.383,1.323);
    stack(-61.383,82.791,22.583,31.291,1.627);
    stack(-50.387,74.749,31.387,33.636,1.085);
  }else{
    stack(44.107,77.69,27.76,32.742,1.353);
    stack(64.94,77.968,23.67,28.961,1.487);
  }
}
