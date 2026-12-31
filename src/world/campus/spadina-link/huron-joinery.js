// Surveyed wall indices and door axes follow the One Address allocations
// in addresses.js. Joinery on Huron and D'Arcy is interpretive, especially
// the private rear entrances. Nothing projects onto a landing below headroom.
import {B,v,rod,quad,tri,arc,ellipse,pipe,paint,cream,brass,lead,iron,wall,
  stone,zinc,ash,glow,ink,glass,oak,slate,limestone,panel,side} from './detail.js';

const firstFloor = {
  140153:{7:['spruce','ivory','indigo','cream'],11:['wine','ivory','bottle','wine']},
  140246:{1:['cream','indigo','ivory','bottle','cream','wine']},
  140914:{7:['bottle','wine'],11:['ivory','cream','indigo'],15:['oak'],19:['green','ivory']},
  140942:{9:['bottle','ivory','cream','leaf','wine','spruce']},
  140945:{6:['wine','ivory','cream','indigo']},
  140987:{8:['cream','sky'],12:['charcoal','ivory']},
  141021:{4:['oak','maroon']},
  141111:{2:['ivory','bottle','cream']},
  141263:{17:['ivory','green'],19:['wine','cream']},
  140993:{14:['oak']},
  141038:{10:['bottle','wine','maroon','maroon','maroon']},
  141042:{4:['leaf','leaf','leaf','bronze','leaf']},
  141062:{1:['spruce','spruce'],15:['wine'],17:['ivory','ivory','ink']},
  141094:{1:['cream','bottle'],5:['wine','cream']},
  141113:{3:['charcoal','ivory']},
  141238:{10:['ivory','bottle','ivory'],12:['wine','bronze'],16:['black','cream','cream','leaf']},
  141258:{1:['ivory','ivory','maroon','cream']},
  141264:{11:['charcoal'],13:['cream','wine'],19:['bottle','cream','cream','indigo','black']},
  140653:{0:['black','bottle','bottle','maroon','maroon','maroon','indigo','indigo','indigo','bronze']},
};
export function openingTrim(id,i,j,trim){
  const colour=firstFloor[id]?.[i]?.[j];
  return colour==='oak'?oak:paint[colour]||trim;
}

function turned(x,d,z,t,finish){
  for(const [bottom,top,r] of [
    [z,z+.086,.082],[z+.086,z+.267,.061],[z+.267,z+.318,.074],
    [z+.318,t-.267,.043],[t-.267,t-.119,.065],[t-.119,t,.092]
  ])rod(v(x,d,bottom),v(x,d,top),r,finish,8);
}
function eave(x,r,t,d,m){
  B(x-r,-d,t,x+r,.074,t+.091,m);
  B(x-r-.052,-d-.044,t+.081,x+r+.051,.136,t+.139,lead);
  for(const s of [-1,1]){
    const p=x+s*(r-.123);
    rod(v(p,-d+.048,t-.022),v(p,-.043,t-.376),.038,m,6);
    B(p-.061,-.079,t-.418,p+.064,.025,t+.046,m);
  }
  B(x-.127,-d*.73,t-.025,x+.127,-d*.41,t+.005,glow);
}
function fan(x,r,t,m){
  arc(x,-.178,t,r,.349,.062,m,20);
  for(let j=1;j<8;j++){
    const a=j*Math.PI/8;
    rod(v(x,-.166,t),v(x+r*Math.cos(a),-.166,t+.341*Math.sin(a)),.013,m,5);
  }
  ellipse(x,-.201,t+.015,.103,.087,brass,9);
}
function surround(x,r,z,t,m){
  for(const s of [-1,1]){
    const a=x+s*r;
    B(a-.084,-.142,z,a+.082,.043,t,m);
    B(a-.048,-.151,z+.261,a+.046,-.131,t-.176,lead);
    for(const b of [z,t-.165])B(a-.112,-.177,b,a+.112,.044,b+.169,cream);
    for(const k of [-1,1])B(a+k*.057-.009,-.17,z+.218,a+k*.057+.008,-.121,t-.197,stone);
  }
}
function dentils(a,b,y,t,trim){
  const n=Math.ceil((b-a)/.202);
  B(a,y,t,b,.046,t+.082,trim);
  for(let i=0;i<n;i++){
    const x=a+(i+.5)*(b-a)/n;
    B(x-.04,y+.026,t-.09,x+.038,y+.174,t+.013,trim);
  }
}
function pediment(x,r,t,m){
  tri(v(x-r,-.282,t),v(x+r,-.282,t),v(x,-.281,t+.446),m);
  for(const s of [-1,1]){
    const u=x+s*r;
    rod(v(u,-.297,t),v(x,-.297,t+.446),.057,cream,5);
    quad(v(u,-.307,t),v(x,-.307,t+.446),v(x,.071,t+.446),v(u,.071,t),slate);
  }
  ellipse(x,-.304,t+.159,.094,.079,lead,10);
  dentils(x-r,x+r,-.269,t-.067,cream);
}
function tiledHead(x,r,t,m){
  for(let j=0;j<11;j++){
    const a=x-r+j*2*r/11;
    B(a,-.188,t,a+2*r/11-.008,.019,t+.199,j===5?limestone:m);
  }
  B(x-r-.045,-.168,t+.201,x+r+.041,.021,t+.26,stone);
}

// Use a flat balcony or lean-to instead of the peaked porch where a
// neighbour's oriel, string course or attic would cut into its roof.
export function porchCap(id,i,j){
  if(id===140880)return i===7||i===55?'hip':i===63?'flat':'turned';
  if(id===140914||id===140916)return i===11||i===17?'flat':'hip';
  if(id===141021||id===141261||id===140987)return 'hip';
  if(id===140945||id===140971)return 'flat';
  if(id===141062&&i===17)return 'hip';
  if(id===141238)return i===12?'hip':'flat';
  if(id===141258||id===141264&&i===19)return 'flat';
  if(id===141094||id===141113)return 'turned';
  return '';
}
export function cap(x,r,t,type,trim){
  if(type==='turned'){
    for(const s of [-1,1])turned(x+s*(r-.189),-.705,1.531,t-.259,trim);
    dentils(x-r,x+r,-.874,t-.29,trim);
    return false;
  }
  if(!type)return false;
  eave(x,r,t-.253,.871,trim);
  if(type==='flat'){
    dentils(x-r,x+r,-.918,t-.195,cream);
    B(x-r-.043,-.927,t-.114,x+r+.043,.041,t-.065,lead);
  }else{
    quad(v(x-r,-.867,t-.148),v(x+r,-.867,t-.148),v(x+r-.383,.042,t+.291),v(x-r+.383,.042,t+.291),slate);
    for(const s of [-1,1]){
      tri(v(x+s*r,-.871,t-.148),v(x+s*r,.041,t-.148),v(x+s*(r-.383),.041,t+.292),slate);
      rod(v(x+s*r,-.869,t-.146),v(x+s*(r-.383),.041,t+.296),.031,lead,6);
    }
  }
  return true;
}
export function porchDetail(id,i,j,a,b,t,c){
  if(!firstFloor[id]||!['p','d'].includes(c))return false;
  const x=(a+b)*.5,w=b-a,r=Math.min(.791,w*.43),z=c==='p'?.711:.309;
  const top=Math.min(t-.245,z+2.426);
  switch(id){
    case 140993:
      surround(x,.647,z,top+.041,limestone);
      eave(x,r+.092,top+.071,.801,oak);
      pediment(x,r,top+.233,wall.ox);
      break;
    case 141038:
      if(j===0){
        surround(x,.663,z,top+.046,paint.spruce);
        fan(x,.64,top+.129,limestone);
      }else{
        eave(x,r+.043,top+.111,.651,paint.wine);
        tiledHead(x,r-.062,top+.26,wall.brown);
      }
      break;
    case 141042:
      if(j===2){
        surround(x,.612,z,top,wall.cream);
        pediment(x,r,top+.158,paint.spruce);
      }else{
        // Second entrance has a storm frame, separate from the wood leaf.
        for(const p of [x-.494,x+.502])B(p-.034,.011,z,p+.032,.072,top-.039,iron);
        panel(x-.46,x+.469,.044,z+.21,top-.169,glass);
        for(const h of [z+.154,z+.879,top-.207])B(x-.489,-.013,h,x+.493,.064,h+.074,iron);
        B(x-.438,-.071,z+.955,x-.29,.013,z+1.003,brass);
        tiledHead(x,r,top+.017,wall.ox);
      }
      break;
    case 141062:
      if(i===15)surround(x,.642,z,top+.052,wall.honey);
      if(i===1)dentils(x-r,x+r,-.848,top-.104,cream);
      if(i===17)for(const s of [-1,1])turned(x+s*(r-.056),-.653,1.52,top-.198,paint.ivory);
      break;
    case 141094:
      if(i===1){eave(x,r,top+.053,.692,paint.bottle);fan(x,.55,top+.221,cream);}
      else for(const s of [-1,1])arc(x+s*.536,-.769,top-.423,.149,.148,.021,cream,14,0,Math.PI*2);
      break;
    case 141113:
      if(c==='d'){surround(x,.639,z,top,wall.brown);tiledHead(x,.734,top+.021,wall.clay);}
      else for(const s of [-1,1])rod(v(x+s*.795,-.729,top-.619),v(x+s*.471,-.729,top-.139),.044,cream,5);
      break;
    case 141238:
      if(i===16&&j===0)pediment(x,r,top+.212,wall.honey);
      if(i===16&&j===3){surround(x,.641,z,top,stone);fan(x,.614,top+.175,lead);}
      if(i===12&&j===1)eave(x,r,top+.053,.647,paint.spruce);
      break;
    case 141258:
      if(c==='d'){
        tiledHead(x,r,top+.05,wall.brown);
        for(const s of [-1,1])B(x+s*.639-.041,-.132,z,x+s*.639+.039,.092,top+.034,stone);
      }else{
        for(let k=-3;k<=3;k++)rod(v(x+.21*k,-.914,top+.064),v(x+.21*k,.034,top+.091),.018,zinc,5);
      }
      break;
    case 141264:
      if(c==='d'&&j===3){fan(x,.686,top+.14,wall.cream);surround(x,.653,z,top,stone);}
      else if(c==='d')eave(x,r,top+.063,.461,iron);
      else if(i===19)dentils(x-r,x+r,-.244,top-.041,cream);
      break;
    case 140653:
      if(i===0){
        eave(x,r+.17,top+.094,.507,j<4?lead:paint.bottle);
        if(j===3||j===6)surround(x,.633,z,top,wall.brown);
      }
      break;
  }
  return true;
}

export function rowDetails(id,i,w,h){
  if(id===141157&&i===11){
    // Freight shed, Glasgow. Fire ladder and roof landing clear the roller shutter.
    const x=w-.871;
    for(const p of [x-.265,x+.265]){
      pipe(p,-.24,1.264,h+.833,.027,iron,7);
      for(let z=1.442;z<h;z+=1.743)B(p-.033,-.248,z,p+.038,.016,z+.076,lead);
    }
    for(let z=1.439;z<h+.08;z+=.302)B(x-.259,-.261,z,x+.255,-.218,z+.043,iron);
    B(x-.379,-.451,h,x+.389,.416,h+.082,lead);
    for(const z of [.76,1.049,1.822,3.313])B(w*.437,-.138,z,w-.382,.081,z+.031,wall.ox);
    const p=w*.581;
    B(p-.486,-.159,1.345,p+.479,.031,2.435,iron);
    for(let k=0;k<12;k++)B(p-.429,-.211,1.443+k*.077,p+.423,-.135,1.476+k*.077,zinc);
    pipe(p+.698,-.159,.618,h+.472,.066,lead,7);
    for(let z=.763;z<h;z+=1.306)B(p+.598,-.224,z,p+.796,.024,z+.044,iron);
  }
  if(id===141158&&i===6){
    const p=w*.709;
    B(p-.951,-.174,1.288,p+.952,.11,2.694,lead);
    for(let k=0;k<8;k++){
      const x=p-.809+k*.224;
      B(x-.071,-.239,1.349,x+.067,-.138,2.637,zinc);
    }
    B(p-.997,-.292,2.69,p+1.011,.042,2.781,iron);
    B(p-.783,-.094,3.165,p+.726,.947,h+.316,ash);
    for(let z=3.244;z<h+.28;z+=.265)B(p-.829,-.129,z,p+.823,.728,z+.031,lead);
    for(const s of [-1,1])pipe(p+s*.51,-.018,h+.252,h+.842,.133,zinc,9);
  }
  if(id===141038&&i===10||id===141042&&i===4){
    const start=id===141038?w*.384:0,end=id===141038?w:w*.383;
    B(start,-.097,.133,end,.042,.432,stone);
    for(const z of [.561,h-.41])B(.029,-.103,z,w-.032,.044,z+.059,id===141038?wall.honey:wall.ox);
    if(id===141038)dentils(.038,w-.082,-.197,h-.192,wall.brown);
  }
}
