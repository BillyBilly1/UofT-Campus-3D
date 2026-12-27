// 2 Surrey Place (1925). City heritage report it028, pp.2–3, 6–7, the
// measured T139118–125 cruciform and the May 17 walk at 1056–1072 s.
// No openings on internal junctions between the wings.
import {
  M, B, group, v, Z, segment, rectangle, plate, faces, reveal, rod, quad, tri,
  letters, charcoal, metal, aluminium, light, bronze, ash, lamp, zinc, brass,
} from '../../park-east/common.js';
import { arch, opening, intrados, trim, infill, mould } from './arches.js';
import { block } from '../../../../../engine/geometry/context.js';

const brick=new M(0x997150,.0215), russet=new M(0x77543b,.0215),
  recess=new M(0x563b2c,.0215), limestone=new M(0xd8c6ac,.0216),
  sandstone=new M(0xbda485,.0216),drip=new M(0x82654a,.0216),
  mortar=new M(0x8c755f,.0216),ivory=new M(0xd7cebe,.0218),
  slate=new M(0x354241,.419),copper=new M(0x438473,.42),
  lower=new M(0x866347,.0215),shade=new M(0x352d26,.29),
  pane=new M(0x62757c,-7),awning=new M(0x303036,.0218),
  membrane=new M(0xd2cdc3,.0214),flashing=new M(0x969088,.49);
const terrace=12.544,central=17.18;
const ground=[.081,3.066,.842,2.62],
  second=[3.066,6.392,3.667,5.379],
  third=[6.392,9.559,6.916,8.794],
  fourth=[9.559,12.544,10.173,11.656],
  staff=[12.544,central,13.396,14.638];
const four=[ground,second,third,fourth],five=[...four,staff];
function stoneKey(f,x,z,r,h,d,front,m) {
  const a=f.at(x-r*.624,z,front),b=f.at(x+r*.624,z,front);
  const c=f.at(x+r,z+h,front),t=f.at(x-r,z+h,front);
  quad(b,a,t,c,m);
  quad(c,t,f.at(x-r,z+h,d),f.at(x+r,z+h,d),m);
  quad(b,c,f.at(x+r,z+h,d),f.at(x+r*.624,z,d),m);
  quad(t,a,f.at(x-r*.624,z,d),f.at(x-r,z+h,d),m);
}
function rustication(f,l,r,base,h) {
  if(r-l<.005)return;
  f.panel(l,r,base,h,0,lower);
  for(let z=.266;z<h-.014;z+=.337) {
    if(z<base)continue;
    f.panel(l,r,z,z+.031,.009,recess);
    f.panel(l,r,z+.028,z+.049,.011,drip);
  }
}
function lights(f,x,r,z,h,level,arched) {
  reveal(f,x-r,x+r,z,h,{
    plane:-.201,frame:ivory,depth:1.396,glass:pane,blind:false,
    transom:.535,sill:false,tint:level<2?0x413e38:0x32352d,
  });
  // Thicker meeting rail, with two timber sashes and subdivided lights.
  for(const dx of [-.489,0,.489])f.panel(x+dx*r-.014,x+dx*r+.014,z,h,-.164,ivory);
  for(const t of [.173,.351,.689,.844])f.panel(x-r,x+r,z+t*(h-z),z+t*(h-z)+.025,-.162,ivory);
  f.ledge(x-r-.074,x+r+.074,z-.131,z-.038,-.232,.106,sandstone);
  f.ledge(x-r-.072,x+r+.073,z-.044,z+.016,-.216,.128,limestone);
  if(level>0&&level<4) {
    const station=f.at(x,z);
    // Venetian slats are visible on the ward elevations facing Surrey.
    if((station.x>1130.7&&f.n.x>.95)||(station.y< -308.3&&station.x>1132.81)) {
      const bottom=h-(h-z)*(level===3?.64:.32);
      f.panel(x-r+.049,x+r-.051,bottom,h-.038,-.344,new M(0xb1aa99,.0218));
      f.ledge(x-r+.055,x+r-.052,bottom,bottom+.023,-.388,-.308,ivory);
      for(let t=bottom+.093;t<h-.07;t+=.142)f.panel(x-r+.053,x+r-.05,t,t+.015,-.329,drip);
    }
  }
  if(arched) {
    const p=arch(x,h,r,r,5);
    infill(f,p,h,-.972,shade);
    infill(f,p,h,-.195,pane);
    f.panel(x-r,x+r,h-.026,h+.043,-.151,ivory);
    for(const t of [-.47,0,.47])f.panel(x+r*t-.015,x+r*t+.015,h,h+r*Math.sqrt(1-t*t),-.149,ivory);
    trim(f,arch(x,h,r-.051,r-.051,5),p,-.153,ivory);
    const q=arch(x,h,r+.163,r+.163,5);
    trim(f,p,q,.054,russet);
    intrados(f,p,.054,-.197,russet);
    stoneKey(f,x,h+r-.009,.133,.268,.027,.104,limestone);
  } else if(level===1) {
    // The second-floor heads look arched at street level. The opening is
    // square, and the blind arch above it is filled with sandstone.
    const p=arch(x,h+.036,r,r,6),q=arch(x,h+.036,r+.159,r+.159,6);
    infill(f,p,h+.036,.024,sandstone);
    trim(f,p,q,.077,russet);
    intrados(f,p,.077,.021,drip);
    for(let j=2;j<12;j+=2)f.line(...p[j],...q[j],.082,-.014,recess);
    for(const t of [x-r,x+r])f.ledge(t-.113,t+.114,h-.044,h+.064,-.083,.102,limestone);
    stoneKey(f,x,h+r+.03,.116,.256,.022,.121,limestone);
  } else {
    f.ledge(x-r-.064,x+r+.064,h-.017,h+.118,-.214,.061,russet);
    f.panel(x-r-.048,x+r+.049,h+.119,h+.174,.027,brick);
    if(level>0)stoneKey(f,x,h+.128,.11,.262,-.018,.075,limestone);
    if(level===3) {
      f.panel(x-r,x+r,z-.344,z-.14,.017,lower);
      f.panel(x-r-.022,x+r+.023,z-.375,z-.34,.049,drip);
    }
  }
}
function service(f,x,r,h) {
  reveal(f,x-r,x+r,.171,h,{frame:slate,depth:1.38,plane:-.236,transom:.856,blind:false,sill:false});
  f.ledge(x-r+.029,x+r-.029,.154,h-.357,-.311,-.196,slate);
  f.ledge(x-r+.121,x+r-.117,.391,1.114,-.205,-.175,metal);
  f.panel(x-r+.11,x+r-.109,1.23,h-.541,-.137,pane);
  f.ledge(x+r-.162,x+r-.105,.968,1.241,-.198,-.092,aluminium);
  f.ledge(x-r-.137,x+r+.129,h+.04,h+.189,-.094,.206,sandstone);
  f.ledge(x-r-.162,x+r+.14,h+.187,h+.256,-.031,.241,drip);
  f.ledge(x-.168,x+.168,h-.119,h-.061,-.045,.133,lamp);
}
// Separate bay schedules from the survey. A blocked panel at the end of
// either long elevation remains brick except at the top storey.
function elevation(a,b,centres,levels,options={}) {
  const f=segment(a,b),w=f.width;
  for(let i=0;i<levels.length;i++) {
    const [z,h,lo,hi]=levels[i];
    if(i===0&&options.entrance) {
      f.panel(0,w,z,h,0,lower);
      continue;
    }
    let prev=0;
    const bays=options.rows?.[i]??centres;
    const width=options.r??.455;
    const wall=(l,r,bot,top)=>{
      if(!i)rustication(f,l,r,bot,top);
      else f.panel(l,r,bot,top,0,brick);
    };
    for(const p of bays) {
      const [x,r,kind]=Array.isArray(p)?p:[p,width,null];
      const d=kind==='door',archHead=i===4;
      wall(prev,x-r,z,h);
      if(d&&i===0) {
        f.panel(x-r,x+r,hi,h,0,lower);
        service(f,x,r,hi);
      } else {
        wall(x-r,x+r,z,lo);
        if(archHead)opening(f,arch(x,hi,r,r,5),lo,h,-1.212,brick,russet);
        else wall(x-r,x+r,hi,h);
        lights(f,x,r,lo,hi,i,archHead);
      }
      prev=x+r;
    }
    wall(prev,w,z,h);
  }
  if(options.panel!=null) {
    const x=options.panel;
    for(const dx of [-.84,.841])f.ledge(x+dx-.063,x+dx+.061,3.261,9.35,-.059,.078,russet);
    for(const h of [3.218,9.317])f.ledge(x-.911,x+.913,h,h+.126,-.062,.082,russet);
    for(let j=0;j<3;j++)f.ledge(x-.661+.43*j,x-.541+.43*j,3.693,8.872,-.012,.043,brick);
  }
  for (const [lo,hi,d,m] of [[.067,.328,.083,drip],[2.944,3.015,.132,sandstone],[3.01,3.158,.17,drip],[3.158,3.236,.116,lower]])
    f.ledge(-.034,w+.032,lo,hi,-.087,d,m);
  const t=levels.length===5;
  const top=levels[3][1];
  for (const [z,h,d,m] of [[-.368,-.219,.16,slate],[-.219,-.091,.368,slate],[-.091,.043,.546,slate],[.043,.137,.578,copper],[.137,.212,.462,slate]])
    f.ledge(-d*.65,w+d*.65,top+z,top+h,-.391,d,m);
  if(t) {
    f.ledge(-.11,w+.107,15.726,15.812,-.114,.131,slate);
    f.ledge(-.205,w+.203,15.81,15.957,-.102,.24,copper);
    f.ledge(-.016,w+.014,16.071,16.131,-.069,.096,limestone);
    for(const c of centres)f.panel(c-.747,c+.747,16.238,16.86,.022,sandstone);
    f.ledge(-.125,w+.116,17.03,17.126,-.208,.168,slate);
    f.ledge(-.13,w+.136,17.122,17.238,-.243,.194,copper);
  }
  if(options.spout!=null) {
    const u=options.spout;
    rod(f.at(u,.364,.129),f.at(u,top,.129),.063,slate,7);
    for(const h of [.541,2.939,6.641,9.477])f.ledge(u-.088,u+.099,h,h+.064,-.043,.206,slate);
  }
  return f;
}
function sheet(x,y,u,t,h) {
  B(x,y,h-.183,u,t,h,membrane);
  for(let k=x+2.03;k<u-.054;k+=2.056)
    B(k,y+.044,h-.018,k+.022,t-.041,h+.009,flashing);
}
function stack(x,y,base,h,w,d) {
  B(x,y,base,x+w,y+d,h-.338,brick);
  B(x-.057,y-.063,h-.536,x+w+.053,y+d+.053,h-.279,russet);
  B(x-.116,y-.112,h-.327,x+w+.107,y+d+.114,h-.161,sandstone);
  B(x-.069,y-.062,h-.155,x+w+.048,y+d+.066,h,slate);
  B(x+.108,y+.102,h-.006,x+w-.116,y+d-.104,h+.011,shade);
}
function eastWing() {
  const l=-308.629,r=-297.998,x=1144.822;
  elevation([x,r],[x,l],[2.494,5.392,8.226],five,{entrance:true,spout:.188});
  elevation([x,l],[1132.782,l],[1.696,3.862,6.056,8.247,10.404],five,{
    rows:{0:[1.66,3.781,5.42,7.141,8.821,10.413]},spout:.311,
  });
  elevation([1131.938,r],[x,r],[1.964,4.129,6.442,8.746,10.945],five);
  sheet(1117.71,l,x,r,central);
  // Passage over the two perpendicular ward wings.
  for(const [y,q] of [[-295.491,-290.578],[-311.274,-316.317]]) {
    const yf=y===-295.491;
    const a=yf?1120.883:1121.103,b=yf?1131.938:1132.782;
    const l=1123.895,u=1129.047;
    sheet(a,Math.min(y,yf?r:-308.873),b,Math.max(y,yf?r:-308.873),central);
    sheet(l,Math.min(y,q),u,Math.max(y,q),yf?15.87:18.439);
    const walls=yf?[[[a,y],[b,y]],[[b,y],[b,r]],[[a,r],[a,y]]]:
      [[[b,y],[a,y]],[[a,y],[a,-308.872]],[[b,-308.633],[b,y]]];
    for(const [c,d] of walls) {
      const f=segment(c,d);
      rustication(f,0,f.width,.052,3.211);
      f.ledge(-.047,f.width+.039,2.987,3.163,-.132,.12,drip);
      f.panel(0,f.width,3.192,central,0,brick);
      f.ledge(-.137,f.width+.138,15.811,15.958,-.031,.153,copper);
      f.ledge(-.072,f.width+.076,17.071,17.204,-.039,.132,slate);
      if(f.width>6) {
        for(const x of [1.478,f.width-1.473]) {
          const p=arch(x,14.671,.426,.426,5);
          f.panel(x-.426,x+.426,13.369,14.671,.021,shade);
          infill(f,p,14.671,.036,pane);
          trim(f,p,arch(x,14.671,.579,.579,5),.078,russet);
          stoneKey(f,x,15.068,.114,.197,.024,.102,sandstone);
        }
      }
    }
    const height=yf?15.87:18.439;
    B(l,Math.min(y,q),terrace-.14,u,Math.max(y,q),height-.192,brick);
    B(l-.076,Math.min(y,q)-.057,height-.267,u+.083,Math.max(y,q)+.074,height-.082,slate);
    B(l,Math.min(y,q),height-.093,u,Math.max(y,q),height+.011,membrane);
    const f=segment([yf?l:u,q],[yf?u:l,q]);
    f.ledge(.638,4.552,13.613,15.244,-.036,.073,ivory);
    for(let i=0;i<4;i++){
      const t=.754+.935*i;
      f.panel(t,t+.833,13.742,15.127,.089,pane);
      f.panel(t+.391,t+.426,13.738,15.126,.106,ivory);
      f.panel(t,t+.833,14.353,14.398,.112,ivory);
    }
  }
  const shoulders=[
    segment([1121.117,-308.841],[1117.67,-308.841]),
    segment([1117.728,-298.024],[1120.882,-298.024]),
  ];
  for(const f of shoulders) {
    f.panel(0,f.width,12.274,central,0,brick);
    f.ledge(-.074,f.width+.053,15.781,15.939,-.124,.15,copper);
    f.ledge(-.094,f.width+.084,17.018,17.208,-.144,.128,slate);
  }
  B(1117.677,-308.854,central-.384,1132.831,-308.601,central,membrane);
  B(1120.148,-311.281,.065,1121.137,-308.812,terrace-.134,brick);
  const w=segment([1117.739,-308.842],[1117.739,r]);
  w.panel(0,w.width,12.37,central,0,brick);
  for(const x of [1.928,4.086,6.661,8.937]) {
    const p=arch(x,14.611,.443,.443,5);
    w.panel(x-.443,x+.443,13.328,14.624,.021,shade);
    infill(w,p,14.611,.027,pane);
    trim(w,p,arch(x,14.611,.61,.61,5),.073,russet);
    stoneKey(w,x,15.024,.106,.214,.061,.12,sandstone);
  }
  w.ledge(-.083,w.width+.076,15.881,15.979,-.112,.136,copper);
  w.ledge(-.125,w.width+.118,17.047,17.19,-.208,.177,slate);
  // Distinct raised rectangle and mechanical risers in the 2025 orthophoto.
  B(1121.927,-308.853,central,1125.216,-298.232,19.451,lower);
  B(1121.819,-308.926,19.419,1125.26,-298.171,19.648,slate);
  B(1121.918,-308.84,19.64,1125.217,-298.233,19.709,membrane);
  for(const y of [-307.742,-305.923,-302.71,-300.524]) {
    B(1121.754,y,17.592,1122.037,y+1.037,18.965,shade);
    for(let j=0;j<10;j++)B(1121.716,y,17.653+j*.127,1121.771,y+1.038,17.703+j*.127,zinc);
  }
  block(1117.799,-308.79,x,r);
}
function wards() {
  const s=-330.632,n=-276.566,e=1132.736,w=1117.598,l=1119.897;
  const south=elevation([e,-311.274],[e,s],
    [1.565,4.331,6.194,9.021,10.856,13.546,15.404],four,{
    rows:{0:[[1.565,.56,'door'],4.331,6.194,9.021,10.856,13.546,15.404],
      3:[1.565,4.331,6.194,9.021,10.856,13.546,15.404,17.922]},
    panel:17.922,spout:18.97,
  });
  south.ledge(.702,2.421,.109,.192,-.195,.712,limestone);
  elevation([e,s],[w,s],[1.492,3.844,6.281,8.817,11.227,13.651],four,{
    spout:.323,rows:{0:[1.492,3.844,6.281,8.819,[11.22,.558,'door'],13.651]},
  });
  elevation([w,s],[w,-323.383],[1.614,3.672,5.739],four);
  elevation([w,-323.383],[1120.202,-323.383],[1.291],four);
  elevation([1120.202,-323.383],[1120.202,-309.882],[1.383,3.364,5.449,8.119,10.112,12.347],four,{spout:.228});
  sheet(1120.17,s,e,-311.264,terrace);
  sheet(w,s,1120.171,-323.382,terrace);
  sheet(1120.171,-311.264,1121.08,-308.697,terrace);
  const cut=segment([1121.103,-311.274],[1120.204,-311.274]);
  cut.panel(0,cut.width,.057,terrace,0,brick);
  block(w,s,e,-323.357);
  block(1120.202,-323.41,e,-308.817);
  const east=1131.951;
  elevation([east,n],[east,-295.47],
    [3.212,5.053,7.647,9.534,12.151,14.067,16.857],four,{
    rows:{3:[1.082,3.212,5.053,7.647,9.534,12.151,14.067,16.857]},
    panel:1.113,spout:18.484,
  });
  elevation([l,n],[east,n],[2.342,4.731,7.225,9.848],four,{
    rows:{0:[2.34,[4.766,.702,'door'],7.228,9.851]},spout:11.627,
  });
  elevation([l,-297.998],[l,n],
    [1.518,3.686,5.429,8.173,9.829,12.373,14.128,16.437,18.184],four,{
    rows:{0:[1.547,3.627,[5.626,.601,'door'],8.093],1:[1.547,3.627,5.626,8.093]},spout:.224,
  });
  sheet(l,-295.491,east,n,12.618);
  sheet(l,-297.992,1120.89,-295.489,12.618);
  stack(1118.296,-279.491,.083,18.885,1.768,2.186);
  // The single-storey extension has its own lower cornice and a steel
  // side passage. The stepped north chimney rises through this roof.
  
  const f=segment([1108.46,-277.404],[l,-277.404]);
  const side=segment([1108.46,-287.921],[1108.46,-277.404]);
  const back=segment([l,-287.921],[1108.46,-287.921]);
  for(const [a,cells] of [[f,[1.643,4.414,7.119]],[side,[[1.431,.58,'door'],4.02,6.518,8.994]],
    [back,[[1.62,.581,'door'],4.156,6.875,9.397]]]) {
    let last=0;
    for(const c of cells) {
      const [x,r,door]=Array.isArray(c)?c:[c,.833];
      rustication(a,last,x-r,.096,5.643);
      if(door) {
        service(a,x,r,2.704);
        rustication(a,x-r,x+r,2.704,5.643);
      } else {
        rustication(a,x-r,x+r,.08,2.304);
        rustication(a,x-r,x+r,4.108,5.643);
        lights(a,x,r,2.304,4.108,0,false);
      }
      last=x+r;
    }
    rustication(a,last,a.width,.091,5.643);
    a.ledge(-.079,a.width+.086,5.526,5.727,-.12,.18,russet);
    a.ledge(-.128,a.width+.113,5.707,5.91,-.26,.238,slate);
  }
  sheet(1108.458,-287.923,l,-277.396,5.829);
  block(l,-297.954,east,n);
  block(1108.471,-287.911,l,-277.406);
  for(const [x,y] of [[1120.341,-289.314],[1128.578,-287.668],
    [1120.794,-286.991],[1126.453,-286.775]]) {
    B(x,y,12.61,x+.811,y+.793,12.937,zinc);
    B(x-.035,y-.026,12.891,x+.839,y+.837,13.021,slate);
  }
}
function rear() {
  const x=1094.664,back=-309.856,y=-298.051;
  // West wing has a projecting north stair block and the widely
  // documented rhythm of thirteen arched second-floor bays to the south.
  const row=[1.649,3.466,5.157,6.774,8.524,10.002,11.689,14.426,16.132,17.862,19.573,21.512,23.679];
  const f=elevation([1120.202,back],[x,back],row,four,{
    rows:{0:[1.681,3.452,5.19,6.811,8.46,10.037,11.744,14.48,[16.241,.542,'door'],17.914,19.584,21.503,23.663]},
    spout:22.47,r:.44,
  });
  for(const u of [1.659,23.671]) {
    for(const dx of [-.923,.917])f.ledge(u+dx-.132,u+dx+.131,.382,12.329,-.122,.148,russet);
    f.ledge(u-1.186,u+1.172,6.321,6.439,-.067,.144,drip);
  }
  elevation([x,back],[x,y],[1.531,4.123,6.737,9.398],four,{spout:.281});
  elevation([x,y],[1098.26,y],[1.747],four);
  elevation([1098.26,y],[1098.26,-294.76],[1.641],four);
  elevation([1098.26,-294.76],[1103.612,-294.76],[1.581,3.754],four,{
    rows:{0:[[1.593,.617,'door'],3.77]},
  });
  elevation([1103.612,-294.76],[1103.612,y],[1.584],four);
  elevation([1103.612,y],[1119.897,y],[1.414,3.663,5.491,7.996,10.147,11.849,14.125],four,{
    rows:{0:[1.412,3.668,[5.52,.612,'door'],7.984,10.162,11.868,14.127]},spout:15.85,
  });
  sheet(x,back,1117.758,y,12.49);
  sheet(1098.263,y,1103.609,-294.761,12.49);
  sheet(1117.758,back,1120.21,-308.683,12.469);
  B(1109.53,-309.887,12.44,1110.86,-309.143,12.731,flashing);
  B(1109.545,-309.803,12.72,1110.839,-309.171,12.77,slate);
  block(x,back,1119.86,y);
  block(1098.277,y,1103.602,-294.783);
}
function balustrade(f) {
  const w=f.width;
  f.ledge(-.153,w+.142,3.418,3.574,-.091,.199,sandstone);
  f.ledge(-.183,w+.18,3.553,3.642,-.157,.261,limestone);
  f.ledge(-.062,w+.066,3.624,3.784,-.167,.06,sandstone);
  const n=w>6?3:1;
  for(let i=0;i<=n;i++) {
    const t=.396+(w-.792)*i/n;
    const size=(i===0||i===n)?.393:.376;
    f.ledge(t-size,t+size,3.721,4.327,-.245,.072,sandstone);
    f.ledge(t-size-.057,t+size+.069,4.274,4.422,-.292,.112,limestone);
    f.ledge(t-size+.064,t+size-.064,3.821,4.217,.072,.089,mortar);
    if(i<n) {
      const l=t+size+.154,r=t+(w-.792)/n-size-.151;
      const count=n===1?9:7;
      for(let j=0;j<count;j++) {
        const x=l+(r-l)*j/(count-1);
        const profile=[[3.776,.088],[3.87,.069],[3.937,.084],[4.067,.051],[4.184,.048],[4.246,.078]];
        for(let k=1;k<profile.length;k++) {
          const [z,a]=profile[k-1],[h,b]=profile[k];
          rod(f.at(x,z,-.036),f.at(x,h,-.036),a,limestone,5,b);
        }
      }
    }
  }
  f.ledge(-.039,w+.041,4.226,4.326,-.197,.055,sandstone);
  f.ledge(-.079,w+.074,4.314,4.392,-.229,.087,limestone);
}
function porchDoor(f,north) {
  const w=f.width,a=.939,b=w-.948;
  for(const [l,r] of [[0,a],[b,w]]) {
    f.panel(l,r,.114,3.451,0,sandstone);
    for(let z=.268;z<3.36;z+=.563)f.panel(l,r,z,z+.016,.011,mortar);
    f.ledge(l+.122,r-.119,.145,.399,-.044,.116,drip);
    f.ledge(l-.051,r+.055,2.871,3.021,-.107,.133,limestone);
  }
  f.ledge(a,b,3.056,3.493,-.033,.036,sandstone);
  reveal(f,a,b,.174,3.078,{depth:3.18,plane:-.364,divisions:3,transom:.711,frame:aluminium,glass:new M(0x789194,-6),tint:0x655347,sill:false,blind:false});
  f.ledge(a,b,2.293,2.426,-.37,-.286,aluminium);
  for(const c of [a,b])f.ledge(c-.089,c+.093,.119,3.103,-.432,.028,limestone);
  const mid=w/2;
  for(const s of [-1,1]) {
    const x=mid+s*.422;
    f.ledge(x-.384,x+.387,.191,.411,-.434,-.298,metal);
    f.ledge(x-.356,x+.36,1.39,1.635,-.346,-.318,ivory);
    f.ledge(mid+s*.131-.022,mid+s*.131+.023,.858,1.227,-.35,-.204,zinc);
    f.ledge(x-.186,x+.186,2.832,2.918,-.818,-.507,lamp);
  }
  f.ledge(mid-.043,mid+.042,.181,2.368,-.46,-.289,aluminium);
  if(!north) {
    // Rounded sheet-metal awning wraps down over the jambs.
    const pt=(x,t)=>f.at(x,2.742+.642*Math.cos(t),.09+1.061*Math.sin(t));
    for(let j=0;j<9;j++) {
      const t=j*Math.PI/18,u=t+Math.PI/18;
      quad(pt(a-.113,t),pt(b+.113,t),pt(b+.113,u),pt(a-.113,u),awning);
      for(const c of [a-.113,b+.113]) {
        const inside=f.at(c,2.742,.086);
        if(c===a-.113)tri(inside,pt(c,t),pt(c,u),awning);
        else tri(inside,pt(c,u),pt(c,t),awning);
      }
      for(let l=0;l<=5;l++) {
        const c=a-.113+(b-a+.226)*l/5;
        rod(pt(c,t),pt(c,u),.011,slate,4);
      }
    }
    f.ledge(a-.112,b+.115,2.682,2.752,1.075,1.161,slate);
    for(const x of [a-.46,b+.441]) {
      f.ledge(x-.141,x+.141,2.409,2.557,.025,.238,metal);
      f.ledge(x-.095,x+.094,2.381,2.413,.056,.196,lamp);
    }
  }
}
function sandstonePorch() {
  const x=1149.486,a=-308.089,b=-298.553;
  const f=segment([x,b],[x,a]), r=.591,h=2.363;
  let last=0;
  for(const c of [1.833,4.762,7.691]) {
    const p=arch(c,h,r,r,7),q=arch(c,h,r+.148,r+.148,7);
    f.panel(last,c-r,.053,3.445,0,sandstone);
    f.panel(c-r,c+r,.072,.748,0,sandstone);
    opening(f,p,.726,3.448,-1.946,sandstone,mortar);
    infill(f,p,.711,-1.921,shade);
    infill(f,p,.739,-.216,new M(0x90a8a8,-6));
    if(c<7) {
      infill(f,p,.937,-.359,new M(0xc2c1ac,.0218));
      f.ledge(c-r+.066,c+r-.054,.917,.946,-.381,-.294,slate);
    }
    f.panel(c-r+.023,c+r-.021,1.048,1.096,-.163,bronze);
    intrados(f,p,.087,-.221,drip);
    trim(f,p,q,.088,limestone);
    mould(f,q,.103,.026,drip);
    for(const t of [c-r,c+r])f.ledge(t-.082,t+.08,.726,h,-.25,.103,limestone);
    stoneKey(f,c,h+r,.139,.268,.04,.164,limestone);
    for(let j=-1;j<=1;j++)f.panel(c+j*.057-.007,c+j*.057+.007,h+r+.073,h+r+.239,.174,mortar);
    f.ledge(c-r-.081,c+r+.086,.61,.751,-.223,.14,drip);
    last=c+r;
  }
  f.panel(last,f.width,.061,3.444,0,sandstone);
  for(const [a,b] of [[0,1.114],[2.586,4.036],[5.503,6.95],[8.416,f.width]]) {
    for(let z=.272;z<3.39;z+=.558)f.panel(a,b,z,z+.015,.013,mortar);
    f.ledge(a,b,.071,.379,-.013,.126,drip);
  }
  const north=segment([1144.814,b],[x,b]),south=segment([x,a],[1144.814,a]);
  porchDoor(south,false);porchDoor(north,true);
  for(const face of [south,f,north])balustrade(face);
  B(1144.775,a,3.395,x,b,3.592,membrane);
  // A reception wall, lit service window, desk and waiting bench remain
  // behind the exterior glass. Leave a four-foot route between vestibules.
  B(1144.85,-307.929,.109,1144.949,-298.732,3.41,shade);
  B(1145.053,-305.163,1.495,1145.089,-301.187,2.568,bronze);
  B(1145.087,-305.039,1.641,1145.109,-301.311,2.417,new M(0xcca97b,-1.24));
  B(1147.822,-306.115,.665,1148.342,-300.482,.788,russet);
  B(1148.252,-306.121,.698,1148.361,-300.472,1.21,slate);
  for(const y of [-305.912,-303.035,-300.786])B(1147.927,y,.153,1148.286,y+.124,.672,slate);
  B(1144.809,a,.077,x,b,.174,sandstone);
  B(1145.004,-305.417,.164,1146.112,-301.008,1.266,drip);
  B(1145.026,-305.466,1.203,1146.176,-300.946,1.295,ivory);
  block(1144.775,a,x,b);
}
export function surreyPlace() {
  group('萨里中心中央楼和砂岩拱廊 · Surrey Place Centre and sandstone entrance');
  eastWing();
  sandstonePorch();
  group('萨里中心病房楼与西侧附楼 · Surrey Place north, south and west wards');
  wards();
  rear();
}
