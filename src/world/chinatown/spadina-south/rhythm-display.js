// 578 Dundas West. The 2023 shop profile describes tightly racked vintage
// dresses and outerwear. Rails, colours and stock placement are interpreted
// within the existing glass case (x 1.298..3.628, depth 2.837, sill .584).
import { B, v, quad, rod, pole, tin, oak, cream, iron, bronze, daylight } from './kit.js';
import { paint, brass, redOak } from './joinery.js';

const garnet = paint(0x9c2139), teal = paint(0x087875), ink = paint(0x201f2a),
  butter = paint(0xe5b255), denim = paint(0x385874), plum = paint(0x683953),
  silk = paint(0xe9d8b4), russet = paint(0x9f5332);

// Folded cloth is drawn as tapered rings in the hanger's frame. Different
// pleats and a weighted hem change silhouette even from the side.
function frock(x, y, top, tilt, length, flare, fabric, trim, show) {
  const ca = Math.cos(tilt), sa = Math.sin(tilt);
  const p = (u, d, drop) => v(x+u*ca+d*sa, y+u*sa-d*ca, top-drop);
  rod(p(0,0,-.012), p(0,0,.129), .01, tin, 5);
  for (const sign of [-1,1])
    rod(p(0,0,.111), p(sign*.191,0,.196), .013, oak, 5);
  const n = show ? 20 : 10;
  const rings = [
    [.113,.072,.043], [.201,.197,.065], [.361,.164,.086],
    [.509,.132,.069], [.552,.135,.071], [length-.046,flare,.144], [length,flare+.013,.152]
  ].map(([drop, w, depth], j) => Array.from({length:n}, (_,i) => {
    const a=i*2*Math.PI/n;
    const fold = j<5 ? 1 : (i%2 ? .817 : 1);
    return p(w*Math.cos(a)*fold, depth*Math.sin(a)*fold, drop+(j<5?0:.018*Math.sin(a*3)));
  }));
  for (let i=0; i<n; i++) {
    const k=(i+1)%n;
    for (let j=1; j<rings.length; j++) {
      const a=rings[j-1], b=rings[j];
      quad(a[i], a[k], b[k], b[i], j===4 || j===6 ? trim : fabric);
    }
    const bottom=rings.at(-1), centre=p(0,0,length-.02);
    quad(bottom[i], bottom[k], centre, centre, trim);
  }
  if (!show) return;
  for (const s of [-1,1]) {
    // Bell sleeves, turned cuffs and diagonal neckline.
    rod(p(s*.155,0,.19),p(s*.237,.01,.321),.064,fabric,8,.086);
    rod(p(s*.237,.01,.321),p(s*.246,.018,.349),.088,trim,8,.089);
    rod(p(s*.113,.057,.162),p(0,.103,.298),.014,trim,5);
  }
  for (const drop of [.336,.392,.448]) rod(p(0,.073,drop),p(0,.094,drop),.014,brass,6);
  rod(p(0,.067,.531), p(0,.094,.531), .036, brass, 8);
}

export function rhythmDisplay() {
  // Full-width rear rack. Offset the front rail so neither dress hangs
  // behind the centre mullion and the entrance reveals the side seam.
  for (const x of [1.397,3.518]) {
    pole(x,2.163,.584,2.335,.028,bronze,8);
    B(x-.047,1.854,.584,x+.047,2.478,.629,iron);
  }
  rod(v(1.348,2.163,2.314),v(3.555,2.163,2.314),.027,brass,8);
  const stock = [[denim,cream,1.286],[ink,silk,1.473],[garnet,ink,1.12],
    [silk,russet,1.497],[teal,butter,1.182],[plum,silk,1.634],
    [russet,cream,1.173],[ink,teal,1.473],[denim,cream,1.264]];
  stock.forEach(([m,t,l],i) => frock(1.559+.226*i,2.163+.059*(i%2),2.314,1.377,l,.187,m,t,false));
  for (const x of [1.573,3.296]) pole(x,.895,2.273,2.969,.013,brass,6);
  rod(v(1.512,.895,2.297),v(3.373,.895,2.297),.022,brass,8);
  frock(1.878,.895,2.297,.273,1.176,.353,garnet,silk,true);
  frock(3.031,.895,2.297,-.33,1.537,.349,teal,butter,true);

  // Metal-bound sample case, crown and brim on the window side of the rack.
  B(1.381,.338,.584,2.241,.967,.782,redOak);
  B(1.37,.326,.733,2.252,.979,.759,bronze);
  for (const x of [1.533,2.09]) {
    B(x-.023,.322,.59,x+.023,.331,.778,ink);
    B(x-.031,.314,.693,x+.031,.323,.749,brass);
  }
  B(1.713,.271,.656,1.91,.318,.677,brass);
  pole(1.769,.613,.782,.805,.251,cream,15);
  rod(v(1.769,.613,.805),v(1.769,.613,.954),.133,silk,13,.111);
  pole(1.769,.613,.811,.855,.136,ink,13);
  // Table lamp and low trunk, kept clear of both sets of hems.
  pole(2.411,.522,.584,.635,.107,bronze,10);
  pole(2.411,.522,.631,.903,.013,brass,6);
  rod(v(2.411,.522,.818),v(2.411,.522,.984),.127,daylight,12,.087);
  B(1.433,.335,2.896,3.481,.417,2.967,iron);
  B(1.471,.352,2.873,3.423,.398,2.896,daylight);
}
