// Rift Runner · GA coupon exchange requests (Vercel serverless function)
// - Players who claimed a GA coupon on-chain send their exchange details here (Telegram, phone, wallet).
// - Phone numbers and Telegram handles never go on-chain. They are kept in the project's Redis (Upstash)
//   so only the admin can read them, together with the request IP and a device id for abuse checks.
// - Needs these environment variables in Vercel (set in the Vercel dashboard, never in this repo):
//     KV_REST_API_URL + KV_REST_API_TOKEN   (or UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN) — added by the Upstash integration
//     ADMIN_KEY                              — a password the admin chooses; typed into the admin page to read the list
// Mainnet first (the client defaults to gnoland-1), then Onyx for players on the testnet build.
const RPCS = ['https://rpc.gno.land', 'https://rpc.onyx.testnets.gno.land'];
const REALM = 'gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/riftdrops';
const KEY = 'rift:coupon:claims';

const kvUrl = () => process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '';
const kvTok = () => process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
async function kv(cmd) {
  const r = await fetch(kvUrl(), { method: 'POST', headers: { Authorization: 'Bearer ' + kvTok(), 'Content-Type': 'application/json' }, body: JSON.stringify(cmd) });
  const j = await r.json();
  if (j.error) throw new Error('KV: ' + j.error);
  return j.result;
}
async function onChainHasAt(RPC, drop, addr) {
  const expr = `${REALM}.Has(${JSON.stringify(drop)},${JSON.stringify(addr)})`;
  const hex = Buffer.from(expr, 'utf8').toString('hex');
  const r = await fetch(`${RPC}/abci_query?path=%22vm/qeval%22&data=0x${hex}`, { cache: 'no-store' });
  const j = await r.json();
  const rb = j && j.result && j.result.response && j.result.response.ResponseBase;
  if (!rb || rb.Error || !rb.Data) return false;
  return /^\(true/.test(Buffer.from(rb.Data, 'base64').toString('utf8'));
}
async function onChainHas(drop, addr) {
  for (const RPC of RPCS) {
    try { if (await onChainHasAt(RPC, drop, addr)) return true; } catch {}
  }
  return false;
}
const clientIp = req => String(req.headers['x-forwarded-for'] || req.headers['x-real-ip'] || '').split(',')[0].trim().slice(0, 64);
const isAdmin = req => !!process.env.ADMIN_KEY && String(req.headers['x-admin-key'] || '') === process.env.ADMIN_KEY;
const send = (res, code, obj) => { res.statusCode = code; res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(obj)); };
async function body(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body || '{}');
  let raw = ''; for await (const c of req) { raw += c; if (raw.length > 20000) throw new Error('TOO_BIG'); }
  return JSON.parse(raw || '{}');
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
    if (req.method === 'GET' && action === 'list') {
      if (!isAdmin(req)) return send(res, 401, { error: 'ADMIN_KEY' });
      const flat = (await kv(['HGETALL', KEY])) || [];
      const rows = [];
      for (let i = 0; i < flat.length; i += 2) { try { rows.push(JSON.parse(flat[i + 1])); } catch {} }
      rows.sort((a, b) => b.at - a.at);
      return send(res, 200, { rows });
    }
    if (req.method === 'POST' && action === 'claim') {
      const b = await body(req);
      const drop = String(b.drop || ''), addr = String(b.addr || '');
      const tg = String(b.tg || '').trim().replace(/^@/, '');
      const phone = String(b.phone || '').replace(/[^\d+]/g, '');
      const gid = String(b.gid || ''), dev = String(b.dev || '');
      if (!/^[a-z0-9_]{2,24}$/.test(drop)) return send(res, 400, { error: 'DROP' });
      if (!/^g1[0-9a-z]{38}$/.test(addr)) return send(res, 400, { error: 'ADDR' });
      if (!/^[A-Za-z0-9_]{5,32}$/.test(tg)) return send(res, 400, { error: 'TELEGRAM' });
      if (!/^\+?\d{9,15}$/.test(phone)) return send(res, 400, { error: 'PHONE' });
      if (!/^[0-9a-f]{64}$/.test(gid)) return send(res, 400, { error: 'GOOGLE' });
      if (!/^[a-z0-9]{8,40}$/.test(dev)) return send(res, 400, { error: 'DEVICE' });
      if (b.consent !== true || b.joined !== true) return send(res, 400, { error: 'CONSENT' });
      if (!(await onChainHas(drop, addr))) return send(res, 403, { error: 'NOT_CLAIMED_ON_CHAIN' });
      const id = drop + '|' + addr;
      const old = await kv(['HGET', KEY, id]);
      const prev = old ? JSON.parse(old) : null;
      const row = { id, drop, addr, tg: '@' + tg, phone, gid, dev, ip: clientIp(req), ua: String(req.headers['user-agent'] || '').slice(0, 160), at: prev ? prev.at : Date.now(), upd: Date.now(), status: prev ? prev.status : 'new' };
      await kv(['HSET', KEY, id, JSON.stringify(row)]);
      return send(res, 200, { ok: true });
    }
    if (req.method === 'POST' && action === 'name') {
      // 닉네임 중복 방지: 소문자 기준 한 이름 = 한 주인(지갑 주소 또는 기기 값)
      const b = await body(req);
      const name = String(b.name || '').trim(), owner = String(b.owner || '');
      if (!/^[0-9A-Za-z가-힣_]{2,12}$/.test(name) || /^pilot$/i.test(name)) return send(res, 400, { error: 'NAME' });
      if (!/^(g1[0-9a-z]{38}|[a-z0-9]{8,40})$/.test(owner)) return send(res, 400, { error: 'OWNER' });
      const key = name.toLowerCase();
      const cur = await kv(['HGET', 'rift:names', key]);
      if (cur && cur !== owner) return send(res, 409, { error: 'TAKEN' });
      if (!cur) await kv(['HSET', 'rift:names', key, owner]);
      const prev = b.prev ? String(b.prev).trim().toLowerCase() : '';
      if (prev && prev !== key) { const p = await kv(['HGET', 'rift:names', prev]); if (p === owner) await kv(['HDEL', 'rift:names', prev]); }
      return send(res, 200, { ok: true });
    }
    if (req.method === 'POST' && action === 'mark') {
      if (!isAdmin(req)) return send(res, 401, { error: 'ADMIN_KEY' });
      const b = await body(req); const id = String(b.id || '');
      if (b.status === 'delete') { await kv(['HDEL', KEY, id]); return send(res, 200, { ok: true }); }
      if (!['new', 'sent', 'reject', 'check'].includes(b.status)) return send(res, 400, { error: 'STATUS' });
      const old = await kv(['HGET', KEY, id]); if (!old) return send(res, 404, { error: 'NOT_FOUND' });
      const row = JSON.parse(old); row.status = b.status; row.upd = Date.now();
      await kv(['HSET', KEY, id, JSON.stringify(row)]);
      return send(res, 200, { ok: true });
    }
    return send(res, 404, { error: 'ACTION' });
  } catch (e) {
    return send(res, 500, { error: String(e && e.message || e).slice(0, 200) });
  }
};
