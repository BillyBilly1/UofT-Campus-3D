// Every opening is a glass sheet in front of an enclosed display room.
// The shop fronts use local +Y for depth, including those facing north.
import {
  B,
  M,
  X,
  Y,
  v,
  rod,
  face,
  panel,
  glazing,
  door,
  pair,
  cream,
  oak,
  brass,
  lead,
  ash,
  emitter,
  inscription,
} from '../bloor/detail.js';
export const ivory = new M(0xe6dfcf, 0.0212),
  marble = new M(0xd2ccc1, 0.0216),
  buff = new M(0xb5a08a, 0.0212);
export const brown = new M(0x48342c, 0.29),
  ink = new M(0x191b1c, 0.38),
  aqua = new M(0x7dc6bd, 0.31);
export const gold = new M(0xe1b063, 0.47),
  bright = new M(0xffedc9, 1.58),
  rouge = new M(0x872832, 0.28);
const pearl = new M(0xe1dfcb, 0.32),
  steel = new M(0x9ca6ab, 0.46);
const leather = [rouge, brown, ink, new M(0xb8773d, 0.22), new M(0x25434a, 0.27), ivory];
function bag(x, y, z, i) {
  const m = leather[i % 6],
    w = 0.135 + (i % 3) * 0.027;
  B(x - w, y, z, x + w, y + 0.156, z + 0.217, m);
  B(x - w - 0.005, y - 0.014, z + 0.151, x + w + 0.005, y + 0.16, z + 0.214, m);
  B(x - 0.024, y - 0.022, z + 0.128, x + 0.024, y - 0.013, z + 0.174, brass);
  for (let j = 0; j < 7; j++) {
    const p = (t) =>
      v(x + 0.089 * Math.cos((t * Math.PI) / 7), y + 0.043, z + 0.214 + 0.097 * Math.sin((t * Math.PI) / 7));
    rod(p(j), p(j + 1), 0.011, m, 5);
  }
}
function jewel(x, y, z, i) {
  const m = i % 2 ? brown : ivory;
  rod(v(x, y, z), v(x, y, z + 0.31), 0.098, m, 9, 0.175);
  for (let j = 0; j < 9; j++) {
    const p = (k) => v(x + (k - 4.5) * 0.033, y - 0.139, z + 0.118 + 0.0083 * (k - 4.5) ** 2);
    rod(p(j), p(j + 1), 0.009, gold, 5);
  }
  rod(v(x, y - 0.151, z + 0.101), v(x, y - 0.131, z + 0.101), 0.036, pearl, 7);
}
import {quad,sign,rail,shade,lamp,black,snow} from '../bloor-mink/fittings.js';
import {garment,folds,shoe,spots,camel,blush,pine,jean,plum} from '../bloor-mink/merchandise.js';

const onyx=new M(0x302f33,.372), opal=new M(0xfff0ca,1.44),
  olive=new M(0x829b7a,.29), satin=new M(0xac9383,.34), rosso=new M(0xad1325,.28),
  slate=new M(0x49525d,.34), parchment=new M(0xcab088,.3);
function lattice(a,b,z,h,mat,y=.166,pitch=.38){
  for(const side of pair)
    for(let x=a-(h-z);x<b;x+=pitch){
      const l=Math.max(a,x),r=Math.min(x+h-z,b);
      if(r-l<.01)continue;
      const p=u=>v(u,y,side===1?z+u-x:h-u+x);
      rod(p(l),p(r),.013,mat,4);
    }
}
// Front elevation coordinates are measured from the left jamb. The returned
// tools describe construction only. Openings and furnishings are set below
// separately for each lease, including the return on Avenue Road.
function build(w,top,h,finish,wall,base=marble,open=0){
  B(0,.014,.084,w,3.56,.2,base);
  B(0,3.38,.19,w,3.54,h,wall);
  B(0,.011,h,w,3.56,h+.13,cream);
  for(const x of [0,w-.07]) if(!(open&(x===0?1:2))) B(x,.048,.19,x+.07,3.44,h,wall);
  B(0,3.19,.21,w,3.38,.34,brass);
  B(0,-.178,top-.105,w,.13,top,lead);
  B(0,-.217,top-.056,w,.126,top+.009,finish);
  function pier(a,b,m=finish,y=-.095){
    B(a,y,.111,b,.273,h,m);
    B(a,y-.013,.171,b,.279,.258,lead);
  }
  function pane(a,b,n=1,m=ink,d=.08,lo=.292,hi=h){
    panel(a,b,d,lo,hi,glazing());
    B(a,d-.117,lo-.117,b,d+.083,lo,m);
    B(a,d-.082,hi-.062,b,d+.112,hi,m);
    for(let i=0;i<=n;i++){
      const x=a+i*(b-a)/n;
      B(x-.033,d-.079,lo,x+.033,d+.066,hi,m);
      for(const z of [lo+.197,hi-.18])B(x-.046,d-.099,z,x+.046,d-.073,z+.034,steel);
    }
    if(lo>.39) B(a,-.063,.18,b,.19,lo-.117,finish);
  }
  function entry(x,breadth,m=ink,d=.57,dh=2.741){
    const a=x-breadth/2,b=x+breadth/2;
    for(const u of [a,b]){
      B(u-.072,-.096,.193,u+.072,d+.096,h,m);
      B(u-.043,-.126,.27,u+.043,-.086,h-.18,brass);
      for(const z of [.54,2.49]) B(u-.089,d-.208,z,u+.089,d-.081,z+.154,steel);
    }
    B(a,-.082,dh+.2,b,d+.12,dh+.313,m);
    panel(a,b,d,dh+.308,h,glazing());
    door(x,d,.2,breadth-.111,dh,m);
    B(a+.108,d+.116,.201,b-.108,d+.966,.216,lead);
    B(a+.037,.01,.192,b-.037,d-.047,.207,steel);
    for(let j=0;j<3;j++) panel(x+.265,x+.493,d-.018,1.26+j*.066,1.287+j*.066,snow);
    spots(a+.192,b-.192,d+.403,h,2,m);
    emitter(v(x,d+.632,h-.602),5.2,38,0xffe0bd,2);
  }
  function cap(z=h,m=finish,dh=top,y=-.1){
    B(0,y,z,w,.471,dh,m);
    B(.021,y-.023,z-.055,w-.021,.252,z,lead);
    B(.14,.273,z-.084,w-.14,.363,z,opal);
  }
  function head(name,x,z,width,height,m,y=-.205,italic=0){
    sign(name,x-.009,y+.022,z-.019,width,height,m===ink?satin:lead,italic);
    sign(name,x,y,z,width,height,m,italic);
    if(height>.342)sign(name,x+.018,y-.006,z,width,height,m,italic);
  }
  return {pier,pane,entry,cap,head};
}
function plinth(x,y,w,h,m,depth=.724,base=.201){
  const a=x-w/2,b=x+w/2;
  B(a+.039,y-depth/2+.037,base,b-.039,y+depth/2-.037,base+.068,brass);
  B(a,y-depth/2,base+.068,b,y+depth/2,h,m);
}
function shelf(a,b,y,z,m=oak,d=.433){
  B(a,y,z-.058,b,y+d,z,m);
  B(a+.037,y+.025,z-.078,b-.037,y+.061,z-.056,opal);
}
function hanging(x,y,w,z,m){
  for(const t of [x-w/2+.092,x+w/2-.092]) rod(v(t,y,.201),v(t,y,z),.026,m,6);
  B(x-w/2,y-.022,z,x+w/2,y+.022,z+.037,m);
}
function velvet(x,y,w,base,m,j){
  plinth(x,y,w,base,m,.741);
  B(x-w*.5-.023,y-.39,base,x+w*.5+.023,y+.39,base+.05,brass);
  panel(x-w*.5,x+w*.5,y-.366,base+.052,base+.665,glazing(-8));
  B(x-w*.5,y-.376,base+.665,x+w*.5,y+.369,base+.689,glazing(-8));
  for(const s of pair){
    B(x+w*.5*s-.014,y-.379,base,x+w*.5*s+.014,y-.354,base+.683,brass);
    B(x+w*.5*s-.014,y+.362,base,x+w*.5*s+.014,y+.384,base+.683,brass);
    B(x+w*.5*s-.012,y-.362,base,x+w*.5*s+.012,y+.365,base+.678,glazing(-8));
    B(x+w*.5*s-.018,y-.386,base+.66,x+w*.5*s+.018,y+.387,base+.697,brass);
  }
  for(const s of [-1,0,1]){
    const px=x+s*w*.297,h=base+(s===0?.244:.105);
    B(px-.167,y-.166,base+.05,px+.167,y+.169,h,s===0?brass:cream);
    jewel(px,y,h,j+1+s);
  }
}
function veining(a,b,z,h,m){
  // Vein courses are truncated by the stone's arris, including the lintel.
  for(let i=0,u=a-(h-z)*.916;u<b;u+=.137+.083*Math.sin(i*1.7),i++){
    const first=Math.max(a,u),last=Math.min(b,u+(h-z)*.916);
    if(last-first<.033)continue;
    const p=(s,t=0)=>v(first+s*(last-first),-.119,z+(first+s*(last-first)-u)/.916+t);
    const bend=(i%2?-.043:.027)*Math.min(1,last-first);
    const pts=[p(0),p(.23,bend),p(.42,bend*.22),p(.54,bend*2.3),p(1)];
    for(let j=1;j<pts.length;j++)rod(pts[j-1],pts[j],.008+(i%4)*.0025,m,4);
    if(i%3===1)rod(pts[2],p(.61,-bend*2),.006,m,4);
  }
}
function salon(a,b,h,stock,back=parchment,frame=brass){
  B(a,3.217,.21,b,3.34,h,back);
  B(a,2.683,.21,b,3.29,.672,frame);
  for(const x of [a,b-.067])B(x,2.712,.23,x+.067,3.266,h,frame);
  for(const [i,items] of stock.entries()){
    const z=.689+i*.637;
    shelf(a,b,2.701,z,frame,.569);
    for(const [j,k]of items.entries())bag(a+(j+.5)*(b-a)/items.length,2.913,z,k);
  }
  B(a,2.696,h-.124,b,3.23,h,frame);
  B(a+.133,2.727,h-.159,b-.133,2.811,h-.117,opal);
}
function dior(w,top){
  const h=3.717,c=w*.474;
  const {pier,pane,entry,cap,head}=build(w,top,h,marble,cream,ivory);
  pier(0,1.01);pier(w-1.709,w);
  pane(1.01,c-1.594,2,steel);entry(c,3.188,steel,.265,3.007);pane(c+1.594,w-1.709,2,steel);
  cap(h,marble,4.536);
  cap(4.536,buff,4.882,-.252);
  head('DIOR',c,3.864,2.447,.482,opal);
  head('DIOR',w-.841,1.927,1.174,.272,opal);
  B(0,.004,4.881,w,3.42,5.007,cream);
  B(0,2.862,4.896,w,3.39,top,ivory);
  B(0,.02,top-.269,w,3.36,top,marble);
  B(.12,.479,top-.302,w-.208,.602,top-.232,bright);
  panel(0,w,.134,4.882,top-.228,glazing());
  for(let x=.036;x<w-.04;x+=.129){
    const off=.879+.164*Math.sin(x*1.65);
    B(x,off,5.012,x+.038,off+.14,top-.286,ivory);
  }
  head('DIOR',w*.78,5.436,2.54,.487,ink,-.11);
  // Two distinctly different showcase boxes. Folded silver fans at left,
  // angled lacquer folds and a recessed shoe cabinet in the red box.
  for(const [a,b,m,crease,glint] of [[1.07,c-1.637,slate,steel,ivory],[c+1.64,w-1.76,plum,rosso,rouge]]){
    const x=(a+b)/2,s=m===slate?-1:1;
    B(a,.374,.215,b,2.761,.372,m);
    B(a,2.73,.37,b,2.96,h,m);
    spots(a+.166,b-.167,1.08,h,5);
    for(const t of [a,b-.067]) B(t,.395,.217,t+.067,2.751,h,m);
    const hub=v(x+.37*s,1.732,1.668);
    for(let i=0;i<22;i++){
      const pt=(j,f)=>{ const r=j*Math.PI/11;return v(hub.x+Math.cos(r)*f*(b-a)*.391,2.14+f*(j%2?.343:-.405),hub.z+Math.sin(r)*f*1.253); };
      quad(pt(i,.126),pt(i,1),pt(i+1,1),pt(i+1,.126),i%2?glint:crease);
    }
    plinth(x+s*1.04,1.058,1.129,.724,crease,.73,.371);
    garment(x+s*1.04,1.067,.724,s>0?ink:jean,'dress',1.146);
    if(s>0){
      B(x-1.624,1.653,.657,x-.211,1.811,3.209,plum);
      for(let i=0;i<3;i++){
        const z=1.047+i*.742;
        shelf(x-1.631,x-.194,1.216,z,rosso);
        for(let j=0;j<3;j++)shoe(x-1.367+j*.452,1.39,z,i===1?ivory:camel,i<2?'boot':'heel');
      }
    }else{
      for(let i=0;i<3;i++){
        const u=x+.43+i*.58,z=.69+i*.31;
        plinth(u,1.136,.48,z,steel,.47,.372);bag(u,1.027,z,i+3);
      }
    }
    emitter(v(x,.866,2.894),4.2,46,0xffedc9,2);
  }
  for(const t of [c-1.26,c+1.26]){
    B(t-.078,1.196,.2,t+.078,3.283,h,brass);
    B(t-.034,1.177,.52,t+.034,1.22,h-.406,opal);
  }
  head('DIOR',c,1.65,1.681,.322,brown,3.245);
}
function ferragamo(w,top){
  const c=w*.541,h=3.856;
  const {pier,pane,entry,cap,head}=build(w,top,h,ivory,parchment);
  pier(0,.703);pier(w-.718,w);
  pane(.703,c-1.424,2,brass);entry(c,2.848,brass,.435,2.993);pane(c+1.424,w-.718,2,brass);
  cap(h,ivory,4.586);cap(4.586,buff,4.926,-.253);
  head('FERRAGAMO',c,3.987,3.819,.369,brown);
  // Upper gallery above the continuous exposed aggregate spandrel.
  B(0,.052,4.921,w,3.471,5.044,cream);
  B(0,2.943,4.932,w,3.428,top,parchment);
  B(0,.044,top-.255,w,3.437,top,marble);
  panel(0,w,.098,4.926,top-.242,glazing());
  for(let j=0;j<=5;j++){
    const x=w*j/5;
    B(x-.021,.041,4.926,x+.021,.127,top-.216,steel);
    if(j===5)break;
    const a=x+.154,b=x+w/5-.154;
    B(a,.73,top-.291,b,.811,top-.254,bright);
    shelf(a,b,2.472,5.226,brass);bag(a+.522,2.562,5.226,j+2);shoe(a+1.527,2.717,5.226,rouge,'boot');
  }
  for(const [a,b,s]of [[.79,c-1.537,-1],[c+1.519,w-.831,1]]){
    const x=(a+b)/2;
    spots(a,b,.801,h,4,brass);
    salon(a+.111,b-.113,h-.168,s<0?[[0,4,2],[5,0],[3,1,4],[2,5]]:[[4,2],[3,2,0],[5,3],[1,0]],ivory,satin);
    for(let j=0;j<3;j++){
      const z=.513+j*.292,u=x+s*(.178+j*.242);
      plinth(u,1.18,2.137-j*.494,z,rosso,1.189-j*.227,j===0?.204:z-.292);
      const y=.637+j*.109;
      for(const k of pair) {
        const px=u+k*(.614-j*.152);
        if(j===2||k===s)bag(px,y,z,3+j);
        else shoe(px,y+.063,z,ivory,j?'heel':'low');
      }
    }
    garment(x-s*1.193,1.204,.21,s<0?plum:jean,s<0?'dress':'coat',1.073);
    emitter(v(x,1.12,3.17),4.56,46,0xffdab1,2);
  }
}
function prada(w,top){
  const h=3.822;
  const {pier,pane,entry,cap,head}=build(w,top,h,ink,olive);
  pier(0,.837);pier(w-.82,w);pier(4.339,5.24);pier(8.123,8.644);
  pane(.837,4.339);entry(6.6815,2.883,ink,.908);pane(8.644,w-.82,2);
  cap(h,ink,4.642);cap(4.642,lead,4.946,-.247);
  head('PRADA',6.682,3.992,2.911,.45,bright);
  B(0,.041,4.931,w,3.462,5.012,ink);
  B(0,2.441,4.932,w,3.45,top,onyx);
  B(0,-.092,top-.287,w,3.45,top,ink);
  panel(.047,w-.057,.061,4.946,top-.289,glazing());
  for(const a of [0,4.64,9.38,14.1]){
    B(a,-.073,4.93,a+.638,.706,top,ink);
    if(a>10)break;
    for(let i=0;i<9;i++)B(a+.818+i*.382,.802,5.115,a+.849+i*.382,1.163,top-.386,olive);
    B(a+.771,.346,top-.343,a+4.309,.466,top-.261,lamp);
  }
  for(let i=0;i<12;i++)for(let j=0;j<6;j++)if((i+j)%2) B(4.319+i*.518,.072+j*.513,.201,4.831+i*.518,.579+j*.513,.21,ink);
  for(const x of [1.282,3.822,9.117,13.463])B(x-.072,.498,.259,x+.072,2.881,h,brass);
  lattice(1.37,3.75,.362,h-.141,olive,2.327,.461);
  B(1.349,2.348,.348,3.767,2.462,h,onyx);
  plinth(2.54,1.16,1.861,.642,olive);
  garment(2.275,1.148,.642,ivory,'coat',1.206);bag(3.121,.948,.642,2);
  salon(9.259,13.373,h-.154,[[0,2,5],[3,1],[2,4,0],[5,1]],olive,brass);
  for(const [x,r,z,k] of [[9.867,.484,1.03,2],[10.58,.271,.662,3],[12.809,.54,1.439,0]]){
    rod(v(x,1.117,.204),v(x,1.117,z),r,olive,16);
    rod(v(x,1.117,z),v(x,1.117,z+.037),r+.033,brass,16);
    bag(x,1.044,z+.037,k);
  }
  garment(11.416,1.49,.208,ink,'dress',1.29);
  for(const x of [2.603,11.211]) {
    spots(x-1.011,x+1.012,.849,h,3);
    emitter(v(x,1.254,2.763),4.16,38,0xffedca,2);
  }
}
// Recessed fluted metal frontage at 131 Bloor. Each light stone reveal is a
// chamfered frame made of individual returns, not a rectangular print.
function bvlgari(w,top){
  const h=4.079;
  const {pier,pane,entry,cap,head}=build(w,top,h,brown,parchment);
  pier(0,.736);pier(3.168,3.878);pier(6.282,6.957);pier(9.397,w);
  pane(.736,3.168,1,brass,.374,.673,3.564);
  pane(3.878,6.282,1,brass,.374,.673,3.564);
  entry(8.177,2.44,brass,.68,3.086);
  cap(3.564,brown,5.206);
  for(let x=.163;x<w-.054;x+=.217){
    const over=x>.474&&x<3.441||x>3.646&&x<6.525||x>6.664&&x<9.646,z=over?3.764:.271;
    B(x-.038,-.221,z,x+.038,-.073,5.157,onyx);
    B(x-.029,-.24,z,x+.029,-.221,5.157,brass);
  }
  for(const x of [1.952,5.08,8.177]){
    const p=(u,z,d=-.354)=>v(x+u,d,z);
    const cut=(r,hi)=>[p(-r,.214),p(-r,hi-.32),p(.32-r,hi),p(r-.32,hi),p(r,hi-.32),p(r,.214)];
    const inner=cut(1.178,3.412),outer=cut(1.439,3.743);
    for(let i=1;i<inner.length;i++){
      const a=inner[i-1],b=inner[i];
      quad(a,b,outer[i],outer[i-1],ivory);
      quad(a,a.add(Y.scale(.739)),b.add(Y.scale(.739)),b,cream);
      quad(outer[i-1],outer[i],outer[i].add(Y.scale(.319)),outer[i-1].add(Y.scale(.319)),buff);
      rod(a,b,.031,opal,6);
    }
    spots(x-1.024,x+1.024,.729,3.557,3,brass);
  }
  head('BVLGARI',w*.5,4.046,6.53,.678,opal,-.34);
  for(const x of [1.952,5.08]){
    B(x-1.184,2.151,.249,x+1.184,2.302,3.666,rouge);
    lattice(x-1.098,x+1.098,1.045,3.314,gold,2.094,.513);
    velvet(x,1.046,1.562,.967,brown,x<2?0:1);
    emitter(v(x,1.207,2.76),4.52,47,0xffc88c,2);
  }
  cap(5.192,buff,5.745,-.321);
  B(0,.04,5.687,w,3.524,5.782,marble);
  B(0,3.053,5.767,w,3.41,top,slate);
  B(0,-.045,top-.262,w,3.446,top,cream);
  panel(.021,w-.044,.135,5.739,top-.248,glazing());
  for(let j=0;j<=6;j++)B(w*j/6-.045,-.102,5.733,w*j/6+.045,.37,top-.254,marble);
  for(const [a,b]of [[.14,3.222],[6.883,9.904]])lattice(a,b,5.81,top-.269,ivory,.348,.397);
}
function moncler(w,top){
  const h=3.983;
  const {pier,pane,entry,cap,head}=build(w,top,h,onyx,brown);
  pier(0,1.37);pier(w-1.423,w);
  entry(2.583,2.426,ink,.899,3.132);
  pane(3.796,w-1.423,1,brass,.201,.322,3.614);
  cap(3.614,onyx,5.432);
  for(const x of [.102,1.314,3.813,w-1.376,w-.131]){
    B(x-.046,-.186,.23,x+.046,-.068,x>1&&x<w-1?3.66:5.299,brass);
    B(x-.024,-.207,.23,x+.024,-.178,x>1&&x<w-1?3.66:5.299,satin);
  }
  for(const z of [3.588,5.241]) B(.121,-.219,z,w-.113,-.113,z+.087,brass);
  head('MONCLER',w*.502,4.072,4.41,.625,satin,-.258);
  for(let j=0;j<5;j++){
    const x=3.881+j*.48;
    B(x,1.896,.255,x+.455,2.041,3.622,j%2?gold:opal);
    for(let k=0;k<10;k++){
      const z=.449+k*.319;
      for(const s of pair){
        rod(v(x+.036,1.86,z),v(x+.23,1.86,z+.15*s),.021,brown,4);
        rod(v(x+.23,1.86,z+.15*s),v(x+.416,1.86,z),.021,brown,4);
      }
    }
  }
  plinth(5.042,1.044,2.113,.536,brown);
  garment(4.625,1.032,.536,ink,'down',1.274);
  garment(5.574,1.032,.536,snow,'down',1.013);
  spots(4.011,6.217,.636,3.613,3);
  rail(2.522,3.036,2.237,brass);
  cap(5.429,marble,top);
  for(let i=1;i<6;i++)B(i*w/6-.008,-.116,5.458,i*w/6+.008,-.092,top-.106,ash);
  for(const z of [6.314,7.139])B(.014,-.116,z,w-.022,-.091,z+.023,ash);
  emitter(v(5.17,.978,2.973),4.232,52,0xffd083,2);
}
function cartier(w,top){
  const h=4.293;
  const {pier,pane,entry,cap,head}=build(w,top,h,ivory,rouge);
  pier(0,.623);pier(3.612,4.89);pier(7.452,8.411);pier(w-.639,w);
  entry(6.171,2.562,brass,.803,3.024);
  pane(.623,3.612,1,brass,.118,.88,3.751);
  pane(8.411,w-.639,1,brass,.118,.88,3.751);
  for(const [a,b]of [[.492,3.77],[4.677,7.62],[8.233,w-.484]]){
    B(a,-.096,3.73,b,.219,h,ivory);
    shade(a,b,3.346,.484,.988,rouge);
    for(const x of [a,b]) B(x-.041,-.177,.215,x+.041,.118,3.819,brass);
    if(a<4||a>8){
      const x=(a+b)/2;
      B(a,2.037,.216,b,2.37,h,brown);
      B(a+.267,1.932,.849,b-.267,2.036,3.08,rouge);
      for(let k=0;k<3;k++){
        const hw=.582+k*.239,hz=1.361+k*.272;
        for(const s of pair){
          rod(v(x-s*hw,1.877,2.158),v(x,1.877,2.158+s*hz*.471),.022,brass,6);
          rod(v(x,1.877,2.158+s*hz*.471),v(x+s*hw,1.877,2.158),.022,brass,6);
        }
      }
      velvet(x,1.141,b-a-.936,1.024,ivory,a>8?0:1);
      spots(a+.331,b-.331,.689,3.745,3,brass);
      emitter(v(x,1.23,2.715),4.87,38,0xffc386,2);
    }
  }
  cap(h,ivory,top);
  for(const x of [1.411,3.917,8.425,10.996])
    B(x,-.118,h,x+.011,-.092,top-.064,buff);
  B(.041,-.114,5.873,w-.051,-.096,5.891,buff);
  head('CARTIER',5.995,4.662,4.437,.688,brown,-.191,.222);
}
function ashley(w,top){
  const h=4.021;
  const {pier,pane,entry,cap,head}=build(w,top,h,ink,buff);
  pier(0,.379);pier(w-.662,w);
  entry(1.579,2.4,steel,.522);pane(2.779,w-.662,2,ink,.052);
  cap(h,ink,4.92);
  head('WILLIAM ASHLEY',w*.489,4.254,6.261,.396,snow);
  // Tableware. Vertical plates on rails, flared bowls, stemware and place settings.
  for(let i=0;i<4;i++){
    const z=.776+i*.641;
    shelf(3.072,w-.731,2.624,z,brown,.627);
    for(let j=0;j<10;j++){
      const x=3.357+j*.47,r=[.159,.192,.131,.173][(j+i)%4];
      rod(v(x,2.898,z+r),v(x,2.829,z+r),r,ivory,16);
      rod(v(x,2.836,z+r),v(x,2.814,z+r),r*.84,i%2?brass:jean,16);
      rod(v(x,2.818,z+r),v(x,2.8,z+r),r*.747,snow,16);
    }
  }
  plinth(5.382,1.02,4.356,1.021,ivory,1.172);
  for(let i=0;i<7;i++){
    const x=3.546+i*.602;
    for(let j=0;j<3;j++){
      const z=1.021+j*.038;
      rod(v(x,.821,z),v(x,.821,z+.036),.143,snow,14,.166);
    }
    rod(v(x,.821,1.14),v(x,.821,1.244),.053,i%2?jean:snow,12,.118);
    for(const k of pair){
      const u=x+k*.101;
      rod(v(u,1.312,1.026),v(u,1.312,1.168),.012,brass,6);
      rod(v(u,1.312,1.162),v(u,1.312,1.314),.036,pearl,10,.08);
    }
  }
  for(const x of [3.77,5.342,7.172]){
    for(let j=0;j<6;j++){
      const a=x+.359*Math.cos(j*Math.PI/3),d=1.467+.36*Math.sin(j*Math.PI/3),z=2.58+.235*(j%3);
      rod(v(a,d,h),v(a,d,z),.012,brass,5);
      rod(v(a,d,z),v(a,d,z-.227),.041,opal,7,.102);
    }
    emitter(v(x,1.265,2.536),4.95,41,0xffdfb7,2);
  }
  B(0,.051,4.853,w,3.5,5.026,marble);
  B(0,2.922,5.014,w,3.338,top,parchment);
  B(0,-.054,top-.246,w,3.449,top,marble);
  panel(.093,w-.093,.122,4.92,top-.234,glazing());
  for(let j=0;j<=5;j++)B(j*w/5-.041,-.083,4.907,j*w/5+.041,.243,top-.194,ink);
  for(let j=0;j<5;j++){
    const x=(j+.5)*w/5;
    plinth(x,1.431,1.266,5.97,ivory,.703,5.027);
    rod(v(x,1.431,5.972),v(x,1.431,6.538),.112,jean,14,.373);
    rod(v(x,1.431,6.537),v(x,1.431,6.702),.373,jean,14,.105);
    B(x-.616,.576,top-.291,x+.616,.701,top-.235,lamp);
  }
}
function knitwear(w,top){
  const h=3.689;
  const {pier,pane,entry,cap,head}=build(w,top,h,marble,cream);
  pier(0,.427);pier(w-.413,w);
  pane(.427,4.285,2,brown);entry(5.435,2.3,brown,.653);
  cap(h,marble,top);
  head('BLACK GOAT',w*.49,4.207,4.738,.432,ink);
  for(const z of [5.211,6.051])B(.041,-.116,z,w-.031,-.097,z+.016,ash);
  for(const x of [1.161,2.309,3.437,4.579,5.727])B(x,-.116,5.224,x+.015,-.096,top-.052,ash);
  for(let i=0;i<4;i++){
    const z=.647+i*.562;
    shelf(.579,4.23,2.577,z,oak,.641);
    for(const [j,m]of [blush,cream,pine,jean,plum,camel].entries())folds(.965+j*.537,2.813,z,[m,ivory,m,cream]);
  }
  plinth(1.558,1.166,1.861,.803,buff);
  for(const [i,m]of [cream,jean,plum].entries())folds(.991+i*.544,1.114,.803,[m,m,ivory,m,m]);
  garment(3.27,1.293,.214,camel,'coat',1.2);
  spots(.74,4.103,.634,h,4);
  emitter(v(2.389,.881,2.952),4.32,37,0xffd7ad,2);
}
function escada(w,top){
  const h=4.26;
  const {pier,pane,entry,cap,head}=build(w,top,h,buff,parchment);
  pier(0,.532);pier(w-.517,w);
  entry(1.704,2.344,brass,.223,3.18);
  pane(2.876,w-.517,1,brass,.219);
  cap(h,buff,top);
  head('ESCADA',w*.501,4.649,3.4,.532,brown);
  for(const z of [5.662,6.518,7.412])B(0,-.159,z,w,-.082,z+.048,marble);
  for(const x of [.382,2.769,w-.416])B(x,-.152,.235,x+.076,.129,h+.143,brass);
  for(let j=0;j<27;j++){
    const x=3.065+j*.111,y=1.962+.141*Math.sin(j*.824);
    quad(v(x,y,.222),v(x+.112,1.962+.141*Math.sin((j+1)*.824),.222),v(x+.112,1.962+.141*Math.sin((j+1)*.824),h),v(x,y,h),blush);
  }
  for(const [x,h,m]of [[3.744,.476,plum],[4.702,.844,ivory],[5.582,.337,rouge]]){
    rod(v(x,1.09,.202),v(x,1.09,h),.409,marble,16);
    garment(x,1.089,h,m,'dress',1.111);
  }
  spots(3.019,6.089,.584,h,4,brass);
  emitter(v(4.782,1.154,3.073),4.378,47,0xffdab1,2);
}
function montblanc(w,top){
  const h=3.663;
  const {pier,pane,entry,cap,head}=build(w,top,h,ink,onyx);
  pier(0,.68);pier(w-.641,w);
  pane(.68,4.934,2,steel,.194,.63);
  entry(6.146,2.424,ink,.594);
  cap(h,onyx,top);
  B(.057,-.175,4.742,w-.056,.077,4.807,steel);
  head('MONTBLANC',3.443,3.984,4.796,.435,bright);
  for(let j=0;j<6;j++){
    const center=v(6.458,-.221,4.213);
    rod(center,center.add(v(.141*Math.cos(j*Math.PI/3),0,.141*Math.sin(j*Math.PI/3))),.104,bright,8);
  }
  for(const [x,m]of [[1.941,brown],[3.852,ink]]){
    plinth(x,1.046,1.594,1.073,m,.967);
    B(x-.793,.563,1.071,x+.793,.612,1.136,steel);
    for(let j=0;j<6;j++){
      const u=x-.551+j*.208;
      const a=v(u,.741,1.107),b=v(u,1.046,1.354);
      rod(a,b,.032,j%2?ivory:ink,8);
      rod(b,b.add(v(0,.037,.031)),.037,gold,8);
      rod(b.add(v(0,.033,.033)),b.add(v(0,.185,.154)),.043,m,8);
    }
    panel(x-.798,x+.798,.552,1.136,1.703,glazing(-8));
    B(x-.796,.548,1.702,x+.796,1.527,1.727,glazing(-8));
    for(const s of pair) B(x+s*.791-.017,.539,1.135,x+s*.791+.017,.572,1.739,steel);
    B(x-.747,2.389,.337,x+.747,2.528,3.124,parchment);
    for(let j=0;j<3;j++){
      shelf(x-.732,x+.732,1.907,.775+j*.703,ink);
      bag(x,2.051,.775+j*.703,j===2?1:2);
    }
  }
  spots(.815,4.77,.801,h,4);
  emitter(v(2.788,1.143,2.937),4.51,41,0xffdaac,2);
}
function bonpoint(w,top){
  const h=3.934;
  const {pier,pane,entry,cap,head}=build(w,top,h,cream,ivory);
  pier(0,.377);pier(w-.354,w);
  pane(.377,2.759,1,brown,.147,.564);entry(3.853,2.188,brown,.914);
  pane(4.947,w-.354,1,brown,.147,.564);
  cap(h,cream,top);
  shade(.258,w-.292,3.368,.543,1.033,ivory);
  head('BONPOINT',3.871,4.373,4.055,.475,brown);
  for(const x of [.169,2.663,4.977,w-.211]) B(x-.059,-.211,.187,x+.059,.159,4.046,marble);
  for(const [x,m]of [[1.554,blush],[6.274,jean]]){
    const p=(u,z,d=2.139)=>v(x+u,d,z);
    // Two timber house silhouettes behind children's apparel.
    B(x-1.029,2.139,.215,x+1.029,2.312,2.152,m);
    for(const s of pair){
      quad(p(0,2.149),p(1.028*s,2.149),p(0,2.967),p(0,2.967),m);
      rod(p(1.138*s,2.104,2.047),p(0,3.013,2.047),.073,oak,5);
      rod(p(.981*s,.233,2.047),p(.981*s,2.176,2.047),.046,oak,5);
    }
    plinth(x,1.073,2.072,.797,ivory,.933);
    garment(x-.471,1.095,.797,ivory,'dress',.82);
    garment(x+.16,1.095,.797,m,'tee',.76);
    folds(x+.727,1.025,.797,[m,cream,m]);
    spots(x-.866,x+.866,.712,3.906,3);
    emitter(v(x,1.403,2.621),4.632,38,0xffd9b1,2);
  }
}
function maxmara(w,top){
  const h=4.153,c=w*.575;
  const {pier,pane,entry,cap,head}=build(w,top,h,buff,parchment);
  pier(0,.27);pier(w-.268,w);
  pane(.27,c-1.32,2,brass,.117);entry(c,2.64,brass,.248,3.204);
  pane(c+1.32,w-.268,1,brass,.117);
  cap(h,brown,top);
  head('MAX MARA',c,4.527,4.149,.53,bright);
  for(const [x,w]of [[2.861,4.854],[10.09,3.262]]){
    for(let j=0;j<7;j++){
      const u=x+(j-3)*w/7;
      B(u-.036,2.284,.208,u+.036,3.154,h,brass);
      B(u-.143,2.658,.358,u+.143,2.749,h-.341,camel);
    }
    for(const z of [.768,1.468,2.152,2.812,3.536])B(x-w/2,2.269,z,x+w/2,2.358,z+.054,brass);
    spots(x-w*.44,x+w*.44,.784,h,4,brass);
    emitter(v(x,1.149,3.069),5.24,43,0xffdbac,2);
  }
  plinth(2.769,1.143,4.376,.407,marble,1.174);
  for(const [x,m,s]of [[1.436,cream,1.206],[2.702,camel,1.42],[4.058,brown,1.152]])garment(x,1.135,.407,m,'coat',s);
  hanging(10.084,1.424,2.807,2.646,brass);
  for(const [i,m]of [camel,ivory,blush].entries())garment(9.274+i*.812,1.426,.626,m,'dress',1.202,false);
}
function lobby(w,top){
  const blackstone=new M(0x242629,.371);
  const {pier,pane,entry,cap,head}=build(w,top,4.383,blackstone,ash);
  if(w<7){
    pier(0,1.074);pier(w-.902,w);
    pane(1.074,1.973,1,steel,.184);entry(3.175,2.404,ink,1.038,3.157);pane(4.377,w-.902,1,steel,.184);
    cap(4.383,blackstone,top);
    head('151',3.187,4.692,1.437,.716,bright);
    B(1.023,-1.421,3.528,w-.882,.305,3.827,ink);
    B(1.183,-1.331,3.482,w-1.025,-1.175,3.557,bright);
    B(1.312,2.241,.206,1.861,3.159,1.411,brown);
    B(1.243,2.147,1.407,1.923,3.194,1.505,marble);
    B(4.691,2.116,.216,5.787,2.285,2.745,ink);
    for(let k=0;k<12;k++)B(4.774,2.061,.581+k*.153,5.67,2.118,.611+k*.153,steel);
  }else{
    pier(0,.741);pier(w-.765,w);
    pane(.741,7.793,3,steel);entry(9.026,2.466,brass,.578);
    entry(11.542,2.466,brass,.578);pane(12.775,w-.765,2,steel);
    cap(4.383,slate,top);
    B(6.819,-1.71,3.364,13.692,.069,3.884,lead);
    head('144 BLOOR',10.237,3.477,2.894,.253,bright,-1.779);
    for(const x of [7.369,9.594,10.853,13.141])rod(v(x,-.072,4.615),v(x,-1.643,3.849),.026,steel,7);
    for(let j=0;j<26;j++)B(j*.688,-.163,4.483,j*.688+.045,-.075,top-.163,steel);
    plinth(5.061,2.223,4.076,1.203,oak,.882);
    for(let j=0;j<25;j++)B(3.156+j*.158,1.732,.252,3.214+j*.158,1.818,1.173,brass);
    shelf(2.941,7.186,1.732,1.273,cream,1.011);
    for(const x of [3.643,5.366]){
      B(x-.211,2.197,1.274,x+.211,2.336,1.663,ink);
      B(x-.256,2.159,1.364,x+.256,2.226,1.693,slate);
    }
    for(const x of [13.826,15.749]){
      plinth(x,1.729,1.647,.643,slate,.881);
      B(x-.827,1.928,.626,x+.827,2.207,1.123,slate);
    }
    spots(1.287,7.021,.97,4.381,6);
    spots(13.187,17.013,1.266,4.381,4);
  }
}
function gucci(w,top){
  const h=3.853,c=w*.487;
  const {pier,pane,entry,cap,head}=build(w,top,h,ivory,oak);
  pier(0,1.786);pier(w-1.465,w);
  pane(1.786,c-1.37,1,ink,.124);
  entry(c,2.74,ink,.582,3.502);
  pane(c+1.37,w-1.465,2,ink,.124);
  cap();
  for(const [a,b]of [[.041,1.771],[w-1.441,w-.048]])veining(a,b,.29,h,ash);
  veining(.044,w-.039,h,top-.123,ash);
  for(const x of [.056,w-.111])B(x,-.199,.21,x+.058,.023,top,ink);
  for(const x of [1.786,c-1.37,c+1.37,w-1.465])B(x-.092,-.252,.209,x+.092,.174,h,ink);
  for(const x of [c-.113,c+.113])rod(v(x,.261,.773),v(x,.261,2.16),.049,ivory,8);
  head('GUCCI',c,4.276,4.429,.804,gold,-.249);
  head('GUCCI',.906,1.886,1.328,.229,gold,-.242);
  salon(1.986,6.341,h-.221,[[0,4,3],[2,1,4],[4,0],[3,5]],oak,brass);
  salon(9.631,14.57,h-.249,[[4,1],[5,0,1],[2,3],[1,5]],oak,brass);
  for(let j=0;j<12;j++){
    const x=1.954+j*.379;
    rod(v(x,.243,.207),v(x+.184,.543,.207),.021,ink,4);
    rod(v(x+.184,.543,.207),v(x+.375,.243,.207),.021,ink,4);
  }
  plinth(4.168,1.268,3.731,.938,onyx,1.209);
  shelf(2.224,6.103,.641,1.036,brown,1.271);
  for(const [i,k]of [2,3,0,5].entries())bag(2.829+i*.892,1.172,1.037,k);
  for(const [x,m,c]of [[10.816,plum,'dress'],[12.067,ink,'coat'],[13.357,cream,'shirt']])garment(x,1.368,.21,m,c,1.302);
  for(const x of [4.211,12.268]){
    spots(x-2.123,x+2.104,.572,h,5,ink);
    emitter(v(x,1.363,2.868),4.964,48,0xffc887,2);
  }
}
function faloni(w,top){
  const h=4.859;
  const {pier,pane,entry,cap,head}=build(w,top,h,ivory,parchment);
  pier(0,.464);pier(2.857,3.234);pier(5.761,6.173);pier(w-.436,w);
  pane(.464,2.857,1,brass,.294,.487);entry(4.4975,2.527,brass,1.249,2.952);
  pane(6.173,w-.436,1,brass,.294,.487);
  cap();
  B(3.218,-.195,3.284,5.78,1.253,h,cream);
  B(3.203,-.229,3.308,5.789,1.219,3.437,brass);
  head('LUCA FALONI',4.497,3.892,2.224,.238,brown,-.264);
  for(const [x,m]of [[1.674,jean],[7.336,camel]]){
    B(x-1.178,2.927,.245,x+1.174,3.083,h,oak);
    for(let i=0;i<4;i++){
      const z=.724+i*.532;
      shelf(x-1.124,x+1.125,2.346,z,brown,.624);
      for(const [j,k]of [cream,m,ivory,jean].entries())folds(x-.774+j*.514,2.594,z,[k,ivory,k,k]);
    }
    for(const k of pair) B(x+k*1.08-.035,2.295,.216,x+k*1.08+.035,3.001,3.027,oak);
    garment(x-.322,1.541,.208,m,'shirt',1.31);
    plinth(x+.515,1.177,.673,.811,oak);
    folds(x+.496,1.154,.811,[m,ivory,m,cream,m]);
    spots(x-1.049,x+1.027,.761,h,4,brass);
    emitter(v(x,1.309,3.041),5.177,44,0xffddb1,2);
  }
}
function lafayette(w,top){
  const h=4.313;
  const {pier,pane,entry,cap,head}=build(w,top,h,ivory,marble);
  pier(0,.729);pier(w-.623,w);
  pane(.729,5.926,2,brass,.135);entry(7.096,2.34,brass,.419,3.205);
  cap(h,ivory);
  for(let i=0;i<6;i++)for(const x of [.062+i*.108,w-.593+i*.094])B(x,-.164,.319,x+.041,-.078,h,satin);
  head('LAFAYETTE',3.196,4.663,4.027,.366,ink);
  for(const [x,m,s]of [[1.613,buff,1.175],[2.808,cream,1.412],[3.92,blush,1.187]]){
    rod(v(x,1.207,.203),v(x,1.207,.497),.517,marble,12);
    garment(x,1.206,.497,m,'dress',s);
    for(const t of pair) rod(v(x+.392*t,2.038,.205),v(x+.392*t,2.038,3.466),.022,satin,6);
    rod(v(x-.392,2.038,3.466),v(x+.392,2.038,3.466),.022,satin,6);
  }
  plinth(5.056,1.179,.988,1.015,parchment);bag(5.058,1.076,1.015,1);
  rail(3.548,2.894,4.133,brass);
  spots(1.014,5.666,.729,h,5);
  emitter(v(3.061,1.307,3.114),5.42,48,0xffdaaf,2);
}
function wang(w,top){
  const h=4.892;
  const {pier,pane,entry,cap,head}=build(w,top,h,steel,slate,ash);
  pier(0,.317);pier(w-.347,w);
  entry(1.564,2.494,ink,.758,3.213);
  pane(2.811,w-.347,2,steel,.131);
  cap(h,steel);
  head('ALEXANDER WANG',4.856,5.331,4.721,.337,ink);
  for(const z of [.625,1.346,2.121,2.879,3.728]){
    B(3.136,2.334,z,7.139,3.142,z+.105,steel);
    B(3.223,2.319,z+.018,7.108,2.361,z+.054,bright);
    if(z<3)for(let i=0;i<5;i++)shoe(3.563+i*.772,2.636,z+.106,i%2?ink:ivory,'sport');
  }
  for(const [x,m,h]of [[3.683,ink,.462],[4.919,ivory,.684],[6.539,ink,1.034]]){
    plinth(x,1.12,1.152,h,onyx,.872);
    if(x<6)garment(x,1.081,h,m,'tee',1.182);
    else {shoe(x-.276,1.056,h,ivory,'boot');shoe(x+.242,1.169,h,ink,'boot');}
  }
  spots(3.031,7.271,.766,h,5);
  emitter(v(5.013,.997,2.99),4.96,51,0xfef3eb,2);
}
function saintLaurent(w,top){
  const h=4.239;
  const {pier,pane,entry,cap,head}=build(w,top,h,ivory,onyx);
  pier(0,1.12);pier(3.942,4.642);pier(w-1.233,w);
  pane(1.12,3.942,1,ink,.158);
  entry(5.873,2.462,ink,.271,3.53);
  pane(7.104,w-1.233,1,ink,.158);
  cap(h,ink);
  head('SAINT LAURENT',5.893,4.753,5.373,.477,bright);
  for(const [a,b]of [[.034,1.102],[3.964,4.625],[w-1.208,w-.032]])veining(a,b,.272,h,ash);
  for(const [a,b]of [[1.15,3.905],[7.159,10.641]]){
    const x=(a+b)/2;
    B(a,2.312,.202,b,2.618,h,marble);
    B(a+.116,2.277,.309,b-.137,2.347,h-.316,ivory);
    for(const s of pair)B(x+(b-a)*.418*s-.033,2.189,.441,x+(b-a)*.418*s+.033,2.291,h-.265,opal);
    spots(a+.114,b-.116,.602,h,3);
    emitter(v(x,1.069,2.827),4.638,44,0xffe7cb,2);
  }
  plinth(2.476,1.135,2.119,.433,onyx);
  garment(2.485,1.129,.433,ink,'coat',1.313);
  for(const [x,z]of [[7.908,.962],[8.93,1.439],[9.906,.761]]){
    plinth(x,1.32,.851,z,marble,.811);
    if(x>9)shoe(x,1.244,z,ink,'boot');else bag(x,1.177,z,x>8?2:0);
  }
}
function eleventy(w,top){
  const h=4.632;
  const {pier,pane,entry,cap,head}=build(w,top,h,marble,cream);
  pier(0,.742);pier(4.982,5.624);pier(8.272,8.987);pier(w-.796,w);
  pane(.742,4.982,2,brown,.257);entry(6.948,2.648,brown,.673,3.422);pane(8.987,w-.796,1,brown,.257);
  cap(h,marble);
  head('ELEVENTY',6.93,5.078,3.673,.451,brown);
  for(const a of [.117,5.066,8.377,w-.689])for(let j=0;j<5;j++)B(a+.103*j,-.222,.298,a+.103*j+.051,-.083,h,satin);
  rail(2.799,2.704,3.442,brass);
  for(const [x,m]of [[1.729,cream],[2.718,jean],[3.728,camel]]) garment(x,1.181,.215,m,x<2?'shirt':'coat',1.121);
  plinth(10.786,1.404,2.79,.879,buff,.876);
  for(const [j,m]of [ivory,camel,jean,brown].entries())folds(9.779+j*.653,1.312,.879,[m,m,ivory,m]);
  for(let j=0;j<3;j++){
    shelf(9.232,12.277,2.56,1.157+j*.573,oak,.654);
    for(let k=0;k<5;k++)shoe(9.597+k*.586,2.809,1.157+j*.573,j===1?brown:cream,k===0?'boot':'low');
  }
  for(const x of [2.909,10.715]){
    spots(x-1.441,x+1.44,.714,h,4);
    emitter(v(x,1.307,3.344),5.137,48,0xffdfb4,2);
  }
}
function tiffany(w,top){
  const h=4.582;
  const {pier,pane,entry,cap,head}=build(w,top,h,aqua,cream);
  pier(0,1.281);pier(3.778,4.539);pier(7.161,7.932);pier(w-1.247,w);
  entry(5.85,2.622,steel,.762,3.348);
  pane(1.281,3.778,1,steel,.216,.817,3.814);
  pane(7.932,w-1.247,1,steel,.216,.817,3.814);
  for(const [a,b]of [[1.281,3.778],[7.932,w-1.247]]){
    B(a,-.096,3.813,b,.223,h,aqua);
    const x=(a+b)/2;
    B(a,1.985,.282,b,2.074,h,aqua);
    for(let i=0;i<10;i++){
      const r=i*.091+.368;
      for(let j=0;j<16;j++){
        const p=t=>v(x+r*Math.cos(t*Math.PI/8),1.911,2.121+r*Math.sin(t*Math.PI/8));
        rod(p(j),p(j+1),.012,i%2?steel:ivory,4);
      }
    }
    velvet(x,1.166,1.938,1.071,ivory,a<2?1:2);
    spots(a+.117,b-.122,.688,3.798,3,steel);
    emitter(v(x,1.108,2.794),4.17,47,0xffefea,2);
  }
  cap(h,aqua,top);
  for(let i=0;i<52;i++){
    const x=.071+i*.224;
    const z=x<1.221||x>w-1.183?.261:4.615;
    B(x,-.158,z,x+.072,-.086,top-.172,pearl);
    B(x+.073,-.138,z,x+.081,-.078,top-.172,steel);
  }
  B(.712,-.221,5.438,w-.739,-.092,6.934,aqua);
  head('TIFFANY',5.841,5.841,5.288,.667,ink,-.282);
  B(4.212,-1.283,3.782,7.518,.089,3.982,steel);
  B(4.289,-1.208,3.741,7.459,-.946,3.809,opal);
}
function vuitton(w,top){
  const h=4.228,side=w>20;
  const {pier,pane,entry,cap,head}=build(w,top,h,ivory,oak,marble,side?2:1);
  const a=side?3.776:.142;
  pier(0,a);pier(w-(side?.13:1.047),w);
  const c=side?10.429:8.298;
  pane(a,c-1.456,2,ink,.179);pane(c+1.456,w-(side?.13:1.047),side?3:2,ink,.179);
  if(side)pane(c-1.456,c+1.456,1,ink,.179);
  else entry(c,2.912,ink,.86,3.296);
  const ranges=side?[[a,8.946],[9.016,11.834],[11.964,16.318],[16.412,18.679]]:[[a,6.786],[9.889,15.594]];
  for(const [i,[l,r]]of ranges.entries()){
    const x=(l+r)/2;
    B(l,2.617,.193,r,2.829,h,buff);
    lattice(l+.062,r-.062,.375,h-.104,ivory,2.526,.483);
    for(const u of [l,r-.04])if(side||u>.4)B(u,.318,.21,u+.036,2.726,h,brass);
    if((i+Number(side))%2===0){
      for(const [j,z]of [.582,1.116,1.553].entries()){
        const u=x+(j-1)*(r-l)*.268;
        plinth(u,1.315,(r-l)*.25,z,brown,1.027);
        for(const d of pair)B(u+d*(r-l)*.097-.024,.784,.216,u+d*(r-l)*.097+.024,.871,z,gold);
        B(u-(r-l)*.123,.776,z-.124,u+(r-l)*.123,.837,z-.046,brass);
        bag(u,1.225,z,[0,3,1][j]);
      }
    }else{
      garment(x-.553,1.204,.204,i===0?ivory:camel,'dress',1.322);
      plinth(x+.622,1.256,.881,1.162,parchment);
      bag(x+.651,1.107,1.162,1);
    }
    spots(l+.173,r-.193,.893,h,4);
    emitter(v(x,1.312,3.358),5.452,45,0xffd4a2,2);
  }
  cap(h,ink,4.618,-.276);
  B(0,.038,4.617,w,3.463,4.717,oak);
  B(0,2.832,4.717,w,3.353,top,brown);
  B(0,.028,top-.758,w,3.462,top,ivory);
  panel(.039,w-.031,.133,4.618,top-.747,glazing());
  const n=side?7:5;
  for(let j=0;j<n;j++){
    const l=j*w/n,r=l+w/n,x=(l+r)/2;
    B(l-.034,-.097,4.616,l+.033,.154,top-.743,brass);
    if(side?j<n-1:j>0){
      // Translucent ceramic scrim. Preserve an open glazed corner on both axes.
      for(let k=0;k<15;k++)B(l+.037,.251,4.772+k*.182,r-.036,.292,4.866+k*.182,ivory);
      for(let k=0;k<13;k++)B(l+.111+k*(r-l)/13,.227,4.796,l+.145+k*(r-l)/13,.289,top-.778,marble);
    }
    B(l+.091,.774,top-.829,r-.093,.928,top-.754,bright);
    if(side&&j===n-1)continue;
    if(j%2) {
      plinth(x,1.563,2.49,5.399,camel,.996,4.718);
      for(const s of pair)garment(x+s*.612,1.54,5.4,s<0?ivory:ink,'coat',1.086);
    }else salonUpper(x);
  }
  B(side?.169:-1.08,-1.061,3.617,side?w-.112:13.595,.16,4.145,ink);
  if(!side){
    for(const z of [.295,3.423,4.729,7.508]){
      B(-.082,-.081,z,3.251,.046,z+.071,steel);
      B(-.081,-.067,z,.042,3.196,z+.072,steel);
    }
    B(-.097,-.097,.222,.118,.212,7.535,ink);
    head('LV',.617,3.733,.497,.274,bright,-1.116);
  }
  head('LOUIS VUITTON',side?w/2:8.312,3.723,6.071,.29,bright,-1.107);
  head('LOUIS VUITTON',w*.5,7.723,6.632,.42,ink,-.292);
  function salonUpper(x){
    for(let k=0;k<3;k++){
      const z=5.126+k*.71;
      shelf(x-1.239,x+1.239,1.394,z,brass,.683);
      for(const d of pair)bag(x+d*.557,1.57,z,k+1+d);
    }
  }
}
const premises={
  '151 BLOOR':lobby, MONTBLANC:montblanc, BONPOINT:bonpoint,'MAX MARA':maxmara,
  BVLGARI:bvlgari, MONCLER:moncler, ESCADA:escada,'WILLIAM ASHLEY':ashley,
  'BLACK GOAT':knitwear,CARTIER:cartier,PRADA:prada,FERRAGAMO:ferragamo,DIOR:dior,
  'LOUIS VUITTON':vuitton,TIFFANY:tiffany,'144 BLOOR':lobby,LAFAYETTE:lafayette,
  'LUCA FALONI':faloni,GUCCI:gucci,'ALEXANDER WANG':wang,'SAINT LAURENT':saintLaurent,ELEVENTY:eleventy,
};
export function boutique(w,name,top){
  premises[name](w,top);
}
