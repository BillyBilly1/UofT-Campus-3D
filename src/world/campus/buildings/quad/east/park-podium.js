// 11–21 Wellesley W: wraparound office curtain wall, the corner terrace
// above Chapayom and the four stepped residential / amenity levels.
import { B,M,v,X,Y,Z,panel,face,tri,quad,rod,place,span,group,plate,rect,perimeter,glazing,
  iron,lead,zinc,ash,cream,oak,brass,lamp,emitter } from '../../axis-north/fabric.js';
import { label } from '../../yonge-mid/finishes.js';
import { elevations,elevation,sash,roomLight,levels,room,living,study,silver } from './assembly.js';
import { studio,dining,slats } from './suites.js';
import { profile,podium,crownPlate,retreats,landings,deck,lap,wire,tint,frit,creamCoat,ceiling,porcelain } from './park-decks.js';
const sliver=new M(0xbac5ca,.458),gunmetal=new M(0x36393d,.46);
const white=new M(0xe1e0d6,.0212),floor=new M(0x936b50,.0218),bark=new M(0x796350,.0218);
const shade=new M(0x585c64,.37914),pale=new M(0xd3d7d3,-8),blue=new M(0x435967,.37941);
const liner=new M(0xc4c0b9,.0214),water=new M(0x6ba7aa,-11.5),tile=new M(0x6caaa3,.355);
const upholstery=new M(0xcac9bb,.0212),signal=new M(0xbd3521,.356);
const deckDoor=sash([.31,.624],gunmetal,[.831],[0,.021,.831]);
const narrow=sash([],gunmetal,[.829]);
function normal(dx,dy){
  const w=Math.hypot(dx,dy);
  return [-dy/w,dx/w];
}
// Intersect neighbouring inward offset tangents, leaving an actual
// terrace in front of the sliding doors at each successive setback.
function inner(p,d){
  return p.map(([x,y],i)=>{
    const [a,b]=p[(i+p.length-1)%p.length],[c,t]=p[(i+1)%p.length];
    const [u,q]=normal(x-a,y-b),[r,s]=normal(c-x,t-y);
    const h=d/(1+u*r+q*s);
    return [x+(u+r)*h,y+(q+s)*h];
  });
}
function plank(fine) {
  face(v(0,-.012,.006),X.scale(.004),Y.scale(1),lap);
  if(fine)for(const h of [.058,.929])face(v(.041,h,.008),X.scale(.013),Y.scale(.021),iron);
}
function chair(x,y,z,axis,colour=upholstery){
  place(v(x,y,z),axis,()=>{
    B(-.322,-.297,.278,.322,.312,.398,colour);
    B(-.311,.253,.357,.308,.369,.738,colour);
    for(const s of [-1,1]){
      B(s*.342-.016,-.363,.018,s*.342+.018,.324,.046,porcelain);
      for(const t of [-.344,.297])B(s*.342-.013,t-.015,.029,s*.342+.014,t+.017,.493,porcelain);
      B(s*.342-.031,-.367,.482,s*.342+.032,.319,.534,bark);
    }
  });
}
function roundTable(x,y,z,r=.601){
  rod(v(x,y,z+.671),v(x,y,z+.732),r,porcelain,14);
  for(const a of [0,2.094,4.189]){
    const u=Math.cos(a),t=Math.sin(a);
    rod(v(x+u*.358,y+t*.358,z+.017),v(x+u*.084,y+t*.084,z+.691),.036,oak,5);
  }
}
function parapetPlanter(x,y,z,w){
  const reed=new M(0xb69a64,.0212);
  B(x-.392,y-.77,z,x+.371,y+.78,z+.598,gunmetal);
  B(x-.373,y-.712,z+.598,x+.32,y+.721,z+.627,ash);
  for(let j=-4;j<=4;j++)
    for(const s of [-1,1]){
      const a=v(x+s*.131,y+j*.153,z+.631),b=a.add(v(s*.183,.039*j,.563-.017*j*j));
      tri(a,b,b.add(v(.046,.051,.168)),reed);
      tri(a,a.add(v(.027,.074,.013)),b.add(v(-.168,.058,.203)),oak);
    }
}
function lounge(){
  group('公园公寓泳池与西侧木平台 · Wellesley on the Park pool and terrace');
  const z=18.1;
  // KPMB N120: rounded corner lap pool with its long glazed face to
  // the west. Outside, three bays of paired chairs and tall square tubs.
  B(1468.87,-39.089,z,1478.743,-16.476,z+.069,white);
  const curb=profile([
    [1476.481,-17.678],[1472.434,-17.678],[1471.54,-17.678,1470.848,-18.309,1470.848,-19.238],
    [1470.848,-36.418],[1470.848,-37.42,1471.553,-37.991,1472.398,-37.991],[1476.481,-37.991],
  ],.528);
  plate(curb,z+.077,tile);
  plate(inner(curb,.244),z+.091,water);
  perimeter(curb,(w)=>B(0,-.078,z+.074,w,.111,z+.11,wire));
  B(1477.991,-39.21,z,1478.068,-16.933,z+3.203,white);
  span([1478.063,-16.962],[1478.063,-38.817],w=>{
    for(const u of [3.771,12.664,19.377]){
      rod(v(u,-.289,z+.037),v(u,-.289,z+3.298),.418,porcelain,16);
      B(u+.761,-.123,z+.944,u+1.771,.045,z+1.644,white);
    }
    B(.373,-.188,z+.81,w-.241,.055,z+.887,blue);
    label('SHALLOW WATER',6.913,-.145,z+1.611,1.659,.146,gunmetal);
    label('NO DIVING',6.939,-.146,z+1.299,1.418,.135,gunmetal);
    for(let i=0;i<16;i++){
      const p=j=>v(5.367+.279*Math.cos(j*Math.PI/8),-.152,z+1.457+.279*Math.sin(j*Math.PI/8));
      rod(p(i),p(i+1),.069,i%4===0?white:signal,7);
    }
  });
  for (const y of [-19.88,-24.94,-29.831,-34.527]){
    B(1471.14,y,z+3.127,1476.67,y+.114,z+3.158,lamp);
    rod(v(1470.338,y,z+.01),v(1470.338,y,z+3.386),.296,porcelain,16);
  }
  for(const y of [-18.203,-19.607,-21.498,-28.833])chair(1470.081,y,z+.086,Y.scale(-1));
  for(const y of [-20.181,-30.383,-35.884]) {
    const x=1465.041+(y+17)*-.069;
    parapetPlanter(x+.569,y,z);
    roundTable(x+1.782,y+1.809,z);
    chair(x+1.823,y+2.712,z,X);
    chair(x+1.723,y+.934,z,X.scale(-1));
    chair(x+2.698,y+1.772,z,Y.scale(-1));
  }
  // Public south terrace visible above the park in KPMB N559.
  const cafe=5.837;
  for(const [x,y]of [[1467.587,-56.402],[1472.773,-58.711],[1476.941,-58.439]]){
    roundTable(x,y,cafe,.687);
    for(const a of [-1,1])chair(x+a*.975,y,cafe,Y.scale(a),signal);
    chair(x,y+.961,cafe,X);
  }
  const top=v(1467.587,-56.402,cafe+2.619);
  rod(v(top.x,top.y,cafe+.701),top,.037,gunmetal,7);
  for(let i=0;i<8;i++){
    const p=j=>v(top.x+1.64*Math.cos(j*Math.PI/4),top.y+1.64*Math.sin(j*Math.PI/4),top.z-.382);
    tri(top,p(i),p(i+1),gunmetal);
    rod(top,p(i),.019,wire,5);
  }
}
function terraces(){
  group('公园公寓层叠露台与裙楼住房 · Wellesley on the Park setbacks and lower suites');
  const walls=[inner(retreats[1],.529),inner(retreats[2],.654),inner(retreats[3],.634),inner(retreats[4],.793),inner(crownPlate,.911)];
  for(const [j,p]of retreats.entries()){
    const z=landings[j],t=landings[j+1];
    deck(p,z,{top:j===0?floor:liner,depth:.249});
    elevations(walls[j],(w,i,fit)=>{
      const [x,y]=walls[j][i];
      if(j===0&&x<1470&&y< -15&&w>18) {
        // Full-height glazing to the actual pool instead of dark blind bays.
        panel(0,w,.04,z+.103,t-.292,pale);
        for(let u=0;u<w;u+=1.461)B(u-.033,-.036,z+.053,u+.034,.098,t-.263,gunmetal);
        B(0,-.044,z,w,.101,z+.129,gunmetal);
        B(0,-.105,t-.318,w,.081,t-.257,creamCoat);
        return;
      }
      const n=Math.max(1,Math.round(w/3.216));
      const sideY=walls[j][(i+1)%walls[j].length][1];
      const livingRoom=y<-50||sideY< -47;
      for(let k=0;k<n;k++){
        const a=w*k/n,b=w*(k+1)/n;
        const contents=w<2.24?null:livingRoom?dining:k===0||k===n-1?studio:slats;
        roomLight(fit,a,b,z+.129,t-.404,{frame:w<2.24?narrow:deckDoor,glass:veiledGlass,
          contents,depth:1.849,set:.109,trim:gunmetal,back:livingRoom?living:study,contentsRange:28,frameRange:41});
      }
      panel(0,w,0,z,z+.139,gunmetal);
      panel(0,w,0,t-.415,t,creamCoat);
    });
    if(j===0)elevations(p,(w,i,fit)=>{
      if(i!==11&&i!==12)return;
      const d=i===11?2.919:2.381;
      for(let s=.142;s<w;s+=.137)fit(plank,s,.182,z,d,1,26);
    });
    if(j<4){
      const [[x,y],[u,t]]=[[[1487.82,-61.414],[1496.363,-63.571]],[[1488.49,-57.683],[1498.612,-59.572]],
        [[1487.616,-54.121],[1497.466,-54.782]],[[1486.237,-52.476],[1496.637,-53.438]]][j];
      for(const [a,b]of [[x,y],[u,t]]){
        chair(a-.67,b,z,X);chair(a+.34,b,z,X);roundTable(a+1.282,b+.17,z,.312);
        B(a-1.181,b+.689,z,a+.821,b+.966,z+.386,gunmetal);
      }
    }
  }
}
const veiledGlass=new M(0x99bcc0,-7);
function workstation(fine){
  panel(-.922,.839,.732,.319,.377,cream);
  for(const x of [-.468,.421]){
    panel(x-.269,x+.273,.723,.453,.806,gunmetal);
    panel(x-.023,x+.023,.732,.371,.512,lap);
    panel(x-.211,x+.179,.169,.256,.576,steelBlue);
  }
  if(!fine)return;
  B(-.931,.412,.319,.836,.862,.357,cream);
  for(const x of [-.883,.783])B(x-.031,.416,.023,x+.031,.838,.337,wire);
  for(const x of [-.468,.421]){
    B(x-.197,.179,.213,x+.181,.512,.251,steelBlue);
    B(x-.023,.274,.043,x+.021,.312,.222,iron);
    B(x-.136,.555,.359,x+.143,.661,.367,lap);
  }
}
const steelBlue=new M(0x444e57,.41);
function recessedOffice(){
  return profile([
    [1498.76,-1.741],[1486.95,-3.342],[1471.237,-5.199],
    [1466.568,-5.799,1464.395,-9.489,1464.581,-13.792],
    [1466.523,-42.089],[1467.513,-48.281],[1470.029,-52.189,1474.754,-54.439,1478.281,-58.844],
    [1493.086,-64.161],[1502.945,-65.8,1508.232,-62.002,1508.184,-57.966],
    [1507.88,-42.245],[1507.578,-10.196],
    [1507.594,-4.675,1503.544,-1.162,1498.76,-1.741],
  ],1.521);
}
function officeCurtain(p,z,t,upper=false) {
  const h=t-z;
  elevations(p,(w,i,fit)=>{
    const x=(p[i][0]+p[(i+1)%p.length][0])*.5;
    const facingWellesley=p[i][1]>-6.6;
    const lane=x>1505,park=x<1470;
    const returnDepth=w>3.51?3.207:1.771;
    const n=Math.max(1,Math.round(w/1.581));
    const sill=z+(upper?1.282:1.011),head=t-(upper?1.813:.278);
    panel(0,w,.009,z,sill,frit);
    panel(0,w,.097,z,sill+.049,creamCoat);
    panel(0,w,.007,sill,head,tint);
    panel(0,w,.014,head,t,frit);
    panel(0,w,.081,head-.038,t,upper?sliver:lap);
    panel(0,w,returnDepth,sill-.173,head+.17,lane?shade:upper?study:room);
    face(v(0,.021,sill-.101),X.scale(w),Y.scale(returnDepth),ceiling);
    face(v(0,.017,head+.037),Y.scale(returnDepth),X.scale(w),liner);
    for(const u of [0,w])face(v(u,.011,z),Y.scale(returnDepth),Z.scale(h),lap);
    for(const y of [z+.046,sill,head,t-.041])panel(0,w,-.031,y-.034,y+.032,lap);
    for(let j=0;j<n;j++){
      const u=w*j/n;
      panel(u-.019,u+.021,-.029,z,t,gunmetal);
      face(v(u-.019,-.029,z),Z.scale(h),Y.scale(.089),wire);
      if(w>3.36&&j%2===0) {
        const centre=Math.min(w-.664,u+w/n);
        fit(workstation,centre,.378,sill-.214,Math.min(1.438,w/n*.894),1.36,31);
        if(facingWellesley||park){
          B(u+.135,.416,head-.279,Math.min(w-.05,u+2.436),.502,head-.201,lamp);
          for(const a of [u+.135,Math.min(w-.148,u+2.354)])B(a,.412,head-.28,a+.087,1.626,head-.204,lamp);
        }
      }
    }
    if(upper){
      panel(0,w,-.048,t-3.173,t-3.124,lap);
      panel(0,w,.069,t-3.131,t-1.823,sliver);
      face(v(0,.032,t-3.169),Y.scale(returnDepth-.052),X.scale(w),liner);
      if(w>3.61&&!lane)B(.324,.531,t-3.247,w-.521,.678,t-3.207,lamp);
    }
    if(facingWellesley&&w>9&&x>1487&&!upper){
      label('LOCO',2.072,-.092,sill+.743,1.33,.27,white);
      label('SPACE',2.073,-.092,sill+.378,1.367,.27,white);
    }
    if(facingWellesley&&w>11){
      for(let u=3.527;u<w;u+=7.024)emitter(v(u,1.142,head-.589),3.781,.458,0xffebd1);
    }
  });
}
export function parkPodium(){
  group('公园公寓办公楼玻璃转角 · Wellesley on the Park office curtain wall');
  deck(podium,5.837,{depth:.298,rail:false,top:slabLight,underside:gunmetal});
  const offices=recessedOffice();
  officeCurtain(offices,5.837,10.103);
  deck(podium,10.279,{depth:.176,rail:false,top:liner,underside:gunmetal});
  officeCurtain(podium,10.279,17.883,true);
  // The south-west office leaves an open balcony over the tea shop.
  for(let i=12;i<24;i++)span(podium[i],podium[i+1],w=>{
    panel(0,w,-.014,5.812,6.178,frit);
    panel(0,w,-.012,6.173,6.994,pale);
    panel(0,w,-.043,6.976,7.039,wire);
    for(let k=0;k<w;k+=1.368)B(k-.019,-.042,5.841,k+.026,.036,7.034,wire);
  });
  terraces();
  lounge();
}
const slabLight=new M(0xb7aea1,.0214);
