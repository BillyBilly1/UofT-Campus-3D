// Exterior construction of 19 Trinity Square, separate from 6 and 10.
import { group,span } from './construction.js';
import { axis,station } from './holy-plan.js';
import { western } from './holy-west.js';
import { nave } from './holy-nave.js';
import { eastern } from './holy-cafe.js';
import { holyRoof } from './holy-roof.js';
import { outsideDetails } from './holy-doors.js';
export function holyTrinity() {
  span(axis,station(1,0),()=>{
    western();
    nave();
    eastern();
    holyRoof();
    outsideDetails();
  });
}

