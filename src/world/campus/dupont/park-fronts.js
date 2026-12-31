import { B,v,M,X,Y,Z,face,tri,panel,quad,rod,pipe,line,arc,ellipse,ring,plate,span,place,group,cream,lead,iron,zinc,ink,brass,oak,stone,lamp,glazing,paint,wall,glass,band,chalk,chimney,
  concrete,sill,gravel,soil,roofBrown,gable,shingles,redbrick,timber,moss,bark,ochre,
  opening,shrub,species,border,porch,light,setts,cornerLots,block,turf,tar,section,courses,ridge,
  casement,lift,stacks,handle,doorWing,stairs,porcelain,mahogany,honey,soot,bedrock,slate,
  seam,pier,flax,pewter,planks,yardRail,palisade,oriel } from './park-detail.js';
import { vehicle } from '../spadina-north/parking.js';
// Jean Sibelius Square seen from Bernard. C2290825 and C4108093 expose
// both Wells verandas; C3248273 shows the change of masonry at the party
// line of 9 and 11. The 30/32 corner is based on C9302254.
import { Tree } from '../landscape/grove.js';
import { Norway,Sugar,Linden,Plane,Elm,Oak,Birch,Fir,Chestnut } from '../landscape/tree-sites.js';
const red=new M(0x8d4938,.0215), russet=new M(0xad5b39,.0215),
  plum=new M(0x74282a,.278), daffodil=new M(0xb5915e,.0215),
  coffee=new M(0x422f2a,.288), sienna=new M(0x834338,.0215),
  buff=new M(0xc7bb96,.0212), plaster=new M(0xd1c6bf,.0212),
  paleBrick=new M(0xc8c4af,.0215), vermilion=new M(0x9f3122,.284),
  pewterWall=new M(0x6a7276,.0216), green=new M(0x26422d,.38);
function rail(a,b,y,z,h,m){
  for(const t of [z+.087,h-.062])B(a,y-.037,t,b,y+.043,t+.071,m);
  const n=Math.ceil((b-a)/.141);
  for(let j=1;j<n;j++){
    const x=a+(b-a)*j/n;
    B(x-.022,y-.026,z+.144,x+.022,y+.03,h,m);
  }
}
function dormer(x,y,z,w,h,d,m){
  const a=x-w*.5,b=a+w;
  place(v(a,y),X,()=>{
    casement(0,w,z,z+h,w*.5,w-.408,z+.102,z+h-.128,m,porcelain,2,.498,.152,.758);
    B(-.022,0,z,.097,d,z+h,m);B(w-.099,0,z,w+.021,d,z+h,m);
    B(-.186,-.208,z+h-.089,w+.184,d,z+h,lead);
    gable(w*.5,-.116,z+h,w+.103,.607,d+.137,m,shingles,cream,false);
  });
}
function wellsOne(){
  section(357614,(h,r)=>{
    const z=6.367;
    courses(r,z,red,(w,i)=>{
      if(i===7||i===11){
        const left=i===7,x=left?1.048:w-1.072,centre=left?3.886:1.443;
        doorWing(left?0:w-2.121,left?2.037:w,3.711,x,1.144,.936,3.472,red,ink,coffee);
        stairs(357614,r,i,x,1.612,5,.936,1.459,sill,left?[-1]:[1],lead);
        casement(left?2.037:0,left?w:w-2.121,.014,3.711,centre,left?2.917:2.381,1.524,3.361,red,ink,3,.763,.218);
        casement(left?0:w-2.121,left?2.037:w,3.711,z,x,1.133,4.014,5.994,red,ink,1,.458);
        casement(left?2.037:0,left?w:w-2.121,3.711,z,centre,2.489,4.102,5.927,timber,ink,2,.457,.35);
        oriel(centre,-.041,3.718,6.206,1.311,.414,ink);
        for(const u of [x-.936,x+.94]){
          B(u-.092,-1.421,.129,u+.103,-1.214,3.549,coffee);
          B(u-.163,-1.48,.127,u+.164,-1.18,1.336,red);
        }
        B(-.079,-1.619,3.52,w+.07,.159,3.747,ink);
        dormer(centre,.121,z,2.817,1.228,2.437,shingles);
        return true;
      }
      if(i===6||i===0||i===5){
        stacks(w,z,red,timber,i===6?[1.433,4.932,7.334,10.838,14.816]:i===0?[2.021,6.716,9.557]:[2.13,5.843],[[1.389,3.063],[4.157,5.743]]);
        return true;
      }
      return false;
    });
    ridge(-90.912,-78.522,1177.128,1194.037,z,1.962,4.318,shingles);
    chimney(-83.993,1187.158,z,8.891,.663,red);
    border([-84.967,1195.746],[-84.902,1201.226],species.Yew,.955,1.136,1.191);
    vehicle(-92.226,1198.713,3,0x504f4e);
    B(-93.613,1192.521,.117,-90.54,1202.093,.16,tar);
  });
}
function wellsFive(){
  section(357546,(h,r)=>{
    const z=6.81;
    courses(r,z,sienna,(w,i)=>{
      if(i===22||i===2){
        const five=i===22,x=five?3.417:1.439,stop=five?4.612:w;
        const f=five?1.349:1.201;
        doorWing(five?2.058:0,five?stop:2.475,4.079,x,1.157,f,3.816,sienna,cream,five?plum:coffee);
        if(five)lift(0,2.058,.014,4.079,1.087,.721,2.356,3.692,sienna,cream);
        else lift(2.475,w,.014,4.079,2.996,.639,2.598,3.547,sienna,cream);
        stairs(357546,r,i,x,1.644,6,f,1.227,five?stone:bedrock,[-1,1],porcelain);
        B(.042,-1.222,.118,stop-.026,.082,f-.088,five?bedrock:sienna);
        B(-.053,-1.263,f-.091,stop+.023,.104,f-.017,chalk);
        const columns=five?[.122,2.268,4.488]:[.173,4.883];
        for(const u of columns){
          B(u-.095,-1.223,f-.062,u+.092,-1.027,4.109,porcelain);
          B(u-.143,-1.258,3.882,u+.147,-.974,4.066,cream);
          B(u-.166,-1.302,f-.027,u+.166,-.972,f+.217,cream);
          if(!five)B(u-.227,-1.386,.122,u+.239,-.954,f+.583,bedrock);
        }
        rail(five?.172:2.251,five?2.531:4.797,-1.135,f,f+.973,porcelain);
        B(-.078,-1.343,3.946,stop+.094,.064,4.309,cream);
        B(-.147,-1.462,4.264,stop+.165,.037,5.303,slate);
        for(let t=4.312;t<5.29;t+=.191)B(-.151,-1.483,t,stop+.172,-1.346,t+.029,lead);
        place(v(0,-1.297),X,()=>{
          casement(0,stop,5.197,z,stop*.5,stop-.289,5.247,6.701,porcelain,porcelain,five?4:6,five?0:.513,.223);
          for(const u of [.008,stop-.087])B(u,0,5.191,u+.087,1.362,z,cream);
          B(.01,.993,5.258,stop-.01,1.362,z,flax);
          B(-.11,-.357,z-.102,stop+.112,1.334,z+.079,shingles);
          if(!five)for(let u=.391;u<stop-.204;u+=.369)B(u,.019,5.774,u+.029,.068,6.598,cream);
        });
        panel(0,stop,0,4.079,z,sienna);
        if(five){
          const u=(stop+w)*.5;
          casement(stop,w,.014,1.284,u,1.103,.312,1.066,bedrock,cream,2,0,.041);
          lift(stop,w,1.284,4.079,u,1.379,1.99,3.702,sienna,sill,2);
          casement(stop,w,4.079,z,u,1.529,4.934,6.592,sienna,cream,2,.483,.201);
          oriel(u,-.015,4.184,6.795,.91,.477,porcelain);
        }
        light(five?2.46:2.213,-.174,3.493,.061);
        dormer(five?4.274:.916,.277,z,2.314,1.388,2.722,shingles);
        return true;
      }
      if(i===0){
        casement(0,w,.014,1.288,1.589,1.247,.337,1.092,bedrock,chalk,2,0,.085);
        lift(0,w,1.288,4.149,1.653,1.664,1.978,3.723,sienna,chalk,1);
        casement(0,w,4.149,z,1.665,1.913,4.816,6.559,sienna,porcelain,2,.587,.213);
        oriel(1.656,-.058,4.191,6.803,1.034,.641,cream);
        return true;
      }
      if(i===5||i===21||i===18){
        stacks(w,z,sienna,cream,i===18?[1.329,4.232]:[1.892,6.098,9.647],[[1.708,3.317],[4.741,6.262]],1.021);
        return true;
      }
      return false;
    });
    ridge(-108.119,-93.299,1178.991,1194.282,z,2.153,4.193,shingles);
    chimney(-100.263,1187.725,z,9.294,.593,sienna);
    border([-99.313,1196.092],[-99.341,1201.394],species.Box,.914,1.102,1.04);
    border([-107.506,1196.228],[-105.934,1196.249],species.Yew,.8,1.22,1.253);
  });
}
function wellsNine(){
  section(359968,(h,r)=>{
    const z=6.379;
    courses(r,z,russet,(w,i)=>{
      if(i===13){
        for(const [u,s,m,paint,trim]of [[0,1,russet,vermilion,ink],[w,-1,paleBrick,porcelain,sill]]){
          const a=s>0?0:w*.5,b=s>0?w*.5:w,x=u+s*4.931,c=u+s*1.683;
          const p=s>0?3.191:w*.5,q=s>0?w*.5:w-3.17;
          doorWing(p,q,3.823,x,1.106,.952,3.241,m,trim,paint);
          stairs(359968,r,i,x,1.586,5,.952,1.627,stone,[s*-1]);
          casement(p,q,3.823,z,x,1.131,4.838,5.606,m,sill,1,0,.083);
          const l=s>0?a:q,t=s>0?p:b;
          casement(l,t,.014,3.823,c,1.966,1.332,3.28,m,trim,2,.5);
          casement(l,t,3.823,z,c,1.847,4.061,6.014,m,trim,2,.498);
          oriel(c,-.058,.278,3.711,1.411,.625,trim);
          oriel(c,-.058,3.712,6.277,1.411,.625,trim);
          const n=x-s*1.016;
          B(n-.226,-1.782,.141,n+.224,-1.336,1.772,m);
          B(n-.261,-1.825,1.734,n+.271,-1.312,1.818,sill);
          pipe(n,-1.553,1.817,2.082,.117,ink,9);
          rod(v(n,-1.553,2.082),v(n,-1.553,2.327),.112,ink,9,.264);
          pipe(n,-1.553,2.312,2.38,.27,iron,9);
          dormer(u+s*2.242,.621,z,2.461,1.306,2.661,roofBrown);
        }
        B(3.009,-1.767,3.457,w-3.03,.127,3.734,seam);
        B(2.956,-1.883,3.713,w-2.993,.149,3.812,lead);
        gable(w*.5,-1.754,3.823,6.066,.651,1.826,slate,shingles,sill,false);
        return true;
      }
      if(i===0||i===12||i===9||i===5){
        stacks(w,z,i===0||i===5?paleBrick:russet,sill,w<6?[1.153,w-1.228]:[1.724,4.465,8.005],[[1.482,3.153],[4.293,5.941]]);
        return true;
      }
      if(i<7){panel(0,w,0,.014,z,paleBrick);return true}
      return false;
    });
    ridge(-121.373,-109.144,1177.795,1192.368,z,1.992,4.709,shingles);
    chimney(-114.943,1187.78,z,8.827,.637,red);
  });
}
function wellsFifteen(){
  section(357634,(h,r)=>{
    const z=6.979;
    courses(r,z,red,(w,i)=>{
      if(i===11){
        for(const [a,b,c,x]of [[0,w*.5,1.218,3.811],[w*.5,w,w-1.237,w-3.592]]){
          doorWing(a===0?a:w-2.387,a===0?2.399:b,4.236,c,1.253,1.178,3.907,red,ink,coffee);
          stairs(357634,r,i,c,1.609,6,1.178,1.73,pewterWall,[a===0?-1:1]);
          lift(a===0?2.399:a,a===0?b:w-2.387,.014,4.236,x,2.398,1.776,3.737,red,cream,2);
          casement(a,b,4.236,z,x,2.217,4.73,6.631,slate,cream,2,.603,.519);
          B(a,-1.91,4.029,b,.148,4.196,coffee);
          rail(a+.084,b-.095,-1.77,4.169,5.142,coffee);
          B(a+.137,-1.819,.136,b-.117,.107,1.159,red);
          for(const u of [a+.204,b-.191])pipe(u,-1.558,1.125,4.066,.156,cream,9);
          gable(x,-.202,z,3.971,1.891,3.472,slate,roofBrown,porcelain);
        }
        return true;
      }
      if(i===0||i===3||i===5){
        stacks(w,z,red,coffee,i===0?[1.312,5.633,8.997,13.62]:[1.332,w-1.317],[[1.82,3.55],[4.636,6.376]],1.269);
        return true;
      }
      return false;
    });
    ridge(-132.882,-121.521,1174.734,1191.973,z,1.624,3.911,roofBrown);
    chimney(-130.722,1182.837,z,8.763,.912,red);
  });
}
function wellsThirty(){
  section(357742,(h,r)=>{
    const z=6.722;
    courses(r,z,daffodil,(w,i)=>{
      if(i===1){
        casement(0,6.81,.014,3.677,3.74,4.603,1.486,3.424,daffodil,coffee,6,.802,.204);
        for(const j of [0,1,2])B(.987,-.067,.187+j*.379,6.343,.019,.312+j*.379,sill);
        doorWing(6.81,w,3.677,8.653,1.391,.682,3.187,daffodil,coffee,green);
        stairs(357742,r,i,8.653,1.547,3,.682,.762,honey,[]);
        light(7.614,-.138,2.485);
        for(const [a,b,x]of[[0,6.807,3.74],[6.807,w,8.429]])
          casement(a,b,3.677,z,x,a?1.717:2.657,4.247,6.28,buff,coffee,a?2:3,.704,.229);
        for(const x of [.225,1.747,5.731,6.733,9.84])B(x-.06,-.077,3.637,x+.062,.026,z,coffee);
        gable(3.76,-.099,z,6.074,1.436,4.684,buff,shingles,coffee,false);
        return true;
      }
      if(i===3){
        casement(0,w,.014,3.655,2.671,4.566,1.508,3.451,daffodil,coffee,7,.779,.191);
        for(let j=0;j<7;j++){
          const z=.191+j*.182;
          B(.196,-.084,z,w-.183,.041,z+.158,j===2||j===5?pier:sill);
          for(const x of [1.132,3.42,4.29])B(x+(j%2)*.21,-.096,z,x+.035+(j%2)*.21,.012,z+.163,bedrock);
        }
        casement(0,w,3.655,z,2.622,2.201,4.749,6.415,buff,coffee,3,.684,.313);
        B(-.086,-.134,3.617,w+.12,.061,3.803,coffee);
        for(const x of [.072,1.359,2.638,3.847,w-.132])B(x-.059,-.069,3.765,x+.055,.049,x===2.638?4.78:z,coffee);
        B(.065,-.119,4.576,w-.028,.035,4.711,coffee);
        gable(w*.5,-.072,z,w+.114,1.664,4.188,buff,slate,coffee,false);
        for(const x of [.837,1.695,2.68,3.613,4.523])B(x-.051,-.132,z,x+.05,-.069,z+1.535*(1-Math.abs(x-w*.5)/(w*.5)),coffee);
        return true;
      }
      if(i===8){
        for(const [a,b,x]of [[0,3.721,1.794],[3.721,w,5.507]]){
          casement(a,b,.014,3.964,x,2.454,1.532,3.377,daffodil,coffee,3,.777,.282);
          casement(a,b,3.964,z,x,2.369,4.493,6.474,buff,coffee,3,0,.156);
          B(a,-.078,3.913,b,.064,4.017,coffee);
        }
        B(2.993,-.399,4.082,3.871,.024,4.634,porcelain);
        for(let y=4.119;y<4.58;y+=.074)B(3.05,-.417,y,3.816,-.37,y+.033,pewter);
        return true;
      }
      if(i===11||i===0){
        stacks(w,z,daffodil,coffee,i===0?[1.015,4.597,7.339]:[2.055,4.82,8.613,11.617,13.541],[[1.34,3.056],[4.406,6.218]],1.476);
        return true;
      }
      return false;
    });
    ridge(-186.972,-169.19,1214.446,1224.146,z,1.359,4.874,slate);
    for(const [a,b]of [[[-186.576,1213.26],[-179.242,1213.26]],[[-177.106,1213.09],[-170.429,1213.09]],[[-170.429,1213.09],[-166.28,1216.917]],[[-166.28,1216.917],[-166.28,1223.657]]]){
      span(a,b,w=>{
        B(0,-.081,.119,w,.123,.655,red);
        B(-.048,-.141,.643,w+.035,.144,.727,honey);
        for(let x=.503;x<w-.181;x+=1.387)B(x,-.091,.279,x+.111,.128,.518,buff);
      });
    }
    border([-168.046,1216.948],[-168.046,1223.218],species.Box,.89,1.521,1.656);
    border([-176.588,1213.432],[-171.459,1213.432],species.Hosta,.621,.766,.866);
  });
}
function brunswickPair(){
  section(357826,(h,r)=>{
    const z=6.309;
    courses(r,z,russet,(w,i)=>{
      if(i===7){
        doorWing(0,w,3.839,1.201,1.21,1.112,3.612,russet,cream,plum);
        stairs(357826,r,i,1.201,1.692,5,1.112,1.286,stone);
        lift(0,w,3.839,z,1.184,1.071,4.172,5.943,russet,cream);
        B(-.039,-1.448,3.784,w+.076,.117,3.979,lead);
        return true;
      }
      if(i===1){
        lift(0,w,.014,3.819,2.527,2.952,1.64,3.437,russet,sill,3);
        lift(0,3.666,3.819,z,2.219,1.822,4.191,5.798,russet,sill,2);
        lift(3.666,w,3.819,z,4.726,.913,4.191,5.798,russet,sill);
        gable(2.032,-.098,z,4.165,1.785,4.211,russet,roofBrown,chalk);
        return true;
      }
      if(i===5||i===6){stacks(w,z,russet,timber,i===5?[1.5,3.661,6.474]:[3.229,8.464,11.644],[[1.594,3.298],[4.233,5.839]]);return true}
      return false;
    });
    ridge(-185.824,-169.848,1224.513,1233.36,z,1.548,3.275,roofBrown);
    chimney(-174.417,1225.651,z,8.22,.629,russet);
  });
  section(357820,(h,r)=>{
    const z=6.628;
    courses(r,z,bark,(w,i)=>{
      if(i===2){
        doorWing(0,w,3.742,1.293,1.368,1.004,3.461,bark,chalk,coffee);
        stairs(357820,r,i,1.293,1.827,5,1.004,1.522,concrete,[-1],coffee);
        casement(0,w,3.742,z,1.369,1.601,4.109,6.201,bark,chalk,2,.715);
        B(-.038,-1.636,3.686,w+.017,.071,3.776,coffee);
        gable(1.394,-1.578,3.772,2.868,.616,1.634,buff,slate,coffee,false);
        return true;
      }
      if(i===4){
        casement(0,w,.014,3.872,2.448,3.233,1.239,3.452,bark,cream,3,.792);
        casement(0,w,3.872,z,2.414,2.926,4.333,6.053,bark,cream,3,.777);
        oriel(2.442,-.017,.247,3.862,1.881,.641,cream);
        dormer(2.141,1.326,z,2.775,1.247,3.138,slate);
        return true;
      }
      if(i===0){stacks(w,z,bark,chalk,[1.756,5.449,7.259],[[1.351,3.026],[4.106,5.849]],1.081);return true}
      return false;
    });
    ridge(-186.101,-169.229,1233.96,1242.597,z,1.664,3.153,slate);
    chimney(-176.426,1241.027,z,8.893,.744,bark);
  });
}
function brunswick460(){
  section(357830,(h,r)=>{
    const z=6.152;
    courses(r,z,bark,(w,i)=>{
      if(i===1){
        doorWing(5.395,w,3.722,6.923,1.346,.989,3.295,bark,cream,mahogany);
        stairs(357830,r,i,6.923,1.753,5,.989,1.614,bedrock);
        casement(0,5.395,.014,3.722,2.667,2.838,1.371,3.334,bark,cream,3,.718,.284);
        for(const [a,b,x]of[[0,5.389,2.562],[5.389,w,6.937]])casement(a,b,3.722,z,x,2.751,4.086,5.912,plaster,mahogany,3,0,.162);
        B(-.121,-.483,3.496,w+.119,.127,3.719,coffee);
        gable(6.99,-.351,3.73,3.399,.573,1.495,plaster,slate,coffee,false);
        gable(2.494,-.224,z,4.849,1.689,4.214,plaster,slate,coffee,false);
        return true;
      }
      if(i===2||i===3){
        stacks(w,z,bark,cream,i===2?[2.664,5.631,14.123]:[1.561,4.141,7.329],[[1.633,2.788],[4.348,5.448]],.756);
        B(0,-.026,3.419,w,.171,3.679,plaster);
        return true;
      }
      return false;
    });
    ridge(-185.94,-169.888,1243.121,1252.074,z,1.478,2.647,slate);
    chimney(-172.284,1251.364,z,8.661,.817,bark);
  });
}
function brunswick462(){
  // C3989884. The one large wood-and-glass opening and the dark steel
  // canopy continue onto the rubbed stone base. Four recessed downlights.
  section(357886,(h,r)=>{
    const z=6.389;
    courses(r,z,red,(w,i)=>{
      if(i===2){
        doorWing(0,2.84,3.696,1.549,1.645,.922,3.272,red,coffee,coffee,pewter);
        B(1.823,.007,1.014,1.897,.184,3.225,coffee);
        stairs(357886,r,i,1.549,2.051,4,.922,1.166,pewterWall,[]);
        for(let j=0;j<4;j++)B(.211,-2.175+j*.287,.107,.472,-.022,.696+.156*j,bedrock);
        line('462',.417,-.048,2.732,.514,.177,porcelain,1);
        casement(2.84,w,.014,3.696,5.398,3.681,1.512,3.21,bedrock,coffee,1,0,.285,1.439);
        for(const x of [4.296,6.651])B(x,-.011,1.557,x+.071,.137,3.162,coffee);
        for(const [a,b,t] of [[2.86,3.49,3.682],[7.293,w-.026,3.682],[3.511,7.277,1.41]]){
          for(let j=0;j<15;j++){
            const z=.203+j*.236;
            if(z+.18>t)break;
            B(a,-.039,z,b,.022,z+.207,j%3===1?pewterWall:bedrock);
            if(b-a>2)for(let x=a+.319+(j%2)*.293;x<b;x+=.69)B(x,-.049,z,x+.017,-.019,z+.212,sill);
          }
        }
        casement(0,3.357,3.696,z,1.658,1.932,4.341,5.687,plaster,ink,3,0,.283);
        casement(3.357,w,3.696,z,5.367,2.758,4.059,5.963,plaster,ink,3,0,.105);
        B(-.083,-.542,3.579,w+.089,.075,4.033,ink);
        for(const u of [.985,2.229,4.531,6.644])pipe(u,-.311,3.564,3.582,.056,lamp,8);
        for(const u of [3.955,6.77])B(u-.084,-.262,4.014,u+.086,.018,5.746,lead);
        gable(5.36,-.158,5.997,3.326,2.169,3.314,plaster,slate,ink,false);
        return true;
      }
      if(i===3||i===0){stacks(w,z,red,ink,i===3?[1.512,4.527,12.694]:[1.647,4.852,6.81],[[1.339,3.146],[4.306,5.751]],1.081);return true}
      return false;
    });
    ridge(-185.534,-169.838,1253.955,1262.068,z,1.149,3.818,shingles);
    chimney(-176.528,1260.718,z,8.259,.552,sienna);
    border([-168.331,1257.351],[-168.311,1261.478],species.Hosta,.619,.746,.512);
  });
}
function brunswickNorth(){
  section(357844,(h,r)=>{
    const z=6.511;
    courses(r,z,red,(w,i)=>{
      if(i===2){
        doorWing(0,w,3.791,1.276,1.196,.756,3.291,red,cream,green);
        stairs(357844,r,i,1.276,1.936,4,.756,1.252,concrete,[],iron);
        for(const u of [.424,2.134]){
          B(u-.24,-.103,.743,u+.231,.086,3.112,porcelain);
          for(let j=0;j<7;j++)panel(u-.144,u+.153,-.109,1.32+j*.211,1.505+j*.211,glazing(-7));
          B(u-.012,-.139,1.292,u+.011,-.084,2.83,cream);
        }
        arc(1.273,-.25,2.852,1.086,.53,.084,cream,12);
        gable(1.274,-1.253,3.253,2.832,.831,1.389,porcelain,lead,cream,false);
        casement(0,w,3.791,z,1.296,1.489,4.157,6.089,red,porcelain,2,.541);
        return true;
      }
      if(i===3||i===4||i===5){
        casement(0,w,.014,3.741,w*.5,w-.391,1.236,3.288,red,porcelain,i===4?3:2,.757,.203);
        casement(0,w,3.741,z,w*.5,w-.177,4.144,6.166,red,porcelain,i===4?3:2,.773,.193);
        B(-.071,-.096,3.532,w+.083,.061,3.734,lead);
        return true;
      }
      if(i===0){stacks(w,z,red,cream,[1.234,3.526,6.468],[[1.736,3.241],[4.37,5.947]],1.22);return true}
      return false;
    });
    ridge(-185.904,-169.324,1262.592,1270.816,z,1.56,3.138,slate);
    chimney(-180.521,1269.741,z,8.064,.744,red);
  });
  section(357796,(h,r)=>{
    const z=4.792;
    courses(r,z,sienna,(w,i)=>{
      if(i===4){
        doorWing(0,2.654,z,1.479,1.266,.813,3.247,sienna,sill,ink);
        stairs(357796,r,i,1.479,1.83,4,.813,1.056,stone,[1]);
        lift(2.654,w,.014,z,5.153,3.224,1.25,3.262,sienna,chalk,3);
        oriel(5.137,-.05,.229,3.713,1.721,.683,sill);
        B(-.056,-.427,3.651,w+.035,.119,3.796,coffee);
        dormer(3.134,.256,z,2.819,1.116,2.81,slate);
        return true;
      }
      if(i===0||i===6||i===7){stacks(w,z,sienna,cream,i===0?[1.894,5.019,7.66]:i===6?[.51]:[1.876,6.021,8.719,11.635],[[1.324,3.076]],1.234);return true}
      return false;
    });
    ridge(-185.717,-168.674,1271.205,1280.246,z,1.366,3.647,slate);
    chimney(-175.978,1272.169,z,6.287,.853,sienna);
  });
}
// The two irregular corner lots are listed in ARA's survey, p.192.
// A wide return to Kendal is legible in the ortho but the trim is inferred.
function northGables(){
  section(357780,(h,r)=>{
    const z=5.619;
    courses(r,z,paleBrick,(w,i)=>{
      if(i===6){
        const x=9.773;
        doorWing(7.424,w,3.381,x,1.387,.897,3.211,paleBrick,moss,mahogany);
        stairs(357780,r,i,x,1.928,4,.897,1.37,concrete);
        for(const [a,b,c]of[[0,3.53,2.054],[3.53,7.424,5.322]])
          lift(a,b,.014,3.381,c,2.141,1.352,2.984,paleBrick,moss,2);
        for(const [a,b,c]of[[0,3.53,2.061],[3.53,7.424,5.329],[7.424,w,x]])
          casement(a,b,3.381,z,c,1.707,3.758,5.288,paleBrick,moss,2,.53);
        for(const x of [8.269,11.445])pipe(x,-1.282,.149,3.248,.119,cream,8);
        B(7.726,-1.496,3.145,11.892,.071,3.362,moss);
        return true;
      }
      if(i===8){
        casement(0,w,.014,3.415,w*.5,3.276,1.149,2.878,red,cream,3,.708);
        casement(0,w,3.415,z,w*.5,1.956,3.672,5.219,red,cream,2,.489);
        gable(w*.5,-.105,z,w+.216,1.66,3.754,red,slate,cream);
        return true;
      }
      if([2,5,9,12].includes(i)){stacks(w,z,paleBrick,moss,[1.576,w-1.718],[[1.443,2.957],[3.841,5.15]],1.216);return true}
      return false;
    });
    ridge(-146.07,-128.488,1306.689,1314.536,z,1.357,3.173,slate);
    chimney(-137.121,1312.503,z,7.658,.718,red);
    yardRail([-134.104,1302.773],[-126.217,1302.773],.157,.948,iron);
    border([-133.295,1303.49],[-127.231,1303.49],species.Spirea,1.147,1.102,1.09);
    palisade([-126.196,1302.852],[-126.196,1311.634],1.435,timber);
  });
  section(360002,(h,r)=>{
    const z=6.134;
    courses(r,z,bark,(w,i)=>{
      if(i===7||i===11){
        const x=i===7?2.701:2.003;
        lift(0,w,.014,3.598,x,2.886,1.27,3.213,bark,cream,3);
        lift(0,w,3.598,z,x,1.927,3.91,5.692,bark,cream,2);
        oriel(x,-.014,.22,3.502,1.741,.612,coffee);
        if(i===7)gable(x,-.111,z,4.67,1.896,4.439,slate,shingles,cream);
        return true;
      }
      if(i===13||i===16){
        const front=i===13,c=front?1.798:1.238;
        doorWing(0,front?3.469:w,3.657,c,1.178,.944,3.324,bark,sill,green);
        stairs(360002,r,i,c,1.863,5,.944,1.526,stone,front?[-1]:[1]);
        lift(0,front?3.469:w,3.657,z,c,1.239,3.972,5.699,bark,chalk);
        if(front){
          casement(3.469,w,.014,3.657,5.465,2.618,1.315,3.238,bark,sill,3,.673);
          casement(3.469,w,3.657,z,5.465,1.662,4.143,5.782,bark,sill,2,.51);
        }
        B(-.031,-1.715,3.328,w+.102,.122,3.578,lead);
        for(const x of [.137,w-.137])B(x-.094,-1.593,.112,x+.097,-1.392,3.421,cream);
        return true;
      }
      if(i===18||i===14||i===21||i===22){
        stacks(w,z,bark,cream,w>8?[1.895,4.328,9.135,11.093]:[w*.5],[[1.271,3.179],[4.145,5.634]],1.739);return true;
      }
      return false;
    });
    ridge(-109.133,-87.684,1306.322,1315.741,z,1.804,4.267,roofBrown);
    chimney(-94.672,1314.527,z,8.019,.617,bark);
    border([-107.283,1302.983],[-95.409,1302.983],species.Box,.974,1.12,1.125);
  });
  section(357868,(h,r)=>{
    const z=7.199;
    courses(r,z,sienna,(w,i)=>{
      if(i===5){
        doorWing(0,2.971,4.05,1.758,1.283,1.216,3.687,sienna,chalk,coffee);
        stairs(357868,r,i,1.758,1.984,6,1.216,1.663,bedrock);
        casement(2.971,w,.014,4.05,4.193,1.186,1.752,3.29,sienna,chalk,1);
        lift(0,w,4.05,z,1.99,2.321,4.647,6.648,sienna,chalk,2);
        B(.148,-1.754,3.794,w-.166,.12,4.029,coffee);
        for(const x of [.437,3.27,4.876])pipe(x,-1.48,.151,3.826,.132,sill,9);
        return true;
      }
      if(i===7){
        lift(0,w,.014,4.026,w*.5,3.156,1.453,3.586,sienna,sill,3);
        lift(0,w,4.026,z,w*.5,2.633,4.593,6.54,sienna,sill,3);
        gable(w*.5,-.111,z,w+.214,2.285,4.638,sienna,slate,chalk);
        return true;
      }
      if(i===10||i===1||i===4){stacks(w,z,sienna,cream,w>5?[1.662,5.131,8.888]:[w/2],[[1.46,3.412],[4.644,6.461]],1.393);return true}
      return false;
    });
    ridge(-99.393,-88.443,1317.226,1327.029,z,2.214,3.392,slate);
    chimney(-97.927,1324.826,z,9.986,.759,sienna);
    border([-84.182,1324.631],[-77.495,1324.4],species.Hydrangea,.952,1.093,1.064);
  });
  section(357659,(h,r)=>{
    const z=6.926;
    courses(r,z,red,(w,i)=>{
      if(i===0){
        for(const x of [1.833,5.606]){
          const a=x<3?0:3.66,b=x<3?3.66:w;
          casement(a,b,.014,3.887,x,2.433,1.593,3.328,red,coffee,3,.761);
          lift(a,b,3.887,z,x,1.886,4.463,6.385,red,cream,2);
          gable(x,-.093,z,3.379,1.921,3.747,red,shingles,cream);
        }
        return true;
      }
      if(i===2||i===13){
        const x=w*.478;
        doorWing(0,w,3.912,x,1.339,1.128,3.659,red,sill,coffee);
        stairs(357659,r,i,x,1.827,6,1.128,1.088,stone);
        casement(0,w,3.912,z,x,1.15,4.448,6.209,red,sill,1);
        B(.067,-1.416,3.707,w-.099,.09,3.849,lead);
        return true;
      }
      if(i===3||i===11||i===9){stacks(w,z,red,coffee,w>6?[2.16,5.336,9.713]:[1.384,w-1.218],[[1.561,3.33],[4.546,6.251]],1.074);return true}
      return false;
    });
    ridge(-151.928,-139.483,1316.294,1330.794,z,1.947,3.965,shingles);
    chimney(-146.259,1325.117,z,9.15,.646,red);
  });
}
export function parkFronts(){
  wellsOne();wellsFive();wellsNine();wellsFifteen();wellsThirty();
  brunswickPair();brunswick460();brunswick462();brunswickNorth();northGables();
}
export function parkTrees(grove){
  for(const [x,y,k,f]of [
    [230.138,1308.971,Sugar,.891],[242.684,1309.118,Elm,1.053],
    [258.991,1311.06,Norway,1.07],[260.74,1316.203,Plane,1.114],
    [273.863,1314.45,Linden,1.192],[280.149,1322.956,Elm,1.062],
    [279.845,1310.56,Chestnut,.957],[291.85,1294.26,Plane,1.081],
    [285.744,1278.29,Norway,.934],[290.123,1291.894,Oak,1.053],
    [309.163,1282.26,Linden,1.048],[309.24,1295.821,Sugar,.912],
    [310.775,1306.24,Elm,.926],[308.537,1313.725,Plane,1.018],
    [310.698,1327.735,Linden,.959],[311.911,1338.069,Sugar,1.147],
    [-86.349,1199.307,Sugar,1.035],[-93.9,1200.684,Elm,1.099],
    [-106.616,1200.677,Oak,1.07],[-115.162,1199.421,Linden,.852],
    [-127.924,1197.684,Sugar,.963],[-135.127,1193.93,Norway,1.11],
    [-168.292,1221.061,Oak,.894],[-166.772,1238.222,Sugar,.853],
    [-165.788,1251.411,Plane,1.072],[-166.165,1261.942,Norway,1.028],
    [-166.073,1276.178,Chestnut,1.057],[-176.39,1286.73,Elm,1.17],
    [-167.238,1296.089,Oak,1.244],[-137.319,1303.657,Elm,.938],
    [-120.442,1303.585,Linden,.947],[-107.738,1302.042,Norway,1.076],
    [-97.962,1303.191,Linden,.996],[-88.987,1301.266,Sugar,1.142],
    [-80.667,1313.491,Oak,.971],[-81.611,1325.372,Elm,1.056],
    [-119.182,1311.958,Plane,1.154],[-113.689,1315.228,Norway,1.141],
    [-117.424,1323.441,Oak,1.051],[-132.079,1324.643,Sugar,1.029],
  ]){
    if(grove.placements.some(({origin:p})=>Math.hypot(p.x-x,p.y-y)<2.512))continue;
    grove.placements.push(new Tree(k,v(x,y,.113),x*.161,f*.93,f,36,true));
  }
}
