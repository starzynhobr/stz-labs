import { moment } from './moment.js';

const OWNER = 'starzynhobr';
const MAX_PAGES = 5;
// O GitHub recusa (403) quem não se identifica, e o Worker da Cloudflare não manda User-Agent sozinho.
const GITHUB_HEADERS = { Accept: 'application/vnd.github+json', 'User-Agent': 'stz-labs' };
// Lançamento novo aparece sozinho em até quinze minutos, mesmo onde o aviso do GitHub não expira o cache.
const REVALIDATE_SECONDS = 15 * 60;

/** Etiqueta de cache das consultas de um repositório: o aviso de release a expira na hora. */
export const releaseCacheTag = (repo) => `github:${String(repo).toLowerCase()}`;

/**
 * Aceita apenas repositórios do próprio owner para que o parâmetro público
 * não possa apontar a rota para qualquer endereço.
 */
const resolveRepo = (repoName) => {
    if (!repoName) return null;

    const full = repoName.includes('/') ? repoName : `${OWNER}/${repoName}`;
    const [owner, name] = full.split('/');

    if (owner !== OWNER) return null;
    if (!/^[A-Za-z0-9._-]+$/.test(name || '')) return null;

    return `${owner}/${name}`;
};

const stripTagPrefix = (tagName, tagPrefix) => {
    const value = tagPrefix && tagName.startsWith(tagPrefix)
        ? tagName.slice(tagPrefix.length)
        : tagName;

    return value.replace(/^v/i, '');
};

const parseVersion = (value) => value.split('.').map((part) => Number.parseInt(part, 10) || 0);

const isNewerVersion = (candidate, current) => {
    if (!current) return true;

    const next = parseVersion(candidate);
    const previous = parseVersion(current);

    for (let index = 0; index < Math.max(next.length, previous.length); index += 1) {
        const a = next[index] || 0;
        const b = previous[index] || 0;
        if (a !== b) return a > b;
    }

    return false;
};

/**
 * Percorre os releases do repositório. O token é opcional: sem ele a chamada
 * continua funcionando, mas com o limite menor da API pública do GitHub.
 */
const PLUGIN_TAG = /^([a-z0-9-]+)-v(\d+\.\d+\.\d+)$/i;

/**
 * Última release estável com o asset esperado. Usada tanto pelas rotas quanto
 * pelas páginas no build, para que a versão exibida não dependa de um valor
 * fixo que precise ser atualizado à mão a cada publicação.
 */
export async function findRelease({ repoName, tagPrefix = '', assetPattern }) {
    const repo = resolveRepo(repoName);
    if (!repo || !assetPattern) return null;

    let assetRegex;
    try {
        assetRegex = new RegExp(assetPattern, 'i');
    } catch {
        return null;
    }

    let found = null;

    await fetchReleasePages(repo, (releases) => {
        const release = releases.find((item) => (
            !item.draft
            && !item.prerelease
            && item.tag_name?.startsWith(tagPrefix)
            && item.assets?.some((asset) => assetRegex.test(asset.name))
        ));

        if (!release) return false;

        const asset = release.assets.find((item) => assetRegex.test(item.name));
        found = {
            tagName: release.tag_name,
            version: stripTagPrefix(release.tag_name, tagPrefix),
            downloadUrl: asset.browser_download_url,
            size: asset.size,
            releaseUrl: release.html_url,
        };

        return true;
    });

    return found;
}

/**
 * Estrelas e tag do último release. Resolvido no servidor: buscar isso do
 * navegador gastaria o limite da API do GitHub por IP do visitante, além de
 * exigir uma origem externa liberada na CSP.
 */
export async function findRepoStats(repoName) {
    const repo = resolveRepo(repoName);
    if (!repo) return null;

    const headers = { ...GITHUB_HEADERS };
    if (process.env.GITHUB_TOKEN) {
        headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const options = { headers, next: { revalidate: REVALIDATE_SECONDS, tags: [releaseCacheTag(repo)] } };

    const [repoResponse, releaseResponse] = await Promise.all([
        fetch(`https://api.github.com/repos/${repo}?${moment(REVALIDATE_SECONDS)}`, options).catch(() => null),
        fetch(`https://api.github.com/repos/${repo}/releases/latest?${moment(REVALIDATE_SECONDS)}`, options).catch(() => null),
    ]);

    let stars = null;
    let releaseTag = null;

    if (repoResponse?.ok) {
        const data = await repoResponse.json();
        stars = Number.isFinite(data.stargazers_count) ? data.stargazers_count : null;
    }

    if (releaseResponse?.ok) {
        const data = await releaseResponse.json();
        releaseTag = data.tag_name || data.name || null;
    }

    return stars === null && releaseTag === null ? null : { stars, releaseTag };
}

/** Versão mais recente de cada plugin publicado no repositório de releases. */
export async function findPluginVersions(repoName) {
    const repo = resolveRepo(repoName);
    if (!repo) return null;

    const versions = {};

    await fetchReleasePages(repo, (releases) => {
        releases.forEach((release) => {
            if (release.draft) return;

            const match = PLUGIN_TAG.exec(release.tag_name || '');
            if (!match) return;

            const [, id, version] = match;
            const hasPackage = release.assets?.some((asset) => /\.stz-plugin$/i.test(asset.name));
            if (!hasPackage) return;

            if (isNewerVersion(version, versions[id]?.version)) {
                versions[id] = { version, releaseUrl: release.html_url };
            }
        });

        return false;
    });

    return versions;
}

async function fetchReleasePages(repo, onPage) {
    const headers = { ...GITHUB_HEADERS };
    if (process.env.GITHUB_TOKEN) {
        headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    for (let page = 1; page <= MAX_PAGES; page += 1) {
        const response = await fetch(
            `https://api.github.com/repos/${repo}/releases?per_page=100&page=${page}&${moment(REVALIDATE_SECONDS)}`,
            { headers, next: { revalidate: REVALIDATE_SECONDS, tags: [releaseCacheTag(repo)] } }
        );

        if (!response.ok) return false;

        const releases = await response.json();
        if (!Array.isArray(releases)) return false;

        const shouldStop = onPage(releases);
        if (shouldStop || releases.length < 100) return true;
    }

    return true;
}

/** Todas as releases publicadas (sem rascunhos nem pré-releases) de um repositório. */
export async function listReleases(repoName) {
    const repo = resolveRepo(repoName);
    if (!repo) return [];

    const all = [];
    await fetchReleasePages(repo, (releases) => {
        all.push(...releases.filter((release) => !release.draft && !release.prerelease));
        return false;
    });
    return all;
}
