import {shrubLine} from '../../chinatown/spadina-south/border-leaves.js';
// OID 141007 bounds the service lane south of the Baldwin shops.
// Eaves and lane setbacks follow the 2025 orthophoto. Cladding, openings
// and backyard fittings are inferred, including the detached sheds.
import {block} from '../../../engine/geometry/context.js';
import {huronBack} from './market-limits.js';
import {group,perimeter,roofPlate,B,pipe,paint,wall,cream,iron,brass,lead,
  zinc,ash,limestone,maple,fir,tar,line,ledge,panel,sash,casing,glass,side,under} from './market-joinery.js';

// No elevation survey for the three houses. Use the existing jambs,
// sill and pane dimensions. The glass is fixed in a closed timber leaf.
// The hall and fittings lie wholly on the house side of its threshold.
function huronEntry(a,b,no,color,brick){
  const l=a+.18,r=b-.17,x=(l+r)/2;
  const sill=no==='111'?1.429:no==='109'?1.716:1.212;
  const left=l+(no==='109'?.227:.112),right=r-(no==='109'?.227:.112);
  panel(a,l,0,.022,2.816,brick);panel(r,b,0,.022,2.816,brick);
  panel(l,r,0,.022,.131,limestone);panel(l,r,0,2.291,2.816,brick);
  B(l,-.039,.131,r,.014,sill,color);
  B(l,-.039,sill,left,.014,2.16,color);
  B(right,-.039,sill,r,.014,2.16,color);
  B(l,-.039,2.16,r,.014,2.291,color);
  panel(left,right,.002,sill,2.16,glass);
  casing(left-.021,right+.021,-.048,sill-.021,2.181,cream,.03);
  if(no==='111')B(x-.018,-.042,sill,x+.018,.016,2.162,cream);
  if(no==='107')for(const z of [1.515,1.832])B(left,-.045,z,right,.018,z+.027,cream);
  const n=no==='109'?3:2,step=(r-l-.229)/n;
  for(let i=0;i<n;i++){
    const u=l+.114+i*step;
    casing(u+.019,u+step-.016,-.047,.266,sill-.121,brass,.016);
    B(u+.047,-.061,.306,u+step-.041,-.037,sill-.163,color);
  }
  B(l+.041,-.088,.941,l+.107,-.034,1.133,brass);
  B(l+.066,-.119,1.032,l+.241,-.073,1.062,brass);
  B(a+.11,-.117,2.292,b-.105,.108,2.534,limestone);
  line(no,x,-.126,2.414,.443,.13,iron,2);
  side(l,.01,1.86,.131,2.291,limestone);
  side(r,.01,1.86,.131,2.291,limestone,true);
  under(l,r,.01,1.86,.131,fir);under(l,r,.01,1.86,2.291,cream,true);
  panel(l,r,1.86,.13,2.292,maple);
  B(l+.082,1.802,.154,r-.104,1.855,2.06,no==='111'?paint.spruce:fir);
  B(x-.127,.661,2.247,x+.131,.882,2.29,cream);
}
function huronLight(x,no){
  // Ground sash glass is 139 mm behind the wall with its back at 1.33 m.
  if(no==='111'){
    B(x-.86,.613,.611,x+.911,1.016,.781,maple);
    for(const [u,h,m] of [[x-.627,.571,fir],[x-.48,.522,paint.bottle],[x-.33,.674,wall.ox],
      [x+.236,.442,lead],[x+.373,.601,fir],[x+.581,.524,wall.clay]])
      B(u,.702,.781,u+.129,.963,.781+h,m);
    B(x-.901,.581,1.491,x+.956,1.097,1.559,fir);
    for(const u of [x-.904,x+.922])B(u-.035,.587,.611,u+.035,1.101,2.348,maple);
  }else if(no==='109'){
    B(x-.778,.66,.611,x+.827,1.325,1.007,paint.spruce);
    B(x-.81,.63,.982,x+.862,1.315,1.074,ash);
    pipe(x+.472,.937,1.074,1.106,.143,iron);
    pipe(x+.472,.937,1.099,1.716,.023,brass);
    pipe(x+.472,.937,1.612,1.876,.214,cream,10);
    for(let j=0;j<3;j++)B(x-.479-j*.039,.736,1.074+j*.062,x+.041,.994,1.131+j*.062,j%2?fir:cream);
  }else{
    B(x-1.106,.461,2.277,x+1.105,.62,2.351,maple);
    for(let j=0;j<7;j++)B(x-1.089,.497,2.192-j*.099,x+1.082,.578,2.235-j*.099,cream);
    for(const u of [x-.77,x+.74])pipe(u,.527,1.578,2.322,.011,maple,5);
    B(x-.976,.739,.609,x+.946,1.261,1.114,wall.rose);
    B(x-.949,1.148,1.083,x+.923,1.303,1.451,wall.rose);
    B(x-.827,1.011,1.112,x-.389,1.201,1.42,cream);
  }
}
function huron(w,i){
  const h=5.211;
  if(i===0){
    for(const [l,r,no,color,brick] of [[0,4.631,'111',paint.bottle,wall.clay],
      [4.631,9.514,'109',iron,wall.red],[9.514,w,'107',paint.wine,wall.rose]]){
      const split=no==='109'?r-1.447:l+1.376;
      const a=no==='109'?split:l,b=no==='109'?r:split;
      huronEntry(a,b,no,color,brick);
      const left=no==='109'?l:b,right=no==='109'?a:r;
      sash(left,right,0,2.816,brick,'t',cream,limestone);
      huronLight((left+right)*.5,no);
      sash(l,r,2.816,h,brick,no==='111'?'t':'w',cream,limestone);
      ledge(l,r,.132,2.698,.108,color);
    }
  }else if(i===8){
    sash(0,3.68,0,h,wall.clay,'t',iron);
    panel(3.68,7.231,0,0,h,wall.clay);
    B(4.37,-.043,.104,5.66,.06,2.56,paint.spruce);
    for(let j=0;j<7;j++)B(4.427,-.072,1.811+j*.076,5.594,-.04,1.84+j*.076,zinc);
    for(const z of [0,2.563])sash(7.231,w,z,z? h:2.563,wall.brown,'t',cream);
    for(const u of [3.879,6.538])pipe(u,-.103,.178,h,.055,zinc);
  }else if(w>3.931){
    for(const z of [0,2.611])sash(0,w,z,z?h:2.611,wall.red,i===2?'i':i===5?'w':'t',cream);
  }else panel(0,w,0,0,h,wall.red);
  ledge(0,w,.081,h-.138,.166,lead);
}
export function baldwinYard(){
  group('休伦街 · 107–111 Huron Street / 141007');
  // Garage apron, lane drains and drive joints interpreted from the
  // orthophoto. Keep the two detached roof plates fully independent.
  under(314.225,326.067,-781.125,-778.743,.147,tar);
  under(325.91,335.832,-780.981,-777.142,.145,ash);
  under(330.34,335.659,-790.441,-780.652,.144,limestone);
  under(328.631,330.316,-790.414,-784.733,.14,ash);
  for(const x of [316.417,320.041,323.708,329.126]){
    B(x,-780.456,.138,x+.374,-779.882,.157,iron);
    for(let j=0;j<6;j++)B(x+.041,-780.409+.082*j,.153,x+.338,-780.379+.082*j,.164,zinc);
  }
  for(const x of [326.424,329.886,333.079]){
    under(x,x+2.37,-777.016,-770.317,.142,paint.leaf);
    under(x+.078,x+2.299,-776.963,-770.374,.146,wall.brown);
  }
  for(let j=0;j<7;j++)under(330.617,335.541,-789.698+j*1.309,-789.671+j*1.309,.15,lead);
  roofPlate(huronBack,5.211,tar);
  perimeter(huronBack,huron);
  B(321.751,-792.847,5.204,322.463,-791.926,6.013,wall.red);
  B(321.702,-792.914,5.974,322.514,-791.855,6.118,limestone);
  B(325.123,-786.833,5.195,326.483,-785.826,5.923,zinc);
  for(const [x,y,u,v,h,m] of [[314.756,-778.813,320.381,-772.113,2.926,wall.brown],
    [320.514,-778.697,325.795,-774.417,2.522,fir]]){
    block(x,y,u,v);
    B(x,y,0,u,v,h,m);
    B(x-.067,y-.141,h-.062,u+.071,v+.086,h+.031,lead);
    B(x+.266,y-.053,.116,u-.343,y+.004,h-.269,ash);
    for(let z=.297;z<h-.248;z+=.251)B(x+.279,y-.079,z,u-.351,y-.046,z+.024,zinc);
    B(x+.261,y-.131,h-.194,u-.348,y+.028,h-.091,iron);
    for(const p of [x+.243,u-.357])B(p-.035,y-.11,.11,p+.04,y+.036,h-.19,iron);
    const centre=(x+u)/2;
    for(const s of [-1,1])B(centre+.112*s-.016,y-.136,.819,centre+.112*s+.016,y-.047,.877,iron);
    B(centre-.124,y-.152,.841,centre+.124,y-.129,.869,iron);
    if(x<317){
      B(x-.053,y+1.323,.201,x+.052,y+2.463,2.315,paint.spruce);
      B(x-.072,y+3.271,1.079,x+.02,y+5.458,2.039,cream);
      for(let j=0;j<3;j++)B(x-.084,y+3.334+j*.697,1.144,x-.055,y+3.966+j*.697,1.956,iron);
    }
  }
  for(const [x,y,end,h] of [[320.488,-774.363,-770.181,1.734],[326.272,-778.748,-768.301,1.653],
    [332.816,-776.877,-768.308,1.426],[335.881,-778.487,-770.107,1.799]]){
    block(x-.056,y,x+.056,end);
    for(let t=y;t<end-.12;t+=.189)B(x-.035,t,.092,x+.035,t+.159,h,maple);
    for(const z of [.251,h-.166])B(x-.051,y,z,x+.051,end,z+.081,fir);
    for(let t=y;t<end-.052;t+=1.709)B(x-.056,t,0,x+.056,t+.096,h+.069,lead);
  }
  for(const [x,y,r,h] of [[327.816,-771.218,.49,1.452],[328.833,-771.426,.397,1.817],
    [334.306,-775.884,.524,1.339],[330.433,-776.247,.251,.977]]){
    block(x-r,y-r,x+r,y+r);
    B(x-r,y-r,0,x+r,y+r,.472,wall.rose);
    pipe(x,y,.45,h-.096,.066,fir);
    for(let i=0;i<7;i++){
      const u=x+.73*r*Math.cos(i),v=y+.63*r*Math.sin(i);
      pipe(u,v,h-.401,h+.14*Math.sin(i*2.43),r*.596,i%3?paint.spruce:paint.leaf,6);
    }
  }
}

// The orthophoto shows a light paved apron on the north corner and a
// planted strip at the south. The fences and planting are approximations.
export function baldwinGardens(id){
  const n=id===140912;
  const strip=(a,b,y,t,m)=>B(a,y,.138,b,t,.147,m);
  const beds=n?[
    [314.319,315.141,-733.419,-730.151,.481,fir],
    [319.371,319.638,-732.859,-729.942,.747,iron],
    [327.452,330.157,-733.06,-730.126,.549,maple],
    [333.526,335.324,-733.256,-731.517,.803,iron],
    [338.234,340.471,-732.318,-728.543,.416,lead],
  ]:[
    [314.199,314.534,-747.862,-746.311,.381,lead],
    [317.009,320.132,-747.861,-746.289,.584,fir],
    [323.456,324.958,-749.641,-746.517,.757,iron],
    [332.067,333.568,-750.228,-747.113,.697,maple],
    [339.047,341.568,-749.732,-746.601,.543,fir],
  ];
  for(const [x,u,y,t,h,m] of beds){
    const front=n?y:t-.088,s=x+.072,e=u-.081;
    block(x,y,u,t);
    B(x,y,.134,u,t,.322,wall.brown);
    B(x+.048,y+.043,.312,u-.05,t-.048,.333,paint.spruce);
    for(const z of [.341,h+.295]){
      B(x,front,z,u,front+.088,z+.061,m);
      for(const q of [x,u-.061])B(q,y,z,q+.061,t,z+.052,m);
    }
    for(const q of [s,e])for(const v of [y+.062,t-.064]){
      B(q-.055,v-.054,.133,q+.055,v+.056,h+.413,m);
      B(q-.061,v-.065,h+.411,q+.063,v+.064,h+.447,ash);
    }
    for(let q=s+.124;q<e-.071;q+=.128)pipe(q,front+.036,.348,h+.31,.013,iron,5);
    // Place each woody stem on the soil, inside the railing.
    // Narrow planters follow their long axis instead of stacking
    // eight fat green cylinders around a single unsupported stalk.
    const narrow=u-x<.91,span=narrow?t-y:u-x;
    const count=Math.max(1,Math.round(span/.499));
    for(let j=0;j<count;j++){
      const k=(j+.5+.094*Math.sin(u+5*j))/count;
      const cx=narrow?(x+u)*.5:x+k*(u-x);
      const cy=narrow?y+(t-y)*k:(y+t)*.5+(t-y)*.189*Math.sin(j*2.461);
      const height=h*(.841+.174*Math.cos(x+j*2.7))+.147;
      shrubLine(cx-.171,cx+.173,cy,.333,height,(j+Math.floor(x))%4===0);
      if(!narrow&&t-y>.91&&j%2===0)
        shrubLine(cx-.126,cx+.242,n?y+.385:t-.372,.333,height*.653);
    }
  }
  const pads=n?[
    [315.213,319.252,-733.558,-730.089],[319.679,322.211,-733.394,-729.835],
    [330.236,333.115,-733.181,-729.853],[335.406,337.543,-733.428,-731.559],
  ]:[
    [314.652,316.972,-748.167,-746.125],[320.927,323.329,-750.303,-746.193],
    [333.656,338.909,-750.591,-746.288],
  ];
  for(const [x,u,y,t] of pads){
    const k=Math.ceil((t-y)/1.21),l=Math.ceil((u-x)/1.35);
    for(let i=0;i<l;i++)for(let j=0;j<k;j++)
      strip(x+i*(u-x)/l,u-(l-i-1)*(u-x)/l-.019,
        y+j*(t-y)/k,t-(k-j-1)*(t-y)/k-.016,(i+j*2)%5?limestone:ash);
  }
}
