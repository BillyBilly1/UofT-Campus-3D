// The playable link ends before the far kerb. These three existing
// surveyed approaches continue beyond the navigation envelope. Share
// their cross sections with the block and the construction tests.
import { linkRoads } from '../../simulation/spadina-corridor.js';
import { way } from '../../simulation/spadina.js';

function approach(name, start, tangent) {
  const link = linkRoads.find(r => !r.north && r.name === name && r.start < 0);
  const [end, centre, radius, walk] = link.points[0];
  const y = centre + (start - end) * tangent;
  return {
    ...way(name, false, [[start, y], [end, centre]], radius, walk),
    geometry: [start, end, centre, radius, walk, tangent],
  };
}
export const westApproaches = [
  approach('Baldwin St', -68.03, -.01646),
  approach('Nassau St', -69.19, -.01319),
  approach('Oxford St', -78.549, -.01132),
];
