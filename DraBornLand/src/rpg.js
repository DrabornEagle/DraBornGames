export const modes={survival:'Hayatta kalma',creative:'Yaratıcı'}
export const classes=[
  {name:'Savaşçı',trait:'Kılıç saldırılarında %25 ek hasar.',colors:['305177','1a274d','f15529','422b2b','f6b179']},
  {name:'Muhafız',trait:'Gelen hasarı %25 azaltır.',colors:['915132','482d34','ffc247','482921','bd825a']},
  {name:'Büyücü',trait:'Kristal asayla %40 ek hasar verir.',colors:['674aa8','2e2959','69fff8','c1dbff','ebaf8d']},
  {name:'İzci',trait:'Yay atışlarında %35 ek hasar.',colors:['268475','15354f','a5f394','312944','985c47']}
]
export function portrait(i){
  const [coat,pants,accent,hair,skin]=classes[i].colors.map(c=>'#'+c)
  return `<svg viewBox="0 0 22 22" shape-rendering="crispEdges" aria-hidden="true">
    <path fill="${pants}" d="M2 22v-4h3v-2h12v2h3v4z"/>
    <path fill="${coat}" d="M3 22v-4h16v4z"/>
    <path fill="${skin}" d="M5 6h12v11H5zM4 11h14v3H4z"/>
    <path fill="#472615" opacity=".24" d="M15 7h2v9h-2zM5 15h12v2H5z"/>
    <path fill="${hair}" d="M4 13V6h2V4h4V3h5v2h2v1h1v7h-2V9h-3V8H9v2H7V9H6v4z"/>
    <path fill="#fff" d="M7 11h3v2H7zm5 0h3v2h-3z"/><path fill="#142038" d="M8 11h2v2H8zm4 0h2v2h-2z"/>
    <path fill="${accent}" d="M5 16h12v2h-4v1H6v-1H5zM6 18h2v4H6z"/>
    ${['<path fill="#68402e" d="M7 5h5v1H7zM9 4h4v1H9z"/>',`<path fill="#819bae" d="M4 6h14v2H4z"/><path fill="#ffce43" d="M10 5h2v4h-2z"/><path fill="${hair}" d="M6 14h3v1h4v-1h3v3H6z"/>`,`<path fill="${coat}" d="M1 8V6h5V4h2V2h4V1h4v2h-2v1h2v2h5v2z"/><path fill="#ffdb62" d="M6 5h10v1H6z"/>`,`<path fill="${coat}" d="M4 8V5h2V4h9v1h3v3z"/><path fill="${pants}" d="M5 13h12v3H5z"/>`][i]}
    <path fill="#ffd657" d="M10 19h2v2h-2z"/></svg>`
}
export const bosses={rift:'Yarık Devi',dune:'Kum Hükümdarı',frost:'Buz Ejderi',moon:'Ay Canavarı'}
export const blocks={
 grass:'Çimen',dirt:'Toprak',stone:'Taş',wood:'Kütük',leaves:'Yaprak',sand:'Kum',snow:'Kar',ice:'Buz',plank:'Tahta',brick:'Taş tuğla',glass:'Cam',crystal:'Ay kristali',coal:'Kömür',iron:'Demir',gold:'Altın',torch:'Meşale',obsidian:'Obsidyen',marble:'Mermer',water:'Su',moss:'Yosun',roof:'Kiremit',cactus:'Kaktüs'
}
export const gear={
 sword:['Kısa kılıç','Sword',12],axe:['Balta','Axe',10],pick:['Kazma','Pickaxe',7],bow:['Av yayı','Target',14],
 ironSword:['Demir kılıç','Sword',23],ironPick:['Demir kazma','Pickaxe',15],ironAxe:['Savaş baltası','Axe',25],
 staff:['Kristal asa','WandSparkles',34],moonSword:['Ay yaran','Sword',52],starBow:['Yıldız yayı','Target',39],
 armor:['Demir zırh','Shield',0],crest:['Ay tılsımı','Gem',0],apple:['Elma','Apple',0],stew:['Orman yahnisi','Beef',0],
 potion:['Can iksiri','Flame',0],fiber:['İplik','Feather',0],bar:['Demir külçe','Anvil',0]
}
export const label=id=>blocks[id]||gear[id]?.[0]||'Boş'
export const recipes=[
 ['plank',4,{wood:1}],['torch',4,{coal:1,plank:1}],['brick',4,{stone:4}],['glass',4,{sand:4,coal:1}],['roof',4,{dirt:2,stone:2,coal:1}],['marble',3,{stone:3,snow:1}],['obsidian',2,{stone:2,crystal:1,coal:1}],
 ['fiber',2,{leaves:3}],['bar',2,{iron:2,coal:1}],['stew',1,{apple:1,moss:1}],['potion',2,{apple:2,crystal:1}],['axe',1,{stone:3,plank:2}],['pick',1,{stone:3,plank:2}],['sword',1,{stone:2,plank:1}],
 ['bow',1,{plank:3,fiber:2}],['ironSword',1,{bar:2,plank:1}],['ironPick',1,{bar:3,plank:2}],['ironAxe',1,{bar:3,wood:1}],['armor',1,{bar:5,fiber:2}],['staff',1,{crystal:3,gold:1,wood:1}],['crest',1,{gold:3,crystal:4,fiber:1}],['starBow',1,{bow:1,crystal:4,bar:2}],['moonSword',1,{ironSword:1,obsidian:2,gold:2,crystal:5}]
]
export const quests=[
 {npc:'lina',title:'İlk kamp',copy:'Kırık Geçit’in çevresinde bir kamp kuracağız. Bana üç kütük getir.',item:'wood',need:3,xp:75,reward:{apple:4,torch:3}},
 {npc:'lina',title:'Yeşil sığınak',copy:'Ormanın kalbinden beş yosun getir. Yaralıları iyileştirelim.',item:'moss',need:5,xp:115,reward:{stew:4,bow:1}},
 {npc:'boran',title:'Demircinin ateşi',copy:'Kazmanı al ve doğudaki mağaradan dört demir getir. Sana yeni bir kılıç döveceğim.',item:'iron',need:4,xp:120,reward:{ironSword:1,coal:5}},
 {npc:'boran',title:'Kızıl ağlar',copy:'Yolları örümcekler sardı. Üçünü alt et, sana zırh vereyim.',kill:'spider',need:3,xp:160,reward:{armor:1}},
 {npc:'arven',title:'Gece nöbeti',copy:'Geçide sızan dört Kül Gezeni’ni yen. Bu asayla ayı durdurabilirsin.',kill:'zombie',need:4,xp:180,reward:{staff:1,potion:2}},
 {npc:'arven',title:'Ay tutulması',copy:'Şafaktan önce Ay Canavarı’nı alt et. Göğün parçalarını tek bir kılıçta birleştireceğim.',kill:'moon',need:1,xp:500,reward:{moonSword:1,crest:1}}
]
export const nicks={lina:'Lina · Gezgin',boran:'Boran · Demirci',arven:'Arven · Büyücü'}
export const food={apple:[22,6],stew:[60,25],potion:[0,70]}
export function player(creative){
  return {level:1,xp:0,hp:100,hunger:100,base:{x:.5,z:4.5},waypoint:null,
    inv:creative?Object.fromEntries([...Object.keys(gear),...Object.keys(blocks)].map(id=>[id,1])):{sword:1,pick:1,axe:1,apple:5,plank:10,torch:4},
    belt:creative?['moonSword','ironPick','brick','plank','crystal','torch']:['sword','pick','axe','plank','apple','torch'],
    kills:{},quests:{},slot:0}
}
export const nextXp=p=>p.level*90
export function experience(p,amount){
  p.xp+=amount
  while(p.xp>=nextXp(p)){
    p.xp-=nextXp(p);p.level++;p.hp=100;p.hunger=100
  }
}
export function addItem(p,id,n=1){
  if(!blocks[id]&&!gear[id])return
  p.inv[id]=(p.inv[id]||0)+n
  if(p.inv[id]<=0){delete p.inv[id];p.belt=p.belt.map(s=>s===id?null:s)}
}
export function damage(p,avatar){
  const id=p.belt[p.slot]
  const bonus=avatar===0&&/sword/i.test(id)?.25:avatar===2&&id==='staff'?.4:avatar===3&&/bow/i.test(id)?.35:0
  return Math.min(195,Math.round((gear[id]?.[2]||4)*(1+bonus)+(p.level-1)*2))
}
export function craftable(p,recipe){
  return Object.entries(recipe[2]).every(([id,n])=>(p.inv[id]||0)>=n)
}
export function craft(p,index){
  const recipe=recipes[index]
  if(!recipe||!craftable(p,recipe))return false
  for(const [id,n] of Object.entries(recipe[2]))addItem(p,id,-n)
  addItem(p,recipe[0],recipe[1])
  experience(p,8)
  return true
}
export const progress=(p,i)=>{
  const q=quests[i]
  return q.item?(p.inv[q.item]||0):Math.max(0,(p.kills[q.kill]||0)-(p.quests[i]||0))
}
export function quest(p,i,creative){
  const q=quests[i]
  if(!q||p.quests[i]==='done'||quests.some((t,j)=>j<i&&t.npc===q.npc&&p.quests[j]!=='done'))return false
  if(p.quests[i]===undefined){
    p.quests[i]=p.kills[q.kill]||0
    return 'accepted'
  }
  if(progress(p,i)<q.need)return false
  if(q.item&&!creative)addItem(p,q.item,-q.need)
  for(const [id,n] of Object.entries(q.reward))addItem(p,id,n)
  experience(p,q.xp)
  p.quests[i]='done'
  return 'done'
}
