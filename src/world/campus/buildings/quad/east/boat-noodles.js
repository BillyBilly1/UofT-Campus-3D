// 555 Boat Noodles at 2 Grosvenor. Four different louvred
// shutters, a hanging 555 cube and coloured glass over a single
// oak door. Only the speech bubble is carried over from the mural.
import { M,B,v,X,Y,Z,quad,tri,rod,face,group,panel,span,glazing,lead,zinc,iron,cream,ash,emitter } from '../../axis-north/fabric.js';
import { label } from '../../yonge-mid/finishes.js';
import { elevation } from './assembly.js';
import { thaiSouth,noodleRear,blueDoor } from './thai-site.js';
const blue=new M(0x175777,.0216),base=new M(0x174763,.0216),edge=new M(0x1a5774,.0216);
const deep=new M(0x123850,.0216),rust=new M(0x784732,.0218),wood=new M(0xb57943,.0218);
const frame=new M(0x4f321c,.0218),gold=new M(0xc78a25,.0218),olive=new M(0x74812c,.0218);
const denim=new M(0x455974,.0218),umber=new M(0x60423a,.0218),bright=new M(0xe2b746,.0218);
const black=new M(0x261f1a,.374),sign=new M(0xf6efe3,1.326),bar=new M(0x613d29,.0218);
const gloss=new M(0xeaac69,.433),clear=glazing(-8),amber=new M(0xdf8e39,1.091);
const pale=new M(0xf2cc81,1.044),orange=new M(0xe48930,1.177),steel=new M(0x75604b,.401);
const enamel=new M(0xe8dac5,.348),napkin=new M(0xd6cc8b,.41),ink=new M(0x312129,.346);
export const thaiBlue=blue,thaiBase=base,thaiEdge=edge,thaiDeep=deep;
function shutter(x,w,m){
  B(x,-.19,1.446,x+w,-.077,2.761,m);
  B(x+.051,-.222,1.538,x+w-.048,-.176,2.037,umber);
  B(x+.068,-.234,1.566,x+w-.063,-.187,2.009,m);
  for(const u of [x+.041,x+w-.043])B(u-.023,-.239,1.467,u+.023,-.14,2.743,m);
  for(let j=0;j<9;j++){
    const z=2.104+j*.061;
    quad(v(x+.041,-.253,z),v(x+w-.038,-.253,z),v(x+w-.038,-.188,z+.069),v(x+.041,-.188,z+.069),m);
    B(x+.034,-.267,z-.019,x+w-.027,-.226,z+.008,m);
  }
  for(const z of [1.449,2.071,2.682])B(x-.002,-.254,z,x+w,-.169,z+.056,m);
}
function halfDoor(fine){
  B(-.24,0,.017,.24,.56,.394,bar);
  B(-.27,-.014,.329,.266,.586,.444,wood);
  if(!fine)return;
  B(-.226,-.017,.026,.224,.078,.306,rust);
  for(const x of [-.206,.176])B(x,-.021,.014,x+.044,.56,.321,umber);
}
function lanterns(x,y){
  rod(v(x,y,2.987),v(x,y,3.764),.013,iron,6);
  rod(v(x,y,2.532),v(x,y,2.978),.177,amber,12,.226);
  for(const z of [2.519,2.93])rod(v(x,y,z),v(x,y,z+.062),.205,black,12);
}
function table(x,y){
  B(x,y,.982,x+.723,y+.501,1.083,wood);
  for(const a of [x+.05,x+.626])B(a,y+.088,.214,a+.069,y+.426,.99,frame);
  for(const u of [x+.158,x+.556]){
    rod(v(u,y+.25,1.086),v(u,y+.25,1.229),.051,steel,9);
    rod(v(u,y+.261,1.206),v(u,y+.26,1.28),.094,napkin,8);
  }
  B(x+.202,y+.087,1.076,x+.417,y+.184,1.237,bar);
  B(x+.236,y+.129,1.229,x+.39,y+.149,1.284,cream);
}
function booth(w,fit){
  B(.141,.173,.103,w+.741,5.487,.224,frame);
  B(.073,.122,.182,.428,5.469,4.191,bar);
  B(.284,5.269,.122,w+1.838,5.776,3.762,wood);
  B(.117,.114,3.725,w+.23,5.461,4.019,frame);
  B(.364,.948,.224,1.011,5.361,1.371,umber);
  B(1.023,3.06,.198,w+.681,3.831,1.264,bar);
  B(.926,3.013,1.243,w+.73,3.832,1.372,wood);
  B(1.831,4.173,.124,3.883,4.748,2.894,bar);
  B(2.054,4.121,.599,3.664,4.187,2.768,deep);
  for(const z of [1.13,1.971,2.48])B(2.179,4.059,z,3.576,4.34,z+.076,wood);
  for(const x of [1.515,4.287]){
    table(x,1.408);
    fit(halfDoor,x+.314,.587,.219,.943,1,42);
    fit(halfDoor,x+.339,2.17,.221,.941,1,42);
    lanterns(x+.337,1.764);
  }
  for(const x of [1.096,2.327,3.718,4.962])lanterns(x,3.484);
  emitter(v(3.224,1.247,2.631),3.741,39,0xffaa58,2);
  B(.041,.019,.161,2.19,.25,4.006,blue);
  B(2.142,.009,.223,4.861,.225,1.442,edge);
  B(2.173,.033,2.722,4.89,.233,3.985,base);
  B(4.823,.007,.157,w+.071,.283,4.104,blue);
  B(-.019,-.076,3.714,w+.158,.361,4.068,edge);
  B(-.041,-.119,3.837,w+.206,.396,3.931,base);
  B(1.934,-.215,1.337,4.981,.163,1.431,lead);
  panel(2.151,4.861,.148,1.409,2.764,clear);
  for(const x of [2.213,2.897,3.565,4.176,4.721])B(x-.029,-.006,1.408,x+.038,.231,2.834,wood);
  for(const z of [1.423,2.712])B(2.126,-.064,z,4.893,.195,z+.071,frame);
  shutter(2.302,.238,olive);
  shutter(2.963,.273,rust);
  shutter(3.602,.269,bright);
  shutter(4.209,.286,denim);
  // Corrugated oxblood steel, seen obliquely over the yellow shutter.
  for(let i=0;i<32;i++){
    const x=1.988+i*.094;
    const a=v(x,-.678,2.759),b=v(x+.046,-.716,2.785),c=v(x+.096,-.687,2.757),t=v(.001,.623,.735);
    quad(a,b,b.add(t),a.add(t),steel);
    quad(b,c,c.add(t),b.add(t),umber);
  }
  B(1.973,-.697,2.714,5.021,-.65,2.788,umber);
  for(const x of [2.346,2.827,3.423,3.929,4.68])rod(v(x,-.581,2.656),v(x,-.581,2.803),.049,orange,8);
  for(const [a,b]of [[1.332,1.682],[4.991,5.358]])B(a,-.057,.312,b,.039,1.026,base);
  for(let i=0;i<20;i++){
    const p=k=>v(3.302+.732*Math.cos(k*Math.PI/10),-.077,.935+.38*Math.sin(k*Math.PI/10));
    tri(v(3.302,-.084,.935),p(i),p(i+1),enamel);
  }
  tri(v(3.858,-.074,.771),v(4.268,-.081,.854),v(3.876,-.074,1.074),enamel);
  label('555',3.232,-.102,.974,1.054,.27,ink,.119);
  label('HA HA HA',3.374,-.105,.739,.864,.082,bar,.058);
}

function blueFront(){
  const [a,b,d]=blueDoor;
  B(-.031,.163,.157,2.911,4.754,.223,frame);
  B(2.623,.179,.157,2.866,5.324,3.859,bar);
  B(-.169,4.722,.141,2.766,5.189,3.804,steel);
  B(-.354,.132,3.64,2.869,5.094,3.787,rust);
  B(1.838,1.996,.198,2.554,4.861,1.188,frame);
  B(1.764,1.918,1.151,2.608,4.929,1.221,wood);
  for(const y of [2.531,3.924]){
    lanterns(1.708,y);
    B(.971,y-.194,.228,1.453,y+.211,.679,wood);
    B(.938,y-.213,.635,1.483,y+.256,.731,frame);
    B(1.862,y-.098,1.217,2.089,y+.103,1.311,napkin);
    rod(v(2.316,y+.194,1.204),v(2.316,y+.196,1.432),.067,steel,9);
  }
  B(.158,4.592,1.461,2.454,4.811,2.948,blue);
  label('555',1.236,4.566,2.524,1.292,.361,cream);
  label('BOAT NOODLES',1.242,4.552,2.086,1.881,.169,napkin);
  emitter(v(1.617,1.411,2.631),3.791,38,0xffbd69,2);
  B(-.031,.017,.137,a,.274,4.053,blue);
  B(b,.018,.139,2.968,.291,4.074,edge);
  B(a,.017,3.513,b,.298,4.071,blue);
  B(a-.126,-.059,.142,b+.129,d+.196,.237,lead);
  B(a+.031,d-.057,.225,b-.029,d+.069,.341,wood);
  for(const u of [a,b]){
    B(u-.058,-.029,.224,u+.049,d+.17,3.553,base);
    B(u-.036,d-.036,.267,u+.047,d+.091,3.497,wood);
    B(u-.078,-.081,.223,u+.062,.071,3.672,deep);
    B(u-.11,-.047,1.247,u+.097,.043,3.63,edge);
  }
  B(a+.042,d-.061,2.283,b-.019,d+.062,2.398,wood);
  B(a+.022,d-.031,2.386,b-.03,d+.051,2.688,bar);
  B(a+.189,d-.047,2.413,b-.181,d+.05,2.643,frame);
  label('555',(a+b)/2,d-.056,2.517,.411,.141,gloss);
  const panes=[a+.036,a+.349,b-.353,b-.026];
  for(let i=1;i<4;i++){
    const x=panes[i-1],u=panes[i];
    panel(x,u,d+.046,2.699,3.051,[pale,gloss,amber][i-1]);
    panel(x,u,d+.056,3.051,3.477,[gloss,orange,napkin][i-1]);
    B(x-.013,d-.023,2.674,x+.021,d+.098,3.543,wood);
  }
  B(a,d-.003,3.029,b,d+.09,3.067,wood);
  B(a-.127,-.078,3.504,b+.144,.066,3.647,base);
  B(a-.181,-.123,3.617,b+.173,.181,3.711,edge);
  panel(a+.049,b-.054,d+.042,.317,2.291,clear);
  B(a+.062,d-.042,.901,a+.169,d+.047,1.47,frame);
  rod(v(a+.13,d-.109,.968),v(a+.13,d-.115,1.344),.019,steel,6);
  for(const z of [1.001,1.32])rod(v(a+.129,d-.105,z),v(a+.129,d+.033,z),.021,lead,6);
  B(a+.147,d+.065,1.436,a+.377,d+.073,1.641,napkin);
  B(a+.159,d+.053,1.544,a+.368,d+.064,1.636,olive);
  // The original entrance plaque is hung from a pipe crossing the
  // boundary of the low kitchen window and the higher stone wing.
  B(.033,-.504,2.302,.507,-.051,2.827,sign);
  label('555',.273,-.527,2.584,.339,.141,bar,.077);
  label('BOAT NOODLES',.267,-.531,2.421,.387,.038,lead);
  span([.504,-.478],[.509,-.029],w=>{
    label('555',w*.503,-.026,2.561,.344,.118,bar,.068);
  });
  B(.063,-.263,2.791,.134,.071,2.967,lead);
  B(.082,-.231,2.909,.343,-.149,3.007,lead);
  rod(v(.318,-.186,2.942),v(.324,-.186,2.786),.031,zinc,6);
  rod(v(-.707,-.263,2.646),v(-.317,-.173,2.481),.019,lead,6);
  rod(v(-.317,-.173,2.481),v(.049,-.163,2.507),.019,zinc,6);
}
export function boatNoodles(){
  group('格罗夫纳街二号船面铺 · 555 Boat Noodles at 2 Grosvenor');
  elevation(noodleRear[4],noodleRear[5],booth);
  span(...thaiSouth,blueFront);
}
