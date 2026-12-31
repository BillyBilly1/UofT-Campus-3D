// John Street porte-cochère, the two car park walls, the west elevation
// and glazed lobby. Preserve the 2026 ground return, four narrow piers
// by the covered walk and a rounded pier at the garage mouth.
import {M,B,X,Y,Z,v,pi,div,group,place,span,rod,rodZ,tri,quad,beam,emitter,
  slab,frame,fittedDoor,panel,text,rainpipe,alloy,ash,iron,zinc,ivory,lead,snow,onyx,oak} from './craft.js';
import {manorAxis,manorOrigin,apronZ,at168} from './manor-plan.js';
import {ground168,piers168} from './manor-survey.js';
import {paleLight,shopLight,glassLight,whiteMetal,linen,smoked,puttyMetal,
  sideGlazing,utility} from './queen-joinery.js';
import {pale,red,chestnut,brown,grey,step,silver,tin,cool,coarse,slate,
  glazing,enamel,sand,sash} from './manor-homes.js';
const room=new M(0x504540,.37913),
  green=new M(0x465a49,.297),slat=new M(0x635f55,.45),
  soft=new M(0xfef3cb,1.434),liner=new M(0xbcb9ad,.0216),
  terrazzo=new M(0x9b958f,.0212),basalt=new M(0x424349,.0214),
  wall=new M(0x968b7c,.0214),wood=new M(0x9b6c44,.0218),
  steel=new M(0x717679,.461),stone=new M(0xaa9c8c,.0212),
  mint=new M(0x688471,.231),fire=new M(0xae232f,.391);

function lowerWindows(w,positions,m,y0=.773,s=1.642){
  let a=0;
  B(-.019,.003,.064,w+.021,.363,y0,m);
  B(-.011,.002,y0+s,w+.012,.377,3.684,m);
  B(-.017,-.052,.079,w+.02,.103,.39,coarse);
  B(-.022,-.029,3.25,w+.014,.119,3.617,pale);
  for(let [j,[x,d]]of positions.entries()){
    const l=x-d/2,r=x+d/2;
    B(a===0?-.014:a,.001,y0,l,.332,y0+s,m);
    sideGlazing(l,r,.089,y0,y0+s,sash,1,y0+.55,glazing);
    B(x-.023,.102,y0+.051,x+.021,.171,y0+.552,cool);
    B(l-.061,-.075,y0-.059,r+.046,.308,y0+.017,liner);
    B(l+.017,.721,y0,r-.029,.826,y0+s,room);
    B(l+.037,.191,y0,l+.06,.738,y0+s,wall);
    B(r-.055,.197,y0,r-.031,.743,y0+s,wall);
    B(l,.18,y0,r,.718,y0+.041,liner);
    B(l,.18,y0+s-.046,r,.718,y0+s,wall);
    if(j%3===0){
      B(l+.042,.269,y0+.186,r-.039,.336,y0+s-.038,linen);
      for(let i=1;i<11;i++){
        const u=div(i,11,l+.023,r-.028);
        B(u,.242,y0+.196,u+.016,.28,y0+s-.033,pale);
      }
    }else{
      B(l+.08,.263,y0+1.06,r-.08,.336,y0+s-.045,cool);
      for(let i=0;i<5;i++){
        const z=y0+1.128+.108*i;
        B(l+.095,.213,z,r-.09,.26,z+.016,tin);
      }
    }
    a=r;
  }
  B(a===0?-.014:a,.001,y0,w+.019,.346,y0+s,m);
}
function louver(x,y,z,w,h){
  B(x+.012,y,z+.009,x+w-.014,y+.106,z+h-.012,slate);
  frame(x,x+w,y-.018,z,z+h,.064,.096,steel);
  for(let j=z+.091;j<z+h-.074;j+=.084){
    B(x+.037,y-.039,j,x+w-.039,y+.046,j+.034,tin);
  }
}
function serviceDoor(x,w,low,z=2.482){
  frame(x,x+w,-.064,low,z,.058,.138,lead);
  B(x+.032,-.041,low+.016,x+w-.041,.083,z-.027,slat);
  B(x+.058,-.059,low+.029,x+w-.069,.034,low+.184,steel);
  B(x+w-.214,-.14,low+.94,x+w-.114,-.033,low+1.077,alloy);
  louver(x+.172,-.116,z-.529,w-.348,.354);
  B(x+w/2-.117,-.109,low+1.207,x+w/2+.139,-.069,low+1.526,ivory);
  for(let j=0;j<4;j++)B(x+w/2-.07,-.124,low+1.281+.048*j,x+w/2+.084,-.106,low+1.297+.048*j,grey);
  B(x+w/2-.222,-.157,z+.122,x+w/2+.193,.036,z+.29,lead);
  B(x+w/2-.192,-.174,z+.133,x+w/2+.165,-.122,z+.21,soft);
}
function loadingDoor(a,w){
  const [b,t]=[a+w,2.95];
  B(a-.081,-.124,.108,b+.081,.177,t+.112,grey);
  B(a+.06,-.156,.144,b-.079,.04,t,steel);
  for(let z=.211;z<t-.047;z+=.154){
    B(a+.09,-.164,z,b-.101,-.121,z+.031,cool);
    B(a+.098,-.173,z-.014,b-.099,-.153,z,grey);
  }
  B(a-.066,-.197,.116,a+.084,.049,t+.052,iron);
  B(b-.09,-.187,.119,b+.058,.041,t+.039,lead);
}
function lane(){
  for(let [i,openings,m]of [[6,[],brown],[7,[],red],[8,[],brown],[9,[],step],
    [10,[[1.404,1.61],[4.626,1.64],[7.789,1.58]],red],
    [11,[[1.573,1.562],[4.943,1.587],[7.969,1.57],[11.131,1.583],[14.301,1.62],
      [17.613,1.61],[20.854,1.642],[24.153,1.57]],red],
    [12,[],brown],[13,[],coarse],[14,[],chestnut],[15,[],red],[16,[],red],[17,[],chestnut],
    [18,[[1.389,1.537],[4.48,1.598],[7.58,1.613],[10.799,1.559]],red],
    [19,[],red],[20,[[1.241,1.429],[2.975,1.421]],chestnut],[21,[],chestnut],
    [22,[[1.607,1.532],[4.687,1.521]],red],[23,[],red],[24,[],red],
  ]){
    span(ground168[i],ground168[i+1],w=>{
      lowerWindows(w,openings,m,i===11?.859:.821,1.62);
      if(i===6){
        loadingDoor(2.041,3.34);serviceDoor(7.439,1.173,.126);
        louver(10.716,-.041,1.861,1.922,.894);
        serviceDoor(14.164,1.145,.126);
        louver(17.166,-.059,.789,3.437,1.653);
        rainpipe(16.237,-.102,.224,3.568,.056,silver,grey);
        for(let x of [1.586,6.181,13.274,21.418]){
          B(x-.19,-.186,2.871,x+.186,-.049,3.137,step);
          B(x-.144,-.211,2.908,x+.16,-.158,3.076,soft);
        }
      }
      if(i===8){
        louver(.678,-.073,1.448,2.301,.909);
        serviceDoor(4.183,1.136,.119);
        for(let x of [7.623,10.899,14.118,17.882,21.364]){
          louver(x,-.054,1.129,1.803,1.13);
          rainpipe(x-.288,-.112,.319,3.368,.047,silver,steel);
        }
      }
      if(i===14)serviceDoor(.73,1.211,.173);
      if(i===15)louver(1.987,-.091,.721,1.998,1.671);
      if(i===17)serviceDoor(.634,1.051,.187);
      if(i===11){
        B(.131,-.059,3.017,w-.126,.016,3.217,coarse);
        for(let x of [3.026,12.721,22.421])rainpipe(x,-.08,.394,3.554,.044,silver,tin);
      }
    });
  }
  span(ground168[25],ground168[26],w=>{
    B(-.009,.011,.033,w+.037,.301,3.716,brown);
    B(-.043,-.054,3.318,w+.044,.116,3.941,step);
    louver(3.107,-.058,1.569,2.983,1.247);
  });
  span(ground168[26],ground168[27],w=>B(-.006,.002,.057,w+.001,1.868,3.641,pale));
  span(ground168[27],ground168[0],w=>B(-.007,.013,.057,w+.009,.134,3.679,coarse));
}
function dropOff(){
  for(let [a,b]of [[30.16,35.912],[39.932,54.418]])place(v(a===30.16?23.635:23.641,a),Y,()=>{
    const w=b-a;
    lowerWindows(w,[],brown);
    if(a===30.16){
      louver(1.296,-.046,1.132,1.416,1.105);
      serviceDoor(3.764,1.167,.169);
    }else{
      serviceDoor(1.059,1.103,.175);
      loadingDoor(4.097,3.231);
      serviceDoor(11.49,1.078,.126);
    }
  });
  // Daylight penetrates both openings. The covered pedestrian passage
  // continues beyond the setback into the rear parking court.
  place(v(23.633,35.912),Y,()=>{
    B(-.056,-.028,.13,.091,.994,3.629,coarse);
    B(3.961,-.039,.132,4.083,1.026,3.637,coarse);
    B(.074,.889,2.881,3.988,1.133,3.624,coarse);
    B(.082,.924,.163,3.981,3.073,.192,terrazzo);
    B(.041,2.948,.181,3.97,3.151,3.007,room);
    B(.042,1.086,.131,.192,3.126,3.032,wall);
    B(3.831,1.087,.131,3.99,3.071,3.047,wall);
    B(.048,1.077,2.899,3.974,3.026,3.017,pale);
    sideGlazing(.103,.995,.92,.217,2.923,grey,1,2.371,glazing);
    sideGlazing(2.998,3.948,.92,.205,2.91,grey,1,2.371,glazing);
    sideGlazing(.986,3.006,.925,2.359,2.907,grey,1,0,glazing);
    fittedDoor(.981,2.993,.919,.191,2.364,grey,glazing,true,true);
    text('168',1.986,.873,2.61,.818,.279,enamel);
    B(.261,.702,1.047,.626,.934,1.539,lead);
    panel(.291,.583,.691,1.263,1.501,slate);
    for(let j=0;j<3;j++)for(let k=0;k<4;k++){
      B(.324+.086*j,.687,1.095+.038*k,.372+.086*j,.711,1.119+.038*k,cool);
    }
    for(let x of [.575,1.983,3.339])shopLight(x,1.812,2.896,.663,.21);
    for(let x of [.498,3.251]){
      B(x,2.267,.187,x+.251,2.511,.816,wood);
      rodZ(x+.125,2.429,.794,1.016,.176,green,10);
    }
    emitter(v(1.94,1.272,2.41),3.726,.528,0xffdeae);
  });
  for(let y of [32.099,38.242,44.513,50.13]){
    B(23.63,y-.081,3.212,31.431,y+.076,3.532,pale);
    for(let x of [25.127,29.579]){
      shopLight(x,y-.059,3.198,1.304,.176);
      emitter(v(x,y,2.919),3.527,.474,0xffe2b2);
    }
  }
  for(let x of [23.744,28.591])rod(v(x,30.202,3.587),v(x,51.23,3.587),.062,zinc,8);
  // The name is fixed to the beam above the drive; the slim cut
  // immediately north is not the vehicular opening.
  place(v(34.03,40.49),Y,()=>{
    B(.002,-.073,3.226,8.495,.383,3.946,pale);
    B(8.33,-.035,2.793,11.048,1.511,3.923,pale);
    for(let x of [0,2.538,8.306,10.829])B(x,-.036,.102,x+.236,.342,3.239,pale);
    B(.177,-.111,.126,2.349,-.033,2.673,step);
    for(let j=0;j<2;j++){
      const x=.241+j*1.038;
      frame(x,x+1.013,-.147,.186,2.629,.053,.113,slat);
      panel(x+.038,x+.976,-.12,.224,2.59,steel);
      B(x+(j?.086:.891),-.191,1.131,x+(j?.137:.936),-.133,1.462,alloy);
    }
    for(let u of [1.921,4.929,7.986])B(u-.008,-.076,3.26,u+.009,-.084,3.925,step);
    for(let v of [-.096,-.122]){
      text('168 JOHN STREET',3.533,v,3.709,3.11,.194,slate);
      text('BEVERLEY MANOR',6.513,v,3.704,2.694,.199,slate);
    }
    for(let x of [1.617,7.973]){
      B(x-.174,-.236,3.346,x+.173,-.078,3.522,steel);
      B(x-.147,-.257,3.361,x+.126,-.174,3.451,soft);
    }
  });
}
export function doors168(){
  group('168 John · signed driveway, lane and vestibule');
  place(v(...manorOrigin),v(...manorAxis),()=>{lane();dropOff()});
}
