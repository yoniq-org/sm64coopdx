import {ATTACK,Control,CROUCH,JUMP,Player,rest} from './game'
import {Rig} from './camera'
import {clamp} from './geo'

export type Command='map'|'quit'|'home'|'flight'|'sound'|'full'|'face'|'help'
const commands:Record<string,Command>={
  KeyM:'map',Escape:'quit',KeyR:'home',KeyF:'flight',KeyV:'sound',KeyC:'face',KeyH:'help',KeyP:'quit',Enter:'quit'
}
const actions:Record<string,number>={Space:JUMP,KeyX:ATTACK,KeyJ:ATTACK,KeyZ:CROUCH,ShiftLeft:CROUCH,ShiftRight:CROUCH}
const controls=['KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyQ','KeyE',...Object.keys(actions)]
const dead=(v:number)=>Math.abs(v)<.15?0:Math.sign(v)*(Math.abs(v)-.15)/.85

export class Input {
  private keys=new Set<string>()
  private tap=0
  private action=new Map<number,number>()
  private touch={x:0,y:0}
  private pad?:Gamepad
  private previous=0
  private aim?:{id:number,x:number,y:number}
  private joystick?:{id:number,x:number,y:number}
  private released=new Map<string,number>()
  launch=false
  blocked=false
  interrupted=false
  used=false
  face=false
  constructor(readonly canvas:HTMLCanvasElement,readonly rig:Rig,readonly command:(k:Command)=>void){
    const stick=document.getElementById('stick')!
    const thumb=document.getElementById('thumb')!
    window.addEventListener('keydown',e=>{
      if(this.interrupted||e.ctrlKey||e.metaKey||e.altKey)return
      const typing=e.target instanceof HTMLInputElement&&e.target.type==='search'
      if(typing&&e.code!=='Escape')return
      if(e.code==='Enter'&&(e.target instanceof HTMLButtonElement||typing))return
      if(e.code==='Space'&&this.blocked)return
      if(e.repeat){if(controls.includes(e.code)&&!this.blocked)e.preventDefault();return}
      if(commands[e.code]){
        e.preventDefault()
        if(!this.blocked||['quit','map','sound','help'].includes(commands[e.code]))this.command(commands[e.code])
        return
      }
      if(this.blocked||!controls.includes(e.code))return
      e.preventDefault()
      this.use()
      this.keys.add(e.code)
      if(actions[e.code])this.tap|=actions[e.code]
    })
    window.addEventListener('keyup',e=>this.keys.delete(e.code))
    window.addEventListener('blur',()=>this.clear())
    canvas.addEventListener('contextmenu',e=>e.preventDefault())
    canvas.addEventListener('pointerdown',e=>{
      if(this.blocked)return
      canvas.focus({preventScroll:true})
      canvas.setPointerCapture(e.pointerId)
      this.aim={id:e.pointerId,x:e.clientX,y:e.clientY}
    })
    canvas.addEventListener('pointermove',e=>{
      if(!this.aim||e.pointerId!==this.aim.id||this.blocked)return
      const f=e.pointerType==='touch'?.0065:.0046
      this.rig.turn((e.clientX-this.aim.x)*f,(e.clientY-this.aim.y)*f)
      this.aim.x=e.clientX;this.aim.y=e.clientY
      this.used=true
    })
    canvas.addEventListener('wheel',e=>{
      if(!this.blocked){this.rig.zoom(e.deltaY*.0054);e.preventDefault()}
    },{passive:false})
    const moveStick=(e:PointerEvent)=>{
      if(!this.joystick||this.joystick.id!==e.pointerId)return
      const dx=e.clientX-this.joystick.x,dy=e.clientY-this.joystick.y
      const max=stick.clientWidth*.306
      const s=1/Math.max(max,Math.hypot(dx,dy))
      this.touch={x:dx*s,y:-dy*s}
      thumb.style.transform='translate('+dx*s*max+'px,'+dy*s*max+'px)'
    }
    stick.addEventListener('pointerdown',e=>{
      if(this.blocked)return
      this.use()
      const b=stick.getBoundingClientRect()
      stick.setPointerCapture(e.pointerId)
      this.joystick={id:e.pointerId,x:b.left+b.width*.5,y:b.top+b.height*.5}
      moveStick(e)
    })
    stick.addEventListener('pointermove',moveStick)
    for(const button of document.querySelectorAll<HTMLElement>('[data-action]')){
      button.addEventListener('pointerdown',e=>{
        if(this.blocked)return
        e.preventDefault()
        button.setPointerCapture(e.pointerId)
        const cmd=button.dataset.action!
        if(cmd==='fly'){this.command('flight');return}
        this.use()
        const mask=cmd==='jump'?JUMP:cmd==='dive'?ATTACK:CROUCH
        this.tap|=mask;this.action.set(e.pointerId,mask)
        button.classList.add('held')
      })
      button.addEventListener('lostpointercapture',()=>button.classList.remove('held'))
    }
    const release=(e:PointerEvent)=>{
      if(this.aim?.id===e.pointerId)this.aim=undefined
      if(this.joystick?.id===e.pointerId){
        this.joystick=undefined
        this.touch={x:0,y:0}
        thumb.style.transform=''
      }
      this.action.delete(e.pointerId)
    }
    window.addEventListener('pointerup',release)
    window.addEventListener('pointercancel',release)
  }
  use(){this.used=true;this.rig.opener=false}
  clear(){
    this.keys.clear();this.touch={x:0,y:0};this.tap=0;this.launch=false;this.face=false
    this.aim=this.joystick=undefined;this.action.clear()
    document.getElementById('thumb')!.style.transform=''
    document.querySelectorAll('.held').forEach(e=>e.classList.remove('held'))
  }
  private allowPad=true
  padInput(){
    if(!this.allowPad||!navigator.getGamepads)return
    try{
      this.pad=Array.from(navigator.getGamepads()).find(p=>p?.connected)??undefined
    }catch{
      // Browsers can deny Gamepad access on an HTTP LAN or in an iframe.
      this.allowPad=false;this.pad=undefined;this.previous=0
      return
    }
    const buttons=this.pad?.buttons
    if(!buttons){this.previous=0;return}
    let now=0
    for(let i=0;i<Math.min(buttons.length,16);i++)if(buttons[i].pressed)now|=1<<i
    const pressed=now&~this.previous
    if(pressed&(1<<9))this.command('quit')
    if(pressed&(1<<8))this.command('map')
    if(!this.blocked){
      if(pressed&(1<<3))this.command('flight')
      if(pressed&(1<<5))this.command('face')
      if(pressed&1)this.tap|=JUMP
      if(pressed&6)this.tap|=ATTACK
    }
    this.previous=now
  }
  read(m:Player):Control {
    if(this.blocked)return rest
    const k=(code:string)=>Number(this.keys.has(code))
    const axis=(i:number)=>dead(this.pad?.axes[i]??0)
    let x=k('KeyD')-k('KeyA')+this.touch.x+axis(0)
    let y=k('KeyW')-k('KeyS')+this.touch.y-axis(1)
    const yaw=k('ArrowRight')+k('KeyE')-k('ArrowLeft')-k('KeyQ')+axis(2)
    const pitch=k('ArrowDown')-k('ArrowUp')+axis(3)
    if(Math.abs(yaw)+Math.abs(pitch)>.001)this.rig.turn(yaw*.062,pitch*.042)
    if(this.face){
      this.rig.heading=m.facing;this.rig.pitch=.22
      this.face=false
    }
    let mask=this.tap;this.tap=0
    for(const s of this.keys)mask|=actions[s]||0
    for(const value of this.action.values())mask|=value
    if(this.previous&1)mask|=JUMP
    if(this.previous&6)mask|=ATTACK
    if(this.previous&((1<<4)|(1<<6)|(1<<7)))mask|=CROUCH
    const launch=this.launch;this.launch=false
    if(Math.hypot(x,y)>.08||mask||launch)this.use()
    const s=64/Math.max(1,Math.hypot(x,y))
    return {x:x*s,y:y*s,mask,launch}
  }
}
