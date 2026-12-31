import { axis, spadina, walkOffset, halfRoad, george } from '../../../simulation/campus/plan.js';
import { clamp } from '../../../engine/geometry/math.js';

export const Norway = 0;

export const Spring = 1;

export const Crimson = 2;

export const Sugar = 3;

export const Linden = 4;

export const Chestnut = 5;

export const Plane = 6;

export const Broad = 7;

export const Elm = 8;

export const Whip = 9;

export const BlueSpruce = 10;

export const Fir = 11;

export const Willow = 12;

export const Open = 13;

export const Budding = 14;

export const Oak = 15;

export const Amber = 16;

export const Spreading = 17;

export const CedarA = 18;

export const CedarB = 19;

export const Birch = 20;

export const Veteran = 21;

export const modelCount = 22;

export const diameter = [38, 28, 28, 23, 54, 57, 46, 43, 16, 7, 40, 43, 88, 31, 39, 51, 22, 49, 8, 8, 23, 94];

export class Site {
  constructor(x = 0, y = 0, radius = 0, model = 0, yaw = 0, scaleXY = 0, scaleZ = 0, grade = 0.138) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.model = model;
    this.yaw = yaw;
    this.scaleXY = scaleXY;
    this.scaleZ = scaleZ;
    this.grade = grade;
  }
}

let sitesList;
export function sites() {
  let list = (sitesList ??= (() => {
    let s = [];
    let put = (x, y, dbh, k, yaw, tall = 1) => {
      let scale = dbh / diameter[k];
      s.push(new Site(x, y, 0.005 * dbh, k >>> 0, yaw, scale, tall * Math.pow(scale, 0.56)));
    };
    let verge = (x, y, dbh, k, yaw, tall = 1) => {
      let offset = y - axis(x),
        sign = offset > 0 ? 1 : -1;
      let r = 0.005 * dbh;
      let walkHalf = x < spadina ? 1.02 : 0.82;
      let vergeLimit = walkOffset(x) - walkHalf - Math.max(0.7, r * 2.43);
      let d = clamp(Math.abs(offset), halfRoad(x) + 0.54 + r, vergeLimit);
      put(x, axis(x) + sign * d, dbh, k, yaw, tall);
    };
    put(-8.88, 3.16, 15, Elm, 1.64, 0.92);
    put(-8.89, -8.2, 13, Whip, 5.12, 1.01);
    put(-8.91, 15.2, 22, Spring, 2.49, 0.96);
    put(5.24, -13.47, 13, Elm, 1.34, 0.79);
    put(7.93, -10.82, 68, Linden, 2.27);
    put(8.44, -15.33, 8, Whip, 5.29, 0.73);
    put(7.93, 16.4, 38, Crimson, 3.94, 0.96);
    put(7.98, 24.67, 50, Linden, 0.91);
    put(7.94, 28.02, 35, Norway, 4.97);
    put(8.54, -26.99, 12, Elm, 3.27, 0.67);
    put(8.35, -33.02, 75, Oak, 1.74);
    verge(9.65, -6.28, 4, Whip, 2.31);
    verge(11.04, 6.59, 6, Whip, 4.13, 0.94);
    verge(17.16, 4.73, 4, Whip, 0.43);
    verge(18.49, -6.81, 44, Chestnut, 1.14, 0.93);
    verge(29.08, 5.42, 23, Spring, 2.43);
    verge(38.39, -6.11, 44, Plane, 3.13, 0.97);
    verge(44.95, -5.86, 49, Broad, 5.49);
    put(48.79, -13.71, 12, Fir, 5.38, 0.75);
    verge(49.59, -6.85, 43, Plane, 0.47, 1.05);
    verge(59.78, 4.51, 4, Whip, 5.54);
    verge(80.74, 5.88, 38, Norway, 3.71);
    verge(91.94, 5.14, 38, Crimson, 0.27);
    put(67.58, -13.52, 12, Elm, 1.41, 0.81);
    verge(70.22, axis(70.22) + 5.58, 22, Sugar, 3.57, 0.96);
    verge(73.16, axis(73.16) - 5.67, 34, Norway, 0.82);
    verge(83.84, axis(83.84) - 5.54, 39, Plane, 2.79, 0.92);
    verge(90.63, axis(90.63) - 6.26, 12, Elm, 5.93);
    put(91.87, -13.44, 19, Spring, 1.52, 0.95);
    verge(105.11, axis(105.11) + 5.66, 26, Spring, 5.71);
    put(112.86, -11.59, 11, Whip, 5.81, 0.94);
    verge(114.94, axis(114.94) - 5.17, 33, Broad, 0.39, 0.94);
    verge(116.53, axis(116.53) + 6.07, 16, Elm, 2.11);
    put(127.82, -24.0, 21, Open, 2.81, 0.94);
    put(127.91, -39.5, 28, Norway, 0.39, 1.01);
    put(127.89, -56.0, 14, Elm, 4.58, 0.96);
    put(127.95, -75.0, 31, Broad, 3.61, 1.08);
    put(127.98, 23.0, 18, Spring, 5.86, 1.07);
    put(127.87, 32.0, 27, Plane, 3.47, 0.98);
    put(127.95, 40.0, 16, Elm, 1.34, 0.94);
    put(127.82, 55.0, 31, Open, 0.59);
    put(127.94, 76.0, 24, Sugar, 4.18, 1.06);
    put(127.85, 95.0, 33, Crimson, 2.76, 1.09);
    put(159.358, 14.334, 8, Elm, 2.63);
    put(159.04, 21.02, 12, Elm, 3.16, 0.95);
    put(158.99, 40.45, 20, Elm, 2.21, 1.04);
    put(159.25, 45.72, 18, Elm, 4.45);
    put(159.12, 51.69, 22, Elm, 0.82);
    put(158.88, 64.26, 18, Elm, 3.71);
    put(159.03, 71.12, 12, Elm, 1.85);
    put(159.09, -45.81, 25, Spring, 1.1, 0.95);
    put(161.94, -42.87, 10, Whip, 2.24);
    put(162.54, -53.78, 10, Whip, 5.13);
    put(162.73, -34.42, 10, Whip, 0.77);
    put(162.81, -29.38, 10, Whip, 2.94);
    put(162.5, -12.24, 43, BlueSpruce, 1.37);
    put(172.77, 10.86, 38, Open, 2.15, 0.93);
    verge(177.67, -6.36, 28, Norway, 3.97, 0.97);
    verge(184.33, 6.03, 12, Elm, 1.38);
    verge(184.5, axis(184.5) - 5.7, 21, Amber, 2.71);
    verge(188.65, axis(188.65) - 5.31, 18, Spring, 2.51, 0.996);
    put(188.0, -12.84, 24, BlueSpruce, 3.45, 0.94); // Faculty Club, west planting bed outside the drive
    verge(195.74, axis(195.74) + 6.17, 39, Norway, 0.91);
    verge(200.5, axis(200.5) - 6.0, 49, Spreading, 3.03);
    verge(212.56, -6.85, 10, Whip, 4.37, 0.91);
    verge(215.3, axis(215.3) - 5.68, 22, Spring, 6.18, 1.15);
    verge(216.78, axis(216.78) + 6.22, 31, Open, 2.08, 0.98);
    verge(228.58, 6.18, 50, Linden, 5.53);
    put(237.37, -13.94, 29, Sugar, 0.3, 0.98);
    put(241.6, 12.317, 27, Plane, 1.21, 1.14);
    s[s.length - 1].grade = 0.188;
    put(245.47, -13.21, 21, Sugar, 3.71, 0.94);
    verge(245.7, 6.13, 38, Norway, 4.68);
    verge(245.98, -6.63, 15, Elm, 1.85, 1.02);
    verge(252.33, 6.51, 9, Whip, 0.69, 1.16);
    verge(252.68, -6.07, 4, Whip, 3.05);
    put(256.53, -12.02, 28, Sugar, 1.49, 1.06);
    verge(259.99, 6.11, 73, Chestnut, 4.17);
    verge(262.07, -6.48, 1, Whip, 2.83, 0.72);
    put(268.29, -12.08, 23, Sugar, 4.37);
    verge(272.6, -6.89, 31, Crimson, 5.34, 0.91);
    put(276.81, -13.12, 19, Sugar, 2.55, 0.97);
    verge(273.33, axis(273.33) + 6.13, 21, Elm, 1.27, 0.89);
    verge(287.75, axis(287.75) + 6.22, 39, Norway, 4.56, 0.91);
    verge(283.21, -7.03, 36, Norway, 5.66, 0.96);
    verge(299.15, -6.46, 88, Willow, 5.24);
    put(280.91, 11.97, 42, Fir, 2.44, 1.18);
    put(292.75, 11.56, 37, Fir, 2.53, 1.19);
    put(299.98, 11.58, 43, Fir, 4.72, 1.08);
    put(305.8, 21.09, 43, Fir, 3.44, 1.12);
    s[s.length - 1].grade = 0.191;
    let huronVerge = (y, dbh, k, yaw, tall) => {
      put(312, y, dbh, k, yaw, tall);
      s[s.length - 1].grade = 0.142;
    };
    huronVerge(32.16, 18, Elm, 3.28, 1.04);
    huronVerge(46.7, 36, Norway, 5.31, 1.02);
    huronVerge(64.11, 33, Open, 1.16, 1.13);
    verge(294.89, 5.82, 21, Elm, 2.48);
    put(330.63, axis(330.63) + 5.27, 7, Whip, 3.27, 0.802);
    put(338.98, axis(338.98) + 6.39, 27, Open, 2.96, 0.92);
    put(352.83, axis(352.83) + 5.94, 24, Elm, 4.41, 0.94);
    put(357.29, axis(357.29) - 1.93, 46, Broad, 4.86, 1.08);
    put(373.16, axis(373.16) - 2.08, 28, Spring, 1.54);
    put(388.87, axis(388.87) - 1.91, 42, Norway, 2.89, 0.98);
    put(404.79, axis(404.79) - 2.13, 17, Sugar, 0.29, 1.04);
    put(412.15, axis(412.15) + 6.27, 44, Budding, 3.39);
    put(418.17, axis(418.17) - 1.86, 29, Open, 3.72);
    let treeWell = (x, y, dbh, k, yaw, tall) => {
      put(x, y, dbh, k, yaw, tall);
      s[s.length - 1].grade = x > george ? 0.269 : 0.143;
    };
    treeWell(443, -2, 24, Open, 0.9948, 1.239);
    put(448.5, 6.68, 31, Broad, 6.2134, 1.16);
    s[s.length - 1].grade = 0.145;
    put(449.8, 21.4, 31, Plane, 2.9322, 1.19);
    s[s.length - 1].grade = 0.145;
    put(449.33, 61.56, 21.9, Crimson, 1.72107, 1.259);
    s[s.length - 1].grade = 0.145;
    treeWell(455.48, -18, 29, Crimson, 2.21, 1.28);
    treeWell(455.48, 16, 42, Broad, 5.43, 1.06);
    treeWell(469.7, 9, 18, Amber, 4.27, 1.11);
    treeWell(469.7, 25, 28, Open, 1.14, 1.11);
    treeWell(469.7, -22, 39, Plane, 3.72, 1.19);
    treeWell(469.7, -10.65, 16, Spring, 2.5831, 1.18);
    treeWell(469.7, 41, 14, Open, 1.7453, 1.199);
    treeWell(469.7, 55, 19, Elm, 5.29, 1.18);
    put(474.51, 11.3, 35, Budding, 0.2094, 1.181);
    s[s.length - 1].grade = 0.224;
    put(474.84, 26.3, 29, Open, 2.5482, 1.189);
    s[s.length - 1].grade = 0.224;
    put(474.61, 32.95, 30, Budding, 3.351, 1.069);
    s[s.length - 1].grade = 0.224;
    put(474.57, 54.83, 30, Budding, 6.2483, 1.118);
    s[s.length - 1].grade = 0.224;
    put(474.6, 58.9, 18, Elm, 3.6303, 1.134);
    s[s.length - 1].grade = 0.224;
    put(474.6, 66, 24, Spring, 2.618, 1.141);
    s[s.length - 1].grade = 0.224;
    put(474.6, 73, 24, Sugar, 0.873, 1.059);
    s[s.length - 1].grade = 0.224;
    treeWell(469.7, 68.7, 17, Budding, 3.002, 1.182);
    treeWell(469.7, 76.24, 24, Spring, 2.61375, 1.211);
    treeWell(469.45, 98.8, 18, Elm, 3.071, 1.039);
    treeWell(469.45, 105.9, 22, Spring, 2.62615, 1.264);
    treeWell(469.45, 114.6, 21, Elm, 5.973, 1.016);
    treeWell(469.45, 121.9, 23, Sugar, 3.87025, 1.118);
    put(473.834, 99.36, 24, Budding, 0.84, 1.129);
    s[s.length - 1].grade = 0.205;
    put(473.834, 115.73, 21, Budding, 4.87664, 1.182);
    s[s.length - 1].grade = 0.205;
    put(474.006, 122, 55, Budding, 4.39681, 0.932);
    s[s.length - 1].grade = 0.204;
    put(452.94, 94.9, 22, Sugar, 2.674, 1.067);
    s[s.length - 1].grade = 0.265;
    put(452.94, 101.5, 28, Norway, 4.1, 1.036);
    s[s.length - 1].grade = 0.265;
    put(453.14, 107.9, 23, Spring, 5.29944, 1.03);
    s[s.length - 1].grade = 0.149;
    put(453.14, 117.68, 20, Crimson, 2.187, 1.2);
    s[s.length - 1].grade = 0.149;
    let pathTree = (x, y, dbh, k, yaw, tall) => {
      put(x, y, dbh, k, yaw, tall);
      s[s.length - 1].grade = 0.14;
    };
    pathTree(487.11, 124.827, 23, Crimson, 0.914, 1.19);
    pathTree(493.88, 124.167, 27, Spring, 4.853, 1.21);
    pathTree(508.15, 125.05, 23, Birch, 0.049, 1);
    pathTree(512.27, 124.65, 22, Sugar, 2.411, 1.21);
    pathTree(519.74, 124.62, 28, Plane, 5.42, 1.18);
    pathTree(529.65, 124.52, 22, Open, 3.38, 1.21);
    pathTree(536.3, 123.36, 24, Spring, 4.852, 1.245);
    pathTree(544.505, 118.318, 11, Whip, 3.141593, 0.9);
    pathTree(551.52, 25.53, 44, Linden, 2.54, 1.04);
    pathTree(552.81, 35.26, 37, Plane, 3.75, 1.18);
    pathTree(551.73, 43.72, 30, Norway, 1.2, 1.09);
    pathTree(552.22, 54.66, 39, Oak, 5.77, 1.14);
    pathTree(551.36, 65.03, 41, Chestnut, 2.23, 1.12);
    pathTree(553.13, 76.64, 33, Open, 1.16, 1.03);
    pathTree(550.78, 84.9, 35, Broad, 3.01, 1.21);
    pathTree(552.36, 94.35, 38, Norway, 0.98, 1.01);
    pathTree(552.71, 103.06, 32, Plane, 5.33, 1.23);
    pathTree(551.94, 113.99, 43, Linden, 2.58, 1.11);
    pathTree(552.04, 124.15, 35, Oak, 4.85, 1.15);
    pathTree(551.25, 133.93, 39, Norway, 3.12, 1.035);
    pathTree(550.82, 141.92, 30, Spring, 1.32, 1.18);
    pathTree(550.054, 156.53, 97, Veteran, 0.03, 1.08);
    pathTree(550.013, 170.89, 92, Veteran, 1.17, 1.11);
    pathTree(544.52, 162.13, 79, Veteran, 3.26, 1.17);
    pathTree(544.268, 174.8, 87, Veteran, 2.93, 1.04);
    pathTree(552.8, 161.29, 41, Chestnut, 0.937, 1.16);
    pathTree(552.85, 171.23, 28, Open, 6.08, 1.035);
    pathTree(552.05, 178.62, 36, Open, 3.784, 1.04);
    pathTree(551.23, 188.52, 40, Norway, 0.78, 1.04);
    pathTree(552.16, 199.76, 45, Linden, 4.98, 1.06);
    let court = (x, side, dbh, k, yaw, tall) => {
      put(x, 43.8 + side * 4.86, dbh, k, yaw, tall);
      s[s.length - 1].grade = 0.613;
    };
    court(495.34, -1, 22, Plane, 2.16, 1.08);
    court(495.34, 1, 21, Open, 5.71, 1.03);
    court(503.23, -1, 24, Spring, 4.38, 0.99);
    court(503.23, 1, 28, Norway, 1.13, 1.08);
    court(511.434, -1, 36, Broad, 2.91, 1.07);
    court(511.434, 1, 28, Plane, 0.94, 1.02);
    court(522.81, -1, 38, Linden, 1.22, 1.11);
    court(522.81, 1, 32, Open, 3.48, 0.89);
    return s;
  })());
  return list;
}
