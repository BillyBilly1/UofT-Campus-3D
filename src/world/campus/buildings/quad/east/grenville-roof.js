// City 2025 orthophoto and leaf-off 2015 survey. Separate low northern
// delivery spur. The three membrane heights follow 2023 DSM minus DTM.
// Four condensing packages and the cook-line flues sit on the wide
// southern roof. Their in-line fan pairs face opposite directions.
import { B,M,v,X,Y,Z,rod,tri,quad,panel,span,group,plate,rect,ash,lead,zinc,cream,iron,slate } from '../../axis-north/fabric.js';
import { elevation,exhaust,cooler } from './assembly.js';
import { roofMembrane,duct,conduit } from './st-luke-craft.js';
import { turn,arm,seam,rear,utility,cornerRoof,mainRoof,takeoutRoof } from './grenville-site.js';
const white=new M(0xc4bfb0,.426),grey=new M(0x847f75,.413),sill=new M(0x515253,.45);
const panelBright=new M(0xb0aa9f,.421),shadow=new M(0x3b3938,.0219),rim=new M(0x393b3a,.429);
const south=new M(0x5e5652,.0219),older=new M(0x776e65,.0219),pizza=new M(0x817a71,.0219);
const black=new M(0x383433,.432),post=new M(0x747171,.429),frame=new M(0x908d8c,.438);
const pipe=new M(0xad9566,.416),tar=new M(0x514e49,.0219);
function doubleFan(fine){
  B(-.89,-1.367,0,.889,1.364,.226,rim);
  B(-.873,-1.336,.151,.876,1.327,1.218,panelBright);
  B(-.917,-1.384,1.179,.911,1.373,1.291,white);
  B(-.893,.201,1.279,.894,.243,1.311,post);
  B(-.887,-.583,1.279,.894,-.551,1.316,grey);
  for(const s of [-1,1]){
    const x=s*.421;
    rod(v(x,.845,1.287),v(x,.845,1.362),.367,sill,13);
    rod(v(x,.845,1.348),v(x,.845,1.379),.322,black,13);
    if(fine){
      rod(v(x,.845,1.379),v(x,.845,1.431),.087,frame,10);
      for(let k=0;k<11;k++){
        const t=k*2*Math.PI/11;
        rod(v(x,.845,1.426),v(x+Math.cos(t)*.36,.845+Math.sin(t)*.36,1.387),.011,post,4);
      }
      for(const u of [-.841,.026]){
        B(u,-1.364,.294,u+.787,-1.347,1.072,rim);
        for(let j=0;j<8;j++){
          const z=.331+j*.089;
          B(u+.027,-1.388,z,u+.767,-1.34,z+.024,grey);
        }
      }
      const u=s*.871;
      for(const y of [-1.31,-.514,.221,1.29])B(u-.023,y-.013,.241,u+.023,y+.017,1.171,grey);
      B(u-.027,.272,.358,u+.027,1.202,1.113,sill);
    }
  }
}
function plateLine(ring,z,m,pace,starts){
  roofMembrane(ring,z,m,zinc);
  for(let k=0;k<starts[2];k++){
    const y=starts[0]+k*pace;
    B(starts[1],y,z-.011,1555.721,y+.024,z+.013,tar);
  }
}
function restaurant(){
  const z=4.962;
  plateLine(cornerRoof,z,south,1.387,[-304.943,1525.7,8]);
  B(1525.533,-294.88,z-.61,1555.994,-294.55,z+.037,shadow);
  elevation([1525.46,-306.14],[1556.17,-306.14],(_,fit)=>{
    // Local Y points north. The first two air intakes face north.
    fit(doubleFan,2.721,7.544,z+.022,.969,1.039,58);
    fit(doubleFan,11.261,8.114,z+.022,.801,.908,58);
  });
  elevation([1556.17,-306.14],[1525.46,-306.14],(_,fit)=>{
    fit(doubleFan,13.427,-4.831,z+.013,1.037,1.082,58);
    fit(doubleFan,6.417,-8.681,z+.016,1.004,1.058,58);
  });
  for(const [x,y,r,h]of [[1531.89,-296.014,.322,.973],[1531.92,-297.244,.362,1.013],
    [1531.95,-298.616,.313,1.068],[1532.319,-301.787,.216,.663],[1534.007,-301.888,.251,.701],
    [1529.427,-296.55,.391,1.188],[1548.109,-295.331,.246,.853]]){
    B(x-r-.119,y-r-.124,z-.009,x+r+.116,y+r+.127,z+.137,shadow);
    exhaust(x,y,z+.126,r,h);
  }
  B(1527.397,-303.133,z+.009,1530.103,-301.902,z+.211,shadow);
  B(1527.787,-302.965,z+.217,1530.019,-302.117,z+.919,panelBright);
  exhaust(1529.462,-302.511,z+.881,.276,.15);
  duct([[1528.381,-302.506],[1528.381,-300.591],[1530.743,-300.591],[1530.743,-298.322]],z+.127,.344,.396);
  conduit(1526.328,-295.611,1531.656,-295.611,z+.241,.058);
  conduit(1526.327,-295.632,1526.327,-300.178,z+.242,.059);
  conduit(1526.343,-300.176,1528.738,-300.176,z+.233,.056);
  conduit(1538.526,-295.429,1549.77,-295.429,z+.153,.047);
  for(const x of [1536.739,1542.797,1549.723])conduit(x,-295.419,x,x===1542.797?-300.03:-296.887,z+.151,.048);
}
function kitchens(){
  const z=4.512;
  plateLine(mainRoof,z,older,1.327,[-293.517,1525.791,14]);
  for(const [x,y,w,d,h,n]of [[1542.889,-279.636,1.61,2.572,.971,2],[1532.843,-284.184,1.216,2.942,1.148,3],
    [1537.601,-290.861,1.169,2.054,.671,1],[1552.408,-293.497,1.311,2.664,1.069,2],
    [1538.169,-285.102,1.343,1.778,.862,2]]){
    B(x-.112,y-.116,z-.011,x+w+.112,y+d+.131,z+.158,shadow);
    cooler(x,y,z+.154,w,d,h,n);
  }
  B(1554.712,-276.213,z+.016,1555.307,-275.578,z+.324,frame);
  B(1554.669,-276.246,z+.296,1555.347,-275.539,z+.403,white);
  B(1530.663,-278.349,z+.011,1534.443,-277.159,z+.232,tar);
  B(1531.008,-278.194,z+.181,1534.119,-277.257,z+.353,grey);
  B(1530.967,-278.153,z+.354,1534.193,-277.321,z+.379,post);
  exhaust(1532.713,-276.227,z+.018,.279,.514);
  exhaust(1533.9,-276.185,z+.022,.277,.488);
  exhaust(1525.896,-277.917,z+.027,.431,.922);
  exhaust(1534.249,-291.745,z+.033,.374,.859);
  exhaust(1531.341,-293.83,z+.011,.34,.608);
  duct([[1537.753,-282.211],[1537.753,-284.639],[1540.417,-284.639]],z+.101,.699,.631);
  duct([[1532.912,-286.167],[1533.741,-286.167],[1533.741,-291.483]],z+.138,.58,.544);
  duct([[1552.651,-291.887],[1549.087,-291.887]],z+.117,.292,.393);
  conduit(1526.676,-293.838,1554.896,-293.838,z+.236,.046);
  conduit(1526.801,-293.832,1526.801,-282.491,z+.228,.057);
  conduit(1526.814,-282.488,1533.122,-282.488,z+.249,.061);
  conduit(1532.341,-279.227,1543.301,-279.227,z+.231,.059);
  conduit(1533.114,-286.299,1526.799,-286.299,z+.228,.073);
  for(const y of [-283.857,-286.144,-290.383]){
    B(1525.907,y,z+.066,1527.125,y+.091,z+.204,pipe);
    B(1526.73,y+.184,z+.103,1527.022,y+.283,z+.339,grey);
  }
}
function spur(){
  const z=4.963,p=[1521.29,-269.28],q=[1521.302,-274.681];
  const front=[q,...takeoutRoof.slice(1,-1)],back=[p,arm[0],arm[1],q];
  plateLine(front,z,pizza,1.076,[-273.887,1521.414,5]);
  roofMembrane(back,3.479,older,zinc);
  span(p,q,w=>{
    B(0,.037,3.374,w,.201,5.041,shade);
    B(0,-.053,4.878,w,.163,5.083,grey);
  });
  B(1521.212,-274.809,4.448,1556.063,-274.672,5.049,shadow);
  B(1523.937,-272.446,z+.013,1525.893,-270.477,z+.191,shadow);
  B(1524.181,-272.104,z+.163,1525.731,-270.725,z+.913,panelBright);
  exhaust(1525.048,-271.494,z+.872,.468,.359);
  exhaust(1535.996,-273.711,z+.037,.333,.711);
  exhaust(1540.662,-271.725,z+.014,.201,.424);
  B(1542.372,-270.909,z+.006,1544.583,-270.449,z+.28,sill);
  B(1542.338,-270.994,z+.224,1544.621,-270.401,z+.318,white);
}
const shade=new M(0x7e6354,.0231);
export function grenvilleRoof(){
  group('格伦维尔街五店屋顶 · 470–478 Yonge kitchen roofs');
  restaurant();
  kitchens();
  spur();
}
