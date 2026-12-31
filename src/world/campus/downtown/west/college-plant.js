// 100 McCaul, roof of the teaching wing beneath and north of Sharp.
// X is north, Y west, in the same axes as college.js. X / Y of every
// mechanical cluster refer to MP2692 single-return components. The 2025
// ortho gives the visible fan positions, folded supply ducts and walkways.
// New RTU covers announced after the survey have yet to be verified.
import {ShapeUtils,Vector2} from 'three';
import {M,Y,Z,B,v,tau,rod,rodZ,quad,tri,beam,tube,swept,rect,
  place,flasher,mix,rim,frame,div} from './craft.js';

const sheet=new M(0xbec2be,.458),light=new M(0xe6e3da,.426),
  rib=new M(0x999fa2,.529),grey=new M(0x878e8f,.414),
  white=new M(0xd7d8d4,.481),weathered=new M(0xb4b8af,.463),
  galvanized=new M(0xa0a7ad,.493),flange=new M(0x8b8d89,.463),
  charcoal=new M(0x47494d,.382),flashing=new M(0x666c6f,.413),
  base=new M(0x9a9188,.0213),
  tar=new M(0x514e4d,.0213),brick=new M(0x885041,.0215),
  glass=new M(0x879ea5,-7),glazed=new M(0xc2d3ce,-6),
  darkSteel=new M(0x2d3235,.387),shade=new M(0x516269,.37921),
  grid=new M(0x686e73,.439),grate=new M(0x949d99,.456),
  membrane=new M(0xaba39c,.0213),mortar=new M(0x696b69,.0213),
  cast=new M(0x4d4138,.454);

const floor=13.469,southFloor=13.761;
const ground=x=>x<46.36?southFloor:floor;
function lantern(x,y,t,high){
  // Five glazed ridges at 2.99 m centres. The returns have no single
  // plane across the whole width. A cap, two pitches and a low folded
  // skirt follow the heightened middle and the two edge shoulders.
  const w=1.274,z=14.431,half=.202,h=high-.107;
  B(x-w,y,z-.104,x+w,t,z+.157,galvanized);
  B(x-w+.087,y+.082,z+.137,x+w-.083,t-.093,z+.179,shade);
  for(let u of [x-w,x+w]){
    B(u-.074,y-.038,z+.112,u+.076,t+.038,z+.221,white);
    B(u-.039,y-.053,z+.216,u+.038,t+.042,z+.258,flashing);
  }
  for(let l of [y,t]){
    for(let side of [-1,1]){
      const a=v(x+side*w,l,z+.159),b=v(x+side*half,l,h),c=v(x,l,z+.159),d=v(x,l,high);
      const front=(l===y)===(side<0);
      if(front){tri(a,c,b,sheet);tri(b,c,d,white);}
      else{tri(a,b,c,sheet);tri(c,b,d,white);}
      beam(a,b,.099,.117,white,Y);
      beam(b,d,.117,.128,white,Y);
    }
  }
  // 17 visible pressure caps in the 2025 ortho, 16 spans at 0.739 m.
  const n=16;
  for(let side of [-1,1]){
    const point=(l,s)=>v(x+side*(w+(half-w)*s),l,z+.207+(h-z-.207)*s);
    for(let j=0;j<n;j++){
      const a=div(j,n,y,t),b=div(j+1,n,y,t);
      const p=point(a,0),q=point(a,1),r=point(b,1),u=point(b,0);
      if(side<0)quad(p,q,r,u,glazed);else quad(p,u,r,q,glass);
      beam(p,q,.053,.054,white,Y);
      if(j===n-1)beam(u,r,.062,.064,white,Y);
      if(j%3===1){
        const l=point(a,.48).sub(Z.scale(.061)),k=point(a,0).sub(Z.scale(.02));
        beam(k,l,.111,.103,grey,Y);
      }
    }
    const p=point(y,1),q=point(t,1),a=v(x,y,high),b=v(x,t,high);
    if(side<0)quad(p,a,b,q,white);else quad(p,q,b,a,white);
    beam(p,q,.072,.072,sheet,Z);
    beam(point(y,0),point(t,0),.084,.089,rib,Z);
  }
  B(x-.073,y-.052,high-.043,x+.074,t+.042,high+.041,light);
}

function bellmouth(x,y,h,r){
  rodZ(x,y,h-.026,h+.086,r+.034,flange,16);
  rodZ(x,y,h+.078,h+.091,r,darkSteel,16);
  rodZ(x,y,h+.084,h+.151,r*.186,galvanized,8);
  for(let i=0;i<6;i++){
    const a=i*tau/6,c=v(x,y,h+.103);
    const at=(t,f)=>c.add(v(r*f*Math.cos(t+a),r*f*Math.sin(t+a),.012*Math.sin(3*t)));
    quad(at(.041,.112),at(.15,.84),at(.614,.862),at(.48,.139),rib);
  }
  for(let j=-3;j<=3;j++){
    const a=.254*j,b=Math.sqrt(1-a*a);
    B(x+a*r-.008,y-r*b,h+.154,x+a*r+.008,y+r*b,h+.168,grate);
  }
  for(let j=0;j<16;j++){
    const a=tau*j/16,b=tau*(j+1)/16;
    beam(v(x+r*Math.cos(a),y+r*Math.sin(a),h+.164),v(x+r*Math.cos(b),y+r*Math.sin(b),h+.164),.019,.021,grid,Z);
  }
}

function cabinet(a,b,u,t,h,vents=[],paint=sheet,foot=ground(a)){
  const l=u-a,d=t-b;
  B(a+.034,b+.037,foot-.049,u-.031,t-.039,foot+.152,tar);
  for(let x of [a+.167,u-.174]){
    B(x-.068,b-.048,foot+.128,x+.074,t+.062,foot+.282,flashing);
    B(x-.116,b-.064,foot+.263,x+.115,t+.083,foot+.307,rib);
  }
  B(a,b,foot+.286,u,t,h-.093,paint);
  B(a-.067,b-.066,h-.117,u+.066,t+.072,h,light);
  for(let [x,y,j,k]of [[a,b,u,b],[u,b,u,t],[u,t,a,t],[a,t,a,b]]){
    const width=Math.hypot(j-x,k-y),n=Math.ceil(width/1.366);
    place(v(x,y),v((j-x)/width,(k-y)/width),()=>{
      B(0,-.036,foot+.311,width,.05,foot+.382,flange);
      for(let m=0;m<n;m++){
        const p=div(m,n,0,width),q=div(m+1,n,0,width);
        B(p-.012,-.021,foot+.341,p+.017,.037,h-.099,rib);
        if(width>2.341&&h-foot>1.631&&m%4===1){
          B(p+.107,-.033,foot+.584,q-.106,.029,h-.271,charcoal);
          for(let z=foot+.625;z<h-.337;z+=.103)
            B(p+.128,-.088,z,q-.131,-.031,z+.046,flange);
        }else if(h-foot>1.318&&m%3===0){
          const a=p+.071,b=q-.079;
          frame(a,b,-.031,foot+.419,h-.176,.032,.051,galvanized);
          for(let z of [foot+.613,h-.468])B(b-.097,-.071,z,b-.049,-.026,z+.081,darkSteel);
        }
      }
    });
  }
  if(d>3.5){
    for(let y=b+1.271;y<t-.22;y+=1.271)B(a-.063,y-.008,h-.001,u+.064,y+.011,h+.014,weathered);
  }else if(l>3.5){
    for(let x=a+.912;x<u-.21;x+=.912)B(x-.008,b-.056,h-.001,x+.01,t+.063,h+.017,weathered);
  }
  for(let [x,y,r]of vents)bellmouth(x,y,h,r);
}

// The supply ducts are routed as a single closed section through each
// turn. Round bends, intermediate hangers and folded seams all follow
// the same horizontal route. Elevations refer to the measured top.
function run(route,top,w,h,paint=white,from=ground(route[0][0])){
  const at=([x,y])=>v(x,y,top-h/2);
  const pts=route.map(at),curve=[pts[0]];
  for(let j=1;j<pts.length-1;j++){
    const p=pts[j],u=pts[j-1].sub(p),t=pts[j+1].sub(p);
    const r=Math.min(u.len()*.376,t.len()*.427,w*.921);
    const a=p.add(u.unit().scale(r)),b=p.add(t.unit().scale(r));
    for(let k=0;k<7;k++){
      const f=k/6;
      curve.push(mix(mix(a,p,f),mix(p,b,f),f));
    }
  }
  curve.push(pts[pts.length-1]);
  swept(curve,h,w,paint,Z);
  let spacing=.821;
  for(let i=1;i<curve.length;i++){
    const p=curve[i-1],s=curve[i].sub(p),l=s.len(),d=s.unit(),r=Z.cross(d);
    while(spacing<l){
      const c=p.add(d.scale(spacing));
      beam(c.sub(d.scale(.018)),c.add(d.scale(.018)),h+.029,w+.047,flange,Z);
      if(top-h-from>.053)for(let a of [-1,1]){
        const q=c.add(r.scale(w*.409*a));
        rodZ(q.x,q.y,from-.006,top-h+.083,.032,flashing,5);
        B(q.x-.109,q.y-.11,from-.027,q.x+.11,q.y+.108,from+.051,tar);
      }
      spacing+=1.779;
    }
    spacing-=l;
  }
}
function rimPipe(p,top,w){
  const line=p.map(([x,y])=>v(x,y,top-w));
  tube(line,w,galvanized,8);
  for(let [x,y]of p){
    if(top-w>floor+.093)rodZ(x,y,floor-.032,top-w,.051,rib,6);
  }
}
function skylights(){
  B(64.009,15.061,floor-.019,81.116,30.452,14.427,base);
  rim(rect(64.036,15.094,81.06,30.418),14.409,14.539,.137,tar);
  B(64.371,15.302,14.41,80.817,30.247,14.456,membrane);
  for(let x of [66.269,69.22,72.251,75.222,78.229])
    lantern(x,16.532,28.356,16.057);
  // Narrow service aisles between the lantern bases.
  for(let x of [64.692,67.743,70.735,73.747,76.724,79.858]){
    B(x-.111,16.322,14.446,x+.112,28.618,14.509,flange);
    for(let k=0;k<7;k++)B(x-.143,16.367+k*1.943,14.493,x+.131,16.393+k*1.943,14.547,rib);
  }
}

// Side profiles for the elbows returning through the north roof.
// Every upper profile follows the 20 cm sections in the LiDAR clip.
// The side panels close into a separate flashed curb. Internal bends
// below that curb cannot be observed from above and are omitted.
function turnDown(y,w,tops,xInside,clearance){
  const [x0]=tops[0],last=tops[tops.length-1][0];
  const outline=[...tops,[last,-.026],[xInside,-.026],
    [xInside,.68*clearance],[xInside-.074,.91*clearance],
    [xInside-.19,clearance],[x0,clearance]];
  const front=outline.map(([x,z])=>v(x,y-w*.5,floor+z));
  const rear=front.map(p=>p.add(Y.scale(w)));
  const indices=ShapeUtils.triangulateShape(outline.map(([a,b])=>new Vector2(a,b)),[]);
  for(let [a,b,c]of indices){
    tri(front[a],front[b],front[c],white);
    tri(rear[c],rear[b],rear[a],white);
  }
  for(let i=1;i<front.length;i++){
    const a=front[i-1],b=front[i],c=rear[i],d=rear[i-1];
    quad(a,b,c,d,white);
    if(i<tops.length-1&&i%2===1)beam(b,c,.023,.031,sheet,Z);
  }
  const a=y-w*.5,b=y+w*.5;
  B(xInside-.137,a-.121,floor-.016,last+.096,b+.122,floor+.081,tar);
  B(xInside-.053,a-.046,floor+.073,last+.041,b+.043,floor+.218,flange);
  B(xInside-.082,a-.075,floor+.187,last+.063,b+.074,floor+.236,light);
}
function northPlant(){
  // McCaul side. The white cabinet with three rows of fans sits apart
  // from the long unit. A much lower supply line turns towards the street.
  cabinet(64.8,4.1,68.67,13.02,17.46,[
    [65.29,12.44,.304],[66.215,12.45,.305],[67.164,12.451,.305],[68.162,12.455,.304]],weathered);
  cabinet(73.84,5.93,79.13,9.1,17.36,[],white);
  for(let x=74.191;x<78.95;x+=.163)
    B(x,6.155,17.351,x+.066,8.859,17.417,sheet);
  const fans=[];
  for(let x of [77.21,78.26,79.28])for(let y of [10.814,11.667,12.439])
    fans.push([x,y,.297]);
  cabinet(76.75,10.4,79.76,12.85,16.20,fans);
  run([[68.593,4.911],[78.117,4.911],[78.117,6.221]],14.703,1.223,.743);
  run([[70.02,4.941],[70.02,6.97],[74.309,6.97]],14.652,.983,.636);
  run([[68.527,12.479],[71.725,12.479]],15.147,1.33,1.112);
  run([[71.447,12.51],[71.447,14.431],[74.956,14.431],[74.956,10.694],[76.899,10.694]],
    14.781,.894,.665,sheet);
  run([[76.944,8.807],[76.944,9.678],[80.016,9.678],[80.016,10.032],[81.825,10.032]],
    14.466,.572,.374,sheet);
  for(let dy of [0,.29])rimPipe([[69.381,4.081],[69.381,2.372+dy],
    [71.733,2.372+dy],[73.064,3.372+dy],[80.18,3.372+dy],[80.26,2.407+dy],
    [86.699,2.407+dy],[86.71,4.735]],14.215+dy*.676,.107);
  cabinet(81.84,7.62,84.96,14.07,16.043,
    [[82.439,8.337,.351],[83.402,8.337,.349],[84.348,8.344,.352]],white);
  for(let [i,y]of [9.91,11.367].entries()){
    const h=i?1.088:1.124;
    run([[84.638,y],[87.465,y]],floor+h,1.186,.736);
    turnDown(y,1.186,[[87.46,h],[88.08,h],[88.29,i?.989:1.081],
      [88.407,i?.84:.748],[88.516,i?.567:.294],[88.572,.221]],87.861,h-.736);
  }
  for(let y of [10.522,11.749,12.915])B(82.55,y,16.038,84.33,y+.116,16.146,rib);
  run([[82.356,4.42],[90.173,4.42],[93.825,4.42],[93.825,9.777],[95.142,9.777]],
    floor+1.682,1.193,.918);
  turnDown(9.777,1.193,[[95.136,1.682],[95.566,1.697],[95.97,1.631],
    [96.173,1.308],[96.284,.89],[96.372,.324],[96.394,.24]],95.583,.764);
  cabinet(82.516,3.439,85.67,5.206,15.198,[],light);

  // North wing, away from the street. Three separate laterals, each
  // at its surveyed elevation, wrap around the clerestory block.
  cabinet(81.57,20.15,85.43,30.23,17.512,[],white);
  run([[83.454,29.806],[83.454,35.225],[86.831,35.225]],floor+2.582,1.883,1.544);
  turnDown(35.225,1.883,[[86.824,2.582],[87.137,2.576],[87.31,2.491],
    [87.622,2.181],[87.874,1.868],[88.081,1.822],[88.84,1.826],
    [89.063,1.229],[89.251,.751],[89.397,.237]],88.181,1.038);
  run([[83.891,32.332],[87.957,32.332]],floor+1.806,1.687,1.162,sheet);
  run([[83.862,32.617],[83.862,34.64]],floor+1.807,1.687,1.164,sheet);
  turnDown(32.332,1.687,[[87.95,1.806],[88.698,1.811],[88.99,1.794],
    [89.161,1.557],[89.268,.876],[89.304,.241]],88.341,.644);
  run([[86.74,32.39],[86.74,27.692]],14.638,.711,.503,weathered);
  cabinet(82.106,18.959,84.388,20.255,16.182);
  cabinet(87.17,15.05,89.41,18.99,15.79,[[88.816,15.848,.344],[88.816,17.042,.346]]);
  for(let y of [16.175,17.502])run([[81.003,y],[85.223,y],[86.439,y-.335],[87.427,y-.335]],
    14.94,1.017,.773,white);
  run([[81.865,24.712],[81.228,24.712],[81.228,14.889],[81.937,14.889]],
    14.704,.379,.482,weathered);
  for(let f of [0,.534])run([[94.196,14.572+f],[95.576,14.572+f],
    [96.206,14.267+f],[99.97-f,14.267+f],[99.97-f,26.834+f],[102.057,26.834+f]],
    14.672,.417,.381,white);
  for(let x of [94.062,94.826])flasher(x,14.732,floor,14.991,.102,rib);
  rimPipe([[94.284,12.427],[98.171,12.427]],14.297,.121);
  B(90.321,21.18,floor-.031,92.038,24.543,14.013,flashing);
  B(90.422,21.27,14.001,91.944,24.414,14.125,shade);
  for(let x of [90.396,91.167,91.975])B(x-.039,21.202,14.103,x+.036,24.465,14.167,sheet);
  for(let j=0;j<5;j++){
    let y=21.247+j*.79;
    B(90.339,y-.039,14.117,92.031,y+.038,14.168,sheet);
  }
  // The west equipment bank sits on an open steel service platform.
  for(let y of [30.71,34.887,36.071]){
    B(65.128,y-.076,14.002,80.637,y+.076,14.16,flange);
    for(let j=0;j<7;j++){
      const x=65.298+j*2.508;
      B(x-.069,y-.069,floor-.024,x+.069,y+.069,14.032,galvanized);
    }
  }
  for(let j=0;j<20;j++){
    const x=65.087+j*.777;
    B(x,30.537,14.141,x+.75,36.211,14.225,grate);
    B(x+.021,30.712,14.219,x+.731,31.109,14.231,flange);
    for(let y of [30.61,36.12])if(j%2===0||j===19)
      rodZ(x+.059,y,14.18,15.304,.03,rib,6);
  }
  for(let y of [30.61,36.12])for(let z of [14.757,15.277])
    rod(v(65.13,y,z),v(80.047,y,z),.03,rib,6);
  cabinet(66.8,31.42,78.99,34.36,17.04,
    [[67.83,33.41,.359],[68.93,33.41,.36],[67.83,31.99,.342],[68.93,31.99,.343]],white,14.217);
  cabinet(65.244,34.695,68.183,35.875,15.071,[],sheet,14.216);
  for(let i=0;i<3;i++)rimPipe([[84.103,35.783-i*.234],[84.103,36.113-i*.219],
    [83.733,36.256-i*.224],[80.238,36.256-i*.224],[80.238,32.947-i*.31],
    [79.015,32.947-i*.31]],15.123-i*.218,.082);
}

function serviceSpine(){
  // Exposed between the Sharp tabletop and the roof lights.
  cabinet(53.72,32.52,61.75,36.66,16.36,[],brick);
  B(54.196,32.526,16.348,61.35,36.585,16.384,mortar);
  for(let x of [55.547,58.83])flasher(x,33.479,16.364,16.942,.134,cast);
  cabinet(57.916,4.138,64.21,10.22,17.155,[],grey);
  cabinet(54.38,7.847,57.901,10.257,17.137,[],grey);
  cabinet(59.11,10.191,60.72,17.207,15.402,[],sheet);
  run([[62.709,10.013],[62.709,11.188],[63.742,11.188]],15.224,1.122,.871);
  run([[60.508,15.601],[64.397,15.601]],14.865,1.039,.794);
  run([[60.538,17.052],[63.484,17.052],[63.484,28.217],[63.482,29.738]],15.328,1.226,1.074);
  B(52.196,38.31,floor-.084,53.317,39.163,15.672,flange);
  for(let f of [0,.534])B(101.783,26.581+f,floor-.082,102.099,27.085+f,14.645,sheet);
  run([[52.76,39.098],[52.76,23.302],[57.731,18.402],[57.73,16.537],[57.538,14.773],[55.54,14.773]],
    15.721,.975,.886);
  run([[53.711,12.236],[53.711,19.811]],14.669,1.135,.711,sheet);
  run([[54.127,19.597],[55.493,19.597]],14.666,.56,.53,sheet);
  for(let y of [22.637,21.87,20.893])flasher(61.623,y,floor,14.621,.156,galvanized);
  for(let [x,y,u,t,h]of [[57.5,24.06,59.11,26.37,14.524],
      [60.1,24,61.32,26.52,14.532],[55.67,24.18,56.69,26.08,14.541],
      [55.73,27.73,56.83,29.67,14.61],[60.117,27.73,62.076,29.78,14.63]]){
    const c=(x+u)*.5;
    const fans=(u-x)>1.79?[[x+.478,y+.539,.333],[x+.478,t-.54,.331],[u-.49,y+.54,.333],[u-.49,t-.531,.338]]:
      [[c,y+.503,.342],[c,t-.523,.345]];
    cabinet(x,y,u,t,h,fans,grey);
  }
  for(let j=0;j<3;j++){
    let dy=j*.249;
    rimPipe([[61.354,22.927+dy],[61.817+dy,23.613+dy],[61.817+dy,27.625],
      [62.313+dy,28.921],[62.41+dy,30.352+dy],[62.783+dy,31.127+dy],[66.946,31.127+dy]],
      15.138+j*.095,.077);
    rimPipe([[61.33,31.744+dy],[63.711+dy,31.744+dy],[63.711+dy,37.367]],
      14.992-j*.121,.074);
  }
}

function southPlant(){
  // Only the exposed strip behind the Sharp legs has reliable height
  // returns. Stop each duct where its route is hidden by upper floors.
  run([[9.092,38.719],[10.567,38.719],[10.567,27.697],[14.334,27.697]],
    15.344,.817,.893,sheet);
  cabinet(9.757,30.108,11.343,34.947,15.706,[],white);
  cabinet(12.165,25.712,14.408,32.155,15.275,[],sheet);
  run([[10.953,30.676],[12.39,30.676]],15.297,.877,.621);
  cabinet(15.876,25.056,20.491,32.29,15.531,[],weathered);
  run([[17.283,32.076],[17.283,33.016],[20.465,33.016],[20.465,31.816]],
    16.357,.748,.813);
  // Lower separate equipment above the west loading doors.
  cabinet(17.854,34.653,23.793,37.425,15.275,[],white);
  for(let x of [15.872,16.756,24.389])
    cabinet(x,35.699,x+.754,36.984,14.983,[],sheet);
  run([[13.287,35.162],[13.287,37.267],[18.204,37.267]],14.697,.536,.489,white);
  cabinet(34.49,25.45,36.96,29.42,15.77,[],grey);
  B(46.291,32.562,floor-.039,48.934,36.284,southFloor,tar);
  cabinet(45.68,32.55,48.98,36.29,15.28,[],sheet);
  cabinet(48.53,24.31,50.16,27.8,15.68,[],sheet);
  run([[35.689,25.689],[35.689,24.562]],15.318,.886,.726);
  rimPipe([[24.286,36.123],[24.286,36.881],[36.962,36.881],[36.962,35.647],[46.177,35.647]],14.203,.081);
}

export function collegePlant(){
  skylights();
  northPlant();
  serviceSpine();
  southPlant();
}
