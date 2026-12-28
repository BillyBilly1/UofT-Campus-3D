// Varsity Pavilion, east changing rooms and switchgear. The north wall
// cantilevers over a covered walk. Its advertising letters, the equipment
// enclosure and the dark wall on the service court are visible in the
// November 2025 Lawson construction aerial.
import { M, B, v, X, Y, Z, rod, quad, pair, inscription, panel, emitter } from '../bloor/detail.js';
import { beam } from '../varsity-materials.js';
import { plate, segment } from '../park-east/common.js';
import { fit } from '../quad/core/fittings.js';
import { shade } from '../quad/core/sport.js';
import { masonry, redBrick, cast, base, stone, joint, concrete, membrane, white,
  zinc, steel, frame, inox, panels, lead, navy, chip, black, cavity, chalk, vision,
  facade, slab, perimeter, downlight } from './pavilion-kit.js';
const roof=10.237, soffit=4.364;
const terrace=[[656.55,428.02],[681.18,444.22],[684.044,439.756],[690.15,443.7],[693.01,443.73],
  [693.01,444.77],[709.99,444.92],[710.14,428.41],[681.15,428.15],[681.14,427.41],[677.15,427.46],
  [677.16,428.2],[661.26,428.11],[661.24,430.33],[660.81,430.76]];
const lane=new M(0x635f5b,.0223), paint=new M(0xc3b187,.341), seam=new M(0x6d352c,.333),
  grate=new M(0x53525a,.415), hinge=new M(0x888e8d,.491), silver=new M(0xb8b8b7,.471),
  equipment=new M(0xc5c5c2,.453), membranePatch=new M(0x958e86,.0213),
  gravel=new M(0x837f79,.0214), aluminium=new M(0x9f9f9d,.438), rubber=new M(0x494645,.269);

function pairDoors(x,w,t,finish,lights=false){
  B(x-.122,-.02,.063,x+w+.128,.27,.193,cast);
  B(x,.278,.169,x+w,.369,t,cavity);
  B(x-.085,-.02,t-.031,x+w+.091,.255,t+.053,lead);
  B(x-.117,-.103,t+.017,x+w+.114,.086,t+.068,zinc);
  B(x-.017,-.065,.164,x+w+.021,.218,.201,frame);
  for(const s of pair){
    const a=x+(s===1?w/2:0),b=a+w/2,c=s<0?b-.143:a+.143;
    B(a+.013,.112,.205,b-.013,.189,t-.037,finish);
    B(a+.043,.098,.229,b-.036,.114,.398,zinc);
    const hingeX=s<0?a:b;
    B(hingeX-.053,-.029,.197,hingeX+.055,.227,t+.037,lead);
    for(const z of [.371,1.329,t-.261]){
      rod(v(hingeX,.031,z),v(hingeX,.031,z+.117),.021,hinge,7);
      B(hingeX-.07,.051,z+.017,hingeX+.073,.18,z+.104,steel);
    }
    B(c-.048,.087,.972,c+.053,.121,1.232,steel);
    rod(v(c,.019,1.109),v(c,.111,1.109),.022,inox,7);
    rod(v(c,.017,1.109),v(c+.157*s,.017,1.109),.018,inox,7);
    if(lights){
      B(a+.137,.074,1.259,b-.141,.142,t-.203,zinc);
      B(a+.167,.068,1.292,b-.179,.09,t-.241,black);
      panel(a+.19,b-.204,.057,1.303,t-.261,vision);
    }
  }
  B(x+w+.173,-.051,1.144,x+w+.261,.061,1.326,lead);
  B(x+w+.191,-.062,1.239,x+w+.247,-.047,1.287,silver);
}
function brick(a,b,z,h,m=masonry){
  B(a,0,z,b,.247,h,m);
  if(z<.581) {
    B(a,-.019,z,b,.189,.471,base);
    B(a,-.014,.469,b,.08,.517,cast);
  }
}
function signedFace(w){
  // Stepped brick overhang and individual metal characters on standoffs.
  for(const [word,x,z,span,h] of [['HOME OF THE',8.437,7.81,5.44,.623],['VARSITY BLUES',7.751,6.691,6.811,.728]]){
    for(const [d,off,m] of [[-.034,0,chip],[-.085,.016,steel],[-.102,.023,inox]])
      inscription(word,x,d,z+off,span,h,m);
    for(let j=0;j<11;j++){
      const l=x+(j+.5)*span/11;
      rod(v(l,-.092,z+h*.441),v(l,.05,z+h*.441),.016,lead,6);
    }
  }
  for(const x of [3.201,7.073,14.991])B(x-.013,-.014,soffit+.06,x+.012,.008,roof-.092,seam);
  B(-.015,-.033,soffit-.03,w+.014,.345,soffit+.082,lead);
  B(-.047,-.061,soffit+.058,w+.029,.083,soffit+.103,zinc);
  // Galvanized flashings at two through-wall parapet scuppers.
  for(const u of [2.636,13.967]){
    B(u-.157,-.069,10.031,u+.172,.337,10.389,frame);
    B(u-.117,-.086,10.214,u+.115,.169,10.344,cavity);
    B(u-.154,-.294,10.169,u+.178,.018,10.217,steel);
    for(const k of pair)B(u+k*.149-.018,-.293,10.157,u+k*.149+.018,-.018,10.315,frame);
  }
}
function changingDoors(){
  // Separate alcove between stair glazing and the lower run of louvers.
  facade([693.01,443.73],[690.15,443.7],w=>{
    brick(0,.39,.03,soffit);
    brick(2.46,w,.03,soffit);
    brick(.39,2.46,2.736,soffit);
    pairDoors(.39,2.07,2.736,grate);
  });
  facade([693.018,442.492],[693.01,443.73],w=>brick(0,w,.078,soffit));
  const a=[693.018,442.492],b=[709.487,442.64];
  facade(b,a,w=>{
    const l=4.33,r=6.471;
    brick(0,l,.08,soffit); brick(r,11.942,.069,soffit);brick(l,r,2.791,soffit);
    pairDoors(l,r-l,2.791,navy,true);
    brick(11.942,w,.032,.568);brick(11.942,w,3.759,soffit);
    // Interior change-room lobby behind the two rows of glazing.
    B(11.951,.122,.03,w,4.331,.203,concrete);
    B(11.97,.128,3.786,w,4.317,3.866,panels);
    B(11.957,4.178,.167,w,4.451,3.978,base);
    B(11.947,.136,.189,12.061,4.223,soffit,concrete);
    B(w-.137,.115,.171,w,4.229,soffit,concrete);
    B(12.111,4.112,.379,w-.016,4.229,1.404,navy);
    B(12.171,4.051,1.39,w-.044,4.191,1.443,panels);
    B(12.984,1.112,3.711,15.79,1.273,3.801,chalk);
    B(13.071,2.418,.543,15.981,2.899,.615,stone);
    for(const u of [13.174,14.632,15.789])B(u,2.491,.2,u+.079,2.83,.561,grate);
    for(const u of [12.148,15.868]){
      B(u,3.74,.202,u+.781,4.133,2.501,zinc);
      for(const x of [u+.031,u+.4]){
        B(x,3.713,.312,x+.336,3.752,2.438,frame);
        for(let k=0;k<6;k++)B(x+.068,3.699,2.081+k*.045,x+.271,3.72,2.109+k*.045,grate);
        B(x+.055,3.674,1.294,x+.134,3.732,1.428,lead);
      }
    }
    emitter(v(14.413,1.351,3.39),4.123,8.43,0xffebce,3);
    for(const k of [0,1,2,3]){
      const x=11.999+k*1.632;
      B(x-.049,-.084,.578,x+.06,.213,3.789,zinc);
      if(k===3)break;
      for(const [z,t] of [[.595,2.949],[3.017,3.734]])panel(x+.053,x+1.583,.025,z,t,vision);
      B(x,-.026,2.938,x+1.641,.156,3.041,hinge);
    }
    B(.048,-2.219,4.248,w,-.021,soffit,panels);
    for(let i=0;i<25;i++){
      const x=.079+i*.698;
      B(x,-2.153,4.234,x+.019,-.014,4.263,steel);
    }
  });
  for(const x of [694.639,697.117,700.31,704.797,708.495])downlight(x,443.711,4.249,true);
  for(const x of [693.166,698.106,709.714]){
    B(x-.109,444.47,.087,x+.113,444.675,4.318,grate);
    B(x-.135,444.44,.16,x+.14,444.698,.452,base);
    B(x-.152,444.41,4.137,x+.149,444.714,4.276,steel);
  }
  B(709.398,442.417,.114,709.599,444.757,soffit,lead);
}
function ventCourt(){
  // The blank brick wall sits back slightly from the dark electrical
  // intake at grade. A projecting zinc weather hood covers both doors.
  const f=segment(terrace[6],terrace[7]),w=f.width;
  const edge=12.621;
  facade(terrace[7],terrace[6],len=>{
    B(.018,.173,.042,edge,.352,soffit,cavity);
    B(0,-.04,.065,edge,.178,.734,base);
    B(.012,-.089,.717,edge,.181,.794,cast);
    B(.011,-.11,3.946,edge,.252,soffit,grate);
    for(const x of [.081,3.18,6.317,9.432,12.587]){
      B(x-.043,-.18,.656,x+.043,.201,4.137,grate);
      for(const z of [.826,3.774])B(x-.064,-.194,z,x+.066,-.134,z+.055,hinge);
    }
    for(const x of [2.914,9.722,13.718]){
      B(x-.122,-.171,1.77,x+.127,-.155,2.119,white);
      B(x-.091,-.179,1.932,x+.09,-.166,2.032,paint);
      for(const h of [1.815,1.86])B(x-.083,-.18,h,x+.084,-.174,h+.017,chip);
    }
    B(edge,-.109,.073,13.373,.256,soffit,grate);
    B(15.523,-.109,.081,len,.261,soffit,grate);
    B(13.373,-.094,3.058,15.523,.238,soffit,lead);
    pairDoors(13.373,2.15,3.058,grate);
    for(const x of [edge+.119,13.213,15.653,len-.139])B(x-.024,-.139,.16,x+.024,-.086,soffit,lead);
    B(edge-.093,-.584,3.869,len+.037,.176,4.116,zinc);
    B(edge-.121,-.599,4.081,len+.059,.172,4.166,steel);
    for(const x of [12.799,16.049])beam(v(x,-.514,3.895),v(x,-.062,3.439),.057,.051,lead);
    B(-.051,-.168,4.21,len+.025,.187,soffit+.12,lead);
    B(-.054,-.231,soffit+.068,len+.029,.237,soffit+.147,steel);
  });
  shade(f,w-edge+.041,w-.044,.784,3.988,.103);
  downlight(710.366,442.796,3.857,true,Math.PI/2);
  for(const t of [.6,2.128,5.266,8.423,11.578]){
    f.ledge(t-.011,t+.011,soffit+.286,roof-.086,-.006,.012,seam);
  }
}
function serviceLane(){
  // Southern lane between the pavilion and the Lawson centre. The number
  // and positions of service openings on this obscured return are inferred.
  const path=[[596.105,427.744],[656.691,428.186],[676.912,428.421],[681.23,428.451],
    [710.031,428.524],[709.951,427.696],[714.584,424.243],[731.161,424.094],
    [731.292,422.97],[655.41,421.89],[596.073,422.112]];
  plate(path,.154,lane);
  for(const y of [422.353,427.335]){
    const t=segment([597.17,y],[654.939,y+.303]);
    t.ledge(0,t.width,.125,.161,-.107,.068,concrete);
  }
  for(const [x,y] of [[622.176,427.126],[654.596,426.916],[683.684,427.496],[707.142,427.917]]){
    B(x-.311,y-.26,.141,x+.31,y+.244,.17,steel);
    B(x-.284,y-.224,.163,x+.287,y+.203,.176,cavity);
    for(let i=-6;i<=6;i++)B(x+i*.04-.009,y-.218,.171,x+i*.04+.009,y+.194,.184,grate);
  }
  const [west,east]=[terrace[11],terrace[8]];
  facade(terrace[12],west,w=>{
    brick(0,2.303,-.028,soffit);brick(5.784,w,-.025,soffit);
    brick(2.303,5.784,3.513,soffit);
    B(2.303,.241,.102,5.784,.319,3.514,cavity);
    B(2.227,-.019,.033,5.855,.278,.189,cast);
    for(let k=0;k<23;k++){
      const z=.19+k*.143;
      B(2.36,.116,z,5.718,.249,z+.133,grate);
      B(2.371,.102,z+.083,5.71,.119,z+.102,steel);
    }
    for(const x of [2.317,5.763])B(x-.061,-.041,.145,x+.066,.214,3.563,zinc);
    B(2.219,-.24,3.496,5.884,.152,3.72,lead);
    for(const x of [1.537,8.126,13.461])B(x-.012,-.011,.563,x+.013,.008,roof-.128,seam);
  });
  facade(terrace[10],terrace[9],w=>{
    brick(0,.717,.081,soffit);brick(2.956,w,.082,soffit);brick(.717,2.956,2.746,soffit);
    pairDoors(.717,2.239,2.746,lead);
    B(.531,-.437,2.871,3.224,.087,3.029,steel);
    B(.521,-.448,2.982,3.238,.1,3.061,frame);
  });
  for(const i of [8,10,12,13]){
    const p=segment(terrace[i],terrace[i+1]);
    p.ledge(0,p.width,.014,soffit,-.267,0,masonry);
    p.ledge(0,p.width,.028,.502,-.199,.011,base);
  }
  const f=segment(terrace[7],east);
  facade(east,terrace[7],w=>{
    brick(0,4.115,-.108,soffit);brick(4.115,12.672,.07,.794);brick(4.115,12.672,3.328,soffit);
    brick(12.672,18.46,.034,soffit);brick(18.46,20.673,2.795,soffit);
    brick(20.673,w,.025,soffit);pairDoors(18.46,2.213,2.795,chip);
    for(const x of [3.819,13.162,18.077,24.292]){
      B(x-.016,-.011,.53,x+.013,.008,roof-.068,seam);
    }
    for(const x of [.483,16.115,w-.531]){
      B(x-.183,-.176,3.178,x+.169,.036,3.412,lead);
      B(x-.147,-.194,3.116,x+.131,-.023,3.211,chalk);
    }
    for(const x of [17.673,21.366]) {
      rod(v(x,-.811,.132),v(x,-.811,1.183),.096,steel,10);
      for(const z of [.914,1.061])rod(v(x,-.811,z),v(x,-.811,z+.062),.099,paint,10);
    }
    B(w-.271,-.46,.055,w+.019,.248,4.412,cast);
  });
  shade(f,f.width-12.672,f.width-4.115,.775,3.348,.054);
  for(const [x,y] of [[665.227,427.899],[678.982,427.163],[700.85,428.061]])downlight(x,y,3.804);
}
export function changingWing(){
  slab(terrace,soffit,roof,membrane,masonry);
  perimeter(terrace,roof-.048,roof+.213,.018,.269,redBrick);
  perimeter(terrace,roof+.194,roof+.273,.074,.417,white);
  perimeter(terrace,roof-.038,roof+.12,-.232,.077,zinc);
  facade(terrace[6],terrace[5],signedFace);
  changingDoors();ventCourt();serviceLane();
  // Substantial transverse bearings behind the service wall and stair.
  for(const [i,j] of [[1,2],[2,3]]){
    const f=segment(terrace[i],terrace[j]);
    f.ledge(0,f.width,.055,soffit,-.314,-.041,grate);
  }
  const spine=segment([660.774,430.72],[681.18,444.22]);
  spine.ledge(0,spine.width,.021,soffit,-.293,-.115,base);
  plate([[661.877,428.114],[656.513,428.001],[653.216,433.107],[678.293,448.931],
    [681.234,444.482],[687.187,448.446],[689.064,448.498],[693.114,446.621],
    [710.027,446.734],[710.029,439.861],[685.559,436.257]],.166,concrete);
}

function condenserFan(fine){
  const centre=v(0,0,0);
  rod(centre,centre.add(Z.scale(.061)),.427,aluminium,fine?22:12);
  rod(centre.add(Z.scale(.057)),centre.add(Z.scale(.078)),.397,black,fine?20:12);
  rod(centre.add(Z.scale(.071)),centre.add(Z.scale(.136)),.071,steel,9);
  for(let i=0;i<5;i++){
    const a=i*Math.PI*2/5;
    const p=(r,t,z)=>v(r*Math.cos(a+t),r*Math.sin(a+t),z);
    quad(p(.042,-.07,.086),p(.335,-.18,.108),p(.358,.231,.091),p(.074,.916,.089),grate);
  }
  if(!fine)return;
  for(const r of [.136,.259,.39]){
    const p=i=>v(r*Math.cos(Math.PI*i/8),r*Math.sin(Math.PI*i/8),.133);
    for(let i=0;i<16;i++)rod(p(i),p(i+1),.009,hinge,4);
  }
  for(let k=0;k<3;k++){
    const t=v(.418*Math.cos(k*Math.PI/3),.418*Math.sin(k*Math.PI/3));
    rod(v(0,0,.142).sub(t),v(0,0,.142).add(t),.012,frame,5);
  }
}
function perforated(fine){
  // Permeable safety screen, seen edge-on as two bands and a central
  // rail. Keep actual voids even in the lower-detail prototype.
  const n=fine?29:17;
  for(let i=0;i<n;i++){
    const z=(i+.2)/n,w=.803/n;
    quad(v(0,0,z),v(2,0,z),v(2,.011,z+w),v(0,.011,z+w),silver);
    quad(v(0,.011,z+w),v(2,.011,z+w),v(2,0,z),v(0,0,z),equipment);
  }
  if(fine)for(let j=0;j<21;j++){
    const x=(j+.5)*2/21;
    quad(v(x-.009,-.003,0),v(x+.009,-.003,0),v(x+.009,-.003,1),v(x-.009,-.003,1),frame);
  }
}
function rail(a,b,n){
  const f=segment(a,b),step=f.width/n,phi=Math.atan2(-f.u.y,-f.u.x);
  for(const z of [11.186,12.129,13.108]){
    f.ledge(-.048,f.width+.047,z-.074,z+.056,-.18,.056,steel);
    f.ledge(-.041,f.width+.043,z+.038,z+.068,-.201,.059,frame);
  }
  for(let i=0;i<=n;i++){
    const x=step*i;
    f.ledge(x-.064,x+.066,10.558,13.183,-.132,.054,zinc);
    f.ledge(x-.069,x+.067,13.142,13.201,-.166,.089,frame);
    for(const z of [11.291,12.941])rod(f.at(x,z,.055),f.at(x,z,.106),.027,inox,6);
    if(i<n)for(const z of [11.201,12.145])fit(perforated,f.at(x+step,z,.006),phi,step/2,.936,73);
  }
}
function condenser(x,n){
  const y=432.081,w=1.127*n;
  for(const t of [x+.118,x+w-.123]){
    B(t-.088,y-.113,10.774,t+.09,y+1.557,10.945,steel);
    B(t-.137,y-.148,10.912,t+.136,y+1.681,10.986,frame);
  }
  B(x,y,10.953,x+w,y+1.482,12.027,equipment);
  B(x-.031,y-.054,12.008,x+w+.031,y+1.511,12.089,white);
  for(let j=0;j<n;j++){
    const l=x+1.127*j,u=l+.565;
    fit(condenserFan,v(u,y+.72,12.084),0,1,1,59);
    B(l+.042,y-.031,11.058,l+1.081,y+.039,11.957,grate);
    for(let k=0;k<14;k++)B(l+.061,y-.054,11.087+.062*k,l+1.065,y-.021,11.129+.062*k,steel);
    B(l+.083,y-.064,11.721,l+.28,y-.038,11.841,white);
    B(l+.111,y-.07,11.775,l+.258,y-.061,11.806,navy);
  }
  for(const z of [11.183,11.407]){
    rod(v(x+w,432.961,z),v(x+w+.246,432.961,z),.039,hinge,7);
    rod(v(x+w+.246,432.961,z),v(x+w+.246,434.156,z),.041,zinc,7);
  }
}
function airBank(){
  const runs=[681.596,682.494,683.979,685.541,687.137,688.743,690.327,691.895,693.411,694.809];
  for(const y of [434.186,436.651]){
    B(681.272,y-.079,10.746,694.893,y+.067,11.078,steel);
    B(681.382,y-.136,11.041,694.891,y+.136,11.121,frame);
  }
  for(let i=0;i<runs.length-1;i++){
    const a=runs[i],b=runs[i+1],h=i===0?12.649:13.187;
    B(a,433.981,11.094,b-.027,437.023,h,equipment);
    B(a+.011,433.92,h-.064,b-.013,437.067,h+.047,white);
    for(const x of [a+.021,b-.072])B(x-.022,433.901,11.073,x+.024,437.045,h+.057,frame);
    B(a+.093,433.945,11.274,b-.113,433.982,h-.185,frame);
    B(a+.14,433.934,11.323,b-.158,433.957,h-.217,equipment);
    B(a+.206,433.897,11.779,a+.246,433.956,11.962,lead);
    if(i===3||i===7){
      B(a+.196,437.003,11.287,b-.154,437.072,12.477,steel);
      for(let j=0;j<10;j++)B(a+.224,437.038,11.386+j*.103,b-.173,437.109,11.419+j*.103,frame);
    }
  }
  for(const z of [11.13,11.47,11.697]){
    const a=v(681.127,438.074,z),b=v(694.261,438.074,z);
    rod(a,b,.091,hinge,9);
    for(const x of [682.479,686.719,690.801,694.091]){
      rod(v(x,438.074,z),v(x,436.988,z),.069,zinc,7);
      rod(v(x,438.074,z),v(x+.065,438.074,z),.119,frame,7);
    }
  }
}
function roofAccess(){
  B(677.149,427.424,10.214,681.135,437.125,13.479,redBrick);
  B(677.082,427.346,13.441,681.21,437.221,13.568,white);
  B(677.386,427.638,13.559,680.884,436.934,13.589,gravel);
  const curb=[[677.113,427.379],[677.115,437.18],[681.173,437.181],[681.163,427.371]];
  perimeter(curb,13.53,13.711,.052,.241,frame);
  perimeter(curb,13.69,13.754,.096,.36,white);
  B(681.117,430.974,10.763,681.24,432.145,12.965,lead);
  B(681.223,431.04,10.786,681.259,432.084,12.891,steel);
  B(681.24,431.891,11.734,681.311,432.009,11.892,silver);
  B(681.116,430.862,12.941,681.679,432.238,13.067,aluminium);
  for(const y of [436.121,436.691])rod(v(676.874,y,10.249),v(676.874,y,14.497),.032,frame,8);
  for(let i=0;i<14;i++){
    const z=10.482+i*.298;
    rod(v(676.874,436.109,z),v(676.874,436.719,z),.021,steel,7);
    if(i%4===0)for(const y of [436.121,436.691])rod(v(676.853,y,z),v(677.171,y,z),.035,zinc,7);
  }
}
export function serviceRoof(){
  roofAccess();
  // Four independent roof sumps and the raised, drained equipment area.
  for(const [x,y] of [[700.212,441.741],[706.107,440.672],[700.669,430.461],[706.593,431.106],
    [672.991,429.826],[670.977,434.407]]){
    B(x-.307,y-.334,roof-.024,x+.319,y+.312,roof+.036,gravel);
    rod(v(x,y,roof+.03),v(x,y,roof+.082),.237,steel,12);
    rod(v(x,y,roof+.074),v(x,y,roof+.103),.188,black,12);
    for(let i=-2;i<=2;i++)B(x+i*.061-.016,y-.147,roof+.099,x+i*.061+.014,y+.152,roof+.118,zinc);
  }
  for(const [x,y] of [[705.825,439.12],[707.297,440.151],[698.314,441.223],[673.97,437.502],[694.816,441.27]]){
    B(x-.273,y-.26,roof-.013,x+.284,y+.278,roof+.044,membranePatch);
    rod(v(x,y,roof+.021),v(x,y,roof+.293),.094,grate,9);
    rod(v(x,y,roof+.257),v(x,y,roof+.326),.152,steel,9);
  }
  for(let i=0;i<8;i++){
    const x=697.218+i*1.657;
    B(x,428.531,roof-.02,x+.023,444.501,roof+.016,membranePatch);
  }
  for(const x of [680.651,682.792,685.026,687.215,689.411,691.634,693.768,696.016]){
    for(const y of [430.817,434.947,439.161]){
      B(x-.293,y-.286,roof-.028,x+.288,y+.275,10.341,rubber);
      B(x-.107,y-.123,10.332,x+.126,y+.134,10.752,zinc);
    }
  }
  B(680.513,430.29,10.567,696.401,439.316,10.779,gravel);
  B(680.531,430.35,10.754,696.357,439.271,10.824,aluminium);
  for(let k=0;k<16;k++)B(681.239+k*.933,430.389,10.819,681.26+k*.933,439.171,10.849,zinc);
  const a=[680.603,439.204],b=[696.312,439.221],c=[696.291,430.442],d=[681.143,430.429];
  rail([680.614,437.084],a,1);rail(a,b,7);rail(b,c,4);rail(c,d,7);
  condenser(682.752,1);condenser(686.398,2);condenser(690.449,2);
  airBank();
}
