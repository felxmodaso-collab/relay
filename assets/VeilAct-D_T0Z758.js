import{D as Fe,R as Ge,F as He,N as Y,B as Oe,I as ve,V as $,M as me,a as Ie,G as Ze,S as et,b as V,c as pe,A as tt,d as _,e as ae,O as at,f as ot,g as it,C as st,h as ie,W as se,H as re,P as rt,i as be,j as _e,k as je,l as Me,m as Te,n as ze,o as lt,p as nt,q as we,r as ht,Q as ut,s as Re,L as De,t as qe,u as dt,U as ct,v as vt,w as ft,x as mt,y as K,z as pt,E as wt}from"./index-DpK6pIKs.js";const Ue=[{count:1150,width:.0042,root:.006,tip:.014},{count:70,width:.0032,root:.006,tip:.022},{count:1e3,width:.005,root:.011,tip:.04}],ne=14,gt=`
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
`,xt=y=>()=>{y=y+1831565813|0;let e=Math.imul(y^y>>>15,1|y);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};class yt{constructor(e,t){this.g=e,this.beads=new Float32Array(e.guides*e.points*4),this.texture=new Fe(this.beads,e.points,e.guides,Ge,He),this.texture.minFilter=this.texture.magFilter=Y;const a=new Float32Array((ne+1)*6),d=[];for(let v=0;v<=ne;v++)if(a.set([-.5,v/ne,0,.5,v/ne,0],v*6),v<ne){const p=v*2;d.push(p,p+1,p+2,p+2,p+1,p+3)}this.geometry.setAttribute("position",new Oe(a,3)),this.geometry.setIndex(d);const n=Ue.reduce((v,p)=>v+p.count,0),b=new Float32Array(n*4),i=new Float32Array(n*3),s=new Float32Array(n*4),w=new Float32Array(n*4),h=xt(1878),u=()=>h()+h()+h()-1.5,x=v=>[0,1,2].map(p=>e.data[v*e.points*3+p]/65535*(e.max[p]-e.min[p]));let F=0;Ue.forEach((v,p)=>{const L=e.kind.map((M,l)=>M===p?l:-1).filter(M=>M>=0),r=L.map(M=>{const l=x(M);return L.map(f=>{const g=x(f);return{j:f,d:Math.hypot(l[0]-g[0],l[1]-g[1],l[2]-g[2])}}).sort((f,g)=>f.d-g.d).slice(0,4).map(f=>f.j)});for(let M=0;M<v.count;M++,F++){const l=r[Math.floor((M+h())/v.count*L.length)%L.length],f=l[1+Math.floor(h()*2)],g=l[3]??f,m=.45+.5*h(),E=(1-m)*(.4+.6*h());b.set([l[0],f,g,.72+.28*Math.sqrt(h())],F*4),i.set([m,E,1-m-E],F*3),s.set([u()*v.root,u()*v.root,u()*v.root,v.width*(.55+.9*h())],F*4),w.set([u()*v.tip,u()*v.tip,u()*v.tip,h()*6.283],F*4)}}),this.geometry.setAttribute("aGuide",new ve(b,4)),this.geometry.setAttribute("aShare",new ve(i,3)),this.geometry.setAttribute("aRoot",new ve(s,4)),this.geometry.setAttribute("aTip",new ve(w,4)),this.geometry.instanceCount=n,t.vertexShader=gt,t.uniforms.tGuides={value:this.texture},t.uniforms.uGuides={value:new $(e.points,e.guides)},t.uniforms.uFrame??={value:1080},t.needsUpdate=!0,this.mesh=new me(this.geometry,t),this.mesh.frustumCulled=!1,this.mesh.name="Hair"}mesh;beads;texture;geometry=new Ie;pose(e){const{data:t,poses:a,guides:d,points:n,every:b,min:i,max:s}=this.g,w=Math.min(Math.max(e/b,0),a-1),h=Math.min(Math.floor(w),a-2),u=w-h,x=d*n*3,F=[Math.max(h-1,0),h,h+1,Math.min(h+2,a-1)].map(l=>l*x),v=.5*u*(-1+u*(2-u)),p=.5*(2+u*u*(-5+3*u)),L=.5*u*(1+u*(4-3*u)),r=.5*u*u*(u-1),M=[0,1,2].map(l=>(s[l]-i[l])/65535);for(let l=0,f=0;f<this.beads.length;l+=3,f+=4)for(let g=0;g<3;g++)this.beads[f+g]=i[g]+M[g]*(t[F[0]+l+g]*v+t[F[1]+l+g]*p+t[F[2]+l+g]*L+t[F[3]+l+g]*r);this.texture.needsUpdate=!0}dispose(){this.geometry.dispose(),this.texture.dispose()}}const Ve=.47,Se=5.91,Ae=Se/Ve,$e=-6.5,ge=[-2.5,1.9],Le=48;async function bt(y,e,t,a="/relay/models/stage/horse.glb"){const d=await new Ze().loadAsync(a),n=d.scene,b=d.parser.json.scenes[0].extras;let i=null;n.traverse(l=>{const f=l;f.isSkinnedMesh&&(f.material.dispose(),f.material=y,f.frustumCulled=!1,i=f)});const s=y.uniforms;s?.uMaps&&(s.uMaps.value=0),i&&(i.boundingSphere=new et(new V(0,b.run.height*.5,0),b.run.height)),await pe();const{view:w,...h}=b.hair,u=await d.parser.getDependency("bufferView",w),x=new yt({...h,data:new Uint16Array(u,0,h.poses*h.guides*h.points*3)},t);n.add(x.mesh);const F=new Fe(new Uint8Array([255,255,255,255]),1,1);F.needsUpdate=!0,t.uniforms.tMap&&(t.uniforms.tMap.value=F);const v=d.animations[0],p=new tt(n);p.clipAction(v).play();const L=l=>{const f=(Math.min(Math.max(l,ge[0]),ge[1])-ge[0])*Le;p.setTime(Math.min(f/Le*Ve,v.duration-1e-4)),x.pose(f)},{reach:r,height:M}=b.run;return{mesh:n,body:i,hair:x.mesh,reach:r,height:M,pose:L,run(l){L((l-$e)/Se),n.position.z=l-r},dispose(){p.stopAllAction(),i?.geometry.dispose(),i?.skeleton.dispose(),x.dispose(),F.dispose()}}}const Ee="/relay/textures/stage/veil-beads.bin",Ye={rise:1.62,way:.58},fe=.115,Mt=.92,Q=4,J=160,te=J*J,he=3600,Ce={wide:{cap:.158,fits:.835,foot:.296,step:1.33,lines:[[0,1],[2,3]]},tall:{cap:.085,fits:.8,foot:.165,step:1.3,lines:[[0],[1],[2],[3]]}},Tt=.7,k=y=>{const e=Math.sin(y*127.1+311.7)*43758.5453;return e-Math.floor(e)},ue=(y,e)=>.55*Math.sin(y*5.1+1.3+1.7*Math.sin(e*6.3+.4))+.45*Math.sin(y*11.7-e*13.1+2.6),Ke=`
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
   float e=clamp((uT-own.x)/${Ye.way.toFixed(2)},0.0,1.0),u=mix(e*e*(3.0-2.0*e),1.0-pow(1.0-e,2.6),.5),alive=1.0;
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
    vec3 mid=vec3(piece.xy,-${Q.toFixed(1)}),o=q-mid;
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
`,Ft=`
 ${Ke}
 uniform sampler2D tPush;uniform float uFull,uAspect;uniform mat4 uToStage;
 varying vec2 vAt,vUv;varying float vR,vAlpha,vSoft,vBehind;
 void main(){
  ivec2 i=ivec2(gl_InstanceID%${J},gl_InstanceID/${J});vec3 p;float r;place(i,p,r);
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
`,St=`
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
`,At=`
 ${Ke}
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
`;function kt(y){for(const e of y?.children??[]){const t=e.material?.uniforms;if(t?.uGlade)return t.uGlade.value.image.data}return null}const de=()=>{const y=new Fe(new Float32Array(te*4),J,J,Ge,He);return y.minFilter=y.magFilter=Y,y};class zt{mesh;files=[];from=de();to=de();own=de();piece=de();blow=de();tables=[this.from,this.to,this.own,this.piece,this.blow];body={points:[[0,1.3,0]],speed:7.5,fall:1.77,over:5.8,height:1.5,down:.116};shared={tFrom:{value:this.from},tTo:{value:this.to},tOwn:{value:this.own},tPiece:{value:this.piece},tBlow:{value:this.blow},uSpeed:{value:5.8},uFall:{value:1},uEnd:{value:new _},uEndBack:{value:new _},uView:{value:new _},uProjection:{value:new _},uT:{value:0},uTime:{value:0},uStill:{value:0},uTall:{value:1},uAspect:{value:1},tPush:{value:null}};material=new ae({vertexShader:Ft,fragmentShader:St,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,blending:st,blendEquation:it,blendSrc:ot,blendDst:at,uniforms:{...this.shared,uFull:{value:900},tHorse:{value:null},uTexel:{value:new $},uRunner:{value:0},uBlack:{value:0},uToStage:{value:new _}}});step=new ae({vertexShader:"void main(){gl_Position=vec4(position.xy*2.0,0.0,1.0);}",fragmentShader:At,depthTest:!1,depthWrite:!1,blending:ie,uniforms:{...this.shared,tFlow:{value:null},tDye:{value:null},uDt:{value:1/60}}});pushes=[0,1].map(()=>new se(J,J,{type:re,minFilter:Y,magFilter:Y,depthBuffer:!1,stencilBuffer:!1}));fluid=new rt;scene=new be;flat=new _e(-1,1,1,-1,0,1);quad=new me(new je(1,1),this.step);shape="";homes=null;clean=!1;calm=0;work=null;made=null;last=new $(-1,-1);was=new Me;constructor(){const e=new Ie;e.setAttribute("position",new Oe(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]),e.instanceCount=te,this.mesh=new me(e,this.material),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.raycast=()=>{},this.quad.frustumCulled=!1,this.scene.add(this.quad),this.shared.tPush.value=this.pushes[0].texture}async load(e){const t=await fetch(Ee);if(!t.ok)throw new Error(`veil: ${Ee} ${t.status}`);const a=new Int16Array(await t.arrayBuffer()),d=5+a[0]*4;this.files=[a.subarray(0,d),a.subarray(d)];for(const n of this.build(1.7,46,null,new _))await pe();for(const n of this.tables)e.initTexture(n);await Promise.all([Te(e,this.scene,this.flat),this.fluid.compile(e)])}*build(e,t,a,d){const n=this.files[e<.95?1:0],b=n[0],i=e<.95?Ce.tall:Ce.wide,s=2*Math.tan(t*Math.PI/360)*Q,w=s*e,h=this.from.image.data,u=this.to.image.data,x=this.own.image.data,F=o=>n[1+o]/4096,v=o=>Math.max(0,...i.lines.map(c=>o<c.length?F(c[o]):0)),p=v(0)+Tt,L=v(1)>0?p+v(1):v(0),r=Math.min(i.cap*s,w*i.fits/L),M=[],l=[],f=[],g=L*r/2;i.lines.forEach((o,c)=>{o.forEach((A,U)=>{M[A]=-g+U*p*r,l[A]=(.5-i.foot)*s-c*i.step*r,f[A]=c})});const m=i.lines.length,E=Math.min(...l),S=w/2,q=64,R=Array.from({length:q},()=>[]),W=[],z=d.elements,G=a?a.length/4:3e4,P=(o,c)=>{if(a)return c[0]=a[o*4],c[1]=a[o*4+1],c[2]=a[o*4+2],a[o*4+3];const A=-3.5-9*k(o*3.1),U=(k(o*5.3)*2-1)*-A*.45*e;return c[0]=U,c[1]=-1.5+.55*k(o*7.7)**2,c[2]=A,1},T=[0,0,0],D=e<.95?3:1.7;for(let o=0;o<G;o++){o&4095||(yield);const c=P(o,T);if(c>=4)continue;const A=z[2]*T[0]+z[6]*T[1]+z[10]*T[2]+z[14];if(A>-3||A<-13)continue;const U=(z[0]*T[0]+z[4]*T[1]+z[8]*T[2]+z[12])*Q/-A;if(Math.abs(U)>S*1.08)continue;const C=(z[1]*T[0]+z[5]*T[1]+z[9]*T[2]+z[13])*Q/-A;if(C>E+r*.6||C<-s*.56)continue;R[Math.min(q-1,Math.max(0,Math.floor((U/S*.5+.5)*q)))].push(o);const N=(E-C)/s;if(c<3&&N<.4&&A<(N<.01?-6.4:-4.6)){const X=ue(U/s*1.15+4,.3),Z=.5+.5*Math.sin(T[0]*2.9+Math.sin(T[2]*2.3)*1.7),le=N<0?Math.exp(N/(.009+.012*Math.max(0,X))):Math.exp(-N/.08);k(o*1.7)<le*D*(.42+.58*Math.max(0,X))*(.25+.75*Z*Z)&&W.push(o)}}const H=(o,c)=>{let A=Math.floor(((o/S+(k(c*3.7)-.5)*.2+(k(c*9.1)-.5)*.16)*.5+.5)*q);for(let U=0;U<q;U++){const C=R[Math.min(q-1,Math.max(0,A+(U&1?-1:1)*Math.ceil(U/2)))];if(C.length)return C[Math.floor(k(c*2.3)*C.length)]}return-1},O=(o,c,A,U,C,N,X,Z)=>{const le=(k(o*6.1)-.5)*.16,ee=1+le/Q,ke=k(o*4.9);c>=0?P(c,T):T.fill(0),h[o*4]=T[0],h[o*4+1]=T[1],h[o*4+2]=T[2],h[o*4+3]=.0085+.02*ke*ke,u[o*4]=A*ee,u[o*4+1]=U*ee,u[o*4+2]=-Q*ee,u[o*4+3]=C*ee,x[o*4]=N,x[o*4+1]=k(o*1.3+.7),x[o*4+2]=X,x[o*4+3]=Z},I=Math.min(b,te-he);for(let o=0;o<I;o++){o&511||(yield);const c=5+o*4,A=n[c],U=n[c+2]/4096;let C=M[A]+n[c+1]/4096*r,N=l[A]+U*r,X=n[c+3]/65536*r*1.22;const Z=ue(C/s,N/s)+.35*C/S+.55*Math.max(0,.35-U);if(k(o*8.3)<.28*Math.max(0,Z-.35)){const ee=-Math.log(1-k(o*5.9)*.98)*(.05+.1*Math.max(0,Z))*r*1.6*Math.max(.12,Math.min(1,(U-.04)/.22));C+=ee*(.9+.4*ue(N/s*3,C/s)),N+=ee*(-.12+.45*ue(C/s*2.3,N/s*2)),X*=.8}const le=Ye.rise+.17*f[A]/Math.max(1,m-1)+.31*Math.max(0,Math.min(1.05,U))+.1*Math.abs(C)/S+.1*k(o*7.9);O(o,H(C,o),C,N,X,le,l[A]-.1*r,0)}for(let o=I;o<I+he;o++){o&511||(yield);const c=Math.floor(k(o*3.3)*I),A=(.12+.55*k(o*2.9)**2)*r*(1+.6*Math.max(-.6,ue(u[c*4]/s,u[c*4+1]/s)));O(o,H(u[c*4],o),u[c*4],u[c*4+1],r*(.0042+.0066*k(o*6.7)**2),x[c*4]+.12,A,1)}for(let o=I+he,c=0;o<te;o++,c++){o&1023||(yield);const A=W.length>te-I-he?W[Math.floor(k(o*11.3)*W.length)]:W[c]??-1;O(o,A,0,0,0,0,0,2),A<0&&(h[o*4+3]=0)}yield*this.strike(I+he,z);for(const o of this.tables)o.needsUpdate=!0;this.shared.uTall.value=s,this.shared.uSpeed.value=this.body.speed,this.shared.uFall.value=this.body.fall}*strike(e,t){const{points:a,speed:d,over:n,height:b,down:i}=this.body,s=this.to.image.data,w=this.from.image.data,h=this.piece.image.data,u=this.blow.image.data,x=Math.sin(i),F=Math.cos(i),v=a.reduce((r,M)=>M[2]<r[2]?M:r),p=new Map,L=(r,M,l)=>{const f=b+M*F-Q*x,g=Q*F+M*x;let m=1/0,E=0,S=0;for(const[P,T,D]of a){const H=r-P,O=f-T,I=D+Mt*Math.hypot(H,O);I<m&&(m=I,E=H,S=O)}const q=Math.hypot(E,S),R=Math.exp(-Math.max(0,q-.04)/.62),W=q>.06?E/q:r-v[0],z=q>.06?S/q:(f-v[1])*.8+.05,G=Math.hypot(W,z)||1;return[r,M,n-(g-m)/d+.035*(l-.5),R,W/G,z/G,l]};for(let r=0;r<e;r++){r&255||(yield);const M=s[r*4],l=s[r*4+1],f=Math.floor(M/fe),g=Math.floor(l/fe);let m=1/0,E=0,S=0,q=0;for(let G=-1;G<2;G++)for(let P=-1;P<2;P++){const T=(f+G+500)*1e3+g+P+500,D=(f+G+.12+.76*k(T*1.3))*fe,H=(g+P+.12+.76*k(T*2.9))*fe,O=(D-M)**2+(H-l)**2;O<m&&(m=O,E=T,S=D,q=H)}let R=p.get(E);R||p.set(E,R=L(S,q,k(E*.77)));const W=this.isGrain(r),z=W?1:k(r*12.7)<.16+.22*R[3]?.35+.65*k(r*3.9):0;h.set([R[0],R[1],R[2]+(z?.05*k(r*5.1):0),R[3]],r*4),u.set([R[4],R[5],R[6],z],r*4)}for(let r=e;r<te;r++){const M=w[r*4],l=w[r*4+1],f=w[r*4+2],g=t[0]*M+t[4]*l+t[8]*f+t[12],m=t[1]*M+t[5]*l+t[9]*f+t[13],S=-(t[2]*M+t[6]*l+t[10]*f+t[14])*F-m*x,q=Math.max(0,Math.min(1,(9.4-S)/1.6)),R=Math.exp(-(((g-v[0])/.42)**2))*q;h.set([0,0,R<.05?1e3:n-(S-.35-.5*k(r*2.1))/d,R],r*4),u.set([Math.sign(g-v[0])*(.3+.7*k(r*4.7)),0,k(r*1.9),0],r*4)}}isGrain(e){return this.own.image.data[e*4+3]===1}render(e,t,a,d,n){const{gl:b}=e,i=this.shared,s=t>1.38&&t<this.body.over&&!e.inside;if(i.uEnd.value.copy(d),i.uEndBack.value.copy(d).invert(),t>.05&&t<this.body.over&&!e.inside){const h=kt(e.glade?.group),u=e.aspect.toFixed(3);(u!==this.shape||h&&h!==this.homes)&&(this.shape=u,this.homes=h,this.work=this.build(e.aspect,a.fov,h,h?i.uEndBack.value.clone():new _),this.made=h?null:d.clone());const x=performance.now()+2.5;for(;this.work&&(s&&!e.rehearsal||performance.now()<x);)if(this.work.next().done){this.work=null,this.made&&this.local(this.made);for(const F of this.tables)b.initTexture(F)}}if(this.mesh.visible=s,!s){this.clean&&(this.clean=!1,this.fluid.reset());return}const w=this.material.uniforms;w.tHorse.value=n.near.texture,w.uTexel.value.set(1/n.near.width,1/n.near.height),w.uRunner.value=n.seen,w.uBlack.value=n.black,w.uToStage.value.copy(n.toStage),i.uView.value.copy(a.matrixWorldInverse),i.uProjection.value.copy(a.projectionMatrix),i.uT.value=t,i.uTime.value=e.reduced?0:e.time,i.uStill.value=e.reduced?1:0,i.uAspect.value=e.aspect,this.material.uniforms.uFull.value=e.full,this.hand(e)}local(e){const t=this.from.image.data,a=new V;for(let d=0;d<te;d++)a.fromArray(t,d*4).applyMatrix4(e).toArray(t,d*4);this.from.needsUpdate=!0}hand(e){const{gl:t,pointer:a}=e;if(e.reduced)return;const d=a.active&&(a.x!==this.last.x||a.y!==this.last.y);if(this.last.set(a.x,a.y),a.active?this.fluid.move(a.x,a.y,e.time):this.fluid.leave(),this.calm=d?0:this.calm+e.dt,this.clean&&this.calm>4)return;const n=t.getRenderTarget(),b=t.getClearColor(this.was).clone(),i=t.getClearAlpha(),s=t.autoClear;if(!this.clean){t.setClearColor(0,0);for(const h of this.pushes)t.setRenderTarget(h),t.clear(!0,!1,!1);this.clean=!0}this.fluid.update(t,e.dt,e.aspect,e.full*e.aspect,e.full);const w=this.step.uniforms;w.tFlow.value=this.fluid.texture,w.tDye.value=this.fluid.dyeTexture,w.uDt.value=Math.min(e.dt,.05),this.shared.tPush.value=this.pushes[0].texture,t.autoClear=!1,t.setRenderTarget(this.pushes[1]),t.render(this.scene,this.flat),this.pushes.reverse(),this.shared.tPush.value=this.pushes[0].texture,t.setRenderTarget(n),t.setClearColor(b,i),t.autoClear=s}dispose(){this.mesh.geometry.dispose(),this.material.dispose(),this.step.dispose(),this.quad.geometry.dispose(),this.pushes.forEach(e=>e.dispose()),this.fluid.dispose(),this.tables.forEach(e=>e.dispose())}}const Be="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}",xe=`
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
`,Qe=`
 uniform sampler2D tNoise;uniform float uTime;
 float behind(vec3 at){
  float roll=texture2D(tNoise,at.xy*.21+vec2(uTime*.031,-uTime*.047)).r*.6+texture2D(tNoise,at.xy*.55-vec2(uTime*.040,uTime*.026)).r*.4;
  return -at.z+(roll-.5)*.34*smoothstep(1.2,.0,abs(at.z));
 }
`,Pe=`
 uniform vec3 uEye;
 varying vec3 vWorld,vNormalW;varying vec2 vUv;
 ${Qe}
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
`,Rt=`
 uniform sampler2D tMap;
 varying vec3 vWorld,vNormalW;varying vec2 vUv;
 ${Qe}
 void main(){if(texture2D(tMap,vUv).a<.45)discard;gl_FragColor=vec4(vec3(.004),behind(vWorld));}
`,Je=`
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
`,Xe=`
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
`,Dt=`
 precision highp float;
 varying vec2 vUv;
 layout(location=0) out vec4 fine;layout(location=1) out vec4 broad;
 uniform sampler2D tHorse;uniform vec2 uTexel;uniform float uRunner,uFigure;
 ${Je}
 ${Xe}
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
`,qt=`
 varying vec2 vUv;
 uniform sampler2D tHorse,tGlade,tFilm,tSortA,tSortB;
 uniform vec2 uHalfTexel;
 uniform float uBlack,uRise,uFigure,uTaken,uFilm,uFilmLevel,uAspect;
 uniform vec2 uDawn;
 uniform vec3 uLight;uniform vec4 uField;
 ${Je}
 ${Xe}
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
`,B={rise:[0,1.25],meadow:[1.75,2.7],gone:[2.35,3.3],lens:[.2,2.5],runner:[4.46,4.85],meet:[5.15,5.76],over:5.8},ce=wt,Ut=y=>(B.over-y)*ce*Ae,j=3.6,oe=1.5,Ne=1.08,Lt=.25,Et=y=>13.3-9*(y-1.5)+30*Math.exp(-2.2*(y-.5)),Ct=(y,e,t)=>{const a=Math.max(0,t-Math.abs(y-e))/t;return Math.max(y,e)+a*a*t*.25},Bt=B.over-(j-.22)/(ce*Ae),We=new V(0,1,0),Pt=new V(1,1,1),Nt=y=>Math.min(Math.max(y,0),1),ye=.031,Wt=.0065;class Ht{id="veil";horse=null;camera=new ze(46,1,.02,80);lens=new ze(46,1,.1,120);world=new be;flat=new be;ortho=new _e(-1,1,1,-1,0,1);quad=new me(new je(2,2));noise=lt();light=new Me(1.06,1.06,1.06);field=new nt(0,1.487,.9,.557);optics={uSpread:{value:new $(ye,ye)},uKnee:{value:.5},uExtinction:{value:.8},uAir:{value:.05},uHeight:{value:900},uLensAt:{value:j}};wood={tDepth:{value:null},tNoise:{value:this.noise},uToStage:{value:new _},uLens:{value:new V},uWood:{value:0},uMeadow:{value:0},uAhead:{value:0},uTime:{value:0},uFigure:{value:0}};horseMaterial=new ae({vertexShader:xe,fragmentShader:Pe,side:we,blending:ie,uniforms:{tNoise:{value:this.noise},uTime:this.wood.uTime,uEye:{value:new V},tColour:{value:null},tNormal:{value:null},tRough:{value:null},uNormalScale:{value:new $(1,1)},uMaps:{value:1}}});eyeMaterial=new ae({vertexShader:xe,fragmentShader:Pe,side:we,blending:ie,uniforms:{tNoise:{value:this.noise},uTime:this.wood.uTime,uEye:this.horseMaterial.uniforms.uEye,tColour:{value:null},uMaps:{value:0}}});hairMaterial=new ae({vertexShader:xe,fragmentShader:Rt,side:we,blending:ie,uniforms:{tNoise:{value:this.noise},uTime:this.wood.uTime,uEye:this.horseMaterial.uniforms.uEye,tMap:{value:null}}});sortMaterial=new ae({glslVersion:ht,vertexShader:Be,fragmentShader:Dt,depthTest:!1,depthWrite:!1,blending:ie,uniforms:{...this.optics,...this.wood,tHorse:{value:null},uTexel:{value:new $},uRunner:{value:0}}});words=new zt;rest=new _;wallMaterial=new ae({vertexShader:Be,fragmentShader:qt,depthTest:!1,depthWrite:!1,blending:ie,uniforms:{...this.optics,...this.wood,tHorse:{value:null},tGlade:{value:null},tFilm:{value:null},tSortA:{value:null},tSortB:{value:null},uHalfTexel:{value:new $},uBlack:{value:0},uRise:{value:0},uTaken:{value:0},uFilm:{value:0},uFilmLevel:{value:0},uAspect:{value:1},uDawn:{value:new $(.5,.5)},uLight:{value:this.light},uField:{value:this.field}}});near=null;sorted=null;glade=null;film=null;black=0;open=!1;shown=!1;clear=new Me;toStage=new _;heading=new V;at=new V;aim=new V;turnTo=new ut;tip=-1;nose=new V(0,oe,0);ahead=0;constructor(){this.quad.frustumCulled=!1,this.flat.add(this.quad)}get overlay(){return this.words.mesh}get depth(){return this.shown?this.glade?.depthTexture??null:null}async load(e){this.horse=await bt(this.horseMaterial,this.eyeMaterial,this.hairMaterial),this.world.add(this.horse.mesh),await this.findNose(this.horse),await this.words.load(e),await this.warm(e)}async findNose(e){this.ahead=e.reach;const t=e.body;if(!t)return;e.mesh.position.set(0,0,0),e.pose(this.phase(j)),e.mesh.updateMatrixWorld(!0);const a=this.at,d=t.geometry.getAttribute("position").count,n=new Map;let b=-1/0;for(let i=0;i<d;i++){i%800===0&&await pe(),t.getVertexPosition(i,a).applyMatrix4(t.matrixWorld),a.y>e.height*.5&&a.z>b&&(b=a.z,this.tip=i);const s=Math.round(a.x/.05)*1e3+Math.round(a.y/.05),w=n.get(s);(!w||a.z>w[2])&&n.set(s,[a.x,a.y,a.z])}this.words.body={points:[...n.values()].map(([i,s,w])=>[i,s,b-w]).filter(i=>i[2]<1.25),speed:ce*Ae,fall:4.905*ce*ce,over:B.over,height:oe,down:Math.atan((oe-Ne)/j)}}phase(e){return(j-e-$e)/Se}findTip(e){e.mesh.position.set(0,0,0),e.mesh.updateMatrixWorld(!0),this.tip>=0?e.body.getVertexPosition(this.tip,this.nose).applyMatrix4(e.body.matrixWorld):this.nose.set(0,oe,e.reach)}async warm(e){const t=async()=>{await pt(),await pe()},a=[this.sortMaterial,this.wallMaterial];for(const x of a)this.quad.material=x,await Te(e,this.flat,this.ortho);await Te(e,this.world,this.camera),this.targets(64,36),this.gladeTargets(64,36);const d=this.wallMaterial.uniforms,n=this.near,b=this.sorted,i=new se(64,36,{type:re,depthBuffer:!1}),s=e.getRenderTarget();this.sortMaterial.uniforms.tHorse.value=d.tHorse.value=n.texture,this.wood.tDepth.value=this.glade.depthTexture,this.wood.uWood.value=1,d.tGlade.value=this.glade.texture,d.tFilm.value=this.film.texture,d.tSortA.value=b.textures[0],d.tSortB.value=b.textures[1];for(const x of[n,this.glade,this.film])e.setRenderTarget(x),e.clear();for(const[x,F]of[[this.sortMaterial,b],[this.wallMaterial,i]])await t(),this.quad.material=x,e.setRenderTarget(F),e.render(this.flat,this.ortho),e.setRenderTarget(s);Re(i);const w=e.getDrawingBufferSize(new $),h=Math.max(2,Math.floor(w.x/2)*2),u=Math.max(2,Math.floor(w.y/2)*2);this.targets(h,u),this.gladeTargets(h,u);for(const x of[this.near,this.sorted,this.glade,this.film])await t(),e.initRenderTarget(x)}targets(e,t){if(this.near&&this.near.width===e&&this.near.height===t)return;this.release();const a=Math.max(2,Math.floor(e/2)),d=Math.max(2,Math.floor(t/2));this.near=new se(e,t,{type:re,minFilter:Y,magFilter:Y,depthBuffer:!0,stencilBuffer:!1}),this.sorted=new se(a,d,{count:2,type:re,minFilter:qe,magFilter:De,generateMipmaps:!0,depthBuffer:!1,stencilBuffer:!1})}gladeTargets(e,t){if(this.glade)return;const a=new dt(e,t,ct);a.minFilter=a.magFilter=Y,this.glade=new se(e,t,{type:re,minFilter:Y,magFilter:Y,depthBuffer:!0,stencilBuffer:!1,depthTexture:a}),this.film=new se(Math.floor(e/2),Math.floor(t/2),{type:re,minFilter:qe,magFilter:De,generateMipmaps:!0,depthBuffer:!1,stencilBuffer:!1})}release(){Re(this.near,this.sorted,this.glade,this.film,this.glade?.depthTexture),this.near=this.sorted=this.glade=this.film=null}render(e,t){const{gl:a,p:d}=e,n=this.horse;if(!n)return;this.targets(e.width,e.height);const b=this.near,i=this.sorted,s=vt(d),w=e.reduced?Math.max(Bt,s):s,h=Ut(w),u=Et(s),x=Ct(u,j,2),F=K(B.runner[0],B.runner[1],s);let v=-1;F>0&&(n.pose(this.phase(h)),this.findTip(n),n.mesh.position.set(0,0,x-h-this.ahead),n.mesh.updateMatrixWorld(!0),v=this.nose.z-h-this.ahead),n.mesh.visible=F>0;const p=e.glade?.camera??this.lens,L=e.glade?ft().centre.y:0;e.glade||(this.lens.position.set(0,2.25,0),this.lens.quaternion.identity(),this.lens.aspect=e.aspect,this.lens.updateProjectionMatrix());const r=Math.atan(Math.tan(p.fov*Math.PI/360)*e.aspect),M=Math.min(Lt,r*.45),l=this.heading.set(0,0,-1).applyQuaternion(p.quaternion).setY(0).normalize().applyAxisAngle(We,M),f=K(B.lens[0],B.lens[1],s),g=this.at.copy(p.position).addScaledVector(l,.8);g.y=L+oe;const m=this.lens;e.glade&&(m.fov=p.fov,m.near=p.near,m.far=p.far,m.aspect=p.aspect,m.position.copy(p.position),m.quaternion.copy(p.quaternion),m.updateProjectionMatrix()),this.camera.position.copy(g),this.camera.up.copy(We),this.camera.matrixAutoUpdate=!0,this.camera.lookAt(this.aim.copy(g).addScaledVector(l,j).setY(L+Ne)),this.turnTo.copy(this.camera.quaternion),this.rest.compose(g,this.turnTo,Pt),m.position.lerp(g,f);const E=F>0?K(B.meet[0],B.meet[1],w):0;m.position.addScaledVector(this.aim.set(-l.z,0,l.x),this.nose.x*E).y+=(this.nose.y-oe)*E,m.quaternion.slerp(this.turnTo,f),m.updateMatrixWorld(!0),this.toStage.makeRotationY(Math.PI-Math.atan2(l.x,l.z)).multiply(new _().makeTranslation(-g.x,-L,-g.z)),this.toStage.premultiply(new _().makeTranslation(0,0,x));const S=this.camera;S.fov=m.fov,S.aspect=e.aspect,S.updateProjectionMatrix(),S.matrixAutoUpdate=!1,S.matrix.multiplyMatrices(this.toStage,m.matrixWorld),S.matrix.decompose(S.position,S.quaternion,S.scale),S.updateMatrixWorld(!0),this.horseMaterial.uniforms.uEye.value.copy(S.position);const q=a.getRenderTarget(),R=a.getClearColor(this.clear).clone(),W=a.getClearAlpha(),z=a.autoClear;a.autoClear=!0;const G=1-K(B.gone[0],B.gone[1],s),P=this.shown=!!e.glade?.group&&d<mt.fog[1]&&G>0;this.open=s>B.meadow[1]-.3;const T=this.wood,D=this.wallMaterial.uniforms;if(e.glade?.group){const{scene:I,group:o,film:c}=e.glade;P&&(this.gladeTargets(e.width,e.height),o.visible=!0,a.setRenderTarget(this.glade),a.render(I,m),c?.visible&&(a.setRenderTarget(this.film),a.setClearColor(0,1),a.render(c,m)),D.uFilm.value=c?.visible?Math.exp(-Math.max(0,24-u)*.07):0),o.visible=!1}D.tGlade.value=P?this.glade.texture:null,D.tFilm.value=P?this.film.texture:null,D.uTaken.value=K(.05,1.05,s),D.uFilmLevel.value=6.2*K(.1,1.7,s)+Math.log2(e.height/900),T.tDepth.value=P?this.glade.depthTexture:null,T.uToStage.value.multiplyMatrices(this.toStage,m.matrixWorld).multiply(m.projectionMatrixInverse),T.uLens.value.copy(S.position),T.uWood.value=P?G:0,T.uMeadow.value=1-K(B.meadow[0],B.meadow[1],s),T.uAhead.value=u-x,T.uTime.value=e.time,T.uFigure.value=K(.1,1.15,s),a.setRenderTarget(b),a.setClearColor(0,1e3),a.render(this.world,S),this.optics.uHeight.value=e.height,this.optics.uLensAt.value=S.position.z,this.optics.uSpread.value.set(Wt*Math.sqrt(j/Math.max(x,j)),ye*Math.sqrt(j/Math.max(u,j)));const H=this.sortMaterial.uniforms;H.tHorse.value=b.texture,H.uTexel.value.set(1/b.width,1/b.height),H.uRunner.value=F,this.quad.material=this.sortMaterial,a.setClearColor(0,0),a.setRenderTarget(i),a.render(this.flat,this.ortho),D.tHorse.value=b.texture,D.tSortA.value=i.textures[0],D.tSortB.value=i.textures[1],D.uHalfTexel.value.set(1/i.width,1/i.height),D.uRise.value=Math.min(1,Math.max(0,(s-B.rise[0])/(B.rise[1]-B.rise[0]))),D.uAspect.value=e.aspect;const O=this.aim.set(0,m.position.y,0).addScaledVector(l,60).add(this.at.set(m.position.x,0,m.position.z)).project(m);D.uDawn.value.set(O.x*.5+.5,O.y*.5+.5),D.uBlack.value=this.black=Nt((v+.8)/.74),this.quad.material=this.wallMaterial,a.setRenderTarget(t),a.render(this.flat,this.ortho),a.setRenderTarget(q),a.setClearColor(R,W),a.autoClear=z,this.words.render(e,s,m,this.rest,{near:b,seen:F,black:this.black,toStage:this.toStage})}look(){return{bloom:.1,threshold:.97,radius:.45,grade:.2,vignette:0,light:this.open&&this.black<.5}}dispose(){this.horse?.dispose(),this.words.dispose(),this.quad.geometry.dispose(),this.noise.dispose(),this.horseMaterial.dispose(),this.eyeMaterial.dispose(),this.hairMaterial.dispose(),this.sortMaterial.dispose(),this.wallMaterial.dispose(),this.release()}}export{Ht as VeilAct};
