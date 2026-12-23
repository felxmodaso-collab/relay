import{p as J,I as He,a as Wt,a2 as oa,a9 as Lt,a1 as Ge,M as U,O as ia,f as ge,g as Pt,C as _t,e as De,i as We,j as Ht,k as re,t as Le,m as Pe,l as te,U as mt,Y as gt,Z as wt,_ as Gt,$ as Qe,at as ra,a0 as yt,aA as xt,aF as Fe,aG as na,n as bt,o as ha,b as y,V as fe,h as Ze,aH as Q,aI as Ee,y as la,aE as ca,J as N,a8 as B,z as Re,aJ as T,d as ua,aK as kt,K as da,q as va}from"./index-rRm7mjHq.js";import{B as Xe,s as St}from"./beat-qp7EpU5S.js";import{W as pe,o as fa,p as Ce,b as pa,a as ma,L as ga,c as ee}from"./passage-ByS5KcAC.js";const K=360,wa=9.81,Ne=36,_e=3.4,Mt=1.5,zt=13,Je=[1.1,3],et=v=>{const t=Math.sin(v*127.1+311.7)*43758.5453123;return t-Math.floor(t)},ya=`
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
 }`,xa=v=>`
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
 }`;class ba{mesh;rings=Array.from({length:Ne},()=>new J(0,0,99,0));drop=new He(new Float32Array(K*4),4);body=new He(new Float32Array(K*2),2);at=new Float32Array(K*3);speed=new Float32Array(K*3);size=new Float32Array(K);next=0;ring=0;seed=1;since=0;threads;late;constructor(t,n,s){this.threads=Array.from({length:s},(c,e)=>Array.from({length:zt},(o,a)=>{const i=(a+.15+.7*et(e*31+a))/zt*2-1;return{at:Math.sign(i)*Math.pow(Math.abs(i),1.35)*.74,period:.17+.34*et(e*17+a+50),own:et(e*13+a+90),given:0}})),this.late=Array.from({length:s},(c,e)=>({next:2.2+e*.7}));const h=new Wt,r=new oa;r.setAttribute("position",new Lt([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),h.setAttribute("position",r.getAttribute("position")),h.setIndex([0,1,2,0,2,3]),h.instanceCount=K,this.drop.setUsage(Ge),this.body.setUsage(Ge),h.setAttribute("aDrop",this.drop),h.setAttribute("aBody",this.body),this.mesh=new U(h,t(ya,xa(n),{uPixel:{value:.001}},{transparent:!0,depthWrite:!1,blending:_t,blendEquation:Pt,blendSrc:ge,blendDst:ia})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8}chance(){return this.seed=this.seed*16807%2147483647,this.seed/2147483647}let_(t,n,s,h,r,c,e){const o=this.next;this.next=(o+1)%K,this.at.set([t,n,s],o*3),this.speed.set([h,r,c],o*3),this.size[o]=e}meets(t){const n=this.at[t*3],s=this.at[t*3+2],h=this.size[t],r=-this.speed[t*3+1];if(this.size[t]=0,(h>.0035&&(this.since>.13||h>.011)||h<=.0035&&this.chance()<.2)&&(h>.0035&&(this.since=0),this.rings[this.ring].set(n,s,0,Math.min(1,h/.0105)*Math.min(1,r/1.6)),this.ring=(this.ring+1)%Ne),h<=.0035)return;const c=h>.011,e=(c?5:2)+Math.floor(this.chance()*3);c&&this.let_(n,.004,s,0,1.75+.35*this.chance(),0,.006);for(let o=0;o<e;o++){const a=this.chance()*6.283,i=.1+.28*this.chance();this.let_(n,.004,s,Math.cos(a)*i,(.6+(c?1.3:.7)*this.chance())*Math.min(1,r/1.7),Math.sin(a)*i,.0026+9e-4*this.chance())}}step(t,n,s){if(s){this.size.fill(0);for(const c of this.rings)c.z=99;this.write();return}const h=Math.max(1,Math.ceil(t/.012)),r=Math.min(t,.1)/h;for(let c=0;c<h;c++){this.since+=r;for(const e of this.rings)e.z+=r;for(let e=0;e<K;e++)if(!(this.size[e]<=0)){this.speed[e*3+1]-=wa*r;for(let o=0;o<3;o++)this.at[e*3+o]+=this.speed[e*3+o]*r;this.at[e*3+1]<=0&&this.meets(e)}n.forEach((e,o)=>{const a=this.late[o];if(e.free<=0)a.next=2.2+o*.7;else if(e.free>a.next){a.next=e.free+Je[0]+(Je[1]-Je[0])*this.chance();const i=(this.chance()-.5)*.34*e.wide,l=e.centre.clone().addScaledVector(e.right,i).addScaledVector(e.up,-e.high*.43+.01);this.let_(l.x,l.y,l.z,0,0,0,.0125+.0035*this.chance())}for(const i of this.threads[o]){if(e.free<=0){i.given=0;continue}const l=Math.max(e.free-(h-1-c)*r,0),d=(Mt*(1-Math.exp(-l/Mt))+1.1*(1-Math.exp(-l/.3)))/i.period+i.own;for(;i.given<Math.floor(d);){i.given++;const f=i.at*e.wide*.5+(this.chance()-.5)*.012,k=Math.min(Math.abs(i.at)/.86,1),m=-e.high*.43*Math.pow(Math.max(1-Math.pow(k,e.power),0),1/e.power)+.012,x=e.centre.clone().addScaledVector(e.right,f).addScaledVector(e.up,m);x.y>.01&&this.let_(x.x,x.y,x.z,0,0,0,.0062+.0036*this.chance())}}})}this.write()}write(){const t=this.drop.array,n=this.body.array;for(let s=0;s<K;s++)t[s*4]=this.at[s*3],t[s*4+1]=this.at[s*3+1],t[s*4+2]=this.at[s*3+2],t[s*4+3]=Math.abs(this.speed[s*3+1])/110,n[s*2]=this.size[s];this.drop.needsUpdate=!0,this.body.needsUpdate=!0}}const ka=`
 uniform vec4 uRings[${Ne}];uniform float uRinging;
 vec2 ringed(vec2 p){
  vec2 n=vec2(0.0);
  if(uRinging<.5)return n;
  for(int i=0;i<${Ne};i++){
   vec4 g=uRings[i];if(g.z>${_e.toFixed(2)})continue;
   vec2 q=p-g.xy;float r=length(q),front=.05+.66*g.z,off=r-front;
   if(off>.18||off<-1.25)continue;
   float train=smoothstep(.18,.0,off)*exp(off*2.6)*smoothstep(-1.25,-.9,off);
   n+=q/max(r,.02)*sin(off*21.0)*train*exp(-g.z*.80)/sqrt(1.0+r*1.8)*g.w*smoothstep(${_e.toFixed(2)},${(_e-1).toFixed(2)},g.z);
  }
  return n;
 }
`,A=1500,At=520,Sa=55e-6,Z=.0086,me=.3,Nt=.575,Ma=`
 attribute vec4 aDrop;attribute vec4 aMore;
 uniform float uPaneAspect,uPaneHeight;
 varying vec2 vQ;varying vec4 vDrop;varying vec4 vMore;
 void main(){
  vQ=position.xy;vDrop=aDrop;vMore=aMore;
  // (the least of them is still a point of the picture across, or it would come and go between the points)
  vDrop.z=max(aDrop.z,1.15/uPaneHeight);
  // (a drop that runs is drawn out along its way)
  vec2 reach=vDrop.z/${Nt.toFixed(3)}*vec2(1.0,aMore.x)*1.12;
  vec2 at=aDrop.xy+position.xy*reach+vec2(0.0,(aMore.x-1.0)*vDrop.z*.55);
  gl_Position=vec4(at.x/uPaneAspect*2.0-1.0,at.y*2.0-1.0,0.0,1.0);
 }
`,za=`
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
  float e=min(d/${Nt.toFixed(3)},1.25);
  vec2 thrown=normalize(q+1e-5)*e*(.62+.60*e*e)*(.62+.55*fract(vDrop.w*17.0));
  gl_FragColor=vec4(hill,hill*thrown,hill*vDrop.z);
 }
`,Aa=`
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
`;class Fa{x=new Float32Array(A);y=new Float32Array(A);r=new Float32Array(A);seed=new Float32Array(A);run=new Float32Array(A);age=new Float32Array(A);stuck=new Float32Array(A);gone=new Float32Array(A);into=new Int16Array(A);join=new Float32Array(A);n=0;aspect=0;owed=0;state=12345;drop=new He(new Float32Array(A*4),4);more=new He(new Float32Array(A*4),4);geometry=new Wt;material=new De({vertexShader:Ma,fragmentShader:za,uniforms:{uPaneAspect:{value:1},uPaneHeight:{value:900}},depthTest:!1,depthWrite:!1,transparent:!0,blending:_t,blendEquation:Pt,blendSrc:ge,blendDst:ge,blendSrcAlpha:ge,blendDstAlpha:ge});scene=new We;camera=new Ht(-1,1,1,-1,0,1);constructor(){const t=new re(2,2);this.geometry.index=t.index,this.geometry.setAttribute("position",t.getAttribute("position")),this.drop.setUsage(Ge),this.more.setUsage(Ge),this.geometry.setAttribute("aDrop",this.drop),this.geometry.setAttribute("aMore",this.more),this.geometry.instanceCount=0;const n=new U(this.geometry,this.material);n.frustumCulled=!1,this.scene.add(n)}random(){return this.state=Math.imul(this.state,1664525)+1013904223>>>0,this.state/4294967296}size(){const t=this.random();return .0021+.006*Math.pow(t,2.3)}add(t,n,s,h=9){if(this.n>=A)return-1;const r=this.n++;return this.x[r]=t,this.y[r]=n,this.r[r]=s,this.seed[r]=this.random(),this.run[r]=0,this.age[r]=h,this.stuck[r]=0,this.gone[r]=0,this.into[r]=-1,this.join[r]=0,r}remove(t){const n=--this.n;t!==n&&(this.x[t]=this.x[n],this.y[t]=this.y[n],this.r[t]=this.r[n],this.seed[t]=this.seed[n],this.run[t]=this.run[n],this.age[t]=this.age[n],this.stuck[t]=this.stuck[n],this.gone[t]=this.gone[n],this.into[t]=this.into[n],this.join[t]=this.join[n]);for(let s=0;s<this.n;s++)this.into[s]===n?this.into[s]=t===n?-1:t:this.into[s]===t&&(this.into[s]=-1)}touching(t,n,s,h=-1){let r=-1,c=1e9;for(let e=0;e<this.n;e++){if(e===h||this.into[e]>=0)continue;const o=this.x[e]-t,a=this.y[e]-n,i=(this.r[e]+s)*.92;if(Math.abs(a)>i||Math.abs(o)>i)continue;const l=o*o+a*a;l<i*i&&l<c&&(c=l,r=e)}return r}settle(t,n){this.n=0,this.aspect=t,this.owed=0,this.state=12345;const s=Math.min(A-80,Math.round(At*t*n));for(let h=0;this.n<s&&h<s*4;h++){const r=this.size()*(.55+.45*this.random()),c=this.random()*t,e=this.random();this.touching(c,e,r*1.6)<0&&this.add(c,e,r)}}step(t,n,s,h){if((Math.abs(n-this.aspect)>.02||this.n===0&&(s>.5||h))&&this.settle(n,s),this.aspect=n,h)return;const r=32,c=At*n*s;for(this.owed+=t*Math.max(c/r,(c-this.n)*.55);this.owed>=1;){this.owed-=1;const e=this.random()<.012?Z*(1.02+.25*this.random()):this.size(),o=this.random()*n,a=this.random()*1.04,i=this.touching(o,a,e);if(i>=0){const l=this.r[i],d=l*l*l+e*e*e,f=e*e*e/d;this.x[i]+=(o-this.x[i])*f,this.y[i]+=(a-this.y[i])*f,this.r[i]=Math.cbrt(d),this.age[i]=Math.min(this.age[i],.06)}else this.add(o,a,e,0)}for(let e=this.n-1;e>=0;e--){this.age[e]+=t;const o=this.into[e];if(o>=0){this.join[e]+=t/.14;const a=Math.min(this.join[e],1);if(this.x[e]+=(this.x[o]-this.x[e])*a*.5,this.y[e]+=(this.y[o]-this.y[e])*a*.5,a>=1){const i=this.r[o]**3+this.r[e]**3;this.r[o]=Math.cbrt(i),this.age[o]=Math.min(this.age[o],.08),this.remove(e)}continue}if(this.r[e]-=Sa*t*(this.r[e]<.0022?1.5:1),this.r[e]<7e-4){this.remove(e);continue}if(this.r[e]>Z||this.run[e]>0){if(this.stuck[e]>0)this.stuck[e]-=t,this.run[e]*=Math.exp(-t*14);else{const l=.07+34*(this.r[e]-Z*.82);this.run[e]+=(Math.max(l,.03)-this.run[e])*(1-Math.exp(-t*3.2)),this.random()<t*(this.r[e]>Z*1.25?.7:1.9)&&(this.stuck[e]=.1+.55*this.random())}const a=this.run[e]*t;this.y[e]-=a,this.x[e]+=(this.random()-.5)*a*.55,this.gone[e]+=a;const i=this.touching(this.x[e],this.y[e]-this.r[e]*.4,this.r[e],e);if(i>=0&&this.r[i]<=this.r[e]*1.15&&(this.into[i]=e,this.join[i]=0),this.gone[e]>this.r[e]*(2.6+2.2*this.random())&&this.r[e]>Z*.6){const l=this.r[e]*(.16+.16*this.random());this.add(this.x[e]+(this.random()-.5)*this.r[e]*.5,this.y[e]+this.r[e]*1.5,l,0),this.r[e]=Math.cbrt(Math.max(this.r[e]**3-l**3*1.5,1e-12)),this.gone[e]=0}if(this.r[e]<Z*.72&&this.stuck[e]<=0&&(this.run[e]*=Math.exp(-t*6),this.run[e]<.004&&(this.run[e]=0)),this.y[e]<-.03){this.remove(e);continue}}}}sheet(t,n){return Le("rain",t,n,{mips:!0})}draw(t,n,s){const h=this.sheet(n,s),r=this.drop.array,c=this.more.array;for(let a=0;a<this.n;a++){const i=this.age[a],l=i<.5?1-Math.exp(-i*26)*Math.cos(i*38):1,d=Math.min(this.run[a]/.22,1),f=Math.min(this.r[a]/Z,1.3);r[a*4]=this.x[a],r[a*4+1]=this.y[a],r[a*4+2]=this.r[a]*(.25+.75*l),r[a*4+3]=this.seed[a],c[a*4]=1+.85*d,c[a*4+1]=.25+.75*f*f+.5*d,c[a*4+2]=.1+.07*f+.11*(this.seed[a]*7%1),c[a*4+3]=this.into[a]>=0?1-.5*Math.min(this.join[a],1):1}this.drop.needsUpdate=!0,this.more.needsUpdate=!0,this.geometry.instanceCount=this.n,this.material.uniforms.uPaneAspect.value=n/s,this.material.uniforms.uPaneHeight.value=s;const e=t.getRenderTarget(),o=t.autoClear;return t.setRenderTarget(h),t.autoClear=!1,t.setClearColor(0,0),t.clear(!0,!1,!1),t.render(this.scene,this.camera),t.autoClear=o,t.setRenderTarget(e),h.texture}get count(){return this.n}async compile(t){await Pe(t,this.scene,this.camera)}dispose(){this.geometry.dispose(),this.material.dispose()}}const ne={half:1.151917,low:-.017453,high:.715585,white:12,sky:"/relay/textures/stage/lake-sky.webp",env:"/relay/textures/stage/lake-env.webp"},we=`
 uniform sampler2D tSky,tEnv,tNoise;
 uniform float uTime,uFog,uSkyKeep;uniform vec3 uFogTint,uSkyTint;
 const float SKY_HALF=${ne.half.toFixed(6)},SKY_LOW=${ne.low.toFixed(6)},SKY_HIGH=${ne.high.toFixed(6)},SKY_WHITE=${ne.white.toFixed(1)};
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
`;function Ea(v){return{tSky:{value:null},tEnv:{value:null},tNoise:{value:v},uTime:{value:0},uFog:{value:0},uFogTint:{value:new te(.5,.55,.74)},uSkyKeep:{value:.15},uSkyTint:{value:new te(.0492,.081,.2218)}}}async function Ra(v,t){const[n,s]=await Promise.all([mt(ne.sky),mt(ne.env)]);return n.colorSpace=gt,n.wrapS=n.wrapT=wt,n.generateMipmaps=!0,n.minFilter=Gt,n.magFilter=Qe,n.anisotropy=8,n.needsUpdate=!0,s.colorSpace=gt,s.wrapS=ra,s.wrapT=wt,s.generateMipmaps=!1,s.minFilter=Qe,s.magFilter=Qe,s.needsUpdate=!0,await yt(v,n),await yt(v,s),t.tSky.value=n,t.tEnv.value=s,[n,s]}function*Ca(){const v=[],t=(e,o)=>{e.setAttribute("aPart",new Lt(new Float32Array(e.getAttribute("position").count).fill(o),1)),v.push(e.index?e.toNonIndexed():e)};for(const e of[-1,1]){yield;const o=new xt(.365,.435,6.76+2.4,32,8);o.translate(0,(6.76+2.4)/2-2.4,0),o.rotateZ(e*.03),o.translate(e*2.6,0,0),t(o,0);const a=new xt(.452,.47,1.25,32,1);a.translate(0,.12,0),a.rotateZ(e*.03),a.translate(e*2.6,0,0),t(a,1);for(const i of[-1,1]){const l=new Fe(.16,.2,.44);l.translate(e*(2.6-.19)+i*.47,5.93,0),t(l,0)}}t(new Fe(8.3,.45,.3).translate(0,5.665,0),0),t(new Fe(.7,.86,.24).translate(0,6.3,0),0);const r=(e,o,a,i,l,d)=>{const f=new Fe(e,o,a,56,1,1),k=f.getAttribute("position");for(let m=0;m<k.count;m++){const x=k.getX(m),z=Math.abs(x)/(e/2),W=k.getY(m)>0?1:1-.34*o/e*2;k.setXYZ(m,x*W,k.getY(m)+i+l*Math.pow(z,2.4),k.getZ(m))}f.computeVertexNormals(),t(f,d)};yield,r(8.55,.42,.5,6.93,.3,0),yield,r(9.36,.34,.7,7.31,.44,0),yield,r(9.56,.12,.82,7.54,.47,2),yield;const c=na(v,!1);for(const e of v)e.dispose();return c.computeBoundingSphere(),c}const Be={asks:"РАССКАЖИТЕ О ПРОЕКТЕ",asksTall:["РАССКАЖИТЕ","О ПРОЕКТЕ"],address:"TELEGRAM @ENSSEL",names:["НАЧАЛО","УСЛУГИ","ФОРМАТЫ"]},Ue=.86,Ut=.052;function Ba(v,t,n,s,h=2*Ut/Ue){const[r,c,e,o]=v,a=(d,f)=>{const k=t[6]*d+t[7]*f+t[8],m=(t[0]*d+t[1]*f+t[2])/k,x=(t[3]*d+t[4]*f+t[5])/k,z=Math.atan2(x,m),W=(Math.abs(Math.cos(z))**r+Math.abs(Math.sin(z))**r)**(-1/r)*(1+c*Math.cos(z-o)+e*Math.cos(2*z-2*o+1));return Math.hypot(m,x)<W-h};let i=-1.2,l=0;for(let d=0;d<24;d++){const f=(i+l)/2;a(-n,f-s)&&a(n,f-s)?l=f:i=f}return l}function Ta([v,t,n,s]){const r=Array.from({length:8},()=>new Array(9).fill(0)),c=o=>{const a=(o/360*2-1)*Math.PI,i=Math.cos(a),l=Math.sin(a),d=(Math.abs(i)**v+Math.abs(l)**v)**(-1/v);return{t:a,x:d*i,y:d*l}};for(let o=0;o<360;o++){const{t:a,x:i,y:l}=c(o),d=c(o-1),f=c(o+1),k=Math.hypot(f.x-d.x,f.y-d.y);let m=Math.sign(i)*Math.abs(i)**(v-1),x=Math.sign(l)*Math.abs(l)**(v-1);const z=Math.hypot(m,x);m/=z,x/=z;const W=t*Math.cos(a-s)+n*Math.cos(2*a-2*s+1),u=i*m+l*x,b=[i*m,l*m,m,i*x,l*x,x,-i*u,-l*u,W*u];for(let w=0;w<8;w++)for(let M=0;M<9;M++)r[w][M]+=b[w]*b[M]*k}for(let o=0;o<8;o++){let a=o;for(let i=o+1;i<8;i++)Math.abs(r[i][o])>Math.abs(r[a][o])&&(a=i);[r[o],r[a]]=[r[a],r[o]];for(let i=0;i<8;i++)if(i!==o){const l=r[i][o]/r[o][o];for(let d=o;d<9;d++)r[i][d]-=l*r[o][d]}}const e=r.map((o,a)=>o[8]/o[a]);return[1+e[0],e[1],e[2],e[3],1+e[4],e[5],e[6],e[7],1]}const Da="varying vec3 vDir;void main(){vec4 v=inverse(projectionMatrix)*vec4(position.xy,1.0,1.0);vDir=transpose(mat3(viewMatrix))*(v.xyz/v.w);gl_Position=vec4(position.xy,1.0,1.0);}",Wa=`
 uniform float uClip;
 varying vec3 vDir;
 ${we}
 void main(){
  vec3 d=normalize(vDir);
  gl_FragColor=vec4(hazed(skyAt(vec3(d.x,abs(d.y)+1e-4,d.z),0.0),20.0),0.0);
 }
`,La=`
 attribute float aPart;
 varying vec3 vN,vWorld;varying float vPart;
 void main(){vec4 w=modelMatrix*vec4(position,1.0);vWorld=w.xyz;vN=normalize(mat3(modelMatrix)*normal);vPart=aPart;gl_Position=projectionMatrix*viewMatrix*w;}
`,Pa=`
 uniform vec3 uEye;uniform float uClip;
 varying vec3 vN,vWorld;varying float vPart;
 ${we}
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
`,Vt=`
 // the slab is a sheet of glass, not a stone: its edge is rounded over this much of its lesser side
 const float EDGE=${Ut};
 // the outline: a stone of glass, worn round. Between an oval and a slab (x: how square), heavier to one side (y, toward the bearing w)
 // and leaning a little (z); p in metres about its middle; the result is how far outside it p lies
 float outline(vec2 p,vec2 size,vec4 shape){
  vec2 u=p/(size*.5);
  float th=atan(u.y,u.x),n=shape.x;
  float R=pow(pow(abs(cos(th)),n)+pow(abs(sin(th)),n),-1.0/n);
  R*=1.0+shape.y*cos(th-shape.w)+shape.z*cos(2.0*th-2.0*shape.w+1.0);
  return (length(u)-R*${Ue})*min(size.x,size.y)*.5;
 }
 // where in its world's picture the point p of the slab looks (the world lies behind the face, and is as much of it as the slab's shape lets in)
 // (aim: the place of the picture its middle looks at, and how much nearer than the whole it is shown)
 vec2 inWorld(vec2 p,vec2 size,vec2 shift,vec3 aim){
  const float ASPECT=.72;
  float span=min(.84,.90*ASPECT*size.y/size.x)/aim.z;
  return vec2((p.x/size.y*span+shift.x)/ASPECT,p.y/size.y*span+shift.y)+aim.xy;
 }
`,_a=`
 uniform vec3 uCentre,uRight,uUp;uniform vec3 uQuad;
 varying vec3 vWorld;varying vec2 vP;
 void main(){
  // (the quad reaches below the slab: the water that falls from its lower edge is drawn there)
  vP=vec2(position.x*uQuad.x,position.y*uQuad.y+uQuad.z);
  vWorld=uCentre+uRight*vP.x+uUp*vP.y;
  gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.0);
 }
`,Ha=`
 uniform sampler2D tWorld;
 uniform float uHas,uLight,uClip,uGain,uFilm,uDry,uSince,uSeed,uHover,uNamed,uGone,uDark;
 uniform sampler2D tBeyond;uniform vec4 uPane;uniform vec2 uFrame;
 uniform vec3 uEye,uRight,uUp,uFace,uAim;uniform vec2 uSizeB,uLit;uniform vec4 uShape;
 varying vec3 vWorld;varying vec2 vP;
 ${we}
 ${Vt}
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
`,Ve=.049,Ga=`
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
   float tk=-1.5+float(k)*.4,tilt=${Ve.toFixed(4)}*tk,w=exp(-tk*tk*.5)*max(slant+tilt,0.0);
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
      float tall=max(aside*gap*${(Ve*.8).toFixed(4)}*(1.0+rise*rise)/d/(2.0*uTanV),.0025);
      sum+=textureGrad(tMirror,vec2(vUv.x,met),vec2(tall*uSpan*.125,0.0),vec2(0.0,tall))*w;
      break;
     }
    }
    x*=1.6;
   }
  }
  gl_FragColor=sum/max(all,1e-5);
 }
`,Na="varying vec3 vWorld;varying vec4 vClip;void main(){vec4 w=modelMatrix*vec4(position,1.0);vWorld=w.xyz;vClip=projectionMatrix*viewMatrix*w;gl_Position=vClip;}",Ua=`
 uniform sampler2D tDrawn,tWorld0,tWorld1,tWorld2;
 uniform vec3 uEye;uniform float uBurn,uStill;uniform vec2 uTan;
 // the slabs: their middles, their right and up and face, their sizes (z: how bright their world is shown, w: how far it has come alight), their shapes
 uniform vec3 uBlockC[3],uBlockR[3],uBlockU[3],uBlockN[3],uBlockAim[3];uniform vec4 uBlockSize[3],uBlockShape[3];
 // the line of the water each comes up through (xy its middle, z half its length, w the bearing of the eye from it);
 // and what it does to the water: x seconds since it broke the surface (and y how hard), z seconds it has stirred it from below, w how much falls from it
 uniform vec4 uBlockFoot[3],uBlockWave[3];
 varying vec3 vWorld;varying vec4 vClip;
 ${we}
 ${Vt}
 float hash2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
 // how much of the light that meets the water at this slant it throws back (c: the cosine of the slant from straight down)
 float mirrored(float c){
  float g=sqrt(.7769+c*c),a=(g-c)/(g+c),b=(c*(g+c)-1.0)/(c*(g-c)+1.0);
  return .5*a*a*(1.0+b*b);
 }
 ${ka}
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
 // (written once for the three of them, and gone through in a circle: with a text of its own for each the program took six seconds
 // to be put together, and now takes one)
 vec3 worldOf(int i,vec2 at,float soft){return i==0?textureLod(tWorld0,at,soft).rgb:i==1?textureLod(tWorld1,at,soft).rgb:textureLod(tWorld2,at,soft).rgb;}
 vec4 sunk(int i,vec3 S,vec3 rd){
  vec3 C=uBlockC[i],R=uBlockR[i],U=uBlockU[i],N=uBlockN[i],aim=uBlockAim[i];vec4 size=uBlockSize[i],shape=uBlockShape[i];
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
  vec3 picture=worldOf(i,inWorld(p-g*wide*1.2*(1.0-sqrt(max(1.0-e*e,0.0))),size.xy,vec2(0.0),aim),blur)*size.z;
  vec3 mean=worldOf(i,vec2(.5),6.0)*size.z;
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
   float tk=-1.5+float(k)*.75,tilt=${Ve.toFixed(4)}*tk,face=max(slant+tilt,0.0),w=exp(-tk*tk*.5)*face;
   float el=max(high+2.0*tilt,.004);
   sky+=skyDrawn(vec3(heading.x*cos(el),sin(el),heading.y*cos(el)),${(Ve*1.5).toFixed(4)})*mirrored(sin(face))*w;all+=w;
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
   vec4 s=sunk(i,vWorld,rd);
   below=below*(1.0-s.a)+s.rgb;
  }
  vec3 col=below*(1.0-F)+shown;
  // (far off, the mist hides the water as it hides the sky, and the two are one)
  gl_FragColor=vec4(hazed(col,min(dist,90.0)),1.0);
 }
`,Ft="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}",Va=`
 uniform sampler2D tSeen;
 uniform float uAspect,uBlur,uShown,uSoft,uSeenHeight;
 varying vec2 vUv;
 ${Aa}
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
`,oe=v=>(v=B(v),v*v*v*(10+v*(-15+6*v))),ie=(v,t,n)=>v+(t-v)*n,Ia=v=>(v.generateMipmaps=!0,v.minFilter=Gt,v.needsUpdate=!0,v),X=[{wide:[12,-.62,.235,1.5],tall:[6.6,-.5,.46,.96],shape:[3.7,.055,.03,-1.9],gain:1.15,aim:[.48,.5,.74]},{wide:[14.5,.655,.185,1.43],tall:[10,.64,.31,1.6],shape:[4.1,.045,.025,-1.2],gain:.78,aim:[.55,.53,.8]},{wide:[20,.315,.115,1.39],tall:[24,-.62,.27,1.42],shape:[3.4,.065,.035,-1.65],gain:1,aim:[.56,.47,1.15]}],D=4.5,tt=38.7,at=5,Oa=ee.high,Et=2.05,qa=.06,Rt=.56,$a=.14,Ka=3.4,Ya=.15,ja=.03,Te=2.8,Ct=3,Bt={fog:.09,tint:new te(.17,.2,.42)},Tt={fog:.0035,tint:new te(.058,.08,.19)},st=new te(.7,.77,.98),Dt=1.55;class Ja{id="lake";scene=new We;camera=new bt(38,1,.2,9e3);under=new bt(38,1,.2,9e3);noise=Ia(ha());common={...Ea(this.noise),uEye:{value:new y},uClip:{value:0}};drops;edges=[];asks;asksTall=[];address;names=[];turns=X.map(t=>Ta(t.shape));lit=[0,0,0,0];entered=0;through=-1;place=0;water;back;waterMaterial;blocks=[];materials=[];textures=[];rain=new Fa;draw=new De({vertexShader:Ft,fragmentShader:Ga,depthTest:!1,depthWrite:!1,blending:Ze,uniforms:{tMirror:{value:null},tDepth:{value:null},uHorizon:{value:.5},uTanV:{value:.344},uTanH:{value:.6},uSpan:{value:.5625},uEyeHeight:{value:3},uRange:{value:new fe(.2,9e3)}}});drawScene=new We;focus=new Xe(Q.focus[0],1.5);appear=Q.appear.map(t=>new Xe(t,Te));soar=Q.soar.map(t=>new Xe(t,Ct));stir=[0,0,0];broke=[0,0,0];left=[0,0,0];composeScene=new We;composeCamera=new Ht(-1,1,1,-1,0,1);compose=new De({vertexShader:Ft,fragmentShader:Va,depthTest:!1,depthWrite:!1,blending:Ze,uniforms:{tSeen:{value:null},tRain:{value:null},uAspect:{value:1.6},uRainAspect:{value:1.6},uRainHeight:{value:900},uSeenHeight:{value:900},uBlur:{value:0},uShown:{value:1},uSoft:{value:0}}});*built(){const t=(a,i,l={},d={})=>{const f=new De({vertexShader:a,fragmentShader:i,blending:Ze,uniforms:{...this.common,...l},...d});return this.materials.push(f),f},n=(a,i=0)=>(a.frustumCulled=!1,a.renderOrder=i,this.scene.add(a),a);this.back=n(new U(new re(2,2),t(Da,Wa,{},{depthTest:!1,depthWrite:!1})),-100);const s=n(new U(yield*Ca(),t(La,Pa)));yield,s.position.set(0,0,-D-tt),this.drops=new ba(t,we,X.length),yield,this.asks=Ee(Be.asks,5.4,st,this.common);for(const a of Be.asksTall)yield,this.asksTall.push(Ee(a,5.4,st,this.common));yield,this.address=Ee(Be.address,6.4,new te(.98,.76,.47),this.common);for(const a of Be.names)yield,this.names.push(Ee(a,7.5,st,this.common));yield,this.scene.add(this.drops.mesh,this.asks.mesh,...this.asksTall.map(a=>a.mesh),this.address.mesh,...this.names.map(a=>a.mesh));const h=()=>[new y,new y,new y],r=()=>[new J,new J,new J];for(const[a,i]of X.entries()){yield;const l=t(_a,Ha,{tWorld:{value:null},uHas:{value:0},uLight:{value:0},uGain:{value:i.gain},uFilm:{value:0},uDry:{value:0},uHover:{value:0},uNamed:{value:0},uGone:{value:0},uDark:{value:0},tBeyond:{value:null},uPane:{value:new J(0,0,1,1)},uFrame:{value:new fe(1,1)},uSince:{value:0},uSeed:{value:.37+a*.291},uLit:{value:new fe(0,1)},uCentre:{value:new y},uRight:{value:new y(1,0,0)},uUp:{value:new y(0,1,0)},uFace:{value:new y(0,0,1)},uQuad:{value:new y(1,1,0)},uSizeB:{value:new fe(1,1)},uShape:{value:new J().fromArray(i.shape)},uAim:{value:new y().fromArray(i.aim)}},{side:va,alphaToCoverage:!0});this.blocks.push({mesh:n(new U(new re(1,1),l)),material:l})}yield,this.waterMaterial=t(Na,Ua,{tDrawn:{value:null},tWorld0:{value:null},tWorld1:{value:null},tWorld2:{value:null},uBurn:{value:1},uStill:{value:0},uTan:{value:new fe(1,1)},uBlockC:{value:h()},uBlockR:{value:h()},uBlockU:{value:h()},uBlockN:{value:h()},uBlockSize:{value:r()},uBlockShape:{value:X.map(a=>new J().fromArray(a.shape))},uBlockAim:{value:X.map(a=>new y().fromArray(a.aim))},uBlockFoot:{value:r()},uBlockWave:{value:r()},uRings:{value:this.drops.rings},uRinging:{value:0}});const c=new re(16e3,16e3);c.rotateX(-Math.PI/2),this.water=n(new U(c,this.waterMaterial));const e=new U(new re(2,2),this.compose);e.frustumCulled=!1,this.composeScene.add(e);const o=new U(new re(2,2),this.draw);o.frustumCulled=!1,this.drawScene.add(o)}async load(t){await la(this.built());const n=Promise.all([Pe(t,this.scene,this.camera),Pe(t,this.composeScene,this.composeCamera),Pe(t,this.drawScene,this.composeCamera),this.rain.compile(t)]);this.textures.push(...await Ra(t,this.common)),await n}seen(t,n){return Le("edged, small copies",t,n,{edges:!0,depth:!0,mips:!0})}sheets(t,n){const s=Math.max(2,Math.floor(t/4)*2),h=Math.max(2,Math.floor(n/4)*2),r=Le("lake mirror",s,h,{depth:"read",mips:!0});return r.texture.anisotropy=8,this.rain.sheet(t,n),{mirror:r,drawn:Le("lake drawn",s,h)}}render(t,n){const{gl:s,p:h}=t,r=t.aspect,c=1-N(.62,.95,r),e=t.reduced?0:t.time,o=t.reduced,a=o?h>=ca.lake?pe.there:0:fa(h),i=a>=pe.there,l=t.width,d=t.height,{mirror:f,drawn:k}=this.sheets(l,d),m=oe(this.focus.step(h,t.dt,o)/this.focus.length),x=this.appear.map(g=>g.step(h,t.dt,o)),z=this.soar.map(g=>g.step(h,t.dt,o)),W=oe(Math.max(...x)/1.6),u=z.reduce((g,p)=>g+oe((p-.25)/2.6),0)/3,b=this.common,w=N(1,3.6-1.1*c,Ce.deep(a,c));b.uTime.value=e,b.uFogTint.value.lerpColors(Bt.tint,Tt.tint,w),b.uFog.value=Tt.fog+Bt.fog*Math.pow(1-w,2),Ce.step(t);const M=this.camera,E=B((Re(h)-Re(Q.clear[1]))/at),Y=ee.speed*at*(E-E*E*E+E*E*E*E/2)/D+(1-ee.speed*at*.5/D)*N(Q.clear[1],Q.end,h),I=Ce.drift,O=tt+D*(1-Y),L=i?{eye:new y(I.x*.9,ie(Oa,Et,u)+I.y*.3,-D*Y),yaw:Math.atan2(I.x*.9,O),pitch:Math.atan(Math.tan(ee.pitch(c)-qa*W*(1-u)+.012*u)),fov:ee.fov(c)}:Ce.pose(a,c);i||L.eye.sub(pa);const F=L.eye,ye=T.into,It=o?1:1-Math.exp(-t.dt*6),Ot=T.out>=1;if(this.lit.forEach((g,p)=>{this.lit[p]=g+((Ot&&(T.lit===p||ye===p)?1:0)-g)*It}),Math.abs(h-this.place)>.2&&(this.entered=0),this.place=h,ye>=0&&this.edges[ye]?(this.through=ye,this.entered=Math.min(1,this.entered+t.dt/Dt)):this.entered=Math.max(0,this.entered-t.dt/(Dt*.6)),this.entered>0){const g=this.edges[this.through],p=oe(this.entered),ae=oe(Math.min(1,this.entered*1.5)),H=Math.tan(L.fov*Math.PI/360),q=Math.min(g.high/(2*H),g.wide/(2*H*r))*.72,C=new y().crossVectors(g.right,g.up);F.lerp(new y().copy(g.centre).addScaledVector(C,q),p);const G=new y().copy(g.centre).sub(F);L.yaw=ie(L.yaw,Math.atan2(-G.x,-G.z),ae),L.pitch=ie(L.pitch,Math.atan2(G.y,Math.hypot(G.x,G.z)),ae)}T.gone=this.entered,T.through=this.entered>0?this.through:-1,ma(M,L,F,r);const he=M.getWorldDirection(new y).multiplyScalar(O).add(F),P=this.under;P.aspect=r,P.fov=M.fov,P.position.set(F.x,-F.y,F.z),P.lookAt(he.x,-he.y,he.z),P.updateProjectionMatrix(),P.updateMatrixWorld(!0);const R=this.waterMaterial.uniforms,xe=Math.tan(M.fov*Math.PI/360),be=xe*r;R.uTan.value.set(be,xe),this.blocks.forEach((g,p)=>{const ae=X[p],H=[...ae[r<.9?"tall":"wide"]];r<.9&&(H[2]*=Math.min(1,.52/r));const q=H[2]*2*be*H[0],C=q*H[3],G=H[1]*be*H[0],ke=-D-H[0],Oe=new y(-G,0,-D-ke).normalize(),$=new y(Oe.z,0,-Oe.x),qe=Oe.clone().negate(),Se=x[p],le=z[p],$e=1-Math.pow(1-B(Se/Te),2.6),nt=o?0:Math.sin(e*.9+p*2.1),Zt=-(C*Math.sin(Rt)+$a)-Ka*(1-$e)+.035*nt*$e,Xt=Math.sin(Math.PI*B(le/.36))*.14,ht=St(le-.26,4.7,.5),Jt=St(le-.38,4,.62),ea=Ya+(o?0:.03*Math.sin(e*.8+p*1.7))+.07*this.lit[p],Me=ie(Zt-Xt,ea,ht),ce=ie(Rt+.02*nt*$e,Math.PI/2-ja+(o?0:.008*Math.sin(e*.63+p)),Jt),se=qe.clone().multiplyScalar(Math.cos(ce)).add(new y(0,Math.sin(ce),0)),lt=new y().crossVectors($,se),ze=new y(G,Me,ke).addScaledVector(se,C/2),S=g.material.uniforms,ct=1.2;S.uCentre.value.copy(ze),S.uRight.value.copy($),S.uUp.value.copy(se),S.uFace.value.copy(lt),S.uQuad.value.set(q,C+ct,-ct/2),S.uSizeB.value.set(q,C),S.uLit.value.set($.x*(0-G)+$.z*(-80-ke),0).normalize().multiplyScalar(.8).setY(.6);const Ae=t.worlds[p]??null,ut=oe(Se/(Te*.45));S.tWorld.value=Ae,S.uHas.value=Ae?1:0,S.uLight.value=ut;const Ke=(de,je)=>(de[p]=je?o?60:de[p]+t.dt:0,de[p]),ta=Ke(this.stir,Se>Te*.45),ue=Ke(this.broke,le>0&&Me+C*Math.sin(ce)>0),aa=Ke(this.left,le>0&&Me>0);S.uHover.value=this.lit[p]*(1-this.entered);const Ye=this.entered>0&&p===this.through&&t.beyond?this.entered:0;if(S.uNamed.value=B((T.out-.3)/.5)*(1-N(0,.4,this.entered)),S.uGone.value=Ye,S.uDark.value=p===0?N(.7,.98,Ye):0,Ye>0){const de=q*.44,je=C*.44,vt=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([ve,sa])=>new y().copy(ze).addScaledVector($,de*ve).addScaledVector(se,je*sa).project(M)),ft=vt.map(ve=>B(ve.x*.5+.5)),pt=vt.map(ve=>B(ve.y*.5+.5));T.pane=[Math.min(...ft),Math.min(...pt),Math.max(...ft),Math.max(...pt)],S.uPane.value.fromArray(T.pane),S.uFrame.value.set(l,d),S.tBeyond.value=t.beyond}S.uSince.value=ue,S.uFilm.value=ue>0?Math.exp(-ue/3.6):0,S.uDry.value=B((ue-.3)/2),this.edges[p]={free:aa,centre:ze,right:$,up:se,wide:q,high:C,power:ae.shape[0]},g.mesh.visible=Se>0&&Me+C*Math.sin(ce)>-.01,R[`tWorld${p}`].value=Ae,R.uBlockC.value[p].copy(ze),R.uBlockR.value[p].copy($),R.uBlockU.value[p].copy(se),R.uBlockN.value[p].copy(lt),R.uBlockSize.value[p].set(q,C,ae.gain,Ae?ut:0);const dt=ie(C*Math.cos(ce),0,B(ht*1.4));R.uBlockFoot.value[p].set(G+qe.x*dt,ke+qe.z*dt,q*.42,Math.atan2($.z,$.x)),R.uBlockWave.value[p].set(ue,1,o?0:ta,0)}),R.uStill.value=0,this.drops.step(t.dt,this.edges,o),R.uRinging.value=this.drops.rings.some(g=>g.z<_e)?1:0,this.drops.mesh.material.uniforms.uPixel.value=2*xe/d,this.write(h,M,r,c);const qt=s.getRenderTarget(),$t=s.getClearColor(new te),Kt=s.getClearAlpha(),Yt=s.autoClear;s.autoClear=!0,s.setClearColor(0,0),this.water.visible=!1,this.back.visible=!1,b.uClip.value=1,b.uEye.value.copy(P.position);const jt=this.blocks.map(g=>g.material.uniforms.uGone.value);this.blocks.forEach(g=>{g.material.uniforms.uGone.value=0}),s.setRenderTarget(f),s.clear(),s.render(this.scene,P),this.blocks.forEach((g,p)=>{g.material.uniforms.uGone.value=jt[p]});const j=this.draw.uniforms,Qt=new y(F.x+(he.x-F.x)*200,0,F.z+(he.z-F.z)*200).project(M);j.tMirror.value=f.texture,j.tDepth.value=f.depthTexture,j.uHorizon.value=.5-.5*Qt.y,j.uTanV.value=xe,j.uTanH.value=be,j.uSpan.value=f.height/f.width,j.uEyeHeight.value=F.y,j.uRange.value.set(P.near,P.far),s.setRenderTarget(k),s.render(this.drawScene,this.composeCamera),s.setClearColor(0,1),this.water.visible=!0,this.back.visible=!0,b.uClip.value=0,b.uEye.value.copy(F),R.tDrawn.value=k.texture;const Ie=a<pe.over-1.05?this.seen(Math.ceil(l/2),Math.ceil(d/2)):this.seen(l,d);s.setRenderTarget(Ie),s.clear(),s.render(this.scene,M);const ot=z.reduce((g,p)=>g+B(p/Ct),0)/3,it=N(pe.over-1,pe.over+.25,a);this.rain.step(t.dt,r,it*(1-.35*ot),o);const _=this.compose.uniforms;_.tSeen.value=Ie.texture,_.uSeenHeight.value=Ie.height,_.uAspect.value=r,_.uRainAspect.value=r,_.uRainHeight.value=d,_.uBlur.value=.0046*(1-m),_.uSoft.value=3.9*m;const rt=(1-.5*m)*N(0,.4,it)*(1-N(.05,.75,ot))*(1-N(.15,.8,this.entered));_.uShown.value=rt,(rt>0||!_.tRain.value)&&(_.tRain.value=this.rain.draw(s,l,d)),s.setRenderTarget(n),s.render(this.composeScene,this.composeCamera),s.setRenderTarget(qt),s.setClearColor($t,Kt),s.autoClear=Yt}write(t,n,s,h){const r=Math.tan(ee.fov(h)*Math.PI/360),c=r*s,e=Math.tan(ee.pitch(h)+.012),o=B((Re(t)-Re(Q.settle)+.2)/1.5),a=1-N(0,.35,this.entered);T.out=o;const i=(u,b,w,M,E,V,Y,I)=>{u.mesh.visible=o>V&&a>0,u.mesh.scale.setScalar(E),u.mesh.position.set(b,w,-D-M);const O=u.material.uniforms;O.uOut.value=B((o-V)/(1-V)),O.uGlow.value=Y,O.uHaze.value=I*a},l=tt-.6,d=u=>Et+l*(e+u*r);if(h<.5)this.asksTall.forEach(u=>{u.mesh.visible=!1}),i(this.asks,0,d(.7),l,Math.min(1.16*c,1.32*r*1.6)*l/this.asks.ratio,0,0,1);else{this.asks.mesh.visible=!1;const u=1.52*c*l/this.asksTall[0].ratio;i(this.asksTall[0],0,d(.74),l,u,0,0,1),i(this.asksTall[1],0,d(.74)-u*1.75,l,u,.2,0,1)}const f=s<.9,k=f?5.6:12.2,m=Math.min(.6*c*(f?Math.min(1,.62/s):1),1.08*r)*k/this.address.ratio*(f?2.6:1);i(this.address,0,.03,k,m,.35,this.lit[3],1),this.names.forEach((u,b)=>{const w=this.edges[b];if(!w)return;const M=new y().crossVectors(w.right,w.up),E=-D-w.centre.z,V=Math.min((.0172+.0035*h)*2*r*E,(.48+.06*h)*Math.min(w.wide,.75*w.high)/u.ratio),Y=Ue*w.wide/2,I=Ue*w.high/2,O=this.turns[b];i(u,0,0,0,1,.4,this.lit[b],.86+.14*this.lit[b]),u.mesh.position.copy(w.centre).addScaledVector(M,.012),u.mesh.quaternion.setFromRotationMatrix(new ua().makeBasis(w.right,w.up,M));const L=Math.max(-.85,Ba(X[b].shape,O,(u.ratio/2+.1)*V/Y,.35*V/I));u.material.uniforms.uForm.value.set(V/Y,0,0,0,V/I,L,0,0,1).premultiply(new kt().fromArray(O).transpose()).premultiply(new kt().set(Y,0,0,0,I,0,0,0,1))});const x=u=>(u.project(n),[u.x*.5+.5,.5-u.y*.5]),z=(u,b,w)=>{u.left=Math.min(b[0],w[0]),u.top=Math.min(b[1],w[1]),u.width=Math.abs(w[0]-b[0]),u.height=Math.abs(w[1]-b[1])},W=this.address.ratio*m/2;z(T.address,x(new y(-W,m*1.7,-D-k)),x(new y(W,-m*.7,-D-k))),this.edges.forEach((u,b)=>z(T.slabs[b],x(u.centre.clone().addScaledVector(u.right,-u.wide*.45).addScaledVector(u.up,u.high*.45)),x(u.centre.clone().addScaledVector(u.right,u.wide*.45).setY(-.05))))}look(){return{...ga,light:!1}}pictures(){return da(this.scene,this.composeScene,...this.textures)}dispose(){for(const t of this.materials)t.dispose();for(const t of this.textures)t.dispose();this.scene.traverse(t=>{t instanceof U&&t.geometry.dispose()}),this.compose.dispose(),this.composeScene.traverse(t=>{t instanceof U&&t.geometry.dispose()}),this.draw.dispose(),this.noise.dispose(),this.rain.dispose()}}export{Ja as LakeAct};
