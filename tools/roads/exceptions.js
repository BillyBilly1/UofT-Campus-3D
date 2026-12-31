// Only suppress the specific interpretation in this small location. Preserve
// the hit and reason in the report. Changes of owner or geometry need review.
export const exceptions=[
  {type:['pedestrian-endcap'],rect:[1124.537,215.17,1124.56,215.192],ref:'Memorial path ring east of Queen’s Park',
   reason:'City 2025 orthophoto shows a circular planted monument and radiating walks. Require the measured open centre and both radii.'},
  {type:['tree-on-road'],rect:[142,-606,153,-455],ref:'Spadina planted median',
   reason:'Only accepted where the actual top is a named green median pocket (checked by the auditor).'},
  {type:['grade-step','cell-seam','alignment-gap'],rect:[824,-2,854,17],ref:'Wellesley underpass',
   reason:'bridge.js has two decks at one XY. Probe each deck separately.'},
  {type:['tree-on-road','green-over-road'],rect:[148,-605,153,-596],ref:'Cecil / Spadina',
   reason:'Median planting on both sides of the crossing, verified on Toronto 2025 orthophoto.'},
  {type:['solid-on-road','paving-over-road','alignment-gap'],rect:[1489,-1456,1687,-1436],ref:'Queen / Yonge',
   reason:'Ontario Line temporary enclosure. See yonge-square and the retained worksite.'},
  {type:['alignment-gap','paving-over-road'],rect:[1560,-872,1663,-857],ref:'Gould Street',
   reason:'Pedestrian-priority public realm retained in the Yonge approach.'},
  {type:['paving-over-road','solid-on-road'],rect:[114,1624,135,1663],ref:'Spadina rail overpass',
   reason:'North Toronto Subdivision spans Spadina Road. Test lower clearance separately.'},
  {type:['solid-on-road','paving-over-road'],rect:[-170,1306,-155,1320],ref:'Brunswick temporary works',
   reason:'Retain the authored road closure and its barriers at the edge of the model.'}
];
export function exception(type,x,y,owner=""){
  return exceptions.find(({type:types,rect:[l,b,r,t],ref})=>(ref!=='Spadina planted median'||/median pockets/.test(owner))&&types.includes(type)&&x>=l&&x<=r&&y>=b&&y<=t);
}
