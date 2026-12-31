// Sends The Den's phone alerts, and keeps the listings on time (timer.js). One small store ("Book") keeps the signing key and which phones want alerts.
import { DurableObject } from 'cloudflare:workers';
import { seal, newKeys, ticketFor, b64, un64 } from './push.js';
import { tick, story, keyOf } from './timer.js';

const ORIGINS = ['https://sam-stenton.github.io'], PROJECT = 'home-hub-832f2', FIRESTORE = 'https://firestore.googleapis.com', SITE = 'https://sam-stenton.github.io/smdb/';
const PUSH = ['fcm.googleapis.com', 'updates.push.services.mozilla.com', '.push.apple.com', '.notify.windows.com'];      // the phone makers' own alert services. Nothing is ever sent anywhere else.
const WAIT = 7000, FRESH = 15 * 6e4, EACH = 8;
const say = (x, status = 200) => Response.json(x, { status });
const text = (s, n) => String(s ?? '').replace(/\s+/g, ' ').trim().slice(0, n);

export default {
  scheduled(ev, env, ctx) { ctx.waitUntil(tick(env, ev.scheduledTime)); },
  async fetch(req, env) {
    const from = req.headers.get('origin') || '', ok = (env.ORIGINS ? env.ORIGINS.split(',') : ORIGINS).includes(from);
    const cors = ok ? { 'access-control-allow-origin': from, 'access-control-allow-headers': 'content-type', 'access-control-allow-methods': 'GET, POST', 'access-control-max-age': '86400', vary: 'origin' } : {};
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    const path = new URL(req.url).pathname; if (path === '/') { let was = null; try { was = await env.BOOK.getByName('den').noted(); } catch (e) {} return new Response(`The Den alerts are running.\n${story(!!keyOf(env), was)}`, { headers: { 'cache-control': 'no-store', 'content-type': 'text/plain; charset=utf-8' } }); }
    if (!ok || !['/key', '/on', '/off', '/send'].includes(path)) return say({ error: 'no' }, 404);
    if (Number(req.headers.get('content-length') || 0) > 12000) return say({ error: 'too big' }, 413);
    let r; try { r = await env.BOOK.getByName('den').fetch(req); } catch (e) { console.error(e); r = say({ error: 'busy' }, 503); }
    r = new Response(r.body, r); for (const [k, v] of Object.entries(cors)) r.headers.set(k, v); return r;
  }
};

export class Book extends DurableObject {
  get db() { return `${this.env.FIRESTORE || FIRESTORE}/v1/projects/${this.env.PROJECT || PROJECT}/databases/(default)/documents/families/`; }
  keys() { return this.making ||= (async () => { let k = await this.ctx.storage.get('keys'); if (!k) { k = await newKeys(); await this.ctx.storage.put('keys', k); } return k; })(); }

  note(x) { return this.ctx.storage.put('timer', x); }
  noted() { return this.ctx.storage.get('timer'); }

  async fetch(req) {
    const path = new URL(req.url).pathname; if (path === '/key') return say({ key: (await this.keys()).pub });
    if (req.method !== 'POST') return say({ error: 'no' }, 405);
    let q; try { const t = await req.text(); if (t.length > 12000) return say({ error: 'too big' }, 413); q = JSON.parse(t); } catch (e) { return say({ error: 'unreadable' }, 400); }
    if (typeof q?.t !== 'string' || !/^[\w-]{1,64}$/.test(q.f || '')) return say({ error: 'unreadable' }, 400);
    const me = await this.member(q); if (!me) return say({ error: 'not in this family' }, 403);
    if (path === '/on') return this.on(q, me); if (path === '/off') return this.off(q, me); return this.send(q, me);
  }

  // The database checks the login and says no to anyone who isn't in the family, so this holds no list of people of its own.
  async read(q, part) { const r = await fetch(this.db + q.f + part, { headers: { authorization: 'Bearer ' + q.t } }); if (!r.ok) { await r.body?.cancel(); return null; } return plain({ mapValue: { fields: (await r.json()).fields || {} } }); }
  async member(q) {
    let uid; try { const c = JSON.parse(new TextDecoder().decode(un64(q.t.split('.')[1]))); uid = c.user_id || c.sub; } catch (e) { return null; }
    const fam = uid && await this.read(q, '?mask.fieldPaths=members&mask.fieldPaths=people'), p = fam?.members?.[uid]; return p ? { uid, p, fam } : null;
  }

  async on(q, me) {
    if (me.p === 'tv') return say({ error: 'phones only' }, 400); const s = q.sub; let u; try { u = new URL(s.endpoint); } catch (e) { return say({ error: 'unreadable' }, 400); }
    const hosts = this.env.PUSH ? this.env.PUSH.split(',') : PUSH, safe = (u.protocol === 'https:' || this.env.PUSH) && !u.username && hosts.some(h => h.startsWith('.') ? u.hostname.endsWith(h) : u.hostname === h);
    try { if (!safe || s.endpoint.length > 1500 || un64(s.keys.p256dh).length !== 65 || un64(s.keys.auth).length !== 16) throw 0; } catch (e) { return say({ error: 'unreadable' }, 400); }
    // One phone belongs to one person at a time, so signing in as someone else moves it.
    const id = await short(s.endpoint); for (const [k, v] of await this.ctx.storage.list({ prefix: 'sub:' })) if (v.id === id) await this.ctx.storage.delete(k);
    const at = `sub:${q.f}:${me.p}:`, mine = [...await this.ctx.storage.list({ prefix: at })].sort((a, b) => a[1].at - b[1].at); for (const [k] of mine.slice(0, Math.max(0, mine.length - EACH + 1))) await this.ctx.storage.delete(k);
    await this.ctx.storage.put(at + id, { id, uid: me.uid, endpoint: s.endpoint, p256dh: s.keys.p256dh, auth: s.keys.auth, at: Date.now() }); return say({ ok: true });
  }
  async off(q, me) { const id = await short(String(q.endpoint || '')); await this.ctx.storage.delete(`sub:${q.f}:${me.p}:${id}`); return say({ ok: true }); }

  async send(q, me) {
    if (typeof q.id !== 'string' || q.id.length > 400) return say({ error: 'unreadable' }, 400);
    this.ctx.waitUntil(this.tell(q, me).catch(e => console.error('alert', e?.message))); return say({ ok: true }, 202);
  }
  async tell(q, me) {
    // A new pick waits a few seconds, so tapping Undo straight away means no alert.
    const look = async () => (await this.read(q, '/shared/watchlist?mask.fieldPaths=sent'))?.sent?.[q.id]; let e = await look(); if (!e?.m?.t) return;
    const back = !!(e.done || (e.re && e.re !== e.rs)); if (e.done === 'skip') return;             // a skip is never passed on
    if (!back && e.re) return;
    if (!back) { await new Promise(ok => setTimeout(ok, Number(this.env.WAIT || WAIT))); const now = await look(); if (!now || now.at !== e.at || now.done || now.re) return; e = now; }
    if (Date.now() - (back ? e.ans || 0 : e.at || 0) > FRESH) return;
    const did = `did:${q.f}:${await short(q.id)}`, mark = [e.at, e.done || '', e.re || ''].join('|'); if ((await this.ctx.storage.get(did))?.mark === mark) return; await this.ctx.storage.put(did, { mark, at: Date.now() });
    const to = back ? e.from : e.to, who = text(me.fam.people?.[back ? e.to : e.from]?.n, 40), t = text(e.m.t, 120); if (!who || !me.fam.people?.[to]) return;
    const note = back ? { title: e.done === 'add' ? `${who} added ${t}` : e.re ? `${who} replied about ${t}` : `${who} says sounds good`, body: e.re ? text(e.re, 60) : e.done === 'add' ? 'It’s on their list now' : t } : { title: `${who} sent you ${t}`, body: text(e.msg, 60) || 'Tap to have a look' };
    await this.push(q.f, to, me.fam, { ...note, tag: did.split(':')[2] + (back ? 'b' : '') }); await this.tidy();
  }
  async push(f, p, fam, note) {
    const keys = await this.keys(), body = new TextEncoder().encode(JSON.stringify(note));
    await Promise.all([...await this.ctx.storage.list({ prefix: `sub:${f}:${p}:` })].map(async ([k, s]) => {
      if (fam.members[s.uid] !== p) return this.ctx.storage.delete(k);                           // no longer that person
      const r = await fetch(s.endpoint, { method: 'POST', redirect: 'manual', signal: AbortSignal.timeout(10000), headers: { ttl: '259200', urgency: 'high', 'content-encoding': 'aes128gcm', 'content-type': 'application/octet-stream', authorization: await ticketFor(keys, new URL(s.endpoint).origin, SITE) }, body: await seal(body, un64(s.p256dh), un64(s.auth)) });
      const why = r.ok ? (await r.body?.cancel(), '') : (await r.text()).slice(0, 200); if (r.status === 404 || r.status === 410) await this.ctx.storage.delete(k); else if (!r.ok) console.error('refused', r.status, why);
    }).map(x => x.catch(e => console.error('push', e?.message))));
  }
  async tidy() { for (const [k, v] of await this.ctx.storage.list({ prefix: 'did:' })) if (Date.now() - v.at > 7 * 864e5) await this.ctx.storage.delete(k); }
}
const short = async s => b64(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))).slice(0, 12));
const plain = v => 'mapValue' in v ? Object.fromEntries(Object.entries(v.mapValue.fields || {}).map(([k, x]) => [k, plain(x)])) : 'arrayValue' in v ? (v.arrayValue.values || []).map(plain) : 'integerValue' in v ? Number(v.integerValue) : 'nullValue' in v ? null : Object.values(v)[0];
