// 1926 rink. March 30 walkthrough, #53 1758–1798 and #54 1–10.
// Each arcade has a high triplet above the arched light. Four of the
// openings towards Philosopher’s Walk have been bricked up at the bottom.
import { M, v, Z, pair, B, quad, tri, rod, place, panel, emitter } from './detail.js';
import { faceBrick, boardForm } from '../../../../engine/materials/masonry.js';
import { fit } from '../quad/core/fittings.js';
import { boxSection } from '../quad/core/sport.js';
export const pressed=new M(0x884234,faceBrick), backBond=new M(0x653a32,faceBrick),
  clear=new M(0xa8bfc3,-7), glass=new M(0xc1d4d6,-6), painted=new M(0x342e2b,.36),
  black=new M(0x232729,.37), iron=new M(0x444444,.42), galv=new M(0x878a87,.46),
  pale=new M(0xc4b19c,.0212), ochre=new M(0xa58a73,.0212), cast=new M(0x978d82,boardForm),
  shade=new M(0x3d3939,.0214), porcelain=new M(0xdfdcd2,.42), lamp=new M(0xfff4e1,1.41);
const fill=new M(0x764139,faceBrick), joint=new M(0x6a443a,.0212), header=new M(0x914739,.0212),
  rim=new M(0x83392f,.0212), inner=new M(0x532c24,.0212), pane=new M(0x71878a,-7),
  deck=new M(0x322a27,.0229);
const spring=4.061,r=1.128,sill=1.174,lintel=2.438,base=6.986,head=8.372;
const A=(f,d,y)=>v(Math.cos(f)*d,y,spring+Math.sin(f)*d);
const rad=Math.PI/32;
export function elevation(a,b,run){
  const o=v(...a),d=v(...b).sub(o),u=d.unit(),angle=Math.atan2(d.y,d.x);
  const at=(make,x,z=0,scale=1,h=1,dist=62)=>{
    fit(make,o.add(u.scale(x)).add(Z.scale(z)),angle,scale,h,dist);
  };
  place(o,u,()=>run(d.len(),at));
}
// Two recessed brick rings with splayed mortar beds, not a semicircular
// frame standing proud of a solid wall. The tie course runs onto the jamb.
function archivolt(fine){
  const n=fine?43:16;
  for(const [a,b,d,m] of [[r,r+.127,.051,rim],[r+.133,r+.247,.093,header]]){
    for(let i=0;i<n;i++){
      const s=Math.PI*i/n,t=Math.PI*(i+1)/n,edge=fine?.0036:0;
      const p=A(s+edge,a,-d),q=A(s+edge,b,-d),e=A(t-edge,b,-d),k=A(t-edge,a,-d);
      quad(p,q,e,k,m);
      quad(k,A(t-edge,a,.001),A(s+edge,a,.001),p,inner);
      quad(q,A(s+edge,b,.003),A(t-edge,b,.003),e,m);
      if(fine)quad(q,p,A(s+edge,a,.001),A(s+edge,b,.001),m);
    }
  }
}
// Main steelwork is dark. The small panes in the fixed upper fan follow
// the circular head all the way to its springing. No overlap on the glass.
function fanlight(fine) {
  const n=fine?24:12;
  for(let i=0;i<n;i++){
    const a=i*Math.PI/n,b=(i+1)*Math.PI/n;
    const q=A(a,r-.051,.131),p=A(b,r-.051,.131);
    if(fine)boxSection(q,p,.087,.083,painted);
    else quad(A(a,r-.093,.132),A(a,r,.132),A(b,r,.132),A(b,r-.093,.132),painted);
  }
  for(const i of [-2,-1,0,1,2]){
    const x=i*.355;
    const high=spring+Math.sqrt((r-.064)**2-x*x);
    if(i===0||fine)B(x-.021,.141,spring,x+.021,.191,high,painted);
  }
  for(const d of [.327,.673]){
    const w=Math.sqrt((r-.075)**2-d*d);
    B(-w,.129,spring+d-.017,w,.208,spring+d+.019,painted);
  }
  for(const s of pair){
    const x=s*.522;
    B(x-.046,.089,spring,x+.046,.193,spring+.659,painted);
    if(fine)boxSection(v(x,.135,spring+.623),v(x*.607,.135,spring+.983),.069,.082,painted);
  }
}
function steelSash(fine){
  // The shutter has three lites, with the centre wider. Sixteen thin
  // guards sit on welded rails outside the iron angle frame.
  for(const x of [-1.087,-.522,.522,1.087]){
    B(x-.039,.091,0,x+.039,.216,1,painted);
    if(fine)B(x-.011,.075,0,x+.008,.091,1,iron);
  }
  for(const h of [0,.5,1])B(-r,.085,h-.011,r,.205,h+.012,painted);
  if(!fine)return;
  for(let j=1;j<8;j++)if(j!==4)B(-r,.14,j/8-.004,r,.195,j/8+.004,black);
  for(const x of [-.782,-.256,0,.256,.782])B(x-.012,.145,0,x+.012,.19,1,black);
  for(const z of [.072,.313,.687,.933])B(-r,.032,z-.005,r,.061,z+.005,painted);
  for(let i=0;i<16;i++){
    const x=-1.035+i*.138;
    B(x-.006,.023,.047,x+.006,.043,.956,black);
  }
}
function upperLight(fine){
  for(const s of pair){
    B(s*.377-.029,.047,-.016,s*.377+.029,.167,head-base+.011,painted);
    B(-.401,.044,s<0?-.014:head-base-.042,.401,.157,s<0?.053:head-base+.006,painted);
  }
  B(-.413,.082,.941,.413,.161,.984,painted);
  if(!fine)return;
  B(-.016,.097,0,.016,.151,head-base,painted);
  for(const h of [.336,.638,1.167])B(-.41,.103,h-.009,.41,.152,h+.011,painted);
  B(-.377,.009,head-base-.022,.377,.057,head-base+.021,iron);
}
function grille(fine){
  B(-.419,-.039,-.061,.419,.031,head-base+.059,galv);
  panel(-.36,.36,-.041,0,head-base,black);
  const n=fine?11:6;
  for(let j=0;j<n;j++){
    const h=(j+.2)*(head-base)/n;
    const p=v(-.369,-.121,h),q=v(.369,-.121,h);
    quad(p,q,q.add(v(0,.08,.068)),p.add(v(0,.08,.068)),galv);
    if(fine)B(-.37,-.13,h-.021,.37,-.11,h+.01,galv);
  }
}
function teeth(fine){
  const n=fine?24:12;
  for(let j=0;j<n;j++){
    const x=(j+.5)*4/n-2;
    if(fine){
      B(x-.046,-.098,0,x+.046,.006,.136,rim);
      B(x-.058,-.135,.097,x+.058,.009,.176,header);
    }
    else panel(x-.079,x+.079,-.106,0,.164,rim);
  }
}
function wythe(x,width,vent,at,zTop=8.94){
  const l=x-width/2,u=x+width/2;
  panel(l,u,0,5.963,base,pressed);
  B(l+.083,-.108,6.291,u-.083,.032,6.349,header);
  B(l+.13,-.069,6.341,u-.13,.009,6.437,backBond);
  B(l+.084,-.122,6.433,u-.084,.009,6.498,rim);
  B(l+.163,-.032,6.498,u-.163,.003,6.688,joint);
  at(teeth,x,6.494,(width-.412)/4);
  B(l+.054,-.156,6.673,u-.054,.022,6.737,header);
  B(l+.066,-.104,6.737,u-.066,.006,6.853,pressed);
  B(l+.029,-.137,6.855,u-.029,.22,base,ochre);
  B(l+.021,-.168,base-.036,u-.021,.293,base+.006,pale);
  panel(l,u,0,head,zTop,pressed);
  B(l+.157,-.087,head+.033,u-.157,.014,head+.208,backBond);
  let a=l;
  for(const d of [-1,0,1]){
    const c=x+d*1.191;
    panel(a,c-.404,0,base,head,pressed);
    slot(c,vent&&d===0,at);
    a=c+.404;
  }
  panel(a,u,0,base,head,pressed);
}
function slot(c,vents,at){
  for(const s of pair){
    let x=c+s*.404;
    B(Math.min(x,x+s*.061),0,base,Math.max(x,x+s*.061),.761,head,backBond);
  }
  B(c-.404,.006,head,c+.404,.876,head+.048,joint);
  panel(c-.403,c+.403,.824,base,head,deck);
  if(!vents){
    panel(c-.406,c+.406,.176,base,head,clear);
    B(c-.389,.702,base+.099,c+.39,.816,base+.176,shade);
  }
  at(vents?grille:upperLight,c,base);
}
function oldThreshold(c){
  // Infill seen in the adjacent pair and in the two doors at the ends.
  B(c-r,.028,.061,c+r,.673,lintel,fill);
  B(c-r-.034,-.047,lintel-.223,c+r+.033,.204,lintel-.082,header);
  B(c-r-.078,-.113,lintel-.109,c+r+.079,.228,lintel,pale);
  for(const s of pair){
    const x=c+s*(r+.126);
    B(x-.122,-.128,.147,x+.124,.032,lintel-.164,pressed);
    B(x-.165,-.152,1.222,x+.165,.037,1.399,ochre);
    for(const z of [.412,1.954])B(x-.069,-.139,z,x+.069,-.118,z+.102,iron);
  }
  B(c-.317,-.238,5.596,c+.317,.039,5.794,iron);
  B(c-.239,-.266,5.605,c+.239,-.231,5.724,lamp);
  B(c-.257,-.244,5.688,c+.257,-.07,5.767,galv);
  emitter(v(c,-.36,5.57),6.25,8.2,0xffecd5,2);
}
function arcade(c,width,blocked,at){
  const low=blocked?lintel:sill;
  const l=c-r,b=c+r;
  panel(c-width/2,l,0,.058,5.963,pressed);
  panel(b,c+width/2,0,.058,5.963,pressed);
  if(blocked)oldThreshold(c);
  else panel(l,b,0,.017,sill,pressed);
  // Structural reveals. The recess continues through the inner wall to
  // the dark inner bleacher soffit. Individual old sash and fan fit here.
  for(const s of pair){
    const x=c+s*r;
    B(Math.min(x,x+s*.084),0,blocked?.064:sill,Math.max(x,x+s*.084),.611,spring,backBond);
    B(Math.min(x,x+s*.133),-.053,low,Math.max(x,x+s*.133),.042,spring,rim);
    B(Math.min(x+s*.128,x+s*.254),-.091,low,Math.max(x+s*.128,x+s*.254),.032,spring,pressed);
  }
  B(l,.001,low-.08,b,.654,low,ochre);
  B(l-.032,.572,low-.056,b+.03,.609,spring+r+.077,deck);
  panel(l,b,.226,low,spring,pane);
  for(let j=0;j<32;j++){
    const p=(k,d)=>A(k*rad,r,d).add(v(c,0,0)),a=p(j,0),u=p(j+1,0);
    quad(u,a,v(a.x,0,5.963),v(u.x,0,5.963),pressed);
    quad(a,u,p(j+1,.575),p(j,.575),inner);
    tri(v(c,.226,spring),p(j,.226),p(j+1,.226),pane);
  }
  at(archivolt,c);
  at(fanlight,c);
  at(steelSash,c,low,1,spring-low);
  for(const s of pair){
    const x=c+s*(r+.26+(blocked?.304:.048));
    B(x-.137,-.084,sill-.014,x+.137,.007,sill+.231,pale);
    if(blocked)B(x-.112,-.087,lintel-.377,x+.112,.017,lintel-.138,pale);
  }
  for(const s of (blocked?pair:[0])){
    const x0=s>0?b+.24:c-width/2+.173,x1=s<0?l-.24:c+width/2-.173;
    B(x0,-.13,sill-.098,x1,.042,sill,ochre);
    B(x0,-.153,sill-.029,x1,.046,sill+.011,pale);
  }
}
function corner(c,w,vent,at){
  const a=c-w/2,b=c+w/2;
  panel(a,b,0,.021,2.078,pressed);
  B(a+.278,-.071,1.102,b-.278,.006,1.173,backBond);
  for(const d of pair){
    const x=c+d*(w*.5-.401);
    B(x-.106,-.087,1.073,x+.106,.043,1.32,pale);
    B(x-.111,-.084,8.338,x+.111,.019,8.581,ochre);
  }
  for(const [j,k] of [[a,c-.525],[c+.525,b]])panel(j,k,0,2.078,4.261,pressed);
  B(c-.61,-.183,1.942,c+.61,.293,2.074,pale);
  panel(c-.525,c+.525,.287,2.068,4.268,pane);
  B(c-.587,.852,2.068,c+.584,.902,4.268,deck);
  for(const s of pair){
    const x=c+s*.514;
    B(x-.039,.001,2.071,x+.039,.883,4.265,backBond);
    B(x-.055,.174,2.077,x+.054,.293,4.251,painted);
    B(c+s*.17-.02,.187,2.077,c+s*.17+.021,.286,4.251,black);
  }
  for(let j=0;j<8;j++)B(c-.501,.132,2.046+j*.313,c+.501,.203,2.092+j*.313,painted);
  B(c-.612,-.078,4.254,c+.608,.911,4.48,backBond);
  panel(a,b,0,4.261,base,pressed);
  panel(a,b,0,head,8.94,pressed);
  panel(c-.191,c+.191,0,base,head,pressed);
  panel(a,c-.999,0,base,head,pressed);
  panel(c+.999,b,0,base,head,pressed);
  for(const s of pair){
    const x=c+s*.595;
    slot(x,vent,at);
    B(x-.462,-.108,base-.127,x+.462,.087,base,ochre);
  }
  B(a+.277,-.074,8.419,b-.277,.013,8.535,rim);
}
function pier(x,drain=false) {
  B(x-.228,-.088,.093,x+.228,.102,8.862,pressed);
  B(x-.18,-.129,.136,x+.18,-.059,8.789,pressed);
  B(x-.243,-.166,8.556,x+.243,.067,8.823,backBond);
  if(!drain)return;
  const d=x+.237;
  rod(v(d,-.213,.297),v(d,-.213,8.597),.079,painted,9);
  rod(v(d,-.213,8.58),v(d,-.372,8.987),.077,iron,9);
  for(const z of [.715,2.351,4.484,6.54,8.377]){
    rod(v(d,-.213,z),v(d,-.213,z+.075),.091,black,8);
    B(d-.12,-.232,z+.011,d+.12,.032,z+.069,iron);
  }
  rod(v(d,-.211,.332),v(d,-.405,.177),.079,painted,8);
}
export function corona(l,r){
  B(l,-.157,8.711,r,.18,8.818,rim);
  B(l,-.207,8.808,r,.267,8.867,backBond);
  B(l,-.299,8.867,r,.33,8.933,iron);
  B(l,-.31,8.929,r,.376,9.048,painted);
  B(l,-.325,9.038,r,.259,9.062,galv);
}
export function arcadeWall(a,b,west=false,entrance){
  elevation(a,b,(length,at)=>{
    const w=length/16;
    B(0,-.049,-.439,length,.521,.18,cast);
    for(let j=0;j<16;j++){
      const c=(j+.5)*w;
      if(!j||j===15)corner(c,w,!west&&j===0,at);
      else{
        wythe(c,w,false,at);
        if(west&&(j===7||j===8)){
          panel(c-w/2,c+w/2,0,3.772,5.963,pressed);
        }else arcade(c,w,[1,7,8,14].includes(j),at);
      }
      if(j&&(j!==8||!west))pier(j*w,west?[3,11].includes(j):[5,9,13].includes(j));
    }
    if(west)entrance(length/2,w);
    corona(0,length);
  });
}
// The historic short elevations sit behind the two lower service blocks.
// Only the three eastern bays still have fully exposed lower windows.
export function shortWall(a,b,north=false){
  elevation(a,b,(length,at)=>{
    const w=length/9;
    for(let j=0;j<9;j++){
      const c=(j+.5)*w;
      if(north||j<6){
        if(north||j===5)wythe(c,w,j===2||j===6,at);
        else panel(j*w,(j+1)*w,0,5.963,8.94,pressed);
        panel(j*w,(j+1)*w,0,.021,5.963,pressed);
      }else if(j===8)corner(c,w,false,at);
      else{
        wythe(c,w,false,at);
        arcade(c,w,false,at);
      }
      if(j>0&&(north||j>=6))pier(j*w,!north&&j===7);
    }
    corona(0,length);
  });
}
