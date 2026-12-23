import{i as Te,j as at,e as J,M as ce,k as Ne,m as fe,J as Xt,K as Jt,t as tt,L as re,V as N,N as Zt,O as At,f as ke,g as ct,C as Nt,D as ea,R as ta,F as aa,B as ne,T as Tt,X as It,Y as sa,Q as et,b as W,a as ia,I as Ge,n as Ot,q as dt,h as _e,d as vt,s as Bt,W as Me,H as qe,l as ft,u as oa,U as ra,Z as St,_ as na,o as la,$ as X,a0 as He,v as $e,y as ue}from"./index-DpK6pIKs.js";import{B as Ce,L as ha}from"./beat-DDw9-fxd.js";import{E as ua,F as ca,P as da,R as Ee}from"./look-BLFOyRTW.js";const Rt="Alumni Sans Pinstripe",ye=300,Dt=["Теперь о деле"],va=["Теперь","о деле"];class fa{scene=new Te;camera=new at(0,1,1,0,-1,1);material=new J({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{tLine:{value:null},uOut:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:"uniform sampler2D tLine;uniform float uOut;varying vec2 vUv;void main(){float on=smoothstep(0.0,.34,uOut*1.34-vUv.x);gl_FragColor=vec4(vec3(.011,.012,.014),texture2D(tLine,vUv).r*on);}"});quad=new ce(new Ne(1,1),this.material);made=null;wide=1;high=1;constructor(){this.quad.frustumCulled=!1,this.scene.add(this.quad)}async load(e){await document.fonts.load(`400 40px '${Rt}'`,"Теперь одл"),this.set(Dt),await fe(e,this.scene,this.camera)}set(e){if(this.made===e)return;this.made=e;const a=document.createElement("canvas"),s=a.getContext("2d"),t=`400 ${ye}px '${Rt}'`;s.font=t;const h=e.map(i=>s.measureText(i).width),o=ye*.86;a.width=Math.ceil(Math.max(...h))+40,a.height=Math.ceil(o*(e.length-1)+ye*1.12),s.font=t,s.fillStyle="#000",s.fillRect(0,0,a.width,a.height),s.fillStyle="#fff",s.strokeStyle="#fff",s.lineWidth=1.6,e.forEach((i,n)=>{const p=(a.width-h[n])/2,g=ye*.84+o*n;s.fillText(i,p,g),s.strokeText(i,p,g)});const r=new Xt(a);r.colorSpace=Jt,r.minFilter=tt,r.magFilter=re,r.anisotropy=4,this.material.uniforms.tLine.value?.dispose(),this.material.uniforms.tLine.value=r,this.wide=a.width/ye,this.high=a.height/ye}draw(e,a,s,t,h){if(h<=0)return;const o=s<1.05;this.set(o?va:Dt);const r=Math.min((o?.62:.4)*s/this.wide,(o?.4:.42)*t/this.high*(o?1:1.05),o?1:.15);this.quad.scale.set(r*this.wide/s,r*this.high,1),this.quad.position.set(.5,t*(o?.47:.5),0),this.material.uniforms.uOut.value=h;const i=e.autoClear;e.autoClear=!1,e.setRenderTarget(a),e.render(this.scene,this.camera),e.autoClear=i}dispose(){this.quad.geometry.dispose(),this.material.dispose(),this.material.uniforms.tLine.value?.dispose()}}const je=0,ze=1,We=2,Ke=3,pe=10;function pa(c){let e=c>>>0;return()=>{e=e+1831565813>>>0;let a=e;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296}}const Ae=c=>Math.abs(c.reduce((e,a,s)=>{const t=c[(s+1)%c.length];return e+a.x*t.y-t.x*a.y},0)/2),pt=c=>c.reduce((e,a)=>e.add(a),new N).multiplyScalar(1/c.length);function ma(c,e,a,s,t){const h={at:[],kind:[]},o={at:[],kind:[]},r=(i,n,p)=>{i.at.push(n),i.kind.push(p)};return c.at.forEach((i,n)=>{const p=c.at[(n+1)%c.at.length],g=c.kind[n],k=(i.x-e)*s+(i.y-a)*t,f=(p.x-e)*s+(p.y-a)*t;if(k>=0?r(h,i,g):r(o,i,g),k>=0!=f>=0){const S=i.clone().lerp(p,k/(k-f));k>=0?(r(h,S,We),r(o,S,g)):(r(o,S,We),r(h,S,g))}}),[h,o]}function mt(c,e,a=0){const s=c.at,t=s.length,h=Math.sign(s.reduce((i,n,p)=>{const g=s[(p+1)%t];return i+n.x*g.y-g.x*n.y},0));if(a>8||t<4)return[c];let o=null;for(let i=0;i<t;i++){const n=s[i],p=s[(i+t-1)%t],g=s[(i+1)%t];if(((n.x-p.x)*(g.y-n.y)-(n.y-p.y)*(g.x-n.x))*h>=-1e-6*p.distanceTo(n)*g.distanceTo(n))continue;const f=Math.atan2(n.y-p.y,n.x-p.x);let m=Math.atan2(n.y-g.y,n.x-g.x)-f;for(;m>Math.PI;)m-=2*Math.PI;for(;m<-Math.PI;)m+=2*Math.PI;for(const x of[0,.25,.5,.75,1]){const w=Math.cos(f+m*x),A=Math.sin(f+m*x);let d=-1,y=1/0,M=0;for(let b=0;b<t;b++){if(b===i||(b+1)%t===i)continue;const F=s[b],E=s[(b+1)%t],z=E.x-F.x,q=E.y-F.y,U=w*q-A*z;if(Math.abs(U)<1e-12)continue;const P=((F.x-n.x)*q-(F.y-n.y)*z)/U,L=((F.x-n.x)*A-(F.y-n.y)*w)/U;P>1e-6&&L>=0&&L<=1&&P<y&&(y=P,d=b,M=L)}if(d<0)continue;const R=s[d].clone().lerp(s[(d+1)%t],M),T={at:[],kind:[]},l={at:[],kind:[]};for(let b=i;T.at.push(s[b]),T.kind.push(c.kind[b]),b!==d;b=(b+1)%t);T.at.push(R),T.kind.push(e),l.at.push(R),l.kind.push(c.kind[d]);for(let b=(d+1)%t;b!==i;b=(b+1)%t)l.at.push(s[b]),l.kind.push(c.kind[b]);l.at.push(n),l.kind.push(e);const v=Math.min(Ae(T.at),Ae(l.at));(!o||v>o.size)&&(o={size:v,parts:[T,l]})}}if(o)return o.parts.flatMap(i=>mt(i,e,a+1));if(t<=pe)return[c];const r=t>>1;return[{at:s.slice(0,r+1),kind:[...c.kind.slice(0,r),e]},{at:[...s.slice(r),s[0]],kind:[...c.kind.slice(r),e]}].flatMap(i=>mt(i,e,a+1))}function wt(c,e,a,s,t,h=0){const o=Ae(c.at),r=Math.sqrt(o);let i=0,n=1,p=0;for(const m of c.at)for(const x of c.at){const w=m.distanceTo(x);w>i&&(i=w,n=(x.x-m.x)/w,p=(x.y-m.y)/w)}const g=i*i/Math.max(o,1e-9),k=Math.max(s,(.34+.12*a)*(.6+t())),f=h>0&&o>.02&&r>s&&t()<.3;if(h>6||o<.012||r<=k&&!f&&!(i>.9&&g>6&&r>s))return[c];const S=pt(c.at);for(let m=0;m<4;m++){let x,w;if(g>5){const M=(t()-.5)*.7;x=n*Math.cos(M)-p*Math.sin(M),w=n*Math.sin(M)+p*Math.cos(M)}else{const M=t()<.45,R=(t()-.5)*.8,T=M?-e.y:e.x,l=M?e.x:e.y;x=T*Math.cos(R)-l*Math.sin(R),w=T*Math.sin(R)+l*Math.cos(R)}const A=m<3?.55*r*(t()-.5):0,[d,y]=ma(c,S.x+x*A,S.y+w*A,x,w);if(!(d.at.length<3||y.at.length<3||d.at.length>pe||y.at.length>pe||Math.min(Ae(d.at),Ae(y.at))<.12*o))return[...wt(d,e,a,s,t,h+1),...wt(y,e,a,s,t,h+1)]}return[c]}const Gt=1/48,Ht=.0125,xt=4.2,wa=.14,gt=8+pe,Ve=gt+3,Ue=1024,xa={wide:320,tall:160},ya={wide:700,tall:300},$t=2.25,ga="varying float vRow;void main(){vRow=position.z;gl_Position=vec4(position.xy,0.0,1.0);}",jt=`
 // the light of the world behind, as it stands in its own picture: the sky's, the floor's, and the lamp's among the cliffs
 const vec3 SKY=vec3(.33,.57,.95),FLOOR=vec3(.285,.343,.448),WARM=vec3(1.0,.60,.31);
`,ba=(c,e,a)=>`
 precision highp sampler2D;
 uniform sampler2D tData,tSheet,tUnder;uniform vec2 uRes;uniform float uSheetTall;
 varying float vRow;
 ${jt}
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
    float back=max(row(${gt}+i/4)[i%4],0.0),o=spread(d+back,w),here=max(o-c,0.0);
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
  float day=mix(1.0,${wa.toFixed(2)},smoothstep(0.0,1.0,lift))*plate,holds=max(ink,day);
  // ── the glass: what it mirrors, more and more toward a slant; the lamp's glint, as broad as it turned while the shutter was open ──
  vec3 n=tn.xyz,eye=normalize(vec3(-(s.x*px-aspect),-(s.y*px-1.0),${c.toFixed(4)})),lamp=normalize(vec3(-.35,.5,.8));
  float face=clamp(dot(n,eye),0.0,1.0),F=.04+.96*pow(1.0-face,5.0),mirror=2.0*F/(1.0+F)*lift;
  vec3 r=reflect(-eye,n);
  // (the lamp hangs near, in front of the wall: its glint is a spot that runs over a piece, not the whole of it going white)
  vec3 here=vec3((s.x*px-aspect)/big,(s.y*px-1.0)/big,${c.toFixed(4)}*(1.0-1.0/big)),toLamp=normalize(vec3(-.9,1.3,2.1)-here);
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
`,ka=c=>`
 attribute vec4 iAt,iLook;attribute vec3 iFast,iSlow;
 uniform vec2 uRes;uniform float uTime;
 varying vec2 vAt;varying vec3 vShape;varying float vLight,vWarm;
 vec3 at(float t){float w=max(t-iAt.z,0.0);return vec3(iAt.xy,0.0)+iSlow*w+(iFast-iSlow)*iAt.w*(1.0-exp(-w/iAt.w))-vec3(0.0,.25*w*w,0.0);}
 void main(){
  float w=uTime-iAt.z;vec3 p=at(uTime),o=at(uTime-${Gt.toFixed(6)});
  float k=${c.toFixed(4)}/max(${c.toFixed(4)}-p.z,.05),ko=${c.toFixed(4)}/max(${c.toFixed(4)}-o.z,.05),tall=uRes.y;
  vec2 s=p.xy*k*tall*.5,v=s-o.xy*ko*tall*.5;
  float r=min(${Ht}*tall*abs(k-1.0),60.0),size=iLook.w*tall/900.0*min(k,2.5),wide=size+2.0*r,len=length(v);
  // (a grain is seen only when its face throws the light at the eye)
  float blink=pow(max(cos(iLook.x+iLook.y*w),0.0),48.0),lasts=1.0-smoothstep(.75,1.0,w/(${$t}-iAt.z));
  vLight=iLook.z*blink*lasts*size*size/(wide*(wide+len))*smoothstep(0.0,.012,w)*(1.0-smoothstep(3.4,${xt},k));
  vWarm=exp(-length(iAt.xy-p.xy)/.8);
  if(w<=0.0||vLight<.002){gl_Position=vec4(2.0,2.0,2.0,1.0);return;}
  vec2 along=len>1e-3?v/len:vec2(1.0,0.0),across=vec2(-along.y,along.x),half_=vec2(len*.5+wide,wide);
  vAt=position.xy*half_;vShape=vec3(len*.5,wide*.5,0.0);
  vec2 c=s-v*.5+along*vAt.x+across*vAt.y;
  gl_Position=vec4(c*2.0/uRes,0.0,1.0);
 }
`,Ma=`
 varying vec2 vAt;varying vec3 vShape;varying float vLight,vWarm;
 ${jt}
 void main(){
  float d=length(vec2(max(abs(vAt.x)-vShape.x,0.0),vAt.y))/vShape.y,a=exp(-d*d*1.8)*vLight;
  gl_FragColor=vec4(mix(SKY*1.3,WARM*1.25,vWarm)*a,0.0);
 }
`,Ye=(c,e,a)=>{const s=Math.min(1,Math.max(0,(a-c)/(e-c)));return s*s*(3-2*s)},Ft=c=>c>=1?1:c/(c*c+(1+c)*(1-c*c)/2-(1-c*c*c)/3);class Aa{constructor(e,a,s,t,h,o){this.lens=e,this.thick=a,this.throwAt=t,this.knockOf=h,this.table.minFilter=this.table.magFilter=Zt,this.table.generateMipmaps=!1;const r={transparent:!0,depthTest:!1,depthWrite:!1,blending:Nt,blendEquation:ct,blendSrc:ke,blendDst:At,blendSrcAlpha:ke,blendDstAlpha:At};this.material=new J({vertexShader:ga,fragmentShader:ba(e,s,o),...r,uniforms:{tData:{value:this.table},tSheet:{value:null},tUnder:{value:null},uRes:{value:new N(1,1)},uSheetTall:{value:1}}}),this.dustMaterial=new J({vertexShader:ka(e),fragmentShader:Ma,...r,uniforms:{uRes:{value:new N(1,1)},uTime:{value:0}}}),this.geometry.setAttribute("position",this.corner),this.geometry.setIndex(this.order),this.shards=new ce(this.geometry,this.material),this.shards.frustumCulled=!1,this.scene.add(this.shards)}pieces=[];data=new Float32Array(Ve*Ue*4);table=new ea(this.data,Ve,Ue,ta,aa);corner=new ne(new Float32Array(Ue*(pe*3)*3),3).setUsage(Tt);order=new ne(new Uint16Array(Ue*(pe*3-2)*3),1).setUsage(Tt);geometry=new It;material;dustMaterial;dust=null;shards;scene=new Te;camera=new sa;q=new et;q2=new et;one=new Float64Array(9);two=new Float64Array(9);inv=new Float64Array(9);v=new W;async compile(e){await fe(e,this.scene,this.camera)}build(e,a,s){const t=pa(22122026),h=s<.95,o=s+.01,r=1.01,i=Math.max(...e.map(l=>l.d)),n=(l,v)=>Math.abs(l.x-v.x)<1e-4&&Math.abs(Math.abs(l.x)-o)<1e-4||Math.abs(l.y-v.y)<1e-4&&Math.abs(Math.abs(l.y)-r)<1e-4,p=l=>2+5.5*Math.exp(-l/.32);this.pieces=[];for(const l of e){const v={at:l.poly,kind:l.poly.map((E,z)=>n(E,l.poly[(z+1)%l.poly.length])?je:ze)},b=mt(v,l.keep?Ke:We),F=l.keep&&b.length>1?[b]:b.flatMap(E=>wt(E,l.dir,l.d/i,l.keep?.6:0,t)).map(E=>[E]);for(const E of F){const z=pt(E.flatMap($=>$.at)),q=z.distanceTo(a),U=q/i,P=Math.sqrt(E.reduce(($,Z)=>$+Ae(Z.at),0)),L=q>1e-4?z.clone().sub(a).normalize():new N(1,0);L.rotateAround(new N,(t()-.5)*.35);const V=Math.min(2,.7+1.5*U)*(.8+.4*t()),B=.5*(t()-.5),_=p(U)*(.82+.36*t())*(l.keep?1.15:1),ee=new W(t()-.5,t()-.5,(t()-.5)*.5).normalize(),te=l.keep?.9:5,le=this.throwAt+.25*U+.05*t(),he=Math.min(te,.35/Math.max(P,.12)*(.6+.8*t()));for(const $ of E)this.pieces.push({line:$,pane:l,c:z,at:new W,go:le,lag:.035+.09*Math.min(1,P/.6),v:new W(L.x*V-L.y*B,L.y*V+L.x*B,_),petal:new W(-L.y,L.x,0),open:Math.min(l.keep?.5:4,2.75/(.32*i)*Math.exp(-U/.32)),own:ee,turn:he,pose:null})}}const g=e.flatMap(l=>l.poly.map((v,b)=>[v,l.poly[(b+1)%l.poly.length]])).filter(([l,v])=>!n(l,v)),k=g.map(([l,v])=>l.distanceTo(v)*Math.exp(-l.clone().add(v).multiplyScalar(.5).distanceTo(a)/i/.5)),f=k.reduce((l,v)=>l+v,0),S=()=>{let l=t()*f,v=0;for(;v<k.length-1&&(l-=k[v])>0;)v++;return g[v][0].clone().lerp(g[v][1],t())},m=l=>{const v=t()*Math.PI*2,b=l*Math.sqrt(t());return new N(a.x+Math.cos(v)*b,a.y+Math.sin(v)*b)},x=(l,v)=>l.applyAxisAngle(new W(t()-.5,t()-.5,t()-.5).normalize(),v*Math.sqrt(t())),w=l=>Math.abs(l.x)<o&&Math.abs(l.y)<r;for(let l=0,v=Math.min(xa[h?"tall":"wide"],Ue/2-this.pieces.length);l<v;l++){const b=t()<.25;let F=b?m(.2):S();w(F)||(F=m(.3));const E=F.distanceTo(a),z=E/i,q=E>1e-4?F.clone().sub(a).normalize():new N(1,0),U=Math.min(.05,Math.max(.012,.012*Math.pow(Math.max(t(),.001),-.6))),P=t()*Math.PI*2,L=[0,1,2].map(_=>{const ee=P+(_+.55*(t()-.5))*Math.PI*2/3,te=U*(.55+.6*t());return new N(Math.cos(ee)*te,Math.sin(ee)*te)}),V=pt(L),B=1.2+1.8*t();this.pieces.push({line:{at:L.map(_=>_.sub(V)),kind:[ze,ze,ze]},pane:null,c:new N,at:new W(F.x,F.y,0),go:this.throwAt+(b?.03*t():.25*z+.06*t()),lag:0,v:x(new W(q.x*B,q.y*B,p(z)*(1.1+.6*t())),.44),petal:new W(0,0,1),open:0,own:new W(t()-.5,t()-.5,t()-.5).normalize(),turn:Math.min(16,Math.max(5,.25/U)),pose:new et(t()-.5,t()-.5,t()-.5,t()-.5).normalize()})}const A=ya[h?"tall":"wide"],d=new Float32Array(A*4),y=new Float32Array(A*4),M=new Float32Array(A*3),R=new Float32Array(A*3);for(let l=0;l<A;l++){const v=t()<.4;let b=v?m(.12):S();w(b)||(b=m(.3));const F=b.distanceTo(a),E=F>1e-4?b.clone().sub(a).normalize():new N(1,0),z=x(new W(0,0,v?5+7*t():3+4*t()),.61);d.set([b.x,b.y,this.throwAt+(v?.03*t():.25*F/i+.06*t()),.18+.17*t()],l*4),y.set([t()*Math.PI*2,6+14*t(),1.5+2.5*t(),1.2+1.4*t()],l*4),M.set(z.toArray(),l*3),R.set([E.x*.15,E.y*.15,.6+1.6*t()],l*3)}this.dust&&(this.scene.remove(this.dust),this.dust.geometry.dispose());const T=new ia;T.instanceCount=A,T.setAttribute("position",new ne(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),T.setIndex([0,1,2,0,2,3]),T.setAttribute("iAt",new Ge(d,4)),T.setAttribute("iLook",new Ge(y,4)),T.setAttribute("iFast",new Ge(M,3)),T.setAttribute("iSlow",new Ge(R,3)),this.dust=new ce(T,this.dustMaterial),this.dust.frustumCulled=!1,this.dust.renderOrder=1,this.scene.add(this.dust)}stand(e,a,s){const t=Math.max(0,a-e.go),h=this.v,o=this.q,r=e.lag>0?t-e.lag*(1-Math.exp(-t/e.lag)):1.6*(1-Math.exp(-t/1.6)),i=e.lag>0?.3*r*r:.3*t*t;let n=e.at.x,p=e.at.y,g=0;if(e.pane){const k=e.pane,f=this.knockOf(a,k.late);o.setFromAxisAngle(k.axis,k.tilt*f),h.set(e.c.x-k.c.x,e.c.y-k.c.y,this.thick/2).applyQuaternion(o),n=k.c.x+h.x,p=k.c.y+h.y,g=k.deep*f-this.thick/2+h.z,e.at.set(n,p,g),this.q2.setFromAxisAngle(e.petal,e.open*r),o.premultiply(this.q2)}else o.copy(e.pose);return this.q2.setFromAxisAngle(e.own,e.turn*(e.lag>0?r:t)),o.premultiply(this.q2),n+=e.v.x*r,p+=e.v.y*r-i,g+=e.v.z*r,h.set(1,0,0).applyQuaternion(o),s[0]=h.x,s[3]=h.y,s[6]=h.z,h.set(0,1,0).applyQuaternion(o),s[1]=h.x,s[4]=h.y,s[7]=h.z,s[2]=n-s[0]*e.c.x-s[1]*e.c.y,s[5]=p-s[3]*e.c.x-s[4]*e.c.y,s[8]=g-s[6]*e.c.x-s[7]*e.c.y,{z:g,rest:e.pane?e.at.z:0}}seen(e,a,s){for(let t=0;t<3;t++){const h=(t===2?1:0)-e[6+t]/this.lens;e[t]=e[t]*s/2+h*a/2,e[3+t]=e[3+t]*s/2+h*s/2,e[6+t]=h}}undone(e,a,s){const t=this.inv,[h,o,r,i,n,p,g,k,f]=e;t[0]=n*f-p*k,t[1]=r*k-o*f,t[2]=o*p-r*n,t[3]=p*g-i*f,t[4]=h*f-r*g,t[5]=r*i-h*p,t[6]=i*k-n*g,t[7]=o*g-h*k,t[8]=h*n-o*i;const S=1/Math.max(Math.abs(t[6]*e[2]/e[8]+t[7]*e[5]/e[8]+t[8]),1e-9);for(let m=0;m<3;m++)for(let x=0;x<3;x++)this.data[(s*Ve+a+m)*4+x]=t[m*3+x]*S}draw(e,a,s,t,h,o){const{data:r,one:i,two:n}=this,p=this.corner.array,g=this.order.array,k=[];for(const v of this.pieces){if(!v.pane&&t<=v.go)continue;const{z:b}=this.stand(v,t,i),F=this.lens/(this.lens-b);F>0&&F<xt&&b<this.lens-.3&&k.push({s:v,z:b,side:!1},{s:v,z:b-this.thick,side:!0})}k.sort((v,b)=>v.z-b.z);let f=0,S=0,m=0;const x=[],w=[],A=[],d=[],y=[],M=[],R=this.lens,T=this.thick;for(const{s:v,side:b}of k){const{z:F,rest:E}=this.stand(v,t,i),z=this.lens/(this.lens-F);let q=i[3]*i[7]-i[6]*i[4],U=i[6]*i[1]-i[0]*i[7],P=i[0]*i[4]-i[3]*i[1];const L=q,V=U,B=P;P<0&&(q=-q,U=-U,P=-P),this.stand(v,t-Gt,n),this.seen(i,h,o),this.seen(n,h,o);const _=v.line.at.length;let ee=!0,te=0,le=0,he=0,$=0;const Z=[],C=[],me=[],de=[];for(let u=0;u<_;u++){const D=v.line.at[u],O=i[6]*D.x+i[7]*D.y+i[8],H=n[6]*D.x+n[7]*D.y+n[8];if(O<.06||H<.06){ee=!1;break}x[u]=(i[0]*D.x+i[1]*D.y+i[2])/O,w[u]=(i[3]*D.x+i[4]*D.y+i[5])/O;const se=O+B*T/R;me[u]=(x[u]*O-L*T*o/2+B*T/R*h/2)/se-x[u],de[u]=(w[u]*O-V*T*o/2+B*T/R*o/2)/se-w[u],Z[u]=(n[0]*D.x+n[1]*D.y+n[2])/H,C[u]=(n[3]*D.x+n[4]*D.y+n[5])/H,te+=x[u]/_,le+=w[u]/_,he+=(x[u]-Z[u])/_,$+=(w[u]-C[u])/_}if(!ee)continue;const I=Ht*o*Math.abs(z-1),Y=Math.hypot(he,$),Se=Y>.001?he/Y:1,Ie=Y>.001?$/Y:0;let Re=1e9,De=-1e9,Q=1e9,we=-1e9,ae=1e9,xe=-1e9,st=1e9,it=-1e9;for(let u=0;u<_;u++){const D=x[u]*Se+w[u]*Ie,O=w[u]*Se-x[u]*Ie;Re=Math.min(Re,D),De=Math.max(De,D),Q=Math.min(Q,O),we=Math.max(we,O),ae=Math.min(ae,x[u]),xe=Math.max(xe,x[u]),st=Math.min(st,w[u]),it=Math.max(it,w[u])}const Oe=Y+2*I+2;if(xe<-Oe||it<-Oe||ae>h+Oe||st>o+Oe)continue;const G=f*Ve*4,Yt=v.pane?Math.min(1,Math.max(0,(F-E)/.45)):1,Qt=(1-Ye(3.2,xt,z))*(v.pane?1:Ye(0,.02,t-v.go))*(t<=v.go&&v.pane?1:Ft((De-Re)/(1+2*I+Y))*Ft((we-Q)/(1+2*I)));this.undone(i,0,f),this.undone(n,3,f);const bt=v.pane?this.knockOf(t,v.pane.late):0;r[G+3]=Yt,r[G+7]=Qt,r[G+11]=v.pane?1:0,r[G+15]=I,r[G+19]=z,r[G+23]=t>v.go?v.turn+v.open:0,r[G+24]=q,r[G+25]=U,r[G+26]=P,r[G+27]=_,r[G+28]=(v.pane?.shift.x??0)*bt,r[G+29]=(v.pane?.shift.y??0)*bt,r[G+30]=this.thick*z*o/2*(v.pane?1:.6),r[G+31]=0;const Fe=t-(v.go-.03);for(let u=0;u<_;u++){const D=(u+1)%_,O=x[D]-x[u],H=w[D]-w[u],se=Math.max(Math.hypot(O,H),1e-4);let j=-H/se,K=O/se;j*(te-x[u])+K*(le-w[u])<0&&(j=-j,K=-K);const Le=Math.abs((x[u]+x[D]-Z[u]-Z[D])*.5*j+(w[u]+w[D]-C[u]-C[D])*.5*K),ve=1+2*I+Le,ie=v.line.kind[u],Mt=ie===je||ie===Ke?0:ie===ze?.7:Fe>0?.7*Ye(0,.03,Fe)-1.5*(1-Ye(0,.008,Fe)):-1.5;M[u]=ie===Ke||ie===We&&Fe<=0||ie===je?0:Math.max(0,-((me[u]+me[D])*j+(de[u]+de[D])*K)/2),r[G+(gt+(u>>2))*4+(u&3)]=M[u],A[u]=j,d[u]=K,y[u]=ve/2+1-Math.min(Mt,0)+(b?M[u]:0);const Be=G+(8+u)*4;r[Be]=j,r[Be+1]=K,r[Be+2]=-(j*x[u]+K*w[u])-Mt,r[Be+3]=ie===Ke?-.001:ie===je||ie===We&&Fe<=0?-ve:ve}const kt=S,ot=(u,D)=>{p[S*3]=u/h*2-1,p[S*3+1]=D/o*2-1,p[S*3+2]=f*2+(b?1:0),S++};for(let u=0;u<_;u++){const D=(u+_-1)%_,O=y[D],H=y[u],se=A[D]*d[u]-d[D]*A[u];ot(x[u]-A[D]*O,w[u]-d[D]*O);let j=(O*d[u]-H*d[D])/se,K=(H*A[D]-O*A[u])/se;const Le=Math.hypot(j,K),ve=3*Math.max(O,H);Math.abs(se)>.001?Le>ve&&(j*=ve/Le,K*=ve/Le):(j=A[u]*H,K=d[u]*H),ot(x[u]-j,w[u]-K),ot(x[u]-A[u]*H,w[u]-d[u]*H)}for(let u=kt+1;u<S-1;u++)g[m++]=kt,g[m++]=u,g[m++]=u+1;f++}this.geometry.setDrawRange(0,m),this.corner.needsUpdate=!0,this.order.needsUpdate=!0,this.table.needsUpdate=!0,this.shards.visible=m>0,this.dust&&(this.dust.visible=t<$t);const l=this.material.uniforms;l.tSheet.value=a,l.tUnder.value=s,l.uRes.value.set(h,o),l.uSheetTall.value=o,this.dustMaterial.uniforms.uRes.value.set(h,o),this.dustMaterial.uniforms.uTime.value=t,e.render(this.scene,this.camera)}dispose(){this.geometry.dispose(),this.dust?.geometry.dispose(),this.material.dispose(),this.dustMaterial.dispose(),this.table.dispose()}}const ge=.014,Kt=30,Lt=1/Math.tan(Kt/2*Math.PI/180),Ct=.9,Ta=14,Sa=.7,Ra=.24,Da=.035,Qe=.7,Et=(c,e)=>{const a=c-Ra-e;return a<=0?0:1-Math.exp(-a/Da)+.08*Math.min(a,2)},Fa=2.3,La=.08,Ca=1/48,Ea=6,rt=[.745,.38],za=`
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
`,Ua=`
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
   float since=uTime-vCrack,open=${Sa.toFixed(2)}*uPx*smoothstep(0.0,.04,since);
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
`,Pa="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}",qa=`
 varying vec2 vUv;
 uniform sampler2D tUnder,tLayer,tSheet;
 uniform float uHasUnder;
 void main(){
  vec4 s=texture2D(tLayer,vUv);
  vec3 world=uHasUnder>.5?texture2D(tUnder,vUv).rgb:texture2D(tSheet,vUv).rgb;
  gl_FragColor=vec4(world*(1.0-min(s.a,1.0))+s.rgb,1.0);
 }
`;function _a(c){let e=c>>>0;return()=>{e=e+1831565813>>>0;let a=e;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296}}const Wa=(c,e,a)=>{const s=Math.min(1,Math.max(0,(a-c)/(e-c)));return s*s*(3-2*s)};function Na(c,e,a){const s=[[1,0,e],[-1,0,e],[0,1,a],[0,-1,a]];let t=c;for(const[h,o,r]of s){const i=[];for(let n=0;n<t.length;n++){const p=t[n],g=t[(n+1)%t.length],k=h*p.x+o*p.y-r,f=h*g.x+o*g.y-r;k<=0&&i.push(p),(k<0&&f>0||k>0&&f<0)&&i.push(p.clone().lerp(g,k/(k-f)))}if(t=i,t.length<3)return[]}return t}class Ia{camera=new Ot(Kt,1,.05,20);scene=new Te;flat=new Te;ortho=new at(-1,1,1,-1,0,1);material=new J({vertexShader:za,fragmentShader:Ua,side:dt,depthTest:!0,depthWrite:!0,blending:Nt,blendEquation:ct,blendSrc:ke,blendDst:ke,blendEquationAlpha:ct,blendSrcAlpha:ke,blendDstAlpha:ke,uniforms:{tSheet:{value:null},tUnder:{value:null},uRes:{value:new N(1,1)},uAspect:{value:1.6},uPx:{value:.002},uTime:{value:0},uWeight:{value:1},uRefract:{value:Ct},uKnock:{value:0}}});layMaterial=new J({vertexShader:Pa,fragmentShader:qa,depthTest:!1,depthWrite:!1,blending:_e,uniforms:{tUnder:{value:null},tLayer:{value:null},tSheet:{value:null},uHasUnder:{value:1}}});shards=[];key="";layer=null;flight=new Aa(Lt,ge,Ct,Qe,Et,rt);q=new et;v=new W;one=new W(1,1,1);back=new vt;constructor(){const e=new ce(new Ne(2,2),this.layMaterial);e.frustumCulled=!1,this.flat.add(e)}async compile(e){this.build(1.6,.45,.34,[-.305,-.054,.051,.166]),await fe(e,this.scene,this.camera),await fe(e,this.flat,this.ortho),await this.flight.compile(e)}build(e,a,s,t){const h=[e.toFixed(3),a.toFixed(3),s.toFixed(3)].join();if(h===this.key)return;this.key=h;for(const d of this.shards)this.scene.remove(d.mesh),d.mesh.geometry.dispose();const o=_a(20261220),r=new N((rt[0]-.5)*2*e,(rt[1]-.5)*2),i=15,n=[.045,.13,.28,.5,.82,1.3,2,3.1,4.4],p=o()*Math.PI*2,g=Array.from({length:i},(d,y)=>p+(y+.7*(o()-.5))*Math.PI*2/i),k=(d,y)=>{const M=(d%i+i)%i,R=g[M]+(d>=i?Math.PI*2:0)+.08*(o()-.5)*(y>0?1:0),T=n[y]*(.88+.24*o());return new N(r.x+Math.cos(R)*T*1.1,r.y+Math.sin(R)*T)},f=Array.from({length:i+1},(d,y)=>n.map((M,R)=>k(y,R)));for(let d=0;d<n.length;d++)f[i][d]=f[0][d];const S=[];for(let d=0;d<i;d++){S.push([r.clone(),f[d][0],f[d+1][0]]);let y=0;for(let M=1;M<n.length;M++){if(M<n.length-1&&M>1&&o()<.35)continue;const R=f[d].slice(y,M+1),T=f[d+1].slice(y,M+1).reverse(),l=[...R,...T];M-y===1&&o()<.3?(S.push([f[d][y],f[d][M],f[d+1][M]]),S.push([f[d][y],f[d+1][M],f[d+1][y]])):S.push(l),y=M}}const m=(d,y)=>new N((d-.5)*2*e,(y-.5)*2),x=[m(a+t[0]*s/e,.07),m(a-.15*s/e,.44+.75*s),m(a+.25*s/e,.44+.6*s)],w=e+.01,A=1.01;this.shards=[];for(const d of S){const y=Na(d,w,A);if(y.length<3)continue;const M=y.reduce((P,L)=>P.add(L),new N).multiplyScalar(1/y.length),R=new N((o()-.5)*.05,(o()-.5)*.05),T=new ce(this.geometry(y,M,r,w,A,R),this.material);T.matrixAutoUpdate=!1,T.frustumCulled=!1,this.scene.add(T);const l=y.reduce((P,L,V)=>{const B=y[(V+1)%y.length];return P+L.x*B.y-B.x*L.y},0)/2,v=1-Math.min(1,Math.sqrt(Math.abs(l))/.6),b=M.distanceTo(r),F=b>1e-4?M.clone().sub(r).normalize():new N(1,0),E=o()*Math.PI*2,z=P=>y.every((L,V)=>{const B=y[(V+1)%y.length];return(B.x-L.x)*(P.y-L.y)-(B.y-L.y)*(P.x-L.x)>=0});o(),o();const q=(.035+.05*o())*(1+1.6*v),U=.01+.05*o()*(1+v);o(),o(),o(),this.shards.push({mesh:T,poly:y,c:M,d:b,dir:F,shift:R,axis:new W(Math.cos(E),Math.sin(E),0),tilt:q,deep:U,late:.04*o(),keep:x.some(z)})}this.flight.build(this.shards,r,e)}geometry(e,a,s,t,h,o){const r=[],i=[],n=[],p=[],g=[],k=[],f=(x,w,A,d,y,M,R)=>{r.push(x,w,A),i.push(...d),n.push(y),p.push(M),g.push(R),k.push(o.x,o.y)},S=x=>Math.abs(Math.abs(x.x)-t)<1e-4||Math.abs(Math.abs(x.y)-h)<1e-4;for(let x=0;x<e.length;x++){const w=e[x],A=e[(x+1)%e.length],d=A.clone().sub(w),y=Math.max(d.length(),1e-6),M=Math.abs(d.x*(a.y-w.y)-d.y*(a.x-w.x))/y,R=S(w)&&S(A)&&(Math.abs(w.x-A.x)<1e-4||Math.abs(w.y-A.y)<1e-4),T=R?1e9:w.clone().add(A).multiplyScalar(.5).distanceTo(s)/Ta,l=R?1e3:0;f(a.x,a.y,0,[0,0,1],0,M+l,T),f(w.x,w.y,0,[0,0,1],0,l,T),f(A.x,A.y,0,[0,0,1],0,l,T);const v=[d.y/y,-d.x/y,0];f(w.x,w.y,0,v,1,1,0),f(A.x,A.y,0,v,1,1,0),f(w.x,w.y,-ge,v,1,1,0),f(A.x,A.y,0,v,1,1,0),f(A.x,A.y,-ge,v,1,1,0),f(w.x,w.y,-ge,v,1,1,0)}const m=new It;return m.setAttribute("position",new ne(new Float32Array(r),3)),m.setAttribute("normal",new ne(new Float32Array(i),3)),m.setAttribute("aFace",new ne(new Float32Array(n),1)),m.setAttribute("aEdge",new ne(new Float32Array(p),1)),m.setAttribute("aCrack",new ne(new Float32Array(g),1)),m.setAttribute("aShift",new ne(new Float32Array(k),2)),m}place(e){for(const a of this.shards){const s=Et(e,a.late);a===this.shards[0]&&(this.material.uniforms.uKnock.value=s),this.q.setFromAxisAngle(a.axis,a.tilt*s),a.mesh.matrix.compose(this.v.set(a.c.x,a.c.y,a.deep*s-ge/2),this.q,this.one).multiply(this.back.makeTranslation(-a.c.x,-a.c.y,ge/2)),a.mesh.matrixWorldNeedsUpdate=!0}}revealed(e){return Wa(Qe,Qe+.75,e)}draw(e,a,s,t,h,o,r,i,n,p,g){const k=r/i;if(this.build(k,n,p,g),(!this.layer||this.layer.width!==r||this.layer.height!==i)&&(Bt(this.layer),this.layer=new Me(r,i,{type:qe,minFilter:re,magFilter:re,depthBuffer:!0,stencilBuffer:!1})),h>Qe){const M=e.autoClear,R=e.getRenderTarget(),T=e.getClearColor(new ft),l=e.getClearAlpha();e.autoClear=!1,e.setRenderTarget(this.layer),e.setClearColor(0,0),e.clear(!0,!0,!1),o||this.flight.draw(e,s,t??s,h,r,i),this.lay(e,a,s,t),e.autoClear=M,e.setRenderTarget(R),e.setClearColor(T,l);return}const f=this.camera;f.aspect=k,f.position.set(0,0,Lt),f.lookAt(0,0,0);const S=this.material.uniforms;S.tSheet.value=s,S.tUnder.value=t??s,S.uRes.value.set(r,i),S.uAspect.value=k,S.uPx.value=2/i;const m=o?1:Ea;S.uWeight.value=1/m;const x=e.autoClear,w=e.getRenderTarget(),A=e.getClearColor(new ft),d=e.getClearAlpha();e.setRenderTarget(this.layer),e.autoClear=!1,e.setClearColor(0,0),e.clear(!0,!0,!1);const y=[[.25,-.17],[-.33,.08],[.08,.42],[-.08,-.42],[.42,.25],[-.42,-.25]];for(let M=0;M<m;M++){const R=Math.max(0,h-Ca*(M+.5)/m);this.place(R),S.uTime.value=R,m>1?f.setViewOffset(r,i,y[M][0],y[M][1],r,i):f.clearViewOffset(),f.updateProjectionMatrix(),e.clear(!1,!0,!1),e.render(this.scene,f)}f.clearViewOffset(),this.lay(e,a,s,t),e.autoClear=x,e.setRenderTarget(w),e.setClearColor(A,d)}lay(e,a,s,t){const h=this.layMaterial.uniforms;h.tLayer.value=this.layer.texture,h.tUnder.value=t,h.tSheet.value=s,h.uHasUnder.value=t?1:0,e.setRenderTarget(a),e.render(this.flat,this.ortho)}dispose(){for(const e of this.shards)e.mesh.geometry.dispose();this.material.dispose(),this.layMaterial.dispose(),this.layer?.dispose(),this.flight.dispose()}}const oe={wide:23.369,tall:14.5641,foot:[.57365,.0357],height:13.524,day:"/relay/textures/stage/tree-day.webp",back:"/relay/textures/stage/tree-back.webp"},Vt=`
 uniform float uDay,uLampI,uTime,uMist;
 uniform vec3 uLamp,uEye,uLampTint;
`,Oa="varying vec2 vNdc;void main(){vNdc=position.xy;gl_Position=vec4(position.xy,1.0,1.0);}",Ba=`
 ${Vt}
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
`,zt="varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.0);}",Ga=`
 ${Vt}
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
`,Ha="uniform sampler2D tDay;varying vec2 vUv;void main(){if(texture2D(tDay,vUv).a<.5)discard;gl_FragColor=vec4(1.0);}",be=[1536,768];class $a{scene=new Te;shared={uDay:{value:0},uLampI:{value:.3},uTime:{value:0},uMist:{value:0},uLamp:{value:new W(2.5,2.6,-60)},uEye:{value:new W},uLampTint:{value:new W(1,.74,.4)}};envMaterial;treeMaterial;treeDepth;tree;figure=null;env;plates=[];shadow=new Me(be[0],be[1],{depthBuffer:!0,depthTexture:new oa(be[0],be[1],ra)});lampCamera=new at(-17.5,17.5,8.6,-8.6,1,220);shadowMatrix=new vt;inverse=new vt;height=oe.height;constructor(e){this.envMaterial=new J({vertexShader:Oa,fragmentShader:Ba,depthTest:!1,depthWrite:!1,blending:_e,uniforms:{...this.shared,uInverse:{value:this.inverse},uShadowMatrix:{value:this.shadowMatrix},tShadow:{value:this.shadow.depthTexture},tNoise:e,uShadowTexel:{value:[1/be[0],1/be[1]]},uSoft:{value:2},uWalker:{value:0},uHalo:{value:400}}}),this.env=new ce(new Ne(2,2),this.envMaterial),this.env.frustumCulled=!1,this.env.renderOrder=-10;const a={...this.shared,tDay:{value:null},tBack:{value:null},tNoise:e};this.treeMaterial=new J({vertexShader:zt,fragmentShader:Ga,uniforms:a,side:dt,...ua}),this.treeDepth=new J({vertexShader:zt,fragmentShader:Ha,uniforms:a,side:dt});const s=new Ne(oe.wide,oe.tall);s.translate((.5-oe.foot[0])*oe.wide,(.5-oe.foot[1])*oe.tall,0),this.tree=new ce(s,this.treeMaterial),this.tree.frustumCulled=!1,this.scene.add(this.env,this.tree)}async compile(e,a){const[s,t,h]=await Promise.all([St(oe.day),St(oe.back),ca.load()]);this.figure=h,h.root.rotation.y=Math.PI/2,this.scene.add(h.root),s.anisotropy=4;for(const o of[s,t])await na(e,o),this.plates.push(o);this.treeMaterial.uniforms.tDay.value=s,this.treeMaterial.uniforms.tBack.value=t,await fe(e,this.scene,a),this.swap(!0),await fe(e,this.scene,this.lampCamera),this.swap(!1)}swap(e){this.tree.material=e?this.treeDepth:this.treeMaterial,this.env.visible=!e}draw(e,a,s,t,h,o,r){const i=this.shared;i.uTime.value=t,i.uEye.value.copy(a.position);const n=this.figure;if(n){n.root.position.set(h,0,.6),n.walking(o);const f=n.uniforms;f.uTime.value=t,f.uWind.value=.5+.35*Math.sin(t*.9)+.15*Math.sin(t*2.3),f.uColour.value.setRGB(.0012+(.016-.0012)*i.uDay.value,.0012+(.016-.0012)*i.uDay.value,.0012+(.018-.0012)*i.uDay.value)}const p=i.uLamp.value,g=this.scratch.set(3.5,this.height*.47,0),k=this.fall.set(3.5,0,0).sub(p).normalize();this.lampCamera.position.copy(g).addScaledVector(k,-110),this.lampCamera.up.set(0,1,0),this.lampCamera.lookAt(g),this.lampCamera.updateMatrixWorld(!0),this.lampCamera.updateProjectionMatrix(),this.shadowMatrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(this.lampCamera.projectionMatrix).multiply(this.lampCamera.matrixWorldInverse),this.envMaterial.uniforms.uSoft.value=r,this.envMaterial.uniforms.uWalker.value=h,this.envMaterial.uniforms.uHalo.value=420*Math.pow(.0016,Math.min(1,i.uLampI.value/16)),this.inverse.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).invert(),this.swap(!0),e.setRenderTarget(this.shadow),e.clear(),e.render(this.scene,this.lampCamera),this.swap(!1),e.setRenderTarget(s),e.clear(),e.render(this.scene,a)}scratch=new W;fall=new W;dispose(){this.tree.geometry.dispose(),this.figure?.dispose(),this.env.geometry.dispose();for(const e of[this.envMaterial,this.treeMaterial,this.treeDepth])e.dispose();for(const e of this.plates)e.dispose();this.shadow.depthTexture?.dispose(),this.shadow.dispose()}}const nt="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}",ja=`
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
`,Ka=`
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
`,Va=`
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
`,Ya=c=>(c.generateMipmaps=!0,c.minFilter=tt,c.needsUpdate=!0,c),Qa=c=>c*(.62+.38*c),Pe=.5,Xe=.12,Je=.46,Ut=2.5,Xa=[-.5,.3,-.2],yt=.03,Ja=.016,Pt=.05,Za=.7,qt=.03,es=9,ts=1/48,as=6,_t=c=>{const e=c-yt;return e<=0?0:1-(1-Pt-qt)*Math.exp(-e/Ja)-Pt*Math.exp(-e/Za)-qt*Math.exp(-e/es)},Ze=c=>{const a=c-.08;return a<=0?0:a<.42?a/.42*(a/.42):1-.05*Math.exp(-(a-.42)*9)*Math.abs(Math.sin((a-.42)*26))},Wt=[-.305,-.054,.051,.166],ss=60,lt=69.3,is=1.7,os=.34,ht=.52,rs=7.8,ut=[5.55,6.65,-60];class us{id="gesture";noise=Ya(la());world=new $a({value:this.noise});camera=new Ot(21,1,1,4e3);flat=new Te;ortho=new at(-1,1,1,-1,0,1);quad=new ce(new Ne(2,2));raysMaterial=new J({vertexShader:nt,fragmentShader:ja,depthTest:!1,depthWrite:!1,blending:_e,uniforms:{tWorld:{value:null},uLampUv:{value:new N(.5,.5)},uHorizon:{value:.4}}});ringMaterial=new J({vertexShader:nt,fragmentShader:Ka,depthTest:!1,depthWrite:!1,blending:_e,uniforms:{tWorld:{value:null},tRays:{value:null},tNoise:{value:this.noise},uAspect:{value:1.6},uStroke:{value:0},uSince:{value:0},uWet:{value:1},uReveal:{value:0},uFill:{value:0},uRing:{value:.3},uRingScale:{value:1},uOpen:{value:0},uRays:{value:0},uVeil:{value:0},uSpill:{value:0},uGleam:{value:2.2},uHairs:{value:42},uTime:{value:0},uFilm:{value:1},uWhite:{value:0},uDebug:{value:0},uCentre:{value:new N(.5,ht)},uGlowTexel:{value:new N}}});breakMaterial=new J({vertexShader:nt,fragmentShader:Va,depthTest:!1,depthWrite:!1,blending:_e,uniforms:{tPicture:{value:null},tNoise:{value:this.noise},uAspect:{value:1.6},uAt:{value:[0,0,0]},uRush:{value:[0,0,0]},uMark:{value:[0,0,0]},uSince:{value:[0,0,0]},uDrop:{value:[0,0,0,0]},uTrunk:{value:.5},uHorizon:{value:.44},uPixel:{value:.001},uTree:{value:.35},uTime:{value:0}}});drawn=new Ce(X.stroke,Pe+.45);opened=new Ce(X.stroke,2.6);flared=new Ce(X.burst,Ut);cast=new Ce(X.cast,as);wound=new Ce(X.twist,Fa+.05,X.end-.004-X.twist);shatter=new Ia;walked=new ha(X.stroke,ss);state={burst:0,settle:0,twist:0};sheet=null;seen=null;line=new fa;rays=null;picture=null;point=new W;last={trunk:.5,tree:.35};constructor(){this.quad.frustumCulled=!1,this.flat.add(this.quad)}async load(e){await this.world.compile(e,this.camera);for(const a of[this.raysMaterial,this.ringMaterial,this.breakMaterial])this.quad.material=a,await fe(e,this.flat,this.ortho);await this.shatter.compile(e),await this.line.load(e)}targets(e,a){this.seen&&this.seen.width===e&&this.seen.height===a||(Bt(this.seen,this.rays,this.picture,this.sheet),this.sheet=null,this.held=!1,this.seen=new Me(e,a,{type:qe,minFilter:re,magFilter:re,samples:4,depthBuffer:!0,stencilBuffer:!1}),this.rays=new Me(Math.max(2,e>>1),Math.max(2,a>>1),{type:qe,minFilter:tt,magFilter:re,generateMipmaps:!0,depthBuffer:!1,stencilBuffer:!1}),this.picture=new Me(e,a,{type:qe,minFilter:re,magFilter:re,depthBuffer:!1,stencilBuffer:!1}))}held=!1;forget(){this.held=!1}frameOf(e,a,s){return this.point.set(e,a,s).project(this.camera),{x:this.point.x*.5+.5,y:this.point.y*.5+.5}}render(e,a){const{gl:s,p:t}=e;this.targets(e.width,e.height);const h=this.seen,o=this.rays,r=this.picture,i=e.aspect<.85,{dt:n}=e,p=e.reduced,g=this.drawn.step(t,n,p),k=this.opened.step(t,n,p),f=this.flared.step(t,n,p),S=Qa(Math.min(g/Pe,1)),m=f>=Je,x=m?1:.9*He((f-Xe)/(Je-Xe)),w=He((f-Je)/(Ut-Je)),A=f>0&&f<Xe?1-.4*Math.sin(Math.PI*f/Xe):1,d=this.cast.step(t,n,p),y=this.wound.step(t,n,p),M=this.shatter.revealed(y);if(this.state={burst:x,settle:w,twist:M},y<=0&&(this.held=!1),y>La&&this.held&&this.sheet){this.shatter.draw(s,a,this.sheet.texture,e.under,y,p,e.width,e.height,this.last.trunk,this.last.tree,Wt);return}const R=Math.min(.3,.37*e.aspect),T=Math.max(0,k-Pe)/(2.6-Pe),l=1+.15*T*T/(T+.12)+.14*ue(.05,.9,x),v=He(($e(t)-$e(X.burst))/($e(X.twist)-$e(X.burst))),b=m?(i?68:37)*(1.045-.075*v):rs/R/l,F=m?i?1:2.2:7,E=m?.44:.5+(ht-.5-.62*R)*l;this.camera.aspect=e.aspect,this.camera.fov=2*Math.atan(b/2/lt)*180/Math.PI;const z=m?os:is;this.camera.position.set(F,z,lt),this.camera.lookAt(F,z+lt*Math.tan((.5-E)*this.camera.fov*Math.PI/180),0),this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld(!0);const q=this.world.shared,U=1-Math.pow(1-w,3),P=e.reduced?1:1+.07*Math.sin(e.time*1.3)+.04*Math.sin(e.time*3.1);q.uDay.value=m?1:0,q.uMist.value=(p?0:e.time)+9*k,q.uLampI.value=m?1+13*Math.pow(1-w,6):.45*P*A+13.5*Math.pow(x/.9,2.2),q.uLamp.value.set(ut[0]+(m?34*U:0),ut[1]+(m?150*U:0),ut[2]),q.uLampTint.value.set(1,m?.74+.26*U:.74,m?.4+.6*U:.4);const L=da*this.walked.step(t,n,p),V=5.6+L,B=s.getRenderTarget(),_=s.getClearColor(new ft),ee=s.getClearAlpha(),te=s.autoClear;s.autoClear=!0,s.setClearColor(0,0),this.world.draw(s,this.camera,h,e.reduced?0:e.time,V,L,m?2+7*U:1.6);const le=q.uLamp.value,he=this.frameOf(le.x,le.y,le.z),$=this.frameOf(F,z,-1e6),Z=this.raysMaterial.uniforms;Z.tWorld.value=h.texture,Z.uLampUv.value.set(he.x,he.y),Z.uHorizon.value=$.y,this.quad.material=this.raysMaterial,s.setRenderTarget(o),s.render(this.flat,this.ortho);const C=this.ringMaterial.uniforms;C.tWorld.value=h.texture,C.tRays.value=o.texture,C.uAspect.value=e.aspect,C.uRing.value=R,C.uRingScale.value=l,C.uCentre.value.set(.5,.5+(ht-.5)*l),C.uHairs.value=Math.min(110,Math.max(30,2*R*.19*e.full/1.5)),C.uTime.value=e.reduced?0:e.time,C.uStroke.value=S,C.uSince.value=g,C.uReveal.value=ue(.25,1.9,k),C.uWet.value=1-ue(Pe,2.4,k),C.uFill.value=ue(.05,.6,x),C.uSpill.value=.9*ue(.2,.7,x),C.uOpen.value=m?1:ue(.55,.88,x);const me=m?Math.pow(1-w,8):1;C.uRays.value=(.1+2*ue(0,.6,x))*me,C.uVeil.value=(.02+3.2*Math.pow(x,2.6))*me,C.uFilm.value=m?0:1,C.uWhite.value=m?Math.pow(1-w,7):ue(.82,.97,x),C.uGlowTexel.value.set(18/o.width,18/o.height),C.uGleam.value=2.2+(e.reduced?0:e.time*.21)+(e.pointer.active?(e.pointer.x-.5)*1.6:0),this.quad.material=this.ringMaterial,s.setRenderTarget(r),s.render(this.flat,this.ortho),e.inside||this.line.draw(s,r,e.aspect,$.y,He((f-.55)/.8));const de=this.frameOf(0,0,0),I=this.breakMaterial.uniforms;I.tPicture.value=r.texture,I.uAspect.value=e.aspect;const Y=this.world.height/b,Se=I.uAt.value,Ie=I.uRush.value,Re=I.uMark.value,De=I.uSince.value,Q=I.uDrop.value;Xa.forEach((we,ae)=>{const xe=we*Y;Se[ae]=xe*_t(d),Ie[ae]=p?0:Se[ae]-xe*_t(d-ts),Re[ae]=d<=yt?0:p?1:1-Math.exp(-(d-yt)/(we>0?.05:.22)),De[ae]=d}),Q[0]=p?d>0?1:0:Ze(d),Q[1]=p?Q[0]:Ze(d-.05),Q[2]=p?Q[0]:Ze(d-.11),Q[3]=p?Q[0]:Ze(d-.03),I.uTree.value=Y,I.uTime.value=e.reduced?0:e.time,I.uTrunk.value=de.x,I.uHorizon.value=$.y,I.uPixel.value=1/e.height,this.quad.material=this.breakMaterial,y<=0?(s.setRenderTarget(a),s.render(this.flat,this.ortho)):(this.sheet??=new Me(e.width,e.height,{type:qe,minFilter:tt,magFilter:re,generateMipmaps:!0,depthBuffer:!1,stencilBuffer:!1}),s.setRenderTarget(this.sheet),s.render(this.flat,this.ortho),this.last={trunk:de.x,tree:Y},this.held=!0,this.shatter.draw(s,a,this.sheet.texture,e.under,y,p,e.width,e.height,de.x,Y,Wt)),s.setRenderTarget(B),s.setClearColor(_,ee),s.autoClear=te}look(){const{burst:e,settle:a}=this.state;if(e<=0)return{bloom:.5,threshold:.8,radius:.62,grade:.6,vignette:.5,light:!1};if(e<.9)return{bloom:.5+.55*e,threshold:.8-.18*e,radius:.7,grade:.6,vignette:.5-.3*e,light:e>.6};const s=1-Math.pow(1-a,2),t={bloom:1.05-.95*s,threshold:.62+.34*s,radius:.7-.25*s,grade:.6-.18*s,vignette:.2},h=this.state.twist,o=(r,i)=>r+(i-r)*h;return{bloom:o(t.bloom,Ee.bloom),threshold:o(t.threshold,Ee.threshold),radius:o(t.radius,Ee.radius),grade:o(t.grade,Ee.grade),vignette:o(t.vignette,Ee.vignette),light:!0}}dispose(){this.line.dispose(),this.world.dispose(),this.noise.dispose(),this.quad.geometry.dispose(),this.raysMaterial.dispose(),this.ringMaterial.dispose(),this.breakMaterial.dispose(),this.shatter.dispose(),this.sheet?.dispose(),this.seen?.dispose(),this.rays?.dispose(),this.picture?.dispose()}}export{us as GestureAct};
