// 483 Bay Street. Continuous precast ribbons, tapering fins and different
// working and mechanical floors. Relief is milled back into the stone line.
import {
  M,group,slab,aluminium,led,
  warm,soffit,bay,between,plate,sides,ccw,strip,
  Dice,
} from './construction.js';
import {
  shell,bearings,northBody,southBody,second,north,south,podium,roof,paving,
  frontWest,frontEast,rearWest,rearEast,
} from './bell-plan.js';

export const quartz=[0xbbb5aa,0xc6beb2,0xbcb7af,0xc9c2b6,0xc3bbb2,0xbfb9b2].map(c=>new M(c,.0212)),
  split=new M(0x796f65,.0214),spray=new M(0xaba69a,.0214),haze=new M(0x88847b,.0212),
  blue=new M(0x94abb3,-7),teal=new M(0x8ba2a9,-6),film=new M(0x6c8389,-7),
  mullion=new M(0x494540,.49),mosaic=new M(0x544f46,.467),marble=new M(0xb6ad9e,.0212),
  bronzeGlass=new M(0xa8a49a,-6),bronzeTrim=new M(0xa8997e,.524);
const tungsten=new M(0xffd596,1.604),desk=new M(0x574435,.0218),
  shadeLamp=new M(0xeac77d,1.371),plenum=new M(0x8c8275,.377),
  rubber=new M(0x1c2025,.23),louver=new M(0x353332,.421),
  office=[0x665e4b,0x413f3b,0x424545,0x514c48,0x44413e,0x434342,0x5f5e52].map(c=>new M(c,.3791)),
  shade=[0x949589,0x7b786e,0x958c7f,0xa69d8a,0x938f86].map(c=>new M(c,.022)),
  battens=new M(0x696967,.442);

function ribbon(frame,l,r,z,h,mat,cols=1,d=0) {
  if(h-z<.003||r-l<.003)return;
  const {front}=frame;
  front(l,r,d,z,h,mat);
  for(let j=1;j<cols;j++) {
    const x=l+(r-l)*j/cols;
    front(x-.008,x+.008,d-.004,z,h,split);
  }
}
function blade(a,b,level,high,random,pitch=2.11){
  const frame=bay(a,b),{n,front}=frame,want=Math.max(1,Math.round(n/pitch));
  const rows=Math.ceil((high-level)/1.83);
  for(let j=0;j<rows;j++) {
    const z=level+(high-level)*j/rows,t=level+(high-level)*(j+1)/rows;
    ribbon(frame,0,n,z,t,random.pick(quartz),want);
    front(0,n,-.007,t-.012,t,split);
    if(z<12)for(let k=0;k<want;k++){
      const x=(k+.5)*n/want;
      for(let i=0;i<18;i++) {
        const u=x+random.sample(-.44,.44)*n/want,v=random.sample(z+.07,t-.07),d=random.sample(.016,.035);
        front(u-d,u+d,-.008,v-d*.66,v+d*.27,random.pick([spray,quartz[3],quartz[0]]));
      }
    }
  }
}
function lightBox(frame,l,r,z,h,random,top,part,inside=false) {
  const {front,jamb,box,bed}=frame,d=inside?.146:.208;
  const w=r-l,trim=inside?bronzeTrim:mullion;
  jamb(l,0,1.64,z,h,quartz[1]);jamb(r,1.64,0,z,h,haze);
  bed(l,r,0,1.64,z,split);bed(l,r,1.64,0,h,haze);
  box(l-.013,-.036,z-.026,r+.013,d+.022,z+.034,trim);
  front(l,r,d-.018,h-.067,h,rubber);
  front(l,r,1.644,z,h,random.pick(office));
  if(top&&!inside){
    front(l,r,d,z,h,louver);
    const count=12,dy=(h-z)/count;
    for(let k=0;k<count;k++){
      const a=z+k*dy;
      bed(l,r,d-.063,d,a+.041,battens);
      front(l,r,d-.063,a+.013,a+.045,mullion);
    }
  }else{
    const glass=random.pick(inside?[blue,bronzeGlass]:[blue,film,teal,film]);
    front(l,r,d,z+.034,h-.061,glass);
    if(inside)front(r,l,d+.016,z+.034,h-.061,blue);
    const lum=random.sample(0,1);
    if(lum>.37) {
      bed(l+w*.215,r-w*.215,1.23,.575,h-.116,lum>.79?warm:led);
      front(l+w*.214,r-w*.214,1.24,z+.21,h-.18,random.pick(shade));
      if(lum>.511) {
        for(let n=0;n<part;n++){
          if((n+Math.round(lum*13))%3===0)continue;
          const x=l+w*(n+.074)/part,u=l+w*(n+.966)/part;
          front(x,u,1.193,z+.263,h-.159,lum>.846?tungsten:shadeLamp);
          front(x,u,1.143,z+.123,z+.361,desk);
          front(x+(u-x)*.34,x+(u-x)*.68,1.102,z+.31,z+.656,plenum);
          front(x,u,.956,h-.235,h-.13,warm);
        }
      }
    }
  }
  for(let j=0;j<=part;j++){
    const x=l+w*j/part,edge=j===0||j===part,dw=edge?.046:.031;
    box(x-dw,d-.067,z+.037,x+dw,d+.021,h,trim);
    if(!edge) {
      front(x-.012,x+.012,d-.079,z+.037,h,bronzeTrim);
      if(!top&&random.sample(0,1)>.62) {
        const zz=z+random.sample(.23,.89)*(h-z);
        front(x+dw,x+w/part-.04,.376,zz,h,random.pick(shade));
        front(x+dw,x+w/part-.04,.366,zz,zz+.034,aluminium);
      }
    }
  }
}
// Blade width and the number of windows are set independently on each face.
// Street references show a dark grille band above the occupied floors. The
// two-storey arcade is glazed inside the setback line below the first band.
function bands(a,b,cap,rows,count,random,opt={}) {
  const f=bay(a,b),{n,front}=f,{left=0,right=0,low=second,inside=false,part=4}=opt;
  const pitch=(cap-low)/rows,size=(n-left-right)/count;
  if(left>.009)blade(a,between(a,b,left/n),low,cap,random);
  if(right>.009)blade(between(a,b,1-right/n),b,low,cap,random);
  for(let i=0;i<rows;i++){
    const z=low+i*pitch,t=z+pitch,last=i===rows-1,service=last&&opt.mech!==false;
    for(let j=0;j<count;j++){
      const x=left+j*size,wide=opt.pier??1.071,l=x+wide/2,r=x+size-wide/2;
      const lintel=service?t-.983:t-.922,sill=z+(service?1.018:.965);
      ribbon(f,x,l,z,t,random.pick(quartz));
      ribbon(f,r,x+size,z,t,random.pick(quartz));
      ribbon(f,l,r,z,sill,random.pick(quartz),part);
      ribbon(f,l,r,lintel,t,random.pick(quartz),part);
      lightBox(f,l,r,sill,lintel,random,service,part,inside);
      if(j)front(x-.009,x+.009,-.008,z,t,split);
    }
    front(left,n-right,-.007,t-.017,t,split);
  }
}
function wallAtAtrium(a,b,head,count,random) {
  const axis=bay(a,b),{n,front,box,bed}=axis;
  const lamps=[new M(0xffcb72,1.547),new M(0xfcd898,1.489),new M(0xffecb6,1.748)],
    foot=new M(0x8f795a,1.277),cove=new M(0xffde97,1.836);
  const step=(head-second)/count;
  let high=podium;
  const faces=[second,...Array.from({length:count},(_,i)=>second+(i+1)*step)];
  for(let j=0;j<faces.length;j++) {
    const t=faces[j];
    if(t>roof+1.1)break;
    const sill=high+.98,low=high+.078;
    const bays=6,w=n/bays;
    for(let i=0;i<bays;i++){
      const x=i*w,r=x+w;
      ribbon(axis,x,r,high,sill,random.pick(quartz),4);
      front(x,r,.169,sill,t-.783,teal);
      front(x,r,1.62,sill,t-.783,random.pick(office));
      front(x+.068,r-.042,1.436,sill+.087,t-.841,(i+j)%3===2?shadeLamp:random.pick(shade));
      // Oblique sight lines through two layers of curtain wall expose
      // the office strips first, followed by their deeper partitions.
      for(let k=0;k<4;k++) {
        const l=x+w*(k+.047)/4,u=x+w*(k+.954)/4;
        const lamp=(5*i+7*j+2*k)%11;
        if(lamp<8){
          front(l,u,1.301,sill+.063,t-.914,lamps[lamp%3]);
          front(l+.071,u-.056,.708,t-1.143,t-.924,cove);
          if(lamp%3!==0)front(l+.07,u-.071,1.114,sill+.029,sill+.296,desk);
          if(lamp%2===1)front(l+.299,u-.202,1.077,sill+.285,sill+.665,plenum);
        }
      }
      front(x+.083,r-.088,-.018,t-.977,t-.904,foot);
      bed(x,r,0,1.64,sill,bronzeTrim);bed(x,r,1.64,0,t-.783,soffit);
      ribbon(axis,x,r,t-.783,t,random.pick(quartz),4);
      box(x-.055,.046,sill,x+.056,1.65,t-.783,bronzeTrim);
      for(let k=1;k<4;k++){
        const u=x+w*k/4;
        box(u-.024,.135,sill,u+.024,.236,t-.783,mullion);
      }
      if((i+j)%3!==0)bed(x+.61,r-.61,.942,.331,t-.919,j===2?warm:led);
      front(x,r,-.015,low,low+.026,split);
    }
    high=t;
  }
  if(high<head-.2)bands(a,b,head,Math.round((head-high)/step),6,random,{low:high,mech:false});
}
function towerNorth() {
  const [a,b,c,d,e]=shell.north,random=new Dice(142443);
  group('Bell Trinity Square • north tower / Bay Street · 142443');
  bands(a,e,north,13,9,random,{right:10.75});
  group('Bell Trinity Square • north tip / laneway and parking return');
  bands(b,a,north,13,4,random,{left:1.099,right:1.085});
  bands(c,b,north,13,2,random);
  group('Bell Trinity Square • north tower / labyrinth');
  bands(d,c,north,13,8,random,{left:.544,right:.57,mech:false});
  group('Bell Trinity Square • north tower / diagonal arcade');
  blade(e,frontWest,podium,north,random);
  wallAtAtrium(frontWest,rearWest,north,13,random);
}
function towerSouth() {
  const [a,b,c,d,e,f]=shell.south,random=new Dice(142436);
  group('Bell Trinity Square • south tower / Albert Street · 142436');
  bands(f,e,south,8,5,random,{left:10.461});
  group('Bell Trinity Square • south tower / James Street');
  bands(e,d,south,8,4,random,{left:1.256,right:1.35});
  bands(d,c,south,8,4,random);
  group('Bell Trinity Square • south tower / Trinity Square');
  bands(c,b,south,8,2,random,{mech:false});
  bands(b,rearEast,south,8,3,random,{mech:false,pier:1.11,part:4});
  group('Bell Trinity Square • south tower / diagonal arcade');
  wallAtAtrium(rearEast,frontEast,south,8,random);
  blade(frontEast,f,podium,south,random);
}
function bases(wall,core,exclusion) {
  const z=second-.094;
  const outline=ccw(wall);
  const hole=ccw(core);
  plate(outline,z,soffit,true);
  strip(outline,.216,-.009,z,second,quartz[1],quartz[1],null,true);
  const random=new Dice(wall===shell.north?543:536);
  const pierDepth=.084;
  sides(hole,(a,b,i)=>{
    if(exclusion.includes(i))return;
    const {n,box,front,bed}=bay(a,b);
    const bays=Math.round(n/2.048);
    for(let j=0;j<bays;j++){
      const x=n*j/bays,r=n*(j+1)/bays;
      box(x-.043,-.094,podium,x+.043,.107,z,mullion);
      front(x+.041,r-.041,0,podium+.104,z-.089,bronzeGlass);
      front(x,r,1.498,podium,z,random.pick(office));
      if(j%4<3)bed(x+.076,r-.076,1.451,.313,z-.133,warm);
      if(random.sample(0,1)>.74)front(x+.06,r-.06,.413,podium+1.56,z-.141,random.pick(shade));
    }
    box(0,-pierDepth,podium-.079,n,.173,podium+.104,bronzeTrim);
    box(0,-pierDepth,z-.091,n,.173,z,mullion);
    bed(0,n,0,1.493,podium+.105,haze);
  });
}
// The two knife edges drop a storey below the mezzanine soffit at the
// main entrance. This holds the street number above the shallow portal.
function entranceReturns(){
  const west=shell.north[4],east=shell.south[5];
  const a=bearings[0][1],b=bearings[1][1];
  for(const [poly,l,r]of [
    [[west,northBody[0],northBody[1],a],northBody[1],a],
    [[east,b,southBody[1],southBody[0]],b,southBody[1]],
  ]){
    slab(poly,podium-.026,podium,quartz[0],bronzeTrim,soffit);
    const f=bay(l,r);
    const n=Math.ceil(f.n/1.668);
    for(let i=0;i<n;i++){
      const x=f.n*i/n,u=f.n*(i+1)/n;
      f.front(x,u,.023,podium,second,mullion);
      f.front(x+.031,u-.032,-.084,podium+.084,second-.064,film);
      f.box(x-.046,-.105,podium,x+.042,.076,second,bronzeTrim);
    }
    f.box(0,-.082,podium,f.n,.051,podium+.123,mosaic);
  }
}
export function bellTowers(){
  towerNorth();
  towerSouth();
  group('Bell Trinity Square • double-height mezzanine and bearings · 142442');
  entranceReturns();
  bases(shell.north,northBody,[northBody.length-1]);
  bases(shell.south,southBody,[southBody.length-1]);
  for(const pier of bearings){
    slab(pier,paving-.034,second-.092,quartz[0],quartz[1],null);
    const ring=ccw(pier);
    for(let i=0;i<4;i++) {
      const h=1.59*(i+1);
      strip(ring,.006,-.005,h,h+.018,haze,haze,null,true);
    }
    strip(ring,.019,-.016,paving,paving+.118,haze,haze,null,true);
  }
}
