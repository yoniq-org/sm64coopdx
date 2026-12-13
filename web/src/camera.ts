import * as T from 'three'
import {Player} from './game'
import {clamp, lerp, mixAngle} from './geo'

const steps=[.39,.56,.74,.92,1.068,1.22,1.329,1.414,1.486,1.535,1.56]
export class Rig {
  heading=0
  pitch=.23
  range=5.9
  length=5.9
  opener=false
  private intro=0
  private avoid=0
  private climb=0
  private anchor=new T.Vector3()
  private offset=new T.Vector3()
  private goal=new T.Vector3()
  private look=new T.Vector3()
  constructor(readonly camera:T.PerspectiveCamera){}
  reset(heading:number,intro=false){
    this.heading=heading
    this.pitch=.23;this.length=this.range
    this.opener=intro
    this.intro=+intro
    this.avoid=this.climb=0
  }
  turn(dx:number,dy:number){
    this.opener=false
    this.heading+=dx
    this.pitch=clamp(this.pitch+dy,-.59,1.16)
  }
  zoom(d:number){this.opener=false;this.range=clamp(this.range+d,3.5,12.4)}
  update(player:Player,p:{x:number,y:number,z:number},dt:number){
    const fly=player.flying
    if(fly){
      this.heading=mixAngle(this.heading,player.facing,1-Math.exp(-dt*8.5))
      this.opener=false
    }
    this.intro=lerp(this.intro,Number(this.opener),1-Math.exp(-dt*4.6))
    this.climb=lerp(this.climb,fly?clamp(player.state[17]/22000,-.488,.419):0,1-Math.exp(-dt*6.9))
    const yaw=this.heading
    const pitch=(fly?.32:this.pitch)-this.climb
    const cam=this.camera
    const portrait=cam.aspect<.82
    const flat=cam.aspect>2.15
    const reach=fly?9.5:this.range*(flat?1.14:1)
    const dist=lerp(reach,portrait?7.8:6.34,this.intro)
    const height=lerp(fly?.98:1.125,1.13,this.intro)
    this.anchor.set(p.x,p.y+height,p.z)
    const dx=-Math.sin(yaw),dz=Math.cos(yaw)
    const ask=lerp(pitch,portrait?.112:.058,this.intro)
    const backY=player.land.at(p.x+dx*dist,p.z+dz*dist)+.41
    const low=Math.asin(clamp((backY-this.anchor.y)/dist,-1,.75))
    const desired=Math.max(low,ask)
    const safe=(angle:number)=>{
      const cosine=Math.cos(angle)
      const d=dist*cosine
      const f=player.collision.sweep(p.x,this.anchor.y,p.z,dx*d,dist*Math.sin(angle),dz*d)
      return f<1?Math.max(.26,f*dist-.059):dist
    }
    // Pivot up when backed into a wall or corner. The sweep is tested at
    // each candidate angle so a low ceiling remains a real obstruction.
    const comfort=Math.min(dist*.83,4.15)
    let angle=desired,best=safe(desired)
    if(best<comfort){
      for(const candidate of steps){
        if(candidate<=desired)continue
        const d=safe(candidate)
        if(d>best+.06){best=d;angle=candidate}
        if(best>=comfort)break
      }
    }
    // Retreat from an obstruction immediately, lower the boom gradually
    // as space opens up. Keeping yaw fixed avoids reversing movement input.
    const delta=angle-desired
    this.avoid=delta>this.avoid?delta:lerp(this.avoid,delta,1-Math.exp(-dt*5.8))
    if(this.avoid-delta>.006){
      const ease=Math.min(1.56,desired+this.avoid)
      const d=safe(ease)
      if(d>Math.min(2.7,best*.68)){angle=ease;best=d}
      else this.avoid=delta
    }
    const rise=Math.sin(angle),reachXZ=Math.cos(angle)
    this.offset.set(dx*reachXZ,rise,dz*reachXZ)
    this.length=best<this.length?best:lerp(this.length,best,1-Math.exp(-dt*9.5))
    this.goal.copy(this.anchor).addScaledVector(this.offset,this.length)
    this.goal.y=Math.max(this.goal.y,player.land.at(this.goal.x,this.goal.z)+.33)
    this.look.copy(this.anchor)
    // At the terrain limit, raising the target lets a player look up the
    // face of a tower without burying the camera or diving into the avatar.
    const lift=clamp(low-ask,0,.38)*this.length*.69
    this.look.y+=lerp((fly?.015:.161)+lift,portrait?2.28:2.035,this.intro)*Math.min(1,this.length/5.7)
    cam.position.copy(this.goal)
    cam.lookAt(this.look)
    const fov=lerp(portrait?69:58,fly?69:portrait?74:69,fly?1:this.intro)
    if(Math.abs(fov-cam.fov)>.04){cam.fov=fov;cam.updateProjectionMatrix()}
    cam.updateMatrixWorld(true)
  }
}
