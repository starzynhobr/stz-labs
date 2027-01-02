'use client';

import Image from 'next/image';
import { useState } from 'react';

export default function CompareSlider({ before, after, caption, ui }) {
    const [position, setPosition] = useState(50);

    return (
        <figure className="tropa-figure">
            <div className="tropa-figure-frame">
                <div className="tropa-compare">
                    <Image
                        src={after}
                        alt={caption ? `${ui.after}: ${caption}` : ui.afterAlt}
                        fill
                        sizes="(max-width: 900px) 94vw, 760px"
                        className="tropa-compare-img"
                    />
                    <div
                        className="tropa-compare-before"
                        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
                    >
                        <Image
                            src={before}
                            alt={caption ? `${ui.before}: ${caption}` : ui.beforeAlt}
                            fill
                            sizes="(max-width: 900px) 94vw, 760px"
                            className="tropa-compare-img"
                        />
                    </div>

                    <span className="tropa-compare-tag tropa-compare-tag-before" aria-hidden="true">
                        {ui.before}
                    </span>
                    <span className="tropa-compare-tag tropa-compare-tag-after" aria-hidden="true">
                        {ui.after}
                    </span>

                    <div
                        className="tropa-compare-line"
                        style={{ left: `${position}%` }}
                        aria-hidden="true"
                    >
                        <span className="tropa-compare-knob">↔</span>
                    </div>

                    <input
                        type="range"
                        min={0}
                        max={100}
                        value={position}
                        onChange={(e) => setPosition(Number(e.target.value))}
                        className="tropa-compare-range"
                        aria-label={ui.compareLabel}
                        aria-valuetext={`${position}% ${ui.before}, ${100 - position}% ${ui.after}`}
                    />
                    <div className="tropa-compare-focus-ring" aria-hidden="true" />
                </div>
                <div className="tropa-compare-controls">
                    <span>{ui.compareHint}</span>
                    <span>{position}%</span>
                </div>
            </div>
            {caption ? <figcaption className="tropa-figcaption">{caption}</figcaption> : null}
        </figure>
    );
}
