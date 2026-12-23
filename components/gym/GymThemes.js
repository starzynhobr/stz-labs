import { GYM_THEME_SHOTS } from '../../data/stzGymBeta';
import GymShot from './GymShot';

/** A mesma tela inicial em vários temas, numa faixa que rola de lado. */
export default function GymThemes({ locale, beta }) {
    return (
        <section aria-labelledby="gym-themes-title" className="mb-28">
            <div className="container mx-auto max-w-6xl px-6">
                <h2 id="gym-themes-title" className="text-3xl font-bold tracking-tight text-[var(--text-heading)] md:text-4xl">{beta.themesTitle}</h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">{beta.themesText}</p>
            </div>
            <ul
                tabIndex={0}
                aria-labelledby="gym-themes-title"
                className="mt-10 flex snap-x scroll-px-6 gap-6 overflow-x-auto px-6 pb-6 focus-visible:outline-2 focus-visible:outline-[var(--accent)] 2xl:justify-center"
            >
                {GYM_THEME_SHOTS.map((theme) => (
                    <li key={theme.id} className="w-[230px] shrink-0 snap-start md:w-[250px]">
                        <GymShot locale={locale} name={`theme-${theme.id}`} alt="" sizes="250px" className="rounded-b-[36px] border-b-[7px] shadow-none" />
                        <p className="mt-4 text-center text-sm font-semibold text-[var(--text-heading)]">{theme.name}</p>
                    </li>
                ))}
            </ul>
        </section>
    );
}
