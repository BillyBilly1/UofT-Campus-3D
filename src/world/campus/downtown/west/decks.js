// AGO roofs measured on Toronto 2025 ortho and planning building 459.
// Walking-level walls stop at the soffit. None of these upper roof plates
// adds a collision in the accessible portico or the two service courts.
import {
  M,B,X,Y,Z,v,quad,tri,face,panel,group,place,span,emitter,rod,rodZ,
  plate,slab,rect,rim,beam,edges,mix,div,airUnit,flasher,frame,fittedDoor,
  rainpipe,text, maple,walnut,alloy,iron,shell,zinc,ash,lead,soot,
  ice,snow,sill,black,onyx,rubber,stone,granite,ivory,lamp,cream,cedar,
  clear,highGlass,shield,blueGlass,brass,oldRed,warmWall,tile,
} from './craft.js';
const concrete = new M(0xbebbae,.0214), sky = new M(0xa2c7d3,-7),
  grating = new M(0x646466,.432), flash = new M(0xe0e3df,.49),
  chalk = new M(0xe2e1d5,.0214), cobble = new M(0xb2aa9d,.0213),
  deck = new M(0xc8c2b9,.0213), lightRoof = new M(0xd9d8d0,.0213),
  grit = new M(0x8c8a82,.0213), petrol = new M(0x214d61,.0219),
  tin = new M(0xbbbebc,.369), ochre = new M(0xbb8557,.0218),
  painted=new M(0xe0d8c6,.0216), flake = new M(0xafa69e,.0216);

function coping(p,h,body=chalk,w=.196){
  rim(p,h-.076,h+.229,w,body);
  rim(p,h+.222,h+.289,w+.068,flash);
}
function lightBank(x,y,w,d,flat,h,n,m,curb=.42) {
  const at=(i,j,z=0)=>v(x+w*i/n,y+d*j/m,flat+h+z);
  B(x+.077,y+.077,flat-.03,x+w-.077,y+d-.077,flat+.09,grating);
  for(let i=0;i<=n;i++){
    beam(at(i,0),at(i,m),.131,.109,ice,Z);
    if(i===n)break;
    quad(at(i,0),at(i+1,0),at(i+1,m),at(i,m),sky);
    if(i%3===1)beam(at(i+.5,0,-.186),at(i+.5,m,-.186),.111,.121,maple,Z);
  }
  for(let j=0;j<=m;j++)beam(at(0,j),at(n,j),.096,.127,alloy,Z);
  for(const [a,b,norm] of [[at(0,0),at(n,0),Y.scale(-1)],[at(n,m),at(0,m),Y],
    [at(n,0),at(n,m),X],[at(0,m),at(0,0),X.scale(-1)]]) {
    beam(a,b,.091,.164,snow,Z);
    const c=a.add(norm.scale(curb)).add(v(0,0,.008-h)),d=b.add(norm.scale(curb)).add(v(0,0,.008-h));
    quad(a,c,d,b,chalk);
    beam(c,d,.063,.08,alloy,Z);
    const next=c.add(norm.cross(Z).scale(curb));
    const prev=d.sub(norm.cross(Z).scale(curb));
    tri(c,a,next,flash);tri(b,d,prev,flash);
  }
}
function westernWells() {
  // Seven linear north lights behind the shorter Beverley tear.
  span([518.03,-1010.55],[533.52,-1010.19],w=>{
    for(let j=0;j<7;j++){
      const y=3.032*j,b=y+.375,t=y+2.871;
      B(0,y,11.928,w,t,12.755,chalk);
      const at=(x,d,z)=>v(x,d,z);
      const a=at(0,b,13.943),p=at(w,b,13.943),
        q=at(w,t,12.752),d=at(0,t,12.752);
      quad(a,p,q,d,snow);
      quad(at(0,y,12.741),at(w,y,12.741),p,a,highGlass);
      for(let x=0;x<w;x+=1.309)beam(at(x,y,12.714),at(x,b,13.946),.071,.139,iron,X);
      for(const x of [0,w]){
        quad(at(x,y,12.735),at(x,b,13.941),at(x,t,12.753),at(x,t,12.662),ice);
        beam(at(x,b,13.937),at(x,t,12.769),.124,.114,flash,X);
      }
      beam(a,p,.128,.235,flash,Z);
      beam(d,q,.067,.149,alloy,Z);
    }
  });
}
function northDeck(){
  // Independent ceiling keeps the deep shop windows clear of backing
  // geometry. Lobby continues behind the inner door bank.
  const nw=[[515.72,-1014.96],[542.25,-1014.91],[542.25,-985.15],[515.72,-985.793]];
  slab(nw,4.421,11.987,concrete,cobble,shell);coping(nw,11.987);
  B(515.72,-1014.96,.015,542.34,-991.042,4.445,stone);
  B(515.72,-991.104,.015,519.24,-985.75,4.527,concrete);
  B(541.88,-991.156,.014,542.49,-984.267,4.495,concrete);
  westernWells();
  const centre=[[542.25,-1014.892],[568.379,-1014.735],[568.39,-1012.91],
    [595.458,-1012.62],[595.458,-1014.734],[621.795,-1014.42],
    [621.783,-986.805],[542.25,-986.725]];
  slab(centre,4.501,18.004,chalk,deck,shell);
  coping(centre,18.004,concrete);
  // Gallery rear wall and concrete downstands over the portico.
  B(542.211,-986.868,4.383,623.58,-984.328,6.187,shell);
  B(542.269,-986.864,18.002,621.826,-983.176,18.301,shell);
  B(542.161,-1014.76,.077,621.808,-998.883,4.56,concrete);
  for(const [a,b] of [[542.17,578.59],[586.53,623.51]])B(a,-998.953,.044,b,-991.079,4.572,stone);
  for(const [a,b] of [[551.1,565.4],[599.32,613.48]]) {
    const y=a<590?-1008.224:-1007.653;
    B(a-.46,y-.452,18,b+.46,y+6.37,18.333,grit);
    B(a,y,18.292,b,y+5.992,22.25,concrete);
    B(a+.487,y+.518,22.242,b-.487,y+5.55,22.312,cobble);
    coping(rect(a,y,b,y+5.99),22.25);
    for(let x=a+.899;x<b;x+=1.351) B(x,y-.026,18.416,x+.044,y+.115,22.177,ash);
    for(const z of [18.49,19.907,21.355])B(a-.032,y-.017,z,b+.03,y+.04,z+.031,grit);
  }
  for(const [x,w,d,n] of [[551.515,4.996,4.68,4],[560.364,4.965,4.68,4],
      [577.176,11.895,4.746,8],[600.336,4.717,4.571,4],[609.397,4.387,4.542,4]])
    lightBank(x,-990.057,w,d,18.013,1.842,n,3,1.013);
  for(const [x,y] of [[567.5,-996.02],[617,-1003.05],[567.84,-986.77],[565.73,-986.766]])flasher(x,y,18.01,18.722,.144);
  for(const x of [548.41,574.91,593.24,617.44])B(x-.181,-1014.4,18,x+.193,-990,18.038,cobble);
}
function eastDeck(){
  const p=[[621.76,-1014.51],[664.025,-1014.18],[664.026,-1010.53],
    [678.32,-1010.512],[678.29,-985.398],[656.06,-985.38],[623.42,-984.16],[621.76,-984.15]];
  slab(p,4.407,11.946,shell,cobble,concrete);coping(p,11.946);
  B(621.73,-1014.345,.152,664.04,-990.93,4.456,stone);
  B(664.006,-1010.498,.129,678.29,-990.944,4.492,shell);
  B(677.932,-991.01,.056,678.294,-985.42,4.573,stone);
  B(621.763,-986.92,4.522,656.184,-985.455,6.263,shell);
  const plant=[[621.78,-1014.521],[643.278,-1014.287],[643.244,-1002.85],[621.78,-1003.158]];
  slab(plant,11.922,15.142,stone,deck);coping(plant,15.142);
  airUnit(625.25,-1009.49,15.127,3.281,3.03,1.297,1);
  airUnit(632.72,-1009.37,15.125,3.032,2.807,1.218,1);
  B(628.527,-1008.125,15.533,632.795,-1007.03,16.106,alloy);
  B(627.18,-1012.917,15.288,641.94,-1012.311,15.711,tin);
  for(const x of [625.51,626.18,639.41])flasher(x,-1011.72,15.126,16.986,.121);
  // Paired round cooling fans, screens and exposed trunk runs.
  airUnit(647.37,-1008.781,11.943,11.54,6.844,2.353,3,shell);
  B(648.24,-1012.01,12.081,650.14,-1008.312,13.327,alloy);
  B(659.417,-1009.127,11.918,659.648,-1001.091,14.45,lead);
  for(let i=0;i<14;i++)B(659.481,-1009.154,12.04+i*.172,659.716,-1001.074,12.116+i*.172,alloy);
  for(let x=642.085;x<669;x+=3.48)for(let k=0;k<3;k++){
    const y=-998.99+k*3.441;
    B(x-.171,y-.167,11.947,x+3.286,y+3.225,12.038,lead);
    lightBank(x,y,2.829,2.756,12.037,.844,2,2,.136);
  }
  B(628.377,-1002.78,11.933,640.584,-999.276,13.262,ochre);
  for(let k=0;k<24;k++)B(628.499+k*.5,-1002.79,13.249,628.536+k*.5,-999.262,13.301,cream);
  lightBank(666.039,-1007.611,1.803,1.811,11.94,.53,1,1,.286);
  lightBank(671.52,-1007.663,1.791,1.729,11.94,.53,1,1,.286);
  for(let x=659.11;x<677;x+=2.886)flasher(x,-1000.856,11.935,12.415,.074,flash);
}
export function galleryDecks(){
  group('AGO / north galleries · five roof lights, mechanical blocks and seven sawteeth');
  northDeck();
  group('AGO / eastern light grid and cooling plant');
  eastDeck();
}
