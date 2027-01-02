import tropaRampage from './tropaRampage';

/** Jogos com página própria. Para outro jogo: um arquivo de dados aqui e uma pasta de componentes. */
export const games = { [tropaRampage.id]: tropaRampage };
export const getGame = (id) => (Object.hasOwn(games, id) ? games[id] : null);

export const gamePath = (id, rest = '', locale = 'pt') => `/${locale}/games/${id}${rest}`;
