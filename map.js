// 街の配置データだけを作る (絵は view3d.js)。x は東、y は南
const BW=400,BH=200,RD=130,COLS=6,ROWS=8,W=RD+COLS*(BW+RD),H=RD+ROWS*(BH+RD);
const rr=(l,h)=>l+Math.random()*(h-l),ri=(l,h)=>Math.floor(rr(l,h+1)),pick=v=>v[Math.floor(Math.random()*v.length)],ch=p=>Math.random()<p;
const mix=v=>{v=[...v];for(let i=v.length;i-->1;){const j=ri(0,i);[v[i],v[j]]=[v[j],v[i]]}return v};
const SOLID={tree:[14,12],vend:[36,24],plant:[74,18],bins:[54,22],box:[36,24],post:[26,20],bench:[70,20],lamp:[10,10],pole:[10,10],parked:[92,38],shrine:[170,66],fountain:[108,56],phone:[24,24],hydrant:[12,12],stall:[78,40],hay:[40,30],scare:[10,10],shed:[70,50],truck:[104,44],jizo:[40,18],wall:[96,10],crystal:[46,26],mush:[24,16],ship:[84,60],rock2:[52,28],crater:[70,40],shida:[14,12],acac:[16,12],boul:[58,30],ant:[24,18],skel:[96,40],tuskb:[60,26],geys:[30,20],dead:[12,10],icep:[44,26],mamo:[84,44],tent:[70,46],timem:[84,60],nbed:[0,0],nplay:[0,0]};
// 名所の当たり判定 [左,上,幅,奥行] を名所の中心から
const GATE=(x,w=16)=>[[-x-w/2,-8,w,16],[x-w/2,-8,w,16]];
const LSOL={torii:GATE(72),senbon:[[-32,-70,8,140],[24,-70,8,140]],tsuzumi:GATE(66,34),redgate:GATE(66,20),arch:[[-150,-16,300,32]],susp:[[-160,-18,320,36]],tower:[[-62,-58,30,30],[32,-58,30,30],[-62,28,30,30],[32,28,30,30]],rocks:[[-80,-34,86,62],[34,-20,46,40]],dune:[],lantern:[[-60,-8,14,16],[-7,-8,14,16],[46,-8,14,16]],pyramid:[[-104,-74,208,148]],colosseum:[[-116,-70,232,140]],sands:[[-120,-34,240,68]],opera:[[-128,-54,256,108]],mosque:[[-112,-66,224,132]],taj:[[-112,-66,224,132]],castle:[[-92,-68,184,136]],parthenon:[[-104,-60,208,120]],onsen:[[-104,-44,208,88]],dino:[[-70,-26,130,52]]};
const lmSolids=t=>({kopje:[[-104,-52,208,104]],volc:[[-110,-66,220,132]],bones:[[-120,-30,30,60],[90,-30,30,60]],icecave:[[-104,-60,64,110],[40,-60,64,110],[-104,-60,208,34]],gtree:[[-44,-34,88,68]]}[t])||LSOL[t]||[[-56,-48,112,96]];
const FILL={
 city:[['街',35],['公園',4],['池',1],['神社',2],['駐車場',1],['広場',3]],
 town:[['街',25],['公園',7],['池',3],['神社',2],['駐車場',4],['広場',3],['畑',2]],
 rural:[['田んぼ',15],['畑',8],['農家',9],['林',7],['池',3],['神社',2],['公園',2]],
 world:[['街',32],['公園',7],['池',2],['広場',5]]};FILL.worldx=FILL.world;FILL.anc=0;const FANC=[0,[['シダの森',18],['倒木の広場',10],['古代の池',8],['苔の岩場',10]],[['アカシアの丘',16],['風の草原',14],['水場',7],['アリ塚の原',9]],[['溶岩の池',8],['火山岩の原',14],['湯気の谷',10],['枯れ木の林',14]],[['タールの池',9],['化石の原',13],['ヤシの林',13],['岩の丘',11]],[['マンモスの群れ',9],['氷の柱',14],['凍った池',7],['雪の林',16]]];FILL.star=[['結晶の森',16],['星の花畑',12],['光る池',6],['クレーター',12]];
const HT={paris:[136,170],london:[100,136],ny:[136,202],bcn:[128,162],rome:[96,130],ams:[100,134],sf:[98,122],ist:[96,130],moscow:[98,134],cairo:[70,134],dubai:[70,104],agra:[70,104],rio:[62,122],sg:[84,104],syd:[88,104],seoul:[58,62],bj:[58,62],athens:[62,98],bkk:[66,100]};
const TOWERS={ny:.38,dubai:.5,sg:.32,syd:.25,seoul:.32,bj:.12,bkk:.18,london:.08,rio:.12,moscow:.05};
function makeMap(S){
 const spots=[],objs=[],solids=[],people=[],cars=[],places=[],blocks=[],jp=!S.arch,area=S.area;
 const put=(t,x,y,o={})=>{objs.push({t,x,y,v:ri(0,3),...o});const s=SOLID[t];if(s)solids.push({x:x-s[0]/2,y:y-s[1],w:s[0],h:s[1]});if(t==='bench')for(const i of[-18,18])spots.push({x:x+i,y:y-9,h:19,gx:x+i,gy:y+13,k:t});if(t==='wall')for(const i of[-26,26])spots.push({x:x+i,y:y-5,h:27,gx:x+i,gy:y+13,k:t});if(t==='parked')spots.push({x:x+32,y:y-12,h:18.4,gx:x+32,gy:y+13,k:t});if(t==='carton')spots.push({x,y,h:1.5,gx:x,gy:y,k:t})};
 const kinds=mix((S.anc?FANC[S.anc]:FILL[area]).flatMap(([k,n])=>Array(n).fill(k)));
 const hb=4*COLS+2;kinds.splice(hb,0,'自宅','名所');
 for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)blocks.push({x:RD+c*(BW+RD),y:RD+r*(BH+RD),k:kinds[r*COLS+c]});
 const bld=(t,x,y,w,o={})=>{const d=o.d||82,h=HT[S.arch]&&(t==='house'||t==='shop')?ri(...HT[S.arch]):t==='house'?64:t==='farm'?58:t==='shop'?ri(84,100):t==='tower'?ri(230,430):ri(130,215);objs.push({t,b:1,x,y,w,d,h,c:ri(0,99),v:ri(0,99),...o});solids.push({x:x-w/2,y:y-d,w,h:d})};
 const row=(x,y,types,wl,wh,gl,gh,o)=>{let q=x+4;while(true){const t=pick(types),left=x+BW-4-q;if(left<wl)break;let w=ri(wl,wh);if(left<w)w=left;bld(t,q+w/2,y,w,o);q+=w+rr(gl,gh)}};
 const tw=TOWERS[S.arch]||0,types=jp?(area==='city'?['biru','biru','shop','shop','shop','biru','house']:['house','house','shop','shop','biru']):['house','house','shop','shop','shop'];
 const small=jp?['vend','plant','bins','box','post','lamp','vend','plant']:['plant','lamp','bench','bins','plant',...({london:['phone','phone'],ny:['hydrant','hydrant'],cairo:['stall','stall'],ist:['stall','stall'],agra:['stall','stall'],bkk:['stall','stall'],rio:['stall'],bj:['stall'],bcn:['stall'],paris:['stall']}[S.arch]||[])];
 let home;
 for(const b of blocks){const{x,y,k}=b;places.push({x:x+BW/2,y:y+BH/2,k:k==='名所'?S.ln:k==='街'?'家なみ':k==='自宅'?S.anc?'タイムマシンの近く':S.star?'宇宙船の近く':'自宅の近く':k});if(S.anc&&k!=='名所'){const P=(t,l,q=14)=>{for(const[i,j]of l)put(t,x+i+rr(-q,q),y+j+rr(-9,9),{c:ri(0,99)})},pool=(t)=>{objs.push({t,x:x+200,y:y+104,c:ri(0,99)});solids.push({x:x+112,y:y+62,w:176,h:84})},six=[[40,60],[130,44],[262,52],[362,70],[66,176],[348,182]],five=[[60,60],[200,48],[340,66],[110,170],[300,176]],tr=['','shida','acac','dead','tree','tree'][S.anc];
   if(k==='自宅'){put('timem',x+BW/2,y+118);P(tr,[[50,70],[350,80]]);P('boul',[[70,176]]);home={x:x+BW/2,y:y+BH-28}}
   else if(/森|林|丘$/.test(k)&&k!=='岩の丘'){P(tr,k==='アカシアの丘'?five:six);if(ch(.6))P('boul',[[210,120]])}
   else if(/池|水場/.test(k)){pool({溶岩の池:'lava',タールの池:'tar',凍った池:'icep0'}[k]||'pond');P(tr,[[36,60],[366,180]]);P('boul',[[360,62],[46,182]])}
   else if(k==='倒木の広場'){put('log',x+200,y+110);P('shida',[[50,60],[350,170]]);spots.push({x:x+180,y:y+102,h:22,gx:x+180,gy:y+128,k:'wall'},{x:x+226,y:y+102,h:22,gx:x+226,gy:y+128,k:'wall'});solids.push({x:x+130,y:y+90,w:140,h:22})}
   else if(k==='苔の岩場'||k==='火山岩の原'||k==='岩の丘'){P('boul',five);P(tr,[[210,120]])}
   else if(k==='風の草原'){P('acac',[[300,70]]);P('boul',[[90,150]])}
   else if(k==='アリ塚の原'){P('ant',six);P('acac',[[206,118]])}
   else if(k==='湯気の谷'){P('geys',five);P('boul',[[210,120]])}
   else if(k==='化石の原'){P('skel',[[120,80],[290,160]]);P('tuskb',[[310,64],[90,176]]);if(ch(.5))P('tent',[[204,112]])}
   else if(k==='マンモスの群れ'){P('mamo',[[90,84],[250,70],[180,164],[330,150]])}
   else if(k==='氷の柱'){P('icep',five);P('tree',[[210,120]])}
   continue}
  if(S.star&&k!=='名所'){const P=(t,l)=>{for(const[i,j]of l)put(t,x+i+rr(-12,12),y+j+rr(-8,8),{c:ri(0,99)})};if(k==='自宅'){put('ship',x+BW/2,y+118);P('crystal',[[50,70],[350,80]]);P('mush',[[60,180],[340,184],[110,60]]);home={x:x+BW/2,y:y+BH-28}}if(k==='結晶の森'){P('crystal',[[50,56],[142,96],[236,50],[330,100],[80,176],[190,170],[352,188]]);P('mush',[[284,150]])}if(k==='星の花畑'){P('mush',[[60,60],[330,76],[200,176]]);P('rock2',[[180,80]]);put('tree',x+376,y+30);put('tree',x+26,y+170)}if(k==='光る池'){objs.push({t:'pond',x:x+200,y:y+104});solids.push({x:x+112,y:y+62,w:176,h:84});P('crystal',[[46,60],[356,176]]);P('mush',[[350,50],[50,180]])}if(k==='クレーター'){P('crater',[[120,100],[290,140]]);P('rock2',[[40,50],[350,50]]);P('crystal',[[210,50]])}continue}
  if(k==='街'){
   if(area==='city'||tw>0&&ch(tw)){ // 2列にぎっしり
    row(x,y+70,area==='city'?['biru','biru','tower','biru']:['tower','tower','biru'],84,120,26,44,{d:58});row(x,y+158,types,82,118,26,42,{d:60});
    let p=x+34;while(p<x+BW-20){put(pick(small),p,y+BH+rr(2,8));p+=rr(112,160)}}
   else{const nar=S.arch==='ams'||S.arch==='sf';row(x,y+134,types,nar?62:S.arch==='athens'||S.arch==='rio'?74:96,nar?84:S.arch==='athens'||S.arch==='rio'?104:134,nar?24:32,nar?34:56);
    let p=x+30;while(p<x+BW-20){put(pick(small),p,y+BH-rr(4,12));p+=rr(100,145)}if(ch(.7))put('tree',x+rr(30,BW-30),y+20)}
   if(jp?area==='city'&&ch(.5):1)for(const i of[-8,BW+8])if(ch(.6))put('tree',x+i,y+BH+12)}
  if(k==='自宅'){const T=jp?'house':'house';bld(T,x+58,y+134,104);bld('house',x+BW/2,y+134,128,{home:1,v:3,c:0,h:S.arch&&!['seoul','bj'].includes(S.arch)?86:S.arch?60:64});bld(area==='rural'?'house':'shop',x+BW-58,y+134,106);put('plant',x+BW/2-82,y+BH-10);put('plant',x+BW/2+82,y+BH-10);put('tree',x+BW/2-86,y+70);put('lamp',x+BW-20,y+BH-4);home={x:x+BW/2,y:y+BH-28}}
  if(k==='名所'){objs.push({t:'lm',x:x+BW/2,y:y+100});for(const[X,Y,w,h]of lmSolids(S.lm))solids.push({x:x+BW/2+X,y:y+100+Y,w,h});if(S.anc)for(const i of[30,BW-30]){put(['','shida','acac','dead','tree','tree'][S.anc],x+i,y+34,{c:i});put('boul',x+i+10,y+BH-4,{c:i})}else{for(const i of[24,BW-24]){put('tree',x+i,y+34);put('lamp',x+i,y+BH-2)}put('bench',x+90,y+BH+2);put('bench',x+BW-90,y+BH+2)}}
  if(k==='公園'){for(const[i,j]of[[44,60],[130,40],[276,46],[360,66],[60,176],[352,180]])put('tree',x+i+rr(-12,12),y+j);put('bench',x+130,y+BH-18);put('bench',x+275,y+BH-18);put('lamp',x+165,y+70);put('wall',x+88,y+14);put('wall',x+318,y+14)}
  if(k==='池'){objs.push({t:'pond',x:x+200,y:y+104});solids.push({x:x+112,y:y+62,w:176,h:84});for(const[i,j]of[[34,60],[366,60],[40,180],[364,184],[200,34]])put('tree',x+i,y+j);put('bench',x+200,y+BH-6)}
  if(k==='神社'){put('shrine',x+BW/2,y+100);objs.push({t:'torii',x:x+BW/2,y:y+BH+4});solids.push({x:x+BW/2-45,y:y+BH-4,w:12,h:12},{x:x+BW/2+33,y:y+BH-4,w:12,h:12});for(const[i,j]of[[36,80],[362,84],[60,184],[340,182],[84,50],[316,46]])put('tree',x+i,y+j);put('wall',x+80,y+BH+2);put('wall',x+320,y+BH+2)}
  if(k==='駐車場')for(let i=0;i<3;i++)for(const q of[72,180])if(ch(.72))put('parked',x+75+i*127,y+q);
  if(k==='広場'){put('fountain',x+200,y+130);put('bench',x+70,y+60);put('bench',x+330,y+60);put('plant',x+66,y+184);put('plant',x+334,y+184);put('lamp',x+20,y+110);put('lamp',x+380,y+110);if(!jp)for(const i of[90,310])put('tree',x+i,y+130)}
  // 田舎
  if(k==='農家'){bld('farm',x+rr(110,150),y+124,136);put('shed',x+BW-70,y+96);if(ch(.6))put('truck',x+rr(230,260),y+170);for(const[i,j]of[[28,50],[260,46],[372,170],[30,182]])put('tree',x+i,y+j);if(ch(.5))put('hay',x+330,y+176);if(ch(.5))put('vend',x+200,y+BH+4)}
  if(k==='林')for(let i=0;i<13;i++)put('tree',x+24+i%7*58+rr(-12,12),y+(i<7?58:158)+rr(-34,34));
  if(k==='畑'){objs.push({t:'field',x:x+200,y:y+100});if(ch(.7))put('scare',x+rr(120,280),y+100);if(ch(.5))put('hay',x+40,y+BH+2);if(ch(.4))put('truck',x+BW-70,y+BH+8)}
  if(k==='田んぼ'){objs.push({t:'paddy',x:x+200,y:y+100});if(ch(.35))put('scare',x+rr(80,320),y+100);if(ch(.25))put('jizo',x+rr(50,350),y+BH+12);if(ch(.3))put('tree',x+pick([-8,BW+8]),y+BH+8)}
 }
 if(S.star||S.anc)return{spots,objs,solids,people,cars,places,blocks,home};
 if(jp)for(const b of blocks)put('pole',b.x-12,b.y-8);
 for(const b of mix(blocks).slice(0,20)){if(['名所','田んぼ','畑'].includes(b.k))continue;const x=b.x+rr(20,BW-20),y=b.y+BH+13;if(!solids.some(s=>x+24>s.x&&x-24<s.x+s.w&&y+20>s.y&&y-20<s.y+s.h))put('carton',x,y)}
 const np=area==='rural'?10:18;for(const b of mix(blocks)){if(people.length>=np)break;if(['神社','自宅','名所','林'].includes(b.k))continue;const x=b.x+rr(10,BW-10),y=b.y+BH+16;if(solids.some(s=>x+16>s.x&&x-16<s.x+s.w&&y+12>s.y&&y-14<s.y+s.h))continue;people.push({x,y,dir:0,wait:0,k:{c:pick(['#a8453a','#3d6791','#5a7d5f','#6f5d86','#d8d3c8','#c08a3e']),p:pick(['#3a4458','#4f4650','#7d6a52']),h:pick(['#241d22','#543628','#aaa39c']),sk:pick(['#eec3a0','#d39e76','#9a6a48'])}});solids.push({x:x-9,y:y-8,w:18,h:14})}
 for(let r=1;r<ROWS;r++){if(area==='rural'&&r%3!==1)continue;const d=r%2?1:-1;for(const x of area==='city'?[0,W/2]:[0])cars.push({x:x+rr(0,W/2),y:r*(BH+RD)+RD/2+(d>0?24:-20),d,v:0,max:rr(80,120),c:S.arch==='ny'&&ch(.6)?6:ri(0,5),honk:0,wait:0})}
 return{spots,objs,solids,people,cars,places,blocks,home}}
