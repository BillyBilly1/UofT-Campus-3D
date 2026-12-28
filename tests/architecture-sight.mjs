import { readFileSync } from 'node:fs';
import { readPacket } from '../tools/read-packet.js';
import assert from 'node:assert/strict';
const data = JSON.parse(readFileSync('data/catalogue.js', 'utf8').split(' = ')[1].trim().slice(0, -1)).Campus;
// Test the delivered triangles, not the source opening lists. Static meshes
// include overlapping city layers and neighboring authored buildings.
// Tree instances, moving traffic, simulated navigation and shader
// transparency are outside the scope of this architectural section.
const baselines = [
  ...[1.7, 3.7, 8.2, 13.3].map((z) => ['Fleming south sash ' + z, 576.2, -305, z, 90, -7, 9.6749, 1.36]),
  ['Fleming north fanlight', 630, -261.44, 3.45, 180, -6, 8.0656, 2.24],
  ['Fleming south fanlight', 625, -267.8, 3.48, 180, -6, 2.898, 2.32],
  ['Mechanical west glazing', 659, -302.21, 2.42, 0, -7, 5.5046, 2.61],
  ['Thermodynamics north steel window', 702.13, -267, 3.46, -90, -7, 5.8511, 2.12],
  ['Fleming high central light', 630, -264.5, 11.52, 180, -7, 8.0712, 2.3],
  ['Fleming south door', 618, -284.34, 2.4, 180, -6, 7.961, 2.23],
  ['Fleming north door', 618, -243.27, 2.15, 180, -6, 7.961, 2.23],
  ['Mechanical west vestibule', 655, -308.49, 1.85, 0, -6, 10.1128, 4.93],
  ['Thermodynamics north arch', 695.41, -266, 2.1, 270, -6, 7.1611, 1.86],
  ['Myhal level 8 terrace', 534, -167.12, 36.44, 180, -7, 11.6029, 4.68],
  ['Myhal east upper', 539, -166.6, 23.13, 180, -7, 12.0406, 2.21],
  ['Myhal west upper', 479, -172.765, 22.4, 0, -7, 4.7157, 2.21],
  ['Myhal north corner', 484.92, -150, 1.35, 90, -6, 3.4548, 3.8],
  ['Bahen north slit', 370.8, -245.04, 16.18, 270, -7, 4.0223, 1.9],
  ['Bahen north reveal', 375.75, -245.04, 15.665, 270, -7, 4.7051, 1.9],
  ['Bahen courtyard screen', 364.55, -313, 18.649, 90, -7, 4.9616, 3.4],
  ['ROM Philosopher arcade', 801, 556.11, 11.259, 0, -7, 12.0748, 2.97],
  // A lowered olive roller covers the original ray. Check its exact
  // depth, then probe the room below and through the adjacent light.
  ['ROM south fifth band roller',859.317,455,26.742,90,-7,5.8927,0.176,[0.3,0.179]],
  ['ROM south fifth band below roller',859.317,455,26.513,90,-7,5.8927,2.76],
  ['ROM south fifth band adjacent light',859.817,455,26.742,90,-7,5.8983,2.76],
  // Between the skew openings in the two sides of the concrete shaft.
  ...[28.52, 30.274, 34.487].map(z => ['Fisher air slot ' + z, 426.887, 226.947, z, 119.806, 0, 0, 11]),
  ['Fisher display glazing', 444.4, 245, 1.8, 180, -6, 7.0305, 0.16],
  ['Fisher gallery', 442, 247.6, 20, 180, -7, 3.1039, 1.32],
  ['Edward Johnson entrance', 865.8, 403.8, 2.3, 180, -6, 7.3453, 5.41],
  ['Edward Johnson east', 865.8, 396.75, 2.27, 180, -6, 7.0694, 2.55],
  // #170, 994 s, and the view back towards Castle Memorial from the
  // court. The two upper recesses are bricked up. Check both insets,
  // the shade and the open part of the lower sash separately.
  ['Castle link masonry', 769.6, 614, 1.87, 270, 0.0227, 6.966],
  ['Castle porch door', 766.23, 604.887, 2.34, 0, 0.0218, 0.832],
  ['Castle north light', 769.12, 612, 3.79, -90, -6, 5.243, 1.6],
  ['Mazzoleni north pier', 781.1, 614, 8.54, -90, 0.0227, 5.51],
  ...[779.93,777.77].map(x => ['Mazzoleni blind arch ' + x, x, 614, 8.54, -90, 0.0231, 5.747]),
  ['Mazzoleni roller',781.32,614,1.721,-90,-6,5.77,0.34,[0.0214,0.35]],
  ['Mazzoleni under the roller',781.32,614,1.397,-90,-6,5.77,1.69],
  ['TELUS glass vestibule',730.71,603.25,1.95,180,-6,2.828,9.34],
  ['TELUS etched panel',730.71,605.94,1.83,180,-7,2.83,9.34],
  ['TELUS rehearsal room',730.346,607.216,9.1,180,-7,4.313,10.24],
  ...[614,598,581].map(y=>['TELUS through lane '+y,714.01,y,3.141,-90,0,0,17.9]),
  ['Koerner ravine gallery', 791, 560.26, 1.89, 180, -6, 5.5018, 7.16],
  ['Flavelle east sidelight', 886.1706, 350.4818, 1.85, 241.36, -7, 3.7291, 1.41],
  ['Brennan student services', 1189.65, 252.4, 4.12, 90, -6, 3.9406, 3.1],
  ['Flavelle garden light', 844, 346.5, 1.8, 0, -7, 8.844, 1.72],
  ['Gerstein stacks', 795.7, -94.3, 6.54, 270, -7, 15.4525, 0.71],
  ['Convocation door light', 607.6, -172.9, 3.03, 225, -6, 3.3558, 0.76],
  ['Convocation south apse', 590.997, -225, 6.3, 90, -7, 7.5699, 0.49],
  ['Convocation east apse', 632, -188.773, 6.3, 180, -7, 13.8999, 0.49],
  ['UC west passage to quad', 590, 35.079, 2.18, 0, 0, 0, 17.9],
  ['UC cloister', 605.48, 29.5, 1.82, 90, 0, 0, 17.9],
  ['UC Laidlaw arcade', 617, 66.7, 2.73, 0, 0, 0, 17.9],
  ['UC dormitory light', 606, 34.84, 7.4, 180, -7, 2.003, 0.83],
  ['UC museum north', 618.25, 96, 10, 270, -7, 8.652, 0.58],
  ['UC north court', 633, 60.17, 7, 90, -7, 5.2929, 0.76],
  ['UC arcade inner light', 633, 66.4, 2.4, 90, -7, 1.628, 0.65],
  ['UC south court', 621.5, 30, 9.72, 270, -7, 12.2921, 0.68],
  ['UC chapter window', 642, 30, 3, 270, -7, 6.0043, 0.68],
  // Formerly sealed by the gatehouse and two superimposed ground
  // footprints. Trace both the outer arch and the interior paving.
  ['Massey iron gate', 585, 271, 1.85, 180, 0, 0, 17.9],
  ['Massey passage to pools', 571.5, 271, 2.3, 180, 0, 0, 17.9],
  ['Massey court study', 555, 297, 2, 180, -7, 12.5159, 1.12],
  ['Wycliffe west round head', 721.9, 217, 3.8, -90, -7, 8.3199, 1.09],
  ['Munk reading gallery', 632, 294.85, 2, 0, -7, 8.6632, 2.05],
  ['Emmanuel six-light screen', 1003, 387.77, 5.9, 180, -7, 8.3691, 1.29],
  ['Kay entrance under sunroom', 475, -23.11, 2.4, 0, 0, 0, 9.55],
  ['Mowat south entry', 483, -54.02, 2.19, 0, 0, 0, 9.5],
  ['Mowat canted bay', 478, -48.4, 2.12, 0, -7, 6.8346, 1.55],
  ['Mowat upper pair', 478, -48.3, 8.61, 0, -7, 7.8851, 1.24],
  ['Kay front sash', 475, -17.29, 2.42, 0, -7, 5.701, 1.01],
  ['Kay sunroom', 476, -22.8, 5.31, 0, -7, 5.288, 1.01],
  ['Warren Stevens Spadina projection', 161, 155, 2, 0, -7, 13.5577, 1.37],
  // Start close enough to see the inner door and the rear of the
  // room within the 18 m ray length, including on the oblique returns.
  ['Warren Classic west bank',232.19,113,1.51,90,-6,6.5245,2.86],
  ['Warren Classic west leaf',234.19,113,1.51,90,-6,7.6995,4.10],
  ['Warren Classic middle fan',239.19,119.863,1.51,90,-6,2.5244,2.60],
  ['Warren Classic east leaf',244.19,113,1.51,90,-6,8.5566,5.54],
  ['Warren Classic east return',245.19,113,1.51,90,-6,8.1407,5.58],
  ['Warren Harbord main entrance',195.19,192,1.731,270,-6,7.9045,5.88],
  ['Warren Spadina west oblique',169.19,137.134,1.72,28.5,-6,5.9363,2.11],
  ['Warren Spadina south oblique',174.01,136.711,1.7,72,-6,2.7118,3.49],
  ['Warren Spadina north leaf',164,139.491,1.741,0,-6,10.717,1.54],
  ['Warren Stevens Harbord', 216, 198, 2, 270, -7, 13.2835, 2.61],
  ['Central Exams McCaul entrance', 697, -474, 3, 0, -6, 6.8096, 2.89],
  ['Bahen east vestibule', 455, -268.12, 2.4, 180, -6, 6.59, 10.72],
  ['Bahen suspended room', 455, -261.22, 6.3, 180, -6, 3.43, 3.98],
  // Alley entrance at the white panels in #174, 164 s. Cast from the clear walk past the trench railing.
  ['Bahen west double doors', 352.9, -275.57, 1.68, 0, -7, 2.038, 1.31],
  ['Bahen curved strip', 389, -324, 10.16, 90, -7, 6.9219, 0.75],
  // Top landing of the first four treads, and space under the raised
  // escape. Verify actual geometry across the required head clearance.
  ['Faculty patio opening', 195.623, -59.413, 2.155, 90, 0, 0, 5.69],
  ['North Borden service access', 206.018, -104.575, 1.307, 270, 0, 0, 5.86],
  // The Rosebrugh atrium jamb returns into the westernmost pane from
  // 7.252 m up. Check below it, and at the old height one bay east.
  ['Donnelly south', 757, -350, 7.04, 90, -7, 6.7897, 1.31],
  ['Donnelly south second bay', 758.78, -350, 7.97, 90, -7, 6.8004, 1.31],
  // The inclined glazing faces the stadium. At this section the lane now
  // faces two ribbon windows, with opaque cladding between 7.21 and 9.10.
  ['Goldring folded glass', 579, 532.1, 8.3, 180, -6, 8.0553, 8.93],
  ['Goldring folded glass lower rake', 579, 532.1, 7.78, 180, -6, 8.1371, 5.9],
  ['Goldring west lower ribbon', 534, 532.1, 6.473, 0, -7, 4.0695, 3.1],
  ['Goldring west upper ribbon', 534, 532.1, 10.3, 0, -7, 4.0695, 3.1],
  ['Gardiner display window', 961, 533, 7, 0, -7, 11.1664, 2.79],
  ['Steam plant north industrial glazing', 380, -192, 10, 270, -7, 13.3447, 3.39],
  ['Innis Residence oriel', 470, 434.55, 8, 0, -7, 6.8233, 5.69],
  ['Innis upper reading room',470,434.55,11,0,-7,6.8233,5.69],
  ['Innis arch entrance',474,433.83,1.898,0,-6,5.725,3.36],
  ['Innis quad entrance',497,434.744,2.148,180,-6,4.2814,3.36],
  ['Ignatieff entrance',606.3,385.364,1.655,0,-6,2.2833,5.62],
  ['Ignatieff lobby side light',606.3,389.273,1.892,0,-6,1.7904,6.11],
  ['Larkin undercroft entrance',607.7,356.218,2.726,0,-6,2.9298,3.16],
  ['Victoria College student centre', 1055, 469, 7.3, 90, -7, 6.7187, 3.69], // Upper atrium glass east of the Wymilwood chimney.
  // Queen's Park. Test each change in depth independently of the point
  // used for navigation. At Burwash probe all the way through the gate.
  ['Old Vic south west light', 1049, 363.9, 5.2, 90, -7, 10.29, 1.79],
  ['Old Vic south east light', 1052, 363.9, 5.2, 90, -7, 10.29, 1.79],
  ['Burwash passage eastward', 1109, 367.4, 1.7, 0, 0, 0, 17.95],
  ['Burwash passage westward', 1126, 368.17, 1.7, 180, 0, 0, 17.95],
  ['Toronto School of Theology front bay', 1060, 121, 6.4, 22, -7, 11.8483, 1.23],
  ['111 Bloor recessed storefront', 1145.781, 629, 1.9, -91, -6, 13.3498, 3.39],
  ['111 Bloor upper showroom', 1145.781, 629, 5.98, -91, -6, 11.9842, 4.75],
  ['101 Bloor shop glass', 1171.84, 623.48, 1.74, -97, -6, 8.1951, 2.03],
  ['Queen’s Park station northeast', 972.31, -381.59, 1.7, -2, -6, 9.5168, 4.37],
  ['MaRS College Wing lower entrance', 1088.55, -413.54, 4.27, -90, -6, 12.384, 1.54],
  ['MaRS College Wing upper light', 1089.8, -413.54, 9.74, -90, -6, 12.26, 1.67],
  ['Burano 832 Bay lobby', 1341.11, -251.782, 1.75, 179, -6, 8.1499, 2.89],
  ['Knox nave lancet', 122, 155.27, 10.4, 180, -7, 7.1013, 1.16],
  ['ROM Bloor vestibule', 855.35, 602, 1.71, -90, -6, 4.3682, 4.1],
  ['ROM crystal ribbon', 836.9, 617, 11, -90, -7, 16.1246, 1.82],
  ['ROM stone portal', 917, 532.18, 2.86, 180, -6, 2.664, 2.7],
  ['ROM stone portal upper glazing', 917, 532.18, 8.33, 180, -7, 3.443, 2.7],
  ['Ihnatowycz doors', 748.11, 603, 2.81, -90, -6, 2.94, 0.69],
  ['Koerner lobby', 719.57, 613, 2.09, -90, -6, 2.844, 3.56],
  ['Bata entrance prism', 422.36, 619, 2.28, -90, -6, 2.8045, 6.04],
  ['Bata display case', 439, 618, 1.68, -90, -6, 3.5053, 1.39],
  // The ticket entrance is under the west stand. The old south
  // service-yard sightline now reaches the solid pressed-brick return.
  ['Varsity Arena south brick return',725.62,443,2.07,90,0.0231,2.8018,0],
  ['Varsity Arena west lobby north doors',706.37,493.84,1.637,0,-6,2.536,6.46],
  ['Varsity Arena west lobby centre doors',706.37,495.839,1.637,0,-6,2.5378,6.46],
  ['Varsity Arena west lobby south doors',706.37,498.347,1.637,0,-6,2.54,6.46],
  ['Legislature south door', 940.15, -143, 3, 90.72, -6, 11.8992, 3.86],
  ['Legislature balcony window', 940.15, -143, 14, 90.72, -7, 12.1592, 4.58],
  // The paired oak leaves now cover the lower light. Probe the transom on the same axis.
  ['Legislative Library north door transom', 937.88, -9, 4.35, -89.28, -6, 6.9187, 3.86],
  ['Burton south blind', 340, -171, 2.25, 90, -6, 6.9676, 0.316],
  ['Burton south return', 347, -171, 2.25, 90, -6, 6.9459, 1.17],
  ['Burton south second', 348, -171, 5.98, 90, -7, 6.9428, 1.17],
  ['Burton south fourth', 348, -171, 13.49, 90, -7, 6.9428, 1.17],
  ['Burton south ninth', 344, -172, 32.15, 90, -7, 7.9552, 0.3],
  ['Burton south high', 340, -172, 50.84, 90, -7, 7.9676, 1.17],
  // Ground-floor glazing sits behind the courtyard piers. The upper
  // ribbon keeps its original datum.
  ['Burton west ground', 325, -148, 2.25, 0, -6, 7.3612, 2.84],
  ['Burton west second', 325, -148, 5.98, 0, -7, 7.0702, 1.17],
  ['Hart House west porch', 729.26, 88, 3, 90, -7, 5.47, 2.67],
  ['Hart House upper triplet', 729.26, 88, 6.8, 90, -7, 3.603, 1.4],
  ['Hart House Tower Road', 705, 152.11, 4.22, 0, -7, 2.118, 0.41],
  ['Soldiers memorial glass', 693.58, 90, 11.473, 90, -7, 7.4644, 0.94],
  ['Soldiers clock slot', 691.31, 90, 18.01, 90, 0, 0, 8.38],
  ['Knox four lights', 551, -84.26, 3.047, 180, -6, 8.152, 2.8],
  ['Burwash gate window', 1110, 366.432, 5.86, 0, -7, 6.022, 1.27],
  ['Trinity north lawn glass', 689.708, 362, 5.948, 270, -7, 5.191, 0.62],
  ['Trinity northwest arch', 690.217, 342, 2, 90, 0, 0, 17.9],
  // Low rays just above the dormer sills. The old slate crossed all
  // four cheeks and remained visible through the lower glazing.
  ['Trinity south slope low light',729.269,269.81,13.312,90,-6,5.443,0.68],
  ['Trinity west stair casement',689.77875,340.71,7.322,90,-7,2.0792,2.6],
  // Both survey shells used to intersect the eastern glazing. Probe all
  // six lights below the lower shell's top and the two adjoining volumes.
  ...Array.from({length:6},(_,i)=>['Strachan high light '+(i+1),
    698,303.733+(329.85-303.733)*(i+0.5)/6-0.252,10.051,180,-7,8.479,7.8]),
  ['Strachan oriel',698,331.695,6.517,180,-7,5.7668,5.8],
  ['Strachan stair hall',698,337.081,3.479,180,-6,8.306,0.61],
  ['Strachan recessed eave',696,298.55,12.665,180,0,0,11.26],
  ['Strachan narrow roof return',696,302.62,12.665,180,0,0,8.72],
  ['Trinity west stair landing',691.53175,340.71,5.251,90,-7,2.282,0.78],
  ['Trinity quad stair handrail',714.9922,338.115,9.01,90,-7,4.891,1.57],
  ['Trinity quad stair head',717.5086,338.115,11.153,90,-7,4.891,2.28],
  ['Trinity quad bay sill',694.369,338.02,2.915,90,-6,4.884,0.63],
  ['Trinity quad bay upper light',694.384,338.02,6.071,90,-7,4.884,0.63],
  ['Trinity rear bay',708.126,361.347,6.114,270,-7,4.225,0.63],
  ['Trinity far south slope',753.658,269.81,13.332,90,-6,5.443,0.68],
  ['Trinity garden slope',727.11,293.87,13.497,-90,-6,6.543,0.68],
  ['Trinity southeast return',750.744,293.87,13.441,-90,-6,6.543,0.68],
  ['Trinity park pitch',749,314.836,13.463,180,-6,5.063,0.68],
  ['Trinity quadrangle pitch',726.095,315.365,13.54,0,-6,5.232,0.68],
  ['Trinity oriel centre light', 716.241, 265, 6.731, 90, -7, 4.291, 0.61],
  ...[712.452, 716.076, 718.967].flatMap((x, i) =>
    [11.228, 11.881].map(z => ['Trinity tower light ' + i + ' at ' + z, x, 265, z, 90, -7, 6.116, 0.65]),
  ),
  ['Trinity attic', 715.127, 264, 15.483, 90, -7, 7.116, 0.25],
  ['Trinity chapel', 676.223, 240, 8.87, 90, -7, 4.664, 0.32],
  ['Trinity south passage', 715.94, 269, 3.04, 90, 0, 0, 17.9],
  ['Trinity inner porch', 715.94, 284, 2.35, 90, 0, 0, 16],
  ['Trinity east gate', 727, 326, 2, 0, 0, 0, 17.9],
  ['Trinity court lower left', 695.47, 294, 2.91, -90, -6, 5.493, 0.74],
  ['Trinity court lower right', 699.84, 294, 2.91, -90, -6, 5.493, 0.74],
  ['Trinity court middle left', 695.47, 294, 6.37, -90, -7, 5.493, 0.74],
  ['Trinity court middle right grille', 699.84, 294, 6.37, -90, -7, 5.493, 0.13],
  ['Trinity court top left', 695.47, 294, 9.73, -90, -7, 5.493, 0.74],
  ['Trinity court top right', 699.84, 294, 9.73, -90, -7, 5.493, 0.74],
  ['Trinity gable', 697.47, 294, 12.89, -90, -7, 5.125, 0.33],
  ['Trinity dormer', 704.81, 294, 13.47, -90, -7, 5.701, 0.3],
  ['Odette oriel', 1273.63, 244, 7.35, 90, -7, 4.739, 0.98],
  // location, xyz, azimuth, glass type, distance to glass, clear depth
  ['Myhal north', 525, -137, 1.6, -90, -6, 5.33, 5.24],
  ['Myhal west', 478, -165.3, 1.772, 0, -6, 8.158, 5.34],
  ['Myhal underpass', 531.418, -143.25, 1.44, -90, 0, 0, 4.18],
  ['McLennan east', 390, -121.424, 7.38, 180, -7, 6.716, 1.55],
  ['McLennan entrance', 391, -133.1, 1.81, 180, -6, 11.845, 4.88],
  ['McLennan drum', 391, -133.1, 5.374, 180, -7, 13.415, 3.31],
  ['Physics lower window', 390, -153.837, 1.211, 0, -6, 6.516, 1.27],
  // #17, 234s and #166, 75s. The stair light faces north towards the court.
  ['Physics wing', 383.37, -131, 2.33, -90, -6, 7.754, 1.16],
  ['Lash Miller west', 398, -73.6, 8.042, 0, -7, 8.961, 1.51],
  ['East courtyard upper', 341, -51, 6.818, 90, -7, 6.65, 1.38],
  ['East courtyard shade', 350, -55, 2.546, 90, -6, 10.78, 0.122],
  ['Forestry', 290, -44.1, 1.91, 0, -6, 2.075, 1.237],
  ['Earth Sciences', 312, -73.433, 2.98, 180, -6, 3.739, 1.402],
  ['Earth Sciences oculus bar', 312, -73.433, 14.52, 180, -7, 3.721, 0.068],
  // The display cases end before the east vestibule on the first-floor
  // plan. Check both the last case and the actual doors into the building.
  ['M98 east case', 422.368, -46, 2, -90, -6, 3.042, 0.981],
  ['Lash Miller entrance', 436.58, -44.23, 1.85, 180, -6, 5.352, 5.06],
  ['Lash Miller above wide stair', 438.49, -107.77, 2.79, 180, -6, 3.799, 2.88],
  ['McLennan west doors', 362, -130.78, 1.48, 0, -6, 3.24, 5.23],
  ['McLennan west high glass', 347, -130.46, 4.72, 0, -7, 11.0999, 2.18],
  ['Burton Huron', 321, -153, 2.6, 0, -6, 11.3461, 2.84],
  ['Physics north arcade', 348.18, -130, 2.6, 90, -6, 5.7415, 2.82],
  ['Physics south lobby', 361.8, -161, 3, 90, -6, 4.2919, 3.66],
  ['Astronomy south doors', 416.11, -180, 1.4, 90, -6, 3.8157, 2.76],
  ['Astronomy east doors', 451, -163.673, 1.434, 180, -6, 3.0012, 2.76],
  ['Astronomy south sill', 431, -181, 4.1, 90, -7, 6.273, 1.82],
  ['214 College east doors', 441.6, -379, 3.98, 90, -6, 10.3909, 3.6],
  ['5 Bancroft terrace', 254.82, -103.5, 2.32, -90, -6, 4.1286, 3.68],
  ['33 Ursula Franklin', 254.096, -205, 3.7, -90, -7, 5.5179, 3.15],
  ['New College east arcade', 191.54, -61.3, 1.8, 180, -6, 4.936, 4.43],
  ['4 Bancroft west stair', 235.12, -97.63, 2.62, 90, -6, 8.344, 3.7],
  ['Faculty Club north doorway', 209.296, -8.89, 2.42, 270, -6, 8.466, 3.64],
  ['M98 centre case', 421, -46, 2.1, -90, -6, 3.042, 0.984],
  ['M98 west case', 409, -46, 1.59, -90, -6, 3.042, 0.984],
  ['Harbord south', 116, 212, 1.55, 90, -6, 3.387, 1.126],
  ['Wilson north leaf', 489.86, 43.8, 1.961, 90, -6, 1.701, 2.073],
  ['Wilson south leaf', 489.86, 43.8, 1.961, -90, -6, 1.701, 2.073],
  ['Wilson fanlight', 489.86, 43.8, 3.383, 90, -6, 1.676, 2.158],
  ['Wilson west clock stair',470,43.966,5.606,0,-7,9.706,0.981],
  ['Wilson broken pediment lower',470,16.715,5.038,0,-7,9.694,0.981],
  ['Wilson attic desk',470,16.706,9.128,0,-7,9.733,0.884],
  ['Wilson courtyard transom',497.777,67.094,3.666,180,-7,5.769,0.714],
  ['Wilson courtyard inner transom',496.917,54.466,3.654,180,-7,4.909,0.714],
  ['Wilson north bow sash',497.66,73.567,2.071,180,-7,5.4097,0.384],
  ['Morrison double-height common room',471,105.718,8.219,0,-6,8.382,4.562],
  ['Morrison east sleeping bay',510.451,107.73,15.221,180,-7,6.495,1.171],
  ['Morrison glazed stair return',549.531,110.828,6.35,180,-7,5.449,3.341],
  ['Morrison service court upper opening',540.745,99.827,5.748,90,-7,5.069,1.709],
  ['Morrison street vestibule and inner pair',471,106.474,1.862,0,-6,11.494,5.691],
  ['Morrison podium zinc slot',533.17,120.55,8.34,-90,-7,3.331,1.361],
  ['Morrison north operable vent',488.53,120.55,2.207,-90,-6,2.955,1.215],
  ['Morrison upper north projected sash',484.176,120.55,6.145,-90,-7,3.141,1.327],
  ['Morrison street service slot',471,98.176,2.485,0,-6,10.003,2.622],
  ['One Spadina west attic',101.529,-191.574,13.11,0,-7,7.558,0.985],
  ['Morrison corner coffee bay',482.117,120.55,2.473,-90,-6,2.667,1.628],
  ['One Spadina east chapel window',190.63,-194.327,7.546,180,-7,6.928,0.985],
  ['Ferguson service room inner leaf',546.154,95.26,2.029,180,-6,4.31,1.441],
  ['Ferguson service room other leaf',546.154,96.408,2.029,180,-6,4.31,1.441],
  ['Ferguson tall window through refectory',515.68,71.55,2.173,90,-6,6.587,11.17],
  ['Ferguson court fanlight',509.792,73.812,4.068,90,-7,4.325,11.201],
  ['Ferguson east oculus',547.51,84.178,9.096,180,-7,5.46,0.474],
  ['Wilson east exit', 486, 43.8, 1.8, 0, 0, 0, 6.382],
  ['Whitney north shade', 504.68, 228, 2.479, -90, -7, 9.176, 0.217],
  ['Whitney south study', 505, 147, 3.121, 90, -7, 5.871, 0.725],
  ['Whitney basement shade', 505, 147, 0.783, 90, -7, 5.871, 0.199],
];
const inputs = process.argv.slice(2);
const rows = inputs.length
  ? inputs.map((v) => [v, ...v.split(',').map(Number)])
  : process.env.WEST_BLOCK === '1'
    ? baselines.filter(([, x, y]) => x >= 140 && x <= 470 && y >= -405 && y <= 10)
    : baselines;
const tests = rows.map(([label, x, y, z, deg, glass, distance, clear, cover]) => ({
  label,
  x,
  y,
  z,
  deg,
  glass,
  distance,
  clear,
  cover,
  s: Math.sin((deg * Math.PI) / 180),
  c: Math.cos((deg * Math.PI) / 180),
  out: [],
}));
for (const name of [
  ...data.packs,
  ...data.cells
    .filter((a) =>
      tests.some(({ x, y }) => Math.abs((a[0] + 0.5) * 64 - x) < 56 && Math.abs((a[1] + 0.5) * 64 - y) < 56),
    )
    .map((a) => a.join('_')),
]) {
  const b = readPacket(Buffer.from(readFileSync('data/Campus/' + name + '.js', 'ascii').split('"')[1], 'base64'));
  let off = 4;
  for (let m = b.readUInt32LE(); m; m--) {
    const [joint, glass, nv, nt] = new Int32Array(b.buffer, b.byteOffset + off, 4);
    const base = b.byteOffset + off + 16;
    off += 16 + nv * 24 + nt * 4;
    if (joint) continue;
    const v = new Float32Array(b.buffer, base, 3 * nv);
    const t = new Float32Array(b.buffer, base + 20 * nv, nv);
    const idx = new Uint32Array(b.buffer, base + 24 * nv, nt);
    for (let k = 0; k < nt; k += 3) {
      const i = idx[k] * 3,
        j = idx[k + 1] * 3,
        q = idx[k + 2] * 3;
      for (const { x, y, z, s, c, out } of tests) {
        if (z < Math.min(v[i + 2], v[j + 2], v[q + 2]) || z > Math.max(v[i + 2], v[j + 2], v[q + 2])) continue;
        if (
          x > Math.max(v[i], v[j], v[q]) + 21 ||
          x < Math.min(v[i], v[j], v[q]) - 21 ||
          y > Math.max(v[i + 1], v[j + 1], v[q + 1]) + 21 ||
          y < Math.min(v[i + 1], v[j + 1], v[q + 1]) - 21
        )
          continue;
        let u = c * (v[i + 1] - y) - s * (v[i] - x),
          h = v[i + 2] - z;
        let a = c * (v[j + 1] - v[i + 1]) - s * (v[j] - v[i]),
          b = c * (v[q + 1] - v[i + 1]) - s * (v[q] - v[i]);
        let f = v[j + 2] - v[i + 2],
          g = v[q + 2] - v[i + 2],
          det = a * g - b * f;
        if (Math.abs(det) < 1e-6) continue;
        const e = (b * h - u * g) / det,
          r = (u * f - a * h) / det;
        if (e < 0 || r < 0 || e + r > 1) continue;
        const d =
          c * (v[i] + e * (v[j] - v[i]) + r * (v[q] - v[i]) - x) +
          s * (v[i + 1] + e * (v[j + 1] - v[i + 1]) + r * (v[q + 1] - v[i + 1]) - y);
        if (d < 0 || d > 18) continue;
        out.push([+d.toFixed(4), +t[i / 3].toFixed(5), glass, name, k / 3]);
      }
    }
  }
}

const checked = [];
for (const { label, x, y, z, deg, glass, distance, clear, cover, out } of tests) {
  out.sort((a, b) => a[0] - b[0]);
  if (inputs.length) {
    console.log(label, JSON.stringify(out.slice(0, 14)));
    continue;
  }
  const detail = label + ' ' + JSON.stringify(out.slice(0, 6));
  const hit = out[0];
  if (glass === 0) {
    assert.ok(!hit || hit[0] >= clear, detail);
    checked.push({ label, x, y, z, deg, clear });
    continue;
  }
  assert.ok(hit && Math.abs(hit[0] - distance) < 0.004, detail);
  assert.equal(hit[1], glass, detail);
  if (glass>0) {
    assert.equal(hit[2],0,detail);
    checked.push({label,x,y,z,deg,finish:glass,range:hit[0]});
    continue;
  }
  assert.equal(hit[2], 1, detail);
  const opaque = out.find((p) => p[2] === 0);
  assert.ok(opaque && opaque[0] - hit[0] >= clear, detail);
  if(cover) {
    assert.equal(opaque[1],cover[0],detail);
    assert.ok(Math.abs(opaque[0]-hit[0]-cover[1])<0.004,detail);
  }
  checked.push({ label, x, y, z, deg, glass, range: hit[0], depth: +(opaque[0] - hit[0]).toFixed(4) });
}
if (!inputs.length) console.log(JSON.stringify(checked, null, 2));
