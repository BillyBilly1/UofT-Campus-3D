// The roof room is set back from the cornice facing John Street. Its
// sloping mullions rise out of the slot on the north side and return
// into the east terrace. See 2024/25 orthos for the two green roof beds.
import {M,B,v,X,Y,Z,beam,quad,tri,slab,rim,rect,panel,frame,place,group,div,rod,rodZ,tau} from './craft.js';
import {loftAxis,loftOrigin,joint,back,end} from './john-loft-plan.js';
import * as c from './john-loft-fabric.js';

const lawn=new M(0x757f4e,.0217),dry=new M(0x868d53,.0217),dark=new M(0x666e40,.0217),
  stone=new M(0xc4bbaa,.0212),flag=new M(0xbbb5ab,.0214),eave=new M(0x353333,.359),
  cocoa=new M(0x88624d,.0218),warm=new M(0xc49763,.37927),grey=new M(0x544537,.37925);
const beds=[
 [[12.097,1.193],[15.432,1.193],[15.432,20.887],[17.164,20.887],[17.164,28.57],[12.097,28.57]],
 [[23.646,1.186],[32.697,1.186],[32.697,8.151],[27.117,8.151],[27.117,14.946],[23.646,14.946]],
];
const front=15.164,crest=16.402,base=27.079,soffit=30.988;
function lightVault(l,r,near,far,height,top){
  // Glazing inclined in the direction of the north brick reveal.
  const panes=[0,1.421,2.91,4.345,5.754,7.212,8.521,9.809,11.261,12.653,r-l];
  for(let i=1;i<panes.length;i++){
    let a=l+panes[i-1],b=l+panes[i];
    const ll=v(a,near,height),rr=v(b,near,height),lh=v(a,far,top),rh=v(b,far,top);
    quad(ll,rr,rh,lh,i%4===2?c.tint:c.glass);
    beam(ll,lh,.077,.179,c.gun,X);
    if(i===panes.length-1)beam(rr,rh,.09,.183,eave,X);
  }
  for(let t of [0,.825,1]){
    let y=div(t,1,near,far),z=div(t,1,height,top);
    B(l-.029,y-.041,z-.055,r+.035,y+.111,z+.061,c.iron);
  }
}
function glassRoom(){
  // The north and south end walls are trapezia, the other end has a
  // taller black frame that descends the sloping side into the recess.
  const l=18.15,r=33.022,far=28.843;
  lightVault(l,r,front,crest,base-.06,soffit+.078);
  for(let [x,sign]of [[l,-1],[r,1]]){
    let a=v(x,front,base-.037),b=v(x,17.718,base-.037),
      f=v(x,17.718,soffit+.019),g=v(x,crest,soffit+.019);
    const mat=x>20?c.dark:c.glass;
    quad(...(sign<0?[a,g,f,b]:[a,b,f,g]),mat);
    beam(a,g,.138,.233,c.iron,X);
    for(let k=0;k<9;k++){
      const y=div(k,9,17.717,far),t=div(k+1,9,17.717,far);
      const face=[v(x,y,base-.073),v(x,t,base-.073),v(x,t,soffit+.091),v(x,y,soffit+.091)];
      quad(...(sign>0?face:face.reverse()),k%3?c.grey:c.tint);
      B(x-.077,y-.034,base-.061,x+.082,y+.035,soffit+.054,c.iron);
    }
    B(x-.097,17.646,base-.032,x+.065,17.792,soffit+.074,c.black);
    B(x-.08,far-.062,base-.033,x+.083,far+.053,soffit+.073,c.iron);
    B(x-.043,16.231,30.233,x+.054,far+.057,30.306,c.gun);
    B(x-.046,15.203,base-.181,x+.062,far+.04,base+.046,c.gun);
    if(sign>0){
      // Paired fins read as a single deep black line in the north shot.
      for(let [u,offset]of [[33.132,.023],[33.458,-.065]]){
        const start=v(u,14.063+offset,23.19),finish=v(u,16.473+offset,31.098);
        beam(start,finish,.138,.227,c.iron,X);
        for(let i=0;i<6;i++){
          let p=start.add(finish.sub(start).scale(.084+i*.167));
          beam(p.sub(v(.329,0,0)),p.add(v(.027,0,0)),.082,.064,c.gun,Y);
        }
      }
    }
  }
  for(let i=0;i<11;i++){
    const a=div(i,11,l,r),b=div(i+1,11,l,r);
    quad(v(b,far,base-.081),v(a,far,base-.081),v(a,far,soffit+.064),
      v(b,far,soffit+.064),i===5?c.glass:c.grey);
    B(a-.041,far-.131,base-.083,a+.044,far+.052,soffit+.11,c.iron);
    B(a,far-.104,29.909,b,far+.027,29.966,c.gun);
  }
  // Fit out only the volumes directly visible through the perimeter.
  B(18.243,15.281,base-.121,32.96,28.827,base+.038,c.pine);
  B(20.471,19.548,base+.031,26.115,25.733,31.152,grey);
  B(26.111,20.691,base+.033,29.018,24.873,31.07,warm);
  for(let x of [19.631,24.036,28.766,31.502]){
    for(let t of [17.994,26.743]){
      B(x-.125,t-.107,base+.018,x+.128,t+.101,31.07,c.pine);
      B(x-.178,t-.156,30.703,x+.173,t+.153,30.918,c.iron);
    }
    B(x-.111,16.056,30.766,x+.128,28.784,31.071,c.husk);
    for(let t of [18.143,26.136]){
      for(let p of [-.757,.778]){
        rodZ(x+p,t,base+.038,base+.788,.046,c.gun,7);
        rodZ(x+p,t,30.19,30.992,.007,c.iron,6);
      }
      B(x-.948,t-.423,base+.758,x+.976,t+.448,base+.834,c.birch);
      B(x-.813,t-.063,30.148,x+.836,t+.062,30.248,c.gun);
      B(x-.787,t-.051,30.133,x+.809,t+.051,30.167,c.lamp);
    }
  }
  for(let y of [20.253,22.476,24.387]){
    B(29.07,y-.036,base,32.502,y+.022,base+2.357,c.grain);
    B(29.092,y-.047,base+2.314,32.511,y+.036,base+2.481,c.iron);
  }
  // Dark metal fascia, pale membrane and narrow standing seams.
  const edge=rect(17.917,15.608,33.241,29.019);
  slab(edge,soffit,31.287,eave,c.tar,c.birch);
  rim(edge,31.259,31.579,.136,eave);
  B(18.163,15.837,31.278,33.029,28.803,31.337,c.pavement);
  for(let i=1;i<=9;i++){
    const x=div(i,10,18.195,32.951);
    B(x,15.837,31.332,x+.029,28.789,31.345,c.tiles);
  }
  for(let x of [18.732,32.264])for(let y of [16.32,28.154]){
    rodZ(x,y,31.328,31.356,.113,c.zinc,12);
    rodZ(x,y,31.354,31.364,.084,c.iron,12);
  }
}

function roof(){
  const h=27.006;
  const p=[[joint+.076,.312],[33.351,.312],[33.351,8.727],[28.246,8.727],
    [28.246,15.167],[33.351,15.167],[33.351,29.071],[joint+.076,29.071]];
  slab(p,26.714,h,c.cap,c.tar,c.cap);
  for(let [x,y,r,s]of [[11.833,.554,32.879,8.397],[11.848,8.392,27.789,15.31],[11.873,15.295,17.999,28.838]]){
    B(x,y,h-.014,r,s,base-.015,c.pavement);
  }
  // Outer stone and metal curbs around terrace and lightwell.
  for(let [a,b]of [[[33.192,.313],[33.192,8.727]],[[33.192,8.727],[28.251,8.727]],
    [[28.251,8.727],[28.251,14.238]],[[28.251,14.238],[33.209,14.238]]]){
    const m=v(...a,27.188),n=v(...b,27.188);
    beam(m,n,.444,.193,c.gun,Z);
    beam(m.add(v(0,0,.223)),n.add(v(0,0,.223)),.047,.226,c.steel,Z);
  }
  B(28.189,14.16,26.814,33.299,15.261,base,c.gun);
  for(let [i,path]of beds.entries()){
    slab(path,base-.029,base+.065,c.cap,i?dark:lawn);
    rim(path,base-.009,base+.081,.061,c.steel);
    // Tray seams and planting patches under the parapet. Precise
    // species and seasonal coverage are not in the orthophoto.
    let n=i?12:34;
    for(let j=0;j<n;j++){
      const t=1.683+j*.753,y=t+.337;
      const a=i?23.753:12.169,r=i?j>7?27.051:32.59:15.36;
      if(i&&j===8)continue;
      B(a,t,base+.061,r,t+.019,base+.071,dry);
      for(let k=0;k<5;k++){
        const x=div((j*17+k*11)%47,47,a+.124,r-.16);
        const z=base+.069,s=.041+.011*((k*13+j)%5),p=v(x,y-.224+.103*k,z);
        const mat=k%3===0?lawn:k%2?dry:dark;
        for(let g=0;g<4;g++){
          let q=v(Math.cos(k+g*1.59),Math.sin(k+g*1.59),0),u=q.cross(Z);
          const tip=p.add(q.scale(s*1.184)).add(v(0,0,s));
          tri(p.sub(u.scale(.019)),tip,p.add(u.scale(.017)),mat);
        }
      }
    }
  }
  // Pale pavers extend to the pergola supports.
  for(let j=0;j<20;j++){
    const y=2.131+j*.653;
    for(let i=0;i<12;i++){
      const x=15.494+i*.672;
      B(x,y,base-.022,x+.664,y+.645,base+.007,(i+3*j)%7===2?flag:stone);
    }
  }
  const z=base+.007,h1=29.983;
  const posts=[[18.656,4.14],[21.014,4.14],[23.352,4.14],
    [18.656,8.899],[21.014,9.747],[23.352,9.756]];
  for(let [u,t]of posts){
    B(u-.037,t-.044,z-.051,u+.044,t+.046,h1,c.gun);
    B(u-.104,t-.113,z-.026,u+.099,t+.114,z+.069,c.steel);
  }
  for(let [i,j]of [[0,1],[1,2],[2,5],[5,4],[4,3],[3,0],[1,4]]){
    beam(v(...posts[i],h1),v(...posts[j],h1),.121,.094,c.gun,Z);
  }
  for(let t of [5.351,6.441,7.756,8.869]){
    B(18.614,t-.045,h1-.063,23.384,t+.057,h1+.025,c.gun);
  }
  // Furniture location varies between the two editions of the imagery.
  // The round top on the far edge recurs in 2024 and 2025.
  for(let [u,t,r]of [[21.642,12.036,.559],[20.932,6.552,.701]]){
    rodZ(u,t,z,z+.088,.326,c.cap,15);
    rodZ(u,t,z+.083,z+.694,.062,c.gun,10);
    rodZ(u,t,z+.683,z+.754,r,stone,19);
  }
  for(let [u,t,a]of [[16.602,4.848,-1.43],[16.623,6.626,-1.56],[16.574,8.516,-1.49],
    [20.821,7.827,3.04],[19.659,6.627,-1.27],[22.168,6.476,1.604],[21.728,10.887,.078],
    [21.625,13.241,3.101],[18.47,3.318,.152],[20.917,3.425,-.052]]){
    place(v(u,t,z),v(Math.cos(a),Math.sin(a)),()=>{
      for(let x of [-.241,.243]){
        beam(v(x,-.264,-.003),v(x,-.187,.463),.047,.051,c.gun,X);
        beam(v(x,.27,-.003),v(x,.196,.476),.046,.047,c.gun,X);
        beam(v(x,-.213,.38),v(x,-.321,.836),.038,.039,c.iron,X);
      }
      for(let j=0;j<5;j++){
        const y=-.221+.096*j;
        B(-.288,y,.433,.29,y+.087,.493,cocoa);
      }
      for(let j=0;j<3;j++){
        const y=-.274-.021*j;
        B(-.287,y,.568+.092*j,.288,y+.03,.648+.092*j,c.husk);
      }
    });
  }
  // A low parapet and thin screened guard are distinct at the south edge.
  for(let j=0;j<=19;j++){
    const y=div(j,19,.874,28.459);
    B(11.794,y-.027,27.238,11.855,y+.029,28.128,c.iron);
  }
  B(11.782,.854,28.094,11.87,28.483,28.153,c.gun);
  quad(v(11.813,.854,27.311),v(11.813,.854,28.097),v(11.813,28.483,28.097),v(11.813,28.483,27.311),c.dark);
}
export function loftGlass(){
  group('180 John · sloping roof glazing and two green terraces');
  place(v(...loftOrigin),v(...loftAxis),()=>{roof();glassRoom()});
}

