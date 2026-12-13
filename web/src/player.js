import * as T from 'three'
import {angle,bytes,units} from './physics.js'

const skeleton = [
  [-1,0,0,0],[0,0,0,0],[1,68,0,0],[2,87,0,0],
  [2,67,-10,79],[4,0,0,0],[5,65,0,0],[6,60,0,0],
  [2,68,-10,-79],[8,0,0,0],[9,65,0,0],[10,60,0,0],
  [1,13,-8,42],[12,0,0,0],[13,89,0,0],[14,67,0,0],
  [1,13,-8,-42],[16,0,0,0],[17,89,0,0],[18,67,0,0]
]
const palette = [0x1759ff,0xff1722,0xffffff,0x943b19,0xffbc78,0x721d10]
const up = new T.Vector3(0,1,0)
const normal = new T.Vector3()

export async function makePlayer(scene) {
  const [data,face,wing] = await Promise.all([bytes('player.bin'),new T.TextureLoader().loadAsync('face.png'),new T.TextureLoader().loadAsync('wing.png')])
  const view = new DataView(data)
  const group = new T.Group()
  const nodes = []
  const tilt = new T.Group()
  const eyes = []
  const hands = []
  const materials = palette.map(color=>new T.MeshLambertMaterial({color}))
  for (let i=0;i<7;i++) {
    const map=face.clone()
    map.colorSpace=T.SRGBColorSpace
    map.magFilter=T.LinearFilter
    map.minFilter=T.LinearFilter
    map.offset.x=i/7
    map.repeat.x=1/7
    map.needsUpdate=true
    materials.push(new T.MeshLambertMaterial({map}))
  }
  for (const [parent,x,y,z] of skeleton) {
    let node=new T.Group()
    node.position.set(x,y,z)
    if(nodes.length===2){
      nodes[parent].add(tilt)
      tilt.add(node)
    }else (nodes[parent]||group).add(node)
    nodes.push(node)
  }
  let cursor=0
  while (cursor<data.byteLength) {
    const part=view.getUint8(cursor),mat=view.getUint8(cursor+1),count=view.getUint16(cursor+2,true)
    cursor+=4
    const geo=new T.BufferGeometry()
    const pos=[],norm=[],uv=[]
    for (let i=0;i<count;i++,cursor+=14){
      for(let j=0;j<3;j++){
        pos.push(view.getInt16(cursor+j*2,true))
        norm.push(view.getInt8(cursor+10+j)/127)
      }
      const u=(view.getInt16(cursor+6,true)/32+.5)/32
      const v=(view.getInt16(cursor+8,true)/32+.5)/32
      uv.push(T.MathUtils.clamp(u,.016,.984),1-v)
    }
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    geo.setAttribute('normal',new T.Float32BufferAttribute(norm,3))
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    const mesh=new T.Mesh(geo,materials[mat])
    const joint=part===20?7:part===21?11:part
    nodes[joint].add(mesh)
    if(mat===10)eyes.push(mesh)
    if(joint===7||joint===11)hands.push([mesh,part>=20])
  }
  wing.colorSpace=T.SRGBColorSpace
  const feathers=new T.MeshLambertMaterial({map:wing,alphaTest:.4,side:T.DoubleSide})
  const wings=[]
  for(const sign of [-1,1]){
    const pivot=new T.Group()
    pivot.position.set(142,-51,sign*126)
    pivot.rotation.set(-sign*.384,sign*.698,-2.356,'YXZ')
    const plane=new T.Mesh(new T.PlaneGeometry(211,212).translate(0,106,0),feathers)
    pivot.add(plane)
    nodes[3].add(pivot)
    wings.push(plane)
  }
  scene.add(group)
  const shadow=new T.Mesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),new T.ShaderMaterial({
    transparent:true, depthWrite:false, polygonOffset:true,polygonOffsetFactor:-2,
    vertexShader:'varying vec2 coords;void main(){coords=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 coords;void main(){float d=length(coords-.5);gl_FragColor=vec4(.055,.039,.078,.49*(1.-smoothstep(.24,.5,d)));}'
  }))
  scene.add(shadow)
  return {group, update(prev,f,a) {
    const interp=i=>prev[i]+(f[i]-prev[i])*a
    const rot=i=>(prev[i]+(((f[i]-prev[i]+32768)&65535)-32768)*a)*angle
    group.position.set(interp(0),interp(1),interp(2))
    group.rotation.set(rot(3),rot(4),rot(5),'YXZ')
    group.scale.set(interp(6),interp(7),interp(8)).multiplyScalar(.25/units)
    nodes[0].position.set(interp(27),interp(28),interp(29))
    for(let i=0;i<20;i++){
      const j=30+3*i
      nodes[i].rotation.set(rot(j),rot(j+1),rot(j+2),'ZYX')
    }
    if(f[22]===64)tilt.rotation.set(rot(13),rot(14),rot(12),'YXZ')
    else tilt.rotation.set(0,0,0)
    for(const [mesh,open] of hands) mesh.visible=open===(f[18]===1)
    wings.forEach((wing,i)=>{
      wing.visible=!!f[90]
      wing.rotation.x=(i?1:-1)*Math.cos(performance.now()*.012)*.31
    })
    const blink=(performance.now()/40)%107
    for(const m of eyes)m.material=materials[f[19]===3||blink<2?12:blink<3?11:10]
    shadow.position.set(interp(9),interp(15)+.022,interp(11))
    shadow.quaternion.setFromUnitVectors(up,normal.set(f[24],f[25],f[26]).normalize())
    shadow.scale.setScalar(Math.max(.7,1.56-(f[10]-f[15])*.15))
  }}
}

const voices={0:86,1:85,2:84,3:119,4:88,5:89,6:90,7:91,8:92,9:93,10:94,11:95,13:97,14:98,15:99,17:87,19:122,30:86,31:84,34:91,36:85,43:88,44:108,45:109,48:100,55:110}

export class AudioBus {
  constructor(core) {
    this.clips=new Map()
    this.muted=false
    this.data=bytes('effects.bin')
    core.onSound=(bank,id)=>{
      if(bank===2)this.play(voices[id],.73)
      if(bank!==0)return
      if(id<8)this.play(0,.28,1.28)
      else if(id<40)this.play(id>=24&&id<32?5:6+(id%8),id<16?.51:.26,id<16?.82:1.05+Math.random()*.16)
      else if(id>=96&&id<=103)this.play(5,.65)
      else if([53,68,89].includes(id))this.play(2,.6)
    }
  }
  async enable(){
    if(!window.AudioContext) return
    if(this.ctx){if(this.ctx.state==='suspended')this.ctx.resume();return}
    this.ctx=new AudioContext()
    await this.ctx.resume()
    const data=await this.data, view=new DataView(data)
    for(let i=0;i<data.byteLength;){
      const id=view.getUint32(i,true),size=view.getUint32(i+4,true)
      const pcm=new Int16Array(data,i+8,size/2)
      const clip=this.ctx.createBuffer(1,pcm.length,24000)
      const dest=clip.getChannelData(0)
      for(let j=0;j<pcm.length;j++)dest[j]=pcm[j]/32768
      this.clips.set(id,clip)
      i+=8+size
    }
  }
  play(id,vol=1,rate=1) {
    if(this.muted||!this.clips.has(id))return
    const s=this.ctx.createBufferSource(),g=this.ctx.createGain()
    s.buffer=this.clips.get(id)
    s.playbackRate.value=rate
    g.gain.value=vol
    s.connect(g).connect(this.ctx.destination)
    s.start()
  }
}
