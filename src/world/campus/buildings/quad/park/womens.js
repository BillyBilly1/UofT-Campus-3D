import { group } from '../../park-east/common.js';
import { entrance } from './wch-entrance.js';
import { pavilion, pavilionSeats } from './wch-pavilion.js';
import { garage } from './wch-garage.js';
import { hospitalSite, hospitalFittings } from './wch-site.js';
import { ranges } from './wch-ranges.js';
import { hospitalRoof, serviceFans } from './wch-roof.js';

// T139946 is the top-level survey outline. The lower parts describe
// suspended canopies and daylight openings, not additional buildings.
export const atHospital=id=>id>=139919&&id<=139948;
export function hospital() {
  group('Women’s College Hospital / Grosvenor wing, atrium and Grenville pavilion');
  ranges();
  group('女子学院医院红色会议厅和门诊部 · Women’s College Hospital ruby pavilion and clinics');
  pavilion();
  group('女子学院医院主门和中庭 · Women’s College Hospital entrance and atrium');
  entrance();
  group('女子学院医院地下车库和南侧雨篷 · Women’s College Hospital parking and Grenville canopy');
  garage();
  group('女子学院医院屋顶花园和设备 · Women’s College Hospital green roofs and mechanical yard');
  hospitalRoof();
  group('女子学院医院花园和落客区 · Women’s College Hospital gardens and drop-off');
  hospitalSite();
}
export function hospitalOrders(){
  hospitalFittings();
  pavilionSeats();
  serviceFans();
}
