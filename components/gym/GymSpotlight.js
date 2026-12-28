'use client';
import { useState } from 'react';
import Image from 'next/image';
import LocaleLink from '../LocaleLink';
import { useLanguage } from '../../context/LanguageContext';
import { GYM_SLUG, getGymPageCopy } from '../../data/stzGym';
import { GYM_TEST_ANCHOR, getGymBetaCopy } from '../../data/stzGymBeta';
import { motion, AnimatePresence } from 'motion/react';
import { Tabs, TabsTrigger, TabsList, TabsContent } from '../ui/tabs';
import GymShot from './GymShot';

const screens = ['rank', 'boss', 'skills'];
export default function GymSpotlight() {
    const { lang, t } = useLanguage();
    const beta = getGymBetaCopy(lang);
    const text = getGymPageCopy(lang);
    const [id, setId] = useState(screens[0]);
    const url = '/projects/' + GYM_SLUG;
    return (
        <Tabs
            value={id}
            onValueChange={setId}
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
                <p aria-live="polite" className="mt-5 grid max-w-[35ch] text-base leading-relaxed text-slate-300">
                    {screens.map((key) => (
                        <motion.span
                            key={key}
                            aria-hidden={id !== key}
                            className="col-start-1 row-start-1"
                            initial={false}
                            animate={id === key ? { opacity: 1, y: 0 } : { opacity: 0, y: 5 }}
                            transition={{ duration: id === key ? 0.22 : 0 }}
                        >
                            {key === 'rank' ? beta.lead : beta.showcase[key].text}
                        </motion.span>
                    ))}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                    <LocaleLink
                        href={url + '#' + GYM_TEST_ANCHOR}
                        className="rounded-full bg-cyan-300 px-5 py-3.5 transition motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 hover:shadow-[0_0_26px_#22d3ee44] text-sm font-bold text-slate-950 hover:bg-cyan-200"
                    >
                        {beta.join} ↗
                    </LocaleLink>
                    <LocaleLink href={url} className="py-3 text-sm font-bold hover:underline">
                        {beta.about} →
                    </LocaleLink>
                </div>
                <TabsList
                    variant="line"
                    className="mt-6 h-auto w-full flex-wrap justify-start gap-1 border-t border-white/10 px-0 pt-3"
                    aria-label={beta.showcaseTitle}
                >
                    {screens.map((key) => (
                        <TabsTrigger
                            key={key}
                            value={key}
                            className="isolate rounded-full px-2.5 text-slate-300 hover:text-white data-[state=active]:text-cyan-200"
                        >
                            {id === key && (
                                <motion.span
                                    layoutId="gym-indicator"
                                    transition={{ type: 'spring', stiffness: 420, damping: 35 }}
                                    className="absolute inset-0 -z-10 rounded-full border border-cyan-300/25 bg-cyan-300/10"
                                />
                            )}
                            {t('showcase.' + key)}
                        </TabsTrigger>
                    ))}
                </TabsList>
            </div>
            <div className="relative mx-auto w-full max-w-[260px] sm:rotate-3">
                <div className="absolute -inset-8 -z-10 rounded-full border border-cyan-200/10 shadow-[0_0_85px_#22d3ee24]" />
                <div className="rounded-[34px] border border-slate-400/60 bg-[#050913] p-1.5 shadow-2xl shadow-black/60">
                    <div className="relative aspect-[720/1154] overflow-hidden rounded-[28px]">
                        <AnimatePresence initial={false}>
                            <TabsContent key={id} value={id} forceMount asChild>
                                <motion.div
                                    className="absolute inset-0"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -14 }}
                                    transition={{ duration: 0.25, ease: 'easeOut' }}
                                >
                                    <GymShot
                                        locale={lang}
                                        name={id}
                                        alt={id === 'rank' ? beta.shotRank : beta.showcase[id].title}
                                        sizes="260px"
                                        priority={id === 'rank'}
                                        className="rounded-[28px] border-0"
                                    />
                                </motion.div>
                            </TabsContent>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </Tabs>
    );
}
