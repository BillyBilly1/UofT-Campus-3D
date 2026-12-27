// Assess primary streets separately from each return. The horizontal clear
// glass bands on 696, suspended mesh on TeaHouse and stacked window boxes
// of Carlton Tower have different substructures.
import {M,B,v,X,Y,Z,face,quad,rod,panel,pair,iron,glazing,ivory,brass,bronze,snow,sand,
  smoke,ash,pale,stone,black,lead,zinc,walls,cream,lights,plate,perimeter,crown,
  rect,group,label,enamel,condenser,slate,ribbon,curtain,door,span,vitrine} from './finishes.js';
import {corners} from './plan.js';
const shadow=new M(0x29363f,.37916),teal=new M(0x629698,-7),ice=new M(0x7693a6,-7),
  grey=new M(0x64727a,-8),pearl=new M(0xcad0cf,.344),brassScreen=new M(0x936450,.41),
  celadon=new M(0x293f33,.39),whiteGlass=new M(0xbacbca,-8),dusk=new M(0x46535c,.37926);
const styles=['international','grid','tea','bank','hotel','carlton','yc','lcbo','eight','clover','halo','clock','promenade'];
export function modern(f){return styles.includes(f.style)}
function band(w,z,h,n,bays,mat,mullion,rise,div,inset=.24) {
  const pitch=(h-z)/n,dx=w/bays;
  for(let j=0;j<n;j++){
    const b=z+j*pitch;
    B(0,0,b,w,.453,b+rise,mat);
    panel(.029,w-.026,-.012,b+rise-.11,b+rise-.079,mullion);
    for(let i=0;i<bays;i++){
      const a=i*dx;
      lights(a+.09,a+dx-.09,b+rise,b+pitch,div,mullion,inset-.11,.798);
      if((i+j*3)%5===1)panel(a+.16,a+dx-.16,inset+.24,b+pitch-.642,b+pitch-.061,pale);
    }
  }
  for(let i=0;i<=bays;i++){
    const x=i*dx;
    B(x-.1,-.06,z,x+.1,.321,h,mat);
  }
}
function screen(w,z,h,n,style) {
  const mesh=style==='tea',lines=Math.ceil(w/(mesh?1.42:1.58)),pitch=(h-z)/n;
  const posts=mesh?iron:zinc;
  for(let i=0;i<n;i++){
    const a=z+i*pitch;
    panel(0,w,1.83,a,a+pitch,i%3===0?shadow:dusk);
    panel(0,w,.032,a,a+pitch,mesh?teal:ice);
    B(0,.106,a,w,1.84,a+.221,smoke);
    B(0,-.042,a,w,.13,a+.065,posts);
    B(0,.379,a+pitch-.293,w,1.043,a+pitch-.188,lead);
    for(let j=0;j<lines;j+=3){
      const x=w*j/lines;
      panel(x+.09,x+w/lines-.09,.37,a+2.14,a+pitch-.22,(i+j)%3?lead:pale);
      B(x+.126,.94,a+pitch-.331,x+.85,1.024,a+pitch-.276,ivory);
    }
  }
  for(let j=0;j<=lines;j++) {
    const x=w*j/lines;
    B(x-.036,-.084,z,x+.036,.148,h,posts);
    if(mesh) {
      B(x-.06,-.299,z,x+.06,-.082,h,brassScreen);
      for(let k=1;k<=6&&j<lines;k++){
        const u=x+(w/lines)*k/7;
        panel(u-.016,u+.016,-.286,z,h,brassScreen);
      }
    }
  }
}
function carlton(w,z,h,side){
  screen(w,z,8.02,1,'plain');
  B(0,-.182,8,w,.37,h,pearl);
  for(let i=0;i<7;i++){
    const a=8.41+i*1.89;
    const n=Math.round(w/3.16);
    for(let j=0;j<n;j++){
      const x=w*(j+.29+(i%2)*.4)/n;
      panel(x-.55,x+.55,-.196,a,a+.357,shadow);
      B(x-.57,-.203,a-.089,x+.57,-.169,a,zinc);
    }
    panel(0,w,-.198,a+.73,a+.766,ash);
  }
  if(side) {
    const left=w*.13,right=w*.61;
    B(left,-.44,9.12,right,-.191,h-.56,snow);
    for(let i=0;i<3;i++){
      const x=left+1.5+i*2.51;
      panel(x,x+2.21,-.46,10.01,h-1.29,[enamel.gold,enamel.pine,enamel.navy][i]);
      for(let j=0;j<6;j++)panel(x+.21,x+1.99-j*.14,-.478,11+j,11.17+j,snow);
    }
    label('BULK BARN',right-5.62,-.461,13.76,8.81,.816,rubyRed);
  }
}
const rubyRed=enamel.red;
export function podium(f,w,z,side=false) {
  const {h,style}=f,m=walls[f.wall],n=Number(f.openings);
  switch(style) {
    case 'international':
      band(w,z,h,7,Math.max(1,Math.round(w/6.97)),m,zinc,1.349,5,.147);
      B(0,-.58,z-.36,w,.58,z,celadon);
      B(0,-.658,z-.386,w,.59,z-.253,zinc);
      for(let a=.12;a<w;a+=4.01)B(a-.08,-.183,.146,a+.081,.017,z-.19,celadon);
      break;
    case 'grid':
      ribbon(w,z,h,n,Math.round(w/3.53),3,stone,iron,1.17,.376,.29);
      break;
    case 'tea': case 'yc': case 'clover': case 'lcbo':
      screen(w,z,h,n,style);
      if(style==='yc'||style==='clover'){
        for(let a=.41;a<w;a+=4.04)B(a-.101,-.551,z,a+.091,.112,h,style==='yc'?pearl:bronze);
        B(.01,-1.16,z-.11,w,.21,z+.085,zinc);
      }
      break;
    case 'carlton':
      carlton(w,z,22.03,side);
      break;
    case 'bank':{
      const bays=Math.max(2,Math.round(w/5.09)),dx=w/bays;
      band(w,z,h,n,bays,m,iron,1.74,4,.41);
      for(let i=0;i<=bays;i++){
        const a=i*dx;
        B(a-.198,-.188,z,a+.198,.31,h+.55,m);
        B(a-.198,-.156,.17,a+.198,.31,z-1.17,m);
        B(a-.22,-.244,.18,a+.22,-.143,.79,ash);
      }
      if(side) {
        B(.11,-.239,z-1.217,w-.06,.081,z,enamel.red);
        label('Scotiabank',w*.32,-.264,z-.891,7.12,.655,snow,.06);
        const rainbow=[enamel.red,enamel.orange,enamel.gold,enamel.green,enamel.navy,enamel.purple];
        for(let j=0;j<6;j++) {
          const left=.155+w*j/6;
          panel(left,left+w/6-.311,.018,.46,3.32,rainbow[j]);
        }
      }
      break;
    }
    case 'eight':{
      const bays=Math.max(2,Math.round(w/3.99));
      ribbon(w,z,h,n,bays,2,m,zinc,1.13,.58,.37);
      for(let j=0;j<bays;j++)for(let k=0;k<n;k++) {
        const x=(j+.5)*w/bays,b=z+k*(h-z)/n;
        panel(x-.62,x+.62,-.013,b+.05,b+1.096,k%3===1?zinc:stone);
      }
      break;
    }
    case 'hotel':
      B(0,-1.02,z-.37,w,.45,h,sand);B(0,-1.11,z-.46,w,.441,z-.363,zinc);
      break;
    case 'halo':case 'clock':
      screen(w,z,h,2,'plain');
      for(let x=.264;x<w;x+=3.27)B(x-.069,-.221,z,x+.069,.06,h,black);
      break;
    case 'promenade':
      band(w,z,h,8,Math.ceil(w/4.12),m,bronze,1.42,3,.46);
      for(let x=.327;x<w;x+=4.66) {
        B(x-.192,-.192,.17,x+.192,.21,h,m);
        B(x-.24,-.249,.176,x+.24,.24,.537,stone);
      }
  }
}

// Balconies wrap differently at each building. Horizontal slab bands are
// drawn as faces over continuous glass with inset rooms behind the curtain.
function flank(w,side,z,h,count,style) {
  const pitch=(h-z)/count,cladding=style==='hotel'?walls.buff:
    style==='yc'||style==='eight'?iron:style==='bank'?stone:pearl;
  const bays=Math.max(3,Math.round(w/(style==='hotel'?3.69:1.88)));
  const dx=w/bays;
  const lip=style==='yc'?.71:style==='halo'?1.37:style==='tea'?1.47:1.11;
  const high=style==='hotel'?1.44:style==='office'?1.32:style==='eight'?1.04:.447;
  const glass=style==='five'||style==='halo'?teal:style==='eleven'?whiteGlass:ice;
  const fins=style==='eight'||style==='yc'||style==='carlton'||style==='bank';
  const covered=style==='hotel'||style==='office'||style==='bank'||style==='eight';
  const railGlass=style==='tea'?whiteGlass:grey;
  for(let i=0;i<count;i++){
    const level=z+i*pitch;
    const inset=style==='carlton'?.196:.016;
    panel(0,w,1.42,level,level+pitch,i%4===1?dusk:shadow);
    panel(0,w,inset,level,level+pitch,glass);
    panel(0,w,-.018,level,level+high,cladding);
    face(v(0,-.05,level+high),X.scale(w),Y.scale(1.55),smoke);
    for(let j=(i+side)%3;j<bays;j+=5){
      const a=j*dx;
      panel(a+.142,a+dx-.142,.27,level+high+.159,level+pitch-.36,(j+i)%4===2?pale:lead);
    }
    if(covered)continue;
    // Curved slab of Wellesley on the Park, projecting square deck at
    // the Clover, paired blades at YC and bronze mesh at TeaHouse.
    let a=0,b=w,d=lip,segments=1;
    if(style==='five'&&side%2===0){a=w*.22;b=w*.76;d=1.42;}
    if(style==='carlton'){a=.224;b=w-.224;d=.641;}
    if(style==='clover'&&side%2){a=w*.32;b=w-.33;d=.927;}
    if(style==='yc'){a=w*.23;b=w*.76;}
    if(style==='eleven'){segments=7;d=1.526;}
    if(style==='nicholas'&&side%2){a=.13;b=w*.42;}
    for(let j=0;j<segments;j++){
      const p=(k,t)=>{
        const x=k/segments;
        const arc=segments===1?0:.632*Math.sin(3*x+.114*i+side*Math.PI);
        return v(a+(b-a)*x,-d-arc,level+t);
      };
      const l=p(j,0),r=p(j+1,0);
      quad(l,r,p(j+1,.216),p(j,.216),cladding);
      quad(v(l.x,.162,level),v(r.x,.162,level),r,l,lead);
      quad(p(j,.216),p(j+1,.216),v(r.x,.163,level+.216),v(l.x,.163,level+.216),ash);
      quad(p(j,.221),p(j+1,.221),p(j+1,1.24),p(j,1.24),railGlass);
      quad(p(j,1.241),p(j+1,1.241),p(j+1,1.302),p(j,1.302),cladding);
      if(j===0)face(l,Y.scale(-l.y),Z.scale(1.24),railGlass);
      if(j===segments-1)face(r,Z.scale(1.24),Y.scale(-r.y),railGlass);
    }
    if(side%2&&style!=='eleven')for(let j=1;j<4;j++){
      const x=a+(b-a)*j/4;
      face(v(x,-d,level+.221),Y.scale(d),Z.scale(1.63),railGlass);
    }
  }
  for(let j=0;j<=bays;j++){
    const x=j*dx,wide=fins&&j%3===0||style==='hotel';
    const d=wide?.138:.036,projection=wide?(style==='carlton'?.674:.32):.087;
    B(x-d,-projection,z,x+d,.21,h,wide?cladding:zinc);
    if(style==='eight'&&j%3===1)panel(x+.041,x+dx-.032,-.097,z,h,smoke);
  }
  if(style==='tea'){
    B(0,-.072,z,w,.17,z+.814,iron);
    for(let i=0;i<Math.round(w/2.13);i++)B(i*2.13,-.083,z+.731,i*2.13+.094,.05,z+1.46,pearl);
  }
}
function tower(ring,z,h,n,style) {
  perimeter(ring,(w,i)=>flank(w,i,z,h,n,style));
  crown(ring,h,style==='eight'||style==='yc'?iron:pale,.463);
  const x=ring.reduce((a,b)=>a+b[0],0)/ring.length,y=ring.reduce((a,b)=>a+b[1],0)/ring.length;
  if(n>8) {
    const width=Math.min(6,Math.max(...ring.map(p=>p[0]))-x-1);
    B(x-width,y-4,h,x+width,y+4,h+2.81,lead);
    for(let j=0;j<5;j++)B(x-width-.043,y-4.071,h+.35+j*.462,x+width+.042,y+4.074,h+.462+j*.462,zinc);
    condenser(x-width+.44,y-2.39,h+2.81);
    condenser(x+.71,y+.81,h+2.81,1.56);
    rod(v(x+width-.81,y,h+2.79),v(x+width-.81,y,h+5.48),.041,zinc,6);
  }
}
function stepBack(p,z,h,n,style){tower(rect(...p),z,h,n,style)}
export function skyline(){
  group('巴尔穆托街公寓 · The Crystal Blu');
  tower(corners.balmuto,.12,125.26,34,'clover');
  group('查尔斯街转角 · Charles Promenade');
  perimeter(corners.charles,(w,i)=>{
    if(i===corners.charles.length-2)return;
    if(w<2.31){B(0,0,.12,w,.24,34.81,walls.pink);return}
    curtain(0,w,0,.098,5.56,Math.max(1,Math.round(w/2.07)),1,[1],2.24);
    podium({style:'promenade',h:34.81,wall:'pink'},w,5.56,true);
    if(i===3)label('730',w*.53,-.128,3.31,1.86,.633,brass);
  });
  crown(corners.charles,34.81,bronze);
  group('查尔斯东街停车楼 · Hayden and Charles');
  perimeter(corners.charlesEast,(w,i)=>{
    B(0,.8,.13,w,1.31,12.09,lead);
    for(let j=0;j<4;j++){
      const z=.18+j*2.97;
      B(0,0,z,w,1.08,z+.93,ash);
      B(0,-.074,z+.93,w,.62,z+1.034,zinc);
      for(let a=.15;a<w;a+=5.41)B(a-.131,-.05,z,a+.14,.38,z+3.02,stone);
    }
    if(i===0)label('P',w*.41,-.129,3.3,.62,.662,ivory);
  });
  crown(corners.charlesEast,12.12,ash);
  group('安多尔旅馆 · The Anndore House');
  tower(corners.church,.12,32.68,10,'hotel');
  group('圣尼古拉斯街公寓 · St Nicholas');
  tower(corners.nicholas,.11,117.61,34,'nicholas');
  group('伊莎贝拉街东口 · Isabella Street return');
  tower(corners.isabella,.12,17.27,4,'office');
  group('三叶草公寓 · The Clover on Yonge');
  tower(corners.clover,.11,17.98,4,'office');
  stepBack([1595.23,132.04,1616.28,170.13],17.98,136.57,38,'clover');
  stepBack([1604.3,134.86,1615.52,167.3],136.57,148.03,3,'office');
  stepBack([1580.21,162.65,1597.17,184.4],17.98,60.51,13,'clover');
  group('圣约瑟夫街五号塔楼 · Five St Joseph');
  tower(corners.stJoseph,.15,158.48,48,'five');
  group('韦尔斯利西街八号 · Eight Wellesley West');
  perimeter(corners.eight,(w,i)=>{
    if(i===0){
      // Clip 25 @ 1100–1106. Restored houses in front of an inset lobby.
      B(0,.012,.12,w,.4,7.91,walls.russet);
      for(let j=0;j<4;j++){
        const x=3.1+j*5.42;
        orielBlock(x);
      }
      curtain(w-8.9,w,-.122,.21,7.91,4,2,[2]);
      B(w-9.52,-.272,6.43,w,.21,6.58,iron);
      label('8 WELLESLEY',w-4.45,-.283,5.45,5.08,.49,snow);
    }else ribbon(w,.15,7.91,2,Math.round(w/4),3,smoke,iron,.88,.847,.28);
  });
  tower(corners.eight,7.9,31.97,7,'eight');
  stepBack([1495.35,21.54,1524.01,53.56],31.97,180.81,47,'eight');
  group('公园公寓 · Wellesley on the Park');
  const park=[[1474.25,-29.89],[1478.12,-46.36],[1486.39,-49.68],[1498.16,-47.97],[1505.52,-36.91],[1504.6,-15.73],[1496.65,-8.27],[1484.75,-8.51],[1475.69,-14.3]];
  tower(park,.19,193.07,60,'eleven');
  group('茶屋公寓双塔 · TeaHouse');
  stepBack([1582.6,-211.35,1613.4,-179.84],24.39,159.09,44,'tea');
  stepBack([1586.68,-205.66,1609.17,-183.02],159.09,168.86,3,'office');
  stepBack([1583.79,-159.01,1606.61,-127.76],20.05,53.31,10,'tea');
  for(let j=0;j<3;j++)stepBack([1586.1+j*2.34,-158.96,1606.57,-127.83],53.31+j*8.9,62.21+j*8.9,3,'tea');
  group('梅特兰台 · Maitland Terrace');
  tower(corners.wood,.17,51.86,17,'office');
  group('消防钟楼后塔 · IMMIX');
  const halo=[[1517.95,-267.96],[1543.98,-267.96],[1544.3,-247.1],[1546.77,-232.04],[1546.77,-222.71],[1518.14,-222.71]];
  tower(halo,12.37,62.15,15,'halo');
  stepBack([1518.3,-258.16,1546.76,-222.87],62.15,110.94,15,'halo');
  stepBack([1518.3,-258.16,1544.17,-229.71],110.94,131,6,'halo');
  group('万怡酒店双楼 · Courtyard Toronto Downtown');
  stepBack([1577.13,-259.47,1631.87,-236.78],6.21,31.63,8,'hotel');
  stepBack([1577.78,-310.19,1622.69,-283.17],6.21,51.73,14,'hotel');
  stepBack([1584.91,-303.37,1615.12,-290.08],51.73,56.9,1,'office');
  group('格伦维尔街西 · Grenville');
  tower(corners.gren,.167,165.94,50,'five');
  group('央街学院街公寓 · YC Condos');
  stepBack([1524.91,-369.29,1547.91,-327.1],19.09,197.98,54,'yc');
  group('学院街北侧 · College Street north return');
  for(const [p,cap,n,mat] of [[corners.collegeNear,15.83,3,walls.buff],
    [corners.collegeWest,19.7,4,walls.putty],[corners.collegeEnd,11.52,2,walls.russet]]){
    perimeter(p,(w,i)=>{
      const m=Math.max(2,Math.round(w/3.37));
      if(i===0){
        curtain(0,w,.104,.166,4.07,m*2,1,[1,m+1],3.24);
        B(0,-.173,3.17,w,.363,4.23,bronze);
        for(let j=0;j<m;j++)B(j*w/m,-.152,.141,j*w/m+.33,.39,4.14,mat);
      }else ribbon(w,.127,4.13,1,m,2,mat,zinc,1.07,.98,.25);
      ribbon(w,4.13,cap,n,m,2,mat,iron,1.01,.973,.244);
      for(const z of [4.23,cap-.39])B(-.1,-.197,z,w+.1,.231,z+.194,cream);
    });
    crown(p,cap,ash);
  }
  stepBack([1499.8,-387.87,1512.86,-359.32],15.83,20.05,1,'office');
  group('韦尔斯利东街 · Station approach');
  tower(corners.wellesleyEast,.147,66,21,'clover');
  // Clip 25 @ 1218, 1241. The white corner rails wrap onto the
  // west return beyond a recessed three-floor glazed bay.
  perimeter(corners.wellesleySouth,(w,i)=>{
    const n=Math.round(w/3.26);
    ribbon(w,.147,21.12,7,n,2,walls.sand,zinc,1.09,.91,.26);
    if(i!==2&&i!==3)return;
    const dx=i===2?w-5.63:.085,run=i===2?6.92:5.77;
    for(let j=0;j<7;j++){
      const z=.183+j*2.99;
      B(dx,-1.31,z,dx+run,.081,z+.153,cream);
      B(dx,-1.31,z+1.15,dx+run,-1.251,z+1.202,snow);
      for(let a=0;a<=run;a+=.149)
        B(dx+a,-1.291,z+.132,dx+a+.029,-1.249,z+1.19,snow);
      if(i===2)B(dx,-1.292,z,dx+.19,.207,z+2.99,walls.sand);
    }
  });
  crown(corners.wellesleySouth,21.132,ash);
  tower(corners.wellesleySouthBay,.149,10.37,3,'office');
  group('卡尔顿街二号 · Carlton Tower');
  stepBack([1581.19,-397.23,1615.8,-342.09],22.03,61.57,12,'carlton');
  stepBack([1587.91,-382.12,1603.41,-357.81],61.57,69.81,2,'office');
}
function orielBlock(x){
  for(const d of [-2.12,1.97]){
    panel(x+d-.526,x+d+.527,-.035,.61,2.87,iron);
    panel(x+d-.42,x+d+.42,-.046,.76,2.773,glazing(-7));
    B(x+d-.594,-.091,2.86,x+d+.567,.052,3.03,cream);
  }
  for(const h of [.47,3.42]){
    B(x-1.32,-.866,h,x+1.32,.087,h+.198,lead);
    for(const u of [-1,1])B(x+u*1.17-.135,-.79,h+.178,x+u*1.17+.142,0,h+2.921,walls.russet);
    B(x-1.14,-.77,h+.194,x+1.14,-.646,h+2.94,iron);
    for(const u of [-1,0,1])panel(x+u*.678-.308,x+u*.678+.308,-.785,h+.34,h+2.76,glazing(-7));
  }
  B(x-1.39,-.913,6.29,x+1.39,.094,6.69,slate);
}
