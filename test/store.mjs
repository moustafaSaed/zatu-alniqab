// Runs the shop locally and checks who can change it: npm test
import { spawn } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import assert from 'node:assert/strict';

const port = 8799, base = `http://127.0.0.1:${port}`, pw = 'test-password-1';
const dev = spawn('npx', ['wrangler', 'dev', '--port', port, '--var', `ADMIN_PASSWORD:${pw}`, '--persist-to', mkdtempSync(`${tmpdir()}/shop-`)], { stdio: 'ignore', detached: true });
const call = (path, method, body, cookie, head = { 'x-store': '1' }) =>
  fetch(base + '/api/' + path, { method, body, headers: { ...head, ...(cookie && { cookie }) } });
const shop = async (cookie) => {
  const t = await (await fetch(base + '/', { headers: cookie ? { cookie } : {} })).text();
  const m = /data-rev="(\d+)"( data-owner)?>(.*?)<\/script>/s.exec(t);
  return { rev: +m[1], owner: !!m[2], data: JSON.parse(m[3]) };
};
try {
  for (let i = 0; ; i++) { try { await fetch(base); break; } catch (e) { if (i > 60) throw e; await new Promise((r) => setTimeout(r, 500)); } }
  const s = await shop();
  assert.equal(s.owner, false);
  const put = (rev, data, cookie, head) => call('data', 'PUT', JSON.stringify({ rev, data }), cookie, head);
  assert.equal((await put(s.rev, s.data)).status, 401, 'a visitor cannot save');
  assert.equal((await put(s.rev, s.data, `store_session=9999999999999.${'0'.repeat(64)}`)).status, 401, 'a forged cookie cannot save');
  assert.equal((await call('image', 'POST', new Uint8Array([255, 216, 255]))).status, 401, 'a visitor cannot upload');
  assert.equal((await call('login', 'POST', '{"password":"wrong"}')).status, 401);
  const ok = await call('login', 'POST', JSON.stringify({ password: pw }));
  assert.equal(ok.status, 200);
  const cookie = ok.headers.get('set-cookie').split(';')[0];
  assert.equal((await shop(cookie)).owner, true);
  assert.equal((await put(s.rev, s.data, cookie, {})).status, 403, 'another site cannot save for the owner');
  s.data.items[0].p = 175;
  assert.equal((await put(s.rev, s.data, cookie)).status, 200);
  assert.equal((await shop()).data.items[0].p, 175, 'visitors see the new price');
  const late = await put(s.rev, s.data, cookie);
  assert.equal(late.status, 409, 'an out-of-date save does not overwrite');
  assert.equal((await late.json()).data.items[0].p, 175);
  assert.equal((await put(s.rev + 1, { ...s.data, items: 'x' }, cookie)).status, 400);
  assert.equal((await call('image', 'POST', '<svg onload=alert(1)>', cookie)).status, 400);
  const up = await call('image', 'POST', new Uint8Array([255, 216, 255, 1, 2]), cookie);
  const pic = await fetch(base + (await up.json()).src);
  assert.equal(pic.headers.get('content-type'), 'image/jpeg');
  assert.equal((await pic.arrayBuffer()).byteLength, 5);
  let last; for (let i = 0; i < 12; i++) last = (await call('login', 'POST', '{"password":"x"}')).status;
  assert.equal(last, 429, 'guessing is slowed down');
  console.log('all checks passed');
} finally { process.kill(-dev.pid); }
