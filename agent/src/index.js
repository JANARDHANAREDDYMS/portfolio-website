const json = (body, status = 200) => Response.json(body, {
  status,
  headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' },
});

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/health' && request.method === 'GET') {
      return json({ status: 'ok', chat: 'not_configured' });
    }
    if (pathname !== '/api/chat') return json({ error: 'Not found' }, 404);
    if (request.method !== 'POST') {
      return new Response(null, { status: 405, headers: { Allow: 'POST' } });
    }
    // Unknown locations fail closed. Local requests have no Cloudflare geo data.
    const allowed = (env.ALLOWED_CONTINENTS || '').split(',');
    if (!request.cf?.continent || !allowed.includes(request.cf.continent)) {
      return json({ error: 'Chat is available only in North America and Europe.' }, 403);
    }
    // No model calls or conversation storage until behavior and sources are approved.
    return json({ error: 'The portfolio assistant is not available yet.' }, 503);
  },
};
