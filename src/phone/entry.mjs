import { TransactionEndpoint } from '@gnolang/tm2-js-client';
import { GnoWallet, MsgEndpoint, MsgCall, decodeTxMessages, GnoJSONRPCProvider } from '@gnolang/gno-js-client';
const hex2u8 = h => new Uint8Array(h.match(/../g).map(b => parseInt(b, 16)));
const u82hex = u => [...u].map(b => b.toString(16).padStart(2, '0')).join('');
async function wal(priv) { return GnoWallet.fromPrivateKey(hex2u8(priv), { addressPrefix: 'g' }); }
export async function newKey() { const b = crypto.getRandomValues(new Uint8Array(32)); const priv = u82hex(b); return { priv, addr: await (await wal(priv)).getAddress() }; }
export async function addrOf(priv) { return (await wal(priv)).getAddress(); }
export async function balance(rpc, addr) { return (await GnoJSONRPCProvider.create(rpc)).getBalance(addr, 'ugnot'); }
/* calls: [{pkg_path, func, args, send}] signed by the phone key as caller */
export async function call(priv, o) {
  const w = await wal(priv); const provider = await GnoJSONRPCProvider.create(o.rpc); w.connect(provider);
  const caller = await w.getAddress();
  const msgs = o.calls.map(c => ({ typeUrl: MsgEndpoint.MSG_CALL, value: MsgCall.encode(MsgCall.create({ caller, send: c.send || '', max_deposit: c.max_deposit || '', pkg_path: c.pkg_path, func: c.func, args: (c.args || []).map(String) })).finish() }));
  const tx = { messages: msgs, fee: { gas_wanted: BigInt(o.gasWanted || 10000000), gas_fee: o.gasFee || '1000000ugnot' }, signatures: [], memo: '' };
  const signed = await w.signTransaction(tx, decodeTxMessages);
  if (o.simulate) return provider.simulateTx ? provider.simulateTx(signed) : provider.estimateGas(signed);
  try { return await w.sendTransaction(signed, TransactionEndpoint.BROADCAST_TX_COMMIT); }
  catch (e) { const extra = [e && e.log, e && e.cause && e.cause.message, e && e.constructor && e.constructor.name].filter(Boolean).join(' | '); const err = new Error(String((e && e.message) || e) + (extra ? ' | ' + extra : '')); throw err; }
}

export const version = 'gnophone-1';
