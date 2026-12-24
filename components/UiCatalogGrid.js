"use client";

import { useState } from 'react';
import { cn } from '../lib/utils';
import UiCatalogCard from './UiCatalogCard';

const plain = (value) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const FIELD = "h-11 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-2)] px-3.5 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]";

/** Sem filtro mostra só o que não está no destaque; com filtro procura em todas. */
export default function UiCatalogGrid({ uis, featured, copy, locale }) {
    const [search, setSearch] = useState('');
    const [tone, setTone] = useState('');
    const [order, setOrder] = useState('newest');

    const wanted = plain(search.trim());
    const found = uis
        .filter((ui) => (wanted || tone || !featured.includes(ui.slug)) && (!tone || ui.tags.includes(tone)))
        .filter((ui) => plain([ui.name, ui.author, ui.game, copy.types[ui.type], ...ui.tags.map((tag) => copy.tags[tag]), ui.extras > 0 ? copy.extraTag : '', ui.rarity ? copy.rarities[ui.rarity] : ''].join(' ')).includes(wanted))
        .sort((a, b) => (order === 'name' ? a.name.localeCompare(b.name) : b.date.localeCompare(a.date)));

    return (
        <>
            <div className="mb-8 flex flex-wrap items-end gap-3">
                <label className="flex flex-[1_1_240px] flex-col gap-1.5 text-sm text-[var(--text-secondary)]">
                    {copy.search}
                    <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={copy.searchHint} className={cn(FIELD, "w-full")} />
                </label>
                <div role="group" aria-label={copy.tone} className="flex flex-wrap gap-2">
                    {[['', copy.all], ['dark', copy.darkOnes], ['light', copy.lightOnes]].map(([id, label]) => (
                        <button
                            key={id}
                            type="button"
                            aria-pressed={tone === id}
                            onClick={() => setTone(id)}
                            className={cn(
                                "h-11 cursor-pointer rounded-xl border px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
                                tone === id ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--text-on-accent)]" : "border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                            )}
                        >
                            {label}
                        </button>
                    ))}
                </div>
                <label className="flex flex-col gap-1.5 text-sm text-[var(--text-secondary)]">
                    {copy.order}
                    <select value={order} onChange={(event) => setOrder(event.target.value)} className={cn(FIELD, "[&>option]:bg-[var(--bg)]")}>
                        <option value="newest">{copy.newest}</option>
                        <option value="name">{copy.name}</option>
                    </select>
                </label>
            </div>
            {!found.length && <p role="status" className="mb-6 text-[var(--text-secondary)]">{copy.empty}</p>}
            <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {found.map((ui) => <UiCatalogCard key={ui.id} ui={ui} copy={copy} locale={locale} />)}
                <a href="#publicar" className="flex min-h-[215px] flex-col justify-center gap-1.5 rounded-2xl border-2 border-dashed border-[var(--border-strong)] p-6 transition-colors hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]">
                    <strong className="text-xl text-[var(--text-heading)]">{copy.slotTitle}</strong>
                    <span className="text-[var(--text-secondary)]">{copy.slotText}</span>
                </a>
            </div>
        </>
    );
}
