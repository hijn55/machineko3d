// 画面の上に重ねる文字や地図の図形
let amb=[1,1,1],G;
const rgb=h=>{if(h.length<5)h='#'+[...h.slice(1)].map(c=>c+c).join('');const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
const col=(h,k=1)=>'rgb('+rgb(h).map((v,i)=>Math.min(255,Math.round(v*(1-k+k*amb[i]))))+')';
// 葉の色。明るい所は黄色に、暗い所は青に寄せる
const tint=(h,u)=>{const c=rgb(h),k=c[1]>c[0]&&c[1]>c[2]?[.55+.5*u,.7+.36*u,.98-.12*u]:[.8+.26*u,.74+.32*u,.84+.22*u];return'#'+c.map((v,i)=>Math.max(0,Math.min(255,Math.round(v*k[i]/8)*8)).toString(16).padStart(2,'0')).join('')};
const mixc=(h,f)=>'#'+rgb(h).map(v=>Math.max(0,Math.min(255,Math.round(v*f))).toString(16).padStart(2,'0')).join('');
// 図形ヘルパー (色は時間帯で染まる)
const R=(x,y,w,h,c,r=0)=>{G.fillStyle=col(c);G.beginPath();r?G.roundRect(x,y,w,h,r):G.rect(x,y,w,h);G.fill()};
const P=(p,c)=>{G.fillStyle=col(c);G.beginPath();for(let i=0;i<p.length;i+=2)G.lineTo(p[i],p[i+1]);G.fill()};
const E=(x,y,a,b,c)=>{G.fillStyle=col(c);G.beginPath();G.ellipse(x,y,a,b,0,0,7);G.fill()};
const L=(p,c,w=2)=>{G.strokeStyle=col(c);G.lineWidth=w;G.lineCap='round';G.beginPath();for(let i=0;i<p.length;i+=2)G.lineTo(p[i],p[i+1]);G.stroke()};
const Q=(x,y,a,b,x2,y2,c,w)=>{G.strokeStyle=col(c);G.lineWidth=w;G.lineCap='round';G.beginPath();G.moveTo(x,y);G.quadraticCurveTo(a,b,x2,y2);G.stroke()};
const shade=(x,y,w,h,a=.16)=>{G.fillStyle=`rgba(30,15,60,${a})`;G.fillRect(x,y,w,h)};
const shadow=(x,y,a,b=5)=>{G.fillStyle='rgba(30,15,60,.22)';G.beginPath();G.ellipse(x,y,a,b,0,0,7);G.fill()};
const T=(s,x,y,z,c,raw)=>{G.fillStyle=raw?c:col(c);G.font=z>=17?`400 ${z}px "Dela Gothic One",sans-serif`:`700 ${z}px "Zen Maru Gothic",sans-serif`;G.textAlign='center';G.textBaseline='middle';G.fillText(s,x,y)};

