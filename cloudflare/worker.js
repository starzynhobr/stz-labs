import site from '../.open-next/worker.js';
import { getGame } from '../data/games';
import { GYM_LINK_KINDS, GYM_LINK_TEMPLATES, parseGymLinkId } from '../data/stzGymLinks';
import { createFeedbackRoute } from '../lib/feedback';
import { getFeedbackProject } from '../lib/feedbackProjects';
import { isLocale, pickLocale } from '../lib/i18n';

/** Vídeo em trechos (206). Sem Range, ou com Range que não dá para atender, vai inteiro. */
async function video(request, env) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('range') || '');
    const headers = new Headers(request.headers);
    headers.delete('range');
    const whole = await env.ASSETS.fetch(new Request(request.url, { method: 'GET', headers }));
    const out = new Headers(whole.headers);
    out.set('Accept-Ranges', 'bytes');
    if (!match || (!match[1] && !match[2]) || whole.status !== 200) return new Response(request.method === 'HEAD' ? null : whole.body, { status: whole.status, headers: out });
    const bytes = await whole.arrayBuffer();
    const from = match[1] ? Number(match[1]) : Math.max(0, bytes.byteLength - Number(match[2]));
    const to = Math.min(bytes.byteLength - 1, match[1] && match[2] ? Number(match[2]) : bytes.byteLength - 1);
    if (from > to) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${bytes.byteLength}` } });
    out.set('Content-Range', `bytes ${from}-${to}/${bytes.byteLength}`);
    out.set('Content-Length', String(to - from + 1));
    return new Response(request.method === 'HEAD' ? null : bytes.slice(from, to + 1), { status: 206, headers: out });
}

/** O mesmo que app/api/games/[game]/status, sem carregar o Next: é o pedido que cada página aberta repete todo minuto. */
async function status(game, env, ctx) {
    const key = new Request(`https://estado.interno/${game.id}`);
    const kept = await caches.default.match(key);
    if (kept) return kept;
    let state = 'offline';
    let message = '';
    try {
        const response = await fetch(env.GAME_STATUS_URL || game.status, { redirect: 'error', signal: AbortSignal.timeout(5000) });
        if (response.ok) {
            const body = await response.json();
            state = body.maintenance ? 'maintenance' : body.ok ? 'online' : 'offline';
            message = typeof body.message === 'string' ? body.message.slice(0, 200) : '';
        }
    } catch { /* sem resposta: desligado */ }
    const response = Response.json({ state, message }, { headers: { 'Cache-Control': 'public, max-age=20' } });
    ctx.waitUntil(caches.default.put(key, response.clone()));
    return response;
}

/** tropa.stzlabs.com é só um atalho para a página do jogo. O launcher 1.0.0 só aceita notícias deste endereço: o feed sai com ele, e as imagens respondem direto. */
const SHORT = 'tropa.stzlabs.com';
const FEED = /^\/games\/[a-z0-9-]+\/feed\.json$/;
const PICTURE = /^\/games\/.+\.(?:jpg|png|webp)$/;
async function shortFeed(request, env, ctx) {
    const feed = await site.fetch(request, env, ctx);
    const headers = new Headers(feed.headers);
    for (const name of ['content-length', 'content-encoding', 'etag']) headers.delete(name);
    return new Response((await feed.text()).replaceAll('https://stzlabs.com/', `https://${SHORT}/`), { status: feed.status, headers });
}
function shortcut(request, url) {
    const path = url.pathname === '/' ? `/${pickLocale(request.headers.get('accept-language'))}/games/tropa-rampage` : url.pathname;
    return new Response(null, { status: 302, headers: { Location: `https://stzlabs.com${path}${url.search}`, 'Cache-Control': 'no-store' } });
}

/** Curtidas, enquetes e sugestões: as mesmas funções das rotas em app/api, sem carregar o Next. */
const FEEDBACK = /^\/api\/(?:feedback\/([a-z0-9-]+)|(gym|downloader)-feedback)$/;
const feedbackProject = (match) => getFeedbackProject(match[1] || { gym: 'stz-gym', downloader: 'stz-downloader' }[match[2]]);

/** O pedido com outro caminho, para pegar uma página que já está pronta. */
const at = (request, url, pathname) => new Request(new URL(pathname, url.origin), request);

/** Link compartilhado pelo app do Gym, pela URL pública ou pela interna. Nulo se não for um link válido. */
function gymLink(request, pathname) {
    const match = /^(?:\/gym|\/([a-z]{2})\/projects\/stz-gym\/link)\/([a-z])\/([^/]+)\/?$/.exec(pathname);
    if (!match || !GYM_LINK_KINDS[match[2]] || (match[1] && !isLocale(match[1]))) return null;
    const id = parseGymLinkId(match[2], match[3]);
    return id && { locale: match[1] || pickLocale(request.headers.get('accept-language')), segment: match[2], id };
}

/** A página-modelo daquele tipo e idioma, com o id de mentira trocado pelo do link. O id só tem letras, números, ponto e _. */
async function gymPage(request, url, { locale, segment, id }, env, ctx) {
    const template = GYM_LINK_TEMPLATES[segment];
    const page = await site.fetch(at(request, url, `/${locale}/projects/stz-gym/link/${segment}/${template}`), env, ctx);
    if (page.status !== 200 || request.method === 'HEAD') return page;
    const headers = new Headers(page.headers);
    for (const name of ['content-length', 'etag', 'content-encoding']) headers.delete(name);
    headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
    headers.append('Vary', 'Accept-Language');
    return new Response((await page.text()).replaceAll(template, id), { headers });
}

/** stzlabs.com é o site de verdade; qualquer outro endereço é prévia: fora dos buscadores e sem escrever em outro serviço. */
const MAIN = new Set(['stzlabs.com', 'www.stzlabs.com']);

const worker = {
    async fetch(request, env, ctx) {
        const url = new URL(request.url);
        const { pathname, hostname } = url;
        const main = MAIN.has(hostname);
        // Daqui sai programa para baixar: nunca por conexão aberta. Localmente o wrangler serve em http.
        if (url.protocol === 'http:' && (main || hostname.endsWith('.stzlabs.com'))) { url.protocol = 'https:'; return Response.redirect(url.href, 301); }
        if (hostname === 'www.stzlabs.com') { url.hostname = 'stzlabs.com'; return Response.redirect(url.href, 308); }
        const read = ['GET', 'HEAD', 'OPTIONS'].includes(request.method);
        if (hostname === SHORT) {
            if (read && FEED.test(pathname)) return shortFeed(request, env, ctx);
            if (!PICTURE.test(pathname)) return shortcut(request, url);
        }

        const asked = /^\/api\/games\/([a-z0-9-]+)\/status$/.exec(pathname);
        const game = asked && getGame(asked[1]);
        const feedback = FEEDBACK.exec(pathname);
        const project = feedback && feedbackProject(feedback);
        const link = read && gymLink(request, pathname);
        const download = read && /^\/([a-z]{2})\/download\/?$/.exec(pathname);
        const app = download && url.searchParams.get('app');
        let response;
        if (!read && pathname.startsWith('/api/') && !main && !env.PREVIEW_WRITES) response = Response.json({ error: 'preview' }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
        else if (project && ['GET', 'POST'].includes(request.method)) response = await createFeedbackRoute(project)[request.method](request);
        else if (game && read) response = await status(game, env, ctx);
        else if (pathname.endsWith('.mp4') && read) response = await video(request, env);
        // O rewrite do Next para um arquivo de public não chega nele por aqui.
        else if (pathname === '/devcity' && read) response = await env.ASSETS.fetch(at(request, url, '/devcity.html'));
        else if (link) response = await gymPage(request, url, link, env, ctx);
        else if (/^[a-z0-9-]{1,60}$/.test(app || '')) response = await site.fetch(at(request, url, `/${download[1]}/download/${app}`), env, ctx);
        else response = await site.fetch(request, env, ctx);
        if (main) return response;
        const out = new Response(response.body, response);
        out.headers.set('X-Robots-Tag', 'noindex, nofollow');
        return out;
    },
};

export default worker;
