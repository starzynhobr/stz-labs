"use client";

/** The plugins of the app, running in the page: the same code, drawn on whatever space each scene has. */
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { fontsReady } from "./lib/measure";
import { MODES, placeOf, sceneScale } from "./lib/modes";
import { boxOf, boxOfControls, DEFAULT_CONTROLS, DEFAULT_PLAYING, DEFAULT_VISUALIZER, PLAYING, PLUGINS } from "./lib/plugins";
import { THEMES, wear } from "./lib/themes";
import { Controls } from "./scenes/Controls";
import { Playing } from "./scenes/Playing";
import { Scene } from "./scenes/Scene";
import { Visualizer } from "./scenes/Visualizer";
import { actions, LINES, pulse, song, songClock, spectrum, stageClock, useStage, useWidth } from "./stage";

const COVER = "/lyrics/cold-cover.webp";
const track = { id: "cold", artist: song.artist, title: song.title, source: "" };

function useFonts() {
    const [ready, setReady] = useState(false);
    useEffect(() => { void fontsReady().catch(() => undefined).then(() => setReady(true)); }, []);
    return ready;
}

export function VisualizerDemo({ style, technical, locale, accent }) {
    const frame = useRef(null);
    const width = useWidth(frame);
    const height = width < 700 ? 260 : 430;
    const square = style === "orbit" && !technical;
    const viz = useMemo(() => ({
        ...DEFAULT_VISUALIZER, on: true, style: technical ? "bars" : style, lines: LINES, technical, ceiling: -12, gap: width < 700 ? 22 : 30,
        width: square ? height : width, height,
    }), [style, technical, square, width, height]);
    return (
        <div ref={frame} className="flex justify-center" style={{ height }}>
            {width > 0 && <Visualizer key={style} viz={viz} spectrum={spectrum} accent={accent} text="#ffffff" language={locale} cover={COVER} />}
        </div>
    );
}

/** One card as an object: ink on paper, at the width it is given. */
export function CardDemo({ style, ink, accent }) {
    const frame = useRef(null);
    const width = useWidth(frame);
    const ready = useFonts();
    const box = PLAYING[style];
    const playing = useMemo(() => ({ ...DEFAULT_PLAYING, on: true, style }), [style]);
    return (
        <div ref={frame} className="absolute inset-0">
            {ready && width > 0 && (
                <div className="origin-top-left" style={{ width: box.width, transform: `scale(${width / box.width})` }}>
                    <Playing track={track} cover={COVER} playing={playing} accent={accent} text={ink} shadow={false} clock={stageClock} />
                </div>
            )}
        </div>
    );
}

export function ControlsDemo({ style, labels, accent }) {
    const frame = useRef(null);
    const width = useWidth(frame);
    const { volume } = useStage();
    const controls = useMemo(() => ({ ...DEFAULT_CONTROLS, on: true, style }), [style]);
    const box = boxOfControls(controls);
    const tall = Math.min(96, (width / box.width) * box.height);
    return (
        <div ref={frame} className="flex h-full w-full items-center">
            {width > 0 && <Controls controls={controls} accent={accent} text="#ffffff" shadow={false} clock={songClock} labels={labels} volume={volume} actions={actions} bar={{ width: (tall / box.height) * box.width, height: tall }} />}
        </div>
    );
}

const SCREEN = { name: null, width: 1600, height: 900, taskbar: 44 };
const BASE = {
    mode: "kinetic", size: 100, stage: false, night: false, accent: null, text: "#ffffff", shadow: true, beat: 50, pauseTitle: 0, themes: [], places: {}, monitor: null, top: {},
    through: true, snap: true, wordOffset: 0, phraseOffset: 0, visible: true, onboarded: true, visualizer: DEFAULT_VISUALIZER, playing: DEFAULT_PLAYING, controls: DEFAULT_CONTROLS,
};

/** A whole desktop dressed in one of the themes. */
export function ThemeDemo({ name, wallpaper, accent, locale, labels }) {
    const frame = useRef(null);
    const width = useWidth(frame);
    const ready = useFonts();
    const zoom = width / SCREEN.width;
    const settings = useMemo(() => {
        const worn = { ...BASE, language: locale === "pt" ? "pt-BR" : locale, ...wear(THEMES[name], BASE) };
        return { ...worn, visualizer: { ...worn.visualizer, lines: LINES } };
    }, [name, locale]);
    const mode = MODES[settings.mode];
    const scale = sceneScale(settings, SCREEN.width, SCREEN.height) * zoom;
    const spot = (place, w, h) => ({ left: ((width - w) * place.x) / 100, top: ((SCREEN.height * zoom - h) * place.y) / 100, width: w, height: h });
    return (
        <div ref={frame} inert className="pointer-events-none relative w-full overflow-hidden bg-black" style={{ aspectRatio: `${SCREEN.width} / ${SCREEN.height}` }}>
            <Image key={`wall-${wallpaper}`} src={`/lyrics/${wallpaper}.webp`} alt="" fill sizes="(min-width: 1024px) 860px, 100vw" className="lx-wall object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-[#17171b]" style={{ height: SCREEN.taskbar * zoom }} />
            {ready && width > 0 && (
                <div key={name} className="lx-dress absolute inset-0">
                    {PLUGINS.filter(plugin => settings[plugin].on).map(plugin => {
                        const box = boxOf(plugin, settings, SCREEN);
                        const own = settings[plugin];
                        const bar = own.taskbar ? { width: box.width, height: box.height } : undefined;
                        const shared = { accent, text: "#ffffff", shadow: true, clock: stageClock, bar };
                        return (
                            <div key={plugin} className="absolute" style={spot(box.place, box.width * zoom, box.height * zoom)}>
                                {plugin === "visualizer" ? <Sized viz={own} box={box} zoom={zoom} accent={accent} locale={locale} /> : (
                                    <div className="w-fit origin-top-left" style={{ transform: `scale(${zoom * (bar ? 1 : own.size / 100)})` }}>
                                        {plugin === "playing" ? <Playing {...shared} track={track} cover={COVER} playing={own} /> : <Controls {...shared} controls={own} labels={labels} volume={null} />}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                    <div className="absolute" style={spot(placeOf(settings), mode.width * scale, mode.height * scale)}>
                        <div className="origin-top-left" style={{ width: mode.width, transform: `scale(${scale})` }}>
                            <Scene song={song} settings={settings} accent={accent} shade={1.4} clock={stageClock} pulse={pulse} />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

function Sized({ viz, box, zoom, accent, locale }) {
    const { width, height } = box;
    const sized = useMemo(() => ({ ...viz, width, height }), [viz, width, height]);
    return <Visualizer viz={sized} spectrum={spectrum} accent={accent} text="#ffffff" language={locale} cover={COVER} zoom={zoom} />;
}
