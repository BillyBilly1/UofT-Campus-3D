// Intact Centre. Surveyed single returns at 94.36, 98.01, 98.92,
// 100.3–100.75 and 102.22 m CGVD2013. The municipal pedestrian levels
// are relative to the LOWER concourse. Keep the upper and lower approaches
// alive at the same XY. Campus has a level datum on University Avenue.
import {yardEdge,softLayer} from './hydro-yard.js';
import {lower,columns,well,pits,benches} from './hydro-cut.js';
import {inside,edge} from '../../../../simulation/campus/downtown/spatial.js';
export const hydroOpening=[870,-505.68,923.98,-422];
// Southwest entrance to Queen's Park. Two concave sections in the
// point cloud face away from the College landing. Only the surveyed
// exterior is walkable. The east portal represents the concourse limit.
export const subwayOpening=[886.394,-418.38,923.363,-415.161];
export const westFloor=-1.436,eastFloor=-3.392;
export const stationRoutes=[
 [910.968,907.878,-418.38,-415.161,westFloor,10],
 [916.331,922.443,-418.38,-417.047,eastFloor,22],
 [916.331,922.443,-417.047,-416.101,eastFloor,21],
 [916.331,922.443,-416.101,-415.161,eastFloor,21]
];
export const stationReturn=.238;
export function stairReturn(g,side){
 return side<0&&g.name==='connector'?.116:.239;
}
// Platform rail centrelines, including the 238 mm returns beyond the
// first and last risers. Share this set with the actual tubular members.
export function stationGrips(i){
 const [,,l,r]=stationRoutes[i];
 return i===0?[l+.061,-416.759,r-.069]:i===1?[l+.087]:i===2?[l,r]:[r];
}
export const stationWalls=[
 [[886.38,-418.375],[923.359,-418.375],[923.359,-415.147],[916.303,-415.147]],
 [[886.38,-418.375],[886.38,-415.18],[910.553,-415.18]],
 [[910.553,-415.18],[910.553,-411.126],[886.328,-411.126],[886.328,-415.18]],
 [[910.553,-411.126],[911.392,-411.126]],
 [[916.477,-411.126],[917.164,-411.126],[917.164,-415.147]],
 [[913.752,-411.126],[914.002,-411.126]],
 [[916.123,-417.047],[922.734,-417.047]],
 [[916.123,-416.101],[922.734,-416.101]],
 ...stationRoutes.flatMap(([a,b],i)=>{
   const reach=i>1?.281:stationReturn,dx=Math.sign(b-a)*reach;
   return stationGrips(i).map(y=>[[a-dx,y],[b+dx,y]]);
 }),
 [[917.851,-410.966],[917.881,-410.966]]
];
export const street=.202, main=1.923, low=-2.287, mid=-1.377, court=-5.937;
export const nY=-428.95,sY=-460.04,end=-471.96;
// South edge of the portal roof is at -419.271. The higher office
// approach runs outside that projection, beside a stone parapet.
export const upperMouth=920.214, upperCorner=-419.371;
// Measured east retaining faces south of the subway entrance. The
// southern clipped hedge is shallower than the northern rounded hedge.
export const hedgeFront=[
  [920.842,-428.812,923.363,-425.892],
  [920.842,-425.892,923.363,-422.112]
];
export const headwall=[886.38,upperCorner,923.363,subwayOpening[1]];
const eastStep=upperCorner-1.019, eastEdge=eastStep-1.019;
export const connectors=[902.716,-460.704,918.976,-459.288];
export const pharmacy=[[917.022,-501.875],[917.022,-497.618],[913.956,-494.86],[910.206,-501.873]];

export const bays=[-433.4,-445.65,-457.33];
export const upperDoor=[[885.5,-469.12],[885.5,-461.54]];
export const upperProjection=[lower[53],...upperDoor,lower[0]];
export const portal=[ [879.39,-458.96],[879.39,-455.33],[876.818,-455.33],[876.364,-458.96] ];
// Use the measured stair axis. Rise and tread counts are fitted between
// the landings, with a continuous accessible sloping route in the south.
export const flights=[];
function step(x0,y0,x1,y1,width,z,t,count,name,cycle=0){
 const w=Math.hypot(x1-x0,y1-y0),dx=(x1-x0)/w,dy=(y1-y0)/w;
 flights.push({x0,y0,x1,y1,width,z,t,count,name,cycle,w,dx,dy});
}
for(const y of bays) {
 const width=y< -456?3.692:4.216;
 step(914.24,y,917.32,y,width,low,mid,6,'garden');
 step(920.72,y,923.68,y,width,mid,street,10,'avenue');
}
step(905.855,-464.095,898.175,-464.095,5.785,mid,main,20,'intact',1);
// Keep the measured centre point of the College steps. The western cheek
// must stay east of the 1.52 m support at (882.736, -425.412).
step(885.06,-430.126,885.06,-422.453,2.864,low,main,25,'college');
step(877.38,-411.85,877.38,-415.551,2.736,street,main,11,'collegeW');
step(923.001,eastStep,upperMouth,eastStep,2.038,street,main,11,'collegeE');
step(918.82,-428.7,918.82,-424.07,3.631,mid,main,20,'north');
step(920.926,-499.927,923.945,-499.927,3.365,mid,street,10,'pharmacy');
step(921.343,-468.606,923.68,-468.606,2.316,mid,street,10,'side');
step(923.04,-471.449,923.04,-486.677,1.867,mid,street,0,'south');
step(904.63,-459.996,918.976,-459.996,1.416,low,mid,0,'connector');
step(918.835,-493.441,923.952,-493.441,2.997,main,street,11,'east');
export const terrace=[
 [872.04,-422.0],[922,-422],[922,-428.95],[886.492,-428.95],[883.628,-427.06],[879.7,-427.06],
 [879.7,-455.032],[888.711,-455.032],[892.12,-460.611],[898.175,-460.611],[898.175,-469.86],
 [906.34,-472],[921.598,-472],[921.598,-491.91],[918.835,-491.91],[918.835,-494.97],
 [915.419,-494.97],[898.526,-507.4],[871.04,-469.66]
];
export const upperCuts=[
 [[883.628,-422.453],[886.492,-422.453],[886.492,-430.126],[883.628,-430.126]],
 [[917.004,-424.07],[920.636,-424.07],[920.636,-428.7],[917.004,-428.7]]
];
export const lowDeck=[[870,-422],[923.98,-422],[923.98,-505.68],[870,-505.68]];
// These extents also generate the visible plates. Neither longitudinal ramp
// shares any area with a horizontal finish above its tread.
export const middle=[
 [898.175,end,923.68,-469.764],
 [898.175,-469.764,921.343,-467.448],[898.175,-467.448,923.68,connectors[1]],
 [898.175,connectors[1],connectors[0],sY],
 [connectors[2],connectors[1],923.68,connectors[3]],
 [917.32,connectors[3],920.72,-422],
 [870,-505.68,920.926,-497.85],
 [870,-497.85,921.712,end],
 [921.712,-486.677,922.106,end],
 [922.106,-471.449,923.68,end]
];
export const cheeks=[[-459.288,-459.176],[-455.484,-447.758],[-443.542,-435.508],[-431.292,-422]];
export const lips=[
 [923.68,-471.449,923.98,-422],
 [921.712,-497.85,923.98,-486.677],
 [920.926,-498.2445,923.98,-497.85],
 [920.926,-505.68,923.98,-501.6095],
 [923.945,-501.6095,923.98,-498.2445]
];
export const borders=[
 [874.65,-422,922,eastEdge],
 [874.65,eastEdge,upperMouth,upperCorner],
 [874.65,upperCorner,884.057,-415.551]
];
export const seatSites=benches.map(([x,y])=>[x,y,x<915&&y> -460?low:mid, x<913&&y< -460]);
export const plusOne=[
 // railings above the garden, north stairs and lower walk.
 [[879.703,-428.9],[879.703,-455.03],[888.71,-455.03],[892.12,-460.61],[898.175,-460.61]],
 [[898.175,-468.15],[898.175,-469.86],[906.34,-472],[921.598,-472],[921.598,-491.91],[918.835,-491.91]],
 [[886.492,-428.941],[916.927,-428.941]],
 [[922,-422.133],[922,eastEdge],[920.232,eastEdge]],
 [[879.72,-427.06],[883.628,-427.06]],
 [[upperMouth,upperCorner-.013],[884.055,upperCorner-.013],[884.055,-415.568],[878.749,-415.568]],
 [[876.011,-415.568],[874.662,-415.568],[874.662,-422]],[[915.419,-494.97],[918.835,-494.97]]
];
export const rails=[
 [[902.716,-460.041],[902.716,-460.704],[904.63,-460.704]],
 [[898.175,sY],[902.716,sY]],
 [[922.121,-471.45],[922.121,-486.676]],
 [[923.944,-471.45],[923.944,-485.63]]
];
export const fronts=[[[886.492,nY],[917.004,nY]],[[920.635,nY],[922.07,nY]],
 [[898.175,-461.074],[905.85,-461.074]],[[898.175,-467.125],[905.85,-467.125]],
 [[905.84,-471.98],[921.598,-471.98]],[[921.598,-471.98],[921.598,-490.87]]];
export const pharmacyCheeks=[[[917.022,-501.6095],[920.926,-501.6095]],[[917.022,-498.2445],[920.926,-498.2445]]];
export const retainers=[
 [[920.926,-505.68],[920.926,-501.61]],
 [[920.926,-498.245],[920.926,-497.85],[921.712,-497.85],[921.712,-486.67]],
 [[923.689,-471.442],[923.689,-469.764]],[[923.689,-467.448],[923.689,-459.346]],
 [[917.34,-459.275],[918.976,-459.275]],
 [[906.492,-460.704],[918.976,-460.704]],
 [[914.211,-455.484],[914.211,-447.758]],[[914.211,-443.542],[914.211,-435.508]],
 [[914.211,-431.292],[914.211,-428.95]]
];
export const gardens=[];
for(const [x,y] of pits){
 if(x<905 && y< -435)continue;
 const north=y> -428;
 const z=north?main:x>920.72&&y>-459.176?street:mid;
 const w=north?1.47:1.081,d=north?1.047:1.251;
 // Contain the stone lip inside the retained wall of the sunken walk.
 const west=z===street?Math.max(920.791,x-w):x-w;
 gardens.push([west,y-d,x+w,y+d,z,x,y]);
}
export const poles=[[909.037,-451.32],[910.27,-451.37]];
export function aboveTerrace(x,y){
 return inside(x,y,terrace)&&!upperCuts.some(p=>inside(x,y,p));
}
const span=(x,y,g)=>[(x-g.x0)*g.dx+(y-g.y0)*g.dy,(y-g.y0)*g.dx-(x-g.x0)*g.dy];
export function flightHeight(g,u){
 const a=Math.min(1,Math.max(0,u/g.w));
 return g.z+(g.t-g.z)*(g.count?Math.min(1,Math.floor(g.count*a+1)/g.count):a);
}
function onStair(x,y,previous){
 for(const g of flights){
   if(previous<low-.4||g.name==='college'&&previous<low-.2)continue;
   const [u,d]=span(x,y,g);
   if(u<0 || u>g.w || Math.abs(d)>g.width*.5)continue;
   const h=flightHeight(g,u);
   return h;
 }
}
// OSM w1498298999 ends on the closed garden doors *under* the
// northern parapet. The upper path keeps its own rail at the lip.
export const gardenEntry={x:904.527,jamb:1.12,recess:.351,width:2.24,mat:.013};
function approach(x,y,previous){
 const {x:u,jamb}=gardenEntry;
 return Math.abs(x-u)<jamb+.31 && y>=nY-.916 && y<nY+.67 &&
    (previous<low+1.3&&previous>low-1.25||previous===undefined&&y<=nY);
}
function doorHit(x,y){
 const {x:u,jamb,recess}=gardenEntry;
 const d=Math.abs(x-u),r=.239;
 // The side jamb ends at -.031 m. Leave the stone apron in front.
 if(Math.hypot(Math.max(0,jamb-.001-d),Math.max(0,nY-.038-y))<=r)return true;
 if(y>=nY+recess-.052-r)return true;
 if(Math.hypot(Math.max(0,d-.03),Math.max(0,nY+recess-.067-y))<=r)return true;
 return Math.hypot(d-.139,nY+recess-.152-y)<=r+.019;
}
const inArea=(x,y,rects)=>rects.some(([l,b,r,t])=>x>=l&&x<=r&&y>=b&&y<=t);
export function hydroGrade(x,y,previous){
 if(x<870||x>923.98||y> -411.4||y< -505.68)return;
 const h=onStair(x,y,previous);
 if(h!==undefined)return h;
 if(y>=-422){
   if(y>=subwayOpening[1]&&y<=subwayOpening[3]&&x>=subwayOpening[0]&&x<=subwayOpening[2]){
     for(const [a,b,l,r,h,n] of stationRoutes)if(y>=l&&y<=r&&(a<b?x>=a:x<=a)){
       const k=Math.min(n,Math.floor((x-a)*n/(b-a))+1);
       return street+(h-street)*k/n;
     }
   }
   return inArea(x,y,borders)?main:street;
 }
 if(approach(x,y,previous))return low+gardenEntry.mat;
 if(inside(x,y,well))return court+softLayer;
 if(aboveTerrace(x,y)){
   if(previous>main-.55 || (y>nY&&x>886.492&&x<917.001) ||
       (y>nY&&x>920.635&&x<922) || (x<879.701&&y>nY)
       || (y< -461.04&&y> -467.08&&x<898.176) || (y<end&&y> -494.97&&x<921.599))return main;
 }
 if(inArea(x,y,lips))return street;
 if(inArea(x,y,middle))return mid;
 if(x>=914.24&&x<=923.68&&cheeks.some(([a,b])=>y>=a&&y<=b))return x>920.72?street:mid;
 return low;
}
const within=(x,y,p)=>inside(x,y,p)||edge(x,y,p,.239);
function railHit(x,y,items){
 for(const a of items)for(let i=1;i<a.length;i++)if(edge(x,y,[a[i-1],a[i]],.282))return true;
 return false;
}
export function hydroBarrier(x,y,previous){
 if(x<836.91||x>930.32||y< -526||y> -409.79)return false;
 if(x>920.53&&y> -419.23){
   if(Math.abs(x-928.936)<.584&&Math.abs(y+413.141)<.787)return true;
   if(Math.abs(x-929.279)<.48&&Math.abs(y+418.331)<.271)return true;
   // The adjacent tapered light has one collar in collegePole().
   if(Math.abs(x-921.301)<.578&&y> -410.983&&y< -409.884)return true;
   if(Math.abs(x-923.38)<.388&&Math.abs(y+415.161)<.448)return true;
 }
 if(x>924.26||y> -410.54)return false;
 if(y< -421.688&&y> -429.147&&x>920.53){
   for(const [l,b,r,t] of hedgeFront){
     if(x>l-.236&&x<r+.331&&y>b-.233&&y<t+.233)return true;
   }
 }
 if(x>headwall[0]-.24&&x<headwall[2]+.24&&y>headwall[1]-.24&&y<headwall[3]+.24)return true;
 if(y>-418.67&&railHit(x,y,stationWalls))return true;
 if(x>886.04&&x<910.56&&y>=-415.18&&y<=-411.126)return true;
 if(within(x,y,lower))return true;
 for(const [u,v,r] of columns)if((x-u)**2+(y-v)**2<(r+.24)**2)return true;
 if(x<869.77||y< -506.03)return false;
 const z=hydroGrade(x,y,previous)??street;
 const yard=yardEdge(x,y,previous);
 if(yard!==undefined)return yard;
 if(z<-.51&&within(x,y,portal))return true;
 if(z>.34){
   if(within(x,y,upperProjection)||Math.hypot(x-885.34,y+465.10)<1.625)return true;
   // Two tall planters flank the drum. The lobby counter behind it
   // cannot be entered around the short west return.
   if(x>881.972&&x<885.54&&y> -468.861&&y< -461.597)return true;
   for(const s of [-1,1])if(Math.hypot(x-886.192,y+469.12-7.58*.53-s*3.778)<.728)return true;
 }
 if(z<1.26&&x>921.735&&x<922.245&&y>nY-.18&&y<eastEdge+.18)return true;
 if(approach(x,y,previous))return doorHit(x,y);
 if(z<.79 && z>=low-.3 && railHit(x,y,fronts))return true;
 if(z>1.26&&railHit(x,y,plusOne))return true;
 if(z<.46&&railHit(x,y,rails))return true;
 for(const g of flights){
   const [u,d]=span(x,y,g);
   const over=Math.max(0,-u-stairReturn(g,-1),u-g.w-stairReturn(g,1));
   if(over>.27)continue;
   // A cheek continues down to the apron even when the neighbouring
   // tread is too high to step up to. Other flights span open lower paths.
   if(g.name!=='college'&&g.name!=='collegeW'&&g.name!=='collegeE'&&
     Math.abs(flightHeight(g,u)-z)>.71)continue;
   if(Math.hypot(over,Math.abs(d)-g.width*.5)<.27 ||
      g.cycle&&Math.hypot(over,d)<.263)return true;
 }
 for(const [l,b,r,t,k] of gardens)if(z>k-.88&&z<k+1.26&&x>l-.227&&x<r+.227&&y>b-.227&&y<t+.227)return true;
 for(const [u,v,h,side] of seatSites){
   if(Math.abs(z-h)<1.14&&Math.abs(x-u)<(side?1.162:.483)&&Math.abs(y-v)<(side?.483:1.162))return true;
 }
 for(const [u,v] of poles)if(Math.hypot(x-u,y-v)<.485)return true;
 // At the edges of a terrace use the top of the adjacent plate for
 // both approaches. Do not close the horizontal landing at the ramp foot.
 if(y>-422.03&&x<922.32&&x>874.43&&railHit(x,y,plusOne))return true;
 if(z<2.57&&within(x,y,pharmacy))return true;
 if(x>917.02&&x<920.68&&y< -497.617&&y> -502.26&&railHit(x,y,pharmacyCheeks))return true;
 if(z<.43&&railHit(x,y,retainers))return true;
 if(x>898.01&&x<906.5&&y> -471.145&&y< -466.933&&z<1.31)return true;
 return false;
}
