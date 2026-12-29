import { useEffect, useState } from 'react';
import { Check, ChevronRight } from 'lucide-react';
import { plugins, getPluginText } from '../../data/suitePlugins';
import { groups, Glyph } from './PluginBoard';
import { Screen, Options, pluginSlides } from './Screens';

function PluginFocus({ plugin, text, locale, versions }) {
    const [current, setCurrent] = useState(0);
    const slides = pluginSlides(plugin, locale, text);
    const group = groups.find(g => g.ids.includes(plugin.id));
    const version = versions?.[plugin.id]?.version || plugin.version;
    return <article id="suite-detail" tabIndex={-1} aria-label={plugin.name} className="mt-10 grid scroll-mt-28 items-center gap-6 outline-none md:grid-cols-[minmax(0,1fr)_2fr] md:gap-10">
        <div>
            <div className="mb-4 flex items-center gap-3 text-sm text-[var(--text-secondary)]">
                <span className={`rounded-xl p-2 bg-current/10 ${group.color}`}><Glyph id={plugin.id} /></span>
                {text.version.replace(/\d+\.\d+\.\d+/,version)}
            </div>
            <h3 className="text-4xl font-semibold tracking-[-.065em] lg:text-6xl">{plugin.name}</h3>
            <p className="mt-4 leading-relaxed text-[var(--text-secondary)]">{getPluginText(plugin, locale, 'description')}</p>
            <ul className="mt-5 grid gap-2 text-sm text-[var(--text-primary)]">
                {getPluginText(plugin, locale, 'features').map(item => <li key={item} className="flex items-center gap-2"><Check size={16} className="shrink-0 text-[var(--suite-highlight)]"/>{item}</li>)}
            </ul>
            {slides.length > 1 && <div className="mt-6"><Options slides={slides} current={current} onChange={setCurrent}/></div>}
        </div>
        <Screen name={plugin.name} slides={slides} current={current} onChange={setCurrent} text={text} />
    </article>;
}

export default function Explorer({ text, locale, versions, activeId, select }) {
    const active = plugins.find(p => p.id === activeId);
    useEffect(() => {
        function restore() {
            const id = new URLSearchParams(location.search).get('plugin')?.toLowerCase();
            if (plugins.some(p => p.id === id)) select(id, true, false);
        }
        restore();
        window.addEventListener('popstate', restore);
        return () => window.removeEventListener('popstate', restore);
    }, [select]);

    return <section id="suite-explorer" className="scroll-mt-20 border-y border-[var(--border-subtle)] bg-[var(--bg)] text-[var(--text-heading)]">
        <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-10 md:py-24">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="mb-4 font-mono text-xs font-semibold tracking-[.16em] text-[var(--suite-highlight)] uppercase">{text.catalogEyebrow}</p>
                    <h2 className="text-[clamp(2rem,5vw,4.4rem)] leading-[1.06] font-semibold tracking-[-.07em]">{text.explore}</h2>
                </div>
                <p className="max-w-sm text-pretty text-[var(--text-secondary)]">{text.catalogDescription}</p>
            </div>
            <div className="grid grid-cols-3 gap-2 border-b border-[var(--border-strong)] pb-7 sm:gap-5">
                {groups.map(({ ids, color }, i) => <div key={ids[0]} className="grid content-start gap-1">
                    <h3 className="mb-2 text-center text-[clamp(.63rem,2.5vw,.85rem)] font-medium text-[var(--text-secondary)] sm:pl-3 sm:text-left">{text.groups[i]}</h3>
                    {ids.map(id => {
                        const p = plugins.find(item => item.id === id);
                        return <button type="button" key={id} aria-pressed={id === activeId} aria-controls="suite-detail"
                            onClick={() => select(id, window.innerWidth < 768)}
                            onKeyDown={event => {
                                const keys = { ArrowDown: 1, ArrowUp: -1, ArrowLeft: -3, ArrowRight: 3 };
                                const buttons = event.currentTarget.closest('section').querySelectorAll('[aria-controls="suite-detail"]');
                                const index = Array.from(buttons).indexOf(event.currentTarget);
                                const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1 :
                                    (index + keys[event.key] + buttons.length) % buttons.length;
                                if (!buttons[next]) return;
                                event.preventDefault();
                                buttons[next].focus();
                                buttons[next].click();
                            }}
                            className="flex cursor-pointer flex-col items-center gap-1 rounded-xl p-2 text-xs font-medium transition-colors hover:bg-[var(--suite-panel)] aria-pressed:bg-[var(--suite-selected)] aria-pressed:ring-1 aria-pressed:ring-inset aria-pressed:ring-[var(--border-strong)] sm:flex-row sm:gap-3 sm:p-3 sm:text-base">
                            <span className={`grid size-8 shrink-0 place-items-center rounded-lg bg-current/10 ${color}`}><Glyph id={id} size={18}/></span>
                            {p.name}
                            <span className="ml-auto hidden text-xs font-normal text-[var(--text-secondary)] lg:inline">{getPluginText(p,locale,'category')}</span>
                            <ChevronRight className={`hidden sm:block sm:max-lg:ml-auto ${id === activeId ? 'opacity-100' : 'opacity-35'}`} size={16}/>
                        </button>;
                    })}
                </div>)}
            </div>
            <PluginFocus key={active.id} plugin={active} text={text} versions={versions} locale={locale} />
        </div>
    </section>;
}
