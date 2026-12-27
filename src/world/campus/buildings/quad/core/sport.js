// Goldring Centre, Devonshire Place. Fabricated sections on the design
// grid, for both architectural faces and the open fitness studio.
import { M, B, v, X, Y, Z, rod, quad, segment, mix } from '../../park-east/common.js';
import { fit } from './fittings.js';
import { iron, lead, sides, zinc } from './joinery.js';

export const graphite=new M(0x252428,.42), black=new M(0x191c21,.36), nickel=new M(0x85878a,.49),
  lacquer=new M(0x453d38,.49), blade=new M(0x403c39,.35), strip=new M(0x5c5551,.46),
  silver=new M(0xbfc2bc,.42), enamel=new M(0xe0ded2,.39), darkJoint=new M(0x282626,.23),
  glass=new M(0xd5e9ea,-6), vision=new M(0xb4cfd6,-7), guardGlass=new M(0xc1d8dc,-8),
  active=new M(0xfff2d0,1.38), cool=new M(0xe6f0ef,1.31), ivory=new M(0xccc8bc,.32),
  track=new M(0x244570,.23), stone=new M(0xb4b0a5,.0214), floor=new M(0x666460,.0213),
  grip=new M(0x27282a,.21), ash=new M(0x918b83,.0214), rubber=new M(0x324252,.26);
// A face with its normal towards increasing x. The two entrance cuts and
// the ramp change pitch in elevation. Glazing follows the cut, no decals.
export function positiveX(a,b,c,d,m){
  if(b.sub(a).cross(d.sub(a)).x>=0)quad(a,b,c,d,m);
  else quad(b,a,d,c,m);
}
export function boxSection(p,q,depth,width,m){
  const t=q.sub(p).unit(),w=(Math.abs(t.z)>.96?X:Z).cross(t).unit().scale(width/2),
    n=t.cross(w.unit()).scale(depth/2);
  const pts=[w.add(n),n.sub(w),w.add(n).scale(-1),w.sub(n)];
  for(let i=0;i<4;i++){
    const a=pts[i],b=pts[(i+1)%4];
    quad(p.add(a),p.add(b),q.add(b),q.add(a),m);
  }
  quad(...pts.map(a=>q.add(a)),m);
  quad(...pts.slice().reverse().map(a=>p.add(a)),m);
}
function louvers(fine){
  // The folded bronze-coloured screen is built as perforated horizontal
  // shading, with the edge returns on each individual blade in close view.
  const n=fine?16:6,d=2/n;
  for(let j=0;j<n;j++){
    const h=(j+.025)*d;
    const a=v(0,.111,h+d*.11),b=v(3,.111,h+d*.11),c=v(3,-.024,h+d*.635),p=v(0,-.024,h+d*.635);
    quad(a,b,c,p,blade);
    if(fine) {
      quad(a,p,c,b,graphite);
      quad(p,c,c.add(Z.scale(.018)),p.add(Z.scale(.018)),strip);
    }
  }
  if(fine){
    B(-.013,-.006,0,.018,.154,2,graphite);
    for(const z of [.175,.924,1.689])B(.014,.012,z-.024,.072,.133,z+.026,nickel);
  }
}
export function shade(f,a,b,z,t,d=.138,back=black){
  if(b-a<.01||t-z<.005)return;
  if(back)f.panel(a,b,z,t,d-.204,back);
  const cols=Math.max(1,Math.round((b-a)/3.03)),levels=Math.max(1,Math.round((t-z)/2));
  const w=(b-a)/cols,h=(t-z)/levels,phi=Math.atan2(-f.u.y,-f.u.x);
  for(let j=0;j<cols;j++) {
    const l=a+w*j,r=a+w*(j+1);
    for(let k=0;k<levels;k++)fit(louvers,f.at(r,z+h*k,d),phi,w/3,h*.5,68);
    f.ledge(l-.016,l+.019,z,t,d-.24,d+.028,lead);
  }
  f.ledge(b-.02,b+.017,z,t,d-.24,d+.027,lead);
}
function runningMachine(fine){
  B(-.369,-.921,.113,.369,.863,.257,grip);
  B(-.391,.541,.128,.393,.95,.352,graphite);
  for(const i of sides) {
    const x=.352*i;
    rod(v(x,.218,.158),v(x,.71,1.276),.035,zinc,5);
    if(fine){
      B(x-.051,-.942,.174,x+.051,.77,.265,iron);
      rod(v(x,.032,.943),v(x,.604,1.057),.033,grip,6);
      rod(v(x-.026,.844,.112),v(x+.026,.844,.112),.083,black,6);
    }
  }
  B(-.356,.589,1.079,.364,.752,1.457,iron);
  if(!fine)return;
  B(-.305,.567,1.131,.295,.596,1.423,rubber);
  B(-.271,.701,1.142,.271,.766,1.399,grip);
  rod(v(-.396,.509,1.117),v(.393,.509,1.117),.039,zinc,7);
  for(const x of [-.254,.254])B(x-.057,.753,1.318,x+.057,.771,1.353,new M(0x416d7a,.36));
  for(const h of [.033,.548])B(-.383,h,.001,.382,h+.057,.125,black);
}
function stand(fine){
  for(const i of sides){
    B(.48*i-.046,.221,.081,.48*i+.051,.343,2.183,lead);
    B(.48*i-.073,-.474,.029,.48*i+.077,.493,.096,iron);
    if(fine)for(const y of [-.331,.269]){
      B(.48*i-.069,y-.064,.039,.48*i+.07,y+.064,2.214,zinc);
      for(let j=0;j<12;j++){
        const h=.683+.094*j;
        B(.48*i-.037,y+.065,h,.48*i+.035,y+.079,h+.035,black);
      }
    }
  }
  rod(v(-.672,.191,1.303),v(.672,.191,1.303),.028,silver,6);
  B(-.524,.211,2.123,.535,.348,2.213,iron);
  for(const i of sides){
    rod(v(.583*i,.191,1.303),v(.641*i,.191,1.303),.204,grip,10);
    if(fine)rod(v(.632*i,.191,1.303),v(.68*i,.191,1.303),.131,iron,9);
  }
  B(-.209,-.631,.347,.206,.176,.446,rubber);
  B(-.091,-.47,0,.095,-.362,.347,lead);
}
function exerciseBall(fine){
  const n=fine?9:6,rows=fine?6:4;
  const at=(s,j)=>{
    const a=Math.PI*2*s/n,t=(.5-j/rows)*Math.PI*.96;
    return v(.296*Math.cos(a)*Math.cos(t),.296*Math.sin(a)*Math.cos(t),.299+.294*Math.sin(t));
  };
  for(let j=0;j<rows;j++)for(let k=0;k<n;k++)
    quad(at(k,j),at(k,j+1),at(k+1,j+1),at(k+1,j),track);
}
// A double-height training room. The television wall, ball storage,
// free-weight stations and aerobic machines can be seen from the track.
export function conditioning(){
  B(561.781,506.041,6.612,566.577,555.283,6.956,floor);
  for(const [a,b] of [[506.179,525.829],[531.617,555.246]])
    B(566.551,a,6.637,568.912,b,6.965,track);
  B(561.803,505.918,6.911,561.972,555.21,12.426,ivory);
  for(const y of [506.03,555.19])B(561.809,y-.091,6.91,568.761,y+.092,12.352,ivory);
  B(561.011,506.022,12.264,569.021,555.231,12.628,ivory);
  for(let i=0;i<29;i++){
    const y=506.673+i*1.66;
    B(561.977,y-.022,12.233,569.079,y+.026,12.267,nickel);
    if(i%2){
      B(562.385,y-.122,12.182,568.468,y+.113,12.254,cool);
    }
  }
  for(const [a,b] of [[507.11,525.567],[531.829,554.51]]) {
    const f=segment([568.89,b],[568.89,a]);
    f.panel(0,f.width,6.959,8.045,.01,guardGlass);
    f.ledge(0,f.width,7.998,8.064,-.058,.042,nickel);
    for(let u=.11;u<f.width;u+=1.517)f.ledge(u-.018,u+.019,6.88,8.044,-.041,.037,zinc);
  }
  for(const y of [507.709,508.964,510.221,511.478,512.735,513.991,515.249,516.503,
    518.325,519.584,520.841,522.096,523.355,524.611,532.219,533.472,534.729,535.981]){
    fit(runningMachine,v(565.557,y,6.971),-Math.PI*.5,1,1,59);
  }
  for(let i=0;i<9;i++)fit(stand,v(565.691,540.053+i*1.614,6.967),-Math.PI*.5,1,1,57);
  B(567.442,536.986,6.986,568.383,539.993,7.292,lead);
  for(let j=0;j<4;j++)fit(exerciseBall,v(567.938,537.392+j*.676,7.302));
  for(const x of [562.149,564.253])for(const y of [507.649,519.681,531.741,543.821]) {
    B(x,y,7.041,x+.527,y+1.222,7.699,track);
    B(x-.063,y-.082,7.67,x+.646,y+1.257,7.807,nickel);
  }
  for(const y of [509.692,518.91,530.404,543.758,552.961]) {
    B(561.954,y-1.116,8.951,562.186,y+1.103,10.161,graphite);
    B(562.183,y-.994,9.055,562.197,y+.995,10.055,rubber);
  }
  // Paired stairs turn down to the lower level at the mid-span break.
  for(const i of sides){
    const l=i<0?566.609:567.701;
    for(let j=0;j<18;j++) {
      const y=528.723+i*2.894-i*j*.306,z=6.934-j*.18;
      B(l,y-.161,z-.222,l+1.071,y+.161,z,paleConcrete);
    }
    for(const x of [l+.033,l+1.038]){
      rod(v(x,528.723+i*2.894,8.028),v(x,528.723-i*2.337,4.948),.042,zinc,7);
    }
  }
  for(const y of [509.43,518.549,527.733,536.942,546.271,553.792]){
    rod(v(567.442,y,6.926),v(567.442,y,12.341),.076,enamel,9);
  }
}
const paleConcrete=new M(0xc9c6bb,.0214);
