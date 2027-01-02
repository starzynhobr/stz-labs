import { getLocalGame } from '@/lib/games/localized';
import { gameMetadata } from '@/lib/games/metadata';
import { loadRelease } from '@/lib/games/releases';
import PatchNotes from '@/components/games/tropa/PatchNotes';

export const revalidate = 60;
export async function generateMetadata({ params }) {
    const { game: id, locale } = await params;
    const game = getLocalGame(id, locale);
    return gameMetadata(game, { path: '/patch-notes', title: game.ui.patchNotes, description: game.ui.notesMeta });
}

export default async function Page({ params }) {
    const { game: id, locale } = await params;
    const game = getLocalGame(id, locale);
    return <PatchNotes game={game} release={await loadRelease(game)} />;
}
