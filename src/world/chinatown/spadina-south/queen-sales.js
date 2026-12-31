// Interior fittings derived from shop type, never used to place an entrance.
// Keep an aisle behind the existing closed door. Shelves face both across
// and into the shop so oblique views do not read as one printed panel.
import {B,v,panel,rod,pole,roundel,daylight,cream,slate,zinc,iron,oak,tin,glass,red} from './kit.js';
import {paint,black,milk,brass,redOak} from './joinery.js';
import {booth} from './display.js';
import {shoesOnQueen} from './queen-footwear.js';
const rose=paint(0xda8f93), mint=paint(0x94bbac),sage=paint(0x446051),citrus=paint(0xe6a449),
  amber=paint(0x654123), denim=paint(0x3c5774),clay=paint(0x8c372d);
function desk(a,b,y,z,m,cap){
  B(a+.053,y+.059,.159,b-.049,y+.637,z-.041,m);
  B(a,y,z-.064,b,y+.728,z,cap);
}
function register(x,y,z,tone){
  B(x-.087,y+.043,z,x+.086,y+.213,z+.286,iron);
  B(x-.234,y,z+.123,x+.233,y+.089,z+.483,tone);
  panel(x-.202,x+.204,y-.006,z+.159,z+.451,denim);
}
function bank(l,r,y,t,m){
  B(l,y,.163,r,y+.182,t,m);
  B(l+.042,y-.181,t-.114,r-.037,y+.04,t-.061,daylight);
}
function sample(x,y,z,r,h,m,c){
  pole(x,y,z,z+h,r,m,7);
  pole(x,y,z+h-.004,z+h+.047,r*.64,c,7);
  panel(x-r*.445,x+r*.446,y-r,z+h*.233,z+h*.771,milk);
}
function apothecary(l,r,t){
  const w=r-l,x=(l+r)*.5;
  if(w<1.27){
    desk(l+.034,r-.043,.952,.961,sage,oak);
    rod(v(x,1.241,.961),v(x,1.241,1.214),.141,milk,12,.074);
    pole(x,1.241,1.21,1.253,.08,oak,10);
    bank(l,r,2.66,t,sage);
    return;
  }
  const a=l+w*.379;
  desk(l+.024,a,.611,.834,oak,cream);
  const line=a+Math.min(.938,.261*w);
  desk(line,r-.036,1.337,1.12,sage,oak);
  for(const [f,h,m] of [[.16,.144,amber],[.35,.199,sage],[.537,.133,denim],[.819,.22,amber]]){
    sample(l+(a-l)*f,.846,.834,.057,h,m,black);
  }
  B(l+.131,1.013,.834,a-.114,1.31,1.033,sage);
  for(const [f,h,m] of [[.267,.178,mint],[.519,.271,cream],[.768,.19,amber]])
    sample(l+(a-l)*f,1.138,1.033,.071,h,m,brass);
  const p=(r+line)*.5;
  for(const [d,z,m] of [[-.27,.354,milk],[0,.391,mint],[.284,.301,rose]]){
    B(p+d-.112,1.523,1.12,p+d+.118,1.823,1.12+z,m);
    panel(p+d-.026,p+d+.031,1.515,1.122,1.119+z,brass);
  }
  bank(l+.014,r-.037,3.419,t,sage);
  const edge=r-2.186, span=edge-l;
  for(const [z,stock] of [[.751,[[.14,.32,milk],[.31,.42,amber],[.69,.269,mint]]],
    [1.226,[[.24,.26,milk],[.398,.216,rose],[.674,.348,mint],[.84,.343,clay]]],
    [1.819,[[.15,.19,sage],[.309,.214,amber],[.729,.318,cream]]]]){
    B(l+.042,2.946,z,edge,3.455,z+.058,oak);
    for(const [d,h,m] of stock){
      const q=l+span*d;
      if(z===1.226){
        rod(v(q,3.16,z+.058),v(q,3.16,z+.058+h),.129,m,9,.072);
        pole(q,3.16,z+.057+h,z+.086+h,.067,brass,8);
      }else if(h<.27)sample(q,3.104,z+.058,.066,h,m,black);
      else {
        B(q-.123,3.016,z+.058,q+.124,3.317,z+h,m);
        panel(q-.096,q+.094,3.012,z+.128,z+.166,sage);
      }
    }
  }
  B(r-2.121,2.873,.165,r-.147,3.387,2.493,oak);
  B(r-2.038,2.806,.468,r-.217,2.879,2.362,sage);
  for(const [u,h,m] of [[r-1.742,1.591,milk],[r-1.162,1.786,mint],[r-.593,1.528,rose]]){
    B(u-.194,2.377,1.24,u+.195,2.882,1.286,brass);
    rod(v(u,2.593,1.286),v(u,2.593,h),.177,m,10,.091);
    pole(u,2.593,h,h+.037,.094,amber,8);
  }
  B(x-.588,1.832,t-.162,x+.57,1.946,t,daylight);
}
function wallRack(p,y,t,count){
  B(p,y,.163,p+.071,y+count*.33,t,cream);
  for(const [z,m] of [[.452,rose],[1.011,mint],[1.443,denim],[2.123,milk]]){
    B(p-.374,y,z,p+.024,y+count*.33,z+.041,milk);
    for(let i=0;i<count;i++){
      const d=y+.044+i*.329;
      if(z===1.443&&i===2)continue;
      B(p-.301,d,z+.041,p-.064,d+.223,z+(i===1?.257:.312),i===0?citrus:m);
    }
  }
}
function shopGoods(l,r,t,isMini,accessories){
  const w=r-l,x=(l+r)/2;
  if(w<1.454){
    desk(l+.026,r-.029,.631,.776,accessories?redOak:isMini?milk:denim,cream);
    if(accessories){
      for(const [d,h,m] of [[-.157,1.373,rose],[.146,1.072,denim]]){
        pole(x+d,.967,.776,h,.019,brass,5);
        rod(v(x+d-.141,.97,h),v(x+d+.136,.97,h),.016,brass,5);
        for(const u of [x+d-.093,x+d+.071])B(u-.051,.911,h-.169,u+.051,.995,h,m);
      }
    }else{
      B(x-.211,.796,.776,x+.103,1.169,1.143,isMini?rose:mint);
      B(x-.125,.813,1.143,x+.092,1.126,1.348,isMini?mint:rose);
      panel(x-.157,x+.03,.785,.85,1.077,milk);
    }
    bank(l,r,2.424,t,accessories?redOak:isMini?red:denim);
    if(accessories){
      // A hinged sample board goes on the return inside the short light.
      B(r-.097,1.414,.832,r-.062,2.139,2.077,oak);
      for(let j=0;j<4;j++){
        const y=1.482+j*.157,z=1.962-(j%3)*.046;
        rod(v(r-.126,y,z),v(r-.087,y,z),.032,brass,6);
        B(r-.122,y-.052,1.092+j*.061,r-.097,y+.066,z,[rose,denim,cream,mint][j]);
        B(r-.131,y-.052,z-.201,r-.118,y+.061,z-.157,milk);
      }
      B(l+.017,1.427,2.235,r-.013,1.762,2.313,iron);
      B(l+.045,1.451,2.194,r-.042,1.694,2.24,daylight);
      // Keep this shallow enough for the narrow rack beside the door.
      const depth=2.221;
      for(const [z,m]of [[.646,iron],[1.402,oak],[1.918,brass]]){
        B(l+.034,depth-.069,z,r-.041,2.45,z+.042,m);
        const n=w>.78?3:2;
        for(let j=0;j<n;j++){
          const p=l+w*(.5+j)/n,d=w*.318/n;
          if(j===0&&z>1.7)continue;
          B(p-d,depth,z+.042,p+d,depth+.121,z+.227+j*.056,[denim,rose,mint][j]);
          panel(p-.76*d,p+.69*d,depth-.005,z+.11,z+.154,milk);
        }
      }
    }else{
      for(const [h,count] of [[.742,3],[1.293,2],[1.919,1]]){
        B(l+.041,2.027,h,r-.046,2.443,h+.05,isMini?red:milk);
        for(let j=0;j<count;j++){
          const p=l+w*(j+.5)/count, dx=Math.min(.167,w/(count*2.4));
          B(p-dx,2.124,h+.05,p+dx,2.319,h+.339,[mint,citrus,rose][j]);
          panel(p-dx*.86,p+dx*.85,2.117,h+.122,h+.177,milk);
        }
      }
    }
    return;
  }
  if(accessories){
    // Narrow costume-accessory case, with lower trays and hanging packs.
    bank(l,r,2.911,t,redOak);
    desk(l+.033,l+w*.584,1.014,.781,oak,slate);
    for(const [level,[z,m]] of [[.783,mint],[1.473,cream],[1.956,rose]].entries()){
      B(l+.064,2.559,z,r-.021,2.957,z+.047,black);
      let j=0;
      for(let p=l+.212;p<r-.176;p+=.319,j++){
        if(level===1&&p>x)continue;
        const d=(j+2*level)%5;
        if((level===0&&p<x)||(level===2&&p>x)||level===1&&j===1){
          // Spiral cores, short wrapped ends and one loose sample tail.
          const radius=[.122,.091,.111,.13,.073][d];
          const a=[2.566,2.625,2.579,2.658,2.693][d],h=z+.047+radius;
          rod(v(p,a,h),v(p,2.896,h),radius,[mint,rose,sage,denim,amber][d],12);
          rod(v(p,a-.006,h),v(p,a-.031,h),radius*.434,oak,8);
          roundel(p,a-.032,h,radius*.244,clay,8);
          if(d===0||d===3){
            rod(v(p,a+.061,h),v(p,a+.091,h),radius+.004,milk,11);
            B(p-.05,a-.057,h-.017,p+.062,a-.034,h+.031,cream);
          }
          if(d===2){
            B(p-.096,2.543,z-.063,p+.089,a,z+.217,m);
            panel(p-.092,p+.087,2.54,z-.033,z-.019,sage);
          }
          continue;
        }
        if(d===1||d===2){
          const count=d===1?3:4;
          for(let k=0;k<count;k++){
            const q=p-.12+k*.236/count;
            B(q,2.606+k*.012,z+.047,q+.209/count,2.87,z+.275+.025*(k%3),[rose,cream,amber,mint][k]);
            panel(q+.003,q+.21/count,2.603+k*.012,z+.087,z+.109,denim);
          }
        }else{
          const height=z+.196+d*.033;
          B(p-.115,2.652,z+.047,p+.124,2.865,height,m);
          panel(p-.103,p+.113,2.649,height-.082,height-.037,d===3?denim:clay);
          roundel(p-.071,2.644,height-.059,.018,cream,8);
        }
      }
    }
    B(x+.173,2.426,1.517,r-.117,2.593,1.579,oak);
    for(const v0 of [x+.343,r-.287]){
      pole(v0,2.509,1.579,1.881,.029,brass,6);
      B(v0-.126,2.414,1.81,v0+.123,2.572,1.874,cream);
    }
    // Felt sample trays, bobbin cards and a low side packing desk.
    const end=l+w*.584;
    B(l+.067,1.101,.781,end-.052,1.629,.814,amber);
    for(const d of [l+.089,end-.081])B(d-.014,1.119,.806,d+.014,1.614,.972,brass);
    for(let i=0;i<3;i++){
      const p=l+.129+(end-l-.237)*(i+.5)/3;
      const h=[1.097,1.254,1.188][i];
      pole(p,1.311,.814,h,.021,tin,6);
      rod(v(p-.091,1.311,h),v(p+.091,1.311,h),.014,brass,6);
      for(const d of [-.051,.051]){
        B(p+d-.035,1.238,h-.142,p+d+.035,1.322,h,[sage,rose,denim][i]);
        roundel(p+d,1.233,h-.094,.022,cream,8);
      }
    }
    const a=end+.037,b=r-.046;
    desk(a,b,1.463,1.022,amber,cream);
    for(let i=0;i<4;i++){
      const p=a+.08;
      B(p,1.712,1.022+i*.047,b-.079-i*.023,1.984,1.069+i*.047,[rose,mint,slate,cream][i]);
    }
    const u=r-.236;
    pole(u,.746,.159,1.921,.04,black,6);
    for(const z of [.696,1.26,1.823]){
      pole(u,.746,z,z+.05,.209,oak,9);
      if(z<1.69)sample(u,.746,z+.05,.146,.204,z<1?rose:mint,slate);
    }
    return;
  }
  wallRack(r-.118,isMini?.809:.568,t,isMini?5:4);
  const stop=r-.589,near=l+.071;
  desk(near,stop,2.541,1.054,isMini?red:denim,milk);
  register((near+stop)*.5,2.781,1.054,slate);
  bank(l,r,3.597,t,isMini?milk:denim);
  if(!isMini){
    B(l+.042,.911,.163,l+.115,1.815,2.097,denim);
    B(near,.911,.163,stop,1.814,.607,denim);
    for(const [y,z,m] of [[.941,.607,rose],[1.247,.883,mint],[1.545,1.219,citrus]]){
      B(near,y,z-.091,stop,y+.316,z,cream);
      if(z>.607)B(near,y,.607,stop,y+.293,z-.091,denim);
      for(let p=near+.173;p<stop-.136;p+=.291){
        B(p-.102,y+.061,z,p+.103,y+.264,z+.214,m);
        roundel(p,y+.054,z+.104,.067,denim,9);
      }
    }
  }else{
    const a=l+.057,b=l+w*.556;
    desk(a,b,.678,.596,cream,milk);
    for(const [f,z,m] of [[.207,.81,rose],[.501,.905,mint],[.811,.783,citrus]]){
      const p=a+(b-a)*f;
      if(f===.501){
        sample(p,.897,.596,.113,.336,m,brass);
        continue;
      }
      B(p-.119,.747,.596,p+.12,1.033,z,m);
      B(p-.124,.74,z,p+.124,1.044,z+.034,milk);
    }
    B(a+.027,1.087,.596,b-.032,1.34,1.018,milk);
    for(let p=a+.137;p<b-.105;p+=.221){
      const short=p>a+(b-a)*.431;
      sample(p,1.222,1.018,short?.082:.059,short?.15:.312,short?rose:mint,milk);
    }
    B(l+.018,.591,t-.073,r-.053,.726,t,daylight);
    B(l+.047,3.445,1.447,r-.231,3.663,2.412,red);
    for(let i=0;i<4;i++){
      const p=l+.184+i*.383;
      B(p,3.313,1.592,p+.219,3.482,2.227,i===2?rose:milk);
      panel(p+.034,p+.206,3.307,1.744,1.953,i===2?cream:mint);
    }
  }
}
function taco(l,r,t,boyz){
  const w=r-l,x=(l+r)/2;
  if(w<1.26){
    desk(l,r,.632,.988,boyz?red:oak,cream);
    for(const [d,z,m] of [[-.134,1.193,clay],[.037,1.233,citrus],[.18,1.174,sage]])sample(x+d,.903,.988,.047,z-.988,m,milk);
    bank(l,r,2.241,t,boyz?redOak:clay);
    return;
  }
  if(!boyz){
    const start=l+1.367;
    desk(l+.058,start-.136,1.394,1.107,oak,cream);
    register(l+.734,1.616,1.107,iron);
    B(start-.126,1.201,.164,start-.053,2.831,1.499,redOak);
    booth((start+r)*.5,1.488,.163,r-start-.167,clay,oak);
    for(const [offset,size,count] of [[.683,.402,2],[2.148,.338,1],[3.392,.32,0],[4.764,.404,2]]){
      const p=start+offset;
      pole(p,.932,.163,.932,.047,iron,6);
      pole(p,.932,.911,.988,size,oak,10);
      for(const d of count===1?[0]:count?[-.177,.177]:[])pole(p+d,.902,.988,1.021,.136,cream,9);
      if(!count)sample(p,.944,.988,.047,.162,mint,milk);
      const z=count===1?2.001:2.284;
      pole(p,.932,z,t,.014,iron,5);
      rod(v(p,.932,z-.2),v(p,.932,z+.005),.167,citrus,8,.057);
      pole(p,.932,z-.213,z-.196,.15,daylight,8);
    }
    bank(l,r,2.989,t,clay);
    for(const u of [l+w*.276,l+w*.722]){
      B(u-.336,2.877,1.291,u+.337,3.034,2.227,redOak);
      panel(u-.303,u+.304,2.864,1.329,2.197,cream);
      roundel(u,2.851,1.774,.253,u<x?sage:citrus,15);
    }
  }else{
    desk(l+.025,r-.037,1.271,1.073,redOak,tin);
    const a=l+w*.431;
    register(l+w*.226,1.537,1.073,black);
    for(let p=a+.156;p<r-.153;p+=.331){
      B(p-.139,1.389,1.073,p+.138,1.799,1.154,zinc);
      B(p-.117,1.423,1.154,p+.116,1.749,1.187,p<x?citrus:sage);
    }
    for(const p of [a,r-.061])B(p-.026,1.309,1.073,p+.024,1.386,1.634,iron);
    panel(a,r-.064,1.333,1.077,1.612,glass);
    B(a-.026,1.292,1.604,r-.038,1.824,1.675,zinc);
    bank(l,r,3.452,t,slate);
    for(const [f,q,m] of [[.046,.385,red],[.427,.939,cream]]){
      const p=l+w*f,u=l+w*q;
      B(p,3.329,1.539,u,3.461,2.321,m);
      for(let j=0;j<5;j++)panel(p+.078,u-.11-.035*j,3.321,1.679+j*.114,1.697+j*.114,m===red?cream:iron);
    }
    desk(l,r,2.618,1.091,zinc,tin);
    B(l+.277,2.654,1.091,l+1.296,3.108,1.344,black);
    B(l+.227,2.611,1.289,l+1.349,3.172,1.397,zinc);
    for(const p of [l+.428,l+.852,l+1.123])roundel(p,2.643,1.183,.047,cream,8);
    for(let i=0;i<2;i++){
      const p=r-.323-i*.441;
      pole(p,2.909,1.091,1.403,.162,tin,10);
      pole(p,2.909,1.391,1.444,.182,iron,10);
      pole(p,2.909,1.44,1.479,.043,cream,6);
    }
    for(let j=0;j<3;j++){
      const p=a+.23+j*.332;
      B(p-.143,1.369,1.675,p+.151,1.68,1.786+.071*j,j===0?cream:oak);
      B(p-.149,1.357,1.752+.071*j,p+.157,1.692,1.784+.071*j,red);
    }
  }
}
export function queenSales(name,a,b,left,right,t){
  if(!['Dr. Martens','MINISO','SAJE','POP CORE','L & M TRADING','Burrito Boyz','LOS COMPAS'].includes(name))return false;
  for(const [l,r,first] of [[a+.046,left-.064,true],[right+.063,b-.052,false]]){
    if(r-l<.442)continue;
    if(name==='Dr. Martens')shoesOnQueen(l,r,t,first,name);
    else if(name==='SAJE')apothecary(l,r,t);
    else if(name==='Burrito Boyz'||name==='LOS COMPAS')taco(l,r,t,name==='Burrito Boyz');
    else shopGoods(l,r,t,name==='MINISO',name==='L & M TRADING');
  }
  return true;
}
