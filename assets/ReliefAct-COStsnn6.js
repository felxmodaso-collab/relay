import{b as N,X as at,a1 as he,Q as xt,i as ot,j as st,M as De,k as yt,a2 as bt,V as ve,e as ge,h as Me,a3 as nt,Z as Ke,a4 as Tt,K as it,a5 as rt,t as Ge,m as lt,s as ht,W as ze,N as Ye,H as Se,L as xe,c as Je,D as Mt,R as St,F as kt,a6 as At,q as Ft,l as Fe,a as Lt,I as Le,a7 as Rt,o as Et,a8 as Te,a9 as oe,aa as Ct,v as Re,ab as Ee,ac as Ce,ad as Pt,y as Ue,ae as zt,af as Qe}from"./index-DpK6pIKs.js";import{L as Gt,B as Ot}from"./beat-DDw9-fxd.js";import{E as Wt,F as ct,R as Ut}from"./look-BLFOyRTW.js";function ut(h){const e=h.length,a=h.map(t=>t[0]),c=h.map(t=>t[1]),l=[],s=new Array(e).fill(0);for(let t=0;t<e-1;t++)l.push((c[t+1]-c[t])/(a[t+1]-a[t]));s[0]=l[0],s[e-1]=l[e-2];for(let t=1;t<e-1;t++)s[t]=l[t-1]*l[t]<=0?0:(l[t-1]+l[t])/2;for(let t=0;t<e-1;t++){if(l[t]===0){s[t]=s[t+1]=0;continue}const f=s[t]/l[t],g=s[t+1]/l[t],m=f*f+g*g;if(m>9){const S=3/Math.sqrt(m);s[t]=S*f*l[t],s[t+1]=S*g*l[t]}}return t=>{if(t<=a[0])return c[0];if(t>=a[e-1])return c[e-1];let f=0;for(;t>a[f+1];)f++;const g=a[f+1]-a[f],m=(t-a[f])/g,S=m*m,v=S*m;return(2*v-3*S+1)*c[f]+(v-2*S+m)*g*s[f]+(-2*v+3*S)*c[f+1]+(v-S)*g*s[f+1]}}const Dt=137.50776*Math.PI/180;function $t(h){let e=h.seed;const a=()=>{let r=e+=1831565813;return r=Math.imul(r^r>>>15,r|1),r^=r+Math.imul(r^r>>>7,r|61),((r^r>>>14)>>>0)/4294967296},c=r=>r[0]+(r[1]-r[0])*a(),l=[],s=[],t=[],f=[],g=[],m=[],S=[],v=[],E=[],A=[],z=[],{centre:F,radii:G,floor:C}=h.crown,k=r=>{const w=(r.x-F[0])/G[0],b=(r.y-F[1])/G[1],x=(r.z-F[2])/G[2];return w*w+b*b+x*x<=1&&r.y>=C},O=new N(0,1,0),I=new xt;let Y=0,J=0;const Z=[],ee=h.levels.length-1,Ae=r=>{const w=h.spine.map(o=>new N(o[0],o[1],o[2])),b=[],x=o=>w[Math.max(0,Math.min(w.length-1,o))];for(let o=0;o<w.length-1;o++)for(let d=0;d<24;d++){const M=d/24,P=x(o-1),U=x(o),_=x(o+1),K=x(o+2),D=M*M,R=D*M;b.push(new N().addScaledVector(P,-.5*R+D-.5*M).addScaledVector(U,1.5*R-2.5*D+1).addScaledVector(_,-1.5*R+2*D+.5*M).addScaledVector(K,.5*R-.5*D))}b.push(w[w.length-1].clone());const i=[0];for(let o=1;o<b.length;o++)i.push(i[o-1]+b[o].distanceTo(b[o-1]));const u=i[i.length-1],L=[];for(let o=0,d=0;o<=r;o++){const M=u*o/r;for(;d<i.length-2&&i[d+1]<M;)d++;L.push(b[d].clone().lerp(b[d+1],(M-i[d])/Math.max(1e-9,i[d+1]-i[d])))}return{points:L,total:u}},be=(r,w,b,x,i,u,L)=>{const o=h.levels[r],d=[w.clone()],M=[b.clone()],P=r===0&&h.spine?Ae(o.segments):null;P&&(x=P.total,d[0].copy(P.points[0]),b.copy(P.points[1]).sub(P.points[0]).normalize(),M[0].copy(b));const U=b.clone().normalize(),_=new N().crossVectors(U,Math.abs(U.y)<.9?O:new N(1,0,0)).normalize(),K=[_.clone()],D=x/o.segments;let R=0,se=!1;for(let y=0;y<o.segments;y++){const B=U.clone();P?U.copy(P.points[y+1]).sub(d[y]).normalize():(U.x+=(a()-.5)*o.wander,U.y+=(a()-.5)*o.wander+o.lift,U.z+=(a()-.5)*o.wander,U.normalize());const V=P?P.points[y+1].clone():d[y].clone().addScaledVector(U,D);if(r>0){if(k(V))se=!0;else if(se||r>1)break}I.setFromUnitVectors(B,U),_.applyQuaternion(I).normalize(),d.push(V),M.push(U.clone()),K.push(_.clone()),R++}if(R===0)return;const ce=R*D,ue=l.length/3;for(let y=0;y<=R;y++){const B=y/o.segments,V=R<o.segments&&y===R?Math.min(1,i*o.tip*.5/(i*(1-(1-o.tip)*B))):1,$=i*(1-(1-o.tip)*B)*V*(P?1:r===0&&y===0?1.55:r===0&&y===1?1.12:1),q=K[y],Q=new N().crossVectors(M[y],q).normalize();for(let te=0;te<o.sides;te++){const ie=te/o.sides*Math.PI*2,re=Math.cos(ie),We=Math.sin(ie),Ve=q.x*re+Q.x*We,je=q.y*re+Q.y*We,He=q.z*re+Q.z*We;l.push(d[y].x+Ve*$,d[y].y+je*$,d[y].z+He*$),s.push(Ve,je,He),t.push(u+y*D),f.push($)}Y=Math.max(Y,d[y].y)}J=Math.max(J,u+ce),r===ee-1&&Z.push({at:d[R].clone(),path:u+ce});for(let y=0;y<R;y++)for(let B=0;B<o.sides;B++){const V=ue+y*o.sides+B,$=ue+y*o.sides+(B+1)%o.sides,q=V+o.sides,Q=$+o.sides;g.push(V,q,$,$,q,Q)}const _e=(y,B,V)=>{const $=Math.min(y*o.segments,R-1e-4),q=Math.floor($),Q=$-q;return B.copy(d[q]).lerp(d[q+1],Q),V.copy(M[q]).lerp(M[q+1],Q).normalize(),{i:q,metres:$*D,radius:i*(1-(1-o.tip)*$/o.segments)}},fe=new N,we=new N,Be=r===ee?h.leaves[0]:r===ee-1?h.leaves[1]:0,Oe=L??d[Math.floor(R/2)];for(let y=0;y<Be;y++){const B=(y+a())/Be*R/o.segments,V=_e(B,fe,we),$=a()*Math.PI*2,q=K[V.i],Q=new N().crossVectors(we,q).normalize(),te=new N().addScaledVector(q,Math.cos($)).addScaledVector(Q,Math.sin($)).addScaledVector(we,.35+a()*.5).normalize(),ie=c(h.leafSize),re=ie*.6+(h.leafSpread?h.leafSpread*a():0);m.push(fe.x+te.x*re,fe.y+te.y*re,fe.z+te.z*re),S.push(te.x,te.y,te.z),v.push(Oe.x,Oe.y,Oe.z),E.push(u+V.metres),A.push(ie),z.push(a())}if(r===ee)return;const ne=h.levels[r+1],gt=a()*Math.PI*2;for(let y=0;y<ne.count;y++){const B=ne.from+(1-ne.from)*(y+.15+a()*.7)/ne.count;if(B*o.segments>R)continue;const V=_e(B,fe,we),$=c(ne.angle)*Math.PI/180,q=gt+y*Dt+(a()-.5)*.5,Q=K[V.i],te=new N().crossVectors(we,Q).normalize(),ie=we.clone().multiplyScalar(Math.cos($)).addScaledVector(Q,Math.sin($)*Math.cos(q)).addScaledVector(te,Math.sin($)*Math.sin(q)).normalize();h.flat!==void 0&&(ie.z*=h.flat,ie.normalize());const re=x*c(ne.length)*(1-(ne.shorten??0)*(B-ne.from)/Math.max(.001,1-ne.from));be(r+1,fe.clone(),ie,re,V.radius*ne.radius,u+V.metres,r+1>=ee-1?fe.clone().addScaledVector(ie,re*.55):null)}},ae=h.levels[0];be(0,new N(0,0,0),new N(0,1,0),c(ae.length),ae.radius,0,null);const n=z.length,p=[],T=h.mass;if(T&&Z.length){const r=[Z.reduce((i,u)=>u.at.y>i.at.y?u:i)],w=Z.map(i=>i.at.distanceTo(r[0].at));for(;r.length<Math.min(T.lobes,Z.length);){let i=0;for(let u=1;u<Z.length;u++)w[u]>w[i]&&(i=u);r.push(Z[i]);for(let u=0;u<Z.length;u++)w[u]=Math.min(w[u],Z[u].at.distanceTo(Z[i].at))}for(const i of r){let u=1/0;for(const L of r)L!==i&&(u=Math.min(u,L.at.distanceTo(i.at)));p.push({centre:[i.at.x,i.at.y,i.at.z],radius:Math.min(T.radius[1],Math.max(T.radius[0],u*.78)),path:i.path})}const b=p.reduce((i,u)=>i+u.radius*u.radius,0),x=new N;for(const i of p){const u=Math.round(T.leaves*i.radius*i.radius/b);for(let L=0;L<u;L++){const o=1-2*a(),d=a()*Math.PI*2,M=Math.sqrt(1-o*o);x.set(M*Math.cos(d),o,M*Math.sin(d));const P=i.radius*(.74+.26*Math.sqrt(a())+.24*Math.pow(a(),3)),U=i.centre[0]+x.x*P,_=i.centre[1]+x.y*P*.86,K=i.centre[2]+x.z*P;let D=!1;for(const R of p)if(R!==i){const se=U-R.centre[0],ce=(_-R.centre[1])/.86,ue=K-R.centre[2];if(se*se+ce*ce+ue*ue<R.radius*R.radius*.36){D=!0;break}}D||(m.push(U,_,K),S.push(x.x,x.y,x.z),v.push(i.centre[0],i.centre[1],i.centre[2]),E.push(i.path+P),A.push(c(T.leafSize)),z.push(a()))}}}const W=new at;return W.setAttribute("position",new he(l,3)),W.setAttribute("normal",new he(s,3)),W.setAttribute("aPath",new he(t,1)),W.setAttribute("aThick",new he(f,1)),W.setIndex(g),W.computeBoundingSphere(),{wood:W,leafAt:new Float32Array(m),leafFacing:new Float32Array(S),leafTuft:new Float32Array(v),leafPath:new Float32Array(E),leafSize:new Float32Array(A),leafSeed:new Float32Array(z),leafCount:z.length,massFrom:n,lobes:p,height:Y,reach:J}}const X={frame:[-.225,-.345,.36,.39],dmax:.14,total:6.6,beats:[0,3.2],a:"/relay/textures/stage/relief-a.png",b:"/relay/textures/stage/relief-b.png",look:"/relay/textures/stage/relief-look.webp",sky:"/relay/textures/stage/relief-sky.webp"},ye=h=>(h-593)/977+.1,le=h=>(862-h)/977-.3,H=h=>h.toFixed(5),pe=[{crest:[[690,905],[690,600],[689,300],[688,120]],out:.004,left:.03,right:.06},{crest:[[642,905],[644,700],[648,500],[650,330]],out:.006,left:.024,right:.04},{crest:[[618,905],[620,760],[624,640],[628,540],[629,300],[629,62]],out:.011,left:.022,right:.01},{crest:[[593,905],[594,830],[596,760],[598,690],[603,640],[608,590],[612,540],[612,400],[612,250],[612,150]],out:.012,left:.012,right:.01},{crest:[[612,575],[611,510],[590,460],[552,392],[535,350],[523,310],[521,250],[520,150],[520,48]],out:.014,left:.034,right:.01},{crest:[[476,272],[470,240],[467,200],[466,150],[465,95]],out:.009,left:.012,right:.008}],qt=[[606,585],[604,540],[598,515],[590,497],[577,470],[562,447],[552,425],[540,407],[528,385],[512,362],[495,345],[490,325],[489,300],[484,280],[474,262],[470,240],[467,200],[466,150],[465,95]],de=28,Ie=le(905),It=le(46),ft=(It-Ie)/(de-1),dt=h=>ut(h.map(([e,a])=>[le(a),ye(e)]).sort((e,a)=>e[0]-a[0])),Nt=pe.map(h=>dt(h.crest)),_t=dt(qt),j=pe.length,Bt=[...Nt,_t].flatMap(h=>Array.from({length:de},(e,a)=>h(Ie+a*ft))),Vt=pe.map(h=>le(Math.max(...h.crest.map(e=>e[1])))),jt=pe.map(h=>le(Math.min(...h.crest.map(e=>e[1])))),Xe=le(585),Ht=-.3,Kt=le(829),pt=.22,wt=.7,Yt={length:(j-1)*pt+wt+.1},mt=`
 const int RIDGES=${j};
 const float EDGE[${(j+1)*de}]=float[${(j+1)*de}](${Bt.map(H).join(",")});
 const float FOOT[${j}]=float[${j}](${Vt.map(H).join(",")});
 const float TOP[${j}]=float[${j}](${jt.map(H).join(",")});
 const float REACH_L[${j}]=float[${j}](${pe.map(h=>H(h.left)).join(",")});
 const float REACH_R[${j}]=float[${j}](${pe.map(h=>H(h.right)).join(",")});
 const float OUT[${j}]=float[${j}](${pe.map(h=>H(h.out)).join(",")});
 float knot(int i,int k){return EDGE[i*${de}+clamp(k,0,${de-1})];}
 float edgeAt(int i,float y){
  float g=clamp((y-(${H(Ie)}))/${H(ft)},0.0,${H(de-1.0001)});int k=int(g);float t=g-float(k);
  float a=knot(i,k-1),b=knot(i,k),c=knot(i,k+1),d=knot(i,k+2);
  return .5*((2.0*b)+(-a+c)*t+(2.0*a-5.0*b+4.0*c-d)*t*t+(-a+3.0*b-3.0*c+d)*t*t*t);
 }
 // the leftmost lifted edge at this height: the lamp is behind it
 float firstEdge(float y){return mix(edgeAt(3,y)-.004,edgeAt(${j},y),smoothstep(${H(Xe-.012)},${H(Xe+.03)},y));}
 uniform float uCliff;
 // seconds since a ridge began to be pressed: all of it at once, from its foot to its point
 float since(int i){return uCliff-float(i)*${H(pt)};}
 // pressed out as the town is: the sheet gives slowly at first, then comes, goes a little too far and settles back
 float lifted(int i){float u=clamp(since(i)/${H(wt)},0.0,1.0);return 1.05*smoothstep(0.0,.72,u)-.05*smoothstep(.72,1.0,u);}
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
   if(i==4)shape*=smoothstep(0.0,.0034,p.x-edgeAt(${j},p.y));
   h=max(h,OUT[i]*pow(taper,.8)*smoothstep(-.03,.03,p.y-FOOT[i])*lifted(i)*shape);
  }
  return h;
 }
`,Ne=`
 uniform float uAspect,uScale,uSquash;uniform vec2 uAnchor;
 vec2 placeOf(vec2 uv){vec2 f=(uv-.5)*vec2(uAspect,1.0)-uAnchor;return vec2(f.x/(uScale*uSquash),f.y/uScale);}
`,vt=`
 uniform sampler2D tTown;uniform float uClock;uniform vec2 uTownSize;
 const vec4 FRAME=vec4(${X.frame.map(H).join(",")});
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
 vec2 since(vec4 d){return uClock-d.ba*${H(X.total)};}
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
  return max(a,b)*${H(X.dmax*.28)}*within;
 }
`,Pe="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}",Jt=`
 varying vec2 vUv;
 ${Ne}
 ${mt}
 ${vt}
 ${nt}
 void main(){
  vec2 p=placeOf(vUv);
  float t=townAt(p);vec2 w=namesAt(p);
  float h=max(max(cliffAt(p),t),w.x-w.y),whole=floor(h*512.0)/512.0;
  gl_FragColor=vec4(whole,h-whole,smoothstep(0.0,.006,t),1.0);
 }
`,Qt=`
 uniform sampler2D tRaw;uniform vec2 uTexel;
 ${Ne}
 void main(){
  ivec2 at=ivec2(gl_FragCoord.xy),last=textureSize(tRaw,0)-1;
  vec4 c=texelFetch(tRaw,at,0),r=texelFetch(tRaw,min(at+ivec2(1,0),last),0),u=texelFetch(tRaw,min(at+ivec2(0,1),last),0);
  vec2 far=placeOf(uTexel)-placeOf(vec2(0.0));
  gl_FragColor=vec4(c.r+c.g,((r.r-c.r)+(r.g-c.g))/far.x,((u.r-c.r)+(u.g-c.g))/far.y,c.b);
 }
`,Xt=`
 varying vec2 vUv;
 uniform sampler2D tHeight,tFlora,tNoise,tLook,tSky;
 uniform float uLight,uSweep,uWarm,uTime,uTall;uniform vec2 uTexel;
 ${Ne}
 ${mt}
 ${vt}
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
`,Zt=`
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
`;async function ea(h,e){const a=async E=>{const A=await createImageBitmap(await(await fetch(E)).blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),z=64,{width:F,height:G}=A,C=document.createElement("canvas");C.width=F,C.height=z;const k=C.getContext("2d",{willReadFrequently:!0,colorSpace:"srgb"}),O=new Uint8ClampedArray(F*G*4);for(let I=0;I<G;I+=z){await Je();const Y=Math.min(z,G-I);k.clearRect(0,0,F,z),k.drawImage(A,0,-I),O.set(k.getImageData(0,0,F,Y).data,I*F*4)}return A.close(),{width:F,height:G,data:O}},[c,l]=await Promise.all([a(X.a),a(X.b)]),s=e?1:2,t=c.width/s,f=c.height/s,g=h.extensions.has("OES_texture_float_linear"),m=g?new Float32Array(t*f*4):new Uint16Array(t*f*4),S=g?E=>E:E=>At.toHalfFloat(E);for(let E=0;E<f;E++){E&7||await Je();for(let A=0;A<t;A++){let z=0,F=0,G=0,C=0;for(let I=0;I<s;I++)for(let Y=0;Y<s;Y++){const J=((c.height-1-(E*s+I))*c.width+A*s+Y)*4;z+=c.data[J]*256+c.data[J+1],F+=l.data[J]*256+l.data[J+1],G+=c.data[J+2],C+=l.data[J+2]}const k=(E*t+A)*4,O=s*s;m[k]=S(z/O/65535),m[k+1]=S(F/O/65535),m[k+2]=S(G/O/255),m[k+3]=S(C/O/255)}}const v=new Mt(m,t,f,St,g?kt:Se);return v.wrapS=v.wrapT=rt,v.magFilter=xe,v.minFilter=Ge,v.generateMipmaps=!0,v.colorSpace=it,v.needsUpdate=!0,v}class ta{scene=new ot;camera=new st(-1,1,1,-1,0,1);quad=new De(new yt(2,2));rows=bt();names=null;place={uAspect:{value:1.6},uScale:{value:1},uSquash:{value:1},uAnchor:{value:new ve},uClock:{value:0},uCliff:{value:0},tTown:{value:null},uTownSize:{value:new ve(1,1)},tWords:{value:null},uRow:{value:this.rows.row},uEnd:{value:this.rows.end},uGrow:{value:1}};rawMaterial=new ge({vertexShader:Pe,fragmentShader:Jt,depthTest:!1,depthWrite:!1,blending:Me,uniforms:{...this.place}});heightMaterial=new ge({vertexShader:Pe,fragmentShader:Qt,depthTest:!1,depthWrite:!1,blending:Me,uniforms:{...this.place,tRaw:{value:null},uTexel:{value:new ve}}});litMaterial;waterMaterial;height=null;raw=null;lit=null;town=null;look=null;sky=null;constructor(e){this.litMaterial=new ge({vertexShader:Pe,fragmentShader:Xt,depthTest:!1,depthWrite:!1,blending:Me,uniforms:{...this.place,tHeight:{value:null},tFlora:{value:null},tNoise:{value:e},tLook:{value:null},tSky:{value:null},uLight:{value:1},uSweep:{value:1},uWarm:{value:1},uTime:{value:0},uTall:{value:900},uTexel:{value:new ve}}}),this.waterMaterial=new ge({vertexShader:Pe,fragmentShader:Zt,depthTest:!1,depthWrite:!1,blending:Me,uniforms:{tLit:{value:null},tNoise:{value:e},uWater:{value:.2},uTime:{value:0},uAspect:{value:1.6},uLight:{value:1},uScale:{value:1},tUnder:{value:null},uDevelop:{value:1}}}),this.quad.frustumCulled=!1,this.scene.add(this.quad)}set words(e){this.names?.dispose(),this.names=e,this.place.tWords.value=e}set grow(e){this.place.uGrow.value=e}async compile(e){const a=e.getDrawingBufferSize(new ve),[c,l,s]=await Promise.all([ea(e,a.y>1700),Ke(X.look,!0),Ke(X.sky)]);l.colorSpace=Tt,s.colorSpace=it;for(const t of[l,s])t.wrapS=t.wrapT=rt,t.minFilter=Ge,t.generateMipmaps=!0,t.anisotropy=4,t.needsUpdate=!0;this.town=c,this.look=l,this.sky=s,this.place.tTown.value=c,this.place.uTownSize.value.set(c.image.width,c.image.height),this.litMaterial.uniforms.tLook.value=l,this.litMaterial.uniforms.tSky.value=s;for(const t of[this.rawMaterial,this.heightMaterial,this.litMaterial,this.waterMaterial])this.quad.material=t,await lt(e,this.scene,this.camera)}pressed="";forget(){this.pressed=""}targets(e,a){this.height&&this.height.width===e&&this.height.height===a||(ht(this.raw,this.height,this.lit),this.pressed="",this.raw=new ze(e,a,{type:Se,minFilter:Ye,magFilter:Ye,depthBuffer:!1,stencilBuffer:!1}),this.height=new ze(e,a,{type:Se,minFilter:Ge,magFilter:xe,generateMipmaps:!0,depthBuffer:!1,stencilBuffer:!1}),this.lit=new ze(e,a,{type:Se,minFilter:xe,magFilter:xe,depthBuffer:!1,stencilBuffer:!1}))}draw(e,a,c,l,s,t,f,g,m,S,v,E,A,z=null,F=1){this.targets(c,l),this.place.uAspect.value=s,this.place.uScale.value=t.scale,this.place.uSquash.value=t.squash,this.place.uAnchor.value.copy(t.anchor),this.place.uCliff.value=f,this.place.uClock.value=g,this.heightMaterial.uniforms.uTexel.value.set(1/c,1/l);const G=[c,l,s,t.scale,t.squash,t.anchor.x,t.anchor.y,f,g,this.place.uGrow.value,this.names?.uuid].join();G!==this.pressed&&(this.pressed=G,this.quad.material=this.rawMaterial,e.setRenderTarget(this.raw),e.render(this.scene,this.camera),this.quad.material=this.heightMaterial,this.heightMaterial.uniforms.tRaw.value=this.raw.texture,e.setRenderTarget(this.height),e.render(this.scene,this.camera));const C=this.litMaterial.uniforms;C.tHeight.value=this.height.texture,C.tFlora.value=A,C.uLight.value=m,C.uSweep.value=S,C.uWarm.value=v,C.uTime.value=E,C.uTall.value=l,C.uTexel.value.set(1/c,1/l),this.quad.material=this.litMaterial,e.setRenderTarget(this.lit),e.render(this.scene,this.camera);const k=this.waterMaterial.uniforms;k.tLit.value=this.lit.texture,k.uTime.value=E,k.uAspect.value=s,k.uLight.value=m,k.uScale.value=t.scale,k.tUnder.value=z,k.uDevelop.value=z?F:1,k.uWater.value=.5+t.anchor.y+Ht*t.scale,this.quad.material=this.waterMaterial,e.setRenderTarget(a),e.render(this.scene,this.camera)}dispose(){this.raw?.dispose(),this.height?.dispose(),this.lit?.dispose(),this.quad.geometry.dispose(),this.names?.dispose(),this.town?.dispose(),this.look?.dispose(),this.sky?.dispose(),this.rawMaterial.dispose(),this.heightMaterial.dispose(),this.litMaterial.dispose(),this.waterMaterial.dispose()}}const aa=[[606,585],[604,560],[604,540],[598,515],[590,497],[577,470],[562,447],[552,425],[540,407],[528,385],[512,362],[495,345],[490,325],[489,300],[484,280],[474,262],[458,245],[440,233],[420,228],[400,222],[385,212],[372,200],[360,197]],oa=[{way:[[360,197],[345,190],[325,180],[290,152],[255,142],[225,150],[190,165],[155,175],[120,172],[107,173]],radius:[.0034,6e-4],from:-1},{way:[[372,200],[372,175],[362,150],[340,130],[325,115],[315,95]],radius:[.0027,6e-4],from:-1},{way:[[385,212],[392,185],[400,160],[412,135],[430,112],[445,100]],radius:[.0024,6e-4],from:-1},{way:[[367,202],[352,215],[340,227],[315,222],[290,230],[255,235],[225,230],[212,227]],radius:[.0024,6e-4],from:-1},{way:[[398,165],[420,172],[440,180],[480,195],[515,220],[545,222]],radius:[.0018,5e-4],from:2},{way:[[362,150],[335,150],[305,128],[280,118]],radius:[.0016,5e-4],from:1},{way:[[290,152],[275,128],[262,105]],radius:[.0015,5e-4],from:0},{way:[[225,150],[200,140],[175,128]],radius:[.0014,5e-4],from:0},{way:[[340,227],[322,243],[300,250],[278,248]],radius:[.0014,5e-4],from:3}],sa=(h,e)=>({seed:h,flat:.4,levels:[{count:1,length:[e,e],angle:[0,0],from:0,radius:e*.04,tip:.3,segments:7,sides:5,wander:.1,lift:0},{count:7,length:[.46,.72],shorten:.4,angle:[12,28],from:.22,radius:.55,tip:.3,segments:6,sides:4,wander:.2,lift:.05},{count:3,length:[.4,.62],shorten:.3,angle:[14,30],from:.3,radius:.6,tip:.4,segments:4,sides:3,wander:.26,lift:.04},{count:2,length:[.4,.6],shorten:.3,angle:[16,32],from:.35,radius:.62,tip:.5,segments:3,sides:3,wander:.3,lift:.03}],crown:{centre:[0,e*.95,0],radii:[e*.46,e*.85,e*.3],floor:e*.2},leaves:[0,0],leafSize:[.01,.01]}),na=[[7,401,789,.08],[12,583,609,.086]],ia=`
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
`,ra=`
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
`,la=`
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
`,ha=`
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
`;function ca(){let h=20;const e=()=>{let n=h+=1831565813;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296},a=[],c=[],l=[],s=[],t=[],f=9,g=n=>n.map(([p,T])=>new N(ye(p),le(T),0)),m=(n,p,T,W)=>{const r=new Rt(n,!1,"centripetal"),w=r.getLength(),b=Math.max(4,Math.ceil(w/.0035)),x=r.getSpacedPoints(b),i=a.length/3,u=[];for(let L=0;L<=b;L++){const o=L/b,d=r.getTangentAt(o),M=new N(-d.y,d.x,0),P=p[0]+(p[1]-p[0])*Math.pow(o,W),U=T+w*o;u.push(U);for(let _=0;_<f;_++){const K=_/f*Math.PI*2,D=Math.cos(K),R=Math.sin(K),se=M.x*D,ce=M.y*D,ue=R;a.push(x[L].x+se*P,x[L].y+ce*P,.03+ue*P*.6),c.push(se,ce,ue),l.push(U),s.push(P)}if(L<b)for(let _=0;_<f;_++){const K=i+L*f+_,D=i+L*f+(_+1)%f,R=K+f,se=D+f;t.push(K,D,R,D,se,R)}}return{at:x,path:u}},S=(n,p)=>{let T=0,W=1/0;return n.at.forEach((r,w)=>{const b=r.distanceToSquared(p);b<W&&(W=b,T=w)}),n.path[T]},v=n=>n.map((p,T)=>T===0||T===n.length-1?p:p.clone().add(new N(e()-.5,e()-.5,0).multiplyScalar(.009))),E=m(g(aa),[.006,.003],0,.8),A=[];for(const n of oa){const p=n.from<0?E:A[n.from],T=new N(ye(n.way[0][0]),le(n.way[0][1]),0);A.push(m(v(g(n.way)),n.radius,S(p,T),.9))}const z=[],F=[],G=[],C=[];let k=0;const O=(n,p,T,W,r,w,b,x,i,u)=>{z.push(n.x,n.y,.034),F.push(p,T,W,r),G.push(w,b,x,i),C.push(u,e()),k=Math.max(k,r+i+.09)},I=Math.PI/2,Y=(n,p,T,W,r)=>{let w=p+T*(.75+.55*e()),b=Math.atan2(Math.sin(I-w),Math.cos(I-w));w+=b*(.3+.2*e());const x=(.008+.01*e())*r;O(n,p,w,x,W,0,0,0,0,.0012);const i=Math.atan2(Math.sin(I-w),Math.cos(I-w))*.55,u=6+Math.floor(e()*3);for(let o=0;o<u;o++){const d=((o+.5)/u-.5)*2.7+(e()-.5)*.3;O(n,p,w,x,W,1,i+d,(.013+.013*e())*r*(1-.2*Math.abs(d)/1.35),.012+.02*e(),8e-4)}const L=2+Math.floor(e()*3);for(let o=0;o<L;o++){const d=.35+.55*e(),M=(e()<.5?-1:1)*(.5+.5*e());O(n,p,w,x,W,d,i+M,(.009+.009*e())*r,.008+.02*e(),8e-4)}},J=(n,p,T)=>n+Math.atan2(Math.sin(p-n),Math.cos(p-n))*T,Z=(n,p,T,W,r)=>{let w=J(p+T*(.55+.5*e()),I,.22+.2*e());const b=(.018+.024*e())*r,x=[n.clone()];for(let M=1;M<=4;M++)w=J(w,I,.1)+(e()-.5)*.55,x.push(x[M-1].clone().add(new N(Math.cos(w),Math.sin(w),0).multiplyScalar(b/4)));const i=m(x,[8e-4,36e-5],W,1),u=i.at.length-1;let L=e()<.5?-1:1;for(const M of[.22,.42,.6,.8]){const P=Math.max(1,Math.round(M*u)),U=i.at[P].clone().sub(i.at[P-1]);Y(i.at[P],Math.atan2(U.y,U.x),L,i.path[P]+.004,.8*r),L=-L}const o=i.at[u].clone().sub(i.at[u-1]),d=Math.atan2(o.y,o.x);for(const M of[-.45,.45,0])Y(i.at[u],d,M,i.path[u]+.004,.95*r)};A.forEach((n,p)=>{const T=n.at.length-1,W=n.path[T]-n.path[0];let r=e()<.5?-1:1,w=.01+.008*e(),b=0;for(let u=1;u<T;u++){const L=n.path[u]-n.path[0];if(L<w)continue;const o=L/W,d=n.at[u].clone().sub(n.at[u-1]),M=Math.atan2(d.y,d.x);(o>.14||p>3)&&(b%2===0?Z(n.at[u],M,r,n.path[u],.75+.4*o):Y(n.at[u],M,r,n.path[u]+.006,.78+.36*o)),b++,r=-r,w=L+.0052+.004*e()}const x=n.at[T].clone().sub(n.at[T-2]),i=Math.atan2(x.y,x.x);for(const u of[-1,1,0])Y(n.at[T],i,u*.5,n.path[T]+.004,1.1)});const ee=new at;ee.setAttribute("position",new he(a,3)),ee.setAttribute("normal",new he(c,3)),ee.setAttribute("aPath",new he(l,1)),ee.setAttribute("aThick",new he(s,1)),ee.setIndex(t);const Ae=[],be=[];for(let n=0;n<=3;n++)if(Ae.push(-.5,n/3,0,.5,n/3,0),n<3){const p=n*2;be.push(p,p+1,p+2,p+1,p+3,p+2)}const ae=new Lt;return ae.setAttribute("position",new he(Ae,3)),ae.setIndex(be),ae.setAttribute("aRoot",new Le(new Float32Array(z),3)),ae.setAttribute("aTwig",new Le(new Float32Array(F),4)),ae.setAttribute("aSelf",new Le(new Float32Array(G),4)),ae.setAttribute("aLook",new Le(new Float32Array(C),2)),ae.instanceCount=C.length/2,{wood:ee,blades:ae,reach:k}}const $e=.052/1.72,Ze=[X.frame[0],X.frame[0]+.13*X.frame[2]],ke=[ye(262),ye(345)],ua=.42,qe=ct.courseLength((ke[1]-ke[0])/$e);class fa{scene=new ot;camera=new st(-1,1,1,-1,.1,6);pine;saplings=[];twigMaterial=new ge({vertexShader:la,fragmentShader:ha,side:Ft,depthWrite:!1,uniforms:{uGrown:{value:0},uTime:{value:0},uPixel:{value:.001}},...Wt});twigs;figure=null;restSince=-1;target=null;constructor(){const e=ca();this.pine=this.wood(e.wood,e.reach,[.035,.022,.022],[.95,.58,.17],[.46,.35,.26],400,.05),this.twigs=new De(e.blades,this.twigMaterial),this.twigs.frustumCulled=!1,this.twigs.renderOrder=2,this.scene.add(this.twigs);for(const[a,c,l,s]of na){const t=$t(sa(a,s)),f=this.wood(t.wood,t.reach,[.16,.055,.03],[.72,.3,.12],[.5,.22,.11],0,.02);f.wood.position.set(ye(c),le(l)-.002,.05),this.saplings.push(f)}this.camera.position.set(0,0,3),this.camera.lookAt(0,0,0)}wood(e,a,c,l,s,t,f){const g=new ge({vertexShader:ia,fragmentShader:ra,blending:Me,uniforms:{uGrown:{value:0},uTip:{value:f},uPixel:{value:.001},uThin:{value:t>0?.62:.42},uJoints:{value:t},uShade:{value:new Fe().fromArray(c)},uLit:{value:new Fe().fromArray(l)},uPale:{value:new Fe().fromArray(s)}}}),m=new De(e,g);return m.frustumCulled=!1,this.scene.add(m),{wood:m,material:g,reach:a}}get pineReach(){return this.pine.reach}async compile(e){const a=await ct.load();a.root.scale.setScalar(.052/1.72),a.root.rotation.y=Math.PI/2,a.root.visible=!1,a.uniforms.uMist.value.set(Ze[0],Ze[1]),a.uniforms.uColour.value.setRGB(.022,.034,.075),this.figure=a,this.scene.add(a.root),await lt(e,this.scene,this.camera)}draw(e,a,c,l,s,t,f,g,m){(!this.target||this.target.width!==a||this.target.height!==c)&&(ht(this.target),this.target=new ze(a,c,{type:Se,minFilter:xe,magFilter:xe,samples:4,depthBuffer:!0,stencilBuffer:!1}));const S=.5*l,v=this.camera;v.left=(-S-s.anchor.x)/(s.scale*s.squash),v.right=(S-s.anchor.x)/(s.scale*s.squash),v.bottom=(-.5-s.anchor.y)/s.scale,v.top=(.5-s.anchor.y)/s.scale,v.updateProjectionMatrix(),v.updateMatrixWorld(!0),this.pine.material.uniforms.uGrown.value=t;for(const k of[this.pine,...this.saplings])k.material.uniforms.uPixel.value=(v.top-v.bottom)/c;const E=this.twigMaterial.uniforms;E.uGrown.value=t,E.uTime.value=m,E.uPixel.value=(v.top-v.bottom)/c,this.saplings.forEach((k,O)=>{k.material.uniforms.uGrown.value=Math.max(0,Math.min(1,f*1.3-O*.3))*k.reach*1.05});const A=this.figure;if(A&&(A.root.visible=g>=0,g>=0)){g<qe?this.restSince=-1:this.restSince<0&&(this.restSince=m);const k=A.course((ke[1]-ke[0])/$e,g,g<qe?0:m-this.restSince,ua);A.root.position.set(ke[0]+k*$e,Kt,.2),A.uniforms.uTime.value=m,A.uniforms.uWind.value=.25+.2*Math.sin(m*.8)}const z=e.getRenderTarget(),F=e.getClearColor(new Fe),G=e.getClearAlpha(),C=e.autoClear;return e.autoClear=!0,e.setClearColor(0,0),e.setRenderTarget(this.target),e.clear(),e.render(this.scene,v),e.setRenderTarget(z),e.setClearColor(F,G),e.autoClear=C,this.target.texture}dispose(){for(const e of[this.pine,...this.saplings])e.wood.geometry.dispose(),e.material.dispose();this.twigs.geometry.dispose(),this.twigMaterial.dispose(),this.figure?.dispose(),this.target?.dispose()}}const da=h=>(h.generateMipmaps=!0,h.minFilter=Ge,h.needsUpdate=!0,h),pa=X.beats[1],wa=X.total-X.beats[1],et=4.6,tt=1.6,me=(h,e)=>new Ot(h[0],e),ma=ut([[0,0],[.08,.03],[.33,.52],[.75,.86],[1,1]]);class ya{id="relief";noise=da(Et());wall=new ta(this.noise);flora=new fa;fit={anchor:new ve,scale:1,squash:1};cliff=me(oe.cliff,Yt.length);low=me(oe.low,pa);high=me(oe.high,wa);pine=me(oe.pine,et);small=me(oe.small,tt);names=me(oe.low,Ee*(Te.length-1)+Qe);widths=Te.map(()=>.5);walked=new Gt(oe.walk,qe);async load(e){await document.fonts.load("400 40px 'Forum'","САЙТЫ3D");const a=Ct({font:"400 $px 'Forum'",size:.092,track:.055});this.wall.words=a.map,this.widths=a.widths,await this.wall.compile(e),await this.flora.compile(e)}fitTo(e,a){const c=this.fit,l=Ue(1.25,1.7,e),s=1-Ue(.62,.95,e);c.squash=1-.14*s,c.scale=Math.min(1,e*(.96+.2*s)/(.8*c.squash)),c.scale*=.965+.045*a;const t=.13*c.scale*c.squash+l*.19,f=.5*e-.2*c.scale*c.squash;c.anchor.set(t+(f-t)*s,(-.075+.025*l)*c.scale+.05*s)}render(e,a){const{gl:c,p:l,dt:s}=e;this.fitTo(e.aspect,Math.min(1,Math.max(0,(Re(l)-Re(oe.cliff[0]))/(Re(oe.end)-Re(oe.cliff[0])))));const t=e.reduced,f=t?0:e.time,g=this.cliff.step(l,s,t),m=this.low.step(l,s,t),S=this.high.step(l,s,t),v=this.pine.step(l,s,t),E=this.small.step(l,s,t),A=this.walked.step(l,s,t),z=this.flora.draw(c,e.width,e.height,e.aspect,this.fit,ma(v/et)*this.flora.pineReach,E/tt,l>=oe.walk||A>0?A:-1,f);this.write(e.aspect,e.inside?0:this.names.step(l,s,t)*(e.words??1),t?1:1-Math.exp(-s*7)),this.wall.draw(c,a,e.width,e.height,e.aspect,this.fit,g,m+S,1,1,1,f,z)}write(e,a,c){const l=this.fit,s=l.scale*l.squash,t=1-Ue(.95,1.35,e),f=z=>((z-.5)*e-l.anchor.x)/s,g=f(.066),m=f(.066+.5*t+.46*(1-t))-g,S=Math.min(1.16,m/Math.max(...this.widths));this.wall.grow=S;const v=.3-.043*t/l.scale,E=zt*S*(1+.45*t),A=a>=Ee*(Te.length-1)+Qe*.8;Te.forEach((z,F)=>{const G=v-F*E,C=this.wall.rows.row[F],k=A&&Ce.open===F?1:0;C.set(g,G,a>0?a-F*Ee:-1,C.w+(k-C.w)*c),this.wall.rows.end[F]=g+this.widths[F]*S+.07;const O=Ce.at[F];O.left=.066,O.right=.5+((g+this.widths[F]*S)*s+l.anchor.x)/e,O.foot=.5-(G*l.scale+l.anchor.y),O.top=O.foot-Pt*S*l.scale,O.out=Math.min(1,Math.max(0,(a-F*Ee-.5)/.8))}),Ce.under=Ce.at[Te.length-1].foot}look(){return{...Ut,light:!0}}forget(){this.wall.forget()}dispose(){this.wall.dispose(),this.flora.dispose(),this.noise.dispose()}}export{ya as ReliefAct};
