// Recessed commercial and loft window assemblies. The arch on the
// narrow wing is a soldier course with a distinct stone springing, while
// the northern elevation has separate brick lintels and inset side glass.
import {M,B,v,Z,Y,X,rod,rodZ,quad,tri,beam,frame,panel,div,mix,pi} from './craft.js';
export const kiln=new M(0x804635,.0215),red=new M(0x8e4d39,.0215),burnt=new M(0x874537,.0215),
  wall=new M(0x744536,.0215),newWall=new M(0x89523e,.0215),
  mortar=new M(0x985c44,.0213),sill=new M(0xb9a389,.0216),
  cream=new M(0xd3c4a8,.0216),stone=new M(0xb9aa90,.0212),
  iron=new M(0x2e292a,.418),black=new M(0x232429,.371),gun=new M(0x383739,.466),
  jointMetal=new M(0x4b4745,.438),steel=new M(0x87807a,.454),bronze=new M(0x615144,.572),
  alloy=new M(0xb2aca3,.501),pewter=new M(0x817972,.451),chalk=new M(0xd8d1c2,.0219),
  cap=new M(0x454649,.0213),tar=new M(0x646263,.0213),flint=new M(0x716965,.0213),
  pavement=new M(0xb8b1a9,.0214),ochre=new M(0x9f8265,.0212),
  glass=new M(0x4a5d64,-8.364),grey=new M(0x5a686f,-7.467),slate=new M(0x4f616d,-7.461),
  blue=new M(0x4d697d,-8.395),dark=new M(0x263741,-8.38),tint=new M(0x58818a,-7.422),
  clear=new M(0x8f9090,-8.329),warm=new M(0xa2835a,.37928),
  birch=new M(0xd0b188,.0218),husk=new M(0x866448,.0218),ash=new M(0x5b402d,.0218),
  grain=new M(0x957555,.0218),pine=new M(0xc19a6e,.0218),
  lamp=new M(0xffe3af,1.667),cool=new M(0xeeece3,1.581),
  cloth=new M(0x2a2929,.227),hem=new M(0x393636,.247);
const interior=[0x8a7056,0x574339,0x775945,0x53433e,0x82664e,0x604534,0x584f45].map((j,i)=>new M(j,.37919+i*.000014));
const inside=[0x938575,0x998778,0xad947e].map(j=>new M(j,.0214));
export const zinc=new M(0x737578,.417),tiles=new M(0xc6c0b1,.0214);
export function inset(l,r,t,z,h,paint,pane,split,panels=[0,.5,1],seed=0,detail=0){
  const u=t+.017,step=h-z,wide=r-l,s0=step*split;
  const depth=detail?.956:.637,material=interior[seed%7];
  B(l-.007,u+depth,z,r+.013,u+depth+.066,h,material);
  for(let x of [l+.007,r-.017])B(x-.014,u+.033,z,x+.017,u+depth+.012,h,inside[seed%3]);
  B(l-.005,u+.061,z,r+.01,u+depth+.05,z+.041,husk);
  B(l-.002,u+.033,h-.049,r+.007,u+depth+.047,h-.006,inside[(seed+2)%3]);
  // The darker central panes have open work areas behind them. Curtain
  // position is an estimate except where the owner's photo shows a shade.
  const x=div((seed*13)%17,17,l+.232,r-.169);
  if(seed%4!==2)B(x-.074,u+.443,z+.04,x+.073,u+.578,h-.036,detail?grain:ash);
  if(seed%3){
    const d=Math.min(wide*.723,.683+.059*(seed%5));
    B(l+.036,u+.356,h-.175,r-.035,u+.487,h-.053,steel);
    B(l+.068,u+.378,h-(seed%2?.341:.469),l+d,u+.404,h-.091,inside[seed%3]);
  }
  if(detail===2&&wide>1.023){
    const at=l+.197+.178*(seed%2),p=at+wide*.619;
    B(at,u+.332,z+.34,p,u+.673,z+.389,husk);
    B(at+.124,u+.458,z+.387,at+.157,u+.526,z+.524,black);
    B(at+.037,u+.453,z+.493,at+.497,u+.509,z+.764,gun);
    B(at+.069,u+.447,z+.52,at+.468,u+.455,z+.735,seed%3?dark:grey);
  }
  B(l+.101,u+.417,h-.108,r-.118,u+.471,h-.066,seed%3?lamp:cool);
  frame(l-.009,r+.009,t,z,h,.071,.113,paint);
  for(let i=0;i<panels.length-1;i++){
    const x=div(panels[i],1,l+.059,r-.055),u=div(panels[i+1],1,l+.059,r-.055);
    if(i)B(x-.026,t-.031,z+.01,x+.032,t+.077,h-.043,paint);
    if(split>.1){
      B(x-.017,t-.019,z+s0-.031,u+.016,t+.069,z+s0+.023,paint);
      panel(x,u,t+.042,z+s0+.018,h-.03,pane);
    }
    panel(x,u,t+.049,z+.026,split>.1?z+s0-.019:h-.037,pane);
  }
}

const clay=[0x93563b,0x8a4a33,0x753f32,0x824438,0x7b4738,0x88543e].map(c=>new M(c,.0212));
function segment(a,b,y,h,rise,pane,iron,seed){
  const n=Math.max(11,Math.round((b-a)/.116)),d=(b-a)/2,m=(a+b)/2;
  const sample=(i,level,depth)=>v(div(i,n,a,b),y+depth,
    h+level+rise*(1-((i/n-.5)*2)**2));
  for(let j=0;j<n;j++){
    const l=sample(j,0,.011),r=sample(j+1,0,.011);
    const ll=v(l.x,y,h+rise+.192),rr=v(r.x,y,h+rise+.192);
    quad(l,r,rr,ll,red);
    quad(l,l.add(Y.scale(.217)),r.add(Y.scale(.217)),r,kiln);
    const a=sample(j+.021,.002,-.037),b=sample(j+.979,.002,-.037);
    const p=sample(j+.034,.178,-.037),q=sample(j+.989,.178,-.037);
    const paint=clay[(j+seed)%6];
    quad(a,b,q,p,paint);
    quad(a,a.add(Y.scale(.067)),b.add(Y.scale(.067)),b,paint);
    beam(l.add(Y.scale(.102)),r.add(Y.scale(.102)),.102,.081,iron,Y);
    if(rise>.061)quad(v(l.x,y+.155,h-.033),v(r.x,y+.155,h-.033),r.add(Y.scale(.144)),l.add(Y.scale(.144)),pane);
  }
}
// openings: jamb X range, top, bottom, arch rise, mullion fraction,
// ordered bars, glass, paint and seed. Each wall is cut before glazing.
export function wallRun(a,b,y,z,top,m,lights,seed=0,detail=0){
  let left=a;
  for(let i=0;i<=lights.length;i++){
    const [x,r,lo,hi,rise,s,divisions,window,paint,tag]=lights[i]||[b];
    if(x>left+.001)B(left,y,z,x,y+.223,top,m);
    if(i===lights.length)break;
    const k=tag===undefined?seed+i:tag;
    if(lo>z+.002)B(x,y,z,r,y+.202,lo,m);
    const spring=rise?hi+rise+.192:hi;
    if(top>spring+.002)B(x,y,spring,r,y+.239,top,m);
    const glass=window||grey,trim=paint||iron;
    if(rise)segment(x,r,y,hi,rise,glass,trim,k);
    B(x-.073,y-.091,lo-.112,r+.064,y+.298,lo+.014,paint===alloy?cream:sill);
    B(x-.076,y-.094,lo-.035,r+.076,y+.303,lo+.012,stone);
    inset(x,r,y+.112,lo,hi,trim,glass,s,divisions,k,detail);
    if(!rise){
      B(x-.054,y-.023,hi-.012,r+.067,y+.153,hi+.083,m);
      if(detail===2){
        const n=Math.ceil((r-x)/.207);
        for(let j=0;j<n;j++){
          const a1=div(j,n,x-.057,r+.056),b1=div(j+1,n,x-.057,r+.057);
          B(a1,y-.027,hi+.008,b1-.007,y+.007,hi+.146,clay[(j+k)%6]);
        }
      }
    }
    left=r;
  }
}
