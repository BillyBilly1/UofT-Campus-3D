// Pair north of the arches. Front measurements from the full-height
// BCG survey image and the municipal side view. The rear survey supports
// two separate lower additions. Their window treatment is inferred.
import {B,M,v,X,Y,Z,quad,tri,div,span,rod,rodZ,beam,tube,pi,tau,frame,panel,plate,
  ash,brass,ivory,alloy,zinc,snow,black,lead} from './craft.js';
import * as k from './square-kit.js';
import {sqN,oldDoors,sqBed} from './square-plan.js';
const [west,party,east]=sqN;
const iron=new M(0x293b3b,.49),ink=new M(0x1e2524,.36),china=new M(0xe0ddcd,.337),
  lime=new M(0xc8ac81,.0215),light=new M(0xbc7649,.0215),yellow=new M(0xc79265,.0215),
  ox=new M(0x80443d,.0215),soot=new M(0x8b4843,.0215),wine=new M(0xbb5e47,.0215),
  bark=new M(0x564033,.0217),granite=new M(0xaba29d,.0212),porcelain=new M(0xe7e5de,.373),
  copper=new M(0x3a6767,.57),grey=new M(0x7d8784,.452),rodGrey=new M(0xb3ada4,.597),
  pot=new M(0x5c6569,.0218),ventDark=new M(0x1e2124,.413),firm=new M(0x615855,.0212);
const tiles=[k.weathered,k.clay,ox,k.rust,k.raisin,k.orange,soot,wine];
const ivyTint=[0x213d23,0x486b33,0x5f7b39,0x7f9149,0x395c2d,0x294b2f,0x7fa34a].map(c=>new M(c,.0217));
const salt=(i,j)=>{const x=Math.sin(i*33.801+j*72.31)*9331.289;return x-Math.floor(x)};
const nextFloor=[1.323,4.198,7.018],lintel=[3.311,6.147,8.927];
function head(a,b,h,t,n,m){
  const l=a-.045,r=b+.046;
  B(l,t-.018,h,r,t+.054,h+.239,m);
  for(let j=0;j<n;j++){
    const x=div(j,n,l,r);
    B(x+.004,t-.035,h+.009,x+(r-l)/n-.004,t-.011,h+.23,j%5?m:k.weathered);
  }
  B(l-.016,t-.043,h-.009,r+.015,t+.139,h+.021,firm);
}
function northernLites(isIvy){
  const x=isIvy?[-24.101,-24.028,-23.942]:[-19.566,-20.198,-20.21];
  const t=isIvy?.412:.429,L=isIvy?west:party,R=isIvy?party:east;
  const ranges=x.map((u,j)=>{
    const w=isIvy?[.545,.553,.544][j]:[.525,.511,.504][j];
    return [u-w,u+w,nextFloor[j]+(isIvy?0:.039),lintel[j]+(isIvy?0:-.037)];
  });
  const door=oldDoors[isIvy?0:1],a=door.u,b=isIvy?-22.065:door.v,h=isIvy?3.075:2.733;
  const color=isIvy?soot:k.orange,top=isIvy?9.864:9.932;
  k.masonry(L,R,t,t+.222,.07,top,color,ranges.concat([[a,b,sqBed,h]]));
  for(const [j,[l,r,z,g]]of ranges.entries()){
    const style=isIvy?['teal','teal','teal'][j]:['sheer','glass','blind'][j];
    k.sash(l,r,t+.064,z,g,isIvy?iron:china,17+3*j+Number(isIvy),isIvy?.605:.488,1,style);
    const sill=Number(j>0)*.021;
    B(l-.12,t-.124,z-.13,r+.122,t+.126,z-.044,firm);
    B(l-.109,t-.14,z-.117,r+.111,t+.115,z-.047,granite);
    B(l-.125,t-.129,z-.048,r+.126,t+.075,z-.021+sill,ash);
    head(l,r,g,t,isIvy?15:14,isIvy?ox:j===0?k.orange:k.rust);
    if(!isIvy){
      B(l+.042,t+.081,z+.044,r-.043,t+.193,z+.087,china);
      if(j<2){
        const p=v(r-.237,t+.493,g-.591);
        rodZ(p.x,p.y,p.z-.036,g,.016,brass,7);
        rodZ(p.x,p.y,p.z-.067,p.z,.102,k.opal,9,.067);
      }
    }
  }
  // Old infills are irregular. Clip every course to the openings so
  // repaired yellow work never covers a door leaf, glass or a casing.
  const holes=ranges.concat([[a,b,sqBed,h]]);
  for(let j=0;j<117;j++){
    const z=.738+j*.0771;
    const hi=z+.067;
    for(let i=0,x=L+(j&1)*.113;x<R-.019;x+=.222,i++){
      const r=Math.min(R-.007,x+.215);
      if(holes.some(([a,b,l,h])=>x<b+.001&&r>a-.015&&hi>l&&z<h))continue;
      const rnd=salt(i,j+127),nx=(x-L)/(R-L);
      let tint;
      if(!isIvy&&z>2.971&&z<5.513-.948*nx&&nx<.767+.106*salt(i+3,j))tint=[lime,light,lime,k.creamBrick,yellow,light][Math.floor(rnd*6)];
      if(!isIvy&&(z>9.32||z<2.985)&&rnd<.258)tint=[k.clay,yellow,wine,light][(i*3+j)%4];
      if(!tint&&rnd<(isIvy?.263:.146))tint=tiles[(i*3+j*11)%8];
      if(!tint)continue;
      const t0=t-.009-.011*salt(j,i+11);
      quad(v(x+.004,t0,z),v(r,t0,z),v(r,t0,hi),v(x+.004,t0,hi),tint);
      if(i%4===0)quad(v(x+.004,t0,hi),v(r,t0,hi),v(r,t+.003,hi),v(x+.004,t+.003,hi),firm);
    }
  }
  if(isIvy){
    B(L,t-.039,.112,a,t+.13,.867,k.foot);
    B(L+.119,t-.03,9.179,R,t+.137,9.833,k.pale);
    B(L,t-.141,9.763,R,t+.218,9.937,k.rake);
    B(L,t-.143,9.839,R,t-.122,9.874,grey);
  }else{
    B(b,t-.021,.112,R,t+.122,.447,k.chert);
    for(let j=0;j<7;j++){
      const s=(j%2)*.016,z=8.76+j*.116;
      B(R-.309-s,t-.201-.027*j,z,R+.043+s,t+.187,z+.103,k.rust);
    }
    B(R-.25,t-.231,.108,R+.03,t+.114,9.957,k.weathered);
    B(R-.316,t-.317,9.891,R+.055,t+.224,10.071,k.flash);
    B(R-.291,t-.233,9.804,R+.051,t+.102,9.921,k.gravel);
    for(const z of [2.956,5.941,8.585])B(-19.668,t-.077,z,R-.154,t+.082,z+.095,k.weathered);
    B(L,t-.074,9.784,R,t+.093,9.956,k.rake);
  }
}
function powerAndDoor(){
  const [old,bright]=oldDoors;
  k.steps(0,k.foot,k.chert);
  for(const x of [-23.212,-21.972]){
    const rail=x< -22.8;
    if(rail){
      const a=v(x,-.497,1.178),b=v(x,.377,1.611);
      beam(a,b,.048,.052,copper,X);
      beam(a.sub(Z.scale(.744)),b.sub(Z.scale(.744)),.033,.041,copper,X);
      for(let j=0;j<=20;j++){
        const p=a.add(b.sub(a).scale(j/20));
        rodZ(x,p.y,j%10?p.z-.761:.195,p.z+.021,j%10?.009:.024,iron,6);
      }
    }
  }
  // Shared stoop divides into a dark, deep return and a flush black door.
  B(old.u,.496,.12,-22.043,1.464,.594,k.pale);
  B(old.u-.115,.373,.126,old.u+.012,1.639,3.126,ox);
  B(-22.217,.629,.17,-22.02,1.466,3.153,ox);
  B(old.u,.532,2.946,-22.071,1.58,3.214,k.raisin);
  k.panelDoor(-23.192,-22.219,old.d,.592,2.869,ink,iron,false,'black');
  head(old.u,-22.074,3.073,.419,16,k.rust);
  k.panelDoor(bright.u,bright.v,.493,.582,2.733,k.charcoal,china,false,'black');
  head(bright.u,bright.v,2.732,.434,15,k.clay);
  B(-21.818,.362,.44,-20.73,.492,.572,k.flash);
  for(const [x,z,y]of [[-23.471,2.57,.386],[-20.434,2.672,.411]]){
    k.lamp(x,y,z,x<party?ivory:k.flash);
    k.units(x,y-.043,z-.458,x<party?'23':'21',false);
  }
  B(-20.642,.244,1.391,-20.251,.417,1.634,alloy);
  B(-20.663,.211,1.608,-20.227,.407,1.641,rodGrey);
  for(const d of [-1,1])beam(v(-20.447,.221,1.455),v(-20.447+.188*d,.22,1.593),.014,.016,zinc,Y);
  B(-20.541,.332,1.158,-20.365,.437,1.284,ventDark);
  for(const [x,z,end]of [[-25.321,1.724,6.818],[-22.031,2.377,5.603]]){
    B(x-.151,.233,z-.138,x+.139,.422,z+.167,grey);
    rod(v(x,.202,z),v(x,.244,z),.108,rodGrey,13);
    rod(v(x,.188,z),v(x,.219,z),.078,k.rake,12);
    rod(v(x,.173,z),v(x,.189,z),.066,k.windows[2],12);
    rodZ(x,.303,z-.395,z-.113,.039,ash,7);
    rodZ(x,.319,z+.145,end,.036,rodGrey,8);
    tube([v(x,.325,end),v(x-.058,.275,end+.211),v(x-.015,.191,end+.32),
      v(x+.046,.129,end+.24),v(x+.013,.15,end+.118),v(x-.06,.189,end+.161)],.019,ink,5);
  }
  tube([v(-22.034,.187,5.794),v(-22.702,.13,6.412),v(-24.418,.069,6.708),v(-25.319,.078,7.049)],.02,iron,7);
  k.wheelie(-25.243,-.01,1.182,.514,k.greenBin);
  k.wheelie(-18.892,.021,.69,.412,k.greyBin);
}
function planting(){
  B(-24.742,-.279,.125,-23.273,.383,.516,pot);
  B(-24.711,-.259,.513,-23.306,.332,.539,k.umber);
  rodZ(-20.214,-.169,.142,.474,.181,porcelain,21,.273);
  rodZ(-20.214,-.169,.471,.494,.236,k.umber,21);
  for(let i=0;i<87;i++){
    const a=i*tau*.381966,b=i<33,p=b?v(-20.214,-.167,.495):v(-24.711+1.401*salt(i,2),-.207+.411*salt(i,3),.536);
    const s=v(Math.cos(a),Math.sin(a)),axis=v(s.y,-s.x);
    const q=p.add(s.scale(.135*salt(i,3))).add(Z.scale(.308+.08*salt(i,22))),r=q.add(s.scale(.143)).add(Z.scale(salt(i,35)*.298-.117));
    const m=ivyTint[1+i%6];
    quad(p,p.add(axis.scale(.019)),q.add(axis.scale(.023)),q,m);
    tri(q,q.add(axis.scale(.023)),r,m);
  }
  // Stems meet the soil behind the green bin. Leaf positions follow
  // the branching runs across lintels and the two old meter conduits.
  const spans=[
    [[-25.31,.216],[-25.296,3.817],[-25.465,6.991],[-25.354,9.705]],
    [[-25.32,1.37],[-25.128,4.891],[-24.804,7.582],[-24.606,9.153],[-23.217,9.518]],
    [[-25.346,5.224],[-24.22,6.787],[-22.714,6.451],[-21.411,6.041],[-20.838,5.636]],
    [[-25.271,1.978],[-24.734,3.132],[-23.785,3.694],[-22.819,3.427],[-22.221,3.113]],
    [[-24.169,6.76],[-23.781,6.892],[-22.991,6.719]],
    [[-25.206,4.179],[-25.171,7.884],[-24.878,8.944],[-23.847,9.209]],
    [[-25.29,7.137],[-24.951,8.184],[-24.592,8.628],[-23.441,9.184],[-23.023,9.021]]
  ];
  let j=0;
  for(const nodes of spans)for(let i=1;i<nodes.length;i++){
    const p=v(nodes[i-1][0],.243,nodes[i-1][1]),q=v(nodes[i][0],.243,nodes[i][1]);
    const d=q.sub(p),m=Math.ceil(Math.hypot(d.x,d.z)/.083);
    rod(p,q,j<116?.022:.016,bark,5);
    for(let a=0;a<m;a++,j++){
      const x=p.add(d.scale(a/m));
      const side=(j%2?1:-1)*(.103+.178*salt(j,71)),angle=j*2.058;
      const end=x.add(v(side,-.042-.139*salt(j,72),.186*Math.sin(angle)));
      beam(x,end,.007,.007,k.moss,Y);
      for(let b=0;b<4;b++){
        const u=x.add(end.sub(x).scale(.332+.223*b));
        const s=.033+salt(j,21+b)*.041,t=angle+b*1.3589;
        const e=v(Math.sin(t)*s,-s*.29,Math.cos(t)*s),f=v(Math.cos(t)*s,s*.123,-Math.sin(t)*s);
        const point=u.add(e.scale(1.413)),h=u.add(e.scale(.594)).sub(Y.scale(.024));
        const left=u.add(f.scale(.611)).add(e.scale(.628)),right=left.sub(f.scale(1.222));
        const m=ivyTint[(j*3+b*5)%7],n=ivyTint[(j+b*7)%7];
        tri(u,left,h,m);tri(h,left,point,m);tri(u,h,right,n);tri(h,point,right,n);
      }
    }
  }
}

function rearAdditions(ivy){
  const l=ivy?-25.412:-22.063,r=ivy?-22.075:-18.395;
  const b=ivy?7.752:7.872,d=ivy?10.682:12.021;
  const z=ivy?6.734:7.068,top=ivy?9.43:9.922,color=ivy?k.rust:k.weathered;
  const paint=ivy?iron:china;
  const high1=ivy?-24.877:-21.512,high2=ivy?-23.241:-20.118;
  const n=ivy?9.231:9.423;
  span([r,b],[l,b],w=>{
    const holes=ivy?[[.277,1.418,7.056,8.862],[1.918,3.056,7.06,8.85]]:[[.513,2.937,7.377,9.064]];
    k.masonry(0,w,0,.218,z-.048,top,color,holes);
    for(const [a,b,z,h]of holes)k.sash(a,b,.074,z,h,paint,ivy?18:19,ivy?.461:.007,ivy?1:3,ivy?'teal':'blind');
  });
  span([r,d],[l,d],w=>{
    const lights=ivy?[[.246,1.315,4.029,5.678],[1.879,3.111,4.131,5.631],[.341,1.414,1.145,2.89]]
      :[[.475,1.543,4.016,6.029],[1.815,3.121,4.016,6.029],[1.507,3.192,1.214,2.924]];
    const a=ivy?1.983:.311,b=ivy?2.961:1.342;
    k.masonry(0,w,0,.233,.103,z,color,lights.concat([[a,b,.221,2.76]]));
    k.panelDoor(a,b,.08,.219,2.76,ivy?k.charcoal:k.blue,paint,ivy,ivy?'light':'screen');
    B(a-.056,-.171,.119,b+.07,.145,.231,k.chert);
    for(let j=0;j<lights.length;j++){
      const [l,r,z,h]=lights[j];
      k.sash(l,r,.099,z,h,paint,36+j+(ivy?0:3),.526,j===2?2:1,ivy?'blind':'glass');
      B(l-.055,-.027,h,r+.054,.07,h+.095,ivy?k.chert:k.creamBrick);
    }
    k.lamp(a-.151,-.013,2.498);
    B(-.047,-.096,z-.063,w+.035,.141,z+.046,k.flash);
    k.drain(w-.134,-.069,.13,z-.01,iron);
  });
  // Party wall between the two wings and the stepped courses of the
  // near gable are exposed above the attached masonry to the south.
  B(l,b-.133,.079,l+.183,d-.039,z,color);
  B(r-.134,b-.109,.078,r,d-.113,z,color);
  B(l,b-.171,z-.182,r,d,z+.018,k.tar);
  B(l,b+.037,z,r-.014,b+.105,z+.127,k.zincTop);
  for(const x of [l+.053,r-.051]){
    B(x-.061,b-.055,z+.016,x+.057,d,z+.117,color);
    B(x-.074,b-.053,z+.097,x+.068,d+.034,z+.163,k.rake);
  }
  B(l+.187,b+.233,z+.011,l+.803,b+.743,z+.157,lead);
  B(l+.141,b+.214,z+.159,l+.847,b+.8,z+.208,k.zincTop);
  for(let i=0;i<7;i++)B(l+.175+i*.092,b+.252,z+.203,l+.213+i*.092,b+.762,z+.219,k.tar);
  rodZ(r-.489,d-.822,z+.013,z+.318,.071,k.flash,9);
  rodZ(r-.489,d-.822,z+.298,z+.379,.105,zinc,10);
}
function oldRoof(){
  const l=west,r=party;
  B(l,.411,.073,l+.193,7.758,9.524,k.rust);
  B(r-.19,.494,.071,r,7.749,9.444,k.raisin);
  B(l+.019,.412,9.245,r-.008,7.753,9.398,k.tar);
  B(l-.043,.351,9.491,l+.147,7.772,9.553,lead);
  B(r-.169,.381,9.387,r+.044,7.814,9.519,grey);
  B(l-.031,7.531,9.42,r,7.796,9.483,k.flash);
  for(let j=0;j<5;j++){
    const y=.618+1.504*j;
    B(l+.052,y,9.397,r-.064,y+.015,9.409,k.rake);
  }
  rodZ(r-.457,6.777,9.398,9.697,.079,k.rake,11);
  B(l+.872,6.058,9.383,l+1.478,6.812,9.452,k.rake);
  B(l+.921,6.073,9.442,l+1.449,6.77,9.501,k.gravel);
  for(const h of [3.854,6.817])B(l+.115,.544,h-.123,r-.137,7.695,h,k.shadow);
}
function roofWalk(){
  const l=party,r=east;
  B(l,.623,.172,l+.135,7.753,9.931,k.weathered);
  B(r-.187,.585,.107,r,7.802,9.94,k.rust);
  B(l,.561,9.66,r,7.818,9.847,k.tar);
  B(l-.037,.592,9.849,l+.152,7.784,9.977,k.flash);
  B(r-.161,.398,9.878,r+.02,7.868,9.992,k.zincTop);
  for(const h of [3.872,6.821])B(l+.086,.531,h-.133,r-.081,7.798,h,k.shadow);
  // High stair lantern against the party wall, with glazing onto the
  // terrace and a low strip of metal flashing above the landing door.
  const x=-20.102,y=3.429,u=7.029;
  B(-21.952,y,9.823,-21.809,u,11.331,k.mortar);
  B(-21.953,u-.188,9.819,x,u,11.34,k.chert);
  B(x-.19,y,9.84,x,u,11.32,k.chert);
  k.masonry(-21.926,x,y,y+.174,9.83,11.352,firm,[[-21.364,-20.339,9.937,11.271]]);
  k.panelDoor(-21.353,-20.357,y+.09,9.953,11.287,iron,k.rake,false,'screen');
  B(-21.996,y-.076,11.305,x+.047,u+.053,11.437,k.gravel);
  B(-22.022,y-.094,11.395,x+.064,u+.06,11.474,k.rake);
  B(-21.838,3.607,11.464,-20.467,6.445,11.511,k.flash);
  for(let j=0;j<3;j++)B(-21.777,3.676+j*.912,11.509,-20.528,4.521+j*.912,11.541,k.windows[3]);
  // A fabric shade on a timber deck with the tall weathered boards
  // visible above the western cornice. Foot and wall clips are modeled.
  for(let i=0;i<23;i++){
    const x=l+.101+.145*i;
    B(x,.518,9.838,x+.138,3.436,9.946,i%3?k.stem:k.umber);
    if(x>-20.072)B(x,3.439,9.842,x+.14,7.591,9.95,i%4?k.stem:k.gravel);
  }
  const wood=[k.stem,firm,k.pale,k.chert,grey];
  for(const [a,b] of [[[-21.957,.681],[-18.73,.681]],[[-18.73,.681],[-18.73,5.21]],[[-21.957,3.51],[-21.957,.681]],[[-20.077,5.21],[-18.73,5.21]]]){
    span(a,b,w=>{
      for(const z of [10.24,10.939])B(-.017,.026,z,w+.019,.1,z+.078,k.umber);
      const n=Math.ceil(w/.139);
      for(let j=0;j<n;j++){
        const x=div(j,n,0,w),r=div(j+1,n,0,w);
        B(x+.003,-.025,9.952,r-.003,.033,11.152+.022*(j%3),wood[(j+3*j*j+Math.floor(j/5))%5]);
        if(j%6===0)B(x+.013,.019,9.899,x+.109,.101,11.106,k.umber);
      }
    });
  }
  const pole=v(-20.499,1.943,9.891),q=pole.add(Z.scale(1.942));
  rod(pole,q,.035,alloy,11);
  const f=i=>q.add(v(1.363*Math.cos(i*pi/4),1.22*Math.sin(i*pi/4),-.465));
  const fabric=new M(0xe7cf9d,.0218);
  for(let j=0;j<8;j++){
    tri(q,f(j),f(j+1),j%2?fabric:k.linen);
    tri(q.sub(Z.scale(.013)),f(j+1).sub(Z.scale(.013)),f(j).sub(Z.scale(.013)),k.reed);
    rod(f(j),q,.018,grey,6);
  }
  rodZ(pole.x,pole.y,10.63,10.719,.588,ivory,18);
  // Keep fall protection real even behind the heads of the roof walls.
  for(const [a,b]of [[[-18.732,5.21],[-18.732,7.635]],[[-18.732,7.635],[-21.919,7.635]],[[-21.919,7.635],[-21.919,7.017]]]){
    span(a,b,w=>{
      const n=Math.ceil(w/1.109);
      for(let i=0;i<=n;i++){
        const x=i*w/n;
        B(x-.029,-.031,9.838,x+.025,.027,11.076,iron);
      }
      B(-.021,-.041,11.041,w+.053,.039,11.106,k.flash);
      for(let i=0;i<n;i++)panel(w*i/n+.012,w*(i+1)/n-.012,.007,9.956,11.071,k.windows[1]);
    });
  }
}
export function squareNorth(){
  k.section('23 · vine-covered bay, slate frames and lower service wing',()=>{
    northernLites(true);oldRoof();rearAdditions(true);
  });
  k.section('21 · lime patch, shared steps and private roof walk',()=>{
    northernLites(false);powerAndDoor();planting();rearAdditions(false);roofWalk();
  });
}
