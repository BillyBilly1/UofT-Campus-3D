// The canopy and parking entrance have different roof pitches. The
// airport-style porte cochère belongs to the building, not this ramp.
import {
 v,M,B,tri,quad,span,group,pole,tube,plate,slab,strip,bay,brass,steel,concrete,
 aluminium,bronze,led,gasket,white,warm,nickel,type,between,near,TAU,emitter,
 teak,elm,rod,disk,sides,curtain,inset,ccw,stations,
} from './construction.js';
import {
 parcel,forecourt,westFace,poolEnd,hotelBase,cuts,rampOutline,rampLedges,driveHeight as drive,
 drivewayLights,yardTrees,piers,shelters,gates,signs,grassHeight as z,
} from './marriott-plan.js';
import {ring} from './navigation.js';
import {
  tile,polished,shell,warmGrey,darkSand,cap,plaster,joint,
  lighter,slate,brassTrim,blueTrim,glass,recess,film,clear,
  curtainSheer,greyLining,sun,warmLamp,trim,light,interior,shade,
  red,ruby,cherry,pink,pine,sage,globe,emblem,
} from './marriott-stone.js';
import {
  northWest,southWest,southElbow,northElbow,terraceOne,terraceTwo,terraceThree,
  incline,tall,pent,northOrients,southOrients,risers,roofPlan,roofWest,roofEast,
} from './marriott-survey.js';
const road=new M(0x7e7c78,.0213),asphalt=new M(0x686967,.0213),
  iron=new M(0x666666,.362),paint=new M(0xe9ddc8,.437),
  taxi=new M(0xd0a33c,.449),orange=new M(0xe79940,.435),
  lamps=new M(0xffefd3,1.293),turf=new M(0x6a774c,.0233),
  dirty=new M(0x554c42,.0214),roofSteel=new M(0x999b99,.448);
function grade(){
  // One continuous aperture for the ramp and the forecourt, including
  // the merge nose. Neither a full base nor a second driving plane.
  const full=[...parcel,...forecourt.slice(12).reverse(),...rampLedges.slice(1,-1),...forecourt.slice(0,12).reverse()];
  const edge=ccw(full);
  plate(edge,z,tile);
  plate(edge,-.496,slate,true);
  // Descent owns both sloping retaining walls, the grille owns the
  // west end. A standard slab skirt here would exactly coincide with
  // their upper 714 mm, producing moiré across the entire curve.
  const atRamp=p=>rampLedges.some(r=>r[0]===p[0]&&r[1]===p[1]);
  sides(edge,(a,b)=>{
    if(atRamp(a)&&atRamp(b))return;
    curtain(a,b,-.496,z,concrete);
  });
  slab(forecourt,drive-.249,drive,road,plaster,slate);
  for(const [a,b]of [[0,11],[12,20]]){
    for(let i=a;i<b;i++){
      const l=forecourt[i],r=forecourt[i+1],f=bay(l,r),n=Math.ceil(f.n/1.532);
      for(let j=0;j<n;j++){
        f.box(j*f.n/n+.006,-.178,drive-.07,(j+1)*f.n/n-.004,.079,z+.037,cap);
      }
    }
  }
  // The cross aisle is concrete near Bay, asphalt farther in. Keep
  // the transition in the paving, avoiding a separate floating drive.
  const band=[[1363.613,-1106.784],[1373.958,-1106.982],[1374.661,-1107.018],
    [1395.637,-1107.085],[1401.796,-1107.074],[1401.875,-1096.201],
    [1385.529,-1096.364],[1376.321,-1096.572],[1373.794,-1097.239],[1363.613,-1097.305]];
  slab(band,drive-.005,drive+.007,asphalt);
  for(let j=0;j<4;j++)B(1357.281+j*1.989,-1106.215,drive,1357.294+j*1.989,-1097.352,drive+.007,joint);
  for(let j=0;j<11;j++){
    const x=1356.391+1.792*j,y=-1101.714+.0042*j;
    B(x,y-.054,drive+.004,x+1.128,y+.056,drive+.017,taxi);
  }
  B(1358.665,-1103.568,drive+.004,1374.364,-1103.519,drive+.017,paint);
  for(let j=0;j<10;j++){
    const x=1375.664+j*2.438;
    strip([[x,-1094.861],[x+1.437,-1097.049]],.048,-.047,drive+.004,drive+.017,taxi);
  }
  for(const [x,y,r]of [[1360.394,-1104.835,.326],[1381.169,-1103.151,.274],
    [1398.419,-1099.32,.309],[1404.883,-1105.708,.229]]){
    pole(x,y,drive+.001,drive+.023,r+.042,iron,16);
    pole(x,y,drive+.017,drive+.029,r,slate,16);
    for(let k=-3;k<=3;k++){
      const l=Math.sqrt(1-(k*.228)**2)*r*.863,h=y+k*.207*r;
      B(x-l,h-.012,drive+.024,x+l,h+.013,drive+.034,iron);
    }
  }
  for(let j=0;j<36;j++){
    const x=1356.768+j*1.334;
    B(x,-1121.407,z-.004,x+.009,-1110.994,z+.004,joint);
    if(j<14)B(x,-1110.991,z-.003,x+.009,-1107.651,z+.004,joint);
  }
  for(let j=0;j<8;j++){
    const y=-1111.208-j*1.315;
    B(1356.177,y,z,1404.223,y+.008,z+.005,joint);
  }
  for(let j=0;j<12;j++){
    const y=-1140.418+j*1.693;
    B(1356.018,y,z,1361.639,y+.012,z+.004,joint);
  }
  // Two measured hardscape islands, planted perimeter and tree grates.
  slab([[1356.132,-1094.744],[1361.419,-1094.726],[1361.472,-1095.773],
     [1371.922,-1095.882],[1372.14,-1093.294],[1379.65,-1093.319],[1380.752,-1083.065],
     [1356.111,-1083.226]],z-.01,z+.009,turf,warmGrey);
  for(const [index,[x,y]]of yardTrees.entries()){
    const r=index===1||index===2?.473:.691;
    pole(x,y,z+.006,z+.024,r,index===1||index===2?iron:dirty,21);
    if(index===1||index===2){
      for(let i=0;i<16;i++){
        const a=TAU*i/16;
        strip([[x+r*.309*Math.cos(a),y+r*.309*Math.sin(a)],[x+r*.926*Math.cos(a),y+r*.926*Math.sin(a)]],
          .011,-.011,z+.021,z+.029,slate);
      }
      for(const u of [.38,.073])strip(disk(x,y,u,19),.01,-.017,z+.017,z+.037,blueTrim,iron,steel,true);
    }
  }
}
function descent(){
  const base=-5.734;
  const a=(p,h=0)=>v(p[0],p[1],p[2]+h);
  for(let j=0;j<cuts.length-1;j++){
    const [l,r]=cuts[j],[m,n]=cuts[j+1];
    tri(a(l),a(n),a(r),concrete);tri(a(l),a(m),a(n),concrete);
    tri(a(l,-.245),a(r,-.245),a(n,-.245),slate);
    tri(a(l,-.245),a(n,-.245),a(m,-.245),slate);
    for(const [p,q]of [[l,m],[n,r]]){
      const h=v(p[0],p[1],z),t=v(q[0],q[1],z);
      quad(t,h,a(p,-.246),a(q,-.246),warmGrey);
      quad(a(q,-.246),a(p,-.246),h,t,slate);
      const u=[p[0],p[1]],w=[q[0],q[1]];
      strip([u,w],.097,-.078,[p[2]-.03,q[2]-.03],[p[2]+.169,q[2]+.169],taxi);
      for(let k=1;k<5;k++){
        const x=z-.713*k;
        if(Math.max(p[2],q[2])<x-.017)strip([u,w],.022,-.03,x-.026,x+.029,joint);
      }
    }
    // The centre paint follows the triangle break at the diagonal.
    const point=(a,b,t)=>[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1]),a[2]+t*(b[2]-a[2])];
    for(const [p,q]of [[point(l,r,.5),point(l,n,.5)],[point(l,n,.5),point(m,n,.5)]])
      strip([p,q],.05,-.05,[p[2]+.006,q[2]+.006],[p[2]+.017,q[2]+.017],paint);
  }
  const [l,r]=cuts[0];
  const x=l[0];
  B(x-.137,l[1],base,x+.023,r[1],z,concrete);
  B(x-.022,l[1]+.174,l[2]-.08,x+.104,r[1]-.152,l[2]+3.167,shade);
  for(const y of [l[1]+.19,r[1]-.314])B(x+.086,y,l[2],x+.256,y+.133,l[2]+3.117,brassTrim);
  // The end is enclosed at the limit of the observed driveway. A
  // rolling grille avoids a false route into the unsurveyed basement.
  for(let k=0;k<21;k++)B(x+.057,l[1]+.206,l[2]+k*.137,x+.143,r[1]-.197,l[2]+k*.137+.05,steel);
  for(let k=0;k<10;k++){
    const y=l[1]+.252+k*.476;
    B(x+.129,y,l[2],x+.181,y+.03,l[2]+2.97,blueTrim);
  }
  B(x+.031,l[1]+.13,l[2]+3.011,x+.283,r[1]-.119,l[2]+3.211,slate);
  for(let k=0;k<14;k++)B(x+.279,l[1]+.162+k*.329,l[2]+3.061,x+.306,l[1]+.309+k*.329,l[2]+3.177,taxi);
  for(const [x,y]of gates){
    B(x-.093,y-.182,l[2],x+.106,y+.173,l[2]+1.327,iron);
    B(x-.062,y-.144,l[2]+1.098,x+.136,y+.148,l[2]+1.516,brassTrim);
    B(x+.124,y-.098,l[2]+1.226,x+.144,y+.095,l[2]+1.431,gasket);
    pole(x+.152,y,l[2]+1.266,l[2]+1.353,.061,orange,7);
  }
  for(const i of [0,1]){
    const q=cuts.map(c=>c[i].slice(0,2));
    strip(q,.133,-.121,z-.141,z+.219,plaster);
    strip(q,.144,-.13,z+.213,z+.276,cap);
    strip(q,.047,-.038,z+.962,z+1.037,steel);
    strip(q,.024,-.021,z+.611,z+.657,blueTrim);
    for(let j=0;j<q.length-1;j++){
      const n=Math.ceil(near(q[j],q[j+1])/1.46);
      for(let k=0;k<n;k++){
        const [x,y]=between(q[j],q[j+1],k/n);
        pole(x,y,z+.235,z+1.011,.031,steel,6);
      }
    }
    pole(...q.at(-1),z+.148,z+1.004,.046,steel,8);
  }
  strip([l,r],.12,-.122,z-.119,z+.769,concrete);
  strip([l,r],.158,-.151,z+.746,z+.837,cap);
}
// 141795 is south of the descending lane. The ridge is slightly north
// of centre in the ground-registered 2023 profile. The 2025 roof outline
// takes precedence over the displaced shed on w137469255.
function canopy(){
  const x=1381.527,r=1404.668,b=-1094.138,t=-1088.621,m=-1091.446;
  const Y=[b-.018,b+.103,m-.146,m+.124,t-.104,t+.007];
  const H=[2.911,3.068,4.273,4.279,3.051,2.922];
  for(let j=0;j<5;j++){
    const y=Y[j],n=Y[j+1],h=H[j],k=H[j+1];
    quad(v(x,y,h),v(r,y,h),v(r,n,k),v(x,n,k),j===2?light:roofSteel);
    quad(v(r,y,h-.103),v(x,y,h-.103),v(x,n,k-.103),v(r,n,k-.103),slate);
    for(const u of [x,r]){
      const a=v(u,y,h),c=v(u,n,k),d=v(u,n,k-.289),s=v(u,y,h-.289);
      if(u===x)quad(a,c,d,s,light);else quad(s,d,c,a,light);
    }
    for(let i=0;i<33;i++)tube(v(x+i*.716,y,h+.014),v(x+i*.716,n,k+.014),.024,lighter,5);
  }
  for(const [u,y]of shelters){
    for(const p of [y,y+5.173]){
      B(u-.093,p-.073,z-.012,u+.091,p+.071,2.978,roofSteel);
      B(u-.143,p-.116,z,u+.141,p+.104,z+.14,concrete);
      tube(v(u,p,2.017),v(u,p+(p<m?.812:-.787),2.838),.058,steel,6);
    }
    B(u-.12,b+.053,2.726,u+.124,t-.043,2.882,roofSteel);
    tube(v(u,b+.152,2.822),v(u,m,4.162),.088,lighter,8);
    tube(v(u,t-.167,2.822),v(u,m,4.162),.088,lighter,8);
  }
  for(const y of [b,t-.191,m]){
    const h=y===m?4.167:2.902;
    B(x,y,h-.186,r,y+.155,h+.041,lighter);
  }
  for(let j=0;j<5;j++){
    const u=1384.044+j*4.499;
    B(u-.671,m-.109,3.936,u+.624,m+.134,4.09,steel);
    B(u-.619,m-.091,3.92,u+.574,m+.126,3.953,lamps);
    emitter(v(u,m,3.841),4.127,.71,0xffedc8);
  }
}
function lampsite(x,y,j){
  pole(x,y,z-.029,z+.123,.193,slate,9);
  pole(x,y,z+.081,z+.654,.117,trim,9);
  pole(x,y,z+.613,z+3.981,.062,steel,8);
  pole(x,y,z+3.865,z+4.015,.151,iron,10);
  const light=(x,y)=>{
    pole(x,y,z+4.101,z+4.176,.118,nickel,10);
    globe(x,y,z+4.36,.212,lamps);
  };
  if(j<2){
    const dark=new M(0x302d2a,.464);
    pole(x,y,z+.174,z+.594,.137,dark,8);
    for(let i=0;i<3;i++){
      const h=TAU*i/3+.217,X=x+.441*Math.cos(h),Y=y+.441*Math.sin(h);
      tube(v(x,y,z+3.636),v(X,Y,z+3.918),.056,dark,7);
      pole(X,Y,z+3.87,z+4.116,.049,dark,7);
      pole(X,Y,z+4.06,z+4.141,.107,dark,8);
      light(X,Y);
      pole(X,Y,z+4.528,z+4.596,.123,dark,9);
      pole(X,Y,z+4.59,z+4.686,.023,dark,7);
    }
    pole(x,y,z+3.98,z+4.49,.076,dark,9);
    globe(x,y,z+4.622,.22,lamps);pole(x,y,z+4.798,z+4.887,.114,dark,10);
  }else{
    pole(x,y,z+4.008,z+4.129,.059,steel,7);light(x,y);
  }
  emitter(v(x,y,z+4.061),5.897,1.112,0xffd9ab);
}
export function marriottDrive(){
  group('525 Bay • w1176135911 arrival court, parking ramp and pole survey');
  grade();descent();drivewayLights.forEach((p,i)=>lampsite(...p,i));
  group('525 Bay • 141795 pitched shelter above the parking island');
  canopy();
}

