import TranslatedText from '../../../components/TranslatedText';
import { buildPageMetadata } from '../../../lib/pageMetadata';
import { localeParams } from '../../../lib/i18n';

const EMAIL = 'contato@stzlabs.com';
const CARD = 'p-8 rounded-[var(--radius-card)] bg-[var(--surface-primary)] border [border-color:var(--border-subtle)] shadow-[var(--shadow)]';

export const dynamicParams = false;

export function generateStaticParams() {
    return localeParams();
}

export async function generateMetadata({ params }) {
    const { locale } = await params;
    return buildPageMetadata('contact', locale, '/contact');
}

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-transparent pt-32 pb-24 relative overflow-hidden">
            <section className="relative w-full max-w-4xl mx-auto px-6 mb-16 text-center">
                <TranslatedText as="h1" className="text-4xl md:text-5xl font-bold tracking-tighter text-[var(--text-heading)] mb-6" i18nKey="contact.title" />
                <TranslatedText as="p" className="text-base md:text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl mx-auto" i18nKey="contact.subtitle" />
            </section>

            <section className="container max-w-3xl mx-auto px-6 space-y-6">
                <article className={`${CARD} border-l-4 [border-left-color:var(--accent)]`}>
                    <TranslatedText as="h2" className="text-lg font-bold text-[var(--text-heading)] mb-4 tracking-tight" i18nKey="contact.email_title" />
                    <TranslatedText as="p" className="text-[15px] text-[var(--text-secondary)] leading-relaxed mb-4" i18nKey="contact.email_desc" />
                    <p className="mb-6 text-lg font-mono text-[var(--text-primary)] break-all select-all">{EMAIL}</p>
                    <a
                        href={`mailto:${EMAIL}`}
                        className="inline-flex items-center px-4 py-2 rounded-md bg-[var(--accent)]/10 border border-[var(--accent)]/20 text-sm font-bold text-[var(--accent)] hover:bg-[var(--accent)]/20 transition-colors"
                    >
                        <TranslatedText as="span" i18nKey="contact.email_cta" />
                    </a>
                </article>

                <article className={CARD}>
                    <TranslatedText as="h2" className="text-lg font-bold text-[var(--text-heading)] mb-4 tracking-tight" i18nKey="contact.include_title" />
                    <ul className="space-y-3 ml-4">
                        {[1, 2, 3, 4].map((num) => (
                            <li key={num} className="flex items-start gap-4 text-[15px] text-[var(--text-secondary)]">
                                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]/60 mt-2 shrink-0" />
                                <TranslatedText as="span" i18nKey={`contact.include_${num}`} />
                            </li>
                        ))}
                    </ul>
                    <TranslatedText as="p" className="mt-6 text-sm text-[var(--text-muted)]" i18nKey="contact.response" />
                </article>
            </section>
        </main>
    );
}
