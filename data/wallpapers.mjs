export const collection = [
    ['psylocke', 'Midnight Overdrive', 'Psylocke', '3864329723', 'Marvel Rivals', 117667113, 35232461],
    ['violet', 'Letters to the Wind', 'Violet Evergarden', '3863998486', 'Violet Evergarden', 93314144, 23405414],
    ['ghost-rider', 'Hell on 66', 'Ghost Rider', '3864012754', 'Marvel', 131115594, 53234105],
    ['emma-palacio', 'Diamond Palace', 'Emma Frost', '3862939028', 'Marvel Rivals', 115430606, null],
    ['lelouch', 'The Last Move', 'Lelouch', '3863976013', 'Code Geass', 57278396, 18789594],
    ['emma-frostbite', 'Frostbite Femme', 'Emma Frost', '3863957386', 'Marvel Rivals', 111455409, 36830779],
].map(([slug, title, character, steam, series, desktop, mobile]) => ({
    slug,
    title,
    character,
    series,
    desktop,
    mobile,
    workshop: 'https://steamcommunity.com/sharedfiles/filedetails/?id=' + steam,
}));

export const assetName = (item, device) => 'stz-' + item.slug + '-' + device + '.mp4';
