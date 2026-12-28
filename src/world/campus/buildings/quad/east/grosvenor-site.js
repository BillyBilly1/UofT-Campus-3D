// Shared survey lines for the four buildings north of Grosvenor.
// Coordinates from T139472–T139476. The shop lease line at 502A is not
// the limit of the medical building and the two rear courts are open.
import { villageSouth,serviceApron } from './lemon-site.js';
import { jambPoint } from './kitchen-site.js';
const north=villageSouth[3];
export const pastryEnds=[[1554.567,-172.219],north];
export const milanoEnds=[[1554.731,-181.17],pastryEnds[0]];
export const clinicEnds=[[1554.9,-190.405],milanoEnds[0]];
export const pastryBack=[villageSouth[2],[1540.922,-172.142],pastryEnds[0]];
export const milanoBack=[pastryBack[1],[1541.21,-181.15],milanoEnds[0]];
export const clinicBack=[milanoBack[1],[1541.5,-190.4],clinicEnds[0]];
export const pastryRear=[villageSouth[1],[1534.76,-167.57],[1516.38,-167.66],[1516.52,-172.99],
  [1524.51,-172.77],[1534.819,-172.445],pastryBack[1]];
export const milanoRear=[pastryRear[4],[1524.74,-181.24],milanoBack[1]];
export const clinicRear=[milanoRear[1],[1516.46,-181.31],[1516.72,-190.92],
  [1529.16,-190.58],[1536.55,-190.56],[1536.55,-190.39],clinicBack[1]];
const ring=(ends,polygon,rear)=>[ends[0],...polygon.map(([u,d])=>jambPoint(ends,u,d)),ends[1],...rear];
const recess=([a,b,d])=>[[a,0],[a,d],[b,d],[b,0]];
// 506 and the black upper door share a recessed angled entrance.
export const studioEntry=[[2.721,0],[2.721,.106],[3.281,1.429],[4.456,1.429],[4.456,0]];
export const pastryDoor=[4.762,5.714,.234];
export const pastryPlot=ring(pastryEnds,[...studioEntry,...recess(pastryDoor)],
  [villageSouth[2],...pastryRear]);
export const leaseEntry=[[.361,0],[.361,1.121],[1.383,1.121],[1.357,.114],[1.357,0]];
export const suiteEntry=[3.509,4.565,1.119];
export const milanoEntry=[[4.762,0],[4.762,1.207],[5.712,1.207],[6.131,0]];
export const milanoPlot=ring(milanoEnds,[...leaseEntry,...recess(suiteEntry),...milanoEntry],
  [pastryBack[1],pastryRear[5],...milanoRear]);
export const clinicEntry=[.375,1.337,.509],storesEntry=[3.199,4.466,.46];
export const clinicPlot=ring(clinicEnds,[...recess(clinicEntry),...recess(storesEntry)],
  [milanoBack[1],...clinicRear]);
export const deliveryApron=[[1515.944,-167.666],pastryRear[2],pastryRear[1],pastryRear[0],...serviceApron.slice(1)];
export const salonApron=[[1515.944,-181.314],clinicRear[1],milanoRear[1],milanoRear[0],pastryRear[3],[1515.944,-172.999]];
