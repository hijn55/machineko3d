// ゲームの中身 (描画なし)。step(w,dt,input) を呼ぶと進む
const TIME=180,NCAT=28,PACE=.74;// PACE は歩く人と猫の速さ
const blocked=(m,x,y,r=9)=>{if(x<14||y<20||x>W-14||y>H-8)return true;for(const s of m.solids)if(x+r>s.x&&x-r<s.x+s.w&&y+3>s.y&&y-r<s.y+s.h)return true;return false};
const slide=(m,o,dx,dy,r)=>{let hit=0;if(!blocked(m,o.x+dx,o.y,r))o.x+=dx;else hit++;if(!blocked(m,o.x,o.y+dy,r))o.y+=dy;else hit++;return hit};
// 角や細い物に引っかかったら、まわりこむ
const walk=(m,p,a,l)=>{const x=p.x,y=p.y;slide(m,p,Math.cos(a)*l,Math.sin(a)*l,9);if(Math.hypot(p.x-x,p.y-y)>l*.3){p.turn=0;return}p.x=x;p.y=y;const s=p.turn||1;for(const o of[.7*s,-.7*s,1.2*s,-1.2*s,1.55*s,-1.55*s]){const X=x+Math.cos(a+o)*l,Y=y+Math.sin(a+o)*l;if(!blocked(m,X,Y,9)&&!blocked(m,x+Math.cos(a+o)*12,y+Math.sin(a+o)*12,9)){p.x=X;p.y=Y;p.turn=Math.sign(o);return}}};
const clear=(m,x,y,X,Y)=>{const n=Math.ceil(Math.hypot(X-x,Y-y)/14);for(let i=1;i<=n;i++)if(blocked(m,x+(X-x)*i/n,y+(Y-y)*i/n))return false;return true};
// 主人公が歩いて行ける場所を塗りつぶしで調べる
const reach=(m,x,y)=>{const N=12,gw=Math.ceil(W/N),gh=Math.ceil(H/N),F=new Uint8Array(gw*gh),q=[(y/N|0)*gw+(x/N|0)];F[q[0]]=1;for(let h=0;h<q.length;h++)for(const d of[1,-1,gw,-gw]){const j=q[h]+d;if(j<0||j>=F.length||F[j])continue;if(blocked(m,(j%gw+.5)*N,((j/gw|0)+.5)*N,9))continue;F[j]=1;q.push(j)}return(X,Y)=>F[(Y/N|0)*gw+(X/N|0)]===1};
const rollKind=w=>{const S=w.S;if(S.star)return pick(CATS.filter(c=>c.r===10&&!c.old));if(S.anc){let t=0;for(const k of S.nat)t+=ancW(k);t*=Math.random();return S.nat.find(k=>(t-=ancW(k))<0)||S.nat[0]}if(S.cat2&&ch(.035))return S.cat2;if(S.nat&&ch(.03))return pick(S.nat);let t=0,r=1;for(let i=1;i<11;i++)t+=rareW(S,i);t*=Math.random();while(r<10&&(t-=rareW(S,r))>0)r++;return pick(CATS.filter(c=>c.r===r&&!c.old&&(!c.cond||c.cond[1](w))))};
let uid=0;
const rollTrait=()=>{let t=Math.random()*100;for(const k in TRAITS)if((t-=TRAITS[k].w)<0)return k;return'lazy'};
// 高い所や箱に乗る・降りる。hop は見た目の跳び
const hop=(c,x,y,h)=>{c.hop={x:c.x,y:c.y,h:c.h,t:.3};c.x=x;c.y=y;c.h=h},climb=(c,s)=>{c.on=s;s.by=c.id;c.goal=null;hop(c,s.x,s.y,s.h);c.mode='sit';c.pose=s.k==='carton'?'sit':c.tr==='lazy'?'sleep':pick(['sit','loaf','sleep']);c.t=rr(9,20)},off=c=>{if(!c.on)return;const s=c.on;s.by=0;c.on=null;hop(c,s.gx,s.gy,0)};
const alone=(w,x,y,me)=>{let d=600;for(const c of w.cats)if(c!==me)d=Math.min(d,Math.hypot(c.x-x,c.y-y));return d};
// ほかの猫から離れた場所をえらんで出す
function spawn(w,k,far){let B=null,bs=-1,n=0;if(k.r===10&&!w.S.star&&!w.S.anc)far=Math.max(far,620);for(let t=0;t<600;t++){const x=rr(40,W-40),y=rr(60,H-30),d=Math.hypot(x-w.p.x,y-w.p.y);if(d<far||(k.gold&&d>800)||w.go&&t<250&&(k.r!==10||w.S.star||w.S.anc)&&!k.loc&&d>1050||!w.ok(x,y)||blocked(w.m,x,y,12))continue;const s=alone(w,x,y)+rr(0,90);if(s>bs){bs=s;B=[x,y]}if(++n>17)break}if(!B)return;const[x,y]=B;
 const c={id:++uid,x,y,k,q:RARE[k.r],mode:'sit',t:rr(1,5),face:rr(-3.1,3.1),lookT:rr(1,4),aware:0,wary:0,f:1,ph:0,pose:pick(['sit','loaf']),h:0,tr:k.gold?'play':k.wild?pick(['lazy','shy','play']):rollTrait(),alert:0,got:false,fool:{}};w.cats.push(c);if(k.r===10&&!w.S.star&&!w.S.anc)w.ev.push(['rare',c]);return c}
// 依頼の猫。遠くから気づき、速く長く逃げて、つかまえにくい
const reqCat=w=>{const q=w.req,c=spawn(w,q.k,420)||spawn(w,q.k,260);if(!c)return null;c.q={...c.q,see:c.q.see*1.35,run:c.q.run*1.4,v:c.q.v*1.1,hit:c.q.hit*.6};c.req=1;q.c=c;return c};
function makeWorld(S,hero,season,tod,up=[0,0,0,0,0,0]){
 const m=makeMap(S),H0=HEROES[hero],h={...H0,luck:.0025*up[1]+(H0.lk||0),calm:H0.calm*(1-.02*up[2]),bk:1.3+.035*up[2],sp:H0.sp*(1+.02*up[3]),chase:1+.01*up[3],sn:1+.011*up[3],rest:1+.05*up[3],wind:(8+.7*up[3])*(H0.wd||1),net:H0.net*(1+.02*up[4]),wide:1+.03*up[4],hold:1+.005*up[4],gold:(H0.gold||GOLDEN)+.0025*up[5],cool:1+.03*up[5]},p={x:m.home.x,y:m.home.y,ph:0,sp:0,sta:1,out:0},w={S,m,p,h,hero,season,tod,rain:!S.star&&season!==3&&tod!==2&&ch(.13),slow:PACE*(SEASONS[season].slow||1)*(S.sp||S.A.sp),eye:S.eye||1,cats:[],line:[],trail:[],bait:null,traps:[],loot:[],bag:{...Object.fromEntries([...Object.keys(LURES),...Object.keys(TRAPS),'rocket'].map(k=>[k,0])),...h.free},gear:0,aim:null,net:null,st:null,wait:0,left:TIME,ev:[],caught:[],score:0,combo:0,comboT:0,best:0,golds:[ch(.45)?rr(15,150):0].filter(Boolean)};
 w.ok=reach(m,p.x,p.y);for(let i=0;i<(S.cats||NCAT);i++){w.go=i%2;spawn(w,i<4&&!S.star&&!S.anc?pick(CATS.filter(c=>c.r===1)):rollKind(w),i<4?150:240)}w.go=1;
 if(S.cat)spawn(w,S.cat,300);
 const free=mix(m.spots.filter(s=>w.ok(s.gx,s.gy)&&!blocked(m,s.gx,s.gy)&&Math.hypot(s.gx-p.x,s.gy-p.y)>150));m.spots=free;w.cats.slice(4,20).forEach(c=>{if(c.k.wild||!['lazy','box','shy'].includes(c.tr))return;const s=free.find(s=>!s.by&&alone(w,s.gx,s.gy,c)>250);if(s){climb(c,s);c.hop=null}});return w}
const near=(m,x,y)=>m.places.reduce((a,b)=>Math.hypot(b.x-x,b.y-y)<Math.hypot(a.x-x,a.y-y)?b:a);
function flee(w,c){let best=-1e9,bx=0,by=0;const p=w.p;for(let i=0;i<16;i++){const a=i*Math.PI/8,ux=Math.cos(a),uy=Math.sin(a);let d=0;while(d<90&&!blocked(w.m,c.x+ux*(d+15),c.y+uy*(d+15)))d+=15;
  const s=Math.hypot(c.x+ux*d-p.x,c.y+uy*d-p.y)+(ux*c.dx+uy*c.dy||0)*18-(d<30?80:0);if(s>best){best=s;bx=ux;by=uy}}c.dx=bx;c.dy=by}
function take(w,c,trap){c.got=true;if(c.k===w.S.cat&&!w.S.anc)w.locAt=w.left-50;if(c.on){c.on.by=0;c.on=null}c.h=0;c.hop=null;w.cats.splice(w.cats.indexOf(c),1);w.caught.push(c.k);if(c.req&&w.req&&!w.req.ok){w.req.ok=1;w.ev.push(['req',c])}if(c.k.maneki)w.luckyN=(w.luckyN||0)+1;w.combo++;w.best=Math.max(w.best,w.combo);c.bonus=Math.round(c.q.pt*(Math.min(.3,.05*(w.combo-1))+(c.nice||0)));if(c.mul)c.bonus=Math.round((c.q.pt+c.bonus)*c.mul)-c.q.pt;w.score+=c.q.pt+c.bonus;if(!w.tut){const l=lootOf(c.k);if(l)w.loot.push(l)&&w.ev.push(['loot',c,l])}w.ev.push([trap===2?'boom':trap?'trapped':'catch',c]);if(!trap){for(const q of w.line)q.held=0;c.held=.8;w.line.push(c);if(w.line.length>7)w.line.shift()}
 if(!w.tut)spawn(w,rollKind(w),260)}
// 道具は向いているほうへ少し投げる
const ahead=(w,l)=>{const p=w.p,a=p.a||0,ux=Math.sin(a),uy=Math.cos(a);let d=0;while(d<l&&!blocked(w.m,p.x+ux*(d+10),p.y+uy*(d+10)))d+=10;return{x:p.x+ux*d,y:p.y+uy*d+2}};
const drop=(w,t)=>{if(!w.bag[t])return false;const L=LURES[t],Q=TRAPS[t];if(L){if(w.bait)return false;w.bait={...ahead(w,110),t:L.eat+4,r:L.m*M*(w.h.lr||1),kind:t,add:L.add,eat:L.eat,up:L.up*(w.h.lu||1),like:L.like,id:'b'+ ++uid}}else w.traps.push({...ahead(w,30),r:Q.r,p:Q.p,kind:t,arm:.7,t:99,trap:1,id:++uid});w.bag[t]--;if(w.h.one){const g=L?'L':'T',n=w.h.one-((w.cnt??={L:0,T:0})[g]+=1);for(const k in L?LURES:TRAPS)w.bag[k]=Math.min(w.bag[k],n)}return true};
// 罠が閉まる。確率で逃げられる
const spring=(w,z,c)=>{z.done=0;if(Math.random()<Math.min(.95,(z.p+w.h.luck+(w.h.tp||0))*c.q.hit*1.05)){off(c);c.x=z.x;c.y=z.y;z.cat=c;take(w,c,true)}else{w.combo=0;off(c);c.goal=null;c.wary++;c.aware=1;flee(w,c);c.mode='flee';c.t=c.q.run+.5;c.think=.2;w.ev.push(['slipped',c,z])}};
// ---- 網。バーの真ん中で止めるほど広くひらく。形はいつも丸。真ん中から離れると、ひらかずに失敗
const OPEN=.2,GOLDEN=.05,openAt=(v,G=GOLDEN)=>{const k=Math.abs(v-.5);return k>OPEN?{z:'fail',r:0,q:0,c:'#8d8794',n:'失敗'}:k<=G?{z:'big',r:48,q:1.35,c:'#f2b417',n:'最大！'}:{z:'round',r:42-22*(k-G)/(OPEN-G),q:1.1,c:'#46a83c',n:'せまい'}};
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),sweep=w=>(1.6-.05*(w.S.dif||1))*(w.h.cool||1),barAt=w=>{const u=(w.st.t/sweep(w))%2;return u<1?u:2-u};
// ロケットランチャー網。街のどこにいる猫にも飛んでいく。90% でつかまる
const launch=(w,c)=>{if(w.rk||w.net||c.got||busyCat(c)||!(w.bag.rocket>0))return false;const p=w.p,D=Math.hypot(c.x-p.x,c.y-p.y);w.st=null;p.a=Math.atan2(c.x-p.x,c.y-p.y);w.bag.rocket--;w.rk={c,x0:p.x,y0:p.y,x:p.x,y:p.y,z:30,t:0,T:Math.max(1.3,Math.min(2.8,.9+D/900)),up:70+D*.1,a:p.a};return true};
const rocketStep=(w,dt)=>{const r=w.rk,c=r.c;r.t+=dt;const u=Math.min(1,Math.max(0,(r.t-.35)/r.T)),e=u*u*(3-2*u);r.u=u;if(!r.done){r.x=r.x0+(c.x-r.x0)*e;r.y=r.y0+(c.y-r.y0)*e;r.z=30-22*e+Math.sin(u*Math.PI)*r.up}
 if(u>=1&&!r.done){r.done=r.t;r.ok=Math.random()<ROCKET.p;w.ev.push(['blast',c,r])}
 if(r.done&&r.t>r.done+(r.ok?1.1:.7)){w.rk=null;if(r.ok)take(w,c,2);else{w.combo=0;off(c);c.goal=null;c.hop=null;c.aware=1;flee(w,c);c.mode='flee';c.drow=0;c.t=c.q.run+.5;c.think=.2;w.ev.push(['fizz',c])}}};
const busyCat=c=>c.mode==='net'||c.mode==='held'||c.gone;
const behind=(w,c)=>Math.abs(wrap(Math.atan2(w.p.x-c.x,w.p.y-c.y)-c.face))>1.75;
const asleep=c=>c.drow>0||c.mode==='sit'&&c.pose==='sleep';
const unseen=(w,c)=>behind(w,c)&&c.aware<=.4&&c.mode!=='flee'&&c.mode!=='tired';
// えさの範囲の中や、えさに向かっている猫は、つかまえやすい
const baited=(w,c)=>w.bait?.up&&(c.to===w.bait&&(c.mode==='lure'||c.mode==='eat')||Math.hypot(c.x-w.bait.x,c.y-w.bait.y)<w.bait.r)?w.bait.up:1;
const chance=(w,c,q=1)=>{if(w.tut)return 1;const o=NETS[w.net?w.net.gear:w.gear];let k=(o.up?(NETS[0].p+w.h.luck)*o.up:o.p+w.h.luck)*c.q.hit*fit(w.net?w.net.gear:w.gear,c.k);k*=baited(w,c);if(w.h.big&&(c.k.wild||/big|strong/.test(kindOf(c.k))))k*=w.h.big;if(asleep(c)||c.mode==='eat')k*=1.3;else if(c.mode==='flee')k*=.45*(w.h.chase||1);else if(c.mode==='tired')k*=(c.esc>1?1.25:c.esc?1.2:1)*(w.h.chase||1);else if(c.aware>.4)k*=.8;else if(behind(w,c))k*=w.h.bk||1.3;k*=q*(w.S.luck||1)*(w.h.hold||1);return Math.max(.03,Math.min(.9,k))};
// 網は花だんやベンチなど低い物を飛び越える。止まるのは建物だけ
const wallAt=(m,x,y)=>x<14||y<20||x>W-14||y>H-8||m.solids.some(s=>s.w*s.h>6500&&x>s.x-3&&x<s.x+s.w+3&&y>s.y-3&&y<s.y+s.h+3),airy=(m,x,y,X,Y)=>{const n=Math.ceil(Math.hypot(X-x,Y-y)/12);for(let i=1;i<n;i++)if(wallAt(m,x+(X-x)*i/n,y+(Y-y)*i/n))return false;return true};
// 正面にいる猫をねらう
const aimAt=w=>{const p=w.p;let b=null,B=1e9;for(const c of w.cats){if(busyCat(c))continue;const d=Math.hypot(c.x-p.x,c.y-p.y);if(d>w.h.net+48)continue;const a=Math.abs(wrap(Math.atan2(c.x-p.x,c.y-p.y)-(p.a||0)));if(a>(w.st?.75:1.3)&&d>26)continue;const s=d+a*60-(c===w.aim?20:0);if(s<B&&(d<34||airy(w.m,p.x,p.y,c.x,c.y))){B=s;b=c}}w.aim=b};
// 網が落ちる場所と形。向きは猫のほうへ少しだけ寄る
const plan=(w,v)=>{const p=w.p,s=openAt(v,w.h.gold),c=w.aim,far=w.h.net;let a=p.a||0,d=w.h.net*.85;if(c){const e=wrap(Math.atan2(c.x-p.x,c.y-p.y)-a);if(Math.abs(e)<.5){a+=e*.6;d=Math.max(24,Math.min(far,Math.hypot(c.x-p.x,c.y-p.y)))}}const ux=Math.sin(a),uy=Math.cos(a);let l=0;while(l<d&&!wallAt(w.m,p.x+ux*(l+6),p.y+uy*(l+6)))l+=6;l=Math.min(l,d);return{x:p.x+ux*l,y:p.y+uy*l,a,z:s.z,q:s.q,l:(s.r||10)*w.h.wide*(.94+.06*NETS[w.gear].sz),w:(s.r||10)*w.h.wide*(.94+.06*NETS[w.gear].sz)}};
const under=(n,c)=>{if(n.z==='fail')return false;const dx=c.x-n.x,dy=c.y-n.y,f=dx*Math.sin(n.a)+dy*Math.cos(n.a),s=dx*Math.cos(n.a)-dy*Math.sin(n.a);return(f/(n.l+7))**2+(s/(n.w+7))**2<1};
const stance=w=>{if(w.net||w.wait>0||w.st)return false;w.st={t:0};return true};
function cast(w){if(!w.st||w.net)return false;const p=w.p,n=plan(w,barAt(w));w.st=null;w.net={...n,x0:p.x,y0:p.y,t:0,T:.28/(.9+.1*NETS[w.gear].fs),gear:w.gear,cs:[],back:new Set(w.cats.filter(c=>unseen(w,c)))};p.a=n.a;
 // 気づいている猫は、飛んでくる網をよけることがある
 for(const c of w.cats)if(!busyCat(c)&&under(n,c)){if((c.sees||c.aware>.4)&&!asleep(c)&&c.mode!=='flee'&&Math.random()<(.08+.045*Math.min(10,c.k.r))*(1.15-.15*NETS[w.gear].fs)){off(c);flee(w,c);let l=0;while(l<60&&!blocked(w.m,c.x+c.dx*(l+12),c.y+c.dy*(l+12)))l+=12;hop(c,c.x+c.dx*l,c.y+c.dy*l,0);c.mode='flee';c.aware=1;c.goal=null;c.t=c.q.run;c.think=.3;w.ev.push(['dodge',c])}else if(c.mode!=='flee')c.hold=.35}
 w.ev.push(['cast',n]);return true}
const SHAKE=.42,FOV=.92;
function netStep(w,dt){const n=w.net;if(!n)return;n.t+=dt;if(n.t<n.T)return;
 if(!n.land){n.land=1;const q=n.q;for(const c of w.cats)if(!busyCat(c)&&under(n,c)){const ok=Math.random()<chance(w,c,q);n.cs.push({c,ok,n:ok?(n.z==='big'||c.k.r<3?1:c.k.r>6?3:2):c.k.r>6?ri(1,2):1});off(c);c.hop=null;c.h=0;c.mode='net';c.goal=null}
  if(n.cs.length)w.ev.push(['land',n.cs[0].c,n]);else{n.miss=1;for(const c of w.cats)if(!asleep(c)&&!busyCat(c)&&Math.hypot(c.x-n.x,c.y-n.y)<110)c.aware=Math.min(.9,c.aware+(n.z==='fail'?.15:.3));w.ev.push(['miss',n])}return}
 if(n.miss){if(n.t>n.T+.35){w.net=null;w.wait=.15}return}
 const k=Math.floor((n.t-n.T)/SHAKE),max=Math.max(...n.cs.map(e=>e.n));if(k>(n.k||0)&&k<max){n.k=k;w.ev.push(['shake',n.cs[0].c,k])}
 if(k<max)return;w.net=null;w.wait=.2;const got=n.cs.filter(e=>e.ok);n.got=got.length;
 for(const{c,ok}of n.cs)if(!ok){w.combo=0;c.wary++;c.aware=1;flee(w,c);let l=0;while(l<70&&!blocked(w.m,c.x+c.dx*(l+12),c.y+c.dy*(l+12)))l+=12;hop(c,c.x+c.dx*l,c.y+c.dy*l,0);c.mode='flee';c.drow=0;c.esc=(c.esc||0)+1;c.t=n.z==='big'?1:c.q.run+.4;c.think=.3;c.hold=0;if(c.wary>2){c.gone=1;c.t=9}w.ev.push(['escape',c,n])}
 for(const{c}of got){c.nice=(n.back.has(c)?.2:0)+(n.z==='big'?.2:0)+.25*(got.length-1);c.how={back:n.back.has(c),big:n.z==='big',many:got.length};c.mul=NETS[n.gear].mul;take(w,c)}
 if(got.length>1)w.ev.push(['many',got[0].c,got.length])}
// 激レアの追跡。足跡をたどって探す
const route=(m,x,y,X,Y)=>{const N=20,gw=Math.ceil(W/N),gh=Math.ceil(H/N),id=(x,y)=>(y/N|0)*gw+(x/N|0),F=new Int32Array(gw*gh).fill(-1),s=id(X,Y),e=id(x,y),q=[s];F[s]=s;for(let h=0;h<q.length&&F[e]<0;h++)for(const d of[1,-1,gw,-gw,gw+1,gw-1,-gw+1,-gw-1]){const j=q[h]+d;if(j<0||j>=F.length||F[j]>=0||j!==e&&blocked(m,(j%gw+.5)*N,((j/gw|0)+.5)*N,9))continue;F[j]=q[h];q.push(j)}if(F[e]<0)return null;const p=[];for(let i=e;i!==s;i=F[i])p.push([(i%gw+.5)*N,((i/gw|0)+.5)*N]);p.push([X,Y]);return p};
const SEG=13;
function hunt(w,c){const p=route(w.m,w.p.x,w.p.y,c.x,c.y);if(!p||p.length<10)return false;const s=Math.min(9,p.length-6);w.hunt={id:++uid,c,path:p.slice(s),from:0,to:0,ox:c.x,oy:c.y};return true}
function track(w){const h=w.hunt,c=h.c,p=w.p,P=h.path;if(c.got){w.hunt=null;return}const D=Math.hypot(c.x-p.x,c.y-p.y);
 if(D<230){w.hunt=null;w.ev.push(['close',c]);return}
 if(Math.hypot(c.x-h.ox,c.y-h.oy)>260){if(hunt(w,c))w.ev.push(['moved',c]);else w.hunt=null;return}
 for(let i=P.length-1;i>=h.to;i--)if(Math.hypot(P[i][0]-p.x,P[i][1]-p.y)<44){h.from=i;h.to=Math.min(P.length-1,i+SEG);w.ev.push(['clue',c]);return}}
function step(w,dt,inp){
 const{m,p}=w;for(const c of w.cats)if(c.hop&&(c.hop.t-=dt)<=0)c.hop=null;const mag=Math.min(1,Math.hypot(inp.x,inp.y));
 let sp=mag<.12?0:(w.st?Math.min(1,mag*1.4)*58:mag<.74?46+mag*68:w.h.sp)*(mag<.74||w.st?.82*(w.h.sn||1):PACE);if(w.rk)sp=0;
 // 走ると息が切れる。使い切ると、少し回復するまで走れない
 if(p.out)sp=Math.min(sp,34);if(!w.tut){if(sp>100){p.sta-=dt/w.h.wind;if(p.sta<=0){p.sta=0;p.out=1;w.ev.push(['tired'])}}else{p.sta=Math.min(1,p.sta+dt*(sp?.13:.24)*(w.h.rest||1));if(p.sta>.35)p.out=0}}p.sp=sp;if(sp)p.dir=Math.atan2(inp.y,inp.x);p.v=(p.v||0)+(sp-(p.v||0))*(1-Math.exp(-dt*(sp?11:16)));const go=p.v>6?p.v:0;
 if(go&&p.dir!=null){const a=p.dir,ox=p.x,oy=p.y;walk(m,p,a,go*dt);
  for(const c of m.cars){const inC=(x,y)=>Math.abs(x-c.x)<54&&Math.abs(y-c.y)<24;if(inC(p.x,p.y)&&!inC(ox,oy)){const g=go*.8*dt;if(!inC(p.x,oy)){p.y=oy;slide(m,p,(p.x<c.x?-1:1)*g,0,9)}else if(!inC(ox,p.y)){p.x=ox;slide(m,p,0,(p.y<c.y?-1:1)*g,9)}else{p.x=ox;p.y=oy}}}
  p.ph+=go*dt*.085;const l=w.trail[0];if(!l||Math.hypot(l.x-p.x,l.y-p.y)>4){w.trail.unshift({x:p.x,y:p.y});w.trail.length=Math.min(w.trail.length,200)}}else p.ph=0;
 for(const c of m.cars){const ahead=(p.x-c.x)*c.d,stop=ahead>44&&ahead<125&&Math.abs(p.y-c.y)<26;c.v+=((stop?0:c.max)-c.v)*Math.min(1,dt*(stop?9:2));if(stop&&c.v<4)c.v=0;c.honk-=dt;if(stop&&c.honk<=0){c.honk=5;w.ev.push(['honk',c])}c.x+=c.v*c.d*dt;if(c.x>W+290)c.x=-290;if(c.x<-290)c.x=W+290}
 if(w.bait){w.bait.t-=dt;if(w.bait.t<=0)w.bait=null}
 for(const t of w.traps){t.arm-=dt;if(t.done!=null)t.done+=dt}w.traps=w.traps.filter(t=>!(t.done>1.6));
 if(w.golds?.length&&TIME-w.left>w.golds[0]&&!(w.gold&&!w.gold.got)){w.golds.shift();const g=spawn(w,GOLD,240);if(g){w.gold=g;w.ev.push(['gold',g])}}
 w.wait-=dt;if(w.st){w.st.t+=dt;if(inp.aim!=null)p.a=inp.aim}else if(sp)p.a=Math.atan2(inp.x,inp.y);netStep(w,dt);aimAt(w);
 if(w.reqAt&&w.left<w.reqAt){w.reqAt=0;if(reqCat(w))w.ev.push(['reqback',w.req.c])}
 if(w.locAt&&w.left<w.locAt){w.locAt=0;spawn(w,w.S.cat,300)}
 w.line.forEach(c=>{if(c.held>0){c.held-=dt;c.x=p.x;c.y=p.y;c.mode='held'}});
 // つかまえた猫は、連れ歩かずに切手になって手帳へ入る
 w.line=w.line.filter(c=>{if(c.held>0)return true;w.ev.push(['stow',c]);return false});
 if(w.rk)rocketStep(w,dt);
 for(const c of[...w.cats]){const Q=c.q,Tr=TRAITS[c.tr];
  c.t-=dt;c.alert-=dt;if(w.hunt?.c===c&&c.mode==='sit')c.t=Math.max(c.t,1);const d=Math.hypot(c.x-p.x,c.y-p.y);
  if(c.mode==='net'||w.rk?.c===c)continue;if(c.hold>0){c.hold-=dt;continue}
  if(c.gone&&(d>430||c.t<5&&d>240||c.t<.5)){c.got=true;if(w.aim===c)w.aim=null;w.cats.splice(w.cats.indexOf(c),1);if(c.k===w.S.cat&&!w.S.anc)w.locAt=w.left-25;if(c.req)w.reqAt=w.left-12;w.ev.push(['gone',c]);spawn(w,rollKind(w),280);continue}
  // 気づきゲージ。前にいると見つかり、走ると足音でばれる。後ろからのしのび足なら気づかれない
  if(c.drow>0){c.drow-=dt;c.aware=0;c.t=Math.max(c.t,.2)}
  else if(c.mode!=='flee'&&c.mode!=='tired'&&!c.gone){const E=w.h.calm*w.eye*Tr.see,run=sp>100,zz=asleep(c),eat=c.mode==='eat',R=Q.see*E*(run?1.35:sp?.8:.65)*(eat?.45:1),HR=run?Q.see*E*(zz?.4:eat?.35:.7):0,da=wrap(Math.atan2(p.x-c.x,p.y-c.y)-c.face),see=!zz&&Math.abs(da)<FOV&&d<R&&(d<30||clear(m,c.x,c.y,p.x,p.y));c.seeR=zz?0:R;c.sees=see;
   let g=0;if(see&&c.mode!=='come')g+=(.42+.055*Math.min(10,c.k.r))*(1.45-d/R)*(run?1.7:sp?1:c.k.r>6?.2:0);if(d<HR)g+=1.15*(1.25-d/HR);if(sp&&!zz&&d<30)g+=(.1+.04*Math.min(10,c.k.r))*(1.3-d/30);if(d<13&&sp)g+=.8;
   if(g>0){c.aware+=g*dt;if(c.aware>.4&&!c.sus){c.sus=1;w.ev.push(['notice',c])}}else{c.aware=Math.max(0,c.aware-.38*dt);if(c.aware<.15)c.sus=0}
   if(c.sus&&!zz){if(!eat)c.look=Math.atan2(p.x-c.x,p.y-c.y);if(c.mode==='walk'||c.mode==='play'){c.goal=null;c.mode='sit';c.pose='sit';c.t=1.6}if(c.mode==='sit')c.t=Math.max(c.t,.8)}
   if(c.aware>=1){off(c);c.goal=null;c.mode='flee';c.sus=0;c.t=Q.run*Tr.run;c.alert=.6;c.think=0;c.dx=(c.x-p.x)/(d||1);c.dy=(c.y-p.y)/(d||1);w.ev.push(['alert',c])}}
  // センサー網は、近くを通っただけで作動する
  if(!busyCat(c)){let hit=0;for(const z of w.traps)if(z.kind==='sensor'&&z.done==null&&z.arm<=0&&Math.hypot(c.x-z.x,c.y-z.y)<46&&c.saw!==z.id){c.saw=z.id;spring(w,z,c);hit=1;break}if(hit)continue}
  if(!(c.drow>0)&&!c.sus&&(c.mode==='sit'||c.mode==='walk'||c.mode==='play'))for(const z of w.bait?[w.bait,...w.traps]:w.traps){if(z.done!=null||Math.hypot(c.x-z.x,c.y-z.y)>z.r*(c.tr==='food'||z.like?.(c)?1.5:1))continue;const id=z.id;c.fool[id]??=Math.random()<(Q.lure+(Tr.lure||0)+(z.add||0)+(z.like?.(c)?.45:0))*(z.trap&&c.k.r>4?.6:1);if(c.fool[id]){off(c);c.goal=null;c.mode='lure';c.to=z;c.think=0;break}}
  // あまえんぼうは、立ち止まるか忍び足で近づくと寄ってくる
  if(c.tr==='love'&&!(c.drow>0)&&!c.sus&&sp&&sp<100&&d<210&&(c.mode==='sit'||c.mode==='walk')&&(c.on||clear(m,c.x,c.y,p.x,p.y))){off(c);c.goal=null;c.mode='come';c.t=5}
  let v=0;
  if(c.mode==='flee'){v=Q.v;c.think-=dt;if(c.think<=0){flee(w,c);c.think=.14}if(c.t<=0){if(d<(c.esc&&!c.gone?270:150)){c.mode='tired';c.t=c.esc?4:Q.rest}else{c.mode='sit';c.pose='sit';c.t=3;c.aware=.3}}}
  else if(c.mode==='tired'){v=60;c.think-=dt;if(c.think<=0){flee(w,c);c.think=.3}if(c.t<=0){c.mode=d<Q.see?'flee':'sit';c.pose='sit';c.t=Q.run}}
  else if(c.mode==='lure'){const z=c.to;if(!z||z.done!=null||(z.trap?!w.traps.includes(z):w.bait!==z)){c.mode='sit';c.t=1}else{const bx=z.x-c.x,by=z.y-c.y,bd=Math.hypot(bx,by)||1;if(bd<(z.trap?9:20)){if(z.trap){if(z.arm<=0){spring(w,z,c);continue}}else{c.mode='eat';c.look=Math.atan2(z.x-c.x,z.y-c.y);c.t=z.eat||6}}else{c.think-=dt;if(c.think<=0){if(!clear(m,c.x,c.y,z.x,z.y)){const a=Math.atan2(by,bx);let ok=0;for(const o of[.5,-.5,1,-1,1.6,-1.6,2.2,-2.2])if(clear(m,c.x,c.y,c.x+Math.cos(a+o)*45,c.y+Math.sin(a+o)*45)){c.dx=Math.cos(a+o);c.dy=Math.sin(a+o);ok=1;break}if(!ok)c.dx=c.dy=0;c.think=.5}else{c.dx=bx/bd;c.dy=by/bd;c.think=.1}}v=135}}}
  else if(c.mode==='eat'){if(c.t<=0||!w.bait){c.mode='sit';c.t=1}}
  else if(c.mode==='come'){v=74;c.dx=(p.x-c.x)/d;c.dy=(p.y-c.y)/d;if(c.t<=0){c.mode='sit';c.pose='sit';c.t=2}}
  else if(c.mode==='play'){v=128;c.spin=(c.spin||1);const a=Math.atan2(c.dy,c.dx)+c.spin*3.1*dt;c.dx=Math.cos(a);c.dy=Math.sin(a);if(c.t<=0){c.mode='sit';c.pose='sit';c.t=rr(1,2.5)}}
  else if(c.mode==='sit'){if(c.t<=0){if(c.on)off(c);
   else{if(c.tr==='play'&&ch(.6)){c.mode='play';c.t=rr(1.8,3.4);c.spin=pick([-1,1]);const a=rr(0,6.3);c.dx=Math.cos(a);c.dy=Math.sin(a);const e=w.cats.find(q=>q!==c&&q.mode==='sit'&&!q.on&&!q.k.gold&&Math.hypot(q.x-c.x,q.y-c.y)<130);if(e){e.mode='play';e.t=c.t;e.spin=c.spin;e.dx=-c.dx;e.dy=-c.dy}continue}
    if(!c.k.wild&&ch({lazy:.6,box:.75,shy:.4}[c.tr]||.15)){let b=null,B=300;for(const s of m.spots)if(!s.by&&(c.tr!=='box'||s.k==='carton')&&alone(w,s.gx,s.gy,c)>170){const D=Math.hypot(s.gx-c.x,s.gy-c.y);if(D<B&&clear(m,c.x,c.y,s.gx,s.gy)){B=D;b=s}}if(b){const D=Math.max(1,B);c.goal=b;c.mode='walk';c.dx=(b.gx-c.x)/D;c.dy=(b.gy-c.y)/D;c.t=D/58/w.slow+1.5;continue}}}
   for(let i=0;i<12;i++){const a=rr(0,7),l=rr(70,230),X=c.x+Math.cos(a)*l,Y=c.y+Math.sin(a)*l;if(clear(m,c.x,c.y,X,Y)&&(i>8||alone(w,X,Y,c)>Math.min(170,alone(w,c.x,c.y,c)))){c.mode='walk';c.dx=Math.cos(a);c.dy=Math.sin(a);c.t=l/58/w.slow;break}}if(c.mode==='sit')c.t=.6}}
  else if(c.mode==='walk'){v=58;if(c.goal&&Math.hypot(c.goal.gx-c.x,c.goal.gy-c.y)<9){if(!c.goal.by){climb(c,c.goal);continue}c.goal=null;c.t=0}if(c.t<=0){c.goal=null;c.mode='sit';c.pose=pick(c.tr==='lazy'?['loaf','sleep']:['sit','sit','loaf']);c.t=rr(2.4,6)}}
  // 向き。歩けば進むほうへ、座っている時はときどき見回す
  if(v){c.face=Math.atan2(c.dx,c.dy);c.look=null}else if(!asleep(c)){if(c.mode==='sit'&&!c.sus&&(c.lookT-=dt)<=0){c.lookT=rr(3.4,7);c.look=c.face+pick([-1,1])*rr(.5,1.3)}if(c.look!=null)c.face+=Math.max(-3.4*dt,Math.min(3.4*dt,wrap(c.look-c.face)))}
  if(v){v*=w.slow;const h=slide(m,c,c.dx*v*dt,c.dy*v*dt,9);if(h&&c.mode==='play')c.spin*=-1;if(h===2&&c.mode==='walk'){c.goal=null;c.mode='sit';c.t=.5}if(h)c.think=Math.min(c.think||0,.04);c.ph+=v*dt*.13}
 }
 for(const q of m.people){q.wait-=dt;const d=Math.hypot(q.x-p.x,q.y-p.y);if(d<52&&q.wait<=0&&w.cats.length){q.wait=14;const c=w.cats.reduce((a,b)=>b.k.r>a.k.r||b.k.r===a.k.r&&Math.hypot(b.x-q.x,b.y-q.y)<Math.hypot(a.x-q.x,a.y-q.y)?b:a),D=Math.hypot(c.x-q.x,c.y-q.y);w.ev.push(['talk',`「${c.k.gold||c.k.wild?'':TRAITS[c.tr].n}${c.k.n}を${D<260?'すぐそこ':near(m,c.x,c.y).k}で見たよ」`,c])}}
 if(w.hunt)track(w);
 if(!w.tut&&!w.rk)w.left-=dt}
