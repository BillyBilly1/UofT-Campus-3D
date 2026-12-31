// 298–306 Spadina facing the streetcar line. The old survey kept both
// main envelopes but treated their shop floors as generic service bays.
// The deck lengths follow the municipal ring. The tenant division at 302
// follows the three equal spans on the 2025 land trust photograph.
import {B,rod,pole,v,glass,cream,slate,tin,iron,daylight,letters,oak,panel,red,cast,M,}
  from '../spadina-south/kit.js';
import {chamber,springDoor,surround} from '../spadina-south/joinery.js';
const green=new M(0x75af42,.33),scarlet=new M(0xc52631,.18),yellow=new M(0xffbe21,1.24);
const chalk=new M(0xf1ebe2), claret=new M(0x8a2932), teal=new M(0x26564a), ink=new M(0x23262a);
// Hand-drawn strokes on a nine-unit sign grid.
function company(x,y,z){
  const signs=[
    '0757 2924 1411434414 5059898060 5585 5383 515030',
    '09595343 38372404 1353501013 606999866564837261',
    '4938 0898 2736 7766 0600966906 453423 555373 2321616323',
    '1907 3936 5956 9986 0696 2675 6645 1585 2383 1292 4540 4310 4380',
    '4958 1898 1801 2797 5766 3666633363 3565 3464 3342 3262 336080 72624010'
  ];
  for(const [i,c] of [...'胡邵商業大廈'].entries()){
    const u=x+(i-2.5)*1.22;
    if(c==='大'){letters(c,u,y,z,.684,.69,ink);continue}
    const a=signs[i===5?4:i];
    for(const s of a.split(' ')){
      const point=j=>v(u+(+s[j]-4.5)*.079,y,z+(+s[j+1]-4.5)*.078);
      for(let j=2;j+1<s.length;j+=2)rod(point(j-2),point(j),.033,ink,5);
    }
  }
}
function lightbox(l,r,y,b,t,paper,copy,fg){
  B(l,y,b,r,y+.162,t,paper);
  B(l,y-.011,b,r,y,b+.033,iron);
  B(l,y-.016,t-.022,r,y+.082,t,tin);
  letters(copy,(l+r)*.5,y-.022,(b+t)*.5,r-l-.39,(t-b)*.53,fg);
}
function ceiling(l,r,top){
  chamber(l,r,.149,top,.104,5.54,cast,cream,slate,chalk);
  for(const h of [1.217,3.72])B(l+.24,h,top-.108,r-.23,h+.195,top-.045,daylight);
}
function shop(l,r,number,frame,centre,z,wide=false){
  const gap=wide?1.004:.625;
  springDoor(centre-gap,centre+gap,.092,.156,z,frame,number,wide);
  for(const [a,b] of [[l,centre-gap],[centre+gap,r]]){
    if(b-a<.22)continue;
    panel(a,b,.142,.211,z,glass);
    surround(a,b,.18,z,.021,.159,frame,.049);
    B(a,.06,2.392,b,.189,2.461,frame);
    B(a,-.026,.146,b,.214,.289,frame);
    if(b-a>1.8)B((a+b)*.5-.021,.062,.214,(a+b)*.5+.021,.173,z,frame);
  }
}
function mapleStore(a,b){
  ceiling(a,b,3.352);
  shop(a,b,'302',tin,a+3.17,3.312,true);
  lightbox(a,b,-.162,3.312,4.544,chalk,'UCANADA Gifts',scarlet);
  letters('WWW.UCANADA.COM',(a+b)*.5,-.197,3.501,2.719,.127,claret);
  // Pegboard, folded knitwear and the glass-fronted maple display.
  for(let k=0;k<4;k++){
    const x=a+.19+k*1.38;
    if(k===1||k===3){
      B(x,3.217,.16,x+1.262,4.268,1.023,k===1?ink:oak);
      B(x-.041,3.164,1.022,x+1.304,4.284,1.105,chalk);
      if(k===1){
        B(x+.32,3.484,1.105,x+.425,3.629,1.359,slate);
        B(x+.113,3.393,1.24,x+.616,3.513,1.562,iron);
        panel(x+.151,x+.581,3.386,1.266,1.536,teal);
      }else for(const n of [0,1,2]){
        const p=x+.268+n*.31;
        pole(p,3.462,1.105,1.447,.119,n===1?cream:claret,7);
        pole(p,3.462,1.443,1.538,.053,tin,7);
      }
      continue;
    }
    B(x,3.81,.173,x+1.277,4.124,2.914,oak);
    for(let j=0;j<6;j++){
      const z=.521+j*.392;
      B(x,3.434,z,x+1.28,3.894,z+.039,cream);
      for(let i=0;i<4;i++)B(x+.082+i*.294,3.496,z+.041,x+.313+i*.294,3.779,z+.319,[scarlet,cream,oak,claret][i]);
    }
  }
  for(const [x,col] of [[a+.824,red],[a+1.63,iron],[b-.927,cream]]){
    B(x-.29,.667,.875,x+.29,.758,1.729,col);
    B(x-.427,.682,1.431,x+.427,.764,1.687,col);
    B(x-.117,.657,1.672,x+.117,.699,1.753,slate);
    B(x-.278,.656,1.019,x+.278,.675,1.088,tin);
    letters('CANADA',x,.637,1.436,.467,.082,col===cream?red:cream);
    B(x-.381,.446,.248,x+.377,.974,.713,oak);
    for(let j=0;j<3;j++)B(x-.29,.482,.721+.061*j,x+.29,.964,.773+.061*j,[chalk,red,ink][j]);
  }
}
function dispensary(a,b){
  ceiling(a,b,3.34);
  shop(a,b,'302',claret,(a+b)*.5,3.305,true);
  lightbox(a,b,-.165,3.303,4.55,green,'emerge PHARMACY',chalk);
  lightbox(a,b,-.104,4.56,5.181,claret,'IMMIGRATION',cream);
  B(a+.141,.831,.161,a+1.871,1.419,1.115,chalk);
  B(a+.13,.798,1.1,a+1.878,1.449,1.167,teal);
  for(const x of [a+.69,b-.685]){
    B(x-.362,.214,.841,x+.362,.231,2.091,green);
    B(x-.27,.192,1.399,x+.27,.224,1.556,chalk);
    B(x-.078,.193,1.212,x+.078,.226,1.741,chalk);
  }
  B(b-.959,1.785,.154,b-.157,3.054,2.29,teal);
  panel(b-.903,b-.203,1.774,1.207,2.177,chalk);
  B(a+.245,1.234,1.167,a+.822,1.309,1.476,slate);
  B(a+.399,1.172,1.379,a+.892,1.256,1.716,ink);
  for(let j=0;j<6;j++){
    const z=.396+j*.373;
    B(a+.13,3.201,z,b-.18,3.621,z+.048,tin);
    for(let k=0;k<14;k++){
      const x=a+.216+k*.312;
      if(k>=4&&k<=8){
        if(j===5||k===6&&j===2)continue;
        pole(x+.113,3.346,z+.049,z+.242,.09,j===3?teal:cream,6);
        pole(x+.113,3.346,z+.241,z+.275,.083,j===1?green:slate,6);
        continue;
      }
      B(x,3.259,z+.049,x+.248,3.451,z+.288,chalk);
      B(x,3.237,z+.083,x+.248,3.261,z+.148,[teal,green,red,slate][k%4]);
    }
  }
}
function commercial(w,h){
  const s=w/3;
  // Three tall round columns divide the vehicle court and two stores.
  for(const x of [.2,s,2*s,w-.202]){
    pole(x,-.012,.13,7.846,.194,chalk,14);
    pole(x,-.012,.118,.368,.213,cast,14);
  }
  chamber(.1,s,.14,4.278,.083,9.566,slate,iron,cast,slate);
  for(let k=0;k<3;k++)B(.51,1.9+k*2.61,4.146,s-.38,2.15+k*2.61,4.201,daylight);
  B(.12,.062,.821,s-.146,.148,.94,red);
  for(let i=0;i<9;i++)B(.31+i*.647,.044,.829,.561+i*.647,.076,.916,chalk);
  B(.05,.101,4.21,s,.293,7.551,cast);
  mapleStore(s+.172,s*2-.172);
  dispensary(s*2+.172,w-.377);
  lightbox(s+.177,s*2-.183,-.038,4.565,5.133,slate,'302   SPADINA',chalk);
  // The clerestory turns over the vehicle passage. Finish four solid
  // reveals and the deep return into the occupied offices.
  B(s-.039,.107,5.103,s+.023,1.492,7.512,slate);
  B(w-.029,.107,5.103,w+.006,1.492,7.512,slate);
  B(s,.087,5.083,w,1.461,5.142,cast);
  B(s,.087,7.408,w,1.461,7.492,cream);
  B(s*2-.023,.136,5.14,s*2+.023,1.507,7.429,ink);
  for(let j=0;j<9;j++){
    const a=s+j*s*2/9,b=a+s*2/9;
    B(a,1.438,5.14,b,1.625,7.48,j<4?cream:ink);
    panel(a,b,.209,5.14,7.48,glass);
    surround(a,b,5.11,7.48,.113,.247,slate,.051);
  }
  B(0,-.299,7.418,w,1.778,9.304,cream);
  B(0,-.332,8.431,w,-.284,8.461,cast);
  letters('W & H.S. COMMERCIAL BUILDING',w*.5,-.385,8.849,7.87,.431,ink);
  company(w*.5,-.394,7.972);
  for(const z of [7.487,9.201])B(w*.5-4.577,-.351,z,w*.5+4.59,-.286,z+.037,tin);
  for(const p of [s*1.212,s*2.318])B(p-.049,.759,5.139,p+.048,1.49,7.416,oak);
  B(s*1.337,.944,5.15,s*1.829,1.474,5.724,teal);
  B(w*.5-4.51,-.391,7.556,w*.5-4.069,-.31,9.124,scarlet);
  for(let j=0;j<3;j++){
    const z=9.305+j*(h-9.305)/3,t=z+(h-9.305)/3;
    for(let i=0;i<3;i++){
      const a=i*s,b=a+s;
      B(a-.01,-.291,z,b+.01,2.43,z+.896,cream);
      B(a,-.269,t-.188,b,2.36,t,cast);
      B(a+.033,-.19,z,a+.236,2.21,t,chalk);
      B(a,2.02,z,b,2.21,t,cast);
      panel(a+.344,b-.32,1.938,z+.324,t-.424,glass);
      for(let k=0;k<4;k++)B(a+.294+k*1.841,1.854,z+.321,a+.367+k*1.841,2.036,t-.421,slate);
      B(a,-.196,z+1.315,b,-.121,z+1.379,iron);
      for(let k=0;k<32;k++)B(a+.192+k*.19,-.186,z+.864,a+.211+k*.19,-.144,z+1.33,iron);
    }
  }
}
function restaurant(w,h,skin){
  ceiling(0,w,3.771);
  shop(.211,w-.244,'298',ink,4.789,3.684,true);
  lightbox(.08,w-.061,-.256,3.676,4.949,ink,'McDonald’s',chalk);
  for(const side of [-1,1]){
    const at=i=>v(1.089+.431*side+.427*Math.cos(Math.PI*i/13),-.304,3.856+.941*Math.sin(Math.PI*i/13));
    for(let i=0;i<13;i++)rod(at(i),at(i+1),.094,yellow,7);
  }
  // Visible service zone. The far wall of the ordering room used to
  // be visible as uninterrupted white plaster behind the kiosks.
  B(.32,5.121,.139,w-.272,5.314,3.69,slate);
  B(.31,4.962,2.822,w-.26,5.224,3.444,oak);
  for(let i=0;i<6;i++){
    const x=1.882+i*1.429;
    B(x,4.777,2.193,x+1.398,4.981,2.996,ink);
    panel(x+.056,x+1.344,4.767,2.257,2.938,i===1?scarlet:chalk);
    for(let j=0;j<4;j++)panel(x+.111,x+.647-j*.038,4.748,2.432+.103*j,2.465+.103*j,i===1?cream:iron);
    if(i===1||i===4){
      B(x+.716,4.701,2.324,x+.993,4.757,2.644,i===1?cream:scarlet);
      for(let j=0;j<6;j++){
        const u=x+.726+j*.042;
        B(u,4.711,2.64,u+.036,4.749,2.719+.046*(j%3),yellow);
      }
      B(x+1.072,4.717,2.412,x+1.258,4.745,2.752,teal);
      B(x+1.053,4.704,2.747,x+1.279,4.749,2.772,chalk);
    }else if(i===2){
      for(const [p,q,r] of [[.891,2.634,.144],[1.063,2.459,.126],[1.186,2.718,.117]])
        rod(v(x+p,4.736,q),v(x+p,4.77,q),r,oak,9);
    }else{
      const count=i===3?2:1;
      for(let j=0;j<count;j++)for(const [dh,mat]of [[0,oak],[.071,ink],[.138,green],[.175,yellow]])
        B(x+.727,4.71,2.339+j*.184+dh,x+1.232,4.756,2.396+j*.184+dh,mat);
      B(x+.748,4.703,2.57+(count-1)*.184,x+1.209,4.752,2.667+(count-1)*.184,oak);
    }
  }
  // The pickup pass and drinks machine sit below the existing overhead
  // screens. The equipment and tray arrangement are illustrative.
  B(7.027,4.415,.159,10.077,5.132,1.062,iron);
  B(6.971,4.341,1.038,10.129,5.144,1.128,tin);
  B(7.078,4.553,1.128,7.783,5.078,2.003,ink);
  B(7.053,4.43,1.689,7.814,4.621,2.037,scarlet);
  for(let i=0;i<3;i++){
    const u=7.212+.218*i;
    pole(u,4.491,1.535,1.699,.036,tin,6);
    B(u-.069,4.424,1.738,u+.061,4.444,1.943,[cream,yellow,teal][i]);
    if(i===1)continue;
    rod(v(u,4.503,1.128),v(u,4.503,1.379),.066,chalk,9,.094);
  }
  for(const x of [8.019,9.943])B(x,4.657,1.123,x+.054,5.075,1.882,iron);
  B(7.998,4.537,1.839,10.019,5.092,1.966,oak);
  B(8.113,4.563,1.815,9.879,4.711,1.843,daylight);
  for(const [x,h]of [[8.327,1.518],[8.734,1.415],[9.576,1.601]]){
    B(x-.157,4.572,1.128,x+.166,4.896,h,oak);
    B(x-.143,4.616,h,x+.154,4.841,h+.056,cream);
    panel(x-.056,x+.061,4.561,h-.154,h-.047,scarlet);
  }
  B(1.225,3.472,.211,10.491,4.019,1.157,oak);
  for(let i=0;i<42;i++)B(1.341+.216*i,3.436,.214,1.36+.216*i,3.474,1.148,iron);
  B(1.18,3.354,1.152,10.584,4.108,1.225,tin);
  for(const x of [2.103,4.155,6.127]){
    B(x-.183,3.749,1.22,x+.177,3.926,1.519,ink);
    B(x-.332,3.626,1.413,x+.338,3.833,1.847,slate);
    panel(x-.285,x+.282,3.611,1.461,1.814,teal);
  }
  letters('PICK UP',8.836,3.419,.814,1.692,.268,ink);
  for(const x of [1.222,3.208,6.544,8.572,11.733]){
    B(x-.024,1.224,2.938,x+.023,1.266,3.728,iron);
    B(x-.215,1.063,2.882,x+.216,1.427,3.012,yellow);
    B(x-.155,1.099,2.862,x+.151,1.391,2.884,daylight);
  }
  for(const x of [1.104,1.806,6.707,7.39]){
    B(x-.178,.555,.23,x+.179,.913,.588,claret);
    B(x-.169,.483,.548,x+.171,.536,.879,oak);
  }
  for(const [i,x] of [2.48,9.56,11.162].entries()){
    B(x-.329,1.385,.216,x+.338,1.871,1.006,iron);
    B(x-.363,1.318,1.006,x+.363,1.614,2.067,chalk);
    panel(x-.306,x+.306,1.293,1.137,1.968,ink);
    panel(x-.264,x+.264,1.284,1.57,1.896,[claret,teal,chalk][i]);
    if(i===0){
      for(let j=0;j<3;j++)panel(x-.208,x+.221,1.282,1.173+j*.123,1.24+j*.123,cream);
    }else if(i===1){
      for(const dx of [-.119,.119])panel(x+dx-.095,x+dx+.095,1.281,1.174,1.531,dx<0?cream:scarlet);
    }else {
      panel(x-.238,x+.239,1.279,1.233,1.474,yellow);
      for(let j=0;j<3;j++)panel(x-.111,x+.188,1.278,1.619+.087*j,1.657+.087*j,claret);
    }
    B(x-.118,1.214,1.019,x+.123,1.32,1.103,slate);
    panel(x-.084,x+.087,1.208,1.061,1.087,green);
  }
  for(const x of [1.197,7.07]){
    B(x-.636,.5,.894,x+.638,1.171,.962,oak);
    for(const s of [-1,1])B(x+s*.493-.044,.739,.172,x+s*.493+.049,.84,.894,slate);
  }
  for(let i=0;i<4;i++){
    const a=i*w/4,b=a+w/4;
    B(a,.121,4.927,b,.533,h,skin);
    B(a+.38,-.078,5.574,b-.336,.12,h-.827,ink);
    panel(a+.473,b-.414,-.086,5.66,h-.893,glass);
    B(a+.31,-.195,5.437,b-.286,.233,5.578,cast);
    B(a+.396,-.128,h-1.83,b-.356,-.077,h-1.764,tin);
    B(a+.349,-.117,h-.849,b-.308,.023,h-.662,cream);
  }
  B(0,-.205,h-.304,w,.367,h,claret);
}
export function northShop(id,w,h,skin){
  if(id===140647)commercial(w,h);
  else restaurant(w,h,skin);
}
