// Woodsworth, ground details. The cherry blossom dock wrap, temporary
// aluminium ramp, granite inscription and safety posts are visible from
// St George in the March 30 and May 17 walks. The sinuous planted deck
// is traced separately from the architect's view and city orthophoto.
import { B, M, v, Z, rod, group, quad, tri, letters, segment, plate, emitter } from '../../park-east/common.js';
import { iron, zinc, lead, sides } from './joinery.js';
import { fit } from './fittings.js';
import { Tree } from '../../../landscape/grove.js';
import { Linden, Sugar, Elm } from '../../../landscape/tree-sites.js';
import { boxSection } from './sport.js';
import { ramp125, commerceSteps, courtSteps } from '../../../../../simulation/campus/quad-residence.js';

const joint=new M(0x88837e,.0214),concrete=new M(0xbeb3aa,.0214),
  deck=new M(0xaba29c,.0214),tread=new M(0x8d837c,.0214),metal=new M(0xbabec0,.51),
  orange=new M(0xef5928,.25),ivory=new M(0xe7e7d9,.35),grille=new M(0x535456,.32),
  white=new M(0xe3d8c9,.0214),surface=new M(0xc9c1b3,.0214),soil=new M(0x44352a,.18),
  sod=new M(0x65773e,.0217), granite=new M(0x967d70,.023),bronze=new M(0x6e5943,.47),
  green=new M(0x128547,.41), orangeAd=new M(0xe67135,.28),
  pink=new M(0xae2c60,.32),berry=new M(0xd95886,.28),salmon=new M(0xecb3c4,.29),
  black=new M(0x222226,.33),blue=new M(0x172c4a,.31), gold=new M(0xbe975b,.43),
  yellow=new M(0xd6a14d,.26),tile=new M(0x636473,.38),mint=new M(0x59cc81,1.23);
function panels(x,y,u,t,m,n,z,material=concrete){
  B(x,y,.085,u,t,z-.008,joint);
  const a=(u-x)/m,b=(t-y)/n;
  for(let i=0;i<m;i++)for(let k=0;k<n;k++)
    B(x+i*a+.006,y+k*b+.006,z-.011,x+(i+1)*a-.006,y+(k+1)*b-.006,z,material);
}
function ramp(){
  const r=ramp125,s=commerceSteps,c=courtSteps;
  // Three front treads and the long metal ramp open onto a single
  // level landing. Square balusters terminate at its open side.
  B(r.x,s.t,r.head-.157,480.739,r.y,r.head,metal);
  const at=(x,y,z=0)=>v(x,y,r.head-(r.head-r.foot)*((y-r.y)/(r.t-r.y))+z);
  quad(at(r.x,r.y),at(r.u,r.y),at(r.u,r.t),at(r.x,r.t),metal);
  for(let i=0;i<32;i++){
    const y=r.y+(r.t-r.y)*i/32;
    boxSection(at(r.x,y,.002),at(r.u,y,.002),.012,.013,zinc);
  }
  for(const x of [r.x,r.u]){
    boxSection(at(x,r.y,-.066),at(x,r.t,-.066),.143,.084,metal);
    for(const z of [.083,.547,1.037])boxSection(at(x,r.y,z),at(x,r.t,z),.064,.051,metal);
    for(let j=0;j<=44;j++){
      const y=r.y+(r.t-r.y)*j/44;
      const w=j%11===0?.039:.015;
      B(x-w,y-w,at(x,y,.043).z,x+w,y+w,at(x,y,1.062).z,metal);
      if(j%11===0)B(x-.037,y-.034,.174,x+.035,y+.036,at(x,y,.031).z,lead);
    }
  }
  for(let j=0;j<3;j++){
    const y=s.y+(s.t-s.y)*j/3,z=r.foot+(j+1)*.146;
    B(s.x,y,.176,s.u,s.t+.002,z,tread);
    B(s.x-.016,y-.012,z-.042,s.u+.018,y+.019,z+.007,metal);
    const a=c.u-(c.u-c.x)*j/3;
    B(c.x-.008,c.y,.155,a,c.t,z,deck);
    B(a-.019,c.y-.009,z-.021,a+.023,c.t+.009,z+.004,metal);
  }
  B(491.635,c.y,.12,c.x,c.t,.622,deck);
  for(const y of [c.y+.024,c.t-.024]){
    rod(v(491.805,y,1.537),v(c.x,y,1.537),.032,zinc,7);
    rod(v(c.x,y,1.537),v(c.u,y,1.082),.032,zinc,7);
    for(const [x,z] of [[c.x,1.536],[c.u,1.086]])rod(v(x,y,.134),v(x,y,z),.027,zinc,7);
  }
  for(const x of [s.x+.042,s.u-.046]){
    rod(v(x,s.y+.05,1.163),v(x,s.t,1.614),.034,metal,8);
    for(const [y,z] of [[s.y+.113,1.195],[s.t,1.617]])rod(v(x,y,.192),v(x,y,z),.03,metal,7);
  }
  for(const [x,y,u,t,n] of [[r.x,s.t,r.x,r.y,13],[r.x,s.t,s.x,s.t,13],[r.u,r.y,480.735,r.y,21]]){
    for(const z of [r.head-.024,.716,1.669])boxSection(v(x,y,z),v(u,t,z),.055,.061,metal);
    for(let i=0;i<=n;i++){
      const a=x+(u-x)*i/n,b=y+(t-y)*i/n;
      B(a-.018,b-.019,.642,a+.018,b+.019,1.673,metal);
      if(i===0||i===n)B(a-.037,b-.04,.163,a+.037,b+.04,.72,lead);
    }
  }
  for(const x of [r.x,476.383,s.u])for(const y of [s.t,r.y])B(x-.044,y-.044,.142,x+.044,y+.044,.648,steel);
}
const steel=new M(0x818384,.43);
function crest(f,x,z,d,colour){
  const P=(dx,dz)=>f.at(x+dx,z+dz,d);
  for(const s of sides){
    rod(P(.157*s,.137),P(.149*s,-.029),.013,colour,5);
    rod(P(.149*s,-.029),P(0,-.151),.014,colour,5);
    rod(P(.144*s,.022),P(0,.022),.016,colour,5);
    for(const dx of [.045,.098])rod(P(dx*s,.08),P(dx*s,.103),.015,colour,5);
  }
  rod(P(-.162,.136),P(.162,.136),.013,colour,5);
  rod(P(0,-.139),P(0,.137),.011,colour,5);
  for(let i=0;i<5;i++)rod(P((i-2)*.044,.14),P((i-2)*.053,.177+.036*(i%2)),.009,colour,5);
}
function perlyRae(){
  const f=segment([470.346,593.169],[470.61,606.763]);
  f.ledge(0,f.width,.141,.286,-.751,-.066,tread);
  // Inclined granite end cheeks, recessed bronze shield, and a line
  // of inset letters which continues across four dressed panels.
  const w=f.width,N=6;
  for(let i=0;i<N;i++){
    const a=w*i/N+.006,b=w*(i+1)/N-.006;
    f.ledge(a,b,.263,1.417,-.586,.025,granite);
    f.ledge(a,b,1.416,1.467,-.609,.037,granite);
    quad(f.at(a,.266,-.586),f.at(b,.266,-.586),f.at(b,1.424,-.586),f.at(a,1.424,-.586),granite);
  }
  for(const x of [0,w]){
    const s=x===0?-1:1;
    const p=f.at(x,.262,.031),q=f.at(x,.262,-.584),r=f.at(x,.96,-.584),u=f.at(x,.973,.027);
    const a=f.at(x+s*.191,.257,.03),b=f.at(x+s*.191,.257,-.588);
    quad(a,b,r,u,granite);
    tri(p,a,u,granite);
    tri(b,q,r,granite);
  }
  f.ledge(w-1.339,w-.728,.674,1.267,.015,.058,bronze);
  crest(f,w-1.035,.954,.078,gold);
  letters(f,'UNIVERSITY OF TORONTO',5.877,1.141,10.836,.351,.051,bronze);
  const blade=segment([471.104,606.693],[470.183,606.712]);
  blade.ledge(.192,.33,.089,1.668,-.079,.118,bronze);
  blade.ledge(.112,.812,.673,1.477,-.054,.136,metal);
  crest(blade,.467,1.043,.148,bronze);
}
function campusBoard(){
  const f=segment([475.611,595.621],[475.622,596.62]);
  // The Rotman sign faces arriving pedestrians from the south.
  const a=segment([476.953,595.687],[475.286,595.687]);
  for(const x of [.108,1.548])a.ledge(x-.032,x+.032,.436,1.763,-.092,.02,iron);
  a.ledge(0,1.668,.714,1.821,-.128,.016,iceBoard);
  a.ledge(.012,1.656,1.251,1.807,.009,.035,blue);
  crest(a,1.423,1.491,.054,ivory);
  letters(a,'UNIVERSITY OF TORONTO',.692,1.592,1.152,.092,.06,ivory);
  letters(a,'125 ST GEORGE STREET',.875,1.119,1.333,.105,.041,black);
  letters(a,'ROTMAN COMMERCE',.851,.941,1.298,.089,.046,blue);
  for(let i=0;i<3;i++)f.ledge(i*.31,i*.31+.212,.583,.67,-.11,.018,joint);
  const plaque=segment([477.157,579.551],[477.156,580.701]);
  plaque.ledge(0,plaque.width,.798,2.173,-.129,.021,metal);
  plaque.ledge(.049,1.09,1.156,2.038,.014,.038,ivory);
  letters(plaque,'WOODSWORTH COLLEGE',.573,1.789,.93,.078,.047,black);
  letters(plaque,'RESIDENCE',.58,1.634,.656,.077,.05,black);
}
const iceBoard=new M(0xbcc2c2,.31);
function bloom(fine){
  B(-.222,-.407,.002,.217,.406,.032,iron);
  B(-.193,-.387,.028,.192,.376,.051,metal);
  B(-.143,-.151,.049,.098,.149,.828,salmon);
  B(.098,-.148,.05,.139,-.069,.773,pink);
  B(.098,.067,.049,.139,.147,.773,pink);
  B(.074,-.066,.097,.117,.065,.624,iron);
  B(-.139,-.147,.808,.137,.145,.865,pink);
  B(.109,-.121,.661,.163,.12,.809,black);
  B(.137,-.039,.799,.165,.041,.817,mint);
  if(!fine)return;
  for(const z of [.18,.441,.692]){
    const y=z===.441?.031:-.03;
    for(let j=0;j<5;j++){
      const a=j*Math.PI*.4,d=v(-.148,y+.053*Math.sin(a),z+.054*Math.cos(a));
      rod(d,d.add(v(-.007,0,0)),.041,z===.18?berry:pink,6);
    }
    rod(v(-.155,y,z),v(-.162,y,z),.023,ivory,6);
  }
  for(const u of sides){
    for(const h of [.266,.589]){
      rod(v(-.072,.147*u,h),v(-.072,.154*u,h),.054,berry,7);
      rod(v(-.072,.154*u,h),v(-.072,.16*u,h),.022,ivory,6);
    }
  }
  B(-.092,-.138,.859,.089,-.022,.873,porcelain);
  for(const x of [-.073,-.027,.008,.036])B(x,-.115,.873,x+.021,-.042,.879,black);
}
const porcelain=new M(0xe0e2da,.29);
function station(){
  for(let j=0;j<19;j++)fit(bloom,v(470.741,575.636+j*.824,.184),Math.PI,1,1,29);
  const x=470.903,y=574.223;
  B(x-.488,y-.136,.173,x+.48,y+.141,2.404,lead);
  B(x-.534,y-.188,.177,x+.518,y+.206,.266,black);
  B(x-.062,y-.056,2.312,x+.064,y+.049,2.832,steel);
  const f=segment([x+.471,y-.143],[x-.474,y-.143]);
  f.ledge(.027,.926,.524,2.064,.002,.036,orangeAd);
  letters(f,'ST GEORGE ST',.467,2.333,.751,.085,.03,ivory);
  letters(f,'BLOOR ST W',.464,2.207,.726,.081,.029,ivory);
  letters(f,'TANGERINE',.445,1.898,.631,.107,.048,porcelain);
  letters(f,'BIKE SHARE',.478,.807,.658,.102,.046,white);
  rod(f.at(.824,1.911,.037),f.at(.824,1.911,.056),.084,green,9);
  for(const u of [.263,.694]){
    const pt=(a)=>f.at(u+.169*Math.cos(a),1.278+.166*Math.sin(a),.067);
    for(let i=0;i<17;i++)rod(pt(i*Math.PI*2/17),pt((i+1)*Math.PI*2/17),.018,ivory,5);
  }
  for(const [a,b,c,d] of [[.269,1.29,.446,1.551],[.446,1.551,.59,1.297],[.26,1.29,.567,1.289],[.595,1.29,.702,1.289],[.697,1.289,.594,1.628],[.322,1.54,.56,1.54]])
    rod(f.at(a,b,.063),f.at(c,d,.063),.016,black,5);
  for(const s of sides){
    const a=x+s*.266;
    B(a-.258,y-.269,2.721,a+.242,y+.275,2.792,metal);
    for(let k=0;k<4;k++)for(let i=0;i<5;i++)
      B(a-.253+i*.098,y-.258+k*.131,2.79,a-.162+i*.098,y-.14+k*.131,2.799,blue);
  }
  B(x-.351,y+.143,1.093,x+.352,y+.249,1.918,iron);
  B(x-.285,y+.241,1.479,x+.186,y+.277,1.815,blue);
  B(x-.219,y+.251,1.346,x+.157,y+.268,1.419,mint);
}
function street(){
  panels(467.937,591.295,469.75,610.51,1,10,.184);
  panels(469.75,564.431,477.528,610.51,4,23,.184);
  panels(477.529,564.413,480.737,569.069,2,3,.183);
  panels(477.405,610.46,495.779,616.48,10,3,.183);
  panels(510.266,610.452,531.778,616.48,11,3,.183);
  panels(495.773,613.852,505.977,616.48,5,2,.184);
  panels(509.012,613.856,510.271,616.48,1,2,.184);
  panels(531.833,586.162,534.06,611.913,2,14,.166);
  for(let j=0;j<3;j++){
    const x=475.174+j*.314,z=.33+j*.146;
    B(x,581.155,.168,477.495,598.129,z,tread);
    B(x-.013,581.134,z-.016,x+.048,598.129,z+.002,concrete);
  }
  B(475.126,581.155,.184,475.179,598.129,.193,yellow);
  B(476.201,581.169,.614,477.442,598.124,.637,sod);
  for(const y of [581.28,584.749,588.076,591.635,595.219,598.003]){
    rod(v(475.29,y,.185),v(475.29,y,.244),.195,black,8);
    rod(v(475.29,y,.235),v(475.29,y,1.192),.053,orange,7);
    for(const z of [.873,1.039])rod(v(475.29,y,z),v(475.29,y,z+.075),.056,ivory,7);
  }
  rod(v(475.29,581.284,1.129),v(475.29,598.003,1.129),.024,orange,7);
  for(const [x,y] of [[472.35,591.618],[473.917,593.421]]){
    rod(v(x,y,.182),v(x,y,.196),.314,grille,18);
    rod(v(x,y,.191),v(x,y,.207),.272,zinc,18);
    for(let j=-3;j<=3;j++)B(x-.186,y+.048*j-.006,.202,x+.182,y+.048*j+.006,.213,lead);
  }
}
function lawn(){
  // Follow the two concavities and the long tongue of the grass bed,
  // including its changing tangent where it passes the low stone seats.
  const line=[[493.29,584.701],[495.388,584.639],[498.231,584.256],[500.634,583.018],
    [500.516,580.297],[501.215,577.035],[503.626,575.768],[505.169,573.214],
    [505.316,571.302],[506.233,569.508],[508.536,568.214],[511.207,568.68],
    [512.88,570.701],[513.416,575.02],[513.898,580.362],[514.165,585.801],
    [514.687,591.828],[513.454,593.771],[510.831,593.949],[509.757,591.893],
    [508.044,587.514],[505.213,586.459],[502.164,587.562],[501.671,585.569],
    [499.376,585.164],[495.634,585.633]];
  const verts=[];
  for(let i=0;i<line.length;i++){
    const p=k=>line[(i+k+line.length)%line.length];
    for(let j=0;j<7;j++){
      const t=j/7;
      const at=k=>{
        const a=p(-1)[k],b=p(0)[k],c=p(1)[k],d=p(2)[k];
        return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)));
      };
      verts.push([at(0),at(1)]);
    }
  }
  plate(verts,.219,sod);
  for(let j=0;j<verts.length;j++){
    const f=segment(verts[j],verts[(j+1)%verts.length]);
    f.panel(-.002,f.width+.001,.166,.22,0,soil);
    f.panel(-.002,f.width+.001,.182,.195,-.003,metal);
  }
}
function seats(){
  for(const [x,y,u,t] of [[494.33,571.16,495.173,573.407],[494.338,573.582,495.189,576.622],
    [500.281,566.186,501.715,566.894],[497.664,567.182,498.317,568.629],
    [499.64,570.057,501.223,570.652]]){
    B(x+.127,y+.082,.163,u-.123,t-.076,.541,joint);
    B(x,y,.517,u,t,.644,white);
    B(x+.021,y+.021,.64,u-.022,t-.018,.663,surface);
  }
  for(const [x,y] of [[493.474,578.116],[515.317,588.205],[502.41,570.216],[514.972,570.68]]){
    B(x-.256,y-.218,.183,x+.257,y+.218,.202,grille);
    for(let k=-3;k<=3;k++)B(x-.246,y+.053*k-.011,.194,x+.24,y+.053*k+.011,.21,metal);
  }
  for(const [x,y] of [[496.375,565.729],[504.893,565.874],[513.074,566.051]]){
    rod(v(x,y,.173),v(x,y,.809),.065,lead,8);
    rod(v(x,y,.816),v(x,y,.941),.059,new M(0xffe3af,1.37),8);
    rod(v(x,y,.933),v(x,y,.983),.074,zinc,8);
    emitter(v(x,y,.89),2.957,7,0xffdcaf);
  }
}
function garden(){
  panels(491.639,564.321,516.999,586.476,14,12,.184,surface);
  panels(500.044,586.471,516.995,596.17,9,5,.185,surface);
  for(let j=0;j<16;j++){
    const y=564.415+1.967*j;
    B(516.38,y,.173,516.839,y+1.949,.192,grille);
    for(let i=0;i<8;i++)B(516.39,y+.017+i*.239,.186,516.83,y+.046+i*.239,.196,metal);
  }
  lawn();seats();
}
export function residenceTrees(g){
  // Contemporary ortho shows two large crowns and smaller trees toward
  // the lane. The first published courtyard photos show young stock.
  for(const [model,x,y,s,h,angle] of [[Elm,506.676,582.127,.911,.826,2.107],
    [Linden,510.213,588.295,.776,.704,1.764],[Sugar,510.923,574.359,.616,.652,.18],
    [Linden,506.33,572.152,.327,.395,2.914]]){
    g.placements.push(new Tree(model,v(x,y,.211),angle,s,h,57,true));
  }
}
export function residenceGrounds(){
  group('圣乔治街无障碍坡道与校门 · St George accessible ramp and Perly-Rae gate');
  street();ramp();campusBoard();perlyRae();
  group('圣乔治及布鲁尔共享单车站 · St George and Bloor bicycle docks');
  station();
  group('伍兹沃思宿舍庭院 · Woodsworth Residence curved court and stone seats');
  garden();
}
