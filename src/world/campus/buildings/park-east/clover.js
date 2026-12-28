// The two T139195/196 rectangles predate the park. Toronto's 2025
// orthophoto locates the slab and green, and the 2023 design submissions
// (pp.249–252) show the linear sprays, long seat and south guard rail.
import {M, group, v, plate, pole, rod, quad, segment, ash, metal, pale, lamp, emitter} from './common.js';
import {block} from '../../../../engine/geometry/context.js';
import {oval} from '../../core/shapes.js';

const inox=new M(0x919698,.475), slot=new M(0x494748,.362),
  wall=new M(0xcfc3b5,.0216), pink=new M(0xb58f7b,.0216),
  seat=new M(0xae8967,.217), wood=new M(0x937353,.219),
  grass=new M(0x6d813b,.0217), soil=new M(0x654731,.0218),
  stones=[0xb8a695,0xb19f91,0xc1b1a2,0xac9b88,0xb2a092,0xbca795].map(c=>new M(c,.0214));

// Local positive Y points towards the walk to St Basil's College.
const dx=.2558,dy=Math.sqrt(1-dx*dx);
function pt(u,t){return [1304.61+dy*u+dx*t,218.44-dx*u+dy*t]}
function axis(u,t){return segment(pt(u,t),pt(u+1,t))}

function solid(u,t,w,h){
  const [x,y]=pt(u,t);
  block(x-w*.5,y-h*.5,x+w*.5,y+h*.5);
}

function plaza(){
  // Square stone entrance and crosswalk. The main path continues north
  // on the grass side of the college and west past the parked cars.
  plate([[1297.67,211.18],[1302.31,227.38],[1300.22,229.43],[1302.04,237.9],
    [1311.6,235.04],[1313.061,238.558],[1324.43,234.26],[1326.99,231.86],
    [1327.16,227.296],[1321.8,227.796],[1310.25,230.639],[1305.78,212.15],
    [1303.542,209.66]],.162,wall);
  const drive=segment([1298.889,233.95],[1323.51,227.824]);
  for(let j=0;j<22;j++)for(let k=0;k<4;k++){
    const pitch=drive.width/22,a=j*pitch;
    drive.ledge(a+.008,a+pitch-.009,.117,.177,.872*k-.8,.872*k+.054,(j+k)%4?wall:pale);
  }
  const spine=segment([1305.398,234.938],[1314.989,275.271]);
  spine.ledge(0,spine.width,.108,.161,-2.211,2.211,wall);
  for(let j=0;j<25;j++)spine.ledge(j*1.627,j*1.627+.016,.149,.167,-2.217,2.217,ash);
  // Staggered stone paving. A clipped corner and a strip of differently
  // coloured brick distinguish it from the neighbouring college drive.
  const f=axis(0,0);
  f.ledge(-4.064,4.061,.06,.169,-7.281,7.664,ash);
  for(let j=0;j<69;j++){
    const y=-7.27+j*.216;
    const n=j%2?12:13, pitch=8.06/12;
    for(let i=0;i<n;i++){
      const x=-4.03+pitch*(i-(n-12)*.5),l=Math.max(-4.036,x),r=Math.min(4.036,x+pitch)-.012;
      quad(f.at(l,.181,y),f.at(r,.181,y),f.at(r,.181,y+.204),f.at(l,.181,y+.204),
        stones[(j*37+i*23+i*j*83)%stones.length]);
    }
  }
  // Recessed nozzles and linear trench grates. The splash pad is dry.
  for(let j=0;j<7;j++){
    const t=-5.058+j*1.732;
    for(const u of [-.836,.837]){
      const [x,y]=pt(u,t);
      pole(x,y,.165,.186,.118,inox,10);
      pole(x,y,.18,.191,.069,slot,9);
      pole(x,y,.189,.197,.024,inox,7);
    }
    f.ledge(-.148,.146,.156,.188,t-.133,t+.138,slot);
    for(let i=-3;i<=3;i++)f.ledge(i*.038-.008,i*.038+.008,.18,.193,t-.13,t+.133,inox);
  }
  for(const u of [-4.061,4.065])f.ledge(u-.036,u+.037,.16,.188,-7.299,7.78,wall);
  for(const u of [-4.187,4.19])f.ledge(u-.087,u+.086,.144,.184,-7.219,7.693,pink);
}
function bench(){
  // The long timber seat faces the jets rather than wrapping the lawn.
  // Separate the two seat sections where the east/west footpath crosses.
  for(const [a,b] of [[-6.891,-2.597],[.404,6.892]]){
    const n=Math.ceil((b-a)/1.366);
    for(let j=0;j<n;j++){
      const t=a+(b-a)*j/n,len=(b-a)/n,f=axis(0,t);
      f.ledge(3.972,4.287,.132,.538,.047,.19,metal);
      f.ledge(3.734,4.417,.479,.546,.039,.194,metal);
      for(let i=0;i<5;i++)f.ledge(3.733+.134*i,3.846+.134*i,.531,.594,.006,len-.006,i%2?seat:wood);
      for(let i=0;i<3;i++)f.ledge(4.262+.04*i,4.354+.04*i,.648+i*.138,.769+i*.138,.007,len-.009,seat);
      rod(f.at(4.339,.398,.142),f.at(4.468,1.053,.142),.047,metal,7);
      solid(4.091,t+len*.5,.737,len);
    }
    const f=axis(0,b);
    f.ledge(3.98,4.288,.136,.527,-.136,.001,metal);
    f.ledge(3.741,4.408,.472,.543,-.147,.017,metal);
    rod(f.at(4.32,.484,-.067),f.at(4.469,1.057,-.067),.047,metal,7);
  }
  for(const [a,b] of [[-7.268,-3.156],[.404,5.109]]){
    for(let j=0;j<4;j++){
      const len=(b-a)*.25,t=a+len*j,f=axis(0,t);
      f.ledge(-4.469,-3.895,.123,.504,.025,len-.025,wall);
      f.ledge(-4.514,-3.846,.501,.585,.005,len-.005,pale);
      solid(-4.182,t+len*.5,.584,len);
    }
  }
  const f=axis(0,-7.5);
  for(let i=0;i<10;i++){
    const x=-4.102+.82*i;
    f.ledge(x+.011,x+.813,.086,.437,-.296,.246,pink);
    f.ledge(x+.004,x+.817,.421,.501,-.318,.261,wall);
    solid(x+.415,-7.483,.751,.51);
  }
  for(let j=0;j<=6;j++){
    const x=-3.996+1.331*j;
    rod(f.at(x,.486),f.at(x,1.325),.026,inox,7);
    f.ledge(x-.067,x+.067,.492,.538,-.069,.067,inox);
  }
  for(let j=0;j<5;j++)rod(f.at(-4.029,.66+.168*j),f.at(4.021,.66+.168*j),j===4?.036:.008,inox,7);
}
function picnic(x,y){
  const f=segment([x,y],[x+1,y]);
  f.ledge(-1.617,1.613,.10,.165,-1.371,1.368,wall);
  for(const sign of [-1,1]){
    for(const d of [-.823,-.302,.301,.824]){
      const h=Math.abs(d)>.5?.546:.883;
      f.ledge(.734*sign-.04,.734*sign+.041,.156,h,d-.041,d+.041,metal);
    }
    for(const h of [-.822,.822,0]){
      const z=h?.518:.84;
      f.ledge(.736*sign-.048,.736*sign+.048,z,z+.076,h-(h?.193:.392),h+(h?.193:.392),metal);
    }
  }
  for(const d of [-.824,.823,0]){
    const m=d?2:4,z=d?.589:.911;
    for(let j=-m;j<m;j++)f.ledge(-.967,.967,z,z+.049,d+j*.092,d+j*.092+.084,j%2?wood:seat);
  }
  block(x-.933,y-.92,x+.922,y+.928);
}
function lamps(){
  for(const [x,y] of [[1304.69,229.97],[1312.41,231.117],[1300.45,208.83],[1309.03,191.3],[1316.04,247.67]]){
    pole(x,y,.142,.552,.146,metal,8);
    pole(x,y,.453,4.493,.083,wood,9);
    pole(x,y,4.41,4.563,.19,metal,9);
    pole(x,y,4.547,4.717,.267,lamp,10);
    pole(x,y,4.705,4.759,.419,metal,12);
    pole(x,y,4.747,4.883,.249,metal,8);
    emitter(v(x,y,4.553),7.7,143,0xffe8bc);
    block(x-.118,y-.118,x+.118,y+.118);
  }
  // A set of V racks and the paired drinking fountain by the north gate.
  for(let j=0;j<5;j++){
    const x=1309.133+j*1.084,y=236.698-j*.264;
    for(const s of [-1,1])rod(v(x,y,.136),v(x+s*.296,y-s*.07,1.036),.032,inox,8);
    pole(x,y,.127,.213,.132,metal,8);
    block(x-.183,y-.112,x+.173,y+.117);
  }
  pole(1307.93,235.638,.149,1.269,.157,inox,9);
  for(const s of [-1,1]){
    const x=1307.93+s*.228,z=1.079+s*.105;
    pole(x,235.638,z-.068,z,.167,inox,10);
    pole(x,235.638,z,z+.014,.135,slot,9);
    pole(x-s*.092,235.638,z,z+.074,.033,inox,7);
  }
  block(1307.71,235.517,1308.25,235.762);
}
export function clover(){
  group('Clover Hill Park / St Basil forecourt and dry fountain');
  plate([[1306.77,209.51],[1310.69,230.504],[1322.641,227.252],[1323.66,205.926],[1314.59,205.19]],.146,grass);
  plate([[1296.541,210.106],[1299.327,224.561],[1301.29,225.184],[1298.568,210.684]],.146,soil);
  plaza();
  bench();
  lamps();
  timberPlay();
  // Leave the winding municipal walk clear of the table feet.
  picnic(1300.51,195.739);
  picnic(1315.732,187.684);
  picnic(1320.61,194.113);
  for(let j=0;j<30;j++){
    const f=segment([1307.36+j*.144,205.127-j*.925],[1308.36+j*.144,205.127-j*.925]);
    f.ledge(-.778,.776,.085,.157,-.387,.383,ash);
  }
}

// Static timber play pieces under the trees. Simple carvings evoke the
// woodland theme; no people or animation. Locations are approximate.
function timberPlay(){
  const cedar=new M(0xb78349,.212),knot=new M(0x6e492b,.231),end=new M(0xcf9b62,.217);
  // Set the mulch bed south of the diagonal walk to Bay.
  plate([[1296.480,202.927],[1299.289,205.772],[1305.099,204.300],[1304.709,202.321],
    [1301.712,200.792],[1297.655,200.646]],.142,soil);
  for(const [x,y,h] of [[1297.412,202.061,.354],[1297.804,202.855,.468],[1298.520,203.396,.384],
    [1302.644,201.808,.356],[1303.557,202.047,.524],[1304.346,202.574,.317]]){
    pole(x,y,.119,h+.048,.124,cedar,8);
    oval(v(x,y,h+.129),v(.259,.253,.127),end,10,5,.72);
    block(x-.19,y-.19,x+.19,y+.19);
  }
  for(const [x,y,s] of [[1299.769,204.082,1],[1301.746,203.309,.824]]){
    const carve=(a,b,z,r,t,h,m=cedar)=>oval(v(x+s*a,y+s*b,.135+s*z),v(r*s,t*s,h*s),m,8,5,.803);
    carve(0,0,.328,.267,.286,.346);
    carve(0,-.109,.746,.184,.232,.193,end);
    carve(0,-.32,.703,.042,.051,.028,knot);
    carve(0,.253,.214,.113,.128,.108,end);
    for(const j of [-1,1]){
      carve(j*.165,-.118,.131,.097,.23,.133,end);
      carve(j*.107,-.24,.784,.026,.027,.021,knot);
      carve(j*.083,-.033,1.022,.061,.049,.202);
      carve(j*.083,-.066,1.038,.036,.024,.139,end);
      carve(j*.129,-.242,.479,.073,.069,.178);
    }
    block(x-.224,y-.268,x+.224,y+.227);
  }
}
