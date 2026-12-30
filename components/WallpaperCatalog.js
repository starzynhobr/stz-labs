'use client';

import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { Suspense, useState, useSyncExternalStore } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDownToLine, Check, Copy, ExternalLink, Heart, Monitor, Search, Smartphone } from 'lucide-react';
import { track } from '@vercel/analytics';
import { collection, assetName } from '@/data/wallpapers.mjs';
import { useLanguage } from '@/context/LanguageContext';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/tabs';
import SocialLinks from './SocialLinks';
import LocaleLink from './LocaleLink';

const devices = { desktop: Monitor, mobile: Smartphone };
const small = () => window.matchMedia('(max-width: 767px)').matches;
function subscribe(fn) {
    const query = window.matchMedia('(max-width: 767px)');
    query.addEventListener('change', fn);
    return () => query.removeEventListener('change', fn);
}
const secondary =
    'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 text-sm font-medium text-white transition hover:bg-white/15';
const normalize = (value) =>
    value
        .trim()
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');

function Preview({ item, device }) {
    const reduced = useReducedMotion();
    const portrait = device === 'mobile';
    const base = '/videos/' + (portrait ? 'mobile' : 'home') + '/' + item.slug;
    return (
        <motion.div
            initial={reduced ? false : { opacity: 0.6, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative isolate grid size-full place-items-center overflow-hidden bg-black"
        >
            <Image
                alt=""
                src={base + '.webp'}
                fill
                sizes="(max-width: 767px) 100vw, 65vw"
                className="-z-10 scale-110 object-cover opacity-40 blur-2xl"
            />
            <video
                aria-label={item.title}
                src={base + '.mp4'}
                poster={base + '.webp'}
                controls
                playsInline
                loop
                muted
                autoPlay={!reduced}
                preload="none"
                className={
                    portrait
                        ? 'my-3 aspect-[9/16] h-[min(40dvh,360px)] sm:h-[min(52dvh,425px)] rounded-[26px] border-4 border-black shadow-2xl ring-1 ring-white/30'
                        : 'aspect-[64/27] w-full object-contain'
                }
            />
        </motion.div>
    );
}

function SelectedFeature(props) {
    const format = useSearchParams().get('format');
    return <Feature key={format} {...props} format={format} />;
}

function Feature({ item, links, copy, format }) {
    const { lang, t } = useLanguage();
    const narrow = useSyncExternalStore(subscribe, small, () => null);
    const [choice, choose] = useState(format === 'desktop' || (format === 'mobile' && item.mobile) ? format : null);
    const [copied, setCopied] = useState(false);
    const device = choice || (narrow && item.mobile ? 'mobile' : 'desktop');
    const portrait = device === 'mobile';
    const size = new Intl.NumberFormat(lang, { maximumFractionDigits: 1 }).format(item[device] / 1000000);
    async function share() {
        const url = location.origin + '/' + lang + '/wallpapers/' + item.slug + '?format=' + device;
        try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
        } catch {
            window.prompt(t('showcase.copy'), url);
        }
    }
    return (
        <Tabs
            value={device}
            onValueChange={(value) => {
                choose(value);
                setCopied(false);
            }}
            className="grid gap-0 overflow-hidden rounded-3xl border border-white/10 bg-[#10101b] text-white shadow-xl lg:grid-cols-[1.75fr_1fr]"
        >
            <div className="grid min-w-0 bg-black lg:min-h-[460px]">
                {Object.keys(devices).map((key) => (
                    <TabsContent key={key} value={key} className="grid place-items-center">
                        {narrow === null ? (
                            <div className="aspect-video w-full" />
                        ) : (
                            <Preview item={item} device={key} />
                        )}
                    </TabsContent>
                ))}
            </div>
            <div className="flex min-w-0 flex-col justify-center gap-3 sm:gap-5 bg-linear-to-br from-violet-500/10 to-transparent p-5 sm:p-8">
                <div>
                    <p className="mb-2 font-mono text-xs tracking-wider text-violet-300 uppercase">
                        {item.character}
                        {item.series !== item.character ? ' · ' + item.series : ''}
                    </p>
                    <h2 className="text-3xl font-bold tracking-tight text-balance xl:text-4xl">{item.title}</h2>
                </div>
                <TabsList
                    aria-label={copy.format}
                    className="grid w-full grid-cols-2 rounded-full border border-white/10 bg-black/35"
                >
                    {Object.entries(devices).map(([key, Icon]) => (
                        <TabsTrigger
                            key={key}
                            value={key}
                            disabled={!item[key]}
                            className="gap-2 rounded-full px-1 text-zinc-300 hover:text-white data-[state=active]:bg-white/15 data-[state=active]:text-white"
                        >
                            <Icon size={16} />
                            {copy[key]}
                        </TabsTrigger>
                    ))}
                </TabsList>
                <div className="space-y-2">
                    <p className="font-mono text-xs text-zinc-300">
                        {portrait ? '1080 × 1920' : '3840 × 1620'} · 60 FPS ·{' '}
                        {portrait && item.slug === 'emma-frostbite' ? 20 : 30} s
                    </p>
                    <p className="text-sm text-zinc-300">{portrait ? copy.phone : copy.pc}</p>
                </div>
                {links[device] ? (
                    <a
                        href={links[device]}
                        download={assetName(item, device)}
                        onClick={() => track('Wallpaper download', { slug: item.slug, device })}
                        className="flex min-h-12 flex-wrap items-center justify-center gap-2 rounded-full bg-violet-600 px-3 py-3 text-sm font-bold text-white transition hover:bg-violet-500 motion-safe:active:scale-95"
                    >
                        <ArrowDownToLine size={18} />
                        {copy.download} · {size} MB
                    </a>
                ) : (
                    <p className="text-sm text-zinc-300">{copy.offline}</p>
                )}
                <div className="flex flex-wrap gap-2">
                    {!portrait && (
                        <a href={item.workshop} className={secondary} target="_blank" rel="noopener noreferrer">
                            Steam Workshop <ExternalLink size={15} />
                        </a>
                    )}
                    <button onClick={share} className={secondary + ' cursor-pointer'} aria-live="polite">
                        {copied ? <Check size={16} /> : <Copy size={16} />}
                        {t(copied ? 'showcase.copied' : 'showcase.copy')}
                    </button>
                </div>
                {portrait && (
                    <details className="text-sm text-zinc-300">
                        <summary className="cursor-pointer text-violet-200">{copy.how}</summary>
                        <p className="my-3">{copy.steps}</p>
                        <a
                            className="underline"
                            href="https://play.google.com/store/apps/details?id=io.wallpaperengine.weclient"
                        >
                            Wallpaper Engine · Google Play ↗
                        </a>
                    </details>
                )}
                <div className="space-y-3 border-t border-white/10 pt-4">
                    <p className="text-sm text-zinc-200">{t('social.next')}</p>
                    <SocialLinks placement="wallpaper" slug={item.slug} />
                </div>
            </div>
        </Tabs>
    );
}

function Grid({ copy, selected }) {
    const [query, setQuery] = useState('');
    const [filter, setFilter] = useState('all');
    const visible = collection.filter(
        (item) =>
            (filter === 'all' || item[filter]) &&
            normalize([item.character, item.title, item.series].join(' ')).includes(normalize(query)),
    );
    return (
        <section className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <label className="flex min-h-12 w-full items-center gap-3 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-primary)] px-4 focus-within:ring-2 focus-within:ring-[var(--accent)] sm:max-w-md">
                    <Search size={18} />
                    <input
                        type="search"
                        aria-label={copy.search}
                        placeholder={copy.search}
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="min-w-0 flex-1 bg-transparent text-base outline-none"
                    />
                </label>
                <div className="flex flex-wrap gap-1" role="group" aria-label={copy.format}>
                    {['all', 'desktop', 'mobile'].map((key) => (
                        <button
                            key={key}
                            onClick={() => setFilter(key)}
                            aria-pressed={filter === key}
                            className="min-h-11 cursor-pointer rounded-full px-4 text-sm font-medium transition hover:bg-[var(--surface-3)] aria-pressed:bg-[var(--accent)] aria-pressed:text-[var(--text-on-accent)]"
                        >
                            {copy[key]}
                        </button>
                    ))}
                </div>
            </div>
            {!visible.length && <p role="status">{copy.empty}</p>}
            <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                {visible.map((item) => (
                    <LocaleLink
                        key={item.slug}
                        href={'/wallpapers/' + item.slug + (filter === 'all' ? '' : '?format=' + filter)}
                        aria-current={selected === item.slug ? 'page' : undefined}
                        className="group min-w-0 rounded-2xl focus-visible:ring-2 focus-visible:ring-violet-400"
                    >
                        <div className="relative aspect-video overflow-hidden rounded-2xl border border-[var(--border-strong)] group-aria-[current=page]:ring-2 group-aria-[current=page]:ring-[var(--accent)]">
                            <Image
                                src={'/videos/home/' + item.slug + '.webp'}
                                alt=""
                                fill
                                sizes="(min-width:1024px) 400px,(min-width:640px) 50vw,100vw"
                                className="object-cover transition duration-500 motion-safe:group-hover:scale-105"
                            />
                            <span className="absolute right-3 bottom-3 flex items-center gap-2 rounded-full bg-black/75 px-3 py-2 text-white">
                                <Monitor size={16} aria-label={copy.desktop} />
                                {item.mobile && <Smartphone size={16} aria-label={copy.mobile} />}
                            </span>
                        </div>
                        <h3 className="mt-3 text-lg font-bold tracking-tight group-hover:text-[var(--accent)]">
                            {item.title}
                        </h3>
                        <p className="text-sm text-[var(--text-secondary)]">
                            {item.character} · {item.mobile ? copy.both : copy.desktop}
                        </p>
                    </LocaleLink>
                ))}
            </div>
        </section>
    );
}

export default function WallpaperCatalog({ item, links, copy }) {
    const { t } = useLanguage();
    return (
        <main className="mx-auto max-w-[1320px] space-y-5 sm:space-y-9 px-4 pt-24 sm:pt-28 pb-20 text-[var(--text-heading)] sm:px-8">
            <header className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tighter sm:text-5xl">{copy.title}</h1>
                    <p className="mt-2 hidden sm:block text-[var(--text-secondary)]">{copy.intro}</p>
                </div>
                <LocaleLink
                    href="/support"
                    className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-4 py-3 text-sm font-medium hover:text-[var(--accent)]"
                >
                    <Heart size={16} />
                    {t('nav.support')}
                </LocaleLink>
            </header>
            <Suspense fallback={<Feature item={item} copy={copy} links={links} />}>
                <SelectedFeature item={item} copy={copy} links={links} />
            </Suspense>
            <Grid copy={copy} selected={item.slug} />
        </main>
    );
}
