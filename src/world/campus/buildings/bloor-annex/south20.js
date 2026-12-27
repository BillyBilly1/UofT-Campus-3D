// OID 138340 is a single survey record for a two-storey corner AND a
// three-storey Bathurst terrace. See docs/bloor-south20.md for the photos.
// Bloor station increases west, Bathurst station increases south from corner.
import {
  B,v,X,Y,Z,face,panel,quad,tri,place,rod,arch,emitter,glazing,
  lead,zinc,ash,cream,brass,oak
} from '../bloor/detail.js';
import {eastShops} from './bathurst.js';
import {fan} from './roofscape.js';
import {typeLine as type} from './shop-type.js';
import {
  colour,metal,ebony,bone,bar,disc,loop,frame,luminous,cool,
  glass,walnut,maple,lemon,wine,jade,paints
} from './shop-millwork.js';
import {bottle,lamp,card,register,counter} from './shop-room.js';

const fixed=glazing(-6),red=colour(0xa74433,.0215),rust=colour(0x803f31,.0215),
  toast=colour(0x62392e,.0215),seam=colour(0x936957,.0214),burgundy=colour(0x3c222a,.34),raised=colour(0x432e27,.42),
  chalk=colour(0xe0d6c4,.0213),sand=colour(0xb49b83,.0212),stone=colour(0xbbaa91,.0212),
  plaster=colour(0xe1cfbc,.0219),tint=colour(0x888477,.37919),night=colour(0x393638,.37923),
  purple=colour(0x7e2dac,1.84),violet=colour(0x552279,.34),honey=colour(0xf6bb46,1.53),
  grapes=colour(0x5534ad,1.72),berry=colour(0x78336d,1.61),led=colour(0xfffaed,2.29),
  edgeLight=colour(0xffebbe,1.42),ice=colour(0xd1efff,2.08),label=colour(0xeee2ce,1.43),
  brioche=colour(0xffc55d,1.62),crust=colour(0xeb812e,1.51),tomatoes=colour(0xc33127,1.43),
  lettuce=colour(0x71a844,1.35),coffee=colour(0x723c2a,1.35),
  gold=colour(0xeeb95b,.34),tangerine=colour(0xe97e22),tomato=colour(0xff1417,2.28),
  neon=colour(0xffee2d,2.13),tan=colour(0xc1a17c,.0219),groove=colour(0xa58261,.0219),
  black=colour(0x18191c,.39),slate=colour(0x605656,.0214),tar=colour(0x464443,.0214);

// Unbroken horizontal courses. Add the perpendicular joints in staggered
// rows and scattered header bricks, clipped against window and door voids.
function brick(a,b,s,t,m){
  if(b-a<.002||t-s<.002)return;
  B(a,0,s,b,.235,t,m);
  for(let j=Math.ceil(s/.088);j*.088+.004<t;j++){
    const z=j*.088;
    panel(a,b,-.002,z,z+.004,seam);
    for(let i=Math.ceil((a+.116*(j%2))/.232);;i++){
      const x=i*.232-.116*(j%2);
      if(x+.004>=b)break;
      panel(x,x+.004,-.003,z+.004,Math.min(z+.088,t),seam);
      if(x+.231<b&&z+.087<t&&(j*11+i*7)%19===1)
        panel(x+.005,x+.231,-.004,z+.005,z+.087,m===red?rust:toast);
    }
  }
}
function wire(x,y,z,u,d,h,m=metal,r=.016){rod(v(x,y,z),v(u,d,h),r,m,6);}
// The lit lens is visible in daylight. Type 5 sends a separate downward
// cone to the exterior reveal and apron only in night mode. Put the optical
// centre below the cap so the cap does not shadow the lamp itself.
function arm(x,z,power){
  B(x-.065,-.051,z-.122,x+.065,.021,z+.13,ebony);
  wire(x,-.04,z,x,-.367,z+.113);
  wire(x,-.368,z+.114,x,-.492,z+.073);
  bar(x,-.486,z-.012,.103,.105,metal,9,.038);
  bar(x,-.486,z-.043,.031,.098,led,10,.092);
  bar(x,-.486,z-.055,.013,.077,ice,10,.089);
  emitter(v(x,-.507,z-.109),4.72,power,0xffefd8,5);
}
function opening(a,b,s,t,n,blind,terrace=false){
  const trim=terrace?raised:ebony,spacing=(b-a)/n;
  // Deep, open reveals and a projecting sill with a separate drip.
  B(a-.009,.042,s,a+.039,.234,t,trim);
  B(b-.039,.042,s,b+.009,.234,t,trim);
  B(a-.052,-.109,s-.089,b+.052,.239,s+.006,terrace?sand:stone);
  B(a-.064,-.129,s-.046,b+.064,.223,s-.031,cream);
  if(terrace){
    B(a-.067,-.063,t,b+.067,.211,t+.184,stone);
    B(a-.083,-.087,t+.161,b+.083,.127,t+.191,chalk);
    for(const x of [a+.108,b-.108])B(x-.047,-.089,s-.168,x+.047,.05,s-.072,sand);
  }
  for(let i=0;i<n;i++){
    const l=a+spacing*i,r=l+spacing,z=terrace?s+.409:t-(spacing>1.5?.532:.446);
    if(i>0)B(l-.091,-.027,s+.005,l+.091,.117,t,toast);
    frame(l,r,.087,s,t,.064,trim,.105);
    panel(l+.032,r-.032,.146,s+.031,t-.03,glass);
    B(l+.044,.063,z-.026,r-.044,.173,z+.031,trim);
    if(terrace||spacing>1.5){
      const x=(l+r)/2;
      B(x-.021,.098,terrace?s:z,x+.021,.18,terrace?z:t,trim);
    }
    B(l+.082,.274,t-blind,r-.086,.284,t-.023,blind>.862?tint:slate);
    B(l+.074,.257,t-blind-.023,r-.079,.299,t-blind+.009,ash);
    for(let k=1;k<blind/.063;k++)panel(l+.088,r-.09,.268,t-blind+k*.063,t-blind+k*.063+.006,lead);
  }
}
function office(a,b,s,t,partition){
  const y=partition?2.9:3.91,c=(a+b)/2;
  B(a,.228,s-.079,b,y,s,slate);
  B(a,.224,t,b,y,t+.076,cream);
  B(a,y,s,b,y+.087,t,partition?night:tint);
  if(partition)B(a,.214,s,a+.075,y,t,plaster);
  const z=s+.806;
  B(c-.663,1.01,z-.053,c+.656,1.592,z,oak);
  for(const x of [c-.597,c+.579])B(x,1.072,s,x+.039,1.492,z-.04,metal);
  B(c-.283,1.253,z+.093,c+.168,1.317,z+.423,ebony);
  B(c-.101,1.257,z,c-.056,1.309,z+.12,lead);
  B(c-.205,1.211,z,c+.028,1.375,z+.016,lead);
  if(partition){
    for(let i=0;i<6;i++){
      const u=b-.78+.068*i;
      B(u,1.9,s+1.18,u+.062,2.121,s+1.41+(i%3)*.043,[sand,lead,walnut][i%3]);
    }
    B(b-.907,1.835,s+1.14,b-.191,2.163,s+1.181,maple);
    B(b-.236,1.884,s,b-.177,2.196,s+1.184,maple);
  }
  B(c-.381,1.704,t-.073,c+.381,1.876,t-.018,metal);
  B(c-.332,1.707,t-.095,c+.331,1.869,t-.068,partition?cream:luminous);
}
// Pale painted band behind the window heads, thin denticulated brick edge
// and folded metal coping, turning through both faces of the diner.
function upper(a,b,holes,h,m){
  let end=a;
  const s=5.1,t=7.67;
  for(const [l,r,n,blind] of holes){
    brick(end,l,4.43,7.137,m);
    brick(l,r,4.43,s,m);
    B(end,0,7.137,l,.234,t,chalk);
    opening(l,r,s,t,n,blind);
    end=r;
  }
  brick(end,b,4.43,7.137,m);
  B(end,0,7.137,b,.234,t,chalk);
  B(a,0,t,b,.234,8.312,chalk);
  for(let i=1;i<=8;i++)panel(a,b,-.003,t+i*.073,t+i*.073+.004,cream);
  for(let u=a+.126;u<b-.093;u+=.172){
    B(u,-.045,8.224,u+.084,.032,8.313,cream);
    B(u,-.037,8.418,u+.081,.021,8.501,m);
  }
  brick(a,b,8.312,h,m);
  B(a,-.067,8.298,b,.235,8.393,stone);
  B(a,-.071,h-.096,b,.288,h,ebony);
  B(a,-.115,h-.042,b,.303,h+.015,metal);
}
function crown(x,h){
  // Circular parapet above 793. The inset roundel is intentionally plain.
  const z=h+.388,r=.961;
  B(x-1.677,-.013,h-.087,x+1.676,.249,z-.117,rust);
  B(x-1.449,-.044,z-.157,x+1.45,.242,z,red);
  B(x-1.524,-.094,z-.053,x+1.526,.289,z+.03,rust);
  for(let j=0;j<24;j++){
    const p=(k,y)=>v(x+Math.cos(k*Math.PI/24)*r,y,z+Math.sin(k*Math.PI/24)*r);
    tri(v(x,-.042,z),p(j,-.042),p(j+1,-.042),red);
    tri(v(x,.249,z),p(j+1,.249),p(j,.249),rust);
    quad(p(j,-.042),p(j,.249),p(j+1,.249),p(j+1,-.042),rust);
  }
  arch(x,.248,z,.846,.122,.351,rust,24);
  arch(x,.183,z,.973,.057,.31,red,24);
  disc(x,-.11,z+.315,.247,rust,24);
  loop(x,-.118,z+.315,.243,.038,red,24);
  for(const dx of [-1.154,1.154]){
    B(x+dx-.135,-.087,h-.048,x+dx+.135,.249,z+.14,rust);
    B(x+dx-.15,-.126,z+.128,x+dx+.15,.258,z+.171,red);
  }
}
function terrace(d,h){
  const joints=[14.45,20.24,25.98,d],sills=[4.52,6.95],tops=[6.211,8.68];
  const offsets=[[.98,3.54],[1.04,3.621],[.938,3.51]];
  for(let j=0;j<3;j++){
    const a=joints[j],b=joints[j+1];
    let end=a;
    for(let k=0;k<2;k++){
      const l=a+offsets[j][k],r=l+(j===2?1.112:1.167);
      brick(end,l,3.841,h,red);
      brick(l,r,3.841,sills[0],red);
      brick(l,r,tops[0],sills[1],red);
      brick(l,r,tops[1],h,red);
      for(let floor=0;floor<2;floor++)
        opening(l,r,sills[floor],tops[floor],1,[.33,1.21,.82,.59,1.113,.407][(floor*3+j*2+k)%6],true);
      end=r;
    }
    brick(end,b,3.841,h,red);
    B(a+.015,-.099,3.819,a+.346,.134,h+.111,rust);
    B(a-.033,-.171,h-.105,a+.392,.193,h+.082,red);
    B(a+.081,-.134,4.212,a+.277,-.073,h-.238,red);
    for(const [s,t] of [[3.921,6.624],[6.634,8.882]])office(a,b,s,t,true);
    if(j<2){
      B(a,-.083,h-.18,b,.28,h-.081,rust);
      for(let x=a+.413;x<b-.105;x+=.211)B(x,-.129,h-.258,x+.103,.042,h-.169,rust);
      B(a,-.15,h-.08,b,.278,h+.012,red);
      B(a,-.184,h+.013,b,.283,h+.063,sand);
    }
  }
  B(joints[2],-.092,h-.172,d,.213,h+.02,rust);
  B(d-.294,-.135,3.815,d,.213,h+.069,rust);
  crown(23.066,h+.039);
}

// Lower storeys. The glass plane lies behind the exterior bead, with a
// transom on its own axis above the doors and individual push bars inside.
function light(a,b,y,s,t,trim=burgundy){
  frame(a,b,y,s,t,.059,trim,.108);
  panel(a+.033,b-.033,y+.07,s+.036,t-.034,fixed);
  B(a+.052,y-.008,s+.043,b-.049,y+.028,s+.068,lead);
}
function entrance(x,width,y,t,n,m){
  const a=x-width*.5,b=x+width*.5;
  B(a-.015,.009,.171,b+.015,y+.132,.201,lead);
  B(a-.024,y-.089,.197,b+.024,y+.124,.209,zinc);
  for(const u of [a,b])B(u-.044,.043,.192,u+.042,y+.113,t,m);
  for(let j=0;j<n;j++){
    const u=a+j*width/n,r=u+width/n,hand=(j===0?r-.132:u+.132);
    light(u,r,y-.07,.201,2.43,m);
    for(const z of [.227,.346])B(u+.032,y-.074,z,r-.032,y+.018,z+.081,m);
    B(u+.03,y+.061,1.204,r-.031,y+.123,1.266,metal);
    for(const z of [.979,1.58])wire(hand,y-.026,z,hand,y-.153,z,zinc,.019);
    wire(hand,y-.159,.926,hand,y-.159,1.631,zinc,.022);
    B(u+.052,y+.029,2.303,u+.386,y+.102,2.382,lead);
    wire(u+.336,y+.096,2.352,u+.407,y+.224,2.418);
  }
  B(a,.048,2.411,b,y+.111,2.46,m);
  light(a,b,.072,2.433,t,m);
}
function lining(a,b,y,s,t,m){
  B(a,y,s,b,y+.146,t,m);
  for(let x=a+.029;x<b-.016;x+=.067)
    B(x,y-.019,s+.024,x+.027,y+.018,t-.022,tan);
  B(a,y-.043,s,b,y+.18,s+.048,slate);
}
function caseLight(a,b){
  lining(a,b,.004,.137,1.062,groove);
  B(a-.053,-.097,1.024,b+.051,.199,1.106,burgundy);
  B(a-.036,-.076,1.102,b+.034,.186,1.128,metal);
  light(a,b,.052,1.106,3.282);
}
// Lit poster faces are original bas-reliefs. No photographic texture.
function burger(x,y,z,r,lit=true){
  const bun=lit?brioche:gold,skin=lit?crust:tangerine;
  disc(x,y,z+r*.408,r,skin,17,.463);
  disc(x,y-.004,z+r*.456,r*.947,bun,18,.42);
  disc(x,y-.003,z-r*.501,r*.983,skin,17,.329);
  disc(x,y-.006,z-r*.449,r*.964,bun,16,.276);
  for(const [k,m]of [[-.305,raised],[-.196,lit?coffee:walnut],[-.089,honey],[.024,lit?tomatoes:wine],[.154,lit?lettuce:jade]])
    disc(x,y-.012,z+r*k,r*(k>.13?1.05:.993),m,12,.126);
  for(let i=0;i<7;i++)disc(x+r*(i-3)*.218,y-.009,z+r*(.58+(i%2)*.104),r*.052,lit?label:bone,5,.53);
}
function poster(x,z,w,h,kind){
  const a=x-w/2,b=x+w/2;
  B(a,-.092,z,b,.031,z+h,ebony);
  frame(a,b,-.128,z,z+h,.029,metal);
  panel(a+.034,b-.034,-.123,z+.033,z+h-.03,[grapes,purple,berry,grapes,grapes,purple][kind]);
  for(const u of [a+.035,b-.045])panel(u,u+.011,-.125,z+.052,z+h-.05,edgeLight);
  if(kind===0){
    type('SHAKES',x,-.129,z+h*.864,w*.714,h*.074,honey,1,0);
    for(let i=0;i<3;i++)for(let k=0;k<3;k++){
      const u=x+(i-1)*.253*w,s=z+h*(.167+k*.219),m=[cream,honey,paints[5],gold,paints[7]][(k+2*i)%5];
      panel(u-.054,u+.051,-.132,s,s+.166,m);
      disc(u,-.134,s+.176,.067,luminous,11,.881);
      wire(u,-.141,s+.16,u+.028,-.142,s+.263,tangerine,.008);
    }
  }else{
    if(kind===1){
      type('MINI',x,-.133,z+h*.882,w*.535,h*.064,honey,1,0);
      type('TWIN',x,-.132,z+h*.789,w*.747,h*.082,luminous,1,0);
      burger(x,-.136,z+h*.587,w*.267);
      burger(x,-.137,z+h*.31,w*.288);
    }else if(kind===3){
      // Left Bloor poster, separated from the indoor digital menus.
      type('BBQ CHEESE',x,-.139,z+h*.819,w*.727,h*.044,luminous,1,0);
      burger(x,-.14,z+h*.617,w*.354);
      panel(x-.279*w,x+.273*w,-.134,z+h*.402,z+h*.433,edgeLight);
      burger(x,-.137,z+h*.259,w*.231);
    }else if(kind===4){
      type('ALL DAY',x,-.139,z+h*.844,w*.695,h*.053,luminous,1,0);
      type('BREAKFAST',x,-.139,z+h*.769,w*.743,h*.053,edgeLight,1,0);
      disc(x,-.134,z+h*.464,w*.37,brioche,14,.921);
      disc(x-w*.077,-.143,z+h*.529,w*.267,label,12,.849);
      disc(x-w*.061,-.145,z+h*.545,w*.117,crust,10,.861);
      for(let j=0;j<3;j++)panel(x-w*.264,x+w*.213,-.132,z+h*(.189+j*.028),z+h*(.202+j*.028),label);
    }else if(kind===5){
      for(let j=0;j<3;j++){
        const zz=z+h*(.247+j*.253),u=j%2?x-.157*w:x+.159*w;
        burger(u,-.14,zz,w*.182);
        for(let k=0;k<3;k++)panel(2*x-u-w*.128,2*x-u+w*(.161-k*.032),-.133,zz+.036*k,zz+.017+.036*k,k===2?honey:label);
      }
    }else{
      burger(x,-.136,z+h*.613,w*.371);
      type('CREAMY',x,-.141,z+h*.352,w*.548,h*.047,label,1,0);
      type('MUSHROOM',x,-.141,z+h*.293,w*.794,h*.044,honey,1,0);
      for(let j=0;j<3;j++)panel(x-w*.329,x+w*(.292-.034*j),-.131,z+h*(.161+j*.029),z+h*(.171+j*.029),j?label:honey);
    }
  }
  panel(a+.039,b-.038,-.13,z+h*.039,z+h*.105,crust);
  for(let i=0;i<6;i++)panel(x+w*(i-3)*.087,x+w*((i-3)*.087+.061),-.133,z+.058*h,z+.087*h,label);
}
function dinerSign(x,width){
  B(x-width*.5,-.212,3.393,x+width*.5,.07,4.267,violet);
  frame(x-width*.5,x+width*.5,-.248,3.393,4.267,.036,metal,.059);
  panel(x-width*.5+.027,x+width*.5-.027,-.234,3.42,4.245,purple);
  const u=x-.082;
  disc(u,-.253,3.814,.353,honey,27,1.041);
  loop(u,-.262,3.814,.343,.024,luminous,26,1.036);
  for(let i=0;i<4;i++)wire(u-.105+i*.052,-.287,3.919,u-.04+i*.052,-.287,4.056,luminous,.013);
  wire(u-.114,-.287,3.946,u+.05,-.287,3.946,luminous,.018);
  wire(u-.185,-.286,3.596,u-.028,-.287,3.949,luminous,.03);
  type('The',x-width*.328,-.269,3.994,width*.078,.12,luminous,5,.039,metal);
  type('Fancy',x-width*.237,-.274,3.763,width*.239,.293,luminous,5,.042,ebony,.025,0,.046);
  type('Burger',x+width*.216,-.274,3.835,width*.252,.306,luminous,5,.042,ebony,.023,0,.042);
}
// Hanging oval neon, with its back shield behind the glass. No light
// cast through the whole shop by the red tubes.
function neonOpen(x,z){
  B(x-.261,.249,z-.137,x+.262,.293,z+.131,black);
  loop(x,.224,z,.312,.019,grapes,26,.56);
  loop(x,.219,z,.286,.008,ice,26,.503);
  type('OPEN',x,.207,z,.433,.128,tomato,0,.026);
  for(const u of [x-.189,x+.187])wire(u,.268,z+.119,u,.264,3.274,ebony,.006);
}
function counterDisplay(){
  for(const [j,x] of [9.847,10.671].entries()){
    const y=.659;
    B(x-.408,y,2.108,x+.408,y+.113,3.142,black);
    panel(x-.378,x+.378,y-.008,2.145,3.104,j?purple:grapes);
    for(const dx of [-.286,.286])bar(x+dx,y+.063,3.125,.701,.015,metal);
    for(let k=0;k<2;k++){
      const u=x-.178+k*.357;
      panel(u-.151,u+.148,y-.013,2.996,3.049,j?honey:label);
      for(let i=0;i<7;i++){
        const z=2.221+i*.112;
        const v=u+.152-(i%3)*.021;
        panel(u-.068,v,y-.014,z+.054,z+.068,i%3?label:brioche);
        panel(u-.07,v-.018,y-.014,z+.026,z+.037,label);
        disc(u-.116,y-.018,z+.039,.041,i%2?crust:honey,7,.787);
      }
    }
  }
  neonOpen(9.724,2.893);
}
// Darker printed door cards hang below the sight line, separate from the
// backlit exterior menus. Artwork and small lettering are approximate.
function placard(x,y,z,w,h){
  const a=x-w/2,b=x+w/2;
  B(a,y,z,b,y+.012,z+h,burgundy);
  for(const u of [x-.131,x+.13])wire(u,y+.006,z+h-.014,u,y+.006,y>.4?2.394:3.237,metal,.004);
  panel(a+.009,b-.009,y-.003,z+.011,z+h-.009,violet);
  for(const dx of [-.094,.091]){
    const u=x+dx;
    panel(u-.055,u+.055,y-.008,z+.807*h,z+.863*h,bone);
    disc(u,y-.012,z+.514*h,w*.163,dx<0?gold:tan,9,.814);
    panel(u-.047,u+.049,y-.013,z+.239*h,z+.272*h,cream);
  }
  panel(x-.328*w,x+.357*w,y-.013,z+.117*h,z+.14*h,cream);
}
function bloorDiner(w,m){
  for(const [a,b]of [[8.405,9.255],[11.261,11.966],[13.704,w]]){
    brick(a,b,1.071,3.282,m);
    lining(a,b,.004,.137,1.071,groove);
  }
  brick(8.405,w,3.282,4.43,m);
  caseLight(9.255,11.261);
  entrance(12.835,1.738,.3,3.282,2,burgundy);
  B(9.294,.021,1.975,11.206,.142,2.03,burgundy);
  B(10.256,.027,1.092,10.319,.141,1.99,burgundy);
  for(const x of [8.826,11.614,14.161,15.182])poster(x,1.119,x===11.614?.643:.739,1.604,x<9?3:x<14?2:x<15?0:1);
  type('24',14.109,-.105,3.172,.68,.547,tomato,1,.082,violet);
  type('HRS',14.117,-.104,2.801,.704,.176,tomato,1,.079,wine);
  B(12.308,.233,2.534,13.273,.288,2.805,burgundy);
  type('OPEN',12.753,.204,2.652,.539,.152,tomato,0,.034);
  B(12.083,.341,3.04,13.584,.666,3.122,metal);
  B(12.128,.348,3.023,13.534,.627,3.055,led);
  emitter(v(12.839,.486,2.971),3.767,7.433,0xffdfbc,5);
  counterDisplay();
  placard(12.405,.436,.774,.391,.568);
  placard(13.267,.437,.783,.403,.518);
  dinerSign(11.62,3.852);
  for(const x of [8.694,13.721,15.436])arm(x,4.269,x===15.436?9.8:15.4);
}
function bathurstDiner(m){
  const intervals=[[.736,3.112],[3.954,6.178],[7.67,9.827]];
  let end=0;
  for(const [a,b]of intervals){
    brick(end,a,1.071,3.282,m);
    lining(end,a,.004,.137,1.071,groove);
    caseLight(a,b);
    end=b;
  }
  brick(end,11.02,1.071,3.282,m);
  lining(end,11.02,.004,.137,1.071,groove);
  brick(11.02,14.45,2.412,3.282,m);
  brick(11.02,11.324,.151,2.412,m);
  brick(12.412,14.45,.151,2.412,m);
  brick(0,14.45,3.282,4.43,m);
  B(11.324,.096,.176,12.412,.219,2.412,lead);
  frame(11.316,12.422,.017,.173,2.432,.057,metal);
  B(11.425,.027,1.11,11.542,.104,1.279,zinc);
  wire(11.501,.019,1.173,11.704,.017,1.173,ash,.021);
  B(12.669,-.081,.177,13.964,.039,2.543,walnut);
  for(let x=12.713;x<13.946;x+=.108)panel(x,x+.009,-.085,.182,2.518,raised);
  for(const [x,k]of [[.368,1],[3.517,3],[7.062,4],[10.348,5]])poster(x,1.135,.667,1.611,k);
  dinerSign(3.681,4.422);
  neonOpen(2.187,2.882);
  placard(1.313,.257,1.445,.479,.784);
  placard(2.591,.257,1.422,.465,.802);
  placard(8.232,.26,1.339,.426,.689);
  for(const x of [.383,5.913,10.575])arm(x,4.268,x===.383?10.3:15.4);
  wire(10.599,-.063,.171,10.599,-.065,4.28,lead,.024);
  wire(7.003,-.05,3.336,13.944,-.05,3.336,metal,.021);
  wire(13.944,-.05,3.336,13.944,-.05,6.896,metal,.021);
  disc(10.377,-.137,3.082,.302,edgeLight,18);
  type('24',10.377,-.146,3.138,.371,.209,tomatoes,1,0);
  type('HRS',10.377,-.146,2.968,.327,.091,tomatoes,1,0);
}

// Behind both faces of the corner room, leave an uninterrupted sightline
// from the Bloor doors to the broad Bathurst windows.
function dinerRoom(w){
  B(8.359,.074,.15,8.456,14.45,3.931,plaster);
  B(8.358,14.336,.15,w-.071,14.474,3.93,cream);
  B(8.371,.074,3.826,w-.073,14.417,3.957,plaster);
  for(let j=0;j<24;j++)face(v(8.456,.237+j*.588,.188),X.scale(w-8.555),Y.scale(.007),ash);
  for(let x=8.691;x<w-.066;x+=.588)face(v(x,.123,.187),X.scale(.007),Y.scale(14.18),ash);
  for(let y=1.09;y<13.729;y+=2.604){
    for(const x of [10.007,13.731]){
      B(x-.777,y,3.749,x+.777,y+.136,3.841,lead);
      B(x-.733,y+.013,3.725,x+.736,y+.127,3.757,luminous);
    }
  }
  counter(8.572,11.15,2.863,1.166,tan,metal);
  register(10.412,2.932,1.165);
  for(let j=0;j<8;j++){
    const u=8.967+.014*(j%2);
    bar(u,3.058,1.166+j*.013,.155,.061,bone,8,.079);
  }
  card(9.538,2.922,1.169,.278,.301,violet,bone);
  B(8.464,4.32,.178,11.622,4.412,3.826,plaster);
  B(8.48,3.68,.191,11.521,4.321,1.143,zinc);
  B(8.51,3.664,1.127,11.519,4.311,1.193,lead);
  for(let j=0;j<4;j++)bottle(10.585+.117*j,3.773,1.198,.299,[lemon,wine,bone,jade][j]);
  for(let j=0;j<3;j++){
    const x=9.013+j*1.009;
    B(x-.492,3.781,2.266,x+.496,3.939,3.28,ebony);
    panel(x-.452,x+.451,3.773,2.311,3.246,j===1?burgundy:purple);
    burger(x+.006,3.766,2.918,.189);
    for(let k=0;k<7;k++){
      const z=2.389+k*.043;
      panel(x-.363,x+.161+(k*3%5)*.038,3.763,z,z+.013,k===6?honey:luminous);
      panel(x+.331,x+.386,3.765,z,z+.013,honey);
    }
  }
  // Stools, drink rail and individual folded tent cards below the windows.
  for(const [s,t]of [[1.186,2.84],[4.24,5.836],[7.961,9.624]]){
    B(w-.612,s,1.091,w-.173,t,1.178,maple);
    for(const y of [s+.297,t-.294]){
      B(w-.561,y,.188,w-.267,y+.053,1.096,metal);
      bar(w-1.018,y,.184,.047,.181,ebony);
      bar(w-1.018,y,.213,.641,.041,metal);
      bar(w-1.018,y,.833,.088,.204,violet,11);
      B(w-1.293,y-.021,.411,w-.891,y+.018,.449,zinc);
    }
    card(w-.383,(s+t)/2,1.179,.137,.161,violet,honey);
  }
  B(8.529,5.112,.184,9.104,10.506,.634,violet);
  B(8.517,5.112,.596,8.723,10.506,1.322,burgundy);
  for(let i=0;i<3;i++){
    const y=5.986+1.814*i;
    B(9.146,y-.446,1.007,10.184,y+.451,1.092,maple);
    bar(9.701,y,.187,.821,.071,metal);
    B(9.462,y-.189,.186,9.93,y+.191,.23,metal);
    card(9.545,y+.185,1.093,.217,.234,violet,lemon);
    for(let j=0;j<2;j++)bottle(9.318,y+.178*j,1.093,.204,[lemon,wine][j]);
    lamp(9.621,y,3.835,.862,'bell',violet);
  }
  // Downlights over the front and side counters. The indoor emitters
  // stay inside the walls. The half-height glazed returns remain open.
  B(8.564,2.774,1.075,11.132,2.814,1.101,edgeLight);
  B(8.566,2.793,1.001,11.132,2.899,1.11,metal);
  emitter(v(10.236,1.767,2.54),4.932,7.807,0xffdfb2,2);
  for(const y of [1.946,5.103,8.957]){
    B(w-1.602,y-.502,3.274,w-1.488,y+.499,3.329,metal);
    B(w-1.593,y-.471,3.253,w-1.497,y+.471,3.279,led);
    for(const s of [-.392,.392])bar(w-1.551,y+s,3.321,.51,.012,metal);
  }
  emitter(v(13.618,6.173,2.581),5.131,5.072,0xffefcc,2);
}
function vape(m){
  // The city setback affects this ENTIRE end bay, including its upper.
  brick(0,.667,.134,3.309,m);
  brick(1.765,2.011,.134,3.309,m);
  brick(5.032,5.672,.134,3.309,m);
  brick(0,5.672,3.309,4.43,m);
  brick(2.011,5.032,.128,.932,m);
  entrance(1.216,1.098,.693,3.309,1,black);
  light(2.011,5.032,.08,.925,3.309,black);
  B(2.01,.048,2.673,5.035,.203,2.739,black);
  B(2.014,-.051,.859,5.049,.274,.951,ebony);
  B(.358,-.174,3.326,5.327,.105,4.316,black);
  // The small red illuminated device in the east window is partly hidden.
  loop(4.617,.231,1.427,.117,.025,tomato,16,.943);
  B(4.577,.241,.991,4.659,.282,1.336,tomato);
  B(4.538,.204,.959,4.705,.321,.997,black);
  frame(.342,5.343,-.198,3.301,4.336,.038,ebony,.11);
  type('VAPE',3.55,-.249,4.038,1.654,.335,neon,1,.088,black);
  type('WORLD',3.55,-.249,3.596,2.183,.358,ice,1,.088,black);
  disc(1.386,-.21,3.829,.378,lead);
  loop(1.386,-.222,3.829,.382,.054,cream);
  loop(1.386,-.23,3.829,.191,.031,honey,16,1.778);
  loop(1.386,-.236,3.829,.336,.031,honey,16,.445);
  wire(1.391,-.242,3.478,1.391,-.241,4.173,honey,.013);
  wire(1.046,-.244,3.83,1.731,-.244,3.83,honey,.012);
  for(const x of [.474,2.442,5.211])arm(x,4.321,11.8);
  // Opaque upper blind leaves the lower display and its depth visible.
  B(2.061,.238,2.319,4.987,.276,3.271,sand);
  B(2.051,.221,2.288,4.997,.285,2.341,oak);
  B(.098,4.372,.163,5.611,4.475,3.682,night);
  B(.037,.152,3.579,5.622,4.379,3.698,metal);
  B(5.577,.116,.136,5.676,5.423,3.64,slate);
  B(2.121,.465,.19,4.91,1.17,1.039,ebony);
  for(const z of [1.038,1.352,1.698]){
    B(2.108,.399,z,4.929,1.175,z+.041,metal);
    B(2.144,.38,z+.024,4.894,.424,z+.04,cool);
  }
  for(let i=0;i<13;i++){
    const x=2.272+i*.202;
    for(let j=0;j<3;j++){
      const z=[1.079,1.393,1.739][j],y=.592+.167*j,c=paints[(Math.floor(i/3)*3+j)%12];
      if(j===0&&i%2)card(x,y,z,.154,.128,bone,black);
      else{
        const h=.188+.031*((i+j)%3);
        B(x-.064,y,z,x+.071,y+.103,z+h,c);
        panel(x-.055,x+.05,y-.005,z+.018,z+.06,cream);
        panel(x-.045,x+.018,y-.006,z+h-.05,z+h-.025,black);
      }
    }
  }
  for(let j=0;j<4;j++){
    const s=.887+.442*j;
    B(.516,3.911,s,5.113,4.369,s+.041,walnut);
    for(let i=0;i<18;i++){
      const u=.617+.246*i;
      B(u,4.004,s+.04,u+.196,4.237,s+.312+(j*i%4)*.019,paints[(j+Math.floor(i/4))%12]);
      panel(u+.025,u+.171,3.997,s+.081,s+.143,bone);
    }
  }
  counter(2.301,5.283,2.263,1.142,metal,maple,'panel');
  register(2.743,2.381,1.143);
  // The lamp over the recessed entrance and a diffused, concealed strip
  // at the lower edge of the blind reveal the stock without lighting brick.
  B(.729,.239,3.274,1.689,.718,3.309,metal);
  B(.829,.352,3.249,1.589,.576,3.276,led);
  B(2.084,.248,2.271,4.966,.333,2.296,ice);
  emitter(v(1.219,.42,3.177),3.791,7.22,0xffebce,5);
  emitter(v(3.536,.425,2.18),2.598,2.51,0xe0ebff,2);
  lamp(3.621,1.147,3.62,.484,'tube',ash);
  emitter(v(3.138,1.971,2.221),4.443,4.215,0xe8ebff,2);
}
function lobby(m){
  brick(5.672,5.911,.132,4.43,m);
  brick(8.182,8.405,.132,4.43,m);
  brick(5.911,8.182,3.621,4.43,m);
  for(const [a,b]of [[5.879,7.038-.652],[7.038+.652,8.191]]){
    B(a,-.042,.177,b,.966,3.613,sand);
    for(let j=0;j<10;j++)B(a,-.117,.181+.34*j,b,.057,.516+.34*j,chalk);
    B(a-.009,-.155,.16,b+.006,.043,.42,stone);
    B(a-.038,-.163,3.334,b+.033,.062,3.499,cream);
    for(let x=a+.078;x<b-.066;x+=.084)panel(x,x+.012,-.123,.551,3.24,cream);
  }
  B(5.829,-.139,3.417,8.243,.956,3.81,chalk);
  B(5.762,-.173,3.763,8.303,.226,3.881,cream);
  B(6.388,.115,3.042,7.688,.943,3.439,black);
  type('565',7.038,-.201,3.603,.652,.198,black,3,.074,lead,.01,.058);
  entrance(7.038,1.302,.907,3.057,1,ebony);
  B(6.639,.238,3.007,7.434,.542,3.051,metal);
  B(6.731,.263,2.996,7.351,.506,3.015,edgeLight);
  emitter(v(7.038,.333,2.952),3.54,6.77,0xffe5bf,5);
  B(5.676,.966,.165,6.253,6.253,4.431,plaster);
  B(7.849,.954,.165,8.377,6.279,4.419,plaster);
  B(6.179,6.234,.191,7.882,6.326,4.438,tint);
  for(let j=0;j<18;j++){
    const y=1.497+.261*j,z=.193+.178*(j+1);
    B(6.251,y,.183,7.86,y+.274,z,slate);
    B(6.24,y-.021,z-.027,7.865,y+.134,z+.007,stone);
  }
  for(const x of [6.315,7.76])wire(x,1.475,1.239,x,6.173,4.426,brass,.033);
  for(const s of [1.272,2.649]){
    B(6.267,1.356,s,6.305,1.627,s+.385,lead);
    B(6.303,1.381,s+.031,6.35,1.592,s+.355,luminous);
  }
}

// George's has a right-hand recessed entrance and a separate apartment
// door immediately to its south. Widths are scaled from the angled photo.
function george(){
  const a=14.45,b=20.24;
  B(a,.021,.18,a+.494,.97,3.84,gold);
  B(18.948,.025,.163,19.263,1.02,3.841,gold);
  B(19.207,.047,.168,19.321,.659,2.811,chalk);
  B(20.09,.047,.168,b,.661,2.836,chalk);
  B(19.273,.169,.239,20.166,.35,2.744,tint);
  B(19.316,.131,.267,20.111,.301,2.337,black);
  frame(19.259,20.2,.047,.177,2.374,.077,bone,.084);
  for(let j=0;j<2;j++)for(let k=0;k<3;k++){
    const x=19.391+j*.323,z=.452+k*.592;
    frame(x,x+.275,.1,z,z+.492,.022,metal);
    panel(x+.02,x+.255,.118,z+.022,z+.463,ebony);
  }
  B(19.283,.056,.209,20.196,.179,.437,zinc);
  wire(19.939,.147,1.141,19.939,-.036,1.141,zinc,.038);
  type('795',19.691,.05,2.521,.384,.169,ebony,3,.032);
  B(19.229,-.158,.106,20.221,.336,.229,stone);

  B(14.724,.027,.177,18.011,.195,.975,sand);
  for(let i=0;i<9;i++){
    const x=14.781+i*.354;
    B(x,-.027,.175,x+.349,.067,.55,[stone,sand,ash][i%3]);
  }
  B(a+.048,-.043,.508,17.99,.043,.817,wine);
  B(14.878,-.098,.894,18.042,.217,.998,cream);
  B(14.884,-.105,.982,18.019,.256,1.027,gold);
  light(14.89,18.014,.061,1.002,2.802,zinc);
  B(16.421,.04,1.044,16.485,.16,2.806,zinc);
  B(14.92,.053,2.211,16.447,.169,2.262,zinc);
  // Wall AC, cage, return grille, condensate and service pipes.
  B(14.982,-.456,2.247,15.718,.288,2.785,bone);
  panel(15.011,15.693,-.46,2.283,2.742,lead);
  for(let i=0;i<13;i++){
    const u=15.029+.053*i;
    B(u,-.473,2.272,u+.009,-.448,2.759,zinc);
  }
  for(let j=0;j<10;j++)panel(15.015,15.704,-.477,2.289+.048*j,2.296+.048*j,zinc);
  for(let k=0;k<11;k++)B(14.966,-.42,2.271+.041*k,14.99,.025,2.284+.041*k,lead);
  for(const x of [15.07,15.637])wire(x,-.408,2.248,x,.021,2.099,metal,.016);
  for(const x of [15.165,15.484])bar(x,-.131,.194,.496,.024,raised);
  wire(15.154,-.134,.679,15.507,-.134,.679,raised,.026);
  wire(15.172,-.142,.558,15.177,-.231,.563,zinc,.081);

  B(18.022,.145,.165,18.081,.923,2.793,zinc);
  B(18.876,.113,.157,18.965,.953,2.831,wine);
  entrance(18.484,.88,.876,2.798,1,lead);
  B(18.018,-.051,2.278,18.977,.992,2.329,raised);
  B(18.036,-.174,.104,18.986,.944,.196,stone);
  B(14.829,-.113,2.767,b,.244,3.821,metal);
  panel(14.883,20.182,-.12,2.813,3.77,plaster);
  panel(14.919,20.141,-.125,2.826,3.446,bone);
  type('The Original',15.832,-.134,3.581,1.626,.192,ebony,3,0,ebony,.121,.03,.047);
  type('GEORGE’S DELI & B.B.Q',17.526,-.143,3.214,5.008,.319,black,3,.021,lead);
  type('HOMEMADE BURGERS',15.778,-.137,2.917,1.559,.086,wine,1,0,wine,.103);
  type('CHEESE BURGERS',17.173,-.137,2.917,1.112,.086,wine,1,0,wine,.101);
  type('BANQUET BURGERS',18.363,-.137,2.917,1.173,.086,wine,1,0,wine,.101);
  type('FRIES ONION RINGS',19.531,-.137,2.917,1.094,.086,wine,1,0,wine,.101);
  B(17.951,-.113,3.828,18.037,.058,4.324,metal);
  for(const z of [3.493,4.208])wire(18,-.078,z,18,-1.014,z,lead,.024);
  B(17.961,-1.071,3.486,18.056,-.342,4.253,ebony);
  B(17.949,-1.039,3.519,18.066,-.376,4.225,plaster);

  // Physical window placards, edged neon and counter with covered trays.
  B(16.829,.205,2.012,17.648,.267,2.369,metal);
  type('OPEN',17.231,.183,2.198,.681,.197,tomato,0,.024,violet);
  wire(16.899,.174,2.074,17.578,.176,2.074,cool,.009);
  type('THE BEST',15.332,.037,1.789,.717,.135,wine,0,.018,bone,.023,0,.262);
  type('CHICKEN',16.059,.037,1.787,.734,.135,wine,0,.018,bone,.021,0,-.25);
  type('IN TOWN',15.763,.037,1.548,.715,.104,wine,0,.018,bone);
  for(const [x,u,r,c]of [[15.328,.653,.154,gold],[16.829,.576,.218,tangerine],[17.625,.581,.176,jade]]){
    const y=.198;
    B(x-u*.5,y,1.058,x+u*.5,y+.013,1.679,bone);
    panel(x-.416*u,x+.418*u,y-.006,1.586,1.631,wine);
    if(x<16)burger(x,y-.012,1.342,r,false);
    else{
      disc(x,y-.011,1.319,r,cream,12,.694);
      for(let i=0;i<9;i++)disc(x+r*.474*Math.cos(i*1.5),y-.015-i*.001,1.287+r*.333*Math.sin(i*1.5),r*.344,i%3?c:gold,7,.641);
    }
  }
  B(a,.242,.105,b,5.946,.186,stone);
  B(a,.226,2.823,b,5.911,2.939,sand);
  B(a,.328,.181,a+.106,5.944,2.909,cream);
  B(19.108,.278,.16,19.23,5.937,3.939,wine);
  B(19.2,.37,.19,b,5.914,3.833,cream);
  B(a,5.784,.138,b,5.951,2.859,tint);
  counter(14.679,17.741,1.681,1.119,walnut,zinc,'panel');
  register(17.374,1.743,1.121);
  B(14.839,1.799,1.579,16.926,2.291,1.641,lead);
  for(const x of [14.872,15.674,16.871])bar(x,1.859,1.114,.486,.019,zinc);
  for(let i=0;i<4;i++){
    const x=14.964+.449*i;
    B(x,1.807,1.12,x+.419,2.164,1.214,zinc);
    for(let k=0;k<5;k++)bar(x+.084+k*.058,1.916,1.215,.073,.057,k===3?walnut:tangerine,6,.03);
  }
  for(let j=0;j<3;j++){
    const x=15.126+1.231*j;
    B(x-.531,4.652,1.88,x+.534,4.77,2.566,walnut);
    panel(x-.505,x+.505,4.647,1.911,2.541,plaster);
    for(let k=0;k<9;k++)panel(x-.417,x+.417-(k%3)*.085,4.643,2.014+.051*k,2.028+.051*k,k===8?wine:lead);
    lamp(x,1.05,2.857,.294,'tube',cream);
  }
  emitter(v(16.783,1.596,2.108),4.354,4.196,0xffdea4,2);
}

// The ward dataset merges the rear shops and one short jog under the
// adjoining party wall. Keep the 1.12 m front step and staggered east rear.
// Survey height controls the main plate. The brick crest projects above it.
function mass(w,d,h,m){
  const floors=[[0,1.12,5.672],[1.12,10.69,0],[10.69,15.1,4.79],[15.1,20.68,3.055],[20.68,d,2.31]];
  for(let j=0;j<floors.length;j++){
    const [a,b,u]=floors[j];
    B(u,a,.098,w,b,.184,j>2?ash:stone);
    B(u,a,h-.297,w,b,h-.119,tar);
    B(u,a,.139,u+.124,b,h,m);
    B(u-.026,a,h-.039,u+.172,b,h+.023,lead);
    if(j>0){
      const prev=floors[j-1][2];
      if(j>1)B(Math.min(prev,u),a-.098,.142,Math.max(prev,u),a+.059,h,m);
      B(Math.min(prev,u),a-.116,h-.027,Math.max(prev,u),a+.073,h+.018,lead);
    }
    for(let x=u+.41;x<w-.446;x+=.894)B(x,a,h-.119,x+.019,b,h-.111,slate);
  }
  B(4.804,14.349,h-.127,w-.191,14.498,h+.284,rust);
  B(4.796,14.288,h+.276,w-.168,14.536,h+.329,lead);
  B(5.644,-.008,7.137,5.812,1.126,8.312,chalk);
  B(5.65,-.093,8.315,5.82,1.129,8.389,cream);
  B(5.579,-.095,h-.095,5.848,1.126,h,metal);
  B(5.647,.017,.171,5.802,1.146,4.43,raised);
  for(const [x,y,r]of [[8.2,17.5,.628],[4.6,24.3,.506]]){
    B(x-r-.034,y-r-.045,h-.122,x+r+.034,y+r+.045,h+.525,zinc);
    fan(x,y,h+.528,r);
    for(let k=0;k<7;k++)panel(x-r+.044,x+r-.041,y-r-.054,h-.034+k*.065,h-.005+k*.065,lead);
  }
  for(const [x,y]of [[12.89,2.1],[9.65,11.31],[12.757,21.52]]){
    bar(x,y,h-.135,.542,.116,lead,10);
    bar(x,y,h+.252,.153,.19,zinc,11,.091);
  }
  // Rear service return and the two upper rows above it are inferred.
  place(v(w,d),X.scale(-1),()=>{
    const length=w-2.31;
    B(0,.032,.131,length,.196,9.088,rust);
    B(0,-.081,9.049,length,.212,9.137,lead);
    for(let i=0;i<3;i++){
      const x=1.736+i*4.199;
      B(x-.62,-.057,.187,x+.62,.069,2.631,lead);
      frame(x-.694,x+.695,-.086,.164,2.681,.076,ash);
      wire(x+.481,-.117,1.079,x+.481,-.118,1.511,zinc,.026);
      for(const z of [4.502,6.919]){
        for(const dx of [-.737,.736]){
          const a=x+dx-.51,b=x+dx+.51;
          B(a,-.041,z,b,.055,z+1.451,night);
          panel(a,b,-.056,z,z+1.454,glass);
          frame(a,b,-.12,z,z+1.488,.059,stone);
          B(a,-.128,z+.521,b,-.051,z+.573,lead);
          B(a-.062,-.178,z-.048,b+.071,.126,z+.02,sand);
        }
      }
      bar(x+1.514,-.129,.227,8.842,.057,zinc,7);
    }
  });
}
export function corner565(w,d,h,m){
  mass(w,d,h,m);
  place(v(0,1.12),X,()=>{
    vape(m);
    upper(0,5.672,[[1.312,3.993,1,1.132]],h,m);
    office(.075,5.672,4.43,8.406,true);
  });
  lobby(m);
  bloorDiner(w,m);
  dinerRoom(w);
  upper(5.672,w,[[6.431,7.563,1,.331],[9.867,10.972,1,.451],[12.992,14.121,1,.282]],h,m);
  office(5.672,8.428,4.43,8.406,true);
  office(8.428,11.754,4.43,8.406,false);
  office(11.754,w,4.43,8.406,false);
  place(v(w,0),Y,()=>{
    bathurstDiner(m);
    upper(0,14.45,[[1.167,2.255,1,.472],[4.029,5.144,1,1.079],[7.201,8.322,1,.346],[10.668,13.61,3,.514]],h,m);
    office(3.926,6.365,4.43,8.406,false);
    office(6.365,9.571,4.43,8.406,true);
    office(9.571,14.45,4.43,8.406,true);
    george();
    eastShops();
    terrace(d,h+.248);
  });
}
