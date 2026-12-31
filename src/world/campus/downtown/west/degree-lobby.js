import {B,M,v,X,Y,Z,frame,panel,span,quad,beam,text,div,rod,rodZ,alloy,brass,pi} from './craft.js';
import {lobbyDoor,serviceReturns,serviceFront} from './degree-plan.js';
import * as c from './degree-kit.js';

const ivory=new M(0xede7d7,.0214),tactile=new M(0xe9c23c,.34),glaze=new M(0xaac3c5,-8.29),
  bronze=new M(0x734836,.48),rain=new M(0x625754,.39),counter=new M(0xd2cbbb,.0212);

function lobbyLeaf(){
  const [l,r]=lobbyDoor,base=.243,h=3.054;
  frame(l-.034,r+.037,-.012,.208,h,.049,.134,c.oxide);
  B(l+.014,.051,h-.201,r-.013,.196,h-.042,c.graphite);
  B(l-.036,-.063,.204,r+.039,.278,base,alloy);
  // The narrow full-height sidelight is cut through the wide cedar leaf.
  c.planks(l+.014,l+.193,.055,base,h-.197,2);
  c.planks(l+.384,r-.013,.055,base,h-.197,6,4);
  c.planks(l+.191,l+.387,.055,base,base+.281,2,2);
  c.planks(l+.191,l+.387,.055,h-.521,h-.197,2,2);
  frame(l+.182,l+.397,.051,base+.265,h-.507,.016,.066,c.oxide);
  panel(l+.191,l+.385,.089,base+.273,h-.515,glaze);
  for(const z of [.751,2.302]){
    rod(v(l+.105,.052,z),v(l+.105,-.034,z),.014,c.bevel);
    rod(v(l+.106,-.031,z),v(l+.142,-.073,z),.013,alloy);
  }
  rodZ(l+.142,-.071,.63,2.425,.019,alloy,10);
  B(l-.123,-.054,1.253,l-.021,-.002,1.406,alloy);
  rod(v(l-.074,-.057,1.334),v(l-.074,-.063,1.334),.035,new M(0x346194,.31),12);
  rod(v(l+.291,.071,1.853),v(l+.291,.067,1.853),.072,tactile,16);
  for(const y of [1.823,1.853,1.883])panel(l+.239,l+.343,.061,y-.005,y+.005,c.shadow);
}
function fire(){
  // Four caps, brushed steel plates and lower connection blanks west of the door.
  for(const [i,t]of [.313,.876].entries()){
    B(30.218,t-.172,.521,30.288,t+.184,.751,alloy);
    for(const d of [-.079,.088]){
      const x=30.284;
      rod(v(x,t+d,.637),v(x+.075,t+d,.637),.055,c.bevel,10);
      rod(v(x+.063,t+d,.637),v(x+.102,t+d,.637),.062,alloy,14);
      rod(v(x+.097,t+d,.637),v(x+.127,t+d,.637),.027,c.grey,6);
    }
    B(30.234,t-.112,.359,30.293,t+.112,.444,c.white);
    for(let k=0;k<2;k++)B(30.291,t-.086,.379+.017*k,30.296,t+.079,.383+.017*k,c.oxide);
  }
}
function woodCanopy(){
  const z=5.314;
  B(30.212,.64,z,35.755,5.643,z+.221,c.doorSkin);
  B(30.245,.624,3.751,30.338,5.667,z,c.doorSkin);
  for(let i=0;i<38;i++){
    const x=div(i,38,30.232,35.753);
    B(x+.001,.629,z-.018,x+.144,5.637,z+.017,c.wood[(i*4+(i%2))%9]);
  }
  B(30.211,.626,z+.212,35.768,5.659,z+.241,c.jamb);
  B(30.214,.616,z+.014,35.761,.65,z+.084,c.wood[5]);
  B(35.738,.645,z+.008,35.766,5.651,z+.093,c.wood[4]);
  for(const [u,t]of [[30.992,.958],[33.221,.958],[35.424,.958],[35.424,3.052],[35.424,5.012],[34.497,1.932],[34.497,4.004],[32.115,2.019]])
    c.downlight(u,t,z-.017,.086);
}
function lobby(){
  const z=.215,h=5.321,cut=3.021;
  B(30.244,1.327,.124,35.091,5.625,z+.013,c.plinth);
  // Independent wall planes meet at a single dark corner angle.
  const bars=[30.244,31.207,32.167,33.107,34.098,35.073];
  for(const x of bars.slice(0,-1))c.mullion(x,1.313,z,h,.021);
  c.crossBar(30.244,35.077,1.304,cut,c.shadow);
  for(const [a,b]of [[z+.057,cut],[cut,h]])panel(30.244,35.094,1.338,a,b,glaze);
  B(30.237,1.284,z,35.095,1.375,z+.069,c.jamb);
  B(35.017,1.279,z,35.105,1.373,h,c.shadow);
  span([35.095,0],[35.095,1],()=>{
    const [l,r]=lobbyDoor;
    for(const x of [l,r,5.58])c.mullion(x,.016,z,h,.029);
    for(const [a,b]of [[1.337,l],[r,5.624]]){
      panel(a,b,.041,z+.037,cut,glaze);
      B(a,.006,z,b,.113,z+.067,c.jamb);
    }
    panel(1.337,5.624,.041,cut,h,glaze);
    c.crossBar(1.312,5.613,.013,cut,c.shadow);
    lobbyLeaf();
  });
  // Black stone skirting and visible freestanding structural columns.
  for(const [u,t]of [[34.59,1.902],[31.031,4.831]]){
    rodZ(u,t,z+.008,z+.17,.244,c.shadow,18);
    rodZ(u,t,z+.154,h,.238,ivory,20);
  }
  B(30.202,5.625,.102,35.115,5.879,h,c.shadow);
  B(30.199,1.375,.115,30.29,5.822,h,c.room);
  B(30.319,5.476,.366,34.941,5.683,4.997,c.roomLit);
  B(30.574,3.594,.218,31.934,4.215,1.162,c.doorSkin);
  B(30.546,3.531,1.145,31.984,4.287,1.254,counter);
  B(31.388,3.888,1.254,31.424,4.183,1.61,c.shadow);
  for(let i=0;i<13;i++){
    const u=div(i,13,32.014,34.79);
    B(u,5.331,.278,u+.071,5.598,4.881,c.wood[(i*5)%9]);
  }
  B(32.219,5.125,1.607,34.671,5.38,1.639,c.point);
  fire();woodCanopy();
}
function streetWall(){
  // The stone screen stands clear of the windows, with a narrow planted
  // strip behind it. The cladding turns back at both ends.
  span([36.526,0],[36.526,1],()=>{
    c.shaleWall(5.624,15.839,.011,.376,.072,3.858,9,7);
    B(5.598,-.019,3.845,15.865,.418,3.941,c.capStone);
    for(let i=1;i<12;i++){
      const t=div(i,12,5.618,15.843);
      B(t-.003,-.016,3.936,t+.003,.414,3.944,c.fill);
    }
  });
  B(33.067,5.614,.099,36.161,6.042,3.15,c.fill);
  B(33.111,15.53,.073,36.162,15.81,3.087,c.fill);
  B(34.788,5.673,.152,36.159,15.628,.22,c.plinth);
  for(let i=0;i<4;i++)c.gardenBox(35.381,6.403+2.113*i,.218,35.914,8.238+2.113*i,9);
}
function streetLeaf(t,w,z,h){
  B(t,.055,z-.03,t+w,.22,h,c.boot);
  B(t+.051,.021,z+.033,t+w-.058,.097,h-.04,rain);
  for(let y=z+.281;y<h-.13;y+=.305)panel(t+.065,t+w-.072,.018,y,y+.019,c.boot);
  B(t+.12,-.011,z+.865,t+.17,.048,z+1.158,alloy);
  rod(v(t+.14,-.023,z+.987),v(t+.37,-.023,z+.987),.018,alloy,8);
}
function shutter(l,r,h,strip){
  B(l,.076,.07,r,.23,h,c.boot);
  frame(l,r,.013,.122,h,.097,.105,c.graphite);
  const n=strip?15:18;
  for(let i=0;i<n;i++){
    const a=div(i,n,.154,h-.109),b=div(i+1,n,.154,h-.109);
    B(l+.091,.041,a+.002,r-.097,.127,b-.008,strip?rain:c.oxide);
    if(strip&&(i===5||i===6)){
      for(let j=0;j<6;j++){
        const x=div(j,6,l+.186,r-.185),q=div(j+1,6,l+.186,r-.185);
        B(x+.036,.016,a+.025,q-.035,.069,b-.021,c.boot);
        panel(x+.058,q-.054,.012,a+.048,b-.041,c.transom);
      }
    }else panel(l+.101,r-.113,.036,b-.038,b-.028,c.bevel);
  }
  B(l+.08,.011,h-.124,r-.08,.12,h-.059,c.shadow);
}
function service(){
  // Two 5.40 m wide portals surveyed behind the three advanced piers.
  // The municipal side lane serves both loading and the garage ramp.
  // The visible doors close the interior ramps at the exterior plane.
  span([serviceFront,0],[serviceFront,1],()=>{
    streetLeaf(15.839,1.012,.157,2.708);
    shutter(17.388,22.788,2.671,true);
    shutter(23.587,28.984,4.407,false);
    B(17.37,.034,2.664,22.99,.25,5.977,c.fill);
    for(let u=2.782;u<5.807;u+=.176)panel(17.388,22.788,.024,u,u+.013,c.oxide);
    B(23.481,.063,4.394,29.081,.231,5.979,c.shadow);
    for(let t=23.689;t<28.88;t+=.093)B(t,.033,4.552,t+.037,.084,5.801,c.graphite);
    B(15.789,.065,2.694,16.971,.217,5.978,c.fill);
  });
  for(const [j,[l,r]]of serviceReturns.entries()){
    const u=[33.764,33.798,33.769][j];
    B(32.847,l,.076,u-.006,r,5.97,c.fill);
    span([u,0],[u,1],()=>{
      c.shale(l,r,.019,.152,5.895,7*j);
      if(j===1){
        B(l+.173,-.041,1.167,r-.159,.047,1.618,c.bevel);
        B(l+.213,-.053,1.235,r-.208,-.033,1.542,c.boot);
        B(l+.231,-.061,1.311,r-.242,-.051,1.416,c.transom);
      }
      B(l+.068,-.031,2.27,r-.071,.061,2.462,c.boot);
      B(l+.112,-.048,2.296,r-.117,-.027,2.419,c.white);
    });
  }
  B(32.587,15.839,.139,33.277,16.024,5.812,c.room);
  B(32.953,15.883,5.78,33.806,29.768,6.103,c.graphite);
  for(const t of [18.693,21.533,24.754,27.969])c.downlight(33.451,t,5.78);
}
export function entrance(){
  c.degreeGroup('double-height lobby, cedar reveal and fire connections',lobby);
  c.degreeGroup('south service yard, loading bay and ramp enclosure',()=>{
    streetWall();
    service();
  });
}
