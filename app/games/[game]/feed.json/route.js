import { NextResponse } from 'next/server';
import { gamePath, games, getGame } from '@/data/games';
import { loadDevlog, summaries } from '@/lib/games/devlog';
import { SITE_URL } from '@/lib/site';

export const dynamicParams = false;
export const revalidate = 300;
export const generateStaticParams = () => Object.keys(games).map((game) => ({ game }));

/** Notícias para o launcher. As notas de versão não entram: o launcher já as tem, assinadas, no índice da versão. */
export async function GET(_request, { params }) {
    const game = getGame((await params).game);
    if (!game) return NextResponse.json({ error: 'not_found' }, { status: 404 });
    return NextResponse.json({
        format: 1, product: game.id,
        items: summaries(loadDevlog(game)).filter((post) => !post.draft).slice(0, 12).map(({ slug, title, date, category, summary, version, cover }) => ({
            id: slug, title, date, category, summary, version, image: SITE_URL + cover, url: SITE_URL + gamePath(game.id, `/devlog/${slug}`),
        })),
    });
}
