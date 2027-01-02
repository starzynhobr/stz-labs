import './tropa.css';
import Image from 'next/image';
import Link from 'next/link';
import { gamePath } from '@/data/games';
import { fill, formatDate } from '@/lib/games/text';
import DownloadAction from './DownloadAction';
import GalleryLightbox from './GalleryLightbox';
import HeroShowcase from './HeroShowcase';
import HeroStage from './HeroStage';
import ServerStatus from './ServerStatus';
import VillageShowcase from './VillageShowcase';

function EdgeDivider({ topColor, bottomColor, variant = 'stone' }) {
    const paths = {
        stone: 'M0,18 L110,34 L240,12 L410,42 L580,16 L760,38 L940,10 L1140,36 L1320,18 L1440,30 L1440,60 L0,60 Z',
        ruin: 'M0,8 L90,46 L185,22 L290,52 L420,14 L560,48 L690,18 L830,54 L990,12 L1130,44 L1280,20 L1440,48 L1440,60 L0,60 Z',
        hill: 'M0,44 Q260,4 540,32 T1080,24 Q1280,10 1440,36 L1440,60 L0,60 Z',
        parchment: 'M0,28 L160,12 L310,32 L490,14 L670,34 L860,10 L1050,30 L1240,14 L1440,26 L1440,60 L0,60 Z',
        battlement: 'M0,26 H120 V10 H240 V26 H380 V10 H500 V26 H660 V10 H780 V26 H940 V10 H1060 V26 H1220 V10 H1340 V26 H1440 V60 H0 Z',
    };

    return (
        <div
            className="tropa-divider"
            style={{ backgroundColor: topColor }}
            aria-hidden="true"
        >
            <svg viewBox="0 0 1440 60" preserveAspectRatio="none">
                <path d={paths[variant] || paths.stone} fill={bottomColor} />
            </svg>
        </div>
    );
}

export default function GamePage({ game, release, posts = [] }) {
    const latestNote = release?.notes?.[0] || null;
    const [leadPost, ...otherPosts] = posts;

    return (
        <div className="tropa">
            {/* 1. HERO */}
            <HeroStage hero={game.hero} label={game.ui.heroSection}>
                <div className="tropa-hero-copy">
                    <div className="tropa-hero-meta-top">
                        <span className="tropa-badge-alpha">{game.channelName}</span>
                        <ServerStatus gameId={game.id} labels={game.ui.status} />
                    </div>

                    <h1 className="tropa-hero-logo-wrap">
                        <span className="tropa-sr-only">{game.name}</span>
                        <Image
                            src={game.logo}
                            alt=""
                            width={1400}
                            height={630}
                            priority
                            sizes="(max-width: 760px) 86vw, 500px"
                            className="tropa-hero-logo"
                        />
                    </h1>

                    <p className="tropa-hero-tagline">{game.tagline}</p>

                    <DownloadAction game={game} release={release} />
                </div>

                <div className="tropa-hero-aside">
                    <div className="tropa-hero-quicklinks">
                        <Link href={gamePath(game.id, '/devlog', game.locale)} className="tropa-btn-wood">
                            {game.ui.journal}
                        </Link>
                        <Link href={gamePath(game.id, '/patch-notes', game.locale)} className="tropa-btn-wood">
                            {game.ui.patchNotes}
                        </Link>
                    </div>
                </div>
            </HeroStage>

            <EdgeDivider topColor="#170d07" bottomColor="#f6ebd1" variant="parchment" />

            {/* 2. APRESENTAÇÃO */}
            <section className="tropa-intro tropa-light" id="apresentacao" aria-labelledby="tropa-intro-title">
                <div className="tropa-wrap">
                    <div className="tropa-intro-grid">
                        <div className="tropa-intro-title-col">
                            <h2 id="tropa-intro-title" className="tropa-h2">
                                {game.intro.title}
                            </h2>
                            <div className="tropa-intro-crest-row">
                                <Image
                                    src={game.crest}
                                    alt=""
                                    width={42}
                                    height={50}
                                    sizes="42px"
                                    className="tropa-intro-crest"
                                    style={{ width: 42, height: 'auto' }}
                                />
                                <span className="tropa-intro-platform">{game.platform}</span>
                            </div>
                        </div>

                        <div className="tropa-intro-prose">
                            {game.intro.text.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <EdgeDivider topColor="#f3e6c8" bottomColor="#3a2315" variant="stone" />

            {/* 3. HERÓIS */}
            <HeroShowcase heroes={game.heroes} ui={game.ui} />

            <EdgeDivider topColor="#2a180e" bottomColor="#181e26" variant="ruin" />

            {/* 4. COMBATE */}
            <section className="tropa-combat tropa-dark" id="combate" aria-labelledby="tropa-combat-title">
                <div className="tropa-wrap">
                    <div className="tropa-combat-top">
                        <h2 id="tropa-combat-title" className="tropa-h2">
                            {game.combat.title}
                        </h2>
                        <p>{game.combat.text}</p>
                    </div>

                    <div className="tropa-combat-media">
                        <div className="tropa-combat-main">
                            <Image
                                src={game.combat.images[0].src}
                                alt={game.combat.images[0].alt}
                                fill
                                sizes="(max-width: 1024px) 94vw, 680px"
                                style={{ objectFit: 'cover' }}
                            />
                        </div>
                        <div className="tropa-combat-stack">
                            {game.combat.images.slice(1).map((img) => (
                                <div key={img.src} className="tropa-combat-sub">
                                    <Image
                                        src={img.src}
                                        alt={img.alt}
                                        fill
                                        sizes="(max-width: 760px) 94vw, 440px"
                                        style={{ objectFit: 'cover' }}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="tropa-combat-points">
                        {game.combat.points.map((point) => (
                            <article key={point.title} className="tropa-combat-point">
                                <span className="tropa-combat-bar" aria-hidden="true" />
                                <div>
                                    <h3 className="tropa-h3">{point.title}</h3>
                                    <p>{point.text}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. INIMIGOS */}
            <section className="tropa-enemies tropa-dark" id="inimigos" aria-labelledby="tropa-enemies-title">
                <div className="tropa-wrap">
                    <div className="tropa-enemies-head">
                        <h2 id="tropa-enemies-title" className="tropa-h2">
                            {game.enemies.title}
                        </h2>
                    </div>

                    <div className="tropa-enemies-list">
                        {game.enemies.list[0] ? (
                            <article className="tropa-enemy-lanceiro">
                                <div className="tropa-enemy-lanceiro-media">
                                    <Image
                                        src={game.enemies.list[0].src}
                                        alt={`${game.enemies.list[0].name}: ${game.enemies.list[0].text}`}
                                        fill
                                        sizes="(max-width: 1200px) 94vw, 1080px"
                                        style={{ objectFit: 'cover' }}
                                    />
                                </div>
                                <div className="tropa-enemy-copy">
                                    <h3>{game.enemies.list[0].name}</h3>
                                    <p>{game.enemies.list[0].text}</p>
                                </div>
                            </article>
                        ) : null}

                        {game.enemies.list[1] ? (
                            <article className="tropa-enemy-arqueiro">
                                <div className="tropa-enemy-copy">
                                    <h3>{game.enemies.list[1].name}</h3>
                                    <p>{game.enemies.list[1].text}</p>
                                </div>
                                <div className="tropa-enemy-arqueiro-media">
                                    <Image
                                        src={game.enemies.list[1].src}
                                        alt={`${game.enemies.list[1].name}: ${game.enemies.list[1].text}`}
                                        fill
                                        sizes="(max-width: 1024px) 94vw, 660px"
                                        style={{ objectFit: 'cover' }}
                                    />
                                </div>
                            </article>
                        ) : null}
                    </div>
                </div>
            </section>

            <EdgeDivider topColor="#161c24" bottomColor="#f5e9cb" variant="hill" />

            {/* 6. VILA */}
            <VillageShowcase village={game.village} ui={game.ui} />

            <EdgeDivider topColor="#e6d4ad" bottomColor="#362015" variant="stone" />
            <div className="tropa-market-awning" aria-hidden="true" />

            {/* 7. COMPANHEIROS */}
            <section className="tropa-pets tropa-dark" id="companheiros" aria-labelledby="tropa-pets-title">
                <div className="tropa-wrap">
                    <div className="tropa-pets-head">
                        <h2 id="tropa-pets-title" className="tropa-h2">
                            {game.pets.title}
                        </h2>
                        <p className="tropa-lead">{game.pets.text}</p>
                    </div>

                    <div className="tropa-pets-shelf">
                        {game.pets.list.map((pet) => (
                            <article key={pet.id} className="tropa-pet-item">
                                <div
                                    className="tropa-pet-pedestal"
                                    style={{ borderColor: pet.color }}
                                >
                                    <Image
                                        src={pet.src}
                                        alt={pet.name}
                                        width={114}
                                        height={114}
                                        sizes="114px"
                                        className="tropa-pet-img"
                                    />
                                </div>
                                <div className="tropa-pet-copy">
                                    <h3 className="tropa-h3">{pet.name}</h3>
                                    <p>{pet.text}</p>
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="tropa-workshop">
                        <div className="tropa-workshop-copy">
                            <span className="tropa-badge-preview">{game.pets.workshop.badge}</span>
                            <h3 className="tropa-h3">{game.pets.workshop.title}</h3>
                            <p>{game.pets.workshop.text}</p>
                        </div>
                        <div className="tropa-workshop-frame">
                            <Image
                                src={game.pets.workshop.src}
                                alt={game.pets.workshop.alt}
                                width={1575}
                                height={1303}
                                sizes="(max-width: 1024px) 94vw, 680px"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </div>
                    </div>
                </div>
            </section>

            <EdgeDivider topColor="#27170e" bottomColor="#1b1f27" variant="ruin" />

            {/* 8. GALERIA */}
            <GalleryLightbox images={game.gallery} ui={game.ui} />

            <EdgeDivider topColor="#151920" bottomColor="#f3e6c8" variant="parchment" />

            {/* 9. DIÁRIO */}
            <section className="tropa-journal tropa-light" id="diario" aria-labelledby="tropa-journal-title">
                <div className="tropa-wrap">
                    <div className="tropa-section-bar">
                        <h2 id="tropa-journal-title" className="tropa-h2">
                            {game.ui.journalTitle}
                        </h2>
                        <Link href={gamePath(game.id, '/devlog', game.locale)} className="tropa-btn-royal">
                            {game.ui.allPosts}
                        </Link>
                    </div>

                    {posts.length === 0 ? (
                        <div className="tropa-empty-box">
                            <h3 className="tropa-h3">{game.ui.noPostsHome}</h3>
                            <p>
                                {game.ui.noPostsHomeText}
                            </p>
                        </div>
                    ) : (
                        <div className="tropa-posts-featured">
                            {leadPost ? (
                                <Link
                                    href={gamePath(game.id, `/devlog/${leadPost.slug}`, game.locale)}
                                    className="tropa-post-hero-card"
                                >
                                    <div className="tropa-post-cover">
                                        <Image
                                            src={leadPost.cover}
                                            alt={leadPost.title}
                                            fill
                                            sizes="(max-width: 1024px) 94vw, 620px"
                                            style={{ objectFit: 'cover' }}
                                        />
                                    </div>
                                    <div className="tropa-post-body">
                                        <div className="tropa-post-meta">
                                            <span className="tropa-badge-tag">{leadPost.category}</span>
                                            {leadPost.draft ? <span className="tropa-badge-draft">{game.ui.draft}</span> : null}
                                            <span>{formatDate(leadPost.date, game.locale)}</span>
                                            <span>· {fill(game.ui.minutes, { n: leadPost.minutes })}</span>
                                        </div>
                                        <h3 className="tropa-post-title">{leadPost.title}</h3>
                                        <p className="tropa-post-summary">{leadPost.summary}</p>
                                    </div>
                                </Link>
                            ) : null}

                            {otherPosts.length > 0 ? (
                                <div className="tropa-posts-side">
                                    {otherPosts.map((post) => (
                                        <Link
                                            key={post.slug}
                                            href={gamePath(game.id, `/devlog/${post.slug}`, game.locale)}
                                            className="tropa-post-side-card"
                                        >
                                            <div className="tropa-post-side-thumb">
                                                <Image
                                                    src={post.cover}
                                                    alt={post.title}
                                                    fill
                                                    sizes="(max-width: 760px) 94vw, 152px"
                                                    style={{ objectFit: 'cover' }}
                                                />
                                            </div>
                                            <div className="tropa-post-side-body">
                                                <div className="tropa-post-meta">
                                                    <span className="tropa-badge-tag">{post.category}</span>
                                                    {post.draft ? <span className="tropa-badge-draft">{game.ui.draft}</span> : null}
                                                    <span>{formatDate(post.date, game.locale)}</span>
                                                </div>
                                                <h3 className="tropa-post-title">{post.title}</h3>
                                                <p className="tropa-post-summary">{post.summary}</p>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            ) : null}
                        </div>
                    )}
                </div>
            </section>

            {/* 10. ÚLTIMAS ATUALIZAÇÕES */}
            <section className="tropa-updates tropa-dark" id="atualizacoes" aria-labelledby="tropa-updates-title">
                <div className="tropa-wrap">
                    <div className="tropa-section-bar">
                        <h2 id="tropa-updates-title" className="tropa-h2">
                            {game.ui.updates}
                        </h2>
                        <Link href={gamePath(game.id, '/patch-notes', game.locale)} className="tropa-btn-wood">
                            {game.ui.fullHistory}
                        </Link>
                    </div>

                    {latestNote ? (
                        <div className="tropa-update-sheet tropa-light">
                            <div>
                                <span className="tropa-badge-alpha">{game.ui.current}</span>
                                <p className="tropa-update-version">v{latestNote.version}</p>
                                <p style={{ margin: 0, color: 'var(--tr-ink-soft)' }}>
                                    {formatDate(latestNote.date, game.locale)} · {latestNote.size}
                                </p>
                                {game.ui.onlyPortuguese ? <p style={{ margin: '6px 0 0', color: 'var(--tr-ink-soft)' }}>{game.ui.onlyPortuguese}</p> : null}
                            </div>
                            <div lang="pt-BR">
                                {latestNote.title ? <h3 className="tropa-h3">{latestNote.title}</h3> : null}
                                {latestNote.summary ? (
                                    <p style={{ margin: '6px 0 0', color: 'var(--tr-ink-soft)' }}>
                                        {latestNote.summary}
                                    </p>
                                ) : null}
                                {latestNote.sections?.[0]?.items?.length ? (
                                    <ul className="tropa-update-list">
                                        {latestNote.sections[0].items.slice(0, 4).map((item) => (
                                            <li key={item}>{item}</li>
                                        ))}
                                    </ul>
                                ) : null}
                            </div>
                        </div>
                    ) : (
                        <div className="tropa-empty-box tropa-light">
                            <h3 className="tropa-h3">{game.ui.soon}</h3>
                            <p>
                                {game.ui.noUpdates}
                            </p>
                        </div>
                    )}
                </div>
            </section>

            {/* 11. ALPHA FECHADA */}
            <section className="tropa-alpha tropa-light" id="alpha" aria-labelledby="tropa-alpha-title">
                <div className="tropa-wrap">
                    <div className="tropa-alpha-panel">
                        <div className="tropa-alpha-header">
                            <h2 id="tropa-alpha-title" className="tropa-h2">
                                {game.alpha.title}
                            </h2>
                            <span className="tropa-badge-alpha">{game.channelName}</span>
                        </div>
                        <ul className="tropa-alpha-list">
                            {game.alpha.points.map((point) => (
                                <li key={point}>{point}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            <EdgeDivider topColor="#e4d1a6" bottomColor="#2d1a0f" variant="stone" />

            {/* 12. DOWNLOAD E INSTALAÇÃO */}
            <section className="tropa-download-sec tropa-dark" id="baixar" aria-labelledby="tropa-download-title">
                <div className="tropa-wrap">
                    <div className="tropa-download-grid">
                        <div className="tropa-download-box">
                            <h2 id="tropa-download-title" className="tropa-h2">
                                {game.ui.download}
                            </h2>
                            <ServerStatus gameId={game.id} labels={game.ui.status} />
                            <DownloadAction game={game} release={release} />
                        </div>

                        <div className="tropa-install-col">
                            <div className="tropa-install-card">
                                <h3 className="tropa-h3">{game.ui.withLauncher}</h3>
                                <ol className="tropa-install-steps">
                                    {game.install.launcher.map((step) => (
                                        <li key={step}>{step}</li>
                                    ))}
                                </ol>
                            </div>

                            <div className="tropa-install-card tropa-install-card-alt">
                                <h3 className="tropa-h3">{game.ui.zipPackage}</h3>
                                <ol className="tropa-install-steps">
                                    {game.install.zip.map((step) => (
                                        <li key={step}>{step}</li>
                                    ))}
                                </ol>
                            </div>
                        </div>
                    </div>

                    <div className="tropa-windows-warning" role="note">
                        <span className="tropa-warning-label">{game.ui.windowsWarning}</span>
                        <p>{game.install.warning}</p>
                    </div>
                </div>
            </section>

            <EdgeDivider topColor="#1f120a" bottomColor="#f3e6c8" variant="parchment" />

            {/* 13. PERGUNTAS FREQUENTES */}
            <section className="tropa-faq tropa-light" id="perguntas" aria-labelledby="tropa-faq-title">
                <div className="tropa-wrap">
                    <div className="tropa-faq-layout">
                        <div>
                            <h2 id="tropa-faq-title" className="tropa-h2">
                                {game.ui.faq}
                            </h2>
                        </div>

                        <div className="tropa-faq-list">
                            {game.faq.map((entry) => (
                                <details key={entry.q} className="tropa-faq-item">
                                    <summary>
                                        <span>{entry.q}</span>
                                        <span className="tropa-faq-chevron" aria-hidden="true" />
                                    </summary>
                                    <div className="tropa-faq-answer">
                                        <p>{entry.a}</p>
                                    </div>
                                </details>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
