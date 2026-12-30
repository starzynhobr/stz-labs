"use client";

import { useState } from 'react';
import Image from 'next/image';
import ZoomableImage from './ZoomableImage';
import { useLanguage } from '../context/LanguageContext';

const base = '/images/projects/stz-pdf-suite/forma';
const posters = ['Forma', 'Orbit', 'Fold'];
const screens = ['merge', 'light', 'export', 'images', 'convert'];
const keys = ['merge', 'merge', 'pdf_image', 'image_pdf', 'image_convert'];

const copy = {
    pt: ['Mude a ordem dos pôsteres', 'Baixar PDF de exemplo', 'Anterior', 'Próximo', 'Unir', 'Claro', 'PDF para imagem', 'Imagem para PDF', 'Converter'],
    en: ['Reorder the posters', 'Download sample PDF', 'Previous', 'Next', 'Merge', 'Light', 'PDF to image', 'Image to PDF', 'Convert'],
    es: ['Cambia el orden de los carteles', 'Descargar PDF de ejemplo', 'Anterior', 'Siguiente', 'Unir', 'Claro', 'PDF a imagen', 'Imagen a PDF', 'Convertir'],
    fr: ['Réorganisez les affiches', 'Télécharger le PDF exemple', 'Précédent', 'Suivant', 'Fusion', 'Clair', 'PDF en image', 'Image en PDF', 'Convertir'],
    de: ['Poster neu anordnen', 'Beispiel-PDF herunterladen', 'Zurück', 'Weiter', 'Verbinden', 'Hell', 'PDF zu Bild', 'Bild zu PDF', 'Konvertieren'],
    it: ['Riordina i poster', 'Scarica il PDF di esempio', 'Indietro', 'Avanti', 'Unisci', 'Chiaro', 'PDF in immagine', 'Immagine in PDF', 'Converti'],
};

const poses = [
    'z-30 -rotate-3 hover:-translate-y-3',
    'z-20 translate-x-[54%] rotate-[14deg] hover:translate-x-[60%]',
    'z-10 -translate-x-[54%] -rotate-[16deg] hover:-translate-x-[60%]',
];

export function PrintStack({ locale }) {
    const [order, setOrder] = useState([0, 1, 2]);
    const [hint, download, back, next] = copy[locale] || copy.en;
    const sequence = order.map(i => i + 1).join('');
    function shift(forward) {
        setOrder(([a, b, c]) => forward ? [b, c, a] : [c, a, b]);
    }
    return (
        <div className="mx-auto w-full max-w-[560px]">
            <div className="relative isolate grid aspect-[1.32] place-items-center">
                {posters.map((name, i) => {
                    const pos = order.indexOf(i);
                    return (
                        <button type="button" key={name} title={hint} aria-label={name + '.pdf — ' + hint}
                            onClick={() => pos === 0 ? shift(true) : setOrder([i, ...order.filter(id => id !== i)])}
                            className={`absolute w-[40%] cursor-pointer overflow-hidden rounded-[2%] shadow-[0_18px_34px_-10px_#08051270] outline-offset-4 motion-safe:transition-transform motion-safe:duration-500 ${poses[pos]}`}>
                            <Image priority src={base + '/' + name + '.png'} alt="" width={900} height={1200} sizes="(max-width:600px) 40vw, 230px" />
                        </button>
                    );
                })}
            </div>
            <div className="flex flex-col items-center gap-3 text-center">
                <span className="text-sm font-semibold text-[var(--text-secondary)]">{hint}</span>
                <div className="flex items-center gap-3">
                    <button type="button" aria-label={back} className="size-10 cursor-pointer rounded-full border border-[var(--border-strong)] hover:bg-[var(--surface-3)]" onClick={() => shift(false)}>←</button>
                    <button type="button" onClick={() => setOrder([...order].reverse())} title={hint} className="cursor-pointer font-mono text-xs hover:underline"><span aria-live="polite">{order.map(i => posters[i]).join(' / ')}</span> ⇄</button>
                    <button type="button" aria-label={next} className="size-10 cursor-pointer rounded-full border border-[var(--border-strong)] hover:bg-[var(--surface-3)]" onClick={() => shift(true)}>→</button>
                </div>
                <a href={base + '/Forma-' + sequence + '.pdf'} download className="text-sm font-bold text-[var(--print-ink)] underline-offset-4 hover:underline">{download} ↓</a>
            </div>
        </div>
    );
}

export function PrintGallery({ locale }) {
    const { t } = useLanguage();
    const [selected, select] = useState(0);
    const labels = (copy[locale] || copy.en).slice(4);
    const prefix = 'pdf_suite.showcase.' + keys[selected];
    const imageLocale = Object.hasOwn(copy, locale) ? locale : 'en';
    return (
        <section>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <h2 className="font-mono text-sm font-semibold tracking-wider text-[var(--print-ink)]">01 / STZ PDF Suite</h2>
                <div className="flex flex-wrap gap-1 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-1)] p-1">
                    {labels.map((name, i) => (
                        <button key={name} type="button" aria-pressed={selected === i} onClick={() => select(i)}
                            className="flex-auto cursor-pointer rounded-xl px-3 py-2 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-heading)] aria-pressed:bg-[var(--print-ink)] aria-pressed:text-[var(--bg)]">
                            {name}
                        </button>
                    ))}
                </div>
            </div>
            <ZoomableImage src={base + '/' + imageLocale + '/' + screens[selected] + '.png'}
                alt={'STZ PDF Suite — ' + labels[selected]} sizes="(max-width:1200px) 96vw, 1152px"
                className="relative aspect-[135/82] overflow-hidden rounded-2xl border border-[var(--border-subtle)] shadow-2xl" imageClassName="object-contain" />
            <div aria-live="polite" className="mt-9 grid items-start gap-4 md:grid-cols-2">
                <h3 className="max-w-lg text-3xl font-bold tracking-tight text-[var(--text-heading)] md:text-4xl">{t(prefix + '_title')}</h3>
                <p className="leading-relaxed text-[var(--text-secondary)]">{t(prefix + '_desc')}</p>
            </div>
        </section>
    );
}
