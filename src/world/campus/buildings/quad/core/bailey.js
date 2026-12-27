// 121 St George. Langley & Burke house with a much lower south addition.
// The dark slate corner roof rises behind the brick wing, separate from
// the red tiled sunroom on the neighbouring property at 123.
import { B, M, v, group, rod, quad, tri, reveal, segment, shift, plate, letters, emitter } from '../../park-east/common.js';
import { bailey as entry } from '../../../../../simulation/campus/quad-core.js';
import { housesPlace, Ivy, Box, Hosta } from '../../../landscape/house-flora.js';
import { cut, warm, shadow, brick, darkBrick, ivory, walnut, teak, zinc, brass, iron, lead, slate, sides, rock, cutWall,
  doubleHung, sill, lintel, pipe, rake, rail, stack, roofFace, windowUnit, scales, flight, stGeorgeFence } from './joinery.js';
const sash=new M(0x4d3628,.0218),carve=new M(0x9e5441,.0218),
  red=new M(0x9b4633,.0231),redBase=new M(0x995747,.0212),
  blue=new M(0x3d4954,.0228),bed=new M(0x79635e,.0227),tin=new M(0x929698,.44),
  ochre=new M(0xceaa77,.0212),valley=new M(0x503633,.34),
  cedar=[0x60382e,0xa0523f,0x904733].map(c=>new M(c,.0218));
const grade=entry.grade+entry.step*entry.count;

function ledges(f,a,b,level,m=warm) {
  for(const [z,h,d] of [[-.196,-.13,.112],[-.13,-.084,.188],[-.084,-.032,.207],[-.031,.013,.153]])
    f.ledge(a,b,level+z,level+h,.002,d,m);
}
// Brick heads are shallow fan sets. The keystone is a taller red soldier.
function soldier(f,a,b,z) {
  const n=13,at=(i,top,d)=>f.at((a+b)/2+(i/n-.5)*(b-a+(top?.336:.067)),z+(top?.287:0),d);
  for(let j=0;j<n;j++){
    const d=j===6?.083:.052;
    quad(at(j+1,0,d),at(j+.062,0,d),at(j+.062,1,d),at(j+1,1,d),j===6?redBase:darkBrick);
    quad(at(j+.062,0,d),at(j+1,0,d),at(j+1,0,-.136),at(j+.062,0,-.136),shadow);
  }
}
function window(f,q,n=1,frame=sash) {
  const [a,b,z,h]=q;
  doubleHung(f,q,frame,n,.644,1.257);
  sill(f,a,b,z,warm,.166);soldier(f,a,b,h);
  const t=z+(h-z)*.67;
  for(let i=1;i<n*4;i++){
    const x=a+(b-a)*i/(n*4);
    f.ledge(x-.01,x+.01,t,h-.043,-.164,-.125,frame);
  }
  f.ledge(a,b,(h+t)*.5,(h+t)*.5+.024,-.158,-.123,frame);
}
function roofline(f,a,b,h,depth=.338) {
  for(const [z,t,d,m] of [[-.371,-.287,.123,walnut],[-.29,-.184,.173,carve],[-.182,-.126,.236,sash],
    [-.126,-.058,depth,carve],[-.055,.021,depth+.022,lead]])f.ledge(a,b,h+z,h+t,-.108,d,m);
  for(let i=0,k=Math.round((b-a)/.195);i<k;i++){
    const x=a+(b-a)*(i+.5)/k;
    f.ledge(x-.039,x+.039,h-.244,h-.124,.096,depth-.048,teak);
  }
}
function turret(){
  const middle=v(482.242,522.304,8.923),peak=v(middle.x,middle.y,12.968);
  const at=(i,r=2.327,z=0)=>v(middle.x+r*Math.cos(Math.PI*i/8),middle.y+r*Math.sin(Math.PI*i/8),z);
  for(let j=0;j<16;j++){
    const p=at(j+1),q=at(j);
    if(j>=6&&j<=13){
      const g=segment([p.x,p.y],[q.x,q.y]),w=g.width;
      const apertures=[];
      if([7,9,11,13].includes(j))apertures.push([.096,w-.096,6.042,8.117]);
      if([8,10,12].includes(j))apertures.push([.104,w-.104,2.358,4.587]);
      cutWall(g,0,w,.122,8.894,apertures,red);
      for(const a of apertures)window(g,a);
      if(j===9)windowUnit(g,w/2,7.347,.654,.437,.315);
      rock(g,0,w,.121,1.385,[],.347);
      for(const z of [1.571,5.299,5.737,8.563])ledges(g,-.032,w+.035,z,redBase);
      roofline(g,-.084,w+.084,8.891,.292);
    }
    const w=at(j,2.683,8.914),u=at(j+1,2.683,8.914);
    roofFace(w,u,peak,peak,blue,.172);
    rod(w,peak,.032,lead,6,.013);
  }
  rod(v(482.242,522.304,12.664),v(482.242,522.304,13.079),.213,lead,9,.04);
  rod(peak,v(482.242,522.304,13.352),.039,iron,9,.008);
}
function portal(f) {
  const x=entry.centre-523.03,a=x-entry.half,b=x+entry.half;
  flight(entry,warm,cut);
  // A square beam, a round freestanding column and carved corner piers
  // support both the main bay and the rooms over the deep entrance.
  for(const u of [a-.121,b+.107]){
    const drum=(lo,hi,r,R,m)=>rod(f.at(u,lo,.167),f.at(u,hi,.167),r,m,14,R);
    f.ledge(u-.226,u+.226,grade-.03,grade+.359,-.361,.384,warm);
    drum(grade+.351,grade+.477,.229,.194,cut);
    drum(grade+.479,4.336,.188,.167,warm);
    drum(4.336,4.497,.183,.26,cut);
    for(let j=0;j<11;j++){
      const t=j*Math.PI*2/11;
      rod(f.at(u+.181*Math.sin(t),4.336,.167+.181*Math.cos(t)),f.at(u+.266*Math.sin(t),4.571,.167+.266*Math.cos(t)),.033,cut,6,.071);
    }
    f.ledge(u-.291,u+.291,4.519,4.664,-.271,.447,warm);
  }
  f.ledge(a-.481,b+.259,4.662,5.068,-2.036,.451,warm);
  f.ledge(a-.493,b+.286,4.978,5.077,-.377,.526,lead);
  const g=shift(f,-1.919);
  const glass=[[a+.345,b-.345,grade+.982,4.314]];
  cutWall(g,a-.094,b+.109,grade,4.693,glass,brick);
  reveal(g,...glass[0],{plane:-.097,depth:1.945,divisions:2,frame:sash,transom:.781,blind:false,tint:0x382822});
  g.ledge(a+.336,b-.336,grade,grade+.982,-.115,.093,walnut);
  for(const s of sides){
    const u=x+s*.391;
    g.ledge(u-.298,u+.298,grade+.117,grade+.881,.063,.122,teak);
    g.ledge(u-.246,u+.246,grade+.174,grade+.824,.107,.143,walnut);
    rail(g,x+s*.095,grade+.781,x+s*.095,grade+1.159,.178,.026,brass,7);
  }
  for(const [u,s] of [[a,-1],[b,1]]){
    const p=f.at(u,0,.042),q=g.at(u,0);
    const wall=s>0?segment([q.x,q.y],[p.x,p.y]):segment([p.x,p.y],[q.x,q.y]);
    wall.panel(0,wall.width,grade,4.676,0,brick);
    roofline(wall,0,wall.width,4.592,.163);
  }
  f.ledge(x-.114,x+.114,4.314,4.661,-1.113,-.91,new M(0xffe1ac,1.54));
  emitter(f.at(x,4.246,-.91),4.168,32,0xffda9d);
}
function west(){
  const f=segment([479.005,523.03],[479.005,531.12]);
  const q=[[.816,1.911,2.212,4.686],[2.207,3.308,2.212,4.686],[3.588,4.68,2.212,4.686],[1.576,3.922,.353,1.128]];
  const end=entry.centre-entry.half-523.03;
  rock(f,0,end,.081,5.055,q,.253);
  for(const [j,v] of q.entries()){
    if(j===3)doubleHung(f,v,iron,4,.817,.761);
    else doubleHung(f,v,sash,1,.591,1.571);
  }
  for(const x of [1.985,3.456])f.ledge(x-.147,x+.147,2.09,4.792,-.062,.183,warm);
  for(const z of [1.469,2.183,4.908])ledges(f,-.056,end+.166,z);
  portal(f);
  const northWindow=[6.021,7.465,5.943,8.164];
  cutWall(f,0,f.width,4.998,8.84,[[.611,4.719,5.698,8.145],northWindow],red);
  window(f,northWindow);
  // Deep three-sided box bay over the sandstone. The straight and splayed
  // transoms follow the same pitch around all three facets.
  const p=[[479.005,523.641],[478.314,524.569],[478.314,526.856],[479.005,527.749]];
  for(let i=0;i<3;i++){
    const g=segment(p[i],p[i+1]),w=g.width,n=i===1?2:1;
    window(g,[.093,w-.093,5.688,8.166],n);
    for(let j=0;j<=n;j++){
      const a=.05+(w-.1)*j/n;
      for(const off of [-.051,0,.051])rail(g,a+off,5.568,a+off,8.284,.096,.026,teak,6);
    }
    if(i===1)windowUnit(g,w*.246,7.544,.645,.429,.313);
    g.ledge(-.063,w+.063,5.252,5.662,-.095,.11,carve);
    ledges(g,-.061,w+.061,5.698,teak);
    roofline(g,-.081,w+.079,8.542,.232);
    const a=g.at(0,5.244,.181),b=g.at(w,5.244,.181);
    quad(a,b,g.at(w,5.101,-.504),g.at(0,5.101,-.504),lead);
  }
  plate(p,8.397,walnut);plate(p,5.235,teak,true);
  roofline(f,-.148,f.width+.122,8.981,.762);
  const g=shift(f,.317);
  const attic=[[2.457,3.336,9.316,10.783],[3.552,4.427,9.316,10.783],[4.638,5.511,9.316,10.783]];
  scales(g,-.053,8.122,8.956,9.133,13.819,attic,cedar);
  for(const q of attic)doubleHung(g,q,sash,1,.524,1.288);
  for(const x of [2.314,3.435,4.544,5.653]){
    g.ledge(x-.111,x+.111,9.274,11.047,.012,.189,teak);
    for(const z of [9.244,10.802])g.ledge(x-.148,x+.148,z,z+.126,.008,.237,carve);
  }
  sill(g,2.167,5.789,9.306,teak,.242);
  lintel(g,2.294,5.667,10.863,carve,.254);
  for(const s of sides){
    const x=4.028+s*4.337;
    rail(g,x,8.809,4.028,13.754,.291,.106,carve,6);
    rail(g,x,8.952,4.028,13.898,.293,.043,walnut,6);
  }
  rake(g,-.297,8.359,8.914,13.917,.389,8.93,blue,carve);
}
function addition() {
  const ring=[[482.397,519.939],[487.21,522.04],[491.479,521.738],[491.53,512.84],[483.26,512.84],[483.26,515.377],[482.397,515.377]];
  const detail=[
    [],[],[[1.59,2.964,1.033,3.621],[3.561,4.938,1.033,3.621],[5.749,6.909,1.033,3.621]],
    [[2.148,3.601,1.521,3.64],[4.054,5.522,1.521,3.64]],[],[],[[.69,1.94,1.674,3.891],[2.416,3.719,1.674,3.891]]
  ];
  for(let i=0;i<ring.length;i++){
    const g=segment(ring[i],ring[(i+1)%ring.length]),w=g.width;
    const openings=detail[i];
    cutWall(g,0,w,.079,5.249,openings,red);
    for(const q of openings)window(g,q,1,walnut);
    for(const [b,t,m] of [[.134,.458,bed],[.461,.86,warm],[.86,.96,shadow],[4.574,4.664,darkBrick],[4.787,4.925,redBase],[5.249,5.318,lead]])
      g.ledge(-.047,w+.047,b,t,-.294,.1,m);
    // Inside return of the stepped parapet.
    g.ledge(0,w,4.931,5.251,-.271,.022,brick);
    const q=shift(g,-.265);
    quad(q.at(0,4.904),q.at(w,4.904),q.at(w,5.288),q.at(0,5.288),darkBrick);
    if(i===3||i===6)pipe(g,w-.349,.521,4.856,.147,teak);
  }
  plate(ring,4.981,new M(0x878387,.31));
  for(const x of [483.86,485.19,486.52,487.85,489.18,490.51])B(x,513.141,4.978,x+.024,520.066,4.996,zinc);
  B(483.236,512.781,.116,484.152,513.611,10.662,brick);
  stack(483.693,513.194,.922,.833,9.893,11.821,brick);
  // Shallow sloping stone shoulder at the junction of wing and stack.
  const g=segment([483.236,512.781],[483.236,515.288]);
  g.wedge(.563,2.409,5.292,6.126,.008,red);
  rail(g,.594,6.443,1.635,5.314,.066,.094,cut);
  B(483.134,512.706,5.251,484.241,513.727,5.559,redBase);
  rod(v(489.581,516.911,4.935),v(489.581,516.911,5.322),.137,lead,8);
  rod(v(489.581,516.911,5.318),v(489.581,516.911,5.426),.196,tin,8,.121);
}
function returns() {
  const ring=[[479.005,531.12],[480.27,531.12],[480.27,534.11],[505.8,534.07],[505.8,527.85],[504.28,527.85],
    [504.28,522.342],[501.87,522.35],[500.63,521.07],[498.21,521.11],[496.98,522.38],[495.51,522.37],
    [493.33,520.85],[491.45,520.76],[487.33,520.109],[482.426,519.93]];
  const north=[[1.014,2.008,2.14,4.555],[4.016,5.204,2.08,4.555],[6.479,7.879,2.082,4.588],
    [11.174,12.416,1.791,4.241],[15.545,16.779,2.157,4.416],[19.773,21.235,1.885,4.196],[23.254,24.587,1.68,4.187],
    [1.006,2.123,6.001,8.003],[4.061,5.281,5.989,8.003],[6.517,7.899,5.991,8.003],[10.815,12.245,5.978,8.208],
    [14.628,16.016,5.849,7.821],[17.196,18.582,5.849,7.821],[21.24,22.435,5.712,7.756]];
  const east=[[1.141,2.406,1.218,3.873],[3.614,4.994,1.238,3.883],[1.161,2.371,5.625,7.81],[3.599,4.97,5.625,7.81]];
  const windows=[[],[[.799,2.161,2.309,3.512],[1.042,2.091,6.196,8.209]],north,east,[],
    [[.781,1.978,1.335,3.785],[3.374,4.646,1.335,3.785],[.769,1.956,5.354,7.636],[3.323,4.609,5.351,7.639]],
    [[.493,1.906,1.488,3.95],[.501,1.906,5.339,7.574]],[[.332,1.413,1.416,4.196],[.327,1.405,5.362,7.767]],
    [[.439,1.999,1.476,4.113],[.417,1.977,5.372,7.726]],[[.337,1.431,1.468,4.122],[.332,1.434,5.38,7.747]],
    [],[[.494,1.603,1.304,3.905],[.511,1.606,5.414,7.714]],[],[[1.017,2.471,5.853,7.994]],[[1.172,2.368,5.928,8.21]]];
  for(let i=0;i<ring.length-1;i++){
    const f=segment(ring[i],ring[i+1]),w=f.width,q=windows[i];
    const h=i>2&&i<13?8.526:8.934;
    cutWall(f,0,w,.116,h,q,i<3?red:brick);
    for(const a of q)window(f,a,a[1]-a[0]>1.5?2:1);
    if(i===1){
      windowUnit(f,1.38,2.412,.698,.459);
      ledges(f,0,w,3.932,redBase);ledges(f,0,w,5.116,redBase);
    }
    if(i<2)rock(f,0,w,.104,1.487,[],.33);
    else for(let j=0;j<3;j++)f.ledge(-.018,w+.018,.138+j*.291,.414+j*.291,-.033,.061,bed);
    ledges(f,0,w,i<3?1.573:1.092);
    roofline(f,-.041,w+.041,h);
    if([2,3,5].includes(i))pipe(f,w-.37,.581,h-.39,.174,lead);
    if(i===2){
      for(const x of [3.054,8.918,13.759,18.892]){
        f.ledge(x-.119,x+.119,.143,h-.352,-.073,.101,darkBrick);
        for(const z of [.991,4.911,8.05])f.ledge(x-.162,x+.162,z,z+.171,.046,.171,redBase);
      }
      // Timber bay facing north into the driveway, below a shallow hood.
      const m=shift(f,.358);
      for(const z of [2.114,5.982]) {
        window(m,[6.303,8.097,z,z+2.011],2,teak);
        m.ledge(6.151,8.235,z-.354,z-.043,-.569,.161,carve);
        for(const x of [6.19,8.164])m.ledge(x-.09,x+.09,z-.069,z+2.214,-.527,.137,teak);
        m.ledge(6.119,8.307,z+2.149,z+2.239,-.551,.166,lead);
      }
    }
  }
  // Corner stitching around the tower.
  const south=segment([482.426,519.93],[479.005,523.03]);
  south.panel(0,south.width,.1,8.913,-.012,red);
  south.ledge(-.08,south.width+.08,8.749,8.939,-.137,.16,lead);
}
function pitches(){
  const nodes=[[478.821,522.913],[478.821,531.481],[479.936,531.48],[479.936,534.429],[506.134,534.42],[506.134,527.533],[504.592,527.533],
    [504.592,522.037],[501.997,522.038],[500.814,520.769],[498.057,520.797],[496.845,522.045],[495.954,522.055],[493.413,520.522],[482.156,519.628]];
  plate(nodes,8.324,walnut);
  const a=v(479.941,519.79,8.958),b=v(479.941,534.427,8.958),c=v(495.119,534.427,8.958),d=v(495.119,520.027,8.958),
    r=v(487.353,521.328,13.848),s=v(487.353,529.003,13.848);
  roofFace(a,b,s,r,blue);roofFace(b,c,s,s,blue);roofFace(c,d,r,s,blue);roofFace(d,a,r,r,blue);
  for(const [p,q] of [[a,r],[b,s],[d,r],[c,s],[r,s]])rod(p,q,.091,lead,7);
  const south=segment([493.874,520.212],[482.621,520.212]);
  const q=[[4.339,6.471,9.295,10.711]];
  cutWall(south,0,south.width,8.439,9.145,[],red);
  scales(south,0,south.width,9.133,9.379,13.592,q,cedar);
  doubleHung(south,q[0],sash,2,.487);
  sill(south,4.199,6.613,9.292,carve,.338);
  lintel(south,4.239,6.596,10.742,carve,.278);
  for(const x of [4.396,5.921,6.328]){
    rod(south.at(x,8.932,.052),south.at(x,9.256,.307),.071,teak,6);
  }
  rake(south,-.315,11.582,8.921,13.732,.449,6.654,blue,carve);
  for(const [x,y,z,h] of [[482.07,526.297,10.24,14.533],[492.92,525.715,9.58,14.092],[498.818,531.038,10.221,13.243]]) stack(x,y,.831,1.079,z,h,brick);
  const l=v(488.554,529.18,12.533),m=v(502.566,529.18,12.533);
  const w=v(487.707,522.046,8.561),u=v(487.707,534.442,8.919),t=v(505.023,522.046,8.561),k=v(506.166,534.443,8.56);
  roofFace(w,t,m,l,slate);roofFace(u,k,m,l,slate);roofFace(t,k,m,m,slate);
  rod(l,m,.084,lead,9);
  for(const p of [t,k])rod(p,m,.076,zinc,7);
  // Two south-facing hipped dormers and a narrow vent opposite them.
  for(const x of [494.2,499.302]){
    const g=segment([x+.898,524.642],[x-.898,524.642]);
    cutWall(g,0,1.796,9.522,11.187,[[.217,1.579,9.872,11.006]],brick);
    doubleHung(g,[.217,1.579,9.872,11.006],ivory,2,.583);
    g.wedge(0,1.796,11.187,12.087,0,carve);
    rake(g,-.156,1.952,11.107,12.155,.237,4.017,slate,teak);
    for(const z of [0,1.796]){
      const A=g.at(z,9.364),B=g.at(z,11.18),C=g.at(z,11.18,-3.36);
      if(z===0)tri(A,B,C,carve);else tri(A,C,B,carve);
    }
  }
  const apex=v(499.415,522.839,9.83);
  for(let i=8;i<=11;i++)roofFace(v(...nodes[i-1],8.501),v(...nodes[i],8.501),apex,apex,blue);
  const g=segment([505.938,534.364],[505.938,527.589]);
  g.wedge(0,g.width,8.434,11.446,0,brick);
  rake(g,-.202,g.width+.208,8.462,11.555,.248,4.738,slate);
  g.ledge(2.864,3.86,9.027,10.163,-.152,.068,walnut);
  for(let i=0;i<9;i++)g.ledge(2.911,3.809,9.108+i*.11,9.173+i*.11,.041,.104,lead);
}
function garden() {
  stGeorgeFence(514.109,528.029,471.717,1.021,[514.258,527.88]);
  const g=segment([473.052,525.73],[473.052,527.561]);
  for(const x of [.044,g.width-.044])g.ledge(x-.042,x+.042,.131,2.252,-.056,.026,iron);
  g.ledge(.075,g.width-.075,.722,2.11,-.071,.018,new M(0xd9dad4,.39));
  for(const z of [.741,1.011,1.772,2.087])g.ledge(-.055,g.width+.055,z,z+.047,-.086,.039,zinc);
  letters(g,'TORONTO',.925,1.882,.721,.107,.023,iron);
  letters(g,'CENTRE FOR INDUSTRIAL',.913,1.569,1.392,.08,.026,iron);
  letters(g,'RELATIONS AND',.913,1.392,1.056,.09,.026,iron);
  letters(g,'HUMAN RESOURCES',.913,1.241,1.267,.079,.026,iron);
  letters(g,'121 ST GEORGE',.913,.838,1.119,.087,.026,iron);
  for(const y of [523.14,524.12,525.114,526.131,527.144])housesPlace(Box,v(477.774,y,.154),0,1.29,1.742);
  for(const y of [515.318,516.127,516.936,517.745,518.554,519.363])housesPlace(Hosta,v(481.152,y,.152),1.414,1.182,1.076);
  for(const z of [.198,1.977,3.467])housesPlace(Ivy,v(480.133,533.894,z),-Math.PI*.5,1.017,1.032);
}
export function baileyHouse(){
  group('Centre for Industrial Relations / John R. Bailey House');
  west();turret();addition();returns();pitches();garden();
}
