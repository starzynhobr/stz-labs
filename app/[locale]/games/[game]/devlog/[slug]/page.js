import { notFound } from 'next/navigation';
import { games } from '@/data/games';
import { loadDevlog, loadPost, summaries } from '@/lib/games/devlog';
import { getLocalGame } from '@/lib/games/localized';
import { gameMetadata } from '@/lib/games/metadata';
import DevlogPost from '@/components/games/tropa/DevlogPost';

// Sem posts publicados a lista fica vazia, e endereço de rascunho dá 404.
export const generateStaticParams = () => Object.values(games).flatMap((game) => loadDevlog(game).map(({ slug }) => ({ game: game.id, slug })));

export async function generateMetadata({ params }) {
    const { game: id, slug, locale } = await params;
    const game = getLocalGame(id, locale);
    const post = game && loadPost(game, slug);
    return post ? gameMetadata(game, { path: `/devlog/${slug}`, title: post.title, description: post.summary, image: post.cover, index: !post.draft, translated: false }) : {};
}

export default async function Page({ params }) {
    const { game: id, slug, locale } = await params;
    const game = getLocalGame(id, locale);
    const post = loadPost(game, slug);
    if (!post) notFound();
    return <DevlogPost game={game} post={post} others={summaries(loadDevlog(game)).filter((other) => other.slug !== slug).slice(0, 2)} />;
}
