/**
 * Grava em data/lastmod.json a data da última mudança de conteúdo de cada página,
 * tirada do histórico do git. O sitemap lê esse arquivo.
 *
 * Roda antes de cada `npm run build` local. No deploy não faz nada: a Vercel baixa
 * só os últimos commits, e o histórico cortado daria datas erradas.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const LOCALES = ['pt', 'en', 'es', 'fr', 'de', 'it'];
const OUTPUT = 'data/lastmod.json';

const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] });
const isoDay = (seconds) => new Date(seconds * 1000).toISOString().slice(0, 10);
const today = isoDay(Date.now() / 1000);

try {
    if (process.env.VERCEL || git('rev-parse', '--is-shallow-repository').trim() !== 'false') throw new Error('sem histórico completo');
} catch {
    console.log(`lastmod: mantendo ${OUTPUT} (sem histórico completo do git).`);
    process.exit(0);
}

const files = new Map();

/** Linhas do arquivo com o dia em que cada uma mudou. Arquivo ainda sem commit conta como hoje. */
function readFile(path) {
    if (files.has(path)) return files.get(path);
    const lines = readFileSync(path, 'utf8').split(/\r?\n/);
    let days = lines.map(() => today);
    try {
        const blame = git('blame', '-w', '--line-porcelain', '--', path);
        days = [...blame.matchAll(/^committer-time (\d+)$/gm)].map((match) => isoDay(Number(match[1])));
    } catch { /* arquivo novo */ }
    files.set(path, { lines, days });
    return files.get(path);
}

const latest = (days) => days.reduce((max, day) => (day > max ? day : max), '');
const wholeFile = (path) => latest(readFile(path).days);

/** Da linha que casa com `start` até a chave que a fecha, na mesma indentação. */
function findBlock(path, start, from = 0) {
    const { lines } = readFile(path);
    const first = lines.findIndex((line, index) => index >= from && start.test(line));
    if (first === -1) throw new Error(`lastmod: ${start} não encontrado em ${path}`);
    const indent = lines[first].match(/^\s*/)[0];
    const last = lines.findIndex((line, index) => index > first && line.startsWith(`${indent}}`));
    return { first, last };
}

function block(path, start, from) {
    const { first, last } = findBlock(path, start, from);
    return latest(readFile(path).days.slice(first, last + 1));
}

const perLocale = (build) => Object.fromEntries(LOCALES.map((locale) => [locale, latest(build(locale))]));
const pages = {};

/** Projetos com página própria têm parte do conteúdo no componente. */
const projectComponents = {
    'stz-suite': ['components/SuiteProjectPage.js'],
    'stz-downloader': ['components/DownloaderProjectPage.js', 'data/stzDownloader.js'],
    'stz-xml-translator': ['components/XmlTranslatorProjectPage.js'],
    'stz-pdf-suite': ['components/PdfSuiteProjectPage.js', 'components/PdfSuiteDemo.js'],
};

const projectLines = readFile('data/projects.ts').lines;
projectLines.forEach((line, index) => {
    const slug = line.match(/^ {8}slug: '([^']+)'/)?.[1];
    if (!slug) return;
    const { first, last } = findBlock('data/projects.ts', /^ {4}\{/, index - 1);
    const source = projectLines.slice(first, last + 1).join('\n');
    const section = source.match(/^ {8}titleKey: '([^'.]+)\./m)?.[1];
    pages[`projects/${slug}`] = perLocale((locale) => {
        const dictionary = `dictionaries/${locale}.json`;
        const hasSection = section && section in JSON.parse(readFileSync(dictionary, 'utf8'));
        return [
            latest(readFile('data/projects.ts').days.slice(first, last + 1)),
            block('content/meta/projects.js', new RegExp(`^ {4}'${slug}': \\{`)),
            ...(hasSection ? [block(dictionary, new RegExp(`^\\s+"${section}": \\{`))] : []),
            ...(projectComponents[slug] || []).map(wholeFile),
        ];
    });
});

pages['projects/stz-gym'] = perLocale(() => [
    ...['data/stzGym.js', 'data/stzGymBeta.js', 'components/gym/GymProjectPage.js', 'components/gym/GymShowcase.js', 'components/gym/GymThemes.js'].map(wholeFile),
    block('content/meta/projects.js', /^ {4}'stz-gym': \{/),
]);

pages.home = perLocale(() => [
    ...['app/[locale]/page.js', 'data/projects.ts', 'data/stzGymBeta.js', 'components/FreeTools.js', 'content/freeTools.js'].map(wholeFile),
    block('content/meta/pages.js', /^ {4}home: \{/),
]);

for (const page of ['contact', 'support', 'privacy', 'terms', 'changelog']) {
    pages[page] = perLocale((locale) => {
        const dictionary = `dictionaries/${locale}.json`;
        const hasSection = page in JSON.parse(readFileSync(dictionary, 'utf8'));
        return [
            wholeFile(`app/[locale]/${page}/page.js`),
            block('content/meta/pages.js', new RegExp(`^ {4}${page}: \\{`)),
            ...(hasSection ? [block(dictionary, new RegExp(`^\\s+"${page}": \\{`))] : []),
        ];
    });
}

pages.mouse = perLocale((locale) => [block(`content/mouse/${locale}.js`, /^export const hub = \{/)]);
for (const tool of ['click', 'double-click', 'cps', 'scroll', 'polling-rate']) {
    pages[`mouse/${tool}`] = perLocale((locale) => {
        const path = `content/mouse/${locale}.js`;
        const { first } = findBlock(path, /^export const tools = \{/);
        return [block(path, new RegExp(`^ {4}'?${tool}'?: \\{`), first)];
    });
}

pages['gym/one-rep-max'] = perLocale((locale) => [
    block('content/gymTools.js', new RegExp(`^ {4}${locale}: \\{`)),
    wholeFile('components/gym/OneRepMaxCalculator.js'),
]);

writeFileSync(OUTPUT, `${JSON.stringify(pages, null, 4)}\n`);
console.log(`lastmod: ${Object.keys(pages).length} páginas em ${OUTPUT}.`);
