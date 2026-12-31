import {raisedPlanting} from '../campus/spadina-link/garden-beds.js';
import {oxfordWestCourt} from './oxford-court.js';
import {andrewParking} from './st-andrew-yard.js';
// Garden limits, walks and trees surveyed against Toronto 2025 orthophotos.
// Widths where shade obscures the path, finishes, plant species, the height
// of the school-yard fence and its hardware are estimates.
import {M,group,block} from '../../engine/geometry/context.js';
import {v,B,quad,rod,tri,iron,cream,zinc,limestone,stone,ash,pipe,paint} from '../campus/spadina-link/detail.js';
import {kerbDoors} from '../campus/spadina-link/market-limits.js';
const chalk=new M(0xe3ded1,.216), paving=new M(0x938c82,.0214),
  sod=new M(0x687b4b,.0217),mulch=new M(0x674a34,.0217),bitumen=new M(0x676665,.0212),
  laurel=new M(0x466341,.0217),sage=new M(0x829250,.0217),bark=new M(0x65513d,.0218),
  mauve=new M(0x987396,.023);
export const marketTrees=[
  [18.519,-464.441,.783],[18.181,-470.785,.999],[18.77,-477.028,.881],
  [18.502,-483.324,.892],[18.124,-489.285,1.02],[30.176,-500.208,.556],[39.449,-499.544,.511],
  [46.223,-445.162,1.089],[51.891,-433.857,1.121],
  // Keep this tree and its well on the adjacent apron, outside lane 43601.
  [67.846,-436.81,.947],
  // Keep the surveyed beds outside 47. HCD p.121 shows a tall trunk
  // clearing the canopy. Give these crowns independent vertical scales.
  [1.383,-822.477,.824,1.018],[1.559,-827.548,.483,.982],[1.377,-852.62,.776],
  [36.847,-833.288,1.124],[41.102,-841.169,1.01],[47.873,-843.438,.899],
  [-28.62,-519.04,.972],[-18.386,-517.64,.816],[-7.046,-518.913,1.104],
  [21.15,-520.96,.693],[37.06,-520.86,.801],[30.218,-533.115,.978],
  [-26.15,-535.34,.723],[-8.127,-535.652,.811],
  [-29.768,-621.627,1.013],[8.01,-633.371,1.092],[-20.663,-634.56,.742],
  [-9.906,-821.415,.662],[-10.877,-838.214,.689],[-9.741,-855.577,.799],
  [-10.557,-813.535,.586],[-10.717,-866.441,.651],
  // Smaller crown beside 35 Nassau. The two low planting beds on the
  // city orthophoto are on either side of the approach, clear of 37.
  [-7.026,-635.911,.488],
  // Huron west-facing terrace. Keep the 111, 109 and 107 door axes
  // and the swept garage apron clear of the tree well.
  [313.633,-785.713,.727,.841]
];
export const courtTrees=[
  [411.956,-791.741,1.131],[404.801,-786.833,.928],[428.957,-784.483,.77],
  [453.659,-782.52,1.006],[462.787,-783.627,.958],[488.17,-782.14,1.203],
  [460.233,-865.944,1.063],[437.091,-865.412,.927],[419.88,-865.779,.944]
];
function mat(a,b,y,t,z,m){
  quad(v(a,y,z),v(b,y,z),v(b,t,z),v(a,t,z),m);
}
function walk(x,a,b,w,tone){
  mat(x-w*.5,x+w*.5,a,b,.148,ash);
  const n=Math.ceil((b-a)/.996);
  for(let i=0;i<n;i++){
    const y=a+i*(b-a)/n;
    mat(x-w*.5+.027,x+w*.5-.027,y+.011,y+(b-a)/n-.012,.154,tone);
  }
}
function blade(x,y,z,u,t,h,w,m){
  const l=Math.hypot(u,t),px=t*w/l,py=-u*w/l,p=v(x,y,z),s=v(x+u,y+t,z+h);
  const lobe=v(x+u*.467,y+t*.467,z+h*.624);
  for(const sign of [-1,1]){
    const edge=v(x+u*.437+sign*px,y+t*.437+sign*py,z+h*.519);
    tri(p,edge,lobe,m);tri(edge,s,lobe,m);
    tri(lobe,edge,p,m);tri(lobe,s,edge,m);
  }
}
function clump(x,y,k,flower){
  // Arched sprays on three stems, with a cluster of seed heads at the tips.
  for(const [a,b,h]of [[-.138,.027,.471],[.095,.153,.541],[.064,-.119,.329]]){
    const X=x+a*k,Y=y+b*k,Z=.161+h*k;
    rod(v(x,y,.151),v(X,Y,Z),.019,bark,4,.011);
    for(const [u,t,d,z]of [[.151,.044,.139,.112],[-.152,.063,.179,.075],[.083,-.18,.108,.036],[-.108,-.119,.136,.141]])
      blade(X,Y,Z-z*k,u*k,t*k,d*k,.064*k,z<.082?sage:laurel);
    if(flower)for(const p of [-.057,0,.051])
      rod(v(X,Y,Z),v(X+p,Y+.024,Z+.101-Math.abs(p)),.032,mauve,5,.009);
  }
}
function garden(x,r,y,t,shrub,edge){
  mat(x,r,y,t,.144,mulch);
  mat(x+.073,r-.072,y+.073,t-.072,.148,sod);
  if(!shrub)return;
  for(let p=x+.275;p<r-.211;p+=.487){
    const h=p-x;
    clump(p,edge+.068*Math.sin(3*h),.91+.23*Math.sin(h*2.19),shrub===2);
  }
}
function oxford(){
  group('牛津街 · Oxford Street garden walks');
  // The older Oxford Court module ends at 46.36. Keep its fence and
  // entries separate from the paired drives in front of 26 and 28.
  garden(-32.699,-24.944,-520.399,-515.239,1,-519.761);
  garden(-21.482,2.415,-520.394,-515.113,0);
  garden(-20.47,-13.531,-517.476,-515.319,1,-516.034);
  walk(-23.086,-520.92,-514.819,3.103,stone);
  walk(21.531,-521.244,-516.241,1.202,limestone);
  walk(23.861,-521.244,-516.241,1.904,paving);
  // The two paths run through a continuous group of trees in the 2025
  // image. Break up the old straight line of identical tall flowers.
  garden(25.438,31.876,-520.936,-516.389,0);
  for(const [x,y,r]of [[26.344,-520.122,.515],[29.563,-520.051,.548]])
    rod(v(x,y,.119),v(x,y,.164),r,mulch,11);
  for(const [x,y,k]of [[25.893,-517.366,.873],[26.241,-517.812,.538],
    [27.178,-517.52,.614],[30.893,-518.021,1.17],[31.406,-518.271,.718]]){
    clump(x,y,k,k>.85);
    for(let j=0;j<7;j++){
      const a=1.613*j+k*3.6;
      blade(x,y,.15,k*.316*Math.cos(a),k*.296*Math.sin(a),k*(.169+.061*(j%4)),k*.064,j%2?sage:laurel);
    }
  }
  for(const x of [26.829,28.783,30.286])for(let j=0;j<4;j++)
    mat(x-.215,x+.226,-519.328+.632*j,-518.735+.632*j,.156,j%2?paving:stone);
  walk(33.379,-521.316,-516.023,1.604,limestone);
  walk(38.051,-521.351,-516.124,2.371,paving);
  walk(42.738,-521.374,-516.131,1.307,limestone);
  garden(34.597,36.472,-520.828,-516.672,1,-517.46);
  garden(39.609,41.791,-521.013,-516.512,0);
  garden(-5.711,-2.212,-537.32,-533.106,2,-534.264);
  garden(1.761,5.198,-536.52,-533.03,1,-533.938);
  garden(14.193,20.782,-536.64,-533.48,0);
  garden(29.964,32.788,-539.54,-533.566,1,-534.322);
  garden(36.816,38.766,-539.36,-533.53,2,-535.807);
  garden(41.581,45.893,-537.849,-533.444,1,-534.223);
  for(const [x,y,w,t] of [[9.88,-537.49,1.363,stone],[12.46,-536.816,1.874,paving],
    [22.25,-536.781,1.313,stone],[24.29,-538.907,1.555,paving],
    [28.92,-539.36,1.383,limestone],[34.27,-538.29,1.646,paving],
    [39.87,-539.49,1.398,stone],[47.27,-537.949,1.44,limestone]]){
    walk(x,y,-532.519-x*.011,w,t);
  }
}
function nassau(){
  group('拿骚街 · Nassau Street porch gardens');
  garden(-18.531,-15.15,-620.361,-618.699,1,-619.271);
  garden(-12.717,-7.948,-620.614,-614.152,0);
  garden(-2.996,3.144,-620.981,-618.696,2,-620.466);
  garden(-31.023,-23.111,-621.038,-618.104,0);
  // No. 39 is at x=-15.021. Keep both 1.287 m paths free all
  // the way to the porch. The orthophoto planting belongs to the
  // outside of the pair. Individual stems and the finish are inferred.
  garden(-18.672,-15.939,-638.113,-634.21,0);
  mat(-18.556,-16.074,-637.971,-637.114,.163,mulch);
  raisedPlanting(-18.463,-16.187,.165,2,-636.784);
  for(const [x,y,k]of [[-17.977,-634.952,1.248],[-17.445,-635.094,.717],[-17.145,-634.793,.649],[-16.848,-635.352,.853]])
    clump(x,y,k,true);
  for(let j=0;j<4;j++)mat(-18.573,-18.212,-637.044+j*.58,-636.533+j*.58,.168,stone);
  garden(-7.812,-5.436,-638.296,-634.321,0);
  mat(-7.769,-5.543,-637.988,-636.864,.17,mulch);
  raisedPlanting(-7.66,-5.676,.172,1,-636.557);
  for(const [x,y,k]of [[-5.936,-635.112,.697],[-6.027,-634.815,.488],[-7.361,-634.731,.844]])
    clump(x,y,k,false);
  garden(-3.703,-3.118,-638.273,-634.487,2,-636.172);
  garden(-3.099,1.239,-638.46,-634.156,0);
  raisedPlanting(-2.88,.991,.151,3,-634.278);
  mat(-2.96,1.141,-637.163,-636.729,.159,paving);
  for(let u=-2.82;u<.872;u+=.584)mat(u,u+.541,-637.152,-636.734,.168,limestone);
  for(const [x,y]of [[-31.381,-635.25],[-22.87,-636.12]]){
    mat(x-.916,x+.85,y-.845,y+.836,.162,mulch);
    mat(x-.79,x+.746,y-.706,y+.673,.164,sod);
    pipe(x,y,.118,.172,.452,mulch,10);
    clump(x-.604,y+.371,.71,false);
    clump(x-.584,y-.212,.89,true);
  }
  for(const d of kerbDoors){
    const x=d.x,y=d.y;
    if(d.id===140207||d.id===140346)walk(x,y,-532.419,1.386,stone);
    if([140269,140284,140264].includes(d.id))walk(x,-621.219-.011*x,y,1.299,limestone);
    if([140251,140357,140359].includes(d.id))walk(x,y,-633.95-.011*x,1.287,stone);
  }
}
function chain(a,b,y){
  B(a,y-.063,.082,b,y+.057,.214,stone);
  block(a,y-.066,b,y+.066);
  for(const z of [.258,2.182])B(a,y-.021,z,b,y+.022,z+.041,zinc);
  const n=Math.ceil((b-a)/2.82);
  for(let k=0;k<=n;k++){
    const s=a+(b-a)*k/n;
    pipe(s,y,.21,2.25,.039,iron,6);
    if(k===n)break;
    for(let i=0;i<14;i++){
      const x=s+i*(b-a)/n/14;
      for(const sign of [-1,1]){
        const l=sign<0?x:x+.187,r=sign>0?x:x+.187;
        const p=v(l,y,.275),q=v(r,y,2.186);
        quad(p,v(l+.009,y,.275),v(r+.009,y,2.186),q,zinc);
      }
    }
  }
}
function school(){
  // The painted rectangle is north of the classroom bar. The south court
  // is the drop-off. Neither the stairs nor the inbound lane is fenced in.
  group('海登公园中学 · Heydon Park north yard');
  for(const [x,u]of [[403.7,436.83],[436.83,470.12],[470.12,489.69]]){
    mat(x,u,-810.12,-779.142,.127,bitumen);
    mat(x,u,-786.932,-779.142,.132,sod);
  }
  mat(403.703,411.162,-838.2,-810.117,.133,paving);
  mat(405.162,410.797,-836.998,-784.417,.137,bitumen);
  mat(412.277,437.514,-805.37,-787.217,.136,paving);
  mat(443.57,487.444,-808.39,-787.09,.134,paving);
  for(const a of [443.931,448.932,453.932])mat(a,a+.057,-806.214,-788.16,.143,chalk);
  for(const y of [-806.214,-803.702,-797.192,-790.61,-788.161])mat(443.931,453.976,y,y+.056,.144,chalk);
  for(const y of [-806.37,-788.01]){
    pipe(448.901,y,.124,3.743,.061,zinc,7);
    B(448.029,y-.043,2.942,449.776,y+.036,3.873,cream);
  }
  chain(402.89,421.136,-782.613);chain(423.2,486.644,-782.613);
  chain(415.671,438.69,-806.129);
  for(const x of [414.69,417.942,421.185,424.407,427.63,430.84,434.089])
    mat(x,x+.071,-801.076,-796.406,.144,chalk);
  for(const y of [-816.521,-819.744,-822.971,-826.194,-829.412,-832.711])
    mat(410.952,415.517,y,y+.07,.142,chalk);
  for(const [x,t]of [[405.02,-816.253],[411.694,-823.46],[412.364,-805.812],[432.318,-782.704]]){
    pipe(x,t,.128,6.373,.072,iron,7);
    B(x-.413,t-.177,6.174,x+.087,t+.163,6.301,zinc);
    B(x-.381,t-.148,6.154,x-.084,t+.133,6.196,cream);
    block(x-.074,t-.074,x+.074,t+.074);
  }
}
export function marketVerge(){
  oxford();oxfordWestCourt();nassau();school();andrewParking();
  group('肯辛顿大道 · Kensington Avenue tree beds');
  for(const [x,y]of marketTrees){
    mat(x-.562,x+.562,y-.619,y+.619,.16,mulch);
    block(x-.109,y-.109,x+.109,y+.109);
    for(const s of [-1,1])clump(x+.3*s,y+.312,.539,false);
  }
}
