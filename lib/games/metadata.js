import { SITE_URL } from '@/lib/site';
import { gamePath } from '@/data/games';
import { OG_LOCALE } from '@/lib/i18n';
import { localeAlternates } from '@/lib/pageMetadata';

export const gameMetadata = (game, { path = '', title, description = game.description, image = game.share, index = true, translated = true }) => ({
    title: title ? `${title} | ${game.name}` : `${game.name}: ${game.metaTitle} | STZ Labs`,
    description,
    // Texto do diário existe só em português: nos outros idiomas a página aponta para ele.
    alternates: translated ? localeAlternates(game.locale, `/games/${game.id}${path}`) : { canonical: SITE_URL + gamePath(game.id, path) },
    icons: { icon: game.crest },
    openGraph: { title: title || game.name, description, type: path.startsWith('/devlog/') ? 'article' : 'website', locale: OG_LOCALE[game.locale], url: SITE_URL + gamePath(game.id, path, game.locale), siteName: 'STZ Labs', images: [{ url: image, width: 1920, height: 1080 }] },
    twitter: { card: 'summary_large_image', title: title || game.name, description, images: [image] },
    ...(index ? {} : { robots: { index: false } }),
});
