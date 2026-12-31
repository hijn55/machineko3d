// 音楽と環境音。音のファイルは使わず、その場で合成する
const Sound=(()=>{
let ac,out,mus,amb,sfx,noise,muted=false,vol={mus:1,amb:1},cur='',S=null,step=0,next=0,loop=0,fast=1,duck=1,tense=false,beat=0,amN=[],amK='',chirp=0,kinds=[];
// 1小節=8分音符8つ(ワルツは6つ)。1-7=音階、a-g=1オクターブ上、-=のばす、.=休み
const M=[0,2,4,5,7,9,11],m=[0,2,3,5,7,8,10],Y=[0,2,4,7,9,12,14],Z=[0,1,5,7,8,12,13],O=[0,1,4,5,7,8,11];
const TRACK={
 day:{k:60,b:112,s:M,v:'pluck',c:'16451641',d:1,m:['3.5.a-5.','6.5.3-..','4.6.a.6.','5.4.2-..','3.5.a.c.','b.a.6-..','4.6.5.4.','3-2.1-..','5-3.5.6.','a-6.5-..','6-4.6.a.','b-a.5-..','c.b.a.5.','6.a.6-..','4-5.6.4.','3.2.1---']},
 field:{k:62,b:92,s:Y,v:'koto',c:'11441141',h:Y,m:['3-5-6-5-','3-2-1---','2-3-5-3-','2-------','3-5-6-7-','6-5-3---','5-3-2-3-','1-------','6---5-3-','5-6-5---','3---2-1-','2-3-2---','5-6-7-6-','5-3-5---','3-2-1-2-','1-------']},
 eve:{k:65,b:84,s:M,v:'pluck',c:'15641541',m:['5---3-2-','3-----..','6---5-3-','2-----..','3---5-a-','b---5-..','6-5-4-3-','1-----..','a---b-c-','b-----..','a-6-5-3-','4-----..','5---a-6-','5---3-..','4-3-2-3-','1-----..']},
 night:{k:57,b:76,s:m,v:'bell',c:'16451641',m:['5---3---','1-----..','4---3-1-','2-----..','5---a---','6-----..','4-3-2-3-','1-----..','a---5---','3-----..','6-5-4-3-','5-----..','3---5---','6---5-..','4---2---','1-----..']},
 snow:{k:67,b:88,s:M,v:'bell',c:'14151451',m:['5-3-a-5-','6-----..','5-3-1-3-','2-----..','5-3-a-c-','a-6-----','4-3-2-5-','1-----..','a-b-c-b-','a-6-----','5-3-5-a-','b-----..','c-b-a-6-','5-3-----','6-4-2-5-','1-----..']},
 waltz:{k:60,b:138,s:M,v:'reed',n:6,c:'11554411',d:2,m:['5--3-5','a-----','b--a-6','5-----','6--4-6','a-6-4-','5--3-2','1-----','c--b-a','5-----','4-5-6-','5-----','6-a-6-','4-----','5-2-3-','1-----']},
 orient:{k:57,b:100,s:O,v:'koto',c:'11441141',d:1,m:['1-3.4-3.','5---....','6-5.4-3.','4---....','5-6.5-4.','3---....','4-3.2-3.','1---....','5-a.5-6.','5---....','4-5.6-5.','4---....','3-4.5-3.','2---....','3-2.1-2.','1---....']},
 city:{k:58,b:104,s:M,v:'epiano',c:'16251625',d:3,m:['3.5.7-..','6.5.3-..','4.6.a-..','7.5.4-..','3..5..a.','c-b.a-..','6.5.4.2.','5-----..','c.b.a.5.','6-----..','b.a.6.4.','5-----..','5.7.a.c.','b-a.6-..','4.3.2.7.','1-----..']},
 home:{k:64,b:80,s:M,v:'box',c:'14151451',m:['3-5-a-5-','6-a-6-..','5-3-2-3-','2-----..','3-5-a-c-','b-a-6-..','5-4-2-3-','1-----..','a---5---','6---4-..','3-4-5-a-','b-----..','c-a-5-3-','4-6-a-..','5-3-2-3-','1-----..']}};
const hz=n=>440*2**((n-69)/12),deg=(s,ch)=>{const i='1234567abcdefg'.indexOf(ch);return i<0?null:s[i%7]+12*(i/7|0)};
const osc=(ty,f,t,d,v,to,a=.006,cut)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d);if(cut){const q=ac.createBiquadFilter();q.type='lowpass';q.frequency.value=cut;o.connect(q).connect(g)}else o.connect(g);g.connect(to);o.start(t);o.stop(t+d+.02);return o};
const hit=(t,f,d,v,ty='highpass')=>{const s=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noise;q.type=ty;q.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(q).connect(g).connect(mus);s.start(t,Math.random());s.stop(t+d+.02)};
const VOICE={
 pluck(f,t,d){osc('triangle',f,t,Math.max(.5,d*1.3),.16,mus);osc('sine',f*2,t,.25,.05,mus)},
 koto(f,t,d){osc('triangle',f,t,Math.max(.9,d*1.6),.17,mus,.003);osc('sawtooth',f,t,.16,.035,mus,.002,2600)},
 bell(f,t,d){osc('sine',f*2,t,Math.max(1.3,d*2),.1,mus,.004);osc('sine',f*5.4,t,.4,.018,mus,.002)},
 box(f,t,d){osc('sine',f*2,t,Math.max(1.1,d*1.6),.11,mus,.003);osc('triangle',f*4,t,.3,.02,mus,.002)},
 reed(f,t,d){for(const k of[.997,1.004])osc('sawtooth',f*k,t,Math.max(.3,d*1.1),.05,mus,.03,1700)},
 epiano(f,t,d){osc('sine',f,t,Math.max(.7,d*1.4),.15,mus);osc('sine',f*3,t,.3,.025,mus,.003)}};
const play=()=>{const T=S,n=T.n||8,e=60/T.b/2/fast,bar=Math.floor(step/n)%T.m.length,i=step%n,t=next,L=T.m[bar],h=T.h?M:T.s,ci=+T.c[bar%8]-1,oc=T.s===m||T.s===O?T.s:M;
 const c=L[i],D=deg(T.s,c);if(D!=null){let l=1;while(L[i+l]==='-')l++;VOICE[T.v](hz(T.k+D),t,l*e);if(loop%2&&T.v!=='koto'){const j='1234567abcdefg'.indexOf(c)-2;if(j>=0)osc('sine',hz(T.k+T.s[j%7]+12*(j/7|0)),t,Math.max(.4,l*e),.045,mus)}}
 const root=T.k-24+oc[ci%7],tri=[0,2,4].map(q=>T.k-12+oc[(ci+q)%7]+12*((ci+q)/7|0));
 if(i===0)for(const q of tri)osc('triangle',hz(q),t,n*e*1.05,.03,mus,.12,900);
 if(n===6){if(i===0)osc('triangle',hz(root+12),t,e*2,.17,mus,.01,700);if(i===2||i===4)for(const q of tri)osc('triangle',hz(q+12),t,e*1.2,.032,mus,.01,1800)}
 else{if(i===0||i===4||T.d===3&&i===3)osc('triangle',hz(root+12+(i===4&&T.d?7:0)-(i===4&&T.d&&ci===6?1:0)),t,e*(i?2:3),.17,mus,.01,700);if(i%2)osc('sine',hz(tri[(i>>1)%3]+12),t,e*2,.03,mus)}
 if(T.d&&n===8){hit(t,7000,.04,i%2?.03:.015);if(i===0||i===4&&T.d===1){const o=osc('sine',110,t,.16,.2,mus);o.frequency.exponentialRampToValueAtTime(45,t+.12)}if(T.d===3&&(i===2||i===6))hit(t,1800,.09,.05,'bandpass')}
 next+=e;step++;if(step>=n*T.m.length){step=0;loop++}};
// ---- 環境音
const loopN=(ty,f,q,v,lf,ld)=>{const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noise;s.loop=true;b.type=ty;b.frequency.value=f;b.Q.value=q;g.gain.value=v;s.connect(b).connect(g).connect(amb);s.start(0,Math.random());amN.push(s,g);if(lf){const l=ac.createOscillator(),a=ac.createGain();l.frequency.value=lf;a.gain.value=v*ld;l.connect(a).connect(g.gain);l.start();amN.push(l,a)}return g};
const AMB={cicada(){const g=loopN('bandpass',4900,7,.09,.19,.6),l=ac.createOscillator(),a=ac.createGain();l.type='square';l.frequency.value=21;a.gain.value=.035;l.connect(a).connect(g.gain);l.start();amN.push(l,a)},wind(){loopN('lowpass',420,1,.13,.11,.7)},rain(){loopN('highpass',2200,.4,.05)},sea(){loopN('bandpass',520,.5,.11,.1,.85)},city(){loopN('lowpass',170,.6,.1,.07,.3)}};
const CHIRP={bird(t){const f=2300+Math.random()*1100;for(let i=0,n=2+Math.random()*3|0;i<n;i++){const o=osc('sine',f,t+i*.13,.1,.035,amb,.01);o.frequency.exponentialRampToValueAtTime(f*(1.25+Math.random()*.3),t+i*.13+.07)}return 2+Math.random()*4},cricket(t){const f=4100+Math.random()*300;for(let i=0;i<9;i++)osc('sine',f,t+i*.055,.045,.022,amb,.008);return 1+Math.random()*1.4},frog(t){for(let i=0;i<4;i++)osc('square',190+Math.random()*30,t+i*.17,.09,.03,amb,.01,900);return 1.6+Math.random()*2.5}};
const ambient=()=>{for(const n of amN){try{n.stop?.()}catch{}n.disconnect()}amN=[];for(const k of kinds)AMB[k]?.()};
const gain=(g,v,s=.25)=>g.gain.setTargetAtTime(v,ac.currentTime,s);
const levels=()=>{if(!ac)return;gain(out,muted?0:1,.03);gain(mus,vol.mus*1.3*duck);gain(amb,vol.amb*1.1*duck)};
const init=c=>{ac=c;const cp=ac.createDynamicsCompressor();cp.threshold.value=-10;cp.ratio.value=5;out=ac.createGain();out.connect(cp).connect(ac.destination);[mus,amb,sfx]=[0,0,0].map(()=>{const g=ac.createGain();g.connect(out);return g});mus.gain.value=amb.gain.value=0;noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;levels();ambient();next=ac.currentTime+.1};
return{TRACK,init,get bus(){return sfx},get track(){return cur},
 mute(v){muted=v;levels()},volume(a,b){vol={mus:a,amb:b};levels()},duck(v){if(duck!==v){duck=v;levels()}},
 fast(v){fast=v},tense(v){tense=v},
 scene(k,am){const a=am.join();if(k!==cur){cur=k;S=TRACK[k];step=0;loop=0;if(ac)next=Math.max(ac.currentTime+.25,next)}if(a!==amK){amK=a;kinds=am;chirp=0;if(ac)ambient()}},
 growl(v,pan){if(!ac||muted)return;const t=ac.currentTime,o=ac.createOscillator(),q=ac.createBiquadFilter(),g=ac.createGain(),l=ac.createOscillator(),a=ac.createGain(),e=ac.createStereoPanner?ac.createStereoPanner():ac.createGain();if(e.pan)e.pan.value=pan;o.type='sawtooth';o.frequency.setValueAtTime(95,t);o.frequency.linearRampToValueAtTime(140,t+.25);o.frequency.linearRampToValueAtTime(70,t+1.1);q.type='lowpass';q.frequency.setValueAtTime(350,t);q.frequency.linearRampToValueAtTime(1100,t+.3);q.frequency.linearRampToValueAtTime(300,t+1.1);l.frequency.value=27;a.gain.value=v*.45;g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(v,t+.12);g.gain.linearRampToValueAtTime(.001,t+1.15);l.connect(a).connect(g.gain);o.connect(q).connect(g).connect(e).connect(sfx);o.start(t);l.start(t);o.stop(t+1.2);l.stop(t+1.2)},
 tick(until){if(!ac||ac.state!=='running'&&until==null)return;const now=ac.currentTime,end=until??now+.35;if(next<now-.05)next=now+.05;if(S&&(vol.mus>0||until!=null)&&!muted)while(next<end)play();else next=now+.05;
  if(!muted&&vol.amb>0){const l=kinds.filter(k=>CHIRP[k]);if(l.length&&now>=chirp)chirp=now+CHIRP[l[Math.random()*l.length|0]](now+.05);if(tense&&now>=beat){beat=now+.95;for(const d of[0,.2]){const o=osc('sine',72,now+.03+d,.2,.3,sfx);o.frequency.exponentialRampToValueAtTime(42,now+.2+d)}}}}}})();
// 場所・季節・時間から曲と環境音を決める
const soundFor=w=>{if(w.yard)return['home',[w.season===3?'wind':w.season===1&&w.tod<3?'cicada':w.tod===3?'cricket':'bird']];const S=w.S,N=w.tod===3,a=[];if(S.star)return['night',['wind']];if(S.anc)return[['','field','orient','orient','eve','snow'][S.anc],[S.anc===5||S.anc===3?'wind':S.anc===1?'frog':'cicada']];
 a.push(w.rain?'rain':w.season===3?'wind':N?(w.season===1&&S.area==='rural'?'frog':'cricket'):w.season===1?'cicada':w.season===2&&w.tod===2?'cricket':'bird');if(S.bg==='sea')a.push('sea');else if(S.area!=='rural')a.push('city');
 const world=S.area==='world'||S.area==='worldx',st=S.style;return[world?(st==='desert'&&S.n!=='アテネ'?'orient':N?'night':st==='jp'?'field':st==='trop'?'day':['ニューヨーク','サンフランシスコ','シドニー'].includes(S.n)?'city':'waltz'):N?'night':w.season===3?'snow':w.tod===2?'eve':S.area==='rural'?'field':S.area==='city'?'city':'day',a]};
