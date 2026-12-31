// Vol. 2, p. 105: private drive on the left, a plant at the end
// of the divider, then a narrow stair on the right. The pale parked car
// records the arrangement in that view, not a permanent street object.
import {garage} from './denison-garage.js';
import {ShapeUtils,Vector2} from 'three';
import {east,north} from '../../../simulation/spadina-origin.js';
import {block,group} from '../../../engine/geometry/context.js';
import {southParked} from '../../campus/buildings/assets.js';
import {shrubLine} from './border-leaves.js';
import {v,B,panel,quad,section,roofPanel,letters,pole,cream,zinc,cast,slate,iron,oak,glass,daylight,roundel,rod} from './kit.js';
import {paint,chamber,springDoor,scupper,brass} from './joinery.js';
import {light,display,clay,stucco,green,soot,white} from './market-row-detail.js';
const tar=paint(0x726f6b,.0213), paving=paint(0xaba398,.0214),
 turf=paint(0x778648,.0217), red=paint(0x9e3520,.0218), pale=paint(0xded6bd,.0215);

export function catwalkDrive(){
  const a=-167.941,b=-161.411,c=51.218,d=54.687;
  roofPanel(a,b,c,d,.149,tar);
  for(const y of [51.307,53.926])roofPanel(a,b,y,y+.672,.152,paving);
  for(const x of [-167.656,-165.951,-163.996,-162.368])
    roofPanel(x,x+.031,c,d,.153,slate);
  const x=-164.858,y=52.992;
  southParked(v(x,y,.152),Math.PI,0xbcc2c2,56);
  block(x-2.393,y-1.048,x+2.393,y+1.048);
  roofPanel(-168.124,b,d,55.393,.151,turf);
  for(const s of [-167.752,-166.009,-164.47,-162.871,-161.628]){
    B(s-.044,55.038,.145,s+.043,55.124,1.126,red);
    B(s-.053,55.023,1.106,s+.057,55.137,1.16,oak);
  }
  for(const z of [.321,.841])B(-167.761,55.043,z,-161.621,55.103,z+.056,red);
  for(let j=0;j<48;j++){
    const u=-167.773+j*.129;
    B(u,54.999,.224,u+.042,55.041,1.003,oak);
  }
  block(-167.813,54.997,-161.562,55.133);
  shrubLine(-162.932,-161.642,54.976,.159,1.396,true);
  shrubLine(-167.741,-165.614,54.841,.151,.227);
  pole(-161.646,55.011,.149,1.567,.04,red,7);
  // The iron handrail in front of the low shop light is independent
  // of the guards on the steps. Stay clear of the No. 10 route.
  for(const q of [59.447,61.982]){
    for(const x of [-166.231,-165.578])pole(x,q,.149,1.281,.024,iron,7);
    B(-166.238,q-.024,1.238,-165.561,q+.024,1.282,iron);
    block(-166.24,q-.024,-165.547,q+.024);
  }
  B(-165.606,59.423,1.237,-165.547,62.006,1.283,iron);
  block(-165.606,59.423,-165.547,62.006);
}

// Measured 140201 and 140137 close the two ends of the service lane.
// The city file does not identify current tenants or window designs.
// Separate service door behind the visible return. Do not change
// the outside leaf, sidewalk or the lane limits at these addresses.
function innerDoor(a,b,d,m){
  B(a+.063,d-.117,.153,b-.062,d,2.489,m);
  B(a+.153,d-.14,.306,b-.153,d-.082,2.362,oak);
  B(a+.212,d-.153,1.16,b-.202,d-.095,2.273,slate);
  B(a+.237,d-.163,1.237,b-.231,d-.143,2.218,zinc);
  pole(b-.271,d-.191,.856,1.281,.017,iron);
  B(b-.287,d-.217,.967,b-.235,d-.102,1.021,iron);
  B(a+.133,1.484,2.821,b-.136,1.601,2.949,daylight);
  for(const x of [a,b-.031])B(x,.257,.14,x+.032,d-.013,.322,soot);
}
export function dundasReturns(){
  denisonApron();
  group('登打士西街 · 618–620 Dundas W / 140201');
  roofPanel(-310.621,-305.921,.92,25.957,.151,tar);
  // Follow the service lane north between 140137 and the rear parking
  // court. Keep the road open to view beyond the simulation boundary.
  roofPanel(-310.621,-305.921,25.957,77.411,.151,tar);
  roofPanel(-305.921,-274.04,44.69,46.054,.149,tar);
  roofPanel(-305.921,-305.47,46.054,77.411,.148,tar);
  roofPanel(-324.009,-310.621,25.957,43.185,.15,paving);
  for(const x of [-310.483,-306.192])roofPanel(x,x+.194,25.958,77.361,.157,paving);
  for(const y of [31.581,47.674,68.719]){
    B(-309.034,y,.147,-308.431,y+.372,.16,iron);
    for(let j=0;j<7;j++)B(-309.001+j*.078,y+.026,.16,-308.971+j*.078,y+.353,.169,zinc);
  }
  for(const y of [27.283,29.878,32.473,35.068])
    roofPanel(-317.513,-311.442,y,y+.074,.154,pale);
  // The ortho shows a light van at the rear of the block and a second
  // vehicle off the north-south lane. Colours and exact models inferred.
  for(const [x,y,a,c]of [[-314.42,28.586,0,0xe2e3df],[-314.42,33.723,Math.PI,0x565b62]]){
    southParked(v(x,y,.15),a,c,72);
    block(x-2.393,y-1.048,x+2.393,y+1.048);
  }
  roofPanel(-305.921,-274.019,24.261,26.734,.152,tar);
  for(const q of [-310.483,-306.192])roofPanel(q,q+.194,1.578,24.947,.155,paving);
  for(const y of [4.17,17.879]){
    B(-309.226,y,.149,-308.56,y+.31,.157,iron);
    for(let j=0;j<8;j++)B(-309.201+j*.079,y+.016,.157,-309.171+j*.079,y+.299,.167,zinc);
  }
  section(v(-324,1.8),v(-310.49,1.65),(w)=>{
    const h=6.22;
    B(0,3.894,.024,w,14.769,h,clay);
    for(const x of [0,w-.154])B(x,0,.013,x+.154,3.913,h,clay);
    roofPanel(0,w,0,3.956,h,slate);
    for(const [l,r,id,f,trim] of [[0,6.631,'620',soot,pale],[6.631,w,'618',green,clay]]){
      const a=id==='620'?r-1.612:l+.14,b=a+1.465;
      const u=id==='620'?l+.137:b,t=id==='620'?a:r-.138;
      display(u,t,2.913,.482,f,trim,id==='620'?3:4,2.43,3.638,white);
      chamber(a,b,.141,2.947,-.004,3.657,slate,pale,white,cream);
      springDoor(a+.008,b-.009,.191,.156,2.755,f,'');
      innerDoor(a,b,3.657,f);
      B(a,.134,2.742,b,.281,2.964,f);
      B(l,-.117,2.927,r,.182,3.542,f);
      letters(id,(a+b)/2,-.142,3.261,.756,.248,cream);
      B(l,-.287,3.478,r,.062,3.591,white);
      if(id==='620'){
        // Low coffee machine, steaming wand, ceramic stacks and tray.
        B(t-1.287,1.006,1.166,t-.371,1.474,1.668,iron);
        B(t-1.318,.926,1.366,t-.334,1.179,1.581,zinc);
        B(t-1.248,.913,1.182,t-.418,1.115,1.213,iron);
        for(const x of [t-1.131,t-.847]){
          pole(x,.984,1.213,1.324,.072,cream,8);
          pole(x,.984,1.35,1.414,.035,soot,7);
        }
        rod(v(t-.563,.989,1.389),v(t-.452,.839,1.222),.014,zinc,6);
        for(const [x,h]of [[u+.542,3],[u+.836,4],[u+1.023,2]])
          for(let j=0;j<h;j++)pole(x,1.133,1.169+j*.065,1.247+j*.065,.081,cream,9);
        B(u+1.46,.954,1.169,u+2.064,1.388,1.201,oak);
        for(const x of [u+1.551,u+1.771,u+1.944])pole(x,1.132,1.201,1.414,.061,green,8);
        B(u+.174,.834,.48,t-.205,1.431,1.104,oak);
        B(u+.128,.797,1.098,t-.171,1.483,1.17,slate);
        for(const [j,[offset,y]] of [[.648,.611],[1.456,.449],[2.422,.643],[3.097,.532]].entries()){
          const x=u+offset;
          pole(x,y,.479,.498,.16,iron,9);
          pole(x,y,.496,.893,.046,zinc,8);
          pole(x,y,.876,.969,.162,red,9);
          for(const a of [-.08,.08])rod(v(x,y,.731),v(x+a,y-.113,.624),.014,zinc,6);
          rod(v(x-.117,y-.117,.627),v(x+.117,y-.117,.627),.017,zinc,7);
          if(j===1){
            for(const a of [-.129,.129])pole(x+a,y-.125,.903,1.167,.021,oak,6);
            B(x-.177,y-.137,1.066,x+.172,y-.108,1.189,oak);
          }
        }
        B(u+.137,3.322,.529,t-.114,3.507,2.707,soot);
        for(const z of [1.318,1.887,2.286]){
          B(u+.297,2.901,z,t-.283,3.429,z+.072,oak);
          B(u+.412,2.917,z-.033,t-.394,2.984,z,daylight);
          const items=z<1.5?[[.589,.175,green],[.762,.199,red],[1.134,.16,cream],[1.583,.238,green],[2.343,.162,red],[2.527,.162,red],[3.194,.212,cream],[3.441,.179,cream]]:
            z<2?[[.548,.166,cream],[1.47,.189,green],[1.726,.207,green],[2.447,.156,cream],[2.64,.143,cream],[3.76,.176,red]]:
            [[.766,.161,red],[.969,.216,green],[1.81,.147,cream],[3.286,.152,green],[3.518,.166,green],[3.828,.208,green]];
          for(const [dx,h,m] of items){
            const x=u+dx,y=3.081+.042*Math.sin(8*dx);
            if(m===cream){
              rod(v(x,y,z+.072),v(x,y,z+h+.04),.052,cream,8,.088);
              rod(v(x+.075,y,z+h),v(x+.117,y,z+h-.045),.013,cream,6);
              rod(v(x+.117,y,z+h-.045),v(x+.052,y,z+.088),.013,cream,6);
            }else{
              pole(x,y,z+.072,z+h,.066,m,8);
              rod(v(x,y,z+h-.002),v(x,y,z+h+.042),.066,m,8,.028);
              pole(x,y,z+h+.038,z+h+.105,.029,zinc,7);
            }
          }
        }
        for(const x of [u+.837,u+2.189,t-.851]){
          pole(x,1.36,2.33,2.893,.012,iron);
          pole(x,1.36,2.171,2.347,.181,red,9);
          pole(x,1.36,2.154,2.181,.148,daylight,9);
        }
        light(l,r,3.573,h,3.926,5.667,trim,f,'shade',0,3,.173);
      }else{
        // 618, short end rack and angled sightline back to the register.
        for(const x of [u+.363,u+1.791,u+3.224,t-.512])
          B(x,1.489,.481,x+.062,1.968,2.338,soot);
        B(u+.162,.417,.482,u+.772,1.449,1.33,green);
        for(const z of [.879,1.343,1.796]){
          B(u+.137,.41,z,u+.849,1.531,z+.056,oak);
          for(const [i,x] of [u+.281,u+.57].entries()){
            const h=z+(i===0?.263:.356);
            if(i===0&&z>1||i&&z<1.1){
              rod(v(x,.672,z+.056),v(x,.672,h),.11,cream,8,.124);
              pole(x,.672,h-.006,h+.034,.121,green,8);
              pole(x,.672,h+.031,h+.058,.042,oak,6);
            }else{
              B(x-.073,.517,z+.056,x+.077,.824,h,pale);
              B(x-.049,.498,z+.108,x+.042,.521,h-.052,red);
              B(x-.081,.518,h-.024,x+.084,.819,h+.008,oak);
            }
          }
        }
        B(u+.166,.437,.57,u+.216,1.47,1.86,oak);
        B(u+.779,.437,.57,u+.828,1.47,1.86,oak);
        for (const x of [u+1.421,u+2.616,t-.659]){
          B(x-.091,.596,2.736,x+.093,1.638,2.909,iron);
          B(x-.071,.633,2.712,x+.072,1.599,2.747,daylight);
        }
        for(const z of [.877,1.384,1.89]){
          B(u+.361,1.424,z,t-.444,1.975,z+.063,iron);
          for(let j=0;j<13;j++){
            const x=u+.431+j*.277;
            const h=z+.267+.042*((j+(z<1?1:0))%3);
            const m=[pale,green,red,cream][(j+(z>1.7?3:0))%4];
            if((j+Math.floor(z*10))%5===0)continue;
            if((j===2||j===9)&&z>1.2){
              const a=x+.097;
              rod(v(a,1.551,z+.062),v(a,1.551,h-.077),.113,m,9,.134);
              rod(v(a,1.551,h-.088),v(a,1.551,h+.021),.136,m,9,.051);
              pole(a,1.551,h+.012,h+.108,.042,cream,7);
            }else if(j%3===1){
              pole(x+.112,1.53,z+.063,h,.092,m,7);
              pole(x+.112,1.53,h,h+.032,.093,soot,7);
            }else{
              B(x,1.498,z+.062,x+.213,1.763,h,m);
              B(x+.038,1.484,z+.111,x+.171,1.499,z+.158,cream);
            }
          }
        }
        B(t-.987,.317,.481,t-.083,.977,1.324,green);
        B(t-1.021,.293,1.319,t-.048,.993,1.397,cream);
        B(t-.676,.497,1.381,t-.462,.712,1.769,slate);
        B(t-.856,.442,1.559,t-.319,.511,1.893,iron);
        B(t-.818,.429,1.594,t-.351,.444,1.859,slate);
        B(t-.957,.39,1.395,t-.715,.666,1.511,zinc);
        B(t-.931,.369,1.429,t-.744,.42,1.48,soot);
        B(u+.157,2.576,.514,t-.118,3.411,2.696,clay);
        for(const x of [u+.261,u+1.371,u+2.568])B(x,2.544,1.601,x+.897,2.581,2.477,x<u+2?pale:green);
        for(const [a,b] of [[l,l+2.886],[l+2.886,r]])
          light(a,b,3.572,h,4.147,5.722,trim,cream,'office',0,2,.239);
      }
    }
    B(-.046,-.174,h-.169,w+.062,.148,h+.075,iron);
    scupper(w-.112,-.126,h,zinc);
  });
  B(-316.787,16.136,.018,-310.224,25.876,6.217,clay);
  roofPanel(-316.865,-310.192,16.231,25.891,6.227,slate);
  B(-316.039,18.144,6.211,-313.168,21.734,7.046,zinc);
  section(v(-310.49,1.65),v(-310.32,16.281),w=>{
    // East service wall of 618. The utility run stays attached and
    // above the paved edge, leaving the lane centre clear.
    B(0,-.052,.121,w,.063,.534,slate);
    B(.016,-.147,5.994,w-.018,.052,6.188,zinc);
    for(const x of [1.893,9.886,13.711]){
      scupper(x,-.121,6.139,zinc);
      for(const z of [1.342,3.874])B(x-.096,-.191,z,x+.097,.039,z+.038,iron);
    }
    B(4.643,-.187,.847,6.602,.044,2.202,zinc);
    for(let j=0;j<3;j++){
      const x=4.737+j*.604;
      B(x,-.214,.951,x+.519,-.174,2.103,slate);
      B(x+.084,-.236,1.697,x+.424,-.197,1.837,cream);
      pole(x+.201,-.106,.151,.904,.029,zinc,6);
    }
    for(const x of [3.119,7.847,10.659]){
      B(x,-.071,3.729,x+1.348,0,5.777,cream);
      B(x+.091,-.089,3.873,x+1.249,-.023,5.672,soot);
      B(x+.098,-.094,4.913,x+1.248,-.044,4.966,cream);
    }
    B(11.916,-.076,.152,13.369,.018,2.739,green);
    B(11.842,-.359,2.698,13.473,.02,2.816,iron);
  });
  group('奥古斯塔大道 · 144–148 Augusta / 140137');
  roofPanel(-306.14,-274.003,25.863,44.69,.142,paving);
  section(v(-275.32,26.77),v(-275.35,44.60),(w)=>{
    B(0,3.943,0,w,28.822,7.435,stucco);
    // 2025 City return at -152.009,-925.112: the last 8.65 m
    // projects a further 1.87 m into the lane. No extra storey.
    B(9.164,28.82,.012,w,30.692,7.435,stucco);
    roofPanel(.031,w-.036,4.003,28.812,7.442,slate);
    roofPanel(9.163,w-.031,28.812,30.687,7.442,slate);
    for(const [x,y,h,r] of [[2.612,8.981,.339,.434],[4.132,13.824,.646,.777],[6.311,13.245,.443,.549],
      [8.552,19.844,.651,.731],[11.617,14.821,.497,.664],[14.133,17.931,.542,.561],[15.435,24.946,.414,.592]]){
      B(x-r,y-r,7.438,x+r,y+r,7.447+h,zinc);
      pole(x,y,7.447+h,7.482+h,r*.685,iron,9);
    }
    // Existing opaque party return. Ventilation, joints and the service
    // feed are inferred. All projections clear the open lane at eye level.
    section(v(0,28.822),v(0,0),length=>{
      B(.008,-.039,.086,length-.015,.012,.493,slate);
      B(.001,-.117,7.266,length-.037,.056,7.496,zinc);
      for(const q of [.129,4.863,11.326,16.087,23.119]){
        B(q,-.023,.494,q+.041,.048,7.283,cast);
        B(q+.04,-.019,.494,q+.054,.027,7.281,tar);
      }
      for(const [x,z,r]of [[1.156,2.377,1.273],[7.925,3.998,.964],[18.117,2.922,1.518],[20.526,2.922,1.102]]){
        B(x,-.079,z,x+r,.036,z+.792,slate);
        for(let i=0;i<7;i++)B(x+.071,-.127,z+.041+i*.099,x+r-.073,-.068,z+.098+i*.099,zinc);
        B(x-.041,-.203,z+.784,x+r+.042,.041,z+.862,iron);
      }
      B(2.952,-.117,1.026,4.192,.027,2.214,zinc);
      for(const q of [3.089,3.644]){
        B(q,-.141,1.124,q+.434,-.113,2.102,slate);
        B(q+.054,-.145,1.791,q+.366,-.137,1.937,pale);
        pole(q+.226,-.065,.143,1.051,.034,iron,6);
      }
      for(const q of [5.61,25.727])scupper(q,-.097,7.452,zinc);
      for(const z of [3.279,3.393])rod(v(.018,-.084,z),v(16.118,-.084,z),.029,iron,6);
      for(let x=.113;x<16.113;x+=2.627)B(x,-.125,3.226,x+.062,.013,3.449,zinc);
    });
    for(const [l,r,y]of [[0,9.164,28.822],[9.164,w,30.692]]){
      B(l,y-.033,.112,r,y+.052,.541,slate);
      B(l,y-.042,7.286,r,y+.172,7.486,zinc);
      const q=l+1.082;
      B(q,y-.023,.138,q+1.361,y+.049,2.559,iron);
      B(q+.08,y+.033,.177,q+1.281,y+.081,2.474,green);
      B(q-.128,y-.034,2.519,q+1.548,y+.428,2.657,slate);
      B(q+.946,y+.073,1.011,q+1.211,y+.136,1.161,brass);
    }
    roofPanel(0,w,0,4.005,7.435,slate);
    for(const x of [0,w-.15])B(x,0,0,x+.15,3.991,7.434,clay);
    for(const [l,r,f,id] of [[0,5.311,iron,'144'],[5.311,10.922,red,'146'],[10.922,w,green,'148']]){
      display(l+.074,r-1.479,3.423,.463,f,clay,id==='148'?4:2,2.813,3.817,pale);
      chamber(r-1.479,r-.073,.149,3.436,0,3.861,slate,pale,white,cream);
      springDoor(r-1.465,r-.083,.18,.153,2.701,f,'');
      innerDoor(r-1.479,r-.073,3.861,f);
      if(id==='144'){
        // Entrance mirror, low shelf, timber backing and overhead spots.
        B(r-1.45,.642,.482,r-1.315,2.713,.661,oak);
        B(r-1.448,.974,.648,r-1.411,2.281,2.314,iron);
        B(r-1.418,1.054,.738,r-1.397,2.191,2.221,zinc);
        for(const d of [.945,2.502]){
          pole(r-.865,d,2.931,3.436,.015,iron,5);
          pole(r-.865,d,2.79,2.944,.106,iron,8);
          pole(r-.865,d,2.776,2.795,.091,daylight,8);
        }
      }else if(id==='146'){
        B(r-1.437,1.174,.154,r-1.227,2.943,1.069,oak);
        B(r-1.46,1.131,1.051,r-1.185,2.986,1.121,cream);
        for(const [y,h] of [[1.447,.483],[2.039,.732],[2.475,.359]]){
          B(r-1.438,y,1.121,r-1.314,y+.203,1.121+h,iron);
          B(r-1.357,y+.032,1.202,r-1.301,y+.175,1.093+h,clay);
        }
      }
      B(r-1.48,.134,2.685,r-.053,.19,3.433,f);
      B(l,-.113,3.417,r,.141,4.036,f);
      letters(id,r-.809,-.136,3.749,.791,.259,cream);
      for(const a of [l,r-.131])B(a,-.069,0,a+.131,.133,3.437,clay);
      light(l,r,4.011,7.435,4.609,6.778,clay,cream,'shade',0,id==='144'?2:3,.213);
      const end=r-1.557;
      if(id==='144'){
        letters('LOTUS',l+1.891,-.149,3.749,2.251,.292,white);
        for(const x of [l+.953,l+2.593]){
          B(x-.581,2.59,.878,x+.568,2.821,2.937,iron);
          B(x-.511,2.573,.948,x+.499,2.591,2.884,zinc);
          for(const s of [-1,1])B(x+.514*s-.017,2.554,.976,x+.514*s+.017,2.602,2.828,daylight);
          pole(x,1.422,.462,.507,.302,iron,11);
          pole(x,1.422,.505,.583,.204,zinc,9);
          pole(x,1.422,.581,1.016,.083,zinc);
          if(x>l+2){
            B(x-.272,1.105,.929,x+.274,1.686,1.083,soot);
            B(x-.271,1.512,1.069,x+.273,1.708,1.813,soot);
            pole(x,1.629,1.811,1.934,.027,zinc,7);
            B(x-.167,1.544,1.918,x+.166,1.725,2.081,soot);
            for(const s of [-1,1]){
              const p=x+s*.292;
              rod(v(p,1.123,1.107),v(p,1.441,1.346),.027,zinc,6);
              B(p-.051,1.163,1.299,p+.052,1.567,1.371,soot);
            }
            continue;
          }
          B(x-.314,1.083,.94,x+.324,1.629,1.126,soot);
          B(x-.311,1.583,1.121,x+.311,1.711,1.688,soot);
          B(x-.286,1.546,1.184,x+.286,1.596,1.563,red);
          for(const s of [-1,1])B(x+.313*s-.044,1.159,1.055,x+.313*s+.044,1.586,1.263,iron);
        }
        B(l+.214,2.019,.468,end-.208,2.521,.983,oak);
        for(const [dx,h,m] of [[.421,.221,green],[.622,.167,pale],[1.441,.249,pale],[1.784,.107,red],[3.161,.192,green]]){
          pole(l+dx,2.172,.983,.983+h,.064,m,7);
          pole(l+dx,2.172,.98+h,1.041+h,.039,iron,7);
          B(l+dx-.081,2.156,1.038+h,l+dx+.027,2.191,1.061+h,zinc);
        }
        for(let i=0;i<3;i++)B(l+2.237,2.066,.983+.074*i,l+2.734+i*.024,2.431,1.054+.074*i,i===1?clay:cream);
      }else if(id==='146'){
        B(l+.308,3.246,.459,end-.262,3.812,3.122,white);
        B(l+.306,2.134,.463,l+.436,3.658,3.229,soot);
        for(const x of [l+.612,l+3.44]){
          B(x-.031,.695,3.257,x+.031,3.388,3.316,iron);
          for(const y of [.879,2.141,3.237]){
            pole(x,y,3.289,3.423,.018,zinc,6);
            pole(x,y,3.068,3.259,.094,soot,8);
            pole(x,y,3.052,3.082,.078,daylight,8);
          }
        }
        for(const [x,z,h,m] of [[l+.689,1.307,.592,red],[l+1.199,1.307,.361,green],[l+2.77,1.307,.423,soot]]){
          B(x-.116,1.212,z,x+.117,1.624,z+h,oak);
          B(x-.211,1.166,z+.094,x+.231,1.244,z+h+.069,m);
          B(x-.173,1.144,z+.123,x+.194,1.178,z+h+.032,cream);
        }
        B(l+.236,1.041,.439,end-.31,1.857,1.219,oak);
        B(l+.213,.971,1.208,end-.263,1.909,1.307,cream);
        for(const x of [l+.832,l+2.219,l+3.256]){
          pole(x,.611,.463,.503,.232,soot,9);
          pole(x,.611,.501,1.022,.042,zinc,8);
          pole(x,.611,1.019,1.119,.248,red,11);
          for(const s of [-1,1])rod(v(x,.61,.727),v(x+s*.144,.762,.726),.022,iron,6);
          rod(v(x-.149,.765,.727),v(x+.149,.765,.727),.019,zinc,7);
          const bottom=x<l+1?.861:x>l+3?1.315:1.12;
          const top=x<l+1?2.291:x>l+3?2.477:2.836;
          B(x-.273,3.166,bottom,x+.32,3.284,top,clay);
          B(x-.21,3.124,bottom+.081,x+.25,3.186,top-.071,cream);
        }
      }else{
        for(const [dx,y,r,h,m] of [[.863,1.218,.422,.978,green],[1.964,1.422,.278,1.17,soot],[3.387,.823,.493,.756,green],[4.553,1.331,.337,1.263,clay]]){
          const x=l+dx;
          if(m===soot||m===clay){
            pole(x,y,.46,h,r,oak,10);
            pole(x,y,h-.013,h+.053,r+.052,slate,12);
          }else {
            B(x-r,y-.32,.448,x+r,y+.32,h,green);
            B(x-r-.021,y-.351,h,x+r+.021,y+.347,h+.053,oak);
          }
          if(dx<1){
            for(let j=0;j<4;j++)rod(v(x,y,h+.053+.061*j),v(x,y,h+.166+.061*j),.088,white,11,.192);
          }else{
            rod(v(x,y,h+.053),v(x,y,h+.286),.102,m,11,.161);
            rod(v(x,y,h+.283),v(x,y,h+.406),.161,m,11,.063);
            pole(x,y,h+.399,h+.493,.067,cream,9);
          }
        }
        for(const z of [1.192,1.847,2.572]){
          B(l+.247,2.781,z,end-.217,3.627,z+.087,iron);
          for(let j=0;j<7;j++){
            const x=l+.361+j*.69;
            if(z>2&&j===6)continue;
            if((j===3&&z>1.6)||(j===6&&z<2))continue;
            if(j===2||j===4){
              pole(x+.253,3.088,z+.085,z+.316,.149,j===2?red:green,9);
              pole(x+.253,3.088,z+.311,z+.358,.117,cream,9);continue;
            }
            // A small number of low bottles, bowl stacks and cartons
            // share the rear shelves; position and stock are estimates.
            if(j===0||j===3){
              for(const u of [x+.121,x+.316]){
                const k=z+(j===0?.241:.312);
                pole(u,3.138,z+.087,k,.072,green,8);
                rod(v(u,3.138,k-.004),v(u,3.138,k+.094),.072,green,8,.033);
                pole(u,3.138,k+.09,k+.15,.031,zinc,7);
              }
            }else if(j===1&&z>1.8){
              for(let i=0;i<3;i++){
                const h=z+.087+i*.07;
                rod(v(x+.277,3.168,h),v(x+.277,3.168,h+.083),.071,pale,10,.135);
              }
            }else{
              B(x,2.969,z+.087,x+.562,3.389,z+.487,j%2?white:green);
              B(x+.015,2.961,z+.374,x+.554,2.974,z+.412,oak);
            }
          }
        }
        B(l+.58,1.025,3.117,end-.312,1.138,3.162,daylight);
      }
    }
    B(0,-.131,7.207,w,.371,7.477,slate);
    scupper(.096,-.124,7.398,zinc);
  });
}

// City 2025 orthophoto shows parking between the low roof and Dundas.
// The parked positions are illustrative. Preserve the open forecourt.
function denisonApron(){
  group('登打士西街 · 622–626 Dundas W / 140199');
  const r=[[-195.08,-930.191],[-184.169,-930.446],[-184.206,-932.002],[-181.638,-932.062],
    [-181.719,-936.189],[-173.562,-936.506],[-173.423,-936.512],[-173.4,-938.347],
    [-174.117,-938.329],[-174.366,-947.333],[-191.099,-946.942],[-190.878,-937.517],
    [-195.249,-937.415]].map(([x,y])=>[x-east,y-north]);
  const h=4.898;
  for(const [i,j,k] of ShapeUtils.triangulateShape(r.map(a=>new Vector2(...a)),[])){
    const c=v(...r[k],h);
    quad(v(...r[i],h),v(...r[j],h),c,c,tar);
  }
  r.forEach((a,i)=>section(v(...r[(i+1)%r.length]),v(...a),w=>{
    if(i!==9){
      panel(0,w,0,.03,h,i===10?clay:stucco);
      if(w>1.7){
        B(0,-.059,h-.136,w,.083,h+.021,zinc);
        B(0,-.046,.065,w,.062,.51,slate);
      }
      return;
    }
    for(const [l,b,no,m] of [[0,5.298,'626',green],[5.298,w,'622',soot]]){
      const u=l+.137,t=l+1.574;
      B(l,0,.077,u,.138,3.184,clay);
      chamber(u,t,.153,3.184,0,2.497,slate,cream,stucco,cream);
      springDoor(u,t,.201,.156,2.728,m,no);
      innerDoor(u,t,2.497,m);
      B(u,.093,2.724,t,.224,3.196,m);
      display(t,b,3.184,.597,m,clay,no==='622'?5:2,2.597,3.331,cream);
      garage(t+.118,b-.118,no==='626');
      B(l,0,3.179,b,.213,h,clay);
      B(l,-.106,3.161,b,.161,3.741,m);
      letters(no,(u+t)/2,-.13,3.414,.791,.223,white);
    }
    B(0,-.158,4.731,w,.117,4.932,iron);
    scupper(w-.152,-.091,4.887,zinc);
  }));
  B(-340.415,18.336,h,-338.122,19.371,5.58,zinc);
  B(-333.444,15.784,h,-331.346,17.414,5.297,iron);
  B(-353.06,1.946,-.04,-324.008,31.323,.154,tar);
  B(-353.06,-1.908,-.04,-346.112,1.946,.145,paving);
  for(let x=-352.951;x< -346.316;x+=1.718)roofPanel(x,x+.016,-1.903,1.59,.148,slate);
  for(const x of [-335.311,-332.658,-330.005,-327.352,-324.699]){
    roofPanel(x,x+.081,7.78,13.116,.159,pale);
    if(x< -325)B(x+.534,12.539,.153,x+2.148,12.706,.273,cast);
  }
  for(let j=0;j<=7;j++){
    const y=4.113+j*2.515;
    roofPanel(-352.553,-347.504,y,y+.082,.16,pale);
    if(j<7)B(-352.09,y+.41,.152,-351.942,y+2.151,.269,cast);
  }
  for(const [x,y,a,c] of [[-333.949,10.108,Math.PI/2,0x354055],[-328.658,10.011,-Math.PI/2,0xbcc2c2],
    [-349.468,5.382,0,0xbcc2c2],[-349.461,10.418,Math.PI,0x923731],[-349.461,15.429,0,0x354055]]){
    southParked(v(x,y,.154),a,c,72);
    const vertical=Math.abs(a)===Math.PI/2;
    const u=vertical?1.048:2.393,s=vertical?2.393:1.048;
    block(x-u,y-s,x+u,y+s);
  }
}

// These returns are emitted by market-row after the ordinary south
// parcels. Recreate the same named groups for a standalone inspection.
export { dundasReturns as previewSelection };
