// 1872 Engine House No.3 survives on the glazed pavilion as white
// frit. Lines trace the paired fanlights, voussoirs, banner, paired
// fire-engine bays, folded ribbons and split cornice of the old station.
import { B,M,v,X,Y,Z,rod,tri,quad,plate,rect,span,panel,group,glazing,emitter,ash,cream,iron,lead,zinc,oak } from '../../axis-north/fabric.js';
import { label } from '../../yonge-mid/finishes.js';
import { clockNorth,clockSouth,twoDoors } from './immix-site.js';
const white=new M(0xcecfbf,.49),print=new M(0xe1ded4,.453),etched=new M(0xb9c0b7,.467);
const bronze=new M(0x4a4141,.412),bark=new M(0x564233,.0218),wood=new M(0x986640,.0218);
const frame=new M(0x2e2d32,.416),border=new M(0x21252b,.414),steel=new M(0x62656a,.438);
const amber=new M(0xf4d5a2,1.31),creamLine=new M(0xe0dbc9,.0214),paving=new M(0xbab0a0,.0214);
const warm=new M(0xffdfa7,1.449),sable=new M(0x4b4642,.0214),marker=new M(0x444747,.382);
const soffit=new M(0x878277,.0214),metal=new M(0x807c75,.441),ink=new M(0x424444,.421);
const clear=glazing(-8),panelGlass=glazing(-7);
const primary=clockNorth.slice(1,3);
function frit(){
  const c=3.637, y=-.048;
  // Every inner frame and glazing bar is on the exterior sheet.
  const p=(x,h)=>v(c+x,y,h);
  const line=(a,b,z,t,r=.021,m=white)=>{
    const d=Math.hypot(b-a,t-z),u=r*(t-z)/d,k=r*(b-a)/d;
    quad(p(a+u,z-k),p(b+u,t-k),p(b-u,t+k),p(a-u,z+k),m);
  };
  const arch=(x,z,r,hi,t=.02,angle=0,n=21)=>{
    const P=j=>{
      const w=angle+(Math.PI-2*angle)*j/n;
      return [x+r*Math.cos(w),z+hi*Math.sin(w)];
    };
    for(let i=0;i<n;i++){
      const [a,h]=P(i),[b,k]=P(i+1);
      line(a,b,h,k,t);
    }
  };
  const square=(a,b,h,t,w)=>{
    line(a,b,h,h,w);line(a,b,t,t,w);line(a,a,h,t,w);line(b,b,h,t,w);
  };
  for(const s of [-1,1]){
    // Three outer rake mouldings above a broken course of dentils.
    for(const z of [12.878,12.719,12.591])line(0,s*4.136,z,z-3.274,.034,print);
    for(const z of [12.377,12.251,12.131])for(let i=0;i<11;i++){
      const a=.39*i,b=a+.314;
      line(s*a,s*b,z-.802*a,z-.802*b,.027,etched);
    }
    line(4.123*s,4.311*s,9.314,9.313,.044);
    square(Math.min(s*3.71,s*4.102),Math.max(s*3.71,s*4.102),8.417,8.864,.036);
    for(const z of [7.464,7.597,7.763,8.018,8.178])line(3.546*s,4.199*s,z,z,.024);
    const a=s*2.366;
    square(a-.401,a+.397,5.719,7.721,.022);
    line(a,a,5.723,7.702,.022);
    line(a-.423,a+.421,6.701,6.701,.02);
    line(a-.557,a+.534,5.603,5.603,.068);
    line(a-.486,a+.472,5.687,5.687,.024);
    // Bay windows above the four pairs of narrow fielded doors.
    for(const x of [s*2.388,s*.857]){
      square(x-.483,x+.482,2.201,3.547,.017);
      line(x,x,2.198,3.544,.019);
      for(const sign of [-1,1]){
        const h=x+sign*.267;
        square(h-.187,h+.189,.314,1.827,.012);
        square(h-.131,h+.129,.439,1.286,.011);
        square(h-.158,h+.164,1.512,1.771,.014);
        for(const t of [1.553,1.606,1.671])line(h-.141,h+.148,t,t,.011);
      }
    }
    // Outline the original round centre window and its tracery.
    const x=s*.463;
    for(const a of [x-.369,x+.366])line(a,a,6.234,8.087,.02);
    arch(x,8.086,.366,.382,.026);
    line(x,x,6.257,8.417,.018);
    line(x-.36,x+.365,7.074,7.074,.021);
    line(.059*s,.362*s,8.441,8.698,.021);
    line(.349*s,.698*s,8.696,8.671,.02);
    line(.666*s,.828*s,8.681,8.454,.019);
    line(.329*s,.301*s,8.685,8.864,.019);
    line(1.072*s,1.072*s,6.182,8.452,.012);
    line(.293*s,.103*s,9.951,9.521,.014);
    line(.154*s,.084*s,9.961,9.539,.013);
    // Rolled ends of the inscription ribbon.
    const end=p(s*1.562,10.148),b=p(s*1.841,9.817),q=p(s*2.131,9.963),t=p(s*1.946,10.23);
    quad(end,b,q,t,etched);
    tri(t,p(s*2.206,10.027),q,white);
    line(s*1.548,s*2.058,10.481,10.181,.028);
  }
  line(-3.226,3.211,3.918,3.918,.137,etched);
  arch(0,4.057,1.476,.427,.021);
  for(let j=0;j<16;j++){
    const a=j*Math.PI/16,b=(j+1)*Math.PI/16;
    const q=t=>p(1.483*Math.cos(t),4.042+.428*Math.sin(t));
    tri(p(0,4.033),q(a),q(b),etched);
  }
  line(-1.064,1.082,6.122,6.122,.062);
  line(-1.027,1.072,6.207,6.207,.028);
  arch(0,8.414,.873,.948,.025);
  arch(0,8.409,1.068,1.156,.014);
  arch(0,8.409,1.218,1.334,.011);
  arch(0,9.121,.169,.167,.024,-Math.PI/2,19);
  const phrase='ENGINE HOUSE NO. 3';
  for(let j=0;j<phrase.length;j++){
    const x=(j-(phrase.length-1)*.5)*.195;
    if(phrase[j]!==' ')label(phrase[j],c+x,-.057,10.678-.218*x*x,.173,.247,white,-.436*x);
  }
  for(let j=0;j<15;j++){
    const a=-1.733+j*.231,b=a+.23;
    for(const z of [10.493,10.862])line(a,b,z-.218*a*a,z-.218*b*b,.019);
  }
}
function glazed(w){
  const a=-.773,u=w+.022;
  for(const [l,r]of [[a,2.183],[2.183,5.143],[5.143,u]]){
    panel(l,r,.008,.236,13.201,clear);
    // Base shoe, deep knife plate and slender vertical seal.
    B(l,-.004,.164,r,.079,.241,steel);
    B(l-.016,-.028,.221,l+.019,.056,13.244,border);
    B(l-.009,.026,.231,l+.011,.169,13.24,marker);
  }
  B(u-.019,-.028,.229,u+.021,.135,13.237,border);
  for(const h of [3.569,7.861,13.21])B(a,-.031,h-.023,u,.092,h+.027,border);
  frit();
  B(-.031,.092,.126,w+.027,7.987,.231,paving);
  for(let j=0;j<6;j++){
    const s=.538+j*1.268;
    B(s,.102,.227,s+.012,7.561,.238,metal);
  }
  B(.151,3.991,6.763,w+2.973,7.66,7.027,soffit);
  B(.086,3.889,6.726,w+2.967,4.112,7.645,frame);
  B(.111,3.831,7.574,w+2.995,4.143,7.718,steel);
  for(const s of [.436,2.843,5.241,7.598]){
    B(s-.037,3.759,.216,s+.047,4.117,6.791,frame);
    B(s-.042,3.769,1.088,s+.034,4.066,6.833,steel);
    B(s-.229,3.637,6.494,s+.228,3.828,6.571,metal);
    B(s-.197,3.603,6.547,s+.19,3.821,6.602,warm);
    B(s-.182,3.661,2.921,s+.187,3.818,3.017,amber);
    emitter(v(s,3.548,6.379),1.431,7.8,0xffdbab,1);
    emitter(v(s,3.611,2.813),1.224,7.4,0xffd094,2);
  }
  for(const t of [.355,2.857,4.878,6.594])B(.021,3.851,t,w+.058,4.107,t+.061,steel);
  panel(.037,w+.171,4.011,2.891,6.644,panelGlass);
  const [l,r,d]=twoDoors.glass,c=(l+r)/2;
  for(const x of [l,c,r])B(x-.038,d-.058,.193,x+.037,d+.193,2.778,bronze);
  for(const [a,b]of [[0,l],[l,c],[c,r],[r,w]])panel(a,b,d,.233,2.774,clear);
  B(l,d-.031,2.423,r,d+.146,2.53,border);
  for(const x of [c-.102,c+.102])rod(v(x,d-.081,.927),v(x,d-.081,1.534),.023,bronze,7);
  // A timber display wall at the back of the hall and its stair.
  B(.019,7.486,.224,w+.111,7.637,6.819,bark);
  for(let j=0;j<31;j++){
    const x=.301+j*.244;
    B(x,7.421,.217,x+.212,7.498,6.781,wood);
  }
  B(.347,7.291,.216,2.847,7.417,3.173,bronze);
  B(.569,7.227,.335,2.621,7.313,2.948,soffit);
  B(1.576,7.206,.273,1.624,7.269,2.974,sable);
  for(const x of [3.331,4.739,6.172]){
    B(x,6.508,.202,x+.802,7.103,1.02,creamLine);
    B(x-.061,6.367,.912,x+.864,7.125,1.077,bark);
    B(x+.138,6.812,1.046,x+.713,6.919,1.879,bronze);
    B(x+.173,6.783,1.142,x+.677,6.84,1.831,creamLine);
    for(let j=0;j<5;j++){
      const z=1.236+j*.086;
      B(x+.229,6.762,z,x+.615,6.812,z+.019,metal);
    }
    B(x+.083,5.984,6.721,x+.653,6.121,6.764,amber);
  }
  B(0,7.388,7.011,w+.117,7.673,12.408,stone);
  for(const x of [1.16,4.019,6.617]){
    B(x-.891,7.301,7.932,x+.892,7.443,10.692,steel);
    panel(x-.843,x+.841,7.281,8.123,10.512,panelGlass);
    B(x-.022,7.256,8.016,x+.029,7.328,10.655,marker);
  }
  emitter(v(3.511,5.472,3.176),4.741,35,0xffce91,1);
}
const stone=new M(0x948a7e,.0214);
function bridge(w){
  B(0,.042,.139,w,7.037,.299,creamLine);
  B(0,.093,6.913,w,7.019,7.084,soffit);
  B(0,.121,9.898,w,7.062,10.041,sable);
  for(const x of [.036,w/3,2*w/3,w-.024]){
    B(x-.031,-.012,.213,x+.031,.131,10.146,frame);
    B(x-.021,.014,.225,x+.027,.219,10.147,metal);
  }
  for(const z of [.332,3.052,6.142,7.476,8.831,10.078]){
    B(0,-.021,z-.027,w,.139,z+.037,frame);
  }
  panel(.017,w-.016,.043,.229,9.989,clear);
  for(const [z,t] of [[6.146,7.437],[8.838,10.113]]){
    B(.013,.064,z,w-.01,.163,t,frame);
    B(0,-.052,z+.01,w,.144,z+.079,metal);
  }
  B(.078,6.917,.228,w-.037,7.136,12.471,bark);
  for(let j=0;j<14;j++){
    const x=.175+j*.277;
    B(x,6.873,.227,x+.207,6.94,6.956,wood);
    B(.162,6.273-j*.256,.281,w-.579,6.546-j*.256,.461+j*.173,sable);
    B(.129,6.229-j*.256,.442+j*.173,w-.552,6.535-j*.256,.497+j*.173,creamLine);
  }
  rod(v(w-.516,6.41,1.269),v(w-.516,2.991,3.513),.031,zinc,8);
  for(let j=0;j<6;j++){
    const z=.455+j*.416;
    rod(v(w-.518,6.37-j*.603,z),v(w-.518,6.37-j*.603,z+.866),.024,metal,7);
  }
  rod(v(w-.549,1.183,.326),v(w-.549,1.183,6.914),.327,stone,15);
  B(.277,1.847,6.852,w-.791,1.931,6.922,warm);
  B(.305,.965,9.839,w-.409,1.068,9.903,warm);
  emitter(v(1.086,1.351,5.843),3.474,26,0xffcf8c,1);
}
function stepped(w){
  panel(0,w,.022,.178,6.773,panelGlass);
  B(.008,-.026,.174,.061,.122,7.073,frame);
  B(w-.048,-.026,.17,w+.015,.123,7.047,border);
  B(.003,-.043,6.64,w,.151,7.137,frame);
  for(const z of [.177,2.783,5.317])B(.022,-.027,z,w+.02,.092,z+.033,steel);
}
export function immixGlass(){
  group('消防车库旧影玻璃厅 · Engine House No. 3 pavilion');
  span(...primary,glazed);
  span(clockSouth[1],clockSouth[2],bridge);
  for(let k=2;k<7;k++)span(clockNorth[k],clockNorth[k+1],stepped);
  span(clockNorth[5],clockNorth[6],w=>{
    B(.012,.033,.112,w,5.871,.243,stone);
    B(0,5.179,.187,w,5.813,6.899,soffit);
    B(.034,.023,6.976,w,5.764,7.101,sable);
    B(.378,-.087,.443,2.214,.045,.793,bark);
    for(const x of [.441,2.131])B(x-.033,-.099,.16,x+.032,.173,.533,iron);
  });
  // Thin north and south returns of the freestanding glazed sheet.
  for(const x of [0,2]){
    const a=clockNorth[x],b=clockNorth[x+1];
    span(a,b,w=>{
      panel(0,w,.04,x?6.918:.192,13.178,clear);
      B(0,-.029,13.143,w,.073,13.215,steel);
    });
  }
  span([1545.452,-259.106],[1545.313,-239.262],w=>{
    B(.019,.083,11.928,w,.37,12.483,frame);
    B(.007,-.037,12.34,w,.113,12.513,steel);
  });
  // The lower pavilion is open to daylight around the tower above
  // its seven-metre roof. A separate glazed return faces the pool deck.
  plate([[1547.701,-250.211],[1552.987,-250.165],[1552.938,-242.253],[1552.019,-242.267],
    [1552.028,-241.711],[1552.308,-241.693],[1552.292,-239.228],[1545.222,-239.291],[1545.297,-250.232]],7.062,clear);
  span(clockNorth[7],[1545.29,-239.277],w=>{
    panel(0,w,-.014,7.123,12.381,frame);
    B(.036,-.171,12.269,w,.113,12.432,steel);
    for(let i=1;i<7;i++)B(i*1.046,-.029,7.21,i*1.046+.023,.057,12.32,metal);
  });
}
