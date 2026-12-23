import{b as y,a2 as se,a9 as N,i as j,e as R,h as $,n as he,M as ae,B as Y,U as de,ac as ce,Z as ue,_ as oe,$ as pe,O as J,f as Z,C as fe,c as ve,y as me,q as we,k as ie,a0 as ge,m as G,t as Q,J as P,o as xe,j as ye,aq as be,ar as U,a8 as L,K as ke}from"./index-CS2gGI5T.js";import{B as H}from"./beat--d4eGgv_.js";function*Te(){const u=[],e=[],r=[],p=[],n=[],t=[],o=new y(0,1,0),l=new y(0,0,1),h=(a,g,x,v,A)=>{const W=u.length/3;for(let w=0;w<=x;w++){const T=w/x,M=a(T,1),f=a(T,.05),S=g(T)*.5,q=v(T),_=a(Math.min(1,T+.02),1).at.clone().sub(a(Math.max(0,T-.02),1).at).normalize(),F=new y().crossVectors(_,M.side).normalize();for(const m of[-1,1])u.push(M.at.x+M.side.x*S*m,M.at.y+M.side.y*S*m,M.at.z+M.side.z*S*m),e.push(f.at.x+f.side.x*S*m*.7,f.at.y+f.side.y*S*m*.7,f.at.z+f.side.z*S*m*.7),r.push(F.x,F.y,F.z),p.push(q[0],q[1],q[2]),n.push(A);if(w<x){const m=W+w*2;t.push(m,m+1,m+2,m+1,m+3,m+2)}}},d=(a,g,x,v,A,W)=>(w,T)=>{const M=a.clone(),f=Math.max(1,Math.round(w*24)),S=v(T);for(let q=0;q<f;q++){const _=(q+.5)/f*w,F=A(_,T);M.addScaledVector(g,Math.cos(F)*S*w/f).addScaledVector(x,Math.sin(F)*S*w/f)}return{at:M,side:W}},s=.95,b=new y(.03*Math.sin(2.2),s,0);h(a=>({at:new y(.03*Math.sin(a*2.2),s*a,0),side:new y(1,0,0)}),a=>.0105-.004*a,22,()=>[.028,.036,.026],0);for(let a=0;a<6;a++){const g=a/6*Math.PI*2+.4+Math.sin(a*12.9898)*.22,x=.3+.2*Math.sin(a*7.1),v=new y(Math.cos(g)*Math.cos(x),Math.sin(x),Math.sin(g)*Math.cos(x)).normalize(),A=a/6*.5,W=b.clone().addScaledVector(v,.038);h(f=>({at:b.clone().lerp(W,f),side:new y().crossVectors(v,l).normalize()}),()=>.0036,2,()=>[.2,.03,.03],A);const w=Math.abs(v.y)<.9?o:new y(1,0,0),T=new y().crossVectors(v,w).normalize(),M=new y().crossVectors(v,T).normalize();for(let f=0;f<6;f++){yield;const S=f/6*Math.PI*2+a,q=T.clone().multiplyScalar(Math.cos(S)).addScaledVector(M,Math.sin(S)),_=new y().crossVectors(v,q).normalize(),F=.5+.5*Math.sin(a*3.1+f*1.7);h(d(W,v,q,c=>.058+.036*c,(c,D)=>.1+D*(.42+(3.5+.5*F)*Math.pow(c,1.15)),_),c=>.0128*Math.pow(Math.sin(Math.PI*Math.min(1,c*.98+.02)),.65)*(1-.3*c),14,c=>[.36+.36*c,.012+.03*c,.02+.02*c],A);const m=v.clone().addScaledVector(q,.2).normalize(),re=o.clone().addScaledVector(m,-m.dot(o)).normalize(),ne=.15+.03*Math.sin(a*5.3+f*2.9),O=d(W,m,re,c=>.05+(ne-.05)*c,(c,D)=>D*1.35*c*c,new y().crossVectors(m,l).normalize());h(O,c=>.003-.0012*c,12,()=>[.52,.03,.035],A),h((c,D)=>{const V=O(1,D),le=O(.94,D);return{at:V.at.clone().addScaledVector(V.at.clone().sub(le.at).normalize(),(c-.3)*.011),side:V.side}},c=>.0062*Math.sin(Math.PI*(.12+.76*c)),3,()=>[.2,.012,.012],A)}}const i=new se;return i.setAttribute("position",new N(u,3)),i.setAttribute("aBud",new N(e,3)),i.setAttribute("normal",new N(r,3)),i.setAttribute("aTint",new N(p,3)),i.setAttribute("aPhase",new N(n,1)),i.setIndex(t),i}const k={tan:.574246,aspect:1.333333,tilt:.191986,eye:.62,overscan:1.08,grid:[288,216],depth:"/relay/textures/stage/forest-depth.bin",layers:[{file:"/relay/textures/stage/forest-0.webp",near:1.152,far:8.218,mean:3.09},{file:"/relay/textures/stage/forest-1.webp",near:6.1,far:11.037,mean:8.76},{file:"/relay/textures/stage/forest-2.webp",near:8.753,far:16.236,mean:11.74},{file:"/relay/textures/stage/forest-3.webp",near:12.485,far:24.927,mean:19.52},{file:"/relay/textures/stage/forest-4.webp",near:17.816,far:32.773,mean:25.21},{file:"/relay/textures/stage/forest-5.webp",near:25.664,far:43.946,mean:33.67},{file:"/relay/textures/stage/forest-6.webp",near:36.984,far:70.046,mean:49.09}]},K=`
 uniform vec3 uEye;uniform float uTime,uFog;
 // the air: paler where the path goes and the light comes down
 vec3 airOf(vec3 dir){
  float glow=pow(max(dot(dir,normalize(vec3(.10,.30,-1.0))),0.0),4.0);
  return mix(vec3(.47,.47,.455),vec3(.95,.95,.925),clamp(glow*.85+smoothstep(-.05,.80,dir.y)*.20,0.0,1.0));
 }
 // how much of a thing is left after the mist between it and the eye
 // (the first metres are clear; the mist lies thicker along the ground)
 float through(vec3 at){
  float dist=length(at-uEye),a=max(uEye.y,0.0)/1.1,b=max(at.y,0.0)/1.1;
  float low=abs(b-a)<1e-3?exp(-a):(exp(-a)-exp(-b))/(b-a);
  return exp(-uFog*max(dist-4.5,0.0)*(1.0+.9*low));
 }
 vec3 misted(vec3 col,vec3 at){return mix(airOf(normalize(at-uEye)),col,through(at));}
`,Me=`
 uniform vec2 uTan,uTilt;uniform float uEyeHeight;
 vec3 placed(vec3 p){
  vec3 c=vec3(p.x*uTan.x*p.z,p.y*uTan.y*p.z,-p.z);
  return vec3(c.x,c.y*uTilt.y-c.z*uTilt.x+uEyeHeight,c.y*uTilt.x+c.z*uTilt.y);
 }
`,C=`
 ${Me}
 varying vec2 vUv;varying vec3 vAt;
 void main(){
  vUv=position.xy*.5+.5;vAt=placed(position);
  gl_Position=projectionMatrix*viewMatrix*vec4(vAt,1.0);
 }
`,Ae=`
 varying vec2 vUv;varying vec3 vAt;
 uniform sampler2D tLayer;
 ${K}
 void main(){
  vec4 t=texture2D(tLayer,vUv);
  if(t.a<.004)discard;
  // (the print is ink: almost no colour is left in the wood)
  vec3 col=mix(t.rgb,vec3(dot(t.rgb,vec3(.2126,.7152,.0722))),.82);
  gl_FragColor=vec4(misted(col,vAt)*t.a,t.a);
 }
`,X=`
 varying vec2 vUv;varying vec3 vAt;
 uniform sampler2D tNoise;uniform float uThick,uSeed;
 ${K}
 void main(){
  vec3 air=airOf(normalize(vAt-uEye));
  if(uThick>=1.0){gl_FragColor=vec4(air,1.0);return;}
  vec2 q=vAt.xy*vec2(.045,.11)+uSeed;
  float drift=uTime*.011;
  float n=texture2D(tNoise,q+vec2(drift,drift*.25)).r*.62+texture2D(tNoise,q*2.3-vec2(drift*1.4,0.0)+.37).r*.38;
  // (it lies in banks, low, and thins upward)
  float a=smoothstep(.40,.78,n)*uThick*(.35+.65*exp(-max(vAt.y,0.0)/3.2));
  gl_FragColor=vec4(air*a,a);
 }
`,Se=`
 attribute vec3 aBud,aTint;attribute float aPhase;
 uniform float uOpen,uTimeV;
 varying vec3 vAt,vTint,vN;
 void main(){
  // each floret opens in its turn: from a closed bud, its tepals curling back, its filaments lengthening
  float open=smoothstep(aPhase,aPhase+.5,uOpen);
  vec3 at=mix(aBud,position,open*open*(3.0-2.0*open));
  at.x+=sin(uTimeV*.9+at.y*2.0)*.012*at.y*at.y;at.z+=cos(uTimeV*.7+at.y*1.3)*.006*at.y*at.y;
  vec4 w=modelMatrix*vec4(at,1.0);
  vAt=w.xyz;vTint=aTint;vN=normalize(mat3(modelMatrix)*normal);
  gl_Position=projectionMatrix*viewMatrix*w;
 }
`,qe=`
 varying vec3 vAt,vTint,vN;
 ${K}
 void main(){
  // (the light is the mist's: from above and from where the path goes, soft)
  vec3 n=normalize(vN);
  float lit=.34+.40*abs(dot(n,normalize(vec3(.1,.55,-.83))))+.26*(.5+.5*n.y);
  // (printed with the rest: a red that has dried on the sheet, deep, not a lamp's red)
  gl_FragColor=vec4(misted(vTint*vec3(.80,.74,.78)*lit,vAt),1.0);
 }
`,E=1,B=[.05,0,.85],We=[9,12.5,17,24,34,52];class ze{constructor(e){this.noise=e,this.camera.matrixAutoUpdate=!1}scene=new j;front=new j;behind=new R({vertexShader:"varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.0,1.0);}",fragmentShader:"uniform sampler2D tWood;varying vec2 vUv;void main(){gl_FragColor=vec4(texture2D(tWood,vUv).rgb,1.0);}",uniforms:{tWood:{value:null}},depthTest:!1,depthWrite:!1,blending:$});camera=new he(50,1,.2,400);air={uEye:{value:new y},uTime:{value:0},uFog:{value:.066}};shot={uTan:{value:[k.tan*k.aspect,k.tan]},uTilt:{value:[Math.sin(k.tilt),Math.cos(k.tilt)]},uEyeHeight:{value:k.eye}};lilyUniforms={...this.air,uTimeV:{value:0},uOpen:{value:1}};materials=[];geometries=[];textures=[];flower=null;mesh(e,r,p){const n=new ae(e,r);return n.frustumCulled=!1,n.renderOrder=p,this.geometries.push(e),this.materials.push(r),this.scene.add(n),n}nets=new Map;net(e,r){const p=`${e} ${r}`,n=this.nets.get(p);if(n)return n;const t=new((e+1)*(r+1)>65535?Uint32Array:Uint16Array)(e*r*6);let o=0;for(let h=0;h<r;h++)for(let d=0;d<e;d++){const s=h*(e+1)+d;t[o++]=s,t[o++]=s+1,t[o++]=s+e+1,t[o++]=s+1,t[o++]=s+e+2,t[o++]=s+e+1}const l=new Y(t,1);return this.nets.set(p,l),l}sheet(e,r,p,n=1){const t=new Float32Array((e+1)*(r+1)*3);for(let l=0;l<=r;l++)for(let h=0;h<=e;h++){const d=l*(e+1)+h;t[d*3]=(h/e*2-1)*n,t[d*3+1]=(l/r*2-1)*n,t[d*3+2]=p(d)}const o=new se;return o.setAttribute("position",new Y(t,3)),o.setIndex(this.net(e,r)),o}async load(e){const[r,p]=k.grid,n=(r+1)*(p+1),[t,...o]=await Promise.all([fetch(k.depth).then(s=>{if(!s.ok)throw new Error(`wood: ${k.depth} ${s.status}`);return s.arrayBuffer()}),...k.layers.map(s=>de(s.file,!0))]),l=new Uint16Array(t),h={transparent:!0,blending:fe,blendSrc:Z,blendDst:J,blendSrcAlpha:Z,blendDstAlpha:J,depthTest:!1,depthWrite:!1};this.mesh(this.sheet(8,8,()=>300,3),new R({vertexShader:C,fragmentShader:X,uniforms:{...this.air,...this.shot,tNoise:{value:this.noise},uThick:{value:1},uSeed:{value:0}},depthTest:!1,depthWrite:!1,blending:$}),0);for(const[s,b]of k.layers.entries()){const i=o[s];i.colorSpace=ce,i.wrapS=i.wrapT=ue,i.generateMipmaps=!0,i.minFilter=oe,i.magFilter=pe,i.anisotropy=4,i.needsUpdate=!0,this.textures.push(i);const a=b.far-b.near,g=s*n;this.mesh(this.sheet(r,p,x=>b.near+l[g+x]/65535*a),new R({vertexShader:C,fragmentShader:Ae,uniforms:{...this.air,...this.shot,tLayer:{value:i}},...h}),1e3-b.mean),await ve()}We.forEach((s,b)=>this.mesh(this.sheet(8,8,()=>s,1.6),new R({vertexShader:C,fragmentShader:X,uniforms:{...this.air,...this.shot,tNoise:{value:this.noise},uThick:{value:.16+.035*b},uSeed:{value:b*.37+.11}},...h}),1e3-s));const d=this.mesh(await me(Te()),new R({vertexShader:Se,fragmentShader:qe,uniforms:this.lilyUniforms,side:we,transparent:!0,depthTest:!1,depthWrite:!1}),2e3);this.front.add(this.mesh(new ie(2,2),this.behind,-1),d),this.flower=d,d.position.set(B[0],B[1],-.85),d.scale.setScalar(.7),d.updateMatrixWorld(!0);for(const s of this.textures)await ge(e,s);await Promise.all([G(e,this.scene,this.camera),G(e,this.front,this.camera)])}sheets(e,r){return{woods:Q("flat",e,r),seen:Q("edged, no depth",e,r,{edges:!0})}}draw(e,r,p,n,t,o,l,h,d){const{woods:s,seen:b}=this.sheets(r,p),i=this.camera,[a,g]=this.shot.uTilt.value,x=.2,v=400;this.flower&&(this.flower.position.x=-.022+(B[0]+.022)*P(.6,1.25,n),this.flower.updateMatrixWorld(!0));const A=k.tan/k.overscan,W=A*n,w=x/E;i.projectionMatrix.makePerspective((-o-E*W)*w,(-o+E*W)*w,(-l+E*A)*w,(-l-E*A)*w,x,v),i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),i.matrix.set(1,0,0,o,0,g,-a,k.eye+l*g,0,a,g,l*a-h,0,0,0,1),i.updateMatrixWorld(!0),this.air.uEye.value.set(o,k.eye+l*g,l*a-h),this.air.uTime.value=t,this.lilyUniforms.uTimeV.value=t,this.lilyUniforms.uOpen.value=d;const T=e.getRenderTarget(),M=e.autoClear;return e.autoClear=!1,e.setRenderTarget(s),e.render(this.scene,i),this.behind.uniforms.tWood.value=s.texture,e.setRenderTarget(b),e.render(this.front,i),e.autoClear=M,e.setRenderTarget(T),b.texture}get drawnWith(){return[this.scene,this.front,...this.textures]}dispose(){for(const e of this.materials)e.dispose();for(const e of this.geometries)e.dispose();for(const e of this.textures)e.dispose()}}const Fe="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}",Pe=`
 varying vec2 vUv;
 uniform sampler2D tUnder,tForest,tNoise;
 uniform float uAspect,uTall,uTime,uDry,uHasUnder,uBlot,uDrip,uField,uRise;uniform vec3 uPass,uSince;
 uniform sampler2D tWas,tNow;uniform vec3 uPrint;uniform vec4 uFrame;
 float hash(float n){return fract(sin(n)*43758.5453123);}
 float hash2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
 float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash2(i),hash2(i+vec2(1.0,0.0)),f.x),mix(hash2(i+vec2(0.0,1.0)),hash2(i+vec2(1.0,1.0)),f.x),f.y);}
 // a hand's movement from rest to rest (Flash & Hogan 1985)
 float ease(float t){t=clamp(t,0.0,1.0);return t*t*t*(10.0+t*(-15.0+6.0*t));}
 /* One pass of the brush, from 'from' to 'to' (heights), 'half_' wide either
  * side of 'centre'. The brush is hairs: each lands a little before or
  * after its neighbours and is lifted a little sooner or later; it is
  * fullest in its middle and at the start of the stroke, and where it is
  * dry it leaves streaks with paper between them.
  * 't' is how much of the pass the hand has made, 'since' the seconds since it began.
  * x: the ink left here; y: how near the brush's side; z: how wet it still is. */
 vec3 pass(vec2 q,float centre,float half_,float from,float to,float t,float since,float seed){
  // (a hand draws it: the brush wanders a little off its line, and is pressed now harder, now lighter, so its sides are never straight)
  float along=(q.y-from)/(to-from);
  float sway=(vn(vec2(along*2.3+seed*7.0,seed))-.5)*.17+(vn(vec2(along*8.0+seed*3.0,seed+4.0))-.5)*.05;
  float press=1.0+(vn(vec2(along*1.7+seed*11.0,seed+9.0))-.5)*.22;
  float a=(q.x-centre-sway*half_)/(half_*press);
  if(abs(a)>1.22||t<=0.0)return vec3(0.0);
  // (a hair is a pixel and a third wide; hairs lie in bundles, and a bundle does what it does together)
  float id=floor((a*.5+.5)*2.0*half_*min(uTall/1.35,760.0));
  float r1=hash(id*1.31+seed*17.0),r2=hash(id*2.17+seed*31.0+4.0),bundle=vn(vec2(id*.13+seed*5.0,1.7));
  float side=smoothstep(.48,1.08,abs(a))+.3*smoothstep(1.0,1.2,abs(a));
  // (where the brush is set down its mark is blunt and round: the middle of it touches first)
  // (the pass back up begins in the open sheet: there the brush comes down aslant, its dry side first, and the mark begins ragged)
  float aslant=seed>1.5&&seed<2.5?1.0:0.0;
  float landed=smoothstep(-.004,.004,along-((r2-.5)*(.035+.05*aslant)+(bundle-.5)*(.06+.13*aslant))*(.5+side)+.03-.085*a*a-aslant*(.075*a+.05*(vn(vec2(a*3.1+seed,7.7))-.5)));
  float head=ease(t)*1.18-.07-(r1-.5)*.035-(vn(vec2(id*.11+seed*3.0,5.3))-.5)*.07;
  float reached=smoothstep(0.0,.012,head-along);
  float dry=side*1.08+smoothstep(.45,1.05,along)*(seed<1.5?.12:.30)*bundle-.14;
  float streak=.72*vn(vec2(id*.16+seed*9.0,along*abs(to-from)*13.0))+.28*vn(vec2(id*.9+seed*2.0,along*abs(to-from)*52.0));
  return vec3(smoothstep(dry-.07,dry+.07,streak)*landed*reached,min(side,1.0),exp(-max(since-along*.4,0.0)/.62));
 }
 vec3 paperOf(vec2 q){
  float cloud=texture2D(tNoise,q*.7+.2).r,fibre=texture2D(tNoise,q*vec2(2.1,9.0)).r,speck=vn(q*uTall*.5);
  // (an old sheet: stained in patches, darker toward its edges where hands have held it, and specked)
  float stain=texture2D(tNoise,q*.27+.61).r*.6+texture2D(tNoise,q*1.9+.13).r*.4;
  float edge=smoothstep(.30,.50,abs(q.y))+smoothstep(.5*uAspect-.22,.5*uAspect,abs(q.x));
  vec2 cell=floor(q*uTall*.33);float dot_=hash2(cell+19.0);
  float fleck=step(.9965,dot_)*smoothstep(.55,.15,length(fract(q*uTall*.33)-.5-(vec2(hash2(cell+3.0),hash2(cell+5.0))-.5)*.5))*(.35+.65*hash2(cell+9.0));
  return vec3(.50,.49,.465)*(.92+.13*cloud+.07*(fibre-.5)+.05*(speck-.5)-.10*smoothstep(.52,.80,stain)-.07*edge*(.4+.6*stain))*(1.0-.55*fleck);
 }
 // ── a picture in two inks on the poster's paper: the black, laid through a screen of dots where it is neither full nor
 // bare, and the lily's red, printed a hair off the black, as a second plate falls ──
 vec3 printed(sampler2D plate,vec2 at,vec2 q){
  vec2 p=(at-uFrame.xy)/uFrame.zw+.5;
  float light=texture2D(plate,p).r,red=texture2D(plate,p+vec2(.0016,-.0012)).g;
  float cell=uTall/clamp(uTall/190.0,3.4,5.6);
  vec2 g=mat2(.966,.259,-.259,.966)*q*cell;float dot_=length(fract(g)-.5);
  float screen=smoothstep(-.16,.16,dot_-.74*sqrt(clamp(1.0-light,0.0,1.0)));
  float tone=mix(light,screen,.42*smoothstep(.04,.30,light)*(1.0-smoothstep(.80,.98,light)));
  tone=.045+.955*pow(clamp(tone,0.0,1.0),1.15);
  return mix(vec3(tone),vec3(.62,.045,.05)*(.30+.95*light),red*.94);
 }
 void main(){
  vec2 q=(vUv-.5)*vec2(uAspect,1.0);
  float W=min(.40*uAspect,.58);
  // (on a sheet too narrow for bare paper at its side, the strokes end higher and leave it along the foot, for the
  // lettering: uField of the sheet's height; the whole print stands uRise higher for it. A stroke's hairs run on
  // a ninth past its end)
  float foot=-.5+uField,has=step(.001,uField);
  float down=mix(-.64,.62-(.62-foot)/1.11,has),short_=mix(-.64,.31-(.31-foot-.015)/1.11,has),up=mix(-.37,foot+.02,has);
  vec2 print=q-vec2(0.0,uRise);
  // ── the three passes ──
  // (down the middle; back up beside it, from where the brush is set down again; a last short one at the left)
  vec3 a=pass(q,-.20*W,.64*W,.62,down,uPass.x,uSince.x,1.0);
  vec3 b=pass(q,.42*W,.55*W,up,.64,uPass.y,uSince.y,2.0);
  vec3 c=pass(q,-.74*W,.27*W,.31,short_,uPass.z,uSince.z,3.0);
  vec3 s=a.x>b.x?a:b;s=c.x>s.x?c:s;
  float cover=s.x,wet=max(max(a.z*a.x,b.z*b.x),c.z*c.x);
  // ── the paper, and what is left of the wall drying into it (outwards from the stroke) ──
  vec3 paper=paperOf(q);
  // (the printer's marks: a patch of squares, a sight)
  // (on a narrow sheet they keep inside it, over the stroke's edge)
  float small=clamp(W/.45,.6,1.0);
  vec2 g=(print-vec2(min(W*.965,.5*uAspect-.075),-.13))/(.105*small);
  float grid=step(abs(g.x),.5)*step(abs(g.y),.5)*max(smoothstep(.06,.0,abs(fract(g.x*6.0+.5)-.5)),smoothstep(.06,.0,abs(fract(g.y*6.0+.5)-.5)));
  // (on a wide one the list is printed where the sight would be: it stands under it)
  vec2 m=print-vec2(-W*1.13,mix(.07,-.24,smoothstep(1.62,1.67,uAspect)));float ring=length(m);
  float sight=smoothstep(.0016,.0,abs(ring-.011))+smoothstep(.0012,.0,min(abs(m.x),abs(m.y)))*step(ring,.02);
  paper*=1.0-.42*min(grid+sight,1.0)*smoothstep(.6,1.0,uDry);
  float out_=max(abs(q.x)-W,0.0)/max(.5*uAspect-W,.01);
  float dried=mix(1.0,smoothstep(0.0,.18,uDry*1.75-.25-out_-(texture2D(tNoise,q*1.3+.6).r-.5)*.5),uHasUnder);
  vec3 col=mix(texture2D(tUnder,vUv).rgb,paper,dried);
  // ── the wood, in ink on that paper: ink can only darken a sheet ──
  vec3 wood=texture2D(tForest,vUv-vec2(0.0,uRise)).rgb/.94;
  // (a print: its blacks are deep, its mist is the sheet itself)
  float tone=dot(wood,vec3(.2126,.7152,.0722));
  float deep=pow(clamp((tone-.05)/.84,0.0,1.0),1.18);
  wood*=(deep+.22*pow(max(tone,0.0),.36)*exp(-deep*9.0))/max(tone,1e-3);
  // (the brush goes over it again, down the whole of it at once, and leaves another picture: x: how far it is, y: what
  // was there before and z: what it leaves, 0 the wood, 1 a print)
  float again=0.0;
  if(uPrint.y+uPrint.z>0.0||uPrint.x<1.0){
   float hair=vn(vec2(q.x*uTall*.42,2.7))*.35+vn(vec2(q.x*uTall*.07,5.1))*.65;
   float edge=.62-uPrint.x*1.52+(hair-.5)*.16;
   float laid=smoothstep(edge-.004,edge+.004,q.y);
   vec3 was=uPrint.y>.5?printed(tWas,print,q):wood,now=uPrint.z>.5?printed(tNow,print,q):wood;
   wood=mix(was,now,laid);
   again=laid*exp(-max(q.y-edge,0.0)/.17)*(1.0-smoothstep(.72,1.0,uPrint.x));
  }
  vec3 inked=paper*1.12*wood;
  // (the ink lies thicker at the brush's sides, and is black while it is wet)
  inked*=1.0-.55*s.y*(.4+.6*vn(vec2(q.x*uTall*.36,q.y*40.0)));
  // (and it gathers in the paper's grain where it is dark)
  inked*=1.0-.22*(1.0-wood.g)*(texture2D(tNoise,q*vec2(6.0,5.0)).r-.4);
  inked=mix(inked,paper*.035,max(wet*.80,again*.93));
  col=mix(col,inked,cover);
  // ── the brush's last dab at the stroke's right edge, as on the poster (picture 05): one short press of a dry,
  // loaded brush laid down the paper over the edge of the wood; it is dense where the brush came down, breaks into
  // the bristles' streaks as the ink runs out, and the ink it left too wet runs down from its foot in drips ──
  vec2 d=(print-vec2(min(W*1.0,.5*uAspect-.06)-.045,.06))/small;
  float landed=ease(uBlot*5.0);
  if(landed>0.0){
   // (the press: a stroke a little over a brush wide, downward; laid in its moment from the top, as a hand does)
   float H=.25,Wd=.066;
   // (its top is where the brush came down: torn, not cut)
   float top=.5*H-.055*vn(vec2(d.x*13.0,4.1))-.022*vn(vec2(d.x*45.0,8.3))-.010*vn(vec2(d.x*140.0,2.9));
   float along=clamp((top-d.y)/H,0.0,1.0);
   float edgeR=Wd*(.78+.50*vn(vec2(d.y*9.0,1.7))+.30*(vn(vec2(d.y*38.0,6.1))-.5));
   float edgeL=-Wd*(.95+.30*(vn(vec2(d.y*24.0,5.3))-.5));
   float inside=smoothstep(edgeL-.004,edgeL+.004,d.x)*smoothstep(edgeR+.004,edgeR-.004,d.x)
    *smoothstep(top+.003,top-.003,d.y)*smoothstep(-.5*H-.010,-.5*H+.012,d.y);
   // (the bristles: streaks down the press, closer at the top where the brush was full, opening lower down)
   float hairs=vn(vec2(d.x*260.0,d.y*5.0))*.65+vn(vec2(d.x*90.0+3.0,d.y*2.0))*.35;
   // (the ink runs out down the press and toward the side the brush lifted from; it lies in patches, as a dry brush leaves it)
   float across=(d.x-edgeL)/max(edgeR-edgeL,.01);
   float patches=vn(d*vec2(26.0,18.0))*.6+vn(d*vec2(60.0,40.0)+7.0)*.4;
   float dry=smoothstep(.30,1.0,along)*.34+smoothstep(.50,1.0,across)*.36+(patches-.5)*.40-.06;
   // (a dry brush leaves no hard edge where it thins: the ink goes from black in the press to grey wisps at its side)
   float ink=inside*smoothstep(dry-.16,dry+.10,hairs)*step(along,landed*1.02)*mix(1.0,.40+.60*hairs,smoothstep(.35,1.0,across));
   // (what was too wet runs down from the foot: drips, each its own length, thin, with a bead at the end)
   for(int i=0;i<7;i++){
    // (they run straight down, from the dense part of the press, where the ink was)
    float n=float(i),x=-Wd*.85+Wd*1.25*(n+.5)/7.0+(hash(n*7.3)-.5)*.010,wide=.0012+.0022*hash(n*3.1);
    float run=(.02+.16*hash(n*5.7+1.0)*hash(n*1.9+4.0))*uDrip,foot=-.5*H-run;
    float line=smoothstep(wide,wide*.4,abs(d.x-x))*step(foot,d.y)*step(d.y,-.5*H+.045);
    ink=max(ink,max(line,smoothstep(wide*1.8,wide*1.0,length(d-vec2(x,foot)))*step(.01,run)));
   }
   // (and a few fine drops flung off the brush as it lifted, to its right)
   vec2 cell=floor(d*60.0),within=fract(d*60.0)-.5;
   float fly=hash2(cell+3.0);
   ink=max(ink,step(.965,fly)*smoothstep(.22,.10,length(within-(vec2(hash2(cell+7.0),hash2(cell+11.0))-.5)*.5))
    *smoothstep(.13,.04,length(d-vec2(Wd*1.4,.03)))*step(d.x,Wd*1.28)*step(Wd*.9,d.x)*landed);
   col=mix(col,paper*.035,ink*.94);
  }
  gl_FragColor=vec4(col,1.0);
 }
`,Ue=u=>(u.generateMipmaps=!0,u.minFilter=oe,u.needsUpdate=!0,u),De=(u,e)=>L((e-u[0])/(u[1]-u[0])),z=[[0,.46],[.66,.4],[1.24,.3]],ee=1.6,I=1.85,Re=u=>Math.min(.73*u,.343-.033*P(.56,.75,u)-.02*P(.85,1.25,u))*(1-P(1.62,1.7,u)),_e=.165,te=3.4,Ne=.62;class Oe{id="ink";noise=Ue(xe());wood=new ze(this.noise);scene=new j;camera=new ye(-1,1,1,-1,0,1);press=new be;material=new R({vertexShader:Fe,fragmentShader:Pe,depthTest:!1,depthWrite:!1,blending:$,uniforms:{tUnder:{value:null},tForest:{value:null},tNoise:{value:this.noise},uAspect:{value:1.6},uTall:{value:900},uTime:{value:0},uPass:{value:new y},uSince:{value:new y},uDry:{value:0},uHasUnder:{value:0},uBlot:{value:0},uDrip:{value:0},uField:{value:0},uRise:{value:0},...this.press.uniforms}});quad=new ae(new ie(2,2),this.material);painted=new H(U.paint[0],I);settled=new H(U.paint[0],I+9,U.end-U.paint[0]);opened=new H(U.bloom[0],te);aside=0;lift=0;constructor(){this.quad.frustumCulled=!1,this.scene.add(this.quad)}async load(e){await Promise.all([G(e,this.scene,this.camera),this.wood.load(e)])}sheets(e,r){this.wood.sheets(e,r)}render(e,r){const{gl:p,p:n}=e,t=this.material.uniforms,o=e.reduced,l=o?0:e.time,h=De(U.breathe,n),d=this.painted.step(n,e.dt,o),s=this.settled.step(n,e.dt,o),b=this.opened.step(n,e.dt,o),i=o?0:(e.pointer.active?(e.pointer.x-.5)*.24:0)+Math.sin(l*.21)*.04,a=o?0:(e.pointer.active?(e.pointer.y-.5)*.07:0)+Math.sin(l*.17+1)*.012,g=1-Math.exp(-e.dt*3.2);this.aside+=(i-this.aside)*g,this.lift+=(a-this.lift)*g;const x=this.wood.draw(p,e.width,e.height,e.aspect,l,this.aside,this.lift,.3*h*(1+h)/2,P(0,te,b));t.tForest.value=x,t.tUnder.value=e.under,t.uHasUnder.value=e.under?1:0;const v=e.inside?0:Re(e.aspect)*(e.words??1);t.uField.value=v,t.uRise.value=Math.max(0,v-_e),t.uAspect.value=e.aspect,t.uTall.value=e.full,t.uTime.value=l,t.uPass.value.set(L((d-z[0][0])/z[0][1]),L((d-z[1][0])/z[1][1]),L((d-z[2][0])/z[2][1])),t.uSince.value.set(s-z[0][0],s-z[1][0],s-z[2][0]),t.uDry.value=P(.5,3.4,s),t.uBlot.value=e.aspect<Ne?0:L(s-ee),t.uDrip.value=P(0,7,s-ee),this.press.step(p,e.dt,!e.inside&&s>I&&n<U.end-.03,o,Math.min(.4*e.aspect,.58),v,t.uRise.value),p.setRenderTarget(r),p.render(this.scene,this.camera)}look(){const e=P(.5,3.4,this.settled.seconds);return{bloom:.42-.26*e,threshold:.86+.06*e,radius:.6-.1*e,grade:.5-.06*e,vignette:.28+.14*e,light:!0}}pictures(){return ke(...this.wood.drawnWith,...this.press.drawnWith,this.scene,this.material)}dispose(){this.wood.dispose(),this.press.dispose(),this.material.dispose(),this.quad.geometry.dispose(),this.noise.dispose()}}export{Oe as InkAct};
