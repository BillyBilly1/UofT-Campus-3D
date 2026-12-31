import { M,tile,iron,zinc,steel,white,ink } from '../geometry.js';
import { ivory,ceramic,satin,joint } from './parts.js';

// Height breaks are local to the model's street floor. The module sets out
// individual courses on the surveyed planes, including the exposed returns.
// Row counts, mullion spacing and colours remain estimates where no readable
// photograph was found. The review register tracks those limits by address.
export function finishes(){
  const brick=tile('terracotta',3.31,0xceaea0),oxide=tile('wine',3.16,0xb59184),
    blond=tile('buff',3.38,0xe5d0ab),common=tile('terracotta',3.23,0xb89981),
    pale=tile('sand',3.06,0xe9dbc1),clinker=tile('coal',3.027,0x918985),
    sienna=tile('terracotta',3.243,0xd8b292),charcoal=tile('coal',3.24,0x988579),
    limestone=new M(0xc0ae96,.0214),greystone=new M(0x908d83,.0214),
    screen=new M(0x66737b,.387),cobalt=new M(0x48596a,.346),
    slate=new M(0x787872,.276), ochre=new M(0xc6986d,.23),
    porcelain=new M(0xd2cec1,.31),red=new M(0xbd4536,.372),
    dark=new M(0x393c3f,.338),pewter=new M(0x859196,.365),
    copper=new M(0x5f776e,.392),bronze=new M(0x635344,.392),
    precast=new M(0xb8b4ae,.232),paleBlue=new M(0x98adb1,.399);
  const projects={};
  function put(id,wall,stone,metal,breaks,bays,vision,profile,shop,roof){
    projects[id]={wall,stone,metal,breaks:breaks.map(x=>x+.179),bays,vision,profile,shop,roof:roof||slate};
  }
  // A panel can reference an actual row count on a particular source plane,
  // a set of measured window modules, or use only surveyed strip geometry.
  const levels=(base,end,n)=>Array.from({length:n+1},(_,k)=>base+k*(end-base)/n);
  put(2444,precast,ivory,dark,[0,4.2,...levels(8.3,45.1,9),47.2],3,1.2,'bay-cladding','E',pewter);
  put(2888,brick,limestone,bronze,[0,3.9,7.66,8.2],2.54,1.234,'jack-arch','N');
  put(2890,sienna,greystone,ivory,[0,3,6.5,7.3],2.26,1.096,'sash','N',dark);
  put(2501,clinker,precast,bronze,[0,5.18,9.714,13.096,16.178,...levels(19.38,104.65,28)],3.46,2.705,'recessed-band','NE',screen);
  put(2502,blond,greystone,steel,[0,5.046,8.978,13.572,17.9],4.19,2.34,'plant','',dark);
  put(2503,pewter,ceramic,satin,[0,5,11.1,15.6,20.3,25.1,30,34,39,...levels(43.7,99.2,12)],1.599,1,'laboratory','E',precast);
  put(2896,common,greystone,joint,[0,3,7.603,8.8],2.92,1.53,'transom','S',ink);
  put(2894,oxide,ivory,dark,[0,3.3,6.73,10.11,13.8],2.47,1.228,'pilaster','S',screen);
  put(2895,brick,limestone,bronze,[0,3.9,7.8,11.7],2.36,1.322,'jack-arch','N',greystone);
  put(2471,common,ivory,cobalt,[0,4.6,7.702,...levels(10.43,86.37,26)],1.474,1.296,'motion','NE',pewter);
  put(2424,blond,precast,pewter,[0,5.6,8.3,...levels(11.02,46.594,13)],1.86,1.633,'loggias','NW',precast);
  put(2902,clinker,greystone,dark,[0,5.5,9.7,10.8,13.1],5.53,3.7,'transformer','');
  put(2899,common,ivory,bronze,[0,4.6,8.1],2.206,1.13,'sash','W');
  put(2957,oxide,limestone,joint,[0,3.72,6.95,9.802,12.3],1.993,1.016,'jack-arch','N');
  put(2950,brick,ivory,bronze,[0,3.66,7.711,10.539,14.35],2.351,1.071,'pilaster','N',greystone);
  put(2910,sienna,limestone,dark,[0,5.3,10.15,15.35,20.6,25],3.766,2.937,'studio','NW',screen);
  put(2911,common,greystone,ink,[0,4.27,8.311,12.103,16,20.246,24.8],3.924,3.17,'factory','E',precast);
  put(2638,ceramic,red,wireMetal(),[0,5.8,9.984,14.176,18.93,22.21,...levels(24.88,125.69,34)],1.602,1.214,'picasso','S',ivory);
  put(2928,bronze,ochre,satin,[0,4.7,8.69,12.351,16.04,19.707,23.33,27,30.65],2.881,2.245,'ribbon','SE',pewter);
  put(2952,oxide,greystone,steel,[0,4.93,8.44,12.11,15.84,19.579,23.38,27],3.62,2.83,'factory','S',limestone);
  put(2724,pale,limestone,bronze,[0,4.922,8.14,...levels(11.46,34.7,7),38,...levels(41.2,57.2,5),...levels(60.4,73.2,4)],2.468,1.297,'tower','E',greystone);
  put(2913,clinker,greystone,steel,[0,5.3,12.45,20.55,25.3],4.277,2.03,'cinema','WE',pewter);
  put(264,brick,ivory,bronze,[0,3,6,8.4],2.212,1.052,'sash','N',dark);
  put(267,blond,limestone,bronze,[0,5.727,12.28,15.8],3.781,1.796,'orthodox','',copper);
  put(261,sienna,ivory,dark,[0,3.844,7.09,8.08],2.44,1.011,'jack-arch','E',charcoal);
  put(262,oxide,limestone,dark,[0,4.1,7.9,11.2],2.934,1.6,'court','W',greystone);
  put(2956,brick,limestone,bronze,[0,3.9,6.676,9.306,11.6],2.431,1.287,'transom','W',slate);
  put(2691,dark,ivory,steel,[0,3,5.99,8.8,...levels(11.63,35.01,8)],1.447,1.278,'folds','W',ivory);
  // 252–260 Queen W and 166–168 John use their surveyed west modules.
  put(2909,precast,limestone,joint,[0,5.5,...levels(8.64,27.4,6)],3.928,2.763,'ribbon','W',steel);
  put(2907,greystone,porcelain,steel,[0,4.12,7.26,11.65,...levels(14.65,26.65,4),30.3],1.728,1.402,'gallery','W',satin);
  put(3010,common,pale,cobalt,[0,3.9,5.4],2.337,1.63,'market','S',greystone);
  put(268,clinker,precast,bronze,[0,5.933,10.6,13.9],4.887,3.15,'transformer','',dark);
  put(263,sienna,greystone,bronze,[0,4.69,9.6],2.934,1.461,'club','W',ink);
  put(259,common,limestone,joint,[0,3.683,7.091,10.49,13.9],3.299,2.411,'union','S',precast);
  put(253,oxide,ivory,steel,[0,3.3,6.97,10.7,13.8],2.741,1.654,'court','W',greystone);
  put(129,blond,greystone,bronze,[0,4.421,8.783,12.7],3.144,1.791,'jack-arch','S',screen);
  put(255,precast,pale,bronze,[0,5.6,8.555,11.2,14.44,17.57,20.613,23.7],1.817,1.499,'courtyard','E',greystone);
  put(127,oxide,limestone,dark,[0,4,7.25],2.045,1.196,'transom','S',slate);
  put(2445,sienna,precast,paleBlue,[0,3.1,...levels(5.584,34.9,11),38.5],3.018,1.956,'elm','S',porcelain);
  put(2448,common,precast,steel,[0,3.25,6.1,8.98,11.87,14.51,...levels(17.417,49.45,11)],2.023,1.721,'ywca','NS',pewter);
  put(2480,common,greystone,joint,[0,4.3,8.72,13.5,18,...levels(21.84,56.4,9)],2.528,1.924,'institute','NE',porcelain);
  put(2447,blond,limestone,bronze,[0,7,10],3.371,1.471,'gothic','',copper);
  put(2695,precast,sienna,steel,[0,3.7,...levels(6.469,33.4,9),36.41],2.887,2.107,'loggias','W',greystone);
  put(2676,dark,ceramic,pewter,[0,3.2,6.30,8.9,...levels(11.54,48.5,14)],1.811,1.512,'ninety-six','E',precast);
  put(2696,sienna,precast,bronze,[0,4.5,7,...levels(9.689,25.5,6),27.01,30.37,33.688,36.992,40.332,44],3.347,2.145,'village','WE',precast);
  put(2886,oxide,limestone,bronze,[0,3.6,6.9,10.2,13.25],2.76,1.469,'pilaster','N',greystone);
  return projects;
}
function wireMetal(){return new M(0x454d55,.388);}
