"use client";

import { useEffect, useState } from 'react';
import Image from 'next/image';
import LocaleLink from '../LocaleLink';
import { useLanguage } from '../../context/LanguageContext';
import { GYM_SLUG, getGymPageCopy } from '../../data/stzGym';
import { GYM_TEST_ANCHOR, getGymBetaCopy } from '../../data/stzGymBeta';
import GymShot from './GymShot';
import GymStageBadge from './GymStageBadge';
import GymTypedHeadline from './GymTypedHeadline';

/** A entrada toca ao abrir o site; voltar para a home ou trocar o idioma não repete. */
let introPlayed = false;

/** Vitrine do STZ Gym na home: tela real do app + chamada para a fase de testes. */
export default function GymSpotlight() {
    const { lang } = useLanguage();
    const [intro] = useState(() => !introPlayed);
    const text = getGymPageCopy(lang);
    const beta = getGymBetaCopy(lang);
    const href = `/projects/${GYM_SLUG}`;

    useEffect(() => {
        introPlayed = true;
    }, []);

    return (
        <section className="relative isolate w-full overflow-hidden rounded-[var(--radius-card)] border border-[var(--border-strong)] bg-[var(--surface-primary)]">
            <div className="pointer-events-none absolute -right-20 top-1/2 -z-10 size-[480px] -translate-y-1/2 rounded-full bg-[#00D9FF] opacity-20 blur-[120px]" aria-hidden="true" />
            {intro && (
                <svg className="gym-lap" aria-hidden="true">
                    <rect className="gym-lap-tail" pathLength="100" />
                    <rect className="gym-lap-mid" pathLength="100" />
                    <rect className="gym-lap-head" pathLength="100" />
                </svg>
            )}

            <div className="grid items-center gap-10 px-6 pt-10 md:grid-cols-[1fr_auto] md:gap-8 md:px-14 md:pt-12">
                <div className="pb-2 md:pb-12">
                    <p className="flex flex-wrap items-center gap-3 text-lg font-bold text-[var(--text-heading)]">
                        <Image src={`/images/projects/${GYM_SLUG}/icon.png`} alt="" width={40} height={40} className="rounded-xl" />
                        {text.title}
                        <GymStageBadge label={text.badge} />
                    </p>
                    <h2 className="mt-6 text-balance text-4xl font-bold tracking-tighter text-[var(--text-heading)] md:text-6xl"><GymTypedHeadline lines={beta.headline} animate={intro} /></h2>
                    <p className="mt-5 max-w-lg text-base leading-relaxed text-[var(--text-secondary)]">{beta.lead}</p>
                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        <LocaleLink href={`${href}#${GYM_TEST_ANCHOR}`} className={`inline-flex min-h-11 items-center rounded-full bg-[var(--accent)] px-6 text-sm font-semibold text-[var(--text-on-accent)] transition-opacity hover:opacity-90 ${intro ? 'gym-cta-call' : ''}`}>
                            {beta.join}
                        </LocaleLink>
                        <LocaleLink href={href} className="group inline-flex min-h-11 items-center gap-2 px-3 text-sm font-semibold text-[var(--text-heading)] transition-colors hover:text-[var(--accent)]">
                            {beta.about}
                            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                        </LocaleLink>
                    </div>
                </div>

                <LocaleLink href={href} tabIndex={-1} aria-hidden="true" className="h-[340px] w-[270px] self-end justify-self-center transition-transform duration-500 hover:-translate-y-2 md:h-[430px] md:w-[290px]">
                    <GymShot locale={lang} name="rank" alt="" sizes="290px" priority />
                </LocaleLink>
            </div>
        </section>
    );
}
