import Link from 'next/link';
import UiCatalogGrid from '../../../../../components/UiCatalogGrid';
import UiCatalogShowcase from '../../../../../components/UiCatalogShowcase';
import { Button } from '../../../../../components/ui/Button';
import { uiCatalogCopy } from '../../../../../content/uiCatalog';
import { FEATURED } from '../../../../../data/uiCatalog';
import { downloadPath } from '../../../../../lib/downloadPath';
import { localeParams } from '../../../../../lib/i18n';
import { buildPageMetadata } from '../../../../../lib/pageMetadata';
import { CATALOG_PATH, loadUis } from '../../../../../lib/uiCatalog';

export const dynamicParams = false;
export const revalidate = 600;

export function generateStaticParams() {
    return localeParams();
}

export async function generateMetadata({ params }) {
    const { locale } = await params;
    return buildPageMetadata('uiCatalog', locale, CATALOG_PATH);
}

export default async function UiCatalogPage({ params }) {
    const { locale } = await params;
    const copy = uiCatalogCopy[locale];
    const uis = await loadUis();
    const chosen = FEATURED.map((slug) => uis.find((ui) => ui.slug === slug)).filter(Boolean);
    const featured = chosen.length ? chosen : uis.slice(0, 2);

    return (
        <div className="pt-28 md:pt-32">
            <section className="mx-auto grid w-full max-w-7xl items-center gap-x-12 gap-y-8 px-5 pb-14 md:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)] lg:pb-20">
                <div className="flex flex-col items-start gap-5">
                    <h1 className="text-balance text-4xl font-bold leading-[1.05] tracking-tight text-[var(--text-heading)] md:text-5xl">{copy.title}</h1>
                    <p className="max-w-[46ch] text-lg leading-relaxed text-[var(--text-secondary)]">{copy.intro}</p>
                    <div className="flex flex-wrap gap-3">
                        <Button asChild variant="primary"><a href="#uis">{copy.see}</a></Button>
                        <Button asChild variant="secondary"><a href="#publicar">{copy.submit}</a></Button>
                    </div>
                </div>
                {featured.length > 0 && <UiCatalogShowcase uis={featured} copy={copy} locale={locale} />}
            </section>

            <section id="uis" className="mx-auto w-full max-w-7xl scroll-mt-28 px-5 pb-16 md:px-6 lg:pb-24">
                <h2 className="mb-6 text-3xl font-bold tracking-tight text-[var(--text-heading)]">{copy.more}</h2>
                {uis.length
                    ? <UiCatalogGrid uis={uis} featured={featured.map((ui) => ui.slug)} copy={copy} locale={locale} />
                    : <p className="text-[var(--text-secondary)]">{copy.offline}</p>}
            </section>

            <section id="publicar" className="scroll-mt-20 border-y border-[var(--border-subtle)] bg-[var(--accent)]/10">
                <div className="mx-auto grid w-full max-w-7xl items-center gap-x-14 gap-y-8 px-5 py-12 md:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:py-16">
                    <div className="flex flex-col items-start gap-4">
                        <h2 className="text-3xl font-bold tracking-tight text-[var(--text-heading)]">{copy.publishTitle}</h2>
                        <p className="text-[var(--text-secondary)]">{copy.publishText}</p>
                        <Button asChild variant="primary"><Link href={downloadPath(locale, 'gf-ui-editor')}>{copy.download}</Link></Button>
                    </div>
                    <ol className="grid gap-6 sm:grid-cols-3">
                        {copy.steps.map(([title, text]) => (
                            <li key={title}>
                                <strong className="mb-1 block text-lg text-[var(--text-heading)]">{title}</strong>
                                <span className="text-[var(--text-secondary)]">{text}</span>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>
        </div>
    );
}
