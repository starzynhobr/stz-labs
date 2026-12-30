import SocialLinks from '../../components/SocialLinks';
import TranslatedText from '../../components/TranslatedText';
import Author from '../../components/npc/Author';
import ProjectGrid from '../../components/ProjectGrid';
import GameProjects from '../../components/GameProjects';
import FreeTools from '../../components/FreeTools';
import Hero from '../../components/Hero';
import HomeShowcase from '../../components/HomeShowcase';
import Philosophy from '../../components/Philosophy';
import StatusTimeline from '../../components/StatusTimeline';
import { projects } from '../../data/projects';
import { JsonLd, buildSiteLd } from '../../lib/structuredData';
import { resolveProjectReleases, resolveProjectStats } from '../../lib/releases';
import { buildPageMetadata } from '../../lib/pageMetadata';
import { loadChangelog } from '../../lib/changelog';
import { isLocale, localeParams } from '../../lib/i18n';
import { notFound } from 'next/navigation';

export const dynamicParams = false;

export function generateStaticParams() {
    return localeParams();
}

export async function generateMetadata({ params }) {
    const { locale } = await params;
    return buildPageMetadata('home', locale);
}


export const viewport = {
    themeColor: '#0A0C10',
};

export const revalidate = 900;

const discontinuedSlugs = new Set(projects.filter((project) => project.discontinued).map((project) => project.slug));

/** Última entrega de cada projeto: várias releases seguidas de um só não tomam a home. */
const latestPerProject = (entries, limit) => {
    const seen = new Set();
    return entries.filter((entry) => !seen.has(entry.project) && seen.add(entry.project)).slice(0, limit);
};

export default async function Home({ params }) {
    const { locale } = await params;
    if (!isLocale(locale)) notFound();

    // Ordenar os projetos de acordo com a prioridade selecionada manualmente
    const sortedProjects = projects.filter((project) => !project.discontinued).sort((a, b) => (a.priority || 99) - (b.priority || 99));
    const [releases, stats, changelog] = await Promise.all([
        resolveProjectReleases(sortedProjects),
        resolveProjectStats(sortedProjects),
        loadChangelog().catch(() => []),
    ]);

    return (
        <main className="min-h-screen bg-transparent pt-24 relative selection:bg-purple-500/30 text-white overflow-hidden">
            <JsonLd data={buildSiteLd()} />

            <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-8">
                <section className="mt-3 relative z-10 flex flex-col gap-16">
                    <HomeShowcase />

                    <div id="projects" className="scroll-mt-28 flex flex-col gap-8">
                    <Hero />

                    <ProjectGrid projectList={sortedProjects.filter((project) => !project.gameId)} locale={locale} releases={releases} stats={stats} />
                    </div>
                    <FreeTools locale={locale} />
                    <GameProjects projectList={sortedProjects.filter((project) => project.gameId)} locale={locale} releases={releases} stats={stats} />
                </section>

                {/* Legacy Components that will be refactored eventually - wrapped nicely */}
                <div className="mt-24 max-w-4xl mx-auto space-y-16">
                    <Philosophy />
                    <StatusTimeline entries={latestPerProject(changelog.filter((entry) => !discontinuedSlugs.has(entry.slug)), 5)} />
                </div>
                <Author locale={locale} />
                <section className="mt-16 text-center">
                    <TranslatedText as="h2" i18nKey="social.title" className="text-3xl font-bold tracking-tight text-[var(--text-primary)]" />
                    <TranslatedText as="p" i18nKey="social.intro" className="mt-2 mb-7 text-[var(--text-secondary)]" />
                    <div className="text-left">
                        <SocialLinks placement="home" />
                    </div>
                </section>
            </div>
        </main>
    );
}
