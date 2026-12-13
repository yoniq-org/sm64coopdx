import {DEG, Point, random, Skin, TAU, V} from '../src/geo'
import {GOLD, IVORY, Mesh, NAVY, rectangle, shade, WHITE} from './mesh'

const dark=0x19232c,rubber=0x292631,chrome=0xc5d4d9,glass=0x345064
const brass=0xdca347, paint=0xdfa533, highlight=0xf6ce79
const right=Math.PI*.5

function wheel(m:Mesh,x:number,y:number,z:number,r:number,old=false,bus=false){
  const s=Math.sign(x),wide=bus?.245:.168
  const n=old?24:bus?10:7
  const disk=(ox:number,r:number,col:number)=>{
    const p=(i:number):V=>[x+s*ox,y+r*Math.cos(i*TAU/n),z+r*Math.sin(i*TAU/n)]
    for(let i=0;i<n;i++)m.tri(p(i),p(i+1),[x+s*ox,y,z],col)
  }
  m.beam([x-s*wide,y,z],[x,y,z],r,rubber,n)
  disk(0,r,rubber)
  if(old){
    disk(.004,r*.902,IVORY)
    disk(.008,r*.708,brass)
    disk(.011,r*.6,0x52372c)
    for(let i=0;i<14;i++){
      const a=i*TAU/14
      m.beam([x+.013*s,y,z],[x+.013*s,y+Math.cos(a)*r*.66,z+Math.sin(a)*r*.66],.013,highlight,4)
    }
    disk(.031,r*.207,chrome)
    disk(.035,r*.115,paint)
  }else{
    disk(.007,r*.52,chrome)
    if(bus)disk(.011,r*.26,dark)
  }
}

function vintage(m:Mesh){
  m.box(0,.325,0,1.34,.2,3.86,dark)
  m.box(0,.478,-.49,1.42,.69,2.16,paint)
  m.box(0,.597,1.025,1.07,.63,1.27,paint)
  m.box(0,1.17,1.01,.995,.086,1.28,highlight)
  m.box(0,1.25,1.012,.064,.031,1.28,chrome)
  m.box(0,.577,-1.677,1.285,.49,.47,paint)
  m.box(0,1.057,-1.688,1.28,.053,.424,highlight)
  m.box(0,1.146,-.5,1.316,.558,1.726,glass,0,false,Skin.Glass)
  m.box(0,1.686,-.501,1.437,.113,1.913,IVORY)
  m.box(0,1.793,-.522,1.288,.045,1.712,0xfff6e9)
  m.box(0,1.635,.423,1.39,.033,.394,paint)
  m.box(0,.541,1.7,.883,.675,.12,chrome)
  m.panel(0,.586,1.765,.809,.588,0,0x424551,Skin.Louver,1,1)
  m.ball(0,1.257,1.684,.083,.076,.081,chrome)
  m.ball(0,1.128,1.776,.113,.043,.022,NAVY)
  for(let j=0;j<4;j++)m.box(0,.368+j*.08,1.966-j*.02,1.91,.046,.065,j%2?chrome:0xfaf9f1)
  m.box(0,.387,-2.01,1.8,.072,.092,chrome)
  for(const s of [-1,1]){
    for(const z of [-1.295,1.378]){
      wheel(m,s*.899,.422,z,.428,true)
      // Swept, freestanding ivory fenders.
      for(let i=0;i<14;i++){
        const t=(j:number,side:number):V=>[
          s*(side?.988:.614),.423+.536*Math.sin(Math.PI*j/14),z+.589*Math.cos(Math.PI*j/14)
        ]
        m.face(t(i,0),t(i+1,0),t(i+1,1),t(i,1),IVORY)
        m.beam(t(i,1),t(i+1,1),.034,WHITE,5)
      }
    }
    for(const z of [-1.344,-.612,.33])m.box(s*.66,1.145,z,.065,.546,.07,highlight)
    m.box(s*.68,1.137,-.505,.103,.033,1.89,chrome)
    m.box(s*.719,.552,-.078,.027,.027,1.024,brass)
    m.box(s*.712,.554,.346,.032,.588,.019,0x835623)
    m.box(s*.712,.554,-.681,.032,.588,.019,0x835623)
    m.box(s*.733,1.071,-.535,.043,.033,.18,chrome)
    m.box(s*.835,.389,.039,.345,.067,1.763,IVORY)
    m.box(s*.824,.455,.034,.269,.013,1.514,0x585751)
    m.panel(s*.725,.625,-.15,.598,.44,s*right,WHITE,Skin.Reck)
    for(let i=0;i<15;i++)m.box(s*.538,.803,.446+i*.057,.016,.295,.023,0xa36f24)
    m.beam([s*.638,.954,1.416],[s*.638,.954,1.662],.156,chrome,12)
    m.ball(s*.638,.954,1.671,.152,.152,.045,0xfff3ce,10)
    m.beam([s*.677,.709,1.608],[s*.677,.934,1.608],.033,chrome,6)
    m.ball(s*.617,.75,-1.925,.066,.069,.042,0xe34a39)
    m.beam([s*.862,.443,1.928],[s*1.056,1.884,1.848],.016,chrome,5)
    m.ball(s*1.056,1.886,1.848,.034,.034,.034,brass)
    m.panel(s*1.316,1.427,1.856,.624,.398,s===1?-.196:Math.PI+.196,WHITE,s===1?Skin.Pennant:Skin.PennantBack)
  }
  m.beam([0,.964,1.602],[0,.964,1.616],.01,chrome)
  // A spare, strapped across the trunk.
  m.beam([0,.925,-1.982],[0,.925,-1.797],.376,rubber,20)
  m.ball(0,.925,-1.989,.374,.374,.054,IVORY,18,8)
  m.panel(0,.744,-2.05,.424,.377,Math.PI,WHITE,Skin.Reck)
}

export function reck(m:Mesh){
  const x=-58.5,z=133.6,y=6.14,steel=0xa8b2b5,slate=0x5e6a76
  m.at(x,z)
  m.box(x,5.01,z,16,1.123,9.6,0xc5b5a1,0,true)
  m.flat(rectangle(x,z,15.98,9.58),[],y,WHITE,Skin.Paving,false,false,1.85)
  // A beveled threshold carries the path up the half-metre foundation.
  const colors=[0xd4bd97,0xe4d3ba,0xd4bd97]
  for(let i=0;i<3;i++){
    const edges=[-61.625,-61.44,-55.56,-55.375]
    const a=edges[i],b=edges[i+1]
    m.face([a,5.501,124.958],[a,y,128.86],[b,y,128.86],[b,5.501,124.958],colors[i],Skin.Concrete,3,4)
    m.hit([a,5.501,124.958],[a,y,128.86],[b,y,128.86],[b,5.501,124.958])
  }
  m.box(x,y,138.19,15.94,5.957,.41,slate,0,true,Skin.Metal)
  m.box(-50.72,y,z,.435,5.95,9.572,0xaba69f,0,true,Skin.Concrete)
  m.box(x,12.114,z,18.32,.315,11.81,0xcdced1,0,true)
  m.box(x,12.416,z,17.95,.061,11.42,0x909ca1)
  m.box(x,12.47,136.5,6.1,1.129,2.38,0xa3a7a4,0,true,Skin.Louver)
  for(const i of [-1,1]){
    m.box(x,11.823,z+4.708*i,16.146,.31,.16,steel,0,true)
    m.box(x,10.46,z+4.708*i,16.146,.115,.139,steel)
  }
  for(const i of [-1,1])m.box(x+7.815*i,11.673,z,.312,.43,9.616,steel,0,true)
  m.sign(x,10.799,128.744,8.691,1.051,Math.PI,'THE RECK GARAGE')
  m.sign(x,8.229,137.948,7.498,1.126,Math.PI,'!Georgia Institute of Technology')
  m.at(x,z,true)
  for(let i=0;i<=8;i++){
    const u=x-7.82+i*1.955
    m.box(u,11.844,z,.084,.26,11.726,steel)
    if(i!==3&&i!==4&&i!==5)m.box(u,y,128.93,.11,5.83,.122,steel,0,true)
    else m.box(u,10.47,128.93,.106,1.34,.118,chrome)
  }
  for(let i=0;i<=5;i++){
    const v=z-4.67+i*1.866
    m.box(-66.304,y,v,.152,5.86,.117,steel,0,true)
    m.box(x,11.721,v,15.704,.087,.076,slate)
    for(const dx of [-4.48,4.48])m.box(x+dx,11.63,v,2.412,.081,.202,IVORY)
  }
  for(const h of [y,10.47]){
    m.box(-66.313,h,z,.139,.115,9.554,steel)
    for(const dx of [-5.812,5.812])m.box(x+dx,h,128.93,3.97,.176,.134,steel)
  }
  m.box(x,6.139,z,7.298,.039,5.6,0x655541)
  m.box(x,6.181,z,6.843,.029,5.214,0xa28664)
  for(let j=0;j<2;j++){
    m.flat(rectangle(x,z+2.535*(j*2-1),6.84,.195),[],6.216,WHITE,Skin.Checker,false,false,1.44)
    const u=x+5.5*(j*2-1)
    m.panel(u,7.537,137.926,2.182,2.19,Math.PI,WHITE,Skin.Icon)
    m.box(u,6.169,136.74,2.16,.827,.618,0x815e38,0,true)
    m.box(u,6.986,136.74,2.345,.102,.709,0xd5a363)
    for(const du of [-.718,0,.718]){
      m.pole(u+du,7.085,136.74,.108,.146,dark,6)
      m.frustum(u+du,7.231,136.74,.045,.182,.286,7,GOLD)
    }
  }
  const yaw=-2.64
  m.scene.template('reck',240,vintage,m.land)
  m.scene.put('reck',x,6.213,z,yaw,1.09)
  m.obstacle(x,6.108,z,2.015,1.243,4.226,yaw)
  const f=m.frame(x,z,yaw),[u,v]=f.p(0,-.519)
  m.obstacle(u,7.341,v,1.49,.874,1.962,yaw)
}

function compact(m:Mesh,col:number,estate:boolean){
  m.box(0,.229,0,1.836,.569,4.26,col)
  m.box(0,.32,0,1.884,.117,4.305,shade(col,.79))
  m.box(0,.78,0,1.774,.118,4.128,shade(col,1.04))
  const rear=estate?-2:-1.586,h=estate?1.638:1.367
  const a:V=[-.866,.89,1.18],b:V=[.866,.89,1.18],c:V=[.716,h,.515],d:V=[-.716,h,.515]
  m.face(a,b,c,d,glass,Skin.Glass)
  m.face([.867,.89,rear],[-.867,.89,rear],[-.716,h,rear+.31],[.716,h,rear+.31],glass,Skin.Glass)
  m.box(0,h-.03,(rear+.825)*.5,1.508,.09,.285-rear,col)
  for(const s of [-1,1]){
    m.face([s*.866,.89,1.18],[s*.867,.89,rear],[s*.716,h,rear+.31],[s*.716,h,.515],glass,Skin.Glass)
    m.beam([s*.87,.89,-.222],[s*.716,h,-.222],.055,dark,4)
    for(const z of [-1.399,1.402])wheel(m,s*.953,.302,z,.341)
    m.box(s*.636,.593,2.148,.429,.141,.066,IVORY)
    m.box(s*.669,.571,-2.142,.433,.204,.067,0xb53131)
  }
  m.box(0,.451,2.15,.719,.225,.039,dark)
  m.box(0,.513,-2.154,.384,.159,.03,IVORY)
}

function stinger(m:Mesh){
  m.box(0,.291,0,2.527,2.818,11.763,0xf5f4f1)
  m.box(0,.227,0,2.553,.711,11.823,NAVY)
  m.box(0,.923,0,2.568,.41,11.847,0xd5b365)
  m.box(0,1.351,0,2.583,1.337,11.804,0x23374e,0,false,Skin.Glass)
  m.box(0,3.092,-.717,2.176,.446,8.721,0xdbb152)
  m.box(0,3.193,-.656,1.938,.431,5.617,0xe5c372)
  m.box(0,2.458,5.933,2.462,.47,.07,dark)
  m.sign(0,2.488,5.983,2.269,.399,0,'!GOLD  •  TECH SQUARE',GOLD)
  m.panel(0,1.214,-5.924,2.411,1.88,Math.PI,chrome,Skin.Louver)
  for(const s of [-1,1]){
    for(let j=0;j<9;j++)m.box(s*1.294,1.343,-5.939+j*1.42,.052,1.381,.084,dark)
    for(const z of [-3.35,3.56])wheel(m,s*1.314,.482,z,.506,false,true)
    m.box(s*1.121,1.582,5.959,.054,.89,.083,dark)
    m.box(s*1.438,2.061,5.593,.186,.437,.217,dark)
    m.box(s*1.288,2.385,5.599,.421,.067,.082,dark)
    m.box(s*.911,.671,5.916,.439,.207,.072,IVORY)
    m.box(s*1.1,.668,-5.931,.138,.372,.074,0xef4b23)
    m.sign(s*1.326,1.509,.12,4.587,.766,s*right,'!S T I N G E R')
    m.sign(s*1.319,2.714,-3.028,2.788,.326,s*right,'GEORGIA TECH')
  }
  for(const z of [4.88,-1.089]){
    m.box(-1.329,.371,z,.091,2.331,1.238,dark)
    for(const s of [-1,1])m.box(-1.385,.712,z+s*.313,.073,1.852,.546,glass)
  }
}

export function vehicles(m:Mesh,cars:number[][]){
  const rng=random(8421)
  const colors=[0xaeb1b6,0xdcdde3,0x365687,0x37404c,0x8f3339,0xccccb9,0xc9dbdf,0x627673]
  colors.forEach((col,i)=>m.scene.template('sedan'+i,278,t=>compact(t,col,i%3===0),m.land))
  for(const [u,v,deg] of cars){
    const x=u*.1,z=v*.1,yaw=deg*DEG,y=m.land.at(x,z),i=Math.floor(rng()*colors.length)
    const d=.917+rng()*.138,h=i%3===0?1.67:1.391
    const f=m.frame(x,z,yaw)
    const dy=Math.abs(m.land.at(...f.p(0,1.67))-m.land.at(...f.p(0,-1.67)))
    if(dy>.276||Math.abs(m.land.at(x-.78,z-.78)-m.land.at(x+.78,z+.78))>.24)continue
    m.scene.put('sedan'+i,x,y,z,yaw,d,d,d,.87+rng()*.17)
    m.obstacle(x,y-.115,z,1.825*d,.993*d,4.22*d,yaw)
    const [p,q]=f.p(0,i%3===0?-.558:-.342)
    m.obstacle(p,y+.84*d,q,1.496*d,(h-.792)*d,2.124*d,yaw)
  }
  m.scene.template('stinger',340,stinger,m.land)
}
