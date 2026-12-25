import { PHASE_PRODUCTION_BUILD } from 'next/constants';
import { DEFAULT_GAME, UI_TAGS } from '../data/uiCatalog';

const API = 'https://catalog.stzlabs.com/v1';
const REVALIDATE_SECONDS = 600;
const MAX_PAGES = 10;
const TYPES = ['ui', 'partial'];
const RARITIES = ['rare', 'epic', 'legendary'];

export const CATALOG_PATH = '/projects/gf-ui-editor/catalog';

async function get(path) {
    const response = await fetch(`${API}${path}`, { next: { revalidate: REVALIDATE_SECONDS } });
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(`Catálogo respondeu ${response.status}`);
    return response.json();
}

const toCard = (item) => ({
    id: item.id,
    slug: item.slug,
    name: item.name,
    type: item.type,
    rarity: RARITIES.includes(item.rarity) ? item.rarity : null,
    author: item.author.name,
    cover: item.cover_url,
    // A API só tem uma data: na primeira versão ela é a da publicação.
    isUpdate: item.version !== '1.0.0',
    date: item.updated_at,
    game: DEFAULT_GAME,
    tags: UI_TAGS[item.slug] || [],
    extras: item.changes?.extras || 0,
});

/**
 * UIs aprovadas, da mais recente para a mais antiga. Falha da API lança erro: a página que já
 * está no ar continua valendo. Só no build a lista vem vazia, para o site não deixar de subir.
 */
export async function loadUis() {
    try {
        const items = [];
        let cursor = null;
        for (let page = 0; page < MAX_PAGES; page += 1) {
            const data = await get(`/packages?sort=recent${cursor ? `&cursor=${encodeURIComponent(cursor)}` : ''}`);
            items.push(...(data?.items || []));
            cursor = data?.next;
            if (!cursor) break;
        }
        return items.filter((item) => TYPES.includes(item.type)).map(toCard);
    } catch (error) {
        if (process.env.NEXT_PHASE !== PHASE_PRODUCTION_BUILD) throw error;
        console.warn('Catálogo de UIs fora do ar durante o build:', error.message);
        return [];
    }
}

/** A UI e as outras do catálogo; null se ela não existe mais. */
export async function loadUi(slug) {
    const uis = await loadUis();
    const card = uis.find((item) => item.slug === slug);
    const detail = card && await get(`/packages/${card.id}`);
    if (!detail) return null;

    return {
        ...card,
        // Só o pacote no formato do launcher (editor 0.9.7 em diante) serve para baixar pelo site.
        zipUrl: detail.launcher_zip ? `${API}/packages/${card.id}/download?launcher=1` : null,
        // As duas versões da mesma UI (HP e MP em cima ou embaixo); vazio quando só há uma.
        layouts: (detail.layouts || []).map((item) => ({
            layout: item.layout,
            cover: item.cover_url,
            zipUrl: item.launcher_zip ? `${API}/packages/${item.id}/download?launcher=1` : null,
        })),
        version: detail.version,
        summary: detail.summary,
        description: detail.description || detail.summary,
        screenshots: detail.screenshots || [],
        changes: detail.changes,
        others: uis.filter((item) => item.slug !== slug),
    };
}

/** Três sugestões, um autor de cada vez, começando por quem não é o autor da página. */
export function pickOthers(ui, count = 3) {
    const seen = { [ui.author]: 1 };
    return ui.others
        .map((item, index) => {
            const turn = seen[item.author] || 0;
            seen[item.author] = turn + 1;
            return { item, turn, index };
        })
        .sort((a, b) => a.turn - b.turn || a.index - b.index)
        .slice(0, count)
        .map(({ item }) => item);
}
