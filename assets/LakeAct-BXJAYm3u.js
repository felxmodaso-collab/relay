import{p as K,I as He,a as Ct,Y as ea,a4 as Tt,X as Ge,M as H,O as ta,f as me,g as Wt,C as Dt,e as We,i as De,j as Lt,k as ae,t as Le,m as Pe,l as j,a0 as ft,L as pt,a8 as mt,T as Pt,U as je,ap as aa,a1 as gt,aw as wt,aA as Ee,aB as sa,n as yt,o as oa,b as p,aC as ue,V as de,h as Qe,aD as Y,az as ia,x as _,a3 as R,u as Be,aE as C,d as ra,y as na,q as ha}from"./index-CDOuHBQB.js";import{B as Xe,s as xt}from"./beat-CcWZmjib.js";import{W as ve,o as la,p as Re,b as ca,a as ua,L as da,c as $}from"./passage-WHKC0e-4.js";const U=360,va=9.81,Ne=36,_e=3.4,kt=1.5,bt=13,Ze=[1.1,3],Je=v=>{const t=Math.sin(v*127.1+311.7)*43758.5453123;return t-Math.floor(t)},fa=`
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
 }`,pa=v=>`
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
 }`;class ma{mesh;rings=Array.from({length:Ne},()=>new K(0,0,99,0));drop=new He(new Float32Array(U*4),4);body=new He(new Float32Array(U*2),2);at=new Float32Array(U*3);speed=new Float32Array(U*3);size=new Float32Array(U);next=0;ring=0;seed=1;since=0;threads;late;constructor(t,o,a){this.threads=Array.from({length:a},(l,e)=>Array.from({length:bt},(r,s)=>{const n=(s+.15+.7*Je(e*31+s))/bt*2-1;return{at:Math.sign(n)*Math.pow(Math.abs(n),1.35)*.74,period:.17+.34*Je(e*17+s+50),own:Je(e*13+s+90),given:0}})),this.late=Array.from({length:a},(l,e)=>({next:2.2+e*.7}));const h=new Ct,i=new ea;i.setAttribute("position",new Tt([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),h.setAttribute("position",i.getAttribute("position")),h.setIndex([0,1,2,0,2,3]),h.instanceCount=U,this.drop.setUsage(Ge),this.body.setUsage(Ge),h.setAttribute("aDrop",this.drop),h.setAttribute("aBody",this.body),this.mesh=new H(h,t(fa,pa(o),{uPixel:{value:.001}},{transparent:!0,depthWrite:!1,blending:Dt,blendEquation:Wt,blendSrc:me,blendDst:ta})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8}chance(){return this.seed=this.seed*16807%2147483647,this.seed/2147483647}let_(t,o,a,h,i,l,e){const r=this.next;this.next=(r+1)%U,this.at.set([t,o,a],r*3),this.speed.set([h,i,l],r*3),this.size[r]=e}meets(t){const o=this.at[t*3],a=this.at[t*3+2],h=this.size[t],i=-this.speed[t*3+1];if(this.size[t]=0,(h>.0035&&(this.since>.13||h>.011)||h<=.0035&&this.chance()<.2)&&(h>.0035&&(this.since=0),this.rings[this.ring].set(o,a,0,Math.min(1,h/.0105)*Math.min(1,i/1.6)),this.ring=(this.ring+1)%Ne),h<=.0035)return;const l=h>.011,e=(l?5:2)+Math.floor(this.chance()*3);l&&this.let_(o,.004,a,0,1.75+.35*this.chance(),0,.006);for(let r=0;r<e;r++){const s=this.chance()*6.283,n=.1+.28*this.chance();this.let_(o,.004,a,Math.cos(s)*n,(.6+(l?1.3:.7)*this.chance())*Math.min(1,i/1.7),Math.sin(s)*n,.0026+9e-4*this.chance())}}step(t,o,a){if(a){this.size.fill(0);for(const l of this.rings)l.z=99;this.write();return}const h=Math.max(1,Math.ceil(t/.012)),i=Math.min(t,.1)/h;for(let l=0;l<h;l++){this.since+=i;for(const e of this.rings)e.z+=i;for(let e=0;e<U;e++)if(!(this.size[e]<=0)){this.speed[e*3+1]-=va*i;for(let r=0;r<3;r++)this.at[e*3+r]+=this.speed[e*3+r]*i;this.at[e*3+1]<=0&&this.meets(e)}o.forEach((e,r)=>{const s=this.late[r];if(e.free<=0)s.next=2.2+r*.7;else if(e.free>s.next){s.next=e.free+Ze[0]+(Ze[1]-Ze[0])*this.chance();const n=(this.chance()-.5)*.34*e.wide,c=e.centre.clone().addScaledVector(e.right,n).addScaledVector(e.up,-e.high*.43+.01);this.let_(c.x,c.y,c.z,0,0,0,.0125+.0035*this.chance())}for(const n of this.threads[r]){if(e.free<=0){n.given=0;continue}const c=Math.max(e.free-(h-1-l)*i,0),g=(kt*(1-Math.exp(-c/kt))+1.1*(1-Math.exp(-c/.3)))/n.period+n.own;for(;n.given<Math.floor(g);){n.given++;const m=n.at*e.wide*.5+(this.chance()-.5)*.012,b=Math.min(Math.abs(n.at)/.86,1),k=-e.high*.43*Math.pow(Math.max(1-Math.pow(b,e.power),0),1/e.power)+.012,S=e.centre.clone().addScaledVector(e.right,m).addScaledVector(e.up,k);S.y>.01&&this.let_(S.x,S.y,S.z,0,0,0,.0062+.0036*this.chance())}}})}this.write()}write(){const t=this.drop.array,o=this.body.array;for(let a=0;a<U;a++)t[a*4]=this.at[a*3],t[a*4+1]=this.at[a*3+1],t[a*4+2]=this.at[a*3+2],t[a*4+3]=Math.abs(this.speed[a*3+1])/110,o[a*2]=this.size[a];this.drop.needsUpdate=!0,this.body.needsUpdate=!0}}const ga=`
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
`,z=1500,St=520,wa=55e-6,O=.0086,fe=.3,_t=.575,ya=`
 attribute vec4 aDrop;attribute vec4 aMore;
 uniform float uPaneAspect,uPaneHeight;
 varying vec2 vQ;varying vec4 vDrop;varying vec4 vMore;
 void main(){
  vQ=position.xy;vDrop=aDrop;vMore=aMore;
  // (the least of them is still a point of the picture across, or it would come and go between the points)
  vDrop.z=max(aDrop.z,1.15/uPaneHeight);
  // (a drop that runs is drawn out along its way)
  vec2 reach=vDrop.z/${_t.toFixed(3)}*vec2(1.0,aMore.x)*1.12;
  vec2 at=aDrop.xy+position.xy*reach+vec2(0.0,(aMore.x-1.0)*vDrop.z*.55);
  gl_Position=vec4(at.x/uPaneAspect*2.0-1.0,at.y*2.0-1.0,0.0,1.0);
 }
`,xa=`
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
  float e=min(d/${_t.toFixed(3)},1.25);
  vec2 thrown=normalize(q+1e-5)*e*(.62+.60*e*e)*(.62+.55*fract(vDrop.w*17.0));
  gl_FragColor=vec4(hill,hill*thrown,hill*vDrop.z);
 }
`,ka=`
 uniform sampler2D tRain;uniform float uRainAspect,uRainHeight;
 // seen: the scene (sharp, with its pyramid); col: the scene as the eye has it at this point (out of focus or not);
 // shown: how plainly the drops are seen; soft: how far out of focus the pane itself is (levels of its pyramid)
 vec3 rained(sampler2D seen,vec3 col,vec2 uv,float shown,float soft){
  vec4 f=textureLod(tRain,uv,soft);
  float edge=max(fwidth(f.r),.02)*(1.0+soft);
  if(f.r<${(fe*.35).toFixed(3)}||shown<=0.0)return col;
  float cover=smoothstep(${fe.toFixed(2)}-edge,${fe.toFixed(2)}+edge,f.r);
  vec2 thrown=f.gb/f.r;float size=f.a/f.r;
  // the whole scene, small and upside down: what is above shows in the drop's lower half
  // (a lens of so short a focus takes in far more than the frame holds: what lies beyond the frame is what the frame has at its edge)
  const float REACH=.95;
  vec2 at=uv-thrown*REACH*vec2(1.0/uRainAspect,1.0);
  float lod=clamp(log2(REACH/max(size,.0005))-1.4,0.0,8.0);
  vec3 through=textureLod(seen,clamp(at,.004,.996),lod).rgb;
  // at its very edge the sight is thrown wider than there is anything to see, and the drop is dark there
  through*=1.0-.60*(1.0-smoothstep(0.0,.20,smoothstep(${fe.toFixed(2)},${(fe*2.1).toFixed(2)},f.r)));
  // a drop gathers the light of all it shows: brighter than the glass about it
  through*=1.22;
  return mix(col,through,cover*shown);
 }
`;class ba{x=new Float32Array(z);y=new Float32Array(z);r=new Float32Array(z);seed=new Float32Array(z);run=new Float32Array(z);age=new Float32Array(z);stuck=new Float32Array(z);gone=new Float32Array(z);into=new Int16Array(z);join=new Float32Array(z);n=0;aspect=0;owed=0;state=12345;drop=new He(new Float32Array(z*4),4);more=new He(new Float32Array(z*4),4);geometry=new Ct;material=new We({vertexShader:ya,fragmentShader:xa,uniforms:{uPaneAspect:{value:1},uPaneHeight:{value:900}},depthTest:!1,depthWrite:!1,transparent:!0,blending:Dt,blendEquation:Wt,blendSrc:me,blendDst:me,blendSrcAlpha:me,blendDstAlpha:me});scene=new De;camera=new Lt(-1,1,1,-1,0,1);constructor(){const t=new ae(2,2);this.geometry.index=t.index,this.geometry.setAttribute("position",t.getAttribute("position")),this.drop.setUsage(Ge),this.more.setUsage(Ge),this.geometry.setAttribute("aDrop",this.drop),this.geometry.setAttribute("aMore",this.more),this.geometry.instanceCount=0;const o=new H(this.geometry,this.material);o.frustumCulled=!1,this.scene.add(o)}random(){return this.state=Math.imul(this.state,1664525)+1013904223>>>0,this.state/4294967296}size(){const t=this.random();return .0021+.006*Math.pow(t,2.3)}add(t,o,a,h=9){if(this.n>=z)return-1;const i=this.n++;return this.x[i]=t,this.y[i]=o,this.r[i]=a,this.seed[i]=this.random(),this.run[i]=0,this.age[i]=h,this.stuck[i]=0,this.gone[i]=0,this.into[i]=-1,this.join[i]=0,i}remove(t){const o=--this.n;t!==o&&(this.x[t]=this.x[o],this.y[t]=this.y[o],this.r[t]=this.r[o],this.seed[t]=this.seed[o],this.run[t]=this.run[o],this.age[t]=this.age[o],this.stuck[t]=this.stuck[o],this.gone[t]=this.gone[o],this.into[t]=this.into[o],this.join[t]=this.join[o]);for(let a=0;a<this.n;a++)this.into[a]===o?this.into[a]=t===o?-1:t:this.into[a]===t&&(this.into[a]=-1)}touching(t,o,a,h=-1){let i=-1,l=1e9;for(let e=0;e<this.n;e++){if(e===h||this.into[e]>=0)continue;const r=this.x[e]-t,s=this.y[e]-o,n=(this.r[e]+a)*.92;if(Math.abs(s)>n||Math.abs(r)>n)continue;const c=r*r+s*s;c<n*n&&c<l&&(l=c,i=e)}return i}settle(t,o){this.n=0,this.aspect=t,this.owed=0,this.state=12345;const a=Math.min(z-80,Math.round(St*t*o));for(let h=0;this.n<a&&h<a*4;h++){const i=this.size()*(.55+.45*this.random()),l=this.random()*t,e=this.random();this.touching(l,e,i*1.6)<0&&this.add(l,e,i)}}step(t,o,a,h){if((Math.abs(o-this.aspect)>.02||this.n===0&&(a>.5||h))&&this.settle(o,a),this.aspect=o,h)return;const i=32,l=St*o*a;for(this.owed+=t*Math.max(l/i,(l-this.n)*.55);this.owed>=1;){this.owed-=1;const e=this.random()<.012?O*(1.02+.25*this.random()):this.size(),r=this.random()*o,s=this.random()*1.04,n=this.touching(r,s,e);if(n>=0){const c=this.r[n],g=c*c*c+e*e*e,m=e*e*e/g;this.x[n]+=(r-this.x[n])*m,this.y[n]+=(s-this.y[n])*m,this.r[n]=Math.cbrt(g),this.age[n]=Math.min(this.age[n],.06)}else this.add(r,s,e,0)}for(let e=this.n-1;e>=0;e--){this.age[e]+=t;const r=this.into[e];if(r>=0){this.join[e]+=t/.14;const s=Math.min(this.join[e],1);if(this.x[e]+=(this.x[r]-this.x[e])*s*.5,this.y[e]+=(this.y[r]-this.y[e])*s*.5,s>=1){const n=this.r[r]**3+this.r[e]**3;this.r[r]=Math.cbrt(n),this.age[r]=Math.min(this.age[r],.08),this.remove(e)}continue}if(this.r[e]-=wa*t*(this.r[e]<.0022?1.5:1),this.r[e]<7e-4){this.remove(e);continue}if(this.r[e]>O||this.run[e]>0){if(this.stuck[e]>0)this.stuck[e]-=t,this.run[e]*=Math.exp(-t*14);else{const c=.07+34*(this.r[e]-O*.82);this.run[e]+=(Math.max(c,.03)-this.run[e])*(1-Math.exp(-t*3.2)),this.random()<t*(this.r[e]>O*1.25?.7:1.9)&&(this.stuck[e]=.1+.55*this.random())}const s=this.run[e]*t;this.y[e]-=s,this.x[e]+=(this.random()-.5)*s*.55,this.gone[e]+=s;const n=this.touching(this.x[e],this.y[e]-this.r[e]*.4,this.r[e],e);if(n>=0&&this.r[n]<=this.r[e]*1.15&&(this.into[n]=e,this.join[n]=0),this.gone[e]>this.r[e]*(2.6+2.2*this.random())&&this.r[e]>O*.6){const c=this.r[e]*(.16+.16*this.random());this.add(this.x[e]+(this.random()-.5)*this.r[e]*.5,this.y[e]+this.r[e]*1.5,c,0),this.r[e]=Math.cbrt(Math.max(this.r[e]**3-c**3*1.5,1e-12)),this.gone[e]=0}if(this.r[e]<O*.72&&this.stuck[e]<=0&&(this.run[e]*=Math.exp(-t*6),this.run[e]<.004&&(this.run[e]=0)),this.y[e]<-.03){this.remove(e);continue}}}}sheet(t,o){return Le("rain",t,o,{mips:!0})}draw(t,o,a){const h=this.sheet(o,a),i=this.drop.array,l=this.more.array;for(let s=0;s<this.n;s++){const n=this.age[s],c=n<.5?1-Math.exp(-n*26)*Math.cos(n*38):1,g=Math.min(this.run[s]/.22,1),m=Math.min(this.r[s]/O,1.3);i[s*4]=this.x[s],i[s*4+1]=this.y[s],i[s*4+2]=this.r[s]*(.25+.75*c),i[s*4+3]=this.seed[s],l[s*4]=1+.85*g,l[s*4+1]=.25+.75*m*m+.5*g,l[s*4+2]=.1+.07*m+.11*(this.seed[s]*7%1),l[s*4+3]=this.into[s]>=0?1-.5*Math.min(this.join[s],1):1}this.drop.needsUpdate=!0,this.more.needsUpdate=!0,this.geometry.instanceCount=this.n,this.material.uniforms.uPaneAspect.value=o/a,this.material.uniforms.uPaneHeight.value=a;const e=t.getRenderTarget(),r=t.autoClear;return t.setRenderTarget(h),t.autoClear=!1,t.setClearColor(0,0),t.clear(!0,!1,!1),t.render(this.scene,this.camera),t.autoClear=r,t.setRenderTarget(e),h.texture}get count(){return this.n}async compile(t){await Pe(t,this.scene,this.camera)}dispose(){this.geometry.dispose(),this.material.dispose()}}const se={half:1.151917,low:-.017453,high:.715585,white:12,sky:"/relay/textures/stage/lake-sky.webp",env:"/relay/textures/stage/lake-env.webp"},ge=`
 uniform sampler2D tSky,tEnv,tNoise;
 uniform float uTime,uFog,uSkyKeep;uniform vec3 uFogTint,uSkyTint;
 const float SKY_HALF=${se.half.toFixed(6)},SKY_LOW=${se.low.toFixed(6)},SKY_HIGH=${se.high.toFixed(6)},SKY_WHITE=${se.white.toFixed(1)};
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
`;function Sa(v){return{tSky:{value:null},tEnv:{value:null},tNoise:{value:v},uTime:{value:0},uFog:{value:0},uFogTint:{value:new j(.5,.55,.74)},uSkyKeep:{value:.15},uSkyTint:{value:new j(.0492,.081,.2218)}}}async function za(v,t){const[o,a]=await Promise.all([ft(se.sky),ft(se.env)]);return o.colorSpace=pt,o.wrapS=o.wrapT=mt,o.generateMipmaps=!0,o.minFilter=Pt,o.magFilter=je,o.anisotropy=8,o.needsUpdate=!0,a.colorSpace=pt,a.wrapS=aa,a.wrapT=mt,a.generateMipmaps=!1,a.minFilter=je,a.magFilter=je,a.needsUpdate=!0,await gt(v,o),await gt(v,a),t.tSky.value=o,t.tEnv.value=a,[o,a]}function Ma(){const v=[],t=(e,r)=>{e.setAttribute("aPart",new Tt(new Float32Array(e.getAttribute("position").count).fill(r),1)),v.push(e.index?e.toNonIndexed():e)};for(const e of[-1,1]){const r=new wt(.365,.435,9.16,32,8);r.translate(0,(6.76+2.4)/2-2.4,0),r.rotateZ(e*.03),r.translate(e*2.6,0,0),t(r,0);const s=new wt(.452,.47,1.25,32,1);s.translate(0,.12,0),s.rotateZ(e*.03),s.translate(e*2.6,0,0),t(s,1);for(const n of[-1,1]){const c=new Ee(.16,.2,.44);c.translate(e*(2.6-.19)+n*.47,5.93,0),t(c,0)}}t(new Ee(8.3,.45,.3).translate(0,5.665,0),0),t(new Ee(.7,.86,.24).translate(0,6.3,0),0);const i=(e,r,s,n,c,g)=>{const m=new Ee(e,r,s,56,1,1),b=m.getAttribute("position");for(let k=0;k<b.count;k++){const S=b.getX(k),V=Math.abs(S)/(e/2),Q=b.getY(k)>0?1:1-.34*r/e*2;b.setXYZ(k,S*Q,b.getY(k)+n+c*Math.pow(V,2.4),b.getZ(k))}m.computeVertexNormals(),t(m,g)};i(8.55,.42,.5,6.93,.3,0),i(9.36,.34,.7,7.31,.44,0),i(9.56,.12,.82,7.54,.47,2);const l=sa(v,!1);for(const e of v)e.dispose();return l.computeBoundingSphere(),l}const Aa="varying vec3 vDir;void main(){vec4 v=inverse(projectionMatrix)*vec4(position.xy,1.0,1.0);vDir=transpose(mat3(viewMatrix))*(v.xyz/v.w);gl_Position=vec4(position.xy,1.0,1.0);}",Fa=`
 uniform float uClip;
 varying vec3 vDir;
 ${ge}
 void main(){
  vec3 d=normalize(vDir);
  gl_FragColor=vec4(hazed(skyAt(vec3(d.x,abs(d.y)+1e-4,d.z),0.0),20.0),0.0);
 }
`,Ea=`
 attribute float aPart;
 varying vec3 vN,vWorld;varying float vPart;
 void main(){vec4 w=modelMatrix*vec4(position,1.0);vWorld=w.xyz;vN=normalize(mat3(modelMatrix)*normal);vPart=aPart;gl_Position=projectionMatrix*viewMatrix*w;}
`,Ba=`
 uniform vec3 uEye;uniform float uClip;
 varying vec3 vN,vWorld;varying float vPart;
 ${ge}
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
`,Ht=`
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
`,Ra=`
 uniform vec3 uCentre,uRight,uUp;uniform vec3 uQuad;
 varying vec3 vWorld;varying vec2 vP;
 void main(){
  // (the quad reaches below the slab: the water that falls from its lower edge is drawn there)
  vP=vec2(position.x*uQuad.x,position.y*uQuad.y+uQuad.z);
  vWorld=uCentre+uRight*vP.x+uUp*vP.y;
  gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.0);
 }
`,Ca=`
 uniform sampler2D tWorld;
 uniform float uHas,uLight,uClip,uGain,uFilm,uDry,uSince,uSeed,uHover,uNamed,uGone,uDark;
 uniform sampler2D tBeyond;uniform vec4 uPane;uniform vec2 uFrame;
 uniform vec3 uEye,uRight,uUp,uFace,uAim;uniform vec2 uSizeB,uLit;uniform vec4 uShape;
 varying vec3 vWorld;varying vec2 vP;
 ${ge}
 ${Ht}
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
`,Ue=.049,Ta=`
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
   float tk=-1.5+float(k)*.4,tilt=${Ue.toFixed(4)}*tk,w=exp(-tk*tk*.5)*max(slant+tilt,0.0);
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
      float tall=max(aside*gap*${(Ue*.8).toFixed(4)}*(1.0+rise*rise)/d/(2.0*uTanV),.0025);
      sum+=textureGrad(tMirror,vec2(vUv.x,met),vec2(tall*uSpan*.125,0.0),vec2(0.0,tall))*w;
      break;
     }
    }
    x*=1.6;
   }
  }
  gl_FragColor=sum/max(all,1e-5);
 }
`,Wa="varying vec3 vWorld;varying vec4 vClip;void main(){vec4 w=modelMatrix*vec4(position,1.0);vWorld=w.xyz;vClip=projectionMatrix*viewMatrix*w;gl_Position=vClip;}",Da=`
 uniform sampler2D tDrawn,tWorld0,tWorld1,tWorld2;
 uniform vec3 uEye;uniform float uBurn,uStill;uniform vec2 uTan;
 // the slabs: their middles, their right and up and face, their sizes (z: how bright their world is shown, w: how far it has come alight), their shapes
 uniform vec3 uBlockC[3],uBlockR[3],uBlockU[3],uBlockN[3],uBlockAim[3];uniform vec4 uBlockSize[3],uBlockShape[3];
 // the line of the water each comes up through (xy its middle, z half its length, w the bearing of the eye from it);
 // and what it does to the water: x seconds since it broke the surface (and y how hard), z seconds it has stirred it from below, w how much falls from it
 uniform vec4 uBlockFoot[3],uBlockWave[3];
 varying vec3 vWorld;varying vec4 vClip;
 ${ge}
 ${Ht}
 float hash2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
 // how much of the light that meets the water at this slant it throws back (c: the cosine of the slant from straight down)
 float mirrored(float c){
  float g=sqrt(.7769+c*c),a=(g-c)/(g+c),b=(c*(g+c)-1.0)/(c*(g-c)+1.0);
  return .5*a*a*(1.0+b*b);
 }
 ${ga}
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
   float tk=-1.5+float(k)*.75,tilt=${Ue.toFixed(4)}*tk,face=max(slant+tilt,0.0),w=exp(-tk*tk*.5)*face;
   float el=max(high+2.0*tilt,.004);
   sky+=skyDrawn(vec3(heading.x*cos(el),sin(el),heading.y*cos(el)),${(Ue*1.5).toFixed(4)})*mirrored(sin(face))*w;all+=w;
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
`,zt="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}",La=`
 uniform sampler2D tSeen;
 uniform float uAspect,uBlur,uShown,uSoft,uSeenHeight;
 varying vec2 vUv;
 ${ka}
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
`,ee=v=>(v=R(v),v*v*v*(10+v*(-15+6*v))),te=(v,t,o)=>v+(t-v)*o,Pa=v=>(v.generateMipmaps=!0,v.minFilter=Pt,v.needsUpdate=!0,v),pe=[{wide:[12,-.62,.235,1.5],tall:[6.6,-.5,.46,.96],shape:[3.7,.055,.03,-1.9],gain:1.15,aim:[.48,.5,.74]},{wide:[14.5,.655,.185,1.43],tall:[10,.64,.31,1.6],shape:[4.1,.045,.025,-1.2],gain:.78,aim:[.55,.53,.8]},{wide:[20,.315,.115,1.39],tall:[24,-.62,.27,1.42],shape:[3.4,.065,.035,-1.65],gain:1,aim:[.56,.47,1.15]}],T=4.5,et=38.7,tt=5,_a=$.high,Mt=2.05,Ha=.06,At=.56,Ga=.14,Na=3.4,Ua=.15,Va=.03,Ce=2.8,Ft=3,Et={fog:.09,tint:new j(.17,.2,.42)},Bt={fog:.0035,tint:new j(.058,.08,.19)},Te=new j(.7,.77,.98),Rt=1.55;class Oa{id="lake";scene=new De;camera=new yt(38,1,.2,9e3);under=new yt(38,1,.2,9e3);noise=Pa(oa());common={...Sa(this.noise),uEye:{value:new p},uClip:{value:0}};drops;edges=[];asks=ue("РАССКАЖИТЕ О ПРОЕКТЕ",5.4,Te,this.common);asksTall=[ue("РАССКАЖИТЕ",5.4,Te,this.common),ue("О ПРОЕКТЕ",5.4,Te,this.common)];address=ue("TELEGRAM @ENSSEL",6.4,new j(.98,.76,.47),this.common);names=["НАЧАЛО","УСЛУГИ","ФОРМАТЫ"].map(t=>ue(t,7.5,Te,this.common));lit=[0,0,0,0];entered=0;through=-1;place=0;water;back;waterMaterial;blocks=[];materials=[];textures=[];rain=new ba;draw=new We({vertexShader:zt,fragmentShader:Ta,depthTest:!1,depthWrite:!1,blending:Qe,uniforms:{tMirror:{value:null},tDepth:{value:null},uHorizon:{value:.5},uTanV:{value:.344},uTanH:{value:.6},uSpan:{value:.5625},uEyeHeight:{value:3},uRange:{value:new de(.2,9e3)}}});drawScene=new De;focus=new Xe(Y.focus[0],1.5);appear=Y.appear.map(t=>new Xe(t,Ce));soar=Y.soar.map(t=>new Xe(t,Ft));stir=[0,0,0];broke=[0,0,0];left=[0,0,0];composeScene=new De;composeCamera=new Lt(-1,1,1,-1,0,1);compose=new We({vertexShader:zt,fragmentShader:La,depthTest:!1,depthWrite:!1,blending:Qe,uniforms:{tSeen:{value:null},tRain:{value:null},uAspect:{value:1.6},uRainAspect:{value:1.6},uRainHeight:{value:900},uSeenHeight:{value:900},uBlur:{value:0},uShown:{value:1},uSoft:{value:0}}});constructor(){const t=(s,n,c={},g={})=>{const m=new We({vertexShader:s,fragmentShader:n,blending:Qe,uniforms:{...this.common,...c},...g});return this.materials.push(m),m},o=(s,n=0)=>(s.frustumCulled=!1,s.renderOrder=n,this.scene.add(s),s);this.back=o(new H(new ae(2,2),t(Aa,Fa,{},{depthTest:!1,depthWrite:!1})),-100),o(new H(Ma(),t(Ea,Ba))).position.set(0,0,-T-et),this.drops=new ma(t,ge,pe.length),this.scene.add(this.drops.mesh,this.asks.mesh,...this.asksTall.map(s=>s.mesh),this.address.mesh,...this.names.map(s=>s.mesh));const h=()=>[new p,new p,new p],i=()=>[new K,new K,new K];pe.forEach((s,n)=>{const c=t(Ra,Ca,{tWorld:{value:null},uHas:{value:0},uLight:{value:0},uGain:{value:s.gain},uFilm:{value:0},uDry:{value:0},uHover:{value:0},uNamed:{value:0},uGone:{value:0},uDark:{value:0},tBeyond:{value:null},uPane:{value:new K(0,0,1,1)},uFrame:{value:new de(1,1)},uSince:{value:0},uSeed:{value:.37+n*.291},uLit:{value:new de(0,1)},uCentre:{value:new p},uRight:{value:new p(1,0,0)},uUp:{value:new p(0,1,0)},uFace:{value:new p(0,0,1)},uQuad:{value:new p(1,1,0)},uSizeB:{value:new de(1,1)},uShape:{value:new K().fromArray(s.shape)},uAim:{value:new p().fromArray(s.aim)}},{side:ha,alphaToCoverage:!0});this.blocks.push({mesh:o(new H(new ae(1,1),c)),material:c})}),this.waterMaterial=t(Wa,Da,{tDrawn:{value:null},tWorld0:{value:null},tWorld1:{value:null},tWorld2:{value:null},uBurn:{value:1},uStill:{value:0},uTan:{value:new de(1,1)},uBlockC:{value:h()},uBlockR:{value:h()},uBlockU:{value:h()},uBlockN:{value:h()},uBlockSize:{value:i()},uBlockShape:{value:pe.map(s=>new K().fromArray(s.shape))},uBlockAim:{value:pe.map(s=>new p().fromArray(s.aim))},uBlockFoot:{value:i()},uBlockWave:{value:i()},uRings:{value:this.drops.rings},uRinging:{value:0}});const l=new ae(16e3,16e3);l.rotateX(-Math.PI/2),this.water=o(new H(l,this.waterMaterial));const e=new H(new ae(2,2),this.compose);e.frustumCulled=!1,this.composeScene.add(e);const r=new H(new ae(2,2),this.draw);r.frustumCulled=!1,this.drawScene.add(r)}async load(t){this.textures.push(...await za(t,this.common)),await Pe(t,this.scene,this.camera),await Pe(t,this.composeScene,this.composeCamera),await Pe(t,this.drawScene,this.composeCamera),await this.rain.compile(t)}seen(t,o){return Le("edged, small copies",t,o,{edges:!0,depth:!0,mips:!0})}sheets(t,o){const a=Math.max(2,Math.floor(t/4)*2),h=Math.max(2,Math.floor(o/4)*2),i=Le("lake mirror",a,h,{depth:"read",mips:!0});return i.texture.anisotropy=8,this.rain.sheet(t,o),{mirror:i,drawn:Le("lake drawn",a,h)}}render(t,o){const{gl:a,p:h}=t,i=t.aspect,l=1-_(.62,.95,i),e=t.reduced?0:t.time,r=t.reduced,s=r?h>=ia.lake?ve.there:0:la(h),n=s>=ve.there,c=t.width,g=t.height,{mirror:m,drawn:b}=this.sheets(c,g),k=ee(this.focus.step(h,t.dt,r)/this.focus.length),S=this.appear.map(f=>f.step(h,t.dt,r)),V=this.soar.map(f=>f.step(h,t.dt,r)),Q=ee(Math.max(...S)/1.6),u=V.reduce((f,d)=>f+ee((d-.25)/2.6),0)/3,w=this.common,y=_(1,3.6-1.1*l,Re.deep(s,l));w.uTime.value=e,w.uFogTint.value.lerpColors(Et.tint,Bt.tint,y),w.uFog.value=Bt.fog+Et.fog*Math.pow(1-y,2),Re.step(t);const M=this.camera,F=R((Be(h)-Be(Y.clear[1]))/tt),ye=$.speed*tt*(F-F*F*F+F*F*F*F/2)/T+(1-$.speed*tt*.5/T)*_(Y.clear[1],Y.end,h),oe=Re.drift,X=et+T*(1-ye),q=n?{eye:new p(oe.x*.9,te(_a,Mt,u)+oe.y*.3,-T*ye),yaw:Math.atan2(oe.x*.9,X),pitch:Math.atan(Math.tan($.pitch(l)-Ha*Q*(1-u)+.012*u)),fov:$.fov(l)}:Re.pose(s,l);n||q.eye.sub(ca);const A=q.eye,xe=C.into,Gt=r?1:1-Math.exp(-t.dt*6),Nt=C.out>=1;if(this.lit.forEach((f,d)=>{this.lit[d]=f+((Nt&&(C.lit===d||xe===d)?1:0)-f)*Gt}),Math.abs(h-this.place)>.2&&(this.entered=0),this.place=h,xe>=0&&this.edges[xe]?(this.through=xe,this.entered=Math.min(1,this.entered+t.dt/Rt)):this.entered=Math.max(0,this.entered-t.dt/(Rt*.6)),this.entered>0){const f=this.edges[this.through],d=ee(this.entered),Z=ee(Math.min(1,this.entered*1.5)),L=Math.tan(q.fov*Math.PI/360),G=Math.min(f.high/(2*L),f.wide/(2*L*i))*.72,B=new p().crossVectors(f.right,f.up);A.lerp(new p().copy(f.centre).addScaledVector(B,G),d);const P=new p().copy(f.centre).sub(A);q.yaw=te(q.yaw,Math.atan2(-P.x,-P.z),Z),q.pitch=te(q.pitch,Math.atan2(P.y,Math.hypot(P.x,P.z)),Z)}C.gone=this.entered,C.through=this.entered>0?this.through:-1,ua(M,q,A,i);const ie=M.getWorldDirection(new p).multiplyScalar(X).add(A),W=this.under;W.aspect=i,W.fov=M.fov,W.position.set(A.x,-A.y,A.z),W.lookAt(ie.x,-ie.y,ie.z),W.updateProjectionMatrix(),W.updateMatrixWorld(!0);const E=this.waterMaterial.uniforms,ke=Math.tan(M.fov*Math.PI/360),be=ke*i;E.uTan.value.set(be,ke),this.blocks.forEach((f,d)=>{const Z=pe[d],L=[...Z[i<.9?"tall":"wide"]];i<.9&&(L[2]*=Math.min(1,.52/i));const G=L[2]*2*be*L[0],B=G*L[3],P=L[1]*be*L[0],Se=-T-L[0],qe=new p(-P,0,-T-Se).normalize(),N=new p(qe.z,0,-qe.x),Ie=qe.clone().negate(),ze=S[d],re=V[d],Ye=1-Math.pow(1-R(ze/Ce),2.6),it=r?0:Math.sin(e*.9+d*2.1),Kt=-(B*Math.sin(At)+Ga)-Na*(1-Ye)+.035*it*Ye,$t=Math.sin(Math.PI*R(re/.36))*.14,rt=xt(re-.26,4.7,.5),jt=xt(re-.38,4,.62),Qt=Ua+(r?0:.03*Math.sin(e*.8+d*1.7))+.07*this.lit[d],Me=te(Kt-$t,Qt,rt),ne=te(At+.02*it*Ye,Math.PI/2-Va+(r?0:.008*Math.sin(e*.63+d)),jt),J=Ie.clone().multiplyScalar(Math.cos(ne)).add(new p(0,Math.sin(ne),0)),nt=new p().crossVectors(N,J),Ae=new p(P,Me,Se).addScaledVector(J,B/2),x=f.material.uniforms,ht=1.2;x.uCentre.value.copy(Ae),x.uRight.value.copy(N),x.uUp.value.copy(J),x.uFace.value.copy(nt),x.uQuad.value.set(G,B+ht,-ht/2),x.uSizeB.value.set(G,B),x.uLit.value.set(N.x*(0-P)+N.z*(-80-Se),0).normalize().multiplyScalar(.8).setY(.6);const Fe=t.worlds[d]??null,lt=ee(ze/(Ce*.45));x.tWorld.value=Fe,x.uHas.value=Fe?1:0,x.uLight.value=lt;const Oe=(le,$e)=>(le[d]=$e?r?60:le[d]+t.dt:0,le[d]),Xt=Oe(this.stir,ze>Ce*.45),he=Oe(this.broke,re>0&&Me+B*Math.sin(ne)>0),Zt=Oe(this.left,re>0&&Me>0);x.uHover.value=this.lit[d]*(1-this.entered);const Ke=this.entered>0&&d===this.through&&t.beyond?this.entered:0;if(x.uNamed.value=R((C.out-.3)/.5)*(1-_(0,.4,this.entered)),x.uGone.value=Ke,x.uDark.value=d===0?_(.7,.98,Ke):0,Ke>0){const le=G*.44,$e=B*.44,ut=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([ce,Jt])=>new p().copy(Ae).addScaledVector(N,le*ce).addScaledVector(J,$e*Jt).project(M)),dt=ut.map(ce=>R(ce.x*.5+.5)),vt=ut.map(ce=>R(ce.y*.5+.5));C.pane=[Math.min(...dt),Math.min(...vt),Math.max(...dt),Math.max(...vt)],x.uPane.value.fromArray(C.pane),x.uFrame.value.set(c,g),x.tBeyond.value=t.beyond}x.uSince.value=he,x.uFilm.value=he>0?Math.exp(-he/3.6):0,x.uDry.value=R((he-.3)/2),this.edges[d]={free:Zt,centre:Ae,right:N,up:J,wide:G,high:B,power:Z.shape[0]},f.mesh.visible=ze>0&&Me+B*Math.sin(ne)>-.01,E[`tWorld${d}`].value=Fe,E.uBlockC.value[d].copy(Ae),E.uBlockR.value[d].copy(N),E.uBlockU.value[d].copy(J),E.uBlockN.value[d].copy(nt),E.uBlockSize.value[d].set(G,B,Z.gain,Fe?lt:0);const ct=te(B*Math.cos(ne),0,R(rt*1.4));E.uBlockFoot.value[d].set(P+Ie.x*ct,Se+Ie.z*ct,G*.42,Math.atan2(N.z,N.x)),E.uBlockWave.value[d].set(he,1,r?0:Xt,0)}),E.uStill.value=0,this.drops.step(t.dt,this.edges,r),E.uRinging.value=this.drops.rings.some(f=>f.z<_e)?1:0,this.drops.mesh.material.uniforms.uPixel.value=2*ke/g,this.write(h,M,i,l);const Ut=a.getRenderTarget(),Vt=a.getClearColor(new j),qt=a.getClearAlpha(),It=a.autoClear;a.autoClear=!0,a.setClearColor(0,0),this.water.visible=!1,this.back.visible=!1,w.uClip.value=1,w.uEye.value.copy(W.position);const Yt=this.blocks.map(f=>f.material.uniforms.uGone.value);this.blocks.forEach(f=>{f.material.uniforms.uGone.value=0}),a.setRenderTarget(m),a.clear(),a.render(this.scene,W),this.blocks.forEach((f,d)=>{f.material.uniforms.uGone.value=Yt[d]});const I=this.draw.uniforms,Ot=new p(A.x+(ie.x-A.x)*200,0,A.z+(ie.z-A.z)*200).project(M);I.tMirror.value=m.texture,I.tDepth.value=m.depthTexture,I.uHorizon.value=.5-.5*Ot.y,I.uTanV.value=ke,I.uTanH.value=be,I.uSpan.value=m.height/m.width,I.uEyeHeight.value=A.y,I.uRange.value.set(W.near,W.far),a.setRenderTarget(b),a.render(this.drawScene,this.composeCamera),a.setClearColor(0,1),this.water.visible=!0,this.back.visible=!0,w.uClip.value=0,w.uEye.value.copy(A),E.tDrawn.value=b.texture;const Ve=s<ve.over-1.05?this.seen(Math.ceil(c/2),Math.ceil(g/2)):this.seen(c,g);a.setRenderTarget(Ve),a.clear(),a.render(this.scene,M);const at=V.reduce((f,d)=>f+R(d/Ft),0)/3,st=_(ve.over-1,ve.over+.25,s);this.rain.step(t.dt,i,st*(1-.35*at),r);const D=this.compose.uniforms;D.tSeen.value=Ve.texture,D.uSeenHeight.value=Ve.height,D.uAspect.value=i,D.uRainAspect.value=i,D.uRainHeight.value=g,D.uBlur.value=.0046*(1-k),D.uSoft.value=3.9*k;const ot=(1-.5*k)*_(0,.4,st)*(1-_(.05,.75,at))*(1-_(.15,.8,this.entered));D.uShown.value=ot,(ot>0||!D.tRain.value)&&(D.tRain.value=this.rain.draw(a,c,g)),a.setRenderTarget(o),a.render(this.composeScene,this.composeCamera),a.setRenderTarget(Ut),a.setClearColor(Vt,qt),a.autoClear=It}write(t,o,a,h){const i=Math.tan($.fov(h)*Math.PI/360),l=i*a,e=Math.tan($.pitch(h)+.012),r=R((Be(t)-Be(Y.settle)+.2)/1.5),s=1-_(0,.35,this.entered);C.out=r;const n=(u,w,y,M,F,we,ye,oe)=>{u.mesh.visible=r>we&&s>0,u.mesh.scale.setScalar(F),u.mesh.position.set(w,y,-T-M);const X=u.material.uniforms;X.uOut.value=R((r-we)/(1-we)),X.uGlow.value=ye,X.uHaze.value=oe*s},c=et-.6,g=u=>Mt+c*(e+u*i);if(h<.5)this.asksTall.forEach(u=>{u.mesh.visible=!1}),n(this.asks,0,g(.7),c,Math.min(1.16*l,1.32*i*1.6)*c/this.asks.ratio,0,0,1);else{this.asks.mesh.visible=!1;const u=1.52*l*c/this.asksTall[0].ratio;n(this.asksTall[0],0,g(.74),c,u,0,0,1),n(this.asksTall[1],0,g(.74)-u*1.75,c,u,.2,0,1)}const m=a<.9,b=m?5.6:12.2,k=Math.min(.6*l*(m?Math.min(1,.62/a):1),1.08*i)*b/this.address.ratio*(m?2.6:1);n(this.address,0,.03,b,k,.35,this.lit[3],1),this.names.forEach((u,w)=>{const y=this.edges[w];if(!y)return;const M=new p().crossVectors(y.right,y.up),F=-T-y.centre.z;n(u,0,0,0,Math.min((.0172+.0035*h)*2*i*F,(.56+.1*h)*y.wide/u.ratio),.4,this.lit[w],.86+.14*this.lit[w]),u.mesh.position.copy(y.centre).addScaledVector(y.up,-.365*y.high).addScaledVector(M,.012),u.mesh.quaternion.setFromRotationMatrix(new ra().makeBasis(y.right,y.up,M))});const S=u=>(u.project(o),[u.x*.5+.5,.5-u.y*.5]),V=(u,w,y)=>{u.left=Math.min(w[0],y[0]),u.top=Math.min(w[1],y[1]),u.width=Math.abs(y[0]-w[0]),u.height=Math.abs(y[1]-w[1])},Q=this.address.ratio*k/2;V(C.address,S(new p(-Q,k*1.7,-T-b)),S(new p(Q,-k*.7,-T-b))),this.edges.forEach((u,w)=>V(C.slabs[w],S(u.centre.clone().addScaledVector(u.right,-u.wide*.45).addScaledVector(u.up,u.high*.45)),S(u.centre.clone().addScaledVector(u.right,u.wide*.45).setY(-.05))))}look(){return{...da,light:!1}}pictures(){return na(this.scene,this.composeScene,...this.textures)}dispose(){for(const t of this.materials)t.dispose();for(const t of this.textures)t.dispose();this.scene.traverse(t=>{t instanceof H&&t.geometry.dispose()}),this.compose.dispose(),this.composeScene.traverse(t=>{t instanceof H&&t.geometry.dispose()}),this.draw.dispose(),this.noise.dispose(),this.rain.dispose()}}export{Oa as LakeAct};
