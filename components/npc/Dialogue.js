import { useState, useEffect, useRef } from 'react';
import { total } from './journal';

export function Alias({ children, label }) {
    const [alt, toggle] = useState(false);
    return (
        <button
            title={label}
            onClick={() => toggle(!alt)}
            className="hover:text-[#ffdb8b] aria-pressed:text-[#ffdb8b]"
            aria-pressed={alt}
        >
            {alt ? 'StarzynhoBR' : children}
        </button>
    );
}

function Line({ line, label }) {
    const parts = line.split('Daniel');
    return (
        <p className="mt-4 text-pretty first:font-semibold first:text-[#ffc4df]">
            {parts[0]}
            {parts.length > 1 && (
                <>
                    <Alias label={label}>Daniel</Alias>
                    {parts[1]}
                </>
            )}
        </p>
    );
}

// Hide the unread range without moving lines or changing the accessible text.
function useTyping(ref, enabled) {
    const [running, setRunning] = useState(enabled);
    useEffect(() => {
        if (!running) return;
        const root = ref.current;
        const nodes = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        const chars = [];
        let duration = 100;
        while (nodes.nextNode()) {
            const node = nodes.currentNode;
            for (let i = 0; i < node.length; i++) {
                chars.push({ node, i, at: duration });
                duration += node.data[i] === ',' ? 85 : 17;
            }
            if (!node.nextSibling && node.parentElement.tagName === 'P')
                duration += 160;
        }
        let cursor = 0,
            frame;
        const start = performance.now();
        const range = document.createRange(),
            caret = root.nextElementSibling;
        range.selectNodeContents(root);
        CSS.highlights.set('npc-rest', new Highlight(range));
        function step(now) {
            while (cursor < chars.length && now - start >= chars[cursor].at)
                cursor++;
            if (cursor >= chars.length) {
                setRunning(false);
                return;
            }
            const { node, i } = chars[cursor];
            range.setStart(node, i);
            const pos = range.cloneRange();
            pos.collapse(true);
            const origin = root.parentElement.getBoundingClientRect(),
                r = pos.getBoundingClientRect();
            caret.style.transform =
                'translate(' +
                (r.left - origin.left) +
                'px,' +
                (r.top - origin.top) +
                'px)';
            frame = requestAnimationFrame(step);
        }
        frame = requestAnimationFrame(step);
        return () => {
            cancelAnimationFrame(frame);
            CSS.highlights.delete('npc-rest');
        };
    }, [running, ref]);
    return [running, () => setRunning(false)];
}

export default function Dialogue({
    t,
    journal,
    id,
    again,
    acknowledge,
    replay,
    animate,
}) {
    const ref = useRef(null),
        book = useRef(null);
    const locked = journal.pending != null;
    const [running, skip] = useTyping(ref, animate && !locked);
    const [ready, setReady] = useState(!locked);
    const [title, ...lines] = t.stories[id];
    const count = journal.seen.length + '/' + total;
    useEffect(() => {
        if (!locked) return;
        const timer = setTimeout(() => setReady(true), 1200);
        return () => clearTimeout(timer);
    }, [locked]);
    return (
        <div className="min-w-0 self-center">
            {running && (
                <style>
                    {
                        '::highlight(npc-rest) { color: transparent; text-shadow: none; }'
                    }
                </style>
            )}
            {(id >= 6 || locked) && (
                <div className="mb-4 font-mono text-xs uppercase tracking-widest text-[#ffdc89]">
                    ✦ {id === 7 ? t.legend : id === 6 ? t.rare : ''}{' '}
                    {locked && journal.seen.length === total
                        ? ' ' + t.frame
                        : ''}
                </div>
            )}
            <h2
                id="npc-title"
                className="font-[Georgia] text-[clamp(42px,11vw,66px)] leading-[.98] font-normal tracking-[-.055em] text-[#ffdb8b] italic md:text-[5.15vw] xl:text-[69px]"
            >
                {title.split('|').map((part) => (
                    <span className="block" key={part}>
                        {part}
                    </span>
                ))}
            </h2>
            <div className="relative mt-6 text-base leading-[1.6] lg:text-lg">
                <div
                    ref={ref}
                    onClickCapture={() => {
                        if (running) skip();
                    }}
                >
                    {lines.map((line) => (
                        <Line key={line} line={line} label={t.name} />
                    ))}
                </div>
                {running && (
                    <i
                        aria-hidden
                        className="absolute top-0 left-0 h-[1.2em] w-0.5 animate-pulse bg-pink-300"
                    />
                )}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-xs">
                {locked ? (
                    <button
                        disabled={!ready}
                        className="order-last ml-auto rounded-lg bg-[#ffdb8b] px-4 py-3 font-semibold text-[#211330] disabled:opacity-60"
                        onClick={acknowledge}
                    >
                        {t.confirm} ✦
                    </button>
                ) : (
                    <button
                        className="min-h-10 text-[#ffdc89] hover:underline"
                        onClick={running ? skip : again}
                    >
                        {running ? '» ' + t.skip : '↻ ' + t.again}
                    </button>
                )}
                <button
                    disabled={locked}
                    className="min-h-10 text-[#dec4ea] enabled:hover:text-[#ffdb8b]"
                    onClick={() => {
                        skip();
                        book.current.showModal();
                    }}
                >
                    ✦ {t.log} {count}
                </button>
            </div>
            <dialog
                aria-label={t.log}
                ref={book}
                className="fixed inset-0 m-auto w-[min(90vw,440px)] rounded-2xl border border-[#a665ad] bg-[#211230] p-6 text-white backdrop:bg-black/70"
            >
                <form method="dialog">
                    <button
                        className="float-right px-2 text-xl"
                        aria-label={t.close}
                    >
                        ×
                    </button>
                </form>
                <h3 className="mb-4 text-xl text-[#ffdb8b]">
                    {t.log} {count}
                </h3>
                {t.stories.map(([name], i) => (
                    <button
                        className="block w-full border-t border-white/15 py-3 text-left enabled:hover:text-[#ffdb8b] disabled:opacity-50"
                        key={i}
                        disabled={!journal.seen.includes(i)}
                        onClick={() => {
                            book.current.close();
                            replay(i);
                        }}
                    >
                        0{i + 1}　
                        {journal.seen.includes(i)
                            ? (i >= 6 ? '✦ ' : '') + name.replace('|', ' ')
                            : '???'}
                    </button>
                ))}
            </dialog>
        </div>
    );
}
