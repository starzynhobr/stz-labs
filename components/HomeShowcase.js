'use client';

import Image from 'next/image';
import LocaleLink from './LocaleLink';
import GymSpotlight from './gym/GymSpotlight';
import { useLanguage } from '../context/LanguageContext';
import { useRef, useState, useEffect } from 'react';

const wallpapers = [
    ['psylocke', 'Midnight Overdrive', 'Psylocke', '3864329723'],
    ['violet', 'Letters to the Wind', 'Violet Evergarden', '3863998486'],
    ['ghost-rider', 'Hell on 66', 'Ghost Rider', '3864012754'],
    ['emma-palacio', 'Diamond Palace', 'Emma Frost', '3862939028'],
    ['lelouch', 'The Last Move', 'Lelouch', '3863976013'],
    ['emma-frostbite', 'Frostbite Femme', 'Emma Frost', '3863957386'],
];
const projects = [
    ['gf-ui-editor/2026-12/studio.png', 'Grand Fantasia UI', 'theme', 'gf-ui-editor/catalog'],
    ['stz-downloader/v2/queue.png', 'STZ Downloader', 'downloads', 'stz-downloader'],
];
const workshop = (item) => 'https://steamcommunity.com/sharedfiles/filedetails/?id=' + item[3];
const primary =
    'inline-flex min-h-11 items-center justify-center gap-3 rounded-full bg-violet-500 px-5 text-sm font-semibold text-white transition hover:bg-violet-400';
const eyebrow = 'font-mono text-[11px] font-medium uppercase tracking-[.15em] text-violet-200';
const tile = 'overflow-hidden rounded-3xl border border-white/10 bg-[#14131c]';
const icon =
    'flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/45 text-xl backdrop-blur hover:bg-white/20';
const interest = 'mailto:contato@stzlabs.com?subject=Feedback%20RareReward';

function Spotlight({ index, select }) {
    const { t } = useLanguage();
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
            <video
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
                    {playing ? 'Ⅱ' : '▶'}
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
                            ←
                        </button>
                        <button
                            className={icon}
                            aria-label={t('showcase.next')}
                            onClick={() => select((index + 1) % wallpapers.length)}
                        >
                            →
                        </button>
                    </div>
                </div>
            </div>
        </article>
    );
}

function Experimental() {
    const { t } = useLanguage();
    const dialog = useRef(null);
    const demo = useRef(null);
    function open() {
        dialog.current.showModal();
        demo.current.currentTime = 0;
        demo.current.play().catch(() => {});
    }
    return (
        <article
            id="experimental"
            className={tile + ' scroll-mt-28 text-white flex flex-col bg-linear-to-br from-[#211731] to-[#101017]'}
        >
            <button
                className="group relative flex min-h-60 flex-1 cursor-pointer flex-col justify-between overflow-hidden p-5 text-left"
                onClick={open}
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
            </button>
            <dialog
                ref={dialog}
                aria-label="RareReward"
                onClose={() => demo.current.pause()}
                className="m-auto w-[94vw] max-w-5xl rounded-2xl bg-zinc-950 text-white backdrop:bg-black/85"
            >
                <div className="flex items-center justify-between p-4">
                    <strong>RareReward · Roblox Studio</strong>
                    <button className={icon} onClick={() => dialog.current.close()} aria-label={t('showcase.close')}>
                        ×
                    </button>
                </div>
                <video
                    ref={demo}
                    src="/videos/home/reward.mp4"
                    poster="/videos/home/prize.webp"
                    controls
                    muted
                    playsInline
                    preload="none"
                    className="max-h-[60dvh] w-full"
                />
                <div className="flex flex-wrap items-center justify-between gap-3 p-5">
                    <p className="text-sm text-zinc-300">{t('showcase.description')}</p>
                    <a href={interest} className={primary}>
                        {t('showcase.feedback')} ↗
                    </a>
                </div>
            </dialog>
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

function Gallery({ preview }) {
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
                    <article key={item[0]}>
                        <button
                            onClick={() => preview(i)}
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
                                ▶
                            </span>
                        </button>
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
                                {copied === item[0] ? '✓ ' + t('showcase.copied') : t('showcase.copy')}
                            </button>
                        </div>
                    </article>
                ))}
            </div>
        </section>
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
                {projects.map(([src, name, copy, path]) => (
                    <LocaleLink
                        key={name}
                        href={'/projects/' + path}
                        className="group overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-primary)] transition hover:border-violet-400/60"
                    >
                        <div className="relative aspect-video overflow-hidden">
                            <Image
                                src={'/images/projects/' + src}
                                alt=""
                                fill
                                sizes="(min-width:768px) 600px, 100vw"
                                className="object-contain transition motion-safe:group-hover:scale-105"
                            />
                        </div>
                        <div className="p-5">
                            <h3 className="text-xl font-bold tracking-tight">{name} ↗</h3>
                            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                                {t('showcase.' + copy)}
                            </p>
                        </div>
                    </LocaleLink>
                ))}
            </div>
        </section>
    );
}

export default function HomeShowcase() {
    const [index, select] = useState(0);
    const top = useRef(null);
    return (
        <>
            <div className="grid gap-5 lg:grid-cols-[1.95fr_1fr]">
                <GymSpotlight />
                <div ref={top} className="grid scroll-mt-28 gap-5 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2">
                    <Spotlight index={index} select={select} />
                    <Experimental />
                </div>
            </div>
            <Gallery
                preview={(i) => {
                    select(i);
                    top.current.scrollIntoView();
                    top.current.querySelector('button').focus({ preventScroll: true });
                }}
            />
            <Projects />
        </>
    );
}
