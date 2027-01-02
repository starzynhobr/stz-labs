import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { Marked } from 'marked';
import packed from '@/data/games/devlog.json';

const ROOT = join(process.cwd(), 'content/games');
/** Rascunho só aparece em desenvolvimento, ou numa prévia que peça por ele. */
const showDrafts = () => process.env.NODE_ENV !== 'production' || process.env.GAME_DRAFTS === '1';
// O conteúdo é do repositório, mas HTML solto no texto é engano de edição: sai escrito, não interpretado.
const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const markdown = new Marked({ gfm: true, renderer: { html: ({ text }) => escape(text) } });

function frontMatter(text, file) {
    const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(text);
    if (!match) throw new Error(`${file}: falta o cabeçalho`);
    const meta = {};
    for (const line of match[1].split(/\r?\n/)) {
        const at = line.indexOf(':');
        if (at > 0) meta[line.slice(0, at).trim()] = line.slice(at + 1).trim();
    }
    for (const key of ['title', 'date', 'category', 'summary', 'cover', 'status']) if (!meta[key]) throw new Error(`${file}: falta "${key}"`);
    if (!['rascunho', 'publicado'].includes(meta.status)) throw new Error(`${file}: status precisa ser rascunho ou publicado`);
    return { meta, body: match[2] };
}

/**
 * Markdown comum, mais três blocos em linha própria:
 *   ::comparar antes.jpg | depois.jpg | legenda
 *   ::imagem arquivo.jpg | legenda
 *   ::video arquivo.mp4 | capa.jpg | legenda
 */
function blocks(body, folder) {
    const out = [];
    let text = [];
    const flush = () => { if (text.join('').trim()) out.push({ type: 'html', html: markdown.parse(text.join('\n')) }); text = []; };
    const file = (name) => (name.startsWith('/') ? name : `${folder}/${name}`);
    for (const line of body.split(/\r?\n/)) {
        const match = /^::(comparar|imagem|video)\s+(.+)$/.exec(line);
        if (!match) { text.push(line); continue; }
        flush();
        const parts = match[2].split('|').map((part) => part.trim());
        if (match[1] === 'comparar') out.push({ type: 'compare', before: file(parts[0]), after: file(parts[1]), caption: parts[2] || '' });
        if (match[1] === 'imagem') out.push({ type: 'image', src: file(parts[0]), caption: parts[1] || '' });
        if (match[1] === 'video') out.push({ type: 'video', src: file(parts[0]), poster: file(parts[1]), caption: parts[2] || '' });
    }
    flush();
    return out;
}

export function loadDevlog(game) {
    const folder = join(ROOT, game.id, 'devlog');
    // Na Cloudflare não há disco: vale a cópia dos publicados, feita no build por scripts/devlog.mjs.
    const files = existsSync(folder)
        ? readdirSync(folder).filter((name) => name.endsWith('.md')).map((name) => [name, readFileSync(join(folder, name), 'utf8')])
        : Object.entries(packed[game.id] || {});
    const assets = `/games/${game.id}`;
    return files.map(([name, text]) => {
        const { meta, body } = frontMatter(text, name);
        return {
            slug: name.slice(0, -3), title: meta.title, date: meta.date, category: meta.category, summary: meta.summary, version: meta.version || null, draft: meta.status === 'rascunho',
            cover: meta.cover.startsWith('/') ? meta.cover : `${assets}/${meta.cover}`,
            minutes: Math.max(1, Math.round(body.split(/\s+/).length / 200)), blocks: blocks(body, assets),
        };
    }).filter((post) => !post.draft || showDrafts()).sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export const loadPost = (game, slug) => loadDevlog(game).find((post) => post.slug === slug) || null;
/** Para listas: sem o corpo do texto. */
export const summaries = (posts) => posts.map(({ slug, title, date, category, summary, version, draft, cover, minutes }) => ({ slug, title, date, category, summary, version, draft, cover, minutes }));
