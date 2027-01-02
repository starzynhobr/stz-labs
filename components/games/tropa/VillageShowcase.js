'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function VillageShowcase({ village, ui }) {
    const defaultMoment = village.moments.find((m) => m.id === 'dourada') || village.moments[0];
    const [activeId, setActiveId] = useState(defaultMoment?.id || '');
    const [allowMotion, setAllowMotion] = useState(false);
    const current = village.moments.find((m) => m.id === activeId) || defaultMoment;

    useEffect(() => {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        const update = () => setAllowMotion(!mq.matches);
        update();
        mq.addEventListener('change', update);
        return () => mq.removeEventListener('change', update);
    }, []);

    if (!current) return null;

    const showNightVideo = current.id === 'noite' && allowMotion && Boolean(village.nightVideo);

    return (
        <section className="tropa-village tropa-light" id="vila" aria-labelledby="tropa-village-title">
            <div className="tropa-wrap">
                <div className="tropa-village-head">
                    <h2 id="tropa-village-title" className="tropa-h2">
                        {village.title}
                    </h2>
                    <p>{village.text}</p>
                </div>

                <div className="tropa-village-stage-wrap">
                    <div className="tropa-village-controls">
                        <div className="tropa-village-tabs" role="group" aria-label={ui.moments}>
                            {village.moments.map((moment) => (
                                <button
                                    key={moment.id}
                                    type="button"
                                    className="tropa-village-tab"
                                    aria-pressed={moment.id === current.id}
                                    onClick={() => setActiveId(moment.id)}
                                >
                                    {moment.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="tropa-village-frame">
                        {village.moments.map((moment) => {
                            const isCurrent = moment.id === current.id;
                            return (
                                <div
                                    key={moment.id}
                                    className={`tropa-village-layer${isCurrent ? ' tropa-village-layer-active' : ''}`}
                                    aria-hidden={!isCurrent}
                                >
                                    <Image
                                        src={moment.src}
                                        alt={moment.alt}
                                        fill
                                        sizes="(max-width: 1200px) 94vw, 1112px"
                                        style={{ objectFit: 'cover' }}
                                    />
                                </div>
                            );
                        })}
                        {showNightVideo ? (
                            <video
                                className="tropa-village-video"
                                src={village.nightVideo}
                                poster={current.src}
                                muted
                                loop
                                playsInline
                                autoPlay
                                preload="none"
                                aria-hidden="true"
                            />
                        ) : null}
                        <div className="tropa-village-caption" aria-live="polite">
                            {current.alt}
                        </div>
                    </div>
                </div>

                <div className="tropa-village-places">
                    {village.places.map((place) => (
                        <article key={place.name} className="tropa-place">
                            <h3 className="tropa-h3">{place.name}</h3>
                            <p>{place.text}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
