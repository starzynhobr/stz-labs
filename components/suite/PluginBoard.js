import { useEffect, useId, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { plugins } from '../../data/suitePlugins';

// Same glyphs and group order as the desktop sidebar.
const paths = {
    ordelya: 'M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9',
    tempoza: 'M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0',
    orbhia: 'M3 7h15a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zM3 7l12-4v4M16 14h1',
    fetchora: 'M12 4v11M7 10l5 5 5-5M5 20h14',
    reperto: 'M6 4h12v17l-6-4-6 4z',
    lumio: 'M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z',
    glotiva: 'M4 5h8M8 3v2M6 5c0 4 3 7 6 8M10 5c-1 4-4 7-7 8M13 21l4-9 4 9M14.5 18h5',
    cursorium: 'M5 3l6 16 2.5-6.5L20 10z',
    tunerium: 'M3 12h4l3-8 4 16 3-8h4',
};

export const groups = [
    { ids: ['ordelya','tempoza','orbhia'], color: 'text-[var(--suite-productivity)]' },
    { ids: ['fetchora','reperto','lumio'], color: 'text-[var(--suite-media)]' },
    { ids: ['glotiva','cursorium','tunerium'], color: 'text-[var(--suite-tools)]' },
];

export function Glyph({ id, size = 22 }) {
    return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={paths[id]} /></svg>;
}

// Back-to-front order. The central Suite key floats above the bookmark.
const keys = [
    ['ordelya',370,94], ['tempoza',488,204], ['lumio',252,204],
    ['orbhia',606,278], ['fetchora',134,278], ['reperto',370,298],
    ['suite',370,192], ['glotiva',488,350], ['cursorium',252,350], ['tunerium',370,420],
];

function Keycap({ id, prefix, raised }) {
    const fill = (part) => 'url(#' + prefix + part + ')';
    const ink = groups.find(group => group.ids.includes(id))?.color;
    return <>
        <path d="M-89 0V28Q-89 36 -74 44L-28 70Q0 86 28 70L74 44Q89 36 89 28V0Z"
            fill={fill(raised ? 'accentEdge' : 'edge')} />
        <g transform="matrix(.82 .46 -.82 .46 0 0)">
            <rect x="-62" y="-62" width="124" height="124" rx="29" stroke={raised ? "var(--key-accent-top)" : "var(--key-rim)"} strokeWidth="2" fill={fill(raised ? 'accent' : 'face')} />
            {raised ? <text y="31" textAnchor="middle" fontSize="89" fontWeight="600" fill="var(--text-on-accent)">S</text>
                : <g transform="translate(-32 -32)" className={ink}><Glyph id={id} size={64} /></g>}
        </g>
    </>;
}

export default function PluginBoard({ onSelect }) {
    const prefix = useId().replace(/[^a-z0-9]/gi, '');
    const [hover, setHover] = useState(null);
    const reduced = useReducedMotion();
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const dx = useSpring(x, { stiffness: 95, damping: 18 });
    const dy = useSpring(y, { stiffness: 95, damping: 18 });
    const board = useRef(null);

    // Native transforms keep the idle loop off React and preserve the phase on resume.
    useEffect(() => {
        if (reduced) return;
        const element = board.current;
        const animations = Array.from(element.querySelectorAll('[data-float]'), (key, i) => {
            const animation = key.animate(
                [{ transform: 'translateY(0)' }, { transform: 'translateY(' + key.dataset.float + 'px)' }],
                { duration: 1900, direction: 'alternate', easing: 'ease-in-out', iterations: Infinity, delay: i * 120 }
            );
            animation.pause();
            return animation;
        });
        let visible = false;
        const sync = () => {
            const play = visible && !document.hidden;
            animations.forEach(animation => play ? animation.play() : animation.pause());
        };
        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            sync();
        });
        observer.observe(element);
        document.addEventListener('visibilitychange', sync);
        return () => {
            document.removeEventListener('visibilitychange', sync);
            observer.disconnect();
            animations.forEach(animation => animation.cancel());
        };
    }, [reduced]);

    const gradients = {
        face: ['var(--key-top)', 'var(--key-face)'],
        accent: ['var(--key-accent-top)', 'var(--suite-action)'],
        edge: ['var(--key-edge)', 'var(--key-reflection)', 'var(--key-edge)', 'var(--key-shadow)', 'var(--key-edge)'],
        accentEdge: ['var(--key-accent-edge)', 'var(--accent)', 'var(--key-accent-edge)', 'var(--key-accent-shadow)', 'var(--key-accent-edge)'],
    };
    const label = plugins.find(p => p.id === hover)?.name;
    return <div ref={board} className="relative mx-auto w-full max-w-[610px]" onPointerMove={e => {
        if (reduced || e.pointerType !== 'mouse') return;
        const rect = e.currentTarget.getBoundingClientRect();
        x.set(((e.clientX - rect.left) / rect.width - 0.5) * 19);
        y.set(((e.clientY - rect.top) / rect.height - 0.5) * 13);
    }} onPointerLeave={() => { x.set(0); y.set(0); setHover(null); }}>
        <motion.svg viewBox="0 0 740 550" className="w-full overflow-visible motion-safe:[&_stop]:transition-[stop-color] motion-safe:[&_stop]:duration-[var(--theme-dur-base)]" style={{ x: dx, y: dy }}>
            <defs>
                {Object.entries(gradients).map(([key, colors]) =>
                    <linearGradient key={key} id={prefix + key} x2="100%" y2={colors.length === 2 ? '100%' : '0%'}>
                        {colors.map((color, i) => <stop key={color} stopColor={color} offset={colors.length === 2 ? i : [0, .4, .52, .64, 1][i]} />)}
                    </linearGradient>)}
                <filter id={prefix + 'shadow'} x="-70%" y="-80%" width="240%" height="260%"><feGaussianBlur stdDeviation="14" /></filter>
            </defs>
            {keys.map(([id, left, top]) => {
                const raised = id === 'suite';
                const name = plugins.find(p => p.id === id)?.name;
                return <g key={id} transform={`translate(${left} ${top})`}>
                    <ellipse cy={raised ? 85 : 57} rx="82" ry="39" filter={`url(#${prefix}shadow)`} fill="var(--suite-depth)" opacity=".42" pointerEvents="none" />
                    <g data-float={raised ? -8 : 6} className="pointer-events-none">
                        <g className={`motion-safe:transition-transform motion-safe:duration-200 ${hover === id ? (id === 'reperto' ? 'motion-safe:translate-y-[12px]' : 'motion-safe:-translate-y-[14px]') : ''}`}>
                            <Keycap id={id} prefix={prefix} raised={raised} />
                        </g>
                    </g>
                    {!raised && <path d="M0 -56 91 -6V30L0 82 -91 30V-6Z" fill="transparent"
                        className="cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--suite-highlight)]"
                        role="button" tabIndex={0} aria-label={name}
                        onPointerEnter={e => { if (e.pointerType === 'mouse') setHover(id); }} onPointerLeave={() => setHover(null)}
                        onFocus={() => setHover(id)} onBlur={() => setHover(null)}
                        onClick={() => { setHover(null); onSelect(id); }} onKeyDown={e => {
                            if (['Enter',' '].includes(e.key)) { e.preventDefault(); onSelect(id); }
                        }} />}
                </g>;
            })}
        </motion.svg>
        {label && <span className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full bg-[var(--text-primary)] px-4 py-1.5 text-sm text-[var(--bg)]">{label}</span>}
    </div>;
}
