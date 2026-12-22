// Dados da viagem sem login. A chave fica no link (depois do #) e nunca vai para o servidor.
// Tudo é cifrado no aparelho antes de sair, e fica guardado aqui para abrir sem internet.
self.Nuvem=(()=>{
  const C=self.NUVEM_CONFIG||{}, D=new Map(), idDe=new Map(), fila=new Map(), ouv=new Set(); let chave="",sala="",kc,kh,cursor=0,sinc=false,rodando=false,denovo=false,bd=null,rede="",avisaRede=()=>{};
  const te=new TextEncoder(),td=new TextDecoder(),sub=()=>crypto.subtle, local=p=>p.startsWith("data/users/");
  const b64=u=>{ let s=""; for(let i=0;i<u.length;i+=32768) s+=String.fromCharCode(...u.subarray(i,i+32768)); return btoa(s); }, de64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)), url64=u=>b64(u).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
  const doLink=t=>/#([A-Za-z0-9_-]{22})(?![A-Za-z0-9_-])/.exec(t||"")?.[1]||"";
  const guarda=(k,v)=>{ try{ if(v!==undefined) localStorage.setItem(k,v); return localStorage.getItem(k); }catch(e){ return null; } };
  async function chaves(){ const m=await sub().importKey("raw",te.encode(chave),"HKDF",false,["deriveBits","deriveKey"]),p=i=>({name:"HKDF",hash:"SHA-256",salt:te.encode("rota-europa"),info:te.encode(i)});
    kc=await sub().deriveKey(p("dados"),m,{name:"AES-GCM",length:256},false,["encrypt","decrypt"]); kh=await sub().importKey("raw",await sub().deriveBits(p("nomes"),m,256),{name:"HMAC",hash:"SHA-256"},false,["sign"]); sala=await nome("sala"); }
  const nome=async p=>url64(new Uint8Array(await sub().sign("HMAC",kh,te.encode(p))).subarray(0,18));
  async function cifra(o){ const iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await sub().encrypt({name:"AES-GCM",iv},kc,te.encode(JSON.stringify(o)))),u=new Uint8Array(12+c.length); u.set(iv); u.set(c,12); return b64(u); }
  async function decifra(s){ const u=de64(s); return JSON.parse(td.decode(await sub().decrypt({name:"AES-GCM",iv:u.subarray(0,12)},kc,u.subarray(12)))); }

  // guardado no aparelho
  const abreBd=()=>new Promise(r=>{ try{ const q=indexedDB.open("rota-"+sala,1); q.onupgradeneeded=()=>{ q.result.createObjectStore("docs"); q.result.createObjectStore("fila"); q.result.createObjectStore("meta"); }; q.onsuccess=()=>r(q.result); q.onerror=q.onblocked=()=>r(null); }catch(e){ r(null); } });
  const grava=l=>new Promise(r=>{ if(!bd) return r(); try{ const t=bd.transaction(["docs","fila","meta"],"readwrite"); for(const [s,k,v] of l) v===undefined?t.objectStore(s).delete(k):t.objectStore(s).put(v,k); t.oncomplete=t.onerror=t.onabort=()=>r(); }catch(e){ r(); } });
  const tudo=s=>new Promise(r=>{ if(!bd) return r([]); const o=bd.transaction(s).objectStore(s),k=o.getAllKeys(),v=o.getAll(); v.onsuccess=()=>r(k.result.map((x,i)=>[x,v.result[i]])); v.onerror=()=>r([]); });

  async function rpc(f,corpo){ const c=new AbortController(),t=setTimeout(()=>c.abort(),20000); try{ const r=await fetch(C.url+"/rest/v1/rpc/"+f,{method:"POST",signal:c.signal,cache:"no-store",headers:{apikey:C.chave,...(/^ey/.test(C.chave)?{authorization:"Bearer "+C.chave}:{}),"content-type":"application/json"},body:JSON.stringify(corpo)}); if(!r.ok){ const e=await r.text(); throw Object.assign(new Error(/sala_desconhecida/.test(e)?"chave":"http"),{status:r.status}); } return await r.json(); } finally{ clearTimeout(t); } }
  const toca=()=>ouv.forEach(f=>f()), muda=e=>{ if(e!==rede){ rede=e; avisaRede(e); } };
  async function sincroniza(){ if(rodando){ denovo=true; return; } rodando=true; try{ do{ denovo=false; await envia(); await recebe(); } while(denovo); muda("ok"); if(!sinc){ sinc=true; toca(); } } catch(e){ if(e.message==="chave"){ muda("chave"); } else { muda("sem"); if(D.size&&!sinc) toca(); } } finally{ rodando=false; } }
  async function envia(){ while(fila.size){ const lote=[]; let n=0; for(const [p,m] of fila){ if(lote.length&&(lote.length>=100||n>300000)) break; const d=m.v===null?null:await cifra({p,v:m.v}); lote.push([p,m,{i:await nome(p),d}]); n+=d?.length||0; } await rpc("rota_gravar",{p_sala:sala,p_itens:lote.map(l=>l[2])}); const l2=[]; for(const [p,m] of lote) if(fila.get(p)===m){ fila.delete(p); l2.push(["fila",p,undefined]); } await grava(l2); } }
  async function recebe(){ for(;;){ const r=await rpc("rota_ler",{p_sala:sala,p_desde:cursor}); if(r.vazia&&!D.size&&C.semente){ const s=await fetch(C.semente).then(x=>x.json()); const o=await decifra(s.d); const l=[]; for(const [p,v] of Object.entries(o)){ D.set(p,v); const m={v}; fila.set(p,m); l.push(["docs",p,v],["fila",p,m]); } await grava(l); toca(); return envia(); }
      const l=[]; for(const x of r.linhas){ cursor=Math.max(cursor,x.s); if(x.x){ const p=idDe.get(x.i)||await acha(x.i); if(p&&!fila.has(p)){ D.delete(p); l.push(["docs",p,undefined]); } continue; } try{ const {p,v}=await decifra(x.d); idDe.set(x.i,p); if(!fila.has(p)){ D.set(p,v); l.push(["docs",p,v]); } }catch(e){} } l.push(["meta","cursor",cursor]); await grava(l); if(r.linhas.length) toca(); if(!r.mais) return; } }
  async function acha(i){ for(const p of D.keys()) if(!local(p)){ const n=await nome(p); idDe.set(n,p); if(n===i) return p; } }

  const copia=v=>JSON.parse(JSON.stringify(v)), foto=p=>({id:p.slice(p.lastIndexOf("/")+1),exists:D.has(p),data:()=>D.get(p),metadata:{fromCache:!sinc}});
  async function poe(p,v){ if(v===null) D.delete(p); else D.set(p,v); const l=[["docs",p,v===null?undefined:v]]; if(!local(p)){ const m={v}; fila.set(p,m); l.push(["fila",p,m]); } toca(); await grava(l); if(!local(p)) sincroniza(); }
  const ouve=(le,f)=>{ let a; const g=()=>{ const s=le(); const k=JSON.stringify([s.docs?s.docs.map(d=>[d.id,d.data()]):s.data(),s.metadata]); if(k!==a){ a=k; f(s); } }; ouv.add(g); queueMicrotask(g); return ()=>ouv.delete(g); };
  const db={doc:p=>({get:async()=>foto(p),set:v=>poe(p,copia(v)),update:async v=>{ if(!D.has(p)) throw {code:"invalid_argument"}; return poe(p,{...D.get(p),...copia(v)}); },delete:()=>poe(p,null),onSnapshot:f=>ouve(()=>foto(p),f)}),
    collection:c=>({onSnapshot:f=>ouve(()=>({docs:[...D.keys()].filter(k=>k.startsWith(c+"/")&&k.indexOf("/",c.length+1)<0).sort().map(foto),metadata:{fromCache:!sinc}}),f)})};

  async function abre(){ chave=doLink(location.hash)||guarda("rota-chave")||""; if(!chave||!C.url) throw new Error("chave"); guarda("rota-chave",chave); if(location.hash!=="#"+chave) history.replaceState(null,"","#"+chave); await chaves(); bd=await abreBd(); for(const [p,v] of await tudo("docs")) D.set(p,v); for(const [p,m] of await tudo("fila")) fila.set(p,m); cursor=(await tudo("meta")).find(x=>x[0]==="cursor")?.[1]||0;
    navigator.storage?.persist?.().catch(()=>{}); sincroniza(); const volta=()=>{ if(!document.hidden) sincroniza(); }; addEventListener("online",volta); addEventListener("offline",()=>muda("sem")); addEventListener("focus",volta); document.addEventListener("visibilitychange",volta); setInterval(volta,C.ritmo||6000); }
  addEventListener("hashchange",()=>{ const k=doLink(location.hash); if(k&&k!==chave){ guarda("rota-chave",k); location.reload(); } });
  return {db,abre,link:()=>location.origin+location.pathname+"#"+chave,pendentes:()=>fila.size,aoMudar:f=>{ avisaRede=f; if(rede) f(rede); },usaLink(t){ const k=doLink(t)||(/^[A-Za-z0-9_-]{22}$/.test(t.trim())?t.trim():""); if(!k) return false; guarda("rota-chave",k); location.hash=k; location.reload(); return true; },_:{cifra,decifra,nome,async prepara(k){ chave=k; await chaves(); return sala; }}}; })();
