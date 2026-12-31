// 700 University / Queen's Park SW. The canopy beds, two barrel lights
// and opposing slopes are independent observations. The lower east landing,
// leaf layout, steps and equipment details inside the roofs are inferred.
// Source and uncertainty for MP2887 are recorded in docs/downtown.
import {v,M,B,rod,quad,basis,frame,ink,zinc,steel,dark,iron,white,amber,two,emitter,X} from '../geometry.js';
import {place} from '../../buildings/design.js';
import {corner} from './college-corner.js';
import * as solar from '../../../../engine/materials/solar-control.js';
import {clear,safety,satin,led,light,door,louvre} from './parts.js';
import {raised} from '../architecture/sign.js';
import {street,subwayOpening,stationGrips,stationReturn,stationRoutes,westFloor,eastFloor,headwall} from './hydro-plan.js';
const granite=new M(0xb0a598,.0214),ash=new M(0xc3b9a7,.0214),
 concrete=new M(0xa69c91,.0214),gray=new M(0x817773,.0214),
 rib=new M(0x53827e,.418),rim=new M(0x8db4aa,.391),rubber=new M(0x34393d,.28),
 landing=new M(0x918986,.0214),ceramic=new M(0xe2ded1,.341),ivory=new M(0xe1dbce,.516),
 brass=new M(0xcfa856,.44),recess=new M(0x333c3c,.33),riser=new M(0x737571,.37);
const [L,S,R,N]=subwayOpening;
const beam=(p,q,r=.031,m=satin)=>rod(p,q,r,m,8);
const deck=3.643;
const aqua=new M(0x4b9994,solar.marineFilm??-7.811);
// The visible edge is much wider than the intermediate pressure strip.
// Keep true profile depth, translucent pitched panes, cross ties, and
// vertical glazing under both end arches.
function barrel(l,r,c,w,h,bays,arches){
 const cuts=16,dx=(r-l)/bays,angle=2*Math.atan(h/w),rad=w/Math.sin(angle);
 const p=(x,j,s=0)=>{
   const a=angle*(2*j/cuts-1);
   return v(x,c+(rad+s)*Math.sin(a),deck+h-rad+(rad+s)*Math.cos(a));
 };
 for(let j=0;j<cuts;j++){
   const a=p(l,j),b=p(r,j),u=p(r,j+1),t=p(l,j+1);
   quad(a,b,u,t,aqua);
   if(j%2===0)beam(a,b,.019,zinc);
   for(const x of [l,r]){
     if(x===r||arches){
       const face=(k,d)=>v(x,p(x,k).y,d);
       const q=[face(j,deck-.012),face(j+1,deck-.012),p(x,j+1),p(x,j)];
       quad(...(x===r?q:q.reverse()),aqua);
     }
     const d=x===l?.128:-.128;
     quad(p(x,j,.069),p(x+d,j,.069),p(x+d,j+1,.069),p(x,j+1,.069),rib);
     quad(p(x,j,-.12),p(x,j,.072),p(x,j+1,.072),p(x,j+1,-.12),rib);
     beam(p(x,j,.075),p(x,j+1,.075),.022,rim);
   }
 }
 for(let i=0;i<=bays;i++){
   const x=l+i*dx,wide=i%4===0||i===bays;
   for(let j=0;j<cuts;j++){
     beam(p(x,j),p(x,j+1),wide?.049:.023,wide?ivory:zinc);
     if(wide)beam(p(x,j,-.107),p(x,j+1,-.107),.024,steel);
     if(wide&&j%3===1)beam(p(x,j,-.108),p(x,j),.016,steel);
   }
   if(wide){
     beam(p(x,0,-.089),p(x,16,-.089),.031,zinc);
     for(const j of [4,8,12])beam(v(x,p(x,j).y,deck-.075),p(x,j,-.112),.018,satin);
   }
 }
 for(const s of two){
   const y=c+w*s;
   B(l-.014,y-.089,deck-.307,r+.03,y+.089,deck+.032,ivory);
   B(l,y-.103,deck-.151,r,y+.103,deck-.093,rib);
   for(let i=0;i<bays;i+=3){
     const x=l+i*dx;
     B(x+.16,y-.041,deck-.341,Math.min(r-.06,x+2.083),y+.041,deck-.302,led);
   }
 }
 for(const x of [l,r])B(x-.078,c-w,deck-.382,x+.084,c+w,deck,granite);
}
function division(x,y,b,t){
 B(x-.048,y-.048,b,x+.048,y+.048,t,satin);
 B(x-.059,y-.065,b,x+.059,y+.065,b+.235,steel);
}
function frontage(a,b,z,t,count,kind=0){
 const f=frame(a,b),w=f.width;
 f.box(0,-.083,z-.09,w,.089,z+.281,granite);
 f.box(0,-.086,t-.293,w,.09,t,gray);
 for(let i=0;i<=count;i++){
   const l=w*i/count,r=w*(i+1)/count;
   f.box(l-.036,-.058,z+.273,l+.036,.059,t-.277,satin);
   if(i===count)continue;
   f.wall(l+.03,r-.03,0,z+.267,t-.277,clear);
   f.box(l,-.039,z+1.01,r,.043,z+1.079,satin);
   f.box(l,-.033,t-.795,r,.039,t-.746,zinc);
   if(kind===1){
     f.box(l,.51,z+.379,r,.758,z+.669,gray);
     for(let j=0;j<3;j++)f.box(l+.096+j*.213,.577,z+.669,l+.134+j*.213,.722,z+.698,ash);
     if(i%3===0)louvre(f,l+.117,r-.148,1.474,z+.647,t-.665,.152,zinc);
   }
 }
}
function descent(a,b,y0,y1,z,n,i){
 const slope=(b-a)/n,dz=(street-z)/n,metal=i>1;
 const x=j=>a+j*slope,h=j=>street-dz*j;
 for(let j=0;j<n;j++){
   const l=Math.min(x(j),x(j+1)),r=Math.max(x(j),x(j+1)),k=h(j+1);
   B(l,y0,k-.226,r,y1,k,metal?riser:gray);
   const e=b>a?-.011:.011,u=x(j+1)+e,d=u+(b>a?-.049:.049);
   B(Math.min(d,u),y0+.049,k-.023,Math.max(d,u),y1-.047,k+.005,metal?brass:ash);
   if(metal){
     for(let t=1;t<18;t++){
       const y=y0+(y1-y0)*t/18;
       B(l+.007,y-.005,k-.005,r-.006,y+.005,k+.011,steel);
     }
     B(u+Math.min(0,e),y0+.059,k-dz+.036,u+Math.max(0,e),y1-.056,k-.042,dark);
   }
 }
 for(const y of stationGrips(i)){
   if(metal){
     const at=(x,z)=>v(x,y,z);
     const A=at(a,street),C=at(b,z);
     for(const [u,t,m] of [[-.247,.221,steel],[.221,.871,safety],[.871,.979,rubber]]){
       const d=v(0,0,t),e=v(0,0,u);
       quad(A.add(e),C.add(e),C.add(d),A.add(d),m);
       if(m!==safety)quad(A.add(d),C.add(d),C.add(e),A.add(e),m);
     }
     for(const [k,r,m]of [[.133,.073,zinc],[.908,.055,ink],[.979,.045,rubber]])
       beam(at(a,street+k),at(b,z+k),r,m);
     for(const [c,f,s] of [[a,street,-1],[b,z,1]]){
       let prev=at(c,f+.972);
       for(let j=1;j<=10;j++){
         const q=j*Math.PI/10,p=at(c+.281*s*Math.sin(q),f+.64+.33*Math.cos(q));
         beam(prev,p,.046,rubber);
         prev=p;
       }
       B(c-.063,y-.074,f-.178,c+.063,y+.074,f+.71,steel);
     }
   }else{
     const k=Math.ceil(n/4);
     for(let j=0;j<=k;j++){
       const f=j*n/k;
       beam(v(x(f),y,h(f)-.211),v(x(f),y,h(f)+.912),.027,steel);
     }
     for(const u of [.511,.899]){
       beam(v(a,y,street+u),v(b,y,z+u),.03);
       for(const [x,k,s] of [[a,street,-1],[b,z,1]])beam(v(x,y,k+u),v(x+stationReturn*s*Math.sign(b-a),y,k+u));
     }
   }
 }
 // Anti-slip metal plates on the landing; the dot strips stop before
 // the escalator jaws.
 for(const [x,z,s] of [[a,street,-1],[b,h(n),1]]){
   const d=x+s*.317*Math.sign(b-a);
   const nose=x-s*.009*Math.sign(b-a);
   B(Math.min(nose,d),y0+.027,z-.034,Math.max(nose,d),y1-.026,z+.006,metal?steel:brass);
   if(metal)for(let j=1;j<7;j++){
     const q=x+(d-x)*j/7;
     B(q-.007,y0+.039,z+.005,q+.007,y1-.039,z+.012,iron);
   }else for(let t=0;t<3;t++)for(let y=y0+.108;y<y1-.075;y+=.123){
     const k=x+(d-x)*(.187+t*.301);
     B(k-.014,y-.013,z+.005,k+.014,y+.013,z+.012,amber);
   }
 }
}
function lowerPorch(){
 // A continuous concrete shaft around the two open wells. Keep the
 // College paving off both sets of treads, including their low landings.
 for(const [l,r,z] of [[L,907.878,westFloor],[910.968,916.331,street],[922.443,R,eastFloor]])
   B(l,S,z-.182,r,N,z,landing);
 for(const [a,b,z] of [[L,910.968,westFloor],[916.331,R,eastFloor]]){
   B(a,S-.092,z-.229,b,S+.015,street,concrete);
   B(a,N-.01,z-.223,b,N+.124,street,concrete);
 }
 B(L-.081,S,westFloor-.241,L+.082,N,3.432,recess);
 B(R-.081,S,eastFloor-.241,R+.082,N,street+.078,recess);
 for(const [x,z,dy] of [[L+.157,westFloor,1],[R-.168,eastFloor,-1]]){
   const f=basis(x,(S+N)*.5,0,dy);
   door(f,-1.127,1.127,.021,z,2.376,satin,'push');
   f.box(-1.59,.106,z+2.376,1.596,.191,z+2.689,gray);
   for(const t of two)f.box(t<0?-1.601:1.127,.035,z,t<0?-1.127:1.602,.146,z+2.383,ceramic);
   light(f,-1.03,1.03,-.192,z+2.499);
   emitter(f.p(0,-.904,z+2.361),4.716,33,0xffebc8);
 }
 for(let i=0;i<stationRoutes.length;i++)descent(...stationRoutes[i],i);
 for(let x=L+.144;x<907.54;x+=1.347){
   const r=Math.min(907.889,x+1.333);
   B(x,S+.021,westFloor-.023,r,S+.073,westFloor+1.408,granite);
   B(x,N-.06,westFloor-.023,r,N+.061,westFloor+1.018,ceramic);
   B(x,S+.02,westFloor+1.412,r,S+.075,westFloor+1.541,steel);
   if((x-L)%4.041<.38){
     light(basis(x,S,1,0),.039,1.23,.296,3.211);
     division(x,N-.021,westFloor,3.487);
   }
 }
}
export function collegePortico(sign,subwayPole){
 for(const [l,b,r,t] of [[879.8,-422,L,-412.07],[L,-422,R,S],[L,N,R,-412.07],[R,-422,925.18,-412.07],
      [923.98,-429.55,925.18,-422],[910.57,-412.07,917.192,-411.142]]){
   B(l,b,.037,r,t,street,ash);
 }
 lowerPorch();
 B(886.311,-415.537,3.372,910.483,-411.082,deck,ash);
 B(886.288,-415.041,3.629,910.509,-414.803,3.745,ivory);
 B(886.31,-411.178,3.618,910.524,-411.056,3.754,ivory);
 B(910.476,-415.539,3.313,917.17,-414.749,deck,ash);
 B(917.17,-415.538,3.313,923.439,-414.783,deck,ash);
 B(886.383,-419.271,3.366,923.418,-418.563,deck,ash);
 // A continuous folded metal lip is visible against the end glazing.
 // The second barrel springs from the return, about six metres back.
 for(const [x,l,r] of [[923.363,-419.277,-414.891],[917.167,-415.127,-411.013]]){
   const f=basis(x,l,0,1),w=r-l;
   f.box(-.032,-.173,3.581,w+.054,.164,3.673,ivory);
   f.box(-.031,-.181,3.578,w+.052,-.151,3.603,satin);
   f.box(-.032,-.188,3.647,w+.054,.183,3.678,white);
   for(let i=1;i<=3;i++)f.wall(i*w/4-.004,i*w/4+.004,-.176,3.604,3.644,zinc);
 }
 barrel(886.43,923.361,-417.094,1.591,1.318,24,true);
 barrel(910.536,917.161,-413.108,1.899,1.32,4,true);
 // Transoms, stone lower spandrels and ventilated walls behind the
 // College display glazing. East end looks over the downward steps.
 B(886.269,-415.182,street-.026,910.563,-411.12,street+.093,granite);
 B(886.313,-413.462,street,910.437,-413.212,3.455,concrete);
 B(886.312,-415.169,street,886.436,-411.12,3.476,gray);
 B(910.396,-415.149,street,910.524,-411.127,3.391,gray);
 frontage([910.58,-411.137],[886.339,-411.137],street,3.53,18,1);
 frontage([886.388,N],[910.556,N],street,3.486,14);
 frontage([916.303,N],[923.385,N],street,3.371,5);
 // Photo 020, east elevation. Two glazed panels with the Intact
 // plaque behind the left one. No exterior station-name board here.
 const face=basis(923.362,S,0,1),mid=(N-S)*.5;
 face.box(.056,-.069,.145,N-S-.114,.098,.486,gray);
 for(let j=0;j<3;j++){
   const l=.064+j*(N-S-.182)/3,r=l+(N-S-.182)/3;
   face.box(l+.004,-.089,.172,r-.005,-.057,.475,j===1?granite:concrete);
   face.box(l,-.096,.472,r-.005,-.022,.512,ash);
 }
 // Keep three stone bases under the second, setback face, too.
 for(let j=0;j<3;j++){
   const a=-415.151+j*1.342;
   B(917.222,a+.006,.215,917.269,a+1.335,.474,concrete);
 }
 for(const u of [.121,mid,N-S-.191])
   face.box(u-.028,-.039,.482,u+.029,.05,2.946,satin);
 for(const [l,r] of [[.121,mid],[mid,N-S-.191]]){
   face.wall(l+.022,r-.022,0,.476,2.922,clear);
   face.box(l,-.047,1.526,r,.047,1.594,satin);
 }
 frontage([917.156,N],[917.156,-411.12],street,3.568,3);
 frontage([923.35,S],[886.364,S],1.814,3.62,24);
 B(L,S-.063,.116,R,S+.045,1.846,gray);
 const [wl,ws,wr,wn]=headwall;
 B(wl,ws,street-.038,wr,wn-.063,1.793,gray);
 const pitch=(wr-wl)/24;
 for(let i=0;i<24;i++){
   const x=wl+i*pitch;
   B(x+.004,ws-.008,1.791,x+pitch-.004,wn-.065,1.897,ash);
   B(x+.004,ws-.012,.247,x+pitch-.004,ws,1.774,granite);
 }
 const cheek=basis(wr,ws,0,1);
 for(let i=0;i<2;i++){
   const b=i?.971:.19,t=i?1.788:.956;
   cheek.box(-.014,-.054,b,wn-ws-.044,.007,t,i?ash:concrete);
 }
 cheek.box(-.021,-.065,1.782,wn-ws-.041,.124,1.896,granite);
 for(const x of [910.534,913.873,917.149])division(x,-411.14,street,3.611);
 for(const [a,b] of [[910.507,911.329],[916.472,917.157]]){
   B(a,-411.193,street,b,-411.054,3.48,concrete);
   B(a-.024,-411.216,street,b+.021,-411.043,.356,granite);
 }
 B(910.495,-411.199,2.836,917.202,-411.013,3.628,granite);
 B(911.329,-411.149,2.513,916.481,-411.022,2.836,clear);
 // East end of the arch. The small line and red object below the
 // inset white panel are indistinct in 020. Do not guess the text.
 const end=basis(R,S,0,1);
 for(const d of [.006,N-S-.073]){
   end.box(d-.091,-.107,.213,d+.118,.078,3.386,granite);
   for(const u of [.49,1.589,2.914])end.wall(d-.091,d+.118,-.109,u,u+.009,gray);
 }
 end.box(-.13,-.114,2.901,N-S+.195,.083,3.638,ash);
 for(let i=1;i<=3;i++)end.wall(i*.811-.006,i*.811+.006,-.116,2.919,3.636,gray);
 const redTab=new M(0xb62f2e,.362);
 end.box(.204,.181,2.321,1.542,.221,2.813,white);
 for(const [x,s] of [[.264,1],[.891,-1]]){
   end.box(x-.012,.156,2.489,x+.012,.185,2.737,redTab);
   for(const z of [2.489,2.714])
     end.box(Math.min(x,x+s*.064),.156,z,Math.max(x,x+s*.064),.184,z+.023,redTab);
 }
 raised(end,'intact',.576,.141,2.527,.539,.173,ink,'serif',.019);
 raised(end,'centre',1.211,.141,2.539,.528,.147,ink,'medium',.019);
 for(const u of [.299,1.435])end.box(u-.016,.193,2.803,u+.016,.218,2.961,zinc);
 corner();
 place(v(913.864,-410.995),X.scale(-1),()=>sign("QUEEN'S PARK",0,-.029,2.949,4.913,.518));
 for(const x of [911.554,914.201])light(basis(x,-411.128,1,0),.036,1.932,-.491,3.408);
 for(const y of [-412.27,-414.437])emitter(v(913.87,y,3.096),4.65,33,0xffedca);
 subwayPole(917.873,-410.946,street);
}

