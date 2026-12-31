import {
  B, M,
  panel,
  v,
  quad,
  ring,
  paint,
  lit,
  brass,
  cream,
  ink,
  ellipse,
  line,
  chinese,
  shade,
  arc,
} from './detail.js';

// The shopkeeper directory often shows a different emphasis than the
// English directory name. Allocate the lettering and icon fields separately.
const printGreen=new M(0x81ed15,.238);
export function fittedType(q, x, z, w, h) {
  const left = x - w * 0.5,
    right = x + w * 0.5;
  switch (q.no) {
    case '452':
      line('A   &   C', x, -0.331, z + 0.231, w * 0.454, 0.311, lit.white, 0);
      panel(x - w * 0.226, x + w * 0.227, -0.322, z - 0.178, z + 0.084, paint.blue);
      line('G   A   M   E   S', x, -0.337, z - 0.044, w * 0.409, 0.161, lit.white);
      line('Rediscover rare & vintage games', x, -0.333, z - 0.314, w * 0.811, 0.139, cream, 1);
      break;
    case '440': {
      const c = x - w * 0.348;
      arc(c + 0.162, -0.33, z, 0.46, 0.333, 0.066, paint.red, 12, Math.PI * 0.76, Math.PI * 1.454);
      arc(c + 0.222, -0.382, z + 0.018, 0.47, 0.281, 0.063, cream, 10, Math.PI * 0.399, Math.PI * 0.957);
      chinese(q.han, x + w * 0.113, -0.329, z + 0.134, w * 0.626, 0.443, lit.white);
      line(q.store, x + w * 0.073, -0.334, z - 0.233, w * 0.713, 0.178, lit.white, 3);
      break;
    }
    case '410':
      chinese(q.han, x - w * 0.238, -0.346, z, w * 0.434, 0.75, lit.red);
      line(q.store, x + w * 0.201, -0.342, z - 0.108, w * 0.486, 0.306, lit.white, 1, 0.013, 0.071);
      break;
    case '403':
      line('J HAIR', x - w * 0.189, -0.339, z, w * 0.436, 0.46, lit.white, 3, 0.025, 0.079);
      chinese(q.han, x + w * 0.217, -0.341, z, w * 0.291, 0.236, cream);
      break;
    case '396':
      // Three nested strokes on the projecting black fascia, lit on
      // the street side. Keep both halves wound toward the pavement.
      for(const d of [-1,1]){
        const p=(u,t)=>v(x-w*.338+d*u*1.478,-.339,z+t);
        for(const k of [-1,1]){
          const pts=[p(.161,0),p(-.111,.341*k),p(.069,.341*k),p(.356,0)];
          if(d*k>0)pts.reverse();
          quad(...pts,printGreen);
        }
      }
      ring(x-w*.338,-.348,z+.045,.146,.172,printGreen,.051,8);
      line(q.store, x + w * 0.102, -0.34, z + 0.079, w * 0.614, 0.37, lit.white);
      line('Copy   Printing   Bindery', x + w * 0.109, -0.336, z - 0.219, w * 0.579, 0.129, cream);
      break;
    case '383':
      line(q.store, x, -0.345, z + 0.118, w * 0.779, 0.46, lit.white, 1, 0.041);
      line('AUTHENTIC VIETNAMESE CUISINE', x, -0.336, z - 0.26, w * 0.86, 0.132, lit.gold, 0);
      break;
    case '407':
      line(q.store, x, -0.34, z + 0.128, w * 0.573, 0.424, ink, 0);
      line('MINI HOT POT', x, -0.341, z - 0.194, w * 0.429, 0.181, paint.red, 0);
      panel(left+.109,left+.348,-.348,z-.31,z-.032,paint.mango);
      panel(left+.354,left+.522,-.349,z-.31,z+.156,paint.blue);
      panel(left+.522,left+.754,-.349,z-.31,z-.193,paint.blue);
      ellipse(x+w*.333,-.348,z+.142,.314,.318,paint.red,18);
      chinese('鍋',x+w*.333,-.361,z+.143,.233,.226,cream);
      arc(x-w*.136,-.36,z+.137,.186,.176,.031,paint.red,15,2.98,6.40);
      for (const off of [0, 0.4])
        quad(
          v(right - 0.562, -0.339, z + 0.051 - off),
          v(right - 0.132, -0.339, z + 0.051 - off),
          v(right - 0.132, -0.339, z + 0.363 - off),
          v(right - 0.708, -0.339, z + 0.363 - off),
          paint.red,
        );
      break;
    case '357':
      panel(left + 0.033, right - 0.033, -0.322, z - h * 0.466, z + 0.417, paint.cream);
      line('Tasty’s', x, -0.369, z + 0.139, w * 0.563, 0.497, paint.red, 4, 0.033, 0.134);
      panel(x - w * 0.336, x + w * 0.336, -0.338, z - 0.412, z - 0.101, paint.yellow);
      line('CHICKEN & DONUTS', x, -0.347, z - 0.256, w * 0.614, 0.167, ink, 0);
      break;
    case '347':
      panel(left + 0.09, x - w * 0.176, -0.324, z - h * 0.414, z + h * 0.392, paint.green);
      line('Remedy’sRx', left + w * 0.169, -0.334, z, w * 0.273, 0.169, cream, 3);
      panel(x - w * 0.176, right - 0.064, -0.324, z - h * 0.414, z + h * 0.392, paint.wine);
      line('Spadina Clinic', x + w * 0.142, -0.338, z + 0.093, w * 0.588, 0.291, cream, 3);
      shade(x - w * 0.173, right - 0.067, -0.119, z - h * 0.5, 0.74, 0.207, paint.wine, cream);
      line('347', x + w * 0.144, -0.867, z - h * 0.5 - 0.306, 0.479, 0.119, cream);
      break;
    case '341':
      ellipse(left + 0.616, -0.33, z, 0.737, 0.718, paint.red);
      ring(left + 0.616, -0.333, z, 0.316, 0.313, brass, 0.027, 18);
      line('ChaTraMue', x + w * 0.099, -0.344, z + 0.061, w * 0.666, 0.413, brass, 3, 0.039, 0.062);
      line('Brand', x + w * 0.109, -0.345, z - 0.239, 0.778, 0.162, brass, 1);
      break;
    case '326':
      line('tech', x - w * 0.208, -0.331, z + 0.076, w * 0.279, 0.392, paint.sky, 0);
      line('Zone', x + w * 0.093, -0.338, z + 0.076, w * 0.278, 0.392, cream, 0);
      line('Personalize Your Phone', x + w * 0.141, -0.336, z - 0.236, w * 0.522, 0.119, cream, 1);
      break;
    case '324':
      panel(left + 0.142, right - 0.146, -0.317, z - 0.301, z + h * 0.42, paint.white);
      chinese('大山行', x, -0.339, z + 0.172, w * 0.444, 0.387, paint.red);
      line('GREAT MOUNTAIN GINSENG CO. LTD', x, -0.341, z - 0.158, w * 0.834, 0.133, paint.red);
      break;
    case '322':
      chinese('源香麵飽店', x, -0.341, z + 0.363, w * 0.657, 0.423, paint.red);
      line('BANH MI NGUYEN HUONG', x, -0.346, z - 0.083, w * 0.893, 0.229, paint.red, 0);
      line('FOOD CO. LTD.', x, -0.344, z - 0.307, w * 0.492, 0.139, paint.green, 0);
      line('VIETNAMESE SANDWICHES', x, -0.345, z - 0.468, w * 0.662, 0.111, paint.bottle);
      break;
    case '309':
      chinese('汕頭小食家', x, -0.346, z + 0.152, w * 0.791, 0.433, paint.red);
      line('SWATOW RESTAURANT INC.', x, -0.349, z - 0.236, w * 0.831, 0.215, paint.scarlet, 1);
      break;
    case '328':
      chinese('東方餃子樓', x, -0.338, z + 0.209, w * 0.833, 0.621, lit.white);
      line('DUMPLING HOUSE RESTAURANT', x, -0.341, z - 0.293, w * 0.884, 0.207, lit.gold);
      break;
    case '338':
      chinese(q.han, x, -0.343, z + 0.229, w * 0.844, 0.517, lit.white);
      line('Taste of China Seafood Restaurant', x, -0.345, z - 0.176, w * 0.876, 0.191, lit.white, 3);
      line('L.L.B.O.', x + w * 0.286, -0.345, z - 0.403, w * 0.159, 0.122, cream, 2);
      break;
    case '336':
      line('YOU & ME', x, -0.34, z + 0.134, w * 0.712, 0.252, paint.red, 0);
      line('BAGS    LUGGAGE    GIFTS', x, -0.336, z - 0.15, w * 0.843, 0.137, paint.blue, 2);
      break;
    case '303':
      line('NGOC CHAU', x, -0.346, z + 0.105, w * 0.742, 0.291, lit.gold, 3, 0.018);
      line('JEWELLERY & WATCHES', x, -0.341, z - 0.159, w * 0.812, 0.135, lit.white, 2);
      break;
    case '301':
      line('WESTERN', x - w * 0.081, -0.333, z + 0.17, w * 0.559, 0.218, ink, 0);
      line('UNION', x - w * 0.033, -0.335, z - 0.167, w * 0.413, 0.226, ink, 0);
      line('WU', x + w * 0.325, -0.336, z, w * 0.224, 0.347, ink, 0);
      break;
    default:
      return false;
  }
  return true;
}
