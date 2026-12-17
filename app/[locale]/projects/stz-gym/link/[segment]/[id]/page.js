import { notFound } from 'next/navigation';
import GymLinkPage from '../../../../../../../components/gym/GymLinkPage';
import {
    GYM_LINK_KINDS,
    displayGymLinkId,
    fillGymLinkText,
    getGymLinkCopy,
    gymLinkUrl,
    parseGymLinkId,
} from '../../../../../../../data/stzGymLinks';
import { isLocale, OG_LOCALE } from '../../../../../../../lib/i18n';

/**
 * Destino do rewrite de stzlabs.com/gym/<u|c|f|p|t>/<id> (ver proxy.js): a URL
 * que a pessoa vê continua sendo a do link compartilhado.
 */
async function resolve(params) {
    const { locale, segment, id: raw } = await params;
    if (!isLocale(locale) || !GYM_LINK_KINDS[segment]) return null;
    const id = parseGymLinkId(segment, raw);
    return id ? { locale, segment, id } : null;
}

export async function generateMetadata({ params }) {
    const link = await resolve(params);
    if (!link) return {};
    const { locale, segment, id } = link;
    const kind = getGymLinkCopy(locale)[GYM_LINK_KINDS[segment]];
    const shownId = displayGymLinkId(segment, id);
    const title = fillGymLinkText(kind.metaTitle, shownId);
    const description = fillGymLinkText(kind.metaDescription, shownId);
    const url = gymLinkUrl(segment, id);

    return {
        title,
        description,
        // Página de um convite pessoal: não deve aparecer na busca.
        robots: { index: false, follow: true },
        alternates: { canonical: url },
        openGraph: {
            title,
            description,
            url,
            type: 'website',
            siteName: 'STZ Gym',
            locale: OG_LOCALE[locale],
        },
        twitter: { card: 'summary_large_image', title, description },
    };
}

export default async function Page({ params }) {
    const link = await resolve(params);
    if (!link) notFound();

    return <GymLinkPage {...link} />;
}
