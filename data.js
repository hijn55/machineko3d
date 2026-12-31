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
//  点 逃げ足 見える距離 逃げ続ける秒 息切れ秒 出やすさ 煮干しやまたたびにつられる率 網と罠の確率にかける倍率
const RARE=[0,
 {pt:10,v:176,see:92,run:2.2,rest:1.6,w:24,lure:1,hit:1.3},
 {pt:15,v:184,see:98,run:2.3,rest:1.5,w:19,lure:0.95,hit:1.2},
 {pt:20,v:192,see:105,run:2.4,rest:1.5,w:15,lure:0.9,hit:1.1},
 {pt:30,v:200,see:112,run:2.5,rest:1.4,w:12,lure:0.82,hit:1},
 {pt:40,v:208,see:120,run:2.6,rest:1.4,w:10,lure:0.74,hit:0.9},
 {pt:60,v:217,see:128,run:2.7,rest:1.3,w:8,lure:0.66,hit:0.8},
 {pt:80,v:226,see:137,run:2.8,rest:1.2,w:5,lure:0.58,hit:0.7},
 {pt:110,v:236,see:146,run:2.9,rest:1.1,w:3.5,lure:0.5,hit:0.6},
 {pt:150,v:246,see:155,run:3.0,rest:1.0,w:2.5,lure:0.42,hit:0.52},
 {pt:200,v:256,see:164,run:3.2,rest:0.9,w:1,lure:0.35,hit:0.45},
 {pt:200,v:256,see:150,run:3.0,rest:1.1,w:0,lure:0.4,hit:0.5}];
const GOLD=CATS.find(c=>c.r===6);
// もとの5段階を10段階へ割りふる。11 はゴールデン猫だけ
CATS.forEach((c,i)=>{c.gold=c===GOLD;c.r=c.gold?11:[0,1+i%2,3+i%2,5+i%2,7,8][c.r]});
// ---- お店の品。右にいくほど高くて良い。範囲は 1m=20
const M=20,LURES={bait:{n:'煮干し',m:10,price:30,add:0,eat:6,s:'10m先の猫まで寄ってくる'},food:{n:'キャットフード',m:15,price:70,add:.15,eat:9,s:'15m先まで。長く食べる'},mata:{n:'マタタビ',m:20,price:130,add:.3,eat:3,s:'20m先まで。うとうとする'}};
const TRAPS={box:{n:'ダンボール',p:.4,price:50,r:170,s:'猫が入ったら、ふたが閉まる'},cage:{n:'鉄のケージ',p:.65,price:120,r:200,s:'がんじょうで、逃げにくい'},sensor:{n:'センサー網',p:.8,price:240,r:240,s:'近くを通っただけで作動'}};
const NETS=[{n:'普通のあみ',p:.4,price:0},{n:'銀のあみ',p:.65,price:2000},{n:'金のあみ',p:.8,price:6000}];
// 捕獲の依頼
const CLIENT=['商店街の会長','小学校の先生','近所のおばあさん','八百屋さん','町内会長','動物病院の先生','カフェの店長','アパートの大家さん','図書館の人','交番のおまわりさん'];
const REASON=['飼い主が、ずっと帰りを待っています。','けがをしているようなので、手当てをしたいです。','迷子のようです。保護してください。','魚をとられて困っています。','車の多い所にいて心配です。','里親さんが決まりました。','子どもたちが心配しています。','雨の前に、保護してあげたいです。'];
const HEROES=[
 {id:'det',n:'伝説の猫探偵',s:'地図に猫が映る。依頼の猫もわかる',sp:184,net:72,free:{bait:2,box:1},calm:1,radar:760},
 {id:'boy',n:'男の子',s:'いちばん足が速い',sp:210,net:72,free:{bait:2,box:1},calm:1},
 {id:'fish',n:'魚屋のおじさん',s:'煮干しを毎回5つ用意。気づかれにくい',sp:176,net:72,free:{bait:5,box:1},calm:.74},
 {id:'bear',n:'熊',s:'あみが遠くまで届く。罠も毎回3つ用意',sp:178,net:96,free:{bait:2,box:3},calm:1.12}];
// レベル。sp は猫の速さの倍率
const AREAS={
 city:{lv:1,n:'都会',d:'猫はゆっくり。建物が多く、見失いやすい',sp:.8},
 town:{lv:2,n:'地方の街',d:'猫も建物も、ほどほど',sp:.96},
 rural:{lv:3,n:'田舎',d:'猫が速い。田畑が広がり、見通しがいい',sp:1.14},
 world:{lv:4,n:'世界の街',d:'猫が速い。その国の街なみ',sp:1.14},
 worldx:{lv:5,n:'世界・達人',d:'いちばん速い猫たち',sp:1.28}};
const SEASONS=[{n:'春'},{n:'夏'},{n:'秋'},{n:'冬',slow:.66}];
const TODS=[
 {n:'朝',top:'#3f86c8',low:'#f6dcb4',sun:'#ffe0b0',si:1.6,hs:'#cfe3f7',hg:'#9a8a74',hi:.52,dir:[-300,300,250],ex:1.0},
 {n:'昼',top:'#1f6fc4',low:'#a6d4f2',sun:'#fff1da',si:1.75,hs:'#cfe4fb',hg:'#9a8f78',hi:.55,dir:[-210,480,230],ex:1.0},
 {n:'夕方',top:'#40548f',low:'#eeb892',sun:'#ffb888',si:1.6,hs:'#e8c0b8',hg:'#7a606a',hi:.5,dir:[-440,190,170],ex:1.02},
 {n:'夜',top:'#070b24',low:'#28315f',sun:'#9db4ff',si:.42,hs:'#5b6cb8',hg:'#201d38',hi:.42,dir:[240,420,-180],ex:1.15,night:1}];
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
const TRIP=['city','town','rural'].flatMap(a=>PLACES.map((p,i)=>p.area===a?i:-1).filter(i=>i>=0));
TRIP.forEach((i,n)=>{const p=PLACES[i];p.no=n+1;p.dif=1+Math.floor(n*10/TRIP.length)});
// 日本を一周したら世界へ。東アジアから西まわりで日本に帰ってくる
const WORLD='ソウル 北京 シンガポール シドニー ロンドン アムステルダム パリ ピサ ローマ サンフランシスコ ニューヨーク リオデジャネイロ バルセロナ アテネ イスタンブール モスクワ カイロ ドバイ アグラ バンコク'.split(' ').map(n=>PLACES.findIndex(p=>p.n===n));
WORLD.forEach((i,n)=>{const p=PLACES[i];p.wno=n+1;p.dif=8+Math.round(n*2/19)});
// 猫の数も目標の点もどこでも同じ。先へ進むほど猫が速く、敏感になる
const GOAL=[500,900],GOAL11=[500,900],GOAL10={city:[200,400],town:[300,600],rural:[350,700],world:[400,800],worldx:[450,900]};// GOAL10 は前の版の目標点
for(const p of PLACES){[p.bz,p.sv]=GOAL;p.sp=p.area==='worldx'?1.2:.84+.032*p.dif;p.eye=.82+.036*p.dif;p.cats=24}
const MEDAL=['','銅メダル','銀メダル','金メダル'];
// 金 = 銀 + ご当地猫をつかまえたことがある
const medalFor=(p,score,dex)=>score>=p.sv?(dex[p.cat.i]?3:2):score>=p.bz?1:0;
