import type {Core} from './game'

export function readSave(key:string){
  if(typeof window==='undefined')return null
  try{return localStorage.getItem('gt-campus/v1/'+key)}catch{return null}
}
export function save(key:string,value:string){
  if(typeof window==='undefined')return
  try{localStorage.setItem('gt-campus/v1/'+key,value)}catch{/* Private browsing may disable storage. */}
}

// The port mixes stereo at 32 kHz in blocks of 544 samples. A short queue
// decouples each block's playback time from the browser's animation frames.
export class Sound {
  context?:AudioContext
  private master?:GainNode
  private when=0
  private timer=0
  muted=readSave('mute')==='1'
  music=readSave('music')!=='0'
  paused=false
  constructor(readonly core:Core){
    const unlock=()=>this.start()
    window.addEventListener('keydown',unlock)
    window.addEventListener('pointerdown',unlock)
    document.addEventListener('visibilitychange',()=>this.sync())
  }
  start(){
    if(this.muted)return
    if(!this.context){
      const context=this.context=new AudioContext({latencyHint:'interactive'})
      this.master=context.createGain()
      this.master.gain.value=.70
      this.master.connect(context.destination)
      this.timer=window.setInterval(()=>this.pump(),24)
    }
    if(this.context.state==='suspended'&&!this.paused)this.context.resume().then(()=>this.pump())
    else this.pump()
  }
  sync(){
    if(!this.context)return
    if(this.muted||document.hidden||this.paused)this.context.suspend().catch(()=>{})
    else this.context.resume().then(()=>this.pump()).catch(()=>{})
  }
  setPaused(v:boolean){this.paused=v;this.sync()}
  toggle(){
    this.muted=!this.muted
    save('mute',this.muted?'1':'0')
    if(!this.muted)this.start()
    this.sync()
  }
  song(v:boolean){
    this.music=v
    save('music',v?'1':'0')
  }
  private pump(){
    const ctx=this.context
    if(!ctx||this.muted||this.paused||ctx.state!=='running')return
    const now=ctx.currentTime
    if(this.when<now)this.when=now+.009
    while(this.when<now+.091){
      const offset=this.core._audio_buffer(this.music?.25:0,.9)>>1
      const buffer=ctx.createBuffer(2,544,32000)
      const l=buffer.getChannelData(0),r=buffer.getChannelData(1)
      const samples=this.core.HEAP16
      for(let i=0;i<544;i++){
        l[i]=samples[offset+2*i]/32768
        r[i]=samples[offset+2*i+1]/32768
      }
      const out=ctx.createBufferSource()
      out.buffer=buffer
      out.connect(this.master!)
      out.start(this.when)
      this.when+=544/32000
    }
  }
}
