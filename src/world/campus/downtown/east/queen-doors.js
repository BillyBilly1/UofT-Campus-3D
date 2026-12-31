// Joint between the office tower, the north end of the 2017 bridge
// and the retained Queen frontage east of X 1533.08. The entrance is
// recessed behind both street walls. See the north-facing bridge-z3.
import {
 v,M,B,tri,quad,span,group,pole,tube,plate,slab,strip,bay,brass,steel,concrete,
 aluminium,bronze,led,gasket,white,warm,nickel,type,between,near,TAU,emitter,
 teak,elm,rod,disk,sides,curtain,inset,ccw,stations,
} from './construction.js';
import {ring} from './navigation.js';
import {entryQueen as y,centreQueen as c,queenEnd} from './south-plan.js';
import {deck,queenDoors,queenFloor as z} from './bridge-plan.js';
const ink=new M(0x283135,.393),iron=new M(0x495255,.449),black=new M(0x222528,.401),
  steelLight=new M(0xbcbeb9,.453),light=new M(0xe9e6da,.399),shade=new M(0x56666b,.427),
  blue=new M(0x7c96a4,-7.623),warmGrey=new M(0x9b9f9c,.427),
  mint=new M(0x819d99,.388),paint=new M(0xbbc4bb,.391),stone=new M(0xb8ac9d,.0217),
  amber=new M(0xefcd93,1.379),glass=new M(0x97b2bc,-8.213),cream=new M(0xd0cbbf,.389),
  trim=new M(0x5e6465,.447),panel=new M(0x847665,.415),copper=new M(0x896043,.491);
const a=c-1.718,b=c+1.718,head=2.912;
function lite(l,r,moving){
  B(l,y-.059,z-.031,l+.054,y+.063,head,nickel);
  B(r-.047,y-.061,z-.019,r,y+.061,head,steelLight);
  B(l+.05,y-.053,z+.008,r-.041,y+.046,z+.161,steelLight);
  B(l+.05,y-.047,head-.069,r-.042,y+.053,head,trim);
  curtain([l+.039,y-.028],[r-.036,y-.028],z+.157,head-.067,glass);
  curtain([r-.036,y-.005],[l+.038,y-.005],z+.157,head-.067,glass);
  if(moving){
    for(const t of [l+.147,r-.163]){
      B(t-.017,y-.146,z+.692,t+.02,y-.129,z+1.371,steelLight);
      for(const h of [.749,1.33])B(t-.012,y-.134,z+h,t+.018,y-.028,z+h+.022,steelLight);
    }
    B(l+.109,y+.038,z+.847,r-.11,y+.113,z+.903,steelLight);
    B(l+.068,y-.046,z+1.184,r-.066,y-.029,z+1.212,cream);
  }
}
function entry(){
  const r=1530.852;
  // Outer two pairs, central accessible bank and side fixed returns.
  for(let j=0;j<5;j++)lite(b+(r-b)*j/5,b+(r-b)*(j+1)/5,j<4);
  for(let j=0;j<4;j++)lite(a-4.28+1.07*j,a-4.28+1.07*(j+1),j>1);
  for(const sign of [-1,1]){
    const x=c+sign*1.733;
    span([x,y],[x+sign*.013,y+1.267],w=>{
      B(-.023,-.049,z,.049,.058,head,steelLight);
      B(w-.063,-.059,z,w,.044,head,steelLight);
      B(0,-.056,z,w,.04,z+.158,trim);B(0,-.037,head-.088,w,.031,head,steelLight);
      curtain([.046,-.016],[w-.048,-.016],z+.157,head-.064,glass);
      curtain([w-.048,.016],[.047,.016],z+.157,head-.064,blue);
      B(.108,-.116,z+.861,w-.11,.096,z+.907,steelLight);
    });
    B(x-.087,y-.144,head-.008,x+.094,y+.308,3.173,iron);
    B(x-.061,y-.178,1.221,x+.064,y-.152,1.509,ink);
  }
  B(1511.982,y-.114,.154,a-4.272,y+.107,4.537,stone);
  B(1530.823,y-.129,.141,1532.873,y+.204,4.558,steel);
  B(a-4.297,y-.166,head,r+.023,y+.149,3.153,steelLight);
  B(c-.256,y-.251,head+.018,c+.258,y-.132,head+.141,iron);
  B(a-4.298,y-.277,3.119,r+.028,y+.227,3.844,ink);
  B(a-4.309,y-.318,3.831,r+.061,y+.114,4.613,trim);
  span([1517.229,y-.316],[r,y-.316],w=>{
    type('CF',w*.361,-.071,3.497,.528,.238,amber,2,.051,bronze);
    type('Toronto Eaton Centre',w*.573,-.067,3.495,4.782,.293,amber,1,.054,bronze);
  });
  span([1530.411,y+.251],[1517.177,y+.251],w=>{
    type('Queen Street',w*.558,-.066,3.469,2.791,.322,light,0,.046);
    type('EXIT',w*.367,-.069,3.457,.707,.194,led,2,.028);
  });
  B(1514.846,-1425.766,4.108,1532.901,y+.138,4.363,shade);
  B(1514.855,-1425.848,4.088,1532.871,-1425.708,4.424,steelLight);
  for(let j=0;j<14;j++){
    const x=1515.476+j*1.261;
    B(x-.028,-1425.742,4.066,x+.037,y+.171,4.257,steel);
    pole(x,-1424.686,4.028,4.116,.086,led,9);
  }
  emitter(v(c,-1424.636,3.821),5.891,6.117,0xffeac9,4);
  emitter(v(c,y+1.163,3.723),5.142,5.617,0xfff0de,4);
}
function high(){
  const [x,Y]=queenDoors,h=deck(Y);
  const line=new M(0xbbc2bf,.513);
  for(const [l,r]of [[1509.345,x-2.338],[x+2.318,1532.996]]){
    const n=Math.ceil((r-l)/1.375),f=bay([l,Y],[r,Y]);
    for(let j=0;j<n;j++){
      const a=j*f.n/n,u=f.n*(j+1)/n;
      f.front(a,u,.087,4.343,14.421,blue);
      f.front(u,a,.103,4.343,14.421,glass);
      f.box(a-.044,.017,4.299,a+.054,.239,14.481,line);
      for(const z of [5.118,6.318,8.857,11.147,13.451])
        f.box(a,.027,z,u,.163,z+.071,steelLight);
      f.box(a,.061,14.396,u,.679,14.727,shade);
    }
  }
  B(x-2.34,Y+.044,4.391,x+2.319,Y+.215,h-.061,trim);
  B(x-2.34,Y+.023,10.077,x+2.338,Y+.224,14.546,iron);
  for(let i=0;i<20;i++){
    const u=x-2.304+i*.232;
    B(u,Y-.019,10.107,u+.088,Y+.185,14.421,silver);
  }
  // Broad glazed splay of the tower above the end of the concourse.
  B(1508.798,Y-.097,14.349,1523.744,Y+.474,17.177,steelLight);
  for(let j=0;j<7;j++){
    const u=1523.771+j*1.332;
    B(u,-1423.97,14.226,u+.09,-1423.778,22.371,paint);
  }
  B(1521.678,Y+.096,14.531,1523.732,Y+.231,23.743,iron);
  for(let i=0;i<6;i++){
    const d=Y+1.098+i*2.383;
    B(1521.612,d-.016,14.167,1523.517,d+.1,24.01,silver);
    B(1521.64,d,14.132,1523.437,d+2.382,14.348,cream);
  }
}
const silver=steelLight;
function eastReturn(){
  const x=1530.741,t=-1428.32;
  const curve=[];
  for(let i=0;i<=8;i++){
    const a=Math.PI+Math.PI*i/16;
    curve.push([x+.898+.898*Math.cos(a),t+.898+.898*Math.sin(a)]);
  }
  const left=[[1530.831,-1423.399],...curve,[1533.08,t]];
  const cap=[...left,[1533.08,-1423.134]];
  slab(cap,4.129,4.422,paint,warmGrey,light);
  slab(cap,11.941,12.246,light,iron,cream);
  for(let i=1;i<left.length;i++){
    const a=left[i-1],b=left[i],f=bay(a,b),n=Math.ceil(f.n/1.224);
    f.front(0,f.n,.474,.152,11.967,panel);
    f.front(0,f.n,.014,.143,4.187,glass);
    f.front(0,f.n,.036,4.431,12.146,blue);
    f.box(0,-.038,.086,f.n,.131,.363,steelLight);
    f.box(0,-.147,3.581,f.n,.147,4.184,silver);
    for(let j=0;j<n;j++){
      const a=j*f.n/n;
      f.box(a-.047,-.029,.291,a+.047,.167,4.167,trim);
      f.box(a-.041,.018,4.443,a+.039,.149,11.972,nickel);
      if(f.n>1.1){
        f.box(a+.123,.148,.368,a+.615,.481,.653,bronze);
        f.box(a+.227,.211,.651,a+.476,.493,1.829,light);
      }
    }
  }
  const box=[[1532.746,-1424.012],[1533.07,-1424.012],[1533.079,-1403.361],[1532.173,-1403.366]];
  slab(box,9.716,24.211,grey,mint,ink);
  B(1531.126,t+.183,12.225,1533.071,-1423.492,16.144,mint);
  for(let j=0;j<15;j++)B(1531.139+j*.129,t+.136,12.249,1531.18+j*.129,t+.247,16.162,paint);
}
const grey=warmGrey;
export function entranceQueen(){
  group('CF • lower Queen portal below the Adlaf walkway');
  entry();high();eastReturn();
}

