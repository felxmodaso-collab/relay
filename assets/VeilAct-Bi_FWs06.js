import{D as Ae,R as We,F as Ge,N as me,B as Be,I as ce,V as K,M as pe,a as Oe,G as Ze,S as et,b as V,c as we,A as tt,d as O,e as te,O as at,f as ot,g as st,C as it,h as oe,W as He,H as _e,P as rt,i as Me,j as Ie,k as je,l as Te,m as Se,s as lt,n as Re,o as nt,p as ht,q as ge,Q as ut,r as dt,t as ie,u as ct,v as vt,w as De,x as ve,y as ft,z as mt,E as pt,J as $,K as wt,L as gt,T as xt}from"./index-rRm7mjHq.js";const qe=[{count:1150,width:.0042,root:.006,tip:.014},{count:70,width:.0032,root:.006,tip:.022},{count:1e3,width:.005,root:.011,tip:.04}],re=14,yt=`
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
`,bt=y=>()=>{y=y+1831565813|0;let e=Math.imul(y^y>>>15,1|y);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};class Mt{constructor(e,t){this.g=e,this.beads=new Float32Array(e.guides*e.points*4),this.texture=new Ae(this.beads,e.points,e.guides,We,Ge),this.texture.minFilter=this.texture.magFilter=me;const a=new Float32Array((re+1)*6),r=[];for(let f=0;f<=re;f++)if(a.set([-.5,f/re,0,.5,f/re,0],f*6),f<re){const M=f*2;r.push(M,M+1,M+2,M+2,M+1,M+3)}this.geometry.setAttribute("position",new Be(a,3)),this.geometry.setIndex(r);const s=qe.reduce((f,M)=>f+M.count,0),u=new Float32Array(s*4),i=new Float32Array(s*3),n=new Float32Array(s*4),c=new Float32Array(s*4),g=bt(1878),v=()=>g()+g()+g()-1.5,S=f=>[0,1,2].map(M=>e.data[f*e.points*3+M]/65535*(e.max[M]-e.min[M]));let k=0;qe.forEach((f,M)=>{const F=e.kind.map((x,d)=>x===M?d:-1).filter(x=>x>=0),l=F.map(x=>{const d=S(x);return F.map(p=>{const h=S(p);return{j:p,d:Math.hypot(d[0]-h[0],d[1]-h[1],d[2]-h[2])}}).sort((p,h)=>p.d-h.d).slice(0,4).map(p=>p.j)});for(let x=0;x<f.count;x++,k++){const d=l[Math.floor((x+g())/f.count*F.length)%F.length],p=d[1+Math.floor(g()*2)],h=d[3]??p,U=.45+.5*g(),b=(1-U)*(.4+.6*g());u.set([d[0],p,h,.72+.28*Math.sqrt(g())],k*4),i.set([U,b,1-U-b],k*3),n.set([v()*f.root,v()*f.root,v()*f.root,f.width*(.55+.9*g())],k*4),c.set([v()*f.tip,v()*f.tip,v()*f.tip,g()*6.283],k*4)}}),this.geometry.setAttribute("aGuide",new ce(u,4)),this.geometry.setAttribute("aShare",new ce(i,3)),this.geometry.setAttribute("aRoot",new ce(n,4)),this.geometry.setAttribute("aTip",new ce(c,4)),this.geometry.instanceCount=s,t.vertexShader=yt,t.uniforms.tGuides={value:this.texture},t.uniforms.uGuides={value:new K(e.points,e.guides)},t.uniforms.uFrame??={value:1080},t.needsUpdate=!0,this.mesh=new pe(this.geometry,t),this.mesh.frustumCulled=!1,this.mesh.name="Hair"}mesh;beads;texture;geometry=new Oe;pose(e){const{data:t,poses:a,guides:r,points:s,every:u,min:i,max:n}=this.g,c=Math.min(Math.max(e/u,0),a-1),g=Math.min(Math.floor(c),a-2),v=c-g,S=r*s*3,k=[Math.max(g-1,0),g,g+1,Math.min(g+2,a-1)].map(d=>d*S),f=.5*v*(-1+v*(2-v)),M=.5*(2+v*v*(-5+3*v)),F=.5*v*(1+v*(4-3*v)),l=.5*v*v*(v-1),x=[0,1,2].map(d=>(n[d]-i[d])/65535);for(let d=0,p=0;p<this.beads.length;d+=3,p+=4)for(let h=0;h<3;h++)this.beads[p+h]=i[h]+x[h]*(t[k[0]+d+h]*f+t[k[1]+d+h]*M+t[k[2]+d+h]*F+t[k[3]+d+h]*l);this.texture.needsUpdate=!0}dispose(){this.geometry.dispose(),this.texture.dispose()}}const Ve=.47,ke=5.91,Fe=ke/Ve,$e=-6.5,xe=[-2.5,1.9],Ee=48;async function Tt(y,e,t,a="/relay/models/stage/horse.glb"){const r=await new Ze().loadAsync(a),s=r.scene,u=r.parser.json.scenes[0].extras;let i=null;s.traverse(d=>{const p=d;p.isSkinnedMesh&&(p.material.dispose(),p.material=y,p.frustumCulled=!1,i=p)});const n=y.uniforms;n?.uMaps&&(n.uMaps.value=0),i&&(i.boundingSphere=new et(new V(0,u.run.height*.5,0),u.run.height)),await we();const{view:c,...g}=u.hair,v=await r.parser.getDependency("bufferView",c),S=new Mt({...g,data:new Uint16Array(v,0,g.poses*g.guides*g.points*3)},t);s.add(S.mesh);const k=new Ae(new Uint8Array([255,255,255,255]),1,1);k.needsUpdate=!0,t.uniforms.tMap&&(t.uniforms.tMap.value=k);const f=r.animations[0],M=new tt(s);M.clipAction(f).play();const F=d=>{const p=(Math.min(Math.max(d,xe[0]),xe[1])-xe[0])*Ee;M.setTime(Math.min(p/Ee*Ve,f.duration-1e-4)),S.pose(p)},{reach:l,height:x}=u.run;return{mesh:s,body:i,hair:S.mesh,reach:l,height:x,pose:F,run(d){F((d-$e)/ke),s.position.z=d-l},dispose(){M.stopAllAction(),i?.geometry.dispose(),i?.skeleton.dispose(),S.dispose(),k.dispose()}}}const Ce="/relay/textures/stage/veil-beads.bin",Ye={rise:1.62,way:.58},fe=.115,St=.92,Y=4,Q=160,ee=Q*Q,le=3600,Ue={wide:{cap:.158,fits:.835,foot:.296,step:1.33,lines:[[0,1],[2,3]]},tall:{cap:.085,fits:.8,foot:.165,step:1.3,lines:[[0],[1],[2],[3]]}},At=.7,A=y=>{const e=Math.sin(y*127.1+311.7)*43758.5453;return e-Math.floor(e)},ne=(y,e)=>.55*Math.sin(y*5.1+1.3+1.7*Math.sin(e*6.3+.4))+.45*Math.sin(y*11.7-e*13.1+2.6),Ke=`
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
`,kt=`
 ${Ke}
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
`,Ft=`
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
`,zt=`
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
`;function Rt(y){for(const e of y?.children??[]){const t=e.material?.uniforms;if(t?.uGlade)return t.uGlade.value.image.data}return null}const he=()=>{const y=new Ae(new Float32Array(ee*4),Q,Q,We,Ge);return y.minFilter=y.magFilter=me,y};class Dt{mesh;files=[];from=he();to=he();own=he();piece=he();blow=he();tables=[this.from,this.to,this.own,this.piece,this.blow];body={points:[[0,1.3,0]],speed:7.5,fall:1.77,over:5.8,height:1.5,down:.116};shared={tFrom:{value:this.from},tTo:{value:this.to},tOwn:{value:this.own},tPiece:{value:this.piece},tBlow:{value:this.blow},uSpeed:{value:5.8},uFall:{value:1},uEnd:{value:new O},uEndBack:{value:new O},uView:{value:new O},uProjection:{value:new O},uT:{value:0},uTime:{value:0},uStill:{value:0},uTall:{value:1},uAspect:{value:1},tPush:{value:null}};material=new te({vertexShader:kt,fragmentShader:Ft,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,blending:it,blendEquation:st,blendSrc:ot,blendDst:at,uniforms:{...this.shared,uFull:{value:900},tHorse:{value:null},uTexel:{value:new K},uRunner:{value:0},uBlack:{value:0},uToStage:{value:new O}}});step=new te({vertexShader:"void main(){gl_Position=vec4(position.xy*2.0,0.0,1.0);}",fragmentShader:zt,depthTest:!1,depthWrite:!1,blending:oe,uniforms:{...this.shared,tFlow:{value:null},tDye:{value:null},uDt:{value:1/60}}});pushes=[0,1].map(()=>new He(Q,Q,{type:_e,minFilter:me,magFilter:me,depthBuffer:!1,stencilBuffer:!1}));fluid=new rt;scene=new Me;flat=new Ie(-1,1,1,-1,0,1);quad=new pe(new je(1,1),this.step);shape="";homes=null;clean=!1;calm=0;work=null;laid=new O;last=new K(-1,-1);was=new Te;constructor(){const e=new Oe;e.setAttribute("position",new Be(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]),e.instanceCount=ee,this.mesh=new pe(e,this.material),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.raycast=()=>{},this.quad.frustumCulled=!1,this.scene.add(this.quad),this.shared.tPush.value=this.pushes[0].texture}async load(e){const t=await fetch(Ce);if(!t.ok)throw new Error(`veil: ${Ce} ${t.status}`);const a=new Int16Array(await t.arrayBuffer()),r=5+a[0]*4;this.files=[a.subarray(0,r),a.subarray(r)];for(const s of this.build(1.7,46,null,new O))await we();for(const s of this.tables)e.initTexture(s);await Promise.all([Se(e,this.scene,this.flat),this.fluid.compile(e)])}*build(e,t,a,r){const s=this.files[e<.95?1:0],u=s[0],i=e<.95?Ue.tall:Ue.wide,n=2*Math.tan(t*Math.PI/360)*Y,c=n*e,g=this.from.image.data,v=this.to.image.data,S=this.own.image.data,k=o=>s[1+o]/4096,f=o=>Math.max(0,...i.lines.map(m=>o<m.length?k(m[o]):0)),M=f(0)+At,F=f(1)>0?M+f(1):f(0),l=Math.min(i.cap*n,c*i.fits/F),x=[],d=[],p=[],h=F*l/2;i.lines.forEach((o,m)=>{o.forEach((T,E)=>{x[T]=-h+E*M*l,d[T]=(.5-i.foot)*n-m*i.step*l,p[T]=m})});const U=i.lines.length,b=Math.min(...d),L=c/2,D=64,R=Array.from({length:D},()=>[]),H=[],z=r.elements,W=a?a.length/4:3e4,q=(o,m)=>{if(a)return m[0]=a[o*4],m[1]=a[o*4+1],m[2]=a[o*4+2],a[o*4+3];const T=-3.5-9*A(o*3.1),E=(A(o*5.3)*2-1)*-T*.45*e;return m[0]=E,m[1]=-1.5+.55*A(o*7.7)**2,m[2]=T,1},w=[0,0,0],j=e<.95?3:1.7;for(let o=0;o<W;o++){o&4095||(yield);const m=q(o,w);if(m>=4)continue;const T=z[2]*w[0]+z[6]*w[1]+z[10]*w[2]+z[14];if(T>-3||T<-13)continue;const E=(z[0]*w[0]+z[4]*w[1]+z[8]*w[2]+z[12])*Y/-T;if(Math.abs(E)>L*1.08)continue;const C=(z[1]*w[0]+z[5]*w[1]+z[9]*w[2]+z[13])*Y/-T;if(C>b+l*.6||C<-n*.56)continue;R[Math.min(D-1,Math.max(0,Math.floor((E/L*.5+.5)*D)))].push(o);const B=(b-C)/n;if(m<3&&B<.4&&T<(B<.01?-6.4:-4.6)){const J=ne(E/n*1.15+4,.3),X=.5+.5*Math.sin(w[0]*2.9+Math.sin(w[2]*2.3)*1.7),se=B<0?Math.exp(B/(.009+.012*Math.max(0,J))):Math.exp(-B/.08);A(o*1.7)<se*j*(.42+.58*Math.max(0,J))*(.25+.75*X*X)&&H.push(o)}}const _=(o,m)=>{let T=Math.floor(((o/L+(A(m*3.7)-.5)*.2+(A(m*9.1)-.5)*.16)*.5+.5)*D);for(let E=0;E<D;E++){const C=R[Math.min(D-1,Math.max(0,T+(E&1?-1:1)*Math.ceil(E/2)))];if(C.length)return C[Math.floor(A(m*2.3)*C.length)]}return-1},G=(o,m,T,E,C,B,J,X)=>{const se=(A(o*6.1)-.5)*.16,Z=1+se/Y,ze=A(o*4.9);m>=0?q(m,w):w.fill(0),g[o*4]=w[0],g[o*4+1]=w[1],g[o*4+2]=w[2],g[o*4+3]=.0085+.02*ze*ze,v[o*4]=T*Z,v[o*4+1]=E*Z,v[o*4+2]=-Y*Z,v[o*4+3]=C*Z,S[o*4]=B,S[o*4+1]=A(o*1.3+.7),S[o*4+2]=J,S[o*4+3]=X},N=Math.min(u,ee-le);for(let o=0;o<N;o++){o&511||(yield);const m=5+o*4,T=s[m],E=s[m+2]/4096;let C=x[T]+s[m+1]/4096*l,B=d[T]+E*l,J=s[m+3]/65536*l*1.22;const X=ne(C/n,B/n)+.35*C/L+.55*Math.max(0,.35-E);if(A(o*8.3)<.28*Math.max(0,X-.35)){const Z=-Math.log(1-A(o*5.9)*.98)*(.05+.1*Math.max(0,X))*l*1.6*Math.max(.12,Math.min(1,(E-.04)/.22));C+=Z*(.9+.4*ne(B/n*3,C/n)),B+=Z*(-.12+.45*ne(C/n*2.3,B/n*2)),J*=.8}const se=Ye.rise+.17*p[T]/Math.max(1,U-1)+.31*Math.max(0,Math.min(1.05,E))+.1*Math.abs(C)/L+.1*A(o*7.9);G(o,_(C,o),C,B,J,se,d[T]-.1*l,0)}for(let o=N;o<N+le;o++){o&511||(yield);const m=Math.floor(A(o*3.3)*N),T=(.12+.55*A(o*2.9)**2)*l*(1+.6*Math.max(-.6,ne(v[m*4]/n,v[m*4+1]/n)));G(o,_(v[m*4],o),v[m*4],v[m*4+1],l*(.0042+.0066*A(o*6.7)**2),S[m*4]+.12,T,1)}for(let o=N+le,m=0;o<ee;o++,m++){o&1023||(yield);const T=H.length>ee-N-le?H[Math.floor(A(o*11.3)*H.length)]:H[m]??-1;G(o,T,0,0,0,0,0,2),T<0&&(g[o*4+3]=0)}yield*this.strike(N+le,z);for(const o of this.tables)o.needsUpdate=!0;this.shared.uTall.value=n,this.shared.uSpeed.value=this.body.speed,this.shared.uFall.value=this.body.fall}*whole(e,t,a,r,s,u){yield*this.build(t,a,r,s),u&&(yield*this.local(u));for(const i of this.tables)yield,e.initTexture(i)}*strike(e,t){const{points:a,speed:r,over:s,height:u,down:i}=this.body,n=this.to.image.data,c=this.from.image.data,g=this.piece.image.data,v=this.blow.image.data,S=Math.sin(i),k=Math.cos(i),f=a.reduce((l,x)=>x[2]<l[2]?x:l),M=new Map,F=(l,x,d)=>{const p=u+x*k-Y*S,h=Y*k+x*S;let U=1/0,b=0,L=0;for(const[q,w,j]of a){const _=l-q,G=p-w,N=j+St*Math.hypot(_,G);N<U&&(U=N,b=_,L=G)}const D=Math.hypot(b,L),R=Math.exp(-Math.max(0,D-.04)/.62),H=D>.06?b/D:l-f[0],z=D>.06?L/D:(p-f[1])*.8+.05,W=Math.hypot(H,z)||1;return[l,x,s-(h-U)/r+.035*(d-.5),R,H/W,z/W,d]};for(let l=0;l<e;l++){l&255||(yield);const x=n[l*4],d=n[l*4+1],p=Math.floor(x/fe),h=Math.floor(d/fe);let U=1/0,b=0,L=0,D=0;for(let W=-1;W<2;W++)for(let q=-1;q<2;q++){const w=(p+W+500)*1e3+h+q+500,j=(p+W+.12+.76*A(w*1.3))*fe,_=(h+q+.12+.76*A(w*2.9))*fe,G=(j-x)**2+(_-d)**2;G<U&&(U=G,b=w,L=j,D=_)}let R=M.get(b);R||M.set(b,R=F(L,D,A(b*.77)));const H=this.isGrain(l),z=H?1:A(l*12.7)<.16+.22*R[3]?.35+.65*A(l*3.9):0;g.set([R[0],R[1],R[2]+(z?.05*A(l*5.1):0),R[3]],l*4),v.set([R[4],R[5],R[6],z],l*4)}for(let l=e;l<ee;l++){const x=c[l*4],d=c[l*4+1],p=c[l*4+2],h=t[0]*x+t[4]*d+t[8]*p+t[12],U=t[1]*x+t[5]*d+t[9]*p+t[13],L=-(t[2]*x+t[6]*d+t[10]*p+t[14])*k-U*S,D=Math.max(0,Math.min(1,(9.4-L)/1.6)),R=Math.exp(-(((h-f[0])/.42)**2))*D;g.set([0,0,R<.05?1e3:s-(L-.35-.5*A(l*2.1))/r,R],l*4),v.set([Math.sign(h-f[0])*(.3+.7*A(l*4.7)),0,A(l*1.9),0],l*4)}}isGrain(e){return this.own.image.data[e*4+3]===1}lay(e,t,a,r=!1){const s=Rt(e.glade?.group),u=e.aspect.toFixed(3),i=!r&&!this.work&&!!s&&a.elements.some((n,c)=>Math.abs(n-this.laid.elements[c])>.02);return(u!==this.shape||s&&s!==this.homes||i)&&(this.shape=u,this.homes=s,this.laid.copy(a),lt(`veil words laid for ${u}, ${s?"the meadow":"a made-up meadow"}${i?", turned":""}`),this.work=this.whole(e.gl,e.aspect,t,s,s?a.clone().invert():new O,s?null:a.clone())),this.work&&this.rest()}*rest(){for(;this.work;)this.work.next().done&&(this.work=null),yield}workOn(e){const t=performance.now()+e;for(;this.work&&performance.now()<t;)this.work.next().done&&(this.work=null)}render(e,t,a,r,s){const u=this.shared,i=t>1.38&&t<this.body.over&&!e.inside;if(u.uEnd.value.copy(r),u.uEndBack.value.copy(r).invert(),t>.05&&t<this.body.over&&!e.inside&&!e.rehearsal&&(this.lay(e,a.fov,r,i),this.workOn(i?1/0:2.5)),this.mesh.visible=i,!i){this.clean&&(this.clean=!1,this.fluid.reset());return}const n=this.material.uniforms;n.tHorse.value=s.near.texture,n.uTexel.value.set(1/s.near.width,1/s.near.height),n.uRunner.value=s.seen,n.uBlack.value=s.black,n.uToStage.value.copy(s.toStage),u.uView.value.copy(a.matrixWorldInverse),u.uProjection.value.copy(a.projectionMatrix),u.uT.value=t,u.uTime.value=e.reduced?0:e.time,u.uStill.value=e.reduced?1:0,u.uAspect.value=e.aspect,this.material.uniforms.uFull.value=e.full,this.hand(e)}*local(e){const t=this.from.image.data,a=new V;for(let r=0;r<ee;r++)r&4095||(yield),a.fromArray(t,r*4).applyMatrix4(e).toArray(t,r*4);this.from.needsUpdate=!0}hand(e){const{gl:t,pointer:a}=e;if(e.reduced)return;const r=a.active&&(a.x!==this.last.x||a.y!==this.last.y);if(this.last.set(a.x,a.y),a.active?this.fluid.move(a.x,a.y,e.time):this.fluid.leave(),this.calm=r?0:this.calm+e.dt,this.clean&&this.calm>4)return;const s=t.getRenderTarget(),u=t.getClearColor(this.was).clone(),i=t.getClearAlpha(),n=t.autoClear;if(!this.clean){t.setClearColor(0,0);for(const g of this.pushes)t.setRenderTarget(g),t.clear(!0,!1,!1);this.clean=!0}this.fluid.update(t,e.dt,e.aspect,e.full*e.aspect,e.full);const c=this.step.uniforms;c.tFlow.value=this.fluid.texture,c.tDye.value=this.fluid.dyeTexture,c.uDt.value=Math.min(e.dt,.05),this.shared.tPush.value=this.pushes[0].texture,t.autoClear=!1,t.setRenderTarget(this.pushes[1]),t.render(this.scene,this.flat),this.pushes.reverse(),this.shared.tPush.value=this.pushes[0].texture,t.setRenderTarget(s),t.setClearColor(u,i),t.autoClear=n}dispose(){this.mesh.geometry.dispose(),this.material.dispose(),this.step.dispose(),this.quad.geometry.dispose(),this.pushes.forEach(e=>e.dispose()),this.fluid.dispose(),this.tables.forEach(e=>e.dispose())}}const Le="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}",ye=`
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
`,qt=`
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
`,Et=`
 varying vec2 vUv;
 uniform sampler2D tHorse;uniform vec2 uTexel;uniform float uRunner,uFigure;
 ${Je}
 ${Xe}
 void main(){
  vec4 sorted=vec4(0.0);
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
   sorted+=max(vec4(0.0),1.0-abs(level-LEVELS))*dark;
  }
  gl_FragColor=sorted*.25;
 }
`,Ct=`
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
`,P={rise:[0,1.25],meadow:[1.75,2.7],gone:[2.35,3.3],lens:[.2,2.5],runner:[4.46,4.85],meet:[5.15,5.76],over:5.8},de=xt,Ut=y=>(P.over-y)*de*Fe,I=3.6,ae=1.5,Ne=1.08,Lt=.25,Pt=y=>13.3-9*(y-1.5)+30*Math.exp(-2.2*(y-.5)),Nt=(y,e,t)=>{const a=Math.max(0,t-Math.abs(y-e))/t;return Math.max(y,e)+a*a*t*.25},Wt=P.over-(I-.22)/(de*Fe),ue=new V(0,1,0),Gt=new V(1,1,1),Bt=y=>Math.min(Math.max(y,0),1),be=.031,Ot=.0065;class _t{id="veil";horse=null;camera=new Re(46,1,.02,80);lens=new Re(46,1,.1,120);world=new Me;flat=new Me;ortho=new Ie(-1,1,1,-1,0,1);quad=new pe(new je(2,2));noise=nt();light=new Te(1.06,1.06,1.06);field=new ht(0,1.487,.9,.557);optics={uSpread:{value:new K(be,be)},uKnee:{value:.5},uExtinction:{value:.8},uAir:{value:.05},uHeight:{value:900},uLensAt:{value:I}};wood={tDepth:{value:null},tNoise:{value:this.noise},uToStage:{value:new O},uLens:{value:new V},uWood:{value:0},uMeadow:{value:0},uAhead:{value:0},uTime:{value:0},uFigure:{value:0}};horseMaterial=new te({vertexShader:ye,fragmentShader:Pe,side:ge,blending:oe,uniforms:{tNoise:{value:this.noise},uTime:this.wood.uTime,uEye:{value:new V},tColour:{value:null},tNormal:{value:null},tRough:{value:null},uNormalScale:{value:new K(1,1)},uMaps:{value:1}}});eyeMaterial=new te({vertexShader:ye,fragmentShader:Pe,side:ge,blending:oe,uniforms:{tNoise:{value:this.noise},uTime:this.wood.uTime,uEye:this.horseMaterial.uniforms.uEye,tColour:{value:null},uMaps:{value:0}}});hairMaterial=new te({vertexShader:ye,fragmentShader:qt,side:ge,blending:oe,uniforms:{tNoise:{value:this.noise},uTime:this.wood.uTime,uEye:this.horseMaterial.uniforms.uEye,tMap:{value:null}}});sort={...this.optics,...this.wood,tHorse:{value:null},uTexel:{value:new K},uRunner:{value:0}};sorters=["vec4(0.0,1.0,2.0,3.0)","vec4(4.0,5.0,6.0,7.0)"].map(e=>new te({defines:{LEVELS:e},vertexShader:Le,fragmentShader:Et,depthTest:!1,depthWrite:!1,blending:oe,uniforms:this.sort}));words=new Dt;rest=new O;wallMaterial=new te({vertexShader:Le,fragmentShader:Ct,depthTest:!1,depthWrite:!1,blending:oe,uniforms:{...this.optics,...this.wood,tHorse:{value:null},tGlade:{value:null},tFilm:{value:null},tSortA:{value:null},tSortB:{value:null},uHalfTexel:{value:new K},uBlack:{value:0},uRise:{value:0},uTaken:{value:0},uFilm:{value:0},uFilmLevel:{value:0},uAspect:{value:1},uDawn:{value:new K(.5,.5)},uLight:{value:this.light},uField:{value:this.field}}});seen=null;black=0;open=!1;shown=!1;clear=new Te;toStage=new O;heading=new V;at=new V;aim=new V;turnTo=new ut;tip=-1;nose=new V(0,ae,0);ahead=0;constructor(){this.quad.frustumCulled=!1,this.flat.add(this.quad)}get overlay(){return this.words.mesh}get depth(){return this.shown?this.seen?.depthTexture??null:null}async load(e){const t=this.flatReady(e);this.horse=await Tt(this.horseMaterial,this.eyeMaterial,this.hairMaterial),this.world.add(this.horse.mesh),await this.findNose(this.horse),await this.words.load(e),await t,await this.warm(e)}async findNose(e){this.ahead=e.reach;const t=e.body;if(!t)return;e.mesh.position.set(0,0,0),e.pose(this.phase(I)),e.mesh.updateMatrixWorld(!0);const a=this.at,r=t.geometry.getAttribute("position").count,s=new Map;let u=-1/0;for(let i=0;i<r;i++){i%800===0&&await we(),t.getVertexPosition(i,a).applyMatrix4(t.matrixWorld),a.y>e.height*.5&&a.z>u&&(u=a.z,this.tip=i);const n=Math.round(a.x/.05)*1e3+Math.round(a.y/.05),c=s.get(n);(!c||a.z>c[2])&&s.set(n,[a.x,a.y,a.z])}this.words.body={points:[...s.values()].map(([i,n,c])=>[i,n,u-c]).filter(i=>i[2]<1.25),speed:de*Fe,fall:4.905*de*de,over:P.over,height:ae,down:Math.atan((ae-Ne)/I)}}phase(e){return(I-e-$e)/ke}findTip(e){e.mesh.position.set(0,0,0),e.mesh.updateMatrixWorld(!0),this.tip>=0?e.body.getVertexPosition(this.tip,this.nose).applyMatrix4(e.body.matrixWorld):this.nose.set(0,ae,e.reach)}flatReady(e){return Promise.all([...this.sorters,this.wallMaterial].map(t=>(this.quad.material=t,Se(e,this.flat,this.ortho))))}async warm(e){const t=async()=>{await gt(),await we()};await Se(e,this.world,this.camera);const{near:a,fine:r,broad:s,glade:u,film:i}=this.sheets(64,36),n=this.wallMaterial.uniforms,c=new He(64,36,{type:_e,depthBuffer:!1}),g=e.getRenderTarget();this.sort.tHorse.value=n.tHorse.value=a.texture,this.wood.tDepth.value=u.depthTexture,this.wood.uWood.value=1,n.tGlade.value=u.texture,n.tFilm.value=i.texture,n.tSortA.value=r.texture,n.tSortB.value=s.texture;for(const v of[a,u,i])e.setRenderTarget(v),e.clear();for(const[v,S]of[[this.sorters[0],r],[this.sorters[1],s],[this.wallMaterial,c]])await t(),this.quad.material=v,e.setRenderTarget(S),e.render(this.flat,this.ortho),e.setRenderTarget(g);dt(c)}sheets(e,t){return{...this.wallSheets(e,t),...this.gladeSheets(e,t)}}wallSheets(e,t){const a=Math.max(2,Math.floor(e/2)),r=Math.max(2,Math.floor(t/2));return{near:ie("veil near",e,t,{nearest:!0,depth:!0}),fine:ie("veil fine",a,r,{mips:!0}),broad:ie("veil broad",a,r,{mips:!0})}}gladeSheets(e,t){return{glade:ie("veil glade",e,t,{nearest:!0,depth:"read"}),film:ie("veil film",Math.floor(e/2),Math.floor(t/2),{mips:!0})}}comeToRest(e,t,a){const r=Math.atan(Math.tan(e.fov*Math.PI/360)*t),s=Math.min(Lt,r*.45),u=this.heading.set(0,0,-1).applyQuaternion(e.quaternion).setY(0).normalize().applyAxisAngle(ue,s),i=this.at.copy(e.position).addScaledVector(u,.8);return i.y=a+ae,this.camera.position.copy(i),this.camera.up.copy(ue),this.camera.matrixAutoUpdate=!0,this.camera.lookAt(this.aim.copy(i).addScaledVector(u,I).setY(a+Ne)),this.turnTo.copy(this.camera.quaternion),this.rest.compose(i,this.turnTo,Gt),i}view=null;layWords(e){const t=e.glade;if(!t?.group)return null;this.view?.aspect!==e.aspect&&(this.view={aspect:e.aspect,...ct(vt,[0,2.5,10.5],[0,.85,1.5],e.aspect)});const{centre:a}=De(),r=this.lens;return r.position.fromArray(this.view.position).sub(a).applyAxisAngle(ue,ve.yaw).add(a),r.up.copy(ue),r.lookAt(this.aim.fromArray(this.view.target).sub(a).applyAxisAngle(ue,ve.yaw).add(a)),r.fov=t.camera.fov,this.comeToRest(r,e.aspect,a.y),this.words.lay(e,r.fov,this.rest)}async made(e){const t=this.layWords(e);t&&await ft(t)}near(e){ve.dragging||ve.velocity||(this.layWords(e),this.words.workOn(2.5))}render(e,t){const{gl:a,p:r}=e,s=this.horse;if(!s)return;const{near:u,fine:i,broad:n}=this.wallSheets(e.width,e.height),c=mt(r),g=e.reduced?Math.max(Wt,c):c,v=Ut(g),S=Pt(c),k=Nt(S,I,2),f=$(P.runner[0],P.runner[1],c);let M=-1;f>0&&(s.pose(this.phase(v)),this.findTip(s),s.mesh.position.set(0,0,k-v-this.ahead),s.mesh.updateMatrixWorld(!0),M=this.nose.z-v-this.ahead),s.mesh.visible=f>0;const F=e.glade?.camera??this.lens,l=e.glade?De().centre.y:0;e.glade||(this.lens.position.set(0,2.25,0),this.lens.quaternion.identity(),this.lens.aspect=e.aspect,this.lens.updateProjectionMatrix());const x=$(P.lens[0],P.lens[1],c),d=this.comeToRest(F,e.aspect,l),p=this.heading,h=this.lens;e.glade&&(h.fov=F.fov,h.near=F.near,h.far=F.far,h.aspect=F.aspect,h.position.copy(F.position),h.quaternion.copy(F.quaternion),h.updateProjectionMatrix()),h.position.lerp(d,x);const U=f>0?$(P.meet[0],P.meet[1],g):0;h.position.addScaledVector(this.aim.set(-p.z,0,p.x),this.nose.x*U).y+=(this.nose.y-ae)*U,h.quaternion.slerp(this.turnTo,x),h.updateMatrixWorld(!0),this.toStage.makeRotationY(Math.PI-Math.atan2(p.x,p.z)).multiply(new O().makeTranslation(-d.x,-l,-d.z)),this.toStage.premultiply(new O().makeTranslation(0,0,k));const b=this.camera;b.fov=h.fov,b.aspect=e.aspect,b.updateProjectionMatrix(),b.matrixAutoUpdate=!1,b.matrix.multiplyMatrices(this.toStage,h.matrixWorld),b.matrix.decompose(b.position,b.quaternion,b.scale),b.updateMatrixWorld(!0),this.horseMaterial.uniforms.uEye.value.copy(b.position);const L=a.getRenderTarget(),D=a.getClearColor(this.clear).clone(),R=a.getClearAlpha(),H=a.autoClear;a.autoClear=!0;const z=1-$(P.gone[0],P.gone[1],c),W=this.shown=!!e.glade?.group&&r<pt.fog[1]&&z>0;this.open=c>P.meadow[1]-.3;const q=this.wood,w=this.wallMaterial.uniforms;if(e.glade?.group){const{scene:G,group:N,film:o}=e.glade;if(W){const{glade:m,film:T}=this.gladeSheets(e.width,e.height);this.seen=m,N.visible=!0,a.setRenderTarget(m),a.render(G,h),o?.visible&&(a.setRenderTarget(T),a.setClearColor(0,1),a.render(o,h)),w.tGlade.value=m.texture,w.tFilm.value=T.texture,q.tDepth.value=m.depthTexture,w.uFilm.value=o?.visible?Math.exp(-Math.max(0,24-S)*.07):0}N.visible=!1}W||(this.seen=null,w.tGlade.value=w.tFilm.value=q.tDepth.value=null),w.uTaken.value=$(.05,1.05,c),w.uFilmLevel.value=6.2*$(.1,1.7,c)+Math.log2(e.height/900),q.uToStage.value.multiplyMatrices(this.toStage,h.matrixWorld).multiply(h.projectionMatrixInverse),q.uLens.value.copy(b.position),q.uWood.value=W?z:0,q.uMeadow.value=1-$(P.meadow[0],P.meadow[1],c),q.uAhead.value=S-k,q.uTime.value=e.time,q.uFigure.value=$(.1,1.15,c),a.setRenderTarget(u),a.setClearColor(0,1e3),a.render(this.world,b),this.optics.uHeight.value=e.height,this.optics.uLensAt.value=b.position.z,this.optics.uSpread.value.set(Ot*Math.sqrt(I/Math.max(k,I)),be*Math.sqrt(I/Math.max(S,I)));const j=this.sort;j.tHorse.value=u.texture,j.uTexel.value.set(1/u.width,1/u.height),j.uRunner.value=f,a.setClearColor(0,0);for(const[G,N]of[[this.sorters[0],i],[this.sorters[1],n]])this.quad.material=G,a.setRenderTarget(N),a.render(this.flat,this.ortho);w.tHorse.value=u.texture,w.tSortA.value=i.texture,w.tSortB.value=n.texture,w.uHalfTexel.value.set(1/i.width,1/i.height),w.uRise.value=Math.min(1,Math.max(0,(c-P.rise[0])/(P.rise[1]-P.rise[0]))),w.uAspect.value=e.aspect;const _=this.aim.set(0,h.position.y,0).addScaledVector(p,60).add(this.at.set(h.position.x,0,h.position.z)).project(h);w.uDawn.value.set(_.x*.5+.5,_.y*.5+.5),w.uBlack.value=this.black=Bt((M+.8)/.74),this.quad.material=this.wallMaterial,a.setRenderTarget(t),a.render(this.flat,this.ortho),a.setRenderTarget(L),a.setClearColor(D,R),a.autoClear=H,this.words.render(e,c,h,this.rest,{near:u,seen:f,black:this.black,toStage:this.toStage})}look(){return{bloom:.1,threshold:.97,radius:.45,grade:.2,vignette:0,light:this.open&&this.black<.5}}pictures(){return wt(this.world,this.sorters[0],this.wallMaterial)}dispose(){this.horse?.dispose(),this.words.dispose(),this.quad.geometry.dispose(),this.noise.dispose(),this.horseMaterial.dispose(),this.eyeMaterial.dispose(),this.hairMaterial.dispose();for(const e of this.sorters)e.dispose();this.wallMaterial.dispose()}}export{_t as VeilAct};
