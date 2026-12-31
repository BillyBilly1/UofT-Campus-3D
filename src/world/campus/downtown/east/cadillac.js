// 20 Queen W, Cadillac Fairview Tower. The two diagonal end faces
// have different lengths. The 2026 MP2563 envelope preserves the
// 1.0668 m bar spacing, split end bays, sills and 1.524 m curtain
// modules. The rooftop mechanical enclosure is City 142513 only.
import {
 v,M,B,tri,quad,span,group,pole,tube,plate,slab,strip,bay,brass,steel,concrete,
 aluminium,bronze,led,gasket,white,warm,nickel,type,between,near,TAU,emitter,
 teak,elm,rod,disk,sides,curtain,inset,ccw,stations,
} from './construction.js';
import {perimeter as p,officeFloor as z0,headroom,lowSide,queenLocal,streetColumns,eastSill} from './cadillac-plan.js';
import {survey} from './south-survey.js';
const azure=new M(0x7b99ac,-7.459),ice=new M(0x7c9cae,-7.491),
  sky=new M(0x86a4ba,-7.564),smoke=new M(0x627b93,-7.346),slate=new M(0x59728b,-7.372),
  aluminiumBlue=new M(0x839aa8,.501),chrome=new M(0x9bafb8,.508),shine=new M(0xc4c8c4,.496),
  trim=new M(0x525c62,.481),ash=new M(0xc4c4c1,.391),pearl=new M(0xe6e4dc,.391),
  sill=new M(0x7b8a8e,.487),ink=new M(0x252e34,.461),ledge=new M(0x737c7d,.453),
  black=new M(0x22272f,.333),warmGlow=new M(0xf0d5a1,1.164),office=new M(0xc8cac2,.344),
  lit=new M(0xb8c5c1,1.117),cream=new M(0xd5cebe,.0214),steelGlass=new M(0x809caa,-7.879),
  gray=new M(0x919389,.0217),sand=new M(0xb3aba0,.0213),gravel=new M(0xb5aa98,.0217),
  bitumen=new M(0x615e5a,.0216),dirt=new M(0x756e64,.0214),tar=new M(0x817e76,.0214),
  bronzeGold=new M(0xeac48e,1.316),matte=new M(0x38434d,.43),inkBlue=new M(0x33475a,.463),
  greyBlue=new M(0x445567,.471),dusk=new M(0x394559,.452),plaster=new M(0xc6c3b8,.0221),
  panel=new M(0xaba79e,.456),ivory=new M(0xede7de,.413),weather=new M(0x706f6b,.382);
const cap=137.941;
const offset={0:1.374,9:1.067,10:1.011,11:1.27,12:1.009,13:.859,22:.89,23:1.01,24:.977,25:.861};
export function mullions(k,w){
  const a=[0],s=offset[k];
  if(s!=null)for(let u=s;u<w-.578;u+=1.0668)a.push(u);
  a.push(w);return a;
}
function outer(a,b,k){
  const f=bay(a,b),w=f.n,m=mullions(k,w);
  const broad=w>4;
  // Horizontal framing follows surveyed skin bars. Slab spandrels
  // and room lights are independent of the glazing segmentation.
  const m0=k===24||k===0||k===22?9.654:z0;
  const bars=[m0];
  if(m0<z0)bars.push(11.033,12.871,14.71,16.315,z0);
  for(let h=z0+1.524;h<cap-.677;h+=1.524)bars.push(h);
  bars.push(cap);
  for(let j=0;j<bars.length;j++){
    const h=bars[j],u=bars[j+1];
    const end=j===bars.length-1;
    f.box(-.009,-.012,h-.028,w+.014,.084,h+(end?.108:.043),j%7===0?sill:trim);
    f.front(-.001,w+.002,-.022,h+.016,h+.041,chrome);
    if(end)break;
    let cuts=Math.ceil(w/12.9);
    for(let c=0;c<cuts;c++){
      const x=c*w/cuts,y=(c+1)*w/cuts;
      const shade=(k+j)%11===2?smoke:(j+2*k)%13===7?ice:j%8===1?sky:k<10?azure:ice;
      f.front(x,y,.055,h+.037,u-.026,shade);
    }
  }
  for(let j=0;j<m.length-1;j++){
    const x=m[j],u=m[j+1];
    const n=Math.ceil((cap-m0)/15.08);
    for(let r=0;r<n;r++){
      const a=m0+(cap-m0)*r/n,b=m0+(cap-m0)*(r+1)/n;
      f.box(x-.026,-.048,a,x+.025,.061,b,j%9===0?chrome:sill);
      f.front(x-.019,x+.006,-.051,a,b,shine);
    }
    if(j===0)f.box(-.046,-.034,m0,.041,.187,cap,aluminiumBlue);
    if(!broad)continue;
    for(let i=0;i<32;i++){
      const a=z0+i*3.748,d=Math.min(cap-.106,a+3.748);
      const warm=(j===2&&i%5===3)||(j+i*7+k*3)%29<2;
      const cool=(j*11+i*13+k*3)%37<3;
      const day=(i*3+k*13+Math.floor(j/2)*17)%21;
      const fill=warm?warmGlow:cool?lit:day<4?greyBlue:day<11?inkBlue:day<16?dusk:matte;
      f.front(x,u,.79,a,d,fill);
      if(day<7){
        const z=d-.411-(day%4)*.581;
        f.front(x+.013,u-.02,.542,z,d-.162,day<3?sill:aluminiumBlue);
        f.box(x+.018,.517,z-.032,u-.019,.607,z+.041,trim);
      }
      if(warm||cool){
        f.bed(x+.146,u-.126,.766,.214,d-.337,warm?warmGlow:lit);
        f.front(x+.174,u-.133,.524,d-.411,d-.354,warm?warmGlow:lit);
      }
    }
  }
  for(let i=0;i<32;i++){
    const h=z0+3.748*i;
    f.front(-.029,w+.015,.186,h,h+.591,k===11?inkBlue:trim);
    f.bed(0,w,.166,.947,h+.605,office);
    if(!broad)f.front(-.03,w+.02,.294,h+.571,h+3.756,k%3===0?greyBlue:inkBlue);
    if(i%4===0)f.front(.036,w-.037,.154,h+.092,h+.149,aluminiumBlue);
  }
  if(m0<z0){
    f.front(0,w,.746,m0,z0,inkBlue);
    for(let j=1;j<5;j++){
      const h=m0+j*1.449;
      f.box(0,.318,h,w,.622,h+.09,chrome);
    }
  }
  f.box(-.031,-.062,cap-.103,w+.032,.417,cap+.102,shine);
}
function lower(){
  group('20 Queen • east step, west lobby returns and south name band');
  const projected=[...lowSide,[1510.431,-1429.443],[1512.863,-1427.033],
    [1513.011,-1423.911],[1516.922,-1423.601],[1520.192,-1422.972],
    [1518.698,-1407.857],[1497.421,-1386.632],[1479.692,-1385.819],
    [1475.148,-1389.491]];
  // The tower lifts above the corner. There is no solid prism from
  // grade to the office shaft at either end of the glazed lobby.
  plate(p,z0,trim,true);
  slab(projected,9.221,9.688,ash,trim,pearl);
  sides(p,(a,b,k)=>{
    const f=bay(a,b),w=f.n;
    const west=k===22||k===23||k===24||k===25;
    const low=west||k===0?9.654:k===9||k===10||k===11?13.538:k<=8?10.533:8.87;
    const A=k===24?9.338:low;
    f.box(-.02,.037,A-.069,w+.02,.686,A+.208,panel);
    if(k!==22&&k!==24&&k!==0){
      f.front(-.026,w+.027,.047,A+.157,z0-.037,ice);
      f.front(-.046,w+.047,.917,A,z0,inkBlue);
      const n=Math.ceil(w/1.069);
      for(let j=0;j<n;j++){
        const x=j*w/n;
        f.box(x-.032,-.024,A,x+.033,.174,z0,sill);
      }
      for(let y=A+1.527;y<z0-.242;y+=1.521)f.box(0,.012,y,w,.186,y+.078,chrome);
    }
    if(k>0&&k<9){
      f.box(-.057,.22,10.009,w+.058,.971,10.789,ash);
      f.box(-.057,.28,9.872,w+.058,1.164,10.019,trim);
      f.front(-.043,w+.043,.297,5.803,9.876,steelGlass);
      f.box(-.058,.249,5.31,w+.057,1.016,5.818,aluminium);
      f.front(-.068,w+.068,.611,.189,5.461,ice);
      f.box(-.086,.214,.09,.091,.584,10.183,trim);
      for(let j=0;j<3;j++)f.box(0,.217,1.52+j*1.23,w,.666,1.579+j*1.23,sill);
      if(k===5||k===8){
        const t=f.p(.641,1.321,0);
        pole(t.x,t.y,.14,10.219,.406,ash,18);
      }
    }
    if(k===22||k===0||k===24||k===25||k===23){
      const start=k===24?0:.114;
      f.box(-.028,-.052,8.396,w+.02,.82,9.666,ash);
      f.box(-.016,-.063,8.424,w+.036,.181,8.549,silver);
      f.box(-.011,-.071,9.492,w+.037,.136,9.569,silver);
      const n=Math.max(1,Math.ceil(w/1.271));
      for(let i=1;i<n;i++){
        const x=i*w/n;
        f.box(x-.011,-.059,8.538,x+.017,.034,9.51,ledge);
      }
      // The two round columns in cf3310-51 are on Queen. The
      // beginning of the name can be read from inside the bridge in
      // Zeidler's west-facing photograph. Leave the splayed door clear.
      if(k===0)span(a,b,L=>{
        const c=(streetColumns[0][0]+streetColumns[1][0])*.5-a[0];
        type('CADILLAC FAIRVIEW TOWER',c,-.184,8.997,14.161,.681,bronzeGold,0,.152,copper);
      });
    }
    if(k>=12&&k<22){
      f.front(-.026,w+.022,.283,.146,9.323,steelGlass);
      f.front(0,w,.711,.097,9.84,inkBlue);
      f.box(-.037,.198,.049,.035,.44,9.64,silver);
      if(w>1.394)for(let x=1.073;x<w;x+=1.073)f.box(x,.161,.131,x+.051,.332,9.713,silver);
      for(const h of [.998,3.012,3.978,6.581,8.846])f.box(0,.132,h,w,.357,h+.114,sill);
    }
  });
  // Return faces toward James Street. The near end is contiguous with
  // the west shopping podium, the far end contains a double-height bay.
  for(const [a,b,k]of [
    [[1475.123,-1389.413],lowSide[0],0],
    [eastSill[0],eastSill[1],1],
    [eastSill[1],eastSill[2],2],
  ]){
    const f=bay(a,b),L=f.n,n=Math.ceil(L/1.105);
    f.box(0,.789,.063,L,.971,8.546,shadow);
    f.box(0,.031,.062,L,.534,.657,slate);
    for(let j=0;j<n;j++){
      const x=j*L/n,r=L*(j+1)/n;
      f.front(x,r,.044,.617,8.482,k===1?steelGlass:blue);
      f.box(x-.029,-.054,.581,x+.031,.176,8.566,sill);
      for(const h of [1.423,3.046,4.601,6.078,7.677])f.box(x,-.026,h,r,.167,h+.065,silver);
      if(k===1&&j>=3&&j<9){
        f.front(x+.026,r-.023,.423,.679,3.472,trim);
        for(let s=0;s<18;s++)f.box(x+.043,.349,.681+s*.152,r-.041,.53,.737+s*.152,ink);
      }
      if(k===0&&j%3===1)f.box(x+.152,.238,5.572,r-.128,.694,5.687,office);
    }
  }
  for(const [x,y,r]of streetColumns){
    pole(x,y,.074,8.873,r,pearl,21);
    for(const h of [.216,.394,2.064,3.768,5.337,7.146,8.191])pole(x,y,h,h+.023,r+.012,shine,21);
    pole(x,y,.171,.519,r+.019,silver,21);
  }
}
const silver=shine,copper=new M(0x936839,.49),shadow=black,blue=azure;
function topPlant(){
  group('20 Queen • mechanical penthouse 142513 and upper gantry');
  const roof=137.123;
  slab(p,136.821,roof,gravel,edge,trim);
  strip(p,.32,.098,roof-.068,cap-.011,sand,ash,cream,true);
  strip(p,.335,.083,cap-.083,cap+.011,chrome,ledge,ledge,true);
  for(const [d,m]of [[1.338,bitumen],[2.493,ink]]){
    const line=inset(p,d,true);
    strip(line,.056,-.048,roof+.011,roof+.083,m,m,tar,true);
  }
  const eq=ccw(survey[142513]);
  slab(eq,roof-.037,141.882,cream,concrete,null);
  strip(eq,.126,-.047,141.862,142.147,silver,grey,grey,true);
  sides(eq,(a,b,k)=>{
    const f=bay(a,b),L=f.n;
    if(L<4.77)return;
    const n=Math.ceil(L/2.837);
    f.box(.088,-.071,137.838,L-.084,.021,141.531,trim);
    for(let j=0;j<n;j++){
      const x=.087+(L-.176)*j/n,r=.087+(L-.176)*(j+1)/n;
      f.box(x-.073,-.211,137.692,x+.089,.047,141.625,ash);
      for(let k=0;k<18;k++)f.box(x+.074,-.168,137.94+.187*k,r-.027,-.049,138.03+.187*k,chrome);
    }
  });
  const sun=[[1495.806,-1410.46],[1501.89,-1416.374],[1508.069,-1410.41],[1502.036,-1404.348]];
  slab(sun,141.793,145.564,ash,grey,null);
  strip(sun,.158,-.043,145.534,145.761,silver,weather,weather,true);
  const fans=[[1487.266,-1397.003],[1489.337,-1399.052]];
  for(const [x,y]of fans){
    pole(x,y,141.852,142.014,1.342,grey,23);
    pole(x,y,142.017,142.072,1.209,black,24);
    pole(x,y,142.062,142.249,.256,chrome,13);
    for(let i=0;i<8;i++){
      const a=i*TAU/8,t=[x+.184*Math.cos(a),y+.184*Math.sin(a)],
      u=[x+1.057*Math.cos(a+.23),y+1.057*Math.sin(a+.23)];
      strip([t,u],.164,-.148,142.087,142.164,aluminium,trim,trim);
    }
    strip(disk(x,y,1.205,26),.044,-.031,142.049,142.218,silver,steel,steel,true);
  }
  const rail=[[1481.934,-1396.61],[1482.183,-1409.983],[1496.269,-1423.34],[1510.97,-1423.267],
    [1514.241,-1420.19],[1514.121,-1408.594],[1497.071,-1391.801],[1485.193,-1392.049]];
  strip(rail,.235,-.218,150.129,150.619,silver,grey,grey,true);
  strip(rail,.316,-.297,150.544,150.663,ash,chrome,steel,true);
  const deck=i=>v(...rail[i%rail.length],150.207);
  for(let j=0;j<rail.length;j++){
    const a=deck(j),b=deck(j+1);
    tube(v(a.x,a.y,roof),a,.114,ash,8);
    tube(a,v(b.x,b.y,roof+.037),.047,chrome,6);
    if(j%2===0)tube(a,deck(j+2),.068,nickel,7);
    if(j===2||j===6){
      const p=a.add(b.sub(a).scale(.573)),q=a.add(b.sub(a).scale(.728));
      tube(p,q,.187,concrete,7);
      tube(p,p.add(v(j===6?-3.316:3.116,j===6?5.891:-3.253,1.587)),.136,grey,8);
    }
  }
}
const edge=ledge,grey=gray;
export function cadillac(){
  group('20 Queen • Cadillac Fairview Tower, corner sweep and office curtain');
  sides(p,outer);lower();topPlant();
}

