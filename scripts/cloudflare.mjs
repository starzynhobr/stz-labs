// Build para a Cloudflare. Não lê .env e não toca na Vercel.
//   node scripts/cloudflare.mjs                      só compila, com os endereços de tropa.stzlabs.com
//   node scripts/cloudflare.mjs --principal          compila como stzlabs.com
//   ... --publicar                                   e publica; com --principal, liga as rotas de stzlabs.com e avisa o IndexNow
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

const secrets = readdirSync('.').filter((name) => name.startsWith('.env') || name === '.vercel' || name === '.dev.vars');
if (secrets.length) throw new Error(`Tire daqui antes: ${secrets.join(', ')}. A prévia não leva segredo.`);
const principal = process.argv.includes('--principal');
const env = { ...process.env, STZ_CLOUDFLARE: '1', STZ_SITE_URL: principal ? 'https://stzlabs.com' : 'https://tropa.stzlabs.com' };
const node = (...args) => { const { status } = spawnSync(process.execPath, args, { stdio: 'inherit', env }); if (status) process.exit(status); };
const cli = 'node_modules/@opennextjs/cloudflare/dist/cli/index.js';
// No GitHub Actions o token do próprio job lê as versões dos apps sem esbarrar no limite de consultas.
if (!process.env.GITHUB_ACTIONS) delete env.GITHUB_TOKEN;
for (const name of ['GAME_DRAFTS', 'VERCEL', 'GAME_DOWNLOADS_URL', 'GAME_PUBLIC_KEYS', 'GAME_STATUS_URL']) if (!process.argv.includes('--teste')) delete env[name];
node(cli, 'build');
if (!existsSync('.open-next/assets')) throw new Error('O OpenNext não gerou os arquivos.');
// Arquivo estático sai sem passar pelo Worker, então os cabeçalhos do next.config vão aqui também.
const common = JSON.parse(readFileSync('.next/routes-manifest.json', 'utf8')).headers.find(({ source }) => source === '/:path*').headers.map(({ key, value }) => `  ${key}: ${value}`).join('\n');
writeFileSync('.open-next/assets/_headers', `https://tropa.stzlabs.com/*
  X-Robots-Tag: noindex, nofollow
/*
${common}
/_next/static/*
  Cache-Control: public, max-age=31536000, immutable
/games/*
  Cache-Control: public, max-age=86400
/downloads/wallpapers/*
  Content-Disposition: attachment
`);

if (process.argv.includes('--publicar')) {
    let config = 'wrangler.jsonc';
    if (principal) {
        // As rotas só valem com a nuvem laranja ligada no DNS: desligá-la devolve o site à Vercel na hora.
        config = 'wrangler.principal.jsonc';
        const main = ['stzlabs.com', 'www.stzlabs.com'].map((host) => `{ "pattern": "${host}/*", "zone_name": "stzlabs.com" }`).join(', ');
        const text = readFileSync('wrangler.jsonc', 'utf8');
        const changed = text.replace('"custom_domain": true }]', `"custom_domain": true }, ${main}]`);
        if (changed === text) throw new Error('Não achei as rotas em wrangler.jsonc.');
        writeFileSync(config, changed);
    }
    node(cli, 'deploy', '--config', config);
    // Antes da virada do DNS quem responde é a Vercel: não há novidade para avisar aos buscadores.
    const server = principal && (await fetch('https://stzlabs.com/pt', { method: 'HEAD' }).catch(() => null))?.headers.get('server');
    if (server === 'cloudflare') node('scripts/indexnow.mjs');
}
