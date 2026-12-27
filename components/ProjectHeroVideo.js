"use client";

import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Button } from './ui/Button';

const copy = {
    pt: { on: 'Ligar o som', off: 'Desligar o som', play: 'Reproduzir', pause: 'Pausar' },
    en: { on: 'Turn sound on', off: 'Turn sound off', play: 'Play', pause: 'Pause' },
    es: { on: 'Activar el sonido', off: 'Silenciar', play: 'Reproducir', pause: 'Pausar' },
    fr: { on: 'Activer le son', off: 'Couper le son', play: 'Lire', pause: 'Pause' },
    de: { on: 'Ton einschalten', off: 'Ton ausschalten', play: 'Abspielen', pause: 'Pausieren' },
    it: { on: 'Attiva l’audio', off: 'Disattiva l’audio', play: 'Riproduci', pause: 'Pausa' },
};

/**
 * Demonstração em loop no topo da página. Só carrega e toca enquanto está visível, sempre
 * começando muda (o navegador bloqueia som sem clique). Com "reduzir movimento" ligado,
 * fica no pôster até a pessoa dar play.
 */
export default function ProjectHeroVideo({ src, poster, label }) {
    const { lang } = useLanguage();
    const text = copy[lang] || copy.en;
    const video = useRef(null);
    const stopped = useRef(false);
    const [muted, setMuted] = useState(true);
    const [playing, setPlaying] = useState(false);

    useEffect(() => {
        const element = video.current;
        stopped.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) element.pause();
            else if (!stopped.current) element.play().catch(() => {});
        }, { threshold: 0.35 });
        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    const toggleSound = () => {
        const element = video.current;
        element.muted = !muted;
        setMuted(!muted);
        // O som entra do começo: a batida foi feita para ser ouvida inteira.
        if (muted) {
            stopped.current = false;
            element.currentTime = 0;
            element.play().catch(() => {});
        }
    };

    const togglePlay = () => {
        const element = video.current;
        stopped.current = !element.paused;
        if (element.paused) element.play().catch(() => {});
        else element.pause();
    };

    return (
        <section className="container max-w-5xl mx-auto px-6 mb-24 relative z-10">
            <div className="relative overflow-hidden rounded-[var(--radius-card)] border [border-color:var(--border-subtle)] shadow-[var(--shadow)] bg-black">
                <video
                    ref={video}
                    className="block w-full aspect-video"
                    src={src}
                    poster={poster}
                    aria-label={label}
                    loop
                    muted
                    playsInline
                    preload="none"
                    onPlay={() => setPlaying(true)}
                    onPause={() => setPlaying(false)}
                />
                <div className="flex justify-center gap-2 p-3 md:absolute md:bottom-5 md:right-5 md:p-0">
                    <Button type="button" variant="secondary" size="default" onClick={togglePlay}>{playing ? text.pause : text.play}</Button>
                    <Button type="button" variant="primary" size="default" onClick={toggleSound}>{muted ? text.on : text.off}</Button>
                </div>
            </div>
        </section>
    );
}
