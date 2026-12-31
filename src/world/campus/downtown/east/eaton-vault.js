// The cross-aisle is lower than the longitudinal glass vault. Separate
// transverse profiles incorporate the observed crown and eccentric apex.
// The two surveyed profiles meet at Y -1247.414 with one common rib.
import {
 v,B,M,group,quad,tri,bay,span,pole,rod,ring,strip,tube,slab,curtain,sides,between,
 steel,gasket,brass,concrete,aluminium,nickel,led,white,bronze,vision,guard,pane,
} from './construction.js';
import {panel,shadow,graphite,glaze,blue,edge,rail,smoke,epdm,salt,cement,bronzeGlass} from './eaton-west.js';
const high=new M(0x94acb5,-7.755),light=new M(0xb2c1c2,-7.861),
  film=new M(0x668595,-7.63),tint=new M(0x7b98a4,-7.71),
  powder=new M(0xbfc1ba,.421),grey=new M(0x7f8689,.49),dark=new M(0x353b41,.47),
  warm=new M(0xeadbbc,.837),cold=new M(0x8b9998,.791);
export const steps=[
 [-9.234,23.267],[-8.764,23.738],[-7.964,24.948],[-6.973,25.785],
 [-5.917,26.484],[-4.697,27.058],[-3.447,27.472],[-2.204,27.881],
 [-1.092,28.196],[0,28.592],[1.089,28.359],[2.259,28.038],
 [3.511,27.62],[4.729,27.078],[5.904,26.441],[6.958,25.834],
 [7.931,24.927],[8.851,23.743],[9.291,23.298],
];
const south=-1262.30,north=-1163.615,fork=-1176.867;
export const arc=(j,y,t=0)=>{
  const x=1520.086+(-1170-y)*.01293+steps[j][0],h=steps[j][1]+t;
  // Lost outward width above the 250 Yonge lower office floors.
  const clipped=y<fork&&y> -1237.401;
  return v(clipped&&j>=13?Math.min(x,1524.987+(j-13)*.025):x,y,h);
};
function vault(){
  group('CF Toronto Eaton Centre • north vault and steel bowstrings');
  const ys=[-1247.414,-1242.436,-1237.389];
  for(let i=1;i<13;i++)ys.push(-1237.389+(fork+1237.389)*i/12);
  ys.push(fork+(north-fork)/3,fork+2*(north-fork)/3,north);
  const m=steps.length-1;
  for(let k=0;k<ys.length;k++){
    const y=ys[k],stop=y<fork&&y> -1237.401?13:m;
    for(let j=0;j<stop;j++) {
      const a=arc(j,y),b=arc(j+1,y);
      const h=j===0||j===stop-1?.104:.078;
      tube(a,b,h,powder,7);
      const c=arc(j,y,-.579),d=arc(j+1,y,-.579);
      tube(c,d,.041,grey,6);
      tube(c,b,.033,powder,6);
      tube(c,a,.027,powder,6);
      if(k===0)continue;
      const u=ys[k-1],p=arc(j,u),q=arc(j+1,u);
      const col=j%8===0?light:k%3===1?tint:high;
      quad(p,q,b,a,col);
      const drop=v(0,0,-.026);
      quad(a.add(drop),b.add(drop),q.add(drop),p.add(drop),guard);
      tube(a,p,j===9?.098:.046,rail,6);
      for(let i=1;i<3;i++){
        const f=i/3;
        tube(p.add(a.sub(p).scale(f)),q.add(b.sub(q).scale(f)),.024,grey,5);
      }
    }
    if(k===0)continue;
    const d=ys[k-1];
    const base=(y,k)=>arc(k,y).x;
    const left=(y)=>v(base(y,0),y,21.833);
    quad(left(d),left(y),arc(0,y),arc(0,d),rail);
    tube(arc(0,y),arc(0,d),.137,steel,8);
    const end=y===fork?13:stop;
    const a=arc(end,d),b=arc(end,y);
    const low=end===m?21.172:15.956;
    const A=v(a.x,d,low),C=v(b.x,y,low);
    quad(C,A,a,b,edge);
    tube(a,b,.146,aluminium,7);
    if(k%2===1){
      const x1=left(y).x,x2=b.x;
      tube(v(x1,y,21.399),v(x2,y,21.399),.097,aluminium,8);
      for(let j=1;j<stop;j+=2){
        const t=arc(j,y,-.594);
        tube(v(t.x,t.y,21.399),t,.023,steel,5);
      }
    }
  }
  // Fold back the two end reveals at the step under the rounded tower.
  for(const [k,t]of [[2,1],[14,13]]){
    const b=ys[k],a=ys[t];
    for(let j=13;j<m;j++){
      const ref=(i,Y)=>v(1520.086+(-1170-Y)*.01293+steps[i][0],Y,steps[i][1]);
      const A=ref(j,a),B1=ref(j+1,a),C=ref(j+1,b),D=ref(j,b);
      if(k===2)quad(A,B1,C,D,high);
      else if(j>=13){
        quad(v(D.x,b,15.987),v(C.x,b,15.987),C,D,glaze);
        tube(C,D,.082,steel,6);
      }
      if(k===2)quad(v(C.x,b,16.03),v(D.x,b,16.03),D,C,glaze);
    }
  }
  // End transom above the west link.
  for(let j=0;j<steps.length-1;j++){
    const p=arc(j,north),q=arc(j+1,north);
    const a=v(p.x,p.y,19.584),b=v(q.x,q.y,19.584);
    if(j<5||j>13)tube(a,p,.052,steel,7);
    quad(b,a,p,q,ice);
  }
}
const ice=new M(0x80939b,-7.666);
function crossAisle() {
  group('Eaton Centre • transverse lantern, north ribs and east roof lights');
  const b=-1176.983,t=-1163.52;
  const curve=[
    [1529.131,23.422],[1531.043,22.322],[1533.444,21.718],[1536.22,20.62],
    [1540.027,20.104],[1544.606,19.199],[1549.252,18.663],[1554.176,17.902],
    [1558.916,17.503],[1563.902,17.471],[1568.279,17.431],
  ];
  const at=(i,k,z=0)=>{
    const [x,h]=curve[i],f=k/8;
    const y=b+(t-b)*f;
    return v(x,y,h+1.381*Math.sin(f*Math.PI)+z);
  };
  for(let i=0;i<curve.length;i++){
    for(let j=0;j<8;j++) {
      const a=at(i,j),c=at(i,j+1);
      tube(a,c,.064,powder,6);
      tube(at(i,j,-.434),at(i,j+1,-.434),.042,rail,6);
      tube(a,at(i,j+1,-.434),.036,grey,6);
      if(i===0)continue;
      const p=at(i-1,j),q=at(i-1,j+1);
      quad(p,a,c,q,i%4===1?tint:light);
      quad(q,c,a,p,guard);
      tube(p,a,.04,rail,7);
      for(let t=1;t<=2;t++)tube(p.add(a.sub(p).scale(t/3)),q.add(c.sub(q).scale(t/3)),.029,grey,5);
    }
    if(i===0)continue;
    const a=at(i-1,0),u=at(i,0);
    quad(v(a.x,b,15.871),v(u.x,b,15.871),u,a,blue);
    quad(v(u.x,b+.015,15.871),v(a.x,b+.015,15.871),a,u,high);
    B(u.x-.086,b-.092,15.784,u.x+.091,b+.089,u.z,aluminium);
    if(i%2===0)tube(v(u.x,b,15.861),v(u.x,t,15.861),.121,powder,9);
  }
  // The preserved green and frosted strips above Eataly face outward.
  // The vestibule also needs a visible interior lining above the fascia.
  span([1548.314,-1163.56],[1568.242,-1163.56],n=>{
    for(let j=0;j<13;j++){
      const a=j*n/13,r=(j+1)*n/13;
      B(a,-.124,11.059,r,.041,15.187,dark);
      B(a+.014,-.179,11.158,r-.035,-.117,14.897,rail);
      B(a-.017,-.22,11.063,a+.056,.078,17.851,steel);
      quad(v(a+.033,-.069,15.217),v(r-.026,-.069,15.217),v(r-.026,-.069,19.392),v(a+.033,-.069,19.392),high);
    }
  });
  span([1568.182,-1163.543],[1568.182,-1177.008],w=>{
    for(let j=0;j<7;j++){
      const a=j*w/7,r=(j+1)*w/7;
      for(const [z,h]of [[4.082,7.329],[7.342,10.611],[10.613,14.032],[14.035,18.862]]){
        quad(v(a+.027,0,z),v(r-.034,0,z),v(r-.034,0,h),v(a+.027,0,h),guard);
        B(a-.037,-.117,z,a+.041,.083,h,grey);
        B(a+.032,-.109,z,r-.031,.066,z+.089,powder);
      }
    }
  });
  // Clerestory over the truss at Trinity.
  const l=1504.861,r=1511.254;
  B(l,b,23.181,r,t,23.349,epdm);
  for(const [x,m]of [[1510.757,glassBlue],[1511.095,high]]){
    for(let j=0;j<7;j++){
      const y=b+(t-b)*j/7,v0=y+(t-b)/7;
      const f=bay([x,y],[x,v0]);
      f.front(0,f.n,.013,13.374,23.311,m);
      f.front(f.n,0,.034,13.389,23.311,guard);
      f.box(.007,-.042,13.349,.083,.102,23.341,steel);
    }
  }
  for(const z of [13.325,16.408,19.685,22.882]){
    B(1510.521,b,z,1511.169,t,z+.114,panel);
    B(1510.344,b,z+.009,1510.642,t,z+.046,shadow);
  }
  for(const y of [b,t])B(l,y-.027,13.403,1510.947,y+.031,23.189,chrome);
}
const glassBlue=new M(0x738e9d,-7.729),chrome=new M(0x8d9190,.477);
function vertical(){
  group('Eaton Centre • mezzanine, south closure and glazed atrium trimmers');
  const side=(a,b,top,direction)=>{
    const f=bay(a,b),n=Math.ceil(f.n/2.385);
    f.front(0,f.n,.337,5.069,top,panel);
    for(let j=0;j<n;j++){
      const x=j*f.n/n,u=(j+1)*f.n/n;
      for(const [i,z]of [5.331,10.719,15.98].entries()){
        if(z>top-.124)continue;
        const h=Math.min(z+5.426,top);
        const m=direction?(j%4===2?glaze:blue):(j%5===3?ice:bronzeGlass);
        f.box(x+.002,-.129,z,u-.002,.237,z+.425,i===0?white:salt);
        f.front(x+.047,u-.037,.038,z+.391,h-.048,m);
        f.front(x+.041,u-.032,.184,z+.429,h-.014,j%5===2?warm:j%3===1?cold:dark);
        f.box(x,-.016,z+.348,x+.054,.136,h+.008,edge);
        f.box(x+.003,-.091,h-.228,u-.006,.184,h-.053,concrete);
        if(!direction&&(j+i)%4===0)for(let k=0;k<7;k++)f.front(x+.079,u-.097,.101,h-.499-k*.125,h-.448-k*.125,rail);
      }
    }
    for(const z of [5.121,10.514,15.847])if(z<top-.11)f.box(0,-.302,z,f.n,.283,z+.211,white);
  };
  side([1509.65,-1237.392],[1509.65,-1176.972],21.774,false);
  side([1527.661,-1176.992],[1527.661,-1237.392],16.131,true);
  // Both edges are supported by an outer spandrel and the inner soffit.
  // Upstand clears the membrane and the crossing flue kerbs by 45 mm.
  B(1509.328,-1237.386,21.329,1511.979,-1176.804,21.932,white);
  B(1524.822,-1237.386,15.643,1527.963,-1176.929,16.132,white);
  for(let j=0;j<10;j++){
    const y=-1178.414-6.209*j;
    B(1509.461,y-.086,19.342,1511.943,y+.076,21.34,rail);
    B(1525.041,y-.061,14.611,1527.732,y+.086,15.677,aluminium);
  }
  // Southward sight lines remain open on all three pedestrian levels.
}
export function roofGlass(){vault();crossAisle();vertical()}

