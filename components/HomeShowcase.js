'use client';

import Image from 'next/image';
import LocaleLink from './LocaleLink';
import GymSpotlight from './gym/GymSpotlight';
import { useLanguage } from '../context/LanguageContext';
import { useRef, useState, useEffect, useLayoutEffect } from 'react';
import { motion, MotionConfig, animate, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, Pause, Play, X, Check, Copy, Maximize2 } from 'lucide-react';
import { Dialog, DialogTrigger, DialogContent, DialogClose, DialogDescription, DialogTitle } from './ui/dialog';

const wallpapers = [
    ['psylocke', 'Midnight Overdrive', 'Psylocke', '3864329723'],
    ['violet', 'Letters to the Wind', 'Violet Evergarden', '3863998486'],
    ['ghost-rider', 'Hell on 66', 'Ghost Rider', '3864012754'],
    ['emma-palacio', 'Diamond Palace', 'Emma Frost', '3862939028'],
    ['lelouch', 'The Last Move', 'Lelouch', '3863976013'],
    ['emma-frostbite', 'Frostbite Femme', 'Emma Frost', '3863957386'],
];
const workshop = (item) => 'https://steamcommunity.com/sharedfiles/filedetails/?id=' + item[3];
const primary =
    'inline-flex min-h-11 items-center justify-center gap-3 rounded-full bg-violet-500 px-5 text-sm font-semibold text-white transition hover:bg-violet-400';
const eyebrow = 'font-mono text-[11px] font-medium uppercase tracking-[.15em] text-violet-200';
const tile = 'overflow-hidden rounded-3xl border border-white/10 bg-[#14131c]';
const icon =
    'flex size-11 cursor-pointer items-center justify-center rounded-full transition motion-safe:hover:scale-105 motion-safe:active:scale-95 border border-white/20 bg-black/45 text-xl backdrop-blur hover:bg-white/20';
const interest = 'mailto:contato@stzlabs.com?subject=Feedback%20RareReward';

function Spotlight() {
    const { t } = useLanguage();
    const [index, select] = useState(0);
    const video = useRef(null);
    const pausedByUser = useRef(false);
    const [playing, setPlaying] = useState(false);
    const [id, title, character] = wallpapers[index];
    useEffect(() => {
        const el = video.current;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) el.pause();
            else if (!pausedByUser.current && !reduced.matches) el.play().catch(() => {});
        });
        observer.observe(el);
        return () => observer.disconnect();
    }, [index]);
    return (
        <article className={tile + ' relative isolate flex text-white min-h-64 flex-col justify-between p-5'}>
            <motion.video
                initial={{ opacity: 0.45 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.35 }}
                key={id}
                ref={video}
                className="absolute inset-0 -z-20 size-full object-cover"
                muted
                loop
                playsInline
                preload="none"
                poster={'/videos/home/' + id + '.webp'}
                src={'/videos/home/' + id + '.mp4'}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                aria-label={title}
            />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#090810] via-[#090810]/25 to-transparent" />
            <div className="flex items-start justify-between">
                <span className="flex items-center gap-2 rounded-full border border-white/15 bg-black/55 px-3 py-2 font-mono text-[11px] tracking-widest backdrop-blur">
                    <span className="size-2 rounded-full bg-fuchsia-400" />{' '}
                    <span className="hidden sm:inline">WALLPAPER ENGINE</span>
                    <span className="sm:hidden">LIVE</span>
                </span>
                <button
                    className={icon}
                    aria-label={t(playing ? 'showcase.pause' : 'showcase.play') + ' · ' + title}
                    onClick={() => {
                        pausedByUser.current = playing;
                        if (playing) video.current.pause();
                        else video.current.play().catch(() => {});
                    }}
                >
                    {playing ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}
                </button>
            </div>
            <div aria-live="polite">
                <p className={eyebrow}>{character} · 4K 60 FPS</p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight">{title}</h2>
                <div className="mt-2 flex items-center justify-between gap-1">
                    <a
                        className="py-3 text-sm font-bold hover:underline"
                        href={workshop(wallpapers[index])}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        {t('showcase.steam')} ↗
                    </a>
                    <div className="flex items-center gap-2">
                        <button
                            className={icon}
                            aria-label={t('showcase.previous')}
                            onClick={() => select((index + wallpapers.length - 1) % wallpapers.length)}
                        >
                            <ArrowLeft size={18} />
                        </button>
                        <button
                            className={icon}
                            aria-label={t('showcase.next')}
                            onClick={() => select((index + 1) % wallpapers.length)}
                        >
                            <ArrowRight size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </article>
    );
}

// O diálogo fica centralizado na janela. Só a camada interna se move a partir do card.
function MediaPanel({ origin, title, subtitle, src, poster, loop, href, action, label, project }) {
    const { t } = useLanguage();
    const panel = useRef(null);
    const reduced = useReducedMotion();
    useLayoutEffect(() => {
        if (reduced || !origin.current) return;
        const from = origin.current.getBoundingClientRect();
        const to = panel.current.getBoundingClientRect();
        const animation = animate(
            panel.current,
            {
                x: [from.left + from.width / 2 - to.left - to.width / 2, 0],
                y: [from.top + from.height / 2 - to.top - to.height / 2, 0],
                scale: [Math.min(from.width / to.width, from.height / to.height), 1],
                opacity: [0.45, 1],
            },
            { duration: 0.34, ease: [0.22, 1, 0.36, 1] },
        );
        return () => animation.stop();
    }, [origin, reduced]);
    return (
        <div
            ref={panel}
            className="max-h-[92dvh] overflow-y-auto overscroll-contain rounded-2xl border border-white/15 bg-zinc-950 text-white shadow-2xl"
        >
            <div className="flex items-center justify-between gap-3 p-4 sm:px-6">
                <div>
                    <DialogTitle className="text-xl font-bold sm:text-2xl">{title}</DialogTitle>
                    <DialogDescription className="mt-1 text-zinc-300">{subtitle}</DialogDescription>
                </div>
                <DialogClose aria-label={t('showcase.close')} className={icon + ' shrink-0'}>
                    <X size={19} />
                </DialogClose>
            </div>
            <video
                className={
                    project
                        ? 'aspect-video max-h-[65dvh] w-full bg-black object-contain'
                        : 'aspect-[64/27] max-h-[60dvh] w-full bg-black object-contain'
                }
                src={src}
                poster={poster}
                controls
                autoPlay
                muted
                playsInline
                loop={loop}
                aria-label={title}
            />
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-6">
                <span className={eyebrow}>{label}</span>
                {project ? (
                    <LocaleLink className={primary} href={href}>
                        {action} →
                    </LocaleLink>
                ) : (
                    <a className={primary} href={href} target={loop ? '_blank' : undefined} rel="noopener noreferrer">
                        {action} ↗
                    </a>
                )}
            </div>
        </div>
    );
}

function MediaDialog({ children, ...props }) {
    const origin = useRef(null);
    return (
        <Dialog>
            <DialogTrigger asChild ref={origin}>
                {children}
            </DialogTrigger>
            <DialogContent className="max-w-6xl">
                <MediaPanel origin={origin} {...props} />
            </DialogContent>
        </Dialog>
    );
}

function Experimental() {
    const { t } = useLanguage();
    return (
        <article
            id="experimental"
            className={tile + ' scroll-mt-28 text-white flex flex-col bg-linear-to-br from-[#211731] to-[#101017]'}
        >
            <MediaDialog
                label="Roblox Studio"
                title="RareReward"
                subtitle={t('showcase.description')}
                src="/videos/home/reward.mp4"
                poster="/videos/home/prize.webp"
                loop={false}
                href={interest}
                action={t('showcase.feedback')}
            >
                <motion.button
                    whileTap={{ scale: 0.98 }}
                    className="group relative flex min-h-60 flex-1 cursor-pointer flex-col justify-between overflow-hidden p-5 text-left"

                    aria-label={t('showcase.play') + ' RareReward'}
                >
                    <Image
                        src="/videos/home/prize.webp"
                        fill
                        sizes="(min-width:1024px) 410px, 100vw"
                        alt=""
                        className="object-cover object-center transition duration-500 motion-safe:group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-linear-to-t from-[#100a20] via-[#100a20]/30 to-transparent" />
                    <span className="relative self-start rounded-full border border-white/15 bg-black/60 px-3 py-2 font-mono text-[11px] tracking-widest">
                        ✳ {t('showcase.lab')}
                    </span>
                    <span className="relative flex w-full items-end justify-between gap-2">
                        <span>
                            <span className={eyebrow}>Roblox Studio</span>
                            <strong className="block text-2xl tracking-tight">RareReward</strong>
                        </span>
                        <span className="rounded-full bg-white/15 px-3 py-2 font-mono text-xs">▶ 0:13</span>
                    </span>
                </motion.button>
            </MediaDialog>
        </article>
    );
}

function Heading({ title, children }) {
    return (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
            {children}
        </div>
    );
}

function Reveal({ children, order }) {
    const reduced = useReducedMotion();
    return (
        <motion.article
            className="grid"
            initial={false}
            whileInView={reduced ? undefined : { y: [14, 0], opacity: [0.55, 1] }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.4, delay: order * 0.055, ease: 'easeOut' }}
        >
            {children}
        </motion.article>
    );
}

function Gallery() {
    const { t } = useLanguage();

    const [copied, setCopied] = useState('');
    async function share(item) {
        try {
            await navigator.clipboard.writeText(workshop(item));
            setCopied(item[0]);
        } catch {
            window.prompt(t('showcase.copy'), workshop(item));
        }
    }
    return (
        <section id="wallpapers" className="scroll-mt-28 text-[var(--text-heading)]">
            <Heading title={t('showcase.gallery')}>
                <span className="font-mono text-xs text-[var(--accent)]">Wallpaper Engine / {wallpapers.length}</span>
            </Heading>
            <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                {wallpapers.map((item, i) => (
                    <Reveal key={item[0]} order={i % 3}>
                        <MediaDialog
                            label="Wallpaper Engine"
                            title={item[1]}
                            subtitle={item[2]}
                            poster={'/videos/home/' + item[0] + '.webp'}
                            src={'/videos/home/' + item[0] + '.mp4'}
                            loop
                            href={workshop(item)}
                            action={t('showcase.steam')}
                        >
                            <motion.button
                                whileTap={{ scale: 0.98 }}
                                aria-label={t('showcase.preview') + ' · ' + item[1]}
                                className="group relative block aspect-video w-full cursor-pointer overflow-hidden rounded-2xl border border-white/10"
                            >
                                <Image
                                    src={'/videos/home/' + item[0] + '.webp'}
                                    alt={item[2]}
                                    fill
                                    sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw"
                                    className="object-cover transition duration-500 motion-safe:group-hover:scale-105"
                                />
                                <span className="absolute bottom-3 left-3 text-white grid size-9 place-items-center rounded-full border border-white/20 bg-black/55 text-xs backdrop-blur">
                                    <Play size={15} fill="currentColor" />
                                </span>
                            </motion.button>
                        </MediaDialog>
                        <div className="mt-3 flex items-center justify-between gap-2">
                            <div>
                                <a
                                    className="text-lg font-semibold tracking-tight hover:text-[var(--accent)]"
                                    href={workshop(item)}
                                >
                                    {item[1]} ↗
                                </a>
                                <p className="text-sm text-[var(--text-secondary)]">{item[2]}</p>
                            </div>
                            <button
                                onClick={() => share(item)}
                                className="flex min-h-11 cursor-pointer items-center gap-2 px-1 text-xs text-[var(--text-secondary)] hover:text-[var(--accent)]"
                                aria-live="polite"
                            >
                                {copied === item[0] ? (
                                    <>
                                        <Check size={15} />
                                        {t('showcase.copied')}
                                    </>
                                ) : (
                                    <>
                                        <Copy size={14} />
                                        {t('showcase.copy')}
                                    </>
                                )}
                            </button>
                        </div>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}

const projectCard =
    'group block overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-primary)] transition hover:border-violet-400/60';

function ProjectCaption({ title, description }) {
    return (
        <div className="p-5">
            <h3 className="text-xl font-bold tracking-tight">{title} ↗</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{description}</p>
        </div>
    );
}

function DownloaderPreview() {
    const { t } = useLanguage();
    const video = useRef(null);
    const reduced = useReducedMotion();
    const path = '/projects/stz-downloader';
    const src = '/videos/home/downloader.mp4';
    const poster = '/videos/home/downloader.webp';
    const title = 'STZ Downloader';

    function preview() {
        if (!reduced) video.current.play().catch(() => {});
    }
    function pause() {
        video.current.pause();
    }
    return (
        <div className={projectCard}>
            <MediaDialog
                title={title}
                subtitle={t('showcase.downloads')}
                label={t('showcase.accelerated')}
                src={src}
                poster={poster}
                loop
                project
                href={path}
                action={t('cards.btn_details')}
            >
                <motion.button
                    className="relative block aspect-video w-full cursor-zoom-in overflow-hidden bg-black text-white"
                    aria-label={t('showcase.preview') + ' · ' + title}
                    onHoverStart={preview}
                    onHoverEnd={pause}
                    onFocus={preview}
                    onBlur={pause}
                    whileTap={{ scale: 0.99 }}
                >
                    <video
                        ref={video}
                        src={src}
                        poster={poster}
                        className="size-full object-contain"
                        preload="none"
                        muted
                        playsInline
                        loop
                        aria-hidden="true"
                    />
                    <span className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full border border-white/20 bg-black/75 px-3 py-2 font-mono text-xs backdrop-blur">
                        <Maximize2 size={14} /> 0:16
                    </span>
                </motion.button>
            </MediaDialog>
            <LocaleLink href={path} className="block hover:text-[var(--accent)]">
                <ProjectCaption title={title} description={t('showcase.downloads')} />
            </LocaleLink>
        </div>
    );
}

function Projects() {
    const { t } = useLanguage();
    return (
        <section className="text-[var(--text-heading)]">
            <Heading title={t('showcase.apps')}>
                <LocaleLink href="#projects" className="text-sm text-[var(--accent)]">
                    {t('showcase.all')} ↓
                </LocaleLink>
            </Heading>
            <div className="grid gap-5 md:grid-cols-2">
                <Reveal order={0}>
                    <LocaleLink href="/projects/gf-ui-editor/catalog" className={projectCard}>
                        <div className="relative aspect-video overflow-hidden">
                            <Image
                                src="/images/projects/gf-ui-editor/2026-12/studio.png"
                                alt=""
                                fill
                                sizes="(min-width:768px) 600px, 100vw"
                                className="object-contain transition motion-safe:group-hover:scale-105"
                            />
                        </div>
                        <ProjectCaption title="Grand Fantasia UI" description={t('showcase.theme')} />
                    </LocaleLink>
                </Reveal>
                <Reveal order={1}>
                    <DownloaderPreview />
                </Reveal>
            </div>
        </section>
    );
}

export default function HomeShowcase() {
    return (
        <MotionConfig reducedMotion="user">
            <div className="grid gap-5 lg:grid-cols-[1.95fr_1fr]">
                <GymSpotlight />
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2">
                    <Spotlight />
                    <Experimental />
                </div>
            </div>
            <Gallery />
            <Projects />
        </MotionConfig>
    );
}
