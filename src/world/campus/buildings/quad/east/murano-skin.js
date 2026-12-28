// The upper glazing is continuous across the Bay elevation and
// turns behind the entrance piers. Colour and joint positions from
// the two street views. The etched sprays inside the dark glass
// are a free interpretation. No images are embedded in the scene.
import { B,M,v,X,Y,Z,face,quad,panel,rod,span,group,zinc,ash,lead,cream,iron,glazing } from '../../axis-north/fabric.js';
import { label } from '../../yonge-mid/finishes.js';
import { vision,spandrel } from '../../../../../engine/materials/solar-control.js';
import { elevation } from './assembly.js';
import { bayStreet,westColumns } from './murano-site.js';
export const pearl=new M(0xabaea7,.438),stone=new M(0xb4ac99,.0214),steel=new M(0x666f73,.424);
export const shadow=new M(0x444443,.398),silver=new M(0xbec0ba,.446),flint=new M(0x393b40,.431);
export const white=new M(0xe4dfce,.421),dark=new M(0x2e3134,.41),glass=glazing(-8);
export const lit=new M(0xffedc8,1.539),black=new M(0x262b2e,.394),chalk=new M(0xc6bdac,.0214);
const canopyGlass=new M(0x86a8a5,-8),underlay=new M(0x91b7ae,-8);
const ceramic=new M(0xb0a695,.0216),etched=new M(0x243e45,.395),khaki=new M(0x6f7665,.411);
const blue=new M(0x30445e,.418),fog=new M(0x50636c,vision);
const green=new M(0x127557,.439),river=new M(0x2a6d77,.426);
const navy=new M(0x203140,.425),moss=new M(0x315453,.438),saturated=new M(0x1d614e,.427);
const palette=[navy,blue,river,moss,green,saturated];
const plaster=new M(0x4d5d5d,.0212),dull=new M(0x162f37,.419),strip=new M(0x618e7f,.433);
function etching(stems){
  return fine=>{
    for(const path of fine?stems:stems.slice(0,1)){
      for(let j=1;j<path.length;j++){
        const [x,z,r]=path[j-1],[u,t,s]=path[j],d=Math.hypot(u-x,t-z),c=(u-x)/d,h=(t-z)/d;
        quad(v(x-h*r,0,z+c*r),v(x+h*r,0,z-c*r),v(u+h*s,0,t-c*s),v(u-h*s,0,t+c*s),etched);
      }
    }
  };
}
const tracery=[
  etching([[[.12,.012,.035],[.56,1.24,.026],[1.08,2.07,.021],[1.64,3.12,.013],[1.91,4.981,.004]],
    [[.562,1.24,.021],[.391,1.97,.013],[.131,2.572,.005]],
    [[1.08,2.07,.02],[.981,2.974,.012],[.488,3.673,.009],[.126,4.484,.005]],
    [[.488,3.673,.009],[.237,3.961,.005],[.091,4.067,.004]],
    [[1.421,2.71,.01],[1.628,2.893,.008],[1.903,3.037,.004]],
    [[.959,3.008,.009],[1.013,3.837,.005],[.86,4.751,.004]]]),
  etching([[[1.746,.017,.036],[1.423,.91,.03],[1.113,1.342,.021],[.907,2.618,.016],[.283,4.134,.01],[.097,4.741,.004]],
    [[1.123,1.333,.018],[1.646,1.93,.009],[1.929,2.831,.004]],
    [[1.647,1.938,.008],[1.728,2.46,.005],[1.677,3.161,.004]],
    [[.913,2.605,.012],[.412,2.888,.008],[.106,3.16,.004]],
    [[.705,3.12,.009],[1.112,4.02,.006],[1.217,4.808,.004]],
    [[1.112,4.019,.006],[1.562,4.667,.004]]]),
  etching([[[.761,.04,.036],[.687,1.54,.033],[.815,2.309,.027],[.665,3.588,.017],[.819,4.89,.011]],
    [[.702,1.816,.019],[.392,2.149,.015],[.046,2.77,.005]],
    [[.818,2.31,.023],[1.512,3.072,.014],[1.884,3.917,.005]],
    [[.668,3.584,.014],[.328,4.263,.008],[.05,4.679,.004]],
    [[1.503,3.054,.01],[1.327,4.296,.005],[1.417,4.882,.004]],
    [[1.336,4.172,.007],[1.76,4.66,.004]]]),
];
export function glassArt(fit,l,r,colours,marks,base=6.391,h=11.602,y=-.041){
  const n=colours.length;
  panel(l,r,y+.493,base,h,plaster);
  for(let j=0;j<n;j++){
    const a=l+(r-l)*j/n,b=l+(r-l)*(j+1)/n,m=palette[Number(colours[j])];
    const mid=base+.438*(h-base);
    panel(a,b,y+.092,base,mid,m);
    panel(a,b,y+.087,mid,h,m);
    panel(a,b,y+.058,base,h,underlay);
    const index=marks[j];
    if(index!==undefined&&index!=='-')fit(tracery[Number(index)],a,y+.077,base,(b-a)*.5,(h-base)/5,72);
    B(a-.017,y+.021,base,a+.021,y+.202,h,steel);
    B(a+.002,y+.046,base,a+.037,y+.09,h,pearl);
    if(j<n-1)B(a+.045,y+.091,mid+.033,a+.097,y+.121,h-.07,dull);
  }
  for(const z of [base,base+.438*(h-base),h])B(l-.008,y-.023,z-.031,r+.007,y+.208,z+.033,pearl);
  for(const x of [l,r])B(x-.036,y-.041,base,x+.026,y+.201,h,pearl);
  B(l-.004,y+.021,h,r+.007,y+.374,h+.106,steel);
}
export function pier(x,y,h,p=.619){
  B(x-p*.5,y-.435,.134,x+p*.5,y+.404,h,stone);
  B(x-p*.5-.012,y-.441,.153,x+p*.5+.01,y+.416,.267,ceramic);
  for(const t of [x-.5*p,x+.5*p])face(v(t,y-.443,.251),Y.scale(.081),Z.scale(h-.258),chalk);
  B(x-p*.5-.028,y-.45,h-.198,x+p*.5+.024,y+.413,h-.127,ceramic);
}
export function glassLine(l,r,n,z,t,y=.01,frame=steel,paint=glass){
  for(let j=0;j<n;j++){
    const x=l+(r-l)*j/n,u=l+(r-l)*(j+1)/n;
    panel(x,u,y+.017,z,t,paint);
    B(x-.029,y-.046,z,x+.036,y+.128,t,frame);
    panel(x-.016,x+.026,y-.047,z,t,pearl);
  }
  B(r-.038,y-.056,z,r+.026,y+.108,t,frame);
  B(l,y-.04,z-.038,r,y+.129,z+.047,frame);
  B(l,y-.046,t-.04,r,y+.116,t+.031,frame);
}
export function retailDoor([a,b,d],number,single=false,frame=pearl){
  const z=.205,t=2.657;
  const x=(a+b)*.5;
  B(a-.07,-.057,.144,b+.071,d+.09,z,steel);
  for(const h of [a,b]){
    B(h-.046,-.067,z,h+.051,d+.111,3.891,frame);
    B(h-.07,-.07,2.708,h+.059,d+.122,2.778,pearl);
  }
  B(a,-.026,2.663,b,d+.113,2.74,frame);
  panel(a,b,d,z,t,glass);
  if(!single)B(x-.035,d-.044,z,x+.036,d+.081,t,frame);
  for(const u of single?[b-.143]:[x-.15,x+.15]){
    rod(v(u,d-.131,.938),v(u,d-.131,1.687),.017,frame,8);
    for(const h of [1.041,1.561])rod(v(u,d-.131,h),v(u,d-.051,h),.019,frame,7);
  }
  B(a,d-.02,z-.021,b,d+.065,z+.181,frame);
  panel(a,b,.022,t+.047,3.897,glass);
  label(number,x,-.084,2.829,Math.min(b-a-.139,.728),.247,white,.154);
}
export function awning(a,b,z,reach,stays){
  B(a-.017,-reach-.026,z-.047,b+.013,-reach+.032,z+.03,steel);
  B(a,-.1,z-.048,b,.073,z+.031,steel);
  const p=[a,...stays,b];
  for(let j=1;j<p.length;j++){
    const l=p[j-1],r=p[j];
    face(v(l,-reach,z),X.scale(r-l),Y.scale(reach+.02),canopyGlass);
    B(l-.038,-reach-.028,z-.049,l+.037,.04,z+.024,silver);
    rod(v(l+.051,-reach+.113,z+.043),v(l+.051,-.049,z+1.373),.019,zinc,7);
    B(l-.044,-.081,z+1.274,l+.129,.069,z+1.452,pearl);
  }
  B(b-.035,-reach-.028,z-.048,b+.046,.039,z+.026,silver);
}
function bayArt(w,fit){
  const points=[0,...westColumns.slice(0,5),24.267,32.697,40.91,49.332,55.29,...westColumns.slice(5),w];
  // The two taller streetside vitrines turn around the end shops.
  const joints=[
    ['403','01-'],['0213','2011'],['44','20'],['15','-1'],['0231','20-1'],['33','--'],
    ['55501','1-12-'],['11125','20--1'],['43431','-10-1'],['2221','12--'],
    ['1032','0101'],['2431','110-'],['30','21'],['03','10'],['4321','12-0'],['052','10-'],
  ];
  for(let i=1;i<points.length;i++){
    const a=points[i-1],r=points[i];
    glassLine(a,r,joints[i-1][0].length,3.917,6.391,.034,pearl);
    glassArt(fit,a,r,...joints[i-1]);
  }
  B(-.039,-.071,3.841,w+.035,.204,3.983,pearl);
  B(.554,.174,5.389,w,1.862,5.549,lining);
  B(0,.118,11.594,w,.517,11.761,steel);
  for(const x of westColumns)pier(x,-.736,12.674);
  B(3.403,-1.225,12.345,22.844,.389,12.682,pearl);
  B(60.06,-1.23,12.348,79.548,.391,12.683,pearl);
  for(const [l,r]of [[3.405,22.846],[60.06,79.552]]){
    B(l,-.061,11.647,r,.618,12.362,shadow);
    B(l,-.119,11.551,r,.114,11.749,steel);
  }
}
const lining=new M(0x807d74,.0214);
export function muranoSkin(){
  group('穆拉诺海湾街彩色夹层玻璃 · Murano art glazing on Bay');
  elevation(...bayStreet,bayArt);
}
