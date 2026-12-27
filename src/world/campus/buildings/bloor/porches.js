// The two sides of the Annex. Coordinates along each survey edge, +Y inside.
// See docs/bloor-porches.md for the date of the shutters and roof evidence.
import {M,B,v,Y,Z,quad,rod,tri,panel,glazing,span,pair,cream,brass,ash,zinc,stone,iron,lead,lamp,inscription} from '../charles/parts.js';
const white=new M(0xeee6d6,.0214), render=new M(0xdedbcf,.0214), pine=new M(0x59382e,.0218),
  walnut=new M(0x412e29,.0218), sienna=new M(0x734938,.0218), gray=new M(0x353433,.0213),
  alcove=new M(0x39353a,.0214), linen=new M(0xbba894,.0219), brick=new M(0x923d30,.0215),
  oxblood=new M(0x81372c,.0218), salmon=new M(0xad483b,.0218), basalt=new M(0x715b50,.0216),
  boxwood=new M(0x455735,.0212), blossom=new M(0x9c5b87,.0212);
function lampShade(x,y,z){
  rod(v(x,y,z-.071),v(x,y,z),.073,lamp,10,.156);
  rod(v(x,y,z),v(x,y,z+.069),.176,walnut,10,.135);
}
function boardDoor(x,y,z,h,m,trim){
  B(x-.48,y,z,x+.48,y+.095,h,m);
  for(const a of [x-.512,x+.512])B(a-.037,y-.046,z,a+.037,y+.129,h+.072,trim);
  B(x-.53,y-.045,h,x+.53,y+.126,h+.064,trim);
  for(const s of pair)for(const [l,t]of [[z+.139,z+.727],[z+.814,h-.107]]){
    const u=x+s*.205;
    B(u-.175,y-.017,l,u+.175,y,t,trim);
    B(u-.149,y-.032,l+.039,u+.149,y-.013,t-.031,m);
  }
  rod(v(x-.383,y,z+1),v(x-.383,y-.098,z+1),.036,brass,8);
  B(x-.413,y-.101,z+.93,x-.353,y-.068,z+1.068,brass);
}
// Deep glazing with a timber stool, brick mould and a blind behind it.
function sash(x,w,z,t,y,m,div=2,fan=0,leadlight=false){
  const a=x-w*.5,b=x+w*.5;
  B(a,y+.447,z,b,y+.499,t,alcove);
  B(a,y,z,a+.059,y+.46,t,m);B(b-.059,y,z,b,y+.46,t,m);
  B(a,y,z,b,y+.466,z+.053,m);B(a,y,t-.06,b,y+.466,t,m);
  B(a-.067,y-.117,z-.073,b+.067,y+.137,z+.008,stone);
  panel(a+.05,b-.05,y+.092,z+.042,t-.054,glazing(-6));
  if(fan)B(a,y+.018,t-fan-.026,b,y+.128,t-fan+.026,m);
  for(let i=1;i<div;i++){
    const u=a+w*i/div;
    B(u-.024,y+.031,z,u+.024,y+.12,t,m);
  }
  if(leadlight&&fan){
    const n=Math.max(2,Math.floor((w-.1)/.211)),step=(w-.1)/n;
    for(let i=0;i<n;i++){
      const u=a+.05+step*i;
      for(const s of pair){
        const corner=v(u+(1+s)*step*.5,y+.044,t-fan*.5);
        for(const k of [.09,fan-.039])rod(v(u+step*.5,y+.045,t-k),corner,.008,iron,4);
      }
    }
  }
  const drop=Math.min((t-z)*.35,.16+.09*(Math.floor(5*x)%3+1));
  B(a+.062,y+.329,t-drop,b-.062,y+.376,t-.057,linen);
  for(let j=1;j<drop/.054-1;j++)B(a+.062,y+.312,t-.061-.054*j,b-.062,y+.332,t-.055-.054*j,cream);
}
function wall(w,h,material,openings,y=0){
  // Carve the window voids. No masonry immediately behind the glass.
  const cuts=[...new Set([0,h,...openings.flatMap(o=>[o[2],o[3]])])].sort((a,b)=>a-b);
  for(let i=1;i<cuts.length;i++){
    const a=cuts[i-1],b=cuts[i];
    const slots=openings.filter(o=>o[2]<=a&&o[3]>=b).sort((l,r)=>l[0]-r[0]);
    let x=0;
    for(const [u,d]of slots){panel(x,u-d*.5,y,a,b,material);x=u+d*.5}
    panel(x,w,y,a,b,material);
  }
  for(const [x,d,z,t,m,n,f,diamond]of openings)if(m)sash(x,d,z,t,y-.021,m,n,f,diamond);
}
function pitch(left,right,d,trim,roof){
  // Continue the underside behind the recessed bargeboards. The 9 Albany
  // dormer face is .247 m behind the drip edge, further than the old lip.
  const path=Y.scale(d),down=Z.scale(-.088),lip=Y.scale(Math.min(.462,d));
  quad(left,right,right.add(path),left.add(path),roof);
  quad(left.add(down),right.add(down),right,left,trim);
  quad(left.add(down),left.add(down).add(lip),right.add(down).add(lip),right.add(down),trim);
  const l=left.add(path),r=right.add(path);
  quad(l,r,r.add(down),l.add(down),trim);
}
function doorFlowers(x){
  rod(v(x,-.543,.211),v(x,-.543,.487),.134,basalt,10,.21);
  rod(v(x,-.543,.45),v(x,-.543,.499),.231,walnut,10);
  for(let i=0;i<13;i++){
    const a=i*2.398,dx=.197*Math.sin(a),dy=.189*Math.cos(a);
    const p=v(x+dx,-.543+dy,.539+.092*Math.sin(i*.679));
    rod(v(x,-.543,.39),p,.063,boxwood,5,.094);
    rod(p,p.add(v(dx*.36,dy*.37,.059)),.043,blossom,6,.064);
  }
}
function albanyRoof(w,h){
  const x=w/2;
  // The hip is slightly offset to the north. The dormers rise through the
  // near slope. Close their side reveals down to the old survey plate.
  const a=v(x-7.957,.197,h),b=v(x+7.368,.197,h),
    c=v(x+7.487,17.99,h),d=v(x-7.985,17.99,h),p=v(x-3.34,5.21,h+2.814),q=v(x+3.23,5.21,h+2.814);
  quad(a,b,q,p,walnut);quad(d,p,q,c,walnut);
  tri(a,p,d,walnut);tri(b,c,q,walnut);
  // Close off the back hip against the ridge.
  for(const [l,r]of [[a,b],[b,c],[c,d],[d,a],[a,p],[b,q],[d,p],[c,q],[p,q]])rod(l,r,.062,pine,6);
  B(a.x,.144,h-.15,b.x,1.416,h-.018,pine);
  for(const s of pair){
    const u=x+s*2.409,lo=u-1.084,hi=u+1.084;
    for(const t of pair){
      const side=u+t*1.066;
      B(side-.043,1.524,h+.181,side+.043,4.967,h+2.216,walnut);
      const tip=v(u,1.266,h+2.948),end=v(u+t*1.259,1.266,h+2.219);
      pitch(t<0?end:tip,t<0?tip:end,3.56,pine,gray);
      B(end.x-.259,1.205,h+2.16,end.x+.259,4.672,h+2.256,pine);
      rod(end,tip,.048,sienna,4);
    }
    for(const a of [lo,hi-.15])B(a,1.51,h+.208,a+.15,1.795,h+2.152,pine);
    // Match the rake at the reveal, keeping the top of the infill buried
    // in the roof thickness over its entire width.
    const sweep=2.929-1.084*.729/1.259;
    tri(v(lo,1.513,h+sweep),v(hi,1.513,h+sweep),v(u,1.513,h+2.929),pine);
    panel(lo,hi,1.513,h+2.233,h+sweep,pine);
    panel(lo,hi,1.518,h+.191,h+.563,pine);
    panel(lo,hi,1.518,h+2.015,h+2.26,pine);
    sash(u,1.903,h+.542,h+2.029,1.478,walnut,2,.978);
    B(lo,1.39,h+2.017,hi,1.611,h+2.165,sienna);
  }
}
function albanyEntry(w,h){
  const x=w*.5,l=x-1.947,r=x+1.947;
  albanyRoof(w,h);
  panel(0,l,0,0,2.93,render);panel(r,w,0,0,2.93,render);
  panel(0,w,0,2.93,4.623,render);
  for(const [l,r]of [[0,.415],[w-.415,w]])sash((l+r)/2,r-l,4.623,6.042,0,walnut,1,.925);
  panel(.415,w-.415,0,4.623,6.042,render);panel(0,w,0,6.042,h,render);
  B(l,.202,0,r,.26,2.999,walnut);
  for(let i=0;i<37;i++){
    const a=l+(r-l)*i/37;
    B(a,.173,.254,a+(r-l)/37-.007,.208,2.932,i%5===2?sienna:pine);
  }
  B(l,-.114,.122,l+.107,.214,2.973,pine);B(r-.107,-.114,.122,r,.214,2.973,pine);
  B(l,-.686,.144,r,.205,.288,basalt);
  B(l-.049,-.71,.247,r+.049,.225,.319,stone);
  boardDoor(x+.701,.049,.32,2.511,oxblood,walnut);
  const f=x+.7;
  for(const d of [.157,.121]){
    const y=d>.13?-.021:-.033,a=v(f-d,y,2.236),b=v(f,y,2.022),c=v(f+d,y,2.236),e=v(f,y,2.45);
    quad(a,b,c,e,d>.13?cream:glazing(-4));
  }
  // Mail slots left of the entrance. The lettering cannot be read in full.
  B(x-1.28,.061,1.31,x-.315,.188,1.977,brass);
  for(let i=0;i<4;i++)for(let j=0;j<3;j++){
    const a=x-1.263+i*.234,z=1.343+.207*j;
    B(a,.042,z,a+.22,.075,z+.194,linen);
    B(a+.021,.031,z+.129,a+.19,.051,z+.148,iron);
    B(a+.066,.032,z+.051,a+.149,.047,z+.074,white);
  }
  B(x-.26,.076,1.86,x+.018,.18,2.352,cream);
  B(x-.118,.041,1.724,x+.021,.103,1.798,brass);
  inscription('9',x-.833,.044,2.1,.134,.167,brass);
  for(const u of [l+.394,r-.323])doorFlowers(u);
  B(l,-.821,2.797,r,.294,2.942,walnut);
  lampShade(x,-.522,2.796);
  for(const s of pair){
    const p=v(x,-.877,5.143),q=v(x+s*2.186,-.877,2.91);
    pitch(s<0?q:p,s<0?p:q,1.017,walnut,gray);
    rod(p,q,.062,sienna,4);
    const a=x+s*2.331;
    B(a-.31,-.814,2.863,a+.31,.177,2.964,pine);
    B(a-.344,-.893,2.932,a+.344,.191,3.018,lead);
    B(x+s*2.129-.111,-.644,2.765,x+s*2.129+.115,.107,2.916,walnut);
  }
  tri(v(x-2.17,-.685,2.88),v(x+2.17,-.685,2.88),v(x,-.685,5.07),walnut);
  for(let i=-14;i<=14;i++){
    const a=x+i*.143;
    B(a-.069,-.701,2.898,a+.069,-.65,5.021-Math.abs(i)*.148,i%3?pine:sienna);
  }
  B(0,-.076,h-.271,w,.117,h-.135,cream);
  B(-.031,-.124,h-.148,w+.031,.248,h+.059,walnut);
}
function albany(i,w,h){
  if(i===4)albanyEntry(w,h);
  else if(i===2||i===6){
    const left=i===2;
    const slots=[[w*(left?.359:.181),1.523,.374,1.236,iron],[w*(left?.836:.771),1.423,.374,1.236,iron]];
    if(left)slots.push([w*.348,2.304,2.31,3.614,walnut,2,.862]);
    else for(const u of [.459,.804])slots.push([w*u,1.039,2.31,3.614,walnut,1,.779]);
    for(const u of (left?[.314,.62]:[.424,.756]))slots.push([w*u,.907,4.623,6.042,walnut,1,.927]);
    wall(w,h,render,slots);
    B(.01,-.076,h-.271,w-.01,.128,h-.149,cream);
    for(const a of [.083,w-.092])rod(v(a,-.05,.395),v(a,-.05,h),.046,white,8);
  }else if(i===3||i===5)panel(0,w,0,0,h,render);
  else return false;
  return true;
}
// 6 Walmer. Height 11.56 m taken as ridge, not straight wall height.
// The front is viewed from the east. South is on the left.
function balusters(a,b,y,z,n){
  for(const k of [0,.791])B(a,y-.061,z+k,b,y+.062,z+k+.068,cream);
  for(let i=0;i<n;i++){
    const x=a+(b-a)*(i+.5)/n;
    B(x-.023,y-.034,z+.064,x+.023,y+.028,z+.791,white);
    B(x-.035,y-.043,z+.136,x+.035,y+.045,z+.257,cream);
  }
}
function poles(u,y,z,t){
  for(const [base,end,half,m]of [[z,z+.183,.263,basalt],[z+.182,z+.82,.231,cream],[z+.817,z+.94,.261,white],[t-.143,t,.251,cream]]){
    B(u-half,y-.191,base,u+half,y+.193,end,m);
  }
  B(u-.167,y-.201,z+.263,u+.167,y-.176,z+.754,linen);
  for(const s of pair){
    const x=u+s*.129;
    B(x-.086,y-.114,z+.939,x+.086,y+.114,t-.158,white);
    for(const a of [z+.979,t-.263])B(x-.103,y-.142,a,x+.103,y+.142,a+.094,cream);
    B(x-.027,y-.122,z+1.116,x+.027,y-.108,t-.266,cream);
  }
}
function goldsmithFront(w,h){
  const a=3.453,z=1.199,top=4.437;
  B(.027,.013,0,a,2.176,z,brick);
  B(0,-.117,z-.117,a,2.213,z,stone);
  for(let i=0;i<7;i++){
    const y=-2.084+i*.283,t=.148+(z-.148)*(i+1)/7;
    B(.54,y,.118,a-.487,y+.288,t,basalt);
    B(.526,y-.018,t-.052,a-.455,y+.291,t,ash);
  }
  for(const [base,head]of [[z,top],[top,h]]){
    const r=base===top;
    panel(0,a,2.099,base,head,brick);
    B(0,1.887,base,a,2.086,head,brick);
    B(0,-.092,head-.199,a,2.042,head,cream);
    B(0,-.129,head-.068,a,2.044,head+.022,white);
    B(a-.091,.026,base,a+.019,2.103,head,brick);
    boardDoor(2.191,1.671,base,base+2.186,pine,cream);
    sash(.873,.83,base+.609,base+2.24,1.692,cream,1,.42,true);
    sash(2.207,1.088,base+2.239,base+2.739,1.686,cream,2);
    for(const u of [.251,a-.239])poles(u,.089,base,head-.195);
    poles(.241,1.526,base,head-.195);
    lampShade(1.874,1.044,head-.208);
    span([.244,1.388],[.244,.18],()=>balusters(0,1.19,0,base+.045,11));
    if(r)balusters(.433,a-.427,.034,base+.066,23);
  }
  inscription('6',.254,-.123,1.768,.142,.216,iron);
  // Three planes of the canted bay, with leaded overlights.
  const c=w-.774,left=a+.709;
  for(const [p,q]of [[[a,.006],[left,-.294]],[[left,-.294],[c,-.294]],[[c,-.294],[w,1.041]]]){
    span(p,q,d=>{
      const slots=[];
      if(d>2)slots.push([d/2,d*.656,.43,1.057,iron,5]);
      for(const [s,t]of [[1.851,3.938],[4.812,7.058]])slots.push([d/2,d*(d<1?.759:.709),s,t,cream,1,.543,true]);
      wall(d,h,brick,slots);
      for(const [s,m]of [[.251,basalt],[1.157,basalt],[1.464,stone],[4.026,cream],[4.232,white],[4.394,cream],[7.171,white]]){
        B(-.008,-.084,s,d+.007,.169,s+.143,m);
      }
      for(const x of [0,d])B(x-.049,-.063,4.397,x+.049,.063,h,walnut);
    });
  }
  panel(w-.193,w,.012,0,h,brick);
  B(w-.19,.009,0,w,1.05,h,brick);
  // Round vent, paired dormer light and a tiny front rail within the
  // scalloped shingle field. Individual exposed courses narrow to the peak.
  const x=w*.5,mid=v(x,-.457,11.56);
  const e=v(-.21,-.457,h),f=v(w+.202,-.457,h);
  pitch(e,mid,18.672,cream,gray);pitch(mid,f,18.672,cream,gray);
  for(const side of [e,f]){
    rod(side,mid,.075,white,4);
    rod(side,side.add(Y.scale(18.665)),.073,lead,6);
  }
  rod(mid,mid.add(Y.scale(18.645)),.071,lead,6);
  tri(v(-.19,17.966,h),v(x,17.966,11.526),v(w+.19,17.966,h),brick);
  // Aperture left clear behind the deep horizontal attic window.
  const edge=(t)=>3.776*(1-(t-h)/(11.56-h));
  const lo=h+.531,hi=h+1.704;
  for(const [a,b]of [[h-.042,lo],[lo,hi],[hi,11.56]]){
    const c=edge(a),d=edge(b);
    if(a===lo){
      quad(v(x-c,-.218,a),v(x-1.594,-.218,a),v(x-1.594,-.218,b),v(x-d,-.218,b),oxblood);
      quad(v(x+1.594,-.218,a),v(x+c,-.218,a),v(x+d,-.218,b),v(x+1.594,-.218,b),oxblood);
    }else quad(v(x-c,-.218,a),v(x+c,-.218,a),v(x+d,-.218,b),v(x-d,-.218,b),oxblood);
  }
  for(let i=0;i<24;i++){
    const t=h+.165+i*.146;
    const w=edge(t+.109);
    for(let j=-16;j<17;j++){
      const a=x+j*.233+(i%2)*.116;
      if(Math.abs(a-x)+.117>w||(t<hi+.102&&t>lo-.146&&Math.abs(a-x)<1.718))continue;
      const y=-.241-.008*(i%2),m=(i+7*j)%3===0?salmon:oxblood;
      quad(v(a-.114,y,t),v(a,y-.014,t-.093),v(a+.114,y,t),v(a+.114,y+.012,t+.133),m);
      tri(v(a-.114,y,t),v(a+.114,y+.012,t+.133),v(a-.114,y+.012,t+.133),m);
    }
  }
  sash(x,3.191,lo,hi,-.312,cream,4,.352);
  B(x-1.738,-.496,lo-.121,x+1.738,.06,lo,white);
  balusters(x-1,x+1,-.497,lo-.31,18);
  const eye=v(x,-.248,10.447);
  for(const [r,m,d]of [[.327,walnut,.084],[.29,cream,.11],[.225,iron,.122]]){
    rod(eye,eye.add(Y.scale(-d)),r,m,24);
  }
  for(let i=-2;i<3;i++)B(x-.147,-.378,10.441+i*.057,x+.147,-.36,10.46+i*.057,lead);
  for(const [s,d,m]of [[h-.297,.564,cream],[h-.144,.62,walnut],[h-.061,.638,cream]])B(-.136,-d,s,w+.169,.316,s+.089,m);
  for(let j=0;j<19;j++){
    const u=.087+j*(w-.193)/18;
    B(u-.043,-.482,h-.416,u+.048,-.054,h-.283,cream);
    rod(v(u,-.064,h-.621),v(u,-.415,h-.315),.058,cream,4);
  }
  // Chimney to the north, set back from the verge.
  B(w-.555,4.021,h-.21,w-.071,4.852,h+3.006,brick);
  for(const t of [2.31,2.667,2.946])B(w-.628,3.955,h+t,w-.038,4.922,h+t+.092,oxblood);
  for(const y of [4.241,4.613])rod(v(w-.326,y,h+3.017),v(w-.326,y,h+3.312),.119,basalt,9);
}
function walmer(i,w,h){
  if(i===7)goldsmithFront(w,h);
  else if(i===4){
    const l=v(-.083,-.21,h),p=v(w*.5,-.21,11.19),r=v(w+.072,-.21,h);
    pitch(l,p,8.815,cream,gray);pitch(p,r,8.815,cream,gray);
    tri(v(0,0,h),v(w,0,h),v(w*.5,0,11.18),brick);
    tri(v(0,8.47,h),v(w*.5,8.47,11.18),v(w,8.47,h),brick);
    const slots=[];
    for(const x of [1.218,w/2,w-1.218])for(const z of [1.93,5.15])slots.push([x,1.313,z,z+1.996,cream,2,.404]);
    wall(w,h,brick,slots);
    sash(w*.5,1.368,h+.33,h+1.772,-.226,cream,2,.517,true);
  }else if(i===0){
    const slots=[];
    for(const u of [3.563,6.7,11.867,15.756])for(const z of [1.879,5.117])slots.push([u,1.279,z,z+2.022,cream,1,.469,true]);
    wall(w,h,brick,slots);
    B(7.963,-.296,4.382,10.192,.092,7.337,oxblood);
    for(const u of [8.612,9.559])sash(u,.791,4.863,6.997,-.359,cream,1,.494,true);
    for(const x of [8.21,9.975])rod(v(x,-.014,4.013),v(x,-.309,4.561),.072,cream,4);
  }else return false;
  return true;
}
function neighbour(w,h){
  // 8 Walmer has a low eave and a small garage under the left stack.
  const slots=[[1.887,2.72,.121,1.771]];
  for(const u of [1.952,w-1.917])for(const z of [2.154,4.992])slots.push([u,2.28,z,z+1.532,cream,3,.387]);
  slots.push([w-1.86,1.033,.19,2.076]);
  wall(w,h,brick,slots);
  for(let j=0;j<5;j++)B(.527,.032,.121+.33*j,3.247,.19,.444+.33*j,white);
  for(const x of [.484,3.273])B(x-.048,-.067,.116,x+.048,.131,1.787,cream);
  boardDoor(w-1.86,.019,.167,2.134,walnut,pine);
  B(.031,-.229,h-.163,w-.026,.072,h+.011,white);
  B(.011,-.29,h-.047,w-.009,.187,h+.075,lead);
  for(const u of [.07,w-.133])rod(v(u,-.113,.267),v(u,-.113,h),.055,zinc,7);
}
export function porch(id,i,w,h){
  if(id===357604)return albany(i,w,h);
  if(id===357854)return walmer(i,w,h);
  if(id===357978&&i===2){neighbour(w,h);return true}
  return false;
}
