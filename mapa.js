// Mapa 3D da Europa: relevo, trilhos, miniaturas, câmera por toque.
const Mapa=(()=>{
  const R=6371,F0=52*Math.PI/180,L0=10*Math.PI/180,X0=-2300,X1=1900,Y0=-1950,Y1=1900,K=.1; // 1 unidade = 10 km
  const CORES={dia:{fundo:"#b9d3d7",linha:"#d9573f",borda:"#ffffff",voo:"#3c5a61"},noite:{fundo:"#152a31",linha:"#ef7a62",borda:"#152a31",voo:"#d5e3e4"}};
  const lerp=(a,b,t)=>a+(b-a)*t, cl=(v,a,b)=>Math.min(b,Math.max(a,v)), sm=t=>t*t*(3-2*t);
  const reduz=matchMedia("(prefers-reduced-motion:reduce)").matches;
  let el,rot,ren,cena,cam,chao,grupo,luz,ceu,mat,W=1,H=1,noite=false,pronto=false,parado=false,sujo=true,rodando=false;
  let alt=null,GW=421,GH=386,grafo=null,aoCidade=()=>{};
  let paradas=[],pernas=[],linhas=[],minis=new Map(),geos={},pins=new Map(),foco=null,hoje=-1;
  const C={x:10,z:10,d:1150,yaw:0,ox:0,oy:0}, alvo={ox:0,oy:0}; let voo=null,inercia=null,passeio=null,marg={b:0,l:0,t:0};
  const texturas={};

  function proj(lat,lon){ const p=lat*Math.PI/180,l=lon*Math.PI/180-L0,k=Math.sqrt(2/(1+Math.sin(F0)*Math.sin(p)+Math.cos(F0)*Math.cos(p)*Math.cos(l)));
    return [R*k*Math.cos(p)*Math.sin(l),R*k*(Math.cos(F0)*Math.sin(p)-Math.sin(F0)*Math.cos(p)*Math.cos(l))]; }
  const mundo=(lat,lon)=>{ const [x,y]=proj(lat,lon); return {x:x*K,z:-y*K}; };
  function h(x,z){ if(!alt) return 0; const u=cl((x/K-X0)/(X1-X0)*(GW-1),0,GW-1.01),v=cl((Y1+z/K)/(Y1-Y0)*(GH-1),0,GH-1.01),i=u|0,j=v|0,a=u-i,b=v-j,q=j*GW+i;
    return lerp(lerp(alt[q],alt[q+1],a),lerp(alt[q+GW],alt[q+GW+1],a),b); }
  const perto=()=>1-sm(cl((Math.log(C.d)-Math.log(45))/(Math.log(700)-Math.log(45)),0,1));
  const exag=()=>lerp(1,.42,perto());

  // ---------- linhas com largura em pixels ----------
  const VS=`attribute vec3 ant,prox;attribute float lado,dist;uniform vec2 res;uniform float larg;varying float vd;
  vec2 tela(vec4 p){return p.xy/p.w*res;}
  void main(){mat4 M=projectionMatrix*modelViewMatrix;vec4 c=M*vec4(position,1.),a=M*vec4(ant,1.),b=M*vec4(prox,1.);
  if(a.w<.1)a=c;if(b.w<.1)b=c;vec2 C=tela(c),d1=C-tela(a),d2=tela(b)-C;float l1=length(d1),l2=length(d2);
  d1=l1>1e-4?d1/l1:vec2(0.);d2=l2>1e-4?d2/l2:vec2(0.);vec2 d=d1+d2;d=length(d)>1e-3?normalize(d):vec2(1.,0.);
  c.xy+=vec2(-d.y,d.x)*lado*larg/res*c.w;vd=dist;gl_Position=c;}`;
  const FS=`uniform vec3 cor;uniform float traco,ate,op;varying float vd;void main(){if(vd>ate)discard;if(traco>0.&&fract(vd/traco)>.56)discard;gl_FragColor=vec4(cor,op);}`;
  function fita(P,cor,larg,ordem,traco=0,op=1){
    const n=P.length,p=new Float32Array(n*6),a=new Float32Array(n*6),b=new Float32Array(n*6),l=new Float32Array(n*2),d=new Float32Array(n*2),ix=[]; let s=0;
    for(let i=0;i<n;i++){ if(i) s+=Math.hypot(P[i].x-P[i-1].x,P[i].z-P[i-1].z); const A=P[Math.max(0,i-1)],B=P[Math.min(n-1,i+1)];
      for(let k=0;k<2;k++){ const o=(i*2+k)*3; p.set([P[i].x,P[i].y,P[i].z],o); a.set([A.x,A.y,A.z],o); b.set([B.x,B.y,B.z],o); l[i*2+k]=k?1:-1; d[i*2+k]=s; }
      if(i<n-1){ const q=i*2; ix.push(q,q+1,q+2,q+1,q+3,q+2); } }
    const g=new THREE.BufferGeometry(); g.setAttribute("position",new THREE.BufferAttribute(p,3)); g.setAttribute("ant",new THREE.BufferAttribute(a,3)); g.setAttribute("prox",new THREE.BufferAttribute(b,3)); g.setAttribute("lado",new THREE.BufferAttribute(l,1)); g.setAttribute("dist",new THREE.BufferAttribute(d,1)); g.setIndex(ix);
    const c=new THREE.Color(); c.set(cor).convertLinearToSRGB();
    const m=new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:FS,side:THREE.DoubleSide,depthTest:false,depthWrite:false,transparent:op<1,uniforms:{res:{value:new THREE.Vector2(W,H)},larg:{value:larg},cor:{value:c},traco:{value:traco},ate:{value:1e9},op:{value:op}}});
    const o=new THREE.Mesh(g,m); o.renderOrder=ordem; o.frustumCulled=false; o.userData.total=s; return o; }

  // ---------- rede de trilhos ----------
  function montarGrafo(ar){ const pos=[],viz=[];
    for(const [a,b,w,L,q] of ar){ const P=[]; let x=0,y=0; for(let i=0;i<q.length;i+=2){ x+=q[i]; y+=q[i+1]; P.push([x,y]); }
      pos[a]=P[0]; pos[b]=P[P.length-1]; (viz[a]??=[]).push([b,w,L,P,0]); (viz[b]??=[]).push([a,w,L,P,1]); }
    return {pos,viz}; }
  function noPerto(x,y){ let m=1e9,i=-1; grafo.pos.forEach((p,k)=>{ if(p){ const d=Math.hypot(p[0]-x,p[1]-y); if(d<m){ m=d; i=k; } } }); return [i,m]; }
  function trilho(a,b){ if(!grafo) return null; const A=proj(a.lat,a.lon),B=proj(b.lat,b.lon),[s,ds]=noPerto(...A),[t,dt]=noPerto(...B); if(ds>48||dt>48||s===t) return null;
    const D=new Map([[s,0]]),V=new Map(),fila=[[0,s]],feito=new Set();
    const sobe=v=>{ fila.push(v); let i=fila.length-1; while(i){ const p=(i-1)>>1; if(fila[p][0]<=fila[i][0]) break; [fila[p],fila[i]]=[fila[i],fila[p]]; i=p; } };
    const tira=()=>{ const r=fila[0],u=fila.pop(); if(fila.length){ fila[0]=u; let i=0; for(;;){ let m=i; for(const k of [2*i+1,2*i+2]) if(k<fila.length&&fila[k][0]<fila[m][0]) m=k; if(m===i) break; [fila[m],fila[i]]=[fila[i],fila[m]]; i=m; } } return r; };
    while(fila.length){ const [d,u]=tira(); if(feito.has(u)) continue; feito.add(u); if(u===t) break; for(const e of grafo.viz[u]||[]){ const n=d+e[1]; if(n<(D.get(e[0])??1e9)){ D.set(e[0],n); V.set(e[0],[u,e]); sobe([n,e[0]]); } } }
    if(!V.has(t)) return null; const seg=[]; let km=ds+dt; for(let u=t;u!==s;){ const [p,e]=V.get(u); seg.unshift(e); km+=e[2]; u=p; }
    const P=[A]; for(const e of seg){ const q=e[4]?[...e[3]].reverse():e[3]; P.push(...q); } P.push(B); return {P,km}; }

  function perna(a,b,modo){ const A=mundo(a.lat,a.lon),B=mundo(b.lat,b.lon),reto=2*R*Math.asin(Math.sqrt(Math.sin((b.lat-a.lat)*Math.PI/360)**2+Math.cos(a.lat*Math.PI/180)*Math.cos(b.lat*Math.PI/180)*Math.sin((b.lon-a.lon)*Math.PI/360)**2));
    if(modo==="trem"){ const t=trilho(a,b); if(t){ const P=[]; let u=null; for(const [x,y] of t.P){ const p={x:x*K,z:-y*K}; if(u){ const L=Math.hypot(p.x-u.x,p.z-u.z),n=Math.ceil(L/1.5); if(L<.02) continue; for(let i=1;i<n;i++){ const q={x:lerp(u.x,p.x,i/n),z:lerp(u.z,p.z,i/n)}; q.y=h(q.x,q.z)+.18; P.push(q); } } p.y=h(p.x,p.z)+.18; P.push(p); u=p; } return {P,km:t.km,modo,ok:true}; } }
    const L=Math.hypot(B.x-A.x,B.z-A.z)||.01,n=72,P=[],ar=modo==="aviao",curva=ar?.05:.09;
    for(let i=0;i<=n;i++){ const t=i/n,s=Math.sin(Math.PI*t),x=lerp(A.x,B.x,t)-(B.z-A.z)*curva*s,z=lerp(A.z,B.z,t)+(B.x-A.x)*curva*s; P.push({x,z,y:ar?h(x,z)*(1-s)+s*cl(L*.24,4,46):h(x,z)+.18}); }
    return {P,km:reto,modo,ok:modo!=="trem"}; }

  // ---------- rota ----------
  const chave=p=>p.lat.toFixed(3)+","+p.lon.toFixed(3);
  function rota(ps,opc={}){ paradas=ps; hoje=opc.hoje??-1; pernas=[]; for(const l of linhas){ grupo.remove(l); l.geometry.dispose(); l.material.dispose(); } linhas=[]; if(!pronto) return;
    for(let i=1;i<ps.length;i++){ const p=perna(ps[i-1],ps[i],ps[i].modo||"trem"); pernas.push(p); const ar=p.modo==="aviao",tr=p.modo==="trem"&&p.ok;
      const c=CORES[noite?"noite":"dia"];
      if(ar){ linhas.push(fita(p.P,c.voo,2,2,1)); linhas.at(-1).userData.traco=1; }
      else { linhas.push(fita(p.P,c.borda,tr?6:5,1)); linhas.push(fita(p.P,c.linha,tr?3.4:2.6,2,tr?0:1)); if(!tr) linhas.at(-1).userData.traco=1; } }
    linhas.forEach(l=>grupo.add(l));
    const usa=new Map(); ps.forEach((p,i)=>{ const k=chave(p); if(!usa.has(k)) usa.set(k,{p,n:[i+1]}); else usa.get(k).n.push(i+1); }); if(foco&&!usa.has(chave(foco))) usa.set(chave(foco),{p:foco,n:[]});
    const quer=foco&&chave(foco); for(const [k,o] of minis) if(k!==quer){ cena.remove(o.g); minis.delete(k); }
    if(quer&&!minis.has(quer)){ const nome=foco.mini||"vila",g=new THREE.Group(); if(!geos[nome]){ geos[nome]=miniatura(nome); geos[nome].computeBoundingBox(); } const bb=geos[nome].boundingBox,m=new THREE.Mesh(geos[nome],mat); m.renderOrder=4; m.rotation.y=-.35; geos.sombra??=new THREE.CircleGeometry(.78,24).rotateX(-Math.PI/2);
      const s=new THREE.Mesh(geos.sombra,matSombra()); s.position.set(.12,.01,.1); s.scale.set(1,1,.72); s.renderOrder=3; g.add(s,m); cena.add(g); minis.set(quer,{g,hw:Math.max(bb.max.x,-bb.min.x),w:mundo(foco.lat,foco.lon)}); }
    pinos(usa); acorda(); }
  let _ms; const matSombra=()=>{ if(_ms) return _ms; const c=document.createElement("canvas"); c.width=c.height=64; const x=c.getContext("2d"),g=x.createRadialGradient(32,32,6,32,32,32); g.addColorStop(0,"rgba(20,45,52,.34)"); g.addColorStop(1,"rgba(20,45,52,0)"); x.fillStyle=g; x.fillRect(0,0,64,64); return _ms=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,depthTest:false}); };
  function pinos(usa){ const quer=new Map(); for(const [k,u] of usa) quer.set(k,{p:u.p,n:u.n}); 
    for(const [k,e] of pins) if(!quer.has(k)){ e.b.remove(); pins.delete(k); }
    for(const [k,q] of quer){ let e=pins.get(k); if(!e){ const b=document.createElement("button"); b.type="button"; const n=document.createElement("i"),t=document.createElement("span"); b.append(n,t); b.onclick=()=>aoCidade(e.p); rot.append(b); e={b,n,t,w:mundo(q.p.lat,q.p.lon)}; pins.set(k,e); }
      e.p=q.p; e.num=q.n?.length?q.n:null; e.b.className="pino"+(e.num?" rota":"")+(foco&&chave(foco)===k?" ativo":"")+(e.num&&hoje>=0&&e.num.includes(hoje+1)?" hoje":""); e.n.textContent=e.num?e.num.join("·"):""; e.t.textContent=q.p.nome; e.lw=0; } }

  // ---------- câmera ----------
  const incl=()=>lerp(.42,1.03,perto());
  const ppu=(d=C.d)=>H/(2*d*Math.tan(17.5*Math.PI/180));
  function posCam(){ const p=incl(),y0=h(C.x,C.z)*exag()*.6; cam.position.set(C.x+Math.sin(C.yaw)*Math.sin(p)*C.d,y0+Math.cos(p)*C.d,C.z+Math.cos(C.yaw)*Math.sin(p)*C.d); cam.up.set(0,1,0); cam.lookAt(C.x,y0,C.z);
    cam.near=C.d*.1; cam.far=C.d*7; cam.setViewOffset(W,H,C.ox,C.oy,W,H); cena.fog.near=C.d*1.25; cena.fog.far=C.d*3.4; }
  function prende(){ C.x=cl(C.x,-205,175); C.z=cl(C.z,-175,180); C.d=cl(C.d,16,1500); }
  function voa(v,ms=1300){ inercia=null; const a={...C},b={...C,...v}; let dy=(b.yaw-a.yaw)%(2*Math.PI); if(dy>Math.PI) dy-=2*Math.PI; if(dy<-Math.PI) dy+=2*Math.PI; b.yaw=a.yaw+dy; if(reduz) ms=1; const L=Math.hypot(b.x-a.x,b.z-a.z),alto=Math.max(0,Math.log(Math.max(L*1.9,1)/Math.max(a.d,b.d))); voo={a,b,t0:performance.now(),ms:ms*(1+alto*.3),alto}; acorda(); }
  const util=()=>({w:W-marg.l,h:H-marg.b-marg.t});
  function enquadrar(ms){ const ps=paradas.length?paradas:[{lat:38,lon:-9},{lat:57,lon:12},{lat:39,lon:23}]; let a=1e9,b=-1e9,c=1e9,d=-1e9; for(const p of ps){ const m=mundo(p.lat,p.lon); a=Math.min(a,m.x); b=Math.max(b,m.x); c=Math.min(c,m.z); d=Math.max(d,m.z); }
    const u=util(); let D=60; for(;D<1450;D*=1.03){ const s=ppu(D),q=perto2(D); if((b-a)*s*1.06<u.w*.76&&(d-c)*Math.cos(q)*s*1.12<u.h*.62) break; } voa({x:(a+b)/2,z:(c+d)/2+D*.012,d:D,yaw:0},ms); }
  const perto2=D=>{ const g=C.d; C.d=D; const r=incl(); C.d=g; return r; };
  function focar(p,d){ foco=p; if(p){ const m=mundo(p.lat,p.lon),u=util(); voa({x:m.x,z:m.z,d:d||cl(74*Math.min(1.25,800/Math.max(320,u.h*1.7)),60,105),yaw:C.yaw}); } rota(paradas,{hoje}); }
  function margem(m,ja){ marg={...marg,...m}; alvo.ox=-marg.l/2; alvo.oy=(marg.b-marg.t)/2; if(ja){ C.ox=alvo.ox; C.oy=alvo.oy; } acorda(); }

  // ---------- passeio ----------
  let veic={};
  function tour(cb){ if(passeio||!pernas.length) return; foco=null; const tr=[]; pernas.forEach((p,i)=>{ let s=0; const D=[0]; for(let k=1;k<p.P.length;k++){ s+=Math.hypot(p.P[k].x-p.P[k-1].x,p.P[k].z-p.P[k-1].z); D.push(s); } tr.push({p,D,s,ms:cl(1500+s*34,2300,6200)}); });
    for(const n of ["trem","aviao"]) if(!veic[n]){ geos[n]??=miniatura(n); veic[n]=new THREE.Mesh(geos[n],mat); veic[n].renderOrder=5; veic[n].visible=false; cena.add(veic[n]); }
    const m=mundo(paradas[0].lat,paradas[0].lon); voa({x:m.x,z:m.z,d:150,yaw:0},1100); passeio={tr,i:0,fase:"para",t0:performance.now()+500,cb}; cb({parada:0}); acorda(); }
  function parar(fim){ if(!passeio) return; const cb=passeio.cb; passeio=null; Object.values(veic).forEach(v=>v.visible=false); linhas.forEach(l=>l.material.uniforms.ate.value=1e9); cb({fim:true,completo:!!fim}); enquadrar(1500); }
  function andaPasseio(t){ const s=passeio,e=s.tr[s.i]; if(s.fase==="para"){ if(t-s.t0>1200){ if(!e) return parar(true); s.fase="anda"; s.t0=t; s.cb({perna:s.i}); } return; }
    const u=cl((t-s.t0)/e.ms,0,1),q=u<.5?2*u*u:1-2*(1-u)*(1-u),d=q*e.s; let k=1; while(k<e.D.length-1&&e.D[k]<d) k++; const a=e.p.P[k-1],b=e.p.P[k],f=cl((d-e.D[k-1])/((e.D[k]-e.D[k-1])||1),0,1),x=lerp(a.x,b.x,f),y=lerp(a.y,b.y,f),z=lerp(a.z,b.z,f);
    const v=veic[e.p.modo==="aviao"?"aviao":"trem"]; Object.values(veic).forEach(o=>o.visible=o===v); const k0=Math.max(0,k-3),k1=Math.min(e.p.P.length-1,k+2),A=e.p.P[k0],B=e.p.P[k1],ex=exag(),es=C.d*(e.p.modo==="aviao"?.062:.036); v.scale.setScalar(es); v.position.set(x,y*ex+.1,z);
    const ry=Math.atan2(B.x-A.x,B.z-A.z); let dr=(ry-(v.userData.ry??ry))%(2*Math.PI); if(dr>Math.PI) dr-=2*Math.PI; if(dr<-Math.PI) dr+=2*Math.PI; v.userData.ry=(v.userData.ry??ry)+dr*(u<.03?1:.16); v.rotation.set(e.p.modo==="aviao"?-Math.atan2((B.y-A.y)*ex,Math.hypot(B.x-A.x,B.z-A.z)||1)*.6:0,v.userData.ry,0,"YXZ");
    if(!voo){ const D=cl(e.s*1.5,95,330),w=Math.sin(Math.PI*q); C.x=lerp(C.x,x,.09); C.z=lerp(C.z,z,.09); C.d=lerp(C.d,lerp(120,D,w),.045); }
    if(u>=1){ s.i++; s.fase="para"; s.t0=t; s.cb({parada:s.i}); } }

  // ---------- quadro ----------
  const v3=()=>new THREE.Vector3(), T=[];
  function tela(x,y,z){ const p=(T[0]??=v3()).set(x,y,z).project(cam); return [(p.x*.5+.5)*W,(-p.y*.5+.5)*H,p.z<1]; }
  function acorda(){ sujo=true; if(!rodando&&!parado&&pronto){ rodando=true; requestAnimationFrame(quadro); } }
  let ultimo=0;
  function quadro(t){ if(parado||!pronto){ rodando=false; return; } sujo=false; const dt=Math.min(50,t-ultimo||16); ultimo=t; let vivo=!!passeio||gest.size>0;
    if(voo){ const u=cl((t-voo.t0)/voo.ms,0,1),q=sm(sm(u)); for(const k of ["x","z","yaw"]) C[k]=lerp(voo.a[k],voo.b[k],q); C.d=Math.exp(lerp(Math.log(voo.a.d),Math.log(voo.b.d),q)+voo.alto*Math.sin(Math.PI*q)*.8); if(u>=1) voo=null; vivo=true; }
    if(inercia){ C.x+=inercia.x*dt; C.z+=inercia.z*dt; const f=Math.exp(-dt/190); inercia.x*=f; inercia.z*=f; if(Math.hypot(inercia.x,inercia.z)*ppu()<.01) inercia=null; vivo=true; }
    for(const k of ["ox","oy"]){ const d=alvo[k]-C[k]; if(Math.abs(d)>.4){ C[k]+=d*(reduz?1:1-Math.exp(-dt/110)); vivo=true; } else C[k]=alvo[k]; }
    if(passeio) andaPasseio(t);
    desenha(); if(vivo||sujo) requestAnimationFrame(quadro); else rodando=false; }
  function desenha(){ prende(); const ex=exag(); grupo.scale.y=ex; posCam(); const n=perto();
    for(const l of linhas){ l.material.uniforms.res.value.set(W,H); if(l.userData.traco) l.material.uniforms.traco.value=14/ppu(); }
    for(const o of minis.values()){ o.g.scale.setScalar(C.d*.098*cl(W/430,.86,1.1)*cl(.5/o.hw,.72,1)); o.g.position.set(o.w.x,h(o.w.x,o.w.z)*ex+.05,o.w.z); }
    cam.updateMatrixWorld(); cam.updateProjectionMatrix(); ren.render(cena,cam); rotulos(ex); aoGirar(C.yaw); }
  let aoGirar=()=>{};
  function rotulos(ex){ const oc=[]; const lista=[...pins.values()].sort((a,b)=>(b.b.classList.contains("ativo")-a.b.classList.contains("ativo"))||(!!b.num-!!a.num)||((a.num?.[0]??99)-(b.num?.[0]??99))); const fundo=H-marg.b,centro=foco&&mundo(foco.lat,foco.lon);
    for(const e of lista){ const [x,y,ok]=tela(e.w.x,h(e.w.x,e.w.z)*ex,e.w.z); if(!ok||x<marg.l-30||x>W+30||y<20||y>fundo+30){ e.b.style.display="none"; continue; } e.b.style.display=""; if(!e.lw){ e.b.classList.remove("mudo"); e.lw=e.b.offsetWidth; }
      const w=e.lw/2,cx=[x-w+2,y+7,x+w-2,y+27],bate=q=>oc.some(o=>q[0]<o[2]&&q[2]>o[0]&&q[1]<o[3]&&q[3]>o[1]); let mudo=bate(cx); if(foco&&e.p&&chave(e.p)!==chave(foco)&&mudo){ e.b.style.display="none"; continue; } if(foco&&chave(e.p)===chave(foco)) mudo=false; if(!e.num&&(mudo||false)){ e.b.style.display="none"; continue; }
      e.b.classList.toggle("mudo",mudo); oc.push(mudo?[x-11,y+7,x+11,y+27]:cx); e.b.style.transform=`translate(${x.toFixed(1)}px,${(y+(e.num?5:-6)).toFixed(1)}px) translateX(-50%)`; }
  }

  // ---------- toque ----------
  const gest=new Map(); let g0=null,rast=[];
  function noChao(px,py){ // desloca em unidades do mundo por pixel, já girado
    const s=1/ppu(),c=Math.cos(C.yaw),n=Math.sin(C.yaw),a=px*s,b=py*s/Math.cos(incl()); return [a*c+b*n,-a*n+b*c]; }
  function toques(){ el.addEventListener("pointerdown",e=>{ el.setPointerCapture(e.pointerId); gest.set(e.pointerId,{x:e.clientX,y:e.clientY,b:e.button}); voo=null; inercia=null; rast=[]; g0=null; if(passeio) parar(); acorda(); });
    el.addEventListener("pointermove",e=>{ const g=gest.get(e.pointerId); if(!g) return; const dx=e.clientX-g.x,dy=e.clientY-g.y; g.x=e.clientX; g.y=e.clientY;
      if(gest.size===1){ if(e.shiftKey||g.b===2){ C.yaw-=dx*.006; } else { const [a,b]=noChao(-dx,-dy); C.x+=a; C.z+=b; rast.push([performance.now(),a,b]); if(rast.length>6) rast.shift(); } }
      else { const [p,q]=[...gest.values()],d=Math.hypot(p.x-q.x,p.y-q.y),a=Math.atan2(q.y-p.y,q.x-p.x),mx=(p.x+q.x)/2,my=(p.y+q.y)/2; if(g0){ C.d=cl(C.d*g0.d/Math.max(d,20),16,1500); let r=a-g0.a; if(r>Math.PI) r-=2*Math.PI; if(r<-Math.PI) r+=2*Math.PI; C.yaw+=r; const [u,v]=noChao(g0.mx-mx,g0.my-my); C.x+=u; C.z+=v; } g0={d,a,mx,my}; }
      acorda(); });
    const sai=e=>{ gest.delete(e.pointerId); g0=null; const t=performance.now(),r=rast.filter(k=>t-k[0]<90); if(!gest.size&&r.length>1&&!reduz){ const ms=Math.max(16,t-r[0][0]); inercia={x:r.reduce((s,k)=>s+k[1],0)/ms,z:r.reduce((s,k)=>s+k[2],0)/ms}; } rast=[]; acorda(); };
    el.addEventListener("pointerup",sai); el.addEventListener("pointercancel",sai); el.addEventListener("contextmenu",e=>e.preventDefault());
    el.addEventListener("wheel",e=>{ e.preventDefault(); voo=null; if(passeio) parar(); C.d=cl(C.d*Math.exp(e.deltaY*.0014),16,1500); acorda(); },{passive:false});
    let tq=0; el.addEventListener("dblclick",()=>voa({d:C.d*.55},500));
    el.addEventListener("keydown",e=>{ const p=C.d*.08,k={ArrowLeft:[-p,0],ArrowRight:[p,0],ArrowUp:[0,-p],ArrowDown:[0,p]}[e.key]; if(k){ C.x+=k[0]; C.z+=k[1]; } else if(e.key==="+"||e.key==="=") C.d*=.85; else if(e.key==="-") C.d*=1.18; else return; e.preventDefault(); acorda(); }); }

  async function bytes(u,avanca){ const r=await fetch(u); if(!r.ok) throw new Error(u+" "+r.status); if(!r.body||!avanca) return r.blob(); const l=r.body.getReader(),ps=[]; for(;;){ const {done,value}=await l.read(); if(done) break; ps.push(value); avanca(value.length); } return new Blob(ps,{type:r.headers.get("content-type")||""}); }
  async function imagem(u,av){ const b=await bytes(u,av),i=new Image(),o=URL.createObjectURL(b); i.src=o; await i.decode(); return i; }
  async function textura(n,av){ if(texturas[n]) return texturas[n]; const t=new THREE.Texture(await imagem(n+".webp",av)); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=Math.min(8,ren.capabilities.getMaxAnisotropy()); t.generateMipmaps=true; t.minFilter=THREE.LinearMipmapLinearFilter; t.needsUpdate=true; return texturas[n]=t; }
  async function tema(n){ noite=n; const f=CORES[n?"noite":"dia"].fundo; document.documentElement.style.setProperty("--mar",f); if(!ren) return; cena.fog.color.set(f); ren.setClearColor(f); luz.intensity=n?1.7:2.2; ceu.intensity=n?1.15:1.7; ceu.color.set(n?"#a9cfe0":"#ffffff"); ceu.groundColor.set(n?"#4b6168":"#c9c2b2"); mat.emissive.set(n?"#2a3a3e":"#000000"); if(pronto) rota(paradas,{hoje}); try{ const t=await textura(n?"noite":"terra"); if(noite===n){ chao.material.map=t; chao.material.needsUpdate=true; } }catch(e){} acorda(); }
  function tamanho(){ const r=el.parentElement.getBoundingClientRect(); W=Math.max(1,r.width); H=Math.max(1,r.height); if(!ren) return; ren.setPixelRatio(Math.min(devicePixelRatio||1,2)); ren.setSize(W,H,false); cam.aspect=W/H; acorda(); }

  async function inicia(o){ el=o.canvas; rot=o.rotulos; aoCidade=o.aoCidade; aoGirar=o.aoGirar||aoGirar; noite=o.noite;
    ren=new THREE.WebGLRenderer({canvas:el,antialias:true,powerPreference:"high-performance"}); cena=new THREE.Scene(); cam=new THREE.PerspectiveCamera(35,1,1,5000); cena.fog=new THREE.Fog("#b9d3d7",1,2); grupo=new THREE.Group(); cena.add(grupo);
    ceu=new THREE.HemisphereLight("#ffffff","#b7a489",1.6); luz=new THREE.DirectionalLight("#fff1d6",2.5); luz.position.set(-1,1.25,.35); cena.add(ceu,luz); mat=new THREE.MeshLambertMaterial({vertexColors:true,transparent:true,fog:false}); mat.emissive=new THREE.Color("#000");
    let n=0; const av=k=>o.progresso?.(cl((n+=k)/(noite?270000:306000),0,1));
    const [ir,tj,tx]=await Promise.all([imagem("relevo.png",av),bytes("trilhos.json",av).then(b=>b.text()).then(JSON.parse).catch(()=>null),textura(noite?"noite":"terra",av)]);
    const c=document.createElement("canvas"); GW=c.width=ir.naturalWidth; GH=c.height=ir.naturalHeight; const x=c.getContext("2d",{willReadFrequently:true}); x.drawImage(ir,0,0); const d=x.getImageData(0,0,GW,GH).data; alt=new Float32Array(GW*GH); for(let i=0;i<alt.length;i++) alt[i]=d[i*4]/255*8;
    if(tj) grafo=montarGrafo(tj);
    const g=new THREE.PlaneGeometry((X1-X0)*K,(Y1-Y0)*K,GW-1,GH-1); g.rotateX(-Math.PI/2); g.translate((X0+X1)/2*K,0,-(Y0+Y1)/2*K); const p=g.attributes.position; for(let i=0;i<alt.length;i++) p.setY(i,alt[i]); g.deleteAttribute("normal");
    chao=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:tx})); chao.renderOrder=0; grupo.add(chao);
    el.addEventListener("webglcontextlost",e=>e.preventDefault()); el.addEventListener("webglcontextrestored",acorda);
    tamanho(); new ResizeObserver(tamanho).observe(el.parentElement); toques(); pronto=true; await tema(noite); rota(paradas,{hoje}); }

  return {inicia,rota,focar,enquadrar,margem,tour,parar,tema,acorda,desenha:()=>{ if(pronto) desenha(); },
    km:i=>pernas[i]?.km, trilhos:i=>pernas[i]?.ok, norte:()=>voa({yaw:0},500), zoom:f=>voa({d:C.d*f},350), emPasseio:()=>!!passeio, pronto:()=>pronto,
    pausa(v){ parado=v; if(!v) acorda(); },
    entrada(){ C.d=1450; C.x=10; C.z=30; C.yaw=reduz?0:.5; }, cam:C, _ren:()=>ren}; })();
