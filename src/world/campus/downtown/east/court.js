// The same local datum spans the west walk, the old rectory steps and
// the rising pedestrian link across the alley to the level 3 entrance.
import {
 v,M,B,X,Y,Z,quad,tri,bay,plate,slab,pole,ring,span,strip,tube,rod,group,
 concrete,steel,grout,aluminium,white,bitumen,bronze,gasket,teak,led,brass,nickel,
 TAU,Dice,ccw,sides,curtain,emitter,between,
} from './construction.js';
import {ring as rect,within} from './navigation.js';
import {
 square,chapelTerrace,terraceStep,half,landing,limits,through,northWalk,rails,
 slopeStart,rampGrade,courtGrade,precinctTrees,whiteStandards,pots,chairs,jamesAxis,
} from './precinct-plan.js';
import { galleryTop } from './heritage-plan.js';
import { westEnd,terrazzo } from './eaton-plan.js';
const granite=new M(0x8c8983,.0213),washed=new M(0xb9b2a6,.0214),
 dark=new M(0x67625f,.0214),edge=new M(0x817d75,.0213),ash=new M(0x97918d,.0214),
 warm=new M(0xa19b94,.0214),paving=new M(0xa5a19a,.0214),
 grey=new M(0x8c8888,.0213),cast=new M(0x45413e,.42),leaf=new M(0x415032,.33),
 lime=new M(0x667747,.319),moss=new M(0x374d33,.32),rose=new M(0x8b493f,.312),
 lilac=new M(0x73393c,.278),rust=new M(0xa04f48,.321),powder=new M(0xe2e1dc,.402),
 ebony=new M(0x39383a,.39),smoke=new M(0x97958c,.0212),stone=new M(0xbeb8ae,.0213);
const drive=[...limits.slice(0,6),[1476.2,-1262.3],[1476.2,-1177.46],[westEnd,-1177.46],
  [westEnd,-1163.52],...limits.slice(12)];
function squareBed(){
  group('Trinity Square • granite cross bands and grey setts');
  slab(drive,-.131,square,dark,grout,concrete);
  sides(ccw(drive),(a,b)=>curtain(a,b,-6.74,-.131,edge));
  // No extra flat plate projects into the lower level of the garden.
  // The high edge terminates at the vestibule. The oblique ridge slopes
  // away from the low Scadding threshold. Keep a continuous substrate
  // between the individual joints on the change of fall.
  const A=v(slopeStart,-1177,square),B1=v(westEnd,-1177,terrazzo),
    C=v(westEnd,-1167.325,terrazzo),D=v(slopeStart,-1164.25,square),
    E=v(westEnd,-1164.25,square);
  quad(A,B1,C,D,dark);
  tri(D,C,E,dark);
  tri(A,v(westEnd,-1177,square),B1,edge);
  quad(B1,v(westEnd,-1177,square-.03),v(westEnd,-1167.325,square-.03),C,edge);
  tri(C,v(westEnd,-1167.325,square-.03),E,edge);
  const rnd=new Dice(141794);
  function pavers(l,b,r,t,w,d,x0,y0,k=0){
    let a=Math.floor((l-x0)/w),e=Math.floor((b-y0)/d);
    for(let j=e;y0+j*d<t;j++){
      const y=Math.max(b,y0+j*d),v=Math.min(t,y0+(j+1)*d);
      if(v-y<.028)continue;
      for(let i=a;x0+i*w<r;i++){
        const x=Math.max(l,x0+i*w),u=Math.min(r,x0+(i+1)*w);
        if(u-x<.027)continue;
        const mid=(x+u)/2,m=(v+y)/2;
        if(k===0&&mid>1490.36&&m>-1157.924&&m< -1134.547)continue;
        if(k===0&&mid>1495.797&&m> -1164.107&&m< -1154.964)continue;
        // Crossing bands are light stone. Smaller dark granite fills and
        // the border adjacent to the shop plantings have distinct coursing.
        const axis=(i+400)%8===0,link=(j+400)%8===0;
        let material=axis||link?washed:rnd.pick([granite,edge,ash,granite,granite,grey,warm]);
        if(k===1)material=(i+400)%9===0||link?stone:rnd.pick([paving,grey,warm,ash,ash,smoke]);
        if(k===2)material=(i+400)%6===0?ash:rnd.pick([grey,granite,granite,edge,ash]);
        if(k===3)material=link?granite:rnd.pick([stone,paving,smoke,washed]);
        const at=(X,Y)=>{
          let h=k===1?galleryTop:k===4?rampGrade(X,Y):square;
          return faceAt(X,Y,h+.009);
        };
        const gap=.0054;
        quad(at(x+gap,y+gap),at(u-gap,y+gap),at(u-gap,v-gap),at(x+gap,v-gap),material);
      }
    }
  }
  function faceAt(x,y,z){return v(x,y,z)}
  // Break the grid at every corner of the apse and porch. Elsewhere it
  // terminates just inside walls, never in the background garden parcel.
  const rects=[
    [1436.01,-1168.47,1446.583,-1122.033],
    [1446.583,-1139.071,1470.618,-1122.033],
    [1470.618,-1133.599,1480.144,-1122.033],
    [1480.144,-1139.112,1491.481,-1122.033],
    [1491.481,-1135.102,1504.844,-1122.033],
    [1446.583,-1168.47,1470.604,-1154.591],
    [1470.604,-1168.47,1480.634,-1160.343],
    [1480.634,-1168.47,1488.255,-1167.114],
    [1487.695,-1154.188,1491.481,-1138.887],
    [1489.922,-1157.35,1491.48,-1154.189],
    [1491.481,-1154.188,1495.79,-1135.102],
    [1489.938,-1163.965,1495.818,-1154.188],
    [1488.255,-1168.47,slopeStart,-1163.965],
    [1495.817,-1164.223,westEnd,-1163.976],
    [1461.2,-1177,slopeStart,-1168.47],
  ];
  for(const r of rects)pavers(...r,.448,.386,1491.57,-1171.764,0);
  pavers(...chapelTerrace,.611,.529,1492.117,-1152.669,1);
  pavers(landing[0],landing[1],chapelTerrace[0],landing[3],.611,.529,1492.117,-1152.669,1);
  pavers(slopeStart,-1176.998,westEnd,-1164.221,.448,.386,1491.57,-1171.764,4);
  pavers(1461.2,-1224.12,1473.001,-1177.002,.486,.498,1464.846,-1215.69,2);
  pavers(1470.75,-1262.3,1473.439,-1224.12,.486,.498,1464.846,-1215.69,2);
  pavers(1459.107,-1122.027,1464,-1082.49,.609,.668,1463.104,-1120.414,3);
  // Bronze inspection covers in the apse walk and outlet at the corner.
  for(const [x,y,r]of [[1491.455,-1161.763,.341],[1493.181,-1167.257,.295],[1443.175,-1158.996,.309],[1482.203,-1129.538,.263]]){
    const z=courtGrade(x,y);
    pole(x,y,z,z+.018,r,ebony,20);
    pole(x,y,z+.017,z+.026,r*.89,cast,20);
    ring(v(x,y,z+.026),X,Y,r*.758,.009,ebony,20);
    for(let k=-2;k<=2;k++)B(x-r*.49,y+.054*k,z+.026,x+r*.49,y+.054*k+.019,z+.036,gasket);
  }
  for(const [x,y]of [[1492.432,-1142.295],[1492.249,-1151.821],[1459.797,-1127.981],[1481.582,-1169.457]]){
    B(x-.261,y-.184,square,x+.261,y+.171,square+.021,cast);
    for(let j=-5;j<=5;j++)B(x+.039*j,y-.139,square+.021,x+.039*j+.022,y+.12,square+.029,gasket);
  }
}
function courtSteps(){
  group('Trinity Square • shared raised court, drain and Scadding grille');
  const [a,b,r,t]=chapelTerrace;
  const [c,d,,u]=landing;
  for(const [step,z]of [[terraceStep,half],[0,galleryTop]]){
    const x=a-step,y=b-step,l=c-step,k=d-step;
    const polygon=[[x,y],[r,y],[r,t],[l,t],[l,k],[x,k]];
    slab(polygon,step?square-.013:half-.004,z,warm,edge);
    for(const [p,q]of [[[l,k],[x,k]],[[x,k],[x,y]],[[x,y],[r,y]]]){
      const f=bay(p,q),n=Math.ceil(f.n/1.27);
      for(let j=0;j<n;j++){
        const l=f.n*j/n,r=f.n*(j+1)/n;
        f.box(l+.002,-.019,z-.072,r-.002,.198,z+.014,j%3?ash:granite);
        f.front(l-.003,l+.003,-.011,z-.143,z-.069,grout);
      }
    }
  }
  for(const [[x,y],[u,t]]of rails) {
    const H=galleryTop+.926;
    for(const [X,Y]of [[x,y],[u,t]]){
      const z=courtGrade(X,Y);
      pole(X,Y,z-.011,H,.024,nickel,8);
      pole(X,Y,z,z+.037,.065,aluminium,9);
    }
    tube(v(x,y,H),v(u,t,H),.026,aluminium,8);
  }
  // Granite step and the short stainless guard visible at the right
  // edge of the August 2026 image. No invented door behind the gate.
  const l=1502.66,y=-1165.852,k=1504.789;
  B(l,y,.193,k,-1164.121,.791,ash);
  B(1503.522,-1164.127,.196,k,-1155.164,.753,edge);
  B(l-.018,y-.017,.743,k,-1164.142,.801,stone);
  for(const [x,t]of [[l+.027,y+.011],[k-.14,y+.011],[l+.027,-1164.174]]){
    pole(x,t,.783,1.752,.031,nickel,9);pole(x,t,.795,.848,.083,steel,8);
  }
  for(const z of [1.19,1.756]){
    tube(v(l+.027,y+.011,z),v(k-.139,y+.011,z),.034,nickel,8);
    tube(v(l+.027,y+.011,z),v(l+.027,-1164.136,z),.034,nickel,8);
  }
  for(let i=0;i<10;i++)B(1503.505+i*.143,-1155.201,.631,1503.541+i*.143,-1155.16,1.663,steel);
  B(1503.491,-1155.23,1.638,k,-1155.123,1.691,steel);
}
// Clipped boxwood interspersed with upright shrubs. The dense core
// casts shadows. Faceted, folded leaf pairs roughen only the silhouette.
const twig=new M(0x5a5534,.292),sage=new M(0x798649,.332),
 lightGreen=new M(0x76894e,.313),forest=new M(0x2d4628,.318),
 champagne=new M(0xffe9bd,1.668),lens=new M(0xa4a39c,-7.572),
 redVine=new M(0x9d4448,.364),wine=new M(0x702941,.359);
function boxwood(x,y,z,a,b,h,rnd,spire) {
  const pts=[],n=8;
  for(let j=0;j<n;j++){
    const u=(j+.174)*TAU/n,d=rnd.sample(.87,1.083);
    pts.push([Math.cos(u)*a*d,Math.sin(u)*b*d,rnd.sample(-.082,.083)*h]);
  }
  const crown=spire?.513:.761;
  const top=v(x,y,z+h);
  for(let j=0;j<n;j++){
    const q=pts[j],t=pts[(j+1)%n];
    const point=(p,s,k)=>v(x+p[0]*s,y+p[1]*s,z+h*k+p[2]);
    const a=point(q,1,.413),b=point(t,1,.413),c=point(t,crown,.844),d=point(q,crown,.844);
    quad(point(q,.67,.011),point(t,.67,.011),b,a,forest);
    quad(a,b,c,d,rnd.pick([leaf,leaf,moss]));
    tri(d,c,top,rnd.pick([moss,leaf,forest]));
  }
  for(let j=0;j<84;j++) {
    const t=j*2.399+(.061*j)%1,c=Math.cos(t),s=Math.sin(t);
    const u=rnd.sample(.176,.998),k=(u>.411?u>.844?crown*(1-u)/.156:1-(1-crown)*(u-.411)/.433:.81+u*.36);
    const r=k*rnd.sample(.931,1.051),l=rnd.sample(.031,.075),dx=c*l,dy=s*l;
    const X=x+a*c*r,Y=y+b*s*r,Z=z+h*u;
    const A=v(X-dx*.316,Y-dy*.316,Z-l*.443),D=v(X+dx,Y+dy,Z+.576*l),
      C=v(X+dy*.51+dx*.62,Y-dx*.51+dy*.62,Z+l*.54),
      T=v(X-dy*.7+dx*.57,Y+dx*.7+dy*.57,Z+l*.45);
    const m=rnd.pick(u>.482?[lime,lightGreen,moss,leaf,sage,leaf]:[moss,forest,leaf,twig,leaf]);
    tri(A,C,D,m);
    tri(A,D,T,m);
  }
}
function flowerWalk(){
  group('CF Toronto Eaton Centre • twelve garden lanterns and vine screens');
  const rnd=new Dice(50741);
  for(const [j,[x,y]]of whiteStandards.entries()){
    const z=courtGrade(x,y),h=z+3.084;
    // Alternating paired low troughs and single deep square pots.
    const [l,b,r,t]=pots[j];
    const single=j%3===1||j===11;
    const shape=(a,u,d,f,k)=>{
      const H=z+k;
      B(a+.023,d+.017,z-.085,u-.021,f-.021,z+.059,cast);
      B(a,d,z+.041,u,f,H,ebony);
      B(a-.009,d-.01,H-.079,u+.012,f+.011,H+.014,cast);
      B(a+.008,d+.012,H+.013,u-.012,f-.015,H+.019,bitumen);
    };
    if(single){
      shape(l+.211,r-.198,b-.094,t+.039,.516);
      boxwood(x,y,z+.518,.326,.301,.913,rnd,true);
      boxwood(x-.264,y+.14,z+.519,.154,.192,.362,rnd,false);
      boxwood(x+.26,y-.169,z+.514,.161,.199,.39,rnd,false);
    }else{
      const split=j%3===0;
      if(split){
        shape(l,x-.017,b+.102,t-.02,.336);
        shape(x+.016,r,b+.082,t-.024,.374);
      }else shape(l-.089,r+.137,b+.067,t-.011,.331);
      for(let k=0;k<5;k++)boxwood(l+.181+k*.234,y+.153*(k%2)-.052,z+.329,.203,.219,rnd.sample(.301,.547),rnd,false);
    }
    // Four slender extrusions make the actual open standard. A recessed
    // clear drum and brushed reflector sit just below the circular hood.
    const Y=y-.343;
    B(x-.137,Y-.101,z-.079,x+.136,Y+.109,z+.159,powder);
    for(const i of [-1,1])for(const j of [-1,1]){
      const a=x+i*.097,t=Y+j*.089;
      B(a-.017,t-.019,z+.102,a+.017,t+.019,h+.01,powder);
      B(a-.022,t-.023,h-.461,a+.022,t+.023,h+.012,powder);
    }
    for(const u of [.565,1.287,2.028,2.591]){
      B(x-.114,Y-.105,z+u,x+.114,Y+.106,z+u+.021,powder);
    }
    B(x-.098,Y-.086,h-.526,x+.098,Y+.088,h-.43,powder);
    pole(x,Y,h-.439,h-.293,.071,steel,12);
    pole(x,Y,h-.287,h-.048,.078,j%3===0?champagne:aluminium,12);
    if(j%3===0)pole(x,Y,h-.249,h-.081,.099,champagne,12);
    pole(x,Y,h-.321,h-.019,.097,lens,12);
    pole(x,Y,h-.059,h+.009,.126,powder,12);
    pole(x,Y,h+.006,h+.02,.151,aluminium,12);
    if(j%3===0)emitter(v(x,Y+.124,h-.164),3.773,1.13,0xffedcf);
  }
  for(let j=0;j<11;j++){
    const [x,y]=whiteStandards[j],X=x+.117,r=x+2.035,z=courtGrade(x,y),t=y-.557;
    B(X,t-.036,z+.459,r,t+.042,z+.573,cast);
    B(X,t-.036,z+1.912,r,t+.042,z+1.974,cast);
    // Bronze mesh cut through the planter dividers, with vines rooted
    // at four different points. Keep visible variation in trailing lengths.
    for(let i=0;i<15;i++){
      const p=X+.038+i*.128;
      B(p-.019,t-.025,z+.513,p+.022,t+.044,z+1.933,ebony);
      if(i<14)for(let k=0;k<6;k++){
        const q=z+.536+.231*k;
        tube(v(p,t+.026,q),v(p+.128,t+.038,q+.119),.013,cast,4);
        tube(v(p+.128,t+.038,q+.119),v(p,t+.026,q+.233),.013,ebony,4);
      }
    }
    for(let i=0;i<13;i++){
      const l=X+.053+i*.146,drop=rnd.sample(.232,1.122);
      let A=v(l,t+.047,z+1.99);
      const m=rnd.pick([rose,wine,lilac,leaf,redVine,rust,rose]);
      const n=Math.ceil(drop/.078);
      for(let k=0;k<n;k++){
        const p=l+.052*Math.sin(i+.851*k),h=z+1.993-k*.078;
        const D=v(p,t+.087,h-.064);
        tube(A,D,.008,twig,4);
        for(const sign of [-1,1]){
          const u=p+sign*rnd.sample(.028,.073),y=t+rnd.sample(.11,.156),Z=h+rnd.sample(-.035,.036);
          const a=rnd.sample(.036,.076),paint=k%4?m:rnd.pick([redVine,leaf,rose]);
          const T=v(u,y,Z+a),C=v(u+a,y,Z+.128*a),L=v(u-a,y,Z),R=v(u,y+.044,Z-1.317*a);
          tri(L,T,R,paint);
          tri(T,C,R,paint);
          tri(T,L,R,paint);
          tri(C,T,R,paint);
        }
        A=D;
      }
    }
    B(X-.124,t-.051,z+1.925,r+.097,t+.062,z+1.99,powder);
    B(X-.142,t-.901,z-.035,r+.076,t-.032,z+.521,edge);
    B(X-.133,t-.919,z+.423,r+.082,t+.041,z+.563,teak);
  }
  // Short stainless stopper at the return of the south transept.
  const x=1481.416,y=-1161.521;
  pole(x,y,.207,.292,.103,nickel,12);
  pole(x,y,.272,.975,.061,steel,12);
  pole(x,y,.893,.96,.068,gasket,12);
  pole(x,y,.967,.991,.072,aluminium,12);
}
function orchard(){
  group('Trinity Square • tree grilles, benches and wall returns');
  for(const [i,[x,y,h,r]]of precinctTrees.entries()){
    const z=courtGrade(x,y);
    const m=i===8||i===15?grout:edge,l=i===8?.177:.489;
    pole(x,y,z-.021,z+.041,l,m,16);
    pole(x,y,z+.041,z+.053,l*.664,bitumen,16);
    ring(v(x,y,z+.052),X,Y,l*.881,.013,steel,16);
    for(let i=0;i<13;i++){
      const a=i*TAU/13,c=Math.cos(a),s=Math.sin(a);
      tube(v(x+l*.491*c,y+l*.491*s,z+.058),v(x+l*.883*c,y+l*.883*s,z+.058),.012,cast,4);
    }
  }
  for(const [x,y]of chairs){
    for(const i of [-1,1]){
      B(x+i*.727-.048,y-.223,square,x+i*.727+.038,y+.199,square+.4,steel);
      tube(v(x+i*.727,y+.18,square+.351),v(x+i*.727,y+.33,square+.894),.036,steel,7);
    }
    for(let i=0;i<6;i++)B(x-.948,y-.227+i*.073,square+.397,x+.948,y-.167+i*.073,square+.46,teak);
    for(let i=0;i<4;i++)B(x-.953,y+.18+i*.018,square+.491+i*.098,x+.953,y+.236+i*.018,square+.569+i*.098,teak);
  }
}
export function court(){squareBed();courtSteps();flowerWalk();orchard()}

