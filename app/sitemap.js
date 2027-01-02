import { collection } from '../data/wallpapers.mjs';
import lastmod from '../data/lastmod.json';
import { projects } from '../data/projects';
import { MOUSE_LOCALES, MOUSE_TOOLS, hubPath, toolPath } from '../lib/mouseTools';
import { loadChangelog } from '../lib/changelog';
import { GYM_TOOLS, gymToolLanguages, gymToolPath } from '../lib/gymTools';
import { CATALOG_PATH, loadUis } from '../lib/uiCatalog';
import { games, gamePath } from '../data/games';
import { loadDevlog } from '../lib/games/devlog';
import { DEFAULT_LOCALE, HTML_LANG, LOCALES } from '../lib/i18n';

export const baseUrl = 'https://stzlabs.com';

const staticRoutes = [
    { path: '/wallpapers', priority: 0.9, changeFrequency: 'weekly' },
    ...collection.map(({slug}) => ({path: '/wallpapers/'+slug,priority:0.7,changeFrequency:'monthly'})),
    { path: '', priority: 1, changeFrequency: 'weekly' },
    { path: '/projects/stz-gym', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/changelog', priority: 0.6, changeFrequency: 'weekly' },
    { path: '/contact', priority: 0.5, changeFrequency: 'yearly' },
    { path: '/support', priority: 0.5, changeFrequency: 'yearly' },
    { path: '/privacy', priority: 0.3, changeFrequency: 'yearly' },
    { path: '/terms', priority: 0.3, changeFrequency: 'yearly' },
];

/** Cada rota declara suas irmãs para o Google parear as traduções. */
const siteLanguages = (path) => ({
    ...Object.fromEntries(
        LOCALES.map((locale) => [HTML_LANG[locale], `${baseUrl}/${locale}${path}`])
    ),
    'x-default': `${baseUrl}/${DEFAULT_LOCALE}${path}`,
});

/** Data da última mudança de conteúdo; sem registro, o campo fica de fora. */
const modified = (page, locale) => lastmod[page]?.[locale];

export const revalidate = 3600;

export default async function sitemap() {
    // O histórico muda a cada release, sem commit aqui: vale a data da mais recente.
    const releases = await loadChangelog().catch(() => []);
    const latestRelease = releases.reduce((max, { date }) => (date > max ? date : max), '');
    const staticModified = (path, locale) => {
        const date = modified(path.slice(1) || 'home', locale);
        return path === '/changelog' && latestRelease > (date || '') ? latestRelease : date;
    };

    const projectRoutes = LOCALES.flatMap((locale) => (
        projects
            .filter((project) => project.slug && project.detail && !project.discontinued)
            .map((project) => ({
                url: `${baseUrl}/${locale}/projects/${project.slug}`,
                lastModified: modified(`projects/${project.slug}`, locale),
                changeFrequency: 'monthly',
                priority: 0.8,
                alternates: { languages: siteLanguages(`/projects/${project.slug}`) },
            }))
    ));

    // Cada rota de ferramenta declara suas irmãs em outros idiomas, para o
    // Google tratá-las como traduções em vez de páginas concorrentes.
    const languagesFor = (pathBuilder) => Object.fromEntries(
        MOUSE_LOCALES.map((locale) => [HTML_LANG[locale], `${baseUrl}${pathBuilder(locale)}`])
    );

    const mouseRoutes = MOUSE_LOCALES.flatMap((locale) => [
        {
            url: `${baseUrl}${hubPath(locale)}`,
            lastModified: modified('mouse', locale),
            changeFrequency: 'monthly',
            priority: 0.9,
            alternates: { languages: languagesFor(hubPath) },
        },
        ...MOUSE_TOOLS.map((tool) => ({
            url: `${baseUrl}${toolPath(locale, tool)}`,
            lastModified: modified(`mouse/${tool.id}`, locale),
            changeFrequency: 'monthly',
            priority: 0.8,
            alternates: { languages: languagesFor((item) => toolPath(item, tool)) },
        })),
    ]);

    const gymToolRoutes = LOCALES.flatMap((locale) => GYM_TOOLS.map((tool) => ({
        url: `${baseUrl}${gymToolPath(locale, tool)}`,
        lastModified: modified(`gym/${tool.id}`, locale),
        changeFrequency: 'monthly',
        priority: 0.8,
        alternates: { languages: gymToolLanguages(tool) },
    })));

    const uis = await loadUis().catch(() => []);
    const newest = uis.reduce((max, { date }) => (date > max ? date : max), '');
    const catalogRoutes = LOCALES.flatMap((locale) => [
        { path: CATALOG_PATH, date: newest, priority: 0.8 },
        ...uis.map(({ slug, date }) => ({ path: `${CATALOG_PATH}/${slug}`, date, priority: 0.5 })),
    ].map(({ path, date, priority }) => ({
        url: `${baseUrl}/${locale}${path}`,
        lastModified: date.slice(0, 10) || undefined,
        changeFrequency: 'weekly',
        priority,
        alternates: { languages: siteLanguages(path) },
    })));

    const gameRoutes = Object.values(games).flatMap((game) => [
        ...[['', 0.9], ['/devlog', 0.6], ['/patch-notes', 0.6]].flatMap(([rest, priority]) => LOCALES.map((locale) => ({
            url: baseUrl + gamePath(game.id, rest, locale), changeFrequency: 'weekly', priority, alternates: { languages: siteLanguages(`/games/${game.id}${rest}`) },
        }))),
        ...loadDevlog(game).filter((post) => !post.draft).map((post) => ({ url: baseUrl + gamePath(game.id, `/devlog/${post.slug}`), lastModified: post.date, changeFrequency: 'yearly', priority: 0.5 })),
    ]);

    return [
        ...LOCALES.flatMap((locale) => (
            staticRoutes.map(({ path, priority, changeFrequency }) => ({
                url: `${baseUrl}/${locale}${path}`,
                lastModified: staticModified(path, locale),
                changeFrequency,
                priority,
                alternates: { languages: siteLanguages(path) },
            }))
        )),
        ...mouseRoutes,
        ...gymToolRoutes,
        ...projectRoutes,
        ...catalogRoutes,
        ...gameRoutes,
    ];
}
