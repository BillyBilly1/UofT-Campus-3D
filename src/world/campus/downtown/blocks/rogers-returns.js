// Service lane, hotel court and the utilitarian southern end of Bay.
// Endpoints and vertical breaks come from faces 11743, 11746, 12094,
// 12188 and 4466 plus the LiDAR parapet. The louvre rows, fittings,
// grilles and office reveals in these occluded elevations are estimates.
import {M,plate,quad,rod,pole,steel,white,black,iron,ink,zinc} from '../geometry.js';
import {door,vision,led,louvre,satin,wire,ceramic,light,pipeRoute} from './parts.js';
import {schoolXY,roofLine,bayWall,southWall,columns} from './rogers-plan.js';
import {line,box,pt,slab,footprint,soffit,parapet,limestone,brushed,concrete,
  curtainBlack,acid,opal,slate,fin,grey,roof,g7,g8,g9,ceiling} from './rogers-site.js';
const core=new M(0x676868,.0214),wall=new M(0xa6997e,.0212),cloud=new M(0xd3c8b1,.0212),
  buff=new M(0xc5ad83,.0212),greyBeige=new M(0xbfb5a2,.0214),smoke=new M(0x42535b,-7.495),
  clamp=new M(0x909393,.52),fins=new M(0x858984,.444),shadow=new M(0x242a2e,.354),
  navy=new M(0x304251,.246),olive=new M(0x676658,.405),frame=new M(0x354444,.408),
  sand=new M(0xc2b092,.0216),gloss=new M(0x616366,.428),gold=new M(0xbc9b65,.421);
const courses=[3.657,6.096,8.591,11.239,13.259,14.478,17.046,21.617,26.211,31.068];
function pier(f,x,w,z,t,m){
 f.rail(x-w/2,x+w/2,-.021,.297,z,t,m);
 for(const d of [-.5,.5])
   f.rail(x+d*w-.017,x+d*w+.017,-.071,.048,z+.017,t-.031,clamp);
 for(const h of courses)if(h>z+.081&&h<t-.081)f.rail(x-w*.5,x+w*.5,-.032,.015,h-.021,h+.018,slate);
}
function grille(f,a,b,z,t,code){
 const m=code%3?fins:fin;
 f.wall(a,b,.314,z,t,shadow);
 f.box(a,.033,z,b,.326,z+.356,concrete);
 f.rail(a,b,-.019,.143,z+.196,z+.371,brushed);
 const n=Math.max(2,Math.floor((b-a)/1.54));
 for(let i=0;i<n;i++){
   const x=a+(b-a)*i/n,y=a+(b-a)*(i+1)/n;
   if((i+code)%5===1){
     f.rail(x+.018,y-.018,.19,.262,z+.368,t-.18,slate);
     for(let j=0;j<9;j++){
       const u=x+(y-x)*(j+.5)/9;
       f.rail(u-.024,u+.022,.11,.242,z+.373,t-.162,steel);
     }
   }else{
     const dz=t-z-.543,rows=Math.max(4,Math.round(dz/.161));
     for(let j=0;j<rows;j++){
       const h=z+.368+j*dz/rows;
       quad(f.p(x,.007,h+.009),f.p(y,.007,h+.009),f.p(y,.157,h+.102),f.p(x,.157,h+.102),m);
       f.wall(x,y,.007,h-.018,h+.009,clamp);
     }
   }
   f.rail(x-.032,x+.032,-.038,.319,z+.32,t-.078,frame);
 }
 f.rail(a,b,-.052,.341,t-.173,t,fin);
}
function dry(f,a,b,z,t,n,p){
 const w=(b-a)/n,mats=[cloud,wall,greyBeige,concrete,sand,parapet];
 f.wall(a,b,.116,z,t,core);
 for(let i=0;i<n;i++){
   const u=a+i*w;
   f.rail(u+.012,u+w-.012,-.007,.137,z+.012,t-.013,mats[p]);
 }
}
function room(f,a,b,z,t,turn){
 const w=b-a,n=Math.ceil(w/1.505),dx=w/n;
 f.wall(a,b,2.597,z-.012,t+.107,turn?core:wall);
 f.cap(a,b,.042,2.64,z,slate);
 f.cap(b,a,.049,2.789,t-.186,ceiling);
 f.rail(a,b,-.044,.177,z-.016,z+.691,turn?gold:fin);
 f.rail(a,b,-.034,.135,t-.502,t,brushed);
 for(let j=0;j<n;j++){
   const x=a+dx*j,r=x+dx;
   f.rail(x-.035,x+.035,-.076,.126,z+.571,t-.391,frame);
   if(turn&&j%3===0){
      f.rail(x+.029,r-.023,.031,.206,z+.566,t-.398,buff);
      continue;
   }
   f.wall(x+.023,r-.028,.015,z+.591,t-.416,vision);
   f.wall(x+.021,r-.021,.142,z+.691,z+.888,smoke);
   f.rail(x+.016,r-.019,-.063,.124,t-1.213,t-1.174,frame);
   f.rail(x+.028,r-.028,.449,.591,t-.41-(j%4)*.212,t-.106,greyBeige);
   if((j+turn)%3===2){
     light(f,x+.124,r-.138,1.341,t-.383);
     f.box(x-.283,.961,z+.397,r-.186,1.41,z+.88,parapet);
     f.box(x+.044,1.119,z+.894,r-.21,1.268,z+1.328,shadow);
   }
 }
 f.rail(b-.032,b+.032,-.074,.17,z+.651,t-.376,frame);
}
function fire(f,l,r,z=1.0,t=3.657){
 const w=r-l,a=l+w*.33;
 f.wall(l,r,.071,.085,t,slate);
 f.rail(l+.018,r-.018,-.011,.079,.176,t-.022,fin);
 f.rail(a-.089,a+1.324,-.062,.107,.161,z+1.73,shadow);
 f.rail(a,a+1.221,-.077,-.027,.227,z+1.641,gloss);
 f.rail(a+.234,a+.989,-.089,-.031,z+.813,z+1.331,steel);
 f.wall(a+.273,a+.955,-.097,z+.87,z+1.27,navy);
 f.box(a+1.029,-.178,1.072,a+1.062,-.054,1.326,clamp);
 for(const h of [1.096,1.294])f.box(a+1.02,-.118,h,a+1.079,.018,h+.025,steel);
 for(const h of [.417,1.396,2.27])f.rail(a-.019,a+.046,-.107,.013,h,h+.126,steel);
 f.rail(a+1.476,a+1.681,-.129,-.011,1.17,1.468,shadow);
 for(const h of [1.211,1.341])f.rail(a+1.532,a+1.622,-.147,-.088,h,h+.064,ceramic);
 light(f,a-.06,a+1.303,-.123,t-.496);
}
function sidesOfBay(){
 const f=line([bayWall(54.08),54.08],[.498,74.932]);
 for(const [a,b] of [[0,6.213],[6.213,11.658],[11.658,f.width]]){
   const j=a===0?0:a<7?1:2;
   for(let i=0;i<4;i++){
     const z=courses[i],t=courses[i+1];
     if(j===2&&i<2)dry(f,a,b,z,t,6,2);
     else grille(f,a+.112,b-.112,z,t,i+3*j);
   }
   pier(f,a,.258,3.648,13.263,brushed);
 }
 pier(f,f.width,.291,3.661,13.259,brushed);
 // Narrow southwest return next to the mouth of the driveway.
 const end=line([bayWall(74.068),74.068],[.498,74.932]);
 end.rail(0,end.width,-.034,.241,.138,3.684,parapet);
 end.rail(.032,end.width-.058,-.047,.116,.19,.568,concrete);
}
function stairHead(){
  // Glazed east shaft turns into a chamfer, screened by metal blades.
  const cut=[[100.61,21.268],[101.054,21.268],[101.054,25.274],[99.207,27.121],[99.207,30.529],[100.609,30.529]];
  for(let j=1;j<cut.length;j++){
    const f=line(cut[j],cut[j-1]);
    for(const [i,z]of [3.657,7.315,10.852,14.478,g7,g8,g9].entries()){
      const t=[7.315,10.852,14.478,g7,g8,g9,roof][i];
      louvre(f,.011,f.width-.011,.041,z+.055,t-.101,.139,j===3?fin:brushed);
      f.rail(-.031,f.width+.031,-.021,.152,z-.079,z+.057,steel);
    }
    if(f.width>2.1)pier(f,f.width/2,.214,3.712,roof-.102,brushed);
  }
  // Seal the floor above the return grille at the surveyed change in depth.
  const seam=line([100.609,30.529],[100.609,30.211]);
  pier(seam,.008,.196,3.589,roof,brushed);
  // Lower stair projection is up in the air, not on the garage floor.
  slab(cut,3.547,3.657,slate,fin);
  slab(cut,30.984,31.173,brushed,grey);
}
function easternReturn(){
  // Keep the measured lane clear. The columns here stand inside the glass.
  const f=line([100.609,74.277],[100.605,21.318]),w=f.width;
  const bays=[0,6.91,14.821,22.097,29.776,36.479,74.277-30.529,w];
  for(let i=0;i<bays.length-1;i++){
    const a=bays[i],b=bays[i+1];
    if(i===2||i===6)fire(f,a,b);
    else{
      dry(f,a,b,.133,3.657,i===0?4:5,i===4?1:0);
      if(i===3||i===5)louvre(f,a+.281,b-.373,-.044,.82,2.33,.087,gloss);
      if(i===1||i===5){
        const x=a+.62;
        for(const d of [0,.236]){
          rod(f.p(x+d,-.166,.159),f.p(x+d,-.166,3.277),.043,steel,9);
          for(const h of [.573,1.916,2.824])f.rail(x+d-.077,x+d+.077,-.233,.013,h,h+.083,brushed);
        }
        f.rail(x-.283,x+.672,-.243,.043,1.082,1.748,olive);
        f.rail(x-.207,x+.607,-.257,-.194,1.124,1.708,steel);
        for(let h=1.163;h<1.322;h+=.048)f.rail(x-.144,x+.502,-.289,-.198,h,h+.018,frame);
      }
    }
    if(i===6)continue;
    for(let j=0;j<5;j++){
      const z=courses[j],t=courses[j+1];
      if(i===5||j===4)dry(f,a,b,z,t,4,2);
      else if(i===1&&j===0)grille(f,a+.101,b-.102,z,t,j+i);
      else grille(f,a+.142,b-.146,z,t,2*j+i);
    }
    dry(f,a,b,14.478,g7,4,i===0||i===5?1:2);
    for(let j=0;j<3;j++){
      const z=[g7,g8,g9][j],t=[g8,g9,roof][j];
      if(i===5||i===0&&j===1)dry(f,a,b,z,t,5,0);
      else room(f,a+.097,b-.101,z,t,(i+j)%3===1?1:0);
    }
    pier(f,a,.297,3.606,roof,brushed);
  }
  // The 480 mm parapet overhang and its soffit are visible from below.
  slab([[100.599,21.262],[101.139,21.262],roofLine[2],[100.599,74.281]],30.719,31.059,concrete,grey);
  stairHead();
}
function hotelWall(){
  const f=line([.498,74.932],[64.799,74.511]);
  const change=[0,.876,8.932,17.526,26.249,35.034,42.249,49.977,57.093,f.width];
  for(let j=0;j<change.length-1;j++){
    const a=change[j],b=change[j+1];
    if(j===7)fire(f,a,b,1.046);
    else dry(f,a,b,.071,3.657,Math.ceil((b-a)/1.37),j<3?2:0);
    for(let i=0;i<4;i++){
       if(!j||j===5||j===8)dry(f,a,b,courses[i],courses[i+1],Math.ceil((b-a)/1.173),i===2?2:3);
       else grille(f,a+.144,b-.13,courses[i],courses[i+1],i+j);
    }
    dry(f,a,b,13.259,14.478,Math.ceil((b-a)/1.561),2);
    if(j===2||j===6){
      const x=a+.578;
      rod(f.p(x,-.144,1.12),f.p(x,-.144,13.042),.089,brushed,12);
      rod(f.p(x,-.144,1.12),f.p(x,-.254,.617),.092,wire,12);
      for(let h=1.571;h<13;h+=2.867)f.rail(x-.122,x+.121,-.251,.037,h,h+.113,slate);
    }
    dry(f,a,b,14.478,g7,Math.ceil((b-a)/1.341),j%2?0:1);
    for(let i=0;i<3;i++){
      const z=[g7,g8,g9][i],t=[g8,g9,roof][i];
      if(j===0||j===5||j===8)dry(f,a,b,z,t,Math.ceil((b-a)/1.33),0);
      else room(f,a+.117,b-.117,z,t,(i+j)%2);
    }
    pier(f,a,j===0?.18:.289,.227,roof,j<4?fin:brushed);
  }
  // Above the adjoining wing. The hotel takes the ground and low roof.
  const end=line([64.799,74.511],[100.609,74.277]);
  for(let i=0;i<5;i++){
    const a=i*end.width/5,b=(i+1)*end.width/5;
    dry(end,a,b,23.374,g9,5,2);
    if(i===0||i===4)dry(end,a,b,g9,roof,4,0);
    else room(end,a+.129,b-.13,g9,roof,i%2);
    pier(end,a,.289,23.411,31.023,steel);
  }
  const join=line([64.799,74.511],[100.609,74.277]);
  join.wall(0,join.width,.19,.107,23.416,concrete);
}
export function schoolBack(){
 sidesOfBay();
 easternReturn();
 hotelWall();
}

