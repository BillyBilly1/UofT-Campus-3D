// Peter F. Bronfman Courtyard. KPMB and Barton Myers' right-angle
// cloister is anchored by two square stair towers. The low court elevation
// is a separate leaf in front of the clerestory and pitched teaching rooms.
// See the architect's photographs, city drawing 80 and the court panorama.
import { B, M, v, group, rod, segment, shift, plate, letters, reveal, emitter, tri, quad, mix } from '../../park-east/common.js';
import { housesPlace, Hosta, Striped } from '../../../landscape/house-flora.js';
import { Tree } from '../../../landscape/grove.js';
import { Elm, Sugar, Norway } from '../../../landscape/tree-sites.js';
import { iron, lead, zinc, brass, sides, cutWall, pipe, rail } from './joinery.js';
import { courtFaces } from '../../../../../simulation/campus/quad-core.js';
const face=new M(0xb36449,.0231),rust=new M(0x924c39,.0231),buff=new M(0xc69f83,.0212),
  oak=new M(0x96572c,.0218), maple=new M(0xc48952,.0218),stain=new M(0x704328,.0218),cream=new M(0xd7ceb9,.0214),
  cement=new M(0xb6afa2,.0214),joint=new M(0x675d51,.0212),granite=new M(0x817b70,.0227),
  titanium=new M(0xa8afb2,.39),light=new M(0xf6dfb1,1.39),glass=new M(0xc8d9d4,-6),
  dark=new M(0x3f3b36,.16),steel=new M(0x8c8f89,.42),slab=new M(0xa59f96,.0216);
function graniteBase(f,a,b,z,h) {
  f.panel(a,b,z,h,.001,joint);
  const n=Math.max(1,Math.round((h-z)/.355));
  for(let j=0;j<n;j++) {
    const low=z+(h-z)*j/n,t=z+(h-z)*(j+1)/n;
    for(let x=a-(j%2)*.413;x<b-.018;x+=.893){
      const l=Math.max(x,a),r=Math.min(b,x+.881);
      if(r>l+.023)f.ledge(l+.005,r-.004,low+.006,t-.006,-.008,.046,granite);
    }
  }
}
function lintel(f,a,b,z){
  const k=Math.ceil((b-a)/.083);
  for(let j=0;j<k;j++)f.ledge(a+(b-a)*j/k+.003,a+(b-a)*(j+1)/k-.003,z,z+.269,-.049,.013,rust);
}
function strip(f,a,b,h){
  f.ledge(a,b,h-.191,h-.021,-.069,.049,granite);
  f.ledge(a,b,h-.023,h+.014,-.054,.082,steel);
}
function parapet(f,z,depth=.378){
  f.ledge(0,f.width,z-.176,z-.05,-depth,.037,face);
  f.ledge(-.061,f.width+.061,z-.058,z+.025,-depth-.043,.074,steel);
  for(let x=.873;x<f.width-.01;x+=1.48)f.ledge(x-.016,x+.016,z-.074,z+.044,-depth-.051,.083,zinc);
}
function panelLight(g,x,z){
  g.ledge(x-.427,x+.427,z-.102,z+.11,.047,.158,cream);
  g.ledge(x-.416,x+.416,z-.11,z-.079,.083,.163,light);
  emitter(g.at(x,z-.138,.165),3.742,19,0xffe7bb);
}
function pair(f,a,b,z,h,d=.322) {
  const u=(a+b)/2;
  f.panel(a,b,z,h,-d,glass);
  for(const [x,s] of [[a,.081],[u,.048],[b,.081]]){
    f.ledge(x-s,x+s,z,h,-d-.077,-d+.056,oak);
    f.ledge(x-.013,x+.013,z,h,-d+.029,-d+.063,maple);
  }
  for(const q of [z+.084,h-.091])f.ledge(a,b,q-.084,q+.084,-d-.055,-d+.056,oak);
  for(const v of sides){
    const x=u+.178*v;
    rail(f,x,z+.838,x,z+1.322,-d+.118,.023,zinc,8);
    for(const t of [.862,1.301])rod(f.at(x,z+t,-d+.056),f.at(x,z+t,-d+.119),.018,steel,6);
  }
  f.ledge(a,b,z+.986,z+1.038,-d+.074,-d+.109,steel);
  for(const s of sides){
    const x=s<0?a:b;
    f.ledge(x-.056,x+.056,z-.012,h+.014,-d-.086,.014,oak);
  }
  f.ledge(a-.061,b+.061,h-.023,h+.068,-d-.046,.031,stain);
  f.ledge(a,b,z-.031,z+.01,-d-.061,.019,steel);
}
function cloister(f,centres,north=false) {
  const w=f.width,k=centres.length;
  const openings=centres.map(x=>[x-1.062,x+1.062,.474,3.952]);
  const high=north?6.512:6.097;
  const transoms=north?centres.map(x=>[x-1.364,x+1.364,5.433,6.118]):[];
  cutWall(f,0,w,.099,high,[...openings,...transoms],face);
  for(const [a,b,z,t] of transoms){
    reveal(f,a,b,z,t,{frame:lead,depth:1.57,plane:-.207,blind:false,tint:0x887b66});
    f.ledge(a+.018,b-.021,z+.048,t-.027,-.448,-.394,cream);
    f.ledge(a-.076,b+.079,z-.069,z+.012,-.254,.071,granite);
    f.ledge(a-.117,b+.112,t-.017,t+.049,-.264,.063,steel);
  }
  let end=0;
  for(let i=0;i<k;i++){
    const [a,b,z,h]=openings[i],x=centres[i];
    graniteBase(f,end,a,.119,1.371);
    pair(f,a,b,z,h);lintel(f,a-.019,b+.019,h+.06);
    strip(f,end,b+.328,5.165);
    panelLight(f,x,5.068);
    end=b;
  }
  graniteBase(f,end,w,.119,1.371);
  strip(f,end+.328,w,5.165);
  parapet(f,high+.035,.641);
  // Beamed gallery behind the continuous rhythm of double doors. Both
  // ends of the hall close against the towers. Internal doors correspond
  // to the teaching spaces rather than individual window-sized boxes.
  f.ledge(0,w,.31,.463,-3.635,-.281,slab);
  f.ledge(0,w,4.138,4.349,-3.68,-.279,cream);
  f.panel(0,w,.411,4.284,-3.547,cream);
  for(const [i,x] of centres.entries()){
    if(i%2===0){
      f.ledge(x-.583,x+.583,.459,2.994,-3.566,-3.482,oak);
      f.ledge(x-.414,x+.412,1.373,2.725,-3.497,-3.451,dark);
      f.ledge(x-.412,x+.41,1.374,2.722,-3.443,-3.432,glass);
      f.ledge(x+.419,x+.496,1.282,1.526,-3.496,-3.359,brass);
    }else{
      f.ledge(x-.755,x+.755,1.09,1.922,-3.569,-3.415,stain);
      f.ledge(x-.701,x+.701,1.147,1.868,-3.424,-3.402,cream);
      f.ledge(x-.536,x+.536,1.245,1.398,-3.417,-3.361,maple);
    }
    for(const t of [-1.194,0,1.194]){
      f.ledge(x+t-.071,x+t+.071,3.771,4.19,-3.583,-.248,maple);
    }
    f.ledge(x-.041,x+.039,3.884,3.997,-2.499,-1.246,light);
    if(i%2)emitter(f.at(x,3.671,-1.851),3.99,32,0xffd9a3);
  }
  for(const x of [.069,w-.069])f.ledge(x-.074,x+.074,.426,4.32,-3.65,-.293,cream);
  for(const [a,b] of [[.328,.862],[w-.829,w-.327]])f.ledge(a,b,3.491,6.131,.001,.03,rust);
  for(let j=1;j<k;j++){
    const x=(centres[j-1]+centres[j])*.5;
    f.ledge(x-.022,x+.022,.144,6.115,.039,.061,joint);
  }
  for(const u of [.258,w-.269])pipe(f,u,.54,5.855,.09,steel);
  // Two full-depth granite steps. Narrow mitres align at the garden turn.
  f.ledge(.012,w-.012,.079,.179,-.19,1.113,slab);
  for (const [t,d] of [[.311,.691],[.471,.368]]){
    f.ledge(-.031,w+.032,t-.167,t,-.343,d,slab);
    for(let x=1.151;x<w;x+=1.173)f.ledge(x-.006,x+.006,t-.144,t+.002,.026,d+.004,joint);
  }
  // The tall inner wall is set back well behind the low outer parapet.
  const g=shift(f,-1.868);
  const slots=centres.map(c=>[c-1.373,c+1.373,6.254,7.106]);
  cutWall(g,0,w,5.848,7.636,slots,face);
  for(const [a,b,z,t] of slots){
    reveal(g,a,b,z,t,{frame:lead,depth:1.683,plane:-.146,blind:false,tint:0x9d9070});
    g.ledge(a,b,t-.044,t+.008,-.102,.049,steel);
  }
  f.ledge(0,w,5.833,5.937,-1.981,-.389,steel);
  parapet(g,7.61,.242);
}
function roof(p,q,r,s,divisions){
  if(q.sub(p).cross(s.sub(p)).z<0)[p,q,r,s]=[q,p,s,r];
  quad(p,q,r,s,titanium);
  for(let j=0;j<=divisions;j++){
    const a=mix(p,q,j/divisions),b=mix(s,r,j/divisions);
    rod(a,b,.026,steel,5);
    rod(a.add(v(0,0,.04)),b.add(v(0,0,.04)),.016,zinc,4);
  }
  rod(p,q,.084,lead,8);
}
function lane(f,layout) {
  const holes=[];
  for(const [x,w,c] of layout){
    if(c!==2)holes.push([x-w/2,x+w/2,c===1?.134:.995,3.53]);
    if(c!==3)holes.push([x-w/2,x+w/2,4.384,6.93]);
  }
  cutWall(f,0,f.width,.08,7.581,holes,face);
  let last=0;
  for(const [x,w,c] of layout){
    if(c===1){graniteBase(f,last,x-w/2,.144,.961);last=x+w/2;}
  }
  graniteBase(f,last,f.width,.144,.961);
  for(const q of holes){
    if(q[2]<.2){
      pair(f,...q,.216);
      f.ledge(q[0],q[1],.091,.135,-.32,.228,slab);
      f.panel(q[0],q[1],.14,3.53,-1.853,dark);
      f.ledge(q[0]-.134,q[1]+.135,3.731,3.819,-.06,.633,steel);
    }else{
      reveal(f,...q,{depth:2.09,frame:lead,plane:-.221,divisions:2,transom:.316,tint:0x494338,blind:false});
      f.ledge(q[0]-.063,q[1]+.066,q[2]-.134,q[2]-.066,-.038,.082,granite);
      if(q[3]>4){
        f.ledge(q[0]+.08,q[1]-.08,6.277,6.869,-.614,-.563,cream);
        for(const x of [q[0]+.124,q[1]-.124])f.ledge(x-.014,x+.014,4.962,6.896,-.61,-.558,steel);
      }
    }
    lintel(f,q[0]-.05,q[1]+.05,q[3]+.021);
  }
  strip(f,0,f.width,4.054);parapet(f,7.58);
  for(const u of [.217,f.width-.229])pipe(f,u,.476,7.241);
}
function longReturn(){
  const {a,b,doors}=courtFaces[0];
  cloister(segment(a,b),doors);
  const back=segment([529.743,547.274],[529.891,517.186]);
  lane(back,[[2.294,2.178,0],[6.52,2.178,0],[10.741,2.178,0],[14.971,2.178,1],[19.20,2.178,0],[23.426,2.178,0],[27.646,2.178,0]]);
  const l=v(525.198,517.011,9.847),r=v(525.053,551.896,9.847);
  roof(v(522.024,517.011,7.529),v(521.873,547.413,7.529),r,l,52);
  roof(v(530.118,517.123,7.529),v(529.948,549.103,7.529),r,l,54);
  rod(l,r,.119,steel,8);
  const end=segment([529.891,517.186],[520.424,517.13]);
  end.panel(0,end.width,.103,7.595,0,brickEnd);
  tri(end.at(0,7.523),l,end.at(end.width,7.523),face);
}
const brickEnd=new M(0xa15940,.0231);
function shortReturn(){
  const {a,b,doors}=courtFaces[1];
  cloister(segment(a,b),doors,true);
  const back=segment([503.472,556.57],[520.231,556.65]);
  lane(back,[[2.098,2.153,0],[6.273,2.153,0],[10.459,2.153,1],[14.635,2.153,0]]);
  const l=v(503.261,551.836,9.85),r=v(525.053,551.896,9.847);
  roof(v(503.361,548.789,7.547),v(521.873,547.413,7.529),r,l,34);
  roof(v(503.289,556.79,7.53),v(520.347,556.883,7.53),r,l,31);
  rod(l,r,.109,steel,9);
}
// The narrow ends of the stairs are brick with dark grilles. The long
// sides above the doors show the cream precast inside the brick bookends.
function stairWell(f,back,doorEnd) {
  const w=f.width,g=segment([f.at(w,0,-back).x,f.at(w,0,-back).y],[f.at(0,0,-back).x,f.at(0,0,-back).y]);
  const sidesF=[segment([f.at(0,0,-back).x,f.at(0,0,-back).y],[f.o.x,f.o.y]),segment([f.at(w,0).x,f.at(w,0).y],[f.at(w,0,-back).x,f.at(w,0,-back).y])];
  // Intermediate landings can be seen in profile behind the square light.
  for(const [j,b] of [f,g].entries()){
    const q=[[.954,w-.963,4.404,6.984],[1.082,w-1.095,8.27,10.813]];
    if(j||doorEnd)q.push([1.277,w-1.279,.481,3.922]);
    cutWall(b,0,w,.108,11.965,q,face);
    for(const [a,c] of [[0,1.277],[w-1.279,w]])graniteBase(b,a,c,.141,1.371);
    if(!j&&!doorEnd)graniteBase(b,1.277,w-1.279,.141,1.371);
    for(const x of [.312,w-.322])b.ledge(x-.011,x+.011,1.369,11.913,.011,.029,rust);
    const [a,c,z,h]=q[0];
    reveal(b,a,c,z,h,{plane:-.223,depth:2.708,frame:lead,tint:0x615f56,blind:false});
    for(const u of [a,c])b.ledge(u-.064,u+.064,z-.055,h+.046,-.24,.048,lead);
    for(const t of [z,h])b.ledge(a-.063,c+.063,t-.058,t+.07,-.226,.086,lead);
    b.ledge(a,c,z+.042,z+.201,-2.913,-.887,cement);
    for(let n=0;n<13;n++){
      const x=a+.197+n*.183;
      rail(b,x,z+.191,x,z+1.131,-.935,.021,steel);
    }
    rail(b,a,z+1.12,c,z+1.12,-.936,.047,steel);
    const [l,r,t,k]=q[1];
    b.panel(l,r,t,k,-.156,iron);
    for(const x of [l,r])b.ledge(x-.066,x+.066,t-.057,k+.051,-.231,.094,lead);
    for(let j=0;j<20;j++){
      const h=t+j*(k-t)/20;
      const p=b.at(l,h,.084),q=b.at(r,h,.084),u=b.at(l,h+.091,-.077),v=b.at(r,h+.091,-.077);
      quad(q,p,u,v,iron);
      b.ledge(l,r,h-.019,h+.004,-.066,.083,lead);
    }
    if(q.length===3){
      pair(b,...q[2]);b.panel(q[2][0],q[2][1],.484,3.932,-2.04,dark);
      for(let i=0;i<3;i++)b.ledge(.95,w-.934,.049,.207+i*.137,-.398,.888-i*.29,slab);
    }
    parapet(b,12.06,.477);
  }
  for(const b of sidesF){
    b.panel(0,back,.096,6.127,0,face);
    b.panel(0,back,6.125,11.994,0,cream);
    for(const x of [.142,back-.144])b.ledge(x-.152,x+.152,.147,12.021,-.189,.192,face);
    for(let x=2.493;x<back-.4;x+=2.497)b.ledge(x-.011,x+.011,6.2,11.966,0,.013,cement);
    b.ledge(.347,back-.344,11.915,12.061,-.12,.136,new M(0x57756d,.38));
  }
  const points=[f.at(0,0),f.at(w,0),g.at(0,0),g.at(w,0)].map(p=>[p.x,p.y]);
  plate(points,11.927,steel);
  const r=shift(f,-1.913);
  r.ledge(1.341,w-1.327,11.923,12.194,-1.98,.207,lead);
  for(const a of [1.571,w-1.568]){
    r.ledge(a-.134,a+.134,12.166,12.287,-1.863,.052,zinc);
  }
}
function cross(){
  // Square roof above the diagonal service stair. A recessed air handling
  // unit and exhaust trunk sit between the sloping sheet-metal returns.
  const ring=[[520.231,556.65],[523.537,556.681],[529.66,556.716],[529.713,550.556],[529.743,547.274],[520.281,547.212]];
  for(let i=0;i<4;i++) {
    const g=segment(ring[i],ring[i+1]);
    if(i===1)lane(g,[[2.841,1.723,2]]);
    else if(i===2)lane(g,[[2.353,2.256,1]]);
    else{g.panel(0,g.width,.102,7.595,0,face);graniteBase(g,0,g.width,.087,1.36);parapet(g,7.593);}
  }
  plate(ring,7.567,lead);
  const a=v(525.048,546.928,7.786),b=v(520.033,551.932,7.787),c=v(524.866,556.791,7.791),d=v(530.044,551.93,7.792);
  for(const [u,t] of [[a,b],[b,c],[c,d],[d,a]]){
    rod(u,t,.097,cement,8);
    rod(u.add(v(0,0,.124)),t.add(v(0,0,.124)),.033,zinc,6);
  }
  B(522.888,551.182,7.552,527.057,552.933,8.33,steel);
  B(522.806,551.063,8.331,527.198,553.058,8.376,titanium);
  for(const x of [523.823,525.126,526.411]){
    const p=v(x,552.098,8.373);
    rod(p,p.add(v(0,0,.079)),.5,dark,16);
    for(let k=0;k<8;k++){
      const angle=k*Math.PI*.25;
      rod(p.add(v(0,0,.093)),p.add(v(.472*Math.sin(angle),.472*Math.cos(angle),.093)),.017,lead,4);
    }
    rod(p.add(v(0,0,.089)),p.add(v(0,0,.154)),.123,steel,9);
  }
  B(525.921,549.514,7.567,526.882,551.184,8.07,zinc);
  for(let x=523.051;x<526.929;x+=.34)B(x,551.166,7.709,x+.017,551.219,8.218,lead);
}
function gate(){
  const x=495.498,y=508.47,t=512.803;
  const g=segment([x,y],[x,t]);
  const w=g.width,a=1.001,b=w-.972,h=3.168;
  cutWall(g,0,w,.136,5.447,[[a,b,.122,h]],face);
  const r=segment([x+.627,t],[x+.627,y]);
  cutWall(r,0,w,.126,5.447,[[w-b,w-a,.109,h]],face);
  for(const [s,l,u] of [[g,a,b],[r,w-b,w-a]]){
    for(const [o,p] of [[0,l],[u,w]])graniteBase(s,o,p,.102,1.148);
    strip(s,0,w,4.426);parapet(s,5.517,.319);
    letters(s,'PETER F BRONFMAN',w/2,3.857,2.221,.142,.031,buff);
    letters(s,'COURTYARD',w/2,3.595,1.422,.151,.031,buff);
  }
  for(const [u,o] of [[y+a,1],[y+b,-1]]){
    const side=segment([x+(o<0?.627:0),u],[x+(o<0?0:.627),u]);
    side.panel(0,.627,.144,h,0,face);
    graniteBase(side,0,.627,.144,1.147);
    side.ledge(0,.627,h-.198,h,-.017,.031,granite);
  }
  quad(g.at(a,h),g.at(b,h),g.at(b,h,-.627),g.at(a,h,-.627),face);
  B(x+.012,y,5.348,x+.615,t,5.461,steel);
  // Thin opened leaves fold against the jambs, leaving the path through.
  for(const u of [y+a+.051,y+b-.051]) {
    for(const z of [.315,.461,2.784,2.948])B(x+.12,u-.018,z,x+1.178,u+.018,z+.032,iron);
    for(let j=0;j<9;j++){
      const v0=x+.157+j*.124;
      rod(v(v0,u,.288),v(v0,u,3.043),.016,iron,6);
      rod(v(v0,u,3.031),v(v0,u,3.141),.037,iron,6,.006);
    }
  }
  for(let x=491.61;x<495.413;x+=.149){
    rod(v(x,512.777,.138),v(x,512.777,3.918),.018,zinc,5);
  }
  for(const z of [.412,2.071,3.692])B(491.503,512.747,z,495.555,512.808,z+.048,iron);
  for(const u of [509.099,512.196])for(let j=0;j<18;j++)housesPlace(j%3?Hosta:Striped,v(481.918+j*.731,u,.151),0,1.014,1.126);
}
function paving(){
  // Pavers stay clear of the measured grass islands. A running band of
  // narrow pieces follows the two raised edges in front of the French doors.
  const stone=new M(0xb6b2a5,.0214);
  function bay(x,y,u,t,n,m,h=.179){
    const dx=(u-x)/n,dy=(t-y)/m;
    B(x,y,.066,u,t,h-.013,joint);
    for(let i=0;i<n;i++)for(let j=0;j<m;j++)B(x+i*dx+.006,y+j*dy+.006,h-.013,x+(i+1)*dx-.006,y+(j+1)*dy-.006,h,stone);
  }
  bay(481.151,509.711,514.692,511.57,30,2);
  bay(514.7,509.691,519.697,517.169,5,7);
  bay(517.891,517.171,519.663,546.541,2,25);
  bay(503.511,544.923,517.891,546.548,13,2);
  bay(505.881,511.57,507.467,544.922,2,30);
  bay(495.616,535.818,505.881,537.521,9,2);
  bay(507.467,535.818,517.891,537.521,9,2);
  // Detailing of the timber display board by the south end of the court.
  const f=segment([506.059,521.517],[506.059,516.64]);
  for(const a of [.346,4.531])f.ledge(a-.088,a+.088,.127,2.797,-.097,.061,lead);
  for(let j=0;j<23;j++)f.ledge(0,4.877,.347+.114*j,.448+.114*j,-.107,.096,stain);
  f.ledge(.429,4.433,.884,2.769,.073,.18,lead);
  f.ledge(.531,4.329,.973,2.678,.175,.189,cream);
  f.ledge(.542,1.506,.976,2.667,.189,.216,new M(0x286199,.28));
  letters(f,'WOODSWORTH',2.872,2.294,2.29,.171,.209,iron);
  for(const i of [1.724,2.367,3.017,3.662]){
    f.ledge(i,i+.543,1.384,2.049,.191,.212,granite);
    for(const z of [1.143,1.217,1.295])f.ledge(i,i+.516,z,z+.023,.194,.214,lead);
  }
  // Fixed low timber seats run beside the pinboard. The municipal
  // canopy already has the large tree in the centre of the court.
  for(const [a,b] of [[.119,2.272],[2.363,4.789]]){
    for(const x of [a+.204,b-.207])f.ledge(x-.051,x+.052,.117,.534,.183,.698,lead);
    f.ledge(a,b,.468,.528,.162,.715,iron);
    for(let i=0;i<5;i++)f.ledge(a,b,.524,.595,.169+.117*i,.274+.117*i,stain);
  }
}
export function gardenTrees(grove){
  for(const [model,x,y,scale,height,a] of [
    [Elm,512.935,523.921,1.036,.921,.36],
    [Sugar,512.381,542.248,.884,.826,1.44],
    [Norway,516.255,539.121,.623,.714,3.286],
    [Elm,503.018,542.193,.882,.774,2.74],
  ])grove.placements.push(new Tree(model,v(x,y,.11),a,scale,height,52,true));
}
export function bronfman(){
  group('Woodsworth College / Peter F. Bronfman Courtyard and galleries');
  longReturn();shortReturn();cross();
  for(const [index,depth] of [[2,13.319],[3,13.355]]){
    const {a,b}=courtFaces[index];
    stairWell(segment(a,b),depth,true);
  }
  // Short rear exits at the ends of the stair towers.
  const a=segment([498.691,558.614],[503.462,558.635]),b=segment([531.89,517.201],[531.923,512.433]);
  for(const g of [a,b]){
    lane(g,[[g.width*.51,2.066,1]]);
    for(const i of [0,g.width]){
      const p=g.at(i,0),q=g.at(i,0,-2.049),w=i?segment([p.x,p.y],[q.x,q.y]):segment([q.x,q.y],[p.x,p.y]);
      w.panel(0,w.width,.119,7.589,0,face);parapet(w,7.592);graniteBase(w,0,w.width,.163,.974);
    }
    g.ledge(0,g.width,7.422,7.568,-2.096,.034,steel);
  }
  gate();paving();
}
