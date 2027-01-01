// 鈴（挑戦に使うライフ）と、家の中で猫と遊ぶミニゲーム。ここは画面に触らず、状態だけを動かす
const LIFE=5,LIFET=15*60e3;
// 時間がたった分だけ回復させて、今の数を返す。t は、いまの1つを数え始めた時刻
function lifeOf(s,now=Date.now()){const f=s.lf??={n:LIFE,t:now};if(f.n>=LIFE){f.n=LIFE;return f.n}if(now<f.t)f.t=now;const k=Math.floor((now-f.t)/LIFET);if(k>0){f.n=Math.min(LIFE,f.n+k);f.t+=k*LIFET}return f.n}
const loseLife=(s,now=Date.now())=>{const n=lifeOf(s,now);if(!n)return 0;if(n===LIFE)s.lf.t=now;s.lf.n--;return s.lf.n},lifeWait=(s,now=Date.now())=>lifeOf(s,now)>=LIFE?0:Math.max(0,s.lf.t+LIFET-now);

// 景品。家のレベルごとに [小, 中, 大] 。[品, 数]
const MINI=[
 {id:'box',n:'どの箱？',s:'猫が入った箱を、目で追いかけよう',rd:5,rank:[3,4,5],pz:[[['bait',1],['box',1],['box',2]],[['box',1],['box',2],['cage',1]],[['box',2],['cage',1],['cage',2]],[['cage',1],['sensor',1],['sensor',2]],[['cage',2],['sensor',2],['rocket',1]]],
  lv:['箱は3つから、ゆっくり','箱が増える','箱が最後は5つに','箱は4つから、速い','箱は最後に6つ、とても速い']},
 {id:'wand',n:'猫じゃらし',s:'とびついた瞬間に、ひょいと引き上げよう',rd:8,rank:[5,7,8],pz:[[['bait',1],['bait',2],['katsuo',2]],[['bait',2],['katsuo',2],['food',2]],[['katsuo',2],['food',2],['can',1]],[['food',2],['can',1],['can',2]],[['food',3],['can',2],['gcan',1]]],
  lv:['猫は、ゆっくりとぶ','少し速くなる','とぶふりも、まぜてくる','速くて、ふりも多い','とても速い。ふりにも注意']}];
const MPLAY=3,rankOf=(G,n)=>G.rank.filter(r=>n>=r).length,
 dayOf=(d=new Date())=>`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`,
 miniSave=(s,d=dayOf())=>{const m=s.mg??={d,n:[0,0],b:[0,0]};if(m.d!==d){m.d=d;m.n=[0,0]}return m},
 // 1日に景品が出るのは、遊びごとに3回まで
 miniPrize=(s,g,l,win,d)=>{const r=rankOf(MINI[g],win),m=miniSave(s,d);m.b[g]=Math.max(m.b[g],win);if(!r||m.n[g]>=MPLAY)return null;const[k,n]=MINI[g].pz[l-1][r-1];m.n[g]++;s.bag[k]=(s.bag[k]||0)+n;return{k,n,r}};
const BOXN=[[3,3,3,3,4],[3,3,4,4,4],[3,4,4,4,5],[4,4,5,5,5],[4,5,5,6,6]],BOXS=[3,4,5,6,8],BOXT=[.66,.55,.47,.4,.34],
 WJ=[.68,.59,.52,.47,.43],WF=[0,0,.16,.24,.3],
 SLOT={3:[[-46,0],[0,0],[46,0]],4:[[-27,-24],[27,-24],[-27,26],[27,26]],5:[[-48,-24],[0,-24],[48,-24],[-26,26],[26,26]],6:[[-48,-24],[0,-24],[48,-24],[-48,26],[0,26],[48,26]]};
const miniAt=l=>({x:YX-(l===3?110:0),y:YY+24});
function newMini(g,l){const o=miniAt(l),m={g,l,cx:o.x,cy:o.y,rd:-1,win:0,hist:[],box:[],ev:[],ph:'',t:0,lure:{x:o.x+24,y:o.y+12,h:3}};nextRound(m);return m}
function nextRound(m){m.rd++;const G=MINI[m.g];if(m.rd>=G.rd){m.ph='end';m.t=0;m.ev.push('end');return}
 if(m.g===0){const n=BOXN[m.l-1][m.rd],S=SLOT[n];m.box=S.map(([x,y])=>({x:m.cx+x,y:m.cy+y,up:1}));m.cat=ri(0,n-1);m.todo=BOXS[m.l-1]+m.rd;m.T=BOXT[m.l-1]-m.rd*.012;m.sw=null;m.last=-1;m.hide=false}
 else{m.fakes=0;m.wait=rr(.9,2.4)}
 m.ph=m.g?'wait':'show';m.t=0;m.ev.push('round')}
// ok: 当たり / early: はやすぎ / late: つかまった / no: はずれ
const judge=(m,r)=>{m.res=r;m.hist.push(r==='ok'?1:0);if(r==='ok')m.win++;m.ph='res';m.t=0;m.ev.push(r)};
function stepMini(m,dt){m.t+=dt;if(m.ph==='end')return;
 if(m.ph==='res'){if(m.g===0)for(const i of[m.pick,m.cat]){const b=m.box[i];b.up=Math.min(1,b.up+dt*3.4)}if(m.t>(m.g?1.25:1.9))nextRound(m);return}
 if(m.g===0){
  if(m.ph==='show'){if(m.t>1.3){m.ph='cover';m.t=0}}
  else if(m.ph==='cover'){for(const b of m.box)b.up=Math.max(0,1-m.t/.45);if(m.t>.7){m.hide=true;m.ph='shuf';m.t=0;m.ev.push('shuf')}}
  else if(m.ph==='shuf'){if(!m.sw){if(!m.todo){m.ph='pick';m.t=0;m.ev.push('pick');return}const n=m.box.length;let a=ch(.62)?m.cat:ri(0,n-1),b;do b=ri(0,n-1);while(b===a);if(a*9+b===m.last||b*9+a===m.last)b=(b+1)%n===a?(b+2)%n:(b+1)%n;m.last=a*9+b;const A=m.box[a],B=m.box[b];m.sw={a,b,ax:A.x,ay:A.y,bx:B.x,by:B.y,t:0};m.todo--;m.ev.push('swap')}
   const s=m.sw;s.t+=dt;const u=Math.min(1,s.t/m.T),e=u*u*(3-2*u),q=e*Math.PI,mx=(s.ax+s.bx)/2,my=(s.ay+s.by)/2,hx=(s.ax-s.bx)/2,hy=(s.ay-s.by)/2,A=m.box[s.a],B=m.box[s.b],c=Math.cos(q),n=Math.sin(q)*.6;A.x=mx+hx*c-hy*n;A.y=my+hy*c+hx*n;B.x=mx-hx*c+hy*n;B.y=my-hy*c-hx*n;if(u>=1)m.sw=null}
  return}
 if(m.ph==='wait'){if(m.t>m.wait){m.ph='crouch';m.t=0;m.hold=rr(.45,1.25);m.fake=m.fakes<2&&ch(WF[m.l-1]);m.ev.push('crouch')}}
 else if(m.ph==='crouch'){if(m.t>m.hold){if(m.fake){m.fakes++;m.ph='wait';m.t=0;m.wait=rr(.5,1.5)}else{m.ph='jump';m.t=0;m.T=WJ[m.l-1]-m.rd*.006;m.ev.push('jump')}}}
 else if(m.ph==='jump'&&m.t>=m.T)judge(m,'late')}
const pickBox=(m,i)=>{if(m.g||m.ph!=='pick'||!m.box[i])return false;m.pick=i;m.hide=false;judge(m,i===m.cat?'ok':'no');return true},
 pullWand=m=>{if(!m.g||!['wait','crouch','jump'].includes(m.ph)||m.ph==='wait'&&m.t<.25)return false;m.from=m.ph==='jump'?m.t/m.T:0;judge(m,m.ph==='jump'?'ok':'early');return true};
// 猫とじゃらしの場所を決める
function poseMini(w,m,calm){const c=w.actor,t=m.t;c.on=1;c.hop=null;c.mode='sit';
 if(m.g===0){const b=m.box[m.cat];c.hide=m.hide;c.x=b.x;c.y=b.y+2;c.h=0;c.pose='sit';c.face=0;if(m.ph==='res'&&m.res==='ok'&&!calm)c.h=Math.abs(Math.sin(Math.min(1,t/1.5)*Math.PI*3))*9;return}
 const X=m.cx-44,Y=m.cy+12,L=m.lure,tx=m.cx+24+(calm?0:Math.sin(w.mt*3.1)*7);let lh=3+(calm?0:Math.abs(Math.sin(w.mt*4.3))*5),e=0,h=0;c.pose='sit';
 if(m.ph==='crouch'){c.pose='loaf';e=calm?0:Math.sin(t*22)*1.3/68}
 if(m.ph==='jump'){const u=t/m.T;e=u;h=Math.sin(u*Math.PI)*15;c.mode='play'}
 if(m.ph==='res'){const u=Math.min(1,t/.45);if(m.res==='ok'){e=m.from+(1-m.from)*Math.min(1,t/.3);h=Math.sin(Math.min(1,t/.6)*Math.PI)*26;if(t<.6)c.mode='play';lh=3+Math.min(1,t/.1)*50}else if(m.res==='late'){e=1;lh=2;c.pose='loaf'}else{lh=3+u*44}
  if(t>.85&&m.res!=='early'){e*=Math.max(0,1-(t-.85)/.38);c.mode='walk';c.pose='sit';if(m.res==='late')lh=3}}
 c.x=X+e*62;c.y=Y;c.h=h;c.face=m.ph==='res'&&t>.85&&m.res!=='early'?-Math.PI/2:Math.PI/2;L.x=m.res==='late'&&m.ph==='res'&&t<.85?c.x+12:tx;L.y=Y;L.h+=(lh-L.h)*.45}
// 立体: ふせた段ボール箱と、猫じゃらし
function drawMini(w,{Build,X,K,T3,town}){const m=w.mini;let g=m.g3;if(!g){g=m.g3=new T3.Group();town.add(g);g.b=[];
  if(!m.g)for(let i=0;i<6;i++){const b=new Build(),c='#cf9f63',d='#b98749';b.m(K.cloth);b.box(0,0,15.5,35,27,1.2,c).box(0,0,-15.5,35,27,1.2,c).box(17,0,0,1.2,27,31,d).box(-17,0,0,1.2,27,31,d).box(0,26.5,0,35.4,1.4,32.4,'#dcb07a').box(0,27.7,0,6,.5,32.6,'#f0deb4').box(0,18,16.2,6,9,.4,'#f0deb4');b.m(K.paint).add('ball',0,9.4,16.3,4.6,3.7,.5,'#8a5a2c');for(const[u,v]of[[-5.4,13.4],[-1.9,15.6],[1.9,15.6],[5.4,13.4]])b.add('ball',u,v,16.3,1.7,2,.5,'#8a5a2c');const o=b.mesh(X.ground,true);g.add(o);g.b.push(o)}
  else{const s=new Build();s.m(K.wood).add('cyl',0,0,0,1,1,1,'#8a5a34');const l=new Build();l.m(K.cloth);for(let i=0;i<7;i++){const a=i*.9;l.add('ball',Math.cos(a)*2.4,2+i%2*3,Math.sin(a)*2.4,1.7,6,1.1,['#e2432b','#ffc83a','#2b87a6'][i%3],Math.cos(a)*.5,0,-Math.sin(a)*.5)}l.m(K.gold).add('ball',0,9,0,2.3,2.3,2.3,'#ffce3a');const q=new Build();q.m(K.cloth).add('cyl',0,0,0,1,1,1,'#fffaf0');g.s=s.mesh(X.ground,true);g.q=q.mesh(X.ground,false);g.l=l.mesh(X.ground,true);g.add(g.s,g.q,g.l)}}
 if(!m.g){g.b.forEach((o,i)=>{const b=m.box[i];o.visible=!!b;if(b)o.position.set(b.x,2+b.up*96,b.y)});return}
 const L=m.lure,a=new T3.Vector3(w.p.x-9,23,w.p.y+4),e=new T3.Vector3(L.x+5,L.h+42,L.y-2),b=new T3.Vector3(L.x,L.h+11,L.y),put=(o,p,q,r)=>{const d=q.clone().sub(p),n=d.length();o.position.copy(p).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(new T3.Vector3(0,1,0),d.normalize());o.scale.set(r,n,r)};put(g.s,a,e,.8);put(g.q,e,b,.28);g.l.position.set(L.x,L.h,L.y);g.l.rotation.y=w.mt*3}
// 遊ぶための部屋。まん中をあける
function makeMini(save,low,tro,g){const l=gradeOf(save,'house'),z=miniAt(l),w=makeRoom(save,low,tro,o=>Math.abs(o.x-z.x)<98&&o.y>z.y-80&&o.y<z.y+66),L=w.own.filter(k=>!k.wild&&(k.z||1)<=1.15),k=L.length?pick(L):w.own[0];
 w.cats=w.cats.filter(c=>c.k!==k&&!(Math.abs(c.x-z.x)<92&&c.y>z.y-78&&c.y<z.y+110));w.actor=addHome(w,k,[]);w.actor.z1=1;w.mini=newMini(g,l);w.mt=0;if(g===0){w.p.x=z.x;w.p.y=z.y-66;w.p.a=0}else{w.p.x=z.x+74;w.p.y=z.y+4;w.p.a=-Math.PI/2}w.p.sp=0;return w}
