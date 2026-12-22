// Miniaturas 3D dos monumentos. Cada modelo tem cerca de 1 unidade de altura e base em y = 0.
const GESSO=new THREE.Color("#f4eee2"); // tom de maquete, para combinar com o mapa
class Molde {
  constructor(){ this.p=[]; this.n=[]; this.c=[]; this.m=new THREE.Matrix4(); }
  add(g,cor,x=0,y=0,z=0,ry=0,rx=0,rz=0,sx=1,sy=1,sz=1){
    const q=new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,"YXZ"));
    this.m.compose(new THREE.Vector3(x,y,z),q,new THREE.Vector3(sx,sy,sz));
    const t=(g.index?g.toNonIndexed():g.clone()).applyMatrix4(this.m), c=new THREE.Color(cor).lerp(GESSO,.55);
    const a=t.attributes.position.array, b=t.attributes.normal.array;
    for(let i=0;i<a.length;i++){ this.p.push(a[i]); this.n.push(b[i]); }
    for(let i=0;i<a.length/3;i++) this.c.push(c.r,c.g,c.b);
    return this;
  }
  caixa(w,h,d,cor,x=0,y=0,z=0,ry=0,rz=0){ return this.add(new THREE.BoxGeometry(w,h,d),cor,x,y+h/2,z,ry,0,rz); }
  tubo(rt,rb,h,s,cor,x=0,y=0,z=0,ry=0){ return this.add(new THREE.CylinderGeometry(rt,rb,h,s),cor,x,y+h/2,z,ry); }
  cone(r,h,s,cor,x=0,y=0,z=0,ry=0){ return this.tubo(0,r,h,s,cor,x,y,z,ry); }
  domo(r,cor,x=0,y=0,z=0,sy=1,s=16){ return this.add(new THREE.SphereGeometry(r,s,8,0,Math.PI*2,0,Math.PI/2),cor,x,y,z,0,0,0,1,sy,1); }
  // telhado de duas águas ao longo de x
  telhado(l,h,d,cor,x=0,y=0,z=0,ry=0){
    const s=new THREE.Shape(); s.moveTo(-d/2,0); s.lineTo(d/2,0); s.lineTo(0,h); s.closePath();
    const g=new THREE.ExtrudeGeometry(s,{depth:l,bevelEnabled:false}); g.translate(0,0,-l/2); g.rotateY(Math.PI/2);
    return this.add(g,cor,x,y,z,ry);
  }
  haste(a,b,r1,r2,cor,s=4){
    const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A),L=d.length();
    const g=new THREE.CylinderGeometry(r2,r1,L,s); g.rotateY(Math.PI/4); g.translate(0,L/2,0);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize()));
    return this.add(g,cor,...a);
  }
  fim(){
    const g=new THREE.BufferGeometry();
    g.setAttribute("position",new THREE.Float32BufferAttribute(this.p,3));
    g.setAttribute("normal",new THREE.Float32BufferAttribute(this.n,3));
    g.setAttribute("color",new THREE.Float32BufferAttribute(this.c,3));
    return g;
  }
}
const Q=Math.PI/4;
const MINIATURAS={
  eiffel(m){ const f="#b0683c",k="#8a4b2a";
    for(const [a,b] of [[1,1],[1,-1],[-1,1],[-1,-1]]){
      m.haste([a*.25,0,b*.25],[a*.185,.17,b*.185],.055,.046,f).haste([a*.185,.17,b*.185],[a*.14,.33,b*.14],.046,.04,f).haste([a*.12,.35,b*.12],[a*.068,.64,b*.068],.033,.025,f).caixa(.12,.03,.12,k,a*.25,0,b*.25); }
    m.caixa(.37,.035,.37,k,0,.325).caixa(.19,.03,.19,k,0,.63).haste([0,.66,0],[0,1.16,0],.085,.026,f).caixa(.075,.03,.075,k,0,1.15).cone(.02,.14,6,k,0,1.18);
    for(const y of [.43,.54]) m.caixa(.24-(y-.43)*.5,.012,.24-(y-.43)*.5,k,0,y);
    for(const r of [0,Math.PI/2]) for(const s of [1,-1]) m.add(new THREE.TorusGeometry(.135,.015,4,14,Math.PI),k,r?s*.2:0,.13,r?0:s*.2,r); },
  coliseu(m){ const w="#ecd5aa",e="#8d6f4b",N=30;
    m.tubo(.36,.36,.06,30,"#c9a877").tubo(.3,.3,.02,24,"#e9d9b8",0,.06);
    for(let i=0;i<N;i++){ const a=i/N*Math.PI*2, alto=i<19?3:2, x=Math.cos(a)*.52, z=Math.sin(a)*.44;
      for(let k=0;k<alto;k++){ m.caixa(.045,.15,.06,w,x,k*.17,z,-a); m.caixa(.04,.026,.115,w,x,k*.17+.145,z,-a); m.caixa(.02,.15,.09,e,x*.93,k*.17,z*.93,-a); } }
    for(let i=0;i<24;i++){ const a=i/24*Math.PI*2; m.caixa(.1,.2,.11,"#d9bf90",Math.cos(a)*.41,0,Math.sin(a)*.34,-a); } },
  bigben(m){ const w="#e3bf7c",t="#4f6f74";
    m.caixa(.2,.66,.2,w,-.3).caixa(.235,.19,.235,"#d3a95f",-.3,.6).caixa(.25,.03,.25,"#c2934a",-.3,.79).cone(.17,.22,4,t,-.3,.82,0,Q).cone(.02,.1,5,"#e8b93e",-.3,1.02);
    for(const [x,z,r] of [[0,.121,0],[0,-.121,0],[.121,0,Math.PI/2],[-.121,0,Math.PI/2]]){ m.add(new THREE.CylinderGeometry(.075,.075,.012,20),"#fffdf2",-.3+x,.695,z,r,Math.PI/2); m.add(new THREE.BoxGeometry(.01,.05,.014),"#1b2b30",-.3+x*1.03,.715,z*1.03,r); m.add(new THREE.BoxGeometry(.036,.01,.014),"#1b2b30",-.3+x*1.03+(r?0:.012),.695,z*1.03,r); }
    m.caixa(.72,.24,.24,w,.16).telhado(.72,.08,.24,t,.16,.24); for(let i=0;i<7;i++) for(const s of [1,-1]) m.cone(.022,.13,4,"#c2934a",-.14+i*.108,.24,s*.115,Q);
    m.caixa(.15,.44,.15,w,.5).cone(.03,.12,4,"#c2934a",.44,.44,.06,Q).cone(.03,.12,4,"#c2934a",.56,.44,-.06,Q).cone(.03,.12,4,"#c2934a",.56,.44,.06,Q).cone(.03,.12,4,"#c2934a",.44,.44,-.06,Q); },
  sagrada(m){ const w="#dcb98a",b="#c59d6b";
    m.caixa(.62,.24,.3,w).telhado(.62,.1,.3,b,0,.24);
    const T=(x,z,h,r,c)=>{ m.tubo(r*.75,r,h*.55,8,w,x,0,z).tubo(r*.26,r*.75,h*.38,8,b,x,h*.55,z).add(new THREE.OctahedronGeometry(r*.42),c,x,h*.97,z); };
    [-.24,-.08,.08,.24].forEach((x,i)=>{ const h=i%3?.72:.62; T(x*1.0,.19,h,.052,"#e0503c"); T(x,-.19,h,.052,"#f2c230"); });
    T(0,0,1.02,.09,"#ffffff"); T(-.17,0,.84,.06,"#3d8fb5"); T(.17,0,.84,.06,"#3d8fb5"); },
  brandenburgo(m){ const w="#e6d3ab",k="#cbb385";
    m.caixa(1.0,.04,.4,k); for(let i=0;i<6;i++) for(const z of [.13,-.13]){ m.tubo(.034,.04,.42,10,w,-.4+i*.16,.04,z); }
    for(let i=0;i<6;i++) m.caixa(.03,.42,.24,w,-.4+i*.16,.04);
    m.caixa(.96,.08,.36,w,0,.46).caixa(1.0,.025,.4,k,0,.54).caixa(.62,.13,.3,w,0,.565).caixa(.66,.02,.33,k,0,.695);
    const g="#3f8f7c"; m.caixa(.12,.07,.1,g,0,.715,-.04).tubo(.02,.03,.17,6,g,0,.76,-.04).add(new THREE.SphereGeometry(.024,6,5),g,0,.95,-.04);
    for(let i=0;i<4;i++) m.caixa(.028,.1,.11,g,-.09+i*.06,.715,.08).caixa(.024,.05,.04,g,-.09+i*.06,.79,.13); },
  belem(m){ const w="#f0e2c2",k="#d2bd92";
    m.tubo(.42,.46,.16,6,k,.14,0,0,.5).tubo(.44,.44,.05,6,w,.14,.16,0,.5);
    for(let i=0;i<6;i++){ const a=i*Math.PI/3+.5; m.tubo(.045,.045,.1,8,w,.14+Math.sin(a)*.42,.16,Math.cos(a)*.42).domo(.05,k,.14+Math.sin(a)*.42,.26,Math.cos(a)*.42,1.3,8); }
    m.caixa(.34,.62,.34,w,-.16).caixa(.42,.05,.42,k,-.16,.4).caixa(.38,.04,.38,k,-.16,.62).caixa(.24,.16,.24,w,-.16,.66).caixa(.28,.03,.28,k,-.16,.82);
    for(const [x,z] of [[1,1],[1,-1],[-1,1],[-1,-1]]) m.tubo(.05,.05,.12,8,w,-.16+x*.18,.6,z*.18).domo(.055,k,-.16+x*.18,.72,z*.18,1.3,8).tubo(.03,.03,.06,6,w,-.16+x*.12,.83,z*.12).domo(.032,k,-.16+x*.12,.89,z*.12,1.4,6); },
  partenon(m){ const w="#f3e6c8",k="#d6c193";
    m.caixa(1.1,.04,.66,k).caixa(1.04,.04,.6,w,0,.04).caixa(.98,.04,.54,k,0,.08).caixa(.7,.34,.3,"#cdb583",0,.12);
    for(let i=0;i<10;i++) for(const z of [.23,-.23]) m.tubo(.026,.034,.36,9,w,-.45+i*.1,.12,z);
    for(let i=1;i<5;i++) for(const x of [.45,-.45]) m.tubo(.026,.034,.36,9,w,x,.12,-.23+i*.092);
    m.caixa(1.0,.075,.55,w,0,.48).caixa(1.04,.02,.59,k,0,.555).telhado(1.03,.15,.58,"#e2cf9f",0,.575); },
  moinho(m){ const t="#a5512f";
    m.tubo(.3,.34,.16,8,"#c9b08a").tubo(.15,.26,.46,8,t,0,.16).tubo(.33,.33,.025,8,"#efe6d4",0,.2).domo(.17,"#2f4d49",0,.62,0,.95,8).caixa(.08,.14,.02,"#ffffff",0,.34,.215);
    m.add(new THREE.CylinderGeometry(.025,.025,.14,6),"#5b3a26",0,.68,.2,0,Math.PI/2);
    for(let i=0;i<4;i++){ const a=i*Math.PI/2+.42, x=Math.cos(a), y=Math.sin(a);
      m.haste([0,.68,.26],[x*.5,.68+y*.5,.26],.014,.011,"#4a2f20");
      m.add(new THREE.BoxGeometry(.38,.1,.012),"#fff6e2",x*.31-y*.055,.68+y*.31+x*.055,.265,0,0,a); } },
  duomo(m){ const w="#f6efe2",t="#c95b36",v="#5f8c78";
    m.caixa(.6,.3,.3,w,-.3).telhado(.6,.09,.3,t,-.3,.3).caixa(.605,.03,.31,v,-.3,.2).tubo(.33,.33,.34,8,w,.2,0,0,Math.PI/8).tubo(.335,.335,.03,8,v,.2,.24,0,Math.PI/8);
    m.tubo(.27,.28,.12,8,w,.2,.34,0,Math.PI/8).domo(.28,t,.2,.46,0,1.15,8);
    for(let i=0;i<8;i++){ const a=i*Math.PI/4; for(let k=0;k<5;k++){ const u=k/5*Math.PI/2,v2=(k+1)/5*Math.PI/2; m.haste([.2+Math.sin(a)*Math.cos(u)*.285,.46+Math.sin(u)*.325,Math.cos(a)*Math.cos(u)*.285],[.2+Math.sin(a)*Math.cos(v2)*.285,.46+Math.sin(v2)*.325,Math.cos(a)*Math.cos(v2)*.285],.012,.012,w); } }
    m.tubo(.05,.06,.1,8,w,.2,.77).cone(.05,.09,8,w,.2,.87).caixa(.14,.76,.14,w,-.56,0,.26).caixa(.16,.02,.16,v,-.56,.25,.26).caixa(.16,.02,.16,v,-.56,.5,.26).caixa(.17,.03,.17,t,-.56,.76,.26); },
  campanile(m){ const t="#b85c3b",w="#f4ead6",v="#4d9180";
    m.caixa(.2,.62,.2,t,-.28).caixa(.22,.14,.22,w,-.28,.62).caixa(.21,.06,.21,t,-.28,.76).cone(.15,.2,4,v,-.28,.82,0,Q).cone(.016,.07,5,"#eab63c",-.28,1.0);
    for(const x of [-.05,.05]) for(const s of [1,-1]) m.caixa(.03,.1,.012,"#4a3427",-.28+x,.64,s*.108).caixa(.012,.1,.03,"#4a3427",-.28+s*.108,.64,x);
    m.caixa(.56,.2,.42,w,.2).caixa(.58,.03,.44,"#d9c59a",.2,.2); m.domo(.13,v,.2,.23,0,1.15).domo(.085,v,.38,.23,.1,1.1).domo(.085,v,.02,.23,.1,1.1).domo(.085,v,.38,.23,-.1,1.1).domo(.085,v,.02,.23,-.1,1.1);
    for(let i=0;i<5;i++) m.caixa(.06,.12,.012,"#5a4030",-.02+i*.11,0,.213); },
  pisa(m){ const w="#fbf4e6",k="#dccfb2",g=new Molde();
    g.tubo(.17,.17,.16,18,w); for(let k2=0;k2<6;k2++){ const y=.16+k2*.115; g.tubo(.12,.12,.115,14,k,0,y).tubo(.18,.18,.018,18,w,0,y+.1); for(let i=0;i<14;i++){ const a=i/14*Math.PI*2; g.tubo(.011,.011,.1,5,w,Math.cos(a)*.16,y,Math.sin(a)*.16); } }
    g.tubo(.12,.12,.12,14,w,0,.85).tubo(.13,.13,.02,14,k,0,.96); const gg=g.fim(); m.p=[];
    gg.rotateZ(-.1); gg.translate(-.22,0,0); m.p.push(...gg.attributes.position.array); m.n=[...gg.attributes.normal.array]; m.c=[...gg.attributes.color.array];
    m.caixa(.5,.24,.2,w,.24).telhado(.5,.08,.2,"#9aa7a6",.24,.24).caixa(.2,.22,.4,w,.3).domo(.1,"#9aa7a6",.3,.3,0,1.3); },
  castelo(m){ const p="#d9c7a6",k="#b39c78",t="#b84c34";
    m.tubo(.36,.52,.24,9,"#93a263").tubo(.34,.38,.06,9,"#b7a07a",0,.22);
    m.caixa(.5,.2,.34,p,0,.27).caixa(.22,.42,.2,p,.04,.27,-.04).cone(.17,.18,4,t,.04,.69,-.04,Q);
    for(const [x,z,h] of [[-.26,.17,.32],[.26,.17,.32],[.26,-.17,.4],[-.26,-.17,.46]]) m.tubo(.075,.08,h,10,p,x,.24,z).tubo(.088,.088,.04,10,k,x,.24+h,z).cone(.09,.16,10,t,x,.28+h,z);
    for(let i=0;i<5;i++) m.caixa(.04,.035,.03,k,-.16+i*.08,.47,.16); m.caixa(.08,.12,.02,"#4d3626",0,.27,.171); },
  catedral(m){ const p="#cdbfa5",k="#a8977a",t="#5c7680";
    m.caixa(.62,.32,.24,p,.12).telhado(.62,.17,.25,t,.12,.32).caixa(.18,.32,.5,p,.24).telhado(.5,.17,.19,t,.24,.32,0,Math.PI/2);
    for(const z of [.12,-.12]){ m.caixa(.17,.54,.17,p,-.26,0,z).caixa(.18,.025,.18,k,-.26,.3,z).cone(.115,.4,8,k,-.26,.54,z).cone(.012,.06,4,"#e2b23f",-.26,.93,z); for(const a of [1,-1]) for(const b of [1,-1]) m.cone(.024,.12,4,k,-.26+a*.075,.54,z+b*.075,Q); }
    m.cone(.035,.26,6,t,.24,.46); m.add(new THREE.CylinderGeometry(.06,.06,.012,16),"#3a6ea5",-.35,.36,0,Math.PI/2,Math.PI/2); m.caixa(.012,.14,.08,"#4d3626",-.35,0,0);
    for(let i=0;i<4;i++) for(const s of [1,-1]) m.haste([-.06+i*.09,0,s*.2],[-.06+i*.09,.26,s*.12],.018,.012,k); },
  ponte(m){ const f="#5b6f78",k="#3f525b",p="#dcc49a";
    m.caixa(.1,.5,.16,p,-.5).caixa(.1,.5,.16,p,.5).caixa(.14,.05,.2,p,-.5,.5).caixa(.14,.05,.2,p,.5,.5).caixa(1.24,.028,.15,k,0,.5).caixa(.92,.024,.13,k,0,.1);
    for(const z of [.06,-.06]) for(let i=0;i<12;i++){ const u=i/12*Math.PI,v=(i+1)/12*Math.PI,P=a=>[-Math.cos(a)*.44,.1+Math.sin(a)*.36,z],R=a=>[-Math.cos(a)*.44,.06+Math.sin(a)*.3,z]; m.haste(P(u),P(v),.016,.016,f); if(i>0){ m.haste(R(u),R(v),.012,.012,f); m.haste(P(u),R(v),.007,.007,f); m.haste([P(u)[0],.5,z],P(u),.008,.008,f);} }
    m.caixa(1.3,.02,.5,"#59b9bf",0,-.01);
    [["#e4814f",-.62,.24],["#f0c25a",-.72,.3],["#e9ded0",.63,.26],["#c9604a",.74,.2]].forEach(([c,x,h])=>m.caixa(.1,h,.12,c,x,0,.2).telhado(.1,.06,.13,"#a94a30",x,h,.2)); },
  torre(m){ const p="#8f8069",k="#6b5e4c",t="#39474c";
    m.caixa(.26,.56,.24,p,-.22).caixa(.29,.03,.27,k,-.22,.34).caixa(.29,.04,.27,k,-.22,.56).add(new THREE.CylinderGeometry(.04,.18,.3,4),t,-.22,.75,0,Q);
    for(const [a,b] of [[1,1],[1,-1],[-1,1],[-1,-1]]) m.tubo(.03,.03,.1,6,p,-.22+a*.13,.58,b*.12).cone(.04,.16,6,t,-.22+a*.13,.68,b*.12); m.cone(.012,.09,4,"#e2b23f",-.22,.9);
    m.caixa(.1,.2,.26,"#2d2519",-.22,0,0); m.caixa(.82,.05,.17,p,.32,.17).caixa(.82,.035,.02,k,.32,.22,.08).caixa(.82,.035,.02,k,.32,.22,-.08);
    for(let i=0;i<4;i++) m.caixa(.07,.17,.19,p,.02+i*.21); for(let i=0;i<4;i++) for(const s of [1,-1]) m.tubo(.012,.018,.08,5,"#4a443a",.02+i*.21,.25,s*.08); m.caixa(.9,.02,.4,"#59b9bf",.34,-.01); },
  parlamento(m){ const w="#f1e3c6",t="#9c3f33",k="#d6bd8b";
    m.caixa(1.24,.2,.24,w).telhado(1.24,.1,.24,t,0,.2).caixa(.34,.34,.34,w); m.tubo(.15,.17,.12,12,w,0,.34).domo(.155,t,0,.46,0,1.35,12).cone(.03,.24,6,t,0,.66);
    for(let i=0;i<8;i++){ const a=i*Math.PI/4+Math.PI/8; m.cone(.016,.17,4,k,Math.cos(a)*.17,.34,Math.sin(a)*.17); }
    for(let i=0;i<11;i++) for(const s of [1,-1]){ const x=-.6+i*.12; if(Math.abs(x)>.16) m.cone(.014,.15,4,k,x,.2,s*.115); }
    for(const x of [-.4,.4]) for(const s of [1,-1]) m.caixa(.07,.34,.07,w,x,0,s*.1).cone(.05,.2,4,t,x,.34,s*.1,Q); m.caixa(1.3,.02,.24,"#59b9bf",0,-.01,.26); },
  mesquita(m){ const w="#e9c9b0",c="#7f98a3",k="#c98d73";
    m.caixa(.62,.24,.56,k).caixa(.44,.34,.42,w).domo(.235,c,0,.36,0,.95,18).tubo(.24,.24,.05,18,w,0,.33); for(const s of [1,-1]) m.domo(.17,c,s*.2,.24,0,.9).domo(.12,c,s*.19,.22,.18,.9).domo(.12,c,s*.19,.22,-.18,.9);
    m.cone(.012,.1,5,"#e8bd45",0,.58); for(const [x,z] of [[.4,.34],[.4,-.34],[-.4,.34],[-.4,-.34]]) m.tubo(.028,.034,.6,8,"#f5ead8",x,0,z).tubo(.045,.03,.03,8,w,x,.46,z).cone(.034,.2,8,c,x,.6,z).cone(.007,.07,4,"#e8bd45",x,.78,z); },
  cupula(m){ const w="#f7f2e6",k="#d9ceb4",c="#3f9184";
    m.caixa(.62,.05,.62,k).caixa(.46,.3,.46,w,0,.05).caixa(.5,.03,.5,k,0,.35); for(const r of [0,1,2,3]){ const a=r*Math.PI/2,s=Math.sin(a),o=Math.cos(a); for(let i=0;i<4;i++){ const u=-.12+i*.08; m.tubo(.02,.022,.26,8,w,s*.28+o*u,.05,o*.28-s*u); } m.telhado(.12,.09,.36,w,s*.25,.31,o*.25,a+Math.PI/2); }
    m.tubo(.15,.16,.14,14,w,0,.38).domo(.165,c,0,.52,0,1.2,14).tubo(.035,.04,.08,8,w,0,.7).cone(.035,.07,8,c,0,.78).cone(.008,.08,4,"#e8bd45",0,.84); for(const a of [1,-1]) for(const b of [1,-1]) m.tubo(.045,.045,.1,8,w,a*.18,.38,b*.18).domo(.05,c,a*.18,.48,b*.18,1.2,8); },
  palacio(m){ const w="#f3dfa9",t="#8d5a45",k="#fff7e3";
    m.caixa(1.2,.22,.24,w).telhado(1.2,.07,.24,t,0,.22).caixa(.26,.3,.3,w).caixa(.28,.03,.32,k,0,.3).telhado(.28,.09,.32,t,0,.33,0,Math.PI/2).caixa(.2,.26,.36,w,-.52).telhado(.36,.08,.2,t,-.52,.26,0,Math.PI/2).caixa(.2,.26,.36,w,.52).telhado(.36,.08,.2,t,.52,.26,0,Math.PI/2);
    for(let i=0;i<5;i++) m.tubo(.014,.016,.24,7,k,-.1+i*.05,.02,.17); for(let i=0;i<13;i++) if(Math.abs(i-6)>1) m.caixa(.03,.08,.01,"#6f8f99",-.48+i*.08,.08,.123);
    m.caixa(1.2,.02,.34,"#93b266",0,0,.36).tubo(.09,.09,.03,14,k,0,.01,.36).tubo(.075,.075,.032,14,"#59b9bf",0,.012,.36).cone(.02,.12,6,"#e4f7f6",0,.03,.36); },
  vila(m){ const T="#bb5133"; [["#f2d9a2",-.38,.12,.22],["#e98f5c",-.2,.18,.27],["#f6ecd9",.0,.2,.22],["#7fb0b5",.19,.17,.28],["#e9b64f",.38,.12,.23],["#f6ecd9",-.3,-.14,.25],["#d9705a",.32,-.16,.26]].forEach(([c,x,z,h],i)=>{ m.caixa(.16,h,.15,c,x,0,z).telhado(.17,.1,.17,T,x,h,z,i%2?Math.PI/2:0).caixa(.03,.05,.01,"#4d5c60",x-.035,h*.5,z+.077).caixa(.03,.05,.01,"#4d5c60",x+.035,h*.5,z+.077); });
    m.caixa(.15,.5,.15,"#fff6e3",.02,0,-.16).cone(.115,.36,4,"#3c7f77",.02,.5,-.16,Q).cone(.01,.07,4,"#e8bd45",.02,.85,-.16).caixa(.32,.24,.17,"#fff6e3",.1,0,-.16).telhado(.34,.11,.19,T,.1,.24,-.16); },
  trem(m){ const v="#ff4b33",w="#ffffff";
    m.caixa(.2,.2,.92,w,0,.06,-.1).add(new THREE.CylinderGeometry(.03,.142,.36,4,1),w,0,.16,.54,0,Math.PI/2,0).caixa(.205,.07,.9,v,0,.06,-.1).caixa(.207,.05,.8,"#17333b",0,.17,-.12).caixa(.14,.03,.86,"#c9d3d4",0,.26,-.1);
    m.caixa(.2,.2,.8,w,0,.06,-1.0).caixa(.205,.07,.8,v,0,.06,-1.0).caixa(.207,.05,.72,"#17333b",0,.17,-1.0).caixa(.2,.2,.8,w,0,.06,-1.84).caixa(.205,.07,.8,v,0,.06,-1.84).caixa(.207,.05,.72,"#17333b",0,.17,-1.84).caixa(.1,.12,1.9,"#17333b",0,.08,-.95); },
  aviao(m){ const w="#ffffff",v="#ff4b33";
    m.add(new THREE.CylinderGeometry(.1,.1,1.0,12),w,0,.2,0,0,Math.PI/2).add(new THREE.SphereGeometry(.1,12,8),w,0,.2,.5,0,0,0,1,1,1.7).add(new THREE.CylinderGeometry(.03,.1,.36,12),w,0,.22,-.66,0,-Math.PI/2);
    for(const s of [1,-1]){ const a=new THREE.Shape(); a.moveTo(0,.16); a.lineTo(s*.74,-.26); a.lineTo(s*.74,-.36); a.lineTo(0,-.14); a.closePath(); const g=new THREE.ExtrudeGeometry(a,{depth:.02,bevelEnabled:false}); g.rotateX(Math.PI/2); m.add(g,"#e9f0f0",0,.18,.06);
      const b=new THREE.Shape(); b.moveTo(0,.08); b.lineTo(s*.28,-.1); b.lineTo(s*.28,-.16); b.lineTo(0,-.08); b.closePath(); const h=new THREE.ExtrudeGeometry(b,{depth:.016,bevelEnabled:false}); h.rotateX(Math.PI/2); m.add(h,"#e9f0f0",0,.24,-.68); m.add(new THREE.CylinderGeometry(.04,.036,.16,8),v,s*.27,.12,.06,0,Math.PI/2); }
    const c=new THREE.Shape(); c.moveTo(-.56,0); c.lineTo(-.84,0); c.lineTo(-.9,.3); c.lineTo(-.76,.3); c.closePath(); const k=new THREE.ExtrudeGeometry(c,{depth:.02,bevelEnabled:false}); k.rotateY(-Math.PI/2); m.add(k,v,.01,.26,0); m.caixa(.205,.022,.86,v,0,.17,0); }
};
function miniatura(nome){ const m=new Molde(); (MINIATURAS[nome]||MINIATURAS.vila)(m); return m.fim(); }
