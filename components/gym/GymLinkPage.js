import Link from 'next/link';
import { GYM_SLUG } from '../../data/stzGym';
import { GYM_TEST_ANCHOR, getGymBetaCopy } from '../../data/stzGymBeta';
import {
    GYM_CLOSED_TEST,
    GYM_LINK_KINDS,
    GYM_PLAY_URL,
    displayGymLinkId,
    fillGymLinkText,
    getGymLinkCopy,
    gymIntentUrl,
} from '../../data/stzGymLinks';

const cardClass = 'rounded-[var(--radius-card)] border [border-color:var(--border-subtle)] bg-[var(--surface-primary)] p-8 shadow-[var(--shadow)]';

/**
 * Página de um link compartilhado pelo STZ Gym (amigo, desafio, ficha, personal),
 * para quem abre o link sem o app. Renderizada no servidor e sem dados da conta:
 * mostra só o @ ou o código que já está na própria URL.
 */
export default function GymLinkPage({ locale, segment, id }) {
    const copy = getGymLinkCopy(locale);
    const kind = copy[GYM_LINK_KINDS[segment]];
    const shownId = displayGymLinkId(segment, id);
    const isCode = segment === 'c' || segment === 'f' || segment === 'p';
    const fill = (text) => fillGymLinkText(text, shownId);

    return (
        <main className="relative min-h-screen overflow-hidden bg-transparent pb-24 pt-32">
            <section className="relative mx-auto w-full max-w-2xl px-6 text-center">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">STZ Gym · {kind.kicker}</p>
                <h1 className="mt-4 break-words text-4xl font-bold tracking-tighter text-[var(--text-heading)] md:text-5xl">{fill(kind.title)}</h1>
                <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] md:text-lg">{fill(kind.text)}</p>

                {isCode && (
                    <p className="mt-6 text-sm text-[var(--text-muted)]">
                        {copy.codeLabel}{' '}
                        <span className="select-all rounded-md border [border-color:var(--border-subtle)] bg-[var(--surface-primary)] px-2 py-1 font-mono text-base tracking-[0.15em] text-[var(--text-heading)]">
                            {id}
                        </span>
                    </p>
                )}

                <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                    <a
                        className="inline-flex items-center justify-center rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-6 py-3 text-sm font-semibold text-[var(--text-heading)] transition-all hover:border-[var(--accent)] hover:bg-[var(--accent)]/20"
                        href={GYM_PLAY_URL}
                        rel="noopener"
                    >
                        {copy.play}
                    </a>
                    <a
                        className="inline-flex items-center justify-center rounded-full border [border-color:var(--border-subtle)] px-6 py-3 text-sm font-semibold text-[var(--text-heading)] transition-colors hover:[border-color:var(--border-hover)]"
                        href={gymIntentUrl(segment, id)}
                    >
                        {copy.openApp}
                    </a>
                </div>

                {GYM_CLOSED_TEST && (
                    <p className="mx-auto mt-4 max-w-md text-xs leading-relaxed text-[var(--text-muted)]">{copy.closedTest}{' '}
                        <Link className="font-semibold text-[var(--accent)] underline-offset-4 hover:underline" href={`/${locale}/projects/${GYM_SLUG}#${GYM_TEST_ANCHOR}`}>
                            {getGymBetaCopy(locale).linkJoin}
                        </Link>
                    </p>
                )}
            </section>

            <section className="mx-auto mt-14 w-full max-w-2xl px-6">
                <article className={cardClass}>
                    <h2 className="mb-4 text-lg font-bold tracking-tight text-[var(--text-heading)]">{copy.stepsTitle}</h2>
                    <ol className="ml-5 list-decimal space-y-3 text-[15px] text-[var(--text-secondary)] marker:text-[var(--accent)]">
                        <li className="pl-1 leading-relaxed">{copy.installStep}</li>
                        <li className="pl-1 leading-relaxed">{fill(kind.step)}</li>
                    </ol>
                </article>

                <nav className="mt-10 flex justify-center text-sm">
                    <Link className="text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]" href={`/${locale}/projects/${GYM_SLUG}`}>
                        {copy.about} →
                    </Link>
                </nav>
            </section>
        </main>
    );
}
