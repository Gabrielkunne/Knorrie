// Bewaart de versleutelde spaarpot van Knorrie. De sleutel blijft op het toestel; hier staat alleen onleesbare tekst.
const HEADERS = {
  'Access-Control-Allow-Origin': '*',        // de Android-app heeft geen eigen webadres
  'Access-Control-Allow-Methods': 'GET, PUT',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Max-Age': '86400',
  'Cache-Control': 'no-store',
};
const MAX = 1000000;
const reply = (status, body) => Response.json(body, { status, headers: HEADERS });

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: HEADERS });
    const id = (new URL(request.url).pathname.match(/^\/v1\/([0-9a-f]{64})$/) || [])[1];
    if (!id) return reply(404, { error: 'not found' });
    // Codes raden heeft zo geen zin
    const { success } = await env.LIMIET.limit({ key: request.headers.get('CF-Connecting-IP') || '-' });
    if (!success) return reply(429, { error: 'too many requests' });
    try {
      if (request.method === 'GET') {
        const row = await env.DB.prepare('SELECT rev, data FROM vaults WHERE id = ?').bind(id).first();
        return row ? reply(200, row) : reply(404, { error: 'empty' });
      }
      if (request.method === 'PUT') {
        const text = await request.text();
        if (text.length > MAX) return reply(413, { error: 'too large' });
        let body;
        try { body = JSON.parse(text); } catch { return reply(400, { error: 'bad request' }); }
        const { rev, data } = body || {};
        if (!Number.isInteger(rev) || rev < 0 || typeof data !== 'string' || !/^[A-Za-z0-9+/=]{40,}$/.test(data)) return reply(400, { error: 'bad request' });
        const now = new Date().toISOString();
        // Alleen opslaan als niemand anders er intussen iets aan veranderde
        const done = rev === 0
          ? await env.DB.prepare('INSERT INTO vaults (id, rev, data, updated) VALUES (?, 1, ?, ?) ON CONFLICT (id) DO NOTHING').bind(id, data, now).run()
          : await env.DB.prepare('UPDATE vaults SET rev = rev + 1, data = ?, updated = ? WHERE id = ? AND rev = ?').bind(data, now, id, rev).run();
        return done.meta.changes === 1 ? reply(200, { rev: rev + 1 }) : reply(409, { error: 'changed' });
      }
      return reply(405, { error: 'method' });
    } catch {
      return reply(500, { error: 'storage' });
    }
  },
};
