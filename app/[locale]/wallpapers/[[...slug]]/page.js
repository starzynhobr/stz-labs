import { notFound } from 'next/navigation';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { collection, assetName } from '@/data/wallpapers.mjs';
import { isLocale } from '@/lib/i18n';
import { buildEntryMetadata } from '@/lib/pageMetadata';
import { wallpaperCopy } from '@/content/wallpapers';
import WallpaperCatalog from '@/components/WallpaperCatalog';

export const dynamicParams = false;

export function generateStaticParams() {
    return [{ slug: [] }, ...collection.map((item) => ({ slug: [item.slug] }))];
}

function selected({ locale, slug }) {
    const item = slug?.length ? collection.find((entry) => entry.slug === slug[0]) : collection[0];
    if (!item || !isLocale(locale) || slug?.length > 1) notFound();
    return item;
}

export async function generateMetadata({ params }) {
    const route = await params;
    const item = selected(route);
    const detail = route.slug?.length;
    const name = detail ? item.character + ' — ' + item.title : wallpaperCopy[route.locale].title;
    return buildEntryMetadata(route.locale, detail ? '/wallpapers/' + item.slug : '/wallpapers', {
        title: name + ' | STZ Labs',
        description: wallpaperCopy[route.locale].intro,
        image: '/videos/home/' + item.slug + '.webp',
    });
}

function downloadUrl(item, device) {
    if (!item[device]) return null;
    const file = assetName(item, device);
    const base = process.env.WALLPAPER_ASSET_BASE || (process.env.VERCEL &&
        'https://github.com/starzynhobr/stz-labs/releases/download/wallpapers-v1/');
    if (base) return new URL(file, base.replace(/\/+$/, '') + '/').href;
    if (!process.env.VERCEL && existsSync(join(process.cwd(), 'public/downloads/wallpapers', file)))
        return '/downloads/wallpapers/' + file;
    return null;
}

export default async function Page({ params }) {
    const { locale, slug } = await params;
    const item = selected({ locale, slug });
    return (
        <WallpaperCatalog
            key={item.slug}
            item={item}
            copy={wallpaperCopy[locale]}
            links={{ desktop: downloadUrl(item, 'desktop'), mobile: downloadUrl(item, 'mobile') }}
        />
    );
}
