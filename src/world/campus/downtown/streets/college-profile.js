// College, road and tram survey control sections. Widths reflect both
// municipal road edges away from the flared intersection corners.
// At 659 preserve the existing terminal section of the College campus.
export const sections=[
 // EOR 20087 south 664.565–679.198 and north 663.044–679.442.
 // Retain both ends of the western joint and ease back to the survey,
 // with a local relief at 129359 for its 388 mm foot. Both original
 // support locations (129359 and 129360) are preserved.
 [659,-410.785,-390.545,.174],[661,-410.448,-390.866,.174],
 [663,-409.884,-391.472,.174],[665,-409.296,-392.078,.174],
 [667,-408.942,-392.355,.174],[669,-408.857,-392.375,.174],
 [671,-408.838,-392.553,.174],[673,-408.819,-392.354,.174],
 [675,-408.801,-392.315,.174],[679,-408.97+20/156,-392.34,.174],
 [707,-408.97+48/156,-392.09,.174],[752,-408.29,-391.86,.174],
 [815,-407.97,-391.48,.174],[883,-407.58,-391.08,.174],
 [920,-407.34,-390.84,.174],[986,-406.87,-390.32,.174],[1044,-406.2,-389.7,.174],
 [1106,-405.45,-388.98,.174],[1179,-404.88,-388.44,.174],
 [1217.5,-404.88,-388.44,.174],[1234,-404.74,-388.2,.174],
 [1284,-404.74,-388.2,.174],[1291,-405.14,-388.55,.174],
 [1310,-406.79,-390.22,.174],[1314,-407.16,-390.61,.174],
 [1327,-409.60,-392.41,.174],[1353,-409.60,-393.03,.174],
 [1376,-409.57,-393.01,.201],[1432.6,-409.69,-393.13,.201],
 [1451.76,-408.34304,-394.78304,.201]
];
export function sectionAt(x){
  if(x<=659)return sections[0];
  for(let i=1;i<sections.length;i++){
    const [r,d,e,k]=sections[i];
    if(x>r)continue;
    const [l,b,t,h]=sections[i-1],f=(x-l)/(r-l);
    return [x,b+(d-b)*f,t+(e-t)*f,h+(k-h)*f];
  }
  return sections.at(-1);
}
const unit=a=>Math.min(1,Math.max(0,a));
export const armGrade=y=>.105+.069*unit((y+456)/43);
export function collegeZ(x,y){
 if(y< -413)return armGrade(y);
 return x<=1353?.174:x>=1376?.201:.174+.027*(x-1353)/23;
}
export function railZ(x,y){
 const z=collegeZ(x,y);
 return z+.019-.002*unit((667-x)/8)+
   (y< -413?(x<900?.0056:.0055)*unit((-413-y)/21.52):0);
}
export function contactZ(x,y){
 const h=5.923+.179*unit((681-x)/22)-.032*unit((x-1423)/28.76);
 return h+((x<900?5.828:5.819)-h)*unit((-410-y)/24.52);
}


// Same apertures are used in the offline strips and in the foot solver.
// City edge survey. Both flared mouths are wider than the approach;
// the last 2.92 m on Stowe Way connect to college-ground.js.
export const armSections=[
 [-456,1200.73,1212.33,.105,.215],
 [-440,1200.34,1212,.148,.203],[-430,1200.10,1211.79,.153,.199],
 [-420,1199.83,1211.59,.153,.193],[-415,1199.73,1211.5,.153,.19],
 [-412,1199.65,1211.47,.153,.186],[-410,1199.2,1211.67,.159,.182],
 [-408.43,1198.56,1212.34,.164,.182],[-407,1197.71,1213.3,.169,.182],
 [-405.8,1196.33,1214.63,.172,.182],[-404.88,1194.18,1216.7,.174,.182],
 [-388.44,1193.17,1216.91,.174,.182],[-387.75,1194.8,1214.97,.176,.184],
 [-386.77,1196.03,1213.43,.18,.187],[-386.14,1196.59,1211.67,.182,.189],
 [-385.52,1196.82,1209.78,.184,.19]
];
export const southMouths=[[686.76,699.47],[930.62,944.1],[951.22,964.77],[1194.18,1216.7]];
export const northMouths=[[930.62,944.1],[951.22,964.77],[1193.17,1216.91],[1321,1353]];
export const enters=(x,list)=>list.some(([l,r])=>x>l&&x<r);
export function armAt(y){
 const q=armSections;
 if(y<=q[0][0])return q[0];
 for(let i=1;i<q.length;i++){
   if(y>q[i][0])continue;
   const [b,l,r,z,t]=q[i-1],[a,h,k,w,u]=q[i],f=(y-b)/(a-b);
   return [y,l+f*(h-l),r+f*(k-r),z+f*(w-z),t+f*(u-t)];
 }
 return q.at(-1);
}
export const elizabethZ=y=>armAt(y)[3];
export function inElizabeth(x,y){
 if(x<1193.17||x>1216.91||y> -385.52||y< -456)return false;
 const [,l,r]=armAt(y);
 return x>=l&&x<=r;
}
export const signals=[
 // Survey POLE object ID, centre, projected arm direction, sign, facing
 // (in quarter turns). Main trolley span poles have separate IDs.
 [135544,924.242,-409.177,1,'UNIVERSITY AVE',1],
 [135550,928.496,-413.093,-1,'COLLEGE ST',2],
 [135551,947.815,-413.489,1,'COLLEGE ST',2],
 [135556,968.318,-412.975,1,'COLLEGE ST',2],
 [135557,973.536,-408.813,-1,'UNIVERSITY AVE',-1],
 [135546,922.598,-389.955,-1,"QUEEN'S PARK",1],
 [135547,926.983,-385.946,1,'COLLEGE ST',0],
 [135554,947.993,-386.155,-1,'COLLEGE ST',0],
 [135563,967.662,-385.217,-1,'COLLEGE ST',0],
 [135634,1194.403,-387.171,-1,'DR EMILY STOWE WAY',1],
 [135635,1198.855,-412.706,-1,'COLLEGE ST',2],
 [135636,1213.03,-413.638,1,'COLLEGE ST',2],
 [135637,1197.791,-379.271,1,'COLLEGE ST',0],
 [135638,1213.708,-381.001,-1,'COLLEGE ST',0]
];
export const lights=[
 // City pole 129578. Survey point 929.368,-416.993 falls outside
 // the measured trunk. Base of the taper through 12 return samples
 // (median radial error 26 mm); the head leans south.
 [129578,929.664,-416.953,1],[135555,965.772,-418.729,-1],
 [135548,929.005,-380.876,1]
];
export function collegeFloor(x,y){
 if(x<659||x>1451.76||y< -456||y> -321.83)return;
 if(x>=1190&&x<=1220){
   if(y> -385.52&&y<= -343.1&&x>=1196.82&&x<=1209.78)return .184;
   if(y<=-404.88||y>=-388.44&&y<=-385.52){
     const [,l,r,z,t]=armAt(y);
     if(x>=l&&x<=r)return z;
     if(x>=1192.83&&x<l||x>r&&x<=1217.5)return t;
   }
 }
 if(x>929.31&&x<966.03&&y>-414.03&&y< -383.999){
   const [,south,north]=sectionAt(x);
   if(y>=south&&y<=north)return .174;
   if(x>=944.1&&x<=951.22){
     if(y>=-412.63)return .182;
   }else return .167;
 }
 if(y<-415.08||y> -383.01)return;
 const [,south,north,z]=sectionAt(x);
 if(y>=south&&y<=north){
   // The centre island ends north of the intersection. Leave the
   // underground platforms and bridges to the appropriate site solver.
   return z;
 }
 if(x>1353)return;
 if(y<south&&y>south-4.04&&x<1230&&!enters(x,southMouths)){
   if(x>879.8&&x<925.18&&y< -410.54)return;
   return .182;
 }
 if(y>north&&y<north+4.04&&!enters(x,northMouths))return .182;
}

