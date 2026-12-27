// Food illustrations are modelled in window coordinates. No photograph is
// embedded. The small type, garnishes and board depth are estimates.
import {B,v,rod,place,quad,panel,zinc,cream,pair,brass} from '../bloor/detail.js';
import {typeLine as type} from './shop-type.js';
import {colour,metal,ebony,bone,walnut,maple,lemon,wine,jade,luminous,bar,disc,loop,frame,leaf,olive} from './shop-millwork.js';

const black=colour(0x191919),smoke=colour(0x322e2d),bronze=colour(0x674f43,.407);
const gold=colour(0xffd875,1.65),white=colour(0xecfaff,1.417),paper=colour(0xffeed2,.48);
const caramel=colour(0xe19344,.62),crust=colour(0x96451f,.47),beef=colour(0x732e1d),chili=colour(0xdc4b29,.59);
const chocolate=colour(0x391c18),lettuce=colour(0x85983e),wheat=colour(0xffc978,.81);
function stripe(a,b,y,z,u,t,m){
  quad(v(a,y,z),v(b,y,z),v(b+t,y,u),v(a+t,y,u),m);
}
function noodles(x,y,z,r,broth){
  disc(x,y,z,r,broth?paper:caramel,30,.873);
  disc(x,y-.003,z,r*.916,broth?chili:crust,29,.871);
  for(let i=0;i<12;i++){
    const a=i*2.401,l=.143+i*.04;
    loop(x+r*l*Math.cos(a),y-.007,z+r*l*Math.sin(a),r*.22,r*.031,i%3?wheat:paper,13,.655);
  }
  for(let j=0;j<16;j++){
    const a=j*.851,q=x+r*.646*Math.sin(a),h=z+r*.536*Math.cos(a);
    const m=[leaf,lettuce,beef,beef,chili,olive,cream,lettuce][j%8];
    disc(q,y-.011-.0011*j,h,r*(j%3?.185:.24),m,7,j%2?.654:1.132);
    if(m===beef)disc(q+r*.024,y-.013-.0011*j,h+r*.032,.133*r,crust,6);
  }
  if(broth)for(const k of pair){
    disc(x+k*r*.363,y-.034,z+r*.032,r*.178,paper,13,1.296);
    disc(x+k*r*.363,y-.037,z+r*.047,r*.107,lemon,11);
  }
}
function foldSign(x){
  // Two steel leaves, through hinge, cross stays, raised menu face.
  place(v(x,-.687),v(.479426,.877583),()=>{
    for(const d of pair){
      const q=d*.297;
      rod(v(q,-.216,.183),v(q,.003,1.197),.032,ebony,4);
      rod(v(q,.216,.183),v(q,.003,1.197),.032,ebony,4);
      rod(v(q,-.144,.547),v(q,.144,.547),.013,zinc,5);
      bar(q,-.217,.179,.034,.044,metal,6);
      bar(q,.217,.179,.034,.044,metal,6);
    }
    rod(v(-.322,0,1.196),v(.322,0,1.196),.026,zinc,8);
    for(let i=0;i<2;i++)place(v(0,0),v(i?-1:1,0),()=>{
      quad(v(-.29,-.196,.282),v(.29,-.196,.282),v(.29,-.012,1.181),v(-.29,-.012,1.181),black);
      quad(v(.29,-.191,.282),v(-.29,-.191,.282),v(-.29,-.007,1.181),v(.29,-.007,1.181),cream);
      B(-.277,-.066,.978,.277,-.027,1.154,black);
      type('HOUSE SPECIAL',0,-.071,1.101,.47,.044,bone,0,.004);
      type('PHO',0,-.071,1.021,.157,.049,bone,0,.004);
      B(-.269,-.196,.307,.269,-.052,.983,black);
      noodles(.021,-.198,.687,.22,true);
      disc(-.153,-.216,.416,.083,lemon,11,.604);
      disc(.129,-.216,.408,.068,leaf,11,.758);
    });
  });
}
function hanging(x,z,open){
  for(const d of pair)rod(v(x,.226,z+.516),v(x+d*.283,.229,z+.167),.006,zinc,4);
  disc(x,.197,z+.516,.025,zinc,8);
  if(open){
    B(x-.321,.206,z-.173,x+.321,.232,z+.176,black);
    frame(x-.313,x+.313,.197,z-.161,z+.166,.009,white,.014);
    type('OPEN',x,.184,z,.508,.13,gold,0,.022);
  }else{
    rod(v(x-.328,.215,z+.211),v(x+.327,.215,z+.211),.009,white,5);
    type('Pho',x+.128,.182,z-.095,.31,.102,white,1,.013);
    // Hook above O, matching the etched Phở sign on the left leaf.
    loop(x+.309,.179,z-.021,.014,.004,white,9,1.18);
    rod(v(x+.258,.182,z-.068),v(x+.284,.182,z-.043),.006,white,5);
    const q=x-.173;
    loop(q,.184,z-.138,.129,.011,white,19,.214);
    loop(q,.181,z-.01,.136,.012,white,21,.237);
    for(let i=0;i<12;i++){
      const at=j=>v(q-.134*Math.cos(j*Math.PI/12),.188,z-.013-.112*Math.sin(j*Math.PI/12));
      rod(at(i),at(i+1),.007,white,5);
    }
    for(const d of pair)rod(v(q+.022*d,.185,z-.015),v(q+.138+.019*d,.185,z+.149),.007,white,6);
    for(let j=0;j<2;j++)for(let i=0;i<5;i++){
      const at=k=>v(q-.057+j*.043+.014*Math.sin(k*1.349),.188,z+.041+k*.024);
      rod(at(i),at(i+1),.006,white,5);
    }
  }
}
// Nắng Sài Gòn, photo of the three folding lights and the two hanging signs.
// https://www.fantuanorder.com/dianping/store/nang-saigon-6731608743-ca
export function saigonGlass(p){
  const [[l,r]]=p.windows,s=p.sill+.043,t=p.head-.044,w=(r-l)/3;
  for(let j=0;j<3;j++){
    const a=l+w*j,b=a+w,x=(a+b)/2;
    frame(a+.002,b-.002,.019,s,t,.063,bronze,.085);
    for(const z of [s+.11,s+1.285,t-.122]){
      B(a+.002,.005,z-.058,a+.022,.072,z+.055,brass);
      bar(a+.006,.004,z-.056,.112,.013,zinc);
    }
    const h=s+.061;
    panel(a+.069,b-.069,.094,h,h+.898,black);
    for(let i=0;i<13;i++)disc(a+.124+i*(w-.246)/12,.084,h+.043+.02*(i%3),.049,[jade,leaf,olive][i%3],8,.723);
    if(j===0){
      hanging(x,2.343,false);
      type('SAVOR THE SOUL',x,.082,h+.792,.621,.048,paper,3,0);
      type('OF SAIGON',x,.082,h+.721,.44,.05,wheat,3,0);
      noodles(x,.079,h+.348,.359,false);
      for(const d of pair)rod(v(x-.214,.042,h+.243+d*.047),v(x+.119,.042,h+.397+d*.047),.054,caramel,7);
    }else if(j===1){
      noodles(x,.078,h+.316,.337,false);
      for(const d of pair){
        rod(v(x+d*.106,.046,h+.429),v(x+d*.252,.046,h+.765),.042,wheat,7);
        rod(v(x+d*.119,.043,h+.38),v(x+d*.183,.043,h+.586),.099,beef,10);
        for(let i=0;i<4;i++)disc(x+d*(.117+i*.027),.028,h+.429+i*.034,.039,caramel,8,.571);
      }
    }else{
      hanging(x,2.298,true);
      noodles(x-.203,.082,h+.493,.261,true);
      noodles(x+.247,.078,h+.733,.168,false);
      stripe(x+.021,x+.351,.074,h+.057,h+.297,.021,cream);
      disc(x+.202,.061,h+.298,.177,caramel,15,.31);
      disc(x+.202,.057,h+.298,.149,wheat,15,.275);
      for(let k=0;k<4;k++)panel(x+.067+.071*k,x+.079+.071*k,.058,h+.066,h+.24,paper);
    }
  }
  foldSign(l+2.12);
}
// The lower panel is an illustrated vinyl wrap, with the four pictured
// products arranged in two pairs. The ice cream and the dough are built
// from layered contours, distinct from the actual display inside the window.
function pastryWrap(x,z,dipped){
  const y=-.117;
  quad(v(x-.124,y,z),v(x+.121,y,z),v(x+.165,y,z+.332),v(x-.168,y,z+.332),crust);
  for(let i=0;i<8;i++){
    const h=z+i*.04,w=.123+i*.005;
    stripe(x-w,x+w,y-.003,h,h+.03,.003,i%2?caramel:crust);
    for(let j=0;j<7;j++){
      const q=x+w*.83*Math.sin(j*3.918+i*.95);
      disc(q,y-.008,h+.006+j*.004,.009,j%2?wheat:beef,5,.563);
    }
  }
  // Turned soft serve, half dipped with a short chocolate run.
  for(let j=0;j<6;j++){
    const q=x+.011*Math.sin(j*3.134)+Math.max(0,j-3)*.018;
    const r=.173-j*.024,h=z+.349+j*.046;
    disc(q,y-.012-.002*j,h,r,dipped&&j%2?chocolate:bone,17,.413+j*.132);
    disc(q-.019,y-.013-.002*j,h+.026,r*.84,dipped&&j%2?walnut:paper,13,.229+j*.095);
  }
  if(dipped){
    for(const [j,t]of [-.111,-.074,.016,.059,.122].entries()){
      const k=z+.314-(j%3)*.045;
      rod(v(x+t,-.147,k),v(x+t*.862,-.147,z+.369+.047*(j%2)),.013,chocolate,6);
      disc(x+t,-.16,k,.013,chocolate,8,1.356);
    }
    rod(v(x+.067,-.148,z+.481),v(x+.111,-.148,z+.658),.021,caramel,6);
    for(let j=0;j<4;j++)rod(v(x+.061+j*.01,-.169,z+.513+j*.035),v(x+.091+j*.01,-.169,z+.5+j*.035),.009,chocolate,5);
  }else{
    rod(v(x+.044,-.143,z+.415),v(x+.117,-.143,z+.569),.036,chili,7,.008);
    for(let j=0;j<4;j++)disc(x+.04+j*.014,-.164,z+.427+j*.033,.009,wheat,6);
  }
}
function spiral(x,z){
  B(x-.128,-.117,z,x+.126,-.107,z+.136,crust);
  for(let j=0;j<4;j++){
    const h=z+.116+.135*j;
    const w=.133-.009*j;
    for(let k=0;k<19;k++){
      const angle=i=>(i*.105+.509)*Math.PI;
      const point=(a,rise)=>v(x+w*Math.cos(a),-.154+.028*Math.sin(a),h+rise+.135*(a-1.594)/6.283);
      const a=angle(k),b=angle(k+1);
      const m=Math.sin(a)>0?beef:Math.cos(a)>.25?wheat:caramel;
      quad(point(a,-.043),point(b,-.043),point(b,.043),point(a,.043),m);
      quad(point(a,.043),point(b,.043),point(b,.057),point(a,.057),paper);
      quad(point(a,-.057),point(b,-.057),point(b,-.043),point(a,-.043),crust);
    }
  }
}
function sandwich(x,z){
  disc(x,-.119,z+.124,.293,caramel,26,.389);
  disc(x,-.122,z+.232,.324,beef,24,.316);
  for(let i=0;i<23;i++){
    const q=x+.0131*(i-11)*2.018,h=z+.232+.035*Math.sin(i*2.071);
    disc(q,-.125-.001*i,h,.059,[crust,chili,beef][i%3],7,.962+.316*(i%3));
    rod(v(q-.031,-.158,h+.029),v(q+.036,-.158,z+.333),.011,i%2?paper:crust,4);
  }
  for(let j=0;j<15;j++)disc(x+.04*(j-7),-.166,z+.331+.024*Math.cos(j*2),.055,j%2?cream:lettuce,7,.486);
  const q=i=>v(x+.319*Math.cos(i*Math.PI/18),-.171,z+.341+.205*Math.sin(i*Math.PI/18));
  for(let j=0;j<18;j++){
    const a=q(j),b=q(j+1);
    quad(v(a.x,-.171,z+.338),a,b,v(b.x,-.171,z+.338),j<5?crust:j>12?wheat:caramel);
  }
  for(let i=0;i<16;i++){
    const q=x+Math.cos(i*2.4)*.229,h=z+.397+.081*Math.sin(i*.797)**2;
    disc(q,-.175,h,.012,paper,6,.484);
  }
}
function menuGrid(x){
  for(let j=0;j<3;j++)for(let i=0;i<(j===2?4:3);i++){
    const q=x+(i-1)*.193-(j===2?.072:0),z=1.056+j*.192;
    panel(q-.093,q+.093,-.011,z-.091,z+.091,paper);
    panel(q-.087,q+.081,-.015,z+.058,z+.076,j===2?chili:jade);
    if(i===0||i===2&&j>0){
      for(let k=0;k<4;k++)panel(q-.079,q+.054*(k%2?.6:1),-.017,z-.069+k*.033,z-.062+k*.033,metal);
    }else{
      for(const d of pair){
        const u=q+d*.044;
        stripe(u-.018,u+.018,-.017,z-.068,z+.008,.005,crust);
        disc(u,-.021,z+.015,.031,[chili,lemon,jade,walnut][(i+j)%4],9,.832);
      }
    }
  }
}
// https://www.yelp.ca/biz/evas-original-chimneys-toronto
export function evaWindow(p){
  const {a,b,w,head}=p,l=a+.224*w+.071,r=b-1.344,x=(l+r)/2;
  B(l,-.102,.187,r,-.092,.914,smoke);
  frame(l,r,-.115,.184,.934,.029,black,.043);
  B(x-.029,-.119,.183,x+.027,.068,head,ebony);
  B(l,-.121,.903,r,.069,.957,black);
  pastryWrap(l+.283,.233,false);
  pastryWrap(x-.306,.233,true);
  spiral(x+.226,.228);
  sandwich(r-.379,.223);
  // Separate vinyl text, string lights and small menu leaves.
  const q=(x+l)/2,t=(x+r)/2;
  for(const [s,h,w,hgt]of [['EVA’S & CO',2.143,.765,.095],['ICE CREAM',1.886,.586,.072],['BURGERS',1.769,.517,.072],['TACOS',1.652,.389,.072],['VEGAN OPTIONS',1.532,.793,.057]])
    type(s,q,.008,h,w,hgt,luminous,0,0);
  for(let i=0;i<8;i++){
    const q=l+(r-l)*(i+.5)/8;
    const z=head-.181-.061*(i%3);
    rod(v(q,.113,head),v(q+.041,.113,z),.005,metal,4);
    disc(q+.041,.102,z,.018,luminous,7,1.251);
  }
  type('HOME OF THE FAMOUS',t,.012,1.998,.715,.041,paper,0,0);
  type('CHIMNEY CONE',t,.008,1.906,.892,.079,colour(0xe65664,1.18),0,0);
  for(let k=0;k<5;k++)disc(t,.015-.002*k,2.117+k*.043,.097-.014*k,lemon,12,.498);
  menuGrid(t+.063);
  // Gas riser and regulator visible against the taller of the two cones.
  const u=x-.319;
  for(const d of pair)bar(u+.104*d,-.231,.186,.401,.018,metal,8);
  rod(v(u-.131,-.231,.581),v(u+.124,-.231,.581),.031,zinc,7);
  rod(v(u,-.187,.591),v(u,-.286,.591),.079,metal,12);
  disc(u,-.289,.591,.053,zinc,15);
  const door=b-.681;
  type('PREMIUM',door,.387,1.721,.527,.065,paper,3,0);
  type('WITH LOVE',door,.374,2.093,.353,.047,bone,0,0);
  for(const d of pair)disc(door+.067*d,.391,2.188,.068,wine,15);
  quad(v(door,.386,1.991),v(door+.136,.386,2.187),v(door,.386,2.167),v(door-.136,.386,2.187),jade);
}
