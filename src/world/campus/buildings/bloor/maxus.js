// The podium follows the cadastral corners. On the typical residential
// levels both faces turn IN around the same southeast balcony, so there
// is a single soffit, corner post and two-sided rail.
import {B,M,X,Y,v,place,span,panel,quad,face,rod,glazing,stone,lead,zinc,iron,bronze,cream,brass,oak,black,perimeter,crown,plate,condenser,ribbon,lights,vitrine,table,casework,glowing,lamp,pair} from '../bloor-mink/fittings.js';
import {typeLine} from '../bloor-annex/shop-type.js';
import {bar,disc,loop,frame,globe,bone} from '../bloor-annex/shop-millwork.js';
import {plant,counter,register} from '../bloor-annex/shop-room.js';
const buff=new M(0xc39e81,.0215),tile=new M(0xb99078,.0212),mullion=new M(0xb4b5ae,.41);
const granite=new M(0x6f6056,.0212),polish=new M(0x63554f,.37),marine=new M(0x405371,.43);
const soft=new M(0xe1d7c5,.31),teal=new M(0x17654a,.37),lime=new M(0x9ebb46,.38);
const accent=new M(0x28559c,.41),glass=glazing(-7),terrace=4.783,loft=7.519;
function balcony(a,b,base,m=iron){
  const steps=Math.ceil((b-a)/.974);
  B(a,-.094,base+.956,b,.01,base+1.017,mullion);
  B(a,-.072,base+.116,b,.001,base+.158,m);
  for(let i=0;i<=steps;i++){
    const x=a+(b-a)*i/steps;
    B(x-.018,-.079,base,x+.018,-.015,base+1.019,m);
    if(i===steps)continue;
    const edge=a+(b-a)*(i+1)/steps;
    panel(x+.018,edge-.018,-.039,base+.156,base+.964,glazing(-8));
    for(let j=1;j<6;j++){
      const u=x+(edge-x)*j/6;
      B(u-.006,-.063,base+.155,u+.006,-.047,base+.967,mullion);
    }
  }
}
// A continuous upper and lower light with a blue mezzanine band and
// narrow operable pane. Depth, desk positions and roller blinds inferred.
function highWindow(a,b,z,h,seed,bal=false){
  const n=Math.max(2,Math.round((b-a)/1.526)),mid=z+(h-z)*.493,depth=bal?1.07:1.493;
  panel(a,b,depth,z,h,[new M(0x746861,.37912),new M(0x4c555d,.37925),new M(0x716e61,.37933)][seed%3]);
  for(const x of [a,b])face(v(x,.105,z),Y.scale(depth-.098),v(0,0,h-z),lead);
  for(const k of [z,mid,h])B(a,k===mid?.733:.062,k-.042,b,depth,k+.033,k===mid?oak:lead);
  panel(a,b,.133,z+.018,h-.017,glass);
  panel(a,b,.115,mid-.137,mid+.225,marine);
  for(const u of [z,mid-.139,mid+.214,h-.037])B(a,.026,u,b,.154,u+.049,mullion);
  for(let i=0;i<=n;i++){
    const x=a+(b-a)*i/n;
    B(x-.029,-.033,z,x+.03,.177,h,mullion);
    if(i===n)continue;
    const r=x+(b-a)/n;
    for(let j=0;j<2;j++){
      const base=j?mid+.249:z+.036,top=j?h-.046:mid-.169,k=(i+seed*3+j*5)%11;
      if(k<8){
        const end=top-(top-base)*(.094+.115*k);
        B(x+.042,.272,end,r-.048,.311,top,k%3?soft:stone);
        B(x+.041,.231,end-.021,r-.047,.268,end+.017,lead);
      }else{
        B(x+.168,.653,base+.628,r-.116,1.014,base+.707,oak);
        B(x+.207,.822,base+.093,x+.283,.968,base+.629,iron);
        B(r-.278,.822,base+.093,r-.198,.968,base+.629,iron);
        B(r-.488,.791,base+.709,r-.351,.94,base+.941,tile);
      }
      if(i===n-1||i===1&&n>3){
        frame(x+.025,r-.027,.008,base+.095,top-.024,.046,mullion);
        B(x+.056,.006,base+.693,r-.06,.117,base+.748,mullion);
      }
      if(i%3===0)B(x+.074,.407,top-.164,r-.088,.49,top-.13,k===2?lamp:cream);
    }
  }
}
function loftSection(a,b,z,h,i,mode='glass'){
  const balconyBay=mode==='loggia',wide=mode==='brick';
  const inset=balconyBay?1.748:0,half=wide?.732:balconyBay?.119:.398;
  if(inset){
    B(a,-.101,z-.09,b,inset+.201,z+.162,cream);
    B(a,-.121,z+.062,b,.094,z+.189,mullion);
    for(const u of [a,b])B(u-.079,.018,z,u+.079,inset+.198,h,tile);
    balcony(a+.027,b-.023,z+.176);
    if(i%3!==0){
      B(b-.814,.389,z+.202,b-.372,.838,z+.634,bronze);
      B(b-.812,.782,z+.623,b-.384,.852,z+1.092,oak);
    }
  }
  place(v(a,inset),X,()=>{
    const w=b-a;
    B(0,-.077,z,w,.419,z+.593,buff);
    for(const x of [0,w-half])B(x,-.073,z+.564,x+half,.51,h,buff);
    for(const x of [half-.052,w-half])B(x,-.095,z+.556,x+.046,.127,h,tile);
    for(const u of [.187,.398])panel(0,w,-.081,z+u,z+u+.009,tile);
    highWindow(half,w-half,z+.593,h,i,balconyBay);
    if(w>6.75)B(w*.5-.114,-.091,z+.568,w*.5+.122,.182,h,tile);
  });
}
function corner(z,h,i){
  // The diagonal view through this balcony must remain open.
  const x=1311.26,y=736.55,d=2.63,w=3.42;
  B(x-.109,y-.098,z-.037,x+w+.065,y+d+.104,z+.266,stone);
  B(x-.093,y-.107,z+.227,x+w+.077,y+d+.11,z+.301,cream);
  span([x,y],[x+w,y],()=>balcony(0,w,z+.301));
  span([x+w,y],[x+w,y+d],()=>balcony(0,d,z+.301));
  span([x,y+d],[x+w,y+d],()=>highWindow(0,w,z+.301,h,30+i,true));
  span([x,y],[x,y+d],()=>highWindow(0,d,z+.301,h,70+i,true));
  B(x-.064,y+d-.023,z+.27,x+.134,y+d+.171,h,tile);
  if(i%2===0)plant(x+.637,y+.671,z+.305,.807,bronze);
  if(i===2||i===4){
    bar(x+2.367,y+1.223,z+.305,.603,.048,iron);
    bar(x+2.367,y+1.223,z+.907,.056,.342,oak,12);
  }
}
function loftWalls(p,h){
  const a=p[5],c=p[11],t=p[0],step=h-9.104;
  // Accurate tower envelope is stepped back from the road, unlike the
  // lower OSM footprint which incorporates the one-storey return.
  const ring=[p[0],p[1],p[3],p[4],a,c];
  perimeter(ring,(w,i)=>{
    if(i===4||i===5)return;
    if(i===1){
      for(let k=0;k<6;k++){
        const z=loft+(step-loft)*k/6,h=loft+(step-loft)*(k+1)/6;
        loftSection(0,w*.51,z,h,k,'loggia');loftSection(w*.51,w,z,h,k+1,'loggia');
      }
    }else ribbon(w,loft,step,6,Math.max(1,Math.round(w/4.96)),3,buff,mullion,.784,.594,.26);
  });
  const south=[a,[1311.26,736.55]],east=[[1314.68,739.18],t];
  for(let k=0;k<6;k++){
    const z=loft+(step-loft)*k/6,top=loft+(step-loft)*(k+1)/6;
    span(...south,w=>{
      const cut=[0,5.887,10.826,16.759,20.104,26.366,w];
      for(let i=0;i<6;i++)loftSection(cut[i],cut[i+1],z,top,k*4+i,i===0||i===3?'loggia':i<3?'brick':'glass');
    });
    span(...east,w=>{
      const cut=[0,w*.424,w*.847,w];
      for(let i=0;i<3;i++)loftSection(cut[i],cut[i+1],z,top,k*7+i,i===2?'loggia':'glass');
      B(w*.424-.621,-.134,z,w*.424+.617,.441,top,buff);
      B(w*.424-.027,-.147,z,w*.424+.027,.082,top,tile);
    });
    corner(z,top,k);
  }
  // Two upper terraces and a smaller mechanical crown remain below the
  // inherited survey high point, including their parapets.
  crown(ring,step,tile,.363);
  for(let j=0;j<3;j++){
    const x=1283.19+j*1.09,y=736.73+j*1.386,r=1314.33-j*1.093,b=759.79-j*.955;
    const z=step+(h-step)*j/3,top=step+(h-step)*(j+1)/3;
    const penthouse=[[x,y],[r,y],[r,b],[x,b]];
    perimeter(penthouse,(w,i)=>{
      const n=Math.round(w/4.71);
      ribbon(w,z,top,1,n,3,buff,mullion,.487,.373,.183);
      B(0,-.168,top-.337,w,.319,top-.21,granite);
      B(0,-.281,top-.207,w,.304,top-.106,cream);
      if(j>0&&i<2)place(v(0,-.893),X,()=>balcony(.027,w-.025,z+.031));
    });
    crown(penthouse,top,lead,.183);
  }
  condenser(1292.13,751.55,h,2.77);
}
function entrance(a,b){
  const x=(a+b)/2;
  vitrine(a,b,3.449,1,0,bronze,5.092,polish,.192,.522);
  for(const u of [a,b]){
    B(u-.507,-.056,.179,u+.514,.923,3.614,polish);
    B(u-.511,-.071,.18,u+.521,.052,.685,black);
    for(const t of [-.291,.291])B(u+t-.008,-.067,.699,u+t+.009,.01,3.592,granite);
    typeLine('80',u,-.143,1.825,.464,.226,bone,1,.077,lead);
    B(u-.219,-.55,.185,u+.217,-.106,.93,iron);
    plant(u,-.34,.858,.866,iron);
    for(let j=0;j<7;j++){
      const t=(j-3)*.087,top=1.396+(j%3)*.127;
      rod(v(u,-.398,.907),v(u+t,-.456,top),.009,teal,4);
      globe(u+t,-.46,top,.047,j%2?new M(0xd96b39,.31):bone,6);
      for(let q=0;q<5;q++){
        const y=-.504-q*.029,z=1.179-q*.153+Math.cos(j)*.101,x=u+t+Math.sin(q+j)*.042;
        quad(v(x,y,z),v(x+.069,y-.047,z-.057),v(x+.044,y-.088,z-.193),v(x-.056,y-.043,z-.062),j%3?teal:lime);
      }
    }
  }
  B(a+.183,-1.076,2.89,b-.177,.691,3.803,black);
  B(a+.206,-1.047,2.861,b-.224,.691,2.893,cream);
  for(const s of pair){
    const u=x+s*.631;
    bar(u,-.62,2.84,.031,.073,glowing,8);
    typeLine('80',u,1.181,1.78,.483,.262,cream,1,.006);
    place(v(s>0?b-.153:a+.156,-.818),Y.scale(s),()=>typeLine('80',0,-.014,3.25,.349,.308,cream,1,.021));
  }
  counter(a+.62,b-.637,3.381,1.19,oak,black);
  register(x,3.567,1.19);
  for(let j=0;j<10;j++)B(a+.418+j*.308,5.387,.21,a+.442+j*.308,5.459,3.031,oak);
}
function cafe(a,b,turn){
  const gap=turn?4:6,entry=turn?2:1;
  vitrine(a,b,3.471,gap,entry,aluminium,3.91,granite,.191,.064,turn?1:2);
  const left=turn?a+4.45:a+2.372,right=turn?b-.27:b-.357;
  if(right-left>1.623){
    counter(left,right,2.458,1.127,oak,polish,'slat');
    register(left+.36,2.593,1.127);
    for(let j=0;j<7;j++){
      const u=left+.124+(right-left-.231)*(j+.5)/7;
      bar(u,2.747,1.132,.238,.078,j%2?bronze:cream,7,.093);
      bar(u,2.747,1.367,.024,.097,bone);
    }
  }
  if(!turn){
    table(a+1.362,1.424);
    for(let x=a+4.611;x<b-3.1;x+=2.407)table(x,1.343);
    for(let x=a+.515;x<b-.503;x+=1.516){
      bar(x,1.089,2.653,.615,.009,brass,4);
      globe(x,1.089,2.578,.107,lamp,9);
    }
    for(let i=0;i<3;i++){
      const x=a+3.284+1.714*i;
      B(x,3.731,1.747,x+1.608,3.807,2.674,black);
      for(let k=0;k<7;k++)panel(x+.144,x+1.227-.078*(k%3),3.72,1.91+k*.09,1.927+k*.09,soft);
    }
  }
  const c=turn?a+1.34:b-1.551;
  disc(c,-.245,3.951,.429,bone,27);disc(c,-.257,3.951,.396,teal,27);
  loop(c,-.267,3.951,.309,.014,soft,24);
  if(!turn)typeLine('COFFEE',b-5.716,-.206,3.957,2.333,.342,soft,1,.05);
}
const aluminium=new M(0xa5a7a1,.43);
function podium(w,side){
  B(0,-.166,3.397,w,.487,terrace,polish);
  B(0,-.296,4.462,w,.524,terrace-.041,soft);
  B(0,-.326,terrace-.073,w,.529,terrace+.023,mullion);
  B(0,-.239,3.331,w,.423,3.414,mullion);
  const count=side?4:6;
  B(0,-.009,terrace,w,2.714,terrace+.107,stone);
  B(0,-.029,loft-.138,w,2.716,loft,cream);
  balcony(.13,w-.134,terrace+.108);
  for(let i=0;i<count;i++){
    const a=i*w/count,b=(i+1)*w/count;
    lights(a,b,terrace+.118,loft-.153,4,bronze,1.819,.895);
    B(a-.138,1.171,terrace+.102,a+.157,1.498,loft,buff);
    for(let k=0;k<4;k++){
      const x=a+k*(b-a)/4;
      B(x-.016,-.184,3.421,x+.012,-.163,4.461,granite);
    }
  }
  if(side){
    cafe(0,7.541,true);
    vitrine(7.541,14.096,3.508,4,2,iron,3.08,cream);
    B(7.552,-.192,3.401,14.062,-.146,4.262,lime);
    B(7.612,-.136,.183,8.194,.125,3.383,lime);
    B(7.654,-.189,3.394,14.014,-.132,3.531,mullion);
    for(let j=0;j<5;j++){
      const a=8.058+j*.953;
      B(a,-.209,3.744,a+.813,-.182,4.027,j===2?teal:soft);
    }
    casework(9.071,.77,2.183,'food');
    plant(13.593,.718,.198,1.329,teal);
    vitrine(14.096,w,3.49,5,1,iron,3.536,tile);
    for(let j=0;j<3;j++){
      const a=14.209+j*3.091;
      quad(v(a,-1.124,2.999),v(a+3.015,-1.124,2.999),v(a+3.015,-.146,4.143),v(a,-.146,4.143),accent);
      B(a,-1.147,2.871,a+3.017,-1.101,3.018,accent);
      for(const x of [a+.022,a+2.99])rod(v(x,-1.121,2.981),v(x,-.171,4.156),.019,iron,5);
      if(j!==1)table(a+1.449,1.27);
    }
    casework(19.36,2.111,4.161,'food');
    for(const u of [14.221,w-.191]){
      B(u-.13,-.066,.192,u+.129,.49,3.502,granite);
      B(u-.141,-.08,.191,u+.137,.493,.634,black);
    }
  }else{
    // Vehicle return, residential door, adjacent large window, then café.
    B(0,.011,.183,.461,2.961,3.371,granite);
    B(.458,.017,3.091,5.274,3.472,3.391,granite);
    B(.462,3.25,.163,5.301,3.441,3.139,iron);
    B(.461,.023,.137,5.47,3.426,.199,granite);
    B(5.251,.019,.193,5.677,3.381,3.409,polish);
    for(let i=0;i<17;i++)B(.507,3.186,.286+i*.158,5.247,3.279,.327+i*.158,zinc);
    for(const x of [.959,4.815])bar(x,.407,.173,.978,.067,iron);
    vitrine(5.659,9.398,3.43,2,-1,iron,3.119,stone);
    casework(7.541,.843,2.649,'jewel');
    entrance(9.41,13.474);
    const limit=w-12.031;
    vitrine(13.49,limit,3.445,6,2,iron,3.253,stone);
    // Abstract colour in the first pane beside 80 matches the green/blue
    // patch visible through the right-hand glass in the entrance photo.
    panel(13.94,15.167,.327,.273,3.156,teal);
    for(let j=0;j<8;j++){
      const u=14.019+(j%3)*.298,z=.313+j*.304;
      quad(v(u,.293,z),v(u+.184,.29,z+.031),v(u+.431,.29,z+.643),v(u+.067,.29,z+.39),[accent,marine,lime,teal][j%4]);
    }
    for(let j=0;j<6;j++){
      if(j===2||j===0)continue;
      const x=13.49+(j+.5)*(limit-13.49)/6;
      B(x-.671,.674,.19,x+.672,1.343,.79,oak);
      B(x-.471,.854,.79,x+.45,1.179,1.662,cream);
      frame(x-.637,x+.637,.573,.812,1.73,.019,zinc);
      for(let k=0;k<4;k++)panel(x-.438,x+.383-.07*k,.566,.988+k*.119,1.004+k*.119,lead);
    }
    cafe(limit,w,false);
  }
}
export function maxus(p,h){
  span(p[5],p[11],w=>podium(w,false));
  span(p[11],p[0],w=>podium(w,true));
  for(let i=0;i<=4;i++)span(p[i],p[i+1],w=>{
    B(0,.08,.16,w,.23,loft,granite);
    if(w>4)for(let x=.272;x<w-.526;x+=1.761)B(x,-.111,.17,x+.451,.152,loft-.24,buff);
  });
  // Bridge the masonry parapet to the upper wall where there is no deck.
  plate(p,terrace,granite);
  plate(p,loft,stone);
  loftWalls(p,h);
}
