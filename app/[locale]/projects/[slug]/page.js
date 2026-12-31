import LyricsHero from '../../../../components/lyrics/LyricsHero';
import LyricsPlugins from '../../../../components/lyrics/LyricsPlugins';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProjectGalleryDetails from '../../../../components/ProjectGalleryDetails';
import ProjectFeatureShowcase from '../../../../components/ProjectFeatureShowcase';
import ProjectHeroVideo from '../../../../components/ProjectHeroVideo';
import ProjectVideos from '../../../../components/ProjectVideos';
import ProjectInstallGuide from '../../../../components/ProjectInstallGuide';
import RepoStats from '../../../../components/RepoStats';
import TranslatedText from '../../../../components/TranslatedText';
import { projects } from '../../../../data/projects';
import { Button } from '../../../../components/ui/Button';
import { Badge } from '../../../../components/ui/Badge';
import GfUiProjectPage from '../../../../components/GfUiProjectPage';
import SuiteProjectPage from '../../../../components/SuiteProjectPage';
import DownloaderProjectPage from '../../../../components/DownloaderProjectPage';
import XmlTranslatorProjectPage from '../../../../components/XmlTranslatorProjectPage';
import PdfSuiteProjectPage from '../../../../components/PdfSuiteProjectPage';
import GfCraftDemo from '../../../../components/GfCraftDemo';
import { JsonLd, buildSoftwareApplicationLd } from '../../../../lib/structuredData';
import { findPluginVersions, findRelease, findRepoStats } from '../../../../lib/github';
import { buildProjectMetadata } from '../../../../lib/pageMetadata';
import { LOCALES, isLocale } from '../../../../lib/i18n';
import { loadUis } from '../../../../lib/uiCatalog';
import { downloadPath, resolveDownloadUrl } from '../../../../lib/downloadPath';

const getProjectBySlug = (slug) => projects.find((project) => project.slug === slug);

/** Imagens e textos que mudam com o idioma: `{locale}` no caminho, ou um valor por idioma. */
const inLocale = (value, locale) => (typeof value === 'string' ? value.replace('{locale}', locale) : value?.[locale] ?? value?.en);

export const dynamicParams = false;

export function generateStaticParams() {
    return LOCALES.flatMap((locale) => (
        projects
            .filter((project) => project.slug)
            .map((project) => ({ locale, slug: project.slug }))
    ));
}

export async function generateMetadata({ params }) {
    const { locale, slug } = await params;
    const metadata = buildProjectMetadata(slug, locale);
    // Página de projeto descontinuado continua no ar para links antigos, mas fora da busca.
    return getProjectBySlug(slug)?.discontinued ? { ...metadata, robots: { index: false, follow: true } } : metadata;
}

export const revalidate = 3600;

export default async function ProjectDetailPage({ params }) {
    const { locale, slug } = await params;
    const project = getProjectBySlug(slug);

    if (!isLocale(locale) || !project?.detail) {
        notFound();
    }

    const release = project.releaseAssetPattern && !project.discontinued
        ? await findRelease({
            repoName: project.repoName,
            tagPrefix: project.releaseTagPrefix,
            assetPattern: project.releaseAssetPattern,
        }).catch(() => null)
        : null;
    const repoStats = project.repoName
        ? await findRepoStats(project.repoName).catch(() => null)
        : null;
    const structuredData = buildSoftwareApplicationLd(project, release, locale);

    if (project.detail.customPage === 'suite') {
        const pluginVersions = await findPluginVersions(project.repoName).catch(() => null);

        return (
            <>
                <JsonLd data={structuredData} />
                <SuiteProjectPage initialRelease={release} initialPluginVersions={pluginVersions} />
            </>
        );
    }

    if (project.detail.customPage === 'downloader') {
        return (
            <>
                <JsonLd data={structuredData} />
                <DownloaderProjectPage initialRelease={release} />
            </>
        );
    }

    if (project.detail.customPage === 'xml-translator') {
        return (
            <>
                <JsonLd data={structuredData} />
                <XmlTranslatorProjectPage initialRelease={release} showcase={project.detail.showcase} />
            </>
        );
    }

    if (project.detail.customPage === 'gf-ui') {
        const uis = await loadUis().catch(() => []);

        return (
            <>
                <JsonLd data={structuredData} />
                <GfUiProjectPage project={project} release={release} uis={uis.slice(0, 3)} locale={locale} />
            </>
        );
    }

    if (project.detail.customPage === 'pdf-suite') {
        return (
            <>
                <JsonLd data={structuredData} />
                <PdfSuiteProjectPage project={project} release={release} locale={locale} />
            </>
        );
    }

    if (project.detail.customPage === 'lyrics') {
        const downloadHref = resolveDownloadUrl(project, release) ? downloadPath(locale, project.slug) : null;
        const shared = { locale, downloadHref, github: project.detail.hero.githubUrl };

        return (
            <main className="relative min-h-screen pt-32">
                <JsonLd data={structuredData} />
                <LyricsHero {...shared} />
                <LyricsPlugins {...shared} version={release?.version} />
            </main>
        );
    }

    const { hero, demoVideo, gallery, showcase, features, specs, videos, installGuide } = project.detail;
    // Passa pela página de agradecimento, que entrega o arquivo e só então pede apoio.
    const downloadUrl = project.discontinued ? null : resolveDownloadUrl(project, release);
    const downloadHref = downloadUrl ? downloadPath(locale, project.slug) : null;
    const heroGalleryItem = gallery?.find((item) => item.variant === 'hero') || gallery?.[0] || null;
    const extraGalleryItems = heroGalleryItem ? gallery.filter((item) => item.src !== heroGalleryItem.src) : [];

    return (
        <main className="min-h-screen bg-transparent pt-32 pb-24 relative overflow-hidden">
            <JsonLd data={structuredData} />
            <section className="relative w-full max-w-5xl mx-auto px-6 mb-20 text-center">
                <div className="flex flex-wrap justify-center gap-2 mb-8">
                    {hero.tags.map((tag) => (
                        <Badge key={tag} variant="default" className="text-[10px] uppercase tracking-widest px-3 py-1">
                            {tag}
                        </Badge>
                    ))}
                </div>
                
                {project.discontinued && (
                    <div role="note" className="max-w-2xl mx-auto mb-8 rounded-xl border border-amber-500/30 bg-amber-500/10 px-5 py-4 text-left">
                        <TranslatedText as="p" className="text-sm font-semibold text-amber-300 mb-1" i18nKey="common.discontinued.title" />
                        <TranslatedText as="p" className="text-sm text-[var(--text-secondary)] leading-relaxed" i18nKey="common.discontinued.description" />
                    </div>
                )}

                <TranslatedText as="h1" className="text-4xl md:text-6xl font-bold tracking-tighter text-[var(--text-heading)] mb-6" i18nKey={hero.titleKey} />
                <TranslatedText as="p" className="text-base md:text-xl text-[var(--text-secondary)] leading-relaxed max-w-2xl mx-auto mb-10" i18nKey={hero.descriptionKey} />

                {!project.discontinued && (
                <div className="flex flex-wrap items-center justify-center gap-4">
                    {hero.actionLinks?.length ? (
                        hero.actionLinks.map((link, idx) => (
                            <Button
                                key={idx}
                                asChild
                                variant={link.variant === 'secondary' ? 'secondary' : 'primary'}
                                size="default"
                                className="px-8"
                            >
                                <a href={link.url} target="_blank" rel="noreferrer" style={link.style}>
                                    {link.labelKey ? (
                                        <TranslatedText as="span" i18nKey={link.labelKey} />
                                    ) : (
                                        <span>{link.label}</span>
                                    )}
                                </a>
                            </Button>
                        ))
                    ) : hero.githubUrl ? (
                        <Button asChild variant="primary" size="default" className="px-8">
                            <a href={hero.githubUrl} target="_blank" rel="noreferrer">
                                <svg
                                    width="20"
                                    height="20"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    className="mr-2.5"
                                >
                                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                                </svg>
                                <TranslatedText as="span" i18nKey={hero.githubLabelKey} />
                            </a>
                        </Button>
                    ) : (
                        <Button variant="primary" size="default" disabled className="px-8 opacity-50 cursor-not-allowed">
                            <TranslatedText as="span" i18nKey={hero.githubLabelKey} />
                        </Button>
                    )}

                    {downloadHref && (
                        <Button asChild variant="secondary" size="default" className="px-8">
                            <Link href={downloadHref}>
                                <svg
                                    width="20"
                                    height="20"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="mr-2.5"
                                >
                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                    <polyline points="7 10 12 15 17 10" />
                                    <line x1="12" y1="15" x2="12" y2="3" />
                                </svg>
                                <TranslatedText as="span" i18nKey="cards.btn_download" />
                            </Link>
                        </Button>
                    )}

                    {hero.catalogLabelKey && (
                        <Button asChild variant="secondary" size="default" className="px-8">
                            <Link href={`/${locale}/projects/${project.slug}/catalog`}>
                                <TranslatedText as="span" i18nKey={hero.catalogLabelKey} />
                            </Link>
                        </Button>
                    )}
                </div>
                )}
            </section>

            {heroGalleryItem && (
                <section className="container max-w-5xl mx-auto px-6 mb-24 relative z-10">
                    <ProjectGalleryDetails
                        heroItem={heroGalleryItem}
                        items={extraGalleryItems}
                    />
                </section>
            )}

            {project.detail.craftDemo && (
                <section className="container max-w-6xl mx-auto px-6 mb-24 relative z-10">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="h-px bg-gradient-to-r from-transparent via-[var(--border-subtle)] to-transparent flex-1" />
                        <TranslatedText
                            as="h2"
                            className="text-xs font-mono uppercase tracking-[0.3em] text-[var(--accent)] font-bold px-4"
                            i18nKey={project.detail.craftDemo.titleKey}
                        />
                        <div className="h-px bg-gradient-to-r from-transparent via-[var(--border-subtle)] to-transparent flex-1" />
                    </div>
                    <TranslatedText as="p" className="text-sm text-[var(--text-secondary)] text-center max-w-2xl mx-auto mb-8" i18nKey={project.detail.craftDemo.descriptionKey} />
                    <GfCraftDemo />
                </section>
            )}

            {demoVideo && (
                <ProjectHeroVideo src={inLocale(demoVideo.src, locale)} poster={inLocale(demoVideo.poster, locale)} label={inLocale(demoVideo.label, locale)} />
            )}

            <ProjectFeatureShowcase items={(showcase || []).map((item) => ({ ...item, image: inLocale(item.image, locale), alt: inLocale(item.alt, locale) }))} />

            <ProjectVideos items={videos || []} />

            {/* Features Section */}
            <section className="container max-w-5xl mx-auto px-6 mb-24">
                <div className="flex items-center gap-4 mb-12">
                     <div className="h-px bg-gradient-to-r from-transparent via-[var(--border-subtle)] to-transparent flex-1" />
                     <TranslatedText
                        as="h2"
                        className="text-xs font-mono uppercase tracking-[0.3em] text-[var(--accent)] font-bold px-4"
                        i18nKey="sections.features_title"
                    />
                     <div className="h-px bg-gradient-to-r from-transparent via-[var(--border-subtle)] to-transparent flex-1" />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {features.map((feature) => (
                        <article 
                            key={feature.titleKey} 
                            className="p-8 rounded-[var(--radius-card)] bg-[var(--surface-primary)] border [border-color:var(--border-subtle)] shadow-[var(--shadow)] hover:[border-color:var(--border-hover)] transition-all duration-300 group"
                        >
                            <h3 className="text-lg font-bold text-[var(--text-heading)] mb-3 tracking-tight group-hover:text-[var(--accent)] transition-colors">
                                <TranslatedText as="span" i18nKey={feature.titleKey} />
                            </h3>
                            <TranslatedText as="p" className="text-sm text-[var(--text-secondary)] leading-relaxed" i18nKey={feature.descriptionKey} />
                        </article>
                    ))}
                </div>
            </section>

            <ProjectInstallGuide guide={installGuide} release={release} downloadHref={downloadHref} />

            {/* Specifications Section */}
            <section className="container max-w-4xl mx-auto px-6">
                <article className="p-10 rounded-[var(--radius-card)] bg-[var(--surface-3)] border [border-color:var(--border-strong)] relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent)]/5 via-transparent to-transparent pointer-events-none" />
                    
                    <TranslatedText
                        as="h2"
                        className="text-xl font-bold text-[var(--text-heading)] mb-8 tracking-tight flex items-center gap-3 relative z-10"
                        i18nKey="sections.specs_title"
                    />
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-12 relative z-10">
                        {specs.map((spec) => (
                            <div
                                key={`${spec.labelKey}-${spec.value || spec.repoName || 'dynamic'}`}
                                className="flex justify-between items-center py-3 border-b [border-color:var(--border-subtle)] last:border-0 hover:bg-[var(--accent)]/[0.02] transition-colors"
                            >
                                <TranslatedText as="span" className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]" i18nKey={spec.labelKey} />
                                <div className="text-sm font-bold text-[var(--text-primary)]">
                                    {spec.repoName ? (
                                        <RepoStats stats={repoStats} repoName={spec.repoName} variant="release-inline" />
                                    ) : (
                                        <span>{spec.value}</span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </article>
            </section>
        </main>
    );
}
