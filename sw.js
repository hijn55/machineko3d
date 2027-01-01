// 全部のファイルを端末にしまって、電波がなくても動くようにする。中身が変わると VER も変わる
const VER='b4263e85af',FILES=["./", "acc.js", "app.css", "app.js", "arch.js", "art.js", "atlas.js", "chara.js", "data.js", "dela.woff2", "fonts.css", "game.js", "home.js", "icon-180.png", "icon-192.png", "icon-512.png", "landmarks.js", "manifest.webmanifest", "map.js", "mini.js", "motion.js", "music.js", "pack.js", "room.js", "shade.js", "three.min.js", "ui.js", "view3d.js", "world.js", "zen-500.woff2", "zen-700.woff2", "zen-900.woff2"],NAME='machineko3d-';
addEventListener('install',e=>e.waitUntil(caches.open(NAME+VER).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(NAME)&&n!==NAME+VER).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('message',e=>{if(e.data==='go')skipWaiting()});
addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(registration.scope))return;e.respondWith(caches.open(NAME+VER).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
