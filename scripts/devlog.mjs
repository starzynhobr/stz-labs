// Guarda o texto dos posts publicados para os lugares sem disco (Cloudflare). Rascunho fica de fora.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../content/games/', import.meta.url);
const out = {};
for (const game of readdirSync(root, { withFileTypes: true }).filter((entry) => entry.isDirectory())) {
    const folder = new URL(`${game.name}/devlog/`, root);
    // Sem post publicado, a pasta nem existe no repositório: rascunho fica só no PC.
    const posts = (existsSync(folder) ? readdirSync(folder) : []).filter((name) => name.endsWith('.md')).sort().map((name) => [name, readFileSync(new URL(name, folder), 'utf8').replaceAll('\r\n', '\n')]);
    out[game.name] = Object.fromEntries(posts.filter(([, text]) => /^status:\s*publicado\s*$/m.test(text.split('\n---\n')[0])));
}
writeFileSync(new URL('../data/games/devlog.json', import.meta.url), `${JSON.stringify(out, null, 4)}\n`);
