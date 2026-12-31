// AGO expansion. Deliberately model a construction phase: the south
// terrace has the first pearl ceramic profiles. A white weather barrier,
// exposed structure and hoist remain on the McCaul side. November 2026
// photographs supersede the older fully clad planning illustrations.
import {
  M,B,X,Y,Z,v,group,quad,tri,face,panel,place,span,emitter,rod,rodZ,
  beam,rim,rect,slab,tube,mix,div,pi,tau,text,frame,rainpipe,flasher,
  walnut,cedar,alloy,zinc,iron,black,brass,rubber,lead,ash,oak,cream,ivory,
  highGlass,clear,shield,lamp,stone,snow,sill,maple,granite,shell,soot,
  airUnit,
} from './craft.js';
const pearl = [0xe1dfdc,0xdedcd8,0xd1cfcd,0xe5e0d9].map(c=>new M(c,.365)),
  frost = new M(0xdeddd7,.0214),coat=new M(0xcfcfc9,.0214),
  rib = new M(0x9d9a92,.383),leadWhite=new M(0xe0e1da,.454),dark=new M(0x58544f,.391),
  faceboard = new M(0xb9b7ad,.0214),roof=new M(0xa09994,.0213),
  board = new M(0xcfb589,.0218),insulation=new M(0x95835f,.0214),
  steel = new M(0x70645f,.431),primer = new M(0x78432f,.038),
  cage = new M(0xdd6426,.418),yellow=new M(0xdeac3b,.439),blue=new M(0x3b5166,.0219),
  cast=new M(0xb9b2a6,.0214),wrap=new M(0xe8e4dc,.0219),galv=new M(0xa4a099,.431);
function fluted(a,b,z,h){
  const n=Math.round((b-a)/.423),m=Math.round((h-z)/1.559);
  for(let i=0;i<n;i++) {
    const l=div(i,n,a,b),r=div(i+1,n,a,b);
    const colour=pearl[(i*11+Math.floor(i/3))%4];
    for(let j=0;j<4;j++){
      const at=(u,t)=>v(div(u,4,l,r),-.104-.084*Math.sin(pi*u/4),t);
      quad(at(j,z),at(j+1,z),at(j+1,h),at(j,h),colour);
    }
  }
  for(let j=0;j<=m;j++){
    const t=div(j,m,z,h);
    B(a,-.195,t,b,-.094,t+.022,rib);
  }
}
function jointed(a,b,z,h,d=-.123){
  panel(a,b,d+.018,z,h,wrap);
  const n=Math.round((b-a)/2.308),m=Math.round((h-z)/1.746);
  for(let i=1;i<n;i++){
    const x=div(i,n,a,b);
    panel(x-.022,x+.02,d,z,h,coat);
  }
  for(let i=1;i<m;i++){
    const t=div(i,m,z,h);
    panel(a,b,d-.009,t,t+.044,coat);
  }
}
function clips(a,b,z,h,n,membrane=insulation) {
  B(a,-.057,z,b,.106,h,membrane);
  for(let i=0;i<n;i++){
    const u=div(i+.5,n,a,b);
    B(u-.023,-.197,z,u+.026,-.047,h,steel);
    B(u-.051,-.217,z,u+.052,-.188,h,alloy);
    for(let k=z+.238;k<h-.18;k+=1.98)B(u-.1,-.142,k,u+.095,-.04,k+.126,galv);
  }
}
function Ibeam(x,y,z,t,scale=1){
  B(x-.127*scale,y-.042,z,x+.131*scale,y+.042,t,steel);
  for(let u of [-1,1])B(x+u*.119*scale-.028,y-.124*scale,z,x+u*.119*scale+.021,y+.127*scale,t,primer);
}
function cantilever(){
  // Three setbacks above the older south wing. The stepped section does
  // not fill the reveal between the Grange and the George Reid building.
  B(612.977,-1067.011,.084,631.674,-1040.361,15.369,frost);
  B(610.625,-1066.945,.077,613.043,-1040.391,18.735,cast);
  B(631.59,-1063.814,.068,638.817,-1046.492,12.325,cast);
  B(613.114,-1066.959,15.339,631.616,-1057.492,25.818,coat);
  B(613.127,-1057.498,15.218,648.832,-1047.747,36.771,frost);
  B(631.577,-1061.885,12.301,635.609,-1054.994,23.527,cast);
  B(613.118,-1047.794,15.317,647.976,-1040.382,42.308,coat);
  span([613.153,-1066.959],[631.611,-1066.959],w=>{
    clips(0,w,12.021,18.412,22,frost);
    fluted(0,w,18.426,25.824);
  });
  span([631.622,-1066.948],[631.622,-1061.816],w=>fluted(0,w,18.499,25.814));
  span([613.143,-1057.486],[648.829,-1057.486],w=>{
    fluted(.011,22.756,25.873,36.714);
    clips(22.752,w,25.897,36.667,17);
    jointed(18.571,w,14.319,23.718);
  });
  span([613.153,-1047.774],[633.656,-1047.774],w=>clips(0,w,36.811,42.36,25,wrap));
  for(const [a,y,b,h,z] of [[613.122,-1066.945,631.612,-1057.43,25.805],
      [613.126,-1057.52,648.778,-1047.713,36.769],[613.126,-1047.793,635.009,-1040.382,42.301]]){
    B(a,y,z-.015,b,h,z+.086,roof);
    for(let x=a+.298;x<b-.113;x+=1.466)B(x,y+.061,z+.071,x+.024,h,z+.102,galv);
    for(let x=a+.393;x<b;x+=2.189)Ibeam(x,y+.251,z+.011,z+1.347,.352);
    for(let v of [.563,1.307])B(a+.066,y+.193,z+v,b-.177,y+.309,z+v+.063,yellow);
  }
  // Round exhaust stack and steel banding seen from Grange Park.
  rodZ(630.451,-1047.652,36.759,43.726,.751,alloy,22);
  rodZ(630.451,-1047.652,43.729,43.827,.669,lead,22);
  for(let j=0;j<8;j++)rodZ(630.451,-1047.652,37.093+j*.899,37.167+j*.899,.81,zinc,22);
  for(const z of [39.296,42.474])B(630.281,-1047.23,z,630.633,-1045.71,z+.194,galv);
}
function roofHoist(){
  // McCaul side access mast. The short racks and rails are tied to each
  // concrete floor, with a separate working cage, gates and temporary deck.
  const x=649.634,y=-1024.664,w=1.234,t=1.461;
  for(let u of [x-w/2,x+w/2])for(let a of [y-t/2,y+t/2])B(u-.052,a-.062,.164,u+.052,a+.046,47.391,yellow);
  for(let i=0;i<30;i++){
    const z=.307+1.566*i;
    B(x-w/2,y-t/2,z,x+w/2,y+t/2,z+.116,steel);
    for(let k of [-1,1]){
      const u=x+k*w/2;
      beam(v(u,y-t/2,z+.072),v(u,y+t/2,z+1.564),.071,.068,yellow,X);
      beam(v(x-w/2,y+k*t/2,z+.116),v(x+w/2,y+k*t/2,z+1.554),.071,.063,cage,Y);
    }
  }
  for(let z=2.987;z<44;z+=5.817)B(647.733,y-.113,z,649.671,y+.118,z+.164,steel);
  B(648.976,y+1.026,21.027,650.643,y+3.529,23.762,lead);
  B(648.834,y+.794,20.947,650.795,y+3.824,21.163,cage);
  B(648.874,y+.838,23.716,650.772,y+3.767,23.937,cage);
  span([650.641,y+.829],[650.641,y+3.712],w=>{
    for(let j=0;j<15;j++){
      const p=div(j,14,.054,w-.091);
      B(p,-.095,21.146,p+.048,.035,23.811,cage);
    }
    for(let j=0;j<7;j++)B(0,-.121,21.213+j*.394,w,.04,21.268+j*.394,cage);
  });
}
function addition(){
  // Retained masonry backing at the west, service tower at the north.
  const west=[[608.037,-1040.331],[634.904,-1040.327],[634.858,-1014.212],
    [609.763,-1014.189],[609.848,-1020.263],[607.839,-1020.273]];
  slab(west,.066,17.894,frost,roof);
  rim(west,17.837,18.144,.21,coat);
  B(607.991,-1040.106,13.637,612.861,-1020.492,17.248,frost);
  B(614.675,-1040.358,17.882,635.126,-1019.663,31.827,wrap);
  span([614.675,-1019.663],[614.675,-1040.358],w=>{
    clips(.082,w-.157,17.931,31.758,23,coat);
  });
  const core=[[634.923,-1048.124],[647.908,-1048.071],[648.132,-1015.303],
    [644.076,-1004.504],[634.758,-1004.513]];
  slab(core,14.288,45.907,faceboard,roof);
  B(635.106,-1047.792,.05,648.171,-1014.327,15.36,cast);
  B(634.763,-1039.905,.188,635.487,-1014.481,14.687,cast);
  B(634.798,-1015.068,13.989,647.634,-1011.608,33.27,frost);
  // Offset plant screens, open top posts and skeleton frame.
  B(635.073,-1047.861,45.721,648.005,-1014.731,46.071,roof);
  for(const x of [635.301,641.337,647.871]){
    for(let i=0;i<=5;i++){
      const y=div(i,5,-1047.778,-1015.014);
      Ibeam(x,y,46.023,48.344,1.272);
      B(635.238,y-.114,48.073,647.977,y+.118,48.344,steel);
    }
    B(x-.126,-1047.85,48.041,x+.123,-1014.914,48.313,steel);
  }
  for(const y of [-1038.446,-1028.411,-1021.581]){
    B(638.002,y,46.036,643.743,y+4.172,47.76,faceboard);
    B(637.903,y-.112,47.682,643.818,y+4.293,47.856,alloy);
  }
  for(const [a,b,z,h] of [[0,19.937,15.116,42.194],[25.588,32.776,15.119,44.871]])
    span([648.011,-1047.903],[648.132,-1015.289],w=>jointed(a,b,z,h,-.178));
  span([648.164,-1028.118],[648.164,-1022.318],w=>{
    B(0,-.119,15.147,w,.045,45.782,dark);
    for(let i=0;i<6;i++){
      const h=div(i,6,15.137,45.781);
      B(-.082,-.349,h,w+.097,.072,h+.335,steel);
      B(-.039,-.384,h+.341,w+.073,.076,h+.438,board);
      for(let x of [.113,2.959,w-.131])Ibeam(x,-.264,h+.348,h+5.24);
      beam(v(.111,-.274,h+.422),v(2.917,-.271,h+5.061),.091,.121,primer,Y);
    }
  });
  span([644.076,-1004.504],[634.758,-1004.513],w=>{
    jointed(.011,w-.018,16.583,44.822);
    clips(0,w,44.831,45.844,12);
  });
  span([648.132,-1015.303],[644.076,-1004.504],w=>jointed(.044,w-.055,15.307,45.814));
  span([634.758,-1004.513],[634.922,-1048.124],w=>{
    jointed(.062,14.933,16.703,45.861);
    clips(14.94,w-.033,31.844,45.843,27,coat);
    for(let i=0;i<6;i++){
      const z=17.816+4.396*i;
      B(8.083,-.287,z,10.171,-.112,z+1.462,lead);
      B(8.148,-.315,z+.106,10.126,-.296,z+1.314,shield);
    }
  });
  for(const [y,z] of [[-1035.441,31.867],[-1027.314,31.867]]){
    B(620.557,y,z,627.036,y+3.168,z+.346,cast);
    for(let x=620.804;x<627;x+=1.526)B(x,y,z+.33,x+.179,y+3.082,z+.63,board);
  }
}
export function reiss(){
  group('AGO / Dani Reiss south terraces · partial ceramic rain screen');
  cantilever();
  group('AGO / Dani Reiss construction · sheathing, steel frame and McCaul hoist');
  addition();
  roofHoist();
}

export function constructionYard(){
  group('AGO / construction compound and material gate');
  const yard=[[645.618,-1024.021],[691.041,-1023.269],[690.947,-1010.693],[645.577,-1011.089]];
  slab(yard,.132,.229,cast,soot);
  const hoarding=(a,b,gate)=>{
    span(a,b,w=>{
      const n=Math.round(w/1.226);
      for(let i=0;i<n;i++){
        const l=div(i,n,0,w),r=div(i+1,n,0,w);
        B(l,-.011,.123,r,.096,.418,cast);
        B(l,.019,.372,r-.011,.112,2.734,gate?blue:faceboard);
        B(l,-.032,.188,l+.047,.145,2.824,galv);
        B(l,.012,2.696,r,.167,2.838,rib);
        if(gate){
          B(l,-.105,.392,r,-.021,.498,zinc);
          B(l,-.105,2.606,r,-.032,2.714,zinc);
          if(i%3===0)beam(v(l,-.068,.41),v(r,-.068,2.673),.059,.067,alloy,Y);
        }
      }
      if(!gate)return;
      B(1.307,-.073,1.224,2.097,-.01,2.327,snow);
      panel(1.354,2.045,-.081,2.021,2.251,cage);
      for(let j=0;j<6;j++)panel(1.421,1.943,-.086,1.868-j*.094,1.897-j*.094,lead);
      B(w-2.131,-.063,1.097,w-.94,.032,2.034,wrap);
      text('AGO',w-1.546,-.081,1.691,.86,.393,blue);
      for(let k=0;k<3;k++)panel(w-1.963,w-1.116,-.077,1.432-k*.081,1.457-k*.081,lead);
    });
  };
  hoarding([650.228,-1022.953],[690.998,-1022.482],false);
  hoarding([690.998,-1022.482],[690.953,-1010.718],true);
  for(let i=0;i<4;i++){
    const x=657.811+5.188*i;
    for(let k=0;k<5+i;k++){
      const z=.253+k*.119;
      B(x,-1021.548,z,x+4.506,-1019.113,z+.108,k%3?board:wrap);
    }
    for(let t of [.804,3.746])B(x+t,-1021.583,.25,x+t+.108,-1019.066,.303+(5+i)*.119,blue);
  }
  for(const y of [-1018.136,-1017.401,-1016.746])for(let k=0;k<3;k++)
    rod(v(671.052,y,.447+k*.398),v(683.511,y,.447+k*.398),.187,alloy,10);
  B(681.177,-1014.994,.204,687.772,-1011.266,2.977,wrap);
  B(681.038,-1015.069,2.942,687.861,-1011.168,3.141,galv);
  for(let x of [681.714,684.337])B(x,-1015.021,1.421,x+1.684,-1014.912,2.392,blue);
  B(653.251,-1017.968,.209,656.638,-1011.783,2.836,primer);
  for(let y=-1017.861;y<-1011.917;y+=.367)B(656.618,y,.259,656.723,y+.069,2.793,steel);
}
