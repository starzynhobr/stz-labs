/**
 * Curadoria da página do catálogo de UIs. O catálogo em si vem da API (lib/uiCatalog.js);
 * aqui fica só o que ela ainda não guarda: destaque, tom, cor e jogo.
 *
 * UI sem entrada em `UI_TAGS` aparece normalmente, só com o jogo e o tipo.
 */
export const DEFAULT_GAME = 'Grand Fantasia Violet';

/** Slugs do carrossel, na ordem. Sem nenhum deles no ar, valem as duas mais recentes. */
export const FEATURED = [
    'stz-rainha-de-cristal', 'stz-forja', 'stz-trapaca', 'stz-agente-rosa',
    'stz-correspondencia', 'stz-xeque-mate', 'stz-boticaria', 'stz-blueprint',
];

/** Tags que aparecem como bolinha de cor em vez de texto. */
export const TAG_COLORS = {
    red: '#C81E3A',
    orange: '#F07A24',
    gold: '#C9A24B',
    brown: '#9A6238',
    green: '#17914F',
    blue: '#2F7FE0',
    purple: '#8B5CF6',
    pink: '#EC6A9C',
};

/** Chaves de `tags` em content/uiCatalog.js. */
export const UI_TAGS = {
    'stz-forja': ['dark', 'orange'],
    'stz-blueprint': ['dark', 'blue'],
    'stz-rainha-de-cristal': ['dark', 'blue', 'purple'],
    'stz-trapaca': ['dark', 'green', 'gold'],
    'stz-agente-rosa': ['light', 'pink'],
    'stz-correspondencia': ['dark', 'blue', 'gold'],
    'stz-xeque-mate': ['dark', 'purple', 'pink'],
    'stz-boticaria': ['dark', 'red', 'green'],
    'stz-red-velvet': ['dark', 'red'],
    'stz-sakura-2': ['light', 'pink'],
    'stz-lavender': ['light', 'purple'],
    'stz-frost-white': ['light', 'blue'],
    'stz-emerald-dark-2': ['dark', 'green'],
    'stz-cappuccino': ['light', 'brown'],
    'stz-midnight-azure': ['dark', 'blue'],
    'stz-classic-obsidian': ['dark', 'gold'],
};
