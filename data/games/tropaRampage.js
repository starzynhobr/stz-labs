const art = (path) => `/games/tropa-rampage/${path}`;

/**
 * Endereços, imagens e cores do jogo. Os textos ficam em content/games/tropa-rampage/<idioma>.js.
 * As chaves públicas conferem quem publicou a versão; são as mesmas do launcher.
 */
const game = {
    id: 'tropa-rampage',
    name: 'Tropa Rampage',
    channel: 'alpha',
    downloads: 'https://downloads.stzlabs.com/',
    status: 'https://alpha-api.stzlabs.com/status',
    keys: [{ id: 'tropa-rampage-202701', x: 'hY9JMy60ZdxmyGTGXUsh5GW+NP6Z/EWTUX4VgtA2qbk=', y: '63thgJcAj12VbHwwKqqPO4zxZ98k/9J2+q+a+XaUGD8=' }],
    logo: art('logo.png'),
    crest: art('crest.png'),
    share: art('vila/dourada.jpg'),
    hero: {
        video: art('vila/refugio.mp4'),
        videoSmall: art('vila/refugio-celular.mp4'),
        poster: art('vila/dourada.jpg'),
    },
    heroes: [
        { id: 'warrior', name: 'Aldric', color: '#4f86d9' },
        { id: 'samurai', name: 'Kaze', color: '#3fb8a0' },
        { id: 'ember', name: 'Rurik', color: '#d9573f' },
        { id: 'fern', name: 'Íris', color: '#5aa84f' },
        { id: 'mist', name: 'Nimbo', color: '#8a5ad0' },
        { id: 'cleric', name: 'Liora', color: '#e0b04a' },
    ].map((hero) => ({ ...hero, portrait: art(`herois/${hero.id}.png`), scene: art(`herois/${hero.id}-cena.jpg`) })),
    combat: { images: [{ src: art('combate/2-3-10.jpg') }, { src: art('combate/1-1-10.jpg') }, { src: art('combate/2-3-11.jpg') }] },
    village: {
        moments: ['aurora', 'dia', 'dourada', 'noite', 'chuva'].map((id) => ({ id, src: art(`vila/${id}.jpg`) })),
        nightVideo: art('vila/refugio-noite.mp4'),
    },
    pets: {
        list: [
            { id: 'brasa_drake', color: '#e9864f' },
            { id: 'moss_turtle', color: '#88bc8a' },
            { id: 'wind_fox', color: '#76c7c5' },
            { id: 'stone_guardian', color: '#95b8cc' },
            { id: 'dusk_raven', color: '#c099da' },
        ].map((pet) => ({ ...pet, src: art(`pets/${pet.id}.png`) })),
        workshop: { src: art('pets/galeria.jpg') },
    },
    enemies: [{ src: art('inimigos/lanceiro-03_combate_masmorra.jpg') }, { src: art('inimigos/arqueiro-01_modelo.jpg') }],
    gallery: [{ src: art('vila/dourada.jpg') }, { src: art('combate/1-1-05.jpg') }, { src: art('vila/noite.jpg') }, { src: art('combate/2-3-09.jpg') }, { src: art('vila/chuva.jpg') }, { src: art('combate/3-5-04.jpg') }],
};

export default game;
