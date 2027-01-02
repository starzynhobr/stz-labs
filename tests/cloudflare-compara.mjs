// Compara o site em Node (A) com o mesmo site no runtime da Cloudflare (B). Com --so B testa um endereço só, como a prévia publicada.
// node tests/cloudflare-compara.mjs http://127.0.0.1:3390 http://127.0.0.1:8799
const [a, b] = process.argv.slice(2).filter((item) => item.startsWith('http')).map((item) => item.replace(/\/$/, ''));
const pt = { 'accept-language': 'pt-BR,pt;q=0.9' };
const gym = ['u/AB12CD34', 'c/AB12CD34', 'f/AB12CD34'];
const cases = [
    ['/', pt], ['/', { 'accept-language': 'fr' }], ...['pt', 'en', 'es', 'fr', 'de', 'it'].map((l) => [`/${l}`]), ['/xx'],
    ['/games/tropa-rampage', pt], ['/en/games/tropa-rampage'], ['/pt/games/tropa-rampage'], ['/pt/games/tropa-rampage/devlog'], ['/pt/games/tropa-rampage/patch-notes'], ['/pt/games/nada'],
    ['/games/tropa-rampage/feed.json'], ['/api/games/tropa-rampage/status'], ['/api/games/nada/status'],
    ['/games/tropa-rampage/vila/refugio.mp4', { range: 'bytes=0-1023' }], ['/games/tropa-rampage/vila/dourada.jpg'],
    ['/projects/stz-suite'], ['/pt/projects/stz-suite'], ['/en/projects/stz-suite'], ['/pt/projects/stz-gym'], ['/pt/projects/stz-gym/privacy'], ['/projects/mouse-click'], ['/projects/game-xml-translator'],
    ['/gym', pt], ['/gym/privacidade', pt], ['/gym/discord/callback?code=x&state=y'], ...gym.map((g) => [`/gym/${g}`, pt]), ...['u/maria_silva', 't/joao.p', 'p/AB12CD34', 'c/ab12', 'u/..ruim', 'x/abc'].map((g) => [`/gym/${g}`, { 'accept-language': 'de' }]), ['/en/projects/stz-gym/link/u/maria_silva'], ['/images/gym/links/u-pt.png'],
    ...['stz-suite', 'gf-ui-editor', 'stz-pdf-suite', 'stz-xml-translator', 'nada'].map((app) => [`/pt/download?app=${app}`]), ['/de/download'],
    ['/wallpapers', pt], ['/pt/wallpapers'], ['/pt/projects/gf-ui-editor/catalog'], ['/pt/changelog'], ['/pt/support'], ['/pt/privacy'], ['/pt/terms'], ['/pt/mouse'], ['/mouse-tester'], ['/pt/mouse/teste-de-clique'], ['/devcity'], ['/api/devcity/snapshot'],
    ['/sitemap.xml'], ['/robots.txt'], ['/.well-known/assetlinks.json'], ['/icon.png'], ['/api/feedback/nada'], ['/api/feedback/stz-gym'], ['/api/downloader-feedback'], ['/api/gym-feedback'],
];
const strip = (html) => html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<link[^>]*>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
async function ask(base, path, headers) {
    const t = performance.now();
    const r = await fetch(base + path, { headers, redirect: 'manual' });
    const bytes = Buffer.from(await r.arrayBuffer());
    const type = (r.headers.get('content-type') || '').split(';')[0];
    return { s: r.status, to: (r.headers.get('location') || '').replace(base, ''), type, size: bytes.length, ms: Math.round(performance.now() - t), robots: r.headers.get('x-robots-tag'), csp: Boolean(r.headers.get('content-security-policy')), range: r.headers.get('content-range'), text: type === 'text/html' ? strip(bytes.toString()) : '', bytes };
}
let bad = 0;
for (const [path, headers = {}] of cases) {
    const list = await Promise.all([a, b].filter(Boolean).map((base) => ask(base, path, headers)));
    const [x, y] = list.length > 1 ? list : [null, list[0]];
    const notes = [];
    if (x) {
        if (x.s !== y.s) notes.push(`status ${x.s} → ${y.s}`);
        if (x.to !== y.to) notes.push(`destino ${x.to} → ${y.to}`);
        if (x.type !== y.type) notes.push(`tipo ${x.type} → ${y.type}`);
        if (x.text !== y.text) notes.push(`texto ${x.text.length} → ${y.text.length}`);
    } else if (y.s >= 500) notes.push('erro');
    if (y.type === 'text/html' && !y.robots?.includes('noindex')) notes.push('sem noindex');
    if (y.type === 'text/html' && y.s === 200 && !y.csp) notes.push('sem CSP');
    if (notes.length) bad += 1;
    console.log(`${notes.length ? 'DIFERE' : 'ok    '} ${path} ${y.s} ${y.to || y.range || ''} ${y.ms} ms ${notes.join('; ')}`);
}
console.log(`${cases.length} endereços, ${bad} com diferença`);
