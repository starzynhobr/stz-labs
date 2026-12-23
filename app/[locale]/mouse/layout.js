import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MOUSE_LOCALES, MOUSE_TOOLS, hubPath, toolPath } from '../../../lib/mouseTools';
import { getMouseContent } from '../../../content/mouse';
import { getGymToolsContent } from '../../../content/gymTools';
import { GYM_SLUG } from '../../../data/stzGym';
import MouseToolTabs from '../../../components/mouse/MouseToolTabs';

export function generateStaticParams() {
    return MOUSE_LOCALES.map((locale) => ({ locale }));
}

export default async function MouseToolsLayout({ children, params }) {
    const { locale } = await params;
    if (!MOUSE_LOCALES.includes(locale)) notFound();

    const { toolLabels, hub } = getMouseContent(locale);
    const { mouseNote, mouseLink } = getGymToolsContent(locale);

    const tabs = MOUSE_TOOLS.map((tool) => ({
        id: tool.id,
        href: toolPath(locale, tool),
        label: toolLabels[tool.id],
    }));

    return (
        <main className="min-h-screen bg-transparent pt-24 pb-24 relative overflow-hidden">
            <div className="container max-w-6xl mx-auto px-6">
                <nav className="mb-8" aria-label={hub.toolsHeading}>
                    <Link
                        href={hubPath(locale)}
                        className="inline-block mb-4 text-[11px] font-mono uppercase tracking-[0.28em] text-[var(--accent)] hover:underline"
                    >
                        {hub.h1}
                    </Link>
                    <MouseToolTabs tabs={tabs} />
                </nav>

                {children}

                <p className="mt-16 border-t pt-6 text-sm text-[var(--text-secondary)] [border-color:var(--border-subtle)]">
                    {mouseNote}{' '}
                    <Link href={`/${locale}/projects/${GYM_SLUG}`} className="font-semibold text-[var(--text-heading)] underline decoration-[var(--accent)] underline-offset-4 transition-colors hover:text-[var(--accent)]">
                        {mouseLink}
                    </Link>
                </p>
            </div>
        </main>
    );
}
