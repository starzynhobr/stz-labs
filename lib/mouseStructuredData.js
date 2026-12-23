import { SITE_URL, SITE_NAME } from './site';
import { HTML_LANG } from './i18n';
import { toolPath, hubPath } from './mouseTools';

const publisher = {
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
};

/** FAQPage é o que habilita o rich snippet de perguntas na busca. */
export function buildFaqLd(faq) {
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
                '@type': 'Answer',
                text: item.a,
            },
        })),
    };
}

export function buildWebAppLd(locale, path, name, description, applicationCategory = 'UtilitiesApplication') {
    return {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name,
        url: `${SITE_URL}${path}`,
        description,
        applicationCategory,
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript',
        inLanguage: HTML_LANG[locale],
        publisher,
        offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
        },
    };
}

export const buildToolAppLd = (locale, tool, content) => (
    buildWebAppLd(locale, toolPath(locale, tool), content.h1, content.description)
);

export function buildHubLd(locale, hub, tools, toolLabels) {
    return {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: hub.h1,
        url: `${SITE_URL}${hubPath(locale)}`,
        description: hub.description,
        inLanguage: HTML_LANG[locale],
        publisher,
        hasPart: tools.map((tool) => ({
            '@type': 'WebApplication',
            name: toolLabels[tool.id],
            url: `${SITE_URL}${toolPath(locale, tool)}`,
            applicationCategory: 'UtilitiesApplication',
        })),
    };
}
