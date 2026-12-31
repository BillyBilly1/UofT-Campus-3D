// Kensington Health, 25 and 45 Brunswick. At the southern home the
// four projections on either long elevation are surveyed to the cheek.
// The north building has a straight wall line. Its rounded bays appear
// on the 2025 orthophoto at the centres below.
import {M,Front,v,shift,quad,reveal,letters,pole,B,plate,metal,ash,zinc,light,limestone,aluminium,brass} from '../park-east/common.js';
import {opening,vent,duct,condenser} from '../survey/lab-fittings.js';
const brick=new M(0xa16c56,.0215),biscuit=new M(0xb18668,.0215),band=new M(0xd1c9b7,.0216);
const sash=new M(0xe4e0d4,.199),dark=new M(0x3e5055,.251),bronze=new M(0x736556,.331);
export const gardenLots=new Set([139621,139622,139624,139625]);
function lightBay(f,a,b,z,h,n,skin,wide=false){
  const gap=Math.min((b-a)*.189,wide?.237:.697),l=a+gap,r=b-gap;
  const lo=z+(wide?.466:.912),hi=h-.55;
  if(hi-lo<.712){f.panel(a,b,z,h,0,skin);return;}
  opening(f,a,b,z,h,l,r,lo,hi,skin);
  reveal(f,l,r,lo,hi,{divisions:n,sill:false,depth:1.47,plane:-.189,frame:sash,transom:.464});
  f.ledge(l-.094,r+.094,lo-.114,lo+.014,-.206,.11,band);
  for(let j=1;j<n;j++){
    const x=l+(r-l)*j/n;
    f.ledge(x-.042,x+.042,lo,hi,-.215,-.091,sash);
  }
  if(wide)f.ledge(l-.069,r+.069,hi,hi+.122,-.217,.069,sash);
}
function northBay(f,x,z,h){
  const points=[f.at(x-2.511,0),f.at(x-1.852,0,.952),f.at(x+1.852,0,.952),f.at(x+2.511,0)];
  for(let k=0;k<3;k++){
    const g=new Front(points[k],points[k+1]);
    lightBay(g,0,g.width,z,h,k===1?3:1,band,true);
    g.ledge(0,g.width,h-.303,h-.198,-.016,.074,ash);
  }
  if(h>=13.29)quad(f.at(x-2.511,h),f.at(x+2.511,h),f.at(x+1.852,h,.952),f.at(x-1.852,h,.952),band);
}
// 139621 has a 3.63 m transverse return at 23 before the 52.37 m
// east elevation along Major. The latter runs from north to south.
const northBays={
  0:[6.241,13.808,21.317,31.241,39.192,46.728,54.378],
  24:[5.442,13.211,20.792,31.143,38.921,46.803],
};
function northStreet(f,centres,z,h){
  if(centres.at(-1)+2.511>f.width)throw Error('Kensington Gardens bay extends beyond its surveyed wall');
  let p=0;
  for(const x of centres){
    if(x-2.511-p>3.081)lightBay(f,p,x-2.511,z,h,2,brick);
    else f.panel(p,x-2.511,z,h,0,brick);
    northBay(f,x,z,h);
    p=x+2.511;
  }
  f.panel(p,f.width,z,h,0,brick);
}
function porteCochere(f){
  const w=f.width;
  for(const x of [.484,w-.484]){
    f.ledge(x-.351,x+.351,.08,4.117,-.547,.192,brick);
    f.ledge(x-.407,x+.407,.118,.775,-.604,.234,ash);
    f.ledge(x-.449,x+.449,3.614,3.91,-.668,.261,band);
  }
  const g=shift(f,-13.595,0,w);
  reveal(g,0,g.width,.119,3.689,{divisions:4,depth:2.951,frame:dark,transom:.753,blind:false});
  g.ledge(0,g.width,3.676,4.606,-.254,.142,brick);
  for(const x of [g.width/2-.085,g.width/2+.071])g.ledge(x-.021,x+.021,.953,1.512,-.137,.032,brass);
  f.ledge(-.235,w+.235,3.931,4.572,-13.902,.331,band);
  f.ledge(-.267,w+.267,4.578,4.674,-13.958,.407,zinc);
  f.ledge(.119,w-.119,3.981,4.543,.308,.399,bronze);
  letters(f,'25 BRUNSWICK AVE.',w/2,4.117,w-.789,.273,.417,brass);
}
function mechanical(f,id,z,h){
  const w=f.width,lo=Math.max(id===139622?13.3:15.4,z);
  f.panel(0,w,lo,h,0,band);
  if(w>15){
    for(const x of id===139622?[5,12.27,27.11,40.486]:[3.676,17.433,26.414])
      vent(f,x,x+2.01,lo+.219,h-.218);
    for(let x=1.38;x<w;x+=3.327)f.ledge(x,x+.063,lo,h,-.017,.048,ash);
  }else vent(f,1.221,w-1.24,lo+.31,h-.324);
  f.ledge(0,w,h-.121,h+.067,-.117,.146,zinc);
}
const southCount={1:3,3:2,6:4,7:3,9:2,13:2,15:3,16:4,19:2,21:3,30:2,40:2,50:2,59:3,61:2,64:5,66:3,67:4,68:3,70:5,73:2,75:3,84:2,94:2,104:2};
const northCount={3:4,4:7,5:2,7:1,15:1,16:2,17:3,18:3,20:1,21:4,23:1,25:2,33:2,36:3,37:3,38:2,50:2,51:3,52:5};
export function gardensWall(f,id,i,low,h){
  const w=f.width;
  if(id===139622||id===139625){mechanical(f,id,low,h);return;}
  const south=id===139624,n=south?southCount[i]:northCount[i];
  const bays=south?null:northBays[i];
  const levels=south?[0,4.131,7.863,11.599,h]:[0,3.631,6.831,10.031,h];
  if(south&&i>=10&&i<=12){
    if(i===11)porteCochere(f);
    else{
      f.ledge(0,w,3.971,4.576,-.084,.064,band);
      for(const x of [3.674,9.118]){
        f.ledge(x-.274,x+.274,.07,4.094,-.57,.024,brick);
        f.ledge(x-.312,x+.312,.083,.615,-.617,.041,ash);
      }
    }
    return;
  }
  const cut=south&&[26,34,46,54,80,88,100,108].includes(i);
  for(let j=0;j<4;j++){
    const z=Math.max(low,levels[j]),top=levels[j+1];
    if(z>=top)continue;
    if(bays)northStreet(f,bays,z,top);
    else if(cut)lightBay(f,0,w,z,top,4,band,true);
    else if(n){
      for(let k=0;k<n;k++)lightBay(f,k*w/n,(k+1)*w/n,z,top,w/n>3.463?3:2,south?brick:biscuit);
    }else if(w>1.18&&(south?i>=22&&i<59||i>75: i>=7&&i<=14||i>=41&&i<=46))
      lightBay(f,0,w,z,top,w>2.274?2:1,band,true);
    else f.panel(0,w,z,top,0,south?brick:biscuit);
    if(!bays)f.ledge(0,w,top-.193,top-.084,-.058,.082,band);
  }
  f.ledge(-.005,w+.005,h-.181,h+.183,-.151,.234,band);
  f.ledge(-.015,w+.015,h+.173,h+.236,-.178,.279,zinc);
}
export function gardensRoof(p){
  const id=p.id,h=p.height;
  if(id===139625||id===139622){
    const x=id===139625?-152.13:-151.81;
    for(const y of id===139625?[-299.029,-275.986]:[-225.111,-198.919,-185.819]){
      B(x-1.687,y,h-.012,x+1.64,y+3.414,h+.282,light);
      for(let k=0;k<6;k++)B(x-1.594+k*.537,y+.116,h+.281,x-1.086+k*.537,y+3.296,h+.368,aluminium);
    }
    return;
  }
  if(id===139624){
    // The long canopy is open below. The profile ring includes its
    // projection, so the residential roof stops at the setback.
    condenser(-142.84,-293.824,h,2,3);
    condenser(-117.178,-289.698,h,3,2);
    duct(-143.489,-278.699,-132.993,-278.699,h+.266,.739);
    duct(-141.021,-295.963,-132.35,-295.963,h+.294,.526);
    for(const [x,y] of [[-153.45,-312.612],[-153.462,-266.93],[-106.115,-312.678],[-106.17,-266.779]])
      for(let j=0;j<3;j++)duct(x+j*1.364,y,x+j*1.364,y+6.277,h+.291,.842);
  }else{
    condenser(-143.06,-215.221,h,2,4);
    condenser(-116.62,-206.531,h,2,2);
    duct(-142.409,-200.849,-139.736,-200.849,h+.291,.634);
    duct(-116.761,-217.264,-111.624,-217.264,h+.291,.652);
    for(const [x,y] of [[-157.436,-180.942],[-156.708,-226.479],[-99.494,-191.887],[-98.79,-230.127]])
      pole(x,y,h-.011,h+.531,.262,zinc,7);
  }
}
export function canopyCap(p){
  const poly=p.p.map(q=>[q.x,q.y]);
  poly.splice(10,4,poly[10],poly[13]);
  plate(poly,p.height,new M(0xb5afa2,.12));
  const g=new Front(p.p[10],p.p[13]);
  for(const z of [4.53,7.863,11.599])lightBay(g,0,g.width,z,z===4.53?7.863:z===7.863?11.599:p.height,4,brick,true);
}
