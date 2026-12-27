// Wellesley, east along the north pavement in clip 25 @ 20:18–20:50.
// Gate groups are split by the oblique concrete bus bay. Only the public
// street approach participates in navigation.
import {B,v,rod,quad,face,X,Y,Z,door,group,place,glazing,plate,crown,panel,
  smoke,ash,lead,iron,stone,ruby,slate,cream,black,zinc,enamel,snow,label,
  cooler,ivory,glowing,brass,subway,walls,curtain,emitter,perimeter,ribbon} from './finishes.js';
import {station,dundonald} from './plan.js';

function fareDoors(x,w,n,sign) {
  panel(x,x+w,5.2,.19,4.44,lead);
  B(x,.08,.173,x+w,5.23,.201,ash);
  for(let j=0;j<n;j++){
    const u=x+w*j/n,dx=w/n;
    for(const a of [u,u+dx])B(a-.038,-.108,.19,a+.037,.131,4.36,zinc);
    panel(u,u+dx,.04,2.79,4.36,glazing(-7));
    if(sign||j===1||j===n-2||j===0) {
      B(u,-.065,.24,u+dx,.06,2.51,snow);
      for(const [a,b] of [[.387,1.08],[1.43,2.372]]) {
        panel(u+.13,u+dx-.13,-.071,a,b,lead);
        panel(u+.137,u+dx-.137,-.079,a+.027,b-.037,glazing());
      }
      panel(u+.015,u+dx-.016,-.089,1.117,1.153,ruby);
      B(u+.072,-.114,.251,u+.124,-.063,2.49,iron);
    }else {
      B(u+.13,3.05,.194,u+.31,4.07,1.14,iron);
      B(u+.153,3.02,1.14,u+.288,3.25,1.18,enamel.green);
      panel(u+.31,u+dx,3.16,.35,1.1,glazing());
    }
    B(u,-.133,2.49,u+dx,.121,2.567,zinc);
    B(u,1.51,3.458,u+dx,1.61,3.524,ivory);
    B(u+.02,-.086,4.231,u+dx,.143,4.367,zinc);
  }
  if(sign){
    B(x-.073,-.152,2.563,x+w+.074,.05,3.06,black);
    B(x,-.161,3.041,x+w,.015,3.07,brass);
    label('Wellesley',x+w*.493,-.163,2.698,2.359,.229,ivory);
    B(x+w-.877,-.185,2.674,x+w-.601,-.161,2.941,enamel.navy);
    rod(v(x+w-.438,-.164,2.81),v(x+w-.438,-.191,2.81),.132,enamel.gold,12);
    label('1',x+w-.438,-.197,2.728,.113,.16,black);
    label('TTC',x+.581,-.172,2.723,.435,.177,ruby);
  }
}
function furniture(w){
  // North curb in clip 25 @1241 and @1248. Westbound shared-lane
  // chevrons point towards Yonge, outside the entrance approach.
  const curb=x=>-5.122-.013*x;
  const x=17.14,y=curb(x)+.55;
  B(x-.23,y-.23,.177,x+.23,y+.23,.234,iron);
  for(const u of [-.18,.18])for(const t of [-.18,.18])
    rod(v(x+u,y+t,.231),v(x+u,y+t,.28),.026,zinc,6);
  rod(v(x,y,.231),v(x,y,.887),.151,zinc,10);
  rod(v(x,y,.88),v(x,y,8.47),.135,walls.umber,10,.081);
  for(const z of [1.86,2.14,5.56,6.68,8.21])rod(v(x,y,z),v(x,y,z+.049),.143,iron,10);
  for(const s of [-1,1])rod(v(x+s*.073,y-.116,1.39),v(x,y-.143,1.671),.021,enamel.gold,5);
  for(const z of [4.31,5.75])B(x-.893,y-.035,z,x+.023,y+.033,z+.046,zinc);
  B(x-.877,y-.023,4.314,x-.163,y+.023,5.769,enamel.wine);
  for(let j=0;j<5;j++)panel(x-.773,x-.289+j*.018,y-.026,4.45+j*.068,4.473+j*.068,snow);
  const a=x-2.21,b=curb(a)+.637;
  B(a-.42,b-.249,.176,a+.42,b+.251,1.324,zinc);
  B(a-.44,b-.276,1.292,a+.44,b+.27,1.39,iron);
  for(const u of [-.208,.208])panel(a+u-.154,a+u+.154,b-.261,.946,1.19,black);
  label('LITTER',a,b-.27,.744,.593,.124,snow);
  for(let u=0;u<w;u+=2.28)B(u,curb(u)+.19,.185,u+.019,.011,.198,ash);
  for(let u=-40;u<w;u+=.27)for(const t of [.19,.367])
    B(u,curb(u)+t,.182,u+.258,curb(u)+t+.167,.204,stone);
  const c=curb(x)-.31;
  B(x-.396,c-.27,.061,x+.396,c+.27,.078,iron);
  for(let i=0;i<11;i++)B(x-.361+i*.068,c-.243,.077,x-.329+i*.068,c+.244,.088,zinc);
  rod(v(22,-2.18,.182),v(22,-2.18,.206),.391,iron,24);
  rod(v(22,-2.18,.205),v(22,-2.18,.212),.35,ash,22);
  // Pavement paint sits on the road mesh in streets/yonge/road.js.
}
function canopy(){
  // Curved soffit with ribbed decking, fluorescent housings and coloured
  // circles, and a folded fascia over the west end of the platform.
  const left=-1.07,right=34.86;
  function at(t,h=0) {
    const x=left+(right-left)*t,y=-4.246+1.164*Math.sin(Math.PI*t);
    return v(x,y,3.956+h);
  }
  for(let j=0;j<48;j++){
    const a=at(j/48),b=at((j+1)/48);
    const c=v(a.x,.303,a.z),d=v(b.x,.303,b.z);
    quad(a,c,d,b,ash);
    quad(a.add(Z.scale(.27)),b.add(Z.scale(.27)),d.add(Z.scale(.27)),c.add(Z.scale(.27)),slate);
    quad(a,b,b.add(Z.scale(.27)),a.add(Z.scale(.27)),zinc);
    const offset=v(0,-.019,.066);
    quad(a.add(offset),b.add(offset),b.add(v(0,-.019,.219)),a.add(v(0,-.019,.219)),
      [enamel.pink,enamel.wine,enamel.red,enamel.pink,zinc][Math.floor(j/4)%5]);
    if(j===0||j===47){
      const p=j?b:a;
      B(p.x-.05,p.y,3.916,p.x+.05,.13,4.213,zinc);
    }
    for(let k=0;k<3;k++){
      const p=at((j+k/3)/48);
      B(p.x-.012,p.y,3.918,p.x+.01,.131,3.953,zinc);
    }
    const y=a.y+.454;
    if(j%5===2) {
      B(a.x-.17,y,3.817,a.x+.17,y+.29,3.953,black);
      B(a.x-.127,y+.044,3.802,a.x+.127,y+.25,3.829,ivory);
    }if(j%2===0) {
      for(const k of [0,1]){
        const u=a.x+.51*k,d=y+.68+k*1.33;
        rod(v(u,d,3.878),v(u,d,3.923),k?.22:.28,[enamel.pink,enamel.wine,enamel.orange,enamel.red][(j/2+k)%4],13);
      }
    }
  }
  for(const x of [2.6,29.44]){
    const y=at((x-left)/(right-left)).y;
    B(x-.039,y-.925,3.922,x+.036,-.07,4.022,iron);
    place(v(x,y-.431,3.614),Y,()=>subway(0,0,0));
  }
}
export function wellesley(){
  group('韦尔斯利街车站 · Wellesley Station');
  perimeter(station,(w,i)=>{
    if(i!==0) {
      B(0,0,.13,w,.273,5.026,walls.russet);
      if(i===2)for(let x=.6;x<w-2;x+=4.92)panel(x,x+2,-.021,1.23,3.7,smoke);
      return;
    }
    furniture(w);
    const tile=walls.russet;
    B(-.02,0,4.347,w,.327,5.06,tile);
    for(const [a,b] of [[0,8.76],[9.56,13.37],[16.96,18.23],[23.72,24.08],[27.6,34.97],[44.29,w]]) {
      B(a,0,.166,b,.473,4.35,tile);
      B(a,-.055,.199,b,.56,.347,ash);
      for(let k=a;k<b-.15;k+=.223)panel(k,k+.008,-.008,.36,4.348,stone);
      for(let z=.58;z<4.345;z+=.302)panel(a,b,-.009,z,z+.011,stone);
    }
    B(8.71,.078,.16,9.61,.393,4.349,lead);
    B(8.7,-.029,2.94,9.63,.209,3.19,iron);
    panel(9.54,13.39,1.89,.175,4.35,lead);
    panel(13.37,27.6,4.11,.175,4.35,iron);
    for(const x of [13.37,27.6])B(x-.032,.048,.161,x+.022,5.36,4.35,walls.oxide);
    fareDoors(13.37,3.59,3,false);
    fareDoors(18.23,5.49,5,true);
    fareDoors(24.08,3.52,3,false);
    for(let i=0;i<3;i++) {
      const x=10.37+i*.431;
      B(x-.166,-.251,.95,x+.169,.07,1.85,zinc);
      B(x-.141,-.273,1.09,x+.14,-.241,1.693,iron);
      B(x-.13,-.31,1.218,x-.064,-.221,1.584,black);
      for(let k=0;k<4;k++)panel(x+.005,x+.089,-.283,1.19+k*.099,1.231+k*.099,snow);
    }
    for(const x of [35.06,39.47,44.13]){
      B(x-.122,-.107,.18,x+.122,.3,4.41,stone);
      B(x-.164,-.153,.2,x+.166,.324,.817,ash);
      B(x-.16,-.212,4.16,x+.17,1.61,4.32,iron);
    }
    B(34.96,.12,.165,44.29,9.93,.18,lead);
    panel(34.9,44.33,9.87,.16,4.381,smoke);
    B(34.91,-.029,4.003,44.4,10.14,4.437,lead);
    for(let j=0;j<3;j++) {
      B(36.63,1+j*3,3.92,41.62,1.18+j*3,4.021,ivory);
      emitter(v(36.943+j*2,1.58,3.89),7,42,0xf2ce96,2);
    }
    B(-.15,-.128,4.911,w+.15,.739,5.091,smoke);
    canopy();
    for(const x of [15,21.1,25])emitter(v(x,-.72,3.89),6.62,51,0xf6d7ac,2);
  });
  crown(station,5.08,zinc);
  group('邓唐纳德街地铁口 · Wellesley Dundonald entrance');
  perimeter(dundonald,(w,i)=>{
    if(i===2) {
      B(0,0,.14,w,.48,5.06,walls.putty);
      B(8.82,-.25,.17,16.68,.13,4.11,iron);
      for(const x of [10.12,12.73,15.32])door(x,-.279,.193,2.433,2.745,zinc);
      B(8.87,-.4,3.07,16.68,.11,3.67,black);
      B(8.91,-.426,3.61,16.646,-.381,3.69,brass);
      label('Wellesley',12.62,-.434,3.19,4.836,.347,snow);
      B(8.61,-1.09,3.96,16.82,.11,4.172,zinc);
      subway(16.89,-.761,4.487);
    }else B(0,0,.19,w,.24,5.05,walls.putty);
    ribbon(w,5,56.79,18,Math.round(w/3.73),3,walls.buff,zinc,.84,.46,.34);
  });
  crown(dundonald,56.82,stone);
}
