// 猫・主人公・ステージのデータ
// [名前, レア度, 柄, 地色, 濃い色, 白い所, 目, 体の特徴]
// 特徴 L長毛 F折れ耳 C反り耳 B短い尾 S短足 E大耳 H無毛 X大型 O左右で目の色が違う
const CATS=`茶トラ|1|tabby|d98a45|a85a20|f6e3cb|9a8a35|
キジトラ|1|tabby|8d765a|3f3328|cbb596|8a9a3a|
サバトラ|1|tabby|a0a2a6|494b52|eeebe6|8fa045|
黒猫|1|solid|25222a|17151b|25222a|e0b52e|
白猫|1|solid|f3efe8|d8d0c6|ffffff|5f9cc0|
三毛猫|1|calico|f4efe6|2c2830|ffffff|8f9440|
サビ猫|1|tortie|3a2b28|b06a35|3a2b28|b8962e|
ハチワレ|1|tux|2d2a33|1c1a21|f7f4ef|d0b030|
茶白|1|bi|dd9450|b06a2a|faf5ec|a58f38|
キジ白|1|bi|8d765a|4a3c2f|f7f3ec|8a9a3a|
グレー猫|1|solid|7d8088|5c5f68|8d9098|a8a040|
黒白ぶち|1|cow|f5f1ea|26232b|ffffff|a8a040|
クリーム猫|1|solid|ecd2ac|d1ad7e|f9ecd8|a48a3c|
くつした猫|1|socks|3a3640|25222a|f7f4ef|c4a436|
アメリカンショートヘア|2|tabby|b9bbbf|33343a|f0efec|7fa03c|
ブリティッシュショートヘア|2|solid|77818f|5b6472|838d9b|d98a2a|X
ロシアンブルー|2|solid|7f8b9d|66718250|8a96a8|4fa35a|
シャム|2|point|eadfcb|4a362c|f3eadb|3f7fd0|E
スコティッシュフォールド|2|tabby|b3a590|7d6c57|eee4d4|d09a2c|F
マンチカン|2|bi|d9a064|a8703a|fbf5ea|a0923a|S
ペルシャ|2|solid|f1ece2|d9d0c2|ffffff|d07f24|L
ラグドール|2|point|f0e6d8|7a6353|ffffff|4b8bdc|LX
アビシニアン|2|solid|b5713c|7c4520|d79a64|7f9a38|E
エキゾチックショートヘア|2|tabby|dba066|b0702f|f7e6cd|c98426|X
ジャパニーズボブテイル|2|calico|f6f1e8|2a2630|ffffff|b59a34|B
シャルトリュー|2|solid|6d7683|545c69|78818e|d9822a|X
ヒマラヤン|2|point|efe5d6|5a4335|fbf5ea|3f86d6|L
メインクーン|3|tabby|86694c|3a2a1f|d9c3a2|a3a03a|LXE
ノルウェージャンフォレスト|3|bi|77695a|3b332c|f5f0e6|8ba03c|LX
ベンガル|3|spot|cf9650|3d2716|f2dcb6|7fa43c|
ソマリ|3|solid|b9683a|7a3d1e|e0a570|93a03a|LE
バーマン|3|mitt|ecdfc9|54402f|ffffff|3a78d2|L
ターキッシュアンゴラ|3|solid|faf8f4|e0dad0|ffffff|5aa0c8|LE
ターキッシュバン|3|van|faf6ef|b8622e|ffffff|c08a2c|L
サイベリアン|3|tabby|8f8878|45403a|e9e2d4|8ea43c|LX
トンキニーズ|3|point|c4a287|5f4334|d9bda4|4fa5a8|
コーニッシュレックス|3|curl|d8cfc6|b0a498|ece5dd|c79a34|E
アメリカンカール|3|bi|a88460|6d4f34|f9f3e8|7f9c40|CL
スフィンクス|4|solid|dcae98|b98a76|e6bfac|4f9fc0|HE
オシキャット|4|spot|c9a57c|5a3d28|ecd9bc|a8962e|
エジプシャンマウ|4|spot|b5b1a8|2f2d2f|e0dcd2|7fb043|
コラット|4|solid|66728a|4c566b|727e96|57b04a|
シンガプーラ|4|solid|c7a582|7d5f45|e9d5ba|8fa83c|ES
ラパーマ|4|curl|a5673c|6f3f22|cf9a6c|b0942e|L
ボンベイ|4|solid|131117|0a090d|131117|e8902a|
サバンナ|5|spot|d3a35c|201814|f3e2c2|9aa83a|EX
トイガー|5|tiger|e08a34|1e1512|fbe8c8|7fa03c|
カオマニー|5|solid|ffffff|e6e2dc|ffffff|3f8fe0|O
オスの三毛猫|5|calico|fbf6ec|1f1c24|ffffff|e0b030|X
ゴールデン猫|6|gold|e0930e|b36c08|f0b030|2fae6a|
キジ三毛|1|calico|f2ebdf|5a4836|ffffff|97a03a|
パステル三毛|1|calico|f7f1e8|9aa0aa|ffffff|8fa85a|
パステルサビ|1|tortie|8f959f|dcb48e|8f959f|b8962e|
麦わら猫|1|tortie|7d6549|c07a3c|bfa07c|a09a3a|
うずまきトラ|1|classic|b98a58|4a3322|ecd9ba|9aa03a|
サバ白|1|bi|a0a4aa|55585f|f7f5f1|8fa045|
グレーのハチワレ|1|tux|80858f|60656e|f8f6f2|c0a53a|
茶トラのハチワレ|1|tux|dc9350|b06a2a|fbf6ec|a58f38|
茶ぶち|1|cow|faf5ec|d28a48|ffffff|a58f38|
灰ぶち|1|cow|f6f4f0|8b9099|ffffff|8fa85a|
クリームトラ|1|tabby|ecd0a4|cfa066|fbf1df|a8963c|
クリーム白|1|bi|ecd0a4|cfa066|fdf9f1|a8963c|
しっぽだけ黒い白猫|1|van|f8f5ef|2d2a33|ffffff|6aa0c0|
かぎしっぽの黒猫|1|solid|29252e|1a171e|29252e|d9b53a|B
長毛の茶トラ|2|tabby|dc9048|a85c22|f8e8d0|9a8a35|L
長毛の三毛|2|calico|f6f0e6|2c2830|ffffff|a0963a|L
長毛の黒猫|2|solid|2a262e|1a171e|2f2a34|d9b53a|L
長毛のハチワレ|2|tux|2f2b35|1d1a22|faf7f2|b5a83a|L
ブリティッシュロングヘア|2|solid|8590a0|66707f|97a2b0|d98a2a|LX
スコティッシュストレート|2|classic|b9bbc0|5a5c64|f0eeea|d09a2c|
ハバナブラウン|2|solid|5e3a28|40261a|6e4632|6fa83c|E
バーミーズ|2|solid|6b4733|4c3022|8a6248|d9b02a|
バーミラ|2|solid|e6e4e0|b0b0b2|f8f6f3|6fb05a|
アメリカンボブテイル|2|tabby|a08060|4a3626|e6d6bc|a8963c|BX
アメリカンワイヤーヘア|2|curl|b5b7ba|7d8086|e9e8e5|c79a34|
ヨーロピアンショートヘア|2|classic|a9aaa8|3f3f42|ecebe6|7fa03c|
マンクス|2|tabby|a98058|5a3d28|ecd9bc|b59a34|B
チンチラ|2|solid|f3f2ef|c9c9cb|ffffff|4fae6a|L
セルカークレックス|3|curl|e2c8a4|b8946a|f7ecda|b0942e|LX
ミヌエット|3|solid|f3e2c6|d9bd94|fdf6ea|5f9cc8|LS
キムリック|3|tabby|8d8f94|44464d|e6e4df|9aa83a|LB
オリエンタル|3|solid|4a3a34|2f2420|5a4840|5fae4c|E
バリニーズ|3|point|efe6d8|6b5a58|ffffff|3a78d2|LE
ラガマフィン|3|bi|a9aeb8|7d838f|fbf9f5|5a9fc0|LX
ネベロング|3|solid|7c879a|5f697b|8f9aad|6fb04a|L
デボンレックス|3|curl|c9a48a|a07c62|e6cdb8|c9a22e|E
ピクシーボブ|3|spot|9a7a58|45301f|dcc8a6|c0962e|BX
スノーシュー|3|mitt|e6d8c4|6b5240|ffffff|3f86d6|
レッドポイント|3|point|f8ead6|df9a5c|fffaf2|4b8bdc|E
オーストラリアンミスト|3|spot|d9bfa6|b08c70|f2e4d4|8fb04a|
クリリアンボブテイル|4|tabby|a38a70|4d3d30|eee3d2|b0a03a|LB
ピーターボールド|4|solid|b5958a|8f7068|c9aba0|5fa0c0|HE
バンビーノ|4|bi|d9b0a0|a88478|f3dcd2|4f9fc0|HSE
ライコイ|4|cow|8a8789|3a373c|a5a2a4|e0b02a|E
ソコケ|4|classic|b0804c|3f2a1a|dcbc8c|c0a02e|
チャウシー|4|tabby|b58a5c|5a3f28|e0c6a0|d0b030|EX
ブラックスモーク|4|curl|3a3840|b9b7bd|8f8d94|e08a2a|LX
スノーベンガル|5|spot|efe8dc|8a7a6c|ffffff|4fb0e8|
ホワイトトイガー|5|tiger|f4f1ec|2a2830|ffffff|4a9fe0|X
オッドアイの長毛白猫|5|solid|ffffff|e9e6e2|ffffff|3f8fe0|LO
アジアンセミロングヘア|2|solid|8a5a40|6a4230|a87a5c|d9a82e|L
アメリカンポリダクティル|2|tabby|97806a|44352a|efe4d2|9aa03a|X
アラビアンマウ|2|tux|3a3036|241c22|f8f4ec|9ab04a|
エイジアン|2|solid|b9a4a8|94808a|d3c2c4|8fb04a|
ブラジリアンショートヘア|2|bi|d9a05c|a8682c|fbf3e4|8fa83a|
タイ|2|point|f0e6d4|7a5a44|fffaf0|3a84d6|
ハイランダー|3|spot|b8875a|5a3a22|ecd6b4|a8b03a|CB
シャンティリー|3|solid|4f3426|38241a|6a4a38|d9a02c|L
キプロスジャイアント|3|classic|c79a68|6a4428|f0dcc0|9aa84a|X
ジャーマンレックス|3|curl|8a8078|6a625c|b5aca4|c9a83a|
メコンボブテイル|3|point|efe2cc|4a3830|fdf6ea|2f7ad8|B
ヨークチョコレート|3|bi|5a3a2a|40281c|f8f0e4|a8b84a|L
カリフォルニアスパングルド|3|spot|c9b08a|4a3424|f0e2ca|b0942e|
ウラルレックス|3|curl|a8a4a0|7a7672|efece8|b8a03a|
テネシーレックス|3|curl|e0a868|c08040|fbf0de|c9922e|
トイボブ|3|point|f6ead8|a87a5a|fffaf2|4a94de|BS
スクーカム|3|curl|d8c4a8|a88e6c|f4e8d6|8fb05a|LS
ジェネッタ|4|spot|d8c090|3a2a1e|f2e6c8|9ac03a|S
セレンゲティ|4|spot|d9b06c|2f2418|f2e0ba|b8c03a|E
オホスアスレス|4|solid|d8d0c8|b0a69c|f4efe8|2f8af0|
ドンスコイ|4|solid|d0a898|a88070|e4c4b8|7ab0d0|HE
ミンスキン|4|point|ecd4c4|9a7060|f8e8de|4a9ae0|HS
ドウェルフ|4|solid|a8989c|84747a|c4b4b8|c9b04a|HSC
エルフキャット|4|bi|c8a498|8a6a64|f0dcd4|5ab0c8|HC
ウクライナレフコイ|4|solid|9a90a0|786e80|b8b0be|7ac0d8|HF
フォールデックス|4|classic|a8a6a4|4a4848|eceae6|d9982e|FX
ブルータビー|1|classic|9aa4b0|5a6472|dfe3e8|b0a03a|
飛び三毛|1|calico|fbf8f2|3a3038|ffffff|8fa04a|
ちょびひげ猫|1|cow|fdfbf6|1f1a22|ffffff|b0b83a|
長靴の茶トラ|1|socks|e09a50|b86e2c|ffffff|9a903a|
長靴の黒猫|1|socks|3a343e|221d26|ffffff|d9b83a|
サビ白|1|calico|f6efe2|4a3428|ffffff|b0943a|
灰トラの長毛|2|tabby|9a9ca2|4a4c54|ecebe8|8fae4a|L`.split('\n').map((l,i)=>{const[n,r,pat,b,d,w,e,o]=l.split('|'),h=c=>'#'+c.slice(0,6);return{i,n,r:+r,pat,b:h(b),d:h(d),w:h(w),e:h(e),o:o||''}});
//  点 逃げ足 見える距離 逃げ続ける秒 息切れ秒 出やすさ えさにつられる率 網と罠の確率にかける倍率
const RARE=[0,
 {pt:10,v:176,see:92,run:2.2,rest:1.6,w:30,lure:1,hit:1.25},
 {pt:15,v:184,see:98,run:2.3,rest:1.5,w:23,lure:0.95,hit:1.13},
 {pt:20,v:192,see:105,run:2.4,rest:1.5,w:16,lure:0.9,hit:1},
 {pt:30,v:200,see:112,run:2.5,rest:1.4,w:11,lure:0.82,hit:0.84},
 {pt:40,v:208,see:120,run:2.6,rest:1.4,w:7,lure:0.74,hit:0.67},
 {pt:60,v:217,see:128,run:2.7,rest:1.3,w:4,lure:0.66,hit:0.55},
 {pt:80,v:226,see:137,run:2.8,rest:1.2,w:2,lure:0.58,hit:0.44},
 {pt:110,v:236,see:146,run:2.9,rest:1.1,w:1,lure:0.5,hit:0.35},
 {pt:150,v:246,see:155,run:3.0,rest:1.0,w:0.5,lure:0.42,hit:0.27},
 {pt:200,v:256,see:164,run:3.2,rest:0.9,w:0.2,lure:0.35,hit:0.2},
 {pt:200,v:256,see:150,run:3.0,rest:1.1,w:0,lure:0.4,hit:0.31}];
const GOLD=CATS.find(c=>c.r===6);
// もとの5段階を10段階へ割りふる。11 はゴールデン猫だけ
CATS.forEach((c,i)=>{c.gold=c===GOLD;c.r=c.gold?11:[0,1+i%2,3+i%2,5+i%2,7,8][c.r]});
// ---- お店の品。右にいくほど高くて良い。範囲は 1m=20
// like は、とくに引きよせる猫
// up は、範囲の中の猫に網を投げた時の、つかまえる確率の倍率
const M=20,LURES={
 bait:{n:'煮干し',m:10,price:20,add:0,eat:6,up:1.15,like:c=>kindOf(c.k)==='norm'},
 katsuo:{n:'かつおぶし',m:12,price:35,add:.08,eat:7,up:1.2,like:c=>c.tr==='lazy'},
 food:{n:'ネコ缶',m:15,price:50,add:.15,eat:9,up:1.3,like:c=>c.tr==='food'},
 can:{n:'高級ネコ缶',m:20,add:.3,eat:12,up:1.45,like:c=>kindOf(c.k)==='wary'||c.tr==='shy'},
 gcan:{n:'幻のネコ缶',m:28,add:.5,eat:15,up:1.7,like:c=>c.k.r>7||!!c.k.loc}};
for(const o of Object.values(LURES))o.s=`${o.m}m先の猫が集まる<br>捕獲率${o.up}倍`;
const TRAPS={box:{n:'ダンボール',p:.2,price:50,r:170,s:'入ると閉まる'},cage:{n:'鉄のケージ',p:.3,price:120,r:200,s:'逃げにくい'},sensor:{n:'センサー網',p:.4,price:240,r:240,s:'近づくと作動'}};
const NETS=[ // p 確率 use 投げられる回数（1回投げると1つへる） kd 強い相手 st/sz/fs 強さ・大きさ・速さの星 mul 得点 keep 消えない確率。up は普通のあみの何倍か。off はなくした網（番号は記録のために残す）。back は17版より前の記録へ返すコイン
 {n:'普通のあみ',sn:'普通のあみ',p:.15,price:0,kd:'norm',st:1,sz:1,fs:1,c:'#8a8070'},
 {n:'強化網',sn:'強化網',p:.2,up:4/3,price:300,use:50,kd:'norm',st:1,sz:1,fs:1,c:'#5f9a52'},
 {n:'高級網',sn:'高級網',p:.25,up:5/3,price:800,use:30,kd:'norm',st:1,sz:1,fs:1,c:'#d0503a',back:80},
 {n:'透明網',sn:'透明網',p:.3,up:2,use:30,kd:'wary',kd2:'fast',kt:'用心深い猫・すばやい猫',st:2,sz:3,fs:5,c:'#58b4dc'},
 {off:1,n:'重力網',back:100},
 {n:'黄金網',sn:'黄金網',p:.35,use:20,kd:'rare',kd2:'odd',kt:'めずらしい猫・ふしぎな猫',mul:1.5,st:3,sz:3,fs:3,c:'#e0a010',s:'得点1.5倍'},
 {off:1,n:'虹色網',back:120},
 {off:1,n:'ダイヤモンド網',back:150},
 {n:'神秘の網',sn:'神秘の網',p:.5,use:10,keep:.05,kd:'all',st:5,sz:5,fs:5,c:'#18b89a',s:'5%でへらない'}],ROCKET={n:'ロケットランチャー網',p:.9,price:3000,use:3};// ロケットは撃てる数
// 主人公の得意と苦手。wd 息の長さ lk 確率 req お礼の倍率 lr/lu えさの範囲と効き目 big 大きい猫・力もち猫・野生に強い tp 罠の確率 st 星（速さ・しのび足・網・道具）
const HEROES=[
 {id:'det',n:'伝説の猫探偵',s:'猫が地図に映る。依頼のお礼1.5倍',bad:'なし（力は、どれも普通）',st:[3,3,3,3],sp:184,net:72,free:{bait:2,box:1},calm:1,radar:760,req:1.5},
 {id:'boy',n:'男の子',s:'いちばん足が速く、息も1.6倍長く続く',bad:'足音が大きく、気づかれやすい',st:[5,2,3,2],sp:224,net:70,free:{bait:2},calm:1.16,wd:1.6},
 {id:'fish',n:'魚屋のおじさん',s:'煮干しを毎回5つ。えさの範囲と効き目が1.25倍',bad:'足がおそい',st:[1,4,2,5],sp:164,net:68,free:{bait:5,box:1},calm:.8,lr:1.25,lu:1.15},
 {id:'bear',n:'熊',s:'網が遠くまで届き、大きい猫や力もちに強い。罠も3つ',bad:'体が大きく、とても気づかれやすい',st:[2,1,5,4],sp:172,net:100,free:{bait:1,box:3},calm:1.28,big:1.4,tp:.15},
 {id:'tama',n:'凄腕捕獲士たま',s:'しのび足と網の達人。バーの金色が2倍広い',bad:'えさと罠を、1回に1つずつしか持てない',st:[3,5,4,1],sp:188,net:76,free:{bait:1,box:1},one:1,calm:.72,gold:.1,lk:.02}];
// レベル。sp は猫の速さの倍率
const AREAS={
 city:{lv:1,n:'都会',d:'猫はゆっくり。建物が多く、見失いやすい',sp:.8},
 town:{lv:2,n:'地方の街',d:'猫も建物も、ほどほど',sp:.96},
 rural:{lv:3,n:'田舎',d:'猫が速い。田畑が広がり、見通しがいい',sp:1.14},
 world:{lv:4,n:'世界の街',d:'猫が速い。その国の街なみ',sp:1.14},
 worldx:{lv:5,n:'世界・達人',d:'いちばん速い猫たち',sp:1.28}};
const SEASONS=[{n:'春'},{n:'夏'},{n:'秋'},{n:'冬',slow:.66}];
const TODS=[
 {n:'朝',top:'#4a98e6',low:'#f8d8b0',sun:'#ffe0b0',si:1.6,hs:'#c0ccff',hg:'#c0a68c',hi:.8,dir:[-300,300,250],ex:1.0},
 {n:'昼',top:'#2584ea',low:'#9ed6fb',sun:'#fff0d0',si:1.75,hs:'#b8c8ff',hg:'#c0b094',hi:.85,dir:[-210,480,230],ex:1.0},
 {n:'夕方',top:'#40548f',low:'#eeb892',sun:'#ffb888',si:1.6,hs:'#d8b8e0',hg:'#a07880',hi:.72,dir:[-440,190,170],ex:1.02},
 {n:'夜',top:'#0c1440',low:'#34458c',sun:'#a8bcff',si:.5,hs:'#6c80d8',hg:'#2c2850',hi:.55,dir:[240,420,-180],ex:1.15,night:1}];
// 名前|名所の形|名所|店の看板|遠景|様式
const ST=(t,g)=>t.trim().split('\n').map(l=>{const[n,lm,ln,shops,bg,style]=l.split('|');return{n,lm:lm.split(':')[0],lc:lm.split(':')[1],ln,shops:shops.split(','),bg:bg||'hill',style:style||'jp',g}});
const PLACES=[
...ST(`北海道|clock|札幌市時計台|ラーメン,かに,メロン,牛乳
青森県|castle:w|弘前城|りんご,ほたて,せんべい汁,ねぶた
岩手県|goldhall|中尊寺金色堂|わんこそば,冷麺,南部鉄器,わかめ
宮城県|hall:b|瑞鳳殿|牛たん,笹かま,ずんだ,かき|sea
秋田県|lantern|竿燈まつり|きりたんぽ,いぶりがっこ,稲庭うどん,地酒
山形県|pagoda:n|羽黒山五重塔|さくらんぼ,芋煮,そば,玉こん
福島県|castle:r|鶴ヶ城|桃,喜多方ラーメン,赤べこ,円盤餃子`,'北海道・東北'),
...ST(`茨城県|buddha:g|牛久大仏|納豆,干し芋,あんこう,メロン
栃木県|hall:g|日光東照宮|餃子,いちご,ゆば,かんぴょう
群馬県|onsen|草津温泉の湯畑|温泉,焼きまんじゅう,こんにゃく,だるま
埼玉県|bell|川越の時の鐘|草加せんべい,うなぎ,芋菓子,深谷ねぎ
千葉県|lighthouse|犬吠埼灯台|落花生,いわし,梨,なめろう|sea
東京都|tower:r|東京タワー|江戸前寿司,もんじゃ,人形焼,古本|city
神奈川県|buddha:c|鎌倉大仏|しらす,シウマイ,中華街,鳩菓子|sea`,'関東'),
...ST(`新潟県|torii:r|彌彦神社の大鳥居|コシヒカリ,へぎそば,笹だんご,地酒
富山県|gassho|五箇山の合掌造り|ますの寿司,ほたるいか,白えび,薬|snow
石川県|tsuzumi|金沢駅の鼓門|金箔,のどぐろ,和菓子,加賀友禅
福井県|dino|恐竜|越前がに,おろしそば,羽二重餅,めがね|sea
山梨県|pagoda:r|新倉山の忠霊塔|ぶどう,ほうとう,桃,ワイン|fuji
長野県|castle:k|松本城|信州そば,おやき,りんご,野沢菜|snow
岐阜県|gassho|白川郷の合掌造り|飛騨牛,五平餅,鮎,朴葉みそ|snow
静岡県|torii:r|富士山と大鳥居|お茶,うなぎ,みかん,おでん|fuji
愛知県|castle:g|名古屋城|みそかつ,きしめん,ひつまぶし,手羽先|city`,'中部'),
...ST(`三重県|rocks|夫婦岩|伊勢うどん,松阪牛,赤福餅屋,真珠|sea
滋賀県|torii:r|白鬚神社の鳥居|近江牛,ふなずし,信楽焼,赤こんにゃく|sea
京都府|senbon|伏見稲荷の千本鳥居|八ツ橋,抹茶,湯どうふ,西陣織
大阪府|tsuten|通天閣|たこ焼き,お好み焼き,串かつ,豚まん|city
兵庫県|castle:w|姫路城|明石焼,神戸牛,そばめし,丹波黒豆|sea
奈良県|buddha:c|奈良の大仏|柿の葉寿司,三輪そうめん,奈良漬,大和茶
和歌山県|pagoda:r|那智山の三重塔|梅干し,みかん,まぐろ,高野どうふ|sea`,'近畿'),
...ST(`鳥取県|dune|鳥取砂丘|梨,松葉がに,らっきょう,砂たまご|dune
島根県|hall:s|出雲大社|出雲そば,しじみ,ぜんざい,どじょう|sea
岡山県|castle:k|岡山城|きびだんご,桃,ままかり,デニム
広島県|torii:r|厳島神社の大鳥居|もみじ饅頭,牡蠣,広島焼き,レモン|sea
山口県|arch|錦帯橋|ふぐ,瓦そば,ういろう,夏みかん
徳島県|susp:w|大鳴門橋|すだち,阿波おどり,鳴門金時,わかめ|sea
香川県|castle:w|丸亀城|讃岐うどん,オリーブ,骨付鳥,和三盆|sea
愛媛県|hall:b|道後温泉|じゃこ天,みかん,鯛めし,タオル|sea
高知県|castle:w|高知城|かつお,ゆず,芋けんぴ,皿鉢|sea`,'中国・四国'),
...ST(`福岡県|glass|福岡タワー|博多ラーメン,明太子,もつ鍋,水炊き|city
佐賀県|yagura|吉野ヶ里の物見櫓|有田焼,のり,呼子いか,シシリアン
長崎県|church|大浦天主堂|ちゃんぽん,カステラ,皿うどん,びわ|sea
熊本県|castle:k|熊本城|からし蓮根,馬刺し,いきなり団子,すいか
大分県|onsen|別府温泉|とり天,かぼす,関さば,地獄蒸し
宮崎県|moai|日南海岸のモアイ|マンゴー,チキン南蛮,冷や汁,きんかん|sea|jp
鹿児島県|torii:r|桜島と鳥居|黒豚,さつまいも,かるかん,しろくま|volcano
沖縄県|redgate|守礼門|ソーキそば,サーターアンダギー,泡盛,シーサー|sea|trop`,'九州・沖縄'),
...ST(`パリ|tower:b|エッフェル塔|CAFÉ,BOULANGERIE,FROMAGE,FLEURS|city|eu
ロンドン|bigben|ビッグ・ベン|PUB,TEA ROOM,BOOKS,BAKERY|city|brick
ニューヨーク|liberty|自由の女神|PIZZA,DINER,BAGELS,DELI|city|brick
サンフランシスコ|susp:r|ゴールデンゲートブリッジ|COFFEE,SEAFOOD,BAKERY,BOOKS|sea|eu
ローマ|colosseum|コロッセオ|GELATO,PIZZERIA,CAFFÈ,PASTA|hill|eu
ピサ|pisa|ピサの斜塔|GELATO,TRATTORIA,CAFFÈ,PANE|hill|eu
バルセロナ|sagrada|サグラダ・ファミリア|TAPAS,PAELLA,CHURROS,FLORS|sea|eu
アムステルダム|windmill|風車|KAAS,BLOEMEN,BAKKERIJ,CAFÉ|sea|brick
アテネ|parthenon|パルテノン神殿|TAVERNA,GYROS,CAFÉ,BAKERY|sea|desert
イスタンブール|mosque|ブルーモスク|KEBAP,BAKLAVA,KAHVE,LOKUM|sea|desert
モスクワ|onion|聖ワシリイ大聖堂|КАФЕ,ХЛЕБ,ЧАЙ,КНИГИ|city|eu
カイロ|pyramid|ギザのピラミッド|KOSHARI,SPICES,TEA,BAZAAR|dune|desert
ドバイ|burj|ブルジュ・ハリファ|GOLD,SPICES,DATES,CAFÉ|city|desert
アグラ|taj|タージ・マハル|CHAI,CURRY,SPICES,SWEETS|hill|desert
バンコク|prang|ワット・アルン|PAD THAI,MANGO,TOM YUM,TEA|city|trop
シンガポール|sands|マリーナベイ・サンズ|HAWKER,LAKSA,KOPI,SATAY|city|trop
北京|heaven|天壇|餃子,茶,烤鴨,包子|city
ソウル|redgate|王宮の門|김밥,떡볶이,카페,만두|city
シドニー|opera|オペラハウス|CAFÉ,SEAFOOD,PIES,SURF|sea|eu
リオデジャネイロ|christ|コルコバードのキリスト像|AÇAÍ,CAFÉ,CHURRASCO,SUCOS|volcano|trop`,'世界の都市')];
{const city='東京都 大阪府 神奈川県 愛知県 福岡県 埼玉県 千葉県 兵庫県 京都府 広島県 宮城県 北海道'.split(' '),rural='青森県 岩手県 秋田県 山形県 福島県 富山県 福井県 山梨県 和歌山県 鳥取県 島根県 山口県 徳島県 高知県 佐賀県 大分県 宮崎県'.split(' ');
// 世界の街: 建物の様式, レベル, 木(p ヤシ c 糸杉), 砂地か
const WA={パリ:'paris',ロンドン:'london',ローマ:'rome|c',ピサ:'rome|c',アムステルダム:'ams',ソウル:'seoul',北京:'bj',シンガポール:'sg|p',シドニー:'syd',サンフランシスコ:'sf',ニューヨーク:'ny|x',バルセロナ:'bcn|xp',アテネ:'athens|xc',イスタンブール:'ist|xc',モスクワ:'moscow|x',カイロ:'cairo|xps',ドバイ:'dubai|xps',アグラ:'agra|xs',バンコク:'bkk|xp',リオデジャネイロ:'rio|xp'};
for(const p of PLACES){const a=WA[p.n];if(a){const[k,o='']=a.split('|');p.arch=k;p.area=o.includes('x')?'worldx':'world';p.palm=o.includes('p');p.cyp=o.includes('c');p.sandy=o.includes('s')}else{p.area=city.includes(p.n)?'city':rural.includes(p.n)?'rural':'town';p.palm=p.n==='沖縄県';p.sandy=p.n==='鳥取県'}p.A=AREAS[p.area]}}

// 性格。see 気づく距離, run 逃げ続ける長さ, lure 煮干し・罠にかかる率の足し算
const TRAITS={
 lazy:{n:'のんびり屋の',see:.72,run:.85,w:22},
 shy:{n:'おくびょうな',see:1.22,run:1.15,w:18},
 food:{n:'くいしんぼうの',see:1,run:1,lure:.5,w:18},
 play:{n:'やんちゃな',see:.95,run:1,w:18},
 love:{n:'あまえんぼうの',see:.85,run:.8,w:12},
 box:{n:'箱が大好きな',see:.9,run:1,w:12}};
// 決まった時だけ出る猫
const COND={ボンベイ:['夜だけ',w=>w.tod===3],ライコイ:['夜だけ',w=>w.tod===3],ブラックスモーク:['夜だけ',w=>w.tod===3],スノーベンガル:['冬だけ',w=>w.season===3],ホワイトトイガー:['冬だけ',w=>w.season===3],オスの三毛猫:['春だけ',w=>w.season===0]};
for(const c of CATS)c.cond=COND[c.n];
// ご当地猫: その場所にだけいる。場所|名前|レア度|柄|地色|濃い色|白い所|目|特徴|飾り|色|色2
for(const l of `北海道|牛乳猫|3|cow|fbf9f4|28232a|ffffff|6a9ac0||bell|b8302a
青森県|りんご猫|4|bi|e8b48a|c9804a|fff8ee|8fa83a||fruit|d02a24
岩手県|わんこそば猫|4|solid|6a5444|4c3a2e|9a8068|d9a83a||bowl|a8281e
宮城県|伊達猫|3|solid|2b2830|1a181e|35323c|e0b83a||kabuto|2a3040|f0c040
秋田県|なまはげ猫|4|solid|e8e2da|c8c0b4|ffffff|d86a2a|L|oni|c42a22
山形県|さくらんぼ猫|4|solid|fbeee4|eac8b4|ffffff|c0643a||cherry|d8203a
福島県|赤べこ猫|4|cow|d0382a|2a2024|f4e6d8|2a2024||bell|e0b040
茨城県|納豆猫|3|tabby|c09258|8a6030|ecd8b0|8a7a2a||kasa|d9b866
栃木県|いちご猫|3|solid|fbe2e0|f0b0b0|ffffff|6aa04a||fruit|e02a3a|5aa83c
群馬県|だるま猫|3|solid|d8342a|a82018|f8ecd8|2a2020||hachi|f6f0e0|e8b43a
埼玉県|せんべい猫|3|tabby|d8a868|9a6430|f4e2c4|8a8a34||disc|b87434|2a2420
千葉県|落花生猫|3|solid|e6c896|c8a068|f8ecd4|7a9a3a||long|d8a85c
東京都|江戸っ子猫|3|tux|3a4a6a|28344c|faf8f2|d9b03a||hachi|3a5aa0|f8f8f4
神奈川県|水兵猫|3|van|fbfaf6|5a7a9a|ffffff|3a8ad0||sailor|ffffff
新潟県|おにぎり猫|3|socks|34302f|221f1e|ffffff|c9a83a||onigiri|ffffff
富山県|ほたるいか猫|4|solid|7a5a9a|5a3f7c|a88ac4|4ad0f0||long|a83a6a
石川県|金箔猫|3|spot|faf4e4|e0ac34|ffffff|c9962e||flower|e8b83c|fff4c0
福井県|恐竜猫|4|tiger|8fb05a|5a7a34|d8e4b0|e0982e||dino|5a9a44
山梨県|ぶどう猫|4|solid|b8a4d0|907ab0|e0d4ec|7a9a3a||grape|6a3a94
長野県|そば打ち猫|3|bi|b0a08c|7c6c5a|f8f4ec|8a9a3a||hachi|ffffff
岐阜県|合掌猫|3|classic|a88a64|6a5034|e4d4b4|9a9a3a||kasa|b89a5c
静岡県|お茶猫|3|solid|b8d08a|90b05c|e6f0cc|5a8a3a||leaf|5a9a3c
愛知県|しゃちほこ猫|3|tabby|e8bc5c|b8842c|fbf0d0|4a9a8a||shachi|e6ac30
三重県|真珠猫|3|solid|f4f0f2|dcd4dc|ffffff|8ab0d0||pearl|fbf4f4
滋賀県|信楽焼猫|3|mitt|a87850|5a3c28|f0dcc0|c0902e||kasa|c0964c
京都府|舞妓猫|3|solid|ffffff|ece4e4|ffffff|4a3a3a||kanzashi|e84a7a
大阪府|たこ焼き猫|3|tabby|d89850|94582a|f8e6c8|8a8a34||ball|d8984c|5a2c1a
兵庫県|お城の殿さま猫|3|solid|f6f6f4|d0d4da|ffffff|4a90c8||kabuto|e8e8ea|e8b43a
奈良県|しか猫|3|spot|b87a48|f6e8d0|f4e4cc|6a4a2a||antler|a8845c
和歌山県|梅干し猫|4|solid|f4dcd4|e0a89c|ffffff|a8603a||fruit|b02a3c|7a3a5a
鳥取県|砂丘猫|4|solid|e8cc98|c8a468|f8ecd0|7ab0c8||scarf|d87a3a
島根県|えんむすび猫|4|van|fdfaf6|e8a0a8|ffffff|c05a6a||ribbon|d8283c
岡山県|桃太郎猫|3|bi|f8c8b8|e89a8c|fffaf4|8a9a4a||hachi|ffffff|f08a94
広島県|もみじ猫|3|calico|fbf4e8|c04a2a|ffffff|b0843a||momiji|d8402a
山口県|ふぐ猫|4|van|fbfaf6|4a5260|ffffff|e0b83a|X|ball|f4f2ea|5a626e
徳島県|阿波おどり猫|4|tux|c84a6a|983048|fff8f4|8a9a3a||kasa|f0dca8
香川県|うどん猫|3|solid|fdf8ec|ece0c8|ffffff|b08a3a||bowl|f4f4f0
愛媛県|みかん猫|3|tabby|f0a040|d07a20|fff0d8|7a9a3a||fruit|f08a1c
高知県|かつお猫|4|socks|4a6078|324458|f0f4f6|e0b03a||fish|3a5472
福岡県|めんたい猫|3|solid|f8d0c8|ec9a90|fff4f0|b0703a||long|e0483a
佐賀県|有田焼猫|4|spot|fbfbfa|2f5aa8|ffffff|2f6ac0||bell|2f5aa8
長崎県|カステラ猫|3|mitt|f2d078|a8682c|fdf0c8|8a6a2a||cake|f4cc5c
熊本県|すいか猫|3|tiger|8abf6a|3a7a3c|f4a0a0|d8403a||suika|3a7a3c
大分県|湯けむり猫|4|bi|e8dcc8|c0a888|ffffff|6ab0b8||towel|7ac0c8
宮崎県|マンゴー猫|4|solid|f8c060|e89030|fff0d0|b0602a||fruit|f0702c|6aa844
鹿児島県|さつまいも猫|3|bi|a85a8a|7c3a64|f8e6b8|d9a83a||long|8a3a6a
沖縄県|シーサー猫|3|curl|e8864a|c85a28|fbe0c0|4a9a5a|L|mane|d8582a|f0a850
パリ|パリジェンヌ猫|4|solid|e6e2de|c4beb8|ffffff|5a8ac0||beret|c42a34
ロンドン|紳士猫|4|tux|34323a|201e26|fbfaf6|d9b03a||tophat|24222a|a82a34
ニューヨーク|自由の猫|5|solid|8fc4ae|6aa48e|bce0d0|e8b84a||liberty|7ab89e
サンフランシスコ|霧の街猫|4|solid|c4ccd4|a0aab4|e8ecf0|e08a4a|L|shades|c8402e
ローマ|皇帝猫|4|mitt|f0e4d0|b88a5c|ffffff|8a9a4a||laurel|5a9444
ピサ|ピザ猫|4|calico|fbe8b8|c8382a|fff8e4|6a9a3a||disc|f0b84c|c8302a
バルセロナ|フラメンコ猫|5|solid|2c262c|1a161c|38323a|e0702e||flower|e0242e|f8d04a
アムステルダム|チューリップ猫|4|bi|e8a050|c07428|fffaf0|5a9ac0||cherry|f05a8a
アテネ|オリンピア猫|5|solid|ffffff|e8ecf4|ffffff|2f7ac8||laurel|c8a83a
イスタンブール|トルコ帽猫|5|van|fdfaf4|c87848|ffffff|3a9ac8|OL|fez|b0242a
モスクワ|雪帽子猫|5|solid|8a94a4|6a7484|a8b0bc|5ab05a|LX|ushanka|5a4638|7a6450
カイロ|ファラオ猫|5|spot|d8b070|6a4424|f0dcb0|3aa8a0|E|nemes|e8b43a
ドバイ|砂漠の王子猫|5|solid|e8d0a4|c8a870|f8ecd4|c0882e|E|hood|fbfaf6
アグラ|マハラジャ猫|5|tabby|d89c60|9a5c2c|f8e4c4|4aa88a||turban|c8284a|e8b43a
バンコク|王冠シャム猫|5|point|f4e6d0|4a342a|fffaf0|2f80e0|E|thai|e8b43a
シンガポール|獅子の猫|4|solid|fbfbf8|dce4e8|ffffff|3a9ab8||mane|f0f4f4|c4d4dc
北京|パンダ猫|4|cow|ffffff|1c1a1e|ffffff|3a2c28|X|leaf|5a9a3c
ソウル|両班猫|4|tux|b0b0b4|80828a|ffffff|b08a3a||gat|201e22
シドニー|コアラ猫|4|solid|a4a8b0|7e828c|e8e8ea|5a4a3a|XL|leaf|7aa87a
リオデジャネイロ|カーニバル猫|5|tortie|3a2e2c|e08a3a|5a4238|4ac06a||carnival|e8b43a`.split('\n')){const[p,n,r,pat,b,d,w,e,o,acc,c1,c2]=l.split('|'),h=c=>c&&'#'+c;CATS.push({i:CATS.length,n,r:[0,0,0,5,6,8][+r],pat,b:h(b),d:h(d),w:h(w),e:h(e),o,acc,c1:h(c1),c2:h(c2),loc:p,cond:[p+'だけ',()=>false]})}
for(const p of PLACES)p.cat=CATS.find(c=>c.loc===p.n);
// 野生のネコ科。名前|レア度|柄|地色|濃い色|白い所|目|特徴|飾り|大きさ
for(const l of `ボブキャット|7|spot|b98f64|4a3222|f2e6d2|b8a03a|BXRQ||1.12|
マヌルネコ|7|tabby|a39a86|4c463c|ece6d8|d0b84a|LR||1.05|
スナネコ|7|tabby|dcbd8c|a8824c|fbf2de|9ab05a|E||.88|
スナドリネコ|7|spot|8f8468|3a3426|ded4bc|a8a84a|XR||1.1|
クロアシネコ|7|spot|d2ac74|2a2018|f8ecd4|a8b04a|||.84|
サーバル|8|cheetah|dda855|2a1e14|fbf0d8|c8a83a|E||1.25|
カラカル|8|solid|c98a54|2a1c16|f8ead4|9ab84a|EQ||1.28|
オセロット|8|leopard|d8ae6c|2a1c12|fbf2de|b08a3a|R||1.16|
マーゲイ|8|clouded|cfa468|3a2616|f8ecd4|a07a3a|R||1.02|
オオヤマネコ|8|spot|a89a88|5a4c3e|f4eee2|c8b04a|LBQ||1.35|
ツシマヤマネコ|9|spot|a5907a|5e4836|efe6d6|b8a04a|R||1.02|
イリオモテヤマネコ|9|spot|7c6850|3e3226|d4c6ae|c0a24a|R||1.02|
チーター|9|cheetah|e2b468|1e1610|fdf4e0|c88a2a|RT||1.5|
ヒョウ|9|leopard|e0a850|22170e|fdf2dc|a8b84a|R||1.55|
ピューマ|9|solid|bf9068|7a5438|f6e8d6|a8a04a|R||1.55|
ジャガー|10|jaguar|dd9a40|1c120a|fdf0d8|c8a83a|R||1.65|
ユキヒョウ|10|leopard|d6d4d0|3c3a40|ffffff|8ab8b0|LR||1.55|
ウンピョウ|10|clouded|c4a070|2c2018|f8ecd8|c0983a|R||1.35|
トラ|10|bigtiger|e8842c|1a1210|ffffff|c8a83a|R||1.8|
ライオン|10|solid|d8a45c|a06c34|f8e8cc|c08a2a|R|lion|1.8|`.split('\n')){const[n,r,pat,b,d,w,e,o,acc,z]=l.split('|');CATS.push({i:CATS.length,n,r:+r,pat,b:'#'+b,d:'#'+d,w:'#'+w,e:'#'+e,o,acc:acc||undefined,c1:'#7a4522',c2:'#94582c',z:+z,wild:true})}
// ---- 日本一周。都会→地方の街→田舎の順に3周。あとの県ほど難しい
// 前の版の順番。前の版で行けた場所を、そのまま行けるようにするために残す
const OLDTRIP=['city','town','rural'].flatMap(a=>PLACES.map((p,i)=>p.area===a?i:-1).filter(i=>i>=0));
// 東京から始まる。切符は1度買えば、その場所へずっと行ける。遠いほど高く、むずかしく、珍しい猫が多い
const FARE={東京都:0};for(const l of `埼玉県 120 千葉県 150 神奈川県 180 茨城県 220 群馬県 260 栃木県 280
山梨県 300 静岡県 340 長野県 380 福島県 400 新潟県 420 宮城県 450 愛知県 460 岐阜県 480 山形県 500
富山県 520 石川県 540 福井県 560 三重県 560 滋賀県 580 京都府 600 大阪府 620 奈良県 640 岩手県 640 兵庫県 660 和歌山県 680 秋田県 700 青森県 740
岡山県 740 鳥取県 780 香川県 780 徳島県 800 島根県 820 広島県 820 愛媛県 850 高知県 880 山口県 880
福岡県 920 北海道 940 佐賀県 960 大分県 980 長崎県 1000 熊本県 1020 宮崎県 1060 鹿児島県 1100 沖縄県 1200
ソウル 1400 北京 1600 シンガポール 1800 バンコク 1900 シドニー 2100 ロンドン 2300 アムステルダム 2300 パリ 2400 ピサ 2500 ローマ 2500 サンフランシスコ 2600 ニューヨーク 2800 バルセロナ 2800 アテネ 2900 イスタンブール 3000 モスクワ 3000 アグラ 3100 ドバイ 3200 カイロ 3300 リオデジャネイロ 3600`.split('\n')){const v=l.split(' ');for(let i=0;i<v.length;i+=2)FARE[v[i]]=+v[i+1]}
for(const p of PLACES)p.fare=FARE[p.n];
// となりの県。クリアした県のとなりだけ、切符を買える。海外は日本を全部クリアしてから
const ADJ={};for(const l of `北海道 青森県
青森県 秋田県 岩手県
岩手県 秋田県 宮城県
秋田県 山形県 宮城県
宮城県 山形県 福島県
山形県 福島県 新潟県
福島県 茨城県 栃木県 群馬県 新潟県
茨城県 栃木県 埼玉県 千葉県
栃木県 群馬県 埼玉県
群馬県 埼玉県 新潟県 長野県
埼玉県 千葉県 東京都 山梨県 長野県
千葉県 東京都
東京都 神奈川県 山梨県
神奈川県 山梨県 静岡県
新潟県 長野県 富山県
富山県 石川県 長野県 岐阜県
石川県 福井県 岐阜県
福井県 岐阜県 滋賀県 京都府
山梨県 長野県 静岡県
長野県 岐阜県 静岡県 愛知県
岐阜県 愛知県 三重県 滋賀県
静岡県 愛知県
愛知県 三重県
三重県 滋賀県 京都府 奈良県 和歌山県
滋賀県 京都府
京都府 大阪府 兵庫県 奈良県
大阪府 兵庫県 奈良県 和歌山県
兵庫県 鳥取県 岡山県 徳島県
奈良県 和歌山県
鳥取県 島根県 岡山県 広島県
島根県 広島県 山口県
岡山県 広島県 香川県
広島県 山口県 愛媛県
山口県 福岡県
徳島県 香川県 愛媛県 高知県
香川県 愛媛県
愛媛県 高知県
福岡県 佐賀県 熊本県 大分県
佐賀県 長崎県
熊本県 大分県 宮崎県 鹿児島県
大分県 宮崎県
宮崎県 鹿児島県
鹿児島県 沖縄県`.split('\n')){const[a,...b]=l.split(' ');for(const q of b){(ADJ[a]??=[]).push(q);(ADJ[q]??=[]).push(a)}}
const TRIP=OLDTRIP.slice().sort((a,b)=>PLACES[a].fare-PLACES[b].fare);
TRIP.forEach((i,n)=>{const p=PLACES[i];p.no=n+1;p.dif=1+Math.floor(n*9/TRIP.length)});
const OLDWORLD='ソウル 北京 シンガポール シドニー ロンドン アムステルダム パリ ピサ ローマ サンフランシスコ ニューヨーク リオデジャネイロ バルセロナ アテネ イスタンブール モスクワ カイロ ドバイ アグラ バンコク'.split(' ').map(n=>PLACES.findIndex(p=>p.n===n)),WORLD=OLDWORLD.slice().sort((a,b)=>PLACES[a].fare-PLACES[b].fare);
WORLD.forEach((i,n)=>{const p=PLACES[i];p.wno=n+1;p.dif=8+Math.round(n*2/19)});
// 猫の数も目標の点もどこでも同じ。先へ進むほど猫が速く、敏感になる
const GOAL12=[350,650],GOAL11=[500,900],GOAL10={city:[200,400],town:[300,600],rural:[350,700],world:[400,800],worldx:[450,900],anc:[1e9,1e9]};// GOAL10 は前の版の目標点
// レア猫の出やすさ rk 0-5。東京は野良ばかり。遠いほど、田舎ほど多い
const RKN=['野良ばかり','ほとんどいない','まれに出る','少し出る','ときどき出る','やや多い'],RKF=[.6,.72,.82,.9,.98,1.06],RKG=[[150,280],[170,310],[200,360],[260,460],[300,540],[380,680]];
for(const p of PLACES){p.rk=!p.fare?0:p.arch?(p.area==='worldx'?5:4):Math.max(1,Math.min(4,Math.round(p.dif/2.6+(p.area==='rural'?1:p.area==='city'?-.4:0))));[p.bz,p.sv]=RKG[p.rk];p.sp=(.82+.034*p.dif)*({city:.94,rural:1.06}[p.area]||1);p.eye=.82+.036*p.dif;p.cats=28}
const ancW=k=>k.r>9?1:k.r>8?3:6,rareW=(p,r)=>p.anc?p.nat.reduce((a,k)=>a+(k.r===r?ancW(k):0),0):RARE[r].w*(RKF[p.rk??2])**(r-1),rareP=(p,r)=>{let s=0;for(let i=1;i<11;i++)s+=rareW(p,i);return rareW(p,r)/s*100};
// ---- 主人公の成長。レベルが1つ上がるごとに1ポイント。5人とも同じ経験値で、ふり分けは1人ずつ
const STMAX=10,STATS=[
 {off:1},
 {n:'つかまえる力',s:'網と罠の確率',v:l=>`+${l}`},
 {n:'しのび足',s:'猫に気づかれにくい',v:l=>`${l?'-':''}${l*4}%`},
 {n:'スタミナ',s:'続けて走れる時間',v:l=>`${(8+l*1.4).toFixed(1)}秒`},
 {n:'網の広さ',s:'網の丸の大きさ',v:l=>`+${l*3}%`},
 {n:'集中力',s:'バーがゆっくり動く',v:l=>`${l?'-':''}${Math.round((1-1/(1+l*.06))*100)}%`},
 {n:'育てる力',s:'とりいれる時、1つ多く実ることがある',v:l=>`${l*5}%`},
 {n:'加工する力',s:'作る時、1つ多くできることがある',v:l=>`${l*4}%`}];
const LVMAX=STATS.filter(s=>!s.off).length*STMAX+1,lvNeed=l=>120+30*(l-1),lvOf=x=>{let l=1;while(l<LVMAX&&x>=lvNeed(l)){x-=lvNeed(l);l++}return{l,x,need:l<LVMAX?lvNeed(l):0}},expOf=k=>RARE[k.r].pt+8;
// 点数のほかにもらえるコイン。点数の半分（500まで）と、初めてのメダルのごほうび（世界と古代は2倍）
const extraOf=n=>Math.min(500,Math.round(n/2)),PRIZE=[300,500,800],prizeOf=(p,a,b)=>PRIZE.slice(a,b).reduce((x,y)=>x+y,0)*(p.arch?2:1);
const MEDAL=['','銅メダル','銀メダル','金メダル'];
// 金 = 銀 + ご当地猫をつかまえたことがある
const medalFor=(p,score,dex)=>score>=p.sv?(dex[p.cat.i]?3:2):score>=p.bz?1:0;
// 追加の180種。野良60・季節と天気30・その場所だけの猫67・野生のネコ科23
{const H=c=>c&&'#'+c,add=o=>CATS.push({i:CATS.length,...o});
// 名前|レア度|柄|地色|濃い色|白い所|目|特徴
for(const l of `路地裏のキジトラ|1|tabby|7a6248|2e241a|a89478|a89a2a|
魚屋うらの茶トラ|1|tabby|e08a34|8a4418|ffeed8|7a9a2a|B
屋根の上のサバトラ|1|tabby|868e98|2e343e|d8dee4|b0c040|
こげ茶のトラ|1|tabby|5c4030|2a1a12|a08468|c0922a|
うす茶のトラ|1|tabby|e8c088|b88848|fff4e0|7aa04a|
ふるほん屋の三毛|1|calico|e8dcc4|5a3a24|fff8ea|a0862a|
えんがわの三毛|1|calico|fffdf8|1a1820|ffffff|c0a030|B
灰三毛|1|calico|f0f0ee|70767e|ffffff|7aa06a|
すす色の野良|1|solid|4a474c|302e34|56535a|a8b02a|
ねずみ色の野良|1|solid|969aa0|747a82|a8acb2|b09a30|
こげパン猫|1|curl|7a5236|58361e|946a4a|b8a03a|
きなこ猫|1|solid|d8b478|b89050|ecd4a4|8a9a3a|
はい色のサビ|1|tortie|5e6068|a89070|5e6068|b0a83a|
あか茶のサビ|1|tortie|6a3422|d88a4a|6a3422|a8a02a|
すみ色のハチワレ|1|tux|1c1b20|100f13|ffffff|7ab04a|
チョコのハチワレ|1|tux|5a3a28|3c2416|fdf4e8|b0a03a|
キジのハチワレ|1|tux|7c6a50|4a3c2a|fbf4e6|8aa03a|B
きなこのハチワレ|1|tux|dcb880|b88e54|fffaf0|7a9a4a|
牛がらの野良|1|cow|ffffff|0f0e12|ffffff|d0a82a|B
チョコぶち|1|cow|fbf2e6|6a4028|ffffff|9aa03a|
サビぶち|1|cow|f6ead8|a0482a|ffffff|b0983a|
あずき色ぶち|1|cow|fdf6f2|7c4a4a|ffffff|7aa06a|
長靴のキジトラ|1|socks|80684c|4a3826|f8f0e0|9aa02a|
長靴のグレー|1|socks|747a84|545a64|fdfcfa|c8a83a|
長靴のチョコ|1|socks|5c3a28|3c2418|fdf6ec|a0b03a|
しっぽ茶トラの白猫|1|van|fffdf8|e08838|ffffff|8ab04a|
しっぽ灰色の白猫|1|van|fbfbfb|7c848e|ffffff|d0a03a|
しっぽサビの白猫|1|van|fdf6ec|7a4430|ffffff|5a9ab0|B
こげ茶白|1|bi|5e4230|3e281a|fff8ee|a8a83a|
黒白の親分|1|bi|2a282e|18161c|fffefc|d8a82a|X
うずまきの茶トラ|1|classic|e09448|9a5220|fbe8cc|8a9a2a|
うずまきのキジ|1|classic|84705a|32261c|c8b294|a8b04a|
しま足の野良|1|tiger|a48a6a|44321f|e8dcc4|a89a2a|
灰しまの野良|1|tiger|a2a6ac|3a3e48|eceef0|7aa84a|
港の茶白|2|bi|f0a050|c06c24|ffffff|4a9ab0|B
港のサビ猫|2|tortie|4a3430|e09850|4a3430|5a9ab8|L
神社の白猫|2|solid|fffefa|e6e0d4|ffffff|d8a02a|LF
お寺の黒猫|2|solid|1e1b24|121016|2a2630|4aa87a|L
市場のデブ猫|2|tabby|c8904c|7a4a1c|f6e2c0|9a9a2a|X
銭湯の番猫|2|cow|fffaf0|c87840|ffffff|6a9ab0|X
駅前の三毛|2|calico|fff6e4|8a3a20|ffffff|6aa04a|X
公園のボス猫|2|tabby|6e6458|221c18|b8ac98|e0a82a|X
商店街の看板猫|2|tux|d08038|9a5418|fffdf6|4a9a8a|X
工事現場のトラ猫|2|tiger|e8a840|2c2418|fdf0cc|6a8a2a|
長毛のキジ白|2|bi|8a7458|52402c|fffaf0|8aaa3a|L
長毛のサバトラ|2|classic|a8b0b8|484e58|f2f4f6|a0b84a|L
長毛のサビ|2|tortie|32242a|c87c48|32242a|c0a02a|L
長毛のうし猫|2|cow|fffefb|1a191f|ffffff|9ab84a|L
長毛のくつした|2|socks|484450|2c2a34|fffdfa|d0a02a|L
長毛のしっぽ茶|2|van|fffaf2|d07830|ffffff|4a90c0|L
折れ耳の茶トラ|2|tabby|e49c50|a85e22|fff0d8|8a8a2a|F
折れ耳の黒猫|2|solid|2c2a32|1a181e|34323a|e8b83a|F
折れ耳の三毛|3|calico|fff8ec|34303a|ffffff|a88a2a|F
反り耳の白黒|3|cow|fffdfa|26242c|ffffff|5a9ab0|C
短足の黒猫|3|solid|26232c|16141a|2e2b34|e0c03a|S
短足の三毛|3|calico|fbf4e6|40342e|ffffff|7aa03a|S
短足のキジトラ|3|tabby|8c785e|3c2e22|d8c6a8|c0a03a|S
短足のハチワレ|3|tux|3c4048|262a32|ffffff|e0a83a|S
左右ちがう目のハチワレ|3|tux|2a2830|181620|ffffff|3a90e0|O
左右ちがう目の三毛|4|calico|fffaf0|302a34|ffffff|3a90e0|O`.split('\n')){const[n,r,pat,b,d,w,e,o]=l.split('|');add({n,r:+r,pat,b:H(b),d:H(d),w:H(w),e:H(e),o})}
// 季節・時間・天気の猫。条件 s0春 s1夏 s2秋 s3冬 t0朝 t2夕方 t3夜 r雨
const CN={s0:'春だけ',s1:'夏だけ',s2:'秋だけ',s3:'冬だけ',t0:'朝だけ',t2:'夕方だけ',t3:'夜だけ',r:'雨の日だけ'};
for(const l of `桜猫|5|s0|solid|fbd4dc|f0a8b8|fff6f8|7a9a5a||flower|f48aa8|fff0f4
つくし猫|3|s0|tabby|d8b890|9a7048|f6ead0|7a9a3a||leaf|8ab05a
よもぎ猫|4|s0|solid|a8bc84|84985c|dce8c4|c08a3a||leaf|5c8a44
ひなまつり猫|6|s0|solid|fff4f0|f0c8c0|ffffff|5a4a4a|L|kanzashi|f08098
若葉猫|5|s0|spot|c4d88c|7aa04a|f0f6d8|5a8a3a||leaf|6ab04a
ひまわり猫|5|s1|tabby|f4c23c|a86a1c|fff4cc|6a5020||flower|f8b81c|5a3a1c
かき氷猫|5|s1|solid|d8f0fa|a8d8ee|ffffff|e05a6a|L|ball|ffffff|5ac0ec
花火猫|7|s1|tortie|1e2450|f0704a|3a4480|ffd23f||flower|ff5a5a|ffd84a
ラムネ猫|4|s1|point|e4f6f4|5ab4c0|ffffff|2a8ab0||ribbon|3aa0c8
風鈴猫|6|s1|van|f8fcff|5a90d8|ffffff|3a7ad0||bell|5ab0e0
いちょう猫|4|s2|solid|f2cc50|d0a02c|fff2c0|7a7a2a||leaf|e8b820
お月見猫|6|s2|solid|fdf4d0|ecd890|ffffff|c0983a||onigiri|fffef4
かぼちゃ猫|5|s2|tiger|f08a2c|5a2c18|ffe0b0|4a9a4a||ball|e87820|b85410
くり猫|4|s2|bi|7a4426|542a14|f4d8a8|c0982a||ball|6a3a1e|d8b080
やきいも猫|4|s2|solid|9a4a5a|783444|f8dc88|e0b03a||long|7c3448
雪だるま猫|5|s3|solid|ffffff|dfe8f2|ffffff|2a3a4a|X|scarf|e04038
みかん箱の猫|4|s3|bi|f4983a|d07018|fff6e8|7a9a3a|S|fruit|f28a1c
こたつ猫|3|s3|classic|c8784a|8a4224|f8e0c4|8a9a3a|LX|scarf|c03a4a
オーロラ猫|8|s3|clouded|a8d8d0|5a5ab0|f0fcfa|7af0c0|L||
毛糸猫|4|s3|curl|e88a98|c06478|fce0e4|7a8ab0|L|ushanka|d85a6a|fff0f0
朝焼け猫|4|t0|bi|f8a888|e07a68|fff4e4|6a8ad0||
牛乳配達猫|3|t0|cow|ffffff|8a5a3c|ffffff|5a9ab0||hachi|4a90d0
夕焼け猫|5|t2|classic|e8703c|7a2a48|ffd8a0|ffd04a||
かげぼうし猫|5|t2|solid|4a3048|2e1c30|5e4260|ffa03a|E|
星空猫|7|t3|spot|232a5a|e8dca0|3c4684|ffe27a||
月夜の猫|6|t3|van|c8d0ea|f0dc8c|f0f4ff|ffe070|L|
ふくろう猫|5|t3|tabby|7a644c|3a2a1e|d8c4a0|ff9a1a|FX|
ランタン猫|4|t3|tiger|c84a2a|3a1410|ffce7a|ffd84a||bell|f0b03a
てるてる猫|4|r|solid|fbfbfd|dcdfe8|ffffff|3a4a6a||hood|ffffff
かえる猫|5|r|solid|8cc860|5c9a3c|e4f4c0|2a3a1a|S|leaf|4a9a4a`.split('\n')){const[n,r,q,pat,b,d,w,e,o,acc,c1,c2]=l.split('|'),v=+q[1];add({n,r:+r,pat,b:H(b),d:H(d),w:H(w),e:H(e),o,acc:acc||undefined,c1:H(c1),c2:H(c2),cond:[CN[q],q==='r'?w=>w.rain:q[0]==='s'?w=>w.season===v:w=>w.tod===v]})}
// 2ひきめのご当地猫。その場所でときどき会える
for(const l of `北海道|ラベンダー猫|solid|c0a8dc|9a80c0|ece0f6|5a8a6a||flower|9a6ad0
青森県|ねぶた猫|tiger|e84a3a|2a2050|fff0c8|ffd23f|L|carnival|f0b030
岩手県|座敷わらし猫|solid|2c2024|1c1216|3a2c30|c84a3a||kanzashi|d83a4a
宮城県|ずんだ猫|solid|b4d47c|8cb050|eef6d4|6a7a2a||ball|9cc85a
秋田県|きりたんぽ猫|classic|e4c498|a07038|fbf0dc|8a7a3a||long|e0b880
山形県|こけし猫|mitt|f4e0c0|c84038|fffaf0|3a2a24||kanzashi|c83830
福島県|桃色の猫|solid|f8b8b4|e89490|fff0ec|7aa05a||fruit|f48a8a
茨城県|ネモフィラ猫|van|f4f8ff|6a9ae8|ffffff|4a80d8||flower|6aa0f0
栃木県|ぎょうざ猫|solid|f8ecd0|e0c898|ffffff|a0803a||shachi|ecd09c
群馬県|温泉まんじゅう猫|solid|8a5a40|6a4028|b08868|d0a83a||towel|fbfbf8
埼玉県|深谷ねぎ猫|point|f4f8ec|6aa04a|ffffff|5a8a3a||long|8cc06a
千葉県|菜の花猫|solid|f4dc5c|d4b430|fff8d0|5a8a3a||flower|f8d020
東京都|人力車猫|bi|8a3a32|64241e|fff6e8|c0a83a||kasa|2a2a34
神奈川県|中華まん猫|solid|fbf4ec|e8d8c8|ffffff|d05a4a|X|onigiri|fffaf2
新潟県|錦鯉猫|calico|ffffff|e0402a|ffffff|2a2a3a||fish|e84a2a
富山県|薬売り猫|tabby|b89068|5a4028|f0e0c4|7a9a4a||kasa|4a5a7a
石川県|加賀友禅猫|calico|f6eee8|7a4a9a|ffffff|5a9a7a||kanzashi|a05ac0
福井県|めがね猫|tux|6a7a90|48586e|fbfaf6|c8983a||shades|a83a3a
山梨県|ほうとう猫|solid|e8c078|c89848|faeac8|8a8a3a||bowl|3a2a24
長野県|おやき猫|spot|ecd4a0|a87840|fff8e0|7a9a3a||cake|d8ac68
岐阜県|鵜飼い猫|tux|2c3440|1a2028|f8f4e8|e0b03a||kasa|c8a85c
静岡県|富士山猫|van|5a80b8|3c5e94|ffffff|e0c04a||onigiri|f8fcff
愛知県|みそかつ猫|classic|a85c34|6a3018|f0c898|c8a03a||bowl|c8382a
三重県|忍者猫|solid|343848|22242e|444a5c|e0d04a||hood|2c3040
滋賀県|琵琶湖の猫|point|dce8ec|4a7a94|ffffff|3a90c0||fish|6a9ab0
京都府|八ツ橋猫|bi|ecd0a4|c09060|fffaf0|5a8a5a||leaf|7aa85a
大阪府|串かつ猫|spot|e0a050|a05c20|fff0d0|6a7a2a||hachi|f0c83a|d8382a
兵庫県|応援団の猫|tiger|f4d03c|1a1a1e|fffbe8|3a8a5a||hachi|fbd82a|1a1a1e
奈良県|大仏猫|solid|7a8a6c|5a6a50|a0ae8e|e0c86a|X|pearl|5a6a50
和歌山県|梅林の猫|van|fff4f2|c8485a|ffffff|6a8a4a||flower|f0708a
鳥取県|松葉がに猫|mitt|ec7a4c|b8401e|ffe8d0|3a3a3a||kabuto|e0502a|f8c8a0
島根県|勾玉猫|solid|7cc4a0|509a78|cdeedd|e0b84a||pearl|3aa07a
岡山県|デニム猫|mitt|4a6aa4|2c4880|e8eef8|d8a03a||beret|3a5a94
広島県|レモン猫|solid|f8ec84|e0cc48|fffde4|6a9a3a||fruit|f8e03a
山口県|夏みかん猫|bi|fbd070|e8a838|fffcf0|5a9a4a||fruit|f8b42a
徳島県|すだち猫|solid|8cc070|5c9444|def0cc|b8a02a||fruit|5aa03a
香川県|オリーブ猫|solid|9aa060|747a40|d8dcb0|c8b03a||laurel|6a8a3a
愛媛県|坊っちゃん猫|tux|3a3444|26222e|fff8ec|a8783a||hachi|2a2a34|e0b83a
高知県|土佐の海猫|classic|5a8ab0|2c5074|e4f0f6|e0c84a||fish|e05a4a
福岡県|博多人形猫|mitt|fdf2ea|c85a5a|ffffff|3a3a44||kanzashi|3a8ab8
佐賀県|バルーン猫|calico|fdf4d4|e85a4a|ffffff|3a9ad0||ball|e8583a|f8d84a
長崎県|ステンドグラス猫|tortie|3a4a94|e8a83a|5a4aa4|4ad0a0||pearl|d84a6a
熊本県|からし蓮根猫|spot|f4d858|9a6a1c|fff8d8|7a6a2a||disc|f8f0d8|9a6a1c
大分県|かぼす猫|spot|a8c85c|6a9034|eef4cc|8a6a2a||fruit|6aa03a
宮崎県|モアイの猫|solid|8c8a88|6a6866|b0aeac|5a8a9a|X|leaf|5a9a4a
鹿児島県|黒豚猫|solid|3a3238|241e24|4a4048|d89a8a|XB|cherry|b05a9a
沖縄県|ハイビスカス猫|van|fff4e8|e84a5a|ffffff|3a9a8a||flower|f03a5a|f8d84a
パリ|クロワッサン猫|tiger|e8a858|a8641c|fff0d0|5a8a9a||cake|e0a04c
ロンドン|近衛兵猫|mitt|c83034|1c1a20|fff8f0|3a3a40||ushanka|1a181c|2c2a30
ニューヨーク|タクシー猫|cow|f8c81c|1a1a1e|fff8d8|4a4a4a||hachi|f8c81c|1a1a1e
サンフランシスコ|ケーブルカー猫|bi|8a3428|5a1c14|f8e4b8|5a9a8a||scarf|d8a43a
ローマ|ジェラート猫|calico|fde8ec|7ac4a4|fffaf4|8a5a3a||cake|f8a8b8
ピサ|かたむき猫|solid|f0eee8|d0ccc0|ffffff|6a8a5a|F|tophat|e8e4d8|b8a888
バルセロナ|モザイク猫|tortie|3a94b8|f0a83a|68b8d0|e84a5a||ball|f0c43a|3a94b8
アムステルダム|風車の猫|point|f4f0e8|3a5a9a|ffffff|4a80c0||ribbon|e8743a
アテネ|オリーブの丘の猫|bi|a8a87c|7c7c50|fffef8|3a80c8||leaf|7a9a4a
イスタンブール|じゅうたん猫|spot|b83a3a|f0c86a|f4d8a0|3aa0a8|L|fez|2a5a8a
モスクワ|マトリョーシカ猫|calico|f8d84a|d83a3a|fff4d8|3a8a4a||scarf|e03a4a
カイロ|ミイラ猫|solid|ece4cc|ccc09c|fffaea|3ac0b0|E|towel|f8f4e4
ドバイ|金ぴかの猫|spot|f0d078|c89828|fff6d0|3a9a9a||pearl|f0c83a
アグラ|チャイ猫|solid|c08858|986438|e8c8a0|4a8a4a||flower|f09a2a|e84a3a
バンコク|マンゴスチン猫|mitt|6a3a5a|48243e|fff4f0|7ab04a||leaf|6aa04a
シンガポール|らん花の猫|point|fbe8f4|b84a9a|ffffff|4a9a7a||flower|d05ab0
北京|赤い門の猫|solid|c03a2c|982418|f0d088|e8b83a|L|turban|e0b03a|c03a2c
ソウル|ビビンバ猫|calico|fbe8c0|d84a2a|fff8e8|5a8a3a||bowl|3a3a3e
シドニー|サーファー猫|tabby|ecc470|c08a34|fff8e4|3aa0c8||shades|2a8ac0
リオデジャネイロ|サンバ猫|spot|3aa868|f8d83a|e8f8c8|3a5ac0||carnival|3a90e0`.split('\n')){const[p,n,pat,b,d,w,e,o,acc,c1,c2]=l.split('|'),P=PLACES.find(q=>q.n===p);add({n,r:P.arch?7:6,pat,b:H(b),d:H(d),w:H(w),e:H(e),o,acc,c1:H(c1),c2:H(c2),loc:p,two:1,cond:[p+'だけ',()=>false]});P.cat2=CATS[CATS.length-1]}
// 野生のネコ科の仲間。最後の数は大きさ
for(const l of `サビイロネコ|7|spot|a88468|6a3e28|f4e4d0|b89a3a||.8|
リビアヤマネコ|7|tabby|c8a878|7a5a3a|f4e6cc|a8b04a|E|1.04|
ヨーロッパヤマネコ|7|tabby|8c8070|2e2822|dcd0bc|9ab04a|LX|1.08|
ハイイロネコ|8|tabby|b4a890|7c6c54|f4ecdc|c8b84a|L|1.05|
ジャングルキャット|7|solid|b09468|6a5030|ecdcbc|c8b03a|EQ|1.18|
ベンガルヤマネコ|7|spot|d8a45c|3a2414|fff4e0|c0983a|R|1|
マレーヤマネコ|8|solid|6e4a3c|4a2e24|e8d8c8|b0903a|R|.94|
ジョフロイネコ|8|cheetah|a89880|1e1a18|f0e6d4|c0a03a|R|1|
コドコド|8|spot|8a6444|2c1c12|e4ccaa|b0a03a|R|.86|
パンパスキャット|8|tiger|b8a07c|6a4a30|f0e4cc|c8a03a|L|1.04|
カナダオオヤマネコ|8|solid|b4aca4|6a6058|f8f4ee|d8b84a|LBQ|1.3|
ジャガランディ|9|solid|8a4a34|3a2a22|785c4c|b88a3a|R|1.12|
マーブルキャット|9|clouded|a07850|2c1c14|ecd4b0|b8903a|LR|1.04|
アジアゴールデンキャット|9|solid|c87434|8a4418|f8dcb4|a8a03a|R|1.25|
アフリカゴールデンキャット|9|spot|b07a54|6a4028|f0dcc4|a89a4a|R|1.28|
アンデスネコ|10|tiger|a8a8ac|6a5a52|f4f2ee|c0a84a|LR|1.08|
ボルネオヤマネコ|10|solid|9a4a28|6a2c14|f0ccac|a89a3a|R|1.06|
イベリアオオヤマネコ|9|cheetah|c09468|2a1e16|fbf0dc|b8a84a|LBQ|1.34|
スンダウンピョウ|10|clouded|8a7a68|1e1814|dccfb8|b09a4a|R|1.36|
クロヒョウ|10|leopard|2a262c|100e12|343038|c8d84a|R|1.55|
キングチーター|10|jaguar|ecc88c|20160e|fff8e8|c8903a|RT|1.52|
ホワイトタイガー|10|bigtiger|f4f2ee|2a2628|ffffff|6ab8e8|R|1.8|
ホワイトライオン|10|solid|f6ecd8|dccaa4|ffffff|5aa8d8|R|1.8|lion`.split('\n')){const[n,r,pat,b,d,w,e,o,z,acc]=l.split('|');add({n,r:+r,pat,b:H(b),d:H(d),w:H(w),e:H(e),o,acc:acc||undefined,c1:'#efe0c0',c2:'#fbf4e4',z:+z,wild:true})}}
{const H=c=>c&&'#'+c,add=o=>CATS.push({i:CATS.length,...o});for(const l of `オンシラ|8|spot|d0a468|3a2414|fbf0d8|b8923a|R|.88
ミナミオンシラ|8|leopard|c49258|2a1a10|f6e6cc|a8983a|R|.92
スンダベンガルヤマネコ|8|spot|b8824c|2a1a10|f4e2c4|c0a03a|R|.96`.split('\n')){const[n,r,pat,b,d,w,e,o,z]=l.split('|');add({n,r:+r,pat,b:H(b),d:H(d),w:H(w),e:H(e),o,z:+z,wild:true})}}
// その土地で出会いやすい、野生のネコ科
for(const l of `長崎県|ツシマヤマネコ
沖縄県|イリオモテヤマネコ
北海道|オオヤマネコ
ソウル|ベンガルヤマネコ,トラ
北京|マヌルネコ,ハイイロネコ,ユキヒョウ
シンガポール|スンダベンガルヤマネコ,マレーヤマネコ,マーブルキャット,スンダウンピョウ,ボルネオヤマネコ
バンコク|アジアゴールデンキャット,スナドリネコ,ウンピョウ
アグラ|サビイロネコ,ジャングルキャット,トラ,ホワイトタイガー
ドバイ|スナネコ,カラカル,ヒョウ
カイロ|リビアヤマネコ,ジャングルキャット,サーバル
イスタンブール|リビアヤマネコ,カラカル
アテネ|ヨーロッパヤマネコ
ローマ|ヨーロッパヤマネコ
ピサ|ヨーロッパヤマネコ
パリ|オオヤマネコ,ヨーロッパヤマネコ
ロンドン|ヨーロッパヤマネコ,クロヒョウ
アムステルダム|ヨーロッパヤマネコ
バルセロナ|イベリアオオヤマネコ
モスクワ|オオヤマネコ,マヌルネコ,ユキヒョウ
サンフランシスコ|ボブキャット,ピューマ
ニューヨーク|ボブキャット,カナダオオヤマネコ,ピューマ
リオデジャネイロ|オンシラ,ミナミオンシラ,オセロット,マーゲイ,ジャガランディ,パンパスキャット,ジャガー`.split('\n')){const[p,k]=l.split('|');PLACES.find(q=>q.n===p).nat=k.split(',').map(n=>CATS.find(c=>c.n===n))}

// ---- 猫の体質。網との相性が決まる
const KINDS={norm:'ふつう',big:'大きい',strong:'力もち',wary:'警戒心',fast:'すばやい',rare:'めずらしい',odd:'ふしぎ'},KINDL={norm:'ふつうの猫',big:'体の大きな猫',strong:'力の強い猫',wary:'警戒心の強い猫',fast:'すばやい猫',rare:'めずらしい猫',odd:'ふしぎな猫',all:'どの猫にも'};
const kindOf=k=>k.kd??=k.gold?'rare':k.loc||k.cond?'odd':k.wild?(k.z>1.3||k.i%2?'strong':'fast'):k.z>=1.12?'big':k.r>5?'rare':k.r<2||k.r<3&&k.i%3?'norm':['wary','fast','strong','norm','wary'][k.i%5];
// 相性: 合う網は1.4倍（普通のあみは1.5倍）、合わない専用の網は少し下がる
// 黄金網は、体質にかかわらず★9と★10にも強い
// 強化網と高級網は、相性も普通のあみと同じ。透明網は、そのうえで合う猫に1.4倍
const fit=(g,k)=>{const o=NETS[g];if(g&&o.up)return o.kd!=='norm'&&(o.kd===kindOf(k)||o.kd2===kindOf(k))?1.4:fit(0,k);return o.kd==='all'||o.kd==='rare'&&k.r>8?1.4:o.kd===kindOf(k)||o.kd2===kindOf(k)?(g?1.4:1.5):g?.85:1},netFor=k=>NETS.findIndex(o=>k.r>8?o.kd==='rare':o.kd===kindOf(k)||o.kd2===kindOf(k)),netKd=o=>o.kd==='all'?'どの猫にも強い':(o.kt||KINDL[o.kd])+'に強い';
// ---- 育てる物。t は遊ぶ回数、y は実る数、tank/g は必要な いけす/畑 のレベル
const CROPS={
 fry:{n:'稚魚',o:'魚',tank:1,t:2,y:2,c:'#7fb2cc'},
 bon:{n:'カツオの稚魚',o:'カツオ',tank:1,t:3,y:2,c:'#3f5f9a'},
 tuna:{n:'マグロの稚魚',o:'マグロ',tank:2,t:4,y:2,c:'#c2453f'},
 iron:{n:'鉄のタネ',o:'鉄',t:3,y:2,g:1,c:'#7d8894'},
 silk:{n:'絹のタネ',o:'絹糸',t:4,y:1,g:1,c:'#e9dcc4'},
 heavy:{n:'重力のタネ',o:'重力石',t:4,y:1,g:2,c:'#7d4fc4'},
 gold:{n:'金のタネ',o:'金鉱石',t:5,y:1,g:2,c:'#e0a010'},
 rain:{n:'虹のタネ',o:'虹の糸',t:6,y:1,g:3,c:'#e0559a'},
 gfry:{n:'幻の稚魚',o:'幻の魚',tank:3,t:6,y:1,c:'#f0b020'},
 dia:{n:'ダイヤのタネ',o:'ダイヤモンド',t:7,y:1,g:3,c:'#4cc4ec'},
 star:{n:'星のタネ',o:'星のかけら',t:8,y:1,g:4,c:'#18b89a'}},CK=Object.keys(CROPS);
const BEDS=[1,1,2,2,3,4],bedN=l=>BEDS.filter(x=>x<=l).length;
// ---- 畑といけすと作業台のグレードアップ。[値段, できるようになること]。いけすの品の tank と、作る物の w が必要な段
const GRADE={bed:{n:'畑',l:[[0,'2面'],[500,'畑が4面になり、重力と金のタネを植えられる'],[1500,'畑が5面になり、虹とダイヤのタネを植えられる'],[4000,'畑が6面になり、星のタネを植えられる']]},
 tank:{n:'いけす',l:[[0,'1面'],[500,'いけすが2面になり、マグロを放せる'],[1500,'幻の稚魚を放せる'],[4000,'いけすが3面になる']]},
 work:{n:'作業台',l:[[0,''],[600,'強化網、高級網、高級ネコ缶が作れる'],[1800,'透明網が作れる'],[4000,'黄金網と幻のネコ缶が作れる'],[8000,'神秘の網が作れる']]},
 house:{n:'わが家',l:[[0,''],[600,'家が広くなり、屋根に猫の耳がつく。15匹分広い',10],[3000,'大きな2階建てになる。あわせて40匹分',50],[8000,'金のかざりの「猫の館」になる。あわせて80匹分',120],[20000,'3階建ての「猫御殿」になる。あわせて140匹分',200]]}},HCAP=[0,15,40,80,140],HNAME=['小さな家','猫耳の家','2階建ての家','猫の館','猫御殿'],TANKS=[1,2,4],tankN=l=>TANKS.filter(x=>x<=l).length,gradeOf=(s,k)=>Math.max(1,Math.min(GRADE[k].l.length,s.lvs?.[k]||1));
// ---- 加工。o は品、net は網の番号、w は必要な作業台のレベル
const RECIPES=[
 {o:'bait',n:2,m:{fry:1},w:1},{o:'katsuo',n:2,m:{bon:1},w:1},{o:'food',n:1,m:{bon:1,fry:1},w:1},{o:'can',n:1,m:{tuna:1,bon:1},w:2},{o:'gcan',n:1,m:{gfry:1,tuna:1},w:4},
 {net:1,m:{iron:3},w:2},{net:2,m:{iron:3,silk:1},w:2},{net:3,m:{silk:3},w:3},{net:5,m:{gold:3,heavy:2},w:4},{net:8,m:{star:2,dia:1,rain:1},w:5}];
// ---- 猫が持っている物。体質と珍しさで変わる
const HOLD={norm:['fry','bon','tuna','fry','iron'],big:['iron','iron','tuna'],strong:['iron','heavy'],wary:['silk','silk','tuna'],fast:['heavy','silk','bon'],rare:['gold','gold','gfry'],odd:['rain','silk']};
const lootOf=(k,R=Math.random)=>{const x=R();if(k.gold)return x<.5?'star':'dia';if(R()>.25+.03*k.r)return'';const y=R();if(k.r>8&&y<.5)return'star';if(k.r>6&&y<.5)return'dia';if(k.r>3&&y<.3)return'gfry';const l=HOLD[kindOf(k)];return l[Math.floor(R()*l.length)]};
// ---- 神秘の星。1回あそぶと 1% で切符が出る。切符1枚で1回だけ行ける。激レアの猫しかいない
TODS.push({n:'星空',top:'#1c1250',low:'#b877d8',sun:'#ffe4ff',si:1.5,hs:'#c0b0ff',hg:'#8a68a8',hi:.95,dir:[-300,380,250],ex:1.05});
const STARP=.01,STAR={n:'神秘の星',star:1,lm:'starc',ln:'星の結晶',shops:['星','月','空','光'],bg:'star',style:'star',g:'夜空のむこう',area:'star',A:AREAS.world,rk:5,dif:10,fare:2000,bz:0,sv:Infinity,sp:.92,eye:.72,luck:2.6,cats:34,cat:null};

// ---- 猫の見た目の個性。目つき・口元・頭の形・体つき・しっぽ・模様。種類ごとにいつも同じ
const EYEN={maru:'まんまる',neko:'猫目',tsuri:'つり目',sharp:'するどい',nemu:'ねむそう',tare:'たれ目',pico:'つぶら',king:'王者の目'};
// 名前|目|口|頭|体つき|鼻
const LOOKS=Object.fromEntries(`ペルシャ|maru|he|f|1.12|r
ヒマラヤン|maru|he|f|1.1|b
チンチラ|maru|w|f|1.08|r
エキゾチックショートヘア|nemu|he|f|1.14|r
ミヌエット|maru|w|f|1.05|p
ブリティッシュショートヘア|maru|grin|f|1.16|b
ブリティッシュロングヘア|maru|w|f|1.12|b
シャルトリュー|nemu|grin|f|1.16|b
スコティッシュフォールド|maru|w|f|1.08|p
スコティッシュストレート|pico|w|f|1.06|p
フォールデックス|maru|he|f|1.1|p
シャム|tsuri|flat|w|.88|b
タイ|tsuri|w|w|.94|b
オリエンタル|tsuri|flat|w|.84|b
バリニーズ|tsuri|w|w|.9|b
トンキニーズ|tare|w|w|.94|b
バーミーズ|maru|grin|0|1.06|b
ロシアンブルー|neko|grin|w|.92|b
コラット|maru|w|w|.96|b
アビシニアン|neko|w|w|.9|r
ソマリ|neko|w|w|.94|r
エジプシャンマウ|tsuri|he|w|.92|r
アラビアンマウ|tsuri|flat|w|.94|b
ベンガル|sharp|fang|w|1|r
スノーベンガル|sharp|flat|w|1|p
サバンナ|sharp|flat|w|.9|b
トイガー|sharp|fang|b|1.02|r
ホワイトトイガー|sharp|fang|b|1.04|p
チャウシー|sharp|flat|w|.96|b
セレンゲティ|neko|flat|w|.9|r
オシキャット|neko|w|0|1|r
メインクーン|sharp|w|b|1.06|r
ノルウェージャンフォレスト|tsuri|w|b|1.06|p
サイベリアン|neko|grin|b|1.1|r
ラグドール|tare|w|0|1.1|b
ラガマフィン|tare|w|f|1.14|p
バーマン|maru|w|0|1.06|b
ボンベイ|neko|flat|0|1.02|b
マンチカン|maru|grin|0|1.08|p
シンガプーラ|maru|w|w|.9|r
スフィンクス|tsuri|he|w|.94|p
ピーターボールド|tsuri|flat|w|.86|p
バンビーノ|maru|he|w|.98|p
ドンスコイ|neko|he|w|1|p
ライコイ|sharp|fang|w|.9|b
デボンレックス|maru|grin|w|.88|p
コーニッシュレックス|tsuri|w|w|.82|p
ピクシーボブ|sharp|flat|b|1.12|r
ターキッシュアンゴラ|neko|w|w|.92|p
ターキッシュバン|neko|w|0|1.04|p
カオマニー|neko|w|0|.98|p
マンクス|pico|w|0|1.14|r
黒猫|neko|w|0|.98|b
白猫|pico|w|0|1|p
三毛猫|maru|w|0|1|p
サビ猫|tsuri|flat|0|1|r
茶トラ|tare|grin|0|1.12|p
キジトラ|neko|w|0|1|r
サバトラ|tsuri|w|0|1|r
ハチワレ|maru|pero|0|1.02|p
グレー猫|nemu|w|0|1.06|b
オスの三毛猫|sharp|grin|0|1.1|p
ゴールデン猫|king|grin|0|1.05|b
ボブキャット|sharp|fang|b|1.02|r
マヌルネコ|king|he|f|1.26|r
スナネコ|maru|w|f|1|b
スナドリネコ|sharp|he|b|1.12|r
クロアシネコ|maru|w|0|.96|b
サーバル|tsuri|flat|w|.86|b
カラカル|sharp|flat|w|.96|b
オセロット|neko|w|b|1|p
マーゲイ|maru|w|0|.94|p
オオヤマネコ|sharp|flat|b|1.08|r
カナダオオヤマネコ|king|he|b|1.14|r
イベリアオオヤマネコ|sharp|fang|b|1|b
ツシマヤマネコ|neko|w|0|1.06|r
イリオモテヤマネコ|nemu|he|0|1.08|r
チーター|king|flat|w|.82|b
キングチーター|king|fang|w|.84|b
ヒョウ|king|flat|b|.98|r
クロヒョウ|sharp|fang|b|.98|b
ピューマ|king|w|b|.98|p
ジャガー|king|fang|b|1.16|b
ユキヒョウ|neko|w|b|1.08|p
ウンピョウ|tsuri|fang|b|.98|p
スンダウンピョウ|sharp|fang|b|.98|b
トラ|king|he|b|1.1|r
ホワイトタイガー|king|flat|b|1.1|p
ライオン|king|he|b|1.08|b
ホワイトライオン|nemu|w|b|1.08|p
サビイロネコ|maru|w|0|.92|r
リビアヤマネコ|tsuri|w|w|.94|r
ヨーロッパヤマネコ|sharp|he|0|1.14|r
ハイイロネコ|neko|flat|0|1.04|p
ジャングルキャット|sharp|flat|w|.96|r
ベンガルヤマネコ|maru|w|0|.98|b
マレーヤマネコ|pico|w|w|.92|p
ジョフロイネコ|neko|w|0|.98|p
コドコド|pico|w|0|1.04|p
パンパスキャット|nemu|flat|0|1.08|p
ジャガランディ|pico|flat|w|.86|b
マーブルキャット|maru|he|0|1|b
アジアゴールデンキャット|king|flat|b|1.04|r
アフリカゴールデンキャット|nemu|he|b|1.08|b
アンデスネコ|neko|w|0|1.06|b
ボルネオヤマネコ|tsuri|flat|0|.96|r
オンシラ|maru|w|w|.88|p
ミナミオンシラ|neko|w|w|.9|p
スンダベンガルヤマネコ|tsuri|w|0|.94|b`.split('\n').map(l=>{const[n,...a]=l.split('|');return[n,a]}));
const lookOf=k=>{if(k._l)return k._l;const f=LOOKS[k.n]||LOOKS['*'+k.pat+k.old],h=n=>{let x=Math.imul((k.i??0)*31+n*977+7,2654435761)>>>0;x^=x>>>15;x=Math.imul(x,2246822519)>>>0;return(x>>>8)%1000/1000},pk=(n,l)=>{let t=0;for(const e of l)t+=e[1];let v=h(n)*t;for(const e of l)if((v-=e[1])<0)return e[0];return l[0][0]},W=k.wild,o=k.o||'',big=W&&k.z>1.3,solid=['solid','point','mitt','curl'].includes(k.pat);
 const q={eye:f?.[0]||pk(1,big?[['king',5],['sharp',3],['neko',1]]:[['maru',24],['neko',18],['tsuri',15],['sharp',11],['nemu',11],['tare',11],['pico',12]]),mouth:f?.[1]||pk(2,big?[['flat',3],['he',3],['fang',3]]:[['w',36],['grin',15],['he',13],['flat',10],['fang',14],['pero',10]]),head:f?.[2]||pk(3,big?[['b',1]]:o.includes('E')||o.includes('H')?[['w',1]]:o.includes('X')?[['b',2],['f',2],['0',1]]:[['0',6],['f',3],['w',2]]),fat:+(f?.[3]||pk(4,[['1',5],['1.16',3],['.9',2],['1.26',1]])),nose:f?.[4]||(dark2(k.b)||k.pat==='point'?'b':pk(5,[['p',6],['r',3],['t',2],['b',1]])),tail:W?'n':pk(6,[['n',10],['K',3],['C',3],['U',3]]),sd:h(7)<.5?-1:1};
 q.fat=1+(q.fat-1)*1.45;q.leg=o.includes('S')?1:q.fat>1.15?.86:q.fat<.92?1.14:1;q.hd=W?(big?.96:1):q.fat>1.3?.95:q.fat<.92?.95:pk(14,[[1,4],[1.07,2],[.95,2]]);
 q.ex=q.eye==='pico'?4:q.head==='w'?3.5:q.head==='f'?4:q.eye==='king'?3.55:3.75;q.nz=big?1.45:q.head==='b'?1.2:q.head==='f'?.9:1;q.cheek=W?q.eye==='maru'?1:0:pk(8,[[0,2],[1,5],[2,2]]);q.soft=q.eye==='maru'||q.eye==='pico';q.lash=!W&&h(9)<.3;q.mole=!W&&h(10)<.07;q.freck=!W&&h(11)<.1;
 q.brow=W?big?1:0:solid&&h(12)<.22?2:q.eye==='sharp'&&h(12)<.6?1:h(12)>.93?3:0;
 q.mark=W?big||k.old?'snout':'':solid||k.pat==='van'||k.pat==='bi'||k.pat==='cow'?pk(13,[['',44],['heart',9],['blaze',9],['hige',9],['patch',10],['cap',8],['chin',8],['spot3',8]]):k.pat==='tabby'||k.pat==='classic'||k.pat==='spot'||k.pat==='tiger'?pk(13,[['',5],['blaze',2],['chin',2],['mask',1],['saddle',2]]):'';if(k.gold||k.pat==='gold')q.mark='';return k._l=q};
const dark2=h=>{const n=parseInt(h.slice(1),16);return(n>>16)*.3+(n>>8&255)*.59+(n&255)*.11<92};

// ---- 古代のネコ科。名前|レア度|柄|地色|濃い色|白い所|目|特徴|大きさ|目つき|口|頭|体つき|ひとこと
// 特徴 Z長い牙 Y短めの牙 V肩が大きい W冬毛
for(const l of `プロアイルルス|6|spot|a88a62|5a4228|e8d8b8|b0a03a|RSL|.92|pico|w|w|.9|約2500万年前。ネコ科のご先祖
プセウダエルルス|7|spot|b8905c|4e3822|f0e0bc|a8b03a|R|1.1|neko|w|w|.94|多くのネコ科の祖先といわれる
スティリオフェリス|7|tabby|c09a6c|6a4c2e|f4e6c8|9ab04a|R|1.04|maru|w|0|1|中新世のヨーロッパにいた小型のネコ
プリスティフェリス|8|classic|9c7c58|46321e|ecdcc0|c0a83a|R|1.06|tare|w|0|1.04|小さなネコたちの古い仲間
ヴィレタイルルス|8|leopard|c08a50|2e1c10|f6e4c4|b8a83a|RV|1.42|sharp|flat|b|1|ピューマに近いといわれる
メタイルルス|7|solid|b07c4c|6a4426|f0dcb8|a8a03a|RY|1.34|neko|fang|w|.96|うすい牙を持つ、すらりとした狩人
プロメガンテレオン|8|spot|c49a5c|3e2a18|f6e8c6|b8a03a|RY|1.32|sharp|flat|b|.98|木登りが得意だったらしい
パラマカイロドゥス|8|clouded|a8804c|2e2014|ecdab4|c0a43a|RY|1.36|tsuri|fang|b|1|剣歯虎の古い仲間
マカイロドゥス|9|bigtiger|cc9048|2a1c12|fbecc8|c8a03a|RZV|1.66|king|he|b|1.06|ライオンほどの大きな剣歯虎
アンフィマカイロドゥス|9|jaguar|b8884c|2c1e14|f4e2bc|b89a3a|RZV|1.72|sharp|flat|b|1.08|長い前あしで獲物をおさえた
ロコトゥンジャイルルス|9|cheetah|d4a858|2c1e12|fbeecc|b8a83a|RYV|1.56|tsuri|flat|b|.92|アフリカにいた、あしの長い剣歯虎
スミロドン・グラキリス|8|spot|bc8a54|4a3018|f4e2c0|c0a03a|RBZV|1.42|sharp|w|b|1.04|3種のうち、いちばん小さい
スミロドン・ファタリス|9|solid|b87a44|6e4222|f2dcb4|c8a03a|RBZV|1.62|king|fang|b|1.14|タールの池から、たくさん見つかった
スミロドン・ポピュレーター|10|bigtiger|a8663a|2a160e|f4d8ac|e0b03a|RBZVX|1.72|king|he|b|1.2|最大の剣歯虎。牙は28センチ
クセノスミルス|9|clouded|9a7a5c|2a1e18|e6d6bc|b8b03a|RBYV|1.56|nemu|fang|b|1.22|がっしりした体と、サメのような歯
リゾスミロドン|8|leopard|c8984c|3a2616|f8e6bc|a8a03a|RBYV|1.36|maru|fang|b|1.06|フロリダで見つかった、小がらな仲間
ミラキノニクス|9|cheetah|d8b478|5a3e22|fdf2d6|c89a3a|RT|1.5|king|flat|w|.8|チーターそっくりの、アメリカの俊足
アメリカライオン|10|solid|d0a468|9a6c3c|f8e8c8|c08a2a|RV|1.86|king|flat|b|1.04|今のライオンより大きかった
メガンテレオン|9|leopard|c48c4c|33200f|f6e2b8|b8a43a|RBZV|1.46|tsuri|he|b|1.06|長い牙と、力強い前あし
ディノフェリス|9|solid|4a3c3c|2a2022|6e5c58|c8c03a|RYV|1.5|sharp|fang|b|1|暗い所で待ちぶせしたらしい
ジャイアントチーター|10|cheetah|e8c078|2a1c12|fff4d8|c8882a|RTL|1.76|king|w|w|.88|今のチーターの倍ほどの重さ
シヴァパンテラ|9|jaguar|d8ac64|3a2616|fbeed0|b8903a|RT|1.62|sharp|w|w|.92|アジアにいた大きなチーターの仲間
バリンゴライオン|9|solid|c8904c|8a5a2c|f4deb4|b8902a|RV|1.74|nemu|he|b|1.08|東アフリカの大昔のライオン
ホモテリウム|10|spot|d8c8ac|8a745a|fffaee|c0a84a|RBYVL|1.66|king|flat|b|.96|あしが長く、寒い草原を走った
ホラアナライオン|10|solid|e0ccaa|b89c74|fffaf0|c8a04a|RVL|1.84|king|he|b|1.1|洞窟の壁画に描かれた、氷河期のライオン
モスバッハライオン|9|solid|b88a5c|7c5838|f0dcbc|b8a03a|RVL|1.86|sharp|flat|b|1.08|ヨーロッパ最大級のライオン
ヨーロッパジャガー|8|jaguar|a89070|33281e|ece0c8|b0a84a|RL|1.56|tsuri|w|b|1.12|森にいた、大きなジャガーの仲間`.split('\n')){const[n,r,pat,b,d,w,e,o,z,...f]=l.split('|');LOOKS[n]=f;CATS.push({i:CATS.length,n,r:+r,pat,b:'#'+b,d:'#'+d,w:'#'+w,e:'#'+e,o,z:+z,wild:true,old:1,memo:f[4]})}

// ---- 招きネコ。ふつうには出ない。ときどき街へ遊びに来て、つかまえると 300 コインくれる
LOOKS['招きネコ']=['nemu','grin','f',1.1,'r'];CATS.push({i:CATS.length,n:'招きネコ',r:7,pat:'calico',b:'#fffaf0',d:'#2c2830',w:'#ffffff',e:'#8a6a2a',o:'B',acc:'maneki',c1:'#d8342a',c2:'#f0b428',maneki:1,cond:['まれに来る',()=>false],memo:'右手をあげて、福をよぶ'});
const MANEKI=CATS[CATS.length-1],MGIFT=300,WTIGER=CATS.find(c=>c.n==='ホワイトタイガー');
// ---- 図鑑のごほうび。番号は記録に使うので、うしろへ足すだけにする
const plain=k=>!k.loc&&!k.old&&!k.wild&&!k.gold&&!k.maneki,locIn=g=>k=>!!k.loc&&PLACES.some(p=>p.n===k.loc&&p.g===g),
 REW=[...[[10,200],[30,300],[50,500],[100,1000],[150,1200],[200,1500],[300,2500],[400,5000]].map(([c,coin])=>({n:`${c}種類つかまえる`,c,coin})),
 {n:'三毛の仲間を全部',f:k=>plain(k)&&k.pat==='calico',coin:1500},{n:'茶トラの仲間を全部',f:k=>plain(k)&&/茶トラ|茶のトラ|茶白/.test(k.n),coin:800},{n:'キジの仲間を全部',f:k=>plain(k)&&/キジ/.test(k.n),coin:800},{n:'黒猫の仲間を全部',f:k=>plain(k)&&/黒/.test(k.n),coin:800},{n:'折れ耳の仲間を全部',f:k=>plain(k)&&/F/.test(k.o),coin:1500},{n:'短い足の仲間を全部',f:k=>plain(k)&&/S/.test(k.o),coin:1500},{n:'長い毛の仲間を全部',f:k=>plain(k)&&/L/.test(k.o),coin:4000},
 ...[['北海道・東北',800],['関東',800],['中部',800],['近畿',800],['中国・四国',800],['九州・沖縄',800],['世界の都市',5000]].map(([g,coin])=>({n:`${g}のご当地猫を全部`,f:locIn(g),coin})),
 {n:'野生のネコ科を全部',f:k=>k.wild&&!k.old,coin:5000},{n:'古代のネコ科を全部',f:k=>k.old,coin:5000},{n:'招きネコをつかまえる',f:k=>k.maneki,coin:500},{n:'全部の種類',f:()=>true,coin:20000}];
const hasCat=(s,k)=>!!s.dex[k.i]&&!s.away?.[k.i],rewOf=s=>{const own=CATS.filter(k=>hasCat(s,k));return REW.map((r,i)=>{const all=r.c?r.c:CATS.filter(r.f).length,now=r.c?Math.min(r.c,own.length):own.filter(r.f).length;return{...r,i,all,now,ok:now>=all,got:!!s.rew?.[i]}})};
// ---- 街の人からの依頼。pet は逃げた飼い猫、want は会いたい猫。猫は気づきやすく、逃げやすい
const PETN=['モモ','ソラ','レオ','ココ','ハナ','マル','きなこ','こむぎ','クロ','ルナ','チャチャ','むぎ','ミミ','トラキチ','おはぎ','しらたま'],WHO=['駅前のおばあさん','パン屋さん','小学生の兄妹','喫茶店のマスター','町内会長さん','新聞配達のお兄さん','花屋さん','近所のご夫婦'],WHOW=['旅の写真家','猫好きの先生','古本屋さん','絵描きさん','猫カフェの店長'];
const makeReq=(p,h,R=Math.random)=>{const pk=l=>l[Math.floor(R()*l.length)],ok=k=>plain(k)&&!k.cond,pet=R()<.55;let r;if(pet)r=1+Math.floor(R()*R()*5);else{r=2;const m=p.arch?6:2+Math.min(3,p.rk||0);while(r<m&&R()<.55)r++}const l=CATS.filter(k=>ok(k)&&k.r===r),k=pk(l.length?l:CATS.filter(k=>ok(k)&&k.r===1));
 return{k,pet,name:pet?pk(PETN):'',who:pk(pet?WHO:WHOW),pay:Math.round((70+RARE[k.r].pt*2.5)*(p.arch?1.5:1)*(h.req||1)/10)*10}};
// ---- 古代。世界の街を全部クリアすると、古い時代から順に行ける。そこには古代のネコ科しかいない
const ANC=`始まりの森|約2500万年前|はじめてのネコ|gtree|大きな木|hill|1|1.7|1000|1700|4000|プロアイルルス|プセウダエルルス,スティリオフェリス,プリスティフェリス,ヴィレタイルルス
牙の草原|約900万年前|剣歯虎のはじまり|kopje|見はらし岩|hill|2|1.4|900|1600|4500|マカイロドゥス|メタイルルス,プロメガンテレオン,パラマカイロドゥス,アンフィマカイロドゥス,ロコトゥンジャイルルス
火の山|約200万年前|火山と狩人|volc|小さな火山|volcano|1|1.35|900|1600|5000|ジャイアントチーター|メガンテレオン,ディノフェリス,シヴァパンテラ,バリンゴライオン,リゾスミロドン
タールの谷|約3万年前|剣歯虎の王国|bones|大きな化石|hill|2|1.35|900|1600|5500|スミロドン・ポピュレーター|スミロドン・グラキリス,スミロドン・ファタリス,クセノスミルス,ミラキノニクス,アメリカライオン
氷河の平原|約2万年前|氷の時代|icecave|氷のどうくつ|snow|3|1.35|900|1700|6000|ホラアナライオン|ホモテリウム,モスバッハライオン,ヨーロッパジャガー`.split('\n').map((l,j)=>{const[n,g,ex,lm,ln,bg,se,luck,bz,sv,fare,cat,o]=l.split('|'),c=q=>CATS.find(c=>c.n===q),K=c(cat);PLACES.push({n,g,ex,lm,ln,bg,se:+se,luck:+luck,bz:+bz,sv:+sv,fare:+fare,anc:j+1,ano:j+1,dif:10,rk:5,style:'anc',area:'anc',shops:[],A:AREAS.world,sp:1.1+j*.03,eye:1.12+j*.03,cats:26,cat:K,nat:[K,...o.split(',').map(c)]});return PLACES.length-1});

// ---- わが家のお世話。ごはんは街で1回あそぶたびに1匹1食へる。寝床と遊び場は、何匹分あるか
const CARE={food:{n:'ごはん',u:'食',l:[['カリカリの袋',30,40],['徳用の大袋',120,140],['ごちそう箱',400,420]]},bed:{n:'寝床',u:'匹分',l:[['箱の寝床',4,60],['ふかふか',10,140],['猫のおうち',30,390]]},play:{n:'遊び場',u:'匹分',l:[['ボールの箱',4,60],['トンネル',10,140],['アスレチック',30,390]]}},CAP0=5,JOYOK=60;
const capOf=(s,k)=>CAP0+HCAP[gradeOf(s,'house')-1]+s.house[k].reduce((a,n,i)=>a+n*CARE[k].l[i][1],0),ownOf=s=>CATS.filter(k=>s.dex[k.i]&&!s.away?.[k.i]);
const careOf=(s,n=ownOf(s).length)=>{const q=(a,b)=>b?Math.min(100,Math.round(a/b*100)):100,food=q(s.house.food,n),bed=q(capOf(s,'bed'),n),play=q(capOf(s,'play'),n);return{n,food,bed,play,joy:Math.round(food*.4+bed*.3+play*.3),low:food<=bed&&food<=play?'food':bed<=play?'bed':'play'}};
