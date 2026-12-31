// Castle Hill west side, 200–248 Walmer. Preserve the built consistency
// of this single development. The west basement courts and individual
// blinds are inferred; see refs20.json for photographs and exceptions.
import { B,M,v,span,line,pipe,rod,panel,quad,tri,ring,under,side,roofPlate,
  ash,cream,brass,paint,lead,concrete,ink,stone,iron,oak,glow,satin,glass,
  X,Y,Z,pewter,wall } from '../spadina-link/detail.js';
import { block } from '../../../engine/geometry/context.js';
import { connection,reach } from '../spadina-north/walks.js';
import { townhouseWindow,parapet,rainline } from './terrace-stone.js';
import { westArc,westGarage,upperCurve,doorsByEdge,detached } from './walmer-rings.js';
import { casement } from './park-detail.js';
const alabaster = new M(0xdad2c3,.0216),
  ivory = new M(0xf2ede1,.268), putty = new M(0xd2c2a8,.0214),
  door = new M(0x1b2126,.39), sunk = new M(0x101719,.33),
  granite = new M(0xb6ac9c,.0214), weather = new M(0x565256,.48),
  sand = new M(0xc5ac96,.0216), stoneShadow = new M(0x9a9087,.0214),
  bronze = new M(0xa5683c,.422), brassPlate = new M(0xc09a50,.44),
  memorial = new M(0x57514a,.0218), tile = new M(0xac9280,.0216),
  cypress = new M(0x455138,.0217),bud=new M(0xaa314d,.34);
const level=4.019,eave=11.657,middle=(level+eave)/2;
const profile=[.714,1.367,1.335,2.51,7,putty];
const gardenProfile=[.681,1.276,1.509,2.779,6,putty];
// Miter paired entrances around the curved frontage. The two halves of
// the coping meet on the exact bisector of the adjoining wall normals.
const normals = new Map();
for(const [k,doors] of doorsByEdge.entries()){
  const r=westArc[k];
  for(const [i,no] of Object.entries(doors)){
    const u=v(...r[(Number(i)+1)%r.length]).sub(v(...r[i])).unit();
    normals.set(no,u);
  }
}
const individual=new Set([200,214,236,537,539]);
function incline(no,right){
  if(no>248||individual.has(no))return 0;
  const a=normals.get(right?no:no-2),b=normals.get(right?no+2:no);
  return (a.x*b.y-a.y*b.x)/(1+a.x*b.x+a.y*b.y);
}
function masonry(l,r,z,h){
  if(r-l<.006)return;
  panel(l,r,0,z,h,stoneShadow);
  const pitch=.362;
  for(let k=Math.floor(z/pitch);k*pitch<h;k++){
    const a=Math.max(z,k*pitch+.017),b=Math.min(h,(k+1)*pitch-.009);
    if(b-a<.004)continue;
    panel(l,r,-.113,a,b,alabaster);
    under(l,r,-.113,.006,b,ivory);
    under(l,r,-.113,.006,a,stone,true);
  }
  side(l,-.113,.014,z,h,alabaster,true);side(r,-.113,.014,z,h,alabaster);
}
function key(x,h){
  quad(v(x-.091,-.168,h-.017),v(x+.091,-.168,h-.017),
    v(x+.157,-.168,h+.294),v(x-.157,-.168,h+.294),ivory);
}
function doorLeaf(x,z,d,no,hand){
  const l=x-.49,r=x+.49,head=z+2.17;
  B(l,d,z,r,d+.118,head,door);
  for(const [a,b]of[[l+.092,x-.034],[x+.034,r-.092]]){
    for(const [f,t]of[[z+.296,z+.889],[z+1.004,z+1.783],[z+1.85,z+2.078]]){
      B(a,d-.032,f,b,d+.011,t,ink);
      panel(a+.022,b-.022,d-.038,f+.023,t-.022,sunk);
      panel(a+.041,b-.041,d-.041,f+.046,t-.049,door);
    }
  }
  B(l+.021,d-.041,z+.042,r-.018,d+.018,z+.224,brassPlate);
  B(x-.213,d-.054,z+.892,x+.201,d+.013,z+.969,brass);
  panel(x-.192,x+.173,d-.062,z+.926,z+.951,sunk);
  // Retain the photographed builder's leaf. Separate fittings are
  // inferred on the less documented houses. Numerals stay at 1.699 m.
  if([200,230,238,244,547].includes(no)){
    B(x-.084,d-.068,z+1.292,x+.084,d+.018,z+1.546,bronze);
    rod(v(x,d-.106,z+1.482),v(x,d-.043,z+1.482),.038,brass,8);
    rod(v(x,d-.099,z+1.226),v(x,d-.099,z+1.474),.043,brassPlate,7,.019);
    B(x-.051,d-.115,z+1.199,x+.051,d-.042,z+1.238,brass);
  }else if([204,226,234,240,248,537,549].includes(no)){
    B(x-.091,d-.052,z+1.39,x+.093,d+.031,z+1.48,sunk);
    rod(v(x,d-.084,z+1.431),v(x,d-.028,z+1.431),.028,brassPlate,9);
    B(x-.029,d-.087,z+1.409,x+.029,d-.072,z+1.459,ink);
  }else{
    B(x-.036,d-.067,z+1.344,x+.036,d-.032,z+1.565,brass);
    ring(x,d-.08,z+1.431,.063,.078,brassPlate,.016,12);
  }
  line(String(no),x,d-.076,z+1.699,.337,.108,brassPlate);
  const lock=x+hand*.38;
  rod(v(lock,d-.016,z+1.153),v(lock,d-.082,z+1.153),.045,brass,8);
  B(lock-.031,d-.064,z+.773,lock+.032,d-.037,z+1.065,bronze);
  pipe(lock,d-.129,z+.806,z+1.034,.017,brassPlate,6);
  for(const h of [z+.808,z+1.036])rod(v(lock,d-.141,h),v(lock,d-.034,h),.018,brass,6);
}
function vestibule(x,z,l,r,right,no,ceiling=level){
  const radius=no===200?.938:.823, d=no===200?.553:no===204?.91:.778,
    a=x-radius,b=x+radius,head=z+2.17,top=3.574;
  masonry(l,a,.125,ceiling);masonry(b,r,.125,ceiling);
  masonry(a,b,top,ceiling);key(x,top+.013);
  B(a,-.125,.126,b,d+.431,z,granite);
  B(a,-.143,top-.047,b,d+.164,top+.014,stone);
  for(const u of [a,b]){
    const s=u===a?1:-1;
    side(u,-.132,d+.845,z,top,stoneShadow,s<0);
    for(let j=z+.036;j<top-.037;j+=.362){
      const high=Math.min(top-.047,j+.342);
      if(high-j<.004)continue;
      side(u+.025*s,-.117,d+.029,j,high,alabaster,s<0);
    }
    const lamp=x+s*.498;
    pipe(lamp,d*.474,top-.067,top-.044,.071,iron,8);
    pipe(lamp,d*.474,top-.073,top-.066,.051,glow,8);
    const edge=x+s*.527,far=x+s*(radius-.024),lo=Math.min(edge,far),hi=Math.max(edge,far);
    panel(lo,hi,d+.023,z,top,glass);
    for(const t of [edge,far])B(t-.036,d-.046,z,t+.036,d+.094,top,ivory);
    B(lo,d-.038,z,hi,d+.119,z+.234,ivory);
    B(lo,d-.037,z+.749,hi,d+.086,z+.799,ivory);
  }
  // From the side lights, a continuous reveal should lead to the
  // second door. Neither overrun the adjoining unit nor stop at a flat
  // metal plane behind the glass.
  const plan={200:[1.842,1],202:[1.62,-1],204:[1.479,1],
    226:[1.816,-1],228:[1.973,1],230:[1.612,1],232:[1.452,-1],234:[1.856,-1],236:[1.691,1],
    238:[1.607,1],240:[1.538,1],242:[1.789,-1],244:[1.924,1],246:[1.752,1],248:[1.834,-1],
    537:[1.468,1],539:[1.957,1],541:[1.64,-1],543:[1.723,-1],545:[1.613,1],
    547:[1.976,-1],549:[1.687,1],551:[1.846,-1]}[no];
  const back=d+(plan?.[0]??.839);
  panel(a,b,back,z,top,plan?stoneShadow:lead);
  under(a,b,d,back+.002,top,lead,true);
  under(a,b,d,back+.002,z,granite);
  if(plan){
    for(const u of [a,b])side(u,d+.844,back+.002,z,top,stoneShadow,u===b);
    const mid=x+.121*plan[1],stile=mid-plan[1]*.361;
    B(mid-.494,back-.102,z,mid+.494,back,z+2.233,oak);
    for(const u of [mid-.486,mid+.486])B(u-.038,back-.147,z,u+.038,back,z+2.302,ivory);
    B(mid-.522,back-.156,z+2.23,mid+.522,back,z+2.299,ivory);
    B(stile-.028,back-.199,z+.897,stile+.028,back,z+1.173,brassPlate);
    const u=x-plan[1]*.672;
    if(plan[1]>0){
      for(const h of [.272,.764,1.207]) B(u-.134,d+.429,z+h,u+.121,back-.288,z+h+.041,oak);
      B(u-.117,back-.335,z,u+.123,back-.254,z+1.361,oak);
    }else{
      B(u-.121,back-.058,z+.939,u+.121,back,z+1.722,door);
      panel(u-.099,u+.099,back-.061,z+.962,z+1.69,sand);
    }
    pipe(mid,d+.728,top-.271,top,.012,iron,6);
    pipe(mid,d+.728,top-.394,top-.265,.122,glow,9);
  }
  panel(x-.538,x+.538,d+.022,head-.009,top,glass);
  if([202,210,212,248,220,228,539].includes(no)){
    for(let j=0;j<22;j++)panel(a+.06+j*.069,a+.121+j*.069,d+.166,head,top,cream);
  }
  for(const h of [head,top-.088])B(a,d-.039,h-.022,b,d+.076,h+.041,ivory);
  doorLeaf(x,z,d,no,right?-1:1);
  if([204,210,212,218,228,230].includes(no)){
    const u=right?b-.14:a+.142;
    // The intercom returns to the stone jamb, not into the glass.
    B(u-.085,.012,z+.982,u+.085,.331,z+1.19,lead);
    B(right?u:a-.004,.062,z+1.018,right?b+.004:u,.249,z+1.17,iron);
    for(const h of [1.006,1.067,1.124])B(u-.084,-.012,z+h,u+.084,.026,z+h+.013,iron);
  }
}
function urn(x,y,z,no){
  const pot=no===210?concrete:ink;
  rod(v(x,y,z),v(x,y,z+.278),.097,pot,9,.189);
  pipe(x,y,z+.262,z+.308,.205,pot,10);
  rod(v(x,y,z+.289),v(x,y,z+.466),.198,cypress,8,.081);
  if(no===210)return;
  for(const [i,[dx,dy,h]]of [[-.08,-.059,.411],[.073,-.109,.433],[.038,.027,.548],[-.16,.058,.382]].entries())
    pipe(x+dx,y+dy,z+h-.091,z+h,.057,i===2?paint.white:i===1?bud:paint.rose,6);
}
function cheek(u,w,a,rise,from){
  const left=u-w/2,right=u+w/2;
  const h=rise+.126,b=.147+.162+.14;
  B(left,-a,.119,right,.093,h,alabaster);
  B(left-.028,-a,h,right+.028,.061,h+.058,granite);
  const p=v(left,-from,b),q=v(left,-a,h),s=X.scale(w),t=Z.scale(.059);
  // Both faces of the divider have exposed sides; the copings turn at
  // their downhill ends, with a separately closed underside.
  quad(v(left,-from,.12),p,q,v(left,-a,.12),alabaster);
  quad(v(right,-from,.12),v(right,-a,.12),q.add(s),p.add(s),alabaster);
  quad(p,p.add(s),q.add(s),q,granite);
  quad(p.add(t),p.add(s).add(t),q.add(s).add(t),q.add(t),stone);
  quad(p,p.add(t),q.add(t),q,stone);
  quad(p.add(s),q.add(s),q.add(s).add(t),p.add(s).add(t),stone);
  panel(left,right,-from,.117,b+.058,alabaster);
}
function rails(x,y,a,b,t){
  // Rail along one edge, with the turn back to the window well.
  const p=v(x,y,t),q=v(a,b,t),d=q.sub(p),n=Math.ceil(d.len()/.145);
  if(n<1)return;
  for(const h of [.176,.879,.954]){
    const z=Z.scale(h);
    rod(p.add(z),q.add(z),.021,ink,4);
  }
  for(let j=0;j<=n;j++){
    const u=p.add(d.scale(j/n)),end=!j||j===n;
    pipe(u.x,u.y,t+.002,t+(end?1.017:.979),end?.034:.013,iron,4);
    if(end)rod(v(u.x,u.y,t+1.01),v(u.x,u.y,t+1.108),.059,ink,6,.015);
  }
}
function stair(x,z,n,right,no,world){
  const run=.286,landing=.937,end=landing+n*run,w=no===200?1.826:1.796,
    l=x-w/2,r=x+w/2,step=(z-.163)/n;
  const s=right?1:-1, angle=incline(no,right);
  const edge=x+s*1.119,outer=x-s*(w*.5+.079);
  // Keep the tread full width except where its inside corner meets the
  // narrowing party wall. Both risers line up on that same incline.
  const spine=d=>edge+s*angle*d;
  const inside=d=>individual.has(no)?x+s*w*.5:spine(d)-s*Math.max(.149,.205+Math.max(0,angle*d)*.52);
  const cross=(d,h)=>{
    const a=v(x-s*w/2,-d,h),b=v(inside(d),-d,h);
    return right?[a,b]:[b,a];
  };
  function stepSlab(front,back,h){
    const [a,b]=cross(front,h),[p,q]=cross(back,h),down=Z.scale(h-.115);
    quad(a,b,q,p,granite);
    quad(a.sub(down),b.sub(down),b,a,alabaster);
    quad(a.sub(down),a,p,p.sub(down),stone);
    quad(b.sub(down),q.sub(down),q,b,stone);
    quad(a.sub(Z.scale(.043)).sub(Y.scale(.004)),b.sub(Z.scale(.043)).sub(Y.scale(.004)),
      b.sub(Y.scale(.004)),a.sub(Y.scale(.004)),stone);
  }
  stepSlab(landing,-.093,z);
  for(let i=0;i<n;i++)stepSlab(landing+run*(i+1),landing+run*i,z-step*i);
  cheek(outer,.162,landing,z,end);
  if(individual.has(no))cheek(x+s*(w*.5+.079),.164,landing,z,end);
  else{
    const cut=(d,h,lip=0)=>{
      const a=v(inside(d)-s*lip,-d,h),b=v(spine(d),-d,h);
      return right?[a,b]:[b,a];
    };
    for(const [d,f,top,t] of [[end,landing,.452,z+.126],[landing,-.077,z+.126,z+.126]]){
      const [a,b]=cut(d,top),[c,e]=cut(f,t),[l,r]=cut(d,.121),[i,j]=cut(f,.121);
      if(right)quad(l,a,c,i,alabaster);else quad(r,j,e,b,alabaster);
      if(d===end)quad(l,r,b,a,alabaster);
      const [u,w]=cut(d,top,.024),[v,y]=cut(f,t,.024),up=Z.scale(.058);
      quad(u.add(up),w.add(up),y.add(up),v.add(up),stone);
      if(right)quad(u,u.add(up),v.add(up),v,granite);else quad(w,y,y.add(up),w.add(up),granite);
      if(d===end)quad(u,w,w.add(up),u.add(up),granite);
    }
  }
  const x1=x-s*(w*.5+.049);
  for(const [y,h]of[[-end,.193+step],[-landing,z],[-.056,z]]){
    pipe(x1,y,h+.147,h+1.09,.033,iron,5);
    rod(v(x1,y,h+1.08),v(x1,y,h+1.161),.053,ink,6,.018);
  }
  for(const h of [.246,.987]){
    rod(v(x1,-end,.193+step+h),v(x1,-landing,z+h),.025,ink,5);
    B(x1-.027,-landing,z+h-.021,x1+.026,.017,z+h+.019,iron);
  }
  for(let i=1;i<9;i++){
    const t=i/9,y=-end+t*(end-landing),h=(.193+step)*(1-t)+z*t;
    pipe(x1,y,h+.229,h+.999,.014,iron,4);
  }
  if([204,210,216,226,230,234,242,248,543].includes(no))urn(spine(.403),-.403,z+.184,no);
  if(no===216||no===228){
    const a=x-s*.689;
    rod(v(a,-.278,z),v(a,-.278,z+.498),.129,stone,8,.196);
    for(const [h,r]of[[.51,.261],[.76,.19],[1.015,.136]])rod(v(a,-.278,z+h),v(a,-.278,z+h+.269),r,cypress,8,r*.291);
  }
  if(no===220){
    ring(x,.688,z+1.421,.207,.207,cypress,.054,14);
    for(const p of [-.086,.017,.128])pipe(x+p,.667,z+1.248,z+1.298,.039,bud,5);
  }
  if(no===202||no===248)urn(x-s*.657,-.551,z,no);
  B(x-.451,-.366,z,x+.459,-.009,z+.014,no===204?ink:memorial);
  // A single axis-aligned collision box on a skew entrance reaches
  // beyond the first tread. Short strips stay behind the landing datum.
  const tangent=normals.get(no),m=tangent?Math.abs(tangent.x*tangent.y):.082;
  const count=Math.max(1,Math.ceil(11*m));
  for(let j=0;j<count;j++){
    const a=l+w*j/count,b=a+w/count,max=end-.119;
    const edges=[world(a,.05),world(b,.05),world(a,max),world(b,max)];
    block(Math.min(...edges.map(p=>p.x)),Math.min(...edges.map(p=>p.y)),
      Math.max(...edges.map(p=>p.x)),Math.max(...edges.map(p=>p.y)));
  }
  return [w,end];
}
function paving(w,depth){
  const h=.171;
  under(-.096,w+.096,-depth,.016,h,tile);
  for(let j=0;j<=6;j++){
    const x=w*j/6;
    under(x-.009,x+.009,-depth,-.013,h+.002,stone);
  }
  for(let y=.077;y<depth;y+=.397)under(0,w,-y,-y+.024,h+.003,sand);
}
// Blind drops and curtains are suggested by the individual listing
// photographs. No cycling through a stock set on the unknown houses.
const curtains={
  212:[[1.811,.513],[1.56,1.32]],216:[[0,.132],[0,.148]],
  220:[[.133,.351],[.39,.3]],226:[[1.781,.303],[.25,.271]],
  228:[[.928,2.59],[1.742,.181]],230:[[2.261,2.789],[1.984,1.517]],
  232:[[2.59,2.382],[2.227,2.131]],234:[[1.283,1.185],[1.921,1.932]],
  242:[[.632,.671],[0,.02]],244:[[1.838,.189],[1.943,.047]],
  246:[[1.443,.862],[.618,.57]],248:[[.244,.183],[.03,.061]]
};
function frontage(w,no,tag,a,b){
  const p=v(...a),u=v(...b).sub(p).unit(),k=Z.cross(u);
  const world=(x,d)=>p.add(u.scale(x)).sub(k.scale(d));
  // In the five curved pairs 216/218 to 232/234 the handedness
  // restarts at both corners. See the numbered 212 and 234 views.
  const right=[202,206,210,214,216,220,224,228,232,238,242,246].includes(no);
  const corner=no===200,mid=w*.5;
  const x=corner?w*.623:right?w-1.119:1.119;
  const depth=reach(world(x,0),k)?.d??0;
  if(depth<3.1)throw Error('Verify west terrace approach at '+no);
  const n=no<=204||no===210||no===212?4:no===248||no===246?7:no===224||no===226?6:5;
  const z=.163+n*(n===7?.134:n===4?.161:.156);
  const l=right?0:mid,r=right?mid:w;
  const [width,d]=stair(x,z,n,right,no,world);
  vestibule(x,z,corner||!right?0:mid,corner||right?w:mid,right,no);
  connection(tag,p,k,x,width*.903,d-.036,.183,sand);
  if(no>=206&&no<=212){
    const u=x+(right?-.714:.714);
    B(u-.074,.392,2.514,u+.074,.54,2.829,iron);
    B(u-.061,.345,2.583,u+.061,.401,2.797,glow);
    B(u-.071,.508,2.731,u+.071,.771,2.8,iron);
    B(right?u-.128:u,.442,2.699,right?u:u+.128,.541,2.786,iron);
  }
  if(no>=226&&no<=236)for(const q of [x-width*.412,x+width*.412])
    B(q-.036,-.287,z,q+.036,-.028,z+.047,granite);
  if(no>=238){
    B(.091,-.219,level-.297,w-.091,.038,level-.178,stone);
    for(const q of [.159,w-.154])B(q-.049,-.224,level-.361,q+.049,-.114,level-.285,granite);
  }
  if(!corner){
    townhouseWindow(l,r,.118,level,0,profile,no,true);
    if([202,210,212,234,242,244,246,248].includes(no)){
      const centre=(l+r)/2,he=level-.541;
      const base=no===234?2.832:no===202?2.108:no===244||no===246?1.438:1.934;
      if(no===212||no===234)panel(centre-.656,centre+.656,.442,base,he,ivory);
      else for(let u=he-.066;u>base;u-=no===244?.144:.081)
        panel(centre-.649,centre+.649,.345,u-.031,u+.018,cream);
    }
    // The photographs show open iron-walled wells and a continuous
    // brick strip between each pair of stairs and the sidewalk.
    const extent=d+.117;
    B(l+.075,-extent,.101,r-.073,-extent+.153,.376,alabaster);
    B(l+.049,-extent-.023,.336,r-.052,-extent+.182,.424,granite);
    rails(l+.132,-extent+.061,r-.132,-extent+.061,.412);
    const side=right?r-.127:l+.127;
    rails(side,-extent+.061,side,-.099,.454);
    B(side-.084,-extent+.089,.121,side+.083,-.062,.466,granite);
    B(l+.08,-extent+.166,.144,r-.081,-.059,.18,memorial);
    if([214,218,222,238,242,246,248].includes(no)){
      // Basement well drain, two stepped supports and an inner grille.
      const u=right?l+.319:r-.318;
      B(u-.144,-extent+.257,.177,u+.144,-extent+.589,.199,ink);
      for(let k=-2;k<=2;k++)B(u-.121,-extent+.413+k*.056,.198,u+.122,-extent+.438+k*.056,.218,iron);
      const mid=(l+r)*.5;
      for(const q of [mid-.481,mid+.473]){
        B(q-.04,-.158,.182,q+.045,.037,1.234,granite);
        B(q-.064,-.226,1.231,q+.071,.048,1.311,stone);
      }
      if(no===222||no===242||no===248)
        for(let k=0;k<6;k++)B(mid-.311,-.14,.39+k*.087,mid+.311,-.016,.429+k*.087,weather);
    }
  }
  paving(w,Math.min(depth-.168,d+1.376));
  for(const [j,lo,hi]of[[1,level,middle],[2,middle,eave]]){
    if(corner)townhouseWindow(0,w,lo,hi,j,profile,no,true);
    else{
      townhouseWindow(0,mid,lo,hi,j,profile,no,true);
      townhouseWindow(mid,w,lo,hi,j,profile,no,false);
      const widths=curtains[no]?.[j-1];
      if(widths)for(let i=0;i<2;i++){
        const x=w*(i?.75:.25);
        const h=hi-(j===2?.709:.548),bottom=lo+(j===2?.775:.487);
        if(widths[i]>0){
          const a=Math.max(h-widths[i],bottom);
          panel(x-.636,x+.636,.541,a,h,ivory);
          for(let k=0;k<7;k++)panel(x-.594+k*.18,x-.558+k*.18,.482,a,h,alabaster);
        }
      }
    }
  }
  for(const [z,f,m]of[[level-.183,.145,stone],[level-.101,.24,ivory],[level-.026,.264,granite]])
    B(-.009,-f,z,w+.009,.045,z+.091,m);
  if(corner)B(0,-.184,eave-.166,w,.109,12.312,alabaster);
  else parapet(0,w,eave,7,false,false);
  if(right||corner)rainline(.079,level,eave);
}
// The oblique photograph in C14089090 shows a smooth, windowless
// north party wall: a darker base, a small return of the limestone at
// the corner, then plain render all the way to the garage.
function northEnd(w){
  const cut=1.507,wrap=.724;
  masonry(0,wrap,.065,level);
  panel(wrap,w,0,.065,cut,granite);
  panel(wrap,w,0,cut,level,alabaster);
  panel(0,w,0,level,12.31,alabaster);
  for(let x=wrap+.88;x<w-.016;x+=1.211)
    panel(x-.008,x+.009,-.007,.129,cut-.01,stone);
  B(wrap,-.014,cut-.024,w,.012,cut+.006,stone);
  B(0,-.205,level-.191,wrap+.038,.033,level-.097,ivory);
  B(0,-.246,level-.091,wrap+.072,.044,level+.057,stone);
  B(-.017,-.069,12.199,w+.011,.086,12.324,stone);
  B(-.022,-.084,12.289,w+.014,.081,12.366,alabaster);
  B(.024,-.049,level+.021,.119,.084,12.242,stone);
  B(-.135,-.127,level+.022,-.028,-.01,12.286,iron);
  for(const z of [4.631,7.786,11.836])B(-.151,-.146,z,.06,.084,z+.042,lead);
}
// The ground storey wraps around the clipped corner at Macpherson.
// Window count on this south return is inferred between surveyed jogs.
function endBay(w,no,bays){
  for(let j=0;j<bays;j++){
    const l=w*j/bays,r=w*(j+1)/bays;
    townhouseWindow(l,r,.117,level,0,gardenProfile,no,true);
    townhouseWindow(l,r,level,middle,1,gardenProfile,no,true);
    townhouseWindow(l,r,middle,eave,2,gardenProfile,no,true);
    key((l+r)/2,level-.443);
    if(j%2===0)rainline(l+.063,level,eave);
  }
  for(const [z,f,m]of[[level-.183,.148,stone],[level-.095,.246,ivory],[level-.006,.268,granite]])
    B(-.043,-f,z,w+.041,.015,z+.088,m);
  B(-.028,-.167,eave-.166,w+.019,.148,12.309,alabaster);
  B(-.032,-.214,12.152,w+.028,.162,12.228,granite);
  B(-.027,-.179,12.277,w+.029,.211,12.354,stone);
  if(no===200&&bays>3){
    // A continuous low enclosure faces the trees at the bend.
    B(.291,-1.172,.119,w-.214,-.956,.328,stone);
    B(.234,-1.195,.313,w-.168,-.944,.396,alabaster);
    rails(.373,-1.066,w-.267,-1.066,.384);
    rails(.412,-1.063,.414,-.087,.384);
    rails(w-.283,-1.064,w-.294,-.08,.384);
    B(.341,-1.012,.124,w-.242,-.083,.176,memorial);
    block(-.777,1702.911,11.068,1703.097);
  }
}
function rear(w,z){
  // Narrow returns are solid, the broad west faces open onto private
  // garden plots (south end) or decks above the garage ribbon.
  const n=Math.round(w/4.691);
  if(w<2.689){panel(0,w,0,z,12.31,putty);return;}
  for(let j=0;j<n;j++){
    const a=w*j/n,b=w*(j+1)/n,c=(a+b)/2,width=b-a;
    if(z<1){
      casement(a,c,z,level,(a+c)*.5,Math.min(1.401,width*.371),1.488,3.271,alabaster,cream,2,0,.342,1.483);
      casement(c,b,z,level,(b+c)*.5,Math.min(1.57,width*.378),.346,3.271,alabaster,ivory,2,.814,.221,1.32);
      B(c+.144,-.352,.141,b-.121,.088,.334,stone);
    }
    const sill=z>1?5.164:4.779;
    casement(a,b,Math.max(z,level),middle,c,Math.min(width-.859,2.441),sill,7.401,putty,cream,3,.812,.561,1.219);
    casement(a,b,middle,eave,c,Math.min(width-.914,2.057),8.852,10.746,putty,cream,2,0,.188,1.326);
    if(j||w>4.1)rainline(a+.121,level,eave);
  }
  B(0,-.093,eave-.123,w,.182,12.298,alabaster);
  B(-.011,-.136,12.264,w+.034,.231,12.331,granite);
}
function garageDoor(l,r,h){
  const a=l+.307,b=r-.307,top=2.478;
  panel(l,a,0,.051,h,putty);panel(b,r,0,.051,h,putty);panel(a,b,0,top,h,putty);
  side(a,0,.241,.111,top,alabaster);side(b,0,.241,.111,top,alabaster,true);
  under(a,b,0,.245,top,lead,true);
  under(a,b,0,.23,.159,concrete);
  panel(a,b,.218,.113,top,weather);
  for(let j=0;j<6;j++){
    const z=.184+j*.378;
    panel(a+.044,b-.044,.193,z,z+.341,lead);
    if(j===4){
      const d=(b-a-.174)/5;
      for(let i=0;i<5;i++){
        const x=a+.098+i*d;
        panel(x,x+d-.048,.167,z+.058,z+.276,ink);
        panel(x+.019,x+d-.067,.151,z+.08,z+.253,satin);
      }
    }
  }
  B(l-.042,-.087,top-.015,r+.043,.028,top+.148,alabaster);
  B(l+.131,-.051,1.049,l+.208,.016,1.235,ink);
  B(l+.087,-.128,2.749,l+.245,.016,3.006,lead);
  panel(l+.11,l+.224,-.133,2.776,2.964,glow);
}
function garages(){
  const h=5.02;
  for(let i=0;i<westGarage.length;i++){
    const a=westGarage[i],b=westGarage[(i+1)%westGarage.length];
    if(i>=17&&i<=37)continue;
    span(a,b,w=>{
      if([1,4,7,9,12,15,42].includes(i)){
        const n=Math.round(w/4.743);
        for(let j=0;j<n;j++)garageDoor(w*j/n,w*(j+1)/n,h);
        if(w>4.11)pipe(.131,-.12,.171,h,.041,iron,6);
      }else panel(0,w,0,.051,h,putty);
      B(0,-.071,h-.168,w,.042,h+.066,granite);
      if(w>2.94&&i!==16){
        const n=Math.max(1,Math.round(w/4.72));
        for(let j=0;j<n;j++){
          const l=w*j/n,r=w*(j+1)/n;
          B(l+.062,.08,h,r-.061,.202,h+.618,alabaster);
          B(l+.061,.058,h+.611,r-.072,.231,h+.711,granite);
          B(l,.099,h,l+.133,2.682,h+.889,putty);
          B(l+.263,.441,h,r-.197,1.938,h+.036,tile);
        }
      }
    });
  }
  roofPlate(westGarage,h,granite);
  // A small orange shade and planted containers on the top north deck.
  pipe(-5.146,1819.72,h,h+2.049,.038,ash);
  rod(v(-5.146,1819.72,h+1.798),v(-5.146,1819.72,h+2.144),1.046,sand,8,.112);
  for(const x of [-6.023,-4.372])B(x-.179,1818.432,h,x+.187,1818.866,h+.483,stone);
  for(const [j,r] of detached.entries()){
    const d=j===0?3.765:3.51;
    for(const [i,a]of r.entries()){
      span(a,r[(i+1)%4],w=>{
        if(i===3){
          const n=j===3?1:2;
          for(let k=0;k<n;k++)garageDoor(w*k/n,w*(k+1)/n,d);
        }else if(i===1){
          const c=w*.484;
          panel(0,w,0,.073,d,putty);
          B(c-.499,-.073,.145,c+.492,.031,2.343,weather);
          panel(c-.433,c+.433,-.078,.204,2.289,lead);
          B(c-.393,-.167,.936,c-.362,-.065,1.119,brass);
        }else panel(0,w,0,.074,d,putty);
        B(-.023,-.047,d-.092,w+.024,.081,d+.099,alabaster);
      });
    }
    roofPlate(r,d,j?weather:stone);
  }
}
function penthouse(){
  const h=14.31;
  for(const [i,a]of upperCurve.entries()){
    const b=upperCurve[(i+1)%upperCurve.length];
    span(a,b,w=>{
      if(b[1]-a[1]>3.64){
        const n=Math.round(w/4.74);
        for(let j=0;j<n;j++){
          const l=w*j/n,r=w*(j+1)/n;
          casement(l,r,eave,h,l+.991,1.272,11.791,13.917,putty,ivory,2,0,.312,.628);
        }
      }else panel(0,w,0,eave-.025,h,putty);
      if(w>2.97)B(0,-.067,h-.079,w,.046,h+.026,stone);
    });
  }
  roofPlate(upperCurve,h,weather);
  // Skylight curbs and the large light gravel patch seen over houses
  // 218–220. These are not a fourth floor along the entire terrace.
  for(const [x,y]of [[9.681,1740.326],[6.981,1744.492],[4.417,1749.674],[2.733,1754.665],
    [1.725,1759.712],[1.743,1764.041],[1.701,1768.021],[2.461,1773.586],[3.177,1778.085],
    [4.611,1782.219],[6.689,1786.99],[9.635,1791.364]]){
    B(x-.786,y-.584,h,x+.853,y+.593,h+.168,cream);
    B(x-.677,y-.486,h+.149,x+.737,y+.469,h+.228,satin);
    B(x-.038,y-.479,h+.212,x+.036,y+.507,h+.27,iron);
  }
}
function roofs(){
  for(const [x,y,dx,dy]of [[9.767,1706.876,1.298,.812],[5.203,1711.97,.955,.889],
    [4.361,1716.122,.787,.811],[4.396,1721.319,.81,.84],[8.312,1727.481,.793,.916],
    [4.686,1730.776,1.091,.881],[5.011,1734.816,.873,.811],[5.129,1796.261,.742,.848],
    [6.093,1802.431,1.639,1.234],[6.062,1807.715,1.597,1.233],[8.092,1816.054,.794,.937],
    [6.447,1820.661,1.115,1.039]]){
    B(x,y,eave,x+dx,y+dy,eave+.242,alabaster);
    B(x+.092,y+.071,eave+.232,x+dx-.087,y+dy-.079,eave+.318,pewter);
    pipe(x-1.214,y+.516,eave,eave+.512,.114,iron);
    pipe(x-1.214,y+.516,eave+.481,eave+.566,.147,satin);
  }
}
// Keep the original five culling groups, and close their roofs without
// interior party walls. Service lots and upper floors share those groups.
export function terraceRow(k,name){
  const ring=westArc[k],doors=doorsByEdge[k];
  for(const [i,a]of ring.entries()){
    const b=ring[(i+1)%ring.length],no=doors[i];
    if((k<4&&i===1)||(k>0&&i===[0,7,13,13,5][k]))continue;
    span(a,b,w=>{
      if(no){
        frontage(w,no,name,a,b);return;
      }
      if(!k&&i>=5){
        if([6,8,9].includes(i))endBay(w,200,i===6?4:1);
        else{
          masonry(0,w,.051,level);panel(0,w,0,level,12.31,putty);
          B(-.039,-.148,12.191,w+.023,.081,12.321,alabaster);
        }
      }else if(k===4&&(a[1]>1821.9&&b[1]>1821.9)){
        if(w>3.438)northEnd(w);
        else panel(0,w,0,.047,12.31,alabaster);
      }else rear(w,(a[1]+b[1])/2>=1737.488?5.019:.069);
    });
  }
  roofPlate(ring,eave,k===4?stone:stoneShadow);
  if(k===0)roofs();
  if(k===2){garages();penthouse();}
}

// 541 and 543 Davenport show the same builder's portal and the
// sloped common cheek. These eight stairs open onto a shorter walk.
export function davenportStair(x,l,r,origin,k,no,right,top){
  const u=v(k.y,-k.x),z=.807;
  const world=(x,d)=>origin.add(u.scale(x)).sub(k.scale(d));
  const [width,d]=stair(x,z,4,right,no,world);
  vestibule(x,z,l,r,right,no,top);
  const hand=right?1:-1,bell=x+hand*.65;
  B(bell-.055,.663,z+1.142,bell+.054,.738,z+1.364,bronze);
  const edge=x+hand*.822;
  if(no===537||no===545||no===549){
    const u=x-hand*.746;
    const width=no===537?.112:.081;
    B(u-width,.221,z+1.135,u+width,.47,z+1.537,iron);
    B(u-width+.016,.194,z+1.213,u+width-.016,.234,z+1.502,ivory);
    for(const t of [1.139,1.529])B(u-width-.016,.178,z+t,u+width+.016,.466,z+t+.041,bronze);
    B(u-width,.411,z+1.388,u+width,.781,z+1.464,iron);
  }
  B(Math.min(edge,bell),.698,z+1.163,Math.max(edge,bell),.741,z+1.343,bronze);
  rod(v(bell,.64,z+1.226),v(bell,.667,z+1.226),.027,brassPlate,7);
  if([537,541,543,547].includes(no)){
    const q=x-hand*.66;
    const head=z+(no===541?2.153:1.938);
    for(const u of [q-.101,q+.101])B(u-.007,.957,z+1.327,u+.008,.982,head,iron);
    B(q-.108,.945,head-.011,q+.108,1.622,head+.027,ivory);
    for(let j=0;j<(no===541?7:5);j++){
      const h=z+1.371+j*.116;
      B(q-.109,.918,h,q+.109,1.046,h+.049,ivory);
    }
  }
  connection(358491,origin,k,x,width*.907,d-.038,.183,sand);
}
export function davenportRail(l,r){
  B(l+.052,-2.042,.123,r-.075,-1.891,.341,alabaster);
  B(l+.036,-2.051,.323,r-.042,-1.865,.398,granite);
  rails(l+.111,-1.971,r-.108,-1.971,.385);
}
export function davenportReturn(w,h){
  for(let j=0;j<8;j++){
    const l=w*j/8,r=w*(j+1)/8,c=(l+r)/2;
    casement(l,r,3.398,7.111,c,2.166,3.499,6.388,alabaster,ivory,3,.768,.327,.969);
    casement(l,r,7.111,h,c,1.762,7.846,9.628,putty,ivory,2,0,.292,1.154);
    if(j)pipe(l,-.099,3.401,h,.043,lead);
  }
  B(0,-.061,h-.117,w,.064,h+.021,stone);
}
export function davenportGarage(ring){
  const h=3.402;
  span(ring[0],ring[1],w=>{
    for(let i=0;i<8;i++){
      const l=w*i/8,r=w*(i+1)/8;
      garageDoor(l,r,h);
      B(l,-.045,3.281,r,.037,3.38,granite);
      // A roof deck in each bay. Preserve the stepped party screens and
      // the two light metal pergolas visible in the north orthophoto.
      B(l,.064,h,r,.207,h+.724,alabaster);
      B(l,.054,h+.706,r,.242,h+.816,stone);
      B(l,.1,h,l+.129,5.751,h+1.247,putty);
      if(![1,5,6].includes(i)){
        B(l+.211,.289,h,r-.184,5.648,h+.027,i===4?wall.red:tile);
        for(let s=.348;s<5.654;s+=.231)under(l+.211,r-.184,s,s+.012,h+.029,granite);
      }
      if(i===2||i===4){
        for(const x of [l+.291,r-.331]){
          B(x,.348,h,x+.087,.441,h+2.141,ivory);
          B(x,.326,h+2.094,x+.107,5.796,h+2.219,ivory);
        }
        for(let u=.379;u<5.679;u+=.437)B(l+.149,u,h+2.162,r-.164,u+.069,h+2.26,ivory);
      }
      if([0,1,4,7].includes(i)){
        B(l+.716,.423,h,r-.406,1.187,h+.458,oak);
        B(l+.778,.446,h+.428,r-.462,1.117,h+.493,cypress);
      }
    }
  });
  for(const i of [1,3])span(ring[i],ring[(i+1)%4],w=>{
    panel(0,w,0,.091,h+1.242,alabaster);
    B(0,-.037,h-.135,w,.085,h+.016,granite);
    B(0,-.042,h+1.157,w,.108,h+1.312,stone);
    B(.197,-.099,.152,.263,.021,h+.112,lead);
  });
  roofPlate(ring,h,granite);
}
