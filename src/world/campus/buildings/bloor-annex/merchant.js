// Bloor's south side, Major to Brunswick. The photographs, tenant dates
// and uncertain roof profiles are distinguished in docs/bloor-merchant.md.
// Local station increases west, positive y goes into the building.
import {
  B,v,X,Y,Z,place,panel,quad,tri,rod,glazing,emitter,lead,zinc,ash,cream
} from '../bloor/detail.js';
import {colour,metal,ebony,bone,bar,disc,loop,frame,luminous,glass,jade,maple,walnut} from './shop-millwork.js';
import {typeLine as type} from './shop-type.js';
import {lamp,counter,register,card} from './shop-room.js';

const brick=colour(0x824a3e,.0215),weather=colour(0x67382e,.0215),mortar=colour(0x94675c,.0214),
  slate=colour(0x383838,.0215),blueGrey=colour(0x434141,.0215),black=colour(0x212124,.397),
  creamPaint=colour(0xe4e2d8,.328),faded=colour(0xb5b5aa,.316),aluminium=colour(0xa89d8f,.463),
  soffit=colour(0x252120,.0218),stucco=colour(0xab9b82,.0214),dark=colour(0x434145,.37922),
  rail=colour(0x63594f,.417),copper=colour(0x855937,.421),bark=colour(0x61473b,.0218),
  veneer=colour(0x382e29,.0218),creamTile=colour(0xab9f8d,.0213),steel=colour(0x5d5d5c,.41),
  ink=colour(0x145d45,.32),mica=colour(0xd2c8b7,.0219),paper=colour(0xe7e1d5,.0219),
  brassLabel=colour(0xccac6f,.387),doorPaint=colour(0x635f58,.361),shopGlass=glazing(-6);
function wall(a,b,z,t,m){
  if(b-a<.001||t-z<.001)return;
  B(a,0,z,b,.231,t,m);
  const seam=m===brick?mortar:blueGrey;
  for(let j=Math.ceil(z/.083);j*.083+.005<t;j++){
    const u=j*.083;
    panel(a,b,-.002,u,u+.004,seam);
    for(let i=Math.ceil((a+(j%2)*.11)/.22);;i++){
      const x=.22*i-(j%2)*.11;
      if(x+.011>=b)break;
      panel(x,x+.005,-.003,u+.004,Math.min(t,u+.082),seam);
      if(x+.215<b&&u+.082<=t&&(i*11+j*17)%23===1)
        panel(x+.006,x+.213,-.004,u+.006,u+.081,m===brick?weather:blueGrey);
    }
  }
}
function duct(x,y,z,h,r,m){
  bar(x,y,z,h-z,r,m,9);
  for(let t=z+.329;t<h-.098;t+=1.37){
    bar(x,y,t,.061,r+.012,metal,10);
    B(x-r-.024,y-r*.339,t+.012,x+r+.024,.043,t+.051,m);
  }
}
function shade(l,r,y,top,h,m){
  B(l,y,top-h,r,y+.042,top,m);
  for(let j=1;j*.052<h;j++)panel(l+.022,r-.019,y-.003,top-j*.052,top-j*.052+.008,faded);
  B(l-.018,y-.012,top-h-.034,r+.019,y+.055,top-h,rail);
  rod(v(r-.041,y+.025,top-.055),v(r-.041,y+.029,top-h-.274),.006,cream,4);
}
// Rooms behind both upper floors. Avoid a backplane immediately behind
// the bay, including its two oblique facets.
function apartment(w,z,h,side){
  B(.02,.133,z-.113,w-.021,4.711,z,veneer);
  B(.018,.147,h-.343,w-.031,4.716,h-.256,cream);
  B(.022,4.639,z,w-.022,4.79,h-.289,dark);
  for(const x of [.049,w-.155])B(x,.18,z,x+.095,4.689,h-.321,mica);
  B(side-.771,1.283,z+.723,side+.771,1.944,z+.792,walnut);
  for(const u of [side-.637,side+.637])for(const d of [1.388,1.808])B(u-.024,d-.029,z,u+.024,d+.029,z+.748,rail);
  B(side-.332,1.451,z+.903,side+.173,1.518,z+1.289,ebony);
  B(side-.109,1.465,z+.791,side-.062,1.495,z+.93,steel);
  B(side-.246,1.403,z+.792,side+.021,1.569,z+.813,metal);
  for(let i=0;i<3;i++)B(side+.338,1.44,z+.796+i*.046,side+.569,1.736,z+.834+i*.046,[paper,bark,jade][i]);
  const x=w-1.174;
  B(x-.173,3.441,z+.013,x+.716,3.867,z+1.734,bark);
  for(let i=0;i<4;i++){
    const s=z+.25+i*.349;
    B(x-.13,3.394,s,x+.669,3.507,s+.046,walnut);
    for(let j=0;j<9;j++){
      const a=x-.119+j*.085;
      B(a,3.411,s+.047,a+.077,3.537,s+.264+(i*j%3)*.041,[jade,cream,bark,steel,stucco][(i+j)%5]);
    }
  }
  B(1.389,2.151,h-.382,2.481,2.27,h-.315,steel);
  B(1.416,2.158,h-.403,2.449,2.266,h-.374,cream);
}
function bay461(w,z,h){
  const a=1.068,b=4.544,s=z+.519,t=h-.48;
  wall(0,a,z,h,brick);
  wall(b,w,z,h,brick);
  wall(a,b,z,s,brick);
  wall(a,b,t,h,brick);
  const path=[v(a,-.01),v(1.825,-.556),v(3.765,-.556),v(b,-.01)];
  const bottom=path.map(p=>p.add(Z.scale(s-.11))),top=path.map(p=>p.add(Z.scale(t+.078)));
  quad(bottom[3],bottom[2],bottom[1],bottom[0],soffit);
  quad(top[0],top[1],top[2],top[3],lead);
  const lid=path.map(p=>p.add(Z.scale(t-.044)));
  quad(lid[3],lid[2],lid[1],lid[0],faded);
  B(a,-.014,t-.056,b,.228,t+.012,creamPaint);
  for(let i=0;i<3;i++){
    const axis=path[i+1].sub(path[i]),d=axis.len(),n=i===1?2:1;
    place(path[i],axis.unit(),()=>{
      B(-.038,-.064,s-.112,d+.041,.119,s-.041,black);
      B(-.037,-.057,s-.045,d+.035,.107,s+.047,faded);
      B(-.042,-.073,s-.027,d+.039,.129,s+.014,creamPaint);
      B(-.052,-.083,t-.026,d+.057,.134,t+.094,faded);
      B(-.063,-.098,t+.059,d+.055,.137,t+.119,lead);
      for(let j=0;j<n;j++){
        const l=d*j/n,r=d*(j+1)/n;
        frame(l,r,-.052,s,t,.074,creamPaint,.155);
        frame(l+.071,r-.071,-.024,s+.067,t-.069,.024,faded,.084);
        panel(l+.087,r-.088,.053,s+.078,t-.074,glass);
        B(l+.042,-.064,s+.716,r-.041,.089,s+.785,creamPaint);
        B((l+r)/2-.023,-.036,s+.054,(l+r)/2+.024,.105,s+.761,creamPaint);
        B(l+.082,-.043,t-.432,r-.083,.106,t-.39,creamPaint);
        for(const u of [l+.157,r-.151])B(u-.026,-.062,s+.728,u+.03,-.041,s+.746,steel);
      }
    });
  }
  for(const p of path)bar(p.x,p.y,s-.076,t-s+.148,.071,creamPaint,8);
  // Interior sill, casing, fabric and the broad weathered board over the shop.
  const sill=path.map(p=>p.add(Z.scale(s+.018)));
  quad(sill[0],sill[1],sill[2],sill[3],maple);
  B(a-.04,-.017,s-.052,b+.038,.351,s+.018,maple);
  for(const [l,r,drop]of [[a,1.839,1.17],[1.867,3.759,.391],[3.789,b,.727]])shade(l,r,.257,t,drop,paper);
  B(.044,-.057,z-.048,w-.078,.149,s-.111,veneer);
  for(let j=0;j<6;j++){
    const x=.092+.909*j;
    for(let k=0;k<3;k++)panel(x,x+.849-k*.09,-.061,z+.051+.113*k,z+.062+.113*k,bark);
  }
  B(.017,-.039,h-.169,w-.035,.161,h-.06,weather);
  B(.004,-.083,h-.086,w-.011,.215,h+.022,metal);
  duct(w-.182,-.081,z,h-.012,.049,black);
  apartment(w,z,h,2.561);
}
function boxDoor(x,y,w,z,m){
  const a=x-w/2,b=x+w/2;
  for(const u of [a,b])B(u-.037,.019,.169,u+.036,y+.092,z,m);
  B(a,.027,z-.075,b,y+.088,z,m);
  B(a,-.066,.148,b,y+.134,.214,steel);
  B(a+.009,y-.073,.214,b-.009,y+.061,.238,aluminium);
  for(const u of [a+.119,b-.118])B(u-.016,y-.089,.222,u+.016,y-.049,.238,ash);
}
function plate(x,y,z,label,w){
  B(x-w/2,y,z-.069,x+w/2,y+.033,z+.076,creamPaint);
  type(label,x,y-.011,z,w-.061,.095,black,1,.014,ebony,0,.038);
}
function door461(){
  const d=.314;
  boxDoor(.766,d,.937,2.68,rail);
  B(.303,d,.213,1.227,d+.087,2.674,doorPaint);
  frame(.322,1.189,d-.042,.241,2.634,.032,steel);
  for(let k=0;k<6;k++){
    const x=.407+k*.123;
    panel(x,x+.006,d-.004,.306,2.527,lead);
  }
  plate(.755,d-.038,1.887,'461A',.348);
  B(.596,d-.052,1.092,.921,d+.026,1.163,aluminium);
  B(.607,d-.061,1.119,.91,d-.043,1.152,steel);
  for(const z of [1.117,1.363]){
    rod(v(1.121,d-.012,z),v(1.121,d-.098,z),.038,zinc,8);
    disc(1.121,d-.101,z,.022,metal,9);
  }
  const x=4.657,a=x-.5075,b=x+.5075,y=.29;
  boxDoor(x,y,1.015,2.754,creamPaint);
  B(a,y-.064,.243,b,y+.067,.841,faded);
  frame(a,b,y-.078,.262,2.519,.079,creamPaint,.125);
  B(a+.027,y-.061,.753,b-.029,y+.098,.865,creamPaint);
  B(a+.048,y-.074,1.486,b-.051,y+.072,1.539,creamPaint);
  panel(a+.036,b-.042,y,.77,2.495,shopGlass);
  B(a-.01,.028,2.494,b+.018,.359,2.77,creamPaint);
  type('461',x,.012,2.625,.321,.127,black,1,.023);
  B(x-.17,y-.086,.654,x+.162,y-.046,.724,steel);
  B(x-.158,y-.087,.693,x+.149,y-.036,.741,zinc);
  for(const z of [.973,1.286])rod(v(a+.097,y-.046,z),v(a+.097,y-.133,z),.017,steel,6);
  bar(a+.097,y-.142,.952,.362,.021,zinc,7);
}

// The current shop publishes a dark green ring and leaf. The position
// is inferred from the old storefront. Retain the translucent main pane.
function roundMark(x,z){
  const y=.138;
  loop(x,y,z,.491,.012,ink,34);
  loop(x,y,z,.418,.011,ink,34);
  const origin=v(x,y-.003,z-.106);
  for(const [angle,length,width]of [[0,.419,.058],[.739,.359,.048],[-.739,.359,.048],
    [1.466,.324,.042],[-1.466,.324,.042],[2.004,.177,.026],[-2.004,.177,.026]]){
    const u=v(Math.sin(angle),0,Math.cos(angle)),n=v(Math.cos(angle),0,-Math.sin(angle));
    const tip=origin.add(u.scale(length)),mid=origin.add(u.scale(length*.661));
    for(const dir of [-1,1]){
      const root=origin.add(n.scale(dir*.004));
      const outer=mid.add(n.scale(dir*width)),inner=mid.add(n.scale(dir*.012));
      if(dir>0)quad(root,outer,tip,inner,ink);
      else quad(root,inner,tip,outer,ink);
    }
  }
  loop(x,y-.009,z-.241,.039,.013,ink,12);
  rod(v(x,y-.01,z-.106),v(x,y-.009,z-.206),.013,ink,5);
  for(let i=0;i<24;i++){
    const c=i*Math.PI/12;
    disc(x+.451*Math.cos(c),y,z+.451*Math.sin(c),i%3===0?.013:.007,ink,5);
  }
}
function shop461(w,z,store){
  // Narrow upstairs leaf on the east, broad opacified glass, shop door on
  // the west, with its skinny side panel. The signboard follows the tenant
  // in the survey, not the defunct name in the 2022 facade photograph.
  const a=1.316,b=4.087,d=.065;
  B(.001,.003,.131,.297,.469,2.77,rail);
  B(1.237,.017,.129,a+.031,.481,2.771,steel);
  B(b-.043,.021,.128,4.163,.375,2.771,creamPaint);
  B(5.142,.002,.125,w,.442,2.786,creamPaint);
  B(5.207,-.011,.547,w-.117,.034,2.484,black);
  panel(5.257,w-.148,-.015,.591,2.447,shopGlass);
  door461();
  B(a,-.037,.152,b,.414,.551,rail);
  for(let x=a+.013;x<b-.041;x+=.095)
    B(x,-.058,.175,x+.087,.013,.531,doorPaint);
  B(a-.027,-.091,.503,b+.033,.439,.591,aluminium);
  B(a-.039,-.096,.571,b+.041,.449,.621,faded);
  frame(a,b,-.034,.613,2.742,.037,aluminium,.141);
  panel(a+.023,b-.023,d,.62,2.732,shopGlass);
  // A plain privacy backing is set off the glass. Keep the reveal visible
  // on all four sides and do not put merchandise in the public window.
  B(a+.059,.274,.654,b-.054,.298,2.679,mica);
  roundMark(2.701,1.594);
  for(let i=0;i<11;i++){
    const h=.761+.168*i;
    panel(a+.064,b-.061,.271,h,h+.013,stucco);
  }
  B(.011,-.009,2.736,w-.017,.453,z+.021,black);
  B(.188,-.136,2.769,w-.233,.11,3.751,ebony);
  frame(.185,w-.222,-.162,2.758,3.766,.039,metal,.087);
  const words=store.name.split(' ');
  type(words[0],w*.5,-.196,3.446,2.371,.303,luminous,3,.061,steel,0,.058);
  type(words.slice(1).join(' '),w*.5,-.197,3.052,2.934,.192,bone,1,.059,steel,0,.138);
  for(const x of [1.367,w-.374]){
    B(x-.087,-.148,2.683,x+.076,.037,2.772,creamPaint);
    rod(v(x,-.062,2.731),v(x,-.174,2.609),.047,creamPaint,8,.059);
    rod(v(x,-.169,2.619),v(x,-.196,2.585),.041,ebony,8);
  }
  B(.174,-.129,3.756,w-.204,.078,3.839,rail);
  B(.032,.067,.119,w-.038,5.89,.184,creamTile);
  B(.029,.118,2.769,w-.026,5.9,2.904,paper);
  B(1.238,.337,.178,1.319,5.929,2.797,stucco);
  B(w-.131,.259,.178,w-.039,5.888,2.797,paper);
  B(.011,5.794,.143,w-.01,5.911,2.798,dark);
  // Inferred joinery, seen through the door. Leave a continuous path.
  B(2.209,2.111,.182,2.305,4.179,2.671,veneer);
  for(let k=0;k<9;k++){
    const x=2.347+k*.171;
    B(x,2.112,.178,x+.041,2.217,2.769,jade);
  }
  counter(3.086,5.559,4.203,1.099,jade,maple,'panel');
  register(4.113,4.294,1.102);
  for(let i=0;i<3;i++)card(4.918+i*.174,4.313,1.101,.143,.181,paper,jade);
  for(let i=0;i<4;i++){
    const s=.458+.397*i;
    B(2.48,5.296,s,5.432,5.759,s+.061,maple);
    for(let j=0;j<12;j++){
      const x=2.587+.232*j;
      B(x,5.322,s+.062,x+.159,5.526,s+.183+(j%4)*.052,[jade,cream,brassLabel,steel][(j+3*i)%4]);
    }
  }
  for(const y of [1.286,3.899]){
    B(1.439,y,2.69,w-.243,y+.05,2.789,metal);
    for(const x of [2.187,3.319,4.623])lamp(x,y,2.725,.289,'spot',creamPaint);
  }
  emitter(v(4.636,1.214,2.447),3.996,3.439,0xffe1bb,2);
}

// The south-facing wall of 475 in the 2021 photograph has one row of
// windows below a deep unglazed parapet. The right hand segmental head is
// legible. The tree hides the top of the other two frames.
function head475(l,r,t,m){
  const c=(l+r)*.5,radius=(r-l)*.5,at=(j,d,s)=>v(c+radius*Math.cos(j*Math.PI/14)*s,d,t+.276*Math.sin(j*Math.PI/14)*s);
  for(let j=0;j<14;j++){
    const a=at(j,.062,1),b=at(j+1,.062,1);
    const u=at(j,.059,1.251),v1=at(j+1,.059,1.251);
    tri(v(c,.084,t),a,b,blueGrey);
    quad(a,b,at(j+1,-.074,1),at(j,-.074,1),metal);
    quad(at(j,-.074,1),at(j,-.077,1.251),at(j+1,-.077,1.251),at(j+1,-.074,1),m);
    quad(at(j,-.077,1.251),u,v1,at(j+1,-.077,1.251),m);
    const edge=j%2?blueGrey:slate;
    quad(at(j,-.076,1.03),at(j,-.077,1.058),at(j+1,-.077,1.058),at(j+1,-.076,1.03),edge);
    // Complete the spandrel above the arch, leaving a recessed lunette.
    const p=at(j,.002,1),q=at(j+1,.002,1);
    quad(p,v(p.x,.002,t+.383),v(q.x,.002,t+.383),q,m);
  }
}
function sash475(a,b,s,t,j){
  B(a-.044,-.089,s-.061,b+.043,.247,s+.009,steel);
  B(a-.061,-.107,s-.039,b+.053,.251,s+.007,faded);
  B(a,.023,s,a+.045,.245,t,metal);
  B(b-.044,.023,s,b,.245,t,metal);
  frame(a+.026,b-.025,.075,s,t,.055,creamPaint,.11);
  panel(a+.065,b-.067,.148,s+.034,t-.04,glass);
  B(a+.041,.045,s+.791,b-.038,.166,s+.854,creamPaint);
  B(a+.061,.078,s+.731,b-.056,.134,s+.754,steel);
  B(a+.036,.048,t-.098,b-.039,.161,t-.046,faded);
  if(j===2){
    for(let k=0;k<8;k++){
      const x=a+.091+k*(b-a-.151)/8;
      B(x,.274,s+.081,x+.083,.314,t-.109,k%2?paper:cream);
      B(x,.242,s+.09,x+.021,.286,t-.128,faded);
    }
  }else shade(a+.089,b-.087,.299,t-.038,j===0?.462:.785,j?stucco:cream);
}
function cooler(x,z){
  // A single projecting window unit is visible in both street views.
  B(x-.296,-.227,z,x+.293,.331,z+.413,faded);
  frame(x-.309,x+.312,-.271,z,z+.417,.025,creamPaint,.089);
  panel(x-.268,x+.264,-.252,z+.049,z+.371,steel);
  for(let j=0;j<8;j++){
    const s=z+.065+j*.039;
    B(x-.251,-.267,s,x+.25,-.23,s+.007,aluminium);
  }
  for(let j=0;j<10;j++)panel(x-.24+j*.052,x-.235+j*.052,-.269,z+.045,z+.367,rail);
  for(const u of [x-.229,x+.232])rod(v(u,-.168,z-.016),v(u,.061,z-.161),.016,metal,5);
}
function highPaint(){
  // Original, non-lettering colour fields on the high brick. The outlines
  // in the oblique BMV image do not resolve into a reliable inscription.
  const pigment=[colour(0x267797,.0214),colour(0x3d7094,.0214),colour(0x1a6085,.0214)];
  for(let i=0;i<6;i++){
    const x=1.586+i*.742,z=7.496+.094*Math.sin(i*2.851);
    const u=[.763,.892,.724,.964,.819,.733][i],s=i%2?-.233:.198;
    const points=[[x-.408+s,z+.61],[x-.173+s,z+u],[x+.253+s,z+u-.183],
      [x+.419,z+.048],[x+.176-s,z-.246],[x-.284-s,z-.094]];
    for(let k=0;k<6;k++){
      const p=points[k],q=points[(k+1)%6],a=v(p[0],-.017-i*.001,p[1]),b=v(q[0],-.017-i*.001,q[1]);
      tri(v(x,a.y,z+.314),b,a,pigment[i%3]);
      rod(v(p[0],-.032,p[1]),v(q[0],-.032,q[1]),.021,black,4);
    }
    rod(v(x-.176,-.037,z+.468),v(x+.185,-.037,z+.609),.012,faded,4);
    rod(v(x+.058,-.033,z+.152),v(x+.121,-.033,z-.326),.017,black,4,.003);
  }
}
function wall475(w,z,h){
  const s=z+.469,t=s+1.553,holes=[[1.646,2.567],[2.824,3.789],[4.071,4.957]];
  let end=0;
  for(const [j,[a,b]]of holes.entries()){
    wall(end,a,z,t+.383,slate);
    wall(a,b,z,s,slate);
    sash475(a,b,s,t,j);
    if(j===2)head475(a,b,t,slate);
    else wall(a,b,t,t+.383,slate);
    end=b;
  }
  wall(end,w,z,t+.383,slate);
  wall(0,w,t+.383,h,slate);
  B(.014,-.092,z-.021,w-.024,.101,z+.276,veneer);
  for(let j=0;j<3;j++)B(.019,-.112,z+j*.087,w-.039,.019,z+.082+j*.087,bark);
  for(let side=0;side<2;side++)for(let j=0;j<10;j++){
    const u=j%2?.308:.489,a=side?w-u:.014,s=z+.329+j*.444;
    B(a,-.044,s,side?w-.027:u,.084,s+.19,blueGrey);
    B(a,-.059,s+.171,side?w-.024:u,.064,s+.194,slate);
  }
  cooler(3.353,s+.031);
  B(.013,-.034,h-.169,w-.012,.133,h-.091,blueGrey);
  B(.003,-.085,h-.097,w-.006,.211,h+.027,stucco);
  B(.003,-.094,h+.015,w-.006,.226,h+.043,aluminium);
  highPaint();
  apartment(w,z,h,2.177);
  // Retain the vacant ground floor, including its existing pair of doors.
  // Evidence supports the fascia seams and the wall plate brackets, but
  // cannot establish lease state or the wording of any notice on 17 May.
  for(const x of [.265,1.57,2.762,5.951])for(const t of [2.952,3.717]){
    B(x-.03,-.13,t-.038,x+.032,-.081,t+.034,rail);
    disc(x,-.137,t,.012,zinc,7);
  }
  for(const x of [2.912,4.479,w-.233])B(x,-.087,.454,x+.039,.113,2.484,rail);
  B(2.901,-.078,1.077,w-.168,.119,1.116,rail);
  B(2.919,.229,2.441,w-.206,.271,2.474,steel);
  for(const x of [3.199,4.139,5.338,6.181])bar(x,.244,2.461,.326,.006,lead,5);
}
export function merchant(no,w,z,h,store){
  if(no===461){
    bay461(w,z,h);
    shop461(w,z,store);
  }else if(no===475)wall475(w,z,h);
}
