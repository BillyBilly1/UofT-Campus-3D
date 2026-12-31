import {sullivanHeight} from '../sullivan-entrances.js';
import {richmondHeight} from '../../world/chinatown/spadina-south/richmond-plan.js';
import {augustaStep} from '../../world/chinatown/spadina-south/augusta-plan.js';
import {sullivanPorchHeight} from "../../world/chinatown/spadina-south/sullivan-porch.js";
import {teaHeight} from '../../world/chinatown/spadina-south/tea-steps.js';
import {west,east,rows,wellTop} from '../spadina-beds.js';
import {sectionAt} from '../spadina.js';
// OSM platform ways 682751804/805, 681390354, 681392640.
// The two Sullivan shelters are on the same side of the crossing.
// Nose ramps, heights and stop pole positions are fitted to site images.
import { islandAt } from './spadina-stop.js';
import { pavementHeight, southRoads, huronSouthTie, grangeEast, joinHeight } from '../spadina.js';
export const islands = [
  {
    name: 'Sullivan',
    north: false,
    signY: -229.67,
    shelter: [-224.76, -210.67, 4],
    rows: [
      [-236.1, -10.05, -9.06, 0.021],
      [-233.42, -10.04, -7.89, 0.152],
      [-231.74, -10.04, -7.87, 0.178],
      [-224.76, -10.04, -7.69, 0.178],
      [-210.67, -10.13, -7.75, 0.178],
      [-195.23, -10.16, -7.83, 0.178],
    ],
  },
  {
    name: 'Sullivan',
    north: true,
    signY: -229.44,
    shelter: [-215.5, -201.5, 4],
    rows: [
      [-236.1, -0.48, 0.51, 0.021],
      [-233.68, -1.57, 0.51, 0.156],
      [-230.1, -1.74, 0.52, 0.178],
      [-219.29, -2.28, 0.54, 0.178],
      [-201.5, -2.38, 0.61, 0.178],
      [-194.73, -2.4, 0.61, 0.178],
    ],
  },
  {
    name: 'Queen',
    north: true,
    signY: -470.15,
    shelter: [-456.18, -441.59, 4],
    rows: [
      [-478.1, -0.38, 0.72, 0.019],
      [-475.4, -0.39, 0.73, 0.124],
      [-472.97, -1.02, 0.75, 0.178],
      [-467.09, -1.61, 0.79, 0.178],
      [-441.59, -1.64, 0.98, 0.178],
      [-431.29, -1.66, 1.07, 0.178],
    ],
  },
  {
    name: 'Queen',
    north: false,
    signY: -513.46,
    shelter: [-537.04, -526.88, 3],
    rows: [
      [-550.74, -9.67, -7.19, 0.178],
      [-537.04, -9.76, -7.26, 0.178],
      [-526.88, -9.74, -7.31, 0.178],
      [-518.68, -9.84, -7.36, 0.178],
      [-510, -9.92, -8.13, 0.178],
      [-508.34, -9.92, -8.26, 0.115],
      [-504.61, -9.86, -8.84, 0.018],
    ],
  },
];
export const queenIsland = [
  [18.25, -487.89, -485.58, 0.024],
  [23.1, -488.06, -485.52, 0.163],
  [26.72, -488.19, -485.48, 0.178],
  [53.32, -487.82, -485.24, 0.178],
];
import {arcadeHeight} from '../spadina-arcade.js';
import {centreHeight} from "../spadina-centre.js";
import {perimeterHeight} from '../spadina-perimeter.js';
export function southGrade(x, y) {
  const fringe = perimeterHeight(x,y);
  if (fringe !== undefined) return fringe;
  if(x> -25.37&&x< -21.95&&y> -225.34&&y< -211.68){
    const deck=centreHeight(x,y);
    if(deck!==undefined)return deck;
  }
  if(x>=91.98&&x<=119.58&&y>=-236.83&&y<=-232.05){
    const step=sullivanHeight(x,y);
    if(step!==undefined)return step;
  }
  if(x> -32&&x< -22.31&&y> -469.24&&y< -453.91){
    const deck=arcadeHeight(x,y);
    if(deck!==undefined)return deck;
  }
  if((x>=-171&&x<=-154&&y>=-569.2&&y<=-562.4)||
     (x>=120.2&&x<=126.1&&y>=-592.1&&y<=-587.5)){
    const step=richmondHeight(x,y);
    if(step!==undefined)return step;
  }
  if(x>=-289 && x<=-170 && y>=-388 && y<=-276){
    const step=augustaStep(x,y);
    if(step!==undefined)return step;
  }
  if(x>136.24&&x<142.19&&y> -256.35&&y< -253.37){const p=sullivanPorchHeight(x,y);if(p!==undefined)return p;}
  if(y> -192 && y< -186 && x>20 && x<25){
    const h=teaHeight(x,y);
    if(h!==undefined)return h;
  }
  // Ogden's pitch has its own lower foundation, cut out of the yard
  // panels. The flagstone walk passes over both the grass and asphalt.
  if (x >= 53.1 && x <= 151.22 && y >= -380.6 && y <= -347.31) {
    if (x >= 76.2 && x <= 79.76) return .132;
    if (x >= 59 && x <= 122 && y >= -379.1 && y <= -353.6) return .099;
    if (x >= 132.13 && x <= 151.1 && y >= -370.62 && y <= -355.58) return .116;
    return .083;
  }
  // Match both raised footways and kerb returns before the broad
  // Augusta court in spadina-south/cameron.js. The former order put
  // the southern sidewalk 115 mm below the actual surface.
  if (x >= -275.39 && x < -225.09 && y >= -294.96 && y <= -284.23) {
    if (x >= -273.66 && (Math.abs(y + 293.09) <= .098 || Math.abs(y + 286.1) <= .098))
      return .269;
    return y < -293.09 || y > -286.1 ? .253 : .138;
  }
  if (x >= -273.66 && x <= -222 && y >= -284.23 && y <= -283) return .122;
  if (x>=-225.09 && x< -219 && y>=-294.96 && y<=-284.23) {
    const f=(x+225.09)/6.09;
    return y< -293.09+.07*f || y> -286.1 ? .253-.1061*f : .138-.134*f;
  }
  if (x>=-289 && x< -224 && y>=-387 && y<=-293.09)
    return (x>=-284.42&&x<=-282.69 || x>=-275.39&&x<=-273.66)?.253:.138;
  if (x< -219 && y>=-296 && y<=-283) return y< -293.09 || y> -286.1?.253:.138;
  if (x> -26 && x<18) {
    const well=wellTop(x,y,rows,true);
    if(well!==undefined)return well;
  }
  if (x > -11 && x < 3.4) {
    for (const { rows } of islands) {
      const s = islandAt(rows, y);
      if (s && x >= s[0] && x <= s[1]) return s[2];
    }
    const l=sectionAt({points:west},y)[0]-1.586, r=sectionAt({points:east},y)[0]+1.586;
    if(x>=l&&x<=r)return .013;
    const a=Math.floor(y*.5)*2;
    if(y>=-714&&y< -106&&!((a> -608&&a< -584)||(a> -512&&a< -470)||(a> -252&&a< -234))&&
      x>=l-(a> -430&&a< -290?.23:.56)&&x<=r+.56&&
      !islands.some(i=>i.north===(x>r)&&islandAt(i.rows,a+1)))return .13;
  }
  if (y < -485 && y > -489) {
    const s = islandAt(queenIsland, x);
    if (s && y >= s[0] && y <= s[1]) return s[2];
  }
  const {l,b,r,t}=huronSouthTie;
  if(y>=b && y<=t && x>=l && x<=r)return 0;
  if(x>160.93 && x<=grangeEast.end && y> -135 && y< -127) {
    const [c,w]=sectionAt(grangeEast,x);
    if(Math.abs(y-c)<w)return .004+.183*joinHeight(grangeEast,x);
  }
  return pavementHeight(southRoads,x,y);
}
