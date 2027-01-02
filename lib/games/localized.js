import { getGame } from '@/data/games';
import { DEFAULT_LOCALE, isLocale } from '@/lib/i18n';
import pt from '@/content/games/tropa-rampage/pt';
import en from '@/content/games/tropa-rampage/en';
import es from '@/content/games/tropa-rampage/es';
import fr from '@/content/games/tropa-rampage/fr';
import de from '@/content/games/tropa-rampage/de';
import it from '@/content/games/tropa-rampage/it';

const content = { 'tropa-rampage': { pt, en, es, fr, de, it } };
const withText = (list, text) => list.map((item, index) => ({ ...item, ...(Array.isArray(text) ? text[index] : text[item.id]) }));
const withAlt = (list, alts) => list.map((item, index) => ({ ...item, alt: alts[index] }));

/** O jogo com os textos no idioma pedido: imagens e endereços de data/games, palavras de content/games. */
export function getLocalGame(id, wanted) {
    const game = getGame(id);
    if (!game) return null;
    const locale = isLocale(wanted) ? wanted : DEFAULT_LOCALE;
    const copy = content[id][locale];
    return {
        ...game, ...copy, locale,
        heroes: withText(game.heroes, copy.heroes),
        combat: { ...copy.combat, images: withAlt(game.combat.images, copy.combat.images) },
        village: { ...copy.village, nightVideo: game.village.nightVideo, moments: game.village.moments.map((moment) => ({ ...moment, label: copy.village.moments[moment.id], alt: `${copy.village.name}: ${copy.village.moments[moment.id]}` })) },
        pets: { ...copy.pets, list: withText(game.pets.list, copy.pets.list), workshop: { ...game.pets.workshop, ...copy.pets.workshop } },
        enemies: { title: copy.enemies.title, list: withText(game.enemies, copy.enemies.list) },
        gallery: withAlt(game.gallery, copy.gallery),
    };
}
