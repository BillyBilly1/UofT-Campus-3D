import {
  M,v,quad,tri,B,plate,slab,strip,bay,group,pole,tube,sides,curtain,
  steel,aluminium,nickel,gasket,brass,teak,
} from './construction.js';
import {northVoids}from './north-links.js';
import {joeyPlan}from './dundas-plan.js';
import {northHeight}from './north-plan.js';
const terrazzo=new M(0xdddad0,.0215),beige=new M(0xd9cfc0,.0214),
 concrete=new M(0xb3aa9e,.0216),mastic=new M(0x81776d,.0218),street=new M(0x908e85,.023),
 rim=new M(0xb0aca5,.441),roof=new M(0xa4a09a,.446),shutter=new M(0x4d4e4d,.487),
 powder=new M(0x716a5f,.467),plaster=new M(0xe6ddce,.0214),
 bright=new M(0xfff0bc,1.278),granite=new M(0xbdab9e,.0214),marble=new M(0xd8caba,.0214);
const patch=(a,b,c,d,m)=>{
  const p=([x,y])=>v(x,y,northHeight(x,y));
  quad(p(a),p(b),p(c),p(d),m);
  quad(v(...d,-.49),v(...c,-.49),v(...b,-.49),v(...a,-.49),concrete);
};
const rect=(l,b,r,t,m)=>patch([l,b],[r,b],[r,t],[l,t],m);
function pavement(){
  const t=-1007.52,g=-1043.106;
  for(const [l,r]of [[1457.72,1464],[1464,1469.63]]){
    for(const [b,u]of [[-1015,t],[-1076.412,-1015],[-1082.49,-1076.412]]){
      rect(l,b,r,u,l===1464?concrete:street);
    }
  }
  for(const [l,r,m]of [[1469.63,1481.218,concrete],[1481.218,1491.871,beige],[1491.871,1516.217,marble],
    [1516.217,1544.482,terrazzo],[1551.526,1552.09,terrazzo],[1560.49,1568.27,concrete]]){
    rect(l,g,r,t,m);
  }
  for(const [l,r,h,j]of [[1544.482,1551.526,.215,0],[1552.09,1560.49,.19,1]]){
    slab([[l,g],[r,g],[r,t],[l,t]],-.49,h,terrazzo,rim,concrete,[northVoids[j]]);
  }
  for(const y of [-1010.689,-1013.2,-1015.789,-1018.236,-1021.121,-1023.507,-1026.129,-1028.411,-1030.729,
    -1033.121,-1035.594,-1037.956,-1040.558]){
    B(1560.614,y,.176,1568.27,y+.014,.195,mastic);
  }
  for(const x of [1562.622,1564.287,1565.943,1567.618])
    B(x,g,.179,x+.012,t,.196,mastic);
  for(const x of [1464.782,1466.351,1467.911,1469.347]){
    const a=[[x,t],[x,-1015],[x,-1076.412],[x,-1082.49]];
    const h=a.map(([x,y])=>northHeight(x,y));
    strip(a,.005,-.007,h.map(v=>v-.012),h.map(v=>v+.006),mastic);
  }
}
function service(){
  group('Dundas service alley • sloped apron, vehicle gate and loading room');
  const f=bay([1471.994,-1052.816],[1481.714,-1043.036]);
  // Through route w34370259 is west of both loading bays. The corner
  // of the service deck rests on its own masonry, not on an extrusion
  // across the entire alley.
  const a=[1476.683,-1042.736],b=[1482.277,-1043.038];
  slab([a,[1471.994,-1052.816],b],4.289,4.487,roof,powder);
  const g=bay(a,[1471.994,-1052.816]);
  g.box(.006,.294,.191,g.n-.018,1.031,4.428,granite);
  const l=.641,r=g.n-.568;
  g.box(l-.039,.134,.206,r+.078,.372,3.963,powder);
  for(let j=0;j<25;j++){
    const z=.241+j*.144;
    g.box(l,.116,z,r,.148,z+.107,shutter);
    g.box(l,.103,z,r,.136,z+.017,rim);
  }
  g.box(l-.092,-.108,3.799,r+.156,.452,4.112,nickel);
  for(const x of [l,l+2.321,r-2.142,r]){
    const p=g.p(x,.37,3.75);
    B(p.x-.072,p.y-.067,3.614,p.x+.047,p.y+.03,3.842,bright);
  }
}
export function northApron(){
  group('1 Dundas • north public sidewalks, ramp at the service lane and lobby paving');
  pavement();
  service();
}

