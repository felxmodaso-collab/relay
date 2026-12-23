import{b as _,a2 as at,a9 as he,Q as vt,i as ot,j as st,M as Ge,k as gt,aa as xt,V as ve,e as ge,h as be,ab as nt,m as it,U as $e,ac as yt,Y as _e,Z as Ne,_ as Pe,t as Ce,c as qe,D as bt,R as Tt,F as Mt,H as St,$ as lt,ad as kt,q as At,y as Ft,l as Se,a as Lt,I as ke,ae as Rt,o as Et,af as oe,X as Ct,a0 as Pt,z as Ae,ag as Fe,ah as Le,ai as Re,aj as zt,K as Ot,J as Ue,ak as Ut,al as Wt,am as Qe}from"./index-CQd4j5v4.js";import{L as Gt,B as $t}from"./beat-YSEBU8WR.js";import{E as qt,F as rt,R as Dt}from"./look-DQSq_2b6.js";function ht(r){const e=r.length,a=r.map(t=>t[0]),h=r.map(t=>t[1]),o=[],n=new Array(e).fill(0);for(let t=0;t<e-1;t++)o.push((h[t+1]-h[t])/(a[t+1]-a[t]));n[0]=o[0],n[e-1]=o[e-2];for(let t=1;t<e-1;t++)n[t]=o[t-1]*o[t]<=0?0:(o[t-1]+o[t])/2;for(let t=0;t<e-1;t++){if(o[t]===0){n[t]=n[t+1]=0;continue}const c=n[t]/o[t],v=n[t+1]/o[t],w=c*c+v*v;if(w>9){const k=3/Math.sqrt(w);n[t]=k*c*o[t],n[t+1]=k*v*o[t]}}return t=>{if(t<=a[0])return h[0];if(t>=a[e-1])return h[e-1];let c=0;for(;t>a[c+1];)c++;const v=a[c+1]-a[c],w=(t-a[c])/v,k=w*w,C=k*w;return(2*C-3*k+1)*h[c]+(C-2*k+w)*v*n[c]+(-2*C+3*k)*h[c+1]+(C-k)*v*n[c+1]}}const It=137.50776*Math.PI/180;function _t(r){let e=r.seed;const a=()=>{let l=e+=1831565813;return l=Math.imul(l^l>>>15,l|1),l^=l+Math.imul(l^l>>>7,l|61),((l^l>>>14)>>>0)/4294967296},h=l=>l[0]+(l[1]-l[0])*a(),o=[],n=[],t=[],c=[],v=[],w=[],k=[],C=[],g=[],P=[],A=[],{centre:F,radii:O,floor:G}=r.crown,$=l=>{const m=(l.x-F[0])/O[0],T=(l.y-F[1])/O[1],y=(l.z-F[2])/O[2];return m*m+T*T+y*y<=1&&l.y>=G},x=new _(0,1,0),L=new vt;let N=0,J=0;const Z=[],ee=r.levels.length-1,Me=l=>{const m=r.spine.map(s=>new _(s[0],s[1],s[2])),T=[],y=s=>m[Math.max(0,Math.min(m.length-1,s))];for(let s=0;s<m.length-1;s++)for(let p=0;p<24;p++){const S=p/24,z=y(s-1),W=y(s),j=y(s+1),Y=y(s+2),q=S*S,E=q*S;T.push(new _().addScaledVector(z,-.5*E+q-.5*S).addScaledVector(W,1.5*E-2.5*q+1).addScaledVector(j,-1.5*E+2*q+.5*S).addScaledVector(Y,.5*E-.5*q))}T.push(m[m.length-1].clone());const i=[0];for(let s=1;s<T.length;s++)i.push(i[s-1]+T[s].distanceTo(T[s-1]));const u=i[i.length-1],R=[];for(let s=0,p=0;s<=l;s++){const S=u*s/l;for(;p<i.length-2&&i[p+1]<S;)p++;R.push(T[p].clone().lerp(T[p+1],(S-i[p])/Math.max(1e-9,i[p+1]-i[p])))}return{points:R,total:u}},ye=(l,m,T,y,i,u,R)=>{const s=r.levels[l],p=[m.clone()],S=[T.clone()],z=l===0&&r.spine?Me(s.segments):null;z&&(y=z.total,p[0].copy(z.points[0]),T.copy(z.points[1]).sub(z.points[0]).normalize(),S[0].copy(T));const W=T.clone().normalize(),j=new _().crossVectors(W,Math.abs(W.y)<.9?x:new _(1,0,0)).normalize(),Y=[j.clone()],q=y/s.segments;let E=0,se=!1;for(let b=0;b<s.segments;b++){const V=W.clone();z?W.copy(z.points[b+1]).sub(p[b]).normalize():(W.x+=(a()-.5)*s.wander,W.y+=(a()-.5)*s.wander+s.lift,W.z+=(a()-.5)*s.wander,W.normalize());const H=z?z.points[b+1].clone():p[b].clone().addScaledVector(W,q);if(l>0){if($(H))se=!0;else if(se||l>1)break}L.setFromUnitVectors(V,W),j.applyQuaternion(L).normalize(),p.push(H),S.push(W.clone()),Y.push(j.clone()),E++}if(E===0)return;const ce=E*q,ue=o.length/3;for(let b=0;b<=E;b++){const V=b/s.segments,H=E<s.segments&&b===E?Math.min(1,i*s.tip*.5/(i*(1-(1-s.tip)*V))):1,D=i*(1-(1-s.tip)*V)*H*(z?1:l===0&&b===0?1.55:l===0&&b===1?1.12:1),I=Y[b],Q=new _().crossVectors(S[b],I).normalize();for(let te=0;te<s.sides;te++){const ie=te/s.sides*Math.PI*2,le=Math.cos(ie),Oe=Math.sin(ie),Ke=I.x*le+Q.x*Oe,Ye=I.y*le+Q.y*Oe,Je=I.z*le+Q.z*Oe;o.push(p[b].x+Ke*D,p[b].y+Ye*D,p[b].z+Je*D),n.push(Ke,Ye,Je),t.push(u+b*q),c.push(D)}N=Math.max(N,p[b].y)}J=Math.max(J,u+ce),l===ee-1&&Z.push({at:p[E].clone(),path:u+ce});for(let b=0;b<E;b++)for(let V=0;V<s.sides;V++){const H=ue+b*s.sides+V,D=ue+b*s.sides+(V+1)%s.sides,I=H+s.sides,Q=D+s.sides;v.push(H,I,D,D,I,Q)}const He=(b,V,H)=>{const D=Math.min(b*s.segments,E-1e-4),I=Math.floor(D),Q=D-I;return V.copy(p[I]).lerp(p[I+1],Q),H.copy(S[I]).lerp(S[I+1],Q).normalize(),{i:I,metres:D*q,radius:i*(1-(1-s.tip)*D/s.segments)}},de=new _,me=new _,Be=l===ee?r.leaves[0]:l===ee-1?r.leaves[1]:0,ze=R??p[Math.floor(E/2)];for(let b=0;b<Be;b++){const V=(b+a())/Be*E/s.segments,H=He(V,de,me),D=a()*Math.PI*2,I=Y[H.i],Q=new _().crossVectors(me,I).normalize(),te=new _().addScaledVector(I,Math.cos(D)).addScaledVector(Q,Math.sin(D)).addScaledVector(me,.35+a()*.5).normalize(),ie=h(r.leafSize),le=ie*.6+(r.leafSpread?r.leafSpread*a():0);w.push(de.x+te.x*le,de.y+te.y*le,de.z+te.z*le),k.push(te.x,te.y,te.z),C.push(ze.x,ze.y,ze.z),g.push(u+H.metres),P.push(ie),A.push(a())}if(l===ee)return;const ne=r.levels[l+1],wt=a()*Math.PI*2;for(let b=0;b<ne.count;b++){const V=ne.from+(1-ne.from)*(b+.15+a()*.7)/ne.count;if(V*s.segments>E)continue;const H=He(V,de,me),D=h(ne.angle)*Math.PI/180,I=wt+b*It+(a()-.5)*.5,Q=Y[H.i],te=new _().crossVectors(me,Q).normalize(),ie=me.clone().multiplyScalar(Math.cos(D)).addScaledVector(Q,Math.sin(D)*Math.cos(I)).addScaledVector(te,Math.sin(D)*Math.sin(I)).normalize();r.flat!==void 0&&(ie.z*=r.flat,ie.normalize());const le=y*h(ne.length)*(1-(ne.shorten??0)*(V-ne.from)/Math.max(.001,1-ne.from));ye(l+1,de.clone(),ie,le,H.radius*ne.radius,u+H.metres,l+1>=ee-1?de.clone().addScaledVector(ie,le*.55):null)}},ae=r.levels[0];ye(0,new _(0,0,0),new _(0,1,0),h(ae.length),ae.radius,0,null);const f=A.length,d=[],M=r.mass;if(M&&Z.length){const l=[Z.reduce((i,u)=>u.at.y>i.at.y?u:i)],m=Z.map(i=>i.at.distanceTo(l[0].at));for(;l.length<Math.min(M.lobes,Z.length);){let i=0;for(let u=1;u<Z.length;u++)m[u]>m[i]&&(i=u);l.push(Z[i]);for(let u=0;u<Z.length;u++)m[u]=Math.min(m[u],Z[u].at.distanceTo(Z[i].at))}for(const i of l){let u=1/0;for(const R of l)R!==i&&(u=Math.min(u,R.at.distanceTo(i.at)));d.push({centre:[i.at.x,i.at.y,i.at.z],radius:Math.min(M.radius[1],Math.max(M.radius[0],u*.78)),path:i.path})}const T=d.reduce((i,u)=>i+u.radius*u.radius,0),y=new _;for(const i of d){const u=Math.round(M.leaves*i.radius*i.radius/T);for(let R=0;R<u;R++){const s=1-2*a(),p=a()*Math.PI*2,S=Math.sqrt(1-s*s);y.set(S*Math.cos(p),s,S*Math.sin(p));const z=i.radius*(.74+.26*Math.sqrt(a())+.24*Math.pow(a(),3)),W=i.centre[0]+y.x*z,j=i.centre[1]+y.y*z*.86,Y=i.centre[2]+y.z*z;let q=!1;for(const E of d)if(E!==i){const se=W-E.centre[0],ce=(j-E.centre[1])/.86,ue=Y-E.centre[2];if(se*se+ce*ce+ue*ue<E.radius*E.radius*.36){q=!0;break}}q||(w.push(W,j,Y),k.push(y.x,y.y,y.z),C.push(i.centre[0],i.centre[1],i.centre[2]),g.push(i.path+z),P.push(h(M.leafSize)),A.push(a()))}}}const U=new at;return U.setAttribute("position",new he(o,3)),U.setAttribute("normal",new he(n,3)),U.setAttribute("aPath",new he(t,1)),U.setAttribute("aThick",new he(c,1)),U.setIndex(v),U.computeBoundingSphere(),{wood:U,leafAt:new Float32Array(w),leafFacing:new Float32Array(k),leafTuft:new Float32Array(C),leafPath:new Float32Array(g),leafSize:new Float32Array(P),leafSeed:new Float32Array(A),leafCount:A.length,massFrom:f,lobes:d,height:N,reach:J}}const X={frame:[-.225,-.345,.36,.39],dmax:.14,total:6.6,beats:[0,3.2],a:"/relay/textures/stage/relief-a.png",b:"/relay/textures/stage/relief-b.png",look:"/relay/textures/stage/relief-look.webp",sky:"/relay/textures/stage/relief-sky.webp"},xe=r=>(r-593)/977+.1,re=r=>(862-r)/977-.3,K=r=>r.toFixed(5),pe=[{crest:[[690,905],[690,600],[689,300],[688,120]],out:.004,left:.03,right:.06},{crest:[[642,905],[644,700],[648,500],[650,330]],out:.006,left:.024,right:.04},{crest:[[618,905],[620,760],[624,640],[628,540],[629,300],[629,62]],out:.011,left:.022,right:.01},{crest:[[593,905],[594,830],[596,760],[598,690],[603,640],[608,590],[612,540],[612,400],[612,250],[612,150]],out:.012,left:.012,right:.01},{crest:[[612,575],[611,510],[590,460],[552,392],[535,350],[523,310],[521,250],[520,150],[520,48]],out:.014,left:.034,right:.01},{crest:[[476,272],[470,240],[467,200],[466,150],[465,95]],out:.009,left:.012,right:.008}],Nt=[[606,585],[604,540],[598,515],[590,497],[577,470],[562,447],[552,425],[540,407],[528,385],[512,362],[495,345],[490,325],[489,300],[484,280],[474,262],[470,240],[467,200],[466,150],[465,95]],fe=28,je=re(905),jt=re(46),ct=(jt-je)/(fe-1),ut=r=>ht(r.map(([e,a])=>[re(a),xe(e)]).sort((e,a)=>e[0]-a[0])),Vt=pe.map(r=>ut(r.crest)),Ht=ut(Nt),B=pe.length,Bt=[...Vt,Ht].flatMap(r=>Array.from({length:fe},(e,a)=>r(je+a*ct))),Kt=pe.map(r=>re(Math.max(...r.crest.map(e=>e[1])))),Yt=pe.map(r=>re(Math.min(...r.crest.map(e=>e[1])))),Xe=re(585),Jt=-.3,Qt=re(829),dt=.22,ft=.7,Xt={length:(B-1)*dt+ft+.1},pt=`
 const int RIDGES=${B};
 const float EDGE[${(B+1)*fe}]=float[${(B+1)*fe}](${Bt.map(K).join(",")});
 const float FOOT[${B}]=float[${B}](${Kt.map(K).join(",")});
 const float TOP[${B}]=float[${B}](${Yt.map(K).join(",")});
 const float REACH_L[${B}]=float[${B}](${pe.map(r=>K(r.left)).join(",")});
 const float REACH_R[${B}]=float[${B}](${pe.map(r=>K(r.right)).join(",")});
 const float OUT[${B}]=float[${B}](${pe.map(r=>K(r.out)).join(",")});
 float knot(int i,int k){return EDGE[i*${fe}+clamp(k,0,${fe-1})];}
 float edgeAt(int i,float y){
  float g=clamp((y-(${K(je)}))/${K(ct)},0.0,${K(fe-1.0001)});int k=int(g);float t=g-float(k);
  float a=knot(i,k-1),b=knot(i,k),c=knot(i,k+1),d=knot(i,k+2);
  return .5*((2.0*b)+(-a+c)*t+(2.0*a-5.0*b+4.0*c-d)*t*t+(-a+3.0*b-3.0*c+d)*t*t*t);
 }
 // the leftmost lifted edge at this height: the lamp is behind it
 float firstEdge(float y){return mix(edgeAt(3,y)-.004,edgeAt(${B},y),smoothstep(${K(Xe-.012)},${K(Xe+.03)},y));}
 uniform float uCliff;
 // seconds since a ridge began to be pressed: all of it at once, from its foot to its point
 float since(int i){return uCliff-float(i)*${K(dt)};}
 // pressed out as the town is: the sheet gives slowly at first, then comes, goes a little too far and settles back
 float lifted(int i){float u=clamp(since(i)/${K(ft)},0.0,1.0);return 1.05*smoothstep(0.0,.72,u)-.05*smoothstep(.72,1.0,u);}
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
`,Ve=`
 uniform float uAspect,uScale,uSquash;uniform vec2 uAnchor;
 vec2 placeOf(vec2 uv){vec2 f=(uv-.5)*vec2(uAspect,1.0)-uAnchor;return vec2(f.x/(uScale*uSquash),f.y/uScale);}
`,mt=`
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
`,Ee="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}",Zt=`
 varying vec2 vUv;
 ${Ve}
 ${pt}
 ${mt}
 ${nt}
 void main(){
  vec2 p=placeOf(vUv);
  float t=townAt(p);vec2 w=namesAt(p);
  float h=max(max(cliffAt(p),t),w.x-w.y),whole=floor(h*512.0)/512.0;
  gl_FragColor=vec4(whole,h-whole,smoothstep(0.0,.006,t),1.0);
 }
`,ea=`
 uniform sampler2D tRaw;uniform vec2 uTexel;
 ${Ve}
 void main(){
  ivec2 at=ivec2(gl_FragCoord.xy),last=textureSize(tRaw,0)-1;
  vec4 c=texelFetch(tRaw,at,0),r=texelFetch(tRaw,min(at+ivec2(1,0),last),0),u=texelFetch(tRaw,min(at+ivec2(0,1),last),0);
  vec2 far=placeOf(uTexel)-placeOf(vec2(0.0));
  gl_FragColor=vec4(c.r+c.g,((r.r-c.r)+(r.g-c.g))/far.x,((u.r-c.r)+(u.g-c.g))/far.y,c.b);
 }
`,ta=`
 varying vec2 vUv;
 uniform sampler2D tHeight,tFlora,tNoise,tLook,tSky;
 uniform float uLight,uSweep,uWarm,uTime,uTall;uniform vec2 uTexel;
 ${Ve}
 ${pt}
 ${mt}
 ${nt}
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
`,aa=`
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
`;async function oa(r,e){const a=async g=>{const P=await createImageBitmap(await(await fetch(g)).blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),A=64,{width:F,height:O}=P,G=document.createElement("canvas");G.width=F,G.height=A;const $=G.getContext("2d",{willReadFrequently:!0,colorSpace:"srgb"}),x=new Uint8ClampedArray(F*O*4);for(let L=0;L<O;L+=A){await qe();const N=Math.min(A,O-L);$.clearRect(0,0,F,A),$.drawImage(P,0,-L),x.set($.getImageData(0,0,F,N).data,L*F*4)}return P.close(),{width:F,height:O,data:x}},[h,o]=await Promise.all([a(X.a),a(X.b)]),n=e?1:2,t=h.width/n,c=h.height/n,v=r.extensions.has("OES_texture_float_linear"),w=v?new Float32Array(t*c*4):new Uint16Array(t*c*4),k=v?g=>g:g=>kt.toHalfFloat(g);for(let g=0;g<c;g++){g&7||await qe();for(let P=0;P<t;P++){let A=0,F=0,O=0,G=0;for(let L=0;L<n;L++)for(let N=0;N<n;N++){const J=((h.height-1-(g*n+L))*h.width+P*n+N)*4;A+=h.data[J]*256+h.data[J+1],F+=o.data[J]*256+o.data[J+1],O+=h.data[J+2],G+=o.data[J+2]}const $=(g*t+P)*4,x=n*n;w[$]=k(A/x/65535),w[$+1]=k(F/x/65535),w[$+2]=k(O/x/255),w[$+3]=k(G/x/255)}}const C=new bt(w,t,c,Tt,v?Mt:St);return C.wrapS=C.wrapT=Ne,C.magFilter=lt,C.minFilter=Pe,C.generateMipmaps=!0,C.colorSpace=_e,C.needsUpdate=!0,C}class sa{scene=new ot;camera=new st(-1,1,1,-1,0,1);quad=new Ge(new gt(2,2));rows=xt();names=null;place={uAspect:{value:1.6},uScale:{value:1},uSquash:{value:1},uAnchor:{value:new ve},uClock:{value:0},uCliff:{value:0},tTown:{value:null},uTownSize:{value:new ve(1,1)},tWords:{value:null},uRow:{value:this.rows.row},uEnd:{value:this.rows.end},uGrow:{value:1}};rawMaterial=new ge({vertexShader:Ee,fragmentShader:Zt,depthTest:!1,depthWrite:!1,blending:be,uniforms:{...this.place}});heightMaterial=new ge({vertexShader:Ee,fragmentShader:ea,depthTest:!1,depthWrite:!1,blending:be,uniforms:{...this.place,tRaw:{value:null},uTexel:{value:new ve}}});litMaterial;waterMaterial;town=null;look=null;sky=null;constructor(e){this.litMaterial=new ge({vertexShader:Ee,fragmentShader:ta,depthTest:!1,depthWrite:!1,blending:be,uniforms:{...this.place,tHeight:{value:null},tFlora:{value:null},tNoise:{value:e},tLook:{value:null},tSky:{value:null},uLight:{value:1},uSweep:{value:1},uWarm:{value:1},uTime:{value:0},uTall:{value:900},uTexel:{value:new ve}}}),this.waterMaterial=new ge({vertexShader:Ee,fragmentShader:aa,depthTest:!1,depthWrite:!1,blending:be,uniforms:{tLit:{value:null},tNoise:{value:e},uWater:{value:.2},uTime:{value:0},uAspect:{value:1.6},uLight:{value:1},uScale:{value:1},tUnder:{value:null},uDevelop:{value:1}}}),this.quad.frustumCulled=!1,this.scene.add(this.quad)}set words(e){this.names?.dispose(),this.names=e,this.place.tWords.value=e}set grow(e){this.place.uGrow.value=e}async compile(e){const a=e.getDrawingBufferSize(new ve),h=Promise.all([this.rawMaterial,this.heightMaterial,this.litMaterial,this.waterMaterial].map(c=>(this.quad.material=c,it(e,this.scene,this.camera)))),[o,n,t]=await Promise.all([oa(e,a.y>1700),$e(X.look,!0),$e(X.sky)]);n.colorSpace=yt,t.colorSpace=_e;for(const c of[n,t])c.wrapS=c.wrapT=Ne,c.minFilter=Pe,c.generateMipmaps=!0,c.anisotropy=4,c.needsUpdate=!0;this.town=o,this.look=n,this.sky=t,this.place.tTown.value=o,this.place.uTownSize.value.set(o.image.width,o.image.height),this.litMaterial.uniforms.tLook.value=n,this.litMaterial.uniforms.tSky.value=t,await h}pressed="";forget(){this.pressed=""}sheets(e,a){return{height:Ce("wall height",e,a,{mips:!0}),lit:Ce("flat",e,a)}}draw(e,a,h,o,n,t,c,v,w,k,C,g,P,A=null,F=1){const{height:O,lit:G}=this.sheets(h,o);this.place.uAspect.value=n,this.place.uScale.value=t.scale,this.place.uSquash.value=t.squash,this.place.uAnchor.value.copy(t.anchor),this.place.uCliff.value=c,this.place.uClock.value=v,this.heightMaterial.uniforms.uTexel.value.set(1/h,1/o);const $=[h,o,n,t.scale,t.squash,t.anchor.x,t.anchor.y,c,v,this.place.uGrow.value,this.names?.uuid,O.texture.uuid].join();if($!==this.pressed){const N=Ce("wall raw",h,o,{nearest:!0});this.pressed=$,this.quad.material=this.rawMaterial,e.setRenderTarget(N),e.render(this.scene,this.camera),this.quad.material=this.heightMaterial,this.heightMaterial.uniforms.tRaw.value=N.texture,e.setRenderTarget(O),e.render(this.scene,this.camera)}const x=this.litMaterial.uniforms;x.tHeight.value=O.texture,x.tFlora.value=P,x.uLight.value=w,x.uSweep.value=k,x.uWarm.value=C,x.uTime.value=g,x.uTall.value=o,x.uTexel.value.set(1/h,1/o),this.quad.material=this.litMaterial,e.setRenderTarget(G),e.render(this.scene,this.camera);const L=this.waterMaterial.uniforms;L.tLit.value=G.texture,L.uTime.value=g,L.uAspect.value=n,L.uLight.value=w,L.uScale.value=t.scale,L.tUnder.value=A,L.uDevelop.value=A?F:1,L.uWater.value=.5+t.anchor.y+Jt*t.scale,this.quad.material=this.waterMaterial,e.setRenderTarget(a),e.render(this.scene,this.camera)}get drawnWith(){return[this.town,this.look,this.sky,this.names]}dispose(){this.quad.geometry.dispose(),this.names?.dispose(),this.town?.dispose(),this.look?.dispose(),this.sky?.dispose(),this.rawMaterial.dispose(),this.heightMaterial.dispose(),this.litMaterial.dispose(),this.waterMaterial.dispose()}}const na=[[606,585],[604,560],[604,540],[598,515],[590,497],[577,470],[562,447],[552,425],[540,407],[528,385],[512,362],[495,345],[490,325],[489,300],[484,280],[474,262],[458,245],[440,233],[420,228],[400,222],[385,212],[372,200],[360,197]],ia=[{way:[[360,197],[345,190],[325,180],[290,152],[255,142],[225,150],[190,165],[155,175],[120,172],[107,173]],radius:[.0034,6e-4],from:-1},{way:[[372,200],[372,175],[362,150],[340,130],[325,115],[315,95]],radius:[.0027,6e-4],from:-1},{way:[[385,212],[392,185],[400,160],[412,135],[430,112],[445,100]],radius:[.0024,6e-4],from:-1},{way:[[367,202],[352,215],[340,227],[315,222],[290,230],[255,235],[225,230],[212,227]],radius:[.0024,6e-4],from:-1},{way:[[398,165],[420,172],[440,180],[480,195],[515,220],[545,222]],radius:[.0018,5e-4],from:2},{way:[[362,150],[335,150],[305,128],[280,118]],radius:[.0016,5e-4],from:1},{way:[[290,152],[275,128],[262,105]],radius:[.0015,5e-4],from:0},{way:[[225,150],[200,140],[175,128]],radius:[.0014,5e-4],from:0},{way:[[340,227],[322,243],[300,250],[278,248]],radius:[.0014,5e-4],from:3}],la=(r,e)=>({seed:r,flat:.4,levels:[{count:1,length:[e,e],angle:[0,0],from:0,radius:e*.04,tip:.3,segments:7,sides:5,wander:.1,lift:0},{count:7,length:[.46,.72],shorten:.4,angle:[12,28],from:.22,radius:.55,tip:.3,segments:6,sides:4,wander:.2,lift:.05},{count:3,length:[.4,.62],shorten:.3,angle:[14,30],from:.3,radius:.6,tip:.4,segments:4,sides:3,wander:.26,lift:.04},{count:2,length:[.4,.6],shorten:.3,angle:[16,32],from:.35,radius:.62,tip:.5,segments:3,sides:3,wander:.3,lift:.03}],crown:{centre:[0,e*.95,0],radii:[e*.46,e*.85,e*.3],floor:e*.2},leaves:[0,0],leafSize:[.01,.01]}),ra=[[7,401,789,.08],[12,583,609,.086]],ha=`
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
`,ca=`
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
`,ua=`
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
`,da=`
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
`;function*fa(){let r=20;const e=()=>{let f=r+=1831565813;return f=Math.imul(f^f>>>15,f|1),f^=f+Math.imul(f^f>>>7,f|61),((f^f>>>14)>>>0)/4294967296},a=[],h=[],o=[],n=[],t=[],c=9,v=f=>f.map(([d,M])=>new _(xe(d),re(M),0)),w=(f,d,M,U)=>{const l=new Rt(f,!1,"centripetal"),m=l.getLength(),T=Math.max(4,Math.ceil(m/.0035)),y=l.getSpacedPoints(T),i=a.length/3,u=[];for(let R=0;R<=T;R++){const s=R/T,p=l.getTangentAt(s),S=new _(-p.y,p.x,0),z=d[0]+(d[1]-d[0])*Math.pow(s,U),W=M+m*s;u.push(W);for(let j=0;j<c;j++){const Y=j/c*Math.PI*2,q=Math.cos(Y),E=Math.sin(Y),se=S.x*q,ce=S.y*q,ue=E;a.push(y[R].x+se*z,y[R].y+ce*z,.03+ue*z*.6),h.push(se,ce,ue),o.push(W),n.push(z)}if(R<T)for(let j=0;j<c;j++){const Y=i+R*c+j,q=i+R*c+(j+1)%c,E=Y+c,se=q+c;t.push(Y,q,E,q,se,E)}}return{at:y,path:u}},k=(f,d)=>{let M=0,U=1/0;return f.at.forEach((l,m)=>{const T=l.distanceToSquared(d);T<U&&(U=T,M=m)}),f.path[M]},C=f=>f.map((d,M)=>M===0||M===f.length-1?d:d.clone().add(new _(e()-.5,e()-.5,0).multiplyScalar(.009))),g=w(v(na),[.006,.003],0,.8),P=[];for(const f of ia){const d=f.from<0?g:P[f.from],M=new _(xe(f.way[0][0]),re(f.way[0][1]),0);P.push(w(C(v(f.way)),f.radius,k(d,M),.9)),yield}const A=[],F=[],O=[],G=[];let $=0;const x=(f,d,M,U,l,m,T,y,i,u)=>{A.push(f.x,f.y,.034),F.push(d,M,U,l),O.push(m,T,y,i),G.push(u,e()),$=Math.max($,l+i+.09)},L=Math.PI/2,N=(f,d,M,U,l)=>{let m=d+M*(.75+.55*e()),T=Math.atan2(Math.sin(L-m),Math.cos(L-m));m+=T*(.3+.2*e());const y=(.008+.01*e())*l;x(f,d,m,y,U,0,0,0,0,.0012);const i=Math.atan2(Math.sin(L-m),Math.cos(L-m))*.55,u=6+Math.floor(e()*3);for(let s=0;s<u;s++){const p=((s+.5)/u-.5)*2.7+(e()-.5)*.3;x(f,d,m,y,U,1,i+p,(.013+.013*e())*l*(1-.2*Math.abs(p)/1.35),.012+.02*e(),8e-4)}const R=2+Math.floor(e()*3);for(let s=0;s<R;s++){const p=.35+.55*e(),S=(e()<.5?-1:1)*(.5+.5*e());x(f,d,m,y,U,p,i+S,(.009+.009*e())*l,.008+.02*e(),8e-4)}},J=(f,d,M)=>f+Math.atan2(Math.sin(d-f),Math.cos(d-f))*M,Z=(f,d,M,U,l)=>{let m=J(d+M*(.55+.5*e()),L,.22+.2*e());const T=(.018+.024*e())*l,y=[f.clone()];for(let S=1;S<=4;S++)m=J(m,L,.1)+(e()-.5)*.55,y.push(y[S-1].clone().add(new _(Math.cos(m),Math.sin(m),0).multiplyScalar(T/4)));const i=w(y,[8e-4,36e-5],U,1),u=i.at.length-1;let R=e()<.5?-1:1;for(const S of[.22,.42,.6,.8]){const z=Math.max(1,Math.round(S*u)),W=i.at[z].clone().sub(i.at[z-1]);N(i.at[z],Math.atan2(W.y,W.x),R,i.path[z]+.004,.8*l),R=-R}const s=i.at[u].clone().sub(i.at[u-1]),p=Math.atan2(s.y,s.x);for(const S of[-.45,.45,0])N(i.at[u],p,S,i.path[u]+.004,.95*l)};for(const[f,d]of P.entries()){const M=d.at.length-1,U=d.path[M]-d.path[0];let l=e()<.5?-1:1,m=.01+.008*e(),T=0;for(let u=1;u<M;u++){const R=d.path[u]-d.path[0];if(R<m)continue;const s=R/U,p=d.at[u].clone().sub(d.at[u-1]),S=Math.atan2(p.y,p.x);(s>.14||f>3)&&(T%2===0?Z(d.at[u],S,l,d.path[u],.75+.4*s):N(d.at[u],S,l,d.path[u]+.006,.78+.36*s)),T++,l=-l,m=R+.0052+.004*e(),yield}const y=d.at[M].clone().sub(d.at[M-2]),i=Math.atan2(y.y,y.x);for(const u of[-1,1,0])N(d.at[M],i,u*.5,d.path[M]+.004,1.1)}yield;const ee=new at;ee.setAttribute("position",new he(a,3)),ee.setAttribute("normal",new he(h,3)),ee.setAttribute("aPath",new he(o,1)),ee.setAttribute("aThick",new he(n,1)),ee.setIndex(t);const Me=[],ye=[];for(let f=0;f<=3;f++)if(Me.push(-.5,f/3,0,.5,f/3,0),f<3){const d=f*2;ye.push(d,d+1,d+2,d+1,d+3,d+2)}const ae=new Lt;return ae.setAttribute("position",new he(Me,3)),ae.setIndex(ye),ae.setAttribute("aRoot",new ke(new Float32Array(A),3)),ae.setAttribute("aTwig",new ke(new Float32Array(F),4)),ae.setAttribute("aSelf",new ke(new Float32Array(O),4)),ae.setAttribute("aLook",new ke(new Float32Array(G),2)),ae.instanceCount=G.length/2,{wood:ee,blades:ae,reach:$}}const De=.052/1.72,Ze=[X.frame[0],X.frame[0]+.13*X.frame[2]],Te=[xe(262),xe(345)],pa=.42,Ie=rt.courseLength((Te[1]-Te[0])/De);class ma{scene=new ot;camera=new st(-1,1,1,-1,.1,6);pine;saplings=[];twigMaterial=new ge({vertexShader:ua,fragmentShader:da,side:At,depthWrite:!1,uniforms:{uGrown:{value:0},uTime:{value:0},uPixel:{value:.001}},...qt});twigs;figure=null;restSince=-1;async grow(){const e=await Ft(fa());this.pine=this.wood(e.wood,e.reach,[.035,.022,.022],[.95,.58,.17],[.46,.35,.26],400,.05),this.twigs=new Ge(e.blades,this.twigMaterial),this.twigs.frustumCulled=!1,this.twigs.renderOrder=2,this.scene.add(this.twigs);for(const[a,h,o,n]of ra){await qe();const t=_t(la(a,n)),c=this.wood(t.wood,t.reach,[.16,.055,.03],[.72,.3,.12],[.5,.22,.11],0,.02);c.wood.position.set(xe(h),re(o)-.002,.05),this.saplings.push(c)}this.camera.position.set(0,0,3),this.camera.lookAt(0,0,0)}wood(e,a,h,o,n,t,c){const v=new ge({vertexShader:ha,fragmentShader:ca,blending:be,uniforms:{uGrown:{value:0},uTip:{value:c},uPixel:{value:.001},uThin:{value:t>0?.62:.42},uJoints:{value:t},uShade:{value:new Se().fromArray(h)},uLit:{value:new Se().fromArray(o)},uPale:{value:new Se().fromArray(n)}}}),w=new Ge(e,v);return w.frustumCulled=!1,this.scene.add(w),{wood:w,material:v,reach:a}}get pineReach(){return this.pine.reach}async compile(e){await this.grow();const a=await rt.load();a.root.scale.setScalar(.052/1.72),a.root.rotation.y=Math.PI/2,a.root.visible=!1,a.uniforms.uMist.value.set(Ze[0],Ze[1]),a.uniforms.uColour.value.setRGB(.022,.034,.075),this.figure=a,this.scene.add(a.root),await it(e,this.scene,this.camera)}sheet(e,a){return Ce("edged",e,a,{edges:!0,depth:!0})}draw(e,a,h,o,n,t,c,v,w){const k=this.sheet(a,h),C=.5*o,g=this.camera;g.left=(-C-n.anchor.x)/(n.scale*n.squash),g.right=(C-n.anchor.x)/(n.scale*n.squash),g.bottom=(-.5-n.anchor.y)/n.scale,g.top=(.5-n.anchor.y)/n.scale,g.updateProjectionMatrix(),g.updateMatrixWorld(!0),this.pine.material.uniforms.uGrown.value=t;for(const x of[this.pine,...this.saplings])x.material.uniforms.uPixel.value=(g.top-g.bottom)/h;const P=this.twigMaterial.uniforms;P.uGrown.value=t,P.uTime.value=w,P.uPixel.value=(g.top-g.bottom)/h,this.saplings.forEach((x,L)=>{x.material.uniforms.uGrown.value=Math.max(0,Math.min(1,c*1.3-L*.3))*x.reach*1.05});const A=this.figure;if(A&&(A.root.visible=v>=0,v>=0)){v<Ie?this.restSince=-1:this.restSince<0&&(this.restSince=w);const x=A.course((Te[1]-Te[0])/De,v,v<Ie?0:w-this.restSince,pa);A.root.position.set(Te[0]+x*De,Qt,.2),A.uniforms.uTime.value=w,A.uniforms.uWind.value=.25+.2*Math.sin(w*.8)}const F=e.getRenderTarget(),O=e.getClearColor(new Se),G=e.getClearAlpha(),$=e.autoClear;return e.autoClear=!0,e.setClearColor(0,0),e.setRenderTarget(k),e.clear(),e.render(this.scene,g),e.setRenderTarget(F),e.setClearColor(O,G),e.autoClear=$,k.texture}dispose(){for(const e of[this.pine,...this.saplings])e.wood.geometry.dispose(),e.material.dispose();this.twigs.geometry.dispose(),this.twigMaterial.dispose(),this.figure?.dispose()}}const We=[.30213,.35935,.10589,.43001,.23607],wa=r=>(r.generateMipmaps=!0,r.minFilter=Pe,r.needsUpdate=!0,r),va=X.beats[1],ga=X.total-X.beats[1],et=4.6,tt=1.6,we=(r,e)=>new $t(r[0],e),xa=ht([[0,0],[.08,.03],[.33,.52],[.75,.86],[1,1]]);class Ma{id="relief";noise=wa(Et());wall=new sa(this.noise);flora=new ma;fit={anchor:new ve,scale:1,squash:1};cliff=we(oe.cliff,Xt.length);low=we(oe.low,va);high=we(oe.high,ga);pine=we(oe.pine,et);small=we(oe.small,tt);names=we(oe.low,Le*(Fe.length-1)+Qe);walked=new Gt(oe.walk,Ie);async load(e){const a=this.wall.compile(e),h=this.flora.compile(e),o=await $e(Ut.file);o.format=Ct,o.colorSpace=_e,o.anisotropy=4,o.wrapS=o.wrapT=Ne,o.generateMipmaps=!0,o.minFilter=Pe,o.magFilter=lt,await Pt(e,o),this.wall.words=o,await a,await h}fitTo(e,a){const h=this.fit,o=Ue(1.25,1.7,e),n=1-Ue(.62,.95,e);h.squash=1-.14*n,h.scale=Math.min(1,e*(.96+.2*n)/(.8*h.squash)),h.scale*=.965+.045*a;const t=.13*h.scale*h.squash+o*.19,c=.5*e-.2*h.scale*h.squash;h.anchor.set(t+(c-t)*n,(-.075+.025*o)*h.scale+.05*n)}sheets(e,a){this.flora.sheet(e,a),this.wall.sheets(e,a)}render(e,a){const{gl:h,p:o,dt:n}=e;this.fitTo(e.aspect,Math.min(1,Math.max(0,(Ae(o)-Ae(oe.cliff[0]))/(Ae(oe.end)-Ae(oe.cliff[0])))));const t=e.reduced,c=t?0:e.time,v=this.cliff.step(o,n,t),w=this.low.step(o,n,t),k=this.high.step(o,n,t),C=this.pine.step(o,n,t),g=this.small.step(o,n,t),P=this.walked.step(o,n,t),A=this.flora.draw(h,e.width,e.height,e.aspect,this.fit,xa(C/et)*this.flora.pineReach,g/tt,o>=oe.walk||P>0?P:-1,c);this.write(e.aspect,e.inside?0:this.names.step(o,n,t)*(e.words??1),t?1:1-Math.exp(-n*7)),this.wall.draw(h,a,e.width,e.height,e.aspect,this.fit,v,w+k,1,1,1,c,A)}write(e,a,h){const o=this.fit,n=o.scale*o.squash,t=1-Ue(.95,1.35,e),c=A=>((A-.5)*e-o.anchor.x)/n,v=c(.066),w=c(.066+.5*t+.46*(1-t))-v,k=Math.min(1.16,w/Math.max(...We));this.wall.grow=k;const C=.3-.043*t/o.scale,g=Wt*k*(1+.45*t),P=a>=Le*(Fe.length-1)+Qe*.8;Fe.forEach((A,F)=>{const O=C-F*g,G=this.wall.rows.row[F],$=P&&Re.open===F?1:0;G.set(v,O,a>0?a-F*Le:-1,G.w+($-G.w)*h),this.wall.rows.end[F]=v+We[F]*k+.07;const x=Re.at[F];x.left=.066,x.right=.5+((v+We[F]*k)*n+o.anchor.x)/e,x.foot=.5-(O*o.scale+o.anchor.y),x.top=x.foot-zt*k*o.scale,x.out=Math.min(1,Math.max(0,(a-F*Le-.5)/.8))}),Re.under=Re.at[Fe.length-1].foot}look(){return{...Dt,light:!0}}forget(){this.wall.forget()}pictures(){return Ot(...this.wall.drawnWith,this.noise)}dispose(){this.wall.dispose(),this.flora.dispose(),this.noise.dispose()}}export{Ma as ReliefAct};
