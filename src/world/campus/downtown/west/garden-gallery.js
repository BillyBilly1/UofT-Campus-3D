// Brick south annexe and the 2017 garden entry. The bronze lintel, ramp
// and two external egress stairs are independent of the Grange house.
import {
  M,B,X,Y,Z,v,quad,tri,face,panel,group,place,span,emitter,rod,rodZ,
  plate,slab,rect,rim,beam,tube,edges,mix,div,airUnit,flasher,frame,
  maple,walnut,pine,alloy,iron,shell,zinc,ash,lead,soot,tau,pi,
  ice,snow,sill,black,onyx,rubber,stone,granite,ivory,lamp,cream,cedar,
  clear,highGlass,shield,blueGlass,brass,oldRed,warmWall,tile,oak,text,
  fittedDoor,rainpipe,
} from './craft.js';
const burnt=new M(0x955a4a,.0215), brown=new M(0x85554a,.0215),
  lintel=new M(0xc4b09e,.0212),salmon=new M(0xc79071,.0215),
  ochre=new M(0xa76b27,.461),gold=new M(0xe3ac48,.531),
  copper=new M(0xb16f28,.402),mahogany=new M(0x653d2b,.0218),
  upright=new M(0x292d30,.38),lake=new M(0x618d92,-7),sea=new M(0x6d9a9b,-8),
  cabinet=new M(0x66574b,.37923),blinds=new M(0x8a9185,.0218),
  concrete=new M(0xd5d1c4,.0214),smooth=new M(0x98968f,.0214),
  foam=new M(0xd7d3cc,.0212), roof=new M(0x8e8c85,.0213);
function lite(a,b,z,h,large,id){
  const deep=2.139;
  B(a-.012,.042,z-.024,b+.023,deep,z+.051,ash);
  B(a,.052,h-.039,b,deep,h+.052,lintel);
  for(const x of [a,b])face(v(x,.159,z+.023),Y.scale(deep-.13),Z.scale(h-z),burnt);
  panel(a-.015,b+.014,deep-.023,z,h,id%3===0?cabinet:new M(0x3b494a,.37919));
  frame(a,b,.09,z,h,.057,.118,upright);
  panel(a+.054,b-.054,.188,z+.047,h-.041,large?lake:sea);
  B(a-.051,-.115,z-.084,b+.051,.266,z+.013,foam);
  B(a-.03,-.061,h,b+.025,.197,h+.056,brown);
  const x=(a+b)/2;
  if(large){
    B(x-.019,.105,z+.049,x+.018,.173,h-.037,lead);
    B(a+.067,.814,z+.527,b-.065,1.442,z+.653,oak);
    if(id%2===0){
      B(a+.12,.732,h-.843,b-.215,.803,h-.09,blinds);
      B(a+.13,.692,h-.883,b-.217,.816,h-.824,zinc);
    }
  }else if(id%3===1){
    B(a+.137,.814,z+.009,b-.513,1.762,z+.731,walnut);
    B(a+.103,.772,z+.692,b-.407,1.802,z+.756,sill);
  }
  if(id%3!==2)B(a+.191,1.384,h-.179,b-.21,1.519,h-.066,lamp);
}
function lowerFace(length,n,side) {
  const widths=[1.755,1.866,1.825,1.812,1.802,1.795,1.821,1.842,1.802,1.875];
  B(0,-.029,.068,length,.372,.692,side?ash:burnt);
  for(const [z,h] of [[2.487,3.224],[4.984,6.059],[7.887,9.126]])
    B(0,.007,z,length,.433,h+.021,burnt);
  for(let i=0;i<n;i++){
    const m=div(i+.5,n,0,length),w=widths[i%widths.length],a=m-w/2,b=m+w/2;
    const low=div(i,n,0,length),high=div(i+1,n,0,length);
    B(low,0,.662,a,.524,7.928,burnt);
    B(b,0,.659,high,.523,7.909,burnt);
    if(side&&[0,1,5].includes(i)) {
      B(a,.004,.632,b,.431,8.104,burnt);
      if(i===1){
        B(a+.13,-.146,1.03,b-.095,.017,2.187,upright);
        for(let j=0;j<14;j++)B(a+.175,-.217,1.076+.076*j,b-.139,-.113,1.122+.076*j,lead);
      }
    }else {
      lite(a,b,.664,2.494,true,3*i+1);
      lite(a,b,3.167,5.017,true,5*i+3);
      lite(a,b,6.037,7.896,false,i);
      B(a,.015,2.418,b,.216,3.218,new M(0x73747a,.44));
      B(a-.316,-.033,7.893,b+.306,.171,8.069,brown);
      for(let j=0;j<10;j++){
        const k=div(j,10,a-.289,b+.219);
        B(k,-.036,7.914,k+.01,-.029,8.074,lintel);
      }
    }
  }
  for(let z of [.454,8.563,8.775,9.037])B(-.018,-.049,z,length+.035,.189,z+.086,z<8.591?brown:lintel);
}
function brickAnnex(){
  const w=31.432;
  B(516.883,-1071.158,.067,545.875,-1046.601,9.023,oldRed);
  B(545.862,-1066.711,.088,558.441,-1046.631,9.018,shell);
  B(554.945,-1066.901,.051,610.691,-1039.972,10.879,shell);
  B(554.948,-1065.303,10.621,610.676,-1040.497,18.755,concrete);
  // Fire escapes connect to real slots between the titanium shoulders and
  // the lower cladding. Keep the backing behind the stepped glass apertures.
  for(const [x,h] of [[558.946,13.879],[603.081,11.848]]) {
    const left=x<580;
    const y=left?-1066.062:-1065.738;
    B(x-1.404,y+.309,h-.563,x+1.407,y+.836,h+2.461,shell);
    frame(x-1.139,x+1.139,y,h,h+2.358,.083,.368,alloy);
    B(x-1.067,y+.079,h+.061,x+1.062,y+.221,h+2.293,steelGrey);
    for(let i=0;i<2;i++){
      const t=x+(i?.518:-.518);
      B(t-.296,y+.071,h+1.293,t+.299,y+.113,h+1.981,upright);
      panel(t-.249,t+.245,y+.062,h+1.356,h+1.936,lake);
      B(t-.429,y+.016,h+.942,t+.422,y+.147,h+1.021,alloy);
    }
    B(x-1.29,y-.461,h+2.326,x+1.336,y+.731,h+2.47,alloy);
    B(x-1.22,y-1.825,h-.294,x+1.234,y+.768,h+.017,concrete);
  }
  for(let k=0;k<34;k++){
    const x=555.658+1.581*k;
    B(x,-1066.947,8.761,x+.069,-1066.794,10.699,zinc);
    panel(x+.064,x+1.598,-1066.934,8.877,10.653,lake);
  }
  B(556.002,-1066.983,8.741,608.633,-1066.661,8.956,alloy);
  B(556.002,-1066.982,10.618,608.652,-1066.657,10.695,zinc);
  B(514.466,-1049.913,.073,517.824,-1046.627,9.114,burnt);
  B(514.497,-1073.563,.035,516.896,-1071.083,9.034,burnt);
  B(545.77,-1073.645,.024,546.317,-1071.058,9.118,burnt);
  B(514.479,-1073.589,9.016,545.999,-1046.571,9.192,roof);
  B(545.719,-1067.531,9.009,558.478,-1047.67,9.078,roof);
  rim(rect(514.481,-1073.58,545.917,-1046.644),9.142,9.308,.229,alloy);
  span([514.466,-1073.606],[545.899,-1073.616],w=>lowerFace(w,10,false));
  span([514.501,-1046.665],[514.47,-1073.583],w=>lowerFace(w,9,true));
  span([519.748,-1066.162],[552.534,-1066.598],w=>{
    // Existing pale three-storey bays behind and above the brick block.
    B(.114,-.106,9.232,w,-.016,9.607,sill);
    for(let i=0;i<11;i++){
      const x=div(i+.5,11,0,w);
      for(const z of [10.023,12.936,15.654]){
        const a=x-.647,b=x+.647,h=z+1.936;
        panel(a,b,-.021,z,h,cabinet);
        frame(a,b,-.246,z,h,.113,.237,foam);
        panel(a+.081,b-.081,-.145,z+.083,h-.067,sea);
        B(a+.079,-.188,h-.524,b-.079,-.107,h-.481,upright);
        B(a-.073,-.277,z-.081,b+.048,-.022,z+.053,concrete);
      }
    }
  });
  // Broad pale parapet and service risers down the short return.
  span([519.749,-1045.546],[519.746,-1066.097],w=>{
    for(let x=.609;x<w;x+=2.803)B(x-.024,-.038,9.111,x+.023,.051,18.073,smooth);
    for(let h of [10.142,12.478,15.023,17.554])B(.171,-.059,h,w-.105,.051,h+.116,concrete);
  });
  for(let x of [516.53,518.623])for(let y of [-1052.61,-1055.391])flasher(x,y,9.139,9.883,.281,lead);
  for(let i=0;i<7;i++)B(514.544,-1072.844+i*.938,9.176,545.801,-1072.801+i*.938,9.265,alloy);
  for(let j=0;j<7;j++)B(516.119+j*4.053,-1068.719,9.188,516.416+j*4.053,-1068.34,9.711,alloy);
  for(const x of [529.534,532.11,535.42,541.773])flasher(x,-1062.052,18.011,18.441,.082);
}
function gardenEntry(){
  place(v(545.866,-1073.684),X,()=>{
    const w=9.27;
    B(0,0,.171,.389,7.473,8.491,burnt);
    B(w-.489,0,.177,w,7.173,8.468,burnt);
    B(.291,.002,2.884,w-.363,.434,3.36,burnt);
    B(.267,.006,5.047,w-.361,.418,6.127,burnt);
    B(.261,.002,7.788,w-.312,.413,8.645,burnt);
    B(.384,2.396,2.893,w-.418,7.202,8.447,shell);
    for(let i=0;i<3;i++){
      const x=(w-.19)*(i+.5)/3,a=x-.851,b=x+.898;
      B(div(i,3,0,w-.19),0,3.047,a,.516,7.913,burnt);
      B(b,.001,3.057,div(i+1,3,0,w-.19),.523,7.941,burnt);
      lite(a,b,3.286,5.091,true,i+11);lite(a,b,6.073,7.85,false,i+10);
    }
    // Shallow segmental pediment continues back to the collector wall.
    for(let i=0;i<22;i++){
      const profile=(t,y)=>v(w*t,y,8.493+(1-(2*t-1)**2)*(1.282+y*.338));
      const p=profile(i/22,0),q=profile((i+1)/22,0),r=profile(i/22,7.837),s=profile((i+1)/22,7.837);
      quad(v(p.x,.01,8.369),v(q.x,.01,8.369),q,p,burnt);
      quad(p,q,s,r,new M(0xa6a7a7,.485));
      beam(p,r,.064,.039,alloy,X);
      beam(p,q,.152,.453,lintel,Z);
    }
    B(.019,-.175,8.298,w-.028,.224,8.468,foam);
    B(0,.433,8.254,w,8.156,8.453,burnt);
    B(w-.287,0,8.452,w+.029,7.607,8.594,brown);
    B(-.003,.408,.135,w,6.926,.221,granite);
    B(.123,.214,2.794,w-.087,7.262,2.884,ivory);
    B(.28,6.43,.177,w-.341,6.72,2.904,warmWall);
    B(.441,.46,.181,1.337,5.753,2.703,ochre);
    B(7.982,.431,.165,8.67,5.634,2.775,ochre);
    for(let i=0;i<7;i++)B(1.48,4.019+i*.336,.175,7.928,4.393+i*.336,.36+i*.139,oak);
    for(const x of [1.585,7.839])rod(v(x,4.089,1.176),v(x,6.224,2.101),.03,alloy,9);
    const cuts=[.384,1.519,3.749,5.165,7.442,8.812];
    for(let j=0;j<5;j++) {
      const a=cuts[j],b=cuts[j+1];
      if(j===2||j===0||j===4)fittedDoor(a,b,.018,.221,2.788,upright,clear,j===2,j===4);
      else{
        frame(a,b,.019,.218,2.817,.076,.107,upright);
        panel(a+.061,b-.061,.063,.278,2.752,clear);
        B(a+.122,1.243,.191,b-.062,1.372,2.692,new M(0xbc8439,.37921));
      }
    }
    for(const x of cuts){
      B(x-.076,-.019,.221,x+.072,.064,2.772,darkBronze);
      B(x-.024,-.044,.241,x+.018,-.012,2.704,copper);
    }
    text('ART GALLERY',2.651,.022,2.189,1.674,.193,letter);
    text('OF ONTARIO',2.618,.021,1.89,1.642,.197,letter);
    text('MUSEE DES',2.555,.021,1.519,1.481,.19,letter);
    beam(v(2.375,.014,1.639),v(2.425,.014,1.689),.028,.024,letter,Y);
    text('BEAUX ARTS',2.637,.021,1.212,1.654,.197,letter);
    const curve=f=>v(9.416+.794*Math.sin(f*pi),-.482-f*4.971,.275);
    for(let i=0;i<14;i++){
      const p=curve(i/14),q=curve((i+1)/14);
      beam(p,q,.243,.195,foam,Z);
      const a=p.add(Z.scale(1.041)),b=q.add(Z.scale(1.041));
      quad(p,q,b,a,highGlass);
      rod(a,b,.03,alloy,8);
      if(i%3===0)rod(p,a,.021,zinc,7);
    }
    // The canopy is a folded Muntz-metal fascia with recessed soffit.
    B(-.264,-2.46,2.722,9.497,.116,3.475,copper);
    for(let j=0;j<3;j++){
      const x=-.252+j*3.243;
      B(x,-2.837,2.711,x+3.228,-2.431,3.475,j===1?new M(0xb07429,.457):ochre);
      if(j>0)B(x-.019,-2.831,2.728,x+.004,-2.616,3.458,darkBronze);
    }
    B(-.302,-2.853,3.439,9.531,.139,3.518,copper);
    B(-.277,-2.867,2.681,9.521,-2.728,2.788,gold);
    for(const x of [1.272,4.627,8.057])rodZ(x,-1.951,2.671,2.747,.096,lamp,10);
    B(6.649,-2.274,.132,6.823,-2.116,1.296,copper);
    B(6.658,-2.29,1.134,6.805,-2.264,1.266,ice);
    rod(v(6.736,-2.285,1.2),v(6.736,-2.312,1.2),.053,deepBlue,10);
    for(const x of [2.478,6.576])emitter(v(x,.713,2.543),5.06,.964,0xffc683);
  });
}
function egress(cx,cy,sign,high){
  // The exposed switchbacks on either side of the old house have angled
  // landings. Their centres and unequal pitches follow different surveys.
  const point=(a,r,h)=>v(cx+Math.cos(a)*r*sign,cy+Math.sin(a)*r,h);
  const n=high?82:71;
  const where=(i,r,z=0)=>{
    const s=i/n, a=.391*pi+s*(high?3.461:3.147)*pi;
    return point(a,r,.306+(high?13.573:11.542)*s+z);
  };
  for(let i=0;i<n;i++){
    const z0=where(i,.92).z,z=where(i+1,.92).z,dh=z-z0;
    const p=where(i,.942,dh),q=where(i,2.963,dh),r=where(i+1,2.963),s=where(i+1,.942);
    if(sign>0)quad(p,q,r,s,mist);else quad(q,p,s,r,mist);
    quad(p,where(i,.942),where(i,2.963),q,ironwork);
    quad(q,where(i,2.963,-.223),where(i+1,2.963,-.223),r,snow);
    for(let j of [.965,2.933]){
      if(i%2===0)rod(where(i,j,-.116),where(i,j,1.113),.021,alloy,5);
      if(i%4===0)beam(where(i,j,1.128),where(Math.min(i+4,n),j,1.128),.084,.069,ice,Z);
    }
  }
  for(const a of [0,pi*.5,pi,1.5*pi]){
    const p=point(a,.847,.203);
    rodZ(p.x,p.y,.159,high?13.852:11.735,.135,alloy,9);
  }
  const ht=where(n,.925).z;
  B(cx-1.263,cy-1.016,ht-.337,cx+1.232,cy+5.874,ht+.026,concrete);
  for(const x of [cx-1.178,cx+1.149]){
    B(x-.039,cy-.219,ht+.918,x+.031,cy+5.103,ht+1.048,ice);
    for(let k=0;k<19;k++)B(x-.016,cy+.223+k*.253,ht,x+.022,cy+.256+k*.253,ht+.944,alloy);
  }
}
const darkBronze=new M(0x332a23,.462),letter=new M(0xe2ce99,.0219);
const steelGrey=new M(0x686866,.384),ironwork=new M(0x808386,.45),mist=new M(0xe2e3df,.496),deepBlue=new M(0x194d87,.365);
export function gardenRooms(){
  group('AGO / Beverley south brick laboratory wing');
  brickAnnex();
  group('AGO / Grange Park garden entry under bronze canopy');
  gardenEntry();
  group('AGO / two exposed annexe escape stairs');
  egress(558.946,-1071.021,1,true);
  egress(603.081,-1069.514,-1,false);
}
