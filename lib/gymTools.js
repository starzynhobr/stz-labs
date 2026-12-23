import { HTML_LANG, LOCALES, DEFAULT_LOCALE } from './i18n';
import { SITE_URL } from './site';

/** Ferramentas de treino gratuitas. Slugs fixos por idioma, como nas de mouse. */
export const GYM_TOOLS = [
    {
        id: 'one-rep-max',
        slugs: {
            pt: 'calculadora-1rm',
            en: 'one-rep-max-calculator',
            es: 'calculadora-1rm',
            fr: 'calculateur-1rm',
            de: '1rm-rechner',
            it: 'calcolatore-1rm',
        },
    },
];

export const ONE_REP_MAX = GYM_TOOLS[0];

export const getGymToolBySlug = (locale, slug) => (
    GYM_TOOLS.find((tool) => tool.slugs[locale] === slug) || null
);

export const gymToolPath = (locale, tool) => `/${locale}/gym/${tool.slugs[locale]}`;

export const gymToolLanguages = (tool) => ({
    ...Object.fromEntries(LOCALES.map((locale) => [HTML_LANG[locale], `${SITE_URL}${gymToolPath(locale, tool)}`])),
    'x-default': `${SITE_URL}${gymToolPath(DEFAULT_LOCALE, tool)}`,
});
