"use client";

import { useState } from 'react';
import { LB_PER_KG, MAX_REPS, estimateOneRepMax, parseWeight } from '../../lib/oneRepMax';
import { HTML_LANG } from '../../lib/i18n';

const UNITS = ['kg', 'lb'];
const LABEL = 'mb-2 block text-sm font-semibold text-[var(--text-heading)]';
const FIELD = 'h-12 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-3)] px-4 text-lg font-semibold tabular-nums text-[var(--text-heading)] focus-visible:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]';

export default function OneRepMaxCalculator({ locale, text }) {
    const [weightText, setWeightText] = useState('80');
    const [reps, setReps] = useState(5);
    const [unit, setUnit] = useState('kg');

    const number = new Intl.NumberFormat(HTML_LANG[locale], { maximumFractionDigits: 1 });
    const withUnit = (value, digits = 1) => `${number.format(digits ? value : Math.round(value))} ${unit}`;

    const weight = parseWeight(weightText);
    const result = estimateOneRepMax(weight, reps, unit);

    /** Trocar a unidade converte a carga digitada, em vez de mudar o significado dela. */
    const changeUnit = (next) => {
        if (next === unit) return;
        if (weight) {
            const converted = next === 'lb' ? weight * LB_PER_KG : weight / LB_PER_KG;
            setWeightText(new Intl.NumberFormat(HTML_LANG[locale], { maximumFractionDigits: 1, useGrouping: false }).format(converted));
        }
        setUnit(next);
    };

    return (
        <section className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--border-strong)] bg-[var(--surface-primary)]">
            <div className="grid gap-8 p-6 md:grid-cols-2 md:gap-12 md:p-10">
                <div className="grid content-start gap-6">
                    <div className="grid grid-cols-[1fr_auto] gap-3">
                        <div>
                            <label htmlFor="orm-weight" className={LABEL}>{text.weight}</label>
                            <input
                                id="orm-weight"
                                inputMode="decimal"
                                autoComplete="off"
                                maxLength={7}
                                value={weightText}
                                onChange={(event) => setWeightText(event.target.value)}
                                aria-invalid={!weight}
                                aria-describedby={weight ? undefined : 'orm-weight-error'}
                                className={FIELD}
                            />
                        </div>
                        <fieldset>
                            <legend className={LABEL}>{text.unit}</legend>
                            <div className="flex h-12 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-3)] p-1">
                                {UNITS.map((item) => (
                                    <button
                                        key={item}
                                        type="button"
                                        aria-pressed={unit === item}
                                        onClick={() => changeUnit(item)}
                                        className={`min-w-12 cursor-pointer rounded-lg px-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[var(--accent)] ${unit === item ? 'bg-[var(--accent)] text-[var(--text-on-accent)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-heading)]'}`}
                                    >
                                        {item}
                                    </button>
                                ))}
                            </div>
                        </fieldset>
                        {!weight && <p id="orm-weight-error" className="col-span-2 text-sm text-[var(--star-color)]">{text.invalid}</p>}
                    </div>

                    <div>
                        <label htmlFor="orm-reps" className="mb-2 flex items-baseline justify-between text-sm font-semibold text-[var(--text-heading)]">
                            {text.reps}
                            <output htmlFor="orm-reps" className="text-2xl font-bold tabular-nums">{reps}</output>
                        </label>
                        <input
                            id="orm-reps"
                            type="range"
                            min={1}
                            max={MAX_REPS}
                            value={reps}
                            onChange={(event) => setReps(Number(event.target.value))}
                            className="h-8 w-full cursor-pointer accent-[var(--accent)]"
                        />
                    </div>
                </div>

                <div aria-live="polite" className="flex flex-col justify-center md:border-l md:pl-12 md:[border-color:var(--border-subtle)]">
                    <p className="text-sm font-semibold text-[var(--text-secondary)]">{text.result}</p>
                    <p className="mt-1 text-6xl font-bold tracking-tighter tabular-nums text-[var(--text-heading)] md:text-7xl">{result ? withUnit(result.max) : '—'}</p>
                    <p className="mt-3 min-h-6 text-sm text-[var(--text-secondary)]">
                        {result && reps > 1 && text.range.replace('{low}', withUnit(result.low, 0)).replace('{high}', withUnit(result.high, 0))}
                    </p>
                </div>
            </div>

            {result && (
                <div className="border-t bg-[var(--surface-2)] p-6 [border-color:var(--border-subtle)] md:p-10">
                    <h2 className="mb-4 text-xl font-bold tracking-tight text-[var(--text-heading)]">{text.tableTitle}</h2>
                    <table className="w-full text-left tabular-nums">
                        <thead className="text-sm text-[var(--text-secondary)]">
                            <tr>
                                <th scope="col" className="pb-3 pr-3 font-semibold">{text.percent}</th>
                                <th scope="col" className="pb-3 pr-3 font-semibold">{text.load}</th>
                                <th scope="col" className="pb-3 text-right font-semibold">{text.repsCol}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {result.table.map((row) => (
                                <tr key={row.percent} className="border-t [border-color:var(--border-subtle)]">
                                    <th scope="row" className="py-2.5 font-normal text-[var(--text-secondary)]">{row.percent}%</th>
                                    <td className="py-2.5 font-bold text-[var(--text-heading)]">{withUnit(row.weight)}</td>
                                    <td className="py-2.5 text-right text-[var(--text-secondary)]">{row.reps}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <p className="mt-4 text-sm text-[var(--text-secondary)]">{text.tableNote.replace('{step}', unit === 'lb' ? '5 lb' : `${number.format(2.5)} kg`)}</p>
                </div>
            )}
        </section>
    );
}
