// O iPhone pede os vídeos aos bocados (Range) e só os mostra se vierem assim. O Cloudflare devolve ficheiros inteiros, por isso cortamos nós.
export default {
  async fetch(pedido, env) {
    const r = await env.ASSETS.fetch(pedido);
    if (r.status !== 200) return r;
    const h = new Headers(r.headers); h.set("Accept-Ranges", "bytes");
    const m = /^bytes=(\d*)-(\d*)$/.exec((pedido.headers.get("Range") || "").trim()), se = pedido.headers.get("If-Range");
    if (pedido.method !== "GET" || !m || (!m[1] && !m[2]) || (se && se !== r.headers.get("ETag"))) return new Response(r.body, { status: 200, headers: h });
    const tudo = await r.arrayBuffer(), n = tudo.byteLength;
    const de = m[1] ? Number(m[1]) : Math.max(0, n - Number(m[2])), ate = m[1] && m[2] ? Math.min(Number(m[2]), n - 1) : n - 1;
    if (de >= n || de > ate) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${n}` } });
    h.set("Content-Range", `bytes ${de}-${ate}/${n}`); h.set("Content-Length", String(ate - de + 1)); h.delete("Content-Encoding");
    return new Response(tudo.slice(de, ate + 1), { status: 206, headers: h });
  },
};
