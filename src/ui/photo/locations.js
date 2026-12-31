// Poses in each district's native metre grid. A preset never teleports the player.
// [Chinese, English, x, y, z, yaw, pitch, vertical field, hour, weather, overrides]
const campus = [
  ['前校园', 'Front Campus', 656, -89, 31, 99, -13, 38, 17.55, 'clear', { azimuth: 226 }],
  ['大学学院', 'University College', 661, -65, 5.3, 107.1, 7.1, 39, 17.25, 'clear', { azimuth: 224 }],
  ['圣三一学院', 'Trinity College', 729, 206, 23, 101, -10, 37, 8.4, 'clear', { azimuth: 125 }],
  ['罗巴茨图书馆', 'Robarts Library', 346, 166, 38, 67, -1.8, 46, 15.65, 'clear', { azimuth: 223 }],
  ['罗巴茨共享空间', 'Robarts Common', 326.7, 245, 2, 59.4, 18.4, 51, 19.45, 'wet', { ev: 0.32 }],
  ['大礼堂', 'Convocation Hall', 642, -150, 29, 214, -19, 46, 8.75, 'clear', { azimuth: 107 }],
  ['纪念塔石拱', 'Soldiers’ Tower', 693.3, 90, 1.9, 90, 14, 63, 17, 'clear', { azimuth: 210, focus: 9, ev: 0.35 }],
  ['维多利亚学院', 'Old Vic', 1050, 344, 3, 84, 19, 58, 9.75, 'clear', { azimuth: 142 }],
  ['女王公园', 'Queen’s Park', 926, -215, 24, 79, 1.1, 43, 17.2, 'clear', { azimuth: 214 }],
  ['布洛尔街', 'Bloor Street', 1101, 630, 2.2, 13.8, 6.55, 40, 19.55, 'wet', { ev: 0.44 }],
  ['杜邦站', 'Dupont Station', 114.3, 1585.2, 1.6, 146, 5, 48, 17.5, 'clear', { azimuth: 143 }],
  ['桑科法广场', 'Sankofa Square', 1621, -1034, 2.1, 128, 9.7, 51, 21, 'wet', { ev: 0.42 }],
];
const chinatown = [
  ['登打士街车', 'Dundas streetcar', 99.12, 0.49, 1.55, -32, 3, 57, 9.4, 'clear', { azimuth: 110 }],
  ['沙利文站', 'Sullivan stop', -22.18, -205.3, 1.5, -26, 3, 46, 18.57, 'wet', { ev: 0.3 }],
  ['皇后西街', 'Queen Street West', -14, -480, 2.1, -62, 6, 45, 19.6, 'wet', { ev: 0.5 }],
];

export function locations(zone, zh) {
  return (zone === 'Campus' ? campus : chinatown).map(([cn, en, x, y, z, yaw, pitch, fov, hour, weather, options]) => ({
    name: zh ? cn : en,
    pose: { x, y, z, yaw, pitch, fov, hour, weather, ...options },
  }));
}
