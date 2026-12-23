import { notFound } from 'next/navigation';
import GymProjectPage from '../../../../components/gym/GymProjectPage';
import { buildProjectMetadata } from '../../../../lib/pageMetadata';
import { isLocale, localeParams } from '../../../../lib/i18n';
import { GYM_SLUG } from '../../../../data/stzGym';
import { getGymBetaCopy } from '../../../../data/stzGymBeta';
import { buildFaqLd } from '../../../../lib/mouseStructuredData';
import { JsonLd, buildGymAppLd } from '../../../../lib/structuredData';

export const dynamicParams = false;

export function generateStaticParams() {
    return localeParams();
}

export async function generateMetadata({ params }) {
    const { locale } = await params;
    return buildProjectMetadata(GYM_SLUG, locale);
}

export default async function StzGymPage({ params }) {
    const { locale } = await params;
    if (!isLocale(locale)) notFound();

    return (
        <>
            <JsonLd data={[buildGymAppLd(locale), buildFaqLd(getGymBetaCopy(locale).faq)]} />
            <GymProjectPage />
        </>
    );
}
