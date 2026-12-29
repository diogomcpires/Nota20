/* Nota20 · service worker
   · ficheiros com a versão no endereço (?v=…): sai logo a cópia guardada, porque conteúdo novo traz sempre um endereço novo
   · páginas: rede primeiro, para o conteúdo novo aparecer logo; se ela não responder em 3 segundos, abre a cópia guardada
   · imagens e tipos de letra: a cópia primeiro, atualizada por trás no máximo uma vez por dia */
const CACHE = "nota20-v2", DIA = 864e5, ESPERA = 3000;
self.addEventListener("install", () => { self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
/* guarda e deita fora as versões antigas do mesmo ficheiro */
async function guarda(c, chave, res) {
  if (res.status !== 200 || res.type !== "basic" || res.redirected) return;
  await c.put(chave, res);
  if (!chave.includes("?")) return;
  for (const k of await c.keys(chave, { ignoreSearch: true })) if (k.url !== chave) await c.delete(k);
}
const busca = (c, req, chave, e) => fetch(req).then((res) => { e.waitUntil(guarda(c, chave, res.clone()).catch(() => {})); return res; });
async function copiaPrimeiro(req, e) {
  const c = await caches.open(CACHE), ha = await c.match(req.url);
  if (!ha) return busca(c, req, req.url, e).catch(async (x) => (self.navigator.onLine === false && await c.match(req.url, { ignoreSearch: true })) || Promise.reject(x));
  if (!(Date.now() - Date.parse(ha.headers.get("date")) < DIA)) e.waitUntil(busca(c, req, req.url, e).catch(() => {}));
  return ha;
}
async function redePrimeiro(req, e, chave, espera) {
  const c = await caches.open(CACHE), copia = await c.match(chave);
  const rede = busca(c, req, chave, e);
  if (!copia) return rede.catch(async (x) => (req.mode === "navigate" && await c.match(self.location.origin + "/")) || Promise.reject(x));
  /* só conta como chegada quando vem inteira */
  const inteira = rede.then((r) => r.type === "opaqueredirect" ? r : r.clone().arrayBuffer().then(() => (r.status >= 500 ? copia : r)));
  e.waitUntil(inteira.catch(() => {}));
  return new Promise((ok) => { const t = setTimeout(() => ok(copia), espera); inteira.then((r) => { clearTimeout(t); ok(r); }, () => { clearTimeout(t); ok(copia); }); });
}
self.addEventListener("fetch", (e) => {
  const req = e.request; if (req.method !== "GET" || req.headers.has("range")) return;
  const u = new URL(req.url); if (u.origin !== self.location.origin || /\.(mp4|webm|mov|mp3|m4a|pdf)$/i.test(u.pathname)) return;
  if (req.mode === "navigate") e.respondWith(redePrimeiro(req, e, u.origin + u.pathname, ESPERA));
  else if (u.searchParams.has("v") || /\.(woff2|png|jpe?g|webp|svg|ico)$/i.test(u.pathname)) e.respondWith(copiaPrimeiro(req, e));
  else e.respondWith(redePrimeiro(req, e, req.url, 8000));
});
