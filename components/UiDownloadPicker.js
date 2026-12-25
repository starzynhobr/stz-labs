"use client";

import Image from 'next/image';
import { useState } from 'react';
import { Button } from './ui/Button';

/** A mesma UI em duas disposições: a fotinha escolhida é a que o botão baixa. */
export default function UiDownloadPicker({ layouts, copy }) {
    const [chosen, setChosen] = useState(layouts[0].layout);
    const current = layouts.find((item) => item.layout === chosen);
    const labels = { top: copy.layoutTop, bottom: copy.layoutBottom };

    return (
        <fieldset className="flex min-w-0 flex-col gap-3">
            <legend className="mb-2 text-sm font-semibold text-[var(--text-primary)]">{copy.layoutPick}</legend>
            <div className="grid grid-cols-2 gap-2">
                {layouts.map((item) => (
                    <label key={item.layout} className="flex cursor-pointer flex-col gap-2 rounded-2xl border border-[var(--border-subtle)] p-1.5 pb-2.5 text-center text-sm text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] has-[:checked]:border-[var(--accent)] has-[:checked]:font-semibold has-[:checked]:text-[var(--text-primary)] has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--accent)]">
                        <input type="radio" name="layout" value={item.layout} checked={chosen === item.layout} onChange={() => setChosen(item.layout)} className="sr-only" />
                        <span className="relative block aspect-[5/3] overflow-hidden rounded-xl bg-[var(--surface-3)]">
                            <Image src={item.cover} alt="" fill sizes="160px" className="object-cover" />
                        </span>
                        {labels[item.layout]}
                    </label>
                ))}
            </div>
            {current.zipUrl && <Button asChild variant="secondary" className="h-auto min-h-11 whitespace-normal text-center"><a href={current.zipUrl} download>{copy.getZip}</a></Button>}
        </fieldset>
    );
}
