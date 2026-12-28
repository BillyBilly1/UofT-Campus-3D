// 1918 shop pair with a wave parapet and oval cartouche. The three
// doors use distinct openings, not the two civic lease lines.
// Dimensions scaled to CBRE 522A, straight-on photo on page 7.
import { B,M,X,Y,Z,v,rod,tri,quad,panel,face,group,place,span,lead,zinc,iron,brass,
  ash,oak,cream,lamp,emitter,glazing } from '../../axis-north/fabric.js';
import { label,enamel,ivory } from '../../yonge-mid/finishes.js';
import { studio,slats } from './suites.js';
import { elevation,sash,roomLight } from './assembly.js';
import { cashier,pendant,stool } from './bay-interiors.js';
import { soupEnds,shared522,stairs524 } from './kitchen-site.js';
const relief=new M(0x948476,.0214),plaster=new M(0xaa998b,.0214),stone=new M(0xc0ad9b,.0216);
const whitish=new M(0xd0caba,.319),wash=new M(0xeee7da,.0216),char=new M(0x352b26,.317);
const base=new M(0x211e20,.324),grout=new M(0x473f3b,.0216),paper=new M(0xe6dfca,.377);
const tile=new M(0x403937,.0216),light=glazing(-8),creamTop=new M(0xebd7aa,.304);
const ochre=new M(0xd17d2a,.349),soupe=new M(0xae3825,.311),rice=new M(0xf3d7ad,.357);
const jade=new M(0x456f54,.319),salad=new M(0x99ad4f,.341),darkRed=new M(0xa41e24,.347);
const accent=new M(0x9c1820,1.186),open=new M(0xff5653,1.528),blue=new M(0x9174ff,1.524);
const upstairs=sash([.5],whitish,[.485],[1,.075,.461]);
const shade=new M(0x594932,.37911);
const ink=(p,a,b,d,m)=>rod(p(...a),p(...b),d,m,5);
function oval(cx,y,z,r,h,detail=32){
  // The outline is pointed at the ends, flattening at the centre of
  // the top and bottom. The inner face is flush with the old render.
  const p=(s,i,d,t)=>v(cx+r*i,y+d,z+s*h*(1-Math.abs(i)**2.29)**.663+t);
  for(const s of [-1,1])for(let j=0;j<detail;j++){
    const a=2*j/detail-1,b=2*(j+1)/detail-1;
    rod(p(s,a,.054,-.051*s),p(s,b,.054,-.051*s),.052,stone,6);
    rod(p(s,a,.014,0),p(s,b,.014,0),.057,wash,6);
    rod(p(s,a,-.019,.038*s),p(s,b,-.019,.038*s),.024,whitish,5);
  }
}
function wave(w,fit){
  const z=4.426,b=5.03,c=7.269,top=8.913;
  B(.004,-.003,z,w-.004,.257,b,plaster);
  let end=0;
  for(const [u,r,contents]of [[1.71,1.091,slats],[4.318,1.108,studio],[6.882,1.08,slats]]){
    const l=u-r,a=u+r;
    panel(end,l,0,b,c,plaster);
    roomLight(fit,l,a,b,c,{frame:upstairs,contents,set:.212,depth:2.624,
      trim:relief,back:shade,blind:u<2?.946:0});
    for(const x of [l,a])B(x-.064,.102,b-.018,x+.049,.268,c+.017,whitish);
    B(l-.016,.078,c-.073,a+.007,.293,c+.033,whitish);
    B(l-.023,.054,b-.022,a+.034,.276,b+.077,whitish);
    B(u-.063,.093,b,u+.034,.231,c,whitish);
    end=a;
  }
  // Light-coloured packing boxes visible through the second office.
  for(const [x,count]of [[3.708,4],[4.574,5],[4.949,2],[7.417,3]]){
    for(let i=0;i<count;i++){
      const h=b+.09+i*.128;
      B(x-.159,.696,h,x+.166,1.029,h+.126,i===0?stone:creamTop);
      panel(x-.111,x+.089,.69,h+.022,h+.047,relief);
    }
  }
  panel(end,w,0,b,c,plaster);
  B(.483,-.146,b-.158,8.058,.144,b+.012,relief);
  B(.393,-.209,b-.164,8.127,.157,b-.079,stone);
  B(.083,-.112,z-.113,w-.078,.186,z+.113,relief);
  B(-.017,-.183,z-.084,w+.023,.203,z+.017,wash);
  B(-.034,-.224,z-.014,w+.013,.187,z+.054,whitish);
  B(.012,-.138,z+.06,w-.019,.238,z+.102,stone);
  panel(0,w,0,c,top,plaster);
  B(.477,-.044,c-.036,8.157,.143,c+.132,relief);
  for(const x of [.226,w-.262]){
    B(x-.229,-.054,z+.126,x+.241,.129,9.397,plaster);
    B(x-.273,-.109,9.321,x+.266,.177,9.434,stone);
    tri(v(x-.262,-.108,9.421),v(x+.249,-.108,9.421),v(x,-.108,9.604),stone);
    B(x-.186,-.023,9.422,x+.178,.176,9.553,stone);
    B(x-.246,-.082,9.215,x+.26,.121,9.314,relief);
    B(x-.231,-.161,4.403,x+.231,.138,4.576,stone);
  }
  // The two sides rise asymmetrically by a few centimetres around the
  // 1930s rendered crest. Its reverse and top are closed over the roof.
  const rise=t=>9.103+1.173*Math.sin(Math.PI*t)**2+.029*t;
  const p=(t,y,d)=>v(1.679+5.908*t,y,rise(t)+d);
  const n=34;
  for(let j=0;j<n;j++){
    const a=j/n,t=(j+1)/n;
    quad(v(p(a,0,0).x,0,top),v(p(t,0,0).x,0,top),p(t,0,0),p(a,0,0),plaster);
    quad(v(p(t,0,0).x,.353,top),v(p(a,0,0).x,.353,top),p(a,.353,0),p(t,.353,0),relief);
    quad(p(a,-.087,.041),p(t,-.087,.041),p(t,.378,.041),p(a,.378,.041),lead);
    for(const [k,r,m]of [[-.152,.041,stone],[-.066,.067,wash],[.012,.038,whitish]])
      rod(p(a,-.097,k),p(t,-.097,k),r,m,6);
  }
  for(const [a,b]of [[.141,1.701],[7.563,w-.211]]){
    B(a,-.006,8.842,b,.363,9.098,plaster);
    B(a,-.083,9.01,b,.379,9.171,wash);
    B(a,-.154,8.945,b,.322,9.027,whitish);
  }
  oval(4.634,-.147,8.808,1.519,.822);
}
const chinese=[
  // 骨
  [[[.2,.58],[.2,.934],[.751,.934],[.751,.58]],[[.43,.58],[.43,.784],[.751,.784]],
    [[.07,.459],[.07,.593],[.916,.593],[.869,.462]],[[.246,.028],[.246,.452],[.754,.452],[.754,.066],[.647,.057]],
    [[.261,.331],[.74,.331]],[[.253,.196],[.756,.196]]],
  // 汤
  [[[.078,.911],[.229,.79]],[[.041,.627],[.204,.512]],[[.077,.075],[.254,.369]],
    [[.349,.868],[.818,.868],[.36,.568],[.933,.568],[.862,.124],[.741,.038],[.65,.068]],
    [[.544,.553],[.427,.321],[.267,.193]],[[.77,.531],[.629,.262],[.389,.068]]],
  // 麻
  [[[.521,.985],[.65,.853]],[[.952,.843],[.171,.843],[.152,.332],[.059,.063]],
    [[.228,.616],[.54,.616]],[[.379,.778],[.379,.023]],[[.386,.566],[.207,.203]],
    [[.424,.512],[.523,.352]],[[.577,.616],[.943,.616]],[[.746,.774],[.746,.027]],
    [[.737,.526],[.581,.284],[.466,.179]],[[.767,.524],[.864,.271],[.974,.182]]],
  // 辣
  [[[.177,.954],[.256,.849]],[[.058,.774],[.424,.774]],[[.118,.678],[.19,.515]],
    [[.352,.684],[.293,.514]],[[.019,.491],[.426,.491]],[[.057,.311],[.398,.311]],
    [[.231,.488],[.231,.032]],[[.468,.808],[.948,.808]],[[.695,.967],[.695,.022]],
    [[.516,.414],[.516,.674],[.896,.674],[.896,.414],[.516,.414]],
    [[.674,.403],[.533,.193],[.356,.083]],[[.72,.411],[.828,.229],[.973,.129]]],
  // 烫
  [[[.127,.913],[.26,.826]],[[.079,.651],[.203,.605]],[[.086,.419],[.294,.568]],
    [[.342,.886],[.809,.886],[.373,.697],[.904,.697],[.831,.429],[.714,.401]],
    [[.544,.683],[.33,.446]],[[.731,.701],[.58,.487]],[[.247,.381],[.143,.166]],
    [[.507,.412],[.458,.209],[.319,.101],[.078,.029]],[[.843,.353],[.71,.203]],
    [[.501,.307],[.657,.141],[.953,.031]]],
];
function letters(fine){
  for(const [k,strokes]of chinese.entries()){
    const at=y=>(x,t)=>v(k*.651+x*.518,y,t*.531);
    for(const line of strokes)for(let j=1;j<line.length;j++){
      if(fine)ink(at(.021),line[j-1],line[j],.034,char);
      ink(at(-.009),line[j-1],line[j],.016,ivory);
    }
  }
}
function soup(x,y,z,r){
  // A shallow bowl, broth, greens, chilli and two pale skewers.
  rod(v(x,y+.017,z),v(x,y,z),r,creamTop,16);
  rod(v(x,y,z),v(x,y-.017,z),r*.826,soupe,15);
  for(const [u,k,m] of [[-.416,.146,jade],[-.208,.212,salad],[.174,.041,rice],[.487,.192,darkRed],
    [-.321,-.365,rice],[.302,-.374,ochre],[.184,.427,salad]]){
    rod(v(x+u*r,y-.018,z+k*r),v(x+u*r,y-.033,z+k*r),r*.214,m,7);
  }
  for(const i of [.07,.217])rod(v(x+i*r,y-.034,z),v(x+(.736+i)*r,y-.043,z+1.036*r),r*.034,oak,6);
}
function entrance(a,b,d,m,style){
  B(a-.029,d-.021,.162,b+.019,d+.063,.259,lead);
  const u=a+.15,h=2.374;
  for(const x of [a+.066,b-.067]){
    B(x-.067,d-.093,.173,x+.067,d+.137,2.857,m);
    B(x-.033,d-.117,.213,x+.031,d+.061,2.829,ash);
  }
  B(a+.019,d-.058,h,b-.021,d+.12,h+.116,m);
  B(a+.077,d-.086,.172,b-.091,d+.076,.318,m);
  B(a+.074,d-.068,2.786,b-.061,d+.086,2.898,m);
  panel(a+.097,b-.094,d,2.464,2.809,light);
  if(style==='covered')panel(a+.137,b-.132,d+.096,.231,h+.067,paper);
  if(style==='black'){
    B(a+.079,d-.053,.291,b-.078,d+.111,1.046,base);
    for(const x of [a+.166,(a+b)*.5+.036])B(x,d-.069,.422,x+.319,d+.079,.968,char);
    B(a+.104,d-.116,.279,b-.119,d+.017,.413,brass);
    panel(a+.132,b-.124,d,1.058,h,light);
  }else panel(a+.119,b-.121,d,.318,h+.017,light);
  for(const z of [1.037,1.493])rod(v(u,d-.067,z),v(u,d-.183,z),.02,zinc,5);
  rod(v(u,d-.181,1.027),v(u,d-.181,1.504),.026,lead,6);
  if(style==='open'){
    B(a+.211,d-.074,1.415,b-.239,d-.03,2.091,ochre);
    B(a+.213,d-.09,1.713,b-.236,d-.053,1.876,jade);
    label('522',(a+b)*.5,d-.086,2.556,.286,.174,base);
  }
}
function kitchen(){
  B(.089,.063,.091,4.333,7.197,.226,grout);
  B(.063,.119,2.789,4.252,7.303,3.146,creamTop);
  B(.068,.094,.198,.181,7.188,2.832,stone);
  B(4.107,1.121,.189,4.262,7.304,2.841,jade);
  B(.076,7.096,.176,4.299,7.226,2.836,darkRed);
  B(.262,4.886,.194,3.549,5.893,1.194,oak);
  B(.162,4.794,1.144,3.613,5.953,1.236,creamTop);
  cashier(2.537,5.079,1.243);
  for(const [i,m]of [ochre,jade,ochre].entries()){
    const x=.863+1.207*i;
    B(x-.524,7.012,1.466,x+.524,7.107,2.637,m);
    soup(x,6.978,2.023,.332);
    for(let j=0;j<3;j++)panel(x-.346,x+.314,6.991,1.531+j*.086,1.547+j*.086,paper);
  }
  // Triangular cold case below the illuminated shelf, viewed at the
  // front and along the full-height glazed side of the entrance.
  B(.221,1.229,.167,1.248,4.769,.812,lead);
  for(const [j,m]of [jade,ochre,darkRed,creamTop,salad].entries()){
    const y=1.32+j*.661;
    B(.274,y,.776,1.263,y+.611,.92,ash);
    for(let k=0;k<4;k++){
      const x=.417+.199*k;
      rod(v(x,y+.131,.919),v(x,y+.131,1.061),.091,m,7);
      rod(v(x,y+.413,.921),v(x,y+.413,1.034),.098,k===1?rice:m,7);
    }
  }
  B(.221,1.197,1.432,1.249,4.784,1.519,lead);
  for(const x of [.381,1.059])for(const y of [1.343,4.316])B(x-.023,y-.029,.847,x+.022,y+.026,1.483,iron);
  face(v(1.169,1.221,.863),Y.scale(3.474),v(-.279,0,.558),light);
  B(.146,.266,1.183,2.468,.781,1.246,oak);
  for(const x of [.43,2.254])rod(v(x,.412,.186),v(x,.412,1.211),.035,lead,6);
  for(const x of [.718,1.369,2.116])stool(x,1.096,.87,oak);
  pendant(2.361,2.239,2.514,2.832,ochre);
  pendant(3.781,3.937,2.579,2.841,creamTop);
  emitter(v(1.786,1.184,2.528),5.114,46,0xffd691,2);
  emitter(v(2.698,4.376,2.451),3.672,34,0xffdab4,2);
}
function porch(w,fit){
  const [l,r,d]=shared522,[a,b,q]=stairs524;
  kitchen();
  B(.043,-.038,2.826,w-.076,.214,4.382,plaster);
  for(const [x,u,m]of [[.003,.401,relief],[l-.039,l+.029,zinc],[r-.044,r+.036,zinc],
    [3.793,4.291,plaster],[7.634,a+.008,stone],[b-.017,w,stone]]){
    const y=x===3.793?d-.021:0;
    B(x,y,.163,u,y+.187,2.922,m);
    B(x,y-.057,.151,u,y+.156,.566,base);
  }
  B(.353,.014,.111,l,.197,.551,base);
  B(.382,-.039,.514,l,.084,.592,zinc);
  panel(.38,l,.109,.576,2.825,light);
  B(.423,.157,.669,2.426,.203,1.537,ochre);
  B(.424,.149,.684,2.413,.197,.834,jade);
  soup(1.736,.123,1.115,.274);
  soup(2.129,.119,1.083,.233);
  label('CREATE',.893,.139,1.29,.792,.148,ivory);
  label('HOT POT',.918,.138,1.122,.784,.136,ivory);
  for(const x of [.714,.926,1.157])rod(v(x,.136,.959),v(x,.109,.958),.092,paper,8);
  B(.611,.128,1.59,1.01,.174,2.168,jade);
  soup(.807,.094,1.891,.161);
  B(1.751,.249,2.199,2.312,.311,2.468,base);
  label('OPEN',2.023,.217,2.267,.473,.145,open);
  for(const u of [1.735,2.312])B(u,.213,2.248,u+.024,.289,2.421,blue);
  fit(letters,.602,-.177,3.587,.852,.867,66);
  label('BONE SOUP MALATANG',2.03,-.092,3.211,2.54,.207,darkRed);
  for(const [x,u]of [[l,r],[a,b]]){
    const depth=x===a?q:d;
    B(x,-.023,.129,u,depth+.081,.212,tile);
    B(x,.042,2.748,u,depth+.093,2.887,cream);
    for(const y of [.212,.848]){
      if(y>depth)continue;
      rod(v((x+u)/2,y,2.749),v((x+u)/2,y,2.725),.072,lamp,8);
    }
    const side=(u,l,r)=>quad(v(u,l,.531),v(u,r,.531),v(u,r,2.819),v(u,l,2.819),light);
    if(x===l){
      side(l,.067,d);
      side(r,d,.064);
      for(const t of [l,r])B(t-.039,.021,.158,t+.024,d+.017,.565,zinc);
    }else{
      for(const t of [a,b])B(t-.041,.026,.146,t+.031,q+.064,2.862,stone);
    }
  }
  entrance(l+.089,3.819,d,zinc,'open');
  entrance(4.27,r-.084,d,zinc,'covered');
  label('522A',4.886,d-.118,2.537,.378,.126,blackInk);
  // BCCA reported the new unit under construction in December.
  // Retain the covered serving window in the CBRE photograph and put
  // the incoming name on a temporary notice, not a finished storefront.
  B(4.701,d-.079,1.251,5.157,d-.012,1.957,paper);
  label('HI BOWL',4.93,d-.104,1.684,.419,.087,darkRed);
  for(let j=0;j<4;j++)panel(4.762,5.094,d-.102,1.343+j*.061,1.357+j*.061,base);
  B(r,.049,.151,7.659,.334,.561,grout);
  for(const t of [.212,.328,.444])for(let u=r;u<7.542;u+=.353)
    B(u,-.014,t,u+.342,.11,t+.111,t>.3?tile:lead);
  for(const x of [r+.062,6.674,7.601])B(x-.042,.036,.518,x+.043,.227,2.836,whitish);
  B(r+.053,.266,.517,7.631,.362,2.822,new M(0xbfc4ba,.396));
  panel(r+.059,7.617,.159,.544,2.833,light);
  for(const x of [5.553,6.108,6.674])B(x-.044,.041,1.181,x+.047,.263,2.224,white);
  for(const t of [1.179,1.281,2.137,2.232])B(5.51,.027,t,6.711,.232,t+.057,whitish);
  B(3.896,-.174,3.069,7.614,.031,4.071,zinc);
  B(3.953,-.202,3.126,7.563,-.168,4.016,new M(0xbdb9ad,.335));
  for(const x of [4.183,5.317,6.497,7.37])for(const t of [3.234,3.914])
    rod(v(x,-.203,t),v(x,-.229,t),.027,lead,6);
  for(let j=0;j<3;j++)B(4.354+j*.861,-.21,3.134,4.373+j*.861,-.201,4.01,ash);
  B(a,.615,.147,b,1.47,2.885,base);
  entrance(a+.021,b-.023,q,base,'black');
  const x=(a+b)/2;
  for(let j=0;j<16;j++){
    const p=(i,y)=>v(x+.619*Math.cos(i*Math.PI/16),y,2.429+.361*Math.sin(i*Math.PI/16));
    tri(v(x,-.367,2.429),p(j,-.367),p(j+1,-.367),base);
    quad(p(j,-.367),p(j,.129),p(j+1,.129),p(j+1,-.367),base);
    rod(p(j,-.377),p(j+1,-.377),.018,lead,5);
  }
  B(a-.108,-.416,2.397,b+.098,.153,2.452,whitish);
  label('524',x,-.389,2.504,.341,.142,ivory);
  for(const u of [.197,7.833,9.216]){
    B(u-.062,-.127,2.113,u+.073,.024,2.361,iron);
    B(u-.058,-.191,2.126,u+.067,-.115,2.292,ivory);
    rod(v(u,-.149,2.281),v(u,-.15,2.428),.122,iron,7,.037);
  }
  for(const u of [7.308,7.532])rod(v(u,-.126,.141),v(u,-.126,.684),.041,zinc,7);
  rod(v(7.301,-.131,.676),v(7.558,-.131,.676),.069,lead,6);
  rod(v(7.381,-.117,.577),v(7.381,-.247,.575),.116,ash,11);
}
const blackInk=new M(0x15151a,.343),white=new M(0xe6e1da,.328);
export function malaFront(){
  group('央街弧形山花双店 · 522, 522A and 524 Yonge Street');
  elevation(...soupEnds,(w,fit)=>{wave(w,fit);porch(w,fit)});
}
