import Image from 'next/image';
import Link from 'next/link';
import { gamePath } from '@/data/games';
import { fill } from '@/lib/games/text';

export default function TropaNavBar({ game, active }) {
    return (
        <header className="tropa-sub-header">
            <div className="tropa-wrap">
                <nav className="tropa-sub-nav" aria-label={fill(game.ui.nav, { name: game.name })}>
                    <Link href={gamePath(game.id, '', game.locale)} className="tropa-sub-brand">
                        <Image
                            src={game.crest}
                            alt=""
                            width={34}
                            height={41}
                            sizes="34px"
                            style={{ width: 34, height: 'auto' }}
                        />
                        <span>{game.name}</span>
                    </Link>
                    <div className="tropa-sub-links">
                        <Link
                            href={gamePath(game.id, '', game.locale)}
                            className={`tropa-sub-link${active === 'home' ? ' tropa-sub-link-active' : ''}`}
                        >
                            {game.ui.home}
                        </Link>
                        <Link
                            href={gamePath(game.id, '/devlog', game.locale)}
                            className={`tropa-sub-link${active === 'devlog' ? ' tropa-sub-link-active' : ''}`}
                        >
                            {game.ui.journal}
                        </Link>
                        <Link
                            href={gamePath(game.id, '/patch-notes', game.locale)}
                            className={`tropa-sub-link${active === 'patch-notes' ? ' tropa-sub-link-active' : ''}`}
                        >
                            {game.ui.patchNotes}
                        </Link>
                    </div>
                </nav>
            </div>
        </header>
    );
}
