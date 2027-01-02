import { HTML_LANG } from '@/lib/i18n';

/** Preenche {nome} num texto de content/games. */
export const fill = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key]);

export const formatDate = (date, locale) => new Intl.DateTimeFormat(HTML_LANG[locale], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Sao_Paulo' }).format(new Date(date.length === 10 ? `${date}T12:00:00-03:00` : date));
