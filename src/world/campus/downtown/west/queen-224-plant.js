// 2023 single-class-6 returns, checked against the city's 2025 image.
// Coordinates are in the shop frame, measured heights include the 18 cm
// street adjustment. Materials and elbows obscured by patches are inferred.
import {M,B,v,X,Y,Z,pi,tau,flasher,rod,rodZ,zinc,tube,alloy,lead,ash,black,
  tri,quad,airUnit,beam,onyx,slab,rim,div,plate} from './craft.js';
import {bakeryCap,leaseCap,lowBack,alphaCap,warehouseCap} from './queen-224-plan.js';
import {coke,smoked,tin,whiteMetal} from './queen-joinery.js';
const dry=new M(0xafa392,.0213),skirt=new M(0x8f8e86,.0213),paper=new M(0xcfd0c9,.0213),
  rubber=new M(0x4b4746,.0213),latex=new M(0x66605d,.0213),patch=new M(0xa29b8d,.0213),
  sand=new M(0x7a706a,.0213),tinCap=new M(0xbdbbb4,.468),hood=new M(0xa3a099,.431);
// Includes the separate rolled flange; passage through the roof is capped.
function exhaust(x,y,b,z,r=.227){
  B(x-r*1.32,y-r*1.36,b-.024,x+r*1.32,y+r*1.36,b+.132,lead);
  rodZ(x,y,b+.076,z-.135,r*.799,tin,12);
  rodZ(x,y,z-.204,z-.116,r*.887,onyx,13,r);
  rodZ(x,y,z-.119,z-.035,r,hood,13,r*1.092);
  rodZ(x,y,z-.038,z,r*1.147,alloy,14,r*.28);
  rodZ(x,y,z-.013,z+.024,r*.493,lead,9);
}
// Lowered terminal elbows, joints and roof curbs at precise axial stations.
function duct(points,size,h,base,paint=hood){
  for(let j=1;j<points.length;j++){
    const [x,y,z]=points[j-1],[a,b,c]=points[j],s=v(x,y,z-h/2),t=v(a,b,c-h/2);
    const d=t.sub(s),length=d.len(),align=Math.abs(d.z/length)<.821?Z:X;
    beam(s,t,h,size,paint,align);
    if(align===X)continue;
    const n=Math.max(1,Math.round(length/1.71));
    for(let k=0;k<n;k++){
      const p=s.add(d.scale((k+.5)/n)),g=d.unit().scale(.019);
      beam(p.sub(g),p.add(g),h+.024,size+.021,alloy,align);
      if(p.z-h*.5>base+.169){
        const cross=d.cross(Z).unit();
        for(const sign of [-1,1]){
          const u=p.add(cross.scale(sign*size*.398));
          B(u.x-.034,u.y-.03,base,u.x+.032,u.y+.033,p.z-.398*h,lead);
        }
      }
    }
  }
  for(const [i,[x,y,z]] of points.entries()){
    B(x-size*.502,y-size*.502,z-h-.011,x+size*.502,y+size*.502,z+.007,paint);
    if(!i||i===points.length-1){
      B(x-size*.442,y-size*.442,base,x+size*.442,y+size*.442,Math.max(base+.044,z-h+.032),paint);
      B(x-size*.638,y-size*.638,base-.021,x+size*.638,y+size*.638,base+.101,lead);
    }
  }
}
function weathered(){
  // Individual dark areas near the ducts are visible in 2024 and 2025.
  // Feather their edge without repeating one regular patch on every roof.
  const spots=[[28.968,5.493,1.268,.593],[27.887,5.333,.87,.426],[31.571,17.784,1.022,1.947],
    [29.674,17.037,.981,1.468],[28.863,18.092,1.173,.712],[30.977,16.623,.515,.859],
    [30.653,14.241,1.082,.934],[28.941,12.346,.914,1.124],[28.182,14.863,.661,.542],
    [25.618,19.27,1.551,1.014],[27.845,22.985,1.035,1.788],[30.25,32.132,1.636,.506]];
  for(const [i,[x,y,w,d]]of spots.entries()){
    for(let j=0;j<2;j++){
      const z=8.015+.0015*i+.005*j,r=j?.782:1.108;
      const ring=Array.from({length:22},(_,k)=>{
        const a=tau*k/22,t=r*(.846+.238*Math.sin(11.915*k+i)+.175*Math.cos(7.729*k+6*i));
        return v(x+w*t*Math.cos(a),y+d*t*Math.sin(a),z);
      });
      for(let k=0;k<22;k++)tri(v(x,y,z),ring[k],ring[(k+1)%22],j?(i%3?sand:latex):patch);
    }
  }
}
export function kingPlant(){
  const b=8.006;
  weathered();
  // North pair of extract hoods and a separate fan by the return wall.
  for(const y of [29.711,31.144])B(23.493,y-.443,b,24.104,y+.443,8.653,alloy);
  exhaust(26.131,32.039,b,8.832,.294);
  B(25.872,29.321,b,27.482,30.464,8.804,hood);
  B(25.818,29.285,8.773,27.517,30.492,8.929,tinCap);
  duct([[30.186,32.254,8.924],[31.182,32.222,8.981],[32.056,31.719,8.768]],.488,.422,b);
  B(29.784,31.296,b,30.823,32.247,8.776,hood);
  flasher(24.722,34.363,b,8.239,.116);
  // Concentric curved north-west return, visibly higher than the horizontal trunk.
  duct([[23.399,22.274,9.232],[23.399,23.454,9.412],[23.683,24.131,9.416],
    [24.617,25.137,9.454],[25.852,25.206,9.588]],.494,.597,b,tin);
  duct([[23.458,22.093,9.235],[26.198,22.093,9.27],[27.707,22.154,9.234],
    [29.862,22.082,9.207]],.814,.695,b,tinCap);
  flasher(26.441,26.256,b,9.257,.089);
  duct([[25.128,16.721,8.911],[25.222,19.362,8.694],[25.269,21.727,8.969]],.992,.548,b,tinCap);
  B(23.091,16.437,b+.073,25.928,18.979,8.848,hood);
  B(23.031,16.382,8.793,25.99,19.014,8.996,tinCap);
  B(23.198,16.502,b,25.82,18.816,b+.123,lead);
  B(24.847,15.198,b,27.621,17.489,9.343,hood);
  B(24.77,15.118,9.315,27.711,17.548,9.423,tinCap);
  exhaust(27.134,17.879,b,9.286,.257);
  for(let y=15.39;y<17.35;y+=.125)B(27.59,y,b+.315,27.649,y+.045,9.16,lead);
  duct([[22.269,11.672,9.161],[24.189,11.704,9.128],[25.673,11.781,9.08],
    [28.543,11.951,9.052]],.764,.607,b);
  for(const y of [11.264,12.328]){
    B(21.796,y-.034,7.898,22.724,y+.034,8.042,lead);
    beam(v(21.924,y,7.943),v(22.477,y,7.286),.048,.061,lead,Y);
  }
  B(21.844,10.389,b,24.539,12.479,8.893,hood);
  B(21.789,10.339,8.883,24.582,12.546,9.014,tinCap);
  airUnit(26.286,8.191,b,1.558,2.397,1.052,2,tinCap);
  B(27.799,8.947,b,29.614,10.474,8.919,hood);
  B(27.774,8.921,8.896,29.653,10.492,8.986,tinCap);
  flasher(31.704,4.618,b,8.341,.105);
}
export function oldPlant(){
  const b=6.527;
  slab(leaseCap,6.276,b,rubber,latex,rubber);
  rim(leaseCap,b-.027,b+.158,.131,lead);
  rim(leaseCap,b+.136,b+.198,.155,tin);
  slab(lowBack,3.282,3.456,rubber,latex);
  rim(lowBack,3.389,3.527,.117,tinCap);
  B(17.063,1.117,b,20.311,3.719,8.451,hood);
  B(17.003,1.062,8.432,20.369,3.757,8.528,tinCap);
  for(const x of [19.125,19.89])for(const y of [1.763,2.787]){
    rodZ(x,y,8.515,8.561,.269,zinc,14);
    rodZ(x,y,8.559,8.578,.239,onyx,14);
    for(let j=0;j<5;j++){
      const a=tau*j/5;
      const at=(k,r)=>v(x+r*Math.sin(k+a),y+r*Math.cos(k+a),8.582);
      quad(at(.05,.033),at(-.093,.207),at(-.598,.212),at(-.713,.048),tin);
    }
    for(let j=-2;j<=2;j++){
      const d=.081*j,hw=Math.sqrt(.252**2-d*d);
      B(x+d-.01,y-hw,8.589,x+d+.01,y+hw,8.604,zinc);
    }
  }
  for(let i=0;i<13;i++)B(17.15,1.092,b+.176+i*.116,18.473,1.145,b+.227+i*.116,lead);
  B(15.827,4.172,b,18.562,6.129,7.132,tin);
  duct([[16.328,5.121,7.71],[19.713,5.087,7.778],[20.199,4.829,7.766],
    [20.289,4.479,7.759],[19.902,3.653,7.746]],1.089,.759,b,tinCap);
  flasher(15.654,11.122,b,8.986,.145);
  duct([[20.217,11.997,7.801],[18.877,12.144,7.788],[18.768,13.347,7.842]],.389,.415,b);
  B(16.766,12.607,b,17.496,14.131,7.218,tin);
  flasher(19.512,12.316,b,9.062,.146);
  exhaust(15.958,14.321,b,7.28,.238);
  B(17.47,15.217,b,17.927,17.673,7.827,hood);
  flasher(17.731,15.875,7.814,8.791,.142);
  for(const x of [16.142,18.574])exhaust(x,17.073,b,7.37);
  duct([[17.124,20.691,7.164],[18.628,20.673,7.381],[19.217,22.056,7.409]],.519,.388,b);
  airUnit(18.522,21.796,b,1.482,2.734,.974,1,tinCap);
  flasher(19.469,24.87,b,7.77,.182);
}
export function alphaPlant(){
  // The pitched roof slopes away from both streets. The eaves are not
  // parallel to the long drain line which bends around the rear well.
  const nodes=[[-1.086,8.572],[5.863,8.244],[12.173,7.862],[18.58,7.817],
    [23.372,7.816],[23.419,7.984],[28.412,8.054],[36.41,8.206]];
  for(let i=1;i<nodes.length;i++){
    const [y,z]=nodes[i-1],[v1,z1]=nodes[i],x=8.941,a=15.274;
    const u=v(x,y,z),p=v(a,y,z),q=v(a,v1,z1),k=v(x,v1,z1);
    quad(u,p,q,k,paper);
    quad(v(x,v1,7.567),v(x,y,7.567),u,k,skirt);
    quad(v(a,y,7.568),v(a,v1,7.568),q,p,skirt);
    const [h,j]=v1<8?[8.972,8.976]:v1<27?[8.651,8.652]:[8.43,8.425];
    for(const t of [x+.051,a-.057]){
      B(t-.079,y,7.64,t+.073,v1,h,skirt);
      B(t-.104,y,j-.023,t+.105,v1,j+.049,tinCap);
    }
    for(let n=1;n<6;n++){
      const u=div(n,6,x,a);
      beam(v(u,y,z+.007),v(u,v1,z1+.007),.014,.017,tinCap,Z);
    }
  }
  B(8.957,-1.043,7.39,15.268,36.391,7.739,coke);
  B(9.084,36.276,7.697,15.173,36.412,8.392,skirt);
  B(9.075,36.226,8.378,15.188,36.458,8.458,tinCap);
  B(9.162,-1.099,8.382,15.087,-.73,9.248,skirt);
  // Long doubled trunk. First section above bakery datum; anchor feet
  // bear on a separate deck conforming to each half of the saddle.
  duct([[12.093,1.136,9.312],[11.689,2.783,9.24],[11.642,4.648,9.163],
    [11.728,8.298,8.916],[11.852,16.377,8.856],[11.977,21.527,8.899],
    [11.887,23.282,8.917]],.927,.587,7.769,tinCap);
  duct([[14.804,5.891,8.987],[12.591,5.916,8.995],[12.416,6.118,9.025]],.413,.473,7.732,tinCap);
  duct([[10.353,21.722,8.992],[10.441,23.603,9.156],[11.743,23.963,9.279]],.627,.549,7.798,hood);
  airUnit(10.751,22.877,7.789,2.118,2.266,1.426,1,hood);
  airUnit(11.041,25.62,8.031,2.343,2.486,1.467,2,hood);
  B(10.946,31.815,8.067,12.583,33.259,8.593,skirt);
  B(10.91,31.811,8.566,12.62,33.302,8.761,tinCap);
  B(11.116,32.013,8.759,12.407,33.086,8.798,lead);
  B(11.236,32.099,8.789,12.256,33.028,8.814,hood);
  flasher(10.425,29.483,8.027,8.424,.099);
}
export function warehousePlant(){
  const b=8.042;
  slab(warehouseCap,7.724,b,skirt,dry,coke);
  rim(warehouseCap,b-.008,b+.116,.129,skirt);
  rim(warehouseCap,b+.107,b+.193,.167,tinCap);
  for(let i=0;i<8;i++)B(.605+i*1.065,-.902,b, .631+i*1.065,36.245,b+.012,patch);
  for(const [x,y,d]of [[7.839,7.12,.797],[7.947,13.073,1.416],[8.083,19.251,1.153],[8.083,24.178,1.147]]){
    B(x-d/2,y-d/2,b,x+d/2,y+d/2,b+.316,ash);
    B(x-d/2-.017,y-d/2-.046,b+.315,x+d/2+.018,y+d/2+.024,b+.375,tinCap);
    B(x-d*.391,y-d*.391,b+.373,x+d*.391,y+d*.391,b+.406,alloy);
  }
  B(5.881,15.894,b,8.083,17.674,9.627,hood);
  B(5.823,15.84,9.568,8.142,17.713,9.731,tinCap);
  for(const x of [7.324,7.912])exhaust(x,16.809,9.721,10.033,.226);
  for(let j=0;j<11;j++)B(5.852,15.996,b+.247+j*.091,5.907,17.53,b+.273+j*.091,lead);
  airUnit(7.021,20.387,b,1.158,2.141,1.073,1,tin);
  exhaust(3.263,16.69,b,8.997,.369);
  exhaust(3.304,18.61,b,8.774,.289);
  exhaust(3.202,20.094,b,8.816,.315);
  exhaust(3.135,26.872,b,10.047,.297);
  exhaust(2.483,26.797,b,9.326,.217);
  duct([[.125,18.881,8.566],[1.031,18.881,8.669],[2.583,18.613,8.647]],.263,.247,b);
  B(6.275,8.813,b,6.488,9.295,8.993,lead);
  B(6.435,8.872,8.621,8.941,9.247,9.076,hood);
}
