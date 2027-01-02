import { NextResponse } from 'next/server';
import { DEFAULT_LOCALE, isLocale, pickLocale } from './lib/i18n';
import { GYM_LINK_KINDS, parseGymLinkId } from './data/stzGymLinks';

/** Caminhos que existiam antes do prefixo de idioma. */
const LEGACY_PREFIXES = ['/privacy', '/terms', '/support', '/contact', '/projects', '/changelog'];
const LEGACY_EXACT = { '/mouse-tester': '/pt/mouse/teste-de-clique' };

/** Projetos renomeados: o endereço antigo continua indexado e precisa apontar para o novo. */
const PROJECT_SLUG_ALIASES = { 'mouse-click': 'stz-clicker' };
/** /gym/<x> curto → subpágina legal do STZ Gym. */
const GYM_LEGAL_PAGES = {
    '/gym/privacy': 'privacy',
    '/gym/privacidade': 'privacy',
    '/gym/delete-account': 'delete-account',
    '/gym/excluir-conta': 'delete-account',
    '/gym/terms': 'terms',
    '/gym/termos': 'terms',
};
/** Edge Function que conclui o vínculo da conta do Discord (Supabase). */
const DISCORD_CALLBACK =
    'https://tgzzfpkxvgogturglikl.supabase.co/functions/v1/discord-link/callback';
const PROJECT_PATH = /^(?:\/([a-z]{2}))?\/projects\/([^/]+)\/?$/;
/** Links que o app compartilha: /gym/<u|c|f|p|t>/<id>. */
const GYM_SHARE_LINK = /^\/gym\/([a-z])\/([^/]+)\/?$/;

export function proxy(request) {
    const { pathname } = request.nextUrl;

    const projectMatch = PROJECT_PATH.exec(pathname);
    if (projectMatch) {
        const [, maybeLocale, slug] = projectMatch;
        const alias = PROJECT_SLUG_ALIASES[slug];

        if (alias) {
            const locale = isLocale(maybeLocale) ? maybeLocale : DEFAULT_LOCALE;
            return NextResponse.redirect(
                new URL(`/${locale}/projects/${alias}`, request.url),
                308
            );
        }
    }

    // Retorno do login do Discord (vincular conta do STZ Gym): o endereço que
    // aparece para o usuário na tela "Autorizar" é o do site; o código segue
    // intacto para a Edge Function, que troca o código pelo usuário.
    if (pathname === '/gym/discord/callback') {
        const target = new URL(DISCORD_CALLBACK);
        target.search = request.nextUrl.search;
        return NextResponse.redirect(target, 302);
    }

    // Links do STZ Gym (amigo, desafio, ficha, personal): com o app instalado o
    // Android abre o app direto (App Links); sem ele, a pessoa vê a página do
    // próprio link no idioma do navegador. O rewrite mantém a URL compartilhada,
    // que é a mesma que o app reconhece. Id malformado segue para a página geral.
    const shareLink = GYM_SHARE_LINK.exec(pathname);
    if (shareLink && GYM_LINK_KINDS[shareLink[1]]) {
        const [, segment, raw] = shareLink;
        const id = parseGymLinkId(segment, raw);
        if (id) {
            const locale = pickLocale(request.headers.get('accept-language'));
            const response = NextResponse.rewrite(
                new URL(`/${locale}/projects/stz-gym/link/${segment}/${encodeURIComponent(id)}`, request.url)
            );
            response.headers.set('Vary', 'Accept-Language');
            return response;
        }
    }

    // Demais endereços /gym/*: a página do app no idioma do navegador.
    if (pathname === '/gym' || pathname.startsWith('/gym/')) {
        const locale = pickLocale(request.headers.get('accept-language'));
        // Endereços curtos das páginas legais (Play Console, ficha da loja).
        const page = GYM_LEGAL_PAGES[pathname.replace(/\/$/, '')];
        return NextResponse.redirect(
            new URL(`/${locale}/projects/stz-gym${page ? `/${page}` : ''}`, request.url),
            307
        );
    }

    // Endereços curtos, que se divulgam sem idioma: abrem no do navegador.
    if (pathname === '/wallpapers' || /^\/(?:wallpapers|games)\//.test(pathname)) {
        const target = request.nextUrl.clone();
        target.pathname = '/' + pickLocale(request.headers.get('accept-language')) + pathname;
        const response = NextResponse.redirect(target, 307);
        response.headers.set('Vary', 'Accept-Language');
        return response;
    }

    // Os links de download trazem o app na busca (?app=); a página de cada um já fica pronta.
    const download = /^\/([a-z]{2})\/download\/?$/.exec(pathname);
    const app = request.nextUrl.searchParams.get('app');
    if (download && /^[a-z0-9-]{1,60}$/.test(app || '')) {
        return NextResponse.rewrite(new URL(`/${download[1]}/download/${app}`, request.url));
    }

    const exact = LEGACY_EXACT[pathname];
    if (exact) {
        return NextResponse.redirect(new URL(exact, request.url), 308);
    }

    // A raiz segue a preferência do navegador; as demais rotas antigas vão para
    // o idioma padrão, que é o canônico e mantém o redirecionamento cacheável.
    if (pathname === '/') {
        const locale = pickLocale(request.headers.get('accept-language'));
        return NextResponse.redirect(new URL(`/${locale}`, request.url), 307);
    }

    const isLegacy = LEGACY_PREFIXES.some(
        (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
    );

    if (isLegacy) {
        return NextResponse.redirect(
            new URL(`/${DEFAULT_LOCALE}${pathname}`, request.url),
            308
        );
    }

    // Qualquer outro caminho segue adiante: um idioma inexistente deve dar 404,
    // não virar um redirecionamento que só adia o 404.
    return NextResponse.next();
}

export const config = {
    // /gym/* à parte: um @ pode ter ponto, e a regra geral pula caminhos com ponto.
    matcher: ['/((?!api|_next|_vercel|.*\\..*).*)', '/gym/:path*'],
};
