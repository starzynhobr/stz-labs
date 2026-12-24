import Image from 'next/image';
import Link from 'next/link';
import { TAG_COLORS } from '../data/uiCatalog';
import { HTML_LANG } from '../lib/i18n';
import { Tag } from './ui/Tag';

const CATALOG = '/projects/gf-ui-editor/catalog';

export const uiHref = (locale, slug) => `/${locale}${CATALOG}/${slug}`;

/** "Atualizada em 22/12/2026"; o fuso fixo evita um dia diferente entre servidor e navegador. */
export const uiDate = (ui, copy, locale) => {
    const day = new Intl.DateTimeFormat(HTML_LANG[locale], { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'America/Sao_Paulo' }).format(new Date(ui.date));
    return `${ui.isUpdate ? copy.updated : copy.published} ${day}`;
};

const RARITY_STYLES = {
    rare: 'bg-[#1d5fbf] text-white',
    epic: 'bg-[#7a35c9] text-white',
    legendary: 'bg-[linear-gradient(100deg,#f59b2f,#ffd76a_55%,#f59b2f)] text-[#2a1500]',
};

export function UiTags({ ui, copy }) {
    return (
        <div className="flex flex-wrap items-center gap-1.5">
            {ui.rarity && <span title={copy.rarityTip} className={`inline-flex items-center rounded-full px-2.5 py-[3px] text-xs font-bold ${RARITY_STYLES[ui.rarity]}`}>{copy.rarities[ui.rarity]}</span>}
            <Tag variant="accent">{ui.game}</Tag>
            <Tag>{copy.types[ui.type]}</Tag>
            {ui.tags.filter((tag) => !TAG_COLORS[tag]).map((tag) => <Tag key={tag}>{copy.tags[tag]}</Tag>)}
            {ui.extras > 0 && (
                <span className="group/tip relative inline-flex">
                    <Tag>{copy.extraTag}</Tag>
                    <span role="tooltip" className="pointer-events-none absolute bottom-full left-0 z-20 mb-2 hidden w-56 rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-2 text-xs leading-relaxed text-[var(--text-primary)] shadow-[var(--shadow-card)] group-hover/tip:block">{copy.extraTip}</span>
                </span>
            )}
            {ui.tags.filter((tag) => TAG_COLORS[tag]).map((tag) => (
                <span key={tag} role="img" aria-label={copy.tags[tag]} title={copy.tags[tag]} className="ml-1 h-4 w-4 rounded-full border border-[var(--border-strong)]" style={{ backgroundColor: TAG_COLORS[tag] }} />
            ))}
        </div>
    );
}

export default function UiCatalogCard({ ui, copy, locale }) {
    return (
        <Link href={uiHref(locale, ui.slug)} className="group flex flex-col gap-3 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg)]">
            <div className="relative aspect-[5/3] overflow-hidden rounded-2xl bg-[var(--surface-3)]">
                <Image src={ui.cover} alt={`${copy.cover} ${ui.name}`} fill sizes="(min-width: 1024px) 390px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none" />
            </div>
            <div className="flex flex-col gap-2">
                <div>
                    <h3 className="text-lg font-semibold leading-snug text-[var(--text-heading)] transition-colors group-hover:text-[var(--accent)]">{ui.name}</h3>
                    <p className="flex flex-wrap justify-between gap-x-4 text-sm text-[var(--text-secondary)]">
                        <span>{copy.by} {ui.author}</span>
                        <time dateTime={ui.date}>{uiDate(ui, copy, locale)}</time>
                    </p>
                </div>
                <UiTags ui={ui} copy={copy} />
            </div>
        </Link>
    );
}
