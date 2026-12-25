// #186, 464–483 s and #200, 1046–1060 s. Recessed glazing, the bridge
// itself and entry lighting are part of the adjacent Myhal envelope.
// The 8-step return is attached to the east building, facing north.
import { M, block, group } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../../simulation/campus/coordinates.js';
import { B, face, quad, rod, pole } from '../../core/geometry.js';
import { Dice, label, place } from '../../buildings/design.js';
import { postAndRing } from '../../buildings/cycling.js';
import { inscription } from '../../../chinatown/buildings/dundas-inscriptions.js';
import { bed } from './gardens.js';

const steel=new M(0x918f86,.49), iron=new M(0x323536,.341);
const dark=new M(0x242528,.331), painted=new M(0x565c5e,.254);
const faceStone=new M(0xb2aca1,.0214);
const cap=new M(0xbdb6a7,.0212);
const weathered=new M(0x978f83,.0214);
const plastic=new M(0xd8d7c9,.182);

// Eight risers lead up towards the south. A short landing returns
// towards the door in the east wall. Both open drops have guards.
function stairs() {
  const left=533.31,right=535.63,front=-141.44,rear=-146.125;
  const run=.298,n=8,end=front-run*n;
  const mid=(left+right)*.5;
  B(left,end,.072,right,front,.266,weathered);
  for(let j=0;j<n;j++) {
    const y=front-run*j,z=.33+j*.16;
    B(left,y-run,.189,right,y,z-.044,faceStone);
    B(left-.012,y-run,z-.057,right+.012,y+.019,z,j%3?cap:faceStone);
    B(left+.197,y-.052,z-.006,right-.197,y-.019,z+.003,new M(0x9c9485,.0212));
  }
  B(left,rear,.044,right+.045,end,1.389,faceStone);
  B(left,rear,1.383,right+.046,end,1.45,cap);
  const southRail=rear+.074;
  for(const x of [left+.038,right-.071]) {
    const start=front-.192;
    const finish=x<mid?rear:end+.098;
    const w=.083;
    // Solid concrete outer stringers. A strip of metal caps the top edge.
    const grade=y=>.259+(front-y)*.16/run;
    const at=(u,y,z)=>new V(x+u,y,z);
    const side=(d,material,z0,z1)=>{
      const a=d>0?end:start,b=d>0?start:end;
      quad(at(d,a,z0(a)),at(d,b,z0(b)),at(d,b,z1(b)),at(d,a,z1(a)),material);
    };
    for(const d of [-w,w]){
      side(d,weathered,()=>.199,t=>grade(t)+.169);
      side(d,painted,t=>grade(t)+.162,t=>grade(t)+1.046);
    }
    const z=grade(start);
    B(x-w,start-.021,.251,x+w,start,z+.149,weathered);
    B(x-w,start-.011,z+.149,x+w,start,z+1.056,painted);
    quad(at(-w,end,grade(end)+1.046),at(w,end,grade(end)+1.046),
      at(w,start,z+1.046),at(-w,start,z+1.046),steel);
    // End grain and the exposed metal handrail.
    const inward=x<mid?.132:-.132;
    const a=at(inward,start,z+.916),b=at(inward,end,grade(end)+.916);
    rod(a,b,.028,steel,8);
    rod(a,a.sub(Z.scale(.168)),.027,steel,7);
    for(let j=0;j<5;j++) {
      const y=end+(start-end)*j/4;
      rod(at(inward,y,grade(y)+.84),at(0,y,grade(y)+.84),.015,steel,6);
      rod(at(inward,y,grade(y)+.84),at(inward,y,grade(y)+.916),.015,steel,6);
    }
    if(x<mid) {
      B(x-w,finish,.18,x+w,end,1.646,weathered);
      B(x-w,finish,1.639,x+w,end,grade(end)+1.046,painted);
      B(x-w-.008,finish,grade(end)+1.044,x+w+.008,end,grade(end)+1.073,steel);
      rod(b,at(inward,finish+.186,b.z),.028,steel,8);
    } else {
      face(at(-w,end,.244),X.scale(2*w),Z.scale(grade(end)+.802),painted);
    }
    block(x-w,finish,x+w,start);
  }
  for(let j=0;j<=13;j++) {
    const x=left+.05+(right-left-.07)*j/13;
    const thick=j%13?.014:.037;
    B(x-thick,southRail-thick,1.439,x+thick,southRail+thick,2.583,iron);
  }
  for(const z of [1.561,2.514])
    B(left,southRail-.032,z,right+.016,southRail+.032,z+.052,iron);
  block(left,southRail-.041,right+.04,southRail+.041);
}

function circleCover(x,y) {
  const iron=new M(0x6a5548,.332);
  pole(x,y,.168,.183,.384,weathered,32);
  pole(x,y,.182,.184,.355,dark,32);
  pole(x,y,.183,.186,.331,iron,32);
  for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++) {
    if(i*i+j*j>26)continue;
    const p=new V(x+i*.056,y+j*.056,.187);
    face(p.add(new V(-.014,-.014,0)),X.scale(.029),Y.scale(.029),dark);
    face(p.add(new V(-.022,-.022,.002)),X.scale(.037),Y.scale(.005),steel);
  }
  for(const s of [-1,1])pole(x+s*.284,y,.185,.191,.022,dark,9);
}

export function sortingBin(x=522.6,y=-141.41) {
  B(x-.721,y-.274,.065,x+.721,y+.274,.226,weathered);
  place(new V(x,y,.198),X.scale(-1),()=>{
    B(-.686,-.251,0,.686,.224,.964,steel);
    B(-.697,-.259,.952,.692,.252,.981,dark);
    B(-.686,-.267,.112,.684,-.251,.861,new M(0x9a9992,.48));
    B(-.678,-.262,.832,.678,.186,1.199,iron);
    B(-.687,-.27,1.171,.687,.126,1.217,steel);
    for (const i of [-1,0,1]){
      const u=i*.448;
      B(u-.214,-.282,.091,u+.22,-.261,.868,new M(i?0x8c8d89:0x949690,.48));
      B(u-.22,-.281,.818,u+.22,-.27,.894,steel);
      B(u-.194,-.27,.888,u+.194,-.257,1.168,dark);
      const strip=new M(i===1?0x4d7353:i===0?0x262d33:0x376587,.185);
      B(u-.161,-.289,.82,u+.161,-.277,.882,strip);
      for(let j=0;j<3;j++)face(new V(u-.111,-.29,.834+j*.014),X.scale(.192+(j%2)*.041),Z.scale(.006),plastic);
      for(const d of [-1,1])B(u+d*.213-.014,-.29,.851,u+d*.213+.014,-.221,1.203,steel);
    }
    for (const d of [-1,1]){
      const v=d*.682;
      const edge=(a,b)=>new V(v,a,b);
      quad(edge(-.27,.853),edge(.254,.851),edge(.116,1.201),edge(-.27,1.201),steel);
      quad(edge(-.27,.853),edge(-.27,1.201),edge(.116,1.201),edge(.254,.851),steel);
    }
    quad(new V(-.685,.256,.856),new V(.685,.256,.856),new V(.685,.117,1.204),new V(-.685,.117,1.204),steel);
  });
  block(x-.687,y-.237,x+.687,y+.279);
}

function hydrant(x,y) {
  const red=new M(0xc42522,.218), maroon=new M(0x8b1a21,.229);
  pole(x,y,.162,.241,.179,maroon,12);
  pole(x,y,.226,.854,.136,red,11);
  for(const z of [.244,.298,.801,.857])
    pole(x,y,z,z+.029,.157,z<.26?maroon:red,12);
  const p=z=>new V(x,y,z);
  rod(p(.876),p(.958),.14,red,14,.101);
  rod(p(.953),p(.997),.102,red,12,.052);
  pole(x,y,.991,1.044,.04,red,5);
  for(let i=0;i<7;i++){
    const t=i*2*Math.PI/7;
    pole(x+.147*Math.cos(t),y+.147*Math.sin(t),.262,.286,.013,maroon,6);
  }
  for(const u of [Y,X.scale(-1),X]) {
    const at=d=>p(.684).add(u.scale(d));
    rod(at(.072),at(.216),.064,red,9);
    rod(at(.191),at(.237),.076,maroon,10);
    rod(at(.227),at(.25),.074,red,9,.067);
    rod(at(.246),at(.278),.033,maroon,6);
  }
  block(x-.15,y-.131,x+.15,y+.167);
}

function wayfinding() {
  const x=532.41,y=-135.94;
  place(new V(x,y,.137),Y,()=>{
    const blue=new M(0x182848,.17);
    B(-.568,-.049,.263,.569,.058,1.87,blue);
    for(const u of [-.609,.609]){
      pole(u,0,-.059,.135,.171,weathered,12);
      pole(u,0,.122,.15,.154,steel,12);
      pole(u,0,.143,1.875,.042,iron,9);
      pole(u,0,.142,.241,.061,painted,10);
    }
    label('25',new V(-.412,-.056,1.707),X,.14,.102,.004,plastic);
    label("King's College Circle",new V(-.301,-.057,1.573),X,.431,.036,.004,plastic);
    label('University of Toronto',new V(.31,-.056,1.722),X,.429,.055,.004,plastic);
    inscription('NONA MACDONALD',-.461,-.058,1.057,.966,.1,plastic);
    inscription('VISITORS CENTRE',-.461,-.058,.881,.941,.1,plastic);
    B(-.476,-.058,.37,-.327,-.049,.521,plastic);
    const pt=(a,b)=>new V(-.405+a,-.062,.433+b);
    rod(pt(-.016,.058),pt(-.016,.058).sub(Y.scale(.003)),.012,blue,8);
    const line=(a,b)=>rod(pt(...a),pt(...b),.0054,blue,5);
    line([-.014,.041],[-.007,.002]);
    line([-.013,.027],[.016,.027]);
    line([-.01,.003],[.021,.003]);
    line([.019,.003],[.034,-.037]);
    line([.033,-.036],[.051,-.029]);
    const arc=a=>[-.014+.035*Math.cos(a),-.013+.035*Math.sin(a)];
    for(let i=0;i<12;i++)line(arc(1.895+i*.31),arc(1.895+(i+1)*.31));
  });
  block(x-.052,y-.65,x+.049,y+.65);
}

// Keep this deck just above the original path tiles. A pair of grates
// catch run-off between the ramp and the flush accessible landing.
function courtyard() {
  B(483.41,-142.362,.089,494.403,-138.459,.17,weathered);
  B(517.731,-142.227,.086,528.085,-138.437,.17,weathered);
  B(528.086,-141.438,.075,536.366,-138.437,.17,weathered);
  B(528.081,-146.388,.066,533.308,-141.437,.17,weathered);
  const r=new Dice(18466);
  const grid=(x0,y0,x1,y1,n,k)=>{
    const w=(x1-x0)/n,h=(y1-y0)/k;
    for(let j=0;j<n;j++)for (let i=0;i<k;i++) {
      const m=new M(r.tint(0xb3ad9f,.054),.0214);
      const p=new V(x0+w*j,y0+h*i,.174);
      face(p,X.scale(w-.008),Y.scale(h-.008),m);
    }
  };
  grid(483.41,-142.362,494.403,-138.459,7,3);
  grid(517.731,-142.227,521.371,-138.437,2,3);
  grid(521.374,-142.227,528.085,-138.437,4,3);
  grid(528.087,-141.438,536.366,-138.437,6,2);
  grid(528.081,-146.388,533.308,-141.441,4,3);
  const x=529.776,y=-140.123;
  face(new V(x-1.441,y-.086,.178),X.scale(2.871),Y.scale(.172),dark);
  for(let i=0;i<70;i++)face(new V(x-1.44+.041*i,y-.082,.181),X.scale(.014),Y.scale(.168),iron);
  circleCover(525.177,-139.816);
  // Dark access control post next to the timber doors.
  B(526.413,-141.093,.161,526.581,-140.879,1.212,dark);
  B(526.424,-140.881,.963,526.570,-140.867,1.109,iron);
  B(526.439,-140.872,1.02,526.554,-140.862,1.077,new M(0x777f87,.432));
  block(526.413,-141.093,526.581,-140.879);
  sortingBin();
  hydrant(532.209,-140.295);
  for(const [x,y] of [[532.373,-141.911],[532.373,-143.141],[535.914,-140.423]]){
    postAndRing(new V(x,y,.163),Y);
    block(x-.063,y-.306,x+.063,y+.306);
  }
  // Mulched corners beside the old east wall, and a second covered
  // grate between the north-west door and the start of the planted run.
  bed(536.417,539.342,-140.599,-138.676,.122,468075);
  bed(495.088,497.697,-141.392,-140.917,.128,21141);
  bed(521.076,530.786,-136.062,-134.712,.132,76684);
  B(521.077,-136.22,.079,530.784,-136.067,.195,weathered);
  circleCover(487.61,-139.883);
  // Slim planting strip to the east of the glazed corner.
  bed(531.832,532.991,-146.114,-143.684,.188,437827);
  B(531.743,-146.193,.07,531.856,-143.676,.247,faceStone);
  B(531.743,-143.779,.07,532.997,-143.597,.247,faceStone);
}

export function myhalEast() {
  group('Myhal / east entrance and visitors centre sign');
  courtyard();
  wayfinding();
  group('Myhal / eight steps beneath the glazed bridge');
  stairs();
}
