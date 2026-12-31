// Non-residential parcels at the two ends of Major Street.
import {B,V,M,quad,line,place,turn,red} from '../robarts/sussex-detail.js';
import {wall,cut,entry,sign,iron,ivory,stone,zinc,sill,intake,downlight} from '../robarts/huron-detail.js';
import {drip,sash,pipe,grey,vent,jack} from '../quad/west/fabric.js';
import {section,transverse,wallHead,tile,slate,rubber,pale,white} from './major-section.js';
import {brick,pressed,russet,orange,buff,offwhite,cream,greyWash,timber,creamTrim,navy,bottle,oxblood,gold} from './major-detail.js';
import {kensington} from './major-health.js';

const enamel=new M(0x1d573b,.287),green=new M(0x305946,.21),bread=new M(0xc4793f,.117);
const lead=new M(0x404242,.271),roof=new M(0xb5afa2,.226);
const glass=(x,w,n,frame=iron)=>cut(x,w,.629,2.891,{trim:frame,split:2.437,room:2.534,count:n});
const shopDoor=(x,m=iron,w=1.139,n=1)=>entry(x,w,.171,2.891,{trim:m,split:2.437,depth:.272,room:2.079,count:n});
const houseDoor=(x,m)=>entry(x,1.186,.166,2.837,{trim:m,split:2.234,wood:true,rise:.174});
const up=(x,m=creamTrim)=>sash(x,1.124,4.337,1.828,1,m,{grid:3,rise:.126});
function signboard(a,b,label,m,ink=creamTrim){
  B(a,-.224,2.943,b,.029,3.724,m);
  drip(a-.037,b+.048,0,3.688,.299,.085,lead);
  sign(label,(a+b)/2,-.248,3.169,Math.min(label.length*.348,b-a-.141),.331,ink);
}
function bakery(d){
  d.finish(section(rubber,-71.419,7.651,-68.428,9.213,-65.769,8.383,-65.41,7.417,-59.914,7.353,-59.71,6.976,-50.013,6.919),pressed,ivory);
  d.wall=(f,i,z)=>{
    if(i!==0&&i!==13)return false;
    const h=wallHead(f,d.s,z,pressed);
    place(f.at(f.width,0),f.u.scale(-1),()=>{
      if(i===0){
        // 113–119 Harbord. Shelving is behind the storefront glass.
        wall(0,5.115,-.037,h,offwhite,[shopDoor(1.029,navy),glass(3.196,2.731,2,navy),up(1.367,navy),up(3.691,navy)],113);
        signboard(.021,5.081,'113',navy);
        const stop=15.961;
        wall(5.115,stop,-.037,h,cream,[glass(7.503,3.896,3,enamel),shopDoor(10.546,enamel,1.877,2),glass(13.777,3.82,3,enamel),
          up(6.461,enamel),up(8.695,enamel),up(12.321,enamel),up(14.587,enamel)],115);
        B(5.116,-.193,2.941,stop,.011,3.981,enamel);
        for(let j=0;j<34;j++){
          const x=5.116+j*.319;
          for(const v of [2.974,3.285,3.596])B(x,-.213,v,x+.312,-.187,v+.302,green);
        }
        for(const x of [5.303,9.619,11.638,15.786])for(let j=0;j<9;j++)
          B(x-.129,-.141,.149+j*.309,x+.128,.032,.45+j*.309,enamel);
        sign('HARBORD BAKERY',10.526,-.235,3.197,8.394,.492,ivory);
        drip(5.081,15.98,0,3.913,.315,.098,iron);
        for(const x of [7.507,13.77]){
          for(const z of [.732,1.132,1.537]){
            B(x-1.797,.548,z,x+1.797,1.02,z+.069,timber);
            for(let j=0;j<7;j++)line(x-1.616+j*.484,.686,z+.172,x-1.313+j*.484,.686,z+.172,.093,bread,7);
          }
        }
        downlight(10.488,-.05,2.912,2.61,1.53);
        wall(stop,f.width,-.042,h,russet,[glass(17.918,3.052,2),shopDoor(20.31),up(17.409),up(19.871)],119);
        signboard(15.993,f.width-.01,'119',timber,gold);
      }else{
        wall(0,f.width,-.032,h,pressed,[
          glass(2.646,4.033,3),shopDoor(5.729),up(1.54),up(4.204),up(6.68),
          sash(10.268,1.48,1.574,1.458,2),up(10.251),up(13.448),
          shopDoor(16.753,navy),sash(19.073,2.017,1.65,1.445,2,navy),up(18.985),
          up(23.713),up(26.513),sash(26.452,1.681,1.198,1.993,2),
          houseDoor(30.878,bottle),up(30.901),up(33.769),sash(33.774,1.972,1.196,2.015,2)],179);
        signboard(.069,6.65,'119',timber,gold);
        for(const x of [7.761,14.671,21.481,28.334,35.689]){
          B(x-.112,-.079,.123,x+.112,.026,h-.181,russet);
          pipe(x-.177,0,.179,h-.17);
        }
        intake(12.761,0,1.225,1.707,1.361);intake(23.628,0,.968,2.191,1.294);
        signboard(29.878,31.91,'179',bottle);
      }
    });
    return true;
  };
  d.rear(175.976,1.236,true);d.rear(182.873,1.617);d.rear(187.941,1.279,true);d.rear(192.734,1.532);
  d.side(-69.139,-66.984);
  d.skylight(-68.478,164.432);d.skylight(-68.576,168.767);d.fan(-53.264,188.103);d.fan(-60.394,191.621);
  d.stack(-66.819,180.253,9.816);
}
function johnson(d){
  d.finish(section(tile,-90.78,7.149,-96.463,8.864,-100.726,7.224,-108.779,6.634,-109.17,3.811),brick,ivory,buff);
  d.wall=(f,i,z)=>{
    if(i!==10&&i!==11)return false;
    const h=wallHead(f,d.s,z,brick);
    place(f.at(f.width,0),f.u.scale(-1),()=>{
      if(i===10){
        wall(0,f.width,-.013,h,brick,[glass(2.429,3.713,3,bottle),shopDoor(5.313,bottle),glass(8.387,3.787,3,bottle),
          shopDoor(12.349,timber),sash(15.719,2.061,1.231,1.863,2),
          ...[1.377,3.466,5.472,7.581,9.699,12.408,15.496].map(x=>up(x))],121);
        signboard(.106,10.784,'121 HARBORD',bottle,ivory);
        for(const x of [.247,4.566,6.136,10.622])B(x-.131,-.147,.124,x+.132,.08,2.94,timber);
        for(const x of [1.377,3.466,5.472,7.581,9.699,12.408,15.496])jack(x,0,6.29,1.109,orange,buff,.139);
      }else{
        wall(0,f.width,-.032,h,brick,[houseDoor(1.089,navy),glass(3.791,2.855,2,bottle),up(1.481),up(3.969)],164);
        signboard(.032,2.019,'164',navy);
      }
    });
    return true;
  };
  d.door(177.12,158,oxblood,'fan');d.sash(179.574,1.783,ivory,2);d.high(177.118);d.high(179.556);
  d.sash(181.452,1.196);d.high(181.471);d.door(183.183,160,iron,'hood');d.high(183.136);
  d.door(185.113,162,bottle,'porch');d.high(185.159);
  d.sash(187.974,2.214,ivory,2);d.high(187.922,2.189,2);
  d.gable(187.707,3.842,9.476,4.883,brick,ivory,1,true);
  d.side(-94.11,-98.127,-104.373);d.rear(179.535,1.067,true);d.rear(188.469,1.223);
  d.stack(-97.118,192.549,9.658);d.fan(-105.279,192.791);d.skylight(-106.844,187.473);
}

export function special(d){
  switch(d.p.id){
    case 138959:bakery(d);break;
    case 137853:johnson(d);break;
    case 138958:
      d.finish(section(rubber,-65.607,5.26,-59.818,5.26,-57.305,5.063,-50.013,5.026),russet,iron);
      d.wall=(f,i,z)=>{
        const h=wallHead(f,d.s,z,d.m);
        place(f.at(f.width,0),f.u.scale(-1),()=>{
          const holes=i===9?[houseDoor(2.051,iron),sash(5.174,2.14,2.223,1.338,3,iron),sash(9.414,2.044,2.219,1.342,3,iron)]:
            i===10?[houseDoor(8.716,bottle),sash(2.19,2.872,1.963,1.739,3,iron)]:[];
          wall(0,f.width,z-.013,h,d.m,holes,958);
          if(i===12)intake(2.533,0,1.28,3.67,2.37);
          if(i===10)intake(5.669,0,.629,1.833,2.207);
        });
        return true;
      };
      d.skylight(-63.07,175.539);d.fan(-61.977,162.071);d.fan(-59.316,178.354);
      break;
    case 138022:
      d.finish(section(rubber,-87.958,4.164,-91.146,4.285,-91.363,6.98,-102.654,7.09,-113.464,6.741),cream,navy);
      d.wall=(f,i,z)=>{
        if(![4,6,7].includes(i))return false;
        const h=wallHead(f,d.s,z,d.m);
        place(f.at(f.width,0),f.u.scale(-1),()=>{
          if(i===4){
            wall(0,f.width,z-.014,h,d.m,[shopDoor(1.098,navy),glass(2.963,1.913,2,navy)],166);
            signboard(.012,f.width-.019,'166',navy);
          }else if(i===6)wall(0,f.width,z-.016,h,d.m,[shopDoor(.866,navy)],168);
          else{
            wall(0,f.width,z-.011,h,d.m,[houseDoor(2.328,iron),sash(4.862,1.612,1.157,1.696,2),
              shopDoor(11.695),sash(15.161,2.277,1.363,1.691,2),glass(20.092,4.518,4,navy),
              ...[1.73,4.692,7.497,11.713,15.212,18.617,21.477].map(x=>up(x,navy))],168);
            signboard(17.477,22.854,'168',navy);intake(7.462,0,1.159,1.946,1.17);
          }
        });
        return true;
      };
      d.door(221.849,168,navy,'recess');d.high(221.849);d.rear(219.349,1.11,true);
      d.side(-96.622,-102.668,-110.664);d.fan(-101.478,218.399);d.fan(-102.331,218.355);
      break;
    default:return kensington(d);
  }
  return true;
}
