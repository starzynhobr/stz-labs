import Link from 'next/link';
import { freeToolsCopy } from '../content/freeTools';
import { getGymToolsContent } from '../content/gymTools';
import { getToolContent } from '../content/mouse';
import { ONE_REP_MAX, gymToolPath } from '../lib/gymTools';
import { MOUSE_TOOLS, toolPath } from '../lib/mouseTools';

/** Atalhos da home para as ferramentas que rodam no navegador. */
export default function FreeTools({ locale }) {
    const { title, subtitle } = freeToolsCopy[locale];
    const tools = [
        ...MOUSE_TOOLS.map((tool) => ({ id: tool.id, href: toolPath(locale, tool), name: getToolContent(locale, tool.id).h1 })),
        { id: ONE_REP_MAX.id, href: gymToolPath(locale, ONE_REP_MAX), name: getGymToolsContent(locale).oneRepMax.name },
    ];

    return (
        <section aria-labelledby="free-tools-title" className="flex flex-col gap-6">
            <header>
                <h2 id="free-tools-title" className="mb-2 text-3xl font-bold tracking-tighter text-[var(--text-heading)] md:text-4xl">{title}</h2>
                <p className="text-base leading-relaxed text-[var(--text-secondary)]">{subtitle}</p>
            </header>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {tools.map((tool) => (
                    <li key={tool.id}>
                        <Link
                            href={tool.href}
                            className="group flex h-full min-h-14 items-center justify-between gap-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-primary)] px-5 py-3 text-base font-semibold text-[var(--text-heading)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                        >
                            {tool.name}
                            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}
