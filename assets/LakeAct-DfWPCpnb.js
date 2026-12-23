import{p as $,I as Ue,a as Wt,X as aa,a1 as Dt,T as Ve,M as P,O as sa,f as we,g as Lt,C as _t,e as He,i as Pe,j as Ht,k as se,s as Pt,W as ye,L as V,t as oe,H as xe,m as Ge,l as Q,Z as mt,K as gt,a5 as wt,am as ia,_ as yt,at as xt,ax as Te,ay as oa,n as kt,o as ra,b as p,az as ve,V as fe,h as Ze,aA as Y,aw as na,u as ha,y as H,a0 as R,v as We,aB as C,d as la,q as ua}from"./index-DpK6pIKs.js";import{B as Je,s as bt}from"./beat-DDw9-fxd.js";import{W as pe,o as ca,p as De,b as da,a as va,L as fa,c as j}from"./passage-6nSyv8jz.js";const U=360,pa=9.81,qe=36,Ne=3.4,St=1.5,zt=13,et=[1.1,3],tt=v=>{const t=Math.sin(v*127.1+311.7)*43758.5453123;return t-Math.floor(t)},ma=`
 attribute vec4 aDrop;attribute vec2 aBody;
 varying vec2 vQ;varying vec3 vWorld;varying float vFade;
 uniform vec3 uEye;uniform float uPixel;
 void main(){
  vec3 at=aDrop.xyz;vec3 look=normalize(vec3(uEye.x-at.x,0.0,uEye.z-at.z)),side=vec3(look.z,0.0,-look.x);
  // (never thinner than a pixel is wide: thinner, it is as much fainter)
  float far=length(uEye-at),thin=max(aBody.x,uPixel*far*.62);
  vFade=min(aBody.x/thin,1.0);
  // (a drop is drawn out by its own speed over the time a shutter stands open)
  vQ=position.xy*2.0;vWorld=at+side*position.x*2.0*thin+vec3(0.0,1.0,0.0)*position.y*2.0*(aBody.x+aDrop.w);
  gl_Position=aBody.x>0.0?projectionMatrix*viewMatrix*vec4(vWorld,1.0):vec4(2.0,2.0,2.0,1.0);
 }`,ga=v=>`
 uniform vec3 uEye;uniform float uClip;varying vec2 vQ;varying vec3 vWorld;varying float vFade;
 ${v}
 void main(){
  if(vWorld.y<0.0)discard;
  float r=dot(vQ,vQ);if(r>1.0)discard;
  // a drop is a lens: it holds the sky upside down, bright below, dark above, and a spark where the light comes in
  vec3 v=normalize(vWorld-uEye);
  vec3 lit=mix(skyAt(vec3(v.x,.30,v.z),4.0)*.55,skyAt(vec3(v.x,.10,v.z),4.0)*1.9,smoothstep(.5,-.7,vQ.y));
  float a=(1.0-r*r)*vFade*.9;
  gl_FragColor=vec4(hazed(lit,length(vWorld-uEye))*a,a);
 }`;class wa{mesh;rings=Array.from({length:qe},()=>new $(0,0,99,0));drop=new Ue(new Float32Array(U*4),4);body=new Ue(new Float32Array(U*2),2);at=new Float32Array(U*3);speed=new Float32Array(U*3);size=new Float32Array(U);next=0;ring=0;seed=1;since=0;threads;late;constructor(t,i,a){this.threads=Array.from({length:a},(u,e)=>Array.from({length:zt},(s,o)=>{const h=(o+.15+.7*tt(e*31+o))/zt*2-1;return{at:Math.sign(h)*Math.pow(Math.abs(h),1.35)*.74,period:.17+.34*tt(e*17+o+50),own:tt(e*13+o+90),given:0}})),this.late=Array.from({length:a},(u,e)=>({next:2.2+e*.7}));const n=new Wt,r=new aa;r.setAttribute("position",new Dt([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),n.setAttribute("position",r.getAttribute("position")),n.setIndex([0,1,2,0,2,3]),n.instanceCount=U,this.drop.setUsage(Ve),this.body.setUsage(Ve),n.setAttribute("aDrop",this.drop),n.setAttribute("aBody",this.body),this.mesh=new P(n,t(ma,ga(i),{uPixel:{value:.001}},{transparent:!0,depthWrite:!1,blending:_t,blendEquation:Lt,blendSrc:we,blendDst:sa})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8}chance(){return this.seed=this.seed*16807%2147483647,this.seed/2147483647}let_(t,i,a,n,r,u,e){const s=this.next;this.next=(s+1)%U,this.at.set([t,i,a],s*3),this.speed.set([n,r,u],s*3),this.size[s]=e}meets(t){const i=this.at[t*3],a=this.at[t*3+2],n=this.size[t],r=-this.speed[t*3+1];if(this.size[t]=0,(n>.0035&&(this.since>.13||n>.011)||n<=.0035&&this.chance()<.2)&&(n>.0035&&(this.since=0),this.rings[this.ring].set(i,a,0,Math.min(1,n/.0105)*Math.min(1,r/1.6)),this.ring=(this.ring+1)%qe),n<=.0035)return;const u=n>.011,e=(u?5:2)+Math.floor(this.chance()*3);u&&this.let_(i,.004,a,0,1.75+.35*this.chance(),0,.006);for(let s=0;s<e;s++){const o=this.chance()*6.283,h=.1+.28*this.chance();this.let_(i,.004,a,Math.cos(o)*h,(.6+(u?1.3:.7)*this.chance())*Math.min(1,r/1.7),Math.sin(o)*h,.0026+9e-4*this.chance())}}step(t,i,a){if(a){this.size.fill(0);for(const u of this.rings)u.z=99;this.write();return}const n=Math.max(1,Math.ceil(t/.012)),r=Math.min(t,.1)/n;for(let u=0;u<n;u++){this.since+=r;for(const e of this.rings)e.z+=r;for(let e=0;e<U;e++)if(!(this.size[e]<=0)){this.speed[e*3+1]-=pa*r;for(let s=0;s<3;s++)this.at[e*3+s]+=this.speed[e*3+s]*r;this.at[e*3+1]<=0&&this.meets(e)}i.forEach((e,s)=>{const o=this.late[s];if(e.free<=0)o.next=2.2+s*.7;else if(e.free>o.next){o.next=e.free+et[0]+(et[1]-et[0])*this.chance();const h=(this.chance()-.5)*.34*e.wide,l=e.centre.clone().addScaledVector(e.right,h).addScaledVector(e.up,-e.high*.43+.01);this.let_(l.x,l.y,l.z,0,0,0,.0125+.0035*this.chance())}for(const h of this.threads[s]){if(e.free<=0){h.given=0;continue}const l=Math.max(e.free-(n-1-u)*r,0),m=(St*(1-Math.exp(-l/St))+1.1*(1-Math.exp(-l/.3)))/h.period+h.own;for(;h.given<Math.floor(m);){h.given++;const w=h.at*e.wide*.5+(this.chance()-.5)*.012,k=Math.min(Math.abs(h.at)/.86,1),b=-e.high*.43*Math.pow(Math.max(1-Math.pow(k,e.power),0),1/e.power)+.012,S=e.centre.clone().addScaledVector(e.right,w).addScaledVector(e.up,b);S.y>.01&&this.let_(S.x,S.y,S.z,0,0,0,.0062+.0036*this.chance())}}})}this.write()}write(){const t=this.drop.array,i=this.body.array;for(let a=0;a<U;a++)t[a*4]=this.at[a*3],t[a*4+1]=this.at[a*3+1],t[a*4+2]=this.at[a*3+2],t[a*4+3]=Math.abs(this.speed[a*3+1])/110,i[a*2]=this.size[a];this.drop.needsUpdate=!0,this.body.needsUpdate=!0}}const ya=`
 uniform vec4 uRings[${qe}];uniform float uRinging;
 vec2 ringed(vec2 p){
  vec2 n=vec2(0.0);
  if(uRinging<.5)return n;
  for(int i=0;i<${qe};i++){
   vec4 g=uRings[i];if(g.z>${Ne.toFixed(2)})continue;
   vec2 q=p-g.xy;float r=length(q),front=.05+.66*g.z,off=r-front;
   if(off>.18||off<-1.25)continue;
   float train=smoothstep(.18,.0,off)*exp(off*2.6)*smoothstep(-1.25,-.9,off);
   n+=q/max(r,.02)*sin(off*21.0)*train*exp(-g.z*.80)/sqrt(1.0+r*1.8)*g.w*smoothstep(${Ne.toFixed(2)},${(Ne-1).toFixed(2)},g.z);
  }
  return n;
 }
`,z=1500,Mt=520,xa=55e-6,O=.0086,me=.3,Gt=.575,ka=`
 attribute vec4 aDrop;attribute vec4 aMore;
 uniform float uPaneAspect,uPaneHeight;
 varying vec2 vQ;varying vec4 vDrop;varying vec4 vMore;
 void main(){
  vQ=position.xy;vDrop=aDrop;vMore=aMore;
  // (the least of them is still a point of the picture across, or it would come and go between the points)
  vDrop.z=max(aDrop.z,1.15/uPaneHeight);
  // (a drop that runs is drawn out along its way)
  vec2 reach=vDrop.z/${Gt.toFixed(3)}*vec2(1.0,aMore.x)*1.12;
  vec2 at=aDrop.xy+position.xy*reach+vec2(0.0,(aMore.x-1.0)*vDrop.z*.55);
  gl_Position=vec4(at.x/uPaneAspect*2.0-1.0,at.y*2.0-1.0,0.0,1.0);
 }
`,ba=`
 varying vec2 vQ;varying vec4 vDrop;varying vec4 vMore;
 void main(){
  vec2 q=vQ*1.12;
  // a drop on a pane hangs: it is fuller below, and a running one tapers upward
  float hang=vMore.y;
  q.x*=1.0+hang*q.y*.42;q.y+=hang*.10*(1.0-q.y*q.y);
  // and it is no circle: it sits as the glass lets it
  float turn=atan(q.y,q.x),seed=vDrop.w*6.2831853;
  float rim=1.0+vMore.z*(.60*sin(turn*2.0+seed*3.0)+.45*sin(turn*3.0+seed*7.0)+.30*sin(turn*5.0+seed*13.0));
  float d=length(q)/rim;
  if(d>=1.0)discard;
  float k=1.0-d*d,hill=k*k*k*vMore.w;
  // the way this point of the drop throws the sight: outward from its middle, the more the nearer its edge
  float e=min(d/${Gt.toFixed(3)},1.25);
  vec2 thrown=normalize(q+1e-5)*e*(.62+.60*e*e)*(.62+.55*fract(vDrop.w*17.0));
  gl_FragColor=vec4(hill,hill*thrown,hill*vDrop.z);
 }
`,Sa=`
 uniform sampler2D tRain;uniform float uRainAspect,uRainHeight;
 // seen: the scene (sharp, with its pyramid); col: the scene as the eye has it at this point (out of focus or not);
 // shown: how plainly the drops are seen; soft: how far out of focus the pane itself is (levels of its pyramid)
 vec3 rained(sampler2D seen,vec3 col,vec2 uv,float shown,float soft){
  vec4 f=textureLod(tRain,uv,soft);
  float edge=max(fwidth(f.r),.02)*(1.0+soft);
  if(f.r<${(me*.35).toFixed(3)}||shown<=0.0)return col;
  float cover=smoothstep(${me.toFixed(2)}-edge,${me.toFixed(2)}+edge,f.r);
  vec2 thrown=f.gb/f.r;float size=f.a/f.r;
  // the whole scene, small and upside down: what is above shows in the drop's lower half
  // (a lens of so short a focus takes in far more than the frame holds: what lies beyond the frame is what the frame has at its edge)
  const float REACH=.95;
  vec2 at=uv-thrown*REACH*vec2(1.0/uRainAspect,1.0);
  float lod=clamp(log2(REACH/max(size,.0005))-1.4,0.0,8.0);
  vec3 through=textureLod(seen,clamp(at,.004,.996),lod).rgb;
  // at its very edge the sight is thrown wider than there is anything to see, and the drop is dark there
  through*=1.0-.60*(1.0-smoothstep(0.0,.20,smoothstep(${me.toFixed(2)},${(me*2.1).toFixed(2)},f.r)));
  // a drop gathers the light of all it shows: brighter than the glass about it
  through*=1.22;
  return mix(col,through,cover*shown);
 }
`;class za{x=new Float32Array(z);y=new Float32Array(z);r=new Float32Array(z);seed=new Float32Array(z);run=new Float32Array(z);age=new Float32Array(z);stuck=new Float32Array(z);gone=new Float32Array(z);into=new Int16Array(z);join=new Float32Array(z);n=0;aspect=0;owed=0;state=12345;drop=new Ue(new Float32Array(z*4),4);more=new Ue(new Float32Array(z*4),4);geometry=new Wt;material=new He({vertexShader:ka,fragmentShader:ba,uniforms:{uPaneAspect:{value:1},uPaneHeight:{value:900}},depthTest:!1,depthWrite:!1,transparent:!0,blending:_t,blendEquation:Lt,blendSrc:we,blendDst:we,blendSrcAlpha:we,blendDstAlpha:we});scene=new Pe;camera=new Ht(-1,1,1,-1,0,1);target=null;constructor(){const t=new se(2,2);this.geometry.index=t.index,this.geometry.setAttribute("position",t.getAttribute("position")),this.drop.setUsage(Ve),this.more.setUsage(Ve),this.geometry.setAttribute("aDrop",this.drop),this.geometry.setAttribute("aMore",this.more),this.geometry.instanceCount=0;const i=new P(this.geometry,this.material);i.frustumCulled=!1,this.scene.add(i)}random(){return this.state=Math.imul(this.state,1664525)+1013904223>>>0,this.state/4294967296}size(){const t=this.random();return .0021+.006*Math.pow(t,2.3)}add(t,i,a,n=9){if(this.n>=z)return-1;const r=this.n++;return this.x[r]=t,this.y[r]=i,this.r[r]=a,this.seed[r]=this.random(),this.run[r]=0,this.age[r]=n,this.stuck[r]=0,this.gone[r]=0,this.into[r]=-1,this.join[r]=0,r}remove(t){const i=--this.n;t!==i&&(this.x[t]=this.x[i],this.y[t]=this.y[i],this.r[t]=this.r[i],this.seed[t]=this.seed[i],this.run[t]=this.run[i],this.age[t]=this.age[i],this.stuck[t]=this.stuck[i],this.gone[t]=this.gone[i],this.into[t]=this.into[i],this.join[t]=this.join[i]);for(let a=0;a<this.n;a++)this.into[a]===i?this.into[a]=t===i?-1:t:this.into[a]===t&&(this.into[a]=-1)}touching(t,i,a,n=-1){let r=-1,u=1e9;for(let e=0;e<this.n;e++){if(e===n||this.into[e]>=0)continue;const s=this.x[e]-t,o=this.y[e]-i,h=(this.r[e]+a)*.92;if(Math.abs(o)>h||Math.abs(s)>h)continue;const l=s*s+o*o;l<h*h&&l<u&&(u=l,r=e)}return r}settle(t,i){this.n=0,this.aspect=t,this.owed=0,this.state=12345;const a=Math.min(z-80,Math.round(Mt*t*i));for(let n=0;this.n<a&&n<a*4;n++){const r=this.size()*(.55+.45*this.random()),u=this.random()*t,e=this.random();this.touching(u,e,r*1.6)<0&&this.add(u,e,r)}}step(t,i,a,n){if((Math.abs(i-this.aspect)>.02||this.n===0&&(a>.5||n))&&this.settle(i,a),this.aspect=i,n)return;const r=32,u=Mt*i*a;for(this.owed+=t*Math.max(u/r,(u-this.n)*.55);this.owed>=1;){this.owed-=1;const e=this.random()<.012?O*(1.02+.25*this.random()):this.size(),s=this.random()*i,o=this.random()*1.04,h=this.touching(s,o,e);if(h>=0){const l=this.r[h],m=l*l*l+e*e*e,w=e*e*e/m;this.x[h]+=(s-this.x[h])*w,this.y[h]+=(o-this.y[h])*w,this.r[h]=Math.cbrt(m),this.age[h]=Math.min(this.age[h],.06)}else this.add(s,o,e,0)}for(let e=this.n-1;e>=0;e--){this.age[e]+=t;const s=this.into[e];if(s>=0){this.join[e]+=t/.14;const o=Math.min(this.join[e],1);if(this.x[e]+=(this.x[s]-this.x[e])*o*.5,this.y[e]+=(this.y[s]-this.y[e])*o*.5,o>=1){const h=this.r[s]**3+this.r[e]**3;this.r[s]=Math.cbrt(h),this.age[s]=Math.min(this.age[s],.08),this.remove(e)}continue}if(this.r[e]-=xa*t*(this.r[e]<.0022?1.5:1),this.r[e]<7e-4){this.remove(e);continue}if(this.r[e]>O||this.run[e]>0){if(this.stuck[e]>0)this.stuck[e]-=t,this.run[e]*=Math.exp(-t*14);else{const l=.07+34*(this.r[e]-O*.82);this.run[e]+=(Math.max(l,.03)-this.run[e])*(1-Math.exp(-t*3.2)),this.random()<t*(this.r[e]>O*1.25?.7:1.9)&&(this.stuck[e]=.1+.55*this.random())}const o=this.run[e]*t;this.y[e]-=o,this.x[e]+=(this.random()-.5)*o*.55,this.gone[e]+=o;const h=this.touching(this.x[e],this.y[e]-this.r[e]*.4,this.r[e],e);if(h>=0&&this.r[h]<=this.r[e]*1.15&&(this.into[h]=e,this.join[h]=0),this.gone[e]>this.r[e]*(2.6+2.2*this.random())&&this.r[e]>O*.6){const l=this.r[e]*(.16+.16*this.random());this.add(this.x[e]+(this.random()-.5)*this.r[e]*.5,this.y[e]+this.r[e]*1.5,l,0),this.r[e]=Math.cbrt(Math.max(this.r[e]**3-l**3*1.5,1e-12)),this.gone[e]=0}if(this.r[e]<O*.72&&this.stuck[e]<=0&&(this.run[e]*=Math.exp(-t*6),this.run[e]<.004&&(this.run[e]=0)),this.y[e]<-.03){this.remove(e);continue}}}}draw(t,i,a){(!this.target||this.target.width!==i||this.target.height!==a)&&(Pt(this.target),this.target=new ye(i,a,{type:xe,minFilter:oe,magFilter:V,generateMipmaps:!0,depthBuffer:!1,stencilBuffer:!1}));const n=this.drop.array,r=this.more.array;for(let s=0;s<this.n;s++){const o=this.age[s],h=o<.5?1-Math.exp(-o*26)*Math.cos(o*38):1,l=Math.min(this.run[s]/.22,1),m=Math.min(this.r[s]/O,1.3);n[s*4]=this.x[s],n[s*4+1]=this.y[s],n[s*4+2]=this.r[s]*(.25+.75*h),n[s*4+3]=this.seed[s],r[s*4]=1+.85*l,r[s*4+1]=.25+.75*m*m+.5*l,r[s*4+2]=.1+.07*m+.11*(this.seed[s]*7%1),r[s*4+3]=this.into[s]>=0?1-.5*Math.min(this.join[s],1):1}this.drop.needsUpdate=!0,this.more.needsUpdate=!0,this.geometry.instanceCount=this.n,this.material.uniforms.uPaneAspect.value=i/a,this.material.uniforms.uPaneHeight.value=a;const u=t.getRenderTarget(),e=t.autoClear;return t.setRenderTarget(this.target),t.autoClear=!1,t.setClearColor(0,0),t.clear(!0,!1,!1),t.render(this.scene,this.camera),t.autoClear=e,t.setRenderTarget(u),this.target.texture}get count(){return this.n}async compile(t){await Ge(t,this.scene,this.camera)}dispose(){this.geometry.dispose(),this.material.dispose(),this.target?.dispose()}}const ie={half:1.151917,low:-.017453,high:.715585,white:12,sky:"/relay/textures/stage/lake-sky.webp",env:"/relay/textures/stage/lake-env.webp"},ke=`
 uniform sampler2D tSky,tEnv,tNoise;
 uniform float uTime,uFog,uSkyKeep;uniform vec3 uFogTint,uSkyTint;
 const float SKY_HALF=${ie.half.toFixed(6)},SKY_LOW=${ie.low.toFixed(6)},SKY_HIGH=${ie.high.toFixed(6)},SKY_WHITE=${ie.white.toFixed(1)};
 vec3 skyGrade(vec3 stored){
  vec3 lin=SKY_WHITE*pow(stored,vec3(2.2));
  float lum=dot(lin,vec3(.2126,.7152,.0722));
  return mix(vec3(lum),lin,uSkyKeep)*uSkyTint;
 }
 // (the hour's own darkening toward the top of the sky)
 float skyHigh(float el){return mix(1.0,.74,smoothstep(.09,.42,el));}
 // the sky in a direction; soft: how far out of focus (levels of the picture's pyramid)
 vec3 skyAt(vec3 d,float soft){
  float az=atan(d.x,-d.z),el=atan(d.y,length(d.xz));
  // the whole sky, blurred: what the window does not hold
  vec3 wide=texture2D(tEnv,vec2(az/6.2831853+.5,clamp(el/1.5707963,.004,.996))).rgb;
  vec2 uv=vec2(az/(2.0*SKY_HALF)+.5,(el-SKY_LOW)/(SKY_HIGH-SKY_LOW));
  float inside=smoothstep(.5,.44,abs(uv.x-.5))*smoothstep(1.0,.86,uv.y);
  if(inside<=0.0)return skyGrade(wide)*skyHigh(el);
  vec3 near=textureLod(tSky,clamp(uv,vec2(.001,.012),vec2(.999,.999)),soft).rgb;
  return skyGrade(mix(wide,near,inside))*skyHigh(el);
 }
 // the sky in a direction as water shows it while a shutter stands open: drawn out up and down by so much (radians), hardly at all aside
 vec3 skyDrawn(vec3 d,float tall){
  float az=atan(d.x,-d.z),el=atan(d.y,length(d.xz));
  vec3 wide=textureLod(tEnv,vec2(az/6.2831853+.5,clamp(el/1.5707963,.004,.996)),0.0).rgb;
  vec2 uv=vec2(az/(2.0*SKY_HALF)+.5,(el-SKY_LOW)/(SKY_HIGH-SKY_LOW));
  float inside=smoothstep(.5,.44,abs(uv.x-.5))*smoothstep(1.0,.86,uv.y);
  float reach=tall/(SKY_HIGH-SKY_LOW);
  vec3 near=textureGrad(tSky,clamp(uv,vec2(.001,.012),vec2(.999,.999)),vec2(reach*.04,0.0),vec2(0.0,reach)).rgb;
  return skyGrade(mix(wide,near,inside))*skyHigh(el);
 }
 // the air over the water: it closes in with distance
 vec3 hazed(vec3 col,float dist){return mix(uFogTint,col,exp(-dist*uFog));}
`;function Ma(v){return{tSky:{value:null},tEnv:{value:null},tNoise:{value:v},uTime:{value:0},uFog:{value:0},uFogTint:{value:new Q(.5,.55,.74)},uSkyKeep:{value:.15},uSkyTint:{value:new Q(.0492,.081,.2218)}}}async function Aa(v,t){const[i,a]=await Promise.all([mt(ie.sky),mt(ie.env)]);return i.colorSpace=gt,i.wrapS=i.wrapT=wt,i.generateMipmaps=!0,i.minFilter=oe,i.magFilter=V,i.anisotropy=8,i.needsUpdate=!0,a.colorSpace=gt,a.wrapS=ia,a.wrapT=wt,a.generateMipmaps=!1,a.minFilter=V,a.magFilter=V,a.needsUpdate=!0,await yt(v,i),await yt(v,a),t.tSky.value=i,t.tEnv.value=a,[i,a]}function Fa(){const v=[],t=(e,s)=>{e.setAttribute("aPart",new Dt(new Float32Array(e.getAttribute("position").count).fill(s),1)),v.push(e.index?e.toNonIndexed():e)};for(const e of[-1,1]){const s=new xt(.365,.435,9.16,32,8);s.translate(0,(6.76+2.4)/2-2.4,0),s.rotateZ(e*.03),s.translate(e*2.6,0,0),t(s,0);const o=new xt(.452,.47,1.25,32,1);o.translate(0,.12,0),o.rotateZ(e*.03),o.translate(e*2.6,0,0),t(o,1);for(const h of[-1,1]){const l=new Te(.16,.2,.44);l.translate(e*(2.6-.19)+h*.47,5.93,0),t(l,0)}}t(new Te(8.3,.45,.3).translate(0,5.665,0),0),t(new Te(.7,.86,.24).translate(0,6.3,0),0);const r=(e,s,o,h,l,m)=>{const w=new Te(e,s,o,56,1,1),k=w.getAttribute("position");for(let b=0;b<k.count;b++){const S=k.getX(b),q=Math.abs(S)/(e/2),X=k.getY(b)>0?1:1-.34*s/e*2;k.setXYZ(b,S*X,k.getY(b)+h+l*Math.pow(q,2.4),k.getZ(b))}w.computeVertexNormals(),t(w,m)};r(8.55,.42,.5,6.93,.3,0),r(9.36,.34,.7,7.31,.44,0),r(9.56,.12,.82,7.54,.47,2);const u=oa(v,!1);for(const e of v)e.dispose();return u.computeBoundingSphere(),u}const Ba="varying vec3 vDir;void main(){vec4 v=inverse(projectionMatrix)*vec4(position.xy,1.0,1.0);vDir=transpose(mat3(viewMatrix))*(v.xyz/v.w);gl_Position=vec4(position.xy,1.0,1.0);}",Ea=`
 uniform float uClip;
 varying vec3 vDir;
 ${ke}
 void main(){
  vec3 d=normalize(vDir);
  gl_FragColor=vec4(hazed(skyAt(vec3(d.x,abs(d.y)+1e-4,d.z),0.0),20.0),0.0);
 }
`,Ra=`
 attribute float aPart;
 varying vec3 vN,vWorld;varying float vPart;
 void main(){vec4 w=modelMatrix*vec4(position,1.0);vWorld=w.xyz;vN=normalize(mat3(modelMatrix)*normal);vPart=aPart;gl_Position=projectionMatrix*viewMatrix*w;}
`,Ca=`
 uniform vec3 uEye;uniform float uClip;
 varying vec3 vN,vWorld;varying float vPart;
 ${ke}
 void main(){
  if(uClip>.5&&vWorld.y<0.0)discard;
  vec3 n=normalize(vN),v=normalize(vWorld-uEye);
  // old wood, black with the wet, standing against the light: a shape cut out of the sky
  vec3 wood=vPart<.5?vec3(.030,.014,.012):vec3(.008,.008,.010);
  // (wetter and darker at the foot, where the lake has been at it)
  wood*=.45+.55*smoothstep(0.0,1.8,vWorld.y);
  // lit by the whole sky, most from above; and wet wood mirrors the sky where the eye glances along it
  vec3 light=skyAt(vec3(n.x,abs(n.y)*.6+.35,n.z),5.0)*(.55+.45*n.y);
  float glance=1.0-max(dot(n,-v),0.0);glance*=glance*glance;
  vec3 r=reflect(v,n);
  vec3 col=wood*light*2.2+skyAt(vec3(r.x,abs(r.y)+1e-4,r.z),3.0)*(.012+.30*glance*glance+.05*max(n.y,0.0));
  gl_FragColor=vec4(hazed(col,length(vWorld-uEye)),1.0);
 }
`,Nt=`
 // the slab is a sheet of glass, not a stone: its edge is rounded over this much of its lesser side
 const float EDGE=.052;
 // the outline: a stone of glass, worn round. Between an oval and a slab (x: how square), heavier to one side (y, toward the bearing w)
 // and leaning a little (z); p in metres about its middle; the result is how far outside it p lies
 float outline(vec2 p,vec2 size,vec4 shape){
  vec2 u=p/(size*.5);
  float th=atan(u.y,u.x),n=shape.x;
  float R=pow(pow(abs(cos(th)),n)+pow(abs(sin(th)),n),-1.0/n);
  R*=1.0+shape.y*cos(th-shape.w)+shape.z*cos(2.0*th-2.0*shape.w+1.0);
  return (length(u)-R*.86)*min(size.x,size.y)*.5;
 }
 // where in its world's picture the point p of the slab looks (the world lies behind the face, and is as much of it as the slab's shape lets in)
 // (aim: the place of the picture its middle looks at, and how much nearer than the whole it is shown)
 vec2 inWorld(vec2 p,vec2 size,vec2 shift,vec3 aim){
  const float ASPECT=.72;
  float span=min(.84,.90*ASPECT*size.y/size.x)/aim.z;
  return vec2((p.x/size.y*span+shift.x)/ASPECT,p.y/size.y*span+shift.y)+aim.xy;
 }
`,Ta=`
 uniform vec3 uCentre,uRight,uUp;uniform vec3 uQuad;
 varying vec3 vWorld;varying vec2 vP;
 void main(){
  // (the quad reaches below the slab: the water that falls from its lower edge is drawn there)
  vP=vec2(position.x*uQuad.x,position.y*uQuad.y+uQuad.z);
  vWorld=uCentre+uRight*vP.x+uUp*vP.y;
  gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.0);
 }
`,Wa=`
 uniform sampler2D tWorld;
 uniform float uHas,uLight,uClip,uGain,uFilm,uDry,uSince,uSeed,uHover,uNamed,uGone,uDark;
 uniform sampler2D tBeyond;uniform vec4 uPane;uniform vec2 uFrame;
 uniform vec3 uEye,uRight,uUp,uFace,uAim;uniform vec2 uSizeB,uLit;uniform vec4 uShape;
 varying vec3 vWorld;varying vec2 vP;
 ${ke}
 ${Nt}
 float hash1(float x){return fract(sin(x*127.1+uSeed*311.7)*43758.5453123);}
 // what lies in a direction about the slab: the sky; or, under the level, the lake with the sky in it, as dark as water is when looked down into
 vec3 about(vec3 d,float soft){
  vec3 s=skyAt(vec3(d.x,abs(d.y)+1e-4,d.z),soft);
  return d.y>=0.0?s:s*mix(.80,.03,smoothstep(0.0,.42,-d.y));
 }
 // the water still on the face, how thick it lies at a point: a sheet at first, which leaves the top of the slab first, its lower edge
 // a ragged line going down; what the sheet leaves are threads that wander down the glass and break into beads
 float film(vec2 p){
  float ragged=textureLod(tNoise,vec2(p.x*.21+uSeed,uSince*.05),0.0).r+.5*textureLod(tNoise,vec2(p.x*.9-uSeed,uSince*.11+.3),0.0).r;
  float line=uSizeB.y*(.62-uDry*1.45)+.42*(ragged-.75);
  float under=smoothstep(.05,-.22,p.y-line);
  float sheet=(textureLod(tNoise,vec2(p.x*.33+uSeed,p.y*.075+uSince*.21),0.0).r*.6+textureLod(tNoise,vec2(p.x*.9-uSeed,p.y*.19+uSince*.36),0.0).r*.4)*under;
  // (and where the sheet ends the water stands a little higher, as water does at its edge)
  sheet+=.55*smoothstep(.09,.0,abs(p.y-line-.02))*step(uDry,.98)*smoothstep(0.0,.06,uDry);
  float wander=(textureLod(tNoise,vec2(p.y*.11+uSeed*5.0,.37),0.0).r-.5)*.38+(textureLod(tNoise,vec2(p.y*.47-uSeed,.71),0.0).r-.5)*.06;
  float lane=textureLod(tNoise,vec2((p.x+wander)*.52+uSeed*3.0,.13),0.0).r;
  float beads=smoothstep(.30,.58,textureLod(tNoise,vec2(p.x*.23+uSeed,p.y*.33+uSince*.26),0.0).r);
  float thread=smoothstep(.030,.006,abs(lane-.5))*beads*(1.0-under)*smoothstep(-.5,.3,line-p.y+.4);
  return uFilm*(sheet+thread*.7);
 }
 void main(){
  if(vWorld.y<0.0)discard;
  vec2 p=vP;
  float d=outline(p,uSizeB,uShape),soft=max(fwidth(d),1e-4);
  vec3 v=normalize(vWorld-uEye);float dist=length(vWorld-uEye);
  // (how fast the world's picture goes by under a pixel: taken here, before the ways part)
  vec2 flat_=inWorld(p,uSizeB,vec2(0.0),uAim),gx=dFdx(flat_),gy=dFdy(flat_);
  if(d>soft)discard;
  // ── the slab ──
  // the rounded edge: a quarter-round, this wide; fall is how far the face has fallen away (0 on the flat, 1 at the outline)
  float wide=EDGE*min(uSizeB.x,uSizeB.y),e=1.0-clamp(-d/wide,0.0,1.0),fall=1.0-sqrt(max(1.0-e*e,0.0));
  vec2 g=vec2(outline(p+vec2(.004,0.0),uSizeB,uShape)-d,outline(p+vec2(0.0,.004),uSizeB,uShape)-d);g/=max(length(g),1e-5);
  // the water on the face bends the sight as it runs
  float f0=uFilm>.003?film(p):0.0;
  vec2 run=uFilm>.003?vec2(film(p+vec2(.012,0.0))-f0,film(p+vec2(0.0,.012))-f0)/.012:vec2(0.0);
  vec3 nl=normalize(vec3(g*e/sqrt(max(1.0-e*e,.02))-clamp(run*.016,-.55,.55),1.0));
  vec3 n=normalize(uRight*nl.x+uUp*nl.y+uFace*nl.z);
  vec3 vl=vec3(dot(v,uRight),dot(v,uUp),dot(v,uFace));
  // behind it: the lake, bent by the glass
  vec3 rd=refract(v,n,.75);
  vec3 through=about(rd,3.0)*vec3(.80,.90,1.0);
  // in it: a world of its own, seen as through a window (it lies behind the face, and shifts as the eye does);
  // the rounded edge bends the sight into it, the colours apart
  vec2 shift=vl.xy/max(-vl.z,.25)*.10,bend=-g*wide*1.7*fall-run*.0035;
  // (where the edge folds the picture over on itself, the glass smears it rather than combs it)
  float smear=exp2(2.0*smoothstep(.25,.65,e)+1.2*min(f0,1.0));
  vec3 world=vec3(textureGrad(tWorld,inWorld(p+bend*.95,uSizeB,shift,uAim),gx*smear,gy*smear).r,textureGrad(tWorld,inWorld(p+bend,uSizeB,shift,uAim),gx*smear,gy*smear).g,textureGrad(tWorld,inWorld(p+bend*1.06,uSizeB,shift,uAim),gx*smear,gy*smear).b)*uGain;
  // gone into, it is no longer a picture in the glass but what lies behind the glass: the same world, laid out for all that is seen of it
  vec3 beyond=vec3(0.0);
  if(uGone>0.0){
   vec2 q=(gl_FragCoord.xy/uFrame-uPane.xy)/(uPane.zw-uPane.xy)+bend/uSizeB*(1.0-smoothstep(.06,.40,uGone));
   beyond=texture2D(tBeyond,clamp(q,.001,.999)).rgb;
   world=mix(world,beyond,smoothstep(.02,.26,uGone));
  }
  // (toward its foot the glass is thick, and dark: its name is cut there)
  world*=1.0-.90*uNamed*smoothstep(-.17,-.35,p.y/uSizeB.y);
  float lit=uHas*uLight;
  vec3 col=mix(through,world,lit);
  // glass, and wet: it mirrors the sky, most where the eye glances along it
  float glance=1.0-max(dot(n,-v),0.0);float F=.035+.965*glance*glance*glance*glance*glance;
  vec3 r=reflect(v,n);
  col=col*(1.0-F*.85)+about(r,2.0)*F*(1.1+.5*min(f0,1.0));
  // lit through its edge: the pale sky behind it comes out through the rounded edge as a thin bright line, most where the edge faces that sky;
  // and the light of the world inside gathers there too
  float rim=smoothstep(.80,.985,e);rim*=rim;
  float facing=.5+.5*dot(g,uLit),f3=facing*facing*facing,back=(1.0-facing)*(1.0-facing);
  vec3 inner=textureLod(tWorld,inWorld(p-g*wide*2.5,uSizeB,vec2(0.0),uAim),4.6).rgb*uGain,glow=skyAt(vec3(-uFace.x,.14,-uFace.z),4.0);
  col+=glow*2.6*(f3*rim+.14*f3*e*e*e*e)+inner*lit*(.25+.85*back)*rim;
  // (the pointer on it: a lamp behind it, as behind the paper of the relief)
  col+=vec3(1.05,.62,.26)*uHover*(rim*.9+.20*e*e*e);
  // and its back edge shows through, bent, as a second and fainter line inside the first, on the side away from the light
  col+=glow*1.5*smoothstep(0.0,.07,e)*smoothstep(.20,.07,e)*back*.22;
  // where it stands in the lake the water climbs it a finger's breadth
  col+=glow*exp(-vWorld.y*vWorld.y/.0005)*.30*(.4+1.2*textureLod(tNoise,vec2(p.x*.7+uSeed,uSince*.4),0.0).r);
  col=mix(hazed(col,dist),beyond,smoothstep(.55,.95,uGone));
  // (into the ring, and through it into the dark the film begins from)
  col=mix(col,vec3(.0018,.0052,.0056),uDark);
  gl_FragColor=vec4(col,smoothstep(soft,-soft,d));
 }
`,Ie=.049,Da=`
 uniform sampler2D tMirror,tDepth;uniform float uHorizon,uTanV,uTanH,uSpan,uEyeHeight;uniform vec2 uRange;
 varying vec2 vUv;
 // how far off over the water the thing is that the picture from under it has at this place
 float away(vec2 uv,float aside){
  float z=textureLod(tDepth,uv,0.0).r;
  return uRange.x*uRange.y/(uRange.y-z*(uRange.y-uRange.x))*aside;
 }
 void main(){
  float aside=sqrt(1.0+(vUv.x*2.0-1.0)*(vUv.x*2.0-1.0)*uTanH*uTanH);
  float down=(vUv.y-uHorizon)*2.0*uTanV/aside;
  if(down<=.0005){gl_FragColor=vec4(0.0);return;}
  float slant=atan(down),here=uEyeHeight/down;
  vec4 sum=vec4(0.0);float all=0.0;
  for(int k=0;k<12;k++){
   float tk=-1.5+float(k)*.4,tilt=${Ie.toFixed(4)}*tk,w=exp(-tk*tk*.5)*max(slant+tilt,0.0);
   all+=w;
   if(w<=0.0)continue;
   float rise=tan(max(slant+2.0*tilt,.004));
   float x=.12;
   for(int j=0;j<14;j++){
    float row=uHorizon+aside*(x*rise+uEyeHeight)/(here+x)/(2.0*uTanV);
    if(row>=1.0)break;
    float d=away(vec2(vUv.x,row),aside);
    if(d<here+x&&d>here+.02){
     // (something stands this side of where the sight has got to: the place of it the sight met)
     float gap=d-here,met=uHorizon+aside*(gap*rise+uEyeHeight)/d/(2.0*uTanV);
     if(met<1.0&&abs(away(vec2(vUv.x,met),aside)-d)<.6+.04*d){
      float tall=max(aside*gap*${(Ie*.8).toFixed(4)}*(1.0+rise*rise)/d/(2.0*uTanV),.0025);
      sum+=textureGrad(tMirror,vec2(vUv.x,met),vec2(tall*uSpan*.125,0.0),vec2(0.0,tall))*w;
      break;
     }
    }
    x*=1.6;
   }
  }
  gl_FragColor=sum/max(all,1e-5);
 }
`,La="varying vec3 vWorld;varying vec4 vClip;void main(){vec4 w=modelMatrix*vec4(position,1.0);vWorld=w.xyz;vClip=projectionMatrix*viewMatrix*w;gl_Position=vClip;}",_a=`
 uniform sampler2D tDrawn,tWorld0,tWorld1,tWorld2;
 uniform vec3 uEye;uniform float uBurn,uStill;uniform vec2 uTan;
 // the slabs: their middles, their right and up and face, their sizes (z: how bright their world is shown, w: how far it has come alight), their shapes
 uniform vec3 uBlockC[3],uBlockR[3],uBlockU[3],uBlockN[3],uBlockAim[3];uniform vec4 uBlockSize[3],uBlockShape[3];
 // the line of the water each comes up through (xy its middle, z half its length, w the bearing of the eye from it);
 // and what it does to the water: x seconds since it broke the surface (and y how hard), z seconds it has stirred it from below, w how much falls from it
 uniform vec4 uBlockFoot[3],uBlockWave[3];
 varying vec3 vWorld;varying vec4 vClip;
 ${ke}
 ${Nt}
 float hash2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
 // how much of the light that meets the water at this slant it throws back (c: the cosine of the slant from straight down)
 float mirrored(float c){
  float g=sqrt(.7769+c*c),a=(g-c)/(g+c),b=(c*(g+c)-1.0)/(c*(g-c)+1.0);
  return .5*a*a*(1.0+b*b);
 }
 ${ya}
 // what a slab does to the water about the line it comes up through: the slope it gives the surface here
 vec2 stirred(vec2 p,vec4 foot,vec4 wave){
  vec2 along=vec2(cos(foot.w),sin(foot.w)),q=p-foot.xy;
  float a=clamp(dot(q,along),-foot.z,foot.z);
  vec2 off=q-along*a;float r=length(off);vec2 dir=off/max(r,1e-3);
  vec2 n=vec2(0.0);
  if(wave.x>0.0){
   // it broke the surface: a train of waves goes out from the line, the crests outrunning the train, and dies away
   float t=wave.x,front=.35+1.25*t;
   n+=dir*cos(7.2*r-10.5*t)*smoothstep(front,front-1.9,r)*smoothstep(0.0,.30,t)*exp(-r*.30-t*.75)*.040*wave.y;
   // and the water it lifted falls back in the place it left
   n+=dir*sin(13.0*r-17.0*t)*exp(-r*1.1-t*1.1)*.034*wave.y;
  }
  if(wave.z>0.0){
   // still under: the surface over it heaves, slow and low
   float t=wave.z;
   n+=dir*cos(5.2*r-3.4*t)*smoothstep(.25+.65*t,-.9+.65*t,r)*smoothstep(0.0,.8,t)*exp(-r*.30)*.026*(1.0-smoothstep(0.0,.4,wave.x));
  }
  return n;
 }
 // a slab still under the water, seen from the place S of the surface along the sight as the water has bent it; rgb its light, a how much of it there is
 vec4 sunk(vec3 S,vec3 rd,vec3 C,vec3 R,vec3 U,vec3 N,vec4 size,vec4 shape,vec3 aim,sampler2D world){
  float turn=dot(rd,N);
  if(abs(turn)<1e-3)return vec4(0.0);
  float t=dot(C-S,N)/turn;
  if(t<=0.0||t>30.0)return vec4(0.0);
  vec3 at=S+rd*t;
  if(at.y>-.002)return vec4(0.0);
  vec2 p=vec2(dot(at-C,R),dot(at-C,U));
  float d=outline(p,size.xy,shape);
  // lake water is not clear: what is deep is dim, soft and blue-green; and the light of the thing hangs about it
  float deep=t+.7*max(-at.y,0.0);
  vec3 left=exp(-vec3(.33,.30,.31)*deep);
  float blur=clamp(deep*.55,0.0,6.0),edge=.012+.040*deep;
  float wide=EDGE*min(size.x,size.y),e=1.0-clamp(-d/wide,0.0,1.0);
  vec2 g=vec2(outline(p+vec2(.01,0.0),size.xy,shape)-d,outline(p+vec2(0.0,.01),size.xy,shape)-d);g/=max(length(g),1e-5);
  vec3 picture=textureLod(world,inWorld(p-g*wide*1.2*(1.0-sqrt(max(1.0-e*e,0.0))),size.xy,vec2(0.0),aim),blur).rgb*size.z;
  vec3 mean=textureLod(world,vec2(.5),6.0).rgb*size.z;
  float inside=smoothstep(edge,-edge,d),rim=smoothstep(.72,.97,e)*inside;
  // (the glass has an edge even where its world is dark: the sky from above catches in it, faintly)
  vec3 light=(picture*(1.0+.30*rim)+uSkyTint*.9*smoothstep(.86,.99,e))*inside+mean*.16*exp(-max(d,0.0)/(.18+.20*deep))*(1.0-inside);
  return vec4(light*left*size.w,inside*min(size.w*1.5,1.0)*exp(-.25*deep));
 }
 void main(){
  vec3 v=vWorld-uEye;float dist=length(v);v/=dist;
  vec2 p=vWorld.xz;float t=uTime;
  // the surface: nearly still; a long low swell, and what the slabs do to it
  vec2 n=(vec2(texture2D(tNoise,p*.021+vec2(t*.0032,0.0)).r,texture2D(tNoise,p*.021+vec2(.5,t*.0027)).r)-.5)*.0085*(1.0-uStill);
  n+=(vec2(texture2D(tNoise,p*.11+vec2(-t*.0090,.3)).r,texture2D(tNoise,p*.11+vec2(.7,t*.0075)).r)-.5)*.0040*(1.0-uStill)*smoothstep(60.0,8.0,dist);
  for(int i=0;i<3;i++)n+=stirred(p,uBlockFoot[i],uBlockWave[i]);
  vec2 ring=ringed(p);n+=ring*.11;
  vec3 nrm=normalize(vec3(-n.x,1.0,-n.y));
  // ── the mirror. What stands in the water: the picture from under it, already drawn out as a long exposure draws it; the slow tilt of the
  // surface here shows it higher or lower, far more than aside ──
  vec2 at=vec2(vClip.x,-vClip.y)/vClip.w*.5+.5;
  float grazing=clamp(-v.y,0.0,1.0);
  at-=vec2(n.x*grazing/uTan.x,dot(n,normalize(v.xz+1e-5))/uTan.y);
  vec4 things=textureLod(tDrawn,at,0.0);
  // ── and the sky in the water, drawn out the same way: every tilt shows a higher sky or a lower, the tilts toward the eye are seen most
  // and show the higher, and each mirrors as much as its own slant has it ──
  vec3 r=reflect(v,nrm);vec2 heading=normalize(r.xz+1e-5);
  float slant=asin(clamp(dot(nrm,-v),0.0,1.0)),high=asin(clamp(r.y,-1.0,1.0));
  vec3 sky=vec3(0.0);float all=0.0;
  for(int k=0;k<7;k++){
   float tk=-1.5+float(k)*.75,tilt=${Ie.toFixed(4)}*tk,face=max(slant+tilt,0.0),w=exp(-tk*tk*.5)*face;
   float el=max(high+2.0*tilt,.004);
   sky+=skyDrawn(vec3(heading.x*cos(el),sin(el),heading.y*cos(el)),${(Ie*1.5).toFixed(4)})*mirrored(sin(face))*w;all+=w;
  }
  sky=hazed(sky/max(all,1e-5),20.0);
  float F=mirrored(max(dot(nrm,-v),.0));
  // (the picture's own darkness toward the foreground, where the water lies under the eye)
  float burnt=mix(1.0,exp(-max(asin(grazing)-.079,0.0)/.080),uBurn);
  vec3 shown=(things.rgb*F+sky*(1.0-things.a))*burnt;
  // the rings: the side of a wave that leans to the eye holds the bright of the sky overhead, the side that leans away the dark of the shore
  // (a slope of water has no edge: the light comes up on it and goes, and never fills it)
  float lean=-dot(ring,normalize(uEye.xz-p))*4.6;lean/=1.0+abs(lean);
  shown=shown*(1.0-.58*max(-lean,0.0))+skyAt(vec3(v.x,.24,v.z),4.0)*.62*max(lean,0.0)*sqrt(burnt);
  // (a print gone that dark has given up most of its colour)
  shown=mix(vec3(dot(shown,vec3(.2126,.7152,.0722))),shown,min(.2+1.25*burnt,1.0));
  // ── under the surface: the dark of the lake, and the slabs that are still in it ──
  vec3 rd=refract(v,nrm,.7502);
  vec3 below=vec3(.0008,.0011,.0017);
  for(int i=0;i<3;i++){
   if(uBlockSize[i].w<=.002||uBlockC[i].y-.5*uBlockSize[i].y>.05)continue;
   vec2 away=p-uBlockC[i].xz;
   if(dot(away,away)>uBlockSize[i].y*uBlockSize[i].y*1.4+36.0)continue;
   vec4 s=i==0?sunk(vWorld,rd,uBlockC[0],uBlockR[0],uBlockU[0],uBlockN[0],uBlockSize[0],uBlockShape[0],uBlockAim[0],tWorld0)
    :(i==1?sunk(vWorld,rd,uBlockC[1],uBlockR[1],uBlockU[1],uBlockN[1],uBlockSize[1],uBlockShape[1],uBlockAim[1],tWorld1)
    :sunk(vWorld,rd,uBlockC[2],uBlockR[2],uBlockU[2],uBlockN[2],uBlockSize[2],uBlockShape[2],uBlockAim[2],tWorld2));
   below=below*(1.0-s.a)+s.rgb;
  }
  vec3 col=below*(1.0-F)+shown;
  // (far off, the mist hides the water as it hides the sky, and the two are one)
  gl_FragColor=vec4(hazed(col,min(dist,90.0)),1.0);
 }
`,At="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}",Ha=`
 uniform sampler2D tSeen;
 uniform float uAspect,uBlur,uShown,uSoft,uSeenHeight;
 varying vec2 vUv;
 ${Sa}
 // the lake, out of focus by so much (the radius of the blur, in heights of the frame): a lens draws a point out of focus as a disc
 vec3 lake(vec2 uv,float radius){
  if(radius<.0005)return texture2D(tSeen,uv).rgb;
  float lod=max(log2(radius*uSeenHeight/3.4),0.0);
  vec3 c=vec3(0.0);
  for(int i=0;i<19;i++){
   float fi=float(i)+.5,r=sqrt(fi/19.0),a=fi*2.39996323;
   c+=textureLod(tSeen,uv+vec2(cos(a)/uAspect,sin(a))*r*radius,lod).rgb;
  }
  return c/19.0;
 }
 void main(){
  // the sight is first on the glass (the lake soft behind the drops), then through it on the lake; the rain stays on the glass
  vec3 col=lake(vUv,uBlur);
  gl_FragColor=vec4(rained(tSeen,col,vUv,uShown,uSoft),1.0);
 }
`,te=v=>(v=R(v),v*v*v*(10+v*(-15+6*v))),ae=(v,t,i)=>v+(t-v)*i,Pa=v=>(v.generateMipmaps=!0,v.minFilter=oe,v.needsUpdate=!0,v),ge=[{wide:[12,-.62,.235,1.5],tall:[6.6,-.5,.46,.96],shape:[3.7,.055,.03,-1.9],gain:1.15,aim:[.48,.5,.74]},{wide:[14.5,.655,.185,1.43],tall:[10,.64,.31,1.6],shape:[4.1,.045,.025,-1.2],gain:.78,aim:[.55,.53,.8]},{wide:[20,.315,.115,1.39],tall:[24,-.62,.27,1.42],shape:[3.4,.065,.035,-1.65],gain:1,aim:[.56,.47,1.15]}],T=4.5,at=38.7,st=5,Ga=j.high,Ft=2.05,Na=.06,Bt=.56,Ua=.14,Va=3.4,qa=.15,Ia=.03,Le=2.8,Et=3,Rt={fog:.09,tint:new Q(.17,.2,.42)},Ct={fog:.0035,tint:new Q(.058,.08,.19)},_e=new Q(.7,.77,.98),Tt=1.55;class $a{id="lake";scene=new Pe;camera=new kt(38,1,.2,9e3);under=new kt(38,1,.2,9e3);noise=Pa(ra());common={...Ma(this.noise),uEye:{value:new p},uClip:{value:0}};drops;edges=[];asks=ve("ЧТО ВАМ СДЕЛАТЬ?",5.4,_e,this.common);asksTall=[ve("ЧТО ВАМ",5.4,_e,this.common),ve("СДЕЛАТЬ?",5.4,_e,this.common)];address=ve("TELEGRAM @ENSSEL",6.4,new Q(.98,.76,.47),this.common);names=["С НАЧАЛА","ЧТО УМЕЕМ","СДЕЛАЕМ"].map(t=>ve(t,7.5,_e,this.common));lit=[0,0,0,0];entered=0;through=-1;place=0;water;back;waterMaterial;blocks=[];materials=[];textures=[];rain=new za;mirror=null;drawn=null;draw=new He({vertexShader:At,fragmentShader:Da,depthTest:!1,depthWrite:!1,blending:Ze,uniforms:{tMirror:{value:null},tDepth:{value:null},uHorizon:{value:.5},uTanV:{value:.344},uTanH:{value:.6},uSpan:{value:.5625},uEyeHeight:{value:3},uRange:{value:new fe(.2,9e3)}}});drawScene=new Pe;seen=null;far=null;focus=new Je(Y.focus[0],1.5);appear=Y.appear.map(t=>new Je(t,Le));soar=Y.soar.map(t=>new Je(t,Et));stir=[0,0,0];broke=[0,0,0];left=[0,0,0];composeScene=new Pe;composeCamera=new Ht(-1,1,1,-1,0,1);compose=new He({vertexShader:At,fragmentShader:Ha,depthTest:!1,depthWrite:!1,blending:Ze,uniforms:{tSeen:{value:null},tRain:{value:null},uAspect:{value:1.6},uRainAspect:{value:1.6},uRainHeight:{value:900},uSeenHeight:{value:900},uBlur:{value:0},uShown:{value:1},uSoft:{value:0}}});constructor(){const t=(o,h,l={},m={})=>{const w=new He({vertexShader:o,fragmentShader:h,blending:Ze,uniforms:{...this.common,...l},...m});return this.materials.push(w),w},i=(o,h=0)=>(o.frustumCulled=!1,o.renderOrder=h,this.scene.add(o),o);this.back=i(new P(new se(2,2),t(Ba,Ea,{},{depthTest:!1,depthWrite:!1})),-100),i(new P(Fa(),t(Ra,Ca))).position.set(0,0,-T-at),this.drops=new wa(t,ke,ge.length),this.scene.add(this.drops.mesh,this.asks.mesh,...this.asksTall.map(o=>o.mesh),this.address.mesh,...this.names.map(o=>o.mesh));const n=()=>[new p,new p,new p],r=()=>[new $,new $,new $];ge.forEach((o,h)=>{const l=t(Ta,Wa,{tWorld:{value:null},uHas:{value:0},uLight:{value:0},uGain:{value:o.gain},uFilm:{value:0},uDry:{value:0},uHover:{value:0},uNamed:{value:0},uGone:{value:0},uDark:{value:0},tBeyond:{value:null},uPane:{value:new $(0,0,1,1)},uFrame:{value:new fe(1,1)},uSince:{value:0},uSeed:{value:.37+h*.291},uLit:{value:new fe(0,1)},uCentre:{value:new p},uRight:{value:new p(1,0,0)},uUp:{value:new p(0,1,0)},uFace:{value:new p(0,0,1)},uQuad:{value:new p(1,1,0)},uSizeB:{value:new fe(1,1)},uShape:{value:new $().fromArray(o.shape)},uAim:{value:new p().fromArray(o.aim)}},{side:ua,alphaToCoverage:!0});this.blocks.push({mesh:i(new P(new se(1,1),l)),material:l})}),this.waterMaterial=t(La,_a,{tDrawn:{value:null},tWorld0:{value:null},tWorld1:{value:null},tWorld2:{value:null},uBurn:{value:1},uStill:{value:0},uTan:{value:new fe(1,1)},uBlockC:{value:n()},uBlockR:{value:n()},uBlockU:{value:n()},uBlockN:{value:n()},uBlockSize:{value:r()},uBlockShape:{value:ge.map(o=>new $().fromArray(o.shape))},uBlockAim:{value:ge.map(o=>new p().fromArray(o.aim))},uBlockFoot:{value:r()},uBlockWave:{value:r()},uRings:{value:this.drops.rings},uRinging:{value:0}});const u=new se(16e3,16e3);u.rotateX(-Math.PI/2),this.water=i(new P(u,this.waterMaterial));const e=new P(new se(2,2),this.compose);e.frustumCulled=!1,this.composeScene.add(e);const s=new P(new se(2,2),this.draw);s.frustumCulled=!1,this.drawScene.add(s)}async load(t){this.textures.push(...await Aa(t,this.common)),await Ge(t,this.scene,this.camera),await Ge(t,this.composeScene,this.composeCamera),await Ge(t,this.drawScene,this.composeCamera),await this.rain.compile(t)}render(t,i){const{gl:a,p:n}=t,r=t.aspect,u=1-H(.62,.95,r),e=t.reduced?0:t.time,s=t.reduced,o=s?n>=na.lake?pe.there:0:ca(n),h=o>=pe.there,l=t.width,m=t.height,w=Math.max(2,Math.floor(l/4)*2),k=Math.max(2,Math.floor(m/4)*2);(!this.seen||this.seen.width!==l||this.seen.height!==m)&&(Pt(this.seen,this.far,this.mirror,this.drawn),this.far=new ye(Math.ceil(l/2),Math.ceil(m/2),{type:xe,minFilter:oe,magFilter:V,generateMipmaps:!0,samples:4,depthBuffer:!0,stencilBuffer:!1}),this.seen=new ye(l,m,{type:xe,minFilter:oe,magFilter:V,generateMipmaps:!0,samples:4,depthBuffer:!0,stencilBuffer:!1}),this.mirror=new ye(w,k,{type:xe,minFilter:oe,magFilter:V,generateMipmaps:!0,depthBuffer:!0,stencilBuffer:!1,depthTexture:new ha(w,k)}),this.mirror.texture.anisotropy=8,this.drawn=new ye(w,k,{type:xe,minFilter:V,magFilter:V,generateMipmaps:!1,depthBuffer:!1,stencilBuffer:!1}));const b=te(this.focus.step(n,t.dt,s)/this.focus.length),S=this.appear.map(f=>f.step(n,t.dt,s)),q=this.soar.map(f=>f.step(n,t.dt,s)),X=te(Math.max(...S)/1.6),c=q.reduce((f,d)=>f+te((d-.25)/2.6),0)/3,g=this.common,y=H(1,3.6-1.1*u,De.deep(o,u));g.uTime.value=e,g.uFogTint.value.lerpColors(Rt.tint,Ct.tint,y),g.uFog.value=Ct.fog+Rt.fog*Math.pow(1-y,2),De.step(t);const M=this.camera,F=R((We(n)-We(Y.clear[1]))/st),Se=j.speed*st*(F-F*F*F+F*F*F*F/2)/T+(1-j.speed*st*.5/T)*H(Y.clear[1],Y.end,n),re=De.drift,Z=at+T*(1-Se),I=h?{eye:new p(re.x*.9,ae(Ga,Ft,c)+re.y*.3,-T*Se),yaw:Math.atan2(re.x*.9,Z),pitch:Math.atan(Math.tan(j.pitch(u)-Na*X*(1-c)+.012*c)),fov:j.fov(u)}:De.pose(o,u);h||I.eye.sub(da);const A=I.eye,ze=C.into,Ut=s?1:1-Math.exp(-t.dt*6),Vt=C.out>=1;if(this.lit.forEach((f,d)=>{this.lit[d]=f+((Vt&&(C.lit===d||ze===d)?1:0)-f)*Ut}),Math.abs(n-this.place)>.2&&(this.entered=0),this.place=n,ze>=0&&this.edges[ze]?(this.through=ze,this.entered=Math.min(1,this.entered+t.dt/Tt)):this.entered=Math.max(0,this.entered-t.dt/(Tt*.6)),this.entered>0){const f=this.edges[this.through],d=te(this.entered),J=te(Math.min(1,this.entered*1.5)),L=Math.tan(I.fov*Math.PI/360),G=Math.min(f.high/(2*L),f.wide/(2*L*r))*.72,E=new p().crossVectors(f.right,f.up);A.lerp(new p().copy(f.centre).addScaledVector(E,G),d);const _=new p().copy(f.centre).sub(A);I.yaw=ae(I.yaw,Math.atan2(-_.x,-_.z),J),I.pitch=ae(I.pitch,Math.atan2(_.y,Math.hypot(_.x,_.z)),J)}C.gone=this.entered,C.through=this.entered>0?this.through:-1,va(M,I,A,r);const ne=M.getWorldDirection(new p).multiplyScalar(Z).add(A),W=this.under;W.aspect=r,W.fov=M.fov,W.position.set(A.x,-A.y,A.z),W.lookAt(ne.x,-ne.y,ne.z),W.updateProjectionMatrix(),W.updateMatrixWorld(!0);const B=this.waterMaterial.uniforms,Me=Math.tan(M.fov*Math.PI/360),Ae=Me*r;B.uTan.value.set(Ae,Me),this.blocks.forEach((f,d)=>{const J=ge[d],L=[...J[r<.9?"tall":"wide"]];r<.9&&(L[2]*=Math.min(1,.52/r));const G=L[2]*2*Ae*L[0],E=G*L[3],_=L[1]*Ae*L[0],Fe=-T-L[0],Ye=new p(-_,0,-T-Fe).normalize(),N=new p(Ye.z,0,-Ye.x),Oe=Ye.clone().negate(),Be=S[d],he=q[d],$e=1-Math.pow(1-R(Be/Le),2.6),nt=s?0:Math.sin(e*.9+d*2.1),jt=-(E*Math.sin(Bt)+Ua)-Va*(1-$e)+.035*nt*$e,Qt=Math.sin(Math.PI*R(he/.36))*.14,ht=bt(he-.26,4.7,.5),Xt=bt(he-.38,4,.62),Zt=qa+(s?0:.03*Math.sin(e*.8+d*1.7))+.07*this.lit[d],Ee=ae(jt-Qt,Zt,ht),le=ae(Bt+.02*nt*$e,Math.PI/2-Ia+(s?0:.008*Math.sin(e*.63+d)),Xt),ee=Oe.clone().multiplyScalar(Math.cos(le)).add(new p(0,Math.sin(le),0)),lt=new p().crossVectors(N,ee),Re=new p(_,Ee,Fe).addScaledVector(ee,E/2),x=f.material.uniforms,ut=1.2;x.uCentre.value.copy(Re),x.uRight.value.copy(N),x.uUp.value.copy(ee),x.uFace.value.copy(lt),x.uQuad.value.set(G,E+ut,-ut/2),x.uSizeB.value.set(G,E),x.uLit.value.set(N.x*(0-_)+N.z*(-80-Fe),0).normalize().multiplyScalar(.8).setY(.6);const Ce=t.worlds[d]??null,ct=te(Be/(Le*.45));x.tWorld.value=Ce,x.uHas.value=Ce?1:0,x.uLight.value=ct;const je=(ce,Xe)=>(ce[d]=Xe?s?60:ce[d]+t.dt:0,ce[d]),Jt=je(this.stir,Be>Le*.45),ue=je(this.broke,he>0&&Ee+E*Math.sin(le)>0),ea=je(this.left,he>0&&Ee>0);x.uHover.value=this.lit[d]*(1-this.entered);const Qe=this.entered>0&&d===this.through&&t.beyond?this.entered:0;if(x.uNamed.value=R((C.out-.3)/.5)*(1-H(0,.4,this.entered)),x.uGone.value=Qe,x.uDark.value=d===0?H(.7,.98,Qe):0,Qe>0){const ce=G*.44,Xe=E*.44,vt=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([de,ta])=>new p().copy(Re).addScaledVector(N,ce*de).addScaledVector(ee,Xe*ta).project(M)),ft=vt.map(de=>R(de.x*.5+.5)),pt=vt.map(de=>R(de.y*.5+.5));C.pane=[Math.min(...ft),Math.min(...pt),Math.max(...ft),Math.max(...pt)],x.uPane.value.fromArray(C.pane),x.uFrame.value.set(l,m),x.tBeyond.value=t.beyond}x.uSince.value=ue,x.uFilm.value=ue>0?Math.exp(-ue/3.6):0,x.uDry.value=R((ue-.3)/2),this.edges[d]={free:ea,centre:Re,right:N,up:ee,wide:G,high:E,power:J.shape[0]},f.mesh.visible=Be>0&&Ee+E*Math.sin(le)>-.01,B[`tWorld${d}`].value=Ce,B.uBlockC.value[d].copy(Re),B.uBlockR.value[d].copy(N),B.uBlockU.value[d].copy(ee),B.uBlockN.value[d].copy(lt),B.uBlockSize.value[d].set(G,E,J.gain,Ce?ct:0);const dt=ae(E*Math.cos(le),0,R(ht*1.4));B.uBlockFoot.value[d].set(_+Oe.x*dt,Fe+Oe.z*dt,G*.42,Math.atan2(N.z,N.x)),B.uBlockWave.value[d].set(ue,1,s?0:Jt,0)}),B.uStill.value=0,this.drops.step(t.dt,this.edges,s),B.uRinging.value=this.drops.rings.some(f=>f.z<Ne)?1:0,this.drops.mesh.material.uniforms.uPixel.value=2*Me/m,this.write(n,M,r,u);const qt=a.getRenderTarget(),It=a.getClearColor(new Q),Kt=a.getClearAlpha(),Yt=a.autoClear;a.autoClear=!0,a.setClearColor(0,0),this.water.visible=!1,this.back.visible=!1,g.uClip.value=1,g.uEye.value.copy(W.position);const Ot=this.blocks.map(f=>f.material.uniforms.uGone.value);this.blocks.forEach(f=>{f.material.uniforms.uGone.value=0}),a.setRenderTarget(this.mirror),a.clear(),a.render(this.scene,W),this.blocks.forEach((f,d)=>{f.material.uniforms.uGone.value=Ot[d]});const K=this.draw.uniforms,$t=new p(A.x+(ne.x-A.x)*200,0,A.z+(ne.z-A.z)*200).project(M);K.tMirror.value=this.mirror.texture,K.tDepth.value=this.mirror.depthTexture,K.uHorizon.value=.5-.5*$t.y,K.uTanV.value=Me,K.uTanH.value=Ae,K.uSpan.value=k/w,K.uEyeHeight.value=A.y,K.uRange.value.set(W.near,W.far),a.setRenderTarget(this.drawn),a.render(this.drawScene,this.composeCamera),a.setClearColor(0,1),this.water.visible=!0,this.back.visible=!0,g.uClip.value=0,g.uEye.value.copy(A),B.tDrawn.value=this.drawn.texture;const Ke=o<pe.over-1.05?this.far:this.seen;a.setRenderTarget(Ke),a.clear(),a.render(this.scene,M);const it=q.reduce((f,d)=>f+R(d/Et),0)/3,ot=H(pe.over-1,pe.over+.25,o);this.rain.step(t.dt,r,ot*(1-.35*it),s);const D=this.compose.uniforms;D.tSeen.value=Ke.texture,D.uSeenHeight.value=Ke.height,D.uAspect.value=r,D.uRainAspect.value=r,D.uRainHeight.value=m,D.uBlur.value=.0046*(1-b),D.uSoft.value=3.9*b;const rt=(1-.5*b)*H(0,.4,ot)*(1-H(.05,.75,it))*(1-H(.15,.8,this.entered));D.uShown.value=rt,(rt>0||!D.tRain.value)&&(D.tRain.value=this.rain.draw(a,l,m)),a.setRenderTarget(i),a.render(this.composeScene,this.composeCamera),a.setRenderTarget(qt),a.setClearColor(It,Kt),a.autoClear=Yt}write(t,i,a,n){const r=Math.tan(j.fov(n)*Math.PI/360),u=r*a,e=Math.tan(j.pitch(n)+.012),s=R((We(t)-We(Y.settle)+.2)/1.5),o=1-H(0,.35,this.entered);C.out=s;const h=(c,g,y,M,F,be,Se,re)=>{c.mesh.visible=s>be&&o>0,c.mesh.scale.setScalar(F),c.mesh.position.set(g,y,-T-M);const Z=c.material.uniforms;Z.uOut.value=R((s-be)/(1-be)),Z.uGlow.value=Se,Z.uHaze.value=re*o},l=at-.6,m=c=>Ft+l*(e+c*r);if(n<.5)this.asksTall.forEach(c=>{c.mesh.visible=!1}),h(this.asks,0,m(.7),l,Math.min(.93*u,1.06*r*1.6)*l/this.asks.ratio,0,0,1);else{this.asks.mesh.visible=!1;const c=1.3*u*l/Math.max(...this.asksTall.map(g=>g.ratio));h(this.asksTall[0],0,m(.74),l,c,0,0,1),h(this.asksTall[1],0,m(.74)-c*1.75,l,c,.2,0,1)}const w=a<.9,k=w?5.6:12.2,b=Math.min(.6*u*(w?Math.min(1,.62/a):1),1.08*r)*k/this.address.ratio*(w?2.6:1);h(this.address,0,.03,k,b,.35,this.lit[3],1),this.names.forEach((c,g)=>{const y=this.edges[g];if(!y)return;const M=new p().crossVectors(y.right,y.up),F=-T-y.centre.z;h(c,0,0,0,Math.min((.0172+.0035*n)*2*r*F,(.56+.1*n)*y.wide/c.ratio),.4,this.lit[g],.86+.14*this.lit[g]),c.mesh.position.copy(y.centre).addScaledVector(y.up,-.365*y.high).addScaledVector(M,.012),c.mesh.quaternion.setFromRotationMatrix(new la().makeBasis(y.right,y.up,M))});const S=c=>(c.project(i),[c.x*.5+.5,.5-c.y*.5]),q=(c,g,y)=>{c.left=Math.min(g[0],y[0]),c.top=Math.min(g[1],y[1]),c.width=Math.abs(y[0]-g[0]),c.height=Math.abs(y[1]-g[1])},X=this.address.ratio*b/2;q(C.address,S(new p(-X,b*1.7,-T-k)),S(new p(X,-b*.7,-T-k))),this.edges.forEach((c,g)=>q(C.slabs[g],S(c.centre.clone().addScaledVector(c.right,-c.wide*.45).addScaledVector(c.up,c.high*.45)),S(c.centre.clone().addScaledVector(c.right,c.wide*.45).setY(-.05))))}look(){return{...fa,light:!1}}dispose(){for(const t of this.materials)t.dispose();for(const t of this.textures)t.dispose();this.scene.traverse(t=>{t instanceof P&&t.geometry.dispose()}),this.compose.dispose(),this.composeScene.traverse(t=>{t instanceof P&&t.geometry.dispose()}),this.mirror?.dispose(),this.drawn?.dispose(),this.draw.dispose(),this.seen?.dispose(),this.far?.dispose(),this.noise.dispose(),this.rain.dispose()}}export{$a as LakeAct};
