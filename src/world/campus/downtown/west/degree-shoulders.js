import {M,B,X,Y,Z,v,panel,span,div,rodZ,frame,slab,rim,plate,rect,alloy,pi} from './craft.js';
import {secondPlate,thirdPlate,fourthPlate} from './degree-plan.js';
import {ribbon} from './degree-curtain.js';
import * as c from './degree-kit.js';

const stone=new M(0xada8a1,.0212),stoneDark=new M(0x706963,.0212),walk=new M(0xb9b4a8,.0213);
function strip(a,b,z,h,name,k=1,side=0,curtains=''){
  span(a,b,w=>ribbon(w,z,h,name,k,side,0,curtains));
}
function northSide(){
  B(.009,1.463,.072,.684,29.775,5.834,c.fill);
  B(.009,1.467,5.828,.757,27.411,8.852,c.fill);
  B(.009,2.573,8.84,.911,27.419,12.089,c.fill);
  span([.009,0],[.009,-1],()=>{
    c.shale(-4.071,-1.488,.007,.142,10.07,8);
    c.shale(-27.423,-4.071,.004,8.783,12.271,21);
    for(let j=0;j<4;j++){
      const z=.091+j*2.16;
      panel(-27.183,-4.114,-.009,z,z+.022,stoneDark);
    }
  });
  B(-.004,2.565,12.073,.933,27.452,12.181,c.oxide);
}
function cayley(){
  // On the loading side the 2010 east elevation is blank to the third
  // slab. A strip of second-floor glazing turns the north corner.
  B(.782,28.084,.068,9.951,28.586,2.988,c.course);
  B(9.952,28.016,.069,33.078,29.75,2.971,c.course);
  B(18.564,28.996,2.94,33.063,29.752,5.924,c.course);
  B(9.95,28.584,.068,10.101,29.763,2.977,c.fill);
  span([33.088,29.761],[32.088,29.761],()=>{
    for(const [l,r,h]of [[0,14.519,5.814],[14.519,23.138,2.906]]){
      for(let j=0;j<Math.ceil((h-.083)/.304);j++){
        const z=.083+.304*j,top=Math.min(h,z+.293);
        if(top-z<.013)break;
        B(l,-.016,z,r,.033,top,j%4===0?stoneDark:c.fill);
        for(let x=l+.445+.827*(j%3);x<r-.1;x+=2.62)panel(x,x+.009,-.019,z,top,c.course);
      }
    }
  });
  // A service door near the north return, as drawn on the city plan.
  span([9.946,28.584],[8.946,28.584],()=>{
    c.shale(0,7.446,.011,.147,2.87,3);
    const l=7.434,r=8.718;
    frame(l,r,-.016,.113,2.633,.078,.111,c.shadow);
    B(l+.067,-.012,.152,r-.067,.061,2.576,c.oxide);
    B(l+.142,-.029,1.031,l+.217,.006,1.393,alloy);
    B(l+.153,-.058,1.129,l+.399,-.012,1.171,c.shadow);
    B(l+.196,-.024,.42,r-.196,.012,.688,c.boot);
    for(let i=0;i<5;i++)B(l+.212,-.037,.439+i*.045,r-.213,-.012,.456+i*.045,c.bevel);
    c.shale(r,9.041,.011,.143,2.87,2);
    B(l-.082,-.223,2.661,r+.082,.191,2.769,c.jamb);
    c.downlight((l+r)*.5,-.122,2.661,.072);
  });
  strip([18.571,29.557],[.911,29.557],3,6,'ghggghgggxgghgglhg',0,2);
  strip([33.613,29.72],[18.546,29.72],6,9,'gxgghghgggggxgdd',1,2);
  strip([18.55,29.72],[18.55,27.285],6,9,'gg',1,3);
  strip([18.55,27.285],[.906,27.285],6,9,'ghggdggghggddggvg',1,2);
  B(18.549,29.655,5.971,33.599,29.748,6.141,c.oxide);
  // Outboard edge of the capping above the single line of Cayley
  // glazing. Its survey returns are offset from the window centres.
  B(18.546,29.722,8.857,33.604,29.879,8.966,c.jamb);
  B(18.54,29.857,8.834,33.612,29.903,8.918,c.bevel);
  for(let u=18.816;u<33.573;u+=1.524)B(u-.01,29.74,8.867,u+.009,29.911,8.972,c.oxide);
  B(32.925,28.983,5.967,33.601,29.774,6.104,c.fill);
  c.rail([.376,29.454],[18.496,29.454],6,1.041,13);
  c.rail([.376,27.411],[.376,29.454],6,1.041,2);
  c.gardenBox(4.979,28.766,6,8.69,29.182,11);
  c.rail([.182,28.721],[18.49,28.721],9,1.04,14);
  c.rail([.182,27.381],[.182,28.721],9,1.04);
  c.rail([18.49,28.721],[18.49,27.349],9,1.04);
}
function podiumDecks(){
  // The double-height loading bay and lobby have no second-floor slab.
  slab([[.012,1.382],[30.221,1.382],[30.221,5.654],[34.917,5.654],[34.917,15.448],
    [32.854,15.448],[32.854,23.42],[26.474,23.42],[26.474,29.664],[.062,29.664]],
    2.827,3,c.oxide,stoneDark,c.graphite);
  slab([[.012,1.311],[30.232,1.311],[30.232,.014],[36.288,.014],[36.288,8.173],
    [35.095,8.173],[35.095,15.526],[35.121,15.526],[35.121,23.084],[33.698,23.084],
    [33.698,29.751],[.012,29.751]],5.811,6,c.jamb,walk,c.graphite);
  slab([[.012,1.313],[25.994,1.313],[25.994,.012],[36.219,.012],[36.219,6.749],[36.294,6.749],
    [36.294,15.527],[35.118,15.527],[35.118,29.459],[33.589,29.459],[33.589,29.754],
    [18.55,29.754],[18.55,28.785],[.012,28.785]],8.789,9,c.jamb,walk,c.graphite);
  slab([[.009,2.501],[7.247,2.501],[7.626,.546],[17.675,2.501],[35.096,2.501],[35.096,6.314],
    [35.045,6.314],[35.045,15.527],[33.619,15.527],[33.619,27.284],[30.971,27.284],
    [30.758,28.393],[25.063,27.285],[.009,27.285]],11.955,12.15,c.jamb,walk,c.graphite);
  // Interior party rooms stop clear of the L-shaped lobby and loading doors.
  B(.72,4.223,.127,28.957,26.353,5.81,c.room);
  B(28.932,7.409,.125,32.265,26.918,5.81,c.room);
  B(1.759,4.269,5.983,32.074,25.506,8.812,c.room);
  B(30.114,1.381,6.051,30.246,8.141,8.815,c.room);
  B(2.123,4.327,8.981,31.412,25.104,11.956,c.room);
}
function south(){
  // One recessed residential band behind the three-storey stone screen.
  for(const [z,h,seq]of [[.221,3,'xggvghgglgg'],[3,6,'gghggggxhlg']]){
    strip([35.095,5.661],[35.095,15.538],z,h,seq,0,1);
  }
  strip([30.244,.019],[35.073,.019],6,9,'hggvg',1,0,'bbbbd');
  strip([35.073,.019],[35.073,8.201],6,9,'ggdhgggg',1,1);
  strip([35.073,8.200],[36.294,8.200],6,9,'g');
  strip([36.294,8.200],[36.294,15.528],6,9,'ggxghgg',1,1);
  strip([36.294,15.528],[33.619,15.528],6,9,'gxg',1,2);
  strip([33.619,15.528],[33.619,29.72],6,9,'gdgggxggvggggg',1,1);
  c.rail([36.228,.099],[36.228,8.161],6,1.047,6);
  c.rail([35.087,.099],[36.228,.099],6,1.047,1);
  c.rail([35.046,15.596],[35.046,23.014],6,1.053,6);
  c.rail([33.648,23.014],[35.046,23.014],6,1.053,1);
  c.gardenBox(35.417,.885,6,36.071,1.452,4);
  c.chair(35.655,3.352,6,1.47);
  c.rail([30.252,.101],[36.133,.101],9,1.052,5);
  c.rail([36.133,.101],[36.133,6.747],9,1.052,5);
  c.rail([35.045,15.579],[35.045,29.382],9,1.059,9);
  c.rail([35.045,29.382],[18.816,29.382],9,1.059,12);
  c.rail([18.816,29.382],[18.816,27.298],9,1.059,2);
  c.chair(32.493,1.182,9,-.18);c.chair(33.819,1.195,9,.69);
  c.table(33.184,1.73,9,.411);
  c.gardenBox(34.044,19.466,9,34.752,21.453,7);
}
function fourth(){
  strip([.913,2.501],[35.095,2.501],9,12.15,'gbdghgggxggggdggxvgghggggxggdghgg',2,0,'bbb.-..b....cb.bdbbs..-.b.---.bc.');
  strip([35.095,2.516],[35.095,6.998],9,12.15,'ghdg',2,1);
  strip([35.095,6.998],[36.294,6.998],9,12.15,'g');
  strip([36.294,6.998],[36.294,15.526],9,12.15,'ggxhgggh',2,1);
  strip([36.294,15.526],[33.619,15.526],9,12.15,'xgg',2,2);
  strip([33.619,15.526],[33.619,27.286],9,12.15,'ggdhxgghgggg',2,1);
  strip([33.619,27.286],[.913,27.286],9,12.15,'xghgggdggggxggdggggghgxggghgggggd',2,2);
  // The four south/north edges do not coincide with the pivot floor.
  // A narrow step returns the roof above the projecting room on the south.
  slab(rect(35.092,6.998,36.294,15.527),11.946,12.132,c.jamb,walk,c.graphite);
  B(35.033,6.812,11.735,36.294,15.551,12.073,c.graphite);
  for(const [x,y]of [[24.243,3.21],[6.608,3.145],[2.868,21.959],[5.844,24.157],[13.045,26.726],[18.644,26.73],[31.744,26.731],[30.885,4.499]])
    rodZ(x,y,8.982,12.144,.298,c.white,16);
  // North terrace and its south-facing projection, not a full floor.
  c.rail([.952,2.565],[.952,27.225],12.15,1.105,18);
  c.rail([.952,2.565],[7.255,2.565],12.15,1.105,5);
  c.rail([.952,27.225],[24.735,27.225],12.15,1.105,16);
  c.rail([18.076,2.564],[35.023,2.564],12.15,1.089,12);
  c.rail([35.023,2.564],[35.023,5.867],12.15,1.089,3);
  c.rail([34.968,6.685],[34.968,15.462],12.15,1.084,6);
  c.rail([34.968,15.462],[33.554,15.462],12.15,1.084,1);
  c.rail([33.554,15.462],[33.554,27.22],12.15,1.084,8);
  c.rail([33.554,27.22],[30.959,27.22],12.15,1.084,2);
  for(let k=0;k<3;k++)c.chair(2.389,4.171+k*.829,12.15,pi*.47);
  c.table(3.352,4.917,12.15,.413);
  c.gardenBox(1.345,10.343,12.15,2.095,14.408,12);
  c.chair(27.67,3.164,12.15,.617);c.chair(28.872,3.171,12.15,-.588);
  B(24.021,3.105,12.151,26.717,3.658,12.498,c.graphite);
  B(24.071,3.128,12.49,26.695,3.639,12.593,c.oxide);
}
export function podium(){
  c.degreeGroup('four independent decks and north party wall',()=>{podiumDecks();northSide();});
  c.degreeGroup('Cayley Lane, east return and south terraces',()=>{cayley();south();});
  c.degreeGroup('inset fourth floor, round columns and podium gardens',fourth);
}
