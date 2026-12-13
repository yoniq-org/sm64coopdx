// World coordinates are metres, +X east, +Y up, +Z south. Geography on disk
// is in decimetres. CoopDX uses 100 units per metre around a moving origin.
export type Point = [number, number]
export type V = [number, number, number]
export type Shape = { xy: Point[], holes?: Point[][] }
export type Building = Shape & {
  id: string, n?: string, t: string, base: number, bottom: number, top: number, h: number,
  cp?: number, part?: number, of?: string, hp?: number, bm?: string, mh?: number,
  lv?: number, rs?: string, rh?: number, am?: string, rc?: string, bc?: string,
  lower?: Shape[], soffit?: number
  roof?: {nodes:V[],faces:number[][]}
}
export type Road = Shape & {
  id: string, n?: string, k: string, w: number, deck?: number[], span?: string, s?: string, br?: number,
  fw?: string, tn?: number, ly?: number, ln?: number, ow?: number
}
export type Area = Shape & {id: string, k: string, n?: string, tg?: string}
export type Data = {
  buildings: Building[], roads: Road[], areas: Area[], barriers: (Shape & {k: string,h?: number,runs?:Point[][]})[],
  canopy: [number,number,number,number][], gardens: [string, Point[]][],
  stops: {x:number,z:number,d:number}[], busstops: {x:number,z:number}[],
  props: {k:string,x:number,z:number}[], pois: {n:string,k:string,x:number,z:number}[],
  campus: Point[][]
  commons:{garden:Point[],plaza:Point[],gallery:Point[]}
}
export const X0=-2400, Z0=-2720, X1=3680, Z1=2640, NX=1217, NZ=1073, TILE=160
export const width=X1-X0, depth=Z1-Z0
export const TAU=Math.PI*2, DEG=Math.PI/180, NORTH=0
export const clamp=(x:number,lo:number,hi:number)=>Math.max(lo,Math.min(hi,x))
export const lerp=(a:number,b:number,t:number)=>a+(b-a)*t
export const angleDiff=(a:number,b:number)=>Math.atan2(Math.sin(b-a),Math.cos(b-a))
export const mixAngle=(a:number,b:number,t:number)=>a+angleDiff(a,b)*t
export function hashId(text:string){
  let a=2166136261
  for(let i=0;i<text.length;i++) a=Math.imul(a^text.charCodeAt(i),16777619)
  return a>>>0
}
export function random(seed:number) {
  let n=seed>>>0
  return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0; return n/4294967296}
}
export const key=(a:number,b:number)=>a*4096+b
export const toM=(p:Point):Point=>[p[0]*.1,p[1]*.1]
export function bounds(points:Point[]) {
  let l=Infinity,t=Infinity,r=-Infinity,b=-Infinity
  for(const [x,z] of points){l=Math.min(l,x);t=Math.min(t,z);r=Math.max(r,x);b=Math.max(b,z)}
  return {l,t,r,b,x:(l+r)*.5,z:(t+b)*.5,w:r-l,d:b-t}
}
export function area(path:Point[]){
  let a=0
  for(let i=0,j=path.length-1;i<path.length;j=i++)a+=path[j][0]*path[i][1]-path[i][0]*path[j][1]
  return a*.5
}
export function inside(x:number,z:number,path:Point[]){
  let on=false
  for(let i=0,j=path.length-1;i<path.length;j=i++){
    const [xi,zi]=path[i], [xj,zj]=path[j]
    if((zi>z)!==(zj>z) && x<(xj-xi)*(z-zi)/(zj-zi)+xi) on=!on
  }
  return on
}
export function distanceTo(x:number,z:number,p:Point,q:Point) {
  const dx=q[0]-p[0], dz=q[1]-p[1], dd=dx*dx+dz*dz
  const t=dd?clamp(((x-p[0])*dx+(z-p[1])*dz)/dd,0,1):0
  return Math.hypot(x-p[0]-dx*t,z-p[1]-dz*t)
}

export class Land {
  constructor(readonly data:Int16Array){
    if(data.length!==NX*NZ)throw new Error('Terrain grid size mismatch')
  }
  at(x:number,z:number) {
    const u=clamp((x-X0)*.2,0,NX-1), v=clamp((z-Z0)*.2,0,NZ-1)
    const i=Math.min(NX-2,Math.floor(u)), j=Math.min(NZ-2,Math.floor(v))
    const s=j*NX+i, a=this.data[s],b=this.data[s+1],c=this.data[s+NX],d=this.data[s+NX+1]
    const f=u-i,g=v-j
    return (f+g<1?a+(b-a)*f+(c-a)*g:d+(c-d)*(1-f)+(b-d)*(1-g))*.01
  }
}
// Stable tile identifiers for the run-time meshes and the offline modeler.
export enum Skin {
  Solid, Brick, Stucco, Slate, Concrete, Metal, Stone, Glass,
  OldBrick, OldDouble, OldArched, Dorm, GoldBrick, Classroom, Laboratory, Warehouse,
  Modern, Curtain, Strip, LowerGlass, Garage, Porch, Office, Hospital,
  RedTile, RowHouse, Vertical, BrickDoor, PaleDoor, DarkDoor, WhiteDoor, Grid,
  Louver, Railing, Fence, SeatsBlue, SeatsGold, Deck, Track, Wood,
  Roof, Stadium, Mural, Score, Icon, Banner, Stop, Bus,
  Leaves, Grass, Flag, Water, Solar, Light, Road, Stair, Binary, Spray, Reck, Checker, Paving, Pennant, PennantBack,
  Shop,
  // Signs reference their own atlas with per-vertex UVs.
  Sign=64
}
export const LABEL_COLS=8, LABEL_ROWS=48
export type Place = {n:string,x:number,z:number,tag?:string}
export type Guide = {places:Place[], near:string[], counts:Record<string,number>, occluders?:number[][],lamps?:number[][],slides:number[]}
