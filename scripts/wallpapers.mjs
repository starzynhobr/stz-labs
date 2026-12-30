import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { collection, assetName } from '../data/wallpapers.mjs';

const source = process.argv[2] || '../stz-wallpapers/videos';
const folder = 'public/downloads/wallpapers';
mkdirSync(folder, { recursive: true });
for (const item of collection) {
    for (const device of ['desktop', 'mobile']) {
        if (!item[device]) continue;
        const suffix = device === 'mobile' ? '-retrato' : item.slug === 'emma-palacio' ? '-4k' : '';
        const file = join(source, item.slug, item.slug + suffix + '.mp4');
        if (statSync(file).size !== item[device]) throw new Error('Confira o tamanho em data/wallpapers.mjs: ' + file);
        copyFileSync(file, join(folder, assetName(item, device)));
        console.log(assetName(item, device));
    }
}
