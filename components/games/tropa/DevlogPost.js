import './tropa.css';
import Image from 'next/image';
import Link from 'next/link';
import { gamePath } from '@/data/games';
import { fill, formatDate } from '@/lib/games/text';
import CompareSlider from './CompareSlider';
import TropaNavBar from './TropaNavBar';

export default function DevlogPost({ game, post, others = [] }) {
    return (
        <div className="tropa">
            <TropaNavBar game={game} active="devlog" />

            <section className="tropa-sub-hero tropa-dark">
                <div className="tropa-wrap-narrow">
                    <div className="tropa-post-meta" style={{ marginBottom: 14, color: 'var(--tr-cream-soft)' }}>
                        <span className="tropa-badge-tag">{post.category}</span>
                        {post.draft ? <span className="tropa-badge-draft">{game.ui.draft}</span> : null}
                        {post.version ? <span>v{post.version}</span> : null}
                        <span>{formatDate(post.date, game.locale)}</span>
                        <span>· {fill(game.ui.readingTime, { n: post.minutes })}</span>
                    </div>
                    <h1>{post.title}</h1>
                    <p>{post.summary}</p>
                </div>
            </section>

            <div className="tropa-divider" style={{ backgroundColor: '#2a180e' }} aria-hidden="true">
                <svg viewBox="0 0 1440 60" preserveAspectRatio="none">
                    <path d="M0,28 L160,12 L310,32 L490,14 L670,34 L860,10 L1050,30 L1240,14 L1440,26 L1440,60 L0,60 Z" fill="#f3e6c8" />
                </svg>
            </div>

            <article className="tropa-sub-body tropa-light" lang="pt-BR">
                <div className="tropa-wrap-narrow">
                    <div className="tropa-article-cover">
                        <Image
                            src={post.cover}
                            alt={post.title}
                            fill
                            priority
                            sizes="(max-width: 900px) 94vw, 790px"
                            style={{ objectFit: 'cover' }}
                        />
                    </div>

                    <div className="tropa-article-sheet">
                        {post.blocks.map((block, index) => {
                            if (block.type === 'html') {
                                return (
                                    <div
                                        key={`html-${index}`}
                                        className="tropa-prose"
                                        dangerouslySetInnerHTML={{ __html: block.html }}
                                    />
                                );
                            }
                            if (block.type === 'compare') {
                                return (
                                    <CompareSlider
                                        key={`compare-${index}`}
                                        before={block.before}
                                        after={block.after}
                                        caption={block.caption}
                                        ui={game.ui}
                                    />
                                );
                            }
                            if (block.type === 'image') {
                                return (
                                    <figure key={`image-${index}`} className="tropa-figure">
                                        <div className="tropa-figure-frame">
                                            <Image
                                                src={block.src}
                                                alt={block.caption || post.title}
                                                width={1600}
                                                height={900}
                                                sizes="(max-width: 900px) 94vw, 760px"
                                                style={{ width: '100%', height: 'auto' }}
                                            />
                                        </div>
                                        {block.caption ? (
                                            <figcaption className="tropa-figcaption">{block.caption}</figcaption>
                                        ) : null}
                                    </figure>
                                );
                            }
                            if (block.type === 'video') {
                                return (
                                    <figure key={`video-${index}`} className="tropa-figure">
                                        <div className="tropa-figure-frame">
                                            <video
                                                controls
                                                preload="none"
                                                muted
                                                playsInline
                                                poster={block.poster}
                                                src={block.src}
                                            />
                                        </div>
                                        {block.caption ? (
                                            <figcaption className="tropa-figcaption">{block.caption}</figcaption>
                                        ) : null}
                                    </figure>
                                );
                            }
                            return null;
                        })}
                    </div>

                    <div style={{ marginTop: 28, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                        <Link href={gamePath(game.id, '/devlog', game.locale)} className="tropa-btn-royal">
                            {game.ui.backToJournal}
                        </Link>
                        <Link href={gamePath(game.id, '', game.locale)} className="tropa-btn-wood">
                            {fill(game.ui.gamePage, { name: game.name })}
                        </Link>
                    </div>

                    {others.length > 0 ? (
                        <aside className="tropa-others" aria-labelledby="tropa-others-title">
                            <h2 id="tropa-others-title" className="tropa-h2">
                                {game.ui.otherPosts}
                            </h2>
                            <div className="tropa-others-grid">
                                {others.map((other) => (
                                    <Link
                                        key={other.slug}
                                        href={gamePath(game.id, `/devlog/${other.slug}`, game.locale)}
                                        className="tropa-post-hero-card"
                                    >
                                        <div className="tropa-post-cover">
                                            <Image
                                                src={other.cover}
                                                alt={other.title}
                                                fill
                                                sizes="(max-width: 760px) 94vw, 390px"
                                                style={{ objectFit: 'cover' }}
                                            />
                                        </div>
                                        <div className="tropa-post-body">
                                            <div className="tropa-post-meta">
                                                <span className="tropa-badge-tag">{other.category}</span>
                                                {other.draft ? <span className="tropa-badge-draft">{game.ui.draft}</span> : null}
                                                <span>{formatDate(other.date, game.locale)}</span>
                                            </div>
                                            <h3 className="tropa-post-title">{other.title}</h3>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </aside>
                    ) : null}
                </div>
            </article>
        </div>
    );
}
