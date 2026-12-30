import Image from 'next/image';
import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Maximize2, Moon, Sun, X } from 'lucide-react';

const files = ['01-home','02-home-light','03-plugins','04-ordelya','05-detail','06-progress','07-tempoza','08-orbhia','09-lumio','10-lumio-light','11-search'];
const screen = (locale, id) => '/images/projects/stz-suite/screens/' + (locale === 'pt' ? 'pt' : 'en') + '/' + files[id - 1] + '.png';

export function pluginSlides(plugin, locale, text) {
    const ids = { ordelya: [[4,5],[5,6],[6,7]], lumio: [[9,4],[10,3]], tempoza: [[7]], orbhia: [[8]] };
    return ids[plugin.id]?.map(([id, view]) => ({ src: screen(locale,id), label: text.views[view] || plugin.name }))
        || plugin.images.map((src, i) => ({ src, label: plugin.name + ' ' + (i+1) }));
}

const toggle = 'flex min-h-9 cursor-pointer items-center justify-center gap-2 rounded-full px-2 text-xs min-[400px]:px-3 font-semibold transition-colors hover:bg-[var(--suite-panel)] aria-pressed:bg-[var(--suite-action)] aria-pressed:text-[var(--text-on-accent)] sm:px-5 sm:text-sm';

export function Options({ slides, current, onChange }) {
    return <div className="flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-primary)] p-1">
        {slides.map(({label,src},i) => <button type="button" key={src} className={toggle} aria-pressed={i === current} onClick={() => onChange(i)}>{label}</button>)}
    </div>;
}

export function Screen({ slides, current, onChange, text, name, hero = false }) {
    const dialog = useRef(null);
    const [zoom, setZoom] = useState(false);
    const [open, setOpen] = useState(false);
    const { src, label } = slides[current];
    const alt = name === label ? name : name + ' — ' + label;
    function move(n) {
        setZoom(false);
        onChange((current+n+slides.length)%slides.length);
    }
    return <>
        <button type="button" aria-label={text.expandImage + ' · ' + alt} onClick={() => {
            setOpen(true);
            dialog.current.showModal();
        }} className={`group relative block w-full cursor-zoom-in overflow-hidden rounded-xl shadow-[var(--shadow-card)] ring-1 ring-[var(--border-strong)] md:rounded-2xl ${hero ? 'aspect-[1440/844]' : 'aspect-[1.54] bg-[var(--surface-3)]'}`}>
            <Image src={src} fill alt={alt} className="object-contain"
                loading={hero ? 'eager' : 'lazy'} fetchPriority={hero ? 'high' : 'auto'}
                sizes={hero
                    ? '(min-width: 1240px) 1160px, (min-width: 768px) calc(100vw - 80px), calc(100vw - 40px)'
                    : '(min-width: 1240px) 747px, (min-width: 768px) calc(66.67vw - 80px), calc(100vw - 40px)'}
            />
            <span className="absolute top-3 right-3 rounded-full bg-[var(--suite-action)] p-3 text-[var(--text-on-accent)] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"><Maximize2 size={18}/></span>
        </button>
        <dialog ref={dialog} aria-label={alt} onClose={() => { setOpen(false); setZoom(false); }}
            onKeyDown={e => {
                if (zoom || slides.length === 1) return;
                if (e.key === 'ArrowLeft') move(-1);
                if (e.key === 'ArrowRight') move(1);
            }}
            className="fixed inset-0 m-auto h-dvh max-h-none w-full max-w-none overscroll-contain bg-[var(--bg)] text-[var(--text-primary)] backdrop:bg-[var(--bg)] open:flex open:flex-col">
            <div className="flex items-center gap-2 px-3 py-2 text-xs sm:px-6 sm:text-base [&_button]:cursor-pointer [&_button]:rounded-full [&_button]:p-3 [&_button:hover]:bg-[var(--suite-selected)]">
                <span className="mr-auto">{alt}</span>
                {slides.length > 1 && <>
                    <button aria-label={text.previousImage} onClick={() => move(-1)}><ArrowLeft size={20}/></button>
                    <button aria-label={text.nextImage} onClick={() => move(1)}><ArrowRight size={20}/></button>
                </>}
                <button aria-label={text.closeImage} onClick={() => dialog.current.close()}><X size={22}/></button>
            </div>
            <div className="min-h-0 flex-1 overflow-auto overscroll-contain">
                {open && <button type="button" aria-label={text.expandImage} aria-pressed={zoom} onClick={() => setZoom(!zoom)}
                    className={`relative block h-full w-full ${zoom ? 'min-h-[140%] min-w-[max(140%,1180px)] cursor-zoom-out' : 'cursor-zoom-in'}`}>
                    <Image src={src} alt={alt} unoptimized fill className="object-contain" />
                </button>}
            </div>
        </dialog>
    </>;
}

export function HomePreview({ locale, text }) {
    const [current, setCurrent] = useState(0);
    const [light, setLight] = useState(false);
    const slides = [light ? 2 : 1, 11, 3].map((id,i) => ({ src: screen(locale,id), label: text.views[i] }));
    return <div id="suite-preview" className="scroll-mt-28">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 text-[var(--text-primary)]">
            <Options slides={slides} current={current} onChange={setCurrent} />
            <button type="button" aria-label={light && !current ? text.views[4] : text.views[3]} onClick={() => { setLight(current ? true : !light); setCurrent(0); }}
                className="flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-primary)] p-3 text-sm hover:bg-[var(--suite-panel)] sm:px-5">
                {light && !current ? <Moon size={16}/> : <Sun size={16}/>}<span className="hidden sm:inline">{light && !current ? text.views[4] : text.views[3]}</span>
            </button>
        </div>
        <Screen hero slides={slides} current={current} onChange={setCurrent} text={text} name="STZ Suite"/>
    </div>;
}
