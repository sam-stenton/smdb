// The standard way of sealing and signing a web alert (RFC 8291, 8188 and 8292), using only what's built in.
const S = crypto.subtle, E = new TextEncoder();
export const b64 = b => btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
export const un64 = s => Uint8Array.from(atob(String(s).replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const join = (...a) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length; } return o; };

export async function newKeys() { const k = await S.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']); return { pub: b64(new Uint8Array(await S.exportKey('raw', k.publicKey))), jwk: await S.exportKey('jwk', k.privateKey) }; }
// Proves to the phone maker's service that the alert comes from the same place the phone said yes to.
export async function ticketFor({ pub, jwk }, aud, sub) {
  const part = x => b64(E.encode(JSON.stringify(x))), head = part({ typ: 'JWT', alg: 'ES256' }) + '.' + part({ aud, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub });
  const key = await S.importKey('jwk', jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']); return `vapid t=${head}.${b64(new Uint8Array(await S.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, E.encode(head))))}, k=${pub}`;
}
const stretch = async (ikm, salt, info, n) => new Uint8Array(await S.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, await S.importKey('raw', ikm, 'HKDF', false, ['deriveBits']), n * 8));
// Only the phone it's for can read it. The phone maker passes it on without seeing what it says.
export async function seal(body, phone, auth) {
  const mine = await S.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']), pub = new Uint8Array(await S.exportKey('raw', mine.publicKey)), salt = crypto.getRandomValues(new Uint8Array(16));
  const shared = new Uint8Array(await S.deriveBits({ name: 'ECDH', public: await S.importKey('raw', phone, { name: 'ECDH', namedCurve: 'P-256' }, false, []) }, mine.privateKey, 256));
  const ikm = await stretch(shared, auth, join(E.encode('WebPush: info\0'), phone, pub), 32), key = await S.importKey('raw', await stretch(ikm, salt, E.encode('Content-Encoding: aes128gcm\0'), 16), 'AES-GCM', false, ['encrypt']);
  const sealed = new Uint8Array(await S.encrypt({ name: 'AES-GCM', iv: await stretch(ikm, salt, E.encode('Content-Encoding: nonce\0'), 12) }, key, join(body, new Uint8Array([2])))); return join(salt, new Uint8Array([0, 0, 16, 0, 65]), pub, sealed);
}
