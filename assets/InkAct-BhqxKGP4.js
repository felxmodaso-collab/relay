import{b as y,Y as te,a4 as R,i as j,e as _,h as G,n as le,M as se,a0 as he,a7 as de,a8 as ce,T as ae,U as ue,O as K,f as J,C as pe,c as fe,q as ve,k as oe,a1 as me,m as Y,t as Q,x as P,o as we,j as ge,am as xe,an as D,a3 as L,y as ye}from"./index-CDOuHBQB.js";import{B as H}from"./beat-CcWZmjib.js";function be(){const u=[],e=[],i=[],w=[],r=[],o=[],n=new y(0,1,0),h=new y(0,0,1),d=(s,g,x,f,S)=>{const W=u.length/3;for(let m=0;m<=x;m++){const T=m/x,M=s(T,1),p=s(T,.05),A=g(T)*.5,q=f(T),N=s(Math.min(1,T+.02),1).at.clone().sub(s(Math.max(0,T-.02),1).at).normalize(),F=new y().crossVectors(N,M.side).normalize();for(const v of[-1,1])u.push(M.at.x+M.side.x*A*v,M.at.y+M.side.y*A*v,M.at.z+M.side.z*A*v),e.push(p.at.x+p.side.x*A*v*.7,p.at.y+p.side.y*A*v*.7,p.at.z+p.side.z*A*v*.7),i.push(F.x,F.y,F.z),w.push(q[0],q[1],q[2]),r.push(S);if(m<x){const v=W+m*2;o.push(v,v+1,v+2,v+1,v+3,v+2)}}},c=(s,g,x,f,S,W)=>(m,T)=>{const M=s.clone(),p=Math.max(1,Math.round(m*24)),A=f(T);for(let q=0;q<p;q++){const N=(q+.5)/p*m,F=S(N,T);M.addScaledVector(g,Math.cos(F)*A*m/p).addScaledVector(x,Math.sin(F)*A*m/p)}return{at:M,side:W}},t=.95,b=new y(.03*Math.sin(2.2),t,0);d(s=>({at:new y(.03*Math.sin(s*2.2),t*s,0),side:new y(1,0,0)}),s=>.0105-.004*s,22,()=>[.028,.036,.026],0);for(let s=0;s<6;s++){const g=s/6*Math.PI*2+.4+Math.sin(s*12.9898)*.22,x=.3+.2*Math.sin(s*7.1),f=new y(Math.cos(g)*Math.cos(x),Math.sin(x),Math.sin(g)*Math.cos(x)).normalize(),S=s/6*.5,W=b.clone().addScaledVector(f,.038);d(p=>({at:b.clone().lerp(W,p),side:new y().crossVectors(f,h).normalize()}),()=>.0036,2,()=>[.2,.03,.03],S);const m=Math.abs(f.y)<.9?n:new y(1,0,0),T=new y().crossVectors(f,m).normalize(),M=new y().crossVectors(f,T).normalize();for(let p=0;p<6;p++){const A=p/6*Math.PI*2+s,q=T.clone().multiplyScalar(Math.cos(A)).addScaledVector(M,Math.sin(A)),N=new y().crossVectors(f,q).normalize(),F=.5+.5*Math.sin(s*3.1+p*1.7);d(c(W,f,q,l=>.058+.036*l,(l,U)=>.1+U*(.42+(3.5+.5*F)*Math.pow(l,1.15)),N),l=>.0128*Math.pow(Math.sin(Math.PI*Math.min(1,l*.98+.02)),.65)*(1-.3*l),14,l=>[.36+.36*l,.012+.03*l,.02+.02*l],S);const v=f.clone().addScaledVector(q,.2).normalize(),ie=n.clone().addScaledVector(v,-v.dot(n)).normalize(),re=.15+.03*Math.sin(s*5.3+p*2.9),O=c(W,v,ie,l=>.05+(re-.05)*l,(l,U)=>U*1.35*l*l,new y().crossVectors(v,h).normalize());d(O,l=>.003-.0012*l,12,()=>[.52,.03,.035],S),d((l,U)=>{const V=O(1,U),ne=O(.94,U);return{at:V.at.clone().addScaledVector(V.at.clone().sub(ne.at).normalize(),(l-.3)*.011),side:V.side}},l=>.0062*Math.sin(Math.PI*(.12+.76*l)),3,()=>[.2,.012,.012],S)}}const a=new te;return a.setAttribute("position",new R(u,3)),a.setAttribute("aBud",new R(e,3)),a.setAttribute("normal",new R(i,3)),a.setAttribute("aTint",new R(w,3)),a.setAttribute("aPhase",new R(r,1)),a.setIndex(o),a}const k={tan:.574246,aspect:1.333333,tilt:.191986,eye:.62,overscan:1.08,grid:[288,216],depth:"/relay/textures/stage/forest-depth.bin",layers:[{file:"/relay/textures/stage/forest-0.webp",near:1.152,far:8.218,mean:3.09},{file:"/relay/textures/stage/forest-1.webp",near:6.1,far:11.037,mean:8.76},{file:"/relay/textures/stage/forest-2.webp",near:8.753,far:16.236,mean:11.74},{file:"/relay/textures/stage/forest-3.webp",near:12.485,far:24.927,mean:19.52},{file:"/relay/textures/stage/forest-4.webp",near:17.816,far:32.773,mean:25.21},{file:"/relay/textures/stage/forest-5.webp",near:25.664,far:43.946,mean:33.67},{file:"/relay/textures/stage/forest-6.webp",near:36.984,far:70.046,mean:49.09}]},$=`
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
`,ke=`
 uniform vec2 uTan,uTilt;uniform float uEyeHeight;
 vec3 placed(vec3 p){
  vec3 c=vec3(p.x*uTan.x*p.z,p.y*uTan.y*p.z,-p.z);
  return vec3(c.x,c.y*uTilt.y-c.z*uTilt.x+uEyeHeight,c.y*uTilt.x+c.z*uTilt.y);
 }
`,C=`
 ${ke}
 varying vec2 vUv;varying vec3 vAt;
 void main(){
  vUv=position.xy*.5+.5;vAt=placed(position);
  gl_Position=projectionMatrix*viewMatrix*vec4(vAt,1.0);
 }
`,Te=`
 varying vec2 vUv;varying vec3 vAt;
 uniform sampler2D tLayer;
 ${$}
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
 ${$}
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
`,Me=`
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
`,Se=`
 varying vec3 vAt,vTint,vN;
 ${$}
 void main(){
  // (the light is the mist's: from above and from where the path goes, soft)
  vec3 n=normalize(vN);
  float lit=.34+.40*abs(dot(n,normalize(vec3(.1,.55,-.83))))+.26*(.5+.5*n.y);
  // (printed with the rest: a red that has dried on the sheet, deep, not a lamp's red)
  gl_FragColor=vec4(misted(vTint*vec3(.80,.74,.78)*lit,vAt),1.0);
 }
`,E=1,I=[.05,0,.85],Ae=[9,12.5,17,24,34,52];class qe{constructor(e){this.noise=e,this.camera.matrixAutoUpdate=!1}scene=new j;front=new j;behind=new _({vertexShader:"varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.0,1.0);}",fragmentShader:"uniform sampler2D tWood;varying vec2 vUv;void main(){gl_FragColor=vec4(texture2D(tWood,vUv).rgb,1.0);}",uniforms:{tWood:{value:null}},depthTest:!1,depthWrite:!1,blending:G});camera=new le(50,1,.2,400);air={uEye:{value:new y},uTime:{value:0},uFog:{value:.066}};shot={uTan:{value:[k.tan*k.aspect,k.tan]},uTilt:{value:[Math.sin(k.tilt),Math.cos(k.tilt)]},uEyeHeight:{value:k.eye}};lilyUniforms={...this.air,uTimeV:{value:0},uOpen:{value:1}};materials=[];geometries=[];textures=[];flower=null;mesh(e,i,w){const r=new se(e,i);return r.frustumCulled=!1,r.renderOrder=w,this.geometries.push(e),this.materials.push(i),this.scene.add(r),r}sheet(e,i,w,r=1){const o=new Float32Array((e+1)*(i+1)*3),n=[];for(let d=0;d<=i;d++)for(let c=0;c<=e;c++){const t=d*(e+1)+c;o[t*3]=(c/e*2-1)*r,o[t*3+1]=(d/i*2-1)*r,o[t*3+2]=w(t),c<e&&d<i&&n.push(t,t+1,t+e+1,t+1,t+e+2,t+e+1)}const h=new te;return h.setAttribute("position",new R(o,3)),h.setIndex(n),h}async load(e){const[i,w]=k.grid,r=(i+1)*(w+1),[o,...n]=await Promise.all([fetch(k.depth).then(t=>{if(!t.ok)throw new Error(`wood: ${k.depth} ${t.status}`);return t.arrayBuffer()}),...k.layers.map(t=>he(t.file,!0))]),h=new Uint16Array(o),d={transparent:!0,blending:pe,blendSrc:J,blendDst:K,blendSrcAlpha:J,blendDstAlpha:K,depthTest:!1,depthWrite:!1};this.mesh(this.sheet(8,8,()=>300,3),new _({vertexShader:C,fragmentShader:X,uniforms:{...this.air,...this.shot,tNoise:{value:this.noise},uThick:{value:1},uSeed:{value:0}},depthTest:!1,depthWrite:!1,blending:G}),0);for(const[t,b]of k.layers.entries()){const a=n[t];a.colorSpace=de,a.wrapS=a.wrapT=ce,a.generateMipmaps=!0,a.minFilter=ae,a.magFilter=ue,a.anisotropy=4,a.needsUpdate=!0,this.textures.push(a);const s=b.far-b.near,g=t*r;this.mesh(this.sheet(i,w,x=>b.near+h[g+x]/65535*s),new _({vertexShader:C,fragmentShader:Te,uniforms:{...this.air,...this.shot,tLayer:{value:a}},...d}),1e3-b.mean),await fe()}Ae.forEach((t,b)=>this.mesh(this.sheet(8,8,()=>t,1.6),new _({vertexShader:C,fragmentShader:X,uniforms:{...this.air,...this.shot,tNoise:{value:this.noise},uThick:{value:.16+.035*b},uSeed:{value:b*.37+.11}},...d}),1e3-t));const c=this.mesh(be(),new _({vertexShader:Me,fragmentShader:Se,uniforms:this.lilyUniforms,side:ve,transparent:!0,depthTest:!1,depthWrite:!1}),2e3);this.front.add(this.mesh(new oe(2,2),this.behind,-1),c),this.flower=c,c.position.set(I[0],I[1],-.85),c.scale.setScalar(.7),c.updateMatrixWorld(!0);for(const t of this.textures)await me(e,t);await Y(e,this.scene,this.camera),await Y(e,this.front,this.camera)}sheets(e,i){return{woods:Q("flat",e,i),seen:Q("edged, no depth",e,i,{edges:!0})}}draw(e,i,w,r,o,n,h,d,c){const{woods:t,seen:b}=this.sheets(i,w),a=this.camera,[s,g]=this.shot.uTilt.value,x=.2,f=400;this.flower&&(this.flower.position.x=-.022+(I[0]+.022)*P(.6,1.25,r),this.flower.updateMatrixWorld(!0));const S=k.tan/k.overscan,W=S*r,m=x/E;a.projectionMatrix.makePerspective((-n-E*W)*m,(-n+E*W)*m,(-h+E*S)*m,(-h-E*S)*m,x,f),a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),a.matrix.set(1,0,0,n,0,g,-s,k.eye+h*g,0,s,g,h*s-d,0,0,0,1),a.updateMatrixWorld(!0),this.air.uEye.value.set(n,k.eye+h*g,h*s-d),this.air.uTime.value=o,this.lilyUniforms.uTimeV.value=o,this.lilyUniforms.uOpen.value=c;const T=e.getRenderTarget(),M=e.autoClear;return e.autoClear=!1,e.setRenderTarget(t),e.render(this.scene,a),this.behind.uniforms.tWood.value=t.texture,e.setRenderTarget(b),e.render(this.front,a),e.autoClear=M,e.setRenderTarget(T),b.texture}get drawnWith(){return[this.scene,this.front,...this.textures]}dispose(){for(const e of this.materials)e.dispose();for(const e of this.geometries)e.dispose();for(const e of this.textures)e.dispose()}}const We="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}",ze=`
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
`,Fe=u=>(u.generateMipmaps=!0,u.minFilter=ae,u.needsUpdate=!0,u),Pe=(u,e)=>L((e-u[0])/(u[1]-u[0])),z=[[0,.46],[.66,.4],[1.24,.3]],Z=1.6,B=1.85,De=u=>Math.min(.73*u,.343-.033*P(.56,.75,u)-.02*P(.85,1.25,u))*(1-P(1.62,1.7,u)),Ue=.165,ee=3.4,Re=.62;class Ee{id="ink";noise=Fe(we());wood=new qe(this.noise);scene=new j;camera=new ge(-1,1,1,-1,0,1);press=new xe;material=new _({vertexShader:We,fragmentShader:ze,depthTest:!1,depthWrite:!1,blending:G,uniforms:{tUnder:{value:null},tForest:{value:null},tNoise:{value:this.noise},uAspect:{value:1.6},uTall:{value:900},uTime:{value:0},uPass:{value:new y},uSince:{value:new y},uDry:{value:0},uHasUnder:{value:0},uBlot:{value:0},uDrip:{value:0},uField:{value:0},uRise:{value:0},...this.press.uniforms}});quad=new se(new oe(2,2),this.material);painted=new H(D.paint[0],B);settled=new H(D.paint[0],B+9,D.end-D.paint[0]);opened=new H(D.bloom[0],ee);aside=0;lift=0;constructor(){this.quad.frustumCulled=!1,this.scene.add(this.quad)}async load(e){await this.wood.load(e),await Y(e,this.scene,this.camera)}sheets(e,i){this.wood.sheets(e,i)}render(e,i){const{gl:w,p:r}=e,o=this.material.uniforms,n=e.reduced,h=n?0:e.time,d=Pe(D.breathe,r),c=this.painted.step(r,e.dt,n),t=this.settled.step(r,e.dt,n),b=this.opened.step(r,e.dt,n),a=n?0:(e.pointer.active?(e.pointer.x-.5)*.24:0)+Math.sin(h*.21)*.04,s=n?0:(e.pointer.active?(e.pointer.y-.5)*.07:0)+Math.sin(h*.17+1)*.012,g=1-Math.exp(-e.dt*3.2);this.aside+=(a-this.aside)*g,this.lift+=(s-this.lift)*g;const x=this.wood.draw(w,e.width,e.height,e.aspect,h,this.aside,this.lift,.3*d*(1+d)/2,P(0,ee,b));o.tForest.value=x,o.tUnder.value=e.under,o.uHasUnder.value=e.under?1:0;const f=e.inside?0:De(e.aspect)*(e.words??1);o.uField.value=f,o.uRise.value=Math.max(0,f-Ue),o.uAspect.value=e.aspect,o.uTall.value=e.full,o.uTime.value=h,o.uPass.value.set(L((c-z[0][0])/z[0][1]),L((c-z[1][0])/z[1][1]),L((c-z[2][0])/z[2][1])),o.uSince.value.set(t-z[0][0],t-z[1][0],t-z[2][0]),o.uDry.value=P(.5,3.4,t),o.uBlot.value=e.aspect<Re?0:L(t-Z),o.uDrip.value=P(0,7,t-Z),this.press.step(w,e.dt,!e.inside&&t>B&&r<D.end-.03,n,Math.min(.4*e.aspect,.58),f,o.uRise.value),w.setRenderTarget(i),w.render(this.scene,this.camera)}look(){const e=P(.5,3.4,this.settled.seconds);return{bloom:.42-.26*e,threshold:.86+.06*e,radius:.6-.1*e,grade:.5-.06*e,vignette:.28+.14*e,light:!0}}pictures(){return ye(...this.wood.drawnWith,...this.press.drawnWith,this.scene,this.material)}dispose(){this.wood.dispose(),this.press.dispose(),this.material.dispose(),this.quad.geometry.dispose(),this.noise.dispose()}}export{Ee as InkAct};
