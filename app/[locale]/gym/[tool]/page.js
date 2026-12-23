import Link from 'next/link';
import { notFound } from 'next/navigation';
import OneRepMaxCalculator from '../../../../components/gym/OneRepMaxCalculator';
import { getGymToolsContent } from '../../../../content/gymTools';
import { GYM_SLUG } from '../../../../data/stzGym';
import { GYM_TOOLS, getGymToolBySlug, gymToolLanguages, gymToolPath } from '../../../../lib/gymTools';
import { LOCALES, OG_LOCALE } from '../../../../lib/i18n';
import { buildFaqLd, buildWebAppLd } from '../../../../lib/mouseStructuredData';
import { SITE_URL } from '../../../../lib/site';
import { JsonLd } from '../../../../lib/structuredData';

export const dynamicParams = false;

export function generateStaticParams() {
    return LOCALES.flatMap((locale) => GYM_TOOLS.map((tool) => ({ locale, tool: tool.slugs[locale] })));
}

export async function generateMetadata({ params }) {
    const { locale, tool: slug } = await params;
    const tool = getGymToolBySlug(locale, slug);
    if (!tool) return {};

    const { title, description } = getGymToolsContent(locale).oneRepMax;
    return {
        title,
        description,
        alternates: { canonical: `${SITE_URL}${gymToolPath(locale, tool)}`, languages: gymToolLanguages(tool) },
        openGraph: { title, description, type: 'website', locale: OG_LOCALE[locale], images: ['/og-image.png'] },
        twitter: { card: 'summary_large_image' },
    };
}

export default async function GymToolPage({ params }) {
    const { locale, tool: slug } = await params;
    const tool = getGymToolBySlug(locale, slug);
    if (!tool) notFound();

    const text = getGymToolsContent(locale).oneRepMax;

    return (
        <main className="relative min-h-screen overflow-hidden bg-transparent pb-24 pt-32">
            <JsonLd data={[buildWebAppLd(locale, gymToolPath(locale, tool), text.name, text.description, 'HealthApplication'), buildFaqLd(text.faq)]} />
            <div className="container mx-auto max-w-5xl px-6">
                <header className="mb-10 max-w-3xl">
                    <h1 className="text-4xl font-bold tracking-tighter text-[var(--text-heading)] md:text-5xl">{text.name}</h1>
                    <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] md:text-lg">{text.intro}</p>
                </header>

                <OneRepMaxCalculator locale={locale} text={text} />

                <aside className="mt-6 flex flex-col items-start gap-5 rounded-[var(--radius-card)] border border-[var(--border-strong)] bg-[var(--surface-primary)] p-6 md:flex-row md:items-center md:justify-between md:p-8">
                    <div className="max-w-2xl">
                        <h2 className="text-lg font-bold tracking-tight text-[var(--text-heading)]">{text.ctaTitle}</h2>
                        <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">{text.ctaText}</p>
                    </div>
                    <Link href={`/${locale}/projects/${GYM_SLUG}`} className="inline-flex min-h-11 shrink-0 items-center rounded-full bg-[var(--accent)] px-6 text-sm font-semibold text-[var(--text-on-accent)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">
                        {text.cta}
                    </Link>
                </aside>

                <article className="mt-16 max-w-3xl">
                    {text.sections.map((section) => (
                        <section key={section.heading} className="mb-10">
                            <h2 className="mb-3 text-2xl font-bold tracking-tight text-[var(--text-heading)]">{section.heading}</h2>
                            <p className="text-base leading-relaxed text-[var(--text-secondary)]">{section.body}</p>
                        </section>
                    ))}
                    <h2 className="mb-5 mt-14 text-2xl font-bold tracking-tight text-[var(--text-heading)]">{text.faqHeading}</h2>
                    <dl>
                        {text.faq.map((item) => (
                            <div key={item.q} className="border-t py-5 [border-color:var(--border-subtle)]">
                                <dt className="font-bold text-[var(--text-heading)]">{item.q}</dt>
                                <dd className="mt-2 text-base leading-relaxed text-[var(--text-secondary)]">{item.a}</dd>
                            </div>
                        ))}
                    </dl>
                </article>
            </div>
        </main>
    );
}
