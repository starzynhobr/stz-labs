"use client";

import Link from 'next/link';
import localFont from 'next/font/local';
import { useCallback, useState } from 'react';
import { ArrowDown, ArrowUpRight, Download, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { downloadPath } from '../lib/downloadPath';
import PluginBoard from './suite/PluginBoard';
import { HomePreview } from './suite/Screens';
import Explorer from './suite/Explorer';
import { copy } from './suite/copy';

const RELEASES_URL = 'https://github.com/starzynhobr/stz-suite-releases/releases';
const ISSUES_URL = 'https://github.com/starzynhobr/stz-suite-releases/issues/new/choose';
const DISCUSSIONS_URL = 'https://github.com/starzynhobr/stz-suite-releases/discussions';
const BASE_VERIFICATION_VERSION = '0.5.0';
const BASE_CHECKSUM_URL = 'https://github.com/starzynhobr/stz-suite-releases/releases/download/stz-suite-base-v0.5.0/STZ-Suite-Base-0.5.0-Setup.sha256.txt';
const BASE_VIRUSTOTAL_URL = 'https://www.virustotal.com/gui/file/c8e825d51ecba57c6ed1b45d45885ade22de1c7ce066458cc2d5b815f2d6f522/detection';
const lexend = localFont({
    src: [
        { path: './suite/Lexend-Regular.ttf', weight: '400' },
        { path: './suite/Lexend-SemiBold.ttf', weight: '600' },
    ],
    display: 'swap',
});

const wrap = 'mx-auto max-w-[1240px] px-5 md:px-10';
const cta = 'inline-flex items-center justify-center gap-2 rounded-full bg-[var(--suite-action)] px-4 py-3 text-[13px] sm:px-6 sm:py-4 sm:text-sm font-semibold text-[var(--text-on-accent)] shadow-[0_8px_24px_-8px_var(--accent-glow)] transition-shadow hover:shadow-[0_6px_24px_var(--accent-glow)] hover:ring-2 hover:ring-[var(--border-hover)]';
const heading = 'text-[clamp(2rem,5vw,4.25rem)] leading-[1.07] font-semibold tracking-[-.065em] text-balance';

function Setup({ text, downloadHref, version }) {
    return <>
        <section className="bg-[var(--surface-1)]">
            <div className={wrap + ' py-16 md:py-24'}>
                <h2 className={heading + ' max-w-[830px]'}>{text.flowTitle}</h2>
                <div className="mt-12 grid gap-7 md:grid-cols-3">
                    {text.flow.map(([number,title,description]) => <article key={number} className="border-t border-[var(--border-strong)] pt-5">
                        <span className="font-mono text-sm font-semibold text-[var(--suite-highlight)]">{number} /</span>
                        <h3 className="mt-4 mb-2 text-xl font-semibold tracking-tight">{title}</h3>
                        <p className="leading-relaxed text-[var(--text-secondary)]">{description}</p>
                    </article>)}
                </div>
                <div className="mt-12 grid items-center gap-8 rounded-[var(--radius-card)] bg-[var(--suite-panel)] p-6 md:grid-cols-2 md:p-10">
                    <div>
                        <ShieldCheck size={32} className="mb-4 text-[var(--suite-highlight)]" />
                        <p className="text-lg leading-relaxed tracking-tight">{text.architectureDescription}</p>
                    </div>
                    <ul className="divide-y divide-[var(--border-strong)]">
                        {text.architecture.map(item => <li className="flex items-center gap-3 py-3 text-sm font-semibold" key={item}>
                            <span className="size-2 shrink-0 rounded-xs bg-[var(--accent)]"/>{item}
                        </li>)}
                    </ul>
                </div>
                <details className="mt-6 text-sm text-[var(--text-secondary)]">
                    <summary className="cursor-pointer font-semibold">{text.cloudSyncTitle} · {text.planned}</summary>
                    <p className="mt-2 max-w-3xl">{text.cloudSyncDescription}</p>
                </details>
            </div>
        </section>
        <section className="bg-linear-to-r from-[var(--suite-panel)] to-[var(--suite-selected)]">
            <div className={wrap + ' py-14 md:py-20'}>
                <div className="flex flex-wrap items-center justify-between gap-8">
                    <h2 className={heading + ' max-w-2xl'}>{text.finalTitle}</h2>
                    <div>
                        <Link className={cta} href={downloadHref}><Download size={18}/>{text.download}</Link>
                        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
                            <a className="inline-flex w-full items-center gap-1 hover:underline" href={RELEASES_URL} target="_blank" rel="noreferrer">{text.releases}<ArrowUpRight size={15}/></a>
                            {version === BASE_VERIFICATION_VERSION && <>
                                <span>{text.verification}</span>
                                <a className="underline underline-offset-4" href={BASE_CHECKSUM_URL} target="_blank" rel="noreferrer">SHA-256</a>
                                <a className="underline underline-offset-4" href={BASE_VIRUSTOTAL_URL} target="_blank" rel="noreferrer">VirusTotal</a>
                            </>}
                        </div>
                    </div>
                </div>
                <div className="mt-12 flex flex-wrap gap-x-6 gap-y-3 border-t border-[var(--border-strong)] pt-7 text-sm">
                    <p>{text.feedbackPrompt}</p>
                    <a className="font-semibold hover:underline" href={ISSUES_URL} target="_blank" rel="noreferrer">{text.reportBug} ↗</a>
                    <a className="font-semibold hover:underline" href={DISCUSSIONS_URL} target="_blank" rel="noreferrer">{text.askQuestion} ↗</a>
                </div>
            </div>
        </section>
    </>;
}

export default function SuiteProjectPage({ initialRelease, initialPluginVersions }) {
    const { lang } = useLanguage();
    const locale = copy[lang] ? lang : 'en';
    const text = copy[locale];
    const version = initialRelease?.version;
    const downloadHref = downloadPath(lang, 'stz-suite');
    const [activeId, setActiveId] = useState('ordelya');
    const select = useCallback((id, scroll, sync = true) => {
        setActiveId(id);
        if (sync) {
            const url = new URL(window.location.href);
            url.searchParams.set('plugin', id);
            url.hash = '';
            window.history.replaceState(null, '', url);
        }
        if (scroll) {
            requestAnimationFrame(() => {
                const target = document.getElementById('suite-detail');
                target?.focus({ preventScroll: true });
                target?.scrollIntoView({ block: 'center', behavior: !sync || window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
            });
        }
    }, []);
    return <div className={lexend.className + ' suite-palette overflow-clip bg-[var(--bg)] text-[var(--text-primary)] motion-safe:transition-colors motion-safe:duration-[var(--theme-dur-base)] [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-2'}>
        <section className="suite-hero pt-28 pb-14 md:pb-24">
            <div className={wrap}>
                <div className="grid items-center gap-1 pt-5 pb-7 md:grid-cols-[48%_52%] md:gap-0 md:py-12">
                    <div className="relative z-10">
                        <p className="flex items-center gap-3 font-mono text-xs font-semibold tracking-[.13em] text-[var(--suite-highlight)] uppercase">
                            <svg viewBox="0 0 22 22" className="size-4" fill="currentColor" aria-hidden="true"><path d="M0 0h10v10H0zM12 0h10v10H12zM0 12h10v10H0zM12 12h10v10H12z"/></svg>
                            Windows {version && <span className="border-l border-[var(--border-strong)] pl-3 tracking-wide">v{version}</span>}
                        </p>
                        <h1 className="mt-4 mb-3 -ml-[.05em] text-[clamp(3.5rem,16vw,6rem)] leading-[1.08] font-semibold tracking-[-.08em] md:text-[min(9vw,7.4rem)]">STZ <span className="text-[var(--accent)]">Suite</span></h1>
                        <p className="text-[clamp(1.35rem,2.55vw,2.1rem)] leading-[1.22] tracking-[-.055em]">{text.headline}</p>
                        <p className="mt-4 max-w-[27rem] text-sm leading-relaxed text-pretty text-[var(--text-secondary)] lg:text-base">{text.description}</p>
                        <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 sm:gap-x-5 lg:mt-10">
                            <Link href={downloadHref} className={cta}><Download size={18}/>{text.download}</Link>
                            <a className="inline-flex items-center gap-1 py-2 text-[13px] font-semibold tracking-tight sm:gap-2 sm:text-sm hover:text-[var(--suite-highlight)]" href="#suite-explorer">{text.explore}<ArrowDown size={17}/></a>
                        </div>
                    </div>
                    <div className="mx-auto mt-4 w-[97%] max-w-[400px] md:mt-0 md:-mr-[3%] md:w-[106%] md:max-w-none">
                        <PluginBoard onSelect={id => select(id,true)}/>
                    </div>
                </div>
                <HomePreview locale={locale} text={text}/>
            </div>
        </section>
        <Explorer locale={locale} text={text} select={select} activeId={activeId} versions={initialPluginVersions}/>
        <Setup text={text} downloadHref={downloadHref} version={version}/>
    </div>;
}
