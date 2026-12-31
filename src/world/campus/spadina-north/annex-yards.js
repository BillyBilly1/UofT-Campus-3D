import {walmer34,walmer44} from './walmer-courts.js';
import {outbuilding} from './madison47.js';
import {northRoads,sectionAt} from '../../../simulation/spadina.js';
import {huronPlayground,playgroundTrees}from './huron-playground.js';
// Additional private-yard crowns from the 2025 city ortho. Their trunk
// stations and heights are interpolated on the verge, not survey points.
import {Tree}from '../landscape/grove.js';
import {B,v,tri,quad,plate,rod,M,ash,sill,stone,gravel,soil,band,iron,lead,cream,white,concrete} from './parts.js';
import {block}from '../../../engine/geometry/context.js';
import {shrub,species}from './gardens-detail.js';
// Crown centres read on the City of Toronto summer 2025 ortho. Shift the
// stem along the verge to keep walks clear. Size and species inferred.
export const courtTrees=[
 // Walmer and Kendal private crowns. Ground positions avoid the
 // inventory stems, entrance splays and the drives at 95 and 163.
 [359972,32.05,1232.766,4,.873],
 [359972,32.19,1229.036,7,.688],
 [357680,-59.393,1119.291,4,1.173],
 [357561,16.853,1189.837,3,1.144],
 [357561,17.165,1179.004,7,.891],
 [359984,-64.766,1302.526,4,1.163],
 [357564,17.489,1307.707,7,1.036],
 [357564,12.138,1306.238,3,.798],
 [359992,15.55,1388.167,4,.996],
 [357791,17.328,1427.88,7,1.001],
 [357711,15.1,1440.458,4,.836],
 [357763,-63.455,1441.166,7,.971],
 [357788,-61.314,1451.746,4,1.057],
 [357737,34.013,1476.675,4,.887],
 [357998,15.441,1512.966,3,.988],
 // Inner court. Lower plants near the bridge. The bridge itself
 // extends to Y=1733.073 and has no tree wells.
 [360367,192.182,1738.071,7,.594],
 [360367,192.224,1724.587,3,.52],
 [360367,191.976,1714.779,4,.534],
 [360367,191.937,1705.658,7,.601],
 [357091,178.479,1331.472,4,1.066],
 [357091,205.849,1332.362,7,.883],
 [357091,206.315,1349.937,4,.923],
 [359946,-8.971,786.668,4,1.152],
 [359946,-11.428,796.618,7,.859],
 // Rear canopy between the west end of 22 and the backs of the
 // next lots. Leave room for the north service road and its turn.
 [359946,-81.786,791.55,4,1.066],
 [359946,-80.912,797.765,3,1.24],
 [359946,-82.114,803.347,7,.962],
 [359950,-31.265,841.126,7,.849],
 [359950,-27.218,864.114,4,1.178],
 [359953,-84.591,850.375,3,.993],
 [359953,-91.233,846.328,7,1.062],
 [357761,29.357,888.462,4,.862],
 [359853,230.345,925.897,4,.868],
 [359853,256.455,932.784,7,.98],
 [359857,261.462,969.031,4,.912],
 // 5404119/5209 and neighbouring Huron rear crowns. Gaps
 // correspond to the concrete aprons in the 2025 summer ortho.
 [359950,-70.936,846.321,4,1.141],
 [359950,-71.423,838.081,7,1.237],
 [359950,-81.69,832.281,4,1.048],
 [359950,-83.801,826.036,4,.886],
 [359950,-77.612,820.016,7,1.001],
 [357010,276.634,1110.073,4,1.011],
 [357010,273.99,1121.098,7,1.077],
 [357257,277.719,1126.013,4,1.121],
 [357257,273.696,1132.849,7,1.298],
 [357257,267.686,1138.164,4,.908],
 [357010,264.145,1116.574,7,1.046],
 [357010,271.348,1112.618,4,1.133],
 [357896,-8.524,1338.474,4,1.133],
 [357896,-15.126,1336.275,7,1.072],
 [357797,-62.074,1463.821,4,.892],
 [357788,-35.542,1458.121,7,.972],
 [357788,-28.421,1454.126,4,1.052],
 [357934,31.773,1587.197,3,.723],
 [357993,-9.746,1556.943,7,.84],
 [357993,-12.496,1547.301,4,1.035],
 [358507,33.995,1719.161,7,.726],
 [358507,33.858,1727.328,4,.841],
 [358507,34.034,1735.621,7,.783],
];
export const yardTrees=[
 ...courtTrees,
 ...playgroundTrees.map(t=>[357031,...t]),
 [357894,113.671,1383.215,7,.614],
 [359908,11.265,1025.592,4,.799],
 [359908,13.843,1016.09,7,1.043],
 [359990,-57.989,1274.863,4,1.109],
 [357641,34.952,1070.369,7,.733],
 [357892,34.517,1112.121,3,.582],
 [359970,34.762,1151.282,4,.793],
 [357366,265.026,825.431,7,.627],
 [359953,-93.883,867.316,4,.511],
 [357761,10.992,884.305,7,.697],
 [359857,230.124,958.524,3,.64],
 [357257,230.836,1123.187,4,.711],
 // Summer 2025 tree cover over the private gardens behind 105 Madison.
 [357257,257.68,1124.07,7,1.12],
 [357257,262.27,1129.89,4,1.13],
 [357257,267.8,1123,3,1.27],
 [356992,264.34,1137.387,7,1.1],
 [356992,269.75,1132.55,3,1.03],
 [356992,263.78,1145.32,4,1.15],
 [357525,15.535,1121.108,7,.627],
 [356992,230.642,1141.827,7,.761],
 [359959,15.534,1173.882,4,.695],
 [357088,232.364,1342.906,7,.619],
 [357896,14.065,1349.413,3,.742],
 [357965,-61.593,1364.98,4,.706],
 [357086,231.548,1395.597,7,.669],
 [357104,233.761,1400.716,7,.587],
 [357783,37.987,1461.073,3,.694],
 [356981,211.59,940.65,7,.652],
 [359830,212.24,1097.17,4,.697],
 [359848,212.59,1108.81,7,.657],
 [359831,212.641,1119.42,3,.621],
 [359826,212.17,1206.6,4,.718],
 [359971,34.21,1241.14,7,.691],
 [357091,211.5,1348.7,7,.815],
 [357091,214.98,1338.479,4,.736],
 [359853,229.99,913.18,4,.799],
 [357172,229.91,941.78,7,.642],
 [357466,-10.922,985.192,4,.817],
 [357597,-62.62,1105.65,3,.585],
 [357010,229.835,1111.328,4,.738],
 [357189,231.519,1238.7,7,.701],
 [357601,-59.76,1258.598,4,.615],
 [357506,-61.515,1344.149,7,.743],
 [357424,230.74,1414.915,4,.59],
 [357424,240.377,1413.065,7,.543],
 [357168,212.413,1497.07,7,.786],
 [357398,212.109,1505.524,3,.613],
 [357590,-61.8,1497.85,4,.617],
 [357649,-60.523,1514.26,7,.717],
 // D45 front gardens. Keep out of the city tree row, doors and walks.
 [357333,136.771,1412.156,4,.57],
 [357700,113.127,1535.776,7,.643],
 [359820,113.167,1474.059,4,.517],
 [359964,32.586,1145.922,7,.775],
 [357675,35.165,1331.041,4,.846],
 [357569,34.758,1398.813,7,.746],
 [357665,34.619,1455.26,4,.714],
 [356968,229.951,862.718,4,.788],
 [356968,231.781,869.174,7,.653],
 [359854,230.789,978.272,7,.71],
 [357973,-21.943,1043.486,4,.807],
 [357523,13.321,1067.423,7,.748],
 [357708,-62.895,1081.521,4,.679],
 [359960,16.931,1099.984,4,.632],
 [357540,-61.716,1176.718,7,.744],
 [357253,230.862,1231.334,3,.664],
 [357762,15.988,1233.221,7,.658],
 [359990,-62.497,1278.137,7,.837],
 [357595,14.441,1288.924,4,.854],
 [357595,15.317,1279.33,7,.766],
 [359971,34.624,1249.414,4,.623],
 [357724,38.792,1547.544,4,.719],
// Huron court. Canopy positions inferred from the 2025 municipal ortho.
// The west opening in the carriage forecourt stays unobstructed.
 [357366,260.82,807.187,7,1.174],
 [357366,268.127,802.532,3,.824],
 [357366,274.582,805.923,4,.72],
 [357366,270.271,827.579,7,1.103],
 [357366,267.08,836.303,3,.85],
 [357157,280.617,824.819,4,.709],
 [357031,310.331,878.631,7,.963],
 [357031,311.311,867.329,3,.699],
 [357233,309.341,855.619,7,1.114],
 [356978,309.268,834.263,4,.86],
 [356978,310.613,843.634,7,.631],
];
export function addYardCrowns(grove){
  for(const [,x,y,k,f]of yardTrees)
    grove.placements.push(new Tree(k,v(x,y,.172),x*.156,f*.902,f,41,true));
}
// Pavement and grass remain walkable. These are private drives and
// entrance strips; they do not extend the public road or site access.
function drive(x,y,r,t,along){
  B(x,y,.116,r,t,.168,gravel);
  const width=along?t-y:r-x,length=along?r-x:t-y;
  function tile(a,b,p,q,h,m){if(along) B(x+a,y+b,.165,x+p,y+q,h,m);else B(x+b,y+a,.165,x+q,y+p,h,m)}
  for(const b of [0,width-.108]) tile(0,b,length,b+.108,.202,band);
  const n=Math.max(2,Math.round(length/2.31));
  for(let i=1;i<n;i++)tile(i*length/n-.009,.115,i*length/n+.009,width-.115,.172,ash);
  tile(.478,.222,.697,width-.219,.176,iron);
  for(let b=.3;b<width-.28;b+=.119)tile(.511,b,.669,b+.024,.182,lead);
  for(const u of [width*.188,width*.768])tile(.712,u,length-.646,u+.133,.171,stone);
}
function fringe(x,y,r,t,types){
 const w=r-x,h=t-y;
 B(x,y,.145,r,t,.193,soil);
 if(w>h)B(x,y-.074,.134,r,y+.023,.244,stone);
 else B(x-.057,y,.127,x+.036,t,.255,band);
 for(const [j,k]of types.entries()){
   const f=(j+.427)/types.length,p=[.371,.641,.429,.54,.269][j%5],s=[.97,.658,1.12,.734,.798][j%5];
   shrub(x+w*(w>h?f:p),y+h*(w>h?p:f),species[k],s,k==='Yew'?1.521:s,.194,j*1.47);
 }
}
// Drive edges interpolated from the municipal summer ortho. All paving
// stays below the separate pedestrian connection to the actual door.
function bend(x,y,inner,outer,a,b,n){
 const p=(r,t,h)=>v(x+Math.cos(t)*r,y+Math.sin(t)*r,h);
 for(let j=0;j<n;j++){
   const t=a+(b-a)*j/n,u=a+(b-a)*(j+1)/n;
   function strip(l,r,h,m){quad(p(r,t,h),p(r,u,h),p(l,u,h),p(l,t,h),m)}
   strip(inner,inner+.122,.163,band);
   strip(inner+.122,outer-.134,.163,gravel);
   strip(outer-.134,outer,.163,stone);
   if(j%3===1){
     const e=t+.0035;
     quad(p(outer-.156,t,.166),p(outer-.156,e,.166),p(inner+.157,e,.166),p(inner+.157,t,.166),ash);
   }
 }
}
export function yardEdges(id){
 for(const [oid,x,y]of yardTrees)if(id===oid){
   B(x-.343,y-.314,.123,x+.343,y+.313,.175,soil);
   block(x-.129,y-.129,x+.129,y+.129);
 }
 switch(id){
   case 357031: huronPlayground();break;
   case 356992:
     fringe(229.042,1137.031,229.892,1140.252,['Hydrangea','Lily','Sedge','Spirea']);
     fringe(227.918,1143.157,231.876,1143.798,['Box','Violet','Sedge','Hosta','Yew']);break;
   case 359857:
     // Both verges belong to 51. Two separate case labels lost the north bed.
     fringe(228.476,957.847,233.588,958.517,['Sedge','Violet','Spirea','Hydrangea','Box']);
     fringe(235.245,966.714,244.137,967.382,['Spirea','Hosta','Box','Striped','Yew','Spirea','Yew']);
     fringe(257.173,964.411,258.213,969.517,['Yew','Box','Hydrangea','Yew','Spirea','Hosta']);break;
   case 357086: fringe(231.632,1390.948,235.184,1391.641,['Hosta','Box','Violet','Spirea']);break;
   case 357751: fringe(110.537,1328.073,111.161,1331.122,['Sedge','Violet','Spirea','Hosta']);break;
   case 357333: fringe(136.522,1417.664,138.954,1418.304,['Box','Striped','Sedge']);break;
   case 357072: fringe(135.312,1469.91,137.209,1470.555,['Hosta','Hydrangea','Striped']);break;
   case 359820: fringe(111.989,1462.282,112.889,1468.792,['Box','Sedge','Hydrangea','Lily','Box','Yew','Spirea']);break;
   case 359964: fringe(33.424,1136.649,36.677,1137.201,['Sedge','Violet','Hydrangea']);break;
   case 357675: fringe(33.398,1336.964,38.425,1337.696,['Yew','Spirea','Box','Yew','Hosta']);break;
   case 357569: fringe(35.119,1407.967,39.226,1408.718,['Box','Violet','Spirea','Lily']);break;
   case 357665: fringe(36.61,1445.511,40.588,1446.116,['Hosta','Hydrangea','Lily','Striped']);break;
   case 356968:
     for(const [a,b]of [[860.883,864.139],[867.464,870.615]])
       fringe(227.496,a,228.027,b,['Box','Yew','Box','Box','Yew','Box','Box']);
     fringe(232.774,861.264,233.533,863.555,['Sedge','Spirea','Striped']);break;
   case 359854: fringe(232.732,975.38,233.435,979.761,['Lily','Yew','Box','Violet','Hosta']);break;
   case 357973: fringe(-26.417,1044.41,-20.517,1045.191,['Yew','Box','Yew','Hosta','Violet','Yew','Sedge']);break;
   case 357523: fringe(9.446,1065.993,12.311,1066.826,['Box','Hydrangea','Spirea','Sedge']);break;
   case 357708: fringe(-62.243,1073.255,-58.957,1073.959,['Sedge','Lily','Hosta','Spirea']);break;
   case 359960: fringe(14.264,1098.337,15.122,1101.343,['Yew','Spirea','Violet']);break;
   case 357540: fringe(-62.64,1167.468,-57.291,1168.169,['Yew','Spirea','Box','Lily','Sedge']);break;
   case 357253: drive(227.116,1234.278,235.905,1236.244,true);break;
   case 357762: fringe(12.863,1238.225,13.583,1240.511,['Lily','Striped','Hydrangea']);
     // A deep planted front garden. The only hard path runs from the steps.
     fringe(11.094,1240.923,12.119,1243.203,['Box','Hydrangea','Yew']);
     shrub(15.947,1241.985,species.Yew,1.886,2.131,.149,.319);
     shrub(17.283,1240.726,species.Spirea,1.472,1.343,.151,1.831);break;
   case 358022: fringe(-22.426,1256.63,-21.648,1260.036,['Lily','Yew','Spirea','Sedge']);break;
   case 359990: fringe(-63.484,1283.223,-58.824,1283.81,['Hydrangea','Lily','Box','Yew','Violet']);break;
   case 357595:
     drive(7.24,1275.42,20.128,1277.692,true);
     fringe(10.622,1290.916,15.216,1291.636,['Sedge','Hosta','Hydrangea','Spirea','Yew']);break;
   case 357724: fringe(35.172,1538.421,42.211,1539.192,['Yew','Box','Violet','Yew','Sedge','Spirea','Yew']);break;
   case 357407: fringe(133.244,1087.766,140.355,1088.395,['Yew','Box','Hosta','Hydrangea','Sedge','Yew']);break;
   case 357996:
     // 6 Kendal, summer 2025: parked car at the flared end, deep
     // asphalt strip between nos. 4 and 6. The massing gap narrows
     // to 1.31 m. Do not widen it or create a traffic connection.
     drive(70.456,1039.211,72.25,1044.278,false);
     B(70.96,1025.157,.116,72.24,1039.219,.167,gravel);
     B(70.977,1025.157,.132,71.058,1039.215,.186,band);
     B(72.14,1025.157,.126,72.228,1039.215,.182,band);
     break;
   case 357337:
     // 50 Madison. The gap to 104–106 Lowther narrows to one metre
     // behind the street wall. Preserve the narrow strip and drain,
     // do not cut a fictitious ramp through either building.
     B(189.939,918.889,.106,206.424,919.795,.166,gravel);
     drive(206.412,917.851,215.053,919.837,true);
     break;
   case 357638:
     B(39.695,1100.242,.112,56.611,1101.854,.167,gravel);
     drive(30.267,1099.899,39.695,1101.851,true);
     break;
   case 356981: {
     drive(205.984,930.216,215.031,932.41,true);
     // The two doors are on walls offset by two metres. The connecting
     // terrace wraps that recess without blocking either stair axis.
     const high=1.2433333333333334;
     B(204.537,934.856,.103,207.729,937.331,high,stone);
     B(206.491,937.331,.091,207.729,942.933,high,stone);
     block(204.539,934.857,207.728,937.331);
     block(206.492,937.331,207.729,942.931);
     for(const z of [high-.167,high-.037])B(207.714,934.871,z,207.803,942.927,z+.049,band);
     for(const z of [high+.117,high+.894]){
       B(207.658,934.881,z,207.703,942.911,z+.041,iron);
       B(205.673,934.881,z,207.684,934.923,z+.038,iron);
     }
     for(let j=0;j<=52;j++){
       const y=934.91+j*(942.887-934.91)/52;
       const r=j%13===0?.026:.011;
       B(207.681-r,y-r,j%13===0?high-.012:high+.129,207.68+r,y+r,high+.916,iron);
     }
     for(let x=205.706;x<207.636;x+=.154)B(x-.012,934.89,high+.144,x+.012,934.911,high+.908,iron);
     break;
   }
   case 359830:
     // Clear width is 3.3 m at the front, only 1.5 m by the 86 return.
     B(190.901,1102.739,.102,200.944,1104.168,.168,gravel);
     drive(200.944,1102.748,215.821,1106.028,true);
     fringe(208.248,1094.101,209.094,1099.175,['Yew','Hydrangea','Sedge','Hosta','Box']);break;
   case 359831:
     // Keep the crown at (212.64,1119.42) clear of the pavers.
     B(208.879,1119.894,.123,215.923,1122.827,.164,band);
     for(let j=0;j<14;j++){
       const x=208.894+.501*j;
       for(let k=0;k<6;k++){
         const y=1119.909+k*.484;
         B(x,y,.163,x+.492,y+.474,.17,(j+k)%4?stone:band);
       }
     }
     fringe(207.91,1126.122,211.912,1126.951,['Box','Sedge','Lily','Hosta']);break;
   case 359826:
     // Separate wall-side pockets from the plantings on the road edge.
     fringe(207.182,1198.126,208.224,1201.145,['Hydrangea','Sedge','Box','Violet']);
     fringe(208.122,1204.753,208.957,1207.731,['Yew','Striped','Spirea']);break;
   case 359971:
     fringe(34.089,1250.094,37.077,1250.771,['Violet','Hosta','Box']);
     fringe(32.711,1238.441,36.765,1239.101,['Violet','Sedge','Hydrangea','Box']);break;
   case 357320:
     // The two thin east-west paths serve different addresses. The
     // continuous north-south strip runs along the INSIDE of the verge.
     B(212.522,1232.642,.128,214.134,1248.491,.167,stone);
     for (const y of [1234.236,1235.868,1238.709,1240.394,1241.989,1244.176,1245.754,1247.328])
       B(212.538,y,.16,214.118,y+.019,.171,ash);
     B(206.567,1242.332,.115,216.402,1243.489,.169,stone);
     B(214.134,1236.816,.119,216.393,1238.052,.166,stone);
     for(const x of [208.267,209.927,211.636,214.641,215.829])B(x,1242.356,.156,x+.018,1243.463,.171,band);
     break;
   case 357275:
     drive(197.565,1359.472,216.329,1362.096,true);
     break;
   case 359824:
     // Low flowering canopy to the right of the two retained landings.
     B(41.285,1311.532,.127,42.343,1312.604,.199,soil);
     block(41.751,1312.016,41.908,1312.171);
     rod(v(41.818,1312.092,.179),v(41.817,1312.022,1.917),.086,ash,7,.046);
     for(let i=0;i<7;i++){
       const d=i*2.4,a=41.817+.481*Math.cos(d),b=1312.022+.441*Math.sin(d);
       const z=1.979+i*.081;
       rod(v(41.819,1312.053,1.153+i*.111),v(a,b,z),.042,ash,5,.021);
       shrub(a,b,species.Hydrangea,.771,.866,z-.221,i*2.17);
     }
     break;
   case 357091:
     // Diagonal turn and long southern return, 2025 summer ortho.
     B(197.612,1340.286,.124,200.299,1351.07,.159,gravel);
     B(181.747,1325.601,.113,193.796,1335.402,.158,stone);
     // Light concrete south of the villa; get the outside of the curve
     // and its sawcuts above the grass even in a low grazing view.
     for (const x of [184.131,187.119,190.164,193.212])
       B(x,1325.638,.142,x+.021,1335.36,.161,ash);
     for (const y of [1328.645,1331.678,1334.713])
       B(181.79,y,.143,193.79,y+.02,.163,band);
     fringe(180.324,1327.411,181.387,1335.517,['Yew','Sedge','Hydrangea','Yew','Hosta','Box']);
     fringe(202.605,1329.354,211.389,1330.431,['Hosta','Spirea','Yew','Hydrangea','Box','Spirea','Box']);
     const corner=(y,x)=>v(x,y,.157);
     const verge=y=>corner(y,193.796+(y-1331.077)*6.503/9.209);
     tri(corner(1331.077,193.796),verge(1335.396),corner(1335.396,193.796),gravel);
     quad(corner(1335.396,194.281),verge(1335.396),verge(1336.818),corner(1336.818,194.281),gravel);
     quad(corner(1336.818,196.425),verge(1336.818),verge(1340.286),corner(1340.286,196.425),gravel);
     B(196.425,1340.286,.12,197.612,1341.73,.158,gravel);
     quad(v(193.796,1331.077,.16),v(200.299,1340.286,.16),v(200.137,1340.286,.16),v(193.626,1331.077,.16),stone);
     for(let i=0;i<17;i++){
       const e=j=>v(199.272-5.477*Math.cos(j*Math.PI/34),1331.077-5.477*Math.sin(j*Math.PI/34),.162);
       tri(v(193.794,1325.591,.162),e(i+1),e(i),gravel);
     }
     bend(199.272,1331.077,2.088,5.477,Math.PI,1.5*Math.PI,17);
     B(199.272,1325.6,.116,216.292,1328.989,.162,gravel);
     for(const x of [201.41,204.28,207.12,210.116,213.256])B(x,1325.65,.153,x+.025,1328.941,.165,band);
     for(const y of [1341.424,1345.39,1347.168])B(197.659,y,.148,200.274,y+.017,.163,band);
     fringe(202.182,1345.812,206.976,1346.739,['Sedge','Box','Lily','Hydrangea','Yew']);break;
   case 359946:
     B(-78.281,806.473,.109,-68.413,809.96,.164,gravel);
     B(-78.281,809.96,.101,-73.064,819.196,.166,stone);
     for(const y of [810.049,812.132,814.383,816.717,819.103])B(-78.207,y,.16,-73.147,y+.035,.174,band);
     fringe(-79.841,792.421,-78.838,796.917,['Spirea','Sedge','Hosta','Yew','Lily']);
     fringe(-80.448,799.01,-79.582,805.693,['Sedge','Lily','Spirea','Yew','Box','Yew']);
     B(-19.98,788.61,.122,-12.917,795.177,.16,stone);
     for(const y of [789.431,790.754,793.203,794.511])B(-19.84,y,.159,-12.972,y+.024,.164,ash);
     // Crescent between the portico landing and the large verge tree.
     // Preserve the through walk on the south side of that canopy.
     const q=(j,d,z)=>v(-6.643-10.211*Math.cos(j)-d,790.568+13.41*Math.sin(j),z);
     const arc=.943,segments=48;
     for(let i=0;i<segments;i++){
       const a=arc*(2*i/segments-1),b=arc*(2*(i+1)/segments-1);
       for(const [l,r,z,m] of [[0,.114,.167,band],[.114,3.29,.164,gravel],[3.29,3.401,.167,stone]])
         quad(q(a,l,z),q(b,l,z),q(b,r,z),q(a,r,z),m);
       if(i%3===1)quad(q(a,.135,.168),q(a+.002,.135,.168),q(a+.002,3.267,.168),q(a,3.267,.168),ash);
     }
     // Two distinct curb returns. Each end and the service spur share
     // one simple footprint. Projecting a full cross section past the
     // tangent used to flip one edge through the verge at the junction.
     const street=northRoads.find(w=>w.name==='Walmer Rd S');
     const edge=t=>{
       const [c,r,w]=sectionAt(street,t);
       return [c-r-w+.018,t];
     };
     for(const side of [-1,1]){
       const north=side>0;
       const inner=q(side*arc,0,0),outer=q(side*arc,3.401,0);
       const from=north?801.947:779.189,to=north?805.364:775.772;
       const apron=[
         [inner.x,inner.y],[inner.x+.652,from-side*.142],[inner.x+1.459,from],
         edge(from),edge(to),
         ...(north ? [
           [-10.804,to],[-11.543,805.609],[-11.944,806.138],[-12.031,806.91],
           [-12.031,808.865],[-12.335,809.565],[-13.183,809.96],
           [-68.413,809.96],[-68.413,806.473],[-16.653,806.473],
           [-16.02,806.171],[-15.643,805.483],[-15.571,803.381],[-15.703,802.273],
         ] : [
           [-12.583,to],[-13.827,775.917],[-14.937,776.582],
           [-15.677,777.467],[-16.094,778.589],[-16.174,779.154],
         ]),
         [outer.x,outer.y]
       ];
       plate(apron,.164,gravel);
       // Inside edging continues to the sidewalk. Keep the branch
       // clear of transverse curb stones.
       plate([...apron.slice(0,4),edge(from+side*.114),[inner.x+1.459,from+side*.114],
         [inner.x+.597,from-side*.037],[inner.x-.114,inner.y]],.167,band);
       if(north)plate([edge(to),...apron.slice(5,9),[-11.91,806.91],
         [-11.829,806.184],[-11.479,805.71],[-10.804,to+.114],edge(to+.114)],.167,stone);
       else plate([edge(to),...apron.slice(5),[outer.x+.111,outer.y],
         [-16.06,779.154],[-15.977,778.617],[-15.576,777.525],
         [-14.866,776.672],[-13.787,776.024],[-12.583,to+.114],edge(to+.114)],.167,stone);
     }
     for(const y of [806.451,809.902])B(-66.831,y,.129,-16.327,y+.088,.222,stone);
     B(-31.386,806.172,.121,-17.88,806.482,.861,stone);
     B(-31.401,806.127,.847,-17.84,806.519,.963,white);
     block(-31.401,806.127,-17.84,806.519);
     const rose=new M(0xb53345,.24);
     for(const [x,y,end]of [[-6.924,783.414,790.188],[-7.763,793.378,798.011]]){
       B(x-.072,y,.11,x+.068,end,.226,stone);
       for(const z of [.38,.944])B(x-.032,y,z,x+.028,end,z+.044,iron);
       const n=Math.ceil((end-y)/.139);
       for(let j=0;j<=n;j++){
         const t=y+(end-y)*j/n,r=j%10?.011:.027;
         B(x-r,t-r,j%10?.384:.195,x+r,t+r,j%10?1.027:1.099,iron);
       }
       block(x-.041,y,x+.041,end);
       const count=Math.ceil((end-y)/.93);
       for(let j=0;j<count;j++){
         const t=y+(end-y)*(j+.5)/count;
         shrub(x-.772,t,j%3===1?species.Hydrangea:species.Box,.978,1.081,.151,j*1.971);
         for(let k=0;k<8;k++){
           const u=x-.373-.088*k,b=t+.227*Math.cos(k*2.34+j*.77),h=.966+.077*((k+j)%4);
           const petals=(j+k)%3===0?white:rose;
           rod(v(u+.052,b+.019,.343),v(u,b,h),.012,ash,4,.007);
           for(let l=0;l<4;l++){
             const r=l*1.571+k*.617;
             rod(v(u,b,h-.017),v(u+.084*Math.cos(r),b+.084*Math.sin(r),h+.062),.033,petals,4,.056);
           }
         }
       }
     }
     break;
   case 359950:
     // The Dalton/Walmer rear drives do not intersect the Lowther
     // houses at the north end. No road link on this private strip.
     // Narrow tree court between 30 and 34 Walmer. Ortho 2025 shows
     // grass behind no. 30, and the hardstanding reached via Lowther.
     walmer34();
     B(-56.984,834.613,.112,-38.694,837.629,.166,gravel);
     for(const d of [-69.739,-57.032])B(d,837.711,.124,d+.066,850.714,.258,stone);
     for(let j=0;j<5;j++){
       const y=839.583+3.217*j;
       B(-60.975,y,.165,-57.102,y+.062,.173,sill);
     }
     fringe(-76.419,842.453,-70.149,843.185,['Box','Spirea','Lily','Yew','Hosta']);
     fringe(-84.019,835.826,-83.264,842.906,['Hosta','Yew','Hydrangea','Box','Spirea','Sedge']);
     fringe(-85.055,823.111,-84.35,829.728,['Yew','Sedge','Hydrangea','Box','Yew']);

     B(-68.461,834.827,.109,-53.737,837.482,.169,concrete);
     for(let x=-67.501;x<-54.41;x+=2.633)B(x,834.849,.162,x+.041,837.414,.175,band);
     for(const y of [834.556,837.527])B(-51.338,y,.123,-38.717,y+.118,.211,stone);
     fringe(-70.944,837.94,-70.033,841.918,['Spirea','Sedge','Yew','Box','Lily','Box','Spirea']);
     fringe(-75.286,834.556,-71.241,835.597,['Yew','Spirea','Sedge','Box']);
     B(-32.232,847.265,.121,-28.29,854.43,.159,stone);
     bend(-26.317,847.265,1.973,5.915,Math.PI,1.5*Math.PI,15);
     bend(-26.317,854.43,1.973,5.915,Math.PI*.5,Math.PI,15);
     B(-26.317,841.35,.117,-21.882,845.292,.162,gravel);
     B(-26.317,856.403,.123,-22.983,860.345,.162,gravel);
     fringe(-28.271,845.756,-27.237,848.513,['Spirea','Box','Sedge']);break;
   case 359853:
     outbuilding();
     B(235.392,922.688,.112,245.339,927.843,.166,gravel);
     for(const y of [924.977,927.429])B(235.434,y,.162,240.203,y+.058,.173,band);
     B(245.197,922.724,.139,245.332,927.819,.194,stone);
     fringe(230.792,927.421,235.052,928.314,['Box','Hosta','Box','Sedge','Striped','Box']);
     fringe(230.72,934.233,236.329,934.994,['Box','Box','Lily','Box','Box','Hosta','Box']);
     fringe(229.221,921.818,234.513,922.437,['Yew','Hosta','Striped','Box','Lily']);break;
   case 357471:
     drive(-27.25,912.383,-20.135,915.021,true);
     // Respect the Walmer curve instead of running a rectangular apron
     // through its west sidewalk.
     quad(v(-20.135,912.383,.168),v(-20.111,912.383,.168),v(-18.433,915.021,.168),v(-20.135,915.021,.168),gravel);
     fringe(-24.014,920.194,-20.561,921.051,['Violet','Hosta','Box']);break;
   case 357172: fringe(230.623,936.36,235.988,937.143,['Box','Striped','Spirea','Yew','Hosta']);break;
   case 360436: {
     // Fit both curb cuts to the bend of Walmer and keep the pool
     // rim and its separate raised walking surface unobstructed.
     const curb=y=>y>951.46 ? 4.04+(y-951.46)*2.51/27.66-5.24 : .74+(y-930.22)*3.3/21.24-5.24;
     function mouth(x,y,t){
       const p=(x,y)=>v(x,y,.162);
       quad(p(x,y),p(curb(y),y),p(curb(t),t),p(x,t),gravel);
       for(const k of [y,t-.121])B(x,k,.145,curb(k),k+.121,.164,stone);
     }
     bend(-12.74,960.466,4.638,8.51,Math.PI/2,Math.PI,19);
     mouth(-12.74,965.104,968.976);
     for(const x of [-11.114,-8.571,-6.087,-3.58,-1.061])B(x,965.241,.15,x+.027,968.838,.165,ash);
     // Door landing and inner return around the west side of the basin.
     B(-22.533,949.399,.121,-19.181,959.932,.159,stone);
     for(let j=0;j<19;j++){
       const p=i=>v(-16.366-3.331*Math.sin(i*Math.PI/19),954.794-5.391*Math.cos(i*Math.PI/19),.162);
       const side=i=>v(-22.542,p(i).y,.162);
       quad(side(j),p(j),p(j+1),side(j+1),gravel);
     }
     B(-21.25,959.42,.127,-17.378,960.466,.161,gravel);
     B(-21.119,941.464,.118,-17.363,949.956,.16,gravel);
     mouth(-17.363,941.464,945.588);
     walmer44();
     for(const x of [-16.418,-13.761,-11.294,-8.753,-6.271])B(x,941.491,.15,x+.019,x<-7?943.018:945.521,.168,band);

     B(-25.12,938.84,.115,-17.363,941.464,.161,gravel);
     fringe(-16.839,940.141,-11.02,941.137,['Box','Sedge','Yew','Hydrangea','Spirea']);
     fringe(-14.373,963.408,-11.093,964.492,['Violet','Lily','Spirea']);
     fringe(-6.41,946.122,-5.517,947.988,['Sedge','Hydrangea','Lily']);
     break;
   }
   case 357466: fringe(-19.468,991.04,-18.553,996.841,['Yew','Lily','Spirea','Sedge','Box']);break;
   case 357597: fringe(-58.829,1103.89,-57.796,1107.007,['Lily','Yew','Box']);break;
   case 357010:
     // The old north kerb ran 248 mm into the return of no.105
     // between x=245.5 and 251.25. Respect its tightest clear width.
     drive(227.159,1117.604,251.337,1119.267,true);
     plate([[251.337,1117.604],[251.337,1115.427],[251.684,1115.037],
       [257.52,1115.037],[257.949,1115.528],[257.949,1119.267],[251.337,1119.267]],.168,gravel);
     B(251.337,1119.159,.13,257.949,1119.267,.202,band);
     B(257.844,1115.539,.134,257.949,1119.159,.195,stone);
     B(251.726,1115.037,.127,257.519,1115.153,.198,stone);
     for(const x of [252.921,254.366,255.813,257.261])B(x,1115.204,.164,x+.021,1119.131,.172,ash);
     fringe(258.089,1115.208,259.467,1119.273,['Spirea','Box','Yew','Hosta','Hydrangea','Yew']);
     // Consecutive lot corners on 5392252/1945/1509. Keep an
     // interruption for access to the centre of each garden.
     fringe(261.392,1110.666,270.019,1111.303,['Spirea','Yew','Box','Lily','Hydrangea','Yew','Hosta','Yew']);
     fringe(270.138,1112.074,270.831,1118.201,['Yew','Spirea','Yew','Lily','Hosta','Box']);
     fringe(261.051,1118.326,269.416,1118.788,['Sedge','Yew','Hydrangea','Spirea','Box','Lily','Yew']);
     break;
   case 357189: fringe(231.129,1236.614,235.763,1237.584,['Sedge','Box','Spirea','Violet']);break;
   case 357601: fringe(-60.973,1256.115,-55.632,1257.129,['Lily','Box','Hydrangea','Violet','Yew']);break;
   case 357424:
     fringe(231.366,1413.938,236.26,1414.775,['Hydrangea','Yew','Sedge','Box','Striped']);
     fringe(238.804,1414.158,242.763,1414.931,['Box','Yew','Spirea','Yew']);
     fringe(250.846,1412.873,258.304,1413.481,['Sedge','Yew','Yew','Spirea','Box','Yew','Hosta']);break;
   case 357168: fringe(208.407,1494.383,209.488,1498.898,['Violet','Spirea','Hydrangea','Sedge']);break;
   case 357398: fringe(209.154,1506.82,210.149,1508.626,['Lily','Box']);break;
   case 357894: fringe(109.177,1382.274,112.786,1382.946,['Spirea','Lily','Box','Hosta']);break;
   case 357367:
     // 110 Lowther. One row of crosswise bays west of the house,
     // a continuous aisle alongside and a deeper gap for the side door.
     B(153.334,901.248,.119,158.424,929.961,.168,gravel);
     B(158.424,901.248,.118,162.757,929.961,.165,gravel);
     B(153.333,901.281,.139,153.436,929.924,.207,band);
     B(162.629,901.276,.139,162.759,929.924,.203,band);
     for(const y of [901.357,904.187,906.761,909.419,912.181,914.98,917.674,920.362,923.148,925.919,928.682])
       B(153.735,y,.15,158.139,y+.068,.174,stone);
     for(const y of [902.78,905.486,908.164,910.8,913.581,916.279,921.747,924.531,927.247]){
       B(154.024,y-.671,.158,154.238,y+.671,.249,band);
       for(const x of [154.574,157.346])B(x,y-.347,.165,x+.171,y+.354,.171,ash);
     }
     for(const y of [902.255,918.272,926.291]){
       B(160.164,y,.15,160.644,y+.548,.17,iron);
       for(let j=1;j<6;j++)B(160.183,y+j*.081,.163,160.625,y+j*.081+.035,.176,lead);
     }
     break;
   case 359908: drive(4.988,1027.349,19.312,1029.151,true);
     fringe(12.439,1025.715,18.612,1026.415,['Box','Sedge','Hydrangea','Spirea','Sedge']);
     fringe(13.704,1017.163,17.892,1018.01,['Sedge','Box','Violet','Lily']);break;
   case 357641: fringe(32.834,1076.189,38.496,1076.931,['Hosta','Violet','Yew','Sedge','Box']);break;
   case 357892: drive(30.231,1108.64,39.537,1110.466,true);
     B(39.537,1109.553,.119,45.53,1110.466,.168,gravel);break;
   case 357393: drive(206.891,1149.626,215.972,1151.851,true);break;
   case 359970: fringe(32.389,1149.241,37.836,1149.848,['Spirea','Hydrangea','Yew','Striped']);break;
   case 357366:
     fringe(257.521,824.118,266.238,824.796,['Yew','Spirea','Box','Hydrangea','Yew','Sedge','Yew']);
     fringe(261.712,807.744,268.473,808.492,['Hydrangea','Sedge','Box','Yew','Spirea']);
     fringe(270.027,807.177,275.042,807.968,['Sedge','Box','Yew','Lily']);
     // Paved service court between 37–39 Madison and the service garages.
     B(258.313,826.129,.121,266.419,838.523,.163,gravel);
     B(266.419,829.647,.117,278.614,835.009,.166,ash);
     B(269.719,835.009,.133,282.398,839.514,.165,gravel);
     for(const x of [260.243,262.548,264.853])
       B(x,826.207,.151,x+.019,838.474,.167,ash);
     for(const x of [269.146,272.041,274.867,277.569])
       B(x,829.72,.15,x+.022,834.978,.169,stone);
     break;
   case 359953: fringe(-85.171,858.523,-84.397,866.819,['Box','Sedge','Hydrangea','Striped','Spirea','Yew','Hosta']);break;
   case 357761:
     // 169 Lowther. The spur turns slightly on entry and spreads to two
     // car widths beside the east return. Preserve the northern throat.
     drive(24.691,884.118,27.461,894.14,false);
     B(24.673,873.361,.117,30.905,884.118,.168,gravel);
     B(24.674,873.356,.145,30.901,873.478,.221,band);
     B(30.77,873.479,.119,30.905,884.118,.203,stone);
     for(const x of [25.52,27.023,28.553,30.104])B(x,873.718,.159,x+.152,883.878,.172,ash);
     quad(v(27.46,884.118,.167),v(30.905,884.118,.167),v(27.459,889.531,.167),v(27.31,889.531,.167),gravel);
     break;
   case 357364:
     drive(254.11,900.584,256.458,921.602,false);
     B(250.132,900.567,.114,254.117,906.58,.167,stone);
     for(const y of [902.094,903.637,905.272])B(250.216,y,.146,254.085,y+.019,.172,ash);
     break;
   case 357449: drive(272.761,900.47,279.274,908.804,false);
     B(275.995,900.751,.165,276.033,908.587,.175,ash);
     for(const x of [273.459,276.693])B(x,908.27,.152,x+1.63,908.426,.232,stone);
     B(277.421,900.67,.167,277.473,908.775,.179,band);
     B(279.29,900.898,.121,279.586,908.953,.512,stone);
     B(279.279,900.869,.506,279.607,908.982,.557,band);
     for(let j=0;j<9;j++) shrub(280.211,901.33+j*.857,species.Clipped,.916,1.194,.149,j*.883);
     block(279.279,900.869,279.607,908.982);break;
   case 357257:
     // The paved drive is just north of the 105 Madison lot.
     drive(226.659,1130.894,254.016,1133.396,true);
     // At the return of the lane, transfer from the two narrow
     // wheel strips to a splayed hardstanding. Keep the tree to the north.
     plate([[254.016,1130.894],[257.411,1130.894],[258.896,1131.608],
       [258.896,1133.312],[258.118,1133.88],[254.032,1133.88],[254.016,1133.396]],.168,gravel);
     for(const x of [255.224,256.557,257.89])B(x,1131.295,.161,x+.017,1133.397,.174,band);
     B(258.848,1131.661,.114,258.958,1133.24,.218,stone);
     fringe(270.538,1120.586,271.281,1130.186,['Hydrangea','Sedge','Yew','Spirea','Yew','Hosta','Yew','Lily','Spirea']);
     fringe(269.765,1132.271,270.68,1137.312,['Sedge','Hosta','Spirea','Box','Yew']);
     fringe(255.73,1127.08,257.06,1130.652,['Hydrangea','Yew','Spirea','Box']);
     fringe(265.131,1126.573,266.093,1132.87,['Box','Sedge','Yew','Hydrangea','Spirea','Yew']);
     fringe(261.301,1133.818,266.662,1134.979,['Yew','Spirea','Yew','Sedge','Lily']);
     for(const [x,y,r,h]of [[261.421,1131.462,1.431,2.916],[263.527,1132.58,1.224,2.263],[266.37,1131.247,1.201,2.847]])
       shrub(x,y,species.Yew,r,h,.155,x*.19);
     break;
   case 357525: fringe(13.96,1132.179,17.832,1132.886,['Box','Lily','Hydrangea','Hosta']);break;
   case 359959: drive(8.723,1176.565,19.324,1178.676,true);break;
   case 357088: fringe(231.268,1345.162,231.892,1348.869,['Sedge','Violet','Box','Lily']);break;
   case 357788:
     fringe(-38.138,1451.666,-37.043,1457.898,['Yew','Sedge','Box','Hydrangea','Yew','Spirea','Box','Yew']);
     // Mapped gap is only 1.35 m at the two front corners. Preserve
     // the whole clear space without inventing wider vehicle access.
     B(-64.494,1458.428,.116,-37.982,1459.607,.165,gravel);
     B(-64.507,1459.594,.117,-56.275,1460.942,.167,gravel);
     for(let j=0;j<11;j++)B(-64.266+j*2.327,1458.461,.16,-64.248+j*2.327,1459.554,.169,ash);
     break;
   case 357797:
     fringe(-59.334,1463.628,-58.965,1466.129,['Hosta','Box','Lily']);break;
   case 357737:
     // 163 Walmer: the north shared lane narrows at the back lot line.
     // Keep the high central step clear from end to end.
     drive(31.967,1480.276,48.135,1482.827,true);
     B(48.135,1480.283,.126,63.612,1481.936,.165,gravel);
     B(31.929,1471.161,.111,43.611,1475.037,.164,gravel);
     for(const x of [33.277,36.438,39.529,42.654])B(x,1471.211,.158,x+.033,1474.968,.169,ash);
     B(31.926,1471.055,.091,43.723,1471.199,.232,stone);
     B(43.232,1471.18,.14,43.621,1474.923,.247,band);
     for(let j=0;j<10;j++)shrub(33.122+j*1.064,1470.264,species.Clipped,1.246,1.485,.15,j*.711);
     break;
   case 357934:
     // Paving joints stop at the door walks. The grate sits on the
     // private side of the Dupont sidewalk.
     for (const x of [29.529,30.647,32.845,34.191]) B(x,1586.229,.136,x+.021,1591.487,.18,lead);
     for (const y of [1586.724,1587.641])B(31.239,y,.163,32.306,y+.054,.182,iron);
     for (const x of [31.239,32.252])B(x,1586.756,.16,x+.054,1587.654,.183,iron);
     for (let i=0;i<11;i++){
       const x=31.303+i*.09;
       for(const [a,b] of [[1586.781,1587.026],[1587.364,1587.641]])B(x,a,.15,x+.033,b,.181,iron);
     }
     break;
   case 357993:
     fringe(-11.914,1551.713,-10.897,1560.537,['Hosta','Lily','Box','Yew','Spirea','Yew','Sedge']);
     // The hard apron east of 301 is three vehicles wide, independent
     // of the two door connections. Leave the tree line behind it clear.
     B(-13.476,1560.922,.118,-4.443,1567.241,.166,gravel);
     for(const x of [-13.351,-10.427,-7.491,-4.638])B(x,1561.16,.161,x+.036,1567.139,.171,ash);
     B(-13.413,1560.829,.125,-4.462,1561.055,.276,stone);
     for(const x of [-12.719,-9.734,-6.836])B(x,1561.791,.154,x+1.821,1561.958,.265,band);
     break;
   case 357896:
     fringe(-9.923,1340.486,-.264,1341.317,['Box','Yew','Sedge','Yew','Hosta','Hydrangea','Yew','Lily']);
     fringe(1.281,1340.881,13.083,1341.561,['Yew','Hydrangea','Striped','Yew','Spirea','Hosta','Yew','Hydrangea','Sedge','Box']);break;
   case 357965: fringe(-62.947,1358.142,-57.351,1358.771,['Violet','Sedge','Box','Spirea','Striped']);break;
 }
}
