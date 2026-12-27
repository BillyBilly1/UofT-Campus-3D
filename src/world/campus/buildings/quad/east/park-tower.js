// Wellesley on the Park: upper residential levels. The repeated element
// is a manufactured sliding frame, a guard fixing or a curtain fitting.
// Slabs, glazing, inner rooms and screen volumes keep their measured edges.
import { B,M,v,X,Y,Z,rod,face,panel,group,plate,rect,span,place,perimeter,quad,tri,
  zinc,ash,iron,cream,lead,oak,brass,stone,grille,glazing,lamp } from '../../axis-north/fabric.js';
import { elevations,sash,levels,roomLight,study,living,room,housing,coping,exhaust,tar,silver } from './assembly.js';
import { crownPlate,opposing,retreats,landings,profile,deck,wire,slab,lap,tint,frit,creamCoat,porcelain } from './park-decks.js';
import { studio,slats } from './suites.js';
const pearl=new M(0xd8d4c9,.0212),teak=new M(0xa7805e,.0218);
const steel=new M(0x43474b,.416),veiled=new M(0x92a7af,-7),silk=new M(0xa8b5ba,-8);
const kitchen=new M(0x756859,.37928),olive=new M(0x868451,.023),fern=new M(0x909360,.023);
const fittings=new M(0xbbb7a6,.37);
function sittingArea(fine){
  panel(-.697,.295,.533,.063,.5,pearl);
  panel(.448,.782,.604,.352,.857,teak);
  panel(.554,.598,.509,.098,1.376,ash);
  panel(.435,.705,.495,1.05,1.368,fittings);
  if(!fine)return;
  B(-.685,.472,.059,.296,1.089,.314,pearl);
  B(-.668,1.022,.307,.284,1.134,.568,pearl);
  for(const t of [-.614,.172])B(t,.527,.30,t+.084,.996,.481,fittings);
  B(.433,.492,.371,.773,.953,.439,teak);
  B(.536,.502,.429,.606,.557,1.082,ash);
  B(.429,.49,1.022,.745,.826,1.377,fittings);
  for(const x of [-.921,-.857,-.797,-.737])face(v(x,.117,.041),v(.067,.069,0),Z.scale(1.877),pearl);
}
function island(fine){
  panel(-.841,.176,.982,.311,1.625,teak);
  panel(-.499,.696,.359,.323,.409,pearl);
  panel(-.231,.088,.756,1.145,1.413,fittings);
  panel(-.09,-.082,.723,1.411,1.933,lead);
  if(!fine)return;
  for(const x of [-.835,-.504,-.168])B(x,.947,.832,x+.321,1.201,1.652,teak);
  B(-.524,.374,.318,.699,.796,.403,pearl);
  for(const x of [-.429,.476])B(x,.419,.036,x+.043,.732,.332,iron);
  B(-.228,.795,1.132,.057,.966,1.375,brass);
  B(-.479,.758,.449,.674,.82,.504,cream);
}
// Folded aluminium channels terminate inside the insulated unit. Only
// the cap and two returns are exposed. The sliding leaf runs 23 mm proud.
function track(divisions,finish,leaf){
  const bars=[0,...divisions,2];
  return fine=>{
    for(const x of bars){
      panel(x-.018,x+.018,-.042,0,2,finish);
      if(!fine)continue;
      face(v(x+.018,-.042,0),Y.scale(.054),Z.scale(2),finish);
      face(v(x-.018,-.042,0),Z.scale(2),Y.scale(.054),lap);
    }
    for(const z of [.023,1.66,1.981]){
      panel(0,2,-.047,z-.022,z+.019,finish);
      if(fine)face(v(0,-.047,z+.019),X.scale(2),Y.scale(.069),finish);
    }
    if(fine&&leaf>=0){
      const a=bars[leaf]+.023,b=bars[leaf+1]-.023;
      for(const x of [a,b])panel(x-.009,x+.009,-.066,.041,1.636,finish);
      for(const z of [.054,1.617])panel(a,b,-.066,z-.009,z+.012,finish);
      face(v(a,-.081,.063),X.scale(b-a),Y.scale(.108),wire);
      panel(b-.04,b-.023,-.091,.74,.929,wire);
    }
  };
}
const sliding={frame:track([.568,1.084,1.574],steel,1),back:living,contents:sittingArea};
const window={frame:track([1],zinc,0),back:study,contents:slats};
const galley={frame:track([.874,1.394],iron,2),back:kitchen,contents:island};
const den={frame:track([.648,1.386],zinc,0),contents:studio,back:study};
const corner={frame:track([],steel,-1),back:room};
const roundedCore=profile([
  [1499.973,-12.576],[1479.513,-12.718],
  [1477.523,-12.747,1476.02,-14.34,1476.632,-16.541],
  [1478.532,-21.277],[1477.369,-30.284],[1477.962,-35.719],[1476.829,-41.964],
  [1476.307,-43.984,1477.698,-45.343,1479.437,-45.348],[1500.442,-45.372],
  [1502.114,-45.378,1503.775,-44.016,1503.234,-41.922],
  [1501.972,-35.4],[1502.549,-30.156],[1501.237,-21.319],[1503.005,-16.116],
  [1503.63,-14.207,1502.008,-12.573,1499.973,-12.576],
],1.947);
const apartmentGlass=new M(0xa0b2b9,-7);
function core(outline,z,h,terrace=false){
  // Living/dining bays occupy the long sides of the corner suites.
  // Narrow returns admit daylight to the bedrooms and studies.
  elevations(outline,(w,i,fit)=>{
    const a=outline[i],b=outline[(i+1)%outline.length];
    const north=a[1]>-13&&b[1]>-13,south=a[1]<-44.9&&b[1]<-44.9;
    const east=a[0]>1499;
    let suites;
    if(north||south){
      suites=north?[sliding,window,galley,den,sliding,window]:[window,sliding,den,galley,window,sliding];
    }else if(w>7.749)suites=east?[window,sliding,galley]:[galley,sliding,window];
    else if(w>4.53)suites=east?[den,sliding]:[sliding,den];
    else if(w>2.776)suites=[window];
    else suites=[corner];
    panel(0,w,0,z,z+.129,steel);
    panel(0,w,0,h-.368,h,steel);
    for(const [j,unit]of suites.entries()){
      const a=w*j/suites.length,b=w*(j+1)/suites.length;
      roomLight(fit,a,b,z+.121,h-.358,{...unit,depth:unit===corner?.821:2.136,set:.113,trim:lap,glass:apartmentGlass,contentsRange:29,frameRange:39});
      if(unit===sliding) {
        const dx=(b-a)*.288;
        panel(a+dx+.027,a+dx+.052,.016,z+1.073,z+1.425,wire);
        panel(a+dx-.018,a+dx+.023,.013,z+.173,h-.395,wire);
      }
    }
    // Privacy screens return to the structural column at party walls.
    if(!terrace&&suites.length>=3) {
      const x=w*(suites.length===3?.66667:.5);
      face(v(x,-1.039,z),Y.scale(1.09),Z.scale(h-z-.466),silk);
      panel(x-.023,x+.022,-1.056,z,h-.444,steel);
    }
  });
}
function cylinderFan(x,y,z){
  // The aerial resolves two large open axial fans in a north-side slot.
  const r=1.842;
  B(x-1.995,y-2.892,z,x+1.995,y+2.847,z+1.848,porcelain);
  for(const a of [x-1.974,x+1.974]){
    B(a-.054,y-2.862,z,a+.054,y+2.823,z+1.91,wire);
    for(let k=0;k<8;k++)
      B(a-.066,y-2.794,z+.18+k*.184,a+.072,y+2.745,z+.263+k*.184,steel);
  }
  rod(v(x,y,z+1.816),v(x,y,z+2.082),r,steel,24);
  rod(v(x,y,z+2.078),v(x,y,z+2.112),r-.124,lead,24);
  const p=(t,d,h)=>v(x+d*Math.cos(t),y+d*Math.sin(t),z+h);
  for(let i=0;i<5;i++) {
    const a=i*Math.PI*.4;
    const q=[p(a,.193,2.192),p(a-.183,1.339,2.14),p(a-.074,1.657,2.134),
      p(a+.314,1.619,2.161),p(a+.627,.978,2.217),p(a+.668,.291,2.214)];
    for(let j=1;j<q.length-1;j++)tri(q[0],q[j],q[j+1],silver);
  }
  rod(v(x,y,z+2.124),v(x,y,z+2.286),.264,wire,12);
  for(let i=0;i<24;i++){
    const a=i*Math.PI/12,b=(i+1)*Math.PI/12;
    face(p(a,r,1.895),p(b,r,1.895).sub(p(a,r,1.895)),Z.scale(.369),wire);
  }
}
function penthouse(z){
  // The screen follows the top balcony. Inside it sit two separated
  // sedum roofs, a service walk and the exposed condenser well.
  const height=193.08,roof=191.929;
  deck(crownPlate,z,{rail:false,depth:.288});
  const inside=profile([
    [1494.393,-12.483],[1479.04,-12.679],
    [1476.707,-12.687,1475.436,-14.371,1475.798,-16.808],
    [1478.013,-35.51],[1476.05,-44.206],[1475.649,-46.512,1477.776,-48.773,1479.903,-47.862],
    [1486.132,-45.145],[1500.156,-45.283],[1502.838,-45.256,1504.436,-43.277,1504.117,-41.218],
    [1501.11,-21.097],[1503.492,-14.061],[1504.363,-11.639,1501.907,-8.907,1499.512,-10.031],
  ]);
  coping(inside,roof,wire,tar,.327);
  elevations(inside,(w,i)=>{
    panel(0,w,0,z+.024,roof-.045,lap);
    if(w>3.89)grille(.187,w-.212,-.051,z+.94,roof-1.376,steel);
    else for(let u=.661;u<w;u+=.744)panel(u-.021,u+.021,-.019,z+.014,roof-.06,zinc);
  });
  const roofBands=levels(z,height,4),screen=sash([],wire);
  elevations(crownPlate,(w,i,fit)=>{
    const n=Math.max(1,Math.round(w/1.537));
    panel(0,w,.039,z,height,tint);
    for(let j=0;j<n;j++){
      const x=j*w/n;
      fit(screen,x,0,z,w/(n*2),(height-z)/2);
    }
    for(const t of roofBands)panel(0,w,-.021,t-.034,t+.047,wire);
    for(const u of [.21,w-.213])face(v(u,.031,roof-.742),Y.scale(1.683),Z.scale(.087),lead);
  });
  const green=[
    [1476.566,-24.491],[1493.267,-24.529],[1493.351,-15.244],[1500.691,-11.879],[1500.376,-21.813],
    [1503.117,-42.479],[1502.518,-44.177],[1486.626,-44.047],[1477.233,-47.406],[1479.066,-35.403],
  ].reverse();
  plate(green,roof+.138,olive);
  perimeter(green,(w)=>B(-.041,-.31,roof,w+.047,.043,roof+.182,creamCoat));
  const head=rect(1483.863,-33.604,1492.633,-24.868);
  coping(head,roof+.613,edge,fern,.243);
  B(1483.88,-33.59,roof,1492.614,-24.89,roof+.611,slab);
  plate(rect(1476.862,-23.985,1492.294,-13.501),roof+.039,steel);
  B(1477.839,-21.416,roof+.032,1491.812,-15.044,roof+.269,iron);
  for(const x of [1482.115,1486.169])cylinderFan(x,-18.967,roof+.194);
  for(const x of [1482.025,1483.037,1485.116,1487.226])
    rod(v(x,-21.373,roof+.418),v(x,-24.386,roof+.418),.137,silver,7);
  B(1488.651,-19.373,roof,1490.618,-17.093,roof+.806,slab);
  for(const [x,y,r]of [[1497.68,-15.246,.263],[1498.32,-14.91,.267],[1499.613,-14.316,.264],[1498.119,-35.303,.286],
    [1498.932,-35.271,.284],[1499.737,-35.289,.285],[1492.747,-25.294,.442],[1481.362,-38.372,.184]])exhaust(x,y,roof+.084,r,.714);
}
const edge=new M(0xd6d2cb,.431);
export function parkTower(){
  group('公园公寓弧形阳台与住户楼层 · Wellesley on the Park residential balconies');
  const bands=levels(34.67,182.241,51);
  for(let i=0;i<51;i++){
    const z=bands[i],h=bands[i+1];
    const slab=i<11||i>=28?crownPlate:opposing;
    deck(slab,z,{privateDeck:true});
    core(roundedCore,z,h);
  }
  group('公园公寓楼冠与花园屋顶 · Wellesley on the Park screen and roof gardens');
  penthouse(bands.at(-1));
}
