'use client';

import Image from 'next/image';
import { useState } from 'react';

export default function HeroShowcase({ heroes, ui }) {
    const [selectedId, setSelectedId] = useState(heroes[0]?.id || '');
    const current = heroes.find((h) => h.id === selectedId) || heroes[0];

    if (!current) return null;

    return (
        <section className="tropa-heroes tropa-dark" id="herois" aria-labelledby="tropa-heroes-title">
            <div className="tropa-wrap">
                <div className="tropa-heroes-head">
                    <h2 id="tropa-heroes-title" className="tropa-h2">
                        {ui.heroes}
                    </h2>
                </div>

                <div className="tropa-heroes-layout">
                    <div className="tropa-hero-stage">
                        <div
                            className="tropa-hero-frame"
                            style={{ borderColor: current.color }}
                        >
                            {heroes.map((hero) => (
                                <Image
                                    key={hero.id}
                                    src={hero.scene}
                                    alt=""
                                    fill
                                    sizes="(max-width: 1024px) 92vw, 400px"
                                    className="tropa-hero-scene-img"
                                    style={{ opacity: hero.id === current.id ? 1 : 0 }}
                                    aria-hidden={hero.id !== current.id}
                                />
                            ))}
                            <div
                                className="tropa-hero-frame-tint"
                                style={{
                                    boxShadow: `inset 0 -90px 90px -30px ${current.color}55`,
                                }}
                                aria-hidden="true"
                            />
                        </div>

                        <div className="tropa-hero-portrait-breakout">
                            <Image
                                key={current.id}
                                src={current.portrait}
                                alt={`${current.name}, ${current.role}`}
                                width={270}
                                height={336}
                                sizes="(max-width: 760px) 70vw, 310px"
                                className="tropa-hero-portrait-img"
                            />
                        </div>
                    </div>

                    <div className="tropa-hero-detail">
                        <div className="tropa-hero-card-info" aria-live="polite">
                            <div className="tropa-hero-banner">
                                <h3 className="tropa-hero-name">{current.name}</h3>
                                <span className="tropa-hero-role-pill">
                                    <span
                                        className="tropa-hero-role-swatch"
                                        style={{ backgroundColor: current.color }}
                                        aria-hidden="true"
                                    />
                                    <span>{current.role}</span>
                                </span>
                            </div>
                            <div className="tropa-hero-card-body">
                                <p className="tropa-hero-quote">“{current.line}”</p>
                                <p className="tropa-hero-desc">{current.text}</p>
                            </div>
                        </div>

                        <div className="tropa-hero-roster" role="group" aria-label={ui.pickHero}>
                            {heroes.map((hero) => {
                                const isActive = hero.id === current.id;
                                return (
                                    <button
                                        key={hero.id}
                                        type="button"
                                        className="tropa-hero-pick"
                                        aria-pressed={isActive}
                                        onClick={() => setSelectedId(hero.id)}
                                    >
                                        <span
                                            className="tropa-hero-pick-thumb"
                                            style={{ backgroundColor: `${hero.color}38` }}
                                        >
                                            <Image
                                                src={hero.portrait}
                                                alt=""
                                                width={56}
                                                height={70}
                                                sizes="56px"
                                            />
                                        </span>
                                        <span className="tropa-hero-pick-name">{hero.name}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
