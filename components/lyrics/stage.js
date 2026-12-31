"use client";

/**
 * The song of this page. The demo at the top and every plugin below follow the same clock, so the music goes
 * with whoever scrolls. Until someone presses play, the plugins move in silence, on the analysis of the song.
 */
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import recording from "./recording.json";
import { Clock } from "./lib/clock";
import { Pulse } from "./lib/pulse";
import { Spectrum } from "./lib/spectrum";

export const LINES = 61;
const FPS = 30;
const FRAME = LINES + 2;
/** Where "next" goes: the parts of the excerpt. */
const PARTS = [0, 7.7, 11.4, 19.1];
const wall = () => Date.now() / 1000;

/** Of the lyrics at the top, which wait for the visitor. */
export const songClock = new Clock();
/** Of the plugins, which do not. */
export const stageClock = new Clock();
export const spectrum = new Spectrum();
export const pulse = new Pulse();
export const song = { ...recording, source: "", message: "" };

let state = { mode: "ambient", volume: { level: 0.7, muted: false }, failed: false };
const listeners = new Set();
const watching = new Set();
let audio = null;
let bands = null;
let frame = 0;
let shownAt = -1;
let calm = false;

const set = (change) => {
    state = { ...state, ...change };
    listeners.forEach(listener => listener());
};
const subscribe = listener => {
    listeners.add(listener);
    return () => listeners.delete(listener);
};
const first = state;
export const useStage = () => useSyncExternalStore(subscribe, () => state, () => first);

const report = (clock, position, playing) => clock.report({ position, duration: song.duration, playing, at: wall() });

function sound() {
    if (audio) return audio;
    audio = new Audio(song.audio);
    audio.loop = true;
    audio.volume = state.volume.level;
    audio.muted = state.volume.muted;
    audio.addEventListener("error", () => set({ failed: true }));
    return audio;
}

/** One frame of the analysis. */
function hear(position) {
    if (!bands) return;
    const at = Math.min(bands.length / FRAME - 1, Math.floor(position * FPS));
    if (at === shownAt) return;
    shownAt = at;
    const start = at * FRAME;
    spectrum.report(Array.from({ length: LINES }, (_, i) => bands[start + i] / 2.3 - 110), null);
    pulse.report(bands[start + LINES] / 255, bands[start + LINES + 1] / 255);
}

function tick() {
    frame = 0;
    if (state.mode === "paused" || (state.mode === "ambient" && (!watching.size || calm))) return;
    let position = stageClock.now();
    if (state.mode === "playing" && !state.failed) {
        position = audio.currentTime;
        report(songClock, position, true);
        report(stageClock, position, true);
    } else if (position >= song.duration - 0.02) {
        position = 0;
        report(stageClock, 0, true);
        if (state.mode === "playing") report(songClock, 0, true);
    }
    hear(position);
    frame = requestAnimationFrame(tick);
}
const wake = () => { frame ||= requestAnimationFrame(tick); };

function hush() {
    spectrum.silence();
    pulse.report(0, 0);
    shownAt = -1;
}

export async function play(from) {
    const player = sound();
    const position = from ?? (stageClock.playing && state.mode === "ambient" ? songClock.now() : stageClock.now());
    player.currentTime = position;
    try {
        await player.play();
    } catch (error) {
        // The browser said no; without the file, the show goes on in silence.
        if (error.name !== "NotSupportedError") return;
        set({ failed: true });
    }
    report(songClock, position, true);
    report(stageClock, position, true);
    set({ mode: "playing" });
    wake();
}

/** `still` stops the plugins too: it is what their own button does. */
export function pause(still = false) {
    audio?.pause();
    report(songClock, songClock.now(), false);
    if (still || calm) {
        report(stageClock, stageClock.now(), false);
        set({ mode: "paused" });
        hush();
    } else {
        report(stageClock, stageClock.now(), true);
        set({ mode: "ambient" });
        wake();
    }
}

export function seek(position) {
    const to = Math.max(0, Math.min(song.duration - 0.05, position));
    if (audio) audio.currentTime = to;
    report(songClock, to, state.mode === "playing");
    report(stageClock, to, stageClock.playing);
    if (state.mode === "playing" || !calm) wake();
}

export const actions = {
    media(action, seconds = 0) {
        const now = stageClock.now();
        if (action === "toggle") {
            if (state.mode === "playing") pause(true);
            else void play(now);
        } else if (action === "seek") seek(now + seconds);
        else if (action === "next") seek(PARTS.find(part => part > now + 0.5) ?? 0);
        else seek(PARTS.findLast(part => part < now - 1.5) ?? 0);
    },
    volume({ change = 0, level, mute }) {
        const before = state.volume;
        const volume = {
            level: Math.max(0, Math.min(1, (level ?? before.level) + change)),
            muted: mute ? !before.muted : change || level !== undefined ? false : before.muted,
        };
        if (audio) {
            audio.volume = volume.level;
            audio.muted = volume.muted;
        }
        set({ volume });
    },
    open() {},
};

/** Loads the analysis and wakes the plugins while `ref` is on screen. Returns whether it is. */
export function useOnStage() {
    const ref = useRef(null);
    const [on, setOn] = useState(false);
    useEffect(() => {
        calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
        const token = {};
        const observer = new IntersectionObserver(([entry]) => {
            setOn(entry.isIntersecting);
            if (!entry.isIntersecting) {
                watching.delete(token);
                return;
            }
            watching.add(token);
            bands ??= new Uint8Array();
            if (!bands.length) void fetch("/lyrics/cold-bands.bin").then(r => (r.ok ? r.arrayBuffer() : Promise.reject())).then(data => {
                bands = new Uint8Array(data);
                shownAt = -1;
                // Someone who prefers less motion sees one good moment of the song.
                hear(calm ? 12.1 : stageClock.now());
            }).catch(() => undefined);
            if (state.mode === "ambient" && !stageClock.playing && !calm) report(stageClock, 11.4, true);
            wake();
        }, { rootMargin: "80px" });
        observer.observe(ref.current);
        return () => {
            observer.disconnect();
            watching.delete(token);
        };
    }, []);
    return [ref, on];
}

/** Leaving the page, or the tab, ends the music. */
export function useQuietExit() {
    useEffect(() => {
        const leave = () => { if (document.hidden && state.mode === "playing") pause(); };
        document.addEventListener("visibilitychange", leave);
        return () => {
            document.removeEventListener("visibilitychange", leave);
            if (state.mode === "playing") pause();
            cancelAnimationFrame(frame);
            frame = 0;
        };
    }, []);
}

/** Steps through `count` looks until the visitor picks one. */
export function useTour(count, seconds, running) {
    const [at, setAt] = useState(0);
    const [picked, setPicked] = useState(false);
    useEffect(() => {
        if (picked || !running || calm) return;
        const timer = setInterval(() => setAt(n => (n + 1) % count), seconds * 1000);
        return () => clearInterval(timer);
    }, [picked, running, count, seconds]);
    return [at, n => { setAt(n); setPicked(true); }, !picked];
}

/** Width of an element, for what is drawn at a fixed size and scaled. */
export function useWidth(ref) {
    const [width, setWidth] = useState(0);
    useEffect(() => {
        const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, [ref]);
    return width;
}
