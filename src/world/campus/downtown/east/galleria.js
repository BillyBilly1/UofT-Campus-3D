import {walkway} from './south-walkway.js';
import {eastShops} from './south-fashion.js';
import {westShops} from './south-shops.js';
import {southCorners} from './south-corners.js';
import {entranceQueen} from './queen-doors.js';
import {twoFifty} from './tower250.js';
import {roofPlant} from './james-roof.js';
import {cadillac} from './cadillac.js';
import {cadillacLobby} from './cadillac-lobby.js';
import {jamesCentre} from './james-centre.js';
import {southGallery} from './south-gallery.js';
import {southVault} from './south-vault.js';
import {jamesFront} from './james-front.js';
import {jamesCourt} from './james-court.js';
import {jamesDoors} from './james-doors.js';
import {jamesPath} from './james-path.js';
import {southDecks} from './south-decks.js';
export function galleria(){
  southDecks();southVault();southGallery();
  entranceQueen();jamesPath();cadillacLobby();cadillac();roofPlant();twoFifty();
  jamesCourt();jamesDoors();jamesFront();jamesCentre();southCorners();westShops();eastShops();walkway();
}
