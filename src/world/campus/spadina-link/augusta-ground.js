// Street ends beyond the walkable boundary. Augusta centreline sections
// 1144726, 1144604, 1144464. Preserve the existing east road cross-sections.
import {block} from '../../../engine/geometry/context.js';
import {B,group,M,quad,under,v,pipe,rod,glow,paint,ash,tar,lead,zinc,cream,iron,stone,
  limestone,maple} from './detail.js';
const dirt=new M(0x71634c,.021),sod=new M(0x586536,.021),chips=new M(0xb69c73,.021);
// Crown centres from the 2025 orthophoto. Species, height and trunk
// station are inferred. These are outside the west end of the playable area.
export const denisonTrees=[
  [-154.809,-735.363,1.187],[-154.187,-720.461,.993],
  [-156.784,-707.121,1.148],[-161.404,-752.045,1.012],
  [-156.249,-747.717,1.235],[-176.395,-775.931,.731],
  [-166.131,-776.283,.948],
];
export const parkTrees=[
  ...denisonTrees,
  [-287.75,-529.93,.803],[-269.55,-529.69,.737],[-259.42,-530.72,.903],[-243.07,-529.86,.714],
  [-251.54,-517.3,.78],[-233.19,-509.19,.955],[-217.52,-507.14,.901],[-210.39,-517.23,1.105],
  [-194.83,-515.74,.811],[-171.86,-530.65,.868],[-144.74,-531.11,.793],[-129.26,-531.89,.893],
  [-231.15,-576.04,.821],[-216.12,-606.95,.633],[-231.18,-612.58,.917],[-236.67,-620.7,.832],
  [-237.54,-631.58,.798],[-217.36,-640.18,1.002],[-200.35,-630.37,.968],[-188.97,-630.52,.942],
  [-179.29,-620.77,.88],[-166.43,-618.78,.789],[-143.09,-622.08,.634],
  [-272.7,-633.67,.686],[-290.52,-633.08,.737],
  [-74.154,-534.963,.879],[-68.143,-542.862,.747],[-61.761,-536.147,.941],
  [-62.169,-548.856,.769],[-74.877,-551.125,.773],
  [-106.834,-557.914,.783],[-120.215,-555.463,1.033],[-104.897,-572.814,.924],
  [-120.642,-584.597,.836],[-105.214,-605.161,.712],[-105.291,-649.324,.647],
  [-120.437,-661.651,.941],[-103.772,-675.086,.896],[-104.431,-691.414,.815],
  [-139.241,-533.826,.924],[-136.142,-519.233,.828],[-91.413,-521.624,.546],
];
function parkette(){
  // Sonya's Parkette, 63–65 Oxford. Approximate equipment and planting,
  // from the inventory photograph (p. 177). No people, bikes or moving parts.
  group('Oxford · Sonya’s Parkette');
  under(-76.871,-59.357,-554.874,-532.637,.12,sod);
  under(-75.773,-68.781,-549.434,-538.406,.132,chips);
  B(-75.796,-538.474,.106,-68.715,-538.322,.203,maple);
  B(-68.872,-549.526,.114,-68.709,-538.381,.187,maple);
  for(let k=0;k<12;k++){
    const y=-532.546-k*1.647;
    under(-67.095,-64.794,y-1.631,y,.135,limestone);
  }
  for(let k=0;k<6;k++){
    const x=-75.86+k*1.484;
    under(x,x+1.467,-538.293,-536.613,.134,ash);
  }
  for(const [x,y,m]of [[-70.163,-540.172,paint.blue],[-73.445,-541.586,paint.red],[-71.461,-545.208,paint.blue]]){
    pipe(x,y,.121,.552,.116,lead);
    const at=a=>v(x+Math.sin(a)*.131,y+Math.cos(a)*.131,.177+a*.017);
    for(let i=0;i<37;i++)rod(at(i*.579),at((i+1)*.579),.027,paint.gold,5);
    B(x-.419,y-.16,.521,x+.414,y+.16,.645,m);
    B(x+.177,y-.132,.633,x+.369,y+.132,.953,m);
    rod(v(x+.211,y-.267,.83),v(x+.211,y+.267,.83),.042,iron,7);
  }
  for(const x of [-64.121,-63.688]){
    for(const y of [-540.715,-539.294])B(x-.049,y-.047,.109,x+.047,y+.041,.557,iron);
  }
  for(let j=0;j<5;j++){
    const a=-64.243+j*.14;
    B(a,-540.994,.536,a+.122,-539.034,.613,maple);
    if(j<3)B(-63.579,-540.994,.661+j*.121,-63.514,-539.034,.764+j*.121,maple);
  }
  for(const y of [-540.715,-539.294])B(-63.693,y-.04,.514,-63.558,y+.042,.99,iron);
}
const x0=-112.6989,x1=-112.7265,y0=-627.2394,y1=-526.8982;
function corner(x,y,r){
  for(const sign of [-1,1]){
    const dx=sign*5.289,dy=-sign*(r+3.148);
    pipe(x+dx,y+dy,.116,8.196,.107,lead,8);
    rod(v(x+dx,y+dy,6.859),v(x+dx-sign*2.187,y+dy,7.611),.059,zinc,7);
    const u=x+dx-sign*2.202;
    B(u-.376,y+dy-.155,7.529,u+.376,y+dy+.155,7.665,lead);
    B(u-.28,y+dy-.126,7.506,u+.28,y+dy+.126,7.544,glow);
    const q=x+sign*3.863;
    under(q-.208,q+.208,y+dy,y+dy+.677,.009,iron);
    for(let k=0;k<6;k++)under(q-.179,q+.179,y+dy+.049+k*.102,y+dy+.072+k*.102,.011,zinc);
    for(let k=0;k<6;k++){
      const w=y-r+.43+k*(2*r-.731)/6;
      under(x+dx-.819,x+dx+.819,w,w+.19,.008,cream);
    }
  }
  rod(v(x-5.289,y+r+3.148,7.705),v(x+5.289,y-r-3.148,7.61),.013,iron,5);
}
export function augustaGround(westEndRoad){
  group('Augusta · Oxford / Nassau / Baldwin');
  const at=(y,d,z)=>{
    const x=y<y0?x0+(y-y0)*(-.2141/64.7059):y<y1?x0+(y-y0)*(x1-x0)/(y1-y0):x1-(y-y1)*.003917;
    return v(x+d,y,z);
  };
  const section=(a,b,l,r,z,m)=>quad(at(a,l,z),at(a,r,z),at(b,r,z),at(b,l,z),m);
  for(const [a,b,walk]of [[-691.9453,y0-3.62,true],[y0-3.62,y0+3.62,false],[y0+3.62,y1-3.49,true],
     [y1-3.49,y1+3.49,false],[y1+3.49,-490.486,true]]){
    section(a,b,-4.551,4.551,.003,tar);
    if(!walk)continue;
    // Drop the footway under the crossing, stopping short of each kerb.
    const first=a< -691?a:a+(a< -600?2.62:2.18),last=b> -499?b:b-(b< -600?2.62:2.18);
    for(const s of [-1,1]){
      // On the west side two survey returns almost reach the kerb.
      // Clip the pavement to the shop line instead of paving the interior.
      const cut=s<0&&a< -690?-676.426:s<0&&a< -600?-606.695:first;
      const limit=s>0?6.912:-4.551;
      for(const [u,t,l] of [[first,cut,a< -690?-4.997:-5.127],[cut,last,s<0?-6.912:4.551]]){
        if(t<=u)continue;
        section(u,t,l,limit,.137,limestone);
        for(let y=u+.675;y<t-.038;y+=1.736)section(y,y+.018,l+.01,limit-.018,.14,ash);
      }
      section(a,b,s*4.551-.082,s*4.551+.082,.145,cream);
    }
  }
  westEndRoad(x0+4.551,-106.83,-627.26554,3.62,2.62,(-627.26554-y0)/(-106.83-x0-4.551));
  westEndRoad(-169.63,x0-4.551,y0,3.62,2.62,-.01672);
  westEndRoad(x1+4.551,-78.549,-525.885851,3.49,2.18,(-525.885851-y1)/(-78.549-x1-4.551));
  westEndRoad(-163.787,x1-4.551,y1,3.49,2.18,-.008894);
  bellevueRoad(westEndRoad);
  denisonLane();
  corner(x0,y0,3.62);corner(x1,y1,3.49);
  // Keep the gap for the three carriageways. Recessed yard surfaces
  // terminate against kerbs; no new navigation area is published here.
  for(const [a,b]of [[-705.37,-634.03],[-620.782,-532.618],[-520.603,-492.46]]){
    const u=a< -690?-70.503:a< -610?-58.971:-78.581;
    under(-166.477,-117.052,a,b,.097,dirt);
    under(-107.497,u,a,b,.097,ash);
    for(const [l,r]of [[-122.569,-119.127],[-106.184,-102.347]]){
      under(l,r,a,b,.114,limestone);
      for(let y=a+.063;y<b-.031;y+=2.519)under(l,r,y,y+.018,.116,ash);
    }
  }
  under(-164.198,-119.367,-727.877,-705.37,.099,ash);
  for(const [x,y]of parkTrees){
    pipe(x,y,.101,.134,.721,dirt,10);
    pipe(x,y,.13,.151,.437,sod,10);
  }
  parkette();
}

// West of the navigation limit. Municipal centreline 10906345, 2751064,
// 30017517 and 10586180, 8104826, 10561007, 14020940. Approximate crown
// centres from the City's 2025 orthophoto are offset to clear the kerbs.
function bellevueRoad(westEndRoad){
  const x=-223.6066,y=-625.3852,p=-224.5889,q=-525.4958;
  const along=u=>u<y?x+(y-u)*.912/157.8545:u<q?x+(p-x)*(u-y)/(q-y):p-(u-q)*1.775/102.5366;
  const at=(u,d,z)=>v(along(u)+d,u,z);
  const patch=(a,b,l,r,z,m)=>quad(at(a,l,z),at(a,r,z),at(b,r,z),at(b,l,z),m);
  const half=4.38;
  for(const [a,b]of [[-701.581,y],[y,q],[q,-462.44]])patch(a,b,-half,half,.003,tar);
  for(const [a,b]of [[-701.581,y-6.24],[y+6.24,q-5.67],[q+5.67,-462.44]]){
    for(const s of [-1,1]){
      const l=s<0?-6.687:half,r=s<0?-half:6.687;
      patch(a,b,l,r,.135,limestone);
      patch(a,b,s*half-.069,s*half+.069,.144,cream);
      for(let t=a+1.25;t<b-.02;t+=1.937)patch(t,t+.014,l,r,.14,ash);
    }
  }
  // Meet both measured end vertices of the existing stubs, to the millimetre.
  const west=(end,axisY,rad,walk,westX,westY,eastX,eastY)=>{
    const eastSlope=(eastY-axisY)/(eastX-end),westSlope=(axisY-westY)/(end-westX);
    westEndRoad(end+half-.046,eastX,eastY,rad,walk,eastSlope);
    westEndRoad(westX,end-half+.046,axisY-(half-.046)*westSlope,rad,walk,westSlope);
    corner(end,axisY,rad);
    for(const s of [-1,1])for(let j=0;j<8;j++){
      const k=axisY+s*(rad+1.32),u=end-3.99+j*1.057;
      under(u,u+.472,k-.84,k+.84,.009,cream);
    }
  };
  west(x,y,3.62,2.62,-335.6584,-624.3988,-169.63,y0+(-169.63-x0+4.551)*-.01672);
  west(p,q,3.49,2.18,-348.3155,-523.2752,-163.787,y1+(-163.787-x1+4.551)*-.008894);
  for(const [a,b]of [[-681.5,-633.484],[-618.513,-533.563],[-519.145,-475.62]]){
    under(-215.83,-166.477,a,b,.095,dirt);
    under(-305.16,-232.174,a,b,.098,sod);
    under(-215.83,-213.307,a,b,.114,ash);
  }
  // Concrete court off the south side of Oxford, interrupting the rear row.
  under(-182.143,-166.625,-603.826,-553.194,.112,ash);
  for(let i=0;i<8;i++){
    const u=-561.77-i*2.927;
    under(-172.149,-166.726,u,u+.059,.117,cream);
  }
}


// The 2025 aerial shows excavated ground west of the tree line, not a
// completed new block. Preserve the open service road, city ID 14674100.
// The small changes in elevation are graphic relief, not an excavation
// depth survey. No additional pedestrian or traffic surface is registered.
function denisonLane(){
  under(-207.241,-164.267,-738.272,-702.473,.063,dirt);
  under(-166.602,-149.167,-738.033,-725.948,.091,sod);
  under(-164.006,-149.237,-725.898,-693.131,.106,sod);
  const earth=new M(0xb39975,.0217),cut=new M(0x806954,.0217);
  under(-204.861,-162.381,-737.134,-704.318,.107,earth);
  under(-203.031,-172.776,-730.132,-725.377,.108,cut);
  for(let i=0;i<7;i++){
    const l=-203.34+i*4.151;
    B(l,-731.691,.103,l+3.998,-731.304,.34,limestone);
    B(l,-722.098,.105,l+4.147,-721.639,.272,cut);
  }
  B(-171.258,-732.661,.102,-170.797,-725.978,.581,stone);
  B(-170.877,-726.269,.104,-164.372,-725.879,.581,stone);
  // Temporary hoarding along the service side. Thicker returns brace
  // lighter panels; the small opening near the north corner is kept.
  for(const [x,y,dx,dy,count]of [[-207.19,-738.166,2.398,0,19],[-161.621,-738.166,0,2.515,12]]){
    const point=i=>[x+dx*i,y+dy*i];
    for(let i=0;i<count;i++){
      const [a,b]=point(i),[c,d]=point(i+1);
      B(a,b,.029,c+.068,d+.068,1.973,i%4?lead:zinc);
      B(a-.046,b-.046,.024,a+.103,b+.102,2.087,iron);
      B(a-.211,b-.194,.04,a+.241,b+.213,.218,limestone);
    }
  }
  // North lane. The east end is constrained by the backs of 192 and 190.
  for(const [a,b,c,d,w]of [[-181.74,-740.74,-153.706,-740.912,1.886],
    [-153.706,-740.912,-151.167,-743.106,1.348],
    [-151.167,-743.106,-118.76,-743.541,1.003]]){
    quad(v(a,b-w,.119),v(c,d-w,.119),v(c,d+w,.119),v(a,b+w,.119),ash);
  }
  under(-185.245,-153.073,-775.019,-742.663,.094,dirt);
  under(-184.338,-153.204,-752.746,-742.665,.111,ash);
  under(-174.83,-167.227,-752.716,-745.726,.116,limestone);
  for(const x of [-174.811,-172.319,-169.823]){
    under(x,x+.08,-751.722,-745.799,.118,cream);
    B(x+.441,-751.707,.116,x+2.041,-751.549,.239,limestone);
  }
  under(-167.328,-167.248,-751.722,-745.799,.118,cream);
  under(-164.709,-153.749,-753.272,-745.541,.122,sod);
  under(-185.127,-153.15,-777.471,-774.421,.118,sod);
  under(-185.011,-153.092,-779.519,-777.426,.137,limestone);
  for(let x=-184.909;x< -153.131;x+=1.531)under(x,x+.018,-779.513,-777.526,.141,ash);
  for(const [a,b]of [[-181.339,-179.341],[-173.966,-170.455],[-160.747,-157.183]])
    under(a,b,-777.593,-773.351,.125,limestone);
  const lane=(x)=>-783.18-(x+112)*.009;
  const a=-185.064,b=-119.637;
  quad(v(a,lane(a)-3.288,.004),v(b,lane(b)-3.288,.004),
    v(b,lane(b)+3.289,.004),v(a,lane(a)+3.289,.004),tar);
  for(const [x,y,s]of denisonTrees){
    const radius=.142*s*.91;
    block(x-radius,y-radius,x+radius,y+radius);
  }
}
