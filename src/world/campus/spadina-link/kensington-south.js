import {footwear} from './courage-shoes.js';
import {shopEntry} from './kensington-parlours.js';
import {courage} from './kensington-vintage.js';
import {lowerRiser} from './detail.js';
import {cellar,paired} from '../../../simulation/kensington-well.js';
// West side between Dundas and Fitzroy. City HCD vol. 2, pp. 107,
// 108 and 110. The transition from the municipal upper roof to the
// street-level splay, risers and interior layouts are estimated.
import {B,v,M,quad,tri,rod,pipe,span,side,under,wall,paint,cream,iron,ink,brass,glass,lead,
  zinc,ash,limestone,tar,maple,fir,lit,glow,line,arc,ring,ellipse,ledge,
  shade,casing,panel,sash,gable,streetShop,roofPlate} from './market-joinery.js';
import {hall} from './oxford-terrace.js';
const lagoon=new M(0x187db4,.0215),denim=new M(0x265c87,.0218),washed=new M(0x99aca0,.0215),
  moon=new M(0xdcd9d4,.0215),storm=new M(0x8796a9,.0215),blue=new M(0x293447,.0218),
  walnut=new M(0x573630,.0218),oak=new M(0x805241,.0218),lemon=new M(0xd6ab59,.27);
function terrace(a,b){
  // A narrow opening to the dining area on the shop side of the fence.
  for(const y of [-3.324,-3.103,-1.571])for(const x of [a+.081,b-.081]){
    B(x-.066,y-.066,.145,x+.066,y+.066,1.267,walnut);
    B(x-.085,y-.085,1.256,x+.085,y+.085,1.291,oak);
  }
  for(const z of [.204,.574,1.021]){
    B(a,-3.391,z,b,-3.273,z+.087,walnut);
    for(const x of [a,b-.098])B(x,-3.327,z,x+.098,-.816,z+.087,walnut);
  }
  for(let x=a+.116;x<b-.137;x+=.186)B(x,-3.357,.232,x+.128,-3.301,1.031,oak);
  for(const x of [a+.028,b-.077])for(let y=-3.168;y< -.99;y+=.173)
    B(x,y,.227,x+.057,y+.134,1.031,oak);
  for(const x of [a+.839,b-.841]){
    pipe(x,-1.951,.145,.885,.066,iron);
    pipe(x,-1.951,.859,.917,.458,maple,10);
    for(const y of [-1.204,-2.722]){
      pipe(x,y,.143,.626,.052,iron);
      pipe(x,y,.598,.685,.242,oak,8);
      const r=y< -2?-1:1;
      for(const u of [x-.16,x+.16])pipe(u,y+r*.185,.616,1.083,.021,iron,5);
      B(x-.198,y+r*.185-.023,.953,x+.198,y+r*.185+.027,1.081,oak);
    }
  }
  // Two trimmed shrubs and a folded umbrella sit inside the railing.
  for(const [x,y,t] of [[a+.37,-1.49,1.838],[b-.337,-1.031,1.952],[b-.493,-2.981,1.477]]){
    rod(v(x,y,.136),v(x,y,.579),.147,walnut,9,.221);
    pipe(x,y,.526,t-.143,.036,oak);
    for(let i=0;i<27;i++){
      const u=x+.164*Math.cos(i*2.399),d=y+.147*Math.sin(i*2.399),h=.564+(t-.619)*i/27;
      rod(v(x,y,h-.144),v(u,d,h+.087),.076,i%3?paint.spruce:paint.green,6,.151);
    }
  }
  const u=(a+b)/2;
  pipe(u,-1.482,.146,2.732,.035,iron,7);
  rod(v(u,-1.482,.952),v(u,-1.482,2.591),.263,ink,11,.037);
  for(let j=0;j<10;j++)rod(v(u+.26*Math.cos(j*.628),-1.482+.26*Math.sin(j*.628),.937),
    v(u,-1.482,2.622),.017,storm,5);
  // The dark folding screen and festoon above it.
  pipe(b-.076,-3.319,1.219,3.129,.03,iron);
  const a0=v(b-.076,-3.319,3.118),a1=v(a-.134,-.193,3.051);
  let last=a0;
  for(let i=1;i<=12;i++){
    const t=i/12,s=a0.add(a1.sub(a0).scale(t)).sub(v(0,0,.831*t*(1-t)));
    rod(last,s,.011,iron,4);
    pipe(s.x,s.y,s.z-.113,s.z,.019,iron,5);
    pipe(s.x,s.y,s.z-.157,s.z-.09,.034,lit.gold,6);
    last=s;
  }
}
function tavern(e,h){
  const {l,r,b}=e,x=(l+r)*.5;
  streetShop(e,wall.brick,ink,'seating',2.572,.298,4);
  panel(l,r,0,2.572,3.854,wall.brick);
  B(l+.021,-.252,2.602,r-.042,.067,3.759,paint.black);
  for(const z of [2.59,3.698])B(l,-.333,z,r,-.133,z+.103,ink);
  line('LAST',l+.761,-.26,3.352,1.11,.237,lemon,2,.013);
  line('TEMPTATION',x+.681,-.261,3.161,r-l-1.761,.612,lemon,1,.014);
  for(const u of [l+.277,x,r-.317]){
    rod(v(u,-.092,3.824),v(u,-.647,3.939),.021,iron,5);
    rod(v(u,-.647,3.951),v(u,-.588,3.792),.062,ink,8,.154);
    pipe(u,-.588,3.788,3.801,.117,glow,8);
  }
  for(const [a,t] of [[l,x],[x,r]]){
    sash(a,t,3.854,h-.618,wall.brick,'w',cream,limestone);
    const c=(a+t)*.5;
    for(const s of [-1,1])for(const z of [4.661,5.513,6.326])
      B(c+s*.874-.121,-.053,z,c+s*.874+.121,.017,z+.222,limestone);
    for(let j=-3;j<=3;j++){
      const a=c+j*.222;
      B(a-.104,-.105,6.861,a+.104,-.012,7.214,j===0?limestone:wall.red);
    }
  }
  ledge(l,r,.219,h-.696,.122,ink);
  ledge(l,r,.159,h-.5,.069,oak);
  for(let u=l+.097;u<r-.075;u+=.221)B(u,-.176,h-.826,u+.104,.015,h-.659,ink);
  panel(l,r,0,h-.618,h,wall.brick);
  for(const u of [l,r-.389])B(u,-.066,h-.489,u+.389,.297,h+.178,wall.rust);
  ledge(l,r,.117,h,.091,lead);
  B(l+.447,-.054,h,r-.464,.126,h+.134,wall.red);
  ledge(l+.404,r-.418,.141,h+.105,.091,lead);
  terrace(b+.433,r-.098);
  for(const u of [l+.217,r-.142]){
    rod(v(u,.037,2.864),v(u,-.671,2.858),.033,iron,6);
    rod(v(u,-.596,2.849),v(u,-.596,2.578),.071,brass,7,.118);
    pipe(u,-.596,2.417,2.598,.118,lit.gold,8);
    pipe(u,-.596,2.368,2.419,.124,ink,8);
  }
  // Back counter and illuminated shelving in the right window.
  for(const h of [.893,1.467,1.938]){
    B(b+.305,1.932,h,r-.24,2.53,h+.06,oak);
    B(b+.338,1.942,h-.027,r-.287,1.996,h,lit.gold);
    const drinks=h<1?
      [[.442,.189,.073,paint.wine],[.689,.267,.063,cream],[1.961,.273,.084,wall.honey],[2.227,.227,.091,walnut],[3.191,.314,.066,paint.bottle]]:
      h<1.5?[[.604,.261,.068,wall.honey],[.932,.334,.077,paint.bottle],[1.153,.28,.074,cream],
        [1.419,.218,.089,paint.wine],[1.913,.209,.086,wall.honey],[2.774,.312,.049,lemon],[2.947,.312,.049,lemon]]:
      [[.463,.244,.081,paint.bottle],[.659,.22,.062,paint.bottle],[.866,.246,.075,paint.wine],[2.129,.209,.103,wall.honey],
        [3.056,.308,.068,cream],[3.253,.291,.072,wall.honey]];
    for(const [offset,rise,radius,m] of drinks){
      const x=b+offset,y=2.142+.042*Math.sin(offset*13),top=h+rise+.06;
      pipe(x,y,h+.06,top,radius,m,8);
      rod(v(x,y,top-.003),v(x,y,top+.043),radius,m,8,radius*.41);
      pipe(x,y,top+.042,top+.114,radius*.41,m,8);
      pipe(x,y,top+.109,top+.131,radius*.48,brass,7);
      if(offset===.866||offset===3.191||offset===1.419){
        rod(v(x,y,h+.106),v(x,y,h+.151),radius+.003,brass,8);
      }else if(offset===2.774||offset===2.947||offset===.932){
        ellipse(x,y-radius-.005,(h+.064+top)/2,radius*1.437,.119,ink,9);
      }else if(offset!==2.129&&offset!==.442){
        const q=y-radius-.004;
        const a=radius*.785,k=top-.057;
        quad(v(x-a,q,h+.116),v(x+a,q,h+.094),v(x+a,q,k),v(x-a,q,k+.022),m===cream?blue:cream);
      }
    }
  }
  // Shelved mirror behind the taps. The cellar door occupies the
  // far end, away from both entrance and cash register.
  B(b+.349,2.591,.31,r-.352,2.65,2.431,walnut);
  panel(b+.426,r-1.171,2.581,1.131,2.352,zinc);
  for(const x of [b+1.364,b+2.2])B(x-.026,2.242,1.027,x+.025,2.642,2.357,brass);
  B(r-1.11,2.573,.314,r-.337,2.637,2.372,oak);
  panel(r-1.032,r-.418,2.567,1.381,2.201,ink);
  B(r-.483,2.514,1.102,r-.423,2.604,1.309,brass);
  for(const x of [b+.39,b+1.91,r-.893]){
    B(x-.231,1.641,2.524,x+.304,1.763,2.564,brass);
    pipe(x,1.717,2.427,2.526,.093,glow,7);
  }
  // Frosted tumblers and a separate brass beer engine on the counter.
  for(const [u,h] of [[1.071,1.122],[1.276,1.164],[1.521,1.103],[2.68,1.212],[2.836,1.202]]){
    pipe(b+u,2.131,.949,h,.062,glass,8);
    pipe(b+u,2.131,h-.011,h+.008,.065,cream,8);
  }
  for(const x of [b+.335,r-.273])B(x-.038,2.241,.3,x+.04,2.579,2.111,walnut);
  pipe(b+1.55,1.523,1.164,1.624,.053,brass,8);
  rod(v(b+1.307,1.523,1.582),v(b+1.811,1.523,1.582),.051,brass,8);
  for(const u of [1.351,1.55,1.749]){
    rod(v(b+u,1.54,1.583),v(b+u,1.393,1.506),.023,brass,7);
    rod(v(b+u,1.447,1.535),v(b+u,1.407,1.77),.026,ink,6);
  }
  B(b+.292,1.281,.299,r-.251,1.694,1.086,walnut);
  B(b+.257,1.242,1.081,r-.21,1.787,1.164,cream);
}
function vintage(e,h){
  const {l,r,b}=e,x=(l+r)*.5;
  streetShop(e,lagoon,cream,courage,2.681,.414,3);
  shopEntry(e,2.681);
  // Vintage shop: side rails with strings of beads beside a narrow
  // full-length mirror. Merchandise kept behind the fixed leaf.
  const beadY=e.d+.561;
  B(e.a+.009,beadY,.519,e.a+.061,beadY+.722,2.042,walnut);
  B(e.a+.055,beadY+.051,.589,e.a+.077,beadY+.681,1.987,zinc);
  B(e.b-.104,beadY-.024,1.99,e.b-.009,beadY+.7,2.024,maple);
  for(const [offset,len,color] of [[.05,.519,lemon],[.197,.362,walnut],[.314,.688,washed],[.546,.444,denim]]){
    const d=beadY+offset;
    pipe(e.b-.082,d,1.971-len,2.011,.008,brass,5);
    for(let j=0;j<6;j++)pipe(e.b-.082,d,1.972-len+j*.034,2-len+j*.034,.021,color,6);
  }
  // HCD p.107. Low stepped boot stands flank the open path. The front
  // of both stands is included in the pavement mask in market-limits.
  for(const [left,right,front,rear,tiers]of [[l+.153,e.a-.192,-.993,-.166,2],[b+.288,r-.107,-.635,-.112,1]]){
    const k=Math.floor((right-left)/.342),pitch=(right-left)/k;
    const run=(rear-front)/tiers;
    for(let j=0;j<tiers;j++){
      const d=front+j*run,h=.214+j*.263;
      B(left,d,.143,right,d+run,h-.027,denim);
      B(left,d,h-.027,right,d+run,h,walnut);
      for(let m=0;m<k;m++){
        const x=left+pitch*(m+.5),kind=m+3*j+(tiers===1?5:0);
        for(const side of [-1,1])
          footwear(x+side*.083,d+.027+.012*(m%3),h,kind,side);
      }
    }
  }
  panel(l,r,0,2.681,3.528,lagoon);
  shade(l+.027,r-.028,0,3.561,1.413,.391,denim,lagoon,.329);
  line('COURAGE MY LOVE',x,-1.424,3.008,r-l-.792,.182,cream,1,.009);
  B(l-.018,-1.518,3.531,r,-.003,3.722,lagoon);
  for(const z of [3.763,4.539])B(l,-1.491,z,r,-1.429,z+.054,denim);
  for(let u=l+.023;u<r-.045;u+=.178){
    pipe(u,-1.449,3.754,4.567,.019,iron,5);
    if(u>l+.6&&u<x-.81||u>x+.591&&u<r-.48){
      rod(v(u,-1.259,3.733),v(u,-1.259,3.96),.067,wall.warm,7,.093);
      for(const s of [-1,1])rod(v(u,-1.249,3.931),v(u+.096*s,-1.369,4.176),.058,paint.green,5,.011);
    }
  }
  const g=l+2.032;
  sash(l,g,3.528,h-.766,lagoon,'t',denim,lagoon);
  sash(g,r,3.528,h,lagoon,'w',denim,lagoon);
  panel(l,g,0,h-.766,h,lagoon);
  ledge(l,g,.223,h-.795,.099,denim);
  gable(g-.06,r+.048,h,2.41,lagoon,denim,'loft',6.236);
  const u=b+.211;
  B(u,-.151,.147,u+.112,.043,3.557,lagoon);
  // A suspended rail, separate fastening points and graded drops.
  const y=.177;
  rod(v(l+.193,y,1.956),v(l+2.711,y,1.956),.017,brass,6);
  for(const k of [l+.228,l+2.659])pipe(k,y,1.946,2.676,.014,iron);
  for(const [i,len]of [.333,.204,.462,.321,.273,.42].entries()){
    const ax=l+.394+i*.407,w=i%2?.135:.157,m=[paint.wine,brass,lagoon,paint.mango,iron,paint.red][i];
    arc(ax,y,1.911,w,len,.014,m,11,Math.PI,2*Math.PI);
    for(const sign of [-1,1])pipe(ax+sign*w,y,1.902,1.966,.012,brass,5);
    ellipse(ax,y-.017,1.894-len,i%2?.049:.072,.103,brass,8);
  }
}
// The canted sections genuinely turn with the three panes, including the
// floor, outer pilasters and internal returns. No flat window behind them.
function bay(l,r,d,h,m,f,high,no){
  const w=r-l,points=[[l,0],[l+w*.233,-d],[r-w*.233,-d],[r,0]];
  for(let i=0;i<3;i++)span(points[i],points[i+1],s=>{
    const panes=high?[[0,3.343],[3.343,h]]:[[0,h]];
    for(const [z,t]of panes){
      const low=z?z+.51:high?1.223:.714,top=t-.472;
      const a=s*.177,b=s-a;
      const skin=no==='22'&&z>0?wall.honey:m;
      if(no==='22'&&i===1&&!z){
        // No opaque bay backing inside the basement high light.
        const u=cellar.l+.159-points[1][0],v=cellar.r-.159-points[1][0];
        panel(0,s,0,0,.223,skin);panel(0,u,0,.223,.714,skin);
        panel(v,s,0,.223,.714,skin);panel(0,s,0,.714,low,skin);
        panel(0,a,0,low,t,skin);panel(b,s,0,low,t,skin);
      }else{
        panel(0,a,0,z,t,skin);panel(b,s,0,z,t,skin);
        panel(a,b,0,z,low,skin);
      }
      panel(a,b,0,top,t,skin);
      panel(a,b,.041,low,top,glass);
      casing(a-.009,b+.009,-.025,low-.016,top+.017,f,.044);
      for(const x of [a,b])side(x,0,.292,low,top,m,x===b);
      B(a,-.033,low+(top-low)*.56,b,.067,low+(top-low)*.56+.066,f);
      ledge(a-.071,b+.071,.136,low-.088,.096,f);
      ledge(a-.052,b+.052,.109,top,.085,f);
      if(high&&i===1)arc(s*.5,-.026,top,(b-a)*.53,.172,.035,f,10);
    }
    B(.006,-.059,.428,.072,.017,h-.044,f);
    ledge(0,s,.124,h-.131,.124,f);
  });
  // Close the full recess well behind the window seats.
  panel(l,r,.938,0,h,walnut);
  side(l,.0,.939,.119,h,ash);side(r,0,.939,.119,h,ash,true);
  for(const z of high?[.922,3.355,h-.066]:[.527,h-.085]){
    under(l,r,0,.941,z,ash);
    roofPlate(points,z,ash);
  }
  // Different joinery on each side of the shared party wall. These
  // rooms are inferred. Keep the angled panes and the cellar separate.
  const c=(l+r)*.5,j=l+w*.236,k=r-w*.236;
  if(no==='16'){
    // Pale roller and a work table tucked into the south bay.
    pipe(j+.187,.161,.527,1.262,.033,oak,6);
    pipe(k-.167,.161,.527,1.262,.033,oak,6);
    B(j-.047,-.081,1.257,k+.056,.293,1.314,maple);
    for(let n=0;n<4;n++)B(c-.18+n*.013,.02,1.316+n*.047,c+.183,.232,1.357+n*.047,n%2?denim:cream);
    B(j-.022,-.193,2.467,k+.018,-.151,3.197,cream);
    B(j-.036,-.209,3.164,k+.021,-.128,3.233,ash);
    for(const x of [j+.015,k-.015])pipe(x,-.171,3.196,h-.065,.017,brass,5);
    B(j-.042,-.222,2.442,k+.041,-.132,2.478,oak);
    pipe(c+.276,-.161,1.641,2.473,.006,brass,5);
  }else if(no==='18'){
    // The grille in the low well stops short of this sill.
    B(j-.066,.042,.527,k+.083,.831,1.007,walnut);
    B(j-.089,.007,1.006,k+.118,.844,1.061,maple);
    for(let i=0;i<3;i++){
      const x=c-.381+i*.381;
      B(x-.147,-.008,1.063,x+.147,.417,1.181,i===1?wall.rose:wall.cream);
    }
    for(let i=0;i<10;i++){
      const z=2.316+.079*i;
      quad(v(j,-.078,z),v(k,-.078,z),v(k,-.03,z+.062),v(j,-.03,z+.062),cream);
    }
    for(const x of [j+.053,k-.062])pipe(x,-.062,2.319,h-.063,.009,lead,5);
  }else if(no==='20'){
    // Low case with a mirrored back. Two separate floor levels.
    B(j+.031,.197,.922,k-.024,.831,1.977,oak);
    for(let i=0;i<3;i++){
      const p=j+.1+i*(k-j-.136)/3;
      panel(p,p+(k-j-.228)/3,.188,1.016,1.867,walnut);
      B(p+.151,.135,1.491,p+.246,.203,1.531,brass);
    }
    B(j-.042,.107,1.958,k+.043,.843,2.041,cream);
    B(c-.352,.683,2.073,c+.348,.737,2.853,brass);
    panel(c-.297,c+.291,.679,2.126,2.793,zinc);
    for(const x of [j+.037,k-.073])pipe(x,.062,2.044,2.377,.08,wall.sand,9);
    B(j-.048,.138,5.931,k+.049,.242,5.982,maple);
    for(const x of [j+.042,k-.042])pipe(x,.192,5.96,h-.047,.017,brass,5);
    for(let i=0;i<14;i++){
      const x=j+.019+i*(k-j-.052)/13;
      B(x-.026,.176,3.651,x+.022,.215,5.951,i%2?washed:cream);
    }
  }else{
    for(const [floor,head]of [[.922,3.017],[3.355,h-.228]]){
      for(const s of [-1,1])for(let i=0;i<5;i++){
        const x=(s<0?j:k)-s*.074*i;
        B(x-.043,.109+i%2*.027,floor+.211,x+.044,.221,head,storm);
      }
      B(j-.147,.195,head-.039,k+.148,.241,head+.041,brass);
      for(const x of [j+.03,k-.03])pipe(x,.217,head,head>4?h-.048:3.361,.019,brass,5);
    }
    B(c-.472,.205,.922,c+.438,.841,1.927,denim);
    B(c-.531,.127,1.919,c+.486,.88,1.981,oak);
    for(let i=0;i<3;i++){
      B(c-.422,.19,1.019+i*.271,c+.389,.209,1.256+i*.271,blue);
      B(c-.086,.152,1.108+i*.271,c+.101,.204,1.146+i*.271,brass);
    }
    pipe(c,.442,1.981,2.354,.022,brass);
    pipe(c,.442,1.981,2.043,.138,lead,10);
    rod(v(c,.442,2.213),v(c,.442,2.479),.192,lit.gold,10,.103);
  }
  roofPlate(points,h,tar);
}
function filigree(l,r,h,rise,f){
  const c=(l+r)*.5;
  for(const sign of [1,-1]){
    const end=sign<0?l:r;
    for(let j=1;j<=9;j++){
      const s=j/10,x=c+(end-c)*s,z=h+rise*(1-s)-.257;
      ring(x,-.211,z,.082,.089,f,.029,10);
      pipe(x,-.211,z-.161,z-.061,.016,f,5);
    }
  }
}
// HCD plates 108,110 and field check of the respective front aprons.
// The title boundary at 16 passes through the entrance. The shared gable,
// the two splays and image proportions govern the doors, not that offset.
function gardenPair(left,l,r,d){
  const c=left?[0xab715a,0x985d4a,0xb1725a,0xa56b52]:[0xa49f91,0xa5a294,0xafa899,0xaaa59d];
  const stone=c.map(x=>new M(x,.0214)),w=left?.256:.619,h=left?.135:.606;
  const back=-.576;
  under(l,r,d,back,.143,lead);
  for(let j=0,y=d;y<back-.035;j++,y+=h){
    for(let i=0,x=l-(left&&j%2?w*.5:0);x<r-.047;x+=w,i++){
      const a=Math.max(l,x),b=Math.min(r,x+w-.011);
      if(b-a>.024)under(a,b,y,Math.min(back,y+h-.012),.147,stone[(i*3+j*j+i*j)%4]);
    }
  }
}
function wireFence(x,y,X,Y,lo,hi){
  // Opposite-hand runs clipped at the top and bottom bars. Both runs
  // span the same posts; avoid extending the wire into the entry path.
  const w=Math.hypot(X-x,Y-y),at=(d,z)=>v(x+(X-x)*d/w,y+(Y-y)*d/w,z);
  for(const z of [lo,hi])rod(at(0,z),at(w,z),.017,iron,6);
  for(const hand of [-1,1]){
    const run=(hi-lo)*.622;
    for(let i=-run;i<w-.014;i+=.139){
      const a=Math.max(i,0),b=Math.min(w,i+run);
      if(b-a>.015)rod(at(a,hand===1?lo+(a-i)/.622:hi-(a-i)/.622),
        at(b,hand===1?lo+(b-i)/.622:hi-(b-i)/.622),.006,iron,4);
    }
  }
}
function turnedEntry(x){
  // Stay on the existing rail centres, inside their contact rectangles.
  const u=x-.603,t=x+.603,y=-1.117;
  for(const a of [u,t]){
    for(const [z,h,r,s] of [[1.432,1.639,.032,.033],[1.639,1.707,.031,.019],[1.707,1.946,.019,.033],
      [1.946,2.646,.033,.021],[2.646,2.768,.021,.033],[2.768,3.284,.033,.033]])
      rod(v(a,y,z),v(a,y,h),r,paint.white,8,s);
    for(const z of [1.69,1.947,2.642,2.74,2.8,3.096])pipe(a,y,z,z+.028,.034,cream,8);
    B(a-.047,y-.052,3.203,a+.046,.018,3.303,cream);
    const dir=a===u?1:-1;
    rod(v(a,y,2.769),v(a+.18*dir,y,3.098),.032,paint.white,6);
    rod(v(a,y,2.77),v(a,y+.303,3.244),.023,cream,6);
  }
  B(u-.068,y-.091,3.287,t+.072,.016,3.372,paint.white);
  B(u-.092,y-.119,3.368,t+.096,.017,3.424,lead);
  B(u-.048,y-.036,3.043,t+.05,y+.036,3.092,cream);
  for(let j=1;j<=7;j++){
    const a=u+(t-u)*j/8;
    pipe(a,y,3.077,3.29,.02,cream,7);
    pipe(a,y,3.198,3.247,.033,paint.white,7);
  }
  arc(x,y,2.824,.603,.241,.024,cream,16);
}
// Openwork skirt at No.20. Guard footprint matches the white deck in
// market-limits; the south bay sill is above the platform.
function porch20(){
  const a=.073,b=2.351,y=-2.294;
  B(a,y,.799,b,-.533,.908,paint.white);
  for(let i=0;i<11;i++){
    const d=y+.016+i*.159;
    B(a+.012,d,.907,b-.017,d+.151,.929,moon);
  }
  for(const x of [a+.059,b-.057]){
    B(x-.043,y+.011,.131,x+.043,-.557,.865,cream);
    B(x-.049,y+.012,.839,x+.049,y+.114,1.209,paint.white);
    B(x-.057,y+.004,1.18,x+.057,y+.121,1.226,cream);
  }
  // Crossed wooden laths below the platform. Stop each diagonal at
  // its stile and leave the upright pickets only above the deck.
  const l=a+.078,r=b-.078,z0=.166,z1=.811;
  for(const sign of [-1,1]){
    const dy=sign===1?.033:.063;
    for(let j=-4;j<18;j++){
      const x=l+j*.173;
      const u=Math.max(l,x),t=Math.min(r,x+z1-z0);
      if(t-u<.015)continue;
      const point=p=>v(p,y+dy,sign>0?z0+p-x:z1-p+x);
      rod(point(u),point(t),.019,sign>0?paint.white:cream,6);
    }
  }
  B(a+.01,y+.014,.131,b-.012,y+.121,.184,cream);
  for(const z of [.987,1.138])B(a+.035,y+.046,z,b-.023,y+.083,z+.031,paint.white);
  for(let i=0;i<17;i++){
    const x=a+.173+i*.119;
    B(x,y+.052,.923,x+.029,y+.088,1.151,paint.white);
  }
}
function homes(id,e,h){
  const {a,b,l,r,no}=e,high=id===140260,left=no==='16'||no==='20';
  const m=high?(left?moon:wall.rose):(left?washed:wall.red);
  const f=high?(left?paint.white:wall.gold):(left?paint.ivory:cream);
  const u=left?l:b+.207,t=left?a-.207:r,z=high?3.343:3.591;
  if(high){
    e.shared=paired(no);
    if(!left)basement();
    else{
      porch20();
      // Historical glazing inscription reported in the September 2023
      // street check. Letter spacing and colour are estimates. Both words
      // sit in the central light, between the two vertical muntins.
      line('FAM',e.x,e.d-.004,2.509,.201,.084,cream,1,.002);
      line('JAM',e.x,e.d-.004,2.408,.195,.084,cream,1,.002);
      // Field check and plate 110: the checkered pavement continues
      // across both stair widths, stopping before the lower stair.
      const pitch=1.534;
      for(let j=0;j<3;j++)for(let i=0;i<4;i++){
        const x=.074+pitch*i,y=-6.307+j*1.284;
        under(x,x+pitch-.012,y,y+1.272,.145,(i+j)%2?cream:lead);
      }
      under(.071,2.231,-2.444,-.622,.142,limestone);
      for(let j=0;j<4;j++){
        const x=.101+j*.517;
        for(let i=0;i<4;i++)under(x,x+.503,-2.438+i*.453,-1.996+i*.453,.146,ash);
      }
    }
  }
  if(!high)gardenPair(left,l+.017,r-.019,-5.647);
  hall({...e,l:left?t:l,r:left?r:u},z,m,f,no==='18'?cream:ink);
  bay(u,t,high?.486:.56,high?h:z,m,f,high,no);
  if(high){
    const upper=left?m:wall.honey;
    sash(left?t:l,left?r:u,z,h,upper,'w',f,f);
    const start=u-.071,end=t+.076,rise=left?3.055:3.129;
    span([start,-.465],[end,-.465],w=>{
      gable(0,w,h,rise,upper,f,'loft',6.087);
      if(left)filigree(0,w,h,rise,f);
      else{
        const c=w*.5;
        arc(c,-.36,h+1.176,.363,.514,.041,f,12);
        B(c-.026,-.37,h+.774,c+.027,-.234,h+1.582,f);
      }
    });
    // Narrow hood ornaments and brackets above the raised sashes.
    for(let j=0;j<7;j++){
      const x=a-.066+j*.165;
      B(x,-.203,z-.034,x+.088,-.081,z+.046,f);
    }
    for(const x of [a-.082,b+.078]){
      B(x-.056,-.194,z-.321,x+.051,-.089,z+.016,f);
      rod(v(x,-.167,z-.278),v(x,-.298,z+.039),.029,f,5);
    }
    B(a-.195,-.327,z+.023,b+.198,.034,z+.112,f);
    ledge(left?t:l,left?r:u,.144,h-.127,.135,f);
    return;
  }
  const split=left?t:u;
  // The upper roof datum is a ridge. The eave sits below it, leaving
  // the narrow two-colour gable above the attic on HCD plate 108.
  h-=1.086;
  // Low cellar lights under the two bays, HCD plate 108.
  const x=left?1.094:6.636, width=left?.792:.641;
  B(x-width*.5-.075,-.604,.142,x+width*.5+.075,-.556,.665,cream);
  panel(x-width*.5,x+width*.5,-.608,.159,.604,ink);
  for(const i of [-1,0,1])B(x+i*width*.31-.018,-.636,.157,x+i*width*.31+.018,-.603,.611,f);
  const start=left?.116:5.911,end=left?2.072:7.361,front=left?-1.418:-1.074;
  for(const u of [start,end-.067])B(u,front,.134,u+.067,-.566,.305,wall.grey);
  B(start,front,.134,end,front+.068,.293,wall.grey);
  if(left){
    for(const a of [start+.027,end-.031])pipe(a,front+.034,.292,1.143,.026,iron);
    wireFence(start+.027,front+.034,end-.031,front+.034,.357,1.117);
    for(const x of [start+.027,end-.031]){
      pipe(x,-2.232,.34,1.146,.024,iron);
      wireFence(x,-2.232,x,front+.034,.394,1.117);
    }
    B(.187,-1.398,.298,.682,-1.367,1.098,paint.orange);
    panel(.236,.637,-1.399,.673,.822,cream);
  }else for(let a=start+.11;a<end-.05;a+=.083)
    rod(v(a,front+.035,.29),v(a,-.604,.297),.012,iron,4);
  // Leave both approaches free inside the short front gardens.
  const A=left?.13:5.932,T=left?2.088:7.593,D=left?-2.276:-2.036;
  B(A,D,.137,T,D+.223,.364,left?washed:wall.red);
  // Keep the two low windows visible through the fence as on p.108.
  // Pale stone edging on the south well and a brick apron to the north.
  B(A,D,.364,T,D+.217,.387,left?limestone:wall.rust);
  for(let s=A+.182;s<T-.076;s+=left?.352:.219)
    B(s,D-.003,.157,s+.011,D+.216,.389,left?ash:wall.grey);
  if(!left){
    for(let j=0;j<4;j++){
      const y=D+.231+j*.167;
      B(A+.098,y,.147,T-.106,y+.157,.166,j%2?wall.rust:wall.red);
    }
  }
  if(!left)for(const x of [A+.046,T-.053]){
    B(x-.035,D,.143,x+.035,D+.084,.876,iron);
    B(x-.022,D,.767,x+.022,front+.043,.811,iron);
    for(let d=D+.154;d<front;d+=.167)pipe(x,d,.142,.783,.013,iron,5);
  }
  if(!left){
    // No.18. HCD p.108 shows a stone plinth, draining sill and a narrow
    // vertical joint to the north. Keep the grille and the stairs clear.
    B(r-.172,-.604,.142,r-.031,-.519,.498,limestone);
    B(r-.191,-.629,.493,r-.021,-.485,.562,cream);
    for(let j=0;j<5;j++){
      const x=start+.062+j*(end-start-.098)/5;
      B(x,front-.008,.226,x+.143,front+.008,.258,lead);
    }
    B(r-.128,-.149,z-.089,r-.019,-.027,z+.029,lead);
    rod(v(r-.062,-.127,z),v(r-.095,-.426,z-.258),.041,zinc,7);
    pipe(r-.095,-.426,.459,z-.247,.041,zinc,7);
    for(const k of [.728,1.853,3.091]){
      pipe(r-.095,-.426,k,k+.053,.049,lead,7);
      B(r-.133,-.413,k+.006,r-.058,.019,k+.046,lead);
    }
    rod(v(r-.095,-.426,.459),v(r-.095,-.573,.394),.044,zinc,7);
    for(const dx of [a-.088,b+.086]){
      B(dx-.047,-.273,2.842,dx+.044,-.242,3.174,cream);
      rod(v(dx,-.269,2.909),v(dx,-.379,3.224),.032,cream,5);
    }
    for(let i=0;i<6;i++){
      const x=a-.067+i*.182;
      B(x,-.322,3.347,x+.077,-.236,3.437,cream);
    }
  }
  sash(u,t,z,h,m,'w',f,f);
  panel(left?split:l,left?r:split,0,z,h,m);
  for(const x of [a-.111,b+.089]){
    B(x-.057,-.196,.185,x+.057,.028,3.38,f);
    for(let j=0;j<3;j++)B(x-.093,-.245,3.078+j*.097,x+.093,.039,3.145+j*.097,f);
  }
  B(a-.178,-.387,3.419,b+.175,.038,3.565,f);
  for(let x=a-.132;x<b+.115;x+=.121)B(x,-.349,3.287,x+.067,-.278,3.428,f);
  ledge(l,r,.151,h-.099,.128,f);
  if(left){
    const width=r/.494;
    const sx=r-.844;
    pipe(sx,-.074,z,h-1.248,.028,washed,7);
    for(const k of [z+.206,h-2.362,h-1.435])B(sx-.044,-.118,k,sx+.044,.012,k+.033,lead);
    B(sx-.068,-.132,h-1.321,sx+.069,.009,h-1.181,zinc);
    // Both halves terminate in one central gable with two colours.
    const c=r,lo=c-1.511,hi=c+1.508;
    gable(lo,hi,h,3.196,washed,cream,'plain',5.101);
    const a=v(c,-.091,h),b=v(hi,-.091,h);
    const top=v(c,-.091,h+3.196);
    // Brick half of the gable is inset between the opposing white verges.
    tri(a,b,top,wall.red);
    const mid=v(c+.071,-.146,h+1.806);
    rod(v(c,-.235,h+.282),mid,.023,cream,6);
    panel(c-.236,c+.236,-.094,h+.127,h+.757,lead);
    casing(c-.268,c+.271,-.121,h+.087,h+.804,cream,.06);
    for(const x of [c-.121,c+.125])panel(x-.053,x+.053,-.132,h+.222,h+.694,ink);
    pipe(width-.062,-.127,z,h,.043,zinc,7);
  }else turnedEntry(e.x);
}
export function lowerKensington(id,e,h){
  if(id===140170)return e.no==='12'?tavern(e,h):vintage(e,h);
  homes(id,e,h);
}

function basement(){
  const {l,r,depth,run,nose,rise,count,low}=cellar;
  for(let k=0;k<count;k++){
    const d=nose+k*run,z=.137-(k+1)*rise;
    lowerRiser(l,r,d,z,z+rise,wall.grey);
    under(l,r,d,d+run,z,ash);
    under(l+.012,r-.012,d,d+.023,z+.003,limestone);
  }
  under(l,r,nose+count*run,depth,low,ash);
  for(const u of [l,r]){
    // Both retaining walls face into the flight. The pavement cutout
    // extends 15 mm behind the door plane (cellarRing).
    side(u,nose,depth+.015,low-.029,.211,wall.grey,u===r);
    B(u-.034,nose,.137,u+.034,depth,.246,lead);
    for(const d of [nose+.037,nose+1,depth-.034])pipe(u,d,.19,1.113,.023,blue,6);
    for(const z of [.358,1.103])rod(v(u,nose,z),v(u,depth,z),.026,blue,6);
    for(let d=nose+.1;d<depth;d+=.121)pipe(u,d,.383,1.091,.011,iron,5);
  }
  const h=.911;
  // The cutout ends at the door. A timber lower leaf keeps the
  // pavement behind it hidden. A high light fits below the window seat.
  const a=l+.159,b=r-.159,s=.223,t=.714;
  panel(l,a,depth,low,h,blue);panel(b,r,depth,low,h,blue);
  panel(a,b,depth,low,s,blue);panel(a,b,depth,t,h,blue);
  casing(l+.084,r-.083,depth-.03,low+.042,h-.052,lead,.054);
  for(const x of [a,a+(b-a)/2]){
    const u=x+.038,v=x+(b-a)/2-.036;
    B(u,depth-.023,low+.157,v,depth+.011,s-.066,denim);
    casing(u+.034,v-.034,depth-.029,low+.21,s-.129,blue,.024);
  }
  panel(a,b,depth-.019,s,t,glass);
  casing(a-.022,b+.018,depth-.04,s-.03,t+.019,storm,.037);
  B((a+b)*.5-.017,depth-.062,s,(a+b)*.5+.017,depth+.025,t,cream);
  // Splayed inner cheeks and a sloping sill below the bay seat.
  // No commercial fit-out is inferred from the old fire-damage file.
  // The two floor heights and the cut-out stop at the closed door.
  const mid=(a+b)/2,near=depth-.019,turn=-.329,end=.737;
  const left=a-.147,right=b+.098;
  for(const u of [a,b])side(u,near,turn,s,t,cream,u===b);
  under(a,b,near,turn,s,oak);
  under(a,b,near,turn,t,oak,true);
  quad(v(a,turn,s),v(b,turn,s),v(right,end,s-.058),v(left,end,s-.058),walnut);
  quad(v(b,turn,t),v(a,turn,t),v(left,end,t+.133),v(right,end,t+.133),ash);
  for(const [u,x,hand,c] of [[a,left,1,moon],[b,right,-1,storm]]){
    const p=(q,z)=>v(u+(x-u)*q,turn+(end-turn)*q,z);
    const skew=(j,h)=>hand===1?quad(p(0,j),p(1,j-.058),p(1,h+.133),p(0,h),c):
      quad(p(1,j-.058),p(0,j),p(0,h),p(1,h+.133),c);
    skew(s,t);
    for(const q of [.035,.492,.914]){
      const l=u+(x-u)*q,y=turn+(end-turn)*q;
      B(l-.018,y-.018,s-.061*q,l+.019,y+.019,t+.134*q,hand===1?oak:walnut);
    }
    for(const [j,h]of [[s+.049,s-.013],[t-.036,t+.097]])
      rod(p(0,j),p(1,h),.024,oak,5);
  }
  // An inner light with an angled open hopper. Its lower rail and
  // the stay arms anchor the moving leaf back to the wooden frame.
  const u=left+.121,v0=right-.208,base=s+.026,top=t+.061;
  panel(left,right,end,s-.059,t+.134,walnut);
  panel(u,v0,end-.012,base,top,storm);
  casing(u-.044,v0+.043,end-.047,base-.039,top+.037,oak,.048);
  for(const x of [u,v0]){
    rod(v(x,end-.049,base),v(x,end-.228,top-.032),.024,cream,6);
    rod(v(x,end-.043,top-.214),v(x,end-.201,top-.108),.011,brass,5);
    pipe(x,end-.052,base-.019,base+.034,.027,brass,7);
  }
  quad(v(u,end-.041,base),v(v0,end-.041,base),v(v0,end-.22,top-.032),v(u,end-.22,top-.032),glass);
  for(const [y,h]of [[end-.049,base],[end-.228,top-.032]])
    B(u-.026,y-.024,h-.017,v0+.023,y+.025,h+.019,cream);
  B(mid-.086,end-.247,top-.053,mid+.057,end-.214,top-.012,lead);
  B(mid-.056,end-.288,top-.058,mid+.037,end-.238,top-.034,brass);
  const x=right-.114;
  for(const z of [.348,.617]){
    B(x-.048,end-.066,z-.062,x+.047,end,z+.063,blue);
    B(x-.023,end-.078,z-.033,x+.018,end-.051,z+.028,cream);
  }
  pipe(x,end-.039,.393,.627,.011,zinc,6);
  rod(v(a+.014,near,t-.039),v(a+.014,-.132,t-.039),.015,lead,6);
  rod(v(a+.014,-.132,t-.039),v(mid,-.132,t-.039),.014,zinc,6);
  B(mid-.202,-.181,t-.067,mid+.203,-.054,t+.042,lead);
  B(mid-.184,-.167,t-.091,mid+.181,-.073,t-.064,lit.gold);
  for(const x of [mid-.168,mid+.162])B(x,-.173,t-.096,x+.012,-.063,t-.063,iron);
  pipe(r-.156,depth-.071,low+.891,low+1.131,.019,brass,6);
  for(const z of [low+.923,low+1.105])B(r-.17,depth-.079,z,r-.142,depth+.012,z+.018,brass);
}
