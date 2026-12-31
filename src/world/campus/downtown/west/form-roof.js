// Roof surveys. Local X is along Stephanie, T runs towards Grange Road.
// The high band is L shaped: a screened, open machinery court occupies
// the southwest. Actual 2023 returns split upper finishes at 42.26/43.20.
// Compare municipal roof photos 2025 and the structural engineer's photo.
import {M,v,B,X,Y,Z,div,tau,rodZ,rod,beam,quad,tri,tube,span,panel,frame,
  flasher,airUnit,group,place} from './craft.js';
import {formOrigin,formAxis,formWidth} from './form-plan.js';
import * as c from './form-materials.js';

const membrane=new M(0xd6d6d0,.0213),grout=new M(0xa8a6a0,.0214),
  sheet=new M(0xc4c6c1,.0219),duct=new M(0xb0b3af,.42),
  exhaust=new M(0x9d9fa1,.497),coil=new M(0x353b40,.452),
  rail=new M(0x545965,.439),trim=new M(0x848987,.41),
  shale=new M(0x666363,.0213),trap=new M(0x484e50,.383),
  gravel=new M(0x868172,.0213),clay=new M(0x655548,.0217);
const sedum=[0x757644,0x806d47,0x656940,0x757942,0x847244,0x907550,0x7e834f]
  .map(k=>new M(k,.0217));
const w=formWidth;
function greenRoof(l,t,r,n,z,seed){
  B(l-.061,t-.053,z-.047,r+.058,n+.065,z+.043,gravel);
  B(l,t,z+.041,r,n,z+.085,sedum[seed%7]);
  const count=Math.ceil((n-t)*(r-l)*2.27);
  for(let j=0;j<count;j++){
    const k=(j*131+seed*221)%9331,a=(k*101)%1111/1111,b=(k*991)%4103/4103;
    const x=l+.29+(r-l-.58)*a,y=t+.28+(n-t-.56)*b;
    const h=z+.089+.012*Math.sin(k*313)+.012;
    const s=.16+.075*Math.sin(k*7);
    const u=sedum[(seed+k+Math.floor(x*1.45+y*.76))%7];
    tri(v(x-s,y-s*.866,h),v(x+s*.99,y-s*.6,h+.005),v(x-s*.293,y+s,h+.007),u);
  }
}
function ribbon(u,t,r,n,h,z,panels){
  span([u,t],[r,n],len=>{
    B(.003,-.046,h-.074,len-.005,.093,z,c.pearl);
    for(let i=0;i<panels;i++){
      const x=div(i,panels,0,len),k=div(i+1,panels,0,len);
      B(x+.017,-.061,h+.021,k-.014,-.034,z-.037,c.ceramic);
      B(x-.019,-.082,h-.053,x+.017,.068,z-.018,c.metal);
    }
    for(let a of [h+.064,h+.654,h+1.199])B(.001,-.094,a,len-.002,.008,a+.029,c.metal);
    B(-.058,-.119,z-.062,len+.071,.173,z+.015,c.cap);
    B(-.052,.023,z-.069,len+.068,.178,z+.036,membrane);
  });
}
function standpipe(x,t,z,h,r,m,goose=0){
  B(x-.237,t-.238,z-.037,x+.238,t+.24,z+.099,membrane);
  rodZ(x,t,z+.039,z+.238,r*1.52,coil,10,r*1.12);
  rodZ(x,t,z+.197,h,r,m,12);
  for(let a of [z+.253,h-.137])rodZ(x,t,a,a+.041,r*1.08,c.bead,12);
  if(goose){
    const p=(u,k)=>v(x+goose*u,t,k);
    tube([p(0,h),p(.052,h+.116),p(.157,h+.142),p(.233,h+.064),p(.237,h-.079)],r,m,10);
    rodZ(x+goose*.237,t,h-.088,h-.067,r*.841,c.charcoal,10);
  }else rodZ(x,t,h-.003,h+.011,r*.824,c.gasket,12);
}
function fan(x,y,z,phase){
  // Twelve distinct fans over the long heat exchanger. Blades and a
  // domed circular guard stay legible on a low FPV approach.
  const r=.436;
  rodZ(x,y,z-.016,z+.048,r+.022,trim,16);
  rodZ(x,y,z+.045,z+.056,r,coil,16);
  const at=(a,r,h)=>v(x+r*Math.cos(a),y+r*Math.sin(a),z+h);
  for(let k=0;k<5;k++){
    const a=tau*k/5+phase;
    quad(at(a,.072,.063),at(a+.064,.402,.061),at(a+.447,.372,.075),at(a+.883,.092,.079),c.edge);
  }
  rodZ(x,y,z+.065,z+.115,.083,c.bead,9);
  for(let j=0;j<16;j++){
    const a=tau*j/16,b=tau*(j+1)/16;
    for(let r of [.273,.427])quad(at(a,r,.119),at(a,r+.018,.119),at(b,r+.018,.119),at(b,r,.119),duct);
    if(!(j%2))beam(at(a,.054,.118),at(a,.437,.119),.014,.019,c.bead,Z);
  }
}
function machinery(){
  const z=37.543,h=42.258;
  B(1.947,1.961,z-.079,9.064,15.184,z,shale);
  // Raised inner weather screen. No exterior wall is drawn across
  // the plant court at the height of the air coils.
  B(1.807,1.914,z-.06,2.097,15.189,h-.131,duct);
  B(-.068,-.052,h-.178,2.061,15.175,h,membrane);
  B(2.059,-.049,h-.176,9.104,2.13,h-.003,membrane);
  B(1.948,1.937,z-.052,9.106,2.164,h-.053,sheet);
  B(8.879,2.054,z-.061,9.064,15.189,43.318,membrane);
  B(2.104,15.037,z-.061,9.065,15.198,43.214,sheet);
  for(let i=0;i<=12;i++){
    const t=div(i,12,2.097,15.022);
    B(2.092,t-.033,z,2.19,t+.035,h,c.edge);
    if(i%2===0)B(8.844,t-.027,z,8.916,t+.028,43.28,c.edge);
  }
  for(let height of [38.311,39.375,40.182,41.66,42.109]){
    B(2.045,2.027,height,2.209,15.109,height+.073,exhaust);
    B(2.049,2.138,height,8.933,2.251,height+.045,exhaust);
  }
  for(let t=2.531;t<9.817;t+=1.753){
    B(5.107,t-.049,z-.024,7.687,t+.049,38.271,trim);
    B(5.044,t-.071,38.244,7.743,t+.069,38.364,c.bead);
  }
  B(5.177,2.249,38.318,7.548,9.921,40.181,duct);
  B(5.159,2.211,40.143,7.569,9.945,40.261,sheet);
  for(let x of [5.139,7.528]){
    for(let y=2.293;y<9.86;y+=1.266)B(x,y,38.421,x+.051,y+1.113,40.031,coil);
    for(let t=38.599;t<40.035;t+=.119)B(x-.014,2.269,t,x+.057,9.867,t+.024,trim);
  }
  for(let i=0;i<6;i++)for(let k of [0,1]){
    const x=k?6.951:5.779,y=div(i+.5,6,2.263,9.905);
    B(x-.573,y-.597,40.232,x+.556,y+.608,40.283,c.chalk);
    fan(x,y,40.284,i*.403+k*.564);
  }
  for(let y of [2.313,6.183,9.842]){
    B(7.541,y-.059,38.438,8.231,y+.058,38.525,trap);
    B(8.124,y-.054,37.524,8.203,y+.054,38.462,trim);
  }
  for(let x of [7.773,8.017])rod(v(x,2.537,38.611),v(x,10.569,38.611),.079,exhaust,9);
  // Two openings along the western wall and a downturned white return.
  B(2.117,2.622,38.082,3.224,7.787,40.122,duct);
  for(let j=0;j<12;j++){
    const t=2.748+.412*j;
    B(2.1,t,40.081,3.257,t+.025,40.183,c.pearl);
  }
  for(let x of [2.375,2.758]){
    rod(v(x,2.805,40.115),v(x,7.422,40.115),.071,c.soffit,8);
    rodZ(x,7.42,z,40.176,.061,c.soffit,9);
  }
  B(2.167,7.617,z,4.283,9.381,39.118,grout);
  B(3.235,4.259,38.02,4.02,8.816,39.168,c.chalk);
  B(3.171,8.662,37.543,4.061,9.287,39.171,sheet);
  for(let i=0;i<8;i++)B(3.221,4.471+i*.575,39.13,4.043,4.502+i*.575,39.2,duct);
  B(2.202,11.216,z,5.904,13.943,40.236,c.cap);
  for(let x of [2.222,3.428,4.642])airUnit(x,11.411,39.697,1.189,1.982,.551,1,c.chalk);
  for(let t of [11.837,12.947]){
    B(5.817,t-.326,39.097,8.133,t+.329,40.121,duct);
    B(7.296,t-.354,37.531,8.19,t+.358,40.11,c.pearl);
  }
  B(5.977,12.328,z-.001,6.919,15.142,41.882,c.pearl);
  B(5.956,12.311,41.855,6.936,15.196,41.956,membrane);
  for(let i=0;i<15;i++)B(5.948,12.507+i*.168,41.946,6.932,12.528+i*.168,41.982,exhaust);
  for(let t of [10.488,10.748]){
    rod(v(5.782,t,38.168),v(8.447,t,38.168),.065,c.steel,8);
    rodZ(5.782,t,z,38.198,.066,trim,8);
    rodZ(8.438,t,z,38.221,.065,c.steel,8);
  }
}
function south(){
  const z=43.199;
  B(8.952,.005,41.417,w-.034,15.144,z,membrane);
  B(8.974,-.072,z-.036,9.327,15.123,z+.238,c.soffit);
  greenRoof(10.013,.844,20.364,14.074,z,5);
  for(let x of [10.094,20.249])for(let i=0;i<8;i++)
    B(x-.027,1.377+i*1.667,z+.066,x+.034,1.412+i*1.667,z+.098,c.bead);
  for(let [x,t]of [[14.933,3.119],[14.864,7.021],[14.938,11.164],[12.446,13.081]])
    flasher(x,t,z+.056,z+.291,.091,trim);
  B(14.996,11.756,z+.063,16.457,12.987,z+1.025,sheet);
  B(14.961,11.725,z+.986,16.491,13.023,z+1.054,membrane);
  for(let j=0;j<7;j++)B(15.047,11.721,z+.142+j*.107,16.412,11.744,z+.186+j*.107,rail);
  for(let [x,t,h,r,m,g]of [
    [20.68,7.331,44.32,.072,c.ceramic,1],[20.699,8.555,44.268,.073,c.chalk,1],
    [20.684,9.568,44.226,.077,c.chalk,1],[20.594,10.673,44.343,.09,c.ceramic,1],
    [20.478,11.949,44.834,.137,c.metal,-1],[20.483,13.492,44.915,.132,trim],
    [20.251,14.688,45.027,.134,c.metal],[12.406,5.397,43.975,.045,c.amber],
    [13.219,5.369,43.963,.042,coil],[12.501,10.402,44.114,.059,c.chalk],
  ])standpipe(x,t,z,h,r,m,g);
  for(let x of [19.832,20.676]){
    B(x-.047,11.523,z-.02,x+.044,11.588,44.82,c.bead);
    B(x-.043,14.527,z-.02,x+.042,14.607,45.031,trim);
    B(x-.038,11.507,44.169,x+.052,14.59,44.254,exhaust);
  }
  for(let t of [11.542,12.823,14.55])B(19.731,t-.03,44.188,20.91,t+.045,44.242,c.bead);
  for(let [x,t,r,n,k]of [[-.076,-.361,w+.081,-.361,34],[w+.091,-.324,w+.091,15.196,25],
    [w+.053,15.166,-.159,15.166,34],[-.126,15.139,-.126,-.349,25]]){
    ribbon(x,t,r,n,41.513,43.474,k);
  }
  // Bridge the projecting south cornice back to its cap.
  B(-.114,-.319,41.443,w+.134,.046,41.676,c.soffit);
  B(8.953,-.315,43.123,w+.177,.075,z+.013,membrane);
  B(-.121,-.304,42.097,8.969,.049,42.254,membrane);
  for(let x of [.176,1.991,6.375])standpipe(x,14.788,42.091,44.041,.056,c.metal);
  machinery();
}
function north(){
  const z=41.671;
  B(.017,15.21,z-.048,w-.027,40.56,z,membrane);
  for(let [x,y,u,t,k]of [
    [1.039,15.989,7.477,22.077,5],[1.097,22.912,7.446,29.352,6],
    [1.05,30.365,6.907,39.369,4],[12.115,15.961,20.019,22.029,1],
    [13.785,22.896,19.996,29.359,0],[13.835,30.387,20.09,39.234,3],
    [12.118,32.336,13.841,39.229,3],
  ])greenRoof(x,y,u,t,z,k);
  for(let y of [18.65,26.354,34.772])for(let x of [3.888,16.792]){
    B(x-.318,y-.327,z+.065,x+.29,y+.281,z+.113,membrane);
    flasher(x,y,z+.11,z+.274,.096,c.metal);
  }
  for(let [x,t,r,n,h]of [[8.662,15.221,11.746,29.701,42.253],
    [11.688,22.188,13.418,32.061,42.321],[7.415,29.615,11.062,39.011,43.234]]){
    B(x,t,z-.029,r,n,h-.034,duct);
    B(x-.036,t-.028,h-.061,r+.035,n+.031,h,membrane);
    for(let y=t+.304;y<n-.113;y+=1.713)B(x-.045,y,h-.036,r+.039,y+.024,h+.026,c.chalk);
    for(let x0 of [x+.134,r-.188])B(x0,t+.116,h-.014,x0+.034,n-.089,h+.031,c.pearl);
  }
  // The short link turns westward at the taller end.
  B(11.052,29.673,z-.043,11.718,31.977,42.244,c.soffit);
  B(6.954,27.575,z-.021,8.884,29.312,41.946,c.soffit);
  for(let [x,t,u,n]of [[0,15.171,.197,40.576],[w-.222,15.169,w,40.574],[.207,40.392,w-.225,40.576]]){
    B(x,t,z-.173,u,n,41.852,c.paper);
    B(x-.051,t-.018,41.832,u+.042,n+.021,41.923,c.bead);
  }
  for(let x of [.444,2.147])standpipe(x,16.379,z,44.107,.061,c.metal);
  for(let t of [20.207,21.258])standpipe(.62,t,z,44.132,.07,c.metal);
  for(let a of [42.227,43.87])B(.421,16.328,a,2.184,16.396,a+.063,c.metal);
}
export function formRoof(){
  group('FORM · open machinery well, south screens and planted roof');
  place(v(...formOrigin),v(...formAxis),south);
  group('FORM · upper roof gardens, shafts and flashings');
  place(v(...formOrigin),v(...formAxis),north);
}
