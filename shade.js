// 質感: 1つの材質を、頂点ごとの番号 aK で塗り分ける
const K={plaster:0,asphalt:1,paving:2,glass:3,roof:4,wood:5,paint:6,grass:7,fur:8,cloth:9,brick:10,water:11,stone:12,gold:13,leafy:14,sand:15,curtain:16,flats:17,eye:18,leo:19,jag:20,che:21,clo:22,tig:23,skin:29};
const NOISE=`
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec2 wor(vec3 p){vec3 b=floor(p-.5),f=p-b;vec2 d=vec2(9.);for(int i=0;i<8;i++){vec3 g=vec3(mod(float(i),2.),mod(floor(float(i)*.5),2.),floor(float(i)*.25)),c=b+g;vec3 r=g+.5+(vec3(h3(c),h3(c+17.3),h3(c+41.7))-.5)*.62-f;float l=dot(r,r);if(l<d.x){d.y=d.x;d.x=l;}else if(l<d.y)d.y=l;}return sqrt(d);}
float fbm(vec3 p){return vn(p)*.55+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.15;}
`;
// 影と日なたの境目をはっきりさせ、塗り絵のように見せる
const toon=T3=>{const c=T3.ShaderChunk.lights_physical_pars_fragment,a='float dotNL = saturate( dot( geometry.normal, directLight.direction ) );\n\tvec3 irradiance = dotNL * directLight.color;';if(!c.includes(a))console.warn('toon');return c.replace(a,'float dotNL = saturate( dot( geometry.normal, directLight.direction ) );\n\tfloat tn = mix( dotNL, smoothstep( .02, .3, dotNL ) * .86, .82 );\n\tvec3 irradiance = tn * directLight.color;')};
window.Shade=T3=>{
 const U={uH:{value:new T3.Vector3()},uSnow:{value:0},uWet:{value:0},uTime:{value:0},uNight:{value:0},uSkyT:{value:new T3.Color()},uSkyL:{value:new T3.Color()},uFur:{value:1.25},uMS:{value:1}};
 T3.ShaderChunk.tonemapping_pars_fragment=T3.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }',`vec3 CustomToneMapping(vec3 x){x*=toneMappingExposure;const float a=1.02,m=.24,l=.36,c=1.14;const float l0=.76*l/a,S0=m+l0,S1=m+a*l0,C2=a/(1.-S1);vec3 w0=1.-smoothstep(0.,m,x),w2=step(m+l0,x),w1=1.-w0-w2;vec3 T=m*pow(max(x,vec3(1e-5))/m,vec3(c)),L=m+a*(x-m),S=1.-(1.-S1)*exp(-C2*(x-S0));return clamp(T*w0+L*w1+S*w2,0.,1.);}`);
 const hole=`if(vWP.y>9.&&vV.z>uH.z+30.){vec2 q=vV.xy*(uH.z/vV.z)-uH.xy;float f=max(smoothstep(110.,75.,length(q))*smoothstep(34.,48.,vWP.y),smoothstep(.42,.34,vV.z/uH.z));cvA=1.-clamp(f*1.02,0.,1.);}`;
 const COV=`{float ig=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));if(uMS<.5){if(cvA<.999&&cvA<ig)discard;cvA=1.;}else if(cvA<.999)cvA=clamp(cvA+(ig-.5)*.25,0.,1.);if(cvA<.02)discard;}`;
 const base=(m,see,full,fur)=>{m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
  s.vertexShader=(fur?'#define FURN 6.\nuniform float uFur;varying float vFh;\n':'')+'attribute float aK;attribute vec4 aD,aW;varying vec4 vD,vW;varying float vK;varying vec3 vV,vWP,vWN,vOP;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
${fur?`{int fk=int(aK+.5);float fh=(float(gl_InstanceID)+1.)/FURN;vFh=fh;bool isF=fk==8||fk>=19&&fk<=28;float fl=uFur*max(.12,1.-2.4*(aK-floor(aK)));vec3 fq=transformed+normal*fl*fh;fq+=mat3(modelMatrix)*vec3(0.)+vec3(0.,-.45,-.12)*fl*fh*fh;mvPosition=modelViewMatrix*vec4(fq,1.);gl_Position=isF?projectionMatrix*mvPosition:vec4(2.,2.,2.,1.);}`:''}
vV=mvPosition.xyz;vWP=(modelMatrix*vec4(transformed,1.)).xyz;vOP=position;vK=aK;vD=aD;vW=aW;
#ifdef USE_UV_NONE
#endif
vWN=normalize(mat3(modelMatrix)*normal);`);
  let f=(fur?'varying float vFh;\n':'')+'uniform float uMS;uniform vec3 uSkyT,uSkyL;varying vec4 vD,vW;varying float vK;varying vec3 vV,vWP,vWN,vOP;uniform vec3 uH;uniform float uSnow,uWet,uTime,uNight;float gH=0.,gR=.85,gM=0.;vec3 gE=vec3(0.);\n'+NOISE+s.fragmentShader;
  f=f.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\nfloat cvA=1.;'+(see?hole:'')+(fur?'{vec3 q=vOP*2.5,i=floor(q),o=fract(q)-.5;float r=h3(i+3.7),R=.62*(1.2-vFh)*(.55+.6*r),d=length(o),e=max(length(fwidth(vOP))*1.8,.05),a=smoothstep(R+e,R-e,d);cvA=mix(a,.95-.8*vFh,smoothstep(.35,1.1,length(fwidth(vOP))*2.5));}':'')+(see&&!full?'':COV));
  if(see&&!full)f=f.replace('#include <alphatest_fragment>','\n#ifdef USE_ALPHATEST\n{float a=diffuseColor.a;cvA*=clamp((a-.45)/max(fwidth(a),.001)+.5,0.,1.);diffuseColor.a=1.;}\n#endif\n'+COV);
  f=f.replace('#include <output_fragment>','#include <output_fragment>\ngl_FragColor.a=cvA'+(m.userData.fa?'*diffuseColor.a':'')+';');
  m.alphaToCoverage=!!(see||fur);
  if(full){f=f.replace('#include <color_fragment>',`#include <color_fragment>
{int k=int(vK+.02);vec3 p=vWP;float far=smoothstep(1100.,250.,-vV.z);vec3 c=diffuseColor.rgb;float n=fbm(p*.045);
 vec2 wall=abs(vWN.x)>.6?p.zy:p.xy;float ao=mix(.8,1.,smoothstep(0.,34.,p.y));
 bool co=k==30||k==31||k==32||k>=19&&k<29;if(co){float br=k==32||k==31?0.:(vn(vOP*vec3(2.6,2.6,1.1))-.5)*.3;float fd=vD.a*2.-1.+br;float w=fwidth(fd)*.75+.015;c=mix(c,pow(max(vD.rgb,0.),vec3(2.2)),smoothstep(-w,w,fd));}
 if(k==0){c*=.95+.09*n;c*=ao;gH=0.;gR=.95;}
 else if(k==1){float t=fbm(p*vec3(.012,1.,.012));c*=mix(vec3(.88,.88,.95),vec3(1.12,1.08,1.02),smoothstep(.35,.62,t));c*=1.+.05*(vn(p*vec3(.5,1.,.5))-.5)*far;gR=.95;float w=uWet*smoothstep(.42,.6,fbm(p*vec3(.012,1.,.012)+4.));gR=mix(gR,.06,w);c*=1.-.35*uWet-.2*w;}
 else if(k==2){vec2 q=p.xz/vec2(24.,16.);q.x+=.5*mod(floor(q.y),2.);vec2 fq=fract(q);float e=min(min(fq.x,1.-fq.x)*24.,min(fq.y,1.-fq.y)*16.);float j=smoothstep(.2,1.3,e);float id=h3(vec3(floor(q),2.));c*=mix(vec3(.93,.94,1.),vec3(1.07,1.04,.97),id)*(.94+.12*n);c*=mix(vec3(1.),mix(vec3(.76,.72,.74),vec3(1.),j),far);gH=j*.25*far;gR=mix(.85,.3,uWet);c*=1.-.25*uWet;}
 else if(k==3){gR=.12;gM=.05;vec3 I=normalize(p-cameraPosition),R=reflect(I,normalize(vWN));float fr=.2+.75*pow(1.-abs(dot(I,vWN)),3.);float az=atan(R.z,R.x)*6.,rf=.06+.2*step(.35,h3(vec3(floor(az),1.,2.)))*h3(vec3(floor(az),4.,1.));vec3 sk=mix(uSkyL,uSkyT,smoothstep(.1,.8,R.y));sk=mix(sk*.42,sk,smoothstep(rf,rf+.03,R.y));float st=smoothstep(.46,.5,fract((wall.x+wall.y)*.021))*smoothstep(.86,.8,fract((wall.x+wall.y)*.021));c*=.42;gE=sk*(fr+.1*st)*(1.-uNight*.35);}
 else if(k==4){float along=abs(vWN.x)>abs(vWN.z)?p.z:p.x;float a=abs(sin(along*.42)),r=fract(p.y*.17);c*=.84+.2*smoothstep(.25,.6,a);c*=mix(.82,1.04,smoothstep(0.,.25,r));c*=.95+.1*n;gH=a*.5*far;gR=.62;}
 else if(k==5){float g=vn(p*vec3(.25,.25,.25)*vec3(1.,7.,7.)),g2=vn(p*vec3(1.4,.12,1.4));c*=.88+.14*smoothstep(.35,.65,g)+.06*g2;gH=0.;gR=.7;}
 else if(k==6){gR=.26;gM=.18;c*=.95+.08*n;}
 else if(k==7){float t=fbm(p*vec3(.009,1.,.009)),u=fbm(p*vec3(.045,1.,.03)+5.),b=vn(p*vec3(.75,1.,.2));c*=mix(vec3(.74,.86,.88),vec3(1.14,1.06,.86),smoothstep(.36,.62,t));c*=mix(.9,1.1,smoothstep(.42,.56,u));c*=1.+.16*(smoothstep(.45,.75,b)-.4)*far;gR=1.;}
 else if(k==31){float a=atan(vOP.x,vOP.z),y=normalize(vNormal).y+.05*sin(a*23.)+.03*sin(a*41.);c*=.93+.1*vn(vec3(a*16.,vOP.y*.25,1.));c+=c*1.5*smoothstep(.1,0.,abs(y-.52))+c*.35*pow(1.-abs(dot(normalize(vNormal),normalize(-vV))),3.);gR=.7;}
 else if(k==8||k==30||(k>=19&&k<29)){ if(k>=19&&k<29){bool hd=k>=24;int q=hd?k-5:k;float s=(q==22?.17:q==20?.25:q==21?.42:.31)*(hd?1.35:1.);vec3 o=vOP*vec3(1.,1.,.85);vec2 w=wor(o*s+3.);float br=vn(o*1.1),e=.05,m=0.;if(q==19)m=smoothstep(.17,.17+e,w.x)*smoothstep(.4+e,.4,w.x)*smoothstep(.3,.4,br+.12);else if(q==20)m=max(smoothstep(.27,.27+e,w.x)*smoothstep(.42+e,.42,w.x)*smoothstep(.25,.36,br+.1),smoothstep(.1,.06,w.x));else if(q==21)m=smoothstep(.3+e,.3,w.x);else if(q==22){m=smoothstep(.16,.05,w.y-w.x)*0.+smoothstep(.36,.42,w.x)*smoothstep(.52,.46,w.x);c*=mix(.62,1.,smoothstep(.3,.42,w.x));}else m=smoothstep(.28,.5,sin(vOP.z*(hd?.0:1.05)+vOP.y*(hd?1.5:.8)+abs(vOP.x)*(hd?.35:.4)+2.6*vn(vOP*.32)));if(hd)m*=max(smoothstep(4.2,2.2,vOP.z),smoothstep(2.6,3.8,vOP.y));vec3 dk=vec3(.018,.011,.007);if(vColor.b>vColor.r*.86)dk=vec3(.05,.047,.055);c=mix(c,dk,m*.95);}float g=vn(vOP*vec3(1.7,1.7,.7)),g2=vn(vOP*vec3(3.6,3.6,1.2));c*=.95+.05*g+.03*g2;${fur?'c*=mix(.66,1.16,vFh);':''}gR=1.;float rim=pow(1.-abs(dot(normalize(vNormal),normalize(-vV))),2.5);c+=c*rim*.35;}
 else if(k==29){float rm=pow(1.-abs(dot(normalize(vNormal),normalize(-vV))),2.);c=mix(c,c*vec3(1.12,.82,.74),rm*.7);gR=.58;}
 else if(k==9){c*=.95+.09*vn(vOP*1.3);gR=.86;float rm=pow(1.-abs(dot(normalize(vNormal),normalize(-vV))),3.);c+=c*rm*.35;}
 else if(k==10){vec2 q=wall/vec2(9.,4.2);q.x+=.5*mod(floor(q.y),2.);vec2 fq=fract(q);float j=smoothstep(.02,.1,min(min(fq.x,1.-fq.x),min(fq.y,1.-fq.y)*.6));c*=mix(1.,.78+.42*h3(vec3(floor(q),1.)),far);c=mix(mix(c,vec3(.55,.5,.45),.6*far),c,j);c*=ao;gH=j*.2*far;gR=.95;}
 else if(k==11){gR=.05;gM=.1;gH=(vn(vec3(p.x*.08+uTime*.5,uTime*.35,p.z*.1))+.5*vn(vec3(p.x*.2,uTime*.6,p.z*.2-uTime*.4)))*3.2;c*=.75+.4*n;}
 else if(k==12){vec2 q=wall/vec2(15.,8.);q.x+=.5*mod(floor(q.y),2.);vec2 fq=fract(q);float j=smoothstep(.0,.09,min(fq.x,fq.y)),up=step(.7,vWN.y);j=mix(j,1.,up);c*=.9+.16*h3(vec3(floor(q),5.))*(1.-up)+.08*n;c*=mix(1.,mix(.8,1.,j),far);c*=mix(ao,1.,.4);gH=j*.3*far;gR=.95;}
 else if(k==13){gR=.27;gM=.72;gH=vn(vOP*2.)*.12*far;}
 else if(k==14){float lf=vn(p*.42),l2=vn(p*1.1);c*=mix(vec3(.58,.72,.86),vec3(1.12,1.08,.86),smoothstep(-.35,.75,vWN.y+(lf-.5)*.9));c*=.94+.12*l2;gR=1.;}
 else if(k==15){float w=sin(p.x*.09+p.z*.16+4.*vn(p*.012))*.5+.5;float t=fbm(p*vec3(.02,1.,.02));c*=mix(vec3(.86,.84,.9),vec3(1.1,1.06,.98),smoothstep(.36,.62,t));c*=.97+.05*w;gR=1.;}

 else if(k==16){vec2 q=wall/vec2(11.,13.),fq=fract(q);float e=min(min(fq.x,1.-fq.x)*11.,min(fq.y,1.-fq.y)*13.),j=smoothstep(.35,1.,e),up=step(.6,vWN.y);float id=h3(vec3(floor(q),3.));vec3 g=mix(vec3(dot(c,vec3(.33))),c,.6)*(.42+.3*id)*(1.+.25*smoothstep(.0,400.,p.y));float sp=step(.74,fq.y);g=mix(g,c*.62,sp*.6);c=mix(mix(vec3(.5,.53,.55),c,.4),g,j*(1.-up));gR=mix(.4,.07,j);gM=.42*j;gH=j*.3*far;gE=vec3(1.,.72,.38)*step(.58,h3(vec3(floor(q),8.)))*j*(1.-sp)*(1.-up)*uNight*(.4+.6*id);}
 else if(k==17){vec2 q=wall/vec2(20.,24.),fq=fract(q);float id=h3(vec3(floor(q),3.)),up=step(.6,vWN.y);vec2 a=smoothstep(vec2(.2,.22),vec2(.24,.26),fq)*smoothstep(vec2(.8,.8),vec2(.76,.76),fq);float in1=a.x*a.y*(1.-up);float bar=smoothstep(.025,.012,abs(fq.x-.5));c*=.9+.16*n;c*=1.-.14*smoothstep(.1,.0,fq.y)*(1.-up);c*=ao;vec3 g=mix(vec3(.12,.18,.23),vec3(.3,.4,.46),id*.6+.4*fq.y);g=mix(g,vec3(.75,.72,.66),step(.78,id)*step(.5,fq.y)*.7);c=mix(c,mix(g,vec3(.8),bar),in1);gR=mix(.9,.1,in1);gM=.25*in1;gH=-in1*1.2*far;gE=vec3(1.,.72,.38)*step(.5,h3(vec3(floor(q),8.)))*in1*(1.-bar)*uNight*(.35+.5*id);}
 else if(k==18){gR=.05;gM=.0;}
 if(co){float fw=vW.a*2.-1.+(k==32||k==31?0.:(vn(vOP*vec3(2.4,2.4,1.)+9.)-.5)*.3);float w=fwidth(fw)*.75+.015;c=mix(c,pow(max(vW.rgb,0.),vec3(2.2))*(.95+.05*vn(vOP*2.)),smoothstep(-w,w,fw));if(k==32){c*=.96+.06*vn(vOP*1.4);gR=.9;c+=c*.25*pow(1.-abs(dot(normalize(vNormal),normalize(-vV))),3.);}}
 if(uSnow>0.&&k!=18&&k<19&&k!=8&&k!=9&&k!=11&&k!=13){float sn=smoothstep(.45,.75,vWN.y+(n-.5)*.5);if(k==1)sn*=.25+.6*smoothstep(.42,.58,fbm(p*vec3(.02,1.,.05)));if(k==2)sn*=.8;sn*=uSnow;c=mix(c,vec3(.86,.9,.96)*(.94+.1*vn(p*.4)),sn);gR=mix(gR,.8,sn);gH=mix(gH,vn(p*.25)*1.2*far,sn);gM*=1.-sn;}
 diffuseColor.rgb=c;}`)
   .replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=gE;').replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(gR,.04,1.);').replace('#include <metalnessmap_fragment>','float metalnessFactor=gM;')
   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{vec3 dx=dFdx(vV),dy=dFdy(vV);float a=dFdx(gH),b=dFdy(gH);vec3 r1=cross(dy,normal),r2=cross(normal,dx);float det=dot(dx,r1);vec3 g=sign(det)*(a*r1+b*r2);normal=normalize(max(abs(det),1e-4)*normal-g);}`)}
  f=f.replace('#include <lights_physical_pars_fragment>',()=>toon(T3));s.fragmentShader=f};m.customProgramCacheKey=()=>see+'_'+full+'_'+!!fur+!!m.userData.fa;return m};
 const std=o=>new T3.MeshStandardMaterial({vertexColors:true,...o});
 // 葉っぱの絵
 const leafTex=(f)=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');f(g);const t=new T3.CanvasTexture(c);t.encoding=T3.sRGBEncoding;t.anisotropy=4;return t};
 const leaves=leafTex(g=>{for(let i=0;i<34;i++){const a=Math.random()*6.3,r=Math.sqrt(Math.random())*50,x=64+Math.cos(a)*r,y=64+Math.sin(a)*r,l=170+Math.random()*85|0;g.save();g.translate(x,y);g.rotate(Math.random()*6.3);g.fillStyle=`rgb(${l},${l},${l})`;g.beginPath();g.moveTo(-12,0);g.quadraticCurveTo(0,-8,12,0);g.quadraticCurveTo(0,8,-12,0);g.fill();g.restore()}});
 const leafM=o=>base(new T3.MeshStandardMaterial({vertexColors:true,map:leaves,alphaTest:.5,side:T3.DoubleSide,roughness:.9,metalness:0,...o}),true,false);
 // 空
 const sky=new T3.ShaderMaterial({side:T3.BackSide,depthWrite:false,fog:false,uniforms:{top:{value:new T3.Color()},low:{value:new T3.Color()},sun:{value:new T3.Vector3()},sc:{value:new T3.Color()},cl:{value:.5},ni:{value:0},uTime:U.uTime},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:NOISE+`varying vec3 d;uniform vec3 top,low,sun,sc;uniform float cl,ni,uTime;
// 絵本のような入道雲。もくもくの丸を寄せて、日の側を明るく
vec4 cum(float x,float y,float s,float cut,vec2 L,float P){float best=9.,lit=0.,hy=0.;float c=floor(x);for(int j=-1;j<2;j++){float id=c+float(j),ih=mod(id,P),h=h3(vec3(ih,s,1.7)),h2=h3(vec3(ih,s,9.3));if(h<cut)continue;float cx=id+.5+(h2-.5)*.5,b=.05+h2*.16,z=.55+.6*h,m=9.,l1=9.;for(int p=0;p<7;p++){float f=float(p)-3.,q=fract(h*37.7+float(p)*.618);vec2 o=vec2(cx+f*.155*z,b+(.115-abs(f)*.022+q*.05)*z),e=vec2(x,y)-o;float r=(.175-abs(f)*.026+q*.045)*z,dd=length(e)-r;m=min(m,dd);l1=min(l1,length(e+L*.085*z)-r);}m=max(m,b-y);if(m<best){best=m;lit=l1;hy=(y-b)/(.36*z);}}return vec4(best,lit,hy,1.);}
void main(){vec3 v=normalize(d);float h=max(v.y,0.);vec3 c=mix(low,top,pow(smoothstep(-.02,.75,h),.55));float s=max(dot(v,normalize(sun)),0.);c+=sc*(pow(s,900.)*(ni>.5?2.:9.)+pow(s,24.)*.22+pow(s,5.)*.12)*(1.-ni*.6);
 if(cl<.8&&v.y>.01){float az=atan(v.z,v.x)+uTime*.0009,sa=atan(sun.z,sun.x);float dz=mod(sa-az+3.1416,6.2832)-3.1416;vec2 LL=normalize(vec2(clamp(dz,-1.,1.),1.1));float y=asin(v.y);
  for(int i=0;i<2;i++){float P=i==0?18.:9.,k=P/6.2831853;vec4 q=cum(mod(az*k+P,P),(y-(i==0?.02:.13))*k,float(i)+3.,i==0?.2:.4-cl*.2,LL,P);float w=fwidth(y)*k+.004;float a=smoothstep(w,-w,q.x);vec3 sh=mix(mix(low,top,.42),vec3(.86,.9,1.),.35),hi=mix(vec3(2.3),sc*2.,.25);float t=smoothstep(-.03,.03,q.y);vec3 cc=mix(mix(sh,hi,.35+.35*clamp(q.z,0.,1.)),hi*1.12,t);cc=mix(cc,low,i==0?.3:.08);c=mix(c,cc*(ni>.5?.16:1.),a);}
  if(ni>.5){float t=h3(floor(v*230.));c+=step(.9975,t)*.9;}}
 else if(v.y>.015){vec2 p=v.xz/(v.y+.16);float n=fbm(vec3(p*1.5+uTime*.006,1.))*.75+vn(vec3(p*9.,3.))*.09+vn(vec3(p*22.,5.))*.04;float a=smoothstep(1.-cl,1.1-cl*.86,n+.2)*smoothstep(.015,.13,v.y);float l=smoothstep(.3,.85,fbm(vec3(p*1.5+sun.xz*.0004,1.)));vec3 cc=mix(vec3(1.08),mix(low,top,.3),smoothstep(.35,.75,l)*.6);cc=mix(cc,sc,.18);c=mix(c,cc*(ni>.5?.09:1.),a*.88);
  if(ni>.5){float t=h3(floor(v*230.));c+=step(.9975,t)*(1.-a)*.9;}}
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <encodings_fragment>
}`});
 const rim=new T3.MeshBasicMaterial({vertexColors:true,side:T3.BackSide,fog:true});rim.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n{vec3 n=normalize(normalMatrix*normal);mvPosition.xyz+=n*clamp(-mvPosition.z*.0021,.12,1.3);gl_Position=projectionMatrix*mvPosition;}');s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb=diffuseColor.rgb*vec3(.2,.15,.17)+vec3(.012,.007,.012);')};
 const face=map=>{const m=new T3.MeshStandardMaterial({map,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,roughness:.55,metalness:0,envMapIntensity:.4});m.userData.fa=1;return base(m,false,false)};
 return{U,rim,face,fur:base(std(),false,true,true),haze:base(std({fog:false}),false,true),town:base(std(),true,true),body:base(std(),false,true),ground:base(std(),false,true),leaf:leafM(),glow:base(new T3.MeshBasicMaterial({vertexColors:true}),true,false),see:m=>base(m,true,false),sky}};
