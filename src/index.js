import defaults from './default-data.json';

const MAX_DATA = 1_000_000;
const MAX_IMAGE = 1_500_000;
const SESSION_DAYS = 90;
const enc = new TextEncoder();

const json = (body, status = 200, headers = {}) =>
  Response.json(body, { status, headers: { 'cache-control': 'no-store', ...headers } });
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');

// ---------- storage: one row for the shop, one row per uploaded photo ----------
async function setup(db) {
  await db.batch([
    db.prepare('CREATE TABLE IF NOT EXISTS shop (id INTEGER PRIMARY KEY CHECK (id = 1), rev INTEGER NOT NULL, data TEXT NOT NULL)'),
    db.prepare('CREATE TABLE IF NOT EXISTS images (id TEXT PRIMARY KEY, body BLOB NOT NULL)'),
    db.prepare('INSERT OR IGNORE INTO shop (id, rev, data) VALUES (1, 1, ?)').bind(JSON.stringify(defaults)),
  ]);
}
const readShop = async (db) => {
  const get = () => db.prepare('SELECT rev, data FROM shop WHERE id = 1').first();
  try {
    const row = await get();
    if (row) return row;
  } catch (e) {
    if (!/no such table/i.test(String(e))) throw e;
  }
  await setup(db);
  return get();
};

// ---------- sign-in: a signed cookie, keyed by the password, so a new password signs everyone out ----------
const hmac = async (secret, text) => {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', key, enc.encode(text)));
};
const same = async (a, b) => {
  const [x, y] = await Promise.all([a, b].map((s) => crypto.subtle.digest('SHA-256', enc.encode(s))));
  return crypto.subtle.timingSafeEqual(x, y);
};
const password = (env) => (env.ADMIN_PASSWORD?.length >= 8 ? env.ADMIN_PASSWORD : null);
const cookie = (value, age) => `store_session=${value}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${age}`;
async function signedIn(request, env) {
  const m = /(?:^|;\s*)store_session=(\d+)\.([0-9a-f]{64})/.exec(request.headers.get('cookie') || '');
  if (!m || !password(env) || +m[1] < Date.now()) return false;
  return same(m[2], await hmac(password(env), `session:${m[1]}`));
}

// ---------- page ----------
async function page(request, env, url) {
  const [row, owner] = await Promise.all([
    readShop(env.DB).catch((e) => {
      console.error(JSON.stringify({ message: 'shop read failed', error: String(e) }));
      return { rev: 0, data: JSON.stringify(defaults) }; // visitors still get a shop
    }),
    signedIn(request, env),
  ]);
  const d = JSON.parse(row.data);
  const desc = 'كتيبات أطفال إسلامية، كشاكيل سلك، براويز، أذكار وورق متابعة. اختار منتجاتك واطلب على واتساب.';
  const admin = url.pathname === '/admin';
  const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>ذات النقاب</title>
<meta name="description" content="${desc}">
${admin ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url.origin}/">`}
<meta name="theme-color" content="#ffffff">
<meta property="og:type" content="website"><meta property="og:locale" content="ar_EG">
<meta property="og:title" content="ذات النقاب"><meta property="og:description" content="${desc}">
<meta property="og:url" content="${url.origin}/"><meta property="og:image" content="${url.origin}/og.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/icon.png"><link rel="apple-touch-icon" href="/icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@700&family=Readex+Pro:wght@400;500;600&display=swap">
<link rel="stylesheet" href="/style.css">
</head>
<body>
<div id="root"></div>
<noscript>للطلب ابعت على واتساب: ${esc(d.phone)}</noscript>
<script type="application/json" id="data" data-rev="${row.rev}"${owner ? ' data-owner' : ''}>${JSON.stringify(d).replace(/</g, '\\u003c')}</script>
<script src="/app.js"></script>
</body>
</html>`;
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'private, no-cache',
      'x-content-type-options': 'nosniff',
      'x-frame-options': 'DENY',
      'referrer-policy': 'strict-origin-when-cross-origin',
      'content-security-policy':
        "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' blob: data:; frame-ancestors 'none'; base-uri 'none'; form-action 'self'",
    },
  });
}

const okImage = (s) => typeof s === 'string' && /^\/(img|photo)\/[\w.-]+$/.test(s);
const okShop = (d) =>
  d && typeof d === 'object' && /^\d{10,15}$/.test(d.phone) && typeof d.title === 'string' &&
  [d.logo, d.shelf, d.secs, d.items].every(Array.isArray) && d.logo.length === 2 && d.logo.every(okImage) &&
  d.shelf.every((x) => Array.isArray(x) && okImage(x[0])) &&
  d.secs.every((s) => s && typeof s.id === 'string') &&
  d.items.every((p) => p && typeof p.id === 'string' && typeof p.n === 'string' && Array.isArray(p.i) && p.i.every(okImage) &&
    d.secs.some((s) => s.id === p.s) &&
    (p.o === undefined || (Array.isArray(p.o) && p.o.every((o) => o && Array.isArray(o.v) && o.v.length && o.v.every((v) => v && (v.i === undefined || okImage(v.i)))))));

// reads at most `max` bytes, whatever length the client claims
async function readBody(request, max) {
  const chunks = [];
  let size = 0;
  for await (const c of request.body ?? []) {
    size += c.byteLength;
    if (size > max) return null;
    chunks.push(c);
  }
  return new Uint8Array(await new Blob(chunks).arrayBuffer());
}

async function api(request, env, path) {
  // a custom header cannot be sent from another site without permission, so forms elsewhere cannot act for the owner
  if (request.headers.get('x-store') !== '1') return json({ error: 'forbidden' }, 403);

  if (path === 'login' && request.method === 'POST') {
    if (!password(env)) return json({ error: 'no password set' }, 503);
    const ip = request.headers.get('cf-connecting-ip') || 'local';
    if (!(await env.LOGIN_LIMIT.limit({ key: ip })).success) return json({ error: 'slow down' }, 429);
    const raw = await readBody(request, 2000);
    let given = '';
    try { given = String(JSON.parse(new TextDecoder().decode(raw)).password ?? ''); } catch { /* wrong below */ }
    if (!(await same(given, password(env)))) return json({ error: 'wrong password' }, 401);
    const until = Date.now() + SESSION_DAYS * 864e5;
    return json({ ok: true }, 200, { 'set-cookie': cookie(`${until}.${await hmac(password(env), `session:${until}`)}`, SESSION_DAYS * 86400) });
  }
  if (path === 'logout' && request.method === 'POST') return json({ ok: true }, 200, { 'set-cookie': cookie('', 0) });

  if (!(await signedIn(request, env))) return json({ error: 'sign in' }, 401);

  if (path === 'data' && request.method === 'PUT') {
    const raw = await readBody(request, MAX_DATA);
    if (!raw) return json({ error: 'too large' }, 413);
    let body;
    try { body = JSON.parse(new TextDecoder().decode(raw)); } catch { return json({ error: 'bad json' }, 400); }
    if (!Number.isInteger(body?.rev) || !okShop(body.data)) return json({ error: 'bad data' }, 400);
    await readShop(env.DB); // makes the tables on a new database
    const done = await env.DB.prepare('UPDATE shop SET data = ?, rev = rev + 1 WHERE id = 1 AND rev = ? RETURNING rev')
      .bind(JSON.stringify(body.data), body.rev).first();
    if (done) return json({ rev: done.rev });
    const now = await readShop(env.DB); // someone else saved first: hand back theirs to merge with
    return json({ rev: now.rev, data: JSON.parse(now.data) }, 409);
  }
  if (path === 'image' && request.method === 'POST') {
    const b = await readBody(request, MAX_IMAGE);
    if (!b) return json({ error: 'too large' }, 413);
    if (b[0] !== 0xff || b[1] !== 0xd8 || b[2] !== 0xff) return json({ error: 'not a jpeg' }, 400);
    await readShop(env.DB);
    const id = `${crypto.randomUUID()}.jpg`;
    await env.DB.prepare('INSERT INTO images (id, body) VALUES (?, ?)').bind(id, b).run();
    return json({ src: `/photo/${id}` });
  }
  return json({ error: 'not found' }, 404);
}

async function photo(env, id) {
  const row = await env.DB.prepare('SELECT body FROM images WHERE id = ?').bind(id).first().catch(() => null);
  if (!row) return new Response('not found', { status: 404 });
  return new Response(new Uint8Array(row.body), {
    headers: { 'content-type': 'image/jpeg', 'cache-control': 'public, max-age=31536000, immutable', 'x-content-type-options': 'nosniff' },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname } = url;
    try {
      if (pathname.startsWith('/api/')) return await api(request, env, pathname.slice(5));
      if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('method not allowed', { status: 405 });
      if (pathname.startsWith('/photo/')) return await photo(env, pathname.slice(7));
      if (pathname === '/' || pathname === '/admin') return await page(request, env, url);
      return Response.redirect(`${url.origin}/`, 302);
    } catch (e) {
      console.error(JSON.stringify({ message: 'request failed', path: pathname, error: e instanceof Error ? e.stack : String(e) }));
      return json({ error: 'server error' }, 500);
    }
  },
};
