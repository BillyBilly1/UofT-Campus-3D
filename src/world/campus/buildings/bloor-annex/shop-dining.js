import {scotty} from "./shop-sundries.js";
import {specificDining} from './shop-boards.js';
import {showcase} from './shop-counterwork.js';
import {B,v,X,Y,Z,place,quad,panel,tri,rod,cream,zinc,ash,lead,brass,oak,pair,glazing} from '../bloor/detail.js';
import {typeLine as type} from './shop-type.js';
import {colour,metal,ebony,bone,pot,walnut,maple,lemon,wine,jade,luminous,cool,paints,bar,disc,globe,loop,frame,leaf,olive} from './shop-millwork.js';
import {card,bottle,plant,counter,register} from './shop-room.js';

// Plate type, rear counter menu, furniture, finish. Products, rather than
// an empty wall of chalk rectangles, are visible between the glass and bar.
const service={
  coffee:['cup','COFFEE','round',walnut],tea:['boba','TEA','rail',bone],
  gyro:['wrap','SHAWARMA','rail',metal],sushi:['maki','SUSHI','box',walnut],
  sports:['plate','WINGS','booth',wine],wok:['wok','NOODLES','box',wine],
  bakery:['loaf','BREAD','case',maple],ramen:['soup','RAMEN','rail',ebony],
  pho:['soup','PHO','box',maple],salad:['salad','JUICE','round',jade],
  smoothie:['salad','BOWLS','rail',bone],cantina:['taco','TACOS','booth',jade],
  momo:['steam','MOMO','box',pot],thai:['wok','THAI','rail',walnut],
  brasserie:['glass','CÔTE','banquette',walnut],jerk:['plate','JERK','rail',leaf],
  burger:['burger','BURGERS','booth',lemon],pancake:['stack','PANCAKES','case',maple],
  tavern:['glass','BAR','rail',walnut],slice:['pizza','PIZZA','case',wine],
  vietcoffee:['cup','CÀ PHÊ','round',jade],artcafe:['cup','COFFEE','round',maple],
  cones:['cone','CHIMNEYS','case',walnut],vegan:['maki','SUSHI','round',olive],
  pastry:['cake','PATISSERIE','case',bone],katsu:['plate','KATSU','box',ebony],
  fried:['wings','CHICKEN','booth',pot],oven:['pizza','PIZZA','round',maple],
  snack:['steam','BUNSIK','rail',cool],gyoza:['steam','GYOZA','box',maple],
  curry:['curry','CURRY','round',brass],diner:['cup','BISTRO','rail',lemon],
  baklava:['baklava','BAKLAVA','case',brass],brew:['glass','BEER','rail',oak],
  dumpling:['steam','DUMPLINGS','box',wine],hotpot:['pot','HOT POT','box',lead],
  hotel:['glass','BAR','round',brass],lounge:['cup','BRUNCH','booth',walnut],pub:['glass','PUB','booth',walnut]
};
const latte=colour(0xc3894f),pastry=colour(0xe1ab55),bread=colour(0xae5a2d),salmon=colour(0xe07750),ham=colour(0xad553d),rose=colour(0xeb96a3),honey=colour(0xffd281);
function serve(x,y,z,item,k){
  const variation=[honey,rose,cream,bread,olive][k%5];
  if(['cup','boba','glass','cone'].includes(item)){
    if(item==='glass'){
      bar(x,y,z,.011,.046,zinc);bar(x,y,z+.012,.087,.008,zinc);
      bar(x,y,z+.097,.105,.011,k%2?wine:honey,10,.042);
      bar(x,y,z+.202,.012,.043,zinc,9);
    }else if(item==='cone'){
      bar(x,y,z,.156,.026,bread,8,.067);
      for(let j=0;j<3;j++)globe(x,y,z+.17+j*.047,.066-.01*j,variation,7,.861);
      globe(x,y,z+.3,.019,wine,6);
    }else{
      const h=item==='boba'?.179:.114;
      bar(x,y,z,h,.039,item==='boba'?variation:bone,9,.051);
      bar(x,y,z+h,.016,.054,item==='boba'?bone:metal,9);
      if(item==='boba'){
        rod(v(x,y,z+h),v(x+.023,y,z+h+.084),.006,ebony,5);
        for(let j=0;j<4;j++)disc(x-.027+j*.015,y-.039,z+.021+.009*(j%2),.008,ebony,6);
      }else bar(x,y,z+.043,.039,.046,k%2?jade:walnut,8,.048);
    }
    return;
  }
  if(item==='pizza'){
    bar(x,y,z,.017,.182,zinc,13);bar(x,y,z+.017,.027,.164,bread,13);
    bar(x,y,z+.044,.008,.148,honey,13);
    for(let i=0;i<8;i++)bar(x+.101*Math.cos(i*.7854),y+.101*Math.sin(i*.7854),z+.052,.009,.021,k%2?ham:olive,6);
  }else if(item==='loaf'){
    globe(x,y,z+.051,.08,variation,8,.74);
    for(let i=0;i<3;i++)rod(v(x-.049+i*.031,y-.043,z+.087),v(x-.02+i*.03,y+.034,z+.096),.008,cream,4);
  }else if(item==='burger'){
    bar(x,y,z,.036,.089,bread,9);bar(x,y,z+.036,.021,.094,walnut,9);
    B(x-.079,y-.071,z+.057,x+.084,y+.08,z+.066,lemon);
    bar(x,y,z+.063,.019,.091,leaf,8);
    globe(x,y,z+.094,.084,pastry,9,.476);
  }else if(item==='maki'){
    B(x-.136,y-.079,z,x+.136,y+.087,z+.019,ebony);
    for(let i=0;i<4;i++){
      const u=x-.096+.064*i;
      bar(u,y,z+.019,.043,.029,i%2?jade:bone,7);
      bar(u,y,z+.062,.008,.018,k%2?olive:salmon,6);
    }
  }else if(item==='cake'||item==='stack'){
    for(let i=0;i<3;i++)bar(x,y,z+i*.035,.034,.09-i*.006,item==='stack'?pastry:variation,10);
    bar(x,y,z+.105,.014,.076,cream,9);
    for(let i=0;i<3;i++)globe(x-.031+i*.031,y,z+.131,.019,i%2?leaf:wine,5);
  }else if(item==='steam'){
    bar(x,y,z,.061,.112,maple,9);bar(x,y,z+.061,.007,.119,bread,9);
    for(let i=0;i<3;i++)globe(x-.051+i*.051,y,z+.077,.032,bone,6,.84);
  }else if(item==='wrap'||item==='taco'){
    B(x-.116,y-.082,z,x+.119,y+.074,z+.021,oak);
    for(let i=0;i<2;i++)rod(v(x-.092,y-.036+i*.092,z+.05),v(x+.084,y-.037+i*.092,z+.066),.037,cream,7);
  }else{
    const soup=['wok','salad','soup','curry','pot'].includes(item);
    const h=soup?.078:.019;
    bar(x,y,z,h,.073,item==='pot'?zinc:item==='wok'?ebony:bone,10,.127);
    bar(x,y,z+h,.009,.113,item==='salad'?leaf:item==='curry'?pastry:latte,10);
    for(let i=0;i<4;i++)globe(x-.066+i*.042,y+.037*(i%2),z+h+.02,.033,[leaf,olive,salmon,variation][i],5,.68);
    if(soup)for(let i=0;i<2;i++)rod(v(x-.04,y,z+h+.023),v(x+.119,y-.042,z+h+.086+.024*i),.004,maple,4);
  }
}
function seat(x,y,z,h,m,round=false){
  if(round){
    bar(x,y,z,.036,.169,metal,9);bar(x,y,z+.036,h-.054,.038,brass);
    bar(x,y,z+h-.03,.061,.184,m,11);
  }else{
    for(const s of pair)for(const t of pair)B(x+s*.15-.017,y+t*.151-.018,z,x+s*.15+.017,y+t*.151+.018,z+h,metal);
    B(x-.193,y-.189,z+h-.045,x+.193,y+.189,z+h+.012,m);
  }
}
function table(x,y,config,index){
  const [dish,,style,paint]=config;
  const booth=['booth','banquette'].includes(style);
  const round=style==='round';
  bar(x,y,.189,.053,.197,metal,8);bar(x,y,.23,.671,.041,metal,7);
  if(round)bar(x,y,.897,.051,.35,paint,12);
  else B(x-.353,y-.35,.895,x+.353,y+.35,.947,booth?maple:paint);
  for(const t of pair){
    const u=x+t*.59;
    if(booth){
      B(u-.208,y-.366,.198,u+.208,y+.368,.652,walnut);
      B(u-.222,y-.363,.554,u+.216,y+.371,.695,paint);
      B(u+.177*t-.057,y-.367,.683,u+.177*t+.057,y+.367,1.28,paint);
      for(let i=0;i<4;i++)B(u+.126*t-.018,y-.319+.17*i,.691,u+.126*t+.016,y-.311+.17*i,1.262,lead);
    }else{
      seat(u,y,.186,.48,paint);
      for(const s of pair)bar(u+t*.148,y+.149*s,.658,.416,.017,metal);
      B(u+t*.148-.024,y-.183,.957,u+t*.148+.024,y+.184,1.101,paint);
    }
    if(t>0)serve(x+t*.146,y,.949,dish,index);
    else serve(x+t*.148,y,.949,dish==='cup'?'cake':'glass',index);
  }
  card(x,y+.189,.95,.139,.192);
}
function pastryCase(a,b,y,z,dish){
  const base=z+.419;
  B(a,y,z,b,y+.641,base,cream);
  for(const x of [a,b-.044])B(x,y,base,x+.041,y+.647,base+.766,zinc);
  panel(a+.041,b-.041,y+.014,base,base+.765,glazing(-7));
  B(a,y,base+.735,b,y+.647,base+.789,zinc);
  B(a+.071,y+.049,base+.705,b-.069,y+.109,base+.737,luminous);
  for(let j=0;j<3;j++){
    const s=base+.033+j*.218;
    B(a+.041,y+.048,s-.027,b-.041,y+.612,s,zinc);
    const pitch=dish==='pizza'?.401:dish==='loaf'?.193:.243;
    const n=Math.floor((b-a-.136)/pitch);
    for(let k=0;k<n;k++){
      const u=(a+b)*.5+(k-(n-1)*.5)*pitch;
      serve(u,y+.294,s,dish==='cone'&&j===0?'cake':dish,k+j);
      if(k%2===0)card(u,y+.049,s,.111,.069);
    }
  }
}
function beerWall(a,b,y,material){
  const n=Math.min(17,Math.floor((b-a)/.185));
  for(let j=0;j<3;j++){
    const z=1.237+j*.421;
    B(a,y,z,b,y+.264,z+.046,material);
    for(let i=0;i<n;i++){
      const x=a+(i+.5)*(b-a)/n;
      bottle(x,y+.136,z+.046,.264+.028*((i+j)%3),[walnut,jade,lead,walnut][(i+j)%4],paints[(i+3*j)%12]);
    }
    B(a,y-.011,z-.018,b,y+.051,z,brass);
  }
}
function kitchen(p,config){
  const {a,b,w,mid,deep,fit,head,axis}=p;
  const [dish,caption,style,paint]=config;
  const x=mid,y=deep-1.824;
  const tavern=['brasserie','sports','pub','hotel','brew','tavern','lounge','cantina'].includes(fit);
  const top=fit==='brasserie'?zinc:tavern?walnut:style==='case'?bone:cream;
  const from=a+.26,to=b-.272;
  counter(from,to,y,1.172,paint,top,fit==='snack'?'strip':fit==='salad'||fit==='gyro'?'tile':tavern?'panel':'slat');
  const pos=axis<x?from+.418:to-.517;
  register(pos,y+.146,1.172);
  if(tavern){
    beerWall(a+.292,b-.295,deep-.33,brass);
    for(const d of [-.218,0,.218]){
      bar(x+d,y+.421,1.172,.392,.026,brass);
      rod(v(x+d,y+.421,1.505),v(x+d,y+.273,1.505),.029,brass,6);
      bar(x+d,y+.417,1.549,.119,.051,metal);
    }
    if(fit==='sports'){
      B(x-.84,deep-.477,1.667,x+.84,deep-.379,2.634,ebony);
      panel(x-.806,x+.806,deep-.489,1.701,2.599,leaf);
      frame(x-.779,x+.779,deep-.504,1.739,2.549,.009,bone,.014);
      loop(x,deep-.504,2.144,.241,.012,bone,21);
    }
    if(fit==='brasserie')for(const u of [from,to]){
      bar(u,y+.291,.184,.92,.309,walnut,12);
      bar(u,y+.291,1.104,.071,.332,zinc,16);
    }
    return;
  }
  if(fit==='oven'){
    const s=deep-.991;
    B(x-.926,s,1.187,x+.926,deep,2.079,colour(0x934b35,.0215));
    disc(x,s-.011,1.673,.667,ebony,18,.46);
    for(let i=0;i<5;i++)tri(v(x-.492+i*.179,s-.023,1.587),v(x-.322+i*.179,s-.023,1.599),v(x-.364+i*.179,s-.023,1.919),lemon);
    return;
  }
  if(fit==='coffee'||fit==='artcafe'||fit==='tea'||fit==='vietcoffee'){
    const u=pos<x?to-.493:from+.489;
    B(u-.394,y+.046,1.173,u+.393,y+.55,1.57,zinc);
    B(u-.411,y+.073,1.495,u+.413,y+.56,1.664,metal);
    for(let i=0;i<4;i++){
      const s=u-.287+i*.186;
      for(let j=0;j<3;j++)bar(s,y+.22,1.664+j*.042,.074,.043,bone,7,.066);
      disc(s,y+.038,1.48,.028,brass,8);
    }
    if(fit==='tea'||fit==='vietcoffee')for(let j=0;j<6;j++)bottle(x-.53+j*.204,deep-.478,1.203,.291,paints[j]);
  }
  if(fit==='bakery'||fit==='diner'||fit==='cones'||fit==='sushi'||fit==='pancake'||p.no===533)return;
  const signs=Math.max(1,Math.min(4,Math.floor(w/2.216)));
  for(let j=0;j<signs;j++){
    const u=a+(j+.5)*w/signs,half=Math.min(.924,w/signs*.435),t=deep-.114;
    const surface=fit==='snack'?colour(0x154688,1.054):p.frame==='ivory'?walnut:ebony;
    B(u-half,t,1.718,u+half,t+.117,2.597,surface);
    frame(u-half,u+half,t-.024,1.718,2.597,.026,fit==='snack'?cool:paint,.032);
    const title=j===0?caption:j===1?'MENU':j===2?'DRINKS':p.label;
    type(title,u,t-.049,2.401,Math.min(half*1.41,title.length*.149),.129,j?bone:luminous,1,.046);
    for(let i=0;i<4;i++){
      const z=1.856+i*.094;
      panel(u-half*.756,u+half*(i%2?.223:.427),t-.019,z,z+.014,bone);
      panel(u+half*.53,u+half*.713,t-.019,z,z+.014,lemon);
    }
  }
}
function spit(x,y,z){
  B(x-.359,y,z,x+.358,y+.47,z+.079,metal);
  B(x-.342,y+.461,z+.071,x+.342,y+.527,z+1.077,zinc);
  for(let j=0;j<6;j++)B(x-.289,y+.441,z+.216+j*.124,x+.287,y+.463,z+.264+j*.124,colour(0xdd6134,1.28));
  bar(x,y+.233,z+.072,1.012,.016,zinc);
  for(let i=0;i<11;i++)bar(x,y+.232,z+.201+i*.057,.061,.113+.007*i,i%3===1?ham:bread,8,.119+.006*i);
  B(x-.351,y+.04,z+1.034,x+.358,y+.524,z+1.144,lead);
}
function posters(a,b,p,caption){
  if(b-a<.511)return;
  const n=p.fit==='ramen'?3:['jerk','takeout','cross','gyro','gyoza'].includes(p.display)?1:2;
  const dx=Math.min(p.no===366?.81:p.no===450?.42:p.no===376?.738:.612,(b-a-.079)/n);
  const height=p.sill+(['jerk','takeout','sashimi'].includes(p.display)?.732:p.no===450?.42:.21);
  for(let j=0;j<n;j++){
    const u=a+.052+(j+.5)*dx,y=.099-.006*j;
    const m=p.fit==='snack'?cool:p.fit==='sports'?ebony:p.fit==='pho'?jade:j%2===0?bone:wine,c=m===bone||m===cool?ebony:bone;
    panel(u-dx*.478,u+dx*.472,y,height,height+.814,m);
    if(j===0)type(caption,u,y-.009,height+.716,dx*.788,.072,c,1,.009);
    else for(const z of [height+.686,height+.732])panel(u-dx*.318,u+dx*.311,y-.008,z,z+.02,c);
    const r=dx*.373,z=height+.436;
    if(p.display==='cross'){
      disc(u,y-.013,z,r,metal,16);
      panel(u-.127,u+.128,y-.019,z-.019,z+.034,cream);
      panel(u-.029,u+.029,y-.021,z-.147,z+.156,cream);
    }else if(p.fit==='burger'){
      for(const [i,paint]of [bread,ham,leaf,lemon,bread].entries())
        panel(u-r,u+r,y-.006,z-.119+i*.057,z-.062+i*.057,paint);
    }else if(p.fit==='pho'||p.fit==='ramen'||p.fit==='snack'){
      for(let i=0;i<4;i++)panel(u-.121-i*.016,u+.121+i*.016,y-.009,z-.106+i*.048,z-.057+i*.048,honey);
      for(let i=-1;i<=1;i++){
        const t=u+i*.066;
        rod(v(t,y-.031,z+.095),v(t-.012,y-.031,z+.145),.006,c,4);
        rod(v(t-.012,y-.031,z+.145),v(t+.013,y-.031,z+.193),.006,c,4);
      }
    }else if(p.fit==='sushi'||p.fit==='gyoza'){
      for(let i=0;i<3;i++){
        const x=u+(i-.95)*.138;
        disc(x,y-.008,z,.07,ebony,10);
        disc(x,y-.012,z,.055,bone,10);
        disc(x,y-.015,z,.032,i?salmon:leaf,7);
      }
    }else{
      disc(u,y-.01,z,r,cream,12,.783);
      disc(u,y-.013,z,r*.819,p.fit==='curry'?honey:latte,14,.761);
      for(let k=0;k<6;k++)disc(u+r*.562*Math.cos(k*1.048),y-.019,z+r*.404*Math.sin(k*1.048),r*.192,[leaf,ham,lemon][k%3],5,.798);
    }
    for(let k=0;k<3;k++)panel(u-r,u+r*(k===1?.5:.941),y-.016,height+.082+k*.049,height+.105+k*.049,c);
  }
}
function specialty(p,config){
  const {windows,fit,display,sill,head,deep,axis}=p;
  const [l,r]=windows[0],x=(l+r)/2;
  const [dish,caption,style,m]=config;
  if(['spit','gyro','shawarma'].includes(display))spit(x,.48,1.143);
  if(p.no!==482&&['ramen','jerk','sashimi','chicken','cross','noodle','gyoza','takeout','grill','wings'].includes(display))
    posters(l+.021,r-.022,p,caption);
  if(display==='art'){
    for(let i=0;i<4;i++){
      const u=l+(r-l)*(i+.5)/4;
      const a=deep-.561;
      B(u-.468,a,1.398,u+.472,a+.061,2.644,ebony);
      panel(u-.427,u+.431,a-.01,1.444,2.599,paints[2*i]);
      disc(u-.087,a-.02,2.171,.281,paints[(7+i)%12],6,1.328);
      tri(v(u-.343,a-.028,1.578),v(u+.367,a-.028,1.579),v(u+.16,a-.028,2.389),paints[5+i]);
    }
  }
  if(display==='noren'||display==='fish'){
    rod(v(l,.269,2.573),v(r,.269,2.573),.023,oak,6);
    for(let i=0;i<5;i++){
      const a=l+i*(r-l)/5,b=a+(r-l)/5;
      panel(a+.023,b-.023,.271,2.129,2.584,i%2===0?p.sign:ebony);
      disc((a+b)*.5,.233,2.364,.078,bone,10);
    }
  }
  if(display==='garden'||display==='plants'||display==='herbs'||display==='greens'||display==='juice'){
    for(let i=0;i<4;i++)plant(l+(r-l)*(i+.5)/4,.483,.184,.774+i*.156,i%2?cream:pot);
    if(display==='garden'){
      panel(p.a+.132,p.b-.109,deep-.001,.485,2.824,jade);
      for(let i=0;i<15;i++)plant(p.a+.354+i*(p.w-.584)/15,deep-.372,1.128,.929,leaf);
    }
  }
  if(fit==='snack'){
    for(const z of [2.483,2.541])B(p.a+.134,.308,z,p.b-.132,.423,z+.033,colour(0x2758e7,1.483));
    for(const [u,t]of windows)loop((u+t)*.5,.409,1.759,.439,.041,cool,20,1.435);
  }
  if(display==='neon'||display==='chicken'||display==='rootbeer'){
    const glow=colour(0xfb5772,1.622),t=colour(0x8382f5,1.596);
    loop(x,.048,1.957,.384,.019,t,23,.522);
    type('OPEN',x,.035,1.953,.546,.125,glow,1,.012,glow,.144);
  }
  if(p.no===469){
    // White fabric canopy with dark seams and a folding street table.
    const u=l+1.547;
    bar(u,-.759,.182,2.621,.021,metal,7);
    bar(u,-.759,2.467,.363,1.087,cream,12,.042);
    for(let i=0;i<12;i++){
      const theta=i*Math.PI/6;
      rod(v(u,-.759,2.826),v(u+1.085*Math.cos(theta),-.759+1.086*Math.sin(theta),2.459),.009,lead,4);
    }
    B(u-.429,-1.136,.81,u+.427,-.387,.883,maple);
    for(const d of pair){
      const v=u+d*.671;
      seat(v,-.776,.18,.413,metal);
      B(v+d*.148-.023,-.944,.529,v+d*.148+.024,-.652,.951,metal);
    }
    plant(r-.526,-.397,.184,.83,metal);
  }
  if(p.no===483||p.no===410){
    const support=p.no===483?lemon:walnut;
    B(l,-.227,.896,r,-.13,1.005,support);
    B(l,-.257,1.007,r,.129,1.055,support);
    for(let u=l+.124;u<r-.043;u+=.684)B(u-.016,-.197,.197,u+.033,.012,.924,metal);
    for(const u of [l+.342,r-.349])plant(u,-.106,1.056,.393,ebony);
  }
  if(p.no===400||p.no===384||p.no===563){
    for(const x of [l+.247,r-.406]){
      B(x-.249,-.386,.19,x+.257,-.032,.586,walnut);
      for(const u of pair)plant(x+.114*u,-.213,.547,.403,jade);
    }
  }
  if(fit==='hotpot')for(let j=0;j<3;j++){
    const u=l+(r-l)*(j+.5)/3;
    bar(u,1.317,1.842,head-1.842,.067,zinc);
    bar(u,1.317,1.712,.159,.217,lead,9,.067);
  }
}
// 501. Two clear levels of short trays. Pistachio pieces are cut into
// blocks, the rolls above them have visible white filling and kernels.
function confectioner(p){
  const {a,b,deep,windows}=p,[[l,r],[t,u]]=windows;
  const copper=colour(0xb68145,.41),gold=colour(0xe4b75d,.44),leaf=colour(0x496044);
  const from=l+.109,to=r-.104;
  counter(from,to,.406,.791,walnut,gold,'panel');
  B(from,.337,.754,to,1.36,.813,cream);
  for(const q of [from,to-.039]){
    B(q,.341,.78,q+.039,1.323,.836,brass);
    B(q,.344,.813,q+.029,.374,1.579,brass);
    B(q,1.247,.813,q+.029,1.283,1.579,brass);
    quad(v(q,.362,.831),v(q,1.262,.831),v(q,1.262,1.572),v(q,.362,1.572),glazing(-7));
  }
  panel(from,to,.361,.829,1.581,glazing(-7));
  for(const z of [1.218,1.577]){
    B(from,.358,z,to,.387,z+.014,jade);
    B(from,1.273,z,to,1.304,z+.034,brass);
    quad(v(from,.379,z),v(to,.379,z),v(to,1.286,z),v(from,1.286,z),glazing(-7));
  }
  B(from,.394,1.537,to,.447,1.577,luminous);
  const n=7,dx=(to-from-.108)/n;
  for(let j=0;j<n;j++){
    const x=from+.061+dx*j,w=dx-.039;
    for(let k=0;k<2;k++){
      const z=k?1.23:.816;
      B(x,.436,z,x+w,1.157,z+.024,k?copper:zinc);
      B(x,.441,z+.022,x+w,.469,z+.057,k?brass:lead);
      for(const u of [x,x+w-.014])B(u,.451,z+.021,u+.014,1.157,z+.067,zinc);
      card(x+w*.751,.396,z+.031,.107,.072);
    }
    for(let row=0;row<5;row++){
      const y=.536+row*.126,h=.839+.024*row;
      B(x+.017,y-.053,.835,x+w-.017,y+.068,h,j%2?copper:zinc);
      for(let k=0;k<5;k++){
        const q=x+w*(k+.5)/5;
        if(j%3===1){
          globe(q,y,h+.049,.057,pastry,7,.899);
          rod(v(q-.021,y-.042,h+.046),v(q+.026,y+.012,h+.093),.009,walnut,4);
        }else{
          B(q-.042,y-.052,h,q+.042,y+.054,h+.081,j%2?honey:pastry);
          B(q-.041,y-.052,h+.033,q+.042,y+.054,h+.046,olive);
          bar(q,y,h+.081,.012,.021,leaf,5);
        }
      }
    }
    for(let k=0;k<4;k++){
      const q=x+w*(k+.5)/4;
      rod(v(q,.501,1.317),v(q,1.133,1.317),.062,j%2?bread:pastry,12);
      disc(q,.493,1.317,.047,bone,10);
      for(let i=0;i<3;i++)disc(q+.022*Math.sin(2.09*i),.488,1.316+.022*Math.cos(2.09*i),.013,i?olive:bread,6);
      for(let i=0;i<6;i++)rod(v(q,.548+i*.094,1.317),v(q,.561+i*.094,1.317),.065,honey,9);
    }
  }
  // Separate stack of gift boxes on the narrow left display.
  const x=(t+u)/2;
  bar(x,.871,.182,.763,.082,brass);
  bar(x,.871,.938,.038,.563,walnut,16);
  for(let j=0;j<5;j++){
    const n=5-j;
    for(let i=0;i<n;i++){
      const q=x+.237*(i-(n-1)*.5),z=.976+j*.127;
      B(q-.113,.611,z,q+.113,.974,z+.126,j%2?jade:copper);
      B(q-.116,.606,z+.096,q+.116,.978,z+.111,gold);
      disc(q,.599,z+.056,.029,brass,7);
    }
  }
  counter(a+.483,b-.391,deep-1.89,1.121,leaf,brass,'panel');
  register(a+1.419,deep-1.819,1.121);
  B(a+.156,deep-.163,.367,b-.118,deep,2.806,walnut);
  for(let j=0;j<3;j++){
    const z=1.189+j*.449;
    B(a+.22,deep-.441,z,b-.212,deep-.158,z+.041,gold);
    B(a+.232,deep-.367,z-.019,b-.228,deep-.317,z,luminous);
    for(let i=0;i<27;i++){
      const q=a+.391+i*.27;
      B(q-.117,deep-.382,z+.042,q+.118,deep-.187,z+.327,[jade,cream,bread][(j+Math.floor(i/4))%3]);
      panel(q-.089,q+.089,deep-.386,z+.217,z+.256,brass);
    }
  }
  B(a+2.491,deep-.592,1.557,b-1.679,deep-.454,2.451,jade);
  type('Ahmetzade',p.mid+.419,deep-.653,2.011,3.019,.407,gold,4,.061);
}
export function dining(p){
  if(p.no===402){scotty(p);return true;}
  if(specificDining(p,{serve,beerWall}))return true;
  const config=service[p.fit];
  if(!config)return false;
  if(p.fit==='baklava'){confectioner(p);return true;}
  const {windows,w,head,fit,display}=p;
  const [dish,,style,m]=config;
  if(fit!=='artcafe')kitchen(p,config);
  else{
    counter(p.a+.36,p.b-.573,p.deep-1.352,1.07,oak,cream,'slat');register(p.a+.826,p.deep-1.21,1.07);
  }
  const custom=showcase(p,{serve,seat});
  for(const [index,[l,r]]of windows.entries()){
    const span=r-l,mid=(l+r)*.5;if(span<.568)continue;
    if(custom&&index===0){
      if(span>5.37)table(mid+.42,3.14,config,1);
      continue;
    }
    if((style==='case'||['coffee','diner','sushi'].includes(fit))&&index===0){
      const hi=Math.min(r-.072,l+(fit==='coffee'?2.357:3.651));
      pastryCase(l+.063,hi,.491,.19,fit==='coffee'?'cake':fit==='diner'?'loaf':dish);
      if(r-hi>1.724)table((hi+r)*.5,1.228,config,2);
    }else if(style==='rail'||span<1.663||fit==='gyro'){
      B(l+.057,.434,1.072,r-.054,.962,1.139,m);
      for(const x of [l+.11,r-.11])bar(x,.796,.187,.898,.031,metal);
      const n=Math.min(6,Math.floor(span/.617));
      for(let i=0;i<n;i++){
        const x=l+span*(i+.5)/n;
        seat(x,1.194,.19,.706,m,true);
        if(fit!=='gyro')serve(x,.716,1.139,dish,i);
      }
    }else{
      const count=Math.max(1,Math.floor(span/1.788));
      for(let j=0;j<count;j++)table(l+span*(j+.5)/count,1.323,config,j);
    }
    if(span>1.635&&fit!=='bakery'&&fit!=='slice'&&fit!=='baklava'){
      table(mid,3.121,config,1);
      if(span>5.45)table(mid-1.851,3.189,config,2);
    }
  }
  specialty(p,config);
  return true;
}
