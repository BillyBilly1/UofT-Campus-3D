// The two breaks in the slate and the cross ridges are located against the
// 2025 ortho. Coordinates run west and south from the axis of the entrance.
import { B, M, X, Y, Z, v, quad, tri, place, rod, panel, arch, pair, mix, brass, zinc } from './detail.js';
import { openPot } from '../flues.js';
import { fit } from '../quad/core/fittings.js';
import { spire } from './conservatory-carving.js';
import { beam, studyWindow, red, terra, accent, burnt, brickwork, field, grey, cap,
  bevel, eave, ridge, roof, white, iron, lead, zincGrey, dark, wood } from './conservatory-fabric.js';

const breakZ=20.456, finial=new M(0x62503b,.456),cove=new M(0x9f927d,.0218);
function sheet(a,b,c,d){
  const cross=(b.sub(a)).cross(c.sub(a));
  if(Math.abs(cross.z)<1e-8)return;
  if(!d){
    if(cross.z>0)tri(a,b,c,roof);
    else tri(a,c,b,roof);
  }else{
    if(cross.z>0)quad(a,b,c,d,roof);
    else quad(a,d,c,b,roof);
  }
  const n=Math.max(2,Math.round((d??c).sub(a).len()/.292));
  const up=Z.scale(.008);
  if(!d){
    for(let i=1;i<n;i++)beam(mix(a,c,i/n).add(up),mix(b,c,i/n).add(up),.013,.025,lead);
  }else{
    for(let i=1;i<n;i++)beam(mix(a,d,i/n).add(up),mix(b,c,i/n).add(up),.013,.025,lead);
  }
}
function pitches(){
  // Inset break line special to the oriel, the two projecting west bays
  // and the second octagonal return behind the recital hall.
  const rim=[
    [-19.22,9.32,-17.171,10.373],[-19.22,-1.38,-17.171,-.33],
    [-17.31,-3.28,-16.086,-1.244],[-13.01,-3.28,-14.128,-1.244],
    [-11.11,-1.38,-13.167,-.323],[-11.11,0,-12.761,2.428],
    [-2.9,0,-2.864,2.428],[-2.9,-1.188,-2.278,1.578],
    [2.9,-1.188,2.278,1.578],[2.9,0,2.864,2.428],[10.6,0,11.271,2.428],
    [10.6,-.9,11.469,1.421],[20.13,-.9,17.766,1.421],[20.13,17.74,17.766,15.39],
    [10.6,17.74,11.396,15.39],[10.6,16.812,11.238,14.612],[2.89,16.812,2.368,14.612],
    [2.89,17.302,2.174,14.996],[-2.89,17.302,-2.174,14.996],
    [-2.89,16.812,-2.368,14.612],[-17.18,16.812,-17.171,14.612],
    [-21.1,16.812,-20.159,14.883],[-22.9,15.035,-20.814,14.273],[-22.9,10.94,-20.814,11.691],
    [-21.1,9.32,-20.139,11.177]
  ];
  const points=rim.map(([x,y,u,d])=>[v(x,y,eave),v(u,d,breakZ)]);
  const c=v(.021,8.195,ridge+.163),east=v(-15.114,8.195,ridge),
    west=v(15.018,8.195,ridge),side=v(-18.21,12.713,22.904);
  const hip=[east,east,east,east,east,east,c,c,c,c,west,west,west,west,west,west,c,c,c,c,side,side,side,side,side];
  for(let i=0;i<points.length;i++){
    const j=(i+1)%points.length,[a,d]=points[i],[b,g]=points[j],p=hip[i],q=hip[j];
    sheet(a,b,g,d);
    if(p===q)sheet(d,g,p);
    else if(j===0){
      // The east cross ridge meets the re-entrant corner above the
      // oriel. The d–q diagonal leaves this concave outline and turns
      // half the roof under. Run the valley from g to the short ridge.
      sheet(d,g,p);
      sheet(g,q,p);
      const rise=Z.scale(.052);
      beam(g.add(rise),p.add(rise),.096,.128,lead);
    }else sheet(d,g,q,p);
    const up=Z.scale(.073);
    beam(a,b,.139,.253,lead);
    beam(d,g,.117,.149,zincGrey);
    if(i!==6&&i!==9){
      beam(a.add(up),d.add(up),.137,.164,zincGrey);
      if(i%2===0)beam(d.add(up),p.add(up),.111,.153,lead);
    }
    if(p!==q)beam(p.add(up),q.add(up),.125,.164,lead);
  }
  sheet(c,east,side);
  // The full-height north and south gables of the central stair meet
  // the base of the belfry. The two slopes are flashed into the hipped roof.
  for(const [y,d,z] of [[-1.188,8.163,23.825],[17.303,8.22,23.767]]){
    const tip=v(0,y,z),peak=v(0,d,23.83);
    beam(tip,peak,.168,.161,zincGrey);
    for(const s of pair){
      const a=v(2.902*s,y,20.729),b=v(2.902*s,d,20.729);
      sheet(a,b,peak,tip);
      B(a.x-.071,y,15.879,a.x+.071,y+(d>y?1:-1)*4.155,20.769,red);
    }
  }
}
function cheek(x,y,wdir,h=19.637){
  const half=wdir*.5;
  for(const s of pair){
    const a=v(x+s*half,y,h),b=v(a.x,y+4.59,h),u=v(x,y,21.722),q=v(x,y+4.59,21.722);
    sheet(a,b,q,u);
    B(a.x-.089,y+.027,15.967,a.x+.068,y+3.001,h,red);
    beam(a,b,.166,.177,lead);
    beam(a.add(Z.scale(.051)),b.add(Z.scale(.051)),.074,.227,zincGrey);
  }
  rod(v(x,y,21.719),v(x,y+4.59,21.719),.086,lead,7);
}
function dormer(){
  const w=.751,z=16.273,t=18.125;
  for(const s of pair){
    const x=w*s,p=v(x,0,t),q=v(x,2.97,t),a=v(0,0,18.994),b=v(0,2.97,18.994);
    B(x-.065,-.019,z,x+.057,3.064,t,roof);
    B(x-.069,-.133,z+.047,x+.069,.17,t+.024,cove);
    B(x-.111,-.178,z+.047,x+.112,.203,z+.253,zincGrey);
    sheet(p,q,b,a);
    beam(p,a,.144,.324,zincGrey);
    beam(p.add(v(0,-.137,-.049)),a.add(v(0,-.137,-.049)),.065,.133,white);
    beam(p.add(v(0,-.03,.061)),q.add(v(0,-.03,.061)),.073,.139,lead);
    const u=v(s*.527,-.106,18.035);
    rod(u,u.add(v(0,-.117,-.346)),.04,brass,6);
    rod(u.add(v(0,-.118,-.313)),v(s*.72,-.108,17.821),.041,brass,6);
  }
  tri(v(-w,.007,t),v(w,.007,t),v(0,.007,18.988),roof);
  studyWindow(0,.013,16.366,18.045,1.08,true,t,roof,null,'dormer');
  for(const s of pair)panel(s<0?-w:.532,s<0?-.532:w,.007,z,t,roof);
  arch(0,-.094,17.534,.588,.091,.103,cove,17);
  rod(v(0,.038,18.871),v(0,.038,19.503),.042,finial,6,.013);
  rod(v(-.145,.038,19.321),v(.152,.038,19.321),.016,finial,6);
  rod(v(0,.038,19.441),v(0,.038,19.512),.043,brass,7,.019);
  B(-.074,-.198,18.172,.081,.031,18.831,white);
}
function corniceJoist(fine){
  B(-.08,-.223,-.381,.083,.105,.083,wood);
  B(-.097,-.264,-.148,.098,.127,.089,cove);
  if(fine){
    B(-.092,-.201,-.271,.094,.073,-.156,lead);
    B(-.116,-.323,-.048,.111,.14,.067,cap);
    beam(v(0,-.204,-.096),v(0,-.048,-.354),.077,.119,white);
  }
}
function westWindow(x,y){
  place(v(x,y),X,dormer);
}
function lowerMansard(){
  for(const [a,b,y] of [[-10.981,-8.91,0],[-5.359,-2.913,0],[2.947,5.45,0],
    [8.947,10.586,0],[10.67,13.849,-.91],[17.561,20.041,-.91]]){
    const d=y+2.106,z=19.718;
    const n=Math.max(3,Math.round((b-a)/.418));
    B(a,d-.281,z-.269,b,d+.092,z+.189,roof);
    B(a,d-.518,z+.083,b,d+.043,z+.187,zincGrey);
    for(let i=0;i<n;i++)fit(corniceJoist,v(748.72-a-(b-a)*(i+.5)/n,597.62-d+.221,z),Math.PI,1,1,55);
  }
  for(const x of [-10.01,-4.116,4.121,9.811])westWindow(x,.24);
  for(const x of [12.328,18.927])westWindow(x,-.706);
  for(const x of [-16.738,-14.166,-11.519,-8.979,-6.344,-3.941,4.231,6.829,9.413,12.554,15.195,17.884])
    place(v(x,x>10.6?17.422:16.477),X.scale(-1),dormer);
  for(const d of [1.276,3.655,5.872,8.13])place(v(-19.051,d),Y.scale(-1),dormer);
}
function firing(x,y,h){
  // Stepped chimney with recessed panels on both wide faces. Three flues
  // share a weather cap. The two sides of the ridge have distinct positions.
  B(x-.435,y-1.306,17.836,x+.438,y+1.306,h-.342,red);
  B(x-.518,y-1.383,21.971,x+.519,y+1.382,22.13,lead);
  for(const side of pair){
    const u=x+side*.431;
    for(const off of [-1.217,-.615,0,.615,1.217]){
      B(u-.087,y+off-.087,21.936,u+.086,y+off+.089,h-.401,terra);
      B(u-.112,y+off-.128,h-.986,u+.119,y+off+.133,h-.796,accent);
      B(u-.097,y+off-.103,h-.807,u+.108,y+off+.119,h-.662,brickwork);
    }
    for(const off of [-.924,-.309,.309,.924]){
      B(u-.016,y+off-.2,22.197,u+.016,y+off+.2,h-1.013,accent);
      B(u-.061,y+off-.211,h-1.059,u+.064,y+off+.207,h-.973,terra);
    }
    B(x-.241,y+side*1.309-.032,22.139,x+.248,y+side*1.309+.032,h-1.095,accent);
  }
  for(const [s,z,d,m] of [[.047,-.69,.152,terra],[.097,-.544,.117,accent],
    [.158,-.427,.163,red],[.131,-.262,.144,terra],[.182,-.142,.154,cap]]){
    B(x-.435-s,y-1.306-s,h+z,x+.438+s,y+1.306+s,h+z+d,m);
  }
  for(const offset of [-.893,0,.893])openPot(x,y+offset,h+.009,.189,.293,.381,brickwork,lead);
}
function belfry(){
  // The spire stands approximately over the ridge intersection, more
  // than six metres back from its location in the previous street model.
  place(v(-.082,7.106,3.14),X,()=>{
    for(const [z,h,r,t,m] of [[18.615,23.5,1.37,1.37,red],[23.45,23.79,1.65,1.58,lead],
      [23.79,28.16,1.52,.081,roof],[28.16,28.92,.07,.019,brass]])
      rod(v(0,1.07,z),v(0,1.07,h),r,m,8,t);
    spire();
    for(let j=0;j<8;j++){
      const p=v(Math.sin(j*Math.PI/4),Math.cos(j*Math.PI/4));
      rod(v(0,1.07,23.8).add(p.scale(1.52)),v(0,1.07,28.17),.041,zinc,5);
      const u=p.scale(1.277).add(v(0,1.07,20.541));
      rod(u,u.add(Z.scale(2.982)),.113,terra,8,.096);
      rod(u.add(Z.scale(2.477)),u.add(Z.scale(2.584)),.167,cap,7);
    }
    rod(v(0,1.07,28.826),v(0,1.07,29.369),.026,iron,6);
    rod(v(-.218,1.07,29.136),v(.227,1.07,29.136),.019,brass,6);
  });
}
export function mansard(){
  pitches();lowerMansard();
  cheek(-15.16,-3.281,4.296);cheek(-7.136,-.313,3.487);
  cheek(7.174,-.313,3.449);cheek(15.687,-1.111,3.643);
  place(v(-22.902,12.971),Y.scale(-1),()=>cheek(0,0,4.111));
  for(const [x,y,h] of [[-12.616,4.131,25.25],[-3.414,4.153,25.594],
    [10.486,4.112,25.618],[1.866,4.093,25.505],[-10.947,12.969,25.376],
    [-3.796,12.994,25.773],[1.208,12.932,25.672],[10.738,12.971,25.502]])firing(x,y,h);
  belfry();
  // The narrow roof access hatch and cap immediately west of the rear stacks.
  const a=v(-4.571,11.559,22.702);
  B(a.x-.526,a.y-.527,a.z-.733,a.x+.513,a.y+.548,a.z,lead);
  B(a.x-.479,a.y-.492,a.z-.012,a.x+.491,a.y+.516,a.z+.116,accent);
}
