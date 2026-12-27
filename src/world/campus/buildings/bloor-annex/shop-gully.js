// 521 Bloor W, south row. See docs/bloor-gully.md. The two doors at the
// back of the recess belong to different tenants and have separate sills.
import {B,v,X,Y,Z,pair,rod,place,panel,face,quad,tri,glazing,ash,zinc,lead,brass,oak,cream,emitter} from '../bloor/detail.js';
import {colour,bar,globe,disc,loop,frame,metal,ebony,bone,walnut,maple,lemon,wine,leaf,luminous} from './shop-millwork.js';
import {plant,register,card,bottle,lamp,counter} from './shop-room.js';
import {typeLine as type} from './shop-type.js';
import {scene} from '../../../../engine/geometry/context.js';

const pink=colour(0xe597a0,.0214),blush=colour(0xf0acb0,.0214),rose=colour(0xcb8188,.0214),
  jamb=colour(0xeae5d9,.41),powder=colour(0xf2ebdd,.0214),brushed=colour(0xc2beb3,.48),
  film=colour(0xb7aba7,.32),wall=colour(0xe2d8c9,.0214),concrete=colour(0x938677,.0214),
  terracotta=colour(0x975949,.0214),paver=colour(0x985f50,.0214),grout=colour(0xa59a8e,.0214),
  floral=colour(0xad7454,.39),pewter=colour(0x5e7275,.44),ocean=colour(0x486071,.45),
  paleBlue=colour(0x91aab0,.44),henna=colour(0xb67f63,.45),cocoa=colour(0x6a594d,.45),
  ivory=colour(0xe1d6bd,.43),milk=colour(0xf1e8d7,.44),foil=colour(0x9e988a,.41),
  casing=colour(0x141517,.36),black=colour(0x101114,.37),ink=colour(0x222325,.29),
  amber=colour(0xffd13d,1.22),velvet=colour(0x69675b,.3),olive=colour(0x817964,.36),
  sun=colour(0xe8b014,.0214),brick=colour(0xa4573f,.0215),lid=colour(0x443932,.0214),
  copper=colour(0xc58b54,.41),honey=colour(0xffc667,1.538),glass=glazing(-6);
const landing=.247,beauty=[.526,1.515],pier=[1.515,1.67],dining=[1.67,2.722],hatch=[2.924,4.291];

// Flat shapes on glazed tiles. Each block has an individual bevel and an
// inset face. The pattern table follows the four visible courses, bottom up.
const schemes=[
  [ocean,ivory,milk],[pewter,paleBlue,milk],[henna,ocean,ivory],[floral,cocoa,milk],
  [paleBlue,pewter,ivory],[cocoa,milk,ivory],[pewter,henna,milk],[henna,ivory,milk]
];
function tile(x,y,z,size,index){
  const r=size*.5,[m,n,body]=schemes[index];
  B(x-r+.002,y,z-r+.002,x+r-.002,y+.027,z+r-.002,body);
  const pt=(a,t,d)=>v(x+Math.cos(a)*r*t,y-d,z+Math.sin(a)*r*t);
  const pin=(u,t,d)=>v(x+r*u,y-d,z+r*t);
  const ring=(a,b,c,d)=>quad(pt(a,c,.004),pt(b,c,.004),pt(b,d,.004),pt(a,d,.004),n);
  for(const u of pair)for(const t of pair){
    const corner=pin(u*.918,t*.918,.002),a=pin(u*.466,t*.918,.002),b=pin(u*.918,t*.466,.002);
    if(u===t)tri(corner,a,b,n);else tri(corner,b,a,n);
  }
  if(index===0||index===3||index===5){
    for(let j=0;j<8;j++){
      const a=j*Math.PI/4,b=a+Math.PI/8;
      quad(pt(a,.177,.006),pt(a-.302,.43,.006),pt(a,.903,.006),pt(a+.302,.43,.006),m);
      tri(pt(b,.573,.008),pt(b-.122,.804,.008),pt(b+.122,.804,.008),n);
    }
    disc(x,y-.011,z,r*.156,n,9);
  }else if(index===1||index===4||index===7){
    const f=index===4?.263:0;
    for(let j=0;j<8;j++){
      const a=f+j*Math.PI/4,b=f+(j+1)*Math.PI/4;
      ring(a,b,.844,.783);
      const v0=pt(a,.49,.01);
      disc(v0.x,y-.007,v0.z,r*.218,m,7);
      disc(v0.x,y-.009,v0.z,r*.137,body,7);
      tri(pt(a+.392,.445,.011),pt(a+.247,.705,.011),pt(a+.536,.705,.011),n);
    }
    disc(x,y-.004,z,.274*r,n,10);
    disc(x,y-.006,z,.182*r,m,9);
  }else{
    for(let j=0;j<4;j++){
      const a=j*Math.PI/2,b=a+Math.PI/2;
      quad(pt(a,.874,.003),pt(b,.874,.003),pt(b,.692,.003),pt(a,.692,.003),m);
      quad(pt(a,.59,.005),pt(b,.59,.005),pt(b,.481,.005),pt(a,.481,.005),n);
      const c=a+Math.PI/4;
      quad(pt(c,.538,.007),pt(c-.293,.796,.007),pt(c,1.146,.007),pt(c+.293,.796,.007),m);
    }
    disc(x,y-.004,z,.287*r,n,4);
  }
}
function apron(l,r,z,s,no){
  const pitch=(r-l)/no[0].length,dy=(s-z)/no.length;
  B(l,-.009,z,r,.096,s,grout);
  for(const [j,line] of no.entries())for(let i=0;i<line.length;i++)
    tile(l+(i+.5)*pitch,-.027,z+(j+.5)*dy,Math.min(dy,pitch),Number(line[i]));
}
function mainSign(w,h){
  const x=w*.493,base=2.968,cy=3.576;
  B(.006,-.168,base,w-.007,.211,h+.062,casing);
  B(.021,-.184,base+.012,w-.022,-.157,h+.044,black);
  B(.019,-.181,h+.041,w-.023,.084,h+.072,lead);
  B(.039,-.175,base,w-.047,.041,base+.019,ash);
  for(const u of [.073,w-.073])for(const z of [3.03,h-.017])disc(u,-.187,z,.009,zinc,7);
  type('GULLY',x,-.303,cy,1.364,.538,amber,0,.123,ink,0,.025);
  B(x-.692,-.27,3.057,x+.691,-.141,3.273,ink);
  type('Contemporary',x-.407,-.283,3.156,.514,.091,bone,2,.015);
  type('Indian',x-.036,-.283,3.16,.174,.082,amber,2,.015);
  panel(x-.131,x+.062,-.284,3.207,3.219,amber);
  type('Restaurant & Bar',x+.373,-.283,3.159,.553,.087,bone,2,.015);
  type('www.gullyrestaurant.ca',.817,-.206,3.129,.852,.072,white,2,.025);
  type('+14165169099',w-1.094,-.206,3.14,.697,.089,white,2,.025);
  const pole=w-.329,y=-.774,z=3.514;
  for(const level of [z-.143,z+.157]){
    B(pole-.054,-.206,level-.061,pole+.053,-.173,level+.061,metal);
    rod(v(pole,-.205,level),v(pole,y,level),.019,lead,8);
    for(const u of pair)disc(pole+.033*u,-.209,level,.008,silver,7);
  }
  rod(v(pole-.058,y,z),v(pole+.058,y,z),.378,ink,36);
  for(const side of pair)place(v(pole+side*.061,y,z),Y.scale(side),()=>{
    loop(0,-.003,0,.356,.021,bone,34);
    type('GULLY',0,-.022,.002,.591,.206,amber,0,.023,ink);
    for(let i=0;i<21;i++){
      const a=.652+i*.092,u=.285*Math.cos(a),t=.285*Math.sin(a);
      rod(v(u,-.006,t),v(u*1.108,-.006,t*1.108),.004,bone,4);
    }
    disc(.001,-.017,-.286,.018,amber,7);
  });
}
const white=colour(0xf5ede3,.33),silver=colour(0x9d9b8e,.441);
function latch(x,d,dir){
  const u=x+.063*dir;
  for(const h of [1.087,1.382])rod(v(u,d+.061,h),v(u,d-.082,h),.012,brushed,8);
  bar(u,d-.082,1.032,.406,.015,brushed,9);
  B(u-.031,d-.106,1.023,u+.038,d-.059,1.151,ebony);
  B(u-.039,d-.119,1.05,u+.046,d-.096,1.129,lead);
  disc(x,d-.023,1.342,.019,brass,10);
}
function panelDoor(range,d,studio){
  const [a,b]=range,x=(a+b)*.5,s=landing+.014,t=2.247,head=2.891;
  frame(a,b,d-.039,s,head,.053,jamb,.118);
  frame(a+.057,b-.057,d-.027,s+.019,t-.006,.061,brushed,.143);
  frame(a+.081,b-.081,d-.035,s+.038,t-.02,.046,jamb,.119);
  frame(a+.111,b-.111,d+.005,s+.088,t-.056,.018,silver,.051);
  B(a-.008,d-.087,.238,b+.008,d+.197,.272,brushed);
  B(a+.051,d-.043,s+.017,b-.049,d+.112,s+.109,jamb);
  B(a+.042,d-.044,t-.041,b-.044,d+.064,t+.034,jamb);
  frame(a+.054,b-.054,d-.017,t+.028,head-.046,.028,brushed,.089);
  panel(a+.077,b-.077,d+.039,t+.051,head-.06,glass);
  panel(a+.102,b-.102,d+.027,s+.102,t-.066,glass);
  const dir=studio?-1:1,m=studio?b-.098:a+.098;
  latch(m,d,dir);
  for(const z of [.424,1.204,2.031])bar(x+dir*((b-a)*.5-.055),d-.023,z,.091,.011,lead,6);

  if(studio){
    panel(a+.117,b-.116,d+.046,s+.099,t-.069,film);
    B(a+.093,d+.09,s+.076,b-.101,d+.109,t-.043,film);
    frame(x-.196,x+.192,d-.011,1.615,1.916,.006,ink,.024);
    for(const [i,row]of ['TORONTO','BEAUTY','ROOM'].entries())
      type(row,x,d-.016,1.817-i*.067,.338-i*.046,.041,ink,2,.017);
    for(let j=0;j<3;j++){
      const z=.832+.185*j;
      for(let i=0;i<2;i++)panel(x-.229,x+.197-.094*((j+i)%3),d-.006,z+i*.041,z+.014+i*.041,lead);
      panel(x-.267,x+.242,d-.007,z+.096,z+.101,metal);
    }
    panel(a+.167,a+.212,d-.004,.425,.482,ocean);
    type('2-521',x,d-.011,2.441,.289,.094,bone,1,.054);
    B(a+.069,d+.388,2.234,b-.082,d+.553,2.873,shade);
  }else{
    type('521',x,d-.014,2.485,.181,.086,white,1,.059);
    for(const [j,u]of [a+.164,b-.325].entries()){
      panel(u,u+.162,d-.003,1.679,1.859,j?bone:lemon);
      for(let i=0;i<4;i++)panel(u+.013,u+.14-i*.01,d-.007,1.706+.031*i,1.715+.031*i,lead);
    }
    B(a+.131,d+.101,2.125,a+.497,d+.23,2.204,metal);
    rod(v(a+.324,d+.21,2.171),v(a+.659,d+.141,2.216),.011,brushed,6);
  }
}
const shade=colour(0x493937,.0218);
function porch(d){
  const l=beauty[0],r=dining[1];
  // A single terracotta riser. 247 mm above datum is inside the 310 mm
  // raster band for campus floors and below the torso collision slices.
  B(l-.006,-.035,.143,r+.006,d+.242,landing-.007,terracotta);
  B(l-.002,-.049,.223,r+.004,-.016,landing,brushed);
  for(let j=0;j<4;j++)for(let i=0;i<8;i++){
    const x=l+i*(r-l)/8,y=-.023+j*(d+.089)/4;
    B(x+.002,y+.002,landing-.012,x+(r-l)/8-.002,y+(d+.089)/4-.003,landing,(i+j)%3===1?terracotta:paver);
  }
  B(.002,.001,.16,l,d+.184,2.998,pink);
  B(l-.081,.013,.157,l+.003,d+.154,.272,rose);
  B(l-.021,.068,.271,l+.003,d+.07,2.958,pink);
  B(l-.034,.269,1.271,l+.094,.504,1.564,ebony);
  B(l+.093,.269,1.419,l+.112,.504,1.506,ink);
  B(l+.107,.314,1.456,l+.119,.426,1.481,metal);
  B(l+.099,.345,1.294,l+.126,.43,1.354,lead);
  rod(v(l+.11,.361,1.382),v(l+.142,.361,1.382),.018,brass,8);
  B(l,.024,2.921,r,d+.215,3.061,maple);
  for(let i=0;i<9;i++){
    const y=.008+i*(d+.054)/9;
    B(l+.011,y,2.909,r-.017,y+(d+.054)/9-.005,2.927,i%3===1?oak:maple);
  }
  B(l,d-.215,2.834,r,d+.206,2.928,rose);
  B(l,d-.214,2.816,r,d+.109,2.849,terracotta);
  B(1.455,.469,2.874,1.756,.694,2.911,ink);
  B(1.474,.487,2.856,1.739,.679,2.889,luminous);
  panelDoor(beauty,d,true);
  panelDoor(dining,d,false);
  B(pier[0],d-.017,landing,pier[1],d+.211,2.892,grout);
  for(let i=0;i<17;i++)tile(1.5925,d-.042,.325+i*.153,.152,[1,5,3,6,0,7,5,2,1,4,3,0,5,4,6,1,3][i]);
  for(const u of [pier[0],pier[1]-.009])B(u,d-.052,landing,u+.01,d+.158,2.861,jamb);
}

function menuCard(l,r,y,z,t,red){
  B(l,y,z,r,y+.019,t,red?wine:milk);
  frame(l+.006,r-.006,y-.003,z+.007,t-.007,.005,red?paper:floral,.007);
  const cols=r-l>.363?3:1;
  for(let j=0;j<cols;j++){
    const step=(r-l)/cols,a=l+j*step+.012,b=l+(j+1)*step-.012;
    if(j)panel(a-.007,a-.004,y-.004,z+.032,t-.035,grout);
    for(let i=0;i<12;i++){
      const v=z+.021+i*(t-z-.047)/12;
      if(i===0||i===5||i===11){
        panel(a+.013,b-.016,y-.006,v,v+.012,red?bone:j===1?lead:floral);
      }else{
        panel(a+.005,b-.044-((i+j)%3)*.009,y-.007,v,v+.005,red?cream:ash);
        panel(b-.023,b-.004,y-.008,v,v+.006,red?lemon:lead);
      }
    }
  }
}
function service(w,d){
  const [a,b]=hatch,base=1.085,rail=2.085;
  B(dining[1],.003,.142,a,.131,2.994,powder);
  B(b,.002,.148,w-.003,.368,2.994,pink);
  B(b-.043,-.011,.276,b+.026,.174,2.969,blush);
  B(b,.013,.141,w-.004,.283,.285,rose);
  B(w-.072,.048,.173,w-.001,.776,2.988,pink);
  B(dining[1],.011,.136,b,.358,landing-.006,terracotta);
  B(dining[1],.013,.211,b,.27,base-.052,wall);
  apron(dining[1],b,landing-.002,base-.05,['50734206','36042513','73105642','26471035']);
  B(dining[1]-.016,-.072,base-.054,b+.013,.311,base,powder);
  B(a-.039,-.063,base-.014,b+.014,.422,base+.011,brushed);
  // Right return of the vestibule: narrow sidelight and a tiled wainscot.
  // A solid transverse shell would close the right-hand door from the side.
  place(v(dining[1],d),Y.scale(-1),()=>{
    apron(0,d-.097,landing-.002,base-.05,['12746','63510','20537','36125']);
    B(.001,.036,landing,d-.059,.127,base-.037,grout);
    B(.001,-.048,base-.042,d,.124,base+.021,cream);
    frame(0,d-.01,.003,base,2.849,.054,jamb,.112);
    frame(.05,d-.063,.014,base+.049,2.79,.021,silver,.057);
    panel(.066,d-.081,.061,base+.063,2.778,glass);
    B(0,.001,2.826,d,.141,2.966,powder);
    B(.019,-.014,2.226,d-.022,.08,2.263,jamb);
    panel(.524,.802,.044,1.493,1.849,white);
    for(let i=0;i<4;i++)panel(.549,.767-.021*(i%2),.039,1.711-i*.045,1.734-i*.045,zinc);
  });
  frame(a-.025,b+.007,-.017,base-.044,2.986,.055,jamb,.196);
  B(a,.044,2.658,b,.237,2.993,wall);
  B(a-.014,-.007,2.647,b+.015,.207,2.696,jamb);
  B(a+.048,.116,2.564,b-.049,.291,2.651,metal);
  rod(v(a+.071,.114,2.617),v(b-.064,.114,2.617),.039,zinc,10);
  for(const u of [a+.033,b-.089]){
    B(u,.012,base,u+.055,.222,2.684,brushed);
    B(u+.021,-.004,base,u+.038,.115,2.682,lead);
    for(const z of [1.13,1.93,2.281,2.506])disc(u+.026,-.009,z,.007,metal,6);
  }
  // Leave the lower part genuinely open. The movable sash and three
  // sheets of paper stop above the service shelf, as in the photo.
  frame(a+.061,b-.054,.065,rail,2.592,.039,brushed,.107);
  panel(a+.083,b-.087,.097,rail+.022,2.553,glass);
  B(a+.052,.018,rail-.031,b-.057,.211,rail+.044,jamb);
  B(a+.061,.021,rail-.024,b-.069,.036,rail+.006,brushed);
  menuCard(a+.118,a+.369,.041,rail+.085,2.531,false);
  menuCard(a+.391,a+.55,.039,rail+.059,2.398,true);
  menuCard(a+.562,b-.096,.042,rail+.07,2.54,false);
  B(a+.111,.232,1.093,b-.072,.795,1.122,lead);
  B(a+.098,.212,1.118,b-.061,.814,1.153,powder);
  for(const u of [a+.144,b-.16]){
    B(u,.663,.262,u+.042,.729,1.117,iron);
    rod(v(u,.344,1.101),v(u,.684,.79),.015,iron,6);
  }
  B(a-.182,-.021,1.971,a-.035,.034,2.36,cream);
  frame(a-.177,a-.044,-.031,1.989,2.354,.011,brass);
  panel(a-.157,a-.061,-.036,2.023,2.322,paper);
  for(let i=0;i<3;i++)panel(a-.142,a-.075,-.04,2.262-i*.049,2.277-i*.049,terracotta);
}
const iron=colour(0x303032,.47),paper=colour(0xe7dfca,.36);
function gas(w){
  // Exposed meter, union couplings, painted service riser and outlet.
  const u=w-.544,y=-.193,z=.746;
  for(const x of [u,u+.238]){
    const base=x===u?bone:metal;
    bar(x,y,.123,.222,.024,base,9);
    bar(x,y,.339,.366,.027,silver,9);
    for(const h of [.201,.316,.603,.669])bar(x,y,h,.036,.037,zinc,8);
    bar(x,y,.701,.051,.036,brushed,9);
    globe(x,y,z,.038,zinc,8);
    B(x-.048,.001,.514,x+.052,.031,.673,rose);
    rod(v(x,y,.572),v(x,.043,.572),.014,metal,6);
  }
  rod(v(u,y,z),v(u+.239,y,z),.031,silver,10);
  for(const x of [u+.049,u+.134,u+.204])rod(v(x-.021,y,z),v(x+.013,y,z),.043,zinc,8);
  bar(u+.167,y,.479,.245,.026,brushed,8);
  B(u+.079,y-.062,.452,u+.221,y+.059,.606,zinc);
  B(u+.092,y-.069,.471,u+.206,y-.052,.591,silver);
  panel(u+.112,u+.187,y-.071,.54,.574,lead);
  for(const x of [u+.099,u+.198])disc(x,y-.075,.493,.01,lead,7);
  rod(v(u+.147,y,.46),v(u+.243,y,.46),.031,zinc,8);
  rod(v(u+.239,y,.32),v(u+.458,y,.32),.031,silver,9);
  rod(v(u+.429,y,.32),v(u+.49,y,.286),.035,zinc,8);
  rod(v(u+.388,y,.381),v(u+.461,y,.343),.016,ink,7);
}
function specials(){
  // The two legs have a common hinge. The chalk and frame follow the
  // board plane, including the slight lean away from the viewer.
  const dir=v(.898,-.44).unit();
  place(v(3.367,-.497),dir,()=>{
    const leg=(x,u,t)=>v(x,u*.23*(1-t),.18+t*1.044);
    for(const x of [-.25,.25]){
      for(const side of pair){
        rod(leg(x,side,0),leg(x,side,1),.026,maple,4);
        rod(leg(x,side,.193),leg(x,side,.913),.029,oak,4);
      }
      rod(leg(x,-1,.284),leg(x,1,.284),.008,brass,6);
      rod(v(x-.066,0,1.195),v(x+.068,0,1.195),.02,lead,8);
    }
    B(-.273,-.031,1.181,.275,.024,1.235,maple);
    const first=scene.v.length;
    B(-.247,-.024,.075,.249,.012,1.054,ink);
    frame(-.247,.249,-.029,.076,1.059,.01,metal,.023);
    for(const u of [-.213,.208])for(const z of [.118,1.012])disc(u,-.031,z,.006,brushed,6);
    for(let i=0;i<3;i++){
      const u=-.187+.128*i;
      for(let j=0;j<3;j++)panel(u,u+.079+j*.013,-.031,.943+j*.009,.948+j*.009,trimChalk);
      disc(u+.046,-.033,.99,.016,i===1?copper:paper,6);
    }
    type('Today’s',-.012,-.034,.839,.387,.112,blush,3,.011,blush,.169);
    type('Specials',.006,-.034,.714,.408,.119,blush,3,.011,blush,.181);
    for(const [j,name]of ['Pints','Beer','Pitcher'].entries()){
      const s=.569-.142*j;
      type(name,-.093,-.029,s,j===2?.232:.158,.068,paper,3,.006,paper,.184);
      panel(.092,.19,-.032,s-.013,s-.005,trimChalk);
      for(let k=0;k<3;k++)panel(-.184,-.068+k*.036,-.031,s-.041-.006*k,s-.039-.006*k,trimChalk);
    }
    const incline=Math.atan2(.23,1.044),c=Math.cos(incline),s=Math.sin(incline);
    for(let j=first;j<scene.v.length;j++){
      const {p,n}=scene.v[j];
      const point=v(p.x,-.23+c*p.y+s*p.z,.18-s*p.y+c*p.z),normal=v(n.x,c*n.y+s*n.z,-s*n.y+c*n.z);
      scene.v[j].p=point;scene.v[j].n=normal;
    }
  });
}
const trimChalk=colour(0x9e9d99,.3);

function chair(x,y,angle,paint){
  // Continuous upholstered back with a gap above the seat and four splayed feet.
  place(v(x,y),v(Math.cos(angle),Math.sin(angle)),()=>{
    for(const i of pair)for(const k of pair)
      rod(v(i*.213,k*.196,.243),v(i*.165,k*.144,.623),.016,iron,6,.022);
    bar(0,0,.615,.042,.209,iron,12);
    bar(0,0,.653,.089,.239,paint,15,.227);
    const pt=(i,t,side)=>{
      const a=(i/12-.5)*Math.PI*1.023,r=.213+t*.087+side*.025;
      return v(Math.sin(a)*r,Math.cos(a)*r+.029*t,.697+.183*Math.cos(a)*(1-t)+t*.378);
    };
    for(let j=0;j<12;j++){
      const a=pt(j,0,0),b=pt(j+1,0,0),c=pt(j+1,1,0),d=pt(j,1,0);
      const u=pt(j,0,1),s=pt(j+1,0,1),r=pt(j+1,1,1),l=pt(j,1,1);
      quad(a,b,c,d,paint);quad(u,l,r,s,paint);
      quad(d,c,r,l,paint);quad(a,u,s,b,paint);
      if(!j)quad(a,d,l,u,paint);
      if(j===11)quad(b,s,r,c,paint);
    }
  });
}
function votive(x,y,z){
  bar(x,y,z,.014,.051,brass,9);
  bar(x,y,z+.012,.106,.046,honey,10,.052);
  for(let j=0;j<10;j++){
    const p=(k,t)=>v(x+.053*Math.cos(.6283*k),y+.053*Math.sin(.6283*k),z+.014+t*.105);
    for(const sign of pair)rod(p(j,0),p(j+sign*2,1),.0029,copper,3);
  }
  bar(x,y,z+.113,.011,.055,copper,12);
}
function highSeat(x,y){
  for(const i of pair)for(const j of pair){
    const u=x+.201*i,b=y+.193*j;
    rod(v(u,b,landing),v(x+.14*i,y+.144*j,1.021),.022,powder,6);
    if(i===1)rod(v(x-.177,b,.528),v(x+.194,b,.528),.016,brushed,6);
  }
  bar(x,y,.993,.083,.248,olive,11);
  B(x+.169,y-.157,1.06,x+.217,y+.156,1.367,velvet);
}
function diningTables(w){
  for(let i=0;i<4;i++){
    const y=1.576+i*1.813,x=w-1.139;
    bar(x,y,landing,.038,.311,iron,14);
    bar(x,y,landing+.036,.687,.056,metal,9);
    B(x-.581,y-.349,.966,x+.581,y+.34,1.032,powder);
    B(x-.55,y-.325,.937,x+.556,y+.311,.968,walnut);
    for(const t of pair){
      chair(x+t*.291,y+.648,t*.034,i%2?olive:velvet);
      if(i>0)chair(x+t*.296,y-.656,Math.PI-t*.033,i===1?velvet:olive);
    }
    votive(x,y,1.034);
    if(i===2||i===1){
      bar(x+.317,y+.058,1.035,.025,.131,ink,12,.148);
      bar(x+.317,y+.058,1.061,.063,.078,silver,11,.097);
      for(let j=0;j<8;j++)globe(x+.314+.06*Math.sin(j*.77),y+.056+.053*Math.cos(j*.77),1.122,.03,[wine,leaf,terracotta,lemon][j%4],5,.703);
      bar(x+.317,y+.112,1.121,.066,.039,cream,7,.053);
      card(x-.231,y+.143,1.031,.141,.164,cream,lead);
    }
  }
}
function colouredWall(w){
  // The right wall is a painted composition of abstract colour fields.
  // This is original geometry, not a reproduction of the mural.
  place(v(w-.108,8.741),Y.scale(-1),()=>{
    const paint=[colour(0xbf5e86),colour(0x5c8c84),colour(0xdc9266),colour(0xb9a1b2),colour(0x576877),colour(0xde735f)];
    for(const [i,[x,z,r,s]]of [[.671,2.359,.614,.592],[1.346,1.805,.687,.793],[1.886,2.433,.793,.566],
      [2.98,1.543,.413,.574],[3.612,2.212,.625,1.141],[4.221,1.73,.791,.463],[5.413,2.377,.967,.472],
      [6.841,1.647,.799,.487],[7.643,1.997,.769,.746]].entries()){
      const a=(j,k)=>{const t=j*Math.PI/12;return v(x+Math.cos(t)*r*k,-.011-i*.002,z+Math.sin(t)*s*k+.087*Math.cos(t*3))};
      for(let j=0;j<24;j++)tri(v(x,-.01-i*.002,z),a(j,.886),a(j+1,.886),i%3===1?blush:cream);
      for(let j=0;j<24;j++)quad(a(j,1),a(j+1,1),a(j+1,.803),a(j,.803),paint[i%6]);
      for(let j=0;j<5;j++){
        const p=v(x-.273+j*.114,-.038,Math.max(1.04,z-.441)),q=v(x-.162+j*.143,-.039,z+.173+j*.019);
        rod(p,q,.019,paint[(i+1)%6],4,.011);
      }
    }
  });
}
function chandelier(x,y,z){
  const pt=(i,h)=>v(x+.347*Math.sin(i*Math.PI/5),y+.347*Math.cos(i*Math.PI/5),h);
  bar(x,y,z,.137,.035,copper,9);
  bar(x,y,z+.115,3.166-z-.115,.011,brass,5);
  for(let j=0;j<10;j++){
    rod(pt(j,z),pt(j+1,z),.011,metal,6);
    if(j%2)rod(v(x,y,z+.083),pt(j,z),.009,copper,5);
    const a=pt(j,z);
    bar(a.x,a.y,z-.089,.171,.014,brass,6);
    for(const sign of pair)globe(a.x,a.y,z+sign*.126,.062,luminous,8,1.018);
  }
}
function inside(w,d){
  const deep=9.872;
  B(.021,d+.064,.151,w-.029,deep,landing-.004,walnut);
  B(dining[1]+.018,.048,.154,w-.027,d+.112,landing-.003,walnut);
  B(.019,.271,3.159,w-.013,deep,3.259,lid);
  B(.031,deep,landing,w-.033,deep+.185,3.189,shade);
  for(const u of [.048,w-.095])B(u,.21,.212,u+.051,deep,3.268,wall);
  B(.298,d+.171,landing,1.645,4.109,3.176,lead);
  const boards=[0x907263,0x896655,0x88695c,0x937666].map(c=>colour(c,.0218));
  for(let j=0;j<21;j++){
    const x=1.643+j*.157,from=x<dining[1]?d+.087:.167;
    for(let y=from,i=0;y<deep-.055;y+=1.177,i++){
      B(x+.003,y,landing-.011,x+.156,Math.min(y+1.171,deep),landing,
        boards[(j+3*i)%4]);
    }
  }
  // The painted yellow panels face the tables behind the pick-up window.
  B(1.635,1.225,.242,1.683,3.694,3.181,sun);
  for(let j=0;j<6;j++)B(1.657,1.236+j*.474,.257,1.74,1.29+j*.474,3.167,walnut);
  B(1.65,1.194,.23,1.738,3.717,.391,board);
  B(1.637,3.683,.247,1.713,4.281,3.194,shade);
  plant(1.968,3.717,landing,.992,metal);
  bar(1.799,3.771,1.002,.414,.093,wine,9);
  bar(1.799,3.771,1.417,.086,.084,metal,9,.034);
  B(1.895,3.715,1.101,1.912,3.835,1.342,paper);
  B(1.795,3.723,1.475,1.975,3.816,1.51,lead);
  B(1.371,4.242,.24,1.691,8.332,3.112,brick);
  for(let i=0;i<4;i++){
    const y=4.976+i*.768;
    B(1.673,y-.327,1.122,2.159,y+.368,1.184,oak);
    B(1.731,y-.298,.596,1.818,y-.219,1.124,metal);
    highSeat(2.353,y);
    lamp(1.969,y,3.152,.886,'oval',honey);
  }
  for(let i=0;i<3;i++){
    const z=1.249+.464*i;
    B(1.686,4.279,z,1.962,4.747,z+.039,maple);
    if(!i)plant(1.796,4.53,z+.04,.389,powder);
    else bottle(1.836,4.491,z+.042,.311,i===1?spruce:copper);
  }
  B(1.678,4.277,1.221,1.954,4.309,2.723,maple);
  B(1.683,4.692,1.221,1.958,4.741,2.712,maple);
  diningTables(w);
  colouredWall(w);
  B(w-.213,.266,landing,w-.061,7.742,.346,board);
  counter(2.531,w-.167,8.157,1.181,maple,powder,'slat');
  register(w-.747,8.366,1.184);
  B(2.861,9.566,1.06,4.834,9.869,2.512,iron);
  for(const z of [1.324,1.847]){
    B(2.832,9.411,z,4.849,9.71,z+.041,oak);
    B(2.87,9.479,z+.433,4.87,9.585,z+.455,honey);
    for(let j=0;j<10;j++)bottle(2.972+.183*j,9.51,z+.043,.323+j%3*.037,[spruce,wine,walnut][j%3]);
  }
  for(let i=0;i<6;i++){
    const y=1.218+i*1.431;
    rod(v(2.049,y,2.934),v(2.049,y+1.437,2.934),.144,metal,14);
    rod(v(2.049,y,2.934),v(2.049,y+.027,2.934),.151,iron,14);
    lamp(3.81,y,3.139,.213,'spot',metal);
  }
  for(let i=0;i<4;i++){
    const y=2.921+i*1.66;
    B(1.728,y-.016,3.101,4.933,y+.023,3.14,metal);
    B(3.363,y-.044,3.097,3.443,y+.041,3.159,black);
  }
  chandelier(3.364,1.776,2.452);
  chandelier(3.381,5.413,2.508);
  for(const y of [3.611,6.928]){
    lamp(3.756,y,3.133,.673,'bell',copper);
    globe(3.756,y,2.342,.125,honey,9,.913);
  }
  emitter(v(3.324,1.843,2.469),4.62,5.022,0xffd0a2,2);
  emitter(v(3.776,5.387,2.483),3.62,3.913,0xffdcb2,2);
}
const board=colour(0x584b45,.0218),spruce=colour(0x395141,.397);
export function gully(p){
  mainSign(p.w,p.h);
  porch(p.d);
  service(p.w,p.d);
  inside(p.w,p.d);
  specials();
  gas(p.w);
}
