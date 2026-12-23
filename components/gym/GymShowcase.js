import Image from 'next/image';
import { GYM_SHOWCASE, gymShot } from '../../data/stzGymBeta';
import GymShot from './GymShot';

/* O painel é sempre escuro, nos quatro temas do site: é o fundo das próprias telas do app. */
const PANEL = 'relative isolate flex h-[500px] flex-col overflow-hidden rounded-[var(--radius-card)] border [border-color:var(--border-subtle)] bg-[#0b1228] text-white';

/** Telas reais do app, uma por recurso. */
export default function GymShowcase({ locale, beta }) {
    return (
        <section className="container mx-auto mb-28 max-w-6xl px-6">
            <h2 className="mb-10 text-3xl font-bold tracking-tight text-[var(--text-heading)] md:text-4xl">{beta.showcaseTitle}</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {GYM_SHOWCASE.map(({ id, art, wide }) => {
                    const { title, text } = beta.showcase[id];
                    return (
                        <article key={id} className={`${PANEL} ${wide ? 'lg:col-span-2 lg:flex-row lg:items-center' : ''}`}>
                            <div className={`shrink-0 px-7 pt-8 ${wide ? 'lg:w-[44%] lg:py-8 lg:pl-10 lg:pr-0' : ''}`}>
                                <h3 className={`text-balance text-2xl font-bold tracking-tight ${wide ? 'lg:text-3xl' : ''}`}>{title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-white/75 lg:text-base">{text}</p>
                            </div>
                            {art ? (
                                <div className={`relative min-h-0 flex-1 ${wide ? 'lg:h-full' : ''}`}>
                                    <Image
                                        src={gymShot(locale, `${id}.webp`)}
                                        alt=""
                                        fill
                                        sizes="(min-width: 1024px) 560px, 100vw"
                                        className={`[mask-image:radial-gradient(closest-side,#000_78%,transparent)] ${wide ? 'object-contain' : 'object-cover object-top'}`}
                                    />
                                </div>
                            ) : (
                                <div className={`min-h-0 flex-1 px-8 pt-8 ${wide ? 'lg:h-full lg:pt-12' : ''}`}>
                                    <GymShot locale={locale} name={id} alt="" sizes="320px" className="mx-auto max-w-[300px]" />
                                </div>
                            )}
                        </article>
                    );
                })}
            </div>
        </section>
    );
}
