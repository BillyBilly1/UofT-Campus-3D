import {openSide} from './corner-rooms.js';
import {B,v,X,Y,Z,face,quad,panel,rod,emitter,glazing,brass,oak,lead,zinc,cream,ash,pair,tri} from '../bloor/detail.js';
import {colour,metal,ebony,bone,walnut,maple,lemon,wine,jade,luminous,cool,paints,bar,disc,globe,loop,frame,leaf,olive,pot} from './shop-millwork.js';
import {typeLine as type} from './shop-type.js';

// Tilted cards in a channel foot, curved ceramic and turned-glass vessels.
export function card(x,y,z,w=.139,h=.098,stock=bone,paint=metal){
  B(x-w*.539,y-.014,z,x+w*.539,y+.047,z+.019,paint);
  quad(v(x-w*.5,y,z+.016),v(x+w*.5,y,z+.016),v(x+w*.5,y+.012,z+h),v(x-w*.5,y+.012,z+h),stock);
  for(let j=0;j<2;j++)panel(x-w*.34,x+w*(j?.24:.34),y-.002,z+h*(.41+j*.29),z+h*(.491+j*.29),paint);
}
export function bottle(x,y,z,h,m=jade,stock=bone){
  const r=h*.129;
  bar(x,y,z,h*.592,r,m,6);
  bar(x,y,z+h*.592,h*.194,r,m,6,r*.431);
  bar(x,y,z+h*.786,h*.214,r*.431,m,6);
  bar(x,y,z+h*.923,h*.081,r*.518,brass,6);
  if(stock)panel(x-r*.81,x+r*.81,y-r*.976,z+h*.201,z+h*.481,stock);
}
export function plant(x,y,z,h=.77,bowl=pot){
  bar(x,y,z,h*.305,h*.119,bowl,9,h*.163);
  bar(x,y,z+h*.277,h*.056,h*.175,bowl,9);
  bar(x,y,z+h*.333,.008,h*.154,walnut,9);
  const root=v(x,y,z+h*.318);
  for(let j=0;j<12;j++){
    const a=j*2.399,r=h*(.119+.134*(j%3)/2),t=h*(.41+.28*(j%5)/4);
    const mid=root.add(v(r*.71*Math.cos(a),r*.71*Math.sin(a),t*.612));
    const end=root.add(v(r*Math.cos(a),r*Math.sin(a),t));
    const e=v(-h*.079*Math.sin(a),h*.079*Math.cos(a));
    const m=[jade,leaf,olive,leaf][j%4];
    quad(root,mid.sub(e),end,mid.add(e),m);quad(root,mid.add(e),end,mid.sub(e),m);
    rod(root,end,.006,jade,3,.002);
  }
}
export function lamp(x,y,h,d,profile,cover){
  const z=h-d,m=profile==='orb'?brass:metal;
  if(profile==='oval'){
    bar(x,y,h-.074,.071,.067,brass,9);
    bar(x,y,z+.056,d-.096,.009,brass,5);
    globe(x,y,z,.158,luminous,10,.601);
    bar(x,y,z+.041,.051,.147,metal,10,.094);
    return;
  }
  if(profile==='tube'){
    B(x-.272,y-.057,h-.04,x+.272,y+.058,h,zinc);
    for(const u of [x-.242,x+.243])bar(u,y,z+.029,d-.056,.009,zinc,4);
    rod(v(x-.329,y,z),v(x+.329,y,z),.046,cool,8);
    return;
  }
  if(profile==='strip'){
    B(x-.443,y-.113,h-.083,x+.443,y+.113,h,lead);
    B(x-.419,y-.094,h-.108,x+.419,y+.094,h-.081,cool);
    return;
  }
  bar(x,y,h-.062,.065,.078,m,8);
  if(profile==='spot'){
    rod(v(x,y,h-.052),v(x,y-.078,h-.238),.061,m,7);
    rod(v(x,y-.078,h-.238),v(x,y-.082,h-.25),.053,luminous,7);return;
  }
  bar(x,y,z+.134,Math.max(.01,d-.134),.009,m,4);
  if(profile==='orb')globe(x,y,z,.154,luminous,12);
  else if(profile==='box'){
    B(x-.114,y-.119,z-.169,x+.114,y+.119,z+.17,luminous);
    for(const u of pair)for(const t of pair)
      B(x+.111*u-.01,y+.112*t-.01,z-.185,x+.111*u+.01,y+.112*t+.01,z+.187,ebony);
    for(const l of [z-.187,z+.17])B(x-.136,y-.137,l,x+.136,y+.137,l+.017,ebony);
  }else if(profile==='cage'||profile==='bamboo'){
    globe(x,y,z,.074,luminous,8,1.323);
    const bamboo=profile==='bamboo';
    for(let j=0;j<12;j++){
      const a=j*Math.PI/6;
      const q=(r,h)=>v(x+r*Math.cos(a),y+r*Math.sin(a),z+h);
      rod(q(.044,.157),q(.167,.047),bamboo?.018:.005,bamboo?maple:ebony,4);
      rod(q(.167,.047),q(.13,-.115),bamboo?.014:.006,bamboo?oak:ebony,4);
    }
  }else{
    bar(x,y,z-.092,.179,.174,cover,11,profile==='cone'?.027:.079);
    bar(x,y,z+.087,.06,.043,m);
    bar(x,y,z-.103,.011,.163,luminous,11);
  }
}
// FlyMood interior. Cabin portals run down the long walls below a
// segmented cove. Window scenes are built here, without photographic maps.
function cabin({a,b,head,deep}){
  const mid=(a+b)/2,half=(b-a)*.5-.121,sky=colour(0x72baf1,1.239),trim=colour(0xbecbd4,.41);
  const pt=(i,y)=>v(mid+half*Math.sin(i*Math.PI/32),y,head-.458+.451*Math.cos(i*Math.PI/32));
  for(let i=-16;i<16;i++)quad(pt(i,.741),pt(i+1,.741),pt(i+1,deep-.009),pt(i,deep-.009),Math.abs(i+.5)===11.5?sky:bone);
  for(let y=1.342;y<deep;y+=1.132){
    for(let i=-16;i<16;i++)rod(pt(i,y),pt(i+1,y),.009,trim,5);
    for(const dir of pair){
      const x=mid+half*dir;
      const port=(i,t,d)=>v(x-dir*d,y+.235*t*Math.sin(i*Math.PI/12),1.584+.366*t*Math.cos(i*Math.PI/12));
      for(let k=0;k<24;k++){
        quad(port(k,1.28,.021),port(k+1,1.28,.021),port(k+1,1.11,.094),port(k,1.11,.094),trim);
        quad(port(k,1.11,.094),port(k+1,1.11,.094),port(k+1,1,.024),port(k,1,.024),cool);
        tri(v(x-dir*.021,y,1.584),port(k,1,.024),port(k+1,1,.024),k>7&&k<17?sky:cool);
      }
      B(x-.018,y-.561,2.107,x+.019,y+.568,head-.415,bone);
      B(x-.026,y-.561,2.087,x+.029,y+.568,2.112,sky);
    }
  }
}
export function shell(p){
  const {a,b,w,head:h,fit,light,frame:kind,mid,d}=p;
  const deep=p.deep=fit==='supermarket'||fit==='rx'?9.41:fit==='gym'||fit==='used'?8.341:fit==='books'?8.973:p.no===509||p.no>565?6.014:fit==='stairs'?5.371:6.491;
  const white=light==='strip'||kind==='ivory'||kind==='alloy'||p.no===467||p.no===553;
  const floor=white?colour(0xada7a0,.0214):p.joinery?colour(0xab825d,.0218):colour(0x98877b,.0214);
  const wall=white?colour(0xe0d8c9):light==='orb'?colour(0xcbb29c):p.joinery?colour(0x795944,.0218):colour(0xb49276,.0215);
  B(a+.014,.069,.095,b-.014,deep,.181,floor);
  B(a+.019,.135,h+.021,b-.019,deep+.04,h+.119,white?bone:light==='cage'?ebony:cream);
  B(a+.019,deep,.132,b-.019,deep+.061,h+.023,wall);
  for(const x of [a+.031,b-.076]){
    if(openSide(p,x===a+.031?-1:1))continue;
    B(x,.112,.159,x+.053,deep,h+.043,wall);
    B(x-.014,.149,.18,x+.071,deep,.284,p.sash);
    if(!white)B(x-.028,.152,1.065,x+.092,deep,1.134,p.joinery?maple:metal);
    if(p.joinery)for(let y=.268;y<deep;y+=.367)B(x-.012,y,.22,x+.07,y+.018,1.078,p.sash);
  }
  // Aisle lines stop at the entry recess. Use a timber plank, square
  // terrazzo tile or a long seam, according to the floor material.
  const gap=p.joinery?.212:white?.644:.79;
  for(let x=a+gap;x<b-.062;x+=gap)face(v(x,.149,.182),X.scale(.009),Y.scale(deep-.152),lead);
  for(let y=.55;y<deep;y+=p.joinery?1.924:gap)face(v(a+.076,y,.182),X.scale(w-.155),Y.scale(.009),lead);
  // Keep the pass clear in the narrow ramen shop, and separate the
  // cooler takeout lighting from the individual pendant-lit dining rooms.
  if(p.name==='460')return;
  if(p.no===533)cabin(p);
  const pendant=fit==='ramen'?'spot':p.no===450?'bamboo':p.no===366?'strip':p.no===467?'orb':light;
  const shades={pancake:'oval',brasserie:'bell',smoothie:'bamboo',spa:'spot',hotpot:'tube',dental:'strip',burger:'cone',hotel:'box',gyro:'cage',tea:'bamboo',cantina:'cage'};
  const first=p.no===533?'tube':p.no===493?'strip':pendant==='orb'?(shades[fit]??'orb'):pendant;
  const spacing={strip:2.155,tube:1.469,cage:1.926,bamboo:1.491,oval:1.397,spot:1.247};
  const rows=deep>7?3:2,cols=Math.max(1,Math.ceil(w/(spacing[first]??1.69)));
  for(let j=0;j<rows;j++){
    const y=j===0?Math.max(d+.283,light==='orb'?1.057:1.367):deep*(j===1&&rows===3?.53:.743);
    if(light==='spot'||light==='strip')B(a+.108,y-.027,h-.027,b-.111,y+.026,h+.033,lead);
    for(let i=0;i<cols;i++){
      const drop=Math.min(h-2.187,(h-1.85)*.537);
      const shift=first==='bamboo'&&i%2?.239:first==='oval'?.112:0;
      lamp(a+(i+.5)*w/cols,y+shift,h+.024,Math.max(.292,drop-shift),j?pendant==='strip'?'strip':'spot':first,p.sign);
    }
  }
  for(const x of w>15?[a+w*.274,a+w*.727]:[mid])
    emitter(v(x,1.046,Math.min(2.741,h-.391)),Math.min(5.186,w*.371+2.164),white?7.31:5.2,white?0xffefdc:0xffca91,2);
}
export function register(x,y,z=1.108){
  B(x-.177,y,z,x+.177,y+.238,z+.041,ebony);
  B(x-.053,y+.141,z,x+.053,y+.193,z+.231,lead);
  B(x-.175,y+.06,z+.166,x+.175,y+.112,z+.412,metal);
  panel(x-.144,x+.144,y+.054,z+.196,z+.382,colour(0x4f7173,.53));
  for(let i=0;i<3;i++)panel(x-.099,x+.079-.025*i,y+.047,z+.293-.033*i,z+.303-.033*i,bone);
  B(x+.221,y+.019,z,x+.345,y+.172,z+.081,metal);
  B(x+.248,y+.039,z+.081,x+.319,y+.13,z+.092,cool);
}
export function counter(a,b,y,z,m,top,style='slat'){
  B(a+.016,y+.06,.181,b-.016,y+.597,z-.08,metal);
  B(a,y,.264,b,y+.592,z-.065,m);
  B(a-.037,y-.059,z-.066,b+.041,y+.626,z,top);
  if(style==='slat')for(let x=a+.048;x<b-.046;x+=.104)B(x-.024,y-.026,.273,x+.022,y+.014,z-.064,m);
  else if(style==='tile')for(let j=0;j<4;j++){
    const s=.293+j*(z-.34)/4;
    for(let x=a+.016;x<b-.134;x+=.253)panel(x,Math.min(x+.244,b-.018),y-.005,s,s+(z-.385)/4,j%2===0?bone:cream);
  }else if(style==='panel'){
    for(let j=0;j<3;j++)frame(a+(b-a)*j/3+.026,a+(b-a)*(j+1)/3-.026,y-.027,.32,z-.122,.025,top);
  }else B(a+.036,y-.031,z-.129,b-.032,y,z-.099,luminous);
}
