// 250 Yonge Street. The office blocks step down to the Yonge Parkade.
// All outlines except the southern narrow terrace retain the 2025
// survey vertices. The levels are from the 2023 facade returns, with
// the mall's shared 90.642 m datum. See docs/downtown/east/250-yonge.md.
import {
 v,M,B,tri,quad,span,group,pole,tube,plate,slab,strip,bay,brass,steel,concrete,
 aluminium,bronze,led,gasket,white,warm,nickel,type,between,near,TAU,emitter,
 teak,elm,rod,disk,sides,curtain,inset,ccw,stations,
} from './construction.js';
import {yongeShops} from './tower-shops.js';
import {walls} from './tower-survey.js';
import {ring} from './navigation.js';

const porcelain=new M(0xdedfdc,.424),frost=new M(0xb2c3cb,.494),
  aluminum=new M(0xadb6c2,.517),bronzed=new M(0x454b55,.489),
  brushed=new M(0x909ba6,.484),satin=new M(0x697781,.448),
  tint=new M(0x557596,-7.53),cobalt=new M(0x41617f,-7.68),
  slate=new M(0x385371,-7.23),greyBlue=new M(0x63778b,-7.35),
  floorGlass=new M(0x7795a9,-7.889),lightGlass=new M(0x88a3b3,-7.629),
  veins=new M(0x718b9d,.469),riser=new M(0x4b6381,.534),shadow=new M(0x1d303f,.354),
  opening=new M(0x243344,.24),back=new M(0x33465b,.284),oak=new M(0x8a634e,.022),
  warmLamp=new M(0xeddbbd,.784),cloudLamp=new M(0xd2e5e4,.712),
  pearl=new M(0xced4d6,.381),cream=new M(0xd4cfc5,.0214),
  sand=new M(0xb8b6ac,.0214),plaster=new M(0x969290,.0214),
  tar=new M(0x554f4e,.0214),slabGrey=new M(0x837e7b,.0214);
const corner=walls[142515],office=walls[142514],lift=walls[142512],step=walls[142510],plant=walls[142516];
const tier=[[1531.429,-1250.347],[1566.925,-1249.789],[1567.779,-1249.686],
  [1568.711,-1249.119],[1569.22,-1248.333],[1569.451,-1247.24],
  [1569.361,-1240.151],step[19],...step.slice(20,27),
  [1529.801,-1237.928],[1529.948,-1248.793],[1530.175,-1249.462],
  [1530.722,-1250.076]];
const southTop=34.248,stepTop=41.918,liftTop=112.211,mainTop=143.188,boxTop=150.048;
const rows=[10.274,14.091,18.392,...Array.from({length:15},(_,j)=>23.301+3.836*j),
  78.929,...Array.from({length:16},(_,j)=>82.114+3.838*j),143.188];

function lip(line,z,h,closed=false){
  strip(line,.185,-.037,z-.026,z+h,pearl,satin,brushed,closed);
  strip(line,.213,-.063,z+h-.031,z+h+.072,frost,aluminum,satin,closed);
}
function ribbon(a,b,lo,hi,striped=false,shift=0){
  const f=bay(a,b),width=f.n,n=Math.max(1,Math.round(width/(striped?1.363:1.52)));
  const edge=striped?.071:.049;
  // The angular and circular elevations have different panel heights.
  // The albedo behind the glass carries the light into the night scene.
  for(let u=0;u<n;u++){
    const d=u*width/n;
    for(let t=lo;t<hi-.007;t+=18.63)f.box(d,-.137,t,Math.min(d+edge,width),.092,Math.min(t+18.63,hi),frost);
  }
  // Inner sheathing wraps continuously around the louvre storey.
  for(let t=lo;t<hi-.006;t+=16.81){
    const h=Math.min(t+16.81,hi);
    f.front(-.018,width+.018,.918,t,h,shadow);
    f.jamb(0,.918,.031,t,h,bronzed);
    f.jamb(width,.032,.918,t,h,satin);
  }
  let first=true;
  for(let j=0;j<rows.length-1;j++){
    const z=Math.max(rows[j],lo),t=Math.min(rows[j+1],hi);
    if(t-z<.035)continue;
    const open=rows[j]===78.929;
    const base=Math.min(t,z+(striped?.113:.038)),head=t-(striped?Math.min((t-z)*.459,1.641):Math.min(1.863,(t-z)*.496));
    // The west face overlooks a glass roof. Lines below the haunch
    // terminate at the steel return rather than displacing the vault.
    f.box(0,-.111,z,width,.223,base,first?frost:aluminum);
    if(open){
      f.front(-.03,width+.03,.217,base-.083,t+.044,opening);
      for(let k=0;k<n;k++){
        const l=width*k/n,r=width*(k+1)/n;
        if((k+shift)%3===2)f.front(l+.05,r,.022,base,t,riser);
        else for(let h=base+.091;h<t-.023;h+=.226){
          f.bed(l+.052,r,-.025,.232,h,satin);
          f.front(l+.052,r,-.025,h-.038,h,satin);
        }
      }
      continue;
    }
    if(head<base+.101){
      f.front(0,width,.019,base,t,striped?porcelain:riser);
      continue;
    }
    if(striped){
      f.box(0,-.038,head,width,.147,t,porcelain);
      f.box(0,-.101,head-.036,width,.091,head+.047,pearl);
    }else{
      f.front(0,width,.168,head-.037,t+.037,riser);
      f.front(0,width,.017,head,t,cobalt);
      f.box(0,-.101,head-.026,width,.079,head+.032,aluminum);
    }
    const low=j<8;
    for(let i=0;i<n;i++){
      const l=i*width/n+edge-.008,r=(i+1)*width/n+.006;
      const key=(i*71+j*53+shift*227)%97;
      const glass=striped?(low?floorGlass:slate):key%5===1?tint:cobalt;
      const lamp=(j===4||j===8||j===10||j===21||j===24||j===27||j===31)&&key%8<3;
      const d=Math.min(width*.25+.122,.713);
      const blind=key%13<=3;
      f.front(l,r,.026,base,head,glass);
      f.front(l-.083,r+.049,d,base-.06,head+.03,lamp?(key%2?warmLamp:cloudLamp):key%3?back:shadow);
      if(blind&&!lamp)f.front(l,r,.315,head-(head-base)*(.2+(key%9)*.071),head,
          key%5===2?pearl:veins);
      if(low&&n>2&&lamp){
        f.bed(l,r,d,.019,head-.068,satin);
        f.box(l+.15,.352,head-.159,r-.15,.55,head-.062,warmLamp);
      }
    }
    if(t-z>1.482){
      f.bed(0,width,.013,.921,base+.009,satin);
      f.bed(0,width,.919,.039,head-.022,satin);
      f.front(.012,width,.719,base,base+.168,bronzed);
    }
    first=false;
  }
}

function plates(){
  // 142510 and 142512 are setbacks, not duplicate volumes running
  // through the centre of the tower. Office overhangs leave room for
  // the retail floors below, with a narrower blue return at the south.
  group('250 Yonge • 142510 lower setback and south shoulder above the garage');
  slab(tier,8.172,8.434,plaster,brushed,sand);
  const highSide=(a,b,i)=>{
    if(i>6&&i<14)return;
    const low=i===0||i===1||i>=14?22.469:8.427;
    if(low>9){
      curtain(a,b,8.393,low,satin);
      const f=bay(a,b);
      if(i===0){
        for(let j=0;j<17;j++){
          const q=j*f.n/17;
          f.box(q,.018,8.423,q+.126,.639,22.478,brushed);
          for(const h of [9.816,12.821,15.851,18.859,21.741]){
            f.box(q,-.028,h,q+f.n/17,.442,h+.272,aluminum);
          }
        }
      }
    }
    ribbon(a,b,low,southTop,false,7+i);
  };
  sides(tier,highSide);
  slab(tier,southTop-.223,southTop,sand,aluminum,slabGrey);
  lip([...tier.slice(-4),...tier.slice(0,8)],southTop,.453);
  const q=bay(...tier.slice(0,2));
  for(let i=0;i<20;i++){
    const u=i*q.n/20;
    q.box(u+.018,.193,southTop,u+.047,11.461,southTop+.012,plaster);
  }
  for(let i=0;i<6;i++){
    const u=1.881*i+.52;
    q.box(.164,u,southTop,q.n-.197,u+.026,southTop+.016,plaster);
  }
  q.box(15.312,2.981,southTop,17.379,4.096,southTop+.228,brushed);
  q.box(15.421,3.069,southTop+.216,17.291,4.018,southTop+.322,porcelain);
  const outer=step.slice(18).reverse();
  outer.unshift(step[0]); // western stepped edge, then the south arc
  for(let i=0;i<outer.length-1;i++){
    const a=outer[i],b=outer[i+1],low=Math.max(a[1],b[1])<-1235.31?southTop:16.117;
    ribbon(a,b,low,stepTop,false,29+i);
    if(low===southTop)curtain(a,b,16.113,low,slabGrey);
  }
  slab(step,stepTop-.2,stepTop,sand,frost,satin);
  lip(outer,stepTop,.419);
  const upper=lift.slice(4);
  for(let i=4;i<lift.length;i++){
    const a=lift[i],b=lift[(i+1)%lift.length];
    ribbon(b,a,stepTop,liftTop,false,i);
  }
  slab(lift,liftTop-.147,liftTop,cream,brushed,satin);
  lip([lift[0],...upper.slice().reverse()],liftTop,.27);
}
function glass(){
  group('250 Yonge • 142514 blue curtain wall and ventilation storey');
  // Indexing follows the clockwise municipal inventory. Edges 17–19
  // touch the south return. The north drum takes over at edge 58.
  for(let i=0;i<58;i++){
    const a=office[i],b=office[i+1];
    const south=i>=17&&i<=19;
    const lo=south?liftTop:i>=11&&i<=26?stepTop:i>35?16.121:16.128;
    ribbon(b,a,lo,mainTop,i>=35&&i<47,i);
  }
  const lower=ccw(office);
  slab(lower,16.126,16.349,brushed,porcelain,pearl);
  slab(lower,mainTop-.259,mainTop,cream,pearl,satin);
  const edge=office.slice(0,59).reverse();
  lip(edge,mainTop,.318);
  // Roof access rail follows the actual stepped edge; the curved
  // support tracks return along the southern and eastern rebates.
  for(let i=0;i<edge.length-1;i++){
    const a=edge[i],b=edge[i+1],p=bay(a,b),n=Math.max(1,Math.round(p.n/1.599));
    if(i===25||i===27||p.n<.273)continue;
    p.box(0,.933,143.376,p.n,.994,143.497,satin);
    for(let j=0;j<n;j++){
      const x=p.n*(j+.5)/n;
      p.box(x-.061,.27,143.173,x+.063,1.071,143.357,brushed);
      p.box(x-.051,.938,143.315,x+.053,1.069,143.592,aluminum);
    }
  }
}
function north(){
  group('250 Yonge • 142515 north-east white drum and bridge lines');
  for(let i=2;i<corner.length;i++){
    const a=corner[i],b=corner[(i+1)%corner.length],low=i<11||i>=29?mainTop-.227:10.319;
    if(low>140){
      curtain(b,a,low,boxTop,pearl);continue;
    }
    ribbon(b,a,low,mainTop,true,i);
    // The upper screen is open around the terrace, not a flat roof
    // of the same height as the main plant.
  }
  const c=[1559.998,-1182.21];
  const points=disk(...c,8.436,64);
  slab(points,10.24,10.419,porcelain,pearl,cream);
  strip(points,.133,-.015,10.139,10.73,porcelain,pearl,brushed,true);
  slab(corner,142.968,143.226,cream,aluminum,satin);
  const screen=corner.slice(11,31);
  strip(screen,.036,-.154,149.431,149.952,porcelain,frost,aluminum);
  strip(screen,.089,-.023,148.793,148.861,brushed);
  for(let j=0;j<screen.length-1;j++){
    if(j%2===0){
      const [x,y]=screen[j];
      pole(x,y,143.201,149.808,.097,satin,7);
      const [t,u]=screen[j+1];
      tube(v(x,y,143.39),v(t,u,149.408),.052,aluminum,6);
    }
    const f=bay(screen[j],screen[j+1]);
    f.box(0,-.091,143.177,f.n,.195,143.628,pearl);
    if(j%3===0)f.box(.04,.052,143.418,.161,.518,143.719,aluminum);
  }
  const stair=[[1552.812,-1188.35],[1552.691,-1185.8],[1553.191,-1184.394],[1554.068,-1184.111]];
  strip(stair,.448,-.449,143.2,143.342,satin);
  for(const [x,y]of stair)pole(x,y,143.293,144.378,.035,aluminum,7);
  strip(stair,.054,-.041,144.361,144.431,aluminum);
  B(1552.011,-1183.456,143.213,1553.937,-1181.392,145.919,brushed);
  B(1551.911,-1183.515,145.903,1554.02,-1181.312,146.092,pearl);
}
function mechanical(){
  group('250 Yonge • 142516 operating plant, rail crane, roof vents and stack bank');
  slab(plant,143.151,boxTop,sand,satin,slabGrey);
  lip(plant,boxTop,.353,true);
  for(let j=0;j<4;j++){
    const a=plant[(j+1)%4],b=plant[j],f=bay(a,b),n=Math.ceil(f.n/1.46);
    for(let k=0;k<n;k++){
      const u=k*f.n/n,h=(k+1)*f.n/n;
      f.box(u-.027,-.117,143.176,u+.028,.078,boxTop,aluminum);
      f.front(u+.028,h-.026,-.014,143.421,149.916,satin);
    }
    for(let k=0;k<26;k++){
      const z=143.634+k*.231;
      f.box(0,-.092,z,f.n,.035,z+.064,bronzed);
    }
  }
  const lower=bay(plant[1],plant[0]);
  for(let k=0;k<23;k++){
    const u=k*lower.n/23;
    lower.box(u+.113,.249,boxTop,u+.128,22.977,boxTop+.012,plaster);
  }
  const cut=inset(ring([1529.711,-1212.821,1541.227,-1190.178]),.019,true);
  slab(cut,150.03,150.128,tar,plaster);
  slab(ring([1530.032,-1209.531,1538.74,-1190.563]),150.121,150.277,sand,cream);
  for(let i=0;i<2;i++)for(let j=0;j<6;j++){
    const x=1531.476+i*3.317,y=-1192.073-j*3.07;
    B(x-.306,y-.297,150.263,x+.346,y+.341,150.683,plaster);
    B(x-.352,y-.339,150.675,x+.398,y+.392,150.767,pearl);
    if(j===0||j===1||j===5)pole(x,y,150.756,151.486,.119,brushed,8);
  }
  for(let j=0;j<5;j++){
    const x=1559.101+j*.067,y=-1192.441-j*2.49;
    pole(x,y,150.029,150.866,.44,brushed,13);
    pole(x,y,150.851,150.932,.491,frost,13);
    pole(x,y,150.926,150.953,.363,slabGrey,13);
  }
  for(const [x,y]of [[1546.213,-1191.031],[1548.337,-1191.103],[1557.928,-1208.116]]){
    B(x-.411,y-.448,150.038,x+.41,y+.405,150.341,cream);
    pole(x,y,150.324,150.792,.219,brushed,8);
  }
  strip([[1542.114,-1205.429],[1559.002,-1203.037],[1561.674,-1202.921]],.089,-.073,150.033,150.241,aluminum);
  for(let j=0;j<3;j++){
    const y=-1182.338-j*2.765;
    B(1542.882,y-.728,143.184,1544.455,y+.831,143.646,plaster);
    B(1542.957,y-.642,143.605,1544.367,y+.718,143.674,shadow);
    pole(1543.656,y,143.629,143.698,.491,satin,13);
    for(let k=0;k<6;k++)B(1543.061+k*.196,y-.614,143.682,1543.087+k*.196,y+.702,143.729,aluminum);
  }
  const beam=[[1539.652,-1184.712],[1540.868,-1180.288],[1546.999,-1175.931]];
  for(const [x,y]of beam)pole(x,y,143.168,144.836,.119,satin,7);
  strip(beam,.11,-.117,144.596,144.862,brushed);
  strip(beam,.279,-.248,144.798,144.888,aluminum);
}
function loading(){
  group('250 Yonge • 142449 floor over the east doors, exposed lobby trusses');
  const q=walls[142449];
  slab(q,8.831,9.046,sand,satin,cream);
  const a=[1572.15,-1224.89],b=[1572.15,-1177],f=bay(a,b);

  // Upper lobby glazing and circular louvres read behind the columns.
  f.box(.014,4.116,9.028,36.697,4.624,16.238,shadow);
  for(let j=0;j<2;j++){
    const h=9.177+j*3.412;
    f.box(.022,1.776,h,12.809,4.618,h+.434,porcelain);
    f.front(.034,12.794,3.177,h+.418,h+3.433,slate);
    for(let k=0;k<12;k++){
      f.box(.059+k*1.061,2.317,h+.406,.112+k*1.061,3.394,h+3.455,aluminum);
      f.front(.088+k*1.061,1.099+k*1.061,2.551,h+.394,h+3.47,lightGlass);
    }
    for(let k=0;k<8;k++){
      const t=h+.592+k*.173;
      f.box(.037,1.998,t,12.809,2.293,t+.074,pearl);
    }
  }
  f.box(.141,.309,15.936,34.818,5.965,16.661,satin);
  f.box(.084,.132,16.285,34.811,4.959,17.492,porcelain);
  f.box(.064,.088,17.433,34.862,4.501,17.643,aluminum);
  for(const x of [11.081,31.482]){
    const A=f.p(x,1.311,9.12),C=f.p(x+1.14,3.663,14.962);
    tube(A,C,.079,satin,8);
  }
  // Projecting frame beneath the white drum, separate from the curved
  // steel continuation above 143 m.
  for(const [a,b]of [[corner[11],corner[15]],[corner[30],corner[27]]]){
    const f=bay(a,b);
    for(const s of [9.743,13.642,17.945]){
      f.box(-.077,-.193,s,.174,.303,s+.287,pearl);
      tube(f.p(.121,.103,s+.081),f.p(f.n,1.037,s+.993),.091,frost,7);
    }
    f.box(-.137,-.161,9.729,.143,.37,18.463,aluminum);
  }
}
function lowRoof(){
  group('Yonge Parkade • 142452 low roof and billboard supports');
  const g=walls[142452],h=8.458;
  slab(g,h-.277,h,tar,satin,sand);
  // This is the low service roof *outside* the drum, not a cover over
  // its asphalt. Its re-entrant corners follow the measured garage.
  for(let i=0;i<g.length;i++){
    const a=g[i],b=g[(i+1)%g.length],m=bay(b,a);
    if(m.n<.226)continue;
    if(i>30&&i<50)continue;
    m.box(0,-.009,h-.127,m.n,.143,h+.201,satin);
    if(m.n<.857)continue;
    m.box(0,-.037,h+.181,m.n,.162,h+.259,aluminum);
  }
  for(const [x,y,w,d] of [[1566.352,-1256.008,.987,1.477],[1567.937,-1263.646,.823,2.743],
      [1568.128,-1271.321,1.449,.974],[1569.391,-1276.317,.713,2.417],
      [1566.116,-1288.164,.796,1.322],[1567.008,-1337.211,1.121,1.436],
      [1568.983,-1363.617,1.19,2.473],[1570.272,-1383.616,.61,2.376]]){
    B(x,y,h,x+w,y+d,h+.337,slabGrey);
    B(x+.042,y+.051,h+.33,x+w-.041,y+d-.046,h+.406,satin);
    for(let j=.116;j<w-.064;j+=.15)B(x+j-.029,y+.072,h+.405,x+j+.016,y+d-.091,h+.451,frost);
  }
  // Screen-wall braces face away from Yonge. Their lower ends rest on
  // the service deck. Preserve the individually drawn street side.
  for(const [a,b,high,n]of [
    [[1573.69,-1290.32],[1573.28,-1256.13],23.26,9],
    [[1573.28,-1256.13],[1573.06,-1240.96],24.114,4],
    [[1573.06,-1240.96],[1572.15,-1224.89],23.281,4],
    [[1574.84,-1360.89],[1574.12,-1310.56],15.841,12],
    [[1575.6,-1403.01],[1574.84,-1360.89],16.874,12]
  ]){
    const f=bay(a,b);
    for(let j=0;j<n;j++){
      const s=(j+.5)*f.n/n;
      f.box(s-.074,.658,h-.199,s+.076,1.023,high,satin);
      f.box(s-.168,1.018,h-.141,s+.161,1.161,high,brushed);
      const depth=a[1]> -1242?2.271:3.404;
      tube(f.p(s,1.084,high-.651),f.p(s,depth,h+.128),.079,satin,6);
      f.box(s-.242,depth-.252,h-.021,s+.242,depth+.262,h+.206,slabGrey);
    }
    for(let l=h+.526;l<high-.227;l+=2.815)f.box(0,.672,l,f.n,.822,l+.116,satin);
  }
  // The two-sided triangular screen is supplied by south() in
  // yonge-square. Re-use the exact backing points so the struts meet.
  const sign=bay([1574.12,-1310.56],[1573.69,-1290.32]),point=(u,d,z)=>{
    const p=sign.p(sign.n/2+u,d,z);return [p.x,p.y];
  };
  const line=[point(-3.288,5.61),point(0,-1.379),point(3.288,5.61)];
  for(const [a,b]of [[0,1],[1,2]]){
    const p=line[a],q=line[b];
    for(const z of [19.914,22.575,25.384,28.37,31.317,34.385,36.696]){
      strip([p,q],.347,.114,z-.076,z+.078,satin);
      if(z>34.39)continue;
      tube(v(...p,z),v(...q,z+2.776),.039,brushed,6);
    }
  }
  for(const x of [-3.288,3.288]){
    const p=point(x,5.61);
    pole(...p,h-.081,36.727,.162,aluminum,8);
    tube(v(...point(x,5.61),10.083),v(...point(-x,5.61),19.968),.106,satin,7);
  }
  const outer=point(0,-1.368);
  pole(...outer,18.501,36.747,.127,frost,8);
  for(let j=0;j<4;j++){
    const d=19.916+j*5.571;
    strip([line[0],line[2]],.073,-.079,d,d+.123,brushed);
  }
}
export function twoFifty(){
  plates();glass();north();mechanical();loading();lowRoof();yongeShops();
}

