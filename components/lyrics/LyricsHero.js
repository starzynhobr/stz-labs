"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { Download, CodeXml } from "lucide-react";
import { locales } from "./copy";
import "./fonts.css";

const Desktop = dynamic(() => import("./Desktop"), {
    ssr: false,
    loading: () => <div className="aspect-video animate-pulse bg-zinc-900" />,
});

export default function LyricsHero({ locale, downloadHref, github }) {
    const t = locales[locale] || locales.en;
    return (
        <section className="relative mx-auto mb-24 max-w-[1280px] px-4 md:px-9">
            <div className="mb-6 flex items-center justify-between gap-4 text-sm font-semibold">
                <div className="flex items-center gap-3 font-['Unbounded'] text-[var(--text-heading)]">
                    <svg width="25" height="22" viewBox="0 0 25 22" aria-hidden="true" fill="#ff8545">
                        <path d="M0 1h19v5H0zM6 9h19v5H6zM0 17h13v5H0z"/>
                    </svg>
                    STZLyrics
                </div>
                <div className="flex items-center gap-5">
                    <a href={github} aria-label={t.source} className="text-[var(--text-secondary)] hover:text-orange-500"><CodeXml size={20}/></a>
                    {downloadHref && <Link href={downloadHref} aria-label={t.download} className="flex items-center gap-2 rounded-full bg-[#ff8545] px-4 py-2.5 text-black hover:bg-orange-300">
                        <Download size={17}/><span className="hidden sm:inline">{t.download}</span><span className="sm:hidden">Windows</span>
                    </Link>}
                </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d0c10] px-[4%] pt-8 pb-[4%] text-[#fff9ed] md:pt-12">
                <div className="mb-5 font-['Barlow_Condensed'] text-sm tracking-[.19em] text-[#ff8545] uppercase">01　/　{t.eyebrow}</div>
                <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-10">
                    <h1 className="font-['Anton'] text-[clamp(44px,6.4vw,84px)] leading-[1.04] tracking-tight uppercase">
                        <span className="sr-only">STZLyrics — </span>{t.head}<br/><span className="text-[#ff8545]">{t.punch}</span>
                    </h1>
                    <p className="max-w-[35ch] leading-relaxed text-stone-200 md:pb-1 md:text-lg">{t.body}</p>
                </div>
                <Desktop locale={locale}/>
            </div>
        </section>
    );
}
