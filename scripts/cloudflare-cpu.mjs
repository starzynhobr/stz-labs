// CPU real do Worker no ar, pelo registro da Cloudflare. node scripts/cloudflare-cpu.mjs [voltas] [--mapa]
// --mapa passa uma vez por todos os endereços do sitemap. O registro traz só parte dos pedidos; os códigos contam todos.
import { spawn } from 'node:child_process';

const base = process.env.ALVO || 'https://tropa.stzlabs.com';
const rounds = Number(process.argv[2]) || 20;
const headers = { 'x-stz-teste': '1', 'accept-language': 'pt-BR' };
const fixed = ['/', '/pt', '/en', '/gym', '/gym/u/maria_silva', '/gym/c/AB12', '/gym/p/AB12CD34', '/images/gym/links/u-pt.png', '/pt/download?app=stz-suite', '/api/feedback/stz-gym', '/api/games/tropa-rampage/status', '/pt/games/tropa-rampage', '/pt/changelog', '/pt/wallpapers', '/projects/stz-suite', '/sitemap.xml', '/pt/mouse'];
const tail = spawn(process.execPath, ['node_modules/wrangler/bin/wrangler.js', 'tail', 'stz-labs-previa', '--format', 'json'], { stdio: ['ignore', 'pipe', 'ignore'] });
let log = '';
tail.stdout.on('data', (chunk) => { log += chunk; });
const wait = (ms) => new Promise((done) => { setTimeout(done, ms); });
await wait(6000);

const codes = {};
const slow = [];
async function ask(path) {
    const t = performance.now();
    const response = await fetch(base + path, { headers, redirect: 'manual' }).catch(() => ({ status: 0, arrayBuffer: async () => null }));
    await response.arrayBuffer();
    slow.push(performance.now() - t);
    const key = response.status >= 500 || !response.status ? `${response.status} ${path}` : response.status;
    codes[key] = (codes[key] || 0) + 1;
}
let list = Array.from({ length: rounds }, () => fixed).flat();
if (process.argv.includes('--mapa')) list = [...(await (await fetch(`${base}/sitemap.xml`, { headers })).text()).matchAll(/<loc>([^<]+)/g)].map((match) => new URL(match[1]).pathname);
const queue = [...list];
await Promise.all(Array.from({ length: 6 }, async () => { while (queue.length) await ask(queue.shift()); }));
await wait(7000);
tail.kill();

const groups = {};
let depth = 0;
let start = 0;
let text = false;
for (let i = 0; i < log.length; i += 1) {
    const c = log[i];
    if (text) { if (c === '\\') i += 1; else if (c === '"') text = false; continue; }
    if (c === '"') text = true;
    else if (c === '{') { if (!depth) start = i; depth += 1; } else if (c === '}') {
        depth -= 1;
        if (depth) continue;
        const entry = JSON.parse(log.slice(start, i + 1));
        if (!entry.event?.request) continue;
        const { pathname } = new URL(entry.event.request.url);
        const name = (process.argv.includes('--mapa') ? 'páginas do sitemap' : pathname) + (entry.event.request.method === 'HEAD' ? ' (refazer)' : '');
        (groups[name] ??= []).push(entry);
    }
}
for (const [name, entries] of Object.entries(groups).sort()) {
    const cpu = entries.map((entry) => entry.cpuTime).sort((a, b) => a - b);
    const bad = entries.filter((entry) => entry.outcome !== 'ok').map((entry) => entry.outcome);
    console.log(`${name}: ${cpu.length} vistos, CPU p50 ${cpu[cpu.length >> 1]} p95 ${cpu[Math.floor(cpu.length * 0.95)]} máx ${cpu.at(-1)} ms${bad.length ? `, ${bad.length} ${[...new Set(bad)]}` : ''}`);
}
slow.sort((a, b) => a - b);
console.log(`${list.length} pedidos, resposta p50 ${Math.round(slow[slow.length >> 1])} p95 ${Math.round(slow[Math.floor(slow.length * 0.95)])} ms`, JSON.stringify(codes));
process.exit(0);
