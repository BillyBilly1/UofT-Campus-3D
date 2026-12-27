import { scene } from '../../../../../engine/geometry/context.js';
import { faceBrick, stripStone } from '../../../../../engine/materials/masonry.js';
import { B,M,X,Y,Z,v,group,span,place,panel,face,quad,tri,rod,perimeter,mix,
  ash,iron,lead,zinc,brass,oak,lamp,concrete,grille,slate,chalk,stone } from '../../axis-north/fabric.js';
import { label } from '../../yonge-mid/finishes.js';
import { elevation, silver, tar } from './assembly.js';
import { parkDrive, leafHouse } from '../../../../../simulation/campus/quad-east.js';

// T139453 is the low covered end of the private drive. The entrance to
// municipal garage 304 is a separate opening in the tower on St Luke Lane.
const cast = new M(0xb4aaa0,.0214), edge = new M(0xb7b3ae,.417), soil = new M(0x625443,.0212);
const stem = new M(0x505d37,.0212), blade = new M(0x688344,.0212);
function drive(){
  group('麦格雷戈公园西车道低屋 · McGregor Park west drive enclosure');
  span(...parkDrive,(w)=>{
    const d=16.04,h=2.273;
    const a=1.863,b=5.863;
    B(-.012,.031,0,w+.012,d,.338,cast);
    B(.021,.71,.33,w-.033,d-.035,h-.172,cast);
    // Concrete returns on the south. Set the shutter behind the jambs.
    for (const [l,r] of [[-.01,a],[b,w+.01]]){
      B(l,-.035,.173,r,.763,h-.14,stone);
      B(l-.016,-.054,.079,r+.016,.459,.526,concrete);
      for(const z of [.944,1.369,1.78])panel(l,r,-.041,z,z+.017,ash);
    }
    B(a,.571,.305,b,.726,h-.13,iron);
    B(a,.249,.294,b,.279,2.186,zinc);
    for(let j=0;j<16;j++){
      const z=.361+j*.111;
      face(v(a,.211,z),X.scale(b-a),v(0,.039,.097),edge);
      panel(a,b,.212,z-.016,z+.006,lead);
    }
    B(a-.029,.163,.321,b+.026,.29,.376,iron);
    B(a-.041,-.036,2.129,b+.039,.586,h-.032,cast);
    for(const x of [a,b]){
      B(x-.061,.068,.322,x+.059,.294,2.156,iron);
      B(x-.031,.051,.474,x+.029,.079,2.071,edge);
      B(x-.063,-.094,1.527,x+.073,.072,1.72,zinc);
      panel(x-.039,x+.044,-.099,1.568,1.689,lead);
      for (const z of [1.597,1.632,1.667])panel(x-.025,x+.034,-.102,z,z+.009,chalk);
    }
    // Joined membrane with folded coping. Service ventilation faces the
    // planting bed on the park side. The cross fall drains to the east.
    B(-.014,-.026,h-.195,w+.016,d+.012,h-.091,concrete);
    B(.008,-.031,h-.103,w-.004,d+.018,h-.033,tar);
    for(let j=1;j<=13;j++){
      const y=j*1.131;
      B(.092,y,h-.035,w-.077,y+.045,h-.026,ash);
    }
    for(const x of [0,w]){
      B(x-.063,-.083,h-.184,x+.063,d+.059,h+.058,cast);
      B(x-.084,-.095,h+.053,x+.081,d+.061,h+.082,edge);
      const side=x?1:-1;
      for(let i=0;i<8;i++){
        const y=.067+i*1.994,dx=x+side*.021;
        B(dx-.041,y,.229,dx+.041,y+1.971,h-.143,cast);
        for (const k of [.151,1.831])for(const z of [.741,1.612])
          rod(v(dx,y+k,z),v(dx+side*.043,y+k,z),.027,ash,7);
      }
    }
    for(const y of [0,d]){
      B(-.062,y-.066,h-.184,w+.071,y+.079,h+.064,cast);
      B(-.097,y-.097,h+.061,w+.101,y+.098,h+.093,edge);
    }
    place(v(w,0),Y,()=> {
      for(const y of [4.253,6.247,8.241]){
        B(y-.112,-.148,1.134,y+1.381,-.013,1.864,edge);
        grille(y-.037,y+1.302,-.163,1.187,1.811,iron);
      }
    });
    for(const x of [.211,w-.239]){
      B(x-.069,d-.064,.716,x+.059,d+.13,h-.026,cast);
      rod(v(x,d+.151,.42),v(x,d+.151,h-.031),.061,zinc,9);
      for(const z of [.692,1.843])B(x-.091,d-.057,z,x+.084,d+.217,z+.041,iron);
    }
    // The mapped drive is narrower than the whole enclosure and its
    // centreline is offset 0.45 m from the axis of the roof.
    B(a-.017,-4.401,.149,b+.029,.255,.319,concrete);
    for(const y of [-3.04,-1.76,-.406])B(a-.005,y,.318,b+.012,y+.047,.324,ash);
    B(a-.027,-.721,.314,b+.01,-.511,.331,iron);
    for(let u=a+.032;u<b;u+=.074)B(u,-.728,.329,u+.027,-.502,.337,zinc);
    for(const [x,y,r]of [[.891,-.711,.811],[.271,-1.669,.587],[6.579,-1.331,.477],[7.021,-2.276,.626],[7.482,-2.939,.832]]){
      rod(v(x,y,.216),v(x-.037,y+.042,.294+r*.32),r*.84,stone,7,r*.917);
      rod(v(x-.037,y+.042,.294+r*.32),v(x+.14,y+.041,.42+r*.387),r*.917,cast,7,r*.48);
    }
  });
}
// The city gallery at Opera Place shows a glass-block flank, two sheet
// metal service cabinets at the short end and a weathered copper hip.
const copper=new M(0x668f8a,.434), standingSeam=new M(0x427572,.366),facia=new M(0x568581,.37);
const parkBrick=new M(0x9e593c,faceBrick),baseCourse=new M(0xaba491,stripStone);
const block=new M(0xc4dcce,-8.33),core=new M(0x649387,.37932),rim=new M(0xc4cfc3,.42);
const bind=new M(0x304b22,.0212), lightLeaf=new M(0x819b40,.0212),white=new M(0xe2e2cb,.0212);
const dormerPale=new M(0x8f9995,.418);
function blocks(l,d,z,cols,rows){
  const r=l+cols*.22,t=z+rows*.22;
  B(l-.088,d+.113,z-.077,r+.077,d+.262,t+.051,parkBrick);
  panel(l,r,d+.111,z,t,core);
  for(let i=0;i<=cols;i++){
    const x=l+i*.22;
    B(x-.012,d-.022,z-.021,x+.012,d+.081,t+.018,rim);
    if(i===cols)continue;
    for(let j=0;j<rows;j++){
      const b=z+.22*j,h=b+.209;
      // The centre of each fused glass block is narrower than the rim.
      const p=[v(x+.009,d,b+.011),v(x+.21,d,b+.011),v(x+.21,d,h),v(x+.009,d,h)];
      const q=[v(x+.047,d-.027,b+.042),v(x+.177,d-.027,b+.042),v(x+.177,d-.027,h-.036),v(x+.047,d-.027,h-.036)];
      for(let m=0;m<4;m++)quad(p[m],p[(m+1)%4],q[(m+1)%4],q[m],block);
      quad(...q,block);
      panel(x+.047,x+.161,d+.046,b+.039,b+.056,dormerPale);
    }
  }
  for(let j=0;j<=rows;j++)B(l-.026,d-.018,z+j*.22-.011,r+.021,d+.084,z+j*.22+.011,rim);
  B(l-.092,d-.11,z-.102,r+.081,d+.141,z-.018,baseCourse);
  B(l-.093,d-.042,t+.015,r+.069,d+.056,t+.111,parkBrick);
}
function climbing(branches,y=-.13){
  const at=([x,z])=>v(x,y,z);
  for(const branch of branches){
    for(let n=1;n<branch.length;n++){
      const a=at(branch[n-1]),b=at(branch[n]);
      rod(a,b,.014,oak,5);
      const joints=Math.ceil(a.sub(b).len()/.076);
      for(let k=0;k<joints;k++) {
        const p=mix(a,b,(k+.43)/joints);
        const s=k%2===0?1:-1;
        const tip=p.add(v(.154*s,-.058,.103));
        const mid=p.add(v(.107*s,-.087,.062)),root=p.add(v(.044*s,-.051,-.021));
        const spine=tip.sub(root).scale(.911);
        const end=root.add(spine);
        const left=mid.add(v(-.062,-.014,.071*s)),right=mid.add(v(.062,.014,-.071*s));
        const fall=p.add(v(.164*s,-.083,-.078));
        tri(p,root,left,bind);
        tri(root,end,left,blade);
        tri(root,right,end,stem);
        tri(p,right,fall,bind);
        tri(root,fall,right,lightLeaf);
        tri(mid.add(v(.017,-.046,-.051)),end,left,stem);
      }
    }
  }
}
function flowers(fine){
  const x=0,y=0,h=1,s=1;
  const base=v(x,y,.232);
  for(const [u,t,z]of [[-.236,-.172,.644],[.023,.281,.84],[.149,-.224,.76],[-.336,.18,.801],[.294,.14,.673]]){
    const centre=v(x+u*s,y+t*s,h*z+.217);
    if(fine)rod(base,centre,.013,stem,4);
    for(let j=0;j<6;j++){
      const a=Math.PI*j/3;
      const radial=v(Math.cos(a),Math.sin(a)),cross=Z.cross(radial);
      const apex=centre.add(radial.scale(.081*s)).add(v(0,0,.091*s));
      const left=centre.add(cross.scale(.071*s));
      const right=centre.sub(cross.scale(.071*s));
      const tip=apex.add(radial.scale(.064*s)).add(v(0,0,-.042*s));
      if(fine){
        tri(apex,left,centre,white);
        tri(centre,right,apex,white);
        tri(right,tip,left,white);
      }else if(j<3)tri(base,left,centre,stem);
      else tri(apex,left,right,white);
      const leaf=centre.sub(v(0,0,.168)),end=leaf.add(radial.scale(.246*s)).sub(v(0,0,.068*s));
      const axis=mix(leaf,end,.556).add(v(0,0,.067));
      quad(leaf,axis.sub(cross.scale(.087*s)),end,axis.add(cross.scale(.084*s)),blade);
      if(fine)tri(leaf,end,axis,stem);
    }
  }
}
function leafRoof(w,d){
  const top=3.587,eave=2.847,half=w/2;
  const p=[v(-.169,-.176,eave),v(w+.163,-.176,eave),v(w+.163,d+.175,eave),v(-.169,d+.175,eave)];
  const south=v(half,1.911,top),north=v(half,d-1.914,top);
  const q=[south,south,north,north];
  const down=v(0,0,.148);
  for(let i=0;i<4;i++){
    const j=(i+1)%4,a=p[i],b=p[j],c=q[j],e=q[i];
    quad(a,b,c,e,copper);
    quad(a,a.sub(down),b.sub(down),b,facia);
    rod(a,e,.037,standingSeam,6);
    const w=b.sub(a).len();
    const ridge=c.sub(e).len(),inset=(w-ridge)/2;
    const tiles=i%2?13:9;
    for(let k=1;k<tiles;k++) {
      const t=k/tiles,base=mix(a,b,t);
      const target=t*w<inset?mix(a,e,t*w/inset):(1-t)*w<inset?mix(b,c,(1-t)*w/inset):mix(e,c,(t*w-inset)/ridge);
      const dz=v(0,0,.009);
      rod(base.add(dz),target.add(dz),.015,standingSeam,5);
    }
    rod(a.sub(v(0,0,.128)),b.sub(v(0,0,.128)),.058,standingSeam,7);
  }
  rod(south,north,.044,standingSeam,7);
  B(-.122,-.135,2.69,w+.119,d+.129,2.817,facia);
  for(const x of [.088,w-.088]){
    rod(v(x,d+.113,.321),v(x,d+.113,2.718),.049,standingSeam,7);
    for(const z of [.486,1.573,2.548])B(x-.071,d+.005,z,x+.073,d+.171,z+.038,copper);
  }
}
const plaque=new M(0x23737c,.388),letter=new M(0xefd697,.486);
function tablet(){
  B(-.112,-.113,.209,.112,.121,.323,concrete);
  B(-.037,-.036,.281,.036,.034,1.22,iron);
  const n=scene.v.length;
  B(-.231,-.05,-.324,.231,.02,.324,iron);
  B(-.219,-.058,-.313,.219,-.044,.311,plaque);
  for(const x of [-.207,.203])B(x,-.067,-.298,x+.006,-.053,.297,letter);
  for(const z of [-.296,.294])B(-.205,-.067,z,.21,-.054,z+.006,letter);
  for(const x of [-.183,.186])for(const z of [-.274,.271])rod(v(x,-.072,z),v(x,-.059,z),.006,brass,8);
  label('LEAF',-.075,-.071,.193,.179,.047,letter);
  label('GARDEN',-.028,-.071,.119,.268,.044,letter);
  for(const [name,z,width]of [['BARBARA STEINMAN',.041,.291],['EAST OF BAY',-.031,.148],
    ['DEVELOPMENT CORPORATION',-.054,.324],['CITY OF TORONTO',-.112,.237]]){
    label(name,-.171+width/2,-.069,z,width,.015,letter);
  }
  for (const z of [.083,.022,-.006,-.078,-.09,-.14,-.161,-.187,-.227,-.247])
    panel(-.169,z<-.17?.057:.119,-.066,z,z+.0032,letter);
  // The bronze plate tips toward a standing viewer.
  const c=Math.cos(.487),s=Math.sin(.487),rot=(p)=>v(p.x,c*p.y+s*p.z,c*p.z-s*p.y);
  for(let k=n;k<scene.v.length;k++){
    const p=scene.v[k];
    p.p=rot(p.p).add(v(0,0,1.291));p.n=rot(p.n);
  }
}
function hut(){
  group('叶园砖亭与纪念牌 · Leaf Garden brick pavilion and plaque');
  elevation(...leafHouse,(w,fit)=>{
    const d=5.534;
    // Connect the existing street pavement to the service door across a
    // gap between the concrete walk and the municipal park ground sheet.
    B(.583,d,-.114,3.318,9.94,.313,concrete);
    for (const y of [6.492,7.705,8.928])
      face(v(.583,y,.317),X.scale(2.735),Y.scale(.031),ash);
    B(0,0,-.336,w,d,.518,baseCourse);
    B(.017,.014,.49,w-.017,d-.014,2.756,parkBrick);
    B(-.026,-.026,2.573,w+.025,d+.028,2.681,parkBrick);
    place(v(w,0),Y,()=>blocks(1.129,-.139,.934,16,7));
    place(v(0,d),Y.scale(-1),()=>blocks(1.578,-.139,1.339,10,5));
    // Two cabinets, unequal widths, directly behind the dedication plate.
    for(const [l,r]of [[1.265,2.103],[2.288,2.86]]){
      B(l,-.219,1.132,r,-.008,2.079,dormerPale);
      B(l-.014,-.274,1.148,r+.011,-.206,2.091,silver);
      B(l-.037,-.288,2.091,r+.037,-.033,2.116,dormerPale);
      B(r-.051,-.293,1.614,r-.021,-.253,1.681,iron);
      for(const z of [1.23,1.836])B(l-.019,-.273,z,l+.018,-.237,z+.123,zinc);
      for(const x of [l+.099,l+.209])rod(v(x,-.089,.313),v(x,-.089,1.141),.022,zinc,6);
    }
    place(v(w,d),X.scale(-1),()=>{
      B(.704,-.093,.228,2.941,0,2.551,lead);
      for(const x of [.762,1.837]){
        B(x,-.136,.297,x+1.036,-.049,2.487,standingSeam);
        panel(x+.056,x+.991,-.141,.436,2.353,facia);
        for(const t of [x+.084,x+.896])B(t,-.154,.478,t+.036,-.139,2.3,copper);
        for(const t of [.407,.594,2.127])B(x+.061,-.147,t,x+.96,-.133,t+.037,standingSeam);
        grille(x+.151,x+.889,-.166,.658,1.031,zinc);
      }
      B(1.411,-.196,1.18,1.717,-.149,1.224,silver);
      B(1.684,-.196,1.119,1.739,-.119,1.291,silver);
      B(1.414,-.198,2.579,2.238,-.023,2.678,iron);
      B(1.476,-.206,2.58,2.169,-.187,2.634,lamp);
    });
    leafRoof(w,d);
    climbing([
      [[.126,.214],[.38,1.182],[.266,1.79],[.112,2.674]],
      [[.347,.658],[.594,1.398],[.806,2.384],[.649,2.711]],
      [[.766,.613],[1.031,1.607],[.946,2.436],[1.321,2.714]],
      [[3.46,.226],[3.27,.844],[3.163,1.883],[3.429,2.691]],
      [[3.156,.673],[3.579,1.267],[3.729,2.581]],
      [[3.384,1.122],[2.952,1.625],[3.148,2.318],[2.916,2.619]],
      [[.741,2.253],[1.405,2.467],[2.149,2.546],[2.873,2.668]],
    ]);
    place(v(w,0),Y,()=>climbing([
      [[.14,.387],[.393,1.091],[.273,1.989],[.112,2.683]],
      [[.348,.817],[.759,1.413],[.875,2.141],[.668,2.714]],
      [[.541,1.921],[.779,2.422],[1.899,2.587],[2.733,2.651]],
      [[5.239,.457],[5.021,1.611],[4.827,2.411],[4.499,2.66]],
      [[5.193,.881],[5.313,1.734],[5.307,2.689]],
    ]));
    for(const [x,y,h,s]of [[.187,-.467,1.128,1.11],[.762,-.574,.721,1.38],[3.017,-.492,.976,.873],
      [3.712,-.617,1.201,1.132],[4.277,.047,1.058,1.186],[4.297,.684,.875,.914],[4.488,1.174,1.132,1.071],
      [4.373,1.837,.778,1.05],[4.289,2.497,1.041,1.146],[4.347,3.262,.878,1.31],[4.387,4.015,1.181,1.176],
      [4.323,4.681,.883,.936]])fit(flowers,x,y,.222*(1-h),s,h);
    place(v(1.928,-2.613),v(.981,-.194),tablet);
  });
}
export function gardenRooms(){
  drive();
  hut();
}
