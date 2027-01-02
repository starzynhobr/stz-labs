import { gamePath } from '@/data/games';
import { loadDevlog, summaries } from '@/lib/games/devlog';
import { getLocalGame } from '@/lib/games/localized';
import { gameMetadata } from '@/lib/games/metadata';
import { loadRelease } from '@/lib/games/releases';
import { HTML_LANG } from '@/lib/i18n';
import { SITE_URL } from '@/lib/site';
import GamePage from '@/components/games/tropa/GamePage';

export const revalidate = 60;
export const generateMetadata = async ({ params }) => {
    const { game, locale } = await params;
    return gameMetadata(getLocalGame(game, locale), {});
};

export default async function Page({ params }) {
    const { game: id, locale } = await params;
    const game = getLocalGame(id, locale);
    const release = await loadRelease(game);
    const structured = {
        '@context': 'https://schema.org', '@type': 'VideoGame', name: game.name, description: game.description, url: SITE_URL + gamePath(game.id, '', locale), image: SITE_URL + game.share, inLanguage: HTML_LANG[locale],
        genre: [game.genre], gamePlatform: 'PC', operatingSystem: 'Windows', applicationCategory: 'Game', author: { '@type': 'Organization', name: 'STZ Labs', url: SITE_URL }, ...(release && { softwareVersion: release.version }),
    };
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replaceAll('<', '\\u003c') }} />
            <GamePage game={game} release={release} posts={summaries(loadDevlog(game)).slice(0, 3)} />
        </>
    );
}
