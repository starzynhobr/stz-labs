import { loadDevlog, summaries } from '@/lib/games/devlog';
import { getLocalGame } from '@/lib/games/localized';
import { gameMetadata } from '@/lib/games/metadata';
import DevlogIndex from '@/components/games/tropa/DevlogIndex';

export async function generateMetadata({ params }) {
    const { game: id, locale } = await params;
    const game = getLocalGame(id, locale);
    return gameMetadata(game, { path: '/devlog', title: game.ui.journalTitle, description: game.ui.journalMeta });
}

export default async function Page({ params }) {
    const { game: id, locale } = await params;
    const game = getLocalGame(id, locale);
    return <DevlogIndex game={game} posts={summaries(loadDevlog(game))} />;
}
