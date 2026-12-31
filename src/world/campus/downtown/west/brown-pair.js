// 45 and 47 Stephanie are not a turn of the six Beverley houses.
// Their shared stair and gate centre on the recessed double entrance.
// Local X points west along Stephanie and local Y towards the rear wing.
import {M,v,X,Y,Z,B,pi,tau,div,frame,panel,beam,rod,rodZ,tube,place,group,
  quad,tri,text,mix,emitter} from './craft.js';
import {pairFlight} from './brown-steps.js';
import {chimney} from './brown-roof.js';
import {pairPoint,pairAxis,pairLean,pairReturns} from './brown-plan.js';
import {pane,wall,stone,ochre,buff,gun,chalk,linen,auburn,teak,lead,iron,
  rain,pitch,sky,glass,bone,brick,rose,dark,fire,coal,green,grey,red,
  wood,plum,ink,dusk,neutral,light,steel,slate,aluminum} from './brown-joinery.js';

const russet=new M(0x904b37,.0215),buffbrick=new M(0x9f5942,.0215),
  south=new M(0x8a4736,.0215),rake=new M(0x453735,.0218),
  ebon=new M(0x282327,.0218),cast=new M(0x433f3c,.45),
  pewter=new M(0x918571,.482),grain=new M(0x826244,.0218),
  paint=new M(0xb0a693,.0215),concrete=new M(0x92918f,.0214),
  roof=new M(0x726b6c,.0213),bitumen=new M(0x454244,.0213),
  sheet=new M(0x948e85,.49),opal=new M(0xc2a05f,-7.364),
  icy=new M(0xa89e90,-8.39),claret=new M(0x793233,.0218);
const chromePaint=new M(0xa99477,.438);
const row=[.339,3.483,5.578,8.696],depth=17.422,w=8.956;
const h=t=>12.267-(t-3.452)*.0494;
const bays=[
  [.339,1.904,3.483,0,1.261,2.525,1.38],
  [5.578,7.128,8.696,.019,6.447,7.759,1.311],
];
function streetBay(k){
  const [l,m,r,y,a,b,d]=bays[k];
  const second=(x,j)=>pane(x,.86,5.898,7.892,.181,ink,
    {sash:.784,blind:k?3:1,glass:j===2?glass:sky,seed:j});
  wall(l,r,y,.041,8.548,k?brick:russet,[
    pane(m,1.143,.435,1.209,0,iron,{sill:stone,glass:sky,blind:k?2:1,seed:k+1}),
    pane(m,d,1.978,3.442,d*.491,ebon,{bars:[0,.494,1],stained:!k,blind:k?3:1,
      glass:k?glass:sky,seed:k+11,sill:buff}),
    second(a,k?7:8),second(b,k?10:9),
  ],1.512);
  wall(m-.911,m+.911,y,8.548,10.377,k?brick:russet,[
    pane(m,1.576,8.813,10.252,0,ink,{bars:[0,.51,1],blind:k?2:1,glass:k?sky:glass,seed:k?16:6,sill:buff}),
  ]);
  for(let [x,a0]of [[l,m-.911],[r,m+.911]]){
    B(Math.min(x,a0),y,8.548,Math.max(x,a0),y+.201,9.621,k?brick:russet);
    const p=v(x,y,9.621),q=v(a0,y,9.621),u=v(a0,y,10.377);
    if(x<a0)tri(p,q,u,russet);
    else tri(q,p,u,russet);
  }
  tri(v(m-.911,y,10.369),v(m+.911,y,10.369),v(m,y,11.767),russet);
  for(let [x,sign]of [[l,1],[r,-1]]){
    B(x-(sign<0?.183:0),y+.062,.157,x+(sign>0?.181:0),1.038,9.642,brick);
    tri(v(x,y,9.781),v(x+.09*sign,y,9.779),v(x+.079*sign,1.033,9.991),dark);
    B(x-.046,y-.105,5.18,x+.059,1.07,5.292,iron);
    B(x-.059,y-.146,5.256,x+.062,1.072,5.299,cast);
  }
  B(l-.094,y-.082,5.119,r+.091,y+.017,5.23,cast);
  B(l-.113,y-.177,5.196,r+.126,y+.133,5.273,iron);
  B(l-.133,y-.188,5.271,r+.149,y+.147,5.307,cast);
  B(l+.016,y-.023,8.179,r-.025,y+.027,8.229,dark);
  B(l-.016,y-.043,8.219,r+.015,y+.021,8.281,russet);
  // Weathered projecting triangular hood. The underside returns to the
  // back of the bargeboard. Its near face is set back from the mould.
  const e=10.39,t=y-.453;
  const A=v(m-1.199,t,e),C=v(m+1.199,t,e),P=v(m,t,12.272);
  const AA=v(l-.221,t+.161,9.633),CC=v(r+.231,t+.161,9.649);
  const q=Y.scale(.484);
  tri(A.add(Y.scale(.058)),C.add(Y.scale(.058)),P.add(Y.scale(.058)),rake);
  quad(A,A.add(q),C.add(q),C,ebon);
  for(let [s,u]of [[A,P],[P,C],[C,A]]){
    beam(s,u,.154,.163,rake,Y);
    beam(s.sub(Y.scale(.049)),u.sub(Y.scale(.049)),.132,.049,lead,Y);
    beam(mix(s,u,.061).add(Z.scale(.036)),mix(s,u,.939).add(Z.scale(.036)),.212,.032,iron,Y);
  }
  for(let [s,u]of [[AA,P],[CC,P]]){
    beam(s,u,.166,.127,rake,Y);
    beam(s.add(Z.scale(.032)),u.add(Z.scale(.031)),.164,.037,iron,Y);
    beam(s.add(Y.scale(.111)),u.add(Y.scale(.117)),.197,.154,cast,Y);
    quad(s.add(q),s,u,u.add(q),rock);
  }
  const H=v(m,t+.052,10.992);
  for(let i=-2;i<=2;i++){
    const p=v(m+i*.29,t+.041,10.598),s=v(m+i*.054,t+.035,11.727-.053*Math.abs(i));
    beam(p,s,.014,.045,rain,Y);
  }
  rod(H,H.sub(Y.scale(.043)),.049,pewter,8);
}
const rock=new M(0x4a4748,.0213);
function doubleDoor(){
  wall(3.462,5.595,.908,.118,9.279,brick,[
    pane(4.547,1.888,1.664,4.061,.396,ink,{door:true,double:true,glass:glass}),
    pane(4.027,.829,5.928,7.483,.121,ink,{sash:.614,blind:3,glass:sky,seed:4}),
    pane(5.039,.831,5.914,7.507,.117,ink,{sash:.619,blind:2,glass:glass,seed:9}),
  ],1.49);
  B(3.468,.873,8.94,5.594,1.041,9.227,lead);
  B(3.389,.719,8.901,5.673,.961,9.022,iron);
  for(let [x,m,i]of [[3.249,light,45],[5.858,pewter,47]]){
    const y=i===45?0:.019;
    B(x-.147,y-.093,3.13,x+.148,y+.026,3.354,ink);
    B(x-.132,y-.098,3.145,x+.131,y-.082,3.338,cast);
    text(String(i),x,y-.108,3.234,.211,.116,chromePaint);
    B(x-.072,y-.147,3.53,x+.081,y+.032,3.786,gun);
    rodZ(x,y-.168,3.556,3.826,.086,m,8);
    rodZ(x,y-.168,3.814,3.877,.112,iron,8,.029);
    rodZ(x,y-.168,3.529,3.569,.112,cast,8);
    for(let k of [-1,1])rodZ(x+.061*k,y-.228,3.568,3.825,.008,iron,5);
  }
  emitter(v(3.252,-.203,3.638),.966,.461,0xffda8a);
  tube([v(4.63,.82,9.083),v(4.631,.811,5.153),v(4.558,.802,5.019),v(3.542,.778,4.716),
    v(3.543,.068,4.68),v(3.165,-.059,4.599),v(3.017,-.076,4.536),v(2.983,-.083,4.421),
    v(2.984,-.083,1.79),v(3.01,-.104,1.708),v(3.181,-.139,1.626),v(3.352,-.11,1.579)],.058,cast,8);
  for(let z of [2.098,3.995])B(2.909,-.146,z,3.063,.036,z+.045,lead);
  for(let z of [5.521,7.579,8.547])B(4.557,.758,z,4.708,.953,z+.047,lead);
  pairFlight();
}
function lane(){
  // Narrow sashes in the unpainted east wall are centred individually
  // on the lane photograph. The last lane opening almost meets the cap.
  const sash=(x,width,z,top,seed)=>pane(x,width,z,top,.041,auburn,
    {seed,sash:.463,blind:seed%4,glass:seed%2?sky:glass});
  place(v(0,depth),v(0,-1),()=>{
    const o=t=>depth-t;
    wall(0,o(3.764),0,.031,11.448,south,[
      
      pane(o(9.893),.647,.499,.932,0,iron,{seed:17}),
      pane(o(14.229),.47,.552,.831,0,lead,{seed:8}),
      sash(o(8.941),.915,1.855,3.708,28),
      sash(o(6.871),.569,5.672,6.918,13),
      sash(o(9.102),.823,5.448,7.152,5),
      sash(o(13.513),.873,5.358,7.239,7),
      sash(o(6.928),.578,9.226,9.975,8),
      sash(o(9.028),.833,8.945,10.448,6),
      sash(o(12.111),.971,8.946,10.392,9),
    ]);
    wall(o(3.764),o(.987),0,.031,9.222,south,[pane(o(3.037),.42,.522,.952,.007,lead,{seed:6})]);
    for(let [l,r]of [[.003,o(14.5)],[o(13.94),o(10.265)],[o(9.526),o(3.288)],[o(2.776),o(.962)]]){
      B(l,-.034,.06,r,.03,1.232,concrete);
    }
    B(.005,-.053,1.17,o(.932),.062,1.249,concrete);
  });
  B(-.002,.987,.052,.497,1.19,9.402,russet);
  for(let x of [.22,.238])rodZ(x,.89,.24,5.157,.01,steel,5);
  tube([v(-.012,4.166,8.973),v(-.071,4.162,8.94),v(-.069,4.163,2.631),v(-.079,3.983,2.409),v(-.08,1.235,2.377),
    v(.012,.907,2.381),v(.299,.891,2.378),v(.308,.163,2.33),v(.165,.121,2.127),v(.142,.127,.6)],.027,aluminum,6);
  B(.035,.125,1.663,.26,.329,2.026,steel);
  rod(v(.154,.143,1.857),v(.155,.098,1.856),.084,lead,8);
  B(-.161,7.89,3.585,.021,8.15,3.934,gun);
  B(-.108,4.091,8.843,.056,4.239,9.047,cast);
  for(let z of [2.781,4.134,6.198,8.311])B(-.105,4.119,z,.032,4.204,z+.028,sheet);
  tube([v(-.083,4.152,8.972),v(-.123,3.213,9.179),v(-.069,2.202,9.287),v(.017,1.365,9.582)],.012,ink,6);
  for(let t of [1.043,15.941]){
    tube([v(-.073,t,9.241),v(-.078,t,.594),v(-.091,t+.219,.476)],.047,rain,8);
    for(let j of [1,3,6,9])B(-.119,t-.064,j,-.036,t+.074,j+.028,gun);
  }
  // The dark downstand passes beyond the left jamb when seen from
  // Cayley Lane, outside the stone ends of all three stacked windows.
  tube([v(-.04,9.914,11.948),v(-.12,9.878,11.573),v(-.096,9.818,11.252),
    v(-.071,9.81,1.331),v(-.108,9.79,1.224),v(-.176,9.742,.942)],.032,iron,7);
  for(let z of [1.758,4.116,6.333,8.55,11.245])B(-.107,9.754,z,.027,9.859,z+.039,cast);
  B(-.209,9.773,11.876,.038,10.017,12.012,lead);
  for(let z of [1.121,1.514,1.982]){
    B(-.15,9.602,z,-.009,9.96,z+.046,gun);
  }
  rodZ(-.134,9.662,.848,2.004,.062,gun,7);
  B(-.173,9.575,.8,-.035,9.79,1.017,cast);
}

function west(){
  // The rear half is seen between the Beverley balconies and the white
  // return. Avoid adding muntins inferred from the brighter lane side.
  place(v(w,0),Y,()=>{
    wall(1.99,3.72,0,.064,9.743,brick,[]);
    wall(3.72,depth,0,.064,11.426,brick,[
      pane(8.168,.748,4.041,5.239,.024,linen,{sash:.404,seed:3,glass:sky}),
      pane(13.99,.717,5.328,6.913,.033,linen,{sash:.54,seed:6,glass:glass}),
      pane(13.968,.756,8.934,10.333,.049,linen,{sash:.541,seed:7,blind:2,glass:sky}),
    ]);
    B(1.993,.016,.017,17.422,.177,1.097,stone);
    for(let j=0;j<3;j++){
      const x=2.416+j*.378;
      rodZ(x,-.151,.367,1.796,.029,lead,6);
      B(x-.147,-.204,1.594,x+.14,-.032,1.818,aluminum);
      rod(v(x,-.182,1.733),v(x,-.273,1.733),.097,steel,8);
      rod(v(x,-.257,1.733),v(x,-.28,1.733),.063,bone,8);
    }
    tube([v(3.243,-.073,11.802),v(3.231,-.073,9.446),v(2.736,-.061,8.872),v(2.741,-.072,1.803)],.019,aluminum,5);
    for(let t of [5.997,6.177])rodZ(t,-.08,.412,4.702,.035,gun,5);
    B(5.906,-.213,4.163,6.373,.027,4.523,bone);
    B(6.191,-.217,4.239,6.291,-.177,4.304,lead);
    ivyWall();
  });
  B(8.67,1.987,.074,w,2.211,9.901,rust);
  B(8.651,.276,5.195,8.918,.324,5.28,lead);
  tube([v(8.884,.79,9.531),v(8.868,.788,8.747),v(8.831,.283,8.241),v(8.814,.281,.606)],.06,cast,7);
}
const leaf=[0x425234,0x576540,0x5d683b,0x867f40,0x775a32,0x5c693a].map(c=>new M(c,.192)),
  leafStem=new M(0x65503a,.214),rust=new M(0x894536,.0215);
function ivyWall(){
  // Older stems below the fine growth. They curve up from the grade
  // just behind the meters, below a dense upper patch by the chimney.
  const stems=[
    [[5.692,.183],[5.761,1.364],[5.517,2.496],[5.696,4.639],[5.339,6.413],[4.318,8.881],[4.092,11.75]],
    [[5.709,1.005],[5.309,1.618],[5.192,3.031],[5.448,4.227],[5.06,6.811],[5.661,9.292],[5.31,11.923]],
    [[5.557,2.358],[5.902,2.739],[6.281,3.613],[6.711,5.143],[7.232,7.822],[8.216,9.433],[9.233,11.31]],
    [[5.697,4.419],[5.229,4.816],[4.224,5.657],[3.527,6.878],[3.004,8.247],[2.992,10.662]],
    [[6.132,.22],[6.132,1.758],[6.662,3.423],[7.237,3.821],[8.724,3.809],[10.713,4.877],
      [10.917,6.869],[11.348,8.017],[12.927,8.965],[13.301,10.891]],
    [[7.251,7.827],[8.622,8.024],[10.068,7.559],[11.931,7.972],[12.932,9.316],[13.188,10.798]],
    [[5.338,6.421],[5.922,7.691],[6.81,8.662],[7.445,9.538],[7.441,10.587],[7.21,11.844]],
  ];
  const behindPane=p=>(p.x>=7.68&&p.x<=8.636&&p.z>3.922&&p.z<5.296)
    ||(p.x>13.538&&p.x<14.468&&(p.z>5.211&&p.z<7.026||p.z>8.761&&p.z<10.432));
  const sprig=(p,index,m)=>{
    let a=index*2.395;
    for(let k=0;k<m;k++){
      const z=a+k*2.417,r=.053+.014*Math.cos(k*2.826+index);
      const stem=v(Math.cos(z)*r,-r*.361,Math.sin(z)*r),
        wing=v(-stem.z,-r*.082,stem.x).scale(.683),mid=p.add(stem);
      const tip=mid.add(stem.scale(.829)).sub(Z.scale(.023)),left=mid.sub(wing),right=mid.add(wing);
      const spine=mid.sub(Y.scale(.019));
      const color=leaf[(index*31+k*17)%6];
      tri(p,left,spine,color);tri(spine,left,tip,color);
      tri(p,spine,right,color);tri(spine,tip,right,color);
    }
  };
  let branch=0;
  for(let [j,s]of stems.entries()){
    for(let i=1;i<s.length;i++){
      const [[a,z],[t,h]]=[s[i-1],s[i]],n=Math.max(1,Math.ceil(Math.hypot(a-t,z-h)/.387));
      let p=v(a,-.049,z);
      for(let u=1;u<=n;u++){
        const f=u/n,q=v(div(u,n,a,t)+.061*Math.sin(pi*f)*Math.sin(i*11+j*13+u),-.053-.009*Math.sin(pi*f),div(u,n,z,h));
        rod(p,q,.019-(j? .006:0)-.006*f,leafStem,5);
        if(q.z>3.67){
          const top=q.z>9.18;
          let b=q;
          for(let k=0;k<(top?5:3);k++){
            const tip=b.add(v(.196*Math.sin(branch*.848+j)-.051,-.014,.092+.073*Math.cos(branch*.629+k)));
            if(tip.z>11.977||tip.x<2.366||behindPane(tip))break;
            rod(b,tip,.006,leafStem,4);
            if(top||branch%5===1)sprig(tip,branch+k,top?4:3);
            b=tip;
          }
        }
        p=q;branch++;
      }
    }
  }
}
function rear(){
  place(v(w,depth),v(-1,0),()=>{
    const single=(x,z,top,i)=>pane(w-x,.891,z,top,.055,linen,
      {sash:.469,seed:i,glass:i%2?glass:sky,blind:i%4});
    wall(0,w,0,.031,11.437,south,[
      single(1.036,1.879,3.645,14),single(6.854,1.917,3.601,8),
      single(2.781,5.476,7.317,9),single(6.289,5.446,7.281,12),
      pane(w-2.354,1.096,8.709,10.793,0,ink,{door:true,glass:sky}),
      pane(w-6.108,.992,8.714,10.807,.021,ink,{door:true,glass:glass}),
    ]);
    for(let x of [.27,w-.261,4.671]){
      const z=x===4.671?4.943:.271;
      rodZ(x,-.064,z,11.477,.048,cast,8);
      for(let j=1;j<=5;j++)if(j*2>z)B(x-.066,-.132,j*2,x+.063,.017,j*2+.047,iron);
    }
    B(w-.673,-.127,.344,w-.312,.019,1.788,grey);
    for(let j=0;j<7;j++)B(w-.652+j*.041,-.146,1.572,w-.621+j*.041,-.103,1.738,gun);
  });
  const deck=8.717,edge=18.85,x0=.467,x1=7.773;
  B(x0,depth-.044,deck-.141,x1,edge,deck-.026,cast);
  const boards=[teak,wood,grain,new M(0x967458,.0218),new M(0x76573e,.0218)];
  for(let j=0;j<45;j++){
    const a=div(j,45,x0,x1),b=div(j+1,45,x0,x1);
    B(a+.002,depth-.013,deck-.057,b-.003,edge,deck,boards[j%5]);
    B(a+.002,edge-.061,deck-.072,b-.004,edge+.001,deck+1.019,boards[(j*3+1)%5]);
  }
  for(let x of [x0+.041,1.737,3.271,4.341,5.464,6.762,x1-.046]){
    B(x-.034,edge-.089,deck-.119,x+.032,edge+.037,deck+1.087,cast);
    B(x-.039,depth-.026,deck-1.237,x+.031,depth+.08,deck-.023,gun);
    beam(v(x,depth+.021,deck-1.213),v(x,edge-.089,deck-.093),.068,.119,iron,X);
    B(x-.061,depth-.022,deck-.218,x+.057,edge,deck-.134,cast);
  }
  for(let j of [x0,x1]){
    for(let i=0;i<10;i++){
      const p=div(i,10,depth,edge),q=div(i+1,10,depth,edge);
      B(j-.037,p+.003,deck-.037,j+.041,q-.002,deck+1.008,boards[i%5]);
    }
    B(j-.051,depth-.044,deck+.996,j+.051,edge,deck+1.086,iron);
    B(j-.035,depth,deck-.02,j+.045,edge,deck+.063,gun);
  }
  for(let z of [deck+.993,deck-.044])B(x0-.066,edge-.079,z,x1+.062,edge+.076,z+.087,cast);
  // Raised charcoal end panels behind the rear balcony.
  for(let x of [.319,4.457,7.981]){
    const q=[[depth,deck],[edge,deck],[edge,10.181],[depth,11.432]];
    for(let k=0;k<4;k++){
      const [a,b]=q[k],[t,z]=q[(k+1)%4];
      beam(v(x,a,b),v(x,t,z),.056,.081,iron,X);
    }
    for(let d of [x-.007,x+.011]){
      const p=q.map(([a,b])=>v(d,a,b));
      if(d<x)p.reverse();
      quad(...p,slate);
    }
  }
}
const limewash=[0xb3afa6,0xa39d96,0xbcb7ae,0xc4beb4,0xb8b1a7,0xbeb9b3].map(x=>new M(x,.0214));
const faded= new M(0xe4ddd4,.0218),oldPaint=new M(0x8e8b84,.0214);
// White horizontal coursing and coarse visible end joints in ERA 44/4.
// Make the jamb returns and their header separate from the painted face.
function courses(l,r,z,h,openings){
  const n=Math.ceil((h-z)/.237);
  for(let i=0;i<n;i++){
    const low=div(i,n,z,h),high=div(i+1,n,z,h);
    let a=l;
    for(let j=0;a<r-.003;j++){
      const b=Math.min(a+(j||i%2?.594:.298),r);
      let clips=[[a,b,low,high]];
      for(let [A,H,S,R]of openings){
        let out=[];
        for(let [x,t,z,k]of clips){
          if(A>=t||H<=x||R<=z||S>=k)out.push([x,t,z,k]);
          else{
            if(x<A)out.push([x,A,z,k]);
            if(H<t)out.push([H,t,z,k]);
            if(z<S)out.push([Math.max(x,A),Math.min(t,H),z,S]);
            if(k>R)out.push([Math.max(x,A),Math.min(t,H),R,k]);
          }
        }
        clips=out;
      }
      for(let [x,t,s0,k]of clips){
        if(t-x<.009||k-s0<.013)continue;
        const d=.027+.006*Math.cos(7*j+13*i),w=(i*11+j*31)%6;
        B(x,.006,s0,t,.224,k,oldPaint);
        B(x+.002,-d,s0+.004,t-.003,.019,k-.005,limewash[w]);
        if(i%3===0&&j%2===1&&t-x>.245){
          B(x+.025,-d-.002,s0+.016,x+.179,-d+.003,s0+.023,limewash[(w+3)%6]);
        }
      }
      a=b;
    }
  }
}
function storm(a,b,z,h,split=false){
  B(a-.04,-.078,z-.092,b+.041,.241,z+.011,faded);
  B(a-.053,-.09,z-.043,b+.056,.094,z-.023,linen);
  B(a-.031,.251,z-.016,b+.046,.331,h+.007,dusk);
  for(let x of [a-.004,b-.053])B(x,.055,z,x+.057,.283,h,linen);
  frame(a,b,.031,z,h,.056,.099,faded);
  for(let i=0;i<(split?2:1);i++){
    const x=div(i,split?2:1,a+.045,b-.047),r=div(i+1,split?2:1,a+.045,b-.047);
    frame(x,r,.049,z+.051,h-.057,.032,.057,split?faded:linen);
    if(split){
      B(x+.031,.213,z+.071,r-.034,.248,h-.066,opal);
      panel(x+.015,r-.014,.085,z+.066,h-.076,icy);
      for(let j=0;j<6;j++){
        let u=div(j,6,x+.044,r-.031);
        B(u,.167,z+.114,u+.011,.181,h-.101,j%2?grain:sheet);
      }
    }else panel(x+.014,r-.015,.084,z+.061,h-.067,opal);
  }
}
function extension(){
  const [a,b,t,end]=pairLean;
  place(v(b,end),v(-1,0),()=>{
    const left=.213,right=1.401,l=1.623,r=2.629;
    courses(0,b-a,.132,3.915,[[left,right,2.171,3.468],[l,r,.685,3.531]]);
    storm(left,right,2.171,3.468,true);
    storm(l,r,2.781,3.531);
    B(l-.036,-.054,.661,r+.037,.242,.708,stone);
    frame(l,r,-.046,.694,2.814,.056,.215,linen);
    B(l+.037,.031,.716,r-.035,.188,2.778,claret);
    // Six pressed panels, a solid red slab and the small fixed
    // transom above it. The old glazed red door has been removed.
    const wine=new M(0x752633,.0218),crimson=new M(0x93333c,.0218);
    for(let row=0;row<3;row++)for(let col=0;col<2;col++){
      const x0=l+.113+.416*col,x1=x0+.347;
      const z=[.852,1.502,2.159][row],h=z+(row===2?.428:.557);
      B(x0+.02,.012,z+.018,x1-.018,.041,h-.019,wine);
      frame(x0,x1,.001,z,h,.023,.041,crimson);
      frame(x0+.027,x1-.027,.01,z+.028,h-.028,.012,.019,red);
    }
    B(l+.087,-.041,1.618,l+.127,.038,1.807,pewter);
    rod(v(l+.102,.017,1.708),v(l+.102,-.064,1.708),.019,cast,6);
    rod(v(l+.095,-.058,1.708),v(l+.246,-.064,1.708),.016,sheet,7);
    B(2.691,-.112,3.311,2.841,.041,3.572,gun);
    for(let sign of [-1,1]){
      const p=v(2.762,-.104,3.469),q=v(2.771+.079*sign,-.214,3.386);
      rod(p,q,.023,steel,6);
      rod(q,q.add(v(.05*sign,-.043,-.037)),.052,iron,9,.091);
      rod(q.add(v(.048*sign,-.042,-.036)),q.add(v(.059*sign,-.051,-.044)),.074,light,9);
    }
    for(let [i,[x,u,d,h]]of pairReturns.entries()){
      B(x,-d,.139,u,i?-.358:.311,h,i?grey:concrete);
      B(x+.008,-d-.002,h-.063,u-.009,-d+.032,h-.048,sheet);
    }
  });
  const width=end-t;
  for(let [x,side]of [[a,-1],[b,1]]){
    const offset=side<0?end:t;
    place(v(x,offset),v(0,side),()=>{
      const lane=side<0;
      courses(0,width,.097,3.861,lane?[[.564,1.536,2.204,3.035]]:[]);
      if(lane)storm(.564,1.536,2.204,3.035,true);
      const high=4.896,low=3.937,at=(q,z)=>v(q,-.012,z);
      const ramp=y=>div(y,width,lane?low:high,lane?high:low);
      quad(at(0,3.855),at(width,3.855),at(width,ramp(width)),at(0,ramp(0)),limewash[4]);
      for(let i=0;i<5;i++){
        const z=3.918+.217*i;
        const u=div(z-low,high-low,0,width);
        if(u<0||u>width)continue;
        B(lane?u:0,-.021,z,lane?width:width-u,.033,z+.009,oldPaint);
      }
    });
  }
  const A=v(a-.124,t,4.961),C=v(b+.104,t,4.961),
    D=v(b+.104,end+.182,3.923),E=v(a-.124,end+.182,3.923);
  const down=Z.scale(.083);
  quad(A,C,D,E,pitch);
  quad(A.sub(down),E.sub(down),D.sub(down),C.sub(down),rake);
  for(let [p,q]of [[A,E],[C,D],[D,E],[A,C]]){
    beam(p,q,.092,.147,lead);
    quad(p,q,q.sub(down),p.sub(down),cast);
  }
  for(let j=1;j<13;j++)beam(mix(A,E,j/13),mix(C,D,j/13),.014,.017,j%3?slate:lead,Z);
  for(let x of [a-.067,b+.065]){
    rodZ(x,end+.048,.204,3.941,.052,gun,8);
    for(let z of [.722,2.011,3.679])B(x-.061,end-.02,z,x+.063,end+.109,z+.034,iron);
    rod(v(x,end+.048,.495),v(x,end+.157,.386),.049,gun,7);
  }
  B(a-.089,end+.066,3.813,b+.064,end+.191,3.916,lead);
  B(a-.101,end+.165,3.873,b+.067,end+.214,3.939,iron);
}

// The high point of the street pitch is 3.45 m from the wall. Past the
// crest the laser points fall at 4.94% towards the rear eaves.
function crossRoof(){
  const e=9.247,r=12.267,join=3.452,edge=.687;
  const p=x=>v(x,edge,e),q=x=>v(x,join,r);
  for(let [l,r]of [[-.216,.039],[3.777,5.253],[8.996,9.141]]){
    quad(p(l),p(r),q(r),q(l),rock);
    for(let i=1;i<19;i++)beam(mix(p(l),q(l),i/19),mix(p(r),q(r),i/19),.018,.021,slate,Z);
    B(l,edge-.082,e-.174,r,edge+.137,e,gun);
    B(l,edge-.088,e-.093,r,edge+.053,e-.021,cast);
  }
  for(let [l,x,b,t]of [[.039,1.904,3.777,-.276],[5.253,7.128,8.996,-.251]]){
    const A=v(l,t,e),C=v(x,t,r),R=v(b,t,e),V=q(x);
    quad(A,C,V,p(l),bitumen);quad(C,R,p(b),V,bitumen);
    tri(p(l),V,q(l),rock);tri(p(b),q(b),V,rock);
    for(let [a0,b0]of [[A,p(l)],[R,p(b)]]){
      beam(a0,C,.124,.087,ebon,Y);
      beam(a0,b0,.179,.122,gun,X);
      beam(b0,V,.098,.081,sheet,Z);
      for(let i=1;i<19;i++){
        beam(mix(a0,C,i/19),mix(b0,V,i/19),.016,.024,i%5?slate:cast,Z);
      }
    }
    beam(C,V,.166,.119,gun,X);
  }
  for(let [u,t,s,b,side]of [[-.216,.987,3.764,9.219,-1],[9.141,1.99,3.72,9.738,1]]){
    beam(p(u),q(u),.113,.181,cast,X);
    const x=side===-1?0:w,z0=side===-1?11.44:11.406;
    const a=v(x,t,b),b0=v(x,s,b),c=v(x,s,r-.02),d=v(x,t,div(t-edge,join-edge,e,r)-.043);
    if(side===1)quad(a,b0,c,d,brick);
    else quad(d,c,b0,a,brick);
    const top=v(x,depth,h(depth)-.021);
    const f=v(x,s,z0),g=v(x,depth,z0);
    if(side===1)quad(f,g,top,c,south);
    else quad(c,top,g,f,south);
    const v0=v(u,depth,h(depth));
    beam(v(u,join,r),v0,.141,.149,lead,X);
    quad(p(u),v(x,edge,e-.148),v(x,join,r-.144),q(u),lead);
    const edge1=v(x,join,r-.111),edge2=v(x,depth,h(depth)-.11);
    if(side===1)quad(q(u),edge1,edge2,v0,cast);else quad(v0,edge2,edge1,q(u),cast);
  }
  const x=-.216,x1=9.141,t=depth+.029,hr=h(t);
  quad(q(x),q(x1),v(x1,t,hr),v(x,t,hr),roof);
  for(let i=1;i<=7;i++){
    const u=div(i,8,x,x1);
    beam(q(u),v(u,t,hr),.009,.027,bitumen,X);
  }
  B(-.111,depth-.226,hr-.219,w+.097,t+.067,hr-.019,lead);
  B(-.113,depth-.132,hr-.048,w+.089,t+.131,hr+.025,cast);
  for(let [x,t,a,b,h0]of [[5.599,9.521,1.463,.894,12.681],[6.521,4.792,1.458,.818,12.697]]){
    B(x-a/2-.074,t-b/2-.097,h(t)-.079,x+a/2+.054,t+b/2+.055,h(t)+.155,lead);
    B(x-a/2,t-b/2,h(t)+.119,x+a/2,t+b/2,h0-.104,slate);
    B(x-a/2-.047,t-b/2-.028,h0-.117,x+a/2+.043,t+b/2+.058,h0-.063,bone);
    B(x-a/2+.043,t-b/2+.037,h0-.091,x+a/2-.054,t+b/2-.031,h0-.016,icy);
    B(x-.021,t-b/2,h0-.063,x+.029,t+b/2,h0,aluminum);
  }
  for(let [x,t,d,a,z,k]of [[.084,4.693,.96,.472,13.118,0],[8.747,4.571,1.009,.428,13.008,1],
    [.115,15.233,.579,.406,12.501,0],[8.635,15.271,.593,.399,12.49,1]]){
    chimney(x,t,d,a,h(t)-.273,z,k?brick:south,d>.6?2:1);
  }
  for(let [x,t]of [[4.219,4.722],[4.032,11.291]]){
    rodZ(x,t,h(t)-.064,h(t)+.246,.059,sheet,6);
    rodZ(x,t,h(t)+.237,h(t)+.288,.095,lead,7);
  }
}
export function stephaniePair(){
  const point=v(...pairPoint(0,0)),dir=v(...pairAxis);
  group('45 and 47 Stephanie · timber steps, shared arch and twin front gables');
  place(point,dir,()=>{streetBay(0);streetBay(1);doubleDoor();crossRoof()});
  group('Stephanie · Cayley Lane, ivy wall and white rear addition');
  place(point,dir,()=>{lane();west();rear();extension()});
}
