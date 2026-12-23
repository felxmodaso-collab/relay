import{D as Te,R as Pe,F as Ne,N as ve,B as We,I as de,V as K,M as fe,a as Be,G as Je,S as Xe,b as V,c as me,A as Ze,d as I,e as te,O as et,f as tt,g as at,C as ot,h as ie,W as Ge,H as He,P as it,i as ye,j as Oe,k as _e,l as be,m as Me,n as Fe,o as st,p as rt,q as pe,r as lt,Q as nt,s as ht,t as ae,u as ut,v as dt,w as ct,x as $,y as vt,z as ft,E as mt}from"./index-CDOuHBQB.js";const ze=[{count:1150,width:.0042,root:.006,tip:.014},{count:70,width:.0032,root:.006,tip:.022},{count:1e3,width:.005,root:.011,tip:.04}],re=14,pt=`
 uniform sampler2D tGuides;uniform vec2 uGuides;uniform float uFrame;
 attribute vec4 aGuide,aRoot,aTip;attribute vec3 aShare;
 varying vec3 vWorld,vNormalW;varying vec2 vUv;
 vec3 bead(float guide,int i){return texelFetch(tGuides,ivec2(clamp(i,0,int(uGuides.x)-1),int(guide)),0).xyz;}
 // the strand's middle line and its way at t: a smooth curve through the beads of three guides (Catmull and Rom)
 void line(float t,out vec3 p,out vec3 way){
  float f=t*(uGuides.x-1.0);int i=int(min(floor(f),uGuides.x-2.0));float w=f-float(i);
  vec3 q[4];
  for(int k=0;k<4;k++)q[k]=bead(aGuide.x,i-1+k)*aShare.x+bead(aGuide.y,i-1+k)*aShare.y+bead(aGuide.z,i-1+k)*aShare.z;
  vec3 a=2.0*q[1],b=q[2]-q[0],c=2.0*q[0]-5.0*q[1]+4.0*q[2]-q[3],d=-q[0]+3.0*q[1]-3.0*q[2]+q[3];
  p=.5*(a+w*(b+w*(c+w*d)));way=b+w*(2.0*c+3.0*w*d);
 }
 void main(){
  float t=position.y;
  vec3 root,p,way,w0;line(0.0,root,w0);line(t*aGuide.w,p,way);
  // apart: at once at the root, and more and more toward the tip, with a slow curl of its own
  p+=aRoot.xyz*smoothstep(0.0,.12,t)+aTip.xyz*(t*sqrt(t))+aTip.yzx*.35*t*sin(t*9.0+aTip.w);
  vec4 w=modelMatrix*vec4(p,1.0);
  vec3 along=normalize(mat3(modelMatrix)*way),eye=normalize(cameraPosition-w.xyz);
  vec3 across=cross(along,eye);float l=length(across);across=l>1e-4?across/l:vec3(1.0,0.0,0.0);
  // (never thinner than eight tenths of a pixel, or a far strand breaks into dots)
  float px=2.0*dot(cameraPosition-w.xyz,vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z))/(projectionMatrix[1].y*uFrame);
  float wide=max(aRoot.w*mix(.75,1.0,smoothstep(0.0,.3,t))*(1.0-.85*smoothstep(.45,1.0,t)),.8*abs(px));
  w.xyz+=across*position.x*wide;
  vWorld=w.xyz;vNormalW=normalize(cross(across,along)+across*position.x*1.2);vUv=vec2(position.x+.5,t);
  gl_Position=projectionMatrix*viewMatrix*w;
 }
`,wt=y=>()=>{y=y+1831565813|0;let e=Math.imul(y^y>>>15,1|y);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};class gt{constructor(e,t){this.g=e,this.beads=new Float32Array(e.guides*e.points*4),this.texture=new Te(this.beads,e.points,e.guides,Pe,Ne),this.texture.minFilter=this.texture.magFilter=ve;const a=new Float32Array((re+1)*6),v=[];for(let c=0;c<=re;c++)if(a.set([-.5,c/re,0,.5,c/re,0],c*6),c<re){const p=c*2;v.push(p,p+1,p+2,p+2,p+1,p+3)}this.geometry.setAttribute("position",new We(a,3)),this.geometry.setIndex(v);const r=ze.reduce((c,p)=>c+p.count,0),b=new Float32Array(r*4),s=new Float32Array(r*3),i=new Float32Array(r*4),w=new Float32Array(r*4),u=wt(1878),h=()=>u()+u()+u()-1.5,A=c=>[0,1,2].map(p=>e.data[c*e.points*3+p]/65535*(e.max[p]-e.min[p]));let k=0;ze.forEach((c,p)=>{const E=e.kind.map((M,n)=>M===p?n:-1).filter(M=>M>=0),l=E.map(M=>{const n=A(M);return E.map(f=>{const g=A(f);return{j:f,d:Math.hypot(n[0]-g[0],n[1]-g[1],n[2]-g[2])}}).sort((f,g)=>f.d-g.d).slice(0,4).map(f=>f.j)});for(let M=0;M<c.count;M++,k++){const n=l[Math.floor((M+u())/c.count*E.length)%E.length],f=n[1+Math.floor(u()*2)],g=n[3]??f,m=.45+.5*u(),C=(1-m)*(.4+.6*u());b.set([n[0],f,g,.72+.28*Math.sqrt(u())],k*4),s.set([m,C,1-m-C],k*3),i.set([h()*c.root,h()*c.root,h()*c.root,c.width*(.55+.9*u())],k*4),w.set([h()*c.tip,h()*c.tip,h()*c.tip,u()*6.283],k*4)}}),this.geometry.setAttribute("aGuide",new de(b,4)),this.geometry.setAttribute("aShare",new de(s,3)),this.geometry.setAttribute("aRoot",new de(i,4)),this.geometry.setAttribute("aTip",new de(w,4)),this.geometry.instanceCount=r,t.vertexShader=pt,t.uniforms.tGuides={value:this.texture},t.uniforms.uGuides={value:new K(e.points,e.guides)},t.uniforms.uFrame??={value:1080},t.needsUpdate=!0,this.mesh=new fe(this.geometry,t),this.mesh.frustumCulled=!1,this.mesh.name="Hair"}mesh;beads;texture;geometry=new Be;pose(e){const{data:t,poses:a,guides:v,points:r,every:b,min:s,max:i}=this.g,w=Math.min(Math.max(e/b,0),a-1),u=Math.min(Math.floor(w),a-2),h=w-u,A=v*r*3,k=[Math.max(u-1,0),u,u+1,Math.min(u+2,a-1)].map(n=>n*A),c=.5*h*(-1+h*(2-h)),p=.5*(2+h*h*(-5+3*h)),E=.5*h*(1+h*(4-3*h)),l=.5*h*h*(h-1),M=[0,1,2].map(n=>(i[n]-s[n])/65535);for(let n=0,f=0;f<this.beads.length;n+=3,f+=4)for(let g=0;g<3;g++)this.beads[f+g]=s[g]+M[g]*(t[k[0]+n+g]*c+t[k[1]+n+g]*p+t[k[2]+n+g]*E+t[k[3]+n+g]*l);this.texture.needsUpdate=!0}dispose(){this.geometry.dispose(),this.texture.dispose()}}const Ie=.47,Se=5.91,Ae=Se/Ie,je=-6.5,we=[-2.5,1.9],Re=48;async function xt(y,e,t,a="/relay/models/stage/horse.glb"){const v=await new Je().loadAsync(a),r=v.scene,b=v.parser.json.scenes[0].extras;let s=null;r.traverse(n=>{const f=n;f.isSkinnedMesh&&(f.material.dispose(),f.material=y,f.frustumCulled=!1,s=f)});const i=y.uniforms;i?.uMaps&&(i.uMaps.value=0),s&&(s.boundingSphere=new Xe(new V(0,b.run.height*.5,0),b.run.height)),await me();const{view:w,...u}=b.hair,h=await v.parser.getDependency("bufferView",w),A=new gt({...u,data:new Uint16Array(h,0,u.poses*u.guides*u.points*3)},t);r.add(A.mesh);const k=new Te(new Uint8Array([255,255,255,255]),1,1);k.needsUpdate=!0,t.uniforms.tMap&&(t.uniforms.tMap.value=k);const c=v.animations[0],p=new Ze(r);p.clipAction(c).play();const E=n=>{const f=(Math.min(Math.max(n,we[0]),we[1])-we[0])*Re;p.setTime(Math.min(f/Re*Ie,c.duration-1e-4)),A.pose(f)},{reach:l,height:M}=b.run;return{mesh:r,body:s,hair:A.mesh,reach:l,height:M,pose:E,run(n){E((n-je)/Se),r.position.z=n-l},dispose(){p.stopAllAction(),s?.geometry.dispose(),s?.skeleton.dispose(),A.dispose(),k.dispose()}}}const De="/relay/textures/stage/veil-beads.bin",Ve={rise:1.62,way:.58},ce=.115,yt=.92,Y=4,Q=160,ee=Q*Q,le=3600,qe={wide:{cap:.158,fits:.835,foot:.296,step:1.33,lines:[[0,1],[2,3]]},tall:{cap:.085,fits:.8,foot:.165,step:1.3,lines:[[0],[1],[2],[3]]}},bt=.7,F=y=>{const e=Math.sin(y*127.1+311.7)*43758.5453;return e-Math.floor(e)},ne=(y,e)=>.55*Math.sin(y*5.1+1.3+1.7*Math.sin(e*6.3+.4))+.45*Math.sin(y*11.7-e*13.1+2.6),$e=`
 precision highp sampler2D;
 uniform sampler2D tFrom,tTo,tOwn,tPiece,tBlow;
 uniform mat4 uEnd,uEndBack,uView,uProjection;
 uniform float uT,uTime,uStill,uTall,uSpeed,uFall;
 // (without sources or sinks: what it carries neither gathers in heaps nor leaves holes)
 vec3 curl(vec3 q,float t){float a=cos(q.x+.8*q.y+.7*t),b=cos(q.z+.9*q.x-t),c=cos(q.y+q.z+t);return vec3(.8*a-b,c-a,.9*b-c);}
 float some(float s,float k){return fract(s*k+s*s*17.3);}
 /** tFrom: where it lies in the meadow, its radius there. tTo: its place before the last lens, its radius there.
  *  tOwn: the second it leaves; its lot; the foot it climbs from (of a grain in the wind: how far it is blown); what it is (0 letter, 1 grain, 2 meadow) */
 void place(ivec2 i,out vec3 p,out float r){
  vec4 from=texelFetch(tFrom,i,0),to=texelFetch(tTo,i,0),own=texelFetch(tOwn,i,0);
  float lot=own.y,shown=smoothstep(1.40,1.66,uT);
  if(own.w<1.5){
   float e=clamp((uT-own.x)/${Ve.way.toFixed(2)},0.0,1.0),u=mix(e*e*(3.0-2.0*e),1.0-pow(1.0-e,2.6),.5),alive=1.0;
   vec3 at=to.xyz;float foot=own.z;
   if(own.w>.5){
    float life=mix(fract(lot*7.31+uTime*.05*(.6+lot)),.12+.5*some(lot,5.7),uStill);
    vec3 blown=curl(vec3(at.xy*1.6,lot*.4),uTime*.12*(1.0-uStill));
    at+=(vec3(1.0,-.10,.12)+blown*.55)*own.z*life;alive=sqrt(max(sin(3.14159*life),0.0));foot=to.y-.12*uTall;
   }else at+=curl(vec3(at.xy*5.0,lot*3.0),uTime*.7)*.0011*(1.0-uStill);
   vec3 low=(uEnd*vec4(at.x+(lot-.5)*.05,foot,at.z,1.0)).xyz,goal=(uEnd*vec4(at,1.0)).xyz;
   p=mix(mix(from.xyz,low,u),mix(low,goal,u),u);
   p+=curl(p*1.2+lot*.7,own.x*2.0)*(.05+.20*some(lot,3.1))*sin(3.14159*u)*(1.0-.5*u);
   r=mix(from.w,to.w*alive,smoothstep(.15,.95,u));
  }else{p=from.xyz;r=from.w;}
  r*=shown;
  // ── the horse ── tPiece: the middle of its piece, the second of the blow, how hard. tBlow: which way; the piece's lot; how loose it sits
  vec4 piece=texelFetch(tPiece,i,0),blow=texelFetch(tBlow,i,0);
  float since=uT-piece.z;
  if(since>0.0){
   float n=blow.z,l1=some(n,9.1),l2=some(n,4.3),l3=some(n,6.7),hard=piece.w,loose=blow.w,own1=some(lot,9.1),own2=some(lot,4.3),own3=some(lot,12.1);
   vec3 q=(uEndBack*vec4(p,1.0)).xyz;
   if(own.w<1.5){
    vec3 mid=vec3(piece.xy,-${Y.toFixed(1)}),o=q-mid;
    // (struck by the front of it, a piece goes before it, toward the lens; struck from the side it is thrown aside)
    vec3 v=vec3(blow.xy*(.14+.52*hard)*(.55+.9*l1)+(vec2(l2,l3)-.5)*.26,(.10+1.02*hard*hard)*(.45+.75*l2));
    v.y+=.13*hard*l3;v*=uSpeed;
    v*=mix(1.0,.35+.95*own1,loose);v+=(vec3(own1,own2,own3)-.5)*uSpeed*(.10+.26*loose*hard);
    float drag=mix(.75,2.3,loose),g=(1.0-exp(-drag*since))/drag;
    // it turns as one, and comes apart as it goes
    vec3 axis=normalize(vec3(l1-.5,l2-.5,l3-.5)+1e-3);float a=(1.2+7.0*l3)*(.25+hard)*g*(1.0-.6*loose),c=cos(a);
    o=o*c+cross(axis,o)*sin(a)+axis*dot(axis,o)*(1.0-c);
    o*=1.0+(.10+2.4*own2*own2*own2+1.3*loose)*g*(.4+hard);
    vec3 d=v*g;
    // (dust goes with the air that closes behind the body)
    for(int k=0;k<2;k++){vec3 w=vec3(mid.xy+d.xy,n*.6+.2*float(k));d.xy+=(curl(w*1.6,since*1.1).xy*.5+curl(w*3.4+4.0,since*1.7).xy*.24)*since*since*mix(.12,.85,loose);}
    d.y-=uFall*since*since*mix(1.0,.35,loose);
    q=mid+o+d;
   }else{
    // (what lies on the ground under it is thrown up by the hooves, falls, and lies where it fell)
    float up=(.45+1.5*own2*own2)*hard*uSpeed*.20,s=min(since,up/uFall);
    q+=vec3(blow.x*(.3+.9*own1),0.0,.5*own3)*hard*uSpeed*.20*s;q.y+=(up-uFall*s)*s;
   }
   p=(uEnd*vec4(q,1.0)).xyz;
  }
 }
`,Mt=`
 ${$e}
 uniform sampler2D tPush;uniform float uFull,uAspect;uniform mat4 uToStage;
 varying vec2 vAt,vUv;varying float vR,vAlpha,vSoft,vBehind;
 void main(){
  ivec2 i=ivec2(gl_InstanceID%${Q},gl_InstanceID/${Q});vec3 p;float r;place(i,p,r);
  vec4 seen=uView*vec4(p,1.0);float away=-seen.z;vBehind=-(uToStage*vec4(p,1.0)).z;
  if(r<=1e-5||away<.12){gl_Position=vec4(2.0,2.0,2.0,1.0);return;}
  float R=r*uProjection[1][1]*.5*uFull/away;
  // (near the lens a bead is out of focus: wide, soft and thin)
  vSoft=1.0-smoothstep(.7,1.9,away);
  R=min(R,uFull*.026)*(1.0+.9*vSoft);
  vR=max(R,.6);vAlpha=min(1.0,R*R/(vR*vR))*mix(1.0,.42,vSoft);
  vAt=position.xy*(vR+1.0);
  vec4 clip=uProjection*seen;
  clip.xy+=(texelFetch(tPush,i,0).xy*uFull+vAt)*2.0/vec2(uFull*uAspect,uFull)*clip.w;
  gl_Position=vec4(clip.xy,0.0,clip.w);vUv=clip.xy/clip.w*.5+.5;
 }
`,Tt=`
 varying vec2 vAt,vUv;varying float vR,vAlpha,vSoft,vBehind;
 uniform sampler2D tHorse;uniform vec2 uTexel;uniform float uRunner,uBlack;
 // (what the horse has passed is behind it: tHorse holds how far behind the wall its nearest surface is. While it is itself pale
 // in the mist it hides nothing, or it would be a light shape cut out of the grass)
 float clear(vec2 uv){float h=texture2D(tHorse,uv).a;return 1.0-(1.0-smoothstep(1.0,2.7,h))*(1.0-smoothstep(-.10,.04,h-vBehind));}
 void main(){
  float d=length(vAt),a=mix(clamp(vR+.5-d,0.0,1.0),1.0-smoothstep(vR*.35,vR,d),vSoft)*vAlpha;
  if(uRunner>0.0){vec2 e=uTexel*.75;a*=mix(1.0,(clear(vUv+e)+clear(vUv-e)+clear(vUv+vec2(e.x,-e.y))+clear(vUv+vec2(-e.x,e.y)))*.25,uRunner);}
  if(a<.004)discard;
  vec2 n=vAt/vR;float big=smoothstep(2.2,5.0,vR);
  float light=.0042+big*(.010*smoothstep(.45,.95,dot(n,n))*(.6+.4*n.y)+.05*pow(max(1.0-length(n-vec2(-.34,.40))*2.4,0.0),2.0));
  gl_FragColor=vec4(vec3(.98,.99,1.06)*light*(1.0-uBlack)*a,a);
 }
`,St=`
 ${$e}
 uniform sampler2D tPush,tFlow,tDye;uniform float uDt,uAspect;
 void main(){
  ivec2 i=ivec2(gl_FragCoord.xy);vec4 was=texelFetch(tPush,i,0);vec3 p;float r;place(i,p,r);
  vec4 clip=uProjection*uView*vec4(p,1.0);vec2 at=clip.xy/max(clip.w,.01)*.5+.5+was.xy/vec2(uAspect,1.0);
  float lot=texelFetch(tOwn,i,0).y,stir=was.z;vec2 o=was.xy;
  float inside=step(0.0,at.x)*step(at.x,1.0)*step(0.0,at.y)*step(at.y,1.0);
  vec2 flow=texture2D(tFlow,clamp(at,0.0,1.0)).xy/128.0;inside*=min(1.0,length(texture2D(tDye,clamp(at,0.0,1.0)).rgb)*1.3);
  float rate=length(flow);flow*=min(1.0,3.2/max(rate,.001));
  float moved=min(length(flow)*inside*1.6,1.0);
  stir=mix(stir,moved,1.0-exp(-(moved>stir?10.0:1.5)*uDt));
  // (each gives way by its own measure, or they would be swept into one ridge and the word would be cut out of itself)
  float light=some(lot,13.7);o+=flow*inside*uDt*(.008+.115*light*light);
  o+=curl(vec3(at*9.0,lot*2.0),uTime*2.0).xy*stir*.075*uDt;
  o-=o*min(1.0,(4.4+4.0*lot)*uDt);
  float l=length(o);o*=min(1.0,(.014+.044*light)/max(l,.001));
  gl_FragColor=vec4(o,stir,1.0);
 }
`;function At(y){for(const e of y?.children??[]){const t=e.material?.uniforms;if(t?.uGlade)return t.uGlade.value.image.data}return null}const he=()=>{const y=new Te(new Float32Array(ee*4),Q,Q,Pe,Ne);return y.minFilter=y.magFilter=ve,y};class kt{mesh;files=[];from=he();to=he();own=he();piece=he();blow=he();tables=[this.from,this.to,this.own,this.piece,this.blow];body={points:[[0,1.3,0]],speed:7.5,fall:1.77,over:5.8,height:1.5,down:.116};shared={tFrom:{value:this.from},tTo:{value:this.to},tOwn:{value:this.own},tPiece:{value:this.piece},tBlow:{value:this.blow},uSpeed:{value:5.8},uFall:{value:1},uEnd:{value:new I},uEndBack:{value:new I},uView:{value:new I},uProjection:{value:new I},uT:{value:0},uTime:{value:0},uStill:{value:0},uTall:{value:1},uAspect:{value:1},tPush:{value:null}};material=new te({vertexShader:Mt,fragmentShader:Tt,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,blending:ot,blendEquation:at,blendSrc:tt,blendDst:et,uniforms:{...this.shared,uFull:{value:900},tHorse:{value:null},uTexel:{value:new K},uRunner:{value:0},uBlack:{value:0},uToStage:{value:new I}}});step=new te({vertexShader:"void main(){gl_Position=vec4(position.xy*2.0,0.0,1.0);}",fragmentShader:St,depthTest:!1,depthWrite:!1,blending:ie,uniforms:{...this.shared,tFlow:{value:null},tDye:{value:null},uDt:{value:1/60}}});pushes=[0,1].map(()=>new Ge(Q,Q,{type:He,minFilter:ve,magFilter:ve,depthBuffer:!1,stencilBuffer:!1}));fluid=new it;scene=new ye;flat=new Oe(-1,1,1,-1,0,1);quad=new fe(new _e(1,1),this.step);shape="";homes=null;clean=!1;calm=0;work=null;made=null;last=new K(-1,-1);was=new be;constructor(){const e=new Be;e.setAttribute("position",new We(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]),e.instanceCount=ee,this.mesh=new fe(e,this.material),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.raycast=()=>{},this.quad.frustumCulled=!1,this.scene.add(this.quad),this.shared.tPush.value=this.pushes[0].texture}async load(e){const t=await fetch(De);if(!t.ok)throw new Error(`veil: ${De} ${t.status}`);const a=new Int16Array(await t.arrayBuffer()),v=5+a[0]*4;this.files=[a.subarray(0,v),a.subarray(v)];for(const r of this.build(1.7,46,null,new I))await me();for(const r of this.tables)e.initTexture(r);await Promise.all([Me(e,this.scene,this.flat),this.fluid.compile(e)])}*build(e,t,a,v){const r=this.files[e<.95?1:0],b=r[0],s=e<.95?qe.tall:qe.wide,i=2*Math.tan(t*Math.PI/360)*Y,w=i*e,u=this.from.image.data,h=this.to.image.data,A=this.own.image.data,k=o=>r[1+o]/4096,c=o=>Math.max(0,...s.lines.map(d=>o<d.length?k(d[o]):0)),p=c(0)+bt,E=c(1)>0?p+c(1):c(0),l=Math.min(s.cap*i,w*s.fits/E),M=[],n=[],f=[],g=E*l/2;s.lines.forEach((o,d)=>{o.forEach((T,R)=>{M[T]=-g+R*p*l,n[T]=(.5-s.foot)*i-d*s.step*l,f[T]=d})});const m=s.lines.length,C=Math.min(...n),S=w/2,U=64,q=Array.from({length:U},()=>[]),B=[],D=v.elements,G=a?a.length/4:3e4,N=(o,d)=>{if(a)return d[0]=a[o*4],d[1]=a[o*4+1],d[2]=a[o*4+2],a[o*4+3];const T=-3.5-9*F(o*3.1),R=(F(o*5.3)*2-1)*-T*.45*e;return d[0]=R,d[1]=-1.5+.55*F(o*7.7)**2,d[2]=T,1},x=[0,0,0],z=e<.95?3:1.7;for(let o=0;o<G;o++){o&4095||(yield);const d=N(o,x);if(d>=4)continue;const T=D[2]*x[0]+D[6]*x[1]+D[10]*x[2]+D[14];if(T>-3||T<-13)continue;const R=(D[0]*x[0]+D[4]*x[1]+D[8]*x[2]+D[12])*Y/-T;if(Math.abs(R)>S*1.08)continue;const L=(D[1]*x[0]+D[5]*x[1]+D[9]*x[2]+D[13])*Y/-T;if(L>C+l*.6||L<-i*.56)continue;q[Math.min(U-1,Math.max(0,Math.floor((R/S*.5+.5)*U)))].push(o);const W=(C-L)/i;if(d<3&&W<.4&&T<(W<.01?-6.4:-4.6)){const J=ne(R/i*1.15+4,.3),X=.5+.5*Math.sin(x[0]*2.9+Math.sin(x[2]*2.3)*1.7),se=W<0?Math.exp(W/(.009+.012*Math.max(0,J))):Math.exp(-W/.08);F(o*1.7)<se*z*(.42+.58*Math.max(0,J))*(.25+.75*X*X)&&B.push(o)}}const H=(o,d)=>{let T=Math.floor(((o/S+(F(d*3.7)-.5)*.2+(F(d*9.1)-.5)*.16)*.5+.5)*U);for(let R=0;R<U;R++){const L=q[Math.min(U-1,Math.max(0,T+(R&1?-1:1)*Math.ceil(R/2)))];if(L.length)return L[Math.floor(F(d*2.3)*L.length)]}return-1},O=(o,d,T,R,L,W,J,X)=>{const se=(F(o*6.1)-.5)*.16,Z=1+se/Y,ke=F(o*4.9);d>=0?N(d,x):x.fill(0),u[o*4]=x[0],u[o*4+1]=x[1],u[o*4+2]=x[2],u[o*4+3]=.0085+.02*ke*ke,h[o*4]=T*Z,h[o*4+1]=R*Z,h[o*4+2]=-Y*Z,h[o*4+3]=L*Z,A[o*4]=W,A[o*4+1]=F(o*1.3+.7),A[o*4+2]=J,A[o*4+3]=X},_=Math.min(b,ee-le);for(let o=0;o<_;o++){o&511||(yield);const d=5+o*4,T=r[d],R=r[d+2]/4096;let L=M[T]+r[d+1]/4096*l,W=n[T]+R*l,J=r[d+3]/65536*l*1.22;const X=ne(L/i,W/i)+.35*L/S+.55*Math.max(0,.35-R);if(F(o*8.3)<.28*Math.max(0,X-.35)){const Z=-Math.log(1-F(o*5.9)*.98)*(.05+.1*Math.max(0,X))*l*1.6*Math.max(.12,Math.min(1,(R-.04)/.22));L+=Z*(.9+.4*ne(W/i*3,L/i)),W+=Z*(-.12+.45*ne(L/i*2.3,W/i*2)),J*=.8}const se=Ve.rise+.17*f[T]/Math.max(1,m-1)+.31*Math.max(0,Math.min(1.05,R))+.1*Math.abs(L)/S+.1*F(o*7.9);O(o,H(L,o),L,W,J,se,n[T]-.1*l,0)}for(let o=_;o<_+le;o++){o&511||(yield);const d=Math.floor(F(o*3.3)*_),T=(.12+.55*F(o*2.9)**2)*l*(1+.6*Math.max(-.6,ne(h[d*4]/i,h[d*4+1]/i)));O(o,H(h[d*4],o),h[d*4],h[d*4+1],l*(.0042+.0066*F(o*6.7)**2),A[d*4]+.12,T,1)}for(let o=_+le,d=0;o<ee;o++,d++){o&1023||(yield);const T=B.length>ee-_-le?B[Math.floor(F(o*11.3)*B.length)]:B[d]??-1;O(o,T,0,0,0,0,0,2),T<0&&(u[o*4+3]=0)}yield*this.strike(_+le,D);for(const o of this.tables)o.needsUpdate=!0;this.shared.uTall.value=i,this.shared.uSpeed.value=this.body.speed,this.shared.uFall.value=this.body.fall}*strike(e,t){const{points:a,speed:v,over:r,height:b,down:s}=this.body,i=this.to.image.data,w=this.from.image.data,u=this.piece.image.data,h=this.blow.image.data,A=Math.sin(s),k=Math.cos(s),c=a.reduce((l,M)=>M[2]<l[2]?M:l),p=new Map,E=(l,M,n)=>{const f=b+M*k-Y*A,g=Y*k+M*A;let m=1/0,C=0,S=0;for(const[N,x,z]of a){const H=l-N,O=f-x,_=z+yt*Math.hypot(H,O);_<m&&(m=_,C=H,S=O)}const U=Math.hypot(C,S),q=Math.exp(-Math.max(0,U-.04)/.62),B=U>.06?C/U:l-c[0],D=U>.06?S/U:(f-c[1])*.8+.05,G=Math.hypot(B,D)||1;return[l,M,r-(g-m)/v+.035*(n-.5),q,B/G,D/G,n]};for(let l=0;l<e;l++){l&255||(yield);const M=i[l*4],n=i[l*4+1],f=Math.floor(M/ce),g=Math.floor(n/ce);let m=1/0,C=0,S=0,U=0;for(let G=-1;G<2;G++)for(let N=-1;N<2;N++){const x=(f+G+500)*1e3+g+N+500,z=(f+G+.12+.76*F(x*1.3))*ce,H=(g+N+.12+.76*F(x*2.9))*ce,O=(z-M)**2+(H-n)**2;O<m&&(m=O,C=x,S=z,U=H)}let q=p.get(C);q||p.set(C,q=E(S,U,F(C*.77)));const B=this.isGrain(l),D=B?1:F(l*12.7)<.16+.22*q[3]?.35+.65*F(l*3.9):0;u.set([q[0],q[1],q[2]+(D?.05*F(l*5.1):0),q[3]],l*4),h.set([q[4],q[5],q[6],D],l*4)}for(let l=e;l<ee;l++){const M=w[l*4],n=w[l*4+1],f=w[l*4+2],g=t[0]*M+t[4]*n+t[8]*f+t[12],m=t[1]*M+t[5]*n+t[9]*f+t[13],S=-(t[2]*M+t[6]*n+t[10]*f+t[14])*k-m*A,U=Math.max(0,Math.min(1,(9.4-S)/1.6)),q=Math.exp(-(((g-c[0])/.42)**2))*U;u.set([0,0,q<.05?1e3:r-(S-.35-.5*F(l*2.1))/v,q],l*4),h.set([Math.sign(g-c[0])*(.3+.7*F(l*4.7)),0,F(l*1.9),0],l*4)}}isGrain(e){return this.own.image.data[e*4+3]===1}render(e,t,a,v,r){const{gl:b}=e,s=this.shared,i=t>1.38&&t<this.body.over&&!e.inside;if(s.uEnd.value.copy(v),s.uEndBack.value.copy(v).invert(),t>.05&&t<this.body.over&&!e.inside){const u=At(e.glade?.group),h=e.aspect.toFixed(3);(h!==this.shape||u&&u!==this.homes)&&(this.shape=h,this.homes=u,this.work=this.build(e.aspect,a.fov,u,u?s.uEndBack.value.clone():new I),this.made=u?null:v.clone());const A=performance.now()+2.5;for(;this.work&&(i&&!e.rehearsal||performance.now()<A);)if(this.work.next().done){this.work=null,this.made&&this.local(this.made);for(const k of this.tables)b.initTexture(k)}}if(this.mesh.visible=i,!i){this.clean&&(this.clean=!1,this.fluid.reset());return}const w=this.material.uniforms;w.tHorse.value=r.near.texture,w.uTexel.value.set(1/r.near.width,1/r.near.height),w.uRunner.value=r.seen,w.uBlack.value=r.black,w.uToStage.value.copy(r.toStage),s.uView.value.copy(a.matrixWorldInverse),s.uProjection.value.copy(a.projectionMatrix),s.uT.value=t,s.uTime.value=e.reduced?0:e.time,s.uStill.value=e.reduced?1:0,s.uAspect.value=e.aspect,this.material.uniforms.uFull.value=e.full,this.hand(e)}local(e){const t=this.from.image.data,a=new V;for(let v=0;v<ee;v++)a.fromArray(t,v*4).applyMatrix4(e).toArray(t,v*4);this.from.needsUpdate=!0}hand(e){const{gl:t,pointer:a}=e;if(e.reduced)return;const v=a.active&&(a.x!==this.last.x||a.y!==this.last.y);if(this.last.set(a.x,a.y),a.active?this.fluid.move(a.x,a.y,e.time):this.fluid.leave(),this.calm=v?0:this.calm+e.dt,this.clean&&this.calm>4)return;const r=t.getRenderTarget(),b=t.getClearColor(this.was).clone(),s=t.getClearAlpha(),i=t.autoClear;if(!this.clean){t.setClearColor(0,0);for(const u of this.pushes)t.setRenderTarget(u),t.clear(!0,!1,!1);this.clean=!0}this.fluid.update(t,e.dt,e.aspect,e.full*e.aspect,e.full);const w=this.step.uniforms;w.tFlow.value=this.fluid.texture,w.tDye.value=this.fluid.dyeTexture,w.uDt.value=Math.min(e.dt,.05),this.shared.tPush.value=this.pushes[0].texture,t.autoClear=!1,t.setRenderTarget(this.pushes[1]),t.render(this.scene,this.flat),this.pushes.reverse(),this.shared.tPush.value=this.pushes[0].texture,t.setRenderTarget(r),t.setClearColor(b,s),t.autoClear=i}dispose(){this.mesh.geometry.dispose(),this.material.dispose(),this.step.dispose(),this.quad.geometry.dispose(),this.pushes.forEach(e=>e.dispose()),this.fluid.dispose(),this.tables.forEach(e=>e.dispose())}}const Ue="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}",ge=`
 #include <common>
 #include <morphtarget_pars_vertex>
 #include <skinning_pars_vertex>
 varying vec3 vWorld,vNormalW;varying vec2 vUv;
 void main(){
  vUv=uv;
  #include <beginnormal_vertex>
  #include <morphinstance_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <begin_vertex>
  #include <morphtarget_vertex>
  #include <skinning_vertex>
  vec4 w=modelMatrix*vec4(transformed,1.0);
  vWorld=w.xyz;vNormalW=normalize(mat3(modelMatrix)*objectNormal);
  gl_Position=projectionMatrix*viewMatrix*w;
 }
`,Ye=`
 uniform sampler2D tNoise;uniform float uTime;
 float behind(vec3 at){
  float roll=texture2D(tNoise,at.xy*.21+vec2(uTime*.031,-uTime*.047)).r*.6+texture2D(tNoise,at.xy*.55-vec2(uTime*.040,uTime*.026)).r*.4;
  return -at.z+(roll-.5)*.34*smoothstep(1.2,.0,abs(at.z));
 }
`,Ee=`
 uniform vec3 uEye;
 varying vec3 vWorld,vNormalW;varying vec2 vUv;
 ${Ye}
 void main(){
  vec3 shade=vec3(0.0);
  // (where the eye is inside the body no light reaches)
  if(gl_FrontFacing){
   vec3 n=normalize(vNormalW),v=normalize(uEye-vWorld);
   float edge=pow(1.0-clamp(dot(n,v),0.0,1.0),3.0)*smoothstep(.55,-.25,n.z);
   shade=vec3(1.0,1.0,1.01)*(.003+.007*max(n.y,0.0)+.006*abs(n.x)+.075*edge);
  }
  gl_FragColor=vec4(shade,behind(vWorld));
 }
`,Ft=`
 uniform sampler2D tMap;
 varying vec3 vWorld,vNormalW;varying vec2 vUv;
 ${Ye}
 void main(){if(texture2D(tMap,vUv).a<.45)discard;gl_FragColor=vec4(vec3(.004),behind(vWorld));}
`,Ke=`
 uniform float uKnee,uExtinction,uAir,uHeight,uLensAt;uniform vec2 uSpread;
 // how far the wall spreads the light of a point d metres behind it, in pixels
 float spreadOf(float d,float spread){return spread*uHeight*(1.0-1.0/(1.0+d/uKnee));}
 // how dark a body d metres behind the wall still is: the wall's own mist
 // takes the half of it within a step, the thinner air behind takes the rest slowly
 float darkOf(float d){return .40*exp(-d*d*uExtinction)+.58*exp(-d*uAir);}
 // (the clearing it runs over is open: the air there takes less than the air among the trunks; the nearer it is, the darker and the sharper, all the way)
 // (and in the last hand's breadth it comes to full black, or what is through would be cut out of what is not yet)
 // (its body is one: the chest a step behind the muzzle is as good as black, the haunch behind it dark grey; less, and it falls to pieces)
 float runnerDark(float d){return .74*exp(-d*d*.42)+.82*exp(-d*.045)+.30*exp(-d/.07);}
 // the level of the pyramid that spreads that far: level 0 two pixels, each next twice as far
 float levelOf(float d,float spread){return log2(max(spreadOf(d,spread),1e-3)*.5);}
 // (the lens is set to where the horse meets the wall; what comes much nearer goes out of its focus by the lens's own law,
 // each point by its own distance: the muzzle at the lens is soft, the chest behind it is still sharp)
 float focusLevel(float d){return log2(max(.012*(1.0/max(uLensAt+d,.08)-1.0/1.3)*uHeight,1e-3)*.5);}
`,Qe=`
 uniform sampler2D tDepth,tNoise;uniform mat4 uToStage;uniform vec3 uLens;uniform float uWood,uMeadow,uAhead,uTime;
 const float NOTHING=1000.0;
 // x: metres behind the wall; y: how much of the light behind lies on it (the bare ground); for a thing standing on it, minus
  // how much of it is a trunk and not the meadow;
 // z: how much of its dark is still there (the meadow goes before the trunks over it); for the bare ground, how far
 // it is lost in the air, so that the plain has no edge at the sky
 // w: how far behind the horse's wall it truly is, without the mist's rolling: by this it is before the horse or behind it
 vec4 rolled(vec3 p,float lit,float haze){
  vec2 q=p.xz*.075+vec2(uTime*.020,-uTime*.034);
  float roll=texture2D(tNoise,q+vec2(p.y*.05,0.0)).r*.65+texture2D(tNoise,q*2.7-vec2(uTime*.05,p.y*.11)).r*.35;
  // (it rolls less close to the lens, where a metre of it is half the frame)
  float d=-p.z-uAhead,tall=smoothstep(.9,1.9,p.y);
  return vec4(d+(roll-.5)*mix(2.0,7.0,smoothstep(3.0,14.0,length(p.xz-uLens.xz))),lit>0.0?lit:-tall,lit>0.0?haze:mix(uMeadow,uWood,tall),-p.z+(lit>0.0?1.0:0.0));
 }
 /** the bare ground where a ray from the lens comes to it */
 vec4 plainAt(vec3 ray){
  if(ray.y>-1e-4*length(ray))return vec4(NOTHING,0.0,0.0,NOTHING);
  vec3 p=uLens-ray*uLens.y/ray.y;
  float far=length(p.xz-uLens.xz);
  if(far>140.0)return vec4(NOTHING,0.0,0.0,NOTHING);
  return rolled(p,.05+.67*(1.0-exp(-max(far-4.0,0.0)/20.0)),smoothstep(4.0,60.0,far));
 }
 vec3 rayAt(vec2 uv,float z){vec4 h=uToStage*vec4(vec3(uv,z)*2.0-1.0,1.0);return h.xyz/h.w-uLens;}
 vec4 woodAt(vec2 uv){
  float z=texture2D(tDepth,uv).r;
  vec3 ray=rayAt(uv,z);
  // (the night is a shell far round the glade, farther than its last tree)
  if(z>=1.0||dot(ray,ray)>3000.0)return plainAt(ray);
  return rolled(ray+uLens,0.0,0.0);
 }
`,zt=`
 precision highp float;
 varying vec2 vUv;
 layout(location=0) out vec4 fine;layout(location=1) out vec4 broad;
 uniform sampler2D tHorse;uniform vec2 uTexel;uniform float uRunner,uFigure;
 ${Ke}
 ${Qe}
 void main(){
  fine=vec4(0.0);broad=vec4(0.0);
  for(int j=0;j<2;j++)for(int i=0;i<2;i++){
   vec2 uv=vUv+(vec2(float(i),float(j))-.5)*uTexel;
   float d=texture2D(tHorse,uv).a,level,dark;
   vec4 g=uWood>0.0?woodAt(uv):vec4(NOTHING,0.0,0.0,NOTHING);float wood=g.x;
   // (a bead of the wood hides the runner only while it is itself still seen)
   if(d<500.0&&(d<g.w||(g.y<=0.0&&g.z<.6))){
    // (the runner, far off at first, comes out of the air little by little)
    float out1=focusLevel(d),seen=uRunner;
    if(d>0.0){level=max(levelOf(d,uSpread.x),out1);dark=runnerDark(d)*seen;}
    else{
     // (what is just through the wall shades it round itself, as the thing just behind it does; a step out into the clear
     // air it does so no more: there it is a black body with an edge, and going out of the lens's focus it stays as black)
     float touch1=exp(d/.16);
     level=max(mix(0.0,levelOf(.25,uSpread.x),touch1),out1);
     dark=mix(1.6,runnerDark(.25),touch1*(1.0-smoothstep(-1.0,1.6,out1)))*seen;
    }
   }else{
    if(wood>500.0)continue;
    float b=max(wood,0.0);
    level=max(levelOf(b,uSpread.y),g.y>0.0?4.0:2.0);dark=darkOf(b)*uFigure*(g.y>0.0?(1.0-g.y)*(1.0-g.z)*uMeadow:g.z*mix(1.0,mix(1.4,2.4,smoothstep(0.0,1.5,b)),-g.y));
   }
   level=clamp(level,0.0,7.0);
   fine+=max(vec4(0.0),1.0-abs(level-vec4(0.0,1.0,2.0,3.0)))*dark;
   broad+=max(vec4(0.0),1.0-abs(level-vec4(4.0,5.0,6.0,7.0)))*dark;
  }
  fine*=.25;broad*=.25;
 }
`,Rt=`
 varying vec2 vUv;
 uniform sampler2D tHorse,tGlade,tFilm,tSortA,tSortB;
 uniform vec2 uHalfTexel;
 uniform float uBlack,uRise,uFigure,uTaken,uFilm,uFilmLevel,uAspect;
 uniform vec2 uDawn;
 uniform vec3 uLight;uniform vec4 uField;
 ${Ke}
 ${Qe}
 vec4 soft(sampler2D t,vec2 uv,float lod){
  vec2 e=uHalfTexel*exp2(lod);
  vec4 s=textureLod(t,uv,lod)*4.0;
  s+=(textureLod(t,uv+vec2(e.x,0.0),lod)+textureLod(t,uv-vec2(e.x,0.0),lod)+textureLod(t,uv+vec2(0.0,e.y),lod)+textureLod(t,uv-vec2(0.0,e.y),lod))*2.0;
  s+=textureLod(t,uv+e,lod)+textureLod(t,uv-e,lod)+textureLod(t,uv+vec2(e.x,-e.y),lod)+textureLod(t,uv+vec2(-e.x,e.y),lod);
  return s/16.0;
 }
 void main(){
  // ── the wall's own light ──
  // By measure of the picture: white over the upper left of the frame, and
  // from the edge of that white an even fall to a middle grey in the far
  // lower corner. Nothing else is in it: no flow, no thread, no grain.
  // (uField: where the light is centred, above the frame's upper left corner; how far its white reaches; how steeply it falls beyond.
  // Fitted to the picture's cells: the fit is within .012 of them on the whole and .033 at worst.)
  float far=length((vUv-uField.xy)*vec2(.921,1.0))-uField.z;
  float fall=.5*(far+sqrt(far*far+.018));
  float tone=max(1.0-uField.w*fall,0.0);
  // (the measure is of the picture as shown; the frame is kept in light's own scale)
  vec3 wall=uLight*pow(tone,2.2);
  // It comes up behind the wood, low at the end of the clearing first (uDawn), cold while it is weak.
  float place=length((vUv-uDawn)*vec2(uAspect,1.0));
  float rise=smoothstep(0.0,1.0,clamp(uRise+(2.0*uRise-1.0)*1.3*place,0.0,1.0));
  wall*=pow(vec3(rise),vec3(1.75,1.55,1.35));
  // The night and the glade's film are in the glade's own picture; as the
  // mist takes them the film is seen through it, spread ever wider, and its
  // light goes into the white.
  vec4 near=texture2D(tHorse,vUv);
  bool runner=near.a<500.0,ground=false;
  vec3 back=wall;
  if(uWood>0.0){
   vec3 glade=texture2D(tGlade,vUv).rgb;
   vec4 g=woodAt(vUv);float d=g.x;
   if(uFilm>0.0)back+=soft(tFilm,vUv,uFilmLevel).rgb*uFilm*max(vec3(0.0),1.0-wall);
   vec3 lost=back;
   if(d>0.0||g.y>0.0)back=mix(glade,back,uTaken);
   // (exposed for the white, a thing before it loses its colour and then its light)
   vec3 figure=mix(glade,vec3(dot(glade,vec3(.3,.59,.11))),uFigure*.8)*mix(1.0,.05,uFigure);
   // (where the plain is lost in the air it is exactly what the sky over it is, at every moment, or a line would stand there)
   if(g.y>0.0)figure=mix(figure+wall*g.y*uFigure*uFigure,mix(glade,lost,uTaken),g.z);
   if((!runner||g.w<near.a)&&d<500.0){near=vec4(figure,d);runner=false;ground=g.y>0.0;}
  }
  // ── what stands behind it ──
  vec4 a0=soft(tSortA,vUv,.2),a1=soft(tSortA,vUv,1.2),a2=soft(tSortA,vUv,2.2),a3=soft(tSortA,vUv,3.2);
  vec4 b0=soft(tSortB,vUv,4.2),b1=soft(tSortB,vUv,5.2),b2=soft(tSortB,vUv,6.2),b3=soft(tSortB,vUv,7.2);
  // (what lies between two levels is shared between them, and the two shares are one darkness: they are added, not laid one
  // over the other, or a pale line would run round every body where one level gives over to the next)
  float dark=a0.r+a1.g+a2.b+a3.a+b0.r+b1.g+b2.b+b3.a;
  // (a soft edge lets in the light of what is behind it; where that is the runner itself, the chest behind the chin, there is none to let in)
  if(runner){
   float own1=clamp(max(near.a>0.0?levelOf(near.a,uSpread.x):-9.0,focusLevel(near.a)),0.0,7.0);
   dark=max(dark,dot(soft(tSortA,vUv,own1),vec4(1.0))+dot(soft(tSortB,vUv,own1),vec4(1.0)));
  }
  float through=1.0-(dark<.85?dark:.85+.15*(1.0-exp(-(dark-.85)/.15)));
  vec3 col=back*mix(.012,1.0,clamp(through,0.0,1.0));
  // ── what touches it and what is before it ──
  // (a mote alone in the air is no figure: on the white it would be a speck of dirt. What has nothing dark about it goes)
  // (a bead that goes shows the ground behind it, as dark as it is all round: the wall's own white in its place was a pale disc on the grass)
  if(uWood>0.0&&near.a<500.0&&!runner&&!ground){
   vec4 e=plainAt(rayAt(vUv,texture2D(tDepth,vUv).r));
   if(e.y>0.0)col=mix(mix(wall*e.y*uFigure*uFigure,back,e.z*uTaken),col,smoothstep(-3.0,0.0,e.x)*uFigure);
  }
  if(near.a<=0.0){
   float alone=runner?0.0:uFigure*(1.0-smoothstep(.07,.20,dot(textureLod(tSortA,vUv,4.5).gba,vec3(1.0))));
   // (the bare ground has no edge for the wall to cut: it goes over into the mist)
   if(ground)alone=smoothstep(-3.0,0.0,near.a)*uFigure;
   // (of the runner itself: its own dark, and past its edge, by as much as the lens softens it, what is behind it)
   col=runner?mix(near.rgb,back,clamp(through,0.0,1.0)):mix(near.rgb,col,alone);
  }
  else if(near.a<500.0&&!ground){
   // within a finger of the wall nothing is spread yet: the thing itself, through the mist's first veil
   float sharp=clamp(-max(levelOf(near.a,runner?uSpread.x:uSpread.y),runner?focusLevel(near.a):-9.0),0.0,1.0);
   col=mix(col,mix(back,near.rgb,runner?min(runnerDark(near.a),1.0):darkOf(near.a)),sharp);
  }
  // (its shade closes over the lens from the body itself outward: by how much of it there is round each point, seen ever so softly)
  float outward=1.0;
  if(uBlack>0.0){float body=dot(soft(tSortA,vUv,6.4),vec4(1.0))+dot(soft(tSortB,vUv,6.4),vec4(1.0));outward=clamp(1.0-body,0.0,1.0)*.8+.2*min(length(vUv-.5)*1.4142,1.0);}
  gl_FragColor=vec4(col*pow(1.0-smoothstep(0.0,1.0,(uBlack*2.5-outward)/1.5),2.2),1.0);
 }
`,P={rise:[0,1.25],meadow:[1.75,2.7],gone:[2.35,3.3],lens:[.2,2.5],runner:[4.46,4.85],meet:[5.15,5.76],over:5.8},ue=mt,Dt=y=>(P.over-y)*ue*Ae,j=3.6,oe=1.5,Ce=1.08,qt=.25,Ut=y=>13.3-9*(y-1.5)+30*Math.exp(-2.2*(y-.5)),Et=(y,e,t)=>{const a=Math.max(0,t-Math.abs(y-e))/t;return Math.max(y,e)+a*a*t*.25},Ct=P.over-(j-.22)/(ue*Ae),Le=new V(0,1,0),Lt=new V(1,1,1),Pt=y=>Math.min(Math.max(y,0),1),xe=.031,Nt=.0065;class Bt{id="veil";horse=null;camera=new Fe(46,1,.02,80);lens=new Fe(46,1,.1,120);world=new ye;flat=new ye;ortho=new Oe(-1,1,1,-1,0,1);quad=new fe(new _e(2,2));noise=st();light=new be(1.06,1.06,1.06);field=new rt(0,1.487,.9,.557);optics={uSpread:{value:new K(xe,xe)},uKnee:{value:.5},uExtinction:{value:.8},uAir:{value:.05},uHeight:{value:900},uLensAt:{value:j}};wood={tDepth:{value:null},tNoise:{value:this.noise},uToStage:{value:new I},uLens:{value:new V},uWood:{value:0},uMeadow:{value:0},uAhead:{value:0},uTime:{value:0},uFigure:{value:0}};horseMaterial=new te({vertexShader:ge,fragmentShader:Ee,side:pe,blending:ie,uniforms:{tNoise:{value:this.noise},uTime:this.wood.uTime,uEye:{value:new V},tColour:{value:null},tNormal:{value:null},tRough:{value:null},uNormalScale:{value:new K(1,1)},uMaps:{value:1}}});eyeMaterial=new te({vertexShader:ge,fragmentShader:Ee,side:pe,blending:ie,uniforms:{tNoise:{value:this.noise},uTime:this.wood.uTime,uEye:this.horseMaterial.uniforms.uEye,tColour:{value:null},uMaps:{value:0}}});hairMaterial=new te({vertexShader:ge,fragmentShader:Ft,side:pe,blending:ie,uniforms:{tNoise:{value:this.noise},uTime:this.wood.uTime,uEye:this.horseMaterial.uniforms.uEye,tMap:{value:null}}});sortMaterial=new te({glslVersion:lt,vertexShader:Ue,fragmentShader:zt,depthTest:!1,depthWrite:!1,blending:ie,uniforms:{...this.optics,...this.wood,tHorse:{value:null},uTexel:{value:new K},uRunner:{value:0}}});words=new kt;rest=new I;wallMaterial=new te({vertexShader:Ue,fragmentShader:Rt,depthTest:!1,depthWrite:!1,blending:ie,uniforms:{...this.optics,...this.wood,tHorse:{value:null},tGlade:{value:null},tFilm:{value:null},tSortA:{value:null},tSortB:{value:null},uHalfTexel:{value:new K},uBlack:{value:0},uRise:{value:0},uTaken:{value:0},uFilm:{value:0},uFilmLevel:{value:0},uAspect:{value:1},uDawn:{value:new K(.5,.5)},uLight:{value:this.light},uField:{value:this.field}}});seen=null;black=0;open=!1;shown=!1;clear=new be;toStage=new I;heading=new V;at=new V;aim=new V;turnTo=new nt;tip=-1;nose=new V(0,oe,0);ahead=0;constructor(){this.quad.frustumCulled=!1,this.flat.add(this.quad)}get overlay(){return this.words.mesh}get depth(){return this.shown?this.seen?.depthTexture??null:null}async load(e){this.horse=await xt(this.horseMaterial,this.eyeMaterial,this.hairMaterial),this.world.add(this.horse.mesh),await this.findNose(this.horse),await this.words.load(e),await this.warm(e)}async findNose(e){this.ahead=e.reach;const t=e.body;if(!t)return;e.mesh.position.set(0,0,0),e.pose(this.phase(j)),e.mesh.updateMatrixWorld(!0);const a=this.at,v=t.geometry.getAttribute("position").count,r=new Map;let b=-1/0;for(let s=0;s<v;s++){s%800===0&&await me(),t.getVertexPosition(s,a).applyMatrix4(t.matrixWorld),a.y>e.height*.5&&a.z>b&&(b=a.z,this.tip=s);const i=Math.round(a.x/.05)*1e3+Math.round(a.y/.05),w=r.get(i);(!w||a.z>w[2])&&r.set(i,[a.x,a.y,a.z])}this.words.body={points:[...r.values()].map(([s,i,w])=>[s,i,b-w]).filter(s=>s[2]<1.25),speed:ue*Ae,fall:4.905*ue*ue,over:P.over,height:oe,down:Math.atan((oe-Ce)/j)}}phase(e){return(j-e-je)/Se}findTip(e){e.mesh.position.set(0,0,0),e.mesh.updateMatrixWorld(!0),this.tip>=0?e.body.getVertexPosition(this.tip,this.nose).applyMatrix4(e.body.matrixWorld):this.nose.set(0,oe,e.reach)}async warm(e){const t=async()=>{await ft(),await me()},a=[this.sortMaterial,this.wallMaterial];for(const h of a)this.quad.material=h,await Me(e,this.flat,this.ortho);await Me(e,this.world,this.camera);const{near:v,sorted:r,glade:b,film:s}=this.sheets(64,36),i=this.wallMaterial.uniforms,w=new Ge(64,36,{type:He,depthBuffer:!1}),u=e.getRenderTarget();this.sortMaterial.uniforms.tHorse.value=i.tHorse.value=v.texture,this.wood.tDepth.value=b.depthTexture,this.wood.uWood.value=1,i.tGlade.value=b.texture,i.tFilm.value=s.texture,i.tSortA.value=r.textures[0],i.tSortB.value=r.textures[1];for(const h of[v,b,s])e.setRenderTarget(h),e.clear();for(const[h,A]of[[this.sortMaterial,r],[this.wallMaterial,w]])await t(),this.quad.material=h,e.setRenderTarget(A),e.render(this.flat,this.ortho),e.setRenderTarget(u);ht(w)}sheets(e,t){const a=Math.max(2,Math.floor(e/2)),v=Math.max(2,Math.floor(t/2));return{near:ae("veil near",e,t,{nearest:!0,depth:!0}),sorted:ae("veil sorted",a,v,{count:2,mips:!0}),...this.gladeSheets(e,t)}}gladeSheets(e,t){return{glade:ae("veil glade",e,t,{nearest:!0,depth:"read"}),film:ae("veil film",Math.floor(e/2),Math.floor(t/2),{mips:!0})}}render(e,t){const{gl:a,p:v}=e,r=this.horse;if(!r)return;const b=ae("veil near",e.width,e.height,{nearest:!0,depth:!0}),s=ae("veil sorted",Math.max(2,Math.floor(e.width/2)),Math.max(2,Math.floor(e.height/2)),{count:2,mips:!0}),i=ut(v),w=e.reduced?Math.max(Ct,i):i,u=Dt(w),h=Ut(i),A=Et(h,j,2),k=$(P.runner[0],P.runner[1],i);let c=-1;k>0&&(r.pose(this.phase(u)),this.findTip(r),r.mesh.position.set(0,0,A-u-this.ahead),r.mesh.updateMatrixWorld(!0),c=this.nose.z-u-this.ahead),r.mesh.visible=k>0;const p=e.glade?.camera??this.lens,E=e.glade?dt().centre.y:0;e.glade||(this.lens.position.set(0,2.25,0),this.lens.quaternion.identity(),this.lens.aspect=e.aspect,this.lens.updateProjectionMatrix());const l=Math.atan(Math.tan(p.fov*Math.PI/360)*e.aspect),M=Math.min(qt,l*.45),n=this.heading.set(0,0,-1).applyQuaternion(p.quaternion).setY(0).normalize().applyAxisAngle(Le,M),f=$(P.lens[0],P.lens[1],i),g=this.at.copy(p.position).addScaledVector(n,.8);g.y=E+oe;const m=this.lens;e.glade&&(m.fov=p.fov,m.near=p.near,m.far=p.far,m.aspect=p.aspect,m.position.copy(p.position),m.quaternion.copy(p.quaternion),m.updateProjectionMatrix()),this.camera.position.copy(g),this.camera.up.copy(Le),this.camera.matrixAutoUpdate=!0,this.camera.lookAt(this.aim.copy(g).addScaledVector(n,j).setY(E+Ce)),this.turnTo.copy(this.camera.quaternion),this.rest.compose(g,this.turnTo,Lt),m.position.lerp(g,f);const C=k>0?$(P.meet[0],P.meet[1],w):0;m.position.addScaledVector(this.aim.set(-n.z,0,n.x),this.nose.x*C).y+=(this.nose.y-oe)*C,m.quaternion.slerp(this.turnTo,f),m.updateMatrixWorld(!0),this.toStage.makeRotationY(Math.PI-Math.atan2(n.x,n.z)).multiply(new I().makeTranslation(-g.x,-E,-g.z)),this.toStage.premultiply(new I().makeTranslation(0,0,A));const S=this.camera;S.fov=m.fov,S.aspect=e.aspect,S.updateProjectionMatrix(),S.matrixAutoUpdate=!1,S.matrix.multiplyMatrices(this.toStage,m.matrixWorld),S.matrix.decompose(S.position,S.quaternion,S.scale),S.updateMatrixWorld(!0),this.horseMaterial.uniforms.uEye.value.copy(S.position);const U=a.getRenderTarget(),q=a.getClearColor(this.clear).clone(),B=a.getClearAlpha(),D=a.autoClear;a.autoClear=!0;const G=1-$(P.gone[0],P.gone[1],i),N=this.shown=!!e.glade?.group&&v<ct.fog[1]&&G>0;this.open=i>P.meadow[1]-.3;const x=this.wood,z=this.wallMaterial.uniforms;if(e.glade?.group){const{scene:_,group:o,film:d}=e.glade;if(N){const{glade:T,film:R}=this.gladeSheets(e.width,e.height);this.seen=T,o.visible=!0,a.setRenderTarget(T),a.render(_,m),d?.visible&&(a.setRenderTarget(R),a.setClearColor(0,1),a.render(d,m)),z.tGlade.value=T.texture,z.tFilm.value=R.texture,x.tDepth.value=T.depthTexture,z.uFilm.value=d?.visible?Math.exp(-Math.max(0,24-h)*.07):0}o.visible=!1}N||(this.seen=null,z.tGlade.value=z.tFilm.value=x.tDepth.value=null),z.uTaken.value=$(.05,1.05,i),z.uFilmLevel.value=6.2*$(.1,1.7,i)+Math.log2(e.height/900),x.uToStage.value.multiplyMatrices(this.toStage,m.matrixWorld).multiply(m.projectionMatrixInverse),x.uLens.value.copy(S.position),x.uWood.value=N?G:0,x.uMeadow.value=1-$(P.meadow[0],P.meadow[1],i),x.uAhead.value=h-A,x.uTime.value=e.time,x.uFigure.value=$(.1,1.15,i),a.setRenderTarget(b),a.setClearColor(0,1e3),a.render(this.world,S),this.optics.uHeight.value=e.height,this.optics.uLensAt.value=S.position.z,this.optics.uSpread.value.set(Nt*Math.sqrt(j/Math.max(A,j)),xe*Math.sqrt(j/Math.max(h,j)));const H=this.sortMaterial.uniforms;H.tHorse.value=b.texture,H.uTexel.value.set(1/b.width,1/b.height),H.uRunner.value=k,this.quad.material=this.sortMaterial,a.setClearColor(0,0),a.setRenderTarget(s),a.render(this.flat,this.ortho),z.tHorse.value=b.texture,z.tSortA.value=s.textures[0],z.tSortB.value=s.textures[1],z.uHalfTexel.value.set(1/s.width,1/s.height),z.uRise.value=Math.min(1,Math.max(0,(i-P.rise[0])/(P.rise[1]-P.rise[0]))),z.uAspect.value=e.aspect;const O=this.aim.set(0,m.position.y,0).addScaledVector(n,60).add(this.at.set(m.position.x,0,m.position.z)).project(m);z.uDawn.value.set(O.x*.5+.5,O.y*.5+.5),z.uBlack.value=this.black=Pt((c+.8)/.74),this.quad.material=this.wallMaterial,a.setRenderTarget(t),a.render(this.flat,this.ortho),a.setRenderTarget(U),a.setClearColor(q,B),a.autoClear=D,this.words.render(e,i,m,this.rest,{near:b,seen:k,black:this.black,toStage:this.toStage})}look(){return{bloom:.1,threshold:.97,radius:.45,grade:.2,vignette:0,light:this.open&&this.black<.5}}pictures(){return vt(this.world,this.sortMaterial,this.wallMaterial)}dispose(){this.horse?.dispose(),this.words.dispose(),this.quad.geometry.dispose(),this.noise.dispose(),this.horseMaterial.dispose(),this.eyeMaterial.dispose(),this.hairMaterial.dispose(),this.sortMaterial.dispose(),this.wallMaterial.dispose()}}export{Bt as VeilAct};
