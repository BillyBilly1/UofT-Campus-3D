// Footbridge and two public escalators. Axes and direction from the
// pedestrian survey. Tread heights are shared with the navigation solver.
import {
  v,B,M,group,bay,pole,rod,tube,span,plate,slab,strip,between,near,quad,tri,TAU,
  guard,steel,concrete,white,warm,led,grout,aluminium,nickel,bronze,gasket,
  sides,ccw,curtain,emitter,teak,vision,pane,Dice,
} from './construction.js';
import {
  eastEnd,westEnd,alley,spine,cellar,ramps,upperCorners,nextCorners,lowerCorners,opening,
  lowerHole,bottomHole,terrazzo,lower,basement,posts,plinths,seating,crossings,
  galleryHeight,shopsWest,shopsEast,entry,exit,
} from './eaton-plan.js';
import {ring as rect,inside,within,closeTo} from './navigation.js';
const ash=new M(0x908e87,.0213),light=new M(0xc9c6bd,.0214),whiteGranite=new M(0xd3d0c6,.0214),
  dark=new M(0x686764,.0213),lintel=new M(0x969a99,.439),chrome=new M(0x959b9d,.476),
  polished=new M(0xbbc1c0,.431),risers=new M(0x605f5d,.404),salt=new M(0xc6c3b9,.0213),
  amber=new M(0xe5bb47,.421),mat=new M(0x494949,.0213),laminated=new M(0x98b5bc,-8),
  chalk=new M(0xeae4d8,.298),shopGlass=new M(0xb9d0d2,-7.72),greyGlass=new M(0x668793,-7.51),
  maple=new M(0x75523b,.0218),shade=new M(0x635c59,.365),leaves=[0x344631,0x314831,0x606538,0x52613b,0x4d611e].map(c=>new M(c,.284));
const floorPlate=[[westEnd,alley[1]],[spine[0],alley[1]],[spine[0],spine[1]],
 [spine[2],spine[1]],[spine[2],alley[1]],[1549.145,alley[1]],[1549.145,alley[3]],[westEnd,alley[3]]];
function paving(){
  group('Eaton Centre • public cross-aisle and interlocking gallery levels');
  slab(floorPlate,terrazzo-.493,terrazzo,light,lintel,chalk,[opening]);
  for(const [x,u]of [[1549.145,1566.17],[1566.17,eastEnd]]){
    const z=galleryHeight(x),h=galleryHeight(u);
    strip([[x,-1170.26],[u,-1170.26]],6.74,-6.74,[z-.473,h-.473],[z,h],light,lintel,chalk);
  }
  const [l,b,r,t]=cellar;
  slab(rect(cellar),lower-.397,lower,salt,lintel,chalk,[lowerHole,bottomHole]);
  slab(rect(cellar),basement-.307,basement,whiteGranite,concrete,grout);
  for(const p of [cellar]){
    sides(rect(p),(a,b,j)=>{
      if(j===0)return;
      if(j===2){
        // Northern public corridors on both lower levels. The enclosed
        // eastern store return remains beside the end of the Urban Eatery.
        for(const [base,head,l,r]of [[lower-.022,terrazzo-.488,1518.659,1528.71],
          [basement-.022,lower-.413,1516.648,1526.287]]){
          for(const [x,u]of [[cellar[0],l],[r,cellar[2]]]){
            if(u-x<.002)continue;
            curtain([x,cellar[3]],[u,cellar[3]],base,head,greyGlass);
            curtain([u,cellar[3]],[x,cellar[3]],base,head,grout);
          }
        }
        return;
      }
      curtain(b,a,basement-.321,terrazzo-.484,greyGlass);
      curtain(a,b,basement-.317,.214,grout);
    });
  }
  for(const [ceiling,mask]of [[terrazzo-.493,opening],[lower-.397,null]]){
    const gaps=mask?[mask]:[bottomHole,lowerHole];
    for(let j=0;j<21;j++){
      const y=-1235.41+j*3.363;
      for(let k=0;k<5;k++){
        const x=1511.403+k*3.614;
        if(gaps.some(m=>inside(x,y,m)||closeTo(x,y,m,1.154)))continue;
        B(x-.269,y-.986,ceiling-.081,x+.263,y+1.011,ceiling+.02,chrome);
        B(x-.217,y-.919,ceiling-.098,x+.212,y+.941,ceiling-.067,led);
        if((j+k)%5===2)emitter(v(x,y,ceiling-.54),5.034,3.877,0xffe5cd,4);
      }
    }
    for(const x of [1510.624,1526.709])for(let j=0;j<18;j++){
      const y=-1235.287+j*3.947;
      B(x-.066,y-.028,ceiling-.109,x+.085,y+3.741,ceiling+.02,chrome);
      B(x-.043,y+.018,ceiling-.122,x+.063,y+3.696,ceiling-.097,led);
    }
  }
  // End the old basement completely at the new vault threshold. A separate
  // backing extends to the ground solver's safety level around the shaft.
  sides(rect(cellar),(a,b)=>curtain(a,b,-12.084,basement-.298,dark));
  const rnd=new Dice(221200);
  function tileArea(l,b,r,t,z,holes,dx,dy){
    const f=bay([0,0],[1,0]);
    for(let j=0;b+j*dy<t;j++){
      const y=b+j*dy,u=Math.min(t,y+dy);
      if(u-y<.047)continue;
      for(let i=0;l+i*dx<r;i++){
        const x=l+i*dx,w=Math.min(x+dx,r);
        if(w-x<.048)continue;
        if(holes.some(h=>inside(x+.5*(w-x),y+.5*(u-y),h)||closeTo(x+.5*(w-x),y+.5*(u-y),h,.852)))continue;
        const c=rnd.pick([light,salt,whiteGranite,light,light,salt]);
        if(x<1548.67||z!==terrazzo){
          f.bed(x+.006,w-.005,y+.007,u-.006,z+.006,c);
          f.bed(x+.004,x+.017,y+.004,u-.003,z+.009,ash);
          f.bed(x+.016,w-.004,y+.004,y+.015,z+.009,ash);
        }else{
          const p=(X,Y,Z)=>v(X,Y,galleryHeight(X)+Z);
          quad(p(x+.006,y+.005,.006),p(w-.004,y+.005,.006),p(w-.004,u-.004,.006),p(x+.006,u-.004,.006),c);
          quad(p(x,y,.008),p(x+.013,y,.008),p(x+.013,u,.008),p(x,u,.008),dark);
          quad(p(x+.013,y,.008),p(w,y,.008),p(w,y+.011,.008),p(x+.013,y+.011,.008),ash);
        }
      }
    }
  }
  tileArea(westEnd,alley[1],1549.145,alley[3],terrazzo,[opening],1.143,1.118);
  tileArea(1549.145,alley[1],1566.17,alley[3],terrazzo,[],1.1349,1.118);
  tileArea(1566.17,alley[1],eastEnd,alley[3],terrazzo,[],1.054,1.118);
  tileArea(1509.037,-1237.327,1528.733,-1177,terrazzo,[opening],1.143,1.108);
  tileArea(l,b,r,t,lower,[lowerHole,bottomHole],1.072,1.092);
  tileArea(l,b,r,t,basement,[],.971,.983);
  // The semicircular mats on the two sides flatten into a straight
  // threshold strip at the door posts.
  for(const [s,x,y]of [[1,crossings[1],entry],[-1,crossings[2],exit]]){
    const points=[];
    for(let j=0;j<=28;j++){
      const a=-Math.PI/2+j*Math.PI/28;
      points.push([x+s*Math.cos(a)*1.467,y+5.918*Math.sin(a)]);
    }
    const m=ccw(points);
    for(let j=1;j<m.length-1;j++)tri(...[m[0],m[j],m[j+1]].map(([a,b])=>v(a,b,galleryHeight(a)+.014)),mat);
  }
}
function balustrade(shape,z,index){
  let guide=[];
  for(let i=0;i<shape.length;i++){
    const a=shape[i],b=shape[(i+1)%shape.length],m=near(a,b);
    if(index<2&&i===(index===0?7:23)){
      const [,[c],w]=ramps[index],s=index===0?-1:1;
      const p=[c-s*(w*.5+.012),a[1]],q=[c+s*(w*.5+.012),a[1]];
      guide.push([a,p],[q,b]);
    }else guide.push([a,b]);
  }
  // Short single sides here keep the stainless rails continuous through
  // changes of radius and expose the two landing edges only.
  for(const [a,b]of guide) {
    const f=bay(a,b),n=Math.ceil(f.n/1.673);
    f.box(0,-.133,z-.116,f.n,.09,z+.127,chrome);
    f.bed(0,f.n,-.638,-.124,z+.013,dark);
    f.bed(0,f.n,-.609,-.534,z+.019,ash);
    f.box(0,-.036,z+1.071,f.n,.057,z+1.128,polished);
    f.front(0,f.n,-.002,z+.128,z+1.094,laminated);
    f.front(f.n,0,.021,z+.129,z+1.092,guard);
    for(let j=0;j<n;j++){
      const a=j*f.n/n;
      f.box(a-.016,-.012,z+.094,a+.021,.036,z+1.086,chrome);
      if(maybeJoint(j,n))f.box(a-.036,-.046,z+.19,a+.049,.051,z+.249,steel);
    }
  }
}
function maybeJoint(j,n){return n<4||j%2===0}
export function escalator(a,b,w,n,z,h){
  const f=bay(a,b),l=f.n;
  const rise=(h-z)/n,len=l/n;
  for(let j=0;j<n;j++){
    const d=j*len,t=(j+1)*len,Z=z+rise*(j+1);
    f.box(d,-w*.47,Z-rise-.023,t,w*.47,Z,risers);
    f.bed(d+.006,t-.004,-w*.426,w*.426,Z+.007,chrome);
    f.bed(d+.003,d+.027,-w*.412,w*.412,Z+.014,amber);
    for(let k=-13;k<=13;k++)f.bed(d+.029,t-.004,.054*k-.008,.054*k+.007,Z+.012,steel);
    for(const s of [-1,1])f.bed(d+.017,t-.003,s*.657,s*.657+.024,Z+.012,amber);
  }
  for(const s of [-1,1]){
    const m=w*.5*s;
    for(const [p,q,u,v,c]of [[-.109,.109,-.608,.239,chrome],[-.026,.026,.216,.941,guard],[-.051,.051,.939,.985,gasket]]){
      strip([a,b],m+q,m+p,[z+u,h+u],[z+v,h+v],c);
    }
    const p=f.p(-.23,m,z+.966),q=f.p(l+.237,m,h+.963);
    tube(p,f.p(0,m,z+.966),.039,gasket,8);
    tube(q,f.p(l,m,h+.963),.039,gasket,8);
    for(const [x,t,d]of [[-.23,z,-1],[l+.237,h,1]]) {
      const pos=j=>f.p(x+d*.173*Math.sin(Math.PI*j/9),m,t+.798+.163*Math.cos(Math.PI*j/9));
      for(let j=0;j<9;j++){
        tube(pos(j),pos(j+1),.038,gasket,7);
        const p=pos(j),q=pos(j+1),o=f.p(x-.182*d,m,t+.571);
        tri(o,p,q,polished);tri(o,q,p,polished);
      }
      f.box(x-.029,m-.035,t+.059,x+.036,m+.032,t+.781,steel);
    }
    f.box(-.147,m-.088,z+.016,.052,m+.096,z+.204,aluminium);
    f.box(l-.119,m-.082,h+.018,l+.127,m+.077,h+.204,aluminium);
  }
  // No moving carrier or passenger. A real closed soffit is visible
  // from both lower decks, including the underside below the return.
  strip([a,b],w*.502,-w*.502,[z-.622,h-.622],[z-.161,h-.161],steel,aluminium,chalk);
  for(const [x,t]of [[-.498,z],[l,h]]){
    f.box(x,-w*.512,t+.004,x+.494,w*.512,t+.031,steel);
    for(let k=-16;k<=16;k++)f.box(x+.019,k*.052-.014,t+.024,x+.478,k*.052+.011,t+.038,nickel);
  }
}
function shrubs(){
  group('Eaton Centre • interior stone seats, planters and lamps');
  const rng=new Dice(150121);
  for(const [x,y,r]of plinths){
    const z=galleryHeight(x),h=z+r*1.914;
    for(let j=0;j<16;j++){
      const at=(t,R,H)=>v(x+r*R*Math.cos(TAU*t/16),y+r*R*Math.sin(TAU*t/16),H);
      const a=at(j,.729,z-.02),b=at(j+1,.729,z-.02),p=at(j,.945,h),q=at(j+1,.945,h);
      quad(a,b,q,p,j%4===2?ash:dark);
      quad(p,q,at(j+1,.849,h+.006),at(j,.849,h+.006),greyGlass);
      tri(at(j,.859,h-.048),at(j+1,.859,h-.048),v(x,y,h-.017),shade);
    }
    for(let k=0;k<36;k++){
      const a=k*2.399416,t=rng.sample(.446,1.149),h0=h+rng.sample(.107,.571);
      const o=v(x+.263*r*Math.cos(a),y+.263*r*Math.sin(a),h-.082);
      const p=v(x+t*r*Math.cos(a),y+t*r*Math.sin(a),h0);
      const q=o.add(p.sub(o).scale(.572)).add(v(0,0,rng.sample(.021,.21)));
      const d=v(-Math.sin(a),Math.cos(a),.28).scale(.056);
      const m=rng.pick(leaves);
      quad(o,q.sub(d),p,q.add(d),m);
      quad(o,q.add(d),p,q.sub(d),m);
    }
  }
  for(const [l,b,r,t]of seating) {
    const z=terrazzo;
    B(l,b,z+.329,r,t,z+.466,light);
    for(const a of [l+.461,(l+r)*.5,r-.481])B(a-.059,b+.029,z,a+.063,t-.041,z+.341,chrome);
    for(let j=0;j<5;j++)B(l+.014,b+.016+j*.094,z+.465,r-.023,b+.097+j*.094,z+.509,maple);
  }
  for(const [x,y]of posts){
    const z=galleryHeight(x);
    pole(x,y,z-.035,12.09,.362,chalk,24);
    for(const t of [z+.092,z+3.852,z+7.516,11.482])pole(x,y,t,t+.051,.372,aluminium,24);
    pole(x,y,z-.028,z+.162,.371,chrome,24);
    pole(x,y,11.971,12.426,.564,chalk,24);
  }
}
export function galleryFloors(){
  paving();
  group('Eaton Centre • glass balustrades and two daylight escalators');
  balustrade(opening,terrazzo,0);
  balustrade(lowerHole,lower,1);
  balustrade(bottomHole,lower,2);
  for(const s of ramps)escalator(...s);
  shrubs();
}

