/* ===== CONFIGURAÇÃO: senhas de acesso à área do curso =====
   Troque as senhas aqui. Quem digitar a senha de "aluno" entra na área do estudante;
   quem digitar a de "professor" entra na área do professor. */
const SENHAS = { aluno: "aluno2026", professor: "professor2026" };

/* Os vídeos tocam dentro da página quando o site está hospedado (http/https).
   Na prévia do Claude e ao abrir o arquivo direto do computador, abrem no YouTube. */
const EMBED = (typeof window.MONUEM_EMBED === "boolean") ? window.MONUEM_EMBED
  : (/^https?:$/.test(location.protocol) && !/claude|anthropic/i.test(location.hostname) && location.hostname !== "");

/* Ícones (traço fino, estilo Lucide) */
const ICONS = {
  globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 0 20M12 2a15.3 15.3 0 0 0 0 20"/>',
  home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
  layers:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
  video:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m10 9 5 3-5 3z"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  cap:'<path d="M22 10 12 5 2 10l10 5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/><path d="M22 10v6"/>',
  presentation:'<path d="M2 3h20"/><path d="M4 3v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3"/><path d="m8 21 4-5 4 5"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowL:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
  repeat:'<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  landmark:'<path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2l9 5H3z"/>',
  calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  mic:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5"/>',
  ear:'<path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0"/><path d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4"/>',
  handshake:'<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a1 1 0 1 1-3-3l2.8-2.8a5.8 5.8 0 0 1 7.1-.9l.5.3a2 2 0 0 0 1.4.3L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  bulb:'<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
  file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  book:'<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
  compass:'<circle cx="12" cy="12" r="10"/><path d="m16.2 7.8-2.1 6.3-6.3 2.1 2.1-6.3z"/>',
  scale:'<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',
  gavel:'<path d="m14 13-7.5 7.5a2.1 2.1 0 0 1-3-3L11 10"/><path d="m16 16 6-6M8 8l6-6M9 7l8 8M21 11l-8-8"/>',
  users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  circleCheck:'<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  unlock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/>',
  key:'<circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.3-9.3M17 6l3 3M14.5 8.5l2 2"/>',
  eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff:'<path d="M10.7 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-2.2 3.2M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2M2 2l20 20"/>',
  logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  alert:'<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
  text:'<path d="M4 6h16M4 12h16M4 18h10"/>',
  hash:'<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>',
  play:'<circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4z"/>',
  award:'<circle cx="12" cy="9" r="6"/><path d="M8.2 13.6 7 22l5-3 5 3-1.2-8.4"/>',
  x:'<path d="M18 6 6 18M6 6l12 12"/>',
  redo:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'
};
const ic = n => `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]||""}</svg>`;
function fillIcons(root){ (root||document).querySelectorAll("i[data-ic]").forEach(el=>{ el.innerHTML = ic(el.dataset.ic); }); }
function setIcon(el, n){ if(el){ el.dataset.ic = n; el.innerHTML = ic(n); } }
const MODCOL = {1:"#3563e9",2:"#c46a00",3:"#0f8a74",4:"#7c4ddb",5:"#0b7fb8",6:"#c0365e",7:"#2e8540"};
const MODIC = {1:"compass",2:"bulb",3:"calendar",4:"landmark",5:"globe",6:"gavel",7:"users"};
fillIcons();

const TONES = ["#0a6fc2","#0f8a7a","#7b4bd0","#c2410c","#0e7490","#b4236b","#3f7e44"];
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const playSvg = '<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="#fff"/></svg>';
const wmSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';

function player(v, compact){
  const url = "https://www.youtube.com/watch?v=" + v.id;
  return `<figure class="yt${compact?" yt-compact":""}">
    <a class="yt-frame" href="${url}" target="_blank" rel="noopener" data-id="${v.id}" data-t="${esc(v.t)}" style="--m:${v.tone}" aria-label="Assistir: ${esc(v.t)}">
      <div class="yt-poster"><small>Módulo ${v.mod}</small><b>${esc(v.t)}</b></div>
      <img class="yt-thumb" src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="" loading="lazy" referrerpolicy="no-referrer">
      <div class="yt-top"><span class="yt-av">MO</span><span>${esc(v.t)}</span></div>
      <span class="yt-play">${playSvg}</span>
      <span class="yt-wm">${wmSvg}Assistir no YouTube</span>
    </a>
    <figcaption class="yt-cap"><span class="yt-av">MO</span><div><b>${esc(v.t)}</b><small>${compact ? esc("Módulo "+v.mod+" · "+v.modTitle) : esc(v.d)}</small></div></figcaption>
  </figure>`;
}
/* Player do YouTube: toca dentro do card usando o player oficial (IFrame API) */
let ytApi = null;
const players = [];
function loadYT(){
  if(ytApi) return ytApi;
  ytApi = new Promise((res, rej)=>{
    if(window.YT && window.YT.Player) return res(window.YT);
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = ()=>{ prev && prev(); res(window.YT); };
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api"; s.async = true;
    s.onerror = ()=>rej(new Error("api"));
    document.head.appendChild(s);
    setTimeout(()=>rej(new Error("timeout")), 9000);
  });
  ytApi.catch(()=>{ ytApi = null; });
  return ytApi;
}
function pauseOthers(except){
  players.forEach(p=>{ if(p!==except){ try{ if(p.getPlayerState && p.getPlayerState()===1) p.pauseVideo(); }catch(e){} } });
}
function ytFallback(box, id, t, msg){
  const url = "https://www.youtube.com/watch?v="+id;
  box.innerHTML = `<div class="yt-fallback"><p>${msg}</p><a class="btn btn-primary" href="${url}" target="_blank" rel="noopener">Assistir no YouTube ${ic("arrow")}</a></div>`;
}
function playInline(a){
  const id = a.dataset.id, t = a.dataset.t;
  const box = document.createElement("div");
  box.className = "yt-frame yt-live"; box.style.cssText = a.style.cssText;
  box.innerHTML = `<div class="yt-loading"><span class="spin"></span>Carregando vídeo…</div><div class="yt-slot"></div>`;
  a.replaceWith(box);
  const slot = box.querySelector(".yt-slot");
  loadYT().then(YT=>{
    const p = new YT.Player(slot, {
      videoId: id,
      host: "https://www.youtube-nocookie.com",
      playerVars: {autoplay:1, rel:0, playsinline:1, modestbranding:1, origin: location.origin},
      events: {
        onReady: e=>{ box.querySelector(".yt-loading")?.remove(); try{ e.target.playVideo(); }catch(err){} },
        onStateChange: e=>{ if(e.data===1) pauseOthers(p); },
        onError: e=>{
          const blocked = [101,150,153].includes(e.data);
          ytFallback(box, id, t, blocked ? "O autor deste vídeo não permite que ele seja reproduzido fora do YouTube." : "Não foi possível carregar o vídeo aqui.");
        }
      }
    });
    players.push(p);
  }).catch(()=>{
    box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1" title="${t}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
  });
}
function wire(root){
  root.querySelectorAll("img.yt-thumb").forEach(img=>{
    const drop = ()=>img.remove();
    img.addEventListener("error", drop);
    img.addEventListener("load", ()=>{ if(img.naturalWidth < 200) drop(); else img.closest(".yt-frame")?.classList.add("has-thumb"); });
    if(img.complete && img.naturalWidth === 0) drop();
  });
  if(!EMBED) return;
  root.querySelectorAll("a.yt-frame").forEach(a=>{
    a.setAttribute("aria-label", "Reproduzir: " + a.dataset.t);
    a.querySelector(".yt-wm")?.remove();
    a.addEventListener("click", e=>{ e.preventDefault(); playInline(a); });
  });
}

/* Módulos e vídeos */
const mods = [...document.querySelectorAll(".mod")];
const lib = [];
mods.forEach(m=>{
  const n = m.dataset.mod;
  m.querySelectorAll(".video").forEach(el=>{
    const v = {mod:n, modTitle:m.dataset.title, id:el.dataset.yt, t:el.dataset.t, d:el.dataset.d, tone:MODCOL[n]};
    lib.push(v);
    el.outerHTML = player(v,false);
  });
});
wire(document.getElementById("modHost"));
mods.forEach(m=>{ const n=+m.dataset.mod; m.style.setProperty("--m", MODCOL[n]); const eb=m.querySelector(".mod-head .eyebrow"); eb.innerHTML = `<span class="mc-ic">${ic(MODIC[n])}</span>Módulo ${n} de ${mods.length}`; });

/* Player em destaque na página principal */
(()=>{ const hp=document.getElementById("homePlayer"); hp.innerHTML = player(lib[0],false).replace("<figcaption","<figcaption hidden"); wire(hp); })();

/* Faixa ODS e grade de ODS */
const ODS = [
 ["Erradicação da pobreza","#E5243B"],["Fome zero e agricultura sustentável","#B8961F"],["Saúde e bem-estar","#4C9F38"],
 ["Educação de qualidade","#C5192D"],["Igualdade de gênero","#E5361F"],["Água potável e saneamento","#1C8FB6"],
 ["Energia limpa e acessível","#B98A00"],["Trabalho decente e crescimento econômico","#A21942"],["Indústria, inovação e infraestrutura","#D9531B"],
 ["Redução das desigualdades","#DD1367"],["Cidades e comunidades sustentáveis","#CF7F0A"],["Consumo e produção responsáveis","#A47A20"],
 ["Ação contra a mudança global do clima","#3F7E44"],["Vida na água","#0A87C6"],["Vida terrestre","#3C9A2E"],
 ["Paz, justiça e instituições eficazes","#00689D"],["Parcerias e meios de implementação","#19486A"]
];
document.querySelectorAll("[data-ods]").forEach(el=>el.innerHTML = ODS.map(o=>`<i style="background:${o[1]}"></i>`).join(""));
document.getElementById("odsGrid").innerHTML = ODS.map((o,i)=>`<div class="ods-item" style="background:${o[1]}"><b>${i+1}</b><span>${o[0]}</span></div>`).join("");

/* Expressões diplomáticas */
const EXPR = [["Sugerir fortemente","Recomendar ou encorajar, sem soar impositivo."],["Receio","Expressar preocupação de forma respeitosa."],["Consternação","Mostrar desagrado, tristeza ou choque."],["Exortar","Encorajar ou urgir uma ação."],["Manter-se vigilante","Permanecer atento a uma situação."],["Reiterar preocupação","Enfatizar uma preocupação já manifestada."],["Faz-se mister","Indicar que algo é imprescindível ou necessário."],["Deplorar","Condenar ou lamentar um evento ou situação."],["Reafirmar apoio","Reforçar um apoio já manifestado."],["Considerar inaceitável","Rejeitar ou criticar diplomaticamente."],["Instar","Solicitar com urgência, aumentando a ênfase."],["Procurar consenso","Negociar para encontrar um acordo."],["Comprometer-se","Assumir uma responsabilidade ou obrigação."],["Manifestar apreensão","Expressar preocupação de forma sutil."],["Solicitar cordialmente","Fazer um pedido gentil e respeitoso."],["À luz de","Justificar uma avaliação ou decisão."],["Expressar satisfação","Demonstrar contentamento ou aprovação."],["Esclarecer","Explicar ou elucidar um assunto."],["Lamentar profundamente","Mostrar grande tristeza ou pesar."],["Tomar medidas apropriadas","Adotar ações ou procedimentos específicos."]];
document.getElementById("expr").innerHTML = EXPR.map(e=>`<tr><td>${e[0]}</td><td>${e[1]}</td></tr>`).join("");

/* Progresso (fica salvo só neste navegador) */
let seen = new Set();
try{ seen = new Set(JSON.parse(localStorage.getItem("monuem-seen")||"[]")); }catch(e){}
function saveSeen(){ try{ localStorage.setItem("monuem-seen", JSON.stringify([...seen])); }catch(e){} }

/* Exercícios: as perguntas ficam no HTML, dentro de <section class="practice"> de cada módulo */
let quiz = {};
try{ quiz = JSON.parse(localStorage.getItem("monuem-quiz")||"{}") || {}; }catch(e){}
function saveQuiz(){ try{ localStorage.setItem("monuem-quiz", JSON.stringify(quiz)); }catch(e){} }
const QDATA = {};
const qTotal = n => (QDATA[n]||[]).length;
const qAnswered = n => Object.keys(quiz[n]||{}).length;
const qDone = n => qTotal(n)>0 && qAnswered(n) >= qTotal(n);
const qScore = n => (QDATA[n]||[]).filter((q,i)=>quiz[n] && quiz[n][i]===q.ok).length;
const modDone = n => seen.has(String(n)) && qDone(String(n));
const doneCount = () => mods.filter(m=>modDone(m.dataset.mod)).length;
const allDone = () => doneCount() === mods.length;
let curMod = null;

mods.forEach(m=>{
  const n = m.dataset.mod, sec = m.querySelector(".practice"); if(!sec) return;
  QDATA[n] = [];
  sec.style.setProperty("--m", MODCOL[n]);
  sec.querySelector(".practice-head")?.insertAdjacentHTML("afterbegin", `<span class="mc-ic">${ic("target")}</span>`);
  sec.querySelectorAll(".q").forEach((q,qi)=>{
    const text = q.querySelector("p")?.innerHTML || "";
    const opts = [...q.querySelectorAll("li")].map(li=>li.innerHTML);
    QDATA[n].push({ok:+q.dataset.ok, why:q.querySelector("small")?.innerHTML || ""});
    q.dataset.i = qi;
    q.innerHTML = `<p class="q-t"><span class="q-n">${qi+1}</span><span>${text}</span></p>
      <div class="q-opts" role="group" aria-label="Alternativas da pergunta ${qi+1}">${opts.map((o,oi)=>`<button type="button" class="q-o" data-o="${oi+1}"><span class="q-l">${"ABCDE"[oi]}</span><span>${o}</span></button>`).join("")}</div>
      <div class="q-fb" role="status" aria-live="polite"></div>`;
  });
  sec.insertAdjacentHTML("beforeend", `<div class="practice-foot"></div>`);
  sec.addEventListener("click", e=>{
    const b = e.target.closest(".q-o");
    if(b && !b.disabled){
      const qi = +b.closest(".q").dataset.i;
      quiz[n] = quiz[n] || {}; quiz[n][qi] = +b.dataset.o; saveQuiz();
      paintQuiz(n); renderNav(curMod);
      return;
    }
    if(e.target.closest("[data-redo]")){
      delete quiz[n]; saveQuiz(); paintQuiz(n); renderNav(curMod);
      sec.scrollIntoView({block:"start"});
    }
  });
  paintQuiz(n);
});
function paintQuiz(n){
  const m = mods.find(x=>x.dataset.mod===n), sec = m && m.querySelector(".practice"); if(!sec) return;
  const ans = quiz[n] || {};
  sec.querySelectorAll(".q").forEach(q=>{
    const qi = +q.dataset.i, d = QDATA[n][qi], a = ans[qi];
    q.classList.toggle("answered", !!a);
    q.querySelectorAll(".q-o").forEach(b=>{
      const o = +b.dataset.o;
      b.disabled = !!a;
      b.classList.toggle("right", !!a && o===d.ok);
      b.classList.toggle("wrong", !!a && o===a && a!==d.ok);
      b.classList.toggle("dim", !!a && o!==d.ok && o!==a);
    });
    const fb = q.querySelector(".q-fb");
    fb.innerHTML = a ? `<b class="${a===d.ok?"ok":"no"}">${a===d.ok?"Isso mesmo.":"Não é essa. A resposta certa está marcada em verde."}</b> ${d.why}` : "";
  });
  const foot = sec.querySelector(".practice-foot"), tot = qTotal(n), done = qAnswered(n);
  if(done >= tot){
    const last = allDone();
    foot.innerHTML = `<p><span class="pf-ic">${ic("circleCheck")}</span><span><b>Você acertou ${qScore(n)} de ${tot}.</b> ${seen.has(n)?"Módulo concluído.":""}</span></p>
      <div class="pf-btns">${last?`<a class="btn btn-primary" href="#certificado"><i data-ic="award"></i>Emitir o certificado</a>`:""}<button type="button" class="btn btn-line" data-redo><i data-ic="redo"></i>Refazer exercícios</button></div>`;
    fillIcons(foot);
  } else {
    foot.innerHTML = `<p class="pf-muted">${done} de ${tot} respondidas. Responda a todas para concluir o módulo.</p>`;
  }
}

const rail = document.getElementById("rail");
const cards = document.getElementById("modCards");
const check = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
function renderNav(cur){
  rail.innerHTML = mods.map(m=>{
    const n = m.dataset.mod, s = modDone(n);
    return `<a href="#m${n}" data-m="${n}" style="--m:${MODCOL[n]}" class="${n===cur?"on":""}"><span class="n">${ic(MODIC[n])}</span><span class="t">${n}. ${m.dataset.title}</span>${s?`<span class="st" title="Concluído">${ic("circleCheck")}</span>`:""}</a>`;
  }).join("");
  cards.innerHTML = mods.map(m=>{
    const n = m.dataset.mod, nv = m.querySelectorAll(".yt").length;
    const rec = role && ROLES[role].rec.includes(+n);
    return `<a class="modcard" href="#m${n}" style="--m:${MODCOL[n]}"><span class="mc-top"><span class="mc-ic">${ic(MODIC[n])}</span>${rec?`<span class="rec">Para você</span>`:""}</span><span class="mc-n">Módulo ${n}</span><h3>${m.dataset.title}</h3><p>${m.dataset.sum}</p><span class="meta"><span>${ic("video").replace("<svg","<svg width=\"14\" height=\"14\"")}${nv} ${nv===1?"vídeo":"vídeos"}</span>${modDone(n)?`<span class="seen">${sm14("circleCheck")}Concluído</span>`:seen.has(n)?`<span class="todo">${sm14("target")}Faltam os exercícios</span>`:`<span>${sm14("arrow")}</span>`}</span></a>`;
  }).join("");
  const dc = doneCount(), tot = mods.length;
  document.getElementById("progTxt").textContent = `${dc} de ${tot}`;
  document.getElementById("progBar").style.width = (dc/tot*100)+"%";
  document.getElementById("railCertSt").textContent = dc===tot ? "Liberado" : `${dc}/${tot}`;
  document.getElementById("railCert").classList.toggle("ready", dc===tot);
  document.getElementById("railCert").classList.toggle("on", cur==="cert");
  const strip = document.getElementById("certStrip");
  strip.innerHTML = `<span class="cs-ic">${ic("award")}</span>
    <div class="cs-txt"><b>${dc===tot?"Curso concluído. Seu certificado está liberado.":"Certificado de conclusão"}</b>
      <span>${dc===tot?"Escreva seu nome e salve o certificado em PDF.":`Conclua os 7 módulos (conteúdo e exercícios) para emitir. Você já concluiu ${dc} de ${tot}.`}</span>
      <div class="bar"><i style="width:${dc/tot*100}%"></i></div></div>
    <a class="btn ${dc===tot?"btn-primary":"btn-line"}" href="#certificado">${ic("award")}${dc===tot?"Emitir certificado":"Ver o que falta"}</a>`;
}
const sm14 = n => ic(n).replace("<svg","<svg width=\"14\" height=\"14\"");

/* Videoteca */
const filters = document.getElementById("filters");
const libEl = document.getElementById("videoLib");
filters.innerHTML = `<button class="fbtn" data-f="all" aria-pressed="true">Todos (${lib.length})</button>` +
  mods.map(m=>`<button class="fbtn" data-f="${m.dataset.mod}" aria-pressed="false">${m.dataset.mod}. ${m.dataset.title}</button>`).join("");
function renderLib(f){
  libEl.innerHTML = lib.filter(v=>f==="all"||v.mod===f).map(v=>player(v,true)).join("");
  wire(libEl);
}
filters.addEventListener("click", e=>{
  const b = e.target.closest(".fbtn"); if(!b) return;
  filters.querySelectorAll(".fbtn").forEach(x=>x.setAttribute("aria-pressed", x===b));
  renderLib(b.dataset.f);
});
renderLib("all");

/* Videoaulas para usar em sala (playlist do YouTube) */
(()=>{
  const pl = document.getElementById("playlist"); if(!pl) return;
  const id = pl.dataset.list, t = pl.dataset.t || "Videoaulas", sub = pl.dataset.sub || "Playlist";
  const url = "https://www.youtube.com/playlist?list=" + id;
  pl.innerHTML = `<figure class="yt"><a class="yt-frame pl-frame" href="${url}" target="_blank" rel="noopener" style="--m:#7c4ddb" aria-label="Abrir a playlist: ${esc(t)}">
    <div class="yt-poster"><small>${esc(sub)}</small><b>${esc(t)}</b></div>
    <span class="pl-count">${ic("layers")}10 aulas</span>
    <span class="yt-play">${playSvg}</span><span class="yt-wm">${wmSvg}Assistir no YouTube</span></a></figure>`;
  if(!EMBED) return;
  const a = pl.querySelector("a"); a.querySelector(".yt-wm")?.remove();
  a.addEventListener("click", e=>{
    e.preventDefault(); pauseOthers(null);
    const box = document.createElement("div"); box.className = "yt-frame yt-live";
    box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/videoseries?list=${id}&autoplay=1&rel=0&playsinline=1" title="${esc(t)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
    a.replaceWith(box);
  });
})();

/* Aviso para entrar: aparece uma vez, quando alguém sem login abre um vídeo da página inicial */
let toastEl = null, toastTimer = 0;
function hideToast(){ if(toastEl){ toastEl.remove(); toastEl = null; } clearTimeout(toastTimer); }
function showToast(){
  hideToast();
  toastEl = document.createElement("div");
  toastEl.className = "toast"; toastEl.setAttribute("role","status");
  toastEl.innerHTML = `<span class="toast-ic">${ic("target")}</span>
    <div><b>Quer que o site lembre o que você já fez?</b><span>Entre na área do curso para registrar o seu progresso e ganhar o certificado.</span></div>
    <a class="btn btn-primary" href="#entrar">Entrar</a>
    <button type="button" class="toast-x" aria-label="Fechar aviso">${ic("x")}</button>`;
  document.body.appendChild(toastEl);
  toastEl.querySelector(".toast-x").addEventListener("click", hideToast);
  toastEl.querySelector("a").addEventListener("click", hideToast);
  toastTimer = setTimeout(hideToast, 14000);
}
document.addEventListener("click", e=>{
  if(role || !e.target.closest("#homePlayer .yt-frame, #videoLib .yt-frame")) return;
  try{ if(sessionStorage.getItem("monuem-nudge")) return; sessionStorage.setItem("monuem-nudge","1"); }catch(err){}
  setTimeout(showToast, 1200);
}, true);

/* Certificado: gerado no navegador com o nome que a pessoa escreve */
const certPaper = document.getElementById("certPaper"), certName = document.getElementById("certName"), certErr = document.getElementById("certErr");
const fmtDate = d => d.toLocaleDateString("pt-BR", {day:"numeric", month:"long", year:"numeric"});
function certDate(){
  let d = null;
  try{ d = localStorage.getItem("monuem-cert-date"); if(!d){ d = new Date().toISOString(); localStorage.setItem("monuem-cert-date", d); } }catch(e){ d = new Date().toISOString(); }
  return fmtDate(new Date(d));
}
function paintCert(){
  const nm = certName.value.trim();
  certPaper.querySelector('[data-cert="nome"]').textContent = nm || "Seu nome aparece aqui";
  certPaper.querySelector('[data-cert="nome"]').classList.toggle("empty", !nm);
  const h = (certPaper.dataset.horas||"").trim();
  certPaper.querySelector('[data-cert="horas"]').textContent = h ? `, com carga horária de ${h} horas` : "";
  certPaper.querySelector('[data-cert="data"]').textContent = certDate();
}
function renderCert(){
  const ok = allDone();
  document.getElementById("certTodo").hidden = ok;
  document.getElementById("certReady").hidden = !ok;
  if(!ok){
    document.getElementById("certList").innerHTML = mods.map(m=>{
      const n = m.dataset.mod, a = seen.has(n), q = qDone(n), d = a && q;
      const st = (on, label) => `<span class="${on?"ok":""}">${ic(on?"circleCheck":"target")}${label}</span>`;
      return `<li class="${d?"done":""}" style="--m:${MODCOL[n]}"><a href="#m${n}"><span class="mc-ic">${ic(MODIC[n])}</span><span class="cl-t"><b>${n}. ${m.dataset.title}</b><span class="cl-st">${st(a,"Conteúdo")}${st(q,`Exercícios ${qAnswered(n)}/${qTotal(n)}`)}</span></span>${d?`<span class="cl-ok">${ic("circleCheck")}</span>`:`<span class="cl-go">${ic("arrow")}</span>`}</a></li>`;
    }).join("");
    return;
  }
  try{ if(!certName.value) certName.value = localStorage.getItem("monuem-cert-name") || ""; }catch(e){}
  paintCert();
}
certName.addEventListener("input", ()=>{ certErr.hidden = true; certName.closest(".pw-row").classList.remove("bad"); paintCert(); });
document.getElementById("certForm").addEventListener("submit", e=>{
  e.preventDefault();
  const nm = certName.value.trim().replace(/\s+/g," ");
  if(nm.length < 3){ certErr.hidden = false; const r = certName.closest(".pw-row"); r.classList.remove("bad"); void r.offsetWidth; r.classList.add("bad"); certName.focus(); return; }
  certName.value = nm; paintCert();
  try{ localStorage.setItem("monuem-cert-name", nm); }catch(err){}
  const old = document.title; document.title = "Certificado MONUEM - " + nm;
  const back = ()=>{ document.title = old; removeEventListener("afterprint", back); };
  addEventListener("afterprint", back);
  window.print();
  setTimeout(back, 1500);
});

/* Roteamento */
const views = {inicio:document.getElementById("v-inicio"), entrar:document.getElementById("v-entrar"), curso:document.getElementById("v-curso"), mod:document.getElementById("v-mod"), cert:document.getElementById("v-cert")};
let pending = null, scrollTarget = null;
function route(){
  const h = (location.hash||"#inicio").slice(1);
  let view = "inicio", mod = null, nav = "inicio";
  const mm = h.match(/^m([1-7])$/);
  if(mm){ view="mod"; mod=mm[1]; nav="curso"; }
  else if(h==="curso"){ view="curso"; nav="curso"; }
  else if(h==="entrar"){ view="entrar"; nav="curso"; }
  else if(h==="videos"||h==="videoaulas"){ view="inicio"; nav="videos"; }
  else if(h==="certificado"){ view="cert"; nav="curso"; }
  if((view==="mod"||view==="curso"||view==="cert") && !role){ pending = h; view="entrar"; }
  if(view==="entrar" && role){ view = "curso"; }
  Object.entries(views).forEach(([k,el])=>el.hidden = k!==view);
  document.querySelectorAll("[data-nav]").forEach(a=>a.classList.toggle("on", a.dataset.nav===nav));
  if(view==="mod"){
    mods.forEach(m=>m.hidden = m.dataset.mod!==mod);
    seen.add(mod); saveSeen(); paintQuiz(mod);
    const i = +mod, prev = mods[i-2], next = mods[i];
    const sm = n => ic(n).replace("<svg","<svg width=\"13\" height=\"13\"");
    pager.innerHTML = (prev?`<a href="#m${i-1}"><small>${sm("arrowL")}Anterior</small>${prev.dataset.title}</a>`:`<a href="#curso"><small>${sm("arrowL")}Voltar</small>Área do curso</a>`) +
      (next?`<a class="next" href="#m${i+1}"><small>Próximo${sm("arrow")}</small>${next.dataset.title}</a>`:`<a class="next" href="#certificado"><small>Fim do curso${sm("arrow")}</small>Certificado</a>`);
  }
  curMod = view==="cert" ? "cert" : mod;
  if(view==="cert") renderCert();
  renderNav(curMod);
  if(view==="mod" && innerWidth<960){ const on = rail.querySelector("a.on"); on && on.scrollIntoView({block:"nearest",inline:"center"}); }
  startGlobes();
  if(view==="entrar"){ setTimeout(()=>{ const pw=document.getElementById("pw"); if(pw && innerWidth>700) pw.focus(); },50); }
  if(scrollTarget){ const el = scrollTarget; scrollTarget = null; requestAnimationFrame(()=>{ el.scrollIntoView({block:"center"}); el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); }); }
  else if(h==="videos"){ document.getElementById("videos-sec").scrollIntoView(); }
  else if(h==="videoaulas"){ document.getElementById("videoaulas-sec").scrollIntoView(); }
  else window.scrollTo(0,0);
}
addEventListener("hashchange", route);

/* Perfil: estudante ou professor */
const ROLES = {
  aluno:{name:"Estudante", icon:"cap", pill:"Para estudantes",
    title:"Represente um país.<br><em>Mude o debate.</em>",
    lede:"Você vai assumir uma delegação, estudar temas que estão nas manchetes do mundo e negociar soluções com seus colegas, como acontece na ONU.",
    cta:`<a class="btn btn-primary" href="#m1">Começar pelo módulo 1 <i data-ic="arrow"></i></a><a class="btn btn-line" href="#m6"><i data-ic="gavel"></i>Regras da simulação</a>`,
    modsub:"Os módulos marcados com “Para você” são o melhor ponto de partida para estudantes.",
    video:"LdK2g0Sb02I", rec:[1,4,5,6,7]},
  professor:{name:"Professor", icon:"presentation", pill:"Para professores",
    title:"Leve a ONU para<br><em>a sua sala de aula.</em>",
    lede:"Metodologia, planos de aula das três unidades, conteúdos de apoio e tudo o que você precisa para conduzir a simulação de encerramento com a turma.",
    cta:`<a class="btn btn-primary" href="#m3">Ver as três unidades <i data-ic="arrow"></i></a><a class="btn btn-line" href="assets/ebook-monuem.pdf" target="_blank" rel="noopener"><i data-ic="file"></i>Abrir o e-book</a>`,
    modsub:"Os módulos marcados com “Para você” trazem metodologia, planejamento e a condução da simulação.",
    video:"vgnd-IRCWEY", rec:[2,3,6,7]}
};
let role = null;
try{ const r = localStorage.getItem("monuem-role"); if(ROLES[r]) role = r; }catch(e){}
function applyRole(){
  const chip = document.getElementById("roleChip");
  chip.hidden = !role; document.getElementById("logoutBtn").hidden = !role;
  setIcon(document.getElementById("navCursoIc"), role ? "layers" : "lock");
  document.getElementById("loginNudge").hidden = !!role;
  if(role) hideToast();
  if(!role) return;
  const R = ROLES[role];
  document.getElementById("roleName").textContent = R.name;
  setIcon(document.getElementById("roleIcon"), R.icon); setIcon(document.getElementById("pillIcon"), R.icon);
  document.querySelector('[data-r="pill"]').textContent = R.pill;
  document.querySelector('[data-r="title"]').innerHTML = R.title;
  document.querySelector('[data-r="lede"]').textContent = R.lede;
  document.querySelector('[data-r="cta"]').innerHTML = R.cta; fillIcons(document.querySelector('[data-r="cta"]'));
  document.querySelector('[data-r="modsub"]').textContent = R.modsub;
  document.getElementById("p-aluno").hidden = role!=="aluno";
  document.getElementById("p-professor").hidden = role!=="professor";
  const v = lib.find(x=>x.id===R.video) || lib[0];
  const hp = document.getElementById("heroPlayer");
  hp.innerHTML = player(v,false).replace("<figcaption","<figcaption hidden");
  wire(hp);
}
/* Login */
const loginForm = document.getElementById("loginForm"), pwIn = document.getElementById("pw"), pwRow = pwIn.closest(".pw-row"), loginErr = document.getElementById("loginErr");
loginForm.addEventListener("submit", e=>{
  e.preventDefault();
  const v = pwIn.value.trim();
  const found = Object.keys(SENHAS).find(k=>SENHAS[k]===v);
  if(!found){ loginErr.hidden=false; pwRow.classList.remove("bad"); void pwRow.offsetWidth; pwRow.classList.add("bad"); pwIn.select(); return; }
  role = found; loginErr.hidden = true; pwRow.classList.remove("bad"); pwIn.value = "";
  try{ localStorage.setItem("monuem-role", role); }catch(err){}
  applyRole();
  const target = pending || "curso"; pending = null;
  if(location.hash === "#"+target) route(); else location.hash = target;
});
pwIn.addEventListener("input", ()=>{ loginErr.hidden = true; pwRow.classList.remove("bad"); });
document.getElementById("pwEye").addEventListener("click", ()=>{
  const show = pwIn.type === "password"; pwIn.type = show ? "text" : "password";
  const b = document.getElementById("pwEye"); b.setAttribute("aria-label", show ? "Esconder senha" : "Mostrar senha");
  b.innerHTML = `<i data-ic="${show?"eyeOff":"eye"}"></i>`; fillIcons(b);
});
document.getElementById("logoutBtn").addEventListener("click", ()=>{
  role = null; try{ localStorage.removeItem("monuem-role"); }catch(e){}
  applyRole(); if(location.hash==="#inicio") route(); else location.hash = "inicio";
});
applyRole();

/* Globo animado */
const globes = [];
const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
const PTS = [];
for(let lat=-84; lat<=84; lat+=6){
  const n = Math.max(6, Math.round(60*Math.cos(lat*Math.PI/180)));
  for(let i=0;i<n;i++) PTS.push([lat*Math.PI/180, (i/n)*Math.PI*2]);
}
function drawGlobe(cv, t){
  const dpr = Math.min(2, window.devicePixelRatio||1);
  const w = cv.clientWidth; if(!w) return;
  if(cv.width !== Math.round(w*dpr) || cv.height !== Math.round(w*dpr)){ cv.width = Math.round(w*dpr); cv.height = Math.round(w*dpr); }
  const g = cv.getContext("2d"); const S = cv.width; g.clearRect(0,0,S,S);
  const cx=S/2, cy=S/2, R=S*0.34, rot=t*0.00012, tilt=-0.38;
  const C = (getComputedStyle(document.documentElement).getPropertyValue("--globe")||"110,120,145").trim();
  const fill=g.createRadialGradient(cx-R*.3,cy-R*.35,R*.1,cx,cy,R); fill.addColorStop(0,`rgba(${C},.10)`); fill.addColorStop(1,`rgba(${C},.03)`);
  g.fillStyle=fill; g.beginPath(); g.arc(cx,cy,R,0,7); g.fill();
  g.strokeStyle=`rgba(${C},.25)`; g.lineWidth=1*dpr; g.beginPath(); g.arc(cx,cy,R+4*dpr,0,7); g.stroke();
  const ct=Math.cos(tilt), st=Math.sin(tilt);
  for(const [la,lo] of PTS){
    const L = lo+rot, x0=Math.cos(la)*Math.sin(L), y0=Math.sin(la), z0=Math.cos(la)*Math.cos(L);
    const y = y0*ct - z0*st, z = y0*st + z0*ct;
    if(z<0) continue;
    g.fillStyle = `rgba(${C},${0.08+0.85*z})`;
    g.beginPath(); g.arc(cx+x0*R, cy-y*R, (0.6+1.4*z)*dpr, 0, 7); g.fill();
  }
  g.strokeStyle=`rgba(${C},.4)`; g.lineWidth=1*dpr;
  g.beginPath(); g.ellipse(cx,cy,R*1.28,R*0.34,-0.32,0,7); g.stroke();
  const a = t*0.0006, ox = cx+Math.cos(a)*R*1.28, oy = cy+Math.sin(a)*R*0.34;
  const ex = cx+(ox-cx)*Math.cos(-0.32)-(oy-cy)*Math.sin(-0.32), ey = cy+(ox-cx)*Math.sin(-0.32)+(oy-cy)*Math.cos(-0.32);
  g.fillStyle=getComputedStyle(document.documentElement).getPropertyValue("--accent").trim()||"#2f5fd0"; g.beginPath(); g.arc(ex,ey,3.5*dpr,0,7); g.fill();
}
document.querySelectorAll("[data-globe]").forEach(cv=>globes.push(cv));
let raf = 0;
function loop(t){
  const vis = globes.filter(cv=>cv.offsetParent!==null);
  vis.forEach(cv=>drawGlobe(cv,t));
  if(!reduce && vis.length) raf = requestAnimationFrame(loop); else raf = 0;
}
function startGlobes(){ if(reduce){ globes.forEach(cv=>cv.offsetParent && drawGlobe(cv, 9000)); return; } if(!raf) raf = requestAnimationFrame(loop); }
addEventListener("resize", ()=>{ if(reduce) startGlobes(); });

/* Busca */
const norm = s => (s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
let INDEX = null;
function buildIndex(){
  INDEX = [];
  mods.forEach(m=>{
    const n = m.dataset.mod, mt = m.dataset.title;
    INDEX.push({t:"mod", title:mt, sub:m.dataset.sum, n, hash:"m"+n, el:null, pri:true});
    m.querySelectorAll(".block").forEach(bl=>{
      const h2 = bl.querySelector(":scope > h2"); if(!h2) return;
      INDEX.push({t:"sec", title:h2.textContent.trim(), sub:`Módulo ${n} · ${mt}`, n, hash:"m"+n, el:h2, pri:true});
      bl.querySelectorAll("p, li, td, .card h4, .card h3, h3").forEach(p=>{
        if(p.closest(".yt")) return;
        const tx = p.textContent.replace(/\s+/g," ").trim(); if(tx.length < 4) return;
        INDEX.push({t:"txt", title:tx, sub:`Módulo ${n} · ${h2.textContent.trim()}`, n, hash:"m"+n, el:p, pri:true});
      });
    });
  });
  lib.forEach(v=>{
    const fig = [...document.querySelectorAll("#modHost .yt")].find(f=>f.querySelector(`[data-id="${v.id}"]`)) || null;
    INDEX.push({t:"vid", title:v.t, sub:`Vídeo · Módulo ${v.mod} · ${v.modTitle}`, n:v.mod, hash: role ? "m"+v.mod : "videos", el:fig, id:v.id, pri:false});
  });
  INDEX.forEach(x=>x.key = norm(x.title));
}
const ov = document.getElementById("searchOv"), sIn = document.getElementById("searchInput"), sRes = document.getElementById("searchRes");
let results = [], sel = 0;
function esc2(s){ return String(s).replace(/[&<>"]/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); }
function hl(text, q){
  if(!q) return esc2(text);
  const nt = norm(text), i = nt.indexOf(q); if(i<0) return esc2(text);
  return esc2(text.slice(0,i)) + "<mark>" + esc2(text.slice(i,i+q.length)) + "</mark>" + esc2(text.slice(i+q.length));
}
function snippet(text, q){
  const i = norm(text).indexOf(q); if(i<0 || text.length<=110) return text;
  const st = Math.max(0, i-40); return (st>0?"…":"") + text.slice(st, st+110) + (st+110<text.length?"…":"");
}
const TYPE = {mod:["Módulos","layers"], sec:["Seções","hash"], vid:["Vídeos","video"], txt:["No texto","text"]};
function openSearch(){ if(!INDEX) buildIndex(); ov.hidden = false; sIn.value = ""; doSearch(); setTimeout(()=>sIn.focus(),10); document.body.style.overflow="hidden"; }
function closeSearch(){ ov.hidden = true; document.body.style.overflow=""; }
function doSearch(){
  const q = norm(sIn.value.trim());
  let pool = INDEX.filter(x => role || !x.pri);
  if(!q){
    results = role ? INDEX.filter(x=>x.t==="mod") : INDEX.filter(x=>x.t==="vid").slice(0,6);
  } else {
    results = pool.filter(x=>x.key.includes(q)).map(x=>{
      const at = x.key.indexOf(q); let sc = {mod:0, sec:100, vid:200, txt:300}[x.t] + (at===0?0:20) + Math.min(at,50)/10;
      return {...x, sc};
    }).sort((a,b)=>a.sc-b.sc);
    const cap = {mod:7, sec:8, vid:8, txt:12}, cnt = {};
    results = results.filter(x=>(cnt[x.t]=(cnt[x.t]||0)+1) <= cap[x.t]);
  }
  sel = 0; renderResults(q);
}
function renderResults(q){
  let html = "", last = "";
  if(!role) html += `<div class="s-lock">${ic("lock")}<span>Entre na área do curso para buscar dentro dos módulos.</span><a href="#entrar" data-close>Entrar</a></div>`;
  if(!results.length){ sRes.innerHTML = html + `<div class="s-empty">Nada encontrado para “${esc2(sIn.value.trim())}”. Tente outra palavra.</div>`; wireRes(); return; }
  results.forEach((r,i)=>{
    const g = q ? TYPE[r.t][0] : (role ? "Módulos" : "Vídeos");
    if(g!==last){ html += `<div class="s-group">${g}</div>`; last = g; }
    const iconName = r.t==="mod" ? MODIC[r.n] : TYPE[r.t][1];
    const title = r.t==="txt" ? snippet(r.title, q) : r.title;
    html += `<div class="s-item${i===sel?" sel":""}" role="option" data-i="${i}"><span class="mc-ic" style="--m:${MODCOL[r.n]}">${ic(iconName)}</span><div><b>${hl(title,q)}</b><small>${esc2(r.sub)}</small></div><span class="go">${ic("arrow")}</span></div>`;
  });
  sRes.innerHTML = html; wireRes();
}
function wireRes(){
  sRes.querySelectorAll(".s-item").forEach(el=>{
    el.addEventListener("click", ()=>go(results[+el.dataset.i]));
    el.addEventListener("mousemove", ()=>{ if(sel!==+el.dataset.i){ sel=+el.dataset.i; markSel(); } });
  });
  sRes.querySelectorAll("[data-close]").forEach(a=>a.addEventListener("click", closeSearch));
}
function markSel(){ sRes.querySelectorAll(".s-item").forEach(el=>el.classList.toggle("sel", +el.dataset.i===sel)); const s = sRes.querySelector(".s-item.sel"); s && s.scrollIntoView({block:"nearest"}); }
function go(r){
  if(!r) return; closeSearch();
  if(r.t==="vid" && !role){
    const fb = filters.querySelector(`.fbtn[data-f="all"]`); fb && fb.click();
    scrollTarget = [...libEl.querySelectorAll(".yt")].find(f=>f.querySelector(`[data-id="${r.id}"]`)) || null;
    if(location.hash==="#videos") route(); else location.hash = "videos";
    return;
  }
  scrollTarget = r.el;
  const hash = r.t==="vid" ? "m"+r.n : r.hash;
  if(location.hash === "#"+hash) route(); else location.hash = hash;
}
sIn.addEventListener("input", doSearch);
sIn.addEventListener("keydown", e=>{
  if(e.key==="ArrowDown"){ e.preventDefault(); sel = Math.min(sel+1, results.length-1); markSel(); }
  else if(e.key==="ArrowUp"){ e.preventDefault(); sel = Math.max(sel-1, 0); markSel(); }
  else if(e.key==="Enter"){ e.preventDefault(); go(results[sel]); }
  else if(e.key==="Escape"){ closeSearch(); }
});
ov.addEventListener("click", e=>{ if(e.target===ov) closeSearch(); });
document.getElementById("searchClose").addEventListener("click", closeSearch);
document.getElementById("searchBtn").addEventListener("click", openSearch);
addEventListener("keydown", e=>{
  const typing = /INPUT|TEXTAREA/.test(document.activeElement?.tagName||"");
  if((e.ctrlKey||e.metaKey) && e.key.toLowerCase()==="k"){ e.preventDefault(); ov.hidden ? openSearch() : closeSearch(); }
  else if(e.key==="/" && !typing && ov.hidden){ e.preventDefault(); openSearch(); }
  else if(e.key==="Escape" && !ov.hidden){ closeSearch(); }
});
if(/Mac|iPhone|iPad/.test(navigator.platform||"")) document.querySelector("#searchBtn kbd").textContent = "⌘K";

/* Modo escuro */
const root = document.documentElement;
const sun = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>';
const moon = '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>';
function isDark(){ return root.getAttribute("data-theme")==="dark"; }
function paintBtn(){ const d=isDark(); setIcon(document.getElementById("themeIcon"), d?"sun":"moon"); document.getElementById("themeBtn").setAttribute("aria-label", d?"Ativar modo claro":"Ativar modo escuro"); }
try{ const s=localStorage.getItem("monuem-theme"); if(s) root.setAttribute("data-theme", s); }catch(e){}
document.getElementById("themeBtn").addEventListener("click",()=>{
  const next = isDark()?"light":"dark"; root.setAttribute("data-theme", next);
  try{ localStorage.setItem("monuem-theme", next); }catch(e){}
  paintBtn();
});
if(window.matchMedia) matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", paintBtn);
paintBtn();
route();
