// North canopy and vestibule, seen across the paving from Grange Road.
// The font is redrawn in the project lettering system. The distant agency
// badge and the red partner logo remain symbolic, not scans of the originals.
import {
  B,M,X,Y,Z,v,group,place,quad,rod,rodZ,frame,panel,beam,
  emitter,text,tau,brass,zinc,lead,onyx,alloy,
} from './craft.js';
import {settlementAxis,settlementOrigin,lobby,wingNorth} from './settlement-plan.js';
import {lowercase} from './queen-type.js';
import * as c from './settlement-palette.js';
import {sideGlazing,shopLight} from './queen-joinery.js';
const signWhite=new M(0xe5e6e0,.0219),red=new M(0xb64243,.28),
  grey=new M(0x626667,.42),sand=new M(0xc38e36,.0219),
  wheel=new M(0x254f86,.0219),oak=new M(0x765944,.0218),
  oakLite=new M(0x987151,.0218),lamp=new M(0xffefcb,1.713),
  window=new M(0x41606a,-8.365),green=new M(0x28423d,.0219);
const [x0,t0,x1,t1]=lobby;
const mouth=25.679;
function nameplate(){
  B(-3.346,-.221,2.894,2.13,.103,3.481,grey);
  B(-3.318,-.243,2.928,2.108,-.185,3.458,signWhite);
  B(-3.308,-.25,3.409,2.107,-.232,3.43,c.sill);
  B(-3.317,-.26,2.94,-2.76,-.236,3.439,green);
  B(.469,-.256,2.947,.484,-.239,3.434,c.sill);
  for(let s of [-1,1])for(let z of [2.982,3.381]){
    const x=s===1?2.057:-3.274;
    rod(v(x,-.266,z),v(x,-.272,z),.012,c.steel,7);
  }
  const cx=-3.038;
  rod(v(cx,-.239,3.193),v(cx,-.274,3.193),.207,c.sill,24);
  rod(v(cx,-.269,3.193),v(cx,-.281,3.193),.184,green,24);
  for(let j=-3;j<=3;j++){
    const x=cx+.032*j,h=3.26+.047*Math.cos(j*.62);
    B(x-.009,-.289,3.089,x+.009,-.275,h,c.sill);
  }
  lowercase('University Settlement',-1.158,-.268,3.184,2.971,.217,c.black,.146,.089);
  text('YOUR NEIGHBOURHOOD',1.189,-.262,3.301,1.183,.064,grey);
  text('COMMUNITY CENTRE',1.213,-.262,3.169,1.107,.066,grey);
  text('SINCE 1910',1.18,-.261,3.051,.612,.062,grey);
  rod(v(1.893,-.25,3.129),v(1.893,-.276,3.129),.077,red,11);
  rod(v(1.893,-.272,3.129),v(1.893,-.287,3.129),.046,signWhite,11);
  B(1.778,-.269,2.998,2.019,-.245,3.027,red);
}
function badge(x,y,z){
  B(x-.076,y-.017,z-.099,x+.078,y+.023,z+.108,wheel);
  for(let j=0;j<=9;j++){
    const p=t=>v(x-.013+.036*Math.cos(t*.614),y-.026,z-.025+.036*Math.sin(t*.614));
    rod(p(j),p(j+1),.006,c.ivory,5);
  }
  rod(v(x-.012,y-.028,z+.032),v(x+.008,y-.028,z-.022),.006,c.ivory,5);
  rod(v(x+.002,y-.029,z-.019),v(x+.05,y-.029,z-.034),.005,c.ivory,5);
  rod(v(x-.015,y-.029,z+.054),v(x-.015,y-.031,z+.057),.012,c.ivory,7);
}
function leaf(a,b,t,k){
  const [z,h]=[.232,2.459];
  frame(a,b,t,z,h,.068,.081,c.rim);
  panel(a+.06,b-.064,t+.048,z+.061,h-.063,window);
  B(a+.051,t+.003,z+.052,b-.054,t+.083,.459,c.sill);
  B(a+.046,t-.006,1.214,b-.048,t+.091,1.355,c.rim);
  B(a+.012,t-.018,2.374,b-.016,t+.064,2.458,c.sill);
  if(k===0){
    badge(a+.162,t-.022,1.442);
    B(a+.096,t-.019,1.307,a+.224,t+.041,1.349,c.steel);
  }else if(k===1){
    B(b-.439,t-.017,1.495,b-.143,t+.01,2.073,signWhite);
    B(b-.413,t-.028,1.982,b-.171,t-.011,2.034,c.leaf);
    for(let j=0;j<9;j++){
      const l=b-.399,h=1.919-j*.041;
      B(l,t-.027,h,l+.167+.038*Math.sin(j),t-.016,h+.012,grey);
    }
  }
}
function access(){
  // Sliding entrance photographed partly open. Closed for the collision
  // model, with a visibly deep lobby, second door set and reception desk.
  const y=.104;
  for(let [a,b]of [[-3.226,-2.591],[.425,1.977]]){
    frame(a,b,y,.208,2.866,.058,.105,c.rim);
    panel(a+.048,b-.049,y+.072,.246,2.815,window);
    B(a+.044,.102,2.439,b-.048,.219,2.523,c.sill);
    const x=(a+b)/2;
    B(x-.099,.092,1.922,x+.107,.143,2.116,c.ivory);
    B(x-.072,.083,1.932,x+.083,.111,2.013,c.leaf);
  }
  B(-2.705,.042,2.647,.397,.197,2.916,c.sill);
  B(-2.627,-.027,2.492,.371,.211,2.677,c.rim);
  B(-2.301,-.051,2.563,-2.113,.018,2.611,c.black);
  B(-2.609,.074,.214,.451,.295,.244,c.rim);
  B(-2.641,.074,.234,-2.547,.241,2.535,c.rim);
  leaf(-2.538,-1.529,.191,2);leaf(-1.524,-.619,.163,0);leaf(-.613,.395,.189,1);
  B(.399,.019,.204,.528,.276,2.919,c.rim);
  B(.496,.096,2.417,2.034,.196,2.493,c.rim);
  B(1.697,.09,.219,1.761,.203,2.471,c.sill);
  for(let j=0;j<16;j++){
    const x=-3.213+j*.331;
    if(x>-2.58&&x<.478)continue;
    B(x,.134,1.369,x+.047,.155,1.403,c.ivory);
  }
  frame(-2.394,.291,3.227,.211,2.737,.109,.187,c.sill);
  leaf(-2.292,-1.011,3.276,2);leaf(-1.001,.184,3.278,2);
  B(-3.307,3.304,.184,-2.38,3.576,3.413,c.hall);
  B(.253,3.327,.174,2.032,3.526,3.518,c.wall);
  B(-3.399,4.432,.211,2.168,4.642,3.566,c.cold);
  B(-3.326,.238,.212,2.068,4.462,.236,c.floor);
  B(-2.427,.392,.231,.016,3.255,.246,c.charcoal);
  for(let j=0;j<14;j++){
    const t=.421+j*.201;
    B(-2.405,t,.242,-.004,t+.019,.248,c.steel);
  }
  B(.947,1.237,.229,1.963,3.032,1.202,oak);
  B(.865,1.126,1.172,2.019,3.08,1.264,c.chalk);
  for(let i=0;i<6;i++){
    const x=.956+i*.164;
    B(x,1.223,.354,x+.044,1.237,1.168,oakLite);
  }
  B(1.267,1.517,1.256,1.404,1.583,1.459,c.metal);
  B(1.121,1.512,1.422,1.587,1.623,1.757,c.black);
  for(let x of [-2.411,-.632,1.247])for(let y of [1.104,2.632])
    shopLight(x,y,3.132,1.134,.143,lamp);
  B(-3.299,.089,3.109,2.187,3.432,3.198,c.ceiling);
  emitter(v(-1.811,1.29,2.531),3.443,.73,0xffe7bd);
}
function brassLetter(){
  for(let u of [-5.854,-4.679,-3.666]){
    rod(v(u,-.053,2.535),v(u,-.083,2.535),.016,alloy,7);
  }
  B(-6.564,.009,.162,-3.293,.437,3.161,c.earth);
  B(-6.513,-.081,2.798,-3.267,.194,3.008,c.lintel);
  B(-6.577,-.099,2.997,-3.196,.201,3.157,c.oxidized);
  B(-5.584,-.182,2.631,-5.228,.029,2.878,grey);
  for(let z of [2.678,2.739,2.8])B(-5.59,-.188,z,-5.217,-.167,z+.024,c.steel);
  text('23 GRANGE ROAD',-4.877,-.022,2.406,1.591,.142,c.charcoal);
  B(-4.019,-.044,1.441,-3.513,.014,2.127,c.ivory);
  B(-3.988,-.065,2.008,-3.534,-.038,2.099,c.leaf);
  for(let j=0;j<9;j++){
    const h=1.909-j*.042;
    B(-3.952,-.061,h,-3.603+.042*Math.sin(j),-.039,h+.017,grey);
  }
  B(-4.184,-.046,1.053,-3.335,.025,1.352,c.toe);
  B(-4.233,-.072,.333,-3.288,.034,.998,c.mortar);
  B(-3.355,-.026,.192,-3.21,.385,3.299,c.post);
}
function head(){
  nameplate();access();brassLetter();
  B(1.976,-.047,.157,2.224,.436,3.291,c.post);
  B(2.172,.027,.173,2.957,.342,3.242,c.earth);
  B(2.081,-.055,2.853,2.997,.174,3.153,c.lintel);
  B(2.174,-.052,.086,2.981,.287,.463,c.toe);
  B(2.204,.005,.984,2.939,.29,1.102,c.lintel);
  B(2.423,-.116,2.541,2.706,.102,2.786,c.steel);
  B(2.461,-.151,2.563,2.66,-.103,2.739,c.sill);
  B(2.149,-.069,3.077,3.007,.145,3.356,c.oxidized);
}
function vestibule(){
  place(v(mouth,t1),X.scale(-1),head);
  B(x0,wingNorth-.039,.146,x0+.236,t1,3.271,c.clay);
  B(x1-.174,wingNorth-.031,.08,x1,t1+.011,3.291,c.liver);
  B(x0-.063,wingNorth-.089,3.069,x1+.126,t1+.134,3.535,c.lintel);
  B(x0-.044,wingNorth-.141,3.516,x1+.124,t1+.126,3.568,c.membrane);
  for(let x of [x0-.078,x1+.074]){
    B(x-.047,wingNorth-.085,3.416,x+.052,t1+.169,3.614,c.oxidized);
  }
  B(x0-.129,t1+.083,3.458,x1+.129,t1+.183,3.619,c.edge);
  for(let j=0;j<5;j++){
    const x=24.137+j*1.641;
    B(x,wingNorth+.231,3.564,x+.025,t1+.072,3.574,c.streak);
  }
  const x=21.516,y=19.172;
  B(x-.471,y-.254,.215,x+.481,y+.25,.833,sand);
  for(let u of [-.25,0,.25]){
    B(x+u-.024,y+.206,.291,x+u+.028,y+.276,.776,c.gold);
  }
  B(x-.533,y-.265,.777,x+.509,y+.294,.887,c.yellow);
  for(let j=0;j<2;j++){
    const u=x-.491+.501*j;
    B(u,y-.251,.883,u+.477,y+.258,.928,sand);
  }
}
export function entrance23(){
  group('University Settlement · 23 Grange Road / sliding doors, canopy, signs');
  place(v(...settlementOrigin),v(...settlementAxis),vestibule);
}
