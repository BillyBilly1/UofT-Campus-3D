// Unit-specific shop windows. Dimensions are inferred from tenants’ street
// photos and the HCD plates, with clip 25 taking precedence at Wellesley.
import {B,v,face,X,Y,Z,rod,pair,quad,label,sign,door,place,black,zinc,pale,iron,
  smoke,brass,glowing,snow,ivory,cherry,cooler,oak,walls,enamel,ruby,bronze,arch,stone,
  glazing,panel,shade,emitter,slate,cream,lead,saffron} from './finishes.js';
function ribbon(x,z,r,y,m,width,start=0,end=2*Math.PI) {
  const at=i=>v(x+r*Math.cos(i),y,z+r*Math.sin(i));
  for(let j=0;j<18;j++)rod(at(start+(end-start)*j/18),at(start+(end-start)*(j+1)/18),width,m,5);
}
function card(x,z,w,h,mat,text,ink) {
  B(x-w*.5,.045,z,x+w*.5,.107,z+h,mat);
  label(text,x,.034,z+h*.69,w*.83,Math.min(h*.17,.189),ink);
  for(let i=0;i<4;i++)panel(x-w*.36,x+w*(.32-.068*i),.032,z+h*(.13+.083*i),z+h*(.161+.083*i),ink);
}
function narrow(x,z,h,txt,mat,paint) {
  B(x-.311,-.244,z,x+.312,-.031,z+h,mat);
  const pitch=(h-.223)/txt.length;
  for(let j=0;j<txt.length;j++)label(txt[j],x,-.267,z+h-.143-(j+.878)*pitch,.441,pitch*.687,paint);
}
function security(w,z) {
  for(let x=.129;x<w;x+=.174)panel(x,x+.022,.04,.27,z-.081,zinc);
  for(let h=.326;h<z-.16;h+=.325)panel(.113,w-.113,.034,h,h+.027,zinc);
}
function coffeeEnd(w) {
  // Looking east across Yonge, 1140s: aluminum-framed window to the
  // left, recessed pair of doors under an independent white lightbox.
  B(w-3.27,-.409,2.977,w-.138,.111,4.692,snow);
  label('Good',w-1.72,-.425,3.921,1.787,.54,black);
  label('Earth',w-1.72,-.425,3.343,1.98,.501,black);
  label('Coffeehouse',w-1.72,-.428,3.069,2.146,.154,iron);
  B(w-3.529,-.112,.178,w-3.202,.216,4.543,walls.pink);
  B(w-.218,-.196,.161,w+.054,.292,4.543,walls.pink);
  B(w-3.208,-.741,2.922,w-.162,.226,3.011,smoke);
  for(const k of [.46,1.78,2.46])B(w-.162-k,-.438,2.882,w-.082-k,-.36,2.94,glowing);
  for(let i=0;i<3;i++) {
    const x=1.86*i+.152;
    panel(x,x+1.79,.115,1.74,2.988,glazing());
    B(x,-.065,.174,x+.061,.162,3.57,zinc);
  }
  const x=w-2.646;
  door(x+.892,-.049,.187,1.89,2.73,zinc);
  B(.115,-.135,2.99,w-3.199,.032,4.389,pale);
  card(w*.44,.849,.89,.662,black,'Coffee',ivory);
}
export function displays(f,w,h) {
  const x=w/2,{id,name}=f;
  if(name==='Good Earth')coffeeEnd(w);
  if(name==='Canna Cabana'){
    // Badge running over two joined signs, red window foil below.
    B(.113,-.208,2.915,w-.112,.03,4.376,snow);
    label('CANNA',x-.375,-.231,3.696,2.74,.418,black);
    label('Cabana',x-.366,-.24,3.195,2.93,.486,ruby,.212);
    const p=[[-.56,.11],[-.39,.043],[-.42,.26],[-.24,.147],[-.32,.527],[-.11,.332],[0,.667],
      [.117,.339],[.32,.537],[.25,.141],[.45,.26],[.39,.044],[.596,.086],[.32,-.151],[.089,-.206],
      [.017,-.38],[-.032,-.332],[-.081,-.211],[-.39,-.166]];
    const pt=([a,b])=>v(x+1.78+a,-.242,3.522+b);
    for(let j=0;j<p.length;j++)quad(pt([0,0]),pt(p[j]),pt(p[(j+1)%p.length]),pt([0,0]),ruby);
    card(x+.619,.842,1.606,1.248,ruby,'Lowest Price',snow);
  }
  if(f.style==='bank'&&name==='Scotiabank'){
    for(const s of pair) {
      const u=x+s*w*.348;
      ribbon(u,h-.488,.212,-.128,glowing,.031);
      label('S',u,-.163,h-.632,.295,.28,snow,.36);
      card(u,1.113,1.514,1.381,ruby,'Scotiabank',snow);
      B(u-.067,-.218,.169,u+.059,.035,h-.028,walls.putty);
    }
  }
  if(id===728){
    for(let i=0;i<2;i++){
      const u=x+(i-.5)*w*.516;
      arch(u,-.124,7.368,w*.138,.153,.109,stone,15);
      for(let j=0;j<3;j++){
        const a=u+(j-1)*w*.161;
        arch(a,-.126,11.982,.581,.133,.103,walls.russet,11);
      }
    }
    for(let i=0;i<7;i++) {
      const u=(i+.5)*w/7;
      B(u-.219,-.194,12.627,u+.218,.028,12.923,walls.oxide);
      rod(v(u,-.198,12.774),v(u,-.266,12.774),.112,walls.russet,8);
    }
    for(const u of [x*.46,w-.68])card(u,1.228,1.061,1.326,snow,'Pharmacy',ruby);
  }
  if(id===644){
    B(.046,-.396,2.736,w-.042,.032,3.625,enamel.gold);
    label('Cash',x-.897,-.413,2.946,1.456,.405,black,.164);
    label('Money',x+.732,-.424,2.958,1.773,.428,ruby,.128);
    security(w,2.744);
  }
  if(id===622||id===640||id===592||id===548) {
    const exit=f.entry[1]==='0'?w-1.42:.083;
    for(let j=0;j<9;j++){
      const t=exit+.127+j*.133;
      rod(v(t,.182,.348),v(t+.146,.182,2.606),.011,iron,4);
    }
  }
  if(id===602){
    narrow(w-.292,4.235,2.716,'TATTOOS',iron,ivory);
    B(.137,-.229,6.36,w-.135,.21,7.111,black);
    label('TATTOOS',x,-.248,6.56,w*.81,.321,snow);
  }
  if(id===642||id===506||id==='502A') {
    card(w*.57,1.09,w*.482,1.257,pale,String(id),iron);
  }
  if(id===678) {
    for(let j=0;j<5;j++)B(.09,-.104,.423+j*.427,w*.624,.061,.47+j*.427,zinc);
    label('Restaurant',x,-.266,3.115,w*.387,.103,enamel.gold);
  }
  if(id===662){
    B(.083,-.476,2.933,w-.073,.24,4.089,snow);
    for(let i=0;i<3;i++)label('ABC BOOKS',x-.012+i*.012,-.489-i*.007,3.183,w*.909,.613,ruby);
    for(const j of [0,1])for(let k=0;k<6;k++){
      const t=(j?w-1.12:.108)+.146*k;
      B(t,.052,.31,t+.126,.133,.571+(k%3)*.075,k%2?bronze:enamel.navy);
    }
  }
  if(id===664||id===666||id===668||id===670||id===674) {
    const base=id===664?4.88:3.82;
    const c=id===666?ivory:id===674?enamel.pink:saffron;
    if(id===664)ribbon(.494,base-.355,.155,-.381,c,.027);
    if(id===664) {
      B(w-.82,-.451,.149,w-.149,.026,4.302,iron);
      narrow(w-.461,1.283,2.354,'BBQ',iron,saffron);
    }
  }
  if(id===641||id===645||id===655||id===692){
    const mat=id===645?enamel.red:id===655?enamel.gold:iron;
    const ink=id===655?ruby:ivory;
    B(.039,-.281,h-1.049,w-.043,.273,h+.201,mat);
    ribbon(.817,h-.407,.344,-.314,ink,.041);
    label(name,x+.592,-.308,h-.648,w-1.814,.474,ink,id===692?.17:0);
    card(w-.731,1.16,.916,1.12,mat,name,ink);
  }
  if(id===582||id===544||id===691||id===695||id===548||id===685||id===526){
    for(let i=0;i<3;i++) {
      const u=w*(i+.45)*.305;
      B(u-.072,-.161,h-.023,u+.086,-.095,h+.134,black);
      rod(v(u,-.114,h+.119),v(u,-.579,h+.223),.022,iron,5);
      rod(v(u,-.619,h+.051),v(u,-.581,h+.218),.113,black,8,.056);
      rod(v(u,-.621,h+.023),v(u,-.62,h+.052),.092,ivory,8);
    }
  }
  if(id===764||id===703||id===754||id===531||id===675){
    const col=id===764?cherry:id===703?snow:saffron;
    if(id!==675){
      const x=f.entry[1]==='0'?w-.661:.568;
      ribbon(x,2.276,.288,-.076,col,.031);
      ribbon(x,2.276,.173,-.085,col,.017);
      label(name[0],x,-.109,2.172,.153,.182,col);
    }
  }
  if(id===609) {
    const u=w*.53;
    B(u-.935,-.302,3.211,u+.932,.133,4.094,walls.umber);
    label('Bootmaster',u,-.333,3.502,1.735,.24,brass);
    for(let j=0;j<7;j++){
      const a=j/7*w;
      B(a,-.271,4.092,a+.079,-.23,4.441,brass);
    }
  }
  if(id===552||id===470){
    const x=id===552?w-.667:.633;
    card(x,1.198,1.03,1.635,ruby,'McDonalds',ivory);
    for(const s of pair) {
      const pt=t=>v(x+s*(.17+.17*Math.cos(Math.PI*t)),.021,1.67+.331*Math.sin(Math.PI*t));
      for(let i=0;i<8;i++)rod(pt(i/8),pt((i+1)/8),.037,saffron,5);
    }
  }
}
