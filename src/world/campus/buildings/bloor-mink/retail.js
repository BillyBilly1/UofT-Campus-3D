import {garment,folds,shoe,spots,bottles,camel,plum,jean,blush} from './merchandise.js';
// Infill inside the original survey shells in charles/bloor. Western shopfronts
// run toward the left in campus coordinates when viewed from the north sidewalk.
import { B,M,X,Y,Z,v,place,panel,face,quad,rod,sign,iron,zinc,snow,bronze,ash,
  glowing,vitrine,brass,smoke,lead,rail,lamp,stone,oak,cream,lights,casework,
  fascia,table,black,pale,buff,glazing,shade,jersey,ruby,cobalt,blade } from './fittings.js';
const orange=new M(0xf38025,1.32),sandstone=new M(0xc8ac92,.0212),creamTile=new M(0xe1d6c9,.0214);
export function watchRow(){
  place(v(1223.39,617.27),X.scale(-1),()=>{
    vitrine(0,7.61,3.92,3,1,iron,5.97,black);
    B(0,-.086,3.89,7.61,.423,9.12,black);
    for(let j=0;j<49;j++)B(.041+j*.153,-.155,4.31,.091+j*.153,-.064,9.064,iron);
    sign('MCM',3.78,-.214,5.39,3.072,.83,brass);
    for(let j=0;j<7;j++){
      const t=j*Math.PI/6;
      rod(v(3.78+1.65*Math.cos(t),-.207,5.57+1.67*Math.sin(t)),v(3.78+1.46*Math.cos(t+.117),-.212,5.57+1.42*Math.sin(t)),.073,brass,6);
    }
    casework(1.28,1.36,2.14,'bags');casework(6.33,1.54,2.153,'bags');
    vitrine(7.61,12.15,3.438,2,0,zinc,6.38,cream,.179,.14,2);
    B(7.61,-.091,3.389,12.15,.481,9.112,smoke);
    fascia(7.61,12.15,2.973,4.145,black,'MOOMOO',glowing,.319,.473);
    B(8.77,-.137,4.183,11.236,-.087,8.218,snow);
    for(let j=0;j<2;j++){
      B(8.83,-.15,4.251+j*1.966,11.153,-.124,6.118+j*1.966,orange);
      B(9.533,-.162,4.529+j*1.966,10.303,-.15,5.817+j*1.966,black);
    }
    moomooMark(8.23,-.387,3.377,.681);
    blade(7.94,4.517,'MOOMOO',1.11,snow,orange);
    casework(11,1.63,1.814,'tech');
    screens(10.781,3.423,2.126);
    for(const x of [1.242,6.289]){
      B(x-1.082,3.383,.261,x+1.082,3.669,3.487,bronze);
      for(let j=0;j<3;j++){
        const z=.654+.666*j;
        B(x-.979,2.921,z,x+.949,3.481,z+.068,brass);
        B(x-.927,2.932,z-.062,x+.891,3.097,z,lamp);
        for(const s of [-1,1]){
          const u=x+s*.378;
          B(u-.217,3.019,z+.069,u+.217,3.296,z+.421,j===1?bronze:camel);
          B(u-.236,2.971,z+.333,u+.232,3.053,z+.452,j<2?camel:creamTile);
          B(u-.035,2.951,z+.259,u+.035,3.02,z+.359,brass);
          rod(v(u-.112,3.162,z+.42),v(u,3.161,z+.551),.019,black,5);
          rod(v(u,3.161,z+.551),v(u+.112,3.161,z+.42),.019,black,5);
        }
      }
    }
  });
  place(v(1243.57,617.93),X.scale(-1),()=>{
    fascia(.18,7.55,3.801,4.608,cobalt,'APM MONACO',snow,.251,.364,1.13);
    casework(1.052,1.08,1.491,'jewel');casework(5.78,1.084,2.331,'jewel');
    fascia(7.882,13.11,3.812,4.631,bronze,'NATURAL BLOSSOM',glowing,.254,.271);
    casework(12.14,1.06,1.516,'cosmetics');
    beautyWall(8.41,12.781,2.797,3.353,brass);
    for(const x of [1.063,5.818]){
      B(x-.69,2.491,.339,x+.69,2.654,3.23,cobalt);
      for(let i=0;i<4;i++){
        const r=.311+.073*i;
        const pt=j=>v(x+r*Math.cos(j*Math.PI/9),2.416,2.184+r*Math.sin(j*Math.PI/9));
        for(let j=0;j<18;j++)rod(pt(j),pt(j+1),.018,i%2?brass:snow,5);
      }
    }
    fascia(13.344,19.61,3.821,4.605,black,'93',snow,.262,.379);
    for(const t of [7.76,13.19,19.47]) {
      B(t-.173,-.271,.139,t+.171,.22,8.96,sandstone);
      B(t-.209,-.313,4.511,t+.204,.291,4.842,creamTile);
      for(let j=0;j<6;j++)panel(t-.167,t+.169,-.277,4.977+j*.635,5.012+j*.635,ash);
    }
    for(let k=0;k<3;k++){
      const l=k*6.54,r=l+6.54;
      B(l,-.32,8.522,r,.416,8.716,pale);
      for(let j=0;j<12;j++)B(l+.166+j*.536,-.321,8.283,l+.277+j*.536,.136,8.537,creamTile);
    }
  });
  place(v(1264.58,618.46),X.scale(-1),()=>{
    sign('COS',6.18,-.998,4.692,3.94,.792,glowing);
    for(const x of [1.84,8.17,12.44,18.18]){
      B(x-.884,.871,.186,x+.884,2.171,.41,stone);
      garment(x,1.516,.411,x<9?snow:iron,x<5||x>16?'coat':'dress',1.292);
      shoe(x,1.139,.411,bronze,x<9?'boot':'low');
      spots(x-.806,x+.796,.648,3.878,3);
    }
    for(let j=0;j<5;j++)rail(1.97+j*4.1,1.338,2.713,bronze,5.664);
  });
}
export function sephora(){
  place(v(1278.29,614.13),X.scale(-1),()=>{
    B(0,-.344,3.622,9.97,.118,5.851,black);
    sign('SEPHORA',4.979,-.401,4.546,6.217,.651,snow);
    for(const x of [0,8.43])for(let j=0;j<8;j++)B(x+j*.191,-.391,.172,x+j*.191+.188,.173,3.651,j%2?snow:black);
    casework(2.573,.697,1.869,'cosmetics');
    casework(7.238,.697,1.933,'cosmetics');
    beautyWall(1.564,4.083,2.209,3.297,black);beautyWall(5.694,8.314,2.209,3.297,black);
    for(const x of [2.624,7.233])spots(x-.93,x+.93,.467,3.524,3);
    for(let j=0;j<4;j++)B(.371+j*2.437,-.041,6.571,.519+j*2.437,.23,13.972,iron);
  });
}
export function bellairPlinth(w){
  // The former corner department store and Burberry share a 2-storey plinth;
  // Van Cleef meets the angled Hermès wall at the eastern end.
  vitrine(0,11.41,4.921,5,1,iron,4.362,pale);
  B(0,-.092,4.882,11.41,.49,9.92,creamTile);
  sign('100 BLOOR',5.72,-.134,5.834,5.032,.45,bronze);
  oneHundred();
  burberry();
  vitrine(25.94,w,4.659,7,3,bronze,4.198,oak);
  B(25.94,-.122,4.637,w,.396,9.962,bronze);
  sign('VAN CLEEF',34.292,-.193,5.316,6.781,.453,glowing,.09);
  sign('ARPELS',34.292,-.193,4.812,3.641,.316,glowing,.1);
  jewelNiches();
  for(const x of [27.31,30.89,37.65,41.29])casework(x,1.79,2.917,'jewel');
  for(let x=26.11;x<w-.41;x+=1.068){
    B(x,-.192,6.164,x+.049,-.12,9.96,brass);
    for(let j=0;j<3;j++){
      const z=6.42+j*1.078;
      for(const k of [-1,1])rod(v(x,-.216,z),v(x+k*.491,-.218,z+.519),.019,brass,4);
    }
  }
}
export function hermes(w,i){
  if(i>3)return false;
  vitrine(0,w,4.175,Math.max(2,Math.round(w/2.58)),i===3?[1,2]:-1,bronze,3.29,oak);
  B(0,-.17,4.128,w,.433,7.162,sandstone);
  for(let j=0;j<7;j++)panel(.018,w-.018,-.184,4.293+j*.416,4.303+j*.416,bronze);
  for(const x of [.01,w-.191])B(x,-.232,.173,x+.188,.414,7.142,creamTile);
  if(i===2||i===3){
    if(i===3)hermesShelves(w);
    sign('HERMES',w*.5,-.219,5.107,4.262,.529,black);
    sign('PARIS',w*.5,-.224,4.771,1.324,.191,black);
  }
  for(let j=1.327;j<w-.693;j+=2.769)if(i!==3||j<2.3||j>w-2.29) {
    if(i===3||i===0)casework(j,1.149,1.852,'bags');
    if(i===1){
      B(j-.794,1.033,.182,j+.795,2.041,.679,creamTile);
      garment(j,1.588,.68,j>2?camel:cream,'coat',1.249);
      shoe(j-.327,1.242,.68,bronze,'boot');
    }
    if(i===2){
      for(let k=0;k<4;k++){
        const u=j-.813+.413*k;
        const z=2.632-.148*(k%2);
        rod(v(u,1.794,z),v(u,1.794,3.973),.011,brass,5);
        const p=(t,l)=>v(u+l*.19,.878+.084*Math.sin(t*.791+l),z-t*.194);
        rod(v(u,1.794,z),v(u,.879,z),.011,brass,5);
        for(let t=0;t<9;t++)quad(p(t,-1),p(t+1,-1),p(t+1,1),p(t,1),[camel,blush,cream,plum][k]);
        for(const t of [1,7])rod(p(t,-1),p(t,1),.018,k===3?brass:bronze,5);
      }
    }
    spots(j-.884,j+.866,.693,3.981,3);
  }
  return true;
}
export function oneTen() {
  place(v(1082.01,644.61),X,()=>{
    vitrine(0,8.11,4.13,4,2,bronze,5.79,oak);
    fascia(0,8.11,4.11,6.113,bronze,'LADERACH',snow,.171,.461);
    chocolate(2.081,3.227);chocolate(7.072,1.591);
    spots(.516,3.731,.757,3.951,4,brass);
    for(let k=0;k<3;k++)for(let j=0;j<12;j++){
      const a=.44+j*.609;
      B(a,4.11,.51+k*.61,a+.471,4.492,.876+k*.61,[brass,bronze,creamTile][(j+2*k)%3]);
      B(a-.054,4.066,.44+k*.61,a+.564,4.723,.51+k*.61,creamTile);
    }
  });
  place(v(1090.13,644.61),X,()=>{
    vitrine(0,15.31,4.843,7,[1,2,4,5],iron,6.26,creamTile);
    fascia(0,7.62,3.44,4.821,black,'WINNERS',snow,.226,.384);
    fascia(7.62,15.31,3.44,4.821,snow,'HOMESENSE',ruby,.226,.389);
    B(0,-.121,4.821,15.31,.22,6.113,stone);
    for(let j=0;j<8;j++)B(3.09,1.91+j*.43,.186,11.65,2.33+j*.43,.302+j*.196,ash);
    homeEntrance();
    for(const x of [3.11,7.23,11.58])rod(v(x,1.81,.951),v(x,5.29,2.612),.052,zinc,6);
  });
  place(v(1112.06,644.61),X,()=>{
    vitrine(0,11.17,4.528,5,1,cobalt,6.19,cream);
    fascia(0,11.17,4.52,6.113,cobalt,'PARIS BAGUETTE',glowing,.228,.415);
    shade(0,11.17,3.491,.613,1.083,cobalt);
    for(const x of [1.119,5.323,8.877])table(x,1.627);
    for(const x of [1.381,4.91,8.282]){
      casework(x,3.493,2.5,'food');
      for(let k=0;k<6;k++){
        const t=x-.819+k*.283;
        rod(v(t,3.72,1.287),v(t,4.08,1.757),.121,oak,6,.065);
      }
      rod(v(x,1.761,2.571),v(x,1.761,4.371),.024,lead,6);
      rod(v(x,1.761,2.332),v(x,1.761,2.571),.241,lamp,8,.081);
    }
  });
  place(v(1135.22,644.61),X,()=>{
    vitrine(0,9.03,4.262,4,2,bronze,4.72,cream);
    fascia(0,9.03,4.258,6.118,brass,'LOCCITANE',bronze,.236,.471);
    for(const x of [1.43,3.219,7.873]){
      casework(x,1.42,1.594,'beauty');
      bottles(x-.432,2.123,.967,[brass,plum,cream,blush,plum],1.387);
    }
    beautyWall(.351,4.226,3.452,3.564,brass);
    beautyWall(6.916,8.846,3.711,3.329,brass);
    shade(.12,8.95,3.37,.61,1.09,brass);
  });
}

// 95A faces both Bloor and St Thomas. Its white three-storey return has only
// three shop bays. The stair doors and smaller upper windows continue south.
function moomooMark(x,y,z,s) {
  const at=(u,h)=>v(x+s*u,y,z+s*h);
  for(const [u,h,w] of [[-.123,.427,.289],[.162,.632,.194],[.387,.534,.118]]){
    const o=at(u,h);
    rod(o,o.sub(Y.scale(.035)),w*s,orange,13);
  }
  for(const [a,b] of [[[-.41,.427],[-.606,.07]],[[-.13,.29],[-.14,.047]],[[.21,.751],[.42,.9]]])
    rod(at(...a),at(...b),s*.072,orange,6);
  rod(at(.204,.687),at(.204,.687).sub(Y.scale(.049)),.042*s,black,7);
}
export function moomooReturn(w,h){
  const plaster=new M(0xe2d4c3,.0214), warm=new M(0xeae5df,.291);
  const bay=w/8;
  for(let j=0;j<8;j++){
    const a=j*bay,b=a+bay,x=(a+b)/2;
    B(a,0,6.263,b,.41,6.948,plaster);
    B(a,0,8.261,b,.41,h,plaster);
    for(const [l,r] of [[a,x-.654],[x+.654,b]])B(l,0,6.941,r,.411,8.264,plaster);
    lights(x-.654,x+.654,6.946,8.267,2,zinc,.032);
    B(x-.74,-.084,6.897,x+.74,.221,6.966,warm);
    if(j<3){
      B(a,-.086,.162,a+.219,.391,6.253,warm);
      B(b-.213,-.086,.162,b,.391,6.253,warm);
      vitrine(a+.211,b-.211,2.893,2,-1,snow,3.179,cream,.177,.092,j===0?1:0);
      B(a+.22,.047,2.858,b-.211,.387,4.143,warm);
      vitrine(a+.211,b-.211,6.228,1,-1,snow,1.826,cream,4.141,.101);
      B(a+.204,-.14,6.138,b-.193,.21,6.275,warm);
      for(const u of [a+.179,b-.174])B(u-.034,-.161,.176,u+.034,.041,6.228,zinc);
      if(j===1){
        moomooMark(x,-.157,3.167,.837);
        sign('MOOMOO',x,-.127,2.984,1.691,.217,bronze);
      }
      B(x-.83,1.19,.189,x+.87,1.56,.61,j===0?warm:orange);
      B(x-.768,.943,4.581,x+.768,1.14,5.826,warm);
      if(j===2)moomooMark(x,.872,4.635,1.193);
      else{
        B(x-.398,.871,4.661,x+.398,.967,5.747,black);
        panel(x-.352,x+.352,.846,4.741,5.688,orange);
        for(let k=0;k<5;k++)panel(x-.289,x+.22-k*.062,.814,5.008+k*.086,5.039+k*.086,snow);
      }
      if(j===0)casework(x,1.11,2.04,'tech');
      else screens(x,2.044,b-a-.67);
    }else {
      for(const z of [.186,3.313]){
        const entry=z<1&&[4,6].includes(j);
        const lo=z+(entry?0:.951);
        for(const [a,b]of [[x-bay/2,x-.78],[x+.78,x+bay/2]])B(a,0,z,b,.28,z+3.128,plaster);
        if(!entry)B(x-.78,0,z,x+.78,.311,lo,plaster);
        B(x-.78,0,z+2.541,x+.78,.318,z+3.142,plaster);
        if(entry){
          B(x-.781,.424,z,x+.78,.61,z+2.556,bronze);
          for(const d of [-.736,.736])B(x+d-.052,-.083,z,x+d+.052,.46,z+2.567,warm);
          B(x-.838,-.31,z+2.53,x+.839,.41,z+2.752,warm);
          rod(v(x+.49,.339,z+.97),v(x+.49,.339,z+1.376),.024,brass,7);
        }else lights(x-.78,x+.78,lo,z+2.541,2,zinc,.131);
      }
    }
  }
  B(-.11,-.178,h-.172,w+.12,.33,h+.061,creamTile);
  moomooMark(1.761,-.213,8.07,1.12);
  sign('MOOMOO',4.071,-.211,8.372,3.081,.45,glowing);
}
function burberry(){
  // A narrow double-height cut through the pale metal shell and low
  // cantilevered black awnings. Tall lower side cases are separately lit.
  vitrine(11.41,25.94,4.638,6,[2,3],bronze,5.711,buff);
  vitrine(11.41,25.94,9.924,6,-1,bronze,5.797,cream,4.674);
  for(const [a,b]of [[11.41,15.242],[18.647,25.94]]){
    const n=Math.ceil((b-a)/1.066);
    B(a,-.107,3.91,b,.223,9.951,sandstone);
    for(let j=0;j<n;j++){
      const l=a+j*(b-a)/n;
      B(l+.008,-.136,4.077,l+(b-a)/n-.008,-.11,9.849,creamTile);
      for(const z of [6.18,8.238])B(l+.014,-.141,z,l+(b-a)/n-.014,-.132,z+.011,buff);
    }
  }
  B(15.232,-.134,7.962,18.657,.26,9.931,creamTile);
  B(15.201,-.184,7.931,18.698,.262,8.149,black);
  for(const x of [15.216,18.615])B(x-.092,-.193,.176,x+.092,.471,7.982,black);
  B(15.223,-.147,3.821,18.694,.177,4.862,black);
  B(15.229,-.162,4.773,18.64,.118,4.884,brass);
  B(16.891,-.153,4.859,16.948,.182,7.993,brass);
  for(const [a,b]of [[11.461,15.183],[18.692,25.86]]){
    B(a,-1.162,3.552,b,.243,3.879,black);
    B(a+.174,-1.116,3.474,b-.173,-1.047,3.574,lamp);
    for(const u of [a+.304,b-.313])rod(v(u,-1.034,3.84),v(u,-.139,4.217),.028,bronze,6);
  }
  sign('BURBERRY',22.079,-.216,6.353,4.477,.519,black);
  sign('BURBERRY',22.099,-.222,6.353,4.477,.519,black);
  B(15.62,.833,4.694,18.327,2.479,5.107,oak);
  garment(16.384,1.543,5.111,camel,'coat',1.358);
  garment(17.616,1.441,5.111,black,'dress',1.143);
  spots(15.582,18.309,.681,7.951,4);
  B(15.611,.662,7.873,18.328,.764,7.957,brass);
  for(const [j,x]of [12.942,15.68,21.78,24.462].entries()){
    rail(x,4.719,2.413);
    if(j%2)casework(x,1.182,2.051,'bags');
    else{
      B(x-.932,.981,.194,x+.928,2.35,.537,creamTile);
      garment(x,1.661,.537,j===0?camel:bronze,'coat',1.349);
      shoe(x-.227,1.191,.537,black,'boot');
      B(x-.823,2.672,.265,x+.823,2.751,3.414,sandstone);
      for(let k=0;k<5;k++){
        const z=.63+.587*k;
        B(x-.82,2.658,z,x+.821,2.676,z+.076,k===1?ruby:black);
      }
      for(const u of [x-.721,x-.553,x-.398,x+.431,x+.633])
        B(u,2.643,.27,u+.077,2.668,3.414,u===x+.431?ruby:bronze);
    }
    spots(x-.916,x+.914,.663,3.446,3);
  }
}
function chocolate(x,w){
  B(x-w/2,1.226,.213,x+w/2,2.216,1.027,oak);
  for(let j=0;j<4;j++){
    const z=.996+j*.131,y=1.273+.211*j;
    B(x-w/2,y,z,x+w/2,y+.217,z+.043,brass);
    for(let k=0;k<Math.floor((w-.12)/.288);k++){
      const a=x-w/2+.103+k*.288;
      B(a,y+.026,z+.047,a+.244,y+.184,z+.128,[bronze,camel,cream,plum][(j+k)%4]);
      for(const t of [a+.063,a+.136])B(t,y+.061,z+.133,t+.024,y+.172,z+.149,creamTile);
    }
  }
  panel(x-w/2,x+w/2,1.19,.991,1.778,glazing(-8));
  B(x-w/2,1.188,1.765,x+w/2,2.223,1.794,glazing(-8));
  for(const k of [-1,1])B(x+k*w/2-.029,1.163,.985,x+k*w/2+.029,1.224,1.811,brass);
  B(x-w/2+.074,1.211,1.689,x+w/2-.081,1.264,1.728,lamp);
}
function screens(x,y,w){
  B(x-w/2,y,.201,x+w/2,y+.19,2.916,black);
  panel(x-w*.466,x+w*.466,y-.031,.543,2.761,smoke);
  for(let i=0;i<9;i++)panel(x-w*.446,x+w*.446,y-.052,.712+i*.221,.723+i*.221,ash);
  const p=i=>v(x-w*.432+w*.863*i/17,y-.088,1.156+i*.057+.248*Math.sin(i*1.799));
  for(let i=0;i<17;i++){
    const a=p(i),b=p(i+1);
    rod(a,b,.016,orange,5);
    const z=.611+.141*(1+Math.cos(i*1.479));
    B(a.x-.028,y-.079,.562,a.x+.029,y-.054,z,i%3?snow:orange);
  }
}
function beautyWall(a,b,y,h,m){
  B(a,y,.215,b,y+.252,h,m);
  B(a+.079,y-.061,.418,b-.078,y+.047,h-.116,creamTile);
  const n=Math.floor((b-a-.153)/.749);
  for(let i=0;i<4;i++){
    const z=.628+i*.571;
    B(a+.112,y-.544,z,b-.12,y+.022,z+.052,m);
    B(a+.153,y-.521,z-.044,b-.189,y-.464,z,lamp);
    for(let j=0;j<n;j++){
      const x=a+.256+j*(b-a-.153)/n;
      bottles(x,y-.237,z+.055,j%2?[plum,blush,cream,jean]:[cream,camel,brass,snow],1.073);
    }
  }
}
// Glazed room adjoining the former department-store lease. Keep the building
// number and an unbranded reception until a dated tenant frontage is available.
function oneHundred(){
  B(.173,4.036,.191,11.296,4.319,4.758,bronze);
  for(let j=0;j<13;j++){
    const x=.258+j*.847;
    B(x,3.926,.297,x+.791,4.084,4.581,j<5?stone:buff);
    B(x+.021,3.867,1.739,x+.768,4.041,1.771,brass);
    B(x+.022,3.866,3.708,x+.77,4.013,3.761,oak);
  }
  B(4.813,1.782,.213,9.619,2.669,1.184,stone);
  B(4.746,1.721,1.176,9.676,2.746,1.272,creamTile);
  B(4.873,1.746,.317,9.569,1.815,.394,lamp);
  for(let j=0;j<19;j++)B(4.941+j*.241,1.749,.439,5.084+j*.241,1.807,1.114,bronze);
  for(const x of [5.571,8.177]){
    B(x-.097,2.197,1.274,x+.097,2.486,1.569,bronze);
    B(x-.247,2.137,1.406,x+.248,2.238,1.704,iron);
  }
  sign('100 BLOOR',7.264,3.799,2.573,3.739,.437,black);
  for(const x of [1.144,4.774,7.423,10.468]){
    B(x-.177,3.682,.274,x+.177,3.984,4.623,bronze);
    B(x-.072,3.594,.764,x+.072,3.734,4.019,lamp);
    rod(v(x,1.464,3.116),v(x,1.464,4.777),.016,brass,5);
    rod(v(x,1.464,2.782),v(x,1.464,3.122),.223,glowing,10,.083);
  }
  for(const x of [1.183,10.611]){
    rod(v(x,1.282,.194),v(x,1.282,.918),.279,smoke,11,.441);
    for(let j=0;j<11;j++){
      const a=2.391*j;
      rod(v(x,1.281,.88),v(x+.393*Math.cos(a),1.283+.391*Math.sin(a),1.29+.171*(j%5)),.031,leaf,5,.132);
    }
  }
}
const leaf=new M(0x3f6c46,.27);
function homeEntrance(){
  for(const x of [3.101,7.236,11.591]){
    for(let j=0;j<7;j++){
      const y=1.907+j*.427;
      B(x-.027,y,.281+j*.197,x+.027,y+.044,.946+j*.204,zinc);
    }
    quad(v(x,1.938,.343),v(x,5.171,1.819),v(x,5.188,2.49),v(x,1.949,.955),glazing(-8));
  }
  for(const x of [1.157,7.592,14.094]){
    const m=x<3?black:x>10?ruby:bronze;
    B(x-.795,1.413,.193,x+.795,1.694,3.132,m);
    B(x-.721,1.331,.329,x+.715,1.427,3.01,creamTile);
    B(x-.677,1.278,2.561,x+.676,1.438,2.922,m);
    for(const t of [-1,1])rod(v(x,1.236,2.364),v(x+t*.211,1.236,2.141),.037,m,6);
    rod(v(x,1.236,1.866),v(x,1.236,2.348),.037,m,6);
    if(x<3)garment(x,.903,.246,jean,'shirt',.894);
    else if(x>10){
      B(x-.614,.478,.198,x+.614,1.236,.879,oak);
      for(const [j,r]of [.222,.171,.131].entries()){
        const u=x-.412+.427*j;
        rod(v(u,.791,.876),v(u,.791,1.317),r*.59,j%2?cobalt:bronze,9,r);
        rod(v(u,.791,1.315),v(u,.791,1.539),r,j%2?cobalt:bronze,9,r*.348);
      }
    }else{
      for(let j=0;j<5;j++)B(x-.551,1.244,.763+j*.154,x+.393-(j%2)*.186,1.337,.827+j*.154,lead);
    }
  }
  for(const y of [1.003,2.162,3.411,4.722])B(2.621,y,4.147,12.537,y+.108,4.227,lamp);
  B(2.479,5.286,1.721,12.472,6.274,1.851,creamTile);
  for(const x of [3.799,10.381])spots(x-1.263,x+1.242,1.346,4.62,3);
}
function jewelNiches(){
  for(const [x,m]of [[27.561,bronze],[30.632,cobalt],[37.721,leaf],[40.989,bronze]]){
    B(x-1.262,3.648,.229,x+1.253,3.901,4.282,buff);
    B(x-1.053,3.553,.542,x+1.056,3.737,3.807,m);
    for(const s of [-1,1]){
      B(x+s*1.061-.044,3.491,.441,x+s*1.061+.044,3.694,3.88,brass);
      B(x+s*.908-.028,3.459,.637,x+s*.908+.028,3.524,3.721,lamp);
    }
    for(let k=0;k<5;k++){
      const p=j=>v(x+.259*Math.cos(j*Math.PI/6)+.356*Math.cos(k*Math.PI*.4),3.401,2.393+.259*Math.sin(j*Math.PI/6)+.356*Math.sin(k*Math.PI*.4));
      for(let j=0;j<12;j++)rod(p(j),p(j+1),.019,k%2?cream:brass,5);
    }
    spots(x-1.14,x+1.113,.978,4.467,4,brass);
  }
}
function hermesShelves(w){
  for(const x of [1.421,w-1.486]){
    B(x-1.193,2.828,.189,x+1.143,3.251,3.641,creamTile);
    for(const z of [.497,1.167,1.86,2.563,3.236]){
      B(x-1.151,2.303,z,x+1.103,2.892,z+.078,oak);
      B(x-1.047,2.31,z-.039,x+1.034,2.389,z,lamp);
      if(z>3)break;
      for(let j=0;j<3;j++){
        const u=x-.691+j*.654;
        B(u-.201,2.434,z+.082,u+.212,2.747,z+.399,j%2?bronze:camel);
        B(u-.211,2.411,z+.291,u+.217,2.498,z+.42,oak);
        B(u-.056,2.392,z+.253,u+.056,2.44,z+.304,brass);
        for(const k of [-1,1])rod(v(u+k*.118,2.539,z+.421),v(u,2.558,z+.566),.014,bronze,6);
      }
    }
  }
  for(const x of [3.257,7.528]){
    B(x-.089,2.591,.206,x+.089,3.412,3.983,bronze);
    B(x-.038,2.554,.48,x+.038,2.608,3.764,lamp);
  }
  for(let j=0;j<5;j++){
    const x=3.841+j*.764;
    B(x,3.093,.291,x+.717,3.35,3.867,j%2?cream:buff);
    B(x,3.032,.673,x+.714,3.136,.718,brass);
  }
}
