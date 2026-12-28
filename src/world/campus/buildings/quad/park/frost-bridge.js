// Enclosed storey links from the east end of Frost South to the west pair
// of rear offices at Frost North. A rise between buildings, not a tilt of
// the individual mullions. The canopy view from the Crescent is open below.
import { M,v,Z,group,quad,rod,segment,aluminium,metal,zinc } from '../../park-east/common.js';
const cap=new M(0x989a9b,.35),skin=new M(0x7894a3,-7),band=new M(0x7d8688,.35),
  blind=new M(0xd7d5c7,.37),trim=new M(0x547583,.37),roof=new M(0xb8b7ad,.0219),
  step=new M(0x777e83,.0214),glow=new M(0xe4e0d7,1.24);
export function frostBridge() {
  group('弗罗斯特双楼空中走廊 · Frost interbuilding galleries');
  const f=segment([1079.109,-257.289],[1084.361,-243.227]),D=3.584;
  const point=(t,d,h)=>f.at(t*f.width,h,-d);
  const at=(j,t)=>5.58+j*4.393-t*(.856+j*.219);
  function horizontal(j,d,e,z,m) {
    const a=at(j,0)+z,b=at(j,1)+z;
    quad(point(0,d,a),point(0,e,a),point(1,e,b),point(1,d,b),m);
  }
  function elev(j,d,z,h,m,top=0,a=0,b=1) {
    quad(point(a,d,at(j,a)+z),point(a,d,at(j+top,a)+h),
      point(b,d,at(j+top,b)+h),point(b,d,at(j,b)+z),m);
  }
  for(let i=0;i<=5;i++) {
    horizontal(i,.018,D-.018,-.314,band);
    horizontal(i,.018,D-.018,.282,i===5?roof:step);
    for(const s of [0,D]){
      const u=s?-1:1;
      elev(i,s+.027*u,-.314,.282,cap);
      elev(i,s+.015*u,-.268,-.228,metal);
      elev(i,s+.014*u,.129,.233,zinc);
      for(let k=0;k<=9;k++){
        const t=k/9;
        const start=point(t,s,at(i,t)-.318);
        rod(start,start.add(Z.scale(.61)),.018,trim,4);
        if(i===5)continue;
        rod(start.add(Z.scale(.584)),point(t,s,at(i+1,t)-.282),.027,aluminium,5);
        rod(point(t,s+.43*u,at(i,t)+.28),point(t,s+.43*u,at(i,t)+1.162),.023,aluminium,6);
      }
      if(i===5)continue;
      elev(i,s+.044*u,.277,-.289,skin,1);
      elev(i,s+.128*u,.286,.595,band);
      elev(i+1,s+.153*u,-.69,-.307,cap,0,.018,.983);
      elev(i,s+.043*u,1.173,1.201,trim);
      for(const z of [.41,1.161])
        rod(point(0,s+.436*u,at(i,0)+z),point(1,s+.436*u,at(i,1)+z),.024,aluminium,6);
    }
    if(i===5)break;
    for(const t of [2/9,4/9,6/9,8/9]){
      const z=at(i+1,t)-.319;
      rod(point(t,.064,z),point(t,D-.064,z),.048,cap,5);
      rod(point(t,1.019,z-.093),point(t,D-1.023,z-.093),.047,glow,6);
    }
    // The east side in the photos has short screens before the link
    // meets the north wall, leaving almost the full width transparent.
    elev(i,D-.497,.32,1.353,blind,0,.818,.949);
  }
  for(const d of [.088,D-.071]) {
    elev(5,d,.238,.496,band);
    rod(point(0,d,at(5,0)+.5),point(1,d,at(5,1)+.5),.074,metal,6);
  }
  for(const k of [1,3,6,8]){
    const t=k/9,z=at(5,t)+.307;
    rod(point(t,.11,z),point(t,D-.122,z),.028,cap,4);
  }
}
