// Galbraith, 35 St George. OID 138639 includes Sandford Fleming under
// the same roof. These are the western returns and the open inner court.
// All windows are cut through the wall. Each floor has a real dark glass
// spandrel at the foot and an opening hopper above the fixed light.
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B, face, rod } from '../../core/geometry.js';
import { place } from '../design.js';
import { glazing, upperPane } from '../interiors.js';
import { panel, room, light, skin } from '../circle-west-masonry.js';
import { sign } from '../robarts/huron-detail.js';
import { westEntrance, courtEntry, plaza } from './galbraith-entrance.js';
import { roofPlant, enclosure } from './galbraith-plant.js';
import { pitch } from '../../../../simulation/campus/galbraith.js';

const buff=new M(0xa18a64,.0215), darkBrick=new M(0x8e7759,.0215);
const stone=new M(0xd1c2a9,.0212), pale=new M(0xe2d5b9,.0212);
const joint=new M(0x887c6d,.0212), sill=new M(0xb7a891,.0212);
const aluminium=new M(0xa19c92,.409), dark=new M(0x353330,.35);
const spandrel=new M(0x272a30,.334), grey=new M(0x515453,.32), greyGlass=glazing(upperPane);
const chalk=new M(0xd0cec2,.311);
const levels=[[.982,4.709],[4.968,9.477],[9.724,14.149],[14.396,18.928]];

function airConditioner(x,z) {
  B(x-.391,-.413,z,x+.387,.235,z+.373,aluminium);
  B(x-.367,-.428,z+.034,x+.364,-.417,z+.339,dark);
  for(let i=0;i<9;i++)B(x-.35,-.441,z+.043+i*.033,x+.352,-.426,z+.061+i*.033,chalk);
  for(const a of [x-.234,x+.234]) {
    rod(new V(a,-.36,z-.03),new V(a,.02,z-.338),.016,grey,5);
    B(a-.022,-.378,z-.036,a+.026,.074,z,grey);
  }
}
function sash(x,r,level,key,depth) {
  const [z,h]=levels[level],a=x-r,b=x+r;
  const lo=z+(level===0?.551:.762),hi=h-(level===0?.468:.987);
  const d=.167;
  const v=new V(0,d+.01),up=new V(0,0,h-z);
  face(new V(a,0,z),v,up,sill);
  face(new V(b,0,z),up,v,joint);
  face(new V(a,0,h),v,new V(r*2,0),joint);
  B(a-.033,-.047,z-.075,b+.033,.188,z,sill);
  // The black apron and head are opaque. There is no wall at the pane.
  panel(a,b,d,z,lo,spandrel);
  panel(a,b,d,hi+.41,h,key%3?grey:dark);
  panel(a,b,d,lo,hi+.41,greyGlass);
  room(light(x,r*2,lo,hi+.41),key,.181,depth);
  for(const t of [a,b]) {
    B(t-.027,.108,z,t+.027,.178,h,aluminium);
    panel(t-.011,t+.008,.107,z,h,dark);
  }
  for(const t of [z+.03,lo,hi,hi+.41,h-.029]) {
    B(a,.109,t-.022,b,.181,t+.022,aluminium);
    panel(a+.017,b-.017,.106,t-.014,t-.005,dark);
  }
  if(level===0||key%3===0) {
    for(const t of [a+.078,b-.078])B(t-.026,.086,hi+.05,t+.025,.119,hi+.12,dark);
    B(x-.071,.084,hi+.331,x+.071,.107,hi+.358,chalk);
  }
  if(key%19===5&&level>0&&r>.38)airConditioner(x,hi+.031);
}

function pier(x,z,h,w,stoneFace) {
  B(x-w,-.202,z,x+w,.006,h,stoneFace);
  const steps=Math.round((h-z)/1.24);
  for(let j=1;j<steps;j++) {
    const k=z+(h-z)*j/steps;
    B(x-w-.002,-.204,k-.006,x+w+.002,-.187,k+.006,joint);
  }
  for(const a of [x-w+.012,x+w-.013])B(a-.009,-.213,z,a+.009,-.201,h,pale);
}
function coping(w) {
  const l=-w/2,r=w/2;
  B(l,-.204,18.925,r,.235,19.454,stone);
  B(l,-.242,19.423,r,.249,19.497,joint);
  B(l,-.282,19.481,r,.282,19.565,aluminium);
  for(let a=l+.85;a<r-.013;a+=1.47) {
    panel(a-.006,a+.006,-.205,18.928,19.43,joint);
    B(a-.013,-.286,19.483,a+.013,.291,19.578,grey);
  }
}
function bay(a,b,j,ground,entry,shallow,offset,side) {
  const unit=b-a;
  if(unit<1.68)return;
  const small=unit<3.16, r=small?unit*.191:Math.min(.485,unit*.116);
  const xs=small?[(a+b)*.5]:[a+.356+r,b-.356-r];
  const bottom=ground?-.14:4.81,top=ground?4.81:19.52;
  const doors=ground?entry.filter(t=>t>a&&t<b):[];
  const hole=doors.length?Math.min(1.14,doors[0]-a-.072,b-doors[0]-.072):0;
  const openings=[];
  if(hole>.39) {
    const t=doors[0];
    openings.push(light(t,hole*2,.181,3.661));
    courtEntry(t,hole,side);
  } else {
    if(ground&&unit>2.4) {
      openings.push(light((a+b)*.5,unit-.686,.235,.9));
      B(a+.318,.461,.22,b-.318,.518,.937,grey);
      panel(a+.343,b-.343,.121,.235,.9,greyGlass);
      for(const t of [a+.345,(a+b)/2,b-.345])B(t-.031,.074,.214,t+.031,.5,.919,aluminium);
      B(a+.306,-.091,.898,b-.306,.497,.988,sill);
      // Cut stone returns reach the wall plane, including the strip
      // in front of the recessed aluminium jambs at each end.
      B(a+.324,-.024,.2,b-.324,.511,.239,joint);
      B(a+.307,-.011,.236,a+.347,.086,.901,sill);
      B(b-.347,-.011,.236,b-.307,.086,.901,sill);
    }
    for(const i of ground?[0]:[1,2,3])
      for(const [s,x] of xs.entries()) {
        const k=offset+13*(j+15)+31*i+s;
        openings.push(light(x,r*2,...levels[i]));
        sash(x,r,i,k,shallow?.84:1.83);
      }
  }
  skin(a,b,bottom,top,j%4?buff:darkBrick,openings);
  if(ground)B(a,-.074,-.14,b,.161,.207,sill);
  for(const z of ground?[4.71]:[9.478,14.149]) {
    B(a,-.096,z,b,.037,z+.187,stone);
    B(a,-.127,z+.158,b,.181,z+.235,pale);
    B(a,-.132,z+.137,b,.024,z+.151,joint);
  }
}

// West elevation has 14 bays. Its four centre bays are unobstructed
// below the first beam. The north passage is one independent bay.
function screen(w,axes,ground,doors,key,side) {
  const west=side==='west',l=-w/2,r=w/2;
  if(w<1.69) {
    panel(l,r,0,ground?-.14:4.81,ground?4.81:19.52,darkBrick);
    if(!ground)coping(w);
    return;
  }
  const start=ground?-.14:4.81,stop=ground?4.81:18.93;
  if(west&&ground)westEntrance();
  for(let i=0;i<axes.length;i++) {
    const a=axes[i];
    if(!west||!ground||i<=5||i>=9)pier(a,start,stop,.277,stone);
    if(i===axes.length-1||west&&ground&&i>=5&&i<9)continue;
    const b=axes[i+1];
    bay(a,b,i,ground,doors,i===0||i===axes.length-2,key,side);
  }
  panel(l,axes[0],0,start,stop,buff);
  panel(axes.at(-1),r,0,start,stop,buff);
  if(!ground)coping(w);
}
export function galbraith(f,z,h,points,id) {
  const w=f.width,m=f.at(w/2,0);
  // The 4.67 m survey start for this penthouse is inside Sandford
  // Fleming. Only the part above the main 19.52 m roof is exposed.
  if(id===138635) {
    enclosure(f,h,true);
    return;
  }
  const ground=z<0;
  // The arcade's display cases already occupy its lining. Their soffit
  // returns at 3.56 m. Only fill the unlined passages and head gap.
  if(ground&&Math.abs(m.x-527.58)<2.12&&Math.abs(f.n.x)>.99&&w>22) {
    const along=y=>(y-f.o.y)/f.u.y;
    const t=along(-235.35);
    const a=f.n.x<0?t:0,b=f.n.x<0?w:t;
    f.panel(a,b,z,3.57,0,buff);
    f.panel(0,w,3.55,h,0,joint);
    f.panel(0,w,0,3.55,-.202,darkBrick);
    return;
  }
  const west=m.x<489&&w>58;
  const north=m.y> -233&&f.n.y>.98;
  const side=west?'west':north?'north':m.y< -290?'south':'court';
  const left=-w/2,right=w/2;
  const full=(n,pad=.255)=>Array.from({length:n+1},(_,i)=>left+pad+i*(w-2*pad)/n);
  let axes;
  if(west)axes=Array.from({length:15},(_,j)=>(j-7)*pitch);
  else if(north&&w>50) {
    // Looking south from Galbraith Road. Preserve the break for M141.
    axes=Array.from({length:8},(_,j)=>left+.255+j*31.046/7)
      .concat(Array.from({length:6},(_,j)=>right-.255-(5-j)*21.781/5));
  } else if(north)axes=full(w>25?7:5);
  else if(m.y< -297&&w>40)axes=full(10);
  else if(m.y> -239&&w>14)axes=full(4);
  else if(!ground&&f.n.y<-.98&&w>24&&w<26)axes=full(6);
  else axes=full(Math.max(1,Math.round(w/4.198)));
  // A paired door is off the regular pier axis to the east of M141.
  if(north&&w>25)axes[1]=left+3.348;
  const entry=points.map(p=>right-p);
  const offset=Math.abs(Math.round(13*m.x+17*m.y));
  place(m,f.u.scale(-1),()=>{
    screen(w,axes,ground,entry,offset,side);
    if(north&&ground&&w>25) {
      B(right-3.297,-.039,1.198,right-2.276,.007,1.81,spandrel);
      sign('GB',right-2.786,-.048,1.396,.481,.217,pale);
    }
  });
}
export function galbraithRoof() {
  roofPlant();
  plaza();
}
