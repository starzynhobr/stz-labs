import { GYM_TEST_ANCHOR } from '../../data/stzGymBeta';

/** Convite para o teste fechado: os três passos do Google Play, na ordem em que funcionam. */
export default function GymInvite({ beta }) {
    return (
        <section id={GYM_TEST_ANCHOR} aria-labelledby="gym-invite-title" className="container mx-auto mb-28 max-w-6xl scroll-mt-28 px-6">
            <div className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--border-strong)] bg-[var(--surface-primary)]">
                <div className="px-6 pb-8 pt-10 md:px-12 md:pt-12">
                    <h2 id="gym-invite-title" className="text-3xl font-bold tracking-tight text-[var(--text-heading)] md:text-4xl">{beta.inviteTitle}</h2>
                    <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">{beta.inviteText}</p>
                </div>

                <ol className="grid border-t [border-color:var(--border-subtle)] md:grid-cols-3">
                    {beta.steps.map((step, index) => (
                        <li key={step.url} className="flex flex-col px-6 py-8 [border-color:var(--border-subtle)] not-first:border-t md:px-8 md:first:pl-12 md:last:pr-12 md:not-first:border-l md:not-first:border-t-0">
                            <div className="flex items-baseline gap-3">
                                <span aria-hidden="true" className="text-3xl font-bold tabular-nums text-[var(--accent)]">{index + 1}</span>
                                <h3 className="text-lg font-bold tracking-tight text-[var(--text-heading)]">{step.title}</h3>
                            </div>
                            <p className="mb-6 mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{step.text}</p>
                            <a
                                href={step.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`mt-auto inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-center text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${index === 0
                                    ? 'bg-[var(--accent)] text-[var(--text-on-accent)] hover:opacity-90'
                                    : 'border border-[var(--border-strong)] text-[var(--text-heading)] hover:border-[var(--accent)]'}`}
                            >
                                {step.action}
                                <span aria-hidden="true">↗</span>
                            </a>
                        </li>
                    ))}
                </ol>

                <div className="grid gap-8 border-t [border-color:var(--border-subtle)] bg-[var(--surface-2)] px-6 py-8 md:grid-cols-[3fr_2fr] md:gap-12 md:px-12">
                    <div>
                        <h3 className="flex items-center gap-2 font-bold text-[var(--text-heading)]">
                            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0 fill-[var(--star-color)]"><path d="m12 2 3 6.6 7.2.8-5.4 4.8 1.5 7.1L12 17.7l-6.3 3.6 1.5-7.1L1.8 9.4 9 8.6z" /></svg>
                            {beta.founderTitle}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{beta.founderText}</p>
                    </div>
                    <div>
                        <h3 className="font-bold text-[var(--text-heading)]">{beta.stayTitle}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{beta.stayText}</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
