// The level-two view opens up at the lift tower, not at the earlier
// skylight over James. Photo sequence 184 at 24:26–24:59. Floor rings,
// opposed display faces, signs and lift counterweights are independent
// elements, so the walk can be inspected from either public gallery.
import {
  v,B,M,group,tri,quad,slab,plate,strip,bay,span,disk,steel,aluminium,led,
  gasket,nickel,white,concrete,brass,vision,sides,curtain,ccw,pole,tube,near,
  between,inset,stations,emitter,type,TAU,teak,elm,
} from './construction.js';
import {jamesWalk} from './patio-grade.js';
import {finish,deckAt} from './south-plan.js';
import {hubs,displayBase,shafts,liftRail,wayside,bench} from './rotunda-plan.js';
const frost=new M(0xa9b1b0,-8.344),glass=new M(0x88a1ad,-8.185),
  soft=new M(0xc4b9aa,.0214),grey=new M(0xa8a8a4,.0217),
  pale=new M(0xe3dfd4,.0213),coal=new M(0x484645,.0214),lining=new M(0xd7d6cf,.343),
  rim=new M(0x988e83,.478),iron=new M(0x424545,.435),shadow=new M(0x242429,.413),
  clay=new M(0x987956,.0218),oak=new M(0xad8764,.0218),
  off=new M(0xe0dcce,.382),bright=new M(0xece5da,1.224),rose=new M(0xeb6acf,1.116),
  blush=new M(0xe7b0d7,1.157),orchid=new M(0x7b3363,.313),dust=new M(0x998888,.354),
  cold=new M(0xc8d0dc,.529),slate=new M(0x43434b,.432),decor=new M(0x857a70,.346);
const z=finish[1];
function circles(){
  // Two tangent medallions. Each ring has its own grout pitch, and
  // follows the actual northern slope. No decal over an aperture.
  function inlay(x,y,R,star){
    const height=.0213;
    const p=(d,a,h=0)=>{
      const Y=y+d*Math.sin(a);
      return v(x+d*Math.cos(a),Y,deckAt(1,Y)+height+h);
    };
    for(let j=0;j<R.length-1;j++){
      const [r,s]=R.slice(j,j+2);
      const m=(star?[pale,grey,coal,pale,grey,grey,pale,coal]:[pale,grey,pale,grey,pale,coal])[j];
      const n=star?128:96;
      const pitch=star?[8,8,8,4,4,4,4,4][j]:[12,6,6,4,4,4][j];
      const o=(j%2)*Math.PI/4;
      for(let i=0;i<n;i++){
        const a=o+TAU*i/n,b=a+TAU/n;
        if(!r)tri(p(0,a),p(s,a),p(s,b),m);
        else quad(p(r,a),p(s,a),p(s,b),p(r,b),m);
        const r0=Math.max(.122,r);
        if(i%pitch===0)quad(p(r0,a,.0013),p(s,a,.0013),p(s,a+.012/s,.0013),p(r0,a+.012/r0,.0013),dust);
        if(j!==R.length-2)quad(p(s-.007,a,.002),p(s,a,.002),p(s,b,.002),p(s-.007,b,.002),dust);
      }
    }
    if(!star)return;
    for(let i=0;i<16;i++){
      const a=TAU*i/16,d=TAU/32,l=i%2===1?1.424:2.054;
      const h=.003;
      tri(p(0,a,h),p(.839,a-d,h),p(l,a,h),i%2?slate:coal);
      tri(p(0,a,h),p(l,a,h),p(.839,a+d,h),i%2?soft:grey);
      tri(p(1.064,a,h+.002),p(l,a,h+.002),p(1.071,a+.014,h+.002),silver);
    }
  }
  inlay(1517.883,-1299.511,[0,1.073,2.081,2.899,3.578,4.376,5.122,5.957,6.184],true);
  inlay(1522.394,-1307.449,[0,.591,1.126,1.571,2.103,2.714,2.928],false);
}
function lift(which){
  const [b,t]=shafts[which],[l,r]=liftRail,L=t-b;
  const low=Math.min(deckAt(0,b),deckAt(0,t))-.084,high=16.739-which*.144;
  const rail=new M(0x424447,.427),plum=new M(0xab5796,.618);
  B(l-.067,b-.043,low-.086,r+.054,t+.041,low+.124,steel);
  B(l-.113,b-.142,high-.183,r+.093,t+.077,high,iron);
  // Paired guide shoes, a return pulley at the head, and a visible
  // counterweight sliding in two rail channels. Each car is at rest.
  for(const x of [l,l+.213,r-.193,r])for(const y of [b,t]){
    B(x-.049,y-.048,low,x+.052,y+.06,high,rim);
    B(x-.027,y-.08,low,x+.023,y-.041,high,shadow);
  }
  const cabin=[6.197,.338,10.642][which];
  for(const n of [0,1]){
    const y=n?b+.26:t-.26;
    B(l+.177,y-.042,low,l+.307,y+.042,high,nickel);
    B(l+.181,y-.021,low,l+.276,y+.021,high,rail);
    for(let j=0;j<4;j++){
      const x=l+.295+j*.053;
      tube(v(x,y,cabin+2.21),v(x,y,high-.433),.014,shadow,6);
      tube(v(l+.618+j*.042,y,high-.423),v(l+.618+j*.042,y,high-3-(cabin-low)*.492),.013,steel,6);
    }
    tube(v(l+.461,y-.073,high-.475),v(l+.461,y+.078,high-.475),.224,iron,14);
    tube(v(l+.461,y-.09,high-.475),v(l+.461,y+.1,high-.475),.122,rim,14);
  }
  const rear=high-3-(cabin-low)*.492;
  for(let k=0;k<7;k++)B(l+.498,b+.169,rear-.247*k,l+.712,t-.174,rear+.223-.247*k,k%2?dust:steel);
  B(l+.198,b+.209,cabin,r-.155,t-.189,cabin+.138,nickel);
  B(l+.221,b+.222,cabin+2.328,r-.185,t-.213,cabin+2.461,rim);
  B(l+.29,b+.229,cabin+.142,r-.229,t-.237,cabin+.863,soft);
  B(l+.27,b+.224,cabin+.862,r-.164,t-.264,cabin+.927,nickel);
  for(let j=0;j<6;j++)B(l+.369+j*.29,b+.216,cabin+2.267,l+.507+j*.29,t-.283,cabin+2.341,j%2?led:pale);
  for(const [a,u]of [[b,b+.028],[t,t-.028]]){
    const f=bay([l,a],[r,a]);
    f.front(0,f.n,0,low+.028,high-.146,glass);
    f.front(f.n,0,u-a,low+.034,high-.126,glass);
    for(let i=0;i<7;i++)f.box(-.059,-.034,low+3.193*i,f.n+.044,.04,low+.094+3.193*i,rim);
  }
  const west=bay([l,t],[l,b]),east=bay([r,b],[r,t]);
  for(const f of [west,east]){
    f.front(.032,f.n-.041,.016,low+.077,high-.074,glass);
    f.front(f.n-.041,.032,.037,low+.082,high-.078,glass);
    f.box(.316,-.038,low,.367,.071,high,rail);
    f.box(f.n-.371,-.039,low,f.n-.318,.072,high,rail);
    for(let k=1;k<9;k++){
      const h=low+(high-low)*k/9;
      f.box(0,-.052,h-.044,f.n,.149,h+.039,steel);
      for(const i of [.087,f.n-.089])f.box(i-.047,-.072,h-.203,i+.047,.029,h+.127,silver);
    }
  }
  // Eastern landing doors open onto the side gallery. Use east-facing
  // jambs, leaving the city-facing glass hoistway visible end to end.
  for(let j=0;j<3;j++){
    const h=deckAt(j,(b+t)/2),f=east,o=L*.5;
    f.box(.127,-.067,h-.103,L-.152,.247,h+2.437,slate);
    f.box(.241,-.117,h-.033,o-.012,-.043,h+2.298,rim);
    f.box(o+.012,-.116,h-.031,L-.234,-.04,h+2.3,nickel);
    for(const u of [o-.463,o+.472])f.box(u-.17,-.129,h+.363,u+.181,-.088,h+1.88,steelGlass);
    f.box(o-.256,-.139,h+2.351,o+.29,-.03,h+2.53,shadow);
    f.box(o-.043,-.149,h+2.411,o+.042,-.123,h+2.514,led);
    f.box(.126,-.149,h+.952,.254,-.059,h+1.294,steel);
    f.box(.154,-.157,h+1.022,.217,-.123,h+1.122,led);
    f.box(0,-.152,h-.102,L,-.011,h+.023,iron);
  }
  // Double light boxes are mounted to the outer faces, not hanging
  // under the gallery. The graphics are our own tonal placeholders.
  if(which!==1){
    const x=l-.327,h=3.527;
    const f=bay([x,t+.497],[x,b-.493]),w=f.n;
    f.box(-.047,-.096,h-.792,w+.056,.349,h+.835,rail);
    f.box(.019,-.109,h-.717,w-.026,.101,h+.769,blush);
    f.box(w*.536,-.126,h-.711,w-.032,-.092,h+.772,orchid);
    for(let k=0;k<16;k++){
      const a=k*TAU/16,q=a+TAU/16;
      const p=(at,r)=>f.p(w*.755+r*Math.cos(at),-.133,h+r*Math.sin(at));
      quad(p(a,.373),p(a,.478),p(q,.478),p(q,.373),k%3===0?rose:blush);
    }
    span([x,t+.497],[x,b-.493],()=>type('PANDORA',w*.268,-.145,h-.262,1.031,.128,plum,1,.031));
    emitter(v(x-.311,(b+t)*.5,h),3.931,3.371,0xffbfe3,4);
  }
}
const silver=new M(0xbbb9b2,.469),steelGlass=new M(0x6e8794,-7.695);
function digital(){
  const [x,y]=wayside,w=1.23,lo=jamesWalk(x);
  // Two back-to-back interactive maps. Use interface elements rather
  // than embedding a capture, advertisements or photographs.
  const navy=new M(0x111845,.373),colour=new M(0x162d8e,.862),
    accent=new M(0x457cda,1.17),rosewood=new M(0x944150,.785),purple=new M(0x5032aa,1.15),
    ink=new M(0x111625,.366),snow=new M(0xb6cfef,1.193);
  B(x-.211,y-w*.5,lo-.096,x+.213,y+w*.5,lo+.221,shadow);
  B(x-.194,y-w*.5-.017,lo+.156,x+.194,y+w*.5+.017,lo+2.462,ink);
  B(x-.167,y-w*.5,lo+2.426,x+.18,y+w*.5,lo+2.493,iron);
  for(const side of [-1,1]){
    const a=[x+.171*side,y-side*w*.5],b=[a[0],y+side*w*.5];
    span(a,b,()=>{
      B(.049,-.032,lo+.171,w-.051,-.018,lo+2.38,colour);
      B(.075,-.042,lo+.349,w-.085,-.026,lo+.743,rosewood);
      B(.111,-.048,lo+.381,.412,-.036,lo+.719,purple);
      type('CF',w*.213,-.054,lo+2.131,.102,.056,snow,2,.013);
      type('Toronto Eaton Centre',w*.574,-.054,lo+2.128,.566,.043,snow,0,.012);
      for(let j=0;j<4;j++){
        const v=lo+.802+.259*j;
        for(let k=0;k<3;k++){
          const b=.083+.344*k,d=j===3&&k===0?.61:.301;
          if(j===3&&k===1)continue;
          B(b,-.047,v,b+d,-.032,v+.232,j===3?accent:j===1&&k===1?purple:navy);
          for(let n=0;n<3;n++){
            B(b+.023,-.052,v+.039*n+.028,b+.159+(n+2*k)%3*.033,-.044,v+.039*n+.037,
              (n+j)%3===2?snow:accent);
          }
          if(j===3){
            B(b+.013,-.053,v+.121,b+d-.013,-.042,v+.164,navy);
            B(b+d*.39,-.055,v+.022,b+d*.43,-.047,v+.218,snow);
          }
        }
      }
      B(w*.441,-.046,lo+.231,w*.54,-.027,lo+.258,accent);
    });
  }
  for(const t of [-1,1]){
    const Y=y+t*(w*.5+.018);
    B(x-.117,Y-.017,lo+.027,x-.083,Y+.014,lo+2.392,brass);
    B(x-.011,Y-.019,lo+.225,x+.036,Y+.016,lo+1.323,steel);
    for(let i=0;i<15;i++)B(x-.036,Y-.021,lo+1.747+i*.021,x+.044,Y+.019,lo+1.758+i*.021,iron);
  }
  // Cast two-sided bench immediately behind the map.
  const [a,b,c,d]=bench;
  const h=jamesWalk(a)+.536;
  B(a,b,jamesWalk(a)-.036,c,d,h-.064,soft);
  B(a-.011,b-.014,h-.071,c+.014,d+.016,h,pale);
  for(const u of [a+.507,a+1.413,c-.483])B(u-.009,b-.016,jamesWalk(u)+.027,u+.012,d+.021,h+.003,grey);
  // Free-standing white display, seen side-on in #184 at 24:37. The
  // ribbon loops over the front panel and returns on the hidden side.
  // Its promotional artwork is not embedded. The skyline is a colour
  // and scale study; very small words are deliberately not inferred.
  span(...displayBase,w=>{
    const card=new M(0xf0efeb,.35),paper=new M(0xfaf8ec,.413);
    const black=new M(0x131419,.393),dusk=new M(0x7598ba,.498),
      violet=new M(0x615179,.394),cool=new M(0x324d75,.49),paleBlue=new M(0xb8c3cf,.407);
    B(.034,-.192,z+.016,w-.034,.259,z+.073,coal);
    B(0,-.212,z+.056,w,.273,z+2.124,card);
    for(const k of [0,w]){
      const p=(d,h)=>v(k+(k===0?-.008:.008),d,z+h);
      const emit=(a,b,c,m)=>k===0?tri(c,b,a,m):tri(a,b,c,m);
      emit(p(-.213,.056),p(.273,.056),p(.009,.312),paper);
      emit(p(-.213,2.124),p(.009,2.031),p(.273,2.126),paleBlue);
      tube(p(.019,.293),p(.004,2.034),.003,grey,5);
    }
    span([-.009,.243],[-.009,-.206],d=>{
      type('ARITZIA',d*.45,-.008,z+1.646,.281,.041,shadow,2,.008);
      for(const [h,u]of [[.832,.275],[.795,.228],[.751,.284],[.453,.134]])
        B(.046,-.015,z+h,u,-.004,z+h+.008,rim);
    });
    B(.086,-.225,z+.152,w-.083,-.206,z+1.593,cool);
    B(.087,-.231,z+.873,w-.084,-.22,z+1.588,dusk);
    for(let i=0;i<11;i++){
      const x=.097+i*.165,t=z+.717+(i*7)%4*.031,h=t+.143+(i*11)%5*.073;
      B(x,-.24,t,x+.149,-.227,h,i%3?cool:violet);
      for(let j=0;j<2;j++)B(x+.032+j*.056,-.246,t+.052,x+.046+j*.056,-.235,h-.044,paleBlue);
    }
    B(.099,-.247,z+.284,w-.103,-.225,z+.69,navy);
    B(.141,-.252,z+.719,w-.111,-.24,z+.734,lining);
    type('ARITZIA',w*.45,-.231,z+1.844,1.314,.301,shadow,2,.024);
    const path=[[.496,.137,2.118],[.507,-.177,2.216],[.603,-.304,2.114],
      [.846,-.33,1.735],[1.014,-.346,1.384],[1.161,-.347,1.256],
      [1.29,-.333,1.389],[1.441,-.314,1.765],[1.469,-.288,2.09],[1.502,-.144,2.178],[1.511,.138,2.113]];
    const band=(i,s)=>v(path[i][0]+s*.051,path[i][1]-.007*s,z+path[i][2]-.021*s);
    for(let j=0;j<path.length-1;j++){
      quad(band(j,-1),band(j+1,-1),band(j+1,1),band(j,1),black);
      quad(band(j,1),band(j+1,1),band(j+1,-1),band(j,-1),shadow);
      tube(band(j,-1),band(j+1,-1),.008,black,5);
    }
  });
}
function columns(){
  for(const [x,y,r]of hubs){
    const f=deckAt(1,y);
    pole(x,y,f-.046,f+.136,r+.021,shadow,32);
    pole(x,y,f+.117,13.887,r,pale,32);
    pole(x,y,f+2.138,f+2.241,r+.009,silver,32);
    for(let k=1;k<14;k++)pole(x,y,f+.12+.142*k,f+.13+.142*k,r+.004,dust,32);
    for(let k=0;k<34;k++){
      const a=TAU*k/34;
      pole(x+r*Math.cos(a),y+r*Math.sin(a),f+.118,f+2.138,.0041,grey,5);
    }
    for(const h of [4.506,8.884,13.538]){
      pole(x,y,h,h+.077,r+.086,grey,23);
      pole(x,y,h+.066,h+.253,r+.172,pale,23);
    }
  }
  // Underside of the connector before the first lift. The suspended
  // light tracks turn across the tiled entrance, above the kiosk.
  const l=1501.388,r=1509.992,b=-1306.557,t=-1297.404,h=4.188;
  B(l,b,h,r,t,h+.332,off);
  for(let j=0;j<5;j++){
    const x=l+.241+2.061*j;
    B(x-.07,b,h-.09,x+.07,t,h+.03,snow);
    B(x-.031,b+.333,h-.113,x+.031,t-.343,h-.078,rim);
    for(let k=0;k<6;k++){
      const y=b+.792+1.504*k,lo=h-(j===3?.473:.187);
      pole(x,y,lo+.079,h-.078,.026,rim,6);
      pole(x,y,lo,lo+.117,.079,snow,10);
      pole(x,y,lo-.021,lo+.014,.072,bright,11);
    }
  }
  for(const j of [0,1]){
    const x=l+2.044+3.449*j;
    emitter(v(x,-1302.004,h-.373),6.673,5.486,0xfff2da,4);
  }
}
function bridge(){
  // Glass balcony on the approach, and the separate east return behind
  // the lift. It is deliberately open above the line of sight.
  const h=finish[2];
  for(const [x,left,right]of [[1509.239,-1306.55,-1297.397],[1532.194,-1306.576,-1297.456]]){
    const west=x<1515;
    const f=bay([x,west?left:right],[x,west?right:left]);
    f.box(0,-.082,h-.43,f.n,.281,h+.148,off);
    f.box(0,-.08,h+.117,f.n,.332,h+.189,rim);
    f.box(0,-.03,h+1.055,f.n,.038,h+1.121,silver);
    for(let j=0;j<7;j++){
      const l=f.n*j/7,b=f.n*(j+1)/7;
      f.box(l-.017,-.049,h+.17,l+.019,.027,h+1.087,rim);
      f.front(l,b,-.036,h+.166,h+1.067,frost);
      f.front(b,l,-.028,h+.166,h+1.067,frost);
      f.box(l+.118,-.047,h+.152,l+.235,.017,h+.264,shadow);
      // Overhead reflective panel, separated from the public railing.
      f.front(l,b,.147,9.361,13.682,glass);
      f.front(b,l,.156,9.361,13.682,frost);
      f.box(l-.033,.053,9.358,l+.034,.193,13.669,nickel);
    }
    f.box(0,-.106,9.207,f.n,.342,9.526,ivory);
    f.box(0,-.077,13.646,f.n,.621,13.905,steel);
    f.box(0,.274,13.726,f.n,.524,21.886,glass);
    for(const j of [0,1,2]){
      const p=f.p(f.n*(j+.46)/3,.259,h);
      pole(p.x,p.y,h,13.84,.121,snow,13);
    }
  }
}
const ivory=new M(0xe8e4d8,.319),snow=new M(0xe6e0d6,.38);
export function jamesCentre(){
  group('James Street • central glass lift and concentric floor bands');
  circles();columns();digital();for(let i=0;i<shafts.length;i++)lift(i);bridge();
}

