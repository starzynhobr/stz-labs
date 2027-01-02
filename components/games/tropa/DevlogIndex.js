import './tropa.css';
import Image from 'next/image';
import Link from 'next/link';
import { gamePath } from '@/data/games';
import { fill, formatDate } from '@/lib/games/text';
import TropaNavBar from './TropaNavBar';

export default function DevlogIndex({ game, posts = [] }) {
    const [leadPost, ...restPosts] = posts;

    return (
        <div className="tropa">
            <TropaNavBar game={game} active="devlog" />

            <section className="tropa-sub-hero tropa-dark">
                <div className="tropa-wrap">
                    <h1>{game.ui.journalTitle}</h1>
                    <p>{fill(game.ui.journalLead, { name: game.name })}</p>
                </div>
            </section>

            <div className="tropa-divider" style={{ backgroundColor: '#2a180e' }} aria-hidden="true">
                <svg viewBox="0 0 1440 60" preserveAspectRatio="none">
                    <path d="M0,28 L160,12 L310,32 L490,14 L670,34 L860,10 L1050,30 L1240,14 L1440,26 L1440,60 L0,60 Z" fill="#f3e6c8" />
                </svg>
            </div>

            <section className="tropa-sub-body tropa-light">
                <div className="tropa-wrap">
                    {posts.length === 0 ? (
                        <div className="tropa-empty-box">
                            <h2 className="tropa-h3">{game.ui.noPosts}</h2>
                            <p>
                                {game.ui.noPostsText}
                            </p>
                        </div>
                    ) : (
                        <div className="tropa-devlog-list">
                            {leadPost ? (
                                <Link
                                    href={gamePath(game.id, `/devlog/${leadPost.slug}`, game.locale)}
                                    className="tropa-devlog-lead-card"
                                >
                                    <div className="tropa-devlog-lead-media">
                                        <Image
                                            src={leadPost.cover}
                                            alt={leadPost.title}
                                            fill
                                            priority
                                            sizes="(max-width: 1024px) 94vw, 640px"
                                            style={{ objectFit: 'cover' }}
                                        />
                                    </div>
                                    <div className="tropa-post-body">
                                        <div className="tropa-post-meta">
                                            <span className="tropa-badge-tag">{leadPost.category}</span>
                                            {leadPost.draft ? <span className="tropa-badge-draft">{game.ui.draft}</span> : null}
                                            {leadPost.version ? <span>v{leadPost.version}</span> : null}
                                            <span>{formatDate(leadPost.date, game.locale)}</span>
                                            <span>· {fill(game.ui.minutes, { n: leadPost.minutes })}</span>
                                        </div>
                                        <h2 className="tropa-post-title">{leadPost.title}</h2>
                                        <p className="tropa-post-summary">{leadPost.summary}</p>
                                    </div>
                                </Link>
                            ) : null}

                            {restPosts.map((post) => (
                                <Link
                                    key={post.slug}
                                    href={gamePath(game.id, `/devlog/${post.slug}`, game.locale)}
                                    className="tropa-devlog-row-card"
                                >
                                    <div className="tropa-devlog-row-media">
                                        <Image
                                            src={post.cover}
                                            alt={post.title}
                                            fill
                                            sizes="(max-width: 760px) 94vw, 240px"
                                            style={{ objectFit: 'cover' }}
                                        />
                                    </div>
                                    <div className="tropa-post-body">
                                        <div className="tropa-post-meta">
                                            <span className="tropa-badge-tag">{post.category}</span>
                                            {post.draft ? <span className="tropa-badge-draft">{game.ui.draft}</span> : null}
                                            {post.version ? <span>v{post.version}</span> : null}
                                            <span>{formatDate(post.date, game.locale)}</span>
                                            <span>· {fill(game.ui.minutes, { n: post.minutes })}</span>
                                        </div>
                                        <h2 className="tropa-post-title">{post.title}</h2>
                                        <p className="tropa-post-summary">{post.summary}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
}
