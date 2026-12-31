// Attachment 7 establishes four approaches on the south side. The
// as-built gallery shows a pale pier grid, a recessed metal entrance
// with slatted soffit, and the circular opening in the timber lobby.
// Dimensions and alignment of the interior to individual lights inferred.
import {B,v,quad,rail,stile,side,under,panel,pipe,lights,line,iron,brass,cream,stone,lead,ink,
  glass,paint,glow,limestone,fir,maple,wall,ring,zinc,oak,ash} from './detail.js';
import {darcySouth,lobbyHalfWidth,lobbySetback} from './darcy-axis.js';
function vestibule(x,r,main){
  const l=x-r,u=x+r,d=lobbySetback(main);
  const finish=main?cream:zinc;
  for(const y of [d,d+2.319]){
    panel(l+.021,u-.019,y+.047,.198,3.994,glass);
    for(const p of [l+.046,x,u-.046])stile(p-.042,y-.041,.17,p+.042,y+.093,3.992,finish);
    for(const z of [.163,2.748,3.89])rail(l,y-.056,z,u,y+.073,z+.102,finish);
    for(const s of [-1,1]){
      const a=x+s*.149;
      pipe(a,y-.119,.889,1.646,.022,main?brass:iron,8);
      for(const z of [.924,1.611])B(a-.024,y-.126,z-.023,a+.024,y+.047,z+.028,iron);
    }
  }
  under(l,u,0,4.61,.167,stone);
  under(l,u,0,4.61,3.994,lead,true);
  for(const p of [l,u])side(p,0,4.61,.167,3.994,limestone,p===u);
  panel(l,u,4.61,.167,3.994,main?oak:ash);
  B(l,-.092,.059,u,d+.164,.177,limestone);
  B(l,-.047,3.993,u,.221,4.691,limestone);
  if(main){
    B(l-.287,-1.496,3.416,u+.258,.149,3.778,iron);
    B(l-.222,-1.517,3.46,u+.211,-1.493,3.745,cream);
    for(let p=l-.207;p<u+.179;p+=.086)
      B(p,-1.483,3.372,p+.064,.317,3.419,maple);
    line('THE DARCY',x,-1.545,3.602,2.169,.226,wall.ox,0);
    for(const p of [l+.211,u-.217])pipe(p,-1.135,3.352,3.412,.073,glow);
    B(l-.519,-.081,.927,l-.131,.034,1.612,lead);
    line('140',l-.325,-.099,1.451,.304,.122,cream,0);
    for(let k=0;k<5;k++)panel(l-.451,l-.202,-.092,1.033+k*.059,1.051+k*.059,brass);
    for(const p of [l-.316,u+.312])B(p-.05,-.162,2.493,p+.051,-.043,2.918,iron);
    // A true open ring. The sight line through the arch ends at the
    // recessed desk and rear wall rather than an opaque circular decal.
    ring(x,3.317,1.644,1.204,1.486,iron,.145,36);
    ring(x,3.382,1.644,1.173,1.465,brass,.038,36);
    for(const p of [x-.749,x+.749])pipe(p,3.661,.189,3.613,.031,brass);
    B(x-.709,3.967,.192,x+.722,4.544,1.133,stone);
    B(x-.792,3.907,1.116,x+.801,4.541,1.189,cream);
    B(x-.31,4.284,1.183,x+.215,4.341,1.54,lead);
    B(l+.032,3.145,3.204,u-.034,3.681,3.237,glow);
  }else{
    for(const p of [l+.093,u-.087])B(p-.036,.021,.148,p+.036,.318,4.012,lead);
    B(l+.087,3.961,.189,u-.086,4.556,.747,oak);
    B(l+.117,3.312,3.116,u-.129,3.641,3.17,glow);
    B(l+.138,4.528,1.136,u-.118,4.596,2.449,lead);
  }
}
function bay(l,r,k){
  const w=r-l,x=(l+r)*.5;
  panel(l,r,0,.061,.427,lead);
  panel(l,r,0,3.88,4.691,limestone);
  lights(l,r,.427,3.88,Math.max(2,Math.round(w/1.39)),iron,0,2.572);
  for(const u of [l+.047,r-.041])B(u-.043,-.029,.398,u+.04,.114,3.949,iron);
  B(l,-.148,.338,r,.18,.463,lead);
  B(l,-.143,3.813,r,.127,3.962,stone);
  B(l+.18,.466,3.438,r-.186,.552,3.499,glow);
  if(k===0||k===3){
    // Lobby and lounge. The operator photos show red upholstery, low
    // round stools, small brass tables and a warm wood-lined wall.
    for(let j=0;j<Math.floor(w/.217);j++){
      const p=l+j*.217;
      panel(p+.005,p+.211,2.369,.446,3.81,j%3===1?fir:maple);
    }
    B(l+.115,1.44,.447,r-.262,2.23,.874,wall.rust);
    B(l+.14,1.98,.857,r-.317,2.238,1.468,paint.wine);
    for(const p of [l+.49,x,r-.626]){
      pipe(p,.767,.434,.926,.257,p===x?brass:paint.rose,10);
      pipe(p,.767,.921,.982,p===x?.34:.239,p===x?stone:paint.rose,11);
    }
    for(const p of [x-.821,x+.812]){
      pipe(p,1.003,2.681,3.79,.015,ink);
      pipe(p,1.003,2.536,2.709,.116,glow);
    }
  }else if(k===1){
    for(let col=0;col<6;col++)for(let j=0;j<6;j++){
      const p=l+.24+col*(w-.48)/6,u=p+(w-.48)/6-.017,z=.849+j*.309;
      B(p,1.438,z,u,1.776,z+.286,ash);
      panel(p+.028,u-.065,1.427,z+.161,z+.187,brass);
    }
    B(l+.081,1.201,.449,r-.084,1.887,.861,oak);
  }else if(k===2){
    B(l+.107,.967,.449,r-.117,1.781,1.196,maple);
    B(l+.084,.933,1.169,r-.074,1.824,1.276,stone);
    for(const p of [l+.674,r-.648]){
      B(p-.245,1.242,1.266,p+.211,1.313,1.57,ink);
      B(p-.087,1.198,1.57,p+.103,1.333,1.599,cream);
    }
    B(x-.572,2.36,1.43,x+.628,2.432,2.77,lead);
    ring(x,2.349,2.134,.407,.444,brass,.043,21);
  }else if(k===4||k===6){
    // Break up the uninterrupted leasing screen at the two returns.
    const desk=k===4?l+.232:x;
    for(let u=l+.142;u<r-.157;u+=.207)
      B(u,2.173,.47,u+.067,2.312,3.476,k===4?oak:maple);
    B(desk,1.173,.441,r-.201,1.779,1.066,iron);
    B(desk-.044,1.128,1.063,r-.162,1.836,1.132,limestone);
    for(const u of [desk+.218,r-.427]){
      pipe(u,1.418,1.131,1.207,.119,brass);
      pipe(u,1.418,1.205,1.578,.026,iron);
      pipe(u,1.418,1.533,1.792,.139,glow,11);
    }
    if(k===6){
      pipe(l+.518,.951,.436,.852,.257,wall.honey,12);
      for(let j=0;j<6;j++){
        const y=.948+.124*Math.sin(j),u=l+.516+.173*Math.cos(j);
        pipe(u,y,.819,1.273+.079*j,.031,paint.spruce);
      }
    }
  }else if(k===5){
    // Pale stone and open shelving, with a break in front of the door.
    B(l+.117,2.015,.453,r-.126,2.306,3.074,ash);
    for(const z of [.749,1.31,1.786,2.492]){
      B(l+.196,1.612,z,r-.217,2.194,z+.061,maple);
      B(l+.202,1.637,z-.032,r-.252,1.703,z,glow);
    }
    for(const [n,h,m]of [[0,.31,wall.rose],[1,.182,cream],[2,.323,oak]]){
      const u=l+.476+n*(w-.891)*.5;
      B(u-.164,1.687,1.847,u+.186,1.987,1.847+h,m);
      B(u-.104,1.71,1.371,u+.111,1.994,1.528,iron);
    }
  }else{
    // Leasing display, no shop name inferred from the OAR.
    B(l+.094,.537,.474,r-.106,.594,1.65,lead);
    line('DARCY',x,.51,1.275,w-.461,.285,wall.ox);
    for(let j=0;j<4;j++)panel(l+.286,r-.36-.167*j,.514,.683+j*.087,.71+j*.087,cream);
    B(l+.154,1.782,1.143,r-.194,2.313,1.342,stone);
    for(const p of [l+.372,x,r-.335])pipe(p,1.937,1.342,1.667,.118,wall.honey);
  }
}
export function south315(w){
  let start=0,k=0;
  const pier=(a,b)=>{
    B(a,-.061,.056,b,.109,.561,lead);
    B(a,-.037,.56,b,.102,4.69,limestone);
    for(let z=.732;z<4.651;z+=.54)panel(a,b,-.039,z,z+.013,stone);
  };
  function run(a,b){
    const count=Math.max(1,Math.round((b-a)/3.891));
    for(let j=0;j<count;j++){
      const l=a+(b-a)*j/count,r=a+(b-a)*(j+1)/count;
      pier(l,l+.329);
      bay(l+.329,r-.326,k++);
      pier(r-.326,r);
    }
  }
  for(const [i,s] of darcySouth.entries()){
    const x=w*s,r=lobbyHalfWidth(i);
    if(x-r-start>2.128)run(start,x-r);
    else pier(start,x-r);
    vestibule(x,r,i===3);
    start=x+r;
  }
  run(start,w);
}
