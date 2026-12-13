import * as T from 'three'
import {TOLERANCE,Visibility} from './visibility'

// Instanced batches would otherwise submit all trees and street objects in
// the surrounding blocks, including those behind the camera. Keep a margin
// for the next few metres of travel before updating the instance buffers.
export class View {
  readonly frustum=new T.Frustum()
  private matrix=new T.Matrix4()
  private eye=new T.Vector3(Infinity,Infinity,Infinity)
  private facing=new T.Quaternion()
  private sphere=new T.Sphere()
  private center=new T.Vector3()
  private scale=0
  private ratio=0
  private visibility?:Visibility
  private extent=new T.Box3()
  revision=0
  constructor(occluders?:number[][]){
    if(occluders?.length)this.visibility=new Visibility(occluders)
  }
  changed(camera:T.PerspectiveCamera,dirty:boolean){
    if(!dirty&&this.eye.distanceToSquared(camera.position)<(this.visibility?TOLERANCE**2:9)&&
       Math.abs(this.facing.dot(camera.quaternion))>.9991&&
       Math.abs(camera.fov-this.scale)<1&&this.ratio===camera.aspect)return false
    this.frustum.setFromProjectionMatrix(this.matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
    this.visibility?.update(camera)
    this.revision++
    this.eye.copy(camera.position)
    this.facing.copy(camera.quaternion)
    this.scale=camera.fov
    this.ratio=camera.aspect
    return true
  }
  box(box:T.Box3){
    const delta=(this.visibility ? .8 : 3.05)+box.getCenter(this.center).distanceTo(this.eye)*.111
    const a=box.min,b=box.max
    for(const p of this.frustum.planes){
      const {x,y,z}=p.normal
      if((x>=0?b.x:a.x)*x+(y>=0?b.y:a.y)*y+(z>=0?b.z:a.z)*z+p.constant< -delta)return false
    }
    return !this.visibility?.hidden(box)
  }
  blocked(x:number,y:number,z:number,r:number,height=r){
    if(!this.visibility)return false
    this.extent.min.set(x-r,y-height,z-r)
    this.extent.max.set(x+r,y+height,z+r)
    return this.visibility.hidden(this.extent)
  }
  sees(x:number,y:number,z:number,r:number,keep=0){
    const dx=this.eye.x-x,dy=this.eye.y-y,dz=this.eye.z-z,d=dx*dx+dy*dy+dz*dz
    if(d<keep*keep)return true
    this.sphere.center.set(x,y,z)
    this.sphere.radius=r+3.05+Math.sqrt(d)*.111
    return this.frustum.intersectsSphere(this.sphere)
  }
}
