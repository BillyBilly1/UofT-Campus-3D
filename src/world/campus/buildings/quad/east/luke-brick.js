// 1889 Romanesque shops and the 1912 twin-bay building. The three arches
// have different openings: two single lights, one broad divided light,
// and two single lights again. ERA figures 7, 8 and Historic Yonge 122–123.
import { B,M,v,X,Y,Z,quad,rod,panel,face,tri,place,span,cream,zinc,ash,lead,oak,
  brass,lamp,iron,group,emitter } from '../../axis-north/fabric.js';
import { label,enamel,ivory } from '../../yonge-mid/finishes.js';
import { fronts } from '../../yonge-mid/plan.js';
import { elevation,sash,roomLight } from './assembly.js';
import { studio,slats } from './suites.js';
import { fittedShop,lowerSash,hood,narrow,broad,light,glass,coal,back,brownstone,
  creamBrick } from './st-luke-craft.js';
const pink=new M(0xae514d,.0231),brick=new M(0xa6473a,.0231),soft=new M(0xab685e,.0231);
const dusk=new M(0x6e4536,.0231),end=new M(0x995442,.0231),buff=new M(0x876850,.0231);
const terra=new M(0x833932,.0231),linen=new M(0xb4a58f,.0216),grout=new M(0x57423c,.0216);
const vanilla=new M(0xeee5d2,.332),paint=new M(0x332e2b,.372),cinder=new M(0x211e21,.326);
const onyx=new M(0x1e1c1d,.362),tint=new M(0x8c5f39,.0229),paper=new M(0xdaceba,.389);
const citrus=new M(0xd7a94a,.327),amber=new M(0xf6bd73,1.447),ruby=new M(0xc1211c,.327);
const foam=new M(0xe4c3a0,.354),gold=new M(0xb88948,.376),magenta=new M(0xc65476,.32);
const whiteSash=sash([],vanilla,[.396],[0,.041,.389]),bronzeSash=sash([],paint,[.687],[0,.031,.681]);
const grouped=sash([.5],cinder,[.718],[1,.081,.676]),tall=sash([.329,.673],onyx,[.73]);
function archField(x,r,z,m,skin){
  // The tympanum is a small basket-weave of headers under each arch.
  // Stone at no. 550 runs across both lunettes. Elsewhere it is brick.
  hood(x,r,z,r*.992,skin,.119,.243,19);
  hood(x,r+.241,z,(r+.241)*.986,m,.071,.092,17);
  const p=i=>v(x+r*Math.cos(Math.PI*i/16),-.026,z+r*Math.sin(Math.PI*i/16));
  for(let j=0;j<16;j++)tri(v(x,-.026,z),p(j),p(j+1),m);
  const d=r*.202;
  for(let iy=0;iy<5;iy++)for(let ix=-5;ix<=5;ix++){
    const u=x+ix*d,low=z+.011+iy*d;
    if((u-x)**2+(low+d*.8-z)**2>(r-.024)**2)continue;
    if((ix+iy)%2)for(const t of [0,1])B(u-d*.45,-.071,low+t*d/2,u+d*.45,-.028,low+t*d/2+d*.427,skin);
    else for(const t of [-1,1])B(u+t*d*.257-d*.185,-.061,low,u+t*d*.257+d*.185,-.022,low+d*.913,m);
  }
  B(x-.104,-.144,z+r+.066,x+.117,.093,z+r+.361,skin);
  B(x-.183,-.161,z+r+.294,x+.186,.131,z+r+.417,skin);
}
function pilaster(x,m,h){
  B(x-.115,-.119,4.087,x+.124,.105,h-.138,m);
  for(const z of [7.169,9.923,h-.186]){
    B(x-.168,-.193,z-.273,x+.169,.093,z-.182,m);
    B(x-.181,-.213,z-.174,x+.19,.104,z-.036,m);
    B(x-.217,-.268,z-.074,x+.215,.121,z+.014,m);
  }
  for(const u of [x-.047,x+.041])B(u-.023,-.144,7.277,u+.023,-.024,9.691,m);
}
function roman(w,fit,m,stations,stone,h){
  let prev=0;
  for(const [x,d,frame,upper] of stations){
    const l=x-d/2,r=x+d/2;
    panel(prev,l,0,4.022,h,m);
    panel(l,r,0,4.022,4.563,m);
    lowerSash(fit,x,d,4.563,6.622,frame,brownstone,studio);
    panel(l,r,0,6.622,7.694,m);
    lowerSash(fit,x,d,7.694,9.752,frame,brownstone,upper);
    panel(l,r,0,9.752,h,m);
    B(l-.102,-.126,9.737,r+.119,.127,9.864,paint);
    B(l-.09,-.089,7.486,r+.129,.116,7.607,stone);
    hood(x,d/2+.094,6.609,.139,m,.098,.137,13);
    archField(x,d/2+.141,9.871,m,stone);
    for(const u of [l-.127,r+.127]){
      B(u-.042,-.09,4.526,u+.042,.087,6.672,m);
      B(u-.051,-.117,7.626,u+.048,.075,9.919,m);
      B(u-.089,-.141,9.734,u+.094,.113,9.888,stone);
    }
    prev=r;
  }
  panel(prev,w,0,4.022,h,m);
  B(.015,-.137,4.026,w-.013,.147,4.164,m);
  B(-.031,-.218,4.111,w+.027,.184,4.199,paint);
  B(.003,-.126,7.104,w,.119,7.224,m);
  for(const x of [.18,w-.189])pilaster(x,m,h);
  B(.014,-.044,h-.348,w-.011,.143,h-.218,stone);
  B(-.036,-.127,h-.146,w+.032,.249,h+.047,stone);
  B(-.03,-.16,h+.018,w+.024,.244,h+.117,lead);
}
function goldenPanel(x,z,w){
  B(x-w/2-.117,-.086,z-.097,x+w/2+.109,.058,z+.467,terra);
  B(x-w/2-.047,-.143,z-.042,x+w/2+.047,-.037,z+.396,gold);
  panel(x-w/2,x+w/2,-.146,z,z+.35,grout);
  const at=i=>v(x-w/2+w*i/38,-.163,z+.169+.077*Math.sin(i*Math.PI/5));
  for(let i=1;i<=38;i++)rod(at(i-1),at(i),.018,gold,5);
  for(let i=3;i<38;i+=4){
    const p=at(i);
    for(const a of [1,-1])rod(p,p.add(v(.097,-.007,.083*a)),.034,gold,6,.017);
  }
}
function teaBrand(x,y,z){
  // Four channel letters on the brown cabinet: 茶理宜世.
  const letters=[
    [[.033,.814,.972,.814],[.274,.981,.274,.657],[.735,.974,.735,.666],[.509,.727,.056,.376],
      [.51,.726,.975,.382],[.143,.348,.882,.348],[.513,.552,.513,.021],[.336,.276,.134,.081],[.669,.265,.894,.054]],
    [[.028,.829,.358,.829],[.044,.536,.334,.536],[.184,.815,.184,.223],[.028,.149,.348,.278],
      [.415,.473,.415,.88,.916,.88,.916,.461,.421,.461],[.432,.66,.914,.66],
      [.66,.88,.66,.086],[.366,.292,.928,.292],[.299,.076,.981,.076]],
    [[.421,.99,.561,.859],[.108,.627,.108,.819,.911,.819,.911,.652],[.252,.104,.252,.603,.782,.603,.782,.097],
      [.262,.431,.765,.431],[.262,.273,.766,.273],[.051,.086,.953,.086]],
    [[.028,.669,.979,.669],[.203,.876,.203,.089,.921,.089],[.476,.941,.476,.362,.746,.362,.746,.941]],
  ];
  for(const [i,strokes]of letters.entries())for(const a of strokes){
    const at=j=>v(x+(i-1.947)*.361+a[j]*.296,y,z+.282*a[j+1]);
    for(let j=2;j<a.length;j+=2)rod(at(j-2),at(j),.011,ivory,5);
  }
}
function charlies(f,w){
  fittedShop({...f,paint:'dark'},w,3.113);
  B(.041,-.196,3.071,w-.027,.213,4.023,cinder);
  B(.093,-.242,3.132,w-.082,-.191,3.997,tint);
  rod(v(.804,-.247,3.563),v(.804,-.289,3.563),.389,citrus,24);
  rod(v(.957,-.287,3.638),v(.957,-.304,3.638),.274,cinder,21);
  for(let j=0;j<3;j++){
    const q=v(.61+.088*j,-.319,3.39);
    rod(q,q.add(v(.066,-.002,.239)),.021,cream,6,.036);
  }
  label('CHARLIES TEA',3.113,-.263,3.608,3.162,.284,ivory);
  teaBrand(3.138,-.271,3.206);
  B(w-.918,-.213,2.394,w-.054,.081,2.794,cream);
  label('MILK TEA',w-.493,-.237,2.497,.797,.12,paint);
  B(1.442,.417,.222,w-.287,1.124,1.029,tint);
  B(1.426,.384,1.006,w-.25,1.201,1.087,paper);
  for(const [i,c]of [foam,oak,amber].entries()){
    const x=2.129+i*.288;
    rod(v(x,.696,1.087),v(x,.696,1.291),.059,c,9,.078);
    rod(v(x,.696,1.292),v(x,.696,1.312),.082,vanilla,9);
    rod(v(x,.697,1.306),v(x+.018,.697,1.411),.009,lead,5);
  }
  B(1.574,.74,1.085,1.822,.831,1.469,vanilla);
  for(let j=0;j<3;j++)panel(1.61,1.791,.733,1.153+j*.067,1.171+j*.067,paint);
}
function tonkatsu(f,w){
  fittedShop(f,w,2.939);
  B(.036,-.163,2.936,w-.026,.149,4.028,onyx);
  label('MR',1.264,-.201,3.599,.498,.176,ruby);
  label('TONKATSU',2.727,-.197,3.243,3.465,.394,ivory);
  for(const [u,t]of [[3.717,3.206],[4.014,3.201],[4.314,3.189]])rod(v(u,-.204,t),v(u,-.223,t),.054,gold,8);
  B(w-1.311,-.014,.187,w-.115,.211,2.998,onyx);
  B(w-1.219,-.087,.264,w-.171,.128,2.439,paint);
  B(w-1.086,-.111,1.424,w-.251,-.066,2.153,blackSlate);
  for(let j=0;j<7;j++)panel(w-.968,w-.362,-.121,1.464+j*.088,1.48+j*.088,cream);
  for(const [i,c]of [ruby,citrus,cream].entries()){
    const u=.364+.455*i;
    B(u-.183,.091,1.149,u+.181,.126,1.883,c);
    rod(v(u,.078,1.477),v(u,.048,1.477),.138,foam,12);
    rod(v(u,.048,1.477),v(u,.029,1.477),.097,gold,11);
  }
}
const blackSlate=new M(0x484944,.351);
function woojoo(f,w){
  fittedShop(f,w,3.338);
  B(.039,-.094,3.271,w-.069,.178,4.031,cream);
  B(.02,-.161,3.217,w-.031,.104,3.286,lead);
  label('WOOJOO',w*.481,-.121,3.548,2.839,.317,enamel.red);
  label('BUNSIK',w*.82,-.121,3.511,.941,.173,paint);
  B(.493,-.951,2.496,.587,.063,3.337,paint);
  for(const d of [-1,1])place(v(d<0?.489:.595,-.487,2.786),Y.scale(d),()=>{
    rod(v(0,.047,.134),v(0,-.044,.134),.354,enamel.red,13);
    label('W',0,-.057,.019,.354,.228,ivory);
  });
  for(const x of [.976,1.571,2.147])rod(v(x,.101,1.037),v(x,.087,1.038),.211,cream,14);
}
function westernArch(id,draw){
  const f=fronts.find(q=>q.id===id&&q.s===-1);
  group('央街罗马式商铺 · '+id+' Yonge Street');
  elevation(f.ring[0],f.ring[1],(w,fit)=>draw(f,w,fit));
}
export function romanFronts(){
  westernArch(546,(f,w,fit)=>{
    charlies(f,w);
    roman(w,fit,brick,[[1.502,1.181,bronzeSash,slats],[3.893,1.178,bronzeSash,studio]],terra,11.597);
    B(.827,-.149,6.847,w-.83,.089,7.331,paper);
    for(const x of [.968,w-.962])rod(v(x,-.149,7.108),v(x,-.181,7.108),.047,lead,7);
    B(.035,-.089,10.894,.386,.171,11.881,brick);
    B(w-.411,-.114,10.985,w-.016,.143,11.887,brick);
  });
  westernArch(548,(f,w,fit)=>{
    tonkatsu(f,w);
    roman(w,fit,pink,[[2.675,2.379,grouped,studio]],soft,11.681);
    goldenPanel(2.677,6.926,2.206);
    for(const x of [.394,w-.387])pilaster(x,pink,11.751);
  });
  westernArch(550,(f,w,fit)=>{
    woojoo(f,w);
    roman(w,fit,dusk,[[1.438,1.077,whiteSash,slats],[3.868,1.093,whiteSash,studio]],linen,11.501);
    for(const x of [0,1.659,3.443])B(x,-.157,11.122,x+1.642,.137,11.598,linen);
    B(2.413,-.351,6.644,2.98,.067,7.042,steel);
    B(2.441,-.359,6.623,2.929,-.057,6.747,ivory);
    B(w-.369,-.106,4.139,w,.161,11.303,coal);
  });
}
const steel=new M(0xbab7a3,.359);

// Brown mottled brick behind four continuous pilasters, 552–554.
// The recessed bay blocks are framed across both floors and grouped in
// pairs. The grey shop fascia carries a single straight red valance.
function edward(w,fit){
  const low=4.076,t=11.417;
  let last=0;
  for(const [i,x] of [1.328,3.43,6.74,8.967].entries()){
    const d=i===0?.762:.749,l=x-d,r=x+d;
    panel(last,l,0,low,t,buff);
    panel(l,r,0,low,4.584,buff);
    lowerSash(fit,x,2*d,4.584,6.674,whiteSash,linen,studio);
    panel(l,r,0,6.674,7.769,buff);
    lowerSash(fit,x,2*d,7.769,9.836,whiteSash,linen,i<2?slats:studio);
    panel(l,r,0,9.836,t,buff);
    for(const z of [6.672,9.835]){
      B(l-.077,-.059,z,r+.091,.177,z+.131,linen);
      B(l-.053,-.083,z-.031,r+.047,.128,z+.063,grout);
    }
    last=r;
  }
  panel(last,w,0,low,t,buff);
  for(const [x,r]of [[.237,.12],[2.412,.103],[4.411,.109],[5.801,.113],[7.863,.102],[w-.277,.121]]){
    B(x-r,-.136,4.137,x+r,.171,10.923,dusk);
    B(x-r-.029,-.099,9.933,x+r+.043,.163,10.109,end);
    for(let j=0;j<7;j++)B(x-r-.019,-.151,4.419+j*.801,x+r+.029,-.029,4.49+j*.801,buff);
  }
  for(const [a,b]of [[.301,4.532],[5.694,w-.134]]){
    B(a,-.128,9.973,b,.208,10.097,dusk);
    B(a,-.113,10.824,b,.193,10.947,end);
  }
  B(0,-.023,10.941,w,.161,11.453,lead);
  for(let x=.083;x<w-.061;x+=.097)panel(x,x+.024,-.051,10.978,11.388,iron);
  B(-.039,-.13,11.404,w+.034,.206,11.519,dusk);
  B(-.084,-.174,11.496,w+.067,.243,11.551,zinc);
  B(.029,-.103,4.053,w-.027,.174,4.302,cream);
  B(-.039,-.216,4.261,w+.038,.209,4.369,lead);
}
function arches(x,y,z,s){
  for(const t of [-1,1]){
    const at=i=>v(x+s*(.279*t+.297*Math.cos(Math.PI*i/12)),y,z+.831*s*Math.sin(i*Math.PI/12));
    for(let j=1;j<=12;j++)rod(at(j-1),at(j),s*.051,amber,6);
  }
}
function restaurant(f,w){
  fittedShop(f,w,2.978);
  B(.082,-.061,2.981,w-.114,.258,4.108,cream);
  B(.907,-.147,3.024,w-1.599,.147,3.919,paint);
  B(.868,-.416,2.843,w-1.564,.125,3.141,ruby);
  B(.902,-.179,3.813,w-1.572,.121,3.897,lead);
  label('McDonalds',w*.417,-.169,3.263,4.789,.511,ivory);
  for(const x of [.178,w-1.599,w-.127])B(x-.089,-.107,.176,x+.091,.266,3.123,paint);
  B(w-1.538,-.076,2.719,w-.186,.171,3.379,onyx);
  arches(w-.862,-.15,2.819,.508);
  for(const side of [-1,1])place(v(w-1.961,-.579,2.974),Y.scale(side),()=>{
    B(-.461,-.041,.016,.443,.06,.989,charcoal);
    arches(0,-.081,.146,.759);
  });
  B(w-2.024,-.649,3.691,w-1.911,.046,3.779,iron);
  B(w-1.638,-.147,.188,w-.164,.071,2.741,onyx);
  for(let j=0;j<13;j++)panel(w-1.531,w-.207,-.161,.348+.16*j,.392+.16*j,paint);
  B(4.069,.016,.214,8.777,.22,.881,paint);
  B(4.087,-.048,.846,8.772,.222,.917,linen);
  for(const [j,t]of [enamel.navy,ruby,smokePoster].entries()){
    const x=4.856+j*1.313;
    B(x-.494,.086,1.161,x+.479,.136,2.381,t);
    rod(v(x,.069,1.669),v(x,.054,1.669),.294,cream,14);
    B(x-.241,.019,1.521,x+.247,.055,1.704,grout);
    B(x-.244,.019,1.483,x+.245,.032,1.571,citrus);
    B(x-.238,.022,1.729,x+.241,.049,1.829,citrus);
    for(const z of [1.206,2.174])panel(x-.267,x+.256,.072,z,z+.058,cream);
  }
  const x=.915;
  B(x-.267,-.075,1.408,x+.348,.02,2.222,paper);
  panel(x-.216,x+.26,-.081,2.022,2.166,enamel.red);
  B(x-.023,-.115,.746,x+.407,.199,1.084,steel);
  for(const u of [x+.061,x+.317])rod(v(u,-.108,.926),v(u,-.219,.926),.081,ruby,8);
  // Self-service pedestal, shield and dining benches behind the window.
  B(7.261,2.293,.251,7.709,2.763,1.06,ash);
  B(7.189,2.331,.958,7.816,2.633,1.977,onyx);
  panel(7.229,7.772,2.316,1.049,1.941,paper);
  for(const h of [1.381,1.638,1.784])panel(7.342,7.695,2.302,h,h+.051,ruby);
  B(4.518,.608,.314,6.552,.917,.906,oak);
  B(4.427,.638,.973,6.598,1.165,1.085,vanilla);
  for(const x of [4.859,5.771,6.326]){
    rod(v(x,1.536,.249),v(x,1.536,.729),.039,zinc,8);
    rod(v(x,1.536,.728),v(x,1.536,.804),.219,oak,10);
  }
}
const charcoal=new M(0x343133,.329),smokePoster=new M(0x4b3425,.335);
function beauty(f,w,fit){
  fittedShop({...f,name:'Lamour'},w,3.368);
  const z=4.112,h=12.094;
  const clay=new M(0xb0654e,.0231);
  const display=new M(0x553736,.37934);
  B(.042,-.121,3.356,w-.039,.113,z+.121,vanilla);
  label('LAMOUR',w*.442,-.163,3.591,3.519,.401,magenta,.103);
  label('BEAUTY',w*.843,-.161,3.757,.826,.141,tint);
  label('LIFE',w*.831,-.166,3.534,.669,.119,tint);
  for(const x of [.121,w-.112]){
    B(x-.104,-.147,.174,x+.104,.153,3.449,steel);
    B(x-.074,-.171,.246,x+.075,-.063,.923,magenta);
  }
  // Narrow shelving in the front reveals and pink-edged central island
  // based on Lamour's store photograph, not on the restaurant next door.
  for(const [u,m]of [[.718,paper],[4.811,foam]]){
    B(u-.521,1.966,.243,u+.528,2.417,2.614,paper);
    B(u-.518,1.864,2.241,u+.524,2.181,2.584,ivory);
    label(u<2?'SKIN CARE':'LENSES',u,1.848,2.349,.79,.097,tint);
    for(let j=0;j<4;j++){
      const t=.492+j*.417;
      B(u-.524,1.572,t,u+.526,2.168,t+.063,oak);
      for(const [i,k]of [magenta,m,foam,paper,gold].entries()){
        const a=u-.39+.191*i;
        B(a-.074,1.684,t+.067,a+.074,1.874,t+.334,k);
        panel(a-.058,a+.058,1.672,t+.217,t+.242,vanilla);
      }
    }
  }
  for(const z of [.381,.884,1.371]){
    B(3.415,2.725,z,4.481,4.123,z+.046,vanilla);
    B(3.381,2.709,z-.087,4.513,4.145,z+.031,magenta);
    rod(v(3.95,2.724,z-.082),v(3.95,2.724,z+.038),.564,magenta,14);
    for(const x of [3.538,3.84,4.118,4.392])rod(v(x,2.773,z+.039),v(x,2.773,z+.192),.093,paper,9);
  }
  B(0,-.065,z,w,.214,z+.208,end);
  B(0,-.048,7.336,w,.141,8.124,clay);
  B(0,-.052,11.204,w,.167,h,clay);
  for(const x of [.159,1.934,3.676,w-.176]){
    B(x-.172,-.099,z,x+.169,.218,h,end);
    B(x-.096,-.132,z+.204,x+.083,-.078,h-.263,clay);
  }
  for(const [a,b]of [[.302,1.776],[2.087,3.521],[3.845,w-.322]])for(const [bottom,top]of [[4.246,7.361],[8.117,11.229]]){
    roomLight(fit,a,b,bottom,top,{frame:tall,contents:studio,set:.157,back:display,glass:light,depth:2.944,trim:clay});
    B(a-.043,-.107,bottom-.052,b+.046,.146,bottom+.044,end);
    B(a-.064,-.161,top-.036,b+.057,.096,top+.069,terra);
    for(const x of [a+.132,b-.133])rod(v(x,-.112,top+.253),v(x,-.168,top+.253),.061,brass,8);
  }
  B(-.064,-.209,h-.048,w+.036,.188,h+.113,end);
  B(-.089,-.296,h+.091,w+.057,.325,h+.163,lead);
}
export function edwardFronts(){
  const f=fronts.find(q=>q.id===552);
  group('央街麦当劳双开间砖楼 · 552 and 554 Yonge Street');
  elevation(f.ring[0],f.ring[1],(w,fit)=>{edward(w,fit);restaurant(f,w)});
  const g=fronts.find(q=>q.id===556);
  group('央街美妆店 · Lamour, 556 Yonge Street');
  elevation(g.ring[0],g.ring[1],(w,fit)=>beauty(g,w,fit));
}
