// City 2025 orthophotography and OAR, Campus frame. Offsets are measured
// from each wall's CCW start, and positive depth here goes toward the curb.
// Crown centres indicate a bed, not trunk or fence surveys. Paving sizes,
// planting species, outlines below the trees and finishes are inferred.
import {M,B,v,tri,quad,under,wall,lead,iron,stone,cream} from './detail.js';
import {nassauBays,nassauTilt} from './back-lanes.js';
import {raisedPlanting} from './garden-beds.js';
const lawn=new M(0x7a884d,.0217), shade=new M(0x657743,.0217), soil=new M(0x584236,.0217),
 paving=new M(0xbab1a5,.0214), buff=new M(0xc0b19a,.0214), edge=new M(0x8d867c,.0214),
 brick=new M(0x97573f,.0213), shale=new M(0x9c9187,.0214),loam=new M(0x68503c,.0217);
function flat(a,b,d,f,z,m){
  if(b<=a || f<=d)throw Error('invalid garden slab '+[a,b,d,f]);
  under(a,b,-f,-d,z,m);
}
function flags(a,b,d,f,n,m,split=false){
  flat(a,b,d,f,.162,edge);
  const count=split?2:1;
  for(let i=0;i<n;i++)for(let c=0;c<count;c++){
    const x=a+(b-a)*c/count,y=d+(f-d)*i/n;
    flat(x+.008,x+(b-a)/count-.009,y+.008,y+(f-d)/n-.009,.167,i===1&&c===0?shale:m);
  }
}
function curb(a,b,d,f,n,m=brick){
  flat(a,b,d,f,.169,edge);
  for(let i=0;i<n;i++){
    const y=d+(f-d)*i/n;
    flat(a+.002,b-.002,y+.004,y+(f-d)/n-.005,.173,i===3?shale:m);
  }
}
function bed(a,b,d,f,j){
  const y=(d+f)*.5;
  flat(a,b,d,f,.164,loam);
  // Two low courses leave the pedestrian approach and low sills clear.
  B(a,-f,.151,b,-f+.054,.224,stone);
  for(const x of [a,b-.052])B(x,-f+.053,.152,x+.052,-d,.221,edge);
  raisedPlanting(a+.066,b-.066,.164,j,.84-y);
}
function treeCourt(a,b,f,x,y,r,material=lawn,z=.157){
  flat(a,b,.039,f,z,material);
  flat(a+.027,b-.029,f-.104,f,z+.004,edge);
  // A full soil disk follows the verge. Small lots have an unedged
  // mulch bed, with individual stone or clay pavers on the wider ones.
  const count=r<.68?11:14, phase=x+y;
  const point=(k,d,h)=>{
    const t=k*2*Math.PI/count;
    const u=r*d*(1+.046*Math.cos(3*t+phase)+.027*Math.sin(5*t-phase));
    return v(x+Math.cos(t)*u,-y+Math.sin(t)*u*.903,z+h);
  };
  const c=v(x,-y,z+.017);
  for(let j=0;j<count;j++){
    const v0=point(j,1,.006),v1=point(j+1,1,.006);
    tri(c,v0,v1,(j+x)%4>2.6?soil:loam);
    if(r<.68)continue;
    const m=r>.73?(j%3?shale:edge):(j%4?brick:buff);
    const q=(k,d)=>point(j+k,d,.033);
    quad(q(.017,.823),q(.017,1),q(.981,1),q(.981,.823),m);
    quad(v0,v1,q(.981,1),q(.017,1),edge);
    quad(q(.017,.823),q(.981,.823),point(j+.981,.823,.008),point(j+.017,.823,.008),loam);
  }
}
export function frontGarden(id,i,w){
  // Entrances and garden widths vary independently of the upper rows.
  // The end of each flag run stays inside the measured public sidewalk.
  switch(id){
    // South-facing Nassau doors are on two separate wall lines. On the
    // leaf-on orthophoto the larger canopy covers the joint between them.
    case 140233:
      if(i===6){
        treeCourt(.019,2.391,3.074,1.378,2.083,.702);
        bed(.136,1.467,.281,.824,1);
        curb(2.44,2.606,.119,3.089,6);
        flags(2.641,4.724,1.197,3.098,3,stone,true);
        flat(4.749,w-.008,.062,3.091,.164,loam);
      }else if(i===8){
        treeCourt(.011,1.739,4.538,.879,3.259,.755,shade);
        flags(1.765,3.261,.228,4.553,5,buff,true);
        curb(3.273,w-.007,.14,4.553,8,edge);
      }
      return;
    case 140945:
      if(i===6){
        flags(.073,2.571,1.326,5.739,5,stone,true);
        curb(2.597,2.844,.035,5.761,11);
        treeCourt(2.889,8.568,5.755,5.453,3.823,.776,shade);
        bed(3.277,4.782,.187,1.091,2);
        bed(6.942,8.464,.346,1.288,1);
        curb(8.588,8.833,.11,5.732,12,buff);
        flags(8.854,10.727,.184,5.746,6,paving);
        flat(10.751,w-.04,.014,5.711,.157,lawn);
      }else if(i===8){
        treeCourt(.017,3.154,4.927,.864,4.028,.786,lawn);
        bed(.343,2.354,.814,1.397,2);
        curb(3.18,3.39,.135,4.927,8,edge);
        flags(3.417,w-.092,.319,4.898,5,buff,true);
      }
      return;
    case 141042:
      if(i===4){
        treeCourt(.067,5.705,3.398,1.542,2.524,.731);
        curb(5.737,5.881,.054,3.442,8,shale);
        flags(5.889,7.767,.238,3.433,4,buff);
        flat(7.793,8.562,.062,3.427,.162,shade);
        flags(8.592,10.461,.236,3.435,4,stone,true);
        flat(10.491,w-.039,.043,3.451,.159,lawn);
        curb(w-.174,w-.035,.171,3.424,7,edge);
      }
      return;
    case 140148:
      if(i===5){
        flags(.104,2.499,.519,2.238,2,buff,true);
        flags(2.811,5.335,.779,2.316,2,paving);
        treeCourt(5.657,7.756,2.554,6.773,1.864,.658);
        flags(8.247,10.734,.779,2.352,2,paving);
        flags(10.988,w-.084,.519,2.379,2,buff,true);
      }
      return;
    case 140470:
      if(i===5){
        flat(.012,21.628,.039,5.833,.158,shale);
        flags(.016,1.634,.167,2.813,4,paving,true);
        const stripe=(s,d)=>v(s-d*Math.tan(nassauTilt),-d,.166);
        const marks=[...nassauBays.map(k=>k-1.4215),21.45];
        for(let i=0;i<marks.length;i++){
          const c=marks[i],a=i?.237:2.891,b=i?5.789:3.611;
          quad(stripe(c,a),stripe(c,b),stripe(c+.067,b),stripe(c+.067,a),cream);
          if(i===0||i===1||i===3||i===5)continue;
          flat(c-.938,c-.192,.307,.389,.17,edge);
        }
        // Drain in the gap at the east end of the two service doors.
        flat(14.944,15.436,4.236,4.812,.176,iron);
        for(let k=0;k<8;k++)flat(14.978,15.402,4.264+k*.067,4.292+k*.067,.179,lead);
      }
      return;
    case 140986:
      if(i===3){
        flags(.147,2.087,.772,4.746,4,paving,true);
        treeCourt(2.447,5.11,4.671,3.732,3.741,.695);
        bed(5.232,6.729,.613,2.617,1);
        curb(6.811,6.879,.216,4.726,15);
      }
      return;
    case 140993:
      if(i===14)flags(.476,2.616,.647,6.075,6,paving,true);
      if(i===12)treeCourt(.061,w-.127,5.243,2.141,3.876,.746,shade);
      if(i===0){
        treeCourt(.073,3.112,5.063,1.618,3.473,.803);
        curb(3.183,3.249,.512,5.022,16);
      }
      return;
    case 141038:
      if(i===10){
        flags(.229,2.74,.63,2.844,2,paving,true);
        flags(2.928,5.888,.729,2.82,2,buff,true);
        flat(6.106,11.459,.227,2.654,.157,lawn);
        bed(6.802,9.246,.484,1.86,2);
        treeCourt(11.583,15.261,2.737,13.961,1.852,.618);
        curb(15.29,15.369,.217,2.726,9);
      }
      return;
    case 141075:
      if(i===3){
        flags(.138,2.332,1.869,4.171,3,paving);
        treeCourt(2.531,w-.112,4.236,3.64,3.051,.703,shade);
      }
      return;
    case 141164:
      if(i===5)treeCourt(.151,1.968,4.286,1.067,3.093,.613);
      if(i===7){
        bed(.169,1.413,.544,1.964,3);
        flags(1.779,w-.056,.786,3.127,3,paving,true);
      }
      if(i===9){
        flat(.137,2.292,.182,4.222,.158,lawn);
        curb(2.322,2.403,.141,4.227,13);
      }
      return;
    case 140942: // Huron, garden within the two entrance approaches
      if(i===9){
        flags(.108,2.278,.631,3.654,4,paving);
        treeCourt(2.497,6.527,4.181,4.612,3.183,.704,shade);
        bed(6.671,9.249,.868,2.642,2);
        flat(6.627,9.282,2.696,3.909,.159,lawn);
        curb(9.366,9.448,.383,3.792,14);
        flags(9.627,11.703,.597,3.876,3,buff,true);
        flags(12.13,14.204,1.738,3.806,2,paving);
      }
      return;
    case 141264: // Three setback changes on the south side of Baldwin
      if(i===11)flags(.593,2.682,.505,5.802,5,paving,true);
      if(i===13){
        flat(.034,2.329,.146,5.071,.159,lawn);
        curb(2.36,2.441,.362,5.184,15);
        flags(2.578,4.828,1.884,5.087,3,buff);
      }
      if(i===15){
        bed(.063,2.761,.347,1.767,3);
        flat(.073,2.794,1.829,5.787,.158,shade);
        curb(2.86,2.966,.291,5.824,18,edge);
      }
      if(i===19){
        flags(.33,2.308,1.643,2.713,1,stone,true);
        flat(2.554,7.709,.877,2.662,.159,lawn);
        bed(2.79,4.871,.916,2.107,0);
        flags(8.017,10.179,.709,2.639,2,paving);
        curb(10.221,10.324,.366,2.673,8);
      }
      return;
    case 140971:
      if(i===1){
        flags(2.487,4.454,.563,4.314,4,buff);
        flags(4.631,6.744,1.834,4.292,3,paving);
        treeCourt(.213,2.19,4.362,1.234,3.029,.688,lawn,.165);
      }
      return;
    case 141122:
      if(i===1){
        treeCourt(1.867,3.517,4.645,2.772,3.468,.622,shade,.165);
        flags(.139,1.74,.712,4.646,4,stone,true);
      }
      return;
    case 140298: // The three small green rectangles south of 26–28 Nassau.
      if(i!==1)return;
      flags(.596,2.095,.197,2.581,3,paving);
      flags(8.307,10.392,1.281,2.656,2,buff,true);
      bed(2.483,4.566,.519,1.939,0);
      bed(4.813,6.173,.293,1.139,2);
      bed(6.313,7.971,.424,1.77,1);
      curb(4.643,4.718,.221,2.556,9);
      return;
    case 140175:
      if(i!==1)return;
      flags(.228,2.155,1.291,3.74,3,stone,true);
      flags(9.891,11.514,.21,3.803,4,buff);
      flags(12.024,14.162,1.292,3.845,3,shale,true);
      treeCourt(2.41,6.117,3.676,4.54,2.689,.64,shade);
      bed(6.422,9.393,.328,1.737,2);
      flat(6.41,9.46,1.771,3.692,.159,lawn);
      curb(11.712,11.788,.151,3.727,14);
      return;
    case 140880: // Cecil. Narrow masonry returns between deep and shallow yards.
      if(i===1){
        flags(.413,2.281,1.295,3.45,3,buff,true);
        bed(3.063,5.274,.841,2.162,3);
      }else if(i===3){
        flags(3.38,4.814,.131,4.874,5,paving);
        flat(.086,2.924,.161,4.861,.154,shade);
        bed(.227,2.691,.461,1.431,1);
        curb(3.075,3.137,.123,4.824,18);
      }else if(i===5)flags(1.09,2.516,.153,2.884,3,stone);
      else if(i===7)treeCourt(.12,w-.09,4.427,2.7,3.213,.737);
      else if(i===51){
        flags(.441,2.161,.181,6.37,6,stone);
        treeCourt(2.633,w-.059,6.331,4.135,3.714,.72);
      }else if(i===55){
        flags(3.011,4.775,1.286,6.23,5,buff);
        flags(8.377,9.658,.191,6.224,6,paving);
        flat(.07,2.642,.245,6.15,.153,lawn);
        treeCourt(5.28,8.04,6.151,6.499,4.92,.741,shade);
        bed(.186,2.471,.492,1.583,2);
      }else if(i===59){
        flags(.463,2.336,1.296,6.265,5,buff,true);
        bed(3.191,w-.13,.401,2.118,0);
        flat(3.24,w-.128,2.19,6.193,.156,shade);
      }else if(i===61){
        flags(3.842,5.286,.177,3.47,4,shale);
        bed(.335,2.739,.916,2.673,1);
      }else if(i===63){
        flags(.336,2.339,1.261,3.837,3,paving);
        flags(3.274,4.845,.199,3.866,4,buff);
        curb(2.69,2.78,.133,3.827,14);
      }else if(i===65){
        bed(.139,2.012,.312,1.784,3);
        flags(2.777,4.628,1.267,2.622,2,buff);
      }
      return;
    case 141021: // 170 and 172 Huron, beyond the two end windows.
      if(i===2)bed(.188,w-.169,.381,2.374,0);
      if(i===4){
        flags(.244,1.728,.219,3.16,3,shale);
        flags(2.079,3.89,1.271,3.221,2,buff,true);
      }
      if(i===6){
        treeCourt(.141,w+1.661,3.956,2.72,2.632,.683,shade);
        bed(.295,2.319,.178,1.092,1);
        curb(w+.658,w+.73,.184,3.84,12);
      }
      return;
    case 141162:
      if(i===24){
        flags(.267,2.229,1.286,4.754,4,paving,true);
        flags(5.605,6.981,.137,4.813,5,shale);
        flags(8.101,9.643,.151,4.771,5,buff);
        flags(15.642,17.108,.153,4.691,5,stone);
        bed(2.761,4.888,.404,1.619,0);
        flat(2.659,5.197,1.691,4.916,.154,shade);
        treeCourt(10.369,14.967,4.917,12.921,3.244,.833);
        bed(17.841,w-.139,.328,1.591,2);
        for(const x of [5.316,7.551,15.317])curb(x,x+.069,.13,4.736,18);
      }else if(i===26)bed(.185,w-.197,.413,1.621,3);
      else if(i===30)flags(1.053,2.933,1.284,2.428,2,buff,true);
      else if(i===32)flags(.606,w-.41,.192,3.663,4,paving);
      return;
    case 140914:
      if(i===7){
        flags(.112,1.909,1.292,3.875,3,stone);
        flags(2.266,3.754,.177,3.941,4,buff);
      }else if(i===9){
        flat(.153,w-.127,.266,4.934,.158,shade);
        bed(.381,w-.223,.437,1.518,0);
      }else if(i===11){
        flags(.343,1.949,.166,3.823,4,buff);
        treeCourt(2.383,w-.071,3.763,4.248,2.692,.741);
        bed(2.529,4.79,.294,1.201,2);
      }else if(i===15)flags(.842,2.737,1.291,3.94,3,shale,true);
      else if(i===19){
        flags(.311,2.224,1.297,3.981,3,paving);
        bed(2.817,w-.256,.355,1.974,3);
      }
      return;
    case 141261:
      if(i===3){
        flags(.441,2.353,1.278,4.992,4,buff,true);
        treeCourt(2.716,w-.103,4.883,3.965,3.324,.659,shade);
        bed(3.241,w-.218,.367,1.212,1);
      }
      return;
    case 140916:
      if(i===11)flags(1.221,2.545,.141,4.614,5,paving);
      if(i===13){
        flat(.14,w-.123,.936,6.487,.155,lawn);
        bed(.218,w-.161,1.117,2.244,0);
      }
      if(i===15){
        flags(.198,2.014,1.278,5.302,4,buff,true);
        bed(2.549,w-.147,.574,1.914,2);
      }
      if(i===17){
        treeCourt(.172,2.668,3.63,1.388,2.54,.682,shade);
        flags(3.413,4.992,.143,3.614,4,paving);
        flags(6.05,7.912,1.281,3.521,3,buff);
        bed(8.694,w-.193,.882,2.361,1);
      }
      return;
    case 140987:
      if(i===8){
        flags(2.762,4.421,.14,7.232,7,stone);
        treeCourt(.097,2.391,7.164,1.173,4.91,.697,shade);
      }else if(i===10)bed(.057,w-.092,.239,2.624,3);
      else if(i===12){
        flags(.209,2.09,1.267,7.317,6,buff,true);
        flat(2.448,w-.024,.119,7.223,.159,lawn);
        bed(2.695,w-.213,.561,2.372,2);
        curb(2.211,2.323,.266,7.166,26);
      }
      return;
    case 141238:
      if(i===10){
        flags(2.421,4.301,1.268,3.853,3,buff,true);
        treeCourt(4.596,w-.087,3.943,5.63,2.643,.676);
        bed(.189,2.021,.367,1.416,0);
      }else if(i===12){
        flags(.308,2.283,1.277,2.783,2,shale,true);
        flags(3.501,4.786,.186,2.742,3,paving);
      }else if(i===16){
        flags(.629,2.113,.166,2.898,3,buff);
        flags(9.012,10.39,.177,2.809,3,paving);
        bed(3.173,5.317,.899,2.184,2);
        bed(5.814,8.028,.345,1.424,1);
      }
      return;
    case 140221: // 13 & 15 St Andrew. Hard-surfaced apron at the parking lane.
      if(i!==4)return;
      flat(.012,w-.023,.023,4.897,.155,shale);
      flags(.068,4.965,.121,4.864,4,paving,true);
      flags(5.364,7.084,.048,4.848,5,buff);
      flags(7.902,9.421,1.198,4.821,4,paving);
      flags(9.722,w-.109,.12,4.817,4,paving,true);
      curb(7.417,7.559,.151,4.84,17);
      flat(5.002,5.263,2.033,3.149,.164,lead);
      for(let j=0;j<12;j++)flat(5.015,5.248,2.072+.087*j,2.106+.087*j,.168,edge);
      return;
    case 140979: // 44–46 Cecil. Setback differs between the shared entry and side wing.
      if(i===9){
        flat(.013,w-.014,.05,5.12,.154,shale);
        flags(.197,1.584,.07,5.103,5,buff);
        flags(1.948,3.394,1.2,5.108,4,stone);
        curb(1.689,1.834,.109,5.091,21);
      }else if(i===11){
        treeCourt(.044,w-.031,6.439,1.722,4.248,.719,shade);
        bed(.166,w-.167,.467,1.512,1);
      }else if(i===13){
        flat(.019,w-.02,.078,5.37,.156,lawn);
        flags(w-1.147,w-.05,.062,5.316,5,buff);
        bed(.191,w-1.329,.519,1.483,0);
      }
      return;
    case 140992: // Baldwin south, mixed paving and two narrow plant strips.
      if(i!==13)return;
      flat(.014,w-.021,.034,6.013,.155,paving);
      flags(.103,2.142,.221,5.956,5,stone,true);
      flags(2.74,4.28,1.167,5.946,5,buff);
      flags(5.162,6.797,.139,5.964,5,paving);
      for(const x of [2.323,4.591,7.066])curb(x,x+.138,.178,5.968,26);
      flat(7.377,w-.183,.31,5.884,.158,shade);
      flags(9.179,10.201,.959,5.886,5,buff);
      bed(7.472,9.092,.565,1.598,1);
      bed(10.262,w-.192,1.017,1.998,2);
      return;
    case 141044: // 162 Huron, chamfer back to the north path
      if(i===5)flags(.262,w-.226,.092,4.719,4,paving);
      if(i===7){
        treeCourt(.021,w-.038,3.608,1.781,2.027,.569,shade);
        curb(.064,.197,.091,3.563,15,shale);
      }
      return;
    case 141059: // 132–134 Huron. Two paved aprons and two crowns in
      // the 2025 image. The bins by the curb change with collection day.
      if(i===4){
        treeCourt(.011,1.201,4.117,.634,3.543,.571,buff);
        flags(1.236,2.596,.937,4.132,4,paving,true);
        curb(2.611,2.828,.207,4.103,10,shale);
        flags(2.846,w-.021,.332,4.091,3,buff);
      }else if(i===6){
        flags(.026,2.075,.924,4.832,4,buff,true);
        treeCourt(2.114,4.731,4.843,3.772,2.341,.724,shade);
        bed(2.251,3.546,.809,1.491,1);
        curb(4.725,4.909,.085,4.793,12,shale);
        flags(4.931,w-.017,.843,4.825,5,paving);
      }else if(i===8){
        flags(.019,1.113,.132,4.124,4,buff);
        flags(1.135,2.803,.284,4.127,5,paving,true);
        curb(2.821,2.985,.117,4.116,11,edge);
        flags(3.009,w-.022,.136,4.114,4,buff);
      }
      return;
    case 141062:
      if(i===15){
        flags(.023,1.039,.126,3.87,4,stone);
        flags(1.214,2.504,.097,3.987,5,paving);
        flat(2.605,w-.019,.055,3.936,.155,shade);
      }else if(i===17){
        treeCourt(.022,4.076,4.872,2.196,3.06,.676);
        bed(.247,2.282,.414,1.381,2);
        flags(4.793,6.224,1.204,4.833,4,buff);
      }else if(i===1){
        flags(.23,1.546,1.194,4.09,3,paving);
        flat(1.704,w-.027,.041,4.124,.158,lawn);
        curb(1.603,1.723,.023,4.087,18);
      }
      return;
    case 141067:
      if(i!==11)return;
      flags(.337,1.697,.136,5.913,6,paving);
      treeCourt(1.892,w-.058,5.988,3.117,3.633,.689,shade);
      bed(2.011,3.912,.457,1.453,3);
      return;
    case 141113:
      if(i!==3)return;
      flat(.014,w-.032,.062,4.816,.154,shade);
      flags(.478,2.104,.131,4.795,5,buff);
      flags(3.376,4.685,1.146,4.756,4,paving);
      curb(.291,.416,.265,4.777,19,stone);
      bed(2.087,3.474,.441,1.53,1);
      return;
    case 141167:
      if(i!==6)return;
      flat(.028,w-.011,.038,4.57,.155,shale);
      flags(.69,2.06,.076,4.555,4,stone);
      curb(.379,.509,.12,4.503,17);
      treeCourt(-3.873,-.034,4.359,-1.452,3.271,.634,shade);
      return;
    case 141239:
      if(i!==3)return;
      flags(.371,1.902,.128,6.522,6,buff);
      treeCourt(2.123,w-.087,6.524,3.093,4.06,.771,shade);
      curb(1.978,2.127,.134,6.433,24);
      bed(4.442,w-.268,.429,1.513,2);
      return;
    case 141258: // 138 D'Arcy. Front wall 3.8 m from the public walk.
      if(i!==1)return;
      flat(.013,w-.028,.088,3.614,.155,shale);
      flags(3.874,6.292,.051,3.364,3,paving,true);
      flat(6.372,11.584,.141,3.368,.168,loam);
      curb(6.266,6.369,.177,3.364,14,shale);
      return;
    case 141260:
      if(i!==2)return;
      flat(.038,w-.025,.073,4.384,.155,lawn);
      flags(.547,1.801,.119,4.307,4,paving);
      flags(7.548,8.748,1.151,4.223,4,buff);
      treeCourt(2.052,6.977,4.338,4.742,3.013,.733,shade);
      bed(2.279,4.226,.354,1.453,0);
      curb(7.121,7.26,.119,4.185,18);
      return;
    case 141262:
      if(i===7){
        flat(.02,w-.033,.111,6.319,.156,buff);
        flags(w*.75-.806,w*.75+.806,1.228,6.232,5,paving);
        flat(.092,2.47,.644,6.203,.158,paving);
        for(let y=.741;y<6.027;y+=.954)flat(.107,2.452,y,y+.018,.161,shale);
      }else if(i===11){
        flat(.034,w-.036,.042,6.456,.155,lawn);
        flags(2.416,4.004,.054,6.389,6,stone);
        // Only the path under 121 reaches its threshold. The second
        // grey stripe used to run directly into the solid party wall.
        flat(.093,2.183,.273,6.083,.159,shade);
        bed(.178,2.007,.451,1.346,1);
        curb(2.211,2.312,.323,6.184,21,shale);
        curb(4.217,4.347,.119,6.33,24);
        bed(4.497,w-.164,.599,1.671,0);
      }
  }
}
