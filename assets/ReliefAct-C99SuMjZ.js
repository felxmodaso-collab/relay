import{b as _,Y as Ze,a4 as he,Q as wt,i as et,j as tt,M as Ue,k as mt,a5 as vt,V as ve,e as ge,h as Te,a6 as at,a0 as He,a7 as gt,L as ot,a8 as st,T as De,m as nt,t as Ce,c as Be,D as xt,R as yt,F as bt,H as Tt,U as Mt,a9 as kt,q as St,l as Se,a as At,I as Ae,aa as Ft,o as Lt,ab as be,ac as oe,ad as Rt,u as Fe,ae as Le,af as Re,ag as Et,y as Ct,x as Oe,ah as Pt,ai as Ke}from"./index-CDOuHBQB.js";import{L as zt,B as Ot}from"./beat-CcWZmjib.js";import{E as Ut,F as it,R as Wt}from"./look-CL1TfZ-5.js";function rt(h){const e=h.length,a=h.map(t=>t[0]),c=h.map(t=>t[1]),l=[],s=new Array(e).fill(0);for(let t=0;t<e-1;t++)l.push((c[t+1]-c[t])/(a[t+1]-a[t]));s[0]=l[0],s[e-1]=l[e-2];for(let t=1;t<e-1;t++)s[t]=l[t-1]*l[t]<=0?0:(l[t-1]+l[t])/2;for(let t=0;t<e-1;t++){if(l[t]===0){s[t]=s[t+1]=0;continue}const d=s[t]/l[t],v=s[t+1]/l[t],m=d*d+v*v;if(m>9){const S=3/Math.sqrt(m);s[t]=S*d*l[t],s[t+1]=S*v*l[t]}}return t=>{if(t<=a[0])return c[0];if(t>=a[e-1])return c[e-1];let d=0;for(;t>a[d+1];)d++;const v=a[d+1]-a[d],m=(t-a[d])/v,S=m*m,C=S*m;return(2*C-3*S+1)*c[d]+(C-2*S+m)*v*s[d]+(-2*C+3*S)*c[d+1]+(C-S)*v*s[d+1]}}const Gt=137.50776*Math.PI/180;function Dt(h){let e=h.seed;const a=()=>{let r=e+=1831565813;return r=Math.imul(r^r>>>15,r|1),r^=r+Math.imul(r^r>>>7,r|61),((r^r>>>14)>>>0)/4294967296},c=r=>r[0]+(r[1]-r[0])*a(),l=[],s=[],t=[],d=[],v=[],m=[],S=[],C=[],g=[],P=[],A=[],{centre:F,radii:O,floor:G}=h.crown,D=r=>{const w=(r.x-F[0])/O[0],T=(r.y-F[1])/O[1],y=(r.z-F[2])/O[2];return w*w+T*T+y*y<=1&&r.y>=G},x=new _(0,1,0),L=new wt;let N=0,J=0;const Z=[],ee=h.levels.length-1,ke=r=>{const w=h.spine.map(o=>new _(o[0],o[1],o[2])),T=[],y=o=>w[Math.max(0,Math.min(w.length-1,o))];for(let o=0;o<w.length-1;o++)for(let f=0;f<24;f++){const k=f/24,z=y(o-1),W=y(o),V=y(o+1),Y=y(o+2),$=k*k,E=$*k;T.push(new _().addScaledVector(z,-.5*E+$-.5*k).addScaledVector(W,1.5*E-2.5*$+1).addScaledVector(V,-1.5*E+2*$+.5*k).addScaledVector(Y,.5*E-.5*$))}T.push(w[w.length-1].clone());const i=[0];for(let o=1;o<T.length;o++)i.push(i[o-1]+T[o].distanceTo(T[o-1]));const u=i[i.length-1],R=[];for(let o=0,f=0;o<=r;o++){const k=u*o/r;for(;f<i.length-2&&i[f+1]<k;)f++;R.push(T[f].clone().lerp(T[f+1],(k-i[f])/Math.max(1e-9,i[f+1]-i[f])))}return{points:R,total:u}},ye=(r,w,T,y,i,u,R)=>{const o=h.levels[r],f=[w.clone()],k=[T.clone()],z=r===0&&h.spine?ke(o.segments):null;z&&(y=z.total,f[0].copy(z.points[0]),T.copy(z.points[1]).sub(z.points[0]).normalize(),k[0].copy(T));const W=T.clone().normalize(),V=new _().crossVectors(W,Math.abs(W.y)<.9?x:new _(1,0,0)).normalize(),Y=[V.clone()],$=y/o.segments;let E=0,se=!1;for(let b=0;b<o.segments;b++){const j=W.clone();z?W.copy(z.points[b+1]).sub(f[b]).normalize():(W.x+=(a()-.5)*o.wander,W.y+=(a()-.5)*o.wander+o.lift,W.z+=(a()-.5)*o.wander,W.normalize());const H=z?z.points[b+1].clone():f[b].clone().addScaledVector(W,$);if(r>0){if(D(H))se=!0;else if(se||r>1)break}L.setFromUnitVectors(j,W),V.applyQuaternion(L).normalize(),f.push(H),k.push(W.clone()),Y.push(V.clone()),E++}if(E===0)return;const ce=E*$,ue=l.length/3;for(let b=0;b<=E;b++){const j=b/o.segments,H=E<o.segments&&b===E?Math.min(1,i*o.tip*.5/(i*(1-(1-o.tip)*j))):1,q=i*(1-(1-o.tip)*j)*H*(z?1:r===0&&b===0?1.55:r===0&&b===1?1.12:1),I=Y[b],Q=new _().crossVectors(k[b],I).normalize();for(let te=0;te<o.sides;te++){const ie=te/o.sides*Math.PI*2,re=Math.cos(ie),ze=Math.sin(ie),Ne=I.x*re+Q.x*ze,Ve=I.y*re+Q.y*ze,je=I.z*re+Q.z*ze;l.push(f[b].x+Ne*q,f[b].y+Ve*q,f[b].z+je*q),s.push(Ne,Ve,je),t.push(u+b*$),d.push(q)}N=Math.max(N,f[b].y)}J=Math.max(J,u+ce),r===ee-1&&Z.push({at:f[E].clone(),path:u+ce});for(let b=0;b<E;b++)for(let j=0;j<o.sides;j++){const H=ue+b*o.sides+j,q=ue+b*o.sides+(j+1)%o.sides,I=H+o.sides,Q=q+o.sides;v.push(H,I,q,q,I,Q)}const Ie=(b,j,H)=>{const q=Math.min(b*o.segments,E-1e-4),I=Math.floor(q),Q=q-I;return j.copy(f[I]).lerp(f[I+1],Q),H.copy(k[I]).lerp(k[I+1],Q).normalize(),{i:I,metres:q*$,radius:i*(1-(1-o.tip)*q/o.segments)}},de=new _,we=new _,_e=r===ee?h.leaves[0]:r===ee-1?h.leaves[1]:0,Pe=R??f[Math.floor(E/2)];for(let b=0;b<_e;b++){const j=(b+a())/_e*E/o.segments,H=Ie(j,de,we),q=a()*Math.PI*2,I=Y[H.i],Q=new _().crossVectors(we,I).normalize(),te=new _().addScaledVector(I,Math.cos(q)).addScaledVector(Q,Math.sin(q)).addScaledVector(we,.35+a()*.5).normalize(),ie=c(h.leafSize),re=ie*.6+(h.leafSpread?h.leafSpread*a():0);m.push(de.x+te.x*re,de.y+te.y*re,de.z+te.z*re),S.push(te.x,te.y,te.z),C.push(Pe.x,Pe.y,Pe.z),g.push(u+H.metres),P.push(ie),A.push(a())}if(r===ee)return;const ne=h.levels[r+1],pt=a()*Math.PI*2;for(let b=0;b<ne.count;b++){const j=ne.from+(1-ne.from)*(b+.15+a()*.7)/ne.count;if(j*o.segments>E)continue;const H=Ie(j,de,we),q=c(ne.angle)*Math.PI/180,I=pt+b*Gt+(a()-.5)*.5,Q=Y[H.i],te=new _().crossVectors(we,Q).normalize(),ie=we.clone().multiplyScalar(Math.cos(q)).addScaledVector(Q,Math.sin(q)*Math.cos(I)).addScaledVector(te,Math.sin(q)*Math.sin(I)).normalize();h.flat!==void 0&&(ie.z*=h.flat,ie.normalize());const re=y*c(ne.length)*(1-(ne.shorten??0)*(j-ne.from)/Math.max(.001,1-ne.from));ye(r+1,de.clone(),ie,re,H.radius*ne.radius,u+H.metres,r+1>=ee-1?de.clone().addScaledVector(ie,re*.55):null)}},ae=h.levels[0];ye(0,new _(0,0,0),new _(0,1,0),c(ae.length),ae.radius,0,null);const n=A.length,p=[],M=h.mass;if(M&&Z.length){const r=[Z.reduce((i,u)=>u.at.y>i.at.y?u:i)],w=Z.map(i=>i.at.distanceTo(r[0].at));for(;r.length<Math.min(M.lobes,Z.length);){let i=0;for(let u=1;u<Z.length;u++)w[u]>w[i]&&(i=u);r.push(Z[i]);for(let u=0;u<Z.length;u++)w[u]=Math.min(w[u],Z[u].at.distanceTo(Z[i].at))}for(const i of r){let u=1/0;for(const R of r)R!==i&&(u=Math.min(u,R.at.distanceTo(i.at)));p.push({centre:[i.at.x,i.at.y,i.at.z],radius:Math.min(M.radius[1],Math.max(M.radius[0],u*.78)),path:i.path})}const T=p.reduce((i,u)=>i+u.radius*u.radius,0),y=new _;for(const i of p){const u=Math.round(M.leaves*i.radius*i.radius/T);for(let R=0;R<u;R++){const o=1-2*a(),f=a()*Math.PI*2,k=Math.sqrt(1-o*o);y.set(k*Math.cos(f),o,k*Math.sin(f));const z=i.radius*(.74+.26*Math.sqrt(a())+.24*Math.pow(a(),3)),W=i.centre[0]+y.x*z,V=i.centre[1]+y.y*z*.86,Y=i.centre[2]+y.z*z;let $=!1;for(const E of p)if(E!==i){const se=W-E.centre[0],ce=(V-E.centre[1])/.86,ue=Y-E.centre[2];if(se*se+ce*ce+ue*ue<E.radius*E.radius*.36){$=!0;break}}$||(m.push(W,V,Y),S.push(y.x,y.y,y.z),C.push(i.centre[0],i.centre[1],i.centre[2]),g.push(i.path+z),P.push(c(M.leafSize)),A.push(a()))}}}const U=new Ze;return U.setAttribute("position",new he(l,3)),U.setAttribute("normal",new he(s,3)),U.setAttribute("aPath",new he(t,1)),U.setAttribute("aThick",new he(d,1)),U.setIndex(v),U.computeBoundingSphere(),{wood:U,leafAt:new Float32Array(m),leafFacing:new Float32Array(S),leafTuft:new Float32Array(C),leafPath:new Float32Array(g),leafSize:new Float32Array(P),leafSeed:new Float32Array(A),leafCount:A.length,massFrom:n,lobes:p,height:N,reach:J}}const X={frame:[-.225,-.345,.36,.39],dmax:.14,total:6.6,beats:[0,3.2],a:"/relay/textures/stage/relief-a.png",b:"/relay/textures/stage/relief-b.png",look:"/relay/textures/stage/relief-look.webp",sky:"/relay/textures/stage/relief-sky.webp"},xe=h=>(h-593)/977+.1,le=h=>(862-h)/977-.3,K=h=>h.toFixed(5),pe=[{crest:[[690,905],[690,600],[689,300],[688,120]],out:.004,left:.03,right:.06},{crest:[[642,905],[644,700],[648,500],[650,330]],out:.006,left:.024,right:.04},{crest:[[618,905],[620,760],[624,640],[628,540],[629,300],[629,62]],out:.011,left:.022,right:.01},{crest:[[593,905],[594,830],[596,760],[598,690],[603,640],[608,590],[612,540],[612,400],[612,250],[612,150]],out:.012,left:.012,right:.01},{crest:[[612,575],[611,510],[590,460],[552,392],[535,350],[523,310],[521,250],[520,150],[520,48]],out:.014,left:.034,right:.01},{crest:[[476,272],[470,240],[467,200],[466,150],[465,95]],out:.009,left:.012,right:.008}],$t=[[606,585],[604,540],[598,515],[590,497],[577,470],[562,447],[552,425],[540,407],[528,385],[512,362],[495,345],[490,325],[489,300],[484,280],[474,262],[470,240],[467,200],[466,150],[465,95]],fe=28,$e=le(905),qt=le(46),lt=(qt-$e)/(fe-1),ht=h=>rt(h.map(([e,a])=>[le(a),xe(e)]).sort((e,a)=>e[0]-a[0])),It=pe.map(h=>ht(h.crest)),_t=ht($t),B=pe.length,Nt=[...It,_t].flatMap(h=>Array.from({length:fe},(e,a)=>h($e+a*lt))),Vt=pe.map(h=>le(Math.max(...h.crest.map(e=>e[1])))),jt=pe.map(h=>le(Math.min(...h.crest.map(e=>e[1])))),Ye=le(585),Ht=-.3,Bt=le(829),ct=.22,ut=.7,Kt={length:(B-1)*ct+ut+.1},dt=`
 const int RIDGES=${B};
 const float EDGE[${(B+1)*fe}]=float[${(B+1)*fe}](${Nt.map(K).join(",")});
 const float FOOT[${B}]=float[${B}](${Vt.map(K).join(",")});
 const float TOP[${B}]=float[${B}](${jt.map(K).join(",")});
 const float REACH_L[${B}]=float[${B}](${pe.map(h=>K(h.left)).join(",")});
 const float REACH_R[${B}]=float[${B}](${pe.map(h=>K(h.right)).join(",")});
 const float OUT[${B}]=float[${B}](${pe.map(h=>K(h.out)).join(",")});
 float knot(int i,int k){return EDGE[i*${fe}+clamp(k,0,${fe-1})];}
 float edgeAt(int i,float y){
  float g=clamp((y-(${K($e)}))/${K(lt)},0.0,${K(fe-1.0001)});int k=int(g);float t=g-float(k);
  float a=knot(i,k-1),b=knot(i,k),c=knot(i,k+1),d=knot(i,k+2);
  return .5*((2.0*b)+(-a+c)*t+(2.0*a-5.0*b+4.0*c-d)*t*t+(-a+3.0*b-3.0*c+d)*t*t*t);
 }
 // the leftmost lifted edge at this height: the lamp is behind it
 float firstEdge(float y){return mix(edgeAt(3,y)-.004,edgeAt(${B},y),smoothstep(${K(Ye-.012)},${K(Ye+.03)},y));}
 uniform float uCliff;
 // seconds since a ridge began to be pressed: all of it at once, from its foot to its point
 float since(int i){return uCliff-float(i)*${K(ct)};}
 // pressed out as the town is: the sheet gives slowly at first, then comes, goes a little too far and settles back
 float lifted(int i){float u=clamp(since(i)/${K(ut)},0.0,1.0);return 1.05*smoothstep(0.0,.72,u)-.05*smoothstep(.72,1.0,u);}
 // and, as with the town, a stretched sheet does not take an edge at once: its flanks are wide and soft at first
 float soft(int i){return 1.0+1.6*(1.0-smoothstep(.08,.62,since(i)));}
 float cliffAt(vec2 p){
  float h=0.0;
  for(int i=0;i<RIDGES;i++){
   if(p.y>TOP[i]||p.y<FOOT[i]-.03)continue;
   // (towards its top a ridge thins and sinks, to a blade's point)
   float below=TOP[i]-p.y,taper=smoothstep(0.0,.30,below),thin=.22+.78*taper;
   float d=p.x-edgeAt(i,p.y),w=thin*soft(i);
   float shape=d<0.0?exp(d/(REACH_L[i]*w)):exp(-d/(REACH_R[i]*w));
   // (the far folds have no edge: they are only swells of the sheet)
   if(i<2){float q=d/((d<0.0?REACH_L[i]:REACH_R[i])*w);shape=exp(-q*q);}
   // (the leaning sheet's rise is cut off at its own edge: a step of the paper's thickness)
   if(i==4)shape*=smoothstep(0.0,.0034,p.x-edgeAt(${B},p.y));
   h=max(h,OUT[i]*pow(taper,.8)*smoothstep(-.03,.03,p.y-FOOT[i])*lifted(i)*shape);
  }
  return h;
 }
`,qe=`
 uniform float uAspect,uScale,uSquash;uniform vec2 uAnchor;
 vec2 placeOf(vec2 uv){vec2 f=(uv-.5)*vec2(uAspect,1.0)-uAnchor;return vec2(f.x/(uScale*uSquash),f.y/uScale);}
`,ft=`
 uniform sampler2D tTown;uniform float uClock;uniform vec2 uTownSize;
 const vec4 FRAME=vec4(${X.frame.map(K).join(",")});
 // pressed out: the sheet gives slowly at first, then comes, goes a little too far and settles back
 float amp(float tau){float u=clamp(tau/.70,0.0,1.0);return 1.05*smoothstep(0.0,.72,u)-.05*smoothstep(.72,1.0,u);}
 // a stretched sheet does not take an edge at once: how soft the form still is (levels of the map)
 float softOf(float tau){float s=1.0-smoothstep(.08,.62,tau);return 5.6*s*sqrt(s);}
 // a level of the map taken round a ring a level finer, so that the coarse texels (and their square corners) do not show in the light
 vec2 level(vec2 uv,float lod){
  float fine=max(lod-1.0,0.0);vec2 e=exp2(lod)*.62/uTownSize;
  vec2 sum=textureLod(tTown,uv,fine).rg*.2;
  sum+=(textureLod(tTown,uv+e*vec2(1.0,0.0),fine).rg+textureLod(tTown,uv+e*vec2(-1.0,0.0),fine).rg+textureLod(tTown,uv+e*vec2(0.0,1.0),fine).rg+textureLod(tTown,uv+e*vec2(0.0,-1.0),fine).rg)*.1;
  sum+=(textureLod(tTown,uv+e*vec2(.707,.707),fine).rg+textureLod(tTown,uv+e*vec2(-.707,.707),fine).rg+textureLod(tTown,uv+e*vec2(.707,-.707),fine).rg+textureLod(tTown,uv+e*vec2(-.707,-.707),fine).rg)*.1;
  return sum;
 }
 vec2 townUv(vec2 p){return (p-FRAME.xy)/FRAME.zw;}
 // the seconds since each of the two layers began to be pressed here
 vec2 since(vec4 d){return uClock-d.ba*${K(X.total)};}
 float townAt(vec2 p){
  vec2 uv=townUv(p);
  vec4 d=texture2D(tTown,uv);
  vec2 tau=since(d);
  float a=0.0,b=0.0;
  if(tau.x>0.0){float l=softOf(tau.x);a=amp(tau.x)*(l<.08?d.r:level(uv,l).r);}
  if(tau.y>0.0){float l=softOf(tau.y);b=amp(tau.y)*(l<.08?d.g:level(uv,l).g);}
  // (the maps end at their frame; the jetty, which runs out of it, ends there softly)
  float within=smoothstep(0.0,.13,uv.x)*step(uv.x,1.0)*step(0.0,uv.y)*step(uv.y,1.0);
  // (the town is a shallow relief, sheet on sheet: the maps' depths are taken a quarter as deep as they were built)
  return max(a,b)*${K(X.dmax*.28)}*within;
 }
`,Ee="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}",Yt=`
 varying vec2 vUv;
 ${qe}
 ${dt}
 ${ft}
 ${at}
 void main(){
  vec2 p=placeOf(vUv);
  float t=townAt(p);vec2 w=namesAt(p);
  float h=max(max(cliffAt(p),t),w.x-w.y),whole=floor(h*512.0)/512.0;
  gl_FragColor=vec4(whole,h-whole,smoothstep(0.0,.006,t),1.0);
 }
`,Jt=`
 uniform sampler2D tRaw;uniform vec2 uTexel;
 ${qe}
 void main(){
  ivec2 at=ivec2(gl_FragCoord.xy),last=textureSize(tRaw,0)-1;
  vec4 c=texelFetch(tRaw,at,0),r=texelFetch(tRaw,min(at+ivec2(1,0),last),0),u=texelFetch(tRaw,min(at+ivec2(0,1),last),0);
  vec2 far=placeOf(uTexel)-placeOf(vec2(0.0));
  gl_FragColor=vec4(c.r+c.g,((r.r-c.r)+(r.g-c.g))/far.x,((u.r-c.r)+(u.g-c.g))/far.y,c.b);
 }
`,Qt=`
 varying vec2 vUv;
 uniform sampler2D tHeight,tFlora,tNoise,tLook,tSky;
 uniform float uLight,uSweep,uWarm,uTime,uTall;uniform vec2 uTexel;
 ${qe}
 ${dt}
 ${ft}
 ${at}
 const vec3 KEY=vec3(-.840,.460,.280);
 // the sun is low and gold: on the flat wall it lies thin, a face turned to it takes it whole
 const vec3 SUN=vec3(.74,.60,.40);
 float heightWide(vec2 uv,float lod){return textureLod(tHeight,uv,lod).r*uScale;}
 // the height about a point, taken wide: four taps, so the coarse texels do not show
 float heightAbout(vec2 uv,float lod){
  vec2 e=uTexel*exp2(lod)*.5;
  return (heightWide(uv+e,lod)+heightWide(uv-e,lod)+heightWide(uv+vec2(e.x,-e.y),lod)+heightWide(uv+vec2(-e.x,e.y),lod))*.25;
 }
 float grain(vec2 p){return texture2D(tNoise,p).r;}
 // the wall's colour where nothing stands on it and nothing shades it, as the picture has it
 vec3 wallOf(vec2 p){
  float y=p.y;
  vec3 c=mix(vec3(.330,.369,.427),vec3(.225,.350,.540),smoothstep(-.32,.10,y));
  c=mix(c,vec3(.40,.80,1.80),pow(smoothstep(.05,.56,y),1.8));
  // (under the pine and before the cliff the wall is greyer, as in the picture: a wide soft haze)
  vec2 h=(p-vec2(-.118,.193))/vec2(.20,.21);
  c*=mix(vec3(1.0),vec3(.87,.84,.79),exp(-dot(h,h)));
  // (and right of the cliff's foot it lies in the cliff's own shade, deeper toward the water)
  return c*mix(vec3(1.0),vec3(.76,.80,.88),smoothstep(.12,.22,p.x)*smoothstep(.45,-.10,y));
 }
 void main(){
  vec2 p=placeOf(vUv);
  vec4 here=texture2D(tHeight,vUv);
  float h=here.r*uScale,cover=here.a;
  vec3 n=normalize(vec3(-here.g/uSquash,-here.b,1.0));
  // ── the town's own maps ──
  vec2 tuv=townUv(p);
  float inTown=step(0.0,tuv.x)*step(tuv.x,1.0)*step(0.0,tuv.y)*step(tuv.y,1.0);
  vec4 town=texture2D(tTown,tuv);
  vec2 tau=since(town);
  vec3 look=texture2D(tLook,tuv).rgb,sk=texture2D(tSky,tuv).rgb;
  float pressed=max(smoothstep(.32,.75,tau.x),smoothstep(.32,.75,tau.y)*sk.b);
  // ── the sun, and what stands between it and this point (the farther off, the wider it is taken: a long shadow is a soft one) ──
  vec2 toward=normalize(KEY.xy)/vec2(uAspect,1.0);
  float climb=KEY.z/length(KEY.xy),shade=1.0;
  for(int i=1;i<=26;i++){
   float t=float(i)/26.0;t=t*t*.22*uScale;
   float over=h+t*climb-heightWide(vUv+toward*t,clamp(log2(t*uTall*.22),0.0,5.0));
   shade=min(shade,.5+over*6.5/t);
  }
  shade=clamp(shade,0.0,1.0);
  // (and the trees and the walker, who stand a little off the wall)
  float thrown=0.0;
  for(int i=0;i<8;i++){
   float a=float(i)*2.399+.7,r=sqrt((float(i)+.5)/8.0)*5.0;
   thrown+=texture2D(tFlora,vUv+toward*.013*uScale+vec2(cos(a),sin(a))*r*uTexel).a;
  }
  thrown/=8.0;
  float lambert=max(dot(n,KEY),0.0);
  // the light comes on across the wall, from the left
  float on=uLight*smoothstep(-.35,.35,uSweep*2.6-1.3-(p.x*.55-p.y*.25));
  vec3 sun=SUN*lambert*shade*(1.0-.45*thrown)*on;
  // ── the sky: less of it where the point lies deep among its neighbours; in the town that is baked, with the light the neighbours throw back ──
  float hollow=clamp((heightAbout(vUv,4.0)-h)*18.0,0.0,1.0)*.50+clamp((heightAbout(vUv,6.0)-h)*9.0,0.0,1.0)*.34;
  float baked=mix(1.0,pow(sk.r,2.2),pressed*inTown);
  // (the sky's part is what is left of the wall's colour when the sun's thin part on the flat wall is taken away)
  vec3 sky=max(wallOf(p)-SUN*KEY.z,vec3(.03))*(1.0-hollow*.82*(1.0-.75*inTown*pressed))*baked*(1.0+.22*n.y)*mix(.70,1.0,shade)*uLight+vec3(.030,.022,.012)*uLight;
  // ── the lamp behind the paper ──
  float first=firstEdge(p.y),left=first-p.x,spread=max(left,0.0);
  // (the lamp is behind the leaning sheet and the cliff's foot: it kindles as the later of them is pressed, the whole height at once)
  float kindled=uWarm*(.35+.65*pow(clamp(lifted(4),0.0,1.0),1.5));
  // (the pool is as the picture has it: fullest about the town, reaching far along the water, drawn in close to the edge higher up)
  float sigma=mix(.175,.042,smoothstep(-.22,.30,p.y));
  float up=max(p.y+.12,0.0)/.23,along=exp(-up*up)*smoothstep(-.345,-.27,p.y);
  float pool=left>0.0?along*exp(-spread*spread/(2.0*sigma*sigma)):0.0;
  pool*=kindled;
  vec4 lamps=lampsAt(p);
  // (the paper round a name stays darker than the name: the light is behind it and comes out through the letters and the slit)
  pool=max(pool,lamps.x*.34);
  vec3 gold=vec3(1.55,.66,.03);
  // (through the bare paper; where the town stands the paper is doubled and lets little through; its turned faces catch what the wall throws back)
  float catches=max(dot(n,vec3(.80,.15,.58))-.58,0.0)/.42;
  vec3 warm=gold*pool*(1.0-cover)+gold*pool*cover*(.9*catches+.10);
  // the slit itself burns
  // (measured across the edge, not along the row: a leaning edge is not a wider slit)
  float lean=(firstEdge(p.y+.004)-firstEdge(p.y-.004))/.008;
  warm+=vec3(1.6,.95,.30)*kindled*along*along*exp(-abs(left)/(.0030*sqrt(1.0+lean*lean)))*1.1*(1.0-cover);
  warm+=vec3(1.6,.95,.30)*lamps.y*.55*(1.0-cover);
  // ── what it is made of: paper; in the town, colour soaked into it after the form is out, as into wet plaster ──
  vec3 paper=vec3(1.0)*(1.0+(grain(p*5.0)-.5)*.05+(grain(p*vec2(31.0,3.0))-.5)*.035+(grain(p*vec2(7.0,47.0)+.4)-.5)*.02);
  float soak=smoothstep(0.0,1.0,(tau.y-.55)/.90+(grain(p*9.0)-.5)*.55+(grain(p*41.0)-.5)*.2)*inTown*sk.b;
  float wet=soak*(1.0-smoothstep(.9,2.6,tau.y));
  vec3 stuff=paper*mix(vec3(1.0),look*(1.0-.28*wet),soak);
  stuff*=mix(vec3(1.0),vec3(.055,.095,.20),lamps.z*(.93+.14*(grain(p*23.0)-.5)));
  // (cut through: what is behind the paper is dark, or, with the lamp on, is the lamp)
  vec3 col=stuff*((sky+sun)*(1.0-.35*pool*(1.0-cover))+warm);
  col=mix(col,vec3(2.35,1.76,1.02)*(.92+.16*(grain(p*vec2(2.0,1.0))-.5)),lamps.w);
  // the paper walls of the pavilions have their own light behind them
  col+=vec3(1.0,.62,.26)*sk.g*soak*inTown*uWarm*(.92+.08*sin(uTime*1.7+p.x*40.0))*.36;
  // ── the trees and the walker themselves ──
  vec4 flora=texture2D(tFlora,vUv);
  col=col*(1.0-flora.a)+flora.rgb*(.22*uLight+.78*on+vec3(1.0,.55,.20)*pool*.8);
  // the brightest of it is let down gently, so the gold stays gold
  vec3 over=max(col-1.5,0.0);
  col=min(col,1.5)+(1.0-exp(-over))*1.0;
  gl_FragColor=vec4(col,1.0);
 }
`,Xt=`
 varying vec2 vUv;
 uniform sampler2D tLit,tNoise,tUnder;
 uniform float uWater,uTime,uAspect,uLight,uScale,uDevelop;
 float grain(vec2 p){return texture2D(tNoise,p).r;}
 void main(){
  float below=(uWater-vUv.y)/uScale;
  // (the mist takes the colour of what glows just over the water)
  vec3 mist=mix(vec3(.31,.36,.49)*uLight,texture2D(tLit,vec2(vUv.x,uWater+.035*uScale)).rgb,.45);
  vec3 col;
  if(below>0.0){
   float far=min(below*7.0,1.0),x=vUv.x*uAspect/uScale;
   // ripples: long across, short up and down, finer toward the wall (they are farther off there)
   float a=grain(vec2(x*.55+uTime*.006,below*9.0-uTime*.020))-.5;
   float b=grain(vec2(x*1.7-uTime*.010,below*30.0+uTime*.034))-.5;
   float c=grain(vec2(x*4.3+uTime*.016,below*74.0-uTime*.05))-.5;
   float slope=a*.9+b*.6+c*.3;
   vec2 from=vec2(vUv.x+(a*.014+b*.006)*far*uScale,uWater+(below*(1.0+slope*.62)+c*.003*far)*uScale);
   col=texture2D(tLit,from).rgb;
   // (a light on the bank is drawn down the water as a path)
   vec3 drawn=vec3(0.0);
   for(int i=1;i<=5;i++)drawn+=texture2D(tLit,vec2(from.x+b*.004*uScale,uWater+below*uScale*(1.0-.15*float(i)))).rgb;
   col=mix(col,max(col,drawn*.2),.6);
   // a ripple turned away from the sky is dark, one turned to it bright
   col*=1.0+slope*.75*far;
   col=mix(col,vec3(.11,.17,.30)*uLight,clamp(-slope*1.6-.25,0.0,1.0)*.42*far);
   col=mix(col*.90,mist,smoothstep(.0,.30,below)*.70);
  }else col=texture2D(tLit,vUv).rgb;
  // the mist on the water, round the feet of things, moving a little
  float over=(vUv.y-uWater+.004)/(.058*uScale),lies=exp(-over*over)*(.62+.38*grain(vec2(vUv.x*uAspect*.5-uTime*.006,.3)));
  col=mix(col,mist*1.10,min(lies*1.05,1.0));
  // Out of the paper the last act left: the light comes across it from the upper left, and where it has come the
  // wall is there, lit; where it has not yet, it is still that blank paper.
  if(uDevelop<1.0){
   float q=(vUv.x-.5)*uAspect*.55-(vUv.y-.5)*.25;
   col=mix(texture2D(tUnder,vUv).rgb,col,smoothstep(-.30,.30,uDevelop*2.4-1.2-q));
  }
  gl_FragColor=vec4(col,1.0);
 }
`;async function Zt(h,e){const a=async g=>{const P=await createImageBitmap(await(await fetch(g)).blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),A=64,{width:F,height:O}=P,G=document.createElement("canvas");G.width=F,G.height=A;const D=G.getContext("2d",{willReadFrequently:!0,colorSpace:"srgb"}),x=new Uint8ClampedArray(F*O*4);for(let L=0;L<O;L+=A){await Be();const N=Math.min(A,O-L);D.clearRect(0,0,F,A),D.drawImage(P,0,-L),x.set(D.getImageData(0,0,F,N).data,L*F*4)}return P.close(),{width:F,height:O,data:x}},[c,l]=await Promise.all([a(X.a),a(X.b)]),s=e?1:2,t=c.width/s,d=c.height/s,v=h.extensions.has("OES_texture_float_linear"),m=v?new Float32Array(t*d*4):new Uint16Array(t*d*4),S=v?g=>g:g=>kt.toHalfFloat(g);for(let g=0;g<d;g++){g&7||await Be();for(let P=0;P<t;P++){let A=0,F=0,O=0,G=0;for(let L=0;L<s;L++)for(let N=0;N<s;N++){const J=((c.height-1-(g*s+L))*c.width+P*s+N)*4;A+=c.data[J]*256+c.data[J+1],F+=l.data[J]*256+l.data[J+1],O+=c.data[J+2],G+=l.data[J+2]}const D=(g*t+P)*4,x=s*s;m[D]=S(A/x/65535),m[D+1]=S(F/x/65535),m[D+2]=S(O/x/255),m[D+3]=S(G/x/255)}}const C=new xt(m,t,d,yt,v?bt:Tt);return C.wrapS=C.wrapT=st,C.magFilter=Mt,C.minFilter=De,C.generateMipmaps=!0,C.colorSpace=ot,C.needsUpdate=!0,C}class ea{scene=new et;camera=new tt(-1,1,1,-1,0,1);quad=new Ue(new mt(2,2));rows=vt();names=null;place={uAspect:{value:1.6},uScale:{value:1},uSquash:{value:1},uAnchor:{value:new ve},uClock:{value:0},uCliff:{value:0},tTown:{value:null},uTownSize:{value:new ve(1,1)},tWords:{value:null},uRow:{value:this.rows.row},uEnd:{value:this.rows.end},uGrow:{value:1}};rawMaterial=new ge({vertexShader:Ee,fragmentShader:Yt,depthTest:!1,depthWrite:!1,blending:Te,uniforms:{...this.place}});heightMaterial=new ge({vertexShader:Ee,fragmentShader:Jt,depthTest:!1,depthWrite:!1,blending:Te,uniforms:{...this.place,tRaw:{value:null},uTexel:{value:new ve}}});litMaterial;waterMaterial;town=null;look=null;sky=null;constructor(e){this.litMaterial=new ge({vertexShader:Ee,fragmentShader:Qt,depthTest:!1,depthWrite:!1,blending:Te,uniforms:{...this.place,tHeight:{value:null},tFlora:{value:null},tNoise:{value:e},tLook:{value:null},tSky:{value:null},uLight:{value:1},uSweep:{value:1},uWarm:{value:1},uTime:{value:0},uTall:{value:900},uTexel:{value:new ve}}}),this.waterMaterial=new ge({vertexShader:Ee,fragmentShader:Xt,depthTest:!1,depthWrite:!1,blending:Te,uniforms:{tLit:{value:null},tNoise:{value:e},uWater:{value:.2},uTime:{value:0},uAspect:{value:1.6},uLight:{value:1},uScale:{value:1},tUnder:{value:null},uDevelop:{value:1}}}),this.quad.frustumCulled=!1,this.scene.add(this.quad)}set words(e){this.names?.dispose(),this.names=e,this.place.tWords.value=e}set grow(e){this.place.uGrow.value=e}async compile(e){const a=e.getDrawingBufferSize(new ve),[c,l,s]=await Promise.all([Zt(e,a.y>1700),He(X.look,!0),He(X.sky)]);l.colorSpace=gt,s.colorSpace=ot;for(const t of[l,s])t.wrapS=t.wrapT=st,t.minFilter=De,t.generateMipmaps=!0,t.anisotropy=4,t.needsUpdate=!0;this.town=c,this.look=l,this.sky=s,this.place.tTown.value=c,this.place.uTownSize.value.set(c.image.width,c.image.height),this.litMaterial.uniforms.tLook.value=l,this.litMaterial.uniforms.tSky.value=s;for(const t of[this.rawMaterial,this.heightMaterial,this.litMaterial,this.waterMaterial])this.quad.material=t,await nt(e,this.scene,this.camera)}pressed="";forget(){this.pressed=""}sheets(e,a){return{height:Ce("wall height",e,a,{mips:!0}),lit:Ce("flat",e,a)}}draw(e,a,c,l,s,t,d,v,m,S,C,g,P,A=null,F=1){const{height:O,lit:G}=this.sheets(c,l);this.place.uAspect.value=s,this.place.uScale.value=t.scale,this.place.uSquash.value=t.squash,this.place.uAnchor.value.copy(t.anchor),this.place.uCliff.value=d,this.place.uClock.value=v,this.heightMaterial.uniforms.uTexel.value.set(1/c,1/l);const D=[c,l,s,t.scale,t.squash,t.anchor.x,t.anchor.y,d,v,this.place.uGrow.value,this.names?.uuid,O.texture.uuid].join();if(D!==this.pressed){const N=Ce("wall raw",c,l,{nearest:!0});this.pressed=D,this.quad.material=this.rawMaterial,e.setRenderTarget(N),e.render(this.scene,this.camera),this.quad.material=this.heightMaterial,this.heightMaterial.uniforms.tRaw.value=N.texture,e.setRenderTarget(O),e.render(this.scene,this.camera)}const x=this.litMaterial.uniforms;x.tHeight.value=O.texture,x.tFlora.value=P,x.uLight.value=m,x.uSweep.value=S,x.uWarm.value=C,x.uTime.value=g,x.uTall.value=l,x.uTexel.value.set(1/c,1/l),this.quad.material=this.litMaterial,e.setRenderTarget(G),e.render(this.scene,this.camera);const L=this.waterMaterial.uniforms;L.tLit.value=G.texture,L.uTime.value=g,L.uAspect.value=s,L.uLight.value=m,L.uScale.value=t.scale,L.tUnder.value=A,L.uDevelop.value=A?F:1,L.uWater.value=.5+t.anchor.y+Ht*t.scale,this.quad.material=this.waterMaterial,e.setRenderTarget(a),e.render(this.scene,this.camera)}get drawnWith(){return[this.town,this.look,this.sky,this.names]}dispose(){this.quad.geometry.dispose(),this.names?.dispose(),this.town?.dispose(),this.look?.dispose(),this.sky?.dispose(),this.rawMaterial.dispose(),this.heightMaterial.dispose(),this.litMaterial.dispose(),this.waterMaterial.dispose()}}const ta=[[606,585],[604,560],[604,540],[598,515],[590,497],[577,470],[562,447],[552,425],[540,407],[528,385],[512,362],[495,345],[490,325],[489,300],[484,280],[474,262],[458,245],[440,233],[420,228],[400,222],[385,212],[372,200],[360,197]],aa=[{way:[[360,197],[345,190],[325,180],[290,152],[255,142],[225,150],[190,165],[155,175],[120,172],[107,173]],radius:[.0034,6e-4],from:-1},{way:[[372,200],[372,175],[362,150],[340,130],[325,115],[315,95]],radius:[.0027,6e-4],from:-1},{way:[[385,212],[392,185],[400,160],[412,135],[430,112],[445,100]],radius:[.0024,6e-4],from:-1},{way:[[367,202],[352,215],[340,227],[315,222],[290,230],[255,235],[225,230],[212,227]],radius:[.0024,6e-4],from:-1},{way:[[398,165],[420,172],[440,180],[480,195],[515,220],[545,222]],radius:[.0018,5e-4],from:2},{way:[[362,150],[335,150],[305,128],[280,118]],radius:[.0016,5e-4],from:1},{way:[[290,152],[275,128],[262,105]],radius:[.0015,5e-4],from:0},{way:[[225,150],[200,140],[175,128]],radius:[.0014,5e-4],from:0},{way:[[340,227],[322,243],[300,250],[278,248]],radius:[.0014,5e-4],from:3}],oa=(h,e)=>({seed:h,flat:.4,levels:[{count:1,length:[e,e],angle:[0,0],from:0,radius:e*.04,tip:.3,segments:7,sides:5,wander:.1,lift:0},{count:7,length:[.46,.72],shorten:.4,angle:[12,28],from:.22,radius:.55,tip:.3,segments:6,sides:4,wander:.2,lift:.05},{count:3,length:[.4,.62],shorten:.3,angle:[14,30],from:.3,radius:.6,tip:.4,segments:4,sides:3,wander:.26,lift:.04},{count:2,length:[.4,.6],shorten:.3,angle:[16,32],from:.35,radius:.62,tip:.5,segments:3,sides:3,wander:.3,lift:.03}],crown:{centre:[0,e*.95,0],radii:[e*.46,e*.85,e*.3],floor:e*.2},leaves:[0,0],leafSize:[.01,.01]}),sa=[[7,401,789,.08],[12,583,609,.086]],na=`
 attribute float aPath,aThick;
 uniform float uGrown,uTip,uPixel,uThin;
 varying float vPath,vThick;varying vec3 vFacing;
 void main(){
  // wood that has only just grown is thin: it fills out behind the growing tip
  float full=pow(clamp((uGrown-aPath)/uTip,0.0,1.0),.55);
  // (and never thinner than most of a pixel, or the thin wood would break up)
  float r=max(aThick,uPixel*uThin);
  vec3 at=position+normal*(r-aThick)-normal*r*(1.0-full);
  vPath=aPath;vThick=aThick;vFacing=normalize(mat3(modelMatrix)*normal);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(at,1.0);
 }
`,ia=`
 uniform float uGrown,uJoints;uniform vec3 uShade,uLit,uPale;
 varying float vPath,vThick;varying vec3 vFacing;
 void main(){
  if(vPath>uGrown)discard;
  float lit=.5+.5*dot(normalize(vFacing),vec3(-.840,.460,.280));
  // (the low sun takes one side of the wood and leaves the other nearly black)
  float turned=smoothstep(.50,.72,lit);
  // (the trunk is gold; the limbs, as they thin, are brown)
  vec3 bark=mix(uShade,mix(uPale,uLit,smoothstep(.0020,.0042,vThick)),turned);
  // the trunk is jointed, like a cane: a dark line at each joint, the wood a little fuller just under it
  float joint=sin(vPath*uJoints);
  bark*=1.0-.42*smoothstep(.90,1.0,joint)*smoothstep(.0012,.0028,vThick);
  bark*=1.0+.10*smoothstep(.2,.9,joint)*smoothstep(.0012,.0028,vThick);
  // the thin wood has not the trunk's colour: it is pale
  gl_FragColor=vec4(mix(mix(uShade*1.6+vec3(.02,.018,.025),uPale,turned),bark,smoothstep(.0006,.0019,vThick)),1.0);
 }
`,ra=`
 attribute vec3 aRoot;attribute vec4 aTwig,aSelf;attribute vec2 aLook;
 uniform float uGrown,uTime,uPixel;
 varying float vAlong,vCover,vSeed,vNeedle;
 // opened: quickly, a little too far, then back
 float opened(float t){t=clamp(t,0.0,1.0)-1.0;return 1.0+2.6*t*t*t+1.6*t*t;}
 void main(){
  float seed=aLook.y,needle=step(1e-5,aSelf.z);
  float since=uGrown-aTwig.w;
  float grown=pow(clamp(since/.045,0.0,1.0),.7),open=opened(since/.07);
  float sway=sin(uTime*.8+seed*40.0)*.012+sin(uTime*.37+aRoot.x*9.0)*.010;
  float bearing=mix(aTwig.x,aTwig.y,open)+sway;
  vec2 along=vec2(cos(bearing),sin(bearing));
  vec2 base=aRoot.xy,dir=along;float len=aTwig.z*grown,wide=aLook.x;
  if(needle>.5){
   float mine=since-aSelf.w;
   // (a twig sags a little under its own length, and its needles go with it)
   base+=along*aTwig.z*grown*aSelf.x-vec2(0.0,.10*aTwig.z*grown*aSelf.x*aSelf.x);
   float turn=bearing+aSelf.y*opened(mine/.05)+sway*1.6;
   dir=vec2(cos(turn),sin(turn));
   len=aSelf.z*pow(clamp(mine/.03,0.0,1.0),.7);
  }
  vec2 across=vec2(-dir.y,dir.x);
  // (never thinner than a pixel: a thinner blade is drawn a pixel wide and fainter)
  float w=wide*(1.0-.5*position.y),shown=max(w,uPixel*1.05);
  vec2 at=base+dir*len*position.y+across*position.x*shown-vec2(0.0,.10*len*position.y*position.y)*(1.0-needle);
  vAlong=position.y;vCover=mix(1.0,.92,needle)*step(1e-4,len);vSeed=seed;vNeedle=needle;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(at,aRoot.z+.002+needle*.001,1.0);
 }
`,la=`
 varying float vAlong,vCover,vSeed,vNeedle;
 void main(){
  if(vCover<.01)discard;
  vec3 twig=mix(vec3(.10,.07,.06),vec3(.26,.19,.15),smoothstep(0.0,.8,vAlong));
  // (some needles are seen from their lit side, pale; some from under, brown)
  float pale=smoothstep(.80,.92,fract(vSeed*7.3));
  vec3 needle=mix(vec3(.085,.062,.058),mix(vec3(.24,.185,.155)*(.7+.6*fract(vSeed*3.1)),vec3(.72,.63,.52),pale),smoothstep(.0,.7,vAlong));
  float a=vCover*mix(1.0,.9,vNeedle);
  gl_FragColor=vec4(mix(twig,needle,vNeedle)*a,a);
 }
`;function ha(){let h=20;const e=()=>{let n=h+=1831565813;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296},a=[],c=[],l=[],s=[],t=[],d=9,v=n=>n.map(([p,M])=>new _(xe(p),le(M),0)),m=(n,p,M,U)=>{const r=new Ft(n,!1,"centripetal"),w=r.getLength(),T=Math.max(4,Math.ceil(w/.0035)),y=r.getSpacedPoints(T),i=a.length/3,u=[];for(let R=0;R<=T;R++){const o=R/T,f=r.getTangentAt(o),k=new _(-f.y,f.x,0),z=p[0]+(p[1]-p[0])*Math.pow(o,U),W=M+w*o;u.push(W);for(let V=0;V<d;V++){const Y=V/d*Math.PI*2,$=Math.cos(Y),E=Math.sin(Y),se=k.x*$,ce=k.y*$,ue=E;a.push(y[R].x+se*z,y[R].y+ce*z,.03+ue*z*.6),c.push(se,ce,ue),l.push(W),s.push(z)}if(R<T)for(let V=0;V<d;V++){const Y=i+R*d+V,$=i+R*d+(V+1)%d,E=Y+d,se=$+d;t.push(Y,$,E,$,se,E)}}return{at:y,path:u}},S=(n,p)=>{let M=0,U=1/0;return n.at.forEach((r,w)=>{const T=r.distanceToSquared(p);T<U&&(U=T,M=w)}),n.path[M]},C=n=>n.map((p,M)=>M===0||M===n.length-1?p:p.clone().add(new _(e()-.5,e()-.5,0).multiplyScalar(.009))),g=m(v(ta),[.006,.003],0,.8),P=[];for(const n of aa){const p=n.from<0?g:P[n.from],M=new _(xe(n.way[0][0]),le(n.way[0][1]),0);P.push(m(C(v(n.way)),n.radius,S(p,M),.9))}const A=[],F=[],O=[],G=[];let D=0;const x=(n,p,M,U,r,w,T,y,i,u)=>{A.push(n.x,n.y,.034),F.push(p,M,U,r),O.push(w,T,y,i),G.push(u,e()),D=Math.max(D,r+i+.09)},L=Math.PI/2,N=(n,p,M,U,r)=>{let w=p+M*(.75+.55*e()),T=Math.atan2(Math.sin(L-w),Math.cos(L-w));w+=T*(.3+.2*e());const y=(.008+.01*e())*r;x(n,p,w,y,U,0,0,0,0,.0012);const i=Math.atan2(Math.sin(L-w),Math.cos(L-w))*.55,u=6+Math.floor(e()*3);for(let o=0;o<u;o++){const f=((o+.5)/u-.5)*2.7+(e()-.5)*.3;x(n,p,w,y,U,1,i+f,(.013+.013*e())*r*(1-.2*Math.abs(f)/1.35),.012+.02*e(),8e-4)}const R=2+Math.floor(e()*3);for(let o=0;o<R;o++){const f=.35+.55*e(),k=(e()<.5?-1:1)*(.5+.5*e());x(n,p,w,y,U,f,i+k,(.009+.009*e())*r,.008+.02*e(),8e-4)}},J=(n,p,M)=>n+Math.atan2(Math.sin(p-n),Math.cos(p-n))*M,Z=(n,p,M,U,r)=>{let w=J(p+M*(.55+.5*e()),L,.22+.2*e());const T=(.018+.024*e())*r,y=[n.clone()];for(let k=1;k<=4;k++)w=J(w,L,.1)+(e()-.5)*.55,y.push(y[k-1].clone().add(new _(Math.cos(w),Math.sin(w),0).multiplyScalar(T/4)));const i=m(y,[8e-4,36e-5],U,1),u=i.at.length-1;let R=e()<.5?-1:1;for(const k of[.22,.42,.6,.8]){const z=Math.max(1,Math.round(k*u)),W=i.at[z].clone().sub(i.at[z-1]);N(i.at[z],Math.atan2(W.y,W.x),R,i.path[z]+.004,.8*r),R=-R}const o=i.at[u].clone().sub(i.at[u-1]),f=Math.atan2(o.y,o.x);for(const k of[-.45,.45,0])N(i.at[u],f,k,i.path[u]+.004,.95*r)};P.forEach((n,p)=>{const M=n.at.length-1,U=n.path[M]-n.path[0];let r=e()<.5?-1:1,w=.01+.008*e(),T=0;for(let u=1;u<M;u++){const R=n.path[u]-n.path[0];if(R<w)continue;const o=R/U,f=n.at[u].clone().sub(n.at[u-1]),k=Math.atan2(f.y,f.x);(o>.14||p>3)&&(T%2===0?Z(n.at[u],k,r,n.path[u],.75+.4*o):N(n.at[u],k,r,n.path[u]+.006,.78+.36*o)),T++,r=-r,w=R+.0052+.004*e()}const y=n.at[M].clone().sub(n.at[M-2]),i=Math.atan2(y.y,y.x);for(const u of[-1,1,0])N(n.at[M],i,u*.5,n.path[M]+.004,1.1)});const ee=new Ze;ee.setAttribute("position",new he(a,3)),ee.setAttribute("normal",new he(c,3)),ee.setAttribute("aPath",new he(l,1)),ee.setAttribute("aThick",new he(s,1)),ee.setIndex(t);const ke=[],ye=[];for(let n=0;n<=3;n++)if(ke.push(-.5,n/3,0,.5,n/3,0),n<3){const p=n*2;ye.push(p,p+1,p+2,p+1,p+3,p+2)}const ae=new At;return ae.setAttribute("position",new he(ke,3)),ae.setIndex(ye),ae.setAttribute("aRoot",new Ae(new Float32Array(A),3)),ae.setAttribute("aTwig",new Ae(new Float32Array(F),4)),ae.setAttribute("aSelf",new Ae(new Float32Array(O),4)),ae.setAttribute("aLook",new Ae(new Float32Array(G),2)),ae.instanceCount=G.length/2,{wood:ee,blades:ae,reach:D}}const We=.052/1.72,Je=[X.frame[0],X.frame[0]+.13*X.frame[2]],Me=[xe(262),xe(345)],ca=.42,Ge=it.courseLength((Me[1]-Me[0])/We);class ua{scene=new et;camera=new tt(-1,1,1,-1,.1,6);pine;saplings=[];twigMaterial=new ge({vertexShader:ra,fragmentShader:la,side:St,depthWrite:!1,uniforms:{uGrown:{value:0},uTime:{value:0},uPixel:{value:.001}},...Ut});twigs;figure=null;restSince=-1;constructor(){const e=ha();this.pine=this.wood(e.wood,e.reach,[.035,.022,.022],[.95,.58,.17],[.46,.35,.26],400,.05),this.twigs=new Ue(e.blades,this.twigMaterial),this.twigs.frustumCulled=!1,this.twigs.renderOrder=2,this.scene.add(this.twigs);for(const[a,c,l,s]of sa){const t=Dt(oa(a,s)),d=this.wood(t.wood,t.reach,[.16,.055,.03],[.72,.3,.12],[.5,.22,.11],0,.02);d.wood.position.set(xe(c),le(l)-.002,.05),this.saplings.push(d)}this.camera.position.set(0,0,3),this.camera.lookAt(0,0,0)}wood(e,a,c,l,s,t,d){const v=new ge({vertexShader:na,fragmentShader:ia,blending:Te,uniforms:{uGrown:{value:0},uTip:{value:d},uPixel:{value:.001},uThin:{value:t>0?.62:.42},uJoints:{value:t},uShade:{value:new Se().fromArray(c)},uLit:{value:new Se().fromArray(l)},uPale:{value:new Se().fromArray(s)}}}),m=new Ue(e,v);return m.frustumCulled=!1,this.scene.add(m),{wood:m,material:v,reach:a}}get pineReach(){return this.pine.reach}async compile(e){const a=await it.load();a.root.scale.setScalar(.052/1.72),a.root.rotation.y=Math.PI/2,a.root.visible=!1,a.uniforms.uMist.value.set(Je[0],Je[1]),a.uniforms.uColour.value.setRGB(.022,.034,.075),this.figure=a,this.scene.add(a.root),await nt(e,this.scene,this.camera)}sheet(e,a){return Ce("edged",e,a,{edges:!0,depth:!0})}draw(e,a,c,l,s,t,d,v,m){const S=this.sheet(a,c),C=.5*l,g=this.camera;g.left=(-C-s.anchor.x)/(s.scale*s.squash),g.right=(C-s.anchor.x)/(s.scale*s.squash),g.bottom=(-.5-s.anchor.y)/s.scale,g.top=(.5-s.anchor.y)/s.scale,g.updateProjectionMatrix(),g.updateMatrixWorld(!0),this.pine.material.uniforms.uGrown.value=t;for(const x of[this.pine,...this.saplings])x.material.uniforms.uPixel.value=(g.top-g.bottom)/c;const P=this.twigMaterial.uniforms;P.uGrown.value=t,P.uTime.value=m,P.uPixel.value=(g.top-g.bottom)/c,this.saplings.forEach((x,L)=>{x.material.uniforms.uGrown.value=Math.max(0,Math.min(1,d*1.3-L*.3))*x.reach*1.05});const A=this.figure;if(A&&(A.root.visible=v>=0,v>=0)){v<Ge?this.restSince=-1:this.restSince<0&&(this.restSince=m);const x=A.course((Me[1]-Me[0])/We,v,v<Ge?0:m-this.restSince,ca);A.root.position.set(Me[0]+x*We,Bt,.2),A.uniforms.uTime.value=m,A.uniforms.uWind.value=.25+.2*Math.sin(m*.8)}const F=e.getRenderTarget(),O=e.getClearColor(new Se),G=e.getClearAlpha(),D=e.autoClear;return e.autoClear=!0,e.setClearColor(0,0),e.setRenderTarget(S),e.clear(),e.render(this.scene,g),e.setRenderTarget(F),e.setClearColor(O,G),e.autoClear=D,S.texture}dispose(){for(const e of[this.pine,...this.saplings])e.wood.geometry.dispose(),e.material.dispose();this.twigs.geometry.dispose(),this.twigMaterial.dispose(),this.figure?.dispose()}}const da=h=>(h.generateMipmaps=!0,h.minFilter=De,h.needsUpdate=!0,h),fa=X.beats[1],pa=X.total-X.beats[1],Qe=4.6,Xe=1.6,me=(h,e)=>new Ot(h[0],e),wa=rt([[0,0],[.08,.03],[.33,.52],[.75,.86],[1,1]]);class xa{id="relief";noise=da(Lt());wall=new ea(this.noise);flora=new ua;fit={anchor:new ve,scale:1,squash:1};cliff=me(oe.cliff,Kt.length);low=me(oe.low,fa);high=me(oe.high,pa);pine=me(oe.pine,Qe);small=me(oe.small,Xe);names=me(oe.low,Le*(be.length-1)+Ke);widths=be.map(()=>.5);walked=new zt(oe.walk,Ge);async load(e){await document.fonts.load("400 40px 'Forum'","САЙТЫ3D");const a=Rt({font:"400 $px 'Forum'",size:.092,track:.055});this.wall.words=a.map,this.widths=a.widths,await this.wall.compile(e),await this.flora.compile(e)}fitTo(e,a){const c=this.fit,l=Oe(1.25,1.7,e),s=1-Oe(.62,.95,e);c.squash=1-.14*s,c.scale=Math.min(1,e*(.96+.2*s)/(.8*c.squash)),c.scale*=.965+.045*a;const t=.13*c.scale*c.squash+l*.19,d=.5*e-.2*c.scale*c.squash;c.anchor.set(t+(d-t)*s,(-.075+.025*l)*c.scale+.05*s)}sheets(e,a){this.flora.sheet(e,a),this.wall.sheets(e,a)}render(e,a){const{gl:c,p:l,dt:s}=e;this.fitTo(e.aspect,Math.min(1,Math.max(0,(Fe(l)-Fe(oe.cliff[0]))/(Fe(oe.end)-Fe(oe.cliff[0])))));const t=e.reduced,d=t?0:e.time,v=this.cliff.step(l,s,t),m=this.low.step(l,s,t),S=this.high.step(l,s,t),C=this.pine.step(l,s,t),g=this.small.step(l,s,t),P=this.walked.step(l,s,t),A=this.flora.draw(c,e.width,e.height,e.aspect,this.fit,wa(C/Qe)*this.flora.pineReach,g/Xe,l>=oe.walk||P>0?P:-1,d);this.write(e.aspect,e.inside?0:this.names.step(l,s,t)*(e.words??1),t?1:1-Math.exp(-s*7)),this.wall.draw(c,a,e.width,e.height,e.aspect,this.fit,v,m+S,1,1,1,d,A)}write(e,a,c){const l=this.fit,s=l.scale*l.squash,t=1-Oe(.95,1.35,e),d=A=>((A-.5)*e-l.anchor.x)/s,v=d(.066),m=d(.066+.5*t+.46*(1-t))-v,S=Math.min(1.16,m/Math.max(...this.widths));this.wall.grow=S;const C=.3-.043*t/l.scale,g=Pt*S*(1+.45*t),P=a>=Le*(be.length-1)+Ke*.8;be.forEach((A,F)=>{const O=C-F*g,G=this.wall.rows.row[F],D=P&&Re.open===F?1:0;G.set(v,O,a>0?a-F*Le:-1,G.w+(D-G.w)*c),this.wall.rows.end[F]=v+this.widths[F]*S+.07;const x=Re.at[F];x.left=.066,x.right=.5+((v+this.widths[F]*S)*s+l.anchor.x)/e,x.foot=.5-(O*l.scale+l.anchor.y),x.top=x.foot-Et*S*l.scale,x.out=Math.min(1,Math.max(0,(a-F*Le-.5)/.8))}),Re.under=Re.at[be.length-1].foot}look(){return{...Wt,light:!0}}forget(){this.wall.forget()}pictures(){return Ct(...this.wall.drawnWith,this.noise)}dispose(){this.wall.dispose(),this.flora.dispose(),this.noise.dispose()}}export{xa as ReliefAct};
