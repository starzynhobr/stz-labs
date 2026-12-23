"use client";

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '../lib/utils';
import { Button } from './ui/Button';
import { UiTags, uiDate, uiHref } from './UiCatalogCard';

const INTERVAL = 6000;
const ICONS = {
    previous: 'M15 5l-7 7 7 7',
    next: 'M9 5l7 7-7 7',
    pause: 'M9 5v14M15 5v14',
    play: 'M8 5l11 7-11 7z',
};

function IconButton({ icon, label, onClick }) {
    return (
        <Button type="button" variant="secondary" size="icon" onClick={onClick} aria-label={label} title={label}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d={ICONS[icon]} /></svg>
        </Button>
    );
}

/** Destaques que passam sozinhos; param com o mouse ou o foco em cima e com "reduzir movimento". */
export default function UiCatalogShowcase({ uis, copy, locale }) {
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const held = useRef(false);
    const total = uis.length;

    useEffect(() => {
        if (paused || total < 2) return undefined;
        const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
        const timer = setInterval(() => {
            if (!held.current && !document.hidden && !calm.matches) setIndex((value) => (value + 1) % total);
        }, INTERVAL);
        return () => clearInterval(timer);
    }, [paused, total, index]);

    const move = (step) => setIndex((value) => (value + step + total) % total);
    const hold = () => { held.current = true; };
    const release = () => { held.current = false; };
    const ui = uis[index];

    return (
        <section
            aria-label={copy.featured}
            onMouseEnter={hold}
            onMouseLeave={release}
            onFocus={hold}
            onBlur={release}
            className="min-w-0 overflow-hidden rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--surface-primary)] shadow-[var(--shadow-card)]"
        >
            <Link href={uiHref(locale, ui.slug)} aria-label={ui.name} className="relative block aspect-[1280/540] bg-[var(--surface-3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)]">
                {uis.map((item, position) => (
                    <Image
                        key={item.id}
                        src={item.cover}
                        alt=""
                        fill
                        priority={position === 0}
                        sizes="(min-width: 1240px) 760px, 100vw"
                        className={cn("object-cover transition-opacity duration-700 motion-reduce:transition-none", position === index ? "opacity-100" : "opacity-0")}
                    />
                ))}
            </Link>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 px-5 pb-5 pt-4">
                <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-2 sm:min-h-[62px]">
                    <p className="flex flex-wrap items-baseline gap-x-4">
                        <strong className="text-xl font-bold text-[var(--text-heading)]">{ui.name}</strong>
                        <time dateTime={ui.date} className="text-sm text-[var(--text-secondary)]">{uiDate(ui, copy, locale)}</time>
                    </p>
                    <UiTags ui={ui} copy={copy} />
                </div>
                {total > 1 && (
                    <div className="flex gap-2">
                        <IconButton icon="previous" label={copy.previous} onClick={() => move(-1)} />
                        <IconButton icon={paused ? 'play' : 'pause'} label={paused ? copy.play : copy.pause} onClick={() => setPaused(!paused)} />
                        <IconButton icon="next" label={copy.next} onClick={() => move(1)} />
                    </div>
                )}
            </div>
        </section>
    );
}
