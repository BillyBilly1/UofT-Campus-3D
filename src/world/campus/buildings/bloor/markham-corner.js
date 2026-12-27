// Beyond the west end of the walking route. See docs/bloor-markham29.md.
// Positive X on each wall runs to the right as seen from the pavement.
import {M,B,v,place,span,quad,panel,plate,perimeter,rod,glazing,
  ash,zinc,lead,cream,oak,brass,iron,stone} from '../charles/parts.js';
import {bar,disc,frame} from '../bloor-annex/shop-millwork.js';
import {typeLine as type} from '../bloor-annex/shop-type.js';

const brick=new M(0x735047,.0215),clay=new M(0x974936,.0215),tan=new M(0xad865f,.0215),
  bond=new M(0xa48373,.0215),pale=new M(0xd6ccaf,.0216),slate=new M(0x36363a,.0212),
  dark=new M(0x312c2f,.39),green=new M(0x2e5244,.0218),wine=new M(0x7d3231,.0218),
  red=new M(0xb34436,1.09),milk=new M(0xffefcb,1.21),creamPaint=new M(0xd9d1c2,.0218),
  room=new M(0x483838,.37914),shadow=new M(0x414449,.37912),glass=glazing(-6),high=glazing(-7);
const kinds={114187:brick,114193:brick,107948:pale,114194:tan};

export function markhamCorner(id,h,ring){
  const wall=kinds[id];
  if(!wall)return false;
  plate(ring,h,ash);
  perimeter(ring,(w,i)=>{
    B(0,-.09,h-.14,w,.16,h+.05,lead);
    if(id===114187&&i===1)return arisuFront(w,h);
    if(id===114187&&i===2)return arisuSign(w,h);
    if(id===114193&&i===1)return restaurantWindow(w,h);
    if(id===114193&&i===4)return restaurantPatio(w,h);
    if(id===114193&&i===6)return northEnd(w,h);
    if(id===107948&&i===5)return wrigleyEast(w,h);
    if(id===107948&&(i===6||i===0))return;
    if(id===114194&&i===1)return westShops(w,h);
    panel(0,w,0,.115,h,wall);
    if(id===114194&&i===0)B(0,-.09,.114,w,.11,.845,stone);
  });
  if(id===107948)span(ring[6],ring[1],w=>wrigleyFront(w,h));
  return true;
}
function courses(a,b,s,t,m){
  B(a,0,s,b,.17,t,m);
  for(let z=s+.136;z<t-.01;z+=.137)panel(a,b,-.004,z,z+.008,m===pale?stone:bond);
}
function glassBay(a,b,s,t,n,m,y=.036){
  frame(a,b,y-.043,s,t,.075,m,.121);
  panel(a+.022,b-.022,y+.026,s+.033,t-.034,glass);
  for(let j=1;j<n;j++){
    const x=a+(b-a)*j/n;
    B(x-.032,y-.026,s+.036,x+.031,y+.104,t-.054,m);
  }
  B(a+.06,y-.021,t-.517,b-.05,y+.085,t-.466,m);
}
function interior(a,b,d,t,m){
  B(a,.008,.139,b,d,.211,ash);
  B(a,d,.18,b,d+.116,t,room);
  B(a,.037,t-.117,b,d,t,m);
  B(a,.031,.193,a+.11,d,t,m);
  B(b-.11,.031,.193,b,d,t,m);
}
function menu(x,y,z,w,h){
  B(x-w/2,y,z-h/2,x+w/2,y+.048,z+h/2,dark);
  for(const i of [-1,1])for(let k=0;k<4;k++){
    const u=x+i*w*.221,t=z+h*(k-1.5)*.23;
    panel(u-w*.206,u+w*.206,y-.008,t-h*.107,t+h*.107,cream);
    disc(u,y-.019,t+.024,w*.131,k%2?wine:oak,9,.686);
    panel(u-w*.142,u+w*.152,y-.014,t-h*.088,t-h*.067,dark);
  }
}
function arisuFront(w,h){
  courses(0,w,3.64,h,brick);
  interior(0,w,3.59,3.013,dark);
  B(0,-.118,.112,w,.712,.274,oak);
  B(0,-.034,.182,.234,.816,3.071,brick);
  B(2.32,-.039,.141,w,.711,3.061,brick);
  glassBay(.214,2.369,.265,2.981,2,dark,.604);
  for(const x of [1.174,1.373])bar(x,.492,1.029,.53,.025,brass);
  for(let j=0;j<5;j++)B(.481,1.23+j*.384,.202,2.459,1.642+j*.384,.368+j*.165,oak);
  type('584',.126,-.05,2.289,.198,.115,milk,0,.02);
  menu(2.79,-.181,1.478,.779,2.03);
  B(0,-.387,2.889,w,.12,3.883,dark);
  B(-.063,-.447,3.835,w+.041,.17,3.929,lead);
  type('ARISU',1.717,-.443,3.487,2.937,.464,milk,1,.044,milk,.158);
  type('KOREAN BBQ   SUSHI',1.899,-.434,3.048,3.277,.141,creamPaint);
  B(w-.395,-.683,3.954,w+.312,-.056,h-.14,dark);
  panel(w-.343,w+.246,-.692,4.37,h-.547,milk);
  for(const [i,c]of [...'SUSHI'].entries())type(c,w-.052,-.72,h-.889-i*.552,.295,.408,dark,1,.022);
  for(const z of [4.032,h-.446])panel(w-.354,w+.264,-.702,z,z+.26,red);
}
function arisuSign(w,h){
  courses(0,w,.13,h,brick);
  B(.072,-.25,3.748,5.35,.157,h-.217,dark);
  panel(.191,5.223,-.262,3.878,h-.324,milk);
  B(.117,-.319,4.073,.753,-.259,h-.412,dark);
  panel(.17,.696,-.33,4.43,h-.947,milk);
  for(const [j,c]of [...'BBQ'].entries())type(c,.437,-.359,h-1.338-.633*j,.327,.428,dark,0,.022);
  type('ARISU',2.95,-.353,5.148,3.354,.776,dark,1,.058,dark,.135);
  type('KOREAN BBQ   SUSHI',2.944,-.332,4.492,3.128,.2,red);
  B(1.116,-.364,5.984,2.037,-.26,6.906,red);
  for(let k=0;k<4;k++)panel(1.266,1.903-.084*(k%2),-.37,6.108+k*.186,6.166+k*.186,milk);
  B(.977,-.183,2.371,5.39,.043,3.446,dark);
  for(let k=0;k<18;k++)disc(1.264+(k%9)*.47,-.195-.003*k,2.676+.493*Math.floor(k/9),.222,k%3?wine:oak,10,.822);
  type('BBQ  SUSHI',3.182,-.291,2.851,3.127,.491,milk);
  B(.05,-.07,.174,.849,.103,2.803,dark);
  type('OPEN',.45,-.117,2.55,.721,.162,red);
  menu(.444,-.098,1.431,.734,1.784);
  B(2.895,-.032,1.191,3.61,.169,1.873,iron);
  for(let k=0;k<9;k++)B(2.921,-.09,1.235+.07*k,3.576,-.008,1.256+.07*k,lead);
}
function restaurantWindow(w,h){
  courses(0,w,3.059,h,brick);courses(0,w,.127,1.079,brick);
  interior(0,w,2.943,3.133,oak);
  glassBay(.109,w-.138,1.086,3.094,7,dark);
  B(0,-.074,1.026,w,.128,1.104,lead);
  B(0,-.069,3.049,w,.094,3.16,lead);
  for(let j=0;j<5;j++){
    const x=.438+j*1.048;
    B(x,.473,.839,x+.828,1.391,.911,oak);
    B(x,1.577,.278,x+.864,1.726,1.462,wine);
    bar(x+.375,1.042,2.363,.626,.021,dark);
    bar(x+.375,1.042,2.158,.225,.215,red,8,.117);
    if(j<4){
      panel(x,x+.51,.156,1.238,2.337,creamPaint);
      for(let k=0;k<4;k++)panel(x+.104,x+.335+(k%2)*.08,.144,1.361+.232*k,1.484+.232*k,dark);
    }
  }
  bar(w-.422,-.191,.124,.642,.04,zinc);
  disc(w-.419,-.231,.652,.136,zinc);
}
// Furnish only the setback inside the 584 building line. The public
// sidewalk and crossing east of the patio remain open.
function restaurantPatio(w,h){
  courses(0,w,3.065,h,brick);
  interior(0,w,2.113,3.086,oak);
  glassBay(.093,w-.089,.36,3.119,10,dark);
  B(.122,-1.527,.094,w-.167,.083,.198,ash);
  for(const z of [.278,.976])B(.223,-1.473,z,w-.223,-1.384,z+.061,dark);
  for(let k=0;k<23;k++)B(.242+.496*k,-1.45,.22,.27+.496*k,-1.414,.986,dark);
  for(let j=0;j<4;j++){
    const x=1.518+j*2.77;
    B(x-.41,-1.198,.93,x+.41,-.415,1.004,oak);
    bar(x,-.841,.193,.75,.054,iron);
    for(const sign of [-1,1]){
      const u=x+sign*.754;
      B(u-.183,-1.09,.562,u+.184,-.546,.639,dark);
      B(u+.19*sign-.028,-1.09,.195,u+.19*sign+.029,-.549,1.173,oak);
      B(u-.199,.641,.551,u+.229,1.608,1.163,wine);
    }
    if(j===1||j===3){
      bar(x,-.858,.199,2.727,.032,iron);
      const p=i=>v(x+1.275*Math.cos(i*Math.PI/4),-.869+.856*Math.sin(i*Math.PI/4),2.412);
      for(let i=0;i<8;i++)quad(p(i),p(i+1),v(x+.031*Math.cos((i+1)*Math.PI/4),-.869+.03*Math.sin((i+1)*Math.PI/4),2.884),
        v(x+.03*Math.cos(i*Math.PI/4),-.869+.03*Math.sin(i*Math.PI/4),2.884),j===1?green:wine);
    }
  }
}
function northEnd(w,h){
  courses(0,w,.118,h,brick);
  for(const u of [2.981,w-3.017]){
    B(u-.618,-.031,.168,u+.615,.128,2.526,dark);
    B(u-.687,-.248,2.476,u+.68,.056,2.566,lead);
    disc(u+.319,-.081,1.313,.052,brass);
  }
  for(let j=0;j<3;j++){
    const x=7.533+j*1.058;
    B(x,-.132,2.248,x+.887,-.005,2.965,iron);
    for(let k=0;k<7;k++)B(x+.053,-.166,2.301+.084*k,x+.829,-.092,2.343+.084*k,zinc);
  }
  B(5.18,.49,h,7.62,2.221,h+.852,ash);
  B(5.09,.413,h+.838,7.709,2.324,h+.937,zinc);
}

// Wrigley Buildings. The restored shop fittings and the largely concealed
// Markham return are inferred. Do not reinstate the 1991 commercial signs.
function wrigleyEast(w,h){
  courses(0,w,.147,h,pale);
  B(0,-.093,.138,w,.15,.639,stone);
  for(const z of [3.61,h-.62,h-.309])B(0,-.158,z,w,.194,z+.151,creamPaint);
  for(const x of [.171,w-.486])B(x,-.139,.214,x+.316,.18,h-.25,stone);
  // Recessed brick fields, no speculative upper sash row or loading door.
  for(let j=0;j<3;j++){
    const x=.618+j*(w-1.11)/3;
    frame(x,x+(w-1.624)/3,-.071,4.033,h-.789,.104,stone,.094);
  }
  B(w-4.573,-.226,.139,w-.353,.081,3.553,dark);
  for(let j=0;j<3;j++){
    const x=w-4.486+j*1.356;
    panel(x,x+1.274,-.239,.514,2.836,shadow);
    panel(x,x+1.278,-.262,2.938,3.378,room);
    B(x-.066,-.305,.187,x-.012,-.211,3.517,creamPaint);
  }
  B(w-4.647,-.315,.152,w-.295,-.051,.46,stone);
  B(w-4.746,-.361,3.496,w,.064,3.713,lead);
  for(const x of [w-5.189,w-9.263]){
    B(x-.13,-.274,2.461,x+.124,-.072,2.897,iron);
    panel(x-.088,x+.087,-.279,2.502,2.863,milk);
  }
}
function oriel(x,s,t){
  const points=[[x-1.432,0],[x-.917,-.5],[x+.917,-.5],[x+1.432,0]];
  for(let j=0;j<3;j++)span(points[j],points[j+1],w=>{
    B(0,-.033,s,w,.17,s+.45,dark);
    B(0,-.085,s+.39,w,.18,s+.526,lead);
    B(0,-.037,t-.357,w,.173,t,slate);
    B(0,-.112,t-.181,w,.167,t-.065,lead);
    frame(0,w,-.031,s+.482,t-.329,.078,dark,.128);
    panel(.039,w-.039,.041,s+.486,t-.357,high);
    if(j===1)B(w*.5-.041,-.014,s+.479,w*.5+.041,.083,t-.313,creamPaint);
    B(.051,-.018,t-.939,w-.047,.088,t-.874,creamPaint);
    for(let k=1;k<=(j===1?5:1);k++){
      const u=w*k/(j===1?6:2);
      B(u-.012,-.018,t-.892,u+.012,.084,t-.356,creamPaint);
    }
  });
  for(const z of [s,t-.009])quad(v(x-1.432,.012,z),v(x-.917,-.51,z),v(x+.917,-.51,z),v(x+1.432,.012,z),lead);
  B(x-1.434,.025,s,x+1.434,1.712,s+.065,ash);
  B(x-1.441,1.637,s+.018,x+1.435,1.825,t,shadow);
  B(x-1.414,1.616,s+.531,x+1.389,1.697,s+1.423,room);
  for(const d of [-1.396,1.305])B(x+d,.019,s,x+d+.096,1.737,t,stone);
}
function wrigleyFront(w,h){
  const z=3.859;
  let a=0;
  for(const x of [5.451,9.454,12.919]){
    courses(a,x-1.432,z,h,pale);
    oriel(x,z+.064,7.105);oriel(x,7.105,h-.472);
    a=x+1.432;
  }
  courses(a,w,z,h,pale);
  for(const x of [.142,3.614,7.46,w-.257])B(x,-.222,z,x+.164,.134,h-.274,stone);
  B(0,-.218,h-.389,w,.186,h-.131,creamPaint);
  B(0,-.435,h-.223,w,.211,h+.083,lead);
  B(0,-.351,3.617,w,.209,z+.086,stone);
  for(let k=0;k<22;k++)B(.189+.678*k,-.264,h-.538,.442+.678*k,-.018,h-.336,lead);
  for(const [a,b,door]of [[0,7.403,1.17],[7.403,w,12.031]]){
    interior(a,b,3.153,3.614,dark);
    for(const x of [a,b-.252]){
      B(x,-.111,.139,x+.252,.359,3.699,stone);
      B(x-.033,-.177,.176,x+.281,.391,.689,pale);
    }
    for(const [l,r]of [[a+.248,door-.639],[door+.639,b-.245]]){
      if(r-l<.263)continue;
      glassBay(l,r,.495,3.034,Math.max(1,Math.round((r-l)/1.513)),dark);
      B(l,-.087,.131,r,.103,.49,stone);
      B(l,.269,.546,r,1.215,.635,oak);
      for(let j=0;j<3;j++)B(l+.028,2.62,1.16+j*.413,r-.028,3.12,1.229+j*.413,oak);
    }
    glassBay(door-.647,door+.649,.201,3.076,1,dark,.421);
    for(const x of [door-.681,door+.631])B(x,-.083,.173,x+.064,.564,3.161,dark);
    bar(door+.389,.351,1.06,.566,.021,brass);
    B(a+.117,-.187,3.021,b-.097,.235,3.656,slate);
    B(a,-.352,3.522,b,.127,3.643,lead);
  }
}

// The long northern frontage is a single massing ring. Keep nine uneven
// runs in the foreground, without inferring nine independent businesses.
const runs=[
  [5.91,clay,slate,2,2,1],[12.54,tan,iron,1,3,0],
  [17.87,brick,wine,2,2,0],[22.46,pale,green,2,1,1],
  [28.98,clay,slate,2,3,1],[34.81,brick,wine,1,3,0,'PHO 88'],
  [40.23,stone,dark,2,2,1],[45.74,tan,green,2,2,0],
  [0,brick,dark,1,4,1,'KIMCHI HOUSE']
];
function westShops(w,h){
  let a=0;
  for(const [j,[end,m,trim,levels,count,left,sign]]of runs.entries()){
    const b=end||w,z=3.498+(j%3)*.234,width=b-a,x=left?a+1.084:b-1.163;
    interior(a,b,2.83,z,slate);
    for(const l of [a,b-.214])B(l,-.114,.15,l+.214,.243,z,m);
    glassBay(x-.622,x+.622,.209,z-.785,1,trim,.339);
    for(const u of [x-.681,x+.624])B(u,-.037,.175,u+.057,.494,z-.631,trim);
    const l=left?x+.689:a+.212,r=left?b-.209:x-.677;
    glassBay(l,r,.515,z-.726,Math.round((r-l)/1.36),trim);
    B(l,-.044,.148,r,.237,.537,m);
    B(a+.028,-.238,z-.783,b-.028,.241,z-.08,trim);
    B(a,-.343,z-.113,b,.143,z+.04,lead);
    if(sign)type(sign,(a+b)/2,-.29,z-.443,width*.76,.39,milk);
    if(j===1||j===4||j===7){
      quad(v(a,-.156,z-.832),v(b,-.156,z-.832),v(b,-.941,z-1.146),v(a,-.941,z-1.146),trim);
      B(a,-.965,z-1.359,b,-.903,z-1.13,trim);
    }
    if(sign){
      menu(l+.611,.145,1.654,.874,1.51);
      for(let k=0;k<3;k++){
        const u=l+1.323+k*(r-l-1.263)/3;
        B(u,.935,.86,u+.797,1.658,.929,oak);
        B(u,1.828,.235,u+.798,2.145,1.266,wine);
        bar(u+.418,1.314,1.954,.242,.176,red,8,.09);
      }
    }else{
      for(const s of [1.041,1.56])B(l,.331,s,r,.835,s+.055,oak);
      for(let k=0;k<6;k++){
        const u=l+.153+(r-l)*k/6;
        B(u,.429,1.11,u+.162,.731,1.319+.072*(k%3),[cream,brick,green][(k+j)%3]);
      }
    }
    // Vary the street parapet independently of the surveyed roof datum.
    const top=h-.474-(j%3)*.14;
    B(a,-.016,top,b,.175,h,m);
    B(a,-.216,top+.108,b,.168,top+.244,j%2?lead:stone);
    B(a,-.104,z,b,.179,z+.239,m);
    for(let k=0;k<levels;k++){
      const low=z+.239+k*(top-z-.239)/levels,t=low+(top-z-.239)/levels;
      const s=low+(levels===1?1.176:.459),head=t-(levels===1?1.129:.286);
      for(let q=0;q<count;q++){
        const l=a+q*width/count,r=l+width/count,d=(r-l)*(levels===1?.121:.188);
        B(l,0,low,l+d,.172,t,m);B(r-d,0,low,r,.172,t,m);
        B(l+d,0,low,r-d,.169,s,m);B(l+d,0,head,r-d,.17,t,m);
        frame(l+d,r-d,.036,s,head,.081,trim,.125);
        panel(l+d+.029,r-d-.029,.117,s+.03,head-.03,high);
        B(l+d,.018,s+(head-s)*.52,r-d,.129,s+(head-s)*.52+.061,trim);
        B(l+d-.079,-.126,s-.096,r-d+.081,.157,s+.035,stone);
        B(l,.191,low,r,1.335,s,lead);
        B(l,1.294,s,r,1.416,t,q%2?room:shadow);
        if(j%2)B(l+d+.076,.261,head-.416-.219*(q%2),r-d-.064,.303,head,creamPaint);
      }
    }
    a=b;
  }
}
