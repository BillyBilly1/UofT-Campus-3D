// East side of Major, looking east. Y decreases from left to right.
// Folds are marked with absolute X and roof Z pairs, in metres.
import {line,turn,V,quad} from '../robarts/sussex-detail.js';
import {iron,ivory,stone} from '../robarts/huron-detail.js';
import {grey,pilaster} from '../quad/west/fabric.js';
import {linedGable} from '../quad/west/george-houses.js';
import {section,tile,pale,blue,slate,rubber,white} from './major-section.js';
import {brick,pressed,russet,orange,buff,soot,wine,offwhite,cream,greyWash,timber,creamTrim,navy,bottle,oxblood} from './major-detail.js';

export function east(d){
  switch(d.p.id){
    case 138016: // 185 and 183, opposing valleys at the two ends.
      d.finish(section(grey,-71,7.37,-66.24,10.15,-61.25,10.15,-56.52,7.71,-50.72,7.13),pressed,ivory,buff);
      d.band=3.618;
      d.bay(267.418,2.978,ivory,.351);d.gable(267.344,3.131,10.413,5.49,pressed,ivory,1,true);
      d.door(265.076,185,navy,'fan');d.high(265.098);
      d.door(263.445,183,bottle,'porch');d.high(263.37);
      d.bay(261.225,2.63,timber,.281,russet);
      d.gable(261.317,3.453,10.31,5.19,russet,timber,1,true);
      d.side(-68.9,-65.2,-61.31,-55.43);d.rear(267.43,1.057,true);d.rear(262.54,1.415);d.stack(-61.8,266.811,10.832);
      return;
    case 138117: // 181A and 181, one dark and one brown field.
      d.finish(section(tile,-69.318,6.532,-63.45,8.891,-60.68,8.521,-56.48,6.369),buff,navy,pressed);
      d.face(250.39,256.68,pressed);d.door(255.312,'181A',navy,'porch',1.18);
      d.sash(252.524,2.407,navy,3);d.high(255.351,1.122);d.high(252.455,2.277,2);
      d.door(245.433,181,timber,'hood');d.bay(248.381,3.113,ivory,.414,buff,1);
      d.high(245.515,1.18);d.high(247.524,1.262);d.high(249.121,1.135);
      d.basement(252.44,1.694);d.side(-66.21,-61.71);d.rear(254.521,1.628);
      d.rear(251.559,1.012,true);d.rear(247.678,1.17);d.rear(245.61,1.069,true);
      d.stack(-63.61,250.631,9.673,buff);
      return;
    case 138256: // 177. The city cap cuts straight through the attic.
      d.finish(section(slate,-71.498,6.325,-69.373,7.219,-65.86,9.82,-61.051,8.219,-60.39,6.68,-53.57,6.482),brick,ivory,cream);
      d.door(152.263,177,oxblood,'fan',1.146);d.high(152.255,1.19,1,ivory,4.131,1.817);
      d.bay(154.489,2.489,creamTrim,.359);d.gable(154.642,3.319,9.862,5.961,brick,creamTrim,1,true);
      d.sash(156.171,.611,ivory);d.side(-66.82,-63.124,-57.203,-54.664);d.rear(155.422,1.113,true);d.rear(152.61,1.467);
      d.fan(-54.871,155.042);
      return;
    case 138964: // 175 and 173. South door is on the short inset.
      d.finish(section(blue,-71.673,7.259,-66.892,9.816,-63.65,9.764,-61.39,7.229,-60.98,6.885,-53.5,6.364),orange,timber,stone);
      d.bay(148.447,3.294,ivory,.392);d.gable(148.399,3.785,10.056,5.541,orange,ivory,2);
      d.door(145.602,175,bottle,'hood',.989);d.high(145.612);
      d.door(144.401,173,oxblood,'recess',.904);d.high(144.465,.866);
      d.bay(142.588,2.318,creamTrim,.402,russet);d.gable(142.64,3.13,9.943,5.119,russet,creamTrim,1,true);
      d.side(-69.3,-65.45,-59.348,-55.607);d.rear(149.224,1.079,true);d.rear(146.268,1.217);d.rear(142.791,1.201,true);
      d.stack(-65.71,145.31,10.66);d.skylight(-57.6,143.73);
      return;
    case 138961: // 171. West window sits on a line broken by survey joins.
      d.finish(section(grey,-69.603,7.115,-64.683,9.708,-60.07,6.957,-52.563,6.439),russet,creamTrim,buff);
      d.door(135.645,171,bottle,'fan');d.high(135.644,1.288);
      d.sash(137.213,.881);d.sash(138.704,1.098);d.high(137.244,.951);d.high(138.686,1.139);
      d.gable(138.142,3.584,9.935,5.024,russet,creamTrim,1,true);
      d.side(-66.29,-61.87,-55.44);d.rear(135.919,1.041,true);d.rear(138.422,1.315);d.fan(-56.13,136.794);
      return;
    case 138963: // Flat pair of rear membranes behind the two gables.
      d.finish(section(slate,-71.17,6.969,-66.584,9.687,-62.116,9.59,-61.83,7.672,-55.034,7.538),pressed,ivory,cream);
      d.bay(130.931,2.274,ivory,.286);d.gable(130.814,3.407,9.889,5.374,pressed,ivory,1,true);
      d.door(128.616,167,timber,'porch');d.high(128.643);
      d.door(132.653,169,navy,'recess',.79);
      d.sash(126.229,2.32,ivory,3);d.high(126.299,2.271,2);
      d.gable(126.323,3.819,9.888,5.286,pressed,navy,2);
      d.side(-68.22,-65.121,-59.43,-56.73);d.rear(131.323,1.034,true);d.rear(127.176,1.413);d.skylight(-58.154,131.235);d.fan(-57.56,125.765);
      return;
    case 137949: // 165, 163 and 161. Light membrane only at the north end.
      d.finish(section(grey,-70.438,6.833,-65.315,9.651,-61.504,9.486,-60.577,6.791,-53.745,6.63),brick,ivory,buff);
      d.face(120.695,123.81,greyWash);d.band=3.641;
      d.bay(122.173,2.802,creamTrim,.381,greyWash);d.gable(122.179,3.251,9.717,5.46,greyWash,creamTrim,1,true,white);
      d.door(120.036,165,iron,'recess',.966);d.high(120.053,.964);
      d.door(118.939,163,navy,'recess',.906);d.high(118.926,.919);
      d.bay(116.363,2.988,navy,.395);d.gable(116.434,3.42,9.742,5.152,brick,navy);
      d.door(113.325,161,bottle,'hood');d.high(113.33);d.sash(110.688,2.194,ivory,2);d.high(110.678,1.503,2);
      d.gable(110.913,3.952,9.589,5.232,brick,ivory,2,false,blue);
      d.side(-65.88,-63.112,-58.198);d.rear(122.319,1.067,true);d.rear(116.89,1.42);d.rear(111.029,1.128,true);
      d.fan(-57.5,119.06);d.skylight(-59.04,111.73);
      return;
    case 138966:
      d.finish(section(tile,-69.17,7.124,-67.578,9.488,-60.383,9.434,-59.86,6.912,-54.12,6.666),buff,timber,russet);
      d.door(103.368,159,oxblood,'fan',1.219);d.high(103.424,1.219);
      d.bay(106.274,3.203,timber,.419,buff,1);d.high(106.304,2.312,2);
      d.side(-66.113,-63.173,-57.064);d.rear(106.578,1.139,true);d.rear(103.67,1.482);d.stack(-64.439,103.094,10.334);
      return;
    case 138061:
      d.finish(section(slate,-70.183,6.862,-65.21,9.524,-60.861,6.956,-53.76,6.469),pressed,creamTrim,orange);
      d.bay(98.906,2.36,creamTrim,.373);d.gable(98.961,3.313,9.683,5.41,pressed,creamTrim,1,true);
      d.door(96.417,157,iron,'hood');d.high(96.398,1.238);
      d.door(94.559,155,bottle,'fan');d.high(94.557,1.129);
      d.bay(92.231,2.112,ivory,.354,brick);d.gable(92.318,3.147,9.805,5.099,brick,ivory,1,true);
      d.side(-66.653,-62.81,-58.358,-55.818);d.rear(92.74,1.277);d.rear(98.467,1.07,true);d.fan(-54.57,93.705);
      return;
    case 138083:
      d.finish(section(blue,-70.34,7.027,-65.086,10.153,-60.62,10.16,-58.554,7.451,-54.33,6.879),russet,ivory,buff);
      d.sash(87.751,1.841,ivory,2);d.high(87.747,1.839,2);
      d.door(85.51,153,oxblood,'fan',1.04);d.high(85.469,.941);
      d.door(83.804,151,bottle,'hood',1.054);d.high(83.823,1.075);
      d.bay(81.649,2.231,timber,.393,brick);
      d.gable(87.539,3.344,10.179,5.257,russet,ivory,1,true);d.gable(81.51,3.288,10.201,5.279,brick,timber);
      d.side(-68.461,-64.717,-61.543,-56.269);d.rear(88.018,1.048,true);d.rear(84.86,1.44);d.rear(81.664,1.162,true);
      d.stack(-63.263,85.579,11.121);d.skylight(-61.371,82.288);
      return;
    case 138066:
      d.finish(section(grey,-69.932,6.734,-65.656,9.426,-60.374,6.935,-52.282,5.715),orange,timber,cream);
      d.bay(77.138,2.878,creamTrim,.446,orange);d.gable(77.084,3.393,9.559,4.499,orange,creamTrim);
      d.door(74.738,149,iron,'fret',1.097);d.high(74.721);
      d.door(73.031,147,navy,'porch',1.052);d.high(73.047);
      d.bay(70.731,2.969,timber,.397,russet);d.gable(70.741,3.624,9.653,4.698,russet,timber,2);
      d.side(-66.878,-62.355,-55.287);d.rear(76.57,1.16,true);d.rear(71.59,1.231,true);d.fan(-57.11,71.31);
      return;
    case 138275:
      d.finish(section(pale,-68.28,6.832,-65.843,8.364,-57.601,8.277,-57.31,6.763,-51.09,6.635),offwhite,iron,buff);
      d.door(67.362,145,navy,'recess',1.299);
      d.sash(65.087,1.783,navy,2);d.high(65.061,1.821,2);d.high(67.358,1.371);
      d.sash(63.496,.538,iron);d.side(-64.382,-61.173,-54.688);d.rear(65.59,1.29,true);d.fan(-59.27,65.367);
      return;
    case 138045:
      d.finish(section(tile,-71.162,6.744,-66.379,9.293,-61.683,6.829,-57.798,6.284,-57.622,3.763),brick,ivory,pressed);
      d.door(60.637,143,timber,'hood');d.high(60.671,1.083);d.sash(58.215,2.243,timber,2);d.high(58.17,1.89,2);
      d.sash(55.845,1.842,ivory,2);d.high(55.875,1.1);d.door(53.507,141,bottle,'fan');d.high(53.547,1.166);
      d.basement(55.816,1.233);d.side(-68.824,-64.415,-59.194,-54.313);d.rear(59.614,1.23,true);d.rear(54.116,1.122,true);
      d.stack(-65.586,56.928,9.912);
      return;
    case 138108:
      d.finish(section(slate,-71.613,6.179,-66.677,9.446,-62.18,6.573,-57.671,6.404,-57.557,3.817),pressed,creamTrim,buff);
      d.sash(50.057,1.629,creamTrim,2);d.high(50.095,1.391,2,creamTrim,3.924,1.762);
      d.door(48.157,139,navy,'hood',1.057);d.door(46.766,137,iron,'hood',1.037);
      d.sash(44.775,1.671,bottle,2);d.high(44.774,1.361,2,bottle,3.914,1.774);
      d.gable(47.467,3.972,9.683,5.232,pressed,creamTrim,2,true);
      d.side(-68.638,-65.218,-60.538,-55.772);d.rear(49.132,1.082,true);d.rear(45.692,1.269);
      return;
    case 138123: // Harbord Village HCD III, fig. 5. A single low eaves line.
      d.finish(section(blue,-70.081,3.982,-65.732,7.219,-61.724,4.073,-61.512,6.277,-52.918,6.335),greyWash,creamTrim,cream);
      d.door(38.561,135,timber,'recess',1.194,2.874);d.door(36.864,133,bottle,'recess',1.19,2.874);
      d.sash(40.769,1.286,creamTrim,1,.886,2.318);d.sash(34.709,1.304,creamTrim,1,.886,2.318);
      d.gable(37.733,4.347,7.284,4.619,greyWash,creamTrim,1,true);
      d.side(-68.095,-64.364,-60.017,-55.225);d.rear(40.375,1.276,true);d.rear(35.935,1.213);
      d.up.push(()=>turn(-70.146,37.736,3,()=>{
        for(const x of [-1.743,0,1.747])pilaster(x,-.859,.127,3.152,.128,creamTrim);
        linedGable(0,-1.128,.164,3.124,4.073,3.973,slate,creamTrim);
        for(const k of [-1,1]){
          line(0,-1.132,4.031,k*1.971,-1.132,3.064,.081,creamTrim,5);
          for(let j=0;j<9;j++){
            const t=j*Math.PI/18;
            line(k*1.704*Math.cos(t),-.345,4.04+1.698*Math.sin(t),k*1.704*Math.cos(t+.175),-.345,4.04+1.698*Math.sin(t+.175),.056,creamTrim);
          }
        }
      }));
      return;
    case 138968: // Measured centre setback exceeds two metres.
      d.finish(section(tile,-71.159,7.092,-65.294,10.205,-60.529,7.226,-54.979,6.417),brick,ivory,buff);
      d.door(31.259,129,navy,'hood');d.high(31.224);
      d.sash(29.294,.892);d.high(29.249,.896);
      d.bay(26.617,2.546,creamTrim,.324);d.gable(26.31,3.367,10.278,5.348,brick,creamTrim,1,true);
      d.sash(24.552,1.047);d.high(24.571);d.sash(22.817,1.041);d.high(22.817);
      d.door(20.826,127,oxblood,'fan');d.high(20.829);d.bay(18.574,2.816,timber,.338,russet);
      d.side(-67.913,-63.367,-58.016);d.rear(28.913,1.382);d.rear(20.334,1.144,true);d.stack(-64.649,22.064,10.883);
      return;
    case 138233:
      d.finish(section(grey,-71.14,7.141,-65.077,10.28,-60.913,9.981,-58.403,6.819,-52.85,6.67),pressed,ivory,stone);
      d.bay(14.981,2.389,ivory,.362);d.door(12.881,125,navy,'hood',1.047);d.high(12.866,.954);
      d.gable(14.817,3.574,10.327,6.551,pressed,ivory,1,true);d.side(-66.321,-63.275,-56.993,-53.175);
      d.rear(14.877,1.117,true);d.fan(-54.221,14.372);
      return;
    case 138969:
      d.finish(section(slate,-71.314,7.103,-65.942,10.033,-60.23,10.431,-54.247,9.637),russet,creamTrim,buff);
      d.bay(8.345,2.812,ivory,.316,orange);d.gable(8.421,3.707,10.474,5.84,orange,ivory,1,true,white);
      d.door(6.127,123,iron,'fan');d.high(6.153);
      d.door(4.36,121,bottle,'hood');d.high(4.36);
      d.bay(2.037,3.1,bottle,.331);d.gable(2.11,3.828,10.382,5.928,russet,bottle,1,true);
      d.sash(-1.776,2.354,timber,2);d.high(-1.82,1.793,2,timber);
      d.door(-4.021,119,oxblood,'porch');d.high(-4.013);
      d.side(-67.876,-64.763,-61.417,-57.011);d.rear(8.472,1.302,true);d.rear(3.325,1.437);d.rear(-2.994,1.011,true);
      d.skylight(-59.411,2.671);d.fan(-56.349,8.046);d.stack(-63.612,-.345,11.023);
      return;
    default: south(d);
  }
}

function south(d){
  switch(d.p.id){
    case 138252:
      d.finish(section(slate,-71.79,6.836,-66.486,9.945,-61.71,6.814,-52.813,6.023),soot,creamTrim,brick);
      d.sash(-7.636,2.237,creamTrim,3);d.high(-7.628,1.686,2);d.basement(-7.627,1.447);
      d.door(-9.817,117,bottle,'fan',1.139);d.high(-9.792);
      d.side(-66.435,-61.941,-58.36,-54.189);d.rear(-8.433,1.184,true);d.stack(-66.891,-9.914,10.638);
      return;
    case 138254:
      d.finish(section(tile,-69.729,6.91,-65.358,9.528,-61.071,6.625,-53.431,6.023),brick,ivory,buff);
      d.door(-13.165,115,oxblood,'porch');d.high(-13.138,1.19);
      d.bay(-15.918,3.041,ivory,.489);d.gable(-15.977,3.898,9.677,4.823,brick,ivory,1,true);
      d.side(-67.268,-63.22,-57.882);d.rear(-13.798,1.144,true);d.rear(-16.039,1.238);d.fan(-56.239,-14.914);
      return;
    case 138300:
      d.finish(section(tile,-69.963,7.172,-65.244,9.783,-61.393,6.376,-54.018,6.283),pressed,timber,cream);
      d.bay(-19.943,2.715,timber,.394,pressed,1);d.high(-19.944,1.998,2);
      d.door(-22.623,113,bottle,'recess',1.21);d.high(-22.537,1.286);
      d.gable(-20.881,3.91,10.021,5.058,pressed,timber,2);
      d.side(-67.213,-62.881,-57.448,-55.024);d.rear(-21.227,1.201,true);d.stack(-65.314,-23.127,10.766);
      return;
    case 138272:
      d.finish(section(grey,-69.96,7.059,-65.717,9.957,-61.157,6.929,-54.616,6.087),orange,creamTrim,pressed);
      d.door(-25.562,111,iron,'hood');d.high(-25.627);
      d.sash(-27.531,1.236);d.sash(-29.151,1.141);d.high(-27.487,1.13);d.high(-29.145,1.095);
      d.gable(-28.285,3.527,9.966,4.766,orange,creamTrim,1,true);
      d.side(-66.514,-63.834,-56.457);d.rear(-26.024,1.075,true);d.rear(-28.248,1.276);d.fan(-57.821,-27.341);
      return;
    case 138975:
      d.finish(section(pale,-71.165,6.977,-65.939,9.839,-61.344,9.706,-60.994,7.012,-52.931,6.718),pressed,timber,cream);
      d.sash(-31.887,1.227);d.high(-31.917,1.034);
      d.sash(-33.441,.994);d.high(-33.454,.993);
      d.door(-35.102,109,bottle,'fret',1.081);d.high(-35.085,1.151);
      d.door(-36.741,107,iron,'porch',1.071);d.high(-36.715,1.064);
      d.bay(-38.823,2.217,ivory,.412,orange);
      d.gable(-32.765,3.512,9.986,5.382,pressed,timber,1,true);
      d.gable(-38.477,3.531,10.113,5.783,orange,ivory,1,true);
      d.side(-67.864,-63.137,-58.832,-54.207);d.rear(-33.688,1.17,true);d.rear(-38.46,1.114,true);d.skylight(-58.121,-37.167);
      return;
    case 138221: // 105 and 103, low eaves, north hip with a single south crossing
      d.finish(section(tile,-69.113,6.24,-64.941,9.566,-60.31,6.741,-54.224,6.246),russet,ivory,buff);
      d.sash(-45.69,1.741,ivory,2);d.high(-45.631,1.453,2,ivory,3.884,1.757);
      d.door(-47.634,105,timber,'hood',1.039);d.door(-49.188,103,bottle,'hood',1.019);
      d.bay(-51.128,2.276,bottle,.33,brick,1);d.high(-51.119,1.544,2,ivory,3.937,1.758);
      d.gable(-51.074,3.123,9.593,4.648,brick,bottle);
      d.side(-66.473,-63.393,-57.561);d.rear(-46.297,1.117,true);d.rear(-50.357,1.219);d.fan(-57.873,-48.241);
      return;
    case 138029:
      d.finish(section(slate,-69.859,6.464,-67.687,8.021,-61.167,7.267,-58.204,6.338,-54.205,6.033),buff,timber,brick);
      d.band=3.427;
      d.door(-54.038,101,navy,'fan',.994);d.sash(-55.961,1.565,navy,2);
      d.high(-55.095,2.536,2,navy,4.074,1.762);
      d.door(-57.842,99,bottle,'recess',1.138);d.sash(-59.913,1.602,bottle,2);
      d.high(-57.87,1.081);d.high(-59.87,1.186);
      d.sash(-61.965,1.786,ivory,2);d.high(-62.241,2.311,2,ivory,4.114,1.813);d.door(-63.886,97,timber,'recess',1.025);
      d.side(-65.516,-59.214);d.rear(-54.866,1.177,true);d.rear(-59.24,1.113,true);d.rear(-63.467,1.247);
      d.fan(-57.687,-60.599);d.stack(-64.312,-56.938,8.871);
      return;
    case 137968: // The white roof near the north end of Ulster is flat.
      d.finish(section(white,-70.832,8.627,-68.414,9.153,-65.619,9.133,-65.343,8.325,-48.719,8.258),greyWash,navy,stone);
      d.sash(-66.63,1.998,navy,2);d.high(-66.584,1.921,2);
      d.door(-69.014,95,bottle,'porch');d.door(-70.948,93,navy,'porch');d.high(-69.868,2.192,2);
      d.sash(-73.761,2.443,navy,3);d.high(-73.691,2.357,3);
      d.side(-65.591,-61.513,-56.46,-51.639);d.rear(-66.678,1.144,true);d.rear(-70.14,1.486);d.rear(-73.913,1.261,true);
      d.fan(-52.592,-71.137);d.skylight(-55.89,-68.472);
      return;
    case 138243:
      d.finish(section(tile,-69.12,6.676,-65.32,8.756,-61.628,8.741,-59.164,6.349,-54.3,6.028),buff,timber,russet);
      d.door(-81.303,91,iron,'fan',1.261);d.high(-81.271);
      d.sash(-77.65,1.167);d.sash(-79.31,1.232);d.high(-78.454,2.398,2);
      d.side(-66.218,-62.854,-58.91,-55.683);d.rear(-80.672,1.12,true);d.rear(-77.983,1.36);
      d.stack(-63.737,-81.817,9.569);
      return;
    case 137823: // Alternating brown and grey fields. Solar array over 87.
      d.finish(section(grey,-69.609,6.717,-64.322,9.91,-60.416,6.761,-53.824,6.166,-53.552,3.673,-45.424,3.473),pressed,creamTrim,buff);
      d.face(-107.204,-103.849,offwhite);d.face(-100.294,-94.989,russet);
      d.bay(-88.079,2.583,ivory,.328,offwhite);d.gable(-88.082,3.307,9.958,6.119,offwhite,ivory,1,false,pale);
      d.door(-90.573,89,bottle,'porch');d.high(-90.615,1.158);
      d.door(-92.421,87,iron,'hood');d.high(-92.412);
      d.sash(-94.75,2.145,navy,2);d.high(-94.721,2.073,2,navy);
      d.door(-96.993,85,navy,'fan');d.high(-96.968);
      d.sash(-99.406,2.134,ivory,3);d.high(-99.493,1.866,2);
      d.door(-101.585,83,bottle,'hood');d.high(-101.572);
      d.bay(-103.612,2.311,timber,.323,russet);d.gable(-103.423,3.358,10.131,5.817,russet,timber,1,false,tile);
      d.bay(-105.937,2.151,ivory,.286,greyWash);d.gable(-106.281,3.122,9.977,5.811,greyWash,ivory);
      d.door(-107.571,81,iron,'recess',.819);d.high(-107.571,.799);
      d.door(-110.912,79,timber,'fan');d.high(-110.923);
      d.sash(-113.318,2.341,creamTrim,3);d.basement(-113.264,1.623);d.high(-113.273,2.124,2);
      d.side(-66.628,-63.395,-57.624,-54.012,-47.674);
      for(const y of [-87.022,-91.512,-96.71,-103.17,-107.631,-113.609])d.rear(y,1.109,true);
      d.fan(-57.322,-87.94);d.skylight(-58.739,-106.134);
      d.up.push(()=>{
        // Split bank on west slope visible at Y -92 and -94.
        for(const y of [-92.054,-94.128])for(let j=0;j<4;j++){
          const x=-68.725+j*.994,z=6.717+(x+69.609)*.604;
          const a=new V(x,y-.846,z+.107),b=new V(x+.95,y-.846,z+.68);
          const v=new V(0,1.693,0);
          quad(a,b,b.add(v),a.add(v),navy);
          for(const k of [.315,.624])line(x+k,y-.846,z+.111+k*.604,x+k,y+.847,z+.111+k*.604,.011,iron,4);
        }
      });
      return;
    case 138973:
      d.finish(section(blue,-70.453,7.291,-64.199,10.23,-58.382,9.849,-54.307,7.141),brick,navy,buff);
      d.door(-117.937,77,navy,'fan');d.high(-117.933,1.19);d.bay(-120.68,2.869,creamTrim,.39);
      d.gable(-120.518,3.735,10.291,6.718,brick,creamTrim,1,true);
      d.side(-67.125,-63.917,-60.135,-55.528);d.rear(-117.588,1.297,true);d.rear(-120.723,1.547);d.stack(-63.615,-118.44,11.057);
      return;
    case 138977:
      d.finish(section(tile,-70.823,6.791,-65.356,9.321,-60.974,7.103,-59.381,6.58,-51.39,5.715),pressed,timber,orange);
      d.sash(-124.854,1.743,navy,2);d.high(-124.846,1.723,2);d.door(-126.769,75,navy,'porch');d.high(-126.844);
      d.door(-128.747,73,timber,'porch');d.high(-128.778);d.sash(-131.02,2.096,ivory,3);d.high(-130.937,1.761,2);
      d.bay(-134.481,2.271,ivory,.287);d.gable(-134.778,3.067,9.559,5.277,brick,ivory);
      d.door(-136.413,71,iron,'recess',.961);d.high(-136.429,.958);
      d.side(-67.402,-63.147,-58.102,-54.379);d.rear(-125.967,1.201,true);d.rear(-131.448,1.248);d.rear(-135.324,1.264,true);
      d.fan(-57.383,-127.463);
      return;
    case 138976: // Narrow band of green roof over 69, high central ridge.
      d.finish(section(slate,-70.619,7.769,-65.127,11.256,-60.491,11.288,-57.823,8.09,-57.598,6.878,-50.72,6.493),russet,creamTrim,brick);
      d.door(-139.154,69,bottle,'fan',1.18);d.high(-139.106,1.16);
      d.bay(-141.178,2.527,bottle,.384,orange,1);d.high(-141.327,1.821,2,bottle);
      d.sash(-145.079,2.407,navy,3);d.high(-145.071,2.09,2,navy);
      d.door(-148.164,67,oxblood,'porch');d.high(-148.163);d.gable(-147.06,3.855,11.118,6.238,russet,navy);
      d.bay(-151.041,2.795,creamTrim,.534,brick);d.gable(-151.125,3.79,11.38,6.26,brick,creamTrim,1,true);
      d.door(-153.593,65,bottle,'fan');d.high(-153.649);
      d.door(-155.874,63,timber,'porch');d.high(-155.881,1.14);
      d.bay(-158.763,3.237,ivory,.558,pressed);d.gable(-158.811,3.978,11.298,6.289,pressed,ivory,2,true);
      d.side(-67.192,-63.44,-58.222,-54.379);d.rear(-140.913,1.151,true);d.rear(-146.772,1.107,true);
      d.rear(-151.014,1.312);d.rear(-158.653,1.222,true);d.skylight(-61.178,-157.331);d.stack(-63.895,-150.473,12.173);
      return;
    case 137814:
      longRow(d);return;
    case 138992:
      d.finish(section(rubber,-70.293,7.68,-67.017,10.109,-55.918,9.944,-51.18,9.071),greyWash,iron,cream);
      d.door(-235.422,'35A',navy,'hood',1.115);d.high(-235.386,1.13);
      d.bay(-237.949,3.03,creamTrim,.373,greyWash,1);d.high(-237.929,2.182,2);
      d.door(-242.927,35,bottle,'recess');d.high(-242.878);
      d.sash(-240.703,2.133,bottle,2);d.high(-240.72,1.376);
      d.side(-68.525,-65.015,-62.37,-57.344,-53.778);d.rear(-237.259,1.477);d.rear(-242.411,1.13,true);
      d.skylight(-63.038,-237.321);d.fan(-59.373,-242.635);
      return;
    case 138998:
      d.finish(section(blue,-70.34,7.819,-64.639,11.149,-60.535,11.097,-57.448,9.603,-51.122,9.103),brick,ivory,buff);
      d.door(-245.519,33,navy,'hood');d.high(-245.478,1.059);d.bay(-248.286,2.298,ivory,.391);
      d.gable(-247.639,3.799,11.446,5.881,brick,ivory,2,true);
      d.bay(-250.856,2.137,timber,.482,russet);d.gable(-251.297,3.52,11.231,5.733,russet,timber,1,true);
      d.door(-253.381,31,timber,'fan',1.027);d.high(-253.389,1.075);
      d.side(-67.093,-63.335,-59.413,-55.721);d.rear(-247.542,1.218,true);d.rear(-251.891,1.261);
      d.stack(-62.654,-249.742,12.215);
      return;
    case 139001:
      d.finish(section(tile,-69.589,7.41,-64.87,10.083,-60.31,10.091,-55.493,8.162,-50.961,7.469,-50.733,3.449),pressed,creamTrim,orange);
      d.bay(-256.036,2.727,creamTrim,.329,pressed);d.gable(-256.022,3.329,10.392,5.778,pressed,ivory,1,true,white);
      d.door(-258.433,29,iron,'porch',1.093);d.high(-258.375,1.128);
      d.door(-260.343,27,bottle,'hood');d.high(-260.382);d.sash(-263.102,2.53,ivory,3);d.high(-263.11,2.303,2);
      d.door(-266.259,25,navy,'fan');d.high(-266.259);d.bay(-268.614,2.761,navy,.474);
      d.gable(-267.19,3.713,10.121,5.63,pressed,navy);
      d.sash(-271.768,2.45,creamTrim,2);d.high(-271.738,2.105,2);d.door(-273.964,23,iron,'hood');d.high(-273.996);
      d.door(-276.856,21,bottle,'recess',.996);d.high(-276.915,1.073);
      d.sash(-279.818,2.31,timber,2);d.high(-279.812,1.738,2);
      d.door(-283.068,19,timber,'recess',.996);d.high(-283.061,.931);
      d.sash(-281.971,.548);d.sash(-284.184,.598);
      d.side(-64.713,-60.781,-55.314,-52.683,-46.073);
      for(const y of [-256.457,-262.461,-267.44,-272.819,-278.19,-282.878])d.rear(y,1.141,true);
      d.skylight(-61.093,-281.528);d.fan(-63.621,-267.326);d.stack(-62.771,-261.113,10.978,brick);
      return;
    default:return false;
  }
}

function longRow(d){
  d.finish(section(slate,-69.696,7.931,-64.668,11.364,-60.362,11.451,-56.999,8.861,-52.93,7.918,-52.715,6.246,-48.087,6.197,-47.941,3.335),brick,ivory,buff);
  d.face(-169.71,-163.72,pressed);d.face(-178.56,-169.71,greyWash);
  d.face(-189.3,-178.561,russet);d.face(-196.258,-191.381,offwhite);
  d.face(-208.421,-201.104,pressed);d.face(-220.514,-218.316,cream);
  d.sash(-165.764,2.256,ivory,3);d.basement(-165.792,1.57);d.high(-165.753,1.973,2);
  d.door(-167.494,61,navy,'hood',.996);d.high(-167.495,.914);
  d.door(-169.028,59,iron,'fan',.986);d.high(-169.016,.943);
  d.sash(-171.767,1.978,iron,2);d.high(-171.765,1.281,1,iron);d.gable(-171.575,3.409,11.409,6.061,greyWash,iron);
  d.bay(-174.404,2.637,timber,.377,brick);d.gable(-174.304,3.159,11.552,5.876,brick,timber,1,true);
  d.door(-177.386,57,bottle,'hood');d.high(-177.322,1.308);
  d.door(-179.281,55,oxblood,'recess',.981);d.high(-179.271,.891);
  d.bay(-181.785,2.84,ivory,.428,russet);d.gable(-181.846,3.388,11.599,6.128,russet,ivory,1,true);
  d.bay(-185.683,3.177,navy,.441,pressed);d.gable(-185.779,3.982,11.512,5.927,pressed,navy,2);
  d.door(-188.138,53,iron,'porch');d.high(-188.191);
  d.door(-190.262,51,navy,'fan',1.126);d.high(-190.285,1.201);
  d.sash(-193.335,2.924,navy,3);d.high(-193.351,2.61,3,navy);
  d.gable(-193.431,4.027,11.448,6.485,offwhite,navy,2,false,pale);
  d.door(-196.991,49,oxblood,'recess',.931);d.high(-196.975,.891);
  d.sash(-199.294,2.229,ivory,2);d.high(-199.266,1.765,2);
  d.bay(-202.751,2.865,ivory,.479,pressed);d.gable(-202.743,3.504,11.567,5.899,pressed,ivory,1,true);
  d.door(-205.403,47,timber,'hood');d.high(-205.473,1.165);
  d.sash(-207.242,1.227,timber,1);d.high(-207.241,1.284);
  d.door(-210.041,43,bottle,'fret',1.169);d.high(-210.054);
  d.bay(-213.044,2.717,ivory,.482);d.gable(-213.126,3.55,11.648,5.87,brick,ivory,1,true);
  d.sash(-216.013,2.119,ivory,3);d.high(-216.047,1.956,2);
  d.gable(-216.188,3.217,11.45,5.763,pressed,timber);
  d.door(-219.422,41,iron,'fan',1.192);d.high(-219.446);
  d.door(-221.548,39,oxblood,'hood');d.high(-221.574);
  d.bay(-223.31,2.045,timber,.321,brick);d.gable(-223.369,3.154,11.266,5.633,brick,timber,1);
  d.sash(-226.424,1.871,ivory,2);d.high(-226.522,1.717,2);
  d.door(-228.478,'37A',iron,'recess');d.high(-228.441);
  d.door(-230.183,37,bottle,'recess');d.high(-230.128);
  d.sash(-232.121,1.609,bottle,2);d.high(-232.131,1.612,2,bottle);
  d.side(-67.513,-64.647,-61.29,-56.942,-54.226,-48.239);
  for(const y of [-166.51,-171.255,-174.428,-181.723,-186.53,-192.302,-198.177,-203.644,-210.134,-215.61,-221.934,-228.55])d.rear(y,1.086,true);
  d.stack(-63.371,-173.315,12.314);d.stack(-60.787,-201.128,12.026,pressed);
  d.skylight(-63.868,-192.92);d.skylight(-63.897,-194.728);d.skylight(-61.956,-215.711);d.skylight(-61.956,-217.229);
  d.fan(-57.37,-224.86);d.fan(-59.474,-184.775);
}
