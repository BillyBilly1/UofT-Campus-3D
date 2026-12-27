// Paving elevations continue the College deck in yorkville/avenue,
// Grenville in park-east/grenville and the Bay curb in bay-east/grosvenor.
import {
  B, M, group, v, rod, plate, segment, aluminium, metal,
  light, ash, zinc, charcoal, lamp, ring,
} from '../../park-east/common.js';
const concrete = new M(0xb4ac9f,.0214), sawcut = new M(0x888379,.0214),
  road = new M(0x656366,.0222), stripe = new M(0xebe4d7,.0214),
  green = new M(0x5b7f65,.0222),
  verge = new M(0x697349,.0217), stone = new M(0xb7aa97,.0216);
function line(a,b,z,w,m) {
  const f=segment(a,b);
  f.ledge(0,f.width,z-.024,z,-w/2,w/2,m);
}
function rim(p,z,w,m) {
  for(let i=1;i<p.length;i++) line(p[i-1],p[i],z,w,m);
}
function grate(x,y,z) {
  B(x-.32,y-.25,z,x+.32,y+.25,z+.012,charcoal);
  for(let i=0;i<8;i++) B(x-.28+i*.075,y-.23,z+.011,x-.25+i*.075,y+.23,z+.018,zinc);
}
// Bike rings set back from the bank doors. The seats are left vacant.
function hitch(x,y) {
  rod(v(x,y,.149),v(x,y,1.14),.045,metal,8);
  rod(v(x,y,1.14),v(x,y,1.23),.052,zinc,8,.029);
  ring(v(x,y,.696),v(0,1),v(0,0,1),.266,.031,aluminium,14);
  for(const z of [.427,.956]) rod(v(x-.062,y,z),v(x+.063,y,z),.042,zinc,7);
}
function bayCorner() {
  plate([[1283,-325.45],[1283,-319.93],[1329.43,-319.93],[1331.8,-321.43],
    [1332.58,-325.82],[1332.41,-384.94],[1330.26,-387.46],[1326.56,-388.24],
    [1286.13,-388.24],[1286.22,-382.99],[1288.5,-382.98],[1291,-326]],.169,concrete);
  // Avoid the centre of the loading access and carry the paving seam
  // under the actual threshold at the bend of College.
  for(let i=0;i<25;i++) {
    const y=-324.48-i*2.45;
    const x=1324.7+(y+325)*.034;
    line([x,y],[1332.45,y],.174,.019,sawcut);
  }
  for(const x of [1326.15,1329.55,1331.73])
    line([x,-382.89],[x,-321.59],.174,.02,sawcut);
  for(let i=0;i<16;i++) {
    const x=1289.28+i*2.46;
    const y=-383.7-(x-1288.56)*.105;
    if(y>-384.78) line([x,-384.78],[x,y],.174,.018,sawcut);
    line([x,-325.25],[x,-320.02],.175,.022,sawcut);
  }
  line([1288.29,-322.14],[1331.41,-322.14],.175,.024,sawcut);
  rim([[1289.13,-319.94],[1329.06,-319.94],[1331.27,-321.02],[1332.24,-323.45],[1332.55,-326.17]],.206,.212,light);

  // White turn arrows along the west kerb of Bay.
  for(const y of [-372.48,-340.85]) {
    line([1334.69,y],[1334.69,y+3.02],.143,.132,stripe);
    for(const d of [-1,1]) line([1334.69,y],[1334.69+d*.56,y+1.2],.144,.119,stripe);
  }
  for(const y of [-376.2,-351.6,-341.44,-338.61,-332.56]) hitch(1331.39,y);
  for(const y of [-381.12,-357.73,-332.17]) grate(1332.98,y,.134);
  for(const y of [-375.36,-334.48]) {
    const x=1331.17;
    rod(v(x,y,.168),v(x,y,6.16),.073,metal,9,.046);
    rod(v(x,y,.17),v(x,y,.73),.14,charcoal,10,.091);
    rod(v(x,y,5.76),v(x+1.69,y,6.17),.046,metal,7);
    B(x+1.21,y-.16,6.02,x+2.03,y+.16,6.167,metal);
    B(x+1.25,y-.13,5.998,x+2,y+.13,6.028,lamp);
  }
  // Parking aisles align with the two doors in the jogged west wall.
  B(1270.86,-383.18,.036,1289.04,-325.44,.146,road);
  B(1215.99,-360.45,.035,1288.69,-352.79,.146,road);
  for(let i=0;i<=8;i++){
    const y=-382.17+i*2.72;
    line([1271.53,y],[1276.67,y],.154,.084,stripe);
    line([1282.69,y],[1287.91,y],.154,.084,stripe);
    if(i<8)B(1271.94,y+.37,.145,1272.12,y+2.36,.296,ash);
  }
  for (const y of [-329.05,-351.02,-372.16]) grate(1288.06,y,.146);
  for (const x of [1229.17,1260.54,1277.41]) grate(x,-355.94,.146);
  B(1212.93,-385.06,.05,1271.15,-359.95,.173,concrete);
  B(1213.09,-355.56,.05,1246.34,-320.53,.161,concrete);
  B(1283.03,-325.51,.043,1298.02,-320.52,.158,concrete);
  B(1271.31,-385.16,.076,1288.56,-382.92,.171,concrete);
  // Cast concrete planters match the two short walls either side of the
  // round entrance at 80 College.
  for (const [x,y,u,w] of [[1216.22,-374.81,1219.88,-373.63],[1223.54,-380.83,1224.78,-378.26]]) {
    B(x,y,.171,u,w,.811,new M(0xa35c43,.0215));
    B(x-.035,y-.035,.81,u+.035,w+.035,.878,stone);
    B(x+.16,y+.16,.878,u-.16,w-.16,.95,verge);
  }
}
function stowe() {
  // Dr Emily Stowe Way divides at a triangular island. The westbound
  // carriageway bends past the lane on the north side of 88 College.
  const west=[[1196.82,-385.52],[1196.82,-343.1],[1196.07,-337.02],
    [1191.97,-333.11],[1179.63,-326.27],[1174.52,-324.91],[1161.6,-324.91]];
  const island=[[1185.13,-321.08],[1197.71,-321.08],[1199.82,-323.41],
    [1200.86,-333.48],[1199.38,-334.22],[1183.55,-324.17],[1183.21,-322.66]];
  B(1161.18,-378.64,.026,1198.41,-320.49,.136,verge);
  B(1150.14,-381,.016,1171.26,-321.27,.143,road);
  B(1161.38,-330.72,.133,1180.66,-322.91,.161,concrete);
  B(1171.17,-348.52,.138,1174.16,-330.71,.158,concrete);
  B(1194.72,-385.15,.114,1196.84,-341.94,.19,concrete);
  plate([...west,[1161.6,-319.94],[1209.78,-319.94],[1209.78,-385.52] ],.184,road);
  plate(island,.212,concrete);
  rim([...island,island[0]],.242,.2,stone);
  rim(west,.214,.174,stone);
  for(let i=0;i<6;i++) {
    const x=1182.94+i*2.35;
    line([x,-320.21],[x+1.5,-318.47],.193,.39,stripe);
  }
  for(let k=0;k<8;k++) {
    const y=-379.63+6.21*k;
    line([1200.84,y],[1200.84,y+2.99],.195,.102,stripe);
  }
  for(const x of [1201.44,1208.41]){
    line([x,-370.49],[x,-368.19],.194,.125,stripe);
    line([x-.34,-369.61],[x,-370.49],.194,.104,stripe);
    line([x+.34,-369.61],[x,-370.49],.194,.104,stripe);
  }
  B(1196.85,-382.61,.177,1203.08,-382.16,.193,stripe);
  B(1203.37,-384.94,.18,1209.69,-384.63,.194,stripe);
  B(1171.86,-388.42,.184,1194.01,-387.29,.191,green);
  B(1214.48,-388.19,.183,1260.68,-387.12,.189,green);
  // Westbound cycle crossing and outlines along the north branch. The
  // old rectangular curb for Elizabeth continues beneath this one.
  B(1196.833,-381.876,.183,1209.775,-379.817,.192,new M(0x509b62,.0222));
  const hub=(x,y)=>ring(v(x,y,.203),v(1,0),v(0,1),.299,.036,stripe,14);
  for(const x of [1198.587,1199.669])hub(x,-380.514);
  for(const [a,b] of [
    [[1198.587,-380.514],[1198.792,-381.212]],
    [[1198.72,-380.964],[1199.402,-380.964]],
    [[1199.402,-380.964],[1199.669,-380.514]],
    [[1199.669,-380.514],[1199.124,-380.514]],
    [[1199.124,-380.514],[1198.72,-380.964]],
    [[1199.124,-380.514],[1199.413,-381.176]],
    [[1199.27,-381.176],[1199.575,-381.176]],
  ])line(a,b,.207,.046,stripe);
  for(const x of [1197.92,1199.949]) {
    line([x,-376.354],[x,-373.686],.198,.126,stripe);
    line([x,-372.619],[x,-369.952],.198,.126,stripe);
  }
  // Unoccupied bike-share docks along the north curb.
  for(const x of [1194.74,1196.18]) {
    rod(v(x,-324.74,.211),v(x,-324.74,1.02),.085,metal,9);
    rod(v(x,-324.74,.9),v(x,-324.74,.98),.091,stripe,9);
  }
  B(1172.19,-328.43,.16,1180.81,-327.7,.24,charcoal);
  for(let i=0;i<12;i++) {
    const x=1172.43+.735*i;
    B(x,-328.31,.22,x+.212,-327.8,.72,metal);
    B(x-.038,-328.35,.69,x+.26,-327.77,.81,zinc);
    B(x+.02,-328.361,.709,x+.189,-328.35,.78,green);
  }
  for(const y of [-378.66,-359.13,-345.38]) grate(1197.27,y,.186);
}
export function collegeGround() {
  group('College at Bay / west loading lane, sidewalk returns and Dr Emily Stowe Way');
  bayCorner();
  stowe();
}
