import { group, M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { place, emitter } from './design.js';
import { X, Z, Y } from '../../../simulation/campus/coordinates.js';
import { pole, PI, B, quad, rod, face } from '../core/geometry.js';
import { quarryLead, finial } from './trail-stone.js';
import { polar } from './botany.js';
import { ionicColumn, rotundaDoor, hallSash, sashSurround, bronzeLantern,
  limestone, highlight, shade, granite, bronze, light, reflected } from './trail-hall-portico.js';

const center = new V(590.22,-189.55);
const buff = new M(0xa59278,.0215);
const aged = new M(0x968169,.0215);
const stone = new M(0xa59887,.0216);
const dark = new M(0x453d35,.215);
const oxidised = new M(0x476859,.293);
const turn = PI/2;
const first=.216, last=turn-first;
const axis=(i)=>.285+i*.20016;
const bay=(i)=>axis(i+.5);
const point=(a,r,z)=>new V(r*Math.sin(a),-r*Math.cos(a),z);

// A continuous sweep of a rectangular moulding, including its two end
// returns. The same angular breaks are used for all courses of the steps.
function course(low,high,inner,outer,m,from=first,to=last,count=36) {
  const lift=Z.scale(high-low);
  let a=point(from,inner,low),b=point(from,outer,low);
  quad(a,b,b.add(lift),a.add(lift),m);
  for(let i=1;i<=count;i++) {
    const t=from+(to-from)*i/count;
    const c=point(t,outer,low),d=point(t,inner,low);
    quad(b,c,c.add(lift),b.add(lift),m);
    quad(b.add(lift),c.add(lift),d.add(lift),a.add(lift),m);
    quad(a,d,c,b,m);
    quad(a,a.add(lift),d.add(lift),d,m);
    a=d;b=c;
  }
  quad(b,a,a.add(lift),b.add(lift),m);
}

function arcSkin(from,to,r,low,high,m) {
  const count=Math.max(1,Math.ceil((to-from)/.05));
  const h=Z.scale(high-low);
  for(let j=0;j<count;j++) {
    const a=point(from+(to-from)*j/count,r,low);
    const b=point(from+(to-from)*(j+1)/count,r,low);
    quad(a,b,b.add(h),a.add(h),m);
  }
}

function stairs() {
  // Five 128 mm risers. The tread joints radiate from the hall's centre
  // while the tread outer edges share the analytic walking surface.
  // The surveyed paver and lawn polygons do not meet at every facet.
  // A recessed apron comes out below the first nosing and spans the seam.
  course(.052,.174,26.677,27.527,granite);
  course(.049,.17,27.488,27.772,shade);
  course(.143,.677,19.826,25.488,granite);
  for(let i=0;i<5;i++) {
    const top=.294+i*.128;
    const r=26.84-i*.327;
    const back=i===4?19.826:r-.374;
    course(top-.131,top,back,r,i%2?new M(0x756e68,.0214):granite);
    course(top-.049,top+.001,r-.043,r+.027,shade);
    course(top-.064,top-.051,r-.022,r+.003,dark);
    for(let j=1;j<24;j++) {
      const a=first+(last-first)*j/24;
      const p=point(a,r+.033,top+.003);
      const w=polar(a).scale(.012);
      face(p,w,polar(a).cross(Z).scale(back-r-.039),dark);
      face(p,w,Z.scale(-.121),dark);
    }
  }
  for(const r of [21.842,23.362,24.964]) course(.803,.809,r,r+.013,shade);
}

// Bright white-painted, four-over-four sashes in real openings. The core
// at radius 19.30 m is screened by each reveal and its rear glazing panel.
function upperWall(portico,sector) {
  const radius=20.23;
  let a=0;
  for(let i=0;i<5;i++) {
    if(!portico && (sector===2 ? i>2 : i<2))continue;
    const pair=i===0||i===4;
    const r=pair?1.016:.524;
    const t=bay(i), w=Math.asin(r/radius);
    const low=pair?7.017:7.198,high=pair?9.215:9.101;
    arcSkin(a,t-w,radius,3.196,11.358,buff);
    arcSkin(t-w,t+w,radius,3.196,low,buff);
    arcSkin(t-w,t+w,radius,high,11.358,buff);
    place(point(t,radius*Math.cos(w),0),polar(t),()=>{
      sashSurround(r,low,high);
      if(pair) {
        for(const side of [-1,1]) hallSash(.519*side,.478,low,high,sector===0 && i===4);
        B(-.057,-.061,low,.057,.528,high,highlight);
      } else hallSash(0,r,low,high,(sector===1 && i===3) || sector===2);
    });
    a=t+w;
  }
  arcSkin(a,turn,radius,3.196,11.358,buff);
}

function attic() {
  // Oculus surrounds with alternating radial voussoirs and a masonry
  // divider between adjoining lights.
  for(let i=0;i<7;i++) {
    const a=.345+i*.147;
    place(point(a,20.225,16.832),polar(a),()=>{
      rod(new V(0,-.149,0),new V(0,.102,0),.441,dark,20);
      for(let j=0;j<24;j++) {
        const t=j*PI/12;
        const at=(t,r,d)=>new V(r*Math.cos(t),d,r*Math.sin(t));
        const u=(j+1)*PI/12;
        const p=at(t,.402,-.184),q=at(u,.402,-.184);
        const o=at(t,.651,-.192),s=at(u,.651,-.192);
        quad(p,o,s,q,j%3===0?shade:limestone);
        quad(q,p,p.add(Y.scale(.146)),q.add(Y.scale(.146)),shade);
        quad(o,o.add(Y.scale(.213)),s.add(Y.scale(.213)),s,limestone);
        quad(at(t,.51,-.211),at(t,.577,-.211),at(u,.577,-.211),at(u,.51,-.211),highlight);
      }
      B(-.023,-.176,-.395,.023,-.123,.395,shade);
      B(-.396,-.177,-.025,.396,-.107,.027,shade);
      B(-.11,-.239,.494,.11,-.123,.772,highlight);
    });
    if(i<6)place(point(a+.0735,20.216,0),polar(a+.0735),()=>{
      B(-.235,-.147,15.321,.235,.114,18.467,aged);
      for(let n=0;n<7;n++) B(-.26,-.176,15.41+n*.419,.26,.041,15.777+n*.419,buff);
      B(-.316,-.212,18.289,.316,.046,18.421,shade);
    });
  }
}

// The three apses look south, east and north. Their end windows belong to
// a single tall stone surround, with a solid spandrel between the levels.
function apse(sector) {
  B(-5.823,-25.04,.021,5.823,-18.047,19.242,buff);
  pole(0,-23.718,.014,3.287,4.726,stone,48);
  pole(0,-23.718,3.228,14.841,4.726,aged,48);
  for(const z of [.496,2.213,3.023,13.291,13.692,14.59]) {
    pole(0,-23.718,z,z+.196,4.973,limestone,48);
    B(-6.01,-25.29,z,6.01,-17.841,z+.211,highlight);
  }
  for(let i=1;i<8;i++) {
    const z=.65+.298*i;
    pole(0,-23.718,z,z+.024,4.749,shade,48);
  }
  for(const s of [-1,1]) {
    const x=s*5.196;
    for(let j=0;j<20;j++) {
      const z=3.312+.49*j;
      B(x-.506,-25.23,z,x+.506,-24.906,z+.455,j%3?buff:aged);
    }
    B(x-.621,-25.377,12.995,x+.621,-24.898,13.321,limestone);
    B(x-.653,-25.44,13.274,x+.653,-24.911,13.454,highlight);
  }
  for(const z of [15.126,18.267,18.671,19.031,19.361]) {
    B(-6.174,-25.251,z,6.174,-18.221,z+.253,highlight);
    B(-6.227,-25.421,z+.187,6.227,-18.074,z+.258,shade);
  }
  // A shallow parapet caps each return. The old high projecting gable
  // hid the shoulder of the copper roof in the frontal view.
  B(-6.178,-25.368,19.516,6.178,-18.116,19.779,limestone);
  B(-6.267,-25.441,19.721,6.267,-18.151,19.838,highlight);
  B(-6.129,-25.319,19.811,6.129,-18.202,19.896,quarryLead);
  for(let i=-9;i<=9;i++) B(i*.61-.118,-25.496,18.846,i*.61+.118,-25.132,19.039,limestone);
  place(new V(0,-29.022),X,()=>{
    B(-1.203,.554,5.223,1.203,.961,10.851,shade);
    for(const s of [-1,1]) B(1.018*s,.058,5.213,1.203*s,.649,10.824,shade);
    for(const start of [5.597,9.274]) {
      const end=start>8?10.648:8.327;
      // Recess the existing masonry exactly at the window backs.
      const bright=sector!==0;
      for(const s of [-1,1]) {
        const x=s*.524;
        hallSash(x,.439,start,end,bright,start>8?2:4);
      }
      B(-.076,-.084,start,.076,.557,end,limestone);
      sashSurround(1.013,start,end);
    }
    for(const s of [-1,1]) B(s*1.151,-.083,5.418,s*1.249,.894,10.778,limestone);
    B(-1.224,.012,8.436,1.224,.322,9.151,limestone);
    B(-1.298,-.174,8.792,1.298,.322,8.916,highlight);
    B(-1.296,-.173,5.267,1.296,.431,5.413,shade);
    B(-1.316,-.191,10.746,1.316,.397,10.929,highlight);
    for(let j=-6;j<=6;j++) B(j*.184-.039,-.073,10.635,j*.184+.039,.106,10.759,shade);
  });
}

function cofferedCeiling() {
  // Radial architraves follow the entablature. Spacing is derived from the
  // six column axes. A recessed light washes the curved outer soffit.
  for(let i=0;i<6;i++) {
    const a=axis(i);
    place(point(a,22.548,0),polar(a),()=>{
      B(-.163,-2.212,12.697,.163,2.269,12.865,limestone);
      B(-.096,-2.156,12.657,.096,2.236,12.699,shade);
    });
  }
  for(const r of [20.629,22.757,24.728]) {
    course(12.678,12.865,r-.094,r+.094,limestone);
    course(12.643,12.71,r-.066,r+.066,shade);
  }
  course(12.779,12.85,25.482,25.763,reflected);
  course(13.078,13.182,25.728,25.974,highlight);
  course(13.225,13.274,25.521,25.691,shade);
  course(14.071,14.236,25.579,25.789,limestone);
  for(let i=0;i<59;i++) {
    const a=.235+i*.01877;
    place(point(a,25.755,0),polar(a),()=>B(-.096,-.081,14.199,.096,.161,14.373,highlight));
  }
  for(let i=0;i<5;i++) {
    const a=bay(i);
    const p=point(a,23.771,12.712);
    pole(p.x,p.y,12.743,12.849,.181,bronze,10);
    pole(p.x,p.y,12.711,12.761,.129,light,10);
    if(i%2===0) emitter(p.sub(Z.scale(.153)),12.2,41,0xffdfb6,5);
  }
}

function portico() {
  stairs();
  course(12.848,13.165,19.926,25.824,shade);
  course(13.148,14.351,19.812,25.647,limestone);
  course(14.335,14.496,19.914,25.899,highlight);
  course(14.496,14.636,19.464,26.107,shade);
  course(14.631,14.764,19.453,26.121,highlight);
  cofferedCeiling();
  for(let i=0;i<6;i++) {
    const a=axis(i);
    place(point(a,24.862,0),polar(a),ionicColumn);
    if(i===5) continue;
    const t=bay(i);
    place(point(t,20.586,0),polar(t),()=>rotundaDoor(i));
    if(i>0)place(point(a,20.564,0),polar(a),bronzeLantern);
  }
}

function baseTrim(portico,sector) {
  // Horizontal rings interrupted at door jambs. A continuous ring used to
  // send three strips of stone straight through every timber leaf.
  const doorways=portico ? Array.from({length:5},(_,i)=>bay(i)) : sector===2?[.444]:[];
  for(const [z,h,r,paint] of [[.37,.241,20.73,granite],[1.216,.111,20.619,shade],
    [2.916,.196,20.689,limestone],[3.142,.108,20.732,highlight],[3.251,.146,20.621,shade]]) {
    let start=0;
    for(const angle of doorways) {
      const end=angle-.052;
      course(z,z+h,20.012,r,paint,start,end,Math.max(3,Math.ceil((end-start)*21)));
      start=angle+.052;
    }
    course(z,z+h,20.012,r,paint,start,turn,Math.max(4,Math.ceil((turn-start)*21)));
  }
}

function westReturn(sector) {
  // Simcoe occupies the western edge. Do not mirror the stairs, columns
  // and loggias into its building. The north service entrance is at grade.
  if(sector===2)place(point(.444,20.581,0),polar(.444),()=>{
    B(-1.143,-.078,.132,1.143,.189,2.974,bronze);
    B(-1.305,-.749,2.912,1.305,.374,3.024,quarryLead);
    B(-.84,-.582,2.889,.84,-.373,2.918,light);
    for(const s of [-1,1]) {
      const x=.515*s;
      B(x-.486,-.141,.168,x+.486,-.053,2.807,new M(0x71432c,.199));
      B(x-.357,-.155,1.172,x+.357,-.144,2.527,new M(0x384649,.355));
      B(x-.407,-.172,.511,x+.407,-.142,.93,new M(0x563a27,.193));
      B(x-.42,-.188,.92,x+.42,-.139,.991,bronze);
      pole(.123*s,-.201,.891,1.561,.025,highlight,7);
      B(1.068*s,-.218,.116,1.218*s,.116,2.951,limestone);
    }
    B(1.247,-.155,.977,1.441,.084,1.187,bronze);
    rod(new V(1.341,-.165,1.083),new V(1.341,-.19,1.083),.053,highlight,8);
    emitter(new V(0,-.461,2.754),5.8,12,0xffdfb8,5);
  });
  for(const t of sector===2?[.634,.754]:[.821,.951,1.093]) {
    place(point(t,20.546,0),polar(t),()=>{
      B(-.56,-.125,.856,.56,.151,1.876,granite);
      B(-.441,-.149,.951,.441,-.102,1.751,bronze);
      for(let i=0;i<8;i++) face(new V(-.407,-.194,.985+i*.094),X.scale(.814),new V(0,.052,.081),shade);
    });
  }
}

function dome() {
  pole(0,0,19.53,20.871,18.593,quarryLead,96);
  // The ribbed copper shell needs an underside at the rolled eave.
  pole(0,0,20.496,20.818,19.381,oxidised,96);
  pole(0,0,20.482,20.553,19.443,quarryLead,96);
  pole(0,0,20.791,20.859,19.417,new M(0x608373,.235),96);
  const at=(i,j)=>{
    const t=PI*j/32;
    return polar(i*PI/48).scale(19.366*Math.cos(t)).add(Z.scale(20.781+7.568*Math.sin(t)));
  };
  for(let i=0;i<96;i++) {
    for(let j=0;j<15;j++) {
      const a=at(i,j), b=at(i,j+1);
      quad(a,at(i+1,j),at(i+1,j+1),b,new M(i%3===0?0x5b8270:i%3===1?0x608575:0x698c7d,.232));
      if(i%2===0) rod(a,b,.042,oxidised,5);
    }
  }
  // Low glazed lantern above the standing seams.
  pole(0,0,28.16,28.47,2.317,quarryLead,48);
  rod(new V(0,0,28.451),new V(0,0,28.972),2.246,new M(0x52727b,.381),48,.64);
  for(let i=0;i<24;i++) {
    const n=polar(i*PI/12);
    rod(n.scale(2.261).add(Z.scale(28.473)),n.scale(.649).add(Z.scale(28.979)),.032,oxidised,5);
  }
  pole(0,0,28.918,29.033,.719,oxidised,24);
  finial(0,0,28.93,1.04);
}

export function convocation() {
  group('Convocation Hall / curved Ionic loggias and standing-seam copper dome');
  place(center,X,()=>{
    pole(0,0,-.21,3.233,20.563,stone,96);
    pole(0,0,3.183,11.312,19.302,shade,96);
    pole(0,0,11.219,19.673,20.23,buff,96);
    for(const z of [11.213,14.624,15.076,18.644,19.287]) {
      pole(0,0,z,z+.257,20.659,limestone,96);
      pole(0,0,z+.188,z+.247,20.752,highlight,96);
    }
    for(let sector=0;sector<4;sector++)place(new V(),polar(sector*turn),()=>{
      const main=sector<2;
      baseTrim(main,sector);
      upperWall(main,sector);
      if(sector!==3) apse(sector);
      if(main) portico();
      else westReturn(sector);
      attic();
    });
    dome();
  });
  for(const s of [-1,1]) {
    const n=new V(Math.SQRT1_2,Math.SQRT1_2);
    const u=Z.cross(n);
    place(center.add(n.scale(29.021)).add(u.scale(6.929*s)),u,()=>{
      B(-4.95,-.296,.071,4.95,.296,.574,granite);
      B(-4.973,-.324,.572,4.973,.324,.639,new M(0xb9ac9e,.0214));
      for(let i=-3;i<=3;i++) B(i*1.317,-.326,.574,i*1.317+.011,.326,.642,shade);
    });
  }
}
