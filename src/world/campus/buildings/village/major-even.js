// West side. Station marks run north, rear kitchens and service stairs
// retreat towards Boys of Major Lane. All dimensions are world metres.
import {B,V,quad,line,turn} from '../robarts/sussex-detail.js';
import {iron,ivory,stone,zinc,guard} from '../robarts/huron-detail.js';
import {drip,grey,pilaster} from '../quad/west/fabric.js';
import {section,tile,pale,blue,slate,rubber,white} from './major-section.js';
import {brick,pressed,russet,orange,buff,soot,wine,offwhite,cream,greyWash,timber,creamTrim,navy,bottle,oxblood} from './major-detail.js';

export function west(d){
  switch(d.p.id){
    case 138017:
      d.finish(section(white,-93.39,7.323,-97.129,10.179,-99.648,10.165,-103.549,7.377,-111.48,7.112),buff,navy,pressed);
      d.door(249.964,180,navy,'recess',1.173);d.high(249.958);
      d.sash(252.229,2.031,navy,2);d.high(252.295,1.737,2,navy);
      d.sash(255.595,1.113);d.sash(257.319,1.276);d.high(256.45,2.767,3);
      d.door(259.126,182,iron,'hood');d.high(259.181);
      d.side(-96.154,-100.612,-104.636,-108.125);d.rear(251.511,1.077,true);d.rear(256.997,1.433);
      d.stack(-98.533,255.054,10.977,pressed);d.fan(-105.214,258.031);
      return;
    case 138073:
      d.finish(section(slate,-92.381,6.963,-96.812,9.394,-101.151,9.361,-101.415,7.215,-108.814,6.611),pressed,ivory,orange);
      d.bay(240.432,3.21,ivory,.469);d.gable(240.312,3.693,9.665,4.991,pressed,ivory,1,true);
      d.door(243.209,176,timber,'recess',.855);d.door(244.29,178,bottle,'recess',.873);
      d.high(243.733,1.541,2);
      d.sash(246.064,1.158);d.sash(247.584,1.125);d.high(246.831,2.007,2);
      d.gable(246.752,3.657,9.692,4.961,brick,creamTrim,1,true);
      d.side(-95.899,-99.796,-105.467);d.rear(241.222,1.046,true);d.rear(245.891,1.284);d.fan(-106.47,244.615);
      return;
    case 137942: // 174 sits 2.7 m back from 170-172.
      d.finish(section(blue,-91.14,6.971,-96.61,9.489,-100.81,8.96,-101.098,6.833,-107.18,6.257),brick,ivory,buff);
      d.bay(224.661,2.818,creamTrim,.371);d.high(227.041,1.171);d.door(227.013,170,bottle,'porch');
      d.door(228.831,172,iron,'porch');d.high(228.851,1.109);d.sash(230.942,1.535,ivory,2);d.high(230.922,1.547,2);
      d.door(233.37,174,navy,'fan',1.153);d.high(233.351,1.183);d.bay(235.965,2.816,timber,.363,russet,1);d.high(235.965,2.174,2);
      d.face(232.191,238,russet);d.side(-95.412,-98.148,-102.226,-105.494);
      d.rear(225.468,1.204,true);d.rear(230.572,1.084,true);d.rear(234.815,1.328);
      d.stack(-98.194,231.716,10.152);d.skylight(-103.715,224.67);
      return;
    case 137951: // Johnson houses. HCD III figs. 9 & 11 (grey 156).
      d.finish(section(slate,-91.486,7.423,-96.596,10.376,-104.197,10.358,-106.541,7.312,-111.642,6.672),pressed,creamTrim,offwhite);
      d.face(169.201,175.56,greyWash);
      d.bay(165.858,2.798,ivory,.463);d.gable(165.898,3.53,10.519,5.527,pressed,ivory,1,true);
      d.door(168.337,154,timber,'fret',1.107);d.high(168.357);
      d.door(169.969,156,creamTrim,'fret',1.117,3.021);d.high(169.974,1.142,1,creamTrim,4.486,2.243);
      d.bay(172.986,3.632,creamTrim,.587,greyWash);d.gable(173.057,4.321,10.644,5.953,greyWash,creamTrim,1,true);
      d.side(-95.678,-98.612,-103.378,-109.524);d.rear(166.347,1.28,true);d.rear(172.854,1.357,true);
      d.fan(-101.768,165.923);d.stack(-97.947,169.481,11.316,pressed);
      d.up.push(()=>turn(-92.196,169.947,1,()=>{
        for(const k of [-1,1])for(let j=0;j<6;j++){
          const x=.14+j*.116;
          line(x*k,-.774,3.434,(x+.052)*k,-.774,3.592,.018,creamTrim);
          line((x+.052)*k,-.774,3.592,(x+.114)*k,-.774,3.434,.018,creamTrim);
        }
        drip(-.782,.782,-.706,3.596,.125,.062,creamTrim);
      }));
      return;
    case 139087:
      d.finish(section(tile,-91.856,7.341,-95.974,10.78,-105.355,10.44,-110.26,9.483),brick,ivory,pressed);
      d.bay(159.621,2.554,ivory,.414,brick,1);d.high(159.61,1.933,2);
      d.door(161.997,152,oxblood,'fan',1.192);d.high(161.999,1.145);
      d.gable(159.943,3.627,10.956,4.716,brick,timber,1,true,blue);
      d.side(-94.377,-98.478,-104.636,-107.475);d.rear(159.493,1.249,true);d.rear(161.631,1.179);
      d.skylight(-101.422,161.624);d.fan(-108.39,160.211);
      return;
    case 138217:
      d.finish(section(pale,-92.698,7.046,-94.479,8.92,-101.877,8.871,-102.23,5.112,-109.489,4.494),russet,creamTrim,buff);
      d.door(150.66,148,iron,'hood',1.063);d.high(150.697,1.061);d.sash(152.409,1.223);d.high(152.361,1.186);
      d.sash(154.257,1.135);d.high(154.255,1.079);d.door(155.97,150,navy,'hood',1.083);d.high(155.981,1.092);
      d.side(-96.628,-99.551,-104.522,-107.57);d.rear(151.194,1.118,true);d.rear(155.032,1.231,true);
      d.skylight(-97.183,154.878);d.fan(-101.334,151.445);
      return;
    case 138050:
      d.finish(section(grey,-91.148,7.275,-96.827,10.451,-101.383,9.868,-103.185,8.047,-107.297,7.494,-107.493,3.666),brick,timber,cream);
      d.bay(141.226,2.989,timber,.51);d.gable(141.318,3.663,10.61,6.24,brick,timber,1,true);
      d.door(143.796,144,navy,'fan');d.high(143.786);
      d.bay(145.883,2.176,creamTrim,.342,orange);d.gable(146.172,3.434,10.779,6.234,orange,creamTrim);
      d.door(148.126,146,iron,'recess');d.high(148.119,1.128);
      d.side(-95.267,-99.619,-104.813);d.rear(142.169,1.114,true);d.rear(146.224,1.19,true);
      d.stack(-97.373,143.841,11.431);d.fan(-104.732,145.031);
      return;
    case 139090: johnsonSouth(d);return;
    case 137875:
      d.finish(section(grey,-91.051,7.059,-96.687,9.712,-99.522,9.352,-102.652,7.234,-108.179,6.888,-108.314,3.814),pressed,ivory,buff);
      d.sash(83.969,2.116,ivory,2);d.high(84.084,1.987,2);d.door(86.187,120,oxblood,'fan',1.151);d.high(86.204);
      d.door(87.735,122,bottle,'hood');d.high(87.775);d.bay(89.661,2.211,bottle,.326,russet);
      d.sash(91.649,1.018);d.high(91.701,.977);d.door(93.033,124,timber,'porch');d.high(93.029);
      d.bay(95.76,3.154,creamTrim,.398);d.gable(95.738,3.723,9.918,5.843,pressed,creamTrim,1,true);
      d.side(-95.479,-100.038,-104.288,-111.035);d.rear(84.676,1.151,true);d.rear(90.151,1.316);d.rear(95.646,1.124,true);
      d.fan(-104.47,94.714);d.skylight(-105.793,85.115);
      return;
    case 138106:
      d.finish(section(slate,-92.131,7.291,-97.733,10.392,-102.608,7.954,-110.367,7.135),brick,creamTrim,stone);
      d.bay(72.777,2.773,creamTrim,.427);d.gable(72.726,3.634,10.447,5.981,brick,creamTrim,1,true);
      d.door(75.214,114,iron,'recess');d.high(75.226,1.049);
      d.door(76.85,116,bottle,'recess');d.high(76.878,1.076);
      d.bay(79.08,2.358,timber,.345,pressed);d.gable(79.119,3.174,10.507,6.112,pressed,timber,1,true);
      d.side(-96.378,-99.772,-105.771);d.rear(73.291,1.173,true);d.rear(78.858,1.199,true);d.fan(-101.138,74.22);
      return;
    case 138283:
      d.finish(section(slate,-91.156,6.87,-99.919,7.008,-100.496,5.862,-108.598,5.541),soot,navy,stone);
      d.door(65.971,112,navy,'recess',1.21);d.high(65.986,1.221);
      d.sash(68.662,2.131,navy,3);d.high(68.652,2.284,3);d.basement(68.627,1.451);
      d.side(-94.734,-98.832,-104.212);d.rear(66.47,1.237,true);d.rear(68.823,1.382);d.fan(-102.737,68.929);
      return;
    case 138109:
      d.finish(section(tile,-92.834,9.049,-110.372,9.128,-113.702,8.615),russet,iron,cream);
      d.door(60.057,108,iron,'hood',1.231);d.sash(57.479,2.781,navy,3);
      d.high(56.649,1.174,1,ivory,4.047);d.high(58.296,1.167,1,ivory,4.047);d.high(60.024,1.168,1,ivory,4.047);
      for(const y of [56.639,58.306,60.034])d.high(y,1.108,1,ivory,6.866,1.536);
      d.band=3.529;d.side(-96.312,-99.482,-103.561,-106.776,-110.829);d.rear(56.691,1.241,true);d.rear(60.279,1.442);
      d.skylight(-107.294,59.459);d.fan(-103.54,57.549);
      return;
    case 137824: ulster(d);return;
    case 138986:
      d.finish(section(blue,-91.262,7.892,-96.376,10.702,-100.932,10.833,-104.321,7.719,-112.778,7.131),pressed,ivory,buff);
      d.sash(-11.119,2.043,ivory,2);d.high(-11.084,1.943,2);d.door(-8.964,88,bottle,'porch');d.high(-8.912,1.18);
      d.gable(-10.937,3.955,10.806,5.548,pressed,ivory,2,true);
      d.door(-6.658,90,navy,'fan');d.high(-6.669);d.bay(-3.89,3.283,navy,.414,orange);
      d.gable(-4.022,3.799,10.908,4.652,orange,navy,1,true);
      d.side(-96.657,-99.873,-106.514,-110.477);d.rear(-10.94,1.095,true);d.rear(-4.931,1.217);
      d.stack(-97.626,-7.359,11.663);d.fan(-109.341,-9.173);
      return;
    default:south(d);
  }
}

function johnsonSouth(d){
  d.finish(section(blue,-92.39,7.469,-97.614,10.47,-99.08,10.473,-103.948,7.373,-109.284,6.62,-109.558,3.684),brick,ivory,cream);
  d.face(99.05,106.24,russet);d.face(106.264,110.98,buff);d.face(110.987,115.32,greyWash);
  d.face(125.347,128.863,pressed);d.face(131.096,136.07,soot);
  d.sash(101.667,1.801,ivory,2);d.high(101.668,1.732,2);d.door(103.862,128,oxblood,'recess',1.012);
  d.high(103.859,1.116);d.sash(105.269,.901);d.high(105.285,.957);
  d.door(107.303,130,iron,'fan',1.115);d.high(107.262);d.sash(109.394,2.034,creamTrim,2);d.high(109.473,1.897,2);
  d.gable(109.226,3.396,9.914,5.682,buff,creamTrim,1,false,pale);
  d.bay(112.506,2.591,ivory,.362,greyWash,1);d.high(112.508,1.787,2);
  d.door(114.456,'130A',navy,'hood',1.072);d.high(114.476);d.gable(112.582,3.336,10.435,5.928,greyWash,ivory);
  d.door(116.228,132,iron,'recess',1.022);d.high(116.201,.982);
  d.sash(117.572,.781);d.high(117.577,.79);d.sash(119.341,1.58,timber,2);d.high(119.378,1.513,2);
  d.gable(118.679,3.442,10.711,5.426,russet,timber,1,true);
  d.door(121.159,134,bottle,'hood',1.011);d.high(121.126,.963);
  d.sash(122.448,.682);d.high(122.439,.683);d.sash(124.013,.911);d.high(124.015,.859);
  d.bay(127.037,2.88,creamTrim,.411,pressed);d.gable(126.988,3.587,10.492,6.08,pressed,creamTrim,1,true);
  d.door(129.275,136,navy,'recess',.712);d.door(130.431,138,iron,'recess',.976);
  d.high(130.419,.949);d.bay(132.433,2.218,timber,.333,soot);
  d.gable(132.605,3.223,10.69,6.125,soot,timber,1,true);
  d.door(134.093,140,iron,'hood',.985);d.high(134.103,.967);
  d.sash(135.327,.942,ivory);d.high(135.298,.929);
  d.door(136.807,142,bottle,'recess',1.024);d.high(136.784,1.018);
  d.sash(138.083,.844);d.high(138.11,.849);d.gable(137.261,3.117,10.506,5.776,pressed,ivory);
  d.side(-95.492,-100.955,-104.211,-109.107);
  for(const y of [101.918,107.66,113.272,118.689,124.117,127.591,132.369,137.946])d.rear(y,1.079,true);
  d.skylight(-101.467,132.04);d.stack(-97.842,120.916,11.167);d.fan(-103.873,123.254);d.fan(-106.388,134.847);
}

function ulster(d){
  // Seven houses returning to Ulster. Three separate setbacks between
  // six paired bays; the white north field is visible above no. 104.
  d.finish(section(grey,-91.443,7.106,-97.423,9.956,-102.679,6.933,-106.831,6.428,-107.145,3.867,-113.576,3.693),pressed,creamTrim,orange);
  d.bay(19.618,3.012,creamTrim,.443);d.gable(19.574,3.639,10.126,6.316,pressed,creamTrim,1,true);
  d.door(23.037,92,iron,'porch');d.high(23.025);d.bay(25.683,2.984,bottle,.372,brick);
  d.gable(25.702,3.793,9.973,6.087,brick,bottle);
  d.door(28.153,94,bottle,'recess',.943);d.door(29.201,96,navy,'recess',.958);d.high(28.681,1.476,2);
  d.sash(31.226,1.991,ivory,2);d.high(31.144,1.948,2);
  d.sash(34.178,2.233,ivory,2);d.high(34.153,1.947,2);d.basement(34.161,1.636);
  d.gable(33.443,3.747,10.05,6.061,pressed,ivory);
  d.door(36.822,98,timber,'recess',.951);d.door(37.951,100,bottle,'recess',.956);d.high(37.39,1.454,2);
  d.bay(40.164,2.891,creamTrim,.379,orange,1);d.high(40.18,2.089,2);
  d.sash(43.155,2.171,navy,3);d.high(43.089,2.144,2);d.door(45.529,102,navy,'hood',1.113);d.high(45.506);
  d.bay(47.923,2.638,ivory,.345,offwhite);d.gable(47.932,3.596,10.141,6.03,offwhite,ivory,1,false,white);
  d.door(50.659,104,iron,'fan',1.241);d.high(50.633);d.face(46.32,51.995,offwhite);
  d.side(-94.942,-99.702,-104.874,-108.218);
  for(const y of [20.21,25.783,30.939,35.053,40.41,44.89,48.618])d.rear(y,1.107,true);
  d.stack(-97.167,31.963,10.714);d.skylight(-104.923,23.455);d.fan(-104.682,40.246);
}

function south(d){
  switch(d.p.id){
    case 138990:
      d.finish(section(grey,-91.077,7.486,-97.181,10.582,-101.769,7.817,-107.079,6.891,-107.295,3.383),brick,ivory,buff);
      d.bay(-25.886,3.529,creamTrim,.523);d.gable(-25.728,4.271,10.744,6.283,brick,creamTrim,2,true);
      d.door(-22.669,84,oxblood,'porch',1.281);d.high(-22.641,1.201);
      d.door(-20.535,86,bottle,'fret');d.high(-20.516,1.137);
      d.bay(-17.642,3.081,timber,.474,pressed);d.gable(-17.841,3.835,10.739,6.245,pressed,timber,1,true);
      d.side(-95.987,-99.632,-103.543,-108.999);d.rear(-24.557,1.15,true);d.rear(-17.671,1.276,true);
      d.stack(-97.659,-21.587,11.293);d.fan(-104.721,-19.614);
      return;
    case 138985:
      d.finish(section(blue,-92.421,7.333,-97.557,10.714,-101.476,10.449,-106.331,7.29),orange,bottle,ivory);
      d.door(-34.39,82,bottle,'fan',1.277);d.high(-34.429,1.261);
      d.sash(-32.239,1.108);d.sash(-30.615,1.119);d.high(-31.436,2.573,2);
      d.basement(-31.422,1.86);d.gable(-31.483,4.161,10.957,5.773,orange,bottle,2,true);
      d.side(-95.286,-99.616,-104.312);d.rear(-33.939,1.109,true);d.rear(-30.73,1.453);d.stack(-98.813,-34.56,11.391);
      return;
    case 137963:
      d.finish(section(tile,-92.499,7.605,-98.763,11.478,-104.164,7.684,-110.74,7.01,-110.922,3.437),pressed,creamTrim,buff);
      d.door(-46.594,78,iron,'hood',1.181);d.high(-46.688,1.167);
      d.bay(-43.864,3.247,timber,.391,pressed);d.gable(-43.611,3.928,11.309,6.419,pressed,timber,1,true);
      d.bay(-39.689,3.196,creamTrim,.498,russet);d.gable(-39.919,4.108,11.559,6.62,russet,creamTrim,2,true);
      d.door(-37.332,80,bottle,'porch');d.high(-37.387);
      d.side(-95.587,-99.843,-105.473,-108.626,-113.147);d.rear(-45.166,1.12,true);d.rear(-40.313,1.298);d.rear(-38.287,1.032,true);
      d.stack(-99.347,-42.272,12.131);d.fan(-107.759,-45.032);
      return;
    case 137923:
      d.finish(section(slate,-91.694,7.327,-98.825,10.983,-103.793,7.253,-113.761,7.017),orange,ivory,pressed);
      d.bay(-57.999,3.306,creamTrim,.591);d.gable(-58.045,3.92,11.162,7.538,orange,creamTrim,2,true);
      d.door(-55.144,74,iron,'fan');d.high(-55.14);
      d.door(-53.314,76,navy,'fan');d.high(-53.309);
      d.bay(-50.624,3.029,navy,.471,brick,1);d.high(-50.618,2.218,2);
      d.gable(-50.453,3.621,10.898,6.894,brick,navy,1,true);
      d.side(-95.119,-98.192,-103.538,-108.143,-111.847);d.rear(-57.313,1.049,true);d.rear(-52.417,1.443);d.rear(-50.224,1.091,true);
      d.stack(-98.474,-54.733,11.678);d.skylight(-110.039,-50.956);
      return;
    case 137973:
      d.finish(section(blue,-91.123,7.317,-97.627,10.974,-100.844,10.971,-106.189,7.474),brick,timber,cream);
      d.bay(-70.298,3.651,creamTrim,.497);d.gable(-70.271,4.105,11.137,6.673,brick,creamTrim,2,true);
      d.door(-67.631,70,timber,'fret');d.high(-67.628,1.247);
      d.door(-65.927,72,oxblood,'fret');d.high(-65.896,1.13);
      d.sash(-63.881,1.191);d.sash(-62.207,1.165);d.high(-63.026,2.537,2);
      d.gable(-62.901,3.866,11.024,6.889,russet,ivory,2,true);
      d.side(-94.466,-97.925,-101.441,-105.386);d.rear(-69.933,1.279,true);d.rear(-63.825,1.159,true);
      d.skylight(-99.063,-66.919);d.fan(-106.427,-70.45);
      return;
    case 137946:
      d.finish(section(pale,-91.027,7.21,-97.102,10.446,-102.877,7.215,-111.889,6.93),pressed,ivory,buff);
      d.bay(-81.919,3.385,ivory,.424);d.gable(-82.117,3.678,10.598,6.868,pressed,ivory,1,true,slate);
      d.door(-79.433,66,bottle,'hood');d.high(-79.397,1.088);
      d.door(-77.82,68,navy,'hood');d.high(-77.829);
      d.bay(-75.409,3.062,navy,.465,orange);d.gable(-75.227,3.741,10.64,6.712,orange,navy,2);
      d.side(-95.236,-99.605,-104.687,-109.278);d.rear(-81.054,1.111,true);d.rear(-75.744,1.124,true);
      d.stack(-97.374,-78.684,11.297);d.fan(-106.397,-76.166);
      return;
    case 138988:
      d.finish(section(pale,-91.161,7.253,-96.918,10.496,-101.452,9.307,-104.874,7.098,-115.793,6.678,-116.023,3.548),brick,navy,cream);
      d.bay(-93.908,2.791,creamTrim,.447,brick);d.gable(-94.025,3.311,10.816,6.201,brick,creamTrim);
      d.door(-91.782,62,iron,'fan',1.046);d.high(-91.729);
      d.door(-90.246,64,bottle,'hood',1.012);d.high(-90.273,1.104);
      d.bay(-88.021,2.695,navy,.418,pressed);d.gable(-88.146,3.261,10.684,6.362,pressed,navy);
      d.side(-96.567,-100.338,-106.527,-109.481,-113.67,-119.433);d.rear(-93.984,1.182,true);d.rear(-88.35,1.464,true);
      d.skylight(-110.243,-94.487);d.fan(-111.075,-88.691);d.stack(-97.729,-90.559,11.222);
      return;
    case 138989:
      d.finish(section(grey,-93.021,7.518,-98.825,10.391,-103.181,8.01,-108.972,6.745,-113.148,6.571),buff,timber,pressed);
      d.bay(-101.392,2.417,timber,.367,buff);d.door(-98.499,60,navy,'fan',1.176);d.high(-98.469,1.281);
      d.gable(-101.069,3.089,10.593,6.113,buff,timber,1,true);
      d.side(-96.693,-100.917,-106.131,-110.153);d.rear(-99.659,1.107,true);d.fan(-108.776,-100.994);
      return;
    case 138174:
      d.finish(section(tile,-91.537,7.997,-95.768,10.891,-105.843,10.845,-108.733,8.047,-113.498,6.993),pressed,ivory,brick);
      d.sash(-106.533,1.913,navy,2);d.high(-106.549,1.927,2);d.door(-104.396,58,iron,'recess');d.high(-104.413,1.118);
      d.gable(-106.031,3.552,10.973,4.667,pressed,navy,1,false,blue);
      d.side(-95.465,-99.229,-103.107,-108.896);d.rear(-106.481,1.047,true);d.rear(-104.473,1.204);
      d.stack(-103.117,-107.364,11.834);d.skylight(-100.339,-105.931);
      return;
    case 138218:
      d.finish(section(slate,-91.689,7.313,-96.327,10.719,-101.738,9.663,-105.936,7.31,-110.844,6.626),brick,bottle,cream);
      d.door(-114.237,56,bottle,'fret',1.243);d.high(-114.259);
      d.bay(-111.611,2.814,ivory,.417);d.gable(-111.702,3.673,10.868,5.138,brick,ivory,1,true);
      d.side(-95.127,-99.225,-103.577,-108.522);d.rear(-113.521,1.174,true);d.fan(-108.814,-112.031);
      return;
    case 137880:
      d.finish(section(rubber,-91.135,9.865,-93.869,11.336,-106.809,11.372,-112.294,9.014),russet,ivory,cream);
      d.sash(-128.36,2.658,ivory,3);d.high(-128.354,2.141,2);d.door(-125.73,52,timber,'porch',1.231);d.high(-125.69);
      d.door(-123.265,54,navy,'fan',1.169);d.high(-123.307);d.sash(-120.725,1.134);d.sash(-119.023,1.134);
      d.high(-120.73,1.169);d.high(-119.019,1.169);
      for(const y of [-128.363,-125.739,-123.271,-120.727,-119.041])d.high(y,1.065,1,ivory,7.554,1.599);
      d.side(-94.37,-98.443,-101.877,-105.387,-109.143);d.rear(-127.729,1.116,true);d.rear(-120.33,1.281,true);
      d.skylight(-101.496,-126.146);d.fan(-98.55,-122.32);d.stack(-104.767,-124.539,12.183);
      return;
    case 137864: // 48 and 50, two contrasting roof fields and deep lane wing.
      d.finish(section(grey,-91.211,7.811,-98.753,11.246,-104.159,9.641,-105.046,7.489,-116.84,6.603,-117.09,3.491),brick,ivory,buff);
      d.bay(-142.756,3.352,timber,.519,russet);d.gable(-142.813,3.98,11.424,7.814,russet,timber,2,true,slate);
      d.door(-139.92,48,oxblood,'fan',1.19);d.high(-139.938,1.178);
      d.door(-137.823,50,iron,'porch',1.204);d.high(-137.831,1.187);
      d.bay(-135.039,3.28,creamTrim,.493,brick);d.gable(-135.195,3.854,11.303,7.732,brick,creamTrim,1,true,pale);
      d.side(-95.471,-99.537,-103.683,-108.311,-113.496,-118.621);
      d.rear(-141.376,1.08,true);d.rear(-135.568,1.218,true);
      d.stack(-98.703,-139.323,12.076);d.fan(-109.427,-139.837);
      return;
    case 137983:
      d.finish(section(blue,-92.084,6.923,-97.268,9.833,-102.614,6.657,-112.698,6.564),buff,timber,brick);
      d.door(-156.988,44,navy,'porch',1.261);d.high(-156.977);
      d.bay(-153.68,2.509,timber,.371,buff);d.gable(-153.688,3.364,10.038,5.778,buff,timber,1,true);
      d.bay(-150.598,2.515,ivory,.397,pressed);d.gable(-150.549,3.121,9.876,5.648,pressed,ivory);
      d.door(-147.949,46,bottle,'fret');d.high(-147.947);
      d.side(-96.667,-101.558,-105.651,-109.784);d.rear(-155.951,1.045,true);d.rear(-151.672,1.284);d.rear(-148.633,1.135,true);
      d.fan(-108.178,-148.612);
      return;
    case 137901:
      d.finish(section(slate,-92.94,6.773,-98.641,10.088,-104.744,7.117,-109.498,6.801,-109.771,3.212),pressed,ivory,buff);
      d.bay(-169.329,2.914,ivory,.39);d.gable(-169.295,3.901,10.178,6.218,pressed,ivory,1,true);
      d.door(-167.192,40,bottle,'recess',.973);d.high(-167.179,.918);
      d.door(-165.185,42,timber,'fan',1.21);d.high(-165.191);d.bay(-162.763,2.817,timber,.424,brick);
      d.gable(-162.845,3.541,10.282,6.147,brick,timber);
      d.side(-96.677,-99.526,-104.922,-110.614,-116.773);d.rear(-169.811,1.114,true);d.rear(-163.48,1.193,true);
      d.fan(-107.417,-166.212);
      return;
    case 137674: // Narrow north return of the kitchen behind 42.
      d.finish(section(rubber,-100.84,6.847,-106.754,6.829),pressed,creamTrim);
      d.side(-102.385,-104.766);d.rear(-159.641,.786);d.fan(-105.671,-159.538);
      return;
  }
}
