export const el=<T extends HTMLElement=HTMLElement>(id:string)=>document.getElementById(id)! as T
const paths:Record<string,string>={
  sound:'<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q6 7 0 14"/>',
  mute:'<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6"/>',
  pause:'<path d="M7.5 5v14m9-14v14" stroke-width="4.3"/>',
  play:'<path d="M6 4 20 12 6 20z" fill="currentColor"/>',
  full:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5"/>',
  exit:'<path d="M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5"/>',
  close:'<path d="M5 5l14 14M5 19 19 5"/>',
  center:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2" fill="currentColor"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/>',
  arrow:'<path d="M3 12h17m-6-6 6 6-6 6"/>',
  map:'<path d="m2.5 5 6-2.5 7 2.5 6-2.5V19l-6 2.5-7-2.5-6 2.5zM8.5 3v16m7-14v16"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.75"/><path d="m15.5 15.5 5 5"/>',
  pin:'<path d="M12 22C10 19 5 14 5 9a7 7 0 0 1 14 0c0 5-5 10-7 13Z"/><circle cx="12" cy="9" r="2.6"/>',
  wing:'<path d="M3 19q-2-9 8-11 8-1 10-5-1 11-11 15L5 19m2-4L16 9m-6 4h6" fill="none"/>',
  check:'<path d="m5 12 4.5 5L20 6"/>'
}
export function icon(name:string){
  return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</svg>'
}
export class Glyphs {
  strip=document.createElement('canvas')
  constructor(raw:ArrayBuffer){
    this.strip.width=16;this.strip.height=14*16
    const g=this.strip.getContext('2d')!
    g.putImageData(new ImageData(new Uint8ClampedArray(raw),16,14*16),0,0)
  }
  canvas(index:number){
    const c=document.createElement('canvas')
    c.width=c.height=16
    c.getContext('2d')!.drawImage(this.strip,0,index*16,16,16,0,0,16,16)
    return c
  }
  number(id:string,sprite:number,n:number){
    const c=el<HTMLCanvasElement>(id),digits=[sprite,10,...String(n).split('').map(Number)]
    c.width=digits.length*16-1;c.height=16
    c.setAttribute('aria-label',n+' '+id)
    const g=c.getContext('2d')!
    g.imageSmoothingEnabled=false
    for(let i=0;i<digits.length;i++)g.drawImage(this.strip,0,digits[i]*16,16,16,i*16,0,16,16)
  }
}
