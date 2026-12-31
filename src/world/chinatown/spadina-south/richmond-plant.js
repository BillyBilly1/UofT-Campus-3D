// Fabrik, upper and lower roofs OIDs 136426 / 136425. 2025 Toronto
// orthophoto resolves six pairs of large fans, a separate four-fan box,
// a planted roof wrapping the plant and a narrow west terrace. Duct
// sections, unit elevations, service tile sizes and guards are inferred.
import {M,v,rod,pole,B,quad,roofPanel,cast,tin,iron,zinc,slate} from './kit.js';

const sedum=new M(0x8b854f,.0217), moss=new M(0x777c49,.0217),
  membrane=new M(0xaaa79c,.29), gravel=new M(0xc9c5b5,.0214), curb=new M(0xbab5a4,.147);
function fan(x,y,z,r){
  pole(x,y,z,z+.072,r,slate,16);
  pole(x,y,z+.071,z+.084,r-.049,iron,16);
  for(let i=0;i<5;i++){
    const a=i*Math.PI*.4;
    function p(u,q,d){return v(x+Math.cos(a)*u-Math.sin(a)*q,y+Math.sin(a)*u+Math.cos(a)*q,z+d);}
    quad(p(r*.107,-.03,.103),p(r*.84,-r*.061,.096),p(r*.786,r*.232,.152),p(r*.153,r*.194,.127),slate);
  }
  pole(x,y,z+.09,z+.166,r*.197,zinc,8);
  for(let j=-2;j<=2;j++){
    const q=j*r*.33,w=Math.sqrt(r*r-q*q);
    rod(v(x-w,y+q,z+.18),v(x+w,y+q,z+.18),.014,slate,4);
  }
  rod(v(x,y-r,z+.191),v(x,y+r,z+.191),.013,zinc,5);
}
function rim(l,r,a,b,h){
  for(const q of [l,r]){
    B(q-.085,a-.066,h-.023,q+.087,b+.042,h+.421,curb);
    B(q-.121,a-.111,h+.417,q+.112,b+.123,h+.487,tin);
  }
  for(const q of [a,b]){
    B(l+.085,q-.081,h-.019,r-.084,q+.079,h+.42,curb);
    B(l+.109,q-.106,h+.413,r-.12,q+.109,h+.483,tin);
  }
}
function surface(l,r,b,t,h,m){
  const cols=Math.ceil((r-l)/1.37),rows=Math.ceil((t-b)/1.53);
  const w=(r-l)/cols,d=(t-b)/rows;
  B(l,b,h-.014,r,t,h+.102,m);
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
    const x=l+w*i,y=b+d*j;
    if(m===sedum){
      if((i*13+j*9)%5===1||(i===3&&j>2))
        roofPanel(x+.015,x+w-.01,y+.027,y+d-.015,h+.116,moss);
    }else roofPanel(x+.018,x+w-.021,y+.018,y+d-.021,h+.121,(i+3*j)%7===2?cast:membrane);
  }
}
export function fabrikPlant(id,h){
  if(id===136425){
    rim(-90.768,-82.803,-607.14,-588.244,h);
    surface(-90.622,-82.938,-606.999,-588.377,h,membrane);
    for(const y of [-602.57,-595.992]){
      B(-89.369,y-.749,h+.106,-87.897,y+.901,h+.79,zinc);
      B(-89.416,y-.813,h+.785,-87.843,y+.94,h+.88,tin);
      fan(-88.631,y,h+.879,.483);
      B(-88.017,y-.242,h+.231,-84.33,y+.233,h+.509,slate);
    }
    B(-84.631,-602.761,h+.12,-84.153,-591.607,h+.532,zinc);
    for(let i=0;i<5;i++)B(-84.678,-601.549+i*1.811,h+.108,-84.116,-601.451+i*1.811,h+.566,tin);
    B(-89.64,-589.49,h+.091,-87.263,-588.709,h+.587,slate);
    return true;
  }
  if(id!==136426)return false;
  rim(-82.268,-55.981,-607.259,-588.312,h);
  B(-82.14,-607.125,h-.015,-56.101,-588.458,h+.06,gravel);
  surface(-81.768,-56.711,-606.665,-594.036,h,sedum);
  surface(-81.758,-75.573,-594.034,-591.684,h,sedum);
  surface(-63.042,-56.715,-594.034,-588.947,h,sedum);
  const z=h+1.205;
  B(-75.028,-593.592,h+.046,-63.705,-588.623,z,slate);
  B(-81.676,-591.076,h+.053,-74.975,-588.636,z,slate);
  for(const [l,r,a,b]of [[-81.547,-75.093,-590.927,-588.848],[-74.827,-63.852,-593.438,-588.832]]){
    roofPanel(l,r,a,b,z+.018,iron);
    for(let p=l+.164;p<r-.125;p+=.291)B(p-.017,a-.146,h+.213,p+.019,a-.092,z-.113,zinc);
  }
  B(-80.331,-590.891,z+.016,-75.509,-589.089,z+.62,zinc);
  B(-80.217,-590.812,z+.614,-75.61,-589.162,z+.704,tin);
  B(-73.04,-591.404,z+.012,-65.551,-588.951,z+1.145,curb);
  B(-73.072,-591.454,z+1.141,-65.51,-588.923,z+1.216,tin);
  for(let j=0;j<6;j++){
    const x=-72.274+j*1.187;
    for(const y of [-589.563,-590.769])fan(x,y,z+1.214,.498);
    for(let i=0;i<5;i++)B(x-.452,-591.422,z+.188+.157*i,x+.464,-591.395,z+.245+.157*i,slate);
  }
  B(-79.901,-596.479,h+.09,-77.181,-593.916,h+1.19,membrane);
  B(-79.953,-596.491,h+1.17,-77.097,-593.856,h+1.294,curb);
  for(const x of [-79.13,-77.956])for(const y of [-595.722,-594.636])fan(x,y,h+1.291,.399);
  B(-74.139,-598.841,h+.091,-72.427,-594.531,h+.904,tin);
  for(const y of [-597.48,-595.971])B(-74.177,y,h+.087,-72.399,y+.099,h+.952,zinc);
  B(-76.614,-599.427,h+.098,-73.133,-598.675,h+.513,zinc);
  for(const x of [-76.199,-75.457,-74.688])pole(x,-599.104,h+.506,h+.712,.211,tin,7);
  B(-70.197,-596.029,h+.092,-68.633,-594.287,h+.294,gravel);
  B(-70.063,-595.929,h+.27,-68.704,-594.389,h+.36,slate);
  for(const [x,y] of [[-68.28,-598.261],[-78.396,-601.096],[-58.511,-591.368],[-57.778,-602.092]]){
    B(x-.237,y-.222,h+.092,x+.206,y+.238,h+.153,gravel);
    pole(x,y,h+.143,h+.212,.154,zinc,8);
  }
  return true;
}
