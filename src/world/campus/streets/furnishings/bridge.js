// #7 at 352–381 s and #25 at 470–483 s show the west approach and
// the two abutments. The eastern face is inferred from the western one.
// The rail stays inside the simulation's upper guard, never sealing the road below.
import { M, block, group } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { westFace, eastFace, bridgeY, deck, bank, spring } from '../../../../simulation/campus/bridge.js';
import { X, Y, Z } from '../../../../simulation/campus/coordinates.js';
import { B, quad, rod, pole, face } from '../../core/geometry.js';
import { Dice, emitter, place } from '../../buildings/design.js';

const alloy = new M(0x777879, 0.54);
const iron = new M(0x36383b, 0.4);
const black = new M(0x221f1a, 0.18);
const ochre = new M(0xeaa728, 0.0219);
const ashlar = new M(0xb8b1a4, 0.0212);
const mortar = new M(0x6a645c, 0.0214);
const concrete = new M(0x9e978a, 0.0214);
const p = (x,v,z) => new V(x,bridgeY(x,v),z);

// Place a cast coping, inset ashlar panels and open guard atop the
// varying pavement. Short vertical pickets have no hidden end caps.
function parapet(x, side) {
  const r = new Dice(side + 34582);
  const center = x - side * .151;
  const y = v => bridgeY(x,v);
  for (let i=0; i<=12; i++) {
    const v = (i-6) * 2.02;
    const a = y(v), z = deck(x,v);
    B(center-.161,a-.091,z-.067,center+.161,a+.091,z+.438,concrete);
    B(center-.174,a-.102,z+.421,center+.174,a+.102,z+.511,ashlar);
    B(center-.079,a-.075,z+.504,center+.079,a+.075,z+1.118,alloy);
    B(center-.103,a-.096,z+.508,center+.103,a+.096,z+.591,iron);
    B(center-.097,a-.083,z+1.115,center+.097,a+.083,z+1.152,alloy);
    if (i===12) break;
    const b = a + 2.02, h = deck(x, v + 2.02);
    const mid = (z+h)*.5;
    B(center-.133,a+.091,Math.min(z,h)-.064,center+.133,b-.091,mid+.446,mortar);
    B(center-.167,a+.091,mid-.026,center+.167,b-.091,mid+.064,concrete);
    B(center-.169,a+.09,mid+.421,center+.169,b-.09,mid+.501,ashlar);
    // A mixed coursing pattern in the panels under the guard.
    for (let u of [-1,1]) {
      const depth = center + u*.13;
      let l=a+.103;
      let k=0;
      while (l<b-.109) {
        let right = Math.min(b-.098, l+r.sample(.231,.443));
        if (b-right < .23) right=b-.098;
        const full = ((i*3+k++)%4===0);
        const split = r.sample(.175,.304);
        for (const [base, cap] of full ? [[.069,.413]] : [[.069,split-.006],[split+.005,.413]]) {
          const light = new M(r.tint(0xb8afa1,.114),.0212);
          B(depth,l,mid+base,depth+u*r.sample(.011,.022),right-.008,mid+cap,light);
        }
        l=right;
      }
    }
    for (let h0 of [.558,1.046])
      B(center-.046,a+.065,mid+h0,center+.046,b-.065,mid+h0+.058,alloy);
    for(let j=1; j<13; j++){
      const x1=center-.017,x2=center+.017,y1=a+2.02*j/13-.013,y2=y1+.026;
      const up=Z.scale(.445), base=mid+.607;
      for (const [u,v] of [[new V(x1,y1,base),new V(x2,y1,base)],[new V(x2,y1,base),new V(x2,y2,base)],
        [new V(x2,y2,base),new V(x1,y2,base)],[new V(x1,y2,base),new V(x1,y1,base)]])
        quad(u,v,v.add(up),u.add(up),j%7===0?iron:alloy);
    }
  }
  // The facing is interrupted by joints perpendicular to the soffit.
  for (let i=-9;i<9;i++) {
    const a=i+.011,b=i+.988;
    const at=(v,z)=>p(x+side*.021,v,z);
    const start=side>0?a:b, end=side>0?b:a;
    quad(at(start,spring(start)+.027),at(end,spring(end)+.027),at(end,4.571),at(start,4.571),
      new M(r.tint(0x958c80,.063),.0214));
    for (let j=0;j<3;j++){
      const v=r.sample(a+.064,b-.12),w=r.sample(.01,.091),low=r.sample(spring(v)+.09,4.47);
      const q=(v,z)=>p(x+side*.026,v,z);
      const left=side>0?v+w:v,right=side>0?v:v+w;
      quad(q(left,4.56),q(right,4.56),q(v+w*.5,low),q(v+w*.29,low+.064),
        new M(r.pick([0x8d8579,0x9e9688,0xaaa096]),.0214));
    }
  }
}

// Road sign and its metal backplate. Draw the short numeric legend as
// cut vinyl directly in metres. No external fonts or extra atlas entries.
function clearance(x,side) {
  place(p(x+side*.075,-.57,4.245),Y.scale(side),()=>{
    B(-.515,-.034,-.319,.515,.029,.329,alloy);
    face(new V(-.506,-.038,-.31),X.scale(1.012),Z.scale(.631),ochre);
    const patch=(a,b,c,d=c)=>quad(...[a,b,c,d].map(([u,v])=>new V(u,-.045,v)),black);
    const bar=(u,v,w,h)=>patch([u,v],[u+w,v],[u+w,v+h],[u,v+h]);
    const t=.035;
    for (const a of [-.341,-.076]){
      for (const z of [-.054,.044,.142]) bar(a,z,.146,t);
      bar(a+.111,-.021,t,.068);
      bar(a+(a<-.1?.111:0),.079,t,.068);
    }
    bar(-.161,-.054,.041,.041);
    for (const u of [.159,.224,.289]) bar(u,-.053,.026,.132);
    for (const u of [.17,.235]) bar(u,.056,.066,.03);
    bar(-.063,-.173,.126,.081);
    patch([-.209,-.164],[0,-.285],[.209,-.164]);
    for (const u of [-.468,.468]) rod(new V(u,-.038,.01),new V(u,-.051,.01),.014,iron,6);
  });
  // The southern corner faces eastbound traffic. Reverse it at the far end.
  const v=side*9.233;
  place(p(x+side*.041,v,0),Y.scale(side),()=>{
    B(-.215,-.025,.416,.215,.029,3.729,alloy);
    face(new V(-.206,-.028,.428),X.scale(.412),Z.scale(3.29),ochre);
    const band=(x,z)=>new V(x,-.034,Math.max(.431,Math.min(3.716,z)));
    for(let j=-1;j<8;j++){
      const h=.53+.457*j;
      // Split at the clip limits to keep the diagonal stripe pitch true.
      for(let k=0;k<7;k++){
        const a=-.206+k*.412/7,b=a+.412/7;
        const z=h+a*.955,w=h+b*.955;
        if(z>3.716 || w+.194<.431)continue;
        quad(band(a,z),band(b,w),band(b,w+.194),band(a,z+.194),black);
      }
    }
    for (const z of [.49,2.054,3.641]) rod(new V(0,-.031,z),new V(0,-.041,z),.014,alloy,6);
  });
}

// Original geometric skyline to suggest the weathered, flaking colour on
// the northern wall. The opposite bank has a darker forest palette.
function oldPaint(side) {
  const v=side*9;
  const random=new Dice(972+side);
  const pt=(x,z,d)=>p(x,v-side*d,z);
  const patch=(a,b,c,d,m,depth)=>{
    if(side<0) quad(pt(...b,depth),pt(...a,depth),pt(...d,depth),pt(...c,depth),m);
    else quad(pt(...a,depth),pt(...b,depth),pt(...c,depth),pt(...d,depth),m);
  };
  function rect(l,r,a,b,m,d) {
    patch([l,a],[r,a],[r,b],[l,b],m,d);
  }
  const faded=side===1?0x847e77:0x928c7f;
  const ink=side===1?0x466078:0x465548;
  const rim=new M(side===1?0x93482c:0x864134,.0214);
  rect(westFace+.07,eastFace-.074,.482,3.338,new M(faded,.0214),.005);
  rect(westFace+.102,eastFace-.112,.497,side===1?.914:.561,rim,.008);
  rect(westFace+.102,eastFace-.112,3.24,3.325,rim,.008);
  if(side<0) {
    // Two warm, receding slivers at the skyline and a moss-grey band
    // breaking up the dark lower silhouette.
    const hill=new M(0x787d68,.0214), sunset=new M(0xb08765,.0214);
    for(let i=0;i<45;i++) {
      const at=i=>westFace+.134+i*.354;
      const ridge=i=>1.714+.331*Math.sin(.173*i)+.153*Math.cos(.47*i);
      const horizon=i=>ridge(i)+.526+.234*Math.sin(.234*i);
      const a=at(i),b=at(i+1);
      patch([a,.57],[b,.57],[b,ridge(i+1)],[a,ridge(i)],hill,.007);
      patch([a,ridge(i)],[b,ridge(i+1)],[b,horizon(i+1)],[a,horizon(i)],sunset,.007);
    }
  }
  const panel=side===1?.882:.527;
  for(let i=0;i<(side>0?18:29);i++){
    const x=westFace+(side===1?.18:.54)+i*panel;
    const mat=new M(random.tint(ink,.104),.0214);
    if(side===1){
      const h=random.sample(1.82,3.112);
      rect(x,x+.831,.951,h,mat,.009);
      rect(x+.061,x+.72,h,h+.105,new M(0x465661,.0214),.009);
      for (let z=1.08;z<h-.216;z+=.323)for(let k=0;k<3;k++) {
        const l=x+.086+.222*k;
        if(random.sample()>.32) rect(l,l+.149,z,z+.14,new M(random.pick([0x727b85,0x9e9381,0x61636b]),.0214),.013);
      }
    } else {
      for (let j=0;j<2;j++) {
        const c=x+j*panel*12/18, w=random.sample(.156,.472);
        if(c+w>=eastFace-.1)break;
        const h=random.sample(1.488,3.193);
        const foliage=new M(random.tint(j?0x415c50:0x596659,.14),.0214);
        rect(c-.035,c+.025,.558,1.387,new M(0x58503e,.0214),.008);
        for (let t=0;t<3;t++){
          const a=.644+(h-.644)*t*.238,s=w*(1-.208*t);
          const depth=.009+.001*(i%3)+j*.004;
          const top=[c+.112*side,h-.737+t*.368];
          patch([c-s,a],[c+s,a],top,top,foliage,depth+.002*t);
        }
      }
    }
  }
  // Broken paint islands and pale salt runs. Spread the wear near the
  // ends and the lower splash zone rather than reproducing a flat decal.
  const chip=new M(0xaca498,.0214);
  for(let i=0;i<228;i++){
    const x=random.sample(westFace+.15,eastFace-.206);
    const z=i%3===0?random.sample(.51,.89):random.sample(.583,3.26);
    const w=random.sample(.005,.052),h=random.sample(.014,.098);
    const d=(side>0?.016:.022)+(i%3)*.001;
    patch([x-w,z],[x-.33*w,z-h],[x+w,z+.25*h],[x+random.sample(-.68,.52)*w,z+h],
      i%4?chip:new M(0x645e59,.0214),d);
  }
}

// Match the contrast between concrete on the south side and narrow
// staggered setts along the northern approach, visible at #25, 476 s.
function paving() {
  const r = new Dice(441378);
  const a=819.92,b=westFace-.025;
  const at=(x,v)=>p(x,v,.297);
  quad(p(a,4.891,.293),p(b,4.891,.293),p(b,8.994,.293),p(a,8.994,.293),mortar);
  for(let j=0;j<35;j++){
    const v=4.895+j*.117;
    for(let t=a-(j%2)*.198;t<b-.04;t+=.396){
      const l=Math.max(t,a),h=Math.min(t+.391,b);
      if(h-l<.032) continue;
      const mat=new M(r.tint(j%9===0?0x858180:0x7b7b7b,.063),.0212);
      quad(at(l,v),at(h,v),at(h,v+.112),at(l,v+.112),mat);
    }
  }
  // Short shoulder facings follow the same subdivided bank as the ramp.
  const point=(x,v)=>p(x,v,bank(x,v)+.024);
  for(let i=0;i<11;i++){
    const l=westFace-(i+1)*.596;
    for(let j=0;j<9;j++){
      const v=9.086+j*.408;
      const u=l+r.sample(.03,.181);
      const m=new M(r.tint(0x9c9487,.128),.0212);
      const a=point(l+.014,v+.007),b=point(l+.586,v+.017);
      const c=point(l+.586,v+.389),d=point(l+.012,v+.391);
      const f=point(u,v+.194).add(Z.scale(.018));
      for(const [start,end] of [[a,b],[b,c],[c,d],[d,a]])
        quad(start,end,f,f,m);
    }
  }
}

function lightStandards() {
  // Road light carried by the west guard. The support occupies only
  // the protected edge, not the upper walk nor the underpass.
  const x=westFace+.138, y=bridgeY(westFace,10.04), z=deck(westFace,10.04);
  pole(x,y,z+.462,z+.737,.153,iron,10);
  rod(new V(x,y,z+.72),new V(x,y,z+6.72),.092,alloy,10,.062);
  const neck = new V(x,y,z+6.51);
  for(let i=0;i<7;i++) {
    const point=j=>neck.add(new V(j*.31,0,Math.sin(j*.364)*.34));
    rod(point(i),point(i+1),.032,alloy,6);
  }
  const bulb=new V(x+2.14,y,z+6.618);
  rod(bulb,bulb.add(Z.scale(.103)),.12,alloy,9,.181);
  rod(bulb.sub(Z.scale(.044)),bulb,.09,new M(0xffe5b7,1.65),9,.128);
  emitter(bulb.sub(Z.scale(.047)),12.412,49.3,0xffdc9f,1);
  // Pair of different lights and a brushed metal cabinet on the
  // north-west verge. This is a single-surface location outside the deck.
  for(const [x,v,modern] of [[822.18,9.41,true],[825.53,10.11,false]]){
    const y=bridgeY(x,v), z=bank(x,v);
    const metal=new M(0x292c2d,.375);
    pole(x,y,z-.158,z+.104,.148,concrete,10);
    pole(x,y,z+.09,z+2.94,.071,metal,10);
    if(modern) {
      pole(x,y,z+2.93,z+3.364,.071,new M(0xf1eddb,1.63),10);
      pole(x,y,z+3.36,z+3.528,.073,metal,10);
    } else {
      for(const t of [.16,.22,.51,2.64,2.75,2.86])pole(x,y,z+t,z+t+.044,.09,metal,8);
      const glass=new M(0xead9b8,1.617);
      rod(new V(x,y,z+2.876),new V(x,y,z+3.412),.11,glass,6,.197);
      rod(new V(x,y,z+3.407),new V(x,y,z+3.623),.231,metal,6,.06);
      pole(x,y,z+3.621,z+3.684,.02,metal,6);
      for(let j=0;j<6;j++){
        const a=2*Math.PI*j/6;
        const point=(r,h)=>new V(x+r*Math.cos(a),y+r*Math.sin(a),z+h);
        rod(point(.11,2.874),point(.201,3.41),.012,metal,5);
      }
    }
    emitter(new V(x,y,z+3.061),7.52,10.252,modern?0xede9d8:0xffd29f);
    block(x-.08,y-.08,x+.08,y+.08);
  }
  const sx=824.14,sy=bridgeY(sx,9.681),sz=bank(sx,9.681);
  B(sx-.151,sy-.42,sz-.24,sx+.143,sy+.42,sz+.183,concrete);
  B(sx-.133,sy-.396,sz+.17,sx+.136,sy+.396,sz+2.882,alloy);
  block(sx-.133,sy-.396,sx+.136,sy+.396);
  const r=new Dice(8749),white=new M(0xd5d1c8,.34);
  for(const d of [-1,1]){
    const at=(u,h)=>new V(sx+.142*d,sy+u,sz+h);
    for(let i=0;i<44;i++){
      const u=r.sample(-.312,.312),h=r.sample(.264,2.774);
      const w=r.sample(.021,.067);
      for(const s of [-1,1])quad(at(u+.013,h-.032),at(u+w*s,h+w),at(u+.031*s,h),at(u-.008,h+.017),white);
    }
  }
}

export function bridgeDetails() {
  group('Wellesley / inset parapet, clearance and hazard plates');
  for (const [x,side] of [[westFace,-1],[eastFace,1]]){
    parapet(x,side);
    clearance(x,side);
  }
  group('Wellesley / weathered wall colour and verge lighting');
  oldPaint(-1);
  oldPaint(1);
  lightStandards();
  paving();
}
