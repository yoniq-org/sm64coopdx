import {Sound,save,readSave} from './audio'
import {Rig} from './camera'
import {Player,Warp} from './game'
import {Guide} from './geo'
import {Command,Input} from './input'
import {el,Glyphs,icon} from './interface'
import {CampusMap} from './map'
import {start,stops} from './places'
import {Prizes} from './prizes'

export type Quality='high'|'medium'|'low'|'auto'
type Screen='game'|'pause'|'map'|'travel'
const moves=[
  ['WASD','Move'],['Drag','Look around'],['Space','Jump'],['X','Punch or dive'],
  ['Z / Shift','Crouch'],['Z in air','Ground pound'],['Z + jump','Long jump'],['F','Fly or boost'],
  ['C','Center camera'],['Wheel','Zoom'],['M','Campus map'],['R','Respawn'],
]
export class HUD {
  screen:Screen='game'
  input:Input
  glyphs:Glyphs
  map:CampusMap
  private timer=0
  private touched=0
  private flight=false
  private last:Warp=start
  private resetAt=0
  constructor(canvas:HTMLCanvasElement,readonly player:Player,readonly rig:Rig,readonly sound:Sound,readonly prizes:Prizes,
              hud:ArrayBuffer,guide:Guide,sheets:HTMLImageElement[],readonly warp:(w:Warp,intro:boolean)=>Promise<void>,
              quality:(q:Quality)=>void){
    this.glyphs=new Glyphs(hud)
    this.input=new Input(canvas,rig,c=>this.command(c))
    this.map=new CampusMap(player,rig,prizes,this.glyphs,guide,sheets,w=>this.travel(w),
      notice=>{this.change('game');this.message(notice)})
    for(const i of document.querySelectorAll<HTMLElement>('[data-icon]'))i.innerHTML=icon(i.dataset.icon!)
    for(const i of document.querySelectorAll<HTMLElement>('.wing'))i.innerHTML=icon('wing')
    el('map-glyph').innerHTML=icon('map')
    el('map-close').innerHTML=el('resume-x').innerHTML=icon('close')
    el('star-glyph').append(this.glyphs.canvas(13))
    el('coin-glyph').append(this.glyphs.canvas(11))
    el('pause').innerHTML=icon('pause')
    el('controls').innerHTML=moves.map(([k,move])=>'<div><kbd>'+k+'</kbd>'+move+'</div>').join('')
    el('sound').onclick=el('audio-pref').onclick=()=>this.command('sound')
    el('pause').onclick=()=>this.command('quit')
    el('radar').onclick=el('open-map').onclick=()=>this.command('map')
    el('music-pref').onclick=()=>{sound.song(!sound.music);this.updateSound()}
    el('fullscreen').onclick=()=>this.command('full')
    document.addEventListener('fullscreenchange',()=>this.updateFull())
    this.updateFull();this.updateSound()
    el('resume-x').onclick=el('resume').onclick=el('map-close').onclick=()=>this.change('game')
    el('menu').onclick=e=>{if(e.target===el('menu'))this.change('game')}
    el('return').onclick=()=>this.travel(start)
    el('show-credits').onclick=()=>this.credits(true)
    el('credit-back').onclick=()=>this.credits(false)
    el('reset').onclick=()=>{
      if(performance.now()-this.resetAt<3500&&this.resetAt>0){
        this.prizes.reset();this.sync();this.resetAt=0
        this.change('game');this.message('Collectibles reset')
      }else{
        this.resetAt=performance.now()
        el('reset').textContent='Press again to reset'
        setTimeout(()=>{el('reset').textContent='Reset collectibles'},3500)
      }
    }
    const pref=el<HTMLSelectElement>('quality')
    pref.value=readSave('quality')||'auto'
    pref.onchange=()=>{save('quality',pref.value);quality(pref.value as Quality)}
    prizes.onGrab=p=>{
      this.sync()
      if(p.star)this.message(this.prizes.stars===16?'All 16 stars collected!':'★   '+p.name+'   •   '+this.prizes.stars+'/16')
      else if(this.prizes.coins===125)this.message('All 125 coins collected!')
      const counter=el(p.star?'stars':'coins')
      counter.animate([{transform:'scale(1.15)'},{transform:'scale(1)'}],{duration:230,easing:'ease-out'})
    }
    this.sync()
    this.map.mini()
    el('hud').hidden=false
  }
  private sync(){
    const p=this.prizes
    this.glyphs.number('coins',11,p.coins)
    this.glyphs.number('stars',13,p.stars)
    el('found-stars').textContent=p.stars+' / '+p.all.filter(a=>a.star).length
    el('found-coins').textContent=p.coins+' / '+p.all.filter(a=>!a.star).length
  }
  message(text:string){
    const b=el('toast')
    window.clearTimeout(this.timer)
    b.textContent=text;b.hidden=false
    this.timer=window.setTimeout(()=>{b.hidden=true},2600)
  }
  private credits(visible:boolean){
    el('pause-view').hidden=visible
    el('credits').hidden=!visible
    el('panel').scrollTop=0
  }
  private updateFull(){
    el('fullscreen').hidden=!document.fullscreenEnabled
    el('fullscreen').innerHTML=icon(document.fullscreenElement?'exit':'full')
    el('fullscreen').setAttribute('aria-label',document.fullscreenElement?'Exit fullscreen':'Enter fullscreen')
  }
  private updateSound(){
    const mute=this.sound.muted
    el('sound').innerHTML=icon(mute?'mute':'sound')
    el('sound').setAttribute('aria-label',mute?'Enable sound':'Mute sound')
    el('audio-pref').setAttribute('aria-pressed',String(!mute))
    el('music-pref').setAttribute('aria-pressed',String(this.sound.music))
  }
  private async travel(w:Warp){
    if(this.screen==='travel')return
    this.change('travel')
    try{
      await this.warp(w,w===start)
      this.last=w
      this.change('game')
      this.message((w as {name?:string}).name||'Arrived')
      this.input.used=false;this.touched=0
    }catch(err){
      console.warn(err)
      await this.warp(start,true)
      this.last=start
      this.change('game');this.message('Returned to Tech Tower')
    }
  }
  private command(k:Command){
    switch(k){
      case 'sound':
        this.sound.toggle();this.updateSound()
        if(this.screen==='game')el('game').focus()
        break
      case 'full':
        if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})
        else document.documentElement.requestFullscreen().catch(()=>{})
        break
      case 'home':this.travel(this.last);break
      case 'map':
        if(this.screen!=='travel')this.change(this.screen==='map'?'game':'map')
        break
      case 'quit':
      case 'help':
        if(this.screen==='travel')return
        if(this.screen==='pause'&&!el('credits').hidden)this.credits(false)
        else this.change(this.screen==='game'?'pause':'game')
        break
      case 'flight':this.input.launch=true;this.input.use();break
      case 'face':this.input.face=true;this.input.use();break
    }
  }
  interrupt(lost:boolean){
    this.input.interrupted=lost
    this.input.blocked=lost||this.screen!=='game'
    this.input.clear()
    this.sound.setPaused(this.input.blocked)
  }
  change(screen:Screen){
    this.screen=screen
    this.interrupt(this.input.interrupted)
    el('menu').hidden=screen!=='pause'
    el('hud').hidden=screen!=='game'
    this.credits(false)
    if(screen==='map')this.map.open()
    else this.map.close()
    if(screen==='game')el('game').focus({preventScroll:true})
    if(screen==='travel'){
      el('load-status').textContent='Traveling…'
      el('loading').hidden=false
    }else el('loading').hidden=true
  }
  update(t:number){
    this.map.mini()
    if(this.input.used&&!this.touched)this.touched=t
    el('hints').classList.toggle('quiet',this.player.flying||(this.touched>0&&t-this.touched>5))
    if(this.flight!==this.player.flying){
      this.flight=this.player.flying
      el('flight').hidden=!this.flight
    }
  }
}
