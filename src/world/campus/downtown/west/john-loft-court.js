// The northern face keeps the segmental arched openings up through the
// newer brick at the top. The two-bay cutback beside the glass house is
// open at the top. Controls follow the Allied photo and 2024 orthophoto.
import {B,M,v,X,Y,Z,beam,quad,slab,frame,rainpipe,rod,div,tri,place,group} from './craft.js';
import * as c from './john-loft-fabric.js';
import {loftAxis,loftOrigin,end,back,joint} from './john-loft-plan.js';

const northBays=[[5.591,2.656],[9.662,2.684],[13.716,2.654],[17.856,2.756],[22.166,2.76],[26.326,2.71]];
const stories=[
  [.091,1.361,3.729,4.816],[4.816,5.157,7.569,8.28],[8.28,8.497,10.888,11.713],
  [11.713,11.883,14.299,15.15],[15.15,15.358,17.808,18.768],
  [18.768,19.289,21.683,23.216],[23.216,23.39,25.781,27.32],
];
const south=new M(0x7d4434,.0215),old=new M(0x784538,.0215);
const bars=[0,.287,.721,1];
function north(){
  const p=.118;
  for(let [i,[z,lo,hi,h]]of stories.entries()){
    const upper=i>3,mat=upper?c.newWall:c.kiln;
    const lights=northBays.map(([t,w],k)=>[t-w/2,t+w/2,lo,hi,.202+(k%2)*.017,
      .692,bars,(i+k*4)%3?c.slate:c.glass,c.iron,17*i+k]);
    if(i<6)c.wallRun(.087,29.39,p,z,h,mat,lights,0,1);
    else {
      c.wallRun(.077,8.627,p,z,h,mat,lights.slice(0,1),0,1);
      c.wallRun(15.846,29.392,p,z,h,mat,lights.slice(3),0,1);
    }
    if(i<5)for(let j=0;j<7;j++){
      const mid=[3.431,7.677,11.682,15.77,20.025,24.213,28.654][j];
      B(mid-.534,.021,z,mid+.575,.261,h,c.wall);
      if(i===4)B(mid-.557,.005,h-.183,mid+.584,.302,h,c.red);
    }
    // Brick spandrels between the tall piers frame the sill and
    // recessed lower arch independently of the glazing.
    if(i<4)for(let [t,w]of northBays){
      B(t-.513*w,.047,h-.112,t+.513*w,.215,h+.071,south);
      B(t-.489*w,.04,h-.058,t+.489*w,.088,h-.025,c.mortar);
    }
  }
  for(let [x,u,h]of [[.033,8.702,27.37],[15.221,29.428,27.357],[29.36,back,21.899]]){
    B(x,.094,h-.319,u,.473,h-.057,c.wall);
    B(x-.022,.033,h-.064,u+.027,.519,h,c.gun);
    B(x-.04,.025,h-.053,u+.042,.057,h+.012,c.steel);
  }
  B(29.311,.108,.074,back,.432,21.816,c.wall);
  rainpipe(3.372,-.054,.233,27.369,.082,c.steel,c.iron);
  // Return at the top floor. A sloping reveal and steel blade share
  // the line of the external glass frame, opening onto the notch.
  const z=23.216,h=27.32,a=14.061,b=15.226;
  for(let y of [.115,.379]){
    let f=[v(a,y,z),v(15.848,y,z),v(15.848,y,h),v(b,y,h)];
    quad(...(y<.2?f:f.reverse()),c.newWall);
  }
  quad(v(a,.113,z),v(a,5.289,z),v(b,5.289,h),v(b,.113,h),c.grey);
  for(let y of [.193,1.427,2.871,4.298,5.37]){
    beam(v(a,y,z),v(b,y,h),.082,.148,c.black,Y);
  }
  B(8.577,.141,z,8.775,5.247,h,c.iron);
  glassWall(8.781,14.048,5.25,z,27.272,5);
  place(v(8.729,5.253),v(0,-1),()=>glassWall(0,5.124,-.019,z,27.213,4));
  B(8.488,.107,22.039,14.157,.324,23.224,c.gun);
  B(8.686,.238,22.106,14.131,5.286,22.363,c.tar);
  B(8.651,.202,22.224,8.803,5.284,23.237,c.gun);
  B(13.935,.189,22.136,14.123,5.287,23.248,c.gun);
  B(8.637,5.185,22.158,14.13,5.383,23.238,c.gun);
  B(10.98,.567,22.337,12.819,1.879,22.513,c.steel);
  B(11.015,.606,22.493,12.788,1.836,22.561,c.chalk);
}
function glassWall(l,r,y,z,h,count){
  const mat=c.grey;
  for(let i=0;i<count;i++){
    const a=div(i,count,l,r),b=div(i+1,count,l,r);
    quad(v(a,y,z),v(b,y,z),v(b,y,h),v(a,y,h),mat);
    B(a-.028,y-.058,z,a+.029,y+.084,h,c.iron);
  }
  B(r-.03,y-.057,z,r+.03,y+.094,h,c.iron);
  for(let u of [z,h-.107])B(l,y-.044,u,r,y+.09,u+.106,c.iron);
}
function rear(){
  // Local X is reversed on Cayley Lane.
  const slot=(x,w,...r)=>[end-x-w/2,end-x+w/2,...r];
  const A=end-joint;
  for(let [i,[z,lo,hi,h]]of [[.066,1.162,3.683,4.491],[4.491,4.748,7.914,8.166],
    [8.166,8.38,11.418,11.712],[11.712,11.929,14.878,15.18],[15.18,15.421,18.345,19.645]].entries()){
    const panes=[[26.676,2.13],[23.566,2.333],[20.337,2.227],[17.061,2.305],[13.941,2.232]];
    const openings=panes.map(([u,w],j)=>slot(u,w,lo,hi-.174,.142,.733,bars,j===2?c.grey:c.slate,c.iron,7*i+j));
    if(!i)openings.splice(0,1);
    c.wallRun(4.461,A,.098,z,h,c.wall,openings,0,1);
  }
  B(.001,.083,.051,4.536,.538,21.856,old);
  B(4.437,.074,.07,4.791,.667,19.627,south);
  B(.542,.024,.143,3.64,.208,2.346,c.iron);
  frame(.603,3.536,-.045,.172,2.285,.118,.194,c.pewter);
  for(let x of [.75,2.069]){
    B(x,-.008,.181,x+1.255,.113,2.142,c.gun);
    for(let i=0;i<15;i++)B(x+.043,-.025,.27+.119*i,x+1.203,.003,.332+.119*i,c.jointMetal);
  }
  // The rear of the low shop has a raised service room between the
  // two stacks of openings. The opening pattern at grade is uncertain.
  for(let [i,[z,lo,h,top]]of [[.054,1.442,3.831,4.834],[4.834,6.173,8.413,9.021],
    [9.021,9.88,12.331,12.844],[12.844,13.391,15.976,16.953]].entries()){
    const doors=[slot(10.067,1.403,lo,h,0,.704,[0,.5,1],c.blue,c.steel,i+6),
      slot(1.842,1.975,lo,h,0,.7,[0,.5,1],c.slate,c.steel,i+3)];
    if(i>0&&i<3)doors.splice(1,0,slot(5.944,1.794,lo+.018,h,0,.66,[0,.5,1],c.grey,c.gun,13+i));
    c.wallRun(A,end,.119,z,top,south,doors,1,1);
  }
  B(end-8.44,.037,.102,end-3.28,.471,4.511,c.iron);
  for(let i=0;i<17;i++){
    let z=.16+i*.239;
    B(end-8.288,.008,z,end-3.443,.078,z+.223,c.pewter);
    B(end-8.205,-.007,z+.064,end-3.538,.027,z+.078,c.steel);
  }
  for(let x of [A,8.962,21.506,end-.354])rainpipe(x,.011,.172,x<A?19.616:16.914,.064,c.zinc,c.gun);
  for(let [a,b,h]of [[0,4.624,21.906],[4.598,A,19.693],[A,end,16.983]]){
    B(a-.034,.016,h-.102,b+.037,.494,h,c.jointMetal);
    B(a-.021,.011,h-.053,b+.021,.053,h+.017,c.steel);
  }
  // Rear upper setback and the glazed room on top of the high wing.
  const offset=back-29.137;
  for(let [i,[z,lo,h,top]]of [[18.081,19.597,21.977,22.92],[22.92,23.318,25.817,27.34]].entries()){
    const lights=[26.038,21.697,17.469,13.903].map((x,k)=>slot(x,k===3?2.176:2.652,lo,h,.21,.706,bars,c.grey,c.iron,k+20));
    c.wallRun(.072,A,offset,z,top,c.newWall,lights,1,1);
  }
  B(.034,offset-.049,27.273,A+.035,offset+.304,27.402,c.gun);
}
function southWall(){
  B(.074,.018,.052,back-.312,.376,16.992,c.burnt);
  B(.028,-.013,16.915,back-.268,.472,17.05,c.gun);
  B(back-1.087,.019,16.914,back-.307,.407,17.813,old);
  for(let x of [2.317,6.813,15.964,23.414,30.741]){
    B(x,-.011,.093,x+.026,.095,16.91,c.mortar);
    for(let z of [1.456,3.77,5.19,8.773,12.337,15.845]){
      B(x-.226,-.019,z,x+.218,.051,z+.048,c.gun);
      rod(v(x,.038,z+.022),v(x,-.047,z+.022),.079,c.iron,9);
    }
  }
  // Taller blank party wall and two high vents above the south roof.
  B(.07,joint-.054,16.381,4.218,joint+.343,19.627,c.kiln);
  B(4.042,joint-.028,16.351,back-.096,joint+.399,27.314,south);
  B(3.974,joint-.096,27.286,back-.084,joint+.428,27.416,c.jointMetal);
  for(let x of [13.113,22.41]){
    B(x,joint-.187,19.541,x+1.34,joint+.081,20.39,c.iron);
    for(let i=0;i<10;i++)B(x+.052,joint-.198,19.6+i*.071,x+1.283,joint-.15,19.623+i*.071,c.gun);
  }
}
export function loftCourt(){
  group('172 and 180 John · stepped returns on Cayley Lane');
  place(v(...loftOrigin),v(...loftAxis),()=>{
    place(v(end,0),Y,north);
    place(v(end,back),v(-1,0),rear);
    place(v(0,back),v(0,-1),southWall);
  });
}

