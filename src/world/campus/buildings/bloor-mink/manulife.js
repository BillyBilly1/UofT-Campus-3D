import { emitter,B,M,X,Y,Z,v,place,group,panel,face,quad,rod,perimeter,rect,crown,sign,
  iron,zinc,snow,bronze,ash,glowing,condenser,vitrine,brass,smoke,lead,rail,lamp,
  stone,sand,oak,cream,lights,casework,fascia,table,black,pale,buff,ribbon,glazing } from './fittings.js';
const concrete=new M(0x9e9281,.0214),bronzed=new M(0x605244,.368),
  blueGreen=new M(0x24796e,.31),bottle=new M(0x3b4d35,.344),gold=new M(0xf3d579,.431);
function bottleBank(a,n,y,z){
  for(let i=0;i<3;i++){
    B(a,y,z+i*.517,a+n*.17,y+.391,z+i*.517+.073,oak);
    for(let j=0;j<n;j++){
      const x=a+.071+.17*j,h=z+.073+i*.517,m=j%7===2?bronzed:bottle;
      B(x-.059,y+.065,h,x+.059,y+.189,h+.227,m);
      B(x-.026,y+.088,h+.224,x+.02,y+.134,h+.349,m);
      panel(x-.048,x+.048,y+.054,h+.046,h+.156,j%3===1?cream:snow);
    }
  }
}
// Main dining gallery and market. The tall shopfront exposes the restaurant
// floor behind the white sign, while the glazed central entrance remains clear.
function upperMarket(){
  const ivoryLight=new M(0xffe5b4,1.344),amberLight=new M(0xffb653,1.407), baked=new M(0xc78441,.26);
  for(const [a,b]of [[0,32.94],[46.61,83.41]]){
    const west=a>0;
    vitrine(a,b,10.82,Math.round((b-a)/2.439),-1,iron,6.42,west?buff:cream,5.261);
    B(a,-.32,5.119,b,.338,5.386,iron);
    B(a,-.359,5.211,b,-.277,5.258,zinc);
    B(a,-.21,5.457,b,.137,5.519,bronzed);
    for(const y of [.983,2.827,4.671,6.147]){
      B(a+.149,y,10.215,b-.153,y+.249,10.592,bronzed);
      B(a+.235,y+.064,10.163,b-.236,y+.154,10.237,ivoryLight);
    }
    for(let x=a+.173;x<b-.372;x+=1.336){
      B(x,.361,10.383,x+.141,6.411,10.657,oak);
      B(x+.021,.513,10.297,x+.101,.974,10.442,gold);
    }
    const bays=west?6:5,dx=(b-a)/bays;
    for(let j=0;j<bays;j++){
      const l=a+dx*j,r=l+dx,x=(l+r)/2;
      // Deep portals at rear, lit menu slots and open wine shelving.
      for(const u of [l+.203,r-.264]) {
        B(u-.097,3.889,5.277,u+.097,6.499,10.326,bronzed);
        B(u-.064,3.838,5.607,u+.064,3.896,9.766,gold);
      }
      B(l+.233,5.64,5.286,r-.219,6.198,9.793,cream);
      B(l+.374,5.586,6.023,r-.357,5.754,9.454,west?ivoryLight:buff);
      for(let j=0;j<18;j++){
        const pt=i=>v(x+(dx*.5-.512)*Math.cos(i*Math.PI/18),5.203,7.908+1.732*Math.sin(i*Math.PI/18));
        rod(pt(j),pt(j+1),.096,oak,6);
        rod(pt(j).sub(Y.scale(.099)),pt(j+1).sub(Y.scale(.099)),.024,lamp,5);
      }
      if(j%3!==1) {
        B(l+.448,4.158,5.292,r-.423,5.549,6.119,oak);
        B(l+.335,4.047,6.113,r-.327,5.612,6.246,pale);
        B(l+.493,4.087,5.823,r-.489,4.179,5.904,lamp);
        for(let i=0;i<12;i++) B(l+.609+i*(dx-1.173)/12,4.109,5.334,l+.661+i*(dx-1.173)/12,4.158,5.794,brass);
        bottleBank(l+.756,10,4.911,6.25);
        for(let k=0;k<3;k++){
          const z=6.249+k*.543;
          B(x+.193,4.671,z,x+2.369,5.297,z+.059,brass);
          B(x+.251,4.706,z-.056,x+2.302,4.815,z,glowing);
          for(let m=0;m<5;m++){
            const px=x+.441+.393*m;
            rod(v(px,4.791,z+.154),v(px+.036,5.134,z+.253),.096,baked,8,.072);
            rod(v(px-.038,4.842,z+.236),v(px+.061,4.91,z+.26),.014,cream,5);
          }
        }
        for(const z of [6.272,6.789,7.306,7.831]) B(l+.713,4.831,z,r-.828,4.926,z+.044,gold);
        for(const k of [-1,1]){
          const u=x+k*1.233;
          B(u-.923,4.914,8.172,u+.894,5.114,8.941,bronzed);
          for(let e=0;e<4;e++)panel(u-.781,u+.679-.182*(e%2),4.9,8.273+.157*e,8.297+.157*e,snow);
        }
      }else {
        // Tapered brass extract hood over an open kitchen island.
        B(x-2.242,4.134,5.306,x+2.219,5.827,6.291,stone);
        B(x-2.293,4.017,6.237,x+2.311,5.93,6.384,pale);
        for(const k of [-1,1]){
          const u=x+k*.923;
          B(u-.329,4.339,8.906,u+.329,5.417,10.615,zinc);
          for(const t of [-1,1]){
            quad(v(u-.874,4.862+t*.829,8.393),v(u+.874,4.862+t*.829,8.393),v(u+.362,4.862+t*.573,8.998),v(u-.362,4.862+t*.573,8.998),gold);
            quad(v(u+t*.874,4.033,8.393),v(u+t*.874,5.691,8.393),v(u+t*.362,5.435,8.998),v(u+t*.362,4.289,8.998),bronzed);
          }
          B(u-.875,4.027,8.333,u+.875,5.69,8.423,bronzed);
          B(u-.772,4.092,8.263,u+.763,4.207,8.372,glowing);
          rod(v(u,4.766,6.381),v(u,4.766,6.721),.383,bronzed,12,.432);
          rod(v(u,4.766,6.722),v(u,4.766,6.794),.452,gold,12);
        }
      }
      for(const k of [-1,1]){
        const u=x+k*dx*.237;
        table(u,1.733,5.279);
        for(const t of [-1,1]){
          const p=u+t*.207;
          rod(v(p,1.732,6.092),v(p,1.732,6.122),.143,snow,10);
          rod(v(p,1.504,6.092),v(p,1.504,6.228),.043,brass,7,.05);
        }
        // Triple pendants sit low enough to read from the opposite sidewalk.
        for(let i=0;i<3;i++){
          const px=u-.448+i*.448,z=7.695+(i===1?0:.287);
          rod(v(px,1.76,z),v(px,1.76,10.534),.017,bronzed,5);
          rod(v(px,1.76,z-.317),v(px,1.76,z+.068),.218,amberLight,12,.119);
          rod(v(px,1.76,z-.343),v(px,1.76,z-.298),.242,brass,12);
          rod(v(px,1.76,z-.364),v(px,1.76,z-.339),.184,glowing,12);
        }
      }
      emitter(v(x,2.367,8.281),7.416,88,0xffc077,2);
      emitter(v(x,4.137,8.507),5.643,64,0xffdea3,2);
    }
  }
  // Glazed bridge and metal guard behind the tall entrance.
  B(32.947,3.01,5.093,46.601,8.133,5.304,pale);
  panel(32.959,46.603,3.126,5.302,6.508,glazing(-8));
  B(32.958,3.098,6.467,46.601,3.195,6.564,brass);
  B(32.961,2.951,5.123,46.61,3.186,5.201,lamp);
  for(let j=0;j<9;j++){
    const x=33.13+j*1.662;
    B(x,3.063,5.157,x+.044,3.176,6.533,steelTrim);
    B(x,.641,9.993,x+.118,7.167,10.381,oak);
    B(x+.02,.733,9.912,x+.096,7.127,10.026,ivoryLight);
  }
  for(const x of [34.027,45.267]){
    rod(v(x,2.267,.184),v(x,2.267,10.644),.31,bronzed,18);
    rod(v(x,2.267,.241),v(x,2.267,.541),.342,brass,18);
  }
}
const steelTrim=new M(0xb3b8b5,.423);
function eataly(){
  vitrine(0,14.44,5.256,6,[1,2],iron,6.32,stone);
  vitrine(14.44,32.94,5.256,7,3,zinc,7.24,smoke);
  vitrine(32.94,46.61,10.82,5,[1,2,3],zinc,8.11,cream);
  vitrine(46.61,69.28,5.256,9,[3,4,5],bronzed,7.16,oak);
  vitrine(69.28,83.41,5.256,6,1,iron,6.432,buff);
  upperMarket();
  marketEntrance();
  manulifeLobby();
  groundArcade();
  for(let j=0;j<=12;j++){
    const x=j*83.41/12;
    B(x-.131,-.216,.17,x+.131,.316,10.93,zinc);
    for(const z of [2.84,4.31,7.09,9.311])B(x-.217,-.264,z,x+.217,-.181,z+.107,smoke);
  }
  fascia(.46,13.91,3.486,4.526,blueGreen,'LCBO',glowing,.32,.686,1.329);
  bottleBank(8.41,22,1.38,.308);bottleBank(.511,28,4.71,.703);
  for(const x of [19,28])casework(x,2.87,3.62,'tech');
  fascia(32.91,46.612,3.628,4.49,iron,'MANULIFE CENTRE',snow,.411,.41,1.31);
  for(let j=0;j<3;j++)B(44.49+j*.178,-.46,3.809,44.597+j*.178,-.41,4.135+j*.071,blueGreen);
  for(const z of [8.597,9.297])B(51.569,-.298,z,63.479,-.235,z+.061,bronzed);
  for(let i=0;i<6;i++){
    const x=52.663+i*1.934;
    for(const z of [8.601,9.303])B(x-.053,-.359,z,x+.053,.177,z+.057,bronzed);
  }
  sign('EATALY',57.606,-.345,8.241,11.48,1.303,bronzed);
  sign('EATALY',57.56,-.396,8.308,11.48,1.303,new M(0xfff5d5,2.086));
  sign('EATALY',57.601,-.401,8.308,11.48,1.303,new M(0xfff5dc,2.024));
  for(const x of [49.75,64.61]) {
    casework(x,1.56,4.17,'food');bottleBank(x-1.66,20,4.83,.426);
  }
  // Market seen through the vestibule, with a clear path down the
  // centre. The bakery case, bottle labels and menus are interpretations.
  for(const [x,n] of [[49.22,13],[55.19,12],[60.36,14],[65.61,12]]){
    const rear=6.419, width=n*.17;
    B(x-width/2-.12,rear-.16,.199,x+width/2+.12,rear+.55,3.19,bronzed);
    bottleBank(x-width/2,n,rear-.611,.661);
    B(x-width/2-.13,rear-.696,2.281,x+width/2+.13,rear-.086,2.322,lamp);
    panel(x-width/2,x+width/2,rear-.182,2.432,3.041,cream);
    for(let j=0;j<5;j++)panel(x-.718,x+.517+(j%3)*.121,rear-.19,2.51+j*.101,2.54+j*.101,bronzed);
    emitter(v(x,4.844,2.83),4.4,31,0xffce8e,2);
    for(let i=0;i<3;i++){
      const u=x-.57+i*.573,z=2.814+Math.sin(i+x)*.185;
      rod(v(u,3.681,z),v(u,3.681,5.125),.017,brass,6);
      rod(v(u,3.681,z-.24),v(u,3.681,z),.246,gold,12,.068);
      rod(v(u,3.681,z-.27),v(u,3.681,z-.241),.215,lamp,12);
    }
  }
  for(const x of [53.64,61.36]){
    casework(x,3.37,2.04,'food');
    for(let i=0;i<4;i++) {
      const a=x-.818+i*.531;
      B(a,3.43,.966,a+.021,3.454,1.663,brass);
      for(let j=0;j<2;j++){
        const z=1.174+j*.291;
        rod(v(a+.15,3.58,z),v(a+.15,3.78,z+.017),.099,j?buff:gold,7);
      }
    }
    for(const h of [1.04,1.354,1.663])B(x-.89,3.403,h,x+.89,4.091,h+.039,cream);
    panel(x-.908,x+.908,3.389,.97,1.65,glazing(-8));
  }
  B(51.73,-.316,3.334,63.76,.36,3.626,bronze);
  B(51.809,-.333,3.324,63.682,-.311,3.372,lamp);
  for(let i=0;i<6;i++)B(52.11+i*2.037,-.371,.169,52.17+i*2.037,.241,3.47,brass);
  for(let j=0;j<3;j++){
    const x=73.26+j*3.383;
    casework(x,1.541,2.911,'jewel');
    B(x-1.441,1.549,1.705,x+1.441,2.429,1.732,glazing(-8));
    panel(x-1.429,x+1.429,1.537,.959,1.704,glazing(-8));
    for(const s of [-1,1])B(x+1.432*s-.019,1.519,.96,x+1.432*s+.019,1.574,1.742,brass);
    for(let k=0;k<12;k++) B(x-1.377+k*.238,3.462,1.041,x-1.312+k*.238,3.731,4.797,blueGreen);
    B(x-1.092,3.383,2.836,x+1.092,3.532,3.551,cream);
    sign('BIRKS',x,3.337,3.029,1.443,.263,bronzed);
  }
  for(let j=0;j<14;j++)panel(80.736+j*.18,80.876+j*.18,-.223,.313,9.71,blueGreen);
  for(const m of [bronzed,snow]){
    const r=m===snow?1.754:1.969,y=m===snow?-.529:-.481;
    quad(v(79.57-r,y,3.96),v(79.57,y,3.96-r),v(79.57+r,y,3.96),v(79.57,y,3.96+r),m);
  }
  sign('BIRKS',79.57,-.589,3.748,2.551,.504,bronzed);
  B(0,-.413,10.709,83.41,.41,11.121,zinc);
  for(let i=0;i<34;i++){
    B(i*2.453,-.437,10.984,i*2.453+.081,-.401,11.949,iron);
    panel(i*2.453,(i+1)*2.453,-.412,11.127,11.936,glazing(-8));
  }
  B(0,-.453,11.909,83.41,-.398,11.967,bronzed);
  // A splayed row of concrete piers transfers the regular office grid over the shops.
  for(let i=0;i<13;i++){
    const x=83.41*i/12;
    for(const s of [-1,1]){
      const a=x+.242*s;
      quad(v(a,2.912,11.012),v(a,4.042,11.012),v(a,1.053,17.21),v(a,-.37,17.21),concrete);
    }
    quad(v(x-.242,2.912,11.012),v(x+.242,2.912,11.012),v(x+.242,-.37,17.21),v(x-.242,-.37,17.21),concrete);
  }
  lights(0,83.41,11.067,17.11,49,bronzed,4.32,1.33);
  B(0,0,16.91,83.41,6.108,17.09,ash);
}
export function manulife(){
  group('宏利中心布洛尔立面 · Manulife Centre / Birks, Eataly and LCBO');
  place(v(1435.93,613.52),v(-83.4,-.42).unit(),eataly);
  const p=[[1352.68,578.54],[1436.11,578.95],[1436.07,586.53],[1441.13,586.55],
    [1441.03,605.98],[1435.97,605.95],[1435.93,613.52],[1352.53,613.1],[1352.57,605.53],
    [1347.5,605.51],[1347.6,586.08],[1352.71,586.1]];
  perimeter(p,(w,i)=>{
    if(i===6||!i){
      ribbon(w,17.02,69.10,15,12,4,concrete,bronzed,1.117,.471,.683);
      for(let k=0;k<15;k++) {
        const z=17.02+k*3.472;
        B(0,-.236,z,w,.42,z+.181,concrete);
        for(let j=0;j<12;j++)B((j+.06)*w/12,.03,z+2.301,(j+.945)*w/12,.095,z+2.364,bronzed);
      }
      for(let j=0;j<=12;j++){
        const x=w*j/12;
        B(x-.263,-.399,17.036,x+.263,.441,69.197,concrete);
      }
    }else if(i===3||i===9) {
      B(0,0,17.02,w,.71,75.802,concrete);
      for(let j=0;j<15;j++)B(.723,-.223,18.122+j*3.45,w-.734,.04,18.207+j*3.45,sand);
      for(const x of [1.116,w-1.116,w*.5])B(x-.282,-.214,17.01,x+.282,.172,75.75,ash);
    }else ribbon(w,17.02,69.1,15,1,3,concrete,bronzed,1.121,.374,.26);
  });
  crown(p,69.11,concrete);
  const spine=[[1347.6,586.08],[1441.13,586.55],[1441.03,605.98],[1347.50,605.51]];
  perimeter(spine,(w,i)=>{if(i%2===0){
    B(0,0,69.1,w,.62,75.8,concrete);
    for(let x=.76;x<w-.79;x+=1.34)B(x,-.116,69.73,x+.192,.13,75.31,ash);
  }});
  crown(spine,75.81,concrete);
  B(1389.39,605.98,69.12,1417.33,612.04,72.7,lead);
  B(1394.11,605.77,72.69,1407.71,607.84,75.01,ash);
  for(let i=0;i<5;i++)condenser(1391.3+i*4.971,609.05,72.7,2.01);
}
// Manulife redevelopment night photograph. Gold-lit fluting frames a deep
// glass vestibule, with a much brighter soffit than the adjacent dark reveal.
function marketEntrance(){
  const honey=new M(0xffaf49,1.677),litBrass=new M(0xffc275,1.379),
    creamLight=new M(0xffedca,1.861),paper=new M(0xffdfbc,1.262);
  for(const [x,s]of [[51.193,-1],[63.794,1]]){
    B(x-.446,.309,.193,x+.446,1.741,5.112,bronzed);
    B(x-.431,.483,5.379,x+.431,.808,10.673,bronzed);
    for(let k=0;k<7;k++){
      const u=x-.382+k*.124;
      for(const [z,h]of [[.292,5.091],[5.422,10.357]]){
        B(u-.038,.267,z,u+.039,.498,h,k%2?gold:litBrass);
        if(k===1||k===5)B(u-.014,.224,z+.083,u+.011,.291,h-.138,honey);
      }
    }
    for(const z of [.239,2.721,4.972,6.183,9.987])B(x-.439,.214,z,x+.443,.687,z+.045,brass);
    // Recessed up-light at each post. The brass panels and the light source
    // are separate so that the metal keeps its texture during the day.
    B(x-.361,.218,.192,x+.364,.857,.263,bronzed);
    B(x-.316,.229,.257,x+.341,.451,.282,creamLight);
    emitter(v(x+s*.629,.987,1.348),4.084,63,0xffae4b,2);
    emitter(v(x+s*.538,1.262,4.306),4.526,61,0xffc67c,2);
  }
  // Receding portal frames, the secondary door and a warmly lit view beyond.
  for(let j=0;j<3;j++){
    const y=1.672+j*1.884,l=52.113+.742*j,r=62.994-.742*j;
    B(l,y,3.528,r,y+.277,3.723,bronzed);
    B(l+.101,y-.021,3.512,r-.116,y+.083,3.558,creamLight);
    for(const u of [l,r]){
      B(u-.073,y,.217,u+.071,y+.189,3.612,brass);
      B(u-.025,y-.026,.243,u+.029,y+.012,3.469,honey);
    }
    if(j===2){
      panel(56.446,58.654,y+.087,.267,3.534,glazing(-8));
      for(const u of [56.43,57.536,58.658])B(u-.035,y,.207,u+.035,y+.107,3.556,brass);
      for(const t of [-1,1])rod(v(57.536+t*.114,y-.115,1.026),v(57.536+t*.114,y-.115,1.847),.019,zinc,6);
    }
  }
  B(55.927,7.016,.218,59.138,7.246,4.939,paper);
  for(const u of [56.044,58.947])B(u-.119,6.924,.21,u+.116,7.091,4.908,gold);
  for(const y of [1.164,2.861,4.429,6.234]){
    B(51.693,y,4.594,63.363,y+.294,5.117,bronzed);
    B(51.764,y-.014,4.586,63.301,y+.054,4.662,litBrass);
    for(let k=0;k<12;k++){
      const x=52.077+k*.975;
      rod(v(x,y+.127,4.572),v(x,y+.127,4.624),.102,creamLight,7);
    }
  }
  for(const x of [52.179,54.974,57.534,60.218,62.831]){
    B(x-.058,.825,4.688,x+.058,7.032,4.871,gold);
    B(x-.034,.841,4.648,x+.039,7.029,4.698,creamLight);
    emitter(v(x,1.638,3.478),5.891,76,0xffcc83,2);
  }
  for(const x of [49.55,65.87]){
    for(let i=0;i<5;i++) {
      const u=x-1.281+i*.591;
      rod(v(u,2.047,2.921),v(u,2.047,5.063),.012,bronzed,5);
      rod(v(u,2.047,2.831),v(u,2.047,2.937),.094,honey,9,.041);
      rod(v(u,2.047,2.761),v(u,2.047,2.831),.062,creamLight,8,.094);
    }
    for(let k=0;k<3;k++){
      const z=.677+k*.52;
      B(x-1.349,4.613,z,x+1.548,4.706,z+.045,creamLight);
    }
    emitter(v(x,2.682,2.378),5.178,78,0xffce8c,2);
  }
  // A row of bread loaves and bottled goods sits below the bright header
  // well behind the doors, keeping the central path visually open.
  for(const [l,r]of [[47.207,50.265],[52.015,55.548],[59.514,63.08],[64.738,68.919]]){
    for(const z of [3.293,3.968]){
      B(l,6.049,z,r,6.932,z+.061,bronzed);
      B(l+.042,6.062,z-.047,r-.047,6.116,z+.014,creamLight);
      for(let u=l+.212;u<r-.151;u+=.332){
        if(z<3.6){
          rod(v(u,6.273,z+.192),v(u+.037,6.562,z+.332),.117,gold,8,.126);
          rod(v(u-.074,6.349,z+.331),v(u+.047,6.467,z+.412),.022,cream,5);
        }else{
          B(u-.082,6.298,z+.065,u+.081,6.485,z+.363,bottle);
          B(u-.043,6.316,z+.355,u+.042,6.422,z+.466,bronzed);
          panel(u-.064,u+.058,6.271,z+.136,z+.239,cream);
        }
      }
    }
    B(l+.036,6.717,3.194,r-.036,6.864,4.829,paper);
    emitter(v((l+r)/2,5.644,3.793),4.374,51,0xffde9f,2);
  }
}
function manulifeLobby(){
  const halo=new M(0xffe5bf,1.541);
  B(33.248,6.882,.192,46.261,7.317,4.666,bronzed);
  for(let j=0;j<5;j++){
    const x=34.681+j*2.518;
    B(x-.954,6.724,.202,x+.954,7.091,3.774,stone);
    for(const k of [-1,1]){
      B(x+k*.416-.397,6.648,.212,x+k*.416+.396,6.761,3.192,smoke);
      B(x+k*.769-.023,6.596,.222,x+k*.769+.024,6.735,3.221,brass);
    }
    B(x-.857,6.536,3.197,x+.858,6.866,3.356,halo);
    rod(v(x,6.658,3.541),v(x,6.604,3.541),.104,lamp,7);
  }
  for(const x of [35.066,45.416]){
    B(x-.497,2.044,.204,x+.486,2.323,2.547,iron);
    B(x-.44,2.003,.632,x+.439,2.062,2.428,cream);
    for(let j=0;j<11;j++)panel(x-.367,x+.244-.088*(j%3),1.993,.779+j*.111,.8+j*.111,bronzed);
    for(let j=0;j<3;j++)B(x-.223+.139*j,1.986,2.054,x-.133+j*.139,2.024,2.237+j*.046,blueGreen);
  }
  for(const x of [36.328,39.892,43.386]){
    emitter(v(x,2.084,3.924),6.21,74,0xffd9bb,2);
    B(x-.074,1.372,4.792,x+.072,7.882,4.922,halo);
  }
  for(const y of [1.332,2.748,4.476,6.033])B(33.279,y,4.813,46.229,y+.116,4.943,halo);
}
function groundArcade(){
  // Bottle racks flank the LCBO door line. The neighbouring unverified
  // unit has neutral glass cases, a rear office and counters, no name.
  for(const x of [1.476,9.425,12.691]){
    B(x-1.209,3.587,.223,x+1.201,4.191,3.416,blueGreen);
    bottleBank(x-1.121,13,3.094,.827);
    for(const z of [.821,1.337,1.854,2.413]) {
      B(x-1.167,3.021,z,x+1.131,3.713,z+.061,oak);
      B(x-1.113,3.036,z-.054,x+1.099,3.116,z,lamp);
    }
    B(x-1.141,3.235,2.474,x+1.147,3.742,3.061,cream);
    for(let j=0;j<12;j++) {
      const u=x-.996+j*.173;
      B(u,3.208,2.604,u+.088,3.245,2.927,j%4?bronzed:blueGreen);
    }
    B(x-.977,.913,4.241,x+1.021,3.631,4.382,bronzed);
    B(x-.853,.927,4.192,x+.898,1.066,4.246,lamp);
    emitter(v(x,2.099,3.168),5.413,56,0xffe4bf,2);
  }
  for(const x of [18.331,28.766]){
    B(x-3.182,5.712,.203,x+3.171,6.374,4.866,pale);
    for(let k=0;k<5;k++){
      const u=x-2.977+k*1.214;
      B(u,5.379,.411,u+.088,5.924,4.327,brass);
      for(let j=0;j<4;j++){
        const z=.734+j*.711;
        B(u+.097,5.099,z,u+1.201,5.776,z+.049,bronzed);
        B(u+.137,5.114,z-.049,u+1.169,5.193,z,lamp);
        for(let t=0;t<3;t++)B(u+.181+t*.316,5.251,z+.049,u+.449+t*.316,5.573,z+.351+(t%2)*.069,j%2?cream:smoke);
      }
    }
    for(const s of [-1,1]){
      const u=x+s*2.571;
      B(u-.058,1.099,.217,u+.063,1.338,4.883,bronzed);
      B(u-.029,1.048,.773,u+.027,1.133,4.226,lamp);
    }
    emitter(v(x,3.433,3.42),5.967,72,0xffd9b6,2);
  }
}
