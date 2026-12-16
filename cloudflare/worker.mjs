/**
 * Cloudflare Worker: the same /api/track and /api/health that `node server.js` serves locally.
 *
 * The courier logic is shared through ../relay.js. The pages and assets/ are served from dist/ as
 * static assets (see wrangler.jsonc); only /api/* requests reach this code.
 */
import relay from '../relay.js';

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(req);
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      return json(405, { ok: false, error: { code: 'METHOD_NOT_ALLOWED', message: 'Only GET is supported.' } });
    }
    if (url.pathname === '/api/health') return json(200, { ok: true, upstream: relay.UPSTREAM });
    if (url.pathname !== '/api/track') return json(404, { ok: false, error: { code: 'NOT_FOUND', message: 'Not found.' } });

    const { status, body } = await relay.trackRequest(url.searchParams.get('awb'));
    return json(status, body);
  },
};
