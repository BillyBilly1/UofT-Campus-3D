// 416–430, VnEconomy / MLS / Houssmax references and the east bays of
// the 366–378 terrace in Toronto sign application 07 157343. See bloor-piya.md.
// Local +X east, +Y toward the back of each shop on the north side of Bloor.
import {B,v,X,Y,Z,quad,tri,panel,span,place,pair,rod,emitter,glazing,ash,zinc,lead,brass} from '../bloor/detail.js';
import {colour,bar,disc,loop,frame,metal,ebony,bone,walnut,lemon} from './shop-millwork.js';
import {typeLine as type} from './shop-type.js';
import {register} from './shop-room.js';

const mahogany=colour(0x6c4739,.0218),sienna=colour(0x865343,.0218),oak=colour(0x956246,.0218),
  cherry=colour(0x502827,.0218),warm=colour(0xd1b391,.0214),ashlar=colour(0xb6a28d,.0216),
  ivory=colour(0xeae1cd,.0218),umber=colour(0x493934,.37),cream=colour(0xd2c4ae,.0218),
  terracotta=colour(0x9c654e,.0219),copper=colour(0xbe835c,.444),rust=colour(0x6c422d,.0215),
  cocoa=colour(0x594337,.0215),burnt=colour(0x895a3a,.0215),cast=colour(0x333032,.424),
  sand=colour(0xcaba9f,.0216),curtain=colour(0xc6bcae),blind=colour(0xdfdbcb),
  shutter=colour(0x433733,.37912),plaster=colour(0xbdae93,.0214),
  pane=glazing(-7),clear=glazing(-6),warmLight=colour(0xffd489,1.71),
  shade=[0x655144,0x4c4b43,0x60473c,0x44454c].map((c,i)=>colour(c,.37916+.00011*i));

function sill(l,r,s,m){
  B(l,-.147,s-.117,r,.127,s-.029,m);
  B(l-.027,-.164,s-.043,r+.027,.103,s+.008,sand);
}
function reveal(l,r,s,h,m,d=.975){
  panel(l,r,d,s,h,m);
  B(l-.023,.002,s,l+.023,d+.012,h,umber);
  B(r-.023,.002,s,r+.023,d+.012,h,umber);
  B(l,0,s-.034,r,d,s+.019,ashlar);
  B(l,0,h-.017,r,d,h+.041,cream);
}
// Square openings with an inner sash. Use a different blind drop in each
// room, including the half-height blinds visible immediately above no. 422.
function sash(l,r,s,h,m,style,drop,index){
  const c=(r+l)*.5,w=r-l,div=s+(h-s)*(style==='double'?.528:style==='hopper'?.267:.408);
  reveal(l,r,s,h,shade[index%4]);
  panel(l+.02,r-.02,.153,s+.016,h-.011,pane);
  frame(l,r,.058,s,h,.059,m,.119);
  if(style==='french'){
    const z=h-.343;
    B(l,.036,z-.041,r,.167,z+.041,m);
    B(c-.038,.022,s,c+.038,.166,z,m);
    for(let i=1;i<5;i++)B(l+i*w/5-.012,.081,z,l+i*w/5+.012,.158,h,m);
    B(l,.067,z+.145,r,.158,z+.171,m);
    for(const j of pair){
      const x=c+j*w*.255;
      B(x-.012,.077,s,x+.012,.158,z,m);
      for(const f of [.27,.512,.761])B(x-w*.226,.082,s+f*(z-s)-.01,x+w*.226,.162,s+f*(z-s)+.01,m);
      B(c+j*.057-.014,.04,s+.56,c+j*.057+.014,.134,s+.689,brass);
    }
  }else if(style==='vertical'){
    for(let i=0;i<11;i++){
      const x=l+.053+i*(w-.107)/11;
      B(x,.216,s+.057,x+(w-.112)/12,.281,h-.049,i%3?mahogany:shutter);
    }
  }else{
    B(l,.047,div-.035,r,.183,div+.04,m);
    B(l+.033,.04,div-.024,r-.033,.056,div-.004,cream);
    if(style==='hopper')B(c-.028,.046,s,c+.028,.166,div,m);
  }
  if(drop){
    const t=h-drop*(h-s);
    B(l+.067,.225,t,r-.067,.261,h-.031,index%2?curtain:blind);
    B(l+.054,.207,t-.016,r-.051,.251,t+.019,ivory);
    for(let z=t+.049;z<h-.05;z+=.086)panel(l+.063,r-.063,.218,z,z+.007,cream);
  }else if(style!=='vertical'){
    for(const i of pair)for(let j=0;j<5;j++){
      const x=c+i*(w*.5-.062-j*.031);
      B(x-.019,.327+j%2*.031,s+.043,x+.019,.446,h-.046,j%3?curtain:cream);
    }
  }
  B(l+.055,.431,s+.026,r-.055,.869,s+.099,walnut);
  if(index%3===1){
    for(let j=0;j<4;j++){
      const x=l+.134+j*.087;
      B(x,.483,s+.096,x+.078,.738,s+.249+(j%3)*.063,[rust,oak,umber,warm][j]);
    }
  }else if(index%3===2){
    bar(c+.076,.53,s+.097,.149,.079,mahogany);
    bar(c+.076,.53,s+.235,.15,.066,warmLight,8,.115);
  }
}
function flatRow(w,z,t,s,h,m,join,openings){
  panel(0,w,0,z,s,m);panel(0,w,0,h,t,m);
  let x=0;
  for(const [centre,width,style,drop,index]of openings){
    const l=centre-width*.5,r=centre+width*.5;
    panel(x,l,0,s,h,m);
    sash(l,r,s,h,join,style,drop,index);
    x=r;
  }
  panel(x,w,0,s,h,m);
}
// The 424 and 416 projecting signs mark the edges of the 422 parcel.
// The 370 sign uses the application dimensions and the Kenzo photograph.
function projecting(no,w){
  const cobs=no===370,coffee=no===424,green=colour(0x436044,.36);
  const x=cobs?.105:w-.122,y=cobs?-.936:coffee?-.682:-.824,z=cobs?3.93:coffee?3.318:3.117;
  const r=cobs?.457:coffee?.361:.326,h=cobs?.762:coffee?.254:.326;
  const claret=colour(0x772637,.42);
  for(const j of pair){
    const t=z+j*h*.692;
    B(x-.047,y+.11,t-.024,x+.047,.036,t+.024,metal);
    B(x-.071,-.065,t-.065,x+.071,.049,t+.063,cast);
  }
  if(cobs||coffee)B(x-.061,y-r,z-h,x+.061,y+r,z+h,cobs?claret:metal);
  else rod(v(x-.058,y,z),v(x+.058,y,z),r,cast,24);
  for(const j of pair)place(v(x,y,z),Y.scale(j),()=>{
    if(cobs){
      frame(-r,r,-.073,-h,h,.028,mahogany,.022);
      for(let i=0;i<4;i++)type('COBS'[i],0,-.086,.572-i*.244,.181,.216,bone,3,.012);
      type('BREAD',0,-.089,-.426,.644,.171,chalk,3,.011);
      for(let i=0;i<7;i++){
        const u=i*.027-.142;
        rod(v(u,-.084,-.606),v(u-.047,-.084,-.567),.009,bone,4);
      }
      rod(v(-.271,-.084,-.614),v(.239,-.084,-.591),.008,bone,4);
    }else if(coffee){
      panel(-r+.019,r-.019,-.07,-h+.019,h-.019,ivory);
      type('CỘNG',0,-.083,.051,.551,.184,green,1,.013);
      B(-.282,-.086,-.12,.282,-.073,-.062,claret);
      B(-.282,-.089,-.148,.282,-.072,-.137,claret);
    }else{
      loop(0,-.069,0,.309,.021,green,24);
      for(const [i,line]of ['PIZZA','IOLO'].entries())type(line,0,-.081,.067-i*.135,.443,.109,bone,0,.018,metal,.151);
    }
  });
}
// Shared roof datum in the 2018 Houssmax photograph. The pressed metal
// changes colour at each shop, but the upper row of brick continues.
const dusk=colour(0x504241,.0215),chalkBrick=colour(0xd6ccb9,.0215),
  weather=colour(0x775848,.0215),sandJoint=colour(0x997761,.0214),
  redJoint=colour(0xa07969,.0214),smoke=colour(0x35333a,.417),
  deepRed=colour(0x794c41,.0218),burnished=colour(0x9d6450,.411),
  seam=colour(0xb89677,.42),slateBlue=colour(0x25394a,.431),
  bayStone=colour(0xc6bfae,.38),putty=colour(0xe2ddcd,.388),
  greyOlive=colour(0x847451,.416),board=colour(0xccbda8,.0218);

function courses(a,b,z,t,m){
  if(a>=b||z>=t)return;
  B(a,0,z,b,.166,t,m);
  const joint=m===dusk?weather:m.col===0x8d513a?redJoint:sandJoint;
  for(let j=Math.ceil(z/.081);j*.081+.009<t;j++){
    const low=j*.081;
    panel(a,b,-.0018,low,low+.004,joint);
    for(let i=Math.ceil(a/.212+(j%2)*.5);;i++){
      const x=i*.212-(j%2)*.106;
      if(x+.007>b)break;
      panel(x,x+.005,-.0026,low+.004,Math.min(low+.081,t),joint);
      const id=(i*17+j*5)%47;
      if((id===4||id===21)&&x+.211<b&&low+.08<=t)
        panel(x+.006,x+.211,-.0034,low+.005,low+.079,id===4?joint:weather);
    }
  }
}
function rowEave(no,w,h){
  const hood=no===430?slateBlue:no===424?greyOlive:no===422?cocoa:deepRed;
  const under=no===430?smoke:no===424?seam:umber,end=no===430?.594:.511,base=h-.714;
  courses(0,w,base,h,dusk);
  B(0,-.064,h-.321,w,.241,h-.268,weather);
  B(0,-.092,h-.151,w,.249,h-.063,dusk);
  B(0,-.117,h-.058,w,.252,h+.041,lead);
  const count=Math.round(w/.162);
  for(let i=0;i<count;i++){
    const a=i*w/count;
    B(a+.009,-.079,h-.256,a+.113,.032,h-.13,dusk);
    B(a+.017,-.084,h-.251,a+.109,-.022,h-.234,weather);
  }
  B(0,-end,base-.036,w,.218,base+.108,hood);
  B(0,-end-.031,base+.063,w,.164,base+.107,under);
  B(0,-end+.062,base-.091,w,.183,base-.031,under);
  // The 430 underside has exposed brackets, with a ribbed soffit next door.
  if(no===430){
    for(let i=0;i<9;i++){
      const x=w*(i+.5)/9;
      B(x-.042,-.491,base-.188,x+.043,.032,base-.048,slateBlue);
      B(x-.047,-.524,base-.18,x+.049,-.421,base-.149,putty);
      rod(v(x,-.016,base-.329),v(x,-.348,base-.143),.032,slateBlue,5);
    }
  }else{
    for(let x=.035;x<w-.046;x+=.084)B(x,-end+.069,base-.111,x+.042,.009,base-.065,hood);
    for(const sign of pair){
      const x=sign<0?.142:w-.143;
      B(x-.041,-end+.082,base-.189,x+.057,.065,base-.05,under);
      B(x-.076,-end+.065,base-.218,x+.072,-.326,base-.14,hood);
    }
  }
}
function brickRow(w,z,t,s,h,m,join,openings){
  courses(0,w,z,s,m);courses(0,w,h,t,m);
  let a=0;
  for(const [x,width,style,drop,index]of openings){
    const l=x-width/2,r=x+width/2;
    courses(a,l,s,h,m);
    sash(l,r,s,h,join,style,drop,index);
    a=r;
  }
  courses(a,w,s,h,m);
}
function cable(x,y,z,t,m){
  bar(x,y,z,t-z,.012,m,6);
  for(let u=z+.227;u<t-.09;u+=.743){
    B(x-.031,y-.015,u,x+.029,.026,u+.029,cast);
    disc(x,y-.017,u+.014,.007,zinc,7);
  }
}
function juxtaWindows(w,z,h,m){
  const middle=6.682,base=h-.714,centres=[w*.344,w*.663];
  const left=centres[0]-.694,right=centres[1]+.695;
  for(const [j,[a,s,t,u]]of [[z,4.274,6.184,middle],[middle,7.093,9.063,base]].entries()){
    brickRow(w,a,u,s,t,m,ivory,centres.map((x,i)=>[x,1.114,'double',[[.25,.484],[.451,.445]][j][i],2*j+i]));
    B(left,-.169,s-.139,right,.269,s+.004,ashlar);
    B(left+.011,-.186,s-.046,right-.027,.236,s+.008,sand);
    B(left+.021,-.089,t-.009,right-.027,.235,t+.229,sand);
    B(left+.028,-.102,t+.192,right-.021,.242,t+.237,ashlar);
    for(const [i,x]of centres.entries()){
      for(const sign of pair){
        const u=x+.628*sign;
        B(u-.045,-.022,s+.027,u+.047,.18,t,ivory);
        for(let k=0;k<3;k++){
          const f=s+.373+k*.501;
          const offset=u+sign*.071;
          B(offset-.134,-.044,f,offset+.134,.125,f+.114,sand);
          B(offset-.131,-.049,f+.091,offset+.126,.082,f+.12,ashlar);
        }
      }
      if(j===0){
        // Two painted patches below the old stone sill survive in the
        // current shop photo. Stop them at the bottom of the masonry.
        for(let q=0;q<3;q++){
          const a=z+.018+q*.081,d=.382+(q===0?.061:0);
          panel(x-d,x+d,-.008,a,a+.076,chalkBrick);
        }
      }
      if(j===1){
        // Ground-glass appearance in the archival photo, retained as a
        // fine screen behind the outer glazing rather than a solid panel.
        for(let k=0;k<12;k++){
          const low=s+.122+k*.067;
          panel(x-.46,x+.462,.211,low,low+.013,blind);
        }
      }
    }
  }
  cable(.228,-.049,z+.104,6.017,cast);
  B(.341,-.181,6.008,.553,.027,6.282,putty);
  B(.334,-.193,6.014,.56,-.115,6.05,ash);
  rod(v(.224,-.051,6.002),v(.442,-.043,6.091),.014,lead,6);
  rowEave(430,w,h);
}
function piyaWindows(w,z,h,m){
  const t=z+2.697,base=h-.714;
  brickRow(w,z,t,z+.235,t-.383,m,sienna,[
    [w*.368,1.032,'hopper',.718,1],[w*.651,1.037,'hopper',.707,2]
  ]);
  brickRow(w,t,base,7.035,9.018,m,mahogany,[
    [w*.368,1.031,'hopper',.276,4],[w*.651,1.033,'hopper',.421,5]
  ]);
  const l=w*.368-.644,r=w*.651+.638;
  for(const [a,b]of [[.015,l],[r,w-.016]])B(a,-.048,z+.074,b,.039,z+.164,cocoa);
  for(const [s,head]of [[z+.235,t-.383],[7.035,9.018]]){
    sill(l,r,s,ashlar);
    B(l,-.041,head-.006,r,.071,head+.244,sand);
    B(l+.032,-.047,head+.229,r-.024,.131,head+.27,ashlar);
    for(const x of [w*.368,w*.651])for(const sign of pair){
      const u=x+sign*.566;
      for(let j=0;j<22;j++){
        const low=s+j*(head-s)/22;
        B(u-.05,-.008,low,u+.05,.054,low+(head-s)/22-.004,j%5===3?ashlar:j%2?cocoa:cherry);
        if(j===4||j===10||j===16)B(u+.071*sign-.094,-.027,low,u+.071*sign+.094,.056,low+.092,sand);
      }
    }
  }
  for(const x of [.673,1.137,w-.681]){
    B(x-.048,-.103,z+.691,x+.047,.038,z+.788,cast);
    B(x-.026,-.112,z+.704,x+.026,-.085,z+.752,brass);
  }
  cable(.369,-.048,z+.011,5.697,cast);
  rod(v(.37,-.047,5.684),v(.472,-.059,5.836),.011,cast,6);
  B(.425,-.1,5.78,.53,.063,5.921,cast);
  rowEave(422,w,h);
}
function satellite(x,z,dir){
  const centre=v(x,-.417,z),normal=v(dir*.392,-.79,.47).unit();
  const axis=normal.cross(Z).unit(),up=normal.cross(axis).unit();
  const ring=(i,d)=>centre.add(axis.scale(Math.cos(i*Math.PI/10)*.269*d))
    .add(up.scale(Math.sin(i*Math.PI/10)*.296*d)).add(normal.scale(d*d*.061));
  for(let j=0;j<20;j++){
    const a=ring(j,.51),b=ring(j+1,.51),c=ring(j+1,1),d=ring(j,1);
    tri(centre,a,b,ash);tri(centre,b,a,zinc);
    quad(a,d,c,b,putty);quad(a,b,c,d,zinc);
    rod(d,c,.009,silver,5);
  }
  const mount=centre.sub(normal.scale(.067)),feed=centre.add(normal.scale(.319)).sub(up.scale(.103));
  B(x-.081,-.062,z-.584,x+.083,.047,z-.205,cast);
  for(const u of [z-.534,z-.258]){
    rod(v(x,-.051,u),mount,.024,lead,6);
    for(const dx of [-.051,.051])disc(x+dx,-.069,u,.014,silver,6);
  }
  rod(centre,ring(15,.913),.018,lead,5);
  rod(ring(15,.904),feed,.017,zinc,6);
  rod(feed.sub(normal.scale(.046)),feed.add(normal.scale(.038)),.043,cast,7);
  rod(feed.add(normal.scale(.031)),feed.add(normal.scale(.066)),.051,putty,7);
  rod(mount,centre,.059,lead,9);
  for(let j=0;j<6;j++){
    const point=k=>v(x-.061*dir*Math.sin(k*.548),-.047-.35*k/6,z-.628+.616*(k/6)**2);
    rod(point(j),point(j+1),.007,ebony,4);
  }
  if(z>5.25)cable(x,-.043,3.93,z-.591,lead);
}
function skirt(length,z,s,coffee,upper){
  const body=coffee?board:deepRed,frame=coffee?bayStone:burnished;
  B(0,0,z,length,.11,s,body);
  const n=Math.max(2,Math.round(length/(coffee?.166:.198)));
  for(let j=0;j<n;j++){
    const a=j*length/n,b=(j+1)*length/n;
    B(a+.006,-.017,z+.051,b-.005,.044,s-.062,coffee?bayStone:j%3?deepRed:sienna);
    if(!coffee){
      B(a+.012,-.022,z+.055,a+.026,.019,s-.061,burnished);
      disc(a+.039,-.024,z+.107,.008,copper,5);
    }
  }
  B(0,-.034,z,length,.131,z+.057,frame);
  B(0,-.046,s-.071,length,.166,s+.032,frame);
  B(0,-.064,s-.016,length,.092,s+.023,coffee?putty:copper);
  if(upper)B(0,-.059,z+.015,length,.045,z+.038,coffee?ashlar:mahogany);
}
function sideLight(d,s,t,coffee,k,index){
  const join=coffee?putty:burnished,edge=coffee?bayStone:deepRed;
  const width=d-.109,cut=s+(t-s)*(index===1?.449:.476);
  panel(.051,d-.052,.061,s+.018,t-.047,pane);
  frame(.017,d-.016,.006,s,t,.054,join,.119);
  frame(.052,d-.052,.036,s+.036,t-.038,.024,edge,.095);
  for(const x of [.003,d-.062]){
    B(x,-.029,s-.048,x+.067,.173,t+.039,edge);
    B(x+.014,-.043,s-.042,x+.047,.118,t+.019,join);
  }
  B(.05,-.011,cut-.027,d-.049,.128,cut+.03,join);
  B(.066,-.014,cut+.012,d-.077,.106,cut+.021,coffee?ivory:copper);
  const drop=(coffee?[[.747,.832,.381],[.116,.159,.074]]:[[.529,.337,.426],[.364,.188,.286]])[k][index];
  B(.069,.149,t-drop,d-.069,.181,t-.031,coffee?blind:curtain);
  B(.065,.144,t-drop-.027,d-.063,.192,t-drop+.008,join);
  for(let z=t-drop+.024;z<t-.054;z+=.056)panel(.071,d-.072,.146,z,z+.007,coffee?board:cream);
  bar(.067+width*.827,.198,t-drop-.247,drop+.211,.005,join,4);
  if(index===1){
    for(const u of [d*.292,d*.708])B(u-.035,.033,cut-.039,u+.042,.071,cut+.033,edge);
    B(.084,.147,s+.032,d-.077,.323,s+.072,edge);
  }
}
function cant(w,z,h,m,coffee){
  // Both tiers occupy one continuous cant, without the false flat upper
  // opening from the earlier model. One light per face, divided horizontally.
  const x=w*(coffee?.511:.469),half=coffee?1.337:1.396;
  const flank=coffee?.587:.621,depth=coffee?.611:.541;
  const l=x-half,r=x+half,base=h-.714;
  const pts=[[l,0],[l+flank,-depth],[r-flank,-depth],[r,0]];
  const frame=coffee?bayStone:deepRed,top=base-.172;
  courses(0,l,z,base,m);courses(r,w,z,base,m);
  for(let k=0;k<2;k++){
    const a=k?6.484:z,s=k?7.249:coffee?4.361:4.287,t=k?top:6.395;
    for(let i=0;i<3;i++)span(pts[i],pts[i+1],d=>{
      skirt(d,a,s,coffee,k);
      sideLight(d,s,t,coffee,k,i);
      B(0,-.041,t-.061,d,.175,t+.095,frame);
      B(0,-.067,t+.037,d,.153,t+.081,coffee?putty:burnished);
      if(k){
        B(0,-.091,t+.084,d,.263,base+.018,frame);
        B(0,-.116,t+.119,d,.148,base-.022,coffee?greyOlive:mahogany);
      }
    });
    B(l,.011,a,r,2.338,a+.07,coffee?board:terracotta);
    B(l,.096,t-.111,r,2.418,t-.062,cream);
    B(l,2.299,a,r,2.378,t,shade[coffee?2:k]);
    for(const u of [l,r-.067])B(u,.018,a,u+.069,2.347,t,plaster);
    const p=i=>v(...pts[i],a+.062),q=i=>v(...pts[i],t-.068);
    quad(p(0),p(1),p(2),p(3),frame);
    quad(q(3),q(2),q(1),q(0),cream);
    B(x-.628,-.113,s-.066,x+.657,.249,s-.019,oak);
    B(x-.776,.919,s-.053,x+.713,1.592,s+.018,mahogany);
    for(const dx of [-.664,.583])for(const y of [.941,1.462])
      B(x+dx,y,a+.053,x+dx+.054,y+.059,s-.043,cast);
    for(let j=0;j<5;j++){
      const t=x-.475+j*.091;
      B(t,-.018,s-.019,t+.085,.155,s+.131+(j%3)*.039,[umber,sand,cherry,ivory,cocoa][j]);
    }
    if(k&&coffee){
      const c=v(x+.114,.442,t-.277);
      bar(c.x,c.y,c.z,.214,.017,lead);
      bar(c.x,c.y,c.z-.053,.054,.093,cast);
      for(let j=0;j<4;j++){
        const d=v(Math.cos(j*Math.PI*.5+.625),Math.sin(j*Math.PI*.5+.625)),axis=Z.cross(d);
        quad(c.add(d.scale(.038)),c.add(d.scale(.451)),c.add(d.scale(.468)).add(axis.scale(.113)),c.add(axis.scale(.061)),walnut);
        quad(c.add(axis.scale(.061)),c.add(d.scale(.468)).add(axis.scale(.113)),c.add(d.scale(.451)),c.add(d.scale(.038)),mahogany);
      }
    }else{
      bar(x+.273,1.159,s+.024,.283,.021,brass);
      bar(x+.273,1.159,s+.273,.188,.128,k?ivory:curtain,8,.087);
    }
  }
  const p=(i,z)=>v(...pts[i],z);
  quad(p(3,z),p(2,z),p(1,z),p(0,z),frame);
  quad(p(0,base),p(1,base),p(2,base),p(3,base),lead);
  rowEave(coffee?424:416,w,h);
  if(coffee)satellite(l-.234,7.677,-1);
  else{
    satellite(r+.518,4.621,1);
    for(const u of [4.876,5.845,7.119,8.521])B(r+.241,-.064,u,r+.302,.011,u+.068,cast);
  }
}
// West of the glass entrance to 362, the dark jamb bands interlock with
// the field brick. The 2007 sign drawing identifies both east tenancies.
function terrace(no,w,z,h,m){
  const cobs=no===370,t=z+3.055,join=cobs?ivory:umber;
  const axes=[w*.185,w*.501,w*.814],width=cobs?1.038:1.102;
  const rows=[cobs?'french':'double',cobs?'french':'vertical',cobs?'french':'hopper'];
  flatRow(w,z,t,z+.186,t-.901,m,join,axes.map((x,i)=>[x,width,rows[i],0,i]));
  flatRow(w,t,h,t+.329,h-.839,m,join,axes.map((x,i)=>[
    x,width-.013,cobs?'hopper':i===1?'vertical':'double',cobs?.678+i*.034:i?.109:.619,i+3
  ]));
  for(const [s,u]of [[z+.186,t-.901],[t+.329,h-.839]]){
    for(const x of axes){
      sill(x-width*.5-.064,x+width*.5+.064,s,rust);
      B(x-width*.5-.118,-.047,u,x+width*.5+.118,.089,u+.154,cocoa);
      for(const j of pair){
        const d=x+j*(width*.5+.065);
        B(d-.069,-.046,s,d+.069,.052,u,cocoa);
        for(let k=0;k<10;k++){
          const a=d+j*.103;
          B(a-.064,-.054,s+.04+k*.195,a+.064,.026,s+.118+k*.195,k%3?burnt:cocoa);
        }
      }
    }
  }
  for(const x of [.121,w-.128])B(x-.062,-.066,z,x+.055,.024,h-.312,cocoa);
  for(const p of [z+.06,t-.772,t+.174,h-.779])B(.018,-.032,p,w-.017,.069,p+.036,burnt);
  B(.01,-.222,h-.466,w-.011,.212,h-.363,umber);
  B(0,-.384,h-.362,w,.172,h-.206,ash);
  B(0,-.417,h-.304,w,.089,h-.218,metal);
  for(let i=0;i<3;i++){
    const x=w*(i+.478)/3;
    B(x-.076,-.254,h-.821,x+.075,.013,h-.351,cream);
    B(x-.085,-.354,h-.483,x+.086,.035,h-.349,ivory);
    rod(v(x,-.073,h-.893),v(x,-.337,h-.487),.062,cream,4);
  }
  const p=x=>v(x,-.389,h-.217),q=x=>v(x,.091,h+.213);
  quad(p(0),p(w),q(w),q(0),rust);
  for(let x=.042;x<w-.034;x+=.149)rod(p(x),q(x),.023,mahogany,5);
  B(.009,.013,h-.124,w-.01,.19,h+.234,lead);
}
export function piyaUpper(no,w,z,h,m){
  if(no===416||no===424||no===370)projecting(no,w);
  if(no===430)juxtaWindows(w,z,h,m);
  else if(no===422)piyaWindows(w,z,h,m);
  else if(no===416||no===424)cant(w,z,h,m,no===424);
  else if(no===366||no===370)terrace(no,w,z,h,m);
}

const coal=colour(0x24252a,.367),canvas=colour(0x302e31,.0219),fold=colour(0x3d393c,.0218),
  chalk=colour(0xf4eee4,.0219),edge=colour(0xbebbbc,.38),silver=colour(0xc8cac8,.611),
  amber=colour(0xf2ca67,.39),gold=colour(0xdba83c,.628),gem=colour(0x19868a,.51),
  redGlass=colour(0xaa2948,.53),jade=colour(0x18453f,.0219),velvet=colour(0x322839,.0219),
  floor=colour(0x786151,.0218),tile=colour(0x8a5141,.0214),clay=colour(0xa56554,.0214);
const fabrics=[0x8b253b,0x264f5d,0x594679,0x963655,0x256a61,0xc39039,0x7f4940,0xad6d79]
  .map(c=>colour(c,.0219));

// Silk lengths caught over a thin rail. Creases continue through the hems
// and the narrow embroidered border follows the actual pleated surface.
function silk(x,y,z,w,h,m,n){
  const at=(u,t,d=0)=>{
    const a=u*5.6*Math.PI+n*.327,f=Math.sin(a)*.024+Math.cos(2.3*a)*.012;
    return v(x+w*(u-.5)*(.8+(1-t)*.194)+.029*Math.sin(n)*(1-t),
      y+f*(1.31-.414*t)-.058*Math.sin(t*Math.PI)+d,z+h*t+.019*Math.sin(a)*(1-t));
  };
  for(let i=0;i<15;i++){
    const l=i/15,r=(i+1)/15;
    for(const [s,t]of [[0,.26],[.26,.64],[.64,.93],[.93,1]]){
      const p=at(l,s),q=at(r,s),a=at(r,t),b=at(l,t);
      quad(p,q,a,b,m);quad(b,a,q,p,m);
    }
    for(const [a,b]of [[.022,.039],[.049,.089],[.928,.944]])
      quad(at(l,a,-.006),at(r,a,-.006),at(r,b,-.006),at(l,b,-.006),n%3?amber:cream);
  }
  for(let i=0;i<12;i++){
    const u=.132+(i%3)*.365,t=.172+Math.floor(i/3)*.191;
    const a=at(u,t-.026,-.013),b=at(u+.049,t,-.015),c=at(u,t+.026,-.013),d=at(u-.049,t,-.015);
    quad(a,b,c,d,i%2?amber:bone);
  }
  for(const u of [.123,.872])rod(at(u,.979),v(x+(u-.5)*w*.789,y,z+h+.083),.012,brass,5);
}
function necklace(x,y,z,w,accent){
  // Freestanding velvet pads with a looped chain, pendant and pair of studs.
  B(x-w*.54,y-.032,z,x+w*.54,y+.212,z+.036,walnut);
  const p=v(x-w*.5,y,z+.031),q=v(x+w*.5,y,z+.031),d=v(0,.082,w*.937);
  quad(p,q,q.add(d),p.add(d),velvet);
  quad(p.add(d),q.add(d),q,p,velvet);
  const on=(a,b)=>v(x+a*w,y+.082*b-.013,z+.031+w*.937*b);
  const part=i=>on((i-9)*.039,.262+.592*((i-9)/9)**2);
  for(let i=0;i<18;i++){
    const a=part(i),b=part(i+1);
    rod(a,b,.0048,gold,4);
    if(i%3===1)disc(a.x,a.y-.007,a.z,.008,i%2?accent:amber,7);
  }
  const pt=part(9);
  disc(x,pt.y-.009,pt.z-.024,.031,amber,12,1.261);
  disc(x,pt.y-.013,pt.z-.024,.019,accent,9,1.156);
  for(const s of pair){
    const a=on(s*.101,.76);
    disc(a.x,a.y-.009,a.z,.018,gold,8);
    disc(a.x,a.y-.013,a.z,.01,accent,7);
    rod(on(s*.499,.965),v(x+s*.497*w,y+.157,z+.022),.012,walnut,5);
  }
}
function jewellery(){
  B(.182,.131,.231,3.102,.975,.494,coal);
  B(.19,.144,.492,3.082,.986,.543,cream);
  for(const [l,r,s]of [[.243,1.224,.572],[1.32,2.079,.635],[2.16,3.064,.548]]){
    B(l,.222,.515,r,.891,s,walnut);
    B(l+.016,.229,s-.017,r-.018,.864,s+.009,velvet);
  }
  for(const [i,x]of [.433,.838,1.181,1.598,1.913,2.342,2.788].entries()){
    const h=i<3?.581:i<5?.642:.559;
    necklace(x,.344+(i%2)*.126,h,(i%2?.298:.332),i%3?gem:redGlass);
  }
  for(let j=0;j<4;j++){
    const x=.308+.817*j;
    B(x,.201,.492,x+.207,.247,.535,chalk);
    B(x+.028,.196,.508,x+.172,.212,.515,ink);
  }
  for(let j=0;j<3;j++){
    const x=.619+j*1.086;
    rod(v(x-.216,.638,.916),v(x+.217,.638,.916),.041,velvet,9);
    bar(x,.646,.59,.329,.022,brass,6);
    for(let i=0;i<11;i++){
      const u=x-.186+i*.036;
      rod(v(u,.638,.916),v(u+.027,.638,.916),.054,i%3?gold:silver,9);
    }
  }
}
const ink=colour(0x242327,.33);
function interior(w){
  B(.037,.07,.078,w-.047,6.821,.181,floor);
  for(let j=0;j<21;j++){
    const d=.121+j*.311;
    B(.044,d,.171,w-.068,d+.297,.193,j%4?oak:floor);
  }
  B(.028,.047,.18,.152,6.711,2.862,plaster);
  B(w-.116,.069,.185,w-.023,6.712,2.849,plaster);
  B(.041,6.593,.182,w-.023,6.722,2.829,shutter);
  B(0,.067,2.747,w,6.713,2.89,warm);
  // The oblique photograph shows the lit jewellery shelf below patterned
  // fabrics. Rack depth and the back counter are estimated.
  jewellery();
  rod(v(.174,1.138,2.199),v(3.004,1.138,2.199),.022,brass,8);
  for(const x of [.29,2.893])bar(x,1.138,.207,2.039,.029,mahogany);
  for(let j=0;j<6;j++){
    const h=1.187+.113*Math.sin(j+2);
    silk(.405+j*.464,1.084+.035*(j%2),2.119-h,.498,h,fabrics[[1,0,4,3,2,7][j]],j);
  }
  // A second, higher rail carries contrasting lengths of folded material.
  for(let j=0;j<13;j++){
    const x=4.412-.052*(j%3),y=1.55+j*.154;
    B(x+.048,y,.517,x+.229,y+.131,1.945-(j%3)*.051,fabrics[(j+3)%8]);
    B(x+.039,y,.611,x+.073,y+.126,.638,gold);
    B(x+.052,y,.653,x+.083,y+.125,.687,cream);
    bar(x+.167,y+.061,1.352,.745,.019,brass,5);
  }
  rod(v(4.572,1.481,2.089),v(4.572,3.609,2.089),.03,umber,7);
  for(const [a,b,y,n]of [[.177,2.806,3.599,5],[.23,4.839,6.017,9]]){
    const step=(b-a)/n;
    B(a,y,.257,b,y+.499,2.447,mahogany);
    for(let i=0;i<n;i++){
      const x=a+i*step;
      for(let j=0;j<4;j++){
        const u=.363+j*.521;
        B(x+.023,y-.079,u,x+step-.019,y+.013,u+.437,umber);
        for(let k=0;k<4;k++){
          const l=x+.061+Math.sin(i+j*3+k)*.017,h=u+.039+k*.086;
          B(l,y-.211,h,l+step-.119,y-.028,h+.077,fabrics[(k+j*3+i)%8]);
          B(l+.039,y-.222,h+.01,l+.054,y-.203,h+.067,amber);
        }
      }
      B(x-.027,y-.176,.304,x+.03,y+.167,2.493,walnut);
    }
    B(a-.046,y-.195,2.459,b+.046,y+.221,2.534,walnut);
  }
  B(2.258,4.146,.193,4.577,4.914,1.001,mahogany);
  B(2.203,4.112,.983,4.619,4.983,1.082,ashlar);
  register(3.768,4.267,1.08);
  for(const y of [.489,1.739,3.343,5.583]){
    B(.231,y-.022,2.68,w-.25,y+.029,2.749,metal);
    for(const x of [.533,1.842,2.929,4.376]){
      bar(x,y,2.531,.171,.071,cast,7);
      bar(x,y,2.509,.031,.063,warmLight,8);
    }
  }
  emitter(v(1.684,.945,2.42),3.46,5.6,0xffd1a1,2);
  emitter(v(3.398,4.693,2.447),3.75,3.16,0xffdfa8,2);
}
function entrance(w){
  // Straight glass shop window with a glazed return into the tiled recess.
  B(0,-.067,.141,.175,.258,2.914,ivory);
  B(w-.138,-.052,.128,w,.267,2.937,cream);
  B(.164,-.029,.149,3.166,.185,.396,coal);
  B(.166,-.047,.369,3.163,.182,.423,metal);
  B(3.112,.072,.18,3.198,.918,.414,metal);
  panel(.171,3.142,.066,.405,2.674,clear);
  frame(.156,3.161,-.007,.386,2.631,.044,cast,.094);
  B(3.088,.003,.405,3.174,.118,2.724,mahogany);
  B(.176,.006,2.618,3.163,.133,2.823,ebony);
  quad(v(3.155,.072,.402),v(3.155,.925,.402),v(3.155,.925,2.641),v(3.155,.072,2.641),clear);
  B(3.102,.083,2.622,3.197,.921,2.739,metal);
  type('BOUTIQUE & JEWELLERY',1.623,.042,2.413,2.434,.126,lemon,1,.008);
  place(v(3.172,.503),Y,()=>{
    type('PIYA’S',0,-.013,2.327,.476,.097,amber,0,.007);
    type('BOUTIQUE',0,-.014,2.212,.676,.081,amber,0,.007);
  });
  // The entry threshold is set back by the existing surveyed shop depth.
  const a=3.294,b=4.421,d=.824;
  B(3.159,-.066,.145,w-.129,.919,.201,tile);
  for(let j=0;j<4;j++)for(let i=0;i<7;i++){
    const x=3.184+i*.252,y=-.048+j*.233;
    B(x,y,.19,x+.242,y+.222,.208,(i+j)%4?clay:tile);
  }
  B(3.156,d,.196,a,d+.164,2.74,mahogany);
  B(b,d,.197,w-.123,d+.161,2.744,mahogany);
  frame(a,b,d-.065,.209,2.44,.078,umber,.139);
  panel(a+.067,b-.065,d,.276,2.387,clear);
  B(a,d-.08,.25,b,d+.011,.382,cast);
  B(a,d-.066,2.421,b,d+.103,2.746,cherry);
  type('422',(a+b)*.5,d-.087,2.577,.391,.139,brass,0,.016);
  for(const h of [.978,1.486])rod(v(a+.139,d-.158,h),v(a+.139,d,h),.02,brass,7);
  bar(a+.139,d-.154,.969,.528,.027,brass,8);
  for(let i=0;i<17;i++){
    const z=.218+i*.147;
    B(w-.198,.046,z,w-.105,d+.131,z+.138,i%3?mahogany:cherry);
  }
  for(const y of [.266,.613])bar(4.134,y,2.688,.053,.079,warmLight,9);
}
function valance(w,z){
  const a=.141,b=w-.124,y=-.917;
  const p=x=>v(x,-.089,z),q=x=>v(x,y,z-.286);
  quad(q(a),q(b),p(b),p(a),canvas);quad(p(a),p(b),q(b),q(a),canvas);
  rod(q(a),q(b),.026,lead,6);rod(p(a),p(b),.043,coal,7);
  B(a,y-.024,z-.387,b,y+.022,z-.293,canvas);
  const n=19,d=(b-a)/n;
  for(let i=0;i<n;i++){
    const x=a+i*d;
    const point=j=>v(x+d*j/6,y-.023,z-.376-.073*Math.sin(Math.PI*j/6));
    for(let j=0;j<6;j++){
      const l=point(j),r=point(j+1),t=v(r.x,y-.023,z-.35),s=v(l.x,y-.023,z-.35);
      quad(l,r,t,s,canvas);quad(s,t,r,l,canvas);
      rod(l,r,.005,fold,4);
    }
  }
  for(const x of [a+.054,b-.064]){
    rod(v(x,.037,z-.861),v(x,y+.022,z-.281),.018,edge,6);
    rod(p(x),q(x),.019,edge,6);
    B(x-.047,-.048,z-.936,x+.052,.036,z-.789,metal);
  }
}
export function piyaFront(w,z){
  interior(w);entrance(w);
  const bottom=z-1.082;
  B(0,-.077,bottom-.068,w,.581,z+.009,ebony);
  for(const [a,b]of [[.038,w*.525-.006],[w*.525+.007,w-.039]]){
    B(a,-.153,bottom,b,.041,z-.028,coal);
    for(const t of [bottom+.038,z-.107])B(a,-.164,t,b,-.137,t+.059,chalk);
  }
  // Narrow white rules, cream serif letters and a small date at lower right.
  type('PIYA’S BOUTIQUE',w*.503,-.177,bottom+.604,w*.899,.487,chalk,4,.031,edge,0,.014);
  type('SINCE 1971',w-.694,-.178,bottom+.208,1.044,.116,bone,1,.017);
  valance(w,bottom-.042);
}
