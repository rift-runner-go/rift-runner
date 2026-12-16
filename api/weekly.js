// Rift Runner · weekly ranking (mainnet) — Vercel serverless function
// - A week ends every Sunday 22:00 KST (13:00 UTC). Entries close 5 hours earlier (Sunday 17:00 KST).
// - A run counts only if its riftrank3.Submit transaction succeeded on Gno.land mainnet before the entry close.
//   The server reads the transaction from the chain (caller, arguments, block time); it never trusts the client's numbers.
// - One wallet per IP per week (anti multi-account). Only a salted hash of the IP is stored.
// - Prizes (top 10, 20 GNOT in total) are paid by the admin from the admin's wallet after the week is counted.
// - Uses the same Upstash Redis env vars as api/coupon.js. ADMIN_KEY unlocks the full results list.
const crypto = require('crypto');
const RPC = 'https://rpc.gno.land';
const REALM = 'gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/riftrank3';
const REALMS = [REALM, 'gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/riftrank4']; // v4 keeps the weekly board and prize on chain; both count here while the game moves over
const PRIZES = [5, 4, 3, 2, 1.5, 1.5, 1, 1, 0.5, 0.5];
const WEEK = 7 * 864e5, CLOSE_BEFORE = 5 * 3600e3;
const BOSS_MIN = 780; // same as BOSS_T in index.html: the boss appears at 13:00

const kvUrl = () => process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '';
const kvTok = () => process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
async function kv(cmd) {
  const r = await fetch(kvUrl(), { method: 'POST', headers: { Authorization: 'Bearer ' + kvTok(), 'Content-Type': 'application/json' }, body: JSON.stringify(cmd) });
  const j = await r.json();
  if (j.error) throw new Error('KV: ' + j.error);
  return j.result;
}
const send = (res, code, obj) => { res.statusCode = code; res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(obj)); };
const clientIp = req => String(req.headers['x-forwarded-for'] || req.headers['x-real-ip'] || '').split(',')[0].trim().slice(0, 64);
const ipHash = req => crypto.createHash('sha256').update('rift-weekly|' + (process.env.ADMIN_KEY || kvTok()) + '|' + clientIp(req)).digest('hex').slice(0, 32);
const isAdmin = req => !!process.env.ADMIN_KEY && String(req.headers['x-admin-key'] || '') === process.env.ADMIN_KEY;
async function body(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body || '{}');
  let raw = ''; for await (const c of req) { raw += c; if (raw.length > 4000) throw new Error('TOO_BIG'); }
  return JSON.parse(raw || '{}');
}

// Week that contains ms: ends at the next Sunday 13:00 UTC.
function weekOf(ms) {
  const d = new Date(ms), day = d.getUTCDay();
  let dl = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + ((7 - day) % 7), 13, 0, 0);
  if (dl <= ms) dl += WEEK;
  return { id: new Date(dl).toISOString().slice(0, 10), deadline: dl, closeAt: dl - CLOSE_BEFORE, start: dl - WEEK };
}
const score = (sec, kills, boss, mini) => (boss > 0 ? (3601 - boss) * 1e9 : 0) + Math.min(3600, sec) * 1e5 + Math.min(99999, kills + mini);

async function qeval(expr) {
  const hex = Buffer.from(expr, 'utf8').toString('hex');
  const r = await fetch(RPC + '/abci_query?path=%22vm/qeval%22&data=0x' + hex, { cache: 'no-store' });
  const j = await r.json(); const rb = j && j.result && j.result.response && j.result.response.ResponseBase;
  if (!rb || rb.Error) throw new Error('QUERY');
  return Buffer.from(rb.Data || '', 'base64').toString('utf8');
}
// Minimal protobuf reader for the amino-encoded transaction.
function fields(buf) {
  const out = []; let i = 0;
  const varint = () => { let x = 0, s = 0, c; do { c = buf[i++]; x += (c & 127) * 2 ** s; s += 7; } while (c & 128 && i < buf.length); return x; };
  while (i < buf.length) {
    const k = varint(), f = Math.floor(k / 8), w = k & 7;
    if (w === 2) { const l = varint(); out.push([f, buf.subarray(i, i + l)]); i += l; }
    else if (w === 0) out.push([f, varint()]);
    else if (w === 1) i += 8; else if (w === 5) i += 4; else break;
  }
  return out;
}
async function readTx(hash) {
  const b64 = Buffer.from(hash, 'hex').toString('base64');
  for (let k = 0; k < 6; k++) {
    const r = await fetch(RPC + '/tx?hash=' + encodeURIComponent(b64), { cache: 'no-store' });
    const j = await r.json();
    if (j && j.result && j.result.tx) return j.result;
    await new Promise(r => setTimeout(r, 1500));
  }
  throw new Error('TX_NOT_FOUND');
}

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Admin-Key');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') return send(res, 204, {});
  if (!kvUrl() || !kvTok()) return send(res, 503, { error: 'NOT_CONFIGURED' });
  try {
    const action = (req.query && req.query.action) || '';
    const now = Date.now();

    if (req.method === 'GET' && action === 'board') {
      const q = String((req.query && req.query.week) || '');
      const w = /^\d{4}-\d{2}-\d{2}$/.test(q) ? weekOf(Date.parse(q + 'T00:00:00Z')) : q === 'prev' ? weekOf(now - WEEK) : weekOf(now);
      const flat = (await kv(['HGETALL', 'rift:wk:' + w.id])) || [];
      const rows = [];
      for (let i = 0; i < flat.length; i += 2) { try { rows.push(JSON.parse(flat[i + 1])); } catch {} }
      rows.sort((a, b) => b.score - a.score || a.at - b.at);
      const full = isAdmin(req);
      const top = rows.slice(0, full ? 500 : 10).map((x, i) => ({ rank: i + 1, name: x.name, addr: x.addr, score: x.score, sec: x.sec, kills: x.kills, boss: x.boss, mini: x.mini, at: x.at, prize: PRIZES[i] || 0, ...(full ? { hash: x.hash, ip: x.ip } : {}) }));
      return send(res, 200, { week: w.id, start: w.start, closeAt: w.closeAt, deadline: w.deadline, now, prizes: PRIZES, count: rows.length, top });
    }

    if (req.method === 'GET' && action === 'eligible') {
      const addr = String((req.query && req.query.addr) || '');
      if (!/^g1[0-9a-z]{38}$/.test(addr)) return send(res, 400, { error: 'ADDR' });
      const w = weekOf(now);
      if (now >= w.closeAt) return send(res, 200, { ok: false, error: 'CLOSED', week: w.id, deadline: w.deadline });
      const key = 'rift:wk:' + w.id + ':ip', ih = ipHash(req);
      await kv(['HSETNX', key, ih, addr]);
      const owner = await kv(['HGET', key, ih]);
      if (owner !== addr) return send(res, 200, { ok: false, error: 'IP_TAKEN', week: w.id });
      return send(res, 200, { ok: true, week: w.id, closeAt: w.closeAt, deadline: w.deadline });
    }

    if (req.method === 'POST' && action === 'report') {
      const b = await body(req);
      const hash = String(b.hash || '').toLowerCase().replace(/^0x/, ''), addr = String(b.addr || '');
      if (!/^[0-9a-f]{64}$/.test(hash)) return send(res, 400, { error: 'HASH' });
      if (!/^g1[0-9a-z]{38}$/.test(addr)) return send(res, 400, { error: 'ADDR' });
      const dry = b.dry === true; // dry: check only, nothing is stored (for testing)
      if (!dry && await kv(['SISMEMBER', 'rift:wk:tx', hash])) return send(res, 200, { ok: true, dup: true });
      const t = await readTx(hash);
      if (t.tx_result && t.tx_result.ResponseBase && t.tx_result.ResponseBase.Error) return send(res, 400, { error: 'TX_FAILED' });
      const tx = fields(Buffer.from(t.tx, 'base64'));
      const any = tx.find(x => x[0] === 1); if (!any) return send(res, 400, { error: 'TX_FORMAT' });
      const msg = fields(any[1]);
      const type = Buffer.from((msg.find(x => x[0] === 1) || [0, Buffer.alloc(0)])[1]).toString();
      if (type !== '/vm.m_call') return send(res, 400, { error: 'NOT_CALL' });
      const v = fields((msg.find(x => x[0] === 2) || [0, Buffer.alloc(0)])[1]);
      const str = f => { const x = v.find(y => y[0] === f); return x && typeof x[1] !== 'number' ? Buffer.from(x[1]).toString() : ''; };
      const caller = str(1), pkg = str(4), func = str(5);
      const args = v.filter(y => y[0] === 6 && typeof y[1] !== 'number').map(y => Buffer.from(y[1]).toString());
      if (!REALMS.includes(pkg) || func !== 'Submit' || args.length !== 7) return send(res, 400, { error: 'NOT_RANK_SUBMIT' });
      let owner = caller;
      try { const m = /^\("([^"]*)" string\)/.exec((await qeval(pkg + '.OwnerOf(' + JSON.stringify(caller) + ')')).trim()); if (m && m[1]) owner = m[1]; } catch {}
      if (owner !== addr) return send(res, 403, { error: 'NOT_YOUR_TX' });
      const blk = await (await fetch(RPC + '/block?height=' + t.height, { cache: 'no-store' })).json();
      const at = Date.parse(blk.result.block.header.time);
      const w = weekOf(at);
      if (at >= w.closeAt) return send(res, 200, { ok: false, error: 'CLOSED', week: w.id });
      // riftrank3 only checks boss <= sec, so a clear before the boss even appears is not a real run
      if (+args[5] > 0 && +args[5] < BOSS_MIN) return send(res, 200, { ok: false, error: 'BOSS_TOO_EARLY', week: w.id });
      if (dry) { const [n, st, sc, k, wn, bo, mi] = args; return send(res, 200, { ok: true, dry: true, week: w.id, at, name: n, stage: +st, sec: +sc, kills: +k, win: wn === 'true', boss: +bo, mini: +mi, score: score(+sc | 0, +k | 0, +bo | 0, +mi | 0) }); }
      const ipKey = 'rift:wk:' + w.id + ':ip', ih = ipHash(req);
      await kv(['HSETNX', ipKey, ih, addr]);
      if ((await kv(['HGET', ipKey, ih])) !== addr) return send(res, 200, { ok: false, error: 'IP_TAKEN', week: w.id });
      const [name, , sec, kills, , boss, mini] = args;
      const e = { addr, name: String(name).slice(0, 16), sec: +sec | 0, kills: +kills | 0, boss: +boss | 0, mini: +mini | 0, stage: +args[1] | 0, win: args[4] === 'true', at, hash, ip: ih.slice(0, 8) };
      e.score = score(e.sec, e.kills, e.boss, e.mini);
      const old = await kv(['HGET', 'rift:wk:' + w.id, addr]);
      const prev = old ? JSON.parse(old) : null;
      if (!prev || e.score > prev.score) await kv(['HSET', 'rift:wk:' + w.id, addr, JSON.stringify(e)]);
      await kv(['SADD', 'rift:wk:tx', hash]);
      return send(res, 200, { ok: true, week: w.id, score: e.score, best: Math.max(e.score, prev ? prev.score : 0) });
    }
    return send(res, 404, { error: 'ACTION' });
  } catch (e) {
    return send(res, 500, { error: String(e && e.message || e).slice(0, 200) });
  }
};
