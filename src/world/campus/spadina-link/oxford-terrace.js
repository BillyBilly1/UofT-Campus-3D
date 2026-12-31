import {pairEnd} from '../../../simulation/kensington-well.js';
import {veranda,verandaDepth} from './baldwin-porches.js';
import {twins,timberPorch,roofWings} from './baldwin-houses.js';
import {place} from './market-joinery.js';
// Two paired Italianate houses and a separate, gabled Victorian at
// Oxford. The ecclesiastical arches and verandas are based on Toronto's
// Kensington Market HCD vol. 2, pp. 171–172. Upper Baldwin is measured
// in plan; porch, dormer and entrance details there are estimates.
import {B,v,M,rod,quad,tri,pipe,under,side,paint,lit,wall,cream,iron,rail,
  brass,lead,zinc,ash,limestone,shadow,satin,glass,maple,fir,tar,glow,ink,
  ellipse,ring,line,ledge,arc,shade,blade,casing,panel,sash,
  gable,stack,door,display} from './market-joinery.js';
const whiteBrick=new M(0xd9d6c8,.0215), milk=new M(0xece5d3,.24),
  barn=new M(0x6e2821,.0215), plum=new M(0x602c30,.0218),
  ochre=new M(0xc58547,.0215),teal=new M(0x224947,.0218),
  buff=new M(0xd6bd92,.0214),blue=new M(0x294161,.0218);

function spindle(x,y,z,t,trim,heavy=false){
  const r=heavy?.114:.076;
  B(x-r,y-r,z,x+r,y+r,z+.384,trim);
  pipe(x,y,z+.359,t,r*.832,trim,8);
  for(const [d,k] of [[z+.387,1.23],[z+.48,1.07],[t-.241,1.04],[t-.16,1.46],[t-.075,1.69]])
    B(x-r*k,y-r*k,d,x+r*k,y+r*k,d+.078,trim);
}
function eaves(a,b,y,z,trim) {
  B(a,y-.132,z-.14,b,.048,z+.027,trim);
  B(a-.05,y-.174,z-.018,b+.049,.067,z+.077,lead);
  for(let x=a+.152;x<b-.122;x+=.296)B(x-.049,y-.098,z-.226,x+.049,y+.138,z-.111,trim);
}
function porch(e,z,trim,top){
  const {l,r}=e,{front,d,endPosts,fence,newel,s,t}=veranda(e);
  B(l+.032,-d,.078,r-.032,.077,.165,limestone);
  B(l+.018,-d,z-.084,r-.018,.028,z+.028,top);
  eaves(l+.009,r-.009,front,z,trim);
  for(const x of endPosts)spindle(x,front,.159,z-.093,trim,true);
  if(!fence)return;
  if(newel!==null)spindle(newel,front,.161,z-.086,trim);
  if(t-s>.415)rail(s,front,.194,t,front+.088,.245,trim);
  if(t-s>.415)rail(s,front,1.027,t,front+.099,1.114,trim);
  for(let u=s+.113;u<t-.051;u+=.131)
    B(u-.018,front+.026,.219,u+.018,front+.069,1.083,trim);
}
// A true sidelight and lintel between the casing and the masonry opening.
export function hall(e,z,brick,trim,leaf,arch=false){
  const {a,b,l,r}=e;
  const h=Math.min(e.stairs?z-.132:2.491,z-.129);
  if(e.stairs){
    const [n,rise,run,front]=e.stairs, dz=n*rise,x=e.x;
    const [loEdge,hiEdge]=e.shared??[x-.644,x+.644];
    const rail=e.shared?(e.no==='20'?cream:iron):e.no==='39'||e.no==='41'?iron:trim;
    const wood=e.shared?(e.no==='20'?iron:maple):e.no==='39'?paint.wine:e.no==='41'?plum:lead;
    for(let i=0;i<n;i++){
      const lo=-front-i*run,hi=i?lo+run:e.d+.018,top=.145+dz-i*rise;
      B(loEdge,lo,.115,hiEdge,hi,top-.034,wood);
      B(loEdge,lo,top-.034,hiEdge,hi,top,e.shared?(e.no==='20'?lead:maple):i?trim:wood);
    }
    const rails=e.shared?[e.no==='20'?loEdge+.041:hiEdge-.041]:[x-.603,x+.603];
    for(const u of rails){
      for(let i=0;i<n;i++){
        const y=-front-i*run+.069,z=.145+dz-i*rise;
        if(i||!e.shared)pipe(u,y,z,z+.826,.024,rail,6);
        if(i)rod(v(u,y,z+.812),v(u,y+run,z+.812+rise),.034,rail,6);
      }
      const end=e.shared?pairEnd:0;
      if(e.shared){
        for(const y of [-front+.069,end]){
          pipe(u,y,.145+dz,.145+dz+.846,.034,rail,8);
          pipe(u,y,dz+.979,dz+1.028,.034,brass,8);
        }
      }else pipe(u,-front+.073,.145+dz,.145+dz+.846,.041,rail,6);
      for(const t of [.403,.957])rod(v(u,-front+.069,dz+t),v(u,end,dz+t),.034,rail,6);
      for(let d=.167-end;d<front-.074;d+=.158)
        pipe(u,-d,dz+.178,dz+.934,.013,rail,5);
    }
    place(v(0,0,dz),v(1,0,0),()=>door({...e,plateFace:-.103},h-dz,trim,true,leaf));
  }else door({...e,plateFace:-.103},h,trim,true,leaf);
  panel(a,b,0,h,z,brick);
  B(a-.132,-.089,h,b+.13,.068,h+.132,trim);
  for(const [s,t] of [[l,a],[b,r]]){
    if(e.id===140207 && e.no==='41' && s===b){
      // HCD plate 171. Paired narrow, round-headed lights to the right
      // of the steps, with a masonry mullion and two separate arches.
      const mid=(s+t)*.5;
      for(const [l,r] of [[s,mid],[mid,t]])sash(l,r,0,z,brick,'r',plum,limestone);
      B(mid-.074,-.066,.193,mid+.074,.042,z-.204,limestone);
      for(const u of [s+(mid-s)/2,mid+(t-mid)/2]){
        B(u-.417,-.124,z*.218-.107,u+.417,.069,z*.218-.061,plum);
      }
    }else if(t-s>1.178)sash(s,t,0,z,brick,arch?'a':'t',trim,limestone);
    else panel(s,t,0,0,z,brick);
    const c=s===l?t-.038:s+.038;
    B(c-.032,-.042,.121,c+.032,.074,h,trim);
  }
}
export function oxford(e,h){
  const {l,r,no}=e,w=r-l;
  if(no==='43'||no==='43B')return oxford43(e,h);
  const white=no==='39',trim=white?milk:plum,skin=white?whiteBrick:wall.cream;
  hall({...e,id:140207},3.137,skin,trim,white?milk:maple,true);
  porch(e,3.034,trim,tar);
  // HCD 171. The painted wood porch returns at the stair rail. Its
  // neighbour has a low iron guard and a different platform elevation.
  const s=white?l+.138:e.x+.646,t=white?e.x-.646:r-.148;
  const deck=.145+e.stairs[0]*e.stairs[1],guard=white?milk:iron;
  B(s,-1.874,.148,t,.038,deck-.051,white?whiteBrick:wall.cream);
  B(s,-1.89,deck-.051,t,.042,deck,trim);
  for(const z of [deck+.066,deck+.774])
    B(s,-1.831,z,t,-1.758,z+(white?.074:.038),guard);
  for(let u=s+.116;u<t-.043;u+=white?.147:.129){
    pipe(u,-1.792,deck+.091,deck+.785,white?.023:.012,guard,6);
    if(white)pipe(u,-1.792,deck+.299,deck+.429,.048,milk,6);
  }
  const newel=white?t:s;
  spindle(newel,-1.802,deck,2.86,trim);
  // The enclosed paired balcony belongs to 39 only.
  if(white){
    for(const z of [3.214,3.872]){
      B(l+.048,-1.856,z,r-.023,-1.749,z+.063,milk);
      for(const u of [l+.085,r-.076])B(u-.038,-1.81,z,u+.038,.026,z+.065,milk);
    }
    for(let x=l+.17;x<r-.127;x+=.146){
      pipe(x,-1.798,3.248,3.893,.022,milk,5);
      pipe(x,-1.798,3.451,3.609,.043,milk,6);
    }
    for(const u of [l+.085,r-.076])for(let y=-1.737;y<-.035;y+=.166)
      pipe(u,y,3.251,3.915,.024,milk,6);
  }else{
    B(l+.017,-1.948,2.722,r-.018,-1.726,2.878,wall.brown);
    B(l+.042,-1.978,2.846,r-.047,-1.937,2.895,ochre);
    pipe(r-.169,-.19,.152,h,.042,iron,8);
    const y=-1.812;
    // The cap rail turns back to the wall at the outer porch post.
    for(const z of [deck+.104,deck+.763])B(t-.064,y,z,t-.031,.014,z+.039,iron);
    for(let v=y+.103;v<-.044;v+=.133)pipe(t-.047,v,deck+.121,deck+.791,.012,iron,5);
    for(let u=s+.171;u<t-.243;u+=.384){
      const center=deck+.537;
      for(const sign of [-1,1]){
        rod(v(u,y,center-.137),v(u+.083*sign,y,center),.009,iron,4);
        rod(v(u+.083*sign,y,center),v(u,y,center+.137),.009,iron,4);
      }
    }
  }
  // Outer bays project beyond the party-wall pair. Their brick cheeks
  // carry the head mouldings, with a shallow rolled cap above.
  const cut=l+w*(white?.507:.473);
  for(const [a,b] of [[l,cut],[cut,r]]){
    const outer=(a===l)===white;
    const x=(a+b)/2,run=outer?.516:0,y=outer?-.612:0,z=3.137;
    const rad=(b-a-2*run)*.291,head=h-.162*(h-z),spring=head-Math.min(rad,(h-z)*.248);
    place(v(0,y,0),v(1,0,0),()=>sash(a+run,b-run,z,h,skin,'r',trim,trim));
    if(outer){
      // HCD vol. 2 p.171. Round shoulders on the two end bays meet
      // a straight fanlight. Each end has a swept cornice and a returned
      // band at the storey break. The bay below remains an open veranda.
      under(a+run,b-run,y,0,z,cream,true);
      under(a+run,b-run,y,0,h,lead);
      for(const sign of [1,-1]){
        const u=sign===1?a:b;
        const p=(j,height,d=0)=>{
          const theta=j*Math.PI/18;
          return v(u+sign*(run-(run+d)*Math.cos(theta)),(y-d)*Math.sin(theta),height);
        };
        for(let j=0;j<9;j++){
          const face=[p(j,z),p(j+1,z),p(j+1,h),p(j,h)];
          if(sign<0)face.reverse();
          quad(...face,skin);
          for(const [height,m]of [[h,lead],[z,cream]]){
            const q=[v(u+sign*run,0,height),p(j,height),p(j+1,height)];
            if((height===z)===(sign>0))q.reverse();
            tri(...q,m);
          }
        }
      }
      // A continuous rounded hood sweeps further forward than the sash.
      for(let j=0;j<22;j++){
        const pt=(i,height,k=0)=>{
          const theta=i*Math.PI/22;
          return v(x-((b-a)*.5+k)*Math.cos(theta),(-.815-k)*Math.sin(theta),height);
        };
        for(const [t,offset,rad,m]of [[h-.191,.045,.051,trim],[h+.06,.08,.093,trim],
           [h+.154,.117,.042,lead],[z+.067,.027,.061,trim]]){
          rod(pt(j,t,offset),pt(j+1,t,offset),rad,m,6);
        }
        quad(pt(j,h-.176),pt(j+1,h-.176),pt(j+1,h+.113),pt(j,h+.113),skin);
        tri(v(x,0,h+.177),pt(j,h+.113),pt(j+1,h+.113),lead);
        tri(v(x,0,h-.157),pt(j+1,h-.176),pt(j,h-.176),cream);
        if(j%2===1)rod(pt(j,h-.163,.036),pt(j,h+.014,.036),.031,trim,5);
      }
      if(!white){
        const sill=z+.218*(h-z);
        B(x-.413,y-.276,sill,x+.413,y+.078,sill+.357,cream);
        for(let j=0;j<7;j++)B(x-.356,y-.291,sill+.058+j*.039,x+.224,y-.273,sill+.073+j*.039,lead);
        B(x+.262,y-.293,sill+.079,x+.347,y-.261,sill+.284,satin);
      }
    }
    arc(x,y-.165,spring,rad+.107,head-spring+.096,.089,trim,16);
    if(white)arc(x,y-.113,spring,rad+.249,head-spring+.227,.048,milk,16);
    for(const q of [x-rad-.109,x+rad+.109]){
      B(q-.087,y-.25,spring-.123,q+.098,y+.06,spring+.064,trim);
      B(q-.068,y-.188,spring-.248,q+.069,y+.033,spring-.113,trim);
    }
    if(white)B(x-.089,y-.31,head-.046,x+.089,y-.066,head+.262,cream);
  }
  eaves(white?cut:l,white?r:cut,-.172,h-.036,trim);
}
// HCD 172. The front polygon includes a porch return. The north ends
// of the two porch roofs line up. The white and blue doors are at the
// rear of the same porch. 43B denotes the second leaf in the walk test,
// not an additional address on the door.
const frost = new M(0xd7d9c6,.0218);
const midnight = new M(0x18334a,.0218);
const redClay = new M(0x99423c,.0215);
const weathered = new M(0x524345,.144);
const panelGreen = new M(0x4d7863,.0218);
function fork(x,y,z,d) {
  const p=v(x,y,z),q=v(x+.294*d,y,z+.403);
  rod(p,q,.028,plum,6);
  rod(p,v(x+.079*d,y,z+.402),.017,plum,5);
  rod(q,v(x+.061*d,y,z+.118),.019,plum,5);
  for(const a of [x+.071*d,x+.153*d,x+.235*d])B(a-.021,y-.061,z+.389,a+.026,y+.068,z+.528,plum);
}
// The loft sash is behind the gable plane. Split the brickwork around it
// so neither the shingle deck nor a continuous triangle covers the glass.
export function pointedFront(l,r,z,h,depth,wallM,trim,round=false) {
  const x=(l+r)*.5,w=(r-l)*.5;
  const half=round?.575:.488, a=x-half,b=x+half;
  const high=z+h*(1-half/w);
  const p=v(l,0,z),q=v(r,0,z),apex=v(x,0,z+h);
  tri(p,v(a,0,z),v(a,0,high),wallM);
  tri(v(b,0,z),q,v(b,0,high),wallM);
  tri(v(a,0,high),v(b,0,high),apex,wallM);
  sash(a,b,z,high,wallM,round?'r':'w',round?midnight:trim,wallM);
  const ul=v(l-.057,-.239,z-.093),ur=v(r+.057,-.239,z-.093),up=v(x,-.239,z+h+.11);
  const d=v(0,depth+.239,0);
  for(const [left,right]of[[ul,up],[up,ur]]){
    quad(left,right,right.add(d),left.add(d),weathered);
    const leftUnder=left.sub(v(0,0,.159)),rightUnder=right.sub(v(0,0,.159));
    quad(leftUnder,rightUnder,right,left,trim);
    quad(leftUnder,leftUnder.add(d),rightUnder.add(d),rightUnder,paint.charcoal);
    quad(rightUnder.add(d),leftUnder.add(d),left.add(d),right.add(d),trim);
    rod(left,right,.051,lead,6);
    rod(leftUnder,rightUnder,.029,trim,6);
    for(let j=.419;j<depth;j+=.514){
      const step=v(0,j,.025);
      rod(left.add(step),right.add(step),.019,lead,4);
    }
  }
  tri(v(l,depth,z),v(x,depth,z+h),v(r,depth,z),wallM);
  for(const [a,k]of[[l,1],[r,-1]]){
    for(const u of [a+k*.108,a+k*.262]){
      B(u-.036,-.177,z-.382,u+.036,.001,z+.041,trim);
      rod(v(u,-.042,z-.454),v(u,-.221,z-.031),.047,trim,5);
      B(u-.076,-.231,z-.137,u+.081,-.021,z-.029,trim);
    }
  }
}
function oxford43(e,h) {
  const {l,r,a,b,x,no,d}=e,porchZ=3.477;
  const left=no==='43B', colour=left?frost:midnight;
  const name=left?'courtyard':no;
  const skin=left?wall.rust:redClay;
  const frame=left?frost:paint.ivory;
  const doorHead=left?2.739:2.855;
  door({...e,no:name},doorHead,frame,true,colour);
  // A nine-pane storm door on the east side, a navy field panel and
  // narrow cream fanlight on the west. Both have separately glazed heads.
  if(left) {
    for(const z of [1.608,1.977])rail(a+.093,d-.066,z,b-.089,d+.008,z+.026,frost);
    B(a+.11,d-.085,.354,b-.099,d-.075,1.106,frost);
    for(let i=0;i<5;i++){
      const u=a+.137+i*.137;
      B(u,d-.092,.38,u+.113,d-.079,1.082,cream);
    }
    panel(a+.056,.5*(a+b)+.381,d+.208,2.406,doorHead-.064,shadow);
  }else{
    // Iron bars in the upper door light.
    for(let i=-3;i<=3;i++){
      const q=x+i*.089;
      pipe(q,d-.058,1.266,2.374,.008,iron,5);
    }
    for(const z of [1.319,2.288])B(a+.084,d-.065,z,b-.09,d-.034,z+.031,iron);
    B(x-.15,d-.093,1.068,x+.139,d-.046,1.122,brass);
    B(x-.116,d-.098,1.088,x+.109,d-.094,1.1,ink);
  }
  panel(l,a,0,.003,porchZ,skin);
  panel(b,r,0,.003,porchZ,skin);
  panel(a,b,0,doorHead,porchZ,skin);
  for(const q of [a-.067,b+.067])B(q-.056,-.063,.145,q+.054,.031,doorHead+.107,plum);
  B(a-.21,-.096,doorHead+.104,b+.209,.032,doorHead+.22,plum);
  // No porch post cuts the route to either door.
  if(left){
    sash(l,r,porchZ,h,skin,'w',frost,limestone);
    ledge(l,r,.19,h-.147,.169,plum);
    B(l+.128,-.162,h-.314,l+.459,.059,h-.136,plum);
    const y=2.169;
    quad(v(l,-.073,h+.053),v(r+.661,-.073,h+.053),v(r+.661,y,h+1.343),v(l,y,h+1.343),weathered);
    quad(v(l,y,h+1.343),v(r+.661,y,h+1.343),v(r+.661,5.212,h),v(l,5.212,h),weathered);
    for(const [u,sign]of[[l,1],[r+.661,-1]]){
      const a=v(u,-.073,h),b=v(u,5.212,h),c=v(u,y,h+1.343);
      if(sign===1)tri(a,c,b,skin);else tri(b,c,a,skin);
    }
    return;
  }
  const middle=(l+r)/2;
  sash(l,middle,porchZ,h,redClay,'a',frost,buff);
  sash(middle,r,porchZ,h,redClay,'a',frost,buff);
  for(const q of [l+.123,r-.162]){
    for(const z of [h-.157,h-.251,h-.327])B(q-.136,-.147,z,q+.145,.078,z+.059,plum);
    fork(q,-.154,h-.818,q<1?1:-1);
  }
  pointedFront(l-.072,r+.062,h,2.503,5.995,redClay,plum,true);
  // The City 3.194 m outline is retained as the eave line of the
  // full-width veranda; daylight can pass through its open outer edge.
  const east=-2.509,front=-3.194;
  B(east,front,.091,r-.012,.058,.174,limestone);
  for(let i=1;i<18;i++)under(east+.019,r-.014,front+.167*i,front+.167*i+.007,.176,ash);
  B(east,front,3.086,r,.03,3.255,plum);
  under(east+.042,r-.069,front+.086,.037,3.084,paint.bronze,true);
  quad(v(east-.089,front-.114,3.247),v(r+.051,front-.114,3.247),v(r+.051,.037,porchZ),v(east-.089,.037,porchZ),tar);
  for(let u=east+.119;u<r;u+=.414) {
    rod(v(u,front-.105,3.255),v(u,.008,porchZ+.012),.017,lead,4);
    B(u-.031,front+.063,3.042,u+.034,.016,3.088,plum);
  }
  for(const u of [east,r]){
    const p=v(u,front-.111,3.178),q=v(u,0,3.178),s=v(u,0,porchZ);
    tri(p,q,s,plum);tri(s,q,p,plum);
  }
  for(const [p,z,d,c]of[[front-.114,3.058,.139,plum],[front-.171,3.209,.078,lead],[front-.219,3.269,.053,plum]]){
    B(east-.095,p,z,r+.073,front+.153,z+d,c);
  }
  for(const q of [east+.183,r-.175]){
    const y=front+.226;
    B(q-.206,y-.201,.163,q+.212,y+.211,1.273,wall.brick);
    for(const z of [.197,.272,1.161,1.249])B(q-.244,y-.238,z,q+.237,y+.248,z+.081,z>1?buff:wall.rust);
    for(const dx of [-.105,.102]){
      pipe(q+dx,y,1.328,3.137,.049,plum,6);
      for(const z of [1.325,2.903,3.013])B(q+dx-.071,y-.102,z,q+dx+.072,y+.115,z+.069,plum);
    }
    fork(q,y,2.642,q<0?1:-1);
  }
  // Porch bench and magazine box between paths, with a clear gap
  // from the two hinged leaves and both walks.
  const mid=.219;
  // HCD p.172. Paired posts and a dark continuous board below the
  // shared porch. No extra street opening through the existing brick.
  for(const u of [a-.083,b+.085]){
    B(u-.076,-.081,.173,u+.079,.012,.445,buff);
    B(u-.082,-.091,.438,u+.083,.013,.483,plum);
    B(u-.033,-.078,.483,u+.036,-.056,doorHead+.053,plum);
  }
  B(east+.016,front-.141,3.114,r-.022,front+.03,3.156,buff);
  for(const x of [east+.386,r-.358]){
    rod(v(x,front+.186,2.719),v(x,front+.617,3.073),.039,plum,6);
    B(x-.091,front+.113,2.975,x+.092,front+.377,3.061,plum);
  }
  for(const y of [-1.553,-1.293]){
    for(const u of [mid-.379,mid+.381])pipe(u,y,.173,.644,.024,iron,5);
    B(mid-.443,y-.019,.598,mid+.457,y+.106,.643,cream);
  }
  for(const u of [mid-.378,mid+.38])rod(v(u,-1.3,.612),v(u,-1.156,1.088),.027,iron,5);
  for(const z of [.875,1.006])B(mid-.462,-1.22,z,mid+.472,-1.151,z+.102,cream);
  B(.235,-.213,.909,.745,-.021,1.616,iron);
  for(let i=0;i<3;i++){
    const z=.964+i*.208;
    B(.259,-.239,z,.717,-.207,z+.181,plum);
    B(.301,-.259,z+.103,.652,-.234,z+.127,brass);
  }
  for(const q of [-1.115,1.536]){
    pipe(q,-1.192,2.83,3.087,.017,iron,6);
    pipe(q,-1.192,2.741,2.845,.091,glow,8);
    pipe(q,-1.192,3.049,3.09,.098,iron,8);
    for(const z of [2.727,2.837])pipe(q,-1.192,z,z+.021,.107,iron,8);
    for(const s of [-1,1])pipe(q+s*.101,-1.192,2.737,2.856,.012,iron,5);
  }
}
const palette={
  '100':[wall.clay,cream,paint.bottle,2.178,'a','loft'],
  '98':[wall.rose,plum,cream,1.846,'t','round'],
  '96':[wall.brown,teal,paint.scarlet,1.994,'r','plain'],
  '94':[wall.rust,cream,iron,2.097,'a','loft'],
  '92':[wall.red,iron,blue,1.716,'w','round'],
  '107':[wall.ox,cream,paint.bottle,1.173,'t','loft'],
  '105':[wall.pale,blue,cream,1.284,'a','round'],
  '103':[wall.scarlet,cream,plum,2.01,'w','loft'],
  '101':[wall.gold,teal,paint.wine,1.957,'r','plain'],
  '99':[wall.red,iron,blue,2.284,'t','loft'],
};
export function baldwinHouse(e,h){
  if(e.no==='99'||e.no==='101')return twins(e,h);
  if(e.no==='103')return timberPorch(e,h);
  roofWings(e.no,h);
  const {l,r,no}=e,w=r-l;
  const [skin,trim,leaf,rise,form,type]=palette[no],d=verandaDepth[no];
  const z=no==='107'||no==='105'?3.495:no==='96'?3.166:3.38;
  hall(e,z,skin,trim,leaf,form==='a');
  const split={'99':.651,'107':.492,'100':.424,'94':.374,'103':.543,'101':.623,'105':.611}[no];
  if(split){
    const k=l+w*split;
    sash(l,k,z,h,skin,form,trim,buff);
    sash(k,r,z,h,skin,no==='107'||no==='99'?'w':form,trim,limestone);
  }else sash(l,r,z,h,skin,form,trim,buff);
  porch(e,z-.208,trim,tar);
  if(no==='92'||no==='107'||no==='100'){
    const x=(l+e.a)*.5,base=z*.218,white=no==='100';
    B(x-.597,.681,base,x+.612,1.081,base+.536,white?cream:fir);
    B(x-.643,.602,base+.526,x+.653,1.116,base+.579,maple);
    if(no==='92'){
      B(x-.563,.691,base+.579,x-.46,1.037,base+1.137,blue);
      for(let i=0;i<4;i++){
        const t=x-.44+i*.094;
        B(t,.731,base+.579,t+.083,.959,base+.891+.057*Math.cos(i),[cream,fir,teal,maple][i]);
      }
      pipe(x+.281,.814,base+.579,base+1.185,.023,brass,6);
      rod(v(x+.281,.814,base+1.019),v(x+.281,.814,base+1.211),.184,glow,8,.098);
    }else{
      for(let i=0;i<(white?5:3);i++){
        const t=x-.471+i*(white?.193:.361),h=base+.579;
        B(t,.714,h,t+.149,.911,h+.14+i*.036,white?[blue,maple,fir,plum,cream][i]:ochre);
        if(!white)for(let j=0;j<5;j++){
          const a=j*2.491;
          rod(v(t+.075,.814,h+.117),v(t+.075+.116*Math.cos(a),.814+.126*Math.sin(a),h+.484+.126*Math.sin(j+i)),.04,paint.spruce,5,.009);
        }
      }
    }
  }
  if(no==='107'){
    // Narrow west sidelight in the measured corner return. Keep the
    // position and projection of the existing pull. Fittings inferred.
    const x=(e.b+r)/2,sill=z*.218,head=z*.838;
    const radius=(r-e.b)*.379-.047,y=e.d-.082,u=e.a+.343;
    for(const h of [1.006,1.34]){
      B(u-.035,y-.014,h-.047,u+.035,y+.018,h+.049,brass);
      for(const q of [h-.031,h+.032])B(u-.006,y-.016,q-.004,u+.006,y-.011,q+.004,iron);
    }
    // Short inner screen and the deeper vestibule beyond the glass.
    B(e.a+.06,.43,2.23,e.b-.063,.529,2.314,maple);
    B(e.a+.067,.452,2.061,e.b-.069,.482,2.241,milk);
    B(e.a+.058,.44,2.044,e.b-.062,.494,2.078,brass);
    B(e.a+.087,1.746,.117,e.b-.087,1.941,2.296,plum);
    panel(e.a+.135,e.b-.137,1.739,1.177,2.197,teal);
    B(e.a+.266,1.026,2.406,e.b-.262,1.319,2.496,glow);
    // A half-lowered roller shade, a pull cord and a reading shelf.
    B(x-radius,.228,head-.101,x+radius,.336,head,cream);
    B(x-radius+.032,.268,2.116,x+radius-.031,.303,head-.093,buff);
    B(x-radius+.017,.246,2.092,x+radius-.018,.318,2.139,maple);
    pipe(x+radius-.049,.235,1.78,head-.067,.006,brass,5);
    pipe(x+radius-.049,.235,1.741,1.818,.016,plum,6);
    B(x-radius+.014,.329,sill,x+radius-.021,.704,1.053,fir);
    B(x-radius,.296,1.047,x+radius,.725,1.098,maple);
    pipe(x-.158,.517,1.093,1.146,.124,teal,9);
    pipe(x-.158,.517,1.121,1.586,.016,brass,6);
    rod(v(x-.158,.517,1.428),v(x-.158,.517,1.651),.159,glow,9,.093);
    for(let j=0;j<3;j++){
      B(x+.096+j*.011,.347+j*.027,1.098+j*.049,x+.359,.633,1.147+j*.049,j===1?cream:plum);
    }
  }
  if(no==='98'){
    // The recessed door is on the east. The lower west room is visible
    // between the porch posts. Its contents are inferred.
    const c=(l+e.a)*.5,t=z*.218;
    B(c-.675,.526,t,c+.638,1.125,t+.521,plum);
    B(c-.701,.468,t+.498,c+.667,1.153,t+.572,maple);
    B(c-.627,.967,t+.568,c+.652,1.148,t+1.612,fir);
    for(let i=0;i<2;i++){
      const z=t+.581+i*.377;
      B(c-.632,.653,z,c+.159,1.024,z+.059,maple);
      for(let j=0;j<(i?5:7);j++){
        const x=c-.563+.091*j;
        B(x,.719,z+.052,x+.082,.958,z+.248+.033*((j+i)%3),[cream,blue,ochre,teal][(j+i)%4]);
      }
    }
    for(const x of [c-.612,c+.119])B(x-.028,.617,t+.568,x+.033,1.048,t+1.553,maple);
    B(c-.64,.605,t+1.529,c+.176,1.044,t+1.602,maple);
    pipe(c+.374,.636,t+.567,t+.711,.122,brass);
    pipe(c+.374,.636,t+.579,t+1.205,.017,lead);
    rod(v(c+.374,.636,t+1.078),v(c+.374,.636,t+1.299),.167,glow,8,.095);
  }
  if(no==='105'){
    const c=(l+e.a)/2,z0=z*.218;
    B(c-.774,.699,z0,c+.753,1.251,z0+.519,teal);
    B(c-.772,1.197,z0+.519,c+.752,1.262,z0+1.781,fir);
    for(const z of [z0+.513,z0+.882,z0+1.284]){
      B(c-.75,.771,z,c+.75,1.205,z+.044,maple);
      for(let j=0;j<8;j++){
        const u=c-.651+j*.131;
        B(u,.817,z+.044,u+.101,1.144,z+.262+.035*(j%3),[cream,buff,blue,fir][j%4]);
      }
    }
    for(let j=0;j<9;j++)B(c+.454+.048*j,.348+j%2*.031,z0+.053,c+.498+.048*j,.428+j%2*.031,z-.628,j%2?cream:buff);
  }
  if(no==='96'){
    // The porch sits within a narrow secondary bay. Retain its .812m
    // projection and separate the landing from the paved front walk.
    for(let j=0;j<5;j++){
      const y=-d+.038+j*.145;
      B(l+.214,y,.165,r-.217,y+.137,.169,j%2?limestone:buff);
    }
    for(let j=0;j<9;j++){
      const u=l+.044+j*(w-.088)/9;
      B(u,-d+.091,z-.341,u+(w-.088)/9-.006,.013,z-.287,trim);
    }
    for(const u of [e.a-.091,e.b+.091]){
      B(u-.044,-.083,.157,u+.045,.017,2.591,teal);
      B(u-.066,-.109,.165,u+.066,.03,.482,wall.rust);
      B(u-.057,-.098,.447,u+.057,.018,.521,buff);
    }
    B(e.a+.048,-.267,.16,e.b-.05,-.074,.176,lead);
    for(const y of [-.198,-.146])B(e.a+.07,y,.176,e.b-.082,y+.017,.181,brass);
    B(e.x-.123,-.457,z-.38,e.x+.121,-.233,z-.33,iron);
    pipe(e.x,-.346,z-.419,z-.373,.087,glow,8);
  }
  const g=['100','99','94','107'].includes(no)?.685:1;
  const a=e.a-l>w*.42?l:r-w*g;
  gable(a,a+w*g,h,rise,skin,trim,type,4.133);
  eaves(l,r,-.147,h-.038,trim);
  if(no==='107'||no==='98'||no==='92'){
    pipe(r-.077,-.129,.218,h-.027,.048,zinc);
    for(let z=.614;z<h-.21;z+=2.07)B(r-.14,-.188,z,r-.018,.029,z+.033,iron);
  }
}
export function manorEntry(e,h){
  const {l,r,x,no}=e;
  door(e,2.736,paint.ink);
  for(const [p,q] of [[l,e.a],[e.b,r]])display(p,q,.332,2.736,zinc,'booth');
  panel(l,r,0,2.736,3.591,wall.brown);
  for(let j=0;j<2;j++){
    const z=3.591+j*(h-3.591)/2;
    sash(l,r,z,z+(h-3.591)/2,wall.brown,'g',paint.ink,buff);
  }
  B(l-.126,-1.713,2.704,r+.126,.062,2.936,lead);
  if(no==='34')line('34 OXFORD',x,-1.732,2.822,r-l-.428,.139,cream,1);
  for(const a of [l+.097,r-.097]){
    pipe(a,-1.319,.133,2.763,.071,iron);
    B(a-.171,-1.497,.141,a+.171,-1.153,.66,limestone);
  }
}
// City 8 cm aerial, 2025. The Oxford wing has two rows split around
// the central service ducts, two shorter banks and two long runs. On the
// east wing three modules narrow to two near the northern end. Keep the
// sunken court and access strip open. Slopes and panel seams are inferred.
export const oxfordBanks=[
  [-31.084,-513.316,12],[-15.483,-513.316,15],
  [-31.084,-510.719,12],[-15.483,-510.719,15],
  [-28.498,-508.087,9],[-10.661,-508.087,11],
  [-31.121,-505.368,24],[-28.613,-502.717,22],
  [-3.845,-499.997,2],
  ...Array.from({length:10},(_,i)=>[i<7?-.872:.339,-502.643+i*2.508,i<7?3:2])
];
export function solar(id,h){
  const navy=new M(0x354254,.434),blue=new M(0x344058,.434);
  for(const [x,y,n] of oxfordBanks){
    for(let i=0;i<n;i++){
      const l=x+i*1.198,r=l+1.151;
      const a=v(l,y,h+.153),b=v(r,y,h+.153),c=v(r,y+2.098,h+.496),d=v(l,y+2.098,h+.496);
      quad(a,b,c,d,i%3===0?blue:navy);
      quad(d,c,b,a,lead);
      for(const [s,t] of [[a,b],[b,c],[d,c],[a,d]])rod(s,t,.017,satin,4);
      rod(v(l,y+1.049,h+.328),v(r,y+1.049,h+.328),.012,satin,4);
      for(const u of [l+.099,r-.099]){
        B(u-.03,y+.105,h,u+.03,y+.164,h+.185,iron);
        B(u-.03,y+1.944,h,u+.03,y+2.014,h+.484,iron);
      }
    }
  }
  // White service duct and elbow in the open slot between banks.
  B(-16.973,-507.802,h,-15.824,-505.789,h+.759,cream);
  B(-16.115,-507.317,h+.269,-12.716,-505.804,h+.806,satin);
  B(-13.809,-507.406,h+.15,-12.651,-505.791,h+.914,cream);
  for(let j=0;j<5;j++)B(-13.701,-507.447,h+.273+.102*j,-12.74,-507.38,h+.307+.102*j,ash);
}
