// 150–169 Augusta. The City schedule records 154 as an entrance of 152.
// Fixtures are illustrative, not an assertion about a current tenancy.
// Keep uncertain or advertised-for-lease bays free of branded signs.
import {B,v,pole,rod,roundel,panel,iron,zinc,cream,oak,tin,slate,glass,daylight} from './kit.js';
import {redOak,brass} from './joinery.js';
import {green,clay,white,night,soot} from './market-row-detail.js';

function table(x,y,z,w,m){
  for(const u of [x-w*.42,x+w*.42])for(const q of [y-.221,y+.221])
    B(u-.027,q-.029,.423,u+.031,q+.029,z-.041,iron);
  B(x-w*.5,y-.277,z-.064,x+w*.5,y+.276,z,m);
}
function pendant(x,y,z,m){
  pole(x,y,z+.128,2.866,.014,iron,5);
  rod(v(x,y,z),v(x,y,z+.167),.196,m,9,.051);
  pole(x,y,z-.028,z+.006,.146,daylight,9);
}
function chair(x,y,m){
  table(x,y,.884,.46,m);
  for(const u of [x-.17,x+.17])pole(u,y+.209,.877,1.382,.023,iron,6);
  B(x-.226,y+.157,1.133,x+.217,y+.243,1.368,m);
}
function bottles(x,y,z,n,m){
  for(let i=0;i<n;i++){
    const u=x+.176*i,h=z+[.172,.283,.202,.235][i%4];
    pole(u,y,z,h,.061,i===1?green:m,8);
    rod(v(u,y,h),v(u,y,h+.062),.061,i===1?green:m,8,.027);
    pole(u,y,h+.062,h+.132,.027,i===1?green:m,7);
    pole(u,y,h+.129,h+.158,.031,brass,7);
  }
}
function books(l,r,y,z,n,seed){
  for(let i=0;i<n;i++){
    const u=l+(r-l)*i/n,w=(r-l)/n-.008;
    const h=z+.191+.032*((i*3+seed)%5);
    B(u,y-.023*(i%3),z,u+w,y+.219,h,[clay,cream,iron,green,oak][(i+seed)%5]);
    panel(u+.011,u+w-.013,y-.049,h-.072,h-.052,zinc);
  }
}
function dining(c,y,m){
  table(c,y,1.154,1.165,m);
  for(const u of [c-.299,c+.299]){
    pole(u,y,1.154,1.172,.136,cream,9);
    rod(v(u+.127,y+.172,1.153),v(u+.127,y+.172,1.297),.038,tin,7,.054);
  }
  chair(c-.32,y+.564,redOak);
  chair(c+.32,y+.564,redOak);
}
function rack(l,r,m){
  for(const q of [l+.038,r-.038])B(q-.032,2.309,.422,q+.036,2.774,2.384,m);
  for(const z of [.872,1.384,1.899,2.362]){
    B(l,2.244,z-.065,r,2.782,z,m);
    if(z>1.3)B(l+.083,2.26,z-.079,r-.088,2.357,z-.062,daylight);
  }
}
export function augustaRoom(no,l,r,x){
  const w=r-l,c=(l+r)/2;
  // A return to a rear passage, visible through the front entry light.
  const hand=no%4<2;
  const a=x+(hand?.122:.291),b=a+.829;
  B(a,2.727,.145,b,2.923,2.361,hand?redOak:slate);
  panel(a+.107,b-.098,2.72,1.071,2.213,hand?night:zinc);
  B(b-.135,2.644,.989,b-.079,2.774,1.247,brass);
  B(x+.43,1.546,2.792,x+.812,1.791,2.874,daylight);
  if(no===150){
    // Augusta Laundry: paired front loaders and a folding table.
    for(const [i,f]of [.167,.374,.581,.797].entries()){
      const a=l+f*w,t=i===3?1.891:1.577;
      B(a-.433,1.939,.421,a+.431,2.781,t,tin);
      B(a-.402,1.905,.457,a+.402,1.945,t-.046,white);
      B(a-.393,1.87,t-.193,a+.398,1.921,t-.067,iron);
      for(const [dy,radius,m]of [[1.87,.317,zinc],[1.858,.257,iron],[1.848,.216,night]])
        roundel(a,dy,t-.618,radius,m,13);
      roundel(a-.306,1.859,t-.129,.042,cream,8);
      B(a+.107,1.851,t-.156,a+.322,1.881,t-.103,daylight);
    }
    table(c-.74,.872,1.172,1.892,cream);
    for(let i=0;i<3;i++)B(c-1.419+i*.016,.691,1.172+i*.082,c-.832,1.051,1.25+i*.082,i===1?green:cream);
    chair(r-.676,.841,slate);
  }else if(no===152||no===154){
    // 152 and the adjoining second entrance share the dining fit-out.
    if(no===152){
      dining(l+.886,.941,oak);
      dining(r-.972,1.319,oak);
      for(const u of [l+.883,r-.965])pendant(u,1.127,2.092,brass);
      B(l+.211,2.46,.426,r-.171,2.812,1.412,redOak);
      B(l+.196,2.412,1.407,r-.177,2.821,1.463,cream);
      bottles(c-.51,2.613,1.463,4,clay);
    }else{
      B(l+.157,1.077,.42,r-.266,1.644,1.293,redOak);
      B(l+.122,1.036,1.284,r-.229,1.663,1.354,oak);
      rack(l+.137,r-.124,iron);
      bottles(l+.379,2.442,1.899,5,cream);
      bottles(r-.938,2.511,1.384,4,green);
      for(const u of [l+.544,c,r-.578])pole(u,1.318,1.354,1.414,.148,cream,10);
    }
  }else if(no===156){
    // Cookery books and the lower island in front of the rear stacks.
    rack(l+.109,c+.23,redOak);
    for(const [j,z]of [.872,1.384,1.899].entries())
      books(l+.231,c-.187-j*.143,2.337,z,14-2*j,j);
    table(c+.475,.945,1.079,1.838,oak);
    books(c-.296,c+.265,.828,1.079,6,3);
    for(let i=0;i<4;i++)B(c+.492+i*.013,.78,1.079+i*.068,c+.988,1.089,1.143+i*.068,i%2?clay:cream);
    pendant(c+.753,1.559,2.187,green);
  }else if(no===158){
    // A small game cabinet and stools. The location was advertised for sale.
    for(const [q,h,m]of [[l+.671,2.302,iron],[c,2.178,clay]]){
      B(q-.336,1.472,.423,q+.331,2.133,h,m);
      B(q-.27,1.429,1.399,q+.264,1.487,h-.216,night);
      B(q-.343,1.182,1.209,q+.344,1.622,1.347,slate);
      pole(q-.179,1.319,1.344,1.448,.023,brass,6);
      pole(q+.119,1.298,1.347,1.386,.041,cream,7);
      B(q-.301,1.451,h-.189,q+.29,1.504,h-.072,daylight);
    }
    chair(r-.658,.711,green);
    pendant(r-.799,1.881,2.036,iron);
  }else if(no===160){
    // Hardware bins, two long-handled tools and a hanging rack.
    rack(l+.137,c+.301,zinc);
    for(const [i,z]of [.872,1.384,1.899].entries())for(let k=0;k<4-i;k++){
      const a=l+.241+k*.352;
      B(a,2.268,z,a+.306,2.677,z+.161+i*.043,i?iron:oak);
      B(a+.012,2.258,z+.027,a+.299,2.291,z+.081,cream);
    }
    for(const [i,u]of [r-.66,r-.38].entries()){
      rod(v(u-.163,.892,.463),v(u,1.078,2.112+i*.197),.027,oak,6);
      B(u-.326,.828,.419,u+.003,1.018,.66,zinc);
    }
  }else if(no===161){
    table(c,1.815,1.183,w*.701,oak);
    B(c-.317,1.727,1.183,c+.301,1.993,1.607,iron);
    B(c-.229,1.572,1.453,c+.21,1.766,1.544,tin);
    for(const a of [c-.161,c+.117])pole(a,1.638,1.18,1.329,.069,cream,8);
    pendant(c,1.628,2.232,redOak);
    // Open timber shelves behind the counter, with jars above the
    // equipment and cups on a low display bench near the glazing.
    rack(l+.069,r-.079,redOak);
    bottles(l+.265,2.499,1.899,5,green);
    bottles(l+.178,2.534,1.384,3,clay);
    for(const u of [r-.614,r-.323]){
      pole(u,2.479,1.384,1.673,.109,cream,9);
      pole(u,2.479,1.662,1.697,.116,oak,9);
    }
    table(c-.174,.827,.941,w*.617,green);
    for(const [i,u]of [c-.596,c-.258,c+.147].entries()){
      pole(u,.833,.941,.966,.135,cream,10);
      rod(v(u,.833,.966),v(u,.833,1.068),.061,[clay,cream,tin][i],9,.081);
      pole(u,.833,1.068,1.071,.071,redOak,9);
    }
  }else if(no===163){
    chair(c-.36,.931,green);
    table(c+.437,1.221,1.091,.487,cream);
    pole(c+.433,1.174,1.09,1.163,.113,slate,8);
    pole(c+.433,1.174,1.162,1.648,.024,brass,7);
    rod(v(c+.433,1.174,1.563),v(c+.433,1.174,1.738),.139,daylight,8,.062);
    B(l+.121,2.721,1.324,r-.174,2.812,2.111,redOak);
    panel(l+.183,r-.231,2.712,1.381,2.048,cream);
  }else if(no===165){
    dining(c,.796,green);
    pendant(c,1.138,2.27,iron);
    B(l+.117,2.331,.424,r-.113,2.775,1.226,green);
    B(l+.099,2.302,1.19,r-.083,2.806,1.281,cream);
    bottles(l+.37,2.461,1.281,5,brass);
  }else if(no===167){
    rack(c-.431,r-.093,slate);
    for(const z of [.872,1.384,1.899])books(c-.284,r-.28,2.456,z,z<1?6:8,2);
    B(l+.126,.81,.423,c+.187,1.41,.849,iron);
    B(l+.134,.817,.846,c+.184,.857,1.364,glass);
    B(l+.121,.795,1.361,c+.191,1.421,1.442,slate);
    for(const u of [l+.15,c+.141])B(u,.798,.829,u+.03,1.413,1.374,tin);
  }else{
    // Neutral presentation. The track lights serve two framed works.
    for(const q of [l+.507,r-.55]){
      B(q-.051,.648,2.724,q+.055,2.552,2.827,iron);
      for(const y of [.734,1.459,2.411]){
        pole(q,y,2.561,2.764,.089,iron,7);
        pole(q,y,2.542,2.563,.077,daylight,8);
      }
    }
    table(l+.861,1.972,1.243,1.162,slate);
    B(r-.831,2.308,.422,r-.231,2.711,1.131,oak);
    B(r-.879,2.261,1.118,r-.193,2.743,1.196,cream);
    for(const [u,h,m]of [[l+.821,1.448,green],[r-.845,1.556,redOak]]){
      B(u-.512,2.777,h,u+.511,2.878,h+.829,iron);
      panel(u-.464,u+.467,2.771,h+.047,h+.783,cream);
      panel(u-.363,u+.365,2.765,h+.16,h+.689,m);
      roundel(u+.099,2.75,h+.455,.137,oak,12);
    }
    for(const i of [0,1,2,3])
      B(l+.569+i*.03,1.834,1.243+i*.045,l+.93+i*.024,2.134,1.287+i*.045,i%2?clay:cream);
    table(r-1.181,.967,.887,1.537,oak);
    for(const [i,u]of [r-1.714,r-1.219,r-.696].entries()){
      B(u-.18,.786,.887,u+.179,1.116,.944,slate);
      const h=1.278+i*.179;
      for(const shift of [-.12,.12])
        rod(v(u+shift,.945,.944),v(u,.945,h),.019,i===1?redOak:brass,6);
      pole(u,.945,h-.059,h+.077,.092,i===1?green:cream,10);
    }
  }
}
