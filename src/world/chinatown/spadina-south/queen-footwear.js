// Separate displays on Queen West. Addresses and merchandise types
// follow the BIA and the stores. Shoe profiles and placement inferred.
import {B,quad,v,zinc,iron,slate,cream,oak,daylight} from './kit.js';
import {paint,brass,black,milk,redOak} from './joinery.js';
const ox=paint(0x612c32), suede=paint(0xb5835f), lake=paint(0x448390),
  plum=paint(0x504255), pewter=paint(0x868583,.44), coal=paint(0x181620);

function footwear(x,y,z,angle,scale,leather,shaft,welt){
  const ca=Math.cos(angle)*scale,sa=Math.sin(angle)*scale;
  const p=(u,d,h)=>v(x+ca*u-sa*d,y+sa*u+ca*d,z+h*scale);
  const boot=shaft>0;
  // Heel cup, waist, toe box and rockered toe. Paired rings run along
  // the length of the shoe, so the sole turns with the upper.
  const profile=[[-.164,.044,.008,.157],[-.127,.064,0,.174],[-.048,.058,.009,.162],
    [.048,.072,0,.101],[.127,.069,.003,.081],[.168,.045,.021,.078],[.178,.019,.034,.073]];
  const rim=profile.map(([u,r,b,h])=>{
    const low=boot?.059:.033;
    return [[-r,b],[r,b],[r,low+b],[-r,low+b],[-r*.77,h+(boot?.046:0)],[r*.77,h+(boot?.046:0)]].map(([d,t])=>p(u,d,t));
  });
  for(let i=1;i<rim.length;i++){
    const a=rim[i-1],b=rim[i];
    for(const [l,r,m] of [[0,1,welt],[1,2,welt],[2,5,leather],[5,4,leather],[4,3,leather],[3,0,welt]])
      quad(a[l],a[r],b[r],b[l],m);
  }
  for(const [a,forward] of [[rim[0],false],[rim.at(-1),true]]){
    const cap=(u,b,c,d,m)=>forward?quad(a[u],a[b],a[c],a[d],m):quad(a[d],a[c],a[b],a[u],m);
    cap(0,1,2,3,welt);cap(3,2,5,4,leather);
  }
  if(boot){
    const ring=(u,r,t)=>[p(u,-r,t),p(-.018,-r,t),p(-.018,r,t),p(u,r,t)];
    const low=ring(-.153,.058,.151),high=ring(-.167,.074,shaft);
    for(let i=0;i<4;i++)quad(low[i],low[(i+1)%4],high[(i+1)%4],high[i],leather);
    quad(...high,coal);
    for(const h of [.243,shaft-.042]){
      const d=.0584+.016*(h-.151)/(shaft-.151),e=d+.016*.016/(shaft-.151);
      quad(p(-.153,-d,h),p(-.019,-d,h),p(-.019,-e,h+.016),p(-.153,-e,h+.016),pewter);
      quad(p(-.153,d,h),p(-.153,e,h+.016),p(-.019,e,h+.016),p(-.019,d,h),pewter);
    }
    for(let i=0;i<5;i++){
      const h=.202+i*(shaft-.232)/4;
      quad(p(-.016,-.045,h),p(-.016,.046,h+.014),p(-.016,.046,h+.024),p(-.016,-.045,h+.01),brass);
    }
  }else{
    for(let i=0;i<4;i++){
      const u=-.036+i*.02,h=.166-.6354*(u+.048);
      quad(p(u,-.048,h),p(u+.011,-.048,h-.006),p(u+.011,.05,h-.006),p(u,.05,h),milk);
    }
  }
}
function plinth(x,y,z,width,body,top){
  B(x-width*.478,y-.173,.146,x+width*.478,y+.218,z-.034,body);
  B(x-width*.5,y-.196,z-.039,x+width*.5,y+.233,z,top);
}
export function shoesOnQueen(l,r,t,first,store){
  const w=r-l,x=(l+r)*.5;
  if(w<.496)return;
  if(store==='BORDERLINE +'){
    B(l+.071,2.792,.147,r-.066,3.214,t,plum);
    for(const u of [l+.113,r-.111])B(u-.04,.862,.146,u+.04,.947,t,iron);
    B(l+.103,2.617,.156,r-.109,2.798,2.513,first?ox:pewter);
    B(l+.143,2.54,2.478,r-.147,2.632,2.521,daylight);
    for(const u of [l+.112,r-.153])B(u,.857,.181,u+.041,.89,2.197,brass);
    if(first){
      // Deep crimson display with high platforms above lace-up boots.
      plinth(x,.888,.532,w-.222,ox,black);
      for(const [f,s,m,h,a] of [[.18,.69,coal,.489,-.41],[.44,.535,ox,.383,-1.14],[.74,.814,black,.588,3.46]]){
        const u=l+f*w;
        B(u-.221,.739,.529,u+.21,1.062,s,iron);
        footwear(u,.863,s,a,1.16,m,h,pewter);
      }
      B(l+.199,2.071,1.933,r-.19,2.396,2.017,black);
      for(const u of [l+.351,r-.372])B(u-.018,2.148,1.99,u+.022,2.191,t,brass);
      footwear(l+w*.32,2.218,2.017,-.224,.97,ox,.41,black);
      footwear(l+w*.617,2.218,2.017,3.27,1.06,coal,.536,pewter);
    }else{
      for(const [f,z,h,a,m] of [[.216,.567,.492,-.71,black],[.505,.957,.429,3.44,plum],[.782,1.329,.57,-.18,ox]]){
        const p=l+w*f;
        plinth(p,.678+f*.628,z,.531,iron,brass);
        footwear(p,.678+f*.628,z,a,1.128,m,h,black);
      }
      // A near pair just above the sill is distinct from the
      // high display and the boots on the staggered plinths.
      if(w>1.57){
        const u=l+.349;
        plinth(u,.387,.453,.528,ox,pewter);
        footwear(u,.384,.453,-.238,.911,suede,0,cream);
        const p=r-.342;
        B(p-.268,.357,.148,p+.262,.603,.691,plum);
        B(p-.277,.334,.669,p+.274,.628,.725,milk);
        footwear(p,.474,.725,3.013,1.07,ox,.381,black);
        B(p-.092,.339,.477,p+.11,.36,.557,brass);
      }
      if(w>1.35){
        B(l+.112,1.884,1.521,r-.128,2.67,1.593,brass);
        B(l+.15,1.903,1.489,r-.155,2.064,1.526,daylight);
        footwear(l+.433,2.071,1.593,-.422,1.127,suede,.38,coal);
        footwear(r-.493,2.179,1.593,3.21,.995,ox,.436,cream);
      }
      B(l+.163,2.466,2.173,r-.165,2.796,2.246,daylight);
      for(const u of [l+.196,r-.214])B(u,2.641,2.211,u+.031,2.829,t,iron);
    }
  }else if(store==='GETOUTSIDE'){
    if(w<1.23){
      plinth(x,.901,.842,w-.142,oak,milk);
      footwear(x,.921,.842,3.274,1.132,ox,0,cream);
      return;
    }
    // Raise a boot beside the trainer so the welt clears the lower shelf.
    // Offset the wall samples so the fitting bench shows between them.
    for(const u of [l+.123,l+w*.47,r-.131])B(u-.023,.944,.144,u+.023,1.018,t,zinc);
    for(const [f,z,end,m] of [[.039,.572,.54,oak],[.445,1.044,.977,milk],[.047,1.518,.504,oak],[.457,1.946,.971,milk]]){
      B(l+f*w-.025,.532,z-.062,l+end*w+.029,1.076,z,m);
      B(l+f*w,.611,z-.074,l+end*w,.728,z-.058,daylight);
    }
    for(const [f,z,a,s,m] of [[.122,.572,-.148,1.093,suede],[.31,.572,-1.413,.957,plum],[.427,.572,3.57,1.132,lake],
      [.563,1.044,3.368,1.162,ox],[.803,1.044,-.753,.991,black],[.891,1.044,-1.076,.996,lake],
      [.174,1.518,3.539,.891,iron],[.341,1.518,-.308,1.156,lake],[.582,1.946,-.531,.989,redOak],[.762,1.946,3.281,1.191,plum]]){
      const tall=f===.762,raised=f===.174;
      if(raised){
        B(l+w*f-.161,.653,z,l+w*f+.162,.931,z+.119,ox);
        B(l+w*f-.172,.646,z+.112,l+w*f+.171,.938,z+.144,suede);
      }
      footwear(l+w*f,raised?.804:.789,z+(raised?.144:0),a,s,m,
        f===.122?.327:f===.341?.315:f===.563?.374:tall?.506:0,
        tall?suede:f===.341?coal:f===.582?plum:cream);
    }
    if(w>1.96){
      B(l+.079,1.791,.151,l+w*.351,2.112,.915,ox);
      B(l+.055,1.754,.901,l+w*.362,2.141,.978,cream);
      footwear(l+w*.22,1.967,.978,-.439,1.179,coal,.54,brass);
    }
    B(l+w*.556,1.704,.146,r-.164,2.247,.548,oak);
    B(l+w*.536,1.607,.533,r-.101,2.279,.663,slate);
    B(l+.227,2.814,.144,l+w*.412,3.316,1.314,redOak);
    B(l+.199,2.727,1.292,l+w*.428,3.363,1.367,milk);
    B(l+.309,2.953,1.358,l+.79,3.241,1.549,lake);
  }else{
    // One broad window and the narrow side of the footwear shop.
    const n=w>2.07?3:w>1.339?2:1;
    for(let i=0;i<n;i++){
      const f=(i+.5)/n,u=l+w*f,z=(first?[.841,1.196,.624]:[1.157,.665,.946])[i];
      plinth(u,.749+f*.673,z,Math.min(.63,w/n-.071),black,oak);
      if(i===0&&w/n>.629){
        footwear(u-.124,.748+f*.673,z,-1.641,1.081,black,.488,suede);
        footwear(u+.126,.748+f*.673,z,-1.362,1.081,black,.488,suede);
      }else footwear(u,.748+f*.673,z,[-.203,3.624,-1.342][i],1.11,[black,ox,suede][i],i===1?.489:.387,iron);
    }
    if(n===1){
      B(l+.057,2.682,1.23,r-.052,2.923,2.326,coal);
      B(l+.039,2.249,1.724,r-.04,2.774,1.803,oak);
      B(l+.065,2.333,1.702,r-.077,2.481,1.726,daylight);
      footwear(x,2.452,1.803,-.309,.922,ox,.442,brass);
    }
    B(l+.036,2.373,.162,r-.064,2.736,1.274,redOak);
    B(l+.049,2.167,1.239,r-.074,2.763,1.326,milk);
    if(n===3&&w>2.618){
      // Low side stand and a brass-trimmed wall bracket, each with
      // its own physical supports outside the entrance sightline.
      const p=r-.481,u=l+.594;
      plinth(p,.512,.446,.757,ox,cream);
      footwear(p-.145,.537,.446,-1.274,.954,suede,.373,black);
      footwear(p+.125,.527,.446,-1.376,.957,suede,.373,black);
      B(u-.417,1.528,.149,u-.38,1.591,1.941,iron);
      B(u+.342,1.528,.149,u+.379,1.591,1.941,iron);
      B(u-.438,1.352,1.851,u+.432,1.806,1.918,brass);
      B(u-.324,1.391,1.819,u+.341,1.479,1.854,daylight);
      footwear(u,1.551,1.918,-.283,1.154,ox,.397,black);
      B(x-.318,.281,.15,x+.267,.491,.376,redOak);
      B(x-.331,.257,.362,x+.288,.517,.422,black);
      footwear(x,.384,.422,3.07,1.011,black,0,suede);
    }
    if(n>=2){
      footwear(x,2.451,1.326,-.258,1.091,ox,.486,iron);
      B(l+.041,2.976,.153,r-.042,3.279,2.579,coal);
      B(l+.074,2.85,2.391,r-.072,3.042,2.457,daylight);
      for(const p of [l+.588,r-.591]){
        B(p-.383,2.509,1.698,p+.381,3.024,1.778,oak);
        B(p-.311,2.511,1.669,p+.313,2.646,1.702,daylight);
        footwear(p,2.737,1.778,p<x?-.37:3.239,.981,p<x?suede:coal,.325,brass);
      }
      B(x+.384,1.673,.176,r-.107,2.033,.536,ox);
      B(x+.326,1.649,.523,r-.096,2.067,.661,coal);
    }
  }
}
