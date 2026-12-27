// One ID per survey part, including setbacks and mechanical penthouses.
// The neighbouring One/Two St Thomas and McKinsey parcels stay with park-east.
export const charlesLot = (id) =>
  (id >= 139311 && id <= 139323) || (id >= 139336 && id <= 139353) || (id >= 139356 && id <= 139362) || id === 137715;

export const museumLot = (id) =>
  (id >= 360328 && id <= 360333) ||
  (id >= 360348 && id <= 360361) ||
  (id >= 360344 && id <= 360346) ||
  (id >= 359564 && id <= 359567) ||
  id === 359533 ||
  id === 359544 ||
  id === 137739;
export const bloorEastLot = (id) =>
  (id >= 139363 && id <= 139365) ||
  (id >= 359505 && id <= 359507) ||
  [137705, 137712, 137713, 137722, 139310].includes(id);

export const universityLot = (id) =>
  [141666, 141746, 141747, 141799, 141801].includes(id) || (id >= 141802 && id <= 141809);
