import {
  B,v,M,quad,bay,plate,slab,ccw,strip,span,pole,rod,type,group,aluminium,
  gasket,steel,nickel,tube,emitter,bitumen,white,concrete,
  bronze,soffit,grout,warm,led,vision,
} from './construction.js';
import {
  paving,podium,garage,loading,parkIntake,intakeGrade,dockGrade,yardGrade,depot,lowerDeck,
} from './bell-plan.js';
import { quartz,marble,mosaic,bronzeTrim,mullion } from './bell-walls.js';
const road=new M(0x4d4e50,.0213),tread=new M(0x858381,.0214),
  cream=new M(0xe3ded0,.0212),yellow=new M(0xd49121,.27),caution=new M(0xe1ae2a,.319),
  red=new M(0x8c2935,.355),green=new M(0x11685a,.353),glow=new M(0x8dedcf,1.579),
  panel=new M(0x252729,.325),temp=new M(0x666b6d,.345),stop=new M(0xeb443a,1.465),
  blue=new M(0x23375d,.291),metal=new M(0x676461,.471);
function line(l,b,r,t,grade,g) {
  const points=[[l,(b+t)/2],[r,(b+t)/2]],z=[grade(l),grade(r)];
  const offset=h=>[z[0]+h,z[1]+h];
  strip(points,(t-b)*.5,(b-t)*.5,offset(-.237),z,road,grout,soffit);
  const n=Math.ceil((r-l)/.356);
  for(let i=1;i<n;i++){
    const x=l+i*(r-l)/n,z=grade(x);
    if(g)B(x-.015,b+.305,z-.006,x+.019,t-.29,z+.008,tread);
    if(i%4===0&&i<n-2)B(x-.049,b+.384,z+.001,x+.049,b+.461,z+.019,caution);
  }
  if(g){
    for(const d of [-.07,.073])strip(points,d+.04,d-.04,offset(.002),offset(.009),yellow,road,null);
  }
}
function barrier(x,y,z) {
  pole(x,y,z,z+.089,.174,metal,12);
  pole(x,y,z+.083,z+1.137,.129,nickel,12);
  pole(x,y,z+1.125,z+1.176,.134,aluminium,12);
  pole(x,y,z+1.176,z+1.202,.117,metal,12);
}
function ramp(p,g) {
  const [l,b,r,t]=p,m=(b+t)/2,grade=g?intakeGrade:dockGrade;
  const s=g?1356.18:1357.28,e=g?1377.73:1377.07;
  for(const [a,v]of [[l,s],[s,e],[e,r]])line(a,b,v,t,grade,g);
  for(const d of [-1,1]){
    const y=d===1?t:b,last=d===1&&!g?1370.782:r;
    const z=grade(last),start=grade(s);
    const low=g?paving+.572:paving+.109;
    // The concrete retaining face and cap remain outside the clear lanes.
    for(const [a,v]of [[l,s],[s,last]]){
      const marks=[[a,y],[v,y]];
      strip(marks,.106,-.108,[grade(a)-.302,grade(v)-.302],[low,low],marble,tread,soffit);
      strip(marks,.122,-.122,low-.022,low+.034,quartz[0],quartz[1],null);
      strip(marks,.187,-.175,[grade(a)-.028,grade(v)-.028],[grade(a)+.144,grade(v)+.144],tread);
    }
    if(g) {
      const count=12;
      for(let i=0;i<=count;i++)pole(s+.52+(last-s-.76)*i/count,y,low-.035,low+.749,.036,steel,7);
      for(const h of [.352,.747])tube(v(s+.38,y,low+h),v(last-.114,y,low+h),.04,nickel,8);
    }else{
      B(1358.134,y-.137,low,last,y+.095,podium,concrete);
      for(let x=1359.36;x<last;x+=1.497){
        B(x-.012,y-.142,low,x+.011,y+.101,podium,grout);
      }
    }
  }
  for(const y of [b+.529,t-.488])barrier(1357.47,y,grade(1357.47));
}
function intake() {
  group('Bell Trinity Square • Bay parking ramp / north return');
  ramp(parkIntake,true);
  const [l,b,r,t]=parkIntake,m=(b+t)*.5;
  for(const [y,post] of [[b,-1],[t,1]]){
    B(1373.991,y-.161,paving+.612,1374.237,y+.179,3.336,steel);
    B(1373.994,y-.063,3.22,1374.118,y+.07,4.011,mosaic);
    B(1374.019,y-.14,4.003,1374.266,y+.157,4.086,bronzeTrim);
  }
  span([1373.947,t],[1373.947,b],n=>{
    B(-.193,0,3.201,n+.18,.307,4.032,blue);
    B(-.14,-.032,3.255,.74,.052,3.988,green);
    type('P',.311,-.081,3.622,.406,.49,white,1,.052,aluminium);
    type('483 BAY STREET',n*.548,-.042,3.628,4.054,.361,white,0,.045,aluminium);
    for(let j=0;j<2;j++){
      const x=(j+.5)*n/2;
      B(x-.437,-.031,2.791,x+.441,.129,3.21,panel);
      if(j===1){
        B(x-.046,-.086,2.876,x+.034,-.035,3.179,glow);
        tube(v(x-.148,-.065,3.011),v(x,-.065,2.879),.037,glow,6);
        tube(v(x+.154,-.065,3.011),v(x,-.065,2.879),.037,glow,6);
      }else {
        for(const d of [-1,1])tube(v(x-.146,-.066,3+d*.127),v(x+.148,-.065,3-d*.127),.034,stop,6);
      }
    }
  });
  slab(lowerDeck,garage-.322,garage,road,concrete,soffit);
  slab(lowerDeck,-.603,-.146,grout,concrete,soffit);
  let i=0;
  for(const [a,b]of lowerDeck.map((a,i)=>[a,lowerDeck[(i+1)%lowerDeck.length]])){
    if(i++===5)continue;
    const f=bay(a,b);
    f.front(0,f.n,0,garage,-.59,tread);
    f.box(0,-.036,garage+.819,f.n,.026,garage+.956,yellow);
    f.box(0,-.026,garage+1.471,f.n,.023,garage+1.529,marble);
  }
  for(const x of [1381.967,1389.94,1397.531]){
    B(x-.214,-1175.482,-.884,x+.245,-1158.691,-.592,concrete);
    for(const y of [-1160.715,-1164.875,-1173.487]){
      B(x-.153,y-.849,-.966,x+.159,y+.898,-.883,steel);
      B(x-.097,y-.765,-.995,x+.109,y+.798,-.955,led);
    }
  }
  for(const y of [-1160.781,-1164.497]){
    for(const x of [1379.114,1389.511])for(let j=0;j<3;j++)B(x+j*.689,y-.055,garage+.001,x+j*.689+.49,y+.057,garage+.009,white);
    const d=y< -1162?1:-1;
    B(1386.138,y-.049,garage+.003,1388.442,y+.058,garage+.009,white);
    for(let s of [-1,1])tube(v(1387.302+d*1.128,y,garage+.013),v(1387.302+d*.722,y+s*.362,garage+.013),.034,white,5);
  }
  // Ticket pedestals and transverse arms delimit the non-public garage.
  B(1379.967,m-.407,garage,1385.692,m+.404,garage+.202,concrete);
  for(const x of [1380.619,1384.758]){
    const s=x<1383?-1:1;
    B(x-.206,m-.319,garage+.188,x+.206,m+.313,garage+1.473,mosaic);
    B(x-.231,m-.352,garage+.876,x+.239,m+.355,garage+1.428,tread);
    B(x-.156,m+s*.36-.018,garage+1.064,x+.144,m+s*.36+.029,garage+1.265,blue);
    B(x-.061,m-.022+(s<0?-3.274:0),garage+1.047,x+.067,m+.032+(s>0?3.274:0),garage+1.21,white);
    for(let i=0;i<5;i++)B(x-.071,m+s*(.62+i*.553)-.111,garage+1.038,x+.074,m+s*(.62+i*.553)+.096,garage+1.216,red);
    pole(x,m+.01,garage+1.452,garage+1.549,.125,stop,10);
  }
  B(1386.342,-1171.472,garage,1394.887,-1166.693,-.607,tread);
  B(1386.29,-1171.49,garage+.921,1394.912,-1166.621,garage+1.097,yellow);
  B(1386.24,-1171.49,garage+1.222,1394.92,-1166.62,garage+1.306,white);
}
function dock() {
  group('Bell Trinity Square • Eaton Centre loading entrance');
  ramp(loading,false);
  const [l,b,r,t]=loading;
  const z=dockGrade(r),h=podium-.052;
  // A rise between the two double-height structural piers carries a
  // separate white loading sign. The approach continues around the bend.
  B(1358.41,b-.16,h,r,t+.011,podium-.001,soffit);
  B(1358.45,b-.147,h,1359.461,t+.608,podium+.76,quartz[1]);
  span([1358.282,t+.067],[1358.282,b-.049],n=>{
    B(0,-.047,h-.026,n,.248,h+.854,cream);
    type('Toronto Eaton Centre',2.759,-.073,h+.419,3.267,.304,panel,0,.03,steel);
    type('SHIPPING / RECEIVING',5.819,-.075,h+.398,2.567,.19,panel,0,.033,steel);
    const u=.596,k=h+.473;
    tube(v(u-.296,-.067,k+.118),v(u,-.067,k-.105),.057,mosaic,5);
    tube(v(u,-.067,k-.105),v(u+.209,-.067,k+.051),.047,mosaic,5);
    tube(v(u+.002,-.069,k-.092),v(u-.148,-.078,k+.148),.042,mosaic,5);
  });
  const corner=(i,j)=>{
    const x=1370.782+(r-1370.782)*i/6,y=t+5.727*j/6;
    return v(x,y,yardGrade(x,y));
  };
  for(let i=0;i<6;i++)for(let j=0;j<6;j++)
    quad(corner(i,j),corner(i+1,j),corner(i+1,j+1),corner(i,j+1),road);
  B(1370.776,-1207.573,z-.22,r,-1195.97,z,road);
  B(1370.77,t-.029,z-.296,1370.894,-1195.97,h,tread);
  B(r-.113,b-.03,z-.233,r+.023,-1195.97,h,tread);
  B(1370.781,-1196.064,z,r,-1195.91,h,steel);
  B(1370.775,t,h,r,-1195.97,podium,soffit);
  // The published Marriott delivery instructions specify a left turn.
  // The chevrons, guard rails and cable tray are inferred. Do not place
  // tenant names or dock numbers beyond the verified entrance sign.
  span([r-.118,t+1.263],[r-.118,b+.122],n=>{
    B(.213,-.062,z+.323,n-.016,.004,z+.731,steel);
    for(let x=.311;x<n;x+=1.914) {
      B(x-.088,-.133,z+.043,x+.063,-.011,z+.734,metal);
      B(x-.083,-.149,z+.494,x+.069,-.107,z+.644,caution);
    }
    for(const x of [2.69,3.585,4.477,5.368,6.265]) {
      B(x-.414,-.03,z+1.196,x+.422,.027,z+2.224,caution);
      const a=z+1.706;
      for(const d of [-1,1]){
        const p1=v(x-.311,-.036,a),p2=v(x+.031,-.036,a),
          p3=v(x+.336,-.036,a+d*.454),p4=v(x+.011,-.036,a+d*.454);
        if(d>0)quad(p1,p2,p3,p4,panel);
        else quad(p4,p3,p2,p1,panel);
      }
    }
    for(let j=0;j<3;j++)B(.027,-.079,h-1.269+j*.205,n+.034,-.007,h-1.146+j*.205,metal);
  });
  for(let j=0;j<3;j++){
    const x=1376.224-j*.174;
    tube(v(x,-1219.922,h-.338),v(x,-1196.057,h-.338),.057,steel,7);
  }
  for(const y of [-1200.637,-1208.53]) {
    B(1370.844,y-.184,h-.353,r,y+.162,h,concrete);
    B(1372.821,y-.093,h-.419,r-2.286,y+.101,h-.345,warm);
  }
  for(let j=0;j<4;j++){
    const x=1360.152+j*4.371;
    B(x-.182,b,h-.192,x+.238,t,h,marble);
    B(x-.073,b+1.651,h-.263,x+.109,t-1.642,h-.176,warm);
    for(const y of x>1370.782?[b+.273]:[b+.273,t-.263])B(x-.202,y-.073,dockGrade(x),x+.124,y+.068,dockGrade(x)+.683,caution);
  }
  for(let i=0;i<20;i++)B(1370.882,-1196.229,z+i*.221,r-.106,-1196.057,z+i*.221+.168,metal);
}
export function bellBays(){intake();dock()}
