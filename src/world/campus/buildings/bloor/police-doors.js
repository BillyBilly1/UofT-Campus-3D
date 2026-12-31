// Left, south, right, north. The same physical opening is cut from
// both sidewalk courses and filled by the driveway from each lot.
export const courtDoors={
  'Palmerston Ave':[-696.31,693.15,-694.23,698.4],
  'Markham St':[-604.91,696.02,-601.38,702.36],
};
const west=courtDoors['Palmerston Ave'],east=courtDoors['Markham St'];
export const courtPlan={
  // The split between the lots lies inside the surveyed lane.
  bounds:[[west[2],683.5,-646.5,west[3]],[-646.5,683.5,east[0],702.923]],
  island:[[-691.59,685.24],[-688.61,688.83],[-691.46,692.79]],
};
