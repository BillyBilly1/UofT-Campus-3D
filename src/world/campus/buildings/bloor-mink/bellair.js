import {garment,folds,shoe,spots,camel,blush,plum,jean,saffron} from './merchandise.js';
import { B,M,X,Y,Z,v,place,group,emitter,panel,face,quad,rod,perimeter,rect,crown,sign,
  iron,zinc,snow,bronze,ash,glowing,condenser,vitrine,brass,smoke,lead,rail,lamp,
  stone,oak,cream,lights,casework,fascia,table,black,pale,buff,ribbon,glazing,
  shade,subway,jersey,ruby,cobalt,blade } from './fittings.js';
const grey=new M(0x5e615c,.373), slate=new M(0x323f44,.41), patina=new M(0x38484a,.45),
  oxford=new M(0x545152,.28), glass=new M(0xa5c3cd,-7), tiffany=new M(0x76c6c5,.291);
function louvre(a,b,z,h,k){
  panel(a,b,.342,z,h,glass);
  panel(a,b,2.79,z,h,grey);
  for(let j=0;j<=5;j++)B(a+(b-a)*j/5-.033,.13,z,a+(b-a)*j/5+.033,.482,h,iron);
  for(let j=0;j<=k;j++)B(a,-.359,z+(h-z)*j/k,b,.112,z+.126+(h-z)*j/k,patina);
}
export function harry(){
  group('贝莱尔街男装旗舰店 · Harry Rosen, 82 Bloor West');
  const p=[[1242.67,643.9],[1262.25,644.1],[1261.85,693.76],[1242.48,693.66]];
  perimeter(p,(w,i)=>{
    if(!i||i===3){
      const n=i?16:7;
      vitrine(0,w,4.117,n,i?[3,10]:[2,3,4],bronze,6.39,grey,.179,.14,i?2:1);
      for(let j=0;j<n;j++){
        const x=(j+.5)*w/n;
        if(i?(j===3||j===10||j>=14):(j>=2&&j<=4))continue;
        if(j%2===1)rail(x,3.862,2.221,brass);
        B(x-.779,1.17,.194,x+.779,2.163,.411,oxford);
        const m=[cobalt,snow,black,camel,oxford][j%5];
        garment(x-.212,1.638,.413,m,i&&j%3===1?'shirt':'coat',1.224);
        shoe(x+.429,1.492,.413,bronze,'low');
        spots(x-.881,x+.881,.748,3.949,3);
        if(!i||j===12){
          for(let k=0;k<3;k++){
            const z=.833+k*.549;
            B(x-1.125,5.217,z,x+1.136,6.159,z+.073,oak);
            for(const [l,t]of [jean,m,cream,ash].entries())folds(x-.791+l*.496,5.473,z+.074,[t,t,cream]);
          }
          B(x+.413,.893,.424,x+.821,1.157,.876,bronze);
          folds(x+.581,1.022,.877,[m,snow,jean]);
        }
      }
      if(!i) {
        for(const a of [0,w-5.02]){
          foldedCanopy(a,a+5.021);
          weekendPoster(a,a+5.021,a===0);
        }
        fascia(5.016,w-5.019,3.249,4.278,patina,'HARRY ROSEN',snow,.206,.359);
        louvre(5.039,w-5.039,4.298,8.094,8);
      }else{
        foldedCanopy(0,w);
        B(0,-.213,4.094,w,.28,8.104,patina);
        for(let j=0;j<12;j++)panel(w*j/12+.061,w*(j+1)/12-.071,-.221,4.293,7.94,iron);
        for(let j=0;j<12;j++){
          rod(v(j*w/12,-.697,.175),v(j*w/12,-.697,3.841),.198,slate,8);
          for(let k=0;k<6;k++)B(j*w/12,-.267,4.349+k*.61,(j+1)*w/12,-.213,4.391+k*.61,smoke);
        }
        weekendPoster(.052,4.616,false);
        weekendPoster(w-4.661,w-.041,true);
      }
      B(0,-.197,8.037,w,.33,9.038,grey);
      B(0,-.377,8.939,w,.42,9.147,zinc);
      const l=i?15.34:4.541,r=i?29.317:w-4.541;
      louvre(l,r,9.16,15.64,12);
      for(const [x,u]of [[0,l],[r,w]])for(let k=0;k<5;k++){
        const z=9.14+k*1.02;
        B(x,-.003,z,u,.642,z+.961,buff);
        B(x,-.109,z+.934,u,.721,z+1.018,iron);
      }
      if(i)fascia(w-13.83,w-2.643,10.49,12.614,slate,'HARRY ROSEN',glowing,.359,.728);
      B(0,-.227,14.04,l,.72,14.213,black);
      B(r,-.227,14.04,w,.72,14.213,black);
      B(l,-.477,15.573,r,.76,15.831,iron);
      B(l,.387,15.681,r,1.61,17.64,slate);
      B(0,.73,14.151,l,1.34,17.58,stone);
      B(r,.73,14.151,w,1.34,17.58,stone);
    }else{
      B(0,0,.124,w,.421,17.64,stone);
      if(i===2)for(let j=0;j<4;j++)lights(.46,w-.46,j*4.12+1.64,j*4.12+3.41,6,bronze,-.37);
    }
  });
  const corner=v(1242.67,643.9,4.19);
  for(let j=0;j<8;j++){
    const at=k=>corner.add(v(-1.625*Math.cos(k*Math.PI/16),-1.625*Math.sin(k*Math.PI/16),-.939+.124*(k%2)));
    const a=at(j),b=at(j+1);
    quad(corner,a,b,b,blues[j%4]);
    quad(a,b,v(b.x,b.y,3.074),v(a.x,a.y,3.074),blues[1]);
  }
  crown(p,17.64,slate);
  for(let k=0;k<3;k++)condenser(1247+4.1*k,679,17.66,2.83);
}
export function bayWest(){
  group('布洛尔西街八十号 · 80 Bloor West / Roots and Bay Station');
  const p=[[1262.52,645.78],[1295.43,645.51],[1295.71,681.11],[1262.81,681.35]];
  perimeter(p,(w,i)=>{
    if(!i){
      vitrine(0,17.48,6.51,7,[3],black,4.163,ash,.179,.14,1);
      for(let j=0;j<4;j++)B(j*4.591+1.74,.576,.161,j*4.591+2.13,1.073,6.34,stone);
      eightyLobby();
      vitrine(17.48,23.52,6.51,3,[1,2],zinc,7.67,bronze);
      fascia(17.48,23.52,3.191,4.041,iron,'SUBWAY',snow,.406,.348);
      subway(18.61,-.88,4.621);
      sign('80',21.41,-.238,4.94,1.79,.83,snow);
      vitrine(23.52,w,5.69,4,0,black,6.36,oak,.179,.14,2);
      fascia(23.52,w,5.39,6.52,black,'ROOTS',glowing,.346,.596);
      for(let j=0;j<15;j++){
        const x=23.62+j*.141;
        B(x,-.158,3.314,x+.071,.09,5.39,oak);
        B(x+6.57,1.41,.189,x+6.62,1.482,4.98,oak);
      }
      B(23.56,-.771,3.093,26.1,.066,3.369,black);
      sign('80 BLOOR STREET W',24.83,-.806,3.163,2.31,.116,snow);
      blade(23.787,4.119,'ROOTS');
      roots();rail(28.48,4.02,3.63);casework(29.18,1.42,2.91,'bags');
    }else vitrine(0,w,6.511,Math.ceil(w/2.76),[4],bronze,4.34,cream,.179,.14,3);
    ribbon(w,6.51,66.031,16,Math.round(w/4.662),3,pale,bronze,.921,.371,.254);
    for(let j=0;j<17;j++)B(-.041,-.261,6.51+j*3.72,w+.041,.32,6.64+j*3.72,pale);
    B(0,-.166,66.03,w,.471,67.31,pale);
  });
  crown(p,67.31);B(1271.68,658.53,67.31,1286.42,674.72,73.55,ash);
  for(let j=0;j<16;j++)B(1271.8+j*.913,658.46,67.81,1272.1+j*.913,658.61,73.21,zinc);
  group('贝街西北角工地 · 66 Bloor West / new flagship under construction');
  const corner=[[1296.68,645.4],[1297.42,644.75],[1313.64,644.51],[1314.29,645.21],[1315.01,692.95],[1297.91,693.9]];
  perimeter(corner,(w,i)=>{
    if(w<1) {B(0,0,.133,w,.81,49.414,pale);return}
    if(i===1||i===3){
      const end=i===1?w:29.54;
      B(0,-.122,.145,end,.076,9.361,tiffany);
      for(let j=0;j<end-.13;j+=1.21)B(j,-.139,.19,j+.029,-.11,9.281,ash);
      B(0,-.169,.135,end,.18,.434,iron);
      B(0,-.221,9.16,end,.18,9.426,zinc);
      sign('TIFFANY',end*.5,-.204,4.914,5.22,.743,black);
      hoarding(end);
      B(.28,-.194,.617,1.44,-.14,2.67,snow);
      for(let k=0;k<9;k++)panel(.42,1.31,-.201,.873+k*.126,.91+k*.126,grey);
      if(w>end)vitrine(end,w,9.361,7,3,bronze,4.32,ash);
    }else vitrine(0,w,9.361,Math.ceil(w/2.93),[2,7],iron,4.11,bronze);
    ribbon(w,9.342,47.762,10,Math.round(w/3.16),2,buff,iron,.548,.329,.28);
    B(0,-.113,47.746,w,.41,49.414,pale);
  });
  crown(corner,49.423);condenser(1301,662,49.438,3.43);
}

// Short triangular facets and different slopes along the edges mimic the pressed
// blue metal canopy. Each corner gets one bracket tying both runs together.
const blues=[0x68839f,0x4b6b8c,0x547390,0x748ea5].map(c=>new M(c,.459));
function foldedCanopy(a,b){
  const count=Math.max(3,Math.round((b-a)/.873));
  const point=(k,j)=>v(a+(b-a)*k/count,-1.624*j/3,4.093-j*.279+.183*(j%2?k%2:1-k%2));
  for(let k=0;k<count;k++){
    for(let j=0;j<3;j++){
      const l=point(k,j),r=point(k+1,j),u=point(k+1,j+1),p=point(k,j+1);
      quad(l,p,u,u,blues[(k+j)%4]);quad(l,u,r,r,blues[(k+j+1)%4]);
      if(j===2)quad(p,u,v(u.x,u.y,3.093),v(p.x,p.y,3.093),blues[1]);
    }
    if(k%3===1){
      const x=point(k,3).x;
      B(x-.037,-1.593,3.012,x+.037,.137,3.097,slate);
      rod(v(x,-1.562,3.032),v(x,-.089,2.691),.035,slate,6);
      B(x-.113,-1.041,3.029,x+.122,-.887,3.094,lamp);
    }
  }
  face(v(a,-1.623,3.093),Y.scale(1.711),X.scale(b-a),iron);
  B(a,-1.663,3.041,b,-1.593,3.147,patina);
}
function weekendPoster(a,b,hue){
  const x=(a+b)/2;
  B(a,-.381,4.128,b,-.231,8.015,slate);
  panel(a+.064,b-.064,-.403,4.211,7.927,hue?snow:sandstone);
  for(const z of [4.164,7.941])B(a+.026,-.466,z,b-.029,-.364,z+.051,patina);
  for(const u of [a+.143,b-.169])for(const z of [4.328,7.779])rod(v(u,-.393,z),v(u,-.476,z),.041,brass,6);
  // The archival campaign crops menswear and a chair against white. The
  // woven cloth and folding chair replace the model on the original banner.
  if(hue){
    sign('HARRY',x-.179,-.442,6.392,(b-a)*.697,.479,slate);
    sign('ROSEN',x-.179,-.442,5.709,(b-a)*.728,.481,slate);
    for(let j=0;j<17;j++){
      const u=a+.118+j*.249;
      if(u>b-.323)break;
      quad(v(u,-.419,4.379),v(u+.124,-.419,4.379),v(u+.268,-.419,5.014),v(u+.133,-.419,5.013),blues[j%4]);
    }
    B(a+.273,-.449,5.268,b-.359,-.412,5.309,slate);
    sign('HARRY ROSEN',x,-.445,7.388,1.683,.172,bronze);
  }else{
    for(const s of [-1,1]){
      const p=(u,t,d=-.441)=>v(x+s*u,d,t);
      quad(p(.026,5.212),p(1.053,5.126),p(.822,7.086),p(.162,7.598),blues[1]);
      quad(p(.769,7.104),p(1.179,6.941),p(1.68,5.193),p(.956,5.288),blues[0]);
      quad(p(.621,7.141,-.462),p(.148,7.615,-.457),p(0,5.932,-.465),p(.337,6.714,-.464),slate);
      for(let j=0;j<6;j++)rod(p(.13+j*.122,5.199,-.459),p(.113+j*.119,7.28-j*.031,-.459),.0078,blues[3],4);
      rod(p(.266,7.341,-.479),p(.021,5.954,-.479),.026,cream,4);
      rod(p(.446,5.623,-.474),p(.837,5.67,-.474),.031,grey,4);
    }
    for(let k=0;k<4;k++)rod(v(x+.056,-.456,5.391+k*.179),v(x+.056,-.495,5.391+k*.179),.046,brass,8);
    sign('HARRY ROSEN',x,-.469,4.548,(b-a)*.797,.319,slate);
  }
}
const sandstone=new M(0xe4d3be,.242);
function roots(){
  // The projecting wood-grain sign sits above a small vestibule. Its relief
  // uses a simple beaver profile on a branch, left clear of the door head.
  const x=24.728,z=4.348;
  const outline=[[-.893,-.144],[-.526,-.196],[-.391,.083],[-.251,.196],[.047,.274],[.247,.211],[.379,.221],[.507,.347],[.61,.287],[.838,.109],[.809,-.033],[.675,-.063],[.639,-.188],[.552,-.138],[.339,-.185],[.189,-.093],[.047,-.226],[-.405,-.221]];
  const at=([u,h])=>v(x+u,-.269,z+h);
  for(let j=1;j<outline.length;j++) {
    const p=v(x,-.268,z);
    quad(p,at(outline[j-1]),at(outline[j]),p,snow);
  }
  rod(v(x-.884,-.281,z-.279),v(x+.778,-.281,z-.284),.031,glowing,6);
  rod(v(x+.623,-.276,z+.119),v(x+.623,-.311,z+.119),.028,bronze,6);
  for(const [a,b]of [[26.198,29.193],[29.642,32.584]]){
    for(let i=0;i<4;i++){
      const z=.497+i*.606;
      B(a,4.913,z,b,5.559,z+.066,oak);
      B(a+.059,4.926,z-.041,b-.068,4.991,z,lamp);
      for(const [j,m]of [cream,fern,lead,plum,blush].entries())folds(a+.326+j*.566,5.198,z+.067,[m,m,snow,m]);
    }
    spots(a,b,.588,5.479,4);
  }
  garment(26.886,1.291,.192,fern,'down',1.243);
  garment(31.771,.972,.192,plum,'tee',1.378);
  for(let j=0;j<11;j++){
    const x=26.474+.525*j;
    B(x,.636,5.169,x+.06,.768,5.537,black);
    rod(v(x,.72,5.163),v(x,.736,5.057),.076,glowing,8,.09);
  }
  for(const x of [27.833,29.221,30.668]){
    rod(v(x,2.59,3.012),v(x,2.59,5.581),.017,bronze,6);
    rod(v(x,2.59,2.714),v(x,2.59,3.033),.294,lamp,11,.124);
  }
}
const fern=new M(0x2d5d48,.291);
function hoarding(w){
  // Flush temporary panels, work lights, permit case and double construction
  // door differentiate this location from the open showroom at 150 Bloor.
  const a=w-3.087,b=w-.441,c=(a+b)/2;
  for(const u of [a,c,b]){
    B(u-.049,-.236,.217,u+.049,-.126,3.541,zinc);
    for(const z of [.818,2.532])B(u-.082,-.269,z,u+.092,-.222,z+.162,iron);
  }
  B(a,-.232,3.437,b,-.112,3.559,iron);
  for(const t of [-1,1])B(c+t*.207-.039,-.298,1.109,c+t*.207+.039,-.203,1.493,bronze);
  for(let i=0;i<9;i++)B(a+.133+i*.273,-.226,.452,a+.288+i*.273,-.163,.587,i%2?saffron:black);
  B(.174,-.159,.473,1.523,-.131,2.752,iron);
  B(.297,-.243,2.128,1.428,-.18,2.648,black);
  sign('NOTICE',.856,-.273,2.321,.96,.171,snow);
  for(let j=0;j<Math.floor(w/3);j++){
    const x=1.333+3.114*j;
    B(x-.053,-.593,8.036,x+.053,-.086,8.18,iron);
    B(x-.371,-.648,7.934,x+.371,-.391,8.116,iron);
    B(x-.295,-.616,7.901,x+.295,-.426,7.957,lamp);
  }
}
// Ground floor entrance west of the transit doors. The west lease is uncertain
// for May 2026. The glazed waiting room and directory are an interpretation
// of the existing office use, without a guessed brand or fictitious tenants.
function eightyLobby(){
  const opal=new M(0xfde8be,1.564), sandstone=new M(0xd9ccb8,.0214),
    velvet=new M(0x485465,.264), brassLine=new M(0xcfab69,.45);
  for(const z of [2.986,5.218]){
    B(.017,.024,z,17.458,.224,z+.077,black);
    B(.032,-.024,z+.016,17.441,.062,z+.028,zinc);
  }
  // The diffusing panel is recessed behind a folded oak reveal. Keep
  // the centre clear for the second glazed door at the back of the room.
  B(.036,3.986,.202,7.167,4.269,6.292,sandstone);
  B(10.316,3.866,.204,17.448,4.211,6.293,oak);
  for(let j=0;j<42;j++){
    const x=10.41+j*.166;
    B(x,3.713,.219,x+.074,3.93,6.281,j%5?bronze:brassLine);
    if(j%7===2)B(x+.08,3.761,1.463,x+.119,3.798,5.261,opal);
  }
  for(let j=0;j<6;j++){
    const x=.338+j*1.107;
    B(x,3.688,.317,x+.986,3.994,5.941,j<2?cream:buff);
    B(x-.038,3.613,.438,x+.041,3.722,5.767,brassLine);
    B(x+.07,3.671,3.771,x+.98,3.696,3.793,ash);
  }
  B(.729,3.438,3.247,6.41,3.67,3.551,oak);
  B(.838,3.371,3.248,6.308,3.421,3.312,opal);
  B(.299,3.221,.191,6.77,3.708,.486,iron);
  B(7.254,4.038,.192,10.227,4.226,3.459,smoke);
  for(const x of [7.29,8.732,10.141]){
    B(x-.034,3.944,.198,x+.034,4.051,3.481,brass);
    B(x-.069,3.87,.273,x+.069,3.961,.433,iron);
  }
  for(const t of [-1,1])rod(v(8.73+t*.187,3.873,.826),v(8.73+t*.187,3.873,1.883),.022,bronze,6);
  B(7.206,3.623,3.427,10.281,4.171,6.339,sandstone);
  sign('80',8.745,3.597,3.991,1.337,1.083,bronze);
  B(7.383,1.491,.195,10.063,3.743,.215,grey);
  for(let j=0;j<12;j++)B(7.503,1.658+j*.167,.214,9.921,1.682+j*.167,.222,lead);
  B(10.333,1.811,.201,15.557,2.924,1.172,walnut);
  B(10.218,1.742,1.149,15.678,2.975,1.261,cream);
  B(10.391,1.779,.265,15.529,1.837,.334,opal);
  for(let j=0;j<32;j++)B(10.424+j*.158,1.77,.343,10.489+j*.158,1.841,1.124,oak);
  for(const x of [11.397,13.984]){
    B(x-.087,2.391,1.242,x+.087,2.641,1.567,zinc);
    B(x-.291,2.333,1.42,x+.291,2.435,1.804,black);
    B(x-.051,2.313,1.573,x+.052,2.342,1.664,zinc);
    B(x+.499,2.019,1.262,x+.768,2.274,1.322,iron);
  }
  B(11.966,3.588,2.311,15.611,3.716,3.061,sandstone);
  sign('80 BLOOR WEST',13.76,3.552,2.586,3.212,.216,bronze);
  // Display a building directory without invented tenant names.
  B(5.024,3.414,.731,6.514,3.631,2.904,bronze);
  B(5.123,3.376,.917,6.408,3.419,2.811,velvet);
  for(let j=0;j<9;j++){
    const z=1.064+j*.164;
    B(5.193,3.347,z,5.363,3.382,z+.066,opal);
    B(5.514,3.354,z,6.285-.126*(j%3),3.383,z+.032,snow);
  }
  sign('80',5.747,3.349,2.526,.451,.237,snow);
  for(const x of [1.493,3.026]){
    B(x-.663,2.184,.257,x+.669,3.124,.558,bronze);
    B(x-.696,2.093,.508,x+.688,3.181,.728,velvet);
    B(x-.691,2.981,.697,x+.685,3.16,1.252,velvet);
    for(const s of [-1,1])B(x+s*.632-.094,2.159,.628,x+s*.632+.089,3.174,.944,velvet);
    rod(v(x,1.625,.207),v(x,1.626,.666),.064,bronze,8);
    rod(v(x,1.625,.665),v(x,1.625,.741),.378,oak,14);
  }
  for(const x of [.751,4.553,16.667]){
    const y=x===.751?1.173:2.127;
    rod(v(x,y,.197),v(x,y,.878),.274,iron,12,.394);
    rod(v(x,y,.862),v(x,y,.891),.402,brass,12);
    for(let k=0;k<17;k++){
      const a=k*2.399,at=(r,z,u=0)=>v(x+r*Math.cos(a)+u*Math.sin(a),y+r*Math.sin(a)-u*Math.cos(a),z);
      const h=1.526+.138*(k%7);
      rod(at(.021,.866),at(.217,h-.34),.014,fern,4);
      const bottom=at(.219,h-.34),tip=at(.502,h+.082);
      const l=at(.394,h-.153,-.115),r=at(.394,h-.153,.115);
      quad(bottom,l,tip,r,k%2?fern:patina);quad(r,tip,l,bottom,fern);
    }
  }
  for(const x of [1.671,3.469,5.927,11.137,13.181,15.294]){
    const z=x<7?3.891:3.207;
    rod(v(x,1.722,z),v(x,1.722,6.336),.018,bronze,5);
    rod(v(x,1.722,z-.728),v(x,1.722,z),.115,opal,10);
    for(const h of [z-.771,z])rod(v(x,1.722,h),v(x,1.722,h+.051),.124,brassLine,10);
  }
  for(const x of [3.673,8.618,13.173])emitter(v(x,2.348,3.239),5.82,57,0xffdcad,2);
  for(const y of [1.361,2.94])B(.297,y,5.833,17.128,y+.133,5.943,opal);
}
const walnut=new M(0x855137,.0218);
