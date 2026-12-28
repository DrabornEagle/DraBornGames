import * as T from 'three'
import { rng } from './math.js'
import { colors } from './terrain.js'

// A voxel silhouette can include dozens of individual boxes. Bake them into
// a single indexed mesh per moving part; instances share immutable geometry.
const cube = new T.BoxGeometry()
const cache = new Map()
function part(key, boxes, material) {
  if(!cache.has(key)) {
    const p=[],n=[],c=[],idx=[]
    const {position,normal}=cube.attributes
    for(const [col,x,y,z,w,h,d,rz=0,rx=0,ry=0] of boxes) {
      const offset=p.length/3
      const tint=new T.Color(col), r=new T.Euler(rx,ry,rz), v=new T.Vector3()
      for(let i=0;i<position.count;i++){
        v.fromBufferAttribute(position,i).multiply(new T.Vector3(w,h,d)).applyEuler(r)
        p.push(v.x+x,v.y+y,v.z+z)
        v.fromBufferAttribute(normal,i).applyEuler(r)
        n.push(v.x,v.y,v.z)
        const shade=key.startsWith('hand-')?.82+.15*v.y+.16*v.z-.09*v.x:1
        c.push(tint.r*shade,tint.g*shade,tint.b*shade)
      }
      for(const i of cube.index.array)idx.push(i+offset)
    }
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(p,3))
    g.setAttribute('normal',new T.Float32BufferAttribute(n,3))
    g.setAttribute('color',new T.Float32BufferAttribute(c,3))
    g.setIndex(idx)
    cache.set(key,g)
  }
  return new T.Mesh(cache.get(key),material)
}

const gold=0xffbd4a, shine=0xffec98, dark=0x19213b, leather=0x57342b, red=0xf15529, ruby=0xc42d28
const light=0xd7edfa,steel=0x607691,mana=0x69fff8,violet=0xb06cfd,bone=0xffefc5
const palettes=[
  [0x305177,0x1a274d,red,0x422b2b,0xf6b179],
  [0x915132,0x482d34,gold,0x482921,0xbd825a],
  [0x674aa8,0x2e2959,mana,0xc1dbff,0xebaf8d],
  [0x268475,0x15354f,0xa5f394,0x312944,0x985c47],
  [0x766859,0x312c4f,0xb53259,0x38535a,0x87a27b]
]

export const traits={
  zombie:{name:'Kül Gezeni',hp:36,h:1.91,r:.44,speed:1.52,attack:6},
  spider:{name:'Kızıl Örümcek',hp:25,h:.84,r:.8,speed:2.25,attack:4},
  rift:{name:'Yarık Devi',hp:430,h:9,r:3.5,speed:1.1,attack:17,boss:true},
  frost:{name:'Buz Ejderi',hp:330,h:5.5,r:3.6,speed:1.7,attack:12,boss:true},
  dune:{name:'Kum Hükümdarı',hp:360,h:4,r:3.1,speed:1.35,attack:14,boss:true},
  moon:{name:'Ay Canavarı',hp:540,h:12,r:6,speed:.9,attack:18,boss:true}
}

function humanoid(add,skin,npc){
  const [coat,pants,accent,hair,face]=palettes[skin]||palettes[0]
  const zombie=skin===4
  const head=[
    [face,0,1.605,0,.53,.49,.48],
    [hair,0,1.85,-.01,.58,.14,.55],
    [hair,-.238,1.73,-.04,.11,.25,.48],
    [hair,.222,1.704,-.027,.12,.28,.45],
    [hair,0,1.68,-.22,.53,.31,.14],
    [hair,-.115,1.806,.224,.19,.145,.12,-.21],
    [hair,.095,1.853,.204,.25,.15,.12,.16],
    [hair,-.048,1.93,-.03,.28,.09,.33,-.21],
    [hair,.172,1.948,-.056,.126,.112,.28,.25],
    [face,.266,1.585,.009,.067,.126,.126],
    [face,-.266,1.585,.009,.067,.126,.126],
    [coat,0,1.04,0,.55,.69,.34],
    [pants,0,.77,0,.59,.27,.39],
    [leather,0,.858,0,.6,.105,.4],
    [gold,0,.86,.204,.139,.105,.037],
    [dark,0,.86,.23,.075,.061,.026],
    [leather,.24,.915,.196,.12,.164,.053],
    [shine,0,1.22,.197,.111,.11,.04,.785],
    [accent,0,1.385,.01,.592,.139,.49],
    [accent,.187,1.147,-.226,.207,.461,.078,-.17,.211],
    [accent,-.197,1.298,.2,.132,.203,.065,-.5],
    [pants,0,1.144,-.268,.493,.514,.059,0,.168]
  ]
  for(const s of [-1,1]){
    head.push(
      [0xffefda,.116*s,1.603,.249,.1,.083,.025],
      [zombie?0xe63d39:dark,.106*s,1.606,.264,.059,.094,.019],
      [hair,.129*s,1.679,.252,.111,.02,.02,.112*s],
      [gold,.247*s,1.17,.194,.026,.229,.031],
      [leather,.226*s,.75,.03,.18,.155,.38]
    )
  }
  if(skin===1)head.push([hair,0,1.414,.184,.411,.143,.166],[steel,0,1.848,.022,.627,.123,.574],[gold,0,1.836,.296,.126,.117,.041])
  if(skin===2)head.push([pants,0,1.839,.015,.83,.075,.793],[coat,0,1.97,0,.568,.223,.553],[coat,-.05,2.145,0,.36,.122,.349],[gold,-.16,2.246,0,.162,.139,.183],[gold,0,1.896,0,.604,.058,.572])
  if(skin===3)head.push([pants,0,1.49,.199,.532,.191,.115],[coat,0,1.837,.045,.659,.218,.621])
  if(zombie)head.push([dark,0,1.465,.25,.191,.077,.033],[bone,.05,1.468,.269,.044,.07,.015])
  add('human'+skin,head)
  const limbs=[]
  for(const s of [-1,1]) {
    const leg=add('leg'+skin,[
      [pants,0,-.29,0,.22,.555,.29],
      [leather,0,-.519,.04,.239,.277,.329],
      [dark,0,-.626,.039,.246,.088,.349],
      [gold,0,-.401,.039,.249,.038,.337],
    ],s*.144,.669,0)
    const arm=add('arm'+skin,[
      [coat,0,-.231,0,.203,.441,.281],
      [zombie?pants:steel,0,-.079,0,.272,.22,.321],
      [accent,0,-.139,0,.279,.041,.326],
      [face,0,-.538,0,.181,.221,.216],
      [leather,0,-.462,0,.206,.167,.265],
      [gold,0,-.393,0,.213,.043,.271]
    ],s*.391,1.333,0)
    limbs.push({leg,arm,s})
  }
  return (t,run)=>{
    for(const {leg,arm,s} of limbs){
      leg.rotation.x=s*Math.sin(t*10)*run*.56
      arm.rotation.x=zombie?-1.34+Math.sin(t*5+s)*.18:-leg.rotation.x+.04*Math.sin(t*2+s*2)
      arm.rotation.z=s*.12
    }
  }
}

function spider(add,dune){
  const skin=dune?0xbd6229:0x322840, belly=dune?gold:0x251d35, mark=dune?mana:0xfa3339
  const body=[
    [skin,0,.51,-.29,.84,.56,.82],
    [belly,0,.47,.226,.774,.44,.471],
    [mark,0,.79,-.36,.318,.034,.302,.0,0,.77],
    [mark,0,.808,-.13,.117,.04,.282],
    [skin,0,.59,-.728,.573,.311,.212]
  ]
  for(const s of [-1,1]){
    body.push(
      [mark,.108*s,.501,.476,.121,.12,.073],
      [mark,.266*s,.526,.47,.08,.078,.05],
      [bone,.192*s,.289,.434,.082,.214,.115,-s*.21]
    )
    if(dune)body.push(
      [gold,.683*s,.334,.593,.349,.259,.704,.1,0,-s*.322],
      [skin,.849*s,.318,.937,.162,.247,.41,.2,0,-s*.38],
      [gold,.507*s,.328,.994,.176,.261,.401,-.1,0,s*.23],
      [mark,.171*s,.63,.397,.176,.258,.163]
    )
  }
  add('spider'+dune,body)
  const legs=[]
  for(const s of [-1,1])for(let j=0;j<4;j++){
    const leg=add('spiderleg'+dune+s,[
      [skin,.21*s,.083,0,.498,.101,.139,s*.33],
      [belly,.556*s,-.16,0,.16,.735,.16,s*.398]
    ],s*.321,.404,.318-j*.195)
    legs.push({leg,s,j})
  }
  if(dune){
    for(let j=0;j<7;j++){
      const angle=j*.52
      add('scorpion'+j,[[j===6?mark:j%2?gold:skin,0,0,0,.22,.253,.29,0,angle]],0,.918-.551*Math.cos(angle),-.55-.574*Math.sin(angle))
    }
  }
  return (t,run)=>{
    for(const {leg,s,j} of legs){
      const phase=t*12+s*Math.PI*.5+j*Math.PI
      leg.rotation.y=(j-1.5)*s*.39+Math.cos(phase)*run*.18
      leg.rotation.z=Math.max(0,Math.sin(phase))*run*s*.21
    }
  }
}

function rift(add){
  const voidBlack=0x191637, rock=0x412d66, core=0xdf7aff
  const body=[
    [rock,0,5.8,0,3.65,3.91,3.32,.785],
    [voidBlack,0,6,.481,4.16,2.912,3.18],
    [violet,0,5.757,2.134,3.284,1.478,.334],
    [core,0,5.757,2.282,1.947,2.01,.334],
    [voidBlack,0,5.757,2.49,.494,1.994,.224],
    [light,.262,6.208,2.675,.38,.39,.19],
    [voidBlack,0,3.912,1.617,2.873,.76,.84],
    [rock,0,7.551,1.591,.749,1.413,.978]
  ]
  for(let s of [-1,1])body.push(
    [voidBlack,s*2.121,7.519,0,1.164,3.831,2.038,-.62*s],
    [rock,s*3.123,9.444,0,.876,2.348,1.4,-.154*s],
    [violet,s*3.331,10.593,0,.626,.912,.963,-.181*s],
    [rock,s*1.509,6.875,2.345,3.101,.637,.753,.31*s]
  )
  add('rift-body',body)
  const arms=[]
  for(let j=0;j<8;j++){
    const root=add('rift-limb',[
      [voidBlack,0,0,1.648,.898,1.01,3.823,.0,.352],
      [rock,0,-.85,3.068,.971,.898,.75],
      [violet,0,-1.228,3.533,.879,.858,.411],
      [voidBlack,0,-1.846,4,.761,2.24,.926,0,-.584],
      [core,0,-2.611,4.659,.553,.89,.604,0,-.281]
    ],0,4.46,0)
    root.rotation.order='YXZ'
    root.rotation.y=j*Math.PI*.25
    arms.push(root)
  }
  return t=>arms.forEach((arm,j)=>arm.rotation.x=.16+Math.sin(t*1.76+j)*.302)
}
function frost(add){
  add('frost-body',[
    [steel,0,2.716,-.18,1.938,1.58,4.51],
    [0x66c6f7,0,3.388,1.719,1.299,1.513,2.389,0,-.526],
    [light,0,4.2,2.871,1.849,1.346,1.813],
    [steel,0,3.936,3.782,1.531,.744,1.066],
    [mana,0,3.55,3.595,1.363,.251,1.312],
    [0x66c6f7,0,2.299,-2.076,1.467,1.223,2.754,0,-.288],
    [light,0,1.738,-3.944,.81,.665,2.181,0,-.195]
  ])
  const wings=[]
  for(const s of [-1,1]){
    add('frost-face'+s,[
      [mana,s*.524,4.423,3.868,.339,.299,.18,s*.327],
      [bone,s*.772,5.17,2.488,.465,1.47,.538,-.233*s,-.377],
      [bone,s*.529,3.571,4.212,.279,.473,.196],
      [steel,s*.726,1.621,-.53,.527,1.261,.588],
      [light,s*.78,1.112,-.136,.658,.448,1.184]
    ])
    const wing=[[light,2.335*s,.628,0,5.325,.421,.566,s*.234]]
    for(let j=1;j<=6;j++)wing.push([j%2?0x72cbf6:0x52acd9,s*(.193+j*.774),.196*j,-.22-.246*j,.87,.281,.59+j*.499,s*.233])
    wings.push([add('frost-wing'+s,wing,s*.68,3.288,.961),s])
  }
  return t=>wings.forEach(([w,s])=>w.rotation.z=s*Math.sin(t*4)*.535)
}
function moon(add){
  const rand=rng(247), crater=0x797d94,grey=0xbfc4d8
  const face=[]
  for(let y=-6;y<=6;y++)for(let x=-6;x<=6;x++){
    const r=37-x*x-y*y
    if(r<=0)continue
    const depth=2*Math.round(Math.sqrt(r))
    face.push([rand()<.135?crater:rand()<.4?grey:light,x,y+6,0,1,1,Math.max(1,depth)])
  }
  for(const s of [-1,1]){
    face.push([dark,s*2.282,7.862,5.366,3.007,1.608,.985,s*.452])
    face.push([0xff462f,s*2.254,7.704,5.859,2.029,.711,.557,s*.462])
    face.push([shine,s*2.119,7.692,6.171,.37,.549,.233])
  }
  face.push([dark,0,4.411,5.635,6.227,2.53,1.342],[ruby,0,3.632,6.319,4.892,.75,.319])
  for(const s of [-1,1])face.push([dark,s*3.264,5.254,5.039,2.186,1.29,1.648,s*.669])
  add('moon',face)
  const jaw=[]
  for(let i=-3;i<=3;i++){
    const y=5.411+Math.abs(i)*.128
    add('fang'+i,[[bone,i*.889,y,6.211,.491,i%2?.973:1.414,.586,-.04*i],[light,i*.889,y-.472,6.222,.232,.652,.47]])
    jaw.push([light,i*.798,3.223,6.418,.418,i%2?.757:.94,.46])
  }
  const lower=add('lower',jaw)
  return t=>lower.position.y=.23*Math.sin(t*2)
}

export function label(text,quest=false) {
  const canvas=document.createElement('canvas')
  canvas.width=448; canvas.height=112
  const ctx=canvas.getContext('2d')
  ctx.font='800 34px system-ui'
  const w=Math.min(canvas.width-12,ctx.measureText(text).width+58)
  ctx.beginPath();ctx.roundRect(224-w/2,36,w,59,18)
  ctx.fillStyle='rgba(9,23,42,.89)';ctx.fill()
  ctx.lineWidth=3;ctx.strokeStyle=quest?'#fcd875':'#69e6d7';ctx.stroke()
  ctx.textAlign='center';ctx.fillStyle=quest?'#ffdd93':'white'
  ctx.fillText(text,224,77,w-18)
  if(quest) {
    ctx.beginPath();ctx.moveTo(224,9);ctx.lineTo(241,26);ctx.lineTo(224,43);ctx.lineTo(207,26);ctx.closePath()
    ctx.fillStyle='#ffc34b';ctx.fill()
    ctx.fillStyle='#312143';ctx.font='bold 26px system-ui';ctx.fillText('!',224,35)
  }
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  const sprite=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false}))
  sprite.scale.set(3.62,.905,1)
  return sprite
}

export function character(scene,kind,skin=0,name='') {
  const root=new T.Group(), rig=new T.Group()
  root.add(rig)
  scene.add(root)
  const mat=kind==='moon'?new T.MeshBasicMaterial({vertexColors:true}):new T.MeshLambertMaterial({vertexColors:true})
  function add(key,boxes,x=0,y=0,z=0){
    const m=part(key,boxes,mat)
    m.position.set(x,y,z)
    rig.add(m)
    return m
  }
  let animate
  switch(kind) {
    case 'spider': case 'dune':
      animate=spider(add,kind==='dune')
      if(kind==='dune')rig.scale.setScalar(3.2)
      break
    case 'rift':animate=rift(add);break
    case 'frost':animate=frost(add);break
    case 'moon':animate=moon(add);break
    default:animate=humanoid(add,kind==='zombie'?4:skin,kind==='npc')
  }
  let tag
  if(name){
    tag=label(name,kind==='npc')
    tag.position.y=2.615
    root.add(tag)
  }
  const shadow=new T.Mesh(new T.CircleGeometry(1,12),new T.MeshBasicMaterial({color:0x071325,opacity:.31,transparent:true,depthWrite:false}))
  shadow.rotation.x=-Math.PI/2
  shadow.scale.setScalar(traits[kind]?.r||.48)
  scene.add(shadow)
  return {
    root,shadow,
    update(time,run,hit=0){
      animate(time,run)
      rig.position.y=Math.abs(Math.sin(time*10))*.06*run
      if(['moon','rift','frost'].includes(kind))rig.position.y+=.233*Math.sin(time*2.5)
      rig.rotation.z=hit*.153
      if(mat.emissive)mat.emissive.setRGB(hit,.053*hit,.021*hit)
      else mat.color.setRGB(1,1-hit*.94,1-hit*.94)
    },
    dispose(){
      scene.remove(root,shadow)
      mat.dispose()
      shadow.geometry.dispose()
      shadow.material.dispose()
      if(tag){tag.material.map.dispose();tag.material.dispose()}
    }
  }
}

export function hand(item){
  const id=String(item).toLowerCase()
  const boxes=[
    [leather,0,-.315,.03,.155,.472,.177],
    [0xd98751,0,-.113,0,.179,.207,.201],
    [gold,0,-.185,.026,.187,.051,.219],
    [dark,0,-.267,.038,.191,.112,.222]
  ]
  let key='fist'
  if(colors[item]&&item!=='air'){
    key='block'+item
    boxes.push([colors[item],0,.086,-.059,.331,.337,.331])
    for(let k=0;k<3;k++)boxes.push([colors[item],.06-k*.06,.146-.052*k,.114,.135,.041,.017])
    if(item==='grass'||item==='moss')boxes.push([colors.dirt,0,.028,-.059,.333,.226,.335])
  } else if(['sword','pick','axe','bow','staff'].some(k=>id.includes(k))){
    let blade=id.includes('iron')?light:id.includes('stone')?steel:id.includes('gold')?shine:id.includes('wood')?0xb27b4c:mana
    key=id
    boxes.push([leather,0,.093,0,.062,.677,.077],[gold,0,-.229,0,.086,.071,.089])
    if(id.includes('sword')){
      boxes.push([gold,0,.125,0,.385,.065,.101],[dark,0,.178,0,.154,.094,.094],
        [blade,0,.519,0,.139,.615,.057],[blade,0,.862,0,.085,.081,.055],
        [light,-.057,.535,.031,.025,.608,.019],[steel,.039,.504,.033,.019,.569,.019],
        [gold,-.166,.162,0,.069,.123,.094],[gold,.166,.162,0,.069,.123,.094],
        [mana,0,.124,.061,.087,.087,.032,.785])
    } else if(id.includes('pick')||id.includes('axe')){
      boxes.push([blade,0,.394,0,.388,.119,.068],[blade,-.192,.335,0,.1,.104,.068],[gold,0,.403,.044,.085,.09,.032])
      if(id.includes('pick'))boxes.push([blade,.186,.339,0,.084,.102,.068])
      else boxes.push([blade,-.191,.279,0,.153,.233,.113])
    } else if(id.includes('staff')){
      boxes.push([gold,0,.383,0,.151,.069,.123],[violet,0,.536,0,.181,.181,.159,.785],[light,-.044,.559,.087,.073,.074,.015,.785])
    } else {
      boxes.push([leather,0,-.373,0,.067,.274,.075],[gold,0,.236,0,.073,.113,.085],
        [leather,.084,.552,0,.063,.342,.065,-.578],[leather,.084,-.592,0,.063,.342,.065,.578],[bone,.175,-.031,0,.011,1.459,.011])
    }
  }
  const m=part('hand-'+key,boxes,new T.MeshBasicMaterial({vertexColors:true,depthTest:false,depthWrite:false,fog:false}))
  m.renderOrder=100
  return m
}

export function clearModelCache(){
  for(const g of cache.values())g.dispose()
  cache.clear()
}
