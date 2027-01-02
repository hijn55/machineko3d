// ホーム画面に置くための部分。ゲーム本体には手を入れない
{
const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1,inApp=/\bLine\/|FBAN|FBAV|Instagram/i.test(ua),alone=matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||navigator.standalone===true;
// iPhoneでは、画面の下に上の帯と同じ高さの空きが残ることがある。その時は、下の余白を重ねてとらない
const short=()=>document.documentElement.classList.toggle('short',ios&&alone&&innerHeight>innerWidth&&screen.height-innerHeight>=34);short();addEventListener('resize',short);
const bar=document.createElement('div');bar.id='inst';document.body.append(bar);
let ask=null,waiting=null,off=false;try{off=sessionStorage.getItem('neko-inst')==='off'}catch{}
const how=()=>{const d=document.createElement('div');d.id='how';d.innerHTML=`<section role="dialog" aria-modal="true" aria-labelledby="howh"><img src="icon-192.png" alt=""><h2 id="howh">ホーム画面に置く</h2><ol>${
 inApp?`<li>この画面のメニューから<b>「${ios?'Safari':'ブラウザ'}で開く」</b>をえらぶ</li><li>開いたページで、もう一度「ホーム画面に置く」を押す</li>`:
 ios?'<li>ブラウザの<b>共有ボタン</b>（四角から上向きの矢印）を押す</li><li><b>「ホーム画面に追加」</b>をえらぶ</li><li>右上の<b>「追加」</b>を押す</li>':
 '<li>ブラウザのメニュー（点が3つ）を押す</li><li><b>「ホーム画面に追加」</b>か<b>「アプリをインストール」</b>をえらぶ</li>'}</ol>${ios&&!inApp?'<p>アプリの記録は、ここでの記録とは別になる。先に置いてから遊ぶのがおすすめ。</p>':''}<button class="go">わかった</button></section>`;const x=()=>{d.remove();b?.focus()},b=document.activeElement;d.onclick=e=>{if(e.target===d||e.target.closest('.go'))x()};d.onkeydown=e=>{if(e.key==='Escape')x()};document.body.append(d);d.querySelector('.go').focus()};
const draw=()=>{bar.innerHTML=waiting?'<button class="main" id="upd">新しい版にする</button>':alone||off?'':'<button class="main" id="put">ホーム画面に置く</button><button id="later">あとで</button>';
 const q=(i,f)=>{const e=document.getElementById(i);if(e)e.onclick=f};
 q('upd',()=>waiting.postMessage('go'));q('later',()=>{off=true;try{sessionStorage.setItem('neko-inst','off')}catch{}draw()});
 q('put',async()=>{if(!ask)return how();const a=ask;ask=null;a.prompt();const r=await a.userChoice;if(r.outcome==='accepted')off=true;draw()})};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e});addEventListener('appinstalled',()=>{off=true;draw()});draw();
// 記録が消されにくいように頼む
navigator.storage?.persist?.().catch(()=>{});
if('serviceWorker'in navigator&&location.protocol!=='file:'){let had=!!navigator.serviceWorker.controller,done=false;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!done){done=true;location.reload()}had=true});
 navigator.serviceWorker.register('sw.js').then(r=>{const see=()=>{if(r.waiting&&navigator.serviceWorker.controller){waiting=r.waiting;draw()}};see();r.addEventListener('updatefound',()=>r.installing?.addEventListener('statechange',see));let t=Date.now();document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-t>6e5){t=Date.now();r.update().catch(()=>{})}})}).catch(()=>{})}
}
