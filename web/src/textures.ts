import * as T from 'three'
import {LABEL_COLS,LABEL_ROWS,random,Skin} from './geo'

type Ctx=CanvasRenderingContext2D
export function sheet(w:number,h=w){
  const canvas=document.createElement('canvas')
  canvas.width=w;canvas.height=h
  return canvas.getContext('2d',{willReadFrequently:false})!
}
export function asTexture(g:Ctx,aniso=4){
  const t=new T.CanvasTexture(g.canvas)
  t.flipY=false;t.anisotropy=aniso
  return t
}
const NAVY='#092b51',GOLD='#ffd058',STONE='#efe3cb',BRICK='#ad533f',IVORY='#fff4d8'
function rect(g:Ctx,c:string,x=0,y=0,w=256,h=256){
  g.fillStyle=c;g.fillRect(x,y,w,h)
}
function brick(g:Ctx,color:string,rng:()=>number,cols=12,rows=32){
  rect(g,color)
  const w=256/cols,h=256/rows
  for(let j=0;j<rows;j++)for(let i=-1;i<cols;i++){
    const x=(i+(j%2)*.5)*w,y=j*h
    rect(g,'rgba(255,230,196,.24)',x,y,w,.86)
    rect(g,'rgba(255,230,196,.22)',x,y,1,h)
    g.globalAlpha=.02+rng()*.13
    rect(g,rng()>.46?'#ffdfb5':'#311c23',x+.8,y+.8,w-.4,h-1.2)
    g.globalAlpha=1
  }
}
function bevel(g:Ctx,x:number,y:number,w:number,h:number,c:string,t=3){
  rect(g,c,x,y,w,h)
  rect(g,'#ffffff61',x,y,w,t)
  rect(g,'#14243b57',x,y+h-t,w,t)
  rect(g,'#1c253631',x+w-t,y,t,h)
}
function glass(g:Ctx,x:number,y:number,w:number,h:number,col='#68879a',light=false){
  const grad=g.createLinearGradient(x,y,x+w*.34,y+h)
  grad.addColorStop(0,light?'#acd3e8':col)
  grad.addColorStop(.51,light?col:'#435969')
  grad.addColorStop(1,light?'#486b84':'#283c4f')
  g.fillStyle=grad;g.fillRect(x,y,w,h)
  rect(g,'#0e182c44',x,y,w,h*.075)
  rect(g,'#c1edff16',x+w*.07,y,w*.09,h)
  rect(g,'#d2edff19',x,y+h*.61,w,h*.095)
  rect(g,'#121f324e',x,y,3,h)
}
function bay(g:Ctx,x:number,y:number,w:number,h:number,arch=false,cols=2,rows=2,c=IVORY){
  const radius=arch?Math.min(w/2,h*.39):0
  function path(offset:number){
    g.beginPath()
    g.moveTo(x-offset,y+h+offset);g.lineTo(x-offset,y+radius)
    if(arch)g.ellipse(x+w/2,y+radius,w/2+offset,radius+offset,0,Math.PI,2*Math.PI)
    else g.lineTo(x-offset,y-offset)
    g.lineTo(x+w+offset,y+radius-(arch?0:offset));g.lineTo(x+w+offset,y+h+offset)
    g.closePath()
  }
  path(10);g.fillStyle='#582f2b99';g.fill()
  path(6);g.fillStyle=c;g.fill()
  path(0);g.save();g.clip()
  glass(g,x,y,w,h,'#7d99a9')
  for(let i=1;i<cols;i++)rect(g,c,x+w/cols*i-2,y,4,h)
  for(let i=1;i<rows;i++)rect(g,c,x,y+h/rows*i-2,w,4)
  rect(g,'#18283958',x,y,w,7)
  g.restore()
  bevel(g,x-12,y+h+4,w+24,8,c,2)
  if(!arch){
    bevel(g,x-12,y-9,w+24,8,c,2)
  }else{
    rect(g,IVORY,x+w/2-5,y-14,10,15)
    g.save();g.translate(x+w/2,y+radius)
    for(let i=-5;i<=5;i++){
      g.save();g.rotate(i*Math.PI/12)
      rect(g,'#71392fba',-.8,-radius-16,1.6,9);g.restore()
    }
    g.restore()
  }
}
function windows(g:Ctx,x:number,y:number,w:number,h:number,cols:number,rows:number,light:boolean,frame:string,c='#7695a7',thick=4){
  const u=w/cols,v=h/rows
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
    const px=x+i*u,py=y+j*v
    glass(g,px,py,u,v,c,light)
    bevel(g,px,py,thick,v,frame,1)
    bevel(g,px,py,u,thick,frame,1)
    if((i+j)%3===0)rect(g,'#152b4121',px+thick,py+thick,u-thick,v-thick)
  }
}
function doorway(g:Ctx,t:Skin){
  const stone=t===Skin.PaleDoor||t===Skin.WhiteDoor
  rect(g,t===Skin.BrickDoor?BRICK:stone?'#ddd6bf':'#662f25')
  bevel(g,7,10,242,244,stone?'#b6b9b3':IVORY,6)
  const frame=t===Skin.DarkDoor?'#59311f':t===Skin.WhiteDoor?'#f7f6e7':'#303e4b'
  windows(g,17,21,222,64,3,1,false,frame)
  for(const x of [17,128]){
    bevel(g,x,82,111,174,frame)
    glass(g,x+10,91,91,118,'#687f85')
    rect(g,'#d7d5ca',x,241,111,12)
    rect(g,'#e4ded5',x===17?x+86:x+16,151,6,37)
    rect(g,'#f7e8c2',x===17?x+86:x+16,151,2,37)
    rect(g,'#b1c9d48c',x+11,173,90,6)
  }
}
function text(g:Ctx,str:string,x:number,y:number,size:number,max:number,color:string){
  g.textBaseline='middle';g.textAlign='center';g.fillStyle=color
  g.font='800 '+size+'px "Barlow Condensed",sans-serif'
  g.fillText(str,x,y,max)
}
function monogram(g:Ctx,x:number,y:number,scale:number,fill:string,outline:string){
  g.save()
  g.translate(x,y);g.scale(scale,scale);g.transform(1,0,-.105,1,0,0)
  g.textBaseline='middle';g.textAlign='center'
  g.font='bold 170px Georgia,serif';g.fillStyle=fill;g.strokeStyle=outline
  g.lineWidth=10;g.lineJoin='round'
  for(const [ch,u,v] of [['G',-32,-20],['T',43,16]] as const){
    g.strokeText(ch,u,v);g.fillText(ch,u,v)
  }
  g.restore()
}
function drawTile(g:Ctx,t:Skin,rng:()=>number){
  switch(t){
    case Skin.Brick:brick(g,'#fff4e9',rng,13,34);break
    case Skin.Stucco:
    case Skin.Concrete:rect(g,'#faf9f6');rect(g,'#d9d9d7',0,0,1.2);rect(g,'#d5d5d2',0,0,256,1.4);break
    case Skin.Slate:
      rect(g,'#e5e5e5')
      for(let j=0;j<20;j++)for(let i=-1;i<11;i++){
        const x=(i+j%2*.5)*25.6
        g.globalAlpha=.08+rng()*.14
        rect(g,'#141421',x,j*12.8,25.6,1.85)
        rect(g,'#26263a',x,j*12.8,1,12.8)
        rect(g,'#fff',x+1,j*12.8+2,24.6,10.8)
        g.globalAlpha=1
      }
      break
    case Skin.Metal:
      rect(g,'#fafafa');for(let x=0;x<256;x+=12.8)rect(g,'#b9baba',x,0,3.25);break
    case Skin.Stone:
      brick(g,'#fcf2ec',rng,6,11);break
    case Skin.Glass:glass(g,0,0,256,256,'#7392ad',true);break
    case Skin.OldBrick:
    case Skin.OldArched:
    case Skin.OldDouble:
      brick(g,BRICK,rng)
      if(t===Skin.OldBrick)bay(g,55,46,146,164,false,2,2)
      if(t===Skin.OldDouble)bay(g,38,35,180,176,false,3,2)
      if(t===Skin.OldArched)bay(g,53,33,150,183,true,3,2)
      rect(g,'#4a1b1518',0,0,256,12)
      break
    case Skin.GoldBrick:
    case Skin.Dorm:
      brick(g,t===Skin.Dorm?'#ad5e48':'#ddb181',rng)
      bevel(g,0,0,256,11,STONE)
      bay(g,42,53,172,136,false,2,2,t===Skin.Dorm?'#edd5ad':'#f0e6d5')
      rect(g,'#a5938261',45,56,165,18)
      break
    case Skin.Classroom:
      brick(g,'#c27c57',rng)
      windows(g,18,56,218,132,3,2,false,'#e6d9ba')
      bevel(g,6,188,244,9,IVORY)
      bevel(g,0,0,256,16,STONE)
      bevel(g,6,46,244,11,STONE)
      break
    case Skin.Laboratory:
      rect(g,'#dbd7c5')
      windows(g,5,42,251,179,3,2,true,'#aeb8b9','#50718b')
      bevel(g,0,215,256,11,'#999d9e')
      bevel(g,0,0,256,11,'#eee9d7')
      bevel(g,0,0,12,256,'#f6f2e4')
      break
    case Skin.Warehouse:
      rect(g,'#bfc1be')
      for(let i=0;i<256;i+=12.8)bevel(g,i,0,9,256,'#dddcd2',1)
      bevel(g,0,0,256,22,'#84909b')
      windows(g,9,35,238,61,4,1,false,'#b4b3ad')
      break
    case Skin.Modern:
      brick(g,'#bc6e45',rng,15,36)
      windows(g,0,68,256,126,3,1,true,'#a0afb7')
      bevel(g,0,55,256,14,'#eae8d9')
      bevel(g,0,181,256,13,'#d6d3c4')
      bevel(g,0,0,15,256,'#ded7c7')
      break
    case Skin.Curtain:
    case Skin.LowerGlass:
      windows(g,0,0,256,256,3,2,true,'#b0c2c8',t===Skin.Curtain?'#55819a':'#557587',5)
      bevel(g,0,0,256,12,'#e2e4da')
      break
    case Skin.Strip:
      brick(g,'#c57d55',rng,18,36)
      windows(g,0,36,256,114,3,1,false,'#a1b0b5')
      bevel(g,0,141,256,11,'#c3cbc8')
      bevel(g,0,21,256,16,'#e5e4d5')
      rect(g,'#492d242e',0,152,256,11)
      break
    case Skin.Garage:
      rect(g,'#353e4c')
      rect(g,'#454953',0,95,256,73)
      for(const x of [40,160]){
        rect(g,'#ddd9bc',x,57,42,4)
        bevel(g,x,65,9,115,'#555762')
      }
      bevel(g,0,0,256,45,'#c9c8be')
      bevel(g,0,160,256,96,'#cccbbe')
      bevel(g,1,0,14,256,'#e5dbc3')
      rect(g,'#15182370',16,45,240,33)
      break
    case Skin.Porch:
    case Skin.RowHouse:
      rect(g,t===Skin.Porch?'#e3d5b2':'#c7bfad')
      for(let j=0;j<256;j+=10.667)rect(g,'#73695459',0,j,256,2)
      for(const k of [34,160])bevel(g,k,53,61,148,NAVY)
      bay(g,75,52,105,140,false,2,3)
      bevel(g,0,0,256,9,IVORY)
      break
    case Skin.Office:
      windows(g,0,0,256,215,2,1,false,'#4e6275','#5d819c',5)
      bevel(g,0,204,256,52,'#44576a')
      bevel(g,0,2,256,9,'#bac4be')
      break
    case Skin.Hospital:
      rect(g,'#deded8');windows(g,19,46,217,156,2,1,false,'#b3b2ac','#7695a6',5)
      bevel(g,0,0,256,8,'#d1d3d4')
      bevel(g,13,199,230,8,'#faf7f0')
      break
    case Skin.RedTile:brick(g,'#c56446',rng,10,21);break
    case Skin.Vertical:
      rect(g,'#e1d5c4')
      for(let i=0;i<256;i+=32)bevel(g,i,0,24,256,'#ece9df')
      break
    case Skin.BrickDoor:
    case Skin.PaleDoor:
    case Skin.DarkDoor:
    case Skin.WhiteDoor: doorway(g,t);break
    case Skin.Grid:
      windows(g,0,0,256,256,1,2,false,'#f5e9d4','#6e8d9e',10);rect(g,IVORY,246,0,10,256);break
    case Skin.Louver:
      rect(g,'#565f67')
      for(let j=0;j<256;j+=12.8)bevel(g,0,j,256,7,'#d6d7d4',1)
      for(let i=0;i<=256;i+=128)rect(g,'#fafaf9',i-5,0,11,256)
      break
    case Skin.Railing:
      for(let i=0;i<256;i+=32)bevel(g,i,0,6,256,'#f1f4f7',1)
      for(let j=0;j<=256;j+=112)bevel(g,0,j,256,11,'#f0f1ed')
      break
    case Skin.Fence:
      g.strokeStyle='#a1acb1';g.lineWidth=2.6
      for(let x=-256;x<=512;x+=32)for(const s of [-1,1]){
        g.beginPath();g.moveTo(x,0);g.lineTo(x+s*256,256);g.stroke()
      }
      break
    case Skin.SeatsBlue:
    case Skin.SeatsGold:
      rect(g,t===Skin.SeatsBlue?'#223851':'#ae8544')
      for(let i=0;i<4;i++){
        bevel(g,i*64+3,6,58,116,t===Skin.SeatsBlue?'#234a73':'#edbd60',8)
        rect(g,'#12192167',i*64,124,64,45)
        bevel(g,i*64+3,175,58,63,'#d8d6c5',5)
      }
      break
    case Skin.Deck:
    case Skin.Wood:
      for(let j=0;j<256;j+=32){
        bevel(g,0,j,256,32,rng()>.5?'#f3ddbc':'#fbebdf')
        rect(g,'#74695c58',7,j+12,3,3);rect(g,'#74695c58',246,j+12,3,3)
      }
      break
    case Skin.Roof:
      rect(g,'#f8f7f6');rect(g,'#c3c5c6',0,0,2.5);rect(g,'#deddda',0,0,256,2.5);break
    case Skin.Score:
      rect(g,NAVY);rect(g,GOLD,0,0,256,7);rect(g,GOLD,0,249,256,7)
      text(g,'BOBBY DODD STADIUM',128,27,27,243,IVORY)
      text(g,'GT',128,110,135,175,GOLD)
      text(g,'YELLOW JACKETS',128,199,36,233,IVORY)
      text(g,'ATLANTA     ★     GEORGIA',128,232,18,198,GOLD)
      break
    case Skin.Flag:
    case Skin.Icon:
    case Skin.Banner:
      rect(g,NAVY);rect(g,GOLD,0,3,256,8);rect(g,GOLD,0,245,256,8)
      monogram(g,129,t===Skin.Banner?98:133,t===Skin.Banner?.78:1.08,GOLD,IVORY)
      if(t===Skin.Banner){text(g,'GEORGIA',128,176,33,206,IVORY);text(g,'TECH',128,210,33,176,IVORY)}
      break
    case Skin.Reck:
      monogram(g,128,132,1.05,IVORY,NAVY);break
    case Skin.Checker:
      for(let i=0;i<8;i++)for(let j=0;j<8;j++)
        rect(g,(i+j)%2?NAVY:IVORY,i*32,j*32,32,32)
      break
    case Skin.Paving:
      brick(g,'#c39270',rng,4,8);break
    case Skin.PennantBack:
    case Skin.Pennant:
      g.fillStyle='#e0ad39';g.beginPath()
      g.moveTo(3,3);g.lineTo(253,113);g.lineTo(3,253)
      g.closePath();g.strokeStyle='#fff6db';g.lineWidth=9;g.fill();g.stroke()
      if(t===Skin.PennantBack){g.save();g.translate(166,0);g.scale(-1,1)}
      monogram(g,83,132,.53,IVORY,NAVY)
      if(t===Skin.PennantBack)g.restore()
      break
    case Skin.Stop:
      g.fillStyle='#cd2b29';g.strokeStyle='#fffcf4';g.lineWidth=9
      g.beginPath()
      for(let i=0;i<8;i++){const a=(i+.5)*Math.PI/4;g.lineTo(128+129*Math.cos(a),128+129*Math.sin(a))}
      g.closePath();g.fill();g.stroke();text(g,'STOP',128,126,100,194,'#fff')
      break
    case Skin.Bus:
      rect(g,IVORY);rect(g,GOLD,0,0,256,63);text(g,'STINGER',128,33,46,228,NAVY)
      text(g,'BUS',128,120,87,224,NAVY);text(g,'STOP',128,200,64,212,NAVY);break
    case Skin.Solar:
      rect(g,'#243957')
      for(let j=0;j<256;j+=32)for(let i=0;i<256;i+=32)bevel(g,i,j,30,30,'#364e6e',1)
      rect(g,'#e1e4e5',0,0,256,5);rect(g,'#e1e4e5',0,0,4,256);break
    case Skin.Road:
      rect(g,'#6e7380')
      for(const x of [0,253])rect(g,'#f6f3dd',x,0,3,256)
      for(const x of [125,130])rect(g,GOLD,x,0,2.5,256);break
    case Skin.Binary:
      glass(g,0,0,256,256,'#6ca3ba',true)
      for(let row=0;row<19;row++)for(let col=0;col<23;col++){
        text(g,rng()>.54?'0':'1',col*11+6,row*13.25+8,12,9,'#d1ebeb')
      }
      bevel(g,0,0,7,256,'#6b7d88')
      bevel(g,0,45,256,8,'#83929b')
      break
    case Skin.Shop:
      // A lit display window with shallow shelving behind the glazing.
      glass(g,0,0,256,256,'#82a7ac')
      rect(g,'#241a2187',0,68,256,188)
      rect(g,'#b7834f',0,77,256,3)
      for(let i=0;i<3;i++){
        rect(g,'#ffeead',15+i*83,78,60,4)
        for(let j=0;j<4;j++){
          const y=119+24*j
          rect(g,'#755445',8+i*83,y,73,4)
          for(let k=0;k<11;k++){
            const h=8+rng()*10
            rect(g,['#ceb98e','#a78b55','#c27e5a','#769aa3','#e3cb90','#5e7895'][Math.floor(rng()*6)],
              13+i*83+k*5.6,y-h,4.5,h)
          }
        }
      }
      rect(g,'#89bec448',0,70,256,182)
      for(let i=0;i<3;i++)rect(g,'#d6ffff29',16+i*84,7,15,238)
      for(const x of [0,83,166,249])bevel(g,x,0,7,256,'#343f46',1)
      for(const y of [0,65,221,246])bevel(g,0,y,256,7,'#404c50',1)
      break
    case Skin.Stair:
      rect(g,'#e7e4d7');rect(g,'#a4a597',0,0,256,32);break
    default:rect(g,'#fff')
  }
}

export function architecture(signs:string[]){
  const atlas=sheet(2048),rng=random(1888)
  for(let i=0;i<64;i++){
    atlas.save();atlas.translate(i%8*256,Math.floor(i/8)*256)
    atlas.beginPath();atlas.rect(0,0,256,256);atlas.clip()
    drawTile(atlas,i,rng);atlas.restore()
  }
  const labels=sheet(LABEL_COLS*384,LABEL_ROWS*48)
  labels.scale(.75,.75)
  for(let i=0;i<signs.length;i++){
    const s=signs[i],poster=s.startsWith('#'),stripe=s.startsWith('+')
    labels.save()
    labels.translate(i%LABEL_COLS*512,Math.floor(i/LABEL_COLS)*64)
    if(!s.startsWith('!')){
      rect(labels,poster?'#673626':stripe?'#e9b742':NAVY,0,0,512,64)
      rect(labels,poster?IVORY:GOLD,0,1,512,3)
      rect(labels,poster?IVORY:GOLD,0,60,512,3)
    }
    text(labels,s.replace(/^[#+!]/,'').toUpperCase(),256,31,s.length>27?34:46,477,stripe?NAVY:IVORY)
    labels.restore()
  }
  return {atlas:asTexture(atlas),labels:asTexture(labels,2)}
}
