import {DEG,Point} from './geo'
import {Warp} from './game'

export type Stop=Warp & {name:string,area:string,star?:[number,number,number?],description:string}
// Bearings look along the walk towards the landmark. No position on the map
// requires collecting a star first.
export const stops:Stop[]=[
  {name:'Tech Tower',area:'Historic district',x:242.07,z:286.85,heading:.026,star:[243.55,253.25,55.15],description:'Fly above the gold letters.'},
  {name:'Tech Green',area:'Central campus',x:-21,z:15,heading:58*DEG,pitch:.074,star:[3,-1],description:'Look in the middle of the lawn.'},
  {name:'Kessler Campanile',area:'Student center',x:-48,z:62,heading:-53*DEG,pitch:-.069,star:[-78.9,31,5.65],description:'Jump across the fountain.'},
  {name:'Clough Commons',area:'Central campus',x:16,z:26,heading:68*DEG,pitch:-.07,star:[72,9.45,25.85],description:'Land in the rooftop garden.'},
  {name:'Bobby Dodd Stadium',area:'Grant Field',x:414,z:277,heading:0,star:[414,238.9],description:'Run to the logo at midfield.'},
  {name:'Klaus & Binary Bridge',area:'College of Computing',x:1.45,z:-268.67,heading:90.7*DEG,pitch:.1,star:[32,-268.25,7.1],description:'Follow the bridge to Klaus.'},
  {name:'McCamish Pavilion',area:'Northeast campus',x:419.8,z:-744.6,heading:176.2*DEG,pitch:-.074,star:[421,-666,23.18],description:'Visit the top of the dome.'},
  {name:'Campus Recreation Center',area:'West campus',x:-510.55,z:-87.57,heading:-85.95*DEG,pitch:.109,star:[-594,-107,49.57],description:'Fly up to the pool roof.'},
  {name:'Stamps Field',area:'West campus',x:-519,z:-230,heading:-87*DEG,star:[-636,-239.5],description:'Head for the western playing field.'},
  {name:'Burger Bowl',area:'West campus',x:-501,z:-393,heading:-66*DEG,star:[-536,-407],description:'Dash to the far side of the bowl.'},
  {name:'Kendeda Building',area:'Eco-Commons',x:-257,z:-452,heading:86*DEG,star:[-201,-453,13.06],description:'Climb above the solar panels.'},
  {name:'Tech Square',area:'Midtown',x:788.55,z:-240.3,heading:-87.6*DEG,pitch:.022,star:[734,-238],description:'Take Fifth Street toward campus.'},
  {name:'Crosland Tower',area:'Georgia Tech Library',x:187.5,z:38.1,heading:-102*DEG,pitch:.457,roof:true,star:[214,53,41.0],description:'Find the east roof edge.'},
  {name:'West Village',area:'West campus',x:-662.5,z:-552.1,heading:-123.5*DEG,pitch:-.1,star:[-696,-517,20.8],description:'Meet the skyline above the dining hall.'},
  {name:'North Avenue',area:'South campus',x:513.01,z:534.2,heading:44*DEG,pitch:.19,roof:true,star:[565,405,46.75],description:'Land on the north apartment building.'},
  {name:'Griffin Track',area:'Athletics',x:270,z:-524,heading:-88*DEG,pitch:.134,star:[157,-562],description:'Race to the western bend.'},
  {name:'Skiles Courtyard',area:'Central campus',x:108,z:118,heading:-86.3*DEG,pitch:.025,description:'Walk the quadrangle near the library.'},
  {name:'Peters Parking Deck',area:'East campus',x:358,z:-26,heading:-18*DEG,roof:true,description:'Explore the rooftop tennis courts.'},
  {name:'Russ Chandler Stadium',area:'Athletics',x:227,z:-308,heading:48*DEG,description:'Start on the infield.'},
  {name:'Bio Quad',area:'North campus',x:70.38,z:-460.87,heading:-78.7*DEG,pitch:.197,description:'Walk between the research buildings.'},
  {name:'Reck Garage',area:'Student center',x:-60,z:117,heading:175*DEG,description:'Visit the gold and white classic car.'},
  {name:'Harrison Square',area:'Historic district',x:209,z:183.5,heading:154.6*DEG,pitch:-.086,description:'Approach the tower from the north.'},
  {name:'Glenn & Towers',area:'East campus residences',x:557,z:160.24,heading:0,pitch:.122,description:'Cross the lawn toward the connector.'},
  {name:'Brittain Dining Hall',area:'East campus',x:506.11,z:244.113,heading:91.5*DEG,pitch:-.02,description:'Approach the tower from the west lawn.'},
  {name:'Mewborn Field',area:'Softball',x:405,z:-469.81,heading:-38*DEG,pitch:.09,description:'Run to home plate.'},
  {name:'Byers Tennis Complex',area:'Ken Byers',x:286.94,z:-636.41,heading:-19*DEG,pitch:.108,description:'Play on the outdoor courts.'},
  {name:'Barnes & Noble',area:'Bookstore at Technology Square',x:773.5,z:-244.25,heading:125*DEG,pitch:-.019,description:'Look across Fifth and Spring.'},
  {name:'Fifth Street Bridge',area:'Downtown Connector',x:582.4,z:-245.73,y:8.25,heading:91.25*DEG,pitch:.068,description:'Cross over the highway into Midtown.'},
  {name:'Van Leer',area:'School of Electrical and Computer Engineering',x:20.87,z:-91.75,heading:5*DEG,pitch:-.05,description:'Explore the colonnade and walkway.'},
  {name:'North Avenue Plaza',area:'North Avenue Gym and courtyard',x:527,z:509.015,heading:90*DEG,pitch:.083,description:'Climb the stairs to the gym.'},
  {name:'EcoCommons Slides',area:'EcoCommons',x:-281.158,z:-452.98,heading:-.396,pitch:.29,description:'Run forward and slide down the hill.'},
  {name:'Learning Deck',area:'EcoCommons',x:-293.97,z:-513.59,heading:Math.PI/2,pitch:.108,description:'Walk the shaded boardwalk.'},
  {name:'Hammock Garden',area:'EcoCommons',x:-371.93,z:-461.13,heading:310*DEG,pitch:.122,description:'Follow the curved path around the meadow.'},
  {name:'Unity Plaza',area:'EcoCommons',x:-394.48,z:-503.46,heading:141*DEG,pitch:.115,description:'Walk from the shaded plaza to the meadow.'},
  {name:'CODA',area:'Technology Square',x:798.13,z:-96.72,heading:87.18*DEG,pitch:.023,description:'Follow the plaza between Spring and West Peachtree.'},
  {name:'Crum & Forster',area:'Spring Street',x:781.88,z:-116.28,heading:91.2*DEG,pitch:-.08,description:'Climb the steps inside the three arches.'},
  {name:'Exhibition Hall',area:'Campus Center',x:-381.82,z:-29.01,heading:-124*DEG,pitch:-.082,description:'Climb the switchback to the balcony above the doors.'},
  {name:'The Pavilion',area:'Pathway cafés',x:-342.24,z:-33.7,heading:107.1*DEG,pitch:.038,description:'Walk the covered stretch beside the cafés.'},
  {name:'Ferst Center',area:'Robert H. Ferst Center for the Arts',x:-180.61,z:10.7,heading:16.56*DEG,pitch:-.031,description:'Visit the theater at the end of the plaza.'},
  {name:'John Lewis Student Center',area:'Campus Center',x:-97.13,z:68.88,heading:147*DEG,pitch:-.054,description:'Walk toward the entrance below the balcony.'},
  {name:'Price Gilbert Library',area:'Georgia Tech Library',x:155.04,z:73.85,heading:13.23*DEG,pitch:-.1,description:'Visit the reading room entrance near Cherry Street.'},
  {name:'Freshman Hill',area:'Bobby Dodd Way Northwest',x:337.92,z:82.7,heading:-89.66*DEG,pitch:-.024,description:'Run uphill past Fowler toward Cherry Street.'},
  {name:'Fraternity Row',area:'Frat Row · Greek houses on Fourth Street',x:404.65,z:-122.36,heading:113.9*DEG,pitch:.01,description:'Follow Fourth Street past the chapter houses.'},
  {name:'Rooftop Hoops',area:'Basketball at Peters Parking Deck',x:373.12,z:37.26,heading:-105.9*DEG,pitch:.116,roof:true,description:'Visit the basketball courts on Peters Deck.'},
]
export const start=stops[0]
export const trails:Point[][]=[
  [[242.25,282.3],[242.45,278.4],[242.61,274.5],[242.85,270.6],[242.77,266.7]],
  [[249,268],[254.5,267.3],[260,266.6],[265,265.1],[270,263.6]],
  [[236,268.1],[231.6,267.4],[227.1,266.7],[222.7,265.9],[218.4,265.2]],
  [[-16,12],[-12,9],[-8,6],[-4,3],[0,0]],
  [[8,-6],[14,-10],[19,-14],[24,-18],[29,-22]],
  [[-38,-20],[-38,-13],[-38,-6],[-38,1],[-38,8]],
  [[-32,42],[-37,45],[-42,48],[-47,51],[-52,54]],
  [[-52,59],[-56,56],[-60,53],[-64,50],[-68,47]],
  [[-71,114],[-68,116],[-65,118],[-62,120],[-59,122]],
  [[414,272],[414,265],[414,258],[414,251],[414,244]],
  [[401,211],[407,211],[413,211],[419,211],[425,211]],
  [[399,191],[405,191],[411,191],[417,191],[423,191]],
  [[-534,-233],[-543,-234],[-552,-235],[-561,-236],[-570,-237]],
  [[-589,-238],[-598,-238],[-607,-239],[-616,-239],[-625,-239]],
  [[-506,-395],[-512,-397],[-518,-400],[-524,-403],[-530,-405]],
  [[-254,-450],[-248,-450],[-242,-450],[-236,-450],[-230,-450]],
  [[260,-524.35],[250,-524.59],[240,-524.84],[230,-525.09],[220,-525.34]],
  [[231,-311],[237,-317],[243,-323],[249,-329],[255,-335]],
  [[66.4,-461.68],[62.4,-462.49],[58.4,-463.31],[54.4,-464.12],[50.4,-464.94]],
  [[770,-238],[763,-238],[756,-238],[749,-238],[742,-238]],
]
export const roofTrails:[number,number,number,number,number][]=[
  [78,24,25.1,0,-3.35],[215,41.1,40.7,0,2.3],[6,-268.59,6.7,5,.056],
  [239.5,257.57,43.52,2.03,0],[240.5,260.87,23.24,1.2,0],
]
export function nearestStop(x:number,z:number){
  let best=stops[0],dist=Infinity
  for(const s of stops){
    const d=Math.hypot(x-s.x,z-s.z)
    if(d<dist){best=s;dist=d}
  }
  return {best,dist}
}
