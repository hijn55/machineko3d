// 自宅の庭。つかまえた猫が暮らす。描画は view3d.js をそのまま使う
const YX=W/2,YY=H/2,YT=YY-310;
// 庭の大きさ。猫の種類が増えると広がる。[種類の数, 庭のはばの半分, 奥ゆき]
const YARDS=[[0,210,400],[10,290,470],[20,390,560],[50,450,620],[120,520,680],[200,590,740]],yardOf=n=>YARDS.findLastIndex?YARDS.findLastIndex(y=>n>=y[0]):YARDS.reduce((a,y,i)=>n>=y[0]?i:a,0);
// 家の大きさ。わが家のレベルで大きくなる。[はば, 奥ゆき, 高さ]
const HSIZE=[[170,84,52],[230,98,60],[300,112,66],[335,118,70],[370,124,74]];
// [種類の数, 名前]
const GROW=[[5,'木のベンチ'],[10,'キャットタワー'],[20,'池'],[35,'岩山'],[50,'こたつ'],[80,'噴水'],[120,'大きなタワー'],[180,'花だんと灯り'],[220,'金の猫の像'],[300,'お祭りの屋台'],[400,'金の猫の門']];
const HEART=[0,3,8,16,28,45],heartLv=n=>{let l=0;while(l<5&&n>=HEART[l+1])l++;return l};
const TKEY=Object.keys(TRAITS),homeTrait=k=>k.wild?['lazy','shy','play'][k.i%3]:TKEY[(k.i*7+3)%TKEY.length];
const farmOf=s=>{const bl=gradeOf(s,'bed');return{bed:BEDS.map((_,i)=>s.bed?.[i]||null),tank:TANKS.map((_,i)=>s.tank?.[i]||null),bn:bedN(bl),bl,hl:gradeOf(s,'house'),tn:tankN(gradeOf(s,'tank')),tl:gradeOf(s,'tank'),wl:gradeOf(s,'work')}};
const nearFarm=w=>{let b=null,B=62;for(const o of w.m.objs)if(o.t==='bed'||o.t==='koi'||o.t==='work'||o.t==='nbed'||o.t==='nplay'){const d=Math.hypot(o.x-w.p.x,o.y-18-w.p.y);if(d<B){B=d;b=o.t}}return b};
function homeMap(n,F,HS){
 const objs=[],solids=[],spots=[],put=(t,x,y,o={},s)=>{objs.push({t,x,y,v:(x*3+y|0)%4,...o});if(s)solids.push({x:x-s[0]/2,y:y-s[1],w:s[0],h:s[1]})},sp=(x,y,h,gx,gy,k)=>spots.push({x,y,h,gx,gy,k});
 const T=YT,g=yardOf(n),[,M,D0]=YARDS[g],has=i=>n>=GROW[i][0],big=g>1,hl=F.hl||1,[hw,hd,hh]=HSIZE[hl-1];
 // 左に寝床と遊び場、右に畑。ある分だけ場所をとる
 const fur=[];let fy=T+170;for(const[t,k]of[['nbed','bed'],['nplay','play']]){const l=[2,1,0].flatMap(i=>Array(Math.min(6,HS?.[k][i]||0)).fill(i)).slice(0,6);l.forEach((i,j)=>fur.push([t,i,j%3,fy+(j/3|0)*100]));if(l.length)fy+=Math.ceil(l.length/3)*100+10}
 const r2=big||F.bn>3,by=T+(big?190:170),ty=by+(r2?92:0)+(big?126:100),wy=ty+(big?114:95),YL=fur.length?320:0,B=Math.max(T+D0,wy+36,fur.length?fy-68:0),L=YX-M-YL,R=YX+M+300,FX=YX+M+55;
 objs.push({t:'farm',b:1,home:1,x:YX,y:T+130,w:hw,d:hd,h:hh,c:0,v:3,hl});solids.push({x:YX-hw/2,y:T+130-hd,w:hw,h:hd+28});
 {const k=Math.floor((hw-40)/38);for(let i=0;i<=k;i++){const x=YX+(i-k/2)*38;sp(x,T+146,8.5,x,T+174,'engawa')}}
 for(let x=L;x<R;x+=75){put('hedge',x+37,T,{g});if(Math.abs(x+37-YX)>60)put('hedge',x+37,B,{g})}for(let y=T;y<B;y+=62){put('hedge',L,y+34,{r:1,g});put('hedge',R,y+34,{r:1,g})}
 solids.push({x:L-10,y:T-14,w:R-L+20,h:26},{x:L-10,y:B-14,w:R-L+20,h:26},{x:L-12,y:T,w:24,h:B-T},{x:R-12,y:T,w:24,h:B-T});
 for(const[x,y]of[[L+60,T+80],[R-60,T+90],[R-190,T+60],...(g>2?[[L+70,B-60],[R-70,B-70]]:[]),...(g>3?[[YX-M+40,B-50],[YX+M-20,B-50]]:[]),...(g>4?[[YX-M+30,T+150],[YX-230,T+70],[YX+M-60,T+150]]:[])])put('tree',x,y,{},[14,12]);
 for(const[i,x,y]of[[0,YX-Math.min(215,M-45),T+215],[1,YX+Math.min(205,M-45),T+222],[2,YX-60,B-60]]){put('cushion',x,y,{v:i});sp(x,y,3,x,y,'cushion')}
 for(const[x,y]of[[YX+90,T+225],...(big?[[YX-330,YY-40],[YX+330,B-150]]:[])]){put('carton',x,y);sp(x,y,1.5,x,y,'carton')}
 if(has(0)){put('bench',YX-130,B-90,{},[70,20]);for(const i of[-18,18])sp(YX-130+i,B-99,19,YX-130+i,B-77,'bench')}
 const tower=(x,y,k)=>{put('cattree',x,y,{k},[46,30]);for(const[a,b,h]of k?[[-14,-8,24],[14,-18,46],[-12,-20,70],[8,-12,94]]:[[-13,-8,24],[13,-18,46],[-8,-16,68]])sp(x+a,y+b,h,x+(a<0?-16:16),y+13,'tower')};
 if(has(1))tower(YX+215,YY-30,0);if(has(6))tower(YX-250,YY-90,1);
 if(has(2)){put('pond',YX-270,YY+130);solids.push({x:YX-270-88,y:YY+88,w:176,h:84})}
 if(has(3)){put('rocks',YX+300,YY+110,{},[110,56]);for(const[a,b,h]of[[-30,-14,20],[4,-34,40],[34,-12,24]])sp(YX+300+a,YY+110+b,h,YX+300+(a<0?-34:a>10?34:0),YY+124,'rock')}
 if(has(4)){put('kotatsu',YX-20,YY+20,{},[56,40]);for(const[a,b]of[[-40,-18],[40,-18],[-14,12],[16,12]])sp(YX-20+a,YY+20+b,1,YX-20+a,YY+20+b,'cushion');sp(YX-20,YY,21,YX-20,YY+33,'bench')}
 if(has(5))put('fountain',YX+130,B-90,{},[108,56]);
 if(has(7)){for(const x of[YX-190,YX+190]){put('plant',x,T+178,{},[74,18]);put('lamp',x+52,T+176,{},[10,10])}for(const x of[YX-85,YX+85])put('lamp',x,B-34,{},[10,10])}
 if(has(8)){put('goldcat',YX+20,B-150,{},[40,26])}
 if(has(9))put('stall',YX+340,YY-10,{},[80,40]);
 if(has(10))for(const x of[YX-58,YX+58])put('goldcat',x,B-64,{},[40,26]);
 // 寝床と遊び場。買った物が並ぶ（よい物から6つまで）
 for(const[t,i,j,y]of fur){const x=L+68+j*94;put(t,x,y,{k:i},[66,34]);for(const[a,b,h]of t==='nbed'?[[[0,-15,13]],[[0,-15,11]],[[-15,-2,6],[15,-2,6]]][i]:[[],[[0,-16,26]],[[-26,-22,62],[26,-22,48],[0,-7,34]]][i])sp(x+a,y+b,h,x+(a||0),y+14,'cushion')}
 // 畑・いけす・作業台
 F.bed.forEach((c,i)=>(r2||i<3)&&put('bed',FX+i%3*84,by+(i/3|0)*92,{c,on:i<F.bn,l:F.bl},[70,44]));F.tank.forEach((c,i)=>put('koi',FX+i*84,ty,{c,on:i<F.tn,l:F.tl},[70,46]));put('work',FX+85,wy,{l:F.wl},[92,38]);
 // 塀の外の家
 for(const[x,y,t,v]of[[L-150,T+60,'house',1],[L-170,B-170,'house',2],[R+160,T+80,'house',0],[R+170,B-130,'house',4],[YX+M+110,T-115,'house',0],[YX-300,T-110,'house',2],[YX+10,T-130,'house',1],[YX+290,T-105,'house',4]])objs.push({t,b:1,x,y,w:124,d:84,h:64,c:v,v});
 return{yd:{L,R,T,B,M,g},objs,solids,spots,people:[],cars:[],places:[],blocks:[],flat:2}}
// save: dex 種類→数, aff なかよし, met 会ったことがある
function makeHome(save,max,now=new Date){now=new Date(now);
 const own=ownOf(save),m=homeMap(own.length,farmOf(save),save.house),fresh=own.filter(k=>!save.met[k.i]),mo=now.getMonth(),hr=now.getHours();
 const rest=mix(own.filter(k=>save.met[k.i])).sort((a,b)=>heartLv(save.aff[b.i]||0)-heartLv(save.aff[a.i]||0)),top=rest.slice(0,Math.floor(max/3)),res=[...mix(fresh),...top,...mix(rest.slice(top.length))].slice(0,max);
 const S={n:'わが家',area:'home',bg:'hill',style:'jp',shops:['猫缶'],A:AREAS.city},w={S,m,yard:1,own,fresh,p:{x:YX+(own.length>=50?70:0),y:YY-60,ph:0,sp:0},h:HEROES[save.hero],hero:save.hero,season:mo<2||mo>10?3:mo<5?0:mo<8?1:2,tod:hr>=5&&hr<10?0:hr>=10&&hr<16?1:hr>=16&&hr<19?2:3,rain:false,cats:[],line:[],trail:[],bait:null,traps:[],ev:[],aff:save.aff,still:0,pet:0};
 const free=mix(m.spots);for(const k of res)addHome(w,k,free);return w}
function addHome(w,k,free){let x=w.p.x,y=w.p.y+60;const Y=w.m.yd;for(let t=0;t<200;t++){x=rr(Y.L+40,YX+Y.M-40);y=rr(Y.y0||Y.T+190,Y.B-40);if(!blocked(w.m,x,y,12)&&!w.cats.some(c=>Math.hypot(c.x-x,c.y-y)<34))break}
 const c={id:++uid,x,y,k,q:RARE[k.r],mode:'sit',t:rr(1,7),dx:0,dy:1,ph:0,pose:pick(['sit','loaf']),h:0,tr:homeTrait(k),alert:0,cd:rr(0,4)};w.cats.push(c);const s=free&&ch(.6)&&free.find(s=>canSit(c,s));if(s){climb(c,s);c.hop=null}return c}
const canSit=(c,s)=>!s.by&&(!c.k.wild||s.k==='rock'||(c.k.z<1.3&&s.k!=='carton'))&&(s.k!=='rock'||c.k.wild||ch(.3));
const nearest=w=>{let b=null,B=50;for(const c of w.cats){const d=Math.hypot(c.x-w.p.x,c.y-w.p.y)-(c.k.z>1.3?8:0);if(d<B){B=d;b=c}}return b};
// なでる。なかよし度が上がった段を返す
function petHome(w){const c=nearest(w);if(!c||w.pet>0)return null;const a=w.aff[c.k.i]||0;w.aff[c.k.i]=a+1;w.pet=1.5;c.mode='pet';c.t=1.5;c.pose='sit';c.goal=null;return{c,up:heartLv(a+1)>heartLv(a)?heartLv(a+1):0}}
const feedHome=w=>{if(w.bait)return false;const f=w.p.y+52;w.bait={x:w.p.x,y:blocked(w.m,w.p.x,f)?w.p.y:f,t:11};const l=w.cats.filter(c=>c.mode!=='pet').sort((a,b)=>Math.hypot(a.x-w.p.x,a.y-w.p.y)-Math.hypot(b.x-w.p.x,b.y-w.p.y)).slice(0,12);l.forEach((c,i)=>{off(c);c.goal=null;const a=i*.524+.2,R=32+(c.k.z>1.3?10:0)+(i%2)*16;c.mode='lure';c.t=8;c.think=0;c.to={x:w.bait.x+Math.cos(a)*R,y:w.bait.y+Math.sin(a)*R*.9}});return true};
function stepHome(w,dt,inp){const{m,p}=w,mag=Math.min(1,Math.hypot(inp.x,inp.y)),sp=w.pet>0||mag<.12?0:mag<.55?76:w.h.sp*.85;p.sp=sp;w.pet-=dt;w.still=sp?0:w.still+dt;
 if(sp){const a=Math.atan2(inp.y,inp.x);walk(m,p,a,sp*dt);p.ph+=sp*dt*.075}else p.ph=0;
 if(w.bait&&(w.bait.t-=dt)<=0)w.bait=null;
 for(const c of w.cats){if(c.hop&&(c.hop.t-=dt)<=0)c.hop=null;c.t-=dt;c.cd-=dt;const d=Math.hypot(c.x-p.x,c.y-p.y);let v=0;const lv=heartLv(w.aff[c.k.i]||0);
  if((lv>1||c.tr==='love')&&w.still>.6&&c.cd<=0&&d<260&&d>44&&!c.on&&(c.mode==='sit'||c.mode==='walk')){c.cd=rr(9,16)-lv;if(ch(.35+lv*.12)&&clear(m,c.x,c.y,p.x,p.y)){c.goal=null;c.mode='come';c.t=6}}
  if(c.mode==='pet'){if(c.t<=0){c.mode='sit';c.t=rr(2,5)}}
  else if(c.mode==='come'){v=78;c.dx=(p.x-c.x)/(d||1);c.dy=(p.y-c.y)/(d||1);if(d<34||c.t<=0){c.mode='sit';c.pose='sit';c.t=rr(4,8);v=0}}
  else if(c.mode==='lure'){const z=c.to,D=Math.hypot(z.x-c.x,z.y-c.y);if(D<7){c.mode='eat';c.t=rr(4,6);const a=Math.atan2((w.bait?.y??c.y)-c.y,(w.bait?.x??c.x)-c.x);c.dx=Math.cos(a);c.dy=Math.sin(a)}else{v=125;if((c.think=(c.think||0)-dt)<=0){const a=Math.atan2(z.y-c.y,z.x-c.x);c.think=.12;if(clear(m,c.x,c.y,z.x,z.y)){c.dx=Math.cos(a);c.dy=Math.sin(a)}else{for(const o of[.5,-.5,1,-1,1.6,-1.6,2.3,-2.3])if(clear(m,c.x,c.y,c.x+Math.cos(a+o)*50,c.y+Math.sin(a+o)*50)){c.dx=Math.cos(a+o);c.dy=Math.sin(a+o);c.think=.6;break}}}if(c.t<=0){c.mode='sit';c.t=2}}}
  else if(c.mode==='eat'){if(c.t<=0){c.mode='sit';c.pose='sit';c.t=rr(1,4)}}
  else if(c.mode==='play'){v=125;const a=Math.atan2(c.dy,c.dx)+(c.spin||1)*3.1*dt;c.dx=Math.cos(a);c.dy=Math.sin(a);if(c.t<=0){c.mode='sit';c.pose='sit';c.t=rr(2,5)}}
  else if(c.mode==='sit'){if(c.t<=0){if(c.on)off(c);
    else if(c.tr==='play'&&ch(.4)){c.mode='play';c.t=rr(1.6,3);c.spin=pick([-1,1]);const a=rr(0,6.3);c.dx=Math.cos(a);c.dy=Math.sin(a);const e=w.cats.find(q=>q!==c&&q.mode==='sit'&&!q.on&&Math.hypot(q.x-c.x,q.y-c.y)<120);if(e){e.mode='play';e.t=c.t;e.spin=c.spin;e.dx=-c.dx;e.dy=-c.dy}continue}
    const s=ch({lazy:.75,box:.7,shy:.5}[c.tr]||.4)?mix(m.spots).find(s=>canSit(c,s)&&Math.hypot(s.gx-c.x,s.gy-c.y)<420&&clear(m,c.x,c.y,s.gx,s.gy)):null;
    if(s){const D=Math.max(1,Math.hypot(s.gx-c.x,s.gy-c.y));c.goal=s;c.mode='walk';c.dx=(s.gx-c.x)/D;c.dy=(s.gy-c.y)/D;c.t=D/52+1.5}
    else{for(let i=0;i<10;i++){const a=rr(0,7),l=rr(60,200);if(clear(m,c.x,c.y,c.x+Math.cos(a)*l,c.y+Math.sin(a)*l)){c.mode='walk';c.dx=Math.cos(a);c.dy=Math.sin(a);c.t=l/52;break}}if(c.mode==='sit')c.t=1}}}
  else if(c.mode==='walk'){v=52;if(c.goal&&Math.hypot(c.goal.gx-c.x,c.goal.gy-c.y)<8){if(!c.goal.by){climb(c,c.goal);continue}c.goal=null;c.t=0}if(c.t<=0){c.goal=null;c.mode='sit';c.pose=pick(c.tr==='lazy'?['loaf','sleep']:['sit','loaf','sit','sleep']);c.t=rr(3,9)}}
  if(v){const h=slide(m,c,c.dx*v*dt,c.dy*v*dt,8);if(h&&c.mode==='play')c.spin*=-1;if(h===2&&(c.mode==='walk'||c.mode==='come')){c.goal=null;c.mode='sit';c.t=1}c.ph+=v*dt*.13}}
 for(const a of w.cats)if(!a.on&&a.mode==='sit')for(const b of w.cats)if(b!==a&&!b.on){const x=a.x-b.x,y=a.y-b.y,D=Math.hypot(x,y),r=15+((a.k.z>1.3)+(b.k.z>1.3))*6;if(D<r&&D>.01)slide(m,a,x/D*14*dt,y/D*14*dt,8)}}
