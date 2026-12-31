import {
  M,v,B,quad,tri,span,group,rod,tube,pole,TAU,slab,plate,strip,sides,emitter,
  warm,led,nickel,bronze,brass,white,concrete,
} from './construction.js';
import { ring } from './navigation.js';
import {
  ashlar,front,bed,end,lip,molded,slant,relief,archivolt,tympanum,order,boss,leaf,corbels,
  registerRow,line,sashLight,light,lunette,ash,pink,tawny,pinkRed,umber,walnut,dark,rust,
  brown,cherry,pale,lead,sheet,rib,edge,coal,sash,bronzeCast,
} from './old-stone.js';
import { clock, level } from './old-plan.js';

const enamel=new M(0x84b9c4,1.066),numeral=new M(0x536778,.423),scallop=new M(0x9eaaac,.434),fret=new M(0x1e292e,.423),ledge=new M(0x51433b,.421),
  silver=new M(0xa89479,.469),plume=new M(0x6b5548,.0212),belfry=new M(0x30281f,.363);
const [cx,cy]=clock, square=d=>ring([cx-d,cy-d,cx+d,cy+d]);
export function spire(pt,base,h,w,n=4,c=sheet,offset=Math.PI*.25) {
  const [x,y]=pt,r=n===4?w*Math.SQRT2:w;
  const top=v(x,y,h),p=i=>v(x+r*Math.cos(offset+TAU*i/n),y+r*Math.sin(offset+TAU*i/n),base);
  for(let j=0;j<n;j++) {
    const a=p(j),q=p(j+1);
    tri(a,q,top,c);
    tube(a,q,.052,rib,5);tube(a,top,n>8?.027:.073,lead,5);
    if(n===4){
      const count=Math.max(3,Math.round(w*4.451));
      for(let i=1;i<count;i++) {
        const k=i/count,l=a.add(q.sub(a).scale(k)),t=l.add(top.sub(l).scale(.932));
        tube(l,t,.018,rib,4);
      }
    }
  }
}
export function pinnacle(x,y,z,s=1) {
  pole(x,y,z-.081*s,z+.16*s,.164*s,bronzeCast,9);
  rod(v(x,y,z+.16*s),v(x,y,z+.3*s),.167*s,lead,9,.073*s);
  pole(x,y,z+.293*s,z+.663*s,.058*s,bronzeCast,8);
  rod(v(x,y,z+.644*s),v(x,y,z+.773*s),.062*s,bronzeCast,10,.123*s);
  rod(v(x,y,z+.773*s),v(x,y,z+.913*s),.123*s,lead,10,.056*s);
  rod(v(x,y,z+.913*s),v(x,y,z+.993*s),.062*s,lead,8,.014*s);
  for(let i=0;i<4;i++){
    const a=i*TAU/4,T=(r,h)=>v(x+Math.cos(a)*r*s,y+Math.sin(a)*r*s,z+h*s);
    rod(T(0,.353),T(.231,.572),.043*s,bronzeCast,7,.08*s);
    rod(T(.231,.572),T(.261,.671),.08*s,lead,7,.009*s);
  }
}
// Face diameter is 20 ft in the City's walking tour. Hands here mark a
// static instant. The games' solar cycle does not drive the mechanism.
function dial(x) {
  const z=71.559,r=3.048,Y=-.469;
  const u=(a,r,d=0)=>v(x+r*Math.sin(a),Y-d,z+r*Math.cos(a));
  const ring=(a,b,l,r,d,m)=>quad(u(a,l,d),u(a,r,d),u(b,r,d),u(b,l,d),m);
  // The clear close-up in +VG 7 resolves twelve broad paired bars.
  // Keep the narrow outline and inset between the two colour bands.
  rod(v(x,Y+.487,z),v(x,Y+.229,z),r+.218,ash,72);
  rod(v(x,Y+.229,z),v(x,Y+.079,z),r+.173,umber,72);
  rod(v(x,Y+.079,z),v(x,Y+.041,z),r+.112,ledge,72);
  rod(v(x,Y+.041,z),v(x,Y-.013,z),r,enamel,72);
  for(let i=0;i<60;i++) {
    const a=i*TAU/60,t=(i+1)*TAU/60,w=i%5?.0137:.026;
    for(const [l,h,d] of [[.477,.511,.032],[1.873,1.945,.038],[2.81,2.866,.032],[2.94,3.091,.049]]){
      ring(t,a,l,h,d,fret);
    }
    ring(a+w,a-w,2.819,2.955,.054,fret);
    if(i%5===0) {
      ring(a+.058,a-.058,1.915,2.828,.061,fret);
      ring(a+.045,a-.045,1.924,2.806,.068,numeral);
      for(const d of [-.031,.031])ring(a+d+.004,a+d-.004,1.934,2.792,.072,ledge);
    }
  }
  for(const a of [0,TAU/4,TAU*.5,TAU*.75])
    tube(u(a,.411,.067),u(a,1.918,.067),.021,fret,6);
  function hand(a,length,half,d){
    const point=(r,s)=>v(x+r*Math.sin(a)+s*Math.cos(a),Y-d,z+r*Math.cos(a)-s*Math.sin(a));
    const path=[[-.582,0],[-.315,-half],[length*.777,-half*.721],[length*.843,-half*1.114],
      [length,0],[length*.843,half*1.114],[length*.777,half*.721],[-.315,half]];
    const o=point(.122,0);
    for(let i=0;i<path.length;i++){
      const p=point(...path[i]),q=point(...path[(i+1)%path.length]);
      tri(o,q,p,fret);
      tube(p,q,.016,silver,4);
    }
  }
  hand(TAU*5.191/6,1.971,.092,.112);
  hand(TAU*23/60,2.714,.068,.157);
  rod(v(x,Y-.136,z),v(x,Y-.211,z),.217,lead,14);
  rod(v(x,Y-.212,z),v(x,Y-.265,z),.087,silver,12);
  for(const t of [-1,1]){
    const D=x+t*2.809;
    rod(v(D,-.071,68.793),v(D,-.223,68.793),.333,ash,24);
    rod(v(D,-.223,68.793),v(D,-.286,68.793),.251,belfry,20);
    for(let j=0;j<5;j++){
      const s=j<3?j*.386:.795+j*.037;
      boss(x+t*(1.689+s),-.156,68.619+(j>2?(j-2)*.538:0),j<3?.169:.207,ash,7);
    }
    const q=x+t*3.761;
    pole(q,-.192,66.843,z,.526,pink,18);
    molded(q-.386,q+.377,z-.226,.851,-.242);
    rod(v(q,-.071,z-.176),v(q,-.071,z+.043),.442,rust,14,.51);
    for(let k=0;k<5;k++) {
      const o=(k-2)*.203;
      leaf(q+o,-.564,z-.169,.163,.253,ash,-o*.821);
    }
  }
  archivolt(x,-.071,z,r+.185,.219,.172,ash,{n:31,joints:false});
  archivolt(x,-.148,z,r+.401,.174,.168,pale,{n:35,alternate:pink});
  for(let i=0;i<43;i++) {
    const a=(i+.5)*Math.PI/43,h=z+3.619*Math.sin(a),p=x+3.619*Math.cos(a);
    rod(v(p,-.071,h),v(p,-.362,h),.082,brown,5,.061);
    rod(v(p,-.362,h),v(p,-.443,h),.066,pink,5,.082);
  }
}
function shaft(n) {
  const x=n*.5;
  ashlar(0,n,22.276,47.793,0,'pink');
  for(let k=-1;k<=1;k++){
    const u=x+k*2.097;
    const l=u-.818,r=u+.818;
    lip(l,r,23.217,47.661,.061,brown);
    for(let j=0;j<8;j++) {
      const z=23.43+j*2.989;
      const slits=j%2===1||j===0;
      lip(l+.038,r-.038,z,z+2.937,.088,pink);
      for(let q=0;q<6;q++){
        const d=z+q*.482;
        front(l+.059,r-.077,-.094,d,d+.024,rust);
      }
      if(slits)for(const s of [-1,1]){
        const A=u+s*.167;
        front(A-.069,A+.069,-.101,z+1.068,z+2.433,coal);
        lip(A-.129,A+.128,z+1.027,z+1.096,.176,tawny);
      }
    }
  }
  for(let i=0;i<4;i++){
    const u=x+(i-1.5)*2.097;
    B(u-.174,-.323,23.239,u+.184,.09,47.872,tawny);
    for(let j=1;j<40;j++){
      const z=23.219+j*.612;
      front(u-.17,u+.18,-.327,z,z+.02,brown);
    }
  }
  molded(0,n,23.693,1.62,-.209);
  relief(.129,n-.125,47.176,47.897,-.203,1);
}
function bellArcades(n) {
  const x=n*.5;
  front(0,n,2.516,47.192,66.717,belfry);
  bed(0,n,0,2.61,47.751,lead);
  bed(0,n,2.64,0,66.677,lead);
  for(const u of [0,n])
    end(u,u?2.537:0,u?0:2.537,47.764,66.531,brown);
  const holes=[x-2.013,x,x+2.013],r=.841,H=57.742;
  let l=0;
  for(const u of holes){
    ashlar(l,u-r,47.946,60.095,0,'pink');
    tympanum(u,.014,H,60.181,r,pink);
    archivolt(u,0,H,r,.258,.167,pink,{into:1.375,alternate:ash,n:15});
    archivolt(u,-.166,H,r+.254,.097,.102,ash,{n:13,joints:false});
    for(const s of [-1,1]) {
      const q=u+s*.351;
      order(q-s*.346,.124,48.057,H-.481,.096,1,ash);
      archivolt(q,.139,H-.519,.314,.048,.041,pale,{n:9,noOuter:true});
      for(const t of [49.216,52.134,54.994])lip(q-.356,q+.352,t,t+.172,.109,tawny,.253);
      end(u+s*r,s>0?1.628:0,s>0?0:1.628,47.798,H,umber);
    }
    B(u-.063,.111,47.998,u+.067,.416,H-.481,tawny);
    for(const h of [49.207,52.127,54.983]) {
      lip(u-r,u+r,h,h+.183,.108,pale,.197);
      for(const s of [-1,1])B(u+s*.648-.074,.144,h-.173,u+s*.648+.083,.42,h+.016,tawny);
    }
    rod(v(u,.093,H-.166),v(u,-.024,H-.166),.139,coal,12);
    l=u+r;
  }
  ashlar(l,n,47.899,60.023,0,'pink');
  for(let j=0;j<=3;j++){
    const u=x+(j-1.5)*2.013;
    order(u,-.182,47.952,H,.194,2,pink);
  }
  lip(0,n,60.011,61.131,.114,tawny);
  molded(0,n,60.819,1.483);
  relief(.514,n-.514,60.388,60.916,-.086);
  const r2=.601,t=64.182;
  l=0;
  for(let j=0;j<4;j++){
    const u=x+(j-1.5)*1.711;
    ashlar(l,u-r2,61.009,65.636,0,'pink');
    tympanum(u,0,t,65.638,r2,pink);
    archivolt(u,0,t,r2,.186,.199,rust,{n:11,alternate:pink,into:1.327});
    archivolt(u,-.111,t,r2+.228,.097,.158,pale,{n:11,joints:false});
    for(const s of [-1,1]){
      order(u+s*.679,-.041,61.059,t,.133,1,pale);
      end(u+s*r2,s>0?1.384:0,s>0?0:1.384,61.023,t,umber);
    }
    l=u+r2;
  }
  ashlar(l,n,61.009,65.639,0,'pink');
  relief(0,n,65.468,66.231,-.132,2);
  molded(-.251,n+.255,66.343,1.227,-.317);
  lip(-.282,n+.286,66.552,66.756,.773,lead);
}
function head(n) {
  const x=n*.5;
  ashlar(0,n,66.733,75.268,0,'pink',83);
  dial(x);
  lip(-.303,n+.282,75.247,75.52,.357,lead);
  lip(-.177,n+.177,74.931,75.263,.163,umber);
  for(let j=0;j<14;j++){
    const a=(j+.5)*n/14;
    B(a-.167,-.257,74.838,a+.151,-.124,75.236,tawny);
    B(a-.201,-.357,75.062,a+.196,-.151,75.26,pink);
    B(a-.161,-.376,75.189,a+.127,-.221,75.274,pale);
  }
  for(let j=0;j<28;j++){
    const a=(j+.5)*n/28;
    B(a-.074,-.392,75.284,a+.074,-.266,75.439,pink);
  }
  for(const a of [.638,n-.646])front(a-.052,a+.052,-.073,73.42,73.986,coal);
}
function dialTurret(a){
  const [x,y]=a,z=71.586;
  pole(x,y,66.732,z-.167,.621,tawny,24);
  for(let j=0;j<12;j++){
    const h=66.873+j*.384;
    pole(x,y,h,h+.026,.626,brown,20);
    if(j===4||j===10)pole(x,y,h-.065,h+.113,.665,pink,20);
  }
  for(let j=0;j<8;j++) {
    const A=TAU*j/8,d=.619,u=x+d*Math.cos(A),t=y+d*Math.sin(A);
    pole(u,t,68.697,70.326,.041,umber,6);
    pole(u,t,68.613,68.714,.071,ash,6);
    pole(u,t,70.266,70.389,.096,ash,6);
  }
  pole(x,y,z-.365,z-.196,.709,brown,24);
  pole(x,y,z-.196,z-.116,.834,lead,24);
  const courses=[[-.125,.841],[.135,.656],[.523,.404],[.981,.055]];
  for(let j=1;j<courses.length;j++){
    const [a,r]=courses[j-1],[b,R]=courses[j];
    rod(v(x,y,z+a),v(x,y,z+b),r,scallop,18,R);
    pole(x,y,z+a-.032,z+a+.049,r+.024,edge,18);
    for(let i=0;i<12;i++){
      const u=TAU*i/12,c=Math.cos(u),s=Math.sin(u);
      tube(v(x+r*c,y+r*s,z+a),v(x+R*c,y+R*s,z+b),.023,edge,5);
    }
  }
  pole(x,y,z+.961,z+1.126,.045,lead,7);
}
function gargoyle(p,q) {
  span(p,q,()=>{
    const z=66.368;
    // Separate throat, wing, cheek, horn and spout on the diagonal.
    B(-.374,-.49,z-.369,.287,.492,z+.208,brown);
    const section=(x,z0,w,h)=>[x,z+z0,w,h];
    const path=[section(.042,-.216,.42,.431),section(.448,.003,.424,.374),
      section(.793,.129,.316,.334),section(1.242,.267,.226,.264),
      section(1.593,.296,.198,.21),section(1.764,.244,.238,.314),
      section(1.925,.101,.201,.231),section(2.052,.041,.144,.137)];
    const pt=(i,k)=>{
      const [x,h,w,r]=path[i],a=TAU*k/11;
      return v(x,w*Math.cos(a),h+r*Math.sin(a));
    };
    for(let j=1;j<path.length;j++)for(let k=0;k<11;k++)
      quad(pt(j-1,k),pt(j-1,k+1),pt(j,k+1),pt(j,k),j<6?tawny:pink);
    rod(v(1.945,0,z+.089),v(2.056,0,z+.038),.106,coal,10);
    for(const s of [-1,1]){
      for(let k=0;k<4;k++){
        const u=.237+k*.173;
        const A=v(u,s*.246,z+.149),B=v(u+.436,s*.456,z+.574-k*.054),C=v(u+.626,s*.279,z+.222);
        if(s>0)tri(A,B,C,pink);else tri(C,B,A,pink);
        tube(A,B,.064,tawny,6);tube(B,C,.039,pink,6);
        rod(v(u+.168,s*.241,z+.148),v(u+.205,s*.387,z+.192),.081,brown,7,.109);
      }
      rod(v(1.731,s*.121,z+.39),v(1.651,s*.212,z+.681),.096,tawny,7,.015);
      rod(v(1.881,s*.17,z+.244),v(1.912,s*.213,z+.244),.056,plume,7);
    }
  });
}
function shaftBase(n){
  // Visible lower half of the tower between the three-arch portal
  // and first recessed Queen bay.
  ashlar(0,n,level-.151,.799,0,'base');
  const w=n*.5;
  for(const [a,b] of [[0,w-.793],[w+.788,n]])ashlar(a,b,.788,4.229,0,'base');
  ashlar(w-.799,w+.799,.779,4.229,0,'base');
  molded(0,n,4.032,1.269);
  registerRow(0,n,4.209,10.13,[{x:w,w:1.972,b:5.128,t:9.014,lights:2,rail:.668,trim:false}],{tone:'base'});
  relief(0,n,9.823,10.476,-.161);
  registerRow(0,n,10.399,15.587,line(w-1.502,w+1.502,2,1.184,11.134,14.627,
    {bow:.592,arc:.267,arch:rust,alt:ash,count:13,lights:1,rail:.439,fan:1}),{seed:17});
  for(const u of [w-1.522,w,w+1.522])order(u,-.126,11.087,14.069,.126,2,ash);
  molded(0,n,15.714,1.246);
  registerRow(0,n,15.638,20.876,line(w-1.969,w+1.969,2,.413,16.183,19.242,
    {dark:true,rail:0,trim:false}),{seed:15});
  for(const i of [-1,1])B(w+i*2.312-.261,-.196,15.8,w+i*2.312+.267,.016,20.878,pink);
  ashlar(0,n,20.737,22.951,0,'pink');
  relief(0,n,20.479,21.476,-.193);
  molded(0,n,22.414,2.301,-.176);
  lip(-.277,n+.271,22.845,23.411,.31,pinkRed);
}
export function clockTower(){
  group('Old City Hall • clock tower, eastern return and Queen cornice');
  const p=square(4.205),base=square(5.106);
  sides(base,(a,b,i)=>{
    if(i===0)span(a,b,shaftBase);
    else if(i!==2)span(a,b,n=>{
      ashlar(0,n,level-.143,4.021,0,'base');
      ashlar(0,n,3.97,10.241,0,'base');
      ashlar(0,n,10.211,20.795,0,'cream');
      ashlar(0,n,20.733,23.46,0,'pink');
      for(const z of [4.029,10.178,15.819,20.74,22.781])molded(0,n,z,1.371);
    });
  });
  slab(base,23.144,23.494,pinkRed,brown,tawny);
  slab(p,47.451,47.914,brown,rust,umber);
  sides(p,(a,b,i)=>{
    span(a,b,n=>{shaft(n);bellArcades(n);head(n)});
    pole(...a,23.446,66.273,.748,tawny,17);
    for(let j=0;j<73;j++){
      const z=23.619+j*.583;
      pole(...a,z,z+.024,.756,brown,16);
    }
    for(const h of [23.54,47.39,60.854,65.854]){
      pole(...a,h-.157,h+.106,.812,rust,18);
      pole(...a,h+.112,h+.147,.843,ash,18);
    }
    const dx=a[0]-cx,dy=a[1]-cy;
    gargoyle(a,[a[0]+dx,a[1]+dy]);
    dialTurret(a);
  });
  group('Old City Hall • standing-seam copper spire and lantern finial');
  spire(clock,75.421,89.298,4.533,4,sheet);
  pinnacle(cx,cy,89.296,1.177);
}
