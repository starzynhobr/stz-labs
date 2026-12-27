'use client';
import { useState } from 'react';
import Image from 'next/image';
import LocaleLink from '../LocaleLink';
import { useLanguage } from '../../context/LanguageContext';
import { GYM_SLUG, getGymPageCopy } from '../../data/stzGym';
import { GYM_TEST_ANCHOR, getGymBetaCopy } from '../../data/stzGymBeta';
import GymShot from './GymShot';

const screens = ['rank', 'boss', 'skills'];
export default function GymSpotlight() {
    const { lang, t } = useLanguage();
    const beta = getGymBetaCopy(lang);
    const text = getGymPageCopy(lang);
    const [active, setActive] = useState(0);
    const id = screens[active];
    const url = '/projects/' + GYM_SLUG;
    return (
        <article
            id="gym"
            className={
                'overflow-hidden rounded-3xl border border-white/10 text-white relative isolate grid items-center gap-6 bg-[radial-gradient(ellipse_at_85%_48%,#134361,#101728_47%,#0d0f19_85%)] px-5 pt-7 sm:grid-cols-[1.34fr_1fr] sm:px-9 sm:py-9 xl:px-12'
            }
        >
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(#a5f3fc22_1px,transparent_1px)] bg-size-[20px_20px] mask-l-from-10%" />
            <div>
                <div className="flex flex-wrap items-center gap-3">
                    <Image
                        src={'/images/projects/' + GYM_SLUG + '/icon.png'}
                        alt=""
                        width={38}
                        height={38}
                        className="rounded-xl"
                    />
                    <strong className="text-xl tracking-tight">STZ Gym</strong>
                    <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 font-mono text-[11px] text-cyan-200">
                        {text.badge}
                    </span>
                </div>
                <h1 className="mt-8 text-[clamp(36px,4.7vw,70px)] leading-[1.02] font-bold tracking-[-.06em]">
                    {beta.headline[0]}
                    <br />
                    <span className="text-cyan-300">{beta.headline[1]}</span>
                </h1>
                <p
                    aria-live="polite"
                    className="mt-5 max-w-[35ch] text-base leading-relaxed text-slate-300 sm:min-h-[104px]"
                >
                    {id === 'rank' ? beta.lead : beta.showcase[id].text}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                    <LocaleLink
                        href={url + '#' + GYM_TEST_ANCHOR}
                        className="rounded-full bg-cyan-300 px-5 py-3.5 text-sm font-bold text-slate-950 hover:bg-cyan-200"
                    >
                        {beta.join} ↗
                    </LocaleLink>
                    <LocaleLink href={url} className="py-3 text-sm font-bold hover:underline">
                        {beta.about} →
                    </LocaleLink>
                </div>
                <div
                    className="mt-6 flex flex-wrap gap-x-4 border-t border-white/10 pt-2"
                    role="group"
                    aria-label={beta.showcaseTitle}
                >
                    {screens.map((key, i) => (
                        <button
                            key={key}
                            aria-pressed={active === i}
                            onClick={() => setActive(i)}
                            className="cursor-pointer border-b-2 border-transparent py-3 text-sm font-medium text-slate-400 hover:text-white aria-pressed:border-cyan-300 aria-pressed:text-cyan-200"
                        >
                            {t('showcase.' + key)}
                        </button>
                    ))}
                </div>
            </div>
            <div className="relative mx-auto w-full max-w-[260px] sm:rotate-3">
                <div className="absolute -inset-8 -z-10 rounded-full border border-cyan-200/10 shadow-[0_0_85px_#22d3ee24]" />
                <div className="rounded-[34px] border border-slate-400/60 bg-[#050913] p-1.5 shadow-2xl shadow-black/60">
                    <GymShot
                        locale={lang}
                        name={id}
                        alt={id === 'rank' ? beta.shotRank : beta.showcase[id].title}
                        sizes="260px"
                        priority={id === 'rank'}
                        className="rounded-[28px] border-0"
                    />
                </div>
            </div>
        </article>
    );
}
