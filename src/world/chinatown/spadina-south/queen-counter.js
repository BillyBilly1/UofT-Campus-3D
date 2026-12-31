// The three neighbouring shops at 390–394 have distinct service patterns.
// The pictograms and placement are illustrative. No invented prices, hours
// or menu copy. All appliances are contained inside the existing chambers.
import { B, panel, v, rod, pole, roundel, iron, zinc, cream, oak, slate, tin, daylight, red, glass } from './kit.js';
import { paint, brass, black, milk, redOak } from './joinery.js';
import { booth } from './display.js';
const maple=paint(0xd88e49), tea=paint(0xb37e57), berry=paint(0x882139), mint=paint(0x679788);

export function queenCard(name,a,b){
  if(name==='STACKED'){
    const x=b+.314;
    roundel(x,.166,1.47,.213,red,20);
    roundel(x,.161,1.47,.185,cream,20);
    for(let i=0;i<3;i++) roundel(x,.157-.003*i,1.412+.049*i,.031,maple,12,.132-i*.009);
    panel(x-.045,x+.011,.144,1.523,1.56,milk);
  }else if(name==='BANH MI BOYS'){
    const x=a-.359;
    panel(x-.214,x+.214,.166,.93,1.61,black);
    panel(x-.188,x+.181,.161,1.454,1.564,red);
    for(const [z,m] of [[1.331,cream],[1.11,maple]]){
      roundel(x,.159,z,.053,m,13,.152);
      panel(x-.13,x+.134,.151,z-.019,z+.003,redOak);
      panel(x-.113,x+.059,.154,z-.094,z-.078,milk);
    }
  }else if(name==='Gong cha'){
    for(const [offset,z,m] of [[.214,.978,tea],[.417,1.054,mint],[.62,1.022,berry]]){
      const x=b+offset;
      panel(x-.069,x+.069,.167,.731,z,m);
      panel(x-.082,x+.082,.163,z-.01,z+.018,cream);
      panel(x-.042,x-.02,.167,z+.017,z+.142,berry);
      for(const d of [-.042,0,.042])roundel(x+d,.158,.761,.017,black,6);
    }
  }else return ['POKITO','SUMAQ','NEW YORK CITY SLIDERS','GYUKI'].includes(name);
  return true;
}
function lamp(x,y,t,z,m){
  pole(x,y,z,t,.013,iron,5);
  rod(v(x,y,z-.143),v(x,y,z),.144,m,9,.067);
  pole(x,y,z-.155,z-.137,.124,daylight,9);
}
function heat(x,y,z){
  B(x-.232,y,z,x+.232,y+.452,z+.36,zinc);
  B(x-.211,y-.026,z+.056,x+.206,y+.021,z+.282,black);
  panel(x-.196,x+.193,y-.037,z+.067,z+.103,maple);
  B(x-.193,y-.063,z+.251,x+.194,y,z+.278,tin);
}
function counter(l,r,y,z,m,top){
  B(l+.052,y+.047,.146,r-.052,y+.682,z-.046,m);
  B(l,y,z-.068,r,y+.731,z,top);
}
export function queenCounter(name,l,r,t,first){
  const w=r-l,x=(l+r)/2;
  if(w<.45)return false;
  if(name==='STACKED'){
    if(first){
      booth(x,1.265,.148,w-.128,maple,oak);
      B(l+.064,2.265,.221,r-.063,2.565,1.088,redOak);
      B(l+.039,2.194,1.047,r-.043,2.556,1.128,cream);
      for(let i=0;i<4;i++)pole(l+.264,2.343,1.128+.045*i,1.173+.045*i,.157,cream,9);
      for(const p of [r-.404,r-.242]){
        pole(p,2.372,1.128,1.346,.066,p>r-.3?maple:berry,7);
        pole(p,2.372,1.344,1.424,.036,tin,6);
      }
      const n=w>1.38?2:1;
      for(let i=0;i<n;i++){
        const u=l+w*(i+.5)/n;
        pole(u,.899,.146,.851,.063,iron,6);
        pole(u,.899,.831,.917,Math.min(.351,w/n*.473),redOak,13);
        pole(u,.892,.917,.949,.157,milk,12);
        if(i===0) for(let j=0;j<3;j++)pole(u,.889,.948+j*.03,.979+j*.03,.126-j*.005,maple,10);
        else pole(u,.891,.946,1.061,.054,cream,7);
        lamp(u,.934,t,2.253,brass);
      }
      B(l+.018,2.493,.148,r-.021,2.628,t,oak);
      for(const d of [.29,.713]){
        const p=l+w*d;
        B(p-.256,2.391,1.476,p+.256,2.522,2.079,iron);
        panel(p-.218,p+.218,2.383,1.521,2.039,d<.4?cream:maple);
        roundel(p,2.379,1.782,.151,d<.4?redOak:cream,12);
      }
    }else{
      counter(l+.021,r-.024,1.405,1.114,oak,cream);
      B(l+.088,1.557,1.113,r-.094,1.984,1.438,iron);
      panel(l+.123,r-.128,1.55,1.161,1.403,slate);
      counter(l,r,2.641,1.049,slate,zinc);
      heat(x,2.783,1.048);
      for(let j=0;j<2;j++){
        const u=x-.176+j*.36;
        pole(u,1.748,1.438,1.517,.124,oak,9);
        rod(v(u,1.748,1.517),v(u,1.748,1.745),.083,tin,9,.118);
        pole(u,1.748,1.743,1.779,.127,black,8);
        B(u-.033,1.592,1.556,u+.035,1.723,1.669,slate);
      }
      B(l,2.667,2.06,r,3.491,t,tin);
      B(l+.058,2.625,2.036,r-.061,2.776,2.091,daylight);
    }
  }else if(name==='Gong cha'){
    if(first){
      counter(l,r,.731,1.041,redOak,cream);
      for(const [d,z,m] of [[-.139,1.253,tea],[.041,1.303,mint],[.184,1.221,berry]]){
        const p=x+d;
        rod(v(p,.936,1.041),v(p,.936,z),.057,m,9,.076);
        pole(p,.936,z,z+.018,.08,milk,8);
        pole(p-.027,.936,z+.016,z+.121,.014,berry,5);
      }
      lamp(x,1.127,t,2.184,berry);
    }else{
      counter(l,r,.913,1.127,oak,milk);
      for(let u=l+.117;u<r-.086;u+=.152)panel(u,u+.021,.953,.241,1.047,redOak);
      const p=l+.39;
      B(p-.167,1.167,1.127,p+.177,1.472,1.678,berry);
      B(p-.174,1.031,1.566,p+.178,1.217,1.686,slate);
      pole(p,1.108,1.127,1.331,.072,cream,9);
      B(p-.035,1.211,1.686,p+.037,1.332,1.886,zinc);
      rod(v(p,1.149,1.842),v(p,1.411,1.842),.163,berry,12);
      roundel(p,1.144,1.842,.084,cream,11);
      roundel(p,1.139,1.842,.038,iron,10);
      B(x-.132,1.169,1.127,x+.139,1.381,1.291,iron);
      pole(x,1.277,1.291,1.546,.11,mint,8);
      pole(x,1.277,1.546,1.588,.121,black,8);
      for(const [d,h] of [[.318,1.368],[.524,1.497],[.734,1.621]]){
        const u=r-d;
        rod(v(u,1.317,1.127),v(u,1.317,h),.062,cream,7,.093);
        for(let i=0;i<3;i++)pole(u,1.317,h-.021*i,h-.021*i+.009,.099,berry,7);
      }
      counter(l,r,2.732,1.021,redOak,zinc);
      for(let u=r-.27;u>l+.18;u-=.373){
        pole(u,2.967,1.019,1.472,.147,zinc,8);
        pole(u,2.967,1.472,1.51,.153,iron,8);
        B(u-.023,2.756,1.147,u+.023,2.867,1.214,black);
      }
      B(l+.076,2.712,1.789,r-.112,2.899,2.483,berry);
      for(let i=0;i<3;i++){
        const u=l+.123+(w-.284)*i/3,q=u+(w-.284)/3-.042;
        panel(u,q,2.703,1.853,2.421,i===1?tea:milk);
        for(let j=0;j<3+i;j++)panel(u+.037,q-.052-.019*j,2.698,1.937+j*.087,1.951+j*.087,berry);
      }
      B(l+.133,2.591,2.477,r-.144,2.756,2.511,daylight);
    }
  }else if(name==='BANH MI BOYS'){
    counter(l,r,1.857,1.126,redOak,tin);
    heat(x,1.982,1.126);
    B(l+.013,2.843,.149,r-.022,3.431,1.049,iron);
    B(l+.003,2.738,1.033,r-.007,3.463,1.122,zinc);
    B(l+.04,2.775,1.12,r-.04,3.438,1.249,slate);
    B(l+.091,2.789,1.251,r-.07,2.852,1.294,maple);
    for(const u of [l+.164,r-.176]){
      pole(u,2.012,1.126,1.395,.059,u<x?berry:maple,6);
      pole(u,2.012,1.394,1.472,.019,milk,5);
    }
    panel(l+.015,r-.014,1.744,1.138,1.673,glass);
    for(const u of [l+.024,r-.024])B(u-.02,1.717,1.124,u+.02,1.863,1.681,iron);
    B(l,1.72,1.672,r,2.478,1.722,iron);
    B(l,2.592,2.061,r,3.428,t,slate);
    B(l+.061,2.528,2.037,r-.059,2.676,2.083,daylight);
  }else if(name==='NEW YORK CITY SLIDERS'){
    if(first){
      counter(l,r,.794,.982,red,cream);
      pole(x,1.13,.982,1.028,.181,tin,9);
      rod(v(x,1.13,1.028),v(x,1.13,1.069),.105,maple,10,.122);
      pole(x,1.13,1.066,1.112,.134,redOak,11);
      B(x-.103,1.025,1.109,x+.104,1.233,1.121,maple);
      rod(v(x,1.13,1.119),v(x,1.13,1.177),.123,maple,10,.087);
      lamp(x,.941,t,2.138,red);
      if(w>1.06){
        // One order on the ledge, separate from the heated pass.
        B(x-.425,.983,.982,x-.225,1.195,1.131,red);
        for(let i=0;i<6;i++){
          const p=x-.411+i*.031;
          B(p,1.043,1.126,p+.027,1.092,1.23+.04*(i%3),maple);
        }
        rod(v(x+.318,1.194,.982),v(x+.318,1.194,1.223),.064,milk,9,.09);
        pole(x+.318,1.194,1.22,1.245,.097,red,9);
        rod(v(x+.318,1.194,1.245),v(x+.383,1.177,1.415),.013,mint,5);
        B(l+.074,2.571,.152,r-.082,3.411,1.149,zinc);
        B(l+.048,2.489,1.137,r-.059,3.445,1.219,tin);
        heat(x,2.584,1.219);
        for(const u of [l+.118,r-.154])B(u,2.774,1.218,u+.042,2.865,2.476,slate);
        B(l+.039,2.616,1.906,r-.036,2.821,2.493,black);
        for(const p of [x-.219,x+.209]){
          roundel(p,2.607,2.221,.152,p<x?maple:cream,13);
          panel(p-.115,p+.111,2.601,2.19,2.231,redOak);
          panel(p-.148,p+.118,2.601,1.998,2.021,milk);
        }
      }
    }else{
      counter(l,r,1.541,1.103,red,tin);
      heat(l+w*.277,1.718,1.103);
      B(x-.122,1.746,1.103,x+.103,1.902,1.438,black);
      B(x-.247,1.647,1.289,x+.257,1.761,1.658,iron);
      panel(x-.202,x+.208,1.641,1.321,1.607,mint);
      B(l+.077,1.771,1.701,x-.303,2.174,1.757,iron);
      for(const u of [l+.145,x-.369])B(u-.019,1.946,1.102,u+.021,1.994,1.711,zinc);
      B(l+.132,1.772,1.662,x-.342,1.853,1.703,daylight);
      for(const u of [r-.391,r-.242]){
        pole(u,1.758,1.103,1.336,.054,u<r-.3?red:maple,7);
        pole(u,1.758,1.334,1.405,.017,milk,5);
      }
      // Vent hood behind the pass, with a seamed backsplash and
      // freestanding warming lamp between the grill and the terminal.
      B(l+.035,2.689,.147,r-.04,3.428,1.11,slate);
      B(l+.019,2.592,1.101,r-.026,3.461,1.167,tin);
      B(l+.092,2.854,1.162,r-.11,3.357,1.306,iron);
      for(let u=l+.157;u<r-.156;u+=.083)
        B(u-.013,2.881,1.305,u+.014,3.313,1.328,tin);
      for(const u of [r-.297,r-.542]){
        pole(u,3.071,1.327,1.363,.116,black,10);
        rod(v(u,3.129,1.355),v(u-.03,3.328,1.414),.018,oak,6);
      }
      if(w>1.74){
        const p=r-.515;
        B(p-.027,1.986,1.097,p+.031,2.046,1.934,tin);
        B(p-.024,1.749,1.872,p+.028,2.018,1.934,tin);
        rod(v(p,1.771,1.731),v(p,1.771,1.902),.123,red,9,.064);
        pole(p,1.771,1.711,1.739,.117,daylight,9);
      }
      B(l+.017,2.568,2.061,r-.019,3.457,t,zinc);
      B(l+.131,2.834,2.033,r-.144,3.03,2.073,daylight);
      for(const p of [l+.123,r-.119])B(p-.034,2.712,1.107,p+.037,2.818,2.072,tin);
    }
  }else return false;
  return true;
}
