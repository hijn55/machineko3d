// 主人公と猫の動き。歩き方、待っている時のしぐさ、網をふる体の使い方
window.MOTION=(()=>{const sin=Math.sin,PI=Math.PI,mix=(a,b,k)=>a+(b-a)*k,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),sm=x=>{x=cl(x,0,1);return x*x*(3-2*x)},wrap=a=>Math.atan2(sin(a),Math.cos(a)),env=(x,T,r=.35)=>sm(x/r)*sm((T-x)/r);
// fr 足の速さ、amp 歩幅、bob はずみ、roll 左右のゆれ、lean 前かがみ、sq つぶれ
const GAIT={det:{fr:1,amp:.78,bob:1.5,roll:.035,lean:.1,arm:.75,sq:.03},boy:{fr:1.18,amp:1,bob:3.4,roll:.05,lean:.13,arm:1.2,sq:.07},fish:{fr:.92,amp:.72,bob:1.5,roll:.09,lean:.04,arm:.85,sq:.04},bear:{fr:.74,amp:.7,bob:2.3,roll:.15,lean:.03,arm:.6,sq:.06},tama:{fr:1.08,amp:1.02,bob:2.3,roll:.03,lean:.21,arm:.9,sq:.03}};
// 立っている時のしぐさ。A0 左うで、A1 右うで、H 頭
const IDLE={
 det(h,k,x){h.arms[1].rotation.x=mix(h.arms[1].rotation.x,-1.75,k);h.rotation.x+=.13*k;return[sin(x*2.2)*.4*k,.12*k]},
 boy(h,k,x){for(const a of h.arms)a.rotation.x=mix(a.rotation.x,-2.95+sin(x*8)*.06,k);h.scale.y*=1+.05*k;return[0,-.25*k]},
 fish(h,k,x){h.arms[1].rotation.x=mix(h.arms[1].rotation.x,-x*4.6%(PI*2),k);return[.25*k,0]},
 bear(h,k,x){h.arms[0].rotation.x=mix(h.arms[0].rotation.x,-2.65+sin(x*17)*.13,k);h.rotation.z+=.06*k;return[-.2*k,.12*k]},
 tama(h,k,x){h.arms[0].rotation.x=mix(h.arms[0].rotation.x,-2.45,k);h.rotation.x+=.05*k;return[sin(x*2)*.6*k,0]}};
function hero(h,w,{t,dt,f,moving,ground,calm,first,show}){const p=w.p,G=GAIT[w.h.id]||GAIT.det,ease=mix;h.rotation.order='YXZ';h.S??=h.scale.x;if(first){h.vs=h.tr=h.mv=0;h.it=0;h.pa=h.a}h.pa??=h.a;
 const spd=cl((p.v??p.sp)/155,0,1),sneak=p.sp>0&&p.sp<100,go=sneak?.45:1,u=h.mv=ease(h.mv||0,moving?1:0,f(11)),A=(h.ph=(h.ph||0)+(moving?(p.v??p.sp)*dt*.0978*G.fr:0)),s=sin(A),c=Math.cos(A),B=calm?.4:1;
 h.vs=ease(h.vs||0,moving?spd:0,f(5));const acc=cl((moving?spd:0)-h.vs,-1,1),da=wrap(h.a-h.pa)/Math.max(.004,dt);h.pa=h.a;h.tr=ease(h.tr||0,cl(-da*.05*spd,-.2,.2),f(7));
 const hc=w.line.find(q=>q.held>0),q=hc?.8-hc.held:0,hk=hc?Math.min(1,q/.16)*Math.min(1,hc.held/.14):0,jump=hc&&!calm?sin(Math.min(1,q/.5)*PI):0,land=hc&&q>.5?sin(cl((q-.5)/.2,0,1)*PI):0;
 h.position.set(p.x,ease(h.position.y,ground+(sneak?0:Math.abs(c)*G.bob*u*B),first?1:f(18))+jump*6,p.y);
 h.scale.set(h.S,h.S*(1-G.sq*(1-Math.abs(c))*u*go*B+(1-u)*sin(t*2)*.007+jump*.05-land*.11),h.S);
 h.rotation.set((sneak?.2:G.lean*spd)*u+acc*.3*B,h.a,c*G.roll*u*go*B+h.tr*B);
 const br=sin(t*2)*.03,sw=s*G.amp*go*u;h.legs[0].rotation.x=sw;h.legs[1].rotation.x=-sw;h.arms.forEach((a,i)=>{a.z0??=a.rotation.z;a.rotation.x=(i?1:-1)*(sw*G.arm-br*(1-u))+(sneak?-.35*u:0);a.rotation.z=a.z0*(1+hk*1.6+spd*u*.35)});
 let hy=0,hx=0;const busy=moving||w.st||w.net||w.pet>0||hc||w.rk;h.it=busy?0:(h.it||0)+dt;
 if(h.it>3){const x=(h.it-3)%9;if(x<3.2){[hy,hx]=IDLE[w.h.id](h,env(x,3.2),x)}}
 if(w.pet>0){const k=Math.min(1,w.pet*4,(1.5-w.pet)*6);h.rotation.x=.3*k;h.arms[1].rotation.x=ease(h.arms[1].rotation.x,-1.15+sin(t*9)*.28,k)}
 // 構える: 体をひねって、うでを後ろへ引く
 if(w.st){const k=sm(w.st.t/.18),z=sin(t*21)*.02*B;h.arms[1].rotation.x=ease(h.arms[1].rotation.x,-2.75+z,k);h.arms[0].rotation.x=ease(h.arms[0].rotation.x,-1.15,k);h.rotation.x+=.13*k;h.rotation.y+=.34*k;h.scale.y*=1-.05*k;if(!moving){h.legs[0].rotation.x=-.32*k;h.legs[1].rotation.x=.36*k}hy-=.3*k}
 // 投げる: はじめの一瞬でふりぬき、体が前へ出る
 const n=w.net;if(n){const v=1-(1-cl(n.t/.17,0,1))**3,a=n.t-n.T,hit=n.cs.length>0&&a>0;h.arms[1].rotation.x=mix(-2.95,.35,v);h.arms[0].rotation.x=mix(-1.1,.75,v);h.rotation.y+=mix(.34,-.42,v);h.rotation.x+=.34*sin(cl(n.t/.42,0,1)*PI);h.legs[0].rotation.x=-.62*v;h.legs[1].rotation.x=.58*v;const fw=4*v*(n.miss?1-sm((a-.15)/.2):1);h.position.x+=sin(h.a)*fw;h.position.z+=Math.cos(h.a)*fw;
  if(hit){const k=sm(a/.12),j=sin(a*34)*.05*B;h.arms[1].rotation.x=mix(h.arms[1].rotation.x,-1.05+j*2,k);h.arms[0].rotation.x=mix(h.arms[0].rotation.x,-1.05-j*2,k);h.rotation.x=mix(h.rotation.x,-.14+j,k);h.rotation.y=mix(h.rotation.y,h.a,k);h.scale.y*=1-.05*k}else if(n.miss){const k=sm(a/.15);h.rotation.x+=.2*k;hx+=.35*k}}
 if(hk>0){for(const a of h.arms)a.rotation.x=ease(a.rotation.x,-1.95,hk);h.rotation.x=ease(h.rotation.x,-.07,hk)}
 if(w.rk){const k=sm(w.rk.t/.25);for(const a of h.arms)a.rotation.x=ease(a.rotation.x,-1.6,k);h.rotation.x=-.12*k-(w.rk.t>.33?.25*Math.exp(-(w.rk.t-.33)*5):0)}
 h.lift=hk;
 if(h.head){const H=h.head.rotation;H.y=ease(H.y,moving?-h.tr*1.6:hy||(w.st?-.3:sin(t*.6)*.22),f(6));H.x=ease(H.x,sneak?-.12:hk>0?-.15:hx||(moving?-G.lean*spd*.7:sin(t*1.9)*.02),f(8));H.z=ease(H.z,moving?-c*G.roll*.6*u:sin(t*.43)*.05,f(6))}
 if(h.net){h.net.visible=!w.net;h.net.rotation.set(-h.arms[1].rotation.x*.7+sin(t*2)*.05,0,-h.arms[1].rotation.z*.7+c*.1*u)}
 if(h.tail){const T=h.tail.rotation;if(h.tail.soft){T.z=sin(t*3)*.07+s*.16*u-h.tr*1.2;T.x=ease(T.x,u*(.12+spd*.38)+acc*.5+jump*.5,f(7))}else T.z=sin(t*3)*.3-h.tr}
 return hk}
// ---- 猫。だれにも気づいていない時は、毛づくろい・あくび・のびをする
const calmCat=c=>c.mode==='sit'&&c.pose==='sit'&&!c.got&&!c.hop&&!(c.sus>0)&&!(c.alert>0)&&!(c.aware>.08),act=(c,t,i)=>{if(!calmCat(c))return null;const x=(t+i*5.3)%21;return x>2&&x<6.2?['lick',x-2,4.2]:x>10&&x<11.7?['yawn',x-10,1.7]:x>15&&x<17.6?['stretch',x-15,2.6]:null},stretch=(c,t,i)=>act(c,t,i)?.[0]==='stretch';
function cat(g,c,t,i,dt,f,go,run,h){const ph=c.ph*1.25,L=g.legs,B=g.body,H=g.head,T=g.tail;let up=0;B.rotation.z=0;B.scale.z=.84;g.s0??=g.scale.x;
 if(run){L.forEach((q,j)=>{q.rotation.x=sin(ph+(j<2?.35:PI)+(j%2)*.3)*(j<2?.95:.78)});B.rotation.x=sin(ph+.5)*.17;B.scale.z=.84*(1+.11*sin(ph+.2));H.position.y+=sin(ph+.5)*-1.4;H.rotation.x=.1-B.rotation.x*.5;T.rotation.z=sin(t*8+i)*.14;up=Math.max(0,Math.cos(ph))*1.5}
 else if(go){B.rotation.z=sin(ph)*.06;B.position.y+=Math.abs(Math.cos(ph))*.5;H.position.y+=sin(ph*2)*.35;H.rotation.x+=sin(ph*2)*.035;if(c.got||c.mode==='come'||c.mode==='lure'){T.rotation.x=.3;T.rotation.z=sin(t*2.6+i)*.12+sin(t*24)*.03}}
 const a=act(c,t,i);if(a){const[k0,x,D]=a,k=env(x,D,.4);if(k0==='lick'){H.rotation.set(.5*k+sin(t*8.5)*.17*k,.35*k,.32*k);H.position.y-=1.4*k;L[0].rotation.x=-1.35*k-sin(t*8.5)*.12*k;L[0].position.y+=3.2*k;L[0].position.z+=2*k;if(k>.6)g.mood=1}
  else if(k0==='yawn'){H.rotation.set(-.42*k,0,.08*k);if(k>.55)g.mood=3}
  else{B.rotation.x=.36*k;B.position.y-=1.6*k;H.position.y-=8.5*k;H.position.z+=3.4*k;H.rotation.set(-.3*k,0,0);L[0].rotation.x=L[1].rotation.x=-1.05*k;L[0].position.y-=2.6*k;L[1].position.y-=2.6*k;T.rotation.set(.25*k,0,sin(t*3)*.2);T.position.y+=2.6*k;if(k>.6)g.mood=1}}
 // 気づいた瞬間、とびあがる
 if(c.alert>0&&!g.al)g.jt=.34;g.al=c.alert>0;if(g.jt>0){g.jt-=dt;up+=sin(cl(g.jt/.34,0,1)*PI)*2.6}
 if(c.mode==='net'){H.rotation.z=sin(t*27+i)*.24;B.rotation.z=sin(t*23+i)*.12;T.rotation.z=sin(t*19)*.6}
 if(c.mode==='held')L.forEach((q,j)=>{q.rotation.x=sin(t*9+j*1.7)*.28});
 if(c.hop){const u=cl(c.hop.t/.3,0,1);B.rotation.x=(u-.5)*-.7;L.forEach((q,j)=>{q.rotation.x=(j<2?-1:1)*sin(u*PI)*.95});g.sq=.16}else if(g.sq>0)g.sq-=dt;
 g.scale.y=g.s0*(1-(g.sq>0&&!c.hop?sin(g.sq/.16*PI)*.17:0)+(c.hop?.06:0));return up}
return{hero,cat,stretch}})();
