// Drive the public menu and movement all the way through the new doorway.
import { exercise as routeCheck } from './furnishings-route.mjs';
export async function exercise(context) {
  const route = [
    [641.72, -9.22, 90, 22, 'entry'],
    [641.72, -6.21, 90, 9, 'wood'],
    [641.72, -3.22, 90, 5, 'opening'],
    [641.72, 0.72, 92, 2, 'stone-stair'],
    [641.72, 5.15, 90, -5, 'tiles'],
    [641.72, 12.64, 85, 0, 'recess'],
    [641.72, 13.79, -90, -4, 'south'],
    [641.72, 10.82, 180, 3, 'west-wall'],
    [641.72, 6.41, -90, -9, 'inside'],
    [641.72, 0.72, -90, -3, 'exit'],
    [641.72, -12.17, 90, 9, 'closed'],
  ];
  return routeCheck(context, [
    [109, 0, route],
    [109, 2, route],
  ]);
}
