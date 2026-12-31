
// Grange Park and the Butterfield apron. Exact adjoining cuts prevent
// broad coplanar overlays. Irregular garden and water edges stay distinct.
import {ShapeUtils,Vector2} from 'three';
import {
  M,B,v,X,Y,Z,pi,tau,quad,face,panel,tri,rod,rodZ,beam,rim,slab,plate,
  span,group,place,frame,rainpipe,text,div,mix,emitter,tube,corner,
  snow,ash,stone,lead,brass,iron,onyx,clear,highGlass,warmWall,lamp,
  ivory,oak,zinc,sill,shell,black,rubber,tile,cream,alloy,cedar,walnut,pine,
} from './craft.js';
import {ground,edging,curbs,walks,dogRun,splash,jets,flowerBeds} from './park-survey.js';
import {benches,bins,tables,poles,planting} from './park-fixtures.js';
import {pavilions,hutDoors,parkSolids,cycleStands,placed} from './park-plan.js';
import {aquaverde,pavementInlays,poolEdge} from './rill.js';
import {beds} from './flowering.js';
import {formPoint,formTrees} from './form-plan.js';
import {Tree} from '../../landscape/grove.js';
import {Norway,Sugar,Elm,Linden,Oak,Veteran,Plane,Birch,Broad,Crimson,BlueSpruce,Fir,diameter} from '../../landscape/tree-sites.js';
import {block} from '../../../../engine/geometry/context.js';
const asphalt=new M(0x68676a,.0213),dark=new M(0x777478,.0213),stoneGrey=new M(0xb9b2a7,.0212),
  pavement=new M(0xbcb8b1,.0214),joint=new M(0x887f74,.0213),edge=new M(0xc8c3b9,.0214),
  paver=new M(0xa5a3a1,.0212),setts=new M(0xa48676,.0212),slate=new M(0x969899,.0214),
  steel=new M(0x5b5954,.431),wood=new M(0xac773e,.0218),bark=new M(0x88512f,.0218),
  spalt=new M(0xc58855,.0218),oldTimber=new M(0x896044,.0218),
  barkDark=new M(0x4b3420,.0218),bronze=new M(0x594e42,.446),shadow=new M(0x332c25,.329),
  post=new M(0x504d47,.384),crown=new M(0x807a73,.422),letter=new M(0xece9de,.321),
  chip=new M(0xc29a6d,.0213),ironGrey=new M(0x383633,.371),limestone=new M(0xccc6bb,.0212),
  yellow=new M(0xeeb825,.321),red=new M(0xbc3519,.331),blue=new M(0x3178a2,.419),mint=new M(0x73af66,.338),
  sawn=new M(0xaa815c,.0218),lawn=new M(0x748746,.0217),turf=new M(0x6d8043,.0217),gravel=new M(0x9c876c,.0213),
  deep=new M(0x556d37,.0217),mulch=new M(0x5c4e3f,.0213),brick=new M(0x8f6556,.0213),
  bottle=new M(0x395237,.43),leaf=new M(0x618332,.27),green=new M(0x465e37,.25),
  sage=new M(0x879f42,.25),lush=new M(0x738448,.22),chartreuse=new M(0x9fa84c,.237),
  pink=new M(0xd3607b,.238),lavender=new M(0xb590c1,.21),lemon=new M(0xe9c739,.25),
  glass=new M(0x8ba5ad,-7),dusk=new M(0x363437,.37923);
const colours={asphalt,dark,garden:mulch,lawn,sand:chip,light:limestone,stone:stoneGrey,pavers:pavement,
  path:paver,gravel,deck:sawn,clay:brick,moss:deep,turf,slate,setts};
const toe=.211;
function surfaces(){
  const toRing=p=>p.map(([a,b])=>new Vector2(a,b));
  for(const [key,areas] of ground)for(const parts of areas){
    const z=key==='asphalt'?.105:toe;
    const rings=parts.map(toRing);
    const tris=ShapeUtils.triangulateShape(rings[0],rings.slice(1));
    const pts=rings.flat().map(p=>v(p.x,p.y,z));
    for(const [a,b,c] of tris)tri(pts[a],pts[b],pts[c],colours[key]);
  }
  for(let [a,b] of (curbs.flatMap(r=>r.slice(1).map((p,j)=>[r[j],p])))){
    if(a[0]>695)continue;
    const [x,y]=a,[u,t]=b;
    beam(v(x,y,.15),v(u,t,.15),.168,.187,edge,Z);
    beam(v(x,y,.221),v(u,t,.221),.033,.226,limestone,Z);
  }
  beam(v(634.003,-1191.914,.143),v(634.003,-1177.819,.143),.141,.168,beige,Z);
  for(let p of edging)for(let i=1;i<p.length;i++){
    const a=v(...p[i-1],.222),b=v(...p[i],.222);
    if(a.x<510.487&&a.y< -1080||a.sub(b).len()<.05)continue;
    beam(a,b,.041,.092,edge,Z);
  }
  // Narrow scored paving follows tangents of the loop. At every
  // junction the lower level is continuous under the score.
  for(let [id,w,p] of walks){
    if(![5686862,5686863,5686865,695014486,695014487,695014488,1025735241,698056573,681174656].includes(id))continue;
    let s=0,t=.223;
    const wood=id===695014486||id===695014487||id===695014488;
    const step=wood?.207:id===5686862?.931:.796;
    for(let j=1;j<p.length;j++){
      const a=v(...p[j-1],t),b=v(...p[j],t),d=b.sub(a),len=d.len();
      if(len<.02)continue;
      const e=d.unit(),l=Z.cross(e);
      while(s<len){
        const c=a.add(e.scale(s)),m=c.sub(l.scale(w*.482));
        face(m,e.scale(wood?.016:.018),l.scale(w*.964),wood?oldTimber:joint);
        if(wood&&j%2===0)for(let k of [-1,1]){
          const h=c.add(l.scale(k*w*.431));
          face(h.sub(l.scale(.016)).add(Z.scale(.005)),e.scale(.031),l.scale(.031),ironGrey);
        }
        s+=step;
      }
      if(id===5686862){
        for(let q of [-2,-1,1,2])face(a.add(l.scale(q*.968)),d,l.scale(.022),joint);
      }
      s-=len;
    }
  }
}
const beige=new M(0xc1bbaf,.0214);
export function westTrees(grove){
  // Surveyed terrace trees have a narrower crown and their roots
  // are above the pavement. Each retaining wall has its own solid.
  for(const [i,[u,t,h,z]] of formTrees.entries()){
    const [x,y]=formPoint(u,t);
    const type=i>2?Birch:Elm,nominal=i>2?9.3:8.1;
    grove.placements.push(new Tree(type,v(x,y,z-.017),.51+i*2.396,
      i>2?.297:.395,h/nominal,54));
  }
  const small=[Elm,Birch,Sugar,Crimson],mid=[Norway,Plane,Linden,Sugar,Broad,Oak],large=[Veteran,Linden,Oak,Plane];
  for(let i=0;i<planting.length;i++){
    const [x,y,h]=planting[i];
    const all=h>16.8?large:h>10.3?mid:small;
    const pick=Math.floor(Math.abs(x*.531+y*.79+h*4.843));
    const conifer=x>579.46&&x<584.016&&y< -1248.172&&y> -1290.76;
    const type=conifer?(i%2?Fir:BlueSpruce):all[pick%all.length];
    const expected=conifer?11.86:type===Veteran?21.1:type===Elm?8.1:type===Sugar?9.2:type===Oak?15.5:type===Linden?14.6:type===Birch?9.3:type===Plane?15.1:12.7;
    const high=Math.min(1.395,Math.max(.444,h/expected));
    const wide=Math.min(conifer?.846:1.483,Math.max(.473,high*(.778+.092*(pick%4))));
    const z=(x>677&&x<692&&y> -1228&&y< -1225.55)?.472:.192;
    grove.placements.push(new Tree(type,v(x,y,z),.638+i*2.39996,wide,high,51));
    const r=diameter[type]*wide*.00475;
    block(x-r,y-r,x+r,y+r);
  }
}
function seat(back){
  const z=.66;
  for(let x of [-.684,.684]){
    B(x-.042,-.219,.19,x+.041,-.157,z,lead);
    B(x-.041,.171,.19,x+.04,.222,z,lead);
    B(x-.067,-.283,z-.114,x+.067,.237,z-.041,zinc);
    if(back)beam(v(x,.153,.576),v(x,.323,1.143),.051,.069,steel,X);
  }
  for(let j=0;j<16;j++){
    const x=-.946+j*.119;
    const m=[wood,bark,wood,oldTimber,spalt,wood][j%6];
    B(x,-.278,.603,x+.101,.219,z,m);
    if(back)beam(v(x+.051,.208,.787),v(x+.051,.286,1.144),.102,.069,m,X);
  }
  if(back){
    beam(v(-.882,.284,.86),v(.876,.284,.86),.043,.047,lead,Z);
    beam(v(-.882,.333,1.079),v(.876,.333,1.079),.047,.051,lead,Z);
  }
}
function table(){
  for(let x of [-.62,.62]){
    for(let sign of [-1,1]){
      beam(v(x,sign*.633,.245),v(x,sign*.253,.922),.061,.108,steel,X);
      B(x-.049,-.789,.529,x+.046,.791,.609,steel);
    }
  }
  for(let j=0;j<8;j++)B(-.919,-.39+j*.099,.911,.919,-.307+j*.099,.968,wood);
  for(let a of [-.781,.434])for(let j=0;j<3;j++)B(-.912,a+j*.119,.603,.912,a+.103+j*.119,.661,bark);
}
function bin(recycle){
  B(-.363,-.219,.215,.363,.221,1.188,steel);
  B(-.387,-.248,1.092,.389,.251,1.149,ironGrey);
  B(-.344,-.197,1.131,.345,.197,1.356,recycle?blue:bottle);
  B(-.36,-.217,1.335,.362,.219,1.397,post);
  for(let j=0;j<7;j++)B(-.314+j*.098,-.245,.289,-.239+j*.098,-.218,.947,crown);
  B(-.244,-.227,1.168,.241,-.193,1.313,shadow);
  B(-.194,-.279,.929,.193,-.245,1.059,recycle?blue:bottle);
  text(recycle?'RECYCLE':'LITTER',0,-.291,.998,.298,.065,letter);
}
function rack(n,spacing){
  for(let i=0;i<n;i++){
    const x=(i-(n-1)*.5)*spacing;
    const p=v(x,-.338,.207),q=v(x,.337,.204);
    tube([p,p.add(Z.scale(.692)),v(x,-.295,.997),v(x,-.212,1.041),v(x,.218,1.041),v(x,.297,1.005),q.add(Z.scale(.691)),q],.028,n<8?alloy:steel,6);
    for(let l of [p,q])B(l.x-.071,l.y-.082,.21,l.x+.081,l.y+.075,.247,zinc);
  }
}
function pathlight(i){
  // Slim, dark tapered pole and short cylindrical lantern as in
  // Aldershot's Grange Park construction photographs.
  rodZ(0,0,.168,.312,.184,steel,10);
  rodZ(0,0,.295,.763,.122,post,10,.098);
  rodZ(0,0,.748,5.082,.097,post,10,.075);
  rodZ(0,0,5.063,5.176,.087,crown,10);
  rodZ(0,0,5.176,5.574,.091,lamp,10);
  rodZ(0,0,5.533,5.971,.098,ironGrey,10);
  for(let j=0;j<4;j++)rodZ(0,0,5.255+.083*j,5.267+.083*j,.094,zinc,10);
  if(i%2===0)emitter(v(0,-.413,5.126),7.221,.761,0xffd29a);
  B(-.054,-.114,.594,.054,-.078,.861,steel);
}
function furniture(){
  function here(x,y,t,fn){place(v(x,y),v(Math.cos(t),Math.sin(t)),fn);}
  for(let [x,y,t,b] of benches)here(x,y,t,()=>seat(b));
  for(let [x,y,t,r] of bins)here(x,y,t,()=>bin(r));
  for(let [x,y,t] of tables)here(x,y,t,table);
  let i=0;
  for(let [x,y,t] of poles)here(x,y,t,()=>pathlight(i++));
  for(let [x,y,t,n,d] of cycleStands)here(x,y,t,()=>rack(n,d));
  for(let [x,y] of [[621.989,-1148.34],[594.714,-1189.714]]){
    rodZ(x,y,.193,.279,.226,steel,12);
    rodZ(x,y,.231,1.241,.175,steel,12);
    rodZ(x,y,1.196,1.302,.247,alloy,14);
    rodZ(x,y,1.288,1.315,.21,steel,14);
    tube([v(x+.131,y,1.29),v(x+.136,y,1.409),v(x+.103,y,1.427),v(x+.066,y,1.394)],.018,zinc,7);
    B(x-.053,y-.18,.95,x+.059,y-.163,1.096,blue);
    B(x-.116,y-.379,.287,x+.116,y-.094,.352,steel);
    rodZ(x,y-.358,.307,.374,.163,steel,14,.197);
    rodZ(x,y-.358,.371,.384,.197,alloy,15);
    rodZ(x,y-.358,.38,.388,.168,glass,15);
    tube([v(x,y-.136,.566),v(x,y-.267,.564),v(x,y-.291,.521)],.021,alloy,7);
    B(x-.134,y-.129,1.304,x+.144,y+.045,1.67,steel);
    B(x-.089,y-.161,1.343,x+.084,y-.118,1.624,ironGrey);
    B(x-.086,y-.259,1.582,x+.086,y-.149,1.645,alloy);
    rodZ(x,y-.202,1.532,1.588,.022,steel,8);
    B(x-.029,y-.172,1.427,x+.03,y-.154,1.504,mint);
  }
  // OCAD emergency tower and the yellow standpipe north of the dog run.
  here(685.716,-1138.711,.058,()=>{
    B(-.137,-.127,.171,.134,.131,2.744,blue);
    B(-.138,-.126,2.631,.138,.137,2.848,glass);
    B(-.144,-.147,2.793,.149,.143,2.915,blue);
    B(-.084,-.138,1.113,.085,-.111,1.448,zinc);
    rod(v(0,-.133,1.218),v(0,-.162,1.218),.042,red,9);
    for(let [i,s] of [...'EMERGENCY'].entries())text(s,0,-.137,2.49-i*.113,.095,.082,letter);
  });
  here(605.341,-1186.455,-.093,()=>{
    rodZ(0,0,.206,.873,.122,yellow,12);
    for(let z of [.272,.823])rodZ(0,0,z,z+.052,.166,yellow,12);
    rodZ(0,0,.856,1.037,.146,yellow,12,.052);
    rodZ(0,0,1.008,1.068,.031,steel,6);
    for(let k of [0,1,2]){
      const d=v(Math.cos(k*pi/2),-Math.sin(k*pi/2),0),p=v(0,0,.651);
      rod(p,p.add(d.scale(.208)),.073,yellow,8);
      rod(p.add(d.scale(.193)),p.add(d.scale(.266)),.087,blue,8);
      rod(p.add(d.scale(.258)),p.add(d.scale(.291)),.04,iron,6);
    }
  });
  here(690.012,-1191.351,-.011,()=>{
    B(-6.789,-.319,.103,6.789,.337,.194,ironGrey);
    for(let i=0;i<18;i++){
      const x=div(i+.5,18,-6.789,6.789);
      B(x-.097,-.211,.184,x+.091,.091,.722,lead);
      B(x-.106,-.215,.702,x+.105,.143,.841,bottle);
      B(x-.058,-.223,.714,x+.057,-.217,.769,mint);
    }
    B(-6.688,-.227,.177,-6.197,.164,1.971,post);
    B(-6.724,-.256,1.172,-6.174,.181,2.094,bottle);
    panel(-6.641,-6.241,-.262,1.331,1.714,glass);
    text('BIKE SHARE',-6.436,-.264,1.927,.467,.074,letter);
  });
}

// Three small independent buildings. The first two have OSM outlines;
// maintenance has the curved corners of the City multipatch. Post faces
// follow tangents and clear the steel doors. No extended toilet slab.
function pavilion(p,j){
  const z=3.215+j*.145;
  const c=p.reduce(([a,b],[x,y])=>[a+x/p.length,b+y/p.length],[0,0]);
  const out=(u,f)=>[c[0]+(u[0]-c[0])*f,c[1]+(u[1]-c[1])*f];
  const wall=p.map(u=>out(u,.967)),roof=p.map(u=>out(u,1.026));
  slab(p,.113,.351,bronze);
  slab(wall,.317,z,shadow,ironGrey);
  slab(roof,z-.104,z+.045,bronze,post);
  rim(roof,z+.034,z+.093,.083,bronze);
  const {x:doorX,y:doorY,angle,width}=hutDoors[j];
  // The iron doorway sits within a locally straight line across the
  // two neighbouring facets. Narrow gaps between slats stay shaded.
  const centre=v(doorX,doorY),t=v(Math.cos(angle),Math.sin(angle));
  for(let i=0;i<p.length;i++){
    const a=p[i],b=p[(i+1)%p.length];
    span(a,b,w=>{
      const n=Math.max(1,Math.round(w/.107));
      for(let k=0;k<n;k++){
        const x=(k+.5)*w/n,pt=mix(v(...a),v(...b),x/w);
        if(pt.sub(centre).len()<width*.522)continue;
        const m=[wood,bark,wood,spalt,wood,oldTimber,spalt][(i*17+k)%7];
        B(x-.03,-.064,.36,x+.032,.093,z+.083,m);
        B(x-.031,-.067,z+.052,x+.034,.098,z+.096,spalt);
      }
      for(let h of [.517,1.651,z-.264])B(0,.023,h,w,.091,h+.061,barkDark);
    });
  }
  place(centre,t,()=>{
    const a=-width*.5,b=-a;
    B(a-.082,-.093,.274,b+.082,.224,z+.049,bronze);
    frame(a,b,-.119,.311,2.749,.064,.082,post);
    const n=j===2?2:1;
    for(let k=0;k<n;k++){
      const x=div(k,n,a+.057,b-.059),s=div(k+1,n,a+.057,b-.059);
      B(x+.016,-.144,.334,s-.014,-.104,2.672,steel);
      B(x+.038,-.153,.347,s-.045,-.131,.527,crown);
      const h=k?x+.148:s-.149;
      rodZ(h,-.218,1.143,1.564,.019,zinc,7);
      for(let z of [1.183,1.536])rod(v(h,-.143,z),v(h,-.218,z),.02,zinc,6);
    }
    if(j!==2){
      B(-.237,-.177,1.651,.251,-.131,1.946,bronze);
      text('WC',.02,-.182,1.808,.343,.178,letter);
      B(-.396,-.177,1.167,-.291,-.147,1.329,alloy);
      rod(v(-.338,-.178,1.247),v(-.338,-.197,1.247),.042,blue,7);
    }
    B(a-.064,-.673,.191,b+.069,.073,.259,beige);
    B(a,-.141,2.853,b,-.091,2.902,lamp);
    emitter(v(0,-.469,2.746),3.257,.454,0xffdfb1);
  });
  const [x,y]=c;
  B(x-.563,y-.233,z+.029,x+.514,y+.311,z+.152,bronze);
  B(x-.651,y-.291,z+.134,x+.602,y+.373,z+.213,post);
  for(let k=0;k<9;k++)B(x-.521+.118*k,y-.227,z+.21,x-.46+.118*k,y+.254,z+.246,ironGrey);
}
function dogPark(){
  const p=dogRun;
  for(let i=0;i<p.length;i++){
    const a=p[i],b=p[(i+1)%p.length];
    span(a,b,w=>{
      const n=Math.max(1,Math.round(w/2.349));
      const gate=i===0||i===16;
      for(let j=0;j<n;j++){
        const x=w*j/n,t=w*(j+1)/n;
        rodZ(x,0,.164,1.453,.039,post,7);
        rodZ(x,0,1.433,1.486,.046,ironGrey,7);
        if(gate&&j===n-1){
          place(v(x,0),v(.051,-.9987),()=>{
            const l=t-x;
            frame(.026,l-.018,-.035,.296,1.404,.051,.076,post);
            beam(v(.071,-.061,.352),v(l-.101,-.061,1.329),.039,.043,lead,Y);
            B(l-.197,-.114,1.114,l+.021,.073,1.224,iron);
            B(.123,-.087,.808,.596,-.063,1.158,bottle);
            text('DOGS',.373,-.093,.994,.407,.094,letter);
            for(let a=.161;a<l-.098;a+=.107)B(a,-.031,.35,a+.018,.008,1.345,post);
          });
          continue;
        }
        for(let h of [.301,1.392])rod(v(x,0,h),v(t,0,h),.026,steel,6);
        const s=Math.max(1,Math.round((t-x)/.134));
        for(let k=0;k<s;k++){
          const a=div(k+.5,s,x,t);
          B(a-.011,-.011,.299,a+.012,.013,1.403,ironGrey);
        }
      }
    });
  }
}
function splashPad(){
  poolEdge();
  const wet=new M(0xb8b2a4,.468),drop=new M(0xb9dbe8,-7);
  plate(jets,.218,wet);
  rim(jets,.211,.224,.058,lead);
  place(v(619.326,-1118.251),v(.815,.579),()=>{
    for(let i=0;i<9;i++){
      const y=-4.335+i*1.032;
      B(-1.89,y-.083,.218,1.78,y+.094,.242,slate);
      const n=i===8||i===0?2:3;
      for(let j=0;j<n;j++){
        const x=div(j+.5,n,-1.85,1.668);
        rodZ(x,y,.243,.268,.074,lead,9);
        const h=.223+.067*((i*6+j*2)%9);
        const at=t=>v(x+.169*t,y+.097*t,.275+h*4*t*(1-t));
        for(let k=0;k<7;k++)rod(at(k/7),at((k+1)/7),.021,k<4?glass:drop,5);
      }
    }
  });
  const run=f=>v(614.443+5.274*f-1.757*Math.sin(pi*f),-1113.417-7.856*f,.225);
  for(let i=0;i<22;i++){
    const t=i/22;
    const p=run(t),q=run((i+1)/22);
    beam(p,q,.019,.189,ironGrey,Z);
    const cross=Z.cross(q.sub(p).unit()).scale(.0914);
    for(let t=0;t<6;t++){
      const c=mix(p,q,t/6).add(Z.scale(.011));
      beam(c.sub(cross),c.add(cross),.015,.023,zinc,Z);
    }
    const xo=2.963+.213*Math.sin(i*2.781),yo=1.486+.217*Math.cos(i*2.381),h=3.695+.271*Math.sin(i*.784);
    const at=k=>p.add(v(xo*k,yo*k,h*k*(1-k)));
    for(let j=0;j<15;j++){
      const a=j/15,b=(j+.931-j*.022)/15;
      rod(at(a),at(b),.011+.004*Math.sin(4.81*i+3.23*j),j%2?drop:glass,4);
      if(j>5&&j%2){
        const p=at((j+.74)/15).add(v(.022*Math.sin(i*2.5),.031*Math.sin(i+j),.074*Math.cos(1.8*i+j)));
        rod(p,p.add(v(.018,.011,-.036)),.018,drop,5,.009);
      }
    }
  }
}
// Local placeholder for the location and mass of two abstract bronzes.
// The intentional coarse profile is not a scan or a reproduction of the
// Henry Moore artwork. The two elements leave the public routes outside
// the circular paving clear.
function bronzeStudy(){
  const patina=new M(0x3a443f,.511),light=new M(0x576659,.488);
  place(v(544.778,-1137.183),v(.856,-.517),()=>{
    for(let [sign,ys,h] of [[-1,.58,3.37],[1,-.618,2.793]]){
      const ring=(f,t)=>{
        const r=Math.sin(Math.acos(2*f-1))*(.944+.133*Math.cos(2*pi*f-.46));
        return v(sign*(1.047+.319*Math.sin(pi*f))+.987*r*Math.cos(t),
          ys+1.348*r*Math.sin(t)+sign*.238*Math.sin(2*pi*f),.201+h*f);
      };
      for(let j=0;j<22;j++){
        const a=tau*j/22,b=tau*(j+1)/22;
        for(let i=0;i<17;i++){
          const f=i/17,g=(i+1)/17;
          quad(ring(f,a),ring(f,b),ring(g,b),ring(g,a),i>12?light:patina);
        }
      }
      rodZ(sign*1.081,ys,.203,.365,.411,patina,14,.466);
    }
  });
}
function plantingBeds(){
  const tones=[leaf,lush,green,sage,deep,chartreuse];
  const shrub=(x,y,z,r,index,colour=null)=>{
    const h=r*(.52+.08*(index%4)),base=v(x,y,z);
    // Low leaves overlap at the crown. Each flowering shoot divides
    // above a dark doublet of broad leaves and has its own silhouette.
    for(let j=0;j<9;j++){
      const angle=index*1.522+j*2.399963;
      const along=v(Math.cos(angle),Math.sin(angle)),across=Z.cross(along);
      const reach=(j%3===1?.551:.758)+.101*Math.sin(j*5.681);
      const head=base.add(along.scale(r*reach)).add(Z.scale(h*(j%3===1?1.068:.753)));
      const stem=base.add(along.scale(.07));
      const axis=head.sub(stem),ridge=stem.add(axis.scale(.716)).add(Z.scale(.041));
      const shoulder=across.scale(r*(j%3===1?.193:.269));
      const a=base.add(along.scale(r*(reach+.134))).add(Z.scale(.042));
      const left=ridge.add(shoulder),right=ridge.sub(shoulder);
      const blade=tones[(j+index+1)%4];
      tri(stem,left,ridge,deep);tri(stem,ridge,right,deep);
      tri(left,a,ridge,blade);tri(ridge,a,right,tones[(j+index+2)%4]);
      tri(ridge,a,left,deep);tri(right,a,ridge,deep);
      tri(stem,right,left,tones[(j+index+2)%4]);
      for(let k=0;k<3;k++){
        const f=.588+.189*k;
        const p=mix(stem,head,f);
        const g=along.scale(r*(.266-.067*k)).add(Z.scale(.041-.025*k));
        const span=across.scale(.061+.036*Math.cos(3.138*k+j));
        for(let s of [-1,1]){
          const tip=p.add(g).add(across.scale(s*(.171-.028*k))).add(Z.scale(.05*Math.sin(j+k+s)));
          const knot=mix(p,tip,.56).add(Z.scale(.034));
          const half=span.scale(.871).sub(along.scale(.031*s));
          const tone=tones[(j+index+(s>0?0:1)+k)%6];
          quad(p,knot.sub(half),tip,knot.add(half),tone);
          tri(p.add(Z.scale(.011)),knot.add(half),tip,blade);
          tri(p,knot.add(half),stem,deep);
        }
      }
      if(colour&&j%3===1){
        const l=head.add(Z.scale(.106+.029*Math.sin(index+j)));
        beam(head,l,.011,.01,green,X);
        for(let k=0;k<5;k++){
          const a=k*tau/5,u=(k+1)*tau/5;
          const pot=t=>l.add(v(.058*Math.cos(t),.058*Math.sin(t),.031));
          tri(l,pot(a),pot(u),colour);
          tri(l.add(Z.scale(.009)),pot(u),pot(a),colour);
        }
      }
    }
  };
  for(const [i,p] of flowerBeds.entries()){
    const c=p.reduce(([u,t],[x,y])=>[u+x/p.length,t+y/p.length],[0,0]);
    slab(p,.189,.486,slate,mulch);
    rim(p,.472,.559,.215,beige);
    for(let j=0;j<p.length;j++){
      const a=v(...p[j]),b=v(...p[(j+1)%p.length]),n=Math.max(1,Math.ceil(a.sub(b).len()/.75));
      for(let k=0;k<n;k++){
        const l=mix(mix(a,b,k/n),v(...c),.191);
        shrub(l.x,l.y,.439,.427,j+k+i,i%2?lavender:pink);
      }
    }
    shrub(...c,.452,.846,i);
  }
  for(let [i,[a,b,r,n,flower]] of [
    [[542.235,-1075.984],[546.214,-1081.697],.796,13,0],
    [[547.844,-1074.036],[546.895,-1079.174],.711,10,0],
    [[554.875,-1074.284],[555.673,-1080.027],.651,14,1],
    [[574.998,-1078.917],[577.639,-1080.161],.541,6,0],
    [[607.163,-1092.109],[613.807,-1097.236],.524,17,1],
    [[647.864,-1146.059],[649.939,-1148.137],.535,9,0],
    [[650.067,-1158.921],[655.718,-1161.674],.666,11,0],
    [[651.601,-1172.997],[651.783,-1174.849],.534,10,0],
    [[660.244,-1134.652],[670.939,-1139.012],.659,17,0],
    [[609.146,-1111.892],[609.276,-1115.896],.477,9,1],
    [[609.869,-1119.181],[615.729,-1125.386],.491,16,1],
    [[594.393,-1167.093],[606.762,-1163.622],.625,22,1],
    [[553.278,-1146.421],[557.834,-1153.877],.612,14,1],
    [[536.912,-1106.147],[544.101,-1114.163],.712,17,0],
    [[545.406,-1145.22],[551.043,-1159.023],.701,23,0],
    [[592.734,-1276.113],[593.912,-1289.331],.522,23,1],
  ].entries()){
    for(let j=0;j<n;j++){
      const p=mix(v(...a),v(...b),j/n);
      shrub(p.x+.175*Math.sin(j*1.89),p.y+.223*Math.cos(j*2.135),.174,r*(.817+(j%5)*.074),i+j,flower?[pink,lavender,lemon][j%3]:null);
    }
  }
}
export function grangePark(){
  group('Grange Park / disjoint turf, drives, paths and Grange Road');
  surfaces();
  group('Grange Park / curved western gates and off-leash railings');
  dogPark();
  group('Grange Park / benches, racks, pedestrian pole lights, bins');
  furniture();
  group('Grange Park / two lavatories and separate service pavilion');
  pavilions.forEach(pavilion);
  for(let [x,y] of [[651.018,-1149.029],[654.37,-1148.46],[656.438,-1153.035],[659.093,-1154.287],[650.586,-1176.141],[654.377,-1179.265]]){
    rodZ(x,y,.127,.285,.096,alloy,10);rodZ(x,y,.271,.978,.063,lead,10);
    rodZ(x,y,.978,1.074,.066,lamp,10);rodZ(x,y,1.074,1.116,.069,post,10);
  }
  group('Grange Park / water table, play jets and sculpture setting');
  splashPad();bronzeStudy();
  group('Grange Park / stone rill, seven cups and south inlays');
  aquaverde();pavementInlays();
  group('Grange Park / crescent planting beds and garden entry');
  plantingBeds();
  group('Grange Park / daylilies, plumes and coneflower beds');
  beds();
}
