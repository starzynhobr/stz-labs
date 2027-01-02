import { notFound } from 'next/navigation';
import { games, getGame } from '@/data/games';

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(games).map((game) => ({ game }));

export default async function GameLayout({ children, params }) {
    if (!getGame((await params).game)) notFound();
    return children;
}
