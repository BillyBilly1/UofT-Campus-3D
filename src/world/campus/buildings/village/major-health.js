// 38 Major, Kensington Gardens' east roof and central plant, and
// 340 College. The two residential wings are owned by the adjoining
// Brunswick drawing. Do not duplicate them on these rooftop footprints.
import {B,V,M,line,place,turn,red} from '../robarts/sussex-detail.js';
import {wall,cut,entry,sign,iron,ivory,stone,zinc,sill,intake,downlight} from '../robarts/huron-detail.js';
import {drip,sash,pipe,grey,vent,jack} from '../quad/west/fabric.js';
import {section,transverse,wallHead,slate,rubber,white} from './major-section.js';
import {brick,pressed,russet,orange,buff,offwhite,cream,greyWash,timber,creamTrim,navy,bottle,gold} from './major-detail.js';

const green=new M(0x24524b,.267),greyPanel=new M(0x999892,.273),alum=new M(0xb9bfbc,.315),
  concrete=new M(0xd1c9b7,.0216),roof=new M(0xb5afa2,.226),plinth=new M(0x938679,.0216);
const buffGlass=new M(0xc69b56,-7),bronze=new M(0x372a22,.336);
function rosette(x,z,r){
  const n=16;
  for(let j=0;j<n;j++){
    const a=j*Math.PI/8,b=(j+1)*Math.PI/8;
    line(x+r*Math.cos(a),.096,z+r*Math.sin(a),x+r*Math.cos(b),.096,z+r*Math.sin(b),.024,bronze,5);
  }
  line(x-r,.095,z,x+r,.095,z,.022,bronze);
  line(x,.095,z-r,x,.095,z+r,.022,bronze);
}
function chapel(d){
  // Long east-west ridge. The lateral walls rise to just over 8 m,
  // the hammer-beam chapel's ridge is three metres above the eaves.
  d.finish(transverse(slate,-181.324,8.061,-177.677,12.328,-173.993,8.08),pressed);
  d.wall=(f,i,z)=>{
    const w=f.width,h=wallHead(f,d.s,z,pressed);
    place(f.at(w,0),f.u.scale(-1),()=>{
      const holes=[];
      if(i===1){
        const x=w/2;
        holes.push(entry(x,2.109,.166,2.918,{count:2,trim:bronze,depth:.361,rise:.654,split:2.315}));
        holes.push(cut(x,3.429,4.973,6.211,{trim:bronze,count:4,grid:4,rise:1.452,tint:buffGlass,depth:.199,room:2.373}));
        for(const k of [-1,1]){
          holes.push(cut(x+k*2.441,.927,1.085,2.955,{trim:timber,rise:.389,grid:4}));
          const u=x+k*3.501;
          B(u-.239,-.272,.079,u+.239,.015,7.668,russet);
          for(const a of [.708,3.667,7.529])B(u-.286,-.308,a,u+.286,.037,a+.147,stone);
          rosette(x+k*.868,5.577,.312);
          for(const t of [.635,1.122,1.381])line(x+k*t,.147,6.111,x+k*t,.147,6.997,.028,bronze,5);
        }
        wall(0,w,z-.024,h,pressed,holes,38);
        B(x-1.852,-.123,3.967,x+1.852,.074,4.584,stone);
        sign('KENSINGTON',x,-.149,4.141,2.683,.223,bronze);
        B(x+1.292,-.073,1.628,x+1.748,.021,2.005,iron);
        sign('38',x+1.526,-.092,1.731,.339,.172,ivory);
        for(const k of [-1,1]){
          line(x+k*3.908,-.163,h,x,-.163,12.253,.098,bronze,5);
          line(x+k*3.805,-.171,h-.129,x,-.171,11.96,.057,stone,5);
        }
        drip(x-1.92,x+1.92,0,4.483,.237,.144,plinth);
        return;
      }
      if(i===3){
        holes.push(entry(w/2,1.67,.189,2.88,{trim:iron,count:2}));
        for(const x of [1.55,w-1.55])holes.push(sash(x,1.169,4.974,2.005,2,timber));
      }else{
        const spacing=(w-1.7)/8;
        for(let j=0;j<8;j++){
          const x=.85+spacing*(j+.5);
          holes.push(sash(x,1.727,1.117,1.888,2,timber,{rise:.177,grid:2}));
          holes.push(cut(x,1.887,4.889,6.553,{rise:.759,count:2,split:6.239,grid:5,trim:bronze,tint:buffGlass}));
          for(const k of [-1,1])rosette(x+k*.467,5.697,.241);
          jack(x,0,3.226,1.72,russet,stone,.197);
        }
        for(let j=0;j<=8;j++){
          const u=.85+j*spacing;
          B(u-.171,-.125,.162,u+.171,.02,7.745,russet);
          B(u-.219,-.159,7.465,u+.219,.025,7.636,stone);
          if(j===0||j===8)pipe(u,0,.17,7.954,bronze);
        }
        for(const q of [.72,4.181,7.744])drip(0,w,0,q,.14,.128,q>7?bronze:stone);
      }
      wall(0,w,z-.026,h,pressed,holes,38+i);
    });
    return true;
  };
  d.up.push(()=>{
    line(-123.873,-177.677,12.346,-93.083,-177.677,12.346,.089,bronze);
    for(const x of [-120.685,-114.34,-107.19,-99.755])for(const k of [-1,1])
      line(x,-177.685,12.318,x,-177.689+3.534*k,8.228,.035,zinc);
  });
}

function airBox(x,y,z,w,l,n){
  const a=x-w/2,b=x+w/2,c=y-l/2,e=y+l/2;
  B(a-.092,c-.067,z,b+.098,e+.079,z+.17,zinc);
  B(a,c,z+.163,b,e,z+1.079,alum);
  for(let i=0;i<n;i++){
    const u=x,v=c+l*(i+.5)/n,r=Math.min(w,l/n)*.403;
    line(u,v,z+1.078,u,v,z+1.154,r,iron,12);
    line(u,v,z+1.155,u,v,z+1.21,r*.226,greyPanel,8);
    for(const k of [-2,-1,0,1,2])line(u+k*r*.344,v-r*.783,z+1.191,u+k*r*.344,v+r*.783,z+1.191,.018,zinc,4);
  }
  for(let j=0;j<=n;j++)for(const u of [a,b])B(u-.031,c+l*j/n-.04,z+.14,u+.031,c+l*j/n+.029,z+1.117,zinc);
}
function duct(x,y,u,v,z,w){
  const x0=Math.min(x,u),x1=Math.max(x,u),y0=Math.min(y,v),y1=Math.max(y,v);
  B(x0-w/2,y0-w/2,z+.169,x1+w/2,y1+w/2,z+.682,ivory);
  const n=Math.ceil(Math.hypot(u-x,v-y)/1.362);
  for(let j=0;j<=n;j++){
    const a=x+(u-x)*j/n,b=y+(v-y)*j/n;
    B(a-.131,b-.143,z-.027,a+.131,b+.143,z+.172,zinc);
    const l=x===u?w*.536:.022,r=y===v?w*.536:.022;
    B(a-l,b-r,z+.154,a+l,b+r,z+.707,alum);
  }
}
function equipment(d,top){
  d.finish(section(roof,0,top),concrete);
  d.wall=(f,i,z)=>{
    const w=f.width;
    f.panel(0,w,z-.047,top,0,concrete);
    f.ledge(0,w,z+.047,z+.213,-.012,.051,plinth);
    f.ledge(0,w,top-.131,top+.052,-.082,.092,alum);
    for(let u=1.837;u<w-.119;u+=2.172)f.panel(u-.016,u+.016,z+.219,top-.132,.009,zinc);
    if(top-z>3&&w>6)place(f.at(w,0),f.u.scale(-1),()=>{
      const l=.457,r=w-1.864;
      intake((l+r)/2,0,z+1.006,r-l,top-z-1.758,greyPanel);
      B(w-1.54,-.042,z+.183,w-.389,.024,z+2.467,greyPanel);
      B(w-1.356,-.093,z+1.379,w-1.163,-.018,z+1.462,iron);
    });
    return true;
  };
}
function clinic(d){
  // Public photographs show six floors, red brick, jade window frames
  // and a fluted sheet-metal attic. College entrance is the 8.42 m jog.
  d.finish(section(roof,0,21.7),brick);
  d.wall=(f,i,z)=>{
    const w=f.width;
    if(z>19||w<2.213){
      f.panel(0,w,z-.019,21.7,0,greyPanel);
      for(let u=.061;u<w;u+=.185)f.ledge(u-.025,u+.026,Math.max(z,17.978),21.663,.007,.052,alum);
      return true;
    }
    place(f.at(w,0),f.u.scale(-1),()=>{
      const holes=[],front=i===13||i===17,main=i===15;
      if(main){
        holes.push(entry(w/2,3.609,.191,3.551,{count:4,split:2.516,trim:green,depth:.424,room:2.684}));
        for(const k of [-1,1])holes.push(cut(w/2+k*2.831,1.827,.471,3.554,{trim:green,count:2,split:2.516}));
        wall(0,w,-.023,4.339,concrete,holes,340);
        B(-.158,-.381,3.609,w+.158,.037,4.674,offwhite);
        sign('KENSINGTON HEALTH',w/2,-.398,3.877,6.739,.451,iron);
        for(const x of [1.509,w-1.509])downlight(x,-.209,3.565,3.211,1.545);
        B(w/2-1.177,-.091,4.697,w/2+1.177,.024,5.269,green);
        sign('340',w/2,-.109,4.776,1.131,.371,ivory);
      }else{
        const shop=(l,r,x,m,label)=>{
          const panes=[entry(x,1.337,.19,3.019,{trim:m,depth:.23,split:2.449})];
          for(const [a,b] of [[l+.239,x-.783],[x+.783,r-.232]])if(b>a+.417)
            panes.push(cut((a+b)/2,b-a,.584,3.019,{trim:m,count:Math.ceil((b-a)/1.637),split:2.441,room:2.371}));
          wall(l,r,-.03,4.351,brick,panes,340);
          B(l+.11,-.177,3.124,r-.104,.012,3.956,m);
          sign(label,(l+r)/2,-.192,3.366,Math.min(r-l-.515,label.length*.331),.31,ivory);
        };
        if(i===13){
          shop(0,9.423,7.933,green,'PHARMACY');shop(9.423,17.331,11.179,navy,'340');
          shop(17.331,w,23.125,green,'MEDICAL');
        }else if(i===17){
          shop(0,10.586,8.943,timber,'DELI');shop(10.586,16.998,12.225,green,'ATM');
          shop(16.998,w,24.661,navy,'340');
          B(w-1.27,-.111,.849,w-.102,.027,2.717,ivory);
          for(let j=0;j<6;j++)B(w-1.186,-.147,1.004+j*.233,w-.214,-.111,1.132+j*.233,green);
        }else{
          const n=i===12||i===18?5:i===0||i===11?4:1;
          for(let j=0;j<n;j++)holes.push(cut(w*(j+.5)/n,w/n-.924,1.062,3.416,{trim:green,count:3,room:1.942}));
          wall(0,w,z-.026,4.351,brick,holes,340+i);
        }
      }
      const n=front?7:main?2:i===12||i===18?6:i===11||i===0?4:1;
      const ribbons=[],last=[];
      for(let j=0;j<n;j++){
        const x=w*(j+.5)/n,a=w/n;
        for(const t of [5.367,8.728,12.089,15.45])
          ribbons.push(cut(x,a-(main?.491:1.027),t,t+1.926,{count:3,split:t+1.405,trim:green,room:1.573}));
        last.push(cut(x,a-.38,18.963,20.814,{count:3,split:20.271,trim:green,room:1.43}));
        for(let v=x-a/2+.023;v<x+a/2-.04;v+=.179){
          B(v,-.035,17.981,v+.043,.019,18.894,alum);
          B(v,-.035,20.832,v+.043,.013,21.543,alum);
        }
        if(!main)B(x-a/2+.027,-.089,4.387,x-a/2+.18,.029,17.774,russet);
      }
      wall(0,w,main?4.339:4.351,17.953,main?concrete:brick,ribbons,340+i);
      wall(0,w,17.953,21.701,greyPanel,last,346+i);
      for(const t of [4.219,7.691,11.053,14.416,17.777,21.501])drip(0,w,0,t,.149,.161,t<17?plinth:alum);
    });
    return true;
  };
  d.up.push(()=>{
    // West pair of condensers and east bank around the central plant.
    airBox(-154.221,-343.393,21.7,2.896,1.621,1);airBox(-148.321,-343.472,21.7,2.816,1.633,1);
    airBox(-98.679,-342.628,21.7,1.706,3.071,2);
    for(const x of [-108.192,-103.607,-100.126])airBox(x,-355.291,21.7,2.617,3.154,2);
    B(-153.871,-357.933,21.671,-149.811,-347.519,24.543,ivory);
    B(-116.083,-356.291,21.678,-112.846,-348.672,24.113,alum);
    duct(-109.321,-346.22,-104.323,-346.22,21.7,.713);
    duct(-104.323,-345.5055,-104.323,-342.246,21.7,.716);
    duct(-103.6195,-342.246,-100.124,-342.246,21.7,.691);
    for(const x of [-146.76,-144.841,-142.704])airBox(x,-357.649,21.7,1.484,1.71,1);
  });
}

export function kensington(d){
  switch(d.p.id){
    case 139002:chapel(d);break;
    case 139003:
      d.finish(section(roof,-124.719,7.62,-134.18,7.472),greyWash,iron);
      d.wall=(f,i,z)=>{
        const w=f.width,h=wallHead(f,d.s,z,greyWash);
        if(w<1.7){f.panel(0,w,z-.02,h,0,greyWash);return true;}
        place(f.at(w,0),f.u.scale(-1),()=>{
          const holes=[];
          if(i===0)holes.push(entry(2.144,1.437,.177,2.884,{trim:iron}),sash(6.516,2.27,1.217,1.684,2,navy));
          if(i===1||i===8)holes.push(sash(w/2,w*.57,1.324,1.731,3,navy));
          wall(0,w,z-.038,h,greyWash,holes,38);
          intake(w*.5,0,4.437,w*.669,1.91,zinc);drip(0,w,0,h-.331,.173,.166,concrete);
        });return true;
      };
      d.up.push(()=>{airBox(-131.167,-170.91,7.53,2.013,3.28,2);airBox(-127.812,-171.869,7.54,2.363,2.184,1);});
      break;
    case 139004: // Short north drive canopy, distinct from the 13.3m roof.
      d.finish(section(roof,0,4.147),concrete);
      d.wall=(f,i)=>{
        const w=f.width;
        f.ledge(0,w,3.641,4.149,-.069,.068,concrete);
        if(i===9)place(f.at(w,0),f.u.scale(-1),()=>{
          for(const x of [.42,w-.42])B(x-.172,.262,.113,x+.172,.61,3.781,concrete);
          sign('KENSINGTON',w/2,-.085,3.739,3.414,.238,iron);
        });
        return true;
      };
      d.up.push(()=>B(-130.021,-236.237,3.661,-124.433,-230.401,3.751,concrete));
      break;
    case 139623:
      equipment(d,15.4);
      d.up.push(()=>{
        duct(-102.667,-190.693,-102.667,-193.454,15.4,.512);
        for(const y of [-194.923,-202.926,-211.584,-220.821,-228.338])vent(-102.741,y,15.4,.391,.221);
      });break;
    case 139626:
      equipment(d,17.2);
      d.up.push(()=>{
        for(const x of [-106.418,-105.142,-103.863]){
          duct(x,-269.37,x,-280.611,17.2,.443);duct(x,-290.975,x,-300.614,17.2,.438);
        }
        vent(-104.952,-286.273,17.2,.372,.182);
      });break;
    case 139627:
      equipment(d,18);
      d.up.push(()=>{
        for(const x of [-136.425,-118.748])for(const y of [-205.731,-211.897])vent(x,y,18,.413,.14);
        airBox(-131.575,-206.128,18,1.716,1.794,1);
        vent(-127.146,-219.385,18,.482,.331);
      });break;
    case 139628:
      equipment(d,19.6);
      d.up.push(()=>{
        vent(-127.335,-284.492,19.6,.35,.207);vent(-121.274,-291.953,19.6,.31,.211);
        airBox(-132.763,-290.832,19.6,1.488,1.937,1);
      });break;
    case 139007:clinic(d);break;
    case 139006:
      equipment(d,27.2);
      d.up.push(()=>{B(-137.142,-355.344,27.191,-118.066,-355.189,27.287,ivory);vent(-130.923,-357.223,27.2,.32,.147);});
      break;
    default:return false;
  }
  return true;
}
