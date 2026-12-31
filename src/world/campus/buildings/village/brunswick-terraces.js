// Survey-indexed elevations and roof drawings. Widths are in metres.
// Groupings follow party walls, not the number of mailing addresses.
// street/lane arguments are original City edge numbers. Dormers and
// chimneys are stationed from the same vertices. See brunswick.md.
import {
 red,rose,rust,brown,clay,gold,buff,oatmeal,white,grey,soot,liver,
 slate,lead,pewter,cedar,oxide,tin,pitch,graphite,ivory,wine,pine,ebony
} from './brunswick-masonry.js';
export const harbord=new Map();
function lot(id,skin,frame,roof,...floors){
  const p={skin,frame,roof,floors,windows:{},colour:{},drain:new Set(),street:new Set(),gables:[],stacks:[],lights:[]};
  harbord.set(id,p);
  const layout=(object,front)=>{
    for(const [key,value] of Object.entries(object)){
      p.windows[key]=value;
      if(front)p.street.add(+key);
    }
  };
  return {
    ridge(side,drop,run,rise,back){p.pitch=[side,drop,run,rise,back];return this;},
    deck(){p.pitch=['east',0,1,0,2];return this;},
    street(o){layout(o,true);return this;},
    yard(o){layout(o,false);return this;},
    paint(colour,...edges){for(const k of edges)p.colour[k]=colour;return this;},
    pipe(...indices){for(const k of indices)p.drain.add(k);return this;},
    gable(...args){p.gables.push(args);return this;},
    stack(...args){p.stacks.push(args);return this;},
    light(...args){p.lights.push(args);return this;},
  };
}
// Borden, east side between College and Ulster. The double bay at
// 75/77 is already split in the survey. Keep the corner slice open.
lot(137895,red,ivory,lead,3.66).ridge('west',1.31,4.91,2.18,9.31)
 .street({18:'WD/rs',19:'A/r',0:'DB/sW'}).pipe(0,18).gable(18,1.34,2.98,2.13).gable(0,3.62,3.14,2.29)
 .yard({3:'--n/n--',5:'s/n',8:'dW/ns',10:'Ws/ss',11:'-n/s-',13:'n---/--n-'}).stack(18,3.87,6.33);
lot(138206,rust,pine,cedar,3.83).ridge('west',2.04,4.18,3.11,8.77)
 .street({9:'BT/Wr',0:'D/s'}).pipe(9).gable(9,1.66,3.46,3.028)
 .yard({1:'-n-/--n',3:'s-d/s-n',5:'dW/ss',6:'s/n',8:'--n/---n'}).stack(9,4.57,4.27);
lot(138188,rose,wine,slate,3.54).ridge('west',1.69,5.1,2.84,9.15)
 .street({13:'Wr/Ws',0:'A/n'}).pipe(13).gable(13,1.59,3.48,2.716)
 .yard({1:'n--/-n-',3:'n-/s-',5:'dW/W',8:'n/-',12:'-s-/-sn'}).light(13,2.72,11.52,1.38,.737);
lot(139022,gold,ivory,pewter,3.415).ridge('west',1.26,5.5,2.12,10.2)
 .street({15:'T/W',17:'DA/rr',20:'B/B',1:'s/n'}).pipe(15).gable(15,1.72,3.31,2.071).gable(20,1.53,3.03,2.037)
 .yard({2:'n---/--n',4:'s-/s-',6:'Wd/ss',8:'d/n',12:'n/s',14:'--n-/nn--'}).stack(17,.56,4.66);
lot(139020,rose,pine,slate,3.358).ridge('west',1.46,4.66,2.72,8.91)
 .street({21:'BDDW/WrrW'}).paint(red,2,3,4,6).gable(21,1.59,3.27,2.611).gable(21,7.93,3.022,2.378)
 .yard({3:'n-/-n',6:'s/n',11:'dW/W',12:'-n/n-',13:'n/-'}).pipe(21).stack(21,4.51,6.11);
lot(139015,brown,ebony,pitch,3.611).ridge('west',1.268,5.36,2.45,9.86)
 .street({22:'WA/Wr',24:'DTBD/rWWr'}).paint(clay,22,23).pipe(22,24)
 .gable(22,1.296,2.714,2.31).gable(24,3.179,2.927,2.237).gable(24,6.7,2.91,2.12)
 .yard({2:'--n/n--',4:'n-s/-ss',10:'Wd/W',11:'-n/s-',13:'s/n',16:'dW/ss',18:'s-d/n-s',20:'n--/-n-'}).stack(24,4.68,4.236);
lot(137902,red,ivory,lead,3.753).ridge('west',1.536,4.98,2.639,10.36)
 .street({0:'DWWDWBd/rWWrrWs'}).pipe(0).gable(0,3.29,2.63,2.42).gable(0,6.23,2.576,2.51).gable(0,11.15,2.99,2.542)
 .yard({1:'--n---/----n-',2:'dW/sW',4:'s/n',7:'s/s',9:'n/s',15:'s/n',17:'n--/--n'}).stack(0,9.17,4.032).stack(0,4.36,7.74);
// Borden above Ulster and the detached building on the opposite corner.
lot(139066,clay,wine,pewter,3.661).ridge('east',1.892,5.622,2.822,11.61)
 .street({0:'d-s-r/-n-ss',1:'BDDW/WssT'}).paint(rust,1,2).pipe(1).gable(1,1.91,3.1,2.71).gable(1,9.46,3.39,2.497)
 .yard({2:'--n-/n--s',5:'n/n',8:'d/n',9:'Ws/W'}).stack(1,5.721,4.669);
lot(138180,red,ebony,pewter,3.422).ridge('west',1.426,4.39,2.388,9.47)
 .street({0:'WADW/srrs'}).pipe(0).gable(0,1.262,2.616,2.36).gable(0,6.79,2.602,2.346)
 .yard({1:'--n/n--',4:'s/s',8:'dW/ss',9:'n-/ns',11:'n-s/snn'}).stack(0,3.967,4.339);
lot(138319,buff,ivory,cedar,3.813).ridge('west',1.72,4.84,2.538,10.49)
 .street({3:'BD/Wr'}).pipe(3).gable(3,1.402,2.995,2.469)
 .yard({2:'d--/n--',4:'--n/--s',6:'Wd/ss',8:'s/n',10:'n-/n-'}).light(3,1.63,12.58,1.31,1.031);
lot(139082,red,ivory,slate,3.583).ridge('west',.793,4.912,1.984,9.32)
 .street({14:'T/W',15:'sD/sr'}).pipe(14).gable(14,1.699,3.238,1.942)
 .yard({1:'s--/--n',7:'d-s/W-',8:'Wd/W',9:'n-/-s',13:'-n-/--n'}).stack(15,2.33,5.111);
lot(138149,rust,pine,pitch,3.962).ridge('west',1.591,5.11,2.687,10.684)
 .street({2:'DBBD/rWWr'}).pipe(2).gable(2,3.3,3.137,2.569).gable(2,7.121,3.033,2.544)
 .yard({1:'-n--/--s-',3:'--s/-n-',5:'-s/n',6:'WddW/WssW',7:'s/n'}).stack(2,5.11,6.33);
lot(137862,gold,ebony,graphite,3.46).ridge('west',1.5,4.23,2.244,8.58)
 .street({21:'D/r',23:'T/W',0:'WDA/ssr',2:'W/r',4:'dW/sr'}).paint(red,0,21,23,19,20)
 .pipe(0,2).gable(23,1.54,2.774,2.146).gable(0,1.29,2.684,1.974).gable(2,1.68,2.8,2.132).gable(4,1.623,2.572,2.17)
 .yard({7:'--n-/n---',8:'s/n',9:'dW/W',12:'s/n',16:'Wd/sW',17:'ns/-n',18:'n--/--n'}).stack(23,2.87,4.51).stack(2,2.73,5.411);
// Odd numbers face north on Ulster. The long wing at no. 63 turns west.
lot(138292,liver,ivory,slate,3.856,7.135).ridge('north',1.029,4.886,2.04,8.38)
 .street({4:'BrD/WsP/sWs',3:'s--r-s/s--ss-/-n---s'}).pipe(4).gable(4,1.89,3.224,2.028)
 .yard({0:'n/s/n',1:'Wd/W/W',5:'s/n/n',6:'-d/ss/nn'}).stack(4,5.152,4.219);
lot(137874,red,ivory,cedar,3.612).ridge('north',1.798,4.753,2.796,9.22)
 .street({0:'s---r/-n--s',1:'BD/Wr',3:'WA/sr',5:'D/n',7:'Ts/Ws'}).paint(clay,1).paint(grey,7,8)
 .pipe(1,7).gable(1,1.661,3.03,2.62).gable(3,1.5,2.777,2.521).gable(7,1.88,3.024,2.719)
 .yard({8:'--n-/n---',9:'dW/Ws',11:'Wd/W',12:'s/W',14:'d/n'}).stack(3,4.155,5.76);
lot(137882,rust,pine,oxide,3.43).ridge('north',1.337,4.416,2.441,9.65)
 .street({11:'DW/Wn',13:'TD/Wr',1:'BAsW/WrrW'}).paint(grey,11,13).pipe(11,1)
 .gable(11,2.124,2.659,2.286).gable(13,1.103,2.373,2.322).gable(1,1.383,2.796,2.39).gable(1,6.962,2.734,2.311)
 .yard({5:'-r-s--/--n-ss',6:'Wd/ss',7:'ddW/Wsn',8:'n-/-n',10:'--n/s--'}).stack(1,5.769,3.818);
// North side from Major to Borden. Two of the roofs are broad hips
// without upright dormers. The Borden end of the row has one corner gable.
lot(138001,white,ebony,lead,3.046).ridge('south',.409,4.732,1.863,9.42)
 .street({9:'W/W',11:'DD/ss',13:'T/W'}).pipe(9).gable(9,1.674,3.18,1.863)
 .yard({1:'n/s',2:'dW/W',6:'Wd/ns',8:'--n/--n',14:'n--/-n-'}).stack(13,2.135,5.821);
lot(137913,clay,pine,graphite,3.265).ridge('south',.37,5.773,1.781,10.721)
 .street({4:'DsWWsD/rsWWsr'}).pipe(4)
 .yard({1:'d-W-d/s-W-W',3:'---n--/n-----',5:'-n---/---nn'}).light(4,5.117,13.688,1.545,.908);
lot(137986,rose,ivory,cedar,3.36).ridge('south',1.244,4.054,2.216,8.338)
 .street({7:'d/n',9:'W/sr',11:'T/W',15:'D/s',17:'n/n'}).pipe(9).gable(9,1.672,2.653,2.123).gable(11,1.622,2.691,2.098)
 .yard({2:'Wd/W',5:'dW/ss',6:'n---/-n--',18:'-n/s-',20:'n-/n-',22:'s/s'}).stack(11,2.833,3.88);
lot(137938,brown,ebony,pitch,3.276).ridge('south',.376,4.21,1.907,8.36)
 .street({14:'BD/Wr',16:'A/r',18:'W/W',13:'r-s/n-rr',7:'Wd-/Wns'}).pipe(14).gable(14,1.838,3.326,1.856).gable(18,1.73,2.933,1.832)
 .yard({0:'n/n',3:'dW/sW',6:'Wd/W',21:'--s/-n-'}).light(14,3.66,10.432,1.756,1.017);
lot(138132,red,ivory,pewter,3.474).ridge('south',.751,3.983,2.177,8.28)
 .street({11:'BDDB/WrrW'}).pipe(11).gable(11,1.662,3.013,2.066).gable(11,7.558,2.977,2.084)
 .yard({0:'-n-/--s',2:'s/n',4:'d/n',6:'s/s',7:'dW/W',8:'n/s',10:'--n/-n-'}).stack(11,4.509,4.93);
lot(138072,clay,wine,oxide,3.189).ridge('south',.505,4.502,1.968,9.169)
 .street({11:'DTWA/rsWr'}).pipe(11).gable(11,3.682,2.956,1.883)
 .yard({0:'--s/n--',2:'-n/n-',4:'Wd/W',6:'dW/ss',7:'n/s',8:'s/n',10:'-n-/-n-'}).stack(11,4.999,6.191);
lot(139079,rose,ivory,cedar,3.298).ridge('south',.716,5.482,2.142,10.722)
 .street({21:'W/W',23:'D/n',25:'WDW/srs',27:'d/r',29:'DWWD/rssr',30:'rnW/rsW',32:'s/n'}).paint(red,25,27,29,30).pipe(21,29)
 .gable(21,1.651,2.768,2.07).gable(25,1.988,2.643,1.919).gable(29,7.263,2.341,2.016)
 .yard({0:'Wd/W',2:'n/s',4:'-s/s-',5:'dW/Ws',9:'n/n',12:'s/s',13:'Wd/ss',16:'d/s',18:'s/n',20:'--s/nn-',33:'d/n'})
 .stack(25,4.77,4.31).stack(29,4.55,3.839);


// Lower Brunswick west. The 2004 Phase I HCD, plates on pp. 25, 27
// and 28, shows Dinnick's projecting paired bays, ashlar heads and
// sunburst woodwork. Four detached lots interrupt this sequence.
lot(137962,red,ivory,lead,3.536).ridge('east',1.61,4.51,2.911,9.03)
 .street({6:'B/B',8:'DD/rr',10:'W/T'}).pipe(6,10).gable(6,2.146,3.44,2.865).gable(10,1.646,3.289,2.856)
 .yard({3:'-n-/--s',5:'-n-/s--',11:'nn-/--s',13:'s-/-n',15:'s/n',16:'Wd/ss'}).stack(8,1.641,4.67);
lot(139019,rust,wine,graphite,3.397).ridge('east',1.487,5.28,2.673,9.411)
 .street({8:'n/n',11:'T/W',12:'s/n',13:'d/n',14:'d/n',15:'T/ss'}).paint(rose,14,15,16)
 .gable(11,1.739,3.449,2.641).gable(15,1.743,3.419,2.641).pipe(11,15)
 .yard({1:'dW/W',2:'n--/--s',4:'-s/n',5:'n/n',21:'s/n',22:'n/-',28:'n/n',30:'d/s'}).stack(13,.436,5.436);
lot(139018,red,pine,slate,3.77).ridge('east',2.045,5.19,3.185,10.09)
 .street({5:'BA/Wr',6:'DW/sB',8:'s/n'}).pipe(5).gable(5,1.639,3.29,3.044).gable(6,4.192,3.546,3.082)
 .yard({0:'s--/--n',2:'n-/-s',11:'--s/-n-',13:'-n/-s',15:'dWW/ssW'}).stack(6,.494,4.987);
lot(137943,rose,ivory,lead,3.644).ridge('east',1.623,4.94,2.971,9.639)
 .street({7:'d/r',9:'BDW/Wrs',11:'W/r'}).pipe(9).gable(9,1.287,3.39,2.86).gable(9,5.549,3.167,2.796)
 .yard({0:'n/s',2:'s/n',3:'-n/n-',4:'s/n',14:'-n-/n--',17:'s/n',19:'-d/n-',24:'Wd/sW'}).stack(9,3.08,5.117);
lot(139009,red,ebony,slate,3.698).ridge('east',2.13,4.882,3.054,9.686)
 .street({6:'r/s',7:'s/r',9:'DA/rr',11:'s/s',12:'r/s'}).pipe(6,12).gable(6,1.965,3.567,3.016).gable(11,1.919,3.378,3.016)
 .yard({0:'s/s',1:'--s/n--',3:'n/n',15:'-s/n-',16:'s/n',18:'s-/-s',19:'dWsWd/sWnWs'}).stack(9,1.737,5.313);
// No. 64 was replaced in 2003. Plain brick parapet, recessed glazing.
lot(138127,brown,ebony,pitch,3.916,7.111).deck()
 .street({5:'d/W/W',8:'T/ss/T'}).pipe(8).paint(grey,5,6)
 .yard({0:'s/-/n',2:'-n-/--s/s--',9:'s/n/s',10:'--s/n--/--n',14:'dW/Ws/ss'})
 .light(8,1.992,6.241,2.682,3.161).light(8,.542,11.232,1.116,2.602);
lot(139016,clay,ivory,lead,3.58).ridge('east',.751,4.952,2.476,9.945)
 .street({11:'BDA/Wsr'}).pipe(11).gable(11,1.714,3.443,2.285)
 .yard({0:'W-s/s-n',1:'dW/ss',2:'s/n',3:'s/n',6:'n/s',7:'n/n',8:'-s/s-',13:'n/n',18:'n/-',22:'-s/n-',23:'s-d/Wn',24:'dWn/Ws'})
 .stack(11,5.414,4.338).light(11,3.353,13.992,1.511,1.245);
// Thompson's detached pair, HCD p. 28. Offset gables, one arched
// stair window each, differing door positions at the corners.
lot(138139,gold,ivory,slate,3.534).ridge('east',1.109,4.431,2.987,9.199)
 .street({13:'BDr/Trr'}).pipe(13).gable(13,1.948,3.727,2.973)
 .yard({2:'s/n',4:'n/n',6:'d/s',7:'W/s',9:'sd/W',10:'s-d/--s',11:'-n--/---n',12:'n/s'}).stack(13,6.73,4.199);
lot(138098,buff,pine,graphite,3.197).ridge('east',.122,4.018,2.916,8.513)
 .street({3:'BDA/Trr'}).pipe(3).gable(3,1.937,3.662,2.854)
 .yard({0:'n/n',1:'--n-/n--s',5:'---n/--s-',6:'dW/sW',8:'W/ss'}).stack(3,6.424,5.199);
lot(137877,red,ivory,cedar,3.16).ridge('east',.816,4.883,2.657,9.033)
 .street({1:'r/r',12:'n/n',14:'BDDB/WrrW'}).pipe(14).gable(14,1.606,3.172,2.608).gable(14,7.991,3.069,2.546)
 .yard({2:'--n--/----s',4:'Wd-sdW/Ws-nsW',7:'-d/-n',11:'n---/---s'}).stack(14,4.739,4.624);
lot(137878,rust,pine,slate,3.691,6.825).ridge('east',1.773,5.117,2.99,10.791)
 .street({6:'W/W/n',8:'rD/rP/ss',10:'B/T/W'}).pipe(6,10).gable(6,1.719,3.204,2.513).gable(10,1.963,3.82,2.933)
 .yard({5:'--n--/n---n/--s--',11:'n----/--n--/---n-',20:'dW/W/n',22:'s/n/-'}).stack(8,2.47,6.298).light(8,1.525,13.27,1.925,1.226);
lot(138140,brown,wine,graphite,3.675).ridge('east',1.919,4.113,3.267,8.321)
 .street({4:'BD/Br'}).pipe(4).gable(4,1.851,3.776,3.176)
 .yard({2:'--n--/n---s',3:'s/n',5:'n/s',6:'-n-/--s',10:'s/n',13:'dW/sW'}).stack(4,5.124,4.03);
lot(137885,rose,ivory,pitch,3.401).ridge('east',.945,5.001,2.842,9.223)
 .street({4:'BDDB/WrrW'}).pipe(4).gable(4,2.058,3.681,2.803).gable(4,9.718,3.72,2.79)
 .yard({1:'---n-/n----',3:'s/n',5:'n/s',6:'--n/s--',8:'-s/s-',9:'dW/sW',12:'Wd/Ws',13:'s/n'}).stack(4,5.826,5.091);
lot(139008,red,ivory,pewter,3.364).ridge('east',.623,4.862,2.789,8.865)
 .street({8:'r/s',9:'s/s',11:'DA/rr',13:'s/s',14:'r/s',2:'s-s/nnr',4:'s/n',5:'n/r'}).pipe(8,14)
 .gable(8,2.04,3.862,2.713).gable(13,2.082,3.81,2.714)
 .yard({0:'s/n',17:'s/n',18:'n/s',21:'-n/-s',22:'dW/ss',23:'s/n'}).stack(11,1.584,4.693);
// Lower Brunswick, east side. Jarvis-era houses have deep returns,
// stained-glass upper lights and an attic veranda at no. 61.
lot(138099,red,ivory,slate,3.9).ridge('west',2.07,4.749,3.108,9.658)
 .street({0:'B/T',2:'D/r',17:'n/n'}).pipe(0).gable(0,1.658,3.528,2.993)
 .yard({3:'n---/--ns',4:'s/n',9:'dW/W',12:'n-/-s',14:'s/s',16:'-ns/--n'}).stack(0,.675,6.117);
lot(138056,brown,pine,lead,3.674).ridge('west',1.99,5.552,2.998,9.747)
 .street({11:'ADB/rWB'}).pipe(11).gable(11,4.974,3.823,2.931)
 .yard({0:'--n/n--',4:'s/n',5:'WdW/ssW',6:'s--/--s',8:'s/s',10:'-n-/n--'}).stack(11,1.304,4.548);
lot(138983,rust,ivory,pitch,3.749,6.94).ridge('west',1.671,5.867,2.94,10.971)
 .street({10:'BDA/Wrr/Wrs',12:'WT/Ws/Wn'}).paint(brown,10).pipe(10,12)
 .gable(10,2.118,4.267,2.797).gable(12,2.382,3.107,2.268)
 .yard({1:'-n-/--s/-n-',5:'--n/-s-/n--',6:'dW/ss/nn',8:'Wd/Ws/W',9:'---n-/--n--/----s'})
 .stack(10,5.244,4.581).light(10,3.4,13.6,1.391,2.623);
lot(138226,rose,ebony,graphite,3.59,6.717).ridge('west',1.257,4.917,3.004,10.737)
 .street({10:'A/r/n',13:'T/W/P'}).pipe(13).gable(13,1.994,4.3,2.997)
 .yard({1:'s/n/-',2:'n/s/s',3:'s/n/-',4:'WdW/sWs/nWn',5:'n/s/n',9:'s/n/s'}).stack(10,.766,4.612);
lot(138987,red,wine,slate,3.573).ridge('west',1.104,6.044,2.808,11.729)
 .street({26:'n/n',27:'s/r',28:'n/n',31:'Ds/rr',33:'A/r',35:'T/W'}).pipe(27,35)
 .gable(27,.811,3.22,2.735).gable(35,1.866,3.81,2.442)
 .yard({3:'-n-/n--',6:'n/n',8:'n-/--s',10:'Wd/sW',15:'dW/sW',16:'s/n',18:'-s/s-',20:'s/s',23:'--s/-n-'}).stack(31,2.647,6.298);
lot(137957,liver,ivory,pewter,3.536).ridge('west',1.748,5.529,2.772,10.982)
 .street({7:'BDAT/WrrT'}).pipe(7).gable(7,1.903,3.802,2.629).gable(7,9.815,3.278,2.341)
 .yard({0:'--n-/---s',3:'Wd/sW',5:'d/n',6:'n----/---s-'}).stack(7,6.224,3.428);
lot(137921,red,pine,pewter,3.832).ridge('west',2.365,5.175,3.439,10.113)
 .street({4:'BDAT/BrrW'}).pipe(4).gable(4,2.274,4.045,3.364).gable(4,10.822,3.747,2.718)
 .yard({1:'d/s',3:'--n/n--',5:'n--/--s',7:'s/n',10:'dW/Wr'}).stack(4,6.456,5.72).light(4,4.6,12.192,2.403,2.946);
lot(137947,rust,ivory,cedar,3.667).ridge('west',2.114,4.771,3.138,9.601)
 .street({2:'WDDB/WPrT'}).pipe(2).gable(2,2.193,3.854,2.627).gable(2,10.261,4.285,3.081)
 .yard({1:'--s/-n-',3:'n--/-n-',5:'s/n',7:'dW/Ws',9:'Wd/ss',11:'n-/s-'}).stack(2,6.295,4.844);
lot(138984,brown,ebony,slate,3.713).ridge('west',1.978,5.962,2.859,11.258)
 .street({24:'T/W',26:'D/r',27:'d/n',29:'B/B'}).pipe(24,29).gable(24,1.94,3.841,2.824).gable(29,2.159,3.734,2.536)
 .yard({4:'s--/n--',9:'s/n',12:'Wd/sW',14:'dW/Ws',15:'--n/-s-',20:'-s/s-'}).stack(26,1.979,5.351);
lot(137912,rose,pine,graphite,3.564).ridge('west',1.82,4.859,2.895,10.121)
 .street({13:'D/r',0:'WAD/TrP',2:'r/s'}).pipe(13,0).gable(0,1.64,3.905,2.824).gable(0,6.898,2.883,2.086)
 .yard({3:'--s/n--',5:'-n/s-',6:'dW/Ws',8:'Wd/sW',9:'n/s',10:'s/n',12:'n--/--s'}).stack(0,3.727,5.831);
lot(137887,red,ivory,lead,3.532).ridge('west',1.471,5.211,2.616,10.908)
 .street({16:'B/T',18:'DA/rr',1:'Wr/Wr'}).pipe(16,1).gable(16,1.547,3.26,2.571).gable(1,2.192,4.041,2.503)
 .yard({3:'n-/-n',4:'s/s',6:'n/s',7:'s/n',8:'Wd/sW',10:'dW/ss',11:'n/s',12:'s/n',14:'--n/n--'}).stack(18,2.543,5.314);
lot(138135,liver,wine,pitch,3.496).ridge('west',1.317,4.56,2.518,9.378)
 .street({7:'AB/rB'}).pipe(7).gable(7,4.333,4.274,2.48)
 .yard({1:'s/n',5:'-n-/-s-',6:'n/s',8:'--n--/----s',10:'Wd/Ws'}).stack(7,.816,5.738);
lot(137825,red,ivory,slate,3.568).ridge('west',1.796,5.444,2.985,10.116)
 .street({17:'BD/Tr',18:'DWWDAB/rWWrrT',0:'r-s--W/rs--nW'}).paint(rose,17).pipe(17,18)
 .gable(17,2.234,4.318,2.913).gable(18,4.081,3.996,2.627).gable(18,8.011,3.946,2.576).gable(18,16.864,4.09,2.886)
 .yard({1:'dW/ss',5:'d/n',7:'Wd/sr',8:'d/ss',12:'dW/Ws',14:'n/s',16:'-n-/--s'}).stack(17,6.656,5.92).stack(18,12.789,5.782)
 .light(18,8.323,13.597,1.442,1.091);


// Between Ulster and Harbord. Seven narrow row houses at 128–140
// replace an earlier pair of timber semis on the fire insurance plan.
// 112–126 form a distinct group, with a shorter rear wing per house.
lot(139081,brown,ivory,pewter,3.431).ridge('east',1.079,4.483,2.186,9.491)
 .street({9:'WDDA/Wrss'}).pipe(9).gable(9,1.336,2.576,2.125)
 .yard({2:'d/s',3:'s/n',13:'-n-/s--',15:'s/n',18:'Wd/W'}).stack(9,4.171,4.486);
lot(139076,red,pine,graphite,3.721).ridge('east',1.451,5.464,2.859,10.817)
 .street({9:'D/r',10:'n/n',12:'r/s',13:'s/s',14:'s/r',15:'s/s',17:'D/s',
  19:'BW/Wr',21:'WA/sr',25:'W/ss',27:'DW/rW',29:'WD/Wr',31:'n/n',32:'d/s',
  37:'WDDW/rrsW',38:'DW/rW',40:'BA/Wr',42:'DBBD/rWWr',44:'TD/Ws',45:'DW/rW'})
 .paint(rose,9,10,12,13,14,15,17,18).paint(liver,19,21,23).paint(grey,25,26).paint(gold,27,28)
 .paint(rust,37,38).paint(brown,40,41).paint(clay,44).pipe(9,19,25,29,37,40,42,45)
 .gable(13,.729,3.167,2.547).gable(19,1.739,3.328,2.608).gable(21,1.638,3.126,2.401)
 .gable(25,1.409,2.83,2.39).gable(27,2.752,2.87,2.243).gable(29,1.727,3.101,2.437)
 .gable(37,1.326,2.818,2.522).gable(37,7.426,2.849,2.526).gable(38,2.915,2.931,2.485)
 .gable(40,1.59,3.066,2.529).gable(42,2.927,2.775,2.539).gable(42,5.936,2.741,2.539)
 .gable(44,1.175,2.591,2.196).gable(45,2.829,2.768,2.411)
 .yard({2:'s/n',4:'n/s',5:'-s/s-',49:'n/s',50:'s/n',53:'--n/n--',
  56:'dW/W',58:'Wd/sW',59:'n-/-s',62:'n-/s-',65:'dW/Ws',68:'s-/-n',71:'-d/ss',
  74:'dWWd/WssW',77:'n-/s-',79:'s-/-n',86:'s-/n-',90:'d/s',98:'dW/ss',100:'s/n',102:'d/s',
  103:'Wd/sW',104:'s/n',105:'dW/Ws',107:'d/n',110:'Wd/W',114:'dW/W',116:'-d/s-',118:'Wd/ss',121:'dW/W'})
 .stack(13,.066,5.62).stack(21,4.421,7.181).stack(29,.377,6.065).stack(37,.393,6.199)
 .stack(38,.353,5.36).stack(40,4.037,5.46).stack(42,8.334,4.62)
 .light(19,2.72,12.07,1.646,1.167).light(37,5.49,12.182,1.882,1.413).light(42,2.43,12.29,2.337,1.037);
lot(139078,red,ivory,slate,3.842,7.04).ridge('east',1.258,5.689,2.467,10.417)
 .street({7:'s/s/n',8:'W/W/s',9:'r/s/n',10:'d/n/n',11:'A/r/n',12:'d/n/n',13:'s/r/n',14:'W/W/s',15:'s/s/n'})
 .gable(8,.675,3.518,2.344).gable(14,.832,3.686,2.276).pipe(8,14)
 .yard({1:'n/s/n',18:'n/s/-',23:'Wd/sW/n',24:'dW/Ws/s'}).stack(11,.907,4.943);
lot(139077,oatmeal,wine,tin,3.42).ridge('east',.475,5.442,1.88,10.733)
 .street({5:'W/W',6:'r/s',7:'d/n'}).pipe(5)
 .yard({0:'n--/--s',2:'s/n',3:'s/n',9:'n/s',12:'-s-/s-n'}).stack(6,1.866,4.497);
lot(138215,liver,ebony,graphite,3.27).deck().street({7:'sDW/WsW'}).pipe(7)
 .yard({0:'Wd/sW',5:'-n-/--s',9:'--n-/n---'}).light(7,1.862,8.481,2.091,3.06);
// East side. The chamfer at 103 and shared run 32 follow the actual
// Ulster return. The measured 4.42 m wing has a single storey.
lot(137837,rust,wine,cedar,3.477).ridge('west',1.297,4.166,2.532,8.291)
 .street({25:'r-dW/r-ss',27:'s/r',29:'A/r',30:'W/W',31:'D/s',32:'WDDWWDWDW/WrrWWsWrW',0:'D/r'})
 .paint(red,30,31,32).pipe(30,32).gable(30,1.591,3.102,2.384).gable(32,1.614,3.263,2.45)
 .gable(32,7.74,3.203,2.431).gable(32,11.58,3.155,2.36).gable(32,17.49,3.189,2.343).gable(32,22.251,3.121,2.456)
 .yard({1:'--s/n--',3:'dW/sW',4:'n/n',6:'s/n',8:'Wd/Ws',9:'n/s',12:'s/n',13:'dW/Ws',14:'Wd/sW',15:'s/n',17:'d/n',22:'dW/ss'})
 .stack(30,2.39,5.323).stack(32,7.125,4.537).stack(32,16.631,5.779);
lot(139089,white,ebony,graphite).ridge('west',.443,4.793,1.038,9.092)
 .street({25:'DWs',27:'TsA'}).paint(oatmeal,25).pipe(25,27)
 .yard({1:'n',3:'s-n',4:'dW',5:'s-',9:'n',15:'s',16:'Wd',19:'s',20:'-n-',22:'n'})
 .light(25,1.573,10.532,2.411,2.776);
lot(139086,clay,ivory,slate,3.257).ridge('west',.755,4.216,2.176,8.229)
 .street({16:'n/n',17:'W/s',18:'n/n',20:'D/r'}).pipe(17).gable(17,.819,3.077,2.113)
 .yard({2:'n/s',4:'n--/-s-',7:'Wd/W',10:'s/s',12:'s/n',13:'n/s'}).stack(20,.547,4.564);
lot(139083,grey,ivory,lead,3.018).ridge('west',.178,4.021,1.882,8.475)
 .street({9:'WT/Ws',1:'D/s'}).pipe(9).gable(9,1.293,2.764,1.747)
 .yard({2:'--s/n--',4:'s/n',5:'dW/Ws',7:'n--/--s',8:'-n/n-'}).light(9,1.258,10.648,1.278,2.224);
lot(138209,red,pine,pewter,3.367).ridge('west',.779,4.927,2.02,9.513)
 .street({2:'A/s',3:'Ts/Wr',5:'n/n'}).pipe(2).gable(3,1.935,3.629,1.994)
 .yard({1:'s--/--n',6:'s-/n-',8:'-n/s-',9:'dW/Ws',10:'s/n'}).stack(3,4.961,5.468);
lot(137990,rose,ivory,slate,3.379).ridge('west',.872,5.231,2.317,9.782)
 .street({5:'WA/Wr',7:'d/n',9:'B/W'}).paint(oatmeal,9).pipe(5,9).gable(5,1.442,3.194,2.081).gable(9,1.887,3.727,2.261)
 .yard({0:'dW/W',1:'n-/n-',3:'-s-/--n',11:'--s/n--',13:'s-/-s',15:'Wd/sW'}).stack(5,4.739,5.847);
lot(137937,brown,wine,lead,3.318).ridge('west',.608,5.384,2.112,10.178)
 .street({9:'T/W',11:'DD/rr',13:'W/sr'}).pipe(9,13).gable(9,1.88,3.58,2.016).gable(13,1.66,3.37,1.983)
 .yard({3:'Wd/sW',7:'--n-/n---',15:'n---/--s-',17:'dW/Ws'}).stack(11,1.736,6.144);
lot(139084,rust,pine,slate,3.518).ridge('west',.801,4.811,2.327,10.1)
 .street({20:'W/W',22:'AA/ss',24:'T/T'}).paint(rose,24).pipe(20).gable(20,1.806,3.321,2.246).gable(24,1.819,3.453,2.217)
 .yard({3:'-s/s-',6:'s/n',7:'-n/n-',8:'dW/sW',9:'n/n',10:'Wd/Ws',13:'n/s',16:'s/n'}).stack(22,1.51,6.413);
lot(138002,gold,ivory,pewter,3.446).ridge('west',1.119,4.97,2.264,9.117)
 .street({0:'BDDW/WrrT'}).pipe(0).gable(0,1.714,3.457,2.216).gable(0,8.157,3.318,2.174)
 .yard({2:'n-/--s',5:'-s/n-',9:'dWWd/WssW',13:'-s/n-',14:'s-/n-'}).stack(0,5.154,6.136);
lot(138112,brown,pine,graphite,3.627).ridge('west',1.217,5.416,2.432,10.659)
 .street({10:'DB/rB',0:'n/s'}).pipe(10).gable(10,3.698,3.694,2.349)
 .yard({2:'--n-/n---',3:'n/s',5:'dW/sW',6:'s/n',7:'n/s',9:'--s/n--'}).stack(10,.826,6.438);
lot(137977,liver,ebony,pitch,3.465).ridge('west',1.325,5.167,2.426,9.114)
 .street({14:'d/n',16:'W/W',18:'D/r',20:'AW/rW'}).pipe(16,20).gable(16,1.23,2.742,2.339).gable(20,3.13,3.032,2.297)
 .yard({0:'n/s',2:'s-/n-',4:'dW/Ws',7:'Wd/sW',9:'s/n',11:'--s/n--',12:'n/s'}).stack(18,.916,5.337);
lot(138124,buff,ivory,cedar,3.678).ridge('west',1.807,4.239,2.729,8.513)
 .street({6:'WDA/Wrr'}).pipe(6).gable(6,1.878,3.688,2.677)
 .yard({4:'s/n',5:'n--/--s',7:'--n/s--',8:'-n/n-',10:'dW/sW'}).stack(6,5.661,3.831).light(6,2.607,11.481,1.918,1.316);
lot(139088,red,pine,lead,3.328).ridge('west',.651,4.635,2.134,9.262)
 .street({36:'DW/rW',38:'D/s',40:'n/n',41:'s/r',42:'n/n',46:'W/W',47:'s/r',49:'A/s',51:'s/s',52:'r/r',54:'D/s'})
 .paint(oatmeal,41,42,38,40).paint(brown,46,47,49).paint(grey,51,52,54).pipe(36,46,51)
 .gable(36,3.638,3.043,2.058).gable(41,.661,2.839,1.918).gable(46,1.724,3.163,2.078).gable(51,1.668,2.829,1.936)
 .yard({0:'s/n',2:'r-/s-',4:'dW/sW',6:'s-/n-',8:'-s/-n',12:'Wd/sW',16:'-n/s-',18:'s/n',21:'Wd/ss',24:'n/n',29:'n/s',30:'Wd/sW',31:'s/n',34:'n/s',35:'s/n'})
 .stack(36,4.928,4.746).stack(47,1.837,5.112);

