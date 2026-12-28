import { thousandFinish } from './thousand-street.js';
import { burwash, burwashRoof } from '../victoria/houses.js';
import { serviceCourt, northRoof, basilRoof } from './yard.js';
import { thousand, uTowers, townhouses } from './bay.js';
import { stephenson, houseRoof, one, oneRoof, two, twoRoof, charlesBay } from './thomas.js';
import { charlesCourt } from './charles55.js';
import { charlesGarden } from './charles77.js';
import { offices, terraces, bayFinish } from './wellesley.js';
import { garage, garageRoof } from '../quad/park/whitney-garage.js';
import { mansion43, rowell, boiler, service, masonRoof } from './returns.js';
import { frye, birge, fryeGarden, birgeEastRoof } from './north.js';
import { charles, mcKinseyYard } from './mckinsey.js';
import { brennan, brennanRoof } from './brennan.js';
import {
  founders,
  phelan,
  windle,
  pairHouses,
  foundersRoof,
  phelanRoof,
  windleRoof,
  sullivanRoof,
  gilsonRoof,
} from './elmsley.js';
import { carr, carrLantern } from './carr.js';
import { teefy, elmsley, sorbara, teefyRoof, sorbaraRoof, elmsleyClock } from './michaels.js';
import { christie, fontbonne, fontbonneRoof, coach, school, schoolGround, christieRoof } from './regis.js';
import { jesuits, jesuitRoof } from './houses.js';
import { theology, theologyRoof } from './theology.js';
export const parkProjects = [
  ['Regis College / Christie Mansion and carriage arch', christie, [139174], christieRoof],
  [
    'Regis College / Fontbonne Hall and St. Mary’s Hall',
    fontbonne,
    [139172, 139173, 139175, 139176, 139177, 139178, 139179, 139180],fontbonneRoof,
  ],
  ['St. Joseph’s College School / Wellesley Street', school, [137697, 139171], schoolGround],
  ['39 Queen’s Park / gables and covered porch', jesuits, [139166], jesuitRoof],
  ['Toronto School of Theology / Romanesque entrance', theology, [137718], theologyRoof],
  ['McLuhan Coach House / outside stair', coach, [137737]],
  ['Teefy Hall and PIMS / limestone ranges and gateway', teefy, [138322], teefyRoof],
  ['Carr Hall / octagon and St Joseph wing', carr, [139191, 139192, 139193, 139194], carrLantern],
  ['Elmsley Hall / residence and chapel', elmsley, [139207, 139208, 139209, 139210], elmsleyClock],
  ['Sorbara Hall / buff brick and dormers', sorbara, [137703], sorbaraRoof],
  ['Founders House / Sir George Ross House', founders, [137730], foundersRoof],
  ['Phelan House / Chalcraft House', phelan, [137732], phelanRoof],
  ['Windle House / Dewart House', windle, [137729], windleRoof],
  ['McCorkell and Sullivan / south porches', pairHouses, [137720], sullivanRoof],
  ['Maritain and Gilson / paired houses', pairHouses, [139190], gilsonRoof],
  ['Brennan Hall / refectory, west bay and oriel', brennan, [139202, 139203, 139204, 139205, 139206], brennanRoof],
  ['Northrop Frye Hall / stone stairwell and ribbon windows', frye, [137706], fryeGarden],
  ['Birge Carnegie / east return and limestone doorway', birge, [139275], birgeEastRoof],
  [
    'Burwash Hall / lower houses and east elevations',
    burwash,
    [139261, 139262, 139263, 139264, 139265, 139266, 139267, 139268],
    burwashRoof,
  ],
  ['McKinsey and Company / Charles Street limestone court', charles, [139324, 139325, 139326, 139327, 139328, 139329],mcKinseyYard],
  ['Colonel Mason House / crenellations and bay', mansion43, [137724], masonRoof],
  ['Rowell Jackman Hall / stone portal and brick residence', rowell, [139253, 139254, 139255, 139256, 139257, 139258]],
  ['St. Michael’s Boiler Plant / service yard', boiler, [139200, 139201], serviceCourt],
  ['St. Basil’s Lane / north service building', service, [137733], northRoof],
  ['St. Basil’s Church / south service building', service, [137740], basilRoof],
  ['Whitney and Ferguson / covered garage approach', garage, [139150], garageRoof],
  ['56 Wellesley West / recessed concrete office grid', offices, [137700, 139189], bayFinish],
  [
    '77 Charles West / terraced glass and curved balconies',
    terraces,
    [139244, 139245, 139246, 139247, 139248, 139249, 139250, 139251, 139252],charlesGarden,
  ],
  ['Stephenson and Law Houses / paired arched doors and slate dormers', stephenson, [137734], houseRoof],
  [
    'One Thousand Bay / white balconies and 57 St Joseph lobby',
    thousand,
    [139233, 139234, 139235, 139236, 139237, 139238, 139239, 139240, 139241, 139242, 139243], thousandFinish,
  ],
  ['U Condominiums / glass towers above St Mary and Bay', uTowers, [139212, 139213, 139231, 139232]],
  ['St Mary Street / limestone townhouses', townhouses, Array.from({ length: 17 }, (_, i) => 139214 + i)],
  ['Bay Charles / 55 and 57 Charles Street West', charlesBay, Array.from({ length: 14 }, (_, i) => 139277 + i),charlesCourt],
  ['One St Thomas / limestone tower and setbacks', one, [139354, 139355], oneRoof],
  ['Two St Thomas / copper portal and University Apartments', two, [139330, 139331, 139332, 139333, 139334], twoRoof],
];
