// 401 Richmond W. The long brick elevation is divided at its existing
// entrance and brick piers. Grouping by use follows an arts building
// (studios, exhibition, collection storage). Exact exhibits are invented.
import { B, panel, v, rod, roundel, quad, windowGlass, cream, zinc, slate, iron, oak, daylight } from './kit.js';
import { paint, brass, black, milk, redOak } from './joinery.js';
const ink=paint(0x384458), raw=paint(0xb99e79), burnt=paint(0x963d2c), sage=paint(0x6c8174);
function work(l,r,y,b,t,ground,accent,wide){
  B(l,y,b,r,y+.061,t,iron);
  panel(l+.035,r-.035,y-.006,b+.034,t-.034,cream);
  panel(l+.091,r-.092,y-.012,b+.101,t-.101,ground);
  if(wide){
    panel(l+.143,r-.13,y-.017,b+.27,t-.31,accent);
    panel(l+(r-l)*.68,r-.229,y-.026,b+.161,t-.193,raw);
  }else{
    roundel((l+r)*.5,y-.02,b+(t-b)*.61,Math.min((r-l)*.261,(t-b)*.219),accent,14);
    panel(l+.116,r-.133,y-.027,b+.184,b+.267,raw);
  }
}
function pendants(a,b,y,t){
  B(a,y,t-.239,b,y+.142,t-.182,iron);
  B(a+.054,y+.011,t-.251,b-.053,y+.128,t-.227,daylight);
  for(const p of [a+.113,b-.117])B(p-.013,y+.049,t-.189,p+.013,y+.076,t,iron);
}
export function gallery401(l,r,s,t,i){
  const w=r-l,x=(l+r)*.5;
  // Light-sensitive storage with split shades, a bank of plan drawers,
  // and full-height file shelves further in. The window stays glazed.
  if([3,4,9,10,16].includes(i)){
    const end={3:1.56,4:.86,9:1.72,10:1.019,16:1.821}[i];
    for(const [a,b,h] of [[l+.046,x-.011,end],[x+.011,r-.046,end+({3:-.36,4:.97,9:-.29,10:.646,16:-.645}[i])]]){
      B(a,.456,t-.161,b,.594,t,zinc);
      panel(a,b,.529,s+h,t-.123,i<6?raw:i===16?sage:cream);
      B(a,.488,s+h-.021,b,.563,s+h+.018,iron);
    }
    B(l+.14,1.459,s,r-.391,2.292,s+.739,oak);
    for(let n=0;n<4;n++)panel(l+.169,r-.416,1.451,s+.111+n*.145,s+.213+n*.145,slate);
    B(x-.591,2.541,s,r-.079,3.513,t,i===3?ink:i===10?raw:sage);
    // Flat files in the west archive, mounted paper and etching plates in
    // the larger centre bays. Split shades retain access to the drawers.
    const u=i===3||i===9?l+.42:x+.123;
    if(i===9||i===16){
      const m=i===9?ink:raw;
      for(const z of [.743,1.118,1.462]){
        B(u,1.578,s+z,u+.886,2.072,s+z+.048,iron);
        for(const [j,mat]of [cream,m,burnt].entries()){
          const h=s+z+.048+j*.067;
          B(u+.081,1.632+j*.028,h,u+.697-j*.034,2.012,h+.072,mat);
        }
      }
      for(const p of [u+.03,u+.84])B(p-.021,1.648,s+.731,p+.023,1.722,s+1.466,zinc);
    }else{
      const count=i===4?4:2;
      for(let j=0;j<count;j++){
        const p=u+j*.293;
        B(p,1.716,s+.737,p+.14,2.18,s+(i===10?1.312:1.483)-j*.127,j===1?raw:ink);
        panel(p+.028,p+.116,1.709,s+.856,s+.977,milk);
      }
      work(x+.096,r-.286,2.49,s+1.143,s+2.284,ink,i===4?cream:burnt,i===3);
    }
    pendants(l+.379,r-.401,1.256,t);
    return;
  }
  if([1,7,8,14,17,21].includes(i)){
    const offset={1:.59,7:.34,8:.62,14:.43,17:.66,21:.39}[i],
      p=l+w*offset,y=i===7||i===14?.872:1.368,
      half=i===17?.824:1.013;
    B(p-half,y,s+.667,p+half,y+.756,s+.741,i<9?oak:cream);
    for(const u of [p-half+.163,p+half-.163])B(u-.064,y+.047,s,u+.066,y+.688,s+.684,iron);
    if(i===7||i===17||i===21){
      // Vertical print rack anchored to a long cutting table.
      for(const [u,h,m] of [[-.636,.649,ink],[-.463,.531,raw],[-.297,.762,burnt],[.113,.381,sage]]){
        B(p+u,y+.247,s+.741,p+u+.114,y+.678,s+.741+h,m);
        panel(p+u+.018,p+u+.096,y+.24,s+.812,s+.931,milk);
      }
      B(p+.296,y+.064,s+.741,p+.704,y+.504,s+.788,cream);
    }else{
      B(p-.163,y+.431,s+.741,p+.168,y+.559,s+1.221,slate);
      B(p-.502,y+.289,s+.918,p+.497,y+.468,s+1.478,iron);
      panel(p-.465,p+.457,y+.28,s+.947,s+1.449,ink);
      B(p-.276,y+.041,s+.741,p+.272,y+.217,s+.774,zinc);
    }
    const q=offset>.5?l+.58:r-.58;
    B(q-.411,2.583,s,q+.407,3.32,t,redOak);
    for(const z of [.186,.639,1.095,1.537,1.996])
      panel(q-.369,q+.373,2.575,s+z,s+z+.32,i===1?raw:cream);
    pendants(x-.874,x+.869,y+.081,t);
    return;
  }
  const y={0:2.171,2:1.656,5:2.763,6:2.416,11:2.844,12:2.536,13:1.932,15:2.751,18:2.411,19:3.282,22:1.952}[i];
  const a=i===0||i===13?l+.61:l+.042,b=i===5||i===18?r-.62:r-.043;
  B(a,y,s,b,y+.184,t,i===6||i===19?ink:i===2||i===13?sage:i===5?raw:milk);
  if(i===0||i===19||i===22){
    // End windows are approached obliquely from Richmond. Put the
    // hanging rail and display at different depths from the rear work.
    const left=i===0?x-.834:x+.615;
    if(i===0){
      for(const offset of [0,.432,.943]){
        const p=left+offset,z=s+.479+offset*.493;
        B(p-.189,.716,s,p+.199,1.119,z,oak);
        B(p-.204,.681,z-.029,p+.216,1.153,z+.047,ink);
        rod(v(p,.912,z+.046),v(p,.912,z+.237),.143,offset===0?burnt:brass,9,.071);
        rod(v(p,.912,z+.236),v(p-.087,.913,z+.503),.072,offset===0?raw:cream,8,.109);
      }
    }else{
      const u=i===19?l+.682:r-.709;
      B(u-.394,.463,s,u+.386,.914,s+.471,i===19?raw:slate);
      B(u-.412,.441,s+.467,u+.394,.951,s+.539,i===19?ink:oak);
      work(u-.331,u+.334,.658,s+.531,s+1.492,i===19?burnt:sage,cream,false);
      B(u-.044,.717,s+.503,u+.043,.817,s+1.347,iron);
    }
  }
  if(i===2||i===12||i===22){
    const p=i===2?x+.402:i===22?x-.492:x;
    const z=i===12?.521:.318;
    B(p-.847,.823,s,p+.774,1.184,s+z,oak);
    B(p-.89,.791,s+z-.017,p+.812,1.237,s+z+.051,i===12?ink:raw);
    if(i===2||i===22){
      const u=p+(i===2?.481:-.336);
      rod(v(u,1.021,s+z+.048),v(u,1.021,s+z+.591),.19,i===2?burnt:brass,6,.076);
      rod(v(u,1.021,s+z+.59),v(u+.098,1.038,s+z+.801),.077,i===2?black:ink,6,.181);
    }
  }
  const m=i===2||i===12||i===18?burnt:i===11||i===22?sage:ink;
  if(i===0||i===5||i===6||i===13||i===19){
    const p=(a+b)*.5;
    work(p-1.06,p+1.059,y-.053,s+.697,s+1.969,i===6||i===19?cream:m,i===5?burnt:sage,true);
  }else if(i!==11){
    const count=i===12?3:2,dx=(b-a-.49)/count;
    for(let k=0;k<count;k++){
      const u=a+.245+k*dx;
      work(u+.081,u+dx-.082,y-.055,s+.536,s+(i===2?1.722:2.092),k===1?ink:m,k===1?cream:raw,i===15||i===2&&k===0||i===12&&k===2);
    }
  }
  if(i===5||i===11||i===15||i===19){
    const p=i===11||i===19?x+.514:x-.627;
    B(p-.32,.843,s,p+.312,1.459,s+.763,cream);
    const joints=[v(p,1.106,s+.763),v(p-.247,1.042,s+1.158),v(p+.209,1.171,s+1.427),v(p-.021,1.229,s+1.838)];
    for(let j=1;j<4;j++)rod(joints[j-1],joints[j],.123,i===15?brass:j===2?burnt:black,5,.082);
    if(i===11)work(x-.976,x-.117,y-.058,s+.546,s+2.046,burnt,sage,true);
  }
  if(i===6||i===13||i===18){
    const p=i===6?a+.598:i===13?x:r-.925;
    B(p-.351,.652,s,p+.33,1.237,s+.693,i===18?slate:redOak);
    B(p-.367,.604,s+.682,p+.364,1.268,s+.756,raw);
    if(i===13){
      for(const [j,m] of [ink,cream,burnt,iron].entries()){
        const h=s+.753+j*.043;
        B(p-.244+j*.021,.719,h,p+.201,1.096,h+.046,m);
      }
    }else{
      rod(v(p,.943,s+.751),v(p,.943,s+1.051),.107,sage,9,.2);
      rod(v(p,.943,s+1.048),v(p,.943,s+1.189),.198,brass,9,.064);
    }
  }
  pendants(a+.261,b-.271,y-.418,t);
}

// Preserve the four factory lights and the brick head in every bay.
// The studios share this structure. A few outward propped vents and
// near-window equipment make the depth readable at a grazing angle.
// Exact equipment and which sashes are open are interpretive.
const shopLights=[
  {0:'press',1:'racks',2:'press',3:'wire',5:'screen',6:'screen',8:'cloth',10:'wire',11:'press',
    13:'racks',14:'wire',17:'cloth',19:'press',21:'screen',22:'screen',24:'racks'},
  {0:'cloth',2:'screen',4:'wire',6:'press',8:'racks',9:'racks',12:'cloth',14:'wire',15:'wire',
    16:'screen',19:'press',20:'racks',22:'cloth',23:'press'},
  {1:'press',2:'cloth',5:'wire',7:'racks',9:'screen',11:'wire',12:'wire',15:'racks',17:'press',
    18:'racks',19:'cloth',20:'wire',23:'press'}
];
export function studioGlass(a,b,s,t,i,j){
  const bay=[
    {1:0,2:2,8:3,9:1,14:0,15:3,19:1,22:2,24:1},
    {0:3,4:2,7:1,12:3,16:2,21:1,23:0},
    {1:2,6:0,7:1,11:3,18:3,20:2},
  ][j][i];
  if(bay===undefined){
    panel(a,b,.094,s,t,windowGlass);
    return;
  }
  const span=(b-a)/4,l=a+bay*span+.029,r=l+span-.058;
  const depth=[-.207,-.123,-.264,-.163][bay];
  panel(a,l,.094,s,t,windowGlass);
  panel(r,b,.094,s,t,windowGlass);
  panel(l,r,.094,s,t-.497,windowGlass);
  const y=t-.066,z=t-.468;
  quad(v(l,depth,z),v(r,depth,z),v(r,.063,y),v(l,.063,y),windowGlass);
  for(const p of [l,r]){
    rod(v(p,depth,z),v(p,.063,y),.021,iron,5);
    rod(v(p,.079,z+.038),v(p,depth+.009,z+.021),.012,zinc,5);
  }
  B(l-.023,depth-.026,z-.021,r+.02,depth+.021,z+.017,iron);
  B(l-.021,.043,y-.022,r+.023,.117,t,iron);
}
function studioTools(a,b,s,t,i,j){
  const mode=shopLights[j][i],w=b-a,h=t-s,mid=(a+b)*.5;
  if(!mode)return;
  if(mode==='racks'){
    const side=[0,1,8,13,18,24].includes(i);
    const l=side?a+.127:b-w*.653,r=l+w*.524;
    for(const p of [l,r])B(p-.024,.392,s,p+.025,.672,s+h*.845,iron);
    for(let n=0;n<3;n++){
      const z=s+.143+n*.496;
      B(l-.068,.362,z,r+.067,.703,z+.038,oak);
      const count=[4,6,3,5][(i+j+n)%4];
      for(let k=0;k<count;k++){
        const p=l+.069+k*.186;
        const d=.408+.053*(k%3),height=[.311,.238,.276,.328][(i+k*n)%4];
        B(p,d,z+.037,p+.151,.639,z+height,[cream,sage,raw,burnt,ink][(i+k+j)%5]);
        panel(p+.028,p+.118,d-.004,z+.101,z+.147,cream);
      }
    }
  }else if(mode==='wire'){
    const x=mid+([3,4,11,15,19].includes(i)?w*.168:-w*.126);
    B(x-.428,.45,t-.113,x+.419,.58,t-.072,iron);
    const y=s+h*([3,12,14,20].includes(i)?.514:.647);
    rod(v(x,.513,t-.101),v(x,.513,y+.087),.014,iron,5);
    rod(v(x,.513,y-.107),v(x,.513,y+.136),.266,j===2?sage:burnt,9,.088);
    rod(v(x,.513,y-.112),v(x,.513,y-.153),.198,daylight,9,.129);
    B(a+.142,.374,s+.294,b-.168,.719,s+.337,oak);
    for(const p of [a+.241,b-.252])B(p-.035,.401,s,p+.034,.596,s+.316,slate);
    const p=mid-.311;
    B(p,.435,s+.332,p+.624,.592,s+.791,raw);
    panel(p+.036,p+.581,.432,s+.373,s+.758,cream);
    roundel(p+.192,.424,s+.609,.117,burnt,9);
  }else if(mode==='cloth'){
    const left=i===0||i===8||i===17;
    const u=left?a+.08:mid-.017;
    const drop=i===2||i===8?.624:i===12||i===17?.814:.433;
    for(let k=0;k<13;k++){
      const p=u+k*w*.033;
      const y=.326+.043*(k%2);
      quad(v(p,y,t-h*drop),v(p+w*.033,.695-y,t-h*drop),v(p+w*.033,.695-y,t),v(p,y,t),k%3===1?raw:cream);
    }
    const p=left?b-.479:a+.371;
    B(p-.019,.262,t-h*.748,p+.02,.312,t,slate);
    B(p-.073,.251,t-h*.748,p+.074,.318,t-h*.704,oak);
  }else if(mode==='press'){
    const u=i===0||i===6||i===17||i===24?mid-.389:mid+.163;
    B(u-.688,.417,s,u+.642,.713,s+.519,sage);
    B(u-.725,.384,s+.513,u+.683,.742,s+.584,iron);
    for(const p of [u-.432,u+.412])B(p-.057,.426,s+.578,p+.053,.681,s+1.109,raw);
    rod(v(u-.509,.491,s+.893),v(u+.49,.491,s+.893),.129,zinc,9);
    for(let n=0;n<3;n++)B(u-.344,.341,s+.593+n*.034,u+.192,.667,s+.622+n*.034,cream);
    roundel(u+.566,.372,s+.817,.189,burnt,11);
    roundel(u+.566,.362,s+.817,.087,slate,8);
  }else{
    const q=[2,5,9,16,21].includes(i)?.34:.62;
    const z=s+(i===5||i===16?.649:.342);
    B(a+.051,.392,z,b-.077,.448,z+.045,iron);
    panel(a+.06,a+w*q,.436,z+.047,t,j===2?sage:cream);
    panel(a+w*q,b-.082,.436,z+.047,t,j===1?burnt:raw);
    for(const x of [a+.184,b-.241])B(x-.014,.369,z,x+.019,.466,t,oak);
  }
}
// Group the upper windows in studio suites instead of repeating the same
// computer behind every other pane. Keep the original factory sash.
export function studio401(a,b,s,t,i,j){
  const span=b-a,h=t-s;
  studioTools(a,b,s,t,i,j);
  const plan=[
    [2,2,2,0,0,3,3,1,1,1,0,0,0,2,2,3,1,1,0,0,3,3,3,2,2],
    [1,1,3,3,2,0,0,2,2,0,0,1,1,1,2,2,0,0,3,3,0,1,1,1,0],
    [0,0,1,1,1,2,2,2,0,3,3,2,2,1,1,0,0,0,2,2,3,0,0,1,1],
  ][j][i]??0;
  // Maintain the continuous masonry rhythm while varying secondary
  // vents, canvas screens and the actual recess at the return windows.
  if((j===0&&[0,1,9,15,16,24].includes(i))||(j===1&&[4,11,20,21].includes(i))||(j===2&&[2,5,8,18,23].includes(i))){
    const u=i===4||i===8||i===15||i===16||i===20?a+span*.244:b-span*.247;
    B(u-.024,.128,s,u+.022,.204,t,j===1?oak:zinc);
    B(u-span*.218,.122,t-.813,u+span*.214,.208,t-.761,zinc);
    if(i===1||i===11||i===18||i===23){
      B(u-.287,.241,s,u+.277,.539,s+.439,iron);
      for(let n=0;n<5;n++)panel(u-.242,u+.243,.227,s+.074+n*.065,s+.109+n*.065,zinc);
    }
  }
  if(plan===3){
    panel(a+.033,b-.037,.659,s+.187,t,raw);
    B(a+.027,.611,s+.168,b-.036,.684,s+.211,iron);
  }else if(plan===2){
    const p=a+span*.32,u=a+span*.78;
    B(p-.187,.781,s,u+.132,1.17,s+.186,oak);
    B(p,.964,s+.171,u,1.073,s+h*.72,ink);
    panel(p+.071,u-.068,.951,s+.235,s+h*.72-.061,i===14?sage:cream);
    panel(p+.139,p+span*.253,.942,s+.362,s+h*.61,i===5?burnt:raw);
  }else if(plan===1){
    const d=i===1||i===7||i===18?.492:.817;
    panel(a+.041,b-.042,.411,t-d,t,cream);
    B(a+.037,.379,t-d-.025,b-.038,.477,t-d+.012,zinc);
    B(a+.104,1.341,s,b-.072,1.796,s+.32,slate);
    if(j===0||i===3||i===13){
      const p=i===7||i===13?a+span*.369:a+span*.605;
      B(p-.156,.813,s,p+.146,1.832,t,j===0?raw:burnt);
      B(a+.114,.792,s+.321,p-.15,1.407,s+.394,oak);
      for(const [n,m] of [sage,cream,ink].entries()){
        const u=a+.262+n*.137;
        B(u,.904,s+.391,u+.113,1.211,s+.769-n*.039,m);
      }
    }
  }else{
    B(a+.018,1.033,s,a+span*.174,1.838,t,sage);
    panel(a+span*.31,b-.067,1.754,s+.328,t-.192,ink);
    if(j===0||i===17||i===22){
      const p=a+span*.561;
      B(p-.391,.971,s,p+.427,1.514,s+.786,j===0?raw:ink);
      for(let n=0;n<4;n++)panel(p-.367,p+.401,.964,s+.086+n*.169,s+.202+n*.169,sage);
    }
  }
  if(plan!==3)B(a+.216,.968,t-.156,b-.242,1.104,t,daylight);
}
