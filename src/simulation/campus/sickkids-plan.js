// SickKids. City of Toronto 3D Massing, Open Government Licence – Toronto.
// Snap party walls to the OSM building:part rings in axis-medical/survey.
// Clockwise, in Campus metres. Corners shared with other wings are intentional.
const onY = ([x,y],[u,t],b) => [x+(b-y)*(u-x)/(t-y),b];
const onX = ([x,y],[u,t],a) => [a,y+(a-x)*(t-y)/(u-x)];
const north = x => onX([1186.61,-720.67],[1183.37,-720.66],x);
const west = y => onY([1183.34,-719.23],[1183.75,-738.9],y);
const south = y => onY([1183.84,-743.14],[1184.24,-762.81],y);
const notch = x => onX([1184.23,-762.04],[1187.61,-762],x);
const court = x => onX([1052.86,-767.16],[1098.46,-766.34],x);
export const sickKidsRings = [
  // 142322 and 142323, Elizabeth entrance stair returns flanking the atrium.
  [[1186.3,-723],north(1186.3),[1186.61,-720.67],[1186.9,-721],[1187,-730.2],west(-730.2),west(-723)],
  [[1187.1,-760.9],south(-760.9),south(-753.6),[1187.4,-753.6],notch(1187.49),notch(1187.04)],
  // 142324, west U wrapping w8022 on Gerrard. The western leg meets w8017.
  [[1146.6,-687.2],onX([1144.51,-702.92],[1152.74,-702.73],1146.88),[1144.51,-702.92],
    [1144.22,-689.16],[1132.74,-689.36],[1132.93,-704.8],onX([1112.5,-705.12],[1132.93,-704.8],1130.47),
    onY([1130.11,-686.22],[1130.47,-704.84],-687.5),[1133.3,-687.3]],
  // 142325, splayed stair in the narrow inner courtyard behind m2388.
  [court(1068.9),[1068.9,-766],[1072.3,-760.9],[1073.4,-760.9],[1074,-761.1],[1075.4,-762.3],
    onY([1075.49,-765.65],[1075.43,-761.93],-762.42),[1075.49,-765.65],[1075.8,-765.6471],court(1075.8)],
  // 142326 and 142328, two independent returns on the east Gerrard bay.
  [onY([1183.92,-688.37],[1184.07,-704.01],-690.8),[1186.3,-690.8],
    onX([1184.07,-704.01],[1186.63,-704.09],1186.49),[1184.07,-704.01]],
  [onX([1172.39,-688.51],[1183.92,-688.37],1180.16),[1172.39,-688.51],[1172.46,-702.56],
    onX([1166.56,-702.64],[1172.46,-702.56],1170.28),[1170,-686.8],[1172.9,-686.7],[1180.1,-686.6]],
  // 142389, Elm plant wing between the landing deck and w8014/w8029.
  [onY([1098.46,-766.34],[1098.99,-798.23],-797.4),onY([1098.46,-766.34],[1098.99,-798.23],-767.2),
    onY([1109.4,-779.01],[1109.08,-765.34],-767),[1109.4,-779.01],[1109.47,-796.45],[1109.47,-797.1]],
  // 142330. Nine-storey Elizabeth return, around the w8022 projection.
  // Shared vertices on the inner U eliminate the gap behind its two legs.
  [[1186.9,-721],[1186.61,-720.67],[1186.55,-717.58],[1202.27,-717.36],
    [1202.06,-705.86],[1186.64,-706],[1186.63,-704.09],[1204.8,-704.5],[1205.1,-720.7]],
];
