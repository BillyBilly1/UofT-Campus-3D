// Four cross-wings bound the courts. Street fronts have paired transoms
// and elaborate tympana. The light wells have plainer stone heads.
import { quad,tri,rod,segment,M,pair,plate,letters } from '../../park-east/common.js';
import { edge,shell,pilaster,jamb,groove,soot,bed,cap,lead,black,
  band,florets,shaft,hood,mould,crown,lancet,jambFace } from './whitney-stone.js';
import { entrance } from './whitney-doors.js';

const blindWest=[
  // Rows of roller shades read from the western elevation, south to north.
  ['001220','000301','002003','001201','000000'],
  ['010021','000020','020010','021301','130000'],
  ['000022','100000','301211','100223','000000'],
  ['001101','200011','301000','101201','000010'],
];
const blindSouth=['00000000313012001100010000','00100030000100000011000000',
  '00100000000002200132030000','03032000003000220130000001','00010000200000000000001000'];
const blind=[0,.24,.731,.945];
const mat=new M(0x8e8478,.0216);
function flutes(f,x,z,h,r,d){
  f.ledge(x-r,x+r,z,h,-.046,d,shell);
  for(const s of pair){
    const u=x+s*(r-.083);
    f.ledge(u-.057,u+.056,z+.043,h-.041,d-.024,d+.048,pilaster);
    f.panel(u-.036,u-.021,z+.069,h-.082,d+.055,jamb);
  }
  for(let t=z+.43;t<h-.11;t+=.493)f.panel(x-r+.161,x+r-.16,t,t+.011,d+.008,jamb);
}
function attic(f,x,z,r,flat){
  const tip=z+(flat?4.842:4.012);
  const y=z+2.41;
  f.panel(x-r,x+r,z,z+.429,0,pilaster);
  band(f,x-r,x+r,z+.407,.193);
  const u=r-.233,t=u/2;
  for(let j=0;j<4;j++) {
    const a=x-u+(j+.5)*t,s=.5*t-.182;
    const h=y-(j===0||j===3?.381:.071);
    lancet(f,a,s,z+.576,h-.382,.421,y+.719,{n:4,depth:1.28});
    hood(f,a,h-.394,s+.055,.457,.112,.079);
  }
  for(const s of pair)f.panel(x+s*(u+.116)-.118,x+s*(u+.116)+.117,z+.414,y+.719,0,shell);
  mould(f,x,y-.779,r-.254,1.394,.214,.224,7);
  florets(f,x-.247,x+.247,y+.132,.122,1,.384);
  for(const s of pair){
    const a=x+s*(r-.061);
    f.ledge(a-.172,a+.172,z-.533,y+.844,-.519,.339,pilaster);
    band(f,a-.211,a+.211,y+.599,.391,.231);
  }
  if(flat){
    f.ledge(x-r-.183,x+r+.183,y+.716,tip,-1.677,.134,pilaster);
    band(f,x-r-.197,x+r+.197,tip-.138,.229,.266);
    band(f,x-r-.294,x+r+.294,tip-1.112,.276,.257);
    florets(f,x-r+.034,x+r-.034,tip-.65,.141,8,.588);
  }else{
    const a=x-r-.153,b=x+r+.153,h=y+.721;
    tri(f.at(b,h,.061),f.at(a,h,.061),f.at(x,tip,.061),pilaster);
    tri(f.at(a,h,-.881),f.at(b,h,-.881),f.at(x,tip,-.881),bed);
    for(const k of [a,b]){
      const points=[f.at(k,h,.11),f.at(x,tip,.11),f.at(x,tip,-.887),f.at(k,h,-.887)];
      quad(...(k===a?points.reverse():points),cap);
      rod(f.at(k,h,.161),f.at(x,tip,.161),.109,edge,7);
      rod(f.at(k,h+.106,.137),f.at(x,tip+.105,.137),.094,bed,7);
    }
  }
}
function frieze(f,a,b,z,t,rich){
  const n=rich?7:5;
  f.ledge(a,b,z,t,-.433,.058,pilaster);
  const lo=t-.957;
  band(f,a,b,lo,.137,.192);
  band(f,a,b,t-.083,.179,.176);
  const gap=(b-a-.571)/n;
  f.panel(a+.269,b-.271,lo+.121,t-.167,.066,bed);
  florets(f,a+.286,b-.285,lo+.439,.081,n,Math.min(.669,gap*.934));
  for(let i=0;i<=n;i++){
    const x=a+.285+i*gap;
    f.ledge(x-.028,x+.029,lo+.075,t-.126,.058,.107,cap);
  }
  if(t-z>1.49){
    const w=(b-a-.413)/n;
    for(let k=0;k<n;k++){
      const u=a+.201+(k+.5)*w;
      hood(f,u,lo-.443,w*.384,.211,.133,.067,.078,3);
      f.ledge(u+w*.334,u+w*.419,z+.052,lo-.419,.054,.141,shell);
    }
  }
}
function storey(f,x,width,z,lo,spring,rise,h,opt) {
  const {r=.624,blindRow='',k=0,shade=false,high=false,rich=false,
    fan=false,light=false,low=false,base=false}=opt;
  const ap=r+.184,w=2*ap;
  const a=x-width*.5,b=x+width*.5;
  f.panel(a,b,z,lo,0,base?bed:shell);
  f.panel(a,x-w,lo,h,0,pilaster);
  f.panel(x+w,b,lo,h,0,pilaster);
  if(base&&rich){
    for(let u=a+.531;u<b-.01;u+=1.19)f.panel(u-.006,u+.006,z,lo,.006,soot);
  }
  for(let i=0;i<2;i++){
    const u=x+(i?ap:-ap);
    const cover=blind[Number(blindRow[2*k+i])]||0;
    lancet(f,u,r,lo,spring,rise,h,{divider:base?.658:low?.598:.41,
      plane:base?-.268:low?-.272:-.244,n:rich?5:3,
      depth:base?1.211:low?2.02:1.587,cover,light:light&&i===0});
    if(rise){
      if(rich)mould(f,u,spring,r+.058,rise+.047,.078,.128,5);
      else hood(f,u,spring,r+.072,rise+.049,.093,.094,.21,3);
    }
    if((low||high)&&rich){
      for(const s of pair){
        const j=u+s*(r+.057);
        f.ledge(j-.033,j+.033,lo,spring,-.014,.082,pilaster);
        f.panel(j-.013,j+.014,lo+.029,spring,.088,edge);
      }
    }
  }
  if(!base){
    f.ledge(x-.087,x+.087,lo-.011,spring+.014,-.173,.057,pilaster);
    if(rich&&!rise){
      f.panel(x-w,x+w,lo-.306,lo-.288,.014,mat);
      f.panel(x-.006,x+.008,z+.04,lo-.211,.013,jamb);
    }
  }
  if(fan){
    const rr=w+.036;
    const height=rise+.465;
    mould(f,x,spring,rr,height,.128,.187,6);
    for(const s of pair){
      florets(f,x+s*.165-.093,x+s*.165+.093,spring+rise+.16,.117,1,.165,true);
      const count=low?4:3;
      for(let p=0;p<count;p++){
        const t=s*(.19+.76*(p+.49)/count),a=x+t*rr;
        const y=spring+crown(t,height,.27)-.089;
        florets(f,a-.071,a+.071,y,.137,1,.147,true);
      }
    }
  }
}
function bottom(f,x,width,rich,end,exposed,low,gate){
  if(gate){entrance(f,x,width,gate);return;}
  const a=x-width*.5,b=x+width*.5;
  const r=Math.min(.629,width*.161);
  storey(f,x,width,.054,.409,1.843,0,2.15,{base:true,rich,r:r*.934});
  band(f,a,b,2.133,.178,.326);
  band(f,a,b,2.35,.119,.129);
  const high=end&&rich;
    const v=high?.676:.457;
  storey(f,x,width,2.15,2.59,5.318,v,6.869,
    {low:true,r,rich,high,fan:!high,light:low&&exposed});
  if(end&&rich){
    for(const s of pair){
      const u=x+s*(r+.184);
      hood(f,u,5.339,r+.097,.859,.112,.084,.334,6);
      florets(f,u-.103,u+.103,6.109,.116,1,.229,true);
    }
  }
  band(f,a,b,6.463,.211,.237);
  band(f,a,b,6.713,.257,.186);
  if(low){
    frieze(f,a,b,6.859,7.752,false);
    f.ledge(a,b,7.665,7.798,-.374,.243,lead);
  }
}
export function lowerLink(f,n){
  const step=f.width/n;
  for(let j=0;j<n;j++){
    const a=j*step;
    bottom(f,a+step/2,step,true,false,j===0,true,false);
    for(const u of j===n-1?[a,a+step]:[a])flutes(f,u,.108,7.736,.226,.229);
  }
}
// Each wing lists its true number of bays. Keep the wider end bays,
// the four-lit attic, the later west range and east bridge distinct.
export function elevation(f,opt){
  const {n,end=false,outer=false,gate='',bridge=false,open=false,south=false,
    face=-1,h=27.472,atticFlat=false,side=false,skip=0}=opt;
  const rich=end||outer,step=f.width/n;
  for(let k=0;k<n;k++){
    const a=k*step,b=a+step,x=a+step*.5;
    const mid=end&&k===1,entry=mid&&gate,lat=bridge&&k===1;
    const isHidden=skip===1?k===0:skip===-1?k===n-1:false;
    if(!isHidden&&!lat)bottom(f,x,step,rich,end,outer,false,entry);
    if(lat){
      f.panel(a,b,.059,3.347,0,shell);
      f.panel(a,b,3.347,6.869,0,groove);
      band(f,a,b,2.17,.147,.254);
      band(f,a,b,3.329,.209,.311);
    }
    const r=Math.min(end?.682:.631,step*.151);
    const levels=[entry?7.716:isHidden?7.599:6.869,10.984,14.883,18.776,22.563,26.134];
    for(let j=0;j<5;j++){
      const lo=j===0?entry?8.278:isHidden?7.913:7.309:levels[j]+.428;
      const spring=j===4?25.018:levels[j+1]-.741;
      const arch=j===4?(mid?.414:.381):0;
      const blindRow=face>=0?blindWest[face][j]:south?blindSouth[j]:'';
      storey(f,x,step,levels[j],lo,spring,arch,levels[j+1],{
        r,rich,high:j===4,fan:j===4&&rich&&!mid,
        blindRow,k:south?k+side:k,light:j===1&&outer&&(k===2||mid),
      });
    }
    if(mid){
      attic(f,x,26.132,step*.449,atticFlat);
      for(const s of pair){
        const u=x+s*step*.473;
        f.ledge(u-step*.029,u+step*.029,26.117,h+.723,-.151,.094,pilaster);
      }
    }else{
      const t=end?28.614:outer?27.583:h+.43;
      frieze(f,a,b,26.131,t,end);
    }
    for(const u of k===n-1?[a,b]:[a]){
      if(end||outer){
        const radius=end?.493:.292;
        flutes(f,u,isHidden?7.361:.084,end?28.519:27.46,radius,end?.254:.141);
        if(end){
          const sign=u<x?1:-1;
          for(const d of [2.226,6.661,26.187,27.616,28.458])
            band(f,u-radius-.063,u+radius+.063,d,.39,.186);
          florets(f,u-.252,u+.252,26.618,.289,1,.459,true);
        }
      }else{
        f.ledge(u-.188,u+.188,isHidden?7.291:.061,h+.414,-.078,.064,pilaster);
        f.panel(u-.014,u+.014,7.263,h+.312,.071,jamb);
      }
    }
  }
  const z=end?28.633:outer?27.601:h+.441;
  if(end){
    for(const a of [0,2*step])f.ledge(a-.366,a+step+.059,z-.066,z+.063,-.592,.296,lead);
    f.ledge(-.314,f.width+.311,h-.319,h+.076,-.411,.217,bed);
  }else f.ledge(-.093,f.width+.094,z-.082,z+.061,-.557,.237,lead);
}
