import {clamp,Guide,Place,Point,X0,X1,Z0,Z1,width,depth} from './geo'
import {Player,Warp} from './game'
import {Rig} from './camera'
import {Prizes} from './prizes'
import {nearestStop,stops,Stop} from './places'
import {el,Glyphs,icon} from './interface'

const shortPlace=(n:string)=>({
  'Campus Recreation Center':'CRC',
  'Klaus & Binary Bridge':'Binary Bridge',
  'Russ Chandler Stadium':'Russ Chandler',
  'Kendeda Building':'Kendeda',
  'McCamish Pavilion':'McCamish',
  'Peters Parking Deck':'Peters Deck',
  'Bobby Dodd Stadium':'Bobby Dodd',
  'Kessler Campanile':'Campanile',
  'Barnes & Noble':'Bookstore',
  'Harrison Square':'Harrison Sq',
  'John Lewis Student Center':'Student Ctr',
  'Price Gilbert Library':'Price Gilbert',
  'Fraternity Row':'Frat Row',
  'Exhibition Hall':'Exhibition',
  'Rooftop Hoops':'Hoops',
  'Skiles Courtyard':'Skiles',
  'EcoCommons Slides':'Slides',
  'Hammock Garden':'Hammocks',
  'Crum & Forster':'Crum & F.',
  'Brittain Dining Hall':'Brittain',
  'North Avenue Plaza':'N. Ave Plaza',
  'Fifth Street Bridge':'Fifth St',
  'Byers Tennis Complex':'Byers Tennis',
  'Bank of America Plaza':'BofA Plaza',
  'One Atlantic Center':'One Atlantic',
  'Truist Plaza Building':'Truist Plaza',
  '191 Peachtree Tower':'191 Peachtree',
  'Glenn & Towers':'Glenn/Towers',
} as Record<string,string>)[n]??n

export async function mapImage(name:string){
  const image=new Image()
  image.src='assets/'+name+'.png'
  await image.decode()
  return image
}
type Ctx=CanvasRenderingContext2D
type Destination=Warp&{name:string}
const clean=(n:string)=>n.toLowerCase().normalize('NFKD').replace(/[.,’'\-\u0300-\u036f]/g,'').replaceAll('&','and')
const aliases:Record<string,string[]>={
  'Tech Tower':['Lettie Pate Whitehead Evans Administration Building'],
  'Clough Commons':['CULC','Clough Undergraduate Learning Commons'],
  'Campus Recreation Center':['CRC','Aquatic Center'],
  'Klaus & Binary Bridge':['KACB','Klaus Advanced Computing Building'],
  'Van Leer':['ECE'],
  'EcoCommons Slides':['Eco Commons'],
  'John Lewis Student Center':['Student Centre','Tech Rec'],
  'Fifth Street Bridge':['5th Street Bridge','5th St'],
  'Reck Garage':['Ramblin Reck','Ramblin Wreck'],
  'Ferst Center':['Theater','Theatre'],
  'North Avenue':['North Ave Apartments','North Ave East'],
  'Tech Square':['Technology Square'],
  'Peters Parking Deck':['Peters Deck'],
}
function match(s:Stop,q:string){
  return clean(s.name+' '+s.area).includes(q)||clean(shortPlace(s.name)).includes(q)||
    aliases[s.name]?.some(n=>clean(n).includes(q))
}
function pointer(g:Ctx,x:number,z:number,heading:number,size:number){
  g.save();g.translate(x,z);g.rotate(heading);g.scale(size,size)
  g.strokeStyle='#14243a';g.lineWidth=.29;g.lineJoin='round';g.fillStyle='#ffcf47'
  g.beginPath();g.moveTo(0,-1.13);g.lineTo(.76,.93);g.lineTo(0,.58);g.lineTo(-.76,.93);g.closePath();g.stroke();g.fill()
  g.restore()
}

export class CampusMap {
  private canvas=el<HTMLCanvasElement>('atlas')
  private g=this.canvas.getContext('2d')!
  private small=el<HTMLCanvasElement>('mini').getContext('2d')!
  private search=el<HTMLInputElement>('query')
  private road:HTMLImageElement
  private campus:HTMLImageElement
  private cursor?:{x:number,y:number,a:number,b:number,id:number,drag:boolean}
  private pick?:Destination
  private goal?:Destination
  private arrow=el('bearing').querySelector<HTMLElement>('i')!
  private center:Point=[0,0]
  private zoom=.6
  private labels:{x:number,y:number,item:Stop,half?:number}[]=[]
  private fingers=new Map<number,Point>()
  private separation=0
  private pending=false
  private radarX=Infinity
  private radarZ=Infinity
  private lastA=Infinity
  private lastCoins=-1
  private marker?:HTMLElement
  private star:HTMLCanvasElement
  private targets:Place[]=[]
  private refresh=0
  constructor(readonly player:Player,readonly rig:Rig,readonly prizes:Prizes,readonly glyphs:Glyphs,
              readonly guide:Guide,sheets:HTMLImageElement[],readonly warp:(w:Warp)=>void,readonly resume:(notice:string)=>void){
    this.star=glyphs.canvas(13)
    ;[this.road,this.campus]=sheets
    this.targets=guide.places.filter(p=>p.x>=X0+5&&p.x<=X1-5&&p.z>=Z0+5&&p.z<=Z1-5)
    el('zoom-in').onclick=()=>this.changeZoom(1.5)
    el('zoom-out').onclick=()=>this.changeZoom(1/1.5)
    el('center-map').onclick=()=>this.recenter()
    el('center-map').innerHTML=icon('center')
    el('travel').onclick=()=>{
      if(this.pick){
        if(this.isGoal(this.pick))this.mark()
        this.warp(this.pick)
      }
    }
    el('mark').onclick=()=>{
      if(!this.pick)return
      const goal=this.isGoal(this.pick)?undefined:this.pick
      this.mark(goal)
      this.resume(goal?'Marked · '+goal.name:'Waypoint cleared')
      this.mini()
    }
    this.canvas.onwheel=e=>{
      e.preventDefault()
      const b=this.canvas.getBoundingClientRect()
      this.changeZoom(Math.exp(-e.deltaY*.00145),e.clientX-b.left,e.clientY-b.top)
    }
    this.canvas.onpointerdown=e=>{
      this.canvas.setPointerCapture(e.pointerId)
      this.fingers.set(e.pointerId,[e.clientX,e.clientY])
      if(this.fingers.size===2){
        const [a,b]=this.fingers.values()
        this.separation=Math.hypot(a[0]-b[0],a[1]-b[1])
        this.cursor=undefined
      }else if(this.fingers.size===1){
        this.cursor={x:e.clientX,y:e.clientY,a:this.center[0],b:this.center[1],id:e.pointerId,drag:false}
      }
    }
    this.canvas.onpointermove=e=>{
      if(this.fingers.has(e.pointerId))this.fingers.set(e.pointerId,[e.clientX,e.clientY])
      if(this.fingers.size===2){
        const [a,b]=this.fingers.values(),r=this.canvas.getBoundingClientRect()
        const d=Math.hypot(a[0]-b[0],a[1]-b[1])
        if(this.separation>8&&d>8)this.changeZoom(d/this.separation,(a[0]+b[0])/2-r.left,(a[1]+b[1])/2-r.top)
        this.separation=d
        return
      }
      const cur=this.cursor
      if(!cur||cur.id!==e.pointerId)return
      const dx=e.clientX-cur.x,dy=e.clientY-cur.y
      if(Math.hypot(dx,dy)>5)cur.drag=true
      if(cur.drag){
        this.canvas.classList.add('drag')
        this.center=[clamp(cur.a-dx/this.zoom,X0,X1),clamp(cur.b-dy/this.zoom,Z0,Z1)]
        this.draw()
      }
    }
    this.canvas.onpointercancel=e=>{this.fingers.delete(e.pointerId);this.cursor=undefined;this.canvas.classList.remove('drag')}
    this.canvas.onpointerup=e=>{
      this.fingers.delete(e.pointerId)
      if(!this.cursor||this.cursor.id!==e.pointerId){this.canvas.classList.remove('drag');return}
      if(!this.cursor.drag){
        const b=this.canvas.getBoundingClientRect()
        const px=e.clientX-b.left,pz=e.clientY-b.top
        const distance=(s:typeof this.labels[number])=>s.half===undefined?Math.hypot(s.x-px,s.y-pz):
          Math.hypot(Math.max(0,Math.abs(s.x-px)-s.half),Math.max(0,Math.abs(s.y-pz)-6))+2
        const selected=this.labels.filter(t=>distance(t)<(t.half?6:17)).sort((a,b)=>distance(a)-distance(b))[0]
        if(selected)this.select(selected.item,false)
        else{
          const x=this.center[0]+(px-b.width*.5)/this.zoom,z=this.center[1]+(pz-b.height*.5)/this.zoom
          if(x>X0+3&&x<X1-3&&z>Z0+3&&z<Z1-3){
            const nearest=this.closest(x,z)
            this.select({x,z,name:nearest?.n??'Dropped pin',heading:this.rig.heading,pin:true},false)
          }else this.clear()
        }
      }
      this.cursor=undefined;this.canvas.classList.remove('drag')
    }
    this.search.oninput=()=>this.list()
    this.search.onkeydown=e=>{
      if(e.code==='Enter'){
        e.preventDefault()
        el('place-list').querySelector('button')?.click()
      }
    }
    window.addEventListener('resize',()=>{if(!el('map').hidden)this.draw()})
  }
  private isGoal(s:Destination){
    return !!this.goal&&this.goal.x===s.x&&this.goal.z===s.z
  }
  private mark(goal?:Destination){
    this.goal=goal
    this.radarX=Infinity
    el('location').hidden=!!goal
    el('bearing').hidden=!goal
    const label=goal?'Waypoint to '+goal.name+' · Open map to change':'Campus map (M)'
    el('radar').title=label
    el('radar').setAttribute('aria-label',label)
  }
  // Draw the direct bearing. Anchor the marker to the edge of the radar
  // until the destination comes into range.
  private beacon(g:Ctx,x:number,y:number,u:number,v:number,size:number,limit=Infinity){
    const dx=u-x,dy=v-y
    const t=Math.min(1,limit/Math.max(.01,Math.hypot(dx,dy)))
    const a=x+dx*t,b=y+dy*t
    g.save()
    g.lineCap='round'
    g.setLineDash([size*.534,size*.536])
    g.beginPath();g.moveTo(x,y);g.lineTo(a,b)
    g.lineWidth=size*.47;g.strokeStyle='#0d2840a8';g.stroke()
    g.lineWidth=size*.306;g.strokeStyle='#71f7e5';g.stroke()
    g.setLineDash([])
    g.translate(a,b)
    g.fillStyle='#72f6e6';g.strokeStyle='#05273d';g.lineWidth=size*.23
    g.beginPath()
    g.moveTo(0,-size);g.lineTo(.896*size,0);g.lineTo(0,size);g.lineTo(-.896*size,0);g.closePath()
    g.fill();g.stroke()
    g.fillStyle='#0d3550';g.beginPath();g.arc(0,0,size*.302,0,2*Math.PI);g.fill()
    g.restore()
  }
  private closest(x:number,z:number){
    let min=32,result:Place|undefined
    for(const p of this.targets){
      const d=Math.hypot(x-p.x,z-p.z)
      if(d<min){min=d;result=p}
    }
    return result
  }
  private select(s:Destination,focus=true){
    this.pick=s
    el('mark-label').textContent=this.isGoal(s)?'Clear':'Mark'
    el('pin-name').textContent=s.name
    el('pin').hidden=false
    if(focus){
      this.center=[s.x,s.z]
      this.zoom=Math.max(.84,this.zoom)
      this.search.blur()
    }
    this.draw()
  }
  private clear(){
    this.pick=undefined
    el('pin').hidden=true
    this.marker?.classList.remove('selected')
    this.draw()
  }
  private list(){
    const q=clean(this.search.value.trim()),list=el('place-list')
    list.replaceChildren()
    const options=stops.filter(s=>!q||match(s,q))
    const rows=new Set(options.map(s=>clean(s.name)))
    const entry=(s:Destination,tag:string,glyph:boolean)=>{
      const b=document.createElement('button')
      const name=document.createElement('span'),note=document.createElement('small')
      name.textContent=s.name
      note.textContent=tag
      name.append(note)
      const got=glyph&&this.prizes.all.some(a=>a.star&&a.name===s.name&&a.got)
      if(glyph&&!got)b.append(this.glyphs.canvas(13))
      else b.innerHTML=icon(got?'check':'pin')
      b.append(name)
      b.onclick=()=>{
        this.marker?.classList.remove('selected')
        this.marker=b;b.classList.add('selected')
        this.select(s)
      }
      list.append(b)
    }
    for(const s of options)entry(s,s.description,!!s.star)
    if(q){
      const candidates=this.targets.filter(p=>clean(p.n).includes(q)).sort((a,b)=>
        Number(!clean(a.n).startsWith(q))-Number(!clean(b.n).startsWith(q))||a.n.length-b.n.length)
      for(const p of candidates){
        if(rows.has(clean(p.n)))continue
        rows.add(clean(p.n))
        entry({...p,heading:0,name:p.n,pin:true},p.tag||'Campus',false)
        if(rows.size>=50)break
      }
    }
    if(!list.childElementCount){const text=document.createElement('p');text.textContent='No places match your search.';list.append(text)}
    list.scrollTop=0
  }
  open(){
    el('map').hidden=false
    this.search.value=''
    this.list()
    const {clientWidth:w,clientHeight:h}=this.canvas
    this.center=[0,-128]
    this.zoom=clamp(Math.min(w/2090,h/1810),.17,.85)
    if(Math.abs(this.player.x)>1120||Math.abs(this.player.z)>900)this.center=[this.player.x,this.player.z]
    this.clear()
    if(this.goal){
      const {x,z}=this.goal,p=this.player
      this.center=[(p.x+x)/2,(p.z+z)/2]
      this.zoom=clamp(Math.min(w/(Math.abs(x-p.x)+244),h/(Math.abs(z-p.z)+330)),.034,1.27)
      this.select(this.goal,false)
    }
  }
  close(){
    el('map').hidden=true
    this.cursor=undefined
    this.fingers.clear()
    this.search.blur()
  }
  private recenter(){
    this.center=[this.player.x,this.player.z]
    this.zoom=1.35
    this.clear()
  }
  private changeZoom(f:number,a?:number,b?:number){
    const old=this.zoom
    this.zoom=clamp(old*f,Math.min(.082,old),5.4)
    if(a!==undefined&&b!==undefined){
      this.center[0]=clamp(this.center[0]+(a-this.canvas.clientWidth*.5)*(1/old-1/this.zoom),X0,X1)
      this.center[1]=clamp(this.center[1]+(b-this.canvas.clientHeight*.5)*(1/old-1/this.zoom),Z0,Z1)
    }
    this.draw()
  }
  private background(g:Ctx,x:number,z:number,s:number,w:number,h:number){
    g.fillStyle='#142f4a';g.fillRect(0,0,w,h)
    const image=(img:HTMLImageElement,l:number,t:number,bw:number,bh:number)=>{
      const sx=Math.max(l,x-w*.5/s),sz=Math.max(t,z-h*.5/s)
      const sw=Math.min(l+bw,x+w*.5/s)-sx,sh=Math.min(t+bh,z+h*.5/s)-sz
      if(sw<=0||sh<=0)return
      g.drawImage(img,(sx-l)*img.width/bw,(sz-t)*img.height/bh,sw*img.width/bw,sh*img.height/bh,
                  w*.5+(sx-x)*s,h*.5+(sz-z)*s,sw*s,sh*s)
    }
    g.imageSmoothingEnabled=true
    image(this.road,X0,Z0,width,depth)
    image(this.campus,-1200,-1220,2600,2160)
  }
  private draw(){
    if(this.pending)return
    this.pending=true
    requestAnimationFrame(()=>{
      this.pending=false
      if(el('map').hidden)return
      const {clientWidth:w,clientHeight:h}=this.canvas,g=this.g
      const ratio=Math.min(devicePixelRatio,2)
      this.canvas.width=w*ratio;this.canvas.height=h*ratio
      g.scale(ratio,ratio)
      const [x,z]=this.center,s=this.zoom
      this.background(g,x,z,s,w,h)
      const proj=(p:{x:number,z:number}):Point=>[(p.x-x)*s+w*.5,(p.z-z)*s+h*.5]
      type Region={x:number,y:number,u:number,v:number}
      const reserved:Region[]=[]
      const clear=(x:number,y:number,u:number,v:number)=>
        x-u>3&&y-v>3&&x+u<w-3&&y+v<h-3&&!reserved.some(b=>
          Math.abs(b.x-x)<u+b.u+3&&Math.abs(b.y-y)<v+b.v+2)
      const protect=(x:number,y:number,u:number,v=u)=>reserved.push({x,y,u,v})
      const [mx,my]=proj(this.player)
      if(this.goal){
        const [u,v]=proj(this.goal)
        this.beacon(g,mx,my,u,v,9)
        protect(u,v,11)
      }
      protect(mx,my,15)
      protect(w-33,33,30)
      protect(w-33,h-106,31,101)
      protect(62,h-31,69,19)
      if(w>630)protect(w*.5,h-36,116,27)
      const drawn:{x:number,y:number,item:Stop}[]=[]
      this.labels=[]
      g.lineJoin='round';g.lineWidth=4;g.textAlign='center';g.textBaseline='middle'
      g.font='730 12px "Inter Variable",sans-serif'
      g.imageSmoothingEnabled=false
      // At the campus-wide scale combine stop and star into a single marker.
      // Zooming in separates the arrival point and the exact pickup location.
      for(const item of stops){
        const [px,py]=proj(item)
        if(px<-10||px>w+10||py<-10||py>h+10)continue
        const dot={x:px,y:py,item}
        if(drawn.some(t=>Math.hypot(t.x-px,t.y-py)<(s<.62&&!item.star?23:13)))continue
        this.labels.push(dot)
        drawn.push(dot)
        const star=this.prizes.all.find(p=>p.star&&p.name===item.name&&!p.got)
        const [sx,sy]=star?proj(star):[px,py]
        const near=Math.hypot(sx-px,sy-py)<19||s<.66
        if(!star||!near){
          g.fillStyle='#112640';g.strokeStyle='#fff3ca';g.lineWidth=2
          g.beginPath();g.arc(px,py,5.1,0,Math.PI*2);g.fill();g.stroke()
          g.fillStyle='#ffcf44'
          g.beginPath();g.arc(px,py,2.18,0,Math.PI*2);g.fill()
          protect(px,py,6)
        }
        if(star){
          const [a,b]=near?[px,py]:[sx,sy]
          g.beginPath();g.arc(a,b,10,0,Math.PI*2);g.fillStyle='#0a213dd4';g.fill()
          g.drawImage(this.star,a-8.5,b-8.5,17,17)
          protect(a,b,10)
          if(!near)this.labels.push({x:a,y:b,item})
        }
      }
      for(const {x:px,y:py,item} of drawn){
        if(s<.149)continue
        const name=s<.58?shortPlace(item.name):item.name
        const half=g.measureText(name).width*.5
        // Reserve *all* symbols before positioning any captions.
        const gap=half+15
        const candidates:Point[]=[[0,22],[0,-22],[gap,0],[-gap,0],[gap,18],[-gap,18],[gap,-18],[-gap,-18]]
        const pos=candidates.find(([a,b])=>clear(px+a,py+b,half,8))
        if(!pos)continue
        const u=px+pos[0],v=py+pos[1]
        g.strokeStyle='#0c253e';g.lineWidth=4
        g.strokeText(name,u,v)
        g.fillStyle='white';g.fillText(name,u,v)
        protect(u,v,half+3,9)
        this.labels.push({x:u,y:v,item,half})
      }
      if(s>.95){
        g.font='600 11px "Inter Variable",sans-serif'
        for(const p of this.targets){
          if(p.tag!=='Building')continue
          const [px,py]=proj(p)
          if(px<0||py<0||px>w||py>h||p.n.length>46)continue
          const half=g.measureText(p.n).width/2
          if(!clear(px,py,half,12))continue
          g.strokeStyle='#14304e';g.lineWidth=3.5;g.strokeText(p.n,px,py)
          g.fillStyle='#eff4ff';g.fillText(p.n,px,py)
          protect(px,py,half+3,13)
        }
      }
      g.beginPath();g.arc(mx,my,15,0,Math.PI*2);g.fillStyle='#1026409c';g.fill()
      pointer(g,mx,my,this.player.facing,11)
      if(this.pick){
        const [u,v]=proj(this.pick)
        g.strokeStyle='#ffce47';g.lineWidth=3
        g.beginPath();g.arc(u,v,12,0,Math.PI*2);g.stroke()
        const pin=el('pin')
        pin.hidden=u<0||u>w||v<0||v>h
        const half=pin.offsetWidth/2,height=pin.offsetHeight
        // Leave the selected location visible near the top of the map.
        const bottom=v<height+32?v+height+21:v-22
        const left=clamp(u,half+6,w-half-(w>pin.offsetWidth+85?73:6))
        pin.style.left=left+'px'
        pin.style.top=clamp(bottom,height+6,h-10)+'px'
      }
      const step=[10,20,50,100,200,500,1000,2000].find(i=>i*s>42)??2000
      el('scale').style.width=step*s+'px';el('scale').textContent=step+' m'
    })
  }
  mini(){
    const m=this.player,x=m.x,z=m.z,a=this.rig.heading
    const count=this.prizes.coins+this.prizes.stars
    if(Math.hypot(x-this.radarX,z-this.radarZ)<.21&&Math.abs(this.lastA-a)<.014&&count===this.lastCoins&&++this.refresh%24!==0)return
    this.radarX=x;this.radarZ=z;this.lastA=a;this.lastCoins=count
    const g=this.small,d=348,r=d/2,s=m.flying?d/480:d/218
    this.background(g,x,z,s,d,d)
    g.fillStyle='#09244826';g.fillRect(0,0,d,d)
    g.fillStyle='#fff7da40'
    g.beginPath();g.moveTo(r,r);g.arc(r,r,r,a-2.09,a-1.05);g.fill()
    if(this.goal){
      const dx=this.goal.x-x,dz=this.goal.z-z
      const distance=Math.hypot(dx,dz)
      if(distance<5&&!m.airborne)this.mark()
      else{
        this.beacon(g,r,r,r+dx*s,r+dz*s,21,r-53)
        this.arrow.style.transform='rotate('+(Math.atan2(dz,dx)-a)+'rad)'
        const label=distance>=1000?(distance*.001).toFixed(1)+' km':Math.round(distance)+' m'
        if(el('distance').textContent!==label)el('distance').textContent=label
      }
    }
    g.imageSmoothingEnabled=false
    for(const prize of this.prizes.all){
      if(prize.got)continue
      const cx=(prize.x-x)*s+r,cz=(prize.z-z)*s+r
      if(cx<0||cz<0||cx>d||cz>d)continue
      if(prize.star)g.drawImage(this.star,cx-16,cz-16,32,32)
      else{
        g.fillStyle='#ffd34f';g.strokeStyle='#6e581f';g.lineWidth=1.5
        g.beginPath();g.arc(cx,cz,4.6,0,Math.PI*2);g.fill();g.stroke()
      }
    }
    g.fillStyle='#fffefa';g.strokeStyle='#0d2545';g.lineWidth=4
    g.beginPath();g.arc(r,r,27,0,Math.PI*2);g.fill();g.stroke()
    pointer(g,r,r,m.facing,19)
    const {best,dist}=nearestStop(x,z)
    const name=dist<102?shortPlace(best.name):shortPlace(this.closest(x,z)?.n??'Atlanta')
    if(el('location').textContent!==name)el('location').textContent=name
  }
}
