import{i as Ae,j as et,e as Z,M as ue,k as Ne,m as fe,J as Vt,K as Yt,L as Qt,T as qt,U as Xt,V as W,N as Jt,O as bt,f as ke,g as lt,C as _t,D as Zt,R as ea,F as ta,B as le,X as kt,Y as Wt,Z as aa,Q as Ze,b as _,a as sa,I as Ge,n as Nt,q as ht,h as _e,d as ct,l as ut,W as ia,_ as oa,$ as ra,a0 as Mt,a1 as na,o as la,a2 as X,t as Ce,a3 as He,u as Be,x as ce,y as ha}from"./index-CDOuHBQB.js";import{B as Ee,L as ca}from"./beat-CcWZmjib.js";import{E as ua,F as da,P as va,R as ze}from"./look-CL1TfZ-5.js";const At="Alumni Sans Pinstripe",ye=300,Tt=["Теперь о деле"],fa=["Теперь","о деле"];class pa{scene=new Ae;camera=new et(0,1,1,0,-1,1);material=new Z({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{tLine:{value:null},uOut:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:"uniform sampler2D tLine;uniform float uOut;varying vec2 vUv;void main(){float on=smoothstep(0.0,.34,uOut*1.34-vUv.x);gl_FragColor=vec4(vec3(.011,.012,.014),texture2D(tLine,vUv).r*on);}"});quad=new ue(new Ne(1,1),this.material);made=null;wide=1;high=1;constructor(){this.quad.frustumCulled=!1,this.scene.add(this.quad)}async load(e){await document.fonts.load(`400 40px '${At}'`,"Теперь одл"),this.set(Tt),await fe(e,this.scene,this.camera)}set(e){if(this.made===e)return;this.made=e;const a=document.createElement("canvas"),s=a.getContext("2d"),t=`400 ${ye}px '${At}'`;s.font=t;const c=e.map(i=>s.measureText(i).width),o=ye*.86;a.width=Math.ceil(Math.max(...c))+40,a.height=Math.ceil(o*(e.length-1)+ye*1.12),s.font=t,s.fillStyle="#000",s.fillRect(0,0,a.width,a.height),s.fillStyle="#fff",s.strokeStyle="#fff",s.lineWidth=1.6,e.forEach((i,n)=>{const y=(a.width-c[n])/2,f=ye*.84+o*n;s.fillText(i,y,f),s.strokeText(i,y,f)});const r=new Vt(a);r.format=Yt,r.colorSpace=Qt,r.minFilter=qt,r.magFilter=Xt,r.anisotropy=4,this.material.uniforms.tLine.value?.dispose(),this.material.uniforms.tLine.value=r,this.wide=a.width/ye,this.high=a.height/ye}draw(e,a,s,t,c){if(c<=0)return;const o=s<1.05;this.set(o?fa:Tt);const r=Math.min((o?.62:.4)*s/this.wide,(o?.4:.42)*t/this.high*(o?1:1.05),o?1:.15);this.quad.scale.set(r*this.wide/s,r*this.high,1),this.quad.position.set(.5,t*(o?.47:.5),0),this.material.uniforms.uOut.value=c;const i=e.autoClear;e.autoClear=!1,e.setRenderTarget(a),e.render(this.scene,this.camera),e.autoClear=i}dispose(){this.quad.geometry.dispose(),this.material.dispose(),this.material.uniforms.tLine.value?.dispose()}}const $e=0,Ue=1,We=2,je=3,pe=10;function ma(d){let e=d>>>0;return()=>{e=e+1831565813>>>0;let a=e;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296}}const Me=d=>Math.abs(d.reduce((e,a,s)=>{const t=d[(s+1)%d.length];return e+a.x*t.y-t.x*a.y},0)/2),dt=d=>d.reduce((e,a)=>e.add(a),new W).multiplyScalar(1/d.length);function wa(d,e,a,s,t){const c={at:[],kind:[]},o={at:[],kind:[]},r=(i,n,y)=>{i.at.push(n),i.kind.push(y)};return d.at.forEach((i,n)=>{const y=d.at[(n+1)%d.at.length],f=d.kind[n],M=(i.x-e)*s+(i.y-a)*t,w=(y.x-e)*s+(y.y-a)*t;if(M>=0?r(c,i,f):r(o,i,f),M>=0!=w>=0){const S=i.clone().lerp(y,M/(M-w));M>=0?(r(c,S,We),r(o,S,f)):(r(o,S,We),r(c,S,f))}}),[c,o]}function vt(d,e,a=0){const s=d.at,t=s.length,c=Math.sign(s.reduce((i,n,y)=>{const f=s[(y+1)%t];return i+n.x*f.y-f.x*n.y},0));if(a>8||t<4)return[d];let o=null;for(let i=0;i<t;i++){const n=s[i],y=s[(i+t-1)%t],f=s[(i+1)%t];if(((n.x-y.x)*(f.y-n.y)-(n.y-y.y)*(f.x-n.x))*c>=-1e-6*y.distanceTo(n)*f.distanceTo(n))continue;const w=Math.atan2(n.y-y.y,n.x-y.x);let b=Math.atan2(n.y-f.y,n.x-f.x)-w;for(;b>Math.PI;)b-=2*Math.PI;for(;b<-Math.PI;)b+=2*Math.PI;for(const v of[0,.25,.5,.75,1]){const p=Math.cos(w+b*v),A=Math.sin(w+b*v);let m=-1,x=1/0,k=0;for(let g=0;g<t;g++){if(g===i||(g+1)%t===i)continue;const L=s[g],C=s[(g+1)%t],P=C.x-L.x,N=C.y-L.y,z=p*N-A*P;if(Math.abs(z)<1e-12)continue;const E=((L.x-n.x)*N-(L.y-n.y)*P)/z,F=((L.x-n.x)*A-(L.y-n.y)*p)/z;E>1e-6&&F>=0&&F<=1&&E<x&&(x=E,m=g,k=F)}if(m<0)continue;const R=s[m].clone().lerp(s[(m+1)%t],k),T={at:[],kind:[]},l={at:[],kind:[]};for(let g=i;T.at.push(s[g]),T.kind.push(d.kind[g]),g!==m;g=(g+1)%t);T.at.push(R),T.kind.push(e),l.at.push(R),l.kind.push(d.kind[m]);for(let g=(m+1)%t;g!==i;g=(g+1)%t)l.at.push(s[g]),l.kind.push(d.kind[g]);l.at.push(n),l.kind.push(e);const u=Math.min(Me(T.at),Me(l.at));(!o||u>o.size)&&(o={size:u,parts:[T,l]})}}if(o)return o.parts.flatMap(i=>vt(i,e,a+1));if(t<=pe)return[d];const r=t>>1;return[{at:s.slice(0,r+1),kind:[...d.kind.slice(0,r),e]},{at:[...s.slice(r),s[0]],kind:[...d.kind.slice(r),e]}].flatMap(i=>vt(i,e,a+1))}function ft(d,e,a,s,t,c=0){const o=Me(d.at),r=Math.sqrt(o);let i=0,n=1,y=0;for(const b of d.at)for(const v of d.at){const p=b.distanceTo(v);p>i&&(i=p,n=(v.x-b.x)/p,y=(v.y-b.y)/p)}const f=i*i/Math.max(o,1e-9),M=Math.max(s,(.34+.12*a)*(.6+t())),w=c>0&&o>.02&&r>s&&t()<.3;if(c>6||o<.012||r<=M&&!w&&!(i>.9&&f>6&&r>s))return[d];const S=dt(d.at);for(let b=0;b<4;b++){let v,p;if(f>5){const k=(t()-.5)*.7;v=n*Math.cos(k)-y*Math.sin(k),p=n*Math.sin(k)+y*Math.cos(k)}else{const k=t()<.45,R=(t()-.5)*.8,T=k?-e.y:e.x,l=k?e.x:e.y;v=T*Math.cos(R)-l*Math.sin(R),p=T*Math.sin(R)+l*Math.cos(R)}const A=b<3?.55*r*(t()-.5):0,[m,x]=wa(d,S.x+v*A,S.y+p*A,v,p);if(!(m.at.length<3||x.at.length<3||m.at.length>pe||x.at.length>pe||Math.min(Me(m.at),Me(x.at))<.12*o))return[...ft(m,e,a,s,t,c+1),...ft(x,e,a,s,t,c+1)]}return[d]}const Ot=1/48,It=.0125,pt=4.2,xa=.14,wt=8+pe,Ke=wt+3,Pe=1024,ya={wide:320,tall:160},ga={wide:700,tall:300},Gt=2.25,ba="varying float vRow;void main(){vRow=position.z;gl_Position=vec4(position.xy,0.0,1.0);}",Ht=`
 // the light of the world behind, as it stands in its own picture: the sky's, the floor's, and the lamp's among the cliffs
 const vec3 SKY=vec3(.33,.57,.95),FLOOR=vec3(.285,.343,.448),WARM=vec3(1.0,.60,.31);
`,ka=(d,e,a)=>`
 precision highp sampler2D;
 uniform sampler2D tData,tSheet,tUnder;uniform vec2 uRes;uniform float uSheetTall;
 varying float vRow;
 ${Ht}
 // (each piece comes twice: what is seen of its broken sides, one behind the plane of its face, and the face)
 vec4 row(int i){return texelFetch(tData,ivec2(i,int(vRow+.5)/2),0);}
 // how much of an edge's spread a point this far inside it has
 float spread(float d,float w){return clamp(.5+d/w,0.0,1.0);}
 void main(){
  vec2 s=gl_FragCoord.xy;
  vec4 h0=row(0),h1=row(1),h2=row(2),b0=row(3),b1=row(4),b2=row(5),tn=row(6),more=row(7);
  float lift=h0.w,seen=h1.w,plate=h2.w,soft=b0.w,big=b1.w,turning=b2.w,band=more.z,px=2.0/uRes.y,aspect=uRes.x/uRes.y;
  int sides=int(tn.w+.5);bool flank=int(vRow+.5)%2==1;
  // ── its edges: how much of this point it covers, and the side of the glass along them ──
  vec2 warmAt=vec2(${a[0]},${a[1]})*uRes;
  float cover=1.0,wide=1.0,near=1e3,bright=0.0,dark=0.0,line=0.0,lamp_=0.0,all_=1e-5;
  for(int i=0;i<${pe};i++){
   if(i>=sides)break;
   vec4 e=row(8+i);float w=abs(e.w),d=dot(e.xy,s)+e.z,c=spread(d,w);
   cover*=c;
   if(flank){
    float back=max(row(${wt}+i/4)[i%4],0.0),o=spread(d+back,w),here=max(o-c,0.0);
    wide*=o;all_+=here;lamp_+=here*smoothstep(-.35,.65,dot(-e.xy,normalize(warmAt-s)));
    continue;
   }
   if(e.w>0.0){
    near=min(near,d);
    float b=band*(.30+.90*abs(dot(tn.xy,e.xy))),here=max(c-spread(d-b,w),0.0),to=dot(-e.xy,normalize(warmAt-s));
    bright+=here*smoothstep(-.35,.65,to);dark+=here*smoothstep(.35,-.65,to);
    line+=max(c-spread(d-1.0,w),0.0)*(.35+.65*smoothstep(-.6,.6,to));
   }
  }
  if(flank){
   // its broken side, where it is turned to the eye: in the wall the white and the world behind, half and half; in the air the lamp's light, or none
   float side=(wide-cover)*seen;if(side<.004)discard;
   vec3 behind=texture2D(tUnder,s/uRes).rgb,q3=vec3(s,1.0);vec2 on=vec2(dot(h0.xyz,q3),dot(h1.xyz,q3))/dot(h2.xyz,q3);
   vec3 still_=mix(textureLod(tSheet,on*vec2(.5/aspect,.5)+.5,2.0).rgb*plate+behind*(1.0-plate),behind,.5)*1.08;
   // (glass is seen through at its broken side too: only what is turned right to the lamp carries its light, in streaks, as the
   // break has them; and come near the lens it is out of its depth, a breath of light. All of it lit alike, the sides were
   // white laths, and a pane by the lens an empty frame)
   float by=smoothstep(1.25,2.6,big),streaks=.55+.45*sin(dot(s,vec2(.031,.047))/big+tn.x*40.0)*sin(dot(s,vec2(-.013,.022))/big+tn.y*31.0);
   vec3 lit=mix(SKY,WARM,exp(-length((s-warmAt)*px)/.6))*1.8,flown=mix(behind*vec3(.70,.76,.80),lit,pow(clamp(lamp_/all_,0.0,1.0),2.2)*streaks*(1.0-.6*by));
   side*=1.0-.62*by*lift;
   gl_FragColor=vec4(mix(still_,flown,lift)*side,side);return;
  }
  cover*=seen;
  if(cover<.004)discard;
  // ── what it holds: the place of the wall that is seen here, now and when the shutter opened ──
  vec3 q=vec3(s,1.0),a=vec3(dot(h0.xyz,q),dot(h1.xyz,q),dot(h2.xyz,q)),b=vec3(dot(b0.xyz,q),dot(b1.xyz,q),dot(b2.xyz,q));
  vec2 now=a.xy/a.z,was=b.xy/b.z;
  vec2 tilt=tn.xy*${e.toFixed(2)};tilt*=min(1.0,.07/max(length(tilt),1e-4));
  vec2 bend=tilt*vec2(1.0/aspect,1.0)+more.xy;
  float edge=1.0-smoothstep(0.0,9.0,near);
  vec2 part=bend*(.02+.05*edge)/max(big,1.0),scale=vec2(.5/aspect,.5),uv=now*scale+.5-bend,go=(was-now)*scale;
  vec3 own=vec3(1.0);float ink=0.0;
  if(plate>.5){
   float gone=length(go*vec2(aspect,1.0))*uSheetTall,level=log2(max(1.0,max(gone/5.0,1.2*soft/big)));
   vec3 mid=textureLod(tSheet,uv,level).rgb;own=mid;
   if(gone>1.0)own=(mid+textureLod(tSheet,uv+go*.25,level).rgb+textureLod(tSheet,uv+go*.5,level).rgb+textureLod(tSheet,uv+go*.75,level).rgb+textureLod(tSheet,uv+go,level).rgb)*.2;
   own.r+=textureLod(tSheet,uv-part,level).r-mid.r;own.b+=textureLod(tSheet,uv+part,level).b-mid.b;
   ink=1.0-smoothstep(.40,.82,dot(own,vec3(.2126,.7152,.0722)));
  }
  float day=mix(1.0,${xa.toFixed(2)},smoothstep(0.0,1.0,lift))*plate,holds=max(ink,day);
  // ── the glass: what it mirrors, more and more toward a slant; the lamp's glint, as broad as it turned while the shutter was open ──
  vec3 n=tn.xyz,eye=normalize(vec3(-(s.x*px-aspect),-(s.y*px-1.0),${d.toFixed(4)})),lamp=normalize(vec3(-.35,.5,.8));
  float face=clamp(dot(n,eye),0.0,1.0),F=.04+.96*pow(1.0-face,5.0),mirror=2.0*F/(1.0+F)*lift;
  vec3 r=reflect(-eye,n);
  // (the lamp hangs near, in front of the wall: its glint is a spot that runs over a piece, not the whole of it going white)
  vec3 here=vec3((s.x*px-aspect)/big,(s.y*px-1.0)/big,${d.toFixed(4)}*(1.0-1.0/big)),toLamp=normalize(vec3(-.9,1.3,2.1)-here);
  vec3 room=mix(FLOOR,SKY,smoothstep(-.2,.6,r.y))*1.1;
  float swept=2.0*turning/48.0,sharp=1.0/(1.0/120.0+swept*swept/12.0);
  float glint=mirror*24.0*pow(max(dot(r,toLamp),0.0),sharp)*sqrt(sharp/120.0);
  own*=.96+.06*max(dot(n,lamp),0.0)/lamp.z;
  own=mix(own,vec3(1.0),.22*(1.0-smoothstep(0.0,1.6,near))*(1.0-lift));
  own*=mix(vec3(1.0),mix(FLOOR,SKY,.5+.5*n.y)*1.5,(1.0-day)*lift);
  // what is seen through it, thrown aside by its tilt
  vec2 at=s/uRes,aside=n.xy*.035*lift*vec2(1.0/aspect,1.0),fringe=aside*(.05+.12*edge);
  vec3 under=texture2D(tUnder,at).rgb,through=vec3(texture2D(tUnder,at-aside-fringe).r,texture2D(tUnder,at-aside).g,texture2D(tUnder,at-aside+fringe).b)*mix(vec3(1.0),vec3(.93,.955,.95),lift);
  float full=holds+(1.0-holds)*mirror;
  vec3 col=holds*own+(1.0-holds)*(mirror*room+vec3(1.0,.97,.92)*glint)+(1.0-full)*(through-under);
  // its broken side: toward the lamp it carries the light along, away from it it is dark
  vec3 lit=mix(SKY,WARM,exp(-length((s-warmAt)*px)/.6))*1.8;
  float by=smoothstep(1.25,2.6,big);
  bright=min(bright,1.0)*lift*(1.0-.6*by);dark=min(dark,1.0)*lift*(1.0-bright)*(1.0-.6*by);
  col=mix(col,lit-under*(1.0-full),bright*.85);col=mix(col,under*(.45-(1.0-full)),dark*.7);
  col+=vec3(1.0,.96,.9)*min(line,1.0)*lift*.9;
  gl_FragColor=vec4(col*cover,full*cover);
 }
`,Ma=d=>`
 attribute vec4 iAt,iLook;attribute vec3 iFast,iSlow;
 uniform vec2 uRes;uniform float uTime;
 varying vec2 vAt;varying vec3 vShape;varying float vLight,vWarm;
 vec3 at(float t){float w=max(t-iAt.z,0.0);return vec3(iAt.xy,0.0)+iSlow*w+(iFast-iSlow)*iAt.w*(1.0-exp(-w/iAt.w))-vec3(0.0,.25*w*w,0.0);}
 void main(){
  float w=uTime-iAt.z;vec3 p=at(uTime),o=at(uTime-${Ot.toFixed(6)});
  float k=${d.toFixed(4)}/max(${d.toFixed(4)}-p.z,.05),ko=${d.toFixed(4)}/max(${d.toFixed(4)}-o.z,.05),tall=uRes.y;
  vec2 s=p.xy*k*tall*.5,v=s-o.xy*ko*tall*.5;
  float r=min(${It}*tall*abs(k-1.0),60.0),size=iLook.w*tall/900.0*min(k,2.5),wide=size+2.0*r,len=length(v);
  // (a grain is seen only when its face throws the light at the eye)
  float blink=pow(max(cos(iLook.x+iLook.y*w),0.0),48.0),lasts=1.0-smoothstep(.75,1.0,w/(${Gt}-iAt.z));
  vLight=iLook.z*blink*lasts*size*size/(wide*(wide+len))*smoothstep(0.0,.012,w)*(1.0-smoothstep(3.4,${pt},k));
  vWarm=exp(-length(iAt.xy-p.xy)/.8);
  if(w<=0.0||vLight<.002){gl_Position=vec4(2.0,2.0,2.0,1.0);return;}
  vec2 along=len>1e-3?v/len:vec2(1.0,0.0),across=vec2(-along.y,along.x),half_=vec2(len*.5+wide,wide);
  vAt=position.xy*half_;vShape=vec3(len*.5,wide*.5,0.0);
  vec2 c=s-v*.5+along*vAt.x+across*vAt.y;
  gl_Position=vec4(c*2.0/uRes,0.0,1.0);
 }
`,Aa=`
 varying vec2 vAt;varying vec3 vShape;varying float vLight,vWarm;
 ${Ht}
 void main(){
  float d=length(vec2(max(abs(vAt.x)-vShape.x,0.0),vAt.y))/vShape.y,a=exp(-d*d*1.8)*vLight;
  gl_FragColor=vec4(mix(SKY*1.3,WARM*1.25,vWarm)*a,0.0);
 }
`,Ve=(d,e,a)=>{const s=Math.min(1,Math.max(0,(a-d)/(e-d)));return s*s*(3-2*s)},St=d=>d>=1?1:d/(d*d+(1+d)*(1-d*d)/2-(1-d*d*d)/3);class Ta{constructor(e,a,s,t,c,o){this.lens=e,this.thick=a,this.throwAt=t,this.knockOf=c,this.table.minFilter=this.table.magFilter=Jt,this.table.generateMipmaps=!1;const r={transparent:!0,depthTest:!1,depthWrite:!1,blending:_t,blendEquation:lt,blendSrc:ke,blendDst:bt,blendSrcAlpha:ke,blendDstAlpha:bt};this.material=new Z({vertexShader:ba,fragmentShader:ka(e,s,o),...r,uniforms:{tData:{value:this.table},tSheet:{value:null},tUnder:{value:null},uRes:{value:new W(1,1)},uSheetTall:{value:1}}}),this.dustMaterial=new Z({vertexShader:Ma(e),fragmentShader:Aa,...r,uniforms:{uRes:{value:new W(1,1)},uTime:{value:0}}}),this.geometry.setAttribute("position",this.corner),this.geometry.setIndex(this.order),this.shards=new ue(this.geometry,this.material),this.shards.frustumCulled=!1,this.scene.add(this.shards)}pieces=[];data=new Float32Array(Ke*Pe*4);table=new Zt(this.data,Ke,Pe,ea,ta);corner=new le(new Float32Array(Pe*(pe*3)*3),3).setUsage(kt);order=new le(new Uint16Array(Pe*(pe*3-2)*3),1).setUsage(kt);geometry=new Wt;material;dustMaterial;dust=null;shards;scene=new Ae;camera=new aa;q=new Ze;q2=new Ze;one=new Float64Array(9);two=new Float64Array(9);inv=new Float64Array(9);v=new _;async compile(e){await fe(e,this.scene,this.camera)}build(e,a,s){const t=ma(22122026),c=s<.95,o=s+.01,r=1.01,i=Math.max(...e.map(l=>l.d)),n=(l,u)=>Math.abs(l.x-u.x)<1e-4&&Math.abs(Math.abs(l.x)-o)<1e-4||Math.abs(l.y-u.y)<1e-4&&Math.abs(Math.abs(l.y)-r)<1e-4,y=l=>2+5.5*Math.exp(-l/.32);this.pieces=[];for(const l of e){const u={at:l.poly,kind:l.poly.map((C,P)=>n(C,l.poly[(P+1)%l.poly.length])?$e:Ue)},g=vt(u,l.keep?je:We),L=l.keep&&g.length>1?[g]:g.flatMap(C=>ft(C,l.dir,l.d/i,l.keep?.6:0,t)).map(C=>[C]);for(const C of L){const P=dt(C.flatMap(Y=>Y.at)),N=P.distanceTo(a),z=N/i,E=Math.sqrt(C.reduce((Y,ee)=>Y+Me(ee.at),0)),F=N>1e-4?P.clone().sub(a).normalize():new W(1,0);F.rotateAround(new W,(t()-.5)*.35);const $=Math.min(2,.7+1.5*z)*(.8+.4*t()),G=.5*(t()-.5),q=y(z)*(.82+.36*t())*(l.keep?1.15:1),te=new _(t()-.5,t()-.5,(t()-.5)*.5).normalize(),ae=l.keep?.9:5,me=this.throwAt+.25*z+.05*t(),se=Math.min(ae,.35/Math.max(E,.12)*(.6+.8*t()));for(const Y of C)this.pieces.push({line:Y,pane:l,c:P,at:new _,go:me,lag:.035+.09*Math.min(1,E/.6),v:new _(F.x*$-F.y*G,F.y*$+F.x*G,q),petal:new _(-F.y,F.x,0),open:Math.min(l.keep?.5:4,2.75/(.32*i)*Math.exp(-z/.32)),own:te,turn:se,pose:null})}}const f=e.flatMap(l=>l.poly.map((u,g)=>[u,l.poly[(g+1)%l.poly.length]])).filter(([l,u])=>!n(l,u)),M=f.map(([l,u])=>l.distanceTo(u)*Math.exp(-l.clone().add(u).multiplyScalar(.5).distanceTo(a)/i/.5)),w=M.reduce((l,u)=>l+u,0),S=()=>{let l=t()*w,u=0;for(;u<M.length-1&&(l-=M[u])>0;)u++;return f[u][0].clone().lerp(f[u][1],t())},b=l=>{const u=t()*Math.PI*2,g=l*Math.sqrt(t());return new W(a.x+Math.cos(u)*g,a.y+Math.sin(u)*g)},v=(l,u)=>l.applyAxisAngle(new _(t()-.5,t()-.5,t()-.5).normalize(),u*Math.sqrt(t())),p=l=>Math.abs(l.x)<o&&Math.abs(l.y)<r;for(let l=0,u=Math.min(ya[c?"tall":"wide"],Pe/2-this.pieces.length);l<u;l++){const g=t()<.25;let L=g?b(.2):S();p(L)||(L=b(.3));const C=L.distanceTo(a),P=C/i,N=C>1e-4?L.clone().sub(a).normalize():new W(1,0),z=Math.min(.05,Math.max(.012,.012*Math.pow(Math.max(t(),.001),-.6))),E=t()*Math.PI*2,F=[0,1,2].map(q=>{const te=E+(q+.55*(t()-.5))*Math.PI*2/3,ae=z*(.55+.6*t());return new W(Math.cos(te)*ae,Math.sin(te)*ae)}),$=dt(F),G=1.2+1.8*t();this.pieces.push({line:{at:F.map(q=>q.sub($)),kind:[Ue,Ue,Ue]},pane:null,c:new W,at:new _(L.x,L.y,0),go:this.throwAt+(g?.03*t():.25*P+.06*t()),lag:0,v:v(new _(N.x*G,N.y*G,y(P)*(1.1+.6*t())),.44),petal:new _(0,0,1),open:0,own:new _(t()-.5,t()-.5,t()-.5).normalize(),turn:Math.min(16,Math.max(5,.25/z)),pose:new Ze(t()-.5,t()-.5,t()-.5,t()-.5).normalize()})}const A=ga[c?"tall":"wide"],m=new Float32Array(A*4),x=new Float32Array(A*4),k=new Float32Array(A*3),R=new Float32Array(A*3);for(let l=0;l<A;l++){const u=t()<.4;let g=u?b(.12):S();p(g)||(g=b(.3));const L=g.distanceTo(a),C=L>1e-4?g.clone().sub(a).normalize():new W(1,0),P=v(new _(0,0,u?5+7*t():3+4*t()),.61);m.set([g.x,g.y,this.throwAt+(u?.03*t():.25*L/i+.06*t()),.18+.17*t()],l*4),x.set([t()*Math.PI*2,6+14*t(),1.5+2.5*t(),1.2+1.4*t()],l*4),k.set(P.toArray(),l*3),R.set([C.x*.15,C.y*.15,.6+1.6*t()],l*3)}this.dust&&(this.scene.remove(this.dust),this.dust.geometry.dispose());const T=new sa;T.instanceCount=A,T.setAttribute("position",new le(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),T.setIndex([0,1,2,0,2,3]),T.setAttribute("iAt",new Ge(m,4)),T.setAttribute("iLook",new Ge(x,4)),T.setAttribute("iFast",new Ge(k,3)),T.setAttribute("iSlow",new Ge(R,3)),this.dust=new ue(T,this.dustMaterial),this.dust.frustumCulled=!1,this.dust.renderOrder=1,this.scene.add(this.dust)}stand(e,a,s){const t=Math.max(0,a-e.go),c=this.v,o=this.q,r=e.lag>0?t-e.lag*(1-Math.exp(-t/e.lag)):1.6*(1-Math.exp(-t/1.6)),i=e.lag>0?.3*r*r:.3*t*t;let n=e.at.x,y=e.at.y,f=0;if(e.pane){const M=e.pane,w=this.knockOf(a,M.late);o.setFromAxisAngle(M.axis,M.tilt*w),c.set(e.c.x-M.c.x,e.c.y-M.c.y,this.thick/2).applyQuaternion(o),n=M.c.x+c.x,y=M.c.y+c.y,f=M.deep*w-this.thick/2+c.z,e.at.set(n,y,f),this.q2.setFromAxisAngle(e.petal,e.open*r),o.premultiply(this.q2)}else o.copy(e.pose);return this.q2.setFromAxisAngle(e.own,e.turn*(e.lag>0?r:t)),o.premultiply(this.q2),n+=e.v.x*r,y+=e.v.y*r-i,f+=e.v.z*r,c.set(1,0,0).applyQuaternion(o),s[0]=c.x,s[3]=c.y,s[6]=c.z,c.set(0,1,0).applyQuaternion(o),s[1]=c.x,s[4]=c.y,s[7]=c.z,s[2]=n-s[0]*e.c.x-s[1]*e.c.y,s[5]=y-s[3]*e.c.x-s[4]*e.c.y,s[8]=f-s[6]*e.c.x-s[7]*e.c.y,{z:f,rest:e.pane?e.at.z:0}}seen(e,a,s){for(let t=0;t<3;t++){const c=(t===2?1:0)-e[6+t]/this.lens;e[t]=e[t]*s/2+c*a/2,e[3+t]=e[3+t]*s/2+c*s/2,e[6+t]=c}}undone(e,a,s){const t=this.inv,[c,o,r,i,n,y,f,M,w]=e;t[0]=n*w-y*M,t[1]=r*M-o*w,t[2]=o*y-r*n,t[3]=y*f-i*w,t[4]=c*w-r*f,t[5]=r*i-c*y,t[6]=i*M-n*f,t[7]=o*f-c*M,t[8]=c*n-o*i;const S=1/Math.max(Math.abs(t[6]*e[2]/e[8]+t[7]*e[5]/e[8]+t[8]),1e-9);for(let b=0;b<3;b++)for(let v=0;v<3;v++)this.data[(s*Ke+a+b)*4+v]=t[b*3+v]*S}draw(e,a,s,t,c,o){const{data:r,one:i,two:n}=this,y=this.corner.array,f=this.order.array,M=[];for(const u of this.pieces){if(!u.pane&&t<=u.go)continue;const{z:g}=this.stand(u,t,i),L=this.lens/(this.lens-g);L>0&&L<pt&&g<this.lens-.3&&M.push({s:u,z:g,side:!1},{s:u,z:g-this.thick,side:!0})}M.sort((u,g)=>u.z-g.z);let w=0,S=0,b=0;const v=[],p=[],A=[],m=[],x=[],k=[],R=this.lens,T=this.thick;for(const{s:u,side:g}of M){const{z:L,rest:C}=this.stand(u,t,i),P=this.lens/(this.lens-L);let N=i[3]*i[7]-i[6]*i[4],z=i[6]*i[1]-i[0]*i[7],E=i[0]*i[4]-i[3]*i[1];const F=N,$=z,G=E;E<0&&(N=-N,z=-z,E=-E),this.stand(u,t-Ot,n),this.seen(i,c,o),this.seen(n,c,o);const q=u.line.at.length;let te=!0,ae=0,me=0,se=0,Y=0;const ee=[],he=[],U=[],we=[];for(let h=0;h<q;h++){const D=u.line.at[h],I=i[6]*D.x+i[7]*D.y+i[8],B=n[6]*D.x+n[7]*D.y+n[8];if(I<.06||B<.06){te=!1;break}v[h]=(i[0]*D.x+i[1]*D.y+i[2])/I,p[h]=(i[3]*D.x+i[4]*D.y+i[5])/I;const oe=I+G*T/R;U[h]=(v[h]*I-F*T*o/2+G*T/R*c/2)/oe-v[h],we[h]=(p[h]*I-$*T*o/2+G*T/R*o/2)/oe-p[h],ee[h]=(n[0]*D.x+n[1]*D.y+n[2])/B,he[h]=(n[3]*D.x+n[4]*D.y+n[5])/B,ae+=v[h]/q,me+=p[h]/q,se+=(v[h]-ee[h])/q,Y+=(p[h]-he[h])/q}if(!te)continue;const ie=It*o*Math.abs(P-1),O=Math.hypot(se,Y),de=O>.001?se/O:1,Te=O>.001?Y/O:0;let Se=1e9,Re=-1e9,De=1e9,J=-1e9,Q=1e9,j=-1e9,xe=1e9,tt=-1e9;for(let h=0;h<q;h++){const D=v[h]*de+p[h]*Te,I=p[h]*de-v[h]*Te;Se=Math.min(Se,D),Re=Math.max(Re,D),De=Math.min(De,I),J=Math.max(J,I),Q=Math.min(Q,v[h]),j=Math.max(j,v[h]),xe=Math.min(xe,p[h]),tt=Math.max(tt,p[h])}const Oe=O+2*ie+2;if(j<-Oe||tt<-Oe||Q>c+Oe||xe>o+Oe)continue;const H=w*Ke*4,jt=u.pane?Math.min(1,Math.max(0,(L-C)/.45)):1,Kt=(1-Ve(3.2,pt,P))*(u.pane?1:Ve(0,.02,t-u.go))*(t<=u.go&&u.pane?1:St((Re-Se)/(1+2*ie+O))*St((J-De)/(1+2*ie)));this.undone(i,0,w),this.undone(n,3,w);const xt=u.pane?this.knockOf(t,u.pane.late):0;r[H+3]=jt,r[H+7]=Kt,r[H+11]=u.pane?1:0,r[H+15]=ie,r[H+19]=P,r[H+23]=t>u.go?u.turn+u.open:0,r[H+24]=N,r[H+25]=z,r[H+26]=E,r[H+27]=q,r[H+28]=(u.pane?.shift.x??0)*xt,r[H+29]=(u.pane?.shift.y??0)*xt,r[H+30]=this.thick*P*o/2*(u.pane?1:.6),r[H+31]=0;const Le=t-(u.go-.03);for(let h=0;h<q;h++){const D=(h+1)%q,I=v[D]-v[h],B=p[D]-p[h],oe=Math.max(Math.hypot(I,B),1e-4);let K=-B/oe,V=I/oe;K*(ae-v[h])+V*(me-p[h])<0&&(K=-K,V=-V);const Fe=Math.abs((v[h]+v[D]-ee[h]-ee[D])*.5*K+(p[h]+p[D]-he[h]-he[D])*.5*V),ve=1+2*ie+Fe,re=u.line.kind[h],gt=re===$e||re===je?0:re===Ue?.7:Le>0?.7*Ve(0,.03,Le)-1.5*(1-Ve(0,.008,Le)):-1.5;k[h]=re===je||re===We&&Le<=0||re===$e?0:Math.max(0,-((U[h]+U[D])*K+(we[h]+we[D])*V)/2),r[H+(wt+(h>>2))*4+(h&3)]=k[h],A[h]=K,m[h]=V,x[h]=ve/2+1-Math.min(gt,0)+(g?k[h]:0);const Ie=H+(8+h)*4;r[Ie]=K,r[Ie+1]=V,r[Ie+2]=-(K*v[h]+V*p[h])-gt,r[Ie+3]=re===je?-.001:re===$e||re===We&&Le<=0?-ve:ve}const yt=S,at=(h,D)=>{y[S*3]=h/c*2-1,y[S*3+1]=D/o*2-1,y[S*3+2]=w*2+(g?1:0),S++};for(let h=0;h<q;h++){const D=(h+q-1)%q,I=x[D],B=x[h],oe=A[D]*m[h]-m[D]*A[h];at(v[h]-A[D]*I,p[h]-m[D]*I);let K=(I*m[h]-B*m[D])/oe,V=(B*A[D]-I*A[h])/oe;const Fe=Math.hypot(K,V),ve=3*Math.max(I,B);Math.abs(oe)>.001?Fe>ve&&(K*=ve/Fe,V*=ve/Fe):(K=A[h]*B,V=m[h]*B),at(v[h]-K,p[h]-V),at(v[h]-A[h]*B,p[h]-m[h]*B)}for(let h=yt+1;h<S-1;h++)f[b++]=yt,f[b++]=h,f[b++]=h+1;w++}this.geometry.setDrawRange(0,b),this.corner.needsUpdate=!0,this.order.needsUpdate=!0,this.table.needsUpdate=!0,this.shards.visible=b>0,this.dust&&(this.dust.visible=t<Gt);const l=this.material.uniforms;l.tSheet.value=a,l.tUnder.value=s,l.uRes.value.set(c,o),l.uSheetTall.value=o,this.dustMaterial.uniforms.uRes.value.set(c,o),this.dustMaterial.uniforms.uTime.value=t,e.render(this.scene,this.camera)}dispose(){this.geometry.dispose(),this.dust?.geometry.dispose(),this.material.dispose(),this.dustMaterial.dispose(),this.table.dispose()}}const ge=.014,Bt=30,Rt=1/Math.tan(Bt/2*Math.PI/180),Dt=.9,Sa=14,Ra=.7,Da=.24,La=.035,Ye=.7,Lt=(d,e)=>{const a=d-Da-e;return a<=0?0:1-Math.exp(-a/La)+.08*Math.min(a,2)},Fa=2.3,Ca=.08,Ea=1/48,za=6,st=[.745,.38],Ua=`
 attribute float aFace,aEdge,aCrack;
 attribute vec2 aShift;
 uniform float uKnock;
 varying vec2 vRest,vShift;
 varying vec3 vN;
 varying float vFace,vEdge,vCrack;
 void main(){
  vRest=position.xy;vFace=aFace;vEdge=aEdge;vCrack=aCrack;vShift=aShift*uKnock;
  vN=normalize(mat3(modelMatrix)*normal);
  gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.0);
 }
`,Pa=`
 uniform sampler2D tSheet,tUnder;
 uniform vec2 uRes;
 uniform float uAspect,uPx,uTime,uWeight,uRefract;
 varying vec2 vRest,vShift;
 varying vec3 vN;
 varying float vFace,vEdge,vCrack;
 void main(){
  vec2 uv=vec2(vRest.x/uAspect*.5+.5,vRest.y*.5+.5);
  vec3 L=normalize(vec3(-.35,.5,.8));
  vec3 col;
  if(vFace<.5){
   // the crack along this edge: come here, and opened by a hair
   float since=uTime-vCrack,open=${Ra.toFixed(2)}*uPx*smoothstep(0.0,.04,since);
   if(vEdge<open)discard;
   // what the piece holds, bent by its tilt; the colours part a little toward the broken edge
   // (bent by its tilt, as far as a thin glass bends: a piece turned edge-on does not smear the world across itself)
   vec2 tilt=vN.xy*uRefract;tilt*=min(1.0,.07/max(length(tilt),1e-4));
   vec2 bend=tilt*vec2(1.0/uAspect,1.0)+vShift;
   float edge=1.0-smoothstep(0.0,9.0*uPx,vEdge-open);
   vec2 part=bend*(.02+.05*edge);
   col=vec3(texture2D(tSheet,uv-bend-part).r,texture2D(tSheet,uv-bend).g,texture2D(tSheet,uv-bend+part).b);
   // the glass face toward the lamp a shade brighter; its broken edge catches the light
   col*=.96+.06*max(dot(vN,L),0.0)/L.z;
   float rim=(1.0-smoothstep(0.0,1.6*uPx,vEdge-open))*step(0.0,since);
   col=mix(col,vec3(1.0),.22*rim);
  }else{
   // the broken side of the glass: the world behind seen through it, brightened at the glancing edge
   vec3 behind=texture2D(tUnder,gl_FragCoord.xy/uRes).rgb;
   col=mix(texture2D(tSheet,uv).rgb,behind,.5)*1.08;
  }
  gl_FragColor=vec4(col*uWeight,uWeight);
 }
`,qa="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}",_a=`
 varying vec2 vUv;
 uniform sampler2D tUnder,tLayer,tSheet;
 uniform float uHasUnder;
 void main(){
  vec4 s=texture2D(tLayer,vUv);
  vec3 world=uHasUnder>.5?texture2D(tUnder,vUv).rgb:texture2D(tSheet,vUv).rgb;
  gl_FragColor=vec4(world*(1.0-min(s.a,1.0))+s.rgb,1.0);
 }
`;function Wa(d){let e=d>>>0;return()=>{e=e+1831565813>>>0;let a=e;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296}}const Na=(d,e,a)=>{const s=Math.min(1,Math.max(0,(a-d)/(e-d)));return s*s*(3-2*s)};function Oa(d,e,a){const s=[[1,0,e],[-1,0,e],[0,1,a],[0,-1,a]];let t=d;for(const[c,o,r]of s){const i=[];for(let n=0;n<t.length;n++){const y=t[n],f=t[(n+1)%t.length],M=c*y.x+o*y.y-r,w=c*f.x+o*f.y-r;M<=0&&i.push(y),(M<0&&w>0||M>0&&w<0)&&i.push(y.clone().lerp(f,M/(M-w)))}if(t=i,t.length<3)return[]}return t}class Ia{camera=new Nt(Bt,1,.05,20);scene=new Ae;flat=new Ae;ortho=new et(-1,1,1,-1,0,1);material=new Z({vertexShader:Ua,fragmentShader:Pa,side:ht,depthTest:!0,depthWrite:!0,blending:_t,blendEquation:lt,blendSrc:ke,blendDst:ke,blendEquationAlpha:lt,blendSrcAlpha:ke,blendDstAlpha:ke,uniforms:{tSheet:{value:null},tUnder:{value:null},uRes:{value:new W(1,1)},uAspect:{value:1.6},uPx:{value:.002},uTime:{value:0},uWeight:{value:1},uRefract:{value:Dt},uKnock:{value:0}}});layMaterial=new Z({vertexShader:qa,fragmentShader:_a,depthTest:!1,depthWrite:!1,blending:_e,uniforms:{tUnder:{value:null},tLayer:{value:null},tSheet:{value:null},uHasUnder:{value:1}}});shards=[];key="";flight=new Ta(Rt,ge,Dt,Ye,Lt,st);q=new Ze;v=new _;one=new _(1,1,1);back=new ct;constructor(){const e=new ue(new Ne(2,2),this.layMaterial);e.frustumCulled=!1,this.flat.add(e)}async compile(e){this.build(1.6,.45,.34,[-.305,-.054,.051,.166]),await fe(e,this.scene,this.camera),await fe(e,this.flat,this.ortho),await this.flight.compile(e)}build(e,a,s,t){const c=[e.toFixed(3),a.toFixed(3),s.toFixed(3)].join();if(c===this.key)return;this.key=c;for(const m of this.shards)this.scene.remove(m.mesh),m.mesh.geometry.dispose();const o=Wa(20261220),r=new W((st[0]-.5)*2*e,(st[1]-.5)*2),i=15,n=[.045,.13,.28,.5,.82,1.3,2,3.1,4.4],y=o()*Math.PI*2,f=Array.from({length:i},(m,x)=>y+(x+.7*(o()-.5))*Math.PI*2/i),M=(m,x)=>{const k=(m%i+i)%i,R=f[k]+(m>=i?Math.PI*2:0)+.08*(o()-.5)*(x>0?1:0),T=n[x]*(.88+.24*o());return new W(r.x+Math.cos(R)*T*1.1,r.y+Math.sin(R)*T)},w=Array.from({length:i+1},(m,x)=>n.map((k,R)=>M(x,R)));for(let m=0;m<n.length;m++)w[i][m]=w[0][m];const S=[];for(let m=0;m<i;m++){S.push([r.clone(),w[m][0],w[m+1][0]]);let x=0;for(let k=1;k<n.length;k++){if(k<n.length-1&&k>1&&o()<.35)continue;const R=w[m].slice(x,k+1),T=w[m+1].slice(x,k+1).reverse(),l=[...R,...T];k-x===1&&o()<.3?(S.push([w[m][x],w[m][k],w[m+1][k]]),S.push([w[m][x],w[m+1][k],w[m+1][x]])):S.push(l),x=k}}const b=(m,x)=>new W((m-.5)*2*e,(x-.5)*2),v=[b(a+t[0]*s/e,.07),b(a-.15*s/e,.44+.75*s),b(a+.25*s/e,.44+.6*s)],p=e+.01,A=1.01;this.shards=[];for(const m of S){const x=Oa(m,p,A);if(x.length<3)continue;const k=x.reduce((E,F)=>E.add(F),new W).multiplyScalar(1/x.length),R=new W((o()-.5)*.05,(o()-.5)*.05),T=new ue(this.geometry(x,k,r,p,A,R),this.material);T.matrixAutoUpdate=!1,T.frustumCulled=!1,this.scene.add(T);const l=x.reduce((E,F,$)=>{const G=x[($+1)%x.length];return E+F.x*G.y-G.x*F.y},0)/2,u=1-Math.min(1,Math.sqrt(Math.abs(l))/.6),g=k.distanceTo(r),L=g>1e-4?k.clone().sub(r).normalize():new W(1,0),C=o()*Math.PI*2,P=E=>x.every((F,$)=>{const G=x[($+1)%x.length];return(G.x-F.x)*(E.y-F.y)-(G.y-F.y)*(E.x-F.x)>=0});o(),o();const N=(.035+.05*o())*(1+1.6*u),z=.01+.05*o()*(1+u);o(),o(),o(),this.shards.push({mesh:T,poly:x,c:k,d:g,dir:L,shift:R,axis:new _(Math.cos(C),Math.sin(C),0),tilt:N,deep:z,late:.04*o(),keep:v.some(P)})}this.flight.build(this.shards,r,e)}geometry(e,a,s,t,c,o){const r=[],i=[],n=[],y=[],f=[],M=[],w=(v,p,A,m,x,k,R)=>{r.push(v,p,A),i.push(...m),n.push(x),y.push(k),f.push(R),M.push(o.x,o.y)},S=v=>Math.abs(Math.abs(v.x)-t)<1e-4||Math.abs(Math.abs(v.y)-c)<1e-4;for(let v=0;v<e.length;v++){const p=e[v],A=e[(v+1)%e.length],m=A.clone().sub(p),x=Math.max(m.length(),1e-6),k=Math.abs(m.x*(a.y-p.y)-m.y*(a.x-p.x))/x,R=S(p)&&S(A)&&(Math.abs(p.x-A.x)<1e-4||Math.abs(p.y-A.y)<1e-4),T=R?1e9:p.clone().add(A).multiplyScalar(.5).distanceTo(s)/Sa,l=R?1e3:0;w(a.x,a.y,0,[0,0,1],0,k+l,T),w(p.x,p.y,0,[0,0,1],0,l,T),w(A.x,A.y,0,[0,0,1],0,l,T);const u=[m.y/x,-m.x/x,0];w(p.x,p.y,0,u,1,1,0),w(A.x,A.y,0,u,1,1,0),w(p.x,p.y,-ge,u,1,1,0),w(A.x,A.y,0,u,1,1,0),w(A.x,A.y,-ge,u,1,1,0),w(p.x,p.y,-ge,u,1,1,0)}const b=new Wt;return b.setAttribute("position",new le(new Float32Array(r),3)),b.setAttribute("normal",new le(new Float32Array(i),3)),b.setAttribute("aFace",new le(new Float32Array(n),1)),b.setAttribute("aEdge",new le(new Float32Array(y),1)),b.setAttribute("aCrack",new le(new Float32Array(f),1)),b.setAttribute("aShift",new le(new Float32Array(M),2)),b}place(e){for(const a of this.shards){const s=Lt(e,a.late);a===this.shards[0]&&(this.material.uniforms.uKnock.value=s),this.q.setFromAxisAngle(a.axis,a.tilt*s),a.mesh.matrix.compose(this.v.set(a.c.x,a.c.y,a.deep*s-ge/2),this.q,this.one).multiply(this.back.makeTranslation(-a.c.x,-a.c.y,ge/2)),a.mesh.matrixWorldNeedsUpdate=!0}}revealed(e){return Na(Ye,Ye+.75,e)}draw(e,a,s,t,c,o,r,i,n,y,f,M){const w=i/n;if(this.build(w,y,f,M),o>Ye){const R=e.autoClear,T=e.getRenderTarget(),l=e.getClearColor(new ut),u=e.getClearAlpha();e.autoClear=!1,e.setRenderTarget(s),e.setClearColor(0,0),e.clear(!0,!0,!1),r||this.flight.draw(e,t,c??t,o,i,n),this.lay(e,a,s,t,c),e.autoClear=R,e.setRenderTarget(T),e.setClearColor(l,u);return}const S=this.camera;S.aspect=w,S.position.set(0,0,Rt),S.lookAt(0,0,0);const b=this.material.uniforms;b.tSheet.value=t,b.tUnder.value=c??t,b.uRes.value.set(i,n),b.uAspect.value=w,b.uPx.value=2/n;const v=r?1:za;b.uWeight.value=1/v;const p=e.autoClear,A=e.getRenderTarget(),m=e.getClearColor(new ut),x=e.getClearAlpha();e.setRenderTarget(s),e.autoClear=!1,e.setClearColor(0,0),e.clear(!0,!0,!1);const k=[[.25,-.17],[-.33,.08],[.08,.42],[-.08,-.42],[.42,.25],[-.42,-.25]];for(let R=0;R<v;R++){const T=Math.max(0,o-Ea*(R+.5)/v);this.place(T),b.uTime.value=T,v>1?S.setViewOffset(i,n,k[R][0],k[R][1],i,n):S.clearViewOffset(),S.updateProjectionMatrix(),e.clear(!1,!0,!1),e.render(this.scene,S)}S.clearViewOffset(),this.lay(e,a,s,t,c),e.autoClear=p,e.setRenderTarget(A),e.setClearColor(m,x)}lay(e,a,s,t,c){const o=this.layMaterial.uniforms;o.tLayer.value=s.texture,o.tUnder.value=c,o.tSheet.value=t,o.uHasUnder.value=c?1:0,e.setRenderTarget(a),e.render(this.flat,this.ortho)}dispose(){for(const e of this.shards)e.mesh.geometry.dispose();this.material.dispose(),this.layMaterial.dispose(),this.flight.dispose()}}const ne={wide:23.369,tall:14.5641,foot:[.57365,.0357],height:13.524,day:"/relay/textures/stage/tree-day.webp",back:"/relay/textures/stage/tree-back.webp"},$t=`
 uniform float uDay,uLampI,uTime,uMist;
 uniform vec3 uLamp,uEye,uLampTint;
`,Ga="varying vec2 vNdc;void main(){vNdc=position.xy;gl_Position=vec4(position.xy,1.0,1.0);}",Ha=`
 ${$t}
 varying vec2 vNdc;
 uniform mat4 uInverse,uShadowMatrix;
 uniform sampler2D tShadow,tNoise;
 uniform vec2 uShadowTexel;uniform float uSoft,uWalker,uHalo;
 float grain(vec2 p){return texture2D(tNoise,p).r;}
 float lit(vec3 P){
  vec4 s=uShadowMatrix*vec4(P,1.0);
  if(s.x<0.0||s.x>1.0||s.y<0.0||s.y>1.0||s.z>1.0)return 1.0;
  // the farther the shadow has travelled from what throws it, the softer it lies
  float spread=uSoft*(1.0+.09*min(length(P.xz),60.0));
  float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,sum=0.0;
  for(int i=0;i<16;i++){
   float t=(float(i)+.5)/16.0,r=sqrt(t)*spread,w=a+float(i)*2.39996;
   float d=texture2D(tShadow,s.xy+vec2(cos(w),sin(w))*r*uShadowTexel).r;
   sum+=step(s.z-.0012,d);
  }
  return sum/16.0;
 }
 // the night: black, a mist low over the plain, and what of it the lamp lights
 vec3 nightSky(vec3 d,vec3 toLamp){
  float facing=max(dot(d,toLamp),0.0);
  // (the mist is not even: it hangs in banks, large and small, and drifts)
  float mist=grain(d.xy*vec2(1.6,3.2)+vec2(uMist*.004,0.0))*.45+grain(d.xy*vec2(4.0,7.0)-vec2(uMist*.007,0.0))*.33+grain(d.xy*vec2(11.0,17.0)+vec2(uMist*.011,uMist*.003))*.22;
  float low=exp(-max(d.y,0.0)*9.0);
  // The lamp itself is not seen through it until it flares: only the mist it lights, far round it.
  float halo=pow(facing,uHalo),wide=pow(facing,uHalo*.22),core=pow(facing,60000.0)*smoothstep(.7,3.0,uLampI);
  float banks=smoothstep(.22,.78,mist);
  // (lit mist is browner than the lamp that lights it: the blue of the light is the first to be lost in it)
  vec3 sepia=uLampTint*vec3(1.0,.80,.55);
  return vec3(.0030,.0026,.0022)+sepia*(low*.008*(.4+mist)+(halo*(.030+.26*banks*banks)+wide*(.003+.024*banks))*uLampI)+uLampTint*core*uLampI*2.2;
 }
 void main(){
  vec4 far=uInverse*vec4(vNdc,1.0,1.0);
  vec3 dir=normalize(far.xyz/far.w-uEye),toLamp=normalize(uLamp-uEye);
  float facing=max(dot(dir,toLamp),0.0);
  vec3 col;
  if(dir.y>=0.0){
   // ── the sky ──
   vec3 day=vec3(.925,.925,.92)-vec3(.02)*smoothstep(.0,.5,dir.y);
   day+=uLampTint*max(uLampI-1.0,0.0)*(pow(facing,uHalo)*.35+pow(facing,26000.0)*2.0);
   col=uDay>.5?day:nightSky(dir,toLamp);
  }else{
   // ── the plain ──
   float reach=uEye.y/-dir.y;vec3 P=uEye+dir*reach;
   float seen=lit(P);
   vec3 L=normalize(uLamp-P);
   // it is wet: the lamp lies on it as a path drawn out toward the eye
   vec3 off=reflect(dir,vec3(0.0,1.0,0.0))-L;
   float wide=mix(1.0,.03,clamp(uLampI/12.0,0.0,1.0));
   float path=exp(-(off.x*off.x*1500.0+off.y*off.y*26.0)*wide);
   if(uDay>.5){
    // by day it is white, greyer where it runs out under the sky, and what stands on it weighs on it a little
    // (seen from close to the ground, its far part is a band under the horizon: the shade of the air lies there)
    float away=exp(-15.0/reach);
    float foot=exp(-dot(P.xz,P.xz)/26.0)*.16+exp(-((P.x-uWalker)*(P.x-uWalker)+P.z*P.z)/.5)*.14;
    col=vec3(.915,.915,.91)*(1.0-away*.15)*(1.0-foot)*(.86+.14*seen)+uLampTint*max(uLampI-1.0,0.0)*seen*(max(L.y,0.0)*.6+path*.5);
   }else{
    vec3 wet=vec3(.0015)+uLampTint*uLampI*seen*(path*1.1+max(L.y,0.0)*.30);
    // the mist lies on the plain and takes it, the farther the more
    col=mix(wet,nightSky(normalize(vec3(dir.x,.002,dir.z)),toLamp),1.0-exp(-reach*.0085));
   }
  }
  gl_FragColor=vec4(col,0.0);
 }
`,Ft="varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.0);}",Ba=`
 ${$t}
 uniform sampler2D tDay,tBack,tNoise;
 varying vec2 vUv;
 void main(){
  // its leaves are never quite still: a breath passes over the crown, none over the trunk
  vec2 q=vUv*vec2(3.1,2.2);
  vec2 stir=(vec2(texture2D(tNoise,q+vec2(uTime*.07,uTime*.04)).r,texture2D(tNoise,q+vec2(.37-uTime*.05,.61+uTime*.06)).r)-.5)*.0022*smoothstep(.30,.55,vUv.y);
  vec4 t=texture2D(tDay,vUv+stir);
  if(t.a<.02)discard;
  vec3 day=pow(t.rgb,vec3(2.2));
  // (the leafy side is slate, near black in its depths; the last leaves of the bare side keep their rust)
  float slate=smoothstep(-.004,.012,day.b-day.r);
  day=mix(day,mix(day,vec3(dot(day,vec3(.2126,.7152,.0722))),.35)*.90,slate);
  // the lamp behind comes through the thin of the crown and catches the round of every limb
  vec3 back=pow(texture2D(tBack,vUv+stir).rgb,vec3(2.2));
  gl_FragColor=vec4(mix(vec3(.0012),day,uDay)+uLampTint*back*uLampI*.06,t.a);
 }
`,$a="uniform sampler2D tDay;varying vec2 vUv;void main(){if(texture2D(tDay,vUv).a<.5)discard;gl_FragColor=vec4(1.0);}",be=[1536,768];class ja{scene=new Ae;shared={uDay:{value:0},uLampI:{value:.3},uTime:{value:0},uMist:{value:0},uLamp:{value:new _(2.5,2.6,-60)},uEye:{value:new _},uLampTint:{value:new _(1,.74,.4)}};envMaterial;treeMaterial;treeDepth;tree;figure=null;env;plates=[];shadow=new ia(be[0],be[1],{depthBuffer:!0,depthTexture:new oa(be[0],be[1],ra)});lampCamera=new et(-17.5,17.5,8.6,-8.6,1,220);shadowMatrix=new ct;inverse=new ct;height=ne.height;constructor(e){this.envMaterial=new Z({vertexShader:Ga,fragmentShader:Ha,depthTest:!1,depthWrite:!1,blending:_e,uniforms:{...this.shared,uInverse:{value:this.inverse},uShadowMatrix:{value:this.shadowMatrix},tShadow:{value:this.shadow.depthTexture},tNoise:e,uShadowTexel:{value:[1/be[0],1/be[1]]},uSoft:{value:2},uWalker:{value:0},uHalo:{value:400}}}),this.env=new ue(new Ne(2,2),this.envMaterial),this.env.frustumCulled=!1,this.env.renderOrder=-10;const a={...this.shared,tDay:{value:null},tBack:{value:null},tNoise:e};this.treeMaterial=new Z({vertexShader:Ft,fragmentShader:Ba,uniforms:a,side:ht,...ua}),this.treeDepth=new Z({vertexShader:Ft,fragmentShader:$a,uniforms:a,side:ht});const s=new Ne(ne.wide,ne.tall);s.translate((.5-ne.foot[0])*ne.wide,(.5-ne.foot[1])*ne.tall,0),this.tree=new ue(s,this.treeMaterial),this.tree.frustumCulled=!1,this.scene.add(this.env,this.tree)}async compile(e,a){const[s,t,c]=await Promise.all([Mt(ne.day),Mt(ne.back),da.load()]);this.figure=c,c.root.rotation.y=Math.PI/2,this.scene.add(c.root),s.anisotropy=4;for(const o of[s,t])await na(e,o),this.plates.push(o);this.treeMaterial.uniforms.tDay.value=s,this.treeMaterial.uniforms.tBack.value=t,await fe(e,this.scene,a),this.swap(!0),await fe(e,this.scene,this.lampCamera),this.swap(!1)}swap(e){this.tree.material=e?this.treeDepth:this.treeMaterial,this.env.visible=!e}draw(e,a,s,t,c,o,r){const i=this.shared;i.uTime.value=t,i.uEye.value.copy(a.position);const n=this.figure;if(n){n.root.position.set(c,0,.6),n.walking(o);const w=n.uniforms;w.uTime.value=t,w.uWind.value=.5+.35*Math.sin(t*.9)+.15*Math.sin(t*2.3),w.uColour.value.setRGB(.0012+(.016-.0012)*i.uDay.value,.0012+(.016-.0012)*i.uDay.value,.0012+(.018-.0012)*i.uDay.value)}const y=i.uLamp.value,f=this.scratch.set(3.5,this.height*.47,0),M=this.fall.set(3.5,0,0).sub(y).normalize();this.lampCamera.position.copy(f).addScaledVector(M,-110),this.lampCamera.up.set(0,1,0),this.lampCamera.lookAt(f),this.lampCamera.updateMatrixWorld(!0),this.lampCamera.updateProjectionMatrix(),this.shadowMatrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(this.lampCamera.projectionMatrix).multiply(this.lampCamera.matrixWorldInverse),this.envMaterial.uniforms.uSoft.value=r,this.envMaterial.uniforms.uWalker.value=c,this.envMaterial.uniforms.uHalo.value=420*Math.pow(.0016,Math.min(1,i.uLampI.value/16)),this.inverse.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).invert(),this.swap(!0),e.setRenderTarget(this.shadow),e.clear(),e.render(this.scene,this.lampCamera),this.swap(!1),e.setRenderTarget(s),e.clear(),e.render(this.scene,a)}scratch=new _;fall=new _;dispose(){this.tree.geometry.dispose(),this.figure?.dispose(),this.env.geometry.dispose();for(const e of[this.envMaterial,this.treeMaterial,this.treeDepth])e.dispose();for(const e of this.plates)e.dispose();this.shadow.depthTexture?.dispose(),this.shadow.dispose()}}const it="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}",Ka=`
 varying vec2 vUv;
 uniform sampler2D tWorld;uniform vec2 uLampUv;uniform float uHorizon;
 void main(){
  const int N=44;
  vec2 stride=(uLampUv-vUv)*(.94/float(N));
  float jitter=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  vec2 uv=vUv+stride*jitter;vec3 sum=vec3(0.0);float weight=1.0;
  for(int i=0;i<N;i++){
   vec4 s=texture2D(tWorld,uv);
   sum+=min(s.rgb,vec3(6.0))*(1.0-s.a)*step(uHorizon,uv.y)*weight;
   weight*=.972;uv+=stride;
  }
  gl_FragColor=vec4(sum/float(N),1.0);
 }
`,Va=`
 varying vec2 vUv;
 uniform sampler2D tWorld,tRays,tNoise;
 uniform float uAspect,uStroke,uSince,uWet,uReveal,uFill,uRing,uRingScale,uOpen,uRays,uVeil,uSpill,uGleam,uHairs,uTime,uFilm,uWhite;
 uniform vec2 uCentre,uGlowTexel;uniform float uDebug;
 const float TURN=6.28318530718,LAPS=1.02,START=-.24,BAND=.19;
 float grain(vec2 p){return texture2D(tNoise,p).r;}
 // (the brush's hairs are finer than a texture keeps, so their noise is worked out, not looked up)
 float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),f.x),mix(hash(i+vec2(0.0,1.0)),hash(i+vec2(1.0,1.0)),f.x),f.y);}
 // The hand, as in the owner's picture. The brush comes down already moving,
 // on the right of the ring: at first only the tips of a few hairs draw. By
 // the bottom it is pressed and full, and stays so up the left side and over
 // the top; from there it runs dry, down to single hairs by the time it is
 // back on the right, where it leaves the paper still flying. Along the
 // stroke (s from 0 to 1): how hard it is pressed, how dry it runs, how far
 // from the centre it is (no hand draws a true circle).
 float pressOf(float s){return mix(.45,1.0,smoothstep(0.0,.18,s))*mix(1.0,.82,smoothstep(.66,.90,s))*mix(1.0,.72,smoothstep(.92,1.0,s));}
 float dryOf(float s){return mix(.78,.20,smoothstep(0.0,.20,s))+.04*smoothstep(.20,.55,s)+.19*smoothstep(.62,.78,s)+.20*smoothstep(.76,.88,s)+.18*smoothstep(.86,.97,s);}
 float radiusOf(float s){return uRing*(1.0+.022*sin(s*TURN+2.2)+.022*smoothstep(.8,1.0,s));}
 // gold leaf lies in flakes: each at its own small tilt, with a seam round it. x: which flake, y: how far from its seam
 vec2 flake(vec2 p){
  vec2 i=floor(p),f=fract(p);float best=8.0,next=8.0,id=0.0;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
   vec2 g=vec2(float(x),float(y)),o=vec2(hash(i+g),hash(i+g+17.3));
   float d=length(g+o-f);
   if(d<best){next=best;best=d;id=hash(i+g+5.1);}else if(d<next)next=d;
  }
  return vec2(id,next-best);
 }
 // what one lap of the stroke leaves at radius r: x ink, y place across the
 // band, z place along it, w how the paint's surface leans across the band
 vec4 lap(float s,float r){
  if(s<0.0||s>1.0)return vec4(0.0);
  float W=uRing*BAND*pressOf(s);
  if(W<1e-5)return vec4(0.0);
  float u=s*TURN*LAPS/BAND;
  // (the hand is not steady)
  float v=(r-radiusOf(s))/W+(vn(vec2(u*.55,7.0))-.5)*.09;
  if(abs(v)>1.5)return vec4(0.0,v,u,0.0);
  // the brush is bundles of hairs; each hair draws its own track and runs dry at its own places
  // (the hairs are not evenly spread)
  float h=v*.5*uHairs+vn(vec2(v*3.0+1.0,u*.21))*3.0;
  float bundle=vn(vec2(v*4.5+3.0,u*.28));
  float hair=vn(vec2(h+11.0,u*.75)),beside=vn(vec2(h+11.6,u*.75));
  float dash=vn(vec2(h*1.3+47.0,u*5.0));
  float track=bundle*.27+hair*.51+dash*.22;
  // the outer hairs carry less, and past the band only a stray one draws at all
  float dry=dryOf(s)+.20*pow(abs(v),4.0)+.5*smoothstep(.85,1.45,abs(v));
  float ink=smoothstep(dry-.03,dry+.03,track);
  // the head of the stroke: the hairs do not arrive together
  ink*=1.0-smoothstep(-.002,.002,s-uStroke+hash(vec2(floor(h),3.0))*.018+(1.0-bundle)*.012);
  // its foot: the hairs do not land together either
  ink*=smoothstep(0.0,.004,s-hash(vec2(floor(h),9.0))*.06);
  return vec4(ink,v,u,hair-beside);
 }
 // what the brush throws off as it runs dry and lifts: a dust of gold, fine, thick right by the last hairs
 // on their outer side and thinning away from them
 float dust(float s,float r){
  if(s<.58||s>1.0||s>uStroke)return 0.0;
  float v=(r-radiusOf(s))/(uRing*BAND),u=s*TURN*LAPS/BAND;
  // (it leaves the brush as the brush passes and flies outward, most of the way in a tenth of a second:
  // born: the second of the stroke at which the brush was here)
  float born=(sqrt(.3844+1.52*s)-.62)/.76*.5;
  float flown=1.0-exp(-max(uSince-born,0.0)*13.0);
  v=.3+(v-.3)/max(flown,.04);
  if(v<-.3||v>2.6)return 0.0;
  float thick=exp(-max(v-.35,0.0)*2.3)*smoothstep(.58,.82,s)*smoothstep(-.3,.3,v),sum=0.0;
  for(int o=0;o<2;o++){
   vec2 g=vec2(u,v)*(o==0?13.0:27.0),cell=floor(g)+float(o)*31.0,f=fract(g);
   if(hash(cell)<thick*.5){
    vec2 c=vec2(hash(cell+3.1),hash(cell+7.7))*.6+.2;
    float size=.10+.22*hash(cell+11.3)*hash(cell+2.9);
    sum+=smoothstep(size,size*.4,length(f-c))*(.4+.6*hash(cell+5.5));
   }
  }
  return sum;
 }
 vec3 goldOf(float t){
  vec3 deep=vec3(.060,.019,.002),amber=vec3(.50,.20,.012),pale=vec3(1.0,.64,.14);
  return t<.5?mix(deep,amber,smoothstep(0.0,.5,t)):mix(amber,pale,smoothstep(.5,1.0,t));
 }
 void main(){
  vec4 seen=texture2D(tWorld,vUv);
  // the lit air: the shafts, and far round them the glow of the mist they light
  vec3 air=texture2D(tRays,vUv).rgb,glow=vec3(0.0);
  for(int i=0;i<9;i++){
   vec2 o=vec2(float(i-i/3*3)-1.0,float(i/3)-1.0);
   glow+=textureLod(tRays,vUv+o*uGlowTexel,4.0).rgb*(2.0-abs(o.x))*(2.0-abs(o.y));
  }
  glow*=uVeil/16.0;
  vec3 world=seen.rgb+air*uRays+glow;
  // by night the eye is wide open: a light that grows does not clip, it crowds toward white
  world=mix(world,vec3(1.0)-exp(-world*1.25),uFilm);
  vec2 q=(vUv-uCentre)*vec2(uAspect,1.0)/uRingScale;
  float r=length(q),phi=atan(q.y,q.x);
  float first=fract((START-phi)/TURN)/LAPS,second=first+1.0/LAPS;
  vec4 a=lap(first,r),b=lap(second,r);
  bool over=b.x>.02;
  vec4 top=over?b:a;
  float ink=max(a.x,b.x),at=over?second:first;
  // ── gold leaf ──
  vec2 outward=q/max(r,1e-5);
  float c=dot(outward,vec2(cos(uGleam),sin(uGleam)));
  // laid by a brush, it shines where its tracks run across the light: broadly on the side the light comes from,
  // and again, less, most of the way round from there
  float cB=dot(outward,vec2(cos(uGleam+2.6),sin(uGleam+2.6)));
  float sheen=1.12*pow(max(c,0.0),1.5)+.80*pow(max(cB,0.0),1.7);
  // it lies in flakes, small; it has gone dull in patches, large; and every hair laid its own weight of it
  vec2 w=q/(uRing*BAND);
  vec2 leaf=flake(w*13.0+vec2(vn(w*2.3),vn(w*2.3+9.0))*1.4);
  float crinkle=leaf.x*.6+vn(w*29.0+7.0)*.4;
  float dull=grain(w*.055+.31);
  float streak=vn(vec2(top.y*uHairs*.5+5.0,top.z*.33));
  float value=(.07+.80*sheen+.22*dull)*(.66+.68*crinkle)*mix(.70,1.0,smoothstep(0.0,.09,leaf.y))*(.78+.44*streak);
  // (here and there a flake did not take, and the dark shows through as a pinhole)
  value*=1.0-.75*step(.93,hash(floor(w*38.0)+3.7))*step(.5,vn(w*6.0+2.0));
  // the middle of the brush lays it thickest
  value*=mix(.64,1.06,exp(-top.y*top.y*1.7));
  // every hair's track is a ridge with a lit side
  value+=top.w*c*.7;
  // and behind the brush it is still wet
  float wet=exp(-max(uStroke-at,0.0)*26.0)*uWet;
  value+=wet*.30;
  vec3 gold=goldOf(clamp(value,0.0,1.0));
  gold+=vec3(1.3,.85,.26)*smoothstep(.82,.96,crinkle)*(.04+.5*sheen)*(.6+1.4*wet);
  // ── what the ring holds ──
  // the world, where its mist is lit; toward the band it is lost in the dark
  // (where the end of the stroke lies over its beginning, the ring is as wide as the inner of the two)
  float middle=mix(radiusOf(first),radiusOf(min(second,1.0)),1.0-smoothstep(.966,1.0,second));
  float inner=middle-uRing*BAND*.92;
  float cloud=grain(q/uRing*.21+vec2(uTime*.003,0.0))*.6+grain(q/uRing*.47-vec2(0.0,uTime*.005))*.4;
  float faded=1.0-smoothstep(inner*(.45+.40*cloud),inner*(.98+.14*cloud),r);
  // When the lamp flares the light fills the ring to the paint itself: its
  // edge is the edge of the stroke, and it comes through between the hairs.
  float whole=1.0-smoothstep(middle-uRing*BAND*.12,middle+uRing*BAND*.12,r);
  // (the night is darkest overhead: what is seen in the ring is the lit mist low over the plain)
  faded*=mix(.30,1.0,smoothstep(.95,-.15,q.y/max(inner,1e-4)));
  float through=mix(faded,whole,uFill)*uReveal;
  vec3 col=world*through;
  // the tree and the walker stand this side of the stroke
  float front=1.0-seen.a*uReveal;
  col=mix(col,gold,ink*front);
  col+=vec3(1.0,.72,.26)*(dust(first,r)+dust(second,r))*front*(.30+.9*sheen);
  // the light does not keep to the ring: it lies on the paint and on the dark round it
  col+=glow*(1.0-through)*uSpill;
  col=mix(col,world,uOpen);
  // and at its height the light is all there is
  gl_FragColor=vec4(mix(col,vec3(1.0),uWhite),1.0);
  if(uDebug>.5)gl_FragColor=vec4(uDebug>1.5?air:seen.rgb*4.0,1.0);
 }
`,Ya=`
 varying vec2 vUv;
 uniform sampler2D tPicture,tNoise;
 uniform float uAspect,uTrunk,uHorizon,uPixel,uTree,uTime;
 // each strip: where it is now (frame heights up from its place), how far it goes while the shutter is open,
 // how far what it left has come (0..1), and the seconds since it was cut
 uniform float uAt[3],uRush[3],uMark[3],uSince[3];
 // the threads of the four cuts: how far each has fallen
 uniform float uDrop[4];
 // the cuts across the frame (tree heights from the trunk), and how deep each thread hangs (tree heights)
 const float EDGE[4]=float[4](-.305,-.054,.051,.166);
 const float DROP[4]=float[4](1.02,.84,.62,.66);
 float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float grain(vec2 p){return texture2D(tNoise,p).r;}
 vec3 picture(vec2 uv){return texture2D(tPicture,clamp(uv,vec2(.001),vec2(.999))).rgb;}
 float dark(vec3 c){return clamp(1.0-dot(c,vec3(.3333))/.9,0.0,1.0);}
 void main(){
  vec2 uv=vUv;
  // (tree heights from the trunk, and above the horizon)
  float x=(uv.x-uTrunk)*uAspect/uTree,y=(uv.y-uHorizon)/uTree;
  int strip=-1;
  for(int i=0;i<3;i++)if(x>=EDGE[i]&&x<EDGE[i+1])strip=i;
  float jitter=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  vec3 col;
  if(strip<0)col=picture(uv);
  else{
   float at=uAt[strip],rush=uRush[strip],mark=uMark[strip];
   // (how far the slab has gone, in tree heights; and heights in its own measure: over the top of its tree)
   // (its own dark reaches .92 of the tree in the leafy slab, .65 in the trunk's, .58 in the third: measured by day)
   float D=at/uTree,hs=y-D-(strip==0?.92:strip==1?.65:.58);
   // The slab is a piece of the world, and all of it has gone: air, tree, horizon and plain.
   if(abs(rush)>uPixel){
    // (on its way the shutter is open on it: it is drawn out along the throw, behind it)
    col=vec3(0.0);
    for(int j=0;j<24;j++)col+=picture(vec2(uv.x,uv.y-at+rush*(float(j)+jitter)/24.0));
    col/=24.0;
   }else col=picture(vec2(uv.x,uv.y-at));
   // What it left over its top, tones by height as measured in the picture. Over the slab that went up, the
   // dark it dragged: nearly the crown's own at its top, gone .58 of a tree above it. Over the two that went
   // down, a pale dust: thickest on the crown where it lies now, thinning through the place it left and above.
   float veil=D>0.0?.72*exp(-pow(max(hs,0.0)/.267,1.4))
    :strip==0?.29*exp(-pow(max(hs,0.0)/(.153-D*.75),1.5)):.19*exp(-max(hs,0.0)/(.13-D*.75));
   // (it hangs unevenly, as smoke does, and drifts a little)
   veil*=smoothstep(-.10,-.02,hs)*mark*(.78+.44*grain(vec2(uv.x*2.6+float(strip)*.37,uv.y*.5-uTime*.006)));
   col*=1.0-clamp(veil,0.0,.94)*(1.0-.85*dark(col));
   // Under the horizon (the higher of the slab's and the plain's) the slab is in shade, deepest at the horizon:
   // measured in the picture strip by strip.
   float depth=max(D,0.0)-y;
   if(depth>0.0)col*=1.0-(strip==0?.45*exp(-depth/.30):strip==1?.66*exp(-depth/.24):.38*exp(-depth/.20))*mark;
   // (far above what it left and far below the threads the air and the plain are even: there the slab has no edge)
   float lift=max(uAt[1],0.0)/uTree;
   col=mix(picture(uv),col,(1.0-smoothstep(1.58+lift,2.05+lift,y))*smoothstep(-2.25,-1.7,y));
  }
  // ── the leaves the leafy strip shook loose as it dropped: they hang where its top was, and drift ──
  if(uSince[0]>.06&&y>.9&&y<1.75&&x>-.5&&x<.3){
   float since=uSince[0]-.06;
   for(int i=0;i<18;i++){
    float f=float(i);
    vec2 from=vec2(mix(EDGE[0],EDGE[1],hash(vec2(f,1.0))),.86+.14*hash(vec2(f,2.0)));
    vec2 to=from+vec2(-.10+.26*hash(vec2(f,3.0)),.10+.42*hash(vec2(f,4.0))*hash(vec2(f,9.0)));
    float gone=1.0-exp(-since*(2.2+3.0*hash(vec2(f,5.0))));
    vec2 at=mix(from,to,gone)+vec2(.012*sin(uTime*.5+f*2.1)+.004*since,.008*sin(uTime*.37+f)+.003*since);
    float turn=f*1.7+uTime*(.3+.5*hash(vec2(f,6.0)))+since*2.0*exp(-since*1.5);
    vec2 d=vec2(x,y)-at;d=vec2(d.x*cos(turn)+d.y*sin(turn),-d.x*sin(turn)+d.y*cos(turn));
    float size=.0065+.0075*hash(vec2(f,7.0));
    float leaf=1.0-smoothstep(.75,1.15,length(d/vec2(size,size*.46)));
    col=mix(col,vec3(.11,.115,.13),leaf*.86*smoothstep(0.0,.12,since));
   }
  }
  // ── the cuts themselves, their threads, and what hangs on them ──
  float px=uPixel/uTree;
  for(int i=0;i<4;i++){
   // (a cut is there from the moment a strip beside it is struck)
   float since=i==0?uSince[0]:i==3?uSince[2]:max(uSince[i-1],uSince[i]);
   if(since<=0.0)continue;
   float line=1.0-smoothstep(.55,1.45,abs(x-EDGE[i])/px);
   // it is made in an instant, from the horizon both ways, and flashes as it is made
   float made=clamp(since/.035,0.0,1.0),flash=exp(-since*30.0);
   // (it runs as high as what the slabs beside it left: measured in the picture, and the trunk's slab stands higher now)
   float top=i==0?1.34:i==3?1.38:1.23+max(uAt[1],0.0)/uTree;
   float above=step(0.0,y)*step(y,top*made)*(1.0-smoothstep(top*.72,top,y));
   // over the dark of the tree it shows light; over the pale air, as a faint seam
   col=mix(col,vec3(.96),line*above*(.82*dark(col)+.10)+line*above*flash*.5);
   float fell=uDrop[i],foot=-DROP[i]*fell;
   col=mix(col,vec3(.17,.17,.18),line*step(foot,y)*step(y,0.0)*.66);
   col+=vec3(.5)*line*flash*step(foot,y)*step(y,0.0);
   // on its end: a seed-head, and on the outermost a red leaf; it comes to lie on the plain and shades it a little
   float landed=smoothstep(.9,1.0,fell);
   vec2 d=vec2(x-EDGE[i],y-foot);
   float turn=atan(d.y,d.x),far=length(d*vec2(1.0,1.18));
   float shape=i==0?.021*(.46+.54*pow(abs(cos(turn*2.5+.6)),.7)):.0165*(.86+.14*cos(turn*9.0+float(i)*2.1)*cos(turn*4.0));
   float body=(1.0-smoothstep(shape-px*1.2,shape+px*1.2,far))*smoothstep(.02,.2,fell);
   vec2 lee=d-vec2(.034,-.011);
   col*=1.0-.26*exp(-dot(lee*vec2(1.0,2.8),lee*vec2(1.0,2.8))/.0009)*landed*(1.0-body);
   // (round, lit from above, rough)
   float lit=.62+.5*clamp(d.y/shape,-1.0,1.0)+.22*(hash(floor(d*900.0))-.5);
   vec3 hue=i==0?vec3(.52,.035,.03)*(.8+.3*lit):vec3(.20,.105,.055)*lit;
   col=mix(col,hue,body);
  }
  // two small stones lie on the plain there, as stones do (on the leafy slab's part of it: they go where it goes)
  float ysl=strip>=0?y-uAt[strip]/uTree:y;
  for(int i=0;i<2;i++){
   vec2 d=vec2(x,ysl)-(i==0?vec2(-.18,-.93):vec2(-.175,-.585));
   float stone=1.0-smoothstep(.011-px,.011+px,length(d*vec2(1.0,1.45)));
   vec2 lee=d-vec2(.03,-.006);
   col*=1.0-.22*exp(-dot(lee*vec2(1.0,2.8),lee*vec2(1.0,2.8))/.0006)*(1.0-stone);
   // (dark grey as the plain's light has it: where the plain is not lit yet, nor are they)
   col=mix(col,col*vec3(.215,.215,.23)*(.7+.45*clamp(d.y/.008,-1.0,1.0)),stone);
  }
  gl_FragColor=vec4(col,1.0);
 }
`,Qa=d=>(d.generateMipmaps=!0,d.minFilter=qt,d.needsUpdate=!0,d),Xa=d=>d*(.62+.38*d),qe=.5,Qe=.12,Xe=.46,Ct=2.5,Ja=[-.5,.3,-.2],mt=.03,Za=.016,Et=.05,es=.7,zt=.03,ts=9,as=1/48,ss=6,Ut=d=>{const e=d-mt;return e<=0?0:1-(1-Et-zt)*Math.exp(-e/Za)-Et*Math.exp(-e/es)-zt*Math.exp(-e/ts)},Je=d=>{const a=d-.08;return a<=0?0:a<.42?a/.42*(a/.42):1-.05*Math.exp(-(a-.42)*9)*Math.abs(Math.sin((a-.42)*26))},Pt=[-.305,-.054,.051,.166],is=60,ot=69.3,os=1.7,rs=.34,rt=.52,ns=7.8,nt=[5.55,6.65,-60];class us{id="gesture";noise=Qa(la());world=new ja({value:this.noise});camera=new Nt(21,1,1,4e3);flat=new Ae;ortho=new et(-1,1,1,-1,0,1);quad=new ue(new Ne(2,2));raysMaterial=new Z({vertexShader:it,fragmentShader:Ka,depthTest:!1,depthWrite:!1,blending:_e,uniforms:{tWorld:{value:null},uLampUv:{value:new W(.5,.5)},uHorizon:{value:.4}}});ringMaterial=new Z({vertexShader:it,fragmentShader:Va,depthTest:!1,depthWrite:!1,blending:_e,uniforms:{tWorld:{value:null},tRays:{value:null},tNoise:{value:this.noise},uAspect:{value:1.6},uStroke:{value:0},uSince:{value:0},uWet:{value:1},uReveal:{value:0},uFill:{value:0},uRing:{value:.3},uRingScale:{value:1},uOpen:{value:0},uRays:{value:0},uVeil:{value:0},uSpill:{value:0},uGleam:{value:2.2},uHairs:{value:42},uTime:{value:0},uFilm:{value:1},uWhite:{value:0},uDebug:{value:0},uCentre:{value:new W(.5,rt)},uGlowTexel:{value:new W}}});breakMaterial=new Z({vertexShader:it,fragmentShader:Ya,depthTest:!1,depthWrite:!1,blending:_e,uniforms:{tPicture:{value:null},tNoise:{value:this.noise},uAspect:{value:1.6},uAt:{value:[0,0,0]},uRush:{value:[0,0,0]},uMark:{value:[0,0,0]},uSince:{value:[0,0,0]},uDrop:{value:[0,0,0,0]},uTrunk:{value:.5},uHorizon:{value:.44},uPixel:{value:.001},uTree:{value:.35},uTime:{value:0}}});drawn=new Ee(X.stroke,qe+.45);opened=new Ee(X.stroke,2.6);flared=new Ee(X.burst,Ct);cast=new Ee(X.cast,ss);wound=new Ee(X.twist,Fa+.05,X.end-.004-X.twist);shatter=new Ia;walked=new ca(X.stroke,is);state={burst:0,settle:0,twist:0};line=new pa;point=new _;last={trunk:.5,tree:.35};constructor(){this.quad.frustumCulled=!1,this.flat.add(this.quad)}async load(e){await this.world.compile(e,this.camera);for(const a of[this.raysMaterial,this.ringMaterial,this.breakMaterial])this.quad.material=a,await fe(e,this.flat,this.ortho);await this.shatter.compile(e),await this.line.load(e)}sheets(e,a){return{seen:Ce("edged",e,a,{edges:!0,depth:!0}),rays:Ce("rays",Math.max(2,e>>1),Math.max(2,a>>1),{mips:!0}),picture:Ce("flat",e,a)}}pieces(e,a){return{cut:Ce("gesture cut",e,a,{mips:!0}),layer:Ce("flat with depth",e,a,{depth:!0})}}held=null;forget(){this.held=null}frameOf(e,a,s){return this.point.set(e,a,s).project(this.camera),{x:this.point.x*.5+.5,y:this.point.y*.5+.5}}render(e,a){const{gl:s,p:t}=e,{seen:c,rays:o,picture:r}=this.sheets(e.width,e.height),i=!e.inside&&t>X.twist-.3?this.pieces(e.width,e.height):null,n=e.aspect<.85,{dt:y}=e,f=e.reduced,M=this.drawn.step(t,y,f),w=this.opened.step(t,y,f),S=this.flared.step(t,y,f),b=Xa(Math.min(M/qe,1)),v=S>=Xe,p=v?1:.9*He((S-Qe)/(Xe-Qe)),A=He((S-Xe)/(Ct-Xe)),m=S>0&&S<Qe?1-.4*Math.sin(Math.PI*S/Qe):1,x=this.cast.step(t,y,f),k=this.wound.step(t,y,f),R=this.shatter.revealed(k);if(this.state={burst:p,settle:A,twist:R},k<=0&&(this.held=null),k>Ca&&i&&this.held===i.cut){const{cut:Q,layer:j}=i;this.shatter.draw(s,a,j,Q.texture,e.under,k,f,e.width,e.height,this.last.trunk,this.last.tree,Pt);return}const T=Math.min(.3,.37*e.aspect),l=Math.max(0,w-qe)/(2.6-qe),u=1+.15*l*l/(l+.12)+.14*ce(.05,.9,p),g=He((Be(t)-Be(X.burst))/(Be(X.twist)-Be(X.burst))),L=v?(n?68:37)*(1.045-.075*g):ns/T/u,C=v?n?1:2.2:7,P=v?.44:.5+(rt-.5-.62*T)*u;this.camera.aspect=e.aspect,this.camera.fov=2*Math.atan(L/2/ot)*180/Math.PI;const N=v?rs:os;this.camera.position.set(C,N,ot),this.camera.lookAt(C,N+ot*Math.tan((.5-P)*this.camera.fov*Math.PI/180),0),this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld(!0);const z=this.world.shared,E=1-Math.pow(1-A,3),F=e.reduced?1:1+.07*Math.sin(e.time*1.3)+.04*Math.sin(e.time*3.1);z.uDay.value=v?1:0,z.uMist.value=(f?0:e.time)+9*w,z.uLampI.value=v?1+13*Math.pow(1-A,6):.45*F*m+13.5*Math.pow(p/.9,2.2),z.uLamp.value.set(nt[0]+(v?34*E:0),nt[1]+(v?150*E:0),nt[2]),z.uLampTint.value.set(1,v?.74+.26*E:.74,v?.4+.6*E:.4);const $=va*this.walked.step(t,y,f),G=5.6+$,q=s.getRenderTarget(),te=s.getClearColor(new ut),ae=s.getClearAlpha(),me=s.autoClear;s.autoClear=!0,s.setClearColor(0,0),this.world.draw(s,this.camera,c,e.reduced?0:e.time,G,$,v?2+7*E:1.6);const se=z.uLamp.value,Y=this.frameOf(se.x,se.y,se.z),ee=this.frameOf(C,N,-1e6),he=this.raysMaterial.uniforms;he.tWorld.value=c.texture,he.uLampUv.value.set(Y.x,Y.y),he.uHorizon.value=ee.y,this.quad.material=this.raysMaterial,s.setRenderTarget(o),s.render(this.flat,this.ortho);const U=this.ringMaterial.uniforms;U.tWorld.value=c.texture,U.tRays.value=o.texture,U.uAspect.value=e.aspect,U.uRing.value=T,U.uRingScale.value=u,U.uCentre.value.set(.5,.5+(rt-.5)*u),U.uHairs.value=Math.min(110,Math.max(30,2*T*.19*e.full/1.5)),U.uTime.value=e.reduced?0:e.time,U.uStroke.value=b,U.uSince.value=M,U.uReveal.value=ce(.25,1.9,w),U.uWet.value=1-ce(qe,2.4,w),U.uFill.value=ce(.05,.6,p),U.uSpill.value=.9*ce(.2,.7,p),U.uOpen.value=v?1:ce(.55,.88,p);const we=v?Math.pow(1-A,8):1;U.uRays.value=(.1+2*ce(0,.6,p))*we,U.uVeil.value=(.02+3.2*Math.pow(p,2.6))*we,U.uFilm.value=v?0:1,U.uWhite.value=v?Math.pow(1-A,7):ce(.82,.97,p),U.uGlowTexel.value.set(18/o.width,18/o.height),U.uGleam.value=2.2+(e.reduced?0:e.time*.21)+(e.pointer.active?(e.pointer.x-.5)*1.6:0),this.quad.material=this.ringMaterial,s.setRenderTarget(r),s.render(this.flat,this.ortho),e.inside||this.line.draw(s,r,e.aspect,ee.y,He((S-.55)/.8));const ie=this.frameOf(0,0,0),O=this.breakMaterial.uniforms;O.tPicture.value=r.texture,O.uAspect.value=e.aspect;const de=this.world.height/L,Te=O.uAt.value,Se=O.uRush.value,Re=O.uMark.value,De=O.uSince.value,J=O.uDrop.value;if(Ja.forEach((Q,j)=>{const xe=Q*de;Te[j]=xe*Ut(x),Se[j]=f?0:Te[j]-xe*Ut(x-as),Re[j]=x<=mt?0:f?1:1-Math.exp(-(x-mt)/(Q>0?.05:.22)),De[j]=x}),J[0]=f?x>0?1:0:Je(x),J[1]=f?J[0]:Je(x-.05),J[2]=f?J[0]:Je(x-.11),J[3]=f?J[0]:Je(x-.03),O.uTree.value=de,O.uTime.value=e.reduced?0:e.time,O.uTrunk.value=ie.x,O.uHorizon.value=ee.y,O.uPixel.value=1/e.height,this.quad.material=this.breakMaterial,k<=0)s.setRenderTarget(a),s.render(this.flat,this.ortho);else{const{cut:Q,layer:j}=i??this.pieces(e.width,e.height);s.setRenderTarget(Q),s.render(this.flat,this.ortho),this.last={trunk:ie.x,tree:de},this.held=Q,this.shatter.draw(s,a,j,Q.texture,e.under,k,f,e.width,e.height,ie.x,de,Pt)}s.setRenderTarget(q),s.setClearColor(te,ae),s.autoClear=me}look(){const{burst:e,settle:a}=this.state;if(e<=0)return{bloom:.5,threshold:.8,radius:.62,grade:.6,vignette:.5,light:!1};if(e<.9)return{bloom:.5+.55*e,threshold:.8-.18*e,radius:.7,grade:.6,vignette:.5-.3*e,light:e>.6};const s=1-Math.pow(1-a,2),t={bloom:1.05-.95*s,threshold:.62+.34*s,radius:.7-.25*s,grade:.6-.18*s,vignette:.2},c=this.state.twist,o=(r,i)=>r+(i-r)*c;return{bloom:o(t.bloom,ze.bloom),threshold:o(t.threshold,ze.threshold),radius:o(t.radius,ze.radius),grade:o(t.grade,ze.grade),vignette:o(t.vignette,ze.vignette),light:!0}}pictures(){return ha(this.world.scene,this.raysMaterial,this.ringMaterial,this.breakMaterial)}dispose(){this.line.dispose(),this.world.dispose(),this.noise.dispose(),this.quad.geometry.dispose(),this.raysMaterial.dispose(),this.ringMaterial.dispose(),this.breakMaterial.dispose(),this.shatter.dispose()}}export{us as GestureAct};
