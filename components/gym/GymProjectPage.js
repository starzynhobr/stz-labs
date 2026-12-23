"use client";

import { useLanguage } from '../../context/LanguageContext';
import Image from 'next/image';
import Link from 'next/link';
import { GYM_SLUG, getGymPageCopy } from '../../data/stzGym';
import { GYM_TEST_ANCHOR, getGymBetaCopy } from '../../data/stzGymBeta';
import { getGymToolsContent } from '../../content/gymTools';
import { ONE_REP_MAX, gymToolPath } from '../../lib/gymTools';
import { GYM_LEGAL_PAGES, getGymLegal, gymLegalPath } from '../../data/stzGymLegal';
import GymDemo from './GymDemo';
import GymFeedback from './GymFeedback';
import GymInvite from './GymInvite';
import GymShot from './GymShot';
import GymShowcase from './GymShowcase';
import GymStageBadge from './GymStageBadge';
import GymThemes from './GymThemes';

const DEMO_ANCHOR = 'previa';

export default function GymProjectPage() {
    const { lang } = useLanguage();
    const text = getGymPageCopy(lang);
    const beta = getGymBetaCopy(lang);
    const legal = getGymLegal(lang);
    const tools = getGymToolsContent(lang);

    return (
        <main className="relative min-h-screen overflow-hidden bg-transparent pb-24 pt-32">
            <section className="container mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
                <div className="flex flex-col items-start lg:pb-16">
                    <p className="flex flex-wrap items-center gap-3 text-lg font-bold text-[var(--text-heading)]">
                        <Image src={`/images/projects/${GYM_SLUG}/icon.png`} alt="" width={44} height={44} className="rounded-xl" priority />
                        {text.title}
                        <GymStageBadge label={text.badge} />
                    </p>
                    <h1 className="mt-7 text-balance text-5xl font-bold tracking-tighter text-[var(--text-heading)] md:text-7xl">{beta.headline.map((line) => <span key={line} className="block">{line}</span>)}</h1>
                    <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] md:text-lg">{beta.lead}</p>
                    <div className="mt-9 flex flex-wrap items-center gap-3">
                        <a href={`#${GYM_TEST_ANCHOR}`} className="inline-flex min-h-12 items-center rounded-full bg-[var(--accent)] px-7 text-base font-semibold text-[var(--text-on-accent)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">
                            {beta.join}
                        </a>
                        <a href={`#${DEMO_ANCHOR}`} className="inline-flex min-h-12 items-center rounded-full border border-[var(--border-strong)] px-6 text-base font-semibold text-[var(--text-heading)] transition-colors hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">
                            {beta.preview}
                        </a>
                    </div>
                    <p className="mt-5 text-sm text-[var(--text-secondary)]">{beta.facts.join(' · ')}</p>
                </div>

                {/* As telas saem por trás do convite, que cobre a base aberta das molduras. */}
                <div className="relative mx-auto h-[290px] w-full max-w-[500px] self-end overflow-hidden md:h-[470px]">
                    <GymShot locale={lang} name="boss" alt={beta.shotBoss} sizes="260px" className="absolute right-1 top-24 w-[50%]" />
                    <GymShot locale={lang} name="rank" alt={beta.shotRank} sizes="320px" priority className="absolute left-1 top-4 w-[60%]" />
                </div>
            </section>

            <GymInvite beta={beta} />
            <GymShowcase locale={lang} beta={beta} />
            <GymThemes locale={lang} beta={beta} />

            <section id={DEMO_ANCHOR} className="container mx-auto mb-28 grid max-w-5xl scroll-mt-28 items-center gap-12 px-6 lg:grid-cols-[1fr_auto]">
                <div>
                    <h2 className="text-balance text-3xl font-bold tracking-tight text-[var(--text-heading)] md:text-4xl">{beta.demoTitle}</h2>
                    <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--text-secondary)]">{text.tryIt}</p>
                </div>
                <GymDemo locale={lang} text={text} />
            </section>

            <section className="container mx-auto mb-28 max-w-3xl px-6">
                <h2 className="mb-6 text-3xl font-bold tracking-tight text-[var(--text-heading)]">{beta.faqTitle}</h2>
                <div className="border-b [border-color:var(--border-subtle)]">
                    {beta.faq.map((item) => (
                        <details key={item.q} className="group border-t [border-color:var(--border-subtle)]">
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold text-[var(--text-heading)] transition-colors hover:text-[var(--accent)] [&::-webkit-details-marker]:hidden">
                                {item.q}
                                <span aria-hidden="true" className="text-xl text-[var(--text-muted)] transition-transform group-open:rotate-45">+</span>
                            </summary>
                            <p className="max-w-2xl pb-6 text-sm leading-relaxed text-[var(--text-secondary)]">{item.a}</p>
                        </details>
                    ))}
                </div>
                <p className="mt-6 text-sm text-[var(--text-secondary)]">
                    {tools.fromApp}{' '}
                    <Link href={gymToolPath(lang, ONE_REP_MAX)} className="font-semibold text-[var(--accent)] underline-offset-4 hover:underline">
                        {tools.oneRepMax.name}
                    </Link>
                </p>
            </section>

            <section className="container mx-auto max-w-4xl px-6">
                <div className="mb-8">
                    <h2 className="text-2xl font-bold tracking-tight text-[var(--text-heading)] md:text-3xl">{text.feedbackTitle}</h2>
                    <p className="mt-2 text-sm text-[var(--text-secondary)]">{text.feedbackText}</p>
                </div>
                <GymFeedback text={text} locale={lang} />
                <nav className="mt-12 flex flex-wrap justify-center gap-6 text-sm">
                    {GYM_LEGAL_PAGES.map((page) => (
                        <Link key={page} className="text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]" href={gymLegalPath(lang, page)}>
                            {legal.nav[page]}
                        </Link>
                    ))}
                </nav>
            </section>
        </main>
    );
}
