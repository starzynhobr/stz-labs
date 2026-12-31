"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { Check, Copy, Download, Pause, Volume2 } from "lucide-react";
import names from "./names.json";
import { PLAYING } from "./lib/plugins";
import { codeOf, THEME_NAMES, THEMES } from "./lib/themes";
import { pluginCopy } from "./pluginCopy";
import { pause, play, song, stageClock, useOnStage, useQuietExit, useStage, useTour } from "./stage";
import "./plugins.css";

// They measure text and draw on canvases, which only a browser can do.
const demo = name => dynamic(() => import("./Demos").then(all => all[name]), { ssr: false });
const VisualizerDemo = demo("VisualizerDemo");
const CardDemo = demo("CardDemo");
const ControlsDemo = demo("ControlsDemo");
const ThemeDemo = demo("ThemeDemo");

const wrap = "mx-auto w-full max-w-[1280px] px-5 md:px-9";
const LOOKS = ["bars", "city", "silk", "sparks", "ridges", "blocks", "orbit", "wave", "mirror"];
const LOOK_SECONDS = 7;
const THEME_SECONDS = 9;

/** Number and name of a scene; its colour comes from the scene. */
const Kicker = ({ number, children }) => <p className="font-['Barlow_Condensed'] text-base tracking-[.19em] uppercase">{number}　/　{children}</p>;

function VisualizerScene({ t, n, locale }) {
    const [ref, on] = useOnStage();
    const [technical, setTechnical] = useState(false);
    const [at, pick, touring] = useTour(LOOKS.length, LOOK_SECONDS, on && !technical);
    return (
        <section ref={ref} aria-labelledby="lx-visualizer" className="overflow-hidden bg-[#04070b] pt-20 text-white md:pt-28">
            <div className={`${wrap} grid items-end gap-6 md:grid-cols-[1.5fr_1fr] md:gap-12`}>
                <div>
                    <div className="text-[#67eaff]"><Kicker number="02">{n.plugins.visualizer}</Kicker></div>
                    <h2 id="lx-visualizer" className="mt-5 font-['Unbounded'] text-[clamp(34px,5.6vw,78px)] leading-[1.06] font-extrabold tracking-[-.03em] text-balance">{t.viz[0]}</h2>
                </div>
                <p className="max-w-[42ch] text-lg leading-relaxed text-[#c9d6dc]">{t.viz[1]}</p>
            </div>
            <div className="mt-8 h-[260px] md:h-[430px]">{on && <VisualizerDemo style={LOOKS[at]} technical={technical} locale={locale} accent="#67eaff" />}</div>
            <div className="border-t border-white/20">
                <div className="mx-auto grid max-w-[1680px] grid-cols-3 md:grid-cols-9">
                    {LOOKS.map((look, i) => {
                        const active = i === at && !technical;
                        return (
                            <button key={look} aria-pressed={active} onClick={() => { setTechnical(false); pick(i); }}
                                className="relative min-h-14 cursor-pointer border-r border-white/20 px-2 text-center font-semibold hover:bg-white/10 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white aria-pressed:bg-[#67eaff] aria-pressed:text-black">
                                {n.looks[look]}
                                {active && touring && on && <i aria-hidden className="lx-turn absolute inset-x-0 bottom-0 h-1 bg-black/60" style={{ animationDuration: `${LOOK_SECONDS}s` }} />}
                            </button>
                        );
                    })}
                </div>
            </div>
            <div className="border-t border-white/20">
                <button role="switch" aria-checked={technical} onClick={() => setTechnical(!technical)} className={`${wrap} flex min-h-20 cursor-pointer items-center gap-4 text-left focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white`}>
                    <span aria-hidden className={`flex h-8 w-15 shrink-0 border-3 border-[#67eaff] p-[3px] ${technical ? "justify-end bg-[#67eaff]" : ""}`}><i className={`size-5 ${technical ? "bg-black" : "bg-[#67eaff]"}`} /></span>
                    <span><b className="block">{t.technical[0]}</b><span className="text-[#c9d6dc]">{t.technical[1]}</span></span>
                </button>
            </div>
        </section>
    );
}

/** Where each card lies on the table, from the tablet up. */
const THINGS = [
    ["vinyl", "md:col-span-7 md:col-start-1", -2], ["cassette", "md:col-span-4 md:col-start-9", 5], ["ticket", "md:col-span-6 md:col-start-2", 2.5],
    ["poster", "md:col-span-5 md:col-start-8", -2.5], ["frame", "md:col-span-6 md:col-start-1", -1], ["strip", "md:col-span-4 md:col-start-8", 1.5],
];

function PlayingScene({ t, n }) {
    const [ref, on] = useOnStage();
    return (
        <section ref={ref} aria-labelledby="lx-playing" className="overflow-hidden bg-[#efe5d0] py-20 text-[#1b1512] md:py-28">
            <div className={wrap}>
                <div className="text-[#b3341a]"><Kicker number="03">{n.plugins.playing}</Kicker></div>
                <h2 id="lx-playing" className="mt-4 max-w-[13ch] font-['DM_Serif_Display'] text-[clamp(46px,8.4vw,122px)] leading-[.98] tracking-[-.02em] text-balance">{t.now[0]}</h2>
                <p className="mt-6 max-w-[48ch] text-lg leading-relaxed">{t.now[1]}</p>
                <div className="mt-14 grid grid-cols-1 items-center gap-x-6 gap-y-12 md:grid-cols-12 md:gap-y-16">
                    {THINGS.map(([style, place, turn]) => (
                        <figure key={style} className={`lx-thing min-w-0 ${place}`} style={{ "--turn": `${turn}deg` }}>
                            <div className="relative" style={{ aspectRatio: `${PLAYING[style].width} / ${PLAYING[style].height}` }}>{on && <CardDemo style={style} ink="#1b1512" accent="#e2492a" />}</div>
                            <figcaption className="mt-3 font-['Instrument_Serif'] text-2xl italic">{n.cards[style]}</figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}

function ControlsScene({ t, n }) {
    const [ref, on] = useOnStage();
    const [style, setStyle] = useState("pill");
    const [time, setTime] = useState("");
    useEffect(() => {
        const update = () => setTime(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
        update();
        const timer = setInterval(update, 10_000);
        return () => clearInterval(timer);
    }, []);
    return (
        <section ref={ref} aria-labelledby="lx-controls" className="overflow-hidden bg-[#ffd02e] pt-20 text-black md:pt-28">
            <div className={`${wrap} pb-24 md:min-h-[500px] md:pb-14`}>
                <Kicker number="04">{n.plugins.controls}</Kicker>
                <h2 id="lx-controls" className="mt-4 max-w-[11ch] font-['Anton'] text-[clamp(48px,7.6vw,108px)] leading-[1.17] tracking-[-.01em] text-balance uppercase">{t.bar[0]}</h2>
                <p className="mt-5 max-w-[44ch] text-lg leading-relaxed font-medium">{t.bar[1]}</p>
                <div role="group" aria-label={t.style} className="mt-7 flex flex-wrap gap-1.5">
                    {["pill", "plain", "tiles"].map(key => (
                        <button key={key} aria-pressed={style === key} onClick={() => setStyle(key)} className="min-h-11 cursor-pointer border-3 border-black px-4 font-semibold hover:bg-black/10 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-black aria-pressed:bg-black aria-pressed:text-[#ffd02e]">{n.panels[key]}</button>
                    ))}
                </div>
            </div>
            {/* The volume tower opens upwards, out of the bar. */}
            <div id="lx-bar" className="relative z-10 bg-[#141416] text-white">
                <div className="mx-auto flex h-18 max-w-[1680px] items-center gap-5 px-3 md:h-28 md:px-6">
                    <svg viewBox="0 0 22 22" aria-hidden className="hidden size-11 shrink-0 text-[#ffd02e] lg:block" fill="currentColor"><path d="M0 0h10v10H0zM12 0h10v10H12zM0 12h10v10H0zM12 12h10v10H12z" /></svg>
                    <p className="hidden max-w-[34ch] leading-snug text-stone-300 md:block">{t.barHint}</p>
                    <div className="ml-auto h-full w-full max-w-[590px] min-w-0">{on && <ControlsDemo key={style} style={style} labels={n.buttons} accent="#ffd02e" />}</div>
                    <span className="hidden min-w-16 text-right text-lg tabular-nums sm:block">{time}</span>
                </div>
            </div>
            <p className="bg-[#141416] px-5 pb-5 text-stone-300 md:hidden">{t.barHint}</p>
        </section>
    );
}

const DRESS = {
    neon: ["neon", "#ff4fd8"], turntable: ["sunset", "#ff9855"], horizon: ["aurora", "#8ff0cf"], mixtape: ["sunset", "#ffb02e"],
    party: ["neon", "#ffd84d"], orbit: ["aurora", "#8fd8ff"], minimal: ["sunset", "#f1e9df"], lyrics: ["aurora", "#67eaff"],
};
const ORDER = [...THEME_NAMES.filter(name => name !== "lyrics"), "lyrics"];

function ThemesScene({ t, n, locale }) {
    const [ref, on] = useOnStage();
    const [at, pick, touring] = useTour(ORDER.length, THEME_SECONDS, on);
    const [copied, setCopied] = useState(null);
    const name = ORDER[at];
    const [wallpaper, accent] = DRESS[name];
    const copy = async () => {
        pick(at);
        const done = await codeOf({ name: n.themes[name], look: THEMES[name] }).then(code => navigator.clipboard.writeText(code)).then(() => true, () => false);
        setCopied({ name, done });
    };
    const told = copied?.name === name ? copied : null;
    return (
        <section ref={ref} aria-labelledby="lx-themes" className="py-20 text-black transition-colors duration-700 md:py-28" style={{ background: accent }}>
            <div className={wrap}>
                <Kicker number="05">{t.themesName}</Kicker>
                <div className="mt-4 grid items-end gap-6 md:grid-cols-[1.6fr_1fr] md:gap-12">
                    <h2 id="lx-themes" className="font-['Archivo_Black'] text-[clamp(38px,6.6vw,96px)] leading-[1.02] tracking-[-.045em] text-balance">{t.themes[0]}</h2>
                    <p className="max-w-[44ch] text-lg leading-relaxed font-medium">{t.themes[1]}</p>
                </div>
                <div className="mt-10 grid gap-5 lg:grid-cols-[250px_1fr] lg:gap-8">
                    <div role="group" aria-label={t.theme} className="order-2 grid grid-cols-2 content-start gap-x-2 lg:order-1 lg:grid-cols-1">
                        {ORDER.map((key, i) => (
                            <button key={key} aria-pressed={i === at} onClick={() => pick(i)} className="relative min-h-12 cursor-pointer px-3 text-left font-['Archivo_Black'] text-xl tracking-[-.03em] hover:bg-black/10 focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-black aria-pressed:bg-black aria-pressed:text-(--tone) lg:min-h-13 lg:text-[26px]" style={{ "--tone": accent }}>
                                {n.themes[key]}
                                {i === at && touring && on && <i aria-hidden className="lx-turn absolute inset-x-0 bottom-0 h-1 bg-white" style={{ animationDuration: `${THEME_SECONDS}s` }} />}
                            </button>
                        ))}
                    </div>
                    <div className="order-1 min-w-0 lg:order-2">
                        <div className="aspect-video border-4 border-black bg-black">{on && <ThemeDemo name={name} wallpaper={wallpaper} accent={accent} locale={locale} labels={n.buttons} />}</div>
                        <button onClick={copy} className="mt-4 flex min-h-12 cursor-pointer items-center gap-3 bg-black px-5 font-semibold text-white hover:bg-black/80 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-black">
                            {told?.done ? <Check size={19} aria-hidden /> : <Copy size={19} aria-hidden />}<span role="status">{told ? (told.done ? t.copied : t.failed) : t.copy}</span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

function Ending({ t, downloadHref, github, version }) {
    return (
        <section className="bg-[#0d0c10] text-[#fff9ed]">
            <div className={`${wrap} py-20 md:py-28`}>
                <h2 className="font-['Barlow_Condensed'] text-base tracking-[.19em] text-[#ff8545] uppercase">{t.more[0]}</h2>
                <dl className="mt-6 grid gap-x-12 md:grid-cols-2">
                    {t.more[1].map(([title, text]) => (
                        <div key={title} className="border-t border-white/20 py-5">
                            <dt className="text-2xl font-semibold tracking-tight">{title}</dt>
                            <dd className="mt-1 text-stone-300">{text}</dd>
                        </div>
                    ))}
                </dl>
                <div className="mt-20 md:mt-28">
                    <h2 className="max-w-[14ch] font-['Anton'] text-[clamp(50px,9vw,132px)] leading-[1.17] text-balance uppercase">{t.end[0]}</h2>
                    <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
                        {downloadHref && <Link href={downloadHref} className="flex min-h-16 items-center gap-3 bg-[#ff8545] px-7 text-xl font-semibold text-black hover:bg-orange-300 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white"><Download size={22} aria-hidden />{t.end[1]}</Link>}
                        <a href={github} className="py-2 font-semibold underline underline-offset-4 hover:text-[#ff8545]">GitHub{version && ` · v${version}`}</a>
                    </div>
                    <p className="mt-5 text-stone-300">{t.end[2]}</p>
                </div>
            </div>
        </section>
    );
}

/** Keeps the music at hand once the first demo is out of sight. */
function Player({ t, scenes }) {
    const { mode } = useStage();
    const [shown, setShown] = useState(false);
    useEffect(() => {
        // Not over the controls: they do the same, and more.
        const seen = { scenes: false, bar: false };
        const watch = (key, rootMargin) => new IntersectionObserver(([entry]) => {
            seen[key] = entry.isIntersecting;
            setShown(seen.scenes && !seen.bar);
        }, { rootMargin });
        const all = watch("scenes", "-45% 0px -45% 0px");
        const bar = watch("bar", "0px");
        all.observe(scenes.current);
        bar.observe(document.getElementById("lx-bar"));
        return () => {
            all.disconnect();
            bar.disconnect();
        };
    }, [scenes]);
    if (!shown) return null;
    const playing = mode === "playing";
    return (
        <div className="lx-player fixed bottom-4 left-1/2 z-40 flex max-w-[94vw] -translate-x-1/2 items-center gap-1 bg-black p-1.5 text-white shadow-[0_10px_40px_rgb(0_0_0/.5)] outline-2 outline-white/25">
            <button onClick={() => (playing ? pause() : void play(stageClock.now()))} className="flex min-h-11 cursor-pointer items-center gap-2.5 bg-white px-4 font-semibold whitespace-nowrap text-black hover:bg-stone-200 focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#ff8545]">
                {playing ? <Pause size={18} fill="currentColor" aria-hidden /> : <Volume2 size={19} aria-hidden />}{playing ? t.stop : t.listen}
            </button>
            <a href={song.credit} target="_blank" rel="noopener noreferrer" className="truncate px-3 py-2 text-sm hover:underline">{song.title} · {song.artist} ↗</a>
        </div>
    );
}

export default function LyricsPlugins({ locale, downloadHref, github, version }) {
    const t = pluginCopy[locale] || pluginCopy.en;
    const n = names[locale] || names.en;
    const scenes = useRef(null);
    useQuietExit();
    return (
        <>
            <div ref={scenes} className="lx-page">
                <VisualizerScene t={t} n={n} locale={locale} />
                <PlayingScene t={t} n={n} />
                <ControlsScene t={t} n={n} />
                <ThemesScene t={t} n={n} locale={locale} />
            </div>
            <Ending t={t} downloadHref={downloadHref} github={github} version={version} />
            <Player t={t} scenes={scenes} />
        </>
    );
}
