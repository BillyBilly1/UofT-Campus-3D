// 117 St George. May 2026 construction, not the proposed glass elevations.
// Axes from city report pp. 74–78, checked against the 2025 orthophoto.
// The former drill hall no longer closes the south half of the block.
import { B, M, v, quad, rod, segment, faces, rectangle, group, letters, plate, emitter } from '../../park-east/common.js';
import { cutWall, rock, iron, zinc, lead, sides, rail, brick } from './joinery.js';
import { fit } from './fittings.js';
import { lift } from './lifting.js';
const pale=new M(0xcac7ba,.0214), cement=new M(0xaca9a0,.0214),patch=new M(0xa29e93,.0214),
  white=new M(0xe8e3d3,.31), oak=new M(0xb88b55,.0218), timber=new M(0xb69667,.0218),
  wafer=new M(0xcba677,.0218), brown=new M(0x814d33,.0218),steel=new M(0x213e76,.38),
  blue=new M(0x23447d,.28), gold=new M(0xf0ae23,.42), solder=new M(0x9c9e9b,.49),
  red=new M(0xad4127,.36), nail=new M(0x7f7e77,.36),wrap=new M(0xdaceb8,.0214),
  hoard=new M(0x273454,.29),asphalt=new M(0x827e74,.0214);
const beam=([x,y,z],[a,b,c],m=steel,r=.081)=>rod(v(x,y,z),v(a,b,c),r,m,4);
function clamp(fine){
  // Chair and pressure pad on the flanges of the retention frame.
  B(-.19,-.061,-.182,.19,.062,.181,steel);
  if(!fine)return;
  for(const i of sides)for(const j of sides)
    rod(v(i*.123,-.083,j*.11),v(i*.123,.088,j*.11),.024,zinc,6);
}
function retention(y,u){
  for(const x of [475.18,477.716])for(const a of [y,u]){
    B(x-.303,a-.408,.141,x+.426,a+.415,.713,cement);
    B(x-.261,a-.267,.711,x+.259,a+.27,.781,lead);
    B(x-.053,a-.102,.778,x+.053,a+.102,10.783,steel);
    for(const i of sides)B(x-.131,a+i*.104-.023,.754,x+.131,a+i*.104+.024,10.788,steel);
    for(const z of [.794,3.877,7.392,10.607]){
      fit(clamp,v(x,a-.128,z));
      for(const i of sides)B(x-.146,a+i*.131-.024,z-.203,x+.145,a+i*.131+.022,z+.204,steel);
    }
  }
  const h=[.802,3.877,7.392,10.607];
  for(const [i,z] of h.entries()){
    for(const x of [475.18,477.716])B(x-.091,y,z-.114,x+.091,u,z+.109,steel);
    for(const a of [y,u]){
      B(475.181,a-.089,z-.115,477.716,a+.087,z+.111,steel);
      if(i<3){
        beam([475.185,a,z],[477.711,a,h[i+1]]);
        beam([477.711,a,z],[475.182,a,h[i+1]]);
      }
    }
    if(i<3)for(const x of [475.18,477.716]) {
      beam([x,y,z],[x,u,h[i+1]],steel,.058);
      beam([x,u,z],[x,y,h[i+1]],steel,.058);
    }
    if(i>0&&i<3) {
      B(477.67,y-.079,z-.135,480.54,y+.089,z+.13,steel);
      B(477.67,u-.08,z-.135,480.54,u+.079,z+.13,steel);
    }
  }
}
// The two storeys of the entrance tower survive. The upper opening is a
// balcony with pierced, square balusters. Its squared spire is boxed in.
function officers(){
  group('Woodsworth College / COTC portal and facade retention');
  const y=479.024,t=482.684;
  for(const a of [y,t-.377]){
    B(476.491,a,.133,480.231,a+.377,8.747,brick);
    for(const z of [.402,3.941,8.594])B(476.449,a-.028,z,480.249,a+.414,z+.082,brown);
    B(476.497,a,.125,476.956,a+.376,.638,cement);
    B(476.471,a-.02,8.747,480.26,a+.407,8.829,zinc);
  }
  B(476.524,y+.371,3.798,480.214,t-.368,4.071,cement);
  B(476.517,y+.372,7.136,480.096,t-.369,8.762,brick);
  B(476.469,y+.367,8.753,480.16,t-.368,8.824,zinc);
  B(478.432,y+.369,.12,479.992,t-.372,.523,cement);
  B(479.739,y+.387,.533,479.949,t-.396,7.146,wafer);
  const f=segment([476.511,y],[476.511,t]);
  f.ledge(.366,3.31,4.023,4.161,-.249,.083,cement);
  f.ledge(.366,3.31,5.023,5.177,-.238,.061,pale);
  f.ledge(.366,3.31,4.512,4.603,-.21,.042,pale);
  for(let j=0;j<=10;j++){
    const x=.448+j*.277;
    f.ledge(x-.048,x+.048,4.137,5.063,-.193,.031,cement);
  }
  for(const z of [4.18,4.621])for(let j=0;j<10;j++) {
    const x=.588+j*.277;
    f.ledge(x-.098,x+.098,z+.084,z+.185,-.126,-.011,pale);
    f.ledge(x-.034,x+.034,z+.004,z+.269,-.137,-.011,pale);
  }
  f.ledge(.364,3.299,7.121,7.306,-.357,.021,brown);
  // The spire is set back inside the brick cheeks, with wrapped joints
  // visible on its southern sunlit side above the temporary steelwork.
  B(476.828,479.328,8.788,479.967,482.37,13.746,wrap);
  faces(rectangle(476.828,479.328,479.967,482.37),g=>{
    for(const z of [9.406,10.677,11.937,13.168])g.ledge(0,g.width,z-.018,z+.018,-.012,.011,cement);
    for(const u of [.177,g.width-.177])g.ledge(u-.022,u+.021,8.771,13.741,-.009,.009,pale);
    g.ledge(-.036,g.width+.036,13.725,13.816,-.208,.049,nail);
  });
  B(476.869,479.38,13.735,479.92,482.326,13.782,lead);
  for(const [a,b,width] of [[475.963,479.026,1.345],[482.681,486.359,1.648]]){
    const s=segment([480.116,a],[480.116,b]),c=s.width/2;
    const holes=[[c-width/2,c+width/2,1.098,3.229],[c-width/2,c+width/2,5.08,7.029]];
    rock(s,0,s.width,.11,8.327,holes,.256);
    const g=segment([480.664,b],[480.664,a]);
    cutWall(g,0,g.width,.113,8.325,holes,brick);
    for(const [x,u,z,t] of holes){
      s.ledge(x-.122,u+.127,z-.176,z,-.559,.121,pale);
      s.ledge(x-.171,u+.171,t-.021,t+.272,-.551,.066,cement);
      for(const i of [x,u])s.ledge(i-.046,i+.046,z,t,-.555,.03,brick);
      s.ledge(x,u,z+.021,t-.017,-.404,-.335,oak);
      g.panel(x,u,z+.025,t-.004,-.14,wafer);
      for(const h of [z+.19,t-.197])g.ledge(x-.09,u+.091,h,h+.126,-.218,.06,brown);
    }
    for(const i of [a,b]){
      B(480.122,i-.062,.136,480.632,i+.077,8.38,brick);
      for(const z of [1.569,4.099,6.644,8.269]){
        B(480.018,i-.082,z,480.721,i+.122,z+.138,iron);
        fit(clamp,v(480.702,i,z+.081),Math.PI/2);
      }
    }
    s.ledge(-.037,s.width+.022,8.273,8.449,-.593,.094,pale);
  }
  retention(476.193,478.43);retention(483.295,485.946);
}
const levels=[.32,5.901,10.848,15.053,19.273,23.459,27.794];
// Straight form joints follow each concrete pour, including tie rods,
// recesses for future landings and the temporary plywood infill panels.
function form(f,lo,hi,voids,board=false){
  const n=Math.ceil(f.width/1.202);
  for(let j=0;j<n;j++){
    const a=f.width*j/n,b=f.width*(j+1)/n;
    cutWall(f,a,b,lo,hi,voids,pale);
    const span=(x,z)=>voids.some(([l,r,t,h])=>x>l&&x<r&&z>t&&z<h);
    if(a>0)for(const [l,h] of [[lo,lo+.421],[lo+.421,hi-.414],[hi-.414,hi]]){
      if(!span(a,l+.009)&&!span(a,h-.009))f.ledge(a-.008,a+.008,l,h,-.008,.006,cement);
    }
    for(const t of [lo+.367,hi-.382])if(!span((a+b)/2,t)){
      const x=(a+b)/2;
      f.ledge(x-.029,x+.029,t-.027,t+.027,-.01,.014,nail);
    }
  }
  f.ledge(0,f.width,hi-.06,hi,-.132,.017,cement);
  for(const [l,r,z,t] of voids){
    const a=Math.max(lo,z),h=Math.min(hi,t);
    for(const x of [l,r])f.ledge(x-.021,x+.021,a,h,-.39,.007,cement);
    for(const b of [a,h])f.ledge(l,r,b-.024,b+.013,-.374,.009,patch);
    if(board){
      f.ledge(l,r,a+.014,h-.023,-.371,-.312,wafer);
      for(const x of [l+.099,r-.099])f.ledge(x-.043,x+.044,a+.029,h-.034,-.341,-.258,timber);
    }else{
      f.panel(l,r,a,h,-2.029,lead);
      f.ledge(l,r,a+.563,a+.651,-.293,-.232,oak);
      f.ledge(l,r,a+1.067,a+1.142,-.293,-.232,oak);
      for(const x of [l+.071,r-.071])f.ledge(x-.044,x+.044,a,a+1.187,-.286,-.194,timber);
    }
  }
}
function stairCore(){
  const p=[[498.667,476.419],[498.667,479.857],[501.369,479.857],[501.369,480.967],
    [504.978,480.967],[504.978,476.419],[503.223,476.419],[503.223,475.992],
    [500.758,475.992],[500.758,476.419]];
  faces(p,(f,i)=>{
    for(let j=1;j<levels.length;j++) {
      const l=levels[j-1],h=levels[j],open=[];
      if(i===0&&j!==5)open.push([.343,2.573,l+.223,h-.524]);
      if(i===3)open.push([.36,1.606,l+.116,l+2.589]);
      if(i===4)open.push([.829,2.173,l+.142,l+2.581]);
      if(i===7&&j%2===1)open.push([.292,1.179,l+1.656,l+2.841]);
      form(f,l,h,open,i===0&&j<6||i===7);
    }
    f.ledge(0,f.width,27.746,28.083,-.348,.009,cement);
    for(let a=.168;a<f.width-.023;a+=.381)rail(f,a,28.043,a,28.474,-.141,.015,nail);
  });
  plate(p,27.792,cement);
  B(499.041,476.877,27.797,501.497,479.177,27.836,lead);
  // Formed stair landings hang off the back face of the western core.
  for(let j=1;j<levels.length;j++){
    const h=levels[j];
    B(497.063,479.656,h-.226,501.628,482.358,h,pale);
    B(497.013,482.289,h-.297,501.684,482.411,h+.113,brown);
    for(const x of [497.151,498.564,499.995,501.546]){
      B(x-.043,482.266,h,x+.044,482.358,h+1.203,timber);
      if(j!==1)fit(prop,v(x,482.032,levels[j-1]),0,1,(h-.221-levels[j-1])/4);
    }
    for(const t of [.186,.369,.687,1.084])B(497.051,482.217,h+t,501.629,482.349,h+t+.128,oak);
    B(497.056,482.353,h+.149,501.626,482.386,h+.71,blue);
  }
}
function prop(fine){
  const p=v(0,0);
  if(!fine){
    B(-.052,-.052,0,.052,.052,4,gold);return;
  }
  rod(p,v(0,0,.453),.038,lead,8);
  rod(v(0,0,.412),v(0,0,3.541),.058,gold,7);
  rod(v(0,0,3.524),v(0,0,3.939),.037,zinc,7);
  for(const t of [.042,3.931])B(-.128,-.11,t-.042,.128,.11,t+.027,nail);
  for(const z of [.471,2.138,3.469])rod(v(0,0,z-.045),v(0,0,z+.044),.077,zinc,7);
  B(-.127,-.131,3.925,.131,.128,4,gold);
}
function railPanel(fine){
  B(.001,-.017,.143,1.996,.021,.737,blue);
  if(fine){
    B(-.041,-.069,-.29,.041,.074,1.143,timber);
    B(.036,-.036,.116,.111,.056,.219,oak);
    B(.019,.014,.392,2.013,.091,.48,oak);
    for(const u of [.091,1.922])for(const z of [.237,.594])B(u-.034,-.024,z-.022,u+.034,.046,z+.021,nail);
    B(-.013,-.072,.043,2.016,.075,.165,oak);
  }
  B(-.01,-.028,1.029,2.016,.063,1.141,timber);
}
function workDeck(x,y,a,b,j){
  const z=levels[j],bottom=levels[j-1],p=rectangle(x,y,a,b);
  B(x,y,z-.279,a,b,z,cement);
  // The external platform is wider than the permanent wall and has
  // a recessed notch at the corner above the east staircase.
  faces(p,(f,i)=>{
    const n=Math.ceil(f.width/1.904);
    for(let q=0;q<n;q++){
      const u=f.width*q/n;
      fit(railPanel,f.at(u,z,.092),Math.atan2(f.u.y,f.u.x),f.width/n/2,1,77);
      fit(prop,f.at(u+.241,bottom,-.198),0,1,(z-bottom-.43)/4,81);
    }
    f.ledge(-.114,f.width+.114,z-.443,z-.279,-.19,.163,red);
    f.ledge(-.092,f.width+.073,z-.119,z-.043,-.027,.193,oak);
    for(let u=.417;u<f.width;u+=.663)f.ledge(u-.041,u+.041,z-.438,z-.275,-.094,.234,timber);
    if(i%2===1)for(const h of [bottom+1.319,z-1.265]){
      rail(f,.212,h,f.width-.057,h,-.208,.022,nail);
      rail(f,.212,h-.057,f.width-.057,h-.057,-.237,.017,zinc);
    }
  });
  for(let u=x+.87;u<a;u+=1.97)B(u-.069,y+.166,z-.493,u+.073,b-.159,z-.289,oak);
}
function eastCore(){
  const plinth=[[521.539,479.353],[521.539,485.159],[526.64,485.159],[526.64,486.157],
    [529.574,486.157],[529.574,478.926],[526.574,478.926],[526.574,479.353]];
  for(let j=1;j<=6;j++) {
    const z=levels[j],l=levels[j-1];
    faces(plinth,(f,i)=>{
      const openings=i===0?[[.38,1.788,l+.063,l+2.696],[2.82,4.169,l+.063,l+2.696]]:
        i===3?[[.733,2.14,l+.051,l+2.699]]:i===4&&j<6?[[2.227,3.248,l+1.28,l+2.78]]:[];
      form(f,l,z,openings,i===4);
    });
    if(j<6)workDeck(519.798,477.916,530.118,487.343,j);
  }
  plate(plinth,27.792,cement);
  B(521.978,479.706,27.794,524.441,484.812,27.837,lead);
  for(const y of [479.73,482.189,484.775])B(521.83,y-.063,27.797,524.551,y+.063,28.066,pale);
  for(const y of [480.29,481.289,482.622,483.698])B(521.89,y-.09,27.84,524.493,y+.09,27.983,timber);
  // Top course of plywood formwork and the protruding starter bars.
  faces(plinth,f=>{
    f.ledge(0,f.width,26.472,27.811,-.019,.065,brown);
    for(let x=.09;x<f.width;x+=.213)rail(f,x,27.752,x,28.845,-.078,.016,lead);
    for(let x=.157;x<f.width;x+=.617)f.ledge(x-.049,x+.047,26.367,27.924,.037,.17,oak);
    for(const z of [26.497,27.132,27.656])f.ledge(-.036,f.width+.044,z,z+.078,.136,.242,red);
  });
}
function soldier(fine) {
  for(const y of [-.157,.157])B(-.146,y-.021,0,.147,y+.021,5.961,brown);
  B(-.017,-.149,0,.017,.149,5.961,lead);
  if(fine)for(const z of [.433,3.238,5.376]){
    B(-.122,-.211,z-.151,.122,-.158,z+.148,lead);
    for(const x of [-.081,.081])rod(v(x,-.239,z),v(x,-.139,z),.024,zinc,6);
  }
}
// Concrete wall with two cutouts below the older rooms. There is only a
// deck at grade in the central opening in the May view from the north.
function foundation(){
  B(480.721,476.071,.07,529.943,490.825,.224,cement);
  B(496.175,490.82,.075,529.939,498.926,.223,pale);
  B(520.566,498.871,.07,529.918,512.357,.219,cement);
  for(const x of [485.886,492.19,498.463,504.871,511.154,517.613,523.757]){
    B(x,476.104,.219,x+.017,x>496?498.815:490.809,.23,patch);
  }
  for(const y of [482.736,488.682,494.785]){
    B(y>491?496.189:480.81,y,.223,529.942,y+.021,.231,patch);
  }
  const n=segment([520.491,499.01],[496.153,499.01]);
  const doors=[[5.431,7.484,.219,3.697],[11.857,13.014,.219,3.678],[16.585,18.69,.219,3.715]];
  const back=segment([496.153,499.407],[520.492,499.407]);
  cutWall(n,0,n.width,.122,5.619,doors,white);
  cutWall(back,0,back.width,.126,5.619,doors.map(([a,b,z,h])=>[n.width-b,n.width-a,z,h]),cement);
  for(const [j,[a,b,z,h]] of doors.entries()){
    for(const x of [a,b])n.ledge(x-.046,x+.046,z,h,-.411,.036,nail);
    n.ledge(a-.071,b+.071,h,h+.177,-.41,.061,nail);
    if(j!==1){
      n.ledge(a,b,z,h,-.323,-.201,wafer);
      n.ledge(a+.107,b-.117,z+.383,z+.524,-.206,-.116,timber);
      n.ledge(a+.122,b-.103,h-.717,h-.566,-.206,-.116,timber);
    }
  }
  for(let i=0;i<21;i++) {
    const u=i*1.168;
    if(!doors.some(([l,r])=>l<u&&r>u))n.ledge(u-.008,u+.009,.222,5.497,-.001,.017,pale);
    n.ledge(u-.007,u+.009,3.893,5.571,-.001,.018,pale);
    n.ledge(u+.09,Math.min(u+.63,n.width),4.749,4.825,-.011,.032,cement);
  }
  n.ledge(-.026,n.width+.153,5.437,5.68,-.414,.179,pale);
  const walls=[segment([520.491,499.01],[520.491,512.331]),segment([529.893,512.352],[529.893,499.011])];
  for(const [i,f] of walls.entries()){
    const q=i?[[2.494,4.172,.217,3.743],[5.109,7.869,1.117,3.741]]:[[3.372,7.744,.228,3.773]];
    cutWall(f,0,f.width,.173,5.561,q,cement);
    for(const [l,r,b,t] of q){
      f.ledge(l,r,b,t,-.281,-.219,wafer);
      for(const x of [l,r])f.ledge(x-.048,x+.046,b,t,-.381,.017,oak);
      for(const z of [b+.214,t-.358])f.ledge(l-.099,r+.099,z,z+.136,-.271,.034,oak);
    }
    f.ledge(0,f.width,5.423,5.671,-.359,.077,patch);
    for(let j=.413;j<f.width;j+=.329){
      rail(f,j,5.649,j,6.217,-.145,.014,brown);
      rail(f,j,5.654,j,6.07,-.256,.014,brown);
    }
  }
  for(const x of [497.739,503.43,509.515,515.588,520.25])fit(soldier,v(x,498.694,.228));
  for(const x of [523.188,525.867,528.422])fit(soldier,v(x,510.923,.226));
  for(const y of [503.105,506.926,510.704]){
    B(520.612,y-.067,5.043,529.784,y+.067,5.256,brown);
    B(520.612,y-.153,5.238,529.784,y+.154,5.279,lead);
  }
  for(let j=0;j<12;j++){
    const x=520.781+j*.801;
    B(x,500.071,.219,x+.037,511.982,.245,nail);
  }
  for(const z of [4.682,4.762])beam([496.204,498.641,z],[520.41,498.641,z],brown,.045);
  // Retained masonry between the 1947 addition and McArthur House.
  for(const x of [481.819,495.98])B(x,486.348,.194,x+.288,490.876,5.286,brick);
  B(481.852,486.419,5.231,496.161,490.884,5.451,cement);
  const f=segment([496.176,486.402],[481.819,486.402]);
  form(f,.213,5.37,[[.329,1.77,.223,3.862],[3.914,5.113,1.084,3.708],[8.138,9.711,.221,3.741]],true);
  for(const x of [483.207,487.679,492.126]){
    B(x,486.373,5.402,x+.46,486.827,5.78,patch);
    for(const i of sides)rod(v(x+.21+i*.113,486.613,5.77),v(x+.21+i*.113,486.613,6.336),.019,lead,5);
  }
  // South loading platform with the yellow four-rail barrier seen from
  // St George. The north edge is open for access by the site crane.
  B(481.039,474.862,.082,496.218,477.306,1.033,cement);
  B(480.916,474.706,1.011,496.419,477.476,1.263,red);
  B(481.027,474.774,1.256,496.304,477.377,1.347,timber);
  for(const f of [segment([496.178,474.822],[481.101,474.822]),segment([481.101,474.822],[481.101,477.272])]){
    const n=Math.ceil(f.width/1.08);
    for(let j=0;j<=n;j++) {
      const x=f.width*j/n;f.ledge(x-.039,x+.039,1.242,2.838,-.097,.016,gold);
    }
    for(const z of [1.543,1.94,2.33,2.755])f.ledge(0,f.width,z,z+.076,-.038,.047,gold);
  }
  for(const [x,y,dx,dy,t] of [[484.027,480.246,3.28,.92,5],[484.07,481.338,3.21,1.036,3],
      [502.653,487.792,4.948,1.022,5],[508.11,487.784,4.96,1,2],[515.06,491.711,1,6.195,3]]){
    for(let k=0;k<t;k++) {
      const z=.314+k*.159;
      B(x,y,z,x+dx,y+dy,z+.144,k===t-1?timber:wafer);
    }
    for(const b of [.2,.81]){
      const u=x+(dx>dy?b*dx:-.012),w=y+(dx>dy?-.012:b*dy);
      B(u,w,.234,u+(dx>dy?.06:dx+.024),w+(dx>dy?dy+.024:.06),.317+t*.159,blue);
    }
  }
}
function banner(fine) {
  // Local x runs to the right. The lower case stroke and rake of the
  // contractor lettering are quite different from the posted warnings.
  const f=segment([1,0],[-1,0]);
  function stroke(offset,pts){
    const x=i=>1.854-(offset+pts[i]+pts[i+1]*.118)*.044;
    for(let i=2;i<pts.length;i+=2){
      const a=x(i-2),b=x(i),z=pts[i-1]*.049,t=pts[i+1]*.049;
      const d=.024/Math.hypot(b-a,t-z);
      const p=f.at(a-(b-a)*d,z-(t-z)*d),q=f.at(b+(b-a)*d,t+(t-z)*d);
      const up=f.n.cross(q.sub(p)).unit().scale(.0375);
      quad(p.sub(up),q.sub(up),q.add(up),p.add(up),white);
    }
  }
  stroke(0,[0,9,6,9]);stroke(0,[3,9,3,1]);
  stroke(5,[1,6.5,1,2.2,2,1.1,3.9,1.1,5.8,2.7]);stroke(5,[5.8,6.5,5.8,1.1]);
  for(const o of [13,35]){
    stroke(o,[0,1,0,6.4]);stroke(o,[0,4.9,1.7,6.5,3.1,6.5]);
  }
  stroke(18,[0,1,0,6.4]);stroke(18,[0,4.9,1.9,6.5,3.4,6.5,4.7,5.4,4.7,1.1]);
  stroke(25,[.5,3.9,5.9,3.9,5.7,5.3,4.3,6.5,2.1,6.5,.5,5.2,.4,2.5,2.1,1,4.4,1,5.7,1.8]);
  if(fine)letters(f,'BUILDING THE FUTURE',1,-.166,1.734,.112,.006,white);
}
export function fenceRun(f,base,signs) {
  const n=Math.ceil(f.width/3.66),w=f.width/n;
  for(let i=0;i<n;i++) {
    const a=i*w,b=(i+1)*w;
    if(base){
      f.ledge(a+.02,b-.014,.11,.296,-.41,.294,cement);
      f.ledge(a+.033,b-.022,.293,1.01,-.341,.165,pale);
      f.ledge(a+.046,b-.051,1.007,1.066,-.347,.152,cement);
      for(const x of [a+.493,b-.467])f.ledge(x-.082,x+.079,.107,.199,.283,.302,nail);
    }
    f.ledge(a-.046,a+.043,.134,2.429,-.1,.019,zinc);
    f.ledge(a,b,2.347,2.404,-.036,.029,zinc);
    f.ledge(a,b,base?1.021:.223,2.293,-.016,.033,hoard);
    f.panel(a,b,base?1.021:.223,2.293,-.041,blue);
    for(const t of [2.221,base?1.083:.312])for(const x of [a+.109,b-.109])
      rod(f.at(x,t,.026),f.at(x,t,.046),.027,solder,6);
    const x=(a+b)/2;
    if(signs&&i%2===0&&w>2.14&&!(i===0&&f.o.x===474.819)){
      fit(banner,f.at(x,1.615,.054),Math.atan2(-f.u.y,-f.u.x),w*.395,1,42);
    }
  }
}
function site(){
  B(474.914,474.196,.071,529.982,490.839,.188,asphalt);
  B(496.188,490.832,.064,529.921,498.961,.182,asphalt);
  B(520.434,498.87,.074,530.581,511.883,.161,asphalt);
  const west=segment([474.819,474.301],[474.819,490.763]);
  fenceRun(west,false,true);
  west.ledge(1.21,2.767,1.019,2.262,.039,.087,white);
  west.ledge(1.246,2.713,1.939,2.228,.074,.096,red);
  letters(west,'DANGER',1.977,2.091,1.297,.172,.108,white);
  letters(west,'CONSTRUCTION',1.978,1.703,1.295,.105,.119,lead);
  letters(west,'SITE',1.986,1.448,.962,.172,.116,lead);
  const short=segment([474.819,490.763],[481.137,490.763]);
  fenceRun(short,false,false);
  letters(short,'WOODSWORTH COLLEGE',3.14,1.606,5.2,.31,.046,white);
  const south=segment([529.965,474.29],[474.819,474.301]);
  fenceRun(south,true,true);
  const east=segment([530.495,511.919],[529.965,474.29]);
  fenceRun(east,false,true);
  east.ledge(22.449,24.927,.437,2.279,.04,.089,white);
  letters(east,'GATE 1',23.681,1.921,2.123,.382,.105,iron);
  east.ledge(22.606,24.794,1.342,1.637,.092,.12,red);
  letters(east,'DANGER',23.703,1.485,1.421,.141,.128,white);
  letters(east,'CONSTRUCTION',23.694,.927,1.959,.129,.124,iron);
  fenceRun(segment([496.234,499.712],[520.479,499.712]),false,false);
  fenceRun(segment([520.42,499.712],[520.398,512.349]),false,false);
  // Portable lamps at the retained entrance and the delivery gate.
  for(const [f,x] of [[west,2.172],[east,22.418]]){
    f.ledge(x-.044,x+.044,.318,3.589,-.216,-.108,lead);
    f.ledge(x-.296,x+.271,3.508,3.779,-.238,.088,nail);
    f.ledge(x-.236,x+.214,3.496,3.631,.061,.101,new M(0xffe7c7,1.31));
    emitter(f.at(x,3.339,.196),4.622,32,0xffebc5);
  }
}
export function expansion(){
  officers();
  group('Woodsworth College / Kruger Hall site and exposed stair cores');
  foundation();stairCore();eastCore();site();
  group('Woodsworth College / south lane lifting tower');
  lift();
}
