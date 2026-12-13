import {area, Building, Point, Skin, toM, V} from '../src/geo'
import {GOLD, IVORY, Mesh, NAVY, rectangle, shade, WHITE, xyz} from './mesh'

const RED=0xb5553b, BRICK=0x9e432f, SLATE=0x515f70, TRIM=0xffeed4, SILL=0xecd8ae
const shadow=0x58332d

// Local X runs along the ridge. Setting the hip to zero makes a gable.
export function pitched(m:Mesh,x:number,y:number,z:number,w:number,d:number,h:number,
    hip:number,yaw:number,color:number,gable=0xb7553b,solid=true){
  const [a,b,c,e]=rectangle(x,z,w,d,yaw).map(p=>xyz(p,y))
  const f=m.frame(x,z,yaw),u=f.pt(-w*.5+hip,y+h,0),v=f.pt(w*.5-hip,y+h,0)
  const tx=w/3.6,tz=d/3.6,ty=Math.hypot(h,d*.5)/3.6
  // Explicit UVs keep the shingle courses level on sloping gable ends.
  m.tri(b,a,u,color,Skin.Slate,solid,[[tx,ty],[0,ty],[hip/3.6,0]])
  m.tri(b,u,v,color,Skin.Slate,solid,[[tx,ty],[hip/3.6,0],[(w-hip)/3.6,0]])
  m.tri(e,c,v,color,Skin.Slate,solid,[[0,ty],[tx,ty],[(w-hip)/3.6,0]])
  m.tri(e,v,u,color,Skin.Slate,solid,[[0,ty],[(w-hip)/3.6,0],[hip/3.6,0]])
  m.tri(c,b,v,hip?color:gable,hip?Skin.Slate:Skin.Brick,solid,[[0,ty],[tz,ty],[tz*.5,0]])
  m.tri(a,e,u,hip?color:gable,hip?Skin.Slate:Skin.Brick,solid,[[0,ty],[tz,ty],[tz*.5,0]])
}

function buildingWindows(m:Mesh,b:Building){
  const shape=b.xy.map(toM)
  if(area(shape)<0)shape.reverse()
  for(let i=0;i<shape.length;i++){
    const [x,z]=shape[i],[ex,ez]=shape[(i+1)%shape.length]
    const w=Math.hypot(ex-x,ez-z)
    const yaw=Math.atan2(ez-z,x-ex)
    const f=m.frame((x+ex)*.5,(z+ez)*.5,yaw)
    const full=w>2.52, n=Math.max(1,Math.round((w-.44)/2.36))
    m.wall(shape[i],shape[(i+1)%shape.length],14,17.98,0xc0ab95,Skin.Stone,w/2.6,1,true)
    m.wall(shape[i],shape[(i+1)%shape.length],17.98,33.5,RED,Skin.Brick,w/3,5,true)
    // Upper and lower granite courses and a deep overhanging cornice.
    for(const [y,h,ext,col] of [[17.84,.24,.18,SILL],[22.12,.105,.11,TRIM],[26.37,.105,.12,TRIM],
      [30.68,.20,.19,SILL],[32.75,.28,.32,shadow],[33,.19,.43,SILL],[33.18,.33,.5,SLATE]]){
      if(y>32&&z>258.1&&ex>239&&ex<247&&x>239&&x<247)continue
      f.box(0,y,ext*.35,w+ext*.65,h,ext,col)
    }
    if(!full)continue
    // The porch and south tower have their own composition.
    if(z>258.1&&x>239&&x<247&&ex>239&&ex<247)continue
    for(let j=0;j<3;j++){
      const h=j===2?4.13:4.04
      f.panel(0,18.04+j*4.17,.018,w-.45,h,WHITE,j===2?Skin.OldArched:Skin.OldBrick,n,1)
    }
    f.panel(0,30.91,.018,w-.5,1.72,WHITE,Skin.OldDouble,Math.max(1,Math.round((w-.5)/2.05)),1)
    m.at(243,250,true)
    for(let j=0;j<3;j++)for(let k=0;k<n;k++){
      const pitch=(w-.45)/n
      const cx=(k+.5-n/2)*pitch
      f.box(cx,18.61+j*4.17,.103,pitch*.685,.135,.24,TRIM)
      if(j!==2)f.box(cx,21.39+j*4.17,.077,pitch*.69,.17,.18,SILL)
    }
    for(const u of [-1,1])f.box(u*(w*.5-.19),18,.095,.28,14.69,.21,BRICK)
    m.at(243,250)
  }
  m.flat(shape,[],33.5,SLATE,Skin.Slate,true)
}

function towerLetters(m:Mesh,x:number,z:number,yaw:number) {
  const f=m.frame(x,z,yaw)
  // The letters are double-sided solids rather than painted onto a roof.
  const bars:[number,number,number,number][][]=[
    [[0,.81,.32,1.52],[0,1.5,1.35,.29],[0,.11,.85,.22],[-.56,1.31,.24,.42],[.56,1.31,.24,.42]],
    [[-.47,.8,.32,1.61],[0,1.53,1.28,.25],[0,.81,1.06,.25],[0,.12,1.28,.24],
      [.52,1.37,.23,.43],[.52,.26,.23,.42],[.46,.81,.19,.56]],
    [[-.51,.81,.31,1.15],[0,1.52,1.03,.26],[0,.12,1.03,.24],[.48,1.32,.27,.54],[.48,.31,.27,.42],
      [-.36,1.37,.35,.28],[-.36,.27,.35,.28]],
    [[-.46,.8,.31,1.53],[.46,.8,.31,1.53],[0,.83,1.02,.26],
      [-.46,1.53,.66,.25],[.46,1.53,.66,.25],[-.46,.11,.66,.22],[.46,.11,.66,.22]]
  ]
  for(const u of [-3.61,-1.8,0,1.8,3.61]){
    f.box(u,42.38,4.39,.07,1.95,.07,0x413924)
    if(Math.abs(u)>3){
      f.box(u,44.21,4.41,.18,.16,.18,0xe0c493)
      const [px,pz]=f.p(u,4.41)
      m.ball(px,44.48,pz,.15,.22,.15,GOLD,6,3)
    }
  }
  for(const y of [42.65,43.61,44.1])f.box(0,y,4.37,7.35,.065,.075,0x544b38)
  for(let i=0;i<4;i++){
    const cx=(i-1.5)*1.79
    for(const [du,dv,w,h] of bars[i]){
      f.box(cx+du,42.57+dv-h/2,4.47,w+.10,h+.10,.2,0xa46217)
      f.box(cx+du,42.62+dv-h/2,4.59,w,h,.16,0xffdd48)
      f.panel(cx+du,42.65+dv-h/2,4.68,w-.069,h-.065,0xfff7a8,Skin.Light)
    }
  }
}

function porch(m:Mesh){
  const x=242.98
  // Broad stone landing with shallow, playable front and side stairs.
  m.box(x,16.45,260.3,6.72,1.64,3.21,0xc1a589,0,true,Skin.Stone)
  for(const side of [-1,1]){
    for(let j=0;j<7;j++){
      m.box(x+side*(3.52+j*.34),16.48,260.41,.34,1.44-j*.18,2.8,0xded3bc,0,true)
    }
    m.beam([x+side*3.27,18.88,261.86],[x+side*5.76,17.65,261.86],.045,0x293644)
  }
  for(let j=0;j<7;j++){
    const z=262.08+j*.36,y=17.92-j*.17
    m.box(x,16.5,z,4.3,y-16.5,.36,0xd4c8ad,0,true)
    m.box(x,y-.063,z+.167,4.37,.063,.08,IVORY)
    if(j%3===0)for(const side of [-1,1])m.pole(x+side*2.07,y,z,.038,.87,0x28313a,6)
  }
  for(const side of [-1,1]){
    const cx=x+side*2.93
    m.beam([x+side*2.07,18.92,261.8],[x+side*2.07,17.66,264.45],.048,0x293644)
    for(const z of [259.21,261.43]){
      m.box(cx,18.08,z,.84,.35,.82,TRIM)
      m.box(cx,18.39,z,.675,3.1,.655,RED,0,true,Skin.Brick)
      m.box(cx,21.44,z,.84,.23,.82,TRIM)
      m.box(cx,21.64,z,.98,.23,.94,SILL)
    }
    m.box(x+side*1.54,18.09,258.98,.265,3.63,.25,TRIM)
    m.box(x+side*2.18,20.17,259.16,.088,.96,.18,0x273447)
    m.box(x+side*2.18,20.31,259.34,.23,.53,.23,0xffe6a2,0,false,Skin.Light)
    m.box(x+side*2.18,20.81,259.34,.27,.085,.27,0x38404b)
  }
  m.panel(x,18.03,259.025,3.08,3.93,0,WHITE,Skin.DarkDoor)
  m.box(x,21.85,260.23,7.28,.28,3.9,0x794139,0,true)
  m.box(x,22.11,260.23,7.66,.22,4.1,TRIM)
  m.box(x,22.32,260.23,7.81,.12,4.24,0x645d57,0,true)
  m.sign(x,21.82,262.293,5.3,.46,0,'#Lettie Pate Whitehead Evans Administration')
  for(let i=-8;i<=8;i++)m.box(x+i*.422,21.68,262.05,.145,.18,.17,TRIM)
}

export function techTower(m:Mesh,b:Building){
  m.at(243,250)
  buildingWindows(m,b)
  pitched(m,244.34,33.44,244.15,38.85,25.65,6.15,9.24,0,SLATE)
  pitched(m,243.45,33.46,233.42,28.1,15.22,5.03,5.82,Math.PI/2,0x49596a)
  pitched(m,236.4,33.45,238.45,18.3,14.8,4.34,7.2,0,SLATE)
  m.frustum(262.4,33.46,246.9,4.5,0,4.85,8,SLATE,true,4.5,Math.PI/8,Skin.Slate)
  for(const [x,z] of [[230.66,257.45],[256.12,256.92]]){
    const w=7.08
    const eave=33.56
    m.box(x,29.98,z-.9,w,3.48,2.52,RED,0,false,Skin.Brick)
    pitched(m,x,eave,z-3.4,8.16,w+.38,3.9,0,Math.PI/2,SLATE)
    m.panel(x,30.55,z+.79,w-.85,4.6,0,WHITE,Skin.OldArched)
    m.beam([x-w*.55,33.36,z+.686],[x,37.59,z+.686],.18,TRIM,4)
    m.beam([x+w*.55,33.36,z+.686],[x,37.59,z+.686],.18,TRIM,4)
    m.beam([x-w*.55,33.18,z+.67],[x,37.37,z+.67],.113,shadow,4)
    m.beam([x+w*.55,33.18,z+.67],[x,37.37,z+.67],.113,shadow,4)
    for(const f of [-1,1]){
      m.box(x+f*w*.47,30.6,z+.38,.43,3.52,.43,RED)
      m.frustum(x+f*w*.47,34.1,z+.38,.38,0,.59,4,TRIM,false,.38,Math.PI/4)
    }
  }
  // The upper shaft is set back from the south entrance stair bay.
  const x=243.55,z=253.25
  m.box(x,32.9,z,7.97,9.13,7.98,RED,0,true,Skin.Brick)
  m.box(243.26,22.39,257.6,6.8,14.08,2.8,RED,0,true,Skin.Brick)
  for(const [y,d,h,c] of [[34.83,8.13,.16,SILL],[37.12,8.23,.23,BRICK],[38.59,8.34,.21,TRIM],
    [41.57,8.36,.15,TRIM],[41.71,8.52,.22,BRICK],[41.92,8.8,.19,0x684237],[42.09,9.3,.32,SILL],
    [42.37,9.59,.15,IVORY]]){
    m.box(x,y,z,d,h,d,c,0,h>.25)
  }
  m.box(x,42.48,z,8.96,.13,8.96,SLATE,0,true)
  m.frustum(x,42.6,z,6.3,.285,9.47,4,0x697c92,true,6.3,Math.PI/4,Skin.Slate)
  m.frustum(x,52.05,z,.277,0,1,4,IVORY,true,.277,Math.PI/4)
  m.pole(x,52.65,z,.048,1.44,GOLD)
  m.ball(x,54.09,z,.13,.13,.13,GOLD,6,3)
  for(let i=0;i<4;i++){
    const yaw=i*Math.PI/2
    const f=m.frame(x,z,yaw)
    for(const d of [-1,1]){
      f.box(3.65*d,33.41,3.88,.8,8.2,.33,RED,false,Skin.Brick)
      f.box(1.89*d,38.71,4.05,.15,2.82,.17,TRIM)
      f.box(2.09*d,35.87,4.05,.33,2.71,.29,BRICK)
      f.box(2.09*d,35.68,4.05,.24,.27,.23,shadow)
      f.box(2.34*d,42.56,3.16,.44,2.43,.53,RED,false,Skin.Brick)
      const [a,b]=f.p(2.34*d,3.16)
      m.frustum(a,44.94,b,.48,0,.66,4,IVORY,false,.48,Math.PI/4)
      m.beam(f.pt(2.34*d,44.29,3.48),f.pt(0,45.93,3.48),.14,TRIM,4)
    }
    f.panel(0,38.81,4.016,3.65,2.69,WHITE,Skin.Grid,3,1)
    f.box(0,38.61,4.08,4.29,.21,.24,TRIM)
    for(let k=0;k<5;k++)f.box(0,37.51+k*.2,4.038,3.95,.11,.115,0x8e392d)
    f.box(0,42.51,3.06,4.72,1.84,.88,RED,false,Skin.Brick)
    m.tri(f.pt(-2.28,44.3,3.5),f.pt(2.28,44.3,3.5),f.pt(0,45.83,3.5),RED,Skin.Brick)
    for(let n=0;n<34;n++){
      const u=(n-16.5)*.24
      f.box(u,41.69,4.18,.113,.191,.18,TRIM)
    }
    towerLetters(m,x,z,yaw)
  }
  m.panel(243.22,22.47,259.036,4.51,4.05,0,WHITE,Skin.OldDouble)
  m.panel(243.22,26.58,259.036,5.18,4.08,0,WHITE,Skin.OldDouble)
  m.panel(243.22,30.63,259.145,6.74,5.74,0,WHITE,Skin.OldArched)
  for(const y of [26.46,30.52])m.box(243.22,y,259.13,6.95,.15,.18,TRIM)
  porch(m)
  // Foundation plantings, low masonry edging and lamp pedestals.
  m.at(243,250,true)
  for(const side of [-1,1]){
    for(let i=0;i<13;i++){
      const x=243.1+side*(7.93+i*.68),z=258.43+Math.sin(i)*.33
      m.ball(x,m.land.at(x,z)+.53,z,.82,.56+.19*Math.sin(x),.88,i%2?0x478240:0x376f38)
    }
  }
}
