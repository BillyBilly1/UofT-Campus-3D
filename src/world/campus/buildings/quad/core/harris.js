// 123 St George / T. M. Harris House. The southwest projection is a
// glazed, single-storey sunroom. Only the street-facing bay has an oriel.
// Window groups use the university's west elevation photo and the court
// view on p.49 of the 117 St George report.
import { B, M, group, rod, v, tri, quad, segment, shift, plate, letters, reveal, emitter } from '../../park-east/common.js';
import { housesPlace, Hosta, Clipped } from '../../../landscape/house-flora.js';
import { harris as entry } from '../../../../../simulation/campus/quad-core.js';
import { cut, warm, shadow, brick, darkBrick, ivory, walnut, teak, iron, zinc, lead, sides, cutWall,
  doubleHung, sill, lintel, pipe, rake, stack, roofFace, windowUnit, scales, archivolt, flight, stGeorgeFence, rock } from './joinery.js';
const shakes=[0x723624,0xaa4f35,0x9e462e].map(c=>new M(c,.0218));
const tile=new M(0x96442e,.0228), edge=new M(0xbc6951,.0212), coping=new M(0xddd1b5,.0212),
  quarry=new M(0x665451,.0227),crest=new M(0x192a41,.41),board=new M(0xd0d2d1,.31),
  ac=new M(0xb6aea1,.35),level=entry.grade+entry.step*entry.count;
const f=segment([479.06,543.27],[479.06,557.04]);
function plinth(g,top=1.203){
  g.panel(0,g.width,.084,top,0,quarry);
  for(let j=0;j<4;j++){
    const h=.121+(top-.121)*j/4;
    for(let x=j%2?-.4:0;x<g.width-.011;x+=.791){
      g.ledge(Math.max(.005,x),Math.min(x+.78,g.width-.005),h,h+(top-.121)/4-.013,0,.058-(j%2)*.017,quarry);
    }
  }
  g.ledge(-.026,g.width+.026,top-.111,top,-.033,.091,shadow);
}
function gardenRoom() {
  const p=[[479.06,544.007],[479.201,543.264],[478.901,542.31],[479.032,541.146],
    [479.589,540.172],[480.65,539.471],[481.857,539.331],[483.103,539.787],[483.676,540.332],[484.157,541.287],[484.082,543.983]];
  // The survey traces these angles anticlockwise. Reverse for the windows.
  const centre=v(481.609,542.039,4.798);
  for(let j=0;j<p.length-2;j++) {
    const g=segment(p[j+1],p[j]),w=g.width;
    plinth(g,1.449);
    doubleHung(g,[.017,w-.017,1.449,3.566],ivory,1,.483,.973);
    for(const h of [1.787,2.151,2.875,3.234])g.ledge(.029,w-.029,h,h+.021,-.179,-.124,ivory);
    g.ledge(w*.5-.013,w*.5+.013,1.489,3.56,-.161,-.128,ivory);
    g.ledge(-.052,.053,1.438,3.666,-.163,.109,teak);
    for(const z of [1.471,3.398,3.467]) g.ledge(-.078,.079,z,z+.081,-.181,.149,walnut);
    for(const [z,h,d] of [[3.539,3.637,.208],[3.638,3.757,.357],[3.758,3.808,.424]])g.ledge(-.109,w+.112,z,h,-.109,d,ivory);
    const roofpoint=i=>centre.add(v(...p[i],3.819).sub(centre).scale(1.156));
    const a=roofpoint(j),b=roofpoint(j+1);
    roofFace(a,b,centre,centre,tile,.214);
    for(let k=0;k<7;k++){
      const line=a.add(b.sub(a).scale(k/7));
      rod(line,centre,.042,edge,5,.014);
    }
  }
  plate(p,1.447,walnut);plate(p,3.582,ivory,true);
  rod(v(481.609,542.039,4.747),v(481.609,542.039,5.019),.108,walnut,8,.148);
  rod(v(481.609,542.039,5.019),v(481.609,542.039,5.392),.133,edge,9,.018);
}
function openPorch() {
  const c=entry.centre-543.27,a=c-entry.half,b=c+entry.half;
  const spring=2.406;
  archivolt(f,c,spring,entry.half,1.163,.352,4.216,1.748,brick,warm,.187,23);
  for(const s of sides){
    const x=c+entry.half*s,r=x+.36*s;
    f.ledge(Math.min(x,r),Math.max(x,r),.29,spring,-1.773,.152,warm);
    for(let k=0;k<7;k++){
      const h=.526+.273*k;
      f.ledge(Math.min(x,r)-.025,Math.max(x,r)+.025,h,h+.26,-.115,.193,cut);
    }
    f.ledge(Math.min(x,r)-.055,Math.max(x,r)+.055,spring-.144,spring,-.136,.261,warm);
    for(let j=0;j<5;j++){
      const m=x+s*(j+.51)*.071;
      rod(f.at(m,spring-.135,.265),f.at(m+s*.037,spring-.037,.291),.022,cut,7,.048);
    }
  }
  f.ledge(c-.121,c+.121,3.474,3.979,.125,.266,warm);
  f.ledge(c-.073,c+.073,3.541,3.93,.214,.32,cut);
  const g=shift(f,-1.745);
  cutWall(g,a,b,level,3.736,[[a,c-.644,level+.47,3.026],[c-.553,c+.553,level+.47,3.026],[c+.644,b,level+.47,3.026]],walnut);
  // Set the glazed oak door and sidelights behind the arch. Build the
  // panels around the glass instead of mounting glass on an opaque door.
  const inner=shift(g,.071);
  for(const [s,t] of [[a,c-.644],[c-.553,c+.553],[c+.644,b]]){
    reveal(inner,s,t,level+.471,3.025,{plane:-.028,depth:1.792,frame:teak,transom:.764,blind:false,tint:0x473a2e});
    inner.ledge(s,t,level,level+.468,-.116,.043,teak);
    inner.ledge(s+.051,t-.051,level+.068,level+.417,.017,.078,walnut);
  }
  inner.ledge(c-.541,c-.466,level+.821,level+1.215,0,.116,iron);
  inner.ledge(a,b,3.023,3.164,-.142,.089,teak);
  g.ledge(c-.178,c+.178,3.306,3.382,0,.148,new M(0xffe1a8,1.43));
  emitter(g.at(c,3.228,.314),4.615,36.12,0xffd69c);
  flight(entry,warm,cut);
}
function frontBay(){
  const ring=[[479.06,547.01],[478.471,548.127],[478.412,552.025],[479.06,553.039]];
  for(let j=0;j<3;j++){
    const g=segment(ring[j],ring[j+1]),r=g.width;
    const l=j===1?.869:.157;
    const sash=[l,r-l,1.419,3.633];
    plinth(g);
    cutWall(g,0,r,1.203,4.259,[sash],brick);
    doubleHung(g,sash,ivory,1,.684);
    lintel(g,l,r-l,3.633,warm,.127);
    sill(g,l,r-l,1.419,cut,.171);
    g.ledge(l-.145,r-l+.145,2.891,3.041,-.025,.086,warm);
    g.ledge(-.013,r+.013,3.694,4.171,-.051,.031,warm);
    if(j!==1)windowUnit(g,r/2,3.087,Math.min(r-.142,.776),.474);
  }
  plate(ring,1.31,shadow);
}
function oriels(g){
  // The middle upper sash follows the splays below. Over the porch the
  // centre light projects further than either of the two side lights.
  for(const [p,depths] of [[[4.941,5.823,7.304,8.166],[0,.31,.31,0]],
    [[10.142,10.746,11.005,11.71,11.944,12.556],[0,0,.266,.266,0,0]]]){
    const points=p.map((u,i)=>{const q=g.at(u,0,depths[i]);return [q.x,q.y];});
    for(let i=0;i<p.length-1;i++){
      const a=segment(points[i],points[i+1]);
      doubleHung(a,[0,a.width,5.19,7.24],ivory,1,.616,1.21);
      sill(a,0,a.width,5.19,ivory,.114);
      a.ledge(-.032,a.width+.032,7.221,7.311,-.054,.126,ivory);
      a.ledge(-.038,.04,5.138,7.268,-.141,.061,ivory);
      if(p[0]<6 && i===0)windowUnit(a,a.width/2,6.715,.721,.48);
      if(i>0)a.ledge(-.092,.084,4.917,5.128,-.254,.048,ivory);
    }
    plate(points,5.12,ivory,true);plate(points,7.271,ivory);
  }
}
function west(){
  const c=entry.centre-543.27;
  const south=segment([479.06,543.27],[479.06,547.01]),q=[.774,2.549,1.415,3.622];
  plinth(south);cutWall(south,0,south.width,1.203,4.227,[q],brick);
  doubleHung(south,q,ivory,2,.682);lintel(south,q[0],q[1],q[3]);sill(south,q[0],q[1],q[2]);
  pipe(f,.386,.449,7.211,.191,ivory);
  f.ledge(q[0]-.083,q[1]+.083,2.878,2.998,-.098,.065,warm);
  f.ledge(1.14,2.246,.223,.979,.029,.404,ac);
  rod(f.at(1.581,.619,.413),f.at(1.581,.619,.466),.308,iron,16);
  for(let j=-6;j<=6;j++) {
    const d=Math.sqrt(.293**2-(j*.043)**2);
    f.ledge(1.58-d,1.58+d,.615+j*.043,.628+j*.043,.464,.478,zinc);
  }
  const a=c-entry.half,b=c+entry.half;
  for(const [l,r] of [[9.769,a],[b,f.width]]) {
    if(r>l){rock(f,l,r,.141,1.205);f.panel(l,r,1.205,4.257,0,brick);}
  }
  frontBay();openPorch();
  const small=[1.028,2.445,5.202,7.14];
  cutWall(f,0,3.316,4.174,7.534,[small],brick);doubleHung(f,small,ivory);
  sill(f,small[0],small[1],small[2]);lintel(f,small[0],small[1],small[3]);
  const g=shift(f,.694),openings=[[4.941,8.166,5.19,7.24],[10.142,12.556,5.19,7.24]];
  scales(g,3.301,f.width,4.196,7.761,7.761,openings,shakes);
  const cheek=segment([479.06,546.571],[478.366,546.571]);
  scales(cheek,0,.694,4.196,7.761,7.761,[],shakes);
  oriels(g);
  f.ledge(3.286,f.width,4.153,4.214,-.034,.692,walnut);
  for(const x of [3.486,9.423,13.541]){
    for(let j=0;j<7;j++)f.ledge(x-.069,x+.069,3.92+j*.038,3.967+j*.038,.036,.167+j*.072,walnut);
  }
  const arch=[[5.806,6.479,9.033,9.746],[6.589,7.274,9.033,9.746]];
  scales(g,3.221,9.865,7.75,7.961,11.864,arch.map(([a,b,z,t])=>[a,b,z,t+.371]),shakes);
  for(const [a,b,z,t] of arch){
    doubleHung(g,[a,b,z,t+.362],ivory,1,.574,.904);
    const x=(a+b)/2;
    archivolt(g,x,t,(b-a)/2,.351,.119,t+.373,.179,shakes[1],ivory,.119,13);
    for(let i=0;i<5;i++){
      const angle=Math.PI*(i+1)/6;
      rod(g.at(x,t,-.119),g.at(x+.333*Math.cos(angle),t+.338*Math.sin(angle),-.119),.013,ivory,4);
    }
  }
  sill(g,5.766,7.31,9.026,ivory);
  windowUnit(g,6.141,9.078,.566,.362,.264);
  rake(g,2.893,10.213,7.663,11.996,.41,8.304,tile,ivory);
  for(const x of [2.893,10.213]){
    for(const z of [0,.09,.176])rod(g.at(x,7.647-z,.411),g.at(6.553,11.977-z,.411),.063,ivory,6);
  }
  for(const [l,r,d] of [[-.155,3.892,.438],[9.164,13.953,1.176]]){
    for(const [z,h,k] of [[7.497,7.714,.02],[7.711,7.781,.12],[7.779,7.862,.18]]) f.ledge(l,r,z,h,-.214,d+k,ivory);
    for(let x=l+.102;x<r;x+=.452)f.ledge(x-.043,x+.043,7.309,7.581,.039,d,ivory);
  }
}
function wings() {
  // Rear utility wing, north trim and the short south wall behind the
  // tiled sunroom. The east half of the side passage stops at the court.
  const ring=[[479.06,557.04],[492.43,557.25],[492.45,556.51],[498.01,556.64],[498.17,549.91],
    [493.48,549.8],[493.61,544.27],[494.18,544.28],[494.25,541.53],[484.15,541.28],[484.09,543.27],[479.06,543.27]];
  const openings=[
    [[2.41,3.52,1.703,3.846],[5.469,7.231,1.48,3.486],[9.565,10.613,1.64,3.584],[11.28,12.32,1.64,3.584],
      [1.483,2.624,5.145,7.037],[3.345,4.492,5.145,7.037],[7.021,8.238,4.782,6.762],[10.056,11.589,5.13,7.007]],
    [],[[1.054,2.22,1.602,3.61],[3.196,4.506,1.602,3.61],[1.057,2.22,5.041,6.717],[3.192,4.501,5.041,6.717]],
    [[.781,2.069,.308,3.148],[3.787,5.444,1.377,3.32],[2.102,3.308,4.832,6.709],[4.399,5.619,4.832,6.709]],
    [[1.052,2.077,1.601,3.44],[2.789,3.911,1.601,3.44],[1.055,2.072,4.734,6.693]],
    [[1.92,3.15,2.883,5.792]],[],[[.809,2.004,1.681,3.639],[.806,2.001,5.14,7.001]],
    [[1.717,3.113,1.465,3.547],[4.317,5.675,.266,3.276],[7.832,9.169,1.451,3.616],
      [1.678,3.007,4.928,6.951],[4.667,5.736,4.928,6.951],[7.584,9.009,5.081,6.965]],
    [],[[1.233,2.481,5.023,6.978],[3.052,4.304,5.023,6.978]]
  ];
  for(let j=0;j<ring.length-1;j++){
    const g=segment(ring[j],ring[j+1]),w=g.width,lights=openings[j],low=j>=2&&j<=4;
    const top=low?7.197:7.729;
    if(j===0) {
      cutWall(g,0,w,.108,4.24,lights,brick);plinth(g);
      const s=shift(g,.071);
      scales(s,0,5.913,4.239,top,top,lights,shakes);
      cutWall(g,5.913,w,4.239,top,lights,brick);
      // Shallow return over the projecting porch.
      g.ledge(-.697,0,4.214,7.749,-.076,.071,shakes[1]);
    }else {
      cutWall(g,0,w,.092,top,lights,j===3||j===4?darkBrick:brick);
      if(!lights.some(q=>q[2]<1.3))plinth(g);
      else for(const [u,t] of [[0,lights.find(q=>q[2]<1.3)[0]],[lights.find(q=>q[2]<1.3)[1],w]]){
        g.ledge(u,t,.112,1.123,-.03,.049,quarry);
        g.ledge(u,t,1.123,1.201,-.03,.107,warm);
      }
    }
    for(const q of lights){
      const [a,b,z,t]=q,front=j===0&&z>4&&a<5.913?shift(g,.071):g;
      if(z<1) {
        reveal(g,a,b,z,t,{plane:-.249,depth:1.667,frame:teak,blind:false,transom:.751});
        g.ledge(a,b,z,z+.843,-.261,-.127,walnut);
        g.ledge(a+.067,b-.067,z+.092,z+.747,-.135,-.097,teak);
        g.ledge(a-.18,b+.18,t+.177,t+.297,-.085,.749,lead);
        g.ledge(a-.071,b+.071,.096,z,-.293,.458,cut);
      }else{
        doubleHung(front,q,ivory,b-a>1.52?2:1,.601,1.275,j===0&&a===5.469);
        sill(front,a,b,z,warm);lintel(front,a,b,t);
        if(j===8||j===3)for(const h of [.24,.823])front.ledge(a,b,z+(t-z)*h,z+(t-z)*h+.023,-.14,-.123,ivory);
      }
    }
    if(w>3.81 && j!==10)pipe(g,.379,.534,top-.428,.156,ivory);
    for(const [k,u,d] of [[-.235,-.121,.211],[-.121,-.071,.282],[-.07,.033,.361]])g.ledge(-.133,w+.132,top+k,top+u,-.126,d,ivory);
    for(let x=.213;x<w-.113;x+=.417)g.ledge(x-.05,x+.05,top-.365,top-.195,.006,.221,ivory);
  }
  // Low addition and two returning pitches. Shallow flat centre with
  // curb, louvred lantern, paired vent stacks and separate scuppers.
  const a=v(478.179,543.009,7.782), b=v(477.829,557.365,7.782),c=v(493.183,557.606,7.782),d=v(494.562,540.983,7.782);
  const e=v(484.369,549.946,11.209),g=v(484.358,553.611,11.209),u=v(490.678,553.659,11.209),t=v(490.779,549.972,11.209);
  roofFace(a,b,g,e,tile,.176);roofFace(b,c,u,g,tile,.176);
  roofFace(c,d,t,u,tile,.176);
  const corner=v(483.811,541.033,7.782),valley=v(483.779,543.024,7.782);
  roofFace(d,corner,e,t,tile,.167);roofFace(valley,a,e,e,tile,.181);
  tri(valley,corner,e,tile);
  tri(e,corner,valley,walnut);
  for(const [p,q] of [[a,e],[b,g],[c,u],[d,t],[corner,e],[valley,e]]){
    rod(p,q,.094,edge,9);
    const n=Math.ceil(q.sub(p).len()/.345);
    for(let j=0;j<n;j++)rod(p.add(q.sub(p).scale(j/n)),p.add(q.sub(p).scale((j+.183)/n)),.105,edge,7);
  }
  for (const y of [540.983,543.009]) {
    const x=y<542?483.811:478.179,u=y<542?494.562:483.779;
    B(x,y,7.593,u,y+.262,7.792,ivory);
    B(x,y-.025,7.729,u,y+.037,7.833,lead);
  }
  for(const [p,q] of [[a,b],[b,c],[c,d],[d,corner],[corner,valley],[valley,a]]){
    rod(p,q,.056,zinc,7);
  }
  const flashing=new M(0xbab1a4,.0214);
  B(484.348,549.927,11.119,490.79,553.68,11.265,flashing);
  for(const x of [485.103,489.758]){
    rod(v(x,551.882,11.24),v(x,551.882,11.776),.176,zinc,11);
    rod(v(x,551.882,11.764),v(x,551.882,11.931),.267,lead,11,.072);
  }
  B(486.472,550.113,11.253,487.645,551.164,11.572,lead);
  for(let i=0;i<8;i++)B(486.498,550.174+i*.12,11.573,487.638,550.25+i*.12,11.618,zinc);
  const a0=v(491.39,549.499,7.233), b0=v(491.39,556.973,7.233),d0=v(498.51,549.499,7.233),
    c0=v(498.51,556.973,7.233),e0=v(492.239,553.381,9.351),g0=v(495.53,553.381,9.351);
  roofFace(a0,d0,g0,e0,tile,.177);roofFace(b0,c0,g0,e0,tile,.177);
  roofFace(c0,d0,g0,g0,tile,.176);
  for(const p of [c0,d0])rod(p,g0,.107,edge,7);
  rod(e0,g0,.097,edge,7);
  const s=segment([492.846,541.259],[484.152,541.259]);
  s.wedge(1.939,7.046,7.613,10.237,0,brick);
  rake(s,1.673,7.312,7.492,10.41,.352,8.789,tile,ivory);
  for(let i=0;i<9;i++)s.ledge(3.988,4.994,8.178+i*.134,8.268+i*.134,.013,.108,walnut);
  stack(485.282,555.133,.707,.969,8.338,11.954,brick);
  stack(489.472,546.41,.943,.61,8.023,11.737,brick);
  // triangular attic cheeks close the valleys over the projection
  for(const y of [546.484,553.105]){
    const p=v(478.36,y,7.51),q=v(486.609,y,7.51),r=v(486.609,y,11.18);
    if(y>550)tri(p,r,q,tile);else tri(p,q,r,tile);
  }
}
function sign(){
  const g=segment([473.343,550.991],[473.343,552.806]);
  for(const x of [0,g.width])g.ledge(x-.041,x+.041,.13,2.513,-.06,.039,iron);
  g.ledge(.034,g.width-.034,.79,2.326,-.057,.026,board);
  for(const h of [.772,1.087,1.931,2.334])g.ledge(-.037,g.width+.037,h,h+.048,-.081,.044,zinc);
  letters(g,'TORONTO',.844,2.062,.932,.133,.038,crest);
  letters(g,'UNIVERSITY OF',.848,2.236,.675,.044,.038,crest);
  letters(g,'TRANSITIONAL YEAR',.895,1.716,1.324,.073,.038,crest);
  letters(g,'PROGRAMME',.895,1.566,.743,.071,.038,crest);
  letters(g,'WOODSWORTH COLLEGE',.895,1.421,1.411,.07,.038,crest);
  letters(g,'ANNEX',.895,1.283,.459,.071,.038,crest);
  letters(g,'123 ST GEORGE',.895,.884,1.198,.084,.038,crest);
  stGeorgeFence(540.072,552.778,471.568,.912,[540.083,544.209,548.48,552.783],true);
  for(const y of [541.221,541.946,542.693,543.442,544.203,544.858,545.239])housesPlace(Hosta,v(477.835,y,.161),.318,1.29,1.17);
  for(const y of [547.292,548.076,548.875,549.675,550.48,551.279,552.073])housesPlace(Clipped,v(477.358,y,.171),.112,1.119,1.169);
}
export function harrisHouse(){
  group('Transitional Year Programme / Harris House and glazed garden room');
  gardenRoom();west();wings();sign();
}
