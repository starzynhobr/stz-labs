// Serviços de mentira para comparar Node e Cloudflare: índice de versão (válido, adulterado ou fora), estado do jogo, Redis, Discord e Telegram.
// node tests/cloudflare-apoio.mjs → porta 5599. Troque o modo com GET /modo/valido | adulterado | fora | outra-chave.
import { createServer } from 'node:http';
import { generateKeyPairSync, sign } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const keep = new URL('../.wrangler/chave-de-teste.json', import.meta.url);
if (!existsSync(keep)) writeFileSync(keep, JSON.stringify(generateKeyPairSync('ec', { namedCurve: 'P-256' }).privateKey.export({ format: 'jwk' })));
const jwk = JSON.parse(readFileSync(keep, 'utf8'));
const b64 = (text) => Buffer.from(text, 'base64url').toString('base64');
export const publicKeys = JSON.stringify([{ id: 'teste', x: b64(jwk.x), y: b64(jwk.y) }]);

let mode = 'valido';
let version = '9.9.1';
const calls = [];
const counts = new Map();
const index = () => {
    const note = { version, build: 1, date: '2027-01-01T12:00:00Z', title: 'Versão de teste', summary: 'Só para conferir a página.', totalSize: 592445440, updateSize: 943718, sections: [{ kind: 'novidades', items: ['Item de teste'] }] };
    const payload = Buffer.from(JSON.stringify({
        format: 1, kind: 'channel', product: 'tropa-rampage', channel: 'alpha', sequence: 1, version, publishedAt: note.date, history: [note],
        package: { path: `tropa-rampage/alpha/releases/${version}/Teste.zip`, size: 246415360, sha256: 'a'.repeat(64) },
        launcher: { version: '1.0.0', file: { path: 'tropa-rampage/launcher/1.0.0/TropaRampageLauncher.exe', size: 3879731, sha256: 'b'.repeat(64) } },
    }));
    const signature = sign('sha256', payload, { key: jwk, format: 'jwk', dsaEncoding: 'ieee-p1363' });
    const sent = mode === 'adulterado' ? Buffer.from(payload.toString().replaceAll(version, '6.6.6')) : payload;
    return JSON.stringify({ keyId: mode === 'outra-chave' ? 'desconhecida' : 'teste', payload: sent.toString('base64'), signature: signature.toString('base64') });
};

const server = createServer(async (request, response) => {
    const url = new URL(request.url, 'http://x');
    let body = '';
    for await (const chunk of request) body += chunk;
    const json = (data, status = 200) => { response.writeHead(status, { 'content-type': 'application/json' }); response.end(typeof data === 'string' ? data : JSON.stringify(data)); };
    if (url.pathname.startsWith('/modo/')) { mode = url.pathname.slice(6); version = url.searchParams.get('v') || version; return json({ mode, version }); }
    if (url.pathname === '/chamadas') return json(calls.splice(0));
    calls.push(`${request.method} ${url.pathname}`);
    if (url.pathname.endsWith('/latest.json')) return mode === 'fora' ? json({}, 503) : json(index());
    if (url.pathname === '/status') return mode === 'redireciona' ? (response.writeHead(302, { location: '/outro' }), response.end()) : mode === 'fora' ? json({}, 502) : json({ ok: true, maintenance: false, message: '' });
    if (url.pathname === '/redis/pipeline') return json(JSON.parse(body).map(([command, key]) => {
        if (command === 'INCR') { counts.set(key, (counts.get(key) || 0) + 1); return { result: counts.get(key) }; }
        return { result: command === 'HGETALL' ? [] : 1 };
    }));
    return json({ ok: true });
});
if (process.argv[1]?.endsWith('cloudflare-apoio.mjs')) server.listen(5599, '127.0.0.1', () => console.log('apoio em 5599'));
