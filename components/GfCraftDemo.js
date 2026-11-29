"use client";

import Image from 'next/image';
import { useMemo, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import demo from '../data/gfSuiteDemo.json';

// Mini Crafter Collection: receitas e ícones reais do jogo (exportados do pacote de dados
// da STZ GF Suite). Dois elmos vermelhos, árvore completa e materiais somados.
const TARGETS = ['17596', '17601'];
const QUALITY_COLOR = { 2: '#5fd38a', 4: '#ff9d42', 5: '#f2c94c', 6: '#c08cff', 7: '#ff4d4d' };
const NAME_LANG = { pt: 'pt', en: 'en', es: 'es', fr: 'fr', de: 'en', it: 'en' };

const nameOf = (id, lang) => demo[id].names[NAME_LANG[lang] || 'en'];

function expand(id, qty, totals, steps, depth = 0) {
    const item = demo[id];
    if (!item.recipe) {
        totals[id] = (totals[id] || 0) + qty;
        return { id, qty };
    }
    steps[id] = Math.max(steps[id] || 0, depth);
    return { id, qty, children: item.recipe.map(([child, n]) => expand(String(child), qty * n, totals, steps, depth + 1)) };
}

function Icon({ id, qty, lang, dot }) {
    const color = QUALITY_COLOR[demo[id].q] || '#c9ced8';
    return (
        <span className="group relative inline-flex">
            <span className="relative flex size-11 items-center justify-center rounded-md border [border-color:var(--border-subtle)] bg-black/40">
                <Image src={`/images/projects/gf-suite/icons/${id}.png`} alt={nameOf(id, lang)} width={40} height={40} unoptimized className="rounded [image-rendering:pixelated]" />
                {dot && <span className="absolute -left-1 -top-1 size-2.5 rounded-full border-2 border-[var(--surface-primary)] bg-sky-400" />}
                {qty != null && (
                    <span className="absolute -bottom-1.5 -right-1.5 min-w-5 rounded-md border [border-color:var(--border-subtle)] bg-black px-1 text-center text-[11px] font-semibold leading-4 text-white tabular-nums">
                        {qty}
                    </span>
                )}
            </span>
            <span
                role="tooltip"
                className="pointer-events-none absolute left-1/2 top-full z-20 mt-2 hidden w-max max-w-56 -translate-x-1/2 rounded border border-[#3a2d52] bg-[#0c0a12] px-2.5 py-1.5 text-xs group-hover:block"
                style={{ color }}
            >
                {nameOf(id, lang)}
            </span>
        </span>
    );
}

function Row({ node, lang, depth }) {
    const [open, setOpen] = useState(true);
    const craftKids = node.children.filter((child) => child.children);
    return (
        <div>
            <div className="flex items-center gap-2 rounded-lg py-1.5" style={{ paddingLeft: depth * 22 }}>
                <button
                    type="button"
                    onClick={() => setOpen(!open)}
                    aria-label={open ? '−' : '+'}
                    className={`flex size-5 cursor-pointer items-center justify-center text-[var(--text-muted)] transition-transform ${open ? 'rotate-90' : ''} ${craftKids.length ? '' : 'invisible'}`}
                >
                    ›
                </button>
                <Icon id={node.id} qty={node.qty} lang={lang} />
                <span className="text-[var(--text-muted)]">=</span>
                {node.children.map((child, index) => (
                    <span key={`${child.id}-${index}`} className="flex items-center gap-2">
                        {index > 0 && <span className="text-[var(--text-muted)]">+</span>}
                        <Icon id={child.id} qty={child.qty} lang={lang} dot={Boolean(child.children)} />
                    </span>
                ))}
            </div>
            {open && craftKids.map((child, index) => <Row key={`${child.id}-${index}`} node={child} lang={lang} depth={depth + 1} />)}
        </div>
    );
}

export default function GfCraftDemo() {
    const { t, lang } = useLanguage();
    const [qty, setQty] = useState({ '17596': 1, '17601': 0 });
    const [active, setActive] = useState('17596');

    const { trees, totals } = useMemo(() => {
        const totalsAcc = {};
        const steps = {};
        const built = {};
        for (const id of TARGETS) {
            if (qty[id] > 0) built[id] = expand(id, qty[id], totalsAcc, steps);
        }
        return { trees: built, totals: Object.entries(totalsAcc).sort((a, b) => b[1] - a[1]) };
    }, [qty]);

    const tree = trees[active] || Object.values(trees)[0];
    const bump = (id, delta) => setQty((current) => ({ ...current, [id]: Math.max(0, Math.min(9, current[id] + delta)) }));

    return (
        <div className="grid gap-4 lg:grid-cols-[220px_1fr_260px]">
            <div className="rounded-[var(--radius-card)] border [border-color:var(--border-subtle)] bg-[var(--surface-primary)] p-4">
                <p className="mb-3 text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]">{t('gf_suite.demo.pick')}</p>
                <div className="space-y-3">
                    {TARGETS.map((id) => (
                        <div
                            key={id}
                            className={`flex items-center gap-3 rounded-xl border p-2 transition ${active === id ? 'border-[var(--accent)] bg-[var(--accent)]/10' : '[border-color:var(--border-subtle)]'}`}
                        >
                            <button type="button" className="cursor-pointer" onClick={() => { setActive(id); if (!qty[id]) bump(id, 1); }}>
                                <Icon id={id} lang={lang} />
                            </button>
                            <div className="flex items-center rounded-lg border [border-color:var(--border-subtle)]">
                                <button type="button" aria-label="−" onClick={() => bump(id, -1)} className="cursor-pointer px-2 py-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]">−</button>
                                <span className="w-6 text-center text-sm font-semibold tabular-nums text-[var(--text-primary)]">{qty[id]}</span>
                                <button type="button" aria-label="+" onClick={() => { setActive(id); bump(id, 1); }} className="cursor-pointer px-2 py-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]">+</button>
                            </div>
                        </div>
                    ))}
                </div>
                <p className="mt-4 text-xs leading-relaxed text-[var(--text-muted)]">{t('gf_suite.demo.hint')}</p>
            </div>

            <div className="min-w-0 overflow-x-auto rounded-[var(--radius-card)] border [border-color:var(--border-subtle)] bg-[var(--surface-primary)] p-4">
                <p className="mb-3 text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]">{t('gf_suite.demo.recipe')}</p>
                {tree ? <Row node={tree} lang={lang} depth={0} /> : <p className="text-sm text-[var(--text-muted)]">{t('gf_suite.demo.empty')}</p>}
            </div>

            <div className="rounded-[var(--radius-card)] border [border-color:var(--border-subtle)] bg-[var(--surface-primary)] p-4">
                <p className="mb-3 text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]">{t('gf_suite.demo.totals')}</p>
                <div className="grid grid-cols-4 gap-x-2 gap-y-4">
                    {totals.map(([id, n]) => (
                        <Icon key={id} id={id} qty={n} lang={lang} />
                    ))}
                </div>
            </div>
        </div>
    );
}
