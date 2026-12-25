import Link from 'next/link';
import { notFound } from 'next/navigation';
import CopyLinkButton from '../../../../../../components/CopyLinkButton';
import UiCatalogCard, { UiTags, uiDate } from '../../../../../../components/UiCatalogCard';
import UiDownloadPicker from '../../../../../../components/UiDownloadPicker';
import ZoomableImage from '../../../../../../components/ZoomableImage';
import { Button } from '../../../../../../components/ui/Button';
import { uiCatalogCopy } from '../../../../../../content/uiCatalog';
import { downloadPath } from '../../../../../../lib/downloadPath';
import { LOCALES } from '../../../../../../lib/i18n';
import { buildEntryMetadata } from '../../../../../../lib/pageMetadata';
import { SITE_URL } from '../../../../../../lib/site';
import { CATALOG_PATH, loadUi, loadUis, pickOthers } from '../../../../../../lib/uiCatalog';

// UI aprovada depois do build ganha página na primeira visita.
export const revalidate = 600;

export async function generateStaticParams() {
    const uis = await loadUis();
    return LOCALES.flatMap((locale) => uis.map(({ slug }) => ({ locale, ui: slug })));
}

export async function generateMetadata({ params }) {
    const { locale, ui: slug } = await params;
    const ui = await loadUi(slug);
    if (!ui) return {};
    const description = uiCatalogCopy[locale].metaDescription.replace('{game}', ui.game).replace('{author}', ui.author);
    return buildEntryMetadata(locale, `${CATALOG_PATH}/${slug}`, { title: `${ui.name} — ${ui.game} | STZ Labs`, description, image: ui.cover });
}

function Guide({ title, text, steps }) {
    return (
        <section className="flex max-w-[68ch] flex-col gap-3 border-t border-[var(--border-subtle)] pt-6">
            <h2 className="text-xl font-bold tracking-tight text-[var(--text-heading)]">{title}</h2>
            {text && <p className="text-[var(--text-secondary)]">{text}</p>}
            <ol className="flex list-decimal flex-col gap-1.5 pl-5 text-[var(--text-secondary)] marker:font-semibold marker:text-[var(--accent)]">
                {steps.map((step) => <li key={step}>{step}</li>)}
            </ol>
        </section>
    );
}

export default async function UiPage({ params }) {
    const { locale, ui: slug } = await params;
    const ui = await loadUi(slug);
    if (!ui) notFound();

    const copy = uiCatalogCopy[locale];
    const others = pickOthers(ui);
    const facts = [
        [copy.game, ui.game],
        [copy.version, ui.version],
        [copy.windows, ui.changes.xml],
        [copy.textures, ui.changes.dds],
        [copy.extras, ui.changes.extras],
    ].filter(([, value]) => value);

    return (
        <div className="mx-auto w-full max-w-7xl px-5 pb-24 pt-28 md:px-6 md:pt-32">
            <Link href={`/${locale}${CATALOG_PATH}`} className="mb-4 inline-flex min-h-11 items-center font-semibold text-[var(--accent)] underline-offset-4 hover:underline">{copy.back}</Link>
            <ZoomableImage src={ui.cover} alt={`${copy.cover} ${ui.name}`} sizes="(min-width: 1280px) 1232px, 100vw" priority className="relative aspect-[1280/600] overflow-hidden rounded-[var(--radius-card)] bg-[var(--surface-3)]" imageClassName="object-cover" />

            <div className="mt-8 grid items-start gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_340px]">
                <div className="flex min-w-0 flex-col gap-5">
                    <div>
                        <h1 className="text-4xl font-bold leading-[1.05] tracking-tight text-[var(--text-heading)] md:text-5xl">{ui.name}</h1>
                        <p className="mt-2 text-[var(--text-secondary)]">{copy.by} {ui.author} · <time dateTime={ui.date}>{uiDate(ui, copy, locale)}</time></p>
                    </div>
                    <UiTags ui={ui} copy={copy} />
                    <p className="max-w-[68ch] whitespace-pre-line text-[var(--text-secondary)]">{ui.description}</p>
                    {ui.screenshots.length > 0 && (
                        <div className="grid gap-4 sm:grid-cols-2">
                            {ui.screenshots.map((shot, index) => (
                                <ZoomableImage key={shot} src={shot} alt={`${ui.name}, ${copy.shot} ${index + 1}`} sizes="(min-width: 640px) 420px, 100vw" className="relative aspect-[5/3] overflow-hidden rounded-2xl bg-[var(--surface-3)]" imageClassName="object-cover" />
                            ))}
                        </div>
                    )}
                    {ui.zipUrl && <Guide title={copy.zipTitle} steps={copy.zipSteps} />}
                    {ui.zipUrl && ui.extras > 0 && <Guide title={copy.extraTitle} text={copy.extraText} steps={copy.extraSteps} />}
                </div>
                <aside className="flex flex-col gap-3 rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-6 shadow-[var(--shadow-card)]">
                    <Button asChild variant="primary" className="h-auto min-h-11 whitespace-normal text-center"><Link href={downloadPath(locale, 'gf-ui-editor')}>{copy.install}</Link></Button>
                    {ui.layouts.length > 1
                        ? <UiDownloadPicker layouts={ui.layouts} copy={copy} />
                        : ui.zipUrl && <Button asChild variant="secondary" className="h-auto min-h-11 whitespace-normal text-center"><a href={ui.zipUrl} download>{copy.getZip}</a></Button>}
                    <CopyLinkButton url={`${SITE_URL}/${locale}${CATALOG_PATH}/${slug}`} label={copy.copy} copiedLabel={copy.copied} />
                    <p className="text-sm text-[var(--text-secondary)]">{copy.installHint} <strong>{ui.name}</strong>.</p>
                    <dl className="text-sm">
                        {facts.map(([label, value]) => (
                            <div key={label} className="flex justify-between gap-4 border-b border-[var(--border-subtle)] py-2.5 last:border-0">
                                <dt className="text-[var(--text-secondary)]">{label}</dt>
                                <dd className="text-right font-semibold text-[var(--text-primary)]">{value}</dd>
                            </div>
                        ))}
                    </dl>
                </aside>
            </div>

            {others.length > 0 && (
                <section className="mt-16 border-t border-[var(--border-subtle)] pt-10">
                    <h2 className="mb-6 text-2xl font-bold tracking-tight text-[var(--text-heading)]">{copy.also}</h2>
                    <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                        {others.map((item) => <UiCatalogCard key={item.id} ui={item} copy={copy} locale={locale} />)}
                    </div>
                </section>
            )}
        </div>
    );
}
