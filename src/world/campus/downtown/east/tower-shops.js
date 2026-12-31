// Tower entrance and neighbouring street fronts. Fixed addresses use
// owner elevations, the public 2026 lease plan and 2023 wall returns.
// See docs/downtown/east/250-yonge.md for the scope of the reconstruction.
import { ShapeUtils, Vector2 } from 'three';
import {
  v,M,B,tri,quad,bay,group,span,emitter,pole,tube,aluminium,steel,bronze,brass,
  nickel,gasket,led,warm,teak,elm,white,bitumen,type,panel,disk,strip,ccw,sides,
  curtain,stations,between,near,slab,TAU,
} from './construction.js';
import {mapleOutline} from './letters.js';
import {landing,stepDepth,brassRails,parkadeSouth,parkadeNorth,arms,shoulders,portalRise,portalFloor} from './tower-steps.js';
import {walls} from './tower-survey.js';

const face=new M(0xd7dadb,.418), outer=new M(0xa8a8a7,.521), silver=new M(0x989ca3,.489),
  pearl=new M(0xbac3c6,.461),grey=new M(0x565b61,.412), light=new M(0xecf0e9,.744),
  offWhite=new M(0xe9e7e3,.311),punched=new M(0x4e5358,.294), ash=new M(0x504e4b,.0214),
  rough=new M(0x363435,.0214), floor=new M(0x635e59,.448), oak=new M(0xb08664,.0218),
  cedar=new M(0xca9b75,.0218),pale=new M(0xd6c9b9,.0214), clay=new M(0x795a43,.0221),
  cup=new M(0xba1827,.542), maple=new M(0xe1232f,.341), black=new M(0x171819,.383),
  slate=new M(0x2c3237,.31), yellow=new M(0xe2b851,.572),blue=new M(0x124273,.361),
  wallTile=new M(0xa6a5a1,.0211), mat=new M(0x3b3f40,.128),verdigris=new M(0x488381,.421),
  showcase=new M(0xbbd0cf,-8.331),lightGlass=new M(0xacc7c9,-8.532),window=new M(0xc4d4e3,-8.48);

function shape(outline,y,d,m,edge=m){
  const p=ccw(outline),o=p.map(([x,z])=>new Vector2(x,z));
  const indices=ShapeUtils.triangulateShape(o,[]),a=p.map(([x,z])=>v(x,y,z));
  for(const [i,j,k]of indices)tri(a[i],a[j],a[k],m);
  if(d>0)sides(p,([x,z],[l,h])=>quad(v(x,y,z),v(x,y+d,z),v(l,y+d,h),v(l,y,h),edge));
}

function logo(){
  const x=18.321,z=5.991;
  shape(disk(x,z,1.137,52,1.188),.423,.249,cup);
  shape(disk(x,z,1.014,52,1.079),.411,.031,led);
  shape(mapleOutline.map(([a,b])=>[x+.353*a,z+.024+.311*b]),.384,.04,maple);
  B(x-.031,.387,z-.09,x+.026,.412,z+.096,maple);
  for(const [k,m]of [blue,black,cup,yellow,verdigris].entries()){
    const a=x+(k<3?k-1:k-3.5)*.385,b=z-(k<3?.251:.475);
    for(let i=0;i<22;i++){
      const p=j=>v(a+.211*Math.cos(TAU*j/22),.385-k*.0021,b+.211*Math.sin(TAU*j/22));
      tube(p(i),p(i+1),.017,m,5);
    }
  }
  type('250',27.814,.404,6.044,5.77,2.292,led,1,.261,slate,0,.013);
  // Both signs stand in front of the mullions on short outriggers.
  for(const s of [18.3,25.8,27.71,29.916])for(const t of [5.178,6.828])
    B(s-.05,.592,t-.048,s+.051,1.671,t+.043,steel);
  type('HOME OF TEAM CANADA',18.322,-.123,4.338,4.975,.305,led,1,.049,steel);
  type('A CF PROPERTY',28.485,-.123,4.343,3.551,.302,led,0,.047,steel);
}
function portals(){
  group('250 Yonge • three steps, five-bay glazed lobby and inset exterior signs');
  span([1572.15,-1224.89],[1572.15,-1177],()=>{
    B(13.391,.632,.08,33.14,9.611,landing,floor);
    for(let k=0;k<2;k++){
      const a=stepDepth*k,h=.19+(landing-.19)*(k+1)/3;
      B(13.392,a,.112,33.132,a+stepDepth,h,ash);
      B(13.416,a-.003,h-.036,33.12,a+.036,h+.004,steel);
      for(let j=1;j<15;j++){
        const s=13.405+1.314*j;
        B(s-.005,a+.035,h,s+.005,a+stepDepth,h+.004,rough);
      }
    }
    for(const x of brassRails){
      for(const d of [.114,.722,1.233]){
        const z=d<.3?.339:landing,h=z+.873;
        pole(x,d,z,h,.033,silver,9);
        pole(x,d,z-.021,z+.058,.076,steel,10);
      }
      const p=[[.002,1.151],[.124,1.212],[.722,1.491],[1.387,1.491],[1.469,1.416]];
      p.forEach(([d,z],k)=>{if(k)tube(v(x,...p[k-1]),v(x,d,z),.036,silver,9)});
    }
    for(let j=0;j<6;j++){
      const t=13.426+j*3.281;
      B(t-.045,1.532,landing,t+.059,1.784,8.816,grey);
      B(t-.02,1.497,4.747,t+.023,1.537,8.814,pearl);
      if(j===5)break;
      const r=t+3.282;
      for(let i=0;i<3;i++){
        const z=4.647+i*1.384;
        panel(t,r,1.619,z,z+1.387,lightGlass);
        B(t,1.552,z,r,1.697,z+.046,bronze);
        B(t,1.696,z+.019,r,1.887,z+.083,nickel);
        if(i<2)for(const x of [t+.091,r-.091])B(x-.013,1.505,z-.042,x+.014,1.563,z+.098,aluminium);
      }
      const pivot=j===1||j===4;
      if(pivot){
        const x=(t+r)*.5,d=2.987;
        B(t,1.58,landing,r,4.488,landing+.014,mat);
        pole(x,d,3.424,3.673,1.481,grey,44);
        pole(x,d,3.656,3.802,1.484,aluminium,44);
        pole(x,d,landing+.012,3.44,.082,grey,12);
        for(let i=0;i<32;i++){
          if((i>2&&i<13)||(i>18&&i<29))continue;
          const a=i*TAU/32,b=(i+1)*TAU/32;
          const pt=(t,z)=>v(x+1.444*Math.cos(t),d+1.444*Math.sin(t),z);
          quad(pt(a,landing+.024),pt(b,landing+.024),pt(b,3.446),pt(a,3.446),window);
          tube(pt(a,landing+.047),pt(b,landing+.047),.035,nickel,6);
          if(i%3===0)tube(pt(a,landing),pt(a,3.445),.031,silver,6);
        }
        for(let i=0;i<3;i++){
          const a=.117+TAU*i/3;
          const p=d0=>[x+d0*Math.cos(a),d+d0*Math.sin(a)];
          const f=bay(p(.061),p(1.401));
          f.front(0,f.n,.007,landing+.076,3.373,window);
          f.box(0,-.012,1.522,f.n,.066,1.626,bronze);
          f.box(f.n-.061,-.033,landing,f.n,.053,3.415,grey);
        }
      }else{
        for(let k=0;k<2;k++){
          const a=t+(r-t)*k/2,b=t+(r-t)*(k+1)/2;
          B(a,1.515,landing,a+.086,1.679,3.4,grey);
          B(a,1.534,landing+.011,b,1.667,landing+.238,silver);
          panel(a+.073,b,1.639,landing+.224,3.424,window);
          const s=k===0?b-.231:a+.214;
          pole(s,1.474,1.36,2.24,.022,pearl,7);
          for(const z of [1.425,2.166])tube(v(s,1.473,z),v(s,1.638,z),.02,silver,7);
        }
      }
      if(j!==1&&j!==4)B(t,1.529,3.409,r,1.731,3.588,gasket);
      panel(t,r,1.608,3.571,4.132,lightGlass);
    }
    // Return and floor inside the deep portal are real surfaces.
    B(13.396,9.426,landing,33.121,9.649,8.816,clay);
    for(let j=0;j<44;j++){
      const x=13.422+j*.444;
      B(x,9.332,landing,x+.065,9.473,8.815,oak);
    }
    for(let j=0;j<4;j++){
      const y=2.34+j*2.007;
      B(13.428,y-.031,8.742,33.106,y+.049,8.838,grey);
      B(13.534,y-.019,8.739,32.861,y+.035,8.749,warm);
    }
    for(const x of [14.291,21.652,24.759,32.016]){
      pole(x,5.02,landing,8.825,.326,face,20);
      pole(x,5.02,landing,landing+.214,.341,silver,20);
      emitter(v(x,4.373,5.886),5.966,7.671,0xffe2aa);
    }
    for(const t of [13.405,33.128]){
      B(t-.082,-.229,.19,t+.081,9.633,8.961,grey);
      const x=t+(t<20?.084:-.084);
      for(let j=0;j<7;j++){
        const z=.221+j*1.234;
        B(x-.02,-.33,z,x+.02,1.64,z+1.224,face);
      }
    }
    B(13.411,-.126,8.77,33.132,9.494,8.874,face);
    B(13.444,-.064,4.051,33.136,1.817,4.697,silver);
    for(let j=0;j<15;j++){
      const s=13.455+1.312*j;
      B(s,-.074,4.062,s+1.305,-.045,4.688,outer);
      B(s+.453,.682,4.017,s+.686,.969,4.055,warm);
    }
    B(13.445,-.079,4.163,33.12,-.06,4.19,led);
    logo();
  });
}

function portalFrame(){
  group('250 Yonge • punched screen, suspended cap and double-height louvres');
  span([1572.15,-1224.89],[1572.15,-1177],()=>{
    // The opening is wrapped in smooth aluminium. Perforations are
    // on the secondary outer face and not on the door reveal.
    for(const [a,b,c,d]of [[12.282,13.453,.174,8.811],[33.076,34.269,.174,8.811],[12.282,34.269,8.812,10.269]]){
      const spanWidth=b-a,lifts=d-c,n=Math.max(1,Math.round(spanWidth/.179)),v=Math.max(1,Math.round(lifts/.184));
      B(a,-.329,c,b,1.132,d,punched);
      for(let i=0;i<=n;i++){
        const x=a+spanWidth*i/n;
        B(x-.041,-.368,c,x+.044,-.317,d,pearl);
      }
      for(let j=0;j<=v;j++){
        const z=c+lifts*j/v;
        B(a,-.363,z-.044,b,-.328,z+.042,outer);
      }
      if(lifts>6)for(let i=0;i<5;i++){
        const x=a<30?b-.66:a,h=c+1.13*i;
        B(x,-.381,h,x+.676,-.349,h+1.121,face);
      }
    }
    B(13.014,-.416,8.702,33.774,1.746,9.11,face);
    for(const x of [13.211,33.371])B(x-.241,-.418,.196,x+.243,.62,8.714,face);
    for(const x of [3.268,8.717,13.047,19.608,27.065,33.842]){
      const y=x>12?.191:1.301;
      pole(x,y,9.927,15.563,.299,face,16);
      pole(x,y,15.301,15.588,.371,silver,16);
      B(x-.496,y-.432,15.47,x+.479,y+2.83,16.289,face);
      shape([[x-.513,16.234],[x-.513,15.678],[x-.144,15.352],[x+.123,15.352],[x+.467,15.678],[x+.467,16.234]],y-.475,.871,offWhite);
      for(let i=0;i<4;i++){
        const a=-2.274+i*.462;
        const p=[x+.302*Math.cos(a),y+.302*Math.sin(a)];
        pole(...p,10.331,15.418,.019,pearl,5);
      }
    }
    for(const z of [10.244,13.12]){
      const l=12.828,r=33.885;
      B(l,1.599,z,r,2.381,z+.432,face);
      B(l,2.381,z+.41,r,3.328,z+2.973,slate);
      for(let j=0;j<23;j++){
        const x=l+.916*j;
        B(x,1.99,z+.454,x+.048,2.446,z+2.56,silver);
        panel(x,x+.917,2.314,z+.423,z+2.871,window);
      }
      for(let j=0;j<8;j++){
        const h=z+.487+.165*j;
        B(l,1.772,h,r,2.227,h+.05,face);
        B(l,1.776,h-.018,r,1.812,h+.035,outer);
      }
      for(let j=0;j<=16;j++){
        const x=l+j*(r-l)/16;
        B(x-.024,1.792,z+.432,x+.029,1.91,z+1.781,silver);
      }
    }
    for(const x of [13.358,33.221]){
      B(x-.29,.792,10.279,x+.22,2.391,15.939,offWhite);
      B(x-.059,.73,10.279,x+.062,.881,15.959,pearl);
    }
    B(12.438,-.093,16.083,34.434,4.729,16.314,pearl);
    B(12.511,-.046,16.296,34.393,2.273,16.663,face);
    B(12.548,.427,15.892,34.321,1.29,16.059,face);
    B(12.529,.461,15.716,34.319,.554,15.789,silver);
  });
}

function relief(x,y,z,scale){
  // Original low-relief wildlife study in the observed monochrome
  // placement. The exact trade artwork is not part of the mesh.
  const at=(a,b)=>[x+a*scale,z+b*scale], paint=offWhite;
  function line(p,d,m=paint){shape(p.map(a=>at(...a)),y-d*scale,.067*scale,m,steel)}
  line([[-.62,-.13],[-.85,-.104],[-.973,.042],[-.819,.125],[-.571,-.033]],.044);
  line([[-.62,-.079],[-.701,.067],[-.591,.289],[-.429,.377],[-.12,.411],[.219,.368],[.395,.239],
    [.564,.26],[.756,.114],[.831,-.006],[.746,-.063],[.608,-.067],[.517,-.027],[.368,-.17],
    [.116,-.091],[-.02,-.174],[-.197,-.111],[-.326,-.159]],.089);
  line(disk(.579,.144,.021,8),.098,gasket);
  for(let j=0;j<2;j++){
    const s=j?1:-1;
    for(let i=0;i<3;i++){
      const a=s*(.916-.197*i),b=-.016-i*.103;
      line([[a,b],[a-.031*s,b-.143],[a-.194*s,b-.169],[a-.067*s,b-.074]],.093);
    }
  }
  type('Roots',x,y-.126*scale,z-.537*scale,1.558*scale,.431*scale,paint,3,.121*scale,steel);
}
function roots(){
  group('260 Yonge • C032A curved timber screen and the northern shop return');
  const front=bay([1572.15,-1224.89],[1572.15,-1177]);
  const upper=[[1572.526,-1190.725],[1572.429,-1185.118],...walls[142449].slice(22).reverse()];
  const r=stations(upper,98);
  const glass=[[1571.954,-1190.674],[1571.997,-1182.601],[1571.971,-1180.177],
    [1571.812,-1179.274],[1571.472,-1178.612],[1570.818,-1177.851],
    [1570.116,-1177.443],[1569.332,-1177.203],[1568.632,-1177.114],[1566.806,-1177.182]];
  const footprint=[...glass,[1563.247,-1177.203],[1563.247,-1190.68]];
  slab(footprint,.107,.213,floor);
  slab(footprint,3.499,3.635,ash,grey,ash);
  curtain(footprint.at(-2),footprint.at(-1),.209,3.633,slate);
  curtain(footprint[0],footprint.at(-1),.209,3.633,slate);
  for(let i=0;i<glass.length-1;i++){
    const f=bay(glass[i],glass[i+1]);
    const n=i===0?4:i===1?2:1;
    for(let j=0;j<n;j++){
      const l=f.n*j/n,t=f.n*(j+1)/n,o=i===0&&j===0;
      f.box(l-.025,-.027,.19,l+.049,.119,3.601,silver);
      f.box(l,.012,.211,t,.066,.42,grey);
      f.front(l,t,.026,.42,3.522,showcase);
      f.box(l,.097,3.178,t,.58,3.333,pearl);
      if(o)f.box(l,.012,.196,t,.729,3.599,black);
    }
  }
  strip(upper,.396,.026,3.255,3.541,face,face,warm);
  strip(upper,.642,.106,3.57,9.019,clay,ash,grey);
  for(const z of [3.764,5.371,7.904,8.691])strip(upper,.119,.083,z,z+.084,oak);
  // The fins all turn with the actual radius, including the short
  // south-facing strip over the side sign.
  for(let i=0;i<r.length-1;i++){
    const f=bay(r[i],r[i+1]),s=f.n;
    const h=i<15?.18:3.523;
    f.box(.004,-.064,h,s*.442,.141,9.247,(i%9===1||i%7===0)?oak:cedar);
    f.front(.002,s*.138,-.069,h,9.221,oak);
  }
  span([1572.15,-1224.89],[1572.15,-1177],()=>{
    B(34.068,-.148,.193,36.479,1.012,3.811,teak);
    B(34.69,-.531,1.282,36.056,-.412,2.729,black);
    relief(35.369,-.542,2.163,.511);
    type('EST. 1973',35.369,-.574,1.595,.618,.073,white,0,.021);
    // Two light wells instead of an imported advertising photograph.
    for(const x of [38.819,43.851]){
      B(x-1.48,.45,.236,x+1.61,1.805,.547,teak);
      B(x-1.416,.47,.543,x+1.612,1.829,.589,cedar);
      for(let i=0;i<3;i++){
        const t=x-1.018+i*.786;
        B(t-.272,.61,.592,t+.281,1.274,.728,gasket);
        for(let j=0;j<4-i;j++){
          const z=.729+j*.086;
          B(t-.224,.635,z,t+.241,1.106,z+.077,[pale,clay,cup,gasket,ash][(i+j+2)%5]);
          B(t-.059,.628,z+.018,t+.068,.643,z+.062,offWhite);
        }
        B(t-.013,1.38,.589,t+.022,1.437,2.491,bronze);
        B(t-.357,1.344,2.327,t+.339,1.432,2.42,brass);
        // Keep daylight behind the shoulders while pinning the supports
        // into the brass rail. The two light wells carry different stock.
        const q=i+(x>41?3:0);
        const z=[1.335,1.487,1.361,1.611,1.43,1.566][q],
          cloth=[oak,offWhite,slate,clay,new M(0x6c2331,.0221),black][q],
          len=[.322,.184,.398,.232,.286,.116][q],
          half=[.248,.21,.245,.24,.251,.227][q];
        // The garment shoulder bears on a central hanger bar. The short
        // hook rises above the collar so the cantilever can be seen
        // from both the sidewalk and the corner of the display.
        B(t-.023,1.262,2.368,t+.027,1.435,2.558,bronze);
        tube(v(t,1.276,2.555),v(t,1.218,2.555),.025,brass,9);
        const elbow=[[0,2.326],[0,2.414],[-.046,2.45],[-.063,2.515],[-.053,2.558],[-.03,2.58],[.02,2.579],[.044,2.545]];
        for(let k=1;k<elbow.length;k++){
          const pt=i=>v(t+elbow[i][0],1.216,elbow[i][1]);
          tube(pt(k-1),pt(k),.011,steel,7);
        }
        for(const side of [-1,1]){
          tube(v(t,1.216,2.329),v(t+.249*side,1.21,2.246),.022,teak,7);
          tube(v(t+.123*side,1.387,2.386),v(t+.154*side,1.248,2.359),.018,bronze,6);
          tube(v(t+.154*side,1.248,2.359),v(t+.232*side,1.218,2.295),.014,steel,6);
        }
        shape([[t-half,z],[t+half,z],[t+half,2.177],
          [t+.236+len*.47,2.089-len],[t+.343+len*.47,2.124-len],
          [t+.24,2.375],[t+.099,2.408],[t,2.323],
          [t-.127,2.407],[t-.233,2.368],[t-.345-len*.442,2.087-len],[t-.25-len*.42,2.047-len],[t-half,2.143]],1.19,.105,cloth,grey);
        B(t-half+.003,1.179,z+.016,t+half-.005,1.204,z+.061,cloth);
        if(q===1||q===4){
           B(t-.008,1.174,z+.03,t+.012,1.205,2.3,q===1?slate:face);
           for(const side of [-1,1]){
             const x=t+.128*side;
             B(x-.074,1.16,z+.154,x+.078,1.21,z+.274,cloth);
             tube(v(x-.074,1.159,z+.177),v(x+.079,1.159,z+.246),.006,black,5);
           }
        }else if(q===2){
           for(let k=0;k<8;k++)B(t-half,1.176,z+.093+.111*k,t+half,1.205,z+.123+.111*k,grey);
        }else if(q===3){
           shape([[t-.101,1.689],[t+.101,1.689],[t+.056,1.838],[t-.063,1.838]],1.156,.042,clay,oak);
           for(const s of [-1,1])tube(v(t+s*.081,1.177,2.351),v(t+s*.053,1.139,2.077),.006,pale,5);
        }else {
           B(t+.036,1.171,2.095,t+.139,1.195,2.221,q===5?ash:clay);
           for(let i=0;i<4;i++)B(t-.021,1.163,1.99+i*.079,t-.004,1.202,2.005+i*.079,brass);
        }
      }
      B(x-1.639,2.264,.214,x+1.638,2.442,3.406,oak);
      for(let i=0;i<18;i++)B(x-1.593+i*.186,2.214,.234,x-1.53+i*.186,2.267,3.461,teak);
      emitter(v(x,1.311,2.644),3.163,4.513,0xffe3bc);
    }
  });
  // Local tangent to the logo on the curved face. Three stanchions
  // tie it back to the centre of the fins.
  const a=[1572.475,-1180.276],b=[1570.996,-1177.002];
  span(a,b,(w)=>{
    relief(w*.5,-.477,7.161,1.383);
    for(const z of [6.412,7.124])for(const x of [.996,1.796,2.596])
      B(x-.033,-.461,z-.046,x+.032,.272,z+.041,steel);
  });
  for(const [x,y]of [[1567.221,-1178.24],[1566.533,-1188.818]]){
    pole(x,y,3.49,8.928,.269,white,14);
    tube(v(x,y,7.342),v(x-1.917,y-.461,10.207),.153,silver,10);
  }
}

function southern(){
  group('Yonge Street • hoarding, six historic arches and paired exterior letters');
  span([1572.15,-1224.89],[1572.15,-1177],()=>{
    // Temporary white billboard bars, not evidence of an Adidas lease.
    B(0,.104,.114,12.369,.664,10.321,slate);
    for(let i=0;i<6;i++)for(let j=0;j<4;j++){
      const x=i*2.065,z=3.431+j*1.727;
      B(x,-.267,z,x+2.049,.141,z+1.711,(i+j)%3===1?grey:outer);
    }
    B(0,-.208,.18,12.273,.189,3.427,grey);
    for(let k=0;k<8;k++){
      const t=k*1.534;
      B(t,-.223,.198,t+1.516,-.179,3.409,(k===2||k===5)?slate:grey);
      if(k===2||k===5){
        for(const a of [t+.393,t+1.184]){
          B(a-.352,-.234,.209,a+.359,-.211,2.628,steel);
          B(a-.243,-.247,1.302,a+.271,-.228,1.337,silver);
        }
      }
    }
    for(let j=0;j<3;j++){
      const a=2.404+j*2.606;
      shape([[a,5.068],[a+2.14,5.068],[a+2.14,6.883+j*1.114],[a,6.007+j*1.114]],-.422,.213,offWhite,nickel);
    }
  });
  span([1573.06,-1240.96],[1572.15,-1224.89],w=>{
    for(const x of [w*.25,w*.75]){
      type('CLUB MONACO',x,-.308,11.667,4.902,.426,brass,0,.242,bronze,0,.039);
      for(const q of [-1.96,0,1.96])
        B(x+q-.061,-.241,11.53,x+q+.059,.009,11.734,bronze);
    }
    for(const t of [.419,w*.5,w-.424]){
      B(t-.181,-.205,4.271,t+.184,.19,5.199,slate);
      B(t-.279,-.365,5.153,t+.284,.112,5.246,bronze);
      tube(v(t,-.38,5.276),v(t,-.591,5.321),.049,bronze,7);
      for(const s of [-1,1]){
        pole(t+s*.153,-.533,5.261,5.444,.113,warm,10);
        pole(t+s*.153,-.533,5.432,5.486,.137,bronze,10);
      }
    }
  });
}

function garage(){
  // Recessed reader islands are distinct from the paid garage. The
  // driveway remains approachable as far as the fixed barrier arms.
  group('CF Toronto Eaton Centre • Shuter, two departures and parking entry');
  span(parkadeSouth,parkadeNorth,w=>{
    const fo=1.701,hi=w-fo,C=(w-.534)/2;
    const stone=new M(0xb4a69d,.0216),lightStone=new M(0xc3b7aa,.0216),
       sandstone=new M(0xb7a99f,.0216),bed=new M(0x8f847c,.0216),
       pink=new M(0xaf9e97,.0216);
    const gateBed=new M(0x686567,.0215),lip=new M(0x777173,.0215);
    B(1.69,portalRise,.094,w-1.69,16,.227,gateBed);
    B(1.69,0,.094,w-1.69,portalRise,.194,lip);
    const up=v(1.69,portalRise,.227),vp=v(w-1.69,portalRise,.227);
    const l=v(1.69,.081,portalFloor(.081)),r=v(w-1.69,.081,portalFloor(.081));
    quad(v(1.69,0,.196),v(w-1.69,0,.196),r,l,steel);
    quad(l,r,vp,up,gateBed);
    for(const x of [1.69,w-1.69]){
      const a=v(x,0,.196),b=v(x,portalRise,.227),f=v(x,portalRise,.19);
      if(x===1.69)tri(a,f,b,gateBed);else tri(a,b,f,gateBed);
    }
    for(const [u,t]of [[3.811,1.577],[7.428,2.116],[11.7,1.925]]){
      for(let k=0;k<3;k++){
        const y=(k+1)*.218;
        const pt=(a,d)=>v(u+a,d,portalFloor(d)+.0042);
        quad(pt(-t/2,y),pt(t/2,y),pt(t/2,y+.076),pt(-t/2,y+.076),k===0?wallTile:ash);
      }
    }
    B(-.016,-.092,3.833,w+.051,.527,6.402,bed);
    function courses(l,r,z,h){
      for(let i=0;i<64;i++){
        const b=z+.277*i,t=Math.min(b+.27,h);
        if(t-b<.011)break;
        for(let j=i%2?-1:0;j<32;j++){
          const x=l+(j+(i%2)*.46)*.734,a=Math.max(l,x),b1=Math.min(r,x+.73);
          if(a>=b1-.005)continue;
          const mat=[stone,sandstone,lightStone,stone,pink,sandstone][(i*301+j*184+240)%6];
          panel(a+.001,b1-.001,-.105,b,t,mat);
        }
      }
    }
    courses(0,w,3.834,6.408);
    const edge=(x,s)=>{
      const r=.814;
      const at=(q,d,u=r)=>v(x+s*(r-u*Math.cos(Math.PI*q/32)),d,3.026+u*Math.sin(Math.PI*q/32));
      for(let i=0;i<16;i++){
        const a=at(i,-.118),b=at(i+1,-.118),c=v(x,-.118,3.84);
        tri(c,s>0?a:b,s>0?b:a,stone);
        const u=at(i,3.83),v1=at(i+1,3.83);
        quad(a,s>0?b:u,v1,s>0?u:b,sandstone);
        const p=at(i,-.164,r+.139),q=at(i+1,-.164,r+.139),
              l=at(i,-.164),m=at(i+1,-.164);
        if(s>0)quad(p,l,m,q,i%2===0?sandstone:lightStone);
        else quad(q,m,l,p,i%2===0?sandstone:lightStone);
        quad(a,s>0?l:b,m,s>0?b:l,lightStone);
      }
      const x1=x-s*.141;
      B(Math.min(x1,x),-.163,.211,Math.max(x1,x),-.095,3.027,lightStone);
    };
    edge(fo,1);edge(hi,-1);
    for(const x of [0,hi]){
      B(x,-.093,.161,x+1.692,.027,3.837,bed);
      courses(x,x+1.692,.173,3.837);
      const t=x+.784;
      B(t-.143,-.154,5.29,t+.13,-.101,5.712,black);
      tube(v(t,-.129,5.341),v(t,-.528,5.731),.045,steel,7);
      pole(t,-.494,5.631,5.892,.19,warm,13);
      pole(t,-.494,5.872,5.906,.244,black,12);
      for(let k=0;k<7;k++){
        const a=TAU*k/7;
        tube(v(t+.224*Math.cos(a),-.494+.224*Math.sin(a),5.929),
             v(t+.076*Math.cos(a),-.494+.076*Math.sin(a),5.598),.017,black,6);
      }
    }
    for(const s of [-1,1]){
      const x=s===-1?fo:hi;
      for(let i=0;i<12;i++){
        for(let j=0;j<5;j++){
          const h=.216+.267*i,d=.017+j*.746;
          B(Math.min(x,x-s*.028),d,h,Math.max(x,x-s*.028),d+.738,h+.258,
            [stone,sandstone,lightStone,stone,sandstone][(j+i*3)%5]);
        }
      }
    }
    B(fo+.294,.015,3.799,hi-.28,1.739,3.844,wallTile);
    B(C-4.094,-.267,4.067,C+4.094,.204,6.318,black);
    B(C-4.094,-.283,4.073,C+4.094,-.22,5.007,grey);
    type('CF',C-3.332,-.323,5.689,1.079,.616,white,1,.061,steel);
    type('Toronto Eaton Centre',C+.522,-.339,5.622,6.35,.597,white,0,.073,steel);
    type('Yonge Parkade',C,-.332,4.511,3.863,.448,white,0,.047,aluminium);
    for(const side of [-1,1])B(C+side*2.635-.539,-.323,4.482,C+side*2.635+.539,-.27,4.521,face);
    for(let i=0;i<6;i++){
      const t=2.281+i*2.047;
      B(t-.116,.119,3.789,t+.13,.441,3.864,grey);
      B(t-.089,.146,3.769,t+.097,.414,3.804,warm);
    }
    const signY=5.994;
    B(fo,signY,2.619,hi,signY+.196,3.843,slate);
    B(fo+.193,signY-.027,2.931,9.487,signY+.014,3.692,blue);
    B(9.559,signY-.026,2.958,hi-.027,signY+.019,3.692,blue);
    for(const x of [3.713,7.58])type('NO ENTRY',x,signY-.063,3.3,2.869,.453,offWhite,1,.04);
    shape(disk(5.606,3.286,.301,20),signY-.087,.083,cup);
    B(5.401,signY-.097,3.223,5.805,signY-.083,3.361,white);
    type('Welcome to our Fully Automated',11.525,signY-.074,3.443,3.385,.17,offWhite,0,.041);
    type('Parking Garage',11.502,signY-.073,3.158,2.152,.199,offWhite,0,.041);
    type('1.88m MAX.',11.446,signY-.076,2.807,1.344,.178,white,1,.046);
    for(let i=0;i<15;i++){
      const t=9.555+i*.26;
      if(i>=4&&i<=10)continue;
      shape([[t,2.732],[t+.113,2.732],[t+.274,2.909],[t+.161,2.909]],signY-.034,.039,yellow);
    }
    for(let i=0;i<7;i++)for(const x of [3.711,7.559,11.512]){
      const y=1.247+i*2.264;
      B(x-.566,y-.159,3.714,x+.563,y+.132,3.862,ash);
      B(x-.507,y-.083,3.698,x+.511,y+.047,3.738,warm);
    }
    // White joints along the traffic walls and ceiling beams continue
    // beyond the gate without exposing the model's rear closure.
    for(const x of [fo,hi]){
      const h=x===fo?1:-1;
      for(let i=0;i<16;i++){
        B(x-.018,i+.009,.221,x+.023,i+.999,3.831,i%5?wallTile:outer);
        for(const j of [.37,.556])
          B(x-.035,i,j,x+.033,i+1,j+.111,ash);
      }
      for(let y=3.1;y<15.5;y+=2.713){
        B(x-.069,y-.106,.221,x+.077,y+.112,3.833,grey);
        B(x-.106,y-.078,2.313,x+.106,y+.114,2.52,warm);
        emitter(v(x+h*.717,y,2.718),3.421,3.512,0xffe7bb);
      }
    }
    panel(fo,hi,15.985,.213,3.878,slate);
    B(6.443,12.873,.218,6.901,15.984,3.87,grey);
    for(const [x,y]of shoulders){
      B(x-.33,y-.413,.222,x+.397,15.435,.49,wallTile);
      B(x-.147,y-.114,.446,x+.161,y+.527,1.658,yellow);
      B(x-.161,y-.126,1.388,x+.161,y+.529,1.674,slate);
      B(x-.104,y-.132,1.483,x+.103,y-.111,1.605,warm);

    }
    for(const [x,y,o]of arms){
      B(x-.09,y+1.22,.487,x+.11,y+1.421,1.432,yellow);
      const a=o>0?x:x-3.317;
      B(a,y+1.236,1.08,a+3.316,y+1.331,1.183,white);
      for(let j=0;j<5;j++)B(a+.194+j*.657,y+1.228,1.082,a+.467+j*.657,y+1.234,1.181,cup);
    }
    // BMO letters sit on the spandrel in the direct Shuter views.
    // The disc's dark backing is set into the stone, clear of the sill.
    type('BMO',C-1.027,-.189,10.917,1.934,.537,offWhite,1,.032,steel,0,.064);
    for(const dx of [-1.792,-1.05,-.317,.719])
      B(C+dx-.083,-.129,10.819,C+dx+.076,.025,10.982,slate);
    const icon=(x,z)=>{
      shape(disk(x,z,.576,36),-.198,.135,cup,black);
      shape([[x-.38,z-.034],[x-.197,z+.21],[x,z+.024],[x+.193,z+.21],
        [x+.381,z-.029],[x+.381,z-.089],[x-.38,z-.089]],-.212,.019,white);
      shape([[x-.376,z-.181],[x+.376,z-.181],[x+.376,z-.109],[x-.376,z-.109]],-.213,.021,white);
    };
    icon(C+.724,10.948);
    // Cameras and floodlights at the parking portal.
    B(1.391,-.328,3.939,1.613,-.095,4.018,steel);
    pole(1.502,-.323,4.01,4.242,.114,offWhite,9);
    pole(1.502,-.323,3.846,3.96,.11,black,11,.07);
    // Lit information board beside the inward lane.
    B(8.446,6.386,.229,9.38,6.57,2.34,steel);
    B(8.524,6.366,.681,9.315,6.409,2.262,blue);
    B(8.574,6.342,.794,9.27,6.393,1.957,lightGlass);
    for(let i=0;i<4;i++)B(8.606,6.331,1.361+i*.097,9.203-i*.044,6.364,1.394+i*.097,offWhite);
    type('P',8.945,6.328,2.105,.184,.164,white,1,.031);
    for(const x of [3.642,7.477,11.493]){
      const s=x<8?-1:1;
      const tip=2.61+s*1.611;
      const z=.234;
      const p=(a,d)=>v(x+a,d,z);
      quad(p(-.09,1.535),p(.091,1.535),p(.091,3.747),p(-.09,3.747),face);
      tri(p(-.49*s,tip-s*.696),p(.49*s,tip-s*.696),p(0,tip),face);
    }
  });
  span([1573.06,-1240.96],[1572.15,-1224.89],()=>{
    B(0,0,.104,2.859,.636,.219,ash);
    B(0,.523,.213,2.837,.693,4.241,black);
    for(const x of [0,2.393])B(x,-.016,.187,x+.403,.616,4.27,pale);
    B(.362,.013,2.679,2.436,.537,4.242,pale);
    B(.538,.003,3.132,2.293,.063,3.837,slate);
    for(let i=0;i<6;i++)B(.561,-.037,3.158+i*.108,2.259,.037,3.201+i*.108,black);
    for(const s of [-1,1]){
      const x=1.379+s*.492;
      const u=x-.432,r=x+.433;
      B(u,.373,.242,r,.409,2.612,window);
      B(u,.392,.403,r,.419,1.815,blue);
      B(u,.343,.234,r,.405,.399,black);
      for(let i=0;i<6;i++)B(u,.329,.387+i*.398,r,.381,.418+i*.398,black);
      for(const a of [u-.049,x-.022,r-.011])B(a,.337,.226,a+.06,.418,2.665,black);
      const h=x-.386*s;
      for(const z of [.873,1.388])B(h-.019,.227,z,h+.028,.346,z+.044,steel);
      B(h-.013,.204,.865,h+.02,.25,1.431,silver);
    }
  });
}
export function yongeShops(){portals();portalFrame();roots();southern();garage()}

