import{i as ke,j as Je,e as J,M as de,k as _e,U as lt,X as Xt,Y as Zt,Z as Jt,_ as _t,$ as ea,a0 as Wt,m as pe,V as O,N as ta,O as Mt,f as be,g as ht,C as Nt,D as aa,R as sa,F as ia,B as he,a1 as kt,a2 as It,a3 as oa,Q as Ze,b as W,a as ra,I as Ie,n as Gt,q as ut,h as qe,d as ct,y as na,a4 as la,l as dt,W as ha,a5 as ua,a6 as ca,o as da,a7 as X,t as Ce,a8 as Ge,z as He,J as ce,K as va}from"./index-Dajwc1OJ.js";import{B as Fe,L as fa}from"./beat-JqWydnfU.js";import{E as pa,F as ma,P as wa,R as ze}from"./look-BRTiPMaz.js";const At=300,xa={wide:"/relay/textures/stage/plain-line-wide.webp",tall:"/relay/textures/stage/plain-line-tall.webp"};class ya{scene=new ke;camera=new Je(0,1,1,0,-1,1);material=new J({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{tLine:{value:null},uOut:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:"uniform sampler2D tLine;uniform float uOut;varying vec2 vUv;void main(){float on=smoothstep(0.0,.34,uOut*1.34-vUv.x);gl_FragColor=vec4(vec3(.011,.012,.014),texture2D(tLine,vUv).r*on);}"});quad=new de(new _e(1,1),this.material);pictures={};constructor(){this.quad.frustumCulled=!1,this.scene.add(this.quad)}async load(e){for(const a of["wide","tall"]){const s=this.pictures[a]=await lt(xa[a]);s.format=Xt,s.colorSpace=Zt,s.wrapS=s.wrapT=Jt,s.generateMipmaps=!0,s.minFilter=_t,s.magFilter=ea,s.anisotropy=4,await Wt(e,s)}this.material.uniforms.tLine.value=this.pictures.wide,await pe(e,this.scene,this.camera)}draw(e,a,s,t,n){if(n<=0)return;const o=s<1.05,l=this.pictures[o?"tall":"wide"],{width:i,height:c}=l.image,g=i/At,f=c/At,x=Math.min((o?.62:.4)*s/g,(o?.4:.42)*t/f*(o?1:1.05),o?1:.15);this.quad.scale.set(x*g/s,x*f,1),this.quad.position.set(.5,t*(o?.47:.5),0),this.material.uniforms.tLine.value=l,this.material.uniforms.uOut.value=n;const y=e.autoClear;e.autoClear=!1,e.setRenderTarget(a),e.render(this.scene,this.camera),e.autoClear=y}dispose(){this.quad.geometry.dispose(),this.material.dispose();for(const e of Object.values(this.pictures))e.dispose()}}const Be=0,Ee=1,Oe=2,$e=3,me=10;function ga(h){let e=h>>>0;return()=>{e=e+1831565813>>>0;let a=e;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296}}const Me=h=>Math.abs(h.reduce((e,a,s)=>{const t=h[(s+1)%h.length];return e+a.x*t.y-t.x*a.y},0)/2),vt=h=>h.reduce((e,a)=>e.add(a),new O).multiplyScalar(1/h.length);function ba(h,e,a,s,t){const n={at:[],kind:[]},o={at:[],kind:[]},l=(i,c,g)=>{i.at.push(c),i.kind.push(g)};return h.at.forEach((i,c)=>{const g=h.at[(c+1)%h.at.length],f=h.kind[c],x=(i.x-e)*s+(i.y-a)*t,y=(g.x-e)*s+(g.y-a)*t;if(x>=0?l(n,i,f):l(o,i,f),x>=0!=y>=0){const A=i.clone().lerp(g,x/(x-y));x>=0?(l(n,A,Oe),l(o,A,f)):(l(o,A,Oe),l(n,A,f))}}),[n,o]}function ft(h,e,a=0){const s=h.at,t=s.length,n=Math.sign(s.reduce((i,c,g)=>{const f=s[(g+1)%t];return i+c.x*f.y-f.x*c.y},0));if(a>8||t<4)return[h];let o=null;for(let i=0;i<t;i++){const c=s[i],g=s[(i+t-1)%t],f=s[(i+1)%t];if(((c.x-g.x)*(f.y-c.y)-(c.y-g.y)*(f.x-c.x))*n>=-1e-6*g.distanceTo(c)*f.distanceTo(c))continue;const y=Math.atan2(c.y-g.y,c.x-g.x);let M=Math.atan2(c.y-f.y,c.x-f.x)-y;for(;M>Math.PI;)M-=2*Math.PI;for(;M<-Math.PI;)M+=2*Math.PI;for(const d of[0,.25,.5,.75,1]){const p=Math.cos(y+M*d),k=Math.sin(y+M*d);let v=-1,w=1/0,b=0;for(let m=0;m<t;m++){if(m===i||(m+1)%t===i)continue;const D=s[m],P=s[(m+1)%t],F=P.x-D.x,E=P.y-D.y,U=p*E-k*F;if(Math.abs(U)<1e-12)continue;const C=((D.x-c.x)*E-(D.y-c.y)*F)/U,q=((D.x-c.x)*k-(D.y-c.y)*p)/U;C>1e-6&&q>=0&&q<=1&&C<w&&(w=C,v=m,b=q)}if(v<0)continue;const T=s[v].clone().lerp(s[(v+1)%t],b),S={at:[],kind:[]},R={at:[],kind:[]};for(let m=i;S.at.push(s[m]),S.kind.push(h.kind[m]),m!==v;m=(m+1)%t);S.at.push(T),S.kind.push(e),R.at.push(T),R.kind.push(h.kind[v]);for(let m=(v+1)%t;m!==i;m=(m+1)%t)R.at.push(s[m]),R.kind.push(h.kind[m]);R.at.push(c),R.kind.push(e);const r=Math.min(Me(S.at),Me(R.at));(!o||r>o.size)&&(o={size:r,parts:[S,R]})}}if(o)return o.parts.flatMap(i=>ft(i,e,a+1));if(t<=me)return[h];const l=t>>1;return[{at:s.slice(0,l+1),kind:[...h.kind.slice(0,l),e]},{at:[...s.slice(l),s[0]],kind:[...h.kind.slice(l),e]}].flatMap(i=>ft(i,e,a+1))}function pt(h,e,a,s,t,n=0){const o=Me(h.at),l=Math.sqrt(o);let i=0,c=1,g=0;for(const M of h.at)for(const d of h.at){const p=M.distanceTo(d);p>i&&(i=p,c=(d.x-M.x)/p,g=(d.y-M.y)/p)}const f=i*i/Math.max(o,1e-9),x=Math.max(s,(.34+.12*a)*(.6+t())),y=n>0&&o>.02&&l>s&&t()<.3;if(n>6||o<.012||l<=x&&!y&&!(i>.9&&f>6&&l>s))return[h];const A=vt(h.at);for(let M=0;M<4;M++){let d,p;if(f>5){const b=(t()-.5)*.7;d=c*Math.cos(b)-g*Math.sin(b),p=c*Math.sin(b)+g*Math.cos(b)}else{const b=t()<.45,T=(t()-.5)*.8,S=b?-e.y:e.x,R=b?e.x:e.y;d=S*Math.cos(T)-R*Math.sin(T),p=S*Math.sin(T)+R*Math.cos(T)}const k=M<3?.55*l*(t()-.5):0,[v,w]=ba(h,A.x+d*k,A.y+p*k,d,p);if(!(v.at.length<3||w.at.length<3||v.at.length>me||w.at.length>me||Math.min(Me(v.at),Me(w.at))<.12*o))return[...pt(v,e,a,s,t,n+1),...pt(w,e,a,s,t,n+1)]}return[h]}const Ht=1/48,Bt=.0125,mt=4.2,Ma=.14,xt=8+me,je=xt+3,Ue=1024,ka={wide:320,tall:160},Aa={wide:700,tall:300},$t=2.25,Sa="varying float vRow;void main(){vRow=position.z;gl_Position=vec4(position.xy,0.0,1.0);}",jt=`
 // the light of the world behind, as it stands in its own picture: the sky's, the floor's, and the lamp's among the cliffs
 const vec3 SKY=vec3(.33,.57,.95),FLOOR=vec3(.285,.343,.448),WARM=vec3(1.0,.60,.31);
`,Ta=(h,e,a)=>`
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
  for(int i=0;i<${me};i++){
   if(i>=sides)break;
   vec4 e=row(8+i);float w=abs(e.w),d=dot(e.xy,s)+e.z,c=spread(d,w);
   cover*=c;
   if(flank){
    float back=max(row(${xt}+i/4)[i%4],0.0),o=spread(d+back,w),here=max(o-c,0.0);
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
  float day=mix(1.0,${Ma.toFixed(2)},smoothstep(0.0,1.0,lift))*plate,holds=max(ink,day);
  // ── the glass: what it mirrors, more and more toward a slant; the lamp's glint, as broad as it turned while the shutter was open ──
  vec3 n=tn.xyz,eye=normalize(vec3(-(s.x*px-aspect),-(s.y*px-1.0),${h.toFixed(4)})),lamp=normalize(vec3(-.35,.5,.8));
  float face=clamp(dot(n,eye),0.0,1.0),F=.04+.96*pow(1.0-face,5.0),mirror=2.0*F/(1.0+F)*lift;
  vec3 r=reflect(-eye,n);
  // (the lamp hangs near, in front of the wall: its glint is a spot that runs over a piece, not the whole of it going white)
  vec3 here=vec3((s.x*px-aspect)/big,(s.y*px-1.0)/big,${h.toFixed(4)}*(1.0-1.0/big)),toLamp=normalize(vec3(-.9,1.3,2.1)-here);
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
`,Ra=h=>`
 attribute vec4 iAt,iLook;attribute vec3 iFast,iSlow;
 uniform vec2 uRes;uniform float uTime;
 varying vec2 vAt;varying vec3 vShape;varying float vLight,vWarm;
 vec3 at(float t){float w=max(t-iAt.z,0.0);return vec3(iAt.xy,0.0)+iSlow*w+(iFast-iSlow)*iAt.w*(1.0-exp(-w/iAt.w))-vec3(0.0,.25*w*w,0.0);}
 void main(){
  float w=uTime-iAt.z;vec3 p=at(uTime),o=at(uTime-${Ht.toFixed(6)});
  float k=${h.toFixed(4)}/max(${h.toFixed(4)}-p.z,.05),ko=${h.toFixed(4)}/max(${h.toFixed(4)}-o.z,.05),tall=uRes.y;
  vec2 s=p.xy*k*tall*.5,v=s-o.xy*ko*tall*.5;
  float r=min(${Bt}*tall*abs(k-1.0),60.0),size=iLook.w*tall/900.0*min(k,2.5),wide=size+2.0*r,len=length(v);
  // (a grain is seen only when its face throws the light at the eye)
  float blink=pow(max(cos(iLook.x+iLook.y*w),0.0),48.0),lasts=1.0-smoothstep(.75,1.0,w/(${$t}-iAt.z));
  vLight=iLook.z*blink*lasts*size*size/(wide*(wide+len))*smoothstep(0.0,.012,w)*(1.0-smoothstep(3.4,${mt},k));
  vWarm=exp(-length(iAt.xy-p.xy)/.8);
  if(w<=0.0||vLight<.002){gl_Position=vec4(2.0,2.0,2.0,1.0);return;}
  vec2 along=len>1e-3?v/len:vec2(1.0,0.0),across=vec2(-along.y,along.x),half_=vec2(len*.5+wide,wide);
  vAt=position.xy*half_;vShape=vec3(len*.5,wide*.5,0.0);
  vec2 c=s-v*.5+along*vAt.x+across*vAt.y;
  gl_Position=vec4(c*2.0/uRes,0.0,1.0);
 }
`,Da=`
 varying vec2 vAt;varying vec3 vShape;varying float vLight,vWarm;
 ${jt}
 void main(){
  float d=length(vec2(max(abs(vAt.x)-vShape.x,0.0),vAt.y))/vShape.y,a=exp(-d*d*1.8)*vLight;
  gl_FragColor=vec4(mix(SKY*1.3,WARM*1.25,vWarm)*a,0.0);
 }
`,Ke=(h,e,a)=>{const s=Math.min(1,Math.max(0,(a-h)/(e-h)));return s*s*(3-2*s)},St=h=>h>=1?1:h/(h*h+(1+h)*(1-h*h)/2-(1-h*h*h)/3);class La{constructor(e,a,s,t,n,o){this.lens=e,this.thick=a,this.throwAt=t,this.knockOf=n,this.table.minFilter=this.table.magFilter=ta,this.table.generateMipmaps=!1;const l={transparent:!0,depthTest:!1,depthWrite:!1,blending:Nt,blendEquation:ht,blendSrc:be,blendDst:Mt,blendSrcAlpha:be,blendDstAlpha:Mt};this.material=new J({vertexShader:Sa,fragmentShader:Ta(e,s,o),...l,uniforms:{tData:{value:this.table},tSheet:{value:null},tUnder:{value:null},uRes:{value:new O(1,1)},uSheetTall:{value:1}}}),this.dustMaterial=new J({vertexShader:Ra(e),fragmentShader:Da,...l,uniforms:{uRes:{value:new O(1,1)},uTime:{value:0}}}),this.geometry.setAttribute("position",this.corner),this.geometry.setIndex(this.order),this.shards=new de(this.geometry,this.material),this.shards.frustumCulled=!1,this.scene.add(this.shards)}pieces=[];data=new Float32Array(je*Ue*4);table=new aa(this.data,je,Ue,sa,ia);corner=new he(new Float32Array(Ue*(me*3)*3),3).setUsage(kt);order=new he(new Uint16Array(Ue*(me*3-2)*3),1).setUsage(kt);geometry=new It;material;dustMaterial;dust=null;shards;scene=new ke;camera=new oa;q=new Ze;q2=new Ze;one=new Float64Array(9);two=new Float64Array(9);inv=new Float64Array(9);v=new W;async compile(e){await pe(e,this.scene,this.camera)}*build(e,a,s){const t=ga(22122026),n=s<.95,o=s+.01,l=1.01,i=Math.max(...e.map(r=>r.d)),c=(r,m)=>Math.abs(r.x-m.x)<1e-4&&Math.abs(Math.abs(r.x)-o)<1e-4||Math.abs(r.y-m.y)<1e-4&&Math.abs(Math.abs(r.y)-l)<1e-4,g=r=>2+5.5*Math.exp(-r/.32),f=[];for(const r of e){yield;const m={at:r.poly,kind:r.poly.map((F,E)=>c(F,r.poly[(E+1)%r.poly.length])?Be:Ee)},D=ft(m,r.keep?$e:Oe),P=r.keep&&D.length>1?[D]:D.flatMap(F=>pt(F,r.dir,r.d/i,r.keep?.6:0,t)).map(F=>[F]);for(const F of P){const E=vt(F.flatMap($=>$.at)),U=E.distanceTo(a),C=U/i,q=Math.sqrt(F.reduce(($,te)=>$+Me(te.at),0)),N=U>1e-4?E.clone().sub(a).normalize():new O(1,0);N.rotateAround(new O,(t()-.5)*.35);const H=Math.min(2,.7+1.5*C)*(.8+.4*t()),_=.5*(t()-.5),ee=g(C)*(.82+.36*t())*(r.keep?1.15:1),ae=new W(t()-.5,t()-.5,(t()-.5)*.5).normalize(),se=r.keep?.9:5,ie=this.throwAt+.25*C+.05*t(),ue=Math.min(se,.35/Math.max(q,.12)*(.6+.8*t()));for(const $ of F)f.push({line:$,pane:r,c:E,at:new W,go:ie,lag:.035+.09*Math.min(1,q/.6),v:new W(N.x*H-N.y*_,N.y*H+N.x*_,ee),petal:new W(-N.y,N.x,0),open:Math.min(r.keep?.5:4,2.75/(.32*i)*Math.exp(-C/.32)),own:ae,turn:ue,pose:null})}}const x=e.flatMap(r=>r.poly.map((m,D)=>[m,r.poly[(D+1)%r.poly.length]])).filter(([r,m])=>!c(r,m)),y=x.map(([r,m])=>r.distanceTo(m)*Math.exp(-r.clone().add(m).multiplyScalar(.5).distanceTo(a)/i/.5)),A=y.reduce((r,m)=>r+m,0),M=()=>{let r=t()*A,m=0;for(;m<y.length-1&&(r-=y[m])>0;)m++;return x[m][0].clone().lerp(x[m][1],t())},d=r=>{const m=t()*Math.PI*2,D=r*Math.sqrt(t());return new O(a.x+Math.cos(m)*D,a.y+Math.sin(m)*D)},p=(r,m)=>r.applyAxisAngle(new W(t()-.5,t()-.5,t()-.5).normalize(),m*Math.sqrt(t())),k=r=>Math.abs(r.x)<o&&Math.abs(r.y)<l;for(let r=0,m=Math.min(ka[n?"tall":"wide"],Ue/2-f.length);r<m;r++){r&15||(yield);const D=t()<.25;let P=D?d(.2):M();k(P)||(P=d(.3));const F=P.distanceTo(a),E=F/i,U=F>1e-4?P.clone().sub(a).normalize():new O(1,0),C=Math.min(.05,Math.max(.012,.012*Math.pow(Math.max(t(),.001),-.6))),q=t()*Math.PI*2,N=[0,1,2].map(ee=>{const ae=q+(ee+.55*(t()-.5))*Math.PI*2/3,se=C*(.55+.6*t());return new O(Math.cos(ae)*se,Math.sin(ae)*se)}),H=vt(N),_=1.2+1.8*t();f.push({line:{at:N.map(ee=>ee.sub(H)),kind:[Ee,Ee,Ee]},pane:null,c:new O,at:new W(P.x,P.y,0),go:this.throwAt+(D?.03*t():.25*E+.06*t()),lag:0,v:p(new W(U.x*_,U.y*_,g(E)*(1.1+.6*t())),.44),petal:new W(0,0,1),open:0,own:new W(t()-.5,t()-.5,t()-.5).normalize(),turn:Math.min(16,Math.max(5,.25/C)),pose:new Ze(t()-.5,t()-.5,t()-.5,t()-.5).normalize()})}const v=Aa[n?"tall":"wide"],w=new Float32Array(v*4),b=new Float32Array(v*4),T=new Float32Array(v*3),S=new Float32Array(v*3);for(let r=0;r<v;r++){r&63||(yield);const m=t()<.4;let D=m?d(.12):M();k(D)||(D=d(.3));const P=D.distanceTo(a),F=P>1e-4?D.clone().sub(a).normalize():new O(1,0),E=p(new W(0,0,m?5+7*t():3+4*t()),.61);w.set([D.x,D.y,this.throwAt+(m?.03*t():.25*P/i+.06*t()),.18+.17*t()],r*4),b.set([t()*Math.PI*2,6+14*t(),1.5+2.5*t(),1.2+1.4*t()],r*4),T.set(E.toArray(),r*3),S.set([F.x*.15,F.y*.15,.6+1.6*t()],r*3)}this.pieces=f,this.dust&&(this.scene.remove(this.dust),this.dust.geometry.dispose());const R=new ra;R.instanceCount=v,R.setAttribute("position",new he(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),R.setIndex([0,1,2,0,2,3]),R.setAttribute("iAt",new Ie(w,4)),R.setAttribute("iLook",new Ie(b,4)),R.setAttribute("iFast",new Ie(T,3)),R.setAttribute("iSlow",new Ie(S,3)),this.dust=new de(R,this.dustMaterial),this.dust.frustumCulled=!1,this.dust.renderOrder=1,this.scene.add(this.dust)}stand(e,a,s){const t=Math.max(0,a-e.go),n=this.v,o=this.q,l=e.lag>0?t-e.lag*(1-Math.exp(-t/e.lag)):1.6*(1-Math.exp(-t/1.6)),i=e.lag>0?.3*l*l:.3*t*t;let c=e.at.x,g=e.at.y,f=0;if(e.pane){const x=e.pane,y=this.knockOf(a,x.late);o.setFromAxisAngle(x.axis,x.tilt*y),n.set(e.c.x-x.c.x,e.c.y-x.c.y,this.thick/2).applyQuaternion(o),c=x.c.x+n.x,g=x.c.y+n.y,f=x.deep*y-this.thick/2+n.z,e.at.set(c,g,f),this.q2.setFromAxisAngle(e.petal,e.open*l),o.premultiply(this.q2)}else o.copy(e.pose);return this.q2.setFromAxisAngle(e.own,e.turn*(e.lag>0?l:t)),o.premultiply(this.q2),c+=e.v.x*l,g+=e.v.y*l-i,f+=e.v.z*l,n.set(1,0,0).applyQuaternion(o),s[0]=n.x,s[3]=n.y,s[6]=n.z,n.set(0,1,0).applyQuaternion(o),s[1]=n.x,s[4]=n.y,s[7]=n.z,s[2]=c-s[0]*e.c.x-s[1]*e.c.y,s[5]=g-s[3]*e.c.x-s[4]*e.c.y,s[8]=f-s[6]*e.c.x-s[7]*e.c.y,{z:f,rest:e.pane?e.at.z:0}}seen(e,a,s){for(let t=0;t<3;t++){const n=(t===2?1:0)-e[6+t]/this.lens;e[t]=e[t]*s/2+n*a/2,e[3+t]=e[3+t]*s/2+n*s/2,e[6+t]=n}}undone(e,a,s){const t=this.inv,[n,o,l,i,c,g,f,x,y]=e;t[0]=c*y-g*x,t[1]=l*x-o*y,t[2]=o*g-l*c,t[3]=g*f-i*y,t[4]=n*y-l*f,t[5]=l*i-n*g,t[6]=i*x-c*f,t[7]=o*f-n*x,t[8]=n*c-o*i;const A=1/Math.max(Math.abs(t[6]*e[2]/e[8]+t[7]*e[5]/e[8]+t[8]),1e-9);for(let M=0;M<3;M++)for(let d=0;d<3;d++)this.data[(s*je+a+M)*4+d]=t[M*3+d]*A}draw(e,a,s,t,n,o){const{data:l,one:i,two:c}=this,g=this.corner.array,f=this.order.array,x=[];for(const r of this.pieces){if(!r.pane&&t<=r.go)continue;const{z:m}=this.stand(r,t,i),D=this.lens/(this.lens-m);D>0&&D<mt&&m<this.lens-.3&&x.push({s:r,z:m,side:!1},{s:r,z:m-this.thick,side:!0})}x.sort((r,m)=>r.z-m.z);let y=0,A=0,M=0;const d=[],p=[],k=[],v=[],w=[],b=[],T=this.lens,S=this.thick;for(const{s:r,side:m}of x){const{z:D,rest:P}=this.stand(r,t,i),F=this.lens/(this.lens-D);let E=i[3]*i[7]-i[6]*i[4],U=i[6]*i[1]-i[0]*i[7],C=i[0]*i[4]-i[3]*i[1];const q=E,N=U,H=C;C<0&&(E=-E,U=-U,C=-C),this.stand(r,t-Ht,c),this.seen(i,n,o),this.seen(c,n,o);const _=r.line.at.length;let ee=!0,ae=0,se=0,ie=0,ue=0;const $=[],te=[],z=[],we=[];for(let u=0;u<_;u++){const L=r.line.at[u],G=i[6]*L.x+i[7]*L.y+i[8],j=c[6]*L.x+c[7]*L.y+c[8];if(G<.06||j<.06){ee=!1;break}d[u]=(i[0]*L.x+i[1]*L.y+i[2])/G,p[u]=(i[3]*L.x+i[4]*L.y+i[5])/G;const re=G+H*S/T;z[u]=(d[u]*G-q*S*o/2+H*S/T*n/2)/re-d[u],we[u]=(p[u]*G-N*S*o/2+H*S/T*o/2)/re-p[u],$[u]=(c[0]*L.x+c[1]*L.y+c[2])/j,te[u]=(c[3]*L.x+c[4]*L.y+c[5])/j,ae+=d[u]/_,se+=p[u]/_,ie+=(d[u]-$[u])/_,ue+=(p[u]-te[u])/_}if(!ee)continue;const oe=Bt*o*Math.abs(F-1),I=Math.hypot(ie,ue),ve=I>.001?ie/I:1,Ae=I>.001?ue/I:0;let Se=1e9,Te=-1e9,Re=1e9,Z=-1e9,Q=1e9,K=-1e9,xe=1e9,et=-1e9;for(let u=0;u<_;u++){const L=d[u]*ve+p[u]*Ae,G=p[u]*ve-d[u]*Ae;Se=Math.min(Se,L),Te=Math.max(Te,L),Re=Math.min(Re,G),Z=Math.max(Z,G),Q=Math.min(Q,d[u]),K=Math.max(K,d[u]),xe=Math.min(xe,p[u]),et=Math.max(et,p[u])}const We=I+2*oe+2;if(K<-We||et<-We||Q>n+We||xe>o+We)continue;const B=y*je*4,Yt=r.pane?Math.min(1,Math.max(0,(D-P)/.45)):1,Qt=(1-Ke(3.2,mt,F))*(r.pane?1:Ke(0,.02,t-r.go))*(t<=r.go&&r.pane?1:St((Te-Se)/(1+2*oe+I))*St((Z-Re)/(1+2*oe)));this.undone(i,0,y),this.undone(c,3,y);const yt=r.pane?this.knockOf(t,r.pane.late):0;l[B+3]=Yt,l[B+7]=Qt,l[B+11]=r.pane?1:0,l[B+15]=oe,l[B+19]=F,l[B+23]=t>r.go?r.turn+r.open:0,l[B+24]=E,l[B+25]=U,l[B+26]=C,l[B+27]=_,l[B+28]=(r.pane?.shift.x??0)*yt,l[B+29]=(r.pane?.shift.y??0)*yt,l[B+30]=this.thick*F*o/2*(r.pane?1:.6),l[B+31]=0;const De=t-(r.go-.03);for(let u=0;u<_;u++){const L=(u+1)%_,G=d[L]-d[u],j=p[L]-p[u],re=Math.max(Math.hypot(G,j),1e-4);let V=-j/re,Y=G/re;V*(ae-d[u])+Y*(se-p[u])<0&&(V=-V,Y=-Y);const Le=Math.abs((d[u]+d[L]-$[u]-$[L])*.5*V+(p[u]+p[L]-te[u]-te[L])*.5*Y),fe=1+2*oe+Le,ne=r.line.kind[u],bt=ne===Be||ne===$e?0:ne===Ee?.7:De>0?.7*Ke(0,.03,De)-1.5*(1-Ke(0,.008,De)):-1.5;b[u]=ne===$e||ne===Oe&&De<=0||ne===Be?0:Math.max(0,-((z[u]+z[L])*V+(we[u]+we[L])*Y)/2),l[B+(xt+(u>>2))*4+(u&3)]=b[u],k[u]=V,v[u]=Y,w[u]=fe/2+1-Math.min(bt,0)+(m?b[u]:0);const Ne=B+(8+u)*4;l[Ne]=V,l[Ne+1]=Y,l[Ne+2]=-(V*d[u]+Y*p[u])-bt,l[Ne+3]=ne===$e?-.001:ne===Be||ne===Oe&&De<=0?-fe:fe}const gt=A,tt=(u,L)=>{g[A*3]=u/n*2-1,g[A*3+1]=L/o*2-1,g[A*3+2]=y*2+(m?1:0),A++};for(let u=0;u<_;u++){const L=(u+_-1)%_,G=w[L],j=w[u],re=k[L]*v[u]-v[L]*k[u];tt(d[u]-k[L]*G,p[u]-v[L]*G);let V=(G*v[u]-j*v[L])/re,Y=(j*k[L]-G*k[u])/re;const Le=Math.hypot(V,Y),fe=3*Math.max(G,j);Math.abs(re)>.001?Le>fe&&(V*=fe/Le,Y*=fe/Le):(V=k[u]*j,Y=v[u]*j),tt(d[u]-V,p[u]-Y),tt(d[u]-k[u]*j,p[u]-v[u]*j)}for(let u=gt+1;u<A-1;u++)f[M++]=gt,f[M++]=u,f[M++]=u+1;y++}this.geometry.setDrawRange(0,M),this.corner.needsUpdate=!0,this.order.needsUpdate=!0,this.table.needsUpdate=!0,this.shards.visible=M>0,this.dust&&(this.dust.visible=t<$t);const R=this.material.uniforms;R.tSheet.value=a,R.tUnder.value=s,R.uRes.value.set(n,o),R.uSheetTall.value=o,this.dustMaterial.uniforms.uRes.value.set(n,o),this.dustMaterial.uniforms.uTime.value=t,e.render(this.scene,this.camera)}dispose(){this.geometry.dispose(),this.dust?.geometry.dispose(),this.material.dispose(),this.dustMaterial.dispose(),this.table.dispose()}}const ye=.014,Kt=30,Tt=1/Math.tan(Kt/2*Math.PI/180),Rt=.9,Ca=14,Fa=.7,za=.24,Ea=.035,Ve=.7,Dt=(h,e)=>{const a=h-za-e;return a<=0?0:1-Math.exp(-a/Ea)+.08*Math.min(a,2)},Ua=2.3,Pa=.08,qa=1/48,Oa=6,at=[.745,.38],_a=`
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
`,Wa=`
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
   float since=uTime-vCrack,open=${Fa.toFixed(2)}*uPx*smoothstep(0.0,.04,since);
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
`,Na="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}",Ia=`
 varying vec2 vUv;
 uniform sampler2D tUnder,tLayer,tSheet;
 uniform float uHasUnder;
 void main(){
  vec4 s=texture2D(tLayer,vUv);
  vec3 world=uHasUnder>.5?texture2D(tUnder,vUv).rgb:texture2D(tSheet,vUv).rgb;
  gl_FragColor=vec4(world*(1.0-min(s.a,1.0))+s.rgb,1.0);
 }
`;function Ga(h){let e=h>>>0;return()=>{e=e+1831565813>>>0;let a=e;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296}}const Ha=(h,e,a)=>{const s=Math.min(1,Math.max(0,(a-h)/(e-h)));return s*s*(3-2*s)};function Ba(h,e,a){const s=[[1,0,e],[-1,0,e],[0,1,a],[0,-1,a]];let t=h;for(const[n,o,l]of s){const i=[];for(let c=0;c<t.length;c++){const g=t[c],f=t[(c+1)%t.length],x=n*g.x+o*g.y-l,y=n*f.x+o*f.y-l;x<=0&&i.push(g),(x<0&&y>0||x>0&&y<0)&&i.push(g.clone().lerp(f,x/(x-y)))}if(t=i,t.length<3)return[]}return t}class $a{camera=new Gt(Kt,1,.05,20);scene=new ke;flat=new ke;ortho=new Je(-1,1,1,-1,0,1);material=new J({vertexShader:_a,fragmentShader:Wa,side:ut,depthTest:!0,depthWrite:!0,blending:Nt,blendEquation:ht,blendSrc:be,blendDst:be,blendEquationAlpha:ht,blendSrcAlpha:be,blendDstAlpha:be,uniforms:{tSheet:{value:null},tUnder:{value:null},uRes:{value:new O(1,1)},uAspect:{value:1.6},uPx:{value:.002},uTime:{value:0},uWeight:{value:1},uRefract:{value:Rt},uKnock:{value:0}}});layMaterial=new J({vertexShader:Na,fragmentShader:Ia,depthTest:!1,depthWrite:!1,blending:qe,uniforms:{tUnder:{value:null},tLayer:{value:null},tSheet:{value:null},uHasUnder:{value:1}}});shards=[];made=[0,0,0];flight=new La(Tt,ye,Rt,Ve,Dt,at);q=new Ze;v=new W;one=new W(1,1,1);back=new ct;constructor(){const e=new de(new _e(2,2),this.layMaterial);e.frustumCulled=!1,this.flat.add(e)}async compile(e,a,s,t,n){await na(this.build(a,s,t,n)),await pe(e,this.scene,this.camera),await pe(e,this.flat,this.ortho),await this.flight.compile(e)}*build(e,a,s,t){if([e,a,s].every((v,w)=>Math.abs(v-this.made[w])<.004))return;const n=Ga(20261220),o=new O((at[0]-.5)*2*e,(at[1]-.5)*2),l=15,i=[.045,.13,.28,.5,.82,1.3,2,3.1,4.4],c=n()*Math.PI*2,g=Array.from({length:l},(v,w)=>c+(w+.7*(n()-.5))*Math.PI*2/l),f=(v,w)=>{const b=(v%l+l)%l,T=g[b]+(v>=l?Math.PI*2:0)+.08*(n()-.5)*(w>0?1:0),S=i[w]*(.88+.24*n());return new O(o.x+Math.cos(T)*S*1.1,o.y+Math.sin(T)*S)},x=Array.from({length:l+1},(v,w)=>i.map((b,T)=>f(w,T)));for(let v=0;v<i.length;v++)x[l][v]=x[0][v];const y=[];for(let v=0;v<l;v++){y.push([o.clone(),x[v][0],x[v+1][0]]);let w=0;for(let b=1;b<i.length;b++){if(b<i.length-1&&b>1&&n()<.35)continue;const T=x[v].slice(w,b+1),S=x[v+1].slice(w,b+1).reverse(),R=[...T,...S];b-w===1&&n()<.3?(y.push([x[v][w],x[v][b],x[v+1][b]]),y.push([x[v][w],x[v+1][b],x[v+1][w]])):y.push(R),w=b}}const A=(v,w)=>new O((v-.5)*2*e,(w-.5)*2),M=[A(a+t[0]*s/e,.07),A(a-.15*s/e,.44+.75*s),A(a+.25*s/e,.44+.6*s)],d=e+.01,p=1.01,k=[];for(const v of y){yield;const w=Ba(v,d,p);if(w.length<3)continue;const b=w.reduce((C,q)=>C.add(q),new O).multiplyScalar(1/w.length),T=new O((n()-.5)*.05,(n()-.5)*.05),S=new de(this.geometry(w,b,o,d,p,T),this.material);S.matrixAutoUpdate=!1,S.frustumCulled=!1;const R=w.reduce((C,q,N)=>{const H=w[(N+1)%w.length];return C+q.x*H.y-H.x*q.y},0)/2,r=1-Math.min(1,Math.sqrt(Math.abs(R))/.6),m=b.distanceTo(o),D=m>1e-4?b.clone().sub(o).normalize():new O(1,0),P=n()*Math.PI*2,F=C=>w.every((q,N)=>{const H=w[(N+1)%w.length];return(H.x-q.x)*(C.y-q.y)-(H.y-q.y)*(C.x-q.x)>=0});n(),n();const E=(.035+.05*n())*(1+1.6*r),U=.01+.05*n()*(1+r);n(),n(),n(),k.push({mesh:S,poly:w,c:b,d:m,dir:D,shift:T,axis:new W(Math.cos(P),Math.sin(P),0),tilt:E,deep:U,late:.04*n(),keep:M.some(F)})}yield*this.flight.build(k,o,e);for(const v of this.shards)this.scene.remove(v.mesh),v.mesh.geometry.dispose();for(const v of k)this.scene.add(v.mesh);this.shards=k,this.made=[e,a,s]}geometry(e,a,s,t,n,o){const l=[],i=[],c=[],g=[],f=[],x=[],y=(d,p,k,v,w,b,T)=>{l.push(d,p,k),i.push(...v),c.push(w),g.push(b),f.push(T),x.push(o.x,o.y)},A=d=>Math.abs(Math.abs(d.x)-t)<1e-4||Math.abs(Math.abs(d.y)-n)<1e-4;for(let d=0;d<e.length;d++){const p=e[d],k=e[(d+1)%e.length],v=k.clone().sub(p),w=Math.max(v.length(),1e-6),b=Math.abs(v.x*(a.y-p.y)-v.y*(a.x-p.x))/w,T=A(p)&&A(k)&&(Math.abs(p.x-k.x)<1e-4||Math.abs(p.y-k.y)<1e-4),S=T?1e9:p.clone().add(k).multiplyScalar(.5).distanceTo(s)/Ca,R=T?1e3:0;y(a.x,a.y,0,[0,0,1],0,b+R,S),y(p.x,p.y,0,[0,0,1],0,R,S),y(k.x,k.y,0,[0,0,1],0,R,S);const r=[v.y/w,-v.x/w,0];y(p.x,p.y,0,r,1,1,0),y(k.x,k.y,0,r,1,1,0),y(p.x,p.y,-ye,r,1,1,0),y(k.x,k.y,0,r,1,1,0),y(k.x,k.y,-ye,r,1,1,0),y(p.x,p.y,-ye,r,1,1,0)}const M=new It;return M.setAttribute("position",new he(new Float32Array(l),3)),M.setAttribute("normal",new he(new Float32Array(i),3)),M.setAttribute("aFace",new he(new Float32Array(c),1)),M.setAttribute("aEdge",new he(new Float32Array(g),1)),M.setAttribute("aCrack",new he(new Float32Array(f),1)),M.setAttribute("aShift",new he(new Float32Array(x),2)),M}place(e){for(const a of this.shards){const s=Dt(e,a.late);a===this.shards[0]&&(this.material.uniforms.uKnock.value=s),this.q.setFromAxisAngle(a.axis,a.tilt*s),a.mesh.matrix.compose(this.v.set(a.c.x,a.c.y,a.deep*s-ye/2),this.q,this.one).multiply(this.back.makeTranslation(-a.c.x,-a.c.y,ye/2)),a.mesh.matrixWorldNeedsUpdate=!0}}revealed(e){return Ha(Ve,Ve+.75,e)}draw(e,a,s,t,n,o,l,i,c,g,f,x){const y=i/c;if(la(this.build(y,g,f,x)),o>Ve){const T=e.autoClear,S=e.getRenderTarget(),R=e.getClearColor(new dt),r=e.getClearAlpha();e.autoClear=!1,e.setRenderTarget(s),e.setClearColor(0,0),e.clear(!0,!0,!1),l||this.flight.draw(e,t,n??t,o,i,c),this.lay(e,a,s,t,n),e.autoClear=T,e.setRenderTarget(S),e.setClearColor(R,r);return}const A=this.camera;A.aspect=y,A.position.set(0,0,Tt),A.lookAt(0,0,0);const M=this.material.uniforms;M.tSheet.value=t,M.tUnder.value=n??t,M.uRes.value.set(i,c),M.uAspect.value=y,M.uPx.value=2/c;const d=l?1:Oa;M.uWeight.value=1/d;const p=e.autoClear,k=e.getRenderTarget(),v=e.getClearColor(new dt),w=e.getClearAlpha();e.setRenderTarget(s),e.autoClear=!1,e.setClearColor(0,0),e.clear(!0,!0,!1);const b=[[.25,-.17],[-.33,.08],[.08,.42],[-.08,-.42],[.42,.25],[-.42,-.25]];for(let T=0;T<d;T++){const S=Math.max(0,o-qa*(T+.5)/d);this.place(S),M.uTime.value=S,d>1?A.setViewOffset(i,c,b[T][0],b[T][1],i,c):A.clearViewOffset(),A.updateProjectionMatrix(),e.clear(!1,!0,!1),e.render(this.scene,A)}A.clearViewOffset(),this.lay(e,a,s,t,n),e.autoClear=p,e.setRenderTarget(k),e.setClearColor(v,w)}lay(e,a,s,t,n){const o=this.layMaterial.uniforms;o.tLayer.value=s.texture,o.tUnder.value=n,o.tSheet.value=t,o.uHasUnder.value=n?1:0,e.setRenderTarget(a),e.render(this.flat,this.ortho)}dispose(){for(const e of this.shards)e.mesh.geometry.dispose();this.material.dispose(),this.layMaterial.dispose(),this.flight.dispose()}}const le={wide:23.369,tall:14.5641,foot:[.57365,.0357],height:13.524,day:"/relay/textures/stage/tree-day.webp",back:"/relay/textures/stage/tree-back.webp"},Vt=`
 uniform float uDay,uLampI,uTime,uMist;
 uniform vec3 uLamp,uEye,uLampTint;
`,ja="varying vec2 vNdc;void main(){vNdc=position.xy;gl_Position=vec4(position.xy,1.0,1.0);}",Ka=`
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
`,Lt="varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.0);}",Va=`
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
`,Ya="uniform sampler2D tDay;varying vec2 vUv;void main(){if(texture2D(tDay,vUv).a<.5)discard;gl_FragColor=vec4(1.0);}",ge=[1536,768];class Qa{scene=new ke;shared={uDay:{value:0},uLampI:{value:.3},uTime:{value:0},uMist:{value:0},uLamp:{value:new W(2.5,2.6,-60)},uEye:{value:new W},uLampTint:{value:new W(1,.74,.4)}};envMaterial;treeMaterial;treeDepth;tree;figure=null;env;plates=[];shadow=new ha(ge[0],ge[1],{depthBuffer:!0,depthTexture:new ua(ge[0],ge[1],ca)});lampCamera=new Je(-17.5,17.5,8.6,-8.6,1,220);shadowMatrix=new ct;inverse=new ct;height=le.height;constructor(e){this.envMaterial=new J({vertexShader:ja,fragmentShader:Ka,depthTest:!1,depthWrite:!1,blending:qe,uniforms:{...this.shared,uInverse:{value:this.inverse},uShadowMatrix:{value:this.shadowMatrix},tShadow:{value:this.shadow.depthTexture},tNoise:e,uShadowTexel:{value:[1/ge[0],1/ge[1]]},uSoft:{value:2},uWalker:{value:0},uHalo:{value:400}}}),this.env=new de(new _e(2,2),this.envMaterial),this.env.frustumCulled=!1,this.env.renderOrder=-10;const a={...this.shared,tDay:{value:null},tBack:{value:null},tNoise:e};this.treeMaterial=new J({vertexShader:Lt,fragmentShader:Va,uniforms:a,side:ut,...pa}),this.treeDepth=new J({vertexShader:Lt,fragmentShader:Ya,uniforms:a,side:ut});const s=new _e(le.wide,le.tall);s.translate((.5-le.foot[0])*le.wide,(.5-le.foot[1])*le.tall,0),this.tree=new de(s,this.treeMaterial),this.tree.frustumCulled=!1,this.scene.add(this.env,this.tree)}async compile(e,a){const s=()=>{const l=pe(e,this.scene,a);this.swap(!0);const i=pe(e,this.scene,this.lampCamera);return this.swap(!1),Promise.all([l,i])},[t,n,o]=await Promise.all([lt(le.day),lt(le.back),ma.load(),s()]);this.figure=o,o.root.rotation.y=Math.PI/2,this.scene.add(o.root),t.anisotropy=4;for(const l of[t,n])await Wt(e,l),this.plates.push(l);this.treeMaterial.uniforms.tDay.value=t,this.treeMaterial.uniforms.tBack.value=n,await s()}swap(e){this.tree.material=e?this.treeDepth:this.treeMaterial,this.env.visible=!e}draw(e,a,s,t,n,o,l){const i=this.shared;i.uTime.value=t,i.uEye.value.copy(a.position);const c=this.figure;if(c){c.root.position.set(n,0,.6),c.walking(o);const y=c.uniforms;y.uTime.value=t,y.uWind.value=.5+.35*Math.sin(t*.9)+.15*Math.sin(t*2.3),y.uColour.value.setRGB(.0012+(.016-.0012)*i.uDay.value,.0012+(.016-.0012)*i.uDay.value,.0012+(.018-.0012)*i.uDay.value)}const g=i.uLamp.value,f=this.scratch.set(3.5,this.height*.47,0),x=this.fall.set(3.5,0,0).sub(g).normalize();this.lampCamera.position.copy(f).addScaledVector(x,-110),this.lampCamera.up.set(0,1,0),this.lampCamera.lookAt(f),this.lampCamera.updateMatrixWorld(!0),this.lampCamera.updateProjectionMatrix(),this.shadowMatrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(this.lampCamera.projectionMatrix).multiply(this.lampCamera.matrixWorldInverse),this.envMaterial.uniforms.uSoft.value=l,this.envMaterial.uniforms.uWalker.value=n,this.envMaterial.uniforms.uHalo.value=420*Math.pow(.0016,Math.min(1,i.uLampI.value/16)),this.inverse.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).invert(),this.swap(!0),e.setRenderTarget(this.shadow),e.clear(),e.render(this.scene,this.lampCamera),this.swap(!1),e.setRenderTarget(s),e.clear(),e.render(this.scene,a)}scratch=new W;fall=new W;dispose(){this.tree.geometry.dispose(),this.figure?.dispose(),this.env.geometry.dispose();for(const e of[this.envMaterial,this.treeMaterial,this.treeDepth])e.dispose();for(const e of this.plates)e.dispose();this.shadow.depthTexture?.dispose(),this.shadow.dispose()}}const st="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}",Xa=`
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
`,Za=`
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
`,Ja=`
 varying vec2 vUv;
 uniform sampler2D tPicture,tNoise;
 uniform float uAspect,uTrunk,uHorizon,uPixel,uTree,uTime;
 // each strip: where it is now (frame heights up from its place), how far it goes while the shutter is open,
 // how far what it left has come (0..1), and the seconds since it was cut
 uniform float uAt[3],uRush[3],uMark[3],uSince[3];
 // the threads of the four cuts: how far each has fallen
 uniform float uDrop[4];
 // (1. A circle whose length the builder is not told is left one, and is not written out: the program is put together three times as fast)
 uniform int uOne;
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
   for(int i=0;i<18*uOne;i++){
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
  for(int i=0;i<4*uOne;i++){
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
`,es=h=>(h.generateMipmaps=!0,h.minFilter=_t,h.needsUpdate=!0,h),ts=h=>h*(.62+.38*h),Pe=.5,Ye=.12,Qe=.46,Ct=2.5,as=[-.5,.3,-.2],wt=.03,ss=.016,Ft=.05,is=.7,zt=.03,os=9,rs=1/48,ns=6,Et=h=>{const e=h-wt;return e<=0?0:1-(1-Ft-zt)*Math.exp(-e/ss)-Ft*Math.exp(-e/is)-zt*Math.exp(-e/os)},Xe=h=>{const a=h-.08;return a<=0?0:a<.42?a/.42*(a/.42):1-.05*Math.exp(-(a-.42)*9)*Math.abs(Math.sin((a-.42)*26))},it=[-.305,-.054,.051,.166],ls=60,ot=69.3,hs=1.7,Ut=.34,rt=.52,us=7.8,nt=[5.55,6.65,-60],Pt=(h,e)=>(h?68:37)*(1.045-.075*e),qt=h=>h?1:2.2,Ot=.44;class fs{id="gesture";noise=es(da());world=new Qa({value:this.noise});camera=new Gt(21,1,1,4e3);flat=new ke;ortho=new Je(-1,1,1,-1,0,1);quad=new de(new _e(2,2));raysMaterial=new J({vertexShader:st,fragmentShader:Xa,depthTest:!1,depthWrite:!1,blending:qe,uniforms:{tWorld:{value:null},uLampUv:{value:new O(.5,.5)},uHorizon:{value:.4}}});ringMaterial=new J({vertexShader:st,fragmentShader:Za,depthTest:!1,depthWrite:!1,blending:qe,uniforms:{tWorld:{value:null},tRays:{value:null},tNoise:{value:this.noise},uAspect:{value:1.6},uStroke:{value:0},uSince:{value:0},uWet:{value:1},uReveal:{value:0},uFill:{value:0},uRing:{value:.3},uRingScale:{value:1},uOpen:{value:0},uRays:{value:0},uVeil:{value:0},uSpill:{value:0},uGleam:{value:2.2},uHairs:{value:42},uTime:{value:0},uFilm:{value:1},uWhite:{value:0},uDebug:{value:0},uCentre:{value:new O(.5,rt)},uGlowTexel:{value:new O}}});breakMaterial=new J({vertexShader:st,fragmentShader:Ja,depthTest:!1,depthWrite:!1,blending:qe,uniforms:{tPicture:{value:null},tNoise:{value:this.noise},uAspect:{value:1.6},uAt:{value:[0,0,0]},uRush:{value:[0,0,0]},uMark:{value:[0,0,0]},uSince:{value:[0,0,0]},uDrop:{value:[0,0,0,0]},uTrunk:{value:.5},uHorizon:{value:.44},uPixel:{value:.001},uTree:{value:.35},uTime:{value:0},uOne:{value:1}}});drawn=new Fe(X.stroke,Pe+.45);opened=new Fe(X.stroke,2.6);flared=new Fe(X.burst,Ct);cast=new Fe(X.cast,ns);wound=new Fe(X.twist,Ua+.05,X.end-.004-X.twist);shatter=new $a;walked=new fa(X.stroke,ls);state={burst:0,settle:0,twist:0};line=new ya;point=new W;last={trunk:.5,tree:.35};constructor(){this.quad.frustumCulled=!1,this.flat.add(this.quad)}async load(e){const a=Promise.all([this.raysMaterial,this.ringMaterial,this.breakMaterial].map(l=>(this.quad.material=l,pe(e,this.flat,this.ortho))));await this.world.compile(e,this.camera);const s=e.getDrawingBufferSize(new O),t=s.x/s.y,n=t<.85,o=Pt(n,1);this.aim(t,o,qt(n),Ot,Ut),await this.shatter.compile(e,t,this.frameOf(0,0,0).x,this.world.height/o,it),await this.line.load(e),await a}sheets(e,a){return{seen:Ce("edged",e,a,{edges:!0,depth:!0}),rays:Ce("rays",Math.max(2,e>>1),Math.max(2,a>>1),{mips:!0}),picture:Ce("flat",e,a)}}pieces(e,a){return{cut:Ce("gesture cut",e,a,{mips:!0}),layer:Ce("flat with depth",e,a,{depth:!0})}}held=null;forget(){this.held=null}frameOf(e,a,s){return this.point.set(e,a,s).project(this.camera),{x:this.point.x*.5+.5,y:this.point.y*.5+.5}}aim(e,a,s,t,n){const o=this.camera;o.aspect=e,o.fov=2*Math.atan(a/2/ot)*180/Math.PI,o.position.set(s,n,ot),o.lookAt(s,n+ot*Math.tan((.5-t)*o.fov*Math.PI/180),0),o.updateProjectionMatrix(),o.updateMatrixWorld(!0)}render(e,a){const{gl:s,p:t}=e,{seen:n,rays:o,picture:l}=this.sheets(e.width,e.height),i=!e.inside&&t>X.twist-.3?this.pieces(e.width,e.height):null,c=e.aspect<.85,{dt:g}=e,f=e.reduced,x=this.drawn.step(t,g,f),y=this.opened.step(t,g,f),A=this.flared.step(t,g,f),M=ts(Math.min(x/Pe,1)),d=A>=Qe,p=d?1:.9*Ge((A-Ye)/(Qe-Ye)),k=Ge((A-Qe)/(Ct-Qe)),v=A>0&&A<Ye?1-.4*Math.sin(Math.PI*A/Ye):1,w=this.cast.step(t,g,f),b=this.wound.step(t,g,f),T=this.shatter.revealed(b);if(this.state={burst:p,settle:k,twist:T},b<=0&&(this.held=null),b>Pa&&i&&this.held===i.cut){const{cut:Q,layer:K}=i;this.shatter.draw(s,a,K,Q.texture,e.under,b,f,e.width,e.height,this.last.trunk,this.last.tree,it);return}const S=Math.min(.3,.37*e.aspect),R=Math.max(0,y-Pe)/(2.6-Pe),r=1+.15*R*R/(R+.12)+.14*ce(.05,.9,p),m=Ge((He(t)-He(X.burst))/(He(X.twist)-He(X.burst))),D=d?Pt(c,m):us/S/r,P=d?qt(c):7,F=d?Ot:.5+(rt-.5-.62*S)*r,E=d?Ut:hs;this.aim(e.aspect,D,P,F,E);const U=this.world.shared,C=1-Math.pow(1-k,3),q=e.reduced?1:1+.07*Math.sin(e.time*1.3)+.04*Math.sin(e.time*3.1);U.uDay.value=d?1:0,U.uMist.value=(f?0:e.time)+9*y,U.uLampI.value=d?1+13*Math.pow(1-k,6):.45*q*v+13.5*Math.pow(p/.9,2.2),U.uLamp.value.set(nt[0]+(d?34*C:0),nt[1]+(d?150*C:0),nt[2]),U.uLampTint.value.set(1,d?.74+.26*C:.74,d?.4+.6*C:.4);const N=wa*this.walked.step(t,g,f),H=5.6+N,_=s.getRenderTarget(),ee=s.getClearColor(new dt),ae=s.getClearAlpha(),se=s.autoClear;s.autoClear=!0,s.setClearColor(0,0),this.world.draw(s,this.camera,n,e.reduced?0:e.time,H,N,d?2+7*C:1.6);const ie=U.uLamp.value,ue=this.frameOf(ie.x,ie.y,ie.z),$=this.frameOf(P,E,-1e6),te=this.raysMaterial.uniforms;te.tWorld.value=n.texture,te.uLampUv.value.set(ue.x,ue.y),te.uHorizon.value=$.y,this.quad.material=this.raysMaterial,s.setRenderTarget(o),s.render(this.flat,this.ortho);const z=this.ringMaterial.uniforms;z.tWorld.value=n.texture,z.tRays.value=o.texture,z.uAspect.value=e.aspect,z.uRing.value=S,z.uRingScale.value=r,z.uCentre.value.set(.5,.5+(rt-.5)*r),z.uHairs.value=Math.min(110,Math.max(30,2*S*.19*e.full/1.5)),z.uTime.value=e.reduced?0:e.time,z.uStroke.value=M,z.uSince.value=x,z.uReveal.value=ce(.25,1.9,y),z.uWet.value=1-ce(Pe,2.4,y),z.uFill.value=ce(.05,.6,p),z.uSpill.value=.9*ce(.2,.7,p),z.uOpen.value=d?1:ce(.55,.88,p);const we=d?Math.pow(1-k,8):1;z.uRays.value=(.1+2*ce(0,.6,p))*we,z.uVeil.value=(.02+3.2*Math.pow(p,2.6))*we,z.uFilm.value=d?0:1,z.uWhite.value=d?Math.pow(1-k,7):ce(.82,.97,p),z.uGlowTexel.value.set(18/o.width,18/o.height),z.uGleam.value=2.2+(e.reduced?0:e.time*.21)+(e.pointer.active?(e.pointer.x-.5)*1.6:0),this.quad.material=this.ringMaterial,s.setRenderTarget(l),s.render(this.flat,this.ortho),e.inside||this.line.draw(s,l,e.aspect,$.y,Ge((A-.55)/.8));const oe=this.frameOf(0,0,0),I=this.breakMaterial.uniforms;I.tPicture.value=l.texture,I.uAspect.value=e.aspect;const ve=this.world.height/D,Ae=I.uAt.value,Se=I.uRush.value,Te=I.uMark.value,Re=I.uSince.value,Z=I.uDrop.value;if(as.forEach((Q,K)=>{const xe=Q*ve;Ae[K]=xe*Et(w),Se[K]=f?0:Ae[K]-xe*Et(w-rs),Te[K]=w<=wt?0:f?1:1-Math.exp(-(w-wt)/(Q>0?.05:.22)),Re[K]=w}),Z[0]=f?w>0?1:0:Xe(w),Z[1]=f?Z[0]:Xe(w-.05),Z[2]=f?Z[0]:Xe(w-.11),Z[3]=f?Z[0]:Xe(w-.03),I.uTree.value=ve,I.uTime.value=e.reduced?0:e.time,I.uTrunk.value=oe.x,I.uHorizon.value=$.y,I.uPixel.value=1/e.height,this.quad.material=this.breakMaterial,b<=0)s.setRenderTarget(a),s.render(this.flat,this.ortho);else{const{cut:Q,layer:K}=i??this.pieces(e.width,e.height);s.setRenderTarget(Q),s.render(this.flat,this.ortho),this.last={trunk:oe.x,tree:ve},this.held=Q,this.shatter.draw(s,a,K,Q.texture,e.under,b,f,e.width,e.height,oe.x,ve,it)}s.setRenderTarget(_),s.setClearColor(ee,ae),s.autoClear=se}look(){const{burst:e,settle:a}=this.state;if(e<=0)return{bloom:.5,threshold:.8,radius:.62,grade:.6,vignette:.5,light:!1};if(e<.9)return{bloom:.5+.55*e,threshold:.8-.18*e,radius:.7,grade:.6,vignette:.5-.3*e,light:e>.6};const s=1-Math.pow(1-a,2),t={bloom:1.05-.95*s,threshold:.62+.34*s,radius:.7-.25*s,grade:.6-.18*s,vignette:.2},n=this.state.twist,o=(l,i)=>l+(i-l)*n;return{bloom:o(t.bloom,ze.bloom),threshold:o(t.threshold,ze.threshold),radius:o(t.radius,ze.radius),grade:o(t.grade,ze.grade),vignette:o(t.vignette,ze.vignette),light:!0}}pictures(){return va(this.world.scene,this.raysMaterial,this.ringMaterial,this.breakMaterial)}dispose(){this.line.dispose(),this.world.dispose(),this.noise.dispose(),this.quad.geometry.dispose(),this.raysMaterial.dispose(),this.ringMaterial.dispose(),this.breakMaterial.dispose(),this.shatter.dispose()}}export{fs as GestureAct};
