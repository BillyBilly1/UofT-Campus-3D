// Willcocks to Sussex, east sidewalk. Include the projecting second-storey
// Queen Anne bay at 111 and corbels beneath the narrower McBean gables.
import {B,pole,p,rod,tail,band,pipe,red,rose,clay,umber,slate,coal,cedar,pine,sage,blue,ox,cream,white,oak,iron,stone,concrete,sand,plaster,
  roofRun,roofCross,peak,corbel,skylight,chimney,deck,guard,stroke,brown,yellow,tar,solar} from './joinery.js';
function doorway(F,x,no,n,col,frame,width=1.439,depth=.918){
  F.door(x,no,n,width,col,frame,'lattice',depth);
  F.upper(x,.789,frame,4.166,Math.min(6.227,F.h-.332));
}
function oriel(F,x,w,rise,frame,top,mat=red){
  F.m=mat;
  F.bow(x,w-.837,1.014,3.491,frame,stone,.37);
  F.upper(x,w*.35,frame,4.129,Math.min(F.h-.392,6.451));
  peak(x,w,F.h,rise,4.663,frame,top,slate,'drop');
}
function willcocks(F){
  const {plan,i,w,h}=F;
  if(plan.id===137905){
    if(i===18)doorway(F,1.502,95,4,pine,white,1.792,1.226);
    else if(i===20)oriel(F,1.378,3.222,2.039,white,red);
    else if(i===21){
      F.fan(1.907,2.227,cream);F.upper(1.911,1.123,cream);
      peak(1.934,3.734,h,2.255,4.398,cream,rose,slate,'vent');
    }else if(i===23)doorway(F,.932,97,4,ox,cream);
    else if(i===8||i===5)tail(F,brown,[1.176],[],w-.857);
    else if(i===14)tail(F,rose,[3.053,7.592],[4.811]);
    else tail(F,rose);
  }else if(plan.id===138014){
    if(i===10)doorway(F,1.291,99,4,blue,white,1.581,1.014);
    else if(i===12){
      F.m=plaster;
      doorway(F,.971,101,3,oak,cream);
      F.win(3.402,1.972,.941,3.321,pine,{count:2,split:2.891});
      F.upper(3.403,1.101,white);
      F.fan(6.422,1.917,cream);
      F.upper(6.467,1.07,cream);
      B(.045,-.139,3.641,w-.036,.093,3.815,cream);
      peak(6.491,3.369,h,1.966,4.179,cream,red,slate,'plain');
    }else if(i===3||i===4)tail(F,brown,[1.119],[.811],w-.782);
    else tail(F,plaster);
  }else{
    // The county photographs show the bay ends at the porch roof at 105.
    if(i===17){
      doorway(F,1.934,103,4,pine,cream,1.806,1.314);
      F.upper(3.215,.703,white);
    }else if(i===20)oriel(F,1.291,2.914,2.344,cream,rose);
    else if(i===21){
      doorway(F,1.116,105,3,oak,pine);
      oriel(F,3.236,2.952,2.27,cream,red);
      B(.026,-1.035,3.704,w,.071,3.877,pine);
      for(const x of [.211,2.088,4.412])pole(x,-.883,.138,3.707,.083,oak,7);
    }else if(i===23){
      F.m=clay;
      F.fan(3.112,1.626,white);F.upper(3.098,.993,white);
      doorway(F,.991,107,3,ox,white,1.308);
      peak(3.099,2.912,h,1.949,4.317,white,clay,coal,'plain');
    }else if(i===25)doorway(F,1.252,109,4,pine,cream);
    else if(i===27)oriel(F,1.084,2.496,2.167,pine,rose);
    else if(i===5)tail(F,brown,[1.224,3.077,5.763],[1.217,4.455],6.387);
    else if(i===7||i===12)tail(F,clay,[1.137,2.861],[1.068],2.941);
    else tail(F,red);
  }
}
function queens(F){
  const {plan,i,w,h}=F;
  switch(plan.id){
    case 138941:
      if(i===17||i===18){
        if(i===18)doorway(F,1.109,111,4,ox,cream,1.524);
        else{
          F.fan(1.061,1.723,cream,.915,3.276,.146);
          F.bow(1.027,1.778,4.132,6.662,white,cream,.547);
          peak(1.072,3.277,h,2.062,4.64,white,plaster,slate,'vent');
          band(0,w,6.693,.224,cream);
        }
      }else if(i===20)doorway(F,.889,113,4,pine,white,1.367);
      else if(i===21)oriel(F,1.301,2.993,1.913,white,plaster,rose);
      else if(i===1){
        F.m=brown;
        doorway(F,1.324,115,3,blue,white);
        F.win(4.122,2.864,.921,3.221,white,{count:3,split:2.748});
        F.upper(3.574,1.173,white);F.upper(5.159,1.116,white);
        F.crown(white);pipe(.193,h);
      }else if(i===24){
        F.fan(1.34,1.859,pine);F.upper(1.389,1.061,pine);
      }else if(i===5||i===11)tail(F,brown,[1.149,3.873],[1.189],4.371);
      else if(i===9)tail(F,rose,[1.273],[],1.386);
      else tail(F,red);
      break;
    case 138945:case 138938:{
      const south=plan.id===138945;
      const m=south?pine:cream;
      F.m=south?clay:red;
      if(i===(south?2:1))doorway(F,.939,south?117:119,4,south?ox:oak,m);
      else if(i===16){
        F.fan(w/2,w-.372,m);F.upper(w/2,.864,m);
        peak(w/2,south?3.089:3.257,h,south?2.17:2.035,4.59,m,F.m,coal);
        for(const x of [.209,w-.233])corbel(x,-.12,h-.192,m);
      }else if(i===6)tail(F,rose,[.942,2.792],[1.104],2.935);
      else tail(F,F.m);
      break;
    }
    case 138197:
      if(i===11)oriel(F,1.664,3.167,2.132,cream,clay);
      else if(i===13)doorway(F,.923,121,4,blue,cream);
      else if(i===4)tail(F,brown,[1.271,4.104],[1.079,4.449],2.787);
      else tail(F,rose);
      break;
    case 137866:
      if(i===11)doorway(F,1.604,123,4,oak,white,1.821);
      else if(i===13){
        F.m=clay;
        F.win(1.678,2.102,1.017,3.413,cream,{count:2,split:2.929});
        F.upper(1.659,1.104,cream,4.21,5.913);
        doorway(F,4.146,125,3,pine,white);
        F.fan(7.387,1.959,pine);F.upper(7.382,1.124,pine,4.108,5.949);
        peak(7.408,3.383,h,2.115,4.811,pine,clay,slate,'drop');
        peak(1.712,3.248,h,2.31,4.534,white,plaster,slate,'plain');
      }else if(i===15)doorway(F,.871,127,4,ox,white,1.33);
      else if(i===17)oriel(F,1.926,3.401,2.077,white,rose);
      else if(i===1||i===22)tail(F,brown,[1.147,2.812],[1.089],2.934);
      else if(i===20)tail(F,clay,[3.34,7.019],[5.221]);
      else tail(F,clay);
  }
}
function northEnd(F){
  const {i,w,h,plan}=F;
  if(plan.id===138268){
    if(i===6){
      F.fan(2.021,2.136,cream,.929,3.454,.263);
      F.upper(2.029,1.329,cream);
      F.upper(2.028,.851,cream,6.852,8.53);
      peak(2.024,3.613,h,2.018,4.128,pine,clay,coal);
    }else if(i===8)doorway(F,.579,143,3,ox,pine,1.011);
    else if(i===14)tail(F,rose,[1.423],[],1.561);
    else tail(F,rose);
  }else if(plan.id===138419){
    if(i===29||i===34){
      if(i===29){
        doorway(F,.913,147,4,oak,sage);
        doorway(F,2.818,145,4,ox,cream);
      }else doorway(F,.857,149,4,blue,white,1.345);
    }else if([26,27,31,32,36,37].includes(i)){
      F.m=i<29?rose:i<=32?clay:red;
      const m=i<29?cream:i<=32?sage:white;
      F.fan(w/2,w-.362,m);
      F.upper(w/2,.799,m,4.269,6.316);
      if(i===27||i===32||i===37){
        F.upper(w*.58,.615,m,7.343,9.131);
        peak(w-.079,3.366,h,2.123,4.631,m,F.m,slate);
      }
    }else if(i===6||i===10||i===14)tail(F,brown,[1.091,2.924],[1.089],2.978);
    else tail(F,red);
  }else if(plan.id===137929){
    if(i===11||i===15){
      const a=i===11,m=a?blue:white;
      F.m=a?red:plaster;
      F.fan(w/2,2.243,m,1.149,3.342,.31);
      F.bow(w/2,1.953,4.182,6.392,m,m,.502);
      F.upper(w/2,.865,m,6.891,7.846);
      peak(w/2,3.702,h,a?2.665:2.532,4.884,m,a?red:plaster,slate,'drop');
      for(const x of [.42,w-.399])corbel(x,-.327,h-.104,m,.339);
    }else if(i===13){
      doorway(F,.809,153,5,blue,white,1.333);
      doorway(F,2.358,151,5,ox,blue,1.343);
    }else if(i===5||i===6)tail(F,brown,[.981,3.121,4.934],[1.104,4.733],2.921);
    else tail(F,red);
  }else if(i===28)oriel(F,1.729,3.311,2.361,white,red);
  else if(i===0)doorway(F,1.178,155,4,pine,white);
  else if(i===2){
    F.m=rose;doorway(F,1.144,157,4,oak,pine);
    F.fan(3.701,1.984,cream);F.upper(3.716,1.144,cream);
    F.upper(3.69,.879,pine,6.874,8.538);
    peak(3.689,3.651,h,2.235,4.662,pine,rose,coal);
  }else if(i===3){
    F.m=brown;doorway(F,.979,159,4,ox,white);
    F.bow(3.246,1.891,1.141,3.391,cream,stone);
    F.upper(3.238,.914,cream);
    peak(3.215,2.98,h,2.068,4.674,white,plaster,slate,'vent');
  }else if(i===10||i===13||i===18)tail(F,rose,[1.061,2.532],[.997],2.459);
  else tail(F,brown);
}
export const eastNorthWalls=new Map([[137905,willcocks],[138014,willcocks],[137846,willcocks],[138941,queens],[138945,queens],
 [138938,queens],[138197,queens],[137866,queens],[138268,northEnd],[138419,northEnd],[137929,northEnd],[137852,northEnd]]);
export function eastNorthRoof(P){
  const z=P.height;
  switch(P.id){
    case 137905:roofRun(11.173,17.529,22.228,53.906,66.177,z,2.206,slate);chimney(17.613,60.499,z,z+2.885);break;
    case 138014:roofRun(11.331,16.728,21.842,67.273,76.857,z,1.681,slate);skylight(25.291,73.116,z);break;
    case 137846:
      roofRun(12.953,17.228,22.149,78.113,98.902,z,2.108,coal);
      deck(23.289,78.893,6.233,3.119,z);skylight(20.663,91.936,z+1.021);
      chimney(17.608,88.247,z,z+2.652);break;
    case 138941:
      roofRun(12.836,17.862,21.316,99.678,108.466,z,1.879,slate);
      skylight(25.483,105.364,z);deck(24.787,111.161,4.076,4.258,z);break;
    case 138945:
      roofRun(12.386,17.115,21.381,117.689,123.143,z,1.961,coal);
      deck(21.709,118.267,6.101,3.812,z);break;
    case 138938:roofRun(12.481,17.286,22.013,124.091,129.583,z,2.134,slate);chimney(18.762,128.811,z,z+2.183);break;
    case 138197:roofRun(11.654,16.602,21.882,130.691,136.312,z,2.056,slate);skylight(27.042,133.627,z);break;
    case 137866:
      roofRun(12.931,17.261,21.143,137.566,143.322,z,2.104,cedar);
      roofRun(12.146,17.128,21.267,143.436,155.022,z,1.917,coal);
      chimney(17.425,149.427,z,z+2.422);skylight(27.132,150.391,z);break;
    case 138268:roofRun(10.713,15.36,20.831,256.99,261.883,z,1.953,slate);chimney(18.243,257.818,z,z+1.683);break;
    case 138419:
      roofRun(11.864,16.82,22.626,263.289,279.143,z,1.976,slate);
      chimney(17.361,268.329,z,z+2.743);chimney(17.62,273.612,z,z+2.763);break;
    case 137929:
      roofRun(11.124,16.707,21.227,280.317,292.011,z,2.369,slate);
      deck(23.273,280.873,5.293,4.213,z);skylight(25.668,288.047,z);break;
    case 137852:
      roofRun(11.812,16.371,21.57,295.072,307.283,z,2.146,coal);
      roofRun(11.729,16.23,20.872,307.311,311.716,z,1.891,cedar);
      chimney(17.063,300.323,z,z+2.766);skylight(27.127,307.618,z);break;
  }
}
