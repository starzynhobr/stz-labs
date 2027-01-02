'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

export default function HeroStage({ hero, label, children }) {
    const sectionRef = useRef(null);
    const videoRef = useRef(null);
    const [videoSrc, setVideoSrc] = useState(null);

    useEffect(() => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
        const mobile = window.matchMedia('(max-width: 760px)');

        const updateSource = () => {
            if (reduced.matches) {
                setVideoSrc(null);
                return;
            }
            setVideoSrc(mobile.matches ? hero.videoSmall : hero.video);
        };

        updateSource();
        reduced.addEventListener('change', updateSource);
        mobile.addEventListener('change', updateSource);

        return () => {
            reduced.removeEventListener('change', updateSource);
            mobile.removeEventListener('change', updateSource);
        };
    }, [hero.video, hero.videoSmall]);

    useEffect(() => {
        const section = sectionRef.current;
        const video = videoRef.current;
        if (!section || !video || !videoSrc) return;

        const playSafe = () => {
            const p = video.play();
            if (p && typeof p.catch === 'function') p.catch(() => {});
        };

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries.some((entry) => entry.isIntersecting);
                if (visible) {
                    playSafe();
                } else {
                    video.pause();
                }
            },
            { threshold: 0.08 }
        );

        observer.observe(section);
        return () => observer.disconnect();
    }, [videoSrc]);

    return (
        <section ref={sectionRef} className="tropa-hero tropa-dark" aria-label={label}>
            <div className="tropa-hero-media" aria-hidden="true">
                <Image
                    src={hero.poster}
                    alt=""
                    fill
                    priority
                    sizes="100vw"
                    className="tropa-hero-poster"
                />
                {videoSrc ? (
                    <video
                        ref={videoRef}
                        key={videoSrc}
                        className="tropa-hero-video"
                        style={{ position: 'relative', zIndex: 1 }}
                        src={videoSrc}
                        poster={hero.poster}
                        muted
                        loop
                        playsInline
                        autoPlay
                        preload="metadata"
                    />
                ) : null}
            </div>
            <div className="tropa-hero-scrim" aria-hidden="true" />
            <div className="tropa-hero-inner">{children}</div>
        </section>
    );
}
