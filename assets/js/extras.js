/* ============================================================
   Nota20 · extras
   Explicação de hoje, sorteio dos testes prontos, envelope dos
   simulados, «pedir aos pais» e contas da página inicial.
   A aplicação (app.js) chama isto no arranque e passa as funções de que precisa.
   ============================================================ */
window.N20_EXTRAS = function (A) {
  "use strict";
  const { $, $$, esc, ic, icFill, lince, strip, store, st, C, D, TOPICS, app, REDUCED, GC } = A;
  const AUTO = ["mc", "multi", "completar"];
  const espera = (ms) => new Promise((r) => setTimeout(r, ms));
  const anima = (el, k, o) => (el && el.animate && !REDUCED ? el.animate(k, Object.assign({ fill: "both", easing: "cubic-bezier(.2,.8,.2,1)" }, o)).finished.catch(() => {}) : Promise.resolve());
  const pl = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

  /* ============================================================
     TESTES PRONTOS: em cada matéria sai um teste diferente
     ============================================================ */
  const baseDe = (id) => String(id || "").split("--")[0];
  const feitos = () => Object.entries(st.simHist).filter(([k]) => /^tp-/.test(k)).map(([k, v]) => [k, (v && v.at) || 0]);
  const histDe = (m) => feitos().filter(([k]) => baseDe(k) === m).sort((a, b) => b[1] - a[1]).map(([k, at]) => ({ id: k, at, total: st.simHist[k].total }));
  const meioDe = (m) => Object.keys(A.simGuardadas()).find((k) => baseDe(k) === m);
  /* o teste que saiu nesta matéria e ainda não foi feito; outro = sortear de novo */
  function mesa(m, outro) {
    const S = store.get("prontoMesa", {}), a = S[m], bom = a && D.testeDe(a) && !st.simHist[a];
    if (bom && !outro) return { t: D.testeDe(a), novo: false };
    S[m] = D.testeSorteia(m, feitos(), outro ? a : null); store.set("prontoMesa", S);
    return { t: D.testeDe(S[m]), novo: true };
  }
  const nPerg = (t) => t.grupos.reduce((s, g) => s + g.partes.reduce((a, p) => a + p.itens.length, 0), 0);
  function folhaTeste(t, plus) {
    const P = t.grupos[0].partes[0], n = nPerg(t);
    return `<article class="tp-folha" id="bj-f">${A.folhaCab(t)}<h2>${esc(t.grupos[0].nome)}</h2><div class="tp-txt">${P.texto}</div>
      <div class="tp-q"><b>1.</b><p>${P.itens[0].enunciado}</p><span>${P.itens[0].cotacao}</span></div>
      <div class="tp-resto" aria-hidden="true">${[2, 3, 4, 5].map((k) => `<div class="tp-q"><b>${k}.</b><p><i style="width:${96 - k * 3}%"></i><i style="width:${48 + k * 6}%"></i></p><span>20</span></div>`).join("")}</div>
      <p class="tp-mais">${plus ? "Mais" : `${ic("lock", 'width="16" height="16"')} Mais`} ${n - 1} perguntas no teste completo</p></article>`;
  }
  const saiuHTML = (t) => `<small>Saiu-te este teste</small><b>${esc(t.curto)}</b><span>Leitura e gramática: ${esc(t.texto2)}</span>`;
  function testeDet(t) {
    const plus = A.temPlus(), H = histDe(t.id), meio = plus && meioDe(t.id), x = plus && !meio ? mesa(t.id) : { t: meio ? D.testeDe(meio) : t, novo: false }, s = x.t, TX = D.testeTextos(t.id, feitos()), n = nPerg(s);
    app.innerHTML = `<div class="wrap tp" style="padding-bottom:60px"><a class="tp-volta" href="#testes-prontos">Todas as matérias</a>
      <div class="tp-det"><div class="tp-info"><h1>${esc(t.titulo)}</h1><p>${plus ? "De cada vez sai um teste diferente. Primeiro, os textos que ainda não fizeste." : `Cada vez que abres, sai um teste diferente. Nesta matéria pode sair-te ${TX.length === 1 ? "este texto" : `um de ${TX.length} textos`}.`}</p>
        ${plus ? `<div class="bj-s" id="bj-s" aria-live="polite">${saiuHTML(s)}</div>` : ""}
        <dl><div><dt>Tempo</dt><dd>${s.duracao} min</dd></div><div><dt>Perguntas</dt><dd>${n}</dd></div><div><dt>Total</dt><dd>200 pontos</dd></div></dl>
        ${meio ? `<button class="btn btn-ouro ld-big" type="button" data-act="sim-voltar" data-id="${meio}">Continuar o teste</button><p class="small muted">Ficou a meio, com ${A.simTempoMeio(meio)} minutos por usar. <button type="button" class="linklike" data-act="sim-start" data-id="${meio}">Começar do zero</button></p>`
        : plus ? `<div class="bj-b"><button class="btn btn-ouro ld-big" type="button" id="bj-go" data-act="sim-start" data-id="${s.id}">Começar este teste</button><button class="btn btn-soft" type="button" data-act="bj-outro" data-m="${t.id}">${CARTAS} Sortear outro</button></div>` : ""}
        <ul class="bj-l" id="bj-l">${TX.map((q) => `<li class="${q.saiu ? "ok" : ""}">${ic(q.saiu ? "check" : plus ? "file" : "lock")}<span>${esc(q.nome)}</span></li>`).join("")}</ul>
        ${H.length ? `<p class="small muted" style="margin:14px 0 0">Já fizeste ${pl(H.length, "teste", "testes")} desta matéria. Última nota: ${A.v1(H[0].total / 10)} valores.</p>` : ""}
        ${plus ? "" : A.plusCaixa(true)}</div>
      <div class="bj" id="bj"><i></i><i></i><i></i><i></i>${folhaTeste(s, plus)}</div></div>${plus ? "" : A.provaUma(t)}</div>`;
    if (x.novo) baralhar();
  }
  const CARTAS = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h3.5c5 0 5.5 10 10.5 10H21M3 17h3.5c1.8 0 3-1.300 3.900-3M14.500 9c.700-1.200 1.500-2 2.500-2H21M18 4l3 3-3 3M18 14l3 3-3 3"/></svg>`;
  /* as folhas baralham-se, e a que saiu vem para a frente */
  async function baralhar(novo) {
    const bj = document.getElementById("bj"); if (!bj || REDUCED) { if (novo) novo(); return; }
    const f = document.getElementById("bj-f"), I = $$("i", bj), go = document.getElementById("bj-go"); bj.classList.add("mexe"); if (go) go.disabled = true;
    A.haptic("leve");
    await anima(f, [{ transform: "none", opacity: 1 }, { transform: "translate3d(-46%, 10px, -120px) rotateY(58deg) rotateZ(-7deg)", opacity: 0 }], { duration: 300, easing: "cubic-bezier(.5,0,.9,.5)" });
    if (novo) novo();
    await Promise.all(I.map((el, i) => { const l = i % 2 ? 1 : -1, d = 34 + i * 6; return anima(el, [
      { transform: getComputedStyle(el).transform, zIndex: i }, { transform: `translate3d(${l * d}%, ${-14 + i * 7}px, ${120 - i * 24}px) rotateY(${l * -26}deg) rotateZ(${l * 7}deg)`, zIndex: 9 - i, offset: .28 },
      { transform: `translate3d(${-l * 5}%, ${i * 5}px, ${-i * 18}px) rotateZ(${-l * 2}deg)`, zIndex: 9 - i, offset: .52 }, { transform: `translate3d(${-l * d * .8}%, ${10 - i * 6}px, ${90 - i * 20}px) rotateY(${l * 24}deg) rotateZ(${-l * 6}deg)`, zIndex: i, offset: .76 },
      { transform: getComputedStyle(el).transform, zIndex: i }], { duration: 860, delay: i * 45, easing: "ease-in-out" }); }));
    const f2 = document.getElementById("bj-f"); if (!f2) return;
    A.haptic("ok");
    await anima(f2, [{ transform: "translate3d(0, 60px, -160px) rotateX(-24deg) scale(.86)", opacity: 0 }, { transform: "translate3d(0, -10px, 60px) rotateX(3deg) scale(1.015)", opacity: 1, offset: .62 }, { transform: "none", opacity: 1 }], { duration: 620 });
    f2.getAnimations && f2.getAnimations().forEach((a) => a.cancel()); I.forEach((e) => e.getAnimations && e.getAnimations().forEach((a) => a.cancel()));
    bj.classList.remove("mexe"); const g2 = document.getElementById("bj-go"); if (g2) g2.disabled = false;
  }
  function outroTeste(m) {
    const bj = document.getElementById("bj"); if (bj && bj.classList.contains("mexe")) return;
    const { t } = mesa(m, true); GC.event("teste-sortear");
    baralhar(() => {
      const f = document.getElementById("bj-f"), s = document.getElementById("bj-s"), g = document.getElementById("bj-go"); if (!f) return;
      const tmp = document.createElement("div"); tmp.innerHTML = folhaTeste(t, true); const nf = tmp.firstElementChild; if (!REDUCED) nf.style.opacity = "0"; f.replaceWith(nf);
      if (!REDUCED) setTimeout(() => { nf.style.opacity = ""; }, 60);
      if (s) s.innerHTML = saiuHTML(t); if (g) g.dataset.id = t.id; A.formatPoems(nf);
    });
  }
  /* no fim de um teste: seguir logo para outro da mesma matéria */
  const outroDaMateria = (id) => { const m = baseDe(id), t = A.PRONTOS.find((x) => x.id === m); return t ? `<button class="btn btn-ouro" type="button" data-act="bj-seguinte" data-m="${m}">Sortear outro de ${esc(t.titulo)}</button>` : ""; };

  /* ============================================================
     ENVELOPE DO EXAME: os simulados abrem como no dia da prova
     ============================================================ */
  function envelope(sm, o = {}) {
    return `<div class="ev ${o.bloq ? "bloq" : ""}" id="ev" role="button" tabindex="${o.gaveta ? -1 : 0}" data-act="${o.gaveta ? "aq-ver" : o.bloq ? "ev-bloq" : "ev-abrir"}" ${o.gaveta ? `data-i="0"` : o.id ? `data-id="${o.id}"` : ""} aria-label="${o.bloq ? "Envelope fechado: faz parte do plano Completo" : `Abrir o envelope: ${esc(sm)}`}">
      <div class="ev-c"><div class="ev-v"></div><div class="ev-p"><b>Exame de Português</b><em>${esc(sm)}</em><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
        <div class="ev-a"></div><div class="ev-b"><span><small>Prova 639</small><b id="ev-t">${esc(sm)}</b><small>${o.gaveta ? "Previsão da Nota20" : "120 minutos"}</small></span></div><div class="ev-t"></div>
        <div class="ev-s">${o.bloq ? ic("lock") : "<b>20</b>"}</div></div><div class="ev-o"></div></div>`;
  }
  function simuladoIntro(SIMS) {
    const bloq = !A.temMod("exames"), H = st.simHist, G2 = A.simGuardadas(), meio = SIMS.findIndex((s) => G2[s.id]), novo = SIMS.findIndex((s) => !H[s.id]);
    if (st.evI == null) st.evI = meio >= 0 ? meio : Math.max(0, novo);
    const i = Math.min(st.evI, SIMS.length - 1), s = SIMS[i], h = H[s.id], aMeio = !bloq && A.simMeio(s.id);
    app.innerHTML = `<div class="evp"><div class="wrap evp-g">
        <div class="evp-t"><h1>${bloq ? "O exame está fechado neste envelope." : "Abre o envelope. O relógio começa."}</h1>
          <p>${bloq ? `${SIMS.length} exames originais no formato oficial, com 120 minutos e nota no fim. Fazem parte do plano Completo.` : "Prova completa no formato oficial, com nota no fim. Faz uma por semana nas últimas semanas."}</p>
          <div class="ev-l" role="group" aria-label="Escolhe o simulado">${SIMS.map((x, k) => { const hh = H[x.id]; return `<button type="button" data-act="ev-n" data-i="${k}" aria-pressed="${k === i}"><b>${esc(x.titulo).replace(/^(.*)(n\.º \d+)$/, "<span>$1</span>$2")}</b><small>${!bloq && G2[x.id] ? "Ficou a meio" : hh ? `${A.v1(hh.total / 10)} valores` : "Por fazer"}</small></button>`; }).join("")}</div>
          ${bloq ? `<div class="ld-b"><button class="btn btn-ouro ld-big" type="button" data-act="paywall" data-r="simulado">Abrir com o Completo</button></div>${paisLink()}`
          : aMeio ? `<div class="ld-b"><button class="btn btn-ouro ld-big" type="button" data-act="sim-voltar" data-id="${s.id}">Continuar</button></div><p class="ev-n">Ficou a meio, com ${A.simTempoMeio(s.id)} minutos por usar. <button type="button" class="linklike" data-act="ev-abrir" data-id="${s.id}">Começar do zero</button></p>`
          : `<div class="ld-b"><button class="btn btn-ouro ld-big" type="button" data-act="ev-abrir" data-id="${s.id}">${h ? "Fazer outra vez" : "Abrir o envelope"}</button></div>`}</div>
        ${envelope(s.titulo, { bloq, id: s.id })}
      </div></div>
      <div class="wrap" style="padding:30px 0 60px"><div class="ev-r"><p><b>120 minutos</b>e mais 30 de tolerância, como no exame.</p><p><b>200 pontos</b>10 perguntas obrigatórias e as 3 melhores das 5 opcionais.</p><p><b>Escreves onde quiseres</b>na app${A.FOTO_ON ? " ou no papel, e tiras foto" : ""}. O Lince corrige no fim.</p></div></div>`;
    envTilt();
  }
  function envTilt() {
    const ev = document.getElementById("ev"); if (!ev || REDUCED || A.TOQUE) return;
    const c = $(".ev-c", ev), z = ev.closest(".evp, .aq") || ev, k = z.matches(".aq") ? .45 : 1; /* à frente da gaveta inclina-se menos */
    z.addEventListener("pointermove", (e) => { if (ev.classList.contains("abre")) return; const r = ev.getBoundingClientRect(), x = (e.clientX - r.left - r.width / 2) / innerWidth, y = (e.clientY - r.top - r.height / 2) / innerHeight; c.style.transform = `rotateX(${8 - y * 16 * k}deg) rotateY(${-14 + x * 30 * k}deg)`; });
    z.addEventListener("pointerleave", () => { c.style.transform = ""; });
  }
  function envEscolhe(i) {
    st.evI = i; const y = scrollY, ev = document.getElementById("ev");
    const troca = () => { simuladoIntro(A.SIMS); A.enhance(app); scrollTo(0, y); };
    if (!ev || REDUCED) { troca(); return; }
    anima($(".ev-c", ev), [{ transform: "rotateX(8deg) rotateY(-14deg)" }, { transform: "rotateX(8deg) rotateY(76deg) translateX(40px)", opacity: .2 }], { duration: 190, easing: "ease-in" }).then(() => { troca(); const c = $("#ev .ev-c"); anima(c, [{ transform: "rotateX(8deg) rotateY(-96deg) translateX(-40px)", opacity: .2 }, { transform: "rotateX(8deg) rotateY(-14deg)", opacity: 1 }], { duration: 380 }).then(() => c && c.getAnimations().forEach((a) => a.cancel())); });
  }
  /* o selo parte, a aba sobe e a prova sai; carregar outra vez salta a animação */
  let evSalta = null;
  async function envAbre(abre) {
    const ev = document.getElementById("ev"), segue = () => { evSalta = null; const f = $(".ev-br"); abre(); if (f) anima(f, [{ opacity: 1 }, { opacity: 0 }], { duration: 420 }).then(() => f.remove()); };
    if (evSalta) { evSalta(); return; }
    if (!ev || REDUCED) { abre(); return; }
    GC.event("envelope-abrir"); let fim = false; evSalta = () => { if (!fim) { fim = true; segue(); } };
    ev.classList.add("abre"); const r = ev.getBoundingClientRect(); if (r.top < 60 || r.bottom > innerHeight) ev.scrollIntoView({ block: "center", behavior: "smooth" });
    A.haptic("leve"); await espera(520); A.haptic("ok"); await espera(1150); if (fim) return; if (!ev.isConnected) { evSalta = null; return; }
    const b = document.createElement("div"); b.className = "ev-br"; document.body.appendChild(b); await anima(b, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: "ease-in" }); evSalta && evSalta();
  }
  function treme(el) { A.haptic("erro"); return anima(el, [0, -9, 8, -6, 4, 0].map((x) => ({ translate: `${x}px 0` })), { duration: 380, easing: "ease-in-out", fill: "none" }); }

  /* ============================================================
     GAVETA DOS EXAMES: as provas numa gaveta de arquivo, da mais recente à mais antiga.
     À frente da gaveta está a previsão de 2027, num envelope fechado: é o que se vê ao abrir a
     página, até a pessoa o abrir. Quem ainda não tem acesso segue dali para os preços.
     ============================================================ */
  const provas = () => D.exames.slice().sort((a, b) => (b.previsto ? 1 : 0) - (a.previsto ? 1 : 0) || b.ano - a.ano || String(a.fase).localeCompare(String(b.fase)));
  const prAberta = (e) => e.free || A.temMod("exames");
  let gav = 0, hAgora = location.hash, hAntes = "", evSaiu = false;
  /* cada vez que se entra na página escolhe-se de novo o que fica à frente (redesenhar a página não conta) */
  addEventListener("hashchange", () => { if (location.hash === hAgora) return; hAntes = hAgora; hAgora = location.hash; if (hAgora === "#exames") st.aqI = null; });
  function gavInicio(L) {
    const v = L.findIndex((e) => "#e-" + e.id === hAntes.split("/")[0]); if (v >= 0) return v; /* voltou de uma prova: fica nela */
    return L[0].previsto && (!prAberta(L[0]) || !store.get("envPrev", 0)) ? 0 : Math.max(0, L.findIndex((e) => !e.previsto));
  }
  function gavPinta(pos, solto) {
    const p = document.getElementById("aq"); if (!p) return; const w = innerWidth < 760, ev = $(".aq-e", p), cx = ev ? Math.max(0, 1 - Math.abs(pos)) : 0; p.classList.toggle("arrasta", !!solto);
    if (ev) { /* o envelope sai da frente a cair para a gaveta, que clareia */
      const f = Math.min(1, Math.max(0, pos));
      ev.style.transform = `translate3d(0, ${(f * (w ? 100 : 150)).toFixed(1)}px, ${(130 - f * 50 + Math.min(0, pos) * 60).toFixed(1)}px) rotateX(${(-40 * f).toFixed(1)}deg)`; ev.style.opacity = String(Math.max(0, 1 - f * 1.15)); ev.style.pointerEvents = f > .5 ? "none" : "";
      $(".aq-d", p).style.filter = cx ? `brightness(${(1 - cx * .22).toFixed(2)})` : "";
    }
    $$(".aq-f", p).forEach((el) => {
      const i = +el.dataset.i, d = i - pos, b = Math.max(0, d), f = Math.min(1, Math.max(0, -d)), sobe = Math.max(0, 1 - Math.abs(d)) * (w ? 20 : 30);
      el.style.transform = `translate3d(0, ${(f * (w ? 90 : 130) - sobe - b * (w ? 16 - cx * 8 : 19) - cx * (w ? 2 : 20)).toFixed(1)}px, ${(f * 40 - b * (w ? 34 : 46)).toFixed(1)}px) rotateX(${(-46 * f).toFixed(1)}deg)`;
      el.style.opacity = f ? String(Math.max(0, 1 - f * 1.15)) : b > (w ? 6.6 - cx * 3 : 6.6) ? "0" : "1"; el.style.pointerEvents = f > .6 ? "none" : ""; el.style.filter = b ? `brightness(${(Math.max(.62, 1 - b * .07) * (1 - cx * .22)).toFixed(2)})` : "";
      el.classList.toggle("on", Math.round(pos) === i); el.classList.toggle("fora", f > .5);
    });
  }
  /* os textos da capa (o envelope) e da gaveta */
  const capaCab = (livre) => `<h1>${livre ? "Abre o envelope. É&nbsp;a nossa previsão para 2027." : "O que pode sair em 2027 está neste envelope."}</h1><p>Um exame completo com os temas mais prováveis<span>, todo resolvido</span>. É&nbsp;uma previsão<span> da Nota20</span>, não uma garantia.</p><p class="aq-o">Os <i>exames dos </i>outros anos também estão aqui:</p>`;
  const capaPe = (livre) => `<button type="button" class="btn btn-ouro ld-big" data-act="aq-abrir">${livre ? "Abrir o envelope" : "Abrir com o Completo"}</button>${livre ? "" : `<p class="aq-n"><span><b>${esc(C.PRECO)}</b> uma vez, até ao exame.</span> ${C.PRECO_DEPOIS ? `<span>Depois de ${esc(C.PROMO_ATE.replace(/ de \d{4}$/, ""))}, ${esc(C.PRECO_DEPOIS)}.</span>` : A.G ? `<span>Garantia de ${A.G} dias.</span>` : ""}</p>`}`;
  function gavVai(i) {
    const L = provas(), s = $(".aq"), p = document.getElementById("aq"), h = document.getElementById("aq-h"), x = document.getElementById("aq-t"); if (!s || !p) return;
    st.aqI = Math.max(0, Math.min(L.length - 1, i)); gav = st.aqI;
    const e = L[gav], livre = prAberta(e), parte = !livre || (e.free && !A.temMod("exames")), nova = !h.firstChild, muda = nova || s.classList.contains("capa") !== !!e.previsto, a = nova ? null : p.getBoundingClientRect();
    if (muda) { s.classList.toggle("capa", !!e.previsto); h.innerHTML = e.previsto ? capaCab(livre) : "<h1>Os exames todos, numa gaveta.</h1>"; }
    $$(".aq-anos button", s).forEach((y) => y.setAttribute("aria-pressed", y.dataset.a === String(e.ano)));
    x.innerHTML = e.previsto ? capaPe(livre) : `<b>Exame Nacional ${e.ano}</b><span>${esc(e.fase)}: ${esc(e.temas.slice(0, 2).join(", "))}</span><button type="button" class="btn btn-ouro ld-big" data-act="aq-abrir">${!livre ? "Abrir com o Completo" : parte ? "Abrir grátis o Grupo I" : "Abrir a prova"}</button>`;
    gavPinta(gav); $$(".aq .tc-s").forEach((b) => { b.disabled = b.dataset.v === "-1" ? gav === 0 : gav === L.length - 1; });
    if (!muda || nova) return;
    /* a gaveta desliza do lugar onde estava para o novo */
    const b = p.getBoundingClientRect(); anima(p, [{ transform: `translate(${(a.left + a.width / 2 - b.left - b.width / 2).toFixed(1)}px, ${(a.bottom - b.bottom).toFixed(1)}px)` }, { transform: "none" }], { duration: 560, fill: "none" });
    [h.parentNode, x].forEach((y) => anima(y, [{ opacity: 0 }, { opacity: 1 }], { duration: 420, delay: 90, easing: "ease-out", fill: "backwards" }));
    if (document.activeElement === document.body) p.focus({ preventScroll: true });
  }
  /* na primeira vez, o envelope sai de dentro da gaveta e vem para a frente */
  function gavMostra() {
    const e = $(".aq.capa .aq-e"); if (!e || evSaiu || REDUCED) return; evSaiu = true; const y = innerWidth < 760 ? .66 : 1;
    gavPinta(1); e.getBoundingClientRect(); gavPinta(0);
    anima(e, [{ transform: `translate3d(0, ${54 * y}px, 12px) scale(.84)`, opacity: 0 }, { transform: `translate3d(0, ${10 * y}px, 18px) scale(.9)`, opacity: 1, offset: .22 }, { transform: `translate3d(0, ${-84 * y}px, 40px)`, opacity: 1, offset: .56, easing: "cubic-bezier(.45, 0, .2, 1)" }, { transform: e.style.transform, opacity: 1 }], { duration: 1050, easing: "cubic-bezier(.3, .7, .3, 1)", fill: "none" });
  }
  function exames() {
    const L = provas(), R = L.filter((e) => !e.previsto), P = L.find((e) => e.previsto); if (st.aqI == null) st.aqI = gavInicio(L);
    app.innerHTML = `<div class="aq"><div class="wrap">
        <div class="tc-h"><div id="aq-h"></div><div class="tst-anos aq-anos" role="group" aria-label="Escolhe o ano do exame">${[...new Set(L.map((e) => e.ano))].map((a) => `<button type="button" data-act="aq-ano" data-a="${a}" data-i="${L.findIndex((e) => e.ano === a)}">${a}</button>`).join("")}</div></div>
        <div class="aq-p" id="aq" role="group" aria-roledescription="carrossel" aria-label="Exames resolvidos" tabindex="0"><div class="aq-g">
          ${L.map((e, i) => (e.previsto ? "" : `<button type="button" class="aq-f" data-act="aq-ver" data-i="${i}" tabindex="-1" style="--x:${[4, 35, 66][i % 3]}%" aria-label="${esc(e.titulo)}"><span class="aq-tr"><span class="aq-ab"><span>${e.ano}${R.filter((y) => y.ano === e.ano).length > 1 ? `, ${esc(e.fase).replace(" fase", "<i> fase</i>")}` : ""}</span></span></span>
            <span class="aq-pa"><b>Exame Nacional</b><i></i><i></i><i></i><i></i><i></i></span>
            <span class="aq-fr"><em>${e.ano}</em><small>${esc(e.fase)}</small><u>Resolvido</u>${prAberta(e) ? "" : `<s>${ic("lock")}</s>`}</span></button>`)).join("")}
          <div class="aq-d" aria-hidden="true"><span>Português, prova 639</span><i></i></div>
          ${P ? `<div class="aq-e">${envelope("Exame Previsto 2027", { gaveta: true, bloq: !prAberta(P) })}</div>` : ""}</div></div>
        <div class="tc-b"><button type="button" class="tc-s" data-act="aq-mais" data-v="-1" aria-label="Exame anterior">${ic("arrow")}</button><div class="tc-t" id="aq-t" aria-live="polite"></div><button type="button" class="tc-s" data-act="aq-mais" data-v="1" aria-label="Exame seguinte">${ic("arrow")}</button></div>
      </div></div>
      <div class="wrap aq-x"><details><summary>Ver em lista</summary><ul>${L.map((e) => `<li><a href="#e-${e.id}"><b>${e.previsto ? "Exame Previsto 2027" : `${e.ano}, ${esc(e.fase)}`}</b><span>${esc(e.temas.join(", "))}</span>${prAberta(e) ? "" : ic("lock")}</a></li>`).join("")}</ul></details>
        <div class="aq-lk"><a href="#simulado"><b>Fazer um simulado</b><span>${A.SIMS.length} provas originais, com 120 minutos e nota no fim.</span></a><a href="#provaveis"><b>O que saiu em cada ano</b><span>O mapa das ${A.nProvas} provas e os temas mais prováveis de 2027.</span></a></div>
        <p class="small muted">Os enunciados e os critérios oficiais são do EduQA e abrem por ligação. As resoluções são da Nota20.</p></div>`;
    gavVai(st.aqI); envTilt(); gavMostra(); const p = document.getElementById("aq"); let x0 = null, i0 = 0, mexeu = false;
    p.addEventListener("pointerdown", (e) => { if (e.button) return; x0 = e.clientX; i0 = gav; mexeu = false; });
    p.addEventListener("pointermove", (e) => { if (x0 == null) return; const dx = e.clientX - x0; if (!mexeu && Math.abs(dx) > 7) { mexeu = true; try { p.setPointerCapture(e.pointerId); } catch (er) { /* segue */ } } if (mexeu) { gav = Math.max(-.3, Math.min(L.length - .7, i0 - dx / (innerWidth < 760 ? 95 : 130))); gavPinta(gav, true); } });
    const larga = (e) => { if (x0 == null) return; const dx = e.clientX - x0; x0 = null; if (mexeu) { const n = Math.round(gav); gavVai(n === i0 && Math.abs(dx) > 40 ? i0 - Math.sign(dx) : n); A.haptic("leve"); } };
    p.addEventListener("pointerup", larga); p.addEventListener("pointercancel", larga);
    p.addEventListener("click", (e) => { if (mexeu) { e.stopPropagation(); e.preventDefault(); mexeu = false; } }, true);
    p.addEventListener("keydown", (e) => { const k = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (k) { e.preventDefault(); gavVai(st.aqI + k); } else if (e.key === "Enter" && e.target === p) { e.preventDefault(); gavAbre(); } });
  }
  function gavAbre() {
    const e = provas()[st.aqI], livre = prAberta(e), el = e.previsto ? $("#ev .ev-c") : $(".aq-f.on"), ir = () => { location.hash = "#e-" + e.id; };
    if (e.previsto && !livre) { GC.event("envelope-precos"); treme(el).then(() => { if (el && el.isConnected) location.hash = "#precos"; }); return; }
    if (e.previsto) { if (!evSalta) GC.event("exame-abrir", { exame: e.id }); store.set("envPrev", 1); $(".aq").classList.add("abrindo"); envAbre(ir); return; }
    if (!livre) { GC.event("exame-bloqueado"); if (el && !REDUCED) treme(el).then(() => A.openPaywall("exame")); else A.openPaywall("exame"); return; }
    GC.event("exame-abrir", { exame: e.id }); if (REDUCED || !el) { ir(); return; } if (el.classList.contains("abre")) return;
    A.haptic("leve"); el.classList.add("abre"); $(".aq").classList.add("abrindo"); setTimeout(ir, 1080);
  }

  /* ============================================================
     EXPLICAÇÃO DE HOJE: 15 minutos, uma coisa de cada vez
     ============================================================ */
  const GRATIS = "funcoes-sintaticas";
  const exHist = () => store.get("explicHist", []);
  const itensDe = (t) => { const idx = A.itemIndex(); return t.exercicios.map((_, i) => `t-${t.id}-${i}`).filter((k) => idx.has(k) && AUTO.includes(idx.get(k).item.tipo) && !idx.get(k).item.texto); };
  const temEx = (t) => !!t && !!(D.explica && D.explica[t.id]) && itensDe(t).length >= 4;
  const exPode = (t) => temEx(t) && A.canOpen(t);
  const rica = (x) => esc(x).replace(/\*([^*]+)\*/g, "<b>$1</b>");
  /* o tema de hoje: primeiro o teste marcado, depois o ponto fraco, depois o que mais sai no exame */
  function exTema(fora) {
    const H = exHist(), vistos = H.map((x) => x[1]), rec = vistos.slice(-5).concat(fora || []), livre = A.unlocked(), pode = livre ? exPode : temEx;
    const saiu = (t) => A.saiuEm(t.id).length, porque = (t) => { const n = saiu(t), i = A.prevIdx(t.id); return n > 1 ? `Saiu em ${n} das ${A.nProvas} provas que analisámos.` : i >= 0 && i < 8 ? "Está entre os temas mais prováveis para 2027." : "É matéria do programa que ainda não reviste."; };
    if (!livre && !H.length) return { t: A.topicById(GRATIS), pq: `É o que mais sai: apareceu em ${saiu(A.topicById(GRATIS))} das ${A.nProvas} provas que analisámos.` };
    const T = store.get("teste", null), dd = T ? Math.round((new Date(T.data + "T00:00:00") - new Date(A.dkey(new Date()) + "T00:00:00")) / 864e5) : -1;
    if (dd >= 0 && dd <= 14) { const x = (T.tops || []).map(A.topicById).filter(pode).find((t) => !rec.includes(t.id)); if (x) return { t: x, pq: dd === 0 ? "O teu teste é hoje." : `Sai no teu teste, ${dd === 1 ? "amanhã" : `daqui a ${dd} dias`}.` }; }
    const f = A.pontoFraco(); if (f && pode(f.t) && !rec.slice(-2).concat(fora || []).includes(f.t.id)) return { t: f.t, pq: `Acertaste ${f.d.ok} de ${f.d.n} perguntas. É aqui que tens mais a ganhar.` };
    const g = A.diagFracos().find((t) => pode(t) && !rec.includes(t.id)); if (g) return { t: g, pq: "Falhaste esta matéria no diagnóstico." };
    const ano = store.get("testeAno", ""), an = (t) => (ano && /^1[012]/.test(t.ano || "") && t.ano > ano ? 1 : 0), pi = (t) => { const i = A.prevIdx(t.id); return i < 0 ? 99 : i; };
    const ord = TOPICS.filter(pode).sort((a, b) => an(a) - an(b) || saiu(b) - saiu(a) || pi(a) - pi(b));
    const x = ord.find((t) => !vistos.includes(t.id) && !(fora || []).includes(t.id)) || ord.find((t) => !rec.includes(t.id)) || ord[0]; return x ? { t: x, pq: porque(x) } : null;
  }
  /* quem ainda pode experimentar continua grátis; os outros veem o que desbloqueiam */
  const exSegue = (txt) => (A.testeDisp() ? `<p>Os primeiros 7 dias são grátis e sem cartão. Depois pagas ${esc(C.PRECO)} uma vez, até ao exame.</p><div class="ld-b"><button class="btn btn-ouro ld-big" type="button" data-act="teste">Continuar grátis 7 dias</button></div>`
    : `<p>Uma por dia, sobre o que mais te falta, até ao exame. Pagas ${esc(C.PRECO)} uma vez, não por hora.</p><div class="ld-b"><button class="btn btn-ouro ld-big" type="button" data-act="paywall" data-r="explicacao">${txt}</button></div>`) + paisLink();
  /* quem não tem o Completo faz uma explicação, por inteiro */
  const exLivre = () => A.unlocked() || !exHist().length;
  let EX = null; /* sessão a decorrer */
  function exGuarda() { store.set("explic", EX ? { d: A.today(), t: EX.t.id, i: EX.i, res: EX.res, ks: EX.ks, pq: EX.pq, t0: EX.t0, esc: EX.esc } : null); }
  function exMonta(t, pq, g) {
    const ks0 = itensDe(t), nota = (k) => { const r = st.res[k]; return !r ? 0 : r.ok ? 2 : 1; };
    const ks = g && g.ks ? g.ks : ks0.map((k, i) => [k, nota(k), i]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map((x) => x[0]).slice(0, 6);
    const pts = D.explica[t.id].c, aq = ks.slice(0, 2), tr = ks.slice(2, 6);
    const P = [{ f: 0, tipo: "abre" }, ...aq.map((k) => ({ f: 1, tipo: "perg", k })), ...pts.map((p, i) => ({ f: 2, tipo: "ponto", p, i, n: pts.length })), ...tr.map((k) => ({ f: 3, tipo: "perg", k })), { f: 4, tipo: "escreve" }, { f: 5, tipo: "fim" }];
    EX = { t, pq, ks, P, pts, i: g ? Math.min(g.i, P.length - 1) : 0, res: g ? g.res : [], t0: g ? g.t0 : Date.now(), esc: g ? g.esc : false };
  }
  const FASES = ["", "Aquecer", "Perceber", "Treinar", "Escrever"];
  const semFab = (on) => document.body.classList.toggle("sem-fab", on);
  const foco = (on, tudo) => { document.body.classList.toggle("ex-on", on); document.body.classList.toggle("ex-foco", on && !!tudo); };
  function explicacao() {
    foco(true);
    const g = store.get("explic", null);
    if (!EX && g && g.d === A.today()) { const t = A.topicById(g.t); if (t && (A.unlocked() || !exHist().length)) exMonta(t, g.pq, g); }
    if (!EX || (EX.i === 0 && EX.P[0].tipo === "abre")) {
      if (!exLivre()) return exFechada();
      const x = exTema(); if (!x || !x.t) { location.hash = "#estudar"; return; }
      exMonta(x.t, x.pq);
    }
    exPinta();
  }
  function exPinta(dir) {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    const p = EX.P[EX.i], tot = EX.P.length - 2, k = `zq-ex-${A.today().replace(/-/g, "").slice(2)}${EX.t.id.length}-${EX.i}`;
    A.ouvir(null); foco(true, p.tipo !== "abre" && p.tipo !== "fim");
    if (p.tipo === "abre") return exAbre();
    if (p.tipo === "fim") return exFim();
    const barra = [1, 2, 3, 4].map((f) => { const L = EX.P.map((x, i) => [x, i]).filter(([x]) => x.f === f); return `<span class="${p.f === f ? "on" : ""}" style="flex:${L.length}"><i style="--w:${L.filter(([, i]) => i < EX.i).length / L.length}"></i></span>`; }).join("");
    let corpo = "";
    if (p.tipo === "perg") { const e = A.itemIndex().get(p.k); delete st.res[k]; A.reg(k, e.item, {}); corpo = `<div class="exq">${A.renderItem(e.item, k, "?", {})}</div><div class="exn" id="exn"></div>`; }
    if (p.tipo === "ponto") corpo = `<div class="exc" id="exc">${EX.pts.slice(p.i).reverse().map((x, j, l) => { const z = l.length - 1 - j; return `<article class="exc-i" style="--z:${z}" ${z ? 'aria-hidden="true"' : ""}><small>${p.i + z + 1} de ${p.n}</small><h2>${esc(x[0])}</h2><p>${rica(x[1])}</p><p class="exc-e"><b>Exemplo</b>${rica(x[2])}</p></article>`; }).join("")}</div>
      <div class="exc-b"><button class="btn btn-ouro ld-big" type="button" data-act="ex-percebi">Percebi</button><button class="btn btn-soft ai-only" type="button" data-act="ex-outra">${ic("chat")} Explica de outra forma</button>${"speechSynthesis" in window ? `<button class="btn btn-soft" type="button" data-act="ex-ouvir" aria-pressed="false">${ic("volume")} Ouvir</button>` : ""}</div><div class="exc-r" id="exc-r" aria-live="polite"></div>`;
    if (p.tipo === "escreve") { const it = exEscrita(); A.reg(it.k, it.item, {}); corpo = `<div class="exq">${A.renderItem(it.item, it.k, "?", {})}</div><div class="exn"><button class="btn btn-ouro" type="button" data-act="ex-escrito">Já escrevi, acabar</button><button class="btn btn-soft" type="button" data-act="ex-seg">Saltar</button></div>`; }
    const titulo = { 1: "Duas para aquecer", 2: "O que tens mesmo de saber", 3: "Agora treina", 4: "Escreve tu" }[p.f];
    app.innerHTML = `<div class="wrap exw"><div class="ex-top"><button class="ex-x" type="button" data-act="ex-sair" aria-label="Sair da explicação">${ic("x")}</button><div class="ex-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${tot}" aria-valuenow="${EX.i}" aria-label="${FASES[p.f]}">${barra}</div></div>
      <div class="ex-h">${lince()}<div><small>${esc(EX.t.titulo)}</small><h1>${titulo}</h1></div></div>
      <div class="ex-c">${corpo}</div></div>`;
    A.enhance(app); if (p.tipo === "ponto") exAltura();
    scrollTo({ top: 0, behavior: "instant" });
    if (dir) anima($(".ex-c", app), [{ transform: "translate3d(46px,0,0)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 320, fill: "none" });
    if (p.tipo === "perg") A.ouvir((key, ok) => { if (key !== k) return false; const r = st.res[k]; st.res[p.k] = { sel: r && r.sel, ok }; delete st.res[k]; A.saveRes(); A.srsUpdate(p.k, ok); EX.res.push(ok); exGuarda(); const x = document.getElementById("exn"); if (x) { x.innerHTML = `<button class="btn btn-ouro ld-big" type="button" data-act="ex-seg">Seguinte</button>`; const b = $("button", x); b.focus({ preventScroll: true }); const rb = b.getBoundingClientRect(); if (rb.bottom > innerHeight - 70) b.scrollIntoView({ block: "center", behavior: "smooth" }); } return true; });
  }
  /* a altura do baralho é a do cartão mais comprido, para nada saltar de um para o outro */
  function exAltura() {
    const c = document.getElementById("exc"); if (!c) return; const m = document.createElement("div"); m.className = "exc exc-m"; c.after(m);
    m.innerHTML = EX.pts.map((x) => `<article class="exc-i"><small>1</small><h2>${esc(x[0])}</h2><p>${rica(x[1])}</p><p class="exc-e"><b>Exemplo</b>${rica(x[2])}</p></article>`).join("");
    c.style.height = Math.ceil(Math.max(...$$(".exc-i", m).map((e) => e.getBoundingClientRect().height))) + 4 + "px"; m.remove();
  }
  addEventListener("resize", () => { if (EX && document.getElementById("exc")) exAltura(); });
  /* ler o cartão em voz alta, com a voz portuguesa do telemóvel */
  function exLe(b) {
    const S = window.speechSynthesis, p = EX && EX.P[EX.i]; if (!S || !p || p.tipo !== "ponto") return;
    const fim = () => { b.setAttribute("aria-pressed", "false"); b.innerHTML = `${ic("volume")} Ouvir`; };
    if (b.getAttribute("aria-pressed") === "true") { S.cancel(); fim(); return; }
    A.ttsStop(); S.cancel(); const u = new SpeechSynthesisUtterance([p.p[0], p.p[1], "Por exemplo. " + p.p[2]].join(". ").replace(/\*/g, "").replace(/ \/ /g, ", ")), V = S.getVoices();
    u.lang = "pt-PT"; const v = V.find((x) => /^pt[-_]PT/i.test(x.lang)); if (v) u.voice = v; u.onend = u.onerror = fim;
    b.setAttribute("aria-pressed", "true"); b.innerHTML = `${ic("pause")} Parar`; S.speak(u); GC.event("explicacao-ouvir");
  }
  /* uma pergunta de resposta aberta do tema; se não houver, explicar por palavras próprias */
  function exEscrita() {
    const idx = A.itemIndex(), t = EX.t, w = D.explica[t.id].w; if (w) return { k: `ex-escreve-${t.id}`, item: { tipo: "aberta", cotacao: 13, enunciado: w[0], resolucao: w[1], criterios: w[2] } };
    const L = t.exercicios.map((_, i) => `t-${t.id}-${i}`).filter((x) => idx.has(x) && idx.get(x).item.tipo === "aberta" && !idx.get(x).item.texto), k = L.find((x) => !st.drafts[x]) || L[0];
    return k ? { k, item: idx.get(k).item } : { k: `ex-escreve-${t.id}`, item: { tipo: "aberta", cotacao: 13, enunciado: `Fecha os apontamentos e explica por palavras tuas, em 4 a 6 linhas: <b>${esc(t.titulo)}</b>. Dá um exemplo.`, criterios: EX.pts.map((p) => esc(p[0])), resolucao: `<ul>${EX.pts.map((p) => `<li>${rica(p[1])}</li>`).join("")}</ul>` } };
  }
  function exAbre() {
    const t = EX.t, H = exHist(), n = H.length;
    app.innerHTML = `<div class="wrap exw ex-0"><div class="ex0"><div class="ex0-t"><p class="ex0-k">${n ? `A tua ${n + 1}.ª explicação` : "A tua primeira explicação"}</p><h1>${esc(t.titulo)}</h1><p class="ex0-p">${esc(EX.pq)}</p>
        <ol><li><b>Aqueces</b><span>2 perguntas</span></li><li><b>Percebes</b><span>${EX.pts.length} ideias, uma de cada vez</span></li><li><b>Treinas</b><span>${EX.ks.length - 2} perguntas</span></li><li><b>Escreves</b><span>1 resposta tua</span></li></ol>
        <button class="btn btn-ouro ld-big" type="button" data-act="ex-comeca">Começar, são 15 minutos</button>
        ${A.unlocked() ? `<button class="ex0-l" type="button" data-act="ex-tema">Quero outro tema</button>` : `<p class="ex0-n">Grátis${A.semConta() ? " e sem conta" : ""}. A explicação de cada dia faz parte do Completo.</p>`}</div>
      <div class="ex0-b" aria-hidden="true"><i></i><i></i><i></i><div>${lince()}</div></div></div></div>`;
    A.enhance(app);
  }
  function exFim() {
    const t = EX.t, ok = EX.res.filter(Boolean).length, n = EX.res.length, min = Math.max(1, Math.min(90, Math.round((Date.now() - EX.t0) / 6e4))), livre = A.unlocked();
    const H = exHist(), nova = !EX.fechada;
    if (nova) { EX.fechada = true; H.push([A.today(), t.id, ok, n]); store.set("explicHist", H.slice(-150)); store.set("explic", null); st.studied.add(t.id); A.saveStudied(); GC.event("explicacao-fim"); }
    const am = exTema([t.id]);
    const msg = `Hoje fiz a explicação de ${t.titulo} na Nota20: ${n ? `${ok} de ${n} perguntas certas, ` : ""}${min} minutos.`;
    EX.msg = msg;
    app.innerHTML = `<div class="wrap exw ex-9"><div class="ex9"><div class="ex9-n"><b id="ex9-v">${ok}</b><span>de ${n} certas</span></div><div><h1>${n && ok === n ? "Está sabido." : n && ok >= n / 2 ? "Já está quase sabido." : "Já deste o primeiro passo."}</h1><p>${esc(t.titulo)}, em ${min} ${min === 1 ? "minuto" : "minutos"}. ${n > ok ? `${pl(n - ok, "pergunta volta", "perguntas voltam")} amanhã, na tua revisão.` : "Volta a aparecer daqui a uns dias, para não te esqueceres."}</p>
        <div class="row"><button class="btn btn-soft btn-sm" type="button" data-act="ex-pais">${ic("chat")} Mostrar aos meus pais</button><a class="btn btn-soft btn-sm" href="#t-${t.id}">${ic("book")} Ver o resumo todo</a></div></div></div>
      ${am && am.t ? (livre ? `<section class="ex9-a"><div><small>Amanhã</small><h2>${esc(am.t.titulo)}</h2><p>${esc(am.pq)}</p></div><button class="btn btn-ouro" type="button" data-act="ex-mais" data-t="${am.t.id}">Fazer já</button></section>`
      : `<section class="ex9-v"><div class="ex9-c" aria-hidden="true"><i></i><i></i><i>${ic("lock")}</i></div><div><small>A explicação de amanhã</small><h2>${esc(am.t.titulo)}</h2><p>${esc(am.pq)}</p>${exSegue("Quero a de amanhã")}</div></section>`) : ""}</div>`;
    A.enhance(app);
    if (nova) { const v = document.getElementById("ex9-v"), [x, y] = A.centerOf(v); A.addXP(40, "explic:" + A.today() + t.id, x, y); if (ok >= n / 2) A.confetti(x, y, 30); if (!REDUCED) { v.textContent = "0"; A.sobe(v, ok, 700); } }
  }
  function exFechada() {
    const x = exTema() || { t: A.topicById("oracoes"), pq: "" }, u = exHist().slice(-1)[0], ut = u && A.topicById(u[1]);
    app.innerHTML = `<div class="wrap exw ex-9"><section class="ex9-v so"><div class="ex9-c" aria-hidden="true"><i></i><i></i><i>${ic("lock")}</i></div><div><small>A tua próxima explicação</small><h1>${esc(x.t.titulo)}</h1><p>${esc(x.pq)} ${ut ? `Já fizeste a de ${esc(ut.titulo)}, com ${u[2]} de ${u[3]} certas.` : ""}</p>${exSegue("Continuar as explicações")}</div></section>${contaHTML()}</div>`;
    A.enhance(app); contaLiga();
  }
  async function exOutra(b) {
    const p = EX && EX.P[EX.i], r = document.getElementById("exc-r"); if (!p || p.tipo !== "ponto" || !r || b.disabled) return;
    if (!A.canUse("explicador")) { A.openPaywall("explicador"); return; }
    if (A.precisaLoginIA(() => exOutra(document.querySelector('[data-act="ex-outra"]') || b))) return;
    b.disabled = true; r.innerHTML = `<div class="exc-ia">${lince()}<div><span class="typing"><i></i><i></i><i></i></span></div></div>`; const alvo = $(".exc-ia > div", r);
    try {
      const t = await A.AI.conversar([{ role: "user", content: `Tópico: ${EX.t.titulo}. Não percebi esta ideia: «${p.p[0]}. ${p.p[1].replace(/\*/g, "")}». O exemplo era: «${p.p[2].replace(/\*/g, "")}». Explica-me de outra forma, em português europeu, para um aluno do secundário: no máximo 70 palavras, com outro exemplo concreto e sem listas.` }], { onText: ({ text }) => { alvo.innerHTML = A.md(text); } });
      alvo.innerHTML = A.md(t); A.consume("explicador"); GC.event("explicacao-outra-forma");
    } catch (e) { alvo.innerHTML = A.erroIA(e, "explicador") || "Agora não consegui. Vê o resumo deste tema ou tenta outra vez."; }
    b.disabled = false;
  }
  /* cartão no Início: a explicação de hoje, à mão */
  function explicaCartao() {
    if (EX && EX.fechada) EX = null;
    const H = exHist(), hoje = H.some((x) => x[0] === A.today()), livre = exLivre(), g = store.get("explic", null), meio = g && g.d === A.today() && g.i > 0 && livre, x = meio ? { t: A.topicById(g.t), pq: "Ficou a meio." } : exTema();
    if (!x || !x.t) return "";
    return `<a class="exk rv ${livre ? "" : "bloq"}" href="#explicacao"><span class="exk-c" aria-hidden="true"><i></i><i></i><i>${livre ? lince("mini") : ic("lock")}</i></span><span class="exk-t"><small>${hoje && livre ? "A de hoje já está. Queres mais uma?" : H.length ? "Explicação de hoje" : "A tua primeira explicação"}</small><b>${esc(x.t.titulo)}</b><span>${esc(x.pq)}</span></span><span class="btn btn-ouro btn-sm">${meio ? "Continuar" : livre ? "Começar, 15 min" : "Ver"}</span></a>`;
  }

  /* ============================================================
     PEDIR AOS PAIS e contas da página inicial
     ============================================================ */
  const comPag = () => !!C.PAYMENT_LINK && !A.unlocked();
  const paisLink = () => (comPag() ? `<button class="pais-l" type="button" data-act="pedir-pais">São os meus pais que pagam</button>` : "");
  const paisURL = () => { const p = A.parceiroAtivo(); return `${A.SITE().split("?")[0].split("#")[0]}#pais/${A.CONTA.user.id}${p ? "/" + p.codigo : ""}`; };
  const paisTxt = () => `Olá! Podes ver isto? É a Nota20, uma app para eu estudar Português. Tem uma explicação de 15 minutos por dia, os exames de 2020 a 2026 resolvidos e corrige as minhas respostas por foto. Custa ${C.PRECO}, uma vez só (não é mensalidade), e dá até ao exame de junho. ${A.G ? `Se não servir, devolvem o dinheiro em ${A.G} dias. ` : ""}Aqui explica tudo e dá para pagar por MB WAY ou cartão. Abre logo na minha conta: ${paisURL()}`;
  function pedirPais() {
    GC.event("pais-pedir");
    if (A.CONTA.on && !A.CONTA.user) { A.openLogin("pais", pedirPais); return; }
    if (!A.CONTA.user) { location.hash = "#pais"; return; }
    A.openModal(`<div class="pp"><h3>Manda isto aos teus pais</h3><p class="muted">O link explica o que é e quanto custa. Quando pagarem, abre sozinho na tua conta.</p><pre>${esc(paisTxt())}</pre>
      <div class="row"><a class="btn btn-ouro" href="https://wa.me/?text=${encodeURIComponent(paisTxt())}" target="_blank" rel="noopener" data-act="pais-wa">${ic("chat")} Enviar por WhatsApp</a><button class="btn btn-soft" type="button" data-act="pais-copiar">Copiar</button></div>
      <button class="pwn-n" type="button" data-act="modal-close">Agora não</button></div>`);
  }
  /* a página que os pais abrem, com o pagamento ligado à conta do filho */
  function paisPedido() {
    const [, id, cod] = /^#pais\/([0-9a-f]{8}-[0-9a-f-]{27})(?:\/([A-Z0-9]{3,20}))?$/i.exec(location.hash) || []; if (!id || !C.PAYMENT_LINK) return "";
    let u; try { u = new URL(C.PAYMENT_LINK); u.searchParams.set("client_reference_id", id + (cod ? "_" + cod.toUpperCase() : "")); if (cod) u.searchParams.set("prefilled_promo_code", cod.toUpperCase()); } catch (e) { return ""; }
    return `<section class="ppg"><div><h1>O seu filho pediu a&nbsp;Nota20.</h1><p>É uma app para estudar Português no secundário e preparar o exame nacional de junho. Paga uma vez e fica com acesso até ${esc(C.ACESSO_ATE)}.</p>
        <ul><li>Uma explicação guiada de 15 minutos por dia</li><li>Exames nacionais de 2020 a 2026 resolvidos</li><li>Correção das respostas dele por fotografia</li></ul></div>
      <div class="ppg-p"><b>${esc(C.PRECO)}</b><span>${cod ? `O código ${esc(cod.toUpperCase())} já vai aplicado e desconta no pagamento.` : "Pagamento único, sem mensalidades."}</span><a class="btn btn-ouro ld-big" href="${esc(u.toString())}" rel="noopener" data-act="pais-pagar">Pagar com MB WAY ou cartão</a><small>${A.G ? `Tem ${A.G} dias para pedir o dinheiro de volta. ` : ""}O acesso abre na conta do seu filho assim que o pagamento é confirmado.</small></div></section>`;
  }
  /* a mãe ou o pai volta do pagamento */
  function paisObrigado() {
    const m = "Já está pago. Abre a Nota20 e entra na tua conta: o plano Completo já está aberto. nota20app.pt";
    A.openModal(`<div class="pp"><h3>Obrigado. Está pago.</h3><p class="muted">O plano Completo abre na conta do seu filho dentro de instantes. Não precisa de criar conta nem de instalar nada. O recibo vai para o seu email.</p>
      <div class="row"><a class="btn btn-ouro" href="https://wa.me/?text=${encodeURIComponent(m)}" target="_blank" rel="noopener">${ic("chat")} Avisar por WhatsApp</a><button class="btn btn-soft" type="button" data-act="modal-close">Fechar</button></div></div>`);
  }
  /* quanto custavam explicações até ao exame: contas feitas com os valores de quem está a ver */
  const semanas = () => Math.max(1, Math.round((A.exameDate - Date.now()) / 6048e5));
  function contaHTML() {
    if (!A.exameDate || A.exameDate < Date.now()) return "";
    return `<section class="ct" id="contas"><div class="ct-t"><h2>Quanto custa ter explicações até ao exame?</h2><p>Faz as contas com os valores da tua zona.</p>
        <label>Horas por semana <output id="ct-ho">1</output><input type="range" id="ct-h" min="1" max="4" step="1" value="1"></label><label>Preço por hora <output id="ct-po">15 €</output><input type="range" id="ct-p" min="8" max="35" step="1" value="15"></label></div>
      <div class="ct-r"><div><small>Explicações, ${semanas()} semanas</small><b id="ct-v">0 €</b></div><div class="ct-n"><small>Nota20, até ao exame</small><b>${esc(C.PRECO)}</b></div><p>A app não substitui um bom professor. Serve para todos os outros dias, à hora que quiseres.</p></div></section>`;
  }
  function contaLiga() {
    const h = document.getElementById("ct-h"), p = document.getElementById("ct-p"), v = document.getElementById("ct-v"); if (!h) return;
    const faz = () => { document.getElementById("ct-ho").textContent = h.value; document.getElementById("ct-po").textContent = p.value + " €"; v.textContent = (h.value * p.value * semanas()).toLocaleString("pt-PT") + " €"; [h, p].forEach((e) => e.style.setProperty("--v", ((e.value - e.min) / (e.max - e.min)) * 100 + "%")); };
    h.addEventListener("input", faz); p.addEventListener("input", faz); faz();
  }
  /* página inicial: uma pergunta para responder já */
  const PQ = { q: "Em «O João precisa de ajuda», a expressão «de ajuda» desempenha a função de…", o: ["complemento direto", "complemento indireto", "complemento oblíquo", "modificador"], c: 2, e: "O verbo «precisar» pede a preposição «de», e não dá para trocar a expressão por «lhe». É complemento oblíquo." };
  function perguntaHTML() {
    return `<div class="pq" id="pq"><p class="pq-q">${PQ.q}</p><div class="pq-o">${PQ.o.map((o, i) => `<button type="button" data-act="pq" data-i="${i}">${o}</button>`).join("")}</div><div class="pq-r" aria-live="polite"></div></div>`;
  }
  function perguntaResponde(b) {
    const box = document.getElementById("pq"), e = +b.dataset.i, ok = e === PQ.c, n = A.saiuEm(GRATIS).length; if (!box || box.dataset.ok) return; box.dataset.ok = "1";
    $$(".pq-o button", box).forEach((x, i) => { x.disabled = true; x.classList.toggle("certa", i === PQ.c); x.classList.toggle("errada", i === e && !ok); });
    A.haptic(ok ? "ok" : "erro"); GC.event("landing-pergunta", { certo: ok ? "sim" : "nao" });
    $(".pq-r", box).innerHTML = `<h3>${ok ? "Certo. No exame, eram 13 pontos." : "No exame, perdias aqui 13 pontos."}</h3><p>${PQ.e} As funções sintáticas saíram em ${n} das ${A.nProvas} provas que analisámos.</p><a class="btn btn-ouro" href="#explicacao">${ok ? "Fazer a explicação grátis deste tema" : "Aprender isto em 15 minutos, grátis"}</a>`;
    if (ok) { const [x, y] = A.centerOf(b); A.confetti(x, y, 18); }
  }

  /* ============================================================
     CONCURSO DE PARCEIROS: só para os parceiros e para o dono
     Os prémios, as regras e a classificação vêm da base de dados. Aqui fica só o desenho.
     ============================================================ */
  const PARCS = (window.N20_PARCEIROS || []).filter((p) => p.codigo), parc = (c) => PARCS.find((p) => p.codigo.toUpperCase() === String(c || "").toUpperCase());
  const nomeP = (c) => { const p = parc(c); return p ? p.nome.split(" ")[0] : String(c || ""); };
  /* no pódio, dois parceiros com o mesmo nome próprio levam a inicial do apelido */
  const nomeC = (p) => { const [n, ...r] = p.nome.split(" "), igual = PARCS.some((x) => x !== p && !x.oculto && x.nome.split(" ")[0] === n); return igual && r.length ? `${n} ${r[r.length - 1][0]}.` : n; };
  const ORD = (n) => `${n}.º`, guarda = (k, v) => { try { if (v === undefined) return sessionStorage.getItem(k) || ""; if (v) sessionStorage.setItem(k, v); else sessionStorage.removeItem(k); } catch (e) { /* segue */ } return v || ""; };
  /* também fica no aparelho durante 3 dias: quem sai para criar a conta e volta noutro separador não perde o link */
  const cqTok = (v) => { const k = "n20p:parc-tok"; try {
      if (v) localStorage.setItem(k, JSON.stringify({ v, t: Date.now() })); else if (v === null) localStorage.removeItem(k);
      else { const s = guarda("n20:parc-tok"); if (s) return s; const x = JSON.parse(localStorage.getItem(k) || "null"); return x && Date.now() - x.t < 2592e5 ? x.v : ""; }
    } catch (e) { /* segue */ } return guarda("n20:parc-tok", v); }, noLink = () => /^#parceiro(\/|$)/.test(location.hash), noEndereco = (h) => history.replaceState(history.state, "", location.pathname + location.search + h);
  /* o link pessoal traz um código secreto: fica guardado e sai da barra de endereço */
  function cqLe() { let h = location.hash; try { h = decodeURIComponent(h); } catch (e) { /* segue */ } const m = /^#parceiro\/([a-kmnp-z2-9]{10})(?:[^a-z0-9].*)?$/i.exec(h); if (m) { cqTok(m[1].toLowerCase()); noEndereco("#parceiro"); } }
  cqLe();
  /* quem cancela a entrada na Google volta à página dos parceiros de onde saiu */
  if (/[?&]error_description=/.test(location.search) && !location.hash) { const v = guarda("n20:parc-volta"); if (v) noEndereco(v); }
  /* dentro do Instagram e do TikTok o código volta para o endereço, para «Abrir no navegador» não o perder */
  const DENTRO = /Instagram|FBAN|FBAV|Bytedance|musical_ly/i.test(navigator.userAgent);
  const fase = (d) => { const t = Date.now(); return t < Date.parse(d.inicio) ? "antes" : t > Date.parse(d.fim) ? "fim" : "agora"; };
  const dias = (t) => pl(Math.max(1, Math.ceil((Date.parse(t) - Date.now()) / 864e5)), "dia", "dias"), al = (n) => pl(n, "aluno", "alunos");
  /* quem tem sessão guardada espera que a conta carregue antes de ver a página */
  const temSessao = () => { try { for (let i = 0; i < localStorage.length; i++) if (/^sb-.*-auth-token$/.test(localStorage.key(i))) return true; } catch (e) { /* sem armazenamento */ } return false; };
  const contaPronta = async () => { for (let i = 0; i < 40 && !A.CONTA.user && temSessao(); i++) await espera(150); return A.CONTA.user; };
  /* pódio: 2.º, 1.º e 3.º, com quem está em cada lugar */
  function podio(d, quem) {
    const L = [2, 1, 3].map((n) => { const x = (quem && quem.find((x) => x.lugar === n)) || {}, p = x.codigo && parc(x.codigo); return `<li class="cqd-l cqd-${n}">${quem ? `<span class="cqd-q${p && x.n ? " cn" : ""}">${p ? (p.foto ? `<img src="${esc(p.foto)}" alt="" width="64" height="64">` : `<i>${esc(p.nome[0])}</i>`) + `<b>${esc(nomeC(p))}</b>${x.n ? `<small>${al(x.n)}</small>` : ""}` : `<i class="vz" aria-hidden="true">?</i><b>Livre</b>`}</span>` : ""}<div class="cqd-b"><b>${ORD(n)}</b><span>${esc(d.premios[n - 1] || "")}</span>${n === 1 && d.comissao ? `<small>e ${esc(d.comissao)} de comissão</small>` : ""}</div></li>`; });
    return `<ol class="cqd" aria-label="Prémios">${L.join("")}</ol>`;
  }
  const sobePodio = () => $$(".cqd-b", app).forEach((b, i) => anima(b, [{ transform: "translateY(46%)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 620, delay: [160, 340, 0][i] || 0 }));
  const cqHeroi = (d, h, botoes, quem) => `<section class="cq"><div class="cq-t"><${h}>Quem trouxer mais alunos ganha.</${h}>
        <p>Concurso dos parceiros da Nota20, de 1 de janeiro até ao dia do exame de Português.${fase(d) === "fim" ? " Já acabou." : ""}</p>${botoes ? `<div class="cq-a">${botoes}</div>` : ""}</div>${podio(d, quem)}</section>`;
  const cqRegras = (d) => `<h2>As regras</h2><dl class="cq-r">${d.regras.map(([t, x]) => `<div><dt>${esc(t)}</dt><dd>${esc(x)}</dd></div>`).join("")}</dl>
      ${C.CONTACTO_EMAIL ? `<p class="cq-d">Tens dúvidas? Escreve para <a href="mailto:${esc(C.CONTACTO_EMAIL)}">${esc(C.CONTACTO_EMAIL)}</a>.</p>` : ""}`;
  const cqCx = (h, p, b, foto, mais) => { app.innerHTML = `<div class="wrap${mais ? " cqp" : ""}"><section class="plg">${foto ? `<img src="${esc(foto)}" alt="" width="104" height="104">` : lince()}<h1>${h}</h1><p>${p}</p>${b || ""}</section>${mais || ""}</div>`; };
  const cqOutraVez = `<button class="btn btn-ouro ld-big" type="button" data-act="cq-rever">Tentar outra vez</button>`;
  /* o servidor diz se a conta é de um parceiro. Fica guardado por conta: um «não» dura um dia, para não perguntar sempre */
  let cqE = null, cqPed = null;
  const cqUser = () => (A.CONTA.on && A.CONTA.user && A.CONTA.user.id) || "", cqLembra = (v) => { try { if (v) localStorage.setItem("n20p:parceiro", JSON.stringify(v)); return JSON.parse(localStorage.getItem("n20p:parceiro") || "{}") || {}; } catch (e) { return {}; } };
  const cqSou = () => { const u = cqUser(), m = cqLembra(); return !!u && m.u === u && m.p === 1; };
  function cqPede() {
    const u = cqUser(); if (!u) return Promise.resolve({ parceiro: false });
    if (cqE && cqE.u === u && Date.now() - cqE.t < 15e3) return Promise.resolve(cqE.d);
    if (!cqPed) cqPed = A.CONTA.rpc("concurso_estado").then((d) => { cqPed = null; if (d && typeof d.parceiro === "boolean") { cqE = { u, t: Date.now(), d }; cqLembra({ u, p: d.parceiro ? 1 : 0, t: Date.now() }); cqMenus(); } return d; }, (e) => { cqPed = null; throw e; });
    return cqPed;
  }
  /* separador «Concurso» no «Mais», no menu do lado e no topo, só para parceiros e para o dono */
  const cqCurto = () => { const d = cqE && cqE.u === cqUser() ? cqE.d : null; if (!d || !d.premios) return ""; const q = fase(d), m = cqMeu(d); return q === "antes" ? `Começa em ${dias(d.inicio)}` : m && m.lugar ? `${ORD(m.lugar)} lugar` : q === "fim" ? "Já acabou" : `Acaba em ${dias(d.fim)}`; };
  const cqItem = (lado) => `<a href="#concurso" class="cqt" data-cqt ${lado ? 'data-side="concurso"' : 'data-act="modal-close"'}${lado && location.hash === "#concurso" ? ' aria-current="page"' : ""}><i>${ic("trophy")}</i><span><b>Concurso</b><small>${esc(cqCurto())}</small></span></a>`;
  function cqMenus() {
    const sou = cqSou(), nav = document.getElementById("side-nav"), g = document.querySelector(".tbm-g"), topo = document.querySelector('[data-nav="parcerias"], [data-nav="concurso"]');
    document.querySelectorAll("[data-cqt]").forEach((e) => { if (!sou) e.remove(); else { const t = $("small", e); if (t.textContent !== cqCurto()) t.textContent = cqCurto(); } });
    if (sou && nav && !nav.querySelector("[data-cqt]")) { const p = nav.querySelector(".sn-g"); if (p) p.insertAdjacentHTML("beforebegin", cqItem(true)); }
    if (sou && g && !g.querySelector("[data-cqt]")) g.insertAdjacentHTML("afterbegin", cqItem(false));
    if (topo && (topo.dataset.nav === "concurso") !== sou) { topo.dataset.nav = sou ? "concurso" : "parcerias"; topo.setAttribute("href", `#${topo.dataset.nav}`); topo.textContent = sou ? "Concurso" : "Parcerias"; }
  }
  /* pergunta ao servidor quando a conta carrega, só se for preciso */
  function cqVe() { cqMenus(); const u = cqUser(), m = cqLembra(); if (!u || (cqE && cqE.u === u) || (m.u === u && m.p === 0 && Date.now() - m.t < 864e5)) return; cqPede().catch(() => {}); }
  /* quem tem mais de um código fica com o melhor */
  const cqMeu = (d) => (d.meus || []).slice().sort((a, b) => (a.lugar || 99) - (b.lugar || 99))[0];
  /* situação de quem está a ver: título, texto e barra até ao mínimo */
  function cqSit(d) {
    const q = fase(d), m = cqMeu(d), min = d.minimo, L = d.todos || [];
    if (d.dono) { const falta = L.filter((x) => !x.ligado).length, n = L.reduce((s, x) => s + x.n, 0);
      return { t: q === "antes" ? `Começa em ${dias(d.inicio)}.` : q === "fim" ? "O concurso acabou." : `Acaba em ${dias(d.fim)}.`, p: `${q === "antes" ? "" : `Os parceiros trouxeram ${al(n)}. `}${falta ? `${pl(falta, "parceiro ainda não entrou", "parceiros ainda não entraram")} no concurso.` : "Todos os parceiros já entraram no concurso."}`, b: "",
        a: `<a class="btn btn-ouro" href="#parcerias-admin">${falta ? "Enviar as mensagens" : "Ver os parceiros"}</a>` }; }
    const T = q === "antes" ? [`Começa em ${dias(d.inicio)}.`, "Só contam as compras feitas a partir de 1 de janeiro. Prepara já o teu primeiro vídeo."]
      : q === "fim" ? [m.lugar ? `Acabaste em ${ORD(m.lugar)} lugar.` : "O concurso acabou.", "Os resultados ficam certos 15 dias depois do fim, quando acaba o prazo de reembolso."]
      : m.lugar === 1 ? ["Estás em 1.º lugar.", `Acaba em ${dias(d.fim)}. Continua, para ninguém te passar.`]
      : m.lugar ? [`Estás em ${ORD(m.lugar)} lugar.`, `Com mais ${al(m.falta)} passas para ${ORD(m.lugar - 1)}. Acaba em ${dias(d.fim)}.`]
      : d.top.length ? ["Ainda não estás na classificação.", `Entras com o primeiro aluno. Acaba em ${dias(d.fim)}.`]
      : ["O 1.º lugar está livre.", `É de quem trouxer o primeiro aluno. Acaba em ${dias(d.fim)}.`];
    return { t: T[0], p: T[1], b: q === "antes" ? "" : `<div class="cq-m"><i style="width:${Math.min(100, (m.n / min) * 100)}%"></i></div><p class="cq-n">${m.n >= min ? `Trouxeste ${al(m.n)}. Já podes ganhar um prémio.` : `${m.n} de ${min} alunos para poderes ganhar um prémio.`}</p>`,
      a: q === "fim" ? "" : `<button class="btn btn-ouro" type="button" data-act="cq-link" data-c="${esc(m.codigo)}">Copiar o meu link</button>` };
  }
  /* cartão do concurso: o mesmo na conta (com ligação para a página) e no topo da página */
  function cqCartao(d, pagina) {
    const x = cqSit(d), h = pagina ? "h1" : "h2";
    return `<section class="cq cq-c"${pagina ? "" : ' id="cq"'}><div class="cq-t"><${h}>Concurso de parceiros</${h}><p class="cq-g">${x.t}</p><p>${x.p}</p>${x.b}
        <div class="cq-a">${x.a}${pagina ? "" : `<a class="cq-l" href="#concurso">Ver a classificação</a>`}</div></div>${podio(d, d.todos || d.top)}</section>`;
  }
  /* classificação completa, com o número de alunos de cada parceiro */
  function cqLista(d) {
    const nome = (x) => (parc(x.codigo) || { nome: x.codigo }).nome, L = (d.todos || []).slice().sort((a, b) => (a.lugar || 99) - (b.lugar || 99) || nome(a).localeCompare(nome(b), "pt")), meus = (d.meus || []).map((x) => x.codigo), max = Math.max(d.minimo, ...L.map((x) => x.n));
    return `<h2>Classificação</h2><p class="cqc-t">${fase(d) === "antes" ? "Os alunos começam a contar a 1 de janeiro." : `Para ganhar um prémio são precisos ${al(d.minimo)}.`}</p>
      <ol class="cqc">${L.map((x) => { const p = parc(x.codigo), eu = meus.includes(x.codigo); return `<li${eu ? ' class="eu"' : ""}><span class="cqc-p">${x.lugar ? ORD(x.lugar) : ""}</span>${p && p.foto ? `<img src="${esc(p.foto)}" alt="" width="52" height="52" loading="lazy">` : `<i>${esc(nome(x)[0] || "?")}</i>`}<span class="cqc-n"><b>${esc(nome(x))}${eu ? " <em>(tu)</em>" : x.ligado === false ? " <em>ainda não participa</em>" : ""}</b><s aria-hidden="true"><u style="width:${(x.n / max) * 100}%"></u></s></span><span class="cqc-a"><b>${x.n}</b> ${x.n === 1 ? "aluno" : "alunos"}</span></li>`; }).join("")}</ol>`;
  }
  /* página do concurso: quem não é parceiro só vê que é reservada */
  async function concurso() {
    cqCx("Só um momento", "A abrir a página…");
    const u = await contaPronta(); if (location.hash !== "#concurso") return;
    let d = { parceiro: false }; if (u) { try { d = await cqPede(); } catch (e) { d = null; } if (location.hash !== "#concurso") return; }
    if (!d) { cqCx("Não foi possível abrir a página", "Verifica a ligação à internet e tenta outra vez.", cqOutraVez); return; }
    if (!d.parceiro && cqTok()) { location.hash = "#parceiro"; return; }
    if (!d.parceiro) { cqCx("Página só para parceiros", u ? `A conta <b>${esc(u.email)}</b> não está ligada a nenhum código. Se és parceiro, abre o link que recebeste na mensagem.` : "Entra com a conta com que participas no concurso. Se ainda não participas, abre o link que recebeste na mensagem.",
      `${u ? "" : `<button class="btn btn-ouro ld-big" type="button" data-act="cq-entrar">Entrar</button>`}<a class="cq-l" href="#parcerias">Quero ser parceiro</a>`); return; }
    app.innerHTML = `<div class="wrap cqp">${cqCartao(d, true)}${cqLista(d)}${cqRegras(d)}</div>`;
    sobePodio();
  }
  /* no painel das comissões (só o dono): classificação com números e mensagem para cada parceiro */
  let cqD = null;
  function cqAdmin(d) {
    return `<section class="cqa" id="cq"><h2 class="des-h">Concurso de parceiros</h2><p class="small muted">${{ antes: "Começa a 1 de janeiro.", agora: `Acaba em ${dias(d.fim)}.`, fim: "Já acabou. Espera 15 dias pelos reembolsos antes de pagar." }[fase(d)]} Envia a cada parceiro a mensagem dele. Leva um link só seu, que lhe abre as regras, as vendas e a classificação. <a href="#concurso">Ver as regras</a></p>
      <ul>${(d.todos || []).map((x) => { const p = parc(x.codigo); return `<li>${p && p.foto ? `<img src="${esc(p.foto)}" alt="" width="48" height="48" loading="lazy">` : `<i>${esc(nomeP(x.codigo)[0] || "?")}</i>`}<span><b>${esc(p ? p.nome : x.codigo)}</b><small>${x.lugar ? `${ORD(x.lugar)} lugar, ${al(x.n)}` : "Ainda sem alunos"}. ${x.ligado ? "Já participa." : "Ainda não participa."}</small></span><button class="btn btn-soft btn-sm" type="button" data-act="cq-msg" data-c="${esc(x.codigo)}" data-l="${x.ligado ? 1 : ""}">Mensagem</button></li>`; }).join("")}</ul></section>`;
  }
  const SITE0 = () => A.SITE().split("?")[0].split("#")[0];
  /* tok = link pessoal, para quem ainda não ligou a conta; tt = versão para o TikTok, onde os links das mensagens não abrem com um toque */
  function cqTexto(c, tok, tt) {
    const d = cqD, q = fase(d), P = d.premios, em = ((d.todos || []).find((x) => x.codigo === c) || {}).email, onde = `${SITE0()}${tok ? `#parceiro/${tok}` : "#concurso"}`;
    if (q === "fim") return `Olá, ${nomeP(c)}! O concurso entre os parceiros da Nota20 já acabou. A classificação está aqui:\n${onde}\n\nObrigado por teres participado.`;
    return `Olá, ${nomeP(c)}! ${q === "agora" ? "Já começou o concurso entre os parceiros da Nota20." : "A 1 de janeiro começa um concurso entre os parceiros da Nota20."}\n\nGanha quem trouxer mais alunos com o seu código até ao exame de Português:\n1.º lugar: ${P[0]} e a comissão sobe para ${d.comissao}\n2.º lugar: ${P[1]}\n3.º lugar: ${P[2]}\nPara ganhar, são precisos pelo menos ${d.minimo} alunos. A tua comissão normal continua igual.\n\n${tok ? `Para participares:\n1. ${tt ? "Copia este link para o navegador, porque no TikTok ele não abre com um toque" : "Abre este link"}: ${onde}\n2. Entra com ${em ? `este email: ${em}` : "a tua conta da Nota20"}\n3. Carrega em «Participar no concurso»\n\nDepois vês a classificação de todos na app, em Mais, Concurso.` : `As regras e a classificação de todos estão na app, em Mais, Concurso${tt ? " (copia o link para o navegador, porque no TikTok ele não abre com um toque)" : ""}:\n${onde}`}\n\n${tok ? "O link é só teu, por isso não o partilhes. " : ""}Se tiveres dúvidas, diz-me.`;
  }
  async function cqMensagem(a, novo) {
    const c = a.dataset.c, t0 = a.textContent, lig = !!a.dataset.l && novo !== true; a.disabled = true; a.textContent = "A preparar…";
    let tok = "";
    try { if (!lig) tok = await A.CONTA.rpc("parceria_convidar", { p_codigo: c }); } catch (e) { tok = null; }
    a.disabled = false; a.textContent = t0;
    if (tok === null) { A.openModal(`<div class="pp"><h3>Não foi possível criar o link</h3><p class="muted">Verifica a ligação à internet e tenta outra vez.</p><button class="btn btn-soft" type="button" data-act="modal-close">Fechar</button></div>`); return; }
    const p = parc(c) || {}, u = (x) => String(x || "").replace("@", ""), ig = u(p.instagram), tt = u(p.tiktok), t = cqTexto(c, tok);
    const L = [["WhatsApp", "", `https://wa.me/?text=${encodeURIComponent(t)}`, "Abre com a mensagem escrita. Escolhes a pessoa e envias."],
      ig && ["Instagram", t, `https://ig.me/m/${encodeURIComponent(ig)}`, `Copia a mensagem e abre a conversa com @${ig}. É só colar.`],
      tt && ["TikTok", cqTexto(c, tok, true), `https://www.tiktok.com/@${encodeURIComponent(tt)}`, `Copia a mensagem e abre o perfil @${tt}. No TikTok o link não abre com um toque, por isso a mensagem pede para o copiar.`]].filter(Boolean);
    A.openModal(`<div class="pp cqe"><h3>Mensagem para ${esc(nomeP(c))}</h3>
      <ul>${L.map(([n, x, h, s]) => `<li><a href="${esc(h)}" target="_blank" rel="noopener" data-act="cq-envia" data-t="${esc(x)}"><b>${n}</b><span>${esc(s)}</span></a></li>`).join("")}</ul>
      <pre>${esc(t)}</pre>
      <div class="row"><button class="btn btn-soft" type="button" data-act="cq-copia">Copiar a mensagem</button></div>
      ${lig ? `<p class="cqe-l">Este parceiro já participa, por isso a mensagem não leva link pessoal. Se a pessoa mudou de conta, <button type="button" data-act="cq-novo" data-c="${esc(c)}">cria um link novo</button>.</p>` : ""}
      <button class="pwn-n" type="button" data-act="modal-close">Fechar</button></div>`);
  }
  /* copia já, antes de o telemóvel mudar para a outra app */
  function cqCopia(t, junto) {
    const x = document.createElement("textarea"); x.value = t; x.setAttribute("readonly", ""); x.style.cssText = "position:absolute;left:-9999px;top:0;font-size:16px"; junto.append(x); x.select(); x.setSelectionRange(0, t.length);
    let ok = false; try { ok = document.execCommand("copy"); } catch (e) { /* tenta a seguir */ } x.remove();
    if (navigator.clipboard) { const p = navigator.clipboard.writeText(t).then(() => true, () => ok); return p; } return Promise.resolve(ok);
  }
  async function cqMostra() {
    const h = location.hash; if (!A.CONTA.on || !A.CONTA.user || !/^#(conta|parcerias-admin)$/.test(h)) return;
    let d; try { d = await cqPede(); } catch (e) { return; }
    if (!d || !d.parceiro || !d.premios || location.hash !== h) return;
    if (d.dono) cqD = d;
    for (let i = 0; i < 40; i++) {
      if (location.hash !== h) return; if (document.getElementById("cq")) return;
      const dono = h === "#conta" && d.dono, el = dono ? $(".page-head", app) : h === "#conta" ? document.getElementById("parc-painel") : ($("#pa-body", app) || {}).firstElementChild ? $("#pa-body", app) : null;
      if (el && dono) { el.insertAdjacentHTML("afterend", cqCartao(d)); semFab(true); sobePodio(); return; }
      if (el && h === "#conta") { if (d.meus && d.meus.length) { el.insertAdjacentHTML("beforebegin", cqCartao(d)); semFab(true); sobePodio(); } return; }
      if (el && d.dono) { el.insertAdjacentHTML("afterbegin", cqAdmin(d)); return; }
      await espera(150);
    }
  }
  /* o parceiro abre o link pessoal, vê as regras e liga a conta dele ao código */
  let cqMau = null;
  async function parceiro() {
    cqLe();
    const t = cqTok(), painel = `<a class="btn btn-ouro ld-big" href="#conta">Ver o meu painel</a>`;
    /* a página volta a desenhar-se quando a conta carrega: a resposta do link fica guardada */
    const mau = (d) => (d.motivo === "ligado" ? cqCx("A tua conta já está ligada", `Está ligada ao código ${esc(d.codigo)}.`, painel)
      : d.motivo === "usado" ? cqCx("Este link já foi usado", "Cada link só serve uma vez. Se já participas, entra para veres o teu painel. Se não foste tu, pede-nos um link novo.", painel)
      : cqCx("Este link não está completo", "Abre-o outra vez a partir da mensagem que recebeste."));
    if (!t && cqMau) { mau(cqMau); return; }
    if (!t) { cqCx("Página dos parceiros", "Cada parceiro recebe um link só seu para ligar a conta. Se já ligaste a tua, o painel está na tua conta.", painel); return; }
    cqCx("Só um momento", "A abrir o teu link…");
    await contaPronta(); if (!noLink()) return;
    let d; try { d = await A.CONTA.rpc("parceria_convite", { p_token: t }); } catch (e) { d = null; }
    if (!noLink()) return;
    if (!d) { cqCx("Não foi possível abrir o link", "Verifica a ligação à internet e tenta outra vez.", cqOutraVez); return; }
    if (!d.ok) { cqMau = d; cqTok(null); mau(d); return; }
    const p = parc(d.codigo), em = A.CONTA.user && A.CONTA.user.email, k = d.concurso && fase(d.concurso) !== "fim" ? d.concurso : null, mais = k ? cqHeroi(k, "h2", "", null) + cqRegras(k) : "", lug = k ? ", a tua comissão e a classificação do concurso" : " e a tua comissão";
    if (DENTRO) noEndereco("#parceiro/" + t);
    if (d.dono) { cqCx(`Link de ${esc(p ? p.nome : d.codigo)}`, "Está a funcionar. Podes abri-lo sem o gastar: só fica usado quando o parceiro carregar em «Participar no concurso».", `<a class="btn btn-ouro ld-big" href="#parcerias-admin">Voltar aos parceiros</a>`, p && p.foto, mais); return; }
    cqCx(`Olá, ${esc(nomeP(d.codigo))}.`, em ? `${k ? "Carrega no botão para participares" : "Vais entrar"} com o código ${esc(d.codigo)}, na conta <b>${esc(em)}</b>. Ficas a ver as tuas vendas${lug}.` : `${k ? "Entra com o email que está na mensagem para participares no concurso com o código" : "Entra com a tua conta para veres as vendas do código"} ${esc(d.codigo)}${k ? "" : lug}.`,
      em ? `<button class="btn btn-ouro ld-big" type="button" data-act="cq-ligar">${k ? "Participar no concurso" : "Ligar esta conta"}</button><button class="cq-l" type="button" data-act="cq-outra">Usar outra conta</button>` : `<button class="btn btn-ouro ld-big" type="button" data-act="cq-entrar">Entrar</button>`, p && p.foto, mais);
  }
  async function cqLigar(a) {
    a.disabled = true; let r; try { r = await A.CONTA.rpc("parceria_ligar", { p_token: cqTok() }); } catch (e) { r = null; }
    a.disabled = false;
    if (!r || !r.ok) { const v = { dono: "Esta é a conta de administração. Abre o link com a conta do parceiro.", usado: "Este link já foi usado. Pede-nos um novo.", invalido: "Este link não está completo. Abre-o outra vez a partir da mensagem.", sessao: "A tua sessão acabou. Entra outra vez." }[r && r.motivo] || "Não foi possível ligar agora. Tenta outra vez."; let e = $(".plg .err", app); if (!e) { a.insertAdjacentHTML("beforebegin", `<p class="err" role="alert"></p>`); e = $(".plg .err", app); } e.textContent = v; return; }
    cqTok(null); cqE = null; cqLembra({ u: cqUser(), p: 1, t: Date.now() }); GC.event("parceiro-ligado"); A.haptic("festa"); if (!REDUCED) { const [x, y] = A.centerOf(a); A.confetti(x, y, 40); }
    location.hash = "#conta";
  }

  const acts = {
    "bj-outro": (a) => outroTeste(a.dataset.m),
    "bj-seguinte": (a) => { const m = a.dataset.m; if (st.sim && st.sim.submitted) { st.sim = null; A.saveSim(); } mesa(m, true); const h = "#testes-prontos/" + m; if (location.hash !== h) location.hash = h; else A.route(); setTimeout(() => baralhar(), 60); },
    "ev-abrir": (a) => { const id = a.dataset.id; if (id) envAbre(() => A.simStart(id)); },
    "ev-bloq": (a) => { treme($(".ev-c", a) || a).then(() => A.openPaywall("simulado")); },
    "ev-n": (a) => envEscolhe(+a.dataset.i),
    "aq-ver": (a) => { const i = +a.dataset.i; if (i === st.aqI) gavAbre(); else { gavVai(i); A.haptic("leve"); } },
    "aq-ano": (a) => { if (a.getAttribute("aria-pressed") === "true") return; gavVai(+a.dataset.i); A.haptic("leve"); },
    "aq-mais": (a) => { gavVai(st.aqI + +a.dataset.v); A.haptic("leve"); },
    "aq-abrir": gavAbre,
    "ex-comeca": () => { if (!EX) return; EX.t0 = Date.now(); EX.i = 1; EX.res = []; exGuarda(); GC.event("explicacao-comecar"); exPinta(1); },
    "ex-seg": () => { if (!EX) return; EX.i += 1; exGuarda(); exPinta(1); },
    "ex-escrito": () => { if (!EX) return; EX.esc = true; EX.i += 1; exPinta(1); },
    "ex-percebi": (a) => { if (!EX || a.disabled) return; a.disabled = true; A.haptic("leve"); const c = document.getElementById("exc"), f = c && c.lastElementChild; const vai = () => { EX.i += 1; exGuarda(); exPinta(EX.P[EX.i].tipo === "ponto" ? 0 : 1); };
      if (!f || REDUCED) { vai(); return; } c.classList.add("sai"); anima(f, [{ transform: "none", opacity: 1 }, { transform: "translate3d(-118%, -26px, 90px) rotateY(34deg) rotateZ(-13deg)", opacity: 0 }], { duration: 360, easing: "cubic-bezier(.45,0,.8,.4)" }).then(vai); },
    "ex-outra": (a) => exOutra(a),
    "ex-ouvir": exLe,
    "ex-sair": () => { if (EX) exGuarda(); EX = null; A.ouvir(null); location.hash = "#inicio"; },
    "ex-tema": () => { const x = exTema([EX.t.id].concat(EX.fora || [])); if (!x || !x.t) return; const f = (EX.fora || []).concat(EX.t.id); exMonta(x.t, x.pq); EX.fora = f.slice(-6); exAbre(); anima($(".ex0", app), [{ transform: "rotateY(-14deg) translateX(40px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 420, fill: "none" }); },
    "ex-mais": (a) => { const t = A.topicById(a.dataset.t); if (!t) return; exMonta(t, "Escolheste adiantar a de amanhã."); exPinta(1); },
    "ex-pais": () => { const t = `${EX ? EX.msg : ""} Faltam ${Math.max(0, Math.ceil((A.exameDate - Date.now()) / 864e5))} dias para o exame.`; GC.event("explicacao-pais"); window.open("https://wa.me/?text=" + encodeURIComponent(t), "_blank", "noopener"); },
    "pedir-pais": pedirPais,
    "pais-wa": () => GC.event("pais-whatsapp"),
    "pais-copiar": (a) => { (navigator.clipboard ? navigator.clipboard.writeText(paisTxt()) : Promise.reject()).then(() => { a.textContent = "Copiado"; GC.event("pais-copiar"); setTimeout(() => { a.textContent = "Copiar"; }, 1800); }).catch(() => { a.textContent = "Seleciona e copia"; }); },
    "pais-pagar": () => { GC.event("pais-pagar"); try { sessionStorage.setItem("n20:pais", "1"); } catch (e) { /* segue */ } A.AOVIVO.checkout(""); },
    "cq-link": (a) => { const u = `${SITE0()}?p=${encodeURIComponent(a.dataset.c)}`; (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(() => { a.textContent = "Link copiado"; GC.event("parceiro-link"); setTimeout(() => { a.textContent = "Copiar o meu link"; }, 1800); }).catch(() => { a.textContent = u.replace(/^https?:\/\//, ""); }); },
    "cq-msg": cqMensagem,
    "cq-novo": (a) => cqMensagem(a, true),
    "cq-copia": (a) => { const t0 = "Copiar a mensagem"; cqCopia($(".cqe pre").textContent, a.closest(".cqe")).then((ok) => { a.textContent = ok ? "Mensagem copiada" : "Seleciona e copia"; setTimeout(() => { a.textContent = t0; }, 2000); }); },
    "cq-envia": (a) => { const s = $("span", a); GC.event("parceiro-mensagem"); if (!a.dataset.t) return; cqCopia(a.dataset.t, a.closest(".cqe")).then((ok) => { a.classList.toggle("ok", ok); s.textContent = ok ? "Mensagem copiada. Cola-a na conversa." : "Não deu para copiar. Seleciona a mensagem aqui em baixo e copia."; }); },
    "cq-entrar": () => { const h = noLink() ? "#parceiro" : "#concurso"; guarda("n20:parc-volta", h); A.openLogin("parceiro", () => { if (location.hash.split("/")[0] === h) A.route(); else location.hash = h; }); },
    "cq-outra": () => { const b = document.createElement("button"); b.dataset.act = "conta-sair"; b.hidden = true; document.body.append(b); b.click(); b.remove(); },
    "cq-ligar": cqLigar,
    "cq-rever": () => A.route(),
    pq: perguntaResponde
  };
  document.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target.id === "ev") { e.preventDefault(); e.target.click(); } if (e.key === "Enter" && EX && !e.target.closest("button, a, textarea, input")) { const b = $(".exn [data-act='ex-seg'], .exc-b [data-act='ex-percebi']", app); if (b) b.click(); } });

  return { acts, vistas: { explicacao, exames, concurso, parceiro }, baseDe, histDe, testeDet, outroDaMateria, simuladoIntro, explicaCartao, contaHTML, contaLiga, perguntaHTML, paisLink, paisPedido, paisObrigado,
    menu: () => { setTimeout(() => {
        /* a conta carrega depois da página: quem abre logo #conta ou #parceiro vê a versão certa assim que ela chega */
        if (A.CONTA.user && /^#(conta|parcerias-admin)$/.test(location.hash) && $('[data-act="login"]', app)) { A.route(); return; }
        if (A.CONTA.user && $('[data-act="cq-entrar"]', app) && (noLink() || location.hash === "#concurso")) { A.route(); return; }
        /* quem entra com a Google sai da página e volta ao início: retoma a página dos parceiros */
        const v = guarda("n20:parc-volta"); if (A.CONTA.user && v && !A.CONTA.aRecarregar) { guarda("n20:parc-volta", null); if (location.hash.split("/")[0] !== v) { location.hash = v; return; } }
        cqVe(); cqMostra(); }, 0);
      const f = document.querySelector('[data-side="foto"]'); if (!f || document.querySelector('[data-side="explicacao"]')) return; const a = f.cloneNode(true); a.setAttribute("href", "#explicacao"); a.dataset.side = "explicacao"; a.removeAttribute("aria-current"); $("svg", a).outerHTML = ic("grad"); a.lastElementChild.textContent = "Explicação de hoje"; f.before(a); },
    menuMais: () => { const g = document.querySelector(".tbm-g"); if (g) g.insertAdjacentHTML("afterbegin", `<a href="#explicacao" data-act="modal-close"><i>${ic("grad")}</i>Explicação de hoje</a>`); cqMenus(); },
    largar: () => { if (EX && EX.fechada) EX = null; A.ouvir(null); foco(false); semFab(/^#(exames|simulado|testes-prontos|pais|concurso|parceiro)/.test(location.hash)); } };
};
