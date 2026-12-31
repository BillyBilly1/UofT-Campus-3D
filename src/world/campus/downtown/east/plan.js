import {northBlocked,northGrade}from './north-plan.js';
import {elizabethGrade,elizabethBlocked,elizabethSolids,elizabethStops}from './elizabeth-plan.js';
import {doorHeight,doorSolid} from './tower-steps.js';
import {marriottGrade,marriottBlocked,hotelMarks} from './marriott-plan.js';
import {cadillacGrade,cadillacBlocked} from './cadillac-plan.js';
import {jamesGrade,jamesBlocked} from './james-plan.js';
import {inPath} from './james-path-plan.js';
import {southDeckGrade,southDeckBlocked,publicStops} from './south-plan.js';
import {bridgeGrade,bridgeBlocked} from './bridge-plan.js';
import { precinctGrade,precinctBlocked,precinctStops } from './precinct-plan.js';
import { bellSolids, bellStops, bellGrade, bellBlocked } from './bell-walk.js';
import { oldSolids, oldStops, oldGrade, oldBlocked } from './old-plan.js';
import { gardenSolids, gardenStops, gardenGrade, gardenBlocked } from './garden-walk.js';
import { civicSolids, civicStops, civicGrade, civicBlocked } from './civic-walk.js';
export const solids=[...civicSolids,...gardenSolids,...oldSolids,...bellSolids,...elizabethSolids];
export const stops=[...civicStops,...gardenStops,...oldStops,...bellStops,...precinctStops,...publicStops,...hotelMarks,...elizabethStops];
export function grade(x,y,previous) {return northGrade(x,y,previous)??elizabethGrade(x,y)??doorHeight(x,y)??inPath(x,y,previous)?.[0]??bridgeGrade(x,y,previous)??southDeckGrade(x,y,previous)??jamesGrade(x,y,previous)??cadillacGrade(x,y,previous)??marriottGrade(x,y)??precinctGrade(x,y,previous)??bellGrade(x,y,previous)??oldGrade(x,y,previous)??gardenGrade(x,y,previous)??civicGrade(x,y,previous)}
export function blocked(x,y,previous) {const north=northBlocked(x,y,previous); if(north!==undefined)return north; const pass=inPath(x,y,previous); if(pass)return pass[1]>1.039; return elizabethBlocked(x,y)||doorSolid(x,y)||southDeckBlocked(x,y,previous)||bridgeBlocked(x,y,previous)||jamesBlocked(x,y,previous)||cadillacBlocked(x,y,previous)||marriottBlocked(x,y)||precinctBlocked(x,y,previous)||bellBlocked(x,y,previous)||oldBlocked(x,y,previous)||gardenBlocked(x,y,previous)||civicBlocked(x,y,previous)}
