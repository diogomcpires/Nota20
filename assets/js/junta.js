/* Nota20 · junta o progresso de vários aparelhos da mesma conta.
   Tudo o que o aluno fez fica, venha do telemóvel ou do computador. Só quando os dois mexeram
   na mesma coisa é que se escolhe: fica a alteração mais recente.
   Os dados vêm e vão como estão no navegador: { chave: "texto JSON" }.
   _t = a hora de cada alteração; _c = o XP que cada aparelho somou. */
(function () {
  "use strict";
  const SOMA = { awarded: 0, badges: 0, days: 120 };             /* listas em que só se acrescenta (e o máximo a guardar) */
  const CONJ = new Set(["studied"]);                             /* listas em que também se pode tirar */
  const MAPAS = new Set(["res", "drafts", "simHist", "simPausa", "planDone", "tentativas", "srs", "desafioHist", "prontoMesa"]);
  const LISTAS = { explicHist: 150 };
  const CONTA = ["xp", "fixed"];                                 /* contadores */
  const PERIODO = { xpHoje: "dia", rankXP: "semana" };           /* contadores que recomeçam: hoje e esta semana */
  const especial = (k) => k === "_t" || k === "_c" || CONTA.includes(k) || !!PERIODO[k];

  const le = (s, d) => { if (typeof s !== "string") return d; try { const v = JSON.parse(s); return v == null ? d : v; } catch (e) { return d; } };
  const mapa = (s) => { const v = le(s, {}); return v && typeof v === "object" && !Array.isArray(v) ? v : {}; };
  const lista = (s) => { const v = le(s, []); return Array.isArray(v) ? v : []; };
  const num = (v) => (typeof v === "number" && isFinite(v) ? v : 0);
  const tem = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const agora = () => Math.max(1, Math.floor(Date.now() / 1000) - 1767225600); /* segundos desde 1 jan 2026 */
  const ordenado = (v) => (v && typeof v === "object" ? (Array.isArray(v) ? v.map(ordenado) : Object.keys(v).sort().reduce((o, k) => { o[k] = ordenado(v[k]); return o; }, {})) : v);
  const igual = (a, b) => a === b || JSON.stringify(ordenado(a)) === JSON.stringify(ordenado(b));

  /* sem hora para comparar (dados antigos): fica o que mostra mais trabalho feito */
  function melhor(k, a, b) {
    if (k === "res") { const x = !!(a && a.ok), y = !!(b && b.ok); if (x !== y) return x ? a : b; }
    if (k === "drafts") { const x = String(a || "").length, y = String(b || "").length; if (x !== y) return x > y ? a : b; }
    if (k === "tentativas") { const x = ((a && a.v) || []).length, y = ((b && b.v) || []).length; if (x !== y) return x > y ? a : b; }
    if (k === "simHist") { const x = num(a && a.at), y = num(b && b.at); if (x !== y) return x > y ? a : b; }
    if (k === "srs") { const x = num(a && a[0]), y = num(b && b[0]); if (x !== y) return x > y ? a : b; }
    if (k === "desafioHist") { if (num(a) !== num(b)) return num(a) > num(b) ? a : b; }
    return JSON.stringify(ordenado(a)) >= JSON.stringify(ordenado(b)) ? a : b; /* o mesmo resultado nos dois aparelhos */
  }

  /* ---------- contadores ---------- */
  const baseDe = (o) => { /* quem ainda não tem _c: o que lá está passa a ser a base */
    const b = {}; CONTA.forEach((k) => { b[k] = num(le(o[k], 0)); });
    for (const k in PERIODO) { const v = le(o[k], null); if (v && v[PERIODO[k]]) b[k] = [String(v[PERIODO[k]]), num(v.xp)]; }
    return b;
  };
  const totalDe = (C, k) => Object.values(C).reduce((s, d) => s + num(d && d[k]), 0);
  function periodoDe(C, k) {
    let p = ""; for (const d of Object.values(C)) if (d && d[k] && d[k][0] > p) p = d[k][0];
    return p ? [p, Object.values(C).reduce((s, d) => s + (d && d[k] && d[k][0] === p ? num(d[k][1]) : 0), 0)] : null;
  }
  function juntaC(N, L) {
    const cn = le(N._c, null), cl = le(L._c, null), C = {};
    const a = cn || { b: baseDe(N) }, b = cl || { b: baseDe(L) };
    for (const dev of new Set([...Object.keys(a), ...Object.keys(b)])) {
      const x = a[dev] || {}, y = b[dev] || {}, o = C[dev] = {};
      CONTA.forEach((k) => { const m = Math.max(num(x[k]), num(y[k])); if (m || dev === "b") o[k] = m; });
      for (const k in PERIODO) {
        const p = x[k], q = y[k]; if (!p && !q) continue;
        o[k] = !p ? q : !q ? p : p[0] === q[0] ? [p[0], Math.max(num(p[1]), num(q[1]))] : p[0] > q[0] ? p : q;
      }
    }
    /* um dos lados é de uma versão antiga da app: o total é o maior dos dois, sem somar duas vezes */
    if (!cn !== !cl) CONTA.forEach((k) => {
      const t = Math.max(num(le(N[k], 0)), num(le(L[k], 0))), outros = totalDe(C, k) - num(C.b && C.b[k]);
      C.b = C.b || {}; C.b[k] = Math.max(0, t - outros);
    });
    return C;
  }

  /* ---------- a junção: N = o que está na conta, L = o que está neste aparelho ---------- */
  function juntar(N, L) {
    N = N || {}; L = L || {};
    const tN = mapa(N._t), tL = mapa(L._t), T = {}, out = {};
    const quando = (t, k, e) => num(e === undefined ? t[k] : (t[k] && typeof t[k] === "object" ? t[k][e] : 0));
    const poe = (k, v) => { /* mantém o texto que já lá estava quando o conteúdo é o mesmo */
      out[k] = tem(L, k) && igual(le(L[k], null), v) ? L[k] : tem(N, k) && igual(le(N[k], null), v) ? N[k] : JSON.stringify(v);
    };
    const maisN = num(le(N.xp, 0)) > num(le(L.xp, 0));
    for (const k of new Set([...Object.keys(N), ...Object.keys(L)])) {
      if (especial(k)) continue;
      if (tem(SOMA, k)) {
        let v = [...new Set([...lista(N[k]), ...lista(L[k])])];
        if (k === "days") v.sort();
        if (SOMA[k]) v = v.slice(-SOMA[k]);
        const l = lista(L[k]), n = lista(N[k]), mesmos = (x) => x.length === v.length && x.every((e) => v.includes(e));
        out[k] = tem(L, k) && mesmos(l) ? L[k] : tem(N, k) && mesmos(n) ? N[k] : JSON.stringify(v);
      } else if (tem(LISTAS, k)) {
        const vistos = new Set(), v = [];
        [...lista(N[k]), ...lista(L[k])].forEach((e) => { const s = JSON.stringify(e); if (!vistos.has(s)) { vistos.add(s); v.push(e); } });
        v.sort((a, b) => { const x = JSON.stringify(a), y = JSON.stringify(b); return x < y ? -1 : x > y ? 1 : 0; }); /* começam pela data */
        poe(k, v.slice(-LISTAS[k]));
      } else if (CONJ.has(k)) {
        const n = new Set(lista(N[k])), l = new Set(lista(L[k])), v = [], t = {};
        for (const e of new Set([...n, ...l, ...Object.keys(tN[k] || {}), ...Object.keys(tL[k] || {})])) {
          const a = quando(tN, k, e), b = quando(tL, k, e), m = Math.max(a, b);
          if (m) t[e] = m;
          if (n.has(e) && l.has(e) || n.has(e) && a >= b || l.has(e) && b >= a) v.push(e);
        }
        if (Object.keys(t).length) T[k] = t;
        const mesmos = (x) => x.size === v.length && v.every((e) => x.has(e));
        out[k] = tem(L, k) && mesmos(l) ? L[k] : tem(N, k) && mesmos(n) ? N[k] : JSON.stringify(v);
      } else if (MAPAS.has(k)) {
        const n = mapa(N[k]), l = mapa(L[k]), v = {}, t = {};
        for (const e of new Set([...Object.keys(n), ...Object.keys(l), ...Object.keys(tN[k] || {}), ...Object.keys(tL[k] || {})])) {
          const a = quando(tN, k, e), b = quando(tL, k, e), m = Math.max(a, b), en = tem(n, e), el = tem(l, e);
          if (m) t[e] = m;
          if (en && el) v[e] = igual(n[e], l[e]) ? l[e] : a > b ? n[e] : b > a ? l[e] : melhor(k, n[e], l[e]);
          else if (en && a >= b) v[e] = n[e];
          else if (el && b >= a) v[e] = l[e];
        }
        if (Object.keys(t).length) T[k] = t;
        poe(k, v);
      } else {
        const a = quando(tN, k), b = quando(tL, k), m = Math.max(a, b);
        if (m) T[k] = m;
        if (!tem(N, k)) out[k] = L[k];
        else if (!tem(L, k)) out[k] = N[k];
        else out[k] = a > b ? N[k] : b > a ? L[k] : igual(le(N[k], null), le(L[k], null)) ? L[k] : maisN ? N[k] : L[k];
      }
    }
    const C = juntaC(N, L);
    CONTA.forEach((k) => { if (tem(N, k) || tem(L, k)) poe(k, totalDe(C, k)); });
    for (const k in PERIODO) { const p = periodoDe(C, k); if (p && (tem(N, k) || tem(L, k))) poe(k, { [PERIODO[k]]: p[0], xp: p[1] }); }
    poe("_c", C); poe("_t", T);
    const difere = (de) => Object.keys(out).filter((k) => !tem(de, k) || (de[k] !== out[k] && !igual(le(de[k], null), le(out[k], null))));
    return { dados: out, paraCa: difere(L), paraLa: difere(N) };
  }

  /* ---------- a hora de cada alteração, anotada quando a app guarda ----------
     ler(k) e por(k, texto) mexem no navegador; naConta(k) devolve o último texto conhecido da conta */
  function anotador({ ler, por, naConta, dev }) {
    const visto = {}; /* o que esta página conhece de cada chave: serve para saber o que mudou */
    const lembra = () => { for (const k of [...MAPAS, ...CONJ, ...CONTA, ...Object.keys(PERIODO)]) visto[k] = ler(k); };
    lembra();
    if (ler("_c") == null) por("_c", JSON.stringify({ b: baseDe(CONTA.concat(Object.keys(PERIODO)).reduce((o, k) => { o[k] = ler(k); return o; }, {})) }));
    function anota(k, valor) {
      if (k[0] === "_" || tem(SOMA, k) || tem(LISTAS, k)) return;
      const novo = JSON.stringify(valor);
      if (CONTA.includes(k)) {
        const d = num(valor) - num(le(visto[k], 0)); visto[k] = novo;
        if (d > 0) { const C = mapa(ler("_c")), m = C[dev] = C[dev] || {}; m[k] = num(m[k]) + d; por("_c", JSON.stringify(C)); }
        return;
      }
      if (PERIODO[k]) {
        const p = valor && String(valor[PERIODO[k]] || ""), a = le(visto[k], null); visto[k] = novo; if (!p) return;
        const d = num(valor.xp) - (a && String(a[PERIODO[k]]) === p ? num(a.xp) : 0);
        if (d > 0) { const C = mapa(ler("_c")), m = C[dev] = C[dev] || {}; m[k] = m[k] && m[k][0] === p ? [p, num(m[k][1]) + d] : [p, d]; por("_c", JSON.stringify(C)); }
        return;
      }
      const T = mapa(ler("_t")), h = agora();
      if (MAPAS.has(k) || CONJ.has(k)) {
        const ob = (s) => (CONJ.has(k) ? lista(s).reduce((o, e) => { o[e] = 1; return o; }, {}) : mapa(s));
        const a = ob(visto[k]), b = ob(novo), c = ob(naConta(k)), t = T[k] && typeof T[k] === "object" ? T[k] : {};
        for (const e in b) if (!tem(a, e) || !igual(a[e], b[e])) t[e] = h;
        for (const e in a) if (!tem(b, e)) { if (tem(c, e)) t[e] = h; else delete t[e]; } /* só interessa saber que se tirou se a conta ainda o tem */
        visto[k] = novo; T[k] = t;
      } else T[k] = h;
      por("_t", JSON.stringify(T));
    }
    return { anota, lembra };
  }

  const api = { juntar, anotador };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else window.N20JUNTA = api;
})();
