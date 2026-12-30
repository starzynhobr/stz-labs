import { useState } from 'react';
import ZoomableImage from '../ZoomableImage';
import { useLanguage } from '../../context/LanguageContext';

const examples = {
    pt: {
        tabs: ['Projeto', 'Campos', 'Editor', 'Glossário'], themes: ['Escuro', 'Claro'],
        title: 'Uma lâmina, dois idiomas.', hint: 'Troque o idioma e ajuste o dano. O jogo substitui {DMG} pelo valor escolhido. As tags e o caminho do ícone continuam iguais.',
        damage: 'Dano de gelo', name: 'Lâmina de Vidro do Mar', phrase: 'Causa | de dano de gelo.',
    },
    en: {
        tabs: ['Project', 'Fields', 'Editor', 'Glossary'], themes: ['Dark', 'Light'],
        title: 'One blade, two languages.', hint: 'Switch languages and adjust the damage. The game replaces {DMG} with your value. The tags and icon path stay the same.',
        damage: 'Frost damage', name: 'Tideglass Blade', phrase: 'Deals | frost damage.',
    },
    es: {
        tabs: ['Proyecto', 'Campos', 'Editor', 'Glosario'], themes: ['Oscuro', 'Claro'],
        title: 'Una hoja, dos idiomas.', hint: 'Cambia el idioma y ajusta el daño. El juego sustituye {DMG} por el valor elegido. Las etiquetas y la ruta del icono se conservan.',
        damage: 'Daño de hielo', name: 'Hoja de Cristal Marino', phrase: 'Inflige | de daño de hielo.',
    },
    fr: {
        tabs: ['Projet', 'Champs', 'Éditeur', 'Glossaire'], themes: ['Sombre', 'Clair'],
        title: 'Une lame, deux langues.', hint: 'Changez de langue et ajustez les dégâts. Le jeu remplace {DMG} par la valeur choisie. Les balises et le chemin de l’icône restent intacts.',
        damage: 'Dégâts de givre', name: 'Lame de Verre Marin', phrase: 'Inflige | points de dégâts de givre.',
    },
    de: {
        tabs: ['Projekt', 'Felder', 'Editor', 'Glossar'], themes: ['Dunkel', 'Hell'],
        title: 'Eine Klinge, zwei Sprachen.', hint: 'Wechsle die Sprache und passe den Schaden an. Das Spiel ersetzt {DMG} durch deinen Wert. Tags und Symbolpfad bleiben gleich.',
        damage: 'Frostschaden', name: 'Meerglasklinge', phrase: 'Verursacht | Frostschaden.',
    },
    it: {
        tabs: ['Progetto', 'Campi', 'Editor', 'Glossario'], themes: ['Scuro', 'Chiaro'],
        title: 'Una lama, due lingue.', hint: 'Cambia lingua e regola il danno. Il gioco sostituisce {DMG} con il valore scelto. I tag e il percorso dell’icona restano invariati.',
        damage: 'Danni da gelo', name: 'Lama di Vetro Marino', phrase: 'Infligge | danni da gelo.',
    },
};

export function Blade() {
    return (
        <svg viewBox="0 0 480 420" aria-hidden="true" className="w-full text-[var(--ink)]">
            <defs><linearGradient id="tidefall-glass" x2="0" y2="1"><stop stopColor="#f8ffff"/><stop offset=".6" stopColor="#67ffdf"/><stop offset="1" stopColor="#12beaf"/></linearGradient>
            <path id="tidefall-star" d="M0 -14L3 -3 14 0 3 3 0 14 -3 3 -14 0 -3 -3Z"/>
            <g id="tidefall-blade" transform="rotate(40 240 210)">
            <path d="M229 281h22v98h-22z" fill="#326a82" stroke="#071925" strokeWidth="7"/>
            <path d="M229 318l22 -11m-22 29 22 -11m-22 29 22 -11m-22 29 22 -11" stroke="#a6ece2" strokeWidth="6"/>
            <path d="M240 18L268 83V240L278 253V276L240 302 202 276V253L212 240V83Z" fill="url(#tidefall-glass)" stroke="#befff3" strokeWidth="4"/>
            <path d="M240 24L265 84V240L275 254V273L240 296Z" fill="#208a9a"/>
            <path d="M240 24L265 84V240L253 253V91Z" fill="#5afde0"/>
            <path d="M240 98L246 136V232L240 258 234 232V136Z" fill="#0a5864"/><path d="M218 87v109" stroke="white" strokeWidth="4"/>
            <path d="M146 246L190 270 240 278 290 270 334 246 315 284 272 295 240 316 208 295 165 284Z" fill="#bd7d40" stroke="#ffdf99" strokeWidth="4"/>
            <path d="M146 246L191 270 240 278 289 270 334 246 304 277 240 289 176 277Z" fill="#ffe5ad"/>
            <path d="M240 251L270 283 240 316 210 283Z M240 355L259 377 240 399 221 377Z" fill="#064d59" stroke="#ffe7ae" strokeWidth="5"/>
            <path d="M240 264L256 283 240 302 224 283Z M240 365L250 377 240 389 230 377Z" fill="#50f5d6"/><path d="M240 264L240 302 224 283Z" fill="white"/></g></defs>
            <g fill="none" stroke="currentColor" opacity=".25"><circle cx="240" cy="210" r="171"/><circle cx="240" cy="210" r="157" strokeDasharray="2 7"/><path d="M30 210H450M240 19V401M77 347L403 73"/></g>
            <g stroke="currentColor" strokeWidth="8" fill="none"><path d="M87 164L40 210 87 256M393 164L440 210 393 256"/></g>
            <use href="#tidefall-blade" className="motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:translate-x-3 motion-safe:group-hover:-translate-y-3 motion-safe:group-focus-visible:-translate-y-3 drop-shadow-[0_0_18px_var(--accent-glow)]"/><g fill="currentColor"><use href="#tidefall-star" x="173" y="100"/><use href="#tidefall-star" x="319" y="256"/><use href="#tidefall-star" x="350" y="137"/></g></svg>
    );
}

function Options({ values, current, change }) {
    return (
        <div className="inline-flex max-w-full flex-wrap gap-1 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-1)] p-1">
            {values.map((value, i) => (
                <button type="button" key={value} aria-pressed={i === current} onClick={() => change(i)}
                    className="flex-auto cursor-pointer rounded-xl px-2.5 py-2 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:text-[var(--text-heading)] aria-pressed:bg-[var(--ink)] aria-pressed:text-[var(--bg)] md:px-5 md:text-sm">
                    {value}
                </button>
            ))}
        </div>
    );
}

export function TranslatorGallery({ lang, showcase }) {
    const { t } = useLanguage();
    const [screen, setScreen] = useState(2);
    const [theme, setTheme] = useState(0);
    const text = examples[lang] || examples.en;
    const item = showcase[screen];
    if (!item) return null;
    const src = item.stackImages?.[theme].src || item.image;
    const locale = ['pt', 'es', 'fr'].includes(lang) ? lang : 'en';
    return (
        <section className="mx-auto max-w-[1240px] px-5 pb-16 md:px-6 md:pb-24">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <Options values={text.tabs} current={screen} change={setScreen} />
                {item.stackImages && <Options values={text.themes} current={theme} change={setTheme} />}
            </div>
            <ZoomableImage src={src.replace('/en/', '/' + locale + '/')} alt={t(item.titleKey)}
                className="relative aspect-[8/5] overflow-hidden rounded-2xl border border-[var(--border-strong)] shadow-2xl"
                imageClassName="object-contain" sizes="(max-width: 1240px) 96vw, 1192px" />
            <div aria-live="polite" className="mt-8 grid items-start gap-4 md:grid-cols-[2fr_3fr]">
                <h2 className="text-3xl font-bold tracking-tight text-[var(--text-heading)] md:text-4xl">{t(item.titleKey)}</h2>
                <p className="leading-relaxed text-[var(--text-secondary)]">{t(item.descriptionKey)}</p>
            </div>
        </section>
    );
}

export function ItemDemo({ lang }) {
    const text = examples[lang] || examples.en;
    const target = lang !== 'en' && examples[lang] ? lang : 'pt';
    const [translation, setTranslation] = useState(0);
    const [damage, setDamage] = useState(48);
    const language = translation ? target : 'en';
    const item = examples[language];
    const [before, after] = item.phrase.split('|');
    return (
        <section id="tidefall" className="mb-20 scroll-mt-20 border-y border-[var(--border-subtle)] bg-[color-mix(in_srgb,var(--accent)_7%,var(--bg))] py-16 md:py-24">
            <div className="mx-auto max-w-[1240px] px-5 md:px-6">
                <div className="mb-9 grid items-end gap-5 md:grid-cols-2">
                    <div>
                        <p className="mb-4 font-mono text-xs font-bold uppercase tracking-[.22em] text-[var(--ink)]">◆ Tidefall / items.xml</p>
                        <h2 className="max-w-lg text-4xl font-bold tracking-[-.055em] text-[var(--text-heading)] md:text-6xl">{text.title}</h2>
                    </div>
                    <p className="max-w-lg leading-relaxed text-[var(--text-secondary)] md:text-lg">{text.hint}</p>
                </div>
                <div className="grid grid-cols-1 gap-6 rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-1)] p-4 md:grid-cols-[35%_1fr] md:p-7 lg:gap-10">
                    <div className="flex flex-col justify-center rounded-2xl border border-[var(--border-subtle)] bg-[radial-gradient(ellipse_at_50%_33%,var(--accent-glow),transparent_65%)] p-6 text-center">
                        <svg aria-hidden="true" viewBox="0 0 480 420" className="mx-auto h-40 max-w-full lg:h-52"><use href="#tidefall-blade" /></svg>
                        <div lang={language} aria-live="polite">
                            <h3 className="mt-4 text-2xl font-bold tracking-tight text-[var(--ink)]">{item.name}</h3>
                            <p className="mt-2">{before}<b className="text-[var(--ink)]">{damage}</b>{after}</p>
                        </div>
                    </div>
                    <div className="min-w-0 self-center py-3">
                        <Options values={['English', { pt: 'Português (BR)', es: 'Español', de: 'Deutsch', fr: 'Français', it: 'Italiano' }[target]]} current={translation} change={setTranslation} />
                        <div className="my-6 font-mono text-xs leading-7 wrap-anywhere text-[var(--text-secondary)] lg:text-sm lg:leading-8">
                            {'<item id="1">'}
                            <div className="pl-4">
                                {'<name><![CDATA['}<strong className="text-[var(--ink)]">{item.name}</strong>{']]></name>'}<br />
                                {'<description><![CDATA['}<strong className="text-[var(--ink)]">{before}</strong>
                                <span className="rounded bg-[var(--surface-3)] text-[var(--text-heading)]">{'<b>{DMG}</b>'}</span>
                                <strong className="text-[var(--ink)]">{after}</strong>{']]></description>'}<br />
                                {'<icon><![CDATA[icons/gear_00.png]]></icon>'}
                            </div>
                            {'</item>'}
                        </div>
                        <label className="flex flex-wrap items-center gap-4 border-t border-[var(--border-subtle)] pt-6 text-sm">
                            {text.damage}
                            <input className="min-w-20 flex-1 cursor-pointer accent-[var(--ink)]" type="range" min="1" max="100" value={damage} onChange={event => setDamage(Number(event.target.value))} />
                            <span className="font-mono font-bold text-[var(--ink)]">{damage}</span>
                        </label>
                    </div>
                </div>
            </div>
        </section>
    );
}
