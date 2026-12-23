import Link from 'next/link';
import { gfUiCopy } from '../content/gfUi';
import { uiCatalogCopy } from '../content/uiCatalog';
import { downloadPath } from '../lib/downloadPath';
import { CATALOG_PATH } from '../lib/uiCatalog';
import { cn } from '../lib/utils';
import UiCatalogCard from './UiCatalogCard';
import ZoomableImage from './ZoomableImage';
import { Button } from './ui/Button';

const SHOTS = '/images/projects/gf-ui-editor/2026-12';
const WRAP = 'mx-auto w-full max-w-7xl px-5 md:px-6';
const H2 = 'text-balance text-3xl font-bold leading-[1.1] tracking-tight text-[var(--text-heading)] md:text-4xl';

function Shot({ name, alt, priority, sizes }) {
    return (
        <ZoomableImage
            src={`${SHOTS}/${name}.png`}
            alt={alt}
            priority={priority}
            sizes={sizes}
            className={cn('relative overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#0c0e13] shadow-[var(--shadow-card)]', name === 'editor' ? 'aspect-[1424/861]' : 'aspect-[1440/900]')}
            imageClassName="object-cover"
        />
    );
}

/** Página do STZ GF UI. `uis` são as do catálogo; vazia, a faixa some. */
export default function GfUiProjectPage({ project, release, uis, locale }) {
    const copy = gfUiCopy[locale];
    const download = downloadPath(locale, project.slug);
    const facts = [release?.version && `v${release.version}`, 'Windows 10 / 11', copy.free].filter(Boolean);

    return (
        <div className="pt-28 md:pt-36">
            <section className={cn(WRAP, 'pb-16 lg:pb-24')}>
                <div className="mb-10 flex flex-col items-start gap-5">
                    <p className="text-lg font-semibold text-[var(--accent)]">STZ GF UI</p>
                    <h1 className="max-w-[18ch] text-balance text-4xl font-bold leading-[1.05] tracking-tight text-[var(--text-heading)] md:text-6xl">{copy.title}</h1>
                    <p className="max-w-[60ch] text-lg leading-relaxed text-[var(--text-secondary)]">{copy.intro}</p>
                    <div className="flex flex-wrap gap-3">
                        <Button asChild variant="primary" size="lg"><Link href={download}>{copy.download}</Link></Button>
                        <Button asChild variant="secondary" size="lg"><Link href={`/${locale}${CATALOG_PATH}`}>{copy.catalog}</Link></Button>
                    </div>
                    <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-[var(--text-secondary)]">
                        {facts.map((fact) => <li key={fact}>{fact}</li>)}
                    </ul>
                </div>
                <Shot name="editor" alt={copy.zoom} priority sizes="(min-width: 1280px) 1232px, 100vw" />
            </section>

            <div className={cn(WRAP, 'flex flex-col gap-20 pb-20 lg:gap-28 lg:pb-28')}>
                {copy.features.map((feature, index) => (
                    <section key={feature.id} className={cn('grid items-center gap-x-14 gap-y-8', index % 2 ? 'lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]' : 'lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]')}>
                        <div className={cn('flex flex-col gap-4', index % 2 && 'lg:order-2')}>
                            <h2 className={H2}>{feature.title}</h2>
                            <p className="text-lg leading-relaxed text-[var(--text-secondary)]">{feature.text}</p>
                            <ul className="flex flex-col gap-2 text-[var(--text-primary)]">
                                {feature.points.map((point) => (
                                    <li key={point} className="flex gap-3">
                                        <svg aria-hidden="true" className="mt-1 h-4 w-4 flex-none text-[var(--accent)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12.5l5 5L20 6.5" /></svg>
                                        {point}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <Shot name={feature.id} alt={feature.alt} sizes="(min-width: 1024px) 760px, 100vw" />
                    </section>
                ))}
            </div>

            {uis.length > 0 && (
                <section className="border-y border-[var(--border-subtle)] bg-[var(--accent)]/10 py-14 lg:py-20">
                    <div className={WRAP}>
                        <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
                            <div>
                                <h2 className={H2}>{copy.catalogTitle}</h2>
                                <p className="mt-2 text-lg text-[var(--text-secondary)]">{copy.catalogText}</p>
                            </div>
                            <Button asChild variant="primary"><Link href={`/${locale}${CATALOG_PATH}`}>{copy.seeAll}</Link></Button>
                        </div>
                        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                            {uis.map((ui) => <UiCatalogCard key={ui.id} ui={ui} copy={uiCatalogCopy[locale]} locale={locale} />)}
                        </div>
                    </div>
                </section>
            )}

            <section className={cn(WRAP, 'py-16 lg:py-24')}>
                <h2 className={cn(H2, 'mb-10')}>{copy.moreTitle}</h2>
                <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                    {copy.more.map(([title, text]) => (
                        <div key={title}>
                            <dt className="text-lg font-semibold text-[var(--text-heading)]">{title}</dt>
                            <dd className="mt-1 text-[var(--text-secondary)]">{text}</dd>
                        </div>
                    ))}
                </dl>
            </section>

            <section className="border-t border-[var(--border-subtle)]">
                <div className={cn(WRAP, 'grid gap-x-16 gap-y-12 py-16 lg:grid-cols-2 lg:py-24')}>
                    <div>
                        <h2 className={cn(H2, 'mb-8')}>{copy.startTitle}</h2>
                        <ol className="mb-8 flex flex-col gap-5">
                            {copy.steps.map(([title, text], index) => (
                                <li key={title} className="flex gap-4">
                                    <span aria-hidden="true" className="grid h-9 w-9 flex-none place-items-center rounded-full bg-[var(--accent)] font-bold text-[var(--text-on-accent)]">{index + 1}</span>
                                    <span><strong className="block text-lg leading-snug text-[var(--text-heading)]">{title}</strong><span className="text-[var(--text-secondary)]">{text}</span></span>
                                </li>
                            ))}
                        </ol>
                        <Button asChild variant="primary" size="lg"><Link href={download}>{copy.download}</Link></Button>
                    </div>
                    <div>
                        {copy.faq.map(([question, answer]) => (
                            <details key={question} className="group border-b border-[var(--border-strong)]">
                                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold text-[var(--text-heading)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] [&::-webkit-details-marker]:hidden">
                                    {question}
                                    <svg aria-hidden="true" className="h-5 w-5 flex-none transition-transform group-open:rotate-180 motion-reduce:transition-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 9l7 7 7-7" /></svg>
                                </summary>
                                <p className="pb-5 text-[var(--text-secondary)]">{answer}</p>
                            </details>
                        ))}
                        <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-[var(--accent)]">
                            <a href={project.detail.hero.githubUrl} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">{copy.code}</a>
                            <Link href={`/${locale}/changelog`} className="underline-offset-4 hover:underline">{copy.news}</Link>
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
