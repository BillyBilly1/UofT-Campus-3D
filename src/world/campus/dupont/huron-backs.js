import { B,v,M,X,Y,Z,face,tri,panel,quad,rod,pipe,line,arc,ellipse,ring,plate,span,place,group,cream,lead,iron,zinc,ink,brass,oak,stone,lamp,glazing,paint,wall,glass,band,chalk,chimney,
  concrete,sill,gravel,soil,roofBrown,gable,shingles,redbrick,timber,moss,bark,ochre,
  opening,shrub,species,border,porch,light,setts,cornerLots,block,turf,tar,section,courses,ridge,
  casement,lift,stacks,handle,doorWing,stairs,porcelain,mahogany,honey,soot,bedrock,slate,
  seam,pier,flax,pewter,planks,yardRail,palisade,oriel } from './park-detail.js';
import { vehicle } from '../spadina-north/parking.js';
// Eastward view along the private drive between 145 & 147 Madison.
// City ortho 2025, original rear lanes kept clear of the carriage houses.
const mortar=new M(0xab9487,.0216), paprika=new M(0xa85742,.0215),
  sage=new M(0x4a594a,.31), laundry=new M(0xb8b5a5,.0214),
  night=new M(0x213743,.396), warm=new M(0x955240,.0215);
function carriageDoors(x,y,d,w,axis,m,upper){
  place(v(x,y),axis,()=>{
    B(0,0,.084,w,d,2.801,m);
    B(-.142,-.219,2.781,w+.142,d+.14,2.954,lead);
    if(upper)gable(w*.5,-.113,2.93,w,.939,d+.132,m,shingles,cream,false);
    for(const u of [.184,w-.19])B(u-.107,-.086,.124,u+.107,.061,2.699,cream);
    B(.237,-.066,.162,w-.237,.043,2.503,mahogany);
    for(let j=0;j<5;j++){
      const f=.21+j*.446;
      B(.303,-.106,f,w-.308,-.049,f+.418,laundry);
      for(let i=0;i<4;i++){
        const u=.39+(w-.81)*i/4,b=u+(w-.81)*.23;
        B(u,-.118,f+.063,b,-.103,f+.344,j===4?lead:cream);
        panel(u+.029,b-.029,-.119,f+.096,f+.309,j===4?night:laundry);
      }
    }
    B(w*.5-.117,-.184,1.012,w*.5+.106,-.101,1.076,iron);
    light(w-.153,-.161,2.079,.069);
  });
  const p=v(x,y).add(axis.scale(w)).add(Z.cross(axis).scale(d));
  block(Math.min(x,p.x),Math.min(y,p.y),Math.max(x,p.x),Math.max(y,p.y));
}
function drive(){
  group('麦迪逊大道 145 号 · Huron rear lane');
  plate([[226.58,1304.44],[238.72,1304.69],[263.43,1304.193],[263.44,1309.781],
    [259.786,1309.754],[254.671,1308.246],[238.381,1308.312],[226.574,1308.187]],.161,tar);
  B(226.606,1304.431,.099,229.927,1308.248,.168,concrete);
  for(const y of [1304.515,1306.278,1308.149])B(226.594,y,.152,229.946,y+.013,.173,gravel);
  palisade([235.86,1310.04],[262.81,1310.04],1.776,sage);
  border([235.863,1309.34],[255.369,1309.34],species.Yew,.982,1.051,1.49);
  border([228.018,1303.669],[235.874,1303.627],species.Hydrangea,1.094,1.241,1.106);
  B(263.392,1282.23,.105,268.64,1305.391,.157,gravel);
  // Gwen Egan Lane follows the two garage edges in the street profile.
  B(272.72,1279.14,.108,288.901,1309.403,.158,tar);
  for(const y of [1283.677,1286.623,1289.612,1292.247])
    B(263.59,y,.156,268.394,y+.068,.169,cream);
  for(let i=0;i<7;i++){
    const p=v(263.929,1297.419+i*.928,.165);
    face(p,v(4.14,1.588),Y.scale(.088),paint.yellow);
  }
  carriageDoors(263.13,1309.965,5.339,5.237,Y.scale(-1),bedrock,true);
  carriageDoors(275.77,1286.11,5.919,5.809,Y.scale(-1),ochre,false);
  palisade([275.421,1310.107],[275.421,1341.735],1.956,honey);
  palisade([274.746,1321.412],[285.186,1321.412],1.732,bark);
  vehicle(265.828,1285.157,2,0xdddcd6);vehicle(274.034,1292.695,3,0x2d425f);
  vehicle(284.582,1303.118,0,0x3e4445);
  for(const y of [1279.43,1309.657,1339.432]){
    pipe(268.457,y,.132,8.382,.138,timber,8);
    block(268.326,y-.122,268.564,y+.122);
    B(267.195,y-.076,7.503,269.698,y+.062,7.627,bark);
    for(const x of [267.437,268.078,269.483])pipe(x,y,7.583,7.859,.057,porcelain,6);
  }
  for(const x of [267.437,268.078,269.483]){
    for(const [a,b] of [[1279.43,1309.657],[1309.657,1339.432]]){
      const p=v(x,(a+b)*.5,7.291);
      rod(v(x,a,7.832),p,.015,lead,4);rod(p,v(x,b,7.832),.015,lead,4);
    }
  }
  border([282.852,1309.719],[282.813,1316.338],species.Spirea,1.17,1.289,1.18);
}
function scott(){
  section(357292,(height,r)=>{
    const z=6.492;
    courses(r,z,chalk,(w,i)=>{
      if(i===1){
        doorWing(0,w,3.636,1.352,1.296,.977,3.418,chalk,cream,ink);
        stairs(357292,r,i,1.352,1.622,5,.977,1.836,concrete,[1]);
        lift(0,w,3.636,z,1.484,1.328,4.137,5.926,chalk,ink);
        B(-.098,-1.943,3.456,w+.089,.153,3.652,stone);
        gable(w*.5,-1.835,3.657,w+.124,.907,1.916,chalk,shingles,cream,false);
        for(const x of [.224,w-.219]){
          B(x-.186,-1.955,.129,x+.176,-1.594,1.293,sill);
          pipe(x,-1.768,1.227,3.494,.106,porcelain,8);
        }
        B(2.37,-1.819,1.907,w-.195,-1.733,1.977,cream);
        for(let x=2.405;x<w-.201;x+=.119)pipe(x,-1.789,.876,1.944,.024,porcelain,5);
        return true;
      }
      if(i===3){
        casement(0,w,.014,3.634,w*.5,2.288,1.243,3.186,chalk,ink,3,.768,.154);
        lift(0,w,3.634,z,w*.5,1.91,4.126,5.975,chalk,ink,2);
        gable(w*.5,-.118,z,w+.369,2.335,3.964,chalk,slate,porcelain);
        return true;
      }
      if(i===5||i===6){
        stacks(w,z,chalk,moss,i===5?[1.469,3.67,6.34]:[1.673,4.69,10.21,16.4],[[1.227,2.913],[4.339,5.506]]);
        return true;
      }
      return false;
    });
    ridge(285.097,304.38,1321.872,1329.515,z,2.248,3.279,slate);
    chimney(290.434,1323.181,z,9.27,.719,chalk);
    border([307.76,1329.014],[312.062,1328.929],species.Hosta,.644,.926,.798);
  });
}
function huron622(){
  // C12266040: blue doors, stepped planting bed, glazed bays on two
  // different planes. The rear court cannot be seen from the listing.
  section(357136,(height,r)=>{
    const z=7.584,blue=new M(0x356681,.416);
    courses(r,z,warm,(w,i)=>{
      if(i===4){
        doorWing(0,w,3.791,1.838,1.747,1.072,3.457,warm,blue,blue);
        B(1.814,.013,1.088,1.869,.156,3.377,blue);
        B(.793,-.093,3.437,2.887,.086,3.614,mortar);
        for(let x=1.036;x<2.694;x+=.331)B(x,-.122,3.438,x+.058,.029,3.599,sill);
        stairs(357136,r,i,1.838,2.036,6,1.072,1.121,concrete);
        light(.713,-.126,2.874);
        casement(0,w,3.791,z,1.892,1.718,4.517,6.428,warm,porcelain,2,.447,.163);
        return true;
      }
      if(i===6){
        casement(0,w,.014,3.924,w*.5,2.739,1.351,3.443,sage,porcelain,3,.766,0);
        oriel(w*.5,-.035,.195,3.806,w*.476,.609,porcelain);
        casement(0,w,3.924,z,w*.5,2.293,4.477,6.552,slate,cream,2,.512,.224);
        gable(w*.5,-.038,z,w+.272,1.834,4.147,slate,shingles,cream);
        return true;
      }
      if(i===8){
        casement(0,w,.014,3.566,w*.5,2.826,1.295,3.185,warm,porcelain,4,0,.071);
        casement(0,w,3.566,z,w*.5,3.314,4.566,6.519,slate,porcelain,4,0,.438);
        for(let x=.26;x<w-.209;x+=.269)B(x,-.034,3.195,x+.018,.018,3.826,stone);
        B(.24,-.029,3.174,w-.238,.011,3.811,cream);
        B(-.098,-.389,3.682,w+.143,.097,3.81,porcelain);
        for(const h of [3.958,4.128,4.296])B(0,-.036,h,w,.052,h+.026,lead);
        return true;
      }
      if([0,1,3,9,13].includes(i)){
        stacks(w,z,warm,cream,i===0?[1.52,5.36,7.03]:i===1?[2.16,5.38,8.665]:[1.61,w-1.571],[[1.44,3.312],[4.796,6.611]],1.132);
        return true;
      }
      return false;
    });
    ridge(282.213,303.388,1330.531,1340.516,z,1.682,4.378,roofBrown);
    chimney(300.143,1339.764,z,10.344,.744,redbrick);
    B(305.884,1334.96,.129,311.489,1338.842,.326,soil);
    for(const x of [305.811,311.429])B(x,1334.919,.125,x+.122,1338.932,.36,timber);
    for(const y of [1334.887,1338.798])B(305.795,y,.122,311.546,y+.125,.357,timber);
    border([306.12,1337.47],[311.136,1337.47],species.Hydrangea,.904,1.26,1.315,.329);
    border([306.23,1335.656],[310.708,1335.656],species.Box,.85,1.16,.88,.329);
    palisade([305.126,1341.294],[312.102,1341.294],1.269,honey);
  });
}
function westDeck(){
  // 614's back porch and low side garage are separate from the main hip.
  section(357120,(h,r)=>{
    const z=7.678;
    courses(r,z,paprika,(w,i)=>{
      if(i===5){
        doorWing(0,w,4.339,2.008,1.587,1.491,4.092,paprika,sill,mahogany);
        stairs(357120,r,i,2.008,2.029,8,1.491,1.587,bedrock);
        lift(0,w,4.339,z,2.047,1.484,4.912,6.869,paprika,sill,2);
        gable(2.04,-1.682,4.236,3.288,.816,1.758,shingles,roofBrown,cream,false);
        for(const x of [.641,3.489]){
          B(x-.184,-1.594,.114,x+.18,-1.231,1.746,bedrock);
          B(x-.087,-1.543,1.724,x+.088,-1.333,4.27,timber);
          B(x-.148,-1.589,4.056,x+.13,-1.326,4.249,cream);
        }
        return true;
      }
      if(i===3){
        lift(0,w,.014,4.238,w*.5,2.874,1.867,3.711,paprika,cream,3);
        for(const j of [0,1])lift(w*j/2,w*(j+1)/2,4.238,z,w*(.25+.5*j),1.135,4.915,6.713,paprika,cream);
        gable(w*.5,-.114,z,w+.38,2.61,4.613,timber,slate,cream);
        return true;
      }
      if(i===9){
        casement(0,2.601,.014,4.018,1.328,1.583,1.066,3.498,honey,cream,2,.865);
        lift(2.601,w,.014,4.018,4.412,2.415,1.463,3.387,honey,sill,3);
        casement(0,w,4.018,z,w*.5,3.41,4.715,6.423,honey,porcelain,3,.461);
        B(.18,-.161,3.913,w-.13,.126,4.037,mahogany);
        return true;
      }
      if([0,6,11,12,16].includes(i)){
        stacks(w,z,paprika,cream,i===6?[2.162,6.144,9.133,14.01]:i===0?[1.87,4.997,7.263]:[1.297,w-1.236],[[1.683,3.576],[4.771,6.584]],1.184);
        return true;
      }
      return false;
    });
    ridge(285.204,303.356,1310.093,1320.876,z,2.528,3.343,slate);
    chimney(295.54,1311.46,z,10.48,.886,paprika);
    B(282.304,1314.447,.097,285.333,1320.467,.921,timber);
    for(let x=282.305;x<285.109;x+=.134)B(x,1314.446,.913,x+.126,1320.473,.954,honey);
    yardRail([282.347,1316.94],[282.347,1320.449],.942,1.838,iron);
    yardRail([282.347,1320.447],[285.058,1320.447],.942,1.832,iron);
    block(282.316,1314.46,285.037,1320.455);
  });
}
function number612(){
  section(357312,(h,r)=>{
    const z=7.358;
    courses(r,z,bark,(w,i)=>{
      if(i===5){
        doorWing(0,w,4.079,1.795,1.226,1.32,3.924,bark,sill,sage);
        stairs(357312,r,i,1.795,1.934,7,1.32,1.819,bedrock,[1]);
        casement(0,w,4.079,z,1.737,2.164,4.553,6.77,bark,chalk,2,.692);
        B(-.087,-1.961,3.964,w+.108,.196,4.197,lead);
        for(const x of [.247,w-.238])pipe(x,-1.61,1.067,4.113,.139,sill,9);
        for(const x of [.244,w-.242])B(x-.231,-1.849,.119,x+.231,-1.384,1.32,bedrock);
        return true;
      }
      if(i===3){
        lift(0,w,.014,4.049,2.414,3.193,1.698,3.783,bark,cream,3);
        lift(0,w,4.049,z,2.417,2.078,4.733,6.717,bark,cream,2);
        gable(w*.5,-.149,z,w+.301,2.621,3.625,bark,shingles,porcelain);
        return true;
      }
      if(i===7||i===0||i===6){
        stacks(w,z,bark,sill,i===7?[1.428,3.579,6.703,8.084]:i===0?[1.505,4.547,8.981,13.615]:[2.036,8.492,11.146],[[1.352,3.219],[4.706,6.567]],1.037);
        return true;
      }
      return false;
    });
    ridge(288.627,303.598,1296.095,1305.481,z,2.386,4.036,shingles);
    chimney(296.679,1297.135,z,10.866,.926,bark);
    border([306.284,1298.454],[312.416,1298.542],species.Clipped,.968,1.084,.978);
  });
}
function stanleyClarke(){
  // Chadwick & Beckett; ACO 3978 and ARA annex survey. The proportions
  // above the cornice and daylight openings are estimates, not a survey.
  section(357277,(h,r)=>{
    const z=10.522;
    courses(r,z,redbrick,(w,i)=>{
      if(i===1){
        const x=7.569;
        for(const [a,b,c]of [[0,3.52,2.29],[3.52,5.793,4.456],[9.307,11.438,10.451],[11.438,w,12.679]]){
          lift(a,b,.014,4.306,c,1.28,1.81,3.945,redbrick,chalk);
          lift(a,b,4.306,7.427,c,1.264,4.831,6.967,redbrick,chalk);
          casement(a,b,7.427,z,c,1.136,7.99,9.814,redbrick,bark,1,.493);
        }
        doorWing(5.793,9.307,4.306,x,1.729,1.514,4.072,redbrick,mahogany,mahogany);
        B(x-.032,-.032,1.526,x+.032,.112,4.048,mahogany);
        stairs(357277,r,i,x,2.166,8,1.514,1.469,stone);
        lift(5.793,9.307,4.306,7.427,x,2.186,4.796,6.871,redbrick,cream,2);
        casement(5.793,9.307,7.427,z,x,1.597,8.022,9.881,redbrick,cream,2,.66);
        for(const u of [6.153,8.934]){
          B(u-.218,-1.556,.138,u+.223,-1.125,1.693,bedrock);
          pipe(u,-1.351,1.517,4.186,.153,cream,8);
          B(u-.225,-1.569,3.967,u+.228,-1.122,4.168,sill);
        }
        B(5.659,-1.744,4.123,9.479,.118,4.375,lead);
        gable(x,-.218,z,5.611,3.524,4.485,redbrick,slate,sill);
        for(const u of [2.761,12.33])gable(u,.249,z,2.583,1.784,2.609,slate,shingles,cream);
      }else {
        const stations=i===2?[1.668,4.591,6.401,9.228]:i===0?[1.879,4.033,8.42]:[2.217,4.842,8.632,10.685,13.013];
        stacks(w,z,redbrick,chalk,stations,[[1.702,3.772],[4.814,6.94],[8.111,9.706]],1.33);
        if(i===2)gable(5.493,-.173,z,4.868,2.721,5.327,timber,slate,sill);
      }
      for(const k of [4.22,7.31,10.184])B(-.073,-.089,k,w+.072,.013,k+.125,k>10?mahogany:mortar);
      for(let x=.161;x<w-.102;x+=.294)B(x-.064,-.207,10.257,x+.061,-.012,10.435,sill);
      B(-.038,-.045,.054,w+.037,.013,1.321,bedrock);
      return true;
    });
    ridge(291.48,306.77,1276.79,1287.977,z,3.58,4.606,slate);
    chimney(293.364,1284.37,z,14.084,.918,redbrick);
    chimney(304.536,1285.436,z,13.861,1.171,redbrick);
    border([292.116,1274.348],[297.141,1274.373],species.Yew,1.15,1.34,1.27);
    border([301.26,1274.371],[309.762,1274.433],species.Yew,1.15,1.34,1.27);
    border([309.466,1275.276],[309.412,1287.29],species.Spirea,1.091,1.162,1.546);
  });
}
export function huronBacks(){
  drive();stanleyClarke();number612();westDeck();scott();huron622();
}
