// Ideal Lofts, 301 Markham / 457–463 College. The Campus clip retained
// two penthouses but lost the occupied storeys beneath. Use the original
// regional survey rings from assets/skyline.json, scaled dm -> metres.
// Reconcile the 10 cm difference along one shared mechanical roof edge.
import {M,v,Front,shift,faces,plate,quad,rod,metal,ash,zinc,letters,reveal,limestone,pole,B,aluminium} from '../park-east/common.js';
import {opening,vent,condenser,duct} from '../survey/lab-fittings.js';
const street=[[-547.4,-406.2],[-569.8,-406.3],[-569.8,-410.1],[-569.8,-414.5],[-580.7,-414.5],
  [-580.8,-394.9],[-582,-395],[-582,-390.1],[-547.4,-389.9]];
const upper=[[-580.7,-409.7],[-580.8,-390.8],[-554.6,-390.7],[-554.6,-391.8],[-547.9,-391.8],
  [-547.9,-403.1],[-556.53,-403.1],[-569.795,-403.15],[-569.77,-410.06],[-572.3,-410.1],[-572.2,-412],
  [-579.4,-412],[-579.4,-412.8],[-580.7,-412.8],[-580.7,-411.4],[-582.8,-411.4],[-582.8,-409.7]];
const terracotta=new M(0xab654b,.0215),brick=new M(0xb1735b,.0215),sand=new M(0xdbd0bd,.0216);
const sash=new M(0x6d817f,.474),clear=new M(0x709499,-6),bar=new M(0x8ea5a7,-7);
const logo=new M(0xc43326,.31),mat=new M(0x888382,.126);
function frame(f,a,b,z,h,panes,recess=.172){
  reveal(f,a,b,z,h,{plane:-recess,depth:1.785,frame:sash,glass:clear,divisions:panes,transom:.346,sill:false});
  for(let i=0;i<=panes;i++){
    const x=a+(b-a)*i/panes;
    f.ledge(x-.031,x+.031,z,h,-recess-.03,.053-recess,metal);
  }
  f.ledge(a-.031,b+.031,z-.076,z+.038,-recess-.038,.064,sand);
}
function deck(f,a,b,z,d){
  f.ledge(a,b,z-.183,z+.058,-.266,d,ash);
  const n=Math.ceil((b-a)/1.18);
  for(let i=0;i<n;i++){
    const x=a+i*(b-a)/n,u=a+(i+1)*(b-a)/n;
    f.panel(x+.014,u-.014,z+.091,z+1.103,d-.058,bar);
    f.ledge(x,x+.024,z+.039,z+1.178,d-.09,d-.014,sash);
  }
  f.ledge(a,b,z+1.077,z+1.14,d-.114,d+.018,metal);
}
function pharmacy(f,i){
  const w=f.width;
  if(i===3){
    // Recessed garage and service wicket on the south return.
    f.panel(0,w,-.105,5.384,0,brick);
    f.ledge(.552,6.586,.121,3.516,-.063,.104,metal);
    for(let y=.258;y<3.434;y+=.156)f.ledge(.655,6.483,y,y+.051,.089,.148,zinc);
    vent(f,7.015,10.106,2.685,3.821);
    f.ledge(7.114,8.531,.138,2.552,-.03,.072,metal);
    f.ledge(7.219,7.262,1.252,1.371,.071,.108,aluminium);
    f.ledge(.105,w-.127,4.635,4.851,-.119,.31,lightStone);
    return;
  }
  const n=({0:5,4:4,6:1,7:6,8:3})[i]||0;
  if(!n){
    f.panel(0,w,-.156,5.384,0,sand);
    return;
  }
  for(let k=0;k<n;k++){
    const a=k*w/n,b=(k+1)*w/n,c=(a+b)/2;
    const door=i===7&&k===3||i===4&&k===2;
    const l=a+.456,r=b-.456,lo=door?.113:.397;
    opening(f,a,b,-.135,5.384,l,r,lo,4.377,sand);
    frame(f,l,r,lo,4.377,door?4:3,door?.715:.227);
    f.ledge(a,a+.229,.176,5.376,-.04,.081,limestone);
    if(door){
      for(const x of [c-.137,c+.104])f.ledge(x,x+.041,.941,1.651,-.729,-.581,aluminium);
      f.ledge(l,r,.073,.122,-.781,.112,lightStone);
      f.ledge(l-.206,r+.206,3.323,3.511,-.789,1.038,metal);
    }
    for(const y of [1.29,2.527,3.791])f.panel(a,l,y,y+.018,.009,ash);
  }
  if(i===7){
    f.ledge(10.168,23.945,4.093,5.146,-.092,.139,lightStone);
    letters(f,'SHOPPERS DRUG MART',17.032,4.239,12.255,.673,.167,logo);
    f.ledge(w-3.851,w-.422,4.171,4.979,-.041,.096,metal);
    letters(f,'457 COLLEGE',w-2.128,4.381,3.019,.324,.119,sand);
  }else if(i===4)letters(f,'301 MARKHAM',w*.62,4.476,4.862,.327,.124,metal);
}
const lightStone=new M(0xbeb9ac,.0214);
function streetLofts(f,i){
  const w=f.width;
  // Four full-height window bands between the shop and the step,
  // then one brick storey and the continuous top glazing.
  for(let j=0;j<4;j++){
    const z=5.384+j*4.829,h=z+4.829;
    if(i===3){
      f.panel(0,w,z,h,0,brick);
      for(const x of [.128,3.623,7.285,w-.171]){
        f.ledge(x-.128,x+.128,z,h,-.168,.179,terracotta);
        for(const y of [z+.486,h-.842])f.ledge(x-.058,x+.058,y,y+.324,.162,.204,ash);
      }
      vent(f,.883,2.771,h-1.519,h-.712);
      f.ledge(0,w,h-.118,h,-.042,.051,lightStone);
      continue;
    }
    const bays=({0:5,1:1,2:1,4:4,6:1,7:6,8:4})[i];
    if(!bays){f.panel(0,w,z,h,0,terracotta);continue;}
    for(let k=0;k<bays;k++){
      const a=k*w/bays,b=(k+1)*w/bays,l=a+.623,r=b-.623;
      const balcony=(i===4&&(k===1||k===2))||i===1||i===2;
      opening(f,a,b,z,h,l,r,z+.347,h-.249,terracotta);
      frame(f,l,r,z+.347,h-.249,i===7?5:3,balcony?.829:.204);
      f.ledge(l-.056,r+.056,h-.208,h+.124,-.169,.087,lightStone);
      if(i===7){
        for(const x of [a+.203,a+.41])for(const y of [z+.302,h-.618])
          f.ledge(x-.045,x+.045,y,y+.287,-.026,.059,lightStone);
        f.panel(l,r,z+3.111,z+3.162,-.123,sash);
      }
      for(const y of [z+1.33,z+2.818])f.panel(a,l,y,y+.019,.012,brick);
      if(balcony)deck(f,a+.123,b-.093,z,1.476);
    }
  }
  f.ledge(0,w,24.611,24.902,-.138,.182,sand);
}
function roofLofts(f,i){
  const w=f.width,n=({0:4,1:5,3:2,4:3,5:2,6:3,7:2,10:2})[i];
  if(!n){
    f.panel(0,w,24.7,31.7,0,brick);
    return;
  }
  for(let j=0;j<2;j++){
    const z=24.7+j*3.5,h=z+3.5;
    for(let k=0;k<n;k++){
      const a=k*w/n,b=a+w/n,d=j?.116:.56;
      opening(f,a,b,z,h,a+d,b-d,z+.203,h-.223,j?sash:terracotta);
      frame(f,a+d,b-d,z+.203,h-.223,4,j?.064:.152);
    }
    if(j&&[0,1,3,4].includes(i))deck(f,0,w,z,.667);
  }
  f.ledge(-.123,w+.133,31.607,31.836,-.19,.789,metal);
}
export function idealWall(f,id,i,z,h){
  const low=Math.max(31.7,z),w=f.width;
  f.panel(0,w,low,h,0,ash);
  if(w>3.47){
    const n=w>9?3:1;
    for(let k=0;k<n;k++)vent(f,k*w/n+.491,(k+1)*w/n-.491,low+.229,h-.245);
  }
  f.ledge(0,w,h-.119,h+.103,-.044,.162,lightStone);
}
export function idealRoof(id){
  if(id===107969){
    condenser(-575.052,-406.441,34,2,2);
    duct(-574.448,-402.819,-574.448,-397.291,34.237,.617);
    duct(-573.831,-397.291,-571.172,-397.291,34.237,.617);
    return;
  }
  faces(street,(f,i)=>{pharmacy(f,i);streetLofts(f,i);});
  faces(upper,roofLofts);
  // The two strips of terrace and the recessed step are exterior. Leave
  // the centre free of the old full-sized roof under the occupied floor.
  plate([street[5],street[6],street[7],street[8],street[0],street[1],upper[7],upper[5],upper[4],upper[3],upper[2],upper[1]],24.7,mat);
  plate([upper[8],street[3],street[4],upper[13],upper[12],upper[11],upper[10],upper[9]],24.7,mat);
  plate([upper[14],upper[15],upper[16],upper[0]],24.7,ash,true);
  plate([...upper.slice(0,7),[-556.55,-396.61],[-569.82,-396.66],[-569.82,-395.96],[-575.74,-395.98],[-575.7,-408.92],[-572.51,-408.91],[-572.51,-410.07],...upper.slice(9)],31.7,mat);
  for(const x of [-565.827,-563.441,-560.831]){
    pole(x,-400.117,32.87,33.609,.239,zinc,8);
    pole(x,-400.117,33.598,33.746,.331,metal,8);
  }
}

